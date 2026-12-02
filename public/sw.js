const CACHE_VERSION = 'v13';
const STATIC_CACHE = `lingua-static-${CACHE_VERSION}`;
const API_CACHE = `lingua-api-${CACHE_VERSION}`;
const RUNTIME_CACHE = `lingua-runtime-${CACHE_VERSION}`;
const SYNC_QUEUE = 'lingua-sync-queue';
const OFFLINE_PAGE = '/offline.html';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) =>
      Promise.allSettled(STATIC_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          // Only prune our own outdated caches; never delete the pending
          // offline write queue (nor caches owned by other apps on origin).
          .filter((key) =>
            key.startsWith('lingua-') &&
            key !== STATIC_CACHE &&
            key !== API_CACHE &&
            key !== RUNTIME_CACHE &&
            key !== SYNC_QUEUE
          )
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET') return;

  if (isApiRequest(url)) {
    event.respondWith(networkFirst(request));
  } else if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
  } else if (isHashedAsset(url, request) || isAssetDestination(request)) {
    // Bundled assets have content-hashed filenames that cannot be listed in
    // the install precache. Cache them at runtime with stale-while-revalidate.
    event.respondWith(staleWhileRevalidate(request));
  } else {
    event.respondWith(networkFirst(request));
  }
});

function isApiRequest(url) {
  return url.pathname.startsWith('/api/') || url.pathname.includes('api.');
}

function isHashedAsset(url, request) {
  return url.origin === self.location.origin && url.pathname.startsWith('/assets/') && request.destination !== 'document';
}

function isAssetDestination(request) {
  return ['image', 'style', 'script', 'font'].includes(request.destination);
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(request.mode === 'navigate' ? STATIC_CACHE : API_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      return caches.match(OFFLINE_PAGE) || new Response('Offline', { status: 503, statusText: 'Offline' });
    }
    return new Response('', { status: 503, statusText: 'Offline' });
  }
}

async function staleWhileRevalidate(request) {
  const cached = await caches.match(request);
  const fetchPromise = fetch(request)
    .then(async (response) => {
      if (response.ok) {
        try {
          const cache = await caches.open(RUNTIME_CACHE);
          await cache.put(request, response.clone());
        } catch {
          // Cache quota/availability issues must not break the response.
        }
      }
      return response;
    })
    .catch(() => cached);

  return cached || fetchPromise;
}

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }
});

self.addEventListener('sync', (event) => {
  if (event.tag === SYNC_QUEUE) {
    event.waitUntil(processSyncQueue());
  }
});

async function processSyncQueue() {
  try {
    const cache = await caches.open(SYNC_QUEUE);
    const entries = await cache.keys();
    for (const entry of entries) {
      try {
        const replay = await buildReplayRequest(entry, cache);
        if (!replay) {
          // Legacy entry without metadata: drop it instead of replaying the
          // placeholder GET /sync-<timestamp> URL.
          await cache.delete(entry);
          continue;
        }
        const response = await fetch(replay);
        if (!response.ok) continue; // retry on next sync event
        await cache.delete(entry);
      } catch {
        // Retry on next sync
      }
    }
  } catch {
    // Queue not available
  }
}

async function buildReplayRequest(entry, cache) {
  let metadata = null;
  try {
    const stored = await cache.match(entry);
    if (stored) metadata = await stored.json();
  } catch {
    return null;
  }

  const url = metadata && typeof metadata.url === 'string' ? metadata.url : null;
  if (!url) return null;

  const init = {
    method: metadata.method || 'POST',
    headers: metadata.headers || {},
  };
  if (metadata.body && init.method !== 'GET' && init.method !== 'HEAD') {
    init.body = metadata.body;
  }
  return new Request(new URL(url, self.location.origin).href, init);
}

self.addEventListener('push', (event) => {
  let data = { title: 'LinguaRead', body: '您有新的学习提醒', url: '/' };
  if (event.data) {
    try {
      const parsed = event.data.json();
      if (parsed && typeof parsed === 'object') {
        data = { ...data, ...parsed };
      } else {
        const text = event.data.text();
        if (text) data.body = text;
      }
    } catch {
      // Payload is not JSON (or was already consumed); fall back to the text.
      try {
        const text = event.data.text();
        if (text) data.body = text;
      } catch {
        // Keep the default notification.
      }
    }
  }
  event.waitUntil(
    self.registration.showNotification(data.title || 'LinguaRead', {
      body: data.body,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      vibrate: [100, 50, 100],
      data: data.url || '/',
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    event.notification.data && self.clients.openWindow(event.notification.data)
  );
});