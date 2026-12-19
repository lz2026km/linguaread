import type { WrongWord } from '../../types';
import { shuffleArray } from '../../utils/dedupe';

/**
 * Pure question generator for the wrong-book retry mode (错题重练).
 *
 * Design rules:
 * - Never fabricate facts/options. Distractors only come from the user's own
 *   stored wrong items (other answers, own previous mistakes).
 * - The correct answer is present exactly once in choice options; options are
 *   de-duplicated case-insensitively and shuffled with the unbiased
 *   `shuffleArray` from `utils/dedupe`.
 * - When the stored data cannot support reliable options, fall back to an
 *   input check (spelling) or a reveal-then-self-mark question (meaning /
 *   pronunciation / grammar) instead of nonsense choices.
 * - Prompts/hints never include the correct answer before the user answers.
 */

export type RetryQuestionKind = 'choice' | 'input' | 'self-check';

export interface RetryQuestionBase {
  /** Stable React key. */
  id: string;
  /** The wrong-book entry this question was built from. */
  item: WrongWord;
  kind: RetryQuestionKind;
  /** Prompt shown before answering. */
  prompt: string;
  /** Optional extra hint lines (never contains the correct answer). */
  hint?: string;
  /** Optional explanation revealed after answering. */
  explanation?: string;
  /** Expected answer, only revealed after the user answers. */
  correctAnswer: string;
}

export interface RetryChoiceQuestion extends RetryQuestionBase {
  kind: 'choice';
  /** Unique options (2–4), containing `correctAnswer` exactly once. */
  options: string[];
}

export interface RetryInputQuestion extends RetryQuestionBase {
  kind: 'input';
  /** Placeholder for the text input. */
  placeholder: string;
}

export interface RetrySelfCheckQuestion extends RetryQuestionBase {
  kind: 'self-check';
}

export type RetryQuestion = RetryChoiceQuestion | RetryInputQuestion | RetrySelfCheckQuestion;

