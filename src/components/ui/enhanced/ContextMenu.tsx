import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useContextMenu, type ContextMenuItem } from '../../../hooks/useContextMenu';

interface ContextMenuProps {
  x: number;
  y: number;
  items: ContextMenuItem[];
  onClose: () => void;
  className?: string;
}

export function ContextMenu({ x, y, items, onClose, className = "" }: ContextMenuProps) {
  useEffect(() => {
    const handler = () => onClose();
    document.addEventListener("click", handler);
    document.addEventListener("contextmenu", handler);
    return () => {
      document.removeEventListener("click", handler);
      document.removeEventListener("contextmenu", handler);
    };
  }, [onClose]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const adjustedX = Math.min(x, window.innerWidth - 220);
  const adjustedY = Math.min(y, window.innerHeight - items.length * 36 - 16);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -5 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.12 }}
        style={{ left: adjustedX, top: adjustedY }}
        className={`fixed z-50 min-w-[200px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-1 ${className}`}
      >
        {items.map((item) =>
          item.divider ? (
            <div key={item.id} className="my-1 h-px bg-gray-200 dark:bg-gray-700" />
          ) : (
            <button
              key={item.id}
              disabled={item.disabled}
              onClick={(e) => {
                e.stopPropagation();
                if (!item.disabled) {
                  item.onClick?.();
                  onClose();
                }
              }}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors text-left ${
                item.disabled
                  ? "opacity-50 cursor-not-allowed"
                  : item.destructive
                  ? "text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                  : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
              <span className="flex-1">{item.label}</span>
              {item.shortcut && (
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {item.shortcut}
                </span>
              )}
            </button>
          )
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export type { ContextMenuItem } from '../../../hooks/useContextMenu';
export { useContextMenu } from '../../../hooks/useContextMenu';

export default ContextMenu;
