export interface AppNotification {
  id: string;
  type: 'achievement' | 'reminder' | 'update' | 'info';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
  /** Set when quiet hours defer the notification; hidden until this time. */
  sendAfter?: string;
}

const STORAGE_KEY = 'linguaread_notifications';
export const NOTIFICATION_SETTINGS_KEY = 'linguaread_notification_settings';
/** Legacy key that only ever stored a second, divergent preference shape. */
const LEGACY_SETTINGS_KEY = 'linguaread_notification_prefs';

/** All eight toggles exposed by the notification settings page. */
export const NOTIFICATION_IDS = [
  'lessons',
  'goals',
  'streak',
  'achievements',
  'messages',
  'tutors',
  'promotions',
  'newsletter',
] as const;

export type NotificationSettingId = typeof NOTIFICATION_IDS[number];

export interface NotificationPreferenceEntry {
  id: NotificationSettingId;
  enabled: boolean;
}

export interface NotificationPreferences {
  settings: NotificationPreferenceEntry[];
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
  };
  /** HH:MM at which the daily reminder should fire. */
  reminderTime: string;
}

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  settings: [
    { id: 'lessons', enabled: true },
    { id: 'goals', enabled: true },
    { id: 'streak', enabled: true },
    { id: 'achievements', enabled: false },
    { id: 'messages', enabled: true },
    { id: 'tutors', enabled: true },
    { id: 'promotions', enabled: false },
    { id: 'newsletter', enabled: false },
  ],
  quietHours: { enabled: false, start: '22:00', end: '07:00' },
  reminderTime: '09:00',
};

function cloneDefaults(): NotificationPreferences {
  return {
    settings: DEFAULT_NOTIFICATION_PREFERENCES.settings.map((s) => ({ ...s })),
    quietHours: { ...DEFAULT_NOTIFICATION_PREFERENCES.quietHours },
    reminderTime: DEFAULT_NOTIFICATION_PREFERENCES.reminderTime,
  };
}

function isTime(value: unknown): value is string {
  return typeof value === 'string' && TIME_PATTERN.test(value);
}

/**
 * Coerce any historical/partial preference object into the canonical shape.
 * Supports the previous flat quietHoursEnabled/quietStart/quietEnd fields.
 */
function sanitizePreferences(input: unknown): NotificationPreferences {
  const defaults = cloneDefaults();
  const obj = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const rawSettings = Array.isArray(obj.settings)
    ? obj.settings
    : Array.isArray(input)
      ? input
      : [];

  const settings = defaults.settings.map((def) => {
    const found = (rawSettings as unknown[]).find(
      (entry) =>
        entry !== null &&
        typeof entry === 'object' &&
        (entry as Record<string, unknown>).id === def.id
    ) as Record<string, unknown> | undefined;
    return {
      id: def.id,
      enabled: typeof found?.enabled === 'boolean' ? found.enabled : def.enabled,
    };
  });

  const rawQuiet = (obj.quietHours && typeof obj.quietHours === 'object'
    ? obj.quietHours
    : {}) as Record<string, unknown>;
  const quietHours = {
    enabled:
      typeof rawQuiet.enabled === 'boolean'
        ? rawQuiet.enabled
        : typeof obj.quietHoursEnabled === 'boolean'
          ? obj.quietHoursEnabled
          : defaults.quietHours.enabled,
    start: isTime(rawQuiet.start)
      ? rawQuiet.start
      : isTime(obj.quietStart)
        ? obj.quietStart
        : defaults.quietHours.start,
    end: isTime(rawQuiet.end)
      ? rawQuiet.end
      : isTime(obj.quietEnd)
        ? obj.quietEnd
        : defaults.quietHours.end,
  };

  return {
    settings,
    quietHours,
    reminderTime: isTime(obj.reminderTime) ? obj.reminderTime : defaults.reminderTime,
  };
}

function persistPreferences(prefs: NotificationPreferences): void {
  try {
    localStorage.setItem(NOTIFICATION_SETTINGS_KEY, JSON.stringify(prefs));
  } catch (error) {
    console.error('[notifications] Could not persist notification preferences:', error);
  }
}

export function saveNotificationPreferences(prefs: NotificationPreferences): void {
  persistPreferences(sanitizePreferences(prefs));
  configureNotificationSettings();
}

/**
 * Read the canonical preferences, migrating legacy shapes and repairing
 * corrupt storage with sanitized defaults written back to localStorage.
 */
export function getNotificationPreferences(): NotificationPreferences {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(NOTIFICATION_SETTINGS_KEY);
  } catch {
    return cloneDefaults();
  }

  if (!raw) {
    const defaults = cloneDefaults();
    persistPreferences(defaults);
    return defaults;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    const sanitized = sanitizePreferences(parsed);
    // Migrate legacy flat keys / missing ids so there is a single canonical
    // shape on disk.
    if (JSON.stringify(parsed) !== JSON.stringify(sanitized)) {
      persistPreferences(sanitized);
    }
    return sanitized;
  } catch (error) {
    console.error('[notifications] Corrupt notification preferences, restoring defaults:', error);
    const defaults = cloneDefaults();
    persistPreferences(defaults);
    return defaults;
  }
}

/** Map each notification type onto the toggles that gate it. */
const SETTINGS_FOR_TYPE: Record<AppNotification['type'], NotificationSettingId[]> = {
  achievement: ['achievements'],
  reminder: ['lessons', 'streak', 'goals'],
  update: ['newsletter', 'promotions'],
  info: ['messages', 'tutors'],
};

function isTypeEnabled(type: AppNotification['type']): boolean {
  const prefs = getNotificationPreferences();
  const ids = SETTINGS_FOR_TYPE[type];
  return ids.some((id) => prefs.settings.find((s) => s.id === id)?.enabled ?? true);
}

function minutesOfDay(value: string): number {
  const [hours, minutes] = value.split(':').map(Number);
  return (hours || 0) * 60 + (minutes || 0);
}

/** True when the given time falls inside the configured quiet hours. */
export function isWithinQuietHours(date: Date = new Date()): boolean {
  const prefs = getNotificationPreferences();
  if (!prefs.quietHours.enabled) return false;
  const start = minutesOfDay(prefs.quietHours.start);
  const end = minutesOfDay(prefs.quietHours.end);
  const now = date.getHours() * 60 + date.getMinutes();
  return start <= end ? now >= start && now < end : now >= start || now < end;
}

