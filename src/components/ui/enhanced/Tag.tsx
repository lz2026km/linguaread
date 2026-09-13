import { motion } from "framer-motion";
import { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  variant?: "default" | "outline" | "gradient" | "ghost";
  color?: "gray" | "indigo" | "purple" | "pink" | "blue" | "green" | "red" | "yellow";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  onRemove?: () => void;
  icon?: ReactNode;
  className?: string;
  active?: boolean;
  interactive?: boolean;
}

const colorStyles = {
  gray: {
    default: "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",
    outline: "border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300",
    gradient: "bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 text-gray-900 dark:text-white",
    ghost: "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800",
  },
  indigo: {
    default: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
    outline: "border border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300",
    gradient: "bg-gradient-to-r from-indigo-500 to-purple-500 text-white",
    ghost: "text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20",
  },
  purple: {
    default: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
    outline: "border border-purple-300 dark:border-purple-700 text-purple-700 dark:text-purple-300",
    gradient: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
    ghost: "text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20",
  },
  pink: {
    default: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
    outline: "border border-pink-300 dark:border-pink-700 text-pink-700 dark:text-pink-300",
    gradient: "bg-gradient-to-r from-pink-500 to-rose-500 text-white",
    ghost: "text-pink-600 dark:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-900/20",
  },
  blue: {
    default: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
    outline: "border border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300",
    gradient: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
    ghost: "text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20",
  },
  green: {
    default: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
    outline: "border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300",
    gradient: "bg-gradient-to-r from-green-500 to-emerald-500 text-white",
    ghost: "text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20",
  },
  red: {
    default: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
    outline: "border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300",
    gradient: "bg-gradient-to-r from-red-500 to-orange-500 text-white",
    ghost: "text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20",
  },
  yellow: {
    default: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200",
    outline: "border border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-200",
    gradient: "bg-gradient-to-r from-yellow-400 to-orange-500 text-white",
    ghost: "text-yellow-700 dark:text-yellow-300 hover:bg-yellow-50 dark:hover:bg-yellow-900/20",
  },
};

const sizeStyles = {
  sm: "text-xs px-2 py-0.5 gap-1",
  md: "text-sm px-3 py-1 gap-1.5",
  lg: "text-base px-4 py-1.5 gap-2",
};

export function Tag({
  children,
  variant = "default",
  color = "gray",
  size = "md",
  onClick,
  onRemove,
  icon,
  className = "",
  active = false,
  interactive = false,
}: TagProps) {
  const isClickable = onClick || interactive;
  const activeStyle = active
    ? color === "indigo"
      ? "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-gray-900"
      : "ring-2 ring-gray-400 ring-offset-2 dark:ring-offset-gray-900"
    : "";

  return (
    <motion.span
      whileHover={isClickable ? { y: -1 } : undefined}
      whileTap={isClickable ? { scale: 0.97 } : undefined}
      className={`inline-flex items-center rounded-full font-medium transition-all ${
        sizeStyles[size]
      } ${colorStyles[color][variant]} ${activeStyle} ${
        isClickable ? "cursor-pointer" : ""
      } ${className}`}
      onClick={onClick}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="flex-shrink-0 ml-1 -mr-1 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5 transition-colors"
          aria-label="Remove"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </motion.span>
  );
}

interface TagGroupProps {
  children: ReactNode;
  className?: string;
}

export function TagGroup({ children, className = "" }: TagGroupProps) {
  return <div className={`flex flex-wrap gap-2 ${className}`}>{children}</div>;
}

export default Tag;
