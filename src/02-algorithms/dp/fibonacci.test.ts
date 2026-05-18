import { describe, it, expect } from "vitest";
import { fib, fibMemo, fibNaive } from "./fibonacci.js";

const expected = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55];

describe("fibonacci", () => {
  it("iterative (space-optimized)", () => {
    for (let i = 0; i < expected.length; i++) {
      expect(fib(i)).toBe(expected[i]);
    }
  });
  it("memoized", () => {
    for (let i = 0; i < expected.length; i++) {
      expect(fibMemo(i)).toBe(expected[i]);
    }
  });
  it("naive matches for small n", () => {
    for (let i = 0; i < 8; i++) {
      expect(fibNaive(i)).toBe(expected[i]);
    }
  });
});
