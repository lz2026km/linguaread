import { synonymsAntonyms } from '../../data/synonyms-antonyms';

const synonymMap = new Map<string, string[]>();
const antonymMap = new Map<string, string[]>();
const reverseMap = new Map<string, string[]>();

function buildMaps(): void {
  if (synonymMap.size > 0) return;
  for (const entry of synonymsAntonyms) {
    const word = entry.word.toLowerCase();
    synonymMap.set(word, entry.synonyms.map(s => s.toLowerCase()));
    antonymMap.set(word, entry.antonyms.map(a => a.toLowerCase()));
    for (const syn of entry.synonyms) {
      const s = syn.toLowerCase();
      if (!reverseMap.has(s)) reverseMap.set(s, []);
      reverseMap.get(s)!.push(word);
    }
    for (const ant of entry.antonyms) {
      const a = ant.toLowerCase();
      if (!reverseMap.has(a)) reverseMap.set(a, []);
      reverseMap.get(a)!.push(word);
    }
  }
}

export function getSynonyms(word: string): string[] {
  buildMaps();
  const lower = word.toLowerCase();
  const direct = synonymMap.get(lower) || [];
  const reverse = reverseMap.get(lower) || [];
  return Array.from(new Set([...direct, ...reverse]));
}

export function getAntonyms(word: string): string[] {
  buildMaps();
  return antonymMap.get(word.toLowerCase()) || [];
}

export function expandQuery(query: string): string[] {
  buildMaps();
  const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 1);
  const expanded = new Set<string>(words);

  for (const word of words) {
    const synonyms = getSynonyms(word);
    for (const syn of synonyms) {
      expanded.add(syn);
    }
  }

  return Array.from(expanded);
}

export function hasSynonymRelation(word1: string, word2: string): boolean {
  buildMaps();
  const w1 = word1.toLowerCase();
  const w2 = word2.toLowerCase();
  const syns1 = synonymMap.get(w1) || [];
  const syns2 = synonymMap.get(w2) || [];
  return syns1.includes(w2) || syns2.includes(w1);
}

export function hasAntonymRelation(word1: string, word2: string): boolean {
  buildMaps();
  const w1 = word1.toLowerCase();
  const w2 = word2.toLowerCase();
  const ants1 = antonymMap.get(w1) || [];
  const ants2 = antonymMap.get(w2) || [];
  return ants1.includes(w2) || ants2.includes(w1);
}

export function getWordRelations(word: string): {
  synonyms: string[];
  antonyms: string[];
} {
  return {
    synonyms: getSynonyms(word),
    antonyms: getAntonyms(word),
  };
}
