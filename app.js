// app.js - Core Logic, Search Router, Visualizer, Comparator Generator, and Quiz

// 1. Data Store for Collections (Extracted from handwritten cheat sheet)
const collectionsData = {
  ArrayList: {
    name: "ArrayList",
    type: "List",
    tagClass: "tag-list",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>`,
    complexity: { add: "O(1)*", remove: "O(N)", search: "O(N)", access: "O(1)" },
    desc: "Dynamic array | Allows duplicates | Preserves insertion order | Fast random access",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        ArrayList<Integer> list = new ArrayList<>();

        list.add(10);
        list.add(20);
        list.add(30);

        System.out.println(list);

        list.remove(1);

        System.out.println(list);

        System.out.println(list.get(1));

        list.set(1,100);

        System.out.println(list);

        System.out.println(list.contains(100));

        System.out.println(list.size());

        for(int x : list){
            System.out.print(x+" ");
        }
    }
}

/* Output:
[10, 20, 30]
[10, 30]
30
[10, 100]
true
2
10 100 
*/`
      },
      { name: "add(val)", complexity: "O(1) amortized", desc: "Appends the element to the end of the list.", example: "list.add(10);" },
      { name: "remove(index)", complexity: "O(N)", desc: "Removes element at index and shifts items.", example: "list.remove(1);" },
      { name: "get(index)", complexity: "O(1)", desc: "Returns element at index.", example: "int x = list.get(1);" },
      { name: "set(index, val)", complexity: "O(1)", desc: "Replaces element at index.", example: "list.set(1, 100);" },
      { name: "contains(val)", complexity: "O(N)", desc: "Checks if element exists.", example: "boolean hasVal = list.contains(100);" }
    ]
  },
  LinkedList: {
    name: "LinkedList",
    type: "List",
    tagClass: "tag-list",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>`,
    complexity: { add: "O(1)", remove: "O(1)", search: "O(N)", access: "O(N)" },
    desc: "Doubly linked list | Fast insertion/deletion | Implements List and Deque",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        LinkedList<String> list = new LinkedList<>();

        list.add("Java");
        list.add("Python");
        list.addFirst("C");
        list.addLast("JavaScript");

        System.out.println(list);

        list.removeFirst();

        System.out.println(list);
    }
}

/* Output:
[C, Java, Python, JavaScript]
[Java, Python, JavaScript]
*/`
      },
      { name: "add(val)", complexity: "O(1)", desc: "Appends element to end.", example: "list.add(\"Java\");" },
      { name: "addFirst(val)", complexity: "O(1)", desc: "Prepends element to head.", example: "list.addFirst(\"C\");" },
      { name: "addLast(val)", complexity: "O(1)", desc: "Appends element to tail.", example: "list.addLast(\"JavaScript\");" },
      { name: "removeFirst()", complexity: "O(1)", desc: "Removes and returns head.", example: "list.removeFirst();" }
    ]
  },
  Vector: {
    name: "Vector",
    type: "List",
    tagClass: "tag-list",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>`,
    complexity: { add: "O(1)*", remove: "O(N)", search: "O(N)", access: "O(1)" },
    desc: "Synchronized | Thread-safe | Legacy resizable array",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        Vector<Integer> vector = new Vector<>();

        vector.add(1);
        vector.add(2);
        vector.add(3);

        System.out.println(vector);
    }
}

/* Output:
[1, 2, 3]
*/`
      },
      { name: "add(val)", complexity: "O(1) amortized", desc: "Appends element to end synchronously.", example: "vector.add(1);" }
    ]
  },
  Stack: {
    name: "Stack",
    type: "List",
    tagClass: "tag-list",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>`,
    complexity: { add: "O(1)", remove: "O(1)", search: "O(N)", access: "O(1)" },
    desc: "LIFO stack | Legacy class extending Vector | Methods synchronized",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        Stack<Integer> stack = new Stack<>();

        stack.push(10);
        stack.push(20);
        stack.push(30);

        System.out.println(stack.pop());

        System.out.println(stack.peek());

        System.out.println(stack.empty());
    }
}

/* Output:
30
20
false
*/`
      },
      { name: "push(val)", complexity: "O(1)", desc: "Pushes item onto stack top.", example: "stack.push(10);" },
      { name: "pop()", complexity: "O(1)", desc: "Removes and returns top item.", example: "int top = stack.pop();" },
      { name: "peek()", complexity: "O(1)", desc: "Returns top item without removing.", example: "int top = stack.peek();" },
      { name: "empty()", complexity: "O(1)", desc: "Checks if stack is empty.", example: "boolean isEmpty = stack.empty();" }
    ]
  },
  HashSet: {
    name: "HashSet",
    type: "Set",
    tagClass: "tag-set",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>`,
    complexity: { add: "O(1)", remove: "O(1)", search: "O(1)", access: "N/A" },
    desc: "No duplicates | Unordered | Backed by HashMap",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        HashSet<Integer> set = new HashSet<>();

        set.add(10);
        set.add(20);
        set.add(20);
        set.add(30);

        System.out.println(set);

        System.out.println(set.contains(20));

        set.remove(20);

        System.out.println(set);
    }
}

/* Output:
[20, 10, 30]
true
[10, 30]
*/`
      },
      { name: "add(val)", complexity: "O(1)", desc: "Adds value if not present.", example: "set.add(10);" },
      { name: "contains(val)", complexity: "O(1)", desc: "Checks if value exists.", example: "boolean hasVal = set.contains(20);" },
      { name: "remove(val)", complexity: "O(1)", desc: "Removes element from set.", example: "set.remove(20);" }
    ]
  },
  LinkedHashSet: {
    name: "LinkedHashSet",
    type: "Set",
    tagClass: "tag-set",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
    complexity: { add: "O(1)", remove: "O(1)", search: "O(1)", access: "N/A" },
    desc: "Maintains insertion order | No duplicates",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        LinkedHashSet<Integer> set = new LinkedHashSet<>();

        set.add(30);
        set.add(10);
        set.add(20);

        System.out.println(set);
    }
}

/* Output:
[30, 10, 20]
*/`
      },
      { name: "add(val)", complexity: "O(1)", desc: "Adds value preserving insertion sequence.", example: "set.add(30);" }
    ]
  },
  TreeSet: {
    name: "TreeSet",
    type: "Set",
    tagClass: "tag-set",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>`,
    complexity: { add: "O(log N)", remove: "O(log N)", search: "O(log N)", access: "N/A" },
    desc: "Sorted automatically | Balanced Red-Black tree backend | No duplicates",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        TreeSet<Integer> set = new TreeSet<>();

        set.add(50);
        set.add(10);
        set.add(30);
        set.add(20);

        System.out.println(set);

        System.out.println(set.first());

        System.out.println(set.last());

        System.out.println(set.ceiling(25));

        System.out.println(set.floor(25));
    }
}

/* Output:
[10, 20, 30, 50]
10
50
30
20
*/`
      },
      { name: "add(val)", complexity: "O(log N)", desc: "Inserts element in sorted position.", example: "set.add(50);" },
      { name: "first()", complexity: "O(1)", desc: "Returns lowest element.", example: "int lowest = set.first();" },
      { name: "last()", complexity: "O(1)", desc: "Returns highest element.", example: "int highest = set.last();" },
      { name: "ceiling(val)", complexity: "O(log N)", desc: "Returns least element >= val, or null.", example: "Integer ceil = set.ceiling(25);" },
      { name: "floor(val)", complexity: "O(log N)", desc: "Returns greatest element <= val, or null.", example: "Integer floor = set.floor(25);" }
    ]
  },
  PriorityQueue: {
    name: "PriorityQueue",
    type: "Queue",
    tagClass: "tag-queue",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>`,
    complexity: { add: "O(log N)", remove: "O(log N)", search: "O(N)", access: "Top: O(1)" },
    desc: "Min Heap (default) or Max Heap sorted | Unbounded priority layout",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        // 1. Min Heap (Default)
        PriorityQueue<Integer> pq = new PriorityQueue<>();

        pq.offer(30);
        pq.offer(10);
        pq.offer(20);

        System.out.println(pq.peek());

        while(!pq.isEmpty()){
            System.out.print(pq.poll()+" ");
        }
        System.out.println();

        // 2. Max Heap (Custom)
        PriorityQueue<Integer> pqMax = new PriorityQueue<>(Collections.reverseOrder());

        pqMax.offer(30);
        pqMax.offer(10);
        pqMax.offer(20);

        while(!pqMax.isEmpty()){
            System.out.print(pqMax.poll()+" ");
        }
    }
}

/* Output:
10
10 20 30 
30 20 10
*/`
      },
      { name: "offer(val)", complexity: "O(log N)", desc: "Inserts item in Priority Queue heap.", example: "pq.offer(30);" },
      { name: "peek()", complexity: "O(1)", desc: "Returns top element without removing.", example: "int top = pq.peek();" },
      { name: "poll()", complexity: "O(log N)", desc: "Retrieves and removes top element.", example: "int top = pq.poll();" }
    ]
  },
  ArrayDeque: {
    name: "ArrayDeque",
    type: "Queue",
    tagClass: "tag-queue",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>`,
    complexity: { add: "O(1)", remove: "O(1)", search: "O(N)", access: "Ends: O(1)" },
    desc: "Double-ended queue | Faster than Stack class | Array-backed",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        ArrayDeque<Integer> dq = new ArrayDeque<>();

        dq.offerFirst(10);
        dq.offerLast(20);
        dq.offerLast(30);

        System.out.println(dq);

        dq.pollFirst();

        System.out.println(dq);

        dq.pollLast();

        System.out.println(dq);
    }
}

