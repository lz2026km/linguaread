import { useState } from "react";
import { motion } from "framer-motion";

interface NeonButtonProps {
  children: React.ReactNode;
  color?: "blue" | "purple" | "pink" | "green" | "orange";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const colorMap = {
  blue: {
    shadow: "shadow-[0_0_15px_rgba(59,130,246,0.5)]",
    border: "border-blue-500",
    text: "text-blue-400",
    bg: "bg-blue-500/10",
    hoverShadow: "hover:shadow-[0_0_25px_rgba(59,130,246,0.7)]",
  },
  purple: {
    shadow: "shadow-[0_0_15px_rgba(168,85,247,0.5)]",
    border: "border-purple-500",
    text: "text-purple-400",
    bg: "bg-purple-500/10",
    hoverShadow: "hover:shadow-[0_0_25px_rgba(168,85,247,0.7)]",
  },
  pink: {
    shadow: "shadow-[0_0_15px_rgba(236,72,153,0.5)]",
    border: "border-pink-500",
    text: "text-pink-400",
    bg: "bg-pink-500/10",
    hoverShadow: "hover:shadow-[0_0_25px_rgba(236,72,153,0.7)]",
  },
  green: {
    shadow: "shadow-[0_0_15px_rgba(34,197,94,0.5)]",
    border: "border-green-500",
    text: "text-green-400",
    bg: "bg-green-500/10",
    hoverShadow: "hover:shadow-[0_0_25px_rgba(34,197,94,0.7)]",
  },
  orange: {
    shadow: "shadow-[0_0_15px_rgba(249,115,22,0.5)]",
    border: "border-orange-500",
    text: "text-orange-400",
    bg: "bg-orange-500/10",
    hoverShadow: "hover:shadow-[0_0_25px_rgba(249,115,22,0.7)]",
  },
};

export function NeonButton({
  children,
  color = "blue",
  onClick,
  disabled = false,
  className = "",
}: NeonButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const colors = colorMap[color];

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      className={`relative px-6 py-3 font-semibold rounded-xl border-2 ${colors.border} ${colors.bg} ${colors.text} ${colors.shadow} ${colors.hoverShadow} transition-all duration-300 ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${className}`}
      whileHover={!disabled ? { scale: 1.05 } : undefined}
      whileTap={!disabled ? { scale: 0.95 } : undefined}
    >
      <motion.div
        className="absolute inset-0 rounded-xl"
        animate={{
          boxShadow: isPressed
            ? `inset 0 0 20px rgba(255,255,255,0.1)`
            : `inset 0 0 0px rgba(255,255,255,0)`,
        }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
