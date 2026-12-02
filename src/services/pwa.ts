let swRegistration: ServiceWorkerRegistration | null = null;
let updateAvailable = false;
let updateCallback: (() => void) | null = null;
let installingWorker: ServiceWorker | null = null;
// Only reload when the controller change was caused by an explicit update.
// A fresh install also fires `controllerchange` (clients.claim) and must not
// reload the page the user is reading.
let reloadOnControllerChange = false;

type SyncCapableRegistration = ServiceWorkerRegistration & {
  sync?: { register: (tag: string) => Promise<void> };
};

function handleUpdateFound(): void {
  const newWorker = swRegistration?.installing;
  if (!newWorker) return;

  newWorker.addEventListener('statechange', () => {
    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
      updateAvailable = true;
      showUpdatePrompt();
    }
  });
}

function handleInstallingStateChange(event: Event): void {
  const worker = event.target as ServiceWorker;
  if (worker.state === 'activated') {
    notifyClients('sw-activated');
  }
}

function handleControllerChange(): void {
  if (!reloadOnControllerChange) return;
  reloadOnControllerChange = false;
  window.location.reload();
}

export async function registerSW(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) {
    console.warn('Service workers not supported');
    return null;
  }

  try {
    // Detach stale listeners if registerSW is called more than once (HMR).
    unregisterSWListeners();
    swRegistration = await navigator.serviceWorker.register('/sw.js');
    swRegistration.addEventListener('updatefound', handleUpdateFound);
    navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange);

    installingWorker = swRegistration.installing;
    installingWorker?.addEventListener('statechange', handleInstallingStateChange);

    return swRegistration;
  } catch (err) {
    console.error('SW registration failed:', err);
    return null;
  }
}

function unregisterSWListeners(): void {
  swRegistration?.removeEventListener('updatefound', handleUpdateFound);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
  }
  installingWorker?.removeEventListener('statechange', handleInstallingStateChange);
  installingWorker = null;
}

/** Detach registration listeners and release the registration reference. */
export function destroySW(): void {
  unregisterSWListeners();
  updateCallback = null;
  reloadOnControllerChange = false;
  swRegistration = null;
}

export async function checkForUpdates(): Promise<boolean> {
  if (!swRegistration) return false;
  try {
    await swRegistration.update();
    return updateAvailable;
  } catch (error) {
    console.error('[pwa] Update check failed:', error);
    return false;
  }
}

function showUpdatePrompt(): void {
  const event = new CustomEvent('sw-update-available');
  window.dispatchEvent(event);
  if (updateCallback) updateCallback();
}

export function onUpdateAvailable(callback: () => void): () => void {
  updateCallback = callback;
  if (updateAvailable) callback();
  return () => { updateCallback = null; };
}

export function applyUpdate(): void {
  if (!swRegistration?.waiting) return;
  // Reload once the newly activated worker takes control.
  reloadOnControllerChange = true;
  swRegistration.waiting.postMessage('skipWaiting');
}

function notifyClients(type: string): void {
  if (!swRegistration?.active) return;
  swRegistration.active.postMessage(type);
}

/**
 * Subscribe to push notifications.  A VAPID key is mandatory: passing
 * `undefined` as `applicationServerKey` throws in Chromium and silently
 * produces unusable subscriptions elsewhere.  Callers without a key should
 * use `usePushNotification` instead.
 */
export async function subscribePush(): Promise<PushSubscription | null> {
  const applicationServerKey = import.meta.env.VITE_VAPID_PUBLIC_KEY as string | undefined;
  if (!swRegistration || !applicationServerKey) {
    if (import.meta.env.DEV && !applicationServerKey) {
      console.warn('[pwa] VITE_VAPID_PUBLIC_KEY is not configured; push subscription skipped');
    }
    return null;
  }
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return null;

    return await swRegistration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey,
    });
  } catch (error) {
    console.error('[pwa] Push subscription failed:', error);
    return null;
  }
}

export async function unsubscribePush(): Promise<void> {
  if (!swRegistration) return;
  try {
    const subscription = await swRegistration.pushManager.getSubscription();
    if (subscription) await subscription.unsubscribe();
  } catch (error) {
    console.error('[pwa] Push unsubscribe failed:', error);
  }
}

/** Metadata stored in the Cache API so the SW can replay the original request. */
export interface QueuedSyncRequest {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  headers?: Record<string, string>;
  body?: string;
  queuedAt: number;
}

export async function addToSyncQueue(
  data: QueuedSyncRequest | Record<string, unknown>
): Promise<void> {
  if (!('caches' in window)) return;

  const request: QueuedSyncRequest =
    'url' in data && typeof data.url === 'string'
      ? (data as QueuedSyncRequest)
      : {
          url: '/api/sync',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
          queuedAt: Date.now(),
        };

  try {
    const cache = await caches.open('lingua-sync-queue');
    // Unique key; the *payload* carries the real URL/method so replay does not
    // issue a meaningless GET to /sync-<timestamp>.
    const response = new Response(JSON.stringify(request), {
      headers: { 'Content-Type': 'application/json' },
    });
    await cache.put(`/sync-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, response);

    const sync = (swRegistration as SyncCapableRegistration | null)?.sync;
    if (sync) {
      await sync.register('lingua-sync-queue');
    }
  } catch (error) {
    // Fallback: the offline syncManager queue will retry later.
    console.error('[pwa] Could not add request to sync queue:', error);
  }
}

export function onOnline(callback: () => void): () => void {
  window.addEventListener('online', callback);
  return () => window.removeEventListener('online', callback);
}

export function onOffline(callback: () => void): () => void {
  window.addEventListener('offline', callback);
  return () => window.removeEventListener('offline', callback);
}

export function isOnline(): boolean {
  return navigator.onLine;
}

export function getUpdateStatus(): boolean {
  return updateAvailable;
}
