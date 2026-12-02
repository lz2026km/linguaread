import { describe, it, expect } from 'vitest';
import { exams } from '../../exams';
import { megaOrphanExamPapers } from '../index';
import { megaExamPapers } from '../../mega-exams';
import { quizQuestions } from '../../quiz';
import { megaQuizQuestions } from '../../mega-quiz';
import { getAllTestPreps } from '../../testPrep/toefl';
import { megaTestPreps } from '../../testPrep/mega-testprep';
import { blogPosts } from '../../blog/posts';
import { megaBlogPosts } from '../../blog/mega-posts';
import { courses } from '../../courses';
import { megaCourseUnits } from '../../courses/mega-units';
import { collections } from '../../collections/collections';
import { dailyQuotes } from '../../dailyQuotes';
import { countries } from '../../countries';
import { ACHIEVEMENTS } from '../../achievements';
import { mockTutors } from '../../tutors/mockTutors';
import { allPodcastShows } from '../../podcasts/index';
import { allMockVideos, allMockLeaderboard } from '../../mockContent';
import { allOralScenarios } from '../../oral/index';

const wc = (s: string) => (s.match(/[A-Za-z0-9'’-]+/g) || []).length;

describe('content workstream C runtime counts', () => {
  it('reports every delivered count', () => {
    const allBlog = blogPosts;
    const stubLeft = allBlog.filter((p) => p.content.includes('Full article content about')).length;
    const shortStubs = allBlog.filter((p) => p.id.startsWith('post-') && wc(p.content) < 600).length;
    const longStubs = allBlog.filter((p) => p.id.startsWith('post-') && wc(p.content) > 900).length;
    const emptyZh = getAllTestPreps().flatMap((p) => p.sections).flatMap((s) => s.questions).filter((q) => !q.explanationZh.trim()).length;
    const missingQuizFields = megaQuizQuestions.filter((q) => !q.definition || !q.example || !q.explanation).length;
    const shortUnits = megaCourseUnits.filter((u) => wc(u.contentEn) < 500 || wc(u.contentEn) > 900).length;
    console.log(JSON.stringify({
      examPapers: exams.length,
      orphanExamPapers: megaOrphanExamPapers.length,
      megaExamPapers: megaExamPapers.length,
      megaExamQuestions: megaExamPapers.reduce((n, p) => n + p.questions.length, 0),
      quizQuestions: quizQuestions.length,
      megaQuizQuestions: megaQuizQuestions.length,
      testPreps: getAllTestPreps().length,
      megaTestPrepQuestions: megaTestPreps.reduce((n, p) => n + p.sections.reduce((m, s) => m + s.questions.length, 0), 0),
      emptyExplanationZh: emptyZh,
      blogPosts: allBlog.length,
      megaBlogPosts: megaBlogPosts.length,
      blogStubsLeft: stubLeft,
      shortOrLongOriginalPosts: shortStubs + longStubs,
      courses: courses.length,
      megaCourseUnits: megaCourseUnits.length,
      shortOrLongUnits: shortUnits,
      collections: collections.length,
      megaCollections: collections.filter((c) => c.id.startsWith('mega-col')).length,
      dailyQuotes: dailyQuotes.length,
      countries: countries.length,
      achievements: ACHIEVEMENTS.length,
      tutors: mockTutors.length,
      podcastShows: allPodcastShows.length,
      mockVideos: allMockVideos.length,
      leaderboardUsers: allMockLeaderboard.length,
      oralScenarios: allOralScenarios.length,
      missingQuizFields,
    }, null, 2));
    expect(stubLeft).toBe(0);
    expect(emptyZh).toBe(0);
    expect(missingQuizFields).toBe(0);
  });
});
