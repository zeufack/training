import { describe, it, expect, vi } from "vitest";
import { Subject } from "./observer.js";

describe("Observer (Subject)", () => {
  it("notifies subscribers", () => {
    const subject = new Subject<number>();
    const a = vi.fn();
    const b = vi.fn();
    subject.subscribe(a);
    subject.subscribe(b);
    subject.notify(42);
    expect(a).toHaveBeenCalledWith(42);
    expect(b).toHaveBeenCalledWith(42);
  });

  it("supports unsubscribe via returned function", () => {
    const subject = new Subject<string>();
    const handler = vi.fn();
    const off = subject.subscribe(handler);
    subject.notify("first");
    off();
    subject.notify("second");
    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledWith("first");
  });

  it("dedupes identical listener references", () => {
    const subject = new Subject<void>();
    const handler = vi.fn();
    subject.subscribe(handler);
    subject.subscribe(handler);
    expect(subject.size).toBe(1);
  });
});
