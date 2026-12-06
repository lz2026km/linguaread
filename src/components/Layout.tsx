import React, { useEffect, useCallback, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SEOProvider from './seo/SEOProvider';
import DesktopSidebar from './DesktopSidebar';
import SkipLink from './ui/SkipLink';
import LiveRegion from './ui/LiveRegion';
import OnboardingOverlay from './ui/OnboardingOverlay';
import InstallPrompt from './ui/InstallPrompt';
import UpdatePrompt from './ui/UpdatePrompt';
import KeyboardShortcutsModal from './ui/KeyboardShortcutsModal';
import OfflineBanner from './OfflineBanner';
import ScrollToTopFab from './ScrollToTopFab';
import QuickActions from './QuickActions';
import XpTracker from './XpTracker';
import BottomNav from './BottomNav';
import AppShellBridge from './legal/AppShellBridge';
import Header from './Header';
import {
  HeaderSlotContext,
  headerPropsSignature,
  type HeaderSlotContextValue,
  type HeaderSlotProps,
} from './perf/HeaderSlot';
import { trackPageView } from '../services/analytics/eventBus';
import { getAnimationsPreference } from '../context/appearancePreference';

// CommandPalette pulls in the full search corpus. Keep it out of the initial
// bundle; the chunk is fetched only the first time the palette is opened.
const CommandPalette = React.lazy(() => import('./CommandPalette'));

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [commandPaletteMounted, setCommandPaletteMounted] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [pageHeaderProps, setPageHeaderProps] = useState<HeaderSlotProps | null>(null);
  const activeHeaderIdRef = useRef<symbol | null>(null);
  const headerSignatureRef = useRef('');
  const location = useLocation();
  const { i18n } = useTranslation();
  const [animationsEnabled, setAnimationsEnabled] = useState(getAnimationsPreference);

  // Appearance page dispatches this event; storage covers cross-tab changes.
  useEffect(() => {
    const sync = () => setAnimationsEnabled(getAnimationsPreference());
    window.addEventListener('linguaread-appearance-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('linguaread-appearance-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  // Keep <html lang> in sync with the active i18n language.
  useEffect(() => {
    if (i18n?.language) document.documentElement.lang = i18n.language;
  }, [i18n?.language]);

  useEffect(() => {
    document.documentElement.style.setProperty('--sidebar-w', sidebarCollapsed ? '4rem' : '14rem');
  }, [sidebarCollapsed]);

  // Mount the lazy palette on first use so its chunk is never fetched on
  // initial page load. Keep it mounted afterwards for exit animations.
  useEffect(() => {
    if (commandPaletteOpen) setCommandPaletteMounted(true);
  }, [commandPaletteOpen]);

  // 行为分析：每次路由变化记录一次页面浏览事件
  useEffect(() => {
    try {
      trackPageView(location.pathname);
    } catch {
      // 分析服务不可用时忽略
    }
  }, [location.pathname]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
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

  const headerSlotValue = useMemo<HeaderSlotContextValue>(() => ({
    register: (id, props) => {
      activeHeaderIdRef.current = id;
      const signature = headerPropsSignature(props);
      setPageHeaderProps((prev) => {
        if (prev && headerSignatureRef.current === signature) return prev;
        headerSignatureRef.current = signature;
        return props;
      });
    },
    unregister: (id) => {
      if (activeHeaderIdRef.current !== id) return;
      activeHeaderIdRef.current = null;
      headerSignatureRef.current = '';
      setPageHeaderProps(null);
    },
  }), []);

  return (
    <MotionConfig reducedMotion={animationsEnabled ? 'user' : 'always'}>
    <div className="min-h-screen flex">
      <SkipLink />
      <LiveRegion message="" />
      <OnboardingOverlay />
      <InstallPrompt />
      <UpdatePrompt />
      <KeyboardShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      {commandPaletteMounted && (
        <React.Suspense fallback={null}>
          <CommandPalette open={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} />
        </React.Suspense>
      )}
      <OfflineBanner />
      <ScrollToTopFab />
      <XpTracker />

      <DesktopSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />

      <HeaderSlotContext.Provider value={headerSlotValue}>
        <Header slot {...(pageHeaderProps ?? {})} />
        <main
          id="main-content"
          className="flex-1 min-w-0 lg:ml-[var(--sidebar-w)] transition-[margin] duration-300"
        >
          <SEOProvider>
            <AppShellBridge>{children}</AppShellBridge>
          </SEOProvider>
        </main>
      </HeaderSlotContext.Provider>

      <QuickActions />
      <BottomNav />
    </div>
    </MotionConfig>
  );
};

export default Layout;
