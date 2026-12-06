/**
 * Small IndexedDB cache used by the search corpus/index persistence.
 *
 * localStorage is limited to ~5MB and the search corpus/index are tens of MB,
 * so the payloads live in IndexedDB. A tiny pointer record stays in
 * localStorage so synchronous callers can still cheaply detect a valid cache.
 */
import { openDB, type IDBPDatabase } from 'idb';

export interface SearchCacheRecord<T = unknown> {
  key: string;
  version: string;
  totalDocuments: number;
  timestamp: number;
  data: T;
}

interface SearchCacheDB {
  corpus: SearchCacheRecord;
  index: SearchCacheRecord;
}

export type SearchCacheStore = 'corpus' | 'index';

const DB_NAME = 'linguaread-search-cache';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<SearchCacheDB>> | null = null;

function getDb(): Promise<IDBPDatabase<SearchCacheDB>> {
  if (!dbPromise) {
    dbPromise = openDB<SearchCacheDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('corpus')) db.createObjectStore('corpus');
        if (!db.objectStoreNames.contains('index')) db.createObjectStore('index');
      },
    }).catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
}

export async function readSearchCache<T>(
  store: SearchCacheStore,
  key: string
): Promise<SearchCacheRecord<T> | null> {
  try {
    const db = await getDb();
    return ((await db.get(store, key)) as SearchCacheRecord<T> | undefined) ?? null;
  } catch {
    return null;
  }
}

export async function writeSearchCache<T>(
  store: SearchCacheStore,
  record: SearchCacheRecord<T>
): Promise<void> {
  try {
    const db = await getDb();
    await db.put(store, record, record.key);
  } catch {
    // Quota/private-mode failures must never break search.
  }
}

export async function deleteSearchCache(store: SearchCacheStore, key: string): Promise<void> {
  try {
    const db = await getDb();
    await db.delete(store, key);
  } catch {
    // ignore
  }
}
