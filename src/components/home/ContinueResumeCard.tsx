import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ClipboardCheck, Clock, GraduationCap, Play } from 'lucide-react';
import { pickResumeItem, type CourseTitleMap, type ResumeItem } from './continueResumeData';

const KIND_ICONS: Record<ResumeItem['kind'], React.ComponentType<{ className?: string }>> = {
  article: BookOpen,
  course: GraduationCap,
  quiz: ClipboardCheck,
};

export interface ContinueResumeCardProps {
  /** 首页已加载的课程预览，用于给课程记录配上中文标题。 */
  courseTitles?: CourseTitleMap;
  /** 测试 / 复盘时可直接注入条目；传 null 用于验证兜底态。 */
  resumeItem?: ResumeItem | null;
  className?: string;
}

const ContinueResumeCard: React.FC<ContinueResumeCardProps> = ({
  courseTitles,
  resumeItem,
  className = '',
}) => {
  const derived = useMemo(
    () => (resumeItem === undefined ? pickResumeItem(courseTitles) : resumeItem),
    [resumeItem, courseTitles]
  );

  if (!derived) {
    return (
      <section
        data-testid="continue-resume-card"
        className={`surface-card rounded-card border border-dashed border-default p-5 ${className}`}
      >
        <div className="mb-3 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-indigo-500" aria-hidden="true" />
          <h2 className="text-base font-semibold text-text-primary">继续学习</h2>
        </div>
        <p className="text-sm font-medium text-text-primary">还没有学习记录</p>
        <p className="mt-1 text-xs text-text-muted">
          读一篇文章或完成一次测验后，这里会显示可继续的内容。
        </p>
        <Link
          to="/articles"
          className="mt-4 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-indigo-900/40 dark:text-indigo-200"
        >
          开始阅读 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </section>
    );
  }

  const Icon = KIND_ICONS[derived.kind] ?? BookOpen;

  return (
    <section
      data-testid="continue-resume-card"
      className={`surface-card rounded-card border border-default p-5 shadow-e1 ${className}`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-indigo-500" aria-hidden="true" />
          <h2 className="text-base font-semibold text-text-primary">继续学习</h2>
        </div>
        <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-600 dark:bg-violet-900/30 dark:text-violet-300">
          {derived.label}
        </span>
      </div>

      <p data-testid="resume-title" className="truncate text-base font-bold text-text-primary">
        {derived.title}
      </p>
      <p className="mt-0.5 truncate text-xs text-text-muted">{derived.subtitle}</p>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
          style={{ width: `${derived.progress}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-xs text-text-muted">{derived.progressLabel}</span>
        <span className="inline-flex items-center gap-1 text-xs text-text-muted">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {derived.accessedAt ? new Date(derived.accessedAt).toLocaleDateString('zh-CN') : '最近学习'}
        </span>
      </div>

      <Link
        to={derived.href}
        data-testid="resume-continue-link"
        className="mt-4 inline-flex items-center gap-1.5 rounded-control bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-e1 transition-all hover:shadow-e2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
        继续{derived.label}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </section>
  );
};

export default React.memo(ContinueResumeCard);
