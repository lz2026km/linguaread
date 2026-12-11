/**
 * Pure, deterministic helpers that turn local rule-check results into an
 * actionable writing-review card. No model, no network, no fabricated score.
 *
 * The shapes are deliberately structural so this module does not depend on a
 * specific page-owned service implementation.
 */
import { analyzeText } from './correctionEngine';

export interface GrammarIssueLike {
  type: string;
  messageZh: string;
  start: number;
  end: number;
  suggestion: string;
  severity: string;
}

export interface GrammarReportLike {
  issues: GrammarIssueLike[];
  score: number;
  summaryZh: string;
}

export interface CriterionScoreLike {
  score: number;
  maxScore: number;
  percentage: number;
  details: string[];
}

export interface WritingScoreLike {
  overall: number;
  grammar: CriterionScoreLike;
  vocabulary: CriterionScoreLike;
  coherence: CriterionScoreLike;
  structure: CriterionScoreLike;
  feedback: string[];
  suggestions: string[];
}

export type CriterionKey = 'grammar' | 'vocabulary' | 'coherence' | 'structure';

export const CRITERION_LABELS_ZH: Array<{ key: CriterionKey; label: string }> = [
  { key: 'grammar', label: '语法准确度' },
  { key: 'vocabulary', label: '词汇丰富度' },
  { key: 'coherence', label: '衔接与连贯' },
  { key: 'structure', label: '结构与完整度' },
];

const ISSUE_LABELS_ZH: Record<string, string> = {
  spelling: '拼写',
  grammar: '语法',
  punctuation: '标点',
  style: '表达',
  vocabulary: '词汇',
  'word-order': '语序',
};

export interface BeforeAfterItem {
  id: string;
  before: string;
  after: string;
  label: string;
  note: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  hint: string;
}

/** Chinese level name derived purely from the already-computed local score. */
export function getLevelLabelZh(overall: number): string {
  if (overall >= 90) return '优秀';
  if (overall >= 75) return '良好';
  if (overall >= 60) return '合格';
  if (overall >= 40) return '待改进';
  return '需加强';
}

/**
 * Build concrete before → after pairs. Grammar-checker suggestions are used
 * first; the correction engine fills in when fewer than three pairs exist.
 * Items whose suggestion equals the original are dropped (no fake "fixes").
 */
export function buildBeforeAfter(text: string, report: GrammarReportLike | null): BeforeAfterItem[] {
  const items: BeforeAfterItem[] = [];
  const seen = new Set<string>();

  const add = (rawBefore: string, rawAfter: string, label: string, note: string): void => {
    const before = rawBefore.trim();
    const after = rawAfter.trim();
    const key = before.toLowerCase();
    if (!before || !after || key === after.toLowerCase() || seen.has(key)) return;
    seen.add(key);
    items.push({
      id: `ba-${items.length}-${key.slice(0, 12)}`,
      before,
      after,
      label,
      note,
    });
  };

  if (report) {
    for (const issue of report.issues) {
      const before = text.slice(issue.start, issue.end);
      add(before, issue.suggestion, ISSUE_LABELS_ZH[issue.type] ?? issue.type, issue.messageZh);
    }
  }

  if (items.length < 3) {
    try {
      for (const correction of analyzeText(text).corrections) {
        add(
          correction.original,
          correction.corrected,
          ISSUE_LABELS_ZH[correction.type] ?? correction.type,
          correction.explanation
        );
        if (items.length >= 6) break;
      }
    } catch {
      // The correction engine is local and defensive; never block the card.
    }
  }

  return items.slice(0, 6);
}

