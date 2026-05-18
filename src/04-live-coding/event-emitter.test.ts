import { describe, it, expect, vi } from "vitest";
import { EventEmitter } from "./event-emitter.js";

type Events = {
  message: [text: string];
  count: [n: number, label: string];
  ready: [];
};

describe("EventEmitter", () => {
  it("emits typed events to subscribers", () => {
    const ee = new EventEmitter<Events>();
    const spy = vi.fn();
    ee.on("message", spy);
    ee.emit("message", "hello");
    expect(spy).toHaveBeenCalledWith("hello");
  });

  it("supports multiple listeners and unsubscribe", () => {
    const ee = new EventEmitter<Events>();
    const a = vi.fn();
    const b = vi.fn();
    const offA = ee.on("ready", a);
    ee.on("ready", b);
    ee.emit("ready");
    expect(a).toHaveBeenCalledTimes(1);
    expect(b).toHaveBeenCalledTimes(1);
    offA();
    ee.emit("ready");
    expect(a).toHaveBeenCalledTimes(1);
    expect(b).toHaveBeenCalledTimes(2);
  });

  it("once() fires exactly once", () => {
    const ee = new EventEmitter<Events>();
    const spy = vi.fn();
    ee.once("count", spy);
    ee.emit("count", 1, "a");
    ee.emit("count", 2, "b");
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(1, "a");
  });

  it("tracks listener counts", () => {
    const ee = new EventEmitter<Events>();
    expect(ee.listenerCount("ready")).toBe(0);
    const off = ee.on("ready", () => {});
    expect(ee.listenerCount("ready")).toBe(1);
    off();
    expect(ee.listenerCount("ready")).toBe(0);
  });
});
