import React from 'react';
import { twMerge } from 'tailwind-merge';

type PageHeaderSize = 'sm' | 'md' | 'lg' | 'display';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  count?: number | string;
  className?: string;
  /** Typography scale. `md` keeps the historical page-title size. */
  size?: PageHeaderSize;
  /** Override the title colour on always-dark surfaces. */
  titleClassName?: string;
  /** Override the subtitle colour on always-dark surfaces. */
  subtitleClassName?: string;
}

const titleSizeClasses: Record<PageHeaderSize, string> = {
  sm: 'text-lg',
  md: 'text-xl xl:text-2xl',
  lg: 'text-2xl xl:text-3xl',
  display: 'text-display-sm xl:text-display',
};

const iconSizeClasses: Record<PageHeaderSize, string> = {
  sm: 'h-8 w-8 [&>svg]:h-4 [&>svg]:w-4',
  md: 'h-10 w-10 [&>svg]:h-5 [&>svg]:w-5',
  lg: 'h-11 w-11 [&>svg]:h-5 [&>svg]:w-5',
  display: 'h-12 w-12 [&>svg]:h-6 [&>svg]:w-6',
};

/**
 * 标准化页面标题区（图标 + 标题 + 副标题 + 右侧统计/操作）
 */
const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  icon,
  actions,
  count,
  className = '',
  size = 'md',
  titleClassName = '',
  subtitleClassName = '',
}) => {
  return (
    <div className={`mb-5 flex items-start justify-between gap-4 ${className}`}>
      <div className="flex min-w-0 items-center gap-3">
        {icon && (
          <div
            aria-hidden="true"
            className={`flex flex-shrink-0 items-center justify-center rounded-control bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 ${iconSizeClasses[size]}`}
          >
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <h1 className={twMerge(`${titleSizeClasses[size]} truncate font-bold text-text-primary`, titleClassName)}>
            {title}
            {count !== undefined && (
              <span className="ml-2 text-sm font-normal text-text-muted">{count}</span>
            )}
          </h1>
          {subtitle && (
            <p className={twMerge('mt-0.5 truncate text-sm text-text-muted', subtitleClassName)}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {actions && <div className="flex flex-shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
};

export default PageHeader;
