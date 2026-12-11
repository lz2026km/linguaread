import { useCallback, useEffect, useState } from 'react';

/** Chrome/Edge fire this non-standard event instead of exposing a global API. */
export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

export interface UseInstallPromptResult {
  /** True once the browser has offered an install and the user has not opted out. */
  canInstall: boolean;
  /** Persisted opt-out: the banner must not come back after "暂不安装". */
  dismissed: boolean;
  /** Already running as an installed standalone app. */
  isStandalone: boolean;
  /** Show the native install sheet. Resolves to whether the user accepted. */
  install: () => Promise<boolean>;
  /** Permanently silence the in-app prompt (stored in localStorage). */
  dismiss: () => void;
}

export const INSTALL_DISMISS_KEY = 'linguaread.pwa.install.dismissed';

function readDismissed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(INSTALL_DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const media = typeof window.matchMedia === 'function'
    ? window.matchMedia('(display-mode: standalone)')
    : null;
  const iosStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone;
  return Boolean((media && media.matches) || iosStandalone);
}

/**
 * Captures `beforeinstallprompt`, defers the native sheet until the user taps
 * the in-app banner, and remembers dismissals so the banner is shown at most
 * once per install decision.
 */
export function useInstallPrompt(): UseInstallPromptResult {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState(false);
  const [dismissed, setDismissed] = useState(readDismissed);
  const [isStandalone, setIsStandalone] = useState(isStandaloneMode);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const onBeforeInstallPrompt = (event: Event): void => {
      // Required to keep the event promptable on Chromium.
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
      setCanInstall(!readDismissed() && !isStandaloneMode());
    };
    const onAppInstalled = (): void => {
      setPromptEvent(null);
      setCanInstall(false);
    };
    const onDisplayModeChange = (): void => setIsStandalone(isStandaloneMode());

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);

    const media = typeof window.matchMedia === 'function'
      ? window.matchMedia('(display-mode: standalone)')
      : null;
    if (media) {
      if (typeof media.addEventListener === 'function') {
        media.addEventListener('change', onDisplayModeChange);
      } else if (typeof media.addListener === 'function') {
        media.addListener(onDisplayModeChange);
      }
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
      if (media) {
        if (typeof media.removeEventListener === 'function') {
          media.removeEventListener('change', onDisplayModeChange);
        } else if (typeof media.removeListener === 'function') {
          media.removeListener(onDisplayModeChange);
        }
      }
    };
  }, []);

  const dismiss = useCallback((): void => {
    try {
      window.localStorage.setItem(INSTALL_DISMISS_KEY, '1');
    } catch {
      // Storage can be unavailable (private mode); the in-memory state still holds.
    }
    setDismissed(true);
    setCanInstall(false);
    setPromptEvent(null);
  }, []);

  const install = useCallback(async (): Promise<boolean> => {
    if (!promptEvent) return false;
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') {
        setCanInstall(false);
        setPromptEvent(null);
        return true;
      }
      // The browser sheet was declined: treat it as a dismissal for this app.
      dismiss();
      return false;
    } catch {
      setCanInstall(false);
      setPromptEvent(null);
      return false;
    }
  }, [promptEvent, dismiss]);

  return { canInstall, dismissed, isStandalone, install, dismiss };
}

export default useInstallPrompt;
