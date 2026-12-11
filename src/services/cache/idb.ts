/**
 * IndexedDB wrapper using idb library for LinguaRead.
 * Provides typed CRUD operations with localStorage fallback.
 */

import { openDB, IDBPDatabase, DBSchema } from 'idb';

// ===== Types =====

export interface ArticleRecord {
  id: string;
  title: string;
  titleZh: string;
  content: string;
  level: string;
  cachedAt: number;
  [key: string]: unknown;
}

export interface AudioRecord {
  id: string;
  articleId: string;
  blob: Blob;
  url?: string;
  cachedAt: number;
}

export interface ImageRecord {
  id: string;
  url: string;
  blob: Blob;
  cachedAt: number;
}

export interface AnnotationRecord {
  id: string;
  articleId: string;
  text: string;
  color: string;
  position: number;
  createdAt: number;
  updatedAt: number;
}

interface LinguareadDB extends DBSchema {
  articles: {
    key: string;
    value: ArticleRecord;
    indexes: { 'by-level': string; 'by-cachedAt': number };
  };
  audio: {
    key: string;
    value: AudioRecord;
    indexes: { 'by-articleId': string };
  };
  images: {
    key: string;
    value: ImageRecord;
    indexes: { 'by-cachedAt': number };
  };
  annotations: {
    key: string;
    value: AnnotationRecord;
    indexes: { 'by-articleId': string; 'by-createdAt': number };
  };
}

type StoreName = 'articles' | 'audio' | 'images' | 'annotations';

const DB_NAME = 'linguaread-db';
const DB_VERSION = 1;

// ===== Database Lifecycle =====

let dbInstance: IDBPDatabase<LinguareadDB> | null = null;

export async function openDatabase(): Promise<IDBPDatabase<LinguareadDB>> {
  if (dbInstance) return dbInstance;

  try {
    dbInstance = await openDB<LinguareadDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        // Articles store
        if (!db.objectStoreNames.contains('articles')) {
          const articleStore = db.createObjectStore('articles', { keyPath: 'id' });
          articleStore.createIndex('by-level', 'level');
          articleStore.createIndex('by-cachedAt', 'cachedAt');
        }

        // Audio store
        if (!db.objectStoreNames.contains('audio')) {
          const audioStore = db.createObjectStore('audio', { keyPath: 'id' });
          audioStore.createIndex('by-articleId', 'articleId');
        }

        // Images store
        if (!db.objectStoreNames.contains('images')) {
          const imageStore = db.createObjectStore('images', { keyPath: 'id' });
          imageStore.createIndex('by-cachedAt', 'cachedAt');
        }

        // Annotations store
        if (!db.objectStoreNames.contains('annotations')) {
          const annotationStore = db.createObjectStore('annotations', { keyPath: 'id' });
          annotationStore.createIndex('by-articleId', 'articleId');
          annotationStore.createIndex('by-createdAt', 'createdAt');
        }
      },
    });

    return dbInstance;
  } catch (error) {
    console.error('Failed to open IndexedDB:', error);
    throw error;
  }
}

