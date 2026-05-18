import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { throttle } from "./throttle.js";

describe("throttle", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("invokes immediately on the leading edge", () => {
    const spy = vi.fn();
    const t = throttle(spy, 100);
    t(1);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(1);
  });

  it("collapses bursts into leading + trailing", () => {
    const spy = vi.fn();
    const t = throttle(spy, 100);
    t(1);
    t(2);
    t(3);
    expect(spy).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(100);
    expect(spy).toHaveBeenCalledTimes(2);
    expect(spy).toHaveBeenLastCalledWith(3);
  });
});
