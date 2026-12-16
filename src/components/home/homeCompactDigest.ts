import { homeDigestData } from '../../data/generated/homeDigest';
import type { HomeDigest } from '../../services/home/homeDigest';

/**
 * Home digest backed by the build-time compact index.
 *
 * The previous loader dynamically imported articles/courses/exams/quotes/idioms
 * (tens of MB) after first paint. The compact digest carries the same counts,
 * course preview, exam levels and the day's quote/idiom without touching the
 * heavy content banks.
 */
let cachedDigest: HomeDigest | null = null;

export function getCompactHomeDigest(): HomeDigest {
  if (cachedDigest) return cachedDigest;

  const todayDate = new Date().getDate();
  const quote =
    homeDigestData.quotes.length > 0 ? homeDigestData.quotes[todayDate % homeDigestData.quotes.length] : null;
  const idiom =
    homeDigestData.idioms.length > 0 ? homeDigestData.idioms[todayDate % homeDigestData.idioms.length] : null;

  cachedDigest = {
    articleCount: homeDigestData.articleCount,
    articleCountByLevel: homeDigestData.articleCountByLevel,
    courseCount: homeDigestData.courseCount,
    coursePreview: homeDigestData.coursePreview,
    examLevels: homeDigestData.examLevels,
    quote: quote ? { text: quote.text, author: quote.author } : null,
    idiom: idiom ? { phrase: idiom.phrase, meaning: idiom.meaning } : null,
  };
  return cachedDigest;
}

export default getCompactHomeDigest;