function generateId(): string {
  return `notif_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function readAllNotifications(): AppNotification[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    const parsed = data ? JSON.parse(data) : [];
    return Array.isArray(parsed) ? parsed as AppNotification[] : [];
  } catch (error) {
    console.error('[notifications] Could not read stored notifications:', error);
    return [];
  }
}

function isDue(notification: AppNotification, now = Date.now()): boolean {
  if (!notification.sendAfter) return true;
  const at = Date.parse(notification.sendAfter);
  return Number.isNaN(at) || at <= now;
}

export function getNotifications(): AppNotification[] {
  return readAllNotifications().filter((n) => isDue(n));
}

function saveNotifications(notifications: AppNotification[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  } catch (error) {
    console.error('[notifications] Could not persist notifications:', error);
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('notification-change'));
  }
}

let deferredFlushTimer: ReturnType<typeof setTimeout> | null = null;

function unref(timer: ReturnType<typeof setTimeout>): void {
  (timer as unknown as { unref?: () => void }).unref?.();
}

/**
 * Persist quiet-hours notifications with a `sendAfter` timestamp and schedule
 * the flush so they survive a page reload.
 */
function deferNotification(notification: AppNotification, sendAfter: Date): void {
  const deferred: AppNotification = { ...notification, sendAfter: sendAfter.toISOString() };
  const all = readAllNotifications();
  all.unshift(deferred);
  saveNotifications(all);
  scheduleDeferredFlush();
}

/** Release every deferred notification whose sendAfter has passed. */
export function flushDeferredNotifications(): void {
  const now = Date.now();
  let changed = false;
  const all = readAllNotifications().map((notification) => {
    if (notification.sendAfter && isDue(notification, now)) {
      const { sendAfter: _sendAfter, ...rest } = notification;
      changed = true;
      return rest;
    }
    return notification;
  });
  if (changed) saveNotifications(all);
  scheduleDeferredFlush();
}

function scheduleDeferredFlush(): void {
  if (deferredFlushTimer) {
    clearTimeout(deferredFlushTimer);
    deferredFlushTimer = null;
  }
  const now = Date.now();
  const next = readAllNotifications()
    .filter((n) => n.sendAfter && !isDue(n, now))
    .map((n) => Date.parse(n.sendAfter as string))
    .filter((at) => !Number.isNaN(at))
    .sort((a, b) => a - b)[0];
  if (next === undefined) return;
  deferredFlushTimer = setTimeout(() => {
    deferredFlushTimer = null;
    flushDeferredNotifications();
  }, Math.max(1000, next - now));
  unref(deferredFlushTimer);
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

  // The settings page is the source of truth: a disabled category produces no
  // in-app notification at all.
  if (!isTypeEnabled(notification.type)) {
    return newNotif;
  }

  // Quiet hours defer non-critical notifications until the window ends.
  if (isWithinQuietHours() && notification.type !== 'achievement') {
    const prefs = getNotificationPreferences();
    const end = minutesOfDay(prefs.quietHours.end);
    const now = new Date();
    const target = new Date(now);
    const current = now.getHours() * 60 + now.getMinutes();
    if (end > current) {
      target.setHours(Math.floor(end / 60), end % 60, 0, 0);
    } else {
      target.setDate(target.getDate() + 1);
      target.setHours(Math.floor(end / 60), end % 60, 0, 0);
    }
    deferNotification(newNotif, target);
    return { ...newNotif, sendAfter: target.toISOString() };
  }

  const all = readAllNotifications();
  all.unshift(newNotif);
  saveNotifications(all);
  return newNotif;
}

export function markAsRead(id: string): void {
  const all = readAllNotifications();
  const idx = all.findIndex(n => n.id === id);
  if (idx !== -1) {
    all[idx].read = true;
    saveNotifications(all);
  }
}

export function markAllAsRead(): void {
  const all = readAllNotifications().map(n => ({ ...n, read: true }));
  saveNotifications(all);
}

export function deleteNotification(id: string): void {
  const all = readAllNotifications().filter(n => n.id !== id);
  saveNotifications(all);
}

export function clearAll(): void {
  localStorage.removeItem(STORAGE_KEY);
  if (deferredFlushTimer) {
    clearTimeout(deferredFlushTimer);
    deferredFlushTimer = null;
  }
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
  if (!prefs.quietHours.enabled || !isWithinQuietHours(date)) return date;
  const end = minutesOfDay(prefs.quietHours.end);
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
  unref(reminderTimer);
}

function parseReminderTime(value: string): { hour: number; minute: number } {
  if (!isTime(value)) return { hour: 9, minute: 0 };
  const [hour, minute] = value.split(':').map(Number);
  return { hour, minute };
}

/**
 * Apply the saved notification preferences to the reminder scheduler and
 * deferred queue. Called on app boot and whenever settings change.
 */
export function configureNotificationSettings(): void {
  try {
    localStorage.removeItem(LEGACY_SETTINGS_KEY);
  } catch {
    // Storage may be unavailable; nothing else to do.
  }
  const prefs = getNotificationPreferences();
  flushDeferredNotifications();

  const remindersOn = ['lessons', 'streak', 'goals'].some(
    (id) => prefs.settings.find((s) => s.id === id)?.enabled
  );
  if (!remindersOn) {
    cancelDailyReminder();
    return;
  }
  const { hour, minute } = parseReminderTime(prefs.reminderTime);
  scheduleDailyReminder(hour, minute);
}
