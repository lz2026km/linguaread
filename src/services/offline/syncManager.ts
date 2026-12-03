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
  /** Epoch ms before which this item must not be retried (exponential backoff). */
  nextRetryAt?: number;
  /** Last failure message, kept for diagnostics/UI. */
  lastError?: string;
}

interface SyncStatus {
  isOnline: boolean;
  isSyncing: boolean;
  pendingItems: number;
  failedItems: number;
  lastSyncTime: string | null;
  error: string | null;
  /** Earliest scheduled retry, epoch ms (null when nothing is waiting). */
  nextRetryAt: number | null;
}

type SyncListener = (status: SyncStatus) => void;

const DEFAULT_CONFIG: Required<SyncConfig> = {
  storageKey: 'linguaread_sync_queue',
  retryInterval: 5000,
  maxRetries: 5,
  batchSize: 10,
};

/** Never wait longer than one minute between retries. */
const MAX_BACKOFF_MS = 60_000;
/** Coalesce bursts of `addToSyncQueue` calls into a single sync pass. */
const ADD_DEBOUNCE_MS = 400;

let config = DEFAULT_CONFIG;
let syncQueue: SyncItem[] = [];
let isSyncing = false;
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let debounceTimer: ReturnType<typeof setTimeout> | null = null;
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

function storageGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function loadQueue(): SyncItem[] {
  try {
    const raw = localStorage.getItem(config.storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // A crash mid-sync can leave items marked `syncing`; treat them as pending
    // again so they are not stranded forever.
    return parsed.map((item: Partial<SyncItem>) => ({
      ...item,
      retries: typeof item.retries === 'number' ? item.retries : 0,
      status: item.status === 'failed' ? 'failed' : 'pending',
    })) as SyncItem[];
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

function computeStatus(): SyncStatus {
  const pending = syncQueue.filter((item) => item.status === 'pending');
  const nextRetryAt = pending.reduce<number | null>((earliest, item) => {
    if (typeof item.nextRetryAt !== 'number') return earliest;
    return earliest === null ? item.nextRetryAt : Math.min(earliest, item.nextRetryAt);
  }, null);

  return {
    isOnline: typeof navigator === 'undefined' ? true : navigator.onLine,
    isSyncing,
    pendingItems: pending.length,
    failedItems: syncQueue.filter((item) => item.status === 'failed').length,
    lastSyncTime: storageGet(`${config.storageKey}_lastSync`),
    error: null,
    nextRetryAt,
  };
}

function notifyListeners(): void {
  const status = computeStatus();
  // Copy first so a listener unsubscribing during dispatch is safe.
  [...listeners].forEach((listener) => listener(status));
}

/** Exponential backoff: 5s, 10s, 20s, 40s, 60s (capped). */
export function getRetryDelay(retries: number): number {
  const exponent = Math.max(0, retries - 1);
  return Math.min(config.retryInterval * 2 ** exponent, MAX_BACKOFF_MS);
}

function scheduleRetry(delay: number): void {
  if (retryTimer) clearTimeout(retryTimer);
  retryTimer = setTimeout(() => {
    retryTimer = null;
    void processSyncQueue();
  }, Math.max(0, delay));
}

function scheduleDebouncedSync(): void {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    debounceTimer = null;
    void processSyncQueue();
  }, ADD_DEBOUNCE_MS);
}

async function processItem(item: SyncItem): Promise<{ ok: boolean; error?: string }> {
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
    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` };
    }
    return { ok: true };
  } catch (error) {
    if ((error as Error).name === 'AbortError') return { ok: false, error: 'aborted' };
    console.error(`[SyncManager] Failed to sync item ${item.id}:`, error);
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

async function processSyncQueue(): Promise<void> {
  if (isSyncing || !navigator.onLine) return;

  isSyncing = true;
  notifyListeners();

  const now = Date.now();
  const dueItems = syncQueue
    .filter((item) => item.status === 'pending' && (item.nextRetryAt ?? 0) <= now)
    .slice(0, config.batchSize);

  for (const item of dueItems) {
    if (!navigator.onLine) break;

    item.status = 'syncing';
    notifyListeners();

    const result = await processItem(item);

    if (result.ok) {
      syncQueue = syncQueue.filter((q) => q.id !== item.id);
    } else {
      item.retries += 1;
      item.lastError = result.error;
      if (item.retries >= config.maxRetries) {
        item.status = 'failed';
        delete item.nextRetryAt;
      } else {
        item.status = 'pending';
        item.nextRetryAt = Date.now() + getRetryDelay(item.retries);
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

  const pending = syncQueue.filter((item) => item.status === 'pending');
  if (pending.length > 0) {
    const nextAt = pending.reduce<number>((earliest, item) => {
      const due = item.nextRetryAt ?? Date.now();
      return Math.min(earliest, due);
    }, Number.POSITIVE_INFINITY);
    const delay = Number.isFinite(nextAt) ? Math.max(0, nextAt - Date.now()) : config.retryInterval;
    scheduleRetry(delay);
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

/**
 * Queue a mutation. Adds are debounced/batched: the actual sync pass runs once
 * shortly after the last add instead of immediately per item.
 */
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
    scheduleDebouncedSync();
  }

  return id;
}

export function retrySyncItem(id: string): void {
  const item = syncQueue.find((q) => q.id === id);
  if (item) {
    item.status = 'pending';
    item.retries = 0;
    delete item.nextRetryAt;
    delete item.lastError;
    saveQueue();
    notifyListeners();
    if (navigator.onLine && !isSyncing) {
      scheduleDebouncedSync();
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
  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
  if (debounceTimer) {
    clearTimeout(debounceTimer);
    debounceTimer = null;
  }
  return processSyncQueue();
}

export function onSyncStatusChange(listener: SyncListener): () => void {
  listeners.push(listener);
  notifyListeners();
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

/** Alias retained for callers that prefer an explicit "subscribe" verb. */
export function subscribeSyncStatus(listener: SyncListener): () => void {
  return onSyncStatusChange(listener);
}

export function getSyncQueue(): SyncItem[] {
  return [...syncQueue];
}

/**
 * UI-facing queue accessor. Returns defensive copies so callers cannot mutate
 * the internal queue (use `retryItem`/`removeItem` instead).
 */
export function getQueueItems(): SyncItem[] {
  return syncQueue.map((item) => ({ ...item }));
}

/** UI-facing retry action (alias of `retrySyncItem`). */
export function retryItem(id: string): void {
  retrySyncItem(id);
}

/** UI-facing remove action (alias of `removeSyncItem`). */
export function removeItem(id: string): void {
  removeSyncItem(id);
}

/**
 * Snapshot of the current status. Pass a listener to also subscribe (returns
 * the same snapshot); the returned unsubscribe function is available through
 * `subscribeSyncStatus`.
 */
export function getSyncStatus(listener?: SyncListener): SyncStatus {
  const status = computeStatus();
  if (listener) {
    listeners.push(listener);
    listener(status);
  }
  return status;
}

export function destroySyncManager(): void {
  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
  if (debounceTimer) {
    clearTimeout(debounceTimer);
    debounceTimer = null;
  }
  abortController?.abort();
  abortController = null;
  window.removeEventListener('online', handleOnline);
  window.removeEventListener('offline', handleOffline);
  listeners = [];
  isSyncing = false;
  initialized = false;
}

export type { SyncItem, SyncStatus, SyncConfig, SyncListener };

export default {
  initSyncManager,
  addToSyncQueue,
  retrySyncItem,
  removeSyncItem,
  clearSyncQueue,
  forceSyncNow,
  onSyncStatusChange,
  subscribeSyncStatus,
  getSyncQueue,
  getQueueItems,
  retryItem,
  removeItem,
  getSyncStatus,
  getRetryDelay,
  destroySyncManager,
};
