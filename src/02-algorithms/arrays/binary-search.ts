/**
 * Binary Search
 *
 * Return the index of `target` in a sorted array, or -1 if not present.
 *
 * Time:  O(log n)
 * Space: O(1)
 *
 * Gotchas:
 *  - Use `lo + (hi - lo) >>> 1` to avoid overflow on huge arrays.
 *  - Loop invariant: target, if present, is in [lo, hi].
 */
export function binarySearch(arr: readonly number[], target: number): number {
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const value = arr[mid]!;
    if (value === target) return mid;
    if (value < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
