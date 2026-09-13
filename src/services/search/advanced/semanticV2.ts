import { getTextEmbedding } from './bertEmbeddings';

export type SemanticIntent =
  | 'definition'
  | 'translation'
  | 'example'
  | 'pronunciation'
  | 'synonym'
  | 'antonym'
  | 'usage'
  | 'comparison'
  | 'etymology'
  | 'collocations'
  | 'related'
  | 'howto'
  | 'review'
  | 'test';

export type SemanticEntityType =
  | 'word'
  | 'phrase'
  | 'concept'
  | 'rule'
  | 'topic'
  | 'question'
  | 'definition'
  | 'pattern'
  | 'exception'
  | 'example'
  | 'error';

export interface SemanticFrame {
  id: string;
  query: string;
  intent: SemanticIntent;
  confidence: number;
  entities: SemanticEntity[];
  modifiers: SemanticModifier[];
  sentiment: 'positive' | 'neutral' | 'negative';
  urgency: number;
  language: 'en' | 'zh' | 'mixed';
  topicalFocus: string;
  informationalNeed: string;
}

export interface SemanticEntity {
  text: string;
  type: SemanticEntityType;
  startIdx: number;
  endIdx: number;
  confidence: number;
  normalized?: string;
  metadata?: Record<string, unknown>;
}

export interface SemanticModifier {
  type: 'tense' | 'aspect' | 'mood' | 'voice' | 'negation' | 'degree' | 'frequency' | 'manner';
  value: string;
  position: number;
}

export interface SemanticCluster {
  id: string;
  centroid: number[];
  members: string[];
  label: string;
  labelZh: string;
  coherence: number;
}

export interface SemanticExpansion {
  original: string;
  expansions: Array<{ term: string; similarity: number; type: 'synonym' | 'hypernym' | 'hyponym' | 'related' }>;
  contextShifts: string[];
}

export interface SemanticResult {
  query: string;
  normalizedQuery: string;
  frame: SemanticFrame;
  embedding?: number[];
  expansions: SemanticExpansion;
  similarQueries: Array<{ query: string; similarity: number }>;
  intentConfidence: number;
  crossLingualMatches: Array<{ text: string; lang: string; similarity: number }>;
  topics: Array<{ topic: string; weight: number }>;
}

const INTENT_PATTERNS: Record<SemanticIntent, RegExp[]> = {
  definition: [
    /^what\s+(is|are|does|do)\s+/i,
    /^(define|meaning of|definition of)\s+/i,
    /^(意思|含义|定义|什么是)/i,
  ],
  translation: [
    /^translate\s+/i,
    /^(翻译|怎么翻译|用英语怎么说|用中文怎么说)/i,
    /\s+(in|to)\s+(english|chinese)\??$/i,
  ],
  example: [
    /^example(s)?\s+(of|for|with)?\s*/i,
    /^(give|show)\s+(me\s)?(an?\s+)?example/i,
    /(例句|例子|举例)/i,
  ],
  pronunciation: [
    /^how\s+(do\s+you|to)\s+(pronounce|say)/i,
    /^(pronunciation|phonetic|audio)\s+(of|for)?/i,
    /(发音|读音|怎么读|念)/i,
  ],
  synonym: [
    /^synonym(s)?\s+(of|for)?/i,
    /^similar\s+(to|words?|meaning)/i,
    /(同义词|近义词)/i,
  ],
  antonym: [
    /^antonym(s)?\s+(of|for)?/i,
    /^opposite\s+(of|to)?/i,
    /(反义词)/i,
  ],
  usage: [
    /^how\s+(to|do\s+I)\s+use/i,
    /^when\s+(to|should\s+I)\s+use/i,
    /(用法|怎么用|如何使用)/i,
  ],
  comparison: [
    /^(difference|compare)\s+(between|of|to)/i,
    /^\w+\s+(vs\.?|versus|or)\s+/i,
    /(区别|比较|对比|vs)/i,
  ],
  etymology: [
    /^etymology\s+(of)?/i,
    /^origin\s+(of)?/i,
    /^(词源|起源|由来)/i,
  ],
  collocations: [
    /^collocations?\s+(of|for|with)?/i,
    /^(搭配|常用搭配)/i,
  ],
  related: [
    /^(related|similar)\s+(to|words?|topics?)/i,
    /^(what\s+else|tell\s+me\s+more)/i,
    /(相关|类似)/i,
  ],
  howto: [
    /^how\s+to\s+/i,
    /^(tutorial|guide)\s+/i,
    /(如何|怎么|怎样)/i,
  ],
  review: [
    /^(review|summarize|summary)\s+/i,
    /(复习|总结|回顾)/i,
  ],
  test: [
    /^(test|quiz|practice|exercise)\s+/i,
    /(测试|练习|测验)/i,
  ],
};

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
  'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
  'my', 'your', 'his', 'its', 'our', 'their', 'this', 'that', 'these', 'those',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'about', 'as', 'into',
  'what', 'which', 'who', 'whom', 'whose', 'where', 'when', 'why', 'how',
  '的', '了', '是', '在', '有', '和', '与', '或', '但', '如果', '因为', '所以',
]);

