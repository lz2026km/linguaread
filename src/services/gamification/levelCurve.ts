import type { LevelProgress } from '../../types';
import { getLevelForXp, getXpForLevel, getXpProgress } from './xp';

export interface LevelInfo {
  level: number;
  title: string;
  titleZh: string;
  color: string;
  icon: string;
  xpRequired: number;
}

const LEVEL_TIERS = [
  { min: 1, max: 10, title: 'Beginner', titleZh: '初学者', icon: '🌱', colorFrom: '#22c55e', colorTo: '#10b981' },
  { min: 11, max: 25, title: 'Learner', titleZh: '学习者', icon: '📚', colorFrom: '#3b82f6', colorTo: '#06b6d4' },
  { min: 26, max: 50, title: 'Reader', titleZh: '阅读者', icon: '📖', colorFrom: '#8b5cf6', colorTo: '#a855f7' },
  { min: 51, max: 75, title: 'Scholar', titleZh: '学者', icon: '🎓', colorFrom: '#f59e0b', colorTo: '#f97316' },
  { min: 76, max: 100, title: 'Master', titleZh: '大师', icon: '👑', colorFrom: '#ef4444', colorTo: '#dc2626' },
];

function getTierForLevel(level: number) {
  return LEVEL_TIERS.find((t) => level >= t.min && level <= t.max) ?? LEVEL_TIERS[LEVEL_TIERS.length - 1];
}

export function getLevelTitle(level: number): string {
  const tier = getTierForLevel(level);
  return tier.title;
}

export function getLevelTitleZh(level: number): string {
  const tier = getTierForLevel(level);
  return tier.titleZh;
}

export function getLevelColor(level: number): string {
  const tier = getTierForLevel(level);
  return `linear-gradient(135deg, ${tier.colorFrom}, ${tier.colorTo})`;
}

export function getLevelColorClasses(level: number): string {
  const tier = getTierForLevel(level);
  const colorMap: Record<string, string> = {
    '#22c55e': 'text-green-500',
    '#3b82f6': 'text-blue-500',
    '#8b5cf6': 'text-purple-500',
    '#f59e0b': 'text-amber-500',
    '#ef4444': 'text-red-500',
  };
  return colorMap[tier.colorFrom] ?? 'text-gray-500';
}

export function getLevelBgClasses(level: number): string {
  const tier = getTierForLevel(level);
  const bgMap: Record<string, string> = {
    '#22c55e': 'bg-green-500/10',
    '#3b82f6': 'bg-blue-500/10',
    '#8b5cf6': 'bg-purple-500/10',
    '#f59e0b': 'bg-amber-500/10',
    '#ef4444': 'bg-red-500/10',
  };
  return bgMap[tier.colorFrom] ?? 'bg-gray-500/10';
}

export function getLevelIcon(level: number): string {
  const tier = getTierForLevel(level);
  return tier.icon;
}

export function getProgressToNextLevel(xp: number): LevelProgress {
  const progress = getXpProgress(xp);
  const currentLevelXp = getXpForLevel(progress.level);
  return {
    current: progress.xpInLevel,
    needed: currentLevelXp,
    percentage: progress.percentage,
  };
}

export function getLevelInfo(level: number): LevelInfo {
  const tier = getTierForLevel(level);
  return {
    level,
    title: tier.title,
    titleZh: tier.titleZh,
    color: `linear-gradient(135deg, ${tier.colorFrom}, ${tier.colorTo})`,
    icon: tier.icon,
    xpRequired: getXpForLevel(level),
  };
}

export function getNextMilestoneLevel(level: number): number {
  const milestones = [10, 25, 50, 75, 100];
  for (const m of milestones) {
    if (level < m) return m;
  }
  return 100;
}

export function getLevelsInTier(tierIndex: number): { min: number; max: number } {
  const tier = LEVEL_TIERS[tierIndex];
  return { min: tier.min, max: tier.max };
}

export function getTierName(tierIndex: number): string {
  const tier = LEVEL_TIERS[tierIndex];
  return tier.title;
}

export function getTierNameZh(tierIndex: number): string {
  const tier = LEVEL_TIERS[tierIndex];
  return tier.titleZh;
}

export function getTotalLevels(): number {
  return 100;
}

export function getLevelProgressString(xp: number): string {
  const progress = getProgressToNextLevel(xp);
  return `${progress.current} / ${progress.needed} XP`;
}

export function getLevelSummary(xp: number): {
  level: number;
  title: string;
  titleZh: string;
  icon: string;
  progress: LevelProgress;
  nextMilestone: number;
} {
  const level = getLevelForXp(xp);
  return {
    level,
    title: getLevelTitle(level),
    titleZh: getLevelTitleZh(level),
    icon: getLevelIcon(level),
    progress: getProgressToNextLevel(xp),
    nextMilestone: getNextMilestoneLevel(level),
  };
}
