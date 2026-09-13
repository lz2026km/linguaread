export { coreVocabulary } from './core-1000';
export type { VocabularyEntry } from './core-1000';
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

import { coreVocabulary, VocabularyEntry } from './core-1000';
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

export type AllVocabularyEntry = VocabularyEntry | AdvancedVocabularyEntry | any;

export function getAllVocabulary(): AllVocabularyEntry[] {
  return [
    ...coreVocabulary,
    ...advancedVocabulary,
    ...businessVocabulary,
    ...businessAdvancedVocab,
    ...academicVocabulary,
    ...academicAdvancedVocabulary,
    ...conversationalVocabulary,
    ...conversationalAdvancedVocabulary,
    ...financeVocabulary,
    ...financeVocabulary500,
    ...legalVocabulary,
    ...legalVocabulary500,
    ...medicalVocabulary,
    ...medicalVocabulary500,
    ...techVocabulary,
    ...emergingTechVocabulary,
    ...philosophyVocabulary,
    ...historyVocabulary,
    ...humanitiesVocabulary,
    ...naturalSciencesVocabulary,
    ...socialSciencesVocabulary,
    ...globalAffairsVocabulary,
    ...scienceResearchVocabulary,
    ...healthWellnessVocabulary,
    ...creativeArtsVocabulary,
    ...creativeArtsVocabulary400,
    ...generalExpansion1,
    ...generalExpansion2,
  ];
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
  const shuffled = [...all].sort(() => Math.random() - 0.5);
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