const NEGATION_WORDS = new Set([
  'not', 'no', "n't", 'never', 'neither', 'nor', 'none', 'without',
  '不', '没', '没有', '无', '非', '未',
]);

const DEGREE_WORDS = new Set([
  'very', 'extremely', 'quite', 'rather', 'somewhat', 'slightly', 'barely', 'totally',
  '非常', '极其', '相当', '稍微', '完全', '彻底',
]);

const FREQUENCY_WORDS = new Set([
  'always', 'usually', 'often', 'sometimes', 'rarely', 'never', 'occasionally', 'frequently',
  '总是', '通常', '经常', '有时', '很少', '从不', '偶尔',
]);

const TOPIC_LEXICON: Array<{ keywords: string[]; topic: string; weight: number }> = [
  { keywords: ['tense', 'tenses', 'past', 'present', 'future', '时态', '过去', '现在', '将来'], topic: 'verb_tenses', weight: 0.9 },
  { keywords: ['conditional', 'if', 'would', '条件', '如果'], topic: 'conditionals', weight: 0.88 },
  { keywords: ['passive', 'voice', 'active', '被动', '主动'], topic: 'voice', weight: 0.85 },
  { keywords: ['article', 'a', 'an', 'the', '冠词'], topic: 'articles', weight: 0.82 },
  { keywords: ['preposition', 'in', 'on', 'at', '介词'], topic: 'prepositions', weight: 0.81 },
  { keywords: ['modal', 'can', 'could', 'may', 'might', 'must', '情态'], topic: 'modals', weight: 0.84 },
  { keywords: ['gerund', 'infinitive', '动名词', '不定式'], topic: 'verb_forms', weight: 0.83 },
  { keywords: ['relative', 'clause', 'who', 'which', 'that', '关系从句'], topic: 'clauses', weight: 0.82 },
  { keywords: ['vocabulary', 'word', 'lexicon', '词汇'], topic: 'vocabulary', weight: 0.86 },
  { keywords: ['idiom', 'expression', 'phrase', '习语', '表达'], topic: 'idioms', weight: 0.84 },
  { keywords: ['reading', 'comprehension', 'passage', '阅读', '文章'], topic: 'reading', weight: 0.85 },
  { keywords: ['writing', 'essay', 'composition', '写作', '作文'], topic: 'writing', weight: 0.85 },
  { keywords: ['listening', 'audio', 'podcast', '听力'], topic: 'listening', weight: 0.84 },
  { keywords: ['speaking', 'pronunciation', '口语', '发音'], topic: 'speaking', weight: 0.84 },
  { keywords: ['ielts', 'toefl', 'gre', 'sat', '雅思', '托福'], topic: 'exam_prep', weight: 0.9 },
  { keywords: ['business', 'email', 'meeting', '商务', '邮件', '会议'], topic: 'business', weight: 0.83 },
  { keywords: ['academic', 'thesis', 'research', '学术', '论文', '研究'], topic: 'academic', weight: 0.85 },
];

