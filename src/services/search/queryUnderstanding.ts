export type IntentType = 'informational' | 'navigational' | 'transactional' | 'educational';

export interface QueryIntent {
  type: IntentType;
  confidence: number;
  entities: NamedEntity[];
  expandedTerms: string[];
  suggestions: string[];
}

export interface NamedEntity {
  text: string;
  type: 'grammar' | 'vocabulary' | 'level' | 'category' | 'date' | 'person';
  value: string;
}

export interface QueryUnderstandingConfig {
  enableExpansion: boolean;
  maxExpansions: number;
  enableNER: boolean;
}

const DEFAULT_CONFIG: QueryUnderstandingConfig = {
  enableExpansion: true,
  maxExpansions: 5,
  enableNER: true,
};

const INTENT_PATTERNS: Record<IntentType, RegExp[]> = {
  informational: [
    /what\s+(is|are|do|does)/i,
    /how\s+(to|do|does|can|should)/i,
    /explain/i,
    /tell\s+me\s+about/i,
    /difference\s+between/i,
    /是什么/i,
    /怎么/i,
    /如何/i,
    /解释/i,
  ],
  navigational: [
    /go\s+to/i,
    /open/i,
    /show\s+me/i,
    /navigate/i,
    /find\s+(the|my)/i,
    /打开/i,
    /去/i,
    /查看/i,
    /找到/i,
  ],
  transactional: [
    /buy/i,
    /purchase/i,
    /subscribe/i,
    /upgrade/i,
    /start/i,
    /begin/i,
    /start\s+(a|the)/i,
    /购买/i,
    /订阅/i,
    /升级/i,
    /开始/i,
  ],
  educational: [
    /practice/i,
    /learn/i,
    /study/i,
    /quiz/i,
    /test/i,
    /exercise/i,
    /review/i,
    /练习/i,
    /学习/i,
    /复习/i,
    /测试/i,
  ],
};

const GRAMMAR_ENTITIES = [
  'present perfect', 'past tense', 'future tense', 'conditional',
  'passive voice', 'active voice', 'gerund', 'infinitive',
  'now完成时', '过去时', '将来时', '条件句', '被动语态',
  'present simple', 'present continuous', 'past continuous',
  'past perfect', 'future continuous', 'future perfect',
];

const VOCABULARY_ENTITIES = [
  'vocabulary', 'words', 'phrases', 'idioms', 'synonyms',
  'antonyms', 'collocations', '词汇', '短语', '习语',
  '同义词', '反义词', '搭配',
];

const LEVEL_ENTITIES = [
  'beginner', 'intermediate', 'advanced', 'elementary',
  'upper-intermediate', 'proficiency',
  '初级', '中级', '高级', '入门',
];

const CATEGORY_ENTITIES = [
  'grammar', 'reading', 'writing', 'listening', 'speaking',
  'vocabulary', 'pronunciation', 'business', 'academic',
  'daily', 'travel', 'food', 'health', 'technology',
  '语法', '阅读', '写作', '听力', '口语', '词汇',
];

function detectIntent(query: string): { type: IntentType; confidence: number } {
  const scores: Record<IntentType, number> = {
    informational: 0,
    navigational: 0,
    transactional: 0,
    educational: 0,
  };

  for (const [intent, patterns] of Object.entries(INTENT_PATTERNS)) {
    for (const pattern of patterns) {
      if (pattern.test(query)) {
        scores[intent as IntentType] += 1;
      }
    }
  }

  let bestIntent: IntentType = 'informational';
  let bestScore = 0;
  for (const [intent, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent as IntentType;
    }
  }

  const totalPatterns = Object.values(scores).reduce((s, v) => s + v, 0);
  const confidence = totalPatterns > 0 ? bestScore / totalPatterns : 0.5;

  return { type: bestIntent, confidence: Math.min(confidence + 0.3, 1) };
}

