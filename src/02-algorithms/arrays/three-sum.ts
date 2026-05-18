/**
 * 3-Sum
 *
 * Technique partition: **Two pointers — opposite ends on a sorted array.**
 *
 * Given an integer array `nums`, return all the unique triplets
 *   [nums[i], nums[j], nums[k]]
 * such that i, j, k are all distinct and nums[i] + nums[j] + nums[k] === 0.
 *
 * The solution set must not contain duplicate triplets. Order within a
 * triplet does not matter, and the outer order does not matter either.
 *
 * Target complexity:
 *   Time:  O(n^2)  — sort + two-pointer sweep per anchor
 *   Space: O(1)    — beyond the output and sort
 *
 * Hint:
 *   1. Sort the array.
 *   2. For each index i (the anchor), use two pointers l = i+1, r = n-1.
 *   3. Skip duplicates for i, l, and r to keep the result set unique.
 *
 * Generalizes to: two-sum II (sorted), container-with-most-water,
 * valid-palindrome, remove-duplicates-from-sorted-array, sort-colors.
 */
export function threeSum(_nums: number[]): number[][] {
  throw new Error("Not implemented");
}
