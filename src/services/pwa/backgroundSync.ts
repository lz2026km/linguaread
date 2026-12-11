import { getQueueItems, onSyncStatusChange, removeSyncItem, type SyncItem } from '../offline/syncManager';

/** Must match `SYNC_QUEUE` in public/sw.js. */
export const BACKGROUND_SYNC_TAG = 'lingua-sync-queue';
const SYNC_QUEUE_CACHE = 'lingua-sync-queue';

export type BackgroundActionKind = 'note' | 'bookmark';

export interface BackgroundAction {
  action: BackgroundActionKind;
  /** Defaults to /api/notes or /api/bookmarks. */
  endpoint?: string;
  method?: 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  data?: unknown;
}

type SyncCapableRegistration = ServiceWorkerRegistration & {
  sync?: { register: (tag: string) => Promise<void> };
};
type SyncEnabledRegistration = ServiceWorkerRegistration & {
  sync: { register: (tag: string) => Promise<void> };
};

async function getSyncRegistration(): Promise<SyncCapableRegistration | null> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || !navigator.serviceWorker) {
    return null;
  }
  try {
    return (await navigator.serviceWorker.ready) as SyncCapableRegistration | null;
  } catch {
    return null;
  }
}

function supportsBackgroundSync(registration: SyncCapableRegistration | null): registration is SyncEnabledRegistration {
  return Boolean(registration && registration.sync && typeof registration.sync.register === 'function');
}

/** Ask the browser to replay the queued mutations when connectivity returns. */
export async function registerBackgroundSync(): Promise<boolean> {
  const registration = await getSyncRegistration();
  if (!supportsBackgroundSync(registration)) return false;
  try {
    await registration.sync.register(BACKGROUND_SYNC_TAG);
    return true;
  } catch {
    return false;
  }
}

/**
 * Persist one note/bookmark mutation where the service worker's `sync` handler
 * can replay it, then register the sync tag. Returns false (without touching
 * any queue) when Background Sync is unsupported so callers can fall back to
 * the normal online flush in `services/offline/syncManager`.
 */
export async function queueBackgroundAction(input: BackgroundAction): Promise<boolean> {
  const registration = await getSyncRegistration();
  if (!supportsBackgroundSync(registration) || typeof caches === 'undefined') return false;

  const endpoint = input.endpoint || (input.action === 'bookmark' ? '/api/bookmarks' : '/api/notes');
  const metadata = {
    url: endpoint,
    method: input.method || (input.action === 'bookmark' ? 'PUT' : 'POST'),
    headers: { 'Content-Type': 'application/json' },
    body: input.data === undefined ? undefined : JSON.stringify(input.data),
    kind: input.action,
    retries: 0,
    nextRetryAt: 0,
    queuedAt: Date.now(),
  };

  try {
    const cache = await caches.open(SYNC_QUEUE_CACHE);
    // The SW reads metadata from the Response body of a synthetic GET request.
    const key = new Request(
      new URL(`/sync-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, window.location.origin).href,
      { method: 'GET' }
    );
    await cache.put(
      key,
      new Response(JSON.stringify(metadata), { headers: { 'Content-Type': 'application/json' } })
    );
    await registration.sync.register(BACKGROUND_SYNC_TAG);
    return true;
  } catch {
    return false;
  }
}

const MUTATION_ENDPOINT = /\/api\/(notes?|bookmarks?)(?:\/|$|\?)/;

function isTrackedNoteOrBookmark(item: SyncItem): boolean {
  return MUTATION_ENDPOINT.test(item.endpoint);
}

async function mirrorOfflineMutations(): Promise<void> {
  const registration = await getSyncRegistration();
  if (!supportsBackgroundSync(registration)) return;
  if (typeof navigator !== 'undefined' && navigator.onLine) return;

  for (const item of getQueueItems().filter(isTrackedNoteOrBookmark)) {
    const kind: BackgroundActionKind = item.endpoint.includes('bookmark') ? 'bookmark' : 'note';
    const ok = await queueBackgroundAction({
      action: kind,
      endpoint: item.endpoint,
      method: item.action === 'delete' ? 'DELETE' : item.action === 'update' ? 'PUT' : 'POST',
      data: item.data,
    });
    if (ok) {
      // The SW is now the sole owner of this mutation: remove it from the
      // page-level queue so it is not submitted twice when the tab comes back.
      removeSyncItem(item.id);
    }
  }
}

/**
 * Bridge the app's existing offline queue to the service worker's Background
 * Sync. Only offline notes/bookmarks are mirrored, and only when the browser
 * actually supports Background Sync; every other action keeps the existing
 * localStorage + `online`-event behaviour untouched.
 */
export function initBackgroundSyncBridge(): () => void {
  if (typeof window === 'undefined') return () => undefined;
  let active = true;
  const unsubscribe = onSyncStatusChange(() => {
    if (!active) return;
    void mirrorOfflineMutations();
  });
  return () => {
    active = false;
    unsubscribe();
  };
}
