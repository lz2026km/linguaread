import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { Achievement } from '../../types';

interface AchievementShowcaseProps {
  achievements: Achievement[];
  maxDisplay?: number;
}

const AchievementShowcase: React.FC<AchievementShowcaseProps> = ({
  achievements,
  maxDisplay = 12,
}) => {
  const { darkMode } = useApp();
  const displayed = achievements.slice(0, maxDisplay);
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            成就
          </h3>
        </div>
        <span className={`text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
          {unlockedCount}/{achievements.length}
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {displayed.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.03 }}
            className={`relative rounded-xl p-3 text-center border transition-all ${
              achievement.unlocked
                ? darkMode
                  ? 'bg-gray-800 border-yellow-500/30'
                  : 'bg-white border-yellow-200'
                : darkMode
                  ? 'bg-gray-800/50 border-gray-700 opacity-50'
                  : 'bg-gray-50 border-gray-200 opacity-50'
            }`}
          >
            <div className="text-2xl mb-1">{achievement.icon}</div>
            <div className={`text-xs font-medium line-clamp-2 ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              {achievement.titleZh}
            </div>
            {achievement.unlocked && achievement.unlockedAt && (
              <div className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
                {new Date(achievement.unlockedAt).toLocaleDateString('zh-CN')}
              </div>
            )}
            {!achievement.unlocked && (
              <div className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
                {achievement.progress ?? 0}/{achievement.requirement}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AchievementShowcase;