function extractEntities(query: string): NamedEntity[] {
  const entities: NamedEntity[] = [];
  const lower = query.toLowerCase();

  for (const entity of GRAMMAR_ENTITIES) {
    if (lower.includes(entity)) {
      entities.push({ text: entity, type: 'grammar', value: entity });
    }
  }

  for (const entity of VOCABULARY_ENTITIES) {
    if (lower.includes(entity)) {
      entities.push({ text: entity, type: 'vocabulary', value: entity });
    }
  }

  for (const entity of LEVEL_ENTITIES) {
    if (lower.includes(entity)) {
      entities.push({ text: entity, type: 'level', value: entity });
    }
  }

  for (const entity of CATEGORY_ENTITIES) {
    if (lower.includes(entity)) {
      entities.push({ text: entity, type: 'category', value: entity });
    }
  }

  return entities;
}

const SYNONYM_MAP: Record<string, string[]> = {
  'grammar': ['syntax', 'structure', 'rules'],
  'vocabulary': ['words', 'lexicon', 'terminology'],
  'reading': ['comprehension', 'literature', 'text'],
  'writing': ['composition', 'essay', 'draft'],
  'listening': ['audio', 'hearing', 'auditory'],
  'speaking': ['oral', 'conversation', 'speech'],
  'pronunciation': ['accent', 'articulation', 'enunciation'],
  'beginner': ['basic', 'elementary', 'fundamental'],
  'intermediate': ['medium', 'moderate', 'average'],
  'advanced': ['complex', 'sophisticated', 'expert'],
  'easy': ['simple', 'basic', 'straightforward'],
  'hard': ['difficult', 'challenging', 'tough'],
  'important': ['significant', 'crucial', 'vital'],
  'practice': ['exercise', 'drill', 'rehearsal'],
  'learn': ['study', 'acquire', 'master'],
  'teach': ['instruct', 'educate', 'tutor'],
  'test': ['exam', 'assessment', 'evaluation'],
  'quiz': ['test', 'check', 'review'],
  '练习': ['实践', '训练', '操练'],
  '学习': ['学', '研习', '修习'],
  '语法': ['文法', '句法', '语法规则'],
  '词汇': ['词语', '单词', '语汇'],
};

function expandQuery(query: string, maxExpansions: number): string[] {
  const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 1);
  const expansions: string[] = [];

  for (const word of words) {
    const synonyms = SYNONYM_MAP[word];
    if (synonyms) {
      expansions.push(...synonyms.slice(0, 2));
    }
  }

  return [...new Set(expansions)].slice(0, maxExpansions);
}

function generateSuggestions(
  query: string,
  intent: IntentType,
  entities: NamedEntity[]
): string[] {
  const suggestions: string[] = [];

  if (intent === 'informational') {
    if (entities.some(e => e.type === 'grammar')) {
      suggestions.push('grammar rules', 'grammar examples', 'grammar practice');
    }
    if (entities.some(e => e.type === 'vocabulary')) {
      suggestions.push('vocabulary list', 'word definitions', 'synonym finder');
    }
  } else if (intent === 'educational') {
    suggestions.push('practice exercises', 'interactive quiz', 'flashcards');
  } else if (intent === 'navigational') {
    suggestions.push('browse courses', 'view lessons', 'open library');
  }

  return suggestions.slice(0, 4);
}

export function analyzeQuery(
  query: string,
  config: Partial<QueryUnderstandingConfig> = {}
): QueryIntent {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };

  const { type, confidence } = detectIntent(query);
  const entities = fullConfig.enableNER ? extractEntities(query) : [];
  const expandedTerms = fullConfig.enableExpansion
    ? expandQuery(query, fullConfig.maxExpansions)
    : [];
  const suggestions = generateSuggestions(query, type, entities);

  return { type, confidence, entities, expandedTerms, suggestions };
}

export function reformulateQuery(query: string, intent: QueryIntent): string[] {
  const reformulations: string[] = [];

  if (intent.type === 'informational') {
    reformulations.push(`explain ${query}`);
    reformulations.push(`what is ${query}`);
    if (intent.entities.length > 0) {
      const mainEntity = intent.entities[0].value;
      reformulations.push(`${mainEntity} rules and examples`);
    }
  } else if (intent.type === 'educational') {
    reformulations.push(`practice ${query}`);
    reformulations.push(`${query} exercises`);
    reformulations.push(`learn ${query}`);
  }

  return [...new Set(reformulations)].slice(0, 3);
}
