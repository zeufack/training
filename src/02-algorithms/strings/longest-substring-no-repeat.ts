/**
 * Longest Substring Without Repeating Characters
 *
 * Technique partition: **Sliding window (variable size) with a hash set/map.**
 *
 * Given a string `s`, return the length of the longest substring (contiguous)
 * without repeating characters.
 *
 * Target complexity:
 *   Time:  O(n)  — each char enters and leaves the window at most once
 *   Space: O(min(n, charset))
 *
 * Hint:
 *   Maintain a window [left, right]. Use a Map<char, lastIndex> (or Set).
 *   Move `right` forward; when the new char is in the window, slide `left`
 *   to one past the previous occurrence. Track max(right - left + 1).
 *
 * Pitfalls:
 *   - Don't let `left` move backwards (clamp with Math.max).
 *   - Update the index AFTER you've potentially moved `left`, not before.
 *
 * Generalizes to: minimum-window-substring (need-count variant),
 * longest-repeating-character-replacement, permutation-in-string,
 * find-all-anagrams-in-a-string.
 */
export function lengthOfLongestSubstring(_s: string): number {
  throw new Error("Not implemented");
}
