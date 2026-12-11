import { describe, it, expect } from 'vitest';
import { exams } from '../../exams';
import { megaExamPapers2 } from '../../mega-exams-2';
import { megaReadingPassages2 } from '../../reading/mega-passages-2';
import { readingComprehensions } from '../../reading/readingComprehensions';
import { megaListeningLessons2 } from '../../listening/mega-lessons-2';
import { listeningLessons } from '../../listening/listeningLessons';
import { megaCourseUnits2 } from '../../courses/mega-units-2';
import { courses } from '../../courses';
import { topicCorpus } from '../../courses/expanded/topic-corpus';
import { countWords } from '../../../utils/wordCount';

const wc = (s: string) => countWords(s);
const words = (s: string) => (s.match(/[A-Za-z]+/g) || []).length;

describe('content workstream B', () => {
  it('delivers and verifies all new content at runtime', () => {
    const units = courses.flatMap((c) => c.units);
    const report = {
      examPapers: exams.length,
      examQuestions: exams.reduce((n, p) => n + p.questions.length, 0),
      bundleItems: exams.filter((p) => p.isBundleItem).length,
      bundlePapers: exams.filter((p) => p.isBundlePaper).length,
      newExamPapers: megaExamPapers2.length,
      newExamQuestions: megaExamPapers2.reduce((n, p) => n + p.questions.length, 0),
      readingPassages: readingComprehensions.length,
      newReadingPassages: megaReadingPassages2.length,
      emptyExplanationZh: readingComprehensions.flatMap((r) => r.questions).filter((q) => !q.explanationZh.trim()).length,
      wordCountMismatch: readingComprehensions.filter((r) => r.wordCount !== wc(r.passage)).length,
      listeningLessons: listeningLessons.length,
      newListeningLessons: megaListeningLessons2.length,
      lessonsWithoutAudio: listeningLessons.filter((l) => !l.audioUrl).length,
      courses: courses.length,
      units: units.length,
      newCourseUnits: megaCourseUnits2.length,
      topicCorpusArticles: topicCorpus.length,
      boilerplateUnits: units.filter((u) => u.contentEn.includes('This unit combines theoretical understanding with practical application')).length,
      unitsWithoutExercises: units.filter((u) => !Array.isArray((u as { exercises?: unknown[] }).exercises) || (u as { exercises: unknown[] }).exercises.length < 3).length,
    };
    console.log(JSON.stringify(report, null, 2));

    expect(report.newExamPapers).toBe(315);
    expect(megaExamPapers2.every((p) => p.questions.length >= 10 && p.questions.length <= 20)).toBe(true);
    expect(megaExamPapers2.every((p) => p.questions.every((q) => words(q.explanation) >= 15 && q.explanation.includes('中文') && !!q.skill && !!q.difficulty && !!q.explanationZh))).toBe(true);

    expect(report.readingPassages).toBe(1300);
    expect(report.newReadingPassages).toBe(176);
    expect(report.emptyExplanationZh).toBe(0);
    expect(report.wordCountMismatch).toBe(0);
    expect(megaReadingPassages2.every((r) => r.wordCount >= 250 && r.wordCount <= 450 && r.questions.length === 5 && r.questions.every((q) => q.options.length === 4 && words(q.explanation) >= 15) && r.vocabulary!.length === 5 && r.fillInBlanks.length > 0 && r.matchPairs.length > 0 && !!r.passageZh)).toBe(true);

    expect(report.listeningLessons).toBe(1200);
    expect(report.newListeningLessons).toBe(186);
    expect(report.lessonsWithoutAudio).toBe(0);
    expect(megaListeningLessons2.every((l) => wc(l.transcript) >= 200 && wc(l.transcript) <= 350 && l.questions.length >= 3 && l.questions.length <= 5 && l.audioUrl.startsWith('tts://en/') && l.segments.length > 0 && !!l.transcriptZh)).toBe(true);

    expect(report.courses).toBe(41);
    expect(report.units).toBe(2050);
    expect(report.newCourseUnits).toBe(249);
    expect(report.boilerplateUnits).toBe(0);
    expect(report.unitsWithoutExercises).toBe(0);
    expect(megaCourseUnits2.every((u) => wc(u.contentEn) >= 500 && wc(u.contentEn) <= 900 && u.objectives.length >= 3 && u.vocabulary.length === 8 && !!u.grammarFocus && u.exercises.length === 5 && u.answerKey.length === 5)).toBe(true);
  });
});
