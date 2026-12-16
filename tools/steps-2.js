// Coding steps, topics 4 to 6 (threads). Same format as steps-1.js.
// Every output must be the same on every run: threads are joined, or timed with a wide margin, before anything is printed.
const R = String.raw;
const START = [/\.start\s*\(/, 'Start real threads with start().'];
const JOIN = [/\.join\s*\(/, 'Wait for the threads with join().'];
const SYNC = [/\bsynchronized\b/, 'Protect the shared data with synchronized.'];
module.exports = (T, S) => {
T('threads', '26-27', 'Threads: create, start, join, interrupt', 'Process and thread, Thread and Runnable, start() and run(), sleep(), join(), interrupt()');

S('D1', 'gap', 'Your first thread', 'Complete the thread so that it prints "Hello from" and its name.',
  ['a name for the thread', '"Hello from name", then "main done"'],
  ['A thread is a second line of work inside your program. Extend Thread and put the work in run(). start() begins the new thread, join() waits until it has finished. sleep() and join() can throw InterruptedException, so main says throws InterruptedException.', 'class Worker extends Thread {\n  public void run() {\n    System.out.println(getName());\n  }\n}\nWorker w = new Worker();\nw.start();   // begins\nw.join();    // main waits here'],
  'extends Thread, start, join.', R`import java.util.*;

class Greeter extends «Thread» {
  public void run() {
    System.out.println("Hello from " + getName());
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Greeter g = new Greeter();
    g.setName(new Scanner(System.in).next());
    g.«start()»;
    g.«join()»;
    System.out.println("main done");
  }
}`, ['worker', 'T1', 'Asha', 'x', 'printer-7', 'Main2']);

S('D2', 'gap', 'The Runnable way', 'Write the work as a Runnable and give it to a thread. The task prints the numbers 1 to n.',
  ['n', 'the numbers, then the name of the thread that printed them'],
  ['Runnable is an interface with the single method run(). The task is now separate from the thread, and your class is still free to extend another class. That is why this way is usually preferred. Thread.currentThread() is the thread that runs this line.', 'class Task implements Runnable {\n  public void run() { ... }\n}\nThread t = new Thread(new Task(), "name");\nt.start();'],
  'implements Runnable; pass the task to new Thread(task, "counter").', R`import java.util.*;

class Counter implements «Runnable» {
  int n;

  Counter(int n) {
    this.n = n;
  }

  public void «run()» {
    for (int i = 1; i <= n; i++) System.out.println(i);
    System.out.println("Printed by " + Thread.«currentThread()».getName());
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    int n = new Scanner(System.in).nextInt();
    Thread t = new Thread(«new Counter(n)», "counter");
    t.start();
    t.join();
  }
}`, ['3', '1', '0', '7', '2', '10']);

S('D3', 'fix', 'Fix the bug: run() or start()?', 'The output should say that the work was done by the thread "worker", but it says "main". Fix it.',
  ['two integers', '"Sum: s", then "Done by worker"'],
  ['Calling run() yourself is an ordinary method call: no new thread is made and the current thread does the work. Only start() creates the new thread, which then calls run().', 't.run();     // runs in main, no new thread\nt.start();   // runs in the new thread'],
  'One word in main is wrong.', R`import java.util.*;

class Adder implements Runnable {
  int a, b;

  Adder(int a, int b) {
    this.a = a;
    this.b = b;
  }

  public void run() {
    System.out.println("Sum: " + (a + b));
    System.out.println("Done by " + Thread.currentThread().getName());
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Scanner sc = new Scanner(System.in);
    Thread t = new Thread(new Adder(sc.nextInt(), sc.nextInt()), "worker");
    t.«start¦run»();
    t.join();
  }
}`, ['2 3', '0 0', '-5 5', '100 250', '7 -9', '1 1'], [START]);

S('D4', 'gap', 'Get a result back with join()', 'Two threads each add up one half of the numbers. Main waits for both and adds the two results.',
  ['n, then n integers', 'the total'],
  ['run() returns nothing, so the thread keeps its result in a field. Read the field only after join(): before that the thread may still be working.', 'SumTask t = new SumTask(...);\nt.start();\nt.join();              // now it has finished\nint result = t.sum;    // safe to read'],
  'Start both, then join both, then read both sums. Starting and joining one before the other would not be concurrent.', R`import java.util.*;

class SumTask extends Thread {
  int[] a;
  int from, to, sum;

  SumTask(int[] a, int from, int to) {
    this.a = a;
    this.from = from;
    this.to = to;
  }

  public void run() {
    for (int i = from; i < to; i++) «sum += a[i]»;
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] a = new int[n];
    for (int i = 0; i < n; i++) a[i] = sc.nextInt();

    SumTask left = new SumTask(a, 0, n / 2);
    SumTask right = new SumTask(a, «n / 2, n»);
    left.start();
    right.start();
    «left.join()»;
    «right.join()»;
    System.out.println(left.sum + right.sum);
  }
}`, ['5\n1 2 3 4 5', '1\n9', '2\n-1 1', '6\n10 20 30 40 50 60', '4\n0 0 0 0', '7\n1 1 1 1 1 1 1']);

S('D5', 'gap', 'sleep() pauses a thread', 'A thread counts down from n to 1 with a short pause after each number, then prints "Go!".',
  ['n', 'n, n-1, ..., 1, then Go!'],
  ['Thread.sleep(ms) pauses the current thread for that many milliseconds. It can throw InterruptedException. Inside run() you cannot write throws, so you must use try and catch.', 'public void run() {\n  try {\n    Thread.sleep(100);\n  } catch (InterruptedException e) {\n    System.out.println("Interrupted");\n  }\n}'],
  'Thread.sleep(20) inside the loop; the catch needs InterruptedException.', R`import java.util.*;

class Countdown implements Runnable {
  int n;

  Countdown(int n) {
    this.n = n;
  }

  public void run() {
    try {
      for (int i = n; i >= 1; i--) {
        System.out.println(i);
        Thread.«sleep(20)»;
      }
      System.out.println("Go!");
    } catch («InterruptedException» e) {
      System.out.println("Interrupted");
    }
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Thread t = new Thread(new Countdown(new Scanner(System.in).nextInt()));
    t.start();
    t.join();
  }
}`, ['3', '1', '0', '5', '2', '4']);

S('D6', 'gap', 'interrupt() wakes a sleeping thread', 'A thread wants to sleep for a minute. Main wakes it up with an interrupt.',
  ['the name of the thread', '"name sleeps", "name was interrupted", "main ends"'],
  ['t.interrupt() asks thread t to stop what it is doing. If t is sleeping or waiting, it wakes up at once with an InterruptedException. A thread that is busy computing only gets a flag, which it must check itself.', 't.interrupt();   // t is in sleep(): InterruptedException\n\ncatch (InterruptedException e) {\n  // the sleep ended early\n}'],
  'Call interrupt() on t after the short sleep of main.', R`import java.util.*;

class Sleeper implements Runnable {
  public void run() {
    String name = Thread.currentThread().getName();
    try {
      System.out.println(name + " sleeps");
      Thread.sleep(60000);
      System.out.println(name + " woke up by itself");
    } «catch (InterruptedException e)» {
      System.out.println(name + " was interrupted");
    }
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Thread t = new Thread(new Sleeper(), new Scanner(System.in).next());
    t.start();
    Thread.sleep(100);
    t.«interrupt()»;
    t.join();
    System.out.println("main ends");
  }
}`, ['worker', 'T1', 'Bear']);

S('D7', 'gap', 'A loop that stops when asked', 'The thread counts for ever. Main interrupts it, and the loop must notice and end.',
  ['a word', '"word stopped", then "counted: true"'],
  ['A busy thread is not stopped by interrupt(); only its flag is set. Check the flag in the loop condition with isInterrupted().', 'while (!Thread.currentThread().isInterrupted()) {\n  // work\n}'],
  'The loop runs while the current thread is NOT interrupted.', R`import java.util.*;

class Busy extends Thread {
  long count = 0;

  public void run() {
    while («!Thread.currentThread().isInterrupted()») {
      count++;
    }
    System.out.println(getName() + " stopped");
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Busy b = new Busy();
    b.setName(new Scanner(System.in).next());
    b.start();
    Thread.sleep(50);
    b.«interrupt()»;
    b.join();
    System.out.println("counted: " + (b.count > 0));
  }
}`, ['worker', 'loop', 'T9'], [START]);

S('D8', 'method', 'Write the class: find the largest value', 'Write the class MaxTask, a thread that finds the largest number in its part of the array. Main is complete: it gives one part to each of two threads.',
  ['n (at least 2), then n integers', 'the largest value'], null,
  'Extend Thread. Fields: the array, from, to and max. In run() start max at a[from] and compare the rest.', R`import java.util.*;

«class MaxTask extends Thread {
  int[] a;
  int from, to, max;

  MaxTask(int[] a, int from, int to) {
    this.a = a;
    this.from = from;
    this.to = to;
  }

  public void run() {
    max = a[from];
    for (int i = from + 1; i < to; i++) {
      if (a[i] > max) max = a[i];
    }
  }
}¦// write the class MaxTask here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int[] a = new int[n];
    for (int i = 0; i < n; i++) a[i] = sc.nextInt();

    MaxTask t1 = new MaxTask(a, 0, n / 2);
    MaxTask t2 = new MaxTask(a, n / 2, n);
    t1.start();
    t2.start();
    t1.join();
    t2.join();
    System.out.println(Math.max(t1.max, t2.max));
  }
}`, ['6\n3 9 2 8 1 7', '2\n5 4', '3\n-5 -2 -9', '5\n1 2 3 4 5', '4\n7 7 7 7', '6\n100 1 1 1 1 99'], [[/extends\s+Thread/, 'MaxTask must extend Thread.']]);

S('D9', 'exam5', 'Factorials, one thread each', 'Read n numbers. Start one thread per number; each computes the factorial of its number. When all have finished, main prints the results in the order of the input.',
  ['n, then n integers from 0 to 20', '"k! = result" per number'], null,
  'Keep the threads in an array. One loop creates and starts them, a second loop joins them and prints. Use long for the result.', R`import java.util.*;

«class FactorialTask extends Thread {
  int k;
  long result = 1;

  FactorialTask(int k) {
    this.k = k;
  }

  public void run() {
    for (int i = 2; i <= k; i++) result *= i;
  }
}¦// write your thread class here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    FactorialTask[] tasks = new FactorialTask[n];
    for (int i = 0; i < n; i++) {
      tasks[i] = new FactorialTask(sc.nextInt());
      tasks[i].start();
    }
    for (FactorialTask t : tasks) {
      t.join();
      System.out.println(t.k + "! = " + t.result);
    }¦// write your code here»
  }
}`, ['3\n5 3 10', '1\n0', '2\n20 1', '5\n1 2 3 4 5', '4\n7 7 7 7', '3\n13 0 12'], [START, JOIN]);

S('D10', 'exam5', 'Stages in the right order', 'A build has n stages. Each stage runs in its own thread, named after the stage, and prints "name started", sleeps 10 ms and prints "name finished". A stage may begin only when the one before it has finished. At the end main prints "Build complete" and the number of stages.',
  ['n, then n stage names', 'two lines per stage, then "Build complete: n"'], null,
  'Implement Runnable and take the name from Thread.currentThread().getName(). Call join() right after start(), inside the loop.', R`import java.util.*;

«class Stage implements Runnable {
  public void run() {
    String name = Thread.currentThread().getName();
    System.out.println(name + " started");
    try {
      Thread.sleep(10);
    } catch (InterruptedException e) {
      return;
    }
    System.out.println(name + " finished");
  }
}¦// write your Runnable here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    for (int i = 0; i < n; i++) {
      Thread t = new Thread(new Stage(), sc.next());
      t.start();
      t.join();
    }
    System.out.println("Build complete: " + n);¦// write your code here»
  }
}`, ['3\ncompile test deploy', '1\nonly', '2\nb a', '4\nw x y z', '3\ns1 s2 s3', '5\na b c d e'], [START, JOIN]);

S('D11', 'exam10', 'Section results in parallel', 'A college has n sections. For each section one thread computes the total, the highest mark and the number of students who passed (40 or more). After all threads have finished, main prints the sections by total, highest first (equal totals by name), and then the name of the section with the highest single mark (the first such section in the printed list).',
  ['n, then per section: name, number of students k, and k marks', '"name total highest passed" per section, then "Topper in: name"'], null,
  'Write a class that extends Thread with the fields name, marks, total, highest and passed. Join all threads before you sort the list with a Comparator.', R`import java.util.*;

«class Section extends Thread {
  String title;
  int[] marks;
  int total, highest, passed;

  Section(String title, int[] marks) {
    this.title = title;
    this.marks = marks;
  }

  public void run() {
    for (int m : marks) {
      total += m;
      if (m > highest) highest = m;
      if (m >= 40) passed++;
    }
  }
}¦// write your thread class here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Section> list = new ArrayList<>();
    for (int i = 0; i < n; i++) {
      String title = sc.next();
      int[] marks = new int[sc.nextInt()];
      for (int j = 0; j < marks.length; j++) marks[j] = sc.nextInt();
      list.add(new Section(title, marks));
    }
    for (Section s : list) s.start();
    for (Section s : list) s.join();
    Collections.sort(list, new Comparator<Section>() {
      public int compare(Section a, Section b) {
        if (a.total != b.total) return Integer.compare(b.total, a.total);
        return a.title.compareTo(b.title);
      }
    });
    Section top = list.get(0);
    for (Section s : list) {
      System.out.println(s.title + " " + s.total + " " + s.highest + " " + s.passed);
      if (s.highest > top.highest) top = s;
    }
    System.out.println("Topper in: " + top.title);¦// write your code here»
  }
}`, ['3\nG1 3 50 60 70\nG2 2 99 20\nG3 3 60 60 60', '1\nA 1 0', '2\nY 2 10 90\nX 2 50 50', '3\nc 2 40 39\nb 2 39 40\na 2 41 38', '2\np 4 100 100 100 100\nq 1 100', '4\na 1 10\nb 1 20\nc 1 30\nd 3 5 5 5'], [START, JOIN]);

T('life', '28-29', 'Thread lifecycle and scheduling', 'NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED, daemon threads, priorities');

S('E1', 'gap', 'Before and after: NEW and TERMINATED', 'Print the state of a thread before it is started and after it has finished, and whether it is alive.',
  ['the name of the thread', 'four lines'],
  ['getState() tells where a thread is in its life. Created but not started: NEW. run() has ended: TERMINATED. isAlive() is true only in between: started and not yet finished.', 'Thread t = new Thread(task);\nt.getState();   // NEW\nt.start();\nt.join();\nt.getState();   // TERMINATED\nt.isAlive();    // false'],
  'getState() twice, isAlive() at the end.', R`import java.util.*;

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Thread t = new Thread(new Runnable() {
      public void run() {
        System.out.println(Thread.currentThread().getName() + " works");
      }
    });
    t.setName(new Scanner(System.in).next());

    System.out.println("Before start: " + t.«getState()»);
    t.«start()»;
    t.«join()»;
    System.out.println("After join: " + t.getState());
    System.out.println("Alive: " + t.«isAlive()»);
  }
}`, ['worker', 'T1', 'abc']);

S('E2', 'gap', 'TIMED_WAITING: asleep with an end time', 'Look at a thread while it sleeps.',
  ['the name of the thread', '"name is TIMED_WAITING", then "name is TERMINATED"'],
  ['A thread in sleep(ms), join(ms) or wait(ms) is TIMED_WAITING: it goes on by itself when the time is over. To see this state, main must wait a moment so that the thread has really fallen asleep.', 't.start();\nThread.sleep(100);   // give t time to fall asleep\nt.getState();        // TIMED_WAITING'],
  'The thread sleeps 400 ms, main only 100 ms, then looks at t.getState().', R`import java.util.*;

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Thread t = new Thread(new Runnable() {
      public void run() {
        try {
          Thread.«sleep(400)»;
        } catch (InterruptedException e) { }
      }
    }, new Scanner(System.in).next());

    t.start();
    Thread.«sleep(100)»;
    System.out.println(t.getName() + " is " + «t.getState()»);
    t.join();
    System.out.println(t.getName() + " is " + t.getState());
  }
}`, ['sleeper', 'T1', 'nap']);

S('E3', 'gap', 'WAITING and BLOCKED', 'Thread a holds a lock and sleeps. Thread b wants the same lock. Thread c waits for a with join(). Print the states of all three.',
  ['a title, which is printed first', 'the title, then the three states'],
  ['WAITING: waiting for another thread without an end time, with join() or wait(). BLOCKED: waiting to enter a synchronized block because another thread holds the lock. synchronized (lock) { } lets in one thread at a time.', 'synchronized (lock) {   // others that want this lock: BLOCKED\n  ...\n}\na.join();               // the caller is WAITING'],
  'b needs the same lock as a: synchronized (lock). c calls a.join().', R`import java.util.*;

public class Main {
  static final Object lock = new Object();

  public static void main(String[] args) throws InterruptedException {
    System.out.println(new Scanner(System.in).next());
    Thread a = new Thread(new Runnable() {
      public void run() {
        synchronized (lock) {
          try { Thread.sleep(500); } catch (InterruptedException e) { }
        }
      }
    });
    Thread b = new Thread(new Runnable() {
      public void run() {
        synchronized («lock») { }
      }
    });
    Thread c = new Thread(new Runnable() {
      public void run() {
        try { «a.join()»; } catch (InterruptedException e) { }
      }
    });
    a.start();
    Thread.sleep(100);
    b.start();
    c.start();
    Thread.sleep(100);
    System.out.println("a: " + a.getState());
    System.out.println("b: " + b.getState());
    System.out.println("c: " + c.getState());
  }
}`, ['States', 'Run2']);

S('E4', 'gap', 'Daemon: a helper that does not keep the program alive', 'Make the clock thread a daemon, so that the program ends although the clock would tick for ever.',
  ['n, how many lines main prints', '"Daemon: true", then "work 1" to "work n"'],
  ['A program ends when all normal (user) threads have ended. Daemon threads do not count: they are cut off at that moment. setDaemon(true) must come before start(), otherwise IllegalThreadStateException.', 't.setDaemon(true);   // before start\nt.start();\nt.isDaemon();        // true'],
  'setDaemon(true) before start(); isDaemon() to check.', R`import java.util.*;

public class Main {
  public static void main(String[] args) throws InterruptedException {
    int n = new Scanner(System.in).nextInt();
    Thread clock = new Thread(new Runnable() {
      public void run() {
        while (true) {
          try { Thread.sleep(10); } catch (InterruptedException e) { return; }
        }
      }
    });
    clock.«setDaemon(true)»;
    clock.start();
    System.out.println("Daemon: " + clock.«isDaemon()»);
    for (int i = 1; i <= n; i++) System.out.println("work " + i);
  }
}`, ['3', '1', '0', '5', '2', '4']);

S('E5', 'gap', 'Priorities', 'Give three threads the lowest, the normal and the highest priority, then set one to the value that was read.',
  ['p, a number from 1 to 10', 'the three standard priorities, then p'],
  ['A priority from 1 to 10 is a hint to the scheduler, never a guarantee of the order. The constants are MIN_PRIORITY (1), NORM_PRIORITY (5) and MAX_PRIORITY (10). A new thread gets the priority of the thread that created it; for main that is 5. Other values throw IllegalArgumentException.', 't.setPriority(Thread.MAX_PRIORITY);\nt.getPriority();   // 10'],
  'Thread.MIN_PRIORITY, Thread.MAX_PRIORITY, setPriority, getPriority.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    int p = new Scanner(System.in).nextInt();
    Thread low = new Thread(), normal = new Thread(), high = new Thread();
    low.setPriority(Thread.«MIN_PRIORITY»);
    high.setPriority(Thread.«MAX_PRIORITY»);
    System.out.println(low.getPriority() + " " + normal.getPriority() + " " + high.«getPriority()»);
    low.«setPriority(p)»;
    System.out.println(low.getPriority());
  }
}`, ['7', '1', '10', '5', '3', '9']);

S('E6', 'fix', 'Fix the bug: started twice', 'The task should run n times, each time in a thread, one after the other. The program crashes with IllegalThreadStateException. Fix it.',
  ['n', '"run 1" to "run n"'],
  ['A thread can be started only once, even when it has finished. To do the same work again, create a new Thread object. The Runnable can be used again.', 'Thread t = new Thread(task);\nt.start();\nt.join();\nt.start();   // IllegalThreadStateException'],
  'Move the line that creates the thread into the loop.', R`import java.util.*;

class Task implements Runnable {
  int runs = 0;

  public void run() {
    runs++;
    System.out.println("run " + runs);
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    int n = new Scanner(System.in).nextInt();
    Task task = new Task();
    «for (int i = 0; i < n; i++) {
      Thread t = new Thread(task);
      t.start();
      t.join();
    }¦Thread t = new Thread(task);
    for (int i = 0; i < n; i++) {
      t.start();
      t.join();
    }»
  }
}`, ['3', '1', '0', '5', '2', '4'], [START]);

S('E7', 'method', 'Write a method: describe a thread', 'Complete describe(t). It returns the text "name, priority p, daemon or user, state" for a thread.',
  ['n, then n lines "name priority daemon" (daemon is true or false)', 'one description per thread, for example "T1, priority 7, user, NEW"'], null,
  'getName(), getPriority(), isDaemon(), getState(). Use isDaemon() ? "daemon" : "user".', R`import java.util.*;

public class Main {
  static String describe(Thread t) {
    «return t.getName() + ", priority " + t.getPriority() + ", "
        + (t.isDaemon() ? "daemon" : "user") + ", " + t.getState();¦// write your code here
    return "";»
  }

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    for (int i = 0; i < n; i++) {
      Thread t = new Thread(sc.next());
      t.setPriority(sc.nextInt());
      t.setDaemon(sc.nextBoolean());
      System.out.println(describe(t));
    }
  }
}`, ['2\nT1 7 false\nT2 1 true', '1\nx 5 false', '3\na 10 true\nb 10 false\nc 1 false', '1\nlog 2 true', '2\np 3 true\nq 4 true', '4\nw 1 false\nx 2 true\ny 3 false\nz 4 true']);

S('E8', 'exam5', 'Trace the life of a thread', 'For each name, create a thread that sleeps 120 ms. Print its state before start(), again 40 ms after start(), and after join(). Handle the threads one after the other.',
  ['n, then n names', '"name: NEW -> TIMED_WAITING -> TERMINATED" per thread, made from the real states'], null,
  'Save each state in a Thread.State variable (or a String) at the right moment and print the line at the end.', R`import java.util.*;

«class Nap implements Runnable {
  public void run() {
    try {
      Thread.sleep(120);
    } catch (InterruptedException e) {
      return;
    }
  }
}¦// write your Runnable here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    for (int i = 0; i < n; i++) {
      Thread t = new Thread(new Nap(), sc.next());
      Thread.State s1 = t.getState();
      t.start();
      Thread.sleep(40);
      Thread.State s2 = t.getState();
      t.join();
      System.out.println(t.getName() + ": " + s1 + " -> " + s2 + " -> " + t.getState());
    }¦// write your code here»
  }
}`, ['2\nT1 T2', '1\nworker', '3\na b c'], [START, JOIN, [/getState\s*\(/, 'Read the real state with getState().']]);

S('E9', 'exam5', 'Workers with a supervisor', 'Create n worker threads with the given names and priorities, and one daemon thread named "supervisor" that loops for ever with short sleeps. Start the supervisor, then the workers. Each worker computes the sum 1 to k. When all workers have finished, print "name priority sum" for each, highest priority first (equal priorities in the order of input), then "supervisor alive: " and whether it is alive, and "daemon: " and whether it is a daemon.',
  ['n, then n lines "name priority k"', 'the lines described above'], null,
  'setDaemon(true) before start(). Collections.sort keeps equal items in their order, so a Comparator on the priority is enough.', R`import java.util.*;

