import { describe, expect, it } from 'vitest';
import { exams } from '../../exams';
import { megaExamPapers3 } from '../mega-exams-3';
import { megaUniqueExamPapers3 } from '../mega-unique-3';
import { examContentV8Stats } from '../examContentV8';
import { readingComprehensions } from '../../reading/readingComprehensions';
import { megaPassages3 } from '../../reading/mega-passages-3';
import { listeningLessons } from '../../listening/listeningLessons';
import { megaListeningLessons3 } from '../../listening/mega-lessons-3';
import { allPodcastShows, allPodcastEpisodes } from '../../podcasts';
import { videoList } from '../../mockVideos';
import { dailyQuotes } from '../../dailyQuotes';

const words = (s: string) => (String(s || '').match(/[A-Za-z0-9'’]+/g) || []).length;

describe('content workstream A', () => {
  it('dedupes and annotates every exam question', () => {
    const stats = examContentV8Stats(exams);
    console.log('exams', JSON.stringify(stats));
    expect(stats.questions).toBe(stats.unique);
    expect(stats.missing).toEqual({ optionsZh: 0, type: 0, skill: 0, difficulty: 0 });
    expect(exams.every((paper) => paper.questions.length > 0)).toBe(true);
    expect(exams.flatMap((p) => p.questions).every((q) => (q.optionsZh || []).length === (q.options || []).length)).toBe(true);
  });

  it('adds 110 exam-family papers and 1,000 extra unique questions', () => {
    expect(megaExamPapers3).toHaveLength(110);
    expect(megaExamPapers3.reduce((n, p) => n + p.questions.length, 0)).toBe(2200);
    expect(megaUniqueExamPapers3).toHaveLength(20);
    expect(megaUniqueExamPapers3.reduce((n, p) => n + p.questions.length, 0)).toBe(1000);
    const all = [...megaExamPapers3, ...megaUniqueExamPapers3].flatMap((p) => p.questions);
    expect(all.every((q) => q.optionsZh?.length === q.options.length && q.type && q.skill && q.difficulty && q.explanationZh)).toBe(true);
    expect(new Set(megaExamPapers3.map((p) => p.id)).size).toBe(110);
  });

  it('adds 120 reading passages with bilingual MCQs', () => {
    expect(megaPassages3).toHaveLength(120);
    expect(readingComprehensions.length).toBeGreaterThanOrEqual(660);
    expect(megaPassages3.every((p) => words(p.passage) >= 250 && p.wordCount === words(p.passage))).toBe(true);
    expect(megaPassages3.every((p) => p.questions.length === 5 && p.questions.every((q) => q.options.length === 4 && q.optionsZh.length === 4 && !!q.explanationZh && !!q.questionZh))).toBe(true);
    expect(megaPassages3.every((p) => (p.vocabulary || []).length > 0)).toBe(true);
  });

  it('adds 100 beginner listening lessons', () => {
    expect(megaListeningLessons3).toHaveLength(100);
    expect(listeningLessons.length).toBe(1200);
    expect(megaListeningLessons3.every((l) => words(l.transcript) >= 200 && l.questions.length >= 3 && l.segments.length > 0 && l.segments.every((s) => s.textZh) && String(l.audioUrl).startsWith('tts://en/'))).toBe(true);
  });

  it('gives every podcast show at least one episode', () => {
    expect(allPodcastShows).toHaveLength(300);
    expect(allPodcastEpisodes).toHaveLength(1000);
    expect(allPodcastShows.every((s) => s.recentEpisodes.length >= 1)).toBe(true);
    expect(allPodcastEpisodes.every((e) => !!e.titleZh && !!e.descriptionZh && !!e.level)).toBe(true);
  });

  it('gives every video a distinct URL and thumbnail', () => {
    expect(videoList).toHaveLength(100);
    expect(new Set(videoList.map((v) => v.videoUrl)).size).toBe(100);
    expect(new Set(videoList.map((v) => v.thumbnail)).size).toBe(100);
    expect(new Set(videoList.map((v) => v.id)).size).toBe(100);
  });

  it('replaces templated quote translations', () => {
    const templated = dailyQuotes.filter((q) => /^关于.*的一句话/.test(q.translationZh || ''));
    console.log('quotes', dailyQuotes.length, 'templated', templated.length);
    expect(templated).toHaveLength(0);
    expect(dailyQuotes.every((q) => !!q.translationZh)).toBe(true);
  });
});
