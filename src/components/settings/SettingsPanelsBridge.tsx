import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from '../ui/useToast';
import AccessibilitySettings from './AccessibilitySettings';
import CacheSettings from './CacheSettings';
import NotificationSettings from './NotificationSettings';
import { clearAllCache } from '../../services/cache/articleCache';
import { clearCache as clearAudioCache } from '../../services/audio/audioCache';
import {
  configureNotificationSettings,
  getNotificationPreferences,
  saveNotificationPreferences,
} from '../../services/notifications';
import { authService } from '../../services/auth/authService';

const A11Y_KEY = 'linguaread_a11y';
const HIGH_CONTRAST_KEY = 'linguaread_high_contrast';
const SCREEN_READER_KEY = 'linguaread_screen_reader_enabled';

let storageErrorPending = false;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch (error) {
    console.error(`[SettingsPanelsBridge] Could not read ${key}:`, error);
    storageErrorPending = true;
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`[SettingsPanelsBridge] Could not save ${key}:`, error);
    window.dispatchEvent(new CustomEvent('linguaread-settings-save-error'));
  }
}

interface SettingsPanelsBridgeProps {
  /** Render panels inside collapsed <details> blocks to keep SettingsPage compact. */
  compact?: boolean;
}

type AccessibilityState = { fontSize: number; lineHeight: number; reducedMotion: boolean; highContrast: boolean; screenReaderMode: boolean };
type NotificationState = { dailyReminder: boolean; reminderTime: string; achievementNotifications: boolean; studyReminder: boolean; weeklyReport: boolean };

