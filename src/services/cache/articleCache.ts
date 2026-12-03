/**
 * Article caching layer backed by IndexedDB.
 *
 * Articles themselves live in the shared `linguaread-db` article store;
 * reading progress lives in its own dedicated IndexedDB database so progress
 * writes never contend with bulk article caching. A localStorage copy is kept
 * only as a best-effort fallback for private-mode browsers.
 */

import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import {
  getAll,
  getById,
  put,
  putAll,
  deleteById,
  clearStore,
  count,
  searchStore,
  type ArticleRecord,
} from './idb';

// ===== Types =====

export interface ReadingProgress {
  articleId: string;
  scrollPosition: number;
  readPercentage: number;
  lastReadAt: number;
}

export interface CacheStats {
  articleCount: number;
  oldestCache: number | null;
  newestCache: number | null;
  totalSizeEstimate: string;
  /** Estimated usage of the whole origin, when the browser exposes it. */
  quotaUsed: number | null;
  quotaTotal: number | null;
  quotaPercent: number | null;
}

const READING_PROGRESS_KEY_PREFIX = 'reading_progress_';
const STORE_NAME = 'articles' as const;
const PROGRESS_DB_NAME = 'linguaread-progress';
const PROGRESS_DB_VERSION = 1;
const PROGRESS_STORE = 'progress' as const;

// ===== Change notifications =====

type CacheListener = () => void;
const cacheListeners = new Set<CacheListener>();

/** Subscribe to cache / progress mutation events. Returns unsubscribe. */
export function onCacheChange(listener: CacheListener): () => void {
  cacheListeners.add(listener);
  return () => {
    cacheListeners.delete(listener);
  };
}

function notifyCacheChange(): void {
  cacheListeners.forEach((listener) => {
    try {
      listener();
    } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }
  });
}

// ===== Reading progress database =====

interface ProgressDB extends DBSchema {
  progress: {
    key: string;
    value: ReadingProgress;
    indexes: { 'by-lastReadAt': number };
  };
}

let progressDbPromise: Promise<IDBPDatabase<ProgressDB>> | null = null;

function openProgressDb(): Promise<IDBPDatabase<ProgressDB>> {
  if (!progressDbPromise) {
    progressDbPromise = openDB<ProgressDB>(PROGRESS_DB_NAME, PROGRESS_DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(PROGRESS_STORE)) {
          const store = db.createObjectStore(PROGRESS_STORE, { keyPath: 'articleId' });
          store.createIndex('by-lastReadAt', 'lastReadAt');
        }
      },
    }).catch((error) => {
      progressDbPromise = null;
      throw error;
    });
  }
  return progressDbPromise;
}

function legacyProgressKey(articleId: string): string {
  return `${READING_PROGRESS_KEY_PREFIX}${articleId}`;
}

function readLegacyProgress(articleId: string): ReadingProgress | null {
  try {
    const raw = localStorage.getItem(legacyProgressKey(articleId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ReadingProgress;
    if (!parsed || typeof parsed.readPercentage !== 'number') return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeLegacyProgress(record: ReadingProgress): void {
  try {
    localStorage.setItem(legacyProgressKey(record.articleId), JSON.stringify(record));
  } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }
}

function removeLegacyProgress(articleId: string): void {
  try {
    localStorage.removeItem(legacyProgressKey(articleId));
  } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }
}

/** Read every legacy localStorage progress record once, for migration. */
function readAllLegacyProgress(): ReadingProgress[] {
  const records: ReadingProgress[] = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key?.startsWith(READING_PROGRESS_KEY_PREFIX)) continue;
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      try {
        const parsed = JSON.parse(raw) as ReadingProgress;
        if (parsed && typeof parsed.articleId === 'string') records.push(parsed);
      } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }
    }
  } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }
  return records;
}

// ===== Article CRUD =====

export async function cacheArticle(article: ArticleRecord): Promise<void> {
  const record: ArticleRecord = {
    ...article,
    cachedAt: Date.now(),
  };
  await put(STORE_NAME, record);
  notifyCacheChange();
}

export async function getCachedArticle(id: string): Promise<ArticleRecord | undefined> {
  return getById(STORE_NAME, id);
}

export async function isArticleCached(id: string): Promise<boolean> {
  const article = await getById(STORE_NAME, id);
  return article !== undefined;
}

export async function removeCachedArticle(id: string): Promise<void> {
  await deleteById(STORE_NAME, id);
  notifyCacheChange();
}

export async function cacheAllArticles(articles: ArticleRecord[]): Promise<void> {
  const records = articles.map((article) => ({
    ...article,
    cachedAt: Date.now(),
  }));
  await putAll(STORE_NAME, records);
  notifyCacheChange();
}

export async function getAllCachedArticles(): Promise<ArticleRecord[]> {
  return getAll(STORE_NAME);
}

export async function getCachedArticleCount(): Promise<number> {
  return count(STORE_NAME);
}

export async function searchCachedArticles(
  predicate: (article: ArticleRecord) => boolean
): Promise<ArticleRecord[]> {
  return searchStore(STORE_NAME, predicate);
}

export async function getCachedArticlesByLevel(level: string): Promise<ArticleRecord[]> {
  return searchStore(STORE_NAME, (a) => a.level === level);
}

