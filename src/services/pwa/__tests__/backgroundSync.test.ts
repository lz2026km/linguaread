import { waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  addToSyncQueue,
  destroySyncManager,
  getQueueItems,
  initSyncManager,
} from '../../offline/syncManager';
import {
  BACKGROUND_SYNC_TAG,
  initBackgroundSyncBridge,
  queueBackgroundAction,
  registerBackgroundSync,
} from '../backgroundSync';

type Descriptor = PropertyDescriptor | undefined;
const originalCaches: Descriptor = Object.getOwnPropertyDescriptor(globalThis, 'caches');
const originalSW: Descriptor = Object.getOwnPropertyDescriptor(navigator, 'serviceWorker');
const originalOnLine: Descriptor = Object.getOwnPropertyDescriptor(navigator, 'onLine');
const TEST_STORAGE_KEY = 'pwa-bg-sync-test';

function restore(target: object, key: string, descriptor: Descriptor): void {
  if (descriptor) Object.defineProperty(target, key, descriptor);
  else Reflect.deleteProperty(target, key);
}

function mockRegistration(supported: boolean) {
  const register = vi.fn().mockResolvedValue(undefined);
  const put = vi.fn().mockImplementation(async () => undefined);
  Object.defineProperty(globalThis, 'caches', {
    configurable: true,
    value: { open: vi.fn().mockResolvedValue({ put, match: vi.fn(), keys: vi.fn().mockResolvedValue([]) }) },
  });
  Object.defineProperty(navigator, 'serviceWorker', {
    configurable: true,
    value: { ready: Promise.resolve(supported ? { sync: { register } } : {}) },
  });
  return { register, put };
}

describe('background sync for notes / bookmarks', () => {
  beforeEach(() => {
    window.localStorage.clear();
    mockRegistration(true);
  });

  afterEach(() => {
    restore(globalThis, 'caches', originalCaches);
    restore(navigator, 'serviceWorker', originalSW);
    restore(navigator, 'onLine', originalOnLine);
    destroySyncManager();
    window.localStorage.clear();
  });

  it('queues a note mutation where the SW can replay it, and registers sync', async () => {
    const { register, put } = mockRegistration(true);
    expect(await queueBackgroundAction({ action: 'note', data: { title: '离线笔记' } })).toBe(true);

    expect(put).toHaveBeenCalledTimes(1);
    const [request, response] = put.mock.calls[0] as [Request, Response];
    expect(request.url).toContain('/sync-');
    const metadata = await response.json();
    expect(metadata).toMatchObject({
      url: '/api/notes',
      method: 'POST',
      body: JSON.stringify({ title: '离线笔记' }),
      kind: 'note',
    });
    expect(register).toHaveBeenCalledWith(BACKGROUND_SYNC_TAG);
  });

  it('uses a bookmark endpoint and PUT verb for bookmarks', async () => {
    const { put } = mockRegistration(true);
    await queueBackgroundAction({ action: 'bookmark', data: { articleId: 7 } });
    const [, response] = put.mock.calls[0] as [Request, Response];
    expect(await response.json()).toMatchObject({ url: '/api/bookmarks', method: 'PUT' });
  });

  it('does nothing when Background Sync is unsupported (page queue stays authoritative)', async () => {
    const { put } = mockRegistration(false);
    expect(await queueBackgroundAction({ action: 'note', data: { a: 1 } })).toBe(false);
    expect(await registerBackgroundSync()).toBe(false);
    expect(put).not.toHaveBeenCalled();
  });

  it('mirrors offline note mutations from the page queue and avoids double submission', async () => {
    Object.defineProperty(navigator, 'onLine', { configurable: true, value: false });
    const { put } = mockRegistration(true);
    initSyncManager({ storageKey: TEST_STORAGE_KEY });
    const id = addToSyncQueue('create', '/api/notes', { text: '离线也能记' });
    expect(getQueueItems()).toHaveLength(1);

    const stop = initBackgroundSyncBridge();
    await waitFor(() => expect(getQueueItems().find((item) => item.id === id)).toBeUndefined());

    expect(put).toHaveBeenCalledTimes(1);
    const [, response] = put.mock.calls[0] as [Request, Response];
    expect(await response.json()).toMatchObject({ url: '/api/notes', kind: 'note' });
    stop();
  });
});
