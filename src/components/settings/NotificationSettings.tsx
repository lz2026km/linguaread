import React, { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {

  Bell,
  Clock,
  Trophy,
  BookOpen,
  BarChart3,
  Save,
} from 'lucide-react';
import Button from '../ui/Button';

interface NotificationSettingsProps {
  settings: {
    dailyReminder: boolean;
    reminderTime: string;
    achievementNotifications: boolean;
    studyReminder: boolean;
    weeklyReport: boolean;
  };
  onSave: (settings: NotificationSettingsProps['settings']) => void;
}

export default function NotificationSettings({ settings, onSave }: NotificationSettingsProps) {
  const { t } = useTranslation();
  const [localSettings, setLocalSettings] = useState({ ...settings });
  const [saved, setSaved] = useState(false);

  const handleToggle = useCallback((key: keyof typeof localSettings) => {
    setLocalSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  }, []);

  const handleTimeChange = useCallback((time: string) => {
    setLocalSettings((prev) => ({ ...prev, reminderTime: time }));
    setSaved(false);
  }, []);

  const handleSave = useCallback(() => {
    onSave(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [localSettings, onSave]);

  const ToggleSwitch = ({
    enabled,
    onToggle,
  }: {
    enabled: boolean;
    onToggle: () => void;
  }) => (
    <Button variant="ghost"
      onClick={onToggle}
      role="switch"
      aria-checked={enabled}
      className={`relative w-11 h-6 rounded-full transition-colors ${
        enabled ? 'bg-indigo-500' : 'bg-gray-300 dark:bg-gray-600'
      }`}
    >
      <motion.div
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-e1"
      />
    </Button>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Bell className="w-5 h-5 text-indigo-500" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {t('settings.notificationPrefs.title', '通知偏好')}
        </h3>
      </div>

      {/* Daily Reminder */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
              <Clock className="w-4 h-4 text-indigo-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{t('settings.notificationPrefs.dailyReminder', '每日提醒')}</p>
              <p className="text-xs text-text-muted">
                {t('settings.notificationPrefs.dailyReminderDesc', '每天提醒你学习')}
              </p>
            </div>
          </div>
          <ToggleSwitch
            enabled={localSettings.dailyReminder}
            onToggle={() => handleToggle('dailyReminder')}
          />
        </div>
        {localSettings.dailyReminder && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700"
          >
            <label className="block text-xs font-medium text-text-muted mb-1.5">
              {t('settings.notificationPrefs.reminderTime', '提醒时间')}
            </label>
            <input
              type="time"
              aria-label={t('settings.notificationPrefs.reminderTime', '提醒时间')}
              value={localSettings.reminderTime}
              onChange={(e) => handleTimeChange(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </motion.div>
        )}
      </div>

      {/* Achievement Notifications */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20">
              <Trophy className="w-4 h-4 text-amber-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t('settings.notificationPrefs.achievementNotifications', '成就通知')}
              </p>
              <p className="text-xs text-text-muted">
                {t('settings.notificationPrefs.achievementNotificationsDesc', '解锁成就时通知我')}
              </p>
            </div>
          </div>
          <ToggleSwitch
            enabled={localSettings.achievementNotifications}
            onToggle={() => handleToggle('achievementNotifications')}
          />
        </div>
      </div>

      {/* Study Reminder */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20">
              <BookOpen className="w-4 h-4 text-green-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t('settings.notificationPrefs.studyReminder', '学习提醒')}
              </p>
              <p className="text-xs text-text-muted">
                {t('settings.notificationPrefs.studyReminderDesc', '提醒我继续阅读')}
              </p>
            </div>
          </div>
          <ToggleSwitch
            enabled={localSettings.studyReminder}
            onToggle={() => handleToggle('studyReminder')}
          />
        </div>
      </div>

      {/* Weekly Report */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-violet-50 dark:bg-violet-900/20">
              <BarChart3 className="w-4 h-4 text-violet-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t('settings.notificationPrefs.weeklyReport', '每周报告')}
              </p>
              <p className="text-xs text-text-muted">
                {t('settings.notificationPrefs.weeklyReportDesc', '接收每周学习摘要')}
              </p>
            </div>
          </div>
          <ToggleSwitch
            enabled={localSettings.weeklyReport}
            onToggle={() => handleToggle('weeklyReport')}
          />
        </div>
      </div>

      {/* Save Button */}
      <Button variant="ghost"
        onClick={handleSave}
        disabled={saved}
        className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-control transition-colors ${
          saved
            ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-indigo-600 text-white dark:text-white hover:bg-indigo-700'
        }`}
      >
        <Save className="w-4 h-4" />
        {saved ? t('settings.notificationPrefs.saved', '已保存') : t('settings.notificationPrefs.save', '保存偏好')}
      </Button>
    </div>
  );
}
