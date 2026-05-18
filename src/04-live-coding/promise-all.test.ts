import { describe, it, expect } from "vitest";
import { promiseAll } from "./promise-all.js";

describe("promiseAll", () => {
  it("resolves a tuple in input order", async () => {
    const result = await promiseAll([
      Promise.resolve(1),
      Promise.resolve("two"),
      Promise.resolve(true),
    ] as const);
    expect(result).toEqual([1, "two", true]);
  });

  it("preserves order regardless of resolve order", async () => {
    const slow = new Promise<number>((res) => setTimeout(() => res(1), 20));
    const fast = Promise.resolve(2);
    const result = await promiseAll([slow, fast]);
    expect(result).toEqual([1, 2]);
  });

  it("accepts non-thenables", async () => {
    const result = await promiseAll([1, 2, Promise.resolve(3)] as const);
    expect(result).toEqual([1, 2, 3]);
  });

  it("rejects on first error (fail fast)", async () => {
    const error = new Error("boom");
    await expect(
      promiseAll([Promise.resolve(1), Promise.reject(error)]),
    ).rejects.toBe(error);
  });

  it("resolves [] for empty input", async () => {
    const result = await promiseAll([] as const);
    expect(result).toEqual([]);
  });
});
