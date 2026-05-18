/**
 * Observer (a.k.a. Pub/Sub)
 *
 * Define a one-to-many dependency so that when the subject changes, all
 * observers are notified.
 *
 * TS tip: type the payload as a generic, and return an unsubscribe function
 * (cleaner than an `off(handler)` API — no need to keep a handler reference).
 */

export type Listener<T> = (value: T) => void;

export class Subject<T> {
  private readonly listeners = new Set<Listener<T>>();

  subscribe(listener: Listener<T>): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify(value: T): void {
    for (const listener of this.listeners) listener(value);
  }

  get size(): number {
    return this.listeners.size;
  }
}
