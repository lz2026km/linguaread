import React, { useState, useCallback, useEffect, useRef, ReactNode } from 'react';
import {
  ScreenReaderContext,
  ANNOUNCEMENT_TIMEOUT,
  MAX_QUEUE_SIZE,
  type AriaLive,
  type Announcement,
} from './ScreenReaderContext';
import { useScreenReader } from './useScreenReader';

interface ScreenReaderProviderProps {
  children: ReactNode;
}

export const ScreenReaderProvider: React.FC<ScreenReaderProviderProps> = ({ children }) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isSupported, setIsSupported] = useState(true);
  const queueRef = useRef<Announcement[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!window.matchMedia) {
      setIsSupported(false);
    }
  }, []);

  const clearAnnouncements = useCallback(() => {
    setAnnouncements([]);
    queueRef.current = [];
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  }, []);

  const processQueue = useCallback(() => {
    if (queueRef.current.length === 0) return;

    const next = queueRef.current.shift();
    if (!next) return;

    setAnnouncements(prev => {
      const updated = [...prev, next];
      return updated.slice(-MAX_QUEUE_SIZE);
    });

    timerRef.current = setTimeout(() => {
      setAnnouncements(prev => prev.filter(a => a.id !== next.id));
      processQueue();
    }, ANNOUNCEMENT_TIMEOUT);
  }, []);

  const announce = useCallback((message: string, priority: AriaLive = 'polite') => {
    if (!message.trim()) return;

    const announcement: Announcement = {
      id: `sr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      message: message.trim(),
      priority,
      timestamp: Date.now(),
    };

    if (priority === 'assertive') {
      queueRef.current.unshift(announcement);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setAnnouncements(prev => [...prev.filter(a => a.priority !== 'assertive'), announcement]);
      timerRef.current = setTimeout(() => {
        setAnnouncements(prev => prev.filter(a => a.id !== announcement.id));
      }, ANNOUNCEMENT_TIMEOUT);
    } else {
      queueRef.current.push(announcement);
      processQueue();
    }
  }, [processQueue]);

  const announceAssertive = useCallback((message: string) => {
    announce(message, 'assertive');
  }, [announce]);

  const announcePolite = useCallback((message: string) => {
    announce(message, 'polite');
  }, [announce]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <ScreenReaderContext.Provider value={{ announce, announceAssertive, announcePolite, clearAnnouncements, isSupported }}>
      <>
        {children}
        <div className="sr-only" aria-live="polite" aria-atomic="true" role="status">
          {announcements
            .filter(a => a.priority === 'polite')
            .map(a => (
              <span key={a.id}>{a.message}</span>
            ))}
        </div>
        <div className="sr-only" aria-live="assertive" aria-atomic="true" role="alert">
          {announcements
            .filter(a => a.priority === 'assertive')
            .map(a => (
              <span key={a.id}>{a.message}</span>
            ))}
        </div>
      </>
    </ScreenReaderContext.Provider>
  );
};

interface ScreenReaderAnnouncerProps {
  message: string;
  priority?: AriaLive;
  clearOnUnmount?: boolean;
}

export const ScreenReaderAnnouncer: React.FC<ScreenReaderAnnouncerProps> = ({
  message,
  priority = 'polite',
  clearOnUnmount = false,
}) => {
  const { announce, clearAnnouncements } = useScreenReader();
  const lastMessageRef = useRef<string>('');

  useEffect(() => {
    if (message && message !== lastMessageRef.current) {
      announce(message, priority);
      lastMessageRef.current = message;
    }
  }, [message, priority, announce]);

  useEffect(() => {
    return () => {
      if (clearOnUnmount) {
        clearAnnouncements();
      }
    };
  }, [clearOnUnmount, clearAnnouncements]);

  return null;
};

interface LiveRegionProps {
  children: ReactNode;
  priority?: AriaLive;
  className?: string;
}

export const LiveRegion: React.FC<LiveRegionProps> = ({ children, priority = 'polite', className = '' }) => {
  return (
    <div
      aria-live={priority}
      aria-atomic="true"
      role={priority === 'assertive' ? 'alert' : 'status'}
      className={`sr-only ${className}`}
    >
      {children}
    </div>
  );
};

export default ScreenReaderAnnouncer;
