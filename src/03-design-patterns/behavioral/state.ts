/**
 * State
 *
 * Allow an object to alter its behavior when its internal state changes —
 * such that it appears to change its class. In TS, this is most idiomatically
 * implemented with a finite state machine: a transition table keyed on
 * (currentState, event) → nextState (+ side effect).
 *
 * Senior TS twists to be ready for:
 *  - Model state as a string-literal union; the type system catches typos.
 *  - Make illegal transitions impossible (or at least, throw clearly).
 *  - Keep transitions data-driven (a table), not nested `if` chains.
 *
 * Drill task: implement a `Connection` finite state machine.
 *
 *   States: 'disconnected' | 'connecting' | 'connected' | 'closing'
 *   Events: 'open' | 'opened' | 'close' | 'closed' | 'fail'
 *
 *   Transition table:
 *     disconnected + open    -> connecting
 *     connecting   + opened  -> connected
 *     connecting   + fail    -> disconnected
 *     connected    + close   -> closing
 *     closing      + closed  -> disconnected
 *
 *   Any other (state, event) pair should throw.
 *   Track a `connectedCount` that increments each time we ENTER 'connected'.
 */

export type ConnectionState =
  | "disconnected"
  | "connecting"
  | "connected"
  | "closing";

export type ConnectionEvent = "open" | "opened" | "close" | "closed" | "fail";

export class Connection {
  getState(): ConnectionState {
    throw new Error("Not implemented");
  }

  getConnectedCount(): number {
    throw new Error("Not implemented");
  }

  /** Apply an event; transition state or throw if disallowed. */
  send(_event: ConnectionEvent): void {
    throw new Error("Not implemented");
  }
}
