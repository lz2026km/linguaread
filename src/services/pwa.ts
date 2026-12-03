import {
  addToSyncQueue as enqueueSync,
  type SyncItem as SyncQueueItem,
} from './offline/syncManager';

let swRegistration: ServiceWorkerRegistration | null = null;
let updateAvailable = false;
const updateCallbacks = new Set<() => void>();
let installingWorker: ServiceWorker | null = null;
let installingStateHandler: ((event: Event) => void) | null = null;
let updateWorkerStateHandler: { worker: ServiceWorker; handler: (event: Event) => void } | null = null;
// Only reload when the controller change was caused by an explicit update.
// A fresh install also fires `controllerchange` (clients.claim) and must not
// reload the page the user is reading.
let reloadOnControllerChange = false;

function handleUpdateFound(): void {
  const newWorker = swRegistration?.installing;
  if (!newWorker) return;

  const handler = () => {
    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
      updateAvailable = true;
      showUpdatePrompt();
    }
  };

  // Keep the handler so it can be detached in destroySW()/re-registration.
  if (updateWorkerStateHandler) {
    updateWorkerStateHandler.worker.removeEventListener('statechange', updateWorkerStateHandler.handler);
    updateWorkerStateHandler = null;
  }
  updateWorkerStateHandler = { worker: newWorker, handler };
  newWorker.addEventListener('statechange', handler);
}

function handleInstallingStateChange(event: Event): void {
  const worker = event.target as ServiceWorker;
  if (worker.state === 'activated') {
    notifyClients('sw-activated');
  }
  if (worker.state === 'installed' && navigator.serviceWorker.controller) {
    updateAvailable = true;
    showUpdatePrompt();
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

    installingWorker = swRegistration.installing ?? swRegistration.waiting ?? null;
    installingStateHandler = handleInstallingStateChange;
    installingWorker?.addEventListener('statechange', installingStateHandler);

    // A worker that finished installing before this page loaded still needs a
    // prompt; otherwise the user can never apply the update.
    if (swRegistration.waiting && navigator.serviceWorker.controller) {
      updateAvailable = true;
      showUpdatePrompt();
    }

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
  if (installingWorker && installingStateHandler) {
    installingWorker.removeEventListener('statechange', installingStateHandler);
  }
  installingWorker = null;
  installingStateHandler = null;

  if (updateWorkerStateHandler) {
    updateWorkerStateHandler.worker.removeEventListener('statechange', updateWorkerStateHandler.handler);
    updateWorkerStateHandler = null;
  }
}

/** Detach registration listeners and release the registration reference. */
export function destroySW(): void {
  unregisterSWListeners();
  updateCallbacks.clear();
  updateAvailable = false;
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
  [...updateCallbacks].forEach((callback) => {
    try {
      callback();
    } catch (error) {
      console.error('[pwa] Update callback failed:', error);
    }
  });
}

/**
 * Subscribe to "a new service worker is ready" notifications. Multiple
 * subscribers are supported; the returned function removes only this callback.
 */
export function onUpdateAvailable(callback: () => void): () => void {
  updateCallbacks.add(callback);
  if (updateAvailable) callback();
  return () => {
    updateCallbacks.delete(callback);
  };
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

export type PushSubscribeResult =
  | { status: 'subscribed'; subscription: PushSubscription }
  | { status: 'unconfigured'; reason: string }
  | { status: 'unsupported'; reason: string }
  | { status: 'denied'; reason: string }
  | { status: 'error'; error: string };

/**
 * Subscribe to push notifications.
 *
 * A VAPID key is mandatory; when `VITE_VAPID_PUBLIC_KEY` is missing this
 * returns `{ status: 'unconfigured' }` instead of calling the browser API with
 * an invalid key (which throws in Chromium and yields unusable subscriptions
 * elsewhere).
 */
export async function subscribePush(): Promise<PushSubscribeResult> {
  const applicationServerKey = import.meta.env.VITE_VAPID_PUBLIC_KEY as string | undefined;
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    return { status: 'unsupported', reason: 'Push notifications are not supported in this browser' };
  }
  if (!swRegistration) {
    return { status: 'unconfigured', reason: 'Service worker is not registered yet' };
  }
  if (!applicationServerKey) {
    const reason = 'VITE_VAPID_PUBLIC_KEY is not configured';
    if (import.meta.env.DEV) {
      console.warn(`[pwa] ${reason}; push subscription skipped`);
    }
    return { status: 'unconfigured', reason };
  }
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      return { status: 'denied', reason: `Notification permission is "${permission}"` };
    }

    const subscription = await swRegistration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey,
    });
    return { status: 'subscribed', subscription };
  } catch (error) {
    console.error('[pwa] Push subscription failed:', error);
    return { status: 'error', error: error instanceof Error ? error.message : String(error) };
  }
}

/** Backwards-compatible helper: the subscription or `null`. */
export async function subscribePushSubscription(): Promise<PushSubscription | null> {
  const result = await subscribePush();
  return result.status === 'subscribed' ? result.subscription : null;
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

/** Metadata for a request queued while offline (kept for compatibility). */
export interface QueuedSyncRequest {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  headers?: Record<string, string>;
  body?: string;
  queuedAt: number;
}

function methodToAction(method: string | undefined): SyncQueueItem['action'] {
  switch ((method || 'POST').toUpperCase()) {
    case 'PUT':
    case 'PATCH':
      return 'update';
    case 'DELETE':
      return 'delete';
    default:
      return 'create';
  }
}

/**
 * Queue an offline mutation.
 *
 * Historically this module kept a second, Cache-API-backed queue that the SW
 * replayed. That duplicated `services/offline/syncManager`, so this is now a
 * thin delegate: one queue, one retry policy, one source of truth.
 */
export async function addToSyncQueue(
  data: QueuedSyncRequest | Record<string, unknown>
): Promise<void> {
  const isRequest = 'url' in data && typeof data.url === 'string';
  const request = isRequest ? (data as QueuedSyncRequest) : null;

  const endpoint = request?.url ?? '/api/sync';
  const action = methodToAction(request?.method);

  let payload: unknown = data;
  if (request?.body) {
    try {
      payload = JSON.parse(request.body);
    } catch {
      payload = request.body;
    }
  }

  try {
    enqueueSync(action, endpoint, payload);
  } catch (error) {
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
