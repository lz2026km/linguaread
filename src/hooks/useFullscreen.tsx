import { useState, useEffect, useCallback, useRef } from 'react';

interface UseFullscreenReturn {
  isFullscreen: boolean;
  enter: () => Promise<void>;
  exit: () => Promise<void>;
  toggle: () => Promise<void>;
  isSupported: boolean;
}

// Vendor-prefixed fullscreen members are absent from lib.dom, so describe the
// subset this hook uses instead of casting through `any`.
interface VendorDocument extends Document {
  webkitFullscreenEnabled?: boolean;
  mozFullScreenEnabled?: boolean;
  msFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void>;
  mozCancelFullScreen?: () => Promise<void>;
  msExitFullscreen?: () => Promise<void>;
}

interface VendorElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void>;
  mozRequestFullScreen?: () => Promise<void>;
  msRequestFullscreen?: () => Promise<void>;
}

const useFullscreen = (): UseFullscreenReturn => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const vendorDoc = document as VendorDocument;
    const supported = !!(
      document.fullscreenEnabled ||
      vendorDoc.webkitFullscreenEnabled ||
      vendorDoc.mozFullScreenEnabled ||
      vendorDoc.msFullscreenEnabled
    );
    setIsSupported(supported);

    const handleFullscreenChange = () => {
      const fullscreenElement = document.fullscreenElement ||
        vendorDoc.webkitFullscreenElement ||
        vendorDoc.mozFullScreenElement ||
        vendorDoc.msFullscreenElement;
      setIsFullscreen(!!fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  const getFullscreenElement = useCallback(() => {
    return elementRef.current || document.documentElement;
  }, []);

  const enter = useCallback(async () => {
    if (!isSupported) return;

    try {
      const element = getFullscreenElement() as VendorElement;
      if (element.requestFullscreen) {
        await element.requestFullscreen();
      } else if (element.webkitRequestFullscreen) {
        await element.webkitRequestFullscreen();
      } else if (element.mozRequestFullScreen) {
        await element.mozRequestFullScreen();
      } else if (element.msRequestFullscreen) {
        await element.msRequestFullscreen();
      }
    } catch (err) {
      console.error('Failed to enter fullscreen:', err);
    }
  }, [isSupported, getFullscreenElement]);

  const exit = useCallback(async () => {
    if (!isSupported) return;

    try {
      const vendorDoc = document as VendorDocument;
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (vendorDoc.webkitExitFullscreen) {
        await vendorDoc.webkitExitFullscreen();
      } else if (vendorDoc.mozCancelFullScreen) {
        await vendorDoc.mozCancelFullScreen();
      } else if (vendorDoc.msExitFullscreen) {
        await vendorDoc.msExitFullscreen();
      }
    } catch (err) {
      console.error('Failed to exit fullscreen:', err);
    }
  }, [isSupported]);

  const toggle = useCallback(async () => {
    if (isFullscreen) {
      await exit();
    } else {
      await enter();
    }
  }, [isFullscreen, enter, exit]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F11') {
        e.preventDefault();
        toggle();
      }
      if (e.key === 'Escape' && isFullscreen) {
        exit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggle, exit, isFullscreen]);

  return {
    isFullscreen,
    enter,
    exit,
    toggle,
    isSupported,
  };
};

export default useFullscreen;
