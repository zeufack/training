import { describe, it, expect, vi } from "vitest";
import { withLogging, withCaching } from "./decorator.js";

describe("Decorator: withLogging", () => {
  it("forwards args and returns the inner result", () => {
    const log = vi.fn();
    const add = (a: number, b: number): number => a + b;
    const wrapped = withLogging(add, "add", log);
    expect(wrapped(2, 3)).toBe(5);
  });

  it("logs before and after with the label", () => {
    const log = vi.fn();
    const wrapped = withLogging((x: number) => x * 2, "double", log);
    wrapped(4);
    expect(log).toHaveBeenCalledWith("double", [4]);
    expect(log).toHaveBeenCalledWith("double", "→", 8);
  });

  it("preserves the original function's type signature", () => {
    const fn = (s: string): number => s.length;
    const wrapped = withLogging(fn, "len");
    const result: number = wrapped("hello");
    expect(result).toBe(5);
  });
});

describe("Decorator: withCaching", () => {
  it("invokes the inner function only once for the same args", () => {
    const inner = vi.fn((n: number) => n * n);
    const cached = withCaching(inner);
    expect(cached(3)).toBe(9);
    expect(cached(3)).toBe(9);
    expect(cached(3)).toBe(9);
    expect(inner).toHaveBeenCalledTimes(1);
  });

  it("invokes again for different args", () => {
    const inner = vi.fn((n: number) => n + 1);
    const cached = withCaching(inner);
    cached(1);
    cached(2);
    cached(1);
    expect(inner).toHaveBeenCalledTimes(2);
  });

  it("treats object args by value (JSON-equal args hit the cache)", () => {
    const inner = vi.fn((obj: { x: number }) => obj.x);
    const cached = withCaching(inner);
    cached({ x: 1 });
    cached({ x: 1 });
    expect(inner).toHaveBeenCalledTimes(1);
  });
});
