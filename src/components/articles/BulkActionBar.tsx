import React, { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, BookCheck, Trash2, CheckSquare, Square, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface BulkActionBarProps {
  selectedCount: number;
  totalCount: number;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onAddToFavorites: () => void;
  onMarkAsRead: () => void;
  onDelete: () => void;
  onClose: () => void;
}

const BulkActionBar: React.FC<BulkActionBarProps> = ({
  selectedCount,
  totalCount,
  onSelectAll,
  onDeselectAll,
  onAddToFavorites,
  onMarkAsRead,
  onDelete,
  onClose,
}) => {
  const { t } = useTranslation();
  const allSelected = selectedCount === totalCount;

  const handleSelectToggle = useCallback(() => {
    if (allSelected) {
      onDeselectAll();
    } else {
      onSelectAll();
    }
  }, [allSelected, onSelectAll, onDeselectAll]);

  return (
    <AnimatePresence>
      {selectedCount > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-lg"
        >
          <div className="bg-gray-900 dark:bg-gray-700 rounded-2xl shadow-2xl border border-gray-700 px-4 py-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSelectToggle}
                  className="flex items-center gap-1.5 text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {allSelected ? (
                    <CheckSquare className="w-4 h-4 text-indigo-400" />
                  ) : (
                    <Square className="w-4 h-4" />
                  )}
                  <span>{allSelected ? t('common.cancel') : t('common.done')}</span>
                </button>
                <span className="text-xs text-gray-400">
                  {selectedCount}/{totalCount} selected
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={onAddToFavorites}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors"
              >
                <Heart className="w-3.5 h-3.5" />
                {t('social.like')}
              </button>
              <button
                onClick={onMarkAsRead}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors"
              >
                <BookCheck className="w-3.5 h-3.5" />
                {t('reader.readAlong')}
              </button>
              <button
                onClick={onDelete}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-medium transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t('common.delete')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BulkActionBar;
