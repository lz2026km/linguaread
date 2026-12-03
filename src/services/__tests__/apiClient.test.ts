import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createClient, HttpError } from '../api/client';

function jsonResponse(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: status === 200 ? 'OK' : 'Error',
    json: async () => body,
    text: async () => JSON.stringify(body),
  } as unknown as Response;
}

describe('api client', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('performs a GET request and returns parsed data', async () => {
    const fetchMock = vi.fn(async () => jsonResponse({ value: 42 }));
    vi.stubGlobal('fetch', fetchMock);

    const client = createClient({ baseUrl: 'https://api.test', retries: 0, cache: false });
    const response = await client.get<{ value: number }>('/thing');

    expect(response.ok).toBe(true);
    expect(response.status).toBe(200);
    expect(response.data.value).toBe(42);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain('https://api.test/thing');
  });

  it('serialises query params into the URL', async () => {
    const fetchMock = vi.fn(async () => jsonResponse({}));
    vi.stubGlobal('fetch', fetchMock);

    const client = createClient({ baseUrl: 'https://api.test', retries: 0, cache: false });
    await client.get('/list', { params: { page: 2, tag: 'grammar' } });

    const url = String(fetchMock.mock.calls[0][0]);
    expect(url).toContain('page=2');
    expect(url).toContain('tag=grammar');
  });

  it('throws HttpError on non-2xx responses', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({ error: 'missing' }, 404)));

    const client = createClient({ baseUrl: 'https://api.test', retries: 0, cache: false });
    await expect(client.get('/missing')).rejects.toBeInstanceOf(HttpError);
  });

  it('caches repeated GET requests', async () => {
    const fetchMock = vi.fn(async () => jsonResponse({ cached: true }));
    vi.stubGlobal('fetch', fetchMock);

    const client = createClient({ baseUrl: 'https://api.test', retries: 0, cache: true });
    const first = await client.get('/same');
    const second = await client.get('/same');

    expect(first.data).toEqual(second.data);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('retries transient failures', async () => {
    const fetchMock = vi.fn()
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce(jsonResponse({ ok: true }));
    vi.stubGlobal('fetch', fetchMock);

    const client = createClient({ baseUrl: 'https://api.test', retries: 1, retryDelay: 0, cache: false });
    const response = await client.get<{ ok: boolean }>('/retry');

    expect(response.data.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
