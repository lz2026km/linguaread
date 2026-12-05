/**
 * LOCAL MOCK BACKEND (demo / offline preview only)
 * =================================================
 * This project ships without a real HTTP backend: every `/api/*` request is
 * answered by this module so the offline sync queue, push-subscription flow and
 * generic "save" calls genuinely resolve instead of failing with 404/network
 * errors.  It is **not** a real server integration and never talks to the
 * network.
 *
 * How it works
 * ------------
 * `installMockBackend()` patches `window.fetch` once.  Same-origin requests
 * whose path starts with `/api/` are short-circuited and answered with a
 * deterministic JSON body plus a small simulated latency (derived from the
 * request signature, so repeated identical calls behave identically).
 * Everything else is forwarded to the original `fetch`, so a real backend (or
 * a proxy configured later) keeps working.
 *
 * Wiring
 * ------
 * `src/main.tsx` installs the mock in dev **and** production previews.  Set
 * `VITE_DISABLE_MOCK_BACKEND=true` to opt out, or append `?__real_api=1` to a
 * request URL to bypass the mock for that call.
 */

import { APP_VERSION } from '../constants/version';

type MockJson = Record<string, unknown>;

interface MockRequest {
  url: string;
  pathname: string;
  method: string;
  body: string | null;
  headers: Record<string, string>;
}

interface MockOptions {
  /** Base simulated latency in ms. Default: 40. */
  latencyMs?: number;
  /** Extra max jitter added to the latency. Default: 90. */
  latencyJitterMs?: number;
  /** Force-disable without touching env vars. */
  disabled?: boolean;
}

interface MockBackendState {
  installed: boolean;
  originalFetch: typeof window.fetch | null;
  options: Required<Omit<MockOptions, 'disabled'>>;
}

const MOCK_MARKER = '__linguareadMockBackend__';

const state: MockBackendState = {
  installed: false,
  originalFetch: null,
  options: { latencyMs: 40, latencyJitterMs: 90 },
};

