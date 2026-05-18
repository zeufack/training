/**
 * Decorator
 *
 * Attach additional responsibilities to an object dynamically — without
 * subclassing. In TypeScript, this is most idiomatically a higher-order
 * function that wraps another function, preserving its signature.
 *
 * Senior TS twists to be ready for:
 *  - Preserve `Parameters<F>` and `ReturnType<F>` exactly (no widening).
 *  - Handle async functions (return-type may be a Promise).
 *  - Preserve `this` if the wrapped function is a method (use `function`, not arrow).
 *  - Avoid stale-cache bugs in memoization (cache key, eviction).
 *
 * Drill tasks:
 *   1) withLogging — call `log` with `[label, args]` before invocation and
 *      `[label, "→", result]` after. Pass through return value.
 *   2) withCaching — memoize by JSON-stringified args. Cache hits skip the inner fn.
 *      Hint: keep a Map<string, ReturnType<F>>.
 */

export function withLogging<F extends (...args: any[]) => any>(
  _fn: F,
  _label: string,
  _log: (...messages: unknown[]) => void = console.log,
): F {
  throw new Error("Not implemented");
}

export function withCaching<F extends (...args: any[]) => any>(_fn: F): F {
  throw new Error("Not implemented");
}
