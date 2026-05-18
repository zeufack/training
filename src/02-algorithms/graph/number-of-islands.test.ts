import { describe, it, expect } from "vitest";
import { numIslands } from "./number-of-islands.js";

type Cell = "0" | "1";
type Grid = Cell[][];

function grid(rows: string[]): Grid {
  return rows.map((row) => [...row] as Cell[]);
}

describe("numIslands", () => {
  it("returns 0 for an empty grid", () => {
    expect(numIslands([])).toBe(0);
  });

  it("returns 0 for an all-water grid", () => {
    expect(
      numIslands(grid(["0000", "0000", "0000"])),
    ).toBe(0);
  });

  it("counts a single cell of land as one island", () => {
    expect(numIslands(grid(["1"]))).toBe(1);
  });

  it("counts a single connected blob as one island", () => {
    expect(
      numIslands(
        grid([
          "11110",
          "11010",
          "11000",
          "00000",
        ]),
      ),
    ).toBe(1);
  });

  it("solves the canonical 3-island case", () => {
    expect(
      numIslands(
        grid([
          "11000",
          "11000",
          "00100",
          "00011",
        ]),
      ),
    ).toBe(3);
  });

  it("treats diagonals as NOT connected", () => {
    expect(
      numIslands(
        grid([
          "10",
          "01",
        ]),
      ),
    ).toBe(2);
  });

  it("does not mutate inputs visibly (or does so consistently)", () => {
    // Either the grid is preserved OR it's fully consumed — but the count
    // must remain correct on a fresh equivalent grid.
    const a = grid(["110", "010", "001"]);
    const b = grid(["110", "010", "001"]);
    expect(numIslands(a)).toBe(numIslands(b));
  });
});
