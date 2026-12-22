import { memoize, shuffleArray } from '../../utils/dedupe';

export { coreVocabulary } from './core-1000';
export type { VocabularyEntry } from './core-1000';
export { megaCoreVocabulary } from './mega-core';
export { megaCoreVocabulary2 } from './mega-core-2';
export type { MegaCoreVocabularyEntry2 } from './mega-core-2';
export { megaCoreVocabulary3 } from './mega-core-3';
export { megaCoreVocabulary4 } from './mega-core-4';
export { megaCoreVocabulary5 } from './mega-core-5';
export type { MegaCoreVocabularyEntry5 } from './mega-core-5';
export { megaCoreVocabulary6 } from './mega-core-6';
export type { MegaCoreVocabularyEntry6 } from './mega-core-6';
export { megaVocab6 } from './mega-vocab-6';
export type { MegaVocab6Entry } from './mega-vocab-6';
export { assignCefr, levelFromFrequency, withAssignedCefr } from './assignCefr';
export { advancedVocabulary } from './advanced-2000';
export type { AdvancedVocabularyEntry } from './advanced-2000';
export { businessVocabulary } from './business-1000';
export { academicVocabulary } from './academic-1000';
export { conversationalVocabulary } from './conversational-1000';
export { financeVocabulary } from './finance-1000';
export { legalVocabulary } from './legal-1000';
export { medicalVocabulary } from './medical-1000';
export { techVocabulary1000 as techVocabulary } from './tech-1000';
export { philosophyVocabulary } from './philosophy-500';
export { humanitiesVocabulary } from './humanities-1000';
export { naturalSciencesVocabulary } from './natural-sciences-1000';
export { socialSciencesVocabulary } from './social-sciences-1000';
export { creativeArtsVocabulary } from './creative-arts-1500';
export { businessAdvancedVocab } from './business-1500';
export { academicAdvancedVocabulary } from './academic-1500';
export { conversationalAdvancedVocabulary } from './conversational-1500';
export { creativeArtsVocabulary400 } from './creative-arts-400';
export { emergingTechVocabulary } from './emerging-tech-400';
export { globalAffairsVocabulary } from './global-affairs-400';
export { healthWellnessVocabulary } from './health-wellness-400';
export { scienceResearchVocabulary } from './science-research-400';
export { historyVocabulary } from './history-500';
export { financeVocabulary500 } from './finance-500';
export { legalVocabulary500 } from './legal-500';
export { medicalVocabulary500 } from './medical-500';
export { generalExpansion1 } from './general-expansion-1';
export { generalExpansion2 } from './general-expansion-2';
export { greAdvancedVocabulary } from './gre-advanced';
export { greEssentialVocab } from './gre-essential';
export { legalAdvancedVocab } from './legal-advanced';
export { medicalAdvancedVocab } from './medical-advanced';
export { satAdvancedVocabulary } from './sat-advanced';
export { satEssentialVocab } from './sat-essential';
export { toeflAdvancedVocabulary } from './toefl-advanced';
export { toeflEssentialVocab } from './toefl-essential';

import { coreVocabulary, VocabularyEntry } from './core-1000';
import { megaCoreVocabulary } from './mega-core';
import { megaCoreVocabulary2 } from './mega-core-2';
import { megaCoreVocabulary3 } from './mega-core-3';
import { megaCoreVocabulary4 } from './mega-core-4';
import { megaCoreVocabulary5 } from './mega-core-5';
import { megaCoreVocabulary6 } from './mega-core-6';
import { megaVocab6 } from './mega-vocab-6';
import { withAssignedCefr } from './assignCefr';
import { backfillVocabularyFrequency, ensureUniqueDefinitions, rewriteTemplatedDefinition, rewriteTemplatedExample, stripExampleEchoTail } from './vocabularyQualityFix';
import { applyVocabularyOverrides } from './qualityOverrides';
import { applyDefinitionOverrides } from './definitionOverrides';
import { advancedVocabulary, AdvancedVocabularyEntry } from './advanced-2000';
import { businessVocabulary } from './business-1000';
import { academicVocabulary } from './academic-1000';
import { conversationalVocabulary } from './conversational-1000';
import { financeVocabulary } from './finance-1000';
import { legalVocabulary } from './legal-1000';
import { medicalVocabulary } from './medical-1000';
import { techVocabulary1000 as techVocabulary } from './tech-1000';
import { philosophyVocabulary } from './philosophy-500';
import { humanitiesVocabulary } from './humanities-1000';
import { naturalSciencesVocabulary } from './natural-sciences-1000';
import { socialSciencesVocabulary } from './social-sciences-1000';
import { creativeArtsVocabulary } from './creative-arts-1500';
import { businessAdvancedVocab } from './business-1500';
import { academicAdvancedVocabulary } from './academic-1500';
import { conversationalAdvancedVocabulary } from './conversational-1500';
import { creativeArtsVocabulary400 } from './creative-arts-400';
import { emergingTechVocabulary } from './emerging-tech-400';
import { globalAffairsVocabulary } from './global-affairs-400';
import { healthWellnessVocabulary } from './health-wellness-400';
import { scienceResearchVocabulary } from './science-research-400';
import { historyVocabulary } from './history-500';
import { financeVocabulary500 } from './finance-500';
import { legalVocabulary500 } from './legal-500';
import { medicalVocabulary500 } from './medical-500';
import { generalExpansion1 } from './general-expansion-1';
import { generalExpansion2 } from './general-expansion-2';
import { greAdvancedVocabulary } from './gre-advanced';
import { greEssentialVocab } from './gre-essential';
import { legalAdvancedVocab } from './legal-advanced';
import { medicalAdvancedVocab } from './medical-advanced';
import { satAdvancedVocabulary } from './sat-advanced';
import { satEssentialVocab } from './sat-essential';
import { toeflAdvancedVocabulary } from './toefl-advanced';
import { toeflEssentialVocab } from './toefl-essential';

