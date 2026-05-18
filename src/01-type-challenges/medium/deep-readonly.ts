/**
 * 9 — DeepReadonly (medium)
 *
 * Implement a generic `DeepReadonly<T>` which makes every parameter of an object
 * — and its sub-objects recursively — readonly. You can assume the input is
 * always an object/array; primitive types do not need to be considered.
 *
 * Watch out:
 * - functions should NOT be deeply walked into
 * - tuples and arrays should still work
 */

import type { Equal, Expect } from "../../_utils/type-test.js";

// ─── Your solution ────────────────────────────────────────────────────────
export type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends (...args: any[]) => any
    ? T[K]
    : T[K] extends object
      ? DeepReadonly<T[K]>
      : T[K];
};

// ─── Tests ────────────────────────────────────────────────────────────────
type X = {
  a: () => 22;
  b: string;
  c: {
    d: boolean;
    e: {
      g: {
        h: {
          i: true;
          j: "string";
        };
        k: "hello";
      };
      l: ["hello", { m: ["hi", "there"] }];
    };
  };
};

type Expected = {
  readonly a: () => 22;
  readonly b: string;
  readonly c: {
    readonly d: boolean;
    readonly e: {
      readonly g: {
        readonly h: {
          readonly i: true;
          readonly j: "string";
        };
        readonly k: "hello";
      };
      readonly l: readonly [
        "hello",
        { readonly m: readonly ["hi", "there"] },
      ];
    };
  };
};

type cases = [Expect<Equal<DeepReadonly<X>, Expected>>];

export {};
