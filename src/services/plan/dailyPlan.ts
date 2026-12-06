import { getDeckStats } from '../srs/scheduler';
import { getGoals, processGoalEvents } from '../goals/goalService';
import { getWrongWords } from '../../utils/storage/wrongWords';
import { getQuizHistory } from '../../utils/storage/quizHistory';
import {
  getCourseProgressList,
  getCourseStudyRecord,
  isCheckedIn,
} from '../../utils/storage';
import { loadOnboarding } from '../onboarding/profileStorage';

/**
 * Daily plan composition.
 *
 * `buildDailyPlan` is pure: it receives everything it needs and returns the
 * plan. `collectDailyPlanInput` is the only part that touches storage (and
 * lazily imports the course corpus so the home page does not pay for it on
 * first paint).
 */

export type DailyPlanTaskType = 'review' | 'course' | 'weak' | 'goal' | 'checkin';

export interface DailyPlanTask {
  id: string;
  type: DailyPlanTaskType;
  title: string;
  description: string;
  minutes: number;
  href: string;
  ctaLabel: string;
  done: boolean;
}

export interface DailyPlan {
  date: string;
  budgetMinutes: number;
  totalMinutes: number;
  tasks: DailyPlanTask[];
  doneCount: number;
  doneMinutes: number;
  trimmedCount: number;
  overBudget: boolean;
}

export interface DailyPlanGoalInput {
  id: string;
  title: string;
  current: number;
  target: number;
  unit: string;
  category: string;
  completed: boolean;
}

export interface DailyPlanWrongWordInput {
  id: string;
  word: string;
  wrongType: string;
  mastered: boolean;
}

export interface DailyPlanQuizInput {
  id: string;
  date: string;
  totalQuestions: number;
  correctAnswers: number;
  wrongWords: string[];
}

export interface NextCourseUnitInput {
  courseId: string;
  courseTitleZh: string;
  unitId: string;
  unitTitleZh: string;
}

export interface DailyPlanInput {
  date?: string;
  budgetMinutes?: number;
  dueCards?: number;
  nextUnit?: NextCourseUnitInput | null;
  goals?: DailyPlanGoalInput[];
  wrongWords?: DailyPlanWrongWordInput[];
  quizHistory?: DailyPlanQuizInput[];
  checkedInToday?: boolean;
  doneTaskIds?: string[];
}

const TASK_PRIORITY: Record<DailyPlanTaskType, number> = {
  review: 0,
  course: 1,
  weak: 2,
  goal: 3,
  checkin: 4,
};

const BUDGET_STORAGE_KEY = 'linguaread_daily_plan_budget';
const PROGRESS_STORAGE_KEY = 'linguaread_daily_plan_progress';
export const DAILY_PLAN_CHANGE_EVENT = 'linguaread:daily-plan-change';
const MAX_PROGRESS_DAYS = 14;
const DEFAULT_BUDGET_MINUTES = 15;

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

/** Local (not UTC) YYYY-MM-DD so the plan changes at local midnight. */
export function toDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDailyPlanBudget(): number {
  try {
    const raw = localStorage.getItem(BUDGET_STORAGE_KEY);
    const stored = raw ? Number(raw) : NaN;
    if (Number.isFinite(stored) && stored > 0) return clamp(Math.round(stored), 1, 180);
  } catch {
    // fall through to the onboarding default
  }
  const onboarding = loadOnboarding();
  return onboarding?.dailyMinutes
    ? clamp(onboarding.dailyMinutes, 1, 180)
    : DEFAULT_BUDGET_MINUTES;
}

export function setDailyPlanBudget(minutes: number): number {
  const value = clamp(Math.round(minutes), 1, 180);
  try {
    localStorage.setItem(BUDGET_STORAGE_KEY, String(value));
  } catch {
    // Storage unavailable; the in-memory plan still uses the value.
  }
  return value;
}

