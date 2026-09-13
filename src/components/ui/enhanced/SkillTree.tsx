import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SkillNode {
  id: string;
  label: string;
  level: number;
  maxLevel?: number;
  icon?: React.ReactNode;
  unlocked?: boolean;
  children?: SkillNode[];
}

interface SkillTreeProps {
  skills: SkillNode[];
  onSkillClick?: (skill: SkillNode) => void;
  className?: string;
}

function SkillNodeComponent({
  skill,
  onSkillClick,
}: {
  skill: SkillNode;
  onSkillClick?: (skill: SkillNode) => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const maxLevel = skill.maxLevel || 5;
  const progress = (skill.level / maxLevel) * 100;

  return (
    <div className="flex flex-col items-center">
      <motion.button
        className={`relative w-16 h-16 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${
          skill.unlocked !== false
            ? "border-indigo-500 bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
            : "border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-400"
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onSkillClick?.(skill)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg className="absolute w-full h-full" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx="32"
            cy="32"
            r="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray={`${progress * 1.885} 188.5`}
            className="text-indigo-400"
            transform="rotate(-90 32 32)"
          />
        </svg>
        <span className="relative z-10 text-lg font-bold">{skill.level}</span>
      </motion.button>
      <span className="mt-2 text-xs font-medium text-gray-700 dark:text-gray-300 text-center max-w-[80px]">
        {skill.label}
      </span>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="absolute -top-12 px-3 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg whitespace-nowrap z-20"
          >
            Level {skill.level}/{maxLevel}
          </motion.div>
        )}
      </AnimatePresence>
      {skill.children && skill.children.length > 0 && (
        <div className="relative mt-4">
          <div className="absolute top-0 left-1/2 w-px h-4 bg-gray-300 dark:bg-gray-600" />
          <div className="flex gap-8 pt-4">
            {skill.children.map((child) => (
              <div key={child.id} className="relative">
                <div className="absolute -top-4 left-1/2 w-px h-4 bg-gray-300 dark:bg-gray-600" />
                <SkillNodeComponent skill={child} onSkillClick={onSkillClick} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SkillTree({ skills, onSkillClick, className = "" }: SkillTreeProps) {
  return (
    <div className={`overflow-x-auto py-4 ${className}`}>
      <div className="flex gap-16 min-w-max px-8 justify-center">
        {skills.map((skill) => (
          <SkillNodeComponent key={skill.id} skill={skill} onSkillClick={onSkillClick} />
        ))}
      </div>
    </div>
  );
}
