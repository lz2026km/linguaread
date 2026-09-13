import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "solid" | "outline" | "subtle" | "gradient";
  color?: "indigo" | "purple" | "pink" | "blue" | "green" | "red" | "yellow" | "gray";
  size?: "xs" | "sm" | "md" | "lg";
  shape?: "rounded" | "pill" | "square";
  icon?: ReactNode;
  className?: string;
  animated?: boolean;
}

const colorStyles = {
  indigo: {
    solid: "bg-indigo-600 text-white",
    outline: "border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400",
    subtle: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
    gradient: "bg-gradient-to-r from-indigo-500 to-purple-500 text-white",
  },
  purple: {
    solid: "bg-purple-600 text-white",
    outline: "border-2 border-purple-600 text-purple-600 dark:text-purple-400",
    subtle: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
    gradient: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
  },
  pink: {
    solid: "bg-pink-600 text-white",
    outline: "border-2 border-pink-600 text-pink-600 dark:text-pink-400",
    subtle: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
    gradient: "bg-gradient-to-r from-pink-500 to-rose-500 text-white",
  },
  blue: {
    solid: "bg-blue-600 text-white",
    outline: "border-2 border-blue-600 text-blue-600 dark:text-blue-400",
    subtle: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
    gradient: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
  },
  green: {
    solid: "bg-green-600 text-white",
    outline: "border-2 border-green-600 text-green-600 dark:text-green-400",
    subtle: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
    gradient: "bg-gradient-to-r from-green-500 to-emerald-500 text-white",
  },
  red: {
    solid: "bg-red-600 text-white",
    outline: "border-2 border-red-600 text-red-600 dark:text-red-400",
    subtle: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
    gradient: "bg-gradient-to-r from-red-500 to-orange-500 text-white",
  },
  yellow: {
    solid: "bg-yellow-500 text-yellow-950",
    outline: "border-2 border-yellow-500 text-yellow-700 dark:text-yellow-300",
    subtle: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200",
    gradient: "bg-gradient-to-r from-yellow-400 to-orange-500 text-white",
  },
  gray: {
    solid: "bg-gray-600 text-white",
    outline: "border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300",
    subtle: "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",
    gradient: "bg-gradient-to-r from-gray-500 to-gray-700 text-white",
  },
};

const sizeStyles = {
  xs: "text-[10px] px-1.5 py-0.5 gap-0.5",
  sm: "text-xs px-2 py-0.5 gap-1",
  md: "text-sm px-2.5 py-1 gap-1",
  lg: "text-base px-3 py-1 gap-1.5",
};

const shapeStyles = {
  rounded: "rounded-md",
  pill: "rounded-full",
  square: "rounded-none",
};

export function Badge({
  children,
  variant = "subtle",
  color = "indigo",
  size = "sm",
  shape = "pill",
  icon,
  className = "",
  animated = false,
}: BadgeProps) {
  const Comp = animated ? motion.span : "span";

  return (
    <Comp
      {...(animated && {
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.95 },
      })}
      className={`inline-flex items-center font-medium ${sizeStyles[size]} ${shapeStyles[shape]} ${colorStyles[color][variant]} ${className}`}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </Comp>
  );
}

interface BadgeDotProps {
  variant?: "default" | "online" | "offline" | "busy";
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
  className?: string;
}

export function BadgeDot({
  variant = "default",
  size = "md",
  pulse = false,
  className = "",
}: BadgeDotProps) {
  const variantColor = {
    default: "bg-gray-400",
    online: "bg-green-500",
    offline: "bg-gray-400",
    busy: "bg-red-500",
  }[variant];

  const sizeClass = {
    sm: "w-2 h-2",
    md: "w-2.5 h-2.5",
    lg: "w-3 h-3",
  }[size];

  return (
    <span className={`relative inline-flex ${className}`}>
      <span className={`${sizeClass} ${variantColor} rounded-full`} />
      {pulse && (
        <span
          className={`absolute inset-0 ${sizeClass} ${variantColor} rounded-full animate-ping opacity-75`}
        />
      )}
    </span>
  );
}

interface NumberBadgeProps {
  count: number;
  max?: number;
  variant?: "solid" | "subtle";
  color?: "indigo" | "red";
  className?: string;
}

export function NumberBadge({
  count,
  max = 99,
  variant = "solid",
  color = "red",
  className = "",
}: NumberBadgeProps) {
  const display = count > max ? `${max}+` : count.toString();
  if (count <= 0) return null;

  return (
    <span
      className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[10px] font-bold rounded-full ${
        color === "red"
          ? "bg-red-600 text-white"
          : "bg-indigo-600 text-white"
      } ${className}`}
    >
      {display}
    </span>
  );
}

export default Badge;
