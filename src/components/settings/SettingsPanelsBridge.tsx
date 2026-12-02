/**
 * Settings panels bridge.
 *
 * SettingsPage is owned by the interaction workstream. Import
 * `<SettingsPanelsBridge />` in SettingsPage (or in the routed settings
 * sub-pages) to mount the four standalone settings panels. Storage keys are
 * consolidated here so they match the routed settings pages.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { useToast } from '../ui/useToast';
import AccessibilitySettings from './AccessibilitySettings';
import CacheSettings from './CacheSettings';
import NotificationSettings from './NotificationSettings';
import PrivacySettings from './PrivacySettings';
import { clearAllCache } from '../../services/cache/articleCache';
import { clearCache as clearAudioCache } from '../../services/audio/audioCache';
import { configureNotificationSettings } from '../../services/notifications';

const ACCESSIBILITY_KEY = 'linguaread_accessibility_settings';
const PRIVACY_KEY = 'linguaread_privacy_settings';
const NOTIFICATIONS_KEY = 'linguaread_notification_prefs';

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
type PrivacyState = { analyticsOptIn: boolean; cookiePreferences: string; dataRetentionDays: number };
type NotificationState = { dailyReminder: boolean; reminderTime: string; achievementNotifications: boolean; studyReminder: boolean; weeklyReport: boolean };

const SettingsPanelsBridge: React.FC<SettingsPanelsBridgeProps> = ({ compact = true }) => {
  const { toast } = useToast();
  const [accessibility, setAccessibility] = useState<AccessibilityState>(() => read(ACCESSIBILITY_KEY, {
    fontSize: 16, lineHeight: 1.6, reducedMotion: false, highContrast: false, screenReaderMode: false,
  }));
  const [privacy, setPrivacy] = useState<PrivacyState>(() => read(PRIVACY_KEY, {
    analyticsOptIn: false, cookiePreferences: 'necessary', dataRetentionDays: 90,
  }));
  const [notifications, setNotifications] = useState<NotificationState>(() => read(NOTIFICATIONS_KEY, {
    dailyReminder: true, reminderTime: '09:00', achievementNotifications: true,
    studyReminder: true, weeklyReport: false,
  }));

  useEffect(() => {
    const notify = (description: string) => toast({ description, variant: 'warning' });
    if (storageErrorPending) {
      storageErrorPending = false;
      notify('部分设置读取失败，已使用默认值');
    }
    const onSaveError = () => notify('设置保存失败，请检查浏览器存储权限');
    window.addEventListener('linguaread-settings-save-error', onSaveError);
    return () => window.removeEventListener('linguaread-settings-save-error', onSaveError);
  }, [toast]);

  const saveAccessibility = useCallback((next: AccessibilityState) => {
    setAccessibility(next); save(ACCESSIBILITY_KEY, next);
  }, []);
  const savePrivacy = useCallback((next: PrivacyState) => {
    setPrivacy(next); save(PRIVACY_KEY, next);
  }, []);
  const saveNotifications = useCallback((next: NotificationState) => {
    setNotifications(next);
    save(NOTIFICATIONS_KEY, next);
    // Map the compact panel onto the dispatcher's preference format so these
    // toggles have a real effect instead of being write-only state.
    save('linguaread_notification_settings', {
      settings: [
        { id: 'lessons', enabled: next.dailyReminder },
        { id: 'streak', enabled: next.studyReminder },
        { id: 'achievements', enabled: next.achievementNotifications },
        { id: 'goals', enabled: next.weeklyReport },
        { id: 'messages', enabled: true },
        { id: 'tutors', enabled: true },
        { id: 'promotions', enabled: false },
        { id: 'newsletter', enabled: false },
      ],
      quietHoursEnabled: false,
      quietStart: '22:00',
      quietEnd: '07:00',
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
      {panel('Accessibility', <AccessibilitySettings settings={accessibility} onSave={saveAccessibility} />)}
      {panel('Privacy', <PrivacySettings settings={privacy} onSave={savePrivacy}
        onDeleteAccount={() => {
          // Deletion is intentionally routed to the dedicated danger-zone page.
          window.location.assign('/settings/account');
        }} />)}
      {panel('Notifications', <NotificationSettings settings={notifications} onSave={saveNotifications} />)}
      {panel('Cache & data', <CacheSettings
        onClearArticleCache={() => {
          void clearAllCache().then(() => toast({ description: '文章缓存已清除', variant: 'success' }))
            .catch((error) => {
              console.error('[SettingsPanelsBridge] Article cache clear failed:', error);
              toast({ description: '文章缓存清除失败', variant: 'error' });
            });
        }}
        onClearAudioCache={() => {
          void clearAudioCache().then(() => toast({ description: '音频缓存已清除', variant: 'success' }))
            .catch((error) => {
              console.error('[SettingsPanelsBridge] Audio cache clear failed:', error);
              toast({ description: '音频缓存清除失败', variant: 'error' });
            });
        }}
        onClearAllData={() => {
          void clearAllCache().then(() => toast({ description: '本地缓存已清除', variant: 'success' }))
            .catch((error) => {
              console.error('[SettingsPanelsBridge] Cache clear failed:', error);
              toast({ description: '本地缓存清除失败', variant: 'error' });
            });
        }}
      />)}
    </div>
  );
};

export default SettingsPanelsBridge;