function readProgress(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: Record<string, string[]> = {};
    for (const [date, ids] of Object.entries(parsed)) {
      if (Array.isArray(ids)) {
        result[date] = ids.filter((id): id is string => typeof id === 'string');
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeProgress(progress: Record<string, string[]>): void {
  try {
    const dates = Object.keys(progress).sort().slice(-MAX_PROGRESS_DAYS);
    const pruned: Record<string, string[]> = {};
    for (const date of dates) pruned[date] = progress[date];
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(pruned));
  } catch {
    // ignore quota errors
  }
}

export function getDoneTaskIds(date: string = toDateKey()): string[] {
  return readProgress()[date] ?? [];
}

export function isTaskDone(taskId: string, date: string = toDateKey()): boolean {
  return getDoneTaskIds(date).includes(taskId);
}

/** Mark a plan task done/undone and return the updated id list for the day. */
export function markTaskDone(taskId: string, done = true, date: string = toDateKey()): string[] {
  const progress = readProgress();
  const current = new Set(progress[date] ?? []);
  if (done) current.add(taskId);
  else current.delete(taskId);
  progress[date] = Array.from(current);
  writeProgress(progress);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(DAILY_PLAN_CHANGE_EVENT));
  }
  return progress[date];
}

function goalMinutes(goal: DailyPlanGoalInput): number {
  const remaining = Math.max(0, goal.target - goal.current);
  if (remaining === 0) return 0;
  if (goal.unit === 'minutes') return clamp(remaining, 3, 30);
  return clamp(remaining, 3, 15);
}

function buildTasks(input: DailyPlanInput): DailyPlanTask[] {
  const date = input.date ?? toDateKey();
  const tasks: DailyPlanTask[] = [];

  const dueCards = Math.max(0, Math.round(input.dueCards ?? 0));
  if (dueCards > 0) {
    tasks.push({
      id: `review:${date}`,
      type: 'review',
      title: `复习 ${dueCards} 张闪卡`,
      description: '间隔重复到期，趁遗忘前巩固记忆',
      minutes: clamp(Math.ceil(dueCards * 0.5), 2, 20),
      href: '/flashcards',
      ctaLabel: '去复习',
      done: false,
    });
  }

  if (input.nextUnit) {
    tasks.push({
      id: `course:${date}:${input.nextUnit.courseId}:${input.nextUnit.unitId}`,
      type: 'course',
      title: `继续课程 · ${input.nextUnit.unitTitleZh}`,
      description: `${input.nextUnit.courseTitleZh} · 下一单元`,
      minutes: 10,
      href: `/courses/${input.nextUnit.courseId}/units/${input.nextUnit.unitId}`,
      ctaLabel: '继续学习',
      done: false,
    });
  }

  const unmastered = (input.wrongWords ?? []).filter((word) => !word.mastered);
  const lastQuiz = (input.quizHistory ?? [])[0];
  const quizAccuracy =
    lastQuiz && lastQuiz.totalQuestions > 0
      ? Math.round((lastQuiz.correctAnswers / lastQuiz.totalQuestions) * 100)
      : null;

  if (unmastered.length > 0 || (quizAccuracy !== null && quizAccuracy < 80)) {
    const parts: string[] = [];
    if (unmastered.length > 0) parts.push(`${unmastered.length} 个错题待攻克`);
    if (quizAccuracy !== null && quizAccuracy < 80) parts.push(`上次测验正确率 ${quizAccuracy}%`);
    tasks.push({
      id: `weak:${date}`,
      type: 'weak',
      title: unmastered.length > 0 ? `攻克 ${unmastered.length} 个错题` : '重做上次测验的错题',
      description: parts.join(' · ') || '针对薄弱点专项练习',
      minutes: clamp(Math.max(unmastered.length, 3), 3, 15),
      href: '/wrong-answers',
      ctaLabel: '去攻克',
      done: false,
    });
  }

  const activeGoals = (input.goals ?? [])
    .filter((goal) => !goal.completed && goal.current < goal.target)
    .slice(0, 2);
  for (const goal of activeGoals) {
    tasks.push({
      id: `goal:${date}:${goal.id}`,
      type: 'goal',
      title: goal.title,
      description: `${goal.current}/${goal.target} ${goal.unit}`,
      minutes: goalMinutes(goal),
      href: '/goals',
      ctaLabel: '查看目标',
      done: false,
    });
  }

  if (!input.checkedInToday) {
    tasks.push({
      id: `checkin:${date}`,
      type: 'checkin',
      title: '今日打卡',
      description: '保持连续学习记录，打卡可得经验值',
      minutes: 1,
      href: '/daily-challenge',
      ctaLabel: '去打卡',
      done: false,
    });
  }

  return tasks;
}

