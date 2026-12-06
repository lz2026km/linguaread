import {
  addToSyncQueue as enqueueSync,
  type SyncItem as SyncQueueItem,
} from './offline/syncManager';
import { APP_VERSION } from '../constants/version';
import { logger } from '../utils/logger';

/** Signatures are intentionally small and serialisable for UI state machines. */
export type UpdateCheckState = 'up-to-date' | 'available' | 'error' | 'unavailable';

export interface UpdateCheckResult {
  state: UpdateCheckState;
  reason?: string;
  localVersion?: string;
  remoteVersion?: string | null;
}

const VERSION_ENDPOINT = '/version.json';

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
let lastUpdateCheck = 0;

function handleVisibilityChange(): void {
  if (document.hidden) return;
  // Re-check for a new worker when the tab becomes visible again, at most
  // once every five minutes to avoid a network request per tab focus.
  if (Date.now() - lastUpdateCheck < 5 * 60 * 1000) return;
  lastUpdateCheck = Date.now();
  void checkForUpdates().catch(() => {
    // Update checks are best-effort.
  });
}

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
  if (!('serviceWorker' in navigator) || !navigator.serviceWorker) {
    logger.warn('Service workers not supported');
    return null;
  }

  try {
    // Detach stale listeners if registerSW is called more than once (HMR).
    unregisterSWListeners();
    swRegistration = await navigator.serviceWorker.register('/sw.js');
    swRegistration.addEventListener('updatefound', handleUpdateFound);
    navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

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
  if (navigator.serviceWorker) {
    navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
  }
  document.removeEventListener('visibilitychange', handleVisibilityChange);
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

/**
 * Fetch the build's remote version manifest. Failure is non-fatal: the service
 * worker comparison still works when the app is served from a static host that
 * does not deploy `/version.json` (or the request is offline).
 */
async function fetchRemoteVersion(): Promise<string | null> {
  if (typeof fetch !== 'function') return null;
  try {
    const response = await fetch(`${VERSION_ENDPOINT}?t=${Date.now()}`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return null;
    const payload: unknown = await response.json();
    const version =
      typeof payload === 'string'
        ? payload
        : payload && typeof payload === 'object' && 'version' in payload
          ? (payload as { version?: unknown }).version
          : null;
    return typeof version === 'string' && version.trim() ? version.trim() : null;
  } catch (error) {
    logger.warn('[pwa] Remote version check failed:', error);
    return null;
  }
}

/**
 * Check for an app update.
 *
 * The service-worker lifecycle is authoritative: after `registration.update()`
 * resolves we inspect `waiting`/`installing` synchronously instead of waiting
 * for the asynchronous `updatefound` flag. `/version.json` is a second signal so
 * a deployment with byte-identical SW source still surfaces as an update.
 */
export async function checkForUpdates(): Promise<UpdateCheckResult> {
  if (!('serviceWorker' in navigator) || !navigator.serviceWorker) {
    return { state: 'unavailable', reason: '此浏览器不支持 Service Worker', localVersion: APP_VERSION };
  }

  let registration = swRegistration;
  if (!registration) {
    try {
      registration = (await navigator.serviceWorker.getRegistration()) ?? null;
    } catch {
      registration = null;
    }
    if (registration) swRegistration = registration;
  }
  if (!registration) {
    return { state: 'unavailable', reason: 'Service Worker 尚未注册', localVersion: APP_VERSION };
  }

  let updateError: unknown = null;
  try {
    await registration.update();
  } catch (error) {
    updateError = error;
    logger.warn('[pwa] Service worker update request failed:', error);
  }

  const hasController = Boolean(navigator.serviceWorker.controller);
  const waiting = registration.waiting;
  const installing = registration.installing;

  if (waiting && hasController) {
    updateAvailable = true;
    showUpdatePrompt();
    return { state: 'available', reason: 'waiting', localVersion: APP_VERSION };
  }
  if (installing && hasController) {
    updateAvailable = true;
    showUpdatePrompt();
    return { state: 'available', reason: 'installing', localVersion: APP_VERSION };
  }

  const remoteVersion = await fetchRemoteVersion();
  if (remoteVersion && remoteVersion !== APP_VERSION) {
    // A remote manifest mismatch is a deployment signal even when the service
    // worker bytes happen to be unchanged. Do not fire the update prompt here:
    // there is no waiting worker to activate yet.
    updateAvailable = true;
    return {
      state: 'available',
      reason: `远程版本 ${remoteVersion}`,
      localVersion: APP_VERSION,
      remoteVersion,
    };
  }

  if (updateError) {
    return {
      state: 'error',
      reason: updateError instanceof Error ? updateError.message : String(updateError),
      localVersion: APP_VERSION,
      remoteVersion,
    };
  }

  return { state: 'up-to-date', localVersion: APP_VERSION, remoteVersion };
}

/** Boolean compatibility wrapper for callers that only need yes/no. */
export async function checkForUpdatesBoolean(): Promise<boolean> {
  const result = await checkForUpdates();
  return result.state === 'available';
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

/**
 * Ask the waiting worker to activate. Returns `false` when there is nothing to
 * apply so callers can show a real failure instead of pretending to reload.
 * The page reload itself is triggered only by the guarded `controllerchange`
 * handler above (never by a blind timer).
 */
export function applyUpdate(): boolean {
  const waiting = swRegistration?.waiting;
  if (!waiting) return false;

  reloadOnControllerChange = true;
  try {
    waiting.postMessage('skipWaiting');
    return true;
  } catch (error) {
    reloadOnControllerChange = false;
    console.error('[pwa] Could not apply update:', error);
    return false;
  }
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
      logger.warn(`[pwa] ${reason}; push subscription skipped`);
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
