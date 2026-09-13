export interface SpellCheckResult {
  original: string;
  corrected: string;
  confidence: number;
  suggestions: string[];
}

export interface SpellCorrectorConfig {
  maxEditDistance: number;
  maxSuggestions: number;
  minWordLength: number;
}

const DEFAULT_CONFIG: SpellCorrectorConfig = {
  maxEditDistance: 2,
  maxSuggestions: 5,
  minWordLength: 3,
};

const COMMON_MISSPELLINGS: Record<string, string> = {
  'recieve': 'receive',
  'occured': 'occurred',
  'seperate': 'separate',
  'definately': 'definitely',
  'accomodate': 'accommodate',
  'occurence': 'occurrence',
  'neccessary': 'necessary',
  'independant': 'independent',
  'accomplish': 'accomplish',
  'apparantly': 'apparently',
  'begining': 'beginning',
  'beleive': 'believe',
  'calender': 'calendar',
  'carribean': 'caribbean',
  'cemetary': 'cemetery',
  'changable': 'changeable',
  'collectable': 'collectible',
  'comming': 'coming',
  'commitee': 'committee',
  'comparision': 'comparison',
  'compatability': 'compatibility',
  'concensus': 'consensus',
  'concious': 'conscious',
  'copywrite': 'copyright',
  'dependant': 'dependent',
  'dissapear': 'disappear',
  'dissapoint': 'disappoint',
  'ecstacy': 'ecstasy',
  'embarass': 'embarrass',
  'enviroment': 'environment',
  'existance': 'existence',
  'Feburary': 'February',
  'foriegn': 'foreign',
  'freind': 'friend',
  'goverment': 'government',
  'happend': 'happened',
  'harrassment': 'harassment',
  'immediatly': 'immediately',
  'incidently': 'incidentally',
  'independance': 'independence',
  'innoculate': 'inoculate',
  'intelligence': 'intelligence',
  'interupt': 'interrupt',
  'irregardless': 'regardless',
  'judgement': 'judgment',
  'knowlege': 'knowledge',
  'labratory': 'laboratory',
  'lenght': 'length',
  'liason': 'liaison',
  'liberry': 'library',
  'maintenence': 'maintenance',
  'manuever': 'maneuver',
  'medeval': 'medieval',
  'mischevous': 'mischievous',
  'mispell': 'misspell',
  'noticable': 'noticeable',
  'occassion': 'occasion',
  'occurance': 'occurrence',
  'occurrance': 'occurrence',
  'paralel': 'parallel',
  'parliment': 'parliament',
  'persistant': 'persistent',
  'posession': 'possession',
  'prefered': 'preferred',
  'propoganda': 'propaganda',
  'publically': 'publicly',
  'realy': 'really',
  'refered': 'referred',
  'relevent': 'relevant',
  'reluctant': 'reluctant',
  'remeber': 'remember',
  'repitition': 'repetition',
  'resistence': 'resistance',
  'sence': 'sense',
  'seige': 'siege',
  'sentance': 'sentence',
  'sergeent': 'sergeant',
  'similiar': 'similar',
  'speach': 'speech',
  'strenght': 'strength',
  'supress': 'suppress',
  'temperture': 'temperature',
  'tommorow': 'tomorrow',
  'tommorrow': 'tomorrow',
  'tounge': 'tongue',
  'truely': 'truly',
  'tyrany': 'tyranny',
  'underate': 'underrate',
  'untill': 'until',
  'wierd': 'weird',
  'wheter': 'whether',
  'writting': 'writing',
};

