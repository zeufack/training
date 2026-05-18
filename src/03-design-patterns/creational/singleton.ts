/**
 * Singleton
 *
 * Ensures a class has only one instance and provides a global access point.
 * Modern TS idiom: a private constructor + a static accessor.
 *
 * Interview note: in real code, prefer a module-level constant. Singletons
 * complicate testing (shared mutable state across tests).
 */
export class Logger {
  private static instance: Logger | null = null;
  private readonly buffer: string[] = [];

  private constructor() {}

  static getInstance(): Logger {
    if (!Logger.instance) Logger.instance = new Logger();
    return Logger.instance;
  }

  log(message: string): void {
    this.buffer.push(`[${new Date().toISOString()}] ${message}`);
  }

  getEntries(): readonly string[] {
    return this.buffer;
  }

  /** Test-only helper — never expose in production code. */
  static _reset(): void {
    Logger.instance = null;
  }
}
