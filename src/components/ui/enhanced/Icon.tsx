import { motion } from "framer-motion";
import { ReactNode } from "react";

type IconSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

const sizeMap: Record<IconSize, string> = {
  xs: "w-3 h-3",
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
  xl: "w-8 h-8",
  "2xl": "w-10 h-10",
};

interface IconProps {
  children: ReactNode;
  size?: IconSize;
  variant?: "default" | "circle" | "square" | "outline";
  color?: string;
  spin?: boolean;
  pulse?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function Icon({
  children,
  size = "md",
  variant = "default",
  color,
  spin = false,
  pulse = false,
  className = "",
  ariaLabel,
}: IconProps) {
  const wrapperClass = {
    default: "",
    circle: `${sizeMap[size]} rounded-full bg-current/10 flex items-center justify-center p-1`,
    square: `${sizeMap[size]} rounded-md bg-current/10 flex items-center justify-center p-1`,
    outline: `${sizeMap[size]} rounded-full border-2 border-current flex items-center justify-center`,
  }[variant];

  return (
    <motion.span
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      animate={
        spin
          ? { rotate: 360 }
          : pulse
          ? { scale: [1, 1.1, 1] }
          : { rotate: 0 }
      }
      transition={
        spin
          ? { duration: 1.5, repeat: Infinity, ease: "linear" }
          : pulse
          ? { duration: 1.5, repeat: Infinity }
          : { duration: 0 }
      }
      className={`inline-flex ${wrapperClass} ${color || ""} ${className}`}
    >
      <span className={sizeMap[size]}>{children}</span>
    </motion.span>
  );
}

interface IconWrapperProps {
  icon: ReactNode;
  size?: IconSize;
  bg?: string;
  className?: string;
}

export function IconWrapper({
  icon,
  size = "md",
  bg = "bg-gradient-to-br from-indigo-500 to-purple-500",
  className = "",
}: IconWrapperProps) {
  const boxSize = {
    xs: "w-6 h-6",
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
    xl: "w-14 h-14",
    "2xl": "w-16 h-16",
  }[size];

  return (
    <div
      className={`${boxSize} ${bg} rounded-xl flex items-center justify-center text-white shadow-lg ${className}`}
    >
      {icon}
    </div>
  );
}

export default Icon;
