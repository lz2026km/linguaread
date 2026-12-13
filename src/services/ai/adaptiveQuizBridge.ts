/**
 * QuizPage（其他 agent 拥有）可直接调用的自适应选题桥接层。
 *
 * 用法：
 *   import { getAdaptiveSkills, pickAdaptiveQuestion, recordQuizAnswer } from '../services/ai/adaptiveQuizBridge';
 *   const next = pickAdaptiveQuestion();           // 返回 { skillId, difficulty, ... }
 *   recordQuizAnswer(next.skillId, isCorrect, elapsedMs);
 */
import {
  getAdaptiveState,
  getMasteryReport,
  recordAttempt,
  selectNextQuestion,
  type Skill,
  type QuestionCandidate,
  type AdaptiveState,
} from './adaptiveEngine';


const SKILL_IDS = ['grammar-tenses', 'grammar-conditionals', 'vocab-academic', 'reading-inference', 'listening-basic', 'writing-structure'];

export function getAdaptiveSkills(): Skill[] {
  return SKILL_IDS.map((id, index) => ({
    id,
    name: id.replace(/-/g, ' '),
    nameZh: ['时态', '虚拟语气', '学术词汇', '阅读推断', '基础听力', '写作结构'][index] || id,
    category: ['grammar', 'grammar', 'vocabulary', 'reading', 'listening', 'writing'][index] || 'grammar',
    difficulty: 2 + index,
    prerequisites: index > 1 ? [SKILL_IDS[index - 1]] : [],
  }));
}

/** 按掌握度挑下一题；QuizPage 可把 difficulty 映射到题库难度。 */
export function pickAdaptiveQuestion(excludedSkillIds: string[] = []): QuestionCandidate | null {
  return selectNextQuestion(getAdaptiveSkills(), excludedSkillIds);
}

/** 将 Quiz 答题结果写入自适应引擎。 */
export function recordQuizAnswer(skillId: string, correct: boolean, responseTimeMs: number): AdaptiveState {
  return recordAttempt(skillId, correct, responseTimeMs, 5);
}

export function getQuizMasteryReport() {
  return getMasteryReport();
}

export function getQuizAdaptiveState(): AdaptiveState {
  return getAdaptiveState();
}

// The quiz bank is ~1.9 MB and is lazy-loaded by QuizPage. Importing it here
// would pull it into QuizPage's initial chunk, so the page registers the size
// after its dynamic import resolves instead.
let quizBankSize = 0;

/** QuizPage calls this once its lazy quiz corpus has loaded. */
export function setQuizBankSize(size: number): void {
  quizBankSize = Number.isFinite(size) ? Math.max(0, Math.floor(size)) : 0;
}

/** 题库总数，供 QuizPage 显示「自适应题目来自 N 道题库」。 */
export function getQuizBankSize(): number {
  return quizBankSize;
}
