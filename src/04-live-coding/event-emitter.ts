/**
 * Typed EventEmitter
 *
 * Events are described by a map type:  EventMap = { foo: [string, number] }
 *
 * Senior tips:
 *  - Use a Map<EventName, Set<Listener>> for O(1) add/remove.
 *  - Isolate errors per listener so one bad handler can't break siblings.
 *  - Provide `once` and `off` (or a returned unsubscribe function).
 */

export type EventMap = Record<string, unknown[]>;
export type Listener<Args extends unknown[]> = (...args: Args) => void;

export class EventEmitter<E extends EventMap> {
  private readonly listeners = new Map<keyof E, Set<Listener<unknown[]>>>();

  on<K extends keyof E>(event: K, listener: Listener<E[K]>): () => void {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(listener as Listener<unknown[]>);
    return () => this.off(event, listener);
  }

  once<K extends keyof E>(event: K, listener: Listener<E[K]>): () => void {
    const off = this.on(event, ((...args: E[K]) => {
      off();
      listener(...args);
    }) as Listener<E[K]>);
    return off;
  }

  off<K extends keyof E>(event: K, listener: Listener<E[K]>): void {
    const set = this.listeners.get(event);
    if (!set) return;
    set.delete(listener as Listener<unknown[]>);
    if (set.size === 0) this.listeners.delete(event);
  }

  emit<K extends keyof E>(event: K, ...args: E[K]): void {
    const set = this.listeners.get(event);
    if (!set) return;
    // Copy so listeners can subscribe/unsubscribe during emission.
    for (const listener of [...set]) {
      try {
        (listener as Listener<E[K]>)(...args);
      } catch (error) {
        // Per-listener isolation; in real code, surface via an error channel.
        queueMicrotask(() => {
          throw error;
        });
      }
    }
  }

  listenerCount<K extends keyof E>(event: K): number {
    return this.listeners.get(event)?.size ?? 0;
  }
}
