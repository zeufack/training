/**
 * 4 — Pick (easy)
 *
 * Implement the built-in `Pick<T, K>` without using it.
 * Construct a new type by picking the set of properties K from T.
 *
 * Example:
 *   interface Todo { title: string; description: string; completed: boolean; }
 *   type TodoPreview = MyPick<Todo, 'title' | 'completed'>;
 *   // { title: string; completed: boolean }
 */

import type { Equal, Expect } from "../../_utils/type-test.js";

// ─── Your solution ────────────────────────────────────────────────────────
export type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};

// ─── Tests ────────────────────────────────────────────────────────────────
interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

type Expected1 = { title: string };
type Expected2 = { title: string; completed: boolean };

type cases = [
  Expect<Equal<Expected1, MyPick<Todo, "title">>>,
  Expect<Equal<Expected2, MyPick<Todo, "title" | "completed">>>,
];

// @ts-expect-error — "invalid" is not a key of Todo
type Error1 = MyPick<Todo, "title" | "invalid">;

export {};
