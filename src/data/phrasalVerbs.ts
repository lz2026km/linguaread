import { phrasalVerbs } from './phrasal-verbs';
import { phrasalVerbsV7 } from './phrasal-verbs-v7';
import { expandedPhrasalVerbs } from './phrasal-verb-expanded';

export interface MergedPhrasalVerb {
  id: string;
  verb: string;
  meaning: string;
  meaningZh: string;
  example: string;
  exampleZh: string;
  level: string;
  category: string;
}

const basePhrasalVerbIds = new Set(phrasalVerbs.map((p) => p.id));

const phrasalVerbsV7Merged: MergedPhrasalVerb[] = phrasalVerbsV7.map((p, i) => ({
  id: `pv-v7-${String(i + 1).padStart(3, '0')}`,
  verb: p.verb,
  meaning: p.meaning,
  meaningZh: p.meaningZh,
  example: p.example,
  exampleZh: p.exampleZh,
  level: p.formality,
  category: p.category,
}));

const expandedPhrasalVerbsMerged: MergedPhrasalVerb[] = expandedPhrasalVerbs.map((p) => ({
  ...p,
  id: basePhrasalVerbIds.has(p.id) ? `pv-exp-${p.id}` : p.id,
  category: 'general',
}));

export const allPhrasalVerbs: MergedPhrasalVerb[] = [
  ...phrasalVerbs,
  ...phrasalVerbsV7Merged,
  ...expandedPhrasalVerbsMerged,
];

export function getAllPhrasalVerbs(): MergedPhrasalVerb[] {
  const seen = new Set<string>();
  return allPhrasalVerbs.filter((v) => {
    if (seen.has(v.id)) return false;
    seen.add(v.id);
    return true;
  });
}
