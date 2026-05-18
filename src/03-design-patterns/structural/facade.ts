/**
 * Facade
 *
 * Provide a unified, simplified interface over a set of cooperating subsystems.
 * The facade does NOT add behavior — it just orchestrates. Clients depend only
 * on the facade.
 *
 * Senior TS twists to be ready for:
 *  - The facade should narrow the API surface, not be a passthrough.
 *  - Don't leak subsystem types in the facade's public signature.
 *  - Pair with Dependency Injection to keep the facade testable.
 *
 * Drill task: implement `VideoConverter.convert(file, format)` that
 *   1) loads the file via FileLoader,
 *   2) reads the source codec via CodecFactory.detect,
 *   3) reads the target codec via CodecFactory.forFormat,
 *   4) converts via AudioMixer.mix + BitrateReader.read,
 *   5) returns a ConvertedFile with all stages reflected.
 */

export interface SourceFile {
  name: string;
  bytes: number;
  format: string;
}

export interface ConvertedFile {
  sourceName: string;
  targetFormat: string;
  bitrate: number;
  size: number;
}

export class FileLoader {
  load(name: string): SourceFile {
    return { name, bytes: 1_000_000, format: name.split(".").pop() ?? "mp4" };
  }
}

export class CodecFactory {
  detect(file: SourceFile): string {
    return `${file.format}-codec`;
  }
  forFormat(format: string): string {
    return `${format}-codec`;
  }
}

export class BitrateReader {
  read(file: SourceFile): number {
    return file.bytes / 1000;
  }
}

export class AudioMixer {
  mix(file: SourceFile, _sourceCodec: string, _targetCodec: string): number {
    return file.bytes * 0.8;
  }
}

export class VideoConverter {
  constructor(
    _loader: FileLoader,
    _codecs: CodecFactory,
    _bitrate: BitrateReader,
    _mixer: AudioMixer,
  ) {
    throw new Error("Not implemented");
  }

  convert(_fileName: string, _targetFormat: string): ConvertedFile {
    throw new Error("Not implemented");
  }
}
