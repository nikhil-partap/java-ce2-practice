// Exam questions: the four TestPad assignments the paper is taken from. Number n of a set is question n of that assignment.
// Same method headers as TestPad's Java starter; Main reads the input and prints, as TestPad does behind the scenes.
// E(id, kind, title, task, [input, output], hint, class with the student's part marked, main, inputs, sample outputs to check, must-use rules)
// Inputs 1 to 3 are the TestPad samples where it has them; a null sample output is one that contradicts its own statement.
const R = String.raw;
const sol = (head, body) => `class Solution {\n  public ${head} {\n    «${body}¦// Write your code here»\n  }\n}`;
const res = (head, body) => `class Result {\n  static ${head} {\n    «${body}¦// Write your code here»\n  }\n}`;
const READ = R`
  static int[] read(Scanner sc, int n) {
    int[] a = new int[n];
    for (int i = 0; i < n; i++) a[i] = sc.nextInt();
    return a;
  }`;
const READL = R`
  static ArrayList<Integer> read(Scanner sc, int n) {
    ArrayList<Integer> list = new ArrayList<>();
    for (int i = 0; i < n; i++) list.add(sc.nextInt());
    return list;
  }`;
const OUT = R`
  static void print(int[] a) {
    StringBuilder sb = new StringBuilder();
    for (int x : a) sb.append(x).append(" ");
    System.out.println(sb.toString().trim());
  }`;
const OUTL = R`
  static void print(List<?> list) {
    StringBuilder sb = new StringBuilder();
    for (Object x : list) sb.append(x).append(" ");
    System.out.println(sb.toString().trim());
  }`;
const main = (body, ...helpers) => `public class Main {${helpers.map(x => x + '\n').join('')}
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    ${body}
  }
}`;
const tests = (body, ...helpers) => main(`int t = sc.nextInt();\n    while (t-- > 0) {\n      ${body}\n    }`, ...helpers);