const SENTIMENT_LEXICON: Record<string, number> = {
  good: 0.7, great: 0.8, excellent: 0.9, wonderful: 0.85, amazing: 0.9, fantastic: 0.9,
  bad: -0.7, terrible: -0.9, awful: -0.85, horrible: -0.9, poor: -0.6,
  difficult: -0.4, hard: -0.3, easy: 0.4, simple: 0.3,
  love: 0.85, like: 0.5, hate: -0.85, dislike: -0.5,
  好: 0.6, 优秀: 0.85, 棒: 0.7, 糟: -0.6, 差: -0.6, 难: -0.4, 简单: 0.4,
};

const SYNONYM_PAIRS: Array<[string, string]> = [
  ['happy', 'joyful'], ['happy', 'cheerful'], ['big', 'large'], ['big', 'huge'],
  ['small', 'tiny'], ['fast', 'quick'], ['fast', 'rapid'], ['slow', 'sluggish'],
  ['good', 'excellent'], ['bad', 'poor'], ['begin', 'start'], ['end', 'finish'],
  ['important', 'significant'], ['show', 'demonstrate'], ['help', 'assist'],
  ['think', 'believe'], ['say', 'state'], ['get', 'obtain'], ['make', 'create'],
  ['困难', '艰难'], ['高兴', '快乐'], ['大', '巨大'], ['小', '微小'],
];

const SIMILAR_QUERIES: Array<{ q1: string; q2: string; sim: number }> = [
  { q1: 'present perfect', q2: 'past perfect', sim: 0.82 },
  { q1: 'present perfect', q2: 'present simple', sim: 0.7 },
  { q1: 'passive voice', q2: 'active voice', sim: 0.78 },
  { q1: 'first conditional', q2: 'second conditional', sim: 0.85 },
  { q1: 'gerunds', q2: 'infinitives', sim: 0.83 },
  { q1: 'IELTS speaking', q2: 'TOEFL speaking', sim: 0.81 },
  { q1: 'business email', q2: 'formal email', sim: 0.78 },
  { q1: '现在完成时', q2: '过去完成时', sim: 0.82 },
  { q1: '雅思口语', q2: '托福口语', sim: 0.8 },
];

function tokenize(text: string): string[] {
  return text.toLowerCase().replace(/[^\w\s\u4e00-\u9fa5]/g, ' ').split(/\s+/).filter(t => t.length > 0);
}

function detectLanguage(text: string): 'en' | 'zh' | 'mixed' {
  const hasEnglish = /[a-zA-Z]/.test(text);
  const hasChinese = /[\u4e00-\u9fa5]/.test(text);
  if (hasEnglish && hasChinese) return 'mixed';
  if (hasChinese) return 'zh';
  return 'en';
}

