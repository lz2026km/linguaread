import { motion } from "framer-motion";

interface SpinnerProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  color?: "primary" | "white" | "gray" | "success" | "danger";
  thickness?: number;
  label?: string;
  className?: string;
}

const sizeMap = {
  xs: "w-3 h-3",
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-8 h-8",
  xl: "w-12 h-12",
};

const colorMap = {
  primary: "border-indigo-500 border-t-transparent",
  white: "border-white border-t-transparent",
  gray: "border-gray-300 border-t-transparent dark:border-gray-600 dark:border-t-transparent",
  success: "border-green-500 border-t-transparent",
  danger: "border-red-500 border-t-transparent",
};

export function Spinner({
  size = "md",
  color = "primary",
  thickness = 2,
  label,
  className = "",
}: SpinnerProps) {
  const spinner = (
    <motion.span
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className={`inline-block rounded-full border-solid ${sizeMap[size]} ${colorMap[color]} ${className}`}
      style={{ borderWidth: thickness }}
      role="status"
      aria-label={label || "Loading"}
    />
  );

  if (!label) return spinner;

  return (
    <div className="inline-flex items-center gap-3">
      {spinner}
      <span className="text-sm text-gray-600 dark:text-gray-300">{label}</span>
    </div>
  );
}

interface DotsSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "primary" | "white" | "gray";
  className?: string;
}

export function DotsSpinner({ size = "md", color = "primary", className = "" }: DotsSpinnerProps) {
  const dotSize = {
    sm: "w-1.5 h-1.5",
    md: "w-2 h-2",
    lg: "w-3 h-3",
  }[size];

  const dotColor = {
    primary: "bg-indigo-500",
    white: "bg-white",
    gray: "bg-gray-500",
  }[color];

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`} role="status">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.15,
            ease: "easeInOut",
          }}
          className={`${dotSize} ${dotColor} rounded-full`}
        />
      ))}
    </div>
  );
}

interface PulseSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "primary" | "white";
  className?: string;
}

export function PulseSpinner({ size = "md", color = "primary", className = "" }: PulseSpinnerProps) {
  const sizeClass = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }[size];

  const colorClass = {
    primary: "bg-indigo-500",
    white: "bg-white",
  }[color];

  return (
    <div className={`relative ${sizeClass} ${className}`} role="status">
      <motion.span
        animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
        className={`absolute inset-0 ${colorClass} rounded-full`}
      />
      <span className={`absolute inset-2 ${colorClass} rounded-full`} />
    </div>
  );
}

interface BarsSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "primary" | "white" | "gray";
  className?: string;
}

export function BarsSpinner({ size = "md", color = "primary", className = "" }: BarsSpinnerProps) {
  const height = {
    sm: "h-4",
    md: "h-6",
    lg: "h-8",
  }[size];

  const width = {
    sm: "w-0.5",
    md: "w-1",
    lg: "w-1.5",
  }[size];

  const colorClass = {
    primary: "bg-indigo-500",
    white: "bg-white",
    gray: "bg-gray-500",
  }[color];

  return (
    <div className={`inline-flex items-end gap-1 ${className}`} role="status">
      {[0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          animate={{ scaleY: [1, 2, 1] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
          className={`${width} ${height} ${colorClass} rounded-full origin-bottom`}
        />
      ))}
    </div>
  );
}

interface FullPageSpinnerProps {
  label?: string;
}

export function FullPageSpinner({ label = "Loading..." }: FullPageSpinnerProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50">
      <div className="flex flex-col items-center gap-4">
        <Spinner size="xl" />
        <p className="text-gray-600 dark:text-gray-300">{label}</p>
      </div>
    </div>
  );
}

export default Spinner;