function levenshteinDistance(a: string, b: string): number {
  const lenA = a.length;
  const lenB = b.length;
  if (lenA === 0) return lenB;
  if (lenB === 0) return lenA;

  const matrix: number[][] = [];
  for (let i = 0; i <= lenA; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= lenB; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= lenA; i++) {
    for (let j = 1; j <= lenB; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[lenA][lenB];
}

function phoneticKey(word: string): string {
  const key = word.toLowerCase();
  const replacements: [RegExp, string][] = [
    [/ph/g, 'f'], [/gh/g, 'f'], [/ck/g, 'k'], [/ce/g, 'se'],
    [/ci/g, 'si'], [/tion/g, 'shun'], [/sion/g, 'zhun'],
    [/ough/g, 'o'], [/ough/g, 'uff'], [/ight/g, 'ite'],
    [/ea/g, 'ee'], [/oo/g, 'u'], [/ei/g, 'ay'],
    [/ou/g, 'ow'], [/th/g, 'θ'], [/wh/g, 'w'],
  ];

  let result = key;
  for (const [pattern, replacement] of replacements) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

function generateCandidates(word: string): string[] {
  const candidates: string[] = [];
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';

  for (let i = 0; i <= word.length; i++) {
    for (const ch of alphabet) {
      candidates.push(word.slice(0, i) + ch + word.slice(i));
    }
  }

  for (let i = 0; i < word.length; i++) {
    candidates.push(word.slice(0, i) + word.slice(i + 1));
  }

  for (let i = 0; i < word.length - 1; i++) {
    const arr = word.split('');
    [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
    candidates.push(arr.join(''));
  }

  for (let i = 0; i < word.length; i++) {
    for (const ch of alphabet) {
      if (ch !== word[i]) {
        candidates.push(word.slice(0, i) + ch + word.slice(i + 1));
      }
    }
  }

  return [...new Set(candidates)];
}

function commonPrefixLength(a: string, b: string): number {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

export function correctSpelling(
  word: string,
  dictionary: string[] = [],
  config: Partial<SpellCorrectorConfig> = {}
): SpellCheckResult {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const lowerWord = word.toLowerCase();

  if (COMMON_MISSPELLINGS[lowerWord]) {
    return {
      original: word,
      corrected: COMMON_MISSPELLINGS[lowerWord],
      confidence: 0.95,
      suggestions: [COMMON_MISSPELLINGS[lowerWord]],
    };
  }

  const allWords = [...new Set([...dictionary, ...Object.values(COMMON_MISSPELLINGS)])];
  const candidates: Array<{ word: string; distance: number }> = [];

  for (const dictWord of allWords) {
    if (Math.abs(dictWord.length - lowerWord.length) > fullConfig.maxEditDistance) continue;
    if (dictWord.length < fullConfig.minWordLength && lowerWord.length >= fullConfig.minWordLength) continue;

    const dist = levenshteinDistance(lowerWord, dictWord);
    if (dist <= fullConfig.maxEditDistance) {
      candidates.push({ word: dictWord, distance: dist });
    }
  }

  candidates.sort((a, b) => {
    if (a.distance !== b.distance) return a.distance - b.distance;
    return commonPrefixLength(lowerWord, a.word) - commonPrefixLength(lowerWord, b.word);
  });

  const suggestions = candidates.slice(0, fullConfig.maxSuggestions).map(c => c.word);

  if (suggestions.length === 0) {
    return { original: word, corrected: word, confidence: 1, suggestions: [] };
  }

  const best = suggestions[0];
  const distance = levenshteinDistance(lowerWord, best);
  const maxLen = Math.max(lowerWord.length, best.length);
  const confidence = maxLen > 0 ? 1 - distance / maxLen : 1;

  return {
    original: word,
    corrected: best,
    confidence,
    suggestions,
  };
}

export function correctSentence(
  sentence: string,
  dictionary: string[] = [],
  config: Partial<SpellCorrectorConfig> = {}
): SpellCheckResult[] {
  const words = sentence.split(/(\s+)/);
  const results: SpellCheckResult[] = [];

  for (const segment of words) {
    if (/^\s+$/.test(segment)) {
      results.push({ original: segment, corrected: segment, confidence: 1, suggestions: [] });
      continue;
    }

    const cleanWord = segment.replace(/[^\w']/g, '');
    if (cleanWord.length < fullConfig_minWordLength(config)) {
      results.push({ original: segment, corrected: segment, confidence: 1, suggestions: [] });
      continue;
    }

    const result = correctSpelling(cleanWord, dictionary, config);
    results.push(result);
  }

  return results;
}

function fullConfig_minWordLength(config: Partial<SpellCorrectorConfig>): number {
  return config.minWordLength ?? DEFAULT_CONFIG.minWordLength;
}

export function generateDidYouMean(
  query: string,
  dictionary: string[] = []
): string[] {
  const words = query.split(/\s+/).filter(w => w.length > 0);
  const corrected = words.map(w => {
    const result = correctSpelling(w, dictionary);
    return result.confidence < 0.8 ? result.corrected : w;
  });

  const correctedSentence = corrected.join(' ');
  if (correctedSentence === query.toLowerCase()) return [];

  return [correctedSentence];
}
