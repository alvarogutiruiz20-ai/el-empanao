package com.alvaro.empanao;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.Charset;
import java.security.MessageDigest;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Servidor mínimo que va dentro del móvil. Da la página del juego y reparte los mensajes (WebSocket)
 * entre quien lleva la partida y los demás. Con la wifi apagada en el juego solo atiende a este móvil.
 */
public class Servidor {
    public interface Archivos { byte[] lee(String nombre) throws IOException; }
    /** Convierte bytes en Base64. Va aparte porque Android antiguo y Java no comparten la misma clase. */
    public interface Base64 { String pasa(byte[] b); }

    private static final Charset UTF = Charset.forName("UTF-8");
    private static final Pattern SALA = Pattern.compile("/ws/([0-9a-f]{16})/([hc])");
    private static final int MAX_MENSAJE = 512 * 1024, MAX_CONEXIONES = 80;

    private final Archivos archivos;
    private final Base64 base64;
    private final List<Cliente> clientes = new CopyOnWriteArrayList<Cliente>();
    private final java.util.concurrent.atomic.AtomicInteger abiertas = new java.util.concurrent.atomic.AtomicInteger();
    private volatile boolean wifi;
    private ServerSocket escucha;

    public Servidor(Archivos archivos, Base64 base64) { this.archivos = archivos; this.base64 = base64; }

    /** Empieza en el primer puerto libre a partir del indicado y lo devuelve. */
    public int empieza(int puerto) throws IOException {
        IOException fallo = null;
        for (int p = puerto; p < puerto + 10; p++) {
            ServerSocket s = new ServerSocket();
            try {
                s.setReuseAddress(true);
                s.bind(new InetSocketAddress(p));
                escucha = s;
                hilo("escucha", new Runnable() { public void run() { acepta(); } });
                return p;
            } catch (IOException e) { fallo = e; cierra(s); }
        }
        throw fallo;
    }

    /** Abre o cierra el paso a los demás móviles de la wifi. */
    public void wifi(boolean si) {
        wifi = si;
        if (!si) for (Cliente c : clientes) if (!c.deCasa) cierra(c.socket);
    }

    private void acepta() {
        while (true) {
            final Socket s;
            try { s = escucha.accept(); } catch (IOException e) {
                if (escucha.isClosed()) return;
                try { Thread.sleep(200); } catch (InterruptedException x) { return; }
                continue;
            }
            InetAddress de = s.getInetAddress();
            if (!de.isLoopbackAddress() && !(wifi && (de.isSiteLocalAddress() || de.isLinkLocalAddress()))
                    || abiertas.get() >= MAX_CONEXIONES) { cierra(s); continue; }
            abiertas.incrementAndGet();
            hilo("cliente", new Runnable() { public void run() {
                try { atiende(s); } catch (Exception e) { /* se ha ido */ } finally { cierra(s); abiertas.decrementAndGet(); }
            } });
        }
    }

