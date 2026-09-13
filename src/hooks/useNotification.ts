import { useContext } from 'react';
import { NotificationContext, type NotificationContextValue } from '../components/ui/enhanced/NotificationContextObject';

export function useNotification(): NotificationContextValue {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotification must be used within NotificationProvider');
  return ctx;
}

export default useNotification;