function classifyIntent(query: string): { intent: SemanticIntent; confidence: number } {
  const normalized = query.trim().toLowerCase();
  let bestIntent: SemanticIntent = 'related';
  let bestScore = 0;

  for (const [intent, patterns] of Object.entries(INTENT_PATTERNS)) {
    let score = 0;
    for (const pattern of patterns) {
      if (pattern.test(normalized)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent as SemanticIntent;
    }
  }

  const confidence = bestScore > 0 ? Math.min(0.98, 0.5 + bestScore * 0.15) : 0.4;
  return { intent: bestIntent, confidence };
}

function extractEntities(query: string, tokens: string[]): SemanticEntity[] {
  const entities: SemanticEntity[] = [];
  const lower = query.toLowerCase();

  const entityPatterns: Array<{ pattern: RegExp; type: SemanticEntityType }> = [
    { pattern: /\b(verb|noun|adjective|adverb|preposition|conjunction|determiner)\b/i, type: 'word' },
    { pattern: /\b(tenses?|aspect|mood|voice|case|gender)\b/i, type: 'rule' },
    { pattern: /\b(question|answer|option|choice)\b/i, type: 'question' },
    { pattern: /\b(example|instance|case)\b/i, type: 'example' },
    { pattern: /\b(rule|principle|law|formula|theorem)\b/i, type: 'rule' },
    { pattern: /\b(exception|irregular)\b/i, type: 'exception' },
    { pattern: /\b(error|mistake|fault)\b/i, type: 'error' },
    { pattern: /\b(pattern|structure|framework)\b/i, type: 'pattern' },
  ];

  for (const { pattern, type } of entityPatterns) {
    let match;
    const re = new RegExp(pattern.source, 'gi');
    while ((match = re.exec(query)) !== null) {
      entities.push({
        text: match[0],
        type,
        startIdx: match.index,
        endIdx: match.index + match[0].length,
        confidence: 0.85,
        normalized: match[0].toLowerCase(),
      });
    }
  }

  const contentWords = tokens.filter(t => !STOP_WORDS.has(t) && t.length > 1);
  for (const word of contentWords) {
    const startIdx = lower.indexOf(word);
    if (startIdx !== -1 && !entities.some(e => e.startIdx <= startIdx && e.endIdx >= startIdx + word.length)) {
      entities.push({
        text: word,
        type: 'word',
        startIdx,
        endIdx: startIdx + word.length,
        confidence: 0.7,
        normalized: word,
      });
    }
  }

  return entities;
}

function extractModifiers(tokens: string[]): SemanticModifier[] {
  const modifiers: SemanticModifier[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (NEGATION_WORDS.has(token)) {
      modifiers.push({ type: 'negation', value: token, position: i });
    } else if (DEGREE_WORDS.has(token)) {
      modifiers.push({ type: 'degree', value: token, position: i });
    } else if (FREQUENCY_WORDS.has(token)) {
      modifiers.push({ type: 'frequency', value: token, position: i });
    }

    if (/'\w+|n't/.test(token)) {
      modifiers.push({ type: 'negation', value: token, position: i });
    }
  }

  const pastTenseMarkers = ['was', 'were', 'did', 'had'];
  const presentMarkers = ['is', 'are', 'do', 'does', 'has', 'have'];
  const futureMarkers = ['will', 'would', 'shall', 'going'];

  for (const marker of pastTenseMarkers) {
    const idx = tokens.indexOf(marker);
    if (idx !== -1) modifiers.push({ type: 'tense', value: 'past', position: idx });
  }
  for (const marker of presentMarkers) {
    const idx = tokens.indexOf(marker);
    if (idx !== -1) modifiers.push({ type: 'tense', value: 'present', position: idx });
  }
  for (const marker of futureMarkers) {
    const idx = tokens.indexOf(marker);
    if (idx !== -1) modifiers.push({ type: 'tense', value: 'future', position: idx });
  }

  return modifiers;
}

function detectSentiment(tokens: string[]): 'positive' | 'neutral' | 'negative' {
  let score = 0;
  let count = 0;
  for (const token of tokens) {
    if (SENTIMENT_LEXICON[token] !== undefined) {
      score += SENTIMENT_LEXICON[token];
      count++;
    }
  }
  if (count === 0) return 'neutral';
  const avg = score / count;
  if (avg > 0.15) return 'positive';
  if (avg < -0.15) return 'negative';
  return 'neutral';
}

function detectUrgency(tokens: string[]): number {
  const urgentWords = ['urgent', 'asap', 'immediately', 'now', 'quickly', 'fast', 'quick'];
  const casualWords = ['maybe', 'perhaps', 'eventually', 'someday', 'whenever'];
  let urgency = 0.5;
  for (const token of tokens) {
    if (urgentWords.includes(token)) urgency += 0.15;
    if (casualWords.includes(token)) urgency -= 0.1;
  }
  return Math.max(0, Math.min(1, urgency));
}

function detectTopics(tokens: string[]): Array<{ topic: string; weight: number }> {
  const topicScores = new Map<string, number>();

  for (const lex of TOPIC_LEXICON) {
    let matches = 0;
    for (const kw of lex.keywords) {
      if (tokens.some(t => t.includes(kw) || kw.includes(t))) {
        matches++;
      }
    }
    if (matches > 0) {
      const score = (matches / lex.keywords.length) * lex.weight;
      topicScores.set(lex.topic, Math.max(topicScores.get(lex.topic) || 0, score));
    }
  }

  return Array.from(topicScores.entries())
    .map(([topic, weight]) => ({ topic, weight }))
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 5);
}

