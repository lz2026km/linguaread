import React from 'react';
import { motion } from 'framer-motion';
import { ChartSkeletonFrame } from './Skeletons';
import EmptyNetwork from './empty/EmptyNetwork';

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

const ChartCard: React.FC<ChartCardProps> = ({ title, titleZh, subtitle, actions, children, className = '', loading = false, error = false }) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className={`bg-white dark:bg-gray-800 rounded-card p-6 shadow-e1 border border-gray-100 dark:border-gray-700 ${className}`}>
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
        {titleZh && <p className="text-sm text-text-muted">{titleZh}</p>}
        {subtitle && <p className="text-xs text-text-muted mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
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

export default ChartCard;