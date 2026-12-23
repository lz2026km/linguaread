// v7.1.56 workstream B: listening titles and lesson identity.
//
// Locks the title repair at runtime: every one of the 1,200 lessons keeps its
// own English and Chinese title, the ml3 titles name situations that actually
// occur in their recording, and the deep-quality invariants from v7.1.55 still
// hold after retitling.

import { describe, expect, it } from 'vitest';
import { listeningLessons } from '../listening/listeningLessons';

const norm = (text: unknown): string => String(text ?? '').replace(/\s+/g, ' ').trim();
const titleKey = (text: unknown): string => norm(text).toLowerCase();
const compact = (text: unknown): string => norm(text).toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, '');
const hasHan = (text: unknown): boolean => /[\u4e00-\u9fff]/.test(String(text ?? ''));

const STOPWORDS = new Set(
  'a an the of to in on for and or at by with from is are was were be been this that these those it its as into about your our their we you they i he she not no do does did have has had can could will would should may might must more most some any all one two three then there here what which who when where why how please'.split(
    ' ',
  ),
);

// ml3 lessons whose old title named a situation that never occurs in the
// recording (word-level check against the transcript, v7.1.55 audit).
const ML3_FORMERLY_MISMATCHED = [
  'ml3-003', 'ml3-006', 'ml3-007', 'ml3-009', 'ml3-015', 'ml3-016', 'ml3-019', 'ml3-020',
  'ml3-021', 'ml3-022', 'ml3-023', 'ml3-024', 'ml3-028', 'ml3-031', 'ml3-032', 'ml3-036',
  'ml3-037', 'ml3-039', 'ml3-041', 'ml3-044', 'ml3-046', 'ml3-049', 'ml3-052', 'ml3-056',
  'ml3-059', 'ml3-060', 'ml3-062', 'ml3-063', 'ml3-064', 'ml3-065', 'ml3-066', 'ml3-069',
  'ml3-070', 'ml3-071', 'ml3-072', 'ml3-073', 'ml3-074', 'ml3-077', 'ml3-078',
  'ml3-079', 'ml3-082', 'ml3-087', 'ml3-090', 'ml3-094', 'ml3-095', 'ml3-098', 'ml3-099',
];

// Words that would mean a title is a placeholder rather than a name.
const BANNED_TITLE = /undefined|null|\[object Object\]|option [a-d]\b|\btodo\b|\btbd\b|lorem|placeholder|\((\d+)\)\s*$|:\s*part\s+\d+\s*$/i;

describe('v7.1.56 listening titles and lesson identity', () => {
  it('keeps 1,200 lessons with unique ids, English titles and Chinese titles', () => {
    expect(listeningLessons).toHaveLength(1200);
    expect(new Set(listeningLessons.map((lesson) => lesson.id)).size).toBe(1200);
    const titles = listeningLessons.map((lesson) => titleKey(lesson.title));
    const titlesZh = listeningLessons.map((lesson) => norm(lesson.titleZh));
    expect(new Set(titles).size).toBe(1200);
    expect(new Set(titlesZh).size).toBe(1200);
  });

  it('gives every lesson a real Chinese title alongside its English one', () => {
    const failures = listeningLessons
      .filter((lesson) => !norm(lesson.title) || !norm(lesson.titleZh) || !hasHan(lesson.titleZh))
      .map((lesson) => `${lesson.id}: ${lesson.title} / ${lesson.titleZh}`);
    expect(failures, `${failures.length} lessons without a Chinese title`).toEqual([]);
  });

  it('uses no placeholder or numbering-only titles', () => {
    const failures = listeningLessons
      .filter((lesson) => BANNED_TITLE.test(lesson.title) || BANNED_TITLE.test(lesson.titleZh))
      .map((lesson) => `${lesson.id}: ${lesson.title} / ${lesson.titleZh}`);
    expect(failures).toEqual([]);
  });

  it('names only situations that occur in each ml3 recording', () => {
    const ml3 = listeningLessons.filter((lesson) => /^ml3-/.test(lesson.id));
    expect(ml3).toHaveLength(100);
    const failures: string[] = [];
    for (const lesson of ml3) {
      const transcript = titleKey(lesson.transcript);
      const words = titleKey(lesson.title)
        .split(/[^a-z0-9'’]+/)
        .filter((word) => word.length > 2 && !STOPWORDS.has(word));
      const missing = words.filter((word) => !transcript.includes(word));
      if (missing.length) failures.push(`${lesson.id}: ${lesson.title} (missing ${missing.join(', ')})`);
    }
    expect(failures, `${failures.length} ml3 titles not grounded in the transcript`).toEqual([]);
    for (const id of ML3_FORMERLY_MISMATCHED) {
      const lesson = ml3.find((item) => item.id === id);
      expect(lesson, id).toBeDefined();
      const topic = titleKey(lesson!.title).split(':')[0];
      const words = topic.split(/[^a-z0-9'’]+/).filter((word) => word.length > 2 && !STOPWORDS.has(word));
      expect(words.some((word) => titleKey(lesson!.transcript).includes(word)), `${id}: ${lesson!.title}`).toBe(true);
    }
  });

  it('keeps the v7.1.55 deep-quality invariants after retitling', () => {
    const failures: string[] = [];
    const signatures = new Set<string>();
    const explanations = new Map<string, number>();
    for (const lesson of listeningLessons) {
      if (!lesson.segments.length) {
        failures.push(`${lesson.id}: no segments`);
        continue;
      }
      const joined = norm(lesson.segments.map((segment) => segment.text).join(' '));
      const joinedZh = norm(lesson.segments.map((segment) => segment.textZh).join(''));
      const transcript = norm(lesson.transcript);
      const transcriptZh = norm(lesson.transcriptZh);
      if (!compact(transcript).includes(compact(joined)) && !compact(joined).includes(compact(transcript))) {
        failures.push(`${lesson.id}: segments do not cover transcript`);
      }
      if (!compact(transcriptZh).includes(compact(joinedZh)) && !compact(joinedZh).includes(compact(transcriptZh))) {
        failures.push(`${lesson.id}: segment translations do not cover transcriptZh`);
      }
      if (lesson.segments.some((segment) => !norm(segment.text) || !norm(segment.textZh) || !hasHan(segment.textZh))) {
        failures.push(`${lesson.id}: incomplete segment`);
      }
      for (const question of lesson.questions) {
        const signature = `${titleKey(question.question)}||${question.options.map(titleKey).join('|')}`;
        if (signatures.has(signature)) failures.push(`${lesson.id}/${question.id}: repeated question`);
        signatures.add(signature);
        if (question.options.length !== 4 || question.optionsZh.length !== 4) failures.push(`${lesson.id}/${question.id}: option count`);
        if (!Number.isInteger(question.correctAnswer) || question.correctAnswer < 0 || question.correctAnswer >= question.options.length) {
          failures.push(`${lesson.id}/${question.id}: answer key`);
        }
        if (question.options.some((option, index) => !norm(question.optionsZh[index]))) failures.push(`${lesson.id}/${question.id}: empty gloss`);
        const key = norm(question.explanation);
        explanations.set(key, (explanations.get(key) || 0) + 1);
      }
    }
    expect(failures.slice(0, 12), `${failures.length} invariant defects`).toEqual([]);
    expect(Math.max(0, ...explanations.values())).toBeLessThanOrEqual(3);
  });
});
