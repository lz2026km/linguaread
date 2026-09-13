/**
 * Article caching layer backed by IndexedDB.
 * Provides article caching, reading progress persistence, and cache cleanup.
 */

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

const READING_PROGRESS_KEY_PREFIX = 'reading_progress_';
const STORE_NAME = 'articles' as const;

// ===== Article CRUD =====

export async function cacheArticle(article: ArticleRecord): Promise<void> {
  const record: ArticleRecord = {
    ...article,
    cachedAt: Date.now(),
  };
  await put(STORE_NAME, record);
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
}

export async function cacheAllArticles(articles: ArticleRecord[]): Promise<void> {
  const records = articles.map(article => ({
    ...article,
    cachedAt: Date.now(),
  }));
  await putAll(STORE_NAME, records);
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

function getProgressStorageKey(articleId: string): string {
  return `${READING_PROGRESS_KEY_PREFIX}${articleId}`;
}

export async function cacheReadingProgress(
  articleId: string,
  progress: Omit<ReadingProgress, 'articleId' | 'lastReadAt'>
): Promise<void> {
  const record: ReadingProgress = {
    articleId,
    scrollPosition: progress.scrollPosition,
    readPercentage: progress.readPercentage,
    lastReadAt: Date.now(),
  };

  try {
    localStorage.setItem(
      getProgressStorageKey(articleId),
      JSON.stringify(record)
    );
  } catch (error) {
    console.error('Failed to cache reading progress:', error);
  }
}

export async function getCachedReadingProgress(
  articleId: string
): Promise<ReadingProgress | null> {
  try {
    const data = localStorage.getItem(getProgressStorageKey(articleId));
    if (!data) return null;
    return JSON.parse(data) as ReadingProgress;
  } catch {
    return null;
  }
}

export async function removeReadingProgress(articleId: string): Promise<void> {
  try {
    localStorage.removeItem(getProgressStorageKey(articleId));
  } catch (error) {
    console.error('Failed to remove reading progress:', error);
  }
}

export async function getAllReadingProgress(): Promise<ReadingProgress[]> {
  const progress: ReadingProgress[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(READING_PROGRESS_KEY_PREFIX)) {
        const data = localStorage.getItem(key);
        if (data) {
          progress.push(JSON.parse(data));
        }
      }
    }
  } catch {
    // ignore
  }
  return progress;
}

// ===== Cache Cleanup =====

export async function clearOldCache(keepDays: number = 7): Promise<number> {
  const cutoff = Date.now() - keepDays * 24 * 60 * 60 * 1000;
  const allArticles = await getAll(STORE_NAME);
  let removedCount = 0;

  for (const article of allArticles) {
    if (article.cachedAt < cutoff) {
      await deleteById(STORE_NAME, article.id);
      removedCount++;
    }
  }

  // Also clean old reading progress
  const allProgress = await getAllReadingProgress();
  for (const p of allProgress) {
    if (p.lastReadAt < cutoff) {
      await removeReadingProgress(p.articleId);
    }
  }

  console.log(`Cache cleanup: removed ${removedCount} old articles`);
  return removedCount;
}

export async function clearAllCache(): Promise<void> {
  await clearStore(STORE_NAME);

  // Clean reading progress from localStorage
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(READING_PROGRESS_KEY_PREFIX)) {
      keys.push(key);
    }
  }
  keys.forEach(k => localStorage.removeItem(k));
}

// ===== Cache Stats =====

export async function getCacheStats(): Promise<{
  articleCount: number;
  oldestCache: number | null;
  newestCache: number | null;
  totalSizeEstimate: string;
}> {
  const articles = await getAll(STORE_NAME);
  const timestamps = articles.map(a => a.cachedAt).filter(Boolean);

  const totalSize = articles.reduce((acc, a) => {
    return acc + JSON.stringify(a).length;
  }, 0);

  return {
    articleCount: articles.length,
    oldestCache: timestamps.length > 0 ? Math.min(...timestamps) : null,
    newestCache: timestamps.length > 0 ? Math.max(...timestamps) : null,
    totalSizeEstimate: formatBytes(totalSize),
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
};
