export interface PronunciationScore {
  overall: number;
  characterAccuracy: number;
  wordAccuracy: number;
  fluencyScore: number;
  feedback: string;
  feedbackLevel: 'excellent' | 'good' | 'fair' | 'try-again';
  detailedFeedback: CharacterFeedback[];
}

export interface CharacterFeedback {
  expected: string;
  spoken: string;
  correct: boolean;
  position: number;
}

export interface FluencyMetrics {
  pauseCount: number;
  avgPauseDuration: number;
  speechRate: number;
  duration: number;
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u4e00-\u9fff]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function calculateCharacterAccuracy(expected: string, spoken: string): {
  score: number;
  feedback: CharacterFeedback[];
} {
  const normExpected = normalizeText(expected);
  const normSpoken = normalizeText(spoken);
  const feedback: CharacterFeedback[] = [];
  let correctCount = 0;

  const expectedChars = Array.from(normExpected);
  const spokenChars = Array.from(normSpoken);
  const maxLen = Math.max(expectedChars.length, spokenChars.length);

  for (let i = 0; i < maxLen; i++) {
    const expectedChar = expectedChars[i] || '';
    const spokenChar = spokenChars[i] || '';
    const isCorrect = expectedChar === spokenChar;
    if (isCorrect) correctCount++;
    feedback.push({
      expected: expectedChar,
      spoken: spokenChar,
      correct: isCorrect,
      position: i,
    });
  }

  const score = maxLen > 0 ? (correctCount / maxLen) * 100 : 0;
  return { score, feedback };
}

function calculateWordAccuracy(expected: string, spoken: string): number {
  const expectedWords = normalizeText(expected).split(' ').filter(Boolean);
  const spokenWords = normalizeText(spoken).split(' ').filter(Boolean);
  let correctWords = 0;

  for (const ew of expectedWords) {
    if (spokenWords.includes(ew)) {
      correctWords++;
    }
  }

  return expectedWords.length > 0
    ? (correctWords / expectedWords.length) * 100
    : 0;
}

function calculateFluencyScore(metrics: FluencyMetrics): number {
  if (metrics.duration === 0) return 0;
  let score = 100;
  const pausePenalty = metrics.pauseCount * 5;
  score -= pausePenalty;
  const idealRate = 2.5;
  const rateDiff = Math.abs(metrics.speechRate - idealRate);
  score -= rateDiff * 10;
  if (metrics.avgPauseDuration > 2000) {
    score -= 15;
  }
  return Math.max(0, Math.min(100, score));
}

function getFeedbackLevel(score: number): PronunciationScore['feedbackLevel'] {
  if (score >= 90) return 'excellent';
  if (score >= 70) return 'good';
  if (score >= 50) return 'fair';
  return 'try-again';
}

function getFeedbackMessage(level: PronunciationScore['feedbackLevel'], score: number): string {
  switch (level) {
    case 'excellent':
      return `Excellent! Your pronunciation is very clear (${Math.round(score)}%).`;
    case 'good':
      return `Good job! Score: ${Math.round(score)}%. Keep practicing for perfection.`;
    case 'fair':
      return `Fair attempt (${Math.round(score)}%). Try listening to the target again.`;
    case 'try-again':
      return `Score: ${Math.round(score)}%. Try again slowly, focusing on each word.`;
  }
}

export function scorePronunciation(
  expected: string,
  spoken: string,
  fluencyMetrics?: FluencyMetrics
): PronunciationScore {
  const { score: charAccuracy, feedback: charFeedback } = calculateCharacterAccuracy(expected, spoken);
  const wordAccuracy = calculateWordAccuracy(expected, spoken);
  const fluencyScore = fluencyMetrics ? calculateFluencyScore(fluencyMetrics) : 80;

  const overall = charAccuracy * 0.4 + wordAccuracy * 0.35 + fluencyScore * 0.25;
  const feedbackLevel = getFeedbackLevel(overall);
  const feedback = getFeedbackMessage(feedbackLevel, overall);

  return {
    overall: Math.round(overall),
    characterAccuracy: Math.round(charAccuracy),
    wordAccuracy: Math.round(wordAccuracy),
    fluencyScore: Math.round(fluencyScore),
    feedback,
    feedbackLevel,
    detailedFeedback: charFeedback,
  };
}

export function compareTexts(
  expected: string,
  spoken: string
): { match: boolean; similarity: number } {
  const normExpected = normalizeText(expected);
  const normSpoken = normalizeText(spoken);
  if (normExpected === normSpoken) return { match: true, similarity: 100 };
  const { score } = calculateCharacterAccuracy(normExpected, normSpoken);
  return { match: score > 90, similarity: Math.round(score) };
}

export function detectPauses(timestamps: number[], threshold: number = 800): FluencyMetrics {
  const pauses: number[] = [];
  for (let i = 1; i < timestamps.length; i++) {
    const gap = timestamps[i] - timestamps[i - 1];
    if (gap > threshold) {
      pauses.push(gap);
    }
  }
  const duration = timestamps.length > 0
    ? timestamps[timestamps.length - 1] - timestamps[0]
    : 0;
  const speechRate = duration > 0 ? (timestamps.length / (duration / 1000)) : 0;
  return {
    pauseCount: pauses.length,
    avgPauseDuration: pauses.length > 0
      ? pauses.reduce((a, b) => a + b, 0) / pauses.length
      : 0,
    speechRate,
    duration,
  };
}
