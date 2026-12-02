import { shuffleArray } from '../../utils/dedupe';

export interface PhoneticSymbol {
  ipa: string;
  description: string;
  mouthShape: string;
  tonguePosition: string;
  commonErrors: string[];
}

export interface PronunciationAnalysis {
  word: string;
  phoneticTranscription: string;
  syllables: Syllable[];
  stressPattern: StressPattern;
  commonErrors: PronunciationError[];
  improvementSuggestions: string[];
  difficultyScore: number;
}

export interface Syllable {
  text: string;
  ipa: string;
  stressed: boolean;
  duration: number;
}

export interface StressPattern {
  pattern: string;
  primaryStress: number;
  secondaryStress: number[];
  description: string;
}

export interface PronunciationError {
  type: 'vowel' | 'consonant' | 'stress' | 'rhythm' | 'intonation';
  description: string;
  example: string;
  suggestion: string;
}

const PHONETIC_MAP: Record<string, PhoneticSymbol> = {
  'θ': { ipa: 'θ', description: 'voiceless dental fricative', mouthShape: 'teeth lightly on tongue', tonguePosition: 'between teeth', commonErrors: ['pronounced as "s" or "f"'] },
  'ð': { ipa: 'ð', description: 'voiced dental fricative', mouthShape: 'teeth lightly on tongue', tonguePosition: 'between teeth', commonErrors: ['pronounced as "d" or "z"'] },
  'ɪ': { ipa: 'ɪ', description: 'near-close near-front unrounded', mouthShape: 'slightly open', tonguePosition: 'high front', commonErrors: ['confused with "i:"'] },
  'æ': { ipa: 'æ', description: 'near-open front unrounded', mouthShape: 'wide open', tonguePosition: 'low front', commonErrors: ['pronounced as "e" or "a"'] },
  'ʌ': { ipa: 'ʌ', description: 'open-mid back unrounded', mouthShape: 'open', tonguePosition: 'mid back', commonErrors: ['confused with "a" or "ə"'] },
  'ɜː': { ipa: 'ɜː', description: 'open-mid central unrounded', mouthShape: 'neutral', tonguePosition: 'central', commonErrors: ['pronounced as "er"'] },
  'ʃ': { ipa: 'ʃ', description: 'voiceless postalveolar fricative', mouthShape: 'rounded lips', tonguePosition: 'behind alveolar ridge', commonErrors: ['pronounced as "s"'] },
  'ʒ': { ipa: 'ʒ', description: 'voiced postalveolar fricative', mouthShape: 'rounded lips', tonguePosition: 'behind alveolar ridge', commonErrors: ['pronounced as "z"'] },
  'ŋ': { ipa: 'ŋ', description: 'velar nasal', mouthShape: 'slightly open', tonguePosition: 'back of mouth', commonErrors: ['pronounced as "n" at end of words'] },
};

const WORD_PHONETICS: Record<string, string> = {
  'the': '/ðə/', 'this': '/ðɪs/', 'that': '/ðæt/', 'think': '/θɪŋk/',
  'three': '/θriː/', 'weather': '/ˈwɛðə/', 'clothes': '/kloʊðz/',
  'enough': '/ɪˈnʌf/', 'colonel': '/ˈkɜːnəl/', 'Wednesday': '/ˈwɛnzdeɪ/',
  'comfortable': '/ˈkʌmftəbəl/', 'vegetable': '/ˈvɛdʒtəbəl/',
  'particularly': '/pəˈtɪkjʊləli/', 'pronunciation': '/prəˌnʌnsiˈeɪʃən/',
  'beautiful': '/ˈbjuːtɪfəl/', 'environment': '/ɪnˈvaɪrənmənt/',
  'development': '/dɪˈvɛləpmənt/', 'experience': '/ɪkˈspɪəriəns/',
  'necessary': '/ˈnɛsəsəri/', 'restaurant': '/ˈrɛstərɒnt/',
  'chocolate': '/ˈtʃɒklət/', 'temperature': '/ˈtɛmprɪtʃə/',
  'library': '/ˈlaɪbrəri/', 'February': '/ˈfɛbruəri/',
  'government': '/ˈɡʌvənmənt/', 'language': '/ˈlæŋɡwɪdʒ/',
  'grammar': '/ˈɡræmə/', 'vocabulary': '/voʊˈkæbjʊlɛri/',
  'exercise': '/ˈɛksərsaɪz/', 'knowledge': '/ˈnɒlɪdʒ/',
  'architecture': '/ˈɑːrkɪtɛktʃə/',
  'extraordinary': '/ɪkˈstrɔːrdənɛri/', 'surprise': '/sərˈpraɪz/',
  'secretary': '/ˈsɛkrətɛri/',
  'lieutenant': '/lɛfˈtɛnənt/', 'aluminium': '/ˌæljʊˈmɪniəm/',
};

