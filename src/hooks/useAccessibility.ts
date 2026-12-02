import { useState, useEffect, useCallback } from 'react';

interface AccessibilityState {
  prefersReducedMotion: boolean;
  prefersHighContrast: boolean;
  prefersDarkScheme: boolean;
  fontSize: number;
  lineHeight: number;
  isScreenReader: boolean;
  isKeyboardUser: boolean;
  announceToSR: (message: string, priority?: 'polite' | 'assertive') => void;
  setFontSize: (size: number) => void;
  setLineHeight: (height: number) => void;
  toggleReducedMotion: () => void;
  toggleHighContrast: () => void;
}

const STORAGE_KEY = 'linguaread_a11y';

const useAccessibility = (): AccessibilityState => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [prefersHighContrast, setPrefersHighContrast] = useState(false);
  const [prefersDarkScheme, setPrefersDarkScheme] = useState(false);
  const [fontSize, setFontSizeState] = useState(16);
  const [lineHeight, setLineHeightState] = useState(1.6);
  // No reliable standard API exists for screen-reader detection; consumers use
  // this flag to adjust announcements while we avoid a dead state setter.
  const isScreenReader = false;
  const [isKeyboardUser, setIsKeyboardUser] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const contrastQuery = window.matchMedia('(prefers-contrast: more)');
    const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

    setPrefersReducedMotion(motionQuery.matches);
    setPrefersHighContrast(contrastQuery.matches);
    setPrefersDarkScheme(darkQuery.matches);

    const handleMotion = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    const handleContrast = (e: MediaQueryListEvent) => setPrefersHighContrast(e.matches);
    const handleDark = (e: MediaQueryListEvent) => setPrefersDarkScheme(e.matches);

    motionQuery.addEventListener('change', handleMotion);
    contrastQuery.addEventListener('change', handleContrast);
    darkQuery.addEventListener('change', handleDark);

    return () => {
      motionQuery.removeEventListener('change', handleMotion);
      contrastQuery.removeEventListener('change', handleContrast);
      darkQuery.removeEventListener('change', handleDark);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        setIsKeyboardUser(true);
      }
    };
    const handleMouseDown = () => setIsKeyboardUser(false);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.fontSize) setFontSizeState(data.fontSize);
        if (data.lineHeight) setLineHeightState(data.lineHeight);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    document.documentElement.style.lineHeight = `${lineHeight}`;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ fontSize, lineHeight }));
    } catch {
      // ignore
    }
  }, [fontSize, lineHeight]);

  const setFontSize = useCallback((size: number) => {
    const clamped = Math.max(12, Math.min(24, size));
    setFontSizeState(clamped);
  }, []);

  const setLineHeight = useCallback((height: number) => {
    const clamped = Math.max(1.2, Math.min(2.5, height));
    setLineHeightState(clamped);
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setPrefersReducedMotion(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('reduce-motion');
      } else {
        document.documentElement.classList.remove('reduce-motion');
      }
      return next;
    });
  }, []);

  const toggleHighContrast = useCallback(() => {
    setPrefersHighContrast(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('high-contrast');
      } else {
        document.documentElement.classList.remove('high-contrast');
      }
      return next;
    });
  }, []);

  const announceToSR = useCallback((message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const region = document.getElementById(`aria-live-${priority}`);
    if (region) {
      region.textContent = '';
      requestAnimationFrame(() => {
        region.textContent = message;
      });
    }
  }, []);

  return {
    prefersReducedMotion,
    prefersHighContrast,
    prefersDarkScheme,
    fontSize,
    lineHeight,
    isScreenReader,
    isKeyboardUser,
    announceToSR,
    setFontSize,
    setLineHeight,
    toggleReducedMotion,
    toggleHighContrast,
  };
};

export default useAccessibility;
