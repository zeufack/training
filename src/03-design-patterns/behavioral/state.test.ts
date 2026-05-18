import { describe, it, expect } from "vitest";
import { Connection } from "./state.js";

describe("State (Connection FSM)", () => {
  it("starts disconnected", () => {
    expect(new Connection().getState()).toBe("disconnected");
  });

  it("walks the happy path", () => {
    const c = new Connection();
    c.send("open");
    expect(c.getState()).toBe("connecting");
    c.send("opened");
    expect(c.getState()).toBe("connected");
    c.send("close");
    expect(c.getState()).toBe("closing");
    c.send("closed");
    expect(c.getState()).toBe("disconnected");
  });

  it("handles failure during connect", () => {
    const c = new Connection();
    c.send("open");
    c.send("fail");
    expect(c.getState()).toBe("disconnected");
  });

  it("rejects illegal transitions", () => {
    const c = new Connection();
    expect(() => c.send("opened")).toThrow();
    expect(() => c.send("closed")).toThrow();
    c.send("open");
    expect(() => c.send("close")).toThrow();
  });

  it("counts entries into 'connected'", () => {
    const c = new Connection();
    expect(c.getConnectedCount()).toBe(0);
    c.send("open");
    c.send("opened");
    c.send("close");
    c.send("closed");
    c.send("open");
    c.send("opened");
    expect(c.getConnectedCount()).toBe(2);
  });
});
