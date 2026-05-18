/**
 * Builder
 *
 * Construct a complex object step-by-step. Especially valuable when:
 *  - the object has many optional fields (telescoping constructor smell)
 *  - construction enforces a specific order or invariants
 *  - you want a fluent API (`.foo().bar().build()`)
 *
 * Senior TS twists to be ready for:
 *  - Return `this` from setters to enable chaining.
 *  - Make `build()` validate required fields (compile-time if possible).
 *  - Optional: track required-vs-set state at the TYPE level so `build()` is only
 *    callable when all required fields are present (stateful builder pattern).
 *
 * Drill task: implement `HttpRequestBuilder` so the tests pass. `method` and `url`
 * are required; `headers`, `body`, and `timeoutMs` are optional with defaults.
 */

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface HttpRequest {
  method: HttpMethod;
  url: string;
  headers: Readonly<Record<string, string>>;
  body: unknown;
  timeoutMs: number;
}

export class HttpRequestBuilder {
  setMethod(_method: HttpMethod): this {
    throw new Error("Not implemented");
  }

  setUrl(_url: string): this {
    throw new Error("Not implemented");
  }

  addHeader(_key: string, _value: string): this {
    throw new Error("Not implemented");
  }

  setBody(_body: unknown): this {
    throw new Error("Not implemented");
  }

  setTimeout(_ms: number): this {
    throw new Error("Not implemented");
  }

  /** Should throw if method or url were not set. Defaults: headers={}, body=null, timeoutMs=30_000. */
  build(): HttpRequest {
    throw new Error("Not implemented");
  }
}
