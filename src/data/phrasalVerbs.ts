import { phrasalVerbs } from './phrasal-verbs';
import { phrasalVerbsV7 } from './phrasal-verbs-v7';
import { expandedPhrasalVerbs } from './phrasal-verb-expanded';
import { megaPhrasalVerbs } from './mega-phrasal';
import { megaPhrasalVerbs2 } from './mega-phrasal-2';

export interface MergedPhrasalVerb {
  id: string;
  verb: string;
  meaning: string;
  meaningZh: string;
  example: string;
  exampleZh: string;
  /** CEFR level, always one of A1, A2, B1, B2, C1, C2. */
  level: string;
  /** Formality register, separated from the CEFR level. */
  register: 'formal' | 'informal' | 'neutral';
  category: string;
}

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const toCefr = (value: string): string => {
  const v = (value || '').trim().toUpperCase();
  if (CEFR_LEVELS.includes(v)) return v;
  // Former V7 data stored formality here; map it deterministically to CEFR.
  if (v === 'FORMAL') return 'C1';
  if (v === 'INFORMAL') return 'B1';
  return 'A2';
};
const toRegister = (value: string): 'formal' | 'informal' | 'neutral' => {
  const v = (value || '').trim().toLowerCase();
  return v === 'formal' || v === 'informal' ? v : 'neutral';
};

const basePhrasalVerbIds = new Set(phrasalVerbs.map((p) => p.id));

const basePhrasalVerbsMerged: MergedPhrasalVerb[] = phrasalVerbs.map((p) => ({
  ...p,
  level: toCefr(p.level),
  register: toRegister(p.level),
}));

const phrasalVerbsV7Merged: MergedPhrasalVerb[] = phrasalVerbsV7.map((p, i) => ({
  id: `pv-v7-${String(i + 1).padStart(3, '0')}`,
  verb: p.verb,
  meaning: p.meaning,
  meaningZh: p.meaningZh,
  example: p.example,
  exampleZh: p.exampleZh,
  level: toCefr(p.formality),
  register: p.formality,
  category: p.category,
}));

const expandedPhrasalVerbsMerged: MergedPhrasalVerb[] = expandedPhrasalVerbs.map((p) => ({
  ...p,
  id: basePhrasalVerbIds.has(p.id) ? `pv-exp-${p.id}` : p.id,
  level: toCefr(p.level),
  register: toRegister(p.level),
  category: 'general',
}));

export const allPhrasalVerbs: MergedPhrasalVerb[] = [
  ...basePhrasalVerbsMerged,
  ...phrasalVerbsV7Merged,
  ...expandedPhrasalVerbsMerged,
  ...megaPhrasalVerbs,
  ...megaPhrasalVerbs2,
];

export function getAllPhrasalVerbs(): MergedPhrasalVerb[] {
  const seen = new Set<string>();
  return allPhrasalVerbs.filter((v) => {
    if (seen.has(v.id)) return false;
    seen.add(v.id);
    return true;
  });
}
