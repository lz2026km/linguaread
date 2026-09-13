import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface ProgressProps {
  value: number;
  max?: number;
  variant?: "linear" | "circular" | "steps";
  color?: "indigo" | "purple" | "blue" | "green" | "red" | "yellow";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  label?: string;
  className?: string;
  indeterminate?: boolean;
  striped?: boolean;
}

const colorMap = {
  indigo: "bg-indigo-500",
  purple: "bg-purple-500",
  blue: "bg-blue-500",
  green: "bg-green-500",
  red: "bg-red-500",
  yellow: "bg-yellow-500",
};

const heightMap = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

export function Progress({
  value,
  max = 100,
  variant = "linear",
  color = "indigo",
  size = "md",
  showLabel = false,
  label,
  className = "",
  indeterminate = false,
  striped = false,
}: ProgressProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setDisplayValue(value), 50);
    return () => clearTimeout(id);
  }, [value]);

  if (variant === "circular") {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const pct = Math.min(displayValue / max, 1);
    const offset = circumference - pct * circumference;

    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        <svg className={`transform -rotate-90 ${size === "sm" ? "w-12 h-12" : size === "lg" ? "w-24 h-24" : "w-16 h-16"}`}>
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="currentColor"
            strokeWidth="6"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          <motion.circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="currentColor"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            className={`text-${color}-500`}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`font-bold ${size === "sm" ? "text-xs" : size === "lg" ? "text-lg" : "text-sm"} text-gray-900 dark:text-white`}>
            {Math.round(pct * 100)}%
          </span>
        </div>
      </div>
    );
  }

  if (variant === "steps") {
    const pct = Math.min(value / max, 1);
    return (
      <div className={className}>
        <div className="flex items-center justify-between mb-2">
          {label && <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>}
          {showLabel && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {Math.round(pct * 100)}%
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: max }).map((_, i) => (
            <div
              key={i}
              className={`flex-1 ${heightMap[size]} rounded-full overflow-hidden ${
                i < value ? colorMap[color] : "bg-gray-200 dark:bg-gray-700"
              }`}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="h-full"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const pct = Math.min(displayValue / max, 1);

  return (
    <div className={className}>
      {(label || showLabel) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {label}
            </span>
          )}
          {showLabel && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {Math.round(pct * 100)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full ${heightMap[size]} bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden relative`}>
        {indeterminate ? (
          <motion.div
            className={`absolute inset-y-0 left-0 w-1/3 ${colorMap[color]} rounded-full`}
            animate={{ x: ["0%", "200%", "0%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ) : (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct * 100}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`h-full ${colorMap[color]} rounded-full ${
              striped ? "bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-[progress-stripes_1s_linear_infinite]" : ""
            }`}
          />
        )}
      </div>
    </div>
  );
}

interface MultiStepProgressProps {
  steps: Array<{ label: string; description?: string }>;
  current: number;
  className?: string;
}

export function MultiStepProgress({ steps, current, className = "" }: MultiStepProgressProps) {
  return (
    <div className={className}>
      <div className="flex items-center">
        {steps.map((step, idx) => {
          const isComplete = idx < current;
          const isCurrent = idx === current;
          const isLast = idx === steps.length - 1;
          return (
            <div key={idx} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <motion.div
                  initial={false}
                  animate={{
                    backgroundColor: isComplete || isCurrent ? "#6366f1" : "#e5e7eb",
                    scale: isCurrent ? 1.1 : 1,
                  }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                    isComplete || isCurrent
                      ? "text-white"
                      : "text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-700"
                  }`}
                >
                  {isComplete ? "✓" : idx + 1}
                </motion.div>
                <div className="mt-2 text-center">
                  <p className={`text-xs font-semibold ${isCurrent ? "text-indigo-600 dark:text-indigo-400" : "text-gray-700 dark:text-gray-300"}`}>
                    {step.label}
                  </p>
                  {step.description && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {step.description}
                    </p>
                  )}
                </div>
              </div>
              {!isLast && (
                <div className="flex-1 h-0.5 mx-2 -mt-7 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: isComplete ? "100%" : 0 }}
                    transition={{ duration: 0.4 }}
                    className="h-full bg-indigo-500"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Progress;