/* Output:
[10, 20, 30]
[20, 30]
[20]
*/`
      },
      { name: "offerFirst(val)", complexity: "O(1)", desc: "Inserts item at front.", example: "dq.offerFirst(10);" },
      { name: "offerLast(val)", complexity: "O(1)", desc: "Inserts item at tail.", example: "dq.offerLast(20);" },
      { name: "pollFirst()", complexity: "O(1)", desc: "Removes first item.", example: "dq.pollFirst();" },
      { name: "pollLast()", complexity: "O(1)", desc: "Removes last item.", example: "dq.pollLast();" }
    ]
  },
  HashMap: {
    name: "HashMap",
    type: "Map",
    tagClass: "tag-map",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M8 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2h-4" /></svg>`,
    complexity: { add: "O(1)", remove: "O(1)", search: "O(1)", access: "Key: O(1)" },
    desc: "Key-Value pairs | Unordered | Unique keys",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        HashMap<String,Integer> map = new HashMap<>();

        map.put("A",10);
        map.put("B",20);
        map.put("C",30);

        System.out.println(map);

        System.out.println(map.get("B"));

        System.out.println(map.containsKey("C"));

        map.remove("A");

        for(String key : map.keySet()){
            System.out.println(key+" "+map.get(key));
        }
    }
}

/* Output:
{A=10, B=20, C=30}
20
true
B 20
C 30
*/`
      },
      { name: "put(key, val)", complexity: "O(1)", desc: "Associates key with value.", example: "map.put(\"A\", 10);" },
      { name: "get(key)", complexity: "O(1)", desc: "Retrieves value mapped to key.", example: "int val = map.get(\"B\");" },
      { name: "containsKey(key)", complexity: "O(1)", desc: "Checks if key exists.", example: "boolean hasKey = map.containsKey(\"C\");" },
      { name: "remove(key)", complexity: "O(1)", desc: "Removes mapping by key.", example: "map.remove(\"A\");" }
    ]
  },
  LinkedHashMap: {
    name: "LinkedHashMap",
    type: "Map",
    tagClass: "tag-map",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>`,
    complexity: { add: "O(1)", remove: "O(1)", search: "O(1)", access: "Key: O(1)" },
    desc: "Maintains insertion order | Key-Value mappings",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        LinkedHashMap<Integer,String> map = new LinkedHashMap<>();

        map.put(3,"C");
        map.put(1,"A");
        map.put(2,"B");

        System.out.println(map);
    }
}

/* Output:
{3=C, 1=A, 2=B}
*/`
      },
      { name: "put(key, val)", complexity: "O(1)", desc: "Associates key with value in insertion order.", example: "map.put(3, \"C\");" }
    ]
  },
  TreeMap: {
    name: "TreeMap",
    type: "Map",
    tagClass: "tag-map",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>`,
    complexity: { add: "O(log N)", remove: "O(log N)", search: "O(log N)", access: "Key: O(log N)" },
    desc: "Sorted by key automatically | Balanced tree backend",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        TreeMap<Integer,String> map = new TreeMap<>();

        map.put(3,"C");
        map.put(1,"A");
        map.put(2,"B");

        System.out.println(map);

        System.out.println(map.firstKey());

        System.out.println(map.lastKey());

        System.out.println(map.ceilingKey(2));

        System.out.println(map.floorKey(2));
    }
}

/* Output:
{1=A, 2=B, 3=C}
1
3
2
2
*/`
      },
      { name: "put(key, val)", complexity: "O(log N)", desc: "Inserts and sorts key.", example: "map.put(3, \"C\");" },
      { name: "firstKey()", complexity: "O(log N)", desc: "Returns lowest key.", example: "int first = map.firstKey();" },
      { name: "lastKey()", complexity: "O(log N)", desc: "Returns highest key.", example: "int last = map.lastKey();" },
      { name: "ceilingKey(key)", complexity: "O(log N)", desc: "Returns least key >= key, or null.", example: "Integer ceil = map.ceilingKey(2);" },
      { name: "floorKey(key)", complexity: "O(log N)", desc: "Returns greatest key <= key, or null.", example: "Integer floor = map.floorKey(2);" }
    ]
  },
  Hashtable: {
    name: "Hashtable",
    type: "Map",
    tagClass: "tag-map",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>`,
    complexity: { add: "O(1)", remove: "O(1)", search: "O(1)", access: "Key: O(1)" },
    desc: "Synchronized Map | Thread-safe | Legacy collection | Nulls forbidden",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        Hashtable<Integer,String> table = new Hashtable<>();

        table.put(1,"Java");
        table.put(2,"Python");

        System.out.println(table);
    }
}

/* Output:
{2=Python, 1=Java}
*/`
      },
      { name: "put(key, val)", complexity: "O(1)", desc: "Synchronized key-value assignment.", example: "table.put(1, \"Java\");" }
    ]
  },
  CollectionsUtility: {
    name: "Collections Utility Class",
    type: "Helper",
    tagClass: "tag-list",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
    complexity: { add: "N/A", remove: "N/A", search: "O(log N)", access: "N/A" },
    desc: "Helper operations: Sorting, Reverse, Shuffle, Min/Max, Frequency, Binary Search",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        ArrayList<Integer> list = new ArrayList<>();

        list.add(40);
        list.add(10);
        list.add(30);

        Collections.sort(list);
        System.out.println(list);

        Collections.reverse(list);
        System.out.println(list);

        Collections.shuffle(list);

        System.out.println(Collections.max(list));

        System.out.println(Collections.min(list));

        System.out.println(Collections.frequency(list, 30));

        Collections.sort(list);
        System.out.println(Collections.binarySearch(list, 30));
    }
}

/* Output:
[10, 30, 40]
[40, 30, 10]
40
10
1
1
*/`
      },
      { name: "sort(list)", complexity: "O(N log N)", desc: "Sorts list in ascending order.", example: "Collections.sort(list);" },
      { name: "reverse(list)", complexity: "O(N)", desc: "Reverses element sequence.", example: "Collections.reverse(list);" },
      { name: "shuffle(list)", complexity: "O(N)", desc: "Randomly permutes elements.", example: "Collections.shuffle(list);" },
      { name: "max(list)", complexity: "O(N)", desc: "Returns maximum element.", example: "int max = Collections.max(list);" },
      { name: "min(list)", complexity: "O(N)", desc: "Returns minimum element.", example: "int min = Collections.min(list);" },
      { name: "frequency(list, x)", complexity: "O(N)", desc: "Returns element frequency count.", example: "int count = Collections.frequency(list, 30);" },
      { name: "binarySearch(list, x)", complexity: "O(log N)", desc: "Performs binary search (requires sorted list).", example: "int idx = Collections.binarySearch(list, 30);" }
    ]
  },
  Iterator: {
    name: "Iterator",
    type: "Interface",
    tagClass: "tag-list",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>`,
    complexity: { add: "N/A", remove: "O(1)", search: "N/A", access: "O(1)" },
    desc: "Traverses collection elements sequentially",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable code example with inputs and outputs.",
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {

        ArrayList<Integer> list = new ArrayList<>();

        list.add(10);
        list.add(20);
        list.add(30);

        Iterator<Integer> it = list.iterator();

        while(it.hasNext()){
            System.out.println(it.next());
        }
    }
}

/* Output:
10
20
30
*/`
      },
      { name: "iterator()", complexity: "O(1)", desc: "Fetches iterator for collection.", example: "Iterator<Integer> it = list.iterator();" },
      { name: "hasNext()", complexity: "O(1)", desc: "Returns true if traversal has more elements.", example: "while(it.hasNext()) { ... }" },
      { name: "next()", complexity: "O(1)", desc: "Returns next element in iteration.", example: "int x = it.next();" }
    ]
  },
  Comparable: {
    name: "Comparable",
    type: "Interface",
    tagClass: "tag-list",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>`,
    complexity: { add: "N/A", remove: "N/A", search: "N/A", access: "N/A" },
    desc: "Defines natural sorting order of objects | Implements compareTo()",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java runnable class implementation and collections sorting.",
        example: `import java.util.*;

class Student implements Comparable<Student>{

    int age;

    Student(int age){
        this.age = age;
    }

    public int compareTo(Student s){
        return this.age - s.age;
    }
}

public class Main {
    public static void main(String[] args) {

        ArrayList<Student> list = new ArrayList<>();

        list.add(new Student(25));
        list.add(new Student(18));
        list.add(new Student(20));

        Collections.sort(list); // Sorts using compareTo()
        
        for(Student s : list) {
            System.out.print(s.age + " ");
        }
    }
}

/* Output:
18 20 25
*/`
      },
      { name: "compareTo(o)", complexity: "O(1)", desc: "Compares current object with parameter object.", example: "public int compareTo(Student s) {\n    return this.age - s.age;\n}" }
    ]
  },
  Comparator: {
    name: "Comparator",
    type: "Interface",
    tagClass: "tag-list",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>`,
    complexity: { add: "N/A", remove: "N/A", search: "N/A", access: "N/A" },
    desc: "Defines custom sorting logic | Built with lambdas (a, b) -> ...",
    methods: [
      {
        name: "Complete Implementation",
        complexity: "N/A",
        desc: "Full Java sorting implementation using lambdas.",
        example: `import java.util.*;

class Student{

    int age;

    Student(int age){
        this.age = age;
    }
}

public class Main {
    public static void main(String[] args) {

        ArrayList<Student> list = new ArrayList<>();

        list.add(new Student(25));
        list.add(new Student(18));
        list.add(new Student(20));

        Collections.sort(list,(a,b)->a.age-b.age);
        
        for(Student s : list) {
            System.out.print(s.age + " ");
        }
    }
}

/* Output:
18 20 25
*/`
      },
      { name: "Lambda Sort", complexity: "O(1)", desc: "Custom sorting logic on comparator inputs.", example: "Collections.sort(list, (a, b) -> a.age - b.age);" }
    ]
  }
};

