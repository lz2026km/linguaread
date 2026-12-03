/* eslint-disable react-refresh/only-export-components */
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Crown, Gem, Medal, Shield } from 'lucide-react';
import { leaguePoints, getLeagueTier, getNextTier } from './leagueUtils';
import type { LeagueTier } from './leagueUtils';

export type { LeagueTier };

interface LeagueBadgeProps {
  tier: LeagueTier;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
  animate?: boolean;
  className?: string;
}

const tierConfig: Record<LeagueTier, { label: string; labelZh: string; gradient: string; Icon: typeof Award; glow: string }> = {
  bronze: {
    label: 'Bronze',
    labelZh: '青铜',
    gradient: 'from-amber-600 to-orange-700',
    Icon: Medal,
    glow: 'shadow-orange-500/30',
  },
  silver: {
    label: 'Silver',
    labelZh: '白银',
    gradient: 'from-gray-300 to-gray-500',
    Icon: Award,
    glow: 'shadow-gray-400/30',
  },
  gold: {
    label: 'Gold',
    labelZh: '黄金',
    gradient: 'from-yellow-400 to-amber-500',
    Icon: Shield,
    glow: 'shadow-yellow-400/30',
  },
  diamond: {
    label: 'Diamond',
    labelZh: '钻石',
    gradient: 'from-cyan-300 to-indigo-500',
    Icon: Gem,
    glow: 'shadow-cyan-400/30',
  },
  league: {
    label: 'League',
    labelZh: '王者',
    gradient: 'from-violet-500 to-pink-500',
    Icon: Crown,
    glow: 'shadow-violet-500/30',
  },
};

const sizeConfig = {
  sm: { badge: 'w-8 h-8', text: 'text-xs', icon: 'text-sm' },
  md: { badge: 'w-12 h-12', text: 'text-sm', icon: 'text-lg' },
  lg: { badge: 'w-16 h-16', text: 'text-base', icon: 'text-2xl' },
  xl: { badge: 'w-20 h-20', text: 'text-lg', icon: 'text-3xl' },
};

const LeagueBadge: React.FC<LeagueBadgeProps> = ({
  tier,
  size = 'md',
  showLabel = false,
  animate = true,
  className = '',
}) => {
  const config = tierConfig[tier];
  const sizeCfg = sizeConfig[size];

  const Wrapper = animate ? motion.div : 'div';
  const wrapperProps = animate
    ? {
        initial: { scale: 0.8, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        whileHover: { scale: 1.1 },
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }
    : {};

  return (
    <div className={`inline-flex flex-col items-center gap-1 ${className}`}>
      <Wrapper {...(wrapperProps as React.ComponentProps<typeof motion.div>)} className={`relative ${sizeCfg.badge}`}>
        <div
          className={`absolute inset-0 rounded-full bg-gradient-to-br ${config.gradient} shadow-lg ${config.glow}`}
        />
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
        <div className="relative w-full h-full flex items-center justify-center">
          <config.Icon className={`${sizeCfg.icon} text-white drop-shadow`} aria-hidden="true" />
        </div>

        {tier === 'league' && animate && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-violet-400"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </Wrapper>

      {showLabel && (
        <span className={`font-semibold bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent ${sizeCfg.text}`}>
          {config.labelZh}
        </span>
      )}
    </div>
  );
};

export { leaguePoints, getLeagueTier, getNextTier };

export default LeagueBadge;
