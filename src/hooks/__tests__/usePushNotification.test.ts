import { renderHook, waitFor } from '@testing-library/react';
import usePushNotification from '../usePushNotification';

describe('usePushNotification', () => {
  const originalServiceWorker = Object.getOwnPropertyDescriptor(navigator, 'serviceWorker');
  const originalNotification = Object.getOwnPropertyDescriptor(globalThis, 'Notification');

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalServiceWorker) {
      Object.defineProperty(navigator, 'serviceWorker', originalServiceWorker);
    } else {
      Reflect.deleteProperty(navigator, 'serviceWorker');
    }
    if (originalNotification) {
      Object.defineProperty(globalThis, 'Notification', originalNotification);
    } else {
      Reflect.deleteProperty(globalThis, 'Notification');
    }
  });

  function installMocks() {
    const listeners = new Map<string, EventListener[]>();
    const serviceWorker = {
      addEventListener: vi.fn((type: string, listener: EventListener) => {
        listeners.set(type, [...(listeners.get(type) ?? []), listener]);
      }),
      removeEventListener: vi.fn((type: string, listener: EventListener) => {
        listeners.set(type, (listeners.get(type) ?? []).filter((l) => l !== listener));
      }),
      ready: Promise.resolve({
        pushManager: {
          getSubscription: vi.fn().mockRejectedValue(new Error('no subscription')),
        },
      }),
    };

    Object.defineProperty(navigator, 'serviceWorker', {
      configurable: true,
      value: serviceWorker,
    });
    Object.defineProperty(window, 'PushManager', { configurable: true, value: class {} });
    Object.defineProperty(globalThis, 'Notification', {
      configurable: true,
      value: { permission: 'default', requestPermission: vi.fn(async () => 'granted') },
    });
    return { serviceWorker, listeners };
  }

  it('tolerates a rejected getSubscription() lookup', async () => {
    installMocks();
    const { result } = renderHook(() => usePushNotification());

    await waitFor(() => expect(result.current.isSupported).toBe(true));
    await waitFor(() => expect(result.current.subscription).toBeNull());
    expect(result.current.error).toBeNull();
  });

  it('removes the exact message listener it registered on unmount', async () => {
    const { serviceWorker, listeners } = installMocks();
    const { unmount } = renderHook(() => usePushNotification({ onNotification: vi.fn() }));

    await waitFor(() => expect(serviceWorker.addEventListener).toHaveBeenCalled());
    const added = serviceWorker.addEventListener.mock.calls[0][1];
    expect(listeners.get('message')).toContain(added);

    unmount();
    expect(serviceWorker.removeEventListener).toHaveBeenCalledWith('message', added);
    expect(listeners.get('message')).toHaveLength(0);
  });
});
