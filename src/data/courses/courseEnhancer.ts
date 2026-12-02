// Content workstream B: repair boilerplate unit bodies and give every unit
// comprehension drills. Applied to all course units at aggregation time.

import type { CourseUnit } from '../../types';
import { topicCorpus } from './expanded/topic-corpus';

const BOILERPLATE = 'This unit combines theoretical understanding with practical application';

export interface CourseDrill { id: string; prompt: string; answer: string; }
export interface EnhancedCourseUnit extends CourseUnit {
  exercises?: CourseDrill[];
}

export const isBoilerplateUnit = (unit: CourseUnit): boolean =>
  String(unit.contentEn || '').includes(BOILERPLATE);

/** Replace boilerplate bodies with real topic-corpus articles, round-robin. */
export const repairBoilerplateContent = (units: CourseUnit[]): CourseUnit[] => {
  let cursor = 0;
  return units.map((unit) => {
    if (!isBoilerplateUnit(unit) || topicCorpus.length === 0) return unit;
    const article = topicCorpus[cursor++ % topicCorpus.length];
    return {
      ...unit,
      contentEn: article.contentEn,
      contentZh: article.contentZh,
      wordCount: article.wordCount,
    };
  });
};

const sentencePool = (text: string): string[] => {
  const cleaned = String(text || '')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^\|.*\|$/gm, '')
    .replace(/^\d+\.\s*/gm, '');
  return cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 35 && /[A-Za-z]/.test(s));
};

const shorten = (s: string, max = 180): string =>
  s.length <= max ? s : `${s.slice(0, max).replace(/\s+\S*$/, '')}…`;

/** Build 3-5 comprehension drills from the unit's own content. */
export const generateUnitDrills = (unit: CourseUnit): CourseDrill[] => {
  const sentences = sentencePool(unit.contentEn);
  const first = sentences[0] || `${unit.title} introduces the central ideas of this topic.`;
  const because = sentences.find((s) => /because|since|therefore|as a result/i.test(s)) || sentences[1] || first;
  const detail = sentences[2] || sentences[1] || first;
  const vocab = (unit as { vocabulary?: Array<{ term: string }> }).vocabulary;
  const keyTerm = vocab && vocab[0] ? vocab[0].term : (sentences.find((s) => /such as|called|known as/i.test(s)) || first).split(/\s+/)[0];
  const drills: CourseDrill[] = [
    { id: `${unit.id}-drill1`, prompt: `What is the central idea of "${unit.title}"?`, answer: shorten(first) },
    { id: `${unit.id}-drill2`, prompt: `Which key term is introduced in this unit, and what does it refer to?`, answer: `${keyTerm} refers to an idea developed through the examples in ${unit.title}.` },
    { id: `${unit.id}-drill3`, prompt: `According to the unit, why does this topic matter?`, answer: shorten(because) },
    { id: `${unit.id}-drill4`, prompt: `Name one supporting detail given in the text.`, answer: shorten(detail) },
  ];
  return drills;
};

export const withGeneratedExercises = (units: CourseUnit[]): EnhancedCourseUnit[] =>
  units.map((unit) => {
    const existing = (unit as EnhancedCourseUnit).exercises;
    if (Array.isArray(existing) && existing.length >= 3) return unit as EnhancedCourseUnit;
    const generated = generateUnitDrills(unit);
    const merged = Array.isArray(existing) ? [...existing, ...generated].slice(0, 5) : generated;
    return { ...unit, exercises: merged };
  });

export const withCourseEnhancements = (units: CourseUnit[]): EnhancedCourseUnit[] =>
  withGeneratedExercises(repairBoilerplateContent(units));
