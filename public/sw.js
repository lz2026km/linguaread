// NOTE: both lines below are rewritten by the `linguaread-version-artifacts`
// Vite plugin during `vite build`. The literals here are valid fallbacks for
// dev/preview builds that do not run the production plugin.
const CACHE_VERSION = 'v19'; // injected at build: __SW_VERSION__
const STATIC_CACHE = `lingua-static-${CACHE_VERSION}`;
const API_CACHE = `lingua-api-${CACHE_VERSION}`;
const RUNTIME_CACHE = `lingua-runtime-${CACHE_VERSION}`;
// Content (images/fonts) is not tied to an app version: it survives updates.
const CONTENT_CACHE = 'lingua-content';
const SYNC_QUEUE = 'lingua-sync-queue';
const OFFLINE_PAGE = '/offline.html';

// Bounded caches: without limits the runtime/API caches grow forever.
const API_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const API_CACHE_LIMIT = 50;
const RUNTIME_CACHE_LIMIT = 80;
const CONTENT_CACHE_LIMIT = 120;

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

// Keep the install precache small: the app shell + hashed entry assets only.
// Route chunks and content are cached lazily at runtime.
const PRECACHE_BUDGET = 48;
if (STATIC_ASSETS.length > PRECACHE_BUDGET) {
  console.warn(`[sw] Precache manifest has ${STATIC_ASSETS.length} entries (budget ${PRECACHE_BUDGET})`);
}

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

      // Do NOT skipWaiting here: the old app version keeps serving until the
      // user confirms the update (services/pwa.ts applyUpdate posts a message).
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          // Only prune our own outdated caches; never delete the pending
          // offline write queue or versionless content cache.
          .filter((key) =>
            key.startsWith('lingua-') &&
            key !== STATIC_CACHE &&
            key !== API_CACHE &&
            key !== RUNTIME_CACHE &&
            key !== CONTENT_CACHE &&
            key !== SYNC_QUEUE
          )
          .map((key) => caches.delete(key))
      );

      // Navigation preload lets the browser start the navigation request in
      // parallel with service-worker startup.
      if (self.registration.navigationPreload) {
        try {
          await self.registration.navigationPreload.enable();
        } catch (error) {
          console.warn('[sw] Navigation preload unavailable:', error);
        }
      }

      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET') return;

  if (isApiRequest(url)) {
    event.respondWith(networkFirst(request));
  } else if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(event));
  } else if (isHashedAsset(url, request)) {
    // Bundled assets have content-hashed filenames that cannot be listed in
    // the install precache. Cache them at runtime with stale-while-revalidate.
    event.respondWith(staleWhileRevalidate(request, RUNTIME_CACHE, RUNTIME_CACHE_LIMIT));
  } else if (isAssetDestination(request)) {
    const isContent = request.destination === 'image' || request.destination === 'font';
    event.respondWith(
      staleWhileRevalidate(
        request,
        isContent ? CONTENT_CACHE : RUNTIME_CACHE,
        isContent ? CONTENT_CACHE_LIMIT : RUNTIME_CACHE_LIMIT
      )
    );
  } else {
    event.respondWith(networkFirst(request));
  }
});

async function handleNavigation(event) {
  try {
    const preloaded = await event.preloadResponse;
    if (preloaded) return preloaded;
  } catch {
    // Preload unsupported/failed: fall through to the network-first handler.
  }
  return networkFirst(event.request);
}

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
        const cacheName = request.mode === 'navigate' ? STATIC_CACHE : API_CACHE;
        const cache = await caches.open(cacheName);
        const copy = response.clone();
        const headers = new Headers(copy.headers);
        headers.set('sw-cached-at', String(Date.now()));
        await cache.put(
          request,
          new Response(copy.body, {
            status: copy.status,
            statusText: copy.statusText,
            headers,
          })
        );
        if (cacheName === API_CACHE) {
          await pruneCache(cacheName, API_CACHE_LIMIT, API_CACHE_TTL_MS);
        }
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

async function staleWhileRevalidate(request, cacheName, maxEntries) {
  const cached = await caches.match(request);
  const fetchPromise = fetch(request)
    .then(async (response) => {
      if (response.ok) {
        try {
          const cache = await caches.open(cacheName);
          await cache.put(request, response.clone());
          await pruneCache(cacheName, maxEntries);
        } catch {
          // Cache quota/availability issues must not break the response.
        }
      }
      return response;
    })
    .catch(() => cached);

  return cached || fetchPromise;
}

/** Keep a cache bounded and (optionally) drop entries older than a TTL. */
async function pruneCache(cacheName, maxEntries, ttlMs) {
  try {
    const cache = await caches.open(cacheName);
    const requests = await cache.keys();
    const now = Date.now();
    let excess = requests.length - maxEntries;
    for (const request of requests) {
      let remove = false;
      if (ttlMs) {
        const response = await cache.match(request);
        const cachedAt = Number(response?.headers.get('sw-cached-at') || 0);
        if (cachedAt && now - cachedAt > ttlMs) remove = true;
      }
      if (!remove && excess > 0) {
        remove = true;
        excess -= 1;
      }
      if (remove) await cache.delete(request);
    }
  } catch (error) {
    console.warn('[sw] Cache prune failed:', error);
  }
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
