/**
 * Fibonacci — three classic flavors. Demonstrates the
 * naive-recursion → memoization → tabulation → space-optimized arc.
 *
 *   fib(0) = 0, fib(1) = 1, fib(n) = fib(n-1) + fib(n-2)
 */

/** O(2^n) — for illustration only. */
export function fibNaive(n: number): number {
  if (n < 2) return n;
  return fibNaive(n - 1) + fibNaive(n - 2);
}

/** Top-down memoized — O(n) time, O(n) space. */
export function fibMemo(n: number, memo: Map<number, number> = new Map()): number {
  if (n < 2) return n;
  const cached = memo.get(n);
  if (cached !== undefined) return cached;
  const result = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, result);
  return result;
}

/** Bottom-up, O(n) time, O(1) space. */
export function fib(n: number): number {
  if (n < 2) return n;
  let a = 0;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}