const CHECKLIST_RULES: Array<{ test: RegExp; label: string; hint: string }> = [
  { test: /capital|大写/i, label: '检查句首字母大写', hint: '英文句子首字母和 I 都要大写' },
  { test: /punctuation|标点|终.*标点/i, label: '补齐句末标点', hint: '每句结尾加 . / ! / ?' },
  { test: /transition|连接词|flow|连贯/i, label: '加入连接词', hint: '尝试 however / therefore / in addition' },
  { test: /paragraph|分段/i, label: '按中心意思分段', hint: '一段只讲一个主要观点' },
  { test: /introduction|thesis|开头|观点/i, label: '写清开头观点句', hint: '第一段直接回应题目并给出观点' },
  { test: /conclusion|summary|结尾|总结/i, label: '补上结尾总结', hint: '最后一段总结观点，不引入新论点' },
  { test: /\bvocabulary\b|\bword\b|用词|词汇|synonym|thesaurus/i, label: '替换重复用词', hint: '把反复出现的 good / nice 换成更具体的词' },
  { test: /grammar|tense|agreement|时态|语法/i, label: '检查时态与主谓一致', hint: '重点看第三人称单数和过去时间' },
  { test: /detail|more words|例子|细节/i, label: '补充具体例子', hint: '每个理由后加一个具体例子' },
  { test: /long sentence|longer|长句/i, label: '拆分过长的句子', hint: '一句说一件事，读者更容易跟上' },
];

/**
 * Turn the service suggestions into a short, checkable Chinese checklist.
 * `extraSuggestions` is supplied by the page (e.g. `getSuggestions(text)`)
 * so this module stays independent of page-owned services.
 */
export function buildChecklist(
  text: string,
  report: GrammarReportLike | null,
  score: WritingScoreLike | null,
  extraSuggestions: string[] = []
): ChecklistItem[] {
  const raw = [...(score?.suggestions ?? []), ...extraSuggestions];
  const items: ChecklistItem[] = [];
  const seen = new Set<string>();

  const push = (label: string, hint: string): void => {
    if (seen.has(label)) return;
    seen.add(label);
    items.push({ id: `ck-${items.length}-${label.slice(0, 8)}`, label, hint });
  };

  // Concrete problems and weak dimensions come first; generic rule-derived
  // suggestions fill the remaining slots so the list stays short and useful.
  if (report && report.issues.length > 0) {
    push('逐条处理语法问题', `按“改前 → 改后”改掉这 ${report.issues.length} 处问题`);
  }

  if (score) {
    for (const { key, label } of CRITERION_LABELS_ZH) {
      const criterion = score[key];
      if (criterion && criterion.percentage < 80) {
        push(`复查${label}`, `当前 ${criterion.percentage}%：对照上方维度逐项改一遍`);
      }
    }
  }

  for (const rule of CHECKLIST_RULES) {
    if (raw.some(suggestion => rule.test.test(suggestion))) {
      push(rule.label, rule.hint);
    }
  }

  if (text.trim() && items.length === 0) {
    push('通读一遍全文', '确认句子完整、标点正确、观点清楚');
  }

  return items.slice(0, 6);
}

/** Plain-text feedback for the copy / export buttons. */
export function formatWritingFeedback(
  text: string,
  report: GrammarReportLike | null,
  score: WritingScoreLike | null,
  extraSuggestions: string[] = []
): string {
  const lines = [
    '本地规则批改反馈（浏览器内规则计算，非 AI 模型评分）',
    '',
    score
      ? `综合得分：${score.overall}/100 · ${getLevelLabelZh(score.overall)}`
      : `语法得分：${report?.score ?? '—'}/100`,
    report ? `规则检查：${report.summaryZh}` : '',
    '',
    '评分维度：',
    ...(score
      ? CRITERION_LABELS_ZH.map(({ key, label }) =>
          `• ${label}：${score[key].score}/${score[key].maxScore}`)
      : ['• 暂无维度评分']),
    '',
    '改前 → 改后：',
    ...(buildBeforeAfter(text, report).map(item =>
      `• ${item.before} → ${item.after}（${item.label}）`)),
    '',
    '行动清单：',
    ...buildChecklist(text, report, score, extraSuggestions).map(
      (item, index) => `${index + 1}. [ ] ${item.label} — ${item.hint}`
    ),
    '',
    '说明：本反馈只依据设备上的固定规则，不代表教师或考官评分；未识别的问题请自行核对课本或词典。',
  ];
  return lines.filter((line, index) => line !== '' || lines[index - 1] !== '').join('\n');
}