«class Worker extends Thread {
  int k;
  long sum;

  Worker(String name, int priority, int k) {
    super(name);
    setPriority(priority);
    this.k = k;
  }

  public void run() {
    for (int i = 1; i <= k; i++) sum += i;
  }
}¦// write your thread class here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Thread supervisor = new Thread(new Runnable() {
      public void run() {
        while (true) {
          try { Thread.sleep(20); } catch (InterruptedException e) { return; }
        }
      }
    }, "supervisor");
    supervisor.setDaemon(true);
    supervisor.start();

    List<Worker> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(new Worker(sc.next(), sc.nextInt(), sc.nextInt()));
    for (Worker w : list) w.start();
    for (Worker w : list) w.join();
    Collections.sort(list, new Comparator<Worker>() {
      public int compare(Worker a, Worker b) {
        return Integer.compare(b.getPriority(), a.getPriority());
      }
    });
    for (Worker w : list) System.out.println(w.getName() + " " + w.getPriority() + " " + w.sum);
    System.out.println("supervisor alive: " + supervisor.isAlive());
    System.out.println("daemon: " + supervisor.isDaemon());¦// write your code here»
  }
}`, ['3\nA 2 10\nB 9 100\nC 5 4', '1\nx 5 0', '3\nc 5 1\nb 5 2\na 5 3', '2\np 1 1000\nq 10 100000', '4\na 3 5\nb 4 5\nc 3 6\nd 4 6', '2\nm 7 1\nn 8 2'], [START, JOIN, [/setDaemon\s*\(\s*true/, 'The supervisor must be a daemon: setDaemon(true).']]);

T('sync', '30-31', 'Shared data and synchronization', 'Race conditions, critical sections, synchronized methods and blocks, intrinsic locks, volatile');

S('F1', 'gap', 'A counter that loses nothing', 'Two threads add to the same counter, n times each. Protect the method so that the result is always 2n.',
  ['n', 'the final count'],
  ['count++ is really three steps: read, add, write. If two threads do it at the same moment, one addition is lost. This is a race condition. A synchronized method lets only one thread in at a time, using the lock of the object.', 'synchronized void add() {   // one thread at a time\n  count++;\n}'],
  'The missing word stands before void.', R`import java.util.*;

