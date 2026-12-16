// Coding steps, topics 1 to 3. One source per step: the model solution, with the student's part marked.
//   «code»        -> ____ in the starter
//   «code¦other»  -> `other` in the starter (a bug to fix, or a comment where code is to be written)
// S(id, kind, title, task, [input, output], lesson [text, pattern], hint, code, inputs, must-use rules)
const R = String.raw;
module.exports = (T, S) => {
T('lists', '16-19', 'Lists and sets', 'ArrayList, LinkedList, HashSet, LinkedHashSet, TreeSet');

S('A1', 'gap', 'Your first ArrayList', 'Read n names, store them in an ArrayList, then print how many there are and the first name.',
  ['n, then n names, one per line', 'the size, then the first name'],
  ['An ArrayList is an array that grows by itself. add() puts an item at the end, get(i) reads the item at position i (counting from 0), size() tells how many items there are.', 'List<String> list = new ArrayList<>();\nlist.add("pen");\nlist.get(0);     // "pen"\nlist.size();     // 1'],
  'The three words you need are add, size and get.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<String> names = new ArrayList<>();
    for (int i = 0; i < n; i++) {
      names.«add»(sc.next());
    }
    System.out.println(names.«size»());
    System.out.println(names.get(«0»));
  }
}`, ['3\nAsha\nRavi\nMeera', '1\nZoya', '4\nTom\nTom\nTom\nJim', '2\nbat\nant', '5\na\nb\nc\nd\ne', '3\nx\ny\nz']);

S('A2', 'gap', 'Remove by position, remove by value', 'Read n numbers into a list. Remove the item at position p, then remove the value v. Print the list.',
  ['n, then n integers, then p, then v (v is always still in the list)', 'the list, printed with println'],
  ['remove() has two forms. remove(2) removes the item at position 2. To remove the value 2 from a list of Integers you must pass an object: Integer.valueOf(2). This is a favourite exam trap.', 'list.remove(2);                    // position 2\nlist.remove(Integer.valueOf(2));   // the value 2'],
  'A plain int means a position. Wrap the value in Integer.valueOf( ).', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Integer> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(sc.nextInt());
    int p = sc.nextInt(), v = sc.nextInt();
    list.remove(«p»);
    list.remove(«Integer.valueOf(v)»);
    System.out.println(list);
  }
}`, ['5\n10 20 30 40 50\n0\n40', '4\n3 2 1 0\n3\n2', '3\n1 1 1\n0\n1', '5\n4 3 2 1 0\n4\n1', '2\n7 8\n1\n7', '6\n5 5 6 6 7 7\n2\n5']);

S('A3', 'gap', 'A HashSet refuses duplicates', 'Read n roll numbers. Print every roll number that was entered before, at the moment it repeats. At the end print how many different ones there are.',
  ['n, then n integers', '"Duplicate: x" for each repeat, then "Unique: k"'],
  ['A HashSet keeps each value once. add() returns true if the value was new and false if it was already there, so it can spot duplicates in one line.', 'Set<Integer> set = new HashSet<>();\nset.add(5);   // true\nset.add(5);   // false, already there'],
  'Use the value returned by add: if it is false, the roll number is a duplicate.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Set<Integer> seen = new «HashSet»<>();
    for (int i = 0; i < n; i++) {
      int roll = sc.nextInt();
      if (!seen.«add(roll)») {
        System.out.println("Duplicate: " + roll);
      }
    }
    System.out.println("Unique: " + «seen.size()»);
  }
}`, ['5\n1 2 2 3 1', '3\n1 2 3', '4\n9 9 9 9', '1\n5', '6\n10 20 10 20 10 30', '2\n-1 -1']);

S('A4', 'gap', 'Pick the set by the order you need', 'Read n words. Print the different words in the order they first came, then the different words in alphabetical order.',
  ['n, then n words', 'line 1: the set in first-come order, line 2: the set in sorted order'],
  ['Three sets, one difference: order. HashSet has no fixed order. LinkedHashSet keeps the order of insertion. TreeSet keeps its items sorted.', 'new HashSet<>()         // no promise about order\nnew LinkedHashSet<>()   // order of insertion\nnew TreeSet<>()         // sorted'],
  'First-come order: LinkedHashSet. Sorted: TreeSet.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Set<String> inOrder = new «LinkedHashSet»<>();
    Set<String> sorted = new «TreeSet»<>();
    for (int i = 0; i < n; i++) {
      String w = sc.next();
      inOrder.add(w);
      sorted.add(w);
    }
    System.out.println(inOrder);
    System.out.println(sorted);
  }
}`, ['5\nmango apple mango kiwi apple', '3\nc b a', '4\nz z z z', '6\nred blue green blue red pink', '1\nsolo', '5\nB a C b A']);

S('A5', 'gap', 'LinkedList: work at both ends', 'A line of people. "N name" joins at the end, "V name" is a VIP and joins at the front, "S" serves the person at the front and prints the name. At the end print who is still waiting.',
  ['q, then q commands', 'each served name, then the remaining list'],
  ['A LinkedList is quick at both ends. Use it when you keep adding or removing at the front; use an ArrayList when you mostly read by position.', 'LinkedList<String> line = new LinkedList<>();\nline.addLast("a");\nline.addFirst("b");\nline.removeFirst();   // "b"'],
  'addLast, addFirst, removeFirst.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int q = sc.nextInt();
    LinkedList<String> line = new LinkedList<>();
    while (q-- > 0) {
      String cmd = sc.next();
      if (cmd.equals("N")) line.«addLast»(sc.next());
      else if (cmd.equals("V")) line.«addFirst»(sc.next());
      else System.out.println(line.«removeFirst»());
    }
    System.out.println(line);
  }
}`, ['5\nN Asha\nN Ravi\nV Meera\nS\nS', '3\nN a\nN b\nN c', '4\nV a\nV b\nV c\nS', '2\nN x\nS', '6\nN a\nV b\nS\nN c\nS\nS', '5\nV p\nN q\nV r\nN s\nS']);

S('A6', 'fix', 'Fix the bug: the skipped item', 'This program should remove every even number from the list. It leaves some behind when two even numbers stand next to each other. Find out why and fix it.',
  ['n, then n integers', 'the list without even numbers'],
  ['When you remove position i, everything after it moves one place to the left. The next item now sits at i, and i++ jumps over it. Going from the end to the start avoids this.', 'for (int i = list.size() - 1; i >= 0; i--)\n  if (bad(list.get(i))) list.remove(i);'],
  'Change only the for line: start at the last position and count down.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Integer> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(sc.nextInt());

    for («int i = list.size() - 1; i >= 0; i--¦int i = 0; i < list.size(); i++») {
      if (list.get(i) % 2 == 0) list.remove(i);
    }
    System.out.println(list);
  }
}`, ['6\n2 4 5 6 8 9', '4\n2 2 2 2', '3\n1 3 5', '5\n1 2 4 6 7', '1\n10', '7\n8 8 1 8 8 3 8']);

