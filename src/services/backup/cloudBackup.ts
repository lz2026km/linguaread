import { APP_VERSION } from '../../constants/version';

interface BackupConfig {
  endpoint?: string;
  maxBackups?: number;
  autoBackupInterval?: number;
  encryptionKey?: string;
}

interface BackupMetadata {
  id: string;
  timestamp: string;
  version: string;
  size: number;
  checksum: string;
  dataTypes: string[];
  deviceInfo: string;
}

interface BackupData {
  metadata: BackupMetadata;
  data: Record<string, unknown>;
}

type BackupListener = (status: BackupStatus) => void;

interface BackupStatus {
  isBackingUp: boolean;
  isRestoring: boolean;
  lastBackupTime: string | null;
  lastRestoreTime: string | null;
  backupCount: number;
  error: string | null;
  progress: number;
}

const STORAGE_KEY = 'linguaread_backups';
const DATA_TYPES = ['vocabulary', 'settings', 'bookmarks', 'notes', 'quizHistory', 'favorites'];

let config: Required<BackupConfig> = {
  endpoint: '/api/backup',
  maxBackups: 5,
  autoBackupInterval: 3600000,
  encryptionKey: '',
};

let listeners: BackupListener[] = [];
let autoBackupTimer: ReturnType<typeof setInterval> | null = null;

function notifyListeners(status: Partial<BackupStatus>): void {
  const currentStatus = getBackupStatus();
  listeners.forEach((listener) => listener({ ...currentStatus, ...status }));
}

function generateChecksum(data: string): string {
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = ((hash << 5) - hash + char) | 0;
  }
  return Math.abs(hash).toString(16);
}

function getDeviceInfo(): string {
  return JSON.stringify({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
  });
}

async function encryptData(data: string, key: string): Promise<string> {
  if (!key) return data;

  try {
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(data);
    const keyBuffer = encoder.encode(key.padEnd(32, '\0').slice(0, 32));

    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyBuffer,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt']
    );

    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      cryptoKey,
      dataBuffer
    );

    return btoa(String.fromCharCode(...iv, ...new Uint8Array(encrypted)));
  } catch {
    return data;
  }
}

async function decryptData(data: string, key: string): Promise<string> {
  if (!key) return data;

  try {
    const binary = atob(data);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const iv = bytes.slice(0, 12);
    const encrypted = bytes.slice(12);

    const encoder = new TextEncoder();
    const keyBuffer = encoder.encode(key.padEnd(32, '\0').slice(0, 32));

    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyBuffer,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt']
    );

    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      cryptoKey,
      encrypted
    );

    return new TextDecoder().decode(decrypted);
  } catch {
    return data;
  }
}

export function initCloudBackup(userConfig?: Partial<BackupConfig>): void {
  if (userConfig) {
    config = { ...config, ...userConfig };
  }

  if (config.autoBackupInterval > 0) {
    autoBackupTimer = setInterval(() => {
      if (navigator.onLine) {
        // createBackup reports its own failures to status listeners; log only
        // unexpected rejections so a broken scheduler is still discoverable.
        createBackup().catch((error: unknown) => {
          console.warn('[cloudBackup] Scheduled backup rejected:', error);
        });
      }
    }, config.autoBackupInterval);
  }
}

export async function createBackup(): Promise<BackupMetadata | null> {
  notifyListeners({ isBackingUp: true, error: null, progress: 0 });

  try {
    const data: Record<string, unknown> = {};
    for (const type of DATA_TYPES) {
      const stored = localStorage.getItem(`linguaread_${type}`);
      if (stored) {
        data[type] = JSON.parse(stored);
      }
      notifyListeners({ progress: DATA_TYPES.indexOf(type) / DATA_TYPES.length * 50 });
    }

    const dataString = JSON.stringify(data);
    const checksum = generateChecksum(dataString);

    const metadata: BackupMetadata = {
      id: `backup_${Date.now()}`,
      timestamp: new Date().toISOString(),
      version: APP_VERSION,
      size: dataString.length,
      checksum,
      dataTypes: Object.keys(data),
      deviceInfo: getDeviceInfo(),
    };

    const backupData: BackupData = { metadata, data };

    if (config.endpoint) {
      const encrypted = await encryptData(JSON.stringify(backupData), config.encryptionKey);
      notifyListeners({ progress: 75 });

      const res = await fetch(config.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ backup: encrypted }),
      });

      if (!res.ok) throw new Error('Backup upload failed');
    }

    const localBackups = getLocalBackups();
    localBackups.unshift(metadata);
    const trimmedBackups = localBackups.slice(0, config.maxBackups);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedBackups));

    localStorage.setItem(`${STORAGE_KEY}_${metadata.id}`, JSON.stringify(backupData));

    notifyListeners({
      isBackingUp: false,
      lastBackupTime: metadata.timestamp,
      backupCount: trimmedBackups.length,
      progress: 100,
    });

    return metadata;
  } catch (error) {
    notifyListeners({
      isBackingUp: false,
      error: (error as Error).message,
      progress: 0,
    });
    return null;
  }
}

export async function restoreBackup(backupId: string): Promise<boolean> {
  notifyListeners({ isRestoring: true, error: null, progress: 0 });

  try {
    let backupData: BackupData | null = null;

    if (config.endpoint) {
      const res = await fetch(`${config.endpoint}/${backupId}`);
      if (res.ok) {
        const { backup: encrypted } = await res.json();
        const decrypted = await decryptData(encrypted, config.encryptionKey);
        backupData = JSON.parse(decrypted);
      }
    }

    if (!backupData) {
      const localData = localStorage.getItem(`${STORAGE_KEY}_${backupId}`);
      if (localData) {
        backupData = JSON.parse(localData);
      }
    }

    if (!backupData) throw new Error('Backup not found');

    const dataString = JSON.stringify(backupData.data);
    const checksum = generateChecksum(dataString);
    if (checksum !== backupData.metadata.checksum) {
      throw new Error('Backup integrity check failed');
    }

    const types = Object.keys(backupData.data);
    for (let i = 0; i < types.length; i++) {
      const type = types[i];
      const value = backupData.data[type];
      localStorage.setItem(`linguaread_${type}`, JSON.stringify(value));
      notifyListeners({ progress: ((i + 1) / types.length) * 100 });
    }

    notifyListeners({
      isRestoring: false,
      lastRestoreTime: new Date().toISOString(),
      progress: 100,
    });

    return true;
  } catch (error) {
    notifyListeners({
      isRestoring: false,
      error: (error as Error).message,
      progress: 0,
    });
    return false;
  }
}

function getLocalBackups(): BackupMetadata[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function listBackups(): BackupMetadata[] {
  return getLocalBackups();
}

export function deleteBackup(backupId: string): void {
  const backups = getLocalBackups().filter((b) => b.id !== backupId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(backups));
  localStorage.removeItem(`${STORAGE_KEY}_${backupId}`);
}

export function onBackupStatusChange(listener: BackupListener): () => void {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

export function getBackupStatus(): BackupStatus {
  const backups = getLocalBackups();
  return {
    isBackingUp: false,
    isRestoring: false,
    lastBackupTime: backups[0]?.timestamp || null,
    lastRestoreTime: null,
    backupCount: backups.length,
    error: null,
    progress: 0,
  };
}

export function destroyCloudBackup(): void {
  if (autoBackupTimer) clearInterval(autoBackupTimer);
  autoBackupTimer = null;
}

export default {
  initCloudBackup,
  createBackup,
  restoreBackup,
  listBackups,
  deleteBackup,
  onBackupStatusChange,
  getBackupStatus,
  destroyCloudBackup,
};
