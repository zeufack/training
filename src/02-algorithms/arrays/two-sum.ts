/**
 * Two Sum
 *
 * Given an array of integers `nums` and an integer `target`, return the indices
 * of the two numbers such that they add up to `target`. You may assume that
 * each input has exactly one solution, and you may not use the same element
 * twice. Return the answer in any order.
 *
 * Constraints:
 *   2 <= nums.length <= 10^4
 *  -10^9 <= nums[i] <= 10^9
 *  -10^9 <= target <= 10^9
 *
 * Time:  O(n)
 * Space: O(n)
 */
export function twoSum(nums: readonly number[], target: number): [number, number] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const value = nums[i]!;
    const complement = target - value;
    const j = seen.get(complement);
    if (j !== undefined) return [j, i];
    seen.set(value, i);
  }
  throw new Error("No two-sum solution");
}
