interface SyncConfig {
  storageKey?: string;
  retryInterval?: number;
  maxRetries?: number;
  batchSize?: number;
}

interface SyncItem {
  id: string;
  action: 'create' | 'update' | 'delete';
  endpoint: string;
  data?: unknown;
  timestamp: number;
  retries: number;
  status: 'pending' | 'syncing' | 'failed';
}

interface SyncStatus {
  isOnline: boolean;
  isSyncing: boolean;
  pendingItems: number;
  failedItems: number;
  lastSyncTime: string | null;
  error: string | null;
}

type SyncListener = (status: SyncStatus) => void;

const DEFAULT_CONFIG: Required<SyncConfig> = {
  storageKey: 'linguaread_sync_queue',
  retryInterval: 5000,
  maxRetries: 3,
  batchSize: 10,
};

let config = DEFAULT_CONFIG;
let syncQueue: SyncItem[] = [];
let isSyncing = false;
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let listeners: SyncListener[] = [];
let abortController: AbortController | null = null;
let initialized = false;

// Named handlers are required so destroySyncManager can detach the exact
// same functions that initSyncManager registered.
function handleOnline(): void {
  notifyListeners();
  processSyncQueue();
}

function handleOffline(): void {
  notifyListeners();
}

function loadQueue(): SyncItem[] {
  try {
    const raw = localStorage.getItem(config.storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('[SyncManager] Could not load queue:', error);
    return [];
  }
}

function saveQueue(): void {
  try {
    localStorage.setItem(config.storageKey, JSON.stringify(syncQueue));
  } catch (error) {
    console.error('[SyncManager] Could not persist queue:', error);
    window.dispatchEvent(new CustomEvent('linguaread-service-error', { detail: { source: 'sync', message: '离线同步队列保存失败' } }));
  }
}

function notifyListeners(): void {
  const status: SyncStatus = {
    isOnline: navigator.onLine,
    isSyncing,
    pendingItems: syncQueue.filter((item) => item.status === 'pending').length,
    failedItems: syncQueue.filter((item) => item.status === 'failed').length,
    lastSyncTime: localStorage.getItem(`${config.storageKey}_lastSync`),
    error: null,
  };
  listeners.forEach((listener) => listener(status));
}

async function processItem(item: SyncItem): Promise<boolean> {
  try {
    abortController = new AbortController();
    const init: RequestInit = {
      method: item.action === 'delete' ? 'DELETE' : item.action === 'update' ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: abortController.signal,
    };

    if (item.data && item.action !== 'delete') {
      init.body = JSON.stringify(item.data);
    }

    const response = await fetch(item.endpoint, init);
    return response.ok;
  } catch (error) {
    if ((error as Error).name === 'AbortError') return false;
    console.error(`[SyncManager] Failed to sync item ${item.id}:`, error);
    return false;
  }
}

async function processSyncQueue(): Promise<void> {
  if (isSyncing || !navigator.onLine) return;

  isSyncing = true;
  notifyListeners();

  const pendingItems = syncQueue
    .filter((item) => item.status === 'pending')
    .slice(0, config.batchSize);

  for (const item of pendingItems) {
    if (!navigator.onLine) break;

    item.status = 'syncing';
    notifyListeners();

    const success = await processItem(item);

    if (success) {
      syncQueue = syncQueue.filter((q) => q.id !== item.id);
    } else {
      item.retries++;
      if (item.retries >= config.maxRetries) {
        item.status = 'failed';
      } else {
        item.status = 'pending';
      }
    }
  }

  isSyncing = false;
  saveQueue();
  try {
    localStorage.setItem(`${config.storageKey}_lastSync`, new Date().toISOString());
  } catch (error) {
    // Storage may be unavailable (private mode); sync itself still succeeded.
    console.error('[SyncManager] Could not record last sync time:', error);
  }
  notifyListeners();

  if (syncQueue.some((item) => item.status === 'pending')) {
    retryTimer = setTimeout(processSyncQueue, config.retryInterval);
  }
}

export function initSyncManager(userConfig?: Partial<SyncConfig>): void {
  if (userConfig) {
    config = { ...DEFAULT_CONFIG, ...userConfig };
  }

  // Re-initialisation must not accumulate duplicate window listeners.
  if (initialized) {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  }

  syncQueue = loadQueue();
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
  initialized = true;
  notifyListeners();
}

export function addToSyncQueue(
  action: 'create' | 'update' | 'delete',
  endpoint: string,
  data?: unknown
): string {
  const id = `sync_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const item: SyncItem = {
    id,
    action,
    endpoint,
    data,
    timestamp: Date.now(),
    retries: 0,
    status: 'pending',
  };

  syncQueue.push(item);
  saveQueue();
  notifyListeners();

  if (navigator.onLine && !isSyncing) {
    processSyncQueue();
  }

  return id;
}

export function retrySyncItem(id: string): void {
  const item = syncQueue.find((q) => q.id === id);
  if (item) {
    item.status = 'pending';
    item.retries = 0;
    saveQueue();
    notifyListeners();
    if (navigator.onLine && !isSyncing) {
      processSyncQueue();
    }
  }
}

export function removeSyncItem(id: string): void {
  syncQueue = syncQueue.filter((q) => q.id !== id);
  saveQueue();
  notifyListeners();
}

export function clearSyncQueue(): void {
  syncQueue = [];
  saveQueue();
  notifyListeners();
}

export function forceSyncNow(): Promise<void> {
  if (retryTimer) clearTimeout(retryTimer);
  return processSyncQueue();
}

export function onSyncStatusChange(listener: SyncListener): () => void {
  listeners.push(listener);
  notifyListeners();
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

export function getSyncQueue(): SyncItem[] {
  return [...syncQueue];
}

export function getSyncStatus(): SyncStatus {
  return {
    isOnline: navigator.onLine,
    isSyncing,
    pendingItems: syncQueue.filter((item) => item.status === 'pending').length,
    failedItems: syncQueue.filter((item) => item.status === 'failed').length,
    lastSyncTime: localStorage.getItem(`${config.storageKey}_lastSync`),
    error: null,
  };
}

export function destroySyncManager(): void {
  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
  abortController?.abort();
  abortController = null;
  window.removeEventListener('online', handleOnline);
  window.removeEventListener('offline', handleOffline);
  listeners = [];
  isSyncing = false;
  initialized = false;
}

export default {
  initSyncManager,
  addToSyncQueue,
  retrySyncItem,
  removeSyncItem,
  clearSyncQueue,
  forceSyncNow,
  onSyncStatusChange,
  getSyncQueue,
  getSyncStatus,
  destroySyncManager,
};
