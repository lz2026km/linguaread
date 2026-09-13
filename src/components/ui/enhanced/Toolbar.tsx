import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ToolbarProps {
  children?: ReactNode;
  title?: string;
  className?: string;
  variant?: "default" | "floating" | "bordered";
  align?: "left" | "center" | "right" | "between";
  sticky?: boolean;
}

export function Toolbar({
  children,
  title,
  className = "",
  variant = "default",
  align = "between",
  sticky = false,
}: ToolbarProps) {
  const baseClass =
    variant === "floating"
      ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-2xl rounded-2xl border border-gray-200 dark:border-gray-800"
      : variant === "bordered"
      ? "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl"
      : "bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800";

  const alignClass = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
    between: "justify-between",
  }[align];

  return (
    <motion.div
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`flex items-center gap-3 px-4 py-3 ${baseClass} ${
        sticky ? "sticky top-16 z-40" : ""
      } ${className}`}
    >
      <div className={`flex items-center gap-3 flex-1 ${alignClass}`}>
        {title && (
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
            {title}
          </h2>
        )}
        {children}
      </div>
    </motion.div>
  );
}

interface ToolbarGroupProps {
  children: ReactNode;
  className?: string;
}

export function ToolbarGroup({ children, className = "" }: ToolbarGroupProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>{children}</div>
  );
}

interface ToolbarButtonProps {
  onClick?: () => void;
  icon?: ReactNode;
  label?: string;
  active?: boolean;
  disabled?: boolean;
  className?: string;
}

export function ToolbarButton({
  onClick,
  icon,
  label,
  active = false,
  disabled = false,
  className = "",
}: ToolbarButtonProps) {
  return (
    <motion.button
      whileTap={!disabled ? { scale: 0.95 } : undefined}
      onClick={onClick}
      disabled={disabled}
      title={label}
      className={`inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
        active
          ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300"
          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
      } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {icon && <span className="text-base">{icon}</span>}
      {label && <span>{label}</span>}
    </motion.button>
  );
}

interface ToolbarDividerProps {
  className?: string;
}

export function ToolbarDivider({ className = "" }: ToolbarDividerProps) {
  return <div className={`w-px h-6 bg-gray-200 dark:bg-gray-700 ${className}`} />;
}

export default Toolbar;
