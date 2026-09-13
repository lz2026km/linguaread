let swRegistration: ServiceWorkerRegistration | null = null;
let updateAvailable = false;
let updateCallback: (() => void) | null = null;

export async function registerSW(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) {
    console.warn('Service workers not supported');
    return null;
  }

  try {
    swRegistration = await navigator.serviceWorker.register('/sw.js');
    swRegistration.addEventListener('updatefound', () => {
      const newWorker = swRegistration?.installing;
      if (!newWorker) return;

      newWorker.addEventListener('statechange', () => {
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          updateAvailable = true;
          showUpdatePrompt();
        }
      });
    });

    if (swRegistration.installing) {
      swRegistration.installing.addEventListener('statechange', (event) => {
        const worker = event.target as ServiceWorker;
        if (worker.state === 'activated') {
          notifyClients('sw-activated');
        }
      });
    }

    return swRegistration;
  } catch (err) {
    console.error('SW registration failed:', err);
    return null;
  }
}

export async function checkForUpdates(): Promise<boolean> {
  if (!swRegistration) return false;
  try {
    await swRegistration.update();
    return updateAvailable;
  } catch {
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
  swRegistration.waiting.postMessage('skipWaiting');
}

function notifyClients(type: string): void {
  if (!swRegistration?.active) return;
  swRegistration.active.postMessage(type);
}

export async function subscribePush(): Promise<PushSubscription | null> {
  if (!swRegistration) return null;
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return null;

    const subscription = await swRegistration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: undefined,
    });
    return subscription;
  } catch {
    return null;
  }
}

export async function unsubscribePush(): Promise<void> {
  if (!swRegistration) return;
  try {
    const subscription = await swRegistration.pushManager.getSubscription();
    if (subscription) await subscription.unsubscribe();
  } catch {
    // Ignore
  }
}

export async function addToSyncQueue(data: Record<string, unknown>): Promise<void> {
  if (!('caches' in window)) return;
  try {
    const cache = await caches.open('lingua-sync-queue');
    const response = new Response(JSON.stringify(data), {
      headers: { 'Content-Type': 'application/json' },
    });
    await cache.put(`/sync-${Date.now()}`, response);

    if (swRegistration && 'sync' in swRegistration) {
      await (swRegistration as any).sync.register('lingua-sync-queue');
    }
  } catch {
    // Fallback: try later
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
