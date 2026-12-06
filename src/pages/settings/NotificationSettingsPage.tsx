import Button from '../../components/ui/Button';
import { useEffect, useMemo, useState } from 'react';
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

type NotificationMeta = Record<string, { label: string; description: string }>;

function toSettings(prefs: NotificationPreferences, meta: NotificationMeta): NotificationSetting[] {
  return prefs.settings.map((entry) => ({
    id: entry.id,
    enabled: entry.enabled,
    label: meta[entry.id]?.label ?? entry.id,
    description: meta[entry.id]?.description ?? '',
  }));
}

export default function NotificationSettingsPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [prefs, setPrefs] = useState<NotificationPreferences>(getNotificationPreferences);

  const meta = useMemo<NotificationMeta>(() => ({
    lessons: {
      label: t('settings.notifications.lessonReminders', '课程提醒'),
      description: t('settings.notifications.lessonRemindersDesc', '课程开始前提醒你'),
    },
    goals: {
      label: t('settings.notifications.goalProgress', '目标进度'),
      description: t('settings.notifications.goalProgressDesc', '学习目标进度更新'),
    },
    streak: {
      label: t('settings.notifications.streakReminders', '连续学习提醒'),
      description: t('settings.notifications.streakRemindersDesc', '提醒你保持连续学习'),
    },
    achievements: {
      label: t('settings.notifications.achievements', '成就'),
      description: t('settings.notifications.achievementsDesc', '获得新徽章或成就时通知你'),
    },
    messages: {
      label: t('settings.notifications.newMessages', '新消息'),
      description: t('settings.notifications.newMessagesDesc', '收到新聊天消息时通知你'),
    },
    tutors: {
      label: t('settings.notifications.tutorResponses', '导师回复'),
      description: t('settings.notifications.tutorResponsesDesc', '导师回复你的消息时通知你'),
    },
    promotions: {
      label: t('settings.notifications.promotions', '优惠活动'),
      description: t('settings.notifications.promotionsDesc', '特惠与折扣信息'),
    },
    newsletter: {
      label: t('settings.notifications.newsletter', '每周资讯'),
      description: t('settings.notifications.newsletterDesc', '每周学习技巧与动态'),
    },
  }), [t]);

  const [settings, setSettings] = useState<NotificationSetting[]>(() => toSettings(prefs, meta));

  useEffect(() => {
    // getNotificationPreferences() repairs corrupt storage with sanitized
    // defaults, so there is no separate "load error" path anymore.
    configureNotificationSettings();
  }, []);

  // Re-translate the list when the app language changes, keeping toggles.
  useEffect(() => {
    setSettings((prev) => prev.map((s) => ({
      ...s,
      label: meta[s.id]?.label ?? s.id,
      description: meta[s.id]?.description ?? '',
    })));
  }, [meta]);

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
      toast({ description: t('settings.notifications.saved', '通知设置已保存'), variant: 'success' });
    } catch (error) {
      console.error('[NotificationSettings] Save failed:', error);
      toast({ description: t('settings.notifications.saveError', '通知设置保存失败'), variant: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title={t('settings.notificationsPageTitle', '通知设置')} />

      <PageContainer width="default" className="space-y-6">
        <PageHeader
          title={t('settings.notifications.title', '通知设置')}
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
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.notifications.reminderTime', '提醒时间')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{t('settings.notifications.reminderTimeDesc', '每日提醒的发送时间')}</p>
            </div>
            <input
              type="time"
              value={prefs.reminderTime}
              onChange={(e) => setPrefs(prev => ({ ...prev, reminderTime: e.target.value }))}
              aria-label={t('settings.notifications.reminderTime', '提醒时间')}
              className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white text-sm focus:outline-none"
            />
          </div>
        </div>

        {/* Quiet Hours */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.notifications.quietHours', '免打扰时段')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{t('settings.notifications.quietHoursDesc', '在指定时段暂停通知')}</p>
            </div>
            <Button variant="ghost"
              onClick={() => setPrefs(prev => ({
                ...prev,
                quietHours: { ...prev.quietHours, enabled: !prev.quietHours.enabled },
              }))}
              role="switch"
              aria-checked={prefs.quietHours.enabled}
              aria-label={t('settings.notifications.quietHours', '免打扰时段')}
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
                <label className="text-xs text-gray-500 dark:text-gray-300 block mb-1">{t('settings.notifications.quietFrom', '从')}</label>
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
                <label className="text-xs text-gray-500 dark:text-gray-300 block mb-1">{t('settings.notifications.quietTo', '到')}</label>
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
          {t('settings.notifications.save', '保存更改')}
        </Button>
      </PageContainer>
    </div>
  );
}
