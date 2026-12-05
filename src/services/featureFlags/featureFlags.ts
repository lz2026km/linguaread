type FeatureFlag = boolean | string | number;

interface FeatureFlagsConfig {
  flags: Record<string, FeatureFlag>;
  remoteUrl?: string;
  refreshInterval?: number;
  userId?: string;
}

interface FlagOverride {
  flag: string;
  value: FeatureFlag;
  expiresAt?: number;
}

const STORAGE_KEY = 'linguaread_feature_flags';
const OVERRIDE_KEY = 'linguaread_flag_overrides';

/**
 * Seeded definitions so the settings toggle list is never empty. Stored
 * values / overrides / remote flags all take precedence over these defaults.
 */
export const DEFAULT_FLAG_DEFINITIONS: Record<string, FeatureFlag> = {
  reading: true,
  listening: true,
  speaking: true,
  aiTutor: true,
  offlineMode: true,
  newReader: true,
  analytics: false,
  betaFeatures: false,
};

let currentFlags: Record<string, FeatureFlag> = {};
let refreshTimer: ReturnType<typeof setInterval> | null = null;

function loadLocalFlags(): Record<string, FeatureFlag> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLocalFlags(flags: Record<string, FeatureFlag>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(flags));
  } catch (error) {
   console.warn('[featureFlags.ts] Ignored error:', error);
 }
}

function loadOverrides(): FlagOverride[] {
  try {
    const raw = localStorage.getItem(OVERRIDE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveOverrides(overrides: FlagOverride[]): void {
  try {
    localStorage.setItem(OVERRIDE_KEY, JSON.stringify(overrides));
  } catch (error) {
   console.warn('[featureFlags.ts] Ignored error:', error);
 }
}

function applyOverrides(flags: Record<string, FeatureFlag>): Record<string, FeatureFlag> {
  const overrides = loadOverrides();
  const now = Date.now();
  const activeOverrides = overrides.filter((o) => !o.expiresAt || o.expiresAt > now);

  saveOverrides(activeOverrides);

  const result = { ...flags };
  for (const override of activeOverrides) {
    result[override.flag] = override.value;
  }
  return result;
}

export function initFeatureFlags(config: FeatureFlagsConfig): void {
  const localFlags = loadLocalFlags();
  currentFlags = applyOverrides({ ...DEFAULT_FLAG_DEFINITIONS, ...localFlags, ...config.flags });
  saveLocalFlags(currentFlags);

  if (config.remoteUrl) {
    fetchRemoteFlags(config.remoteUrl, config.userId);

    if (config.refreshInterval) {
      refreshTimer = setInterval(() => {
        fetchRemoteFlags(config.remoteUrl!, config.userId);
      }, config.refreshInterval);
    }
  }
}

async function fetchRemoteFlags(url: string, userId?: string): Promise<void> {
  try {
    const fetchUrl = userId ? `${url}?userId=${userId}` : url;
    const res = await fetch(fetchUrl);
    if (!res.ok) return;

    const remoteFlags = await res.json();
    currentFlags = applyOverrides({ ...currentFlags, ...remoteFlags });
    saveLocalFlags(currentFlags);
  } catch (error) {
   console.warn('[featureFlags.ts] Ignored error:', error);
 }
}

export function isFeatureEnabled(flag: string, defaultValue: boolean = false): boolean {
  const value = currentFlags[flag];
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return value === 'true' || value === '1';
  if (typeof value === 'number') return value > 0;
  return defaultValue;
}

export function getFeatureFlag<T extends FeatureFlag>(flag: string, defaultValue: T): T {
  const value = currentFlags[flag];
  if (value === undefined) return defaultValue;
  return value as T;
}

export function setFeatureFlagOverride(flag: string, value: FeatureFlag, expiresAt?: number): void {
  const overrides = loadOverrides();
  const existing = overrides.findIndex((o) => o.flag === flag);

  if (existing >= 0) {
    overrides[existing] = { flag, value, expiresAt };
  } else {
    overrides.push({ flag, value, expiresAt });
  }

  saveOverrides(overrides);
  currentFlags[flag] = value;
}

export function clearFeatureFlagOverride(flag: string): void {
  const overrides = loadOverrides().filter((o) => o.flag !== flag);
  saveOverrides(overrides);
  delete currentFlags[flag];
}

export function getAllFeatureFlags(): Record<string, FeatureFlag> {
  return { ...currentFlags };
}

export function destroyFeatureFlags(): void {
  if (refreshTimer) {
    clearInterval(refreshTimer);
    refreshTimer = null;
  }
}

export function useFeatureFlag(flag: string, defaultValue: boolean = false): boolean {
  return isFeatureEnabled(flag, defaultValue);
}

export function useFeatureFlagValue<T extends FeatureFlag>(flag: string, defaultValue: T): T {
  return getFeatureFlag(flag, defaultValue);
}

export default {
  initFeatureFlags,
  isFeatureEnabled,
  getFeatureFlag,
  setFeatureFlagOverride,
  clearFeatureFlagOverride,
  getAllFeatureFlags,
  destroyFeatureFlags,
  useFeatureFlag,
  useFeatureFlagValue,
};
