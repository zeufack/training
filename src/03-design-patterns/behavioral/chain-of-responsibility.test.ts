import { describe, it, expect } from "vitest";
import { compose, type Middleware } from "./chain-of-responsibility.js";

type Ctx = { log: string[] };

describe("Chain of Responsibility (middleware compose)", () => {
  it("runs middleware in onion order", async () => {
    const m1: Middleware<Ctx> = async (ctx, next) => {
      ctx.log.push("before:m1");
      await next();
      ctx.log.push("after:m1");
    };
    const m2: Middleware<Ctx> = async (ctx, next) => {
      ctx.log.push("before:m2");
      await next();
      ctx.log.push("after:m2");
    };
    const m3: Middleware<Ctx> = async (ctx, _next) => {
      ctx.log.push("m3");
    };

    const run = compose([m1, m2, m3]);
    const ctx: Ctx = { log: [] };
    await run(ctx);

    expect(ctx.log).toEqual(["before:m1", "before:m2", "m3", "after:m2", "after:m1"]);
  });

  it("a middleware that doesn't call next() short-circuits", async () => {
    const m1: Middleware<Ctx> = async (ctx, next) => {
      ctx.log.push("m1");
      await next();
    };
    const m2: Middleware<Ctx> = async (ctx, _next) => {
      ctx.log.push("m2 (short-circuit)");
    };
    const m3: Middleware<Ctx> = async (ctx, _next) => {
      ctx.log.push("m3");
    };

    const run = compose([m1, m2, m3]);
    const ctx: Ctx = { log: [] };
    await run(ctx);

    expect(ctx.log).toEqual(["m1", "m2 (short-circuit)"]);
  });

  it("propagates errors up the chain", async () => {
    const errors: string[] = [];
    const guard: Middleware<Ctx> = async (_ctx, next) => {
      try {
        await next();
      } catch (e) {
        errors.push((e as Error).message);
      }
    };
    const boom: Middleware<Ctx> = async () => {
      throw new Error("downstream-fail");
    };

    const run = compose([guard, boom]);
    await run({ log: [] });

    expect(errors).toEqual(["downstream-fail"]);
  });

  it("an empty chain runs to completion without error", async () => {
    const run = compose<Ctx>([]);
    await expect(run({ log: [] })).resolves.toBeUndefined();
  });

  it("each middleware's next() can only be called once", async () => {
    const m1: Middleware<Ctx> = async (_ctx, next) => {
      await next();
      await expect(next()).rejects.toThrow();
    };
    const m2: Middleware<Ctx> = async (ctx, _next) => {
      ctx.log.push("m2");
    };

    const run = compose([m1, m2]);
    await run({ log: [] });
  });
});
