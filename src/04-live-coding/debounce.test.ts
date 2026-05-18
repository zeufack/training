import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { debounce } from "./debounce.js";

describe("debounce", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("invokes once after the wait period", () => {
    const spy = vi.fn();
    const d = debounce(spy, 100);
    d();
    d();
    d();
    expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("passes the latest arguments", () => {
    const spy = vi.fn();
    const d = debounce(spy, 50);
    d(1);
    d(2);
    d(3);
    vi.advanceTimersByTime(50);
    expect(spy).toHaveBeenCalledWith(3);
  });

  it("cancel() aborts the pending call", () => {
    const spy = vi.fn();
    const d = debounce(spy, 50);
    d();
    d.cancel();
    vi.advanceTimersByTime(50);
    expect(spy).not.toHaveBeenCalled();
  });

  it("flush() invokes immediately with last args", () => {
    const spy = vi.fn();
    const d = debounce(spy, 50);
    d("hi");
    d.flush();
    expect(spy).toHaveBeenCalledWith("hi");
    vi.advanceTimersByTime(50);
    expect(spy).toHaveBeenCalledTimes(1);
  });
});
