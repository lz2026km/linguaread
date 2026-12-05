import Button from '../../components/ui/Button';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Bell } from 'lucide-react';
import Header from '../../components/Header';
import PageContainer from '../../components/ui/PageContainer';
import PageHeader from '../../components/ui/PageHeader';
import { useToast } from '../../components/ui/useToast';
import {
  configureNotificationSettings,
  getNotificationPreferences,
  saveNotificationPreferences,
  type NotificationPreferences,
} from '../../services/notifications';

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

const META: Record<string, { label: string; description: string }> = {
  lessons: { label: 'Lesson Reminders', description: 'Get reminded before scheduled lessons' },
  goals: { label: 'Goal Progress', description: 'Updates on your goal progress' },
  streak: { label: 'Streak Reminders', description: 'Reminders to maintain your learning streak' },
  achievements: { label: 'Achievements', description: 'When you earn new badges or achievements' },
  messages: { label: 'New Messages', description: 'Notifications for new chat messages' },
  tutors: { label: 'Tutor Responses', description: 'When a tutor responds to your message' },
  promotions: { label: 'Promotions', description: 'Special offers and discounts' },
  newsletter: { label: 'Newsletter', description: 'Weekly learning tips and updates' },
};

function toSettings(prefs: NotificationPreferences): NotificationSetting[] {
  return prefs.settings.map((entry) => ({
    id: entry.id,
    enabled: entry.enabled,
    label: META[entry.id]?.label ?? entry.id,
    description: META[entry.id]?.description ?? '',
  }));
}

export default function NotificationSettingsPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [prefs, setPrefs] = useState<NotificationPreferences>(getNotificationPreferences);
  const [settings, setSettings] = useState<NotificationSetting[]>(() => toSettings(prefs));

  useEffect(() => {
    // getNotificationPreferences() repairs corrupt storage with sanitized
    // defaults, so there is no separate "load error" path anymore.
    configureNotificationSettings();
  }, []);

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const handleSave = () => {
    const next: NotificationPreferences = {
      ...prefs,
      settings: settings.map((s) => ({
        id: s.id as NotificationPreferences['settings'][number]['id'],
        enabled: s.enabled,
      })),
    };
    try {
      saveNotificationPreferences(next);
      setPrefs(next);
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
          {settings.map(setting => (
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

        {/* Reminder time */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.notifications.reminderTime', 'Reminder time')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{t('settings.notifications.reminderTimeDesc', 'When your daily reminder should fire')}</p>
            </div>
            <input
              type="time"
              value={prefs.reminderTime}
              onChange={(e) => setPrefs(prev => ({ ...prev, reminderTime: e.target.value }))}
              aria-label={t('settings.notifications.reminderTime', 'Reminder time')}
              className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white text-sm focus:outline-none"
            />
          </div>
        </div>

        {/* Quiet Hours */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.notifications.quietHours', 'Quiet Hours')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{t('settings.notifications.quietHoursDesc', 'Pause notifications during specific hours')}</p>
            </div>
            <Button variant="ghost"
              onClick={() => setPrefs(prev => ({
                ...prev,
                quietHours: { ...prev.quietHours, enabled: !prev.quietHours.enabled },
              }))}
              role="switch"
              aria-checked={prefs.quietHours.enabled}
              aria-label={t('settings.notifications.quietHours', 'Quiet Hours')}
              className={`w-12 h-6 !px-0 rounded-full transition-colors ${prefs.quietHours.enabled ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-white/20'}`}
            >
              <motion.div
                animate={{ x: prefs.quietHours.enabled ? 24 : 2 }}
                className="w-5 h-5 bg-white rounded-full"
              />
            </Button>
          </div>

          {prefs.quietHours.enabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center gap-4"
            >
              <div>
                <label className="text-xs text-gray-500 dark:text-gray-300 block mb-1">{t('settings.notifications.quietFrom', 'From')}</label>
                <input
                  type="time"
                  value={prefs.quietHours.start}
                  onChange={(e) => setPrefs(prev => ({
                    ...prev,
                    quietHours: { ...prev.quietHours, start: e.target.value },
                  }))}
                  className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 dark:text-gray-300 block mb-1">{t('settings.notifications.quietTo', 'To')}</label>
                <input
                  type="time"
                  value={prefs.quietHours.end}
                  onChange={(e) => setPrefs(prev => ({
                    ...prev,
                    quietHours: { ...prev.quietHours, end: e.target.value },
                  }))}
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
