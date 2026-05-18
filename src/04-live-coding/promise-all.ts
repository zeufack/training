/**
 * Custom Promise.all
 *
 * Senior expectations:
 *  - Preserve TUPLE types (not flat T[]) when given a tuple input.
 *  - Resolve in input order regardless of completion order.
 *  - Fail fast: reject as soon as ANY input rejects.
 *  - Accept non-thenable values (resolve to the value itself).
 *  - Handle an empty input by resolving to `[]` synchronously.
 */

export function promiseAll<T extends readonly unknown[]>(
  values: readonly [...T],
): Promise<{ [K in keyof T]: Awaited<T[K]> }> {
  return new Promise((resolve, reject) => {
    const results = new Array(values.length) as { [K in keyof T]: Awaited<T[K]> };
    let remaining = values.length;

    if (remaining === 0) {
      resolve(results);
      return;
    }

    values.forEach((value, index) => {
      Promise.resolve(value).then(
        (resolved) => {
          (results as unknown[])[index] = resolved;
          remaining--;
          if (remaining === 0) resolve(results);
        },
        (error: unknown) => reject(error),
      );
    });
  });
}