function findSimilarQueriesV2(query: string): Array<{ query: string; similarity: number }> {
  const normalized = query.toLowerCase().trim();
  const results: Array<{ query: string; similarity: number }> = [];

  for (const pair of SIMILAR_QUERIES) {
    if (pair.q1 === normalized) {
      results.push({ query: pair.q2, similarity: pair.sim });
    } else if (pair.q2 === normalized) {
      results.push({ query: pair.q1, similarity: pair.sim });
    }
  }

  for (const pair of SIMILAR_QUERIES) {
    const tokens1 = new Set(tokenize(pair.q1));
    const tokens2 = new Set(tokenize(normalized));
    const intersection = new Set([...tokens1].filter(t => tokens2.has(t)));
    const union = new Set([...tokens1, ...tokens2]);
    if (union.size > 0 && intersection.size > 0 && !results.some(r => r.query === pair.q1)) {
      const jaccard = intersection.size / union.size;
      if (jaccard > 0.3) {
        results.push({ query: pair.q1, similarity: jaccard });
      }
    }
  }

  return results.sort((a, b) => b.similarity - a.similarity).slice(0, 5);
}

function expandSemantics(query: string, tokens: string[]): SemanticExpansion {
  const expansions: SemanticExpansion['expansions'] = [];

  for (const token of tokens) {
    for (const [w1, w2] of SYNONYM_PAIRS) {
      if (token === w1) {
        expansions.push({ term: w2, similarity: 0.92, type: 'synonym' });
      } else if (token === w2) {
        expansions.push({ term: w1, similarity: 0.92, type: 'synonym' });
      }
    }
  }

  const seen = new Set<string>();
  const uniqueExpansions = expansions.filter(e => {
    if (seen.has(e.term)) return false;
    seen.add(e.term);
    return true;
  });

  return {
    original: query,
    expansions: uniqueExpansions.slice(0, 8),
    contextShifts: [],
  };
}

