/**
 * LRU Cache
 *
 * Technique partition: **Design — hash map + doubly-linked list for O(1) ops.**
 *
 * Implement a Least Recently Used (LRU) cache with the following contract:
 *   - `get(key)`:  return the value if present, else undefined. Counts as a USE.
 *   - `put(key, value)`: insert/update. If at capacity, evict the LRU entry.
 *
 * Both operations must be O(1) average time.
 *
 * Why hash + DLL?
 *   - Map gives O(1) key lookup.
 *   - Doubly-linked list gives O(1) move-to-front and O(1) tail eviction.
 *   - JavaScript's built-in `Map` preserves insertion order, so a one-line
 *     trick is: on `get`, delete + re-set to bump to "most recent". That's
 *     legal in an interview if you call it out — but be ready to implement
 *     the DLL yourself if they push.
 *
 * Hint:
 *   - Store nodes in a Map<K, Node>.
 *   - A dummy head + dummy tail makes insert/remove branch-free.
 *   - On `put` to an existing key, MOVE TO FRONT and update value.
 *
 * Generalizes to: LFU-cache, design-twitter, design-browser-history, any
 * "design a data structure with bounded capacity" question.
 */
export class LRUCache<K, V> {
  constructor(_capacity: number) {
    throw new Error("Not implemented");
  }

  get(_key: K): V | undefined {
    throw new Error("Not implemented");
  }

  put(_key: K, _value: V): void {
    throw new Error("Not implemented");
  }

  /** Optional — exposed for test introspection. Number of stored entries. */
  get size(): number {
    throw new Error("Not implemented");
  }
}