/** Stable 32-bit hash used for deterministic ids and latency. */
function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function deterministicId(signature: string): string {
  return `mock_${hashString(signature).toString(36)}`;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function latencyFor(signature: string): number {
  const { latencyMs, latencyJitterMs } = state.options;
  const jitter = latencyJitterMs > 0 ? hashString(signature) % (latencyJitterMs + 1) : 0;
  return latencyMs + jitter;
}

function isDisabledByEnv(): boolean {
  try {
    return String(import.meta.env.VITE_DISABLE_MOCK_BACKEND ?? '') === 'true';
  } catch {
    return false;
  }
}

function headersToRecord(headers: HeadersInit | undefined): Record<string, string> {
  const record: Record<string, string> = {};
  if (!headers) return record;
  try {
    new Headers(headers).forEach((value, key) => {
      record[key] = value;
    });
  } catch (error) {
   console.warn('[mockBackend.ts] Ignored error:', error);
 }
  return record;
}

async function toMockRequest(input: RequestInfo | URL, init?: RequestInit): Promise<MockRequest> {
  const fallbackOrigin =
    typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'http://localhost';

  if (typeof Request !== 'undefined' && input instanceof Request) {
    let body: string | null = null;
    try {
      body = await input.clone().text();
    } catch {
      body = null;
    }
    const url = new URL(input.url, fallbackOrigin);
    return {
      url: url.toString(),
      pathname: url.pathname,
      method: (init?.method || input.method || 'GET').toUpperCase(),
      body: body || null,
      headers: { ...headersToRecord(input.headers), ...headersToRecord(init?.headers) },
    };
  }

  const raw = typeof input === 'string' ? input : String(input);
  const url = new URL(raw, fallbackOrigin);
  let body: string | null = null;
  if (init?.body != null && typeof init.body === 'string') {
    body = init.body;
  }
  return {
    url: url.toString(),
    pathname: url.pathname,
    method: (init?.method || 'GET').toUpperCase(),
    body,
    headers: headersToRecord(init?.headers),
  };
}

function shouldMock(request: MockRequest): boolean {
  if (isDisabledByEnv()) return false;
  if (typeof window === 'undefined') return false;
  if (!request.pathname.startsWith('/api/')) return false;

  try {
    const origin = new URL(request.url).origin;
    if (origin !== window.location.origin) return false;
    const search = new URL(request.url).searchParams;
    if (search.get('__real_api') === '1') return false;
  } catch {
    return false;
  }
  return true;
}

function parseBody(body: string | null): unknown {
  if (!body) return null;
  try {
    return JSON.parse(body);
  } catch {
    return body;
  }
}

/** Deterministic payload for every supported `/api/*` shape. */
function buildMockResponse(request: MockRequest): { status: number; body: MockJson } {
  const signature = `${request.method} ${request.pathname} ${request.body ?? ''}`;
  const id = deterministicId(signature);
  const receivedAt = new Date(0).toISOString(); // Deterministic by design.

  if (request.pathname === '/api/version' || request.pathname.endsWith('/version')) {
    return {
      status: 200,
      body: {
        ok: true,
        version: APP_VERSION,
        appVersion: APP_VERSION,
        receivedAt,
      },
    };
  }

  if (request.pathname === '/api/sync' || request.pathname.endsWith('/sync')) {
    return {
      status: 200,
      body: {
        ok: true,
        synced: true,
        id,
        endpoint: request.pathname,
        method: request.method,
        receivedAt,
      },
    };
  }

  if (request.pathname.includes('/push/') || request.pathname.includes('subscription')) {
    return {
      status: 200,
      body: {
        ok: true,
        id,
        subscriptionId: id,
        endpoint: 'https://mock.push.local/v1/subscription',
        receivedAt,
      },
    };
  }

  if (request.method === 'GET') {
    return {
      status: 200,
      body: {
        ok: true,
        id,
        resource: request.pathname,
        items: [],
        total: 0,
        receivedAt,
      },
    };
  }

  if (request.method === 'DELETE') {
    return {
      status: 200,
      body: { ok: true, deleted: true, id, resource: request.pathname, receivedAt },
    };
  }

  return {
    status: 200,
    body: {
      ok: true,
      saved: true,
      id,
      resource: request.pathname,
      method: request.method,
      payload: parseBody(request.body),
      receivedAt,
    },
  };
}

async function mockFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const original = state.originalFetch;
  let request: MockRequest | null = null;

  try {
    request = await toMockRequest(input, init);
  } catch {
    request = null;
  }

  if (!request || !shouldMock(request)) {
    if (!original) throw new TypeError('Failed to fetch');
    return original(input, init);
  }

  const signature = `${request.method} ${request.pathname} ${request.body ?? ''}`;
  await delay(latencyFor(signature));

  const { status, body } = buildMockResponse(request);
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'X-Mock-Backend': 'local',
    },
  });
}

/**
 * Install the local mock backend.  Safe to call multiple times (idempotent) and
 * a no-op outside the browser.
 */
export function installMockBackend(options: MockOptions = {}): boolean {
  if (typeof window === 'undefined' || typeof window.fetch !== 'function') return false;
  if (options.disabled || isDisabledByEnv()) return false;

  if (options.latencyMs !== undefined) state.options.latencyMs = Math.max(0, options.latencyMs);
  if (options.latencyJitterMs !== undefined) {
    state.options.latencyJitterMs = Math.max(0, options.latencyJitterMs);
  }

  if (state.installed) return true;

  state.originalFetch = window.fetch.bind(window);
  window.fetch = mockFetch as typeof window.fetch;
  (window as unknown as Record<string, unknown>)[MOCK_MARKER] = true;
  state.installed = true;

  if (import.meta.env?.DEV) {
    console.info('[mockBackend] Local /api/* mock installed (demo mode).');
  }
  return true;
}

/** Restore the original `fetch` implementation. */
export function uninstallMockBackend(): void {
  if (!state.installed) return;
  if (state.originalFetch && typeof window !== 'undefined') {
    window.fetch = state.originalFetch;
  }
  delete (window as unknown as Record<string, unknown>)[MOCK_MARKER];
  state.installed = false;
  state.originalFetch = null;
}

export function isMockBackendInstalled(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean((window as unknown as Record<string, unknown>)[MOCK_MARKER]);
}

/** Exposed for tests: resolve a mock response without touching `fetch`. */
export function resolveMockResponse(method: string, path: string, body?: unknown): MockJson {
  const request: MockRequest = {
    url: `http://localhost${path}`,
    pathname: path,
    method: method.toUpperCase(),
    body: body === undefined ? null : JSON.stringify(body),
    headers: {},
  };
  return buildMockResponse(request).body;
}

export default { installMockBackend, uninstallMockBackend, isMockBackendInstalled, resolveMockResponse };
