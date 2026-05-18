import { describe, it, expect } from "vitest";
import { createShape, area } from "./factory.js";

describe("Factory (shapes)", () => {
  it("creates and measures a circle", () => {
    const c = createShape("circle", [10]);
    expect(c).toEqual({ kind: "circle", radius: 10 });
    expect(area(c)).toBeCloseTo(Math.PI * 100);
  });

  it("creates and measures a rectangle", () => {
    expect(area(createShape("rectangle", [3, 4]))).toBe(12);
  });

  it("creates and measures a triangle", () => {
    expect(area(createShape("triangle", [3, 4]))).toBe(6);
  });

  it("rejects missing dimensions", () => {
    expect(() => createShape("circle", [])).toThrow();
  });
});
