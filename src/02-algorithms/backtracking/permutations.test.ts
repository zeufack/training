import { describe, it, expect } from "vitest";
import { permutations } from "./permutations.js";

function factorial(n: number): number {
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}

function sortPerms<T>(perms: T[][]): T[][] {
  return [...perms].map((p) => [...p]).sort((a, b) => {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const ai = String(a[i] ?? "");
      const bi = String(b[i] ?? "");
      if (ai < bi) return -1;
      if (ai > bi) return 1;
    }
    return 0;
  });
}

describe("permutations", () => {
  it("returns [[]] for empty input", () => {
    expect(permutations([])).toEqual([[]]);
  });

  it("returns [[x]] for single element", () => {
    expect(permutations([42])).toEqual([[42]]);
  });

  it("returns all 6 permutations of [1,2,3]", () => {
    const result = sortPerms(permutations([1, 2, 3]));
    expect(result).toEqual(
      sortPerms([
        [1, 2, 3],
        [1, 3, 2],
        [2, 1, 3],
        [2, 3, 1],
        [3, 1, 2],
        [3, 2, 1],
      ]),
    );
  });

  it("produces exactly n! results (count property)", () => {
    for (const n of [0, 1, 2, 3, 4, 5]) {
      const input = Array.from({ length: n }, (_, i) => i);
      expect(permutations(input).length).toBe(factorial(n));
    }
  });

  it("every result has length n and contains exactly the input elements", () => {
    const input = [10, 20, 30, 40];
    const perms = permutations(input);
    for (const p of perms) {
      expect(p.length).toBe(input.length);
      expect([...p].sort((a, b) => a - b)).toEqual([...input].sort((a, b) => a - b));
    }
  });

  it("works with string elements", () => {
    const result = sortPerms(permutations(["a", "b"]));
    expect(result).toEqual(
      sortPerms([
        ["a", "b"],
        ["b", "a"],
      ]),
    );
  });
});
