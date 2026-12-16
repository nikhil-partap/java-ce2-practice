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

};
