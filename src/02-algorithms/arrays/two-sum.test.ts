import { describe, it, expect } from "vitest";
import { twoSum } from "./two-sum.js";

describe("twoSum", () => {
  it("finds indices for a basic case", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  it("handles negative numbers", () => {
    expect(twoSum([-3, 4, 3, 90], 0)).toEqual([0, 2]);
  });

  it("handles duplicates", () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });

  it("throws when no solution exists", () => {
    expect(() => twoSum([1, 2, 3], 100)).toThrow();
  });
});