// 2. String, Char and StringBuilder conversions details (Page 5 & 6)
const conversionsData = {
  str_charAt: {
    title: "str.charAt(int index)",
    code: `String str = "Leetcode";\nchar ch = str.charAt(0); // ch = 'L'\n// Time Complexity: O(1)`
  },
  str_substring: {
    title: "str.substring(int start, int end)",
    code: `String str = "abcdef";\nString sub = str.substring(1, 4); // sub = \"bcd\"\n// Start is inclusive, end is exclusive.\n// Time Complexity: O(N)`
  },
  str_split: {
    title: "str.split(String regex)",
    code: `String str = "java,dsa,leetcode";\nString[] arr = str.split(","); // arr = ["java", "dsa", "leetcode"]\n// Time Complexity: O(N)`
  },
  str_contains: {
    title: "str.contains(CharSequence s)",
    code: `String str = "Antigravity";\nboolean hasTab = str.contains("grav"); // returns true\n// Time Complexity: O(N * M)`
  },
  sb_append: {
    title: "StringBuilder append()",
    code: `StringBuilder sb = new StringBuilder();\nsb.append("DSA");\nsb.append(10);\nString res = sb.toString(); // res = \"DSA10\"\n// Time Complexity: O(1) amortized`
  },
  sb_reverse: {
    title: "StringBuilder reverse()",
    code: `StringBuilder sb = new StringBuilder("java");\nsb.reverse(); // content becomes \"avaj\"\n// Time Complexity: O(N)`
  },
  char_isdigit: {
    title: "Character.isDigit(char ch)",
    code: `char ch = '5';\nif (Character.isDigit(ch)) {\n    System.out.println("Digit"); // will print\n}\n// Time Complexity: O(1)`
  },
  char_isletter: {
    title: "Character.isLetter(char ch)",
    code: `char ch = 'a';\nboolean isAlpha = Character.isLetter(ch); // returns true\n// Time Complexity: O(1)`
  },
  arr_to_list: {
    title: "Array to List conversions",
    code: `// 1. Primitive Array (int[]) to List<Integer> (Requires Java 8 Streams)\nint[] arr = {1, 2, 3};\nList<Integer> list = Arrays.stream(arr).boxed().collect(Collectors.toList());\n\n// 2. Object Array (Integer[]) to List (Fixed size)\nInteger[] objArr = {1, 2, 3};\nList<Integer> list2 = Arrays.asList(objArr);\n\n// 3. Object Array to Resizable List\nList<Integer> list3 = new ArrayList<>(Arrays.asList(objArr));`
  },
  list_to_arr: {
    title: "List to Array conversions",
    code: `List<Integer> list = new ArrayList<>(List.of(1, 2, 3));\n\n// 1. Convert List<Integer> to primitive int[]\nint[] arr = list.stream().mapToInt(Integer::intValue).toArray();\n\n// 2. Convert List<Integer> to Object Integer[]\nInteger[] objArr = list.toArray(new Integer[0]);`
  },
  set_to_list: {
    title: "Set to List / List to Set",
    code: `Set<Integer> set = new HashSet<>(List.of(1, 2, 2, 3));\n\n// 1. Set to List (keeps unique elements)\nList<Integer> list = new ArrayList<>(set); // list: [1, 2, 3]\n\n// 2. List to Set (filters out duplicates)\nList<Integer> listWithDupes = List.of(5, 5, 10);\nSet<Integer> uniqueSet = new HashSet<>(listWithDupes); // set: [5, 10]`
  },
  map_to_list: {
    title: "Extract Map Elements to List",
    code: `Map<String, Integer> map = new HashMap<>();\nmap.put("A", 1);\nmap.put("B", 2);\n\n// 1. Extract Keys to List\nList<String> keys = new ArrayList<>(map.keySet()); // keys: ["A", "B"]\n\n// 2. Extract Values to List\nList<Integer> values = new ArrayList<>(map.values()); // values: [1, 2]\n\n// 3. Extract Map.Entry elements to List (essential for Custom Map Sorting)\nList<Map.Entry<String, Integer>> entries = new ArrayList<>(map.entrySet());`
  }
};

// 3. Quiz Data (Leetcode Collections Focus)
const quizData = [
  {
    q: "Which collection guarantees O(1) lookup, insertion, and removal but does NOT preserve any order?",
    options: ["ArrayList", "TreeMap", "HashSet", "TreeSet"],
    answer: 2,
    explanation: "HashSet uses hashing under the hood, offering O(1) performance for basic operations. However, it does not guarantee element ordering."
  },
  {
    q: "To implement a Max-Heap in Java PriorityQueue, what comparator would you use?",
    options: ["(a, b) -> a - b", "(a, b) -> b - a", "(a, b) -> a.compareTo(b)", "Collections.reverseOrder()"],
    answer: 1,
    explanation: "In Java, (a, b) -> b - a returns a positive number if b > a, which pushes larger values to the front of the PriorityQueue (Max-Heap)."
  },
  {
    q: "Which Collection should be preferred for Stack behaviors according to modern Java standards?",
    options: ["Stack class", "ArrayDeque (Deque interface)", "ArrayList", "Queue class"],
    answer: 1,
    explanation: "ArrayDeque is not synchronized, hence runs faster than the legacy Vector-based Stack class. It offers double-ended operations."
  },
  {
    q: "What is the time complexity of TreeMap.containsKey(key)?",
    options: ["O(1)", "O(N)", "O(log N)", "O(N log N)"],
    answer: 2,
    explanation: "TreeMap is backed by a Red-Black Tree, which maintains sorted key sequences. Thus, containsKey/get/put operations take O(log N) time."
  },
  {
    q: "How do you check if a character 'ch' is a digit or alphabet letter using Character utilities?",
    options: ["Character.isAlphaDigit(ch)", "Character.isLetterOrDigit(ch)", "ch.isLetterOrDigit()", "Character.isDigit(ch) && Character.isLetter(ch)"],
    answer: 1,
    explanation: "Character.isLetterOrDigit(ch) is a static method in Character class that returns true if character is alphabetical or numeric."
  },
  {
    q: "Which collection would you use to build an LRU Cache to easily remove the eldest entry on insertion?",
    options: ["TreeMap", "LinkedHashMap", "HashMap", "PriorityQueue"],
    answer: 1,
    explanation: "LinkedHashMap maintains insertion or access order. By overriding its removeEldestEntry() method, it becomes a perfect fit for LRU cache implementations."
  },
  {
    q: "How do you sort a primitive int[] array in descending order in Java?",
    options: ["Arrays.sort(arr, Collections.reverseOrder())", "Arrays.sort(arr); and then reverse it manually", "Collections.sort(arr)", "Arrays.sort(arr, (a, b) -> b - a)"],
    answer: 1,
    explanation: "Custom comparators and Collections.reverseOrder() do NOT work on primitive arrays in Java. You must sort it ascending and reverse it, or box it to Integer[], or use Java 8 streams boxed sorting."
  },
  {
    q: "What is the time complexity of TreeSet.ceiling(val) and what does it return?",
    options: ["O(1); returns first element", "O(log N); returns the least element >= val", "O(N); returns greatest element <= val", "O(log N); returns greatest element <= val"],
    answer: 1,
    explanation: "TreeSet is backed by a TreeMap (Red-Black tree). ceiling(val) searches the tree in O(log N) time and returns the least element greater than or equal to val."
  },
  {
    q: "Which of the following throws a NullPointerException in Java?",
    options: ["Adding a null key to a HashMap", "Adding a null value to a HashMap", "Adding a null key to a TreeMap", "Adding a null value to a LinkedHashMap"],
    answer: 2,
    explanation: "TreeMap requires elements/keys to be comparable to sort them. Thus, calling compareTo on null throws a NullPointerException. HashMap accepts one null key."
  },
  {
    q: "How can you convert a List<Integer> to a primitive int[] array in Java?",
    options: ["list.toArray(new int[0])", "list.stream().mapToInt(i -> i).toArray()", "(int[]) list.toArray()", "Arrays.stream(list).toArray()"],
    answer: 1,
    explanation: "Java collections do not support primitives directly. To convert List<Integer> to int[], you must map each Integer to a primitive int via streams (mapToInt(i -> i)) and call toArray()."
  }
];

