import { describe, it, expect, beforeEach } from "vitest";
import { Logger } from "./singleton.js";

describe("Singleton (Logger)", () => {
  beforeEach(() => Logger._reset());

  it("returns the same instance", () => {
    expect(Logger.getInstance()).toBe(Logger.getInstance());
  });

  it("shares state across getInstance calls", () => {
    Logger.getInstance().log("hello");
    Logger.getInstance().log("world");
    expect(Logger.getInstance().getEntries()).toHaveLength(2);
  });
});
