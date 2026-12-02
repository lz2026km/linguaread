import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Brain, ListChecks, Flame } from 'lucide-react';
import type { Challenge } from '../../types';

interface ChallengesWidgetProps {
  challenges: Challenge[];
}

const TYPE_CONFIG = {
  reading: { icon: BookOpen, color: 'text-indigo-500', bg: 'bg-indigo-500/10', label: 'Reading' },
  vocabulary: { icon: ListChecks, color: 'text-violet-500', bg: 'bg-violet-500/10', label: 'Vocabulary' },
  quiz: { icon: Brain, color: 'text-green-500', bg: 'bg-green-500/10', label: 'Quiz' },
  streak: { icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10', label: 'Streak' },
};

function getTimeRemaining(endDate: string): string {
  const end = new Date(endDate);
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  if (diff <= 0) return 'Expired';
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days > 0) return `${days}d ${hours}h`;
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
}

function ChallengeItem({ challenge }: { challenge: Challenge }) {
  const config = TYPE_CONFIG[challenge.type];
  const Icon = config.icon;
  const percentage = Math.min(100, Math.floor((challenge.progress / challenge.target) * 100));
  const timeLeft = getTimeRemaining(challenge.endDate);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${config.bg}`}>
            <Icon className={`h-5 w-5 ${config.color}`} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
              {challenge.title}
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {challenge.description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-1">
          <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
            +{challenge.reward} XP
          </span>
        </div>
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>
            {challenge.progress}/{challenge.target}
          </span>
          <span>{timeLeft}</span>
        </div>
        <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function ChallengesWidget({ challenges }: ChallengesWidgetProps) {
  const activeChallenges = useMemo(
    () => challenges.filter((c) => c.status === 'active').slice(0, 3),
    [challenges]
  );

  if (activeChallenges.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-6 text-center dark:border-gray-700 dark:bg-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          No active challenges. Start one now!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
        Active Challenges
      </h3>
      {activeChallenges.map((challenge) => (
        <ChallengeItem key={challenge.id} challenge={challenge} />
      ))}
    </div>
  );
}
