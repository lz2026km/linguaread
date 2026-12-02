import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Lock, Star, ChevronRight } from 'lucide-react';

interface SkillNodeProps {
  id: string;
  title: string;
  titleZh: string;
  icon: string;
  level: number;
  status: 'locked' | 'available' | 'in-progress' | 'completed';
  xpRequired: number;
  xpCurrent: number;
  prerequisites: string[];
  onClick?: (id: string) => void;
  darkMode?: boolean;
  x?: number;
  y?: number;
}

const SkillNode: React.FC<SkillNodeProps> = ({
  id,
  title,
  titleZh,
  icon,
  level,
  status,
  xpRequired,
  xpCurrent,
  onClick,
  darkMode = false,
  x = 0,
  y = 0,
}) => {
  const progress = xpRequired > 0 ? Math.min(100, (xpCurrent / xpRequired) * 100) : 0;

  const statusStyles = {
    locked: 'bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600 opacity-50',
    available: 'bg-white dark:bg-gray-800 border-indigo-300 dark:border-indigo-600 hover:shadow-lg cursor-pointer',
    'in-progress': 'bg-white dark:bg-gray-800 border-indigo-500 shadow-md',
    completed: 'bg-green-50 dark:bg-green-900/20 border-green-400 dark:border-green-600',
  };

  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={status !== 'locked' ? { scale: 1.05 } : {}}
      whileTap={status !== 'locked' ? { scale: 0.95 } : {}}
      onClick={() => status !== 'locked' && onClick?.(id)}
      className={`relative w-20 h-20 rounded-card border-2 flex flex-col items-center justify-center transition-all ${statusStyles[status]}`}
    >
      {status === 'completed' && (
        <CheckCircle className="absolute -top-1.5 -right-1.5 w-5 h-5 text-green-500 bg-white dark:bg-gray-800 rounded-full" />
      )}
      {status === 'locked' && (
        <Lock className="absolute -top-1.5 -right-1.5 w-4 h-4 text-text-muted bg-white dark:bg-gray-800 rounded-full" />
      )}

      <span className="text-2xl mb-0.5">{icon}</span>
      <span className={`text-2xs font-medium ${textPrimary} text-center leading-tight px-1`}>
        {titleZh}
      </span>

      {status === 'in-progress' && (
        <div className="absolute bottom-1 left-2 right-2 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </motion.div>
  );
};

export default SkillNode;