class Counter {
  int count = 0;

  «synchronized» void add() {
    count++;
  }
}

class Adder extends Thread {
  Counter c;
  int n;

  Adder(Counter c, int n) {
    this.c = c;
    this.n = n;
  }

  public void run() {
    for (int i = 0; i < n; i++) c.«add()»;
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    int n = new Scanner(System.in).nextInt();
    Counter c = new Counter();
    Adder a = new Adder(c, n), b = new Adder(c, n);
    a.start();
    b.start();
    a.join();
    b.join();
    System.out.println(c.count);
  }
}`, ['100000', '1', '0', '200000', '54321', '150000'], [SYNC]);

S('F2', 'gap', 'A synchronized block', 'Each deposit first does slow work that is not shared, then changes the balance. Lock only the part that changes the balance.',
  ['n, the number of threads, then the amount each one deposits', 'the balance'],
  ['The critical section is the code that uses shared data. A synchronized block locks only these lines, so the rest can run at the same time. In the brackets you say whose lock is used; this means the lock of the current object.', 'void work() {\n  // not shared: no lock needed\n  synchronized (this) {\n    total += x;      // critical section\n  }\n}'],
  'synchronized (this) around the line that changes balance.', R`import java.util.*;

class Account {
  int balance = 0;

  void deposit(int amount) {
    try { Thread.sleep(5); } catch (InterruptedException e) { }
    «synchronized (this)» {
      balance += «amount»;
    }
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt(), amount = sc.nextInt();
    Account acc = new Account();
    Thread[] t = new Thread[n];
    for (int i = 0; i < n; i++) {
      t[i] = new Thread(new Runnable() {
        public void run() {
          for (int k = 0; k < 10; k++) acc.deposit(amount);
        }
      });
      t[i].start();
    }
    for (Thread x : t) x.join();
    System.out.println(acc.balance);
  }
}`, ['4 100', '1 5', '10 1', '2 250', '6 10', '8 3'], [SYNC]);

S('F3', 'gap', 'Two locks for two independent things', 'Likes and views have nothing to do with each other. Give each its own lock, so that counting views never has to wait for likes.',
  ['n', 'likes and views'],
  ['Any object can be a lock. Two blocks exclude each other only if they use the same lock object. Separate locks for independent data let more threads work at once.', 'private final Object lockA = new Object();\nprivate final Object lockB = new Object();\n\nsynchronized (lockA) { a++; }\nsynchronized (lockB) { b++; }'],
  'new Object() as the second lock; synchronized (viewLock) for the views.', R`import java.util.*;

