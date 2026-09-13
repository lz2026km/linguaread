import React, { useEffect, useCallback, useState } from 'react';
import DesktopSidebar from './DesktopSidebar';
import SkipLink from './ui/SkipLink';
import LiveRegion from './ui/LiveRegion';
import OnboardingOverlay from './ui/OnboardingOverlay';
import InstallPrompt from './ui/InstallPrompt';
import UpdatePrompt from './ui/UpdatePrompt';
import KeyboardShortcutsModal from './ui/KeyboardShortcutsModal';
import CommandPalette from './CommandPalette';
import OfflineBanner from './OfflineBanner';
import ScrollToTopFab from './ScrollToTopFab';
import QuickActions from './QuickActions';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      setCommandPaletteOpen(prev => !prev);
    }
    if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const el = e.target as HTMLElement;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable) return;
      setShortcutsOpen(prev => !prev);
    }
    if (e.key === 'Escape') {
      setCommandPaletteOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen flex">
      <SkipLink />
      <LiveRegion message="" />
      <OnboardingOverlay />
      <InstallPrompt />
      <UpdatePrompt />
      <KeyboardShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      <CommandPalette open={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} />
      <OfflineBanner />
      <ScrollToTopFab />

      <DesktopSidebar />

      <main
        id="main-content"
        className="flex-1 min-w-0 lg:ml-56"
      >
        {children}
      </main>

      <QuickActions />
    </div>
  );
};

export default Layout;
