import React, { useId, useState, useEffect, useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, Check, CheckCheck, Trash2, Trophy, Clock, RefreshCw, Info, Inbox } from 'lucide-react';
import { useApp } from '../context/useApp';
import { useDialogFocus } from '../hooks/useDialogFocus';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import {

  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  AppNotification,
} from '../services/notifications';
import Button from './ui/Button';

interface NotificationsCenterProps {
  open: boolean;
  onClose: () => void;
  showBadge?: boolean;
}

const NOTIF_ICONS: Record<AppNotification['type'], React.FC<{ className?: string }>> = {
  achievement: Trophy,
  reminder: Clock,
  update: RefreshCw,
  info: Info,
};

const NOTIF_COLORS: Record<AppNotification['type'], string> = {
  achievement: 'text-yellow-500 bg-yellow-500/10',
  reminder: 'text-indigo-500 bg-indigo-500/10',
  update: 'text-green-500 bg-green-500/10',
  info: 'text-text-muted bg-gray-500/10',
};

function timeAgo(dateStr: string, t: (key: string) => string): string {
  const now = Date.now();
  const diff = now - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return t('notifications.yesterday');
  if (days < 7) return `${days}d`;
  return new Date(dateStr).toLocaleDateString();
}

function groupByDate(notifs: AppNotification[], t: (key: string) => string): Record<string, AppNotification[]> {
  const groups: Record<string, AppNotification[]> = {};
  const now = new Date();
  const today = now.toDateString();
  const yesterday = new Date(now.getTime() - 86400000).toDateString();

  for (const n of notifs) {
    const d = new Date(n.createdAt).toDateString();
    let key: string;
    if (d === today) key = t('notifications.today');
    else if (d === yesterday) key = t('notifications.yesterday');
    else key = t('notifications.earlier');

    if (!groups[key]) groups[key] = [];
    groups[key].push(n);
  }
  return groups;
}

