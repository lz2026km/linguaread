import { phrasalVerbs } from './phrasal-verbs';
import { phrasalVerbsV7 } from './phrasal-verbs-v7';
import { expandedPhrasalVerbs } from './phrasal-verb-expanded';
import { megaPhrasalVerbs } from './mega-phrasal';
import { megaPhrasalVerbs2 } from './mega-phrasal-2';
import { megaPhrasalVerbs3 } from './mega-phrasal-3';
import { megaPhrasalVerbs4 } from './mega-phrasal-4';
import { megaPhrasalVerbs5 } from './mega-phrasal-5';
import { megaPhrasalVerbs6 } from './mega-phrasal-6';
import { megaPhrasalVerbs7 } from './mega-phrasal-7';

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

const mergedPhrasalVerbs: MergedPhrasalVerb[] = [
  ...basePhrasalVerbsMerged,
  ...phrasalVerbsV7Merged,
  ...expandedPhrasalVerbsMerged,
  ...megaPhrasalVerbs,
  ...megaPhrasalVerbs2,
];

// One entry per verb: the legacy banks repeated the same verb with near-identical
// senses, so the richest entry wins and the duplicates are dropped.
const byVerb = new Map<string, MergedPhrasalVerb>();
for (const entry of mergedPhrasalVerbs) {
  const key = entry.verb.trim().toLowerCase();
  const current = byVerb.get(key);
  if (!current || entry.meaning.length + entry.example.length > current.meaning.length + current.example.length) {
    byVerb.set(key, entry);
  }
}

export const allPhrasalVerbs: MergedPhrasalVerb[] = (() => {
  const seen = new Set([...byVerb.keys(), ...megaPhrasalVerbs3.map((v) => v.verb.trim().toLowerCase())]);
  const extra: MergedPhrasalVerb[] = [];
  [...megaPhrasalVerbs4, ...megaPhrasalVerbs5].forEach((entry, index) => {
    const key = entry.verb.trim().toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    extra.push({
      id: `pv-m4-${String(index + 1).padStart(4, '0')}`,
      verb: entry.verb,
      meaning: entry.meaning,
      meaningZh: entry.meaningZh,
      example: entry.example,
      exampleZh: entry.exampleZh,
      level: entry.level,
      register: entry.register,
      category: entry.category,
    });
  });
  // Workstream E: 200 further verbs, each with a distinct verb+particle pair.
  let m6Count = 0;
  megaPhrasalVerbs6.forEach((entry) => {
    const key = entry.verb.trim().toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    m6Count += 1;
    extra.push({
      id: `pv-m6-${String(m6Count).padStart(4, '0')}`,
      verb: entry.verb,
      meaning: entry.meaning,
      meaningZh: entry.meaningZh,
      example: entry.example,
      exampleZh: entry.exampleZh,
      level: entry.level,
      register: entry.register,
      category: entry.category,
    });
  });
  // Workstream (v7.1.45): 100 further phrasal verbs, ids pv-m7-0001..0100.
  let m7Count = 0;
  megaPhrasalVerbs7.forEach((entry) => {
    const key = entry.verb.trim().toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    m7Count += 1;
    extra.push({
      id: `pv-m7-${String(m7Count).padStart(4, '0')}`,
      verb: entry.verb,
      meaning: entry.meaning,
      meaningZh: entry.meaningZh,
      example: entry.example,
      exampleZh: entry.exampleZh,
      level: entry.level,
      register: entry.register,
      category: entry.category,
    });
  });
  return [...byVerb.values(), ...megaPhrasalVerbs3, ...extra];
})();

export function getAllPhrasalVerbs(): MergedPhrasalVerb[] {
  const seen = new Set<string>();
  return allPhrasalVerbs.filter((v) => {
    if (seen.has(v.id)) return false;
    seen.add(v.id);
    return true;
  });
}
