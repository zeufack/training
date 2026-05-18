import { describe, it, expect } from "vitest";
import { rob } from "./house-robber.js";

describe("house robber", () => {
  it("returns 0 for empty input", () => {
    expect(rob([])).toBe(0);
  });

  it("returns the single value for length-1 input", () => {
    expect(rob([5])).toBe(5);
    expect(rob([0])).toBe(0);
  });

  it("picks the larger of two adjacent houses", () => {
    expect(rob([1, 2])).toBe(2);
    expect(rob([2, 1])).toBe(2);
  });

  it("solves the canonical small cases", () => {
    expect(rob([1, 2, 3, 1])).toBe(4);   // 1 + 3
    expect(rob([2, 7, 9, 3, 1])).toBe(12); // 2 + 9 + 1
  });

  it("handles all-zero input", () => {
    expect(rob([0, 0, 0, 0])).toBe(0);
  });

  it("handles a strictly-increasing run", () => {
    // [1,2,3,4,5] best = 1 + 3 + 5 = 9
    expect(rob([1, 2, 3, 4, 5])).toBe(9);
  });

  it("rejects greedy 'always take the biggest' shortcuts", () => {
    // Naive greedy: 100 then can't take adjacent => 100.
    // Optimal: 1 + 1 + 100 = nope that's invalid (adjacent).
    // Layout: [2, 100, 9, 3, 100] -> 100 + 100 = 200
    expect(rob([2, 100, 9, 3, 100])).toBe(200);
  });
});