export async function analyzeSemantics(query: string): Promise<SemanticResult> {
  const normalized = query.trim().toLowerCase();
  const tokens = tokenize(query);

  const intentResult = classifyIntent(query);
  const entities = extractEntities(query, tokens);
  const modifiers = extractModifiers(tokens);
  const sentiment = detectSentiment(tokens);
  const urgency = detectUrgency(tokens);
  const language = detectLanguage(query);
  const topics = detectTopics(tokens);
  const similar = findSimilarQueriesV2(query);
  const expansions = expandSemantics(query, tokens);

  const crossLingualMatches: SemanticResult['crossLingualMatches'] = [];
  if (language === 'en') {
    const zhMatches: Record<string, string> = {
      'present perfect': '现在完成时',
      'past simple': '一般过去时',
      'passive voice': '被动语态',
      'modal verbs': '情态动词',
      'business email': '商务邮件',
      'reading comprehension': '阅读理解',
    };
    for (const [en, zh] of Object.entries(zhMatches)) {
      if (normalized.includes(en)) {
        crossLingualMatches.push({ text: zh, lang: 'zh', similarity: 0.88 });
      }
    }
  } else if (language === 'zh') {
    const enMatches: Record<string, string> = {
      '现在完成时': 'present perfect',
      '过去完成时': 'past perfect',
      '被动语态': 'passive voice',
      '商务邮件': 'business email',
      '阅读理解': 'reading comprehension',
    };
    for (const [zh, en] of Object.entries(enMatches)) {
      if (query.includes(zh)) {
        crossLingualMatches.push({ text: en, lang: 'en', similarity: 0.88 });
      }
    }
  }

  const topicalFocus = topics.length > 0 ? topics[0].topic : 'general';
  const intentToNeed: Record<SemanticIntent, string> = {
    definition: 'definitional',
    translation: 'translational',
    example: 'exemplification',
    pronunciation: 'phonetic',
    synonym: 'paradigmatic',
    antonym: 'paradigmatic',
    usage: 'pragmatic',
    comparison: 'comparative',
    etymology: 'historical',
    collocations: 'combinatorial',
    related: 'associative',
    howto: 'procedural',
    review: 'consolidation',
    test: 'assessment',
  };

  const frame: SemanticFrame = {
    id: `sf_${Date.now()}`,
    query,
    intent: intentResult.intent,
    confidence: intentResult.confidence,
    entities,
    modifiers,
    sentiment,
    urgency,
    language,
    topicalFocus,
    informationalNeed: intentToNeed[intentResult.intent],
  };

  let embedding: number[] | undefined;
  try {
    const result = getTextEmbedding(query);
    embedding = result.values;
  } catch {
    embedding = undefined;
  }

  return {
    query,
    normalizedQuery: normalized,
    frame,
    embedding,
    expansions,
    similarQueries: similar,
    intentConfidence: intentResult.confidence,
    crossLingualMatches,
    topics,
  };
}

export async function batchAnalyzeSemantics(queries: string[]): Promise<SemanticResult[]> {
  return Promise.all(queries.map(q => analyzeSemantics(q)));
}

export function compareSemanticFrames(a: SemanticResult, b: SemanticResult): number {
  let score = 0;
  if (a.frame.intent === b.frame.intent) score += 0.3;
  if (a.frame.topicalFocus === b.frame.topicalFocus) score += 0.3;
  if (a.frame.language === b.frame.language) score += 0.1;
  if (a.frame.sentiment === b.frame.sentiment) score += 0.1;
  const topicsA = new Set(a.topics.map(t => t.topic));
  const topicsB = new Set(b.topics.map(t => t.topic));
  const overlap = new Set([...topicsA].filter(t => topicsB.has(t)));
  if (topicsA.size > 0) score += 0.2 * (overlap.size / topicsA.size);
  return Math.min(1, score);
}

export function getIntentLabel(intent: SemanticIntent): { en: string; zh: string } {
  const labels: Record<SemanticIntent, { en: string; zh: string }> = {
    definition: { en: 'Definition', zh: '定义' },
    translation: { en: 'Translation', zh: '翻译' },
    example: { en: 'Example', zh: '例句' },
    pronunciation: { en: 'Pronunciation', zh: '发音' },
    synonym: { en: 'Synonym', zh: '同义词' },
    antonym: { en: 'Antonym', zh: '反义词' },
    usage: { en: 'Usage', zh: '用法' },
    comparison: { en: 'Comparison', zh: '比较' },
    etymology: { en: 'Etymology', zh: '词源' },
    collocations: { en: 'Collocations', zh: '搭配' },
    related: { en: 'Related', zh: '相关' },
    howto: { en: 'How-To', zh: '如何' },
    review: { en: 'Review', zh: '复习' },
    test: { en: 'Test', zh: '测试' },
  };
  return labels[intent];
}

export function isContentWord(token: string): boolean {
  return !STOP_WORDS.has(token.toLowerCase()) && token.length > 1;
}

export const SEMANTIC_V2_VERSION = '2.0.0';