/**
 * Compose today's plan, trimmed to the user's time budget.
 * Priority: SRS review → next course unit → weak areas → goals → check-in.
 */
export function buildDailyPlan(input: DailyPlanInput = {}): DailyPlan {
  const date = input.date ?? toDateKey();
  const budgetMinutes = clamp(Math.round(input.budgetMinutes ?? DEFAULT_BUDGET_MINUTES), 1, 180);
  const doneTaskIds = new Set(input.doneTaskIds ?? []);
  const allTasks = buildTasks({ ...input, date }).sort(
    (a, b) => TASK_PRIORITY[a.type] - TASK_PRIORITY[b.type],
  );

  const selected: DailyPlanTask[] = [];
  let usedMinutes = 0;
  for (const task of allTasks) {
    const isFirst = selected.length === 0;
    if (!isFirst && usedMinutes + task.minutes > budgetMinutes) continue;
    selected.push(task);
    usedMinutes += task.minutes;
  }

  const tasks = selected.map((task) => ({ ...task, done: doneTaskIds.has(task.id) }));
  const doneTasks = tasks.filter((task) => task.done);

  return {
    date,
    budgetMinutes,
    totalMinutes: tasks.reduce((sum, task) => sum + task.minutes, 0),
    tasks,
    doneCount: doneTasks.length,
    doneMinutes: doneTasks.reduce((sum, task) => sum + task.minutes, 0),
    trimmedCount: allTasks.length - tasks.length,
    overBudget: usedMinutes > budgetMinutes,
  };
}

/**
 * Find the next course unit from study records + completed progress.
 * The course corpus is imported lazily to keep it out of the home bundle.
 */
async function findNextCourseUnit(): Promise<NextCourseUnitInput | null> {
  try {
    const { courses } = await import('../../data/courses');
    const completed = new Set(
      getCourseProgressList()
        .filter((progress) => progress.completed)
        .map((progress) => `${progress.courseId}::${progress.unitId}`),
    );
    const records = [...getCourseStudyRecord()].sort(
      (a, b) => new Date(b.lastReadAt).getTime() - new Date(a.lastReadAt).getTime(),
    );

    for (const record of records) {
      const course = courses.find((item) => item.id === record.courseId);
      if (!course) continue;
      const startIndex = Math.max(0, course.units.findIndex((unit) => unit.id === record.lastUnitId));
      const unit = course.units.find(
        (candidate, index) =>
          index >= startIndex && !completed.has(`${course.id}::${candidate.id}`),
      );
      if (unit) {
        return {
          courseId: course.id,
          courseTitleZh: course.titleZh,
          unitId: unit.id,
          unitTitleZh: unit.titleZh,
        };
      }
    }

    for (const course of courses) {
      const unit = course.units.find((candidate) => !completed.has(`${course.id}::${candidate.id}`));
      if (unit) {
        return {
          courseId: course.id,
          courseTitleZh: course.titleZh,
          unitId: unit.id,
          unitTitleZh: unit.titleZh,
        };
      }
    }
  } catch {
    // Course corpus unavailable: the plan simply omits the course task.
  }
  return null;
}

/** Read all plan sources from storage. */
export async function collectDailyPlanInput(): Promise<DailyPlanInput> {
  // Apply pending learning events first so goal progress is current.
  processGoalEvents();
  const deck = getDeckStats();
  const date = toDateKey();
  return {
    date,
    budgetMinutes: getDailyPlanBudget(),
    dueCards: deck.due,
    nextUnit: await findNextCourseUnit(),
    goals: getGoals().map((goal) => ({
      id: goal.id,
      title: goal.title,
      current: goal.current,
      target: goal.target,
      unit: goal.unit,
      category: goal.category,
      completed: goal.completed,
    })),
    wrongWords: getWrongWords().map((word) => ({
      id: word.id,
      word: word.word,
      wrongType: word.wrongType,
      mastered: word.mastered,
    })),
    quizHistory: getQuizHistory().map((history) => ({
      id: history.id,
      date: history.date,
      totalQuestions: history.totalQuestions,
      correctAnswers: history.correctAnswers,
      wrongWords: history.wrongWords,
    })),
    checkedInToday: isCheckedIn(date),
    doneTaskIds: getDoneTaskIds(date),
  };
}
