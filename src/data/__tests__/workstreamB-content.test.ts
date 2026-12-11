import { describe, expect, it } from 'vitest';
import { articles } from '../articles';
import { readingComprehensions } from '../reading/readingComprehensions';
import { longArticles } from '../longArticles';
import { blogPosts } from '../blog/posts';
import { megaArticles4, megaArticles4Study } from '../mega-articles-4';
import { megaPassages6 } from '../reading/mega-passages-6';
import { longArticlesV8, longArticlesV8Features } from '../longArticlesV8';
import { megaBlogPosts4 } from '../blog/mega-posts-4';

const words = (text: string): number => (text || '').trim().split(/\s+/).filter(Boolean).length;
const SENTENCE = /[^.!?。！？]+[.!?。！？]+(?:["'”’])?/g;

describe('workstream B mass content expansion', () => {
  it('delivers the four expanded corpora at the target sizes', () => {
    expect(articles.length).toBeGreaterThanOrEqual(2000);
    expect(readingComprehensions.length).toBeGreaterThanOrEqual(1300);
    expect(longArticles.length).toBeGreaterThanOrEqual(500);
    expect(blogPosts.length).toBeGreaterThanOrEqual(700);
    expect(megaArticles4).toHaveLength(500);
    expect(megaPassages6).toHaveLength(300);
    expect(longArticlesV8).toHaveLength(400);
    expect(longArticlesV8Features).toHaveLength(375);
    expect(megaBlogPosts4).toHaveLength(300);
  });

  it('keeps new article metadata aligned and unique', () => {
    expect(new Set(megaArticles4.map((a) => a.id)).size).toBe(500);
    expect(new Set(megaArticles4.map((a) => a.title)).size).toBe(500);
    expect(new Set(megaArticles4.map((a) => a.contentEn)).size).toBe(500);
    expect(megaArticles4.every((a) => a.wordCount === words(a.contentEn))).toBe(true);
    expect(megaArticles4.every((a) => a.wordCount >= 320 && a.wordCount <= 480)).toBe(true);
    expect(new Set(megaArticles4Study.map((a) => a.cefr))).toEqual(new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']));
    expect(megaArticles4Study.every((a) => a.glosses.length >= 5 && a.questions.length === 5)).toBe(true);
    expect(megaArticles4Study.every((a) => a.questions.every((q) =>
      q.optionsZh.length === q.options.length && !!q.explanation && !!q.explanationZh))).toBe(true);
  });

  it('delivers reading passages through the quality pipeline', () => {
    const ids = new Set(readingComprehensions.map((p) => p.id));
    expect(ids.size).toBe(readingComprehensions.length);
    expect(readingComprehensions.filter((p) => p.questions.length === 0)).toHaveLength(0);
    const freq = new Map<string, number>();
    for (const p of readingComprehensions) {
      for (const sentence of (p.passage.match(SENTENCE) || [])) {
        const key = sentence.trim();
        freq.set(key, (freq.get(key) || 0) + 1);
      }
    }
    expect(Math.max(...freq.values())).toBeLessThanOrEqual(3);
    expect(megaPassages6.every((p) => p.questions.length === 5 && p.fillInBlanks.length >= 1 && p.matchPairs.length >= 1)).toBe(true);
    expect(megaPassages6.every((p) => p.questions.every((q) => q.optionsZh.length === q.options.length && !!q.explanationZh))).toBe(true);
    expect(new Set(megaPassages6.map((p) => p.genre)).size).toBe(6);
  });

  it('keeps long features and blog posts unique and bilingual', () => {
    expect(new Set(longArticlesV8Features.map((a) => a.id)).size).toBe(375);
    expect(new Set(longArticlesV8Features.map((a) => a.contentEn)).size).toBe(375);
    expect(longArticlesV8Features.every((a) => a.wordCount >= 700 && a.wordCount <= 1100)).toBe(true);
    expect(longArticlesV8Features.every((a) => a.sectionTitles.length >= 3 && a.summary.length > 0 && a.summaryZh.length > 0 && a.discussionQuestions.length >= 3)).toBe(true);
    expect(new Set(megaBlogPosts4.map((p) => p.id)).size).toBe(300);
    expect(new Set(megaBlogPosts4.map((p) => p.title)).size).toBe(300);
    expect(new Set(megaBlogPosts4.map((p) => p.content)).size).toBe(300);
    expect(megaBlogPosts4.every((p) => {
      const n = p.content.trim().split(/\s+/).filter(Boolean).length;
      return n >= 600 && n <= 800 && !!p.contentZh && p.tags.length >= 2;
    })).toBe(true);
  });
});
