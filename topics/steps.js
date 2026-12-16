// Built by tools/build.js. Do not edit by hand; the source is tools/steps-1.js and steps-2.js.
window.STAGES = [
 {
  "id": "lists",
  "lect": "16-19",
  "title": "Lists and sets",
  "sub": "ArrayList, LinkedList, HashSet, LinkedHashSet, TreeSet"
 },
 {
  "id": "maps",
  "lect": "20-22",
  "title": "Maps, queues and iterators",
  "sub": "HashMap, LinkedHashMap, TreeMap, Queue, Deque, PriorityQueue, Iterator, ListIterator"
 },
 {
  "id": "sort",
  "lect": "23-25",
  "title": "Comparable, Comparator and sorting",
  "sub": "Sorting records, Collections utility methods, record management"
 },
 {
  "id": "threads",
  "lect": "26-27",
  "title": "Threads: create, start, join, interrupt",
  "sub": "Process and thread, Thread and Runnable, start() and run(), sleep(), join(), interrupt()"
 },
 {
  "id": "life",
  "lect": "28-29",
  "title": "Thread lifecycle and scheduling",
  "sub": "NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED, daemon threads, priorities"
 },
 {
  "id": "sync",
  "lect": "30-31",
  "title": "Shared data and synchronization",
  "sub": "Race conditions, critical sections, synchronized methods and blocks, intrinsic locks, volatile"
 }
];
window.STEPS = [
 {
  "n": "A1",
  "stage": "lists",
  "kind": "gap",
  "title": "Your first ArrayList",
  "q": "Read n names, store them in an ArrayList, then print how many there are and the first name.",
  "io": [
   "n, then n names, one per line",
   "the size, then the first name"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<String> names = new ArrayList<>();\n    for (int i = 0; i < n; i++) {\n      names.____(sc.next());\n    }\n    System.out.println(names.____());\n    System.out.println(names.get(____));\n  }\n}",
  "hint": "The three words you need are add, size and get.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<String> names = new ArrayList<>();\n    for (int i = 0; i < n; i++) {\n      names.add(sc.next());\n    }\n    System.out.println(names.size());\n    System.out.println(names.get(0));\n  }\n}",
  "inputs": [
   "3\nAsha\nRavi\nMeera",
   "1\nZoya",
   "4\nTom\nTom\nTom\nJim",
   "2\nbat\nant",
   "5\na\nb\nc\nd\ne",
   "3\nx\ny\nz"
  ],
  "learn": {
   "t": "An ArrayList is an array that grows by itself. add() puts an item at the end, get(i) reads the item at position i (counting from 0), size() tells how many items there are.",
   "c": "List<String> list = new ArrayList<>();\nlist.add(\"pen\");\nlist.get(0);     // \"pen\"\nlist.size();     // 1"
  },
  "expected": [
   "3\nAsha",
   "1\nZoya",
   "4\nTom",
   "2\nbat",
   "5\na",
   "3\nx"
  ]
 },
 {
  "n": "A2",
  "stage": "lists",
  "kind": "gap",
  "title": "Remove by position, remove by value",
  "q": "Read n numbers into a list. Remove the item at position p, then remove the value v. Print the list.",
  "io": [
   "n, then n integers, then p, then v (v is always still in the list)",
   "the list, printed with println"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    int p = sc.nextInt(), v = sc.nextInt();\n    list.remove(____);\n    list.remove(____);\n    System.out.println(list);\n  }\n}",
  "hint": "A plain int means a position. Wrap the value in Integer.valueOf( ).",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    int p = sc.nextInt(), v = sc.nextInt();\n    list.remove(p);\n    list.remove(Integer.valueOf(v));\n    System.out.println(list);\n  }\n}",
  "inputs": [
   "5\n10 20 30 40 50\n0\n40",
   "4\n3 2 1 0\n3\n2",
   "3\n1 1 1\n0\n1",
   "5\n4 3 2 1 0\n4\n1",
   "2\n7 8\n1\n7",
   "6\n5 5 6 6 7 7\n2\n5"
  ],
  "learn": {
   "t": "remove() has two forms. remove(2) removes the item at position 2. To remove the value 2 from a list of Integers you must pass an object: Integer.valueOf(2). This is a favourite exam trap.",
   "c": "list.remove(2);                    // position 2\nlist.remove(Integer.valueOf(2));   // the value 2"
  },
  "expected": [
   "[20, 30, 50]",
   "[3, 1]",
   "[1]",
   "[4, 3, 2]",
   "[]",
   "[5, 6, 7, 7]"
  ]
 },
 {
  "n": "A3",
  "stage": "lists",
  "kind": "gap",
  "title": "A HashSet refuses duplicates",
  "q": "Read n roll numbers. Print every roll number that was entered before, at the moment it repeats. At the end print how many different ones there are.",
  "io": [
   "n, then n integers",
   "\"Duplicate: x\" for each repeat, then \"Unique: k\""
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Set<Integer> seen = new ____<>();\n    for (int i = 0; i < n; i++) {\n      int roll = sc.nextInt();\n      if (!seen.____) {\n        System.out.println(\"Duplicate: \" + roll);\n      }\n    }\n    System.out.println(\"Unique: \" + ____);\n  }\n}",
  "hint": "Use the value returned by add: if it is false, the roll number is a duplicate.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Set<Integer> seen = new HashSet<>();\n    for (int i = 0; i < n; i++) {\n      int roll = sc.nextInt();\n      if (!seen.add(roll)) {\n        System.out.println(\"Duplicate: \" + roll);\n      }\n    }\n    System.out.println(\"Unique: \" + seen.size());\n  }\n}",
  "inputs": [
   "5\n1 2 2 3 1",
   "3\n1 2 3",
   "4\n9 9 9 9",
   "1\n5",
   "6\n10 20 10 20 10 30",
   "2\n-1 -1"
  ],
  "learn": {
   "t": "A HashSet keeps each value once. add() returns true if the value was new and false if it was already there, so it can spot duplicates in one line.",
   "c": "Set<Integer> set = new HashSet<>();\nset.add(5);   // true\nset.add(5);   // false, already there"
  },
  "expected": [
   "Duplicate: 2\nDuplicate: 1\nUnique: 3",
   "Unique: 3",
   "Duplicate: 9\nDuplicate: 9\nDuplicate: 9\nUnique: 1",
   "Unique: 1",
   "Duplicate: 10\nDuplicate: 20\nDuplicate: 10\nUnique: 3",
   "Duplicate: -1\nUnique: 1"
  ]
 },
 {
  "n": "A4",
  "stage": "lists",
  "kind": "gap",
  "title": "Pick the set by the order you need",
  "q": "Read n words. Print the different words in the order they first came, then the different words in alphabetical order.",
  "io": [
   "n, then n words",
   "line 1: the set in first-come order, line 2: the set in sorted order"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Set<String> inOrder = new ____<>();\n    Set<String> sorted = new ____<>();\n    for (int i = 0; i < n; i++) {\n      String w = sc.next();\n      inOrder.add(w);\n      sorted.add(w);\n    }\n    System.out.println(inOrder);\n    System.out.println(sorted);\n  }\n}",
  "hint": "First-come order: LinkedHashSet. Sorted: TreeSet.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Set<String> inOrder = new LinkedHashSet<>();\n    Set<String> sorted = new TreeSet<>();\n    for (int i = 0; i < n; i++) {\n      String w = sc.next();\n      inOrder.add(w);\n      sorted.add(w);\n    }\n    System.out.println(inOrder);\n    System.out.println(sorted);\n  }\n}",
  "inputs": [
   "5\nmango apple mango kiwi apple",
   "3\nc b a",
   "4\nz z z z",
   "6\nred blue green blue red pink",
   "1\nsolo",
   "5\nB a C b A"
  ],
  "learn": {
   "t": "Three sets, one difference: order. HashSet has no fixed order. LinkedHashSet keeps the order of insertion. TreeSet keeps its items sorted.",
   "c": "new HashSet<>()         // no promise about order\nnew LinkedHashSet<>()   // order of insertion\nnew TreeSet<>()         // sorted"
  },
  "expected": [
   "[mango, apple, kiwi]\n[apple, kiwi, mango]",
   "[c, b, a]\n[a, b, c]",
   "[z]\n[z]",
   "[red, blue, green, pink]\n[blue, green, pink, red]",
   "[solo]\n[solo]",
   "[B, a, C, b, A]\n[A, B, C, a, b]"
  ]
 },
 {
  "n": "A5",
  "stage": "lists",
  "kind": "gap",
  "title": "LinkedList: work at both ends",
  "q": "A line of people. \"N name\" joins at the end, \"V name\" is a VIP and joins at the front, \"S\" serves the person at the front and prints the name. At the end print who is still waiting.",
  "io": [
   "q, then q commands",
   "each served name, then the remaining list"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int q = sc.nextInt();\n    LinkedList<String> line = new LinkedList<>();\n    while (q-- > 0) {\n      String cmd = sc.next();\n      if (cmd.equals(\"N\")) line.____(sc.next());\n      else if (cmd.equals(\"V\")) line.____(sc.next());\n      else System.out.println(line.____());\n    }\n    System.out.println(line);\n  }\n}",
  "hint": "addLast, addFirst, removeFirst.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int q = sc.nextInt();\n    LinkedList<String> line = new LinkedList<>();\n    while (q-- > 0) {\n      String cmd = sc.next();\n      if (cmd.equals(\"N\")) line.addLast(sc.next());\n      else if (cmd.equals(\"V\")) line.addFirst(sc.next());\n      else System.out.println(line.removeFirst());\n    }\n    System.out.println(line);\n  }\n}",
  "inputs": [
   "5\nN Asha\nN Ravi\nV Meera\nS\nS",
   "3\nN a\nN b\nN c",
   "4\nV a\nV b\nV c\nS",
   "2\nN x\nS",
   "6\nN a\nV b\nS\nN c\nS\nS",
   "5\nV p\nN q\nV r\nN s\nS"
  ],
  "learn": {
   "t": "A LinkedList is quick at both ends. Use it when you keep adding or removing at the front; use an ArrayList when you mostly read by position.",
   "c": "LinkedList<String> line = new LinkedList<>();\nline.addLast(\"a\");\nline.addFirst(\"b\");\nline.removeFirst();   // \"b\""
  },
  "expected": [
   "Meera\nAsha\n[Ravi]",
   "[a, b, c]",
   "c\n[b, a]",
   "x\n[]",
   "b\na\nc\n[]",
   "r\n[p, q, s]"
  ]
 },
 {
  "n": "A6",
  "stage": "lists",
  "kind": "fix",
  "title": "Fix the bug: the skipped item",
  "q": "This program should remove every even number from the list. It leaves some behind when two even numbers stand next to each other. Find out why and fix it.",
  "io": [
   "n, then n integers",
   "the list without even numbers"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n\n    for (int i = 0; i < list.size(); i++) {\n      if (list.get(i) % 2 == 0) list.remove(i);\n    }\n    System.out.println(list);\n  }\n}",
  "hint": "Change only the for line: start at the last position and count down.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n\n    for (int i = list.size() - 1; i >= 0; i--) {\n      if (list.get(i) % 2 == 0) list.remove(i);\n    }\n    System.out.println(list);\n  }\n}",
  "inputs": [
   "6\n2 4 5 6 8 9",
   "4\n2 2 2 2",
   "3\n1 3 5",
   "5\n1 2 4 6 7",
   "1\n10",
   "7\n8 8 1 8 8 3 8"
  ],
  "learn": {
   "t": "When you remove position i, everything after it moves one place to the left. The next item now sits at i, and i++ jumps over it. Going from the end to the start avoids this.",
   "c": "for (int i = list.size() - 1; i >= 0; i--)\n  if (bad(list.get(i))) list.remove(i);"
  },
  "expected": [
   "[5, 9]",
   "[]",
   "[1, 3, 5]",
   "[1, 7]",
   "[]",
   "[1, 3]"
  ]
 },
 {
  "n": "A7",
  "stage": "lists",
  "kind": "method",
  "title": "Write a method: common values",
  "q": "Complete the method common(a, b). It returns the values that are in both lists, each once, sorted from small to large.",
  "io": [
   "n and n integers, then m and m integers",
   "the common values"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  static Set<Integer> common(List<Integer> a, List<Integer> b) {\n    // write your code here\n    return null;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    List<Integer> a = new ArrayList<>(), b = new ArrayList<>();\n    int n = sc.nextInt();\n    for (int i = 0; i < n; i++) a.add(sc.nextInt());\n    int m = sc.nextInt();\n    for (int i = 0; i < m; i++) b.add(sc.nextInt());\n    System.out.println(common(a, b));\n  }\n}",
  "hint": "Build a TreeSet from a, call retainAll(b) on it and return it.",
  "sol": "import java.util.*;\n\npublic class Main {\n  static Set<Integer> common(List<Integer> a, List<Integer> b) {\n    Set<Integer> s = new TreeSet<>(a);\n    s.retainAll(b);\n    return s;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    List<Integer> a = new ArrayList<>(), b = new ArrayList<>();\n    int n = sc.nextInt();\n    for (int i = 0; i < n; i++) a.add(sc.nextInt());\n    int m = sc.nextInt();\n    for (int i = 0; i < m; i++) b.add(sc.nextInt());\n    System.out.println(common(a, b));\n  }\n}",
  "inputs": [
   "4\n5 1 3 5\n3\n3 5 9",
   "2\n1 2\n2\n3 4",
   "3\n7 7 7\n2\n7 7",
   "5\n9 8 7 6 5\n5\n5 6 7 8 9",
   "1\n-4\n3\n0 -4 4",
   "4\n100 20 3 100\n4\n3 100 100 1"
  ],
  "learn": {
   "t": "Sets can be combined. a.retainAll(b) keeps in a only what is also in b. A set can be built straight from a list.",
   "c": "Set<Integer> s = new TreeSet<>(list1);\ns.retainAll(list2);   // now only the common values"
  },
  "expected": [
   "[3, 5]",
   "[]",
   "[7]",
   "[5, 6, 7, 8, 9]",
   "[-4]",
   "[3, 100]"
  ]
 },
 {
  "n": "A8",
  "stage": "lists",
  "kind": "exam5",
  "title": "Lab entry register",
  "q": "Students walk in and out of a lab. \"IN name\" puts the student inside, unless the student is already inside: then print \"name already inside\". \"OUT name\" takes the student out, or prints \"name not found\". \"SHOW\" prints everyone inside in the order they came in, or \"Empty\". Choose the collection that makes this easy.",
  "io": [
   "q, then q commands",
   "the messages described above; SHOW prints the collection with println"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "Each name once, in order of arrival: LinkedHashSet. add() and remove() both return false when nothing changed.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int q = sc.nextInt();\n    Set<String> inside = new LinkedHashSet<>();\n    while (q-- > 0) {\n      String cmd = sc.next();\n      if (cmd.equals(\"SHOW\")) {\n        if (inside.isEmpty()) System.out.println(\"Empty\");\n        else System.out.println(inside);\n      } else {\n        String name = sc.next();\n        if (cmd.equals(\"IN\")) {\n          if (!inside.add(name)) System.out.println(name + \" already inside\");\n        } else {\n          if (!inside.remove(name)) System.out.println(name + \" not found\");\n        }\n      }\n    }\n  }\n}",
  "inputs": [
   "6\nIN Asha\nIN Ravi\nIN Asha\nOUT Meera\nSHOW\nOUT Asha",
   "1\nSHOW",
   "5\nIN z\nIN a\nIN m\nOUT z\nSHOW",
   "6\nIN a\nIN b\nOUT a\nIN a\nSHOW\nOUT b",
   "4\nIN x\nOUT x\nOUT x\nSHOW",
   "7\nIN d\nIN c\nIN b\nIN a\nSHOW\nOUT c\nSHOW"
  ],
  "expected": [
   "Asha already inside\nMeera not found\n[Asha, Ravi]",
   "Empty",
   "[a, m]",
   "[b, a]",
   "x not found\nEmpty",
   "[d, c, b, a]\n[d, b, a]"
  ]
 },
 {
  "n": "A9",
  "stage": "lists",
  "kind": "exam5",
  "title": "Seat booking with a TreeSet",
  "q": "A bus has seats 1 to n, all free. \"BOOK k\" books seat k; if k is taken, book the next free seat after it. Print \"Seat x\". If there is no free seat from k onwards, print \"No seat\". \"CANCEL k\" makes seat k free again. At the end print the free seats.",
  "io": [
   "n and q, then q commands",
   "one line per BOOK, then the free seats as a set"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "Keep the FREE seats in a TreeSet. ceiling(k) is the seat to book. Store it in an Integer, because it can be null.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), q = sc.nextInt();\n    TreeSet<Integer> free = new TreeSet<>();\n    for (int i = 1; i <= n; i++) free.add(i);\n    while (q-- > 0) {\n      String cmd = sc.next();\n      int k = sc.nextInt();\n      if (cmd.equals(\"BOOK\")) {\n        Integer seat = free.ceiling(k);\n        if (seat == null) System.out.println(\"No seat\");\n        else {\n          free.remove(seat);\n          System.out.println(\"Seat \" + seat);\n        }\n      } else {\n        free.add(k);\n      }\n    }\n    System.out.println(free);\n  }\n}",
  "inputs": [
   "5 4\nBOOK 2\nBOOK 2\nBOOK 5\nBOOK 4",
   "1 3\nBOOK 1\nBOOK 1\nCANCEL 1",
   "4 5\nBOOK 1\nBOOK 1\nBOOK 1\nBOOK 1\nBOOK 1",
   "6 5\nBOOK 6\nBOOK 6\nCANCEL 6\nBOOK 3\nBOOK 5",
   "3 1\nBOOK 2",
   "8 6\nBOOK 4\nBOOK 4\nBOOK 4\nCANCEL 5\nBOOK 4\nBOOK 8"
  ],
  "learn": {
   "t": "A TreeSet can search near a value. ceiling(x) gives the smallest item that is x or larger, floor(x) the largest item that is x or smaller. Both give null if there is none. first() and last() give the ends.",
   "c": "TreeSet<Integer> t = new TreeSet<>(List.of(2, 5, 9));\nt.ceiling(5);   // 5\nt.ceiling(6);   // 9\nt.ceiling(10);  // null\nt.floor(4);     // 2"
  },
  "expected": [
   "Seat 2\nSeat 3\nSeat 5\nSeat 4\n[1]",
   "Seat 1\nNo seat\n[1]",
   "Seat 1\nSeat 2\nSeat 3\nSeat 4\nNo seat\n[]",
   "Seat 6\nNo seat\nSeat 3\nSeat 5\n[1, 2, 4, 6]",
   "Seat 2\n[1, 3]",
   "Seat 4\nSeat 5\nSeat 6\nSeat 5\nSeat 8\n[1, 2, 3, 7]"
  ]
 },
 {
  "n": "B1",
  "stage": "maps",
  "kind": "gap",
  "title": "Look things up in a HashMap",
  "q": "Read n products with their prices, then q product names. Print the price of each, or 0 if the product does not exist.",
  "io": [
   "n, then n lines \"name price\", then q, then q names",
   "one price per line"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Integer> price = new HashMap<>();\n    for (int i = 0; i < n; i++) {\n      String name = sc.next();\n      int p = sc.nextInt();\n      price.____;\n    }\n    int q = sc.nextInt();\n    while (q-- > 0) {\n      System.out.println(price.____);\n    }\n  }\n}",
  "hint": "put to store, getOrDefault(name, 0) to read.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Integer> price = new HashMap<>();\n    for (int i = 0; i < n; i++) {\n      String name = sc.next();\n      int p = sc.nextInt();\n      price.put(name, p);\n    }\n    int q = sc.nextInt();\n    while (q-- > 0) {\n      System.out.println(price.getOrDefault(sc.next(), 0));\n    }\n  }\n}",
  "inputs": [
   "2\npen 10\nbook 45\n3\nbook\ncup\npen",
   "1\na 1\n1\na",
   "2\nx 5\nx 9\n1\nx",
   "0\n2\na\nb",
   "3\na 1\nb 2\nc 3\n3\nc\nb\na",
   "2\nbag 700\nBag 800\n2\nBag\nbag"
  ],
  "learn": {
   "t": "A HashMap stores pairs: a key and its value. put(key, value) stores, get(key) reads. get gives null for an unknown key; getOrDefault lets you choose what you get instead.",
   "c": "Map<String, Integer> m = new HashMap<>();\nm.put(\"pen\", 10);\nm.get(\"pen\");               // 10\nm.getOrDefault(\"cup\", 0);   // 0"
  },
  "expected": [
   "45\n0\n10",
   "1",
   "9",
   "0\n0",
   "3\n2\n1",
   "800\n700"
  ]
 },
 {
  "n": "B2",
  "stage": "maps",
  "kind": "gap",
  "title": "Count with a map",
  "q": "Count how often each word occurs. Print \"word count\" for every word in alphabetical order.",
  "io": [
   "n, then n words",
   "one line \"word count\" per different word"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Integer> count = new ____<>();\n    for (int i = 0; i < n; i++) {\n      String w = sc.next();\n      count.put(w, ____);\n    }\n    for (Map.Entry<String, Integer> e : count.____) {\n      System.out.println(e.getKey() + \" \" + ____);\n    }\n  }\n}",
  "hint": "Old count or 0, plus 1. Walk through entrySet().",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Integer> count = new TreeMap<>();\n    for (int i = 0; i < n; i++) {\n      String w = sc.next();\n      count.put(w, count.getOrDefault(w, 0) + 1);\n    }\n    for (Map.Entry<String, Integer> e : count.entrySet()) {\n      System.out.println(e.getKey() + \" \" + e.getValue());\n    }\n  }\n}",
  "inputs": [
   "6\nto be or not to be",
   "1\nhi",
   "4\nb b a a",
   "5\nx x x x x",
   "3\nC b A",
   "7\none two three one two one four"
  ],
  "learn": {
   "t": "The counting line is worth learning by heart. A TreeMap is a map whose keys stay sorted. entrySet() lets you walk through the pairs with getKey() and getValue().",
   "c": "map.put(w, map.getOrDefault(w, 0) + 1);\n\nfor (Map.Entry<String, Integer> e : map.entrySet())\n  System.out.println(e.getKey() + \" \" + e.getValue());"
  },
  "expected": [
   "be 2\nnot 1\nor 1\nto 2",
   "hi 1",
   "a 2\nb 2",
   "x 5",
   "A 1\nC 1\nb 1",
   "four 1\none 3\nthree 1\ntwo 2"
  ]
 },
 {
  "n": "B3",
  "stage": "maps",
  "kind": "gap",
  "title": "LinkedHashMap keeps the order",
  "q": "Print the first letter of a word that occurs only once, or \"None\".",
  "io": [
   "one word",
   "the letter, or None"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    String word = new Scanner(System.in).next();\n    Map<Character, Integer> count = new ____<>();\n    for (char ch : word.toCharArray()) {\n      count.put(ch, count.getOrDefault(ch, 0) + 1);\n    }\n    for (char ch : count.____) {\n      if (count.get(ch) == ____) {\n        System.out.println(ch);\n        return;\n      }\n    }\n    System.out.println(\"None\");\n  }\n}",
  "hint": "keySet() gives the keys in order. Compare the count with 1.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    String word = new Scanner(System.in).next();\n    Map<Character, Integer> count = new LinkedHashMap<>();\n    for (char ch : word.toCharArray()) {\n      count.put(ch, count.getOrDefault(ch, 0) + 1);\n    }\n    for (char ch : count.keySet()) {\n      if (count.get(ch) == 1) {\n        System.out.println(ch);\n        return;\n      }\n    }\n    System.out.println(\"None\");\n  }\n}",
  "inputs": [
   "programming",
   "aabb",
   "swiss",
   "z",
   "level",
   "aabbc"
  ],
  "learn": {
   "t": "A LinkedHashMap works like a HashMap but remembers the order in which the keys were added. So the first key with count 1 is the first letter that does not repeat.",
   "c": "Map<Character, Integer> m = new LinkedHashMap<>();\nfor (char ch : word.toCharArray()) ...\nfor (char ch : m.keySet()) ...   // in order of insertion"
  },
  "expected": [
   "p",
   "None",
   "w",
   "z",
   "v",
   "c"
  ]
 },
 {
  "n": "B4",
  "stage": "maps",
  "kind": "gap",
  "title": "A queue: first in, first out",
  "q": "A printer prints jobs in the order they arrive. \"ADD job\" adds a job. \"PRINT\" removes the next job and prints its name, or \"Nothing to print\". At the end print the job that would be next, or null.",
  "io": [
   "q, then q commands",
   "one line per PRINT, then the next job"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int q = sc.nextInt();\n    Queue<String> jobs = new LinkedList<>();\n    while (q-- > 0) {\n      if (sc.next().equals(\"ADD\")) {\n        jobs.____(sc.next());\n      } else {\n        String job = jobs.____();\n        System.out.println(job == null ? \"Nothing to print\" : job);\n      }\n    }\n    System.out.println(jobs.____());\n  }\n}",
  "hint": "offer, poll, peek.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int q = sc.nextInt();\n    Queue<String> jobs = new LinkedList<>();\n    while (q-- > 0) {\n      if (sc.next().equals(\"ADD\")) {\n        jobs.offer(sc.next());\n      } else {\n        String job = jobs.poll();\n        System.out.println(job == null ? \"Nothing to print\" : job);\n      }\n    }\n    System.out.println(jobs.peek());\n  }\n}",
  "inputs": [
   "4\nADD a.pdf\nADD b.pdf\nPRINT\nADD c.pdf",
   "1\nPRINT",
   "3\nADD x\nPRINT\nPRINT",
   "2\nADD p\nADD q",
   "5\nADD 1\nADD 2\nADD 3\nPRINT\nPRINT",
   "4\nPRINT\nADD z\nPRINT\nPRINT"
  ],
  "learn": {
   "t": "A Queue gives items back in the order they came. offer() adds at the end, poll() removes and returns the front, peek() only looks at it. poll and peek return null when the queue is empty.",
   "c": "Queue<String> q = new LinkedList<>();\nq.offer(\"a\");\nq.peek();   // \"a\", still in the queue\nq.poll();   // \"a\", now removed\nq.poll();   // null"
  },
  "expected": [
   "a.pdf\nb.pdf",
   "Nothing to print\nnull",
   "x\nNothing to print\nnull",
   "p",
   "1\n2\n3",
   "Nothing to print\nz\nNothing to print\nnull"
  ]
 },
 {
  "n": "B5",
  "stage": "maps",
  "kind": "gap",
  "title": "A Deque as a stack: brackets",
  "q": "Check whether the brackets in a line are balanced. Print \"Balanced\" or \"Not balanced\".",
  "io": [
   "one line with only the characters ( ) [ ] { }",
   "Balanced or Not balanced"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  static boolean balanced(String s) {\n    Deque<Character> st = new ArrayDeque<>();\n    for (char ch : s.toCharArray()) {\n      if (ch == '(' || ch == '[' || ch == '{') {\n        st.____;\n      } else {\n        if (st.____) return false;\n        char open = st.____;\n        if (ch == ')' && open != '(') return false;\n        if (ch == ']' && open != '[') return false;\n        if (ch == '}' && open != '{') return false;\n      }\n    }\n    return ____;\n  }\n\n  public static void main(String[] args) {\n    String s = new Scanner(System.in).nextLine();\n    System.out.println(balanced(s) ? \"Balanced\" : \"Not balanced\");\n  }\n}",
  "hint": "Push every opening bracket. For a closing one, pop and check that it matches. At the end the stack must be empty.",
  "sol": "import java.util.*;\n\npublic class Main {\n  static boolean balanced(String s) {\n    Deque<Character> st = new ArrayDeque<>();\n    for (char ch : s.toCharArray()) {\n      if (ch == '(' || ch == '[' || ch == '{') {\n        st.push(ch);\n      } else {\n        if (st.isEmpty()) return false;\n        char open = st.pop();\n        if (ch == ')' && open != '(') return false;\n        if (ch == ']' && open != '[') return false;\n        if (ch == '}' && open != '{') return false;\n      }\n    }\n    return st.isEmpty();\n  }\n\n  public static void main(String[] args) {\n    String s = new Scanner(System.in).nextLine();\n    System.out.println(balanced(s) ? \"Balanced\" : \"Not balanced\");\n  }\n}",
  "inputs": [
   "{[()]}",
   "([)]",
   "(((",
   ")",
   "()[]{}",
   "{[()()]}]"
  ],
  "learn": {
   "t": "A stack gives back the newest item first. In Java use an ArrayDeque: push() puts on top, pop() takes from the top, isEmpty() checks. pop() on an empty one throws NoSuchElementException, so check first.",
   "c": "Deque<Character> st = new ArrayDeque<>();\nst.push('(');\nst.pop();       // '('\nst.isEmpty();   // true"
  },
  "expected": [
   "Balanced",
   "Not balanced",
   "Not balanced",
   "Not balanced",
   "Balanced",
   "Not balanced"
  ]
 },
 {
  "n": "B6",
  "stage": "maps",
  "kind": "gap",
  "title": "PriorityQueue: the smallest comes first",
  "q": "Read n numbers. Print the 3 smallest (smallest first) on one line, then the 3 largest (largest first) on the next. n is at least 3.",
  "io": [
   "n, then n integers",
   "two lines of 3 numbers"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    PriorityQueue<Integer> min = new PriorityQueue<>();\n    PriorityQueue<Integer> max = new PriorityQueue<>(____);\n    for (int i = 0; i < n; i++) {\n      int x = sc.nextInt();\n      min.add(x);\n      max.add(x);\n    }\n    System.out.println(min.____ + \" \" + min.poll() + \" \" + min.poll());\n    System.out.println(max.____ + \" \" + max.poll() + \" \" + max.poll());\n  }\n}",
  "hint": "Give the second queue Collections.reverseOrder(), then call poll() three times.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    PriorityQueue<Integer> min = new PriorityQueue<>();\n    PriorityQueue<Integer> max = new PriorityQueue<>(Collections.reverseOrder());\n    for (int i = 0; i < n; i++) {\n      int x = sc.nextInt();\n      min.add(x);\n      max.add(x);\n    }\n    System.out.println(min.poll() + \" \" + min.poll() + \" \" + min.poll());\n    System.out.println(max.poll() + \" \" + max.poll() + \" \" + max.poll());\n  }\n}",
  "inputs": [
   "5\n40 10 50 20 30",
   "3\n1 2 3",
   "4\n7 7 7 7",
   "6\n-5 0 5 -10 10 3",
   "5\n100 99 98 97 96",
   "3\n9 1 5"
  ],
  "learn": {
   "t": "A PriorityQueue always gives the smallest item first, whatever the order of adding. With Collections.reverseOrder() it gives the largest first. Only poll() gives the sorted order; printing the queue does not.",
   "c": "PriorityQueue<Integer> min = new PriorityQueue<>();\nPriorityQueue<Integer> max =\n    new PriorityQueue<>(Collections.reverseOrder());"
  },
  "expected": [
   "10 20 30\n50 40 30",
   "1 2 3\n3 2 1",
   "7 7 7\n7 7 7",
   "-10 -5 0\n10 5 3",
   "96 97 98\n100 99 98",
   "1 5 9\n9 5 1"
  ]
 },
 {
  "n": "B7",
  "stage": "maps",
  "kind": "gap",
  "title": "Iterator: remove while walking",
  "q": "Remove every word shorter than 4 letters from the list, using an Iterator. Print the list.",
  "io": [
   "n, then n words",
   "the list that is left"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<String> words = new ArrayList<>();\n    for (int i = 0; i < n; i++) words.add(sc.next());\n\n    Iterator<String> it = words.____;\n    while (it.____) {\n      String w = it.____;\n      if (w.length() < 4) ____;\n    }\n    System.out.println(words);\n  }\n}",
  "hint": "Call remove() on the iterator, not on the list.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<String> words = new ArrayList<>();\n    for (int i = 0; i < n; i++) words.add(sc.next());\n\n    Iterator<String> it = words.iterator();\n    while (it.hasNext()) {\n      String w = it.next();\n      if (w.length() < 4) it.remove();\n    }\n    System.out.println(words);\n  }\n}",
  "inputs": [
   "5\nthe quick fox jumps high",
   "3\na b c",
   "2\nhello world",
   "1\njava",
   "4\nsix ten four five",
   "6\nno no yes nope no done"
  ],
  "learn": {
   "t": "An Iterator walks through a collection: hasNext() asks if there is more, next() gives the next item. Its remove() is the safe way to delete during the walk: it removes the item that next() just gave.",
   "c": "Iterator<String> it = list.iterator();\nwhile (it.hasNext()) {\n  String s = it.next();\n  if (s.isEmpty()) it.remove();\n}"
  },
  "expected": [
   "[quick, jumps, high]",
   "[]",
   "[hello, world]",
   "[java]",
   "[four, five]",
   "[nope, done]"
  ]
 },
 {
  "n": "B8",
  "stage": "maps",
  "kind": "fix",
  "title": "Fix the bug: ConcurrentModificationException",
  "q": "The program should remove all failed students (marks below 40) from the map, but it crashes. Fix it.",
  "io": [
   "n, then n lines \"name marks\"",
   "the map of students who passed"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Integer> marks = new TreeMap<>();\n    for (int i = 0; i < n; i++) marks.put(sc.next(), sc.nextInt());\n\n    for (String name : marks.keySet()) {\n      if (marks.get(name) < 40) marks.remove(name);\n    }\n    System.out.println(marks);\n  }\n}",
  "hint": "Replace the for-each loop by an iterator over marks.entrySet() and call it.remove().",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Integer> marks = new TreeMap<>();\n    for (int i = 0; i < n; i++) marks.put(sc.next(), sc.nextInt());\n\n    Iterator<Map.Entry<String, Integer>> it = marks.entrySet().iterator();\n    while (it.hasNext()) {\n      if (it.next().getValue() < 40) it.remove();\n    }\n    System.out.println(marks);\n  }\n}",
  "inputs": [
   "4\nAsha 80\nRavi 30\nMeera 39\nZoya 40",
   "2\na 10\nb 20",
   "2\na 90\nb 95",
   "5\ne 1\nd 2\nc 99\nb 3\na 4",
   "1\nx 40",
   "3\np 39\nq 41\nr 0"
  ],
  "learn": {
   "t": "Changing a collection inside a for-each loop over it throws ConcurrentModificationException. Use an Iterator instead. For a map, take the iterator of entrySet().",
   "c": "Iterator<Map.Entry<String, Integer>> it = map.entrySet().iterator();\nwhile (it.hasNext())\n  if (it.next().getValue() < 0) it.remove();"
  },
  "expected": [
   "{Asha=80, Zoya=40}",
   "{}",
   "{a=90, b=95}",
   "{c=99}",
   "{x=40}",
   "{q=41}"
  ]
 },
 {
  "n": "B9",
  "stage": "maps",
  "kind": "gap",
  "title": "ListIterator: change items and walk back",
  "q": "Make every word in the list upper case with a ListIterator. Then, with the same iterator, print the words from last to first.",
  "io": [
   "n, then n words",
   "the words in capitals, last one first, one per line"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<String> words = new ArrayList<>();\n    for (int i = 0; i < n; i++) words.add(sc.next());\n\n    ListIterator<String> it = words.____;\n    while (it.hasNext()) {\n      String w = it.next();\n      it.____;\n    }\n    while (it.____) {\n      System.out.println(it.____);\n    }\n  }\n}",
  "hint": "set(...) replaces. Then use hasPrevious() and previous().",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<String> words = new ArrayList<>();\n    for (int i = 0; i < n; i++) words.add(sc.next());\n\n    ListIterator<String> it = words.listIterator();\n    while (it.hasNext()) {\n      String w = it.next();\n      it.set(w.toUpperCase());\n    }\n    while (it.hasPrevious()) {\n      System.out.println(it.previous());\n    }\n  }\n}",
  "inputs": [
   "3\nred green blue",
   "1\na",
   "2\nJava rocks",
   "4\na b c d",
   "3\nX Y Z",
   "5\none two three four five"
  ],
  "learn": {
   "t": "A ListIterator works only on lists and can do more than an Iterator: set() replaces the item just read, and hasPrevious() and previous() walk backwards.",
   "c": "ListIterator<String> it = list.listIterator();\nit.set(\"new\");      // replaces the item from next()\nwhile (it.hasPrevious()) it.previous();"
  },
  "expected": [
   "BLUE\nGREEN\nRED",
   "A",
   "ROCKS\nJAVA",
   "D\nC\nB\nA",
   "Z\nY\nX",
   "FIVE\nFOUR\nTHREE\nTWO\nONE"
  ]
 },
 {
  "n": "B10",
  "stage": "maps",
  "kind": "method",
  "title": "Write a method: the most frequent value",
  "q": "Complete mostFrequent(list). It returns the value that occurs most often. If two values occur equally often, return the smaller one.",
  "io": [
   "n, then n integers",
   "the most frequent value"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  static int mostFrequent(List<Integer> list) {\n    // write your code here\n    return 0;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    System.out.println(mostFrequent(list));\n  }\n}",
  "hint": "Count in a TreeMap, so the keys come from small to large. Walk through the entries and keep the best; with > (not >=) the smaller value wins a tie.",
  "sol": "import java.util.*;\n\npublic class Main {\n  static int mostFrequent(List<Integer> list) {\n    Map<Integer, Integer> count = new TreeMap<>();\n    for (int x : list) count.put(x, count.getOrDefault(x, 0) + 1);\n    int best = 0, bestCount = 0;\n    for (Map.Entry<Integer, Integer> e : count.entrySet()) {\n      if (e.getValue() > bestCount) {\n        best = e.getKey();\n        bestCount = e.getValue();\n      }\n    }\n    return best;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    System.out.println(mostFrequent(list));\n  }\n}",
  "inputs": [
   "6\n4 2 4 3 2 4",
   "4\n5 5 1 1",
   "1\n-7",
   "5\n9 8 7 6 5",
   "6\n-1 -1 -2 -2 3 3",
   "7\n10 20 20 10 20 10 10"
  ],
  "expected": [
   "4",
   "1",
   "-7",
   "5",
   "-2",
   "10"
  ]
 },
 {
  "n": "B11",
  "stage": "maps",
  "kind": "exam5",
  "title": "Group students by department",
  "q": "Read students with their departments. Print each department in alphabetical order with its students in the order they were entered.",
  "io": [
   "n, then n lines \"name department\"",
   "one line per department: \"CSE: [Asha, Ravi] 2\" (the list, then how many)"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "TreeMap<String, List<String>>. If the department is new, put an empty ArrayList first. Then get(dept).add(name).",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, List<String>> groups = new TreeMap<>();\n    for (int i = 0; i < n; i++) {\n      String name = sc.next(), dept = sc.next();\n      if (!groups.containsKey(dept)) groups.put(dept, new ArrayList<>());\n      groups.get(dept).add(name);\n    }\n    for (Map.Entry<String, List<String>> e : groups.entrySet()) {\n      System.out.println(e.getKey() + \": \" + e.getValue() + \" \" + e.getValue().size());\n    }\n  }\n}",
  "inputs": [
   "4\nAsha CSE\nRavi ECE\nMeera CSE\nZoya BBA",
   "1\na X",
   "3\nc Z\nb Z\na Z",
   "5\np D\nq C\nr B\ns A\nt D",
   "2\nx CSE\nx CSE",
   "6\na M\nb N\nc M\nd N\ne O\nf M"
  ],
  "learn": {
   "t": "A value in a map can be a whole list. The first time a key appears you must create its list; computeIfAbsent does that in one step.",
   "c": "Map<String, List<String>> m = new TreeMap<>();\nif (!m.containsKey(k)) m.put(k, new ArrayList<>());\nm.get(k).add(v);\n// or, shorter:\nm.computeIfAbsent(k, x -> new ArrayList<>()).add(v);"
  },
  "expected": [
   "BBA: [Zoya] 1\nCSE: [Asha, Meera] 2\nECE: [Ravi] 1",
   "X: [a] 1",
   "Z: [c, b, a] 3",
   "A: [s] 1\nB: [r] 1\nC: [q] 1\nD: [p, t] 2",
   "CSE: [x, x] 2",
   "M: [a, c, f] 3\nN: [b, d] 2\nO: [e] 1"
  ]
 },
 {
  "n": "B12",
  "stage": "maps",
  "kind": "exam5",
  "title": "Hospital queue by urgency",
  "q": "\"ARRIVE name level\" adds a patient, level 1 is the most urgent. \"TREAT\" calls the most urgent patient; patients with the same level are called in the order they arrived. Print \"Treating name\", or \"No patients\".",
  "io": [
   "q, then q commands",
   "one line per TREAT"
  ],
  "start": "import java.util.*;\n\nclass Patient implements Comparable<Patient> {\n  String name;\n  int level, number;\n\n  Patient(String name, int level, int number) {\n    this.name = name;\n    this.level = level;\n    this.number = number;\n  }\n\n  public int compareTo(Patient o) {\n    // write your code here\n    return 0;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "Give each patient an arrival number. Compare the level first; if the levels are equal, compare the arrival number.",
  "sol": "import java.util.*;\n\nclass Patient implements Comparable<Patient> {\n  String name;\n  int level, number;\n\n  Patient(String name, int level, int number) {\n    this.name = name;\n    this.level = level;\n    this.number = number;\n  }\n\n  public int compareTo(Patient o) {\n    if (level != o.level) return Integer.compare(level, o.level);\n    return Integer.compare(number, o.number);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int q = sc.nextInt(), number = 0;\n    PriorityQueue<Patient> queue = new PriorityQueue<>();\n    while (q-- > 0) {\n      if (sc.next().equals(\"ARRIVE\")) {\n        queue.add(new Patient(sc.next(), sc.nextInt(), number++));\n      } else {\n        Patient p = queue.poll();\n        System.out.println(p == null ? \"No patients\" : \"Treating \" + p.name);\n      }\n    }\n  }\n}",
  "inputs": [
   "6\nARRIVE Asha 3\nARRIVE Ravi 1\nARRIVE Meera 3\nTREAT\nTREAT\nTREAT",
   "1\nTREAT",
   "7\nARRIVE a 2\nARRIVE b 2\nARRIVE c 2\nTREAT\nTREAT\nTREAT\nTREAT",
   "5\nARRIVE x 5\nTREAT\nARRIVE y 4\nARRIVE z 1\nTREAT",
   "8\nARRIVE d 1\nARRIVE c 1\nARRIVE b 1\nARRIVE a 1\nTREAT\nTREAT\nTREAT\nTREAT",
   "7\nARRIVE p 9\nARRIVE q 10\nARRIVE r 2\nTREAT\nTREAT\nTREAT\nTREAT"
  ],
  "learn": {
   "t": "A PriorityQueue of your own objects needs to know who comes first. Let the class implement Comparable: compareTo returns a negative number if this object comes before the other.",
   "c": "class Job implements Comparable<Job> {\n  int level;\n  public int compareTo(Job o) {\n    return Integer.compare(level, o.level);\n  }\n}"
  },
  "expected": [
   "Treating Ravi\nTreating Asha\nTreating Meera",
   "No patients",
   "Treating a\nTreating b\nTreating c\nNo patients",
   "Treating x\nTreating z",
   "Treating d\nTreating c\nTreating b\nTreating a",
   "Treating r\nTreating p\nTreating q\nNo patients"
  ]
 },
 {
  "n": "B13",
  "stage": "maps",
  "kind": "exam5",
  "title": "Browser: back and forward",
  "q": "\"VISIT page\" opens a page and forgets the forward history. \"BACK\" goes one page back, \"FORWARD\" one page forward; if that is not possible, stay. After every command print the current page. The browser starts on \"home\".",
  "io": [
   "q, then q commands",
   "the current page after each command"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "Two stacks (Deque): back and forward. VISIT: push the current page on back, clear forward. BACK: push the current page on forward, pop from back.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int q = sc.nextInt();\n    Deque<String> back = new ArrayDeque<>(), forward = new ArrayDeque<>();\n    String page = \"home\";\n    while (q-- > 0) {\n      String cmd = sc.next();\n      if (cmd.equals(\"VISIT\")) {\n        back.push(page);\n        page = sc.next();\n        forward.clear();\n      } else if (cmd.equals(\"BACK\")) {\n        if (!back.isEmpty()) {\n          forward.push(page);\n          page = back.pop();\n        }\n      } else {\n        if (!forward.isEmpty()) {\n          back.push(page);\n          page = forward.pop();\n        }\n      }\n      System.out.println(page);\n    }\n  }\n}",
  "inputs": [
   "5\nVISIT a.com\nVISIT b.com\nBACK\nBACK\nFORWARD",
   "2\nBACK\nFORWARD",
   "5\nVISIT a\nBACK\nVISIT b\nFORWARD\nBACK",
   "6\nVISIT a\nVISIT b\nVISIT c\nBACK\nBACK\nBACK",
   "7\nVISIT a\nVISIT b\nBACK\nBACK\nFORWARD\nFORWARD\nFORWARD",
   "4\nVISIT x\nVISIT x\nBACK\nBACK"
  ],
  "expected": [
   "a.com\nb.com\na.com\nhome\na.com",
   "home\nhome",
   "a\nhome\nb\nb\nhome",
   "a\nb\nc\nb\na\nhome",
   "a\nb\na\nhome\na\nb\nb",
   "x\nx\nx\nhome"
  ]
 },
 {
  "n": "B14",
  "stage": "maps",
  "kind": "exam10",
  "title": "Shop stock manager",
  "q": "Manage the stock of a shop. \"ADD item qty\" adds to the stock of the item (a new item starts at 0). \"SELL item qty\" reduces the stock: print \"Not found\" if the item does not exist, \"Only x left\" if there is too little, otherwise \"Sold\". An item whose stock becomes 0 is removed. \"STOCK\" prints \"item qty\" for every item in alphabetical order, or \"Empty\". \"LOW k\" prints the names of all items with fewer than k pieces, in alphabetical order, as a list.",
  "io": [
   "q, then q commands",
   "the messages described above"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "One TreeMap<String, Integer> is enough. For LOW, collect the matching keys in an ArrayList and print it.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int q = sc.nextInt();\n    Map<String, Integer> stock = new TreeMap<>();\n    while (q-- > 0) {\n      String cmd = sc.next();\n      if (cmd.equals(\"ADD\")) {\n        String item = sc.next();\n        stock.put(item, stock.getOrDefault(item, 0) + sc.nextInt());\n      } else if (cmd.equals(\"SELL\")) {\n        String item = sc.next();\n        int qty = sc.nextInt();\n        if (!stock.containsKey(item)) System.out.println(\"Not found\");\n        else if (stock.get(item) < qty) System.out.println(\"Only \" + stock.get(item) + \" left\");\n        else {\n          int left = stock.get(item) - qty;\n          if (left == 0) stock.remove(item);\n          else stock.put(item, left);\n          System.out.println(\"Sold\");\n        }\n      } else if (cmd.equals(\"STOCK\")) {\n        if (stock.isEmpty()) System.out.println(\"Empty\");\n        for (Map.Entry<String, Integer> e : stock.entrySet()) {\n          System.out.println(e.getKey() + \" \" + e.getValue());\n        }\n      } else {\n        int k = sc.nextInt();\n        List<String> low = new ArrayList<>();\n        for (Map.Entry<String, Integer> e : stock.entrySet()) {\n          if (e.getValue() < k) low.add(e.getKey());\n        }\n        System.out.println(low);\n      }\n    }\n  }\n}",
  "inputs": [
   "7\nADD pen 10\nADD book 3\nSELL pen 4\nSELL book 5\nSELL cup 1\nSTOCK\nLOW 5",
   "1\nSTOCK",
   "5\nADD a 2\nSELL a 2\nSTOCK\nSELL a 1\nLOW 9",
   "6\nADD z 1\nADD y 2\nADD x 3\nLOW 3\nADD z 5\nLOW 3",
   "5\nADD k 5\nADD k 5\nSELL k 10\nADD k 1\nSTOCK",
   "6\nADD m 4\nSELL m 5\nSELL m 3\nSTOCK\nSELL m 2\nLOW 1"
  ],
  "expected": [
   "Sold\nOnly 3 left\nNot found\nbook 3\npen 6\n[book]",
   "Empty",
   "Sold\nEmpty\nNot found\n[]",
   "[y, z]\n[y]",
   "Sold\nk 1",
   "Only 4 left\nSold\nm 1\nOnly 1 left\n[]"
  ]
 },
 {
  "n": "C1",
  "stage": "sort",
  "kind": "gap",
  "title": "Sort a list both ways",
  "q": "Read n numbers. Print them from small to large, then from large to small.",
  "io": [
   "n, then n integers",
   "two lists"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n\n    Collections.____(list);\n    System.out.println(list);\n    Collections.sort(list, ____);\n    System.out.println(list);\n  }\n}",
  "hint": "The second sort needs Collections.reverseOrder().",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n\n    Collections.sort(list);\n    System.out.println(list);\n    Collections.sort(list, Collections.reverseOrder());\n    System.out.println(list);\n  }\n}",
  "inputs": [
   "5\n30 10 50 20 40",
   "1\n7",
   "4\n2 2 1 1",
   "3\n-1 -3 -2",
   "5\n5 4 3 2 1",
   "4\n0 100 -100 50"
  ],
  "learn": {
   "t": "Collections.sort(list) sorts the list itself, from small to large; it returns nothing. Give it Collections.reverseOrder() as second argument to sort from large to small.",
   "c": "Collections.sort(list);\nCollections.sort(list, Collections.reverseOrder());"
  },
  "expected": [
   "[10, 20, 30, 40, 50]\n[50, 40, 30, 20, 10]",
   "[7]\n[7]",
   "[1, 1, 2, 2]\n[2, 2, 1, 1]",
   "[-3, -2, -1]\n[-1, -2, -3]",
   "[1, 2, 3, 4, 5]\n[5, 4, 3, 2, 1]",
   "[-100, 0, 50, 100]\n[100, 50, 0, -100]"
  ]
 },
 {
  "n": "C2",
  "stage": "sort",
  "kind": "gap",
  "title": "Comparable: the natural order",
  "q": "Let Student objects sort themselves by marks, lowest first.",
  "io": [
   "n, then n lines \"name marks\" (all marks differ)",
   "\"name marks\" per student, lowest marks first"
  ],
  "start": "import java.util.*;\n\nclass Student implements ____ {\n  String name;\n  int marks;\n\n  Student(String name, int marks) {\n    this.name = name;\n    this.marks = marks;\n  }\n\n  public int ____(Student o) {\n    return Integer.compare(____);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Student> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));\n    Collections.sort(list);\n    for (Student s : list) System.out.println(s.name + \" \" + s.marks);\n  }\n}",
  "hint": "Implement Comparable<Student> and compare marks with o.marks.",
  "sol": "import java.util.*;\n\nclass Student implements Comparable<Student> {\n  String name;\n  int marks;\n\n  Student(String name, int marks) {\n    this.name = name;\n    this.marks = marks;\n  }\n\n  public int compareTo(Student o) {\n    return Integer.compare(marks, o.marks);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Student> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));\n    Collections.sort(list);\n    for (Student s : list) System.out.println(s.name + \" \" + s.marks);\n  }\n}",
  "inputs": [
   "3\nAsha 80\nRavi 65\nMeera 92",
   "1\na 1",
   "4\na 4\nb 3\nc 2\nd 1",
   "3\nx 0\ny 100\nz 50",
   "2\np 10\nq 9",
   "5\na 55\nb 44\nc 66\nd 33\ne 77"
  ],
  "learn": {
   "t": "To sort your own objects, the class can implement Comparable and say how two objects compare. compareTo returns negative if this one comes first, positive if the other one does, 0 if they are equal.",
   "c": "class Item implements Comparable<Item> {\n  int price;\n  public int compareTo(Item o) {\n    return Integer.compare(price, o.price);   // small first\n  }\n}\nCollections.sort(items);"
  },
  "expected": [
   "Ravi 65\nAsha 80\nMeera 92",
   "a 1",
   "d 1\nc 2\nb 3\na 4",
   "x 0\nz 50\ny 100",
   "q 9\np 10",
   "d 33\nb 44\na 55\nc 66\ne 77"
  ]
 },
 {
  "n": "C3",
  "stage": "sort",
  "kind": "gap",
  "title": "Comparator: any other order",
  "q": "Sort students by marks, highest first, with a separate Comparator class.",
  "io": [
   "n, then n lines \"name marks\" (all marks differ)",
   "\"name marks\" per student, highest marks first"
  ],
  "start": "import java.util.*;\n\nclass Student {\n  String name;\n  int marks;\n\n  Student(String name, int marks) {\n    this.name = name;\n    this.marks = marks;\n  }\n}\n\nclass ByMarksDesc implements ____ {\n  public int ____(Student a, Student b) {\n    return Integer.compare(____);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Student> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));\n    Collections.sort(list, ____);\n    for (Student s : list) System.out.println(s.name + \" \" + s.marks);\n  }\n}",
  "hint": "Highest first: put b before a.",
  "sol": "import java.util.*;\n\nclass Student {\n  String name;\n  int marks;\n\n  Student(String name, int marks) {\n    this.name = name;\n    this.marks = marks;\n  }\n}\n\nclass ByMarksDesc implements Comparator<Student> {\n  public int compare(Student a, Student b) {\n    return Integer.compare(b.marks, a.marks);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Student> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));\n    Collections.sort(list, new ByMarksDesc());\n    for (Student s : list) System.out.println(s.name + \" \" + s.marks);\n  }\n}",
  "inputs": [
   "3\nAsha 80\nRavi 65\nMeera 92",
   "1\na 1",
   "4\na 1\nb 2\nc 3\nd 4",
   "3\nx 0\ny 100\nz 50",
   "2\np 10\nq 9",
   "5\na 55\nb 44\nc 66\nd 33\ne 77"
  ],
  "learn": {
   "t": "A Comparator is a separate class with one method, compare(a, b). Use it when you want another order or several orders. Swap a and b to turn the order around.",
   "c": "class ByPrice implements Comparator<Item> {\n  public int compare(Item a, Item b) {\n    return Integer.compare(b.price, a.price);   // large first\n  }\n}\nCollections.sort(items, new ByPrice());"
  },
  "expected": [
   "Meera 92\nAsha 80\nRavi 65",
   "a 1",
   "d 4\nc 3\nb 2\na 1",
   "y 100\nz 50\nx 0",
   "p 10\nq 9",
   "e 77\nc 66\na 55\nb 44\nd 33"
  ]
 },
 {
  "n": "C4",
  "stage": "sort",
  "kind": "gap",
  "title": "Break a tie",
  "q": "Sort by marks, highest first. Students with equal marks are sorted by name, A to Z.",
  "io": [
   "n, then n lines \"name marks\"",
   "\"name marks\" per student in that order"
  ],
  "start": "import java.util.*;\n\nclass Student {\n  String name;\n  int marks;\n\n  Student(String name, int marks) {\n    this.name = name;\n    this.marks = marks;\n  }\n}\n\nclass ByMarksThenName implements Comparator<Student> {\n  public int compare(Student a, Student b) {\n    if (____) return Integer.compare(b.marks, a.marks);\n    return ____;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Student> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));\n    Collections.sort(list, new ByMarksThenName());\n    for (Student s : list) System.out.println(s.name + \" \" + s.marks);\n  }\n}",
  "hint": "Only when the marks are equal does the name decide: a.name.compareTo(b.name).",
  "sol": "import java.util.*;\n\nclass Student {\n  String name;\n  int marks;\n\n  Student(String name, int marks) {\n    this.name = name;\n    this.marks = marks;\n  }\n}\n\nclass ByMarksThenName implements Comparator<Student> {\n  public int compare(Student a, Student b) {\n    if (a.marks != b.marks) return Integer.compare(b.marks, a.marks);\n    return a.name.compareTo(b.name);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Student> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));\n    Collections.sort(list, new ByMarksThenName());\n    for (Student s : list) System.out.println(s.name + \" \" + s.marks);\n  }\n}",
  "inputs": [
   "4\nRavi 80\nAsha 80\nZoya 95\nMeera 60",
   "3\nc 5\nb 5\na 5",
   "2\na 1\nb 2",
   "4\nd 1\nc 2\nb 1\na 2",
   "1\nx 0",
   "5\nq 70\np 70\ns 90\nr 90\nt 70"
  ],
  "learn": {
   "t": "When the first comparison is a tie, compare something else. Strings are compared with compareTo, which gives alphabetical order.",
   "c": "public int compare(Item a, Item b) {\n  if (a.price != b.price) return Integer.compare(b.price, a.price);\n  return a.name.compareTo(b.name);\n}"
  },
  "expected": [
   "Zoya 95\nAsha 80\nRavi 80\nMeera 60",
   "a 5\nb 5\nc 5",
   "b 2\na 1",
   "a 2\nc 2\nb 1\nd 1",
   "x 0",
   "r 90\ns 90\np 70\nq 70\nt 70"
  ]
 },
 {
  "n": "C5",
  "stage": "sort",
  "kind": "fix",
  "title": "Fix the bug: the missing employee",
  "q": "The program counts the different employees, but two employees with the same salary are counted once. An employee is the same only if the id is the same. Fix the comparison so that the set is still sorted by salary.",
  "io": [
   "n, then n lines \"id salary\"",
   "the number of employees, then the ids in order of salary (equal salaries: smaller id first)"
  ],
  "start": "import java.util.*;\n\nclass Employee implements Comparable<Employee> {\n  int id, salary;\n\n  Employee(int id, int salary) {\n    this.id = id;\n    this.salary = salary;\n  }\n\n  public int compareTo(Employee o) {\n    return Integer.compare(salary, o.salary);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Set<Employee> set = new TreeSet<>();\n    for (int i = 0; i < n; i++) set.add(new Employee(sc.nextInt(), sc.nextInt()));\n    System.out.println(set.size());\n    for (Employee e : set) System.out.println(e.id);\n  }\n}",
  "hint": "If the salaries are equal, go on and compare the ids.",
  "sol": "import java.util.*;\n\nclass Employee implements Comparable<Employee> {\n  int id, salary;\n\n  Employee(int id, int salary) {\n    this.id = id;\n    this.salary = salary;\n  }\n\n  public int compareTo(Employee o) {\n    if (salary != o.salary) return Integer.compare(salary, o.salary);\n    return Integer.compare(id, o.id);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Set<Employee> set = new TreeSet<>();\n    for (int i = 0; i < n; i++) set.add(new Employee(sc.nextInt(), sc.nextInt()));\n    System.out.println(set.size());\n    for (Employee e : set) System.out.println(e.id);\n  }\n}",
  "inputs": [
   "4\n1 500\n2 300\n3 500\n4 300",
   "2\n1 100\n1 100",
   "3\n3 10\n2 10\n1 10",
   "1\n9 9",
   "3\n1 30\n2 20\n3 10",
   "5\n5 1\n4 1\n5 1\n3 2\n2 2"
  ],
  "learn": {
   "t": "A TreeSet decides with compareTo whether two objects are the same: a result of 0 means \"already there\", and the object is thrown away. So compareTo may return 0 only for objects that really are the same.",
   "c": "public int compareTo(Item o) {\n  if (price != o.price) return Integer.compare(price, o.price);\n  return Integer.compare(id, o.id);   // 0 only for the same id\n}"
  },
  "expected": [
   "4\n2\n4\n1\n3",
   "1\n1",
   "3\n1\n2\n3",
   "1\n9",
   "3\n3\n2\n1",
   "4\n4\n5\n2\n3"
  ]
 },
 {
  "n": "C6",
  "stage": "sort",
  "kind": "gap",
  "title": "Collections helpers",
  "q": "Read n numbers and a value v. Print the largest, the smallest, how often v occurs, and the list in reverse order of input.",
  "io": [
   "n, then n integers, then v",
   "four lines"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    int v = sc.nextInt();\n\n    System.out.println(Collections.____);\n    System.out.println(Collections.____);\n    System.out.println(Collections.____);\n    Collections.____;\n    System.out.println(list);\n  }\n}",
  "hint": "max, min, frequency(list, v), reverse.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    int v = sc.nextInt();\n\n    System.out.println(Collections.max(list));\n    System.out.println(Collections.min(list));\n    System.out.println(Collections.frequency(list, v));\n    Collections.reverse(list);\n    System.out.println(list);\n  }\n}",
  "inputs": [
   "5\n3 9 3 1 7\n3",
   "1\n4\n5",
   "4\n2 2 2 2\n2",
   "3\n-5 -6 -7\n-6",
   "6\n1 2 3 4 5 6\n9",
   "5\n10 0 10 0 10\n0"
  ],
  "learn": {
   "t": "The class Collections has ready-made methods for lists. Do not confuse it with Collection (no s), which is the interface.",
   "c": "Collections.max(list)\nCollections.min(list)\nCollections.frequency(list, x)   // how often x occurs\nCollections.reverse(list)        // turns the list around\nCollections.swap(list, i, j)"
  },
  "expected": [
   "9\n1\n2\n[7, 1, 3, 9, 3]",
   "4\n4\n0\n[4]",
   "2\n2\n4\n[2, 2, 2, 2]",
   "-5\n-7\n1\n[-7, -6, -5]",
   "6\n1\n0\n[6, 5, 4, 3, 2, 1]",
   "10\n0\n2\n[10, 0, 10, 0, 10]"
  ]
 },
 {
  "n": "C7",
  "stage": "sort",
  "kind": "gap",
  "title": "Binary search needs a sorted list",
  "q": "Read n numbers and q questions. For each question print the position of the number in the sorted list, or \"Not found\".",
  "io": [
   "n, then n different integers, then q, then q integers",
   "a position (from 0) or Not found, one per line"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n\n    ____;\n    int q = sc.nextInt();\n    while (q-- > 0) {\n      int pos = Collections.____;\n      if (____) System.out.println(\"Not found\");\n      else System.out.println(pos);\n    }\n  }\n}",
  "hint": "Sort first. A negative result means not found.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n\n    Collections.sort(list);\n    int q = sc.nextInt();\n    while (q-- > 0) {\n      int pos = Collections.binarySearch(list, sc.nextInt());\n      if (pos < 0) System.out.println(\"Not found\");\n      else System.out.println(pos);\n    }\n  }\n}",
  "inputs": [
   "5\n50 10 40 20 30\n3\n40 10 35",
   "1\n5\n2\n5 6",
   "4\n9 7 5 3\n4\n3 5 7 9",
   "3\n-2 0 -1\n2\n-2 1",
   "2\n1 2\n1\n0",
   "6\n6 5 4 3 2 1\n3\n6 1 7"
  ],
  "learn": {
   "t": "Collections.binarySearch finds an item very quickly, but only in a sorted list. It returns the position, or a negative number if the item is not there.",
   "c": "Collections.sort(list);\nint i = Collections.binarySearch(list, 40);\n// i >= 0: found at i.  i < 0: not found"
  },
  "expected": [
   "3\n0\nNot found",
   "0\nNot found",
   "0\n1\n2\n3",
   "0\nNot found",
   "Not found",
   "5\n0\nNot found"
  ]
 },
 {
  "n": "C8",
  "stage": "sort",
  "kind": "method",
  "title": "Write a method: sort a map by value",
  "q": "Complete byCount(map). It returns the entries of the map as a list, highest value first; equal values in alphabetical order of the key.",
  "io": [
   "n, then n words",
   "\"word count\" per different word in that order"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  static List<Map.Entry<String, Integer>> byCount(Map<String, Integer> map) {\n    // write your code here\n    return null;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Integer> count = new HashMap<>();\n    for (int i = 0; i < n; i++) {\n      String w = sc.next();\n      count.put(w, count.getOrDefault(w, 0) + 1);\n    }\n    for (Map.Entry<String, Integer> e : byCount(count)) System.out.println(e.getKey() + \" \" + e.getValue());\n  }\n}",
  "hint": "Compare b.getValue() with a.getValue(); on a tie a.getKey().compareTo(b.getKey()). Never compare Integer objects with != , use equals or Integer.compare.",
  "sol": "import java.util.*;\n\npublic class Main {\n  static List<Map.Entry<String, Integer>> byCount(Map<String, Integer> map) {\n    List<Map.Entry<String, Integer>> list = new ArrayList<>(map.entrySet());\n    Collections.sort(list, new Comparator<Map.Entry<String, Integer>>() {\n      public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {\n        int c = Integer.compare(b.getValue(), a.getValue());\n        if (c != 0) return c;\n        return a.getKey().compareTo(b.getKey());\n      }\n    });\n    return list;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Integer> count = new HashMap<>();\n    for (int i = 0; i < n; i++) {\n      String w = sc.next();\n      count.put(w, count.getOrDefault(w, 0) + 1);\n    }\n    for (Map.Entry<String, Integer> e : byCount(count)) System.out.println(e.getKey() + \" \" + e.getValue());\n  }\n}",
  "inputs": [
   "7\nkiwi fig kiwi apple fig kiwi date",
   "3\nc b a",
   "4\nx x x x",
   "6\nb a b a c c",
   "1\none",
   "8\nd c c b b b a d"
  ],
  "learn": {
   "t": "A map cannot be sorted by its values. Copy its entries into a list and sort the list with a Comparator. An anonymous class lets you write the Comparator on the spot.",
   "c": "List<Map.Entry<String, Integer>> list = new ArrayList<>(map.entrySet());\nCollections.sort(list, new Comparator<Map.Entry<String, Integer>>() {\n  public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {\n    return b.getValue() - a.getValue();\n  }\n});"
  },
  "expected": [
   "kiwi 3\nfig 2\napple 1\ndate 1",
   "a 1\nb 1\nc 1",
   "x 4",
   "a 2\nb 2\nc 2",
   "one 1",
   "b 3\nc 2\nd 2\na 1"
  ]
 },
 {
  "n": "C9",
  "stage": "sort",
  "kind": "exam5",
  "title": "Rank list",
  "q": "Read students with their marks in two subjects. Sort them by total (highest first); equal totals: the higher first subject comes first; still equal: by name. Print the rank list. Students with the same total share the rank of the first of them.",
  "io": [
   "n, then n lines \"name m1 m2\"",
   "\"rank name total\" per student, for example 1, 2, 2, 4"
  ],
  "start": "import java.util.*;\n\nclass Student {\n  String name;\n  int m1, m2;\n\n  Student(String name, int m1, int m2) {\n    this.name = name;\n    this.m1 = m1;\n    this.m2 = m2;\n  }\n\n  int total() {\n    return m1 + m2;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "Sort with a Comparator with three comparisons. While printing, the rank is i + 1, unless the total equals the total before: then keep the old rank.",
  "sol": "import java.util.*;\n\nclass Student {\n  String name;\n  int m1, m2;\n\n  Student(String name, int m1, int m2) {\n    this.name = name;\n    this.m1 = m1;\n    this.m2 = m2;\n  }\n\n  int total() {\n    return m1 + m2;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Student> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt(), sc.nextInt()));\n    Collections.sort(list, new Comparator<Student>() {\n      public int compare(Student a, Student b) {\n        if (a.total() != b.total()) return Integer.compare(b.total(), a.total());\n        if (a.m1 != b.m1) return Integer.compare(b.m1, a.m1);\n        return a.name.compareTo(b.name);\n      }\n    });\n    int rank = 0;\n    for (int i = 0; i < n; i++) {\n      Student s = list.get(i);\n      if (i == 0 || s.total() != list.get(i - 1).total()) rank = i + 1;\n      System.out.println(rank + \" \" + s.name + \" \" + s.total());\n    }\n  }\n}",
  "inputs": [
   "4\nAsha 40 45\nRavi 45 40\nMeera 50 48\nZoya 30 30",
   "1\na 1 2",
   "3\nc 10 10\nb 10 10\na 10 10",
   "5\np 9 1\nq 1 9\nr 5 5\ns 0 0\nt 20 0",
   "2\nx 0 50\ny 50 0",
   "6\na 1 1\nb 2 2\nc 3 3\nd 3 3\ne 2 2\nf 1 1"
  ],
  "expected": [
   "1 Meera 98\n2 Ravi 85\n2 Asha 85\n4 Zoya 60",
   "1 a 3",
   "1 a 20\n1 b 20\n1 c 20",
   "1 t 20\n2 p 10\n2 r 10\n2 q 10\n5 s 0",
   "1 y 50\n1 x 50",
   "1 c 6\n1 d 6\n3 b 4\n3 e 4\n5 a 2\n5 f 2"
  ]
 },
 {
  "n": "C10",
  "stage": "sort",
  "kind": "exam5",
  "title": "Highest paid per department",
  "q": "Read employees. For each department (alphabetical order) print the employee with the highest salary. If two earn the same, the name that comes first in the alphabet wins.",
  "io": [
   "n, then n lines \"name department salary\"",
   "\"department name salary\" per department"
  ],
  "start": "import java.util.*;\n\nclass Employee {\n  String name, dept;\n  int salary;\n\n  Employee(String name, String dept, int salary) {\n    this.name = name;\n    this.dept = dept;\n    this.salary = salary;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "A TreeMap<String, Employee> that holds the best employee so far per department. Replace it when the new one is better.",
  "sol": "import java.util.*;\n\nclass Employee {\n  String name, dept;\n  int salary;\n\n  Employee(String name, String dept, int salary) {\n    this.name = name;\n    this.dept = dept;\n    this.salary = salary;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Employee> best = new TreeMap<>();\n    for (int i = 0; i < n; i++) {\n      Employee e = new Employee(sc.next(), sc.next(), sc.nextInt());\n      Employee old = best.get(e.dept);\n      if (old == null || e.salary > old.salary || (e.salary == old.salary && e.name.compareTo(old.name) < 0)) {\n        best.put(e.dept, e);\n      }\n    }\n    for (Employee e : best.values()) System.out.println(e.dept + \" \" + e.name + \" \" + e.salary);\n  }\n}",
  "inputs": [
   "5\nAsha IT 500\nRavi HR 300\nMeera IT 700\nZoya HR 300\nOm Sales 100",
   "1\na X 5",
   "3\nc Z 9\nb Z 9\na Z 9",
   "4\nd D 1\nc C 2\nb B 3\na A 4",
   "4\np Q 10\nq Q 20\nr Q 30\ns Q 25",
   "6\na M 1\nb N 2\nc M 3\nd N 1\ne M 2\nf N 2"
  ],
  "expected": [
   "HR Ravi 300\nIT Meera 700\nSales Om 100",
   "X a 5",
   "Z a 9",
   "A a 4\nB b 3\nC c 2\nD d 1",
   "Q r 30",
   "M c 3\nN b 2"
  ]
 },
 {
  "n": "C11",
  "stage": "sort",
  "kind": "exam10",
  "title": "Student record manager",
  "q": "This is lab exercise 1 of your handout. Keep student records and handle these commands. \"ADD roll name marks\": print \"Added\", or \"Duplicate roll\" if the roll number exists. \"SEARCH roll\": print \"roll name marks\" or \"Not found\". \"UPDATE roll marks\": print \"Updated\" or \"Not found\". \"DELETE roll\": print \"Deleted\" or \"Not found\". \"SORT\": print all records by marks, highest first (equal marks: smaller roll first), or \"No records\".",
  "io": [
   "q, then q commands",
   "the messages described above"
  ],
  "start": "import java.util.*;\n\nclass Student {\n  int roll, marks;\n  String name;\n\n  Student(int roll, String name, int marks) {\n    this.roll = roll;\n    this.name = name;\n    this.marks = marks;\n  }\n\n  public String toString() {\n    return roll + \" \" + name + \" \" + marks;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "A HashMap<Integer, Student> gives you search, update and delete by roll number at once. For SORT copy map.values() into an ArrayList and sort it with a Comparator.",
  "sol": "import java.util.*;\n\nclass Student {\n  int roll, marks;\n  String name;\n\n  Student(int roll, String name, int marks) {\n    this.roll = roll;\n    this.name = name;\n    this.marks = marks;\n  }\n\n  public String toString() {\n    return roll + \" \" + name + \" \" + marks;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int q = sc.nextInt();\n    Map<Integer, Student> byRoll = new HashMap<>();\n    while (q-- > 0) {\n      String cmd = sc.next();\n      if (cmd.equals(\"SORT\")) {\n        List<Student> list = new ArrayList<>(byRoll.values());\n        Collections.sort(list, new Comparator<Student>() {\n          public int compare(Student a, Student b) {\n            if (a.marks != b.marks) return Integer.compare(b.marks, a.marks);\n            return Integer.compare(a.roll, b.roll);\n          }\n        });\n        if (list.isEmpty()) System.out.println(\"No records\");\n        for (Student s : list) System.out.println(s);\n        continue;\n      }\n      int roll = sc.nextInt();\n      Student s = byRoll.get(roll);\n      if (cmd.equals(\"ADD\")) {\n        String name = sc.next();\n        int marks = sc.nextInt();\n        if (s != null) System.out.println(\"Duplicate roll\");\n        else {\n          byRoll.put(roll, new Student(roll, name, marks));\n          System.out.println(\"Added\");\n        }\n      } else if (cmd.equals(\"SEARCH\")) {\n        System.out.println(s == null ? \"Not found\" : s);\n      } else if (cmd.equals(\"UPDATE\")) {\n        int marks = sc.nextInt();\n        if (s == null) System.out.println(\"Not found\");\n        else {\n          s.marks = marks;\n          System.out.println(\"Updated\");\n        }\n      } else {\n        System.out.println(byRoll.remove(roll) == null ? \"Not found\" : \"Deleted\");\n      }\n    }\n  }\n}",
  "inputs": [
   "9\nADD 1 Asha 80\nADD 2 Ravi 95\nADD 1 Meera 70\nSEARCH 2\nUPDATE 1 97\nSORT\nDELETE 2\nSEARCH 2\nSORT",
   "2\nSORT\nDELETE 5",
   "5\nADD 3 c 50\nADD 2 b 50\nADD 1 a 50\nSORT\nUPDATE 9 1",
   "6\nADD 7 x 10\nDELETE 7\nADD 7 y 20\nSEARCH 7\nDELETE 7\nSORT",
   "4\nSEARCH 1\nUPDATE 1 5\nADD 1 p 0\nSORT",
   "7\nADD 10 a 1\nADD 20 b 2\nADD 30 c 3\nUPDATE 10 4\nSORT\nDELETE 20\nSORT"
  ],
  "expected": [
   "Added\nAdded\nDuplicate roll\n2 Ravi 95\nUpdated\n1 Asha 97\n2 Ravi 95\nDeleted\nNot found\n1 Asha 97",
   "No records\nNot found",
   "Added\nAdded\nAdded\n1 a 50\n2 b 50\n3 c 50\nNot found",
   "Added\nDeleted\nAdded\n7 y 20\nDeleted\nNo records",
   "Not found\nNot found\nAdded\n1 p 0",
   "Added\nAdded\nAdded\nUpdated\n10 a 4\n30 c 3\n20 b 2\nDeleted\n10 a 4\n30 c 3"
  ]
 },
 {
  "n": "C12",
  "stage": "sort",
  "kind": "exam10",
  "title": "Sales report",
  "q": "Read the sales of a shop: product, category, quantity and price per piece. A product can be sold several times. Print: for each category in alphabetical order \"category total\" (money earned); then the line \"Top products\"; then the 3 products that earned the most as \"product total\", highest first, equal totals by name. If there are fewer than 3 products, print all.",
  "io": [
   "n, then n lines \"product category quantity price\"",
   "the report described above"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    // write your code here\n  }\n}",
  "hint": "Two maps: category to total (TreeMap) and product to total (HashMap). Copy the entries of the second into a list and sort it. Loop up to Math.min(3, list.size()).",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<String, Integer> byCategory = new TreeMap<>(), byProduct = new HashMap<>();\n    for (int i = 0; i < n; i++) {\n      String product = sc.next(), category = sc.next();\n      int money = sc.nextInt() * sc.nextInt();\n      byCategory.put(category, byCategory.getOrDefault(category, 0) + money);\n      byProduct.put(product, byProduct.getOrDefault(product, 0) + money);\n    }\n    for (Map.Entry<String, Integer> e : byCategory.entrySet()) System.out.println(e.getKey() + \" \" + e.getValue());\n    List<Map.Entry<String, Integer>> list = new ArrayList<>(byProduct.entrySet());\n    Collections.sort(list, new Comparator<Map.Entry<String, Integer>>() {\n      public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {\n        int c = Integer.compare(b.getValue(), a.getValue());\n        return c != 0 ? c : a.getKey().compareTo(b.getKey());\n      }\n    });\n    System.out.println(\"Top products\");\n    for (int i = 0; i < Math.min(3, list.size()); i++) {\n      System.out.println(list.get(i).getKey() + \" \" + list.get(i).getValue());\n    }\n  }\n}",
  "inputs": [
   "5\npen stationery 10 5\nbag travel 1 900\nbook stationery 4 50\npen stationery 20 5\ncup kitchen 3 100",
   "1\na X 2 3",
   "4\nd P 1 10\nc P 1 10\nb P 1 10\na P 1 10",
   "2\nx M 0 5\ny N 1 1",
   "6\na A 1 1\nb B 2 2\nc C 3 3\nd D 4 4\ne E 5 5\nf F 6 6",
   "5\np K 1 100\nq K 2 60\np K 1 30\nr L 5 25\ns L 1 1"
  ],
  "expected": [
   "kitchen 300\nstationery 350\ntravel 900\nTop products\nbag 900\ncup 300\nbook 200",
   "X 6\nTop products\na 6",
   "P 40\nTop products\na 10\nb 10\nc 10",
   "M 0\nN 1\nTop products\ny 1\nx 0",
   "A 1\nB 4\nC 9\nD 16\nE 25\nF 36\nTop products\nf 36\ne 25\nd 16",
   "K 250\nL 126\nTop products\np 130\nr 125\nq 120"
  ]
 },
 {
  "n": "D1",
  "stage": "threads",
  "kind": "gap",
  "title": "Your first thread",
  "q": "Complete the thread so that it prints \"Hello from\" and its name.",
  "io": [
   "a name for the thread",
   "\"Hello from name\", then \"main done\""
  ],
  "start": "import java.util.*;\n\nclass Greeter extends ____ {\n  public void run() {\n    System.out.println(\"Hello from \" + getName());\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Greeter g = new Greeter();\n    g.setName(new Scanner(System.in).next());\n    g.____;\n    g.____;\n    System.out.println(\"main done\");\n  }\n}",
  "hint": "extends Thread, start, join.",
  "sol": "import java.util.*;\n\nclass Greeter extends Thread {\n  public void run() {\n    System.out.println(\"Hello from \" + getName());\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Greeter g = new Greeter();\n    g.setName(new Scanner(System.in).next());\n    g.start();\n    g.join();\n    System.out.println(\"main done\");\n  }\n}",
  "inputs": [
   "worker",
   "T1",
   "Asha",
   "x",
   "printer-7",
   "Main2"
  ],
  "learn": {
   "t": "A thread is a second line of work inside your program. Extend Thread and put the work in run(). start() begins the new thread, join() waits until it has finished. sleep() and join() can throw InterruptedException, so main says throws InterruptedException.",
   "c": "class Worker extends Thread {\n  public void run() {\n    System.out.println(getName());\n  }\n}\nWorker w = new Worker();\nw.start();   // begins\nw.join();    // main waits here"
  },
  "expected": [
   "Hello from worker\nmain done",
   "Hello from T1\nmain done",
   "Hello from Asha\nmain done",
   "Hello from x\nmain done",
   "Hello from printer-7\nmain done",
   "Hello from Main2\nmain done"
  ]
 },
 {
  "n": "D2",
  "stage": "threads",
  "kind": "gap",
  "title": "The Runnable way",
  "q": "Write the work as a Runnable and give it to a thread. The task prints the numbers 1 to n.",
  "io": [
   "n",
   "the numbers, then the name of the thread that printed them"
  ],
  "start": "import java.util.*;\n\nclass Counter implements ____ {\n  int n;\n\n  Counter(int n) {\n    this.n = n;\n  }\n\n  public void ____ {\n    for (int i = 1; i <= n; i++) System.out.println(i);\n    System.out.println(\"Printed by \" + Thread.____.getName());\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Thread t = new Thread(____, \"counter\");\n    t.start();\n    t.join();\n  }\n}",
  "hint": "implements Runnable; pass the task to new Thread(task, \"counter\").",
  "sol": "import java.util.*;\n\nclass Counter implements Runnable {\n  int n;\n\n  Counter(int n) {\n    this.n = n;\n  }\n\n  public void run() {\n    for (int i = 1; i <= n; i++) System.out.println(i);\n    System.out.println(\"Printed by \" + Thread.currentThread().getName());\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Thread t = new Thread(new Counter(n), \"counter\");\n    t.start();\n    t.join();\n  }\n}",
  "inputs": [
   "3",
   "1",
   "0",
   "7",
   "2",
   "10"
  ],
  "learn": {
   "t": "Runnable is an interface with the single method run(). The task is now separate from the thread, and your class is still free to extend another class. That is why this way is usually preferred. Thread.currentThread() is the thread that runs this line.",
   "c": "class Task implements Runnable {\n  public void run() { ... }\n}\nThread t = new Thread(new Task(), \"name\");\nt.start();"
  },
  "expected": [
   "1\n2\n3\nPrinted by counter",
   "1\nPrinted by counter",
   "Printed by counter",
   "1\n2\n3\n4\n5\n6\n7\nPrinted by counter",
   "1\n2\nPrinted by counter",
   "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\nPrinted by counter"
  ]
 },
 {
  "n": "D3",
  "stage": "threads",
  "kind": "fix",
  "title": "Fix the bug: run() or start()?",
  "q": "The output should say that the work was done by the thread \"worker\", but it says \"main\". Fix it.",
  "io": [
   "two integers",
   "\"Sum: s\", then \"Done by worker\""
  ],
  "start": "import java.util.*;\n\nclass Adder implements Runnable {\n  int a, b;\n\n  Adder(int a, int b) {\n    this.a = a;\n    this.b = b;\n  }\n\n  public void run() {\n    System.out.println(\"Sum: \" + (a + b));\n    System.out.println(\"Done by \" + Thread.currentThread().getName());\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    Thread t = new Thread(new Adder(sc.nextInt(), sc.nextInt()), \"worker\");\n    t.run();\n    t.join();\n  }\n}",
  "hint": "One word in main is wrong.",
  "sol": "import java.util.*;\n\nclass Adder implements Runnable {\n  int a, b;\n\n  Adder(int a, int b) {\n    this.a = a;\n    this.b = b;\n  }\n\n  public void run() {\n    System.out.println(\"Sum: \" + (a + b));\n    System.out.println(\"Done by \" + Thread.currentThread().getName());\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    Thread t = new Thread(new Adder(sc.nextInt(), sc.nextInt()), \"worker\");\n    t.start();\n    t.join();\n  }\n}",
  "inputs": [
   "2 3",
   "0 0",
   "-5 5",
   "100 250",
   "7 -9",
   "1 1"
  ],
  "learn": {
   "t": "Calling run() yourself is an ordinary method call: no new thread is made and the current thread does the work. Only start() creates the new thread, which then calls run().",
   "c": "t.run();     // runs in main, no new thread\nt.start();   // runs in the new thread"
  },
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ]
  ],
  "expected": [
   "Sum: 5\nDone by worker",
   "Sum: 0\nDone by worker",
   "Sum: 0\nDone by worker",
   "Sum: 350\nDone by worker",
   "Sum: -2\nDone by worker",
   "Sum: 2\nDone by worker"
  ]
 },
 {
  "n": "D4",
  "stage": "threads",
  "kind": "gap",
  "title": "Get a result back with join()",
  "q": "Two threads each add up one half of the numbers. Main waits for both and adds the two results.",
  "io": [
   "n, then n integers",
   "the total"
  ],
  "start": "import java.util.*;\n\nclass SumTask extends Thread {\n  int[] a;\n  int from, to, sum;\n\n  SumTask(int[] a, int from, int to) {\n    this.a = a;\n    this.from = from;\n    this.to = to;\n  }\n\n  public void run() {\n    for (int i = from; i < to; i++) ____;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n\n    SumTask left = new SumTask(a, 0, n / 2);\n    SumTask right = new SumTask(a, ____);\n    left.start();\n    right.start();\n    ____;\n    ____;\n    System.out.println(left.sum + right.sum);\n  }\n}",
  "hint": "Start both, then join both, then read both sums. Starting and joining one before the other would not be concurrent.",
  "sol": "import java.util.*;\n\nclass SumTask extends Thread {\n  int[] a;\n  int from, to, sum;\n\n  SumTask(int[] a, int from, int to) {\n    this.a = a;\n    this.from = from;\n    this.to = to;\n  }\n\n  public void run() {\n    for (int i = from; i < to; i++) sum += a[i];\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n\n    SumTask left = new SumTask(a, 0, n / 2);\n    SumTask right = new SumTask(a, n / 2, n);\n    left.start();\n    right.start();\n    left.join();\n    right.join();\n    System.out.println(left.sum + right.sum);\n  }\n}",
  "inputs": [
   "5\n1 2 3 4 5",
   "1\n9",
   "2\n-1 1",
   "6\n10 20 30 40 50 60",
   "4\n0 0 0 0",
   "7\n1 1 1 1 1 1 1"
  ],
  "learn": {
   "t": "run() returns nothing, so the thread keeps its result in a field. Read the field only after join(): before that the thread may still be working.",
   "c": "SumTask t = new SumTask(...);\nt.start();\nt.join();              // now it has finished\nint result = t.sum;    // safe to read"
  },
  "expected": [
   "15",
   "9",
   "0",
   "210",
   "0",
   "7"
  ]
 },
 {
  "n": "D5",
  "stage": "threads",
  "kind": "gap",
  "title": "sleep() pauses a thread",
  "q": "A thread counts down from n to 1 with a short pause after each number, then prints \"Go!\".",
  "io": [
   "n",
   "n, n-1, ..., 1, then Go!"
  ],
  "start": "import java.util.*;\n\nclass Countdown implements Runnable {\n  int n;\n\n  Countdown(int n) {\n    this.n = n;\n  }\n\n  public void run() {\n    try {\n      for (int i = n; i >= 1; i--) {\n        System.out.println(i);\n        Thread.____;\n      }\n      System.out.println(\"Go!\");\n    } catch (____ e) {\n      System.out.println(\"Interrupted\");\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Thread t = new Thread(new Countdown(new Scanner(System.in).nextInt()));\n    t.start();\n    t.join();\n  }\n}",
  "hint": "Thread.sleep(20) inside the loop; the catch needs InterruptedException.",
  "sol": "import java.util.*;\n\nclass Countdown implements Runnable {\n  int n;\n\n  Countdown(int n) {\n    this.n = n;\n  }\n\n  public void run() {\n    try {\n      for (int i = n; i >= 1; i--) {\n        System.out.println(i);\n        Thread.sleep(20);\n      }\n      System.out.println(\"Go!\");\n    } catch (InterruptedException e) {\n      System.out.println(\"Interrupted\");\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Thread t = new Thread(new Countdown(new Scanner(System.in).nextInt()));\n    t.start();\n    t.join();\n  }\n}",
  "inputs": [
   "3",
   "1",
   "0",
   "5",
   "2",
   "4"
  ],
  "learn": {
   "t": "Thread.sleep(ms) pauses the current thread for that many milliseconds. It can throw InterruptedException. Inside run() you cannot write throws, so you must use try and catch.",
   "c": "public void run() {\n  try {\n    Thread.sleep(100);\n  } catch (InterruptedException e) {\n    System.out.println(\"Interrupted\");\n  }\n}"
  },
  "expected": [
   "3\n2\n1\nGo!",
   "1\nGo!",
   "Go!",
   "5\n4\n3\n2\n1\nGo!",
   "2\n1\nGo!",
   "4\n3\n2\n1\nGo!"
  ]
 },
 {
  "n": "D6",
  "stage": "threads",
  "kind": "gap",
  "title": "interrupt() wakes a sleeping thread",
  "q": "A thread wants to sleep for a minute. Main wakes it up with an interrupt.",
  "io": [
   "the name of the thread",
   "\"name sleeps\", \"name was interrupted\", \"main ends\""
  ],
  "start": "import java.util.*;\n\nclass Sleeper implements Runnable {\n  public void run() {\n    String name = Thread.currentThread().getName();\n    try {\n      System.out.println(name + \" sleeps\");\n      Thread.sleep(60000);\n      System.out.println(name + \" woke up by itself\");\n    } ____ {\n      System.out.println(name + \" was interrupted\");\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Thread t = new Thread(new Sleeper(), new Scanner(System.in).next());\n    t.start();\n    Thread.sleep(100);\n    t.____;\n    t.join();\n    System.out.println(\"main ends\");\n  }\n}",
  "hint": "Call interrupt() on t after the short sleep of main.",
  "sol": "import java.util.*;\n\nclass Sleeper implements Runnable {\n  public void run() {\n    String name = Thread.currentThread().getName();\n    try {\n      System.out.println(name + \" sleeps\");\n      Thread.sleep(60000);\n      System.out.println(name + \" woke up by itself\");\n    } catch (InterruptedException e) {\n      System.out.println(name + \" was interrupted\");\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Thread t = new Thread(new Sleeper(), new Scanner(System.in).next());\n    t.start();\n    Thread.sleep(100);\n    t.interrupt();\n    t.join();\n    System.out.println(\"main ends\");\n  }\n}",
  "inputs": [
   "worker",
   "T1",
   "Bear"
  ],
  "learn": {
   "t": "t.interrupt() asks thread t to stop what it is doing. If t is sleeping or waiting, it wakes up at once with an InterruptedException. A thread that is busy computing only gets a flag, which it must check itself.",
   "c": "t.interrupt();   // t is in sleep(): InterruptedException\n\ncatch (InterruptedException e) {\n  // the sleep ended early\n}"
  },
  "expected": [
   "worker sleeps\nworker was interrupted\nmain ends",
   "T1 sleeps\nT1 was interrupted\nmain ends",
   "Bear sleeps\nBear was interrupted\nmain ends"
  ]
 },
 {
  "n": "D7",
  "stage": "threads",
  "kind": "gap",
  "title": "A loop that stops when asked",
  "q": "The thread counts for ever. Main interrupts it, and the loop must notice and end.",
  "io": [
   "a word",
   "\"word stopped\", then \"counted: true\""
  ],
  "start": "import java.util.*;\n\nclass Busy extends Thread {\n  long count = 0;\n\n  public void run() {\n    while (____) {\n      count++;\n    }\n    System.out.println(getName() + \" stopped\");\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Busy b = new Busy();\n    b.setName(new Scanner(System.in).next());\n    b.start();\n    Thread.sleep(50);\n    b.____;\n    b.join();\n    System.out.println(\"counted: \" + (b.count > 0));\n  }\n}",
  "hint": "The loop runs while the current thread is NOT interrupted.",
  "sol": "import java.util.*;\n\nclass Busy extends Thread {\n  long count = 0;\n\n  public void run() {\n    while (!Thread.currentThread().isInterrupted()) {\n      count++;\n    }\n    System.out.println(getName() + \" stopped\");\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Busy b = new Busy();\n    b.setName(new Scanner(System.in).next());\n    b.start();\n    Thread.sleep(50);\n    b.interrupt();\n    b.join();\n    System.out.println(\"counted: \" + (b.count > 0));\n  }\n}",
  "inputs": [
   "worker",
   "loop",
   "T9"
  ],
  "learn": {
   "t": "A busy thread is not stopped by interrupt(); only its flag is set. Check the flag in the loop condition with isInterrupted().",
   "c": "while (!Thread.currentThread().isInterrupted()) {\n  // work\n}"
  },
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ]
  ],
  "expected": [
   "worker stopped\ncounted: true",
   "loop stopped\ncounted: true",
   "T9 stopped\ncounted: true"
  ]
 },
 {
  "n": "D8",
  "stage": "threads",
  "kind": "method",
  "title": "Write the class: find the largest value",
  "q": "Write the class MaxTask, a thread that finds the largest number in its part of the array. Main is complete: it gives one part to each of two threads.",
  "io": [
   "n (at least 2), then n integers",
   "the largest value"
  ],
  "start": "import java.util.*;\n\n// write the class MaxTask here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n\n    MaxTask t1 = new MaxTask(a, 0, n / 2);\n    MaxTask t2 = new MaxTask(a, n / 2, n);\n    t1.start();\n    t2.start();\n    t1.join();\n    t2.join();\n    System.out.println(Math.max(t1.max, t2.max));\n  }\n}",
  "hint": "Extend Thread. Fields: the array, from, to and max. In run() start max at a[from] and compare the rest.",
  "sol": "import java.util.*;\n\nclass MaxTask extends Thread {\n  int[] a;\n  int from, to, max;\n\n  MaxTask(int[] a, int from, int to) {\n    this.a = a;\n    this.from = from;\n    this.to = to;\n  }\n\n  public void run() {\n    max = a[from];\n    for (int i = from + 1; i < to; i++) {\n      if (a[i] > max) max = a[i];\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n\n    MaxTask t1 = new MaxTask(a, 0, n / 2);\n    MaxTask t2 = new MaxTask(a, n / 2, n);\n    t1.start();\n    t2.start();\n    t1.join();\n    t2.join();\n    System.out.println(Math.max(t1.max, t2.max));\n  }\n}",
  "inputs": [
   "6\n3 9 2 8 1 7",
   "2\n5 4",
   "3\n-5 -2 -9",
   "5\n1 2 3 4 5",
   "4\n7 7 7 7",
   "6\n100 1 1 1 1 99"
  ],
  "need": [
   [
    "extends\\s+Thread",
    "MaxTask must extend Thread."
   ]
  ],
  "expected": [
   "9",
   "5",
   "-2",
   "5",
   "7",
   "100"
  ]
 },
 {
  "n": "D9",
  "stage": "threads",
  "kind": "exam5",
  "title": "Factorials, one thread each",
  "q": "Read n numbers. Start one thread per number; each computes the factorial of its number. When all have finished, main prints the results in the order of the input.",
  "io": [
   "n, then n integers from 0 to 20",
   "\"k! = result\" per number"
  ],
  "start": "import java.util.*;\n\n// write your thread class here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "Keep the threads in an array. One loop creates and starts them, a second loop joins them and prints. Use long for the result.",
  "sol": "import java.util.*;\n\nclass FactorialTask extends Thread {\n  int k;\n  long result = 1;\n\n  FactorialTask(int k) {\n    this.k = k;\n  }\n\n  public void run() {\n    for (int i = 2; i <= k; i++) result *= i;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    FactorialTask[] tasks = new FactorialTask[n];\n    for (int i = 0; i < n; i++) {\n      tasks[i] = new FactorialTask(sc.nextInt());\n      tasks[i].start();\n    }\n    for (FactorialTask t : tasks) {\n      t.join();\n      System.out.println(t.k + \"! = \" + t.result);\n    }\n  }\n}",
  "inputs": [
   "3\n5 3 10",
   "1\n0",
   "2\n20 1",
   "5\n1 2 3 4 5",
   "4\n7 7 7 7",
   "3\n13 0 12"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ]
  ],
  "expected": [
   "5! = 120\n3! = 6\n10! = 3628800",
   "0! = 1",
   "20! = 2432902008176640000\n1! = 1",
   "1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120",
   "7! = 5040\n7! = 5040\n7! = 5040\n7! = 5040",
   "13! = 6227020800\n0! = 1\n12! = 479001600"
  ]
 },
 {
  "n": "D10",
  "stage": "threads",
  "kind": "exam5",
  "title": "Stages in the right order",
  "q": "A build has n stages. Each stage runs in its own thread, named after the stage, and prints \"name started\", sleeps 10 ms and prints \"name finished\". A stage may begin only when the one before it has finished. At the end main prints \"Build complete\" and the number of stages.",
  "io": [
   "n, then n stage names",
   "two lines per stage, then \"Build complete: n\""
  ],
  "start": "import java.util.*;\n\n// write your Runnable here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "Implement Runnable and take the name from Thread.currentThread().getName(). Call join() right after start(), inside the loop.",
  "sol": "import java.util.*;\n\nclass Stage implements Runnable {\n  public void run() {\n    String name = Thread.currentThread().getName();\n    System.out.println(name + \" started\");\n    try {\n      Thread.sleep(10);\n    } catch (InterruptedException e) {\n      return;\n    }\n    System.out.println(name + \" finished\");\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    for (int i = 0; i < n; i++) {\n      Thread t = new Thread(new Stage(), sc.next());\n      t.start();\n      t.join();\n    }\n    System.out.println(\"Build complete: \" + n);\n  }\n}",
  "inputs": [
   "3\ncompile test deploy",
   "1\nonly",
   "2\nb a",
   "4\nw x y z",
   "3\ns1 s2 s3",
   "5\na b c d e"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ]
  ],
  "expected": [
   "compile started\ncompile finished\ntest started\ntest finished\ndeploy started\ndeploy finished\nBuild complete: 3",
   "only started\nonly finished\nBuild complete: 1",
   "b started\nb finished\na started\na finished\nBuild complete: 2",
   "w started\nw finished\nx started\nx finished\ny started\ny finished\nz started\nz finished\nBuild complete: 4",
   "s1 started\ns1 finished\ns2 started\ns2 finished\ns3 started\ns3 finished\nBuild complete: 3",
   "a started\na finished\nb started\nb finished\nc started\nc finished\nd started\nd finished\ne started\ne finished\nBuild complete: 5"
  ]
 },
 {
  "n": "D11",
  "stage": "threads",
  "kind": "exam10",
  "title": "Section results in parallel",
  "q": "A college has n sections. For each section one thread computes the total, the highest mark and the number of students who passed (40 or more). After all threads have finished, main prints the sections by total, highest first (equal totals by name), and then the name of the section with the highest single mark (the first such section in the printed list).",
  "io": [
   "n, then per section: name, number of students k, and k marks",
   "\"name total highest passed\" per section, then \"Topper in: name\""
  ],
  "start": "import java.util.*;\n\n// write your thread class here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "Write a class that extends Thread with the fields name, marks, total, highest and passed. Join all threads before you sort the list with a Comparator.",
  "sol": "import java.util.*;\n\nclass Section extends Thread {\n  String title;\n  int[] marks;\n  int total, highest, passed;\n\n  Section(String title, int[] marks) {\n    this.title = title;\n    this.marks = marks;\n  }\n\n  public void run() {\n    for (int m : marks) {\n      total += m;\n      if (m > highest) highest = m;\n      if (m >= 40) passed++;\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    List<Section> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) {\n      String title = sc.next();\n      int[] marks = new int[sc.nextInt()];\n      for (int j = 0; j < marks.length; j++) marks[j] = sc.nextInt();\n      list.add(new Section(title, marks));\n    }\n    for (Section s : list) s.start();\n    for (Section s : list) s.join();\n    Collections.sort(list, new Comparator<Section>() {\n      public int compare(Section a, Section b) {\n        if (a.total != b.total) return Integer.compare(b.total, a.total);\n        return a.title.compareTo(b.title);\n      }\n    });\n    Section top = list.get(0);\n    for (Section s : list) {\n      System.out.println(s.title + \" \" + s.total + \" \" + s.highest + \" \" + s.passed);\n      if (s.highest > top.highest) top = s;\n    }\n    System.out.println(\"Topper in: \" + top.title);\n  }\n}",
  "inputs": [
   "3\nG1 3 50 60 70\nG2 2 99 20\nG3 3 60 60 60",
   "1\nA 1 0",
   "2\nY 2 10 90\nX 2 50 50",
   "3\nc 2 40 39\nb 2 39 40\na 2 41 38",
   "2\np 4 100 100 100 100\nq 1 100",
   "4\na 1 10\nb 1 20\nc 1 30\nd 3 5 5 5"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ]
  ],
  "expected": [
   "G1 180 70 3\nG3 180 60 3\nG2 119 99 1\nTopper in: G2",
   "A 0 0 0\nTopper in: A",
   "X 100 50 2\nY 100 90 1\nTopper in: Y",
   "a 79 41 1\nb 79 40 1\nc 79 40 1\nTopper in: a",
   "p 400 100 4\nq 100 100 1\nTopper in: p",
   "c 30 30 0\nb 20 20 0\nd 15 5 0\na 10 10 0\nTopper in: c"
  ]
 },
 {
  "n": "E1",
  "stage": "life",
  "kind": "gap",
  "title": "Before and after: NEW and TERMINATED",
  "q": "Print the state of a thread before it is started and after it has finished, and whether it is alive.",
  "io": [
   "the name of the thread",
   "four lines"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Thread t = new Thread(new Runnable() {\n      public void run() {\n        System.out.println(Thread.currentThread().getName() + \" works\");\n      }\n    });\n    t.setName(new Scanner(System.in).next());\n\n    System.out.println(\"Before start: \" + t.____);\n    t.____;\n    t.____;\n    System.out.println(\"After join: \" + t.getState());\n    System.out.println(\"Alive: \" + t.____);\n  }\n}",
  "hint": "getState() twice, isAlive() at the end.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Thread t = new Thread(new Runnable() {\n      public void run() {\n        System.out.println(Thread.currentThread().getName() + \" works\");\n      }\n    });\n    t.setName(new Scanner(System.in).next());\n\n    System.out.println(\"Before start: \" + t.getState());\n    t.start();\n    t.join();\n    System.out.println(\"After join: \" + t.getState());\n    System.out.println(\"Alive: \" + t.isAlive());\n  }\n}",
  "inputs": [
   "worker",
   "T1",
   "abc"
  ],
  "learn": {
   "t": "getState() tells where a thread is in its life. Created but not started: NEW. run() has ended: TERMINATED. isAlive() is true only in between: started and not yet finished.",
   "c": "Thread t = new Thread(task);\nt.getState();   // NEW\nt.start();\nt.join();\nt.getState();   // TERMINATED\nt.isAlive();    // false"
  },
  "expected": [
   "Before start: NEW\nworker works\nAfter join: TERMINATED\nAlive: false",
   "Before start: NEW\nT1 works\nAfter join: TERMINATED\nAlive: false",
   "Before start: NEW\nabc works\nAfter join: TERMINATED\nAlive: false"
  ]
 },
 {
  "n": "E2",
  "stage": "life",
  "kind": "gap",
  "title": "TIMED_WAITING: asleep with an end time",
  "q": "Look at a thread while it sleeps.",
  "io": [
   "the name of the thread",
   "\"name is TIMED_WAITING\", then \"name is TERMINATED\""
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Thread t = new Thread(new Runnable() {\n      public void run() {\n        try {\n          Thread.____;\n        } catch (InterruptedException e) { }\n      }\n    }, new Scanner(System.in).next());\n\n    t.start();\n    Thread.____;\n    System.out.println(t.getName() + \" is \" + ____);\n    t.join();\n    System.out.println(t.getName() + \" is \" + t.getState());\n  }\n}",
  "hint": "The thread sleeps 400 ms, main only 100 ms, then looks at t.getState().",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Thread t = new Thread(new Runnable() {\n      public void run() {\n        try {\n          Thread.sleep(400);\n        } catch (InterruptedException e) { }\n      }\n    }, new Scanner(System.in).next());\n\n    t.start();\n    Thread.sleep(100);\n    System.out.println(t.getName() + \" is \" + t.getState());\n    t.join();\n    System.out.println(t.getName() + \" is \" + t.getState());\n  }\n}",
  "inputs": [
   "sleeper",
   "T1",
   "nap"
  ],
  "learn": {
   "t": "A thread in sleep(ms), join(ms) or wait(ms) is TIMED_WAITING: it goes on by itself when the time is over. To see this state, main must wait a moment so that the thread has really fallen asleep.",
   "c": "t.start();\nThread.sleep(100);   // give t time to fall asleep\nt.getState();        // TIMED_WAITING"
  },
  "expected": [
   "sleeper is TIMED_WAITING\nsleeper is TERMINATED",
   "T1 is TIMED_WAITING\nT1 is TERMINATED",
   "nap is TIMED_WAITING\nnap is TERMINATED"
  ]
 },
 {
  "n": "E3",
  "stage": "life",
  "kind": "gap",
  "title": "WAITING and BLOCKED",
  "q": "Thread a holds a lock and sleeps. Thread b wants the same lock. Thread c waits for a with join(). Print the states of all three.",
  "io": [
   "a title, which is printed first",
   "the title, then the three states"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  static final Object lock = new Object();\n\n  public static void main(String[] args) throws InterruptedException {\n    System.out.println(new Scanner(System.in).next());\n    Thread a = new Thread(new Runnable() {\n      public void run() {\n        synchronized (lock) {\n          try { Thread.sleep(500); } catch (InterruptedException e) { }\n        }\n      }\n    });\n    Thread b = new Thread(new Runnable() {\n      public void run() {\n        synchronized (____) { }\n      }\n    });\n    Thread c = new Thread(new Runnable() {\n      public void run() {\n        try { ____; } catch (InterruptedException e) { }\n      }\n    });\n    a.start();\n    Thread.sleep(100);\n    b.start();\n    c.start();\n    Thread.sleep(100);\n    System.out.println(\"a: \" + a.getState());\n    System.out.println(\"b: \" + b.getState());\n    System.out.println(\"c: \" + c.getState());\n  }\n}",
  "hint": "b needs the same lock as a: synchronized (lock). c calls a.join().",
  "sol": "import java.util.*;\n\npublic class Main {\n  static final Object lock = new Object();\n\n  public static void main(String[] args) throws InterruptedException {\n    System.out.println(new Scanner(System.in).next());\n    Thread a = new Thread(new Runnable() {\n      public void run() {\n        synchronized (lock) {\n          try { Thread.sleep(500); } catch (InterruptedException e) { }\n        }\n      }\n    });\n    Thread b = new Thread(new Runnable() {\n      public void run() {\n        synchronized (lock) { }\n      }\n    });\n    Thread c = new Thread(new Runnable() {\n      public void run() {\n        try { a.join(); } catch (InterruptedException e) { }\n      }\n    });\n    a.start();\n    Thread.sleep(100);\n    b.start();\n    c.start();\n    Thread.sleep(100);\n    System.out.println(\"a: \" + a.getState());\n    System.out.println(\"b: \" + b.getState());\n    System.out.println(\"c: \" + c.getState());\n  }\n}",
  "inputs": [
   "States",
   "Run2"
  ],
  "learn": {
   "t": "WAITING: waiting for another thread without an end time, with join() or wait(). BLOCKED: waiting to enter a synchronized block because another thread holds the lock. synchronized (lock) { } lets in one thread at a time.",
   "c": "synchronized (lock) {   // others that want this lock: BLOCKED\n  ...\n}\na.join();               // the caller is WAITING"
  },
  "expected": [
   "States\na: TIMED_WAITING\nb: BLOCKED\nc: WAITING",
   "Run2\na: TIMED_WAITING\nb: BLOCKED\nc: WAITING"
  ]
 },
 {
  "n": "E4",
  "stage": "life",
  "kind": "gap",
  "title": "Daemon: a helper that does not keep the program alive",
  "q": "Make the clock thread a daemon, so that the program ends although the clock would tick for ever.",
  "io": [
   "n, how many lines main prints",
   "\"Daemon: true\", then \"work 1\" to \"work n\""
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Thread clock = new Thread(new Runnable() {\n      public void run() {\n        while (true) {\n          try { Thread.sleep(10); } catch (InterruptedException e) { return; }\n        }\n      }\n    });\n    clock.____;\n    clock.start();\n    System.out.println(\"Daemon: \" + clock.____);\n    for (int i = 1; i <= n; i++) System.out.println(\"work \" + i);\n  }\n}",
  "hint": "setDaemon(true) before start(); isDaemon() to check.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Thread clock = new Thread(new Runnable() {\n      public void run() {\n        while (true) {\n          try { Thread.sleep(10); } catch (InterruptedException e) { return; }\n        }\n      }\n    });\n    clock.setDaemon(true);\n    clock.start();\n    System.out.println(\"Daemon: \" + clock.isDaemon());\n    for (int i = 1; i <= n; i++) System.out.println(\"work \" + i);\n  }\n}",
  "inputs": [
   "3",
   "1",
   "0",
   "5",
   "2",
   "4"
  ],
  "learn": {
   "t": "A program ends when all normal (user) threads have ended. Daemon threads do not count: they are cut off at that moment. setDaemon(true) must come before start(), otherwise IllegalThreadStateException.",
   "c": "t.setDaemon(true);   // before start\nt.start();\nt.isDaemon();        // true"
  },
  "expected": [
   "Daemon: true\nwork 1\nwork 2\nwork 3",
   "Daemon: true\nwork 1",
   "Daemon: true",
   "Daemon: true\nwork 1\nwork 2\nwork 3\nwork 4\nwork 5",
   "Daemon: true\nwork 1\nwork 2",
   "Daemon: true\nwork 1\nwork 2\nwork 3\nwork 4"
  ]
 },
 {
  "n": "E5",
  "stage": "life",
  "kind": "gap",
  "title": "Priorities",
  "q": "Give three threads the lowest, the normal and the highest priority, then set one to the value that was read.",
  "io": [
   "p, a number from 1 to 10",
   "the three standard priorities, then p"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    int p = new Scanner(System.in).nextInt();\n    Thread low = new Thread(), normal = new Thread(), high = new Thread();\n    low.setPriority(Thread.____);\n    high.setPriority(Thread.____);\n    System.out.println(low.getPriority() + \" \" + normal.getPriority() + \" \" + high.____);\n    low.____;\n    System.out.println(low.getPriority());\n  }\n}",
  "hint": "Thread.MIN_PRIORITY, Thread.MAX_PRIORITY, setPriority, getPriority.",
  "sol": "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    int p = new Scanner(System.in).nextInt();\n    Thread low = new Thread(), normal = new Thread(), high = new Thread();\n    low.setPriority(Thread.MIN_PRIORITY);\n    high.setPriority(Thread.MAX_PRIORITY);\n    System.out.println(low.getPriority() + \" \" + normal.getPriority() + \" \" + high.getPriority());\n    low.setPriority(p);\n    System.out.println(low.getPriority());\n  }\n}",
  "inputs": [
   "7",
   "1",
   "10",
   "5",
   "3",
   "9"
  ],
  "learn": {
   "t": "A priority from 1 to 10 is a hint to the scheduler, never a guarantee of the order. The constants are MIN_PRIORITY (1), NORM_PRIORITY (5) and MAX_PRIORITY (10). A new thread gets the priority of the thread that created it; for main that is 5. Other values throw IllegalArgumentException.",
   "c": "t.setPriority(Thread.MAX_PRIORITY);\nt.getPriority();   // 10"
  },
  "expected": [
   "1 5 10\n7",
   "1 5 10\n1",
   "1 5 10\n10",
   "1 5 10\n5",
   "1 5 10\n3",
   "1 5 10\n9"
  ]
 },
 {
  "n": "E6",
  "stage": "life",
  "kind": "fix",
  "title": "Fix the bug: started twice",
  "q": "The task should run n times, each time in a thread, one after the other. The program crashes with IllegalThreadStateException. Fix it.",
  "io": [
   "n",
   "\"run 1\" to \"run n\""
  ],
  "start": "import java.util.*;\n\nclass Task implements Runnable {\n  int runs = 0;\n\n  public void run() {\n    runs++;\n    System.out.println(\"run \" + runs);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Task task = new Task();\n    Thread t = new Thread(task);\n    for (int i = 0; i < n; i++) {\n      t.start();\n      t.join();\n    }\n  }\n}",
  "hint": "Move the line that creates the thread into the loop.",
  "sol": "import java.util.*;\n\nclass Task implements Runnable {\n  int runs = 0;\n\n  public void run() {\n    runs++;\n    System.out.println(\"run \" + runs);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Task task = new Task();\n    for (int i = 0; i < n; i++) {\n      Thread t = new Thread(task);\n      t.start();\n      t.join();\n    }\n  }\n}",
  "inputs": [
   "3",
   "1",
   "0",
   "5",
   "2",
   "4"
  ],
  "learn": {
   "t": "A thread can be started only once, even when it has finished. To do the same work again, create a new Thread object. The Runnable can be used again.",
   "c": "Thread t = new Thread(task);\nt.start();\nt.join();\nt.start();   // IllegalThreadStateException"
  },
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ]
  ],
  "expected": [
   "run 1\nrun 2\nrun 3",
   "run 1",
   "",
   "run 1\nrun 2\nrun 3\nrun 4\nrun 5",
   "run 1\nrun 2",
   "run 1\nrun 2\nrun 3\nrun 4"
  ]
 },
 {
  "n": "E7",
  "stage": "life",
  "kind": "method",
  "title": "Write a method: describe a thread",
  "q": "Complete describe(t). It returns the text \"name, priority p, daemon or user, state\" for a thread.",
  "io": [
   "n, then n lines \"name priority daemon\" (daemon is true or false)",
   "one description per thread, for example \"T1, priority 7, user, NEW\""
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  static String describe(Thread t) {\n    // write your code here\n    return \"\";\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    for (int i = 0; i < n; i++) {\n      Thread t = new Thread(sc.next());\n      t.setPriority(sc.nextInt());\n      t.setDaemon(sc.nextBoolean());\n      System.out.println(describe(t));\n    }\n  }\n}",
  "hint": "getName(), getPriority(), isDaemon(), getState(). Use isDaemon() ? \"daemon\" : \"user\".",
  "sol": "import java.util.*;\n\npublic class Main {\n  static String describe(Thread t) {\n    return t.getName() + \", priority \" + t.getPriority() + \", \"\n        + (t.isDaemon() ? \"daemon\" : \"user\") + \", \" + t.getState();\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    for (int i = 0; i < n; i++) {\n      Thread t = new Thread(sc.next());\n      t.setPriority(sc.nextInt());\n      t.setDaemon(sc.nextBoolean());\n      System.out.println(describe(t));\n    }\n  }\n}",
  "inputs": [
   "2\nT1 7 false\nT2 1 true",
   "1\nx 5 false",
   "3\na 10 true\nb 10 false\nc 1 false",
   "1\nlog 2 true",
   "2\np 3 true\nq 4 true",
   "4\nw 1 false\nx 2 true\ny 3 false\nz 4 true"
  ],
  "expected": [
   "T1, priority 7, user, NEW\nT2, priority 1, daemon, NEW",
   "x, priority 5, user, NEW",
   "a, priority 10, daemon, NEW\nb, priority 10, user, NEW\nc, priority 1, user, NEW",
   "log, priority 2, daemon, NEW",
   "p, priority 3, daemon, NEW\nq, priority 4, daemon, NEW",
   "w, priority 1, user, NEW\nx, priority 2, daemon, NEW\ny, priority 3, user, NEW\nz, priority 4, daemon, NEW"
  ]
 },
 {
  "n": "E8",
  "stage": "life",
  "kind": "exam5",
  "title": "Trace the life of a thread",
  "q": "For each name, create a thread that sleeps 120 ms. Print its state before start(), again 40 ms after start(), and after join(). Handle the threads one after the other.",
  "io": [
   "n, then n names",
   "\"name: NEW -> TIMED_WAITING -> TERMINATED\" per thread, made from the real states"
  ],
  "start": "import java.util.*;\n\n// write your Runnable here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "Save each state in a Thread.State variable (or a String) at the right moment and print the line at the end.",
  "sol": "import java.util.*;\n\nclass Nap implements Runnable {\n  public void run() {\n    try {\n      Thread.sleep(120);\n    } catch (InterruptedException e) {\n      return;\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    for (int i = 0; i < n; i++) {\n      Thread t = new Thread(new Nap(), sc.next());\n      Thread.State s1 = t.getState();\n      t.start();\n      Thread.sleep(40);\n      Thread.State s2 = t.getState();\n      t.join();\n      System.out.println(t.getName() + \": \" + s1 + \" -> \" + s2 + \" -> \" + t.getState());\n    }\n  }\n}",
  "inputs": [
   "2\nT1 T2",
   "1\nworker",
   "3\na b c"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ],
   [
    "getState\\s*\\(",
    "Read the real state with getState()."
   ]
  ],
  "expected": [
   "T1: NEW -> TIMED_WAITING -> TERMINATED\nT2: NEW -> TIMED_WAITING -> TERMINATED",
   "worker: NEW -> TIMED_WAITING -> TERMINATED",
   "a: NEW -> TIMED_WAITING -> TERMINATED\nb: NEW -> TIMED_WAITING -> TERMINATED\nc: NEW -> TIMED_WAITING -> TERMINATED"
  ]
 },
 {
  "n": "E9",
  "stage": "life",
  "kind": "exam5",
  "title": "Workers with a supervisor",
  "q": "Create n worker threads with the given names and priorities, and one daemon thread named \"supervisor\" that loops for ever with short sleeps. Start the supervisor, then the workers. Each worker computes the sum 1 to k. When all workers have finished, print \"name priority sum\" for each, highest priority first (equal priorities in the order of input), then \"supervisor alive: \" and whether it is alive, and \"daemon: \" and whether it is a daemon.",
  "io": [
   "n, then n lines \"name priority k\"",
   "the lines described above"
  ],
  "start": "import java.util.*;\n\n// write your thread class here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "setDaemon(true) before start(). Collections.sort keeps equal items in their order, so a Comparator on the priority is enough.",
  "sol": "import java.util.*;\n\nclass Worker extends Thread {\n  int k;\n  long sum;\n\n  Worker(String name, int priority, int k) {\n    super(name);\n    setPriority(priority);\n    this.k = k;\n  }\n\n  public void run() {\n    for (int i = 1; i <= k; i++) sum += i;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Thread supervisor = new Thread(new Runnable() {\n      public void run() {\n        while (true) {\n          try { Thread.sleep(20); } catch (InterruptedException e) { return; }\n        }\n      }\n    }, \"supervisor\");\n    supervisor.setDaemon(true);\n    supervisor.start();\n\n    List<Worker> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(new Worker(sc.next(), sc.nextInt(), sc.nextInt()));\n    for (Worker w : list) w.start();\n    for (Worker w : list) w.join();\n    Collections.sort(list, new Comparator<Worker>() {\n      public int compare(Worker a, Worker b) {\n        return Integer.compare(b.getPriority(), a.getPriority());\n      }\n    });\n    for (Worker w : list) System.out.println(w.getName() + \" \" + w.getPriority() + \" \" + w.sum);\n    System.out.println(\"supervisor alive: \" + supervisor.isAlive());\n    System.out.println(\"daemon: \" + supervisor.isDaemon());\n  }\n}",
  "inputs": [
   "3\nA 2 10\nB 9 100\nC 5 4",
   "1\nx 5 0",
   "3\nc 5 1\nb 5 2\na 5 3",
   "2\np 1 1000\nq 10 100000",
   "4\na 3 5\nb 4 5\nc 3 6\nd 4 6",
   "2\nm 7 1\nn 8 2"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ],
   [
    "setDaemon\\s*\\(\\s*true",
    "The supervisor must be a daemon: setDaemon(true)."
   ]
  ],
  "expected": [
   "B 9 5050\nC 5 10\nA 2 55\nsupervisor alive: true\ndaemon: true",
   "x 5 0\nsupervisor alive: true\ndaemon: true",
   "c 5 1\nb 5 3\na 5 6\nsupervisor alive: true\ndaemon: true",
   "q 10 5000050000\np 1 500500\nsupervisor alive: true\ndaemon: true",
   "b 4 15\nd 4 21\na 3 15\nc 3 21\nsupervisor alive: true\ndaemon: true",
   "n 8 3\nm 7 1\nsupervisor alive: true\ndaemon: true"
  ]
 },
 {
  "n": "F1",
  "stage": "sync",
  "kind": "gap",
  "title": "A counter that loses nothing",
  "q": "Two threads add to the same counter, n times each. Protect the method so that the result is always 2n.",
  "io": [
   "n",
   "the final count"
  ],
  "start": "import java.util.*;\n\nclass Counter {\n  int count = 0;\n\n  ____ void add() {\n    count++;\n  }\n}\n\nclass Adder extends Thread {\n  Counter c;\n  int n;\n\n  Adder(Counter c, int n) {\n    this.c = c;\n    this.n = n;\n  }\n\n  public void run() {\n    for (int i = 0; i < n; i++) c.____;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Counter c = new Counter();\n    Adder a = new Adder(c, n), b = new Adder(c, n);\n    a.start();\n    b.start();\n    a.join();\n    b.join();\n    System.out.println(c.count);\n  }\n}",
  "hint": "The missing word stands before void.",
  "sol": "import java.util.*;\n\nclass Counter {\n  int count = 0;\n\n  synchronized void add() {\n    count++;\n  }\n}\n\nclass Adder extends Thread {\n  Counter c;\n  int n;\n\n  Adder(Counter c, int n) {\n    this.c = c;\n    this.n = n;\n  }\n\n  public void run() {\n    for (int i = 0; i < n; i++) c.add();\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Counter c = new Counter();\n    Adder a = new Adder(c, n), b = new Adder(c, n);\n    a.start();\n    b.start();\n    a.join();\n    b.join();\n    System.out.println(c.count);\n  }\n}",
  "inputs": [
   "100000",
   "1",
   "0",
   "200000",
   "54321",
   "150000"
  ],
  "learn": {
   "t": "count++ is really three steps: read, add, write. If two threads do it at the same moment, one addition is lost. This is a race condition. A synchronized method lets only one thread in at a time, using the lock of the object.",
   "c": "synchronized void add() {   // one thread at a time\n  count++;\n}"
  },
  "need": [
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "200000",
   "2",
   "0",
   "400000",
   "108642",
   "300000"
  ]
 },
 {
  "n": "F2",
  "stage": "sync",
  "kind": "gap",
  "title": "A synchronized block",
  "q": "Each deposit first does slow work that is not shared, then changes the balance. Lock only the part that changes the balance.",
  "io": [
   "n, the number of threads, then the amount each one deposits",
   "the balance"
  ],
  "start": "import java.util.*;\n\nclass Account {\n  int balance = 0;\n\n  void deposit(int amount) {\n    try { Thread.sleep(5); } catch (InterruptedException e) { }\n    ____ {\n      balance += ____;\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), amount = sc.nextInt();\n    Account acc = new Account();\n    Thread[] t = new Thread[n];\n    for (int i = 0; i < n; i++) {\n      t[i] = new Thread(new Runnable() {\n        public void run() {\n          for (int k = 0; k < 10; k++) acc.deposit(amount);\n        }\n      });\n      t[i].start();\n    }\n    for (Thread x : t) x.join();\n    System.out.println(acc.balance);\n  }\n}",
  "hint": "synchronized (this) around the line that changes balance.",
  "sol": "import java.util.*;\n\nclass Account {\n  int balance = 0;\n\n  void deposit(int amount) {\n    try { Thread.sleep(5); } catch (InterruptedException e) { }\n    synchronized (this) {\n      balance += amount;\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), amount = sc.nextInt();\n    Account acc = new Account();\n    Thread[] t = new Thread[n];\n    for (int i = 0; i < n; i++) {\n      t[i] = new Thread(new Runnable() {\n        public void run() {\n          for (int k = 0; k < 10; k++) acc.deposit(amount);\n        }\n      });\n      t[i].start();\n    }\n    for (Thread x : t) x.join();\n    System.out.println(acc.balance);\n  }\n}",
  "inputs": [
   "4 100",
   "1 5",
   "10 1",
   "2 250",
   "6 10",
   "8 3"
  ],
  "learn": {
   "t": "The critical section is the code that uses shared data. A synchronized block locks only these lines, so the rest can run at the same time. In the brackets you say whose lock is used; this means the lock of the current object.",
   "c": "void work() {\n  // not shared: no lock needed\n  synchronized (this) {\n    total += x;      // critical section\n  }\n}"
  },
  "need": [
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "4000",
   "50",
   "100",
   "5000",
   "600",
   "240"
  ]
 },
 {
  "n": "F3",
  "stage": "sync",
  "kind": "gap",
  "title": "Two locks for two independent things",
  "q": "Likes and views have nothing to do with each other. Give each its own lock, so that counting views never has to wait for likes.",
  "io": [
   "n",
   "likes and views"
  ],
  "start": "import java.util.*;\n\nclass Post {\n  int likes, views;\n  private final Object likeLock = new Object();\n  private final Object viewLock = ____;\n\n  void like() {\n    synchronized (likeLock) { likes++; }\n  }\n\n  void view() {\n    ____ { views++; }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Post p = new Post();\n    Runnable visitor = new Runnable() {\n      public void run() {\n        for (int i = 0; i < n; i++) {\n          p.view();\n          if (i % 2 == 0) p.like();\n        }\n      }\n    };\n    Thread a = new Thread(visitor), b = new Thread(visitor);\n    a.start();\n    b.start();\n    a.join();\n    b.join();\n    System.out.println(\"likes \" + p.likes);\n    System.out.println(\"views \" + p.views);\n  }\n}",
  "hint": "new Object() as the second lock; synchronized (viewLock) for the views.",
  "sol": "import java.util.*;\n\nclass Post {\n  int likes, views;\n  private final Object likeLock = new Object();\n  private final Object viewLock = new Object();\n\n  void like() {\n    synchronized (likeLock) { likes++; }\n  }\n\n  void view() {\n    synchronized (viewLock) { views++; }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Post p = new Post();\n    Runnable visitor = new Runnable() {\n      public void run() {\n        for (int i = 0; i < n; i++) {\n          p.view();\n          if (i % 2 == 0) p.like();\n        }\n      }\n    };\n    Thread a = new Thread(visitor), b = new Thread(visitor);\n    a.start();\n    b.start();\n    a.join();\n    b.join();\n    System.out.println(\"likes \" + p.likes);\n    System.out.println(\"views \" + p.views);\n  }\n}",
  "inputs": [
   "100000",
   "1",
   "0",
   "50001",
   "200000",
   "7"
  ],
  "learn": {
   "t": "Any object can be a lock. Two blocks exclude each other only if they use the same lock object. Separate locks for independent data let more threads work at once.",
   "c": "private final Object lockA = new Object();\nprivate final Object lockB = new Object();\n\nsynchronized (lockA) { a++; }\nsynchronized (lockB) { b++; }"
  },
  "need": [
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "likes 100000\nviews 200000",
   "likes 2\nviews 2",
   "likes 0\nviews 0",
   "likes 50002\nviews 100002",
   "likes 200000\nviews 400000",
   "likes 8\nviews 14"
  ]
 },
 {
  "n": "F4",
  "stage": "sync",
  "kind": "fix",
  "title": "Fix the bug: a lock that locks nothing",
  "q": "The total comes out wrong although there is a synchronized block. Find out why and fix it.",
  "io": [
   "n",
   "the total, which should be 3n"
  ],
  "start": "import java.util.*;\n\npublic class Main {\n  static int total = 0;\n\n  static void add() {\n    synchronized (new Object()) {\n      total++;\n    }\n  }\n\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Thread[] t = new Thread[3];\n    for (int i = 0; i < 3; i++) {\n      t[i] = new Thread(new Runnable() {\n        public void run() {\n          for (int k = 0; k < n; k++) add();\n        }\n      });\n      t[i].start();\n    }\n    for (Thread x : t) x.join();\n    System.out.println(total);\n  }\n}",
  "hint": "Lock something all three threads share, for example Main.class.",
  "sol": "import java.util.*;\n\npublic class Main {\n  static int total = 0;\n\n  static void add() {\n    synchronized (Main.class) {\n      total++;\n    }\n  }\n\n  public static void main(String[] args) throws InterruptedException {\n    int n = new Scanner(System.in).nextInt();\n    Thread[] t = new Thread[3];\n    for (int i = 0; i < 3; i++) {\n      t[i] = new Thread(new Runnable() {\n        public void run() {\n          for (int k = 0; k < n; k++) add();\n        }\n      });\n      t[i].start();\n    }\n    for (Thread x : t) x.join();\n    System.out.println(total);\n  }\n}",
  "inputs": [
   "100000",
   "1",
   "0",
   "200000",
   "99999",
   "150000"
  ],
  "learn": {
   "t": "Threads exclude each other only when they lock the same object. new Object() inside the method makes a new lock every time, so nobody ever waits. The lock must be one shared object; for static data it is usually the class itself.",
   "c": "synchronized (Main.class) { ... }          // one lock for the class\n\nstatic final Object lock = new Object();   // or one shared object"
  },
  "need": [
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "300000",
   "3",
   "0",
   "600000",
   "299997",
   "450000"
  ]
 },
 {
  "n": "F5",
  "stage": "sync",
  "kind": "fix",
  "title": "Fix the bug: check and act must stay together",
  "q": "Ten people each want to take the same amount from one account. The balance must never go below 0, but it does. Fix withdraw.",
  "io": [
   "the balance, then the amount each person wants",
   "\"paid: k\" and \"left: b\""
  ],
  "start": "import java.util.*;\n\nclass Account {\n  int balance;\n\n  Account(int balance) {\n    this.balance = balance;\n  }\n\n  boolean withdraw(int amount) {\n    if (balance < amount) return false;\n    pause();\n    synchronized (this) {\n      balance -= amount;\n    }\n    return true;\n  }\n\n  void pause() {   // makes the bug easy to see\n    try { Thread.sleep(3); } catch (InterruptedException e) { }\n  }\n}\n\nclass Person extends Thread {\n  Account acc;\n  int amount;\n  boolean paid;\n\n  Person(Account acc, int amount) {\n    this.acc = acc;\n    this.amount = amount;\n  }\n\n  public void run() {\n    paid = acc.withdraw(amount);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    Account acc = new Account(sc.nextInt());\n    int amount = sc.nextInt(), paid = 0;\n    Person[] p = new Person[10];\n    for (int i = 0; i < 10; i++) p[i] = new Person(acc, amount);\n    for (Person x : p) x.start();\n    for (Person x : p) x.join();\n    for (Person x : p) if (x.paid) paid++;\n    System.out.println(\"paid: \" + paid);\n    System.out.println(\"left: \" + acc.balance);\n  }\n}",
  "hint": "Make the whole method synchronized, not only the last lines.",
  "sol": "import java.util.*;\n\nclass Account {\n  int balance;\n\n  Account(int balance) {\n    this.balance = balance;\n  }\n\n  synchronized boolean withdraw(int amount) {\n    if (balance < amount) return false;\n    pause();\n    balance -= amount;\n    return true;\n  }\n\n  void pause() {   // makes the bug easy to see\n    try { Thread.sleep(3); } catch (InterruptedException e) { }\n  }\n}\n\nclass Person extends Thread {\n  Account acc;\n  int amount;\n  boolean paid;\n\n  Person(Account acc, int amount) {\n    this.acc = acc;\n    this.amount = amount;\n  }\n\n  public void run() {\n    paid = acc.withdraw(amount);\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    Account acc = new Account(sc.nextInt());\n    int amount = sc.nextInt(), paid = 0;\n    Person[] p = new Person[10];\n    for (int i = 0; i < 10; i++) p[i] = new Person(acc, amount);\n    for (Person x : p) x.start();\n    for (Person x : p) x.join();\n    for (Person x : p) if (x.paid) paid++;\n    System.out.println(\"paid: \" + paid);\n    System.out.println(\"left: \" + acc.balance);\n  }\n}",
  "inputs": [
   "500 100",
   "1000 100",
   "50 100",
   "350 100",
   "99 10",
   "7 2"
  ],
  "learn": {
   "t": "If you check a condition and then act on it, both must be inside the same lock. Otherwise another thread can change the data between the check and the action.",
   "c": "synchronized boolean take(int x) {\n  if (balance < x) return false;   // check\n  balance -= x;                    // act\n  return true;\n}"
  },
  "need": [
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "paid: 5\nleft: 0",
   "paid: 10\nleft: 0",
   "paid: 0\nleft: 50",
   "paid: 3\nleft: 50",
   "paid: 9\nleft: 9",
   "paid: 3\nleft: 1"
  ]
 },
 {
  "n": "F6",
  "stage": "sync",
  "kind": "gap",
  "title": "volatile: see the change",
  "q": "Main sets a flag to stop the worker. Make sure that the worker sees the change.",
  "io": [
   "a word",
   "\"word stopped\""
  ],
  "start": "import java.util.*;\n\nclass Worker extends Thread {\n  ____ boolean running = true;\n\n  public void run() {\n    long work = 0;\n    while (____) work++;\n    System.out.println(getName() + \" stopped\");\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Worker w = new Worker();\n    w.setName(new Scanner(System.in).next());\n    w.start();\n    Thread.sleep(50);\n    w.running = ____;\n    w.join();\n  }\n}",
  "hint": "The missing word stands before boolean.",
  "sol": "import java.util.*;\n\nclass Worker extends Thread {\n  volatile boolean running = true;\n\n  public void run() {\n    long work = 0;\n    while (running) work++;\n    System.out.println(getName() + \" stopped\");\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Worker w = new Worker();\n    w.setName(new Scanner(System.in).next());\n    w.start();\n    Thread.sleep(50);\n    w.running = false;\n    w.join();\n  }\n}",
  "inputs": [
   "worker",
   "T1",
   "loop"
  ],
  "learn": {
   "t": "A thread may keep its own copy of a field and never see that another thread changed it. volatile makes every read and write go to the shared memory, so changes are visible. It does not make count++ safe: that still needs a lock.",
   "c": "volatile boolean running = true;   // changes are visible at once\n\nvolatile int count;\ncount++;                          // still a race condition"
  },
  "need": [
   [
    "\\bvolatile\\b",
    "Declare the flag volatile."
   ]
  ],
  "expected": [
   "worker stopped",
   "T1 stopped",
   "loop stopped"
  ]
 },
 {
  "n": "F7",
  "stage": "sync",
  "kind": "method",
  "title": "Write the class: a safe bank account",
  "q": "Write the class BankAccount with the methods deposit(amount), withdraw(amount), which returns false and changes nothing if there is not enough money, and getBalance(). It must be safe for many threads. Main is complete.",
  "io": [
   "the first balance, n and the amount",
   "the balance after n threads each deposited 100 times and withdrew 99 times, then one withdrawal that is too large"
  ],
  "start": "import java.util.*;\n\n// write the class BankAccount here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    BankAccount acc = new BankAccount(sc.nextInt());\n    int n = sc.nextInt(), amount = sc.nextInt();\n    Thread[] t = new Thread[n];\n    for (int i = 0; i < n; i++) {\n      t[i] = new Thread(new Runnable() {\n        public void run() {\n          acc.deposit(amount);\n          for (int k = 0; k < 99; k++) {\n            acc.deposit(amount);\n            acc.withdraw(amount);\n          }\n        }\n      });\n      t[i].start();\n    }\n    for (Thread x : t) x.join();\n    System.out.println(acc.getBalance());\n    System.out.println(acc.withdraw(acc.getBalance() + 1));\n    System.out.println(acc.getBalance());\n  }\n}",
  "hint": "All three methods are synchronized. withdraw checks first.",
  "sol": "import java.util.*;\n\nclass BankAccount {\n  private int balance;\n\n  BankAccount(int balance) {\n    this.balance = balance;\n  }\n\n  synchronized void deposit(int amount) {\n    balance += amount;\n  }\n\n  synchronized boolean withdraw(int amount) {\n    if (amount > balance) return false;\n    balance -= amount;\n    return true;\n  }\n\n  synchronized int getBalance() {\n    return balance;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    BankAccount acc = new BankAccount(sc.nextInt());\n    int n = sc.nextInt(), amount = sc.nextInt();\n    Thread[] t = new Thread[n];\n    for (int i = 0; i < n; i++) {\n      t[i] = new Thread(new Runnable() {\n        public void run() {\n          acc.deposit(amount);\n          for (int k = 0; k < 99; k++) {\n            acc.deposit(amount);\n            acc.withdraw(amount);\n          }\n        }\n      });\n      t[i].start();\n    }\n    for (Thread x : t) x.join();\n    System.out.println(acc.getBalance());\n    System.out.println(acc.withdraw(acc.getBalance() + 1));\n    System.out.println(acc.getBalance());\n  }\n}",
  "inputs": [
   "1000 5 10",
   "0 1 1",
   "50 10 7",
   "1 2 100",
   "0 8 25",
   "300 3 0"
  ],
  "need": [
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "1050\nfalse\n1050",
   "1\nfalse\n1",
   "120\nfalse\n120",
   "201\nfalse\n201",
   "200\nfalse\n200",
   "300\nfalse\n300"
  ]
 },
 {
  "n": "F8",
  "stage": "sync",
  "kind": "exam5",
  "title": "One counter, many threads",
  "q": "Start n threads. Each one adds 1 to a shared counter m times. Print the expected and the actual result and \"Correct\" or \"Wrong\".",
  "io": [
   "n and m",
   "\"Expected: x\", \"Actual: y\", then Correct or Wrong"
  ],
  "start": "import java.util.*;\n\n// write your classes here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "A Counter class with a synchronized add(). Keep the threads in an array and join them all before printing.",
  "sol": "import java.util.*;\n\nclass Counter {\n  private int count = 0;\n\n  synchronized void add() {\n    count++;\n  }\n\n  int get() {\n    return count;\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), m = sc.nextInt();\n    Counter c = new Counter();\n    Thread[] t = new Thread[n];\n    for (int i = 0; i < n; i++) {\n      t[i] = new Thread(new Runnable() {\n        public void run() {\n          for (int k = 0; k < m; k++) c.add();\n        }\n      });\n      t[i].start();\n    }\n    for (Thread x : t) x.join();\n    System.out.println(\"Expected: \" + n * m);\n    System.out.println(\"Actual: \" + c.get());\n    System.out.println(c.get() == n * m ? \"Correct\" : \"Wrong\");\n  }\n}",
  "inputs": [
   "4 50000",
   "1 1",
   "10 10000",
   "3 0",
   "2 200000",
   "20 5000"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ],
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "Expected: 200000\nActual: 200000\nCorrect",
   "Expected: 1\nActual: 1\nCorrect",
   "Expected: 100000\nActual: 100000\nCorrect",
   "Expected: 0\nActual: 0\nCorrect",
   "Expected: 400000\nActual: 400000\nCorrect",
   "Expected: 100000\nActual: 100000\nCorrect"
  ]
 },
 {
  "n": "F9",
  "stage": "sync",
  "kind": "exam5",
  "title": "Ticket counter",
  "q": "A show has s seats. n customers, each a thread, all want k seats at the same time. A booking succeeds only if k seats are still free. Print how many bookings succeeded, how many failed and how many seats are left.",
  "io": [
   "s, n and k",
   "\"Booked: a\", \"Failed: b\", \"Left: c\""
  ],
  "start": "import java.util.*;\n\n// write your classes here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "A class with the seats and the two counters, and one synchronized method book(k) that checks and then changes them.",
  "sol": "import java.util.*;\n\nclass Show {\n  int seats, booked, failed;\n\n  Show(int seats) {\n    this.seats = seats;\n  }\n\n  synchronized void book(int k) {\n    if (seats >= k) {\n      seats -= k;\n      booked++;\n    } else {\n      failed++;\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    Show show = new Show(sc.nextInt());\n    int n = sc.nextInt(), k = sc.nextInt();\n    Thread[] t = new Thread[n];\n    for (int i = 0; i < n; i++) {\n      t[i] = new Thread(new Runnable() {\n        public void run() {\n          show.book(k);\n        }\n      });\n      t[i].start();\n    }\n    for (Thread x : t) x.join();\n    System.out.println(\"Booked: \" + show.booked);\n    System.out.println(\"Failed: \" + show.failed);\n    System.out.println(\"Left: \" + show.seats);\n  }\n}",
  "inputs": [
   "10 6 2",
   "5 3 2",
   "0 2 1",
   "100 30 3",
   "100 40 3",
   "7 1 7"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ],
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "Booked: 5\nFailed: 1\nLeft: 0",
   "Booked: 2\nFailed: 1\nLeft: 1",
   "Booked: 0\nFailed: 2\nLeft: 0",
   "Booked: 30\nFailed: 0\nLeft: 10",
   "Booked: 33\nFailed: 7\nLeft: 1",
   "Booked: 1\nFailed: 0\nLeft: 0"
  ]
 },
 {
  "n": "F10",
  "stage": "sync",
  "kind": "exam10",
  "title": "Bank with several tellers",
  "q": "A bank has accounts that all start at 0. n tellers work at the same time, each in its own thread, and each has a list of transactions \"account amount\"; a negative amount is a withdrawal, and an account may go below 0. After all tellers have finished, print every account in alphabetical order with its balance, then the number of transactions and the sum of all balances.",
  "io": [
   "n, then per teller: k, followed by k pairs \"account amount\"",
   "\"account balance\" per account, then \"Transactions: x\" and \"Total: y\""
  ],
  "start": "import java.util.*;\n\n// write your classes here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "A Bank class with a TreeMap<String, Integer> and a transaction counter, and one synchronized method apply(account, amount). Read all input in main before starting the threads.",
  "sol": "import java.util.*;\n\nclass Bank {\n  Map<String, Integer> balance = new TreeMap<>();\n  int transactions = 0;\n\n  synchronized void apply(String account, int amount) {\n    balance.put(account, balance.getOrDefault(account, 0) + amount);\n    transactions++;\n  }\n}\n\nclass Teller extends Thread {\n  Bank bank;\n  List<String> accounts = new ArrayList<>();\n  List<Integer> amounts = new ArrayList<>();\n\n  Teller(Bank bank) {\n    this.bank = bank;\n  }\n\n  public void run() {\n    for (int i = 0; i < accounts.size(); i++) bank.apply(accounts.get(i), amounts.get(i));\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Bank bank = new Bank();\n    List<Teller> tellers = new ArrayList<>();\n    for (int i = 0; i < n; i++) {\n      Teller t = new Teller(bank);\n      int k = sc.nextInt();\n      while (k-- > 0) {\n        t.accounts.add(sc.next());\n        t.amounts.add(sc.nextInt());\n      }\n      tellers.add(t);\n    }\n    for (Teller t : tellers) t.start();\n    for (Teller t : tellers) t.join();\n    int total = 0;\n    for (Map.Entry<String, Integer> e : bank.balance.entrySet()) {\n      System.out.println(e.getKey() + \" \" + e.getValue());\n      total += e.getValue();\n    }\n    System.out.println(\"Transactions: \" + bank.transactions);\n    System.out.println(\"Total: \" + total);\n  }\n}",
  "inputs": [
   "2\n3 A 100 B 50 A -30\n2 B 25 C 10",
   "1\n1 X -5",
   "3\n1 c 1\n1 b 1\n1 a 1",
   "2\n0\n2 m 10 m -10",
   "4\n2 a 5 b 5\n2 a 5 b 5\n2 a 5 b 5\n2 a 5 b 5",
   "3\n2 z 100 y 200\n2 y -200 z -100\n1 x 7"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ],
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "A 70\nB 75\nC 10\nTransactions: 5\nTotal: 155",
   "X -5\nTransactions: 1\nTotal: -5",
   "a 1\nb 1\nc 1\nTransactions: 3\nTotal: 3",
   "m 0\nTransactions: 2\nTotal: 0",
   "a 20\nb 20\nTransactions: 8\nTotal: 40",
   "x 7\ny 0\nz 0\nTransactions: 5\nTotal: 7"
  ]
 },
 {
  "n": "F11",
  "stage": "sync",
  "kind": "exam10",
  "title": "Workers and a shared order queue",
  "q": "Orders wait in one shared queue. n worker threads take orders from it until it is empty; each order must be handled exactly once. Handling an order means adding quantity times price to the revenue of the product. When all workers have finished, print the products by revenue, highest first (equal revenue by name), then \"Orders handled: m\" and \"Revenue: r\".",
  "io": [
   "n (workers) and m (orders), then m lines \"product quantity price\"",
   "the report described above"
  ],
  "start": "import java.util.*;\n\n// write your classes here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "Shared object: a Queue of orders, a Map for the revenue and a counter. The synchronized method next() returns queue.poll(). Each worker loops until next() gives null.",
  "sol": "import java.util.*;\n\nclass Order {\n  String product;\n  int money;\n\n  Order(String product, int money) {\n    this.product = product;\n    this.money = money;\n  }\n}\n\nclass Desk {\n  Queue<Order> orders = new LinkedList<>();\n  Map<String, Integer> revenue = new TreeMap<>();\n  int handled = 0;\n\n  synchronized Order next() {\n    return orders.poll();\n  }\n\n  synchronized void handle(Order o) {\n    revenue.put(o.product, revenue.getOrDefault(o.product, 0) + o.money);\n    handled++;\n  }\n}\n\nclass Worker extends Thread {\n  Desk desk;\n\n  Worker(Desk desk) {\n    this.desk = desk;\n  }\n\n  public void run() {\n    Order o = desk.next();\n    while (o != null) {\n      desk.handle(o);\n      o = desk.next();\n    }\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), m = sc.nextInt();\n    Desk desk = new Desk();\n    for (int i = 0; i < m; i++) desk.orders.offer(new Order(sc.next(), sc.nextInt() * sc.nextInt()));\n    Worker[] w = new Worker[n];\n    for (int i = 0; i < n; i++) {\n      w[i] = new Worker(desk);\n      w[i].start();\n    }\n    for (Worker x : w) x.join();\n\n    List<Map.Entry<String, Integer>> list = new ArrayList<>(desk.revenue.entrySet());\n    Collections.sort(list, new Comparator<Map.Entry<String, Integer>>() {\n      public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {\n        int c = Integer.compare(b.getValue(), a.getValue());\n        return c != 0 ? c : a.getKey().compareTo(b.getKey());\n      }\n    });\n    int total = 0;\n    for (Map.Entry<String, Integer> e : list) {\n      System.out.println(e.getKey() + \" \" + e.getValue());\n      total += e.getValue();\n    }\n    System.out.println(\"Orders handled: \" + desk.handled);\n    System.out.println(\"Revenue: \" + total);\n  }\n}",
  "inputs": [
   "2 4\npen 10 5\nbag 1 900\npen 2 5\ncup 6 10",
   "3 1\na 1 1",
   "1 3\nc 1 5\nb 1 5\na 1 5",
   "4 0",
   "5 6\nx 1 1\ny 2 2\nx 3 3\ny 4 4\nz 5 5\nx 6 6",
   "2 5\nm 10 10\nn 20 5\no 100 1\nm 1 1\nn 0 9"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ],
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "bag 900\ncup 60\npen 60\nOrders handled: 4\nRevenue: 1020",
   "a 1\nOrders handled: 1\nRevenue: 1",
   "a 5\nb 5\nc 5\nOrders handled: 3\nRevenue: 15",
   "Orders handled: 0\nRevenue: 0",
   "x 46\nz 25\ny 20\nOrders handled: 6\nRevenue: 91",
   "m 101\nn 100\no 100\nOrders handled: 5\nRevenue: 301"
  ]
 },
 {
  "n": "F12",
  "stage": "sync",
  "kind": "exam10",
  "title": "Count words in parallel",
  "q": "Each of n lines of text is counted by its own thread. All threads add to one shared map. A word is counted without regard to capital letters. Print the words by count, highest first (equal counts in alphabetical order), then \"Different words: d\" and \"Longest: w\" (the longest word; if there are several, the first in the alphabet).",
  "io": [
   "n, then n lines of text (words separated by one space)",
   "the report described above"
  ],
  "start": "import java.util.*;\n\n// write your classes here\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    // write your code here\n  }\n}",
  "hint": "Read n with Integer.parseInt(sc.nextLine()). Split a line with split(\" \") and use toLowerCase(). The method that changes the map is synchronized.",
  "sol": "import java.util.*;\n\nclass WordCount {\n  Map<String, Integer> count = new TreeMap<>();\n\n  synchronized void add(String w) {\n    count.put(w, count.getOrDefault(w, 0) + 1);\n  }\n}\n\nclass LineTask implements Runnable {\n  String line;\n  WordCount wc;\n\n  LineTask(String line, WordCount wc) {\n    this.line = line;\n    this.wc = wc;\n  }\n\n  public void run() {\n    for (String w : line.split(\" \")) wc.add(w.toLowerCase());\n  }\n}\n\npublic class Main {\n  public static void main(String[] args) throws InterruptedException {\n    Scanner sc = new Scanner(System.in);\n    int n = Integer.parseInt(sc.nextLine());\n    WordCount wc = new WordCount();\n    Thread[] t = new Thread[n];\n    for (int i = 0; i < n; i++) {\n      t[i] = new Thread(new LineTask(sc.nextLine(), wc));\n      t[i].start();\n    }\n    for (Thread x : t) x.join();\n\n    String longest = \"\";\n    for (String w : wc.count.keySet()) if (w.length() > longest.length()) longest = w;\n    List<Map.Entry<String, Integer>> list = new ArrayList<>(wc.count.entrySet());\n    Collections.sort(list, new Comparator<Map.Entry<String, Integer>>() {\n      public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {\n        int c = Integer.compare(b.getValue(), a.getValue());\n        return c != 0 ? c : a.getKey().compareTo(b.getKey());\n      }\n    });\n    for (Map.Entry<String, Integer> e : list) System.out.println(e.getKey() + \" \" + e.getValue());\n    System.out.println(\"Different words: \" + list.size());\n    System.out.println(\"Longest: \" + longest);\n  }\n}",
  "inputs": [
   "2\nJava is fun\nThreads make java fast",
   "1\none",
   "3\na b c\nc b a\nB",
   "2\nThe cat the dog\nTHE bird",
   "1\nsame Same SAME",
   "4\nzebra apple\nmango\napple zebra mango\nApple kiwi"
  ],
  "need": [
   [
    "\\.start\\s*\\(",
    "Start real threads with start()."
   ],
   [
    "\\.join\\s*\\(",
    "Wait for the threads with join()."
   ],
   [
    "\\bsynchronized\\b",
    "Protect the shared data with synchronized."
   ]
  ],
  "expected": [
   "java 2\nfast 1\nfun 1\nis 1\nmake 1\nthreads 1\nDifferent words: 6\nLongest: threads",
   "one 1\nDifferent words: 1\nLongest: one",
   "b 3\na 2\nc 2\nDifferent words: 3\nLongest: a",
   "the 3\nbird 1\ncat 1\ndog 1\nDifferent words: 4\nLongest: bird",
   "same 3\nDifferent words: 1\nLongest: same",
   "apple 3\nmango 2\nzebra 2\nkiwi 1\nDifferent words: 4\nLongest: apple"
  ]
 }
];
// The harness that runs all test cases in one go (tools/harness.java).
window.HARNESS = "import java.io.*;\nimport java.lang.reflect.*;\nimport java.net.*;\nimport java.util.*;\n\n// Named A0 because the online runner starts the first class (in name order) that has a main method.\n// Runs the student's Main once per test case: fresh classes, its own input, its own output.\n// stdin: one base64 line per case. stdout: \"---CASE k---\", the output, \"---ERR k---\", the error text (if any).\nclass A0 {\n    static class Case extends ThreadGroup {\n        final ByteArrayOutputStream out = new ByteArrayOutputStream();\n        final StringBuffer err = new StringBuffer();\n        Case() { super(\"main\"); }\n        public void uncaughtException(Thread t, Throwable e) {\n            StringBuilder s = new StringBuilder(\"Exception in thread \\\"\" + t.getName() + \"\\\" \" + e);\n            for (StackTraceElement f : e.getStackTrace())\n                if (\"Main.java\".equals(f.getFileName())) s.append(\"\\n    at line \").append(f.getLineNumber()).append(\" (\").append(f.getClassName()).append('.').append(f.getMethodName()).append(')');\n            err.append(s).append('\\n');\n        }\n    }\n    // System.out is shared, so each write goes to the test case that the printing thread belongs to.\n    static class Route extends OutputStream {\n        public void write(int b) { write(new byte[] { (byte) b }, 0, 1); }\n        public void write(byte[] b, int off, int len) {\n            for (ThreadGroup g = Thread.currentThread().getThreadGroup(); g != null; g = g.getParent())\n                if (g instanceof Case) { ByteArrayOutputStream o = ((Case) g).out; if (o.size() < 20000) o.write(b, off, len); return; }\n        }\n    }\n    static boolean busy(ThreadGroup g) {\n        Thread[] ts = new Thread[g.activeCount() + 20];\n        int n = g.enumerate(ts);\n        for (int i = 0; i < n; i++) if (ts[i].isAlive() && !ts[i].isDaemon()) return true;\n        return false;\n    }\n    public static void main(String[] a) throws Exception {\n        PrintStream real = System.out;\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        URL dir = A0.class.getProtectionDomain().getCodeSource().getLocation();\n        System.setOut(new PrintStream(new Route(), true));\n        System.setErr(new PrintStream(OutputStream.nullOutputStream()));\n        String line;\n        for (int k = 1; (line = in.readLine()) != null; k++) {\n            System.setIn(new ByteArrayInputStream(Base64.getDecoder().decode(line.trim())));\n            Case g = new Case();\n            ClassLoader cl = new URLClassLoader(new URL[] { dir }, ClassLoader.getPlatformClassLoader());\n            Thread t = new Thread(g, () -> {\n                try {\n                    Method m = Class.forName(\"Main\", true, cl).getMethod(\"main\", String[].class);\n                    m.setAccessible(true);\n                    m.invoke(null, (Object) new String[0]);\n                } catch (InvocationTargetException e) { g.uncaughtException(Thread.currentThread(), e.getCause()); }\n                catch (ReflectiveOperationException e) { g.err.append(\"No method \\\"public static void main(String[] args)\\\" found in class Main.\"); }\n            }, \"main\");\n            t.setContextClassLoader(cl);\n            t.start();\n            long end = System.currentTimeMillis() + 4000;\n            while (busy(g) && System.currentTimeMillis() < end) Thread.sleep(2);\n            boolean late = busy(g);\n            if (late) g.err.append(\"Time limit: your program was still running after 4 seconds. Look for a loop that never ends or a thread that never finishes.\");\n            real.print(\"---CASE \" + k + \"---\\n\" + g.out.toString() + \"\\n---ERR \" + k + \"---\\n\" + g.err + \"\\n\");\n            real.flush();\n            if (late) break;\n        }\n        Runtime.getRuntime().halt(0);\n    }\n}\n";
