interface SentryConfig {
  dsn: string;
  environment: string;
  release: string;
  tracesSampleRate?: number;
  debug?: boolean;
}

interface SentryError {
  message: string;
  stack?: string;
  type?: string;
  url?: string;
  lineno?: number;
  colno?: number;
}

interface SentryBreadCrumb {
  category: string;
  message: string;
  level: 'fatal' | 'error' | 'warning' | 'info' | 'debug';
  data?: Record<string, any>;
  timestamp: number;
}

let initialized = false;
let config: SentryConfig | null = null;
const breadcrumbs: SentryBreadCrumb[] = [];
const maxBreadcrumbs = 50;

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function sendErrorReport(error: SentryError, extra?: Record<string, any>): void {
  if (!config?.dsn) return;

  const payload = {
    event_id: generateUUID(),
    timestamp: new Date().toISOString(),
    level: 'error',
    platform: 'javascript',
    release: config.release,
    environment: config.environment,
    exception: {
      values: [
        {
          type: error.type || 'Error',
          value: error.message,
          stacktrace: error.stack
            ? { frames: parseStackFrames(error.stack) }
            : undefined,
        },
      ],
    },
    request: {
      url: error.url || window.location.href,
      headers: {
        'User-Agent': navigator.userAgent,
      },
    },
    tags: {
      lineno: error.lineno,
      colno: error.colno,
    },
    extra,
    breadcrumbs: [...breadcrumbs],
  };

  try {
    fetch(config.dsn, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // silent
  }
}

function parseStackFrames(stack: string): { filename: string; lineno: number; colno: number }[] {
  const frames: { filename: string; lineno: number; colno: number }[] = [];
  const lines = stack.split('\n');

  for (const line of lines) {
    const match = line.match(/at\s+(.+?)(?:\s+\((.+?):(\d+):(\d+)\)|:(\d+):(\d+))/);
    if (match) {
      frames.push({
        filename: match[2] || match[1],
        lineno: parseInt(match[3] || match[5], 10),
        colno: parseInt(match[4] || match[6], 10),
      });
    }
  }

  return frames;
}

export function initSentry(sentryConfig: SentryConfig): void {
  if (initialized || typeof window === 'undefined') return;

  config = sentryConfig;
  initialized = true;

  window.addEventListener('error', (event) => {
    sendErrorReport({
      message: event.message,
      stack: event.error?.stack,
      type: event.error?.name,
      url: event.filename || undefined,
      lineno: event.lineno,
      colno: event.colno,
    });
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    sendErrorReport({
      message: typeof reason === 'string' ? reason : reason?.message || 'Unhandled Promise Rejection',
      stack: reason?.stack,
      type: 'UnhandledPromiseRejection',
    });
  });

  if (sentryConfig.debug) {
    console.log('[Sentry] Initialized for environment:', sentryConfig.environment);
  }
}

export function captureException(error: Error, extra?: Record<string, any>): void {
  sendErrorReport(
    {
      message: error.message,
      stack: error.stack,
      type: error.name,
    },
    extra
  );
}

export function captureMessage(message: string, level: SentryBreadCrumb['level'] = 'info'): void {
  addBreadcrumb('console', message, level);
}

export function addBreadcrumb(
  category: string,
  message: string,
  level: SentryBreadCrumb['level'] = 'info',
  data?: Record<string, any>
): void {
  breadcrumbs.push({
    category,
    message,
    level,
    data,
    timestamp: Date.now(),
  });

  if (breadcrumbs.length > maxBreadcrumbs) {
    breadcrumbs.splice(0, breadcrumbs.length - maxBreadcrumbs);
  }
}

export function setUser(user: { id: string; email?: string; name?: string }): void {
  addBreadcrumb('user', `User identified: ${user.id}`, 'info');
}

export function setTag(key: string, value: string): void {
  addBreadcrumb('tag', `${key}: ${value}`, 'info', { key, value });
}

export function setContext(key: string, value: Record<string, any>): void {
  addBreadcrumb('context', key, 'info', value);
}

export function withErrorBoundary<T extends (...args: any[]) => any>(
  fn: T,
  onError?: (error: Error) => void
): T {
  return ((...args: any[]) => {
    try {
      return fn(...args);
    } catch (error) {
      captureException(error as Error);
      onError?.(error as Error);
    }
  }) as T;
}

export function flush(): Promise<void> {
  return Promise.resolve();
}

export default {
  initSentry,
  captureException,
  captureMessage,
  addBreadcrumb,
  setUser,
  setTag,
  setContext,
  withErrorBoundary,
  flush,
};
