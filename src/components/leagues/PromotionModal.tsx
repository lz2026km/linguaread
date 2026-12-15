import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowDown, X } from 'lucide-react';
import { useApp } from '../../context/useApp';
import LeagueBadge, { LeagueTier } from './LeagueBadge';
import Button from '../ui/Button';


interface PromotionModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'promotion' | 'relegation';
  fromTier: LeagueTier;
  toTier: LeagueTier;
  rank: number;
}

const PromotionModal: React.FC<PromotionModalProps> = ({
  isOpen,
  onClose,
  type,
  fromTier,
  toTier,
  rank,
}) => {
  const { darkMode } = useApp();
  const isPromotion = type === 'promotion';

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 30 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="promotion-modal-title"
            className={`fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm rounded-card p-6 shadow-2xl ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}
          >
            <Button aria-label="关闭" variant="ghost"
              onClick={onClose}
              className={`absolute top-3 right-3 p-1 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700 text-text-muted' : 'hover:bg-gray-100 text-text-muted'
              }`}
            >
              <X className="w-5 h-5" />
            </Button>

            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
                className="mb-4"
              >
                <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
                  isPromotion
                    ? 'bg-green-100 dark:bg-green-900/30'
                    : 'bg-red-100 dark:bg-red-900/30'
                }`}>
                  {isPromotion ? (
                    <ArrowUp className="w-8 h-8 text-green-500" />
                  ) : (
                    <ArrowDown className="w-8 h-8 text-red-500" />
                  )}
                </div>
              </motion.div>

              <h2 id="promotion-modal-title" className={`text-xl font-bold mb-2 ${
                isPromotion ? 'text-green-500' : 'text-red-500'
              }`}>
                {isPromotion ? '🎉 晋级成功！' : '😞 不幸降级'}
              </h2>

              <p className={`text-sm mb-4 ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                {isPromotion
                  ? `恭喜！你从 ${fromTier} 晋级到了 ${toTier}！`
                  : `很遗憾，你从 ${fromTier} 降级到了 ${toTier}`}
              </p>

              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="text-center">
                  <LeagueBadge tier={fromTier} size="lg" showLabel />
                </div>
                <div className={`text-2xl ${isPromotion ? 'text-green-500' : 'text-red-500'}`}>
                  →
                </div>
                <div className="text-center">
                  <LeagueBadge tier={toTier} size="lg" showLabel />
                </div>
              </div>

              <p className={`text-xs mb-4 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                本周排名第 {rank} 名              </p>

              <Button variant="primary"
                onClick={onClose}
                className={`w-full py-3 rounded-control font-medium transition-colors ${
                  isPromotion
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-indigo-500 text-white hover:bg-indigo-600'
                }`}
              >
                继续加油
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PromotionModal;

