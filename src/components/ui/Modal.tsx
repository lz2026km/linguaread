import React, { useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import FocusTrap from './FocusTrap';
import Button from './Button';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  /** Optional id of a description element rendered inside the modal. */
  describedBy?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
  showClose?: boolean;
}

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  full: 'max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]',
};

const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  describedBy,
  children,
  size = 'md',
  showClose = true,
}) => {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-modal flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          {/* The dialog semantics live on the motion.div below, so the trap
              itself must not render a second nested dialog. */}
          <FocusTrap active={open} onEscape={onClose} role="none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={title ? titleId : undefined}
              aria-label={title ? undefined : '对话框'}
              aria-describedby={describedBy}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={`surface-card relative z-10 mx-4 w-full overflow-hidden shadow-e4 ${sizeClasses[size]}`}
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />
              {(title || showClose) && (
                <div className="flex items-center justify-between gap-2 border-b border-subtle bg-gradient-to-b from-indigo-50/40 to-transparent px-6 py-4 dark:from-indigo-950/20">
                  {title && (
                    <h2 id={titleId} className="text-lg font-semibold text-text-primary">
                      {title}
                    </h2>
                  )}
                  {showClose && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onClose}
                      aria-label="关闭"
                      className="ml-auto h-11 w-11 rounded-control p-0 text-text-muted hover:bg-surface-raised hover:text-text-primary"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </Button>
                  )}
                </div>
              )}
              <div className="max-h-[calc(100vh-8rem)] overflow-y-auto px-6 py-4">
                {children}
              </div>
            </motion.div>
          </FocusTrap>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
