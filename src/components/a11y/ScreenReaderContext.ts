import { createContext } from 'react';

export type AriaLive = 'polite' | 'assertive' | 'off';

export interface Announcement {
  id: string;
  message: string;
  priority: AriaLive;
  timestamp: number;
}

export interface ScreenReaderContextType {
  announce: (message: string, priority?: AriaLive) => void;
  announceAssertive: (message: string) => void;
  announcePolite: (message: string) => void;
  clearAnnouncements: () => void;
  isSupported: boolean;
}

export const ScreenReaderContext = createContext<ScreenReaderContextType | undefined>(undefined);

export const ANNOUNCEMENT_TIMEOUT = 1000;
export const MAX_QUEUE_SIZE = 20;
