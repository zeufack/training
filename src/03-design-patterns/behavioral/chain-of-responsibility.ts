/**
 * Chain of Responsibility
 *
 * Pass a request along a chain of handlers; each decides to handle it,
 * forward it, or short-circuit. The canonical TS use case is Express/Koa-style
 * middleware: `(ctx, next) => …`.
 *
 * Senior TS twists to be ready for:
 *  - Make the chain async — `await next()` is the standard pattern.
 *  - Handlers can run code BOTH before and after `next()` (onion model).
 *  - A handler that doesn't call `next()` short-circuits the rest of the chain.
 *  - Errors thrown by downstream handlers should propagate up the chain so
 *    upstream `try { await next(); } catch (e) { … }` works.
 *
 * Drill task: implement `compose(middlewares)` that returns a single function
 * `(ctx) => Promise<void>` running middlewares in onion order.
 *
 * Example chain:
 *   m1: log "before:m1", await next(), log "after:m1"
 *   m2: log "before:m2", await next(), log "after:m2"
 *   m3: log "m3"   (no next)
 *
 *   Resulting order: before:m1, before:m2, m3, after:m2, after:m1
 */

export type Middleware<C> = (ctx: C, next: () => Promise<void>) => Promise<void>;

export function compose<C>(_middlewares: ReadonlyArray<Middleware<C>>): (ctx: C) => Promise<void> {
  throw new Error("Not implemented");
}