S('A7', 'method', 'Write a method: common values', 'Complete the method common(a, b). It returns the values that are in both lists, each once, sorted from small to large.',
  ['n and n integers, then m and m integers', 'the common values'],
  ['Sets can be combined. a.retainAll(b) keeps in a only what is also in b. A set can be built straight from a list.', 'Set<Integer> s = new TreeSet<>(list1);\ns.retainAll(list2);   // now only the common values'],
  'Build a TreeSet from a, call retainAll(b) on it and return it.', R`import java.util.*;

public class Main {
  static Set<Integer> common(List<Integer> a, List<Integer> b) {
    «Set<Integer> s = new TreeSet<>(a);
    s.retainAll(b);
    return s;¦// write your code here
    return null;»
  }

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    List<Integer> a = new ArrayList<>(), b = new ArrayList<>();
    int n = sc.nextInt();
    for (int i = 0; i < n; i++) a.add(sc.nextInt());
    int m = sc.nextInt();
    for (int i = 0; i < m; i++) b.add(sc.nextInt());
    System.out.println(common(a, b));
  }
}`, ['4\n5 1 3 5\n3\n3 5 9', '2\n1 2\n2\n3 4', '3\n7 7 7\n2\n7 7', '5\n9 8 7 6 5\n5\n5 6 7 8 9', '1\n-4\n3\n0 -4 4', '4\n100 20 3 100\n4\n3 100 100 1']);

S('A8', 'exam5', 'Lab entry register', 'Students walk in and out of a lab. "IN name" puts the student inside, unless the student is already inside: then print "name already inside". "OUT name" takes the student out, or prints "name not found". "SHOW" prints everyone inside in the order they came in, or "Empty". Choose the collection that makes this easy.',
  ['q, then q commands', 'the messages described above; SHOW prints the collection with println'], null,
  'Each name once, in order of arrival: LinkedHashSet. add() and remove() both return false when nothing changed.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int q = sc.nextInt();
    Set<String> inside = new LinkedHashSet<>();
    while (q-- > 0) {
      String cmd = sc.next();
      if (cmd.equals("SHOW")) {
        if (inside.isEmpty()) System.out.println("Empty");
        else System.out.println(inside);
      } else {
        String name = sc.next();
        if (cmd.equals("IN")) {
          if (!inside.add(name)) System.out.println(name + " already inside");
        } else {
          if (!inside.remove(name)) System.out.println(name + " not found");
        }
      }
    }¦// write your code here»
  }
}`, ['6\nIN Asha\nIN Ravi\nIN Asha\nOUT Meera\nSHOW\nOUT Asha', '1\nSHOW', '5\nIN z\nIN a\nIN m\nOUT z\nSHOW', '6\nIN a\nIN b\nOUT a\nIN a\nSHOW\nOUT b', '4\nIN x\nOUT x\nOUT x\nSHOW', '7\nIN d\nIN c\nIN b\nIN a\nSHOW\nOUT c\nSHOW']);

S('A9', 'exam5', 'Seat booking with a TreeSet', 'A bus has seats 1 to n, all free. "BOOK k" books seat k; if k is taken, book the next free seat after it. Print "Seat x". If there is no free seat from k onwards, print "No seat". "CANCEL k" makes seat k free again. At the end print the free seats.',
  ['n and q, then q commands', 'one line per BOOK, then the free seats as a set'],
  ['A TreeSet can search near a value. ceiling(x) gives the smallest item that is x or larger, floor(x) the largest item that is x or smaller. Both give null if there is none. first() and last() give the ends.', 'TreeSet<Integer> t = new TreeSet<>(List.of(2, 5, 9));\nt.ceiling(5);   // 5\nt.ceiling(6);   // 9\nt.ceiling(10);  // null\nt.floor(4);     // 2'],
  'Keep the FREE seats in a TreeSet. ceiling(k) is the seat to book. Store it in an Integer, because it can be null.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt(), q = sc.nextInt();
    TreeSet<Integer> free = new TreeSet<>();
    for (int i = 1; i <= n; i++) free.add(i);
    while (q-- > 0) {
      String cmd = sc.next();
      int k = sc.nextInt();
      if (cmd.equals("BOOK")) {
        Integer seat = free.ceiling(k);
        if (seat == null) System.out.println("No seat");
        else {
          free.remove(seat);
          System.out.println("Seat " + seat);
        }
      } else {
        free.add(k);
      }
    }
    System.out.println(free);¦// write your code here»
  }
}`, ['5 4\nBOOK 2\nBOOK 2\nBOOK 5\nBOOK 4', '1 3\nBOOK 1\nBOOK 1\nCANCEL 1', '4 5\nBOOK 1\nBOOK 1\nBOOK 1\nBOOK 1\nBOOK 1', '6 5\nBOOK 6\nBOOK 6\nCANCEL 6\nBOOK 3\nBOOK 5', '3 1\nBOOK 2', '8 6\nBOOK 4\nBOOK 4\nBOOK 4\nCANCEL 5\nBOOK 4\nBOOK 8']);

T('maps', '20-22', 'Maps, queues and iterators', 'HashMap, LinkedHashMap, TreeMap, Queue, Deque, PriorityQueue, Iterator, ListIterator');

