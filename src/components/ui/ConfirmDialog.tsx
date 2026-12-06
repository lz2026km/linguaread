import React, { useEffect, useRef, useCallback, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, X, AlertCircle } from 'lucide-react';
import Button from './Button';
import FocusTrap from './FocusTrap';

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
    icon: null,
  },
  destructive: {
    icon: <AlertCircle className="h-5 w-5 text-red-500" aria-hidden="true" />,
  },
  danger: {
    icon: <AlertCircle className="h-5 w-5 text-red-500" aria-hidden="true" />,
  },
  warning: {
    icon: <AlertTriangle className="h-5 w-5 text-amber-500" aria-hidden="true" />,
  },
  info: {
    icon: <Info className="h-5 w-5 text-indigo-500" aria-hidden="true" />,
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
  const titleId = useId();
  const descriptionId = useId();

  const config = variantConfig[variant];
  const displayIcon = icon || config.icon;
  const destructive = variant === 'destructive' || variant === 'danger';

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => confirmButtonRef.current?.focus(), 100);
    return () => clearTimeout(timer);
  }, [open]);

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
        <div className="fixed inset-0 z-modal flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/50"
            onClick={() => onOpenChange(false)}
            aria-hidden="true"
          />
          <FocusTrap active={open} onEscape={() => onOpenChange(false)} role="none">
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-10 mx-4 w-full max-w-md overflow-hidden rounded-card surface shadow-e3"
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onOpenChange(false)}
                aria-label="关闭对话框"
                className="absolute right-3 top-3 z-10 h-11 w-11 rounded-control p-0 text-text-muted hover:bg-surface-raised hover:text-text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>

              <div className="p-6">
                {displayIcon && (
                  <div className="mb-4 flex justify-center">
                    <div className="rounded-full bg-surface-raised p-3">{displayIcon}</div>
                  </div>
                )}

                <h2 id={titleId} className="text-center text-lg font-semibold text-text-primary">
                  {title}
                </h2>

                <p id={descriptionId} className="mt-2 text-center text-sm text-text-muted">
                  {description}
                </p>
              </div>

              <div className="flex gap-3 p-6 pt-0">
                <Button
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="flex-1"
                >
                  {cancelText}
                </Button>
                <Button
                  ref={confirmButtonRef}
                  variant={destructive ? 'danger' : 'primary'}
                  onClick={handleConfirm}
                  className="flex-1"
                >
                  {confirmText}
                </Button>
              </div>
            </motion.div>
          </FocusTrap>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmDialog;
