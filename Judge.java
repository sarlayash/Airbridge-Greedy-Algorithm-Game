import java.io.*;
import java.net.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import javax.tools.*;
public class Judge {
 public static String run(String source,String inputs) throws Exception {
  File dir=Files.createTempDirectory(Paths.get("/files"), "air").toFile();
  File file=new File(dir,"Solution.java");
  Files.writeString(file.toPath(),source);
  ByteArrayOutputStream errors=new ByteArrayOutputStream();
  JavaCompiler compiler=ToolProvider.getSystemJavaCompiler();
  if(compiler==null)return "Compiler unavailable";
  int rc=compiler.run(null,errors,errors,"-proc:none","--release","15",file.getPath());
  if(rc!=0)return errors.toString("UTF-8");
  InputStream in=System.in;
  PrintStream out=System.out,err=System.err;
  StringBuilder result=new StringBuilder("OK");
  try {
   for(String input:inputs.split("@",-1)){
    ByteArrayOutputStream bytes=new ByteArrayOutputStream();
    System.setIn(new ByteArrayInputStream(input.getBytes(StandardCharsets.UTF_8)));
    System.setOut(new PrintStream(bytes));
    System.setErr(System.out);
    try(URLClassLoader loader=new URLClassLoader(new URL[]{dir.toURI().toURL()})){
     loader.loadClass("Solution").getMethod("main",String[].class).invoke(null,(Object)new String[0]);
    }catch(Throwable e){System.out.println("Runtime error: "+(e.getCause()==null?e:e.getCause()));}
    result.append("@").append(bytes.toString("UTF-8").trim().replace("@","[at]"));
   }
  } finally {
   System.setIn(in);System.setOut(out);System.setErr(err);
   file.delete(); for(File f:dir.listFiles())f.delete();dir.delete();
  }
  return result.toString();
 }
}
