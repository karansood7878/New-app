export const logger = {
  info: (message: string, context?: unknown): void => {
    console.log(`[INFO] ${message}`, context ?? '');
  },
  error: (message: string, context?: unknown): void => {
    console.error(`[ERROR] ${message}`, context ?? '');
  }
};
