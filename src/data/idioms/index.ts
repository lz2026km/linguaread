import { academicIdioms300 } from './academic-300';
import { businessIdioms } from './business-idioms';
import { everydayIdioms500 } from './everyday-500';
import { expandedIdioms as expandedIdioms1000 } from './expanded-1000';
import { expandedIdioms as expandedIdioms2000 } from './expanded-2000';
import { idiomStories } from './idiom-stories';
import { modernSlang500 } from './modern-slang-500';
import { regionalBritish300 } from './regional-british-300';
import { sportsIdioms } from './sports-idioms';
import { megaIdioms } from './mega-idioms';
import { megaIdioms2 } from './mega-idioms-2';
import { megaIdioms3 } from './mega-idioms-3';
import { megaIdioms4 } from './mega-idioms-4';
import { megaIdioms5 } from './mega-idioms-5';
import { megaIdioms6 } from './mega-idioms-6';

export interface AggregatedIdiom {
  key: string;
  idiom: string;
  meaning: string;
  meaningZh?: string;
  example: string;
  exampleZh?: string;
  category: string;
  origin?: string;
  register?: string;
  l1Equivalent?: string;
}

// Seventy fragmented source categories are consolidated to twelve canonical
// labels so filters stay useful regardless of which dataset an idiom came from.
const CATEGORY_GROUPS: Record<string, string[]> = {
  academic: ['academic', 'wisdom', 'knowledge', 'correctness', 'skepticism', 'education'],
  business: ['business', 'money', 'work', 'success', 'decision', 'progress', 'action', 'responsibility', 'risk', 'control', 'skill', 'time'],
  everyday: ['everyday', 'common', 'fortune', 'misfortune', 'frequency', 'postponement', 'experience', 'adaptability', 'change'],
  slang: ['slang', 'modern', 'informal'],
  regional: ['british', 'regional', 'australian', 'american'],
  story: ['story', 'karma', 'secrets'],
  sports: ['sports', 'game', 'competition'],
  emotions: ['emotions', 'courage', 'caution', 'trust', 'optimism', 'effort', 'attitude', 'agreement', 'understanding', 'mistake', 'restraint', 'nervousness', 'regret', 'discomfort', 'recovery', 'uncertainty', 'patience', 'alertness', 'affection', 'death', 'energy', 'humor', 'flattery', 'challenge', 'weakness', 'comfort', 'happiness'],
  nature: ['nature', 'weather', 'animals', 'food', 'body', 'rest', 'health'],
  communication: ['communication', 'conversation', 'encouragement', 'good luck', 'advice'],
};
const CANONICAL_CATEGORIES = ['academic', 'business', 'everyday', 'slang', 'regional', 'story', 'sports', 'emotions', 'nature', 'communication', 'work', 'other'];

interface LooseEntry {
  id?: string | number;
  phrase?: string;
  idiom?: string;
  meaning: string;
  meaningZh?: string;
  example: string;
  exampleZh?: string;
  category?: string;
  origin?: string;
  register?: string;
  l1Equivalent?: string;
}

export function canonicalIdiomCategory(raw: string): string {
  if (CANONICAL_CATEGORIES.includes(raw)) return raw;
  for (const [canonical, names] of Object.entries(CATEGORY_GROUPS)) {
    if (names.includes(raw)) return canonical;
  }
  return 'other';
}

const normalize = (
  source: string,
  entries: LooseEntry[],
  getCategory: (entry: LooseEntry) => string,
  phraseKey: 'phrase' | 'idiom' = 'phrase',
): AggregatedIdiom[] =>
  entries.map((entry, index) => ({
    key: `${source}-${entry.id ?? index + 1}`,
    idiom: entry[phraseKey] as string,
    meaning: entry.meaning,
    meaningZh: entry.meaningZh,
    example: entry.example,
    exampleZh: entry.exampleZh,
    category: canonicalIdiomCategory(getCategory(entry)),
    origin: entry.origin,
    register: entry.register,
    l1Equivalent: entry.l1Equivalent,
  }));

const rawAggregatedIdioms: AggregatedIdiom[] = [
  ...normalize('acad', academicIdioms300, () => 'academic'),
  ...normalize('biz', businessIdioms, (e) => e.category || 'business'),
  ...normalize('every', everydayIdioms500, (e) => e.category || 'common'),
  ...normalize('exp1', expandedIdioms1000, (e) => e.category || 'common'),
  ...normalize('exp2', expandedIdioms2000, (e) => e.category || 'common'),
  ...normalize('story', idiomStories, () => 'story', 'idiom'),
  ...normalize('slang', modernSlang500, () => 'slang'),
  ...normalize('brit', regionalBritish300, () => 'british'),
  ...normalize('sports', sportsIdioms, (e) => e.category || 'sports'),
  ...normalize('mega', megaIdioms, (e) => e.category || 'common'),
  ...normalize('mega2', megaIdioms2 as unknown as LooseEntry[], (e) => e.category || 'everyday'),
  ...normalize('mega3', megaIdioms3 as unknown as LooseEntry[], (e) => e.category || 'everyday'),
  ...normalize('mega4', megaIdioms4 as unknown as LooseEntry[], (e) => e.category || 'everyday'),
  ...normalize('mega5', megaIdioms5 as unknown as LooseEntry[], (e) => e.category || 'everyday'),
  ...normalize('mega6', megaIdioms6 as unknown as LooseEntry[], (e) => e.category || 'everyday'),
];

// 汇总 src/data/idioms/ 下此前未被引用的 9 个习语数据集，并按规范化短语去重
// （大小写/空格不敏感；重复时保留释义+例句信息更完整的一条）
export const aggregatedIdioms: AggregatedIdiom[] = (() => {
  const infoLength = (i: AggregatedIdiom): number =>
    (i.meaning || '').length + (i.meaningZh || '').length +
    (i.example || '').length + (i.exampleZh || '').length;
  const byPhrase = new Map<string, AggregatedIdiom>();
  const result: AggregatedIdiom[] = [];
  for (const item of rawAggregatedIdioms) {
    const key = (item.idiom || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!key) {
      result.push(item);
      continue;
    }
    const existing = byPhrase.get(key);
    if (!existing) {
      byPhrase.set(key, item);
      result.push(item);
    } else if (infoLength(item) > infoLength(existing)) {
      const idx = result.indexOf(existing);
      if (idx !== -1) result[idx] = item;
      byPhrase.set(key, item);
    }
  }
  return result;
})();

export { academicIdioms300, businessIdioms, everydayIdioms500, expandedIdioms1000, expandedIdioms2000, idiomStories, modernSlang500, regionalBritish300, sportsIdioms, megaIdioms, megaIdioms2, megaIdioms4, megaIdioms5, megaIdioms6 };
