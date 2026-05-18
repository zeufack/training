/**
 * Singly linked list — minimal generic implementation.
 * Common interview asks built on top:
 *  - reverse, detect cycle (Floyd), find middle, merge two sorted, kth from end.
 */

export class ListNode<T> {
  constructor(
    public value: T,
    public next: ListNode<T> | null = null,
  ) {}
}

export function fromArray<T>(values: readonly T[]): ListNode<T> | null {
  let head: ListNode<T> | null = null;
  for (let i = values.length - 1; i >= 0; i--) {
    head = new ListNode(values[i]!, head);
  }
  return head;
}

export function toArray<T>(head: ListNode<T> | null): T[] {
  const out: T[] = [];
  let node = head;
  while (node) {
    out.push(node.value);
    node = node.next;
  }
  return out;
}

/** Reverse in O(n) time, O(1) extra space. */
export function reverse<T>(head: ListNode<T> | null): ListNode<T> | null {
  let prev: ListNode<T> | null = null;
  let curr = head;
  while (curr) {
    const next: ListNode<T> | null = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

/** Floyd's tortoise & hare — O(n) time, O(1) space. */
export function hasCycle<T>(head: ListNode<T> | null): boolean {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
