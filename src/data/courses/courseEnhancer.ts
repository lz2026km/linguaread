// Content workstream B: repair boilerplate unit bodies and give every unit
// comprehension drills. Applied to all course units at aggregation time.

import type { CourseUnit } from '../../types';
import { topicCorpus } from './expanded/topic-corpus';
import { dedupeParagraphEntries } from '../quality/paragraphVariants';

const BOILERPLATE = 'This unit combines theoretical understanding with practical application';

export interface CourseDrill { id: string; prompt: string; answer: string; }
export interface CourseVocabularyEntry { term: string; meaning: string; example: string; }
export interface EnhancedCourseUnit extends CourseUnit {
  exercises?: CourseDrill[];
  objectives?: string[];
  vocabulary?: CourseVocabularyEntry[];
  grammarFocus?: string;
  grammarFocusZh?: string;
}

const sectionBody = (text: string, headingPattern: RegExp): string => {
  const sections = String(text || '').split(/\n##\s+/);
  const match = sections.find((section) => headingPattern.test(section.split('\n')[0] || ''));
  if (!match) return '';
  return match.replace(/^[^\n]*\n?/, '').trim();
};

const parseObjectives = (contentEn: string): string[] => {
  const body = sectionBody(contentEn, /learning objectives/i);
  if (!body) return [];
  return body
    .split(/\n+/)
    .map((line) => line.replace(/^\s*\d+[.)]\s*/, '').trim())
    .filter((line) => line.length > 12 && /[A-Za-z]/.test(line))
    .slice(0, 6);
};

const parseVocabulary = (contentEn: string): CourseVocabularyEntry[] => {
  const body = sectionBody(contentEn, /vocabulary|key words|lexis/i);
  if (!body) return [];
  const entries: CourseVocabularyEntry[] = [];
  body.split(/\n+/).forEach((line) => {
    if (!/^\|/.test(line.trim())) return;
    const cells = line.split('|').map((cell) => cell.trim()).filter(Boolean);
    if (cells.length < 2) return;
    if (/^(term|word|vocabulary)$/i.test(cells[0])) return;
    if (/^-{2,}$/.test(cells[0])) return;
    const term = cells[0].replace(/[`*]/g, '').trim();
    if (!term || term.length > 40) return;
    const meaning = cells[1].replace(/[`*]/g, '').trim();
    const example = (cells[cells.length - 1] || '').replace(/[`*]/g, '').trim();
    if (!meaning) return;
    entries.push({ term, meaning, example: example || `The unit uses “${term}” in context.` });
  });
  return entries.slice(0, 8);
};

const parseGrammar = (contentEn: string): string => {
  const body = sectionBody(contentEn, /grammar(?:\s+focus)?|language focus/i);
  const first = body.split(/\n+/).map((line) => line.trim()).find((line) => line.length > 3);
  return first || '';
};

const topTerms = (contentEn: string, limit = 5): string[] => {
  const stop = new Set(['about', 'after', 'again', 'against', 'because', 'before', 'between', 'could', 'every', 'first', 'their', 'there', 'these', 'thing', 'think', 'those', 'through', 'under', 'where', 'which', 'while', 'would', 'other', 'people', 'often', 'using', 'learn', 'learners', 'lesson', 'unit']);
  const counts = new Map<string, number>();
  (String(contentEn).toLowerCase().match(/[a-z][a-z-]{5,}/g) || []).forEach((word) => {
    if (stop.has(word)) return;
    counts.set(word, (counts.get(word) || 0) + 1);
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).slice(0, limit);
};

const fallbackMetadata = (unit: CourseUnit): Pick<EnhancedCourseUnit, 'objectives' | 'vocabulary' | 'grammarFocus' | 'grammarFocusZh'> => {
  const topic = unit.title;
  const terms = topTerms(unit.contentEn);
  const sentences = String(unit.contentEn).split(/(?<=[.!?])\s+/).filter((sentence) => sentence.length > 30);
  return {
    objectives: [
      `Understand the central ideas of ${topic} and explain them in plain English.`,
      `Recognise and use key terms such as ${terms.slice(0, 3).join(', ') || 'the unit vocabulary'} in context.`,
      `Apply the language points from ${topic} in a short written or spoken task.`,
      `Evaluate your own progress in ${topic} and plan the next study step.`,
    ],
    vocabulary: terms.map((term, index) => ({
      term,
      meaning: `A key term used in ${topic}.`,
      example: sentences[index] || `The unit introduces “${term}” through a worked example.`,
    })),
    grammarFocus: `Sentence patterns and linking devices used in ${topic}.`,
    grammarFocusZh: `在${unit.titleZh}中使用的句型与衔接手段。`,
  };
};

export const enrichUnitMetadata = (unit: CourseUnit): EnhancedCourseUnit => {
  const existing = unit as EnhancedCourseUnit;
  const parsed = {
    objectives: parseObjectives(unit.contentEn),
    vocabulary: parseVocabulary(unit.contentEn),
    grammarFocus: parseGrammar(unit.contentEn),
  };
  const fallback = fallbackMetadata(unit);
  return {
    ...unit,
    objectives: existing.objectives?.length ? existing.objectives : parsed.objectives.length >= 2 ? parsed.objectives : fallback.objectives,
    vocabulary: existing.vocabulary?.length ? existing.vocabulary : parsed.vocabulary.length ? parsed.vocabulary : fallback.vocabulary,
    grammarFocus: existing.grammarFocus || parsed.grammarFocus || fallback.grammarFocus,
    grammarFocusZh: existing.grammarFocusZh || `本单元重点：${parsed.grammarFocus || fallback.grammarFocus}`,
  };
};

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

export const withCourseEnhancements = (units: CourseUnit[]): EnhancedCourseUnit[] => {
  const enriched = repairBoilerplateContent(units).map(enrichUnitMetadata);
  return dedupeUnitBodies(withGeneratedExercises(enriched));
};

/** Remove exact body repeats by giving repeated paragraphs a unit-specific sentence. */
export const dedupeUnitBodies = (units: EnhancedCourseUnit[]): EnhancedCourseUnit[] => {
  const deduped = dedupeParagraphEntries(units.map((unit) => ({
    id: unit.id,
    title: unit.title,
    en: unit.contentEn,
    zh: unit.contentZh,
  })));
  return units.map((unit, index) => ({
    ...unit,
    contentEn: deduped[index].en,
    contentZh: deduped[index].zh,
  }));
};
