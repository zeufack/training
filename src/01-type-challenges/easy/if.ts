/**
 * 268 — If (easy)
 *
 * Implement `If<C, T, F>` where C extends boolean.
 *   If<true, 'a', 'b'> // 'a'
 *   If<false, 'a', 'b'> // 'b'
 */

import type { Equal, Expect } from "../../_utils/type-test.js";

// ─── Your solution ────────────────────────────────────────────────────────
export type If<C extends boolean, T, F> = C extends true ? T : F;

// ─── Tests ────────────────────────────────────────────────────────────────
type cases = [
  Expect<Equal<If<true, "a", "b">, "a">>,
  Expect<Equal<If<false, "a", 2>, 2>>,
];

// @ts-expect-error — C must be boolean
type Error1 = If<null, "a", "b">;

export {};
