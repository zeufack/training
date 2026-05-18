# Algorithm Equivalence Partitions

> **The big idea:** Borrowing from software-testing terminology, an *equivalence partition* is a class of inputs that exercises the same code path. Applied to algorithm prep: a class of problems that share the same canonical technique. **Drill one well-chosen problem per partition** and the technique transfers to the rest. This catalog is the map.

## The 14 partitions

| # | Partition | Canonical drill | Technique it teaches | Generalizes to |
|---|-----------|-----------------|----------------------|----------------|
| 1 | Hash map / complement lookup | [`arrays/two-sum.ts`](./arrays/two-sum.ts) | Trade space for time: store seen values in a Map, look up the complement | 4-sum, contains-duplicate-II, longest-consecutive-sequence, group-anagrams, isomorphic-strings |
| 2 | Binary search on sorted array | [`arrays/binary-search.ts`](./arrays/binary-search.ts) | Halve the search space using a loop invariant; `lo + (hi-lo)>>>1` to avoid overflow | search-in-rotated-sorted-array, find-first-and-last-position, find-peak-element, search-a-2d-matrix |
| 3 | Two pointers — opposite ends, sorted | [`arrays/three-sum.ts`](./arrays/three-sum.ts) | Sort first, then converge from both ends; skip duplicates to dedupe | 2-sum-II, container-with-most-water, valid-palindrome, remove-duplicates-from-sorted-array, sort-colors |
| 4 | Sliding window — variable size | [`strings/longest-substring-no-repeat.ts`](./strings/longest-substring-no-repeat.ts) | Expand `right`; contract `left` when invariant breaks; track best window | minimum-window-substring, longest-repeating-character-replacement, permutation-in-string, find-all-anagrams |
| 5 | Character frequency counting | [`strings/is-anagram.ts`](./strings/is-anagram.ts) | Fixed-size counter array (lowercase) or `Map<char, count>` for unicode | valid-anagram, ransom-note, find-the-difference, first-unique-character |
| 6 | Linear scan with running state (Kadane) | [`arrays/max-subarray.ts`](./arrays/max-subarray.ts) | "Best-X-ending-at-i" DP collapsed to two scalars | max-product-subarray, best-time-to-buy-and-sell-stock, maximum-circular-subarray-sum |
| 7 | Monotonic stack | [`stack/daily-temperatures.ts`](./stack/daily-temperatures.ts) | Stack of indices; pop when the invariant breaks; resolve answers in flight | next-greater-element-I/II, largest-rectangle-in-histogram, trapping-rain-water, online-stock-span |
| 8 | Linked list (pointer manipulation) | [`linked-list/singly-linked-list.ts`](./linked-list/singly-linked-list.ts) | Iterative reversal; Floyd's tortoise-and-hare for cycles | merge-two-sorted-lists, reverse-nodes-in-k-group, remove-nth-from-end, linked-list-cycle-II, palindrome-linked-list |
| 9 | Tree traversals (DFS + BFS) | [`trees/binary-tree.ts`](./trees/binary-tree.ts) | Recursive pre/in/post-order; iterative level-order with a queue | LCA, validate-BST, diameter, path-sum, binary-tree-zigzag-level-order, serialize-deserialize-BT |
| 10 | Grid DFS/BFS — flood fill on 2D matrix | [`graph/number-of-islands.ts`](./graph/number-of-islands.ts) | 4-direction expansion; mark visited; recursion vs queue trade-off | max-area-of-island, surrounded-regions, flood-fill, rotting-oranges, pacific-atlantic-water-flow, 01-matrix |
| 11 | Backtracking | [`backtracking/permutations.ts`](./backtracking/permutations.ts) | Choose → recurse → un-choose; push a COPY of the path | subsets, combinations, N-queens, word-search, combination-sum, palindrome-partitioning, sudoku-solver |
| 12 | DP intro (memo / tab / space-opt) | [`dp/fibonacci.ts`](./dp/fibonacci.ts) | The three implementations of the same recurrence — earn DP fluency | unique-paths, climbing-stairs, min-cost-climbing-stairs (as warm-ups) |
| 13 | DP 1D — state transition on index | [`dp/house-robber.ts`](./dp/house-robber.ts) | `dp[i]` depends on a small fixed window of prior states; reduce to O(1) space | climbing-stairs, paint-house, decode-ways, delete-and-earn, house-robber-II/III |
| 14 | Design — hash + doubly-linked list | [`design/lru-cache.ts`](./design/lru-cache.ts) | O(1) get/put by combining `Map` lookup with O(1) DLL move-to-front | LFU-cache, design-twitter, design-browser-history, all-O-one-data-structure |

## How to use this catalog

1. **Identify the partition first.** When you see a new LeetCode problem, do *not* start coding. Ask: *"Which of these 14 techniques is this asking me to apply?"* If you can name the partition, you already know the template.
2. **Drill the canonical first, then ladder.** Pass the test file for the canonical drill. Then attack two or three of the "generalizes to" problems on LeetCode — they should feel familiar.
3. **Re-solve from a blank file the next day.** Recognition isn't enough; you need recall under time pressure. The reflex is built by writing the template repeatedly, not by reading it.
4. **Don't memorize — *internalize* the invariant.** For each drill, articulate the invariant in one sentence: *"the stack is strictly decreasing in temperature"*, *"dp[i] is the max sum of any subarray ending at i"*. Once the invariant is muscle memory, the code writes itself.

## Suggested order

Foundational (already implemented) → window/scan → recursion → DP → design:

```
1 → 2 → 3 → 4 → 6 → 5 → 7 → 8 → 9 → 10 → 11 → 12 → 13 → 14
```

## Partitions intentionally deferred

These are valuable but were left out to keep the catalog tight. Add as needed:

- **Top-K / heap** — requires implementing a binary heap first in TS (no built-in priority queue).
- **Trie** — high value but narrow problem footprint.
- **Topological sort (Kahn's)** — important for advanced graph problems.
- **Union-Find / DSU** — `number-of-connected-components`, `redundant-connection`, `accounts-merge`.
- **Intervals / sweep / greedy** — `merge-intervals`, `meeting-rooms-II`.
- **Bit manipulation (XOR)** — `single-number`, `counting-bits`. Quick wins.
- **DP 2D (grid / LCS / edit distance)** — `unique-paths`, `longest-common-subsequence`, `edit-distance`.
- **Shortest path (Dijkstra)** — `network-delay-time`, `cheapest-flights-within-k-stops`.

Each maps cleanly to a new row in this catalog when promoted.