    private void atiende(Socket s) throws Exception {
        s.setSoTimeout(15000);
        s.setTcpNoDelay(true);
        DataInputStream in = new DataInputStream(new BufferedInputStream(s.getInputStream()));
        OutputStream out = s.getOutputStream();
        String primera = linea(in);
        Map<String, String> cab = new HashMap<String, String>();
        String l;
        while ((l = linea(in)).length() > 0) {
            int i = l.indexOf(':');
            if (i > 0) cab.put(l.substring(0, i).trim().toLowerCase(java.util.Locale.ROOT), l.substring(i + 1).trim());
            if (cab.size() > 100) return;
        }
        String[] p = primera.split(" ");
        if (p.length < 2 || !p[0].equals("GET")) { responde(out, "405 Method Not Allowed", "text/plain", new byte[0]); return; }
        String ruta = p[1].split("\\?")[0];
        Matcher m = SALA.matcher(ruta);
        String clave = cab.get("sec-websocket-key");
        if (m.matches() && clave != null) {
            // Solo páginas servidas por este mismo móvil, para que otra web no se cuele en la partida.
            String origen = cab.get("origin");
            if (origen != null && !origen.equals("http://" + cab.get("host"))) { responde(out, "403 Forbidden", "text/plain", new byte[0]); return; }
            // La partida solo la lleva este móvil.
            if (m.group(2).equals("h") && !s.getInetAddress().isLoopbackAddress()) { responde(out, "403 Forbidden", "text/plain", new byte[0]); return; }
            String ok = base64.pasa(MessageDigest.getInstance("SHA-1").digest((clave + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").getBytes("US-ASCII")));
            out.write(("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + ok + "\r\n\r\n").getBytes("US-ASCII"));
            out.flush();
            new Cliente(s, in, out, m.group(1), m.group(2).equals("h")).escucha();
        } else if (ruta.equals("/") || ruta.equals("/w")) responde(out, "200 OK", "text/html; charset=utf-8", archivos.lee("index.html"));
        else if (ruta.equals("/icono.png")) responde(out, "200 OK", "image/png", archivos.lee("icono.png"));
        else if (ruta.equals("/manifest.json")) responde(out, "200 OK", "application/json", archivos.lee("manifest.json"));
        else responde(out, "404 Not Found", "text/plain", new byte[0]);
    }

    private static void responde(OutputStream out, String estado, String tipo, byte[] cuerpo) throws IOException {
        out.write(("HTTP/1.1 " + estado + "\r\nContent-Type: " + tipo + "\r\nContent-Length: " + cuerpo.length
                + "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n").getBytes("US-ASCII"));
        out.write(cuerpo);
        out.flush();
    }

    private static String linea(DataInputStream in) throws IOException {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        int c;
        while ((c = in.read()) != '\n') {
            if (c < 0 || b.size() > 8192) throw new IOException("petición rota");
            if (c != '\r') b.write(c);
        }
        return b.toString("UTF-8");
    }

    private static void cierra(java.io.Closeable c) { try { c.close(); } catch (IOException e) { /* ya estaba */ } }

    private static void hilo(String nombre, Runnable r) {
        Thread t = new Thread(r, "empanao-" + nombre);
        t.setDaemon(true);
        t.start();
    }

    private class Cliente {
        final Socket socket; final DataInputStream in; final OutputStream out; final String sala; final boolean lleva, deCasa;
        /** Cada móvil tiene su cola: si uno va lento o se ha ido, no frena a los demás. */
        final ArrayBlockingQueue<byte[]> cola = new ArrayBlockingQueue<byte[]>(64);
        volatile boolean vivo = true;

        Cliente(Socket s, DataInputStream in, OutputStream out, String sala, boolean lleva) {
            socket = s; this.in = in; this.out = out; this.sala = sala; this.lleva = lleva; deCasa = s.getInetAddress().isLoopbackAddress();
        }

        void escucha() throws IOException {
            clientes.add(this);
            hilo("envia", new Runnable() { public void run() {
                try {
                    while (vivo) {
                        byte[] b = cola.poll(5, java.util.concurrent.TimeUnit.SECONDS);
                        if (b != null) { out.write(b); out.flush(); }
                    }
                } catch (Exception e) { /* se ha ido */ } finally { cierra(socket); }
            } });
            try {
                socket.setSoTimeout(40000); // El juego habla cada 2,5 s: 40 s callado es que se ha ido.
                ByteArrayOutputStream junto = new ByteArrayOutputStream();
                while (true) {
                    int a = in.readUnsignedByte(), b = in.readUnsignedByte(), op = a & 15;
                    long n = b & 127;
                    if (n == 126) n = in.readUnsignedShort(); else if (n == 127) n = in.readLong();
                    if ((b & 128) == 0 || n < 0 || n + junto.size() > MAX_MENSAJE) return;
                    byte[] k = new byte[4], d = new byte[(int) n];
                    in.readFully(k);
                    in.readFully(d);
                    for (int i = 0; i < d.length; i++) d[i] ^= k[i & 3];
                    if (op == 8) { manda(8, d); return; }
                    if (op == 9) { manda(10, d); continue; }
                    if (op == 10) continue;
                    junto.write(d);
                    if ((a & 128) != 0) { reparte(junto.toByteArray()); junto.reset(); }
                }
            } finally { vivo = false; clientes.remove(this); }
        }

        void reparte(byte[] d) {
            for (Cliente c : clientes) if (c.sala.equals(sala) && c.lleva != lleva) c.manda(1, d);
        }

        void manda(int op, byte[] d) {
            int n = d.length, h = n < 126 ? 2 : n < 65536 ? 4 : 10;
            byte[] m = new byte[h + n];
            m[0] = (byte) (128 | op);
            if (h == 2) m[1] = (byte) n;
            else if (h == 4) { m[1] = 126; m[2] = (byte) (n >> 8); m[3] = (byte) n; }
            else { m[1] = 127; for (int i = 0; i < 4; i++) m[6 + i] = (byte) (n >> 24 - 8 * i); }
            System.arraycopy(d, 0, m, h, n);
            // Cada mensaje lleva el estado entero, así que con la cola llena sobra el más viejo.
            while (!cola.offer(m)) cola.poll();
        }
    }
}