/** Normalise an answer for comparison (trim, collapse spaces, case-insensitive). */
export function normalizeRetryAnswer(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

function cleanText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasCjk(value: string): boolean {
  return /[\u3400-\u9fff]/.test(value);
}

const SPELLING_LIKE_RE = /^[A-Za-z][A-Za-z'’-]*$/;

/** True for a single Latin word such as "necessary" or "ice-cream". */
function isSpellingLike(value: string): boolean {
  return SPELLING_LIKE_RE.test(value.trim());
}

interface QuestionSeed {
  id: string;
  item: WrongWord;
  correctAnswer: string;
  explanation?: string;
}

function makeSeed(item: WrongWord): QuestionSeed {
  const explanation = cleanText(item.explanation);
  return {
    id: `retry-${item.id}`,
    item,
    correctAnswer: cleanText(item.correctAnswer),
    explanation: explanation || undefined,
  };
}

/**
 * Create a case-insensitive de-duplicating collector. The correct answer is
 * pre-registered so it can never be added as a distractor a second time.
 */
function createCandidateCollector(correctAnswer: string) {
  const seen = new Set<string>();
  if (correctAnswer) seen.add(normalizeRetryAnswer(correctAnswer));
  const values: string[] = [];
  return {
    push(raw: string): boolean {
      const value = cleanText(raw);
      if (!value) return false;
      const key = normalizeRetryAnswer(value);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      values.push(value);
      return true;
    },
    values,
  };
}

/** Replace the answer word in an example sentence with a blank. */
function blankOutWord(sentence: string, answer: string): string {
  if (!sentence || !answer) return '';
  const escaped = escapeRegExp(answer);
  const pattern = isSpellingLike(answer)
    ? new RegExp(`\\b${escaped}\\b`, 'gi')
    : new RegExp(escaped, 'gi');
  const result = sentence.replace(pattern, '____');
  return result === sentence ? '' : result;
}

/** Structural hint derived from the answer itself (first letter + length). */
function spellingPattern(answer: string): string {
  const chars = Array.from(answer);
  if (chars.length === 0) return '';
  if (isSpellingLike(answer)) {
    return `以 ${chars[0]} 开头，共 ${chars.length} 个字母`;
  }
  return `共 ${chars.length} 个字符`;
}

/** Allowed when the hint is shown to a user who still has to produce the answer. */
function buildPromptAndHint(prompt: string, parts: string[]): { prompt: string; hint?: string } {
  const filtered = parts.map((part) => part.trim()).filter(Boolean);
  return {
    prompt,
    hint: filtered.length > 0 ? filtered.join('\n') : undefined,
  };
}

// ---------------------------------------------------------------------------
// Meaning (词义)
// ---------------------------------------------------------------------------

function buildMeaningQuestion(
  seed: QuestionSeed,
  item: WrongWord,
  pool: readonly WrongWord[],
): RetryQuestion {
  const { correctAnswer: answer, explanation } = seed;
  const word = cleanText(item.word);
  const example = cleanText(item.exampleSentence);
  const prompt = word || '请选择正确答案';
  const hintParts: string[] = [];
  // An example sentence is useful context only when it does not contain the answer text.
  if (example && !normalizeRetryAnswer(example).includes(normalizeRetryAnswer(answer))) {
    hintParts.push(example);
  }
  const { prompt: finalPrompt, hint } = buildPromptAndHint(prompt, hintParts);

  if (!answer) {
    return {
      id: seed.id,
      item,
      kind: 'self-check',
      prompt: finalPrompt,
      hint,
      explanation,
      correctAnswer: answer,
    };
  }

  // Other wrong items' correct answers make good distractors, but only when they
  // are of the same script (Chinese meaning vs. Latin meaning) so options stay plausible.
  const answerIsCjk = hasCjk(answer);
  const others = shuffleArray(pool.filter((entry) => entry.id !== item.id));
  const collector = createCandidateCollector(answer);
  for (const other of others) {
    if (collector.values.length >= 3) break;
    const candidate = cleanText(other.correctAnswer);
    if (!candidate || hasCjk(candidate) !== answerIsCjk) continue;
    collector.push(candidate);
  }
  // Fill any remaining slots with the user's own previous wrong answer (real data, same script).
  if (collector.values.length < 3) {
    const wrong = cleanText(item.wrongAnswer);
    if (wrong && hasCjk(wrong) === answerIsCjk) {
      collector.push(wrong);
    }
  }
  const distractors = collector.values.slice(0, 3);
  if (distractors.length === 0) {
    // No reliable distractor: reveal-then-self-check instead of fabricating options.
    return {
      id: seed.id,
      item,
      kind: 'self-check',
      prompt: finalPrompt,
      hint,
      explanation,
      correctAnswer: answer,
    };
  }
  return {
    id: seed.id,
    item,
    kind: 'choice',
    prompt: finalPrompt,
    hint,
    explanation,
    correctAnswer: answer,
    options: shuffleArray([answer, ...distractors]),
  };
}

// ---------------------------------------------------------------------------
// Spelling (拼写)
// ---------------------------------------------------------------------------

function buildSpellingQuestion(
  seed: QuestionSeed,
  item: WrongWord,
  pool: readonly WrongWord[],
): RetryQuestion {
  const { correctAnswer: answer, explanation } = seed;
  const definition = cleanText(item.definition);
  const example = cleanText(item.exampleSentence);
  const wrong = cleanText(item.wrongAnswer);
  const hasDefinition = Boolean(definition) && normalizeRetryAnswer(definition) !== normalizeRetryAnswer(answer);
  const blankedExample = blankOutWord(example, answer);

  const hintParts: string[] = [];
  if (blankedExample) hintParts.push(`例句：${blankedExample}`);
  if (!hasDefinition && !blankedExample) {
    const pattern = spellingPattern(answer);
    if (pattern) hintParts.push(`提示：${pattern}`);
  }
  const wrongIsDifferent = Boolean(wrong) && normalizeRetryAnswer(wrong) !== normalizeRetryAnswer(answer);
  if (wrongIsDifferent) hintParts.push(`你上次写成了：${wrong}`);
  const hint = hintParts.length > 0 ? hintParts.join('\n') : undefined;

  const choicePrompt = hasDefinition
    ? `请选出「${definition}」的正确拼写`
    : '请选出拼写正确的单词';
  const inputPrompt = hasDefinition
    ? `请根据释义「${definition}」写出正确的单词`
    : '请根据提示写出正确的单词';

  // Build spelling distractors: the user's own misspelling first, then other stored words.
  const collector = createCandidateCollector(answer);
  if (wrongIsDifferent && isSpellingLike(wrong)) {
    collector.push(wrong);
  }
  const others = shuffleArray(pool.filter((entry) => entry.id !== item.id));
  for (const other of others) {
    if (collector.values.length >= 3) break;
    const otherAnswer = cleanText(other.correctAnswer);
    const candidate = isSpellingLike(otherAnswer) ? otherAnswer : cleanText(other.word);
    if (isSpellingLike(candidate)) {
      collector.push(candidate);
    }
  }
  const distractors = collector.values.slice(0, 3);

  if (answer && isSpellingLike(answer) && distractors.length > 0) {
    return {
      id: seed.id,
      item,
      kind: 'choice',
      prompt: choicePrompt,
      hint,
      explanation,
      correctAnswer: answer,
      options: shuffleArray([answer, ...distractors]),
    };
  }

  // No reliable options: typed answer with case-insensitive exact check.
  return {
    id: seed.id,
    item,
    kind: 'input',
    prompt: answer ? inputPrompt : '请写出正确答案',
    hint,
    explanation,
    correctAnswer: answer,
    placeholder: '输入单词，不区分大小写',
  };
}

// ---------------------------------------------------------------------------
// Pronunciation (发音)
// ---------------------------------------------------------------------------

function buildPronunciationQuestion(seed: QuestionSeed, item: WrongWord): RetryQuestion {
  const { correctAnswer: answer, explanation } = seed;
  const word = cleanText(item.word);
  const definition = cleanText(item.definition);
  const example = cleanText(item.exampleSentence);
  const wrong = cleanText(item.wrongAnswer);
  const hintParts: string[] = [];
  if (definition && normalizeRetryAnswer(definition) !== normalizeRetryAnswer(answer)) {
    hintParts.push(definition);
  }
  if (example && !normalizeRetryAnswer(example).includes(normalizeRetryAnswer(answer))) {
    hintParts.push(example);
  }
  if (wrong && normalizeRetryAnswer(wrong) !== normalizeRetryAnswer(answer)) {
    hintParts.push(`你上次的答案：${wrong}`);
  }
  const { prompt, hint } = buildPromptAndHint(
    word ? `请朗读或回想「${word}」的正确读音` : '请朗读或回想正确读音',
    hintParts,
  );

  // Without audio/IPA grading data, an honest reveal-then-self-mark check is used.
  return {
    id: seed.id,
    item,
    kind: 'self-check',
    prompt,
    hint,
    explanation,
    correctAnswer: answer,
  };
}

// ---------------------------------------------------------------------------
// Grammar (语法)
// ---------------------------------------------------------------------------

/**
 * True when `word` carries the original question/prompt (e.g. a gapped sentence)
 * instead of duplicating or truncating the answer.
 */
function wordLooksLikePrompt(word: string, answer: string): boolean {
  if (!word || !answer) return false;
  const normWord = normalizeRetryAnswer(word);
  const normAnswer = normalizeRetryAnswer(answer);
  if (!normWord || normWord === normAnswer) return false;
  // GrammarPage stores `word = answer.slice(0, 80)` — that is not a separate prompt.
  if (normAnswer.startsWith(normWord)) return false;
  return true;
}

function buildGrammarQuestion(seed: QuestionSeed, item: WrongWord): RetryQuestion {
  const { correctAnswer: answer, explanation } = seed;
  const word = cleanText(item.word);
  const wrong = cleanText(item.wrongAnswer);
  const hasPrompt = wordLooksLikePrompt(word, answer);
  const wrongIsDifferent = Boolean(wrong) && normalizeRetryAnswer(wrong) !== normalizeRetryAnswer(answer);

  // Reliable binary check only when the original prompt is stored AND the user's
  // previous wrong answer gives a real second option. Other grammar entries'
  // correct answers are themselves valid grammar, so they are never used as
  // distractors here.
  if (hasPrompt && answer && wrongIsDifferent) {
    const collector = createCandidateCollector(answer);
    collector.push(wrong);
    if (collector.values.length > 0) {
      return {
        id: seed.id,
        item,
        kind: 'choice',
        prompt: word,
        explanation,
        correctAnswer: answer,
        options: shuffleArray([answer, ...collector.values]),
      };
    }
  }

  const hintParts: string[] = [];
  if (hasPrompt) hintParts.push('请选出或写出最恰当的答案');
  if (wrongIsDifferent) hintParts.push(`你上次的答案：${wrong}`);
  const { prompt, hint } = buildPromptAndHint(
    hasPrompt ? word : '请回忆并写出这道语法题的正确答案',
    hintParts,
  );

  return {
    id: seed.id,
    item,
    kind: 'self-check',
    prompt,
    hint,
    explanation,
    correctAnswer: answer,
  };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Build one question per wrong-book item (in the given order).
 * `pool` supplies distractor candidates and defaults to `items`; pass the full
 * unmastered pool when building a "retry missed" round from a subset.
 */
export function buildRetryQuestions(
  items: readonly WrongWord[],
  pool: readonly WrongWord[] = items,
): RetryQuestion[] {
  const distractorPool = pool.length > 0 ? pool : items;
  return items.map((item) => {
    const seed = makeSeed(item);
    switch (item.wrongType) {
      case 'meaning':
        return buildMeaningQuestion(seed, item, distractorPool);
      case 'spelling':
        return buildSpellingQuestion(seed, item, distractorPool);
      case 'pronunciation':
        return buildPronunciationQuestion(seed, item);
      case 'grammar':
      default:
        return buildGrammarQuestion(seed, item);
    }
  });
}
