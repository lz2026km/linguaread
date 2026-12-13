/**
 * Adaptive quiz integration facade (v7.1.26)
 * ==========================================
 * `src/services/ai/adaptiveQuizBridge.ts` was fully implemented but never
 * imported, so adaptive selection never ran. This module is the single, stable
 * entry point for the quiz UI (QuizPage is owned by another workstream).
 *
 * QuizPage should import from **here**:
 *
 * ```ts
 * import {
 *   pickAdaptiveQuizQuestion,
 *   submitAdaptiveQuizAnswer,
 *   getAdaptiveQuizSummary,
 * } from '../services/adaptiveQuizIntegration';
 *
 * // When choosing the next question:
 * const candidate = pickAdaptiveQuizQuestion();
 * const difficulty = candidate ? toQuizDifficulty(candidate.difficulty) : 'medium';
 *
 * // After the learner answers:
 * submitAdaptiveQuizAnswer(candidate?.skillId, isCorrect, elapsedMs);
 * ```
 *
 * Nothing is auto-wired into QuizPage from this file (to avoid touching code
 * owned by another agent); the helpers simply make the bridge reachable.
 */
import {
  getAdaptiveSkills,
  pickAdaptiveQuestion,
  recordQuizAnswer,
  getQuizMasteryReport,
  getQuizAdaptiveState,
  getQuizBankSize,
  setQuizBankSize,
} from './ai/adaptiveQuizBridge';

export interface AdaptiveQuizCandidate {
  skillId: string;
  /** 1 (easiest) … 10 (hardest). */
  difficulty: number;
  questionType: string;
  expectedTime: number;
  priority: number;
}

/** Pick the next skill/ difficulty target, or `null` when no skill applies. */
export function pickAdaptiveQuizQuestion(
  excludedSkillIds: string[] = []
): AdaptiveQuizCandidate | null {
  return pickAdaptiveQuestion(excludedSkillIds);
}

/** Map the engine's 1-10 difficulty onto the quiz UI's difficulty buckets. */
export function toQuizDifficulty(difficulty: number): 'easy' | 'medium' | 'hard' {
  if (difficulty <= 3) return 'easy';
  if (difficulty >= 7) return 'hard';
  return 'medium';
}

/** Record an answer so mastery / learning velocity stay up to date. */
export function submitAdaptiveQuizAnswer(
  skillId: string | undefined,
  correct: boolean,
  responseTimeMs: number
) {
  if (!skillId) return null;
  return recordQuizAnswer(skillId, correct, Math.max(0, Math.round(responseTimeMs)));
}

/** One-call summary for quiz headers / progress panels. */
export function getAdaptiveQuizSummary() {
  const state = getQuizAdaptiveState();
  const mastery = getQuizMasteryReport();
  return {
    bankSize: getQuizBankSize(),
    state,
    mastery,
    skills: getAdaptiveSkills(),
  };
}

export {
  getAdaptiveSkills,
  getQuizBankSize,
  setQuizBankSize,
  getQuizAdaptiveState,
  getQuizMasteryReport,
};
