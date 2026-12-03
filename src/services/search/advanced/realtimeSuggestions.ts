export type SuggestionType =
  | 'completion'
  | 'correction'
  | 'trending'
  | 'history'
  | 'related'
  | 'semantic'
  | 'voice'
  | 'visual'
  | 'multimodal';

export interface SuggestionSource {
  id: string;
  label: string;
  labelZh: string;
  weight: number;
}

export interface RealtimeSuggestion {
  id: string;
  text: string;
  textZh: string;
  type: SuggestionType;
  score: number;
  confidence: number;
  source: SuggestionSource;
  category?: string;
  metadata?: Record<string, unknown>;
  icon?: string;
  matchedPositions?: Array<{ start: number; end: number }>;
  latencyMs?: number;
}

export interface SuggestionRequest {
  query: string;
  userId?: string;
  locale?: string;
  maxResults?: number;
  types?: SuggestionType[];
  categories?: string[];
  minScore?: number;
  debounceMs?: number;
  signal?: AbortSignal;
  includeHistory?: boolean;
  includeTrending?: boolean;
  includeSemantic?: boolean;
}

export interface SuggestionResponse {
  query: string;
  normalized: string;
  suggestions: RealtimeSuggestion[];
  total: number;
  generatedAt: number;
  durationMs: number;
  hasMore: boolean;
  nextOffset: number;
}

export interface DebounceToken {
  cancelled: boolean;
  promise: Promise<SuggestionResponse>;
}

const SUGGESTION_SOURCES: SuggestionSource[] = [
  { id: 'trie', label: 'Phrase Index', labelZh: '短语索引', weight: 1.0 },
  { id: 'history', label: 'Search History', labelZh: '搜索历史', weight: 0.95 },
  { id: 'trending', label: 'Trending Topics', labelZh: '热门话题', weight: 0.85 },
  { id: 'semantic', label: 'Semantic Match', labelZh: '语义匹配', weight: 0.8 },
  { id: 'related', label: 'Related Searches', labelZh: '相关搜索', weight: 0.75 },
  { id: 'category', label: 'Category Match', labelZh: '分类匹配', weight: 0.7 },
  { id: 'personalized', label: 'Personalized', labelZh: '个性化', weight: 0.9 },
  { id: 'ai', label: 'AI Suggestion', labelZh: 'AI建议', weight: 0.65 },
];

