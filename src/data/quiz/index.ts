export { advancedVocabQuiz } from './advanced-vocabulary';
export { businessTermQuiz } from './business-terms';
export { academicTermQuiz } from './academic-terms';

import { advancedVocabQuiz } from './advanced-vocabulary';
import { businessTermQuiz } from './business-terms';
import { academicTermQuiz } from './academic-terms';
import { QuizQuestion } from '../../types';
import { shuffleArray } from '../../utils/dedupe';

export function getAllQuizQuestions(): QuizQuestion[] {
  return [...advancedVocabQuiz, ...businessTermQuiz, ...academicTermQuiz];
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
