import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import React, { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import Header from '../components/Header';
import NotificationsCenter from '../components/NotificationsCenter';
import NotificationWidgets from '../components/notifications/NotificationWidgets';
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
      <PageContainer width="default">
        <NotificationWidgets />

        <div className="flex items-center justify-between mb-4">
          <PageHeader title="通知中心" subtitle={`${unread} 条未读 · 共 ${notifications.length} 条`} icon={<Bell className="w-5 h-5 text-indigo-600" />} />
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => { markAllAsRead(); refresh(); }}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs">全部已读</Button>
            <Button variant="ghost" size="sm" onClick={() => setOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">打开通知面板</Button>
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
                    <p className="text-[10px] text-gray-600 dark:text-gray-300 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => { deleteNotification(n.id); refresh(); }}
                    className="text-xs text-red-500 hover:underline">删除</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </PageContainer>

      <NotificationsCenter open={open} onClose={() => setOpen(false)} showBadge={false} />
    </div>
  );
};

export default NotificationCenterPage;
