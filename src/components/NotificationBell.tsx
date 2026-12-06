import { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import NotificationsCenter from './NotificationsCenter';
import { getUnreadCount } from '../services/notifications';
import { useApp } from '../context/useApp';
import Button from './ui/Button';


/**
 * 全局通知铃铛：显示未读数量，点击打开通知中心。
 * 监听 notification-change 事件实时刷新。
 */
export default function NotificationBell() {
  const { darkMode } = useApp();
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(() => getUnreadCount());

  useEffect(() => {
    const refresh = () => setCount(getUnreadCount());
    window.addEventListener('notification-change', refresh);
    window.addEventListener('storage', refresh);

    // Poll only while the tab is visible; hidden tabs do not need to re-read
    // the notification store every minute.
    let timer: number | null = null;
    const start = () => {
      if (timer === null) timer = window.setInterval(refresh, 60000);
    };
    const stop = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };
    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        refresh();
        start();
      }
    };

    if (!document.hidden) start();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('notification-change', refresh);
      window.removeEventListener('storage', refresh);
      document.removeEventListener('visibilitychange', handleVisibility);
      stop();
    };
  }, []);

  return (
    <>
      <Button variant="ghost"
        onClick={() => setOpen(true)}
        aria-label={count > 0 ? `通知（${count}条未读）` : '通知'}
        className={`relative p-2 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 ${
          darkMode
            ? 'text-text-muted hover:text-indigo-400 hover:bg-gray-700'
            : 'text-text-muted hover:text-indigo-600 hover:bg-gray-100'
        }`}
      >
        <Bell className="w-5 h-5" />
        {count > 0 && (
          <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-2xs font-semibold flex items-center justify-center">
            {count > 99 ? '99+' : count}
          </span>
        )}
      </Button>
      <NotificationsCenter open={open} onClose={() => setOpen(false)} showBadge={false} />
    </>
  );
}
