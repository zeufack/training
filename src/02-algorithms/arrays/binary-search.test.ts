import { describe, it, expect } from "vitest";
import { binarySearch } from "./binary-search.js";

describe("binarySearch", () => {
  it("finds an element in the middle", () => {
    expect(binarySearch([1, 3, 5, 7, 9], 5)).toBe(2);
  });

  it("finds an element at the edges", () => {
    expect(binarySearch([1, 3, 5, 7, 9], 1)).toBe(0);
    expect(binarySearch([1, 3, 5, 7, 9], 9)).toBe(4);
  });

  it("returns -1 for missing elements", () => {
    expect(binarySearch([1, 3, 5, 7, 9], 4)).toBe(-1);
    expect(binarySearch([1, 3, 5, 7, 9], 0)).toBe(-1);
    expect(binarySearch([1, 3, 5, 7, 9], 10)).toBe(-1);
  });

  it("handles empty arrays", () => {
    expect(binarySearch([], 1)).toBe(-1);
  });

  it("handles single-element arrays", () => {
    expect(binarySearch([42], 42)).toBe(0);
    expect(binarySearch([42], 0)).toBe(-1);
  });
});
