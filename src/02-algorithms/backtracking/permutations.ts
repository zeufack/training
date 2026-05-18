/**
 * Permutations
 *
 * Technique partition: **Backtracking — choose → recurse → un-choose.**
 *
 * Given an array of values, return ALL possible permutations. You may return
 * the answer in any order. For an input of size n, expect n! permutations.
 *
 * Target complexity:
 *   Time:  O(n · n!)  — n! permutations, each of length n to copy into output
 *   Space: O(n)       — recursion depth (excluding output)
 *
 * Hint (the canonical backtracking shape):
 *
 *   const out: T[][] = [];
 *   const path: T[] = [];
 *   const used: boolean[] = new Array(n).fill(false);
 *
 *   const backtrack = () => {
 *     if (path.length === n) { out.push([...path]); return; }
 *     for (let i = 0; i < n; i++) {
 *       if (used[i]) continue;
 *       used[i] = true; path.push(items[i]);   // choose
 *       backtrack();                            // recurse
 *       path.pop(); used[i] = false;            // un-choose
 *     }
 *   };
 *
 * Watch out:
 *   - Always push a COPY of `path`. Pushing the reference leaks mutation.
 *   - For inputs with duplicate VALUES the test still expects n! results
 *     (a "permutations-with-duplicates count"). The "unique permutations"
 *     variant is a separate problem (sort + skip on backtrack).
 *
 * Generalizes to: subsets, combinations, N-queens, word-search,
 * combination-sum, palindrome-partitioning, sudoku-solver.
 */
export function permutations<T>(_items: T[]): T[][] {
  throw new Error("Not implemented");
}