S('B1', 'gap', 'Look things up in a HashMap', 'Read n products with their prices, then q product names. Print the price of each, or 0 if the product does not exist.',
  ['n, then n lines "name price", then q, then q names', 'one price per line'],
  ['A HashMap stores pairs: a key and its value. put(key, value) stores, get(key) reads. get gives null for an unknown key; getOrDefault lets you choose what you get instead.', 'Map<String, Integer> m = new HashMap<>();\nm.put("pen", 10);\nm.get("pen");               // 10\nm.getOrDefault("cup", 0);   // 0'],
  'put to store, getOrDefault(name, 0) to read.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Map<String, Integer> price = new HashMap<>();
    for (int i = 0; i < n; i++) {
      String name = sc.next();
      int p = sc.nextInt();
      price.«put(name, p)»;
    }
    int q = sc.nextInt();
    while (q-- > 0) {
      System.out.println(price.«getOrDefault(sc.next(), 0)»);
    }
  }
}`, ['2\npen 10\nbook 45\n3\nbook\ncup\npen', '1\na 1\n1\na', '2\nx 5\nx 9\n1\nx', '0\n2\na\nb', '3\na 1\nb 2\nc 3\n3\nc\nb\na', '2\nbag 700\nBag 800\n2\nBag\nbag']);

S('B2', 'gap', 'Count with a map', 'Count how often each word occurs. Print "word count" for every word in alphabetical order.',
  ['n, then n words', 'one line "word count" per different word'],
  ['The counting line is worth learning by heart. A TreeMap is a map whose keys stay sorted. entrySet() lets you walk through the pairs with getKey() and getValue().', 'map.put(w, map.getOrDefault(w, 0) + 1);\n\nfor (Map.Entry<String, Integer> e : map.entrySet())\n  System.out.println(e.getKey() + " " + e.getValue());'],
  'Old count or 0, plus 1. Walk through entrySet().', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Map<String, Integer> count = new «TreeMap»<>();
    for (int i = 0; i < n; i++) {
      String w = sc.next();
      count.put(w, «count.getOrDefault(w, 0) + 1»);
    }
    for (Map.Entry<String, Integer> e : count.«entrySet()») {
      System.out.println(e.getKey() + " " + «e.getValue()»);
    }
  }
}`, ['6\nto be or not to be', '1\nhi', '4\nb b a a', '5\nx x x x x', '3\nC b A', '7\none two three one two one four']);

S('B3', 'gap', 'LinkedHashMap keeps the order', 'Print the first letter of a word that occurs only once, or "None".',
  ['one word', 'the letter, or None'],
  ['A LinkedHashMap works like a HashMap but remembers the order in which the keys were added. So the first key with count 1 is the first letter that does not repeat.', 'Map<Character, Integer> m = new LinkedHashMap<>();\nfor (char ch : word.toCharArray()) ...\nfor (char ch : m.keySet()) ...   // in order of insertion'],
  'keySet() gives the keys in order. Compare the count with 1.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    String word = new Scanner(System.in).next();
    Map<Character, Integer> count = new «LinkedHashMap»<>();
    for (char ch : word.toCharArray()) {
      count.put(ch, count.getOrDefault(ch, 0) + 1);
    }
    for (char ch : count.«keySet()») {
      if (count.get(ch) == «1») {
        System.out.println(ch);
        return;
      }
    }
    System.out.println("None");
  }
}`, ['programming', 'aabb', 'swiss', 'z', 'level', 'aabbc']);

S('B4', 'gap', 'A queue: first in, first out', 'A printer prints jobs in the order they arrive. "ADD job" adds a job. "PRINT" removes the next job and prints its name, or "Nothing to print". At the end print the job that would be next, or null.',
  ['q, then q commands', 'one line per PRINT, then the next job'],
  ['A Queue gives items back in the order they came. offer() adds at the end, poll() removes and returns the front, peek() only looks at it. poll and peek return null when the queue is empty.', 'Queue<String> q = new LinkedList<>();\nq.offer("a");\nq.peek();   // "a", still in the queue\nq.poll();   // "a", now removed\nq.poll();   // null'],
  'offer, poll, peek.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int q = sc.nextInt();
    Queue<String> jobs = new LinkedList<>();
    while (q-- > 0) {
      if (sc.next().equals("ADD")) {
        jobs.«offer»(sc.next());
      } else {
        String job = jobs.«poll»();
        System.out.println(job == null ? "Nothing to print" : job);
      }
    }
    System.out.println(jobs.«peek»());
  }
}`, ['4\nADD a.pdf\nADD b.pdf\nPRINT\nADD c.pdf', '1\nPRINT', '3\nADD x\nPRINT\nPRINT', '2\nADD p\nADD q', '5\nADD 1\nADD 2\nADD 3\nPRINT\nPRINT', '4\nPRINT\nADD z\nPRINT\nPRINT']);

S('B5', 'gap', 'A Deque as a stack: brackets', 'Check whether the brackets in a line are balanced. Print "Balanced" or "Not balanced".',
  ['one line with only the characters ( ) [ ] { }', 'Balanced or Not balanced'],
  ['A stack gives back the newest item first. In Java use an ArrayDeque: push() puts on top, pop() takes from the top, isEmpty() checks. pop() on an empty one throws NoSuchElementException, so check first.', 'Deque<Character> st = new ArrayDeque<>();\nst.push(\'(\');\nst.pop();       // \'(\'\nst.isEmpty();   // true'],
  'Push every opening bracket. For a closing one, pop and check that it matches. At the end the stack must be empty.', R`import java.util.*;

public class Main {
  static boolean balanced(String s) {
    Deque<Character> st = new ArrayDeque<>();
    for (char ch : s.toCharArray()) {
      if (ch == '(' || ch == '[' || ch == '{') {
        st.«push(ch)»;
      } else {
        if (st.«isEmpty()») return false;
        char open = st.«pop()»;
        if (ch == ')' && open != '(') return false;
        if (ch == ']' && open != '[') return false;
        if (ch == '}' && open != '{') return false;
      }
    }
    return «st.isEmpty()»;
  }

  public static void main(String[] args) {
    String s = new Scanner(System.in).nextLine();
    System.out.println(balanced(s) ? "Balanced" : "Not balanced");
  }
}`, ['{[()]}', '([)]', '(((', ')', '()[]{}', '{[()()]}]']);

