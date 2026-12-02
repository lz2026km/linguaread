import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Bell, Info, AlertTriangle, X, Check } from 'lucide-react';
import { useApp } from '../../context/useApp';

export interface Notification {
  id: string;
  type: 'achievement' | 'reminder' | 'update' | 'info';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

interface NotificationItemProps {
  notification: Notification;
  onMarkRead: (id: string) => void;
  onDelete: (id: string) => void;
}

const typeConfig = {
  achievement: { icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
  reminder: { icon: Bell, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
  update: { icon: AlertTriangle, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
  info: { icon: Info, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700/30' },
};

const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onMarkRead,
  onDelete,
}) => {
  const { darkMode } = useApp();
  const config = typeConfig[notification.type];
  const Icon = config.icon;

  const timeAgo = useCallback(() => {
    const now = new Date();
    const diff = now.getTime() - new Date(notification.timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}小时前`;
    const days = Math.floor(hours / 24);
    return `${days}天前`;
  }, [notification.timestamp]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      className={`flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors ${
        !notification.read
          ? darkMode ? 'bg-indigo-500/5' : 'bg-indigo-50/50'
          : ''
      } ${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}
      onClick={() => !notification.read && onMarkRead(notification.id)}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${config.bg}`}>
        <Icon className={`w-4 h-4 ${config.color}`} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`text-sm font-medium truncate ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            {notification.title}
          </span>
          {!notification.read && (
            <span className="w-2 h-2 bg-indigo-500 rounded-full flex-shrink-0" />
          )}
        </div>
        <p className={`text-xs mt-0.5 line-clamp-2 ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          {notification.message}
        </p>
        <span className={`text-xs mt-1 inline-block ${
          darkMode ? 'text-gray-500' : 'text-gray-400'
        }`}>
          {timeAgo()}
        </span>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        {!notification.read && (
          <button
            onClick={(e) => { e.stopPropagation(); onMarkRead(notification.id); }}
            className={`p-1 rounded-lg transition-colors ${
              darkMode ? 'hover:bg-gray-600 text-gray-400' : 'hover:bg-gray-200 text-gray-500'
            }`}
            title="标为已读"
          >
            <Check className="w-3 h-3" />
          </button>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(notification.id); }}
          className={`p-1 rounded-lg transition-colors ${
            darkMode ? 'hover:bg-gray-600 text-gray-400' : 'hover:bg-gray-200 text-gray-500'
          }`}
          title="删除"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </motion.div>
  );
};

export default NotificationItem;

