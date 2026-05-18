import { describe, it, expect } from "vitest";
import { lengthOfLongestSubstring } from "./longest-substring-no-repeat.js";

describe("lengthOfLongestSubstring", () => {
  it("solves the canonical example", () => {
    expect(lengthOfLongestSubstring("abcabcbb")).toBe(3);
  });

  it("handles all-same characters", () => {
    expect(lengthOfLongestSubstring("bbbbb")).toBe(1);
  });

  it("handles the tricky window-shrink case", () => {
    // "pwwkew" — answer is "wke" or "kew", length 3 (NOT "pwke" = 4)
    expect(lengthOfLongestSubstring("pwwkew")).toBe(3);
  });

  it("returns 0 for empty string", () => {
    expect(lengthOfLongestSubstring("")).toBe(0);
  });

  it("returns 1 for single character", () => {
    expect(lengthOfLongestSubstring("a")).toBe(1);
  });

  it("handles strings with spaces and punctuation", () => {
    expect(lengthOfLongestSubstring(" ")).toBe(1);
    expect(lengthOfLongestSubstring("dvdf")).toBe(3); // "vdf"
  });

  it("handles strings with all distinct chars", () => {
    expect(lengthOfLongestSubstring("abcdef")).toBe(6);
  });
});
