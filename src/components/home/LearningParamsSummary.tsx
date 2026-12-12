import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Settings2, SlidersHorizontal } from 'lucide-react';
import { readLearningParams } from './learningParamsData';

export interface LearningParamsSummaryProps {
  /** 当前学习级别中文名，由首页传入。 */
  levelLabel?: string;
  className?: string;
}

const LearningParamsSummary: React.FC<LearningParamsSummaryProps> = ({
  levelLabel,
  className = '',
}) => {
  const rows = useMemo(() => readLearningParams(levelLabel), [levelLabel]);

  return (
    <section
      data-testid="learning-params-summary"
      className={`surface-card rounded-card border border-default p-5 shadow-e1 ${className}`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-violet-500" aria-hidden="true" />
          <h2 className="text-base font-semibold text-text-primary">学习参数</h2>
        </div>
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-200">
          当前配置
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
        {rows.map((row) => (
          <div key={row.label} className="min-w-0">
            <dt className="text-xs text-text-muted">{row.label}</dt>
            <dd className="truncate text-sm font-semibold text-text-primary">{row.value}</dd>
          </div>
        ))}
      </dl>

      <Link
        to="/settings"
        data-testid="learning-params-settings-link"
        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-indigo-900/40 dark:text-indigo-200 dark:hover:bg-indigo-900/70"
      >
        <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
        调整设置
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </section>
  );
};

export default React.memo(LearningParamsSummary);
