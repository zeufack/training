import { describe, it, expect } from "vitest";
import { LegacyLogger, LegacyLoggerAdapter, type Logger } from "./adapter.js";

describe("Adapter (LegacyLoggerAdapter)", () => {
  it("maps info to level 1 with code INFO", () => {
    const legacy = new LegacyLogger();
    const log: Logger = new LegacyLoggerAdapter(legacy);
    log.info("ready");
    expect(legacy.entries).toEqual([{ level: 1, code: "INFO", message: "ready" }]);
  });

  it("maps warn to level 2 with code WARN", () => {
    const legacy = new LegacyLogger();
    const log: Logger = new LegacyLoggerAdapter(legacy);
    log.warn("slow query");
    expect(legacy.entries).toEqual([{ level: 2, code: "WARN", message: "slow query" }]);
  });

  it("maps error to level 3 with code ERROR", () => {
    const legacy = new LegacyLogger();
    const log: Logger = new LegacyLoggerAdapter(legacy);
    log.error("boom");
    expect(legacy.entries).toEqual([{ level: 3, code: "ERROR", message: "boom" }]);
  });

  it("appends the error message when provided", () => {
    const legacy = new LegacyLogger();
    const log: Logger = new LegacyLoggerAdapter(legacy);
    log.error("failed", new Error("timeout"));
    expect(legacy.entries).toEqual([
      { level: 3, code: "ERROR", message: "failed: timeout" },
    ]);
  });

  it("satisfies the target Logger interface (compile-time)", () => {
    const log: Logger = new LegacyLoggerAdapter(new LegacyLogger());
    expect(typeof log.info).toBe("function");
    expect(typeof log.warn).toBe("function");
    expect(typeof log.error).toBe("function");
  });
});