S('B6', 'gap', 'PriorityQueue: the smallest comes first', 'Read n numbers. Print the 3 smallest (smallest first) on one line, then the 3 largest (largest first) on the next. n is at least 3.',
  ['n, then n integers', 'two lines of 3 numbers'],
  ['A PriorityQueue always gives the smallest item first, whatever the order of adding. With Collections.reverseOrder() it gives the largest first. Only poll() gives the sorted order; printing the queue does not.', 'PriorityQueue<Integer> min = new PriorityQueue<>();\nPriorityQueue<Integer> max =\n    new PriorityQueue<>(Collections.reverseOrder());'],
  'Give the second queue Collections.reverseOrder(), then call poll() three times.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    PriorityQueue<Integer> min = new PriorityQueue<>();
    PriorityQueue<Integer> max = new PriorityQueue<>(«Collections.reverseOrder()»);
    for (int i = 0; i < n; i++) {
      int x = sc.nextInt();
      min.add(x);
      max.add(x);
    }
    System.out.println(min.«poll()» + " " + min.poll() + " " + min.poll());
    System.out.println(max.«poll()» + " " + max.poll() + " " + max.poll());
  }
}`, ['5\n40 10 50 20 30', '3\n1 2 3', '4\n7 7 7 7', '6\n-5 0 5 -10 10 3', '5\n100 99 98 97 96', '3\n9 1 5']);

S('B7', 'gap', 'Iterator: remove while walking', 'Remove every word shorter than 4 letters from the list, using an Iterator. Print the list.',
  ['n, then n words', 'the list that is left'],
  ['An Iterator walks through a collection: hasNext() asks if there is more, next() gives the next item. Its remove() is the safe way to delete during the walk: it removes the item that next() just gave.', 'Iterator<String> it = list.iterator();\nwhile (it.hasNext()) {\n  String s = it.next();\n  if (s.isEmpty()) it.remove();\n}'],
  'Call remove() on the iterator, not on the list.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<String> words = new ArrayList<>();
    for (int i = 0; i < n; i++) words.add(sc.next());

    Iterator<String> it = words.«iterator()»;
    while (it.«hasNext()») {
      String w = it.«next()»;
      if (w.length() < 4) «it.remove()»;
    }
    System.out.println(words);
  }
}`, ['5\nthe quick fox jumps high', '3\na b c', '2\nhello world', '1\njava', '4\nsix ten four five', '6\nno no yes nope no done']);

S('B8', 'fix', 'Fix the bug: ConcurrentModificationException', 'The program should remove all failed students (marks below 40) from the map, but it crashes. Fix it.',
  ['n, then n lines "name marks"', 'the map of students who passed'],
  ['Changing a collection inside a for-each loop over it throws ConcurrentModificationException. Use an Iterator instead. For a map, take the iterator of entrySet().', 'Iterator<Map.Entry<String, Integer>> it = map.entrySet().iterator();\nwhile (it.hasNext())\n  if (it.next().getValue() < 0) it.remove();'],
  'Replace the for-each loop by an iterator over marks.entrySet() and call it.remove().', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Map<String, Integer> marks = new TreeMap<>();
    for (int i = 0; i < n; i++) marks.put(sc.next(), sc.nextInt());

    «Iterator<Map.Entry<String, Integer>> it = marks.entrySet().iterator();
    while (it.hasNext()) {
      if (it.next().getValue() < 40) it.remove();
    }¦for (String name : marks.keySet()) {
      if (marks.get(name) < 40) marks.remove(name);
    }»
    System.out.println(marks);
  }
}`, ['4\nAsha 80\nRavi 30\nMeera 39\nZoya 40', '2\na 10\nb 20', '2\na 90\nb 95', '5\ne 1\nd 2\nc 99\nb 3\na 4', '1\nx 40', '3\np 39\nq 41\nr 0']);

S('B9', 'gap', 'ListIterator: change items and walk back', 'Make every word in the list upper case with a ListIterator. Then, with the same iterator, print the words from last to first.',
  ['n, then n words', 'the words in capitals, last one first, one per line'],
  ['A ListIterator works only on lists and can do more than an Iterator: set() replaces the item just read, and hasPrevious() and previous() walk backwards.', 'ListIterator<String> it = list.listIterator();\nit.set("new");      // replaces the item from next()\nwhile (it.hasPrevious()) it.previous();'],
  'set(...) replaces. Then use hasPrevious() and previous().', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<String> words = new ArrayList<>();
    for (int i = 0; i < n; i++) words.add(sc.next());

    ListIterator<String> it = words.«listIterator()»;
    while (it.hasNext()) {
      String w = it.next();
      it.«set(w.toUpperCase())»;
    }
    while (it.«hasPrevious()») {
      System.out.println(it.«previous()»);
    }
  }
}`, ['3\nred green blue', '1\na', '2\nJava rocks', '4\na b c d', '3\nX Y Z', '5\none two three four five']);

S('B10', 'method', 'Write a method: the most frequent value', 'Complete mostFrequent(list). It returns the value that occurs most often. If two values occur equally often, return the smaller one.',
  ['n, then n integers', 'the most frequent value'], null,
  'Count in a TreeMap, so the keys come from small to large. Walk through the entries and keep the best; with > (not >=) the smaller value wins a tie.', R`import java.util.*;

public class Main {
  static int mostFrequent(List<Integer> list) {
    «Map<Integer, Integer> count = new TreeMap<>();
    for (int x : list) count.put(x, count.getOrDefault(x, 0) + 1);
    int best = 0, bestCount = 0;
    for (Map.Entry<Integer, Integer> e : count.entrySet()) {
      if (e.getValue() > bestCount) {
        best = e.getKey();
        bestCount = e.getValue();
      }
    }
    return best;¦// write your code here
    return 0;»
  }

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Integer> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(sc.nextInt());
    System.out.println(mostFrequent(list));
  }
}`, ['6\n4 2 4 3 2 4', '4\n5 5 1 1', '1\n-7', '5\n9 8 7 6 5', '6\n-1 -1 -2 -2 3 3', '7\n10 20 20 10 20 10 10']);

S('B11', 'exam5', 'Group students by department', 'Read students with their departments. Print each department in alphabetical order with its students in the order they were entered.',
  ['n, then n lines "name department"', 'one line per department: "CSE: [Asha, Ravi] 2" (the list, then how many)'],
  ['A value in a map can be a whole list. The first time a key appears you must create its list; computeIfAbsent does that in one step.', 'Map<String, List<String>> m = new TreeMap<>();\nif (!m.containsKey(k)) m.put(k, new ArrayList<>());\nm.get(k).add(v);\n// or, shorter:\nm.computeIfAbsent(k, x -> new ArrayList<>()).add(v);'],
  'TreeMap<String, List<String>>. If the department is new, put an empty ArrayList first. Then get(dept).add(name).', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Map<String, List<String>> groups = new TreeMap<>();
    for (int i = 0; i < n; i++) {
      String name = sc.next(), dept = sc.next();
      if (!groups.containsKey(dept)) groups.put(dept, new ArrayList<>());
      groups.get(dept).add(name);
    }
    for (Map.Entry<String, List<String>> e : groups.entrySet()) {
      System.out.println(e.getKey() + ": " + e.getValue() + " " + e.getValue().size());
    }¦// write your code here»
  }
}`, ['4\nAsha CSE\nRavi ECE\nMeera CSE\nZoya BBA', '1\na X', '3\nc Z\nb Z\na Z', '5\np D\nq C\nr B\ns A\nt D', '2\nx CSE\nx CSE', '6\na M\nb N\nc M\nd N\ne O\nf M']);

S('B12', 'exam5', 'Hospital queue by urgency', '"ARRIVE name level" adds a patient, level 1 is the most urgent. "TREAT" calls the most urgent patient; patients with the same level are called in the order they arrived. Print "Treating name", or "No patients".',
  ['q, then q commands', 'one line per TREAT'],
  ['A PriorityQueue of your own objects needs to know who comes first. Let the class implement Comparable: compareTo returns a negative number if this object comes before the other.', 'class Job implements Comparable<Job> {\n  int level;\n  public int compareTo(Job o) {\n    return Integer.compare(level, o.level);\n  }\n}'],
  'Give each patient an arrival number. Compare the level first; if the levels are equal, compare the arrival number.', R`import java.util.*;

