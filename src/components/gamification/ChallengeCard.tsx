import { motion } from 'framer-motion';
import { BookOpen, Brain, ListChecks, Flame, CheckCircle, Clock, XCircle } from 'lucide-react';
import type { Challenge } from '../../types';

interface ChallengeCardProps {
  challenge: Challenge;
  compact?: boolean;
}

const TYPE_CONFIG = {
  reading: { icon: BookOpen, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
  vocabulary: { icon: ListChecks, color: 'text-violet-500', bg: 'bg-violet-500/10' },
  quiz: { icon: Brain, color: 'text-green-500', bg: 'bg-green-500/10' },
  streak: { icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10' },
};

const STATUS_CONFIG = {
  active: { icon: Clock, color: 'text-amber-500', label: 'Active' },
  completed: { icon: CheckCircle, color: 'text-green-500', label: 'Completed' },
  expired: { icon: XCircle, color: 'text-gray-400', label: 'Expired' },
};

export default function ChallengeCard({ challenge, compact = false }: ChallengeCardProps) {
  const typeConfig = TYPE_CONFIG[challenge.type];
  const statusConfig = STATUS_CONFIG[challenge.status];
  const TypeIcon = typeConfig.icon;
  const StatusIcon = statusConfig.icon;
  const percentage = Math.min(100, Math.floor((challenge.progress / challenge.target) * 100));

  if (compact) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`flex items-center gap-3 rounded-lg border p-3 ${
          challenge.status === 'completed'
            ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
            : challenge.status === 'expired'
            ? 'border-gray-200 bg-gray-50 opacity-60 dark:border-gray-700 dark:bg-gray-800/50'
            : 'border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800'
        }`}
      >
        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${typeConfig.bg}`}>
          <TypeIcon className={`h-4 w-4 ${typeConfig.color}`} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
            {challenge.title}
          </p>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <StatusIcon className={`h-3.5 w-3.5 ${statusConfig.color}`} />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`rounded-xl border p-5 ${
        challenge.status === 'completed'
          ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
          : challenge.status === 'expired'
          ? 'border-gray-200 bg-gray-50 opacity-60 dark:border-gray-700 dark:bg-gray-800/50'
          : 'border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${typeConfig.bg}`}>
            <TypeIcon className={`h-6 w-6 ${typeConfig.color}`} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              {challenge.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {challenge.description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <StatusIcon className={`h-4 w-4 ${statusConfig.color}`} />
          <span className={`text-xs font-medium ${statusConfig.color}`}>
            {statusConfig.label}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-300">
            Progress: {challenge.progress}/{challenge.target}
          </span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            +{challenge.reward} XP
          </span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
          />
        </div>
        <div className="mt-1 text-right text-xs text-gray-400">
          {percentage}%
        </div>
      </div>
    </motion.div>
  );
}
