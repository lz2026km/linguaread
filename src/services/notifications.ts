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
const SETTINGS_KEY = 'linguaread_notification_settings';

export interface NotificationPreferences {
  settings: { id: string; enabled: boolean }[];
  quietHoursEnabled: boolean;
  quietStart: string;
  quietEnd: string;
}

/** Read the preferences written by the notification settings page. */
export function getNotificationPreferences(): NotificationPreferences | null {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<NotificationPreferences>;
    if (!Array.isArray(parsed.settings)) return null;
    return {
      settings: parsed.settings,
      quietHoursEnabled: Boolean(parsed.quietHoursEnabled),
      quietStart: parsed.quietStart || '22:00',
      quietEnd: parsed.quietEnd || '07:00',
    };
  } catch (error) {
    console.error('[notifications] Corrupt notification preferences:', error);
    return null;
  }
}

function isEnabled(type: AppNotification['type'], settingId: string | undefined): boolean {
  const prefs = getNotificationPreferences();
  if (!prefs) return true;
  if (!settingId) return true;
  const entry = prefs.settings.find((s) => s.id === settingId);
  return entry ? entry.enabled : true;
}

function minutesOfDay(value: string): number {
  const [hours, minutes] = value.split(':').map(Number);
  return (hours || 0) * 60 + (minutes || 0);
}

/** True when the given time falls inside the configured quiet hours. */
export function isWithinQuietHours(date: Date = new Date()): boolean {
  const prefs = getNotificationPreferences();
  if (!prefs?.quietHoursEnabled) return false;
  const start = minutesOfDay(prefs.quietStart);
  const end = minutesOfDay(prefs.quietEnd);
  const now = date.getHours() * 60 + date.getMinutes();
  return start <= end ? now >= start && now < end : now >= start || now < end;
}

function generateId(): string {
  return `notif_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function getNotifications(): AppNotification[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('[notifications] Could not read stored notifications:', error);
    return [];
  }
}

function saveNotifications(notifications: AppNotification[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('notification-change'));
  }
}

const SETTING_FOR_TYPE: Record<AppNotification['type'], string | undefined> = {
  achievement: 'achievements',
  reminder: 'lessons',
  update: 'newsletter',
  info: 'messages',
};

export function addNotification(
  notification: Omit<AppNotification, 'id' | 'read' | 'createdAt'>
): AppNotification {
  const newNotif: AppNotification = {
    ...notification,
    id: generateId(),
    read: false,
    createdAt: new Date().toISOString(),
  };

  // The settings page is the source of truth: a disabled category produces no
  // in-app notification at all.
  if (!isEnabled(notification.type, SETTING_FOR_TYPE[notification.type])) {
    return newNotif;
  }

  // Quiet hours defer non-critical notifications until the window ends.
  if (isWithinQuietHours() && notification.type !== 'achievement') {
    const prefs = getNotificationPreferences();
    const end = minutesOfDay(prefs?.quietEnd || '07:00');
    const now = new Date();
    const target = new Date(now);
    const current = now.getHours() * 60 + now.getMinutes();
    if (end > current) {
      target.setHours(Math.floor(end / 60), end % 60, 0, 0);
    } else {
      target.setDate(target.getDate() + 1);
      target.setHours(Math.floor(end / 60), end % 60, 0, 0);
    }
    setTimeout(() => addNotification(notification), Math.max(1000, target.getTime() - now.getTime()));
    return newNotif;
  }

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

/** Move a reminder time past the end of the quiet-hours window. */
export function moveOutOfQuietHours(date: Date): Date {
  const prefs = getNotificationPreferences();
  if (!prefs?.quietHoursEnabled || !isWithinQuietHours(date)) return date;
  const end = minutesOfDay(prefs.quietEnd);
  const result = new Date(date);
  result.setHours(Math.floor(end / 60), end % 60, 0, 0);
  if (result <= date) result.setDate(result.getDate() + 1);
  return result;
}

export function scheduleDailyReminder(hour: number, minute: number): void {
  if (reminderTimer) clearTimeout(reminderTimer);

  const now = new Date();
  const target = new Date();
  target.setHours(hour, minute, 0, 0);
  if (target <= now) {
    target.setDate(target.getDate() + 1);
  }
  const adjusted = moveOutOfQuietHours(target);

  const delay = adjusted.getTime() - now.getTime();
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

/**
 * Apply the saved notification preferences to the reminder scheduler. Called
 * whenever the settings page saves, so its eight toggles and quiet hours have
 * a real effect instead of being write-only local state.
 */
export function configureNotificationSettings(): void {
  const prefs = getNotificationPreferences();
  if (!prefs) return;
  const remindersOn = ['lessons', 'streak'].some(
    (id) => prefs.settings.find((s) => s.id === id)?.enabled
  );
  if (!remindersOn) {
    cancelDailyReminder();
    return;
  }
  scheduleDailyReminder(9, 0);
}
