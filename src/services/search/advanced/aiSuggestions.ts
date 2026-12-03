export interface AISuggestion {
  id: string;
  text: string;
  textZh: string;
  type: 'completion' | 'topic' | 'trend' | 'related' | 'correction';
  score: number;
  metadata?: Record<string, unknown>;
}

export interface TopicCluster {
  id: string;
  name: string;
  nameZh: string;
  keywords: string[];
  score: number;
  count: number;
}

export interface SearchTrend {
  query: string;
  queryZh: string;
  volume: number;
  change: number;
  category: string;
}

const TOPIC_CLUSTERS: TopicCluster[] = [
  {
    id: 'tc01', name: 'Grammar Fundamentals', nameZh: '语法基础',
    keywords: ['grammar', 'tenses', 'verbs', 'nouns', 'adjectives', 'adverbs', '语法', '时态', '动词'],
    score: 0.85, count: 150,
  },
  {
    id: 'tc02', name: 'Vocabulary Building', nameZh: '词汇积累',
    keywords: ['vocabulary', 'words', 'phrases', 'idioms', 'synonyms', '词汇', '单词', '短语'],
    score: 0.82, count: 130,
  },
  {
    id: 'tc03', name: 'Exam Preparation', nameZh: '考试准备',
    keywords: ['exam', 'test', 'ielts', 'toefl', 'gre', 'sat', '考试', '备考'],
    score: 0.88, count: 200,
  },
  {
    id: 'tc04', name: 'Academic English', nameZh: '学术英语',
    keywords: ['academic', 'essay', 'research', 'thesis', 'paper', '学术', '论文', '研究'],
    score: 0.8, count: 110,
  },
  {
    id: 'tc05', name: 'Business English', nameZh: '商务英语',
    keywords: ['business', 'email', 'presentation', 'meeting', 'negotiation', '商务', '邮件', '谈判'],
    score: 0.78, count: 95,
  },
  {
    id: 'tc06', name: 'Conversational English', nameZh: '日常会话',
    keywords: ['conversation', 'speaking', 'dialogue', 'pronunciation', '口语', '对话', '发音'],
    score: 0.83, count: 140,
  },
  {
    id: 'tc07', name: 'Reading Comprehension', nameZh: '阅读理解',
    keywords: ['reading', 'comprehension', 'passage', 'article', '阅读', '文章', '理解'],
    score: 0.81, count: 120,
  },
  {
    id: 'tc08', name: 'Writing Skills', nameZh: '写作技能',
    keywords: ['writing', 'essay', 'composition', 'paragraph', '写作', '作文', '段落'],
    score: 0.84, count: 125,
  },
  {
    id: 'tc09', name: 'Listening Skills', nameZh: '听力技能',
    keywords: ['listening', 'audio', 'podcast', 'transcript', '听力', '音频'],
    score: 0.79, count: 100,
  },
  {
    id: 'tc10', name: 'Cultural Studies', nameZh: '文化研究',
    keywords: ['culture', 'tradition', 'customs', 'society', '文化', '传统', '社会'],
    score: 0.76, count: 85,
  },
];

const SAMPLE_TRENDS: SearchTrend[] = [
  { query: 'IELTS writing task 2', queryZh: '雅思写作任务2', volume: 1200, change: 15, category: 'exam' },
  { query: 'present perfect tense', queryZh: '现在完成时', volume: 980, change: 8, category: 'grammar' },
  { query: 'business email phrases', queryZh: '商务邮件短语', volume: 850, change: 22, category: 'business' },
  { query: 'TOEFL listening tips', queryZh: '托福听力技巧', volume: 760, change: -5, category: 'exam' },
  { query: 'academic vocabulary', queryZh: '学术词汇', volume: 920, change: 12, category: 'academic' },
  { query: 'common English idioms', queryZh: '常用英语习语', volume: 680, change: 18, category: 'vocabulary' },
  { query: 'conditional sentences', queryZh: '条件句', volume: 540, change: 3, category: 'grammar' },
  { query: 'pronunciation practice', queryZh: '发音练习', volume: 1100, change: 25, category: 'speaking' },
  { query: 'reading comprehension strategies', queryZh: '阅读理解策略', volume: 890, change: 10, category: 'reading' },
  { query: 'essay structure', queryZh: '作文结构', volume: 720, change: -2, category: 'writing' },
];