// 4. View Switching / Navigation Logic
function switchView(viewName) {
  // Hide all views
  document.querySelectorAll(".view-section").forEach(view => {
    view.classList.remove("active");
  });
  
  // Show active view
  const activeView = document.getElementById(`view-${viewName}`);
  if (activeView) {
    activeView.classList.add("active");
  }
  
  // Update sidebar links
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("data-view") === viewName) {
      link.classList.add("active");
    }
  });
  
  // Update Header titles
  const title = document.getElementById("view-title");
  const subtitle = document.getElementById("view-subtitle");
  
  switch(viewName) {
    case "dashboard":
      title.innerText = "Dashboard";
      subtitle.innerText = "Master Java Collections framework for Leetcode & Interview preparation";
      break;
    case "collections":
      title.innerText = "Core Collections";
      subtitle.innerText = "Interactive references, time complexities, and Leetcode code examples";
      break;
    case "comparators":
      title.innerText = "Priority Queue & Comparators";
      subtitle.innerText = "Custom sort orders for coordinates, intervals, and object graphs";
      break;
    case "visualizer":
      title.innerText = "DS Visualizer";
      subtitle.innerText = "Interact with lists, stacks, and queues to see real-time data mutations";
      break;
    case "conversions":
      title.innerText = "String & Character Conversions";
      subtitle.innerText = "Quick lookup for primitive mapping, StringBuilder, and parser methods";
      break;
    case "quiz":
      title.innerText = "Active Recall Quiz";
      subtitle.innerText = "Reinforce collections knowledge with flashcards and standard interview questions";
      break;
    case "handwritten":
      title.innerText = "Handwritten Notes";
      subtitle.innerText = "Read and search through the 6-page Java DSA handwritten cheat sheet";
      break;
    case "about":
      title.innerText = "About Creator";
      subtitle.innerText = "Resume, contact information, project work, and developer portfolio";
      break;
  }
  
  // Close any drawer
  closeDrawer();
  closeConvDrawer();
  
  // Custom init hooks
  if (viewName === "visualizer") {
    initVisualizer();
  }
}

// Attach event listeners to sidebar
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetView = link.getAttribute("data-view");
    switchView(targetView);
  });
});

// 5. Populate Collections Grid
function initCollectionsView() {
  const grid = document.getElementById("collections-list-grid");
  grid.innerHTML = "";
  
  Object.keys(collectionsData).forEach(key => {
    const data = collectionsData[key];
    const card = document.createElement("div");
    card.className = "glass-card coll-card";
    card.onclick = () => openDrawer(key);
    
    card.innerHTML = `
      <div class="coll-card-header">
        <div class="coll-icon-box">${data.icon}</div>
        <span class="coll-tag ${data.tagClass}">${data.type}</span>
      </div>
      <h3>${data.name}</h3>
      <p>${data.desc}</p>
      <div class="coll-card-metrics">
        <div class="metric-item">Insert<strong>${data.complexity.add}</strong></div>
        <div class="metric-item">Delete<strong>${data.complexity.remove}</strong></div>
        <div class="metric-item">Search<strong>${data.complexity.search}</strong></div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Drawer details controller
let activeCollectionKey = null;
let activeMethodIdx = 0;

function openDrawer(key) {
  activeCollectionKey = key;
  activeMethodIdx = 0;
  const data = collectionsData[key];
  
  document.getElementById("drawer-title").innerText = data.name;
  const iconBox = document.getElementById("drawer-icon-box");
  iconBox.innerHTML = data.icon;
  
  const methodsList = document.getElementById("drawer-methods-list");
  methodsList.innerHTML = "";
  
  data.methods.forEach((method, idx) => {
    const item = document.createElement("div");
    item.className = `method-item ${idx === 0 ? 'active' : ''}`;
    item.onclick = (e) => {
      e.stopPropagation();
      selectMethod(idx);
    };
    
    item.innerHTML = `
      <div class="method-header">
        <span class="method-name">${method.name}</span>
        <span class="method-complexity">${method.complexity}</span>
      </div>
      <div class="method-desc">${method.desc}</div>
    `;
    methodsList.appendChild(item);
  });
  
  document.getElementById("collection-drawer").style.display = "block";
  selectMethod(0);
  
  // Smooth scroll to drawer
  document.getElementById("collection-drawer").scrollIntoView({ behavior: 'smooth' });
}

function selectMethod(idx) {
  activeMethodIdx = idx;
  const items = document.querySelectorAll(".method-item");
  items.forEach((item, i) => {
    if (i === idx) item.classList.add("active");
    else item.classList.remove("active");
  });
  
  const data = collectionsData[activeCollectionKey];
  const method = data.methods[idx];
  
  document.getElementById("code-snippet-area").textContent = method.example;
}

function closeDrawer() {
  document.getElementById("collection-drawer").style.display = "none";
}

function copyCodeFromPanel() {
  const code = collectionsData[activeCollectionKey].methods[activeMethodIdx].example;
  navigator.clipboard.writeText(code).then(() => {
    const copyBtn = document.getElementById("btn-copy-code");
    copyBtn.innerText = "✓ Copied!";
    setTimeout(() => {
      copyBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" style="width:14px; height:14px;" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m-5 4h5m-5 4h5m-2 5h2" />
        </svg> Copy Code`;
    }, 2000);
  });
}

function selectCollectionAndOpen(key) {
  switchView("collections");
  openDrawer(key);
}

// 6. Global Real-time search
document.getElementById("global-search").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();
  const searchResultsOverlay = getOrCreateSearchOverlay();
  
  if (!query) {
    searchResultsOverlay.style.display = "none";
    return;
  }
  
  let matches = [];
  Object.keys(collectionsData).forEach(key => {
    const data = collectionsData[key];
    data.methods.forEach(method => {
      if (method.name.toLowerCase().includes(query) || method.desc.toLowerCase().includes(query)) {
        matches.push({
          collection: data.name,
          collectionKey: key,
          name: method.name,
          desc: method.desc,
          complexity: method.complexity,
          example: method.example
        });
      }
    });
  });
  
  renderSearchResults(matches, query);
});

function getOrCreateSearchOverlay() {
  let overlay = document.getElementById("search-results-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "search-results-overlay";
    overlay.className = "glass-card search-overlay";
    overlay.style.display = "none";
    document.body.appendChild(overlay);
  }
  return overlay;
}