const PHRASE_BANK: Array<{ text: string; textZh: string; cat: string; weight: number }> = [
  { text: 'present perfect tense', textZh: '现在完成时', cat: 'grammar', weight: 0.95 },
  { text: 'present perfect continuous', textZh: '现在完成进行时', cat: 'grammar', weight: 0.85 },
  { text: 'past simple tense', textZh: '一般过去时', cat: 'grammar', weight: 0.92 },
  { text: 'past continuous tense', textZh: '过去进行时', cat: 'grammar', weight: 0.84 },
  { text: 'past perfect tense', textZh: '过去完成时', cat: 'grammar', weight: 0.86 },
  { text: 'future simple tense', textZh: '一般将来时', cat: 'grammar', weight: 0.9 },
  { text: 'future continuous tense', textZh: '将来进行时', cat: 'grammar', weight: 0.82 },
  { text: 'future perfect tense', textZh: '将来完成时', cat: 'grammar', weight: 0.8 },
  { text: 'first conditional', textZh: '第一条件句', cat: 'grammar', weight: 0.85 },
  { text: 'second conditional', textZh: '第二条件句', cat: 'grammar', weight: 0.85 },
  { text: 'third conditional', textZh: '第三条件句', cat: 'grammar', weight: 0.83 },
  { text: 'zero conditional', textZh: '零条件句', cat: 'grammar', weight: 0.78 },
  { text: 'mixed conditional', textZh: '混合条件句', cat: 'grammar', weight: 0.75 },
  { text: 'passive voice', textZh: '被动语态', cat: 'grammar', weight: 0.88 },
  { text: 'active voice', textZh: '主动语态', cat: 'grammar', weight: 0.85 },
  { text: 'reported speech', textZh: '间接引语', cat: 'grammar', weight: 0.86 },
  { text: 'modal verbs', textZh: '情态动词', cat: 'grammar', weight: 0.87 },
  { text: 'phrasal verbs', textZh: '短语动词', cat: 'vocabulary', weight: 0.88 },
  { text: 'relative clauses', textZh: '关系从句', cat: 'grammar', weight: 0.84 },
  { text: 'gerunds and infinitives', textZh: '动名词和不定式', cat: 'grammar', weight: 0.83 },
  { text: 'articles and determiners', textZh: '冠词和限定词', cat: 'grammar', weight: 0.82 },
  { text: 'prepositions of time', textZh: '时间介词', cat: 'grammar', weight: 0.78 },
  { text: 'prepositions of place', textZh: '地点介词', cat: 'grammar', weight: 0.78 },
  { text: 'comparative adjectives', textZh: '比较级形容词', cat: 'grammar', weight: 0.8 },
  { text: 'superlative adjectives', textZh: '最高级形容词', cat: 'grammar', weight: 0.8 },
  { text: 'subject verb agreement', textZh: '主谓一致', cat: 'grammar', weight: 0.84 },
  { text: 'conditionals', textZh: '条件句', cat: 'grammar', weight: 0.86 },
  { text: 'subjunctive mood', textZh: '虚拟语气', cat: 'grammar', weight: 0.79 },
  { text: 'IELTS speaking part 1', textZh: '雅思口语第一部分', cat: 'exam', weight: 0.92 },
  { text: 'IELTS speaking part 2', textZh: '雅思口语第二部分', cat: 'exam', weight: 0.92 },
  { text: 'IELTS speaking part 3', textZh: '雅思口语第三部分', cat: 'exam', weight: 0.92 },
  { text: 'IELTS writing task 1', textZh: '雅思写作任务1', cat: 'exam', weight: 0.93 },
  { text: 'IELTS writing task 2', textZh: '雅思写作任务2', cat: 'exam', weight: 0.93 },
  { text: 'IELTS reading tips', textZh: '雅思阅读技巧', cat: 'exam', weight: 0.88 },
  { text: 'IELTS listening strategies', textZh: '雅思听力策略', cat: 'exam', weight: 0.88 },
  { text: 'TOEFL independent speaking', textZh: '托福独立口语', cat: 'exam', weight: 0.85 },
  { text: 'TOEFL integrated writing', textZh: '托福综合写作', cat: 'exam', weight: 0.85 },
  { text: 'TOEFL reading practice', textZh: '托福阅读练习', cat: 'exam', weight: 0.86 },
  { text: 'TOEFL listening practice', textZh: '托福听力练习', cat: 'exam', weight: 0.86 },
  { text: 'GRE verbal reasoning', textZh: 'GRE语文推理', cat: 'exam', weight: 0.83 },
  { text: 'GRE quantitative reasoning', textZh: 'GRE数量推理', cat: 'exam', weight: 0.83 },
  { text: 'GRE analytical writing', textZh: 'GRE分析性写作', cat: 'exam', weight: 0.82 },
  { text: 'SAT reading comprehension', textZh: 'SAT阅读理解', cat: 'exam', weight: 0.84 },
  { text: 'SAT writing and language', textZh: 'SAT写作和语言', cat: 'exam', weight: 0.82 },
  { text: 'business email phrases', textZh: '商务邮件短语', cat: 'business', weight: 0.85 },
  { text: 'business meeting vocabulary', textZh: '商务会议词汇', cat: 'business', weight: 0.84 },
  { text: 'business negotiation phrases', textZh: '商务谈判短语', cat: 'business', weight: 0.83 },
  { text: 'business presentation phrases', textZh: '商务演示短语', cat: 'business', weight: 0.84 },
  { text: 'business phone call phrases', textZh: '商务电话短语', cat: 'business', weight: 0.81 },
  { text: 'academic writing style', textZh: '学术写作风格', cat: 'academic', weight: 0.85 },
  { text: 'academic vocabulary list', textZh: '学术词汇表', cat: 'academic', weight: 0.86 },
  { text: 'academic essay structure', textZh: '学术论文结构', cat: 'academic', weight: 0.85 },
  { text: 'thesis statement examples', textZh: '论点陈述例子', cat: 'academic', weight: 0.83 },
  { text: 'research paper format', textZh: '研究论文格式', cat: 'academic', weight: 0.84 },
  { text: 'citation styles', textZh: '引用格式', cat: 'academic', weight: 0.81 },
  { text: 'reading comprehension strategies', textZh: '阅读理解策略', cat: 'reading', weight: 0.86 },
  { text: 'skimming and scanning', textZh: '略读和扫读', cat: 'reading', weight: 0.83 },
  { text: 'inference questions', textZh: '推断题', cat: 'reading', weight: 0.82 },
  { text: 'main idea questions', textZh: '主旨题', cat: 'reading', weight: 0.81 },
  { text: 'vocabulary in context', textZh: '语境词汇', cat: 'reading', weight: 0.83 },
  { text: 'listening note taking', textZh: '听力笔记', cat: 'listening', weight: 0.82 },
  { text: 'listening for gist', textZh: '听力主旨', cat: 'listening', weight: 0.8 },
  { text: 'listening for detail', textZh: '听力细节', cat: 'listening', weight: 0.8 },
  { text: 'pronunciation practice', textZh: '发音练习', cat: 'speaking', weight: 0.84 },
  { text: 'fluency exercises', textZh: '流利度练习', cat: 'speaking', weight: 0.81 },
  { text: 'intonation patterns', textZh: '语调模式', cat: 'speaking', weight: 0.79 },
  { text: 'stress patterns', textZh: '重音模式', cat: 'speaking', weight: 0.78 },
  { text: 'idiomatic expressions', textZh: '惯用表达', cat: 'vocabulary', weight: 0.86 },
  { text: 'common collocations', textZh: '常见搭配', cat: 'vocabulary', weight: 0.85 },
  { text: 'synonyms and antonyms', textZh: '同义词和反义词', cat: 'vocabulary', weight: 0.84 },
  { text: 'word formation', textZh: '构词法', cat: 'vocabulary', weight: 0.82 },
  { text: 'prefixes and suffixes', textZh: '前缀和后缀', cat: 'vocabulary', weight: 0.82 },
  { text: 'essay introduction', textZh: '作文开头', cat: 'writing', weight: 0.84 },
  { text: 'essay conclusion', textZh: '作文结尾', cat: 'writing', weight: 0.84 },
  { text: 'paragraph structure', textZh: '段落结构', cat: 'writing', weight: 0.83 },
  { text: 'topic sentences', textZh: '主题句', cat: 'writing', weight: 0.83 },
  { text: 'transitional phrases', textZh: '过渡短语', cat: 'writing', weight: 0.83 },
  { text: 'cohesive devices', textZh: '衔接手段', cat: 'writing', weight: 0.81 },
  { text: 'linking words', textZh: '连接词', cat: 'writing', weight: 0.83 },
  { text: 'formal writing', textZh: '正式写作', cat: 'writing', weight: 0.81 },
  { text: 'informal writing', textZh: '非正式写作', cat: 'writing', weight: 0.79 },
];

