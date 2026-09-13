import { createContext, type ReactNode } from 'react';

export type NotificationVariant = 'default' | 'success' | 'error' | 'warning' | 'info';

export interface NotificationItem {
  id: string;
  title?: string;
  message: string;
  variant?: NotificationVariant;
  duration?: number;
  icon?: ReactNode;
}

export interface NotificationContextValue {
  show: (notification: Omit<NotificationItem, 'id'>) => void;
  dismiss: (id: string) => void;
}

export const NotificationContext = createContext<NotificationContextValue | null>(null);
