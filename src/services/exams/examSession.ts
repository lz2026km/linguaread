// Exam-mode session engine: timed attempts, answer persistence, resuming and
// band estimation. Attempts are stored in localStorage so a refresh (or a
// navigation away from the page) never loses an in-progress paper.
import type { ExamPaper } from '../../data/exams';

const ATTEMPTS_KEY = 'linguaread_exam_attempts_v1';
const MAX_STORED_ATTEMPTS = 60;

export type ExamFamily = 'ielts' | 'toefl' | 'cet' | 'gaokao' | 'zhongkao' | 'general';

export interface ExamSectionScore {
  section: string;
  sectionZh: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface ExamAttempt {
  id: string;
  paperId: string;
  paperTitle: string;
  paperTitleZh: string;
  paperLevel: string;
  family: ExamFamily;
  startedAt: string;
  updatedAt: string;
  finishedAt?: string;
  durationMinutes: number;
  remainingSeconds: number;
  answers: Record<string, number | null>;
  markedForReview: string[];
  currentIndex: number;
  submitted: boolean;
  correctCount?: number;
  totalQuestions: number;
  percentage?: number;
  bandScore?: number;
  bandMax?: number;
  bandLabel?: string;
  sectionScores?: ExamSectionScore[];
}

export interface BandEstimate {
  score: number;
  maxScore: number;
  label: string;
}

export const EXAM_FAMILY_LABELS: Record<ExamFamily, { name: string; nameZh: string }> = {
  ielts: { name: 'IELTS', nameZh: '雅思' },
  toefl: { name: 'TOEFL', nameZh: '托福' },
  cet: { name: 'CET', nameZh: '四六级' },
  gaokao: { name: 'Gaokao', nameZh: '高考' },
  zhongkao: { name: 'Zhongkao', nameZh: '中考' },
  general: { name: 'Practice', nameZh: '综合练习' },
};

const SECTION_NAMES: Record<string, string> = {
  vocabulary: '词汇',
  grammar: '语法',
  reading: '阅读',
  listening: '听力',
  writing: '写作',
  translation: '翻译',
  cloze: '完形填空',
  speaking: '口语',
  math: '数学',
  logic: '逻辑',
  general: '综合',
};

const SECTION_NAMES_EN: Record<string, string> = {
  vocabulary: 'Vocabulary',
  grammar: 'Grammar',
  reading: 'Reading',
  listening: 'Listening',
  writing: 'Writing',
  translation: 'Translation',
  cloze: 'Cloze',
  speaking: 'Speaking',
  math: 'Math',
  logic: 'Logic',
  general: 'General',
};

function safeRead(): ExamAttempt[] {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is ExamAttempt => !!item && typeof item.id === 'string');
  } catch (error) {
    console.error('Error loading exam attempts:', error);
    return [];
  }
}

function safeWrite(attempts: ExamAttempt[]): void {
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts.slice(0, MAX_STORED_ATTEMPTS)));
  } catch (error) {
    console.error('Error saving exam attempts:', error);
  }
}

export function detectExamFamily(paper: Pick<ExamPaper, 'id' | 'title' | 'titleZh' | 'level'>): ExamFamily {
  const haystack = `${paper.id} ${paper.title}`.toLowerCase();
  const hasToken = (token: string) =>
    new RegExp(`(^|[^a-z])${token}([^a-z]|$)`).test(haystack);
  const zh = paper.titleZh;
  if (hasToken('ielts') || zh.includes('雅思')) return 'ielts';
  if (hasToken('toefl') || zh.includes('托福')) return 'toefl';
  if (hasToken('cet') || zh.includes('四级') || zh.includes('六级')) return 'cet';
  if (hasToken('gaokao') || zh.includes('高考')) return 'gaokao';
  if (haystack.includes('mid-school') || haystack.includes('mid school') || hasToken('zhongkao') || zh.includes('中考')) return 'zhongkao';
  if (paper.level === 'junior') return 'zhongkao';
  if (paper.level === 'senior') return 'gaokao';
  if (paper.level === 'university') return 'cet';
  return 'general';
}

function ieltsBand(percentage: number): number {
  if (percentage >= 90) return 9;
  if (percentage >= 85) return 8.5;
  if (percentage >= 80) return 8;
  if (percentage >= 75) return 7.5;
  if (percentage >= 70) return 7;
  if (percentage >= 65) return 6.5;
  if (percentage >= 60) return 6;
  if (percentage >= 55) return 5.5;
  if (percentage >= 50) return 5;
  if (percentage >= 45) return 4.5;
  if (percentage >= 40) return 4;
  if (percentage >= 35) return 3.5;
  if (percentage >= 30) return 3;
  if (percentage >= 20) return 2.5;
  if (percentage >= 10) return 2;
  return 1;
}

export function estimateBand(family: ExamFamily, percentage: number): BandEstimate {
  const pct = Math.max(0, Math.min(100, percentage));
  switch (family) {
    case 'ielts': {
      const score = ieltsBand(pct);
      return { score, maxScore: 9, label: `雅思 Band ${score}` };
    }
    case 'toefl': {
      const score = Math.round((pct / 100) * 120);
      return { score, maxScore: 120, label: `TOEFL ${score} / 120` };
    }
    case 'cet': {
      const score = Math.round((pct / 100) * 710);
      return { score, maxScore: 710, label: `CET ${score} / 710` };
    }
    case 'gaokao': {
      const score = Math.round((pct / 100) * 150);
      return { score, maxScore: 150, label: `高考 ${score} / 150` };
    }
    case 'zhongkao': {
      const score = Math.round((pct / 100) * 150);
      return { score, maxScore: 150, label: `中考 ${score} / 150` };
    }
    default:
      return { score: Math.round(pct), maxScore: 100, label: `正确率 ${Math.round(pct)}%` };
  }
}

