import type { TestPrep, TestQuestion } from './toefl';
import { hasCjk, upgradeExplanationFields, type ExplanationKind } from '../exams/explanationEnrichment';
import { diversifyQuestions } from '../exams/explanationDiversify';

// Legacy generated banks (notably mega-testprep-3) left two template tails in
// otherwise authored questions, and "situation.." lost a period to the same
// generator. Clean them without touching the answer text the explanations cite.
const TEMPLATED_TAILS = [
  /,?\s*especially when someone makes a deliberate choice in a particular situation/gi,
  /,?\s*a concept that people commonly meet in many different contexts/gi,
];

function cleanText(text: string): string {
  let result = String(text || '');
  for (const tail of TEMPLATED_TAILS) result = result.replace(tail, '');
  return result.replace(/\.\s*\./g, '.').replace(/[ \t]+/g, ' ').trim();
}

const NUMERIC_OPTION = /^[\d$€£%,.\s+-]+$|^\d+\s*(?:%|million|billion|meters?|miles?|minutes?|hours?|degrees?|ppm|words?)?$/i;

const VOCAB_STEM_RE =
  /\b(?:closest in meaning|most nearly means|best matches this definition|best defines|choose the best definition|what does .* mean|the word ".*" (?:means|most nearly)|best completes the sentence|word best completes|word meaning|vocabulary)\b/i;

