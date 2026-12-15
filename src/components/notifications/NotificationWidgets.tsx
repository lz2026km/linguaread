/**
 * Notification widgets: mounts the standalone notification item/preferences
 * components against the shared notification service.
 */
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  getNotifications,
  markAsRead,
  deleteNotification,
  getNotificationPreferences,
  saveNotificationPreferences,
  type NotificationPreferences,
} from '../../services/notifications';
import NotificationItem from './NotificationItem';
import NotificationSettings from './NotificationSettings';
import VoiceCommandButton from '../ui/VoiceCommandButton';

const DEFAULT_PREFS = {
  pushEnabled: true,
  emailEnabled: false,
  dailyReminder: true,
  achievementNotifs: true,
  socialNotifs: true,
  studyReminder: true,
};

function toFlatPrefs(prefs: NotificationPreferences) {
  const enabled = (id: string) => prefs.settings.find((s) => s.id === id)?.enabled ?? false;
  return {
    pushEnabled: enabled('messages'),
    emailEnabled: enabled('newsletter'),
    dailyReminder: enabled('lessons'),
    achievementNotifs: enabled('achievements'),
    socialNotifs: enabled('tutors'),
    studyReminder: enabled('streak'),
  };
}

function fromFlatPrefs(
  flat: typeof DEFAULT_PREFS,
  current: NotificationPreferences,
): NotificationPreferences {
  const map: Record<string, boolean> = {
    lessons: flat.dailyReminder,
    goals: flat.dailyReminder,
    streak: flat.studyReminder,
    achievements: flat.achievementNotifs,
    messages: flat.pushEnabled,
    tutors: flat.socialNotifs,
    promotions: flat.emailEnabled,
    newsletter: flat.emailEnabled,
  };
  return {
    ...current,
    settings: current.settings.map((entry) => ({
      ...entry,
      enabled: map[entry.id] ?? entry.enabled,
    })),
  };
}

const NotificationWidgets: React.FC = () => {
  const { t } = useTranslation();
  const [version, setVersion] = useState(0);
  const notifications = getNotifications().map((n) => ({
    ...n,
    timestamp: n.createdAt,
  }));
  const canonical = getNotificationPreferences();
  const prefs = { ...DEFAULT_PREFS, ...toFlatPrefs(canonical) };

  const refresh = () => setVersion((v) => v + 1);

  return (
    <section data-testid="notification-widgets" data-version={version} className="space-y-4">
      <div className="space-y-2">
        {notifications.length === 0 && (
          <p className="text-sm text-text-muted">{t('miscUi.noNotifications', 'No notifications yet.')}</p>
        )}
        {notifications.map((n) => (
          <NotificationItem
            key={n.id}
            notification={n}
            onMarkRead={(id) => { markAsRead(id); refresh(); }}
            onDelete={(id) => { deleteNotification(id); refresh(); }}
          />
        ))}
      </div>
      <NotificationSettings
        prefs={prefs}
        onSave={(next) => {
          saveNotificationPreferences(fromFlatPrefs(next, getNotificationPreferences()));
          refresh();
        }}
      />
      <VoiceCommandButton onCommand={() => undefined} />
    </section>
  );
};

export default NotificationWidgets;