const SettingsPanelsBridge: React.FC<SettingsPanelsBridgeProps> = ({ compact = true }) => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [accessibility, setAccessibility] = useState<AccessibilityState>(() => {
    const base = read(A11Y_KEY, { fontSize: 16, lineHeight: 1.6 });
    const flag = (key: string) => {
      try {
        return localStorage.getItem(key) === 'true';
      } catch {
        return false;
      }
    };
    return {
      fontSize: base.fontSize,
      lineHeight: base.lineHeight,
      reducedMotion: document.documentElement.classList.contains('reduce-motion'),
      highContrast: flag(HIGH_CONTRAST_KEY),
      screenReaderMode: flag(SCREEN_READER_KEY),
    };
  });
  const [notifications, setNotifications] = useState<NotificationState>(() => {
    const prefs = getNotificationPreferences();
    const enabled = (id: string) => prefs.settings.find((s) => s.id === id)?.enabled ?? false;
    return {
      dailyReminder: enabled('lessons'),
      reminderTime: prefs.reminderTime,
      achievementNotifications: enabled('achievements'),
      studyReminder: enabled('streak'),
      weeklyReport: enabled('goals'),
    };
  });

  useEffect(() => {
    const notify = (description: string) => toast({ description, variant: 'warning' });
    if (storageErrorPending) {
      storageErrorPending = false;
      notify(t('settings.panels.storageReadError', '部分设置读取失败，已使用默认值'));
    }
    const onSaveError = () => notify(t('settings.panels.storageSaveError', '设置保存失败，请检查浏览器存储权限'));
    window.addEventListener('linguaread-settings-save-error', onSaveError);
    return () => window.removeEventListener('linguaread-settings-save-error', onSaveError);
  }, [toast, t]);

  const saveAccessibility = useCallback((next: AccessibilityState) => {
    setAccessibility(next);
    // Route the panel to keys/attributes that actually have consumers.
    save(A11Y_KEY, { fontSize: next.fontSize, lineHeight: next.lineHeight });
    save(HIGH_CONTRAST_KEY, next.highContrast);
    save(SCREEN_READER_KEY, next.screenReaderMode);
    document.documentElement.style.fontSize = `${next.fontSize}px`;
    document.documentElement.style.lineHeight = `${next.lineHeight}`;
    document.documentElement.classList.toggle('high-contrast', next.highContrast);
    document.documentElement.classList.toggle('reduce-motion', next.reducedMotion);
    document.documentElement.setAttribute('data-screen-reader', String(next.screenReaderMode));
    try {
      const raw = localStorage.getItem('linguaread_appearance');
      const appearance = raw ? JSON.parse(raw) as Record<string, unknown> : {};
      localStorage.setItem('linguaread_appearance', JSON.stringify({ ...appearance, animations: !next.reducedMotion }));
      window.dispatchEvent(new CustomEvent('linguaread-appearance-change'));
    } catch (error) {
      console.error('[SettingsPanelsBridge] Could not sync animation preference:', error);
    }
  }, []);

  const saveNotifications = useCallback((next: NotificationState) => {
    setNotifications(next);
    const current = getNotificationPreferences();
    const map: Record<string, boolean> = {
      lessons: next.dailyReminder,
      goals: next.weeklyReport,
      streak: next.studyReminder,
      achievements: next.achievementNotifications,
    };
    saveNotificationPreferences({
      ...current,
      reminderTime: next.reminderTime || current.reminderTime,
      settings: current.settings.map((entry) => ({
        ...entry,
        enabled: map[entry.id] ?? entry.enabled,
      })),
    });
    configureNotificationSettings();
  }, []);

  const panel = (title: string, node: React.ReactNode) => compact ? (
    <details className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
      <summary className="cursor-pointer text-sm font-semibold text-gray-900 dark:text-white">{title}</summary>
      <div className="mt-3">{node}</div>
    </details>
  ) : <section>{node}</section>;

  return (
    <div data-testid="settings-panels-bridge" className="space-y-3">
      {panel(t('settings.panels.accessibility', '无障碍设置'), <AccessibilitySettings settings={accessibility} onSave={saveAccessibility} />)}
      {panel(t('settings.panels.notifications', '通知设置'), <NotificationSettings settings={notifications} onSave={saveNotifications} />)}
      {panel(t('settings.panels.cacheData', '缓存与数据'), <CacheSettings
        onClearArticleCache={() => {
          void clearAllCache().then(() => toast({ description: t('settings.panels.articleCacheCleared', '文章缓存已清空'), variant: 'success' }))
            .catch((error) => {
              console.error('[SettingsPanelsBridge] Article cache clear failed:', error);
              toast({ description: t('settings.panels.articleCacheError', '文章缓存清除失败'), variant: 'error' });
            });
        }}
        onClearAudioCache={() => {
          void clearAudioCache().then(() => toast({ description: t('settings.panels.audioCacheCleared', '音频缓存已清空'), variant: 'success' }))
            .catch((error) => {
              console.error('[SettingsPanelsBridge] Audio cache clear failed:', error);
              toast({ description: t('settings.panels.audioCacheError', '音频缓存清除失败'), variant: 'error' });
            });
        }}
        onClearAllData={() => {
          try {
            // Match the "all your data" promise: remove every app-owned key
            // (prefixed and legacy non-prefixed ones) and end the session.
            const appKeys: string[] = [];
            for (let i = 0; i < localStorage.length; i++) {
              const key = localStorage.key(i);
              if (!key) continue;
              if (key.startsWith('linguaread_') || key === 'darkMode' || key === 'language' || key === 'i18nextLng') {
                appKeys.push(key);
              }
            }
            authService.logout();
            appKeys.forEach((key) => localStorage.removeItem(key));
            window.dispatchEvent(new CustomEvent('linguaread-data-cleared'));
            toast({ description: t('settings.panels.allDataCleared', '本地数据已全部清除'), variant: 'success' });
            window.location.assign('/landing');
          } catch (error) {
            console.error('[SettingsPanelsBridge] Clear-all failed:', error);
            toast({ description: t('settings.panels.clearAllError', '本地数据清除失败'), variant: 'error' });
          }
        }}
      />)}
    </div>
  );
};

export default SettingsPanelsBridge;