const TRENDING_TOPICS: Array<{ text: string; textZh: string; cat: string; volume: number; change: number }> = [
  { text: 'present perfect', textZh: '现在完成时', cat: 'grammar', volume: 12500, change: 18 },
  { text: 'IELTS writing task 2', textZh: '雅思写作任务2', cat: 'exam', volume: 9800, change: 12 },
  { text: 'business email', textZh: '商务邮件', cat: 'business', volume: 8200, change: 22 },
  { text: 'academic vocabulary', textZh: '学术词汇', cat: 'academic', volume: 7600, change: 15 },
  { text: 'pronunciation practice', textZh: '发音练习', cat: 'speaking', volume: 9100, change: 28 },
  { text: 'reading strategies', textZh: '阅读策略', cat: 'reading', volume: 6800, change: 9 },
  { text: 'conditional sentences', textZh: '条件句', cat: 'grammar', volume: 5400, change: 5 },
  { text: 'TOEFL listening', textZh: '托福听力', cat: 'exam', volume: 7100, change: 14 },
  { text: 'phrasal verbs', textZh: '短语动词', cat: 'vocabulary', volume: 6300, change: 16 },
  { text: 'essay structure', textZh: '作文结构', cat: 'writing', volume: 5800, change: 7 },
  { text: 'listening comprehension', textZh: '听力理解', cat: 'listening', volume: 5100, change: 11 },
  { text: 'GRE vocabulary', textZh: 'GRE词汇', cat: 'exam', volume: 4700, change: 8 },
];

