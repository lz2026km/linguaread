export interface SpellCorrection {
  original: string;
  corrected: string;
  score: number;
  alternatives: string[];
  phoneticMatch: boolean;
  contextScore: number;
}

export interface PhonemeMapping {
  phoneme: string;
  symbols: string[];
  weight: number;
}

const PHONETIC_MAP: PhonemeMapping[] = [
  { phoneme: 'f', symbols: ['f', 'ph', 'gh'], weight: 0.95 },
  { phoneme: 'k', symbols: ['c', 'k', 'ck', 'ch'], weight: 0.9 },
  { phoneme: 's', symbols: ['s', 'c', 'ss', 'ce'], weight: 0.9 },
  { phoneme: 'sh', symbols: ['sh', 'ti', 'ci', 'si'], weight: 0.85 },
  { phoneme: 'zh', symbols: ['s', 'z'], weight: 0.8 },
  { phoneme: 'th', symbols: ['th'], weight: 0.95 },
  { phoneme: 'ng', symbols: ['ng', 'n'], weight: 0.85 },
  { phoneme: 'a', symbols: ['a', 'ai', 'ay', 'ei'], weight: 0.9 },
  { phoneme: 'e', symbols: ['e', 'ea', 'ee'], weight: 0.9 },
  { phoneme: 'i', symbols: ['i', 'y', 'ie'], weight: 0.9 },
  { phoneme: 'o', symbols: ['o', 'oa', 'ow'], weight: 0.9 },
  { phoneme: 'u', symbols: ['u', 'oo', 'ou'], weight: 0.9 },
];

const COMMON_WORDS: Record<string, string> = {
  'recieve': 'receive', 'occured': 'occurred', 'seperate': 'separate',
  'definately': 'definitely', 'accomodate': 'accommodate', 'occurence': 'occurrence',
  'neccessary': 'necessary', 'priviledge': 'privilege', 'independant': 'independent',
  'consistant': 'consistent', 'dependant': 'dependent', 'existance': 'existence',
  'persistant': 'persistent', 'resistence': 'resistance', 'maintainance': 'maintenance',
  'excersize': 'exercise', 'explaination': 'explanation', 'imediately': 'immediately',
  'goverment': 'government', 'enviroment': 'environment', 'developement': 'development',
  'managment': 'management', 'requirment': 'requirement', 'arguement': 'argument',
  'judgement': 'judgment', 'acknowledgement': 'acknowledgment',
  'accomodation': 'accommodation', 'apparantly': 'apparently', 'basicly': 'basically',
  'calender': 'calendar', 'catagory': 'category', 'changable': 'changeable',
  'comfortible': 'comfortable', 'completly': 'completely', 'concatination': 'concatenation',
  'continious': 'continuous', 'definatly': 'definitely', 'desparate': 'desperate',
  'dissapear': 'disappear', 'dissapoint': 'disappoint', 'embarass': 'embarrass',
  'equiptment': 'equipment', 'finaly': 'finally', 'flourescent': 'fluorescent',
  'foriegn': 'foreign', 'freind': 'friend', 'generaly': 'generally',
  'geneology': 'genealogy', 'grammer': 'grammar', 'happend': 'happened',
  'humourous': 'humorous', 'ignorence': 'ignorance', 'immitate': 'imitate',
  'independance': 'independence', 'innoculate': 'inoculate', 'knowlege': 'knowledge',
  'liason': 'liaison', 'libary': 'library', 'maintenence': 'maintenance',
  'medeval': 'medieval', 'mispell': 'misspell', 'ocassion': 'occasion',
  'occurance': 'occurrence', 'peice': 'piece', 'posession': 'possession',
  'pronounciation': 'pronunciation', 'publically': 'publicly', 'realy': 'really',
  'refered': 'referred', 'relevent': 'relevant', 'rythm': 'rhythm',
  'sentance': 'sentence', 'succesful': 'successful', 'supercede': 'supersede',
  'supposably': 'supposedly', 'tommorow': 'tomorrow', 'truely': 'truly',
  'unforseen': 'unforeseen', 'untill': 'until', 'wierd': 'weird',
  'whereever': 'wherever', 'writting': 'writing', 'accomadate': 'accommodate',
  'acheive': 'achieve', 'aquire': 'acquire', 'begining': 'beginning',
  'beleive': 'believe', 'comming': 'coming', 'concensus': 'consensus',
  'copywrite': 'copyright', 'dissapointment': 'disappointment',
  'embarassing': 'embarrassing', 'enviromental': 'environmental',
  'experiance': 'experience', 'forcast': 'forecast', 'fulfil': 'fulfill',
  'gramatical': 'grammatical', 'immediaetly': 'immediately',
  'necessery': 'necessary', 'parliment': 'parliament',
  'referance': 'reference', 'seige': 'siege', 'sincerly': 'sincerely',
  'temperment': 'temperament', 'wieght': 'weight', 'yeild': 'yield',
};