export function createAttempt(paper: ExamPaper): ExamAttempt {
  const now = new Date().toISOString();
  const durationMinutes = paper.duration && paper.duration > 0 ? paper.duration : 30;
  const id = `exam_${paper.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  return {
    id,
    paperId: paper.id,
    paperTitle: paper.title,
    paperTitleZh: paper.titleZh,
    paperLevel: paper.level,
    family: detectExamFamily(paper),
    startedAt: now,
    updatedAt: now,
    durationMinutes,
    remainingSeconds: durationMinutes * 60,
    answers: {},
    markedForReview: [],
    currentIndex: 0,
    submitted: false,
    totalQuestions: paper.questions.length,
  };
}

export function loadAttempts(): ExamAttempt[] {
  return safeRead().sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

export function getAttempt(attemptId: string): ExamAttempt | null {
  return loadAttempts().find((attempt) => attempt.id === attemptId) ?? null;
}

export function saveAttempt(attempt: ExamAttempt): void {
  const attempts = safeRead().filter((item) => item.id !== attempt.id);
  attempts.unshift(attempt);
  safeWrite(attempts);
}

export function updateAttempt(attemptId: string, patch: Partial<ExamAttempt>): ExamAttempt | null {
  const attempts = safeRead();
  const index = attempts.findIndex((item) => item.id === attemptId);
  if (index === -1) return null;
  const next: ExamAttempt = {
    ...attempts[index],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  attempts[index] = next;
  safeWrite(attempts);
  return next;
}

export function deleteAttempt(attemptId: string): void {
  safeWrite(safeRead().filter((item) => item.id !== attemptId));
}

export function clearAllAttempts(): void {
  try {
    localStorage.removeItem(ATTEMPTS_KEY);
  } catch (error) {
    console.error('Error clearing exam attempts:', error);
  }
}

export function getInProgressAttempts(): ExamAttempt[] {
  return loadAttempts().filter((attempt) => !attempt.submitted);
}

export function getInProgressAttemptForPaper(paperId: string): ExamAttempt | null {
  return getInProgressAttempts().find((attempt) => attempt.paperId === paperId) ?? null;
}

export function getPaperAttemptHistory(paperId: string): ExamAttempt[] {
  return loadAttempts().filter((attempt) => attempt.paperId === paperId && attempt.submitted);
}

function sectionKey(category: string | undefined): string {
  const key = (category || '').trim().toLowerCase();
  return key || 'general';
}

function questionSection(question: {
  category?: string;
  skill?: string;
  type?: string;
}): string {
  return sectionKey(question.category || question.skill || question.type);
}

function sectionName(key: string, zh: boolean): string {
  if (zh) return SECTION_NAMES[key] ?? key;
  return SECTION_NAMES_EN[key] ?? key;
}

export function scoreAttempt(paper: ExamPaper, attempt: ExamAttempt): ExamAttempt {
  const sectionMap = new Map<string, ExamSectionScore>();
  let correctCount = 0;

  paper.questions.forEach((question, index) => {
    const selected = attempt.answers[String(index)];
    const isCorrect = selected !== undefined && selected !== null && selected === question.correctAnswer;
    if (isCorrect) correctCount += 1;

    const key = questionSection(question);
    const existing = sectionMap.get(key) ?? {
      section: sectionName(key, false),
      sectionZh: sectionName(key, true),
      correct: 0,
      total: 0,
      percentage: 0,
    };
    existing.total += 1;
    if (isCorrect) existing.correct += 1;
    sectionMap.set(key, existing);
  });

  const totalQuestions = paper.questions.length;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const band = estimateBand(attempt.family, percentage);
  const sectionScores = Array.from(sectionMap.values())
    .map((section) => ({
      ...section,
      percentage: section.total > 0 ? Math.round((section.correct / section.total) * 100) : 0,
    }))
    .sort((a, b) => b.total - a.total);

  return {
    ...attempt,
    submitted: true,
    finishedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    correctCount,
    totalQuestions,
    percentage,
    bandScore: band.score,
    bandMax: band.maxScore,
    bandLabel: band.label,
    sectionScores,
    remainingSeconds: Math.max(0, attempt.remainingSeconds),
  };
}

export interface ExamHistoryStats {
  attempts: number;
  inProgress: number;
  bestPercentage: number;
  averagePercentage: number;
  byFamily: Record<ExamFamily, number>;
}

export function getExamHistoryStats(): ExamHistoryStats {
  const attempts = loadAttempts();
  const submitted = attempts.filter((attempt) => attempt.submitted);
  const byFamily: Record<ExamFamily, number> = {
    ielts: 0,
    toefl: 0,
    cet: 0,
    gaokao: 0,
    zhongkao: 0,
    general: 0,
  };
  submitted.forEach((attempt) => {
    byFamily[attempt.family] = (byFamily[attempt.family] ?? 0) + 1;
  });
  const percentages = submitted.map((attempt) => attempt.percentage ?? 0);
  return {
    attempts: submitted.length,
    inProgress: attempts.filter((attempt) => !attempt.submitted).length,
    bestPercentage: percentages.length > 0 ? Math.max(...percentages) : 0,
    averagePercentage:
      percentages.length > 0
        ? Math.round(percentages.reduce((sum, value) => sum + value, 0) / percentages.length)
        : 0,
    byFamily,
  };
}

export function formatCountdown(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds)) return '00:00';
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}
