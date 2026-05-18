/**
 * Adapter
 *
 * Make an existing class/API work through a target interface it doesn't natively
 * implement. Classic use: integrating a third-party SDK behind your own port.
 *
 * Senior TS twists to be ready for:
 *  - Adapt object SHAPES, not just method names (data normalization).
 *  - Prefer composition over inheritance — wrap the adaptee, don't extend it.
 *  - Type the seam clearly: target interface vs. adaptee class.
 *
 * Drill task: a legacy logger emits raw multi-arg `write(level, code, message)`
 * calls. Adapt it to the modern `Logger` interface so application code can stay
 * unchanged when the underlying logger swaps.
 */

// ─── Target interface (what the app expects) ──────────────────────────────
export interface Logger {
  info(message: string): void;
  warn(message: string): void;
  error(message: string, error?: Error): void;
}

// ─── Adaptee (legacy, can't be modified) ──────────────────────────────────
export class LegacyLogger {
  public readonly entries: Array<{ level: number; code: string; message: string }> = [];

  /** level: 1=info, 2=warn, 3=error. */
  write(level: 1 | 2 | 3, code: string, message: string): void {
    this.entries.push({ level, code, message });
  }
}

// ─── The Adapter you must implement ───────────────────────────────────────
export class LegacyLoggerAdapter implements Logger {
  constructor(_legacy: LegacyLogger) {
    throw new Error("Not implemented");
  }

  info(_message: string): void {
    throw new Error("Not implemented");
  }

  warn(_message: string): void {
    throw new Error("Not implemented");
  }

  error(_message: string, _error?: Error): void {
    throw new Error("Not implemented");
  }
}