class Patient implements Comparable<Patient> {
  String name;
  int level, number;

  Patient(String name, int level, int number) {
    this.name = name;
    this.level = level;
    this.number = number;
  }

  public int compareTo(Patient o) {
    «if (level != o.level) return Integer.compare(level, o.level);
    return Integer.compare(number, o.number);¦// write your code here
    return 0;»
  }
}

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int q = sc.nextInt(), number = 0;
    PriorityQueue<Patient> queue = new PriorityQueue<>();
    while (q-- > 0) {
      if (sc.next().equals("ARRIVE")) {
        queue.add(new Patient(sc.next(), sc.nextInt(), number++));
      } else {
        Patient p = queue.poll();
        System.out.println(p == null ? "No patients" : "Treating " + p.name);
      }
    }¦// write your code here»
  }
}`, ['6\nARRIVE Asha 3\nARRIVE Ravi 1\nARRIVE Meera 3\nTREAT\nTREAT\nTREAT', '1\nTREAT', '7\nARRIVE a 2\nARRIVE b 2\nARRIVE c 2\nTREAT\nTREAT\nTREAT\nTREAT', '5\nARRIVE x 5\nTREAT\nARRIVE y 4\nARRIVE z 1\nTREAT', '8\nARRIVE d 1\nARRIVE c 1\nARRIVE b 1\nARRIVE a 1\nTREAT\nTREAT\nTREAT\nTREAT', '7\nARRIVE p 9\nARRIVE q 10\nARRIVE r 2\nTREAT\nTREAT\nTREAT\nTREAT']);

S('B13', 'exam5', 'Browser: back and forward', '"VISIT page" opens a page and forgets the forward history. "BACK" goes one page back, "FORWARD" one page forward; if that is not possible, stay. After every command print the current page. The browser starts on "home".',
  ['q, then q commands', 'the current page after each command'], null,
  'Two stacks (Deque): back and forward. VISIT: push the current page on back, clear forward. BACK: push the current page on forward, pop from back.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int q = sc.nextInt();
    Deque<String> back = new ArrayDeque<>(), forward = new ArrayDeque<>();
    String page = "home";
    while (q-- > 0) {
      String cmd = sc.next();
      if (cmd.equals("VISIT")) {
        back.push(page);
        page = sc.next();
        forward.clear();
      } else if (cmd.equals("BACK")) {
        if (!back.isEmpty()) {
          forward.push(page);
          page = back.pop();
        }
      } else {
        if (!forward.isEmpty()) {
          back.push(page);
          page = forward.pop();
        }
      }
      System.out.println(page);
    }¦// write your code here»
  }
}`, ['5\nVISIT a.com\nVISIT b.com\nBACK\nBACK\nFORWARD', '2\nBACK\nFORWARD', '5\nVISIT a\nBACK\nVISIT b\nFORWARD\nBACK', '6\nVISIT a\nVISIT b\nVISIT c\nBACK\nBACK\nBACK', '7\nVISIT a\nVISIT b\nBACK\nBACK\nFORWARD\nFORWARD\nFORWARD', '4\nVISIT x\nVISIT x\nBACK\nBACK']);

S('B14', 'exam10', 'Shop stock manager', 'Manage the stock of a shop. "ADD item qty" adds to the stock of the item (a new item starts at 0). "SELL item qty" reduces the stock: print "Not found" if the item does not exist, "Only x left" if there is too little, otherwise "Sold". An item whose stock becomes 0 is removed. "STOCK" prints "item qty" for every item in alphabetical order, or "Empty". "LOW k" prints the names of all items with fewer than k pieces, in alphabetical order, as a list.',
  ['q, then q commands', 'the messages described above'], null,
  'One TreeMap<String, Integer> is enough. For LOW, collect the matching keys in an ArrayList and print it.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int q = sc.nextInt();
    Map<String, Integer> stock = new TreeMap<>();
    while (q-- > 0) {
      String cmd = sc.next();
      if (cmd.equals("ADD")) {
        String item = sc.next();
        stock.put(item, stock.getOrDefault(item, 0) + sc.nextInt());
      } else if (cmd.equals("SELL")) {
        String item = sc.next();
        int qty = sc.nextInt();
        if (!stock.containsKey(item)) System.out.println("Not found");
        else if (stock.get(item) < qty) System.out.println("Only " + stock.get(item) + " left");
        else {
          int left = stock.get(item) - qty;
          if (left == 0) stock.remove(item);
          else stock.put(item, left);
          System.out.println("Sold");
        }
      } else if (cmd.equals("STOCK")) {
        if (stock.isEmpty()) System.out.println("Empty");
        for (Map.Entry<String, Integer> e : stock.entrySet()) {
          System.out.println(e.getKey() + " " + e.getValue());
        }
      } else {
        int k = sc.nextInt();
        List<String> low = new ArrayList<>();
        for (Map.Entry<String, Integer> e : stock.entrySet()) {
          if (e.getValue() < k) low.add(e.getKey());
        }
        System.out.println(low);
      }
    }¦// write your code here»
  }
}`, ['7\nADD pen 10\nADD book 3\nSELL pen 4\nSELL book 5\nSELL cup 1\nSTOCK\nLOW 5', '1\nSTOCK', '5\nADD a 2\nSELL a 2\nSTOCK\nSELL a 1\nLOW 9', '6\nADD z 1\nADD y 2\nADD x 3\nLOW 3\nADD z 5\nLOW 3', '5\nADD k 5\nADD k 5\nSELL k 10\nADD k 1\nSTOCK', '6\nADD m 4\nSELL m 5\nSELL m 3\nSTOCK\nSELL m 2\nLOW 1']);

T('sort', '23-25', 'Comparable, Comparator and sorting', 'Sorting records, Collections utility methods, record management');

S('C1', 'gap', 'Sort a list both ways', 'Read n numbers. Print them from small to large, then from large to small.',
  ['n, then n integers', 'two lists'],
  ['Collections.sort(list) sorts the list itself, from small to large; it returns nothing. Give it Collections.reverseOrder() as second argument to sort from large to small.', 'Collections.sort(list);\nCollections.sort(list, Collections.reverseOrder());'],
  'The second sort needs Collections.reverseOrder().', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Integer> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(sc.nextInt());

    Collections.«sort»(list);
    System.out.println(list);
    Collections.sort(list, «Collections.reverseOrder()»);
    System.out.println(list);
  }
}`, ['5\n30 10 50 20 40', '1\n7', '4\n2 2 1 1', '3\n-1 -3 -2', '5\n5 4 3 2 1', '4\n0 100 -100 50']);

