export interface WritingScore {
  overall: number;
  grammar: CriterionScore;
  vocabulary: CriterionScore;
  coherence: CriterionScore;
  structure: CriterionScore;
  feedback: string[];
  suggestions: string[];
}

export interface CriterionScore {
  score: number;
  maxScore: number;
  percentage: number;
  details: string[];
}

export interface RubricLevel {
  name: string;
  minScore: number;
  maxScore: number;
  description: string;
  criteria: Record<string, string>;
}

const RUBRIC_LEVELS: RubricLevel[] = [
  {
    name: 'Excellent',
    minScore: 90,
    maxScore: 100,
    description: 'Outstanding writing with minimal errors',
    criteria: {
      grammar: 'No significant grammatical errors',
      vocabulary: 'Wide range of vocabulary used accurately',
      coherence: 'Ideas flow logically with clear transitions',
      structure: 'Well-organized with clear introduction, body, conclusion',
    },
  },
  {
    name: 'Good',
    minScore: 75,
    maxScore: 89,
    description: 'Good writing with minor errors',
    criteria: {
      grammar: 'Minor grammatical errors that don\'t impede understanding',
      vocabulary: 'Good range of vocabulary with appropriate usage',
      coherence: 'Ideas mostly flow logically',
      structure: 'Clear structure with minor organizational issues',
    },
  },
  {
    name: 'Satisfactory',
    minScore: 60,
    maxScore: 74,
    description: 'Adequate writing with some errors',
    criteria: {
      grammar: 'Some grammatical errors that occasionally impede understanding',
      vocabulary: 'Adequate vocabulary but limited range',
      coherence: 'Ideas generally connected but transitions may be weak',
      structure: 'Basic structure present but may lack clarity',
    },
  },
  {
    name: 'Needs Improvement',
    minScore: 40,
    maxScore: 59,
    description: 'Writing needs significant improvement',
    criteria: {
      grammar: 'Frequent grammatical errors that impede understanding',
      vocabulary: 'Limited vocabulary with repetitive usage',
      coherence: 'Ideas may be disconnected or hard to follow',
      structure: 'Poor organization, unclear structure',
    },
  },
  {
    name: 'Poor',
    minScore: 0,
    maxScore: 39,
    description: 'Writing needs extensive improvement',
    criteria: {
      grammar: 'Severe grammatical errors throughout',
      vocabulary: 'Very limited vocabulary, often inaccurate',
      coherence: 'Ideas are largely disconnected',
      structure: 'No clear organization or structure',
    },
  },
];

function countWords(text: string): number {
  return text.split(/\s+/).filter(w => w.length > 0).length;
}

function countSentences(text: string): number {
  return text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
}

function countParagraphs(text: string): number {
  return text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
}

function avgSentenceLength(text: string): number {
  const words = countWords(text);
  const sentences = countSentences(text);
  return sentences > 0 ? words / sentences : 0;
}

function vocabularyRichness(text: string): number {
  const words = text.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const unique = new Set(words);
  return words.length > 0 ? unique.size / words.length : 0;
}

function hasTransitions(text: string): boolean {
  const transitions = [
    'however', 'moreover', 'furthermore', 'additionally', 'consequently',
    'therefore', 'nevertheless', 'on the other hand', 'in contrast',
    'for example', 'such as', 'in addition', 'first', 'second', 'finally',
    'although', 'despite', 'while', 'meanwhile', 'subsequently',
  ];
  const lower = text.toLowerCase();
  return transitions.some(t => lower.includes(t));
}

function hasIntroduction(text: string): boolean {
  const introPatterns = [
    /^(in|when|today|nowadays|with|as)/i,
    /^(it is|there are|people|many)/i,
    /^(the|a|an)\s+\w+\s+(is|are|has|have)/i,
  ];
  const firstSentence = text.split(/[.!?]/)[0] || '';
  return introPatterns.some(p => p.test(firstSentence));
}

function hasConclusion(text: string): boolean {
  const conclusionPatterns = [
    /in conclusion/i, /to summarize/i, /in summary/i,
    /overall/i, /therefore/i, /in brief/i,
    /to conclude/i, /in short/i,
  ];
  const lastSentences = text.slice(-200);
  return conclusionPatterns.some(p => p.test(lastSentences));
}