class Post {
  int likes, views;
  private final Object likeLock = new Object();
  private final Object viewLock = «new Object()»;

  void like() {
    synchronized (likeLock) { likes++; }
  }

  void view() {
    «synchronized (viewLock)» { views++; }
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    int n = new Scanner(System.in).nextInt();
    Post p = new Post();
    Runnable visitor = new Runnable() {
      public void run() {
        for (int i = 0; i < n; i++) {
          p.view();
          if (i % 2 == 0) p.like();
        }
      }
    };
    Thread a = new Thread(visitor), b = new Thread(visitor);
    a.start();
    b.start();
    a.join();
    b.join();
    System.out.println("likes " + p.likes);
    System.out.println("views " + p.views);
  }
}`, ['100000', '1', '0', '50001', '200000', '7'], [SYNC]);

S('F4', 'fix', 'Fix the bug: a lock that locks nothing', 'The total comes out wrong although there is a synchronized block. Find out why and fix it.',
  ['n', 'the total, which should be 3n'],
  ['Threads exclude each other only when they lock the same object. new Object() inside the method makes a new lock every time, so nobody ever waits. The lock must be one shared object; for static data it is usually the class itself.', 'synchronized (Main.class) { ... }          // one lock for the class\n\nstatic final Object lock = new Object();   // or one shared object'],
  'Lock something all three threads share, for example Main.class.', R`import java.util.*;

