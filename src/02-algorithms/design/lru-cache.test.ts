import { describe, it, expect } from "vitest";
import { LRUCache } from "./lru-cache.js";

describe("LRUCache", () => {
  it("stores and retrieves values", () => {
    const cache = new LRUCache<string, number>(2);
    cache.put("a", 1);
    cache.put("b", 2);
    expect(cache.get("a")).toBe(1);
    expect(cache.get("b")).toBe(2);
  });

  it("returns undefined for missing keys", () => {
    const cache = new LRUCache<string, number>(2);
    expect(cache.get("missing")).toBeUndefined();
  });

  it("evicts the least-recently-used entry on overflow", () => {
    const cache = new LRUCache<string, number>(2);
    cache.put("a", 1);
    cache.put("b", 2);
    cache.put("c", 3); // evicts "a"
    expect(cache.get("a")).toBeUndefined();
    expect(cache.get("b")).toBe(2);
    expect(cache.get("c")).toBe(3);
  });

  it("get() refreshes recency", () => {
    const cache = new LRUCache<string, number>(2);
    cache.put("a", 1);
    cache.put("b", 2);
    expect(cache.get("a")).toBe(1); // a is now most recent
    cache.put("c", 3);               // should evict b, NOT a
    expect(cache.get("a")).toBe(1);
    expect(cache.get("b")).toBeUndefined();
    expect(cache.get("c")).toBe(3);
  });

  it("put() updating an existing key refreshes recency", () => {
    const cache = new LRUCache<string, number>(2);
    cache.put("a", 1);
    cache.put("b", 2);
    cache.put("a", 11); // update + refresh
    cache.put("c", 3);  // should evict b
    expect(cache.get("a")).toBe(11);
    expect(cache.get("b")).toBeUndefined();
    expect(cache.get("c")).toBe(3);
  });

  it("respects capacity exactly via size", () => {
    const cache = new LRUCache<number, number>(3);
    cache.put(1, 1);
    cache.put(2, 2);
    cache.put(3, 3);
    cache.put(4, 4);
    expect(cache.size).toBe(3);
  });

  it("survives a longer interleaved sequence", () => {
    const cache = new LRUCache<number, number>(2);
    cache.put(1, 1);
    cache.put(2, 2);
    expect(cache.get(1)).toBe(1);
    cache.put(3, 3); // evicts 2
    expect(cache.get(2)).toBeUndefined();
    cache.put(4, 4); // evicts 1
    expect(cache.get(1)).toBeUndefined();
    expect(cache.get(3)).toBe(3);
    expect(cache.get(4)).toBe(4);
  });
});
