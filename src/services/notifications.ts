export interface AppNotification {
  id: string;
  type: 'achievement' | 'reminder' | 'update' | 'info';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

const STORAGE_KEY = 'linguaread_notifications';

function generateId(): string {
  return `notif_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function getNotifications(): AppNotification[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveNotifications(notifications: AppNotification[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('notification-change'));
  }
}

export function addNotification(
  notification: Omit<AppNotification, 'id' | 'read' | 'createdAt'>
): AppNotification {
  const newNotif: AppNotification = {
    ...notification,
    id: generateId(),
    read: false,
    createdAt: new Date().toISOString(),
  };
  const all = getNotifications();
  all.unshift(newNotif);
  saveNotifications(all);
  return newNotif;
}

export function markAsRead(id: string): void {
  const all = getNotifications();
  const idx = all.findIndex(n => n.id === id);
  if (idx !== -1) {
    all[idx].read = true;
    saveNotifications(all);
  }
}

export function markAllAsRead(): void {
  const all = getNotifications().map(n => ({ ...n, read: true }));
  saveNotifications(all);
}

export function deleteNotification(id: string): void {
  const all = getNotifications().filter(n => n.id !== id);
  saveNotifications(all);
}

export function clearAll(): void {
  localStorage.removeItem(STORAGE_KEY);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('notification-change'));
  }
}

export function getUnreadCount(): number {
  return getNotifications().filter(n => !n.read).length;
}

let reminderTimer: ReturnType<typeof setTimeout> | null = null;

/** Cancel a pending daily reminder (e.g. when notifications are disabled). */
export function cancelDailyReminder(): void {
  if (reminderTimer) {
    clearTimeout(reminderTimer);
    reminderTimer = null;
  }
}

export function isDailyReminderScheduled(): boolean {
  return reminderTimer !== null;
}

export function scheduleDailyReminder(hour: number, minute: number): void {
  if (reminderTimer) clearTimeout(reminderTimer);

  const now = new Date();
  const target = new Date();
  target.setHours(hour, minute, 0, 0);
  if (target <= now) {
    target.setDate(target.getDate() + 1);
  }

  const delay = target.getTime() - now.getTime();
  reminderTimer = setTimeout(() => {
    reminderTimer = null;
    addNotification({
      type: 'reminder',
      title: '每日学习提醒',
      message: '别忘了今天的英语学习哦！坚持就是胜利 💪',
    });
    scheduleDailyReminder(hour, minute);
  }, delay);
}
