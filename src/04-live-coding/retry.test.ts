import { describe, it, expect, vi } from "vitest";
import { retry } from "./retry.js";

describe("retry", () => {
  it("returns immediately on success", async () => {
    const fn = vi.fn(async () => "ok");
    await expect(retry(fn, { attempts: 3, baseDelayMs: 1, jitter: false })).resolves.toBe(
      "ok",
    );
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("retries until success", async () => {
    let calls = 0;
    const result = await retry(
      async () => {
        calls++;
        if (calls < 3) throw new Error("flaky");
        return "done";
      },
      { attempts: 5, baseDelayMs: 1, jitter: false },
    );
    expect(result).toBe("done");
    expect(calls).toBe(3);
  });

  it("throws after exhausting attempts", async () => {
    const error = new Error("permanent");
    await expect(
      retry(async () => {
        throw error;
      }, { attempts: 3, baseDelayMs: 1, jitter: false }),
    ).rejects.toBe(error);
  });

  it("stops early when shouldRetry returns false", async () => {
    const fn = vi.fn(async () => {
      throw new Error("nope");
    });
    await expect(
      retry(fn, {
        attempts: 5,
        baseDelayMs: 1,
        jitter: false,
        shouldRetry: () => false,
      }),
    ).rejects.toThrow("nope");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("aborts via AbortSignal", async () => {
    const controller = new AbortController();
    controller.abort(new Error("cancelled"));
    await expect(
      retry(async () => "never", { signal: controller.signal }),
    ).rejects.toThrow("cancelled");
  });
});
