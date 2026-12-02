import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';


interface ImmersiveModeProps {
  active: boolean;
  onExit: () => void;
  children: React.ReactNode;
  /** Optional reader background theme so immersive mode honors it. */
  backgroundClass?: string;
}

export const ImmersiveMode: React.FC<ImmersiveModeProps> = ({
  active,
  onExit,
  children,
  backgroundClass,
}) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [showToolbar, setShowToolbar] = useState(false);
  const [hideTimeout, setHideTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onExit();
      }
    },
    [onExit]
  );

  useEffect(() => {
    if (active) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [active, handleKeyDown]);

  useEffect(() => {
    return () => {
      if (hideTimeout) {
        clearTimeout(hideTimeout);
      }
    };
  }, [hideTimeout]);

  const handleContentClick = () => {
    setShowToolbar((prev) => !prev);
    
    if (!showToolbar) {
      if (hideTimeout) {
        clearTimeout(hideTimeout);
      }
      const timeout = setTimeout(() => {
        setShowToolbar(false);
      }, 3000);
      setHideTimeout(timeout);
    }
  };

  const handleToolbarInteraction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hideTimeout) {
      clearTimeout(hideTimeout);
    }
    const timeout = setTimeout(() => {
      setShowToolbar(false);
    }, 3000);
    setHideTimeout(timeout);
  };

  if (!active) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
        className={`fixed inset-0 z-[100] overflow-auto ${
          backgroundClass ?? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
        }`}
        onClick={handleContentClick}
      >
        {/* Minimal Toolbar */}
        <AnimatePresence>
          {showToolbar && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[110]"
              onClick={handleToolbarInteraction}
            >
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-800/90 backdrop-blur-sm rounded-full shadow-2xl border border-gray-700">
                <span className="text-text-muted text-sm">{t('reader.immersiveMode')}</span>
                <div className="w-px h-4 bg-gray-600" />
                <Button variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    onExit();
                  }}
                  className="px-3 py-1 text-sm text-text-muted hover:text-white hover:bg-gray-700 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {t('reader.exitImmersive')} (Esc)
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Area */}
        <div className="min-h-screen flex items-start justify-center py-16 px-4">
          <div className="max-w-3xl w-full text-gray-100">
            {children}
          </div>
        </div>

        {/* Exit Hint (bottom) */}
        <AnimatePresence>
          {!showToolbar && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="fixed bottom-4 left-1/2 transform -translate-x-1/2 text-text-muted text-sm"
            >
              点击任意处或按 Esc 退出
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};

export default ImmersiveMode;