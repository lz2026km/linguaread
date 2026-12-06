/**
 * Lightweight home-page digest.
 *
 * HomePage only needs counts and a handful of preview rows from the content
 * corpora. Importing the corpora statically pulled tens of megabytes into the
 * home route closure, so this module loads them on demand (after first paint)
 * and reduces them to a tiny serialisable digest.
 */
export interface HomeDigestExamLevel {
  id: string;
  name: string;
  color: string;
  count: number;
}

export interface HomeDigestCoursePreview {
  id: string;
  titleZh: string;
  level: string;
  unitCount: number;
}

export interface HomeDigest {
  articleCount: number;
  articleCountByLevel: Record<string, number>;
  courseCount: number;
  coursePreview: HomeDigestCoursePreview[];
  examLevels: HomeDigestExamLevel[];
  quote: { text: string; author: string } | null;
  idiom: { phrase: string; meaning: string } | null;
}

let digestPromise: Promise<HomeDigest> | null = null;

async function buildDigest(): Promise<HomeDigest> {
  const [
    { articles },
    { courses },
    { exams, getExamLevels },
    { dailyQuotes },
    { idioms },
  ] = await Promise.all([
    import('../../data/articles'),
    import('../../data/courses'),
    import('../../data/exams'),
    import('../../data/dailyQuotes'),
    import('../../data/idioms'),
  ]);

  const articleCountByLevel: Record<string, number> = {};
  for (const article of articles) {
    const level = article.level || 'all';
    articleCountByLevel[level] = (articleCountByLevel[level] || 0) + 1;
  }

  const levels = getExamLevels();
  const examLevels: HomeDigestExamLevel[] = levels.map((level) => ({
    id: level.id,
    name: level.name,
    color: level.color,
    count: exams.filter((exam) => exam.level === level.id).length,
  }));

  const todayDate = new Date().getDate();
  const quote = dailyQuotes.length > 0 ? dailyQuotes[todayDate % dailyQuotes.length] : null;
  const idiom = idioms.length > 0 ? idioms[todayDate % idioms.length] : null;

  return {
    articleCount: articles.length,
    articleCountByLevel,
    courseCount: courses.length,
    coursePreview: courses.slice(0, 4).map((course) => ({
      id: course.id,
      titleZh: course.titleZh,
      level: course.level,
      unitCount: course.units.length,
    })),
    examLevels,
    quote: quote ? { text: quote.text, author: quote.author } : null,
    idiom: idiom ? { phrase: idiom.phrase, meaning: idiom.meaning } : null,
  };
}

/** Memoised digest loader; concurrent callers share one in-flight import. */
export function loadHomeDigest(): Promise<HomeDigest> {
  if (!digestPromise) {
    digestPromise = buildDigest().catch((error) => {
      digestPromise = null;
      throw error;
    });
  }
  return digestPromise;
}

/** Test/data-import hook: force the next call to re-read the corpora. */
export function clearHomeDigest(): void {
  digestPromise = null;
}
