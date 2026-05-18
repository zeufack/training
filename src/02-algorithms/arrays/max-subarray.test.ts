import { describe, it, expect } from "vitest";
import { maxSubArray } from "./max-subarray.js";

describe("maxSubArray (Kadane)", () => {
  it("solves the canonical case", () => {
    // [4,-1,2,1] = 6
    expect(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6);
  });

  it("returns the single element for length-1 arrays", () => {
    expect(maxSubArray([5])).toBe(5);
    expect(maxSubArray([-5])).toBe(-5);
  });

  it("handles all-negative arrays (return least-negative, not 0)", () => {
    expect(maxSubArray([-3, -1, -2])).toBe(-1);
    expect(maxSubArray([-7, -8, -9])).toBe(-7);
  });

  it("handles all-positive arrays (return the full sum)", () => {
    expect(maxSubArray([1, 2, 3, 4])).toBe(10);
  });

  it("handles a mix where the answer is the entire array", () => {
    expect(maxSubArray([5, 4, -1, 7, 8])).toBe(23);
  });
});
