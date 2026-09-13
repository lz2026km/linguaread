export interface Correction {
  id: string;
  original: string;
  corrected: string;
  type: 'grammar' | 'spelling' | 'punctuation' | 'vocabulary' | 'style' | 'word-order';
  severity: 'error' | 'warning' | 'suggestion';
  explanation: string;
  rule?: string;
  startIndex: number;
  endIndex: number;
}

export interface CorrectionResult {
  originalText: string;
  correctedText: string;
  corrections: Correction[];
  score: number;
  summary: string;
  highlightedHtml: string;
}

const grammarRules: Array<{
  pattern: RegExp;
  replacement: string;
  replace?: (match: string) => string;
  type: Correction['type'];
  severity: Correction['severity'];
  explanation: string;
  rule?: string;
}> = [
  {
    pattern: /\bi\b/g,
    replacement: 'I',
    type: 'grammar',
    severity: 'error',
    explanation: '"I" should always be capitalized.',
    rule: 'Capitalization of Pronoun I',
  },
  {
    pattern: /\bare\s+you\s+going\s+to\s+/gi,
    replacement: 'Are you going to ',
    type: 'grammar',
    severity: 'error',
    explanation: 'Sentence should start with a capital letter.',
  },
  {
    pattern: /\b(he|she|it)\s+(don't|dont)\b/gi,
    replacement: "$1 doesn't",
    type: 'grammar',
    severity: 'error',
    explanation: 'Use "doesn\'t" with third person singular subjects (he, she, it).',
    rule: 'Subject-Verb Agreement',
  },
  {
    pattern: /\b(we|they)\s+(doesn't|doesnt)\b/gi,
    replacement: "$1 don't",
    type: 'grammar',
    severity: 'error',
    explanation: 'Use "don\'t" with plural subjects (we, they).',
    rule: 'Subject-Verb Agreement',
  },
  {
    pattern: /\bmore\s+better\b/gi,
    replacement: 'better',
    type: 'grammar',
    severity: 'error',
    explanation: '"Better" is already comparative. Don\'t use "more" with it.',
    rule: 'Double Comparative',
  },
  {
    pattern: /\bmore\s+best\b/gi,
    replacement: 'the best',
    type: 'grammar',
    severity: 'error',
    explanation: '"Best" is already superlative. Use "the best" instead.',
    rule: 'Double Superlative',
  },
  {
    pattern: /\bgo\s+to\s+home\b/gi,
    replacement: 'go home',
    type: 'grammar',
    severity: 'error',
    explanation: 'Don\'t use "to" before "home" when it means your residence.',
    rule: 'Home Adverb',
  },
  {
    pattern: /\bmuch\s+(people|students|things|friends)\b/gi,
    replacement: 'many $1',
    type: 'grammar',
    severity: 'error',
    explanation: 'Use "many" with countable nouns, "much" with uncountable nouns.',
    rule: 'Much vs. Many',
  },
  {
    pattern: /\bmany\s+(water|money|information|advice|furniture)\b/gi,
    replacement: 'much $1',
    type: 'grammar',
    severity: 'error',
    explanation: 'Use "much" with uncountable nouns, "many" with countable nouns.',
    rule: 'Much vs. Many',
  },
  {
    pattern: /\bme\s+and\s+(him|her|them|my\s+friend)\b/gi,
    replacement: '$1 and I',
    type: 'grammar',
    severity: 'warning',
    explanation: 'Put yourself last in a list and use "I" (subject) instead of "me" (object) when you\'re the subject.',
    rule: 'Pronoun Order',
  },
  {
    pattern: /\bI\s+and\s+(him|her|them)\b/gi,
    replacement: '$1 and I',
    type: 'grammar',
    severity: 'warning',
    explanation: 'Put yourself last when listing people.',
    rule: 'Pronoun Order',
  },
  {
    pattern: /\byour\s+(welcome|welcome)\b/gi,
    replacement: "you're welcome",
    type: 'grammar',
    severity: 'error',
    explanation: '"You\'re" (you are) is correct here, not "your" (possessive).',
    rule: "Your vs. You're",
  },
  {
    pattern: /\bits\s+a\s+beautiful\s+day\b/gi,
    replacement: "It's a beautiful day",
    type: 'grammar',
    severity: 'suggestion',
    explanation: 'Consider using the contraction "It\'s" for natural speech.',
  },
  {
    pattern: /\btheir\s+(going|doing|having)\b/gi,
    replacement: "they're $1",
    type: 'grammar',
    severity: 'error',
    explanation: '"They\'re" (they are) is correct here, not "their" (possessive).',
    rule: "Their vs. They're",
  },
  {
    pattern: /\b(i|I)\s+(want|need|like|have|am|was)\b/g,
    replacement: 'I $2',
    type: 'grammar',
    severity: 'error',
    explanation: 'Always capitalize "I" when used as a pronoun.',
  },
  {
    pattern: /\bcan\s+i\s+\w/gi,
    replace: (match: string) => match.replace(/^can i/i, 'Can I'),
    replacement: 'Can I',
    type: 'grammar',
    severity: 'warning',
    explanation: 'Capitalize the first word of a sentence.',
  },
  {
    pattern: /\bi\s+want\s+to\s+go\s+there\s+yesterday\b/gi,
    replacement: 'I went there yesterday',
    type: 'grammar',
    severity: 'error',
    explanation: 'Use past tense ("went") when referring to yesterday.',
    rule: 'Past Tense',
  },
  {
    pattern: /\bdoes\s+she\s+likes?\b/gi,
    replacement: 'does she like',
    type: 'grammar',
    severity: 'error',
    explanation: 'After "does," use the base form of the verb.',
    rule: 'Base Form After Does',
  },
  {
    pattern: /\bdo\s+he\s+\w+s\b/gi,
    replacement: 'does he',
    type: 'grammar',
    severity: 'error',
    explanation: 'Use "does" with third person singular subjects.',
    rule: 'Do vs. Does',
  },
];

const spellingCorrections: Record<string, string> = {
  'recieve': 'receive',
  'occured': 'occurred',
  'seperate': 'separate',
  'definately': 'definitely',
  'accomodate': 'accommodate',
  'arguement': 'argument',
  'begining': 'beginning',
  'beleive': 'believe',
  'calender': 'calendar',
  'catagory': 'category',
  'changable': 'changeable',
  'collectable': 'collectible',
  'comming': 'coming',
  'comparision': 'comparison',
  'concious': 'conscious',
  'curiousity': 'curiosity',
  'dissapear': 'disappear',
  'embarass': 'embarrass',
  'enviroment': 'environment',
'existance': 'existence',
  'Febuary': 'February',
  'foriegn': 'foreign',
  'freind': 'friend',
  'goverment': 'government',
  'happend': 'happened',
  'harrassment': 'harassment',
  'immediatly': 'immediately',
  'independant': 'independent',
  'knowlege': 'knowledge',
  'libary': 'library',
  'lisense': 'license',
  'maintainance': 'maintenance',
  'manuever': 'maneuver',
  'millenium': 'millenium',
  'neccessary': 'necessary',
  'occassion': 'occasion',
  'occurence': 'occurrence',
  'occurrance': 'occurrence',
  'paralel': 'parallel',
  'perseverence': 'perseverance',
  'personaly': 'personally',
  'posession': 'possession',
  'publically': 'publicly',
  'recieved': 'received',
  'refered': 'referred',
  'relevent': 'relevant',
  'repetative': 'repetitive',
  'seize': 'seize',
  'supercede': 'supersede',
  'tommorow': 'tomorrow',
  'tounge': 'tongue',
  'truely': 'truly',
  'unforseen': 'unforeseen',
  'untill': 'until',
  'wierd': 'weird',
  'adress': 'address',
  'aparantly': 'apparently',
  'consistant': 'consistent',
  'excercise': 'exercise',
  'gaurd': 'guard',
  'horrible': 'horrible',
  'maintenence': 'maintenance',
  'managment': 'management',
  'noticable': 'noticeable',
  'persistant': 'persistent',
  'predjudice': 'prejudice',
  'restaraunt': 'restaurant',
  'sacrilegious': 'sacrilegious',
  'tomatos': 'tomatoes',
};

export function analyzeText(text: string): CorrectionResult {
  const corrections: Correction[] = [];
  let correctedText = text;

  // Check grammar rules
  grammarRules.forEach((rule, index) => {
    const matches = correctedText.match(rule.pattern);
    if (matches) {
      matches.forEach(match => {
        const startIndex = correctedText.indexOf(match);
        if (startIndex >= 0) {
          let replacement = rule.replacement;
          if (typeof rule.pattern === 'object' && rule.pattern.global) {
            // For global patterns, create the replacement
            replacement = match.replace(rule.pattern, rule.replacement);
          }

          const existingCorrection = corrections.find(
            c => c.startIndex <= startIndex && c.endIndex >= startIndex
          );

          if (!existingCorrection) {
            corrections.push({
              id: `correction-${index}-${Date.now()}`,
              original: match,
              corrected: replacement,
              type: rule.type,
              severity: rule.severity,
              explanation: rule.explanation,
              rule: rule.rule,
              startIndex,
              endIndex: startIndex + match.length,
            });
          }
        }
      });
    }
  });

  // Check spelling
  const words = correctedText.split(/\s+/);
  words.forEach((word, wordIndex) => {
    const cleanWord = word.replace(/[.,!?;:'"]/g, '').toLowerCase();
    if (spellingCorrections[cleanWord]) {
      const startIndex = correctedText.indexOf(word);
      const existingCorrection = corrections.find(
        c => c.startIndex <= startIndex && c.endIndex >= startIndex
      );

      if (!existingCorrection) {
        const originalClean = word.replace(/[.,!?;:'"]/g, '');
        const correctedWord = word.replace(originalClean, spellingCorrections[cleanWord]);
        corrections.push({
          id: `spelling-${wordIndex}-${Date.now()}`,
          original: word,
          corrected: correctedWord,
          type: 'spelling',
          severity: 'error',
          explanation: `The correct spelling is "${spellingCorrections[cleanWord]}".`,
          rule: 'Spelling',
          startIndex,
          endIndex: startIndex + word.length,
        });
      }
    }
  });

  // Apply corrections (simple approach)
  corrections
    .sort((a, b) => b.startIndex - a.startIndex)
    .forEach(correction => {
      correctedText =
        correctedText.slice(0, correction.startIndex) +
        correction.corrected +
        correctedText.slice(correction.endIndex);
    });

  // Calculate score
  const errorCount = corrections.filter(c => c.severity === 'error').length;
  const warningCount = corrections.filter(c => c.severity === 'warning').length;
  const suggestionCount = corrections.filter(c => c.severity === 'suggestion').length;

  const penalty = errorCount * 10 + warningCount * 5 + suggestionCount * 2;
  const score = Math.max(0, Math.min(100, 100 - penalty));

  // Generate highlighted HTML
  let highlightedHtml = text;
  const sortedCorrections = [...corrections].sort((a, b) => a.startIndex - b.startIndex);

  sortedCorrections.forEach(correction => {
    const colorMap: Record<string, string> = {
      error: '#ff4444',
      warning: '#ffaa00',
      suggestion: '#44aaff',
    };
    const color = colorMap[correction.severity];
    const tag = `<span class="correction" style="color:${color};text-decoration:underline wavy ${color}" title="${correction.explanation}">${correction.original}</span>`;
    highlightedHtml = highlightedHtml.replace(correction.original, tag);
  });

  // Generate summary
  let summary = '';
  if (errorCount === 0 && warningCount === 0) {
    summary = 'Excellent! No significant errors found.';
  } else {
    const parts: string[] = [];
    if (errorCount > 0) parts.push(`${errorCount} error${errorCount > 1 ? 's' : ''}`);
    if (warningCount > 0) parts.push(`${warningCount} warning${warningCount > 1 ? 's' : ''}`);
    if (suggestionCount > 0) parts.push(`${suggestionCount} suggestion${suggestionCount > 1 ? 's' : ''}`);
    summary = `Found ${parts.join(' and ')}.`;
  }

  return {
    originalText: text,
    correctedText,
    corrections,
    score,
    summary,
    highlightedHtml,
  };
}

export function getCorrectionsByType(corrections: Correction[], type: Correction['type']): Correction[] {
  return corrections.filter(c => c.type === type);
}

export function getCorrectionsBySeverity(corrections: Correction[], severity: Correction['severity']): Correction[] {
  return corrections.filter(c => c.severity === severity);
}

export function formatCorrectionSummary(corrections: Correction[]): string {
  if (corrections.length === 0) return 'No corrections needed.';

  const byType = corrections.reduce((acc, c) => {
    acc[c.type] = (acc[c.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(byType)
    .map(([type, count]) => `${count} ${type} issue${count > 1 ? 's' : ''}`)
    .join(', ');
}
