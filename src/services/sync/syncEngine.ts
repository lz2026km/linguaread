const DB_NAME = 'linguaread-sync';
const DB_VERSION = 1;
const META_STORE = 'sync-meta';
const DATA_STORE = 'sync-data';

interface SyncManifest {
  lastSyncTime: string | null;
  syncVersion: number;
  entries: SyncEntry[];
}

interface SyncEntry {
  key: string;
  namespace: string;
  lastModified: string;
  checksum: string;
}

interface SyncStatus {
  lastSyncTime: string | null;
  pendingChanges: number;
  syncInProgress: boolean;
  lastError: string | null;
}

let dbInstance: IDBDatabase | null = null;

async function openDB(): Promise<IDBDatabase> {
  if (dbInstance) return Promise.resolve(dbInstance);

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(META_STORE)) {
        db.createObjectStore(META_STORE, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(DATA_STORE)) {
        db.createObjectStore(DATA_STORE, { keyPath: 'key' });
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

function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash).toString(36);
}

function getAllLocalStorageEntries(): { key: string; value: string; namespace: string }[] {
  const entries: { key: string; value: string; namespace: string }[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key) {
      const value = localStorage.getItem(key) || '';
      const parts = key.split('-');
      const namespace = parts.length > 1 ? parts[0] : 'root';
      entries.push({ key, value, namespace });
    }
  }
  return entries;
}

async function getSyncManifest(): Promise<SyncManifest> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(META_STORE, 'readonly');
      const store = tx.objectStore(META_STORE);
      const request = store.get('manifest');
      request.onsuccess = () => {
        resolve(request.result?.value || { lastSyncTime: null, syncVersion: 1, entries: [] });
      };
      request.onerror = () => reject(request.error);
    });
  } catch {
    return { lastSyncTime: null, syncVersion: 1, entries: [] };
  }
}

async function saveSyncManifest(manifest: SyncManifest): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(META_STORE, 'readwrite');
    const store = tx.objectStore(META_STORE);
    store.put({ key: 'manifest', value: manifest });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function saveData(key: string, data: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DATA_STORE, 'readwrite');
    const store = tx.objectStore(DATA_STORE);
    store.put({ key, data, syncedAt: new Date().toISOString() });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getData(key: string): Promise<string | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DATA_STORE, 'readonly');
    const store = tx.objectStore(DATA_STORE);
    const request = store.get(key);
    request.onsuccess = () => resolve(request.result?.data || null);
    request.onerror = () => reject(request.error);
  });
}

export async function performFullSync(): Promise<SyncStatus> {
  const status: SyncStatus = {
    lastSyncTime: null,
    pendingChanges: 0,
    syncInProgress: true,
    lastError: null,
  };

  try {
    const entries = getAllLocalStorageEntries();
    const manifest = await getSyncManifest();

    const existingMap = new Map(manifest.entries.map((e) => [e.key, e]));
    let changedCount = 0;

    for (const entry of entries) {
      const checksum = simpleHash(entry.value);
      const existing = existingMap.get(entry.key);

      if (!existing || existing.checksum !== checksum) {
        await saveData(entry.key, entry.value);
        changedCount++;
      }

      existingMap.set(entry.key, {
        key: entry.key,
        namespace: entry.namespace,
        lastModified: new Date().toISOString(),
        checksum,
      });
    }

    const newManifest: SyncManifest = {
      lastSyncTime: new Date().toISOString(),
      syncVersion: manifest.syncVersion + 1,
      entries: Array.from(existingMap.values()),
    };

    await saveSyncManifest(newManifest);

    status.lastSyncTime = newManifest.lastSyncTime;
    status.pendingChanges = changedCount;
    status.syncInProgress = false;
  } catch (error) {
    status.syncInProgress = false;
    status.lastError = error instanceof Error ? error.message : 'Unknown error';
  }

  return status;
}

export async function performIncrementalSync(): Promise<SyncStatus> {
  const status: SyncStatus = {
    lastSyncTime: null,
    pendingChanges: 0,
    syncInProgress: true,
    lastError: null,
  };

  try {
    const manifest = await getSyncManifest();
    const entries = getAllLocalStorageEntries();
    const existingMap = new Map(manifest.entries.map((e) => [e.key, e]));
    let changedCount = 0;

    for (const entry of entries) {
      const checksum = simpleHash(entry.value);
      const existing = existingMap.get(entry.key);

      if (!existing || existing.checksum !== checksum) {
        await saveData(entry.key, entry.value);
        changedCount++;

        existingMap.set(entry.key, {
          key: entry.key,
          namespace: entry.namespace,
          lastModified: new Date().toISOString(),
          checksum,
        });
      }
    }

    if (changedCount > 0) {
      const newManifest: SyncManifest = {
        lastSyncTime: new Date().toISOString(),
        syncVersion: manifest.syncVersion + 1,
        entries: Array.from(existingMap.values()),
      };
      await saveSyncManifest(newManifest);
      status.lastSyncTime = newManifest.lastSyncTime;
    } else {
      status.lastSyncTime = manifest.lastSyncTime;
    }

    status.pendingChanges = changedCount;
    status.syncInProgress = false;
  } catch (error) {
    status.syncInProgress = false;
    status.lastError = error instanceof Error ? error.message : 'Unknown error';
  }

  return status;
}

export async function getSyncStatus(): Promise<SyncStatus> {
  try {
    const manifest = await getSyncManifest();
    const entries = getAllLocalStorageEntries();
    const existingMap = new Map(manifest.entries.map((e) => [e.key, e]));

    let pending = 0;
    for (const entry of entries) {
      const checksum = simpleHash(entry.value);
      const existing = existingMap.get(entry.key);
      if (!existing || existing.checksum !== checksum) {
        pending++;
      }
    }

    return {
      lastSyncTime: manifest.lastSyncTime,
      pendingChanges: pending,
      syncInProgress: false,
      lastError: null,
    };
  } catch {
    return {
      lastSyncTime: null,
      pendingChanges: 0,
      syncInProgress: false,
      lastError: null,
    };
  }
}

export async function restoreFromBackup(): Promise<number> {
  try {
    const db = await openDB();
    const keys = await new Promise<IDBValidKey[]>((resolve, reject) => {
      const tx = db.transaction(DATA_STORE, 'readonly');
      const store = tx.objectStore(DATA_STORE);
      const request = store.getAllKeys();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    let restored = 0;
    for (const key of keys) {
      const keyStr = String(key);
      const data = await getData(keyStr);
      if (data !== null && localStorage.getItem(keyStr) === null) {
        localStorage.setItem(keyStr, data);
        restored++;
      }
    }

    return restored;
  } catch {
    return 0;
  }
}

export async function clearSyncData(): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([META_STORE, DATA_STORE], 'readwrite');
    tx.objectStore(META_STORE).clear();
    tx.objectStore(DATA_STORE).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
