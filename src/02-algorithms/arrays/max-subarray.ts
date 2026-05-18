/**
 * Maximum Subarray (Kadane's algorithm)
 *
 * Technique partition: **Linear scan with running state ("best-X-ending-at-i" DP).**
 *
 * Given an integer array `nums`, find the CONTIGUOUS subarray (containing at
 * least one number) which has the largest sum, and return its sum.
 *
 * Target complexity:
 *   Time:  O(n)
 *   Space: O(1)
 *
 * Hint:
 *   Walk left-to-right tracking:
 *     bestEndingHere = max(nums[i], bestEndingHere + nums[i])
 *     bestSoFar      = max(bestSoFar, bestEndingHere)
 *
 *   Pitfall: do NOT initialize `bestSoFar` to 0 — that breaks on all-negative
 *   inputs (e.g. [-3, -1, -2] should return -1, not 0).
 *
 * Generalizes to: max-product-subarray, best-time-to-buy-and-sell-stock,
 * maximum-circular-subarray-sum, house-robber (different transition).
 */
export function maxSubArray(_nums: number[]): number {
  throw new Error("Not implemented");
}