// gre-advanced / sat-advanced 与原 id 空间冲突，确定性重编号以保留全部词条
const greAdvancedRenumbered = greAdvancedVocabulary.map((v, i) => ({
  ...v,
  id: `greadv${String(i + 1).padStart(3, '0')}`,
}));
const satAdvancedRenumbered = satAdvancedVocabulary.map((v, i) => ({
  ...v,
  id: `satadv${String(i + 1).padStart(3, '0')}`,
}));

// The corpus merges ~40 datasets with incompatible shapes (some omit `level`
// or `frequency`). A single `any` keeps the published type stable for callers
// that read dataset-specific fields without a narrowing step.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AllVocabularyEntry = VocabularyEntry | AdvancedVocabularyEntry | any;

const tagged = <T extends object>(entries: T[], category: string): Array<T & { category?: string }> =>
  entries.map((entry) => {
    const record = entry as T & { category?: string };
    return record.category ? record : { ...record, category };
  });

function buildAllVocabulary(): AllVocabularyEntry[] {
  const merged: AllVocabularyEntry[] = [
    ...tagged(coreVocabulary, 'core'),
    ...tagged(megaCoreVocabulary, 'core'),
    ...tagged(megaCoreVocabulary2, 'core'),
    ...tagged(megaCoreVocabulary3, 'core'),
    ...tagged(megaCoreVocabulary4, 'core'),
    ...tagged(megaCoreVocabulary5, 'core'),
    ...tagged(megaCoreVocabulary6, 'core'),
    ...tagged(megaVocab6, 'general'),
    ...tagged(advancedVocabulary, 'advanced'),
    ...tagged(businessVocabulary, 'business'),
    ...tagged(businessAdvancedVocab, 'business'),
    ...tagged(academicVocabulary, 'academic'),
    ...tagged(academicAdvancedVocabulary, 'academic'),
    ...tagged(conversationalVocabulary, 'conversational'),
    ...tagged(conversationalAdvancedVocabulary, 'conversational'),
    ...tagged(financeVocabulary, 'finance'),
    ...tagged(financeVocabulary500, 'finance'),
    ...tagged(legalVocabulary, 'legal'),
    ...tagged(legalVocabulary500, 'legal'),
    ...tagged(medicalVocabulary, 'medical'),
    ...tagged(medicalVocabulary500, 'medical'),
    ...tagged(techVocabulary, 'tech'),
    ...tagged(emergingTechVocabulary, 'tech'),
    ...tagged(philosophyVocabulary, 'philosophy'),
    ...tagged(historyVocabulary, 'humanities'),
    ...tagged(humanitiesVocabulary, 'humanities'),
    ...tagged(naturalSciencesVocabulary, 'natural-sciences'),
    ...tagged(socialSciencesVocabulary, 'social-sciences'),
    ...tagged(globalAffairsVocabulary, 'global-affairs'),
    ...tagged(scienceResearchVocabulary, 'natural-sciences'),
    ...tagged(healthWellnessVocabulary, 'health'),
    ...tagged(creativeArtsVocabulary, 'creative-arts'),
    ...tagged(creativeArtsVocabulary400, 'creative-arts'),
    ...tagged(generalExpansion1, 'general'),
    ...tagged(generalExpansion2, 'general'),
    ...tagged(greAdvancedRenumbered, 'advanced'),
    ...tagged(greEssentialVocab, 'advanced'),
    ...tagged(legalAdvancedVocab, 'legal'),
    ...tagged(medicalAdvancedVocab, 'medical'),
    ...tagged(satAdvancedRenumbered, 'advanced'),
    ...tagged(satEssentialVocab, 'advanced'),
    ...tagged(toeflAdvancedVocabulary, 'advanced'),
    ...tagged(toeflEssentialVocab, 'advanced'),
  ];
  // 1) 按 id 去重（保留首次出现）
  const byId = new Map<string, AllVocabularyEntry>();
  const noId: AllVocabularyEntry[] = [];
  for (const v of merged) {
    if (!v || typeof v.id !== 'string') {
      noId.push(v);
      continue;
    }
    if (!byId.has(v.id)) byId.set(v.id, v);
  }
  const afterIdDedupe = [...byId.values(), ...noId];

  // 2) 按规范化 word 去重（大小写不敏感），保留释义最长的词条
  const defLength = (v: AllVocabularyEntry): number =>
    ((v.definition || '') as string).length + ((v.definitionZh || '') as string).length;
  const byWord = new Map<string, AllVocabularyEntry>();
  const result: AllVocabularyEntry[] = [];
  for (const v of afterIdDedupe) {
    const word = typeof v.word === 'string' ? v.word.trim().toLowerCase() : '';
    if (!word) {
      result.push(v);
      continue;
    }
    const existing = byWord.get(word);
    if (!existing) {
      byWord.set(word, v);
      result.push(v);
    } else if (defLength(v) > defLength(existing)) {
      const idx = result.indexOf(existing);
      if (idx !== -1) result[idx] = v;
      byWord.set(word, v);
    }
  }
  // 3) Repair legacy levels (missing levels and the invalid "senior" stage)
  // deterministically at aggregation time, so the source files stay untouched.
  // 4) Repair definitions first, then examples, so an example frame can quote
  // the repaired definition rather than the old template.
  // 5) Apply the authored example / Chinese-gloss overrides.
  // 6) Drop example-echo tails (including the uniqueness suffix) and finally
  // apply the authored definition repairs, which are the last word.
  return ensureUniqueDefinitions(
    withAssignedCefr(result)
      .map(backfillVocabularyFrequency)
      .map(rewriteTemplatedDefinition)
      .map(rewriteTemplatedExample)
      .map(applyVocabularyOverrides)
  ).map(stripExampleEchoTail).map(applyDefinitionOverrides);
}

