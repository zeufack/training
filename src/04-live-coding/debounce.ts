/**
 * debounce(fn, wait)
 *
 * Returns a function that delays calling `fn` until `wait` ms have elapsed
 * since the LAST call. Subsequent calls reset the timer.
 *
 * Senior follow-ups to be ready for:
 *  - Preserve `this` (use `function` + `.apply`, not arrow).
 *  - Type the returned function so it matches the original signature.
 *  - Provide `cancel()` and `flush()`.
 *  - Support leading-edge invocation (lodash-style `{ leading: true }`).
 */

export interface DebouncedFn<F extends (...args: any[]) => any> {
  (...args: Parameters<F>): void;
  cancel(): void;
  flush(): void;
}

export function debounce<F extends (...args: any[]) => any>(
  fn: F,
  wait: number,
): DebouncedFn<F> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let pendingArgs: Parameters<F> | null = null;
  let pendingThis: unknown = null;

  function debounced(this: unknown, ...args: Parameters<F>): void {
    pendingArgs = args;
    pendingThis = this;
    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      const a = pendingArgs!;
      const t = pendingThis;
      pendingArgs = null;
      pendingThis = null;
      fn.apply(t, a);
    }, wait);
  }

  debounced.cancel = (): void => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    pendingArgs = null;
    pendingThis = null;
  };

  debounced.flush = (): void => {
    if (timer === null || pendingArgs === null) return;
    clearTimeout(timer);
    const a = pendingArgs;
    const t = pendingThis;
    timer = null;
    pendingArgs = null;
    pendingThis = null;
    fn.apply(t, a);
  };

  return debounced as DebouncedFn<F>;
}