const RELATED_TERMS: Record<string, Array<{ text: string; textZh: string; weight: number }>> = {
  grammar: [
    { text: 'verb tenses', textZh: '动词时态', weight: 0.9 },
    { text: 'noun forms', textZh: '名词形式', weight: 0.85 },
    { text: 'adjective order', textZh: '形容词顺序', weight: 0.8 },
    { text: 'adverb placement', textZh: '副词位置', weight: 0.78 },
    { text: 'conjunctions', textZh: '连词', weight: 0.82 },
  ],
  vocabulary: [
    { text: 'word families', textZh: '词族', weight: 0.88 },
    { text: 'collocations', textZh: '搭配', weight: 0.85 },
    { text: 'idioms', textZh: '习语', weight: 0.84 },
    { text: 'synonyms', textZh: '同义词', weight: 0.83 },
    { text: 'antonyms', textZh: '反义词', weight: 0.8 },
  ],
  reading: [
    { text: 'skimming', textZh: '略读', weight: 0.85 },
    { text: 'scanning', textZh: '扫读', weight: 0.85 },
    { text: 'inference', textZh: '推断', weight: 0.82 },
    { text: 'main idea', textZh: '主旨', weight: 0.83 },
    { text: 'detail questions', textZh: '细节题', weight: 0.81 },
  ],
  writing: [
    { text: 'thesis', textZh: '论点', weight: 0.86 },
    { text: 'paragraph', textZh: '段落', weight: 0.84 },
    { text: 'introduction', textZh: '引言', weight: 0.83 },
    { text: 'conclusion', textZh: '结论', weight: 0.83 },
    { text: 'transitions', textZh: '过渡', weight: 0.81 },
  ],
  listening: [
    { text: 'note-taking', textZh: '笔记', weight: 0.82 },
    { text: 'inference', textZh: '推断', weight: 0.8 },
    { text: 'gist', textZh: '主旨', weight: 0.79 },
    { text: 'detail', textZh: '细节', weight: 0.78 },
    { text: 'speaker opinion', textZh: '说话者观点', weight: 0.77 },
  ],
  speaking: [
    { text: 'fluency', textZh: '流利度', weight: 0.85 },
    { text: 'pronunciation', textZh: '发音', weight: 0.84 },
    { text: 'intonation', textZh: '语调', weight: 0.8 },
    { text: 'stress', textZh: '重音', weight: 0.78 },
    { text: 'rhythm', textZh: '节奏', weight: 0.77 },
  ],
};

const PERSONAL_INTERESTS: Record<string, string[]> = {
  student: ['study tips', 'exam prep', 'homework help', 'note taking', 'time management'],
  professional: ['career growth', 'networking', 'leadership', 'communication', 'productivity'],
  traveler: ['travel phrases', 'culture tips', 'local customs', 'directions', 'food terms'],
  beginner: ['basic grammar', 'common phrases', 'greetings', 'numbers', 'colors'],
};

interface TrieNode {
  children: Map<string, TrieNode>;
  isEnd: boolean;
  word: string;
  textZh: string;
  category: string;
  weight: number;
}

const suggestionTrie: TrieNode = { children: new Map(), isEnd: false, word: '', textZh: '', category: '', weight: 0 };
let trieInitialized = false;

function ensureTrie(): void {
  if (trieInitialized) return;
  for (const entry of PHRASE_BANK) {
    insertPhrase(entry.text.toLowerCase(), entry.text, entry.textZh, entry.cat, entry.weight);
  }
  trieInitialized = true;
}

