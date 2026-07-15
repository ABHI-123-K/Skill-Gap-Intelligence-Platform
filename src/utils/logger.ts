export class Logger {
  static info(message: string, meta?: Record<string, unknown>): void {
    console.info(`[INFO] ${message}`, meta ? JSON.stringify(meta) : '');
  }

  static error(message: string, error?: unknown): void {
    const details = error instanceof Error ? error.stack || error.message : error;
    console.error(`[ERROR] ${message}`, details);
  }
}
