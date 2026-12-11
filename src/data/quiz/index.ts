export { advancedVocabQuiz } from './advanced-vocabulary';
export { businessTermQuiz } from './business-terms';
export { academicTermQuiz } from './academic-terms';

import { advancedVocabQuiz } from './advanced-vocabulary';
import { businessTermQuiz } from './business-terms';
import { academicTermQuiz } from './academic-terms';
import { QuizQuestion } from '../../types';
import { shuffleArray } from '../../utils/dedupe';

// These three legacy banks store the Chinese meaning in `correctAnswer` while
// shipping English words as `options`. The quiz UI compares the selected option
// string with `correctAnswer`, so none of these items could ever be answered
// correctly. Repair them at aggregation time into proper word→meaning MCQs:
// keep the authored Chinese answer and use other entries' Chinese meanings as
// distractors, rotating the correct slot across A–D so the key stays balanced.
const legacyMeaningBank: QuizQuestion[] = [
  ...advancedVocabQuiz,
  ...businessTermQuiz,
  ...academicTermQuiz,
];
const meaningPool = legacyMeaningBank
  .map(q => String(q.correctAnswer || '').trim())
  .filter(Boolean);

function makeAnswerable(q: QuizQuestion, index: number): QuizQuestion {
  const answer = String(q.correctAnswer || '').trim();
  if ((q.options || []).map(String).includes(answer)) return q;
  const distractors: string[] = [];
  const used = new Set<string>([answer]);
  for (let step = 1; distractors.length < 3 && step <= meaningPool.length; step++) {
    const candidate = meaningPool[(index + step * 7) % meaningPool.length];
    if (candidate && !used.has(candidate)) {
      used.add(candidate);
      distractors.push(candidate);
    }
  }
  if (distractors.length < 3) return q;
  const options = [...distractors];
  options.splice(index % 4, 0, answer);
  return { ...q, options };
}

const answerableLegacyBank = legacyMeaningBank.map(makeAnswerable);

export function getAllQuizQuestions(): QuizQuestion[] {
  return [...answerableLegacyBank];
}

export function getQuizByLevel(level: string): QuizQuestion[] {
  return getAllQuizQuestions().filter(q => q.level === level);
}

export function getQuizById(id: string): QuizQuestion | undefined {
  return getAllQuizQuestions().find(q => q.id === id);
}

export function getRandomQuizQuestions(count: number, level?: string): QuizQuestion[] {
  const questions = level ? getQuizByLevel(level) : getAllQuizQuestions();
  const shuffled = shuffleArray(questions);
  return shuffled.slice(0, count);
}

export function getQuizStats() {
  const all = getAllQuizQuestions();
  return {
    total: all.length,
    byLevel: {
      elementary: all.filter(q => q.level === 'elementary').length,
      junior: all.filter(q => q.level === 'junior').length,
      senior: all.filter(q => q.level === 'senior').length,
      university: all.filter(q => q.level === 'university').length,
    },
  };
}