module.exports = (T, S) => {
const E = (id, kind, title, q, io, hint, cls, mainCode, inputs, want, need) =>
  S(id, kind, title, q, io, null, hint, 'import java.util.*;\n\n' + cls + '\n\n// This part reads the input and prints the result. Leave it as it is.\n' + mainCode, inputs, need, want);
const LIST = 't test cases; each has n, then n integers (up to 10000)';

// ---------------------------------------------------------------- ArrayList
T('L', '', 'ArrayList', 'Assignment 4 on TestPad');

E('L1', 'exam5', 'ArrayList Sum', 'Write sumList(list). It returns the sum of all elements of the list.',
  [LIST, 'the sum, one line per test case'], 'Start with sum = 0 and add every element in a for-each loop.',
  sol('int sumList(ArrayList<Integer> list)', R`int sum = 0;
    for (int x : list) sum += x;
    return sum;`),
  tests('System.out.println(new Solution().sumList(read(sc, sc.nextInt())));', READL),
  ['2\n5\n1 2 3 4 5\n3\n10 20 30', '2\n1\n-5\n4\n0 0 0 0', '3\n2\n100 200\n5\n-1 -2 -3 -4 -5\n3\n1 1 1', '1\n1\n10000', '2\n4\n-10000 10000 -1 1\n2\n7 7', '1\n10\n1 2 3 4 5 6 7 8 9 10'],
  ['15\n60', '-5\n0', '300\n-15\n3']);

E('L2', 'exam5', 'Find Maximum in ArrayList', 'Write findMax(list). It returns the largest element.',
  [LIST, 'the largest element, one line per test case'], 'Collections.max(list) does it. By hand: start with list.get(0), not with 0, because all numbers can be negative.',
  sol('int findMax(ArrayList<Integer> list)', R`int max = list.get(0);
    for (int x : list) {
      if (x > max) max = x;
    }
    return max;`),
  tests('System.out.println(new Solution().findMax(read(sc, sc.nextInt())));', READL),
  ['2\n5\n1 3 7 2 5\n4\n-10 -2 -30 -5', '2\n1\n100\n3\n0 -1 1', '3\n3\n5 5 5\n4\n-5 -4 -3 -2\n2\n99 100', '1\n1\n-10000', '2\n3\n9 1 2\n3\n1 2 9', '1\n6\n-7 -7 -7 -8 -7 -9'],
  ['7\n-2', '100\n1', '5\n-2\n100']);

E('L3', 'exam5', 'Reverse an ArrayList', 'Write reverseList(list). It returns the list in reverse order.',
  [LIST, 'the reversed list, one line per test case'], 'Collections.reverse(list) turns the list around and returns nothing, so return list on the next line. By hand: walk from size() - 1 down to 0 and add to a new list.',
  sol('ArrayList<Integer> reverseList(ArrayList<Integer> list)', R`ArrayList<Integer> result = new ArrayList<>();
    for (int i = list.size() - 1; i >= 0; i--) {
      result.add(list.get(i));
    }
    return result;`),
  tests('print(new Solution().reverseList(read(sc, sc.nextInt())));', READL, OUTL),
  ['2\n5\n1 2 3 4 5\n3\n10 20 30', '2\n1\n7\n4\n-1 -2 -3 -4', '3\n3\n1 1 1\n2\n0 -1\n6\n1 2 3 4 5 6', '1\n2\n5 5', '2\n4\n9 8 7 6\n3\n1 2 1', '1\n7\n0 1 0 2 0 3 4'],
  ['5 4 3 2 1\n30 20 10', '7\n-4 -3 -2 -1', '1 1 1\n-1 0\n6 5 4 3 2 1']);

E('L4', 'exam5', 'Remove Duplicates from ArrayList', 'Write removeDuplicates(list). It returns a new list in which every value occurs once, in the order of its first occurrence.',
  [LIST, 'the list without duplicates, one line per test case'], 'A LinkedHashSet keeps each value once and remembers the order. Build one from the list, and build a new ArrayList from the set.',
  sol('ArrayList<Integer> removeDuplicates(ArrayList<Integer> list)', R`Set<Integer> seen = new LinkedHashSet<>(list);
    return new ArrayList<>(seen);`),
  tests('print(new Solution().removeDuplicates(read(sc, sc.nextInt())));', READL, OUTL),
  ['2\n6\n1 2 2 3 4 4\n5\n5 5 5 5 5', '2\n3\n1 2 3\n7\n-1 -1 0 0 1 -1 0', '3\n4\n1 2 1 2\n2\n100 100\n5\n9 8 9 8 7', '1\n1\n0', '2\n6\n300 200 300 100 200 300\n3\n3 2 1', '1\n8\n-5 5 -5 5 1000 -1000 1000 0'],
  ['1 2 3 4\n5', '1 2 3\n-1 0 1', '1 2\n100\n9 8 7']);

E('L5', 'exam5', 'ArrayList Sorting', 'Write sortList(list). It returns the list sorted from small to large.',
  [LIST, 'the sorted list, one line per test case'], 'Collections.sort(list) sorts the list itself and returns nothing. Then return list.',
  sol('ArrayList<Integer> sortList(ArrayList<Integer> list)', R`Collections.sort(list);
    return list;`),
  tests('print(new Solution().sortList(read(sc, sc.nextInt())));', READL, OUTL),
  ['2\n5\n5 3 1 4 2\n3\n10 -1 5', '2\n4\n9 8 7 6\n2\n0 0', '3\n3\n-5 0 -10\n5\n100 50 200 10 0\n4\n1 1 1 1', '1\n1\n3', '2\n3\n1 2 3\n3\n3 2 1', '1\n8\n10 9 100 -1 -10 1 0 99'],
  ['1 2 3 4 5\n-1 5 10', '6 7 8 9\n0 0', '-10 -5 0\n0 10 50 100 200\n1 1 1 1']);

E('L6', 'exam5', 'ArrayList Intersection', 'Write intersection(list1, list2). It returns the values that are in both lists, each value once, in the order in which they appear in list2.',
  ['t test cases; each has n and n integers, then m and m integers (up to 10000 each)', 'the common values, one line per test case; an empty line if there are none'], 'Put list1 in a HashSet, so that contains() is quick. Walk through list2 and add what is in the set to a LinkedHashSet: it drops repeats and keeps the order.',
  sol('ArrayList<Integer> intersection(ArrayList<Integer> list1, ArrayList<Integer> list2)', R`Set<Integer> first = new HashSet<>(list1);
    Set<Integer> common = new LinkedHashSet<>();
    for (int x : list2) {
      if (first.contains(x)) common.add(x);
    }
    return new ArrayList<>(common);`),
  tests('print(new Solution().intersection(read(sc, sc.nextInt()), read(sc, sc.nextInt())));', READL, OUTL),
  ['2\n4\n1 2 2 1\n2\n2 2\n3\n4 9 5\n5\n9 4 9 8 4', '2\n3\n1 2 3\n3\n4 5 6\n4\n1 2 3 4\n4\n4 3 2 1', '3\n1\n1\n1\n1\n2\n10 20\n2\n30 40\n2\n5 5\n2\n5 5', '1\n5\n500 400 300 200 100\n6\n100 300 100 500 300 700', '2\n1\n-1\n2\n1 -1\n2\n0 0\n1\n0', '1\n3\n1 2 3\n6\n3 3 2 2 1 1'],
  ['2\n9 4', '\n4 3 2 1', '1\n\n5']);

E('L7', 'exam5', 'Merge Two ArrayLists', 'Write mergeLists(list1, list2). It puts both lists together and returns the result sorted from small to large. Repeated values stay.',
  ['t test cases; each has n and n integers, then m and m integers (up to 10000 each)', 'the sorted merged list, one line per test case'], 'list1.addAll(list2) appends the whole second list. Then sort and return.',
  sol('ArrayList<Integer> mergeLists(ArrayList<Integer> list1, ArrayList<Integer> list2)', R`ArrayList<Integer> all = new ArrayList<>(list1);
    all.addAll(list2);
    Collections.sort(all);
    return all;`),
  tests('print(new Solution().mergeLists(read(sc, sc.nextInt()), read(sc, sc.nextInt())));', READL, OUTL),
  ['2\n3\n1 3 5\n3\n2 4 6\n2\n10 20\n2\n5 15', '2\n1\n100\n1\n-100\n3\n0 0 0\n3\n1 1 1', '3\n2\n-5 -10\n2\n-1 -2\n4\n1 2 3 4\n4\n4 3 2 1\n3\n5 5 5\n2\n5 5', '1\n1\n2\n5\n5 4 3 2 1', '2\n2\n9 1\n1\n5\n1\n0\n1\n0', '1\n4\n100 -100 50 -50\n3\n75 0 -75'],
  ['1 2 3 4 5 6\n5 10 15 20', '-100 100\n0 0 0 1 1 1', null]);

E('L8', 'exam5', 'Find Second Largest Element in ArrayList', 'Write secondLargest(list). It returns the second largest different value, or -1 if there is none, for example because all elements are equal.',
  [LIST, 'the second largest value or -1, one line per test case'], 'A TreeSet removes repeats and sorts. If its size is below 2, return -1. Otherwise remove the largest with pollLast() and return last().',
  sol('int secondLargest(ArrayList<Integer> list)', R`TreeSet<Integer> set = new TreeSet<>(list);
    if (set.size() < 2) return -1;
    set.pollLast();
    return set.last();`),
  tests('System.out.println(new Solution().secondLargest(read(sc, sc.nextInt())));', READL),
  ['2\n5\n1 3 7 2 5\n4\n-10 -2 -30 -5', '2\n3\n5 5 5\n4\n10 20 30 40', '3\n3\n1 2 3\n5\n9 9 8 8 7\n4\n-5 -4 -3 -2', '1\n1\n8', '2\n2\n-7 -9\n3\n4 4 3', '1\n6\n1000 1 1000 999 1000 2'],
  ['5\n-5', '-1\n30', '2\n8\n-3']);

E('L9', 'exam5', 'Rotate ArrayList by K Positions', 'Write rotateList(list, k). It moves every element k places to the right; what falls off the end comes back at the front. k can be larger than the list.',
  ['t test cases; each has n and k (0 to 10000), then n integers', 'the rotated list, one line per test case'], 'A rotation by n changes nothing, so first k = k % n. The element at position i moves to (i + k) % n. Read the other way round: position i of the result is list.get((i - k + n) % n). Ready-made: Collections.rotate(list, k).',
  sol('ArrayList<Integer> rotateList(ArrayList<Integer> list, int k)', R`int n = list.size();
    k = k % n;
    ArrayList<Integer> result = new ArrayList<>();
    for (int i = 0; i < n; i++) {
      result.add(list.get((i - k + n) % n));
    }
    return result;`),
  tests('int n = sc.nextInt(), k = sc.nextInt();\n      print(new Solution().rotateList(read(sc, n), k));', READL, OUTL),
  ['2\n5 2\n1 2 3 4 5\n3 1\n10 20 30', '2\n1 0\n99\n4 4\n1 2 3 4', '3\n3 5\n1 2 3\n2 0\n0 0\n6 3\n1 2 3 4 5 6', '1\n1 10000\n5', '2\n4 9999\n1 2 3 4\n5 4\n1 2 3 4 5', '1\n7 15\n-1 -2 -3 -4 -5 -6 -7'],
  ['4 5 1 2 3\n30 10 20', '99\n1 2 3 4', '2 3 1\n0 0\n4 5 6 1 2 3']);

E('L10', 'exam5', 'Pair Sum in ArrayList', 'Write hasPairSum(list, target). It returns true if two elements at different positions add up to target, otherwise false.',
  ['t test cases; each has n and target, then n integers (up to 10000)', 'true or false, one line per test case'], 'Keep the numbers you have already seen in a HashSet. For each x ask whether target - x was seen; only then add x, so that x is never paired with itself.',
  sol('boolean hasPairSum(ArrayList<Integer> list, int target)', R`Set<Integer> seen = new HashSet<>();
    for (int x : list) {
      if (seen.contains(target - x)) return true;
      seen.add(x);
    }
    return false;`),
  tests('int n = sc.nextInt(), target = sc.nextInt();\n      System.out.println(new Solution().hasPairSum(read(sc, n), target));', READL),
  ['2\n4 9\n2 7 11 15\n3 6\n3 2 4', '2\n3 10\n1 2 3\n2 5\n5 5', '3\n5 8\n1 2 3 4 5\n4 0\n-1 1 0 2\n3 -5\n-10 5 5', '2\n2 10\n5 5\n2 10\n5 4', '2\n3 6\n3 1 2\n2 -3\n-1 -2', '1\n6 100\n99 2 3 50 4 5'],
  ['true\ntrue', null, 'true\ntrue\ntrue']);

E('L11', 'exam5', 'Find and Remove All Duplicates', 'Write extractUnique(list). It returns a new list with every different value once; the order of the original list stays.',
  [LIST, 'the different values, one line per test case'], 'The same idea as Remove Duplicates. Another way to write it: a HashSet seen, and if (seen.add(x)) result.add(x); add() returns true only for a new value.',
  sol('ArrayList<Integer> extractUnique(ArrayList<Integer> list)', R`Set<Integer> seen = new HashSet<>();
    ArrayList<Integer> result = new ArrayList<>();
    for (int x : list) {
      if (seen.add(x)) result.add(x);
    }
    return result;`),
  tests('print(new Solution().extractUnique(read(sc, sc.nextInt())));', READL, OUTL),
  ['2\n6\n1 2 2 3 4 4\n5\n5 5 5 5 5', '2\n4\n-1 -1 0 0\n7\n10 10 20 30 30 30 40', '3\n3\n1 2 3\n5\n1 1 1 2 2\n6\n9 8 9 8 7 6', '1\n1\n-3', '2\n5\n500 100 500 300 100\n2\n2 1', '1\n7\n0 0 7 0 7 -7 0'],
  ['1 2 3 4\n5', '-1 0\n10 20 30 40', '1 2 3\n1 2\n9 8 7 6']);

// ---------------------------------------------------------------- Set
T('S', '', 'Set', 'Assignment 3 on TestPad');

E('S1', 'exam10', 'Longest Substring Without Repeating Characters', 'Write lengthOfLongestSubstring(s). It returns the length of the longest piece of s in which no character occurs twice. Use a HashSet to keep the characters of the current piece.',
  ['t, then t strings, one per line (up to 100000 characters)', 'the length, one line per string'], 'Sliding window: the set holds the characters from left to right. Take the next character; while it is already in the set, remove s.charAt(left) and do left++. Then add it. The answer is the largest size the set ever had.',
  sol('int lengthOfLongestSubstring(String s)', R`Set<Character> window = new HashSet<>();
    int left = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
      while (window.contains(s.charAt(right))) {
        window.remove(s.charAt(left));
        left++;
      }
      window.add(s.charAt(right));
      best = Math.max(best, window.size());
    }
    return best;`),
  main('int t = Integer.parseInt(sc.nextLine().trim());\n    while (t-- > 0) {\n      System.out.println(new Solution().lengthOfLongestSubstring(sc.nextLine()));\n    }'),
  ['2\nabcabcbb\nbbbbb', '2\npwwkew\nabcdefg', '3\na\nabcdefghijklmnopqrstuvwxyz\ndvdf', '2\nabba\ntmmzuxt', '1\na b c a b', '2\naab\nAaBbA'],
  ['3\n1', '3\n7', '1\n26\n3']);

E('S2', 'exam5', 'Happy Number', 'Take a number and replace it by the sum of the squares of its digits, again and again. If this reaches 1, the number is happy; otherwise it runs in a circle for ever. Write isHappy(n). Use a HashSet to notice the circle.',
  ['t, then t numbers', 'true or false, one line per number'], 'Loop while n is not 1. If seen.add(n) gives false, you have been here before: return false. The digits: n % 10 is the last one, n / 10 removes it.',
  sol('boolean isHappy(int n)', R`Set<Integer> seen = new HashSet<>();
    while (n != 1) {
      if (!seen.add(n)) return false;
      int sum = 0;
      while (n > 0) {
        int digit = n % 10;
        sum += digit * digit;
        n = n / 10;
      }
      n = sum;
    }
    return true;`),
  tests('System.out.println(new Solution().isHappy(sc.nextInt()));'),
  ['2\n19\n2', '2\n7\n1', '3\n100\n4\n20', '2\n2147483647\n1111111', '3\n10\n11\n13', '2\n986543210\n89'],
  ['true\nfalse', 'true\ntrue', 'true\nfalse\nfalse']);

E('S3', 'exam5', 'Intersection of Three Sorted Arrays', 'Three arrays are sorted and have no repeats. Write arraysIntersection(arr1, arr2, arr3). It returns the numbers that are in all three, sorted. Use a HashSet for the lookups.',
  ['t test cases; each has three arrays, each as n and n integers', 'the common numbers, one line per test case, or (empty)'], 'Put arr2 and arr3 in two sets. Walk through arr1, which is already sorted, and keep what both sets contain. Collect in a list first, because you do not know the length; then copy it into an int[].',
  sol('int[] arraysIntersection(int[] arr1, int[] arr2, int[] arr3)', R`Set<Integer> set2 = new HashSet<>(), set3 = new HashSet<>();
    for (int x : arr2) set2.add(x);
    for (int x : arr3) set3.add(x);
    List<Integer> common = new ArrayList<>();
    for (int x : arr1) {
      if (set2.contains(x) && set3.contains(x)) common.add(x);
    }
    int[] result = new int[common.size()];
    for (int i = 0; i < result.length; i++) result[i] = common.get(i);
    return result;`),
  tests('int[] r = new Solution().arraysIntersection(read(sc, sc.nextInt()), read(sc, sc.nextInt()), read(sc, sc.nextInt()));\n      if (r.length == 0) System.out.println("(empty)");\n      else print(r);', READ, OUT),
  ['2\n3\n1 2 3\n3\n2 3 4\n3\n2 3 5\n4\n1 2 3 4\n3\n2 3 4\n3\n2 3 4', '2\n3\n1 5 9\n3\n2 5 9\n3\n5 9 10\n2\n1 2\n2\n1 2\n2\n3 4', '3\n1\n1\n1\n1\n1\n1\n3\n1 2 3\n3\n1 2 3\n3\n1 2 3\n2\n1 4\n2\n2 4\n2\n4 5', '1\n1\n2000\n3\n1 1999 2000\n2\n5 2000', '2\n2\n1 2\n2\n2 3\n2\n1 3\n1\n7\n1\n8\n1\n9', '1\n6\n10 20 30 40 50 60\n5\n5 20 40 60 80\n4\n20 30 60 90'],
  ['2 3\n2 3 4', '5 9\n(empty)', '1\n1 2 3\n4']);

E('S4', 'exam5', 'First Missing Positive', 'Write firstMissingPositive(nums). It returns the smallest positive whole number (1, 2, 3, ...) that is not in the array. Use a HashSet.',
  ['t test cases; each has n, then n integers (up to 100000, can be negative)', 'the missing number, one line per test case'], 'Put all numbers in a HashSet. Then start with i = 1 and count up while the set contains i.',
  sol('int firstMissingPositive(int[] nums)', R`Set<Integer> set = new HashSet<>();
    for (int x : nums) set.add(x);
    int i = 1;
    while (set.contains(i)) i++;
    return i;`),
  tests('System.out.println(new Solution().firstMissingPositive(read(sc, sc.nextInt())));', READ),
  ['2\n3\n1 2 0\n4\n3 4 -1 1', '2\n5\n7 8 9 11 12\n4\n1 2 3 4', '3\n1\n0\n2\n1 1000\n3\n-1 -2 -3', '2\n1\n1\n1\n2', '1\n6\n2147483647 -2147483648 1 2 2 4', '1\n8\n5 1 4 2 3 3 7 6'],
  ['3\n2', '1\n5', '1\n2\n1']);

E('S5', 'exam5', 'Distinct Prime Factors', 'All numbers of the array are multiplied. Write distinctPrimeFactors(nums). It returns how many different prime numbers divide that product. Use a TreeSet.',
  ['t test cases; each has n, then n integers from 1 to 1000 (n up to 10000)', 'the number of different primes, one line per test case'], 'Never compute the product, it is far too large. The primes of the product are the primes of the single numbers. For each x: for p = 2, 3, ... while p * p <= x, divide x by p as long as it goes and add p. If x > 1 is left at the end, x itself is prime.',
  sol('int distinctPrimeFactors(int[] nums)', R`Set<Integer> primes = new TreeSet<>();
    for (int x : nums) {
      for (int p = 2; p * p <= x; p++) {
        while (x % p == 0) {
          primes.add(p);
          x = x / p;
        }
      }
      if (x > 1) primes.add(x);
    }
    return primes.size();`),
  tests('System.out.println(new Solution().distinctPrimeFactors(read(sc, sc.nextInt())));', READ),
  ['2\n6\n2 4 3 7 10 6\n4\n2 4 8 16', '2\n3\n2 3 5\n2\n10 15', '3\n1\n7\n2\n13 17\n3\n2 3 5', '2\n1\n1\n3\n1 1 1', '1\n5\n997 991 1000 999 961', '2\n2\n30 77\n2\n25 49'],
  ['4\n1', null, '1\n2\n3'], [[/TreeSet/, 'The question asks for a TreeSet.']]);

E('S6', 'exam5', 'Keyboard Row', 'The letters of a keyboard are in three rows: qwertyuiop, asdfghjkl and zxcvbnm. Write findWords(words). It returns the words that can be typed with the letters of one row only. Capital letters count like small ones. Use a HashSet.',
  ['t test cases; each has n, then n words', 'the words that fit, one line per test case'], 'For a word, put its small letters in a set. It fits if the set of one row contains them all: row.containsAll(letters). Keep the word as it was given, with its capitals.',
  sol('String[] findWords(String[] words)', R`String[] rows = { "qwertyuiop", "asdfghjkl", "zxcvbnm" };
    List<String> result = new ArrayList<>();
    for (String word : words) {
      Set<Character> letters = new HashSet<>();
      for (char ch : word.toLowerCase().toCharArray()) letters.add(ch);
      for (String r : rows) {
        Set<Character> row = new HashSet<>();
        for (char ch : r.toCharArray()) row.add(ch);
        if (row.containsAll(letters)) result.add(word);
      }
    }
    return result.toArray(new String[0]);`),
  tests('String[] words = new String[sc.nextInt()];\n      for (int i = 0; i < words.length; i++) words[i] = sc.next();\n      System.out.println(String.join(" ", new Solution().findWords(words)));'),
  ['2\n4\nHello Alaska Dad Peace\n2\nomk test', '2\n3\nadsfj qwer zxcv\n3\nA a B', '3\n1\nqwertyuiop\n2\nasdfghjkl zxcvbnm\n3\ntypewriter hello world', '1\n4\nZoo mmm Pop LaSt', '2\n2\nqaz wsx\n1\nTRUE', '1\n5\nflask glass salad jazz quiet'],
  [null, null, 'qwertyuiop\nasdfghjkl zxcvbnm\ntypewriter'], [[/HashSet/, 'The question asks for a HashSet.']]);

E('S7', 'exam10', 'Maximum Consecutive Set Length', 'Write longestConsecutive(nums). It returns the length of the longest run of consecutive numbers (like 4, 5, 6, 7) that can be formed from the array, in any order. It has to be quick: do not sort.',
  ['t test cases; each has n, then n integers (n from 0 to 100000)', 'the length, one line per test case'], 'Put everything in a HashSet. A run starts at x only if x - 1 is not in the set. From each start count up while the next number is in the set, and keep the longest.',
  sol('int longestConsecutive(int[] nums)', R`Set<Integer> set = new HashSet<>();
    for (int x : nums) set.add(x);
    int best = 0;
    for (int x : set) {
      if (set.contains(x - 1)) continue;
      int length = 1;
      while (set.contains(x + length)) length++;
      best = Math.max(best, length);
    }
    return best;`),
  tests('System.out.println(new Solution().longestConsecutive(read(sc, sc.nextInt())));', READ),
  ['2\n6\n100 4 200 1 3 2\n10\n0 3 7 2 5 8 4 6 0 1', '2\n5\n1 2 3 4 5\n4\n-1 0 1 2', '3\n6\n5 6 7 8 9 10\n7\n1 2 0 1 2 1 2\n1\n10', '2\n0\n2\n5 5', '1\n8\n-3 -1 -2 10 11 12 13 -5', '1\n9\n1000000000 -1000000000 1 3 5 7 9 8 999999999'],
  ['4\n9', '5\n4', '6\n3\n1']);

E('S8', 'exam5', 'Find All Disappeared Numbers', 'An array of n numbers holds only values from 1 to n. Write findDisappearedNumbers(nums). It returns all numbers from 1 to n that are missing, from small to large.',
  ['t test cases; each has n, then n integers from 1 to n (n up to 100000)', 'the missing numbers, one line per test case, or (empty)'], 'Put the array in a HashSet. Then go from 1 to nums.length and collect every number the set does not contain.',
  sol('List<Integer> findDisappearedNumbers(int[] nums)', R`Set<Integer> set = new HashSet<>();
    for (int x : nums) set.add(x);
    List<Integer> missing = new ArrayList<>();
    for (int i = 1; i <= nums.length; i++) {
      if (!set.contains(i)) missing.add(i);
    }
    return missing;`),
  tests('List<Integer> r = new Solution().findDisappearedNumbers(read(sc, sc.nextInt()));\n      if (r.isEmpty()) System.out.println("(empty)");\n      else print(r);', READ, OUTL),
  ['2\n8\n4 3 2 7 8 2 3 1\n2\n1 1', '2\n3\n1 2 3\n3\n3 2 1', '3\n4\n1 1 1 1\n5\n1 2 3 4 5\n3\n1 2 3', '2\n1\n1\n2\n2 2', '1\n6\n6 6 6 1 1 1', '1\n10\n10 9 8 8 6 5 5 3 2 2'],
  ['5 6\n2', '(empty)\n(empty)', '2 3 4\n(empty)\n(empty)']);

E('S9', 'exam10', 'Sort by Frequency (TreeSet)', 'Write frequencySort(words). It returns the different words, the most frequent first; equally frequent words in alphabetical order. Use a TreeSet with your own Comparator.',
  ['t test cases; each has n, then n words in small letters (n up to 10000)', 'the words in that order, one line per test case'], 'First count with a HashMap. Then create new TreeSet<>(comparator) and add all keys. The comparator compares count.get(b) with count.get(a); if they are equal, a.compareTo(b).',
  sol('List<String> frequencySort(String[] words)', R`Map<String, Integer> count = new HashMap<>();
    for (String w : words) count.put(w, count.getOrDefault(w, 0) + 1);
    TreeSet<String> sorted = new TreeSet<>(new Comparator<String>() {
      public int compare(String a, String b) {
        int c = Integer.compare(count.get(b), count.get(a));
        if (c != 0) return c;
        return a.compareTo(b);
      }
    });
    sorted.addAll(count.keySet());
    return new ArrayList<>(sorted);`),
  tests('String[] words = new String[sc.nextInt()];\n      for (int i = 0; i < words.length; i++) words[i] = sc.next();\n      print(new Solution().frequencySort(words));', OUTL),
  ['2\n6\napple banana apple cherry banana apple\n3\na a a', '2\n4\nb a b a\n4\nz y x w', '3\n2\nhello world\n5\nc b a c b\n5\ndog cat dog cat dog', '1\n1\nsolo', '1\n9\nd d c c b b a a a', '2\n3\nab a b\n6\nz z z y y x'],
  ['apple banana cherry\na', 'a b\nw x y z', 'hello world\nb c a\ndog cat'], [[/TreeSet/, 'The question asks for a TreeSet.']]);

E('S10', 'exam10', 'Union and Intersection of Multiple Sets', 'Write unionAndIntersection(arrays). It returns one list: first the union (all numbers that are in any array), then the intersection (the numbers that are in every array). Both parts are sorted and without repeats.',
  ['t test cases; each has m, then m arrays, each as n and n integers', 'union and intersection in one line per test case'], 'Two TreeSets. For each array build a set of its numbers: union.addAll(current). The first array starts the intersection, every further one does common.retainAll(current). At the end add both to one list.',
  sol('List<Integer> unionAndIntersection(int[][] arrays)', R`Set<Integer> union = new TreeSet<>(), common = new TreeSet<>();
    for (int i = 0; i < arrays.length; i++) {
      Set<Integer> current = new TreeSet<>();
      for (int x : arrays[i]) current.add(x);
      union.addAll(current);
      if (i == 0) common.addAll(current);
      else common.retainAll(current);
    }
    List<Integer> result = new ArrayList<>(union);
    result.addAll(common);
    return result;`),
  tests('int[][] arrays = new int[sc.nextInt()][];\n      for (int i = 0; i < arrays.length; i++) arrays[i] = read(sc, sc.nextInt());\n      print(new Solution().unionAndIntersection(arrays));', READ, OUTL),
  ['2\n3\n3\n3 1 2\n3\n2 3 4\n3\n3 2 5\n2\n2\n1 2\n2\n2 3', '2\n1\n3\n1 1 1\n2\n2\n1 2\n2\n3 4', '2\n3\n1\n5\n1\n5\n1\n5\n2\n2\n1 2\n2\n3 4', '1\n3\n2\n9 8\n0\n2\n8 9', '1\n2\n4\n1000 1 1000 1\n3\n1 500 1000', '1\n4\n3\n7 6 5\n3\n6 5 4\n3\n5 4 3\n2\n5 9'],
  ['1 2 3 4 5 2 3\n1 2 3 2', '1 1\n1 2 3 4', '5 5\n1 2 3 4']);

// ---------------------------------------------------------------- Map
T('M', '', 'Map', 'Assignment 2 on TestPad');

E('M1', 'exam5', 'Find the First Non-Repeated Character', 'Write firstNonRepeatedChar(s). It returns the first character that occurs only once in s. If every character repeats, return the null character \'\\0\'.',
  ['one line of text (up to 10000 characters)', 'the character, or null'], 'Count every character in a LinkedHashMap, which keeps the order. Walk through its keys; the first one with count 1 is the answer. After the loop: return \'\\0\'.',
  sol('char firstNonRepeatedChar(String s)', R`Map<Character, Integer> count = new LinkedHashMap<>();
    for (char ch : s.toCharArray()) {
      count.put(ch, count.getOrDefault(ch, 0) + 1);
    }
    for (char ch : count.keySet()) {
      if (count.get(ch) == 1) return ch;
    }
    return '\0';`),
  main('char ch = new Solution().firstNonRepeatedChar(sc.nextLine());\n    System.out.println(ch == 0 ? "null" : String.valueOf(ch));'),
  ['swiss', 'aabb', 'programming', 'z', 'a1b1a2b', 'Level level'],
  ['w', 'null', 'p']);

E('M2', 'exam5', 'Find all pairs with K difference', 'The numbers of the array are all different. Write getPairsCount(arr, n, k). It returns how many pairs have the difference k.',
  ['t test cases; each has n and k, then n different integers (n up to 100000)', 'the number of pairs, one line per test case'], 'Put all numbers in a HashSet. For each x ask whether x + k is in the set too. Asking only for x + k, not x - k, counts every pair once.',
  res('int getPairsCount(int arr[], int n, int k)', R`Set<Integer> set = new HashSet<>();
    for (int x : arr) set.add(x);
    int pairs = 0;
    for (int x : arr) {
      if (set.contains(x + k)) pairs++;
    }
    return pairs;`),
  tests('int n = sc.nextInt(), k = sc.nextInt();\n      System.out.println(Result.getPairsCount(read(sc, n), n, k));', READ),
  ['3\n10 7\n1 2 3 4 5 6 7 8 9 10\n5 4\n4 2 3 1 10\n6 27\n10 15 38 22 11 36', '1\n1 5\n5', '2\n4 1\n4 3 2 1\n3 100\n-50 50 0', '1\n5 100000000\n1 2 3 4 5', '2\n6 2\n1 3 5 7 9 11\n4 3\n-3 0 3 6', '1\n8 10\n30 10 20 0 -10 5 15 -5'],
  ['3\n0\n1']);

E('M3', 'exam5', 'Find out the winner', 'Each word in the array is one vote. Write inspectStrings(words). It returns the word with the most votes. If several have the most, return the one that comes last in the alphabet.',
  ['n, then n words, one per line (n up to 100000)', 'the winner'], 'Count in a HashMap. Walk through the entries and keep the best: take the new one if its count is higher, or if the count is equal and word.compareTo(best) > 0.',
  res('String inspectStrings(String[] words)', R`Map<String, Integer> votes = new HashMap<>();
    for (String w : words) votes.put(w, votes.getOrDefault(w, 0) + 1);
    String best = "";
    int most = 0;
    for (Map.Entry<String, Integer> e : votes.entrySet()) {
      int v = e.getValue();
      if (v > most || (v == most && e.getKey().compareTo(best) > 0)) {
        best = e.getKey();
        most = v;
      }
    }
    return best;`),
  main('String[] words = new String[sc.nextInt()];\n    for (int i = 0; i < words.length; i++) words[i] = sc.next();\n    System.out.println(Result.inspectStrings(words));'),
  ['6\nAmit\nGirdhar\nAmit\nGirdhar\nGirdhar\nAmit', '7\nAmit\nGirdhar\nAmit\nGirdhar\nGirdhar\nAmit\nAmit', '1\nzoya', '4\nd\nc\nb\na', '7\nravi\nasha\nravi\nasha\nom\nom\nom', '6\nab\nabc\nab\nabc\na\na'],
  ['Girdhar', 'Amit']);

E('M4', 'exam5', 'Count frequency of each character', 'Write countFrequency(str). It prints every different character followed by how often it occurs, separated by spaces, in the order in which the characters first appear.',
  ['one word in small letters (up to 100000)', 'for helloworld: h1 e1 l3 o2 w1 r1 d1'], 'A LinkedHashMap keeps the order of first appearance. The method is void: print inside it with System.out.print(key + "" + value + " "). Without the "" Java would add the char and the number.',
  res('void countFrequency(String str)', R`Map<Character, Integer> count = new LinkedHashMap<>();
    for (char ch : str.toCharArray()) {
      count.put(ch, count.getOrDefault(ch, 0) + 1);
    }
    for (Map.Entry<Character, Integer> e : count.entrySet()) {
      System.out.print(e.getKey() + "" + e.getValue() + " ");
    }`),
  main('Result.countFrequency(sc.next());'),
  ['codequotient', 'helloworld', 'a', 'zzzyyx', 'abcabcabcabc', 'mississippi'],
  ['c1 o2 d1 e2 q1 u1 t2 i1 n1', 'h1 e1 l3 o2 w1 r1 d1']);

E('M5', 'exam5', 'Kth distinct element', 'Here a distinct element is one that occurs exactly once in the array. Write kthDistinctElement(arr, N, K). It returns the K-th distinct element from left to right, or 0 if there are fewer than K.',
  ['t test cases; each has N, then N integers (up to 100000), then K', 'the element or 0, one line per test case'], 'Two passes. First count everything in a HashMap. Then walk through the array again; each element with count 1 lowers K by one, and when K reaches 0 you have it.',
  res('int kthDistinctElement(int arr[], int N, int K)', R`Map<Integer, Integer> count = new HashMap<>();
    for (int x : arr) count.put(x, count.getOrDefault(x, 0) + 1);
    for (int x : arr) {
      if (count.get(x) == 1) {
        K--;
        if (K == 0) return x;
      }
    }
    return 0;`),
  tests('int n = sc.nextInt();\n      int[] arr = read(sc, n);\n      System.out.println(Result.kthDistinctElement(arr, n, sc.nextInt()));', READ),
  ['3\n6\n6 11 4 11 9 4\n2\n5\n7 6 7 3 6\n1\n6\n8 5 3 5 5 5\n4', '1\n1\n5\n1', '2\n4\n2 2 3 3\n1\n4\n4 3 2 1\n4', '2\n3\n9 9 9\n3\n3\n9 8 9\n1', '1\n7\n1 2 3 1 2 4 5\n2', '2\n5\n100000 1 100000 2 3\n3\n2\n1 2\n2'],
  ['9\n3\n0']);

E('M6', 'exam5', 'Maximum Frequency in a sequence', 'Write maxFrequency(A, n). It returns the number that occurs most often. If several do, return the smallest of them.',
  ['t test cases; each has n, then n integers from 0 to 1000 (n up to 100000)', 'the number, one line per test case'], 'Count in a TreeMap: its keys come from small to large. Keep the best with > (not >=), then the smaller number wins a tie.',
  res('int maxFrequency(int A[], int n)', R`Map<Integer, Integer> count = new TreeMap<>();
    for (int x : A) count.put(x, count.getOrDefault(x, 0) + 1);
    int best = 0, most = 0;
    for (Map.Entry<Integer, Integer> e : count.entrySet()) {
      if (e.getValue() > most) {
        best = e.getKey();
        most = e.getValue();
      }
    }
    return best;`),
  tests('int n = sc.nextInt();\n      System.out.println(Result.maxFrequency(read(sc, n), n));', READ),
  ['3\n7\n2 4 5 2 3 2 4\n6\n1 2 1 1 2 1\n10\n1 1 1 1 1 1 1 1 1 1', '2\n4\n5 5 1 1\n1\n0', '1\n5\n9 8 7 6 5', '1\n8\n1000 1000 999 999 3 3 4 4', '2\n3\n0 1 1\n3\n0 0 1', '1\n9\n10 20 30 20 10 30 30 40 10'],
  ['2\n1\n1']);

E('M7', 'exam5', 'Pair with the given sum', 'The array is sorted. Write pairSum(arr, n, k). It returns true if two elements at different positions add up to k, otherwise false.',
  ['t test cases; each has n, then n integers (n up to 100000), then k', 'Found or Not Found, one line per test case'], 'The HashSet way: for each x, was k - x seen before? Or use that the array is sorted: one index at each end; if the sum is too small move the left one, if it is too large move the right one.',
  res('boolean pairSum(int arr[], int n, int k)', R`int left = 0, right = n - 1;
    while (left < right) {
      int sum = arr[left] + arr[right];
      if (sum == k) return true;
      if (sum < k) left++;
      else right--;
    }
    return false;`),
  tests('int n = sc.nextInt();\n      int[] arr = read(sc, n);\n      System.out.println(Result.pairSum(arr, n, sc.nextInt()) ? "Found" : "Not Found");', READ),
  ['2\n5\n1 3 4 6 7\n9\n6\n-3 -1 4 5 7 12\n7', '2\n1\n5\n10\n2\n5 5\n10', '2\n4\n1 2 3 4\n8\n4\n1 2 3 4\n7', '1\n5\n-1000000000 -5 0 5 1000000000\n0', '2\n3\n1 4 9\n8\n3\n-9 -4 -1\n-5', '1\n8\n1 1 2 3 5 8 13 21\n34'],
  ['Found\nNot Found']);

E('M8', 'exam10', 'Array Pair Sum Divisibility Problem', 'The array has an even number of elements. Write isArrayDivisibleInPairs(a, n, k). It returns 1 if all elements can be put into pairs so that the sum of every pair is divisible by k, otherwise 0.',
  ['n, then n integers (up to 100000), then k', '1 or 0'], 'Only the remainders x % k matter. Remainder r needs a partner with remainder k - r, so both must occur equally often. Remainder 0 pairs with itself, and so does k / 2: those must occur an even number of times. Count the remainders in a HashMap. Compare counts with equals, not ==.',
  res('int isArrayDivisibleInPairs(int a[], int n, int k)', R`Map<Integer, Integer> count = new HashMap<>();
    for (int x : a) {
      int r = x % k;
      count.put(r, count.getOrDefault(r, 0) + 1);
    }
    for (int r : count.keySet()) {
      int c = count.get(r);
      if (r == 0 || 2 * r == k) {
        if (c % 2 != 0) return 0;
      } else {
        int partner = count.getOrDefault(k - r, 0);
        if (c != partner) return 0;
      }
    }
    return 1;`),
  main('int n = sc.nextInt();\n    int[] a = read(sc, n);\n    System.out.println(Result.isArrayDivisibleInPairs(a, n, sc.nextInt()));', READ),
  ['4\n8 4 5 7\n4', '4\n1 2 3 4\n7', '2\n3 3\n6', '6\n9 7 5 3 1 1\n6', '4\n2 2 2 4\n4', '2\n5 8\n1'],
  ['1']);

E('M9', 'exam10', 'Largest subarray with 0 (ZERO) sum', 'Write largSubArray(ar, n). It returns the length of the longest run of neighbouring elements whose sum is 0, or -1 if there is none.',
  ['n, then n integers', 'the length or -1'], 'Keep a running sum. If the running sum has the same value at two positions, everything between them adds up to 0. So store in a HashMap the first position of each sum, starting with sum 0 at position -1. When a sum comes back, i - first position is a length.',
  res('int largSubArray(int ar[], int n)', R`Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    int sum = 0, best = -1;
    for (int i = 0; i < n; i++) {
      sum += ar[i];
      if (first.containsKey(sum)) best = Math.max(best, i - first.get(sum));
      else first.put(sum, i);
    }
    return best;`),
  main('int n = sc.nextInt();\n    System.out.println(Result.largSubArray(read(sc, n), n));', READ),
  ['8\n11 2 -2 10 1 -4 -7 19', '3\n1 2 3', '4\n1 -1 2 -2', '1\n0', '6\n5 0 0 0 7 0', '7\n3 4 -7 1 2 -3 9'],
  ['6']);

// ---------------------------------------------------------------- Queue
T('Q', '', 'Queue', 'Assignment 1 on TestPad');

E('Q1', 'exam5', 'Reverse a given queue', 'Write reverseQueue(q). It turns the order of the queue around. The queue is the small class QueueArray below, not one from java.util.',
  ['t test cases; each has n (up to 100), then n integers in the order they join', 'the reversed queue, one line per test case'], 'Take out everything from the front and push it on a stack, then put it back with enqueue. dequeue() returns nothing here, so read q.array[q.front] first. The queue is empty when front is -1.',
  R`class QueueArray {
  int SIZE = 100;
  int front = -1;
  int rear = -1;
  int array[] = new int[SIZE];

  void enqueue(int item) {
    if (front == -1) front = 0;
    array[++rear] = item;
  }

  void dequeue() {
    if (front == rear) front = rear = -1;
    else front++;
  }
}

class Result {
  static void reverseQueue(QueueArray q) {
    «Deque<Integer> stack = new ArrayDeque<>();
    while (q.front != -1) {
      stack.push(q.array[q.front]);
      q.dequeue();
    }
    while (!stack.isEmpty()) q.enqueue(stack.pop());¦// Write your code here»
  }
}`,
  tests('QueueArray q = new QueueArray();\n      int n = sc.nextInt();\n      for (int i = 0; i < n; i++) q.enqueue(sc.nextInt());\n      Result.reverseQueue(q);\n      StringBuilder sb = new StringBuilder();\n      for (int i = q.front; i >= 0 && i <= q.rear; i++) sb.append(q.array[i]).append(" ");\n      System.out.println(sb.toString().trim());'),
  ['2\n4\n1 2 3 4\n5\n10 20 30 50 40', '1\n3\n5 6 7', '2\n2\n1 2\n3\n9 9 1', '1\n10\n1 2 3 4 5 6 7 8 9 10', '1\n4\n-1 0 -1 5', '3\n2\n8 7\n2\n6 5\n2\n4 3'],
  ['4 3 2 1\n40 50 30 20 10']);

E('Q2', 'exam5', 'Connect the sticks of different lengths with minimum cost', 'Joining two sticks costs the sum of their lengths, and gives one stick of that length. Write connectCost(lengths, n). It returns the lowest total cost to join all sticks into one.',
  ['t test cases; each has n, then n lengths (n up to 100000)', 'the lowest cost, one line per test case'], 'Always join the two shortest. A PriorityQueue gives you the shortest with poll(). While more than one stick is left: take two, add their sum to the cost, put the sum back.',
  res('int connectCost(int lengths[], int n)', R`PriorityQueue<Integer> sticks = new PriorityQueue<>();
    for (int x : lengths) sticks.add(x);
    int cost = 0;
    while (sticks.size() > 1) {
      int joined = sticks.poll() + sticks.poll();
      cost += joined;
      sticks.add(joined);
    }
    return cost;`),
  tests('int n = sc.nextInt();\n      System.out.println(Result.connectCost(read(sc, n), n));', READ),
  ['2\n3\n3 6 1\n4\n4 2 3 6', '1\n1\n7', '2\n2\n5 5\n5\n1 1 1 1 1', '1\n6\n1000 1 1000 1 1000 1', '1\n8\n8 7 6 5 4 3 2 1', '2\n3\n10 20 30\n4\n2 2 3 3'],
  ['14\n29']);

E('Q3', 'exam5', 'Connect the rods for maximum reward', 'Joining two rods earns the sum of their lengths, and gives one rod of that length. Write maxReward(lengths, n). It returns the highest total you can earn by joining all rods into one.',
  ['t test cases; each has n, then n lengths (n up to 100000)', 'the highest reward, one line per test case'], 'The opposite of the sticks: always join the two longest. Use a PriorityQueue with Collections.reverseOrder(). The total can be very large, so it must be a long.',
  res('long maxReward(int lengths[], int n)', R`PriorityQueue<Integer> rods = new PriorityQueue<>(Collections.reverseOrder());
    for (int x : lengths) rods.add(x);
    long reward = 0;
    while (rods.size() > 1) {
      int joined = rods.poll() + rods.poll();
      reward += joined;
      rods.add(joined);
    }
    return reward;`),
  tests('int n = sc.nextInt();\n      System.out.println(Result.maxReward(read(sc, n), n));', READ),
  ['2\n3\n3 6 1\n4\n4 2 3 6', '1\n1\n7', '2\n2\n5 5\n5\n1 1 1 1 1', '1\n6\n1000 1 1000 1 1000 1', '1\n8\n1 2 3 4 5 6 7 8', '2\n3\n10 20 30\n4\n2 2 3 3'],
  ['19\n38']);

E('Q4', 'exam5', 'Conveyor Belt Product Reverser', 'Products wait in a queue, given as an array from front to rear. Write reverseQueue(arr). It returns a new array with the products in reverse order. Use a stack.',
  ['n, then n integers', 'the reversed queue in one line'], 'Push every element on an ArrayDeque, then pop them one by one into the result: last in, first out.',
  sol('int[] reverseQueue(int[] arr)', R`Deque<Integer> stack = new ArrayDeque<>();
    for (int x : arr) stack.push(x);
    int[] result = new int[arr.length];
    for (int i = 0; i < result.length; i++) result[i] = stack.pop();
    return result;`),
  main('print(new Solution().reverseQueue(read(sc, sc.nextInt())));', READ, OUT),
  ['5\n1 2 3 4 5', '3\n10 20 30', '1\n7', '2\n-1 -2', '6\n4 4 5 5 6 6', '8\n100000 -100000 0 1 2 3 4 5'],
  ['5 4 3 2 1', '30 20 10', '7']);

E('Q5', 'exam10', 'Design Phone Directory', 'Write the class PhoneDirectory. The constructor makes the numbers 0 to maxNumbers - 1 free. get() gives out the number that has been free the longest, or -1 if none is free. check(number) tells whether a number is free. release(number) makes it free again; it then waits behind the other free numbers. All of them should be quick.',
  ['maxNumbers, then one command per line: get, check x or release x', 'one line for every get and every check'], 'Two fields: a Queue<Integer> for the order in which numbers are given out, and a HashSet<Integer> of the free numbers for check(). Change both together. In release, add to the queue only if the number was not free already.',
  R`class PhoneDirectory {
  «private Queue<Integer> waiting = new LinkedList<>();
  private Set<Integer> free = new HashSet<>();

  ¦»public PhoneDirectory(int maxNumbers) {
    «for (int i = 0; i < maxNumbers; i++) {
      waiting.offer(i);
      free.add(i);
    }¦// Write your code here»
  }

  public int get() {
    «if (waiting.isEmpty()) return -1;
    int number = waiting.poll();
    free.remove(number);
    return number;¦// Write your code here»
  }

  public boolean check(int number) {
    «return free.contains(number);¦// Write your code here»
  }

  public void release(int number) {
    «if (free.add(number)) waiting.offer(number);¦// Write your code here»
  }
}`,
  main('PhoneDirectory d = new PhoneDirectory(sc.nextInt());\n    while (sc.hasNext()) {\n      String cmd = sc.next();\n      if (cmd.equals("get")) System.out.println(d.get());\n      else if (cmd.equals("check")) System.out.println(d.check(sc.nextInt()));\n      else d.release(sc.nextInt());\n    }'),
  ['3\nget\nget\ncheck 0\ncheck 2\nrelease 0\nget\ncheck 0', '1\nget\nget\nrelease 0\nget', '2\ncheck 0\ncheck 1\nget\ncheck 0', '2\nrelease 1\nget\nget\nget', '3\nget\nget\nget\nrelease 2\nrelease 0\nrelease 2\nget\nget\nget', '4\nget\nrelease 0\nget\nget\nget\nget\ncheck 3'],
  [null, '0\n-1\n0']);

E('Q6', 'exam5', 'Generate Binary Numbers using Queue', 'Write generateBinaryNumbers(n). It returns the binary numbers of 1 to n as strings. Use a queue: start with "1"; take the front out, keep it, and put front + "0" and front + "1" at the end.',
  ['n (up to 10000)', 'the n binary numbers in one line'], 'Queue<String> q = new LinkedList<>(). Loop n times: poll, store in the result array, offer the two children.',
  sol('String[] generateBinaryNumbers(int n)', R`String[] result = new String[n];
    Queue<String> queue = new LinkedList<>();
    queue.offer("1");
    for (int i = 0; i < n; i++) {
      String s = queue.poll();
      result[i] = s;
      queue.offer(s + "0");
      queue.offer(s + "1");
    }
    return result;`),
  main('System.out.println(String.join(" ", new Solution().generateBinaryNumbers(sc.nextInt())));'),
  ['5', '3', '1', '2', '16', '33'],
  ['1 10 11 100 101', '1 10 11', '1']);

E('Q7', 'exam5', 'K-th Largest Element in an Array', 'Write findKthLargest(nums, k). It returns the k-th largest element; repeated values count one by one. Use a PriorityQueue that never holds more than k numbers.',
  ['n and k, then n integers (n up to 100000)', 'the k-th largest element'], 'A normal PriorityQueue has the smallest on top. Add each number; if the size is above k, poll() throws away the smallest. At the end the k largest are left, and peek() is the smallest of them.',
  sol('int findKthLargest(int[] nums, int k)', R`PriorityQueue<Integer> heap = new PriorityQueue<>();
    for (int x : nums) {
      heap.add(x);
      if (heap.size() > k) heap.poll();
    }
    return heap.peek();`),
  main('int n = sc.nextInt(), k = sc.nextInt();\n    System.out.println(new Solution().findKthLargest(read(sc, n), k));', READ),
  ['6 2\n3 2 1 5 6 4', '9 4\n3 2 3 1 2 4 5 5 6', '1 1\n1', '5 5\n10 -10 0 5 -5', '4 2\n7 7 7 1', '8 3\n-1 -2 -3 -4 -5 -6 -7 -8'],
  ['5', '4', '1'], [[/PriorityQueue/, 'The question asks for a PriorityQueue.']]);

E('Q8', 'exam5', 'K-th Smallest Element', 'Write findKthSmallest(nums, k). It returns the k-th smallest element; repeated values count one by one. Use a PriorityQueue with the largest on top that never holds more than k numbers.',
  ['n and k, then n integers (n up to 100000)', 'the k-th smallest element'], 'new PriorityQueue<>(Collections.reverseOrder()) has the largest on top. Add each number; if the size is above k, poll() throws away the largest. peek() is the answer.',
  sol('int findKthSmallest(int[] nums, int k)', R`PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
    for (int x : nums) {
      heap.add(x);
      if (heap.size() > k) heap.poll();
    }
    return heap.peek();`),
  main('int n = sc.nextInt(), k = sc.nextInt();\n    System.out.println(new Solution().findKthSmallest(read(sc, n), k));', READ),
  ['6 2\n3 2 1 5 6 4', '9 4\n3 2 3 1 2 4 5 5 6', '1 1\n1', '5 5\n10 -10 0 5 -5', '4 2\n7 1 1 1', '8 3\n-1 -2 -3 -4 -5 -6 -7 -8'],
  ['2', '3', '1'], [[/PriorityQueue/, 'The question asks for a PriorityQueue.']]);

E('Q9', 'exam5', 'Library Book Return Queue', 'A queue of books is given as an array, front first. Write reverseKElements(arr, k). It turns around the order of the first k books; the others stay where they are.',
  ['t test cases; each has n and k (1 to n), then n integers', 'the new queue, one line per test case'], 'Push the first k on a stack and pop them back into places 0 to k - 1. Or swap with two indexes: i = 0 and j = k - 1, until they meet.',
  sol('int[] reverseKElements(int[] arr, int k)', R`Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < k; i++) stack.push(arr[i]);
    for (int i = 0; i < k; i++) arr[i] = stack.pop();
    return arr;`),
  tests('int n = sc.nextInt(), k = sc.nextInt();\n      print(new Solution().reverseKElements(read(sc, n), k));', READ, OUT),
  ['2\n4 2\n1 2 3 4\n5 3\n10 20 30 40 50', '1\n3 3\n7 8 9', '1\n5 1\n100 200 300 400 500', '2\n1 1\n4\n2 2\n1 2', '1\n6 5\n1 2 3 4 5 6', '1\n8 4\n9 9 8 8 7 7 6 6'],
  ['2 1 3 4\n30 20 10 40 50', '9 8 7', '100 200 300 400 500']);

E('Q10', 'exam10', 'Merge K Sorted Arrays', 'Write mergeKArrays(arrays). Every array is already sorted. It returns one sorted array with all elements. Use a PriorityQueue that holds the next element of each array.',
  ['k, then k arrays, each as its size (can be 0) and its elements', 'the merged array in one line; an empty line if there is nothing'], 'Put int[] { value, array number, position } in the queue, ordered by value. Start with the first element of every array that is not empty. Take the smallest out, write it to the result, and put in the next element of the same array.',
  sol('int[] mergeKArrays(int[][] arrays)', R`PriorityQueue<int[]> heap = new PriorityQueue<>(new Comparator<int[]>() {
      public int compare(int[] a, int[] b) {
        return Integer.compare(a[0], b[0]);
      }
    });
    int total = 0;
    for (int i = 0; i < arrays.length; i++) {
      total += arrays[i].length;
      if (arrays[i].length > 0) heap.add(new int[] { arrays[i][0], i, 0 });
    }
    int[] result = new int[total];
    for (int k = 0; k < total; k++) {
      int[] top = heap.poll();
      result[k] = top[0];
      int from = top[1], next = top[2] + 1;
      if (next < arrays[from].length) heap.add(new int[] { arrays[from][next], from, next });
    }
    return result;`),
  main('int[][] arrays = new int[sc.nextInt()][];\n    for (int i = 0; i < arrays.length; i++) arrays[i] = read(sc, sc.nextInt());\n    print(new Solution().mergeKArrays(arrays));', READ, OUT),
  ['3\n3\n1 4 5\n3\n1 3 4\n2\n2 6', '1\n0\n', '2\n2\n1 2\n1\n3', '0', '4\n1\n9\n0\n\n2\n-5 10\n3\n-7 -6 100', '3\n2\n1 1\n2\n1 1\n2\n0 2'],
  ['1 1 2 3 4 4 5 6', '', '1 2 3'], [[/PriorityQueue/, 'The question asks for a PriorityQueue.']]);

E('Q11', 'exam5', 'Merge Two Sorted Arrays using Heap', 'Write mergeSortedArrays(arr1, arr2). Both arrays are sorted. It returns one sorted array with all elements. Use a PriorityQueue.',
  ['n1 and n1 integers, then n2 and n2 integers (a size can be 0)', 'the merged array in one line'], 'The simple way: add all elements of both arrays to a PriorityQueue and poll() them one after the other into the result.',
  sol('int[] mergeSortedArrays(int[] arr1, int[] arr2)', R`PriorityQueue<Integer> heap = new PriorityQueue<>();
    for (int x : arr1) heap.add(x);
    for (int x : arr2) heap.add(x);
    int[] result = new int[arr1.length + arr2.length];
    for (int i = 0; i < result.length; i++) result[i] = heap.poll();
    return result;`),
  main('print(new Solution().mergeSortedArrays(read(sc, sc.nextInt()), read(sc, sc.nextInt())));', READ, OUT),
  ['3\n1 3 5\n4\n2 4 6 8', '2\n10 20\n3\n5 15 25', '0\n\n1\n7', '2\n-5 -5\n0\n', '3\n1 1 1\n3\n1 1 2', '4\n-100000 0 1 100000\n3\n-1 0 99999'],
  ['1 2 3 4 5 6 8', '5 10 15 20 25', '7'], [[/PriorityQueue/, 'The question asks for a PriorityQueue.']]);

E('Q12', 'exam5', 'Mirror Image Queue', 'Write mirrorQueue(arr). It returns the names of the queue followed by the same names in reverse order.',
  ['n, then n words, one per line', 'the mirrored queue in one line'], 'The result has 2 * n places. Name i goes to place i and also to place 2 * n - 1 - i.',
  sol('String[] mirrorQueue(String[] arr)', R`int n = arr.length;
    String[] result = new String[2 * n];
    for (int i = 0; i < n; i++) {
      result[i] = arr[i];
      result[2 * n - 1 - i] = arr[i];
    }
    return result;`),
  main('String[] arr = new String[sc.nextInt()];\n    for (int i = 0; i < arr.length; i++) arr[i] = sc.next();\n    System.out.println(String.join(" ", new Solution().mirrorQueue(arr)));'),
  ['2\nCode\nQuotient', '1\nHello', '3\nA\nB\nC', '2\nx\nx', '4\n1\n2\n3\n4', '5\nred\nblue\nred\ngreen\npink'],
  ['Code Quotient Quotient Code', 'Hello Hello', 'A B C C B A']);

E('Q13', 'exam5', 'Reverse First K Elements of Queue', 'People wait in a queue, given as an array, front first. Write reverseFirstK(queue, k). It turns around the order of the first k people and returns the array. k can be 0. Use a stack.',
  ['n and k (0 to n), then n integers', 'the new queue in one line'], 'Push the first k elements on an ArrayDeque, then pop them into places 0 to k - 1. With k = 0 both loops simply do nothing.',
  sol('int[] reverseFirstK(int[] queue, int k)', R`Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < k; i++) stack.push(queue[i]);
    for (int i = 0; i < k; i++) queue[i] = stack.pop();
    return queue;`),
  main('int n = sc.nextInt(), k = sc.nextInt();\n    print(new Solution().reverseFirstK(read(sc, n), k));', READ, OUT),
  ['5 3\n1 2 3 4 5', '3 2\n10 20 30', '3 0\n1 2 3', '1 1\n5', '4 4\n1 2 3 4', '7 6\n-1 -2 -3 -4 -5 -6 -7'],
  ['3 2 1 4 5', '20 10 30', '1 2 3']);
};