function renderSearchResults(matches, query) {
  const overlay = getOrCreateSearchOverlay();
  overlay.innerHTML = "";
  
  if (matches.length === 0) {
    overlay.innerHTML = `<p style="color:var(--text-secondary); text-align:center; padding:1rem;">No methods matching "${query}" found.</p>`;
    overlay.style.display = "block";
    return;
  }
  
  const header = document.createElement("div");
  header.style.display = "flex";
  header.style.justifyContent = "space-between";
  header.style.alignItems = "center";
  header.style.marginBottom = "1rem";
  header.style.borderBottom = "1px solid var(--border-color)";
  header.style.paddingBottom = "8px";
  header.innerHTML = `<span style="font-weight:700; color:var(--secondary)">Search Results (${matches.length})</span>
                       <button onclick="document.getElementById('search-results-overlay').style.display='none'" style="background:none; border:none; color:var(--text-muted); cursor:pointer;">✕</button>`;
  overlay.appendChild(header);
  
  matches.forEach(match => {
    const div = document.createElement("div");
    div.style.padding = "10px";
    div.style.borderBottom = "1px solid rgba(255,255,255,0.04)";
    div.style.cursor = "pointer";
    div.className = "search-result-item";
    
    div.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="font-family:var(--font-mono); font-size:0.85rem; color:var(--primary); font-weight:600;">${match.name}</span>
        <span style="font-size:0.75rem; background:rgba(99,102,241,0.15); padding:2px 6px; border-radius:4px; color:var(--text-secondary);">${match.collection}</span>
      </div>
      <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">${match.desc}</p>
    `;
    
    div.onclick = () => {
      overlay.style.display = "none";
      document.getElementById("global-search").value = "";
      switchView("collections");
      openDrawer(match.collectionKey);
      
      // Select the specific method
      const data = collectionsData[match.collectionKey];
      const mIdx = data.methods.findIndex(m => m.name === match.name);
      if (mIdx !== -1) {
        selectMethod(mIdx);
      }
    };
    
    overlay.appendChild(div);
  });
  
  overlay.style.display = "block";
}

// 7. Interactive Comparator Builder (Priority Queue)
let activePQType = "integer";
let activePQSort = "min";

const pqOptions = {
  integer: [
    { id: "min", title: "Min Heap (Default)", desc: "Smallest element stays at the root. Standard initialization.", code: "PriorityQueue<Integer> pq = new PriorityQueue<>();", tree: [3, 8, 15] },
    { id: "max", title: "Max Heap (Custom)", desc: "Largest element stays at the root. Uses custom lambda.", code: "PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> b - a);", tree: [15, 8, 3] }
  ],
  array: [
    { id: "arr_col1_asc", title: "Ascending by First Column [0]", desc: "Orders coordinates/intervals based on index 0 ascending.", code: "PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);", tree: ["a[0]=1", "b[0]=5", "c[0]=10"] },
    { id: "arr_col1_desc", title: "Descending by First Column [0]", desc: "Orders coordinates/intervals based on index 0 descending.", code: "PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> b[0] - a[0]);", tree: ["a[0]=10", "b[0]=5", "c[0]=1"] },
    { id: "arr_col2_asc", title: "Ascending by Second Column [1]", desc: "Orders based on index 1 ascending (e.g. interval end times).", code: "PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);", tree: ["a[1]=2", "b[1]=6", "c[1]=8"] },
    { id: "arr_tie_breaker", title: "Tie Breaking Multi-Column Sort", desc: "Sorts by [0] ascending. If equal, breaks ties by [1] ascending.", code: "PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> {\n    if (a[0] != b[0]) return a[0] - b[0];\n    return a[1] - b[1];\n});", tree: ["[1, 2]", "[1, 5]", "[4, 1]"] }
  ],
  custom: [
    { id: "cust_marks_asc", title: "Ascending by Marks (Student)", desc: "Priority queue of Students sorted by marks ascending.", code: "PriorityQueue<Student> pq = new PriorityQueue<>((a, b) -> a.marks - b.marks);", tree: ["Marks=55", "Marks=78", "Marks=95"] },
    { id: "cust_marks_desc", title: "Descending by Marks (Student)", desc: "Priority queue of Students sorted by marks descending.", code: "PriorityQueue<Student> pq = new PriorityQueue<>((a, b) -> b.marks - a.marks);", tree: ["Marks=95", "Marks=78", "Marks=55"] }
  ],
  string: [
    { id: "str_lex_asc", title: "Alphabetical Ascending (A-Z)", desc: "Sorts strings lexicographically.", code: "PriorityQueue<String> pq = new PriorityQueue<>((a, b) -> a.compareTo(b));", tree: ["\"apple\"", "\"banana\"", "\"cherry\""] },
    { id: "str_lex_desc", title: "Alphabetical Descending (Z-A)", desc: "Sorts strings in reverse alphabetical order.", code: "PriorityQueue<String> pq = new PriorityQueue<>((a, b) -> b.compareTo(a));", tree: ["\"cherry\"", "\"banana\"", "\"apple\""] }
  ]
};

function selectPQType(type) {
  activePQType = type;
  document.querySelectorAll("#pq-type-group .radio-item").forEach(item => {
    item.classList.remove("active");
  });
  
  // Set current selected active class
  const items = document.querySelectorAll("#pq-type-group .radio-item");
  const idxMap = { integer: 0, array: 1, custom: 2, string: 3 };
  items[idxMap[type]].classList.add("active");
  items[idxMap[type]].querySelector("input").checked = true;
  
  renderPQOptions();
}

function renderPQOptions() {
  const container = document.getElementById("pq-sort-options");
  container.innerHTML = "";
  
  const options = pqOptions[activePQType];
  options.forEach((opt, idx) => {
    const item = document.createElement("div");
    item.className = `radio-item ${idx === 0 ? 'active' : ''}`;
    item.onclick = () => selectPQSort(opt.id, item);
    
    item.innerHTML = `
      <input type="radio" name="pq-sort" ${idx === 0 ? 'checked' : ''}>
      <div class="radio-content">
        <span class="radio-title">${opt.title}</span>
        <span class="radio-desc">${opt.desc}</span>
      </div>
    `;
    container.appendChild(item);
  });
  
  // Default select first sort option
  selectPQSort(options[0].id, container.firstChild);
}

function selectPQSort(sortId, element) {
  activePQSort = sortId;
  if (element) {
    document.querySelectorAll("#pq-sort-options .radio-item").forEach(item => {
      item.classList.remove("active");
    });
    element.classList.add("active");
    element.querySelector("input").checked = true;
  }
  
  const selectedOpt = pqOptions[activePQType].find(opt => opt.id === sortId);
  if (selectedOpt) {
    document.getElementById("pq-code-area").innerHTML = highlightJavaCode(selectedOpt.code);
    renderHeapTree(selectedOpt.tree);
  }
}

function renderHeapTree(nodes) {
  const container = document.getElementById("pq-tree-container");
  container.innerHTML = "";
  
  if (!nodes || nodes.length < 3) return;
  
  // Create a heap-style vertical binary layout
  const treeHtml = `
    <div class="tree-row">
      <div class="tree-node" style="border-color:var(--accent); box-shadow: 0 0 15px var(--accent-glow);">${nodes[0]}</div>
      <!-- Connectors -->
      <div style="position:absolute; width:1px; height:30px; background:var(--text-muted); top:42px; transform:rotate(-40deg); left:calc(50% - 25px);"></div>
      <div style="position:absolute; width:1px; height:30px; background:var(--text-muted); top:42px; transform:rotate(40deg); left:calc(50% + 25px);"></div>
    </div>
    <div class="tree-row" style="gap:60px; margin-top: 10px;">
      <div class="tree-node">${nodes[1]}</div>
      <div class="tree-node">${nodes[2]}</div>
    </div>
  `;
  
  container.innerHTML = treeHtml;
}

function copyPQCode() {
  const text = document.getElementById("pq-code-area").innerText;
  navigator.clipboard.writeText(text).then(() => {
    alert("Copied Comparator Code to clipboard!");
  });
}

// PriorityQueue Templates Data Store (10 Core Templates)
const pqTemplates = {
  1: {
    title: "Min Heap (Default)",
    code: `import java.util.*;

PriorityQueue<Integer> pq = new PriorityQueue<>();

pq.offer(10);
pq.offer(30);
pq.offer(20);

System.out.println(pq.peek());   // 10

while (!pq.isEmpty()) {
    System.out.print(pq.poll() + " ");
}

/* Output:
10
10 20 30
*/`
  },
  2: {
    title: "Max Heap",
    code: `import java.util.*;

PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());

pq.offer(10);
pq.offer(30);
pq.offer(20);

while (!pq.isEmpty()) {
    System.out.print(pq.poll() + " ");
}

/* Output:
30 20 10
*/`
  },
  3: {
    title: "Custom Comparator (Pairs)",
    code: `import java.util.*;

// Sort by the first value
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);

pq.offer(new int[]{5, 100});
pq.offer(new int[]{2, 50});
pq.offer(new int[]{8, 10});

while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    System.out.println(cur[0] + " " + cur[1]);
}

/* Output:
2 50
5 100
8 10
*/`
  },
  4: {
    title: "Sort by Second Value",
    code: `PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);`
  },
  5: {
    title: "Max Heap of Pairs",
    code: `PriorityQueue<int[]> pq = new PriorityQueue<>(
    (a, b) -> Integer.compare(b[0], a[0])
);`
  },
  6: {
    title: "Store Objects",
    code: `class Pair {
    int node;
    int dist;

    Pair(int node, int dist) {
        this.node = node;
        this.dist = dist;
    }
}

PriorityQueue<Pair> pq = new PriorityQueue<>(
    (a, b) -> Integer.compare(a.dist, b.dist)
);

pq.offer(new Pair(1, 10));
pq.offer(new Pair(2, 5));
pq.offer(new Pair(3, 7));

while (!pq.isEmpty()) {
    Pair p = pq.poll();
    System.out.println(p.node + " " + p.dist);
}`
  },
  7: {
    title: "Dijkstra Template (Most Important)",
    code: `PriorityQueue<int[]> pq = new PriorityQueue<>(
    (a, b) -> Integer.compare(a[1], b[1])
);

// {node, distance}
pq.offer(new int[]{src, 0});

while (!pq.isEmpty()) {
    int[] cur = pq.poll();

    int node = cur[0];
    int dist = cur[1];
}`
  },
  8: {
    title: "K Largest Elements",
    code: `PriorityQueue<Integer> pq = new PriorityQueue<>();

for (int x : arr) {
    pq.offer(x);

    if (pq.size() > k)
        pq.poll();
}

// The heap contains the k largest elements.`
  },
  9: {
    title: "K Smallest Elements",
    code: `PriorityQueue<Integer> pq =
    new PriorityQueue<>(Collections.reverseOrder());

for (int x : arr) {
    pq.offer(x);

    if (pq.size() > k)
        pq.poll();
}

// The heap contains the k smallest elements.`
  },
  10: {
    title: "Useful Methods",
    code: `pq.offer(x);       // Insert
pq.add(x);         // Same as offer()

pq.poll();         // Remove smallest/largest
pq.remove();       // Same as poll(), throws if empty

pq.peek();         // Top element
pq.size();
pq.isEmpty();
pq.clear();
pq.contains(x);`
  }
};

let activePQTemplateId = 1;