public class Main {
  static int total = 0;

  static void add() {
    synchronized («Main.class¦new Object()») {
      total++;
    }
  }

  public static void main(String[] args) throws InterruptedException {
    int n = new Scanner(System.in).nextInt();
    Thread[] t = new Thread[3];
    for (int i = 0; i < 3; i++) {
      t[i] = new Thread(new Runnable() {
        public void run() {
          for (int k = 0; k < n; k++) add();
        }
      });
      t[i].start();
    }
    for (Thread x : t) x.join();
    System.out.println(total);
  }
}`, ['100000', '1', '0', '200000', '99999', '150000'], [SYNC]);

S('F5', 'fix', 'Fix the bug: check and act must stay together', 'Ten people each want to take the same amount from one account. The balance must never go below 0, but it does. Fix withdraw.',
  ['the balance, then the amount each person wants', '"paid: k" and "left: b"'],
  ['If you check a condition and then act on it, both must be inside the same lock. Otherwise another thread can change the data between the check and the action.', 'synchronized boolean take(int x) {\n  if (balance < x) return false;   // check\n  balance -= x;                    // act\n  return true;\n}'],
  'Make the whole method synchronized, not only the last lines.', R`import java.util.*;

class Account {
  int balance;

  Account(int balance) {
    this.balance = balance;
  }

