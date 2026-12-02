import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Zap } from 'lucide-react';
import type { Quest } from '../../services/quests/questService';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../../services/quests/questService';

interface QuestCardProps {
  quest: Quest;
  onComplete?: (questId: string) => void;
  darkMode?: boolean;
}

const QuestCard: React.FC<QuestCardProps> = ({
  quest,
  onComplete,
  darkMode = false,
}) => {
  const categoryColor = CATEGORY_COLORS[quest.category] || 'bg-gray-100 text-gray-700';
  const categoryLabel = CATEGORY_LABELS[quest.category] || { name: quest.category, nameZh: quest.category };

  const bgClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

  const progressPercent = quest.target > 0 ? Math.min(100, (quest.progress / quest.target) * 100) : 0;

  return (
    <div className={`${bgClass} rounded-control p-4 border ${quest.completed ? 'opacity-70' : ''}`}>
      <div className="flex items-start gap-3">
        <div className="text-2xl shrink-0">{quest.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`px-2 py-0.5 text-xs font-medium rounded ${categoryColor}`}>
              {categoryLabel.nameZh}
            </span>
            {quest.type === 'weekly' && (
              <span className="px-2 py-0.5 text-xs font-medium bg-violet-100 dark:bg-violet-900 text-violet-700 dark:text-violet-300 rounded">
                Weekly
              </span>
            )}
          </div>
          <h3 className={`text-sm font-semibold ${textPrimary}`}>{quest.titleZh}</h3>
          <p className={`text-xs ${textSecondary}`}>{quest.descriptionZh}</p>

          {/* Progress bar */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
                className={`h-full rounded-full ${
                  quest.completed ? 'bg-green-500' : 'bg-indigo-500'
                }`}
              />
            </div>
            <span className={`text-xs ${textSecondary} shrink-0`}>
              {quest.progress}/{quest.target}
            </span>
          </div>

          <div className="flex items-center justify-between mt-2">
            <span className="flex items-center gap-1 text-xs text-amber-500">
              <Zap className="w-3 h-3" /> +{quest.xpReward} XP
            </span>
            {quest.completed ? (
              <span className="flex items-center gap-1 text-xs text-green-500">
                <CheckCircle className="w-3 h-3" /> Completed
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-text-muted">
                <Clock className="w-3 h-3" /> Expires soon
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestCard;
