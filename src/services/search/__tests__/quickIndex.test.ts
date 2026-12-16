import { describe, expect, it } from 'vitest';
import type { Article } from '../../../types';
import {
  getFeaturedQuickResults,
  getQuickSearchStats,
  getQuickSpellCandidates,
  searchQuickIndex,
  type QuickSearchSources,
} from '../quickIndex';

function makeArticle(index: number, overrides: Partial<Article> = {}): Article {
  return {
    id: `a${index}`,
    title: `Article ${index}`,
    titleZh: `文章 ${index}`,
    contentEn: `English body ${index} about learning`,
    contentZh: `中文正文 ${index} 关于学习`,
    level: 'junior',
    category: 'essay',
    author: 'Author',
    wordCount: 120,
    difficulty: 2,
    createdAt: '2024-01-01',
    ...overrides,
  };
}

function makeSources(): QuickSearchSources {
  return {
    articles: [
      makeArticle(1, { titleZh: 'Alpha 文章', contentEn: 'Nothing special here' }),
      ...Array.from({ length: 6 }, (_, i) =>
        makeArticle(i + 2, { titleZh: `Extra ${i}`, contentEn: `English body alpha practice ${i}` }),
      ),
      makeArticle(99, { title: 'Deep Match', titleZh: '深度匹配', contentEn: 'contains beta keyword', contentZh: '' }),
    ],
    grammar: [
      { id: 'g1', title: 'Present Simple', titleZh: 'Alpha 语法', content: 'Alpha grammar rule', level: 'junior', category: 'Tense' },
      ...Array.from({ length: 6 }, (_, i) => ({
        id: `gx${i}`,
        title: `Grammar ${i}`,
        titleZh: `语法 ${i}`,
        content: 'filler grammar content',
        level: 'junior',
        category: 'Tense',
      })),
    ],
    courses: [
      { id: 'c1-u1', title: 'Hello', titleZh: '你好', en: 'alpha conversation', zh: '中文对话' },
      { id: 'c1-u2', title: 'Bye', titleZh: '再见', en: 'goodbye', zh: 'beta 对话中文' },
    ],
    exams: {
      papers: [
        ['p1', 'Exam One', '试卷一'],
        ['p2', 'Exam Two', '试卷二'],
      ],
      questions: [
        [0, 'q1', 'What does alpha mean?', 'alpha 是什么意思？'],
        [1, 'q2', 'Choose the beta word', '选择 beta 单词'],
      ],
    },
    quiz: [
      { id: 'z1', word: 'alpha', correctAnswer: '阿尔法', phonetic: '/ˈælfə/' },
      { id: 'z2', word: 'beta', correctAnswer: '贝塔', phonetic: '' },
    ],
  };
}

describe('searchQuickIndex', () => {
  it('filters each domain with the original ordering and 5-hit cap', () => {
    const sources = makeSources();
    const results = searchQuickIndex(sources, 'alpha');

    const byType = (type: string) => results.filter((r) => r.type === type);
    expect(byType('article')).toHaveLength(5);
    expect(byType('article')[0]).toMatchObject({
      type: 'article',
      id: 'a1',
      title: 'Article 1',
      titleZh: 'Alpha 文章',
      matchField: 'title',
    });
    expect(byType('grammar')[0]).toMatchObject({ id: 'g1', matchField: 'title' });
    expect(byType('course')[0]).toMatchObject({ id: 'c1-u1', matchField: 'content' });
    expect(byType('exam')[0]).toMatchObject({
      id: 'p1-q1',
      title: 'Exam One',
      titleZh: '试卷一',
      content: 'alpha 是什么意思？',
      matchField: 'title',
    });
    expect(byType('quiz')[0]).toMatchObject({
      id: 'z1',
      title: 'alpha',
      titleZh: '阿尔法',
      content: '音标: /ˈælfə/',
      matchField: 'title',
    });
    // Domain ordering: articles -> grammar -> courses -> exams -> quiz
    expect(results.map((r) => r.type)).toEqual([
      'article', 'article', 'article', 'article', 'article',
      'grammar',
      'course',
      'exam',
      'quiz',
    ]);
  });

  it('matches English and Chinese content, falls back to English display when zh is empty', () => {
    const sources = makeSources();

    const deep = searchQuickIndex(sources, 'beta');
    expect(deep.find((r) => r.type === 'article')).toMatchObject({
      id: 'a99',
      titleZh: '深度匹配',
      content: 'contains beta keyword',
      matchField: 'content',
    });
    expect(deep.find((r) => r.type === 'course')).toMatchObject({ id: 'c1-u2', matchField: 'content' });
    expect(deep.find((r) => r.type === 'exam')).toMatchObject({ id: 'p2-q2', matchField: 'title' });
    expect(deep.find((r) => r.type === 'quiz')).toMatchObject({ id: 'z2', content: '贝塔', matchField: 'title' });

    expect(searchQuickIndex(sources, '深度')).toHaveLength(1);
    expect(searchQuickIndex(sources, '不存在')).toEqual([]);
  });

  it('caches results per query and exposes stats, spell candidates and featured rows', () => {
    const sources = makeSources();
    const first = searchQuickIndex(sources, 'alpha');
    expect(searchQuickIndex(sources, 'alpha')).toBe(first);

    expect(getQuickSearchStats(sources)).toEqual({
      articles: 8,
      grammar: 7,
      courses: 2,
      exams: 2,
      examQuestions: 2,
      quiz: 2,
    });

    const candidates = getQuickSpellCandidates(sources);
    expect(candidates.length).toBeGreaterThan(0);
    expect(candidates).toContain('Present Simple');
    expect(candidates.every((c) => /^[a-zA-Z][a-zA-Z\s'-]*$/.test(c) && c.length <= 30)).toBe(true);

    const featured = getFeaturedQuickResults(sources);
    expect(featured).toHaveLength(10);
    expect(featured.map((r) => r.type)).toEqual([
      'article', 'article', 'grammar', 'grammar', 'course', 'course', 'exam', 'exam', 'quiz', 'quiz',
    ]);
    expect(featured[6]).toMatchObject({ id: 'p1-q1', type: 'exam' });
  });
});
