const DB_NAME = 'linguaread-audio-cache';
const DB_VERSION = 1;
const STORE_NAME = 'audio-blobs';
const MAX_ENTRIES = 1000;

interface CacheEntry {
  word: string;
  audioBlob: Blob;
  lastAccessed: number;
  createdAt: number;
}

let dbInstance: IDBDatabase | null = null;

function openDB(): Promise<IDBDatabase> {
  if (dbInstance) return Promise.resolve(dbInstance);

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'word' });
        store.createIndex('lastAccessed', 'lastAccessed', { unique: false });
      }
    };

    request.onsuccess = (event) => {
      dbInstance = (event.target as IDBOpenDBRequest).result;
      resolve(dbInstance);
    };

    request.onerror = (event) => {
      reject((event.target as IDBOpenDBRequest).error);
    };
  });
}

export async function getAudio(word: string): Promise<Blob | null> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(word);

      request.onsuccess = () => {
        const result = request.result as CacheEntry | undefined;
        if (result) {
          result.lastAccessed = Date.now();
          store.put(result);
          resolve(result.audioBlob);
        } else {
          resolve(null);
        }
      };

      request.onerror = () => reject(request.error);
    });
  } catch {
    return null;
  }
}

export async function cacheAudio(word: string, audioBlob: Blob): Promise<void> {
  try {
    const db = await openDB();
    const entry: CacheEntry = {
      word: word.toLowerCase(),
      audioBlob,
      lastAccessed: Date.now(),
      createdAt: Date.now(),
    };

    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(entry);

      const countRequest = store.count();
      countRequest.onsuccess = () => {
        if (countRequest.result > MAX_ENTRIES) {
          const index = store.index('lastAccessed');
          let deleteCount = 0;
          const toDelete = countRequest.result - MAX_ENTRIES + 100;

          const cursorRequest = index.openCursor();
          cursorRequest.onsuccess = (event) => {
            const cursor = (event.target as IDBRequest<IDBCursorWithValue>).result;
            if (cursor && deleteCount < toDelete) {
              cursor.delete();
              deleteCount++;
              cursor.continue();
            }
          };
        }
      };

      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch { /* intentionally empty */ }
}

export async function clearOldAudio(keepDays: number = 30): Promise<number> {
  try {
    const db = await openDB();
    const cutoff = Date.now() - keepDays * 24 * 60 * 60 * 1000;
    let deletedCount = 0;

    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const index = store.index('lastAccessed');

      const cursorRequest = index.openCursor();
      cursorRequest.onsuccess = (event) => {
        const cursor = (event.target as IDBRequest<IDBCursorWithValue>).result;
        if (cursor) {
          const entry = cursor.value as CacheEntry;
          if (entry.lastAccessed < cutoff) {
            cursor.delete();
            deletedCount++;
          }
          cursor.continue();
        }
      };

      tx.oncomplete = () => resolve(deletedCount);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    return 0;
  }
}

export async function getCacheSize(): Promise<number> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.count();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch {
    return 0;
  }
}

export async function clearCache(): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch { /* intentionally empty */ }
}
