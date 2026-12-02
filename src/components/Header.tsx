import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Heart, Search, Sun, Moon, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import NotificationBell from './NotificationBell';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showSearch?: boolean;
  onBack?: () => void;
  rightActions?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  showSearch = true,
  onBack,
  rightActions,
}) => {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useApp();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prevScrollY = useRef(0);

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
          className={`fixed top-0 left-0 right-0 lg:left-[var(--sidebar-w)] z-40 transition-shadow duration-200 ${
            scrolled
              ? 'backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 shadow-md border-b border-white/20 dark:border-gray-700/30'
              : 'bg-white/95 dark:bg-gray-900/95 border-b border-gray-100 dark:border-gray-800'
          }`}
        >
          <div className="h-12 sm:h-14 flex items-center justify-between px-3 sm:px-4">
            <div className="flex items-center min-w-0">
              {showBack ? (
                <button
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
                  aria-label="返回"
                  className={`flex items-center gap-1 p-2 -ml-1 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 ${
                    darkMode
                      ? 'text-gray-300 hover:text-indigo-400 hover:bg-gray-800'
                      : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-100'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span className="text-sm hidden sm:inline">返回</span>
                </button>
              ) : (
                <button
                  onClick={() => navigate('/')}
                  aria-label="返回首页"
                  className="flex items-center gap-2 p-1 -ml-1 rounded-lg hover:scale-105 hover:rotate-2 transition-transform focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center shadow-sm">
                    <BookOpen className="w-4 h-4 text-white" />
                  </div>
                  <span className={`font-bold text-lg hidden sm:block ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    老刘爱英语
                  </span>
                </button>
              )}
            </div>

            {title && (
              <h1 className={`text-base font-semibold truncate max-w-[200px] mx-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {title}
              </h1>
            )}

            <div className="flex items-center gap-1">
              {showSearch && (
                <button
                  onClick={() => navigate('/search')}
                  aria-label="搜索"
                  className={`p-2 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 ${
                    darkMode
                      ? 'text-gray-400 hover:text-indigo-400 hover:bg-gray-700'
                      : 'text-gray-500 hover:text-indigo-600 hover:bg-gray-100'
                  }`}
                >
                  <Search className="w-5 h-5" />
                </button>
              )}

              <button
                onClick={() => navigate('/vocabulary')}
                aria-label="收藏"
                className={`p-2 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 ${
                  darkMode
                    ? 'text-gray-400 hover:text-indigo-400 hover:bg-gray-700'
                    : 'text-gray-500 hover:text-indigo-600 hover:bg-gray-100'
                }`}
              >
                <Heart className="w-5 h-5" />
              </button>

              <button
                onClick={toggleDarkMode}
                aria-label={darkMode ? '切换到亮色模式' : '切换到暗色模式'}
                className={`p-2 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 ${
                  darkMode
                    ? 'text-gray-400 hover:text-yellow-400 hover:bg-gray-700'
                    : 'text-gray-500 hover:text-indigo-600 hover:bg-gray-100'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <NotificationBell />

              {rightActions}
            </div>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

export default Header;