S('C2', 'gap', 'Comparable: the natural order', 'Let Student objects sort themselves by marks, lowest first.',
  ['n, then n lines "name marks" (all marks differ)', '"name marks" per student, lowest marks first'],
  ['To sort your own objects, the class can implement Comparable and say how two objects compare. compareTo returns negative if this one comes first, positive if the other one does, 0 if they are equal.', 'class Item implements Comparable<Item> {\n  int price;\n  public int compareTo(Item o) {\n    return Integer.compare(price, o.price);   // small first\n  }\n}\nCollections.sort(items);'],
  'Implement Comparable<Student> and compare marks with o.marks.', R`import java.util.*;

class Student implements «Comparable<Student>» {
  String name;
  int marks;

  Student(String name, int marks) {
    this.name = name;
    this.marks = marks;
  }

  public int «compareTo»(Student o) {
    return Integer.compare(«marks, o.marks»);
  }
}

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Student> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));
    Collections.sort(list);
    for (Student s : list) System.out.println(s.name + " " + s.marks);
  }
}`, ['3\nAsha 80\nRavi 65\nMeera 92', '1\na 1', '4\na 4\nb 3\nc 2\nd 1', '3\nx 0\ny 100\nz 50', '2\np 10\nq 9', '5\na 55\nb 44\nc 66\nd 33\ne 77']);

S('C3', 'gap', 'Comparator: any other order', 'Sort students by marks, highest first, with a separate Comparator class.',
  ['n, then n lines "name marks" (all marks differ)', '"name marks" per student, highest marks first'],
  ['A Comparator is a separate class with one method, compare(a, b). Use it when you want another order or several orders. Swap a and b to turn the order around.', 'class ByPrice implements Comparator<Item> {\n  public int compare(Item a, Item b) {\n    return Integer.compare(b.price, a.price);   // large first\n  }\n}\nCollections.sort(items, new ByPrice());'],
  'Highest first: put b before a.', R`import java.util.*;

class Student {
  String name;
  int marks;

  Student(String name, int marks) {
    this.name = name;
    this.marks = marks;
  }
}

class ByMarksDesc implements «Comparator<Student>» {
  public int «compare»(Student a, Student b) {
    return Integer.compare(«b.marks, a.marks»);
  }
}

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Student> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));
    Collections.sort(list, «new ByMarksDesc()»);
    for (Student s : list) System.out.println(s.name + " " + s.marks);
  }
}`, ['3\nAsha 80\nRavi 65\nMeera 92', '1\na 1', '4\na 1\nb 2\nc 3\nd 4', '3\nx 0\ny 100\nz 50', '2\np 10\nq 9', '5\na 55\nb 44\nc 66\nd 33\ne 77']);

S('C4', 'gap', 'Break a tie', 'Sort by marks, highest first. Students with equal marks are sorted by name, A to Z.',
  ['n, then n lines "name marks"', '"name marks" per student in that order'],
  ['When the first comparison is a tie, compare something else. Strings are compared with compareTo, which gives alphabetical order.', 'public int compare(Item a, Item b) {\n  if (a.price != b.price) return Integer.compare(b.price, a.price);\n  return a.name.compareTo(b.name);\n}'],
  'Only when the marks are equal does the name decide: a.name.compareTo(b.name).', R`import java.util.*;

class Student {
  String name;
  int marks;

  Student(String name, int marks) {
    this.name = name;
    this.marks = marks;
  }
}

class ByMarksThenName implements Comparator<Student> {
  public int compare(Student a, Student b) {
    if («a.marks != b.marks») return Integer.compare(b.marks, a.marks);
    return «a.name.compareTo(b.name)»;
  }
}

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Student> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));
    Collections.sort(list, new ByMarksThenName());
    for (Student s : list) System.out.println(s.name + " " + s.marks);
  }
}`, ['4\nRavi 80\nAsha 80\nZoya 95\nMeera 60', '3\nc 5\nb 5\na 5', '2\na 1\nb 2', '4\nd 1\nc 2\nb 1\na 2', '1\nx 0', '5\nq 70\np 70\ns 90\nr 90\nt 70']);

S('C5', 'fix', 'Fix the bug: the missing employee', 'The program counts the different employees, but two employees with the same salary are counted once. An employee is the same only if the id is the same. Fix the comparison so that the set is still sorted by salary.',
  ['n, then n lines "id salary"', 'the number of employees, then the ids in order of salary (equal salaries: smaller id first)'],
  ['A TreeSet decides with compareTo whether two objects are the same: a result of 0 means "already there", and the object is thrown away. So compareTo may return 0 only for objects that really are the same.', 'public int compareTo(Item o) {\n  if (price != o.price) return Integer.compare(price, o.price);\n  return Integer.compare(id, o.id);   // 0 only for the same id\n}'],
  'If the salaries are equal, go on and compare the ids.', R`import java.util.*;

class Employee implements Comparable<Employee> {
  int id, salary;

  Employee(int id, int salary) {
    this.id = id;
    this.salary = salary;
  }

  public int compareTo(Employee o) {
    «if (salary != o.salary) return Integer.compare(salary, o.salary);
    return Integer.compare(id, o.id);¦return Integer.compare(salary, o.salary);»
  }
}

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Set<Employee> set = new TreeSet<>();
    for (int i = 0; i < n; i++) set.add(new Employee(sc.nextInt(), sc.nextInt()));
    System.out.println(set.size());
    for (Employee e : set) System.out.println(e.id);
  }
}`, ['4\n1 500\n2 300\n3 500\n4 300', '2\n1 100\n1 100', '3\n3 10\n2 10\n1 10', '1\n9 9', '3\n1 30\n2 20\n3 10', '5\n5 1\n4 1\n5 1\n3 2\n2 2']);

