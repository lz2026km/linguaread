import {
  getCourseProgressList,
  getCourseStudyRecord,
  getQuizHistory,
  getReadingHistory,
} from '../../utils/storage';

export interface ResumeItem {
  key: string;
  kind: 'article' | 'course' | 'quiz';
  label: string;
  title: string;
  subtitle: string;
  progress: number;
  progressLabel: string;
  href: string;
  accessedAt: string;
}

export type CourseTitleMap = Readonly<Record<string, { title: string; unitCount: number }>>;

function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

function toTime(value: string): number {
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : 0;
}

/**
 * 从已有的本地阅读 / 课程 / 测验状态中挑出最近一条可继续的内容。
 * 全部读取都做防御式处理：存储不可用或数据损坏时返回 null。
 */
export function pickResumeItem(courseTitles: CourseTitleMap = {}): ResumeItem | null {
  const candidates: ResumeItem[] = [];

  try {
    const history = getReadingHistory();
    const latest = Array.isArray(history) ? history[0] : null;
    if (latest && typeof latest.articleId === 'string') {
      candidates.push({
        key: `article-${latest.articleId}`,
        kind: 'article',
        label: '文章',
        title: latest.titleZh || latest.title || '上次阅读的文章',
        subtitle: '继续上次的双语阅读',
        progress: 0,
        progressLabel: '继续阅读',
        href: `/articles/${latest.articleId}`,
        accessedAt: latest.readAt || '',
      });
    }
  } catch {
    // 阅读历史不可用，跳过该来源。
  }

  try {
    const records = getCourseStudyRecord();
    const progressByCourse = new Map<string, number[]>();
    for (const item of getCourseProgressList()) {
      if (!item || typeof item.courseId !== 'string') continue;
      const bucket = progressByCourse.get(item.courseId) ?? [];
      bucket.push(clampProgress(item.progress));
      progressByCourse.set(item.courseId, bucket);
    }

    for (const record of Array.isArray(records) ? records : []) {
      if (!record || typeof record.courseId !== 'string') continue;
      const values = progressByCourse.get(record.courseId) ?? [];
      const progress = values.length
        ? clampProgress(values.reduce((sum, value) => sum + value, 0) / values.length)
        : 0;
      const meta = courseTitles[record.courseId];
      const lastUnit = typeof record.lastUnitId === 'string' ? record.lastUnitId : '';
      candidates.push({
        key: `course-${record.courseId}`,
        kind: 'course',
        label: '课程',
        title: meta?.title || '上次学习的课程',
        subtitle: meta ? `共 ${meta.unitCount} 个单元` : lastUnit ? `上次单元：${lastUnit}` : '继续未完成的学习',
        progress,
        progressLabel: `已完成 ${progress}%`,
        href: lastUnit
          ? `/courses/${record.courseId}/units/${lastUnit}`
          : `/courses/${record.courseId}`,
        accessedAt: record.lastReadAt || '',
      });
    }
  } catch {
    // 课程状态不可用，跳过该来源。
  }

  try {
    const history = getQuizHistory();
    const latest = Array.isArray(history) ? history[0] : null;
    if (latest && typeof latest.date === 'string') {
      const total = Number(latest.totalQuestions) || 0;
      const correct = Number(latest.correctAnswers) || 0;
      const progress = total > 0 ? clampProgress((correct / total) * 100) : 0;
      candidates.push({
        key: `quiz-${latest.id || latest.date}`,
        kind: 'quiz',
        label: '测验',
        title: `词汇测验 ${correct}/${total}`,
        subtitle: '看看这次错在哪里',
        progress,
        progressLabel: `正确率 ${progress}%`,
        href: '/quiz',
        accessedAt: latest.date,
      });
    }
  } catch {
    // 测验历史不可用，跳过该来源。
  }

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => toTime(b.accessedAt) - toTime(a.accessedAt));
  return candidates[0];
}
