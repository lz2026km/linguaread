import React from 'react';

interface LocalEngineBadgeProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * Small honest status label shared by the AI pages: the on-device engine is
 * available offline, while remote models are only used when configured.
 */
const LocalEngineBadge: React.FC<LocalEngineBadgeProps> = ({
  children = '本地引擎已启用 · 无需联网 · 未连接外部模型',
  className = '',
}) => (
  <p className={`inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 ${className}`}>
    {children}
  </p>
);

export default LocalEngineBadge;
