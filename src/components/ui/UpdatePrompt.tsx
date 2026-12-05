import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, X } from 'lucide-react';
import { applyUpdate } from '../../services/pwa';
import Button from './Button';


const UpdatePrompt: React.FC = () => {
  const [show, setShow] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onUpdate = () => {
      setShow(true);
      setError(null);
      setUpdating(false);
    };
    window.addEventListener('sw-update-available', onUpdate as EventListener);
    return () => window.removeEventListener('sw-update-available', onUpdate as EventListener);
  }, []);

  const update = () => {
    if (!applyUpdate()) {
      setUpdating(false);
      setError('未找到可应用的新版本，请稍后重新检查');
      return;
    }
    setError(null);
    setUpdating(true);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] flex justify-center px-4 w-full max-w-lg pointer-events-none"
        >
          <div className="pointer-events-auto flex flex-col gap-2 px-4 py-3 rounded-control bg-white border border-gray-200 shadow-xl dark:bg-gray-800 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <RefreshCw size={16} className="text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">发现新版本</p>
              <Button variant="primary"
                onClick={update}
                disabled={updating}
                className="px-3 py-1.5 text-sm font-medium rounded-lg bg-indigo-600 text-white dark:text-white hover:bg-indigo-700 transition-colors flex-shrink-0"
              >
                {updating ? '更新中…' : '立即更新'}
              </Button>
              <Button variant="ghost"
                onClick={() => setShow(false)}
                className="text-text-muted hover:text-gray-600 dark:hover:text-text-muted flex-shrink-0"
                aria-label="稍后"
              >
                <X size={14} />
              </Button>
            </div>
            {error && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400 pl-7">
                {error}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default UpdatePrompt;
