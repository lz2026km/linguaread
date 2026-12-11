import { describe, expect, test } from 'vitest';
import {
  buildBeforeAfter,
  buildChecklist,
  formatWritingFeedback,
  getLevelLabelZh,
  type GrammarReportLike,
  type WritingScoreLike,
} from '../writingFeedback';

const TEXT = 'this is more better. I recieve emails.';

function criterion(score: number) {
  return { score, maxScore: 100, percentage: score, details: ['本地规则细节'] };
}

const REPORT: GrammarReportLike = {
  issues: [
    {
      type: 'grammar',
      messageZh: 'better 本身已是比较级',
      start: TEXT.indexOf('more better'),
      end: TEXT.indexOf('more better') + 'more better'.length,
      suggestion: 'better',
      severity: 'warning',
    },
    {
      type: 'spelling',
      messageZh: '拼写应为 receive',
      start: TEXT.indexOf('recieve'),
      end: TEXT.indexOf('recieve') + 'recieve'.length,
      suggestion: 'receive',
      severity: 'error',
    },
    {
      type: 'style',
      messageZh: '无需修改',
      start: TEXT.indexOf('this'),
      end: TEXT.indexOf('this') + 4,
      suggestion: 'this',
      severity: 'info',
    },
  ],
  score: 80,
  summaryZh: '写得不错，有一些小问题。',
};

const SCORE: WritingScoreLike = {
  overall: 72,
  grammar: criterion(70),
  vocabulary: criterion(85),
  coherence: criterion(60),
  structure: criterion(90),
  feedback: ['Overall Level: Good'],
  suggestions: [
    'Start your sentence with a capital letter.',
    'Add transition words for better flow',
    'Review grammar rules for subject-verb agreement',
  ],
};

describe('writingFeedback — deterministic, local-only review helpers', () => {
  test('maps a local score to a Chinese level label', () => {
    expect(getLevelLabelZh(92)).toBe('优秀');
    expect(getLevelLabelZh(75)).toBe('良好');
    expect(getLevelLabelZh(60)).toBe('合格');
    expect(getLevelLabelZh(41)).toBe('待改进');
    expect(getLevelLabelZh(12)).toBe('需加强');
  });

  test('builds concrete before → after pairs and drops no-op suggestions', () => {
    const pairs = buildBeforeAfter(TEXT, REPORT);

    expect(pairs).toEqual(expect.arrayContaining([
      expect.objectContaining({ before: 'more better', after: 'better', label: '语法' }),
      expect.objectContaining({ before: 'recieve', after: 'receive', label: '拼写' }),
    ]));
    expect(pairs.some(pair => pair.before === 'this')).toBe(false);
    expect(pairs.length).toBeGreaterThanOrEqual(2);
    expect(pairs.length).toBeLessThanOrEqual(6);
  });

  test('builds an actionable, deduplicated Chinese checklist', () => {
    const checklist = buildChecklist(TEXT, REPORT, SCORE, [
      'Start your sentence with a capital letter.',
      'Consider adding more details to your writing.',
    ]);

    const labels = checklist.map(item => item.label);
    expect(labels).toContain('检查句首字母大写');
    expect(labels).toContain('加入连接词');
    expect(labels).toContain('复查语法准确度');
    expect(labels).toContain('复查衔接与连贯');
    expect(labels).toContain('逐条处理语法问题');
    expect(new Set(labels).size).toBe(labels.length);
    expect(checklist.length).toBeLessThanOrEqual(6);
    for (const item of checklist) expect(item.hint.length).toBeGreaterThan(0);
  });

  test('formats copy/export text with honest local-only wording', () => {
    const feedback = formatWritingFeedback(TEXT, REPORT, SCORE, ['End your sentence with proper punctuation.']);

    expect(feedback).toContain('本地规则批改反馈（浏览器内规则计算，非 AI 模型评分）');
    expect(feedback).toContain('综合得分：72/100 · 合格');
    expect(feedback).toContain('more better → better');
    expect(feedback).toContain('[ ]');
    expect(feedback).toContain('不代表教师或考官评分');
    expect(feedback).not.toMatch(/外部 AI|GPT|已连接/);
  });

  test('is deterministic for the same inputs', () => {
    expect(formatWritingFeedback(TEXT, REPORT, SCORE)).toBe(
      formatWritingFeedback(TEXT, REPORT, SCORE)
    );
  });
});
