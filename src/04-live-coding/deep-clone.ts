/**
 * Deep clone
 *
 * Handles:
 *  - primitives (strings, numbers, bigint, boolean, symbol, null, undefined)
 *  - plain objects (preserves prototype)
 *  - arrays
 *  - Map, Set
 *  - Date, RegExp
 *  - cycles (via WeakMap)
 *
 * Skipped (interview-friendly to call out, then implement if asked):
 *  - typed arrays / ArrayBuffer
 *  - functions (returned by reference; a true clone is rarely meaningful)
 *
 * In production, prefer `structuredClone` (Node 17+, modern browsers).
 */

export function deepClone<T>(value: T): T {
  return clone(value, new WeakMap()) as T;
}

function clone(value: unknown, seen: WeakMap<object, unknown>): unknown {
  if (value === null || typeof value !== "object") return value;

  const cached = seen.get(value as object);
  if (cached !== undefined) return cached;

  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof RegExp) return new RegExp(value.source, value.flags);

  if (Array.isArray(value)) {
    const out: unknown[] = [];
    seen.set(value, out);
    for (const item of value) out.push(clone(item, seen));
    return out;
  }

  if (value instanceof Map) {
    const out = new Map<unknown, unknown>();
    seen.set(value, out);
    for (const [k, v] of value) out.set(clone(k, seen), clone(v, seen));
    return out;
  }

  if (value instanceof Set) {
    const out = new Set<unknown>();
    seen.set(value, out);
    for (const v of value) out.add(clone(v, seen));
    return out;
  }

  const proto = Object.getPrototypeOf(value);
  const out = Object.create(proto) as Record<string, unknown>;
  seen.set(value as object, out);
  for (const key of Reflect.ownKeys(value as object)) {
    const desc = Object.getOwnPropertyDescriptor(value, key)!;
    if ("value" in desc) desc.value = clone(desc.value, seen);
    Object.defineProperty(out, key, desc);
  }
  return out;
}
