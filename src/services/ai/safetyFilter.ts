export interface SafetyCheckResult {
  safe: boolean;
  reason?: string;
  category?: string;
}

const BLOCKED_TOPICS = [
  'violence',
  'self-harm',
  'illegal activity',
  'hate speech',
  'sexual content',
  'personal information',
];

const PROFANITY_PATTERNS = [
  /\b(fuck|shit|damn|ass|hell)\b/i,
];

const PII_PATTERNS = [
  /\b\d{3}-\d{2}-\d{4}\b/,
  /\b\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\b/,
  /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/,
];

export function checkContent(text: string): SafetyCheckResult {
  const lower = text.toLowerCase();

  for (const pattern of PII_PATTERNS) {
    if (pattern.test(text)) {
      return { safe: false, reason: 'Content contains personal information.', category: 'pii' };
    }
  }

  for (const pattern of PROFANITY_PATTERNS) {
    if (pattern.test(text)) {
      return { safe: false, reason: 'Content contains inappropriate language.', category: 'profanity' };
    }
  }

  for (const topic of BLOCKED_TOPICS) {
    if (lower.includes(topic)) {
      return { safe: false, reason: `Content relates to restricted topic: ${topic}.`, category: 'topic' };
    }
  }

  return { safe: true };
}

export function filterResponse(text: string): string {
  let filtered = text;
  for (const pattern of PII_PATTERNS) {
    filtered = filtered.replace(pattern, '[REDACTED]');
  }
  return filtered;
}

export function isSafeQuery(query: string): boolean {
  const result = checkContent(query);
  return result.safe;
}
