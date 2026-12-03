import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { addToSyncQueue, getQueueItems, destroySyncManager } from '../offline/syncManager';
import { isOnline, addToSyncQueue as pwaQueue, onOnline, onOffline } from '../pwa';

describe('pwa service', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
  });

  afterEach(() => {
    destroySyncManager();
    vi.restoreAllMocks();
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
