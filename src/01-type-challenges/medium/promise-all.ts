/**
 * 20 — PromiseAll (medium)
 *
 * Type the function `PromiseAll` such that it returns
 * `Promise<[…awaited tuple…]>`. Values that aren't promises should be
 * resolved as-is.
 *
 * Example:
 *   const p = PromiseAll([1, 2, Promise.resolve(3)] as const);
 *   //  ^? Promise<[1, 2, number]>
 */

// ─── Your solution ────────────────────────────────────────────────────────
export declare function PromiseAll<T extends readonly unknown[]>(
  values: readonly [...T],
): Promise<{ [K in keyof T]: Awaited<T[K]> }>;

// ─── Tests ────────────────────────────────────────────────────────────────
import type { Equal, Expect } from "../../_utils/type-test.js";

const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3: Promise<string> = new Promise((resolve) => {
  setTimeout(resolve, 100, "foo");
});

type cases = [
  Expect<
    Equal<
      ReturnType<typeof PromiseAll<[typeof promise1, typeof promise2, typeof promise3]>>,
      Promise<[number, 42, string]>
    >
  >,
];

export {};
