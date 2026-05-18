import { describe, it, expect, vi } from "vitest";
import { Container, token } from "./dependency-injection.js";

describe("Dependency Injection (Container)", () => {
  it("resolves a simple registered value", () => {
    const NUM = token<number>("Num");
    const c = new Container();
    c.register(NUM, () => 42);
    expect(c.resolve(NUM)).toBe(42);
  });

  it("singleton lifetime: factory runs at most once", () => {
    const CFG = token<{ url: string }>("Cfg");
    const factory = vi.fn(() => ({ url: "/api" }));
    const c = new Container();
    c.register(CFG, factory, "singleton");

    const a = c.resolve(CFG);
    const b = c.resolve(CFG);
    expect(a).toBe(b);
    expect(factory).toHaveBeenCalledTimes(1);
  });

  it("transient lifetime: factory runs on every resolve", () => {
    const COUNTER = token<{ n: number }>("Counter");
    let n = 0;
    const c = new Container();
    c.register(COUNTER, () => ({ n: ++n }), "transient");

    expect(c.resolve(COUNTER).n).toBe(1);
    expect(c.resolve(COUNTER).n).toBe(2);
  });

  it("default lifetime is singleton", () => {
    const VAL = token<{ x: number }>("Val");
    const c = new Container();
    c.register(VAL, () => ({ x: 1 }));
    expect(c.resolve(VAL)).toBe(c.resolve(VAL));
  });

  it("resolves transitive dependencies", () => {
    interface Logger { log(m: string): void }
    interface Repo { logger: Logger }

    const LOGGER = token<Logger>("Logger");
    const REPO = token<Repo>("Repo");

    const c = new Container();
    c.register(LOGGER, () => ({ log: () => {} }));
    c.register(REPO, (resolve) => ({ logger: resolve(LOGGER) }));

    const repo = c.resolve(REPO);
    expect(repo.logger).toBeDefined();
    expect(typeof repo.logger.log).toBe("function");
  });

  it("throws on unregistered token", () => {
    const MISSING = token<string>("Missing");
    expect(() => new Container().resolve(MISSING)).toThrow();
  });

  it("detects circular dependencies", () => {
    const A = token<{ b: unknown }>("A");
    const B = token<{ a: unknown }>("B");

    const c = new Container();
    c.register(A, (resolve) => ({ b: resolve(B) }));
    c.register(B, (resolve) => ({ a: resolve(A) }));

    expect(() => c.resolve(A)).toThrow(/cycle|circular/i);
  });
});
