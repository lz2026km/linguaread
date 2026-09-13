export {
  clozeTests500,
  _allCloze as _cloze500All,
  getAllClozeTests500,
  getClozeTestsByLevel,
  getClozeTestsByCategory,
  getClozeTestById,
  getClozeTestsStats,
  CLOZE_500_VERSION,
  type ClozeTest500,
} from './cloze-500';

export {
  translationQuestions500,
  _allTranslation as _translation500All,
  getAllTranslationQuestions500,
  getTranslationByLevel,
  getTranslationByCategory,
  getTranslationById,
  getTranslationStats,
  TRANSLATION_500_VERSION,
  type TranslationQuestion500,
} from './translation-500';

export {
  writingPrompts500,
  _allWriting as _writing500All,
  getAllWritingPrompts500,
  getWritingByLevel,
  getWritingByType,
  getWritingById,
  getWritingStats,
  WRITING_PROMPTS_500_VERSION,
  type WritingPrompt500,
} from './writing-prompts-500';

import { getAllClozeTests500 } from './cloze-500';
import { getAllTranslationQuestions500 } from './translation-500';
import { getAllWritingPrompts500 } from './writing-prompts-500';
import { getAllToeflV7Exams } from './toefl-v7';
import { getAllIeltsV7Exams } from './ielts-v7';
import { getAllGreV7Exams } from './gre-v7';
import { getAllCet6V7Exams } from './cet6-v7';
import { getAllPteV7Exams } from './pte-v7';
import { getAllMidSchoolV7Exams } from './mid-school-v7';

export function getAllExamContentStats() {
  return {
    cloze: getAllClozeTests500().length,
    translation: getAllTranslationQuestions500().length,
    writing: getAllWritingPrompts500().length,
    total: getAllClozeTests500().length + getAllTranslationQuestions500().length + getAllWritingPrompts500().length,
  };
}

export function getExamContentByLevel(level: 'elementary' | 'junior' | 'senior' | 'university') {
  return {
    cloze: getAllClozeTests500().filter(c => c.level === level),
    translation: getAllTranslationQuestions500().filter(t => t.level === level),
    writing: getAllWritingPrompts500().filter(w => w.level === level),
  };
}

export const EXAM_CONTENT_500_VERSION = '1.0.0';

export {
  toeflV7Exams,
  getAllToeflV7Exams,
  getToeflV7ExamById,
  getToeflV7Stats,
  TOEFL_V7_VERSION,
} from './toefl-v7';

export {
  ieltsV7Exams,
  getAllIeltsV7Exams,
  getIeltsV7ExamById,
  getIeltsV7Stats,
  IELTS_V7_VERSION,
} from './ielts-v7';

export {
  greV7Exams,
  getAllGreV7Exams,
  getGreV7ExamById,
  getGreV7Stats,
  GRE_V7_VERSION,
} from './gre-v7';

export {
  cet6V7Exams,
  getAllCet6V7Exams,
  getCet6V7ExamById,
  getCet6V7Stats,
  CET6_V7_VERSION,
} from './cet6-v7';

export {
  pteV7Exams,
  getAllPteV7Exams,
  getPteV7ExamById,
  getPteV7Stats,
  PTE_V7_VERSION,
} from './pte-v7';

export {
  midSchoolV7Exams,
  getAllMidSchoolV7Exams,
  getMidSchoolV7ExamById,
  getMidSchoolV7Stats,
  MID_SCHOOL_V7_VERSION,
} from './mid-school-v7';

export function getAllV7ExamStats() {
  return {
    toefl: getAllToeflV7Exams().length,
    ielts: getAllIeltsV7Exams().length,
    gre: getAllGreV7Exams().length,
    cet6: getAllCet6V7Exams().length,
    pte: getAllPteV7Exams().length,
    midSchool: getAllMidSchoolV7Exams().length,
    total: getAllToeflV7Exams().length + getAllIeltsV7Exams().length + getAllGreV7Exams().length + getAllCet6V7Exams().length + getAllPteV7Exams().length + getAllMidSchoolV7Exams().length,
  };
}

export const V7_EXAMS_VERSION = '7.1.13-3';