function getStoredTrends(): SearchTrend[] {
  try {
    const raw = localStorage.getItem('linguaread_search_trends');
    return raw ? JSON.parse(raw) : SAMPLE_TRENDS;
  } catch {
    return SAMPLE_TRENDS;
  }
}

function storeTrends(trends: SearchTrend[]): void {
  try {
    localStorage.setItem('linguaread_search_trends', JSON.stringify(trends));
  } catch (error) {
   console.warn('[aiSuggestions.ts] Ignored error:', error);
 }
}

function trieInsert(root: TrieNode, word: string): void {
  let current = root;
  for (const char of word.toLowerCase()) {
    if (!current.children.has(char)) {
      current.children.set(char, { children: new Map(), isEnd: false, word: '' });
    }
    current = current.children.get(char)!;
  }
  current.isEnd = true;
  current.word = word;
}

function trieSearch(root: TrieNode, prefix: string): string[] {
  let current = root;
  for (const char of prefix.toLowerCase()) {
    if (!current.children.has(char)) return [];
    current = current.children.get(char)!;
  }

  const results: string[] = [];
  collectWords(current, results, 10);
  return results;
}

function collectWords(node: TrieNode, results: string[], limit: number): void {
  if (results.length >= limit) return;
  if (node.isEnd) results.push(node.word);
  for (const child of node.children.values()) {
    collectWords(child, results, limit);
  }
}

interface TrieNode {
  children: Map<string, TrieNode>;
  isEnd: boolean;
  word: string;
}

const completionTrie: TrieNode = { children: new Map(), isEnd: false, word: '' };

function initializeTrie(): void {
  if (completionTrie.children.size > 0) return;

  const phrases = [
    'present simple tense', 'present continuous tense', 'present perfect tense',
    'past simple tense', 'past continuous tense', 'past perfect tense',
    'future simple tense', 'future continuous tense', 'future perfect tense',
    'first conditional', 'second conditional', 'third conditional',
    'modal verbs', 'passive voice', 'active voice', 'reported speech',
    'relative clauses', 'gerunds and infinitives', 'phrasal verbs',
    'collocations', 'idiomatic expressions', 'synonyms and antonyms',
    'reading comprehension', 'listening comprehension', 'writing skills',
    'speaking skills', 'pronunciation tips', 'vocabulary building',
    'grammar exercises', 'exam preparation', 'test strategies',
    'IELTS preparation', 'TOEFL preparation', 'GRE preparation',
    'SAT preparation', 'business English', 'academic English',
    'essay writing', 'paragraph structure', 'thesis statement',
    'topic sentence', 'supporting details', 'conclusion paragraph',
    'introduction paragraph', 'body paragraph', 'transitional phrases',
    'coherence and cohesion', ' lexical resource', 'grammatical range',
    'task response', 'fluency and coherence', 'interactive communication',
    'pronunciation features', 'word formation', 'prefix and suffix',
    'root words', 'compound words', 'contractions', 'subject verb agreement',
    'articles and determiners', 'prepositions of time', 'prepositions of place',
    'conjunctions', 'interjections', 'countable and uncountable nouns',
    'comparative and superlative', 'adjective order', 'adverb placement',
    'conditional clauses', 'time clauses', 'purpose clauses',
    'result clauses', 'concession clauses', 'contrast clauses',
  ];

  for (const phrase of phrases) {
    trieInsert(completionTrie, phrase);
  }
}