S('C6', 'gap', 'Collections helpers', 'Read n numbers and a value v. Print the largest, the smallest, how often v occurs, and the list in reverse order of input.',
  ['n, then n integers, then v', 'four lines'],
  ['The class Collections has ready-made methods for lists. Do not confuse it with Collection (no s), which is the interface.', 'Collections.max(list)\nCollections.min(list)\nCollections.frequency(list, x)   // how often x occurs\nCollections.reverse(list)        // turns the list around\nCollections.swap(list, i, j)'],
  'max, min, frequency(list, v), reverse.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Integer> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(sc.nextInt());
    int v = sc.nextInt();

    System.out.println(Collections.«max(list)»);
    System.out.println(Collections.«min(list)»);
    System.out.println(Collections.«frequency(list, v)»);
    Collections.«reverse(list)»;
    System.out.println(list);
  }
}`, ['5\n3 9 3 1 7\n3', '1\n4\n5', '4\n2 2 2 2\n2', '3\n-5 -6 -7\n-6', '6\n1 2 3 4 5 6\n9', '5\n10 0 10 0 10\n0']);

S('C7', 'gap', 'Binary search needs a sorted list', 'Read n numbers and q questions. For each question print the position of the number in the sorted list, or "Not found".',
  ['n, then n different integers, then q, then q integers', 'a position (from 0) or Not found, one per line'],
  ['Collections.binarySearch finds an item very quickly, but only in a sorted list. It returns the position, or a negative number if the item is not there.', 'Collections.sort(list);\nint i = Collections.binarySearch(list, 40);\n// i >= 0: found at i.  i < 0: not found'],
  'Sort first. A negative result means not found.', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Integer> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(sc.nextInt());

    «Collections.sort(list)»;
    int q = sc.nextInt();
    while (q-- > 0) {
      int pos = Collections.«binarySearch(list, sc.nextInt())»;
      if («pos < 0») System.out.println("Not found");
      else System.out.println(pos);
    }
  }
}`, ['5\n50 10 40 20 30\n3\n40 10 35', '1\n5\n2\n5 6', '4\n9 7 5 3\n4\n3 5 7 9', '3\n-2 0 -1\n2\n-2 1', '2\n1 2\n1\n0', '6\n6 5 4 3 2 1\n3\n6 1 7']);

S('C8', 'method', 'Write a method: sort a map by value', 'Complete byCount(map). It returns the entries of the map as a list, highest value first; equal values in alphabetical order of the key.',
  ['n, then n words', '"word count" per different word in that order'],
  ['A map cannot be sorted by its values. Copy its entries into a list and sort the list with a Comparator. An anonymous class lets you write the Comparator on the spot.', 'List<Map.Entry<String, Integer>> list = new ArrayList<>(map.entrySet());\nCollections.sort(list, new Comparator<Map.Entry<String, Integer>>() {\n  public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {\n    return b.getValue() - a.getValue();\n  }\n});'],
  'Compare b.getValue() with a.getValue(); on a tie a.getKey().compareTo(b.getKey()). Never compare Integer objects with != , use equals or Integer.compare.', R`import java.util.*;

public class Main {
  static List<Map.Entry<String, Integer>> byCount(Map<String, Integer> map) {
    «List<Map.Entry<String, Integer>> list = new ArrayList<>(map.entrySet());
    Collections.sort(list, new Comparator<Map.Entry<String, Integer>>() {
      public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {
        int c = Integer.compare(b.getValue(), a.getValue());
        if (c != 0) return c;
        return a.getKey().compareTo(b.getKey());
      }
    });
    return list;¦// write your code here
    return null;»
  }

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Map<String, Integer> count = new HashMap<>();
    for (int i = 0; i < n; i++) {
      String w = sc.next();
      count.put(w, count.getOrDefault(w, 0) + 1);
    }
    for (Map.Entry<String, Integer> e : byCount(count)) System.out.println(e.getKey() + " " + e.getValue());
  }
}`, ['7\nkiwi fig kiwi apple fig kiwi date', '3\nc b a', '4\nx x x x', '6\nb a b a c c', '1\none', '8\nd c c b b b a d']);

S('C9', 'exam5', 'Rank list', 'Read students with their marks in two subjects. Sort them by total (highest first); equal totals: the higher first subject comes first; still equal: by name. Print the rank list. Students with the same total share the rank of the first of them.',
  ['n, then n lines "name m1 m2"', '"rank name total" per student, for example 1, 2, 2, 4'], null,
  'Sort with a Comparator with three comparisons. While printing, the rank is i + 1, unless the total equals the total before: then keep the old rank.', R`import java.util.*;

class Student {
  String name;
  int m1, m2;

  Student(String name, int m1, int m2) {
    this.name = name;
    this.m1 = m1;
    this.m2 = m2;
  }

  int total() {
    return m1 + m2;
  }
}

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    List<Student> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt(), sc.nextInt()));
    Collections.sort(list, new Comparator<Student>() {
      public int compare(Student a, Student b) {
        if (a.total() != b.total()) return Integer.compare(b.total(), a.total());
        if (a.m1 != b.m1) return Integer.compare(b.m1, a.m1);
        return a.name.compareTo(b.name);
      }
    });
    int rank = 0;
    for (int i = 0; i < n; i++) {
      Student s = list.get(i);
      if (i == 0 || s.total() != list.get(i - 1).total()) rank = i + 1;
      System.out.println(rank + " " + s.name + " " + s.total());
    }¦// write your code here»
  }
}`, ['4\nAsha 40 45\nRavi 45 40\nMeera 50 48\nZoya 30 30', '1\na 1 2', '3\nc 10 10\nb 10 10\na 10 10', '5\np 9 1\nq 1 9\nr 5 5\ns 0 0\nt 20 0', '2\nx 0 50\ny 50 0', '6\na 1 1\nb 2 2\nc 3 3\nd 3 3\ne 2 2\nf 1 1']);