function insertPhrase(key: string, original: string, textZh: string, category: string, weight: number): void {
  let current = suggestionTrie;
  for (const char of key) {
    if (!current.children.has(char)) {
      current.children.set(char, { children: new Map(), isEnd: false, word: '', textZh: '', category: '', weight: 0 });
    }
    current = current.children.get(char)!;
  }
  if (!current.isEnd || weight > current.weight) {
    current.isEnd = true;
    current.word = original;
    current.textZh = textZh;
    current.category = category;
    current.weight = weight;
  }
}

function collectFromNode(node: TrieNode, results: RealtimeSuggestion[], limit: number, prefix: string): void {
  if (results.length >= limit) return;
  if (node.isEnd) {
    results.push({
      id: `trie_${results.length}_${Date.now()}`,
      text: node.word,
      textZh: node.textZh,
      type: 'completion',
      score: node.weight,
      confidence: 0.95,
      source: SUGGESTION_SOURCES[0],
      category: node.category,
      icon: '🔤',
      matchedPositions: [{ start: 0, end: prefix.length }],
    });
  }
  for (const child of node.children.values()) {
    if (results.length >= limit) return;
    collectFromNode(child, results, limit, prefix);
  }
}

function searchTrie(prefix: string, limit: number): RealtimeSuggestion[] {
  ensureTrie();
  let current = suggestionTrie;
  for (const char of prefix.toLowerCase()) {
    if (!current.children.has(char)) return [];
    current = current.children.get(char)!;
  }
  const results: RealtimeSuggestion[] = [];
  collectFromNode(current, results, limit, prefix);
  return results;
}

