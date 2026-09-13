import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, ReactNode } from "react";

interface MenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  destructive?: boolean;
  divider?: boolean;
  shortcut?: string;
  submenu?: MenuItem[];
}

interface MenuProps {
  trigger: ReactNode;
  items: MenuItem[];
  align?: "left" | "right";
  className?: string;
  menuClassName?: string;
}

export function Menu({
  trigger,
  items,
  align = "left",
  className = "",
  menuClassName = "",
}: MenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const renderItem = (item: MenuItem) => {
    if (item.divider) {
      return <div key={item.id} className="my-1 h-px bg-gray-200 dark:bg-gray-700" />;
    }

    return (
      <button
        key={item.id}
        disabled={item.disabled}
        onClick={() => {
          if (!item.disabled) {
            item.onClick?.();
            setOpen(false);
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
        {item.icon && <span className="flex-shrink-0 text-base">{item.icon}</span>}
        <span className="flex-1">{item.label}</span>
        {item.shortcut && (
          <span className="text-xs text-gray-400 dark:text-gray-500">{item.shortcut}</span>
        )}
        {item.submenu && <span className="text-gray-400">▶</span>}
      </button>
    );
  };

  return (
    <div className={`relative inline-block ${className}`} ref={ref}>
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-50 mt-2 min-w-[200px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-1 ${
              align === "right" ? "right-0" : "left-0"
            } ${menuClassName}`}
          >
            {items.map(renderItem)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface DropdownMenuProps {
  label: string;
  items: MenuItem[];
  className?: string;
}

export function DropdownMenu({ label, items, className = "" }: DropdownMenuProps) {
  return (
    <Menu
      trigger={
        <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          {label}
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      }
      items={items}
      className={className}
    />
  );
}

export default Menu;
