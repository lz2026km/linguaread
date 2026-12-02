import React, { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import Header from '../components/Header';
import NotificationsCenter from '../components/NotificationsCenter';
import {
  getNotifications,
  markAllAsRead,
  deleteNotification,
  type AppNotification,
} from '../services/notifications';

const NotificationCenterPage: React.FC = () => {
  const [open, setOpen] = useState(true);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const refresh = () => setNotifications(getNotifications());
  useEffect(() => { refresh(); }, []);

  const unread = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="通知中心" />
      <div className="pt-20 px-3 sm:px-4 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Bell className="w-7 h-7 text-indigo-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">通知中心</h1>
              <p className="text-sm text-gray-500">{unread} 条未读 · 共 {notifications.length} 条</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => { markAllAsRead(); refresh(); }}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs">全部已读</button>
            <button onClick={() => setOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">打开通知面板</button>
          </div>
        </div>

        {notifications.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-gray-800 p-10 text-center text-gray-500">
            暂无通知
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map(n => (
              <div key={n.id} className={`rounded-xl border p-3 ${n.read ? 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700' : 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800'}`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white">{n.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{n.message}</p>
                    <p className="text-[10px] text-gray-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                  </div>
                  <button onClick={() => { deleteNotification(n.id); refresh(); }}
                    className="text-xs text-red-500 hover:underline">删除</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <NotificationsCenter open={open} onClose={() => setOpen(false)} showBadge={false} />
    </div>
  );
};

export default NotificationCenterPage;
