import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { ConversationScenario } from '../../services/ai/tutorScenarios';

interface ScenarioCardProps {
  scenario: ConversationScenario;
  onSelect: (scenario: ConversationScenario) => void;
  isSelected?: boolean;
}

const difficultyColors = {
  beginner: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  intermediate: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  advanced: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' },
};

const categoryIcons: Record<string, string> = {
  daily: '🏠',
  travel: '✈️',
  business: '💼',
  academic: '📚',
  social: '🎉',
  emergency: '🚨',
};

export default function ScenarioCard({ scenario, onSelect, isSelected }: ScenarioCardProps) {
  const { t } = useTranslation();
  const difficulty = difficultyColors[scenario.difficulty];

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(scenario)}
      className={`relative w-full text-left p-4 rounded-control border transition-all duration-200 ${
        isSelected
          ? 'border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/20'
          : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
      }`}
    >
      {isSelected && (
        <motion.div
          layoutId="selectedIndicator"
          className="absolute top-2 right-2 w-3 h-3 rounded-full bg-indigo-500"
        />
      )}

      <div className="flex items-start gap-3">
        <div
          className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
          style={{ backgroundColor: scenario.color + '20' }}
        >
          {scenario.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-white truncate">
              {t(scenario.titleKey)}
            </h3>
            <span className="text-xs">{categoryIcons[scenario.category]}</span>
          </div>

          <p className="text-sm text-text-muted line-clamp-2 mb-2">
            {t(scenario.descriptionKey)}
          </p>

          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${difficulty.bg} ${difficulty.text} ${difficulty.border}`}>
              {t(`difficulty.${scenario.difficulty}`)}
            </span>

            <span className="text-xs text-text-muted">
              {scenario.estimatedMinutes} min
            </span>

            <span className="text-xs text-yellow-400">
              +{scenario.xpReward} XP
            </span>
          </div>
        </div>
      </div>

      {isSelected && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-3 pt-3 border-t border-white/10"
        >
          <p className="text-xs text-text-muted mb-2">
            {t('scenario.preview')}:
          </p>
          <div className="space-y-1">
            {scenario.prompts.slice(0, 3).map((prompt, i) => (
              <div key={i} className="text-xs text-text-muted bg-white/5 rounded px-2 py-1">
                "{prompt}"
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.button>
  );
}
