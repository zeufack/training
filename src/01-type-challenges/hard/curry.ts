/**
 * 17 — Currying (hard)
 *
 * In this challenge, the `Curry` type should take a function and return its
 * curried form.
 *
 * Example:
 *   declare function add(a: number, b: number): number;
 *   const curried: Curry<typeof add> = …;
 *   curried(1)(2); // number
 *
 * If the function has no arguments, just return a function returning the
 * same return type.
 */

import type { Equal, Expect } from "../../_utils/type-test.js";

// ─── Your solution ────────────────────────────────────────────────────────
export type Curry<F> = F extends (...args: infer A) => infer R
  ? A extends []
    ? () => R
    : A extends [infer First, ...infer Rest]
      ? (arg: First) => Rest extends [] ? R : Curry<(...args: Rest) => R>
      : never
  : never;

// ─── Tests ────────────────────────────────────────────────────────────────
declare function add(a: number, b: number): number;
declare function noop(): void;
declare function three(a: 1, b: 2, c: 3): true;

type cases = [
  Expect<Equal<Curry<typeof add>, (a: number) => (b: number) => number>>,
  Expect<Equal<Curry<typeof noop>, () => void>>,
  Expect<
    Equal<Curry<typeof three>, (a: 1) => (b: 2) => (c: 3) => true>
  >,
];

export {};
