import React, { useEffect, useRef, useCallback, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, X, AlertCircle } from 'lucide-react';
import Button from './Button';


interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  onConfirm: () => void;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'destructive' | 'danger' | 'warning' | 'info';
  icon?: React.ReactNode;
}

const variantConfig = {
  default: {
    bg: 'bg-indigo-500 hover:bg-indigo-600',
    icon: null,
  },
  destructive: {
    bg: 'bg-red-500 hover:bg-red-600',
    icon: <AlertCircle className="w-5 h-5 text-red-500" />,
  },
  danger: {
    bg: 'bg-red-500 hover:bg-red-600',
    icon: <AlertCircle className="w-5 h-5 text-red-500" />,
  },
  warning: {
    bg: 'bg-amber-500 hover:bg-amber-600',
    icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
  },
  info: {
    bg: 'bg-indigo-500 hover:bg-indigo-600',
    icon: <Info className="w-5 h-5 text-indigo-500" />,
  },
};

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default',
  icon,
}) => {
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  const config = variantConfig[variant];
  const displayIcon = icon || config.icon;

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => confirmButtonRef.current?.focus(), 100);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const handleConfirm = useCallback(() => {
    onConfirm();
    onOpenChange(false);
  }, [onConfirm, onOpenChange]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/50"
            onClick={() => onOpenChange(false)}
          />
          <motion.div
            ref={dialogRef}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-md mx-4 bg-white dark:bg-gray-800 rounded-card shadow-xl overflow-hidden"
          >
            {/* Close button */}
            <Button variant="ghost"
              onClick={() => onOpenChange(false)}
              aria-label="关闭对话框"
              className="absolute top-4 right-4 p-1 text-text-muted hover:text-gray-600 dark:hover:text-text-muted rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors z-10"
            >
              <X className="w-4 h-4" />
            </Button>

            <div className="p-6">
              {/* Icon */}
              {displayIcon && (
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-gray-100 dark:bg-gray-700">
                    {displayIcon}
                  </div>
                </div>
              )}

              {/* Title */}
              <h2
                id={titleId}
                className="text-lg font-semibold text-gray-900 dark:text-gray-100 text-center"
              >
                {title}
              </h2>

              {/* Description */}
              <p
                id={descriptionId}
                className="mt-2 text-sm text-text-muted text-center"
              >
                {description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 p-6 pt-0">
              <Button variant="ghost"
                onClick={() => onOpenChange(false)}
                className="flex-1 px-4 py-2.5 text-sm font-medium rounded-control border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-text-muted hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600"
              >
                {cancelText}
              </Button>
              <Button variant="ghost"
                ref={confirmButtonRef}
                onClick={handleConfirm}
                className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-control text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 ${config.bg} ${
                  variant === 'destructive'
                    ? 'focus:ring-red-500'
                    : variant === 'warning'
                      ? 'focus:ring-amber-500'
                      : 'focus:ring-indigo-500'
                }`}
              >
                {confirmText}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmDialog;
