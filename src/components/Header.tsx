import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, Heart, Search, Sun, Moon, BookOpen } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { routes } from '../routes/routesConfig';
import { useApp } from '../context/useApp';
import NotificationBell from './NotificationBell';
import SearchModal from './search/SearchModal';
import Button from './ui/Button';
import HeaderExtrasBridge from './HeaderExtrasBridge';


interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showSearch?: boolean;
  onBack?: () => void;
  rightActions?: React.ReactNode;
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

const Header: React.FC<HeaderProps> = ({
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

  return (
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
                  onClick={() => setSearchOpen(true)}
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
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <HeaderExtrasBridge />
    </AnimatePresence>
  );
};

export default Header;