// The merged corpus is large and every page asks for it, so the result is
// memoised; Map-based de-duplication above keeps the first pass linear.
export const getAllVocabulary = memoize(buildAllVocabulary);

export function clearVocabularyCache(): void {
  getAllVocabulary.clear();
}

export function getVocabularyByCategory(category: string): AllVocabularyEntry[] {
  switch (category) {
    case 'business': return businessVocabulary;
    case 'academic': return academicVocabulary;
    case 'conversational': return conversationalVocabulary;
    case 'finance': return financeVocabulary;
    case 'legal': return legalVocabulary;
    case 'medical': return medicalVocabulary;
    case 'tech': return techVocabulary;
    case 'philosophy': return philosophyVocabulary;
    case 'humanities': return humanitiesVocabulary;
    case 'natural-sciences': return naturalSciencesVocabulary;
    case 'social-sciences': return socialSciencesVocabulary;
    case 'creative-arts': return creativeArtsVocabulary;
    case 'core': return coreVocabulary;
    case 'advanced': return advancedVocabulary;
    default: return getAllVocabulary();
  }
}

export function getVocabularyByLevel(level: string): AllVocabularyEntry[] {
  return getAllVocabulary().filter(v => v.level === level);
}

export function getVocabularyByPartOfSpeech(pos: string): AllVocabularyEntry[] {
  return getAllVocabulary().filter(v => v.partOfSpeech === pos);
}

export function searchVocabulary(query: string): AllVocabularyEntry[] {
  const q = query.toLowerCase();
  return getAllVocabulary().filter(v =>
    v.word.toLowerCase().includes(q) ||
    v.definition.toLowerCase().includes(q) ||
    v.definitionZh.includes(q)
  );
}

export function getVocabularyById(id: string): AllVocabularyEntry | undefined {
  return getAllVocabulary().find(v => v.id === id);
}

export function getRandomVocabulary(count: number): AllVocabularyEntry[] {
  const all = getAllVocabulary();
  const shuffled = shuffleArray(all);
  return shuffled.slice(0, count);
}

export function getVocabularyStats() {
  const all = getAllVocabulary();
  return {
    total: all.length,
    byLevel: {
      A1: all.filter(v => v.level === 'A1').length,
      A2: all.filter(v => v.level === 'A2').length,
      B1: all.filter(v => v.level === 'B1').length,
      B2: all.filter(v => v.level === 'B2').length,
      C1: all.filter(v => v.level === 'C1').length,
      C2: all.filter(v => v.level === 'C2').length,
    },
    byPartOfSpeech: {
      noun: all.filter(v => v.partOfSpeech === 'noun').length,
      verb: all.filter(v => v.partOfSpeech === 'verb').length,
      adjective: all.filter(v => v.partOfSpeech === 'adjective').length,
      adverb: all.filter(v => v.partOfSpeech === 'adverb').length,
      other: all.filter(v => !['noun', 'verb', 'adjective', 'adverb'].includes(v.partOfSpeech)).length,
    },
  };
}