  «synchronized boolean withdraw(int amount) {
    if (balance < amount) return false;
    pause();
    balance -= amount;
    return true;
  }¦boolean withdraw(int amount) {
    if (balance < amount) return false;
    pause();
    synchronized (this) {
      balance -= amount;
    }
    return true;
  }»

  void pause() {   // makes the bug easy to see
    try { Thread.sleep(3); } catch (InterruptedException e) { }
  }
}

class Person extends Thread {
  Account acc;
  int amount;
  boolean paid;

  Person(Account acc, int amount) {
    this.acc = acc;
    this.amount = amount;
  }

  public void run() {
    paid = acc.withdraw(amount);
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Scanner sc = new Scanner(System.in);
    Account acc = new Account(sc.nextInt());
    int amount = sc.nextInt(), paid = 0;
    Person[] p = new Person[10];
    for (int i = 0; i < 10; i++) p[i] = new Person(acc, amount);
    for (Person x : p) x.start();
    for (Person x : p) x.join();
    for (Person x : p) if (x.paid) paid++;
    System.out.println("paid: " + paid);
    System.out.println("left: " + acc.balance);
  }
}`, ['500 100', '1000 100', '50 100', '350 100', '99 10', '7 2'], [SYNC]);

S('F6', 'gap', 'volatile: see the change', 'Main sets a flag to stop the worker. Make sure that the worker sees the change.',
  ['a word', '"word stopped"'],
  ['A thread may keep its own copy of a field and never see that another thread changed it. volatile makes every read and write go to the shared memory, so changes are visible. It does not make count++ safe: that still needs a lock.', 'volatile boolean running = true;   // changes are visible at once\n\nvolatile int count;\ncount++;                          // still a race condition'],
  'The missing word stands before boolean.', R`import java.util.*;

class Worker extends Thread {
  «volatile» boolean running = true;

  public void run() {
    long work = 0;
    while («running») work++;
    System.out.println(getName() + " stopped");
  }
}

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Worker w = new Worker();
    w.setName(new Scanner(System.in).next());
    w.start();
    Thread.sleep(50);
    w.running = «false»;
    w.join();
  }
}`, ['worker', 'T1', 'loop'], [[/\bvolatile\b/, 'Declare the flag volatile.']]);

S('F7', 'method', 'Write the class: a safe bank account', 'Write the class BankAccount with the methods deposit(amount), withdraw(amount), which returns false and changes nothing if there is not enough money, and getBalance(). It must be safe for many threads. Main is complete.',
  ['the first balance, n and the amount', 'the balance after n threads each deposited 100 times and withdrew 99 times, then one withdrawal that is too large'], null,
  'All three methods are synchronized. withdraw checks first.', R`import java.util.*;