const CONTEXTUAL_PAIRS: Record<string, string[]> = {
  'their': ['there', 'they\'re'],
  'there': ['their', 'they\'re'],
  'they\'re': ['their', 'there'],
  'your': ['you\'re'],
  'you\'re': ['your'],
  'its': ['it\'s'],
  'it\'s': ['its'],
  'to': ['too', 'two'],
  'too': ['to', 'two'],
  'two': ['to', 'too'],
  'affect': ['effect'],
  'effect': ['affect'],
  'than': ['then'],
  'then': ['than'],
  'accept': ['except'],
  'except': ['accept'],
  'loose': ['lose'],
  'lose': ['loose'],
  'advice': ['advise'],
  'advise': ['advice'],
  'practice': ['practise'],
  'practise': ['practice'],
};

function levenshteinDistance(s1: string, s2: string): number {
  const m = s1.length;
  const n = s2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }

  return dp[m][n];
}

function getPhoneticCode(word: string): string {
  const codes: string[] = [];
  const lower = word.toLowerCase();

  for (const mapping of PHONETIC_MAP) {
    for (const symbol of mapping.symbols) {
      if (lower.includes(symbol)) {
        codes.push(mapping.phoneme);
        break;
      }
    }
  }

  return codes.join('');
}

function phoneticSimilarity(s1: string, s2: string): number {
  const code1 = getPhoneticCode(s1);
  const code2 = getPhoneticCode(s2);

  if (code1 === code2) return 1.0;

  const distance = levenshteinDistance(code1, code2);
  const maxLen = Math.max(code1.length, code2.length);
  return maxLen > 0 ? 1 - distance / maxLen : 0;
}

function languageModelScore(original: string, corrected: string, context: string): number {
  if (!context) return 0.5;

  const contextWords = context.toLowerCase().split(/\s+/).filter(w => w !== original.toLowerCase());

  let score = 0.5;
  const correctedLower = corrected.toLowerCase();

  if (CONTEXTUAL_PAIRS[original.toLowerCase()]) {
    const alternatives = CONTEXTUAL_PAIRS[original.toLowerCase()];
    if (alternatives.includes(correctedLower)) {
      score += 0.3;
    }
  }

  const commonTrigrams = new Map<string, number>();
  for (let i = 0; i < contextWords.length - 2; i++) {
    const trigram = contextWords.slice(i, i + 3).join(' ');
    commonTrigrams.set(trigram, (commonTrigrams.get(trigram) || 0) + 1);
  }

  if (contextWords.length > 0) {
    const lastWord = contextWords[contextWords.length - 1];
    if (lastWord && correctedLower.startsWith(lastWord.charAt(0))) {
      score += 0.1;
    }
  }

  return Math.min(1, score);
}

