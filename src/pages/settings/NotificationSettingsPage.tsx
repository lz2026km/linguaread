import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import BackButton from '../../components/ui/BackButton';

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

export default function NotificationSettingsPage() {
  const { t } = useTranslation();
  const [settings, setSettings] = useState<NotificationSetting[]>([
    { id: 'lessons', label: 'Lesson Reminders', description: 'Get reminded before scheduled lessons', enabled: true },
    { id: 'goals', label: 'Goal Progress', description: 'Updates on your goal progress', enabled: true },
    { id: 'streak', label: 'Streak Reminders', description: 'Reminders to maintain your learning streak', enabled: true },
    { id: 'messages', label: 'New Messages', description: 'Notifications for new chat messages', enabled: true },
    { id: 'tutors', label: 'Tutor Responses', description: 'When a tutor responds to your message', enabled: true },
    { id: 'achievements', label: 'Achievements', description: 'When you earn new badges or achievements', enabled: false },
    { id: 'promotions', label: 'Promotions', description: 'Special offers and discounts', enabled: false },
    { id: 'newsletter', label: 'Newsletter', description: 'Weekly learning tips and updates', enabled: false },
  ]);

  const [quietHoursEnabled, setQuietHoursEnabled] = useState(false);
  const [quietStart, setQuietStart] = useState('22:00');
  const [quietEnd, setQuietEnd] = useState('07:00');

  const toggleSetting = (id: string) => {
    setSettings(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <BackButton fallback="/settings" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {t('settings.notifications.title', 'Notifications')}
          </h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Notification Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-700">
          {settings.map(setting => (
            <div key={setting.id} className="p-4 flex items-center justify-between">
              <div className="flex-1 mr-4">
                <p className="font-medium text-gray-800 dark:text-white text-sm">{setting.label}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{setting.description}</p>
              </div>
              <button
                onClick={() => toggleSetting(setting.id)}
                className={`w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                  setting.enabled ? 'bg-blue-600' : 'bg-gray-300 dark:bg-white/20'
                }`}
              >
                <motion.div
                  animate={{ x: setting.enabled ? 24 : 2 }}
                  className="w-5 h-5 bg-white rounded-full"
                />
              </button>
            </div>
          ))}
        </div>

        {/* Quiet Hours */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.notifications.quietHours', 'Quiet Hours')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('settings.notifications.quietHoursDesc', 'Pause notifications during specific hours')}</p>
            </div>
            <button
              onClick={() => setQuietHoursEnabled(!quietHoursEnabled)}
              className={`w-12 h-6 rounded-full transition-colors ${quietHoursEnabled ? 'bg-blue-600' : 'bg-gray-300 dark:bg-white/20'}`}
            >
              <motion.div
                animate={{ x: quietHoursEnabled ? 24 : 2 }}
                className="w-5 h-5 bg-white rounded-full"
              />
            </button>
          </div>

          {quietHoursEnabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center gap-4"
            >
              <div>
                <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">From</label>
                <input
                  type="time"
                  value={quietStart}
                  onChange={(e) => setQuietStart(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">To</label>
                <input
                  type="time"
                  value={quietEnd}
                  onChange={(e) => setQuietEnd(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white text-sm focus:outline-none"
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Save */}
        <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-500 transition-colors">
          {t('settings.notifications.save', 'Save Changes')}
        </button>
      </div>
    </div>
  );
}
