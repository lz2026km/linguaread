// Per-lesson persistence for listening dictation / shadowing practice.
const KEY_PREFIX = 'linguaread_listening_practice_';

export interface DictationRecord {
  accuracy: number;
  attempts: number;
  updatedAt: string;
}

export interface ShadowingRecord {
  score: number;
  attempts: number;
  updatedAt: string;
}

export interface LessonPracticeProgress {
  dictation: Record<string, DictationRecord>;
  shadowing: Record<string, ShadowingRecord>;
}

const EMPTY_PROGRESS: LessonPracticeProgress = { dictation: {}, shadowing: {} };

function keyFor(lessonId: string): string {
  return `${KEY_PREFIX}${lessonId}`;
}

export function loadLessonProgress(lessonId: string): LessonPracticeProgress {
  try {
    const raw = localStorage.getItem(keyFor(lessonId));
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LessonPracticeProgress>;
    return {
      dictation: parsed.dictation ?? {},
      shadowing: parsed.shadowing ?? {},
    };
  } catch (error) {
    console.error('Error loading listening practice progress:', error);
    return EMPTY_PROGRESS;
  }
}

function saveProgress(lessonId: string, progress: LessonPracticeProgress): void {
  try {
    localStorage.setItem(keyFor(lessonId), JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving listening practice progress:', error);
  }
}

export function saveDictationResult(lessonId: string, segmentId: string, accuracy: number): DictationRecord {
  const progress = loadLessonProgress(lessonId);
  const previous = progress.dictation[segmentId];
  const record: DictationRecord = {
    accuracy: Math.max(previous?.accuracy ?? 0, Math.round(accuracy)),
    attempts: (previous?.attempts ?? 0) + 1,
    updatedAt: new Date().toISOString(),
  };
  progress.dictation[segmentId] = record;
  saveProgress(lessonId, progress);
  return record;
}

export function saveShadowingResult(lessonId: string, segmentId: string, score: number): ShadowingRecord {
  const progress = loadLessonProgress(lessonId);
  const previous = progress.shadowing[segmentId];
  const record: ShadowingRecord = {
    score: Math.max(previous?.score ?? 0, Math.round(score)),
    attempts: (previous?.attempts ?? 0) + 1,
    updatedAt: new Date().toISOString(),
  };
  progress.shadowing[segmentId] = record;
  saveProgress(lessonId, progress);
  return record;
}

export function clearLessonProgress(lessonId: string): void {
  try {
    localStorage.removeItem(keyFor(lessonId));
  } catch (error) {
    console.error('Error clearing listening practice progress:', error);
  }
}
