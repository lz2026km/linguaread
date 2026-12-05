// NOTE: both lines below are rewritten by the `linguaread-version-artifacts`
// Vite plugin during `vite build`. The literals here are valid fallbacks for
// dev/preview builds that do not run the production plugin.
const CACHE_VERSION = 'v15'; // injected at build: __SW_VERSION__
const STATIC_CACHE = `lingua-static-${CACHE_VERSION}`;
const API_CACHE = `lingua-api-${CACHE_VERSION}`;
const RUNTIME_CACHE = `lingua-runtime-${CACHE_VERSION}`;
const SYNC_QUEUE = 'lingua-sync-queue';
const OFFLINE_PAGE = '/offline.html';

/** Give up replaying a queued mutation after this many failed attempts. */
const MAX_SYNC_RETRIES = 5;
const SYNC_BACKOFF_BASE_MS = 5000;
const SYNC_BACKOFF_MAX_MS = 60000;

// Required app shell. Installation fails if any of these cannot be precached,
// so a partial/broken offline build cannot silently activate.
const REQUIRED_SHELL = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.json',
  '/version.json',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
];

// Hashed build entry assets (scripts/styles/modulepreloads) are injected at
// build time from dist/index.html. Empty in dev, where assets are unbundled.
const PRECACHE_MANIFEST = []; // injected at build: __PRECACHE_MANIFEST__

const STATIC_ASSETS = [...new Set([...REQUIRED_SHELL, ...PRECACHE_MANIFEST])];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(STATIC_CACHE);
      const results = await Promise.allSettled(STATIC_ASSETS.map((url) => cache.add(url)));

      const missing = STATIC_ASSETS.filter((_, index) => results[index].status === 'rejected');
      results.forEach((result, index) => {
        if (result.status === 'rejected') {
          console.warn(`[sw] Precache failed for ${STATIC_ASSETS[index]}:`, result.reason);
        }
      });

      // Fail the install (browser will retry on a later visit) instead of
      // activating an app shell that cannot render offline.
      if (missing.length > 0) {
        throw new Error(`[sw] Precache incomplete (${missing.length} missing): ${missing.join(', ')}`);
      }

      await self.skipWaiting();
    })()
  );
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
      try {
        const cache = await caches.open(request.mode === 'navigate' ? STATIC_CACHE : API_CACHE);
        // Always await + swallow quota errors: an unhandled rejection here
        // would abort the response stream.
        await cache.put(request, response.clone());
      } catch (error) {
        console.warn('[sw] Cache write failed:', error);
      }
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
        if (replay.nextRetryAt && replay.nextRetryAt > Date.now()) continue;

        let failure = null;
        try {
          const response = await fetch(replay.request);
          if (!response.ok) failure = `HTTP ${response.status}`;
        } catch (error) {
          failure = (error && error.message) || 'network_error';
        }

        if (failure) {
          await recordSyncFailure(cache, entry, replay.metadata, failure);
        } else {
          await cache.delete(entry);
        }
      } catch (error) {
        console.warn('[sw] Sync replay failed:', error);
      }
    }
  } catch (error) {
    console.warn('[sw] Sync queue unavailable:', error);
  }
}

/** Persist retry metadata so failed mutations are not silently dropped. */
async function recordSyncFailure(cache, entry, metadata, failure) {
  const retries = (Number(metadata.retries) || 0) + 1;
  if (retries >= MAX_SYNC_RETRIES) {
    console.warn(`[sw] Dropping sync entry after ${retries} failures:`, metadata.url, failure);
    await cache.delete(entry);
    return;
  }
  const nextRetryAt = Date.now() + Math.min(SYNC_BACKOFF_MAX_MS, SYNC_BACKOFF_BASE_MS * 2 ** (retries - 1));
  const nextMetadata = {
    ...metadata,
    retries,
    lastError: String(failure),
    lastAttemptAt: Date.now(),
    nextRetryAt,
  };
  try {
    await cache.put(
      entry,
      new Response(JSON.stringify(nextMetadata), { headers: { 'Content-Type': 'application/json' } })
    );
  } catch (error) {
    console.warn('[sw] Could not persist sync retry metadata:', error);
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
  return {
    metadata,
    nextRetryAt: typeof metadata.nextRetryAt === 'number' ? metadata.nextRetryAt : 0,
    request: new Request(new URL(url, self.location.origin).href, init),
  };
}

self.addEventListener('push', (event) => {
  const fallback = { title: 'LinguaRead', body: '您有新的学习提醒', url: '/' };
  let data = fallback;

  if (event.data) {
    try {
      const parsed = event.data.json();
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        data = {
          ...fallback,
          ...parsed,
          url: normalizeNotificationUrl(parsed.url),
        };
      } else {
        const text = event.data.text();
        if (text) data = { ...fallback, body: text };
      }
    } catch {
      // Payload is not JSON (or was already consumed); fall back to the text.
      try {
        const text = event.data.text();
        if (text) data = { ...fallback, body: text };
      } catch {
        // Keep the default notification.
      }
    }
  }

  event.waitUntil(
    self.registration.showNotification(String(data.title || 'LinguaRead'), {
      body: typeof data.body === 'string' ? data.body : fallback.body,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      vibrate: [100, 50, 100],
      data: normalizeNotificationUrl(data.url),
    })
  );
});

/** Only same-origin paths or absolute https URLs may be opened. */
function normalizeNotificationUrl(url) {
  if (typeof url === 'string' && (url.startsWith('/') || url.startsWith('https://'))) {
    return url;
  }
  return '/';
}

function isSafeOpenUrl(url) {
  return typeof url === 'string' && (url.startsWith('/') || url.startsWith('https://'));
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = event.notification.data;
  // Never open a window for a missing/unsafe URL.
  if (!isSafeOpenUrl(target)) return;

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        const absolute = new URL(target, self.location.origin).href;
        for (const client of clientList) {
          if (client.url === absolute && 'focus' in client) return client.focus();
        }
        if (self.clients.openWindow) return self.clients.openWindow(absolute);
        return undefined;
      })
      .catch(() => undefined)
  );
});
