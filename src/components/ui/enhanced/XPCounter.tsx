import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface XPCounterProps {
  xp: number;
  maxXp?: number;
  level?: number;
  className?: string;
}

export function XPCounter({
  xp,
  maxXp = 1000,
  level,
  className = "",
}: XPCounterProps) {
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 1.5, bounce: 0 });
  const display = useTransform(springValue, (v) => Math.round(v).toLocaleString());
  const progress = (xp / maxXp) * 100;

  useEffect(() => {
    motionValue.set(xp);
  }, [xp, motionValue]);

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <motion.div
            className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            XP
          </motion.div>
          {level && (
            <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">Level {level}</span>
          )}
        </div>
        <motion.span className="text-lg font-bold text-gray-800 dark:text-gray-100">
          {display}
        </motion.span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <p className="mt-1 text-xs text-gray-500 text-right">
        {xp}/{maxXp} XP to next level
      </p>
    </div>
  );
}
