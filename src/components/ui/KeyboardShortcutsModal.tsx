import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Keyboard } from 'lucide-react';
import { useApp } from '../../context/useApp';
import Button from './Button';


interface ShortcutCategory {
  title: string;
  titleKey: string;
  shortcuts: { keys: string[]; descKey: string }[];
}

const SHORTCUT_CATEGORIES: ShortcutCategory[] = [
  {
    title: 'Navigation',
    titleKey: 'shortcuts.navigation',
    shortcuts: [
      { keys: ['⌘', 'K'], descKey: 'shortcuts.openSearch' },
      { keys: ['G', 'H'], descKey: 'shortcuts.goToHome' },
      { keys: ['G', 'A'], descKey: 'shortcuts.goToArticles' },
      { keys: ['G', 'S'], descKey: 'shortcuts.goToSettings' },
    ],
  },
  {
    title: 'Reading',
    titleKey: 'shortcuts.reading',
    shortcuts: [
      { keys: ['←'], descKey: 'shortcuts.prevArticle' },
      { keys: ['→'], descKey: 'shortcuts.nextArticle' },
      { keys: ['Space'], descKey: 'shortcuts.playPause' },
      { keys: ['⌘', 'B'], descKey: 'shortcuts.bookmark' },
      { keys: ['E'], descKey: 'shortcuts.highlight' },
    ],
  },
  {
    title: 'Quiz',
    titleKey: 'shortcuts.quiz',
    shortcuts: [
      { keys: ['Space'], descKey: 'shortcuts.nextQuestion' },
      { keys: ['1-4'], descKey: 'shortcuts.selectAnswer' },
      { keys: ['⌘', 'R'], descKey: 'shortcuts.retryQuiz' },
    ],
  },
  {
    title: 'General',
    titleKey: 'shortcuts.general',
    shortcuts: [
      { keys: ['⌘', 'D'], descKey: 'shortcuts.toggleDarkMode' },
      { keys: ['?'], descKey: 'shortcuts.showHelp' },
      { keys: ['Esc'], descKey: 'shortcuts.closeModal' },
    ],
  },
];

interface KeyboardShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({ open, onClose }) => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !modalRef.current) return;
    const focusable = modalRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length > 0) focusable[0].focus();
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`relative z-50 w-full max-w-lg max-h-[80vh] rounded-card shadow-2xl overflow-hidden border ${
              darkMode
                ? 'bg-gray-800 border-gray-700 shadow-black/50'
                : 'bg-white border-gray-200 shadow-gray-300/30'
            }`}
          >
            <div className={`flex items-center justify-between px-6 py-4 border-b shrink-0 ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <div className="flex items-center gap-2">
                <Keyboard className={`w-5 h-5 ${darkMode ? 'text-text-muted' : 'text-gray-600'}`} />
                <h2 className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {t('shortcuts.title')}
                </h2>
              </div>
              <Button variant="ghost"
                onClick={onClose}
                aria-label={t('common.close', '关闭')}
                className={`p-1.5 rounded-lg transition-colors ${
                  darkMode
                    ? 'text-text-muted hover:bg-gray-700 hover:text-white'
                    : 'text-text-muted hover:bg-gray-100 hover:text-gray-700'
                }`}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </Button>
            </div>

            <div className="overflow-y-auto max-h-[calc(80vh-60px)] p-6">
              <div className="space-y-6">
                {SHORTCUT_CATEGORIES.map(category => (
                  <div key={category.title}>
                    <h3 className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
                      darkMode ? 'text-text-muted' : 'text-text-muted'
                    }`}>
                      {t(category.titleKey)}
                    </h3>
                    <div className="space-y-1.5">
                      {category.shortcuts.map((shortcut, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center justify-between py-1.5 px-2 rounded-lg ${
                            darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'
                          }`}
                        >
                          <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                            {t(shortcut.descKey)}
                          </span>
                          <div className="flex items-center gap-1">
                            {shortcut.keys.map((key, kidx) => (
                              <React.Fragment key={kidx}>
                                <kbd className={`inline-flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-md border text-xs font-mono ${
                                  darkMode
                                    ? 'bg-gray-700 border-gray-600 text-gray-200'
                                    : 'bg-gray-100 border-gray-200 text-gray-700'
                                }`}>
                                  {key}
                                </kbd>
                                {kidx < shortcut.keys.length - 1 && (
                                  <span className={`text-2xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>+</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default KeyboardShortcutsModal;

