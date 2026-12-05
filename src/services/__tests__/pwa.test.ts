import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { addToSyncQueue, getQueueItems, destroySyncManager } from '../offline/syncManager';
import {
  isOnline,
  addToSyncQueue as pwaQueue,
  onOnline,
  onOffline,
  registerSW,
  destroySW,
  checkForUpdates,
  checkForUpdatesBoolean,
  applyUpdate,
} from '../pwa';
import { APP_VERSION } from '../../constants/version';

function createMockWorker(state = 'installed'): ServiceWorker {
  return {
    state,
    postMessage: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  } as unknown as ServiceWorker;
}

function createMockRegistration(overrides: Partial<ServiceWorkerRegistration> = {}): ServiceWorkerRegistration {
  return {
    waiting: null,
    installing: null,
    active: { postMessage: vi.fn(), state: 'activated' },
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    update: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  } as unknown as ServiceWorkerRegistration;
}

function setServiceWorker(value: unknown): void {
  Object.defineProperty(navigator, 'serviceWorker', {
    configurable: true,
    value,
  });
}

describe('pwa service', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
  });

  afterEach(() => {
    destroySyncManager();
    destroySW();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it('reports the current network state', () => {
    expect(isOnline()).toBe(true);
  });

  it('delegates offline mutations to the single sync queue', async () => {
    await pwaQueue({ url: '/api/sync', method: 'POST', body: '{"word":"hello"}' });
    const items = getQueueItems();
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      action: 'create',
      endpoint: '/api/sync',
      data: { word: 'hello' },
    });
  });

  it('subscribes and unsubscribes online/offline listeners', () => {
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');

    const cleanupOnline = onOnline(() => {});
    const cleanupOffline = onOffline(() => {});
    expect(add).toHaveBeenCalledWith('online', expect.any(Function));
    expect(add).toHaveBeenCalledWith('offline', expect.any(Function));

    cleanupOnline();
    cleanupOffline();
    expect(remove).toHaveBeenCalledWith('online', expect.any(Function));
    expect(remove).toHaveBeenCalledWith('offline', expect.any(Function));
  });

  it('keeps queue ids stable and removable', () => {
    const id = addToSyncQueue('create', '/api/x', { a: 1 });
    expect(getQueueItems().some(item => item.id === id)).toBe(true);
  });
});

describe('pwa update checks', () => {
  let registration: ServiceWorkerRegistration;

  beforeEach(() => {
    registration = createMockRegistration();
    setServiceWorker({
      register: vi.fn().mockResolvedValue(registration),
      getRegistration: vi.fn().mockResolvedValue(registration),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      controller: { state: 'activated' },
    });
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ version: APP_VERSION }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      )
    );
  });

  afterEach(() => {
    destroySW();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('reports available synchronously when a waiting worker exists', async () => {
    (registration as unknown as { waiting: ServiceWorker }).waiting = createMockWorker('installed');
    await registerSW();

    const result = await checkForUpdates();
    expect(result.state).toBe('available');
    expect(result.reason).toBe('waiting');
    expect(await checkForUpdatesBoolean()).toBe(true);
  });

  it('reports up-to-date when the remote manifest matches', async () => {
    await registerSW();

    const result = await checkForUpdates();
    expect(result.state).toBe('up-to-date');
    expect(result.localVersion).toBe(APP_VERSION);
    expect(result.remoteVersion).toBe(APP_VERSION);
    expect(await checkForUpdatesBoolean()).toBe(false);
  });

  it('forces available when the remote manifest differs', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(
      new Response(JSON.stringify({ version: '99.0.0' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );
    await registerSW();

    const result = await checkForUpdates();
    expect(result.state).toBe('available');
    expect(result.remoteVersion).toBe('99.0.0');
  });

  it('stays resilient when the remote manifest cannot be fetched', async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error('offline'));
    await registerSW();

    const result = await checkForUpdates();
    expect(result.state).toBe('up-to-date');
    expect(result.remoteVersion).toBeNull();
  });

  it('reports unavailable when no service worker is registered', async () => {
    destroySW();
    setServiceWorker(undefined);

    const result = await checkForUpdates();
    expect(result.state).toBe('unavailable');
  });

  it('returns false from applyUpdate when there is no waiting worker', async () => {
    await registerSW();
    expect(applyUpdate()).toBe(false);
  });

  it('posts skipWaiting and returns true when a waiting worker exists', async () => {
    const waiting = createMockWorker('installed');
    (registration as unknown as { waiting: ServiceWorker }).waiting = waiting;
    await registerSW();

    expect(applyUpdate()).toBe(true);
    expect(waiting.postMessage).toHaveBeenCalledWith('skipWaiting');
  });
});
