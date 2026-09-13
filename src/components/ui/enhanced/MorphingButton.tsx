import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ButtonState = "idle" | "loading" | "success" | "error";

interface MorphingButtonProps {
  children: React.ReactNode;
  onClick?: () => Promise<void> | void;
  loadingText?: string;
  successText?: string;
  errorText?: string;
  className?: string;
  disabled?: boolean;
}

export function MorphingButton({
  children,
  onClick,
  loadingText = "Loading...",
  successText = "Done!",
  errorText = "Failed",
  className = "",
  disabled = false,
}: MorphingButtonProps) {
  const [state, setState] = useState<ButtonState>("idle");

  const handleClick = async () => {
    if (disabled || state !== "idle") return;
    try {
      setState("loading");
      await onClick?.();
      setState("success");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("error");
      setTimeout(() => setState("idle"), 2000);
    }
  };

  const bgColor = {
    idle: "bg-indigo-600 hover:bg-indigo-700",
    loading: "bg-indigo-500",
    success: "bg-emerald-500",
    error: "bg-red-500",
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled || state === "loading"}
      className={`relative overflow-hidden px-6 py-3 font-semibold text-white rounded-xl transition-colors ${bgColor[state]} ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${className}`}
      whileHover={state === "idle" && !disabled ? { scale: 1.02 } : undefined}
      whileTap={state === "idle" && !disabled ? { scale: 0.98 } : undefined}
      layout
    >
      <AnimatePresence mode="wait">
        {state === "idle" && (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center justify-center gap-2"
          >
            {children}
          </motion.span>
        )}
        {state === "loading" && (
          <motion.span
            key="loading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center justify-center gap-2"
          >
            <motion.div
              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            />
            {loadingText}
          </motion.span>
        )}
        {state === "success" && (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="flex items-center justify-center gap-2"
          >
            <motion.svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.path d="M5 13l4 4L19 7" />
            </motion.svg>
            {successText}
          </motion.span>
        )}
        {state === "error" && (
          <motion.span
            key="error"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
            {errorText}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
