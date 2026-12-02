/**
 * Notification widgets: mounts the standalone notification item/preferences
 * components against the shared notification service.
 */
import React, { useState } from 'react';
import {
  getNotifications,
  markAsRead,
  deleteNotification,
  getNotificationPreferences,
} from '../../services/notifications';
import { safeSet } from '../../utils/storage';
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

const NotificationWidgets: React.FC = () => {
  const [version, setVersion] = useState(0);
  const notifications = getNotifications().map((n) => ({
    ...n,
    timestamp: n.createdAt,
  }));
  const prefs = { ...DEFAULT_PREFS, ...(getNotificationPreferences() ?? {}) };

  const refresh = () => setVersion((v) => v + 1);

  return (
    <section data-testid="notification-widgets" data-version={version} className="space-y-4">
      <div className="space-y-2">
        {notifications.length === 0 && (
          <p className="text-sm text-text-muted">No notifications yet.</p>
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
        onSave={(next) => { safeSet('linguaread_notification_settings', next); refresh(); }}
      />
      <VoiceCommandButton onCommand={() => undefined} />
    </section>
  );
};

export default NotificationWidgets;
