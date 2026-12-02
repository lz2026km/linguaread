import { LRUCache } from './middleware/cache';

export interface ApiClientOptions {
  baseUrl?: string;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  cache?: boolean;
  cacheTTL?: number;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  ok: boolean;
}

export interface RequestConfig extends Omit<RequestInit, 'cache'> {
  method?: string;
  params?: Record<string, string | number | boolean | undefined>;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  cache?: boolean;
  cacheTTL?: number;
}

export class NetworkError extends Error {
  constructor(message: string, public cause?: Error) {
    super(message);
    this.name = 'NetworkError';
  }
}

export class HttpError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string,
    public body?: unknown
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export class TimeoutError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TimeoutError';
  }
}

type Interceptor = (config: RequestConfig) => RequestConfig | Promise<RequestConfig>;

interface Interceptors {
  request: Interceptor[];
  response: ResponseInterceptor[];
}

type ResponseInterceptor = {
  onFulfilled?: (response: Response) => Response | Promise<Response>;
  onRejected?: (error: unknown) => unknown;
};

function buildUrl(baseUrl: string, path: string, params?: Record<string, string | number | boolean | undefined>): string {
  // `new URL(path, undefined)` throws. When no base is configured, resolve
  // relative paths against the current origin (SSR: use a neutral fallback).
  const fallbackBase = typeof window !== 'undefined' && window.location?.origin
    ? window.location.origin
    : 'http://localhost';
  const url = new URL(path, baseUrl || fallbackBase);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
}

function generateCacheKey(url: string, params?: Record<string, string | number | boolean | undefined>): string {
  if (!params || Object.keys(params).length === 0) return url;
  const sorted = Object.entries(params)
    .filter(([, v]) => v !== undefined)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join('&');
  return `${url}?${sorted}`;
}

async function fetchWithRetry(
  url: string,
  options: RequestInit,
  retries: number,
  retryDelay: number,
  onRetry?: (attempt: number, delay: number) => void
): Promise<Response> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok && attempt < retries && response.status >= 500) {
        const delay = retryDelay * Math.pow(2, attempt);
        onRetry?.(attempt + 1, delay);
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
      return response;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < retries) {
        const delay = retryDelay * Math.pow(2, attempt);
        onRetry?.(attempt + 1, delay);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }

  throw lastError ?? new Error('Request failed');
}

export function createClient(options: ApiClientOptions = {}) {
  const {
    baseUrl = '',
    timeout = 30000,
    retries = 3,
    retryDelay = 1000,
    cache: cacheEnabled = true,
    cacheTTL = 5 * 60 * 1000,
  } = options;

  const cache = new LRUCache({ maxSize: 100, defaultTTL: cacheTTL });
  const interceptors: Interceptors = {
    request: [],
    response: [],
  };

  async function request<T>(method: string, path: string, config: RequestConfig = {}): Promise<ApiResponse<T>> {
    let reqConfig: RequestConfig = {
      ...config,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...config.headers,
      },
    };

    for (const interceptor of interceptors.request) {
      reqConfig = await interceptor(reqConfig);
    }

    const url = buildUrl(baseUrl, path, reqConfig.params);

    const useCache = reqConfig.cache ?? cacheEnabled;
    if (useCache && method === 'GET') {
      const cacheKey = generateCacheKey(url, reqConfig.params);
      const cached = cache.get(cacheKey) as T | null;
      if (cached) {
        return { data: cached, status: 200, ok: true };
      }
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), reqConfig.timeout ?? timeout);

    try {
      const fetchOptions: RequestInit = {
        method: reqConfig.method,
        headers: reqConfig.headers as Record<string, string>,
        body: reqConfig.body as BodyInit | undefined,
        signal: controller.signal,
      };

      let response = await fetchWithRetry(
        url,
        fetchOptions,
        reqConfig.retries ?? retries,
        reqConfig.retryDelay ?? retryDelay
      );

      for (const interceptor of interceptors.response) {
        if (interceptor.onFulfilled) {
          response = await interceptor.onFulfilled(response);
        }
      }

      if (!response.ok) {
        let body: unknown;
        try {
          body = await response.json();
        } catch {
          body = await response.text().catch(() => null);
        }
        throw new HttpError(
          `HTTP ${response.status}: ${response.statusText}`,
          response.status,
          response.statusText,
          body
        );
      }

      const data = await response.json() as T;

      if (useCache && method === 'GET') {
        const cacheKey = generateCacheKey(url, reqConfig.params);
        cache.set(cacheKey, data);
      }

      return { data, status: response.status, ok: true };
    } catch (error) {
      if (error instanceof HttpError) throw error;
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new TimeoutError(`Request timed out after ${reqConfig.timeout ?? timeout}ms`);
      }
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        throw new NetworkError('Network request failed', error);
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return {
    get<T>(path: string, config?: RequestConfig): Promise<ApiResponse<T>> {
      return request<T>('GET', path, config);
    },

    post<T>(path: string, body?: unknown, config?: RequestConfig): Promise<ApiResponse<T>> {
      return request<T>('POST', path, { ...config, body: JSON.stringify(body) } as RequestConfig);
    },

    put<T>(path: string, body?: unknown, config?: RequestConfig): Promise<ApiResponse<T>> {
      return request<T>('PUT', path, { ...config, body: JSON.stringify(body) } as RequestConfig);
    },

    delete<T>(path: string, config?: RequestConfig): Promise<ApiResponse<T>> {
      return request<T>('DELETE', path, config);
    },

    interceptors,
    cache,
  };
}

export type ApiClient = ReturnType<typeof createClient>;
