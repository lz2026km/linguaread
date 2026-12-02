export interface RetryOptions {
  maxRetries: number;
  baseDelay: number;
  maxDelay: number;
  retryOn: number[];
  jitter: boolean;
  onRetry?: (attempt: number, error: Error, delay: number) => void;
}

const DEFAULT_RETRY_OPTIONS: RetryOptions = {
  maxRetries: 3,
  baseDelay: 1000,
  maxDelay: 30000,
  retryOn: [429, 500, 502, 503, 504],
  jitter: true,
};

function calculateDelay(attempt: number, options: RetryOptions): number {
  const exponentialDelay = options.baseDelay * Math.pow(2, attempt);
  const cappedDelay = Math.min(exponentialDelay, options.maxDelay);
  if (!options.jitter) return cappedDelay;
  const jitterRange = cappedDelay * 0.3;
  return cappedDelay + (Math.random() * jitterRange * 2 - jitterRange);
}

function shouldRetry(status: number, options: RetryOptions): boolean {
  return options.retryOn.includes(status);
}

export async function retryMiddleware<T>(
  fn: () => Promise<T>,
  options?: Partial<RetryOptions>
): Promise<T> {
  const opts = { ...DEFAULT_RETRY_OPTIONS, ...options };
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      if (attempt >= opts.maxRetries) break;

      const errorWithStatus = error as { status?: number; response?: { status?: number } } | null;
      const httpStatus = errorWithStatus?.status ?? errorWithStatus?.response?.status;
      if (httpStatus && !shouldRetry(httpStatus, opts)) break;

      const delay = calculateDelay(attempt, opts);
      opts.onRetry?.(attempt + 1, lastError, delay);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError ?? new Error('Retry failed');
}

export function createRetryMiddleware(options?: Partial<RetryOptions>) {
  const opts = { ...DEFAULT_RETRY_OPTIONS, ...options };

  return async function <T>(fn: () => Promise<T>): Promise<T> {
    return retryMiddleware(fn, opts);
  };
}

export { shouldRetry, calculateDelay };
