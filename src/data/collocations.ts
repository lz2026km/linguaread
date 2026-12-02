import { collocations1500, type CollocationEntry } from './collocations-1500';
import { collocations3000, type Collocation3000Entry } from './collocations-3000';
import { megaCollocations, type MegaCollocation } from './mega-collocations';

export interface AggregatedCollocation {
  id: string;
  collocation: string;
  collocationZh: string;
  definition?: string;
  definitionZh?: string;
  partOfSpeech: string;
  example: string;
  exampleZh: string;
  category: string;
}

const normalize = (entry: CollocationEntry | Collocation3000Entry | MegaCollocation): AggregatedCollocation => ({
  id: entry.id,
  collocation: entry.collocation,
  collocationZh: entry.collocationZh,
  definition: (entry as MegaCollocation).definition,
  definitionZh: (entry as MegaCollocation).definitionZh,
  partOfSpeech: entry.partOfSpeech,
  example: entry.example,
  exampleZh: entry.exampleZh,
  category: entry.category,
});

const rawCollocations: AggregatedCollocation[] = [
  ...collocations1500.map(normalize),
  ...collocations3000.map(normalize),
  ...megaCollocations.map(normalize),
];

// Deduplicate by normalized collocation pair (case/whitespace insensitive),
// keeping the entry that carries the richer bilingual definition.
export const allCollocations: AggregatedCollocation[] = (() => {
  const infoLength = (c: AggregatedCollocation): number =>
    (c.collocationZh || '').length + (c.definition || '').length +
    (c.definitionZh || '').length + (c.example || '').length + (c.exampleZh || '').length;
  const byPair = new Map<string, AggregatedCollocation>();
  const result: AggregatedCollocation[] = [];
  for (const item of rawCollocations) {
    const key = (item.collocation || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!key) {
      result.push(item);
      continue;
    }
    const existing = byPair.get(key);
    if (!existing) {
      byPair.set(key, item);
      result.push(item);
    } else if (infoLength(item) > infoLength(existing)) {
      const idx = result.indexOf(existing);
      if (idx !== -1) result[idx] = item;
      byPair.set(key, item);
    }
  }
  return result;
})();

export function getCollocationsByCategory(category: string): AggregatedCollocation[] {
  return category === 'all'
    ? allCollocations
    : allCollocations.filter(c => c.category === category);
}

export function getCollocationById(id: string): AggregatedCollocation | undefined {
  return allCollocations.find(c => c.id === id);
}

export { collocations1500, collocations3000, megaCollocations };
