import { describe, it, expect, vi } from "vitest";
import {
  AudioMixer,
  BitrateReader,
  CodecFactory,
  FileLoader,
  VideoConverter,
} from "./facade.js";

describe("Facade (VideoConverter)", () => {
  it("orchestrates subsystems and returns a ConvertedFile", () => {
    const converter = new VideoConverter(
      new FileLoader(),
      new CodecFactory(),
      new BitrateReader(),
      new AudioMixer(),
    );

    const result = converter.convert("movie.mp4", "webm");
    expect(result).toEqual({
      sourceName: "movie.mp4",
      targetFormat: "webm",
      bitrate: 1000,
      size: 800_000,
    });
  });

  it("calls each subsystem exactly once in the right order", () => {
    const loader = new FileLoader();
    const codecs = new CodecFactory();
    const bitrate = new BitrateReader();
    const mixer = new AudioMixer();

    const order: string[] = [];
    vi.spyOn(loader, "load").mockImplementation((name) => {
      order.push("load");
      return { name, bytes: 500, format: "mp4" };
    });
    vi.spyOn(codecs, "detect").mockImplementation(() => {
      order.push("detect");
      return "src";
    });
    vi.spyOn(codecs, "forFormat").mockImplementation(() => {
      order.push("forFormat");
      return "tgt";
    });
    vi.spyOn(bitrate, "read").mockImplementation(() => {
      order.push("bitrate");
      return 64;
    });
    vi.spyOn(mixer, "mix").mockImplementation(() => {
      order.push("mix");
      return 400;
    });

    const converter = new VideoConverter(loader, codecs, bitrate, mixer);
    const result = converter.convert("a.mp4", "webm");

    expect(order).toEqual(["load", "detect", "forFormat", "bitrate", "mix"]);
    expect(result.size).toBe(400);
    expect(result.bitrate).toBe(64);
  });
});
