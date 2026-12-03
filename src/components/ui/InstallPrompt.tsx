import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { safeGet, safeSet } from '../../utils/storage';
import Button from './Button';


const STORAGE_KEY = 'linguaread_install_dismissed';

const InstallPrompt: React.FC = () => {
  const [show, setShow] = useState(false);
  const deferredPrompt = useRef<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    if (safeGet(STORAGE_KEY, null)) return;

    const handler = (e: Event) => {
      e.preventDefault();
      deferredPrompt.current = e as BeforeInstallPromptEvent;
      setShow(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => setShow(false), 10000);
    return () => clearTimeout(timer);
  }, [show]);

  const install = async () => {
    deferredPrompt.current?.prompt();
    await deferredPrompt.current?.userChoice;
    deferredPrompt.current = null;
    setShow(false);
  };

  const dismiss = () => {
    safeSet(STORAGE_KEY, '1');
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 inset-x-0 z-50 p-4"
        >
          <div className="mx-auto max-w-md flex items-center gap-3 p-4 rounded-control bg-white border border-gray-200 shadow-lg dark:bg-gray-800 dark:border-gray-700">
            <Download size={20} className="text-indigo-600 shrink-0" />
            <p className="flex-1 text-sm font-medium text-gray-900 dark:text-gray-100">
              Add LinguaRead to your home screen
            </p>
            <Button variant="primary"
              onClick={install}
              className="px-3 py-1.5 text-sm font-medium rounded-lg bg-indigo-600 text-white dark:text-white hover:bg-indigo-700 transition-colors"
            >
              Install
            </Button>
            <Button variant="ghost" onClick={dismiss} aria-label="关闭安装提示" className="text-text-muted hover:text-gray-600">
              <X size={16} aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default InstallPrompt;
