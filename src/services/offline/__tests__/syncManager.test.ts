import {
  initSyncManager,
  destroySyncManager,
  addToSyncQueue,
  clearSyncQueue,
  onSyncStatusChange,
  getSyncStatus,
  forceSyncNow,
} from '../syncManager';

describe('syncManager', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true })));
  });

  afterEach(() => {
    destroySyncManager();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('registers named listeners and removes them on destroy', () => {
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');

    initSyncManager({ retryInterval: 1000 });
    expect(add).toHaveBeenCalledWith('online', expect.any(Function));
    expect(add).toHaveBeenCalledWith('offline', expect.any(Function));

    const onlineHandler = add.mock.calls.find(([type]) => type === 'online')?.[1];
    destroySyncManager();
    expect(remove).toHaveBeenCalledWith('online', onlineHandler);
    expect(remove).toHaveBeenCalledWith('offline', expect.any(Function));
  });

  it('does not accumulate listeners on repeated init', () => {
    const add = vi.spyOn(window, 'addEventListener');
    initSyncManager();
    initSyncManager();
    expect(add.mock.calls.filter(([type]) => type === 'online')).toHaveLength(2); // one per init, previous removed
    const remove = vi.spyOn(window, 'removeEventListener');
    destroySyncManager();
    expect(remove.mock.calls.filter(([type]) => type === 'online')).toHaveLength(1);
  });

  it('queues and replays mutations with the original HTTP method', async () => {
    initSyncManager({ retryInterval: 1000 });
    clearSyncQueue();
    addToSyncQueue('update', '/api/articles/1', { title: 'new' });
    await forceSyncNow();

    expect(fetch).toHaveBeenCalledWith(
      '/api/articles/1',
      expect.objectContaining({ method: 'PUT', body: JSON.stringify({ title: 'new' }) })
    );
    expect(getSyncStatus().pendingItems).toBe(0);
  });

  it('notifies and unsubscribes status listeners', () => {
    initSyncManager();
    const listener = vi.fn();
    const unsubscribe = onSyncStatusChange(listener);
    expect(listener).toHaveBeenCalled();
    const calls = listener.mock.calls.length;
    unsubscribe();
    clearSyncQueue();
    expect(listener).toHaveBeenCalledTimes(calls);
  });
});
