import com.alvaro.empanao.Servidor;import java.nio.file.*;
public class Prueba{public static void main(String[] a)throws Exception{Servidor s=new Servidor(n->Files.readAllBytes(Paths.get(""+a[0]+"/"+n)),b->java.util.Base64.getEncoder().encodeToString(b));System.out.println(s.empieza(8765));
java.io.BufferedReader r=new java.io.BufferedReader(new java.io.InputStreamReader(System.in));String l;while((l=r.readLine())!=null){s.wifi(l.equals("1"));System.out.println("wifi "+l);}Thread.sleep(9999999);}}
