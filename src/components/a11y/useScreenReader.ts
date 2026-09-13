import { useContext } from 'react';
import { ScreenReaderContext, type ScreenReaderContextType } from './ScreenReaderContext';

export function useScreenReader(): ScreenReaderContextType {
  const context = useContext(ScreenReaderContext);
  if (!context) {
    return {
      announce: () => {},
      announceAssertive: () => {},
      announcePolite: () => {},
      clearAnnouncements: () => {},
      isSupported: false,
    };
  }
  return context;
}

export default useScreenReader;
