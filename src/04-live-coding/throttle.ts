/**
 * throttle(fn, wait)
 *
 * Returns a function that, no matter how often it's called, invokes `fn` at
 * most once every `wait` ms. Leading-edge by default; the trailing call
 * fires the latest pending args after `wait`.
 */

export function throttle<F extends (...args: any[]) => any>(
  fn: F,
  wait: number,
): (...args: Parameters<F>) => void {
  let lastCall = 0;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let pending: Parameters<F> | null = null;

  return function (this: unknown, ...args: Parameters<F>): void {
    const now = Date.now();
    const remaining = wait - (now - lastCall);

    if (remaining <= 0) {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      lastCall = now;
      fn.apply(this, args);
    } else {
      pending = args;
      if (timer === null) {
        timer = setTimeout(() => {
          lastCall = Date.now();
          timer = null;
          if (pending) {
            fn.apply(this, pending);
            pending = null;
          }
        }, remaining);
      }
    }
  };
}