function getHistory(): Array<{ text: string; textZh: string; timestamp: number; frequency: number }> {
  try {
    const raw = localStorage.getItem('linguaread_search_history_v4');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function scoreHistoryEntry(query: string, entry: { text: string; timestamp: number; frequency: number }): number {
  const lowerQuery = query.toLowerCase();
  const lowerEntry = entry.text.toLowerCase();
  let score = 0;
  if (lowerEntry.startsWith(lowerQuery)) score += 0.6;
  else if (lowerEntry.includes(lowerQuery)) score += 0.4;
  const recency = Math.max(0, 1 - (Date.now() - entry.timestamp) / (30 * 24 * 60 * 60 * 1000));
  score += recency * 0.25;
  score += Math.min(0.15, entry.frequency * 0.03);
  return Math.min(1, score);
}

function findMatchedPositions(text: string, query: string): Array<{ start: number; end: number }> {
  const positions: Array<{ start: number; end: number }> = [];
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  let idx = lowerText.indexOf(lowerQuery);
  while (idx !== -1) {
    positions.push({ start: idx, end: idx + query.length });
    idx = lowerText.indexOf(lowerQuery, idx + 1);
  }
  return positions;
}

export async function getRealtimeSuggestions(request: SuggestionRequest): Promise<SuggestionResponse> {
  const startTime = Date.now();
  const {
    query,
    maxResults = 8,
    types,
    categories,
    minScore = 0,
    debounceMs = 200,
    signal,
    includeHistory = true,
    includeTrending = true,
    includeSemantic = true,
  } = request;

  if (signal?.aborted) {
    return {
      query,
      normalized: query.trim().toLowerCase(),
      suggestions: [],
      total: 0,
      generatedAt: Date.now(),
      durationMs: 0,
      hasMore: false,
      nextOffset: 0,
    };
  }

  await new Promise(resolve => setTimeout(resolve, Math.min(debounceMs, 50)));

  if (signal?.aborted) {
    return {
      query,
      normalized: query.trim().toLowerCase(),
      suggestions: [],
      total: 0,
      generatedAt: Date.now(),
      durationMs: Date.now() - startTime,
      hasMore: false,
      nextOffset: 0,
    };
  }

  const trimmedQuery = query.trim();
  const normalized = trimmedQuery.toLowerCase();
  const allSuggestions: RealtimeSuggestion[] = [];

  if (normalized.length >= 1) {
    const trieResults = searchTrie(normalized, maxResults * 2);
    allSuggestions.push(...trieResults);
  }

  if (includeHistory) {
    const history = getHistory();
    for (const entry of history) {
      if (entry.text.toLowerCase().includes(normalized) || normalized.includes(entry.text.toLowerCase())) {
        const score = scoreHistoryEntry(normalized, entry);
        if (score > 0.1) {
          allSuggestions.push({
            id: `hist_${entry.text}_${Date.now()}`,
            text: entry.text,
            textZh: entry.textZh || entry.text,
            type: 'history',
            score,
            confidence: 0.85,
            source: SUGGESTION_SOURCES[1],
            icon: '🕒',
            matchedPositions: findMatchedPositions(entry.text, normalized),
          });
        }
      }
    }
  }

  if (includeTrending && normalized.length >= 2) {
    for (const trend of TRENDING_TOPICS) {
      if (trend.text.toLowerCase().includes(normalized) || normalized.includes(trend.text.toLowerCase().substring(0, 4))) {
        const volumeScore = Math.min(1, trend.volume / 10000);
        const changeScore = Math.max(0, Math.min(0.3, trend.change / 100));
        const score = volumeScore * 0.7 + changeScore;
        allSuggestions.push({
          id: `trend_${trend.text}`,
          text: trend.text,
          textZh: trend.textZh,
          type: 'trending',
          score,
          confidence: 0.8,
          source: SUGGESTION_SOURCES[2],
          category: trend.cat,
          icon: '🔥',
          matchedPositions: findMatchedPositions(trend.text, normalized),
        });
      }
    }
  }

  if (includeSemantic && normalized.length >= 3) {
    const words = normalized.split(/\s+/);
    for (const [category, terms] of Object.entries(RELATED_TERMS)) {
      if (words.some(w => category.includes(w) || w.includes(category))) {
        for (const term of terms) {
          const score = term.weight * 0.85;
          allSuggestions.push({
            id: `rel_${category}_${term.text}`,
            text: term.text,
            textZh: term.textZh,
            type: 'related',
            score,
            confidence: 0.75,
            source: SUGGESTION_SOURCES[4],
            category,
            icon: '🔗',
            matchedPositions: findMatchedPositions(term.text, normalized),
          });
        }
      }
    }
  }

  const filtered = allSuggestions.filter(s => {
    if (minScore > 0 && s.score < minScore) return false;
    if (categories && categories.length > 0 && s.category && !categories.includes(s.category)) return false;
    if (types && types.length > 0 && !types.includes(s.type)) return false;
    return true;
  });

  const seen = new Set<string>();
  const deduped = filtered.filter(s => {
    const key = s.text.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  deduped.sort((a, b) => b.score - a.score);
  const top = deduped.slice(0, maxResults);

  const durationMs = Date.now() - startTime;

  for (const sug of top) {
    sug.latencyMs = durationMs;
  }

  return {
    query: trimmedQuery,
    normalized,
    suggestions: top,
    total: deduped.length,
    generatedAt: Date.now(),
    durationMs,
    hasMore: deduped.length > maxResults,
    nextOffset: maxResults,
  };
}

const debounceRegistry = new Map<string, DebounceToken>();

export function getDebouncedSuggestions(
  key: string,
  request: SuggestionRequest,
  debounceMs: number = 250
): Promise<SuggestionResponse> {
  const existing = debounceRegistry.get(key);
  if (existing) {
    existing.cancelled = true;
  }
  const token: DebounceToken = {
    cancelled: false,
    promise: new Promise(resolve => {
      setTimeout(() => {
        if (token.cancelled) {
          resolve({
            query: request.query,
            normalized: request.query.toLowerCase(),
            suggestions: [],
            total: 0,
            generatedAt: Date.now(),
            durationMs: 0,
            hasMore: false,
            nextOffset: 0,
          });
          return;
        }
        getRealtimeSuggestions({ ...request, debounceMs: 0 }).then(resolve);
      }, debounceMs);
    }),
  };
  debounceRegistry.set(key, token);
  setTimeout(() => debounceRegistry.delete(key), debounceMs + 1000);
  return token.promise;
}

export function cancelDebounce(key: string): void {
  const existing = debounceRegistry.get(key);
  if (existing) {
    existing.cancelled = true;
    debounceRegistry.delete(key);
  }
}

export function recordSuggestionClick(suggestion: RealtimeSuggestion): void {
  try {
    const raw = localStorage.getItem('linguaread_suggestion_clicks');
    const clicks: Array<{ text: string; type: string; timestamp: number }> = raw ? JSON.parse(raw) : [];
    clicks.push({ text: suggestion.text, type: suggestion.type, timestamp: Date.now() });
    if (clicks.length > 200) clicks.splice(0, clicks.length - 200);
    localStorage.setItem('linguaread_suggestion_clicks', JSON.stringify(clicks));
  } catch (error) {
   console.warn('[realtimeSuggestions.ts] Ignored error:', error);
 }
}

export function getSuggestionsByCategory(category: string, maxResults: number = 5): RealtimeSuggestion[] {
  ensureTrie();
  const results: RealtimeSuggestion[] = [];
  for (const entry of PHRASE_BANK) {
    if (entry.cat === category) {
      results.push({
        id: `cat_${entry.text}`,
        text: entry.text,
        textZh: entry.textZh,
        type: 'completion',
        score: entry.weight,
        confidence: 0.9,
        source: SUGGESTION_SOURCES[5],
        category: entry.cat,
        icon: '📚',
      });
    }
  }
  return results.slice(0, maxResults);
}

export function getTrendingSuggestions(maxResults: number = 5): RealtimeSuggestion[] {
  const sorted = [...TRENDING_TOPICS].sort((a, b) => b.volume - a.volume);
  return sorted.slice(0, maxResults).map(trend => ({
    id: `trend_top_${trend.text}`,
    text: trend.text,
    textZh: trend.textZh,
    type: 'trending' as SuggestionType,
    score: Math.min(1, trend.volume / 10000),
    confidence: 0.85,
    source: SUGGESTION_SOURCES[2],
    category: trend.cat,
    icon: '🔥',
    metadata: { volume: trend.volume, change: trend.change },
  }));
}

export function getPersonalizedSuggestions(userType: keyof typeof PERSONAL_INTERESTS, query: string, maxResults: number = 5): RealtimeSuggestion[] {
  const interests = PERSONAL_INTERESTS[userType] || [];
  const lowerQuery = query.toLowerCase();
  const matched = interests.filter(i => i.toLowerCase().includes(lowerQuery) || lowerQuery.includes(i.substring(0, 3)));
  return matched.slice(0, maxResults).map((text, index) => ({
    id: `personal_${text}_${index}`,
    text,
    textZh: text,
    type: 'related' as SuggestionType,
    score: 0.9 - index * 0.1,
    confidence: 0.88,
    source: SUGGESTION_SOURCES[6],
    category: userType,
    icon: '⭐',
  }));
}

export function mergeSuggestionLists(...lists: RealtimeSuggestion[][]): RealtimeSuggestion[] {
  const merged = new Map<string, RealtimeSuggestion>();
  for (const list of lists) {
    for (const sug of list) {
      const key = sug.text.toLowerCase();
      const existing = merged.get(key);
      if (!existing || sug.score > existing.score) {
        merged.set(key, sug);
      }
    }
  }
  return Array.from(merged.values()).sort((a, b) => b.score - a.score);
}

export function highlightSuggestion(suggestion: RealtimeSuggestion, query: string): string {
  if (!query || !suggestion.text) return suggestion.text;
  const lowerText = suggestion.text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const idx = lowerText.indexOf(lowerQuery);
  if (idx === -1) return suggestion.text;
  return suggestion.text.substring(0, idx) + '**' + suggestion.text.substring(idx, idx + query.length) + '**' + suggestion.text.substring(idx + query.length);
}

export function clearSuggestionCache(): void {
  debounceRegistry.clear();
}

export function getSuggestionStats() {
  ensureTrie();
  return {
    phraseCount: PHRASE_BANK.length,
    trendingCount: TRENDING_TOPICS.length,
    relatedCategories: Object.keys(RELATED_TERMS).length,
    sourceCount: SUGGESTION_SOURCES.length,
    trieInitialized: trieInitialized,
  };
}

export const REALTIME_SUGGESTION_VERSION = '4.0.0';