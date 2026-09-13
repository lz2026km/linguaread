/**
 * Fetch mocking utility for tests.
 * Provides simple API to mock global fetch with predefined responses.
 */

// ===== Types =====

interface MockResponseOptions {
  status?: number;
  statusText?: string;
  headers?: Record<string, string>;
}

interface MockRoute {
  pattern: string | RegExp;
  response: Response | ((url: string, init?: RequestInit) => Response | Promise<Response>);
  delay?: number;
}

// ===== State =====

let originalFetch: typeof globalThis.fetch | null = null;
let mockRoutes: MockRoute[] = [];
let defaultResponse: Response | null = null;

// ===== Mock Response Factory =====

export function createMockResponse(
  data: unknown,
  options: MockResponseOptions = {}
): Response {
  const {
    status = 200,
    statusText = 'OK',
    headers = { 'Content-Type': 'application/json' },
  } = options;

  const body = typeof data === 'string' ? data : JSON.stringify(data);
  const ok = status >= 200 && status < 300;

  return new Response(body, {
    status,
    statusText,
    headers: new Headers(headers),
  });
}

// ===== Mock Fetch =====

function createMockFetch() {
  return async function mockFetch(
    input: RequestInfo | URL,
    init?: RequestInit
  ): Promise<Response> {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;

    // Check for matching route
    for (const route of mockRoutes) {
      const matches =
        typeof route.pattern === 'string'
          ? url.includes(route.pattern)
          : route.pattern.test(url);

      if (matches) {
        const response =
          typeof route.response === 'function'
            ? await route.response(url, init)
            : route.response;

        if (route.delay && route.delay > 0) {
          await new Promise(resolve => setTimeout(resolve, route.delay));
        }

        return response.clone();
      }
    }

    // Return default response or throw
    if (defaultResponse) {
      return defaultResponse.clone();
    }

    throw new Error(`No mock response for: ${url}`);
  };
}

// ===== Public API =====

export function mockFetch(
  responses: MockRoute[] | Record<string, unknown>
): void {
  if (!originalFetch) {
    originalFetch = globalThis.fetch;
  }

  // Convert simple record to MockRoute[]
  if (!Array.isArray(responses)) {
    mockRoutes = Object.entries(responses).map(([pattern, data]) => ({
      pattern,
      response: createMockResponse(data),
    }));
  } else {
    mockRoutes = responses;
  }

  globalThis.fetch = createMockFetch() as typeof globalThis.fetch;
}

export function mockFetchWithDefault(
  defaultResp: unknown,
  routes: MockRoute[] = []
): void {
  if (!originalFetch) {
    originalFetch = globalThis.fetch;
  }

  defaultResponse = createMockResponse(defaultResp);
  mockRoutes = routes;

  globalThis.fetch = createMockFetch() as typeof globalThis.fetch;
}

export function restoreFetch(): void {
  if (originalFetch) {
    globalThis.fetch = originalFetch;
    originalFetch = null;
  }
  mockRoutes = [];
  defaultResponse = null;
}

export function addMockRoute(route: MockRoute): void {
  mockRoutes.push(route);
}

export function clearMockRoutes(): void {
  mockRoutes = [];
  defaultResponse = null;
}

export function getMockRouteCount(): number {
  return mockRoutes.length;
}

// ===== Convenience Helpers =====

export function mockFetchSuccess(data: unknown): void {
  mockFetch([{ pattern: '*', response: createMockResponse(data) }]);
}

export function mockFetchError(
  message: string = 'Network error',
  status: number = 500
): void {
  mockFetch([
    {
      pattern: '*',
      response: createMockResponse({ error: message }, { status }),
    },
  ]);
}

export function mockFetchTimeout(delayMs: number = 10000): void {
  mockFetch([
    {
      pattern: '*',
      response: () => new Promise<Response>(() => {}), // Never resolves
      delay: delayMs,
    },
  ]);
}

export function mockFetchSequence(
  responses: Array<{ url: string; data: unknown; status?: number }>
): void {
  let callIndex = 0;

  mockFetch(
    responses.map((r, i) => ({
      pattern: r.url,
      response: () => {
        if (i === callIndex) {
          callIndex++;
          return createMockResponse(r.data, { status: r.status });
        }
        return createMockResponse({ error: 'Unexpected call' }, { status: 404 });
      },
    }))
  );
}

export default {
  mockFetch,
  mockFetchWithDefault,
  restoreFetch,
  createMockResponse,
  addMockRoute,
  clearMockRoutes,
  mockFetchSuccess,
  mockFetchError,
  mockFetchTimeout,
  mockFetchSequence,
};