function generateAlternatives(word: string): string[] {
  const alternatives: string[] = [];
  const lower = word.toLowerCase();

  for (const [misspelled, correct] of Object.entries(COMMON_WORDS)) {
    if (lower === misspelled) {
      alternatives.push(correct);
    }
  }

  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  for (let i = 0; i < word.length; i++) {
    for (const char of alphabet) {
      const candidate = word.substring(0, i) + char + word.substring(i + 1);
      if (candidate !== word && !alternatives.includes(candidate)) {
        alternatives.push(candidate);
      }
    }
  }

  for (let i = 0; i < word.length - 1; i++) {
    const swapped = word.substring(0, i) + word[i + 1] + word[i] + word.substring(i + 2);
    if (swapped !== word && !alternatives.includes(swapped)) {
      alternatives.push(swapped);
    }
  }

  for (let i = 0; i <= word.length; i++) {
    for (const char of alphabet) {
      const inserted = word.substring(0, i) + char + word.substring(i);
      if (!alternatives.includes(inserted)) {
        alternatives.push(inserted);
      }
    }
  }

  if (word.length > 3) {
    for (let i = 0; i < word.length; i++) {
      const deleted = word.substring(0, i) + word.substring(i + 1);
      if (!alternatives.includes(deleted)) {
        alternatives.push(deleted);
      }
    }
  }

  return alternatives.slice(0, 20);
}

function rankAlternatives(
  original: string,
  alternatives: string[],
  context: string
): Array<{ word: string; score: number }> {
  const scored = alternatives.map(alt => {
    const editDist = levenshteinDistance(original.toLowerCase(), alt.toLowerCase());
    const maxLen = Math.max(original.length, alt.length);
    const editScore = 1 - editDist / maxLen;

    const phonScore = phoneticSimilarity(original, alt);
    const langScore = languageModelScore(original, alt, context);

    const combinedScore = editScore * 0.4 + phonScore * 0.3 + langScore * 0.3;

    return { word: alt, score: combinedScore };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

export function correctSpelling(
  word: string,
  context: string = ''
): SpellCorrection | null {
  if (!word || word.length < 2) return null;

  const lower = word.toLowerCase();

  if (COMMON_WORDS[lower]) {
    return {
      original: word,
      corrected: COMMON_WORDS[lower],
      score: 0.98,
      alternatives: [COMMON_WORDS[lower]],
      phoneticMatch: true,
      contextScore: languageModelScore(word, COMMON_WORDS[lower], context),
    };
  }

  const alternatives = generateAlternatives(word);
  if (alternatives.length === 0) return null;

  const ranked = rankAlternatives(word, alternatives, context);
  if (ranked.length === 0 || ranked[0].score < 0.3) return null;

  const top = ranked[0];
  const phonMatch = phoneticSimilarity(word, top.word) > 0.7;
  const ctxScore = languageModelScore(word, top.word, context);

  return {
    original: word,
    corrected: top.word,
    score: top.score,
    alternatives: ranked.slice(1, 5).map(r => r.word),
    phoneticMatch: phonMatch,
    contextScore: ctxScore,
  };
}

export function correctMultiWord(
  text: string,
  context: string = ''
): Array<{ original: string; corrected: string; position: number }> {
  const words = text.split(/\s+/);
  const corrections: Array<{ original: string; corrected: string; position: number }> = [];

  let position = 0;
  for (const word of words) {
    const result = correctSpelling(word, context);
    if (result && result.corrected !== result.original) {
      corrections.push({
        original: result.original,
        corrected: result.corrected,
        position,
      });
    }
    position += word.length + 1;
  }

  return corrections;
}

export function isCorrectSpelling(word: string): boolean {
  const lower = word.toLowerCase();
  if (COMMON_WORDS[lower]) return false;

  if (word.length < 3) return true;

  const alternatives = generateAlternatives(word);
  const ranked = rankAlternatives(word, alternatives, '');

  return ranked.length === 0 || ranked[0].score < 0.5;
}

export function getSuggestions(word: string, maxSuggestions: number = 5): string[] {
  const alternatives = generateAlternatives(word);
  const ranked = rankAlternatives(word, alternatives, '');
  return ranked.slice(0, maxSuggestions).map(r => r.word);
}

export function getPhoneticSimilarity(word1: string, word2: string): number {
  return phoneticSimilarity(word1, word2);
}

export function addToDictionary(word: string, definition: string): void {
  try {
    const raw = localStorage.getItem('linguaread_custom_dict');
    const dict = raw ? JSON.parse(raw) : {};
    dict[word.toLowerCase()] = definition;
    localStorage.setItem('linguaread_custom_dict', JSON.stringify(dict));
  } catch (error) {
   console.warn('[advancedSpellCorrector.ts] Ignored error:', error);
 }
}
