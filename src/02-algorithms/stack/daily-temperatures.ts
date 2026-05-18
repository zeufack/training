/**
 * Daily Temperatures
 *
 * Technique partition: **Monotonic stack — "next greater element" family.**
 *
 * Given an array `temps` of daily temperatures, return an array `answer` such
 * that `answer[i]` is the number of days you have to wait AFTER day i to get
 * a warmer temperature. If there is no future day, put 0 instead.
 *
 *   Example:
 *     temps  = [73, 74, 75, 71, 69, 72, 76, 73]
 *     answer = [1,  1,  4,  2,  1,  1,  0,  0]
 *
 * Target complexity:
 *   Time:  O(n)  — every index is pushed and popped at most once
 *   Space: O(n)  — stack
 *
 * Hint:
 *   Walk left-to-right with a stack of INDICES whose answer is still pending.
 *   When the current temp is greater than temps[stack.top], pop and resolve.
 *   The stack stays strictly decreasing in temperature.
 *
 * Generalizes to: next-greater-element-I/II, largest-rectangle-in-histogram,
 * trapping-rain-water, sum-of-subarray-minimums, online-stock-span.
 */
export function dailyTemperatures(_temps: number[]): number[] {
  throw new Error("Not implemented");
}