«class BankAccount {
  private int balance;

  BankAccount(int balance) {
    this.balance = balance;
  }

  synchronized void deposit(int amount) {
    balance += amount;
  }

  synchronized boolean withdraw(int amount) {
    if (amount > balance) return false;
    balance -= amount;
    return true;
  }

  synchronized int getBalance() {
    return balance;
  }
}¦// write the class BankAccount here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    Scanner sc = new Scanner(System.in);
    BankAccount acc = new BankAccount(sc.nextInt());
    int n = sc.nextInt(), amount = sc.nextInt();
    Thread[] t = new Thread[n];
    for (int i = 0; i < n; i++) {
      t[i] = new Thread(new Runnable() {
        public void run() {
          acc.deposit(amount);
          for (int k = 0; k < 99; k++) {
            acc.deposit(amount);
            acc.withdraw(amount);
          }
        }
      });
      t[i].start();
    }
    for (Thread x : t) x.join();
    System.out.println(acc.getBalance());
    System.out.println(acc.withdraw(acc.getBalance() + 1));
    System.out.println(acc.getBalance());
  }
}`, ['1000 5 10', '0 1 1', '50 10 7', '1 2 100', '0 8 25', '300 3 0'], [SYNC]);

S('F8', 'exam5', 'One counter, many threads', 'Start n threads. Each one adds 1 to a shared counter m times. Print the expected and the actual result and "Correct" or "Wrong".',
  ['n and m', '"Expected: x", "Actual: y", then Correct or Wrong'], null,
  'A Counter class with a synchronized add(). Keep the threads in an array and join them all before printing.', R`import java.util.*;

«class Counter {
  private int count = 0;

  synchronized void add() {
    count++;
  }

  int get() {
    return count;
  }
}¦// write your classes here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt(), m = sc.nextInt();
    Counter c = new Counter();
    Thread[] t = new Thread[n];
    for (int i = 0; i < n; i++) {
      t[i] = new Thread(new Runnable() {
        public void run() {
          for (int k = 0; k < m; k++) c.add();
        }
      });
      t[i].start();
    }
    for (Thread x : t) x.join();
    System.out.println("Expected: " + n * m);
    System.out.println("Actual: " + c.get());
    System.out.println(c.get() == n * m ? "Correct" : "Wrong");¦// write your code here»
  }
}`, ['4 50000', '1 1', '10 10000', '3 0', '2 200000', '20 5000'], [START, JOIN, SYNC]);

S('F9', 'exam5', 'Ticket counter', 'A show has s seats. n customers, each a thread, all want k seats at the same time. A booking succeeds only if k seats are still free. Print how many bookings succeeded, how many failed and how many seats are left.',
  ['s, n and k', '"Booked: a", "Failed: b", "Left: c"'], null,
  'A class with the seats and the two counters, and one synchronized method book(k) that checks and then changes them.', R`import java.util.*;

«class Show {
  int seats, booked, failed;

  Show(int seats) {
    this.seats = seats;
  }

  synchronized void book(int k) {
    if (seats >= k) {
      seats -= k;
      booked++;
    } else {
      failed++;
    }
  }
}¦// write your classes here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    Show show = new Show(sc.nextInt());
    int n = sc.nextInt(), k = sc.nextInt();
    Thread[] t = new Thread[n];
    for (int i = 0; i < n; i++) {
      t[i] = new Thread(new Runnable() {
        public void run() {
          show.book(k);
        }
      });
      t[i].start();
    }
    for (Thread x : t) x.join();
    System.out.println("Booked: " + show.booked);
    System.out.println("Failed: " + show.failed);
    System.out.println("Left: " + show.seats);¦// write your code here»
  }
}`, ['10 6 2', '5 3 2', '0 2 1', '100 30 3', '100 40 3', '7 1 7'], [START, JOIN, SYNC]);

S('F10', 'exam10', 'Bank with several tellers', 'A bank has accounts that all start at 0. n tellers work at the same time, each in its own thread, and each has a list of transactions "account amount"; a negative amount is a withdrawal, and an account may go below 0. After all tellers have finished, print every account in alphabetical order with its balance, then the number of transactions and the sum of all balances.',
  ['n, then per teller: k, followed by k pairs "account amount"', '"account balance" per account, then "Transactions: x" and "Total: y"'], null,
  'A Bank class with a TreeMap<String, Integer> and a transaction counter, and one synchronized method apply(account, amount). Read all input in main before starting the threads.', R`import java.util.*;

«class Bank {
  Map<String, Integer> balance = new TreeMap<>();
  int transactions = 0;

  synchronized void apply(String account, int amount) {
    balance.put(account, balance.getOrDefault(account, 0) + amount);
    transactions++;
  }
}

class Teller extends Thread {
  Bank bank;
  List<String> accounts = new ArrayList<>();
  List<Integer> amounts = new ArrayList<>();

  Teller(Bank bank) {
    this.bank = bank;
  }

