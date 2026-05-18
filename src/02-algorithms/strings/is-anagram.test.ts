import { describe, it, expect } from "vitest";
import { isAnagram } from "./is-anagram.js";

describe("isAnagram", () => {
  it("returns true for valid anagrams", () => {
    expect(isAnagram("anagram", "nagaram")).toBe(true);
    expect(isAnagram("listen", "silent")).toBe(true);
  });

  it("returns false for non-anagrams", () => {
    expect(isAnagram("rat", "car")).toBe(false);
  });

  it("returns false for different lengths", () => {
    expect(isAnagram("a", "ab")).toBe(false);
  });

  it("handles empty strings", () => {
    expect(isAnagram("", "")).toBe(true);
  });
});
