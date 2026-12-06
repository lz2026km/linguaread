import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, Heart, Search, Sun, Moon, BookOpen } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { routes } from '../routes/routesConfig';
import { useApp } from '../context/useApp';
import NotificationBell from './NotificationBell';
import Button from './ui/Button';
import { useHeaderSlot, headerPropsSignature } from './perf/HeaderSlot';

// PERF: these two modules pull in the search corpus (search modal) and the
// realtime suggestion engine + user menu (header extras). Keeping them as
// static imports forced the initial route to parse ~30MB of data. They are now
// separate chunks; SearchModal only mounts after the user first opens search.
const SearchModal = React.lazy(() => import('./search/SearchModal'));
const HeaderExtrasBridge = React.lazy(() => import('./HeaderExtrasBridge'));

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, options?: { timeout?: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

const scheduleIdle = (callback: () => void): (() => void) => {
  const idleWindow = window as IdleWindow;
  if (typeof idleWindow.requestIdleCallback === 'function') {
    const handle = idleWindow.requestIdleCallback(callback, { timeout: 2500 });
    return () => idleWindow.cancelIdleCallback?.(handle);
  }
  const handle = window.setTimeout(callback, 1500);
  return () => window.clearTimeout(handle);
};


interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showSearch?: boolean;
  onBack?: () => void;
  rightActions?: React.ReactNode;
  /** Internal: set by Layout for the single persistent header instance. */
  slot?: boolean;
}

/** Resolve a human-readable page title from the single IA source. */
function getRouteTitle(pathname: string, isZh: boolean): string {
  const exact = routes.find((route) => route.path === pathname);
  if (exact) return isZh ? exact.labelZh : exact.label;

  const dynamic = routes
    .filter((route) => route.path.includes(':'))
    .map((route) => ({
      route,
      pattern: new RegExp(`^${route.path.replace(/:[^/]+/g, '[^/]+')}/?$`),
    }))
    .find(({ pattern }) => pattern.test(pathname));
  if (dynamic) return isZh ? dynamic.route.labelZh : dynamic.route.label;

  const prefix = routes
    .filter((route) => route.path !== '/' && pathname.startsWith(`${route.path}/`))
    .sort((a, b) => b.path.length - a.path.length)[0];
  if (prefix) return isZh ? prefix.labelZh : prefix.label;

  return isZh ? '首页' : 'Home';
}

const HeaderInner: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  showSearch = true,
  onBack,
  rightActions,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const { darkMode, toggleDarkMode } = useApp();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // Mount the heavy search modal only after the first open, and mount the
  // header extras chunk when the browser is idle.
  const [searchMounted, setSearchMounted] = useState(false);
  const [extrasMounted, setExtrasMounted] = useState(false);
  const prevScrollY = useRef(0);

  const isZh = (i18n?.language ?? 'zh-CN').startsWith('zh');
  const translate = (key: string, fallback: string) =>
    i18n?.isInitialized ? t(key, { defaultValue: fallback }) : fallback;
  const derivedTitle = useMemo(
    () => getRouteTitle(location.pathname, isZh),
    [location.pathname, isZh]
  );

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setHidden(current - prevScrollY.current > 60 && current > 120);
      setScrolled(current > 10);
      prevScrollY.current = current;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return scheduleIdle(() => setExtrasMounted(true));
  }, []);

  return (
    <>
      <AnimatePresence>
      {!hidden && (
        <motion.header
          initial={{ y: 0 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className={`fixed top-0 left-0 right-0 lg:left-[var(--sidebar-w)] z-sticky transition-shadow duration-base ${
            scrolled
              ? 'surface backdrop-blur-xl shadow-e2 border-b border-default'
              : 'surface border-b border-subtle'
          }`}
        >
          <div className="h-12 sm:h-14 flex items-center justify-between px-3 sm:px-4">
            <div className="flex items-center min-w-0">
              {showBack ? (
                <Button variant="ghost"
                  onClick={() => {
                    if (onBack) {
                      onBack();
                      return;
                    }
                    const idx = (window.history.state && typeof window.history.state.idx === 'number')
                      ? window.history.state.idx
                      : 0;
                    if (idx > 0) {
                      navigate(-1);
                    } else {
                      navigate('/');
                    }
                  }}
                  aria-label={translate('common.back', '返回')}
                  className="flex items-center gap-1 p-2 -ml-1 rounded-full transition-all duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 text-muted hover:text-indigo-600 hover:bg-surface-raised"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span className="text-sm hidden sm:inline">{translate('common.back', '返回')}</span>
                </Button>
              ) : (
                <Button variant="ghost"
                  onClick={() => navigate('/')}
                  aria-label={translate('nav.home', '返回首页')}
                  className="flex items-center gap-2 p-1 -ml-1 rounded-lg hover:scale-105 hover:rotate-2 transition-transform duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-control flex items-center justify-center shadow-e1">
                    <BookOpen className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-lg hidden sm:block text-text-primary">老刘爱英语</span>
                </Button>
              )}
            </div>

            <h1 className="text-base font-semibold truncate max-w-[200px] mx-2 text-text-primary">
              {title ?? derivedTitle}
            </h1>

            <div className="flex items-center gap-1">
              {showSearch && (
                <Button variant="ghost"
                  onClick={() => { setSearchMounted(true); setSearchOpen(true); }}
                  aria-label={translate('nav.search', '搜索')}
                  className="p-2 rounded-full transition-all duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 text-muted hover:text-indigo-600 hover:bg-surface-raised"
                >
                  <Search className="w-5 h-5" />
                </Button>
              )}

              <Button variant="ghost"
                onClick={() => navigate('/vocabulary')}
                aria-label={translate('nav.vocabulary', '收藏')}
                className="p-2 rounded-full transition-all duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 text-muted hover:text-indigo-600 hover:bg-surface-raised"
              >
                <Heart className="w-5 h-5" />
              </Button>

              <Button variant="ghost"
                onClick={toggleDarkMode}
                aria-label={darkMode
                  ? translate('header.lightMode', '切换到亮色模式')
                  : translate('header.darkMode', '切换到暗色模式')}
                className="p-2 rounded-full transition-all duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 text-muted hover:text-amber-500 hover:bg-surface-raised"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>

              <NotificationBell />

              {rightActions}
            </div>
          </div>
        </motion.header>
      )}
      </AnimatePresence>
      <Suspense fallback={null}>
        {searchMounted && (
          <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        )}
        {extrasMounted && <HeaderExtrasBridge />}
      </Suspense>
    </>
  );
};

/**
 * Persistent header wrapper.
 *
 * Inside Layout a HeaderSlotContext is present: page-level Header instances
 * register their props and render nothing, while Layout renders the single
 * `slot` instance. Outside Layout (tests, storybook) Header renders normally.
 */
const Header: React.FC<HeaderProps> = (props) => {
  const slot = useHeaderSlot();
  const registerId = useRef(Symbol('page-header')).current;
  const isSlotHeader = props.slot === true;
  const signature = headerPropsSignature(props);

  useEffect(() => {
    if (isSlotHeader || !slot) return;
    slot.register(registerId, {
      title: props.title,
      showBack: props.showBack,
      showSearch: props.showSearch,
      onBack: props.onBack,
      rightActions: props.rightActions,
    });
    return () => slot.unregister(registerId);
    // Signature covers the primitive props; rightActions is intentionally
    // captured on the first registration to avoid render loops.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slot, isSlotHeader, registerId, signature]);

  if (!isSlotHeader && slot) return null;
  return <HeaderInner {...props} />;
};

export default Header;
