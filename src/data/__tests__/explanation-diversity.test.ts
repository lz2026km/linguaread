import { describe, expect, it } from 'vitest';
import { exams } from '../exams';
import { quizQuestions } from '../quiz';
import { getAllTestPreps } from '../testPrep/toefl';
import { readingComprehensions } from '../reading/readingComprehensions';
import { listeningLessons } from '../listening/listeningLessons';

interface QLike {
  id?: string;
  question?: string;
  questionZh?: string;
  options?: string[];
  optionsZh?: string[];
  correctAnswer?: number | string;
  explanation?: string;
  explanationZh?: string;
  type?: string;
  skill?: string;
  difficulty?: string;
}

const collapse = (value: unknown): string => String(value ?? '').replace(/\s+/g, ' ').trim();
const englishWords = (text: unknown): number =>
  (String(text || '').match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []).length;
const englishTokens = (text: unknown): number =>
  (String(text || '').match(/[A-Za-z0-9'’-]+/g) || []).filter((token) => /[A-Za-z]/.test(token)).length;
const hasCjk = (text: unknown): boolean => /[\u4e00-\u9fff]/.test(String(text || ''));

const BANNED = [
  'The teacher explained the word',
  'The original sentence is',
  'relates to the idea of',
  'the only option that fits the meaning and the context given here',
  'a concept that people commonly meet',
  'especially when someone makes a deliberate choice',
  'describes the way an action happens, namely',
  '指在具体情境中出现的相关概念或行为',
  'The correct option is ""',
  '本题考查词汇与语境理解',
  '讲者介绍了',
  '并在全课反复回到这一主题',
  '课程反复强调，证据应先于信念',
  '举例说明随后又提到局限',
];

const fnv = (text: string): string => {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
};

const maxShare = (items: QLike[], pick: (q: QLike) => unknown): number => {
  const counts = new Map<string, number>();
  for (const item of items) {
    const key = collapse(pick(item)).toLowerCase();
    if (!key) continue;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Math.max(0, ...counts.values());
};

const readingQuestions = readingComprehensions.flatMap((passage) => passage.questions) as unknown as QLike[];
const readingFillIns = readingComprehensions.flatMap((passage) => passage.fillInBlanks) as unknown as QLike[];
const listeningQuestions = listeningLessons.flatMap((lesson) => lesson.questions) as unknown as QLike[];
const testPrepQuestions = getAllTestPreps().flatMap((prep) =>
  prep.sections.flatMap((section) => section.questions),
) as unknown as QLike[];
const examQuestions = exams.flatMap((paper) => paper.questions) as unknown as QLike[];

describe('v7.1.47 explanation diversification regression', () => {
  it('keeps every exam id, stem, option, answer key and paper shape unchanged', () => {
    expect(exams).toHaveLength(1015);
    expect(examQuestions).toHaveLength(15651);
    expect(new Set(examQuestions.map((q) => q.id)).size).toBe(examQuestions.length);

    // Hashes of the exam aggregate with explanation fields excluded. These
    // values were captured before the diversification pass was introduced, so
    // any accidental change to ids, stems, options, glosses, answers, types or
    // metadata breaks this assertion.
    const structure = exams.map((paper) => ({
      id: paper.id,
      title: paper.title,
      titleZh: paper.titleZh,
      level: paper.level,
      levelName: paper.levelName,
      questions: paper.questions.map((q) => ({
        id: q.id,
        question: q.question,
        questionZh: q.questionZh,
        options: q.options,
        optionsZh: q.optionsZh || null,
        correctAnswer: q.correctAnswer,
        skill: q.skill || null,
        difficulty: q.difficulty || null,
        type: q.type || null,
      })),
    }));
    expect(fnv(JSON.stringify(structure))).toBe('cb5066ea');
    expect(fnv(examQuestions.map((q) => q.id).join('|'))).toBe('abd950dc');
    expect(fnv(examQuestions.map((q) => `${q.id}:${q.correctAnswer}`).join('|'))).toBe('91b8c603');
  });

  it('shares no exam explanation among more than three questions', () => {
    expect(maxShare(examQuestions, (q) => q.explanation)).toBeLessThanOrEqual(3);
    expect(maxShare(examQuestions, (q) => q.explanationZh)).toBeLessThanOrEqual(3);
  });

  it('gives every exam question a substantial, clean, bilingual explanation', () => {
    const failures: string[] = [];
    for (const q of examQuestions) {
      const id = String(q.id || '?');
      const en = String(q.explanation || '');
      const zh = String(q.explanationZh || '');
      if (englishWords(en) < 20 || englishTokens(en) < 20) {
        failures.push(`${id}: English explanation too short (${englishWords(en)}/${englishTokens(en)})`);
      }
      if (!zh.trim() || !hasCjk(zh) || zh.trim().length < 12) {
        failures.push(`${id}: explanationZh missing or too short`);
      }
      for (const phrase of BANNED) {
        if (en.includes(phrase) || zh.includes(phrase)) failures.push(`${id}: banned phrase "${phrase}"`);
      }
      if (/\bundefined\b/i.test(en) || /\bundefined\b/i.test(zh)) failures.push(`${id}: undefined token`);
    }
    expect(failures.slice(0, 20), `${failures.length} explanation defects`).toEqual([]);
  });

  it('rewrites writing-format items into prompt-specific notes', () => {
    const formatItems = examQuestions.filter(
      (q) => (q.options || []).length >= 2 && (q.options || []).some((option) => /^Write your response$/i.test(option)),
    );
    expect(formatItems.length).toBeGreaterThan(150);
    expect(maxShare(formatItems, (q) => q.explanation)).toBe(1);
    for (const q of formatItems) {
      expect(String(q.explanation), String(q.id)).not.toMatch(/The prompt asks for a written response/);
      expect(String(q.explanation), String(q.id)).toContain('Write your response');
      expect(String(q.explanation), String(q.id)).toMatch(/Copy the model answer|Summarise the prompt only|Answer with a single word|other choices|other formats|shortcut/i);
    }
    const byId = new Map(examQuestions.map((q) => [String(q.id), q]));
    expect(byId.get('wt001-q')!.explanation).toContain('favorite hobby');
    expect(byId.get('wt002-q')!.explanation).toContain('best friend');
    expect(byId.get('wt003-q')!.explanation).toContain('university program');
    expect(byId.get('wt005-q')!.explanation).toContain('writing task 5');
    expect(byId.get('wt005-q')!.explanationZh).toContain('第5个写作任务');
  });

  it('replaces formerly repeated template explanations with item-specific content', () => {
    const byId = new Map(examQuestions.map((q) => [String(q.id), q]));
    const notMentioned = byId.get('mega-IELTS-1-q3')!;
    expect(notMentioned.explanation).toContain('The quality of teachers matters more than the exact number of hours taught in each language.');
    expect(notMentioned.explanation).toMatch(/Rivers carry much of this debris/);
    expect(notMentioned.explanation).not.toMatch(/first three options|fourth statement/i);

    const inference = byId.get('mega2-q70')!;
    expect(inference.explanation).toContain('A small outdoor space can still produce useful food.');
    expect(inference.explanation).toContain('Connected habitats help species survive local changes.');
    expect(inference.explanation).toMatch(/basket|passage/i);

    const dialogue = byId.get('d-q791')!;
    expect(dialogue.explanation).toContain('It is twenty dollars.');
    expect(dialogue.explanation).toContain('It is blue.');

    const cloze = byId.get('mega-IELTS-1-q9')!;
    expect(cloze.explanation).toContain('pollution');
    expect(cloze.explanation).not.toContain('Blank result');
    expect(cloze.explanationZh).toContain('污染');

    const speaking = byId.get('sp-speaking-1-1-1')!;
    expect(speaking.explanation).toContain('Model answer points');
    expect(speaking.explanation).toContain('technology');
    expect(speaking.explanationZh).toContain('科技');
  });

  it('keeps the other aggregated banks diversified and clean', () => {
    expect(quizQuestions).toHaveLength(2800);
    expect(testPrepQuestions).toHaveLength(2800);
    expect(readingComprehensions).toHaveLength(1400);
    expect(readingQuestions).toHaveLength(7825);
    expect(readingFillIns).toHaveLength(4400);
    expect(listeningLessons).toHaveLength(1200);
    expect(listeningQuestions).toHaveLength(4287);

    const banks: Array<[string, QLike[]]> = [
      ['quiz', quizQuestions as unknown as QLike[]],
      ['testPrep', testPrepQuestions],
      ['reading.questions', readingQuestions],
      ['reading.fillInBlanks', readingFillIns],
      ['listening.questions', listeningQuestions],
    ];
    for (const [label, items] of banks) {
      expect(maxShare(items, (q) => q.explanation), `${label} EN share > 3`).toBeLessThanOrEqual(3);
    }
    for (const [label, items] of banks.filter(([label]) => label !== 'quiz')) {
      expect(maxShare(items, (q) => q.explanationZh), `${label} ZH share > 3`).toBeLessThanOrEqual(3);
      const bad = items.filter((q) => {
        const en = String(q.explanation || '');
        const zh = String(q.explanationZh || '');
        return englishWords(en) < 20 || englishTokens(en) < 20 || !zh.trim() || !hasCjk(zh)
          || BANNED.some((phrase) => en.includes(phrase) || zh.includes(phrase));
      });
      expect(bad.slice(0, 5).map((q) => `${label}:${q.id}`), `${label}: ${bad.length} defective explanations`).toEqual([]);
    }
  });
});
