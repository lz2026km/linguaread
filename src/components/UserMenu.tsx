import React, { useRef, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, User, Settings, Globe, Info, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import { safeSet } from '../utils/storage';
import Button from './ui/Button';


interface UserMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({ isOpen, onClose }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useApp();
  const menuRef = useRef<HTMLDivElement>(null);

  const changeLanguage = useCallback((lng: string) => {
    i18n.changeLanguage(lng);
    safeSet('language', lng);
  }, [i18n]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const handleNavigate = (path: string) => {
    onClose();
    navigate(path);
  };

  const menuItems = [
    { icon: User, label: t('userMenu.profile'), action: () => handleNavigate('/settings') },
    { icon: Settings, label: t('userMenu.settings'), action: () => handleNavigate('/settings') },
    { icon: Globe, label: t('userMenu.language'), action: () => handleNavigate('/settings/language') },
    { icon: darkMode ? Sun : Moon, label: t('userMenu.darkMode'), action: toggleDarkMode },
    { icon: Info, label: t('userMenu.about'), action: () => handleNavigate('/settings') },
    { icon: LogIn, label: t('userMenu.signIn'), action: () => handleNavigate('/login') },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, y: -8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className={`absolute right-0 top-full mt-2 w-64 rounded-control shadow-xl border z-50 overflow-hidden ${
            darkMode
              ? 'bg-gray-800 border-gray-700 shadow-black/40'
              : 'bg-white border-gray-100 shadow-gray-200/60'
          }`}
        >
          <div className={`px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm">
                G
              </div>
              <div>
                <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {t('userMenu.guest')}
                </p>
                <p className="text-xs text-text-muted">{t('userMenu.guest')}</p>
              </div>
            </div>
          </div>

          <div className="py-1">
            {menuItems.slice(0, 3).map((item, idx) => (
              <Button variant="ghost"
                key={idx}
                onClick={item.action}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  darkMode
                    ? 'text-text-muted hover:bg-gray-700 hover:text-white'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className="w-4 h-4 opacity-60" />
                <span>{item.label}</span>
              </Button>
            ))}
          </div>

          <div className={`px-4 py-2 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            <p className={`text-xs font-medium mb-2 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              {t('userMenu.language')}
            </p>
            <div className="flex gap-2">
              {[
                { code: 'zh-CN', label: t('userMenu.zhCN') },
                { code: 'en-US', label: t('userMenu.enUS') },
              ].map(lang => (
                <Button variant="ghost"
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                    i18n.language === lang.code
                      ? 'bg-indigo-500 text-white border-indigo-500'
                      : darkMode
                        ? 'bg-gray-700 text-text-muted border-gray-600 hover:bg-gray-600'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {lang.label}
                </Button>
              ))}
            </div>
          </div>

          <div className={`px-4 py-2 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center justify-between">
              <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                {t('userMenu.darkMode')}
              </span>
              <Button variant="ghost"
                onClick={toggleDarkMode}
                aria-label={t('userMenu.darkMode')}
                aria-pressed={darkMode}
                className={`relative w-10 h-5 rounded-full transition-colors ${
                  darkMode ? 'bg-indigo-500' : 'bg-gray-300'
                }`}
              >
                <motion.div
                  className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow"
                  animate={{ x: darkMode ? 20 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </Button>
            </div>
          </div>

          <div className={`py-1 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            {menuItems.slice(3).map((item, idx) => (
              <Button variant="ghost"
                key={idx}
                onClick={item.action}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  darkMode
                    ? 'text-text-muted hover:bg-gray-700 hover:text-white'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className="w-4 h-4 opacity-60" />
                <span>{item.label}</span>
              </Button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default UserMenu;