export function getQueryCompletions(query: string, maxResults: number = 5): AISuggestion[] {
  if (!query || query.length < 2) return [];

  initializeTrie();
  const completions = trieSearch(completionTrie, query);

  return completions.slice(0, maxResults).map((text, index) => ({
    id: `ac_${Date.now()}_${index}`,
    text,
    textZh: text,
    type: 'completion' as const,
    score: 0.9 - index * 0.05,
  }));
}

export function getTopicClusters(query: string): TopicCluster[] {
  const lowerQuery = query.toLowerCase();
  const scored: TopicCluster[] = [];

  for (const cluster of TOPIC_CLUSTERS) {
    const keywordMatches = cluster.keywords.filter(kw =>
      lowerQuery.includes(kw.toLowerCase())
    ).length;

    if (keywordMatches > 0) {
      scored.push({
        ...cluster,
        score: (keywordMatches / cluster.keywords.length) * cluster.score,
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 5);
}

export function getSearchTrends(maxResults: number = 10): SearchTrend[] {
  const trends = getStoredTrends();
  return trends
    .sort((a, b) => b.volume - a.volume)
    .slice(0, maxResults);
}

export function getRelatedSuggestions(query: string, maxResults: number = 5): AISuggestion[] {
  const lowerQuery = query.toLowerCase();
  const suggestions: AISuggestion[] = [];

  const relatedTerms: Record<string, string[]> = {
    grammar: ['tenses', 'verbs', 'nouns', 'adjectives', 'adverbs', 'prepositions'],
    vocabulary: ['synonyms', 'antonyms', 'collocations', 'idioms', 'phrasal verbs'],
    reading: ['comprehension', 'passage', 'inference', 'main idea', 'detail questions'],
    writing: ['essay', 'paragraph', 'thesis', 'introduction', 'conclusion'],
    listening: ['audio', 'transcript', 'note-taking', 'inference', 'detail'],
    speaking: ['pronunciation', 'fluency', 'conversation', 'presentation', 'debate'],
    exam: ['preparation', 'strategy', 'practice', 'tips', 'scoring'],
  };

  for (const [key, related] of Object.entries(relatedTerms)) {
    if (lowerQuery.includes(key)) {
      for (const term of related) {
        suggestions.push({
          id: `rs_${key}_${term}`,
          text: `${term} ${key}`,
          textZh: term,
          type: 'related',
          score: 0.75 + Math.random() * 0.15,
        });
      }
    }
  }

  suggestions.sort((a, b) => b.score - a.score);
  return suggestions.slice(0, maxResults);
}

export function getSmartRankings(
  query: string,
  results: Array<{ text: string; score: number }>
): Array<{ text: string; score: number; boost: number }> {
  const lowerQuery = query.toLowerCase();
  const topics = getTopicClusters(query);

  return results.map(result => {
    let boost = 1.0;
    const lowerResult = result.text.toLowerCase();

    if (lowerResult.includes(lowerQuery)) boost *= 1.5;

    for (const topic of topics) {
      if (topic.keywords.some(kw => lowerResult.includes(kw.toLowerCase()))) {
        boost *= 1.2;
      }
    }

    return {
      ...result,
      score: result.score * boost,
      boost,
    };
  });
}

export function updateTrends(query: string): void {
  const trends = getStoredTrends();
  const existing = trends.find(t => t.query.toLowerCase() === query.toLowerCase());

  if (existing) {
    existing.volume += 1;
  } else {
    trends.push({
      query,
      queryZh: query,
      volume: 1,
      change: 100,
      category: 'other',
    });
  }

  trends.sort((a, b) => b.volume - a.volume);
  storeTrends(trends.slice(0, 50));
}

export function getAutocompleteSuggestions(query: string): AISuggestion[] {
  const completions = getQueryCompletions(query);
  const related = getRelatedSuggestions(query);

  return [...completions, ...related].slice(0, 8);
}
