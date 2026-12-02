import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Clock, Star, Flame } from 'lucide-react';

interface StatsPanelProps {
  cardsReviewed: number;
  accuracy: number;
  timeSpent: number;
  avgRating: string;
  streak: number;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

const stats = [
  {
    key: 'reviewed',
    icon: BookOpen,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
    label: 'Reviewed',
    getValue: (p: StatsPanelProps) => p.cardsReviewed,
  },
  {
    key: 'accuracy',
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-50 dark:bg-green-900/20',
    label: 'Accuracy',
    getValue: (p: StatsPanelProps) => `${p.accuracy}%`,
  },
  {
    key: 'time',
    icon: Clock,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
    label: 'Time',
    getValue: (p: StatsPanelProps) => formatTime(p.timeSpent),
  },
  {
    key: 'rating',
    icon: Star,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
    label: 'Avg Rating',
    getValue: (p: StatsPanelProps) => p.avgRating,
  },
  {
    key: 'streak',
    icon: Flame,
    color: 'text-red-600',
    bgColor: 'bg-red-50 dark:bg-red-900/20',
    label: 'Streak',
    getValue: (p: StatsPanelProps) => `${p.streak} days`,
  },
];

const StatsPanel: React.FC<StatsPanelProps> = (props) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-card shadow-e1 p-4">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-text-muted mb-3">
        Session Stats
      </h3>
      <div className="space-y-2">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.key}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center justify-between p-2 rounded-lg ${stat.bgColor}`}
          >
            <div className="flex items-center gap-2">
              <stat.icon size={16} className={stat.color} />
              <span className="text-sm text-gray-600 dark:text-text-muted">{stat.label}</span>
            </div>
            <span className="text-sm font-bold text-gray-800 dark:text-white">
              {stat.getValue(props)}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StatsPanel;
