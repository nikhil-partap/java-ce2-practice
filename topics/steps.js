// Built by tools/build.js. Do not edit by hand; the source is tools/steps-1.js to steps-3.js.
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
 }
];
// The four TestPad assignments, as exam questions.
window.EXAM_SETS = [
 {
  "id": "L",
  "lect": "",
  "title": "ArrayList",
  "sub": "Assignment 4 on TestPad"
 },
 {
  "id": "S",
  "lect": "",
  "title": "Set",
  "sub": "Assignment 3 on TestPad"
 },
 {
  "id": "M",
  "lect": "",
  "title": "Map",
  "sub": "Assignment 2 on TestPad"
 },
 {
  "id": "Q",
  "lect": "",
  "title": "Queue",
  "sub": "Assignment 1 on TestPad"
 }
];
window.EXAM = [
 {
  "n": "L1",
  "stage": "L",
  "kind": "exam5",
  "title": "ArrayList Sum",
  "q": "Write sumList(list). It returns the sum of all elements of the list.",
  "io": [
   "t test cases; each has n, then n integers (up to 10000)",
   "the sum, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int sumList(ArrayList<Integer> list) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().sumList(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "Start with sum = 0 and add every element in a for-each loop.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int sumList(ArrayList<Integer> list) {\n    int sum = 0;\n    for (int x : list) sum += x;\n    return sum;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().sumList(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n5\n1 2 3 4 5\n3\n10 20 30",
   "2\n1\n-5\n4\n0 0 0 0",
   "3\n2\n100 200\n5\n-1 -2 -3 -4 -5\n3\n1 1 1",
   "1\n1\n10000",
   "2\n4\n-10000 10000 -1 1\n2\n7 7",
   "1\n10\n1 2 3 4 5 6 7 8 9 10"
  ],
  "expected": [
   "15\n60",
   "-5\n0",
   "300\n-15\n3",
   "10000",
   "0\n14",
   "55"
  ]
 },
 {
  "n": "L2",
  "stage": "L",
  "kind": "exam5",
  "title": "Find Maximum in ArrayList",
  "q": "Write findMax(list). It returns the largest element.",
  "io": [
   "t test cases; each has n, then n integers (up to 10000)",
   "the largest element, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int findMax(ArrayList<Integer> list) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().findMax(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "Collections.max(list) does it. By hand: start with list.get(0), not with 0, because all numbers can be negative.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int findMax(ArrayList<Integer> list) {\n    int max = list.get(0);\n    for (int x : list) {\n      if (x > max) max = x;\n    }\n    return max;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().findMax(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n5\n1 3 7 2 5\n4\n-10 -2 -30 -5",
   "2\n1\n100\n3\n0 -1 1",
   "3\n3\n5 5 5\n4\n-5 -4 -3 -2\n2\n99 100",
   "1\n1\n-10000",
   "2\n3\n9 1 2\n3\n1 2 9",
   "1\n6\n-7 -7 -7 -8 -7 -9"
  ],
  "expected": [
   "7\n-2",
   "100\n1",
   "5\n-2\n100",
   "-10000",
   "9\n9",
   "-7"
  ]
 },
 {
  "n": "L3",
  "stage": "L",
  "kind": "exam5",
  "title": "Reverse an ArrayList",
  "q": "Write reverseList(list). It returns the list in reverse order.",
  "io": [
   "t test cases; each has n, then n integers (up to 10000)",
   "the reversed list, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> reverseList(ArrayList<Integer> list) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().reverseList(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "Collections.reverse(list) turns the list around and returns nothing, so return list on the next line. By hand: walk from size() - 1 down to 0 and add to a new list.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> reverseList(ArrayList<Integer> list) {\n    ArrayList<Integer> result = new ArrayList<>();\n    for (int i = list.size() - 1; i >= 0; i--) {\n      result.add(list.get(i));\n    }\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().reverseList(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n5\n1 2 3 4 5\n3\n10 20 30",
   "2\n1\n7\n4\n-1 -2 -3 -4",
   "3\n3\n1 1 1\n2\n0 -1\n6\n1 2 3 4 5 6",
   "1\n2\n5 5",
   "2\n4\n9 8 7 6\n3\n1 2 1",
   "1\n7\n0 1 0 2 0 3 4"
  ],
  "expected": [
   "5 4 3 2 1\n30 20 10",
   "7\n-4 -3 -2 -1",
   "1 1 1\n-1 0\n6 5 4 3 2 1",
   "5 5",
   "6 7 8 9\n1 2 1",
   "4 3 0 2 0 1 0"
  ]
 },
 {
  "n": "L4",
  "stage": "L",
  "kind": "exam5",
  "title": "Remove Duplicates from ArrayList",
  "q": "Write removeDuplicates(list). It returns a new list in which every value occurs once, in the order of its first occurrence.",
  "io": [
   "t test cases; each has n, then n integers (up to 10000)",
   "the list without duplicates, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> removeDuplicates(ArrayList<Integer> list) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().removeDuplicates(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "A LinkedHashSet keeps each value once and remembers the order. Build one from the list, and build a new ArrayList from the set.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> removeDuplicates(ArrayList<Integer> list) {\n    Set<Integer> seen = new LinkedHashSet<>(list);\n    return new ArrayList<>(seen);\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().removeDuplicates(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n6\n1 2 2 3 4 4\n5\n5 5 5 5 5",
   "2\n3\n1 2 3\n7\n-1 -1 0 0 1 -1 0",
   "3\n4\n1 2 1 2\n2\n100 100\n5\n9 8 9 8 7",
   "1\n1\n0",
   "2\n6\n300 200 300 100 200 300\n3\n3 2 1",
   "1\n8\n-5 5 -5 5 1000 -1000 1000 0"
  ],
  "expected": [
   "1 2 3 4\n5",
   "1 2 3\n-1 0 1",
   "1 2\n100\n9 8 7",
   "0",
   "300 200 100\n3 2 1",
   "-5 5 1000 -1000 0"
  ]
 },
 {
  "n": "L5",
  "stage": "L",
  "kind": "exam5",
  "title": "ArrayList Sorting",
  "q": "Write sortList(list). It returns the list sorted from small to large.",
  "io": [
   "t test cases; each has n, then n integers (up to 10000)",
   "the sorted list, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> sortList(ArrayList<Integer> list) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().sortList(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "Collections.sort(list) sorts the list itself and returns nothing. Then return list.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> sortList(ArrayList<Integer> list) {\n    Collections.sort(list);\n    return list;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().sortList(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n5\n5 3 1 4 2\n3\n10 -1 5",
   "2\n4\n9 8 7 6\n2\n0 0",
   "3\n3\n-5 0 -10\n5\n100 50 200 10 0\n4\n1 1 1 1",
   "1\n1\n3",
   "2\n3\n1 2 3\n3\n3 2 1",
   "1\n8\n10 9 100 -1 -10 1 0 99"
  ],
  "expected": [
   "1 2 3 4 5\n-1 5 10",
   "6 7 8 9\n0 0",
   "-10 -5 0\n0 10 50 100 200\n1 1 1 1",
   "3",
   "1 2 3\n1 2 3",
   "-10 -1 0 1 9 10 99 100"
  ]
 },
 {
  "n": "L6",
  "stage": "L",
  "kind": "exam5",
  "title": "ArrayList Intersection",
  "q": "Write intersection(list1, list2). It returns the values that are in both lists, each value once, in the order in which they appear in list2.",
  "io": [
   "t test cases; each has n and n integers, then m and m integers (up to 10000 each)",
   "the common values, one line per test case; an empty line if there are none"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> intersection(ArrayList<Integer> list1, ArrayList<Integer> list2) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().intersection(read(sc, sc.nextInt()), read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "Put list1 in a HashSet, so that contains() is quick. Walk through list2 and add what is in the set to a LinkedHashSet: it drops repeats and keeps the order.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> intersection(ArrayList<Integer> list1, ArrayList<Integer> list2) {\n    Set<Integer> first = new HashSet<>(list1);\n    Set<Integer> common = new LinkedHashSet<>();\n    for (int x : list2) {\n      if (first.contains(x)) common.add(x);\n    }\n    return new ArrayList<>(common);\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().intersection(read(sc, sc.nextInt()), read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n4\n1 2 2 1\n2\n2 2\n3\n4 9 5\n5\n9 4 9 8 4",
   "2\n3\n1 2 3\n3\n4 5 6\n4\n1 2 3 4\n4\n4 3 2 1",
   "3\n1\n1\n1\n1\n2\n10 20\n2\n30 40\n2\n5 5\n2\n5 5",
   "1\n5\n500 400 300 200 100\n6\n100 300 100 500 300 700",
   "2\n1\n-1\n2\n1 -1\n2\n0 0\n1\n0",
   "1\n3\n1 2 3\n6\n3 3 2 2 1 1"
  ],
  "expected": [
   "2\n9 4",
   "4 3 2 1",
   "1\n\n5",
   "100 300 500",
   "-1\n0",
   "3 2 1"
  ]
 },
 {
  "n": "L7",
  "stage": "L",
  "kind": "exam5",
  "title": "Merge Two ArrayLists",
  "q": "Write mergeLists(list1, list2). It puts both lists together and returns the result sorted from small to large. Repeated values stay.",
  "io": [
   "t test cases; each has n and n integers, then m and m integers (up to 10000 each)",
   "the sorted merged list, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> mergeLists(ArrayList<Integer> list1, ArrayList<Integer> list2) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().mergeLists(read(sc, sc.nextInt()), read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "list1.addAll(list2) appends the whole second list. Then sort and return.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> mergeLists(ArrayList<Integer> list1, ArrayList<Integer> list2) {\n    ArrayList<Integer> all = new ArrayList<>(list1);\n    all.addAll(list2);\n    Collections.sort(all);\n    return all;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().mergeLists(read(sc, sc.nextInt()), read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n3\n1 3 5\n3\n2 4 6\n2\n10 20\n2\n5 15",
   "2\n1\n100\n1\n-100\n3\n0 0 0\n3\n1 1 1",
   "3\n2\n-5 -10\n2\n-1 -2\n4\n1 2 3 4\n4\n4 3 2 1\n3\n5 5 5\n2\n5 5",
   "1\n1\n2\n5\n5 4 3 2 1",
   "2\n2\n9 1\n1\n5\n1\n0\n1\n0",
   "1\n4\n100 -100 50 -50\n3\n75 0 -75"
  ],
  "expected": [
   "1 2 3 4 5 6\n5 10 15 20",
   "-100 100\n0 0 0 1 1 1",
   "-10 -5 -2 -1\n1 1 2 2 3 3 4 4\n5 5 5 5 5",
   "1 2 2 3 4 5",
   "1 5 9\n0 0",
   "-100 -75 -50 0 50 75 100"
  ]
 },
 {
  "n": "L8",
  "stage": "L",
  "kind": "exam5",
  "title": "Find Second Largest Element in ArrayList",
  "q": "Write secondLargest(list). It returns the second largest different value, or -1 if there is none, for example because all elements are equal.",
  "io": [
   "t test cases; each has n, then n integers (up to 10000)",
   "the second largest value or -1, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int secondLargest(ArrayList<Integer> list) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().secondLargest(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "A TreeSet removes repeats and sorts. If its size is below 2, return -1. Otherwise remove the largest with pollLast() and return last().",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int secondLargest(ArrayList<Integer> list) {\n    TreeSet<Integer> set = new TreeSet<>(list);\n    if (set.size() < 2) return -1;\n    set.pollLast();\n    return set.last();\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().secondLargest(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n5\n1 3 7 2 5\n4\n-10 -2 -30 -5",
   "2\n3\n5 5 5\n4\n10 20 30 40",
   "3\n3\n1 2 3\n5\n9 9 8 8 7\n4\n-5 -4 -3 -2",
   "1\n1\n8",
   "2\n2\n-7 -9\n3\n4 4 3",
   "1\n6\n1000 1 1000 999 1000 2"
  ],
  "expected": [
   "5\n-5",
   "-1\n30",
   "2\n8\n-3",
   "-1",
   "-9\n3",
   "999"
  ]
 },
 {
  "n": "L9",
  "stage": "L",
  "kind": "exam5",
  "title": "Rotate ArrayList by K Positions",
  "q": "Write rotateList(list, k). It moves every element k places to the right; what falls off the end comes back at the front. k can be larger than the list.",
  "io": [
   "t test cases; each has n and k (0 to 10000), then n integers",
   "the rotated list, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> rotateList(ArrayList<Integer> list, int k) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt(), k = sc.nextInt();\n      print(new Solution().rotateList(read(sc, n), k));\n    }\n  }\n}",
  "hint": "A rotation by n changes nothing, so first k = k % n. The element at position i moves to (i + k) % n. Read the other way round: position i of the result is list.get((i - k + n) % n). Ready-made: Collections.rotate(list, k).",
  "sol": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> rotateList(ArrayList<Integer> list, int k) {\n    int n = list.size();\n    k = k % n;\n    ArrayList<Integer> result = new ArrayList<>();\n    for (int i = 0; i < n; i++) {\n      result.add(list.get((i - k + n) % n));\n    }\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt(), k = sc.nextInt();\n      print(new Solution().rotateList(read(sc, n), k));\n    }\n  }\n}",
  "inputs": [
   "2\n5 2\n1 2 3 4 5\n3 1\n10 20 30",
   "2\n1 0\n99\n4 4\n1 2 3 4",
   "3\n3 5\n1 2 3\n2 0\n0 0\n6 3\n1 2 3 4 5 6",
   "1\n1 10000\n5",
   "2\n4 9999\n1 2 3 4\n5 4\n1 2 3 4 5",
   "1\n7 15\n-1 -2 -3 -4 -5 -6 -7"
  ],
  "expected": [
   "4 5 1 2 3\n30 10 20",
   "99\n1 2 3 4",
   "2 3 1\n0 0\n4 5 6 1 2 3",
   "5",
   "2 3 4 1\n2 3 4 5 1",
   "-7 -1 -2 -3 -4 -5 -6"
  ]
 },
 {
  "n": "L10",
  "stage": "L",
  "kind": "exam5",
  "title": "Pair Sum in ArrayList",
  "q": "Write hasPairSum(list, target). It returns true if two elements at different positions add up to target, otherwise false.",
  "io": [
   "t test cases; each has n and target, then n integers (up to 10000)",
   "true or false, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public boolean hasPairSum(ArrayList<Integer> list, int target) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt(), target = sc.nextInt();\n      System.out.println(new Solution().hasPairSum(read(sc, n), target));\n    }\n  }\n}",
  "hint": "Keep the numbers you have already seen in a HashSet. For each x ask whether target - x was seen; only then add x, so that x is never paired with itself.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public boolean hasPairSum(ArrayList<Integer> list, int target) {\n    Set<Integer> seen = new HashSet<>();\n    for (int x : list) {\n      if (seen.contains(target - x)) return true;\n      seen.add(x);\n    }\n    return false;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt(), target = sc.nextInt();\n      System.out.println(new Solution().hasPairSum(read(sc, n), target));\n    }\n  }\n}",
  "inputs": [
   "2\n4 9\n2 7 11 15\n3 6\n3 2 4",
   "2\n3 10\n1 2 3\n2 5\n5 5",
   "3\n5 8\n1 2 3 4 5\n4 0\n-1 1 0 2\n3 -5\n-10 5 5",
   "2\n2 10\n5 5\n2 10\n5 4",
   "2\n3 6\n3 1 2\n2 -3\n-1 -2",
   "1\n6 100\n99 2 3 50 4 5"
  ],
  "expected": [
   "true\ntrue",
   "false\nfalse",
   "true\ntrue\ntrue",
   "true\nfalse",
   "false\ntrue",
   "false"
  ]
 },
 {
  "n": "L11",
  "stage": "L",
  "kind": "exam5",
  "title": "Find and Remove All Duplicates",
  "q": "Write extractUnique(list). It returns a new list with every different value once; the order of the original list stays.",
  "io": [
   "t test cases; each has n, then n integers (up to 10000)",
   "the different values, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> extractUnique(ArrayList<Integer> list) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().extractUnique(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "The same idea as Remove Duplicates. Another way to write it: a HashSet seen, and if (seen.add(x)) result.add(x); add() returns true only for a new value.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public ArrayList<Integer> extractUnique(ArrayList<Integer> list) {\n    Set<Integer> seen = new HashSet<>();\n    ArrayList<Integer> result = new ArrayList<>();\n    for (int x : list) {\n      if (seen.add(x)) result.add(x);\n    }\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static ArrayList<Integer> read(Scanner sc, int n) {\n    ArrayList<Integer> list = new ArrayList<>();\n    for (int i = 0; i < n; i++) list.add(sc.nextInt());\n    return list;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      print(new Solution().extractUnique(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n6\n1 2 2 3 4 4\n5\n5 5 5 5 5",
   "2\n4\n-1 -1 0 0\n7\n10 10 20 30 30 30 40",
   "3\n3\n1 2 3\n5\n1 1 1 2 2\n6\n9 8 9 8 7 6",
   "1\n1\n-3",
   "2\n5\n500 100 500 300 100\n2\n2 1",
   "1\n7\n0 0 7 0 7 -7 0"
  ],
  "expected": [
   "1 2 3 4\n5",
   "-1 0\n10 20 30 40",
   "1 2 3\n1 2\n9 8 7 6",
   "-3",
   "500 100 300\n2 1",
   "0 7 -7"
  ]
 },
 {
  "n": "S1",
  "stage": "S",
  "kind": "exam10",
  "title": "Longest Substring Without Repeating Characters",
  "q": "Write lengthOfLongestSubstring(s). It returns the length of the longest piece of s in which no character occurs twice. Use a HashSet to keep the characters of the current piece.",
  "io": [
   "t, then t strings, one per line (up to 100000 characters)",
   "the length, one line per string"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int lengthOfLongestSubstring(String s) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = Integer.parseInt(sc.nextLine().trim());\n    while (t-- > 0) {\n      System.out.println(new Solution().lengthOfLongestSubstring(sc.nextLine()));\n    }\n  }\n}",
  "hint": "Sliding window: the set holds the characters from left to right. Take the next character; while it is already in the set, remove s.charAt(left) and do left++. Then add it. The answer is the largest size the set ever had.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int lengthOfLongestSubstring(String s) {\n    Set<Character> window = new HashSet<>();\n    int left = 0, best = 0;\n    for (int right = 0; right < s.length(); right++) {\n      while (window.contains(s.charAt(right))) {\n        window.remove(s.charAt(left));\n        left++;\n      }\n      window.add(s.charAt(right));\n      best = Math.max(best, window.size());\n    }\n    return best;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = Integer.parseInt(sc.nextLine().trim());\n    while (t-- > 0) {\n      System.out.println(new Solution().lengthOfLongestSubstring(sc.nextLine()));\n    }\n  }\n}",
  "inputs": [
   "2\nabcabcbb\nbbbbb",
   "2\npwwkew\nabcdefg",
   "3\na\nabcdefghijklmnopqrstuvwxyz\ndvdf",
   "2\nabba\ntmmzuxt",
   "1\na b c a b",
   "2\naab\nAaBbA"
  ],
  "expected": [
   "3\n1",
   "3\n7",
   "1\n26\n3",
   "2\n5",
   "3",
   "2\n4"
  ]
 },
 {
  "n": "S2",
  "stage": "S",
  "kind": "exam5",
  "title": "Happy Number",
  "q": "Take a number and replace it by the sum of the squares of its digits, again and again. If this reaches 1, the number is happy; otherwise it runs in a circle for ever. Write isHappy(n). Use a HashSet to notice the circle.",
  "io": [
   "t, then t numbers",
   "true or false, one line per number"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public boolean isHappy(int n) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().isHappy(sc.nextInt()));\n    }\n  }\n}",
  "hint": "Loop while n is not 1. If seen.add(n) gives false, you have been here before: return false. The digits: n % 10 is the last one, n / 10 removes it.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public boolean isHappy(int n) {\n    Set<Integer> seen = new HashSet<>();\n    while (n != 1) {\n      if (!seen.add(n)) return false;\n      int sum = 0;\n      while (n > 0) {\n        int digit = n % 10;\n        sum += digit * digit;\n        n = n / 10;\n      }\n      n = sum;\n    }\n    return true;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().isHappy(sc.nextInt()));\n    }\n  }\n}",
  "inputs": [
   "2\n19\n2",
   "2\n7\n1",
   "3\n100\n4\n20",
   "2\n2147483647\n1111111",
   "3\n10\n11\n13",
   "2\n986543210\n89"
  ],
  "expected": [
   "true\nfalse",
   "true\ntrue",
   "true\nfalse\nfalse",
   "false\ntrue",
   "true\nfalse\ntrue",
   "true\nfalse"
  ]
 },
 {
  "n": "S3",
  "stage": "S",
  "kind": "exam5",
  "title": "Intersection of Three Sorted Arrays",
  "q": "Three arrays are sorted and have no repeats. Write arraysIntersection(arr1, arr2, arr3). It returns the numbers that are in all three, sorted. Use a HashSet for the lookups.",
  "io": [
   "t test cases; each has three arrays, each as n and n integers",
   "the common numbers, one line per test case, or (empty)"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int[] arraysIntersection(int[] arr1, int[] arr2, int[] arr3) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int[] r = new Solution().arraysIntersection(read(sc, sc.nextInt()), read(sc, sc.nextInt()), read(sc, sc.nextInt()));\n      if (r.length == 0) System.out.println(\"(empty)\");\n      else print(r);\n    }\n  }\n}",
  "hint": "Put arr2 and arr3 in two sets. Walk through arr1, which is already sorted, and keep what both sets contain. Collect in a list first, because you do not know the length; then copy it into an int[].",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int[] arraysIntersection(int[] arr1, int[] arr2, int[] arr3) {\n    Set<Integer> set2 = new HashSet<>(), set3 = new HashSet<>();\n    for (int x : arr2) set2.add(x);\n    for (int x : arr3) set3.add(x);\n    List<Integer> common = new ArrayList<>();\n    for (int x : arr1) {\n      if (set2.contains(x) && set3.contains(x)) common.add(x);\n    }\n    int[] result = new int[common.size()];\n    for (int i = 0; i < result.length; i++) result[i] = common.get(i);\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int[] r = new Solution().arraysIntersection(read(sc, sc.nextInt()), read(sc, sc.nextInt()), read(sc, sc.nextInt()));\n      if (r.length == 0) System.out.println(\"(empty)\");\n      else print(r);\n    }\n  }\n}",
  "inputs": [
   "2\n3\n1 2 3\n3\n2 3 4\n3\n2 3 5\n4\n1 2 3 4\n3\n2 3 4\n3\n2 3 4",
   "2\n3\n1 5 9\n3\n2 5 9\n3\n5 9 10\n2\n1 2\n2\n1 2\n2\n3 4",
   "3\n1\n1\n1\n1\n1\n1\n3\n1 2 3\n3\n1 2 3\n3\n1 2 3\n2\n1 4\n2\n2 4\n2\n4 5",
   "1\n1\n2000\n3\n1 1999 2000\n2\n5 2000",
   "2\n2\n1 2\n2\n2 3\n2\n1 3\n1\n7\n1\n8\n1\n9",
   "1\n6\n10 20 30 40 50 60\n5\n5 20 40 60 80\n4\n20 30 60 90"
  ],
  "expected": [
   "2 3\n2 3 4",
   "5 9\n(empty)",
   "1\n1 2 3\n4",
   "2000",
   "(empty)\n(empty)",
   "20 60"
  ]
 },
 {
  "n": "S4",
  "stage": "S",
  "kind": "exam5",
  "title": "First Missing Positive",
  "q": "Write firstMissingPositive(nums). It returns the smallest positive whole number (1, 2, 3, ...) that is not in the array. Use a HashSet.",
  "io": [
   "t test cases; each has n, then n integers (up to 100000, can be negative)",
   "the missing number, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int firstMissingPositive(int[] nums) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().firstMissingPositive(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "Put all numbers in a HashSet. Then start with i = 1 and count up while the set contains i.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int firstMissingPositive(int[] nums) {\n    Set<Integer> set = new HashSet<>();\n    for (int x : nums) set.add(x);\n    int i = 1;\n    while (set.contains(i)) i++;\n    return i;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().firstMissingPositive(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n3\n1 2 0\n4\n3 4 -1 1",
   "2\n5\n7 8 9 11 12\n4\n1 2 3 4",
   "3\n1\n0\n2\n1 1000\n3\n-1 -2 -3",
   "2\n1\n1\n1\n2",
   "1\n6\n2147483647 -2147483648 1 2 2 4",
   "1\n8\n5 1 4 2 3 3 7 6"
  ],
  "expected": [
   "3\n2",
   "1\n5",
   "1\n2\n1",
   "2\n1",
   "3",
   "8"
  ]
 },
 {
  "n": "S5",
  "stage": "S",
  "kind": "exam5",
  "title": "Distinct Prime Factors",
  "q": "All numbers of the array are multiplied. Write distinctPrimeFactors(nums). It returns how many different prime numbers divide that product. Use a TreeSet.",
  "io": [
   "t test cases; each has n, then n integers from 1 to 1000 (n up to 10000)",
   "the number of different primes, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int distinctPrimeFactors(int[] nums) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().distinctPrimeFactors(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "Never compute the product, it is far too large. The primes of the product are the primes of the single numbers. For each x: for p = 2, 3, ... while p * p <= x, divide x by p as long as it goes and add p. If x > 1 is left at the end, x itself is prime.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int distinctPrimeFactors(int[] nums) {\n    Set<Integer> primes = new TreeSet<>();\n    for (int x : nums) {\n      for (int p = 2; p * p <= x; p++) {\n        while (x % p == 0) {\n          primes.add(p);\n          x = x / p;\n        }\n      }\n      if (x > 1) primes.add(x);\n    }\n    return primes.size();\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().distinctPrimeFactors(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n6\n2 4 3 7 10 6\n4\n2 4 8 16",
   "2\n3\n2 3 5\n2\n10 15",
   "3\n1\n7\n2\n13 17\n3\n2 3 5",
   "2\n1\n1\n3\n1 1 1",
   "1\n5\n997 991 1000 999 961",
   "2\n2\n30 77\n2\n25 49"
  ],
  "need": [
   [
    "TreeSet",
    "The question asks for a TreeSet."
   ]
  ],
  "expected": [
   "4\n1",
   "3\n3",
   "1\n2\n3",
   "0\n0",
   "7",
   "5\n2"
  ]
 },
 {
  "n": "S6",
  "stage": "S",
  "kind": "exam5",
  "title": "Keyboard Row",
  "q": "The letters of a keyboard are in three rows: qwertyuiop, asdfghjkl and zxcvbnm. Write findWords(words). It returns the words that can be typed with the letters of one row only. Capital letters count like small ones. Use a HashSet.",
  "io": [
   "t test cases; each has n, then n words",
   "the words that fit, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public String[] findWords(String[] words) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      String[] words = new String[sc.nextInt()];\n      for (int i = 0; i < words.length; i++) words[i] = sc.next();\n      System.out.println(String.join(\" \", new Solution().findWords(words)));\n    }\n  }\n}",
  "hint": "For a word, put its small letters in a set. It fits if the set of one row contains them all: row.containsAll(letters). Keep the word as it was given, with its capitals.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public String[] findWords(String[] words) {\n    String[] rows = { \"qwertyuiop\", \"asdfghjkl\", \"zxcvbnm\" };\n    List<String> result = new ArrayList<>();\n    for (String word : words) {\n      Set<Character> letters = new HashSet<>();\n      for (char ch : word.toLowerCase().toCharArray()) letters.add(ch);\n      for (String r : rows) {\n        Set<Character> row = new HashSet<>();\n        for (char ch : r.toCharArray()) row.add(ch);\n        if (row.containsAll(letters)) result.add(word);\n      }\n    }\n    return result.toArray(new String[0]);\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      String[] words = new String[sc.nextInt()];\n      for (int i = 0; i < words.length; i++) words[i] = sc.next();\n      System.out.println(String.join(\" \", new Solution().findWords(words)));\n    }\n  }\n}",
  "inputs": [
   "2\n4\nHello Alaska Dad Peace\n2\nomk test",
   "2\n3\nadsfj qwer zxcv\n3\nA a B",
   "3\n1\nqwertyuiop\n2\nasdfghjkl zxcvbnm\n3\ntypewriter hello world",
   "1\n4\nZoo mmm Pop LaSt",
   "2\n2\nqaz wsx\n1\nTRUE",
   "1\n5\nflask glass salad jazz quiet"
  ],
  "need": [
   [
    "HashSet",
    "The question asks for a HashSet."
   ]
  ],
  "expected": [
   "Alaska Dad",
   "adsfj qwer zxcv\nA a B",
   "qwertyuiop\nasdfghjkl zxcvbnm\ntypewriter",
   "mmm Pop",
   "TRUE",
   "flask glass salad quiet"
  ]
 },
 {
  "n": "S7",
  "stage": "S",
  "kind": "exam10",
  "title": "Maximum Consecutive Set Length",
  "q": "Write longestConsecutive(nums). It returns the length of the longest run of consecutive numbers (like 4, 5, 6, 7) that can be formed from the array, in any order. It has to be quick: do not sort.",
  "io": [
   "t test cases; each has n, then n integers (n from 0 to 100000)",
   "the length, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int longestConsecutive(int[] nums) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().longestConsecutive(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "hint": "Put everything in a HashSet. A run starts at x only if x - 1 is not in the set. From each start count up while the next number is in the set, and keep the longest.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int longestConsecutive(int[] nums) {\n    Set<Integer> set = new HashSet<>();\n    for (int x : nums) set.add(x);\n    int best = 0;\n    for (int x : set) {\n      if (set.contains(x - 1)) continue;\n      int length = 1;\n      while (set.contains(x + length)) length++;\n      best = Math.max(best, length);\n    }\n    return best;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      System.out.println(new Solution().longestConsecutive(read(sc, sc.nextInt())));\n    }\n  }\n}",
  "inputs": [
   "2\n6\n100 4 200 1 3 2\n10\n0 3 7 2 5 8 4 6 0 1",
   "2\n5\n1 2 3 4 5\n4\n-1 0 1 2",
   "3\n6\n5 6 7 8 9 10\n7\n1 2 0 1 2 1 2\n1\n10",
   "2\n0\n2\n5 5",
   "1\n8\n-3 -1 -2 10 11 12 13 -5",
   "1\n9\n1000000000 -1000000000 1 3 5 7 9 8 999999999"
  ],
  "expected": [
   "4\n9",
   "5\n4",
   "6\n3\n1",
   "0\n1",
   "4",
   "3"
  ]
 },
 {
  "n": "S8",
  "stage": "S",
  "kind": "exam5",
  "title": "Find All Disappeared Numbers",
  "q": "An array of n numbers holds only values from 1 to n. Write findDisappearedNumbers(nums). It returns all numbers from 1 to n that are missing, from small to large.",
  "io": [
   "t test cases; each has n, then n integers from 1 to n (n up to 100000)",
   "the missing numbers, one line per test case, or (empty)"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public List<Integer> findDisappearedNumbers(int[] nums) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      List<Integer> r = new Solution().findDisappearedNumbers(read(sc, sc.nextInt()));\n      if (r.isEmpty()) System.out.println(\"(empty)\");\n      else print(r);\n    }\n  }\n}",
  "hint": "Put the array in a HashSet. Then go from 1 to nums.length and collect every number the set does not contain.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public List<Integer> findDisappearedNumbers(int[] nums) {\n    Set<Integer> set = new HashSet<>();\n    for (int x : nums) set.add(x);\n    List<Integer> missing = new ArrayList<>();\n    for (int i = 1; i <= nums.length; i++) {\n      if (!set.contains(i)) missing.add(i);\n    }\n    return missing;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      List<Integer> r = new Solution().findDisappearedNumbers(read(sc, sc.nextInt()));\n      if (r.isEmpty()) System.out.println(\"(empty)\");\n      else print(r);\n    }\n  }\n}",
  "inputs": [
   "2\n8\n4 3 2 7 8 2 3 1\n2\n1 1",
   "2\n3\n1 2 3\n3\n3 2 1",
   "3\n4\n1 1 1 1\n5\n1 2 3 4 5\n3\n1 2 3",
   "2\n1\n1\n2\n2 2",
   "1\n6\n6 6 6 1 1 1",
   "1\n10\n10 9 8 8 6 5 5 3 2 2"
  ],
  "expected": [
   "5 6\n2",
   "(empty)\n(empty)",
   "2 3 4\n(empty)\n(empty)",
   "(empty)\n1",
   "2 3 4 5",
   "1 4 7"
  ]
 },
 {
  "n": "S9",
  "stage": "S",
  "kind": "exam10",
  "title": "Sort by Frequency (TreeSet)",
  "q": "Write frequencySort(words). It returns the different words, the most frequent first; equally frequent words in alphabetical order. Use a TreeSet with your own Comparator.",
  "io": [
   "t test cases; each has n, then n words in small letters (n up to 10000)",
   "the words in that order, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public List<String> frequencySort(String[] words) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      String[] words = new String[sc.nextInt()];\n      for (int i = 0; i < words.length; i++) words[i] = sc.next();\n      print(new Solution().frequencySort(words));\n    }\n  }\n}",
  "hint": "First count with a HashMap. Then create new TreeSet<>(comparator) and add all keys. The comparator compares count.get(b) with count.get(a); if they are equal, a.compareTo(b).",
  "sol": "import java.util.*;\n\nclass Solution {\n  public List<String> frequencySort(String[] words) {\n    Map<String, Integer> count = new HashMap<>();\n    for (String w : words) count.put(w, count.getOrDefault(w, 0) + 1);\n    TreeSet<String> sorted = new TreeSet<>(new Comparator<String>() {\n      public int compare(String a, String b) {\n        int c = Integer.compare(count.get(b), count.get(a));\n        if (c != 0) return c;\n        return a.compareTo(b);\n      }\n    });\n    sorted.addAll(count.keySet());\n    return new ArrayList<>(sorted);\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      String[] words = new String[sc.nextInt()];\n      for (int i = 0; i < words.length; i++) words[i] = sc.next();\n      print(new Solution().frequencySort(words));\n    }\n  }\n}",
  "inputs": [
   "2\n6\napple banana apple cherry banana apple\n3\na a a",
   "2\n4\nb a b a\n4\nz y x w",
   "3\n2\nhello world\n5\nc b a c b\n5\ndog cat dog cat dog",
   "1\n1\nsolo",
   "1\n9\nd d c c b b a a a",
   "2\n3\nab a b\n6\nz z z y y x"
  ],
  "need": [
   [
    "TreeSet",
    "The question asks for a TreeSet."
   ]
  ],
  "expected": [
   "apple banana cherry\na",
   "a b\nw x y z",
   "hello world\nb c a\ndog cat",
   "solo",
   "a b c d",
   "a ab b\nz y x"
  ]
 },
 {
  "n": "S10",
  "stage": "S",
  "kind": "exam10",
  "title": "Union and Intersection of Multiple Sets",
  "q": "Write unionAndIntersection(arrays). It returns one list: first the union (all numbers that are in any array), then the intersection (the numbers that are in every array). Both parts are sorted and without repeats.",
  "io": [
   "t test cases; each has m, then m arrays, each as n and n integers",
   "union and intersection in one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public List<Integer> unionAndIntersection(int[][] arrays) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int[][] arrays = new int[sc.nextInt()][];\n      for (int i = 0; i < arrays.length; i++) arrays[i] = read(sc, sc.nextInt());\n      print(new Solution().unionAndIntersection(arrays));\n    }\n  }\n}",
  "hint": "Two TreeSets. For each array build a set of its numbers: union.addAll(current). The first array starts the intersection, every further one does common.retainAll(current). At the end add both to one list.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public List<Integer> unionAndIntersection(int[][] arrays) {\n    Set<Integer> union = new TreeSet<>(), common = new TreeSet<>();\n    for (int i = 0; i < arrays.length; i++) {\n      Set<Integer> current = new TreeSet<>();\n      for (int x : arrays[i]) current.add(x);\n      union.addAll(current);\n      if (i == 0) common.addAll(current);\n      else common.retainAll(current);\n    }\n    List<Integer> result = new ArrayList<>(union);\n    result.addAll(common);\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(List<?> list) {\n    StringBuilder sb = new StringBuilder();\n    for (Object x : list) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int[][] arrays = new int[sc.nextInt()][];\n      for (int i = 0; i < arrays.length; i++) arrays[i] = read(sc, sc.nextInt());\n      print(new Solution().unionAndIntersection(arrays));\n    }\n  }\n}",
  "inputs": [
   "2\n3\n3\n3 1 2\n3\n2 3 4\n3\n3 2 5\n2\n2\n1 2\n2\n2 3",
   "2\n1\n3\n1 1 1\n2\n2\n1 2\n2\n3 4",
   "2\n3\n1\n5\n1\n5\n1\n5\n2\n2\n1 2\n2\n3 4",
   "1\n3\n2\n9 8\n0\n2\n8 9",
   "1\n2\n4\n1000 1 1000 1\n3\n1 500 1000",
   "1\n4\n3\n7 6 5\n3\n6 5 4\n3\n5 4 3\n2\n5 9"
  ],
  "expected": [
   "1 2 3 4 5 2 3\n1 2 3 2",
   "1 1\n1 2 3 4",
   "5 5\n1 2 3 4",
   "8 9",
   "1 500 1000 1 1000",
   "3 4 5 6 7 9 5"
  ]
 },
 {
  "n": "M1",
  "stage": "M",
  "kind": "exam5",
  "title": "Find the First Non-Repeated Character",
  "q": "Write firstNonRepeatedChar(s). It returns the first character that occurs only once in s. If every character repeats, return the null character '\\0'.",
  "io": [
   "one line of text (up to 10000 characters)",
   "the character, or null"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public char firstNonRepeatedChar(String s) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    char ch = new Solution().firstNonRepeatedChar(sc.nextLine());\n    System.out.println(ch == 0 ? \"null\" : String.valueOf(ch));\n  }\n}",
  "hint": "Count every character in a LinkedHashMap, which keeps the order. Walk through its keys; the first one with count 1 is the answer. After the loop: return '\\0'.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public char firstNonRepeatedChar(String s) {\n    Map<Character, Integer> count = new LinkedHashMap<>();\n    for (char ch : s.toCharArray()) {\n      count.put(ch, count.getOrDefault(ch, 0) + 1);\n    }\n    for (char ch : count.keySet()) {\n      if (count.get(ch) == 1) return ch;\n    }\n    return '\\0';\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    char ch = new Solution().firstNonRepeatedChar(sc.nextLine());\n    System.out.println(ch == 0 ? \"null\" : String.valueOf(ch));\n  }\n}",
  "inputs": [
   "swiss",
   "aabb",
   "programming",
   "z",
   "a1b1a2b",
   "Level level"
  ],
  "expected": [
   "w",
   "null",
   "p",
   "z",
   "2",
   "L"
  ]
 },
 {
  "n": "M2",
  "stage": "M",
  "kind": "exam5",
  "title": "Find all pairs with K difference",
  "q": "The numbers of the array are all different. Write getPairsCount(arr, n, k). It returns how many pairs have the difference k.",
  "io": [
   "t test cases; each has n and k, then n different integers (n up to 100000)",
   "the number of pairs, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static int getPairsCount(int arr[], int n, int k) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt(), k = sc.nextInt();\n      System.out.println(Result.getPairsCount(read(sc, n), n, k));\n    }\n  }\n}",
  "hint": "Put all numbers in a HashSet. For each x ask whether x + k is in the set too. Asking only for x + k, not x - k, counts every pair once.",
  "sol": "import java.util.*;\n\nclass Result {\n  static int getPairsCount(int arr[], int n, int k) {\n    Set<Integer> set = new HashSet<>();\n    for (int x : arr) set.add(x);\n    int pairs = 0;\n    for (int x : arr) {\n      if (set.contains(x + k)) pairs++;\n    }\n    return pairs;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt(), k = sc.nextInt();\n      System.out.println(Result.getPairsCount(read(sc, n), n, k));\n    }\n  }\n}",
  "inputs": [
   "3\n10 7\n1 2 3 4 5 6 7 8 9 10\n5 4\n4 2 3 1 10\n6 27\n10 15 38 22 11 36",
   "1\n1 5\n5",
   "2\n4 1\n4 3 2 1\n3 100\n-50 50 0",
   "1\n5 100000000\n1 2 3 4 5",
   "2\n6 2\n1 3 5 7 9 11\n4 3\n-3 0 3 6",
   "1\n8 10\n30 10 20 0 -10 5 15 -5"
  ],
  "expected": [
   "3\n0\n1",
   "0",
   "3\n1",
   "0",
   "5\n3",
   "6"
  ]
 },
 {
  "n": "M3",
  "stage": "M",
  "kind": "exam5",
  "title": "Find out the winner",
  "q": "Each word in the array is one vote. Write inspectStrings(words). It returns the word with the most votes. If several have the most, return the one that comes last in the alphabet.",
  "io": [
   "n, then n words, one per line (n up to 100000)",
   "the winner"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static String inspectStrings(String[] words) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    String[] words = new String[sc.nextInt()];\n    for (int i = 0; i < words.length; i++) words[i] = sc.next();\n    System.out.println(Result.inspectStrings(words));\n  }\n}",
  "hint": "Count in a HashMap. Walk through the entries and keep the best: take the new one if its count is higher, or if the count is equal and word.compareTo(best) > 0.",
  "sol": "import java.util.*;\n\nclass Result {\n  static String inspectStrings(String[] words) {\n    Map<String, Integer> votes = new HashMap<>();\n    for (String w : words) votes.put(w, votes.getOrDefault(w, 0) + 1);\n    String best = \"\";\n    int most = 0;\n    for (Map.Entry<String, Integer> e : votes.entrySet()) {\n      int v = e.getValue();\n      if (v > most || (v == most && e.getKey().compareTo(best) > 0)) {\n        best = e.getKey();\n        most = v;\n      }\n    }\n    return best;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    String[] words = new String[sc.nextInt()];\n    for (int i = 0; i < words.length; i++) words[i] = sc.next();\n    System.out.println(Result.inspectStrings(words));\n  }\n}",
  "inputs": [
   "6\nAmit\nGirdhar\nAmit\nGirdhar\nGirdhar\nAmit",
   "7\nAmit\nGirdhar\nAmit\nGirdhar\nGirdhar\nAmit\nAmit",
   "1\nzoya",
   "4\nd\nc\nb\na",
   "7\nravi\nasha\nravi\nasha\nom\nom\nom",
   "6\nab\nabc\nab\nabc\na\na"
  ],
  "expected": [
   "Girdhar",
   "Amit",
   "zoya",
   "d",
   "om",
   "abc"
  ]
 },
 {
  "n": "M4",
  "stage": "M",
  "kind": "exam5",
  "title": "Count frequency of each character",
  "q": "Write countFrequency(str). It prints every different character followed by how often it occurs, separated by spaces, in the order in which the characters first appear.",
  "io": [
   "one word in small letters (up to 100000)",
   "for helloworld: h1 e1 l3 o2 w1 r1 d1"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static void countFrequency(String str) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    Result.countFrequency(sc.next());\n  }\n}",
  "hint": "A LinkedHashMap keeps the order of first appearance. The method is void: print inside it with System.out.print(key + \"\" + value + \" \"). Without the \"\" Java would add the char and the number.",
  "sol": "import java.util.*;\n\nclass Result {\n  static void countFrequency(String str) {\n    Map<Character, Integer> count = new LinkedHashMap<>();\n    for (char ch : str.toCharArray()) {\n      count.put(ch, count.getOrDefault(ch, 0) + 1);\n    }\n    for (Map.Entry<Character, Integer> e : count.entrySet()) {\n      System.out.print(e.getKey() + \"\" + e.getValue() + \" \");\n    }\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    Result.countFrequency(sc.next());\n  }\n}",
  "inputs": [
   "codequotient",
   "helloworld",
   "a",
   "zzzyyx",
   "abcabcabcabc",
   "mississippi"
  ],
  "expected": [
   "c1 o2 d1 e2 q1 u1 t2 i1 n1",
   "h1 e1 l3 o2 w1 r1 d1",
   "a1",
   "z3 y2 x1",
   "a4 b4 c4",
   "m1 i4 s4 p2"
  ]
 },
 {
  "n": "M5",
  "stage": "M",
  "kind": "exam5",
  "title": "Kth distinct element",
  "q": "Here a distinct element is one that occurs exactly once in the array. Write kthDistinctElement(arr, N, K). It returns the K-th distinct element from left to right, or 0 if there are fewer than K.",
  "io": [
   "t test cases; each has N, then N integers (up to 100000), then K",
   "the element or 0, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static int kthDistinctElement(int arr[], int N, int K) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      int[] arr = read(sc, n);\n      System.out.println(Result.kthDistinctElement(arr, n, sc.nextInt()));\n    }\n  }\n}",
  "hint": "Two passes. First count everything in a HashMap. Then walk through the array again; each element with count 1 lowers K by one, and when K reaches 0 you have it.",
  "sol": "import java.util.*;\n\nclass Result {\n  static int kthDistinctElement(int arr[], int N, int K) {\n    Map<Integer, Integer> count = new HashMap<>();\n    for (int x : arr) count.put(x, count.getOrDefault(x, 0) + 1);\n    for (int x : arr) {\n      if (count.get(x) == 1) {\n        K--;\n        if (K == 0) return x;\n      }\n    }\n    return 0;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      int[] arr = read(sc, n);\n      System.out.println(Result.kthDistinctElement(arr, n, sc.nextInt()));\n    }\n  }\n}",
  "inputs": [
   "3\n6\n6 11 4 11 9 4\n2\n5\n7 6 7 3 6\n1\n6\n8 5 3 5 5 5\n4",
   "1\n1\n5\n1",
   "2\n4\n2 2 3 3\n1\n4\n4 3 2 1\n4",
   "2\n3\n9 9 9\n3\n3\n9 8 9\n1",
   "1\n7\n1 2 3 1 2 4 5\n2",
   "2\n5\n100000 1 100000 2 3\n3\n2\n1 2\n2"
  ],
  "expected": [
   "9\n3\n0",
   "5",
   "0\n1",
   "0\n8",
   "4",
   "3\n2"
  ]
 },
 {
  "n": "M6",
  "stage": "M",
  "kind": "exam5",
  "title": "Maximum Frequency in a sequence",
  "q": "Write maxFrequency(A, n). It returns the number that occurs most often. If several do, return the smallest of them.",
  "io": [
   "t test cases; each has n, then n integers from 0 to 1000 (n up to 100000)",
   "the number, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static int maxFrequency(int A[], int n) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      System.out.println(Result.maxFrequency(read(sc, n), n));\n    }\n  }\n}",
  "hint": "Count in a TreeMap: its keys come from small to large. Keep the best with > (not >=), then the smaller number wins a tie.",
  "sol": "import java.util.*;\n\nclass Result {\n  static int maxFrequency(int A[], int n) {\n    Map<Integer, Integer> count = new TreeMap<>();\n    for (int x : A) count.put(x, count.getOrDefault(x, 0) + 1);\n    int best = 0, most = 0;\n    for (Map.Entry<Integer, Integer> e : count.entrySet()) {\n      if (e.getValue() > most) {\n        best = e.getKey();\n        most = e.getValue();\n      }\n    }\n    return best;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      System.out.println(Result.maxFrequency(read(sc, n), n));\n    }\n  }\n}",
  "inputs": [
   "3\n7\n2 4 5 2 3 2 4\n6\n1 2 1 1 2 1\n10\n1 1 1 1 1 1 1 1 1 1",
   "2\n4\n5 5 1 1\n1\n0",
   "1\n5\n9 8 7 6 5",
   "1\n8\n1000 1000 999 999 3 3 4 4",
   "2\n3\n0 1 1\n3\n0 0 1",
   "1\n9\n10 20 30 20 10 30 30 40 10"
  ],
  "expected": [
   "2\n1\n1",
   "1\n0",
   "5",
   "3",
   "1\n0",
   "10"
  ]
 },
 {
  "n": "M7",
  "stage": "M",
  "kind": "exam5",
  "title": "Pair with the given sum",
  "q": "The array is sorted. Write pairSum(arr, n, k). It returns true if two elements at different positions add up to k, otherwise false.",
  "io": [
   "t test cases; each has n, then n integers (n up to 100000), then k",
   "Found or Not Found, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static boolean pairSum(int arr[], int n, int k) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      int[] arr = read(sc, n);\n      System.out.println(Result.pairSum(arr, n, sc.nextInt()) ? \"Found\" : \"Not Found\");\n    }\n  }\n}",
  "hint": "The HashSet way: for each x, was k - x seen before? Or use that the array is sorted: one index at each end; if the sum is too small move the left one, if it is too large move the right one.",
  "sol": "import java.util.*;\n\nclass Result {\n  static boolean pairSum(int arr[], int n, int k) {\n    int left = 0, right = n - 1;\n    while (left < right) {\n      int sum = arr[left] + arr[right];\n      if (sum == k) return true;\n      if (sum < k) left++;\n      else right--;\n    }\n    return false;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      int[] arr = read(sc, n);\n      System.out.println(Result.pairSum(arr, n, sc.nextInt()) ? \"Found\" : \"Not Found\");\n    }\n  }\n}",
  "inputs": [
   "2\n5\n1 3 4 6 7\n9\n6\n-3 -1 4 5 7 12\n7",
   "2\n1\n5\n10\n2\n5 5\n10",
   "2\n4\n1 2 3 4\n8\n4\n1 2 3 4\n7",
   "1\n5\n-1000000000 -5 0 5 1000000000\n0",
   "2\n3\n1 4 9\n8\n3\n-9 -4 -1\n-5",
   "1\n8\n1 1 2 3 5 8 13 21\n34"
  ],
  "expected": [
   "Found\nNot Found",
   "Not Found\nFound",
   "Not Found\nFound",
   "Found",
   "Not Found\nFound",
   "Found"
  ]
 },
 {
  "n": "M8",
  "stage": "M",
  "kind": "exam10",
  "title": "Array Pair Sum Divisibility Problem",
  "q": "The array has an even number of elements. Write isArrayDivisibleInPairs(a, n, k). It returns 1 if all elements can be put into pairs so that the sum of every pair is divisible by k, otherwise 0.",
  "io": [
   "n, then n integers (up to 100000), then k",
   "1 or 0"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static int isArrayDivisibleInPairs(int a[], int n, int k) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    int[] a = read(sc, n);\n    System.out.println(Result.isArrayDivisibleInPairs(a, n, sc.nextInt()));\n  }\n}",
  "hint": "Only the remainders x % k matter. Remainder r needs a partner with remainder k - r, so both must occur equally often. Remainder 0 pairs with itself, and so does k / 2: those must occur an even number of times. Count the remainders in a HashMap. Compare counts with equals, not ==.",
  "sol": "import java.util.*;\n\nclass Result {\n  static int isArrayDivisibleInPairs(int a[], int n, int k) {\n    Map<Integer, Integer> count = new HashMap<>();\n    for (int x : a) {\n      int r = x % k;\n      count.put(r, count.getOrDefault(r, 0) + 1);\n    }\n    for (int r : count.keySet()) {\n      int c = count.get(r);\n      if (r == 0 || 2 * r == k) {\n        if (c % 2 != 0) return 0;\n      } else {\n        int partner = count.getOrDefault(k - r, 0);\n        if (c != partner) return 0;\n      }\n    }\n    return 1;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    int[] a = read(sc, n);\n    System.out.println(Result.isArrayDivisibleInPairs(a, n, sc.nextInt()));\n  }\n}",
  "inputs": [
   "4\n8 4 5 7\n4",
   "4\n1 2 3 4\n7",
   "2\n3 3\n6",
   "6\n9 7 5 3 1 1\n6",
   "4\n2 2 2 4\n4",
   "2\n5 8\n1"
  ],
  "expected": [
   "1",
   "0",
   "1",
   "0",
   "0",
   "1"
  ]
 },
 {
  "n": "M9",
  "stage": "M",
  "kind": "exam10",
  "title": "Largest subarray with 0 (ZERO) sum",
  "q": "Write largSubArray(ar, n). It returns the length of the longest run of neighbouring elements whose sum is 0, or -1 if there is none.",
  "io": [
   "n, then n integers",
   "the length or -1"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static int largSubArray(int ar[], int n) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    System.out.println(Result.largSubArray(read(sc, n), n));\n  }\n}",
  "hint": "Keep a running sum. If the running sum has the same value at two positions, everything between them adds up to 0. So store in a HashMap the first position of each sum, starting with sum 0 at position -1. When a sum comes back, i - first position is a length.",
  "sol": "import java.util.*;\n\nclass Result {\n  static int largSubArray(int ar[], int n) {\n    Map<Integer, Integer> first = new HashMap<>();\n    first.put(0, -1);\n    int sum = 0, best = -1;\n    for (int i = 0; i < n; i++) {\n      sum += ar[i];\n      if (first.containsKey(sum)) best = Math.max(best, i - first.get(sum));\n      else first.put(sum, i);\n    }\n    return best;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    System.out.println(Result.largSubArray(read(sc, n), n));\n  }\n}",
  "inputs": [
   "8\n11 2 -2 10 1 -4 -7 19",
   "3\n1 2 3",
   "4\n1 -1 2 -2",
   "1\n0",
   "6\n5 0 0 0 7 0",
   "7\n3 4 -7 1 2 -3 9"
  ],
  "expected": [
   "6",
   "-1",
   "4",
   "1",
   "3",
   "6"
  ]
 },
 {
  "n": "Q1",
  "stage": "Q",
  "kind": "exam5",
  "title": "Reverse a given queue",
  "q": "Write reverseQueue(q). It turns the order of the queue around. The queue is the small class QueueArray below, not one from java.util.",
  "io": [
   "t test cases; each has n (up to 100), then n integers in the order they join",
   "the reversed queue, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass QueueArray {\n  int SIZE = 100;\n  int front = -1;\n  int rear = -1;\n  int array[] = new int[SIZE];\n\n  void enqueue(int item) {\n    if (front == -1) front = 0;\n    array[++rear] = item;\n  }\n\n  void dequeue() {\n    if (front == rear) front = rear = -1;\n    else front++;\n  }\n}\n\nclass Result {\n  static void reverseQueue(QueueArray q) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      QueueArray q = new QueueArray();\n      int n = sc.nextInt();\n      for (int i = 0; i < n; i++) q.enqueue(sc.nextInt());\n      Result.reverseQueue(q);\n      StringBuilder sb = new StringBuilder();\n      for (int i = q.front; i >= 0 && i <= q.rear; i++) sb.append(q.array[i]).append(\" \");\n      System.out.println(sb.toString().trim());\n    }\n  }\n}",
  "hint": "Take out everything from the front and push it on a stack, then put it back with enqueue. dequeue() returns nothing here, so read q.array[q.front] first. The queue is empty when front is -1.",
  "sol": "import java.util.*;\n\nclass QueueArray {\n  int SIZE = 100;\n  int front = -1;\n  int rear = -1;\n  int array[] = new int[SIZE];\n\n  void enqueue(int item) {\n    if (front == -1) front = 0;\n    array[++rear] = item;\n  }\n\n  void dequeue() {\n    if (front == rear) front = rear = -1;\n    else front++;\n  }\n}\n\nclass Result {\n  static void reverseQueue(QueueArray q) {\n    Deque<Integer> stack = new ArrayDeque<>();\n    while (q.front != -1) {\n      stack.push(q.array[q.front]);\n      q.dequeue();\n    }\n    while (!stack.isEmpty()) q.enqueue(stack.pop());\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      QueueArray q = new QueueArray();\n      int n = sc.nextInt();\n      for (int i = 0; i < n; i++) q.enqueue(sc.nextInt());\n      Result.reverseQueue(q);\n      StringBuilder sb = new StringBuilder();\n      for (int i = q.front; i >= 0 && i <= q.rear; i++) sb.append(q.array[i]).append(\" \");\n      System.out.println(sb.toString().trim());\n    }\n  }\n}",
  "inputs": [
   "2\n4\n1 2 3 4\n5\n10 20 30 50 40",
   "1\n3\n5 6 7",
   "2\n2\n1 2\n3\n9 9 1",
   "1\n10\n1 2 3 4 5 6 7 8 9 10",
   "1\n4\n-1 0 -1 5",
   "3\n2\n8 7\n2\n6 5\n2\n4 3"
  ],
  "expected": [
   "4 3 2 1\n40 50 30 20 10",
   "7 6 5",
   "2 1\n1 9 9",
   "10 9 8 7 6 5 4 3 2 1",
   "5 -1 0 -1",
   "7 8\n5 6\n3 4"
  ]
 },
 {
  "n": "Q2",
  "stage": "Q",
  "kind": "exam5",
  "title": "Connect the sticks of different lengths with minimum cost",
  "q": "Joining two sticks costs the sum of their lengths, and gives one stick of that length. Write connectCost(lengths, n). It returns the lowest total cost to join all sticks into one.",
  "io": [
   "t test cases; each has n, then n lengths (n up to 100000)",
   "the lowest cost, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static int connectCost(int lengths[], int n) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      System.out.println(Result.connectCost(read(sc, n), n));\n    }\n  }\n}",
  "hint": "Always join the two shortest. A PriorityQueue gives you the shortest with poll(). While more than one stick is left: take two, add their sum to the cost, put the sum back.",
  "sol": "import java.util.*;\n\nclass Result {\n  static int connectCost(int lengths[], int n) {\n    PriorityQueue<Integer> sticks = new PriorityQueue<>();\n    for (int x : lengths) sticks.add(x);\n    int cost = 0;\n    while (sticks.size() > 1) {\n      int joined = sticks.poll() + sticks.poll();\n      cost += joined;\n      sticks.add(joined);\n    }\n    return cost;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      System.out.println(Result.connectCost(read(sc, n), n));\n    }\n  }\n}",
  "inputs": [
   "2\n3\n3 6 1\n4\n4 2 3 6",
   "1\n1\n7",
   "2\n2\n5 5\n5\n1 1 1 1 1",
   "1\n6\n1000 1 1000 1 1000 1",
   "1\n8\n8 7 6 5 4 3 2 1",
   "2\n3\n10 20 30\n4\n2 2 3 3"
  ],
  "expected": [
   "14\n29",
   "0",
   "10\n12",
   "6011",
   "102",
   "90\n20"
  ]
 },
 {
  "n": "Q3",
  "stage": "Q",
  "kind": "exam5",
  "title": "Connect the rods for maximum reward",
  "q": "Joining two rods earns the sum of their lengths, and gives one rod of that length. Write maxReward(lengths, n). It returns the highest total you can earn by joining all rods into one.",
  "io": [
   "t test cases; each has n, then n lengths (n up to 100000)",
   "the highest reward, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Result {\n  static long maxReward(int lengths[], int n) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      System.out.println(Result.maxReward(read(sc, n), n));\n    }\n  }\n}",
  "hint": "The opposite of the sticks: always join the two longest. Use a PriorityQueue with Collections.reverseOrder(). The total can be very large, so it must be a long.",
  "sol": "import java.util.*;\n\nclass Result {\n  static long maxReward(int lengths[], int n) {\n    PriorityQueue<Integer> rods = new PriorityQueue<>(Collections.reverseOrder());\n    for (int x : lengths) rods.add(x);\n    long reward = 0;\n    while (rods.size() > 1) {\n      int joined = rods.poll() + rods.poll();\n      reward += joined;\n      rods.add(joined);\n    }\n    return reward;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt();\n      System.out.println(Result.maxReward(read(sc, n), n));\n    }\n  }\n}",
  "inputs": [
   "2\n3\n3 6 1\n4\n4 2 3 6",
   "1\n1\n7",
   "2\n2\n5 5\n5\n1 1 1 1 1",
   "1\n6\n1000 1 1000 1 1000 1",
   "1\n8\n1 2 3 4 5 6 7 8",
   "2\n3\n10 20 30\n4\n2 2 3 3"
  ],
  "expected": [
   "19\n38",
   "0",
   "10\n14",
   "14006",
   "196",
   "110\n24"
  ]
 },
 {
  "n": "Q4",
  "stage": "Q",
  "kind": "exam5",
  "title": "Conveyor Belt Product Reverser",
  "q": "Products wait in a queue, given as an array from front to rear. Write reverseQueue(arr). It returns a new array with the products in reverse order. Use a stack.",
  "io": [
   "n, then n integers",
   "the reversed queue in one line"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int[] reverseQueue(int[] arr) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    print(new Solution().reverseQueue(read(sc, sc.nextInt())));\n  }\n}",
  "hint": "Push every element on an ArrayDeque, then pop them one by one into the result: last in, first out.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int[] reverseQueue(int[] arr) {\n    Deque<Integer> stack = new ArrayDeque<>();\n    for (int x : arr) stack.push(x);\n    int[] result = new int[arr.length];\n    for (int i = 0; i < result.length; i++) result[i] = stack.pop();\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    print(new Solution().reverseQueue(read(sc, sc.nextInt())));\n  }\n}",
  "inputs": [
   "5\n1 2 3 4 5",
   "3\n10 20 30",
   "1\n7",
   "2\n-1 -2",
   "6\n4 4 5 5 6 6",
   "8\n100000 -100000 0 1 2 3 4 5"
  ],
  "expected": [
   "5 4 3 2 1",
   "30 20 10",
   "7",
   "-2 -1",
   "6 6 5 5 4 4",
   "5 4 3 2 1 0 -100000 100000"
  ]
 },
 {
  "n": "Q5",
  "stage": "Q",
  "kind": "exam10",
  "title": "Design Phone Directory",
  "q": "Write the class PhoneDirectory. The constructor makes the numbers 0 to maxNumbers - 1 free. get() gives out the number that has been free the longest, or -1 if none is free. check(number) tells whether a number is free. release(number) makes it free again; it then waits behind the other free numbers. All of them should be quick.",
  "io": [
   "maxNumbers, then one command per line: get, check x or release x",
   "one line for every get and every check"
  ],
  "start": "import java.util.*;\n\nclass PhoneDirectory {\n  public PhoneDirectory(int maxNumbers) {\n    // Write your code here\n  }\n\n  public int get() {\n    // Write your code here\n  }\n\n  public boolean check(int number) {\n    // Write your code here\n  }\n\n  public void release(int number) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    PhoneDirectory d = new PhoneDirectory(sc.nextInt());\n    while (sc.hasNext()) {\n      String cmd = sc.next();\n      if (cmd.equals(\"get\")) System.out.println(d.get());\n      else if (cmd.equals(\"check\")) System.out.println(d.check(sc.nextInt()));\n      else d.release(sc.nextInt());\n    }\n  }\n}",
  "hint": "Two fields: a Queue<Integer> for the order in which numbers are given out, and a HashSet<Integer> of the free numbers for check(). Change both together. In release, add to the queue only if the number was not free already.",
  "sol": "import java.util.*;\n\nclass PhoneDirectory {\n  private Queue<Integer> waiting = new LinkedList<>();\n  private Set<Integer> free = new HashSet<>();\n\n  public PhoneDirectory(int maxNumbers) {\n    for (int i = 0; i < maxNumbers; i++) {\n      waiting.offer(i);\n      free.add(i);\n    }\n  }\n\n  public int get() {\n    if (waiting.isEmpty()) return -1;\n    int number = waiting.poll();\n    free.remove(number);\n    return number;\n  }\n\n  public boolean check(int number) {\n    return free.contains(number);\n  }\n\n  public void release(int number) {\n    if (free.add(number)) waiting.offer(number);\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    PhoneDirectory d = new PhoneDirectory(sc.nextInt());\n    while (sc.hasNext()) {\n      String cmd = sc.next();\n      if (cmd.equals(\"get\")) System.out.println(d.get());\n      else if (cmd.equals(\"check\")) System.out.println(d.check(sc.nextInt()));\n      else d.release(sc.nextInt());\n    }\n  }\n}",
  "inputs": [
   "3\nget\nget\ncheck 0\ncheck 2\nrelease 0\nget\ncheck 0",
   "1\nget\nget\nrelease 0\nget",
   "2\ncheck 0\ncheck 1\nget\ncheck 0",
   "2\nrelease 1\nget\nget\nget",
   "3\nget\nget\nget\nrelease 2\nrelease 0\nrelease 2\nget\nget\nget",
   "4\nget\nrelease 0\nget\nget\nget\nget\ncheck 3"
  ],
  "expected": [
   "0\n1\nfalse\ntrue\n2\ntrue",
   "0\n-1\n0",
   "true\ntrue\n0\nfalse",
   "0\n1\n-1",
   "0\n1\n2\n2\n0\n-1",
   "0\n1\n2\n3\n0\nfalse"
  ]
 },
 {
  "n": "Q6",
  "stage": "Q",
  "kind": "exam5",
  "title": "Generate Binary Numbers using Queue",
  "q": "Write generateBinaryNumbers(n). It returns the binary numbers of 1 to n as strings. Use a queue: start with \"1\"; take the front out, keep it, and put front + \"0\" and front + \"1\" at the end.",
  "io": [
   "n (up to 10000)",
   "the n binary numbers in one line"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public String[] generateBinaryNumbers(int n) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    System.out.println(String.join(\" \", new Solution().generateBinaryNumbers(sc.nextInt())));\n  }\n}",
  "hint": "Queue<String> q = new LinkedList<>(). Loop n times: poll, store in the result array, offer the two children.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public String[] generateBinaryNumbers(int n) {\n    String[] result = new String[n];\n    Queue<String> queue = new LinkedList<>();\n    queue.offer(\"1\");\n    for (int i = 0; i < n; i++) {\n      String s = queue.poll();\n      result[i] = s;\n      queue.offer(s + \"0\");\n      queue.offer(s + \"1\");\n    }\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    System.out.println(String.join(\" \", new Solution().generateBinaryNumbers(sc.nextInt())));\n  }\n}",
  "inputs": [
   "5",
   "3",
   "1",
   "2",
   "16",
   "33"
  ],
  "expected": [
   "1 10 11 100 101",
   "1 10 11",
   "1",
   "1 10",
   "1 10 11 100 101 110 111 1000 1001 1010 1011 1100 1101 1110 1111 10000",
   "1 10 11 100 101 110 111 1000 1001 1010 1011 1100 1101 1110 1111 10000 10001 10010 10011 10100 10101 10110 10111 11000 11001 11010 11011 11100 11101 11110 11111 100000 100001"
  ]
 },
 {
  "n": "Q7",
  "stage": "Q",
  "kind": "exam5",
  "title": "K-th Largest Element in an Array",
  "q": "Write findKthLargest(nums, k). It returns the k-th largest element; repeated values count one by one. Use a PriorityQueue that never holds more than k numbers.",
  "io": [
   "n and k, then n integers (n up to 100000)",
   "the k-th largest element"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int findKthLargest(int[] nums, int k) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), k = sc.nextInt();\n    System.out.println(new Solution().findKthLargest(read(sc, n), k));\n  }\n}",
  "hint": "A normal PriorityQueue has the smallest on top. Add each number; if the size is above k, poll() throws away the smallest. At the end the k largest are left, and peek() is the smallest of them.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int findKthLargest(int[] nums, int k) {\n    PriorityQueue<Integer> heap = new PriorityQueue<>();\n    for (int x : nums) {\n      heap.add(x);\n      if (heap.size() > k) heap.poll();\n    }\n    return heap.peek();\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), k = sc.nextInt();\n    System.out.println(new Solution().findKthLargest(read(sc, n), k));\n  }\n}",
  "inputs": [
   "6 2\n3 2 1 5 6 4",
   "9 4\n3 2 3 1 2 4 5 5 6",
   "1 1\n1",
   "5 5\n10 -10 0 5 -5",
   "4 2\n7 7 7 1",
   "8 3\n-1 -2 -3 -4 -5 -6 -7 -8"
  ],
  "need": [
   [
    "PriorityQueue",
    "The question asks for a PriorityQueue."
   ]
  ],
  "expected": [
   "5",
   "4",
   "1",
   "-10",
   "7",
   "-3"
  ]
 },
 {
  "n": "Q8",
  "stage": "Q",
  "kind": "exam5",
  "title": "K-th Smallest Element",
  "q": "Write findKthSmallest(nums, k). It returns the k-th smallest element; repeated values count one by one. Use a PriorityQueue with the largest on top that never holds more than k numbers.",
  "io": [
   "n and k, then n integers (n up to 100000)",
   "the k-th smallest element"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int findKthSmallest(int[] nums, int k) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), k = sc.nextInt();\n    System.out.println(new Solution().findKthSmallest(read(sc, n), k));\n  }\n}",
  "hint": "new PriorityQueue<>(Collections.reverseOrder()) has the largest on top. Add each number; if the size is above k, poll() throws away the largest. peek() is the answer.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int findKthSmallest(int[] nums, int k) {\n    PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());\n    for (int x : nums) {\n      heap.add(x);\n      if (heap.size() > k) heap.poll();\n    }\n    return heap.peek();\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), k = sc.nextInt();\n    System.out.println(new Solution().findKthSmallest(read(sc, n), k));\n  }\n}",
  "inputs": [
   "6 2\n3 2 1 5 6 4",
   "9 4\n3 2 3 1 2 4 5 5 6",
   "1 1\n1",
   "5 5\n10 -10 0 5 -5",
   "4 2\n7 1 1 1",
   "8 3\n-1 -2 -3 -4 -5 -6 -7 -8"
  ],
  "need": [
   [
    "PriorityQueue",
    "The question asks for a PriorityQueue."
   ]
  ],
  "expected": [
   "2",
   "3",
   "1",
   "10",
   "1",
   "-6"
  ]
 },
 {
  "n": "Q9",
  "stage": "Q",
  "kind": "exam5",
  "title": "Library Book Return Queue",
  "q": "A queue of books is given as an array, front first. Write reverseKElements(arr, k). It turns around the order of the first k books; the others stay where they are.",
  "io": [
   "t test cases; each has n and k (1 to n), then n integers",
   "the new queue, one line per test case"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int[] reverseKElements(int[] arr, int k) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt(), k = sc.nextInt();\n      print(new Solution().reverseKElements(read(sc, n), k));\n    }\n  }\n}",
  "hint": "Push the first k on a stack and pop them back into places 0 to k - 1. Or swap with two indexes: i = 0 and j = k - 1, until they meet.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int[] reverseKElements(int[] arr, int k) {\n    Deque<Integer> stack = new ArrayDeque<>();\n    for (int i = 0; i < k; i++) stack.push(arr[i]);\n    for (int i = 0; i < k; i++) arr[i] = stack.pop();\n    return arr;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int t = sc.nextInt();\n    while (t-- > 0) {\n      int n = sc.nextInt(), k = sc.nextInt();\n      print(new Solution().reverseKElements(read(sc, n), k));\n    }\n  }\n}",
  "inputs": [
   "2\n4 2\n1 2 3 4\n5 3\n10 20 30 40 50",
   "1\n3 3\n7 8 9",
   "1\n5 1\n100 200 300 400 500",
   "2\n1 1\n4\n2 2\n1 2",
   "1\n6 5\n1 2 3 4 5 6",
   "1\n8 4\n9 9 8 8 7 7 6 6"
  ],
  "expected": [
   "2 1 3 4\n30 20 10 40 50",
   "9 8 7",
   "100 200 300 400 500",
   "4\n2 1",
   "5 4 3 2 1 6",
   "8 8 9 9 7 7 6 6"
  ]
 },
 {
  "n": "Q10",
  "stage": "Q",
  "kind": "exam10",
  "title": "Merge K Sorted Arrays",
  "q": "Write mergeKArrays(arrays). Every array is already sorted. It returns one sorted array with all elements. Use a PriorityQueue that holds the next element of each array.",
  "io": [
   "k, then k arrays, each as its size (can be 0) and its elements",
   "the merged array in one line; an empty line if there is nothing"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int[] mergeKArrays(int[][] arrays) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int[][] arrays = new int[sc.nextInt()][];\n    for (int i = 0; i < arrays.length; i++) arrays[i] = read(sc, sc.nextInt());\n    print(new Solution().mergeKArrays(arrays));\n  }\n}",
  "hint": "Put int[] { value, array number, position } in the queue, ordered by value. Start with the first element of every array that is not empty. Take the smallest out, write it to the result, and put in the next element of the same array.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int[] mergeKArrays(int[][] arrays) {\n    PriorityQueue<int[]> heap = new PriorityQueue<>(new Comparator<int[]>() {\n      public int compare(int[] a, int[] b) {\n        return Integer.compare(a[0], b[0]);\n      }\n    });\n    int total = 0;\n    for (int i = 0; i < arrays.length; i++) {\n      total += arrays[i].length;\n      if (arrays[i].length > 0) heap.add(new int[] { arrays[i][0], i, 0 });\n    }\n    int[] result = new int[total];\n    for (int k = 0; k < total; k++) {\n      int[] top = heap.poll();\n      result[k] = top[0];\n      int from = top[1], next = top[2] + 1;\n      if (next < arrays[from].length) heap.add(new int[] { arrays[from][next], from, next });\n    }\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int[][] arrays = new int[sc.nextInt()][];\n    for (int i = 0; i < arrays.length; i++) arrays[i] = read(sc, sc.nextInt());\n    print(new Solution().mergeKArrays(arrays));\n  }\n}",
  "inputs": [
   "3\n3\n1 4 5\n3\n1 3 4\n2\n2 6",
   "1\n0\n",
   "2\n2\n1 2\n1\n3",
   "0",
   "4\n1\n9\n0\n\n2\n-5 10\n3\n-7 -6 100",
   "3\n2\n1 1\n2\n1 1\n2\n0 2"
  ],
  "need": [
   [
    "PriorityQueue",
    "The question asks for a PriorityQueue."
   ]
  ],
  "expected": [
   "1 1 2 3 4 4 5 6",
   "",
   "1 2 3",
   "",
   "-7 -6 -5 9 10 100",
   "0 1 1 1 1 2"
  ]
 },
 {
  "n": "Q11",
  "stage": "Q",
  "kind": "exam5",
  "title": "Merge Two Sorted Arrays using Heap",
  "q": "Write mergeSortedArrays(arr1, arr2). Both arrays are sorted. It returns one sorted array with all elements. Use a PriorityQueue.",
  "io": [
   "n1 and n1 integers, then n2 and n2 integers (a size can be 0)",
   "the merged array in one line"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int[] mergeSortedArrays(int[] arr1, int[] arr2) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    print(new Solution().mergeSortedArrays(read(sc, sc.nextInt()), read(sc, sc.nextInt())));\n  }\n}",
  "hint": "The simple way: add all elements of both arrays to a PriorityQueue and poll() them one after the other into the result.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int[] mergeSortedArrays(int[] arr1, int[] arr2) {\n    PriorityQueue<Integer> heap = new PriorityQueue<>();\n    for (int x : arr1) heap.add(x);\n    for (int x : arr2) heap.add(x);\n    int[] result = new int[arr1.length + arr2.length];\n    for (int i = 0; i < result.length; i++) result[i] = heap.poll();\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    print(new Solution().mergeSortedArrays(read(sc, sc.nextInt()), read(sc, sc.nextInt())));\n  }\n}",
  "inputs": [
   "3\n1 3 5\n4\n2 4 6 8",
   "2\n10 20\n3\n5 15 25",
   "0\n\n1\n7",
   "2\n-5 -5\n0\n",
   "3\n1 1 1\n3\n1 1 2",
   "4\n-100000 0 1 100000\n3\n-1 0 99999"
  ],
  "need": [
   [
    "PriorityQueue",
    "The question asks for a PriorityQueue."
   ]
  ],
  "expected": [
   "1 2 3 4 5 6 8",
   "5 10 15 20 25",
   "7",
   "-5 -5",
   "1 1 1 1 1 2",
   "-100000 -1 0 0 1 99999 100000"
  ]
 },
 {
  "n": "Q12",
  "stage": "Q",
  "kind": "exam5",
  "title": "Mirror Image Queue",
  "q": "Write mirrorQueue(arr). It returns the names of the queue followed by the same names in reverse order.",
  "io": [
   "n, then n words, one per line",
   "the mirrored queue in one line"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public String[] mirrorQueue(String[] arr) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    String[] arr = new String[sc.nextInt()];\n    for (int i = 0; i < arr.length; i++) arr[i] = sc.next();\n    System.out.println(String.join(\" \", new Solution().mirrorQueue(arr)));\n  }\n}",
  "hint": "The result has 2 * n places. Name i goes to place i and also to place 2 * n - 1 - i.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public String[] mirrorQueue(String[] arr) {\n    int n = arr.length;\n    String[] result = new String[2 * n];\n    for (int i = 0; i < n; i++) {\n      result[i] = arr[i];\n      result[2 * n - 1 - i] = arr[i];\n    }\n    return result;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    String[] arr = new String[sc.nextInt()];\n    for (int i = 0; i < arr.length; i++) arr[i] = sc.next();\n    System.out.println(String.join(\" \", new Solution().mirrorQueue(arr)));\n  }\n}",
  "inputs": [
   "2\nCode\nQuotient",
   "1\nHello",
   "3\nA\nB\nC",
   "2\nx\nx",
   "4\n1\n2\n3\n4",
   "5\nred\nblue\nred\ngreen\npink"
  ],
  "expected": [
   "Code Quotient Quotient Code",
   "Hello Hello",
   "A B C C B A",
   "x x x x",
   "1 2 3 4 4 3 2 1",
   "red blue red green pink pink green red blue red"
  ]
 },
 {
  "n": "Q13",
  "stage": "Q",
  "kind": "exam5",
  "title": "Reverse First K Elements of Queue",
  "q": "People wait in a queue, given as an array, front first. Write reverseFirstK(queue, k). It turns around the order of the first k people and returns the array. k can be 0. Use a stack.",
  "io": [
   "n and k (0 to n), then n integers",
   "the new queue in one line"
  ],
  "start": "import java.util.*;\n\nclass Solution {\n  public int[] reverseFirstK(int[] queue, int k) {\n    // Write your code here\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), k = sc.nextInt();\n    print(new Solution().reverseFirstK(read(sc, n), k));\n  }\n}",
  "hint": "Push the first k elements on an ArrayDeque, then pop them into places 0 to k - 1. With k = 0 both loops simply do nothing.",
  "sol": "import java.util.*;\n\nclass Solution {\n  public int[] reverseFirstK(int[] queue, int k) {\n    Deque<Integer> stack = new ArrayDeque<>();\n    for (int i = 0; i < k; i++) stack.push(queue[i]);\n    for (int i = 0; i < k; i++) queue[i] = stack.pop();\n    return queue;\n  }\n}\n\n// This part reads the input and prints the result. Leave it as it is.\npublic class Main {\n  static int[] read(Scanner sc, int n) {\n    int[] a = new int[n];\n    for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n    return a;\n  }\n\n  static void print(int[] a) {\n    StringBuilder sb = new StringBuilder();\n    for (int x : a) sb.append(x).append(\" \");\n    System.out.println(sb.toString().trim());\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt(), k = sc.nextInt();\n    print(new Solution().reverseFirstK(read(sc, n), k));\n  }\n}",
  "inputs": [
   "5 3\n1 2 3 4 5",
   "3 2\n10 20 30",
   "3 0\n1 2 3",
   "1 1\n5",
   "4 4\n1 2 3 4",
   "7 6\n-1 -2 -3 -4 -5 -6 -7"
  ],
  "expected": [
   "3 2 1 4 5",
   "20 10 30",
   "1 2 3",
   "5",
   "4 3 2 1",
   "-6 -5 -4 -3 -2 -1 -7"
  ]
 }
];
// The harness that runs all test cases in one go (tools/harness.java).
window.HARNESS = "import java.io.*;\nimport java.lang.reflect.*;\nimport java.net.*;\nimport java.util.*;\n\n// Named A0 because the online runner starts the first class (in name order) that has a main method.\n// Runs the student's Main once per test case: fresh classes, its own input, its own output.\n// stdin: one base64 line per case. stdout: \"---CASE k---\", the output, \"---ERR k---\", the error text (if any).\nclass A0 {\n    static class Case extends ThreadGroup {\n        final ByteArrayOutputStream out = new ByteArrayOutputStream();\n        final StringBuffer err = new StringBuffer();\n        Case() { super(\"main\"); }\n        public void uncaughtException(Thread t, Throwable e) {\n            StringBuilder s = new StringBuilder(\"Exception in thread \\\"\" + t.getName() + \"\\\" \" + e);\n            for (StackTraceElement f : e.getStackTrace())\n                if (\"Main.java\".equals(f.getFileName())) s.append(\"\\n    at line \").append(f.getLineNumber()).append(\" (\").append(f.getClassName()).append('.').append(f.getMethodName()).append(')');\n            err.append(s).append('\\n');\n        }\n    }\n    // System.out is shared, so each write goes to the test case that the printing thread belongs to.\n    static class Route extends OutputStream {\n        public void write(int b) { write(new byte[] { (byte) b }, 0, 1); }\n        public void write(byte[] b, int off, int len) {\n            for (ThreadGroup g = Thread.currentThread().getThreadGroup(); g != null; g = g.getParent())\n                if (g instanceof Case) { ByteArrayOutputStream o = ((Case) g).out; if (o.size() < 20000) o.write(b, off, len); return; }\n        }\n    }\n    static boolean busy(ThreadGroup g) {\n        Thread[] ts = new Thread[g.activeCount() + 20];\n        int n = g.enumerate(ts);\n        for (int i = 0; i < n; i++) if (ts[i].isAlive() && !ts[i].isDaemon()) return true;\n        return false;\n    }\n    public static void main(String[] a) throws Exception {\n        PrintStream real = System.out;\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        URL dir = A0.class.getProtectionDomain().getCodeSource().getLocation();\n        System.setOut(new PrintStream(new Route(), true));\n        System.setErr(new PrintStream(OutputStream.nullOutputStream()));\n        String line;\n        for (int k = 1; (line = in.readLine()) != null; k++) {\n            System.setIn(new ByteArrayInputStream(Base64.getDecoder().decode(line.trim())));\n            Case g = new Case();\n            ClassLoader cl = new URLClassLoader(new URL[] { dir }, ClassLoader.getPlatformClassLoader());\n            Thread t = new Thread(g, () -> {\n                try {\n                    Method m = Class.forName(\"Main\", true, cl).getMethod(\"main\", String[].class);\n                    m.setAccessible(true);\n                    m.invoke(null, (Object) new String[0]);\n                } catch (InvocationTargetException e) { g.uncaughtException(Thread.currentThread(), e.getCause()); }\n                catch (ReflectiveOperationException e) { g.err.append(\"No method \\\"public static void main(String[] args)\\\" found in class Main.\"); }\n            }, \"main\");\n            t.setContextClassLoader(cl);\n            t.start();\n            long end = System.currentTimeMillis() + 4000;\n            while (busy(g) && System.currentTimeMillis() < end) Thread.sleep(2);\n            boolean late = busy(g);\n            if (late) g.err.append(\"Time limit: your program was still running after 4 seconds. Look for a loop that never ends or a thread that never finishes.\");\n            real.print(\"---CASE \" + k + \"---\\n\" + g.out.toString() + \"\\n---ERR \" + k + \"---\\n\" + g.err + \"\\n\");\n            real.flush();\n            if (late) break;\n        }\n        Runtime.getRuntime().halt(0);\n    }\n}\n";
