import { motion } from "framer-motion";

interface LevelBadgeProps {
  level: number;
  icon?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "w-10 h-10 text-sm",
  md: "w-14 h-14 text-lg",
  lg: "w-20 h-20 text-2xl",
};

export function LevelBadge({
  level,
  icon,
  size = "md",
  showLabel = true,
  className = "",
}: LevelBadgeProps) {
  return (
    <motion.div
      className={`flex items-center gap-2 ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <motion.div
        className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg`}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        {icon || level}
      </motion.div>
      {showLabel && (
        <div>
          <p className="text-xs text-gray-500">Level</p>
          <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{level}</p>
        </div>
      )}
    </motion.div>
  );
}
