/**
 * Parameter-level curation helpers shared by the content aggregates.
 *
 * The banks are authored with valid bilingual content, but several generators
 * placed the correct option in the same slot over and over. These helpers
 * rebalance the *parameters* (answer slot, difficulty casing) without touching
 * the authored strings: swapping an option together with its Chinese gloss
 * keeps every explanation that quotes the answer text true, and keeps the
 * question ids, counts and exports unchanged.
 */

export interface NumericChoiceQuestion {
  options: string[];
  optionsZh?: string[];
  correctAnswer: number;
}

const FOUR = 4;
const LETTER_REFERENCE = /(?:option|answer)\s+[a-d]\b|(?:first|second|third|fourth)\s+option\b|选项\s*[a-d]\b/i;

/** Explanations that name a letter would become false after a swap. */
export function citesOptionLetter(explanation: unknown): boolean {
  return LETTER_REFERENCE.test(String(explanation || ''));
}

function isEligible<T extends NumericChoiceQuestion>(question: T): boolean {
  return (
    Array.isArray(question.options) &&
    question.options.length === FOUR &&
    (!question.optionsZh || question.optionsZh.length === FOUR) &&
    Number.isInteger(question.correctAnswer) &&
    question.correctAnswer >= 0 &&
    question.correctAnswer < FOUR &&
    new Set(question.options).size === FOUR
  );
}

/**
 * Move surplus answer slots to under-used slots, swapping option text and its
 * Chinese gloss in lockstep. Deterministic: donors and recipients are visited
 * in their original order, so repeated runs produce identical data.
 */
export function rebalanceAnswerIndices<T extends NumericChoiceQuestion>(
  items: readonly T[],
  isAllowed: (question: T) => boolean = () => true,
): T[] {
  const result: T[] = [...items];
  const eligible: number[] = [];
  const counts = [0, 0, 0, 0];
  for (let i = 0; i < result.length; i++) {
    if (isEligible(result[i]) && isAllowed(result[i])) {
      eligible.push(i);
      counts[result[i].correctAnswer]++;
    }
  }
  const total = eligible.length;
  if (total < FOUR) return result;

  const target = [0, 1, 2, 3].map((slot) =>
    Math.floor(total / FOUR) + (slot < total % FOUR ? 1 : 0));
  const surplus = counts.map((n, slot) => n - target[slot]);
  const need = counts.map((n, slot) => target[slot] - n);
  let cursor = 0;

  for (let from = 0; from < FOUR; from++) {
    if (surplus[from] <= 0) continue;
    for (const index of eligible) {
      if (surplus[from] === 0) break;
      const question = result[index];
      if (question.correctAnswer !== from) continue;

      let to = -1;
      for (let step = 0; step < FOUR; step++) {
        const slot = (cursor + step) % FOUR;
        if (need[slot] > 0) { to = slot; break; }
      }
      if (to < 0 || to === from) continue;

      const options = [...question.options];
      const glosses = question.optionsZh ? [...question.optionsZh] : undefined;
      const oldText = options[from];
      options[from] = options[to];
      options[to] = oldText;
      if (glosses) {
        const oldGloss = glosses[from];
        glosses[from] = glosses[to];
        glosses[to] = oldGloss;
      }
      result[index] = {
        ...question,
        options,
        ...(glosses ? { optionsZh: glosses } : {}),
        correctAnswer: to,
      } as T;
      need[to]--;
      surplus[from]--;
      cursor = (to + 1) % FOUR;
    }
  }
  return result;
}

/** The exam banks use Easy/Medium/Hard in their type definition. */
export function normalizeDifficultyLabel(label: unknown): string | undefined {
  if (typeof label !== 'string') return undefined;
  const value = label.trim();
  const canonical = ['easy', 'medium', 'hard'].find((x) => x === value.toLowerCase());
  return canonical ? canonical[0].toUpperCase() + canonical.slice(1) : value;
}
