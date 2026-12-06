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
      className={`rounded-card border border-subtle bg-surface p-6 shadow-e1 ${className}`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          {titleZh && <p className="text-sm text-text-muted">{titleZh}</p>}
          {subtitle && <p className="mt-1 text-xs text-text-muted">{subtitle}</p>}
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
