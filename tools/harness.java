import java.io.*;
import java.lang.reflect.*;
import java.net.*;
import java.util.*;

// Named A0 because the online runner starts the first class (in name order) that has a main method.
// Runs the student's Main once per test case: fresh classes, its own input, its own output.
// stdin: one base64 line per case. stdout: "---CASE k---", the output, "---ERR k---", the error text (if any).
class A0 {
    static class Case extends ThreadGroup {
        final ByteArrayOutputStream out = new ByteArrayOutputStream();
        final StringBuffer err = new StringBuffer();
        Case() { super("main"); }
        public void uncaughtException(Thread t, Throwable e) {
            StringBuilder s = new StringBuilder("Exception in thread \"" + t.getName() + "\" " + e);
            for (StackTraceElement f : e.getStackTrace())
                if ("Main.java".equals(f.getFileName())) s.append("\n    at line ").append(f.getLineNumber()).append(" (").append(f.getClassName()).append('.').append(f.getMethodName()).append(')');
            err.append(s).append('\n');
        }
    }
    // System.out is shared, so each write goes to the test case that the printing thread belongs to.
    static class Route extends OutputStream {
        public void write(int b) { write(new byte[] { (byte) b }, 0, 1); }
        public void write(byte[] b, int off, int len) {
            for (ThreadGroup g = Thread.currentThread().getThreadGroup(); g != null; g = g.getParent())
                if (g instanceof Case) { ByteArrayOutputStream o = ((Case) g).out; if (o.size() < 20000) o.write(b, off, len); return; }
        }
    }
    static boolean busy(ThreadGroup g) {
        Thread[] ts = new Thread[g.activeCount() + 20];
        int n = g.enumerate(ts);
        for (int i = 0; i < n; i++) if (ts[i].isAlive() && !ts[i].isDaemon()) return true;
        return false;
    }
    public static void main(String[] a) throws Exception {
        PrintStream real = System.out;
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        URL dir = A0.class.getProtectionDomain().getCodeSource().getLocation();
        System.setOut(new PrintStream(new Route(), true));
        System.setErr(new PrintStream(OutputStream.nullOutputStream()));
        String line;
        for (int k = 1; (line = in.readLine()) != null; k++) {
            System.setIn(new ByteArrayInputStream(Base64.getDecoder().decode(line.trim())));
            Case g = new Case();
            ClassLoader cl = new URLClassLoader(new URL[] { dir }, ClassLoader.getPlatformClassLoader());
            Thread t = new Thread(g, () -> {
                try {
                    Method m = Class.forName("Main", true, cl).getMethod("main", String[].class);
                    m.setAccessible(true);
                    m.invoke(null, (Object) new String[0]);
                } catch (InvocationTargetException e) { g.uncaughtException(Thread.currentThread(), e.getCause()); }
                catch (ReflectiveOperationException e) { g.err.append("No method \"public static void main(String[] args)\" found in class Main."); }
            }, "main");
            t.setContextClassLoader(cl);
            t.start();
            long end = System.currentTimeMillis() + 4000;
            while (busy(g) && System.currentTimeMillis() < end) Thread.sleep(2);
            boolean late = busy(g);
            if (late) g.err.append("Time limit: your program was still running after 4 seconds. Look for a loop that never ends or a thread that never finishes.");
            real.print("---CASE " + k + "---\n" + g.out.toString() + "\n---ERR " + k + "---\n" + g.err + "\n");
            real.flush();
            if (late) break;
        }
        Runtime.getRuntime().halt(0);
    }
}
