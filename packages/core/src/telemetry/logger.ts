export interface Logger {
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, error?: Error | unknown, context?: Record<string, unknown>): void;
  debug(message: string, context?: Record<string, unknown>): void;
}

class ConsoleLogger implements Logger {
  info(message: string, context?: Record<string, unknown>): void {
    // eslint-disable-next-line no-console
    console.info(`[INFO] ${message}`, context ?? "");
  }

  warn(message: string, context?: Record<string, unknown>): void {
    console.warn(`[WARN] ${message}`, context ?? "");
  }

  error(message: string, error?: Error | unknown, context?: Record<string, unknown>): void {
    console.error(`[ERROR] ${message}`, error ?? "", context ?? "");
  }

  debug(message: string, context?: Record<string, unknown>): void {
    // eslint-disable-next-line no-console
    console.debug(`[DEBUG] ${message}`, context ?? "");
  }
}

export const logger: Logger = new ConsoleLogger();
