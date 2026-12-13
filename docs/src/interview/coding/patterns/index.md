# Coding Interview Question Patterns

<YouTubeEmbed video-id="RYT08CaYq6A" />
<MyYoutubeComponent video-id="RYT08CaYq6A" title="LeetCode Was Hard Until I Learned THESE 8 Patterns (With Templates!)"/><br/>

## DSA Patterns for Interview

* Arrays
* Hash
* Two Pointer
* Binary Search
* Stack and Queue
* Linked List
* Bit Manipulation
* Sliding Window
* Math and Geometry
* Trees
* Greedy Algorithms
* Graphs
* Heaps and Priority Queue
* Backtracking (memoization)
* 1D Dynamic Programming
* Intervals
* Trie
* Graphs
* Advanced Graphs
* 2D Dynamic Programming

## LeetCode Pattern Identification Cheat Sheet (3-Factor Hack)

Use this 3-step filter to narrow down any problem to 1–2 optimal patterns in seconds. Always read the full prompt afterward to check for edge cases (e.g., negative numbers, duplicates, or cycles).  
[AlgoMaster's 15 LeetCode Patterns](https://blog.algomaster.io/p/15-leetcode-patterns) or the [LeetCode Interview Crash Course Cheatsheets](https://leetcode.com/explore/interview/card/cheatsheets).

### Step 1: Check Constraints ($n$) $\rightarrow$ Target Time Complexity
The input size ($n$) immediately eliminates algorithms that will trigger a Time Limit Exceeded (TLE).

| Input Size ($n$) | Target Time Complexity | Likely Algorithmic Approaches |
| :--- | :--- | :--- |
| **$n \le 20$** | $O(2^n)$ or $O(n!)$ | Backtracking, Recursion, Bitmasking |
| **$n \le 10^3$** | $O(n^2)$ | 2D Dynamic Programming, Nested Loops, Graph Traversal ($V + E$) |
| **$n \le 10^5$** | $O(n \log n)$ or $O(n)$ | Sorting, Binary Search, Two Pointers, Sliding Window, Heap, Hashing, 1D DP, Greedy |
| **$n \ge 10^6$** | $O(\log n)$ or $O(1)$ | Binary Search, Math / Formula, Bit Manipulation |

### Step 2: Check Output Type $\rightarrow$ Narrow the Strategy
What the problem asks you to return dictates the core mechanism required.

* **All combinations, permutations, or subsets:** Backtracking
* **Min / Max value or Number of ways:**
  * **Dynamic Programming (DP):** When choices depend on previous subproblems.
  * **Greedy:** When making the locally optimal choice always leads to the global optimum (often requires sorting first).
* **Is it possible? (True / False):** BFS, DFS, 1D/2D DP, or Union-Find (for connectivity)
* **Top $K$ or Closest $K$ elements:** Heap (Priority Queue) or Quickselect
* **Shortest path / Minimum steps (unweighted):** BFS

### Step 3: Check Input Type $\rightarrow$ Pick the Data Structure
The shape of the input data points directly to how you traverse or store it.

* **Sorted Array:** Binary Search or Two Pointers
* **Unsorted Array (finding pairs/subarrays):** Hash Map (Prefix Sum) or Sliding Window (if positive numbers/monotonic)
* **String + Substring / Subarray:** Sliding Window or Two Pointers
* **2D Grid / Matrix:** BFS, DFS, or 2D Dynamic Programming
* **Binary Tree / N-ary Tree:** DFS (Recursion) for depth/paths; BFS (Queue) for level-by-level
* **Graph (Nodes + Edges):** BFS, DFS, Topological Sort (if dependencies/prerequisites exist), or Union-Find
* **Linked List:** Fast & Slow Pointers (Floyd’s Cycle Detection) or Dummy Node manipulation

### Putting All 3 Factors Together (Examples)

1. **Subset Generation**
   * **Input:** Array | **Output:** All subsets | **Constraint:** $n \le 20$
   * **Verdict:** **Backtracking** (Constraint allows $O(2^n)$ and output requires generating all states).
2. **Substring Search**
   * **Input:** String | **Output:** Longest substring without repeating characters | **Constraint:** $n \le 10^5$
   * **Verdict:** **Sliding Window + Hash Set** (String/Substring input + Max output + $O(n)$ constraint).
3. **Course Schedule**
   * **Input:** Array of courses & prerequisites | **Output:** True/False (Can finish all?) | **Constraint:** $n \le 10^5$
   * **Verdict:** **Topological Sort (BFS/DFS)** (Graph input + Boolean output + $O(V+E)$ constraint).
