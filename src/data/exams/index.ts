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
  c2AdvancedWritingTasks,
  getAllC2AdvancedWritingTasks,
  C2_ADVANCED_WRITING_VERSION,
  type C2WritingTask,
} from './c2-advanced-writing';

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
import { megaOrphanExamPapers, MEGA_ORPHAN_EXAMS_VERSION } from './mega-orphans';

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

import { toeflV7Exams } from './toefl-v7';
import { ieltsV7Exams } from './ielts-v7';
import { greV7Exams } from './gre-v7';
import { cet6V7Exams } from './cet6-v7';
import { pteV7Exams } from './pte-v7';
import { midSchoolV7Exams } from './mid-school-v7';
import { cet4Papers } from './cet4';
import { cet6Papers } from './cet6';
import { elementaryFullExams } from './elementary-full';
import { elementarySet2Exams } from './elementary-set-2';
import { greFullExams } from './gre-full';
import { ieltsAdvancedExams } from './ielts-advanced';
import { ieltsFullExams } from './ielts-full';
import { juniorFullExams } from './junior-full';
import { juniorSet2Exams } from './junior-set-2';
import { juniorSet3Exams } from './junior-set-3';
import { satFullExams } from './sat-full';
import { seniorFullExams } from './senior-full';
import { seniorSet2Exams } from './senior-set-2';
import { seniorSet3Exams } from './senior-set-3';
import { toeflAdvancedExams } from './toefl-advanced';
import { toeflFullExams } from './toefl-full';
import { universityFullExams } from './university-full';
import { universitySet2Exams } from './university-set-2';
import { universitySet3Exams } from './university-set-3';

import { normalizeDifficultyLabel, rebalanceAnswerIndices } from '../parameterBalance';

interface AggregateQuestion {
  options: string[];
  optionsZh?: string[];
  correctAnswer: number;
  explanation?: string;
  difficulty?: string;
  [key: string]: unknown;
}
interface AggregatePaper {
  id: string;
  questions: AggregateQuestion[];
  [key: string]: unknown;
}

const assembledExamBanks = [
  ...toeflV7Exams,
  ...ieltsV7Exams,
  ...greV7Exams,
  ...cet6V7Exams,
  ...pteV7Exams,
  ...midSchoolV7Exams,
  ...cet4Papers,
  ...cet6Papers,
  ...elementaryFullExams,
  ...elementarySet2Exams,
  ...greFullExams,
  ...ieltsAdvancedExams,
  ...ieltsFullExams,
  ...juniorFullExams,
  ...juniorSet2Exams,
  ...juniorSet3Exams,
  ...satFullExams,
  ...seniorFullExams,
  ...seniorSet2Exams,
  ...seniorSet3Exams,
  ...toeflAdvancedExams,
  ...toeflFullExams,
  ...universityFullExams,
  ...universitySet2Exams,
  ...universitySet3Exams,
  ...megaOrphanExamPapers,
] as unknown as AggregatePaper[];

// exams.ts dedupes papers with a key derived from option order. Keep an
// untouched copy for that pipeline so parameter tuning cannot change counts;
// the exported bank below is the balanced one.
export const rawExamBanksForUi: AggregatePaper[] = assembledExamBanks.map((paper) => ({
  ...paper,
  questions: paper.questions.map((question) => ({ ...question })),
}));

// Parameter tuning: several v7 generators always used the same answer slot.
// Swap option text + Chinese gloss together so explanations stay truthful.
const balancedAggregateQuestions = rebalanceAnswerIndices(
  assembledExamBanks.flatMap((paper) => paper.questions),
);
let aggregateQuestionCursor = 0;
for (const paper of assembledExamBanks) {
  paper.questions = paper.questions.map(() => {
    const balanced = balancedAggregateQuestions[aggregateQuestionCursor++];
    const difficulty = normalizeDifficultyLabel(balanced.difficulty);
    return difficulty === balanced.difficulty ? balanced : { ...balanced, difficulty };
  });
}
// Keep the original array and paper identities: enhanceExamPapers mutates bundle
// shells downstream, and replacing papers here would change the UI counts.
export const examBanksAggregate = assembledExamBanks;

export const EXAM_BANKS_AGGREGATE_VERSION = '1.0.0';

// Content workstream A: curated exam-family papers. They are pushed into the
// UI-facing `exams` array in ../exams.ts (not into examBanksAggregate above).
export { megaExamPapers3 } from './mega-exams-3';
export { megaExamPapers4 } from './mega-exams-4';
export { megaExamPapers5, MEGA_EXAMS_5_VERSION } from './mega-exams-5';
export { megaUniqueExamPapers3 } from './mega-unique-3';
// Content workstream C: 11 previously unwired datasets (954 items) mapped into ExamPaper shape.
export { megaOrphanExamPapers, MEGA_ORPHAN_EXAMS_VERSION };

// Included here so index-level consumers see the orphan banks too.
// exams.ts pushes examBanksAggregate into the UI-facing exams array; no duplicate push is added there.
