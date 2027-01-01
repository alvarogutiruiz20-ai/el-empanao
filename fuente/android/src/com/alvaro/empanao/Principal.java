package com.alvaro.empanao;

import android.app.Activity;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import android.media.ExifInterface;
import android.net.Uri;
import android.os.Bundle;
import android.provider.MediaStore;
import android.provider.Settings;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.Toast;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.util.Collections;

/** La pantalla de la app: el juego web, servido por el propio móvil. */
public class Principal extends Activity {
    private static Servidor servidor;
    private static int puerto;
    private static final int GALERIA = 1, CAMARA = 2;
    private WebView web;
    private FrameLayout caja;
    private ImageView telon;
    private ValueCallback<Uri[]> espera;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        try { arranca(getApplicationContext()); } catch (IOException e) {
            Toast.makeText(this, "No se ha podido abrir el juego. Reinicia el móvil y prueba otra vez.", Toast.LENGTH_LONG).show();
            finish();
            return;
        }
        caja = new FrameLayout(this);
        caja.setBackgroundColor(OSCURO);
        getWindow().setStatusBarColor(0xff66472c);
        getWindow().setNavigationBarColor(0xff7d4521);
        baja();
        setContentView(caja);
        // Primero sale la cocina y después se monta el navegador, que tarda un rato: así no hay pantalla vacía al abrir.
        caja.postDelayed(new Runnable() { public void run() { if (!isDestroyed()) monta(casa()); } }, 32);
    }

    private static final int OSCURO = 0xff1d0f06;

    /** La cocina de la portada, puesta donde la dibujó el juego la última vez (o donde suele caer, si es la primera). */
    private void baja() {
        try {
            InputStream in = getAssets().open("portada.webp");
            Bitmap b;
            try { b = BitmapFactory.decodeStream(in); } finally { in.close(); }
            float d = getResources().getDisplayMetrics().density, w = getResources().getDisplayMetrics().widthPixels / d, h = getResources().getDisplayMetrics().heightPixels / d;
            float rem = Math.max(7.6f, Math.min(Math.min(w, 460) / 39, h / 72)), em = Math.min(.955f * rem, .44f * h / 32);
            float x = w / 2 - 40.69f * em, y = h * .43f - 58.06f * em, a = 83.99f * em;
            String[] s = getSharedPreferences("empanao", Context.MODE_PRIVATE).getString("telon", "").split(",");
            if (s.length == 4 && s[3].equals(String.valueOf(Math.round(w)))) { x = Float.parseFloat(s[0]); y = Float.parseFloat(s[1]); a = Float.parseFloat(s[2]); }
            Matrix m = new Matrix();
            m.setScale(a * d / b.getWidth(), a * d / b.getWidth());
            m.postTranslate(x * d, y * d);
            telon = new ImageView(this);
            telon.setScaleType(ImageView.ScaleType.MATRIX);
            telon.setImageMatrix(m);
            telon.setImageBitmap(b);
            caja.addView(telon);
            caja.postDelayed(new Runnable() { public void run() { sube(); } }, 7000);
        } catch (Exception e) { telon = null; }
    }

    /** El juego ya está pintado debajo: la cocina se quita con un fundido. */
    private void sube() {
        final ImageView t = telon;
        if (t == null) return;
        telon = null;
        t.animate().alpha(0).setDuration(160).withEndAction(new Runnable() { public void run() { caja.removeView(t); t.setImageDrawable(null); } });
    }

    private long caida = 0;

    private void monta(String sitio) {
        web = new WebView(this);
        web.setBackgroundColor(0xff7a4a22);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (espera != null) espera.onReceiveValue(null);
                espera = cb;
                try { startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), GALERIA); }
                catch (RuntimeException e) { espera = null; return false; }
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            // Dentro solo vive el juego. Cualquier otro enlace se queda fuera.
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return !url.startsWith(casa()); }
            // Si el móvil se queda sin memoria y cierra el navegador de dentro, se abre otro en la misma partida en vez de quedarse parado o cerrarse la app.
            public boolean onRenderProcessGone(WebView v, android.webkit.RenderProcessGoneDetail d) {
                if (v != web) return true;
                String u = v.getUrl();
                boolean seguido = System.currentTimeMillis() - caida < 15000;
                caida = System.currentTimeMillis();
                web = null;
                caja.removeView(v);
                v.destroy();
                if (!isDestroyed()) monta(u != null && u.startsWith(casa()) && !seguido ? u : casa());
                return true;
            }
        });
        web.addJavascriptInterface(new Puente(), "EmpanaoApp");
        caja.addView(web, 0, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        web.loadUrl(sitio);
    }

    private static String casa() { return "http://127.0.0.1:" + puerto + "/"; }

    private static synchronized void arranca(final Context c) throws IOException {
        if (servidor != null) return;
        Servidor s = new Servidor(new Servidor.Archivos() {
            public byte[] lee(String nombre) throws IOException {
                InputStream in = c.getAssets().open(nombre);
                try {
                    ByteArrayOutputStream o = new ByteArrayOutputStream();
                    byte[] t = new byte[16384];
                    int n;
                    while ((n = in.read(t)) > 0) o.write(t, 0, n);
                    return o.toByteArray();
                } finally { in.close(); }
            }
        }, new Servidor.Base64() {
            public String pasa(byte[] b) { return android.util.Base64.encodeToString(b, android.util.Base64.NO_WRAP); }
        });
        puerto = s.empieza(8765);
        servidor = s;
    }

    private void selfie() {
        Uri u = Uri.parse("content://com.alvaro.empanao.fotos/selfie.jpg");
        Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, u).putExtra("android.intent.extras.CAMERA_FACING", 1)
                .addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
        i.setClipData(ClipData.newRawUri("", u));
        Fotos.archivo(this).delete();
        try { startActivityForResult(i, CAMARA); } catch (RuntimeException e) {
            Toast.makeText(this, "No se ha podido abrir la cámara. Prueba con una foto de la galería.", Toast.LENGTH_LONG).show();
        }
    }

    @Override protected void onActivityResult(int que, int res, Intent d) {
        super.onActivityResult(que, res, d);
        if (que == GALERIA && espera != null) {
            espera.onReceiveValue(res == RESULT_OK && d != null && d.getData() != null ? new Uri[]{ d.getData() } : null);
            espera = null;
        }
        if (que == CAMARA && res == RESULT_OK) {
            Bitmap b = null;
            File f = Fotos.archivo(this);
            try {
                if (f.length() > 0) b = derecha(f);
                else if (d != null && d.getExtras() != null) b = (Bitmap) d.getExtras().get("data"); // algunas cámaras solo dan la miniatura
            } catch (Exception e) { /* foto rota */ }
            f.delete();
            if (b == null) { Toast.makeText(this, "Esa foto no se ha guardado bien. Prueba otra vez.", Toast.LENGTH_LONG).show(); return; }
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            b.compress(Bitmap.CompressFormat.JPEG, 88, o);
            if (web != null) web.evaluateJavascript("fotoApp('data:image/jpeg;base64," + android.util.Base64.encodeToString(o.toByteArray(), android.util.Base64.NO_WRAP) + "')", null);
        }
    }

    /** La foto de la cámara, encogida y puesta del derecho. */
    private static Bitmap derecha(File f) throws IOException {
        BitmapFactory.Options o = new BitmapFactory.Options();
        o.inJustDecodeBounds = true;
        BitmapFactory.decodeFile(f.getPath(), o);
        o.inSampleSize = Math.max(1, Integer.highestOneBit(Math.max(1, Math.min(o.outWidth, o.outHeight) / 600)));
        o.inJustDecodeBounds = false;
        Bitmap b = BitmapFactory.decodeFile(f.getPath(), o);
        if (b == null) return null;
        int g = new ExifInterface(f.getPath()).getAttributeInt(ExifInterface.TAG_ORIENTATION, 1);
        int giro = g == 3 || g == 4 ? 180 : g == 6 || g == 5 ? 90 : g == 8 || g == 7 ? 270 : 0;
        if (giro == 0) return b;
        Matrix m = new Matrix();
        m.postRotate(giro);
        return Bitmap.createBitmap(b, 0, 0, b.getWidth(), b.getHeight(), m, true);
    }

    /** Atrás hace lo que diga el juego: volver, o preguntar si se cancela. En la pantalla de inicio, deja la app en segundo plano. */
    @Override public void onBackPressed() {
        if (web == null) { moveTaskToBack(true); return; }
        web.evaluateJavascript("window.atras?atras():false", new ValueCallback<String>() {
            @Override public void onReceiveValue(String r) { if (!"true".equals(r)) moveTaskToBack(true); }
        });
    }

    @Override protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }

    /** Dirección de este móvil en la wifi. Si da zona wifi, manda esa. */
    static String direccion() {
        String mejor = "";
        int nota = 0;
        try {
            for (NetworkInterface r : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!r.isUp() || r.isLoopback()) continue;
                String n = r.getName();
                int p = n.matches("(ap|swlan|softap|wifi_ap).*") ? 4 : n.matches("wlan[1-9].*") ? 3 : n.startsWith("wlan") ? 2 : n.startsWith("eth") ? 1 : 0;
                if (p <= nota) continue;
                for (InetAddress a : Collections.list(r.getInetAddresses()))
                    if (a instanceof Inet4Address && a.isSiteLocalAddress()) { mejor = a.getHostAddress(); nota = p; }
            }
        } catch (Exception e) { /* sin red */ }
        return mejor;
    }

    /** Lo que el juego puede pedirle a la app. */
    class Puente {
        @JavascriptInterface public String ip() { String d = direccion(); return d.isEmpty() ? "" : d + ":" + puerto; }
        @JavascriptInterface public void lista(final String sitio) {
            runOnUiThread(new Runnable() { public void run() {
                if (!sitio.isEmpty()) cajon().edit().putString("telon", sitio + "," + Math.round(getResources().getDisplayMetrics().widthPixels / getResources().getDisplayMetrics().density)).apply();
                sube();
            } });
        }
        // Las franjas de arriba y abajo del móvil, del color de lo que haya en pantalla.
        @JavascriptInterface public void color(final String arriba, final String abajo) {
            runOnUiThread(new Runnable() { public void run() {
                try { getWindow().setStatusBarColor(android.graphics.Color.parseColor(arriba)); getWindow().setNavigationBarColor(android.graphics.Color.parseColor(abajo)); } catch (RuntimeException e) { /* color raro */ }
            } });
        }
        @JavascriptInterface public void wifi(boolean si) { servidor.wifi(si); }
        @JavascriptInterface public void selfie() { runOnUiThread(new Runnable() { public void run() { Principal.this.selfie(); } }); }
        @JavascriptInterface public void ajustes() { abre(new Intent(Settings.ACTION_WIRELESS_SETTINGS)); }
        @JavascriptInterface public void comparte(String texto) {
            abre(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, texto), "Mandar el enlace"));
        }
        // Lo guardado vive aquí además de en el navegador, que lo olvidaría si cambia el puerto.
        @JavascriptInterface public void guarda(String clave, String valor) { cajon().edit().putString(clave, valor).apply(); }
        @JavascriptInterface public String lee(String clave) { return cajon().getString(clave, ""); }
        private android.content.SharedPreferences cajon() { return getSharedPreferences("empanao", Context.MODE_PRIVATE); }
        private void abre(final Intent i) {
            runOnUiThread(new Runnable() { public void run() { try { startActivity(i); } catch (RuntimeException e) { /* no hay quien lo abra */ } } });
        }
    }
}