export async function closeDatabase(): Promise<void> {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

// ===== Generic CRUD Operations =====

export async function getAll<S extends StoreName>(
  storeName: S
): Promise<LinguareadDB[S]['value'][]> {
  try {
    const db = await openDatabase();
    return await db.getAll(storeName);
  } catch (error) {
    console.error(`Failed to getAll from ${storeName}:`, error);
    return localStorageFallback.getAll(storeName) as LinguareadDB[S]['value'][];
  }
}

export async function getById<S extends StoreName>(
  storeName: S,
  id: string
): Promise<LinguareadDB[S]['value'] | undefined> {
  try {
    const db = await openDatabase();
    return await db.get(storeName, id);
  } catch (error) {
    console.error(`Failed to getById from ${storeName}:`, error);
    return localStorageFallback.getById(storeName, id) as LinguareadDB[S]['value'] | undefined;
  }
}

export async function put<S extends StoreName>(
  storeName: S,
  value: LinguareadDB[S]['value']
): Promise<void> {
  try {
    const db = await openDatabase();
    await db.put(storeName, value);
  } catch (error) {
    console.error(`Failed to put to ${storeName}:`, error);
    localStorageFallback.put(storeName, value);
  }
}

export async function deleteById<S extends StoreName>(
  storeName: S,
  id: string
): Promise<void> {
  try {
    const db = await openDatabase();
    await db.delete(storeName, id);
  } catch (error) {
    console.error(`Failed to delete from ${storeName}:`, error);
    localStorageFallback.deleteById(storeName, id);
  }
}

export async function clearStore<S extends StoreName>(
  storeName: S
): Promise<void> {
  try {
    const db = await openDatabase();
    await db.clear(storeName);
  } catch (error) {
    console.error(`Failed to clear ${storeName}:`, error);
    localStorageFallback.clearStore(storeName);
  }
}

export async function count<S extends StoreName>(
  storeName: S
): Promise<number> {
  try {
    const db = await openDatabase();
    return await db.count(storeName);
  } catch (error) {
    console.error(`Failed to count ${storeName}:`, error);
    return localStorageFallback.count(storeName);
  }
}

// ===== Query Operations =====

export async function getByIndex<S extends StoreName>(
  storeName: S,
  indexName: string,
  query: string | number
): Promise<LinguareadDB[S]['value'][]> {
  try {
    const db = await openDatabase();
    // The index name is supplied dynamically by callers, so it cannot be
    // narrowed to the schema's literal union at this boundary.
    return await db.getAllFromIndex(
      storeName,
      indexName as keyof LinguareadDB[S]['indexes'] & string,
      // The key type is derived from a dynamically chosen index and cannot be
      // expressed at this generic boundary without an unchecked cast.
      query as never
    );
  } catch (error) {
    console.error(`Failed to getByIndex from ${storeName}:`, error);
    return [];
  }
}

export async function searchStore<S extends StoreName>(
  storeName: S,
  predicate: (value: LinguareadDB[S]['value']) => boolean
): Promise<LinguareadDB[S]['value'][]> {
  try {
    const all = await getAll(storeName);
    return all.filter(predicate);
  } catch (error) {
    console.error(`Failed to search ${storeName}:`, error);
    return [];
  }
}

// ===== Batch Operations =====

export async function putAll<S extends StoreName>(
  storeName: S,
  values: LinguareadDB[S]['value'][]
): Promise<void> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(storeName, 'readwrite');
    await Promise.all([
      ...values.map(v => tx.store.put(v)),
      tx.done,
    ]);
  } catch (error) {
    console.error(`Failed to putAll to ${storeName}:`, error);
    values.forEach(v => localStorageFallback.put(storeName, v));
  }
}

export async function deleteAll<S extends StoreName>(
  storeName: S,
  ids: string[]
): Promise<void> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(storeName, 'readwrite');
    await Promise.all([
      ...ids.map(id => tx.store.delete(id)),
      tx.done,
    ]);
  } catch (error) {
    console.error(`Failed to deleteAll from ${storeName}:`, error);
    ids.forEach(id => localStorageFallback.deleteById(storeName, id));
  }
}

// ===== localStorage Fallback =====

const LS_PREFIX = 'linguaread_idb_fallback_';

/** Minimal shape shared by every persisted record in the fallback cache. */
interface FallbackRecord {
  id?: string;
}

const localStorageFallback = {
  getAll(storeName: string): FallbackRecord[] {
    try {
      const data = localStorage.getItem(`${LS_PREFIX}${storeName}`);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  getById(storeName: string, id: string): FallbackRecord | undefined {
    const items = this.getAll(storeName);
    return items.find(item => item.id === id);
  },

  put(storeName: string, value: FallbackRecord): void {
    const items = this.getAll(storeName);
    const idx = items.findIndex(item => item.id === value.id);
    if (idx >= 0) items[idx] = value;
    else items.push(value);
    try {
      localStorage.setItem(`${LS_PREFIX}${storeName}`, JSON.stringify(items));
    } catch {
      console.warn('localStorage full, cannot cache:', storeName);
    }
  },

  deleteById(storeName: string, id: string): void {
    const items = this.getAll(storeName).filter(item => item.id !== id);
    localStorage.setItem(`${LS_PREFIX}${storeName}`, JSON.stringify(items));
  },

  clearStore(storeName: string): void {
    localStorage.removeItem(`${LS_PREFIX}${storeName}`);
  },

  count(storeName: string): number {
    return this.getAll(storeName).length;
  },
};

// ===== Database Version Migration =====

export async function migrateDatabase(
  fromVersion: number,
  toVersion: number,
  migrations: Array<{ version: number; up: (db: IDBPDatabase<LinguareadDB>) => Promise<void> }>
): Promise<void> {
  try {
    const db = await openDatabase();
    for (const migration of migrations) {
      if (migration.version > fromVersion && migration.version <= toVersion) {
        await migration.up(db);
      }
    }
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  }
}

export default {
  openDatabase,
  closeDatabase,
  getAll,
  getById,
  put,
  deleteById,
  clearStore,
  count,
  getByIndex,
  searchStore,
  putAll,
  deleteAll,
  migrateDatabase,
};
