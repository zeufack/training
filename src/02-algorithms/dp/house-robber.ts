/**
 * House Robber
 *
 * Technique partition: **DP 1D — state transition on index.**
 *
 * You are a robber planning to rob houses along a street. Each house has a
 * stash of money; the only constraint is that you cannot rob two ADJACENT
 * houses (the alarm will trigger). Return the maximum amount you can steal.
 *
 * Target complexity:
 *   Time:  O(n)
 *   Space: O(1)  — only two rolling values needed
 *
 * State transition:
 *   dp[i] = max(dp[i-1], dp[i-2] + nums[i])
 *
 * In words: at each house, choose the better of
 *   - skip this house (carry forward dp[i-1]), or
 *   - rob this house (must add to dp[i-2], the last "safe" total).
 *
 * Why this is the canonical 1D DP drill:
 *   It forces you to articulate the state, the transition, the base case,
 *   and the iteration direction — the four pieces present in EVERY DP.
 *
 * Generalizes to: climbing-stairs, min-cost-climbing-stairs, paint-house,
 * decode-ways, delete-and-earn, house-robber-II (circular variant),
 * house-robber-III (on a tree).
 */
export function rob(_nums: number[]): number {
  throw new Error("Not implemented");
}