const GRAMMAR_ERRORS = [
  { pattern: /\bi\b/g, correction: 'I', description: 'Capitalize "I"' },
  { pattern: /\bi'm\b/gi, correction: "I'm", description: 'Capitalize I in contractions' },
  { pattern: /\bare\s+you\s+(going|doing|coming)/gi, correction: 'Are you', description: 'Capitalize sentence beginnings' },
  { pattern: /\bi\s+have\b/gi, correction: 'I have', description: 'Capitalize "I"' },
  { pattern: /\bmore\s+better\b/gi, correction: 'better', description: 'Use "better" not "more better"' },
  { pattern: /\bmore\s+good\b/gi, correction: 'better', description: 'Use "better" not "more good"' },
  { pattern: /\bvery\s+good\b/gi, correction: 'excellent/wonderful', description: 'Consider stronger vocabulary' },
  { pattern: /\b(he|she|it)\s+(don't|doesn't)\b/gi, correction: 'does not', description: 'Use "does not" with third person' },
];

function scoreGrammar(text: string): CriterionScore {
  let score = 100;
  const details: string[] = [];

  for (const error of GRAMMAR_ERRORS) {
    if (error.pattern.test(text)) {
      score -= 5;
      details.push(error.description);
    }
  }

  const sentences = text.split(/[.!?]+/).filter(s => s.trim());
  const fragments = sentences.filter(s => {
    const words = s.trim().split(/\s+/);
    return words.length < 3 && words.length > 0;
  });
  if (fragments.length > 0) {
    score -= fragments.length * 3;
    details.push(`${fragments.length} sentence fragment(s) detected`);
  }

  const words = countWords(text);
  if (words > 0) {
    const sentences_count = countSentences(text);
    const avgLen = words / Math.max(sentences_count, 1);
    if (avgLen > 40) {
      score -= 10;
      details.push('Some sentences are too long');
    }
  }

  return {
    score: Math.max(0, Math.min(100, score)),
    maxScore: 100,
    percentage: Math.max(0, Math.min(100, score)),
    details,
  };
}

function scoreVocabulary(text: string): CriterionScore {
  let score = 50;
  const details: string[] = [];
  const richness = vocabularyRichness(text);

  score += richness * 40;
  if (richness > 0.7) details.push('Excellent vocabulary diversity');
  else if (richness > 0.5) details.push('Good vocabulary diversity');
  else details.push('Consider using more varied vocabulary');

  const words = text.toLowerCase().split(/\s+/);
  const sophisticatedWords = words.filter(w => w.length > 7).length;
  if (sophisticatedWords > words.length * 0.1) {
    score += 10;
    details.push('Good use of advanced vocabulary');
  }

  return {
    score: Math.max(0, Math.min(100, Math.round(score))),
    maxScore: 100,
    percentage: Math.max(0, Math.min(100, Math.round(score))),
    details,
  };
}

function scoreCoherence(text: string): CriterionScore {
  let score = 50;
  const details: string[] = [];

  if (hasTransitions(text)) {
    score += 20;
    details.push('Good use of transition words');
  } else {
    details.push('Add transition words for better flow');
  }

  const paragraphs = countParagraphs(text);
  if (paragraphs >= 3) {
    score += 15;
    details.push('Well-structured paragraphs');
  } else if (paragraphs >= 2) {
    score += 10;
  } else {
    details.push('Consider organizing into more paragraphs');
  }

  if (avgSentenceLength(text) > 10 && avgSentenceLength(text) < 25) {
    score += 15;
    details.push('Good sentence length variation');
  }

  return {
    score: Math.max(0, Math.min(100, Math.round(score))),
    maxScore: 100,
    percentage: Math.max(0, Math.min(100, Math.round(score))),
    details,
  };
}

function scoreStructure(text: string): CriterionScore {
  let score = 40;
  const details: string[] = [];

  if (hasIntroduction(text)) {
    score += 20;
    details.push('Clear introduction');
  } else {
    details.push('Add a clear introduction');
  }

  if (hasConclusion(text)) {
    score += 20;
    details.push('Strong conclusion');
  } else {
    details.push('Add a conclusion');
  }

  const paragraphs = countParagraphs(text);
  if (paragraphs >= 3) {
    score += 15;
    details.push('Good paragraph organization');
  }

  const words = countWords(text);
  if (words > 100) {
    score += 5;
  }

  return {
    score: Math.max(0, Math.min(100, Math.round(score))),
    maxScore: 100,
    percentage: Math.max(0, Math.min(100, Math.round(score))),
    details,
  };
}

function getRubricLevel(score: number): RubricLevel {
  return RUBRIC_LEVELS.find(l => score >= l.minScore && score <= l.maxScore) || RUBRIC_LEVELS[RUBRIC_LEVELS.length - 1];
}

function generateFeedback(scores: WritingScore): string[] {
  const feedback: string[] = [];
  const level = getRubricLevel(scores.overall);

  feedback.push(`Overall Level: ${level.name} (${scores.overall}/100)`);
  feedback.push(level.description);

  if (scores.grammar.percentage < 70) {
    feedback.push('Focus on grammar fundamentals: sentence structure and word forms');
  }
  if (scores.vocabulary.percentage < 70) {
    feedback.push('Expand vocabulary by reading more and learning new words');
  }
  if (scores.coherence.percentage < 70) {
    feedback.push('Add transition words and ensure logical flow between ideas');
  }
  if (scores.structure.percentage < 70) {
    feedback.push('Include a clear introduction, body paragraphs, and conclusion');
  }

  return feedback;
}

function generateSuggestions(scores: WritingScore): string[] {
  const suggestions: string[] = [];

  if (scores.grammar.percentage < 80) {
    suggestions.push('Review grammar rules for subject-verb agreement');
    suggestions.push('Practice using different tenses correctly');
  }
  if (scores.vocabulary.percentage < 80) {
    suggestions.push('Learn 5 new words daily and use them in sentences');
    suggestions.push('Use a thesaurus to find synonyms for common words');
  }
  if (scores.coherence.percentage < 80) {
    suggestions.push('Use transition words: however, moreover, furthermore');
    suggestions.push('Each paragraph should have one main idea');
  }
  if (scores.structure.percentage < 80) {
    suggestions.push('Start with a thesis statement');
    suggestions.push('End with a summary of your main points');
  }

  suggestions.push(`Write at least ${Math.max(150, countWords(scores.feedback.length > 0 ? '' : 'a') * 10)} words for a complete essay`);

  return suggestions.slice(0, 5);
}

export function scoreWriting(text: string): WritingScore {
  if (!text.trim()) {
    return {
      overall: 0,
      grammar: { score: 0, maxScore: 100, percentage: 0, details: ['No text provided'] },
      vocabulary: { score: 0, maxScore: 100, percentage: 0, details: ['No text provided'] },
      coherence: { score: 0, maxScore: 100, percentage: 0, details: ['No text provided'] },
      structure: { score: 0, maxScore: 100, percentage: 0, details: ['No text provided'] },
      feedback: ['Please write some text to analyze'],
      suggestions: ['Start writing your essay or paragraph'],
    };
  }

  const grammar = scoreGrammar(text);
  const vocabulary = scoreVocabulary(text);
  const coherence = scoreCoherence(text);
  const structure = scoreStructure(text);

  const overall = Math.round(
    grammar.percentage * 0.30 +
    vocabulary.percentage * 0.25 +
    coherence.percentage * 0.25 +
    structure.percentage * 0.20
  );

  const scores: WritingScore = {
    overall,
    grammar,
    vocabulary,
    coherence,
    structure,
    feedback: [],
    suggestions: [],
  };

  scores.feedback = generateFeedback(scores);
  scores.suggestions = generateSuggestions(scores);

  return scores;
}

export function getRubricLevels(): RubricLevel[] {
  return [...RUBRIC_LEVELS];
}

export function compareWritings(text1: string, text2: string): {
  text1Score: WritingScore;
  text2Score: WritingScore;
  improvement: number;
  comparison: string;
} {
  const text1Score = scoreWriting(text1);
  const text2Score = scoreWriting(text2);
  const improvement = text2Score.overall - text1Score.overall;

  let comparison: string;
  if (improvement > 10) comparison = 'Significant improvement!';
  else if (improvement > 0) comparison = 'Good progress!';
  else if (improvement === 0) comparison = 'Similar quality';
  else comparison = 'Needs more practice';

  return { text1Score, text2Score, improvement, comparison };
}
