import { describe, it, expect } from "vitest";
import { HttpRequestBuilder } from "./builder.js";

describe("Builder (HttpRequestBuilder)", () => {
  it("builds a minimal request", () => {
    const req = new HttpRequestBuilder()
      .setMethod("GET")
      .setUrl("/api/users")
      .build();

    expect(req).toEqual({
      method: "GET",
      url: "/api/users",
      headers: {},
      body: null,
      timeoutMs: 30_000,
    });
  });

  it("supports a fluent chain with all fields", () => {
    const req = new HttpRequestBuilder()
      .setMethod("POST")
      .setUrl("/api/users")
      .addHeader("Content-Type", "application/json")
      .addHeader("Authorization", "Bearer xxx")
      .setBody({ name: "ada" })
      .setTimeout(5_000)
      .build();

    expect(req.method).toBe("POST");
    expect(req.headers).toEqual({
      "Content-Type": "application/json",
      Authorization: "Bearer xxx",
    });
    expect(req.body).toEqual({ name: "ada" });
    expect(req.timeoutMs).toBe(5_000);
  });

  it("throws when method is missing", () => {
    expect(() => new HttpRequestBuilder().setUrl("/a").build()).toThrow();
  });

  it("throws when url is missing", () => {
    expect(() => new HttpRequestBuilder().setMethod("GET").build()).toThrow();
  });

  it("returns this from every setter for chaining", () => {
    const b = new HttpRequestBuilder();
    expect(b.setMethod("GET")).toBe(b);
    expect(b.setUrl("/a")).toBe(b);
    expect(b.addHeader("k", "v")).toBe(b);
    expect(b.setBody(null)).toBe(b);
    expect(b.setTimeout(1)).toBe(b);
  });

  it("freezes headers in the built result", () => {
    const req = new HttpRequestBuilder()
      .setMethod("GET")
      .setUrl("/a")
      .addHeader("X", "1")
      .build();
    expect(() => {
      (req.headers as Record<string, string>)["X"] = "2";
    }).toThrow();
  });
});
