import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Bell, Mail, Smartphone, BookOpen, Trophy, Users } from 'lucide-react';
import { useApp } from '../../context/useApp';
import Button from '../ui/Button';


interface NotificationPrefs {
  pushEnabled: boolean;
  emailEnabled: boolean;
  dailyReminder: boolean;
  achievementNotifs: boolean;
  socialNotifs: boolean;
  studyReminder: boolean;
}

interface NotificationSettingsProps {
  prefs: NotificationPrefs;
  onSave: (prefs: NotificationPrefs) => void;
}

const NotificationSettings: React.FC<NotificationSettingsProps> = ({ prefs, onSave }) => {
  const { darkMode } = useApp();
  const [localPrefs, setLocalPrefs] = useState(prefs);

  const toggle = useCallback((key: keyof NotificationPrefs) => {
    setLocalPrefs(prev => {
      const next = { ...prev, [key]: !prev[key] };
      onSave(next);
      return next;
    });
  }, [onSave]);

  const items: Array<{
    key: keyof NotificationPrefs;
    label: string;
    description: string;
    icon: React.ReactNode;
    disabled?: boolean;
  }> = [
    {
      key: 'pushEnabled',
      label: '推送通知',
      description: '接收浏览器推送通知',
      icon: <Bell className="w-5 h-5 text-indigo-500" />,
    },
    {
      key: 'emailEnabled',
      label: '邮件通知',
      description: '接收邮件提醒',
      icon: <Mail className="w-5 h-5 text-indigo-500" />,
    },
    {
      key: 'dailyReminder',
      label: '每日提醒',
      description: '提醒你每天学习',
      icon: <Smartphone className="w-5 h-5 text-green-500" />,
    },
    {
      key: 'studyReminder',
      label: '学习提醒',
      description: '学习进度提醒',
      icon: <BookOpen className="w-5 h-5 text-orange-500" />,
    },
    {
      key: 'achievementNotifs',
      label: '成就通知',
      description: '解锁新成就时通知',
      icon: <Trophy className="w-5 h-5 text-yellow-500" />,
    },
    {
      key: 'socialNotifs',
      label: '社交通知',
      description: '好友动态通知',
      icon: <Users className="w-5 h-5 text-pink-500" />,
    },
  ];

  return (
    <div className="space-y-3">
      <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        通知设置
      </h3>

      {items.map((item, index) => (
        <motion.div
          key={item.key}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className={`flex items-center justify-between p-4 rounded-control border transition-colors ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-control flex items-center justify-center ${
              darkMode ? 'bg-gray-700' : 'bg-gray-50'
            }`}>
              {item.icon}
            </div>
            <div>
              <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {item.label}
              </span>
              <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                {item.description}
              </p>
            </div>
          </div>

          <Button variant="ghost"
            onClick={() => toggle(item.key)}
            role="switch"
            aria-checked={localPrefs[item.key]}
            disabled={item.disabled}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50 ${
              localPrefs[item.key] ? 'bg-indigo-600' : darkMode ? 'bg-gray-600' : 'bg-gray-300'
            }`}
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className={`inline-block h-4 w-4 rounded-full bg-white shadow-e1 ${
                localPrefs[item.key] ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </Button>
        </motion.div>
      ))}
    </div>
  );
};

export default NotificationSettings;

