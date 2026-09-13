import { motion, AnimatePresence } from "framer-motion";
import { useState, ReactNode, useRef, useEffect } from "react";

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  delay?: number;
  className?: string;
  variant?: "dark" | "light" | "gradient";
  arrow?: boolean;
}

export function Tooltip({
  content,
  children,
  position = "top",
  delay = 200,
  className = "",
  variant = "dark",
  arrow = true,
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const show = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setVisible(true), delay);
  };

  const hide = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setVisible(false);
  };

  useEffect(() => () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
  }, []);

  const positionClass = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  }[position];

  const arrowClass = {
    top: "top-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-t-inherit",
    bottom: "bottom-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-b-inherit",
    left: "left-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-l-inherit",
    right: "right-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-r-inherit",
  }[position];

  const variantClass = {
    dark: "bg-gray-900 text-white",
    light: "bg-white text-gray-900 border border-gray-200 shadow-xl",
    gradient: "bg-gradient-to-br from-indigo-600 to-purple-600 text-white",
  }[variant];

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      <AnimatePresence>
        {visible && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-50 px-3 py-2 text-xs font-medium rounded-lg whitespace-nowrap pointer-events-none ${variantClass} ${positionClass} ${className}`}
          >
            {content}
            {arrow && (
              <span
                className={`absolute w-0 h-0 border-4 ${arrowClass}`}
              />
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

interface SimpleTooltipProps {
  label: string;
  children: ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  className?: string;
}

export function SimpleTooltip({
  label,
  children,
  position = "top",
  className = "",
}: SimpleTooltipProps) {
  return (
    <Tooltip content={label} position={position} className={className}>
      {children}
    </Tooltip>
  );
}

export default Tooltip;