function kindFor(q: TestQuestion, sectionName: string): ExplanationKind {
  const stem = String(q.question || '');
  const options = q.options || [];
  const section = `${sectionName} ${q.section || ''}`.toLowerCase();
  const answer = String(options[q.correctAnswer] ?? '');
  if (/\b(?:listen|lecture|professor|speaker|recording|transcript|interview|talk)\b/i.test(`${section} ${stem}`) && !/\b(?:reading|passage)\b/i.test(section)) {
    return 'listening';
  }
  if (hasCjk(answer)) return 'vocab';
  if (VOCAB_STEM_RE.test(stem) && !/\b(?:according to the passage|author'?s (?:purpose|tone|attitude)|main idea|which choice provides the best evidence)\b/i.test(stem)) {
    return 'vocab';
  }
  if (/read|passage/i.test(section) || /\b(?:according to the passage|the passage|author'?s (?:purpose|tone|attitude)|main idea of the passage|which choice provides the best evidence|in paragraph|lines? \d+|primarily serves to|mainly discusses|chart|bar chart)\b/i.test(stem)) {
    return 'reading';
  }
  if (/_{2,}/.test(stem)) {
    const shortOptions = options.every((o) => String(o).trim().split(/\s+/).length <= 3);
    const verbForms = options.some((o) => /(?:ing|ed|es|s)$/i.test(String(o).trim()));
    if (shortOptions && verbForms) return 'grammar';
    if (shortOptions) return 'cloze';
    return 'vocab';
  }
  if (/\b(?:introduces a contrast|grammar|error|tense|clause)\b/i.test(stem)) {
    return 'grammar';
  }
  if (options.length > 0 && options.every((o) => NUMERIC_OPTION.test(String(o).trim()))) return 'math';
  if (/\b(?:author|lecture|professor|theory|research|indicates|discussing|factor|tone|purpose|inferred)\b/i.test(stem)) {
    return /listen|lecture|professor|speaker|interview/i.test(`${section} ${stem}`) ? 'listening' : 'reading';
  }
  if (options.length > 0 && options.every((o) => String(o).trim().split(/\s+/).length <= 5) && /\b(?:sentence|word|choice|option)\b/i.test(stem)) {
    return 'vocab';
  }
  return 'general';
}

/**
 * Upgrade thin MCQ explanations and fallback Chinese rationales with the
 * shared enrichment engine. Runs after the option-rotation pass so quotes of
 * the answer text and distractors reflect the final option order.
 */
function enrichTestPrepQuestion(q: TestQuestion, sectionName: string): TestQuestion {
  const options = q.options || [];
  if (options.length < 2) return q;
  if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer >= options.length) return q;
  const kind = kindFor(q, sectionName);
  return upgradeExplanationFields(q, {
    id: q.id,
    kind,
    stem: q.question,
    stemZh: q.questionZh,
    options,
    optionsZh: q.optionsZh,
    correctIndex: q.correctAnswer,
    existingEn: q.explanation,
    existingZh: q.explanationZh,
  });
}

function cleanQuestion(q: TestQuestion): TestQuestion {
  const question = cleanText(q.question);
  const questionZh = cleanText(q.questionZh);
  const explanation = cleanText(q.explanation);
  const explanationZh = cleanText(q.explanationZh);
  if (question === q.question && questionZh === q.questionZh &&
      explanation === q.explanation && explanationZh === q.explanationZh) return q;
  return { ...q, question, questionZh, explanation, explanationZh };
}

/**
 * Balance the multiple-choice key across A–D. The generated banks over-use
 * option A (≈34% vs ≈12% for D), which teaches answer-position guessing.
 * Only 4-option numeric questions are rotated; open-ended items (0 options)
 * and non-standard option counts are left untouched. Explanations refer to
 * the answer by its text, never by option letter, so a swap is safe, and the
 * Chinese option glosses are permuted in lockstep with the English options.
 */
/**
 * Rewrite repeated / thin explanations across the whole test-prep aggregate.
 * Runs after option rotation so quotes and answer references match the final
 * option order. Only explanation / explanationZh are touched.
 */
function diversifyTestPreps(preps: TestPrep[]): TestPrep[] {
  const refs: Array<{ prepIndex: number; sectionIndex: number; questionIndex: number }> = [];
  const flat: TestQuestion[] = [];
  const meta: Array<{ prepId: string; sectionName: string; rubricText: string; type: string }> = [];
  preps.forEach((prep, prepIndex) => {
    prep.sections.forEach((section, sectionIndex) => {
      section.questions.forEach((question, questionIndex) => {
        const raw = question as unknown as Record<string, unknown>;
        const rubric = Array.isArray(raw.rubric) ? (raw.rubric as unknown[]).map(String).join('; ') : '';
        refs.push({ prepIndex, sectionIndex, questionIndex });
        flat.push(question);
        meta.push({
          prepId: `${prep.id}|${section.id || section.name}`,
          sectionName: section.name,
          rubricText: rubric,
          type: String(raw.type || raw.questionType || ''),
        });
      });
    });
  });
  const { items } = diversifyQuestions<TestQuestion>(
    flat,
    (question, index) => ({
      id: question.id,
      question: question.question,
      questionZh: question.questionZh,
      options: question.options,
      optionsZh: question.optionsZh,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      explanationZh: question.explanationZh,
      type: meta[index].type,
      section: meta[index].sectionName,
      rubricText: meta[index].rubricText,
      paperId: meta[index].prepId,
      bank: 'testPrep',
    }),
    (question, patch) => ({ ...question, ...patch } as TestQuestion),
    { maxEnShare: 1, maxZhShare: 1, minEnglishWords: 20 },
  );
  if (items.every((question, index) => question === flat[index])) return preps;
  const out = preps.map((prep) => ({
    ...prep,
    sections: prep.sections.map((section) => ({ ...section, questions: [...section.questions] })),
  }));
  items.forEach((question, index) => {
    const ref = refs[index];
    out[ref.prepIndex].sections[ref.sectionIndex].questions[ref.questionIndex] = question;
  });
  return out;
}

export function applyTestPrepQuality(preps: TestPrep[]): TestPrep[] {
  let mcqIndex = 0;
  const balanced = preps.map(prep => ({
    ...prep,
    sections: prep.sections.map(section => ({
      ...section,
      questions: section.questions.map(raw => {
        const q = cleanQuestion(raw);
        if (!Array.isArray(q.options) || q.options.length !== 4 ||
            typeof q.correctAnswer !== 'number') return enrichTestPrepQuestion(q, section.name);
        const target = mcqIndex++ % 4;
        if (q.correctAnswer === target) return enrichTestPrepQuestion(q, section.name);
        const options = [...q.options];
        const optionsZh = Array.isArray(q.optionsZh) ? [...q.optionsZh] : undefined;
        const swap = (arr: string[]) => {
          [arr[q.correctAnswer], arr[target]] = [arr[target], arr[q.correctAnswer]];
        };
        swap(options);
        if (optionsZh && optionsZh.length === 4) swap(optionsZh);
        return enrichTestPrepQuestion(
          { ...q, options, ...(optionsZh ? { optionsZh } : {}), correctAnswer: target },
          section.name,
        );
      }),
    })),
  }));
  return diversifyTestPreps(balanced);
}
