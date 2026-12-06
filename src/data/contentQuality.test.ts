import { describe, expect, it } from 'vitest';
import { megaCourseUnits } from './courses/mega-units';
import { megaCourseUnits2 } from './courses/mega-units-2';
import { grammarData } from './grammar';
import { quizQuestions } from './quiz';
import { exams } from './exams';
import { megaExamPapers } from './mega-exams';
import { articles } from './articles';
import { megaArticles2 } from './mega-articles-2';
import { blogPosts } from './blog/posts';
import { readingComprehensions } from './reading/readingComprehensions';
import { listeningLessons } from './listening/listeningLessons';
import { getAllVocabulary } from './vocabulary/index';
import { allCollocations } from './collocations';
import { idioms } from './idioms';
import { dailyQuotes } from './dailyQuotes';
import { allOralScenarios } from './oral/index';
import { getAllClozeTests500 } from './exams/cloze-500';
import { getAllTranslationQuestions500 } from './exams/translation-500';
import { getAllWritingPrompts500 } from './exams/writing-prompts-500';
import { megaPodcastShows } from './podcasts/mega-shows';
import { countWords } from '../utils/wordCount';

const words = (s: string): number => (String(s || '').match(/[A-Za-z0-9'’-]+/g) || []).length;
const articleWords = (s: string): number => String(s || '').trim().split(/\s+/).filter(Boolean).length;
type WithMeta = { explanation?: string; explanationZh?: string; cefr?: string; phonetic?: string; skill?: string; difficulty?: string };
type WithMetaList = Array<WithMeta & { question?: string; options?: string[]; text?: string; source?: string; prompt?: string; title?: string; author?: string; category?: string; contentEn?: string; contentZh?: string; definitionZh?: string; meaningZh?: string; exampleZh?: string; commentary?: string; translationZh?: string; modelDialogue?: unknown[]; rubric?: unknown[]; wordCount?: number; episodeCount?: number }>;

describe('content quality workstream', () => {
  it('course units have unique bodies and recomputed word counts', () => {
    const tails = new Set(megaCourseUnits.map((u) => u.contentEn.slice(-1800)));
    expect(tails.size).toBe(100);
    expect(megaCourseUnits.every((u) => words(u.contentEn) >= 500 && words(u.contentEn) <= 900 && u.wordCount === words(u.contentEn))).toBe(true);
    expect(megaCourseUnits2.every((u) => !u.contentEn.includes('is best understood as a set of habits rather than a single fact.'))).toBe(true);
  });

  it('grammar, quiz and exams are fully annotated', () => {
    const g = grammarData as unknown as Array<{ contentZh?: string; exercises?: unknown[]; category: string }>;
    expect(g.every((item) => !!item.contentZh?.trim() && (item.exercises?.length || 0) > 0)).toBe(true);
    expect(new Set(g.map((item) => item.category)).size).toBeLessThanOrEqual(12);
    const q = quizQuestions as unknown as WithMetaList;
    expect(q.every((item) => !!item.cefr && !!item.phonetic && !!item.explanation && !!item.explanationZh)).toBe(true);
    expect(new Set(q.map((item) => item.explanation)).size).toBeGreaterThan(1000);
    const mega = megaExamPapers.flatMap((p) => p.questions) as unknown as WithMetaList;
    expect(mega.every((item) => !!item.explanationZh && !!item.skill && !!item.difficulty && !item.explanation?.includes('EN:'))).toBe(true);
    expect(exams.every((p) => p.questions.length > 0)).toBe(true);
    expect(exams.flatMap((p) => p.questions).every((item) => !!item.explanationZh)).toBe(true);
  });

  it('articles, blog and reading are deduped and complete', () => {
    const a = articles as unknown as WithMetaList;
    expect(a.every((item) => !/^(LinguaRead|Generated Content Team|.*(?:Team|Group|Institute|Lab|Collective|Center|Centre).*)$/i.test(item.author || '') && item.wordCount === articleWords(item.contentEn || ''))).toBe(true);
    const megaParas = new Set<string>();
    let repeated = 0;
    megaArticles2.forEach((article) => article.contentEn.split('\n\n').forEach((p) => {
      if (megaParas.has(p)) repeated += 1;
      megaParas.add(p);
    }));
    expect(repeated).toBeLessThan(10);
    expect(new Set(blogPosts.map((p) => p.category)).size).toBeLessThanOrEqual(12);
    expect(blogPosts.every((p) => !!p.image)).toBe(true);
    const blogParas = new Map<string, number>();
    blogPosts.forEach((p) => p.content.split('\n\n').forEach((para) => blogParas.set(para, (blogParas.get(para) || 0) + 1)));
    expect(Math.max(0, ...blogParas.values())).toBeLessThanOrEqual(3);
    expect(readingComprehensions.flatMap((r) => r.matchPairs).every((pair) => !!pair.explanation?.trim())).toBe(true);
    expect(readingComprehensions.every((r) => countWords(r.passage) >= 250 && r.wordCount === countWords(r.passage))).toBe(true);
    expect(readingComprehensions.some((r) => r.questions.some((q) => q.options.length === 0))).toBe(true);
  });

  it('listening, vocabulary, idioms, quotes and oral scenarios are repaired', () => {
    expect(listeningLessons.every((l) => words(l.transcript) >= 200 && l.questions.length >= 3 && l.duration >= words(l.transcript) / 2.2)).toBe(true);
    const v = getAllVocabulary() as unknown as Array<{ frequency?: number; definition?: string; definitionZh?: string }>;
    expect(v.every((item) => typeof item.frequency === 'number')).toBe(true);
    expect(v.some((item) => /describes the way an action happens|指在具体情境中出现的相关概念或行为/.test(`${item.definition || ''}${item.definitionZh || ''}`))).toBe(false);
    expect(allCollocations.every((c) => (c.definition || '').length >= 34 && !!c.definitionZh?.trim())).toBe(true);
    expect((idioms as unknown as WithMetaList).every((i) => !!i.meaningZh && !!i.exampleZh)).toBe(true);
    expect((dailyQuotes as unknown as WithMetaList).every((q) => !!q.commentary && q.commentary !== '[object Object]' && !!q.commentaryZh && !!q.translationZh)).toBe(true);
    expect((allOralScenarios as unknown as WithMetaList).every((s) => (s.modelDialogue?.length || 0) > 0 && (s.rubric?.length || 0) > 0)).toBe(true);
    expect((megaPodcastShows as unknown as WithMetaList).every((s) => (s.episodeCount || 0) <= 1000)).toBe(true);
  });

  it('generator banks have no duplicate prompts', () => {
    const check = (items: string[]): boolean => new Set(items.map((s) => s.trim().toLowerCase())).size === items.length;
    expect(check((getAllClozeTests500() as unknown as Array<{ text: string }>).map((x) => x.text))).toBe(true);
    expect(check((getAllTranslationQuestions500() as unknown as Array<{ source: string }>).map((x) => x.source))).toBe(true);
    expect(check((getAllWritingPrompts500() as unknown as Array<{ prompt: string }>).map((x) => x.prompt))).toBe(true);
  });
});
