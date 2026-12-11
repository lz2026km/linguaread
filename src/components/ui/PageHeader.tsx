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
    <div className={`relative mb-5 flex items-start justify-between gap-4 ${className}`}>
      <div className="flex min-w-0 items-center gap-3.5">
        {icon && (
          <div
            aria-hidden="true"
            className={`relative flex flex-shrink-0 items-center justify-center rounded-control bg-gradient-to-br from-indigo-50 to-violet-100 text-indigo-600 shadow-e1 ring-1 ring-inset ring-indigo-100 dark:from-indigo-900/40 dark:to-violet-900/30 dark:text-indigo-300 dark:ring-indigo-800/40 ${iconSizeClasses[size]}`}
          >
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <h1 className={twMerge(`${titleSizeClasses[size]} truncate font-bold leading-zh tracking-normal text-text-primary`, titleClassName)}>
            {title}
            {count !== undefined && (
              <span className="ml-2 align-middle text-sm font-normal tracking-normal text-text-muted">{count}</span>
            )}
          </h1>
          {subtitle && (
            <p className={twMerge('mt-1 text-pretty text-sm leading-zh text-text-muted', subtitleClassName)}>
              {subtitle}
            </p>
          )}
          <span aria-hidden="true" className="mt-3 block h-0.5 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
        </div>
      </div>
      {actions && <div className="flex flex-shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
};

export default PageHeader;