S('C10', 'exam5', 'Highest paid per department', 'Read employees. For each department (alphabetical order) print the employee with the highest salary. If two earn the same, the name that comes first in the alphabet wins.',
  ['n, then n lines "name department salary"', '"department name salary" per department'], null,
  'A TreeMap<String, Employee> that holds the best employee so far per department. Replace it when the new one is better.', R`import java.util.*;

class Employee {
  String name, dept;
  int salary;

  Employee(String name, String dept, int salary) {
    this.name = name;
    this.dept = dept;
    this.salary = salary;
  }
}

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Map<String, Employee> best = new TreeMap<>();
    for (int i = 0; i < n; i++) {
      Employee e = new Employee(sc.next(), sc.next(), sc.nextInt());
      Employee old = best.get(e.dept);
      if (old == null || e.salary > old.salary || (e.salary == old.salary && e.name.compareTo(old.name) < 0)) {
        best.put(e.dept, e);
      }
    }
    for (Employee e : best.values()) System.out.println(e.dept + " " + e.name + " " + e.salary);¦// write your code here»
  }
}`, ['5\nAsha IT 500\nRavi HR 300\nMeera IT 700\nZoya HR 300\nOm Sales 100', '1\na X 5', '3\nc Z 9\nb Z 9\na Z 9', '4\nd D 1\nc C 2\nb B 3\na A 4', '4\np Q 10\nq Q 20\nr Q 30\ns Q 25', '6\na M 1\nb N 2\nc M 3\nd N 1\ne M 2\nf N 2']);

S('C11', 'exam10', 'Student record manager', 'This is lab exercise 1 of your handout. Keep student records and handle these commands. "ADD roll name marks": print "Added", or "Duplicate roll" if the roll number exists. "SEARCH roll": print "roll name marks" or "Not found". "UPDATE roll marks": print "Updated" or "Not found". "DELETE roll": print "Deleted" or "Not found". "SORT": print all records by marks, highest first (equal marks: smaller roll first), or "No records".',
  ['q, then q commands', 'the messages described above'], null,
  'A HashMap<Integer, Student> gives you search, update and delete by roll number at once. For SORT copy map.values() into an ArrayList and sort it with a Comparator.', R`import java.util.*;

class Student {
  int roll, marks;
  String name;

  Student(int roll, String name, int marks) {
    this.roll = roll;
    this.name = name;
    this.marks = marks;
  }

  public String toString() {
    return roll + " " + name + " " + marks;
  }
}

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int q = sc.nextInt();
    Map<Integer, Student> byRoll = new HashMap<>();
    while (q-- > 0) {
      String cmd = sc.next();
      if (cmd.equals("SORT")) {
        List<Student> list = new ArrayList<>(byRoll.values());
        Collections.sort(list, new Comparator<Student>() {
          public int compare(Student a, Student b) {
            if (a.marks != b.marks) return Integer.compare(b.marks, a.marks);
            return Integer.compare(a.roll, b.roll);
          }
        });
        if (list.isEmpty()) System.out.println("No records");
        for (Student s : list) System.out.println(s);
        continue;
      }
      int roll = sc.nextInt();
      Student s = byRoll.get(roll);
      if (cmd.equals("ADD")) {
        String name = sc.next();
        int marks = sc.nextInt();
        if (s != null) System.out.println("Duplicate roll");
        else {
          byRoll.put(roll, new Student(roll, name, marks));
          System.out.println("Added");
        }
      } else if (cmd.equals("SEARCH")) {
        System.out.println(s == null ? "Not found" : s);
      } else if (cmd.equals("UPDATE")) {
        int marks = sc.nextInt();
        if (s == null) System.out.println("Not found");
        else {
          s.marks = marks;
          System.out.println("Updated");
        }
      } else {
        System.out.println(byRoll.remove(roll) == null ? "Not found" : "Deleted");
      }
    }¦// write your code here»
  }
}`, ['9\nADD 1 Asha 80\nADD 2 Ravi 95\nADD 1 Meera 70\nSEARCH 2\nUPDATE 1 97\nSORT\nDELETE 2\nSEARCH 2\nSORT', '2\nSORT\nDELETE 5', '5\nADD 3 c 50\nADD 2 b 50\nADD 1 a 50\nSORT\nUPDATE 9 1', '6\nADD 7 x 10\nDELETE 7\nADD 7 y 20\nSEARCH 7\nDELETE 7\nSORT', '4\nSEARCH 1\nUPDATE 1 5\nADD 1 p 0\nSORT', '7\nADD 10 a 1\nADD 20 b 2\nADD 30 c 3\nUPDATE 10 4\nSORT\nDELETE 20\nSORT']);

S('C12', 'exam10', 'Sales report', 'Read the sales of a shop: product, category, quantity and price per piece. A product can be sold several times. Print: for each category in alphabetical order "category total" (money earned); then the line "Top products"; then the 3 products that earned the most as "product total", highest first, equal totals by name. If there are fewer than 3 products, print all.',
  ['n, then n lines "product category quantity price"', 'the report described above'], null,
  'Two maps: category to total (TreeMap) and product to total (HashMap). Copy the entries of the second into a list and sort it. Loop up to Math.min(3, list.size()).', R`import java.util.*;

public class Main {
  public static void main(String[] args) {
    «Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    Map<String, Integer> byCategory = new TreeMap<>(), byProduct = new HashMap<>();
    for (int i = 0; i < n; i++) {
      String product = sc.next(), category = sc.next();
      int money = sc.nextInt() * sc.nextInt();
      byCategory.put(category, byCategory.getOrDefault(category, 0) + money);
      byProduct.put(product, byProduct.getOrDefault(product, 0) + money);
    }
    for (Map.Entry<String, Integer> e : byCategory.entrySet()) System.out.println(e.getKey() + " " + e.getValue());
    List<Map.Entry<String, Integer>> list = new ArrayList<>(byProduct.entrySet());
    Collections.sort(list, new Comparator<Map.Entry<String, Integer>>() {
      public int compare(Map.Entry<String, Integer> a, Map.Entry<String, Integer> b) {
        int c = Integer.compare(b.getValue(), a.getValue());
        return c != 0 ? c : a.getKey().compareTo(b.getKey());
      }
    });
    System.out.println("Top products");
    for (int i = 0; i < Math.min(3, list.size()); i++) {
      System.out.println(list.get(i).getKey() + " " + list.get(i).getValue());
    }¦// write your code here»
  }
}`, ['5\npen stationery 10 5\nbag travel 1 900\nbook stationery 4 50\npen stationery 20 5\ncup kitchen 3 100', '1\na X 2 3', '4\nd P 1 10\nc P 1 10\nb P 1 10\na P 1 10', '2\nx M 0 5\ny N 1 1', '6\na A 1 1\nb B 2 2\nc C 3 3\nd D 4 4\ne E 5 5\nf F 6 6', '5\np K 1 100\nq K 2 60\np K 1 30\nr L 5 25\ns L 1 1']);
};