// ===== Reading Progress =====

export async function cacheReadingProgress(
  articleId: string,
  progress: Omit<ReadingProgress, 'articleId' | 'lastReadAt'>
): Promise<void> {
  const record: ReadingProgress = {
    articleId,
    scrollPosition: progress.scrollPosition,
    readPercentage: Math.max(0, Math.min(1, progress.readPercentage)),
    lastReadAt: Date.now(),
  };

  try {
    const db = await openProgressDb();
    await db.put(PROGRESS_STORE, record);
  } catch (error) {
    console.warn('[articleCache] IndexedDB progress write failed, using fallback:', error);
    writeLegacyProgress(record);
  }
  notifyCacheChange();
}

export async function getCachedReadingProgress(
  articleId: string
): Promise<ReadingProgress | null> {
  try {
    const db = await openProgressDb();
    const record = await db.get(PROGRESS_STORE, articleId);
    if (record) return record;
  } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }

  const legacy = readLegacyProgress(articleId);
  if (legacy) {
    // Migrate the legacy record into IndexedDB for next time.
    try {
      const db = await openProgressDb();
      await db.put(PROGRESS_STORE, legacy);
      removeLegacyProgress(articleId);
    } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }
    return legacy;
  }
  return null;
}

export async function removeReadingProgress(articleId: string): Promise<void> {
  try {
    const db = await openProgressDb();
    await db.delete(PROGRESS_STORE, articleId);
  } catch (error) {
    console.error('Failed to remove reading progress:', error);
  }
  removeLegacyProgress(articleId);
  notifyCacheChange();
}

export async function getAllReadingProgress(): Promise<ReadingProgress[]> {
  const records = new Map<string, ReadingProgress>();
  try {
    const db = await openProgressDb();
    for (const record of await db.getAll(PROGRESS_STORE)) {
      records.set(record.articleId, record);
    }
  } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }

  for (const legacy of readAllLegacyProgress()) {
    if (!records.has(legacy.articleId)) records.set(legacy.articleId, legacy);
  }
  return Array.from(records.values());
}

// ===== Cache Cleanup =====

/**
 * Remove old cached articles and prune progress only for articles that are no
 * longer cached. Progress for a still-valid cache entry is always preserved.
 */
export async function clearOldCache(keepDays: number = 7): Promise<number> {
  const cutoff = Date.now() - keepDays * 24 * 60 * 60 * 1000;
  const allArticles = await getAll(STORE_NAME);
  let removedCount = 0;

  for (const article of allArticles) {
    if (article.cachedAt < cutoff) {
      await deleteById(STORE_NAME, article.id);
      removedCount += 1;
    }
  }

  const cachedIds = new Set(
    (await getAll(STORE_NAME)).map((article) => article.id)
  );
  const allProgress = await getAllReadingProgress();
  for (const p of allProgress) {
    if (p.lastReadAt >= cutoff) continue;
    // Never drop progress that still has a valid cached article.
    if (cachedIds.has(p.articleId)) continue;
    await removeReadingProgress(p.articleId);
  }

  if (removedCount > 0) notifyCacheChange();
  return removedCount;
}

export async function clearAllCache(): Promise<void> {
  await clearStore(STORE_NAME);
  try {
    const db = await openProgressDb();
    await db.clear(PROGRESS_STORE);
  } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key?.startsWith(READING_PROGRESS_KEY_PREFIX)) keys.push(key);
    }
    keys.forEach((key) => localStorage.removeItem(key));
  } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }
  notifyCacheChange();
}

// ===== Cache Stats =====

export async function getCacheStats(): Promise<CacheStats> {
  const articles = await getAll(STORE_NAME);
  const timestamps = articles.map((a) => a.cachedAt).filter(Boolean);

  const totalSize = articles.reduce((acc, a) => acc + JSON.stringify(a).length, 0);

  let quotaUsed: number | null = null;
  let quotaTotal: number | null = null;
  let quotaPercent: number | null = null;
  try {
    if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
      const estimate = await navigator.storage.estimate();
      if (typeof estimate.usage === 'number') quotaUsed = estimate.usage;
      if (typeof estimate.quota === 'number') quotaTotal = estimate.quota;
      if (quotaUsed !== null && quotaTotal) {
        quotaPercent = Math.round((quotaUsed / quotaTotal) * 1000) / 10;
      }
    }
  } catch (error) {
   console.warn('[articleCache.ts] Ignored error:', error);
 }

  return {
    articleCount: articles.length,
    oldestCache: timestamps.length > 0 ? Math.min(...timestamps) : null,
    newestCache: timestamps.length > 0 ? Math.max(...timestamps) : null,
    totalSizeEstimate: formatBytes(totalSize),
    quotaUsed,
    quotaTotal,
    quotaPercent,
  };
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export default {
  cacheArticle,
  getCachedArticle,
  isArticleCached,
  removeCachedArticle,
  cacheAllArticles,
  getAllCachedArticles,
  getCachedArticleCount,
  searchCachedArticles,
  getCachedArticlesByLevel,
  cacheReadingProgress,
  getCachedReadingProgress,
  removeReadingProgress,
  getAllReadingProgress,
  clearOldCache,
  clearAllCache,
  getCacheStats,
  onCacheChange,
};
