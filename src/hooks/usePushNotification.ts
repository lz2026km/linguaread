import { useState, useEffect, useCallback, useRef } from 'react';

interface PushNotificationOptions {
  vapidPublicKey?: string;
  apiEndpoint?: string;
  onNotification?: (notification: Notification) => void;
  onClick?: (notification: Notification) => void;
}

interface NotificationPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  image?: string;
  url?: string;
  tag?: string;
}

interface UsePushNotificationReturn {
  isSupported: boolean;
  permission: NotificationPermission;
  subscription: PushSubscription | null;
  isSubscribed: boolean;
  requestPermission: () => Promise<NotificationPermission>;
  subscribe: () => Promise<PushSubscription | null>;
  unsubscribe: () => Promise<boolean>;
  sendNotification: (payload: NotificationPayload) => void;
  error: string | null;
}

const DEFAULT_VAPID_KEY = 'BEl62iUYgUivxVkvSCuGzZv3gYd5SS0PHx6hRmZbE0cTFMuEWkM4R6ZnOYnOBn8RjJt7QhO7JzR3MZ-4K7m3Xg';

const usePushNotification = (options: PushNotificationOptions = {}): UsePushNotificationReturn => {
  const {
    vapidPublicKey = DEFAULT_VAPID_KEY,
    apiEndpoint,
    onNotification,
    onClick,
  } = options;

  const [isSupported, setIsSupported] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);
  const [error, setError] = useState<string | null>(null);
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    const supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    setIsSupported(supported);
    if (supported) {
      setPermission(Notification.permission);
    }
  }, []);

  useEffect(() => {
    if (!isSupported) return;

    navigator.serviceWorker?.ready.then(reg => {
      registrationRef.current = reg;
      reg.pushManager.getSubscription().then(sub => {
        setSubscription(sub);
      });
    }).catch(() => {
      // Service worker not available
    });
  }, [isSupported]);

  useEffect(() => {
    if (!isSupported) return;

    const handleNotification = (e: PushEvent) => {
      onNotification?.((e as any).notification);
    };

    const handleClick = (e: PushEvent) => {
      ((e as any).notification as Notification)?.close();
      onClick?.((e as any).notification);
      if ((e as any).notification.data?.url) {
        window.focus();
        window.open((e as any).notification.data.url, '_blank');
      }
    };

    navigator.serviceWorker?.addEventListener('message', (e) => {
      if (e.data?.type === 'notification') {
        handleNotification(e as any);
      }
    });

    return () => {
      navigator.serviceWorker?.removeEventListener('message', handleNotification as any);
    };
  }, [isSupported, onNotification, onClick]);

  const requestPermission = useCallback(async (): Promise<NotificationPermission> => {
    if (!isSupported) return 'denied';

    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result;
    } catch (err) {
      setError('请求通知权限失败');
      return 'denied';
    }
  }, [isSupported]);

  const subscribe = useCallback(async (): Promise<PushSubscription | null> => {
    if (!isSupported || !registrationRef.current) return null;

    try {
      const perm = await requestPermission();
      if (perm !== 'granted') {
        setError('通知权限被拒绝');
        return null;
      }

      const applicationServerKey = urlBase64ToUint8Array(vapidPublicKey);
      const sub = await registrationRef.current.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey,
      });

      setSubscription(sub);
      setError(null);

      if (apiEndpoint) {
        await fetch(apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sub),
        });
      }

      return sub;
    } catch (err) {
      setError('订阅推送失败');
      return null;
    }
  }, [isSupported, vapidPublicKey, apiEndpoint, requestPermission]);

  const unsubscribe = useCallback(async (): Promise<boolean> => {
    if (!subscription) return false;

    try {
      await subscription.unsubscribe();
      setSubscription(null);
      return true;
    } catch {
      setError('取消订阅失败');
      return false;
    }
  }, [subscription]);

  const sendNotification = useCallback((payload: NotificationPayload) => {
    if (!isSupported || permission !== 'granted') return;

    const notification = new Notification(payload.title, {
      body: payload.body,
      icon: payload.icon || '/icons/notification-icon.png',
      badge: payload.badge || '/icons/badge-icon.png',
      tag: payload.tag || 'linguaread-notification',
      data: { url: payload.url },
    } as NotificationOptions);

    notification.onclick = () => {
      notification.close();
      onClick?.(notification);
      if (payload.url) {
        window.focus();
        window.open(payload.url, '_blank');
      }
    };
  }, [isSupported, permission, onClick]);

  return {
    isSupported,
    permission,
    subscription,
    isSubscribed: !!subscription,
    requestPermission,
    subscribe,
    unsubscribe,
    sendNotification,
    error,
  };
};

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i++) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export default usePushNotification;
