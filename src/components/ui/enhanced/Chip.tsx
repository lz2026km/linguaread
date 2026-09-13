import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ChipProps {
  children: ReactNode;
  variant?: "filled" | "outlined" | "tonal";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "error" | "info";
  size?: "small" | "medium" | "large";
  selected?: boolean;
  disabled?: boolean;
  deletable?: boolean;
  onDelete?: () => void;
  onClick?: () => void;
  icon?: ReactNode;
  avatar?: ReactNode;
  className?: string;
}

const sizeMap = {
  small: "h-6 text-xs px-2 gap-1",
  medium: "h-8 text-sm px-3 gap-1.5",
  large: "h-10 text-base px-4 gap-2",
};

const colorMap = {
  default: {
    filled: "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200",
    outlined: "border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200",
    tonal: "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",
  },
  primary: {
    filled: "bg-indigo-600 text-white",
    outlined: "border border-indigo-500 text-indigo-600 dark:text-indigo-400",
    tonal: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
  },
  secondary: {
    filled: "bg-purple-600 text-white",
    outlined: "border border-purple-500 text-purple-600 dark:text-purple-400",
    tonal: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
  },
  success: {
    filled: "bg-green-600 text-white",
    outlined: "border border-green-500 text-green-700 dark:text-green-400",
    tonal: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
  },
  warning: {
    filled: "bg-yellow-500 text-yellow-950",
    outlined: "border border-yellow-500 text-yellow-700 dark:text-yellow-300",
    tonal: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200",
  },
  error: {
    filled: "bg-red-600 text-white",
    outlined: "border border-red-500 text-red-600 dark:text-red-400",
    tonal: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
  },
  info: {
    filled: "bg-blue-600 text-white",
    outlined: "border border-blue-500 text-blue-600 dark:text-blue-400",
    tonal: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
  },
};

export function Chip({
  children,
  variant = "tonal",
  color = "default",
  size = "medium",
  selected = false,
  disabled = false,
  deletable = false,
  onDelete,
  onClick,
  icon,
  avatar,
  className = "",
}: ChipProps) {
  const baseClasses = `inline-flex items-center rounded-full font-medium transition-all whitespace-nowrap ${sizeMap[size]} ${colorMap[color][variant]}`;
  const interactionClasses = disabled
    ? "opacity-50 cursor-not-allowed"
    : onClick
    ? "cursor-pointer hover:shadow-md"
    : "";
  const selectedClasses = selected
    ? "ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-900 ring-indigo-500"
    : "";

  return (
    <motion.span
      whileHover={!disabled && onClick ? { y: -1 } : undefined}
      whileTap={!disabled && onClick ? { scale: 0.95 } : undefined}
      className={`${baseClasses} ${interactionClasses} ${selectedClasses} ${className}`}
      onClick={!disabled ? onClick : undefined}
    >
      {avatar && <span className="flex-shrink-0 -ml-1">{avatar}</span>}
      {icon && !avatar && <span className="flex-shrink-0">{icon}</span>}
      <span className="truncate">{children}</span>
      {deletable && onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (!disabled) onDelete();
          }}
          className="flex-shrink-0 -mr-1 ml-0.5 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5 transition-colors"
          aria-label="Delete"
          disabled={disabled}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </motion.span>
  );
}

interface ChipArrayProps {
  items: string[];
  onRemove?: (index: number) => void;
  variant?: ChipProps["variant"];
  color?: ChipProps["color"];
  size?: ChipProps["size"];
  className?: string;
}

export function ChipArray({
  items,
  onRemove,
  variant = "tonal",
  color = "primary",
  size = "medium",
  className = "",
}: ChipArrayProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item, idx) => (
        <Chip
          key={`${item}-${idx}`}
          variant={variant}
          color={color}
          size={size}
          deletable={!!onRemove}
          onDelete={onRemove ? () => onRemove(idx) : undefined}
        >
          {item}
        </Chip>
      ))}
    </div>
  );
}

export default Chip;