const COMMON_ERRORS: PronunciationError[] = [
  {
    type: 'vowel',
    description: 'Short vs Long Vowel Confusion',
    example: '"ship" /ʃɪp/ vs "sheep" /ʃiːp/',
    suggestion: 'For long vowels, hold the sound longer. For short vowels, keep it quick.',
  },
  {
    type: 'consonant',
    description: 'TH Sound Difficulty',
    example: '"think" should be /θɪŋk/, not /sɪŋk/',
    suggestion: 'Place your tongue between your teeth and blow air gently.',
  },
  {
    type: 'stress',
    description: 'Word Stress Errors',
    example: '"PHOtograph" vs "phoTOGraphy" vs "photoGRAphic"',
    suggestion: 'Stress often shifts in related words. Learn each word\'s stress individually.',
  },
  {
    type: 'rhythm',
    description: 'Syllable Timing vs Stress Timing',
    example: 'English is stress-timed: important syllables are longer',
    suggestion: 'Reduce unstressed vowels to schwa /ə/ and speak faster between stresses.',
  },
  {
    type: 'intonation',
    description: 'Rising vs Falling Intonation',
    example: 'Yes/no questions rise: "Are you ready? ↗"',
    suggestion: 'Statements and wh-questions fall: "I\'m ready. ↘" "Where are you? ↘"',
  },
];

function syllabify(word: string): Syllable[] {
  const vowels = 'aeiouy';
  const lower = word.toLowerCase();
  const syllables: Syllable[] = [];
  let current = '';
  let prevWasVowel = false;

  for (let i = 0; i < lower.length; i++) {
    const isVowel = vowels.includes(lower[i]);
    current += lower[i];

    if (prevWasVowel && !isVowel && i < lower.length - 1) {
      const nextIsVowel = vowels.includes(lower[i + 1]);
      if (nextIsVowel && current.length > 1) {
        syllables.push({
          text: current,
          ipa: `/${current}/`,
          stressed: false,
          duration: current.length * 0.1,
        });
        current = '';
      }
    }
    prevWasVowel = isVowel;
  }

  if (current) {
    syllables.push({
      text: current,
      ipa: `/${current}/`,
      stressed: false,
      duration: current.length * 0.1,
    });
  }

  if (syllables.length === 0) {
    syllables.push({
      text: word,
      ipa: `/${word}/`,
      stressed: true,
      duration: word.length * 0.1,
    });
  }

  return syllables;
}

function detectStressPattern(word: string): StressPattern {
  const syllables = syllabify(word);
  if (syllables.length <= 1) {
    return {
      pattern: 'S',
      primaryStress: 0,
      secondaryStress: [],
      description: 'Single syllable word',
    };
  }

  let primaryStress = 0;
  if (syllables.length === 2) {
    primaryStress = 0;
  } else if (word.length > 6) {
    primaryStress = Math.floor(syllables.length / 3);
  } else {
    primaryStress = Math.floor(syllables.length / 2);
  }

  const pattern = syllables.map((_, i) => i === primaryStress ? 'S' : 'u').join('');

  return {
    pattern,
    primaryStress,
    secondaryStress: [],
    description: `Primary stress on syllable ${primaryStress + 1}`,
  };
}

function findCommonErrors(word: string): PronunciationError[] {
  const errors: PronunciationError[] = [];
  const lower = word.toLowerCase();

  if (lower.includes('th')) {
    errors.push(COMMON_ERRORS[1]);
  }
  if (syllabify(word).length > 2) {
    errors.push(COMMON_ERRORS[2]);
  }
  if (/ee|ea|oo|ou/i.test(lower)) {
    errors.push(COMMON_ERRORS[0]);
  }

  return errors;
}

function generateImprovementSuggestions(analysis: PronunciationAnalysis): string[] {
  const suggestions: string[] = [];

  if (analysis.syllables.length > 2) {
    suggestions.push('Break this word into smaller parts: ' +
      analysis.syllables.map(s => s.text).join('-'));
  }

  if (analysis.stressPattern.primaryStress > 0) {
    suggestions.push(`Emphasize syllable ${analysis.stressPattern.primaryStress + 1}: "${analysis.syllables[analysis.stressPattern.primaryStress]?.text || ''}"`);
  }

  if (analysis.commonErrors.length > 0) {
    suggestions.push(analysis.commonErrors[0].suggestion);
  }

  suggestions.push('Listen to native speakers and repeat slowly');
  suggestions.push('Record yourself and compare with the original');

  return suggestions;
}

export function analyzePronunciation(word: string): PronunciationAnalysis {
  const phonetic = WORD_PHONETICS[word.toLowerCase()] || `/${word}/`;
  const syllables = syllabify(word);
  const stressPattern = detectStressPattern(word);
  const commonErrors = findCommonErrors(word);

  const difficultyScore = Math.min(1,
    (syllables.length * 0.15) +
    (commonErrors.length * 0.2) +
    (word.length > 8 ? 0.2 : 0)
  );

  const analysis: PronunciationAnalysis = {
    word,
    phoneticTranscription: phonetic,
    syllables,
    stressPattern,
    commonErrors,
    improvementSuggestions: [],
    difficultyScore,
  };

  analysis.improvementSuggestions = generateImprovementSuggestions(analysis);
  return analysis;
}

export function getPhoneticInfo(symbol: string): PhoneticSymbol | null {
  return PHONETIC_MAP[symbol] || null;
}

export function generatePronunciationQuiz(words: string[]): Array<{
  word: string;
  options: string[];
  correctIndex: number;
}> {
  const allWords = Object.keys(WORD_PHONETICS);
  return words.map(word => {
    const correct = WORD_PHONETICS[word.toLowerCase()] || `/${word}/`;
    const wrongOptions = shuffleArray(
      allWords.filter(w => w !== word.toLowerCase())
    )
      .slice(0, 3)
      .map(w => WORD_PHONETICS[w] || `/${w}/`);

    const options = shuffleArray([correct, ...wrongOptions]);
    const correctIndex = options.indexOf(correct);

    return { word, options, correctIndex };
  });
}
