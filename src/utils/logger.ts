/**
 * Tiny logging facade.
 *
 * Debug/warn noise is suppressed in production builds; errors are always
 * reported because they signal real failures.
 */
const isDev = import.meta.env?.DEV !== false;

type LogArgs = unknown[];

export const logger = {
  debug(...args: LogArgs): void {
    if (isDev) console.debug(...args);
  },
  info(...args: LogArgs): void {
    if (isDev) console.info(...args);
  },
  warn(...args: LogArgs): void {
    if (isDev) console.warn(...args);
  },
  error(...args: LogArgs): void {
    console.error(...args);
  },
};

export default logger;
