// Content workstream B: turn the 1,254 single-question pseudo-papers into
// real, grouped practice papers at aggregation time. Each folded item's
// question is moved to a group anchor; the now-empty shell is *not* exported
// (the UI should never receive a zero-question paper). Questions are moved,
// never duplicated, so the total question count stays sane. The legacy
// `isBundleItem` flag remains available for callers that still check it.

import type { ExamPaper } from '../exams';

export interface EnhancedExamPaper extends ExamPaper {
  /** True for the original standalone item folded into a bundled paper. */
  isBundleItem?: boolean;
  /** True for the anchor paper that now holds the grouped questions. */
  isBundlePaper?: boolean;
  /** Source family used for grouping (cloze, translation, writing, ...). */
  sourceKey?: string;
}

const BUNDLE_SIZE = 14;

export const sourceKeyOf = (paper: ExamPaper): string => {
  const raw = (paper.title || paper.id || '').trim();
  const head = raw.split(/[:\s]/)[0] || 'misc';
  return head.toLowerCase().replace(/[^a-z0-9]/g, '') || 'misc';
};

export const enhanceExamPapers = (papers: ExamPaper[]): EnhancedExamPaper[] => {
  const enhanced: EnhancedExamPaper[] = papers.map((paper) => {
    const sourceKey = sourceKeyOf(paper);
    return paper.questions.length === 1
      ? { ...paper, isBundleItem: true, sourceKey }
      : { ...paper, sourceKey };
  });

  const groups = new Map<string, EnhancedExamPaper[]>();
  enhanced.forEach((paper) => {
    if (!paper.isBundleItem) return;
    const key = paper.sourceKey || 'misc';
    const list = groups.get(key) || [];
    list.push(paper);
    groups.set(key, list);
  });

  groups.forEach((items) => {
    for (let start = 0; start < items.length; start += BUNDLE_SIZE) {
      const part = items.slice(start, start + BUNDLE_SIZE);
      if (part.length < 2) continue;
      const anchor = part[0];
      anchor.questions = part.map((p) => p.questions[0]);
      anchor.isBundleItem = false;
      anchor.isBundlePaper = true;
      anchor.title = `${anchor.title} — Combined Practice`;
      anchor.titleZh = `${anchor.titleZh}（综合练习）`;
      part.slice(1).forEach((p) => { p.questions = []; });
    }
  });

  // Drop the shells emptied by grouping. Keeping them would expose 1,160
  // zero-question papers to every consumer of `exams`.
  return enhanced.filter((paper) => paper.questions.length > 0);
};

/** Papers the UI can present directly (folded standalone items hidden). */
export const getPracticeExamPapers = (papers: ExamPaper[]): ExamPaper[] =>
  papers.filter((paper) => !(paper as EnhancedExamPaper).isBundleItem && paper.questions.length > 0);