function selectPQTemplate(id) {
  activePQTemplateId = id;
  
  // Update active state in side lists
  const items = document.querySelectorAll("#pq-template-list .method-item");
  items.forEach((item, idx) => {
    if (idx === (id - 1)) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
  
  const template = pqTemplates[id];
  if (template) {
    document.getElementById("pq-template-title").innerText = template.title;
    document.getElementById("pq-template-code-area").textContent = template.code;
  }
}

function copyPQTemplateCode() {
  const code = pqTemplates[activePQTemplateId].code;
  navigator.clipboard.writeText(code).then(() => {
    const copyBtn = document.getElementById("btn-copy-pq-template");
    copyBtn.innerText = "✓ Copied!";
    setTimeout(() => {
      copyBtn.innerText = "Copy Template";
    }, 2000);
  });
}

// 8. Conversions drawer controller
function showConvCode(key) {
  const data = conversionsData[key];
  if (!data) return;
  
  document.getElementById("conv-drawer-title").innerText = data.title;
  document.getElementById("conv-code-area").textContent = data.code;
  
  const drawer = document.getElementById("conversion-drawer");
  drawer.style.display = "block";
  drawer.scrollIntoView({ behavior: 'smooth' });
}

function closeConvDrawer() {
  document.getElementById("conversion-drawer").style.display = "none";
}

function copyConvCode() {
  const text = document.getElementById("conv-code-area").innerText;
  navigator.clipboard.writeText(text).then(() => {
    alert("Copied conversion script!");
  });
}

// 9. Interactive Collections Visualizer
let visState = [10, 20, 30]; // default initial state

function initVisualizer() {
  const ds = document.getElementById("vis-ds-select").value;
  const actions = document.getElementById("vis-actions-container");
  actions.innerHTML = "";
  
  const svg = document.getElementById("vis-svg-connections");
  if (svg) svg.style.display = "none";
  
  if (ds === "arraylist") {
    actions.innerHTML = `
      <button class="btn btn-primary" onclick="visAdd()">add(val)</button>
      <button class="btn btn-secondary" onclick="visRemoveIdx()">remove(index)</button>
      <button class="btn btn-secondary" onclick="visGetIdx()">get(index)</button>
      <button class="btn btn-danger" onclick="visClear()">Clear</button>
    `;
  } else if (ds === "stack") {
    actions.innerHTML = `
      <button class="btn btn-primary" onclick="visPush()">push(val)</button>
      <button class="btn btn-secondary" onclick="visPop()">pop()</button>
      <button class="btn btn-secondary" onclick="visPeek()">peek()</button>
      <button class="btn btn-danger" onclick="visClear()">Clear</button>
    `;
  } else if (ds === "queue") {
    actions.innerHTML = `
      <button class="btn btn-primary" onclick="visEnqueue()">offer(val)</button>
      <button class="btn btn-secondary" onclick="visDequeue()">poll()</button>
      <button class="btn btn-secondary" onclick="visPeek()">peek()</button>
      <button class="btn btn-danger" onclick="visClear()">Clear</button>
    `;
  } else if (ds === "deque") {
    actions.innerHTML = `
      <button class="btn btn-primary" onclick="visAddFirst()">addFirst(val)</button>
      <button class="btn btn-primary" onclick="visAddLast()">addLast(val)</button>
      <button class="btn btn-secondary" onclick="visPollFirst()">pollFirst()</button>
      <button class="btn btn-secondary" onclick="visPollLast()">pollLast()</button>
      <button class="btn btn-danger" onclick="visClear()">Clear</button>
    `;
  } else if (ds === "pq_min" || ds === "pq_max") {
    if (svg) svg.style.display = "block";
    actions.innerHTML = `
      <button class="btn btn-primary" onclick="visHeapOffer()">offer(val)</button>
      <button class="btn btn-secondary" onclick="visHeapPoll()">poll()</button>
      <button class="btn btn-secondary" onclick="visHeapPeek()">peek()</button>
      <button class="btn btn-danger" onclick="visClear()">Clear</button>
    `;
  } else if (ds === "hashmap") {
    actions.innerHTML = `
      <button class="btn btn-primary" onclick="visMapPut()">put(key, val)</button>
      <button class="btn btn-secondary" onclick="visMapGet()">get(key)</button>
      <button class="btn btn-secondary" onclick="visMapRemove()">remove(key)</button>
      <button class="btn btn-danger" onclick="visClear()">Clear</button>
    `;
  }
  
  renderVisualizer();
}

function onVisualizerChange() {
  const ds = document.getElementById("vis-ds-select").value;
  const valContainer = document.getElementById("vis-val-container");
  
  if (valContainer) {
    if (ds === "hashmap") {
      valContainer.style.display = "flex";
      document.querySelector('label[for="vis-input-val"]').innerText = "Key (Integer)";
    } else {
      valContainer.style.display = "none";
      document.querySelector('label[for="vis-input-val"]').innerText = "Value / Key";
    }
  }

  if (ds === "hashmap") {
    visState = Array.from({ length: 6 }, () => []);
  } else if (ds === "pq_min" || ds === "pq_max") {
    visState = ds === "pq_max" ? [30, 15, 20] : [15, 30, 20];
  } else {
    visState = [10, 20, 30];
  }
  initVisualizer();
  updateVisStatus("Switched structures. Initialized with test items.", "success");
}

function updateVisStatus(text, type = "success") {
  const indicator = document.getElementById("vis-status-indicator");
  const msg = document.getElementById("vis-status-text");
  
  msg.innerText = text;
  if (type === "success") {
    indicator.style.background = "var(--success)";
    indicator.style.boxShadow = "0 0 8px var(--success)";
  } else if (type === "warning") {
    indicator.style.background = "var(--warning)";
    indicator.style.boxShadow = "0 0 8px var(--warning)";
  } else {
    indicator.style.background = "var(--danger)";
    indicator.style.boxShadow = "0 0 8px var(--danger)";
  }
}

function drawHeapConnections() {
  const svg = document.getElementById("vis-svg-connections");
  if (!svg) return;
  svg.innerHTML = "";
  
  const positions = [
    { x: "50%", y: 50 },
    { x: "25%", y: 120 },
    { x: "75%", y: 120 },
    { x: "12.5%", y: 190 },
    { x: "37.5%", y: 190 },
    { x: "62.5%", y: 190 },
    { x: "87.5%", y: 190 }
  ];
  
  for (let i = 0; i < visState.length && i < 7; i++) {
    const leftChild = 2 * i + 1;
    const rightChild = 2 * i + 2;
    
    if (leftChild < visState.length && leftChild < 7) {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", positions[i].x);
      line.setAttribute("y1", positions[i].y);
      line.setAttribute("x2", positions[leftChild].x);
      line.setAttribute("y2", positions[leftChild].y);
      line.setAttribute("stroke", "rgba(99, 102, 241, 0.4)");
      line.setAttribute("stroke-width", "2");
      svg.appendChild(line);
    }
    if (rightChild < visState.length && rightChild < 7) {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", positions[i].x);
      line.setAttribute("y1", positions[i].y);
      line.setAttribute("x2", positions[rightChild].x);
      line.setAttribute("y2", positions[rightChild].y);
      line.setAttribute("stroke", "rgba(99, 102, 241, 0.4)");
      line.setAttribute("stroke-width", "2");
      svg.appendChild(line);
    }
  }
}

function renderHeapVisualizer(canvas) {
  if (visState.length === 0) {
    canvas.innerHTML = `<p style="color:var(--text-muted); font-size:0.95rem; font-style:italic;">Empty Heap</p>`;
    return;
  }
  
  const positions = [
    { left: "50%", top: "20px" },
    { left: "25%", top: "90px" },
    { left: "75%", top: "90px" },
    { left: "12.5%", top: "160px" },
    { left: "37.5%", top: "160px" },
    { left: "62.5%", top: "160px" },
    { left: "87.5%", top: "160px" }
  ];
  
  visState.forEach((val, idx) => {
    if (idx >= 7) return;
    
    const node = document.createElement("div");
    node.className = "vis-node heap-node";
    node.innerText = val;
    node.style.position = "absolute";
    node.style.left = positions[idx].left;
    node.style.top = positions[idx].top;
    node.style.transform = "translateX(-50%)";
    
    const idxMarker = document.createElement("span");
    idxMarker.className = "vis-node-idx";
    idxMarker.innerText = `idx:${idx}`;
    node.appendChild(idxMarker);
    
    if (idx === 0) {
      const label = document.createElement("span");
      label.className = "vis-node-label label-head";
      label.innerText = "PEEK / ROOT";
      node.appendChild(label);
    }
    
    canvas.appendChild(node);
  });
  
  drawHeapConnections();
}

function renderHashMapVisualizer(canvas) {
  for (let i = 0; i < 6; i++) {
    const row = document.createElement("div");
    row.className = "map-bucket-row";
    
    const bucketLabel = document.createElement("div");
    bucketLabel.className = "map-bucket-label";
    bucketLabel.innerText = `Bucket ${i}`;
    row.appendChild(bucketLabel);
    
    const chainContainer = document.createElement("div");
    chainContainer.className = "map-chain-container";
    
    const chain = visState[i] || [];
    if (chain.length === 0) {
      const emptyNode = document.createElement("span");
      emptyNode.className = "map-null-pointer";
      emptyNode.innerText = "null";
      chainContainer.appendChild(emptyNode);
    } else {
      chain.forEach((entry, entryIdx) => {
        const arrow = document.createElement("div");
        arrow.className = "vis-arrow";
        chainContainer.appendChild(arrow);
        
        const entryNode = document.createElement("div");
        entryNode.className = "vis-map-node";
        entryNode.setAttribute("data-key", entry.key);
        entryNode.innerHTML = `
          <span class="map-node-key">Key: ${entry.key}</span>
          <span class="map-node-val">Val: ${entry.val}</span>
        `;
        chainContainer.appendChild(entryNode);
      });
      
      const arrowEnd = document.createElement("div");
      arrowEnd.className = "vis-arrow";
      chainContainer.appendChild(arrowEnd);
      
      const nullNode = document.createElement("span");
      nullNode.className = "map-null-pointer";
      nullNode.innerText = "null";
      chainContainer.appendChild(nullNode);
    }
    
    row.appendChild(chainContainer);
    canvas.appendChild(row);
  }
}

function renderVisualizer() {
  const ds = document.getElementById("vis-ds-select").value;
  const canvas = document.getElementById("vis-canvas");
  canvas.innerHTML = "";
  
  if (ds === "stack") {
    canvas.className = "vis-canvas stack-canvas";
  } else if (ds === "pq_min" || ds === "pq_max") {
    canvas.className = "vis-canvas heap-canvas";
  } else if (ds === "hashmap") {
    canvas.className = "vis-canvas hashmap-canvas";
  } else {
    canvas.className = "vis-canvas";
  }
  
  const svg = document.getElementById("vis-svg-connections");
  if (svg) svg.innerHTML = "";

  if (ds === "hashmap") {
    renderHashMapVisualizer(canvas);
    return;
  }
  
  if (ds === "pq_min" || ds === "pq_max") {
    renderHeapVisualizer(canvas);
    return;
  }
  
  if (visState.length === 0) {
    canvas.innerHTML = `<p style="color:var(--text-muted); font-size:0.95rem; font-style:italic;">Empty Collection</p>`;
    return;
  }
  
  visState.forEach((val, idx) => {
    const node = document.createElement("div");
    node.className = "vis-node";
    node.innerText = val;
    
    const idxMarker = document.createElement("span");
    idxMarker.className = "vis-node-idx";
    idxMarker.innerText = idx;
    node.appendChild(idxMarker);
    
    if (ds === "stack") {
      if (idx === visState.length - 1) {
        const label = document.createElement("span");
        label.className = "vis-node-label label-head";
        label.innerText = "TOP";
        node.appendChild(label);
      }
    } else if (ds === "queue") {
      if (idx === 0) {
        const label = document.createElement("span");
        label.className = "vis-node-label label-head";
        label.innerText = "HEAD (poll)";
        node.appendChild(label);
      }
      if (idx === visState.length - 1) {
        const label = document.createElement("span");
        label.className = "vis-node-label label-tail";
        label.innerText = "TAIL (offer)";
        node.appendChild(label);
      }
    } else if (ds === "deque") {
      if (idx === 0) {
        const label = document.createElement("span");
        label.className = "vis-node-label label-head";
        label.innerText = "HEAD";
        node.appendChild(label);
      }
      if (idx === visState.length - 1) {
        const label = document.createElement("span");
        label.className = "vis-node-label label-tail";
        label.innerText = "TAIL";
        node.appendChild(label);
      }
    }
    
    canvas.appendChild(node);
    
    if (ds !== "stack" && idx < visState.length - 1) {
      const arrow = document.createElement("div");
      arrow.className = `vis-arrow ${ds === "deque" ? 'bi-directional' : ''}`;
      canvas.appendChild(arrow);
    }
  });
}

// Action implementations
function visGetVal() {
  return parseInt(document.getElementById("vis-input-val").value) || 0;
}

function visAdd() {
  const val = visGetVal();
  if (visState.length >= 8) {
    updateVisStatus("Simulation limit: max 8 nodes for visualization.", "warning");
    return;
  }
  visState.push(val);
  renderVisualizer();
  updateVisStatus(`ArrayList: Added ${val} to end. Capacity resized if necessary. Time: O(1)`);
}

function visRemoveIdx() {
  if (visState.length === 0) return;
  const val = visState.pop();
  renderVisualizer();
  updateVisStatus(`ArrayList: Removed element from end. Value: ${val}. Time: O(1)`);
}

function visGetIdx() {
  if (visState.length === 0) return;
  const idx = Math.floor(Math.random() * visState.length);
  const val = visState[idx];
  updateVisStatus(`ArrayList: get(${idx}) fetched value: ${val}. Time: O(1)`, "success");
}

function visPush() {
  const val = visGetVal();
  if (visState.length >= 6) {
    updateVisStatus("Stack simulation limit reached (max 6).", "warning");
    return;
  }
  visState.push(val);
  renderVisualizer();
  updateVisStatus(`Stack: push(${val}) onto TOP. Time: O(1)`);
}

function visPop() {
  if (visState.length === 0) {
    updateVisStatus("Underflow! Stack is empty.", "danger");
    return;
  }
  const val = visState.pop();
  renderVisualizer();
  updateVisStatus(`Stack: pop() removed TOP item: ${val}. Time: O(1)`);
}

function visPeek() {
  if (visState.length === 0) {
    updateVisStatus("Stack/Queue is empty.", "warning");
    return;
  }
  const val = visState[visState.length - 1];
  updateVisStatus(`peek() -> returns top/head: ${val}. Time: O(1)`);
}

function visEnqueue() {
  const val = visGetVal();
  if (visState.length >= 8) {
    updateVisStatus("Queue simulation limit reached (max 8).", "warning");
    return;
  }
  visState.push(val);
  renderVisualizer();
  updateVisStatus(`Queue: offer(${val}) added to TAIL. Time: O(1)`);
}

function visDequeue() {
  if (visState.length === 0) {
    updateVisStatus("Queue underflow! Empty.", "danger");
    return;
  }
  const val = visState.shift();
  renderVisualizer();
  updateVisStatus(`Queue: poll() removed HEAD item: ${val}. Time: O(1)`);
}

function visAddFirst() {
  const val = visGetVal();
  if (visState.length >= 8) return;
  visState.unshift(val);
  renderVisualizer();
  updateVisStatus(`Deque: addFirst(${val}) prepended to HEAD. Time: O(1)`);
}

function visAddLast() {
  const val = visGetVal();
  if (visState.length >= 8) return;
  visState.push(val);
  renderVisualizer();
  updateVisStatus(`Deque: addLast(${val}) appended to TAIL. Time: O(1)`);
}

function visPollFirst() {
  if (visState.length === 0) return;
  const val = visState.shift();
  renderVisualizer();
  updateVisStatus(`Deque: pollFirst() removed ${val} from HEAD. Time: O(1)`);
}

function visPollLast() {
  if (visState.length === 0) return;
  const val = visState.pop();
  renderVisualizer();
  updateVisStatus(`Deque: pollLast() removed ${val} from TAIL. Time: O(1)`);
}

function visClear() {
  const ds = document.getElementById("vis-ds-select").value;
  if (ds === "hashmap") {
    visState = Array.from({ length: 6 }, () => []);
  } else {
    visState = [];
  }
  renderVisualizer();
  updateVisStatus("Cleared collection.", "warning");
}

function visHeapOffer() {
  const val = visGetVal();
  if (visState.length >= 7) {
    updateVisStatus("Simulation limit: max 7 nodes for heap visualization.", "warning");
    return;
  }
  
  const ds = document.getElementById("vis-ds-select").value;
  const isMin = (ds === "pq_min");
  
  visState.push(val);
  
  let curr = visState.length - 1;
  let swaps = [];
  while (curr > 0) {
    let parent = Math.floor((curr - 1) / 2);
    let swapNeeded = isMin ? (visState[curr] < visState[parent]) : (visState[curr] > visState[parent]);
    if (swapNeeded) {
      let temp = visState[curr];
      visState[curr] = visState[parent];
      visState[parent] = temp;
      swaps.push(`Swapped idx ${curr} (${temp}) with parent idx ${parent} (${visState[curr]})`);
      curr = parent;
    } else {
      break;
    }
  }
  
  renderVisualizer();
  const heapType = isMin ? "Min-Heap" : "Max-Heap";
  if (swaps.length > 0) {
    updateVisStatus(`${heapType}: offer(${val}). Bubbled up: ${swaps.join(" ➔ ")}`, "success");
  } else {
    updateVisStatus(`${heapType}: offer(${val}). Element placed at index ${visState.length-1}. No swaps needed.`, "success");
  }
}

function visHeapPoll() {
  const ds = document.getElementById("vis-ds-select").value;
  const isMin = (ds === "pq_min");
  const heapType = isMin ? "Min-Heap" : "Max-Heap";

  if (visState.length === 0) {
    updateVisStatus(`${heapType} underflow! PriorityQueue is empty.`, "danger");
    return;
  }
  
  if (visState.length === 1) {
    const val = visState.pop();
    renderVisualizer();
    updateVisStatus(`${heapType}: poll() removed single root element: ${val}.`, "success");
    return;
  }
  
  const val = visState[0];
  const last = visState.pop();
  visState[0] = last;
  
  let curr = 0;
  let swaps = [];
  while (2 * curr + 1 < visState.length) {
    let left = 2 * curr + 1;
    let right = 2 * curr + 2;
    let target = left;
    
    if (right < visState.length) {
      let rightBetter = isMin ? (visState[right] < visState[left]) : (visState[right] > visState[left]);
      if (rightBetter) target = right;
    }
    
    let swapNeeded = isMin ? (visState[target] < visState[curr]) : (visState[target] > visState[curr]);
    if (swapNeeded) {
      let temp = visState[curr];
      visState[curr] = visState[target];
      visState[target] = temp;
      swaps.push(`Swapped root idx ${curr} (${temp}) with idx ${target} (${visState[curr]})`);
      curr = target;
    } else {
      break;
    }
  }
  
  renderVisualizer();
  if (swaps.length > 0) {
    updateVisStatus(`${heapType}: poll() removed root (${val}). Sifted down: ${swaps.join(" ➔ ")}`, "success");
  } else {
    updateVisStatus(`${heapType}: poll() removed root (${val}). Replaced with last element ${last}. No shift-down swaps needed.`, "success");
  }
}

function visHeapPeek() {
  const ds = document.getElementById("vis-ds-select").value;
  const isMin = (ds === "pq_min");
  const heapType = isMin ? "Min-Heap" : "Max-Heap";

  if (visState.length === 0) {
    updateVisStatus(`${heapType} is empty. Peek returned null.`, "warning");
    return;
  }
  
  const val = visState[0];
  updateVisStatus(`${heapType}: peek() returned root: ${val}. Time Complexity: O(1).`, "success");
  
  const rootNode = document.querySelector(".vis-canvas .heap-node");
  if (rootNode) {
    rootNode.classList.add("highlight-search");
    setTimeout(() => rootNode.classList.remove("highlight-search"), 1500);
  }
}

function visMapPut() {
  const keyVal = parseInt(document.getElementById("vis-input-val").value);
  if (isNaN(keyVal)) {
    updateVisStatus("Please enter a valid integer for Key.", "warning");
    return;
  }
  const val = document.getElementById("vis-input-map-val").value.trim() || "A";
  
  const bucketIdx = Math.abs(keyVal) % 6;
  const bucket = visState[bucketIdx];
  
  const existingNode = bucket.find(n => n.key === keyVal);
  if (existingNode) {
    const oldVal = existingNode.val;
    existingNode.val = val;
    renderVisualizer();
    updateVisStatus(`HashMap: put(${keyVal}, "${val}"). Key exists. Updated value from "${oldVal}" to "${val}" in Bucket ${bucketIdx}.`, "success");
    highlightMapNode(keyVal);
  } else {
    if (bucket.length >= 3) {
      updateVisStatus(`Simulation limit: Bucket ${bucketIdx} already has a chain of 3. Remove keys first.`, "warning");
      return;
    }
    bucket.push({ key: keyVal, val: val });
    renderVisualizer();
    updateVisStatus(`HashMap: put(${keyVal}, "${val}"). Key hashes to Bucket ${bucketIdx} (idx = ${keyVal} % 6). Entry appended to chain.`, "success");
    highlightMapNode(keyVal);
  }
}

function visMapGet() {
  const keyVal = parseInt(document.getElementById("vis-input-val").value);
  if (isNaN(keyVal)) {
    updateVisStatus("Please enter a valid integer for Key.", "warning");
    return;
  }
  
  const bucketIdx = Math.abs(keyVal) % 6;
  const bucket = visState[bucketIdx];
  const entry = bucket.find(n => n.key === keyVal);
  
  if (entry) {
    updateVisStatus(`HashMap: get(${keyVal}) -> Found in Bucket ${bucketIdx}. Value: "${entry.val}". Time Complexity: O(1)`, "success");
    highlightMapNode(keyVal);
  } else {
    updateVisStatus(`HashMap: get(${keyVal}) -> Key hashes to Bucket ${bucketIdx} but entry was NOT found (null).`, "danger");
  }
}

function visMapRemove() {
  const keyVal = parseInt(document.getElementById("vis-input-val").value);
  if (isNaN(keyVal)) {
    updateVisStatus("Please enter a valid integer for Key.", "warning");
    return;
  }
  
  const bucketIdx = Math.abs(keyVal) % 6;
  const bucket = visState[bucketIdx];
  const initialLen = bucket.length;
  
  visState[bucketIdx] = bucket.filter(n => n.key !== keyVal);
  
  if (visState[bucketIdx].length < initialLen) {
    renderVisualizer();
    updateVisStatus(`HashMap: remove(${keyVal}) -> Entry deleted from Bucket ${bucketIdx}.`, "success");
  } else {
    updateVisStatus(`HashMap: remove(${keyVal}) -> Key hashes to Bucket ${bucketIdx} but entry does not exist.`, "warning");
  }
}

function highlightMapNode(key) {
  setTimeout(() => {
    const nodes = document.querySelectorAll(`[data-key="${key}"]`);
    nodes.forEach(node => {
      node.classList.add("highlight-search");
      setTimeout(() => node.classList.remove("highlight-search"), 1500);
    });
  }, 100);
}

// 10. Multiple Choice Quiz Module
let activeQuizIdx = 0;
let quizScore = 0;

function renderQuizQuestion() {
  const data = quizData[activeQuizIdx];
  document.getElementById("quiz-q-count").innerText = `Question ${activeQuizIdx + 1} of ${quizData.length}`;
  
  // Set Progress bar
  const progressPercent = ((activeQuizIdx) / quizData.length) * 100;
  document.getElementById("quiz-progress").style.width = `${progressPercent}%`;
  
  // Set question text
  document.getElementById("quiz-question-text").innerText = data.q;
  
  // Options
  const container = document.getElementById("quiz-options-container");
  container.innerHTML = "";
  
  data.options.forEach((opt, idx) => {
    const btn = document.createElement("div");
    btn.className = "quiz-option";
    btn.innerText = opt;
    btn.onclick = () => selectQuizOption(idx, btn);
    container.appendChild(btn);
  });
  
  document.getElementById("btn-next-question").style.display = "none";
}

function selectQuizOption(selectedIdx, btnElement) {
  const data = quizData[activeQuizIdx];
  const options = document.querySelectorAll(".quiz-option");
  
  // Block clicking multiple options
  options.forEach(opt => {
    opt.style.pointerEvents = "none";
  });
  
  if (selectedIdx === data.answer) {
    btnElement.classList.add("correct");
    btnElement.innerHTML += ` <span style="font-weight:700;">✓</span>`;
    quizScore++;
    updateQuizResultText(data.explanation, "correct");
  } else {
    btnElement.classList.add("incorrect");
    btnElement.innerHTML += ` <span style="font-weight:700;">✕</span>`;
    
    // Highlight correct
    options[data.answer].classList.add("correct");
    options[data.answer].innerHTML += ` <span style="font-weight:700;">✓</span>`;
    updateQuizResultText(data.explanation, "incorrect");
  }
  
  document.getElementById("btn-next-question").style.display = "block";
}

function updateQuizResultText(exp, status) {
  const questionText = document.getElementById("quiz-question-text");
  const color = status === "correct" ? "var(--success)" : "var(--danger)";
  
  questionText.innerHTML += `<div style="margin-top:1.5rem; font-size:0.9rem; color:var(--text-secondary); font-weight:400; border-top:1px solid var(--border-color); padding-top:10px;">
    <strong style="color:${color};">${status.toUpperCase()}:</strong> ${exp}
  </div>`;
}

function nextQuizQuestion() {
  activeQuizIdx++;
  if (activeQuizIdx < quizData.length) {
    renderQuizQuestion();
  } else {
    // Finish Quiz
    showQuizResult();
  }
}

function showQuizResult() {
  // Set progress bar to 100%
  document.getElementById("quiz-progress").style.width = "100%";
  
  const box = document.getElementById("quiz-box");
  box.innerHTML = `
    <div class="quiz-result">
      <div class="quiz-score-circle">
        <span class="quiz-score-val">${quizScore}/${quizData.length}</span>
        <span class="quiz-score-label">Score</span>
      </div>
      <h3 style="font-size:1.5rem; font-weight:800; margin-bottom:12px;">Quiz Complete!</h3>
      <p style="color:var(--text-secondary); margin-bottom:2rem; font-size:0.95rem; line-height:1.5;">
        ${quizScore === quizData.length ? 'Outstanding! You have mastered the Java Collections parameters and configurations.' : 'Good job! Keep reviewing the time complexities and custom comparator configurations to score a perfect 5/5.'}
      </p>
      <button class="btn btn-primary" onclick="restartQuiz()">Restart Quiz</button>
    </div>
  `;
}

function restartQuiz() {
  activeQuizIdx = 0;
  quizScore = 0;
  
  // Re-render structural elements
  const box = document.getElementById("quiz-box");
  box.innerHTML = `
    <div class="quiz-header">
      <h3 style="font-weight: 700;">Leetcode Collections Quiz</h3>
      <span id="quiz-q-count" style="font-size:0.85rem; color:var(--text-secondary);">Question 1 of 5</span>
    </div>
    
    <div class="quiz-progress-bar">
      <div class="quiz-progress-fill" id="quiz-progress"></div>
    </div>
    
    <div class="quiz-question" id="quiz-question-text"></div>
    
    <div class="quiz-options" id="quiz-options-container"></div>
    
    <div class="quiz-footer">
      <span style="font-size:0.85rem; color:var(--text-muted);">Test your speed</span>
      <button class="btn btn-primary" id="btn-next-question" onclick="nextQuizQuestion()" style="display:none;">Next Question ➔</button>
    </div>
  `;
  
  renderQuizQuestion();
}

// 11. Flashcards flip utility
function flipCard(card) {
  card.classList.toggle("flipped");
}

// Main initializer
window.addEventListener("DOMContentLoaded", () => {
  initCollectionsView();
  renderPQOptions();
  selectPQTemplate(1);
  renderQuizQuestion();
});
