import { useCallback, useEffect, useRef, useState } from 'react';

/** Chrome/Edge fire this non-standard event instead of exposing a global API. */
export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

export interface UseInstallPromptResult {
  /** True once the browser has offered an install and the user has not opted out. */
  canInstall: boolean;
  /**
   * True only after a short dwell delay. Keeps the banner from appearing the
   * instant the browser fires the event (often during initial page load).
   */
  ready: boolean;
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
/** Delay before the invitation is considered non-intrusive enough to show. */
export const INSTALL_PROMPT_DELAY_MS = 1500;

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
 * once per install decision. The `ready` flag adds a timing gate so the prompt
 * does not interrupt the first moments on a page.
 */
export function useInstallPrompt(): UseInstallPromptResult {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState(false);
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(readDismissed);
  const [isStandalone, setIsStandalone] = useState(isStandaloneMode);
  const readyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearReadyTimer = useCallback((): void => {
    if (readyTimerRef.current) {
      clearTimeout(readyTimerRef.current);
      readyTimerRef.current = null;
    }
  }, []);

  const scheduleReady = useCallback((): void => {
    clearReadyTimer();
    setReady(false);
    readyTimerRef.current = setTimeout(() => {
      readyTimerRef.current = null;
      setReady(true);
    }, INSTALL_PROMPT_DELAY_MS);
  }, [clearReadyTimer]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const onBeforeInstallPrompt = (event: Event): void => {
      // Required to keep the event promptable on Chromium.
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
      const shouldOffer = !readDismissed() && !isStandaloneMode();
      setCanInstall(shouldOffer);
      if (shouldOffer) scheduleReady();
      else clearReadyTimer();
    };
    const onAppInstalled = (): void => {
      clearReadyTimer();
      setReady(false);
      setPromptEvent(null);
      setCanInstall(false);
    };
    const onDisplayModeChange = (): void => {
      const standalone = isStandaloneMode();
      setIsStandalone(standalone);
      if (standalone) {
        clearReadyTimer();
        setReady(false);
        setCanInstall(false);
      }
    };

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
      clearReadyTimer();
      if (media) {
        if (typeof media.removeEventListener === 'function') {
          media.removeEventListener('change', onDisplayModeChange);
        } else if (typeof media.removeListener === 'function') {
          media.removeListener(onDisplayModeChange);
        }
      }
    };
  }, [clearReadyTimer, scheduleReady]);

  const dismiss = useCallback((): void => {
    try {
      window.localStorage.setItem(INSTALL_DISMISS_KEY, '1');
    } catch {
      // Storage can be unavailable (private mode); the in-memory state still holds.
    }
    clearReadyTimer();
    setReady(false);
    setDismissed(true);
    setCanInstall(false);
    setPromptEvent(null);
  }, [clearReadyTimer]);

  const install = useCallback(async (): Promise<boolean> => {
    if (!promptEvent) return false;
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') {
        clearReadyTimer();
        setReady(false);
        setCanInstall(false);
        setPromptEvent(null);
        return true;
      }
      // The browser sheet was declined: treat it as a dismissal for this app.
      dismiss();
      return false;
    } catch {
      clearReadyTimer();
      setReady(false);
      setCanInstall(false);
      setPromptEvent(null);
      return false;
    }
  }, [promptEvent, clearReadyTimer, dismiss]);

  return { canInstall, ready, dismissed, isStandalone, install, dismiss };
}

export default useInstallPrompt;
