import { describe, it, expect } from "vitest";
import { dailyTemperatures } from "./daily-temperatures.js";

describe("dailyTemperatures", () => {
  it("solves the canonical case", () => {
    expect(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])).toEqual([
      1, 1, 4, 2, 1, 1, 0, 0,
    ]);
  });

  it("returns all-1s when each day is hotter than the previous", () => {
    expect(dailyTemperatures([30, 40, 50, 60])).toEqual([1, 1, 1, 0]);
  });

  it("returns all-0s when temperatures are strictly decreasing", () => {
    expect(dailyTemperatures([60, 50, 40, 30])).toEqual([0, 0, 0, 0]);
  });

  it("treats equal temperatures as NOT warmer", () => {
    expect(dailyTemperatures([30, 30, 30])).toEqual([0, 0, 0]);
  });

  it("handles a single element", () => {
    expect(dailyTemperatures([42])).toEqual([0]);
  });

  it("handles empty input", () => {
    expect(dailyTemperatures([])).toEqual([]);
  });
});
