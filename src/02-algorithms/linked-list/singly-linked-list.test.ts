import { describe, it, expect } from "vitest";
import {
  ListNode,
  fromArray,
  toArray,
  reverse,
  hasCycle,
} from "./singly-linked-list.js";

describe("singly linked list", () => {
  it("converts between array and list", () => {
    expect(toArray(fromArray([1, 2, 3]))).toEqual([1, 2, 3]);
    expect(toArray(fromArray([]))).toEqual([]);
  });

  it("reverses a list", () => {
    expect(toArray(reverse(fromArray([1, 2, 3, 4])))).toEqual([4, 3, 2, 1]);
    expect(reverse(null)).toBe(null);
  });

  it("detects cycles", () => {
    const a = new ListNode(1);
    const b = new ListNode(2);
    const c = new ListNode(3);
    a.next = b;
    b.next = c;
    expect(hasCycle(a)).toBe(false);

    c.next = a; // cycle
    expect(hasCycle(a)).toBe(true);
  });
});
