import { describe, it, expect } from "vitest";
import { threeSum } from "./three-sum.js";

/** Normalize: sort each triplet asc, then sort the result lexicographically. */
function normalize(triplets: number[][]): number[][] {
  return triplets
    .map((t) => [...t].sort((a, b) => a - b))
    .sort((a, b) => a[0]! - b[0]! || a[1]! - b[1]! || a[2]! - b[2]!);
}

describe("threeSum", () => {
  it("finds all unique triplets summing to zero", () => {
    expect(normalize(threeSum([-1, 0, 1, 2, -1, -4]))).toEqual(
      normalize([
        [-1, -1, 2],
        [-1, 0, 1],
      ]),
    );
  });

  it("returns [] when fewer than 3 elements", () => {
    expect(threeSum([])).toEqual([]);
    expect(threeSum([0])).toEqual([]);
    expect(threeSum([0, 0])).toEqual([]);
  });

  it("returns [[0,0,0]] for all-zero input (deduped)", () => {
    expect(normalize(threeSum([0, 0, 0, 0]))).toEqual([[0, 0, 0]]);
  });

  it("returns [] when no triplet sums to 0", () => {
    expect(threeSum([1, 2, 3, 4, 5])).toEqual([]);
  });

  it("deduplicates heavy duplicates", () => {
    expect(normalize(threeSum([-2, 0, 0, 2, 2]))).toEqual([[-2, 0, 2]]);
  });

  it("handles a larger input efficiently (no TLE under O(n^2))", () => {
    const nums: number[] = [];
    for (let i = -200; i <= 200; i++) nums.push(i);
    const out = threeSum(nums);
    // Every triplet must sum to 0 and consist of values in range.
    for (const t of out) {
      expect(t[0]! + t[1]! + t[2]!).toBe(0);
    }
    // No duplicate triplets (after normalization).
    const seen = new Set(normalize(out).map((t) => t.join(",")));
    expect(seen.size).toBe(out.length);
  });
});
