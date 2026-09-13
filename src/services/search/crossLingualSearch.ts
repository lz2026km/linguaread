export interface CrossLingualResult {
  id: string;
  score: number;
  matchedTerms: string[];
  translationUsed: boolean;
  metadata: Record<string, unknown>;
}

export interface CrossLingualConfig {
  maxResults: number;
  enableDictionary: boolean;
  enableCJKTokenization: boolean;
  bilingualBoost: number;
}

const DEFAULT_CONFIG: CrossLingualConfig = {
  maxResults: 20,
  enableDictionary: true,
  enableCJKTokenization: true,
  bilingualBoost: 0.2,
};

const EN_ZH_DICTIONARY: Record<string, string> = {
  'hello': '你好', 'goodbye': '再见', 'thank': '谢谢', 'please': '请',
  'grammar': '语法', 'vocabulary': '词汇', 'pronunciation': '发音',
  'reading': '阅读', 'writing': '写作', 'listening': '听力',
  'speaking': '口语', 'article': '文章', 'course': '课程',
  'quiz': '测试', 'exam': '考试', 'lesson': '课', 'practice': '练习',
  'beginner': '初学者', 'intermediate': '中级', 'advanced': '高级',
  'noun': '名词', 'verb': '动词', 'adjective': '形容词',
  'adverb': '副词', 'preposition': '介词', 'conjunction': '连词',
  'tense': '时态', 'past': '过去', 'present': '现在', 'future': '未来',
  'perfect': '完成', 'continuous': '进行', 'simple': '简单',
  'progressive': '进行', 'conditional': '条件', 'subjunctive': '虚拟',
  'question': '问题', 'answer': '答案', 'example': '例子',
  'definition': '定义', 'meaning': '意思', 'synonym': '同义词',
  'antonym': '反义词', 'phrase': '短语', 'idiom': '习语',
  'sentence': '句子', 'paragraph': '段落', 'essay': '作文',
  'story': '故事', 'dialogue': '对话',
  'teacher': '老师', 'student': '学生', 'school': '学校',
  'book': '书', 'note': '笔记', 'summary': '总结',
  'review': '复习', 'test': '测试', 'score': '分数',
  'level': '水平', 'difficulty': '难度', 'easy': '容易',
  'hard': '困难', 'learn': '学习',
  'understand': '理解', 'remember': '记住', 'forget': '忘记',
  'repeat': '重复', 'improve': '提高', 'master': '掌握',
};

const ZH_EN_DICTIONARY: Record<string, string> = {};
for (const [en, zh] of Object.entries(EN_ZH_DICTIONARY)) {
  ZH_EN_DICTIONARY[zh] = en;
}

function tokenizeCJK(text: string): string[] {
  const tokens: string[] = [];
  let current = '';

  for (const char of text) {
    const code = char.charCodeAt(0);
    if (code >= 0x4e00 && code <= 0x9fff) {
      if (current) {
        tokens.push(current);
        current = '';
      }
      tokens.push(char);
    } else if (code >= 0x3400 && code <= 0x4dbf) {
      if (current) {
        tokens.push(current);
        current = '';
      }
      tokens.push(char);
    } else if (char.trim()) {
      current += char;
    } else {
      if (current) {
        tokens.push(current);
        current = '';
      }
    }
  }

  if (current) tokens.push(current);
  return tokens;
}

function isCJK(text: string): boolean {
  for (const char of text) {
    const code = char.charCodeAt(0);
    if (code >= 0x4e00 && code <= 0x9fff) return true;
    if (code >= 0x3400 && code <= 0x4dbf) return true;
  }
  return false;
}

function translateQuery(query: string): { en: string; zh: string; translated: boolean } {
  if (isCJK(query)) {
    const words = tokenizeCJK(query);
    const translated = words.map(w => ZH_EN_DICTIONARY[w] || w).filter(Boolean);
    return {
      en: translated.join(' '),
      zh: query,
      translated: translated.some(t => t !== query),
    };
  }

  const words = query.toLowerCase().split(/\s+/);
  const zhParts = words.map(w => EN_ZH_DICTIONARY[w] || '');
  const hasTranslation = zhParts.some(z => z.length > 0);

  return {
    en: query,
    zh: hasTranslation ? zhParts.filter(Boolean).join('') : query,
    translated: hasTranslation,
  };
}

function tokenizeBilingual(text: string): string[] {
  if (isCJK(text)) {
    return tokenizeCJK(text);
  }
  return text.toLowerCase().split(/\s+/).filter(w => w.length > 1);
}

export function crossLingualSearch(
  query: string,
  corpus: Array<{ id: string; text: string; textZh?: string; metadata?: Record<string, unknown> }>,
  config: Partial<CrossLingualConfig> = {}
): CrossLingualResult[] {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const { en, zh, translated } = translateQuery(query);

  const queryTokensEn = tokenizeBilingual(en);
  const queryTokensZh = tokenizeBilingual(zh);

  const results: CrossLingualResult[] = [];

  for (const entry of corpus) {
    let score = 0;
    const matchedTerms: string[] = [];
    const entryText = entry.text.toLowerCase();
    const entryTextZh = entry.textZh || '';

    for (const token of queryTokensEn) {
      if (entryText.includes(token)) {
        score += 1;
        matchedTerms.push(token);
      }
    }

    for (const token of queryTokensZh) {
      if (entryTextZh.includes(token)) {
        score += 1;
        matchedTerms.push(token);
      }
    }

    if (score > 0 && fullConfig.bilingualBoost > 0) {
      const hasEnMatch = queryTokensEn.some(t => entryText.includes(t));
      const hasZhMatch = queryTokensZh.some(t => entryTextZh.includes(t));
      if (hasEnMatch && hasZhMatch) {
        score *= (1 + fullConfig.bilingualBoost);
      }
    }

    if (score > 0) {
      results.push({
        id: entry.id,
        score: score / Math.max(queryTokensEn.length + queryTokensZh.length, 1),
        matchedTerms,
        translationUsed: translated,
        metadata: entry.metadata || {},
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, fullConfig.maxResults);
}

export function expandBilingualQuery(query: string): string[] {
  const translations = translateQuery(query);
  const expansions: string[] = [query];

  if (translations.en !== query) expansions.push(translations.en);
  if (translations.zh !== query) expansions.push(translations.zh);

  const tokens = isCJK(query) ? tokenizeCJK(query) : query.toLowerCase().split(/\s+/);
  for (const token of tokens) {
    if (isCJK(token) && ZH_EN_DICTIONARY[token]) {
      expansions.push(ZH_EN_DICTIONARY[token]);
    } else if (EN_ZH_DICTIONARY[token]) {
      expansions.push(EN_ZH_DICTIONARY[token]);
    }
  }

  return [...new Set(expansions)];
}

export function detectLanguage(text: string): 'en' | 'zh' | 'mixed' {
  let cjkCount = 0;
  let latinCount = 0;
  for (const char of text) {
    const code = char.charCodeAt(0);
    if (code >= 0x4e00 && code <= 0x9fff) cjkCount++;
    else if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) latinCount++;
  }
  if (cjkCount > 0 && latinCount > 0) return 'mixed';
  if (cjkCount > 0) return 'zh';
  return 'en';
}
