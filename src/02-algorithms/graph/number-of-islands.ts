/**
 * Number of Islands
 *
 * Technique partition: **Grid DFS/BFS — multi-source flood-fill on a 2D matrix.**
 *
 * Given an m x n grid of "1" (land) and "0" (water), return the number of
 * islands. An island is a maximal group of "1"s connected 4-directionally
 * (up/down/left/right). Diagonals do NOT connect.
 *
 * Target complexity:
 *   Time:  O(m * n)  — each cell visited at most once
 *   Space: O(m * n)  — worst-case recursion depth or BFS queue (single huge island)
 *
 * Hint:
 *   - Iterate every cell. On finding a "1", increment count and flood-fill
 *     (DFS or BFS) marking every connected "1" as visited.
 *   - You can mark visited by mutating the grid in place ("1" -> "0") or by
 *     a separate visited boolean grid.
 *
 *   Pitfall: a recursive DFS can blow the stack on a 1000x1000 grid of "1"s.
 *   In an interview, mention the iterative BFS alternative.
 *
 * Generalizes to: max-area-of-island, surrounded-regions, flood-fill,
 * rotting-oranges (BFS for level), pacific-atlantic-water-flow,
 * 01-matrix (BFS distance), shortest-path-in-binary-matrix.
 */
export function numIslands(_grid: Array<Array<"0" | "1">>): number {
  throw new Error("Not implemented");
}
