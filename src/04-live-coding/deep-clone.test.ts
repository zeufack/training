import { describe, it, expect } from "vitest";
import { deepClone } from "./deep-clone.js";

describe("deepClone", () => {
  it("clones primitives identically", () => {
    expect(deepClone(42)).toBe(42);
    expect(deepClone("hi")).toBe("hi");
    expect(deepClone(null)).toBe(null);
    expect(deepClone(undefined)).toBe(undefined);
  });

  it("clones nested objects without sharing references", () => {
    const original = { a: 1, nested: { b: 2, list: [1, 2, 3] } };
    const cloned = deepClone(original);
    expect(cloned).toEqual(original);
    expect(cloned).not.toBe(original);
    expect(cloned.nested).not.toBe(original.nested);
    expect(cloned.nested.list).not.toBe(original.nested.list);
  });

  it("clones Date and RegExp", () => {
    const date = new Date(2025, 0, 1);
    const re = /abc/gi;
    const cloned = deepClone({ date, re });
    expect(cloned.date).toEqual(date);
    expect(cloned.date).not.toBe(date);
    expect(cloned.re.source).toBe("abc");
    expect(cloned.re.flags).toBe("gi");
  });

  it("clones Map and Set", () => {
    const original = { m: new Map([["k", 1]]), s: new Set([1, 2, 3]) };
    const cloned = deepClone(original);
    expect([...cloned.m.entries()]).toEqual([["k", 1]]);
    expect([...cloned.s.values()]).toEqual([1, 2, 3]);
    expect(cloned.m).not.toBe(original.m);
  });

  it("handles cycles", () => {
    type Node = { name: string; self?: Node };
    const a: Node = { name: "a" };
    a.self = a;
    const cloned = deepClone(a);
    expect(cloned.name).toBe("a");
    expect(cloned.self).toBe(cloned);
  });
});
