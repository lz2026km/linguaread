import React from 'react';
import { motion } from 'framer-motion';
import { ChartSkeletonFrame } from './Skeletons';
import EmptyNetwork from './empty/EmptyNetwork';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

interface ChartCardProps {
  title: string;
  titleZh?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  loading?: boolean;
  error?: boolean;
}

const ChartCard: React.FC<ChartCardProps> = ({
  title,
  titleZh,
  subtitle,
  actions,
  children,
  className = '',
  loading = false,
  error = false,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
      className={`surface-card relative overflow-hidden p-5 sm:p-6 ${className}`}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-transparent opacity-80" />
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-bold tracking-tight text-text-primary sm:text-lg">
            {title}
            {titleZh && <span className="ml-2 text-sm font-normal text-text-muted">{titleZh}</span>}
          </h3>
          {subtitle && <p className="mt-1 text-pretty text-xs leading-zh text-text-muted">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-shrink-0 items-center gap-2">{actions}</div>}
      </div>
      {loading ? (
        <ChartSkeletonFrame className="h-48" />
      ) : error ? (
        <EmptyNetwork />
      ) : (
        children
      )}
    </motion.div>
  );
};

export default ChartCard;