const NotificationsCenter: React.FC<NotificationsCenterProps> = ({
  open,
  onClose,
  showBadge = true,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { darkMode } = useApp();
  const prefersReducedMotion = usePrefersReducedMotion();
  const titleId = useId();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const drawerDialog = useDialogFocus(open, onClose, { labelledBy: titleId });

  const refresh = useCallback(() => {
    try {
      const all = getNotifications();
      setNotifications(all);
      setUnreadCount(all.filter(n => !n.read).length);
    } catch {
      setNotifications([]);
      setUnreadCount(0);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  useEffect(() => {
    if (open) refresh();
  }, [open, refresh]);

  const grouped = useMemo(() => groupByDate(notifications, t), [notifications, t]);

  const handleMarkRead = (id: string) => {
    try {
      markAsRead(id);
      refresh();
    } catch {
      const next = notifications.map(n => (n.id === id ? { ...n, read: true } : n));
      setNotifications(next);
      setUnreadCount(next.filter(n => !n.read).length);
    }
  };

  const handleMarkAll = () => {
    try {
      markAllAsRead();
      refresh();
    } catch {
      const next = notifications.map(n => ({ ...n, read: true }));
      setNotifications(next);
      setUnreadCount(0);
    }
  };

  const handleDelete = (id: string) => {
    try {
      deleteNotification(id);
      refresh();
    } catch {
      const next = notifications.filter(n => n.id !== id);
      setNotifications(next);
      setUnreadCount(next.filter(n => !n.read).length);
    }
  };

  const handleNotificationClick = (notif: AppNotification) => {
    handleMarkRead(notif.id);
    if (notif.actionUrl) {
      onClose();
      navigate(notif.actionUrl);
    }
  };

  return (
    <>
      {showBadge && unreadCount > 0 && (
        <div className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-2xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        </div>
      )}

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={onClose}
              aria-hidden="true"
            />

            <motion.div
              ref={drawerDialog.ref}
              {...drawerDialog.dialogProps}
              initial={prefersReducedMotion ? false : { x: 380 }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: 380 }}
              transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 30 }}
              className={`relative z-50 w-[380px] max-w-[90vw] h-full flex flex-col border-l shadow-2xl outline-none ${
                darkMode
                  ? 'bg-gray-900 border-gray-700 shadow-black/50'
                  : 'bg-white border-gray-200 shadow-gray-300/30'
              }`}
            >
              <div className={`flex items-center justify-between px-5 py-4 border-b shrink-0 ${
                darkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <div className="flex items-center gap-2">
                  <Bell className={`w-5 h-5 ${darkMode ? 'text-text-muted' : 'text-gray-700'}`} aria-hidden="true" />
                  <h2 id={titleId} className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {t('notifications.title')}
                  </h2>
                  {unreadCount > 0 && (
                    <span className="text-xs px-1.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 font-medium">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <Button variant="ghost"
                      onClick={handleMarkAll}
                      className="flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-600 transition-colors"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      {t('notifications.markAllRead')}
                    </Button>
                  )}
                  <Button aria-label="关闭通知" variant="ghost"
                    onClick={onClose}
                    className={`p-1.5 rounded-lg transition-colors ${
                      darkMode
                        ? 'text-text-muted hover:bg-gray-700 hover:text-white'
                        : 'text-text-muted hover:bg-gray-100 hover:text-gray-700'
                    }`}
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full py-16 px-6">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                      darkMode ? 'bg-gray-800' : 'bg-gray-100'
                    }`}>
                      <Inbox className={`w-8 h-8 ${darkMode ? 'text-gray-600' : 'text-text-muted'}`} />
                    </div>
                    <p className={`text-sm font-medium mb-1 ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                      {t('notifications.empty')}
                    </p>
                    <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                      {t('notifications.emptyDesc')}
                    </p>
                  </div>
                ) : (
                  Object.entries(grouped).map(([label, items]) => (
                    <div key={label}>
                      <div className={`px-5 py-2 text-xs font-semibold sticky top-0 z-10 ${
                        darkMode
                          ? 'bg-gray-900 text-text-muted'
                          : 'bg-gray-50 text-text-muted'
                      }`}>
                        {label}
                      </div>
                      {items.map(notif => {
                        const Icon = NOTIF_ICONS[notif.type];
                        return (
                          <motion.div
                            key={notif.id}
                            layout={!prefersReducedMotion}
                            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, x: 20 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.target !== e.currentTarget) return;
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleNotificationClick(notif);
                              }
                            }}
                            className={`group relative flex items-start gap-3 px-5 py-3 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 ${
                              darkMode
                                ? `hover:bg-gray-800 ${!notif.read ? 'bg-gray-800/50' : ''}`
                                : `hover:bg-gray-50 ${!notif.read ? 'bg-indigo-50/50' : ''}`
                            }`}
                            onClick={() => handleNotificationClick(notif)}
                          >
                            <div aria-hidden="true" className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${NOTIF_COLORS[notif.type]}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className={`text-sm font-medium truncate ${
                                  darkMode ? 'text-white' : 'text-gray-900'
                                }`}>
                                  {notif.title}
                                </span>
                                {!notif.read && (
                                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                                )}
                              </div>
                              <p className={`text-xs mt-0.5 line-clamp-2 ${
                                darkMode ? 'text-text-muted' : 'text-text-muted'
                              }`}>
                                {notif.message}
                              </p>
                              <span className={`text-2xs mt-1 inline-block ${
                                darkMode ? 'text-text-muted' : 'text-text-muted'
                              }`}>
                                {timeAgo(notif.createdAt, t)}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                              {!notif.read && (
                                <Button variant="ghost"
                                  onClick={(e) => { e.stopPropagation(); handleMarkRead(notif.id); }}
                                  className={`p-1 rounded-md transition-colors ${
                                    darkMode ? 'hover:bg-gray-700 text-text-muted' : 'hover:bg-gray-200 text-text-muted'
                                  }`}
                                  title={t('notifications.markRead', '标为已读')}
                                  aria-label={t('notifications.markRead', '标为已读')}
                                >
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                </Button>
                              )}
                              <Button variant="ghost"
                                onClick={(e) => { e.stopPropagation(); handleDelete(notif.id); }}
                                className={`p-1 rounded-md transition-colors ${
                                  darkMode ? 'hover:bg-gray-700 text-text-muted' : 'hover:bg-gray-200 text-text-muted'
                                }`}
                                title={t('notifications.delete')}
                                aria-label={t('notifications.delete')}
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </Button>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NotificationsCenter;