  public void run() {
    for (int i = 0; i < accounts.size(); i++) bank.apply(accounts.get(i), amounts.get(i));
  }
}¦// write your classes here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Bank bank = new Bank();
    List<Teller> tellers = new ArrayList<>();
    for (int i = 0; i < n; i++) {
      Teller t = new Teller(bank);
      int k = sc.nextInt();
      while (k-- > 0) {
        t.accounts.add(sc.next());
        t.amounts.add(sc.nextInt());
      }
      tellers.add(t);
    }
    for (Teller t : tellers) t.start();
    for (Teller t : tellers) t.join();
    int total = 0;
    for (Map.Entry<String, Integer> e : bank.balance.entrySet()) {
      System.out.println(e.getKey() + " " + e.getValue());
      total += e.getValue();
    }
    System.out.println("Transactions: " + bank.transactions);
    System.out.println("Total: " + total);¦// write your code here»
  }
}`, ['2\n3 A 100 B 50 A -30\n2 B 25 C 10', '1\n1 X -5', '3\n1 c 1\n1 b 1\n1 a 1', '2\n0\n2 m 10 m -10', '4\n2 a 5 b 5\n2 a 5 b 5\n2 a 5 b 5\n2 a 5 b 5', '3\n2 z 100 y 200\n2 y -200 z -100\n1 x 7'], [START, JOIN, SYNC]);

S('F11', 'exam10', 'Workers and a shared order queue', 'Orders wait in one shared queue. n worker threads take orders from it until it is empty; each order must be handled exactly once. Handling an order means adding quantity times price to the revenue of the product. When all workers have finished, print the products by revenue, highest first (equal revenue by name), then "Orders handled: m" and "Revenue: r".',
  ['n (workers) and m (orders), then m lines "product quantity price"', 'the report described above'], null,
  'Shared object: a Queue of orders, a Map for the revenue and a counter. The synchronized method next() returns queue.poll(). Each worker loops until next() gives null.', R`import java.util.*;

«class Order {
  String product;
  int money;

  Order(String product, int money) {
    this.product = product;
    this.money = money;
  }
}

class Desk {
  Queue<Order> orders = new LinkedList<>();
  Map<String, Integer> revenue = new TreeMap<>();
  int handled = 0;

  synchronized Order next() {
    return orders.poll();
  }

  synchronized void handle(Order o) {
    revenue.put(o.product, revenue.getOrDefault(o.product, 0) + o.money);
    handled++;
  }
}

class Worker extends Thread {
  Desk desk;

  Worker(Desk desk) {
    this.desk = desk;
  }

  public void run() {
    Order o = desk.next();
    while (o != null) {
      desk.handle(o);
      o = desk.next();
    }
  }
}¦// write your classes here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt(), m = sc.nextInt();
    Desk desk = new Desk();
    for (int i = 0; i < m; i++) desk.orders.offer(new Order(sc.next(), sc.nextInt() * sc.nextInt()));
    Worker[] w = new Worker[n];
    for (int i = 0; i < n; i++) {
      w[i] = new Worker(desk);
      w[i].start();
    }
    for (Worker x : w) x.join();

    List<Map.Entry<String, Integer>> list = new ArrayList<>(desk.revenue.entrySet());
    Collections.sort(list, new Comparator<Map.Entry<String, Integer>>() {
      public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {
        int c = Integer.compare(b.getValue(), a.getValue());
        return c != 0 ? c : a.getKey().compareTo(b.getKey());
      }
    });
    int total = 0;
    for (Map.Entry<String, Integer> e : list) {
      System.out.println(e.getKey() + " " + e.getValue());
      total += e.getValue();
    }
    System.out.println("Orders handled: " + desk.handled);
    System.out.println("Revenue: " + total);¦// write your code here»
  }
}`, ['2 4\npen 10 5\nbag 1 900\npen 2 5\ncup 6 10', '3 1\na 1 1', '1 3\nc 1 5\nb 1 5\na 1 5', '4 0', '5 6\nx 1 1\ny 2 2\nx 3 3\ny 4 4\nz 5 5\nx 6 6', '2 5\nm 10 10\nn 20 5\no 100 1\nm 1 1\nn 0 9'], [START, JOIN, SYNC]);

S('F12', 'exam10', 'Count words in parallel', 'Each of n lines of text is counted by its own thread. All threads add to one shared map. A word is counted without regard to capital letters. Print the words by count, highest first (equal counts in alphabetical order), then "Different words: d" and "Longest: w" (the longest word; if there are several, the first in the alphabet).',
  ['n, then n lines of text (words separated by one space)', 'the report described above'], null,
  'Read n with Integer.parseInt(sc.nextLine()). Split a line with split(" ") and use toLowerCase(). The method that changes the map is synchronized.', R`import java.util.*;

«class WordCount {
  Map<String, Integer> count = new TreeMap<>();

  synchronized void add(String w) {
    count.put(w, count.getOrDefault(w, 0) + 1);
  }
}

class LineTask implements Runnable {
  String line;
  WordCount wc;

  LineTask(String line, WordCount wc) {
    this.line = line;
    this.wc = wc;
  }

  public void run() {
    for (String w : line.split(" ")) wc.add(w.toLowerCase());
  }
}¦// write your classes here»

public class Main {
  public static void main(String[] args) throws InterruptedException {
    «Scanner sc = new Scanner(System.in);
    int n = Integer.parseInt(sc.nextLine());
    WordCount wc = new WordCount();
    Thread[] t = new Thread[n];
    for (int i = 0; i < n; i++) {
      t[i] = new Thread(new LineTask(sc.nextLine(), wc));
      t[i].start();
    }
    for (Thread x : t) x.join();

    String longest = "";
    for (String w : wc.count.keySet()) if (w.length() > longest.length()) longest = w;
    List<Map.Entry<String, Integer>> list = new ArrayList<>(wc.count.entrySet());
    Collections.sort(list, new Comparator<Map.Entry<String, Integer>>() {
      public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {
        int c = Integer.compare(b.getValue(), a.getValue());
        return c != 0 ? c : a.getKey().compareTo(b.getKey());
      }
    });
    for (Map.Entry<String, Integer> e : list) System.out.println(e.getKey() + " " + e.getValue());
    System.out.println("Different words: " + list.size());
    System.out.println("Longest: " + longest);¦// write your code here»
  }
}`, ['2\nJava is fun\nThreads make java fast', '1\none', '3\na b c\nc b a\nB', '2\nThe cat the dog\nTHE bird', '1\nsame Same SAME', '4\nzebra apple\nmango\napple zebra mango\nApple kiwi'], [START, JOIN, SYNC]);
};
