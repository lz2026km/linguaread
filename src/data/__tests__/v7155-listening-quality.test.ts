// v7.1.55 workstream B: deep listening-domain quality invariants.
//
// The listening aggregate is assembled from many legacy banks and then
// repaired at aggregation time (listeningDeepQualityFix). This test locks the
// repaired invariants at runtime: answer keys, option/gloss alignment,
// bilingual segments, explanation reuse and bank counts.

import { describe, expect, it } from 'vitest';
import { listeningLessons } from '../listening/listeningLessons';

const norm = (text: unknown): string => String(text ?? '').replace(/\s+/g, ' ').trim();
const compact = (text: unknown): string => norm(text).replace(/\s+/g, '');
const hasCjk = (text: unknown): boolean => /[\u4e00-\u9fff]/.test(String(text ?? ''));
const englishWords = (text: unknown): number => (String(text ?? '').match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []).length;

const untranslatable = (option: string): boolean => {
  const words = option.match(/[A-Za-z][A-Za-z'’-]*/g) || [];
  if (words.length === 0) return true;
  return words.every((word) => word.length <= 1 || /^[A-Z0-9]{2,}$/.test(word) || /^[A-Z][a-z]/.test(word));
};

describe('v7.1.55 listening deep quality', () => {
  it('keeps 1,200 lessons with unique ids and 4,287 questions', () => {
    expect(listeningLessons).toHaveLength(1200);
    expect(new Set(listeningLessons.map((lesson) => lesson.id)).size).toBe(1200);
    const questions = listeningLessons.flatMap((lesson) => lesson.questions);
    expect(questions).toHaveLength(4287);
    expect(new Set(questions.map((question) => question.id)).size).toBeGreaterThan(0);
  });

  it('has valid, distinct four-option questions with aligned Chinese glosses', () => {
    const failures: string[] = [];
    for (const lesson of listeningLessons) {
      for (const question of lesson.questions) {
        const where = `${lesson.id}/${question.id}`;
        if (!norm(question.question) || !norm(question.questionZh)) failures.push(`${where}: empty stem`);
        if (!hasCjk(question.questionZh)) failures.push(`${where}: questionZh not Chinese`);
        if (!norm(question.explanation) || !norm(question.explanationZh)) failures.push(`${where}: empty explanation`);
        if (!hasCjk(question.explanationZh)) failures.push(`${where}: explanationZh not Chinese`);
        if (englishWords(question.explanation) < 20) failures.push(`${where}: explanation shorter than 20 words`);
        const options = question.options;
        const glosses = question.optionsZh;
        if (options.length !== 4) failures.push(`${where}: ${options.length} options`);
        if (glosses.length !== options.length) failures.push(`${where}: gloss count ${glosses.length}`);
        if (!Number.isInteger(question.correctAnswer) || question.correctAnswer < 0 || question.correctAnswer >= options.length) {
          failures.push(`${where}: invalid answer ${question.correctAnswer}`);
        }
        if (new Set(options.map((option) => norm(option).toLowerCase())).size !== options.length) {
          failures.push(`${where}: duplicated option text`);
        }
        const glossOwners = new Map<string, string>();
        options.forEach((option, index) => {
          const gloss = norm(glosses[index]);
          if (!gloss) failures.push(`${where}[${index}]: empty gloss`);
          if (!hasCjk(gloss) && !untranslatable(option)) failures.push(`${where}[${index}]: untranslated gloss "${gloss}"`);
          const owner = glossOwners.get(gloss);
          if (owner !== undefined && owner !== option) failures.push(`${where}: shared gloss "${gloss}" for "${owner}" and "${option}"`);
          glossOwners.set(gloss, option);
        });
      }
    }
    expect(failures.slice(0, 12), `${failures.length} question defects`).toEqual([]);
  });

  it('does not repeat a whole question across lessons and a stem inside one lesson', () => {
    const signatures = new Set<string>();
    const duplicates: string[] = [];
    for (const lesson of listeningLessons) {
      const stems = new Set<string>();
      for (const question of lesson.questions) {
        const signature = `${norm(question.question).toLowerCase()}||${question.options.map((option) => norm(option).toLowerCase()).join('|')}`;
        if (signatures.has(signature)) duplicates.push(`${lesson.id}/${question.id}`);
        signatures.add(signature);
        const stem = norm(question.question).toLowerCase();
        if (stems.has(stem)) duplicates.push(`${lesson.id}/${question.id} stem`);
        stems.add(stem);
      }
    }
    expect(duplicates.slice(0, 12), `${duplicates.length} repeated questions`).toEqual([]);
  });

  it('keeps explanations lesson-specific rather than templated', () => {
    const counts = new Map<string, number>();
    for (const lesson of listeningLessons) {
      for (const question of lesson.questions) {
        const key = norm(question.explanation);
        counts.set(key, (counts.get(key) || 0) + 1);
      }
    }
    const worst = Math.max(0, ...counts.values());
    expect(worst).toBeLessThanOrEqual(3);
  });

  it('has bilingual segments that cover the transcript with monotonic timing', () => {
    const failures: string[] = [];
    for (const lesson of listeningLessons) {
      if (!lesson.segments.length) {
        failures.push(`${lesson.id}: no segments`);
        continue;
      }
      const transcript = norm(lesson.transcript);
      const transcriptZh = norm(lesson.transcriptZh);
      const joined = norm(lesson.segments.map((segment) => segment.text).join(' '));
      const joinedZh = norm(lesson.segments.map((segment) => segment.textZh).join(''));
      if (!compact(transcript).includes(compact(joined)) && !compact(joined).includes(compact(transcript))) {
        failures.push(`${lesson.id}: segments do not cover transcript`);
      }
      if (!compact(transcriptZh).includes(compact(joinedZh)) && !compact(joinedZh).includes(compact(transcriptZh))) {
        failures.push(`${lesson.id}: segment translations do not cover transcriptZh`);
      }
      const ids = new Set<string>();
      let previousEnd = 0;
      for (const segment of lesson.segments) {
        if (!norm(segment.text) || !norm(segment.textZh)) failures.push(`${lesson.id}/${segment.id}: empty segment text`);
        if (!hasCjk(segment.textZh)) failures.push(`${lesson.id}/${segment.id}: segment translation not Chinese`);
        if (ids.has(segment.id)) failures.push(`${lesson.id}/${segment.id}: duplicate segment id`);
        ids.add(segment.id);
        if (!Number.isFinite(segment.startTime) || !Number.isFinite(segment.endTime) || segment.endTime <= segment.startTime) {
          failures.push(`${lesson.id}/${segment.id}: invalid timing`);
        }
        if (segment.startTime < previousEnd - 0.001) failures.push(`${lesson.id}/${segment.id}: overlapping timing`);
        previousEnd = Math.max(previousEnd, segment.endTime || previousEnd);
      }
      if (previousEnd > lesson.duration + 1) failures.push(`${lesson.id}: segments end after duration`);
      if (!lesson.vocabulary.length || lesson.vocabulary.some((entry) => !norm(entry.word) || !norm(entry.meaning))) {
        failures.push(`${lesson.id}: incomplete vocabulary`);
      }
    }
    expect(failures.slice(0, 12), `${failures.length} segment defects`).toEqual([]);
  });
});
