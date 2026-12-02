import Button from '../../components/ui/Button';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Bell } from 'lucide-react';
import Header from '../../components/Header';
import PageContainer from '../../components/ui/PageContainer';
import PageHeader from '../../components/ui/PageHeader';
import { useToast } from '../../components/ui/useToast';
import { configureNotificationSettings } from '../../services/notifications';

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

const STORAGE_KEY = 'linguaread_notification_settings';

const DEFAULT_SETTINGS: NotificationSetting[] = [
  { id: 'lessons', label: 'Lesson Reminders', description: 'Get reminded before scheduled lessons', enabled: true },
  { id: 'goals', label: 'Goal Progress', description: 'Updates on your goal progress', enabled: true },
  { id: 'streak', label: 'Streak Reminders', description: 'Reminders to maintain your learning streak', enabled: true },
  { id: 'messages', label: 'New Messages', description: 'Notifications for new chat messages', enabled: true },
  { id: 'tutors', label: 'Tutor Responses', description: 'When a tutor responds to your message', enabled: true },
  { id: 'achievements', label: 'Achievements', description: 'When you earn new badges or achievements', enabled: false },
  { id: 'promotions', label: 'Promotions', description: 'Special offers and discounts', enabled: false },
  { id: 'newsletter', label: 'Newsletter', description: 'Weekly learning tips and updates', enabled: false },
];

interface SavedPrefs {
  settings: NotificationSetting[];
  quietHoursEnabled: boolean;
  quietStart: string;
  quietEnd: string;
}

let prefsLoadFailed = false;

function loadPrefs(): SavedPrefs {
  const fallback: SavedPrefs = {
    settings: DEFAULT_SETTINGS,
    quietHoursEnabled: false,
    quietStart: '22:00',
    quietEnd: '07:00',
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<SavedPrefs>;
      return {
        settings: Array.isArray(saved.settings)
          ? DEFAULT_SETTINGS.map((def) => ({
              ...def,
              enabled: saved.settings!.find((s) => s.id === def.id)?.enabled ?? def.enabled,
            }))
          : fallback.settings,
        quietHoursEnabled: saved.quietHoursEnabled ?? fallback.quietHoursEnabled,
        quietStart: saved.quietStart ?? fallback.quietStart,
        quietEnd: saved.quietEnd ?? fallback.quietEnd,
      };
    }
  } catch (error) {
    console.error('[NotificationSettings] Corrupt saved preferences, using defaults:', error);
    prefsLoadFailed = true;
  }
  return fallback;
}

export default function NotificationSettingsPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [prefs, setPrefs] = useState<SavedPrefs>(loadPrefs);

  useEffect(() => {
    // Apply persisted preferences on mount and surface corrupt saved data.
    configureNotificationSettings();
    if (prefsLoadFailed) {
      prefsLoadFailed = false;
      toast({
        description: t('settings.notifications.loadError', '已保存的通知设置损坏，已恢复默认值'),
        variant: 'warning',
      });
    }
  }, [toast, t]);

  const toggleSetting = (id: string) => {
    setPrefs((prev) => ({
      ...prev,
      settings: prev.settings.map((s) => s.id === id ? { ...s, enabled: !s.enabled } : s),
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      // The dispatcher now reads these preferences and honours quiet hours.
      configureNotificationSettings();
      toast({ description: t('settings.notifications.saved', 'Notification settings saved'), variant: 'success' });
    } catch (error) {
      console.error('[NotificationSettings] Save failed:', error);
      toast({ description: t('settings.notifications.saveError', 'Could not save notification settings'), variant: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title={t('settings.notificationsPageTitle', '通知设置')} />

      <PageContainer width="default" className="space-y-6">
        <PageHeader
          title={t('settings.notifications.title', 'Notification Settings')}
          subtitle={t('settings.notifications.subtitle', '按需开启提醒，专注你的学习节奏')}
          icon={<Bell className="w-5 h-5" />}
        />
        {/* Notification Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-700">
          {prefs.settings.map(setting => (
            <div key={setting.id} className="p-4 flex items-center justify-between">
              <div className="flex-1 mr-4">
                <p className="font-medium text-gray-800 dark:text-white text-sm">{setting.label}</p>
                <p className="text-xs text-gray-500 dark:text-gray-300">{setting.description}</p>
              </div>
              <Button variant="ghost"
                onClick={() => toggleSetting(setting.id)}
                role="switch"
                aria-checked={setting.enabled}
                aria-label={setting.label}
                className={`w-12 h-6 !px-0 rounded-full transition-colors flex-shrink-0 ${
                  setting.enabled ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-white/20'
                }`}
              >
                <motion.div
                  animate={{ x: setting.enabled ? 24 : 2 }}
                  className="w-5 h-5 bg-white rounded-full"
                />
              </Button>
            </div>
          ))}
        </div>

        {/* Quiet Hours */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.notifications.quietHours', 'Quiet Hours')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{t('settings.notifications.quietHoursDesc', 'Pause notifications during specific hours')}</p>
            </div>
            <Button variant="ghost"
              onClick={() => setPrefs(prev => ({ ...prev, quietHoursEnabled: !prev.quietHoursEnabled }))}
              role="switch"
              aria-checked={prefs.quietHoursEnabled}
              aria-label={t('settings.notifications.quietHours', 'Quiet Hours')}
              className={`w-12 h-6 !px-0 rounded-full transition-colors ${prefs.quietHoursEnabled ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-white/20'}`}
            >
              <motion.div
                animate={{ x: prefs.quietHoursEnabled ? 24 : 2 }}
                className="w-5 h-5 bg-white rounded-full"
              />
            </Button>
          </div>

          {prefs.quietHoursEnabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center gap-4"
            >
              <div>
                <label className="text-xs text-gray-500 dark:text-gray-300 block mb-1">From</label>
                <input
                  type="time"
                  value={prefs.quietStart}
                  onChange={(e) => setPrefs(prev => ({ ...prev, quietStart: e.target.value }))}
                  className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 dark:text-gray-300 block mb-1">To</label>
                <input
                  type="time"
                  value={prefs.quietEnd}
                  onChange={(e) => setPrefs(prev => ({ ...prev, quietEnd: e.target.value }))}
                  className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white text-sm focus:outline-none"
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Save */}
        <Button variant="ghost" size="lg" fullWidth className="rounded-xl" onClick={handleSave}>
          {t('settings.notifications.save', 'Save Changes')}
        </Button>
      </PageContainer>
    </div>
  );
}
