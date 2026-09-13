import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  count?: number | string;
  className?: string;
}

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
}) => {
  return (
    <div className={`flex items-start justify-between gap-4 mb-5 ${className}`}>
      <div className="flex items-center gap-3 min-w-0">
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 [&>svg]:w-5 [&>svg]:h-5">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <h1 className="text-xl xl:text-2xl font-bold text-gray-800 dark:text-gray-100 truncate">
            {title}
            {count !== undefined && (
              <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">{count}</span>
            )}
          </h1>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 truncate">{subtitle}</p>
          )}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
    </div>
  );
};

export default PageHeader;
