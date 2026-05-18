/**
 * 7 — Readonly (easy)
 *
 * Implement the built-in `Readonly<T>` without using it.
 * Make all properties of T readonly.
 */

import type { Equal, Expect } from "../../_utils/type-test.js";

// ─── Your solution ────────────────────────────────────────────────────────
export type MyReadonly<T> = {
  readonly [K in keyof T]: T[K];
};

// ─── Tests ────────────────────────────────────────────────────────────────
interface Todo {
  title: string;
  description: string;
}

type Expected = {
  readonly title: string;
  readonly description: string;
};

type cases = [Expect<Equal<MyReadonly<Todo>, Expected>>];

export {};
