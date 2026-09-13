export interface MultilingualQuery {
  original: string;
  normalized: string;
  language: 'zh' | 'en' | 'mixed';
  tokens: string[];
}

export interface MultilingualResult {
  id: string;
  title: string;
  titleZh: string;
  content: string;
  language: string;
  relevanceScore: number;
}

const CHINESE_CHAR_REGEX = /[\u4e00-\u9fff]/;
const ENGLISH_CHAR_REGEX = /[a-zA-Z]/;

export function detectLanguage(text: string): 'zh' | 'en' | 'mixed' {
  const chineseChars = (text.match(CHINESE_CHAR_REGEX) || []).length;
  const englishChars = (text.match(ENGLISH_CHAR_REGEX) || []).length;
  const total = chineseChars + englishChars;

  if (total === 0) return 'en';
  const chineseRatio = chineseChars / total;

  if (chineseRatio > 0.6) return 'zh';
  if (chineseRatio < 0.2) return 'en';
  return 'mixed';
}

export function normalizeQuery(query: string): MultilingualQuery {
  const language = detectLanguage(query);
  const normalized = query.toLowerCase().trim();

  const tokens: string[] = [];
  if (language === 'zh' || language === 'mixed') {
    for (const char of normalized) {
      if (CHINESE_CHAR_REGEX.test(char)) {
        tokens.push(char);
      }
    }
  }
  const englishTokens = normalized.split(/\s+/).filter(t => ENGLISH_CHAR_REGEX.test(t));
  tokens.push(...englishTokens);

  return { original: query, normalized, language, tokens };
}

export function tokenizeChinese(text: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  while (i < text.length) {
    if (CHINESE_CHAR_REGEX.test(text[i])) {
      tokens.push(text[i]);
      i++;
    } else if (ENGLISH_CHAR_REGEX.test(text[i])) {
      let word = '';
      while (i < text.length && ENGLISH_CHAR_REGEX.test(text[i])) {
        word += text[i];
        i++;
      }
      tokens.push(word.toLowerCase());
    } else {
      i++;
    }
  }
  return tokens;
}

export function computeBilingualScore(
  query: MultilingualQuery,
  title: string,
  titleZh: string,
  content: string
): number {
  const titleTokens = tokenizeChinese(title.toLowerCase());
  const titleZhTokens = tokenizeChinese(titleZh);
  const contentTokens = tokenizeChinese(content.toLowerCase());

  let score = 0;

  for (const token of query.tokens) {
    if (titleTokens.includes(token)) score += 0.4;
    if (titleZhTokens.includes(token)) score += 0.3;
    if (contentTokens.includes(token)) score += 0.1;
  }

  if (query.language === 'zh') {
    const zhOverlap = query.tokens.filter(t => titleZhTokens.includes(t)).length;
    score += zhOverlap * 0.2;
  } else if (query.language === 'en') {
    const enOverlap = query.tokens.filter(t => titleTokens.includes(t)).length;
    score += enOverlap * 0.2;
  }

  return Math.min(score, 1);
}

export function searchMultilingual(
  query: string,
  items: Array<{ id: string; title: string; titleZh: string; content: string; language?: string }>
): MultilingualResult[] {
  const normalizedQuery = normalizeQuery(query);

  return items
    .map(item => ({
      id: item.id,
      title: item.title,
      titleZh: item.titleZh,
      content: item.content,
      language: item.language || detectLanguage(item.title),
      relevanceScore: computeBilingualScore(normalizedQuery, item.title, item.titleZh, item.content),
    }))
    .filter(result => result.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore);
}

export function getLanguageLabel(lang: 'zh' | 'en' | 'mixed'): string {
  switch (lang) {
    case 'zh': return '中文';
    case 'en': return 'English';
    case 'mixed': return '中英混合';
  }
}

export function getSuggestedLanguages(query: string): string[] {
  const lang = detectLanguage(query);
  const suggestions: string[] = [];

  if (lang === 'zh') {
    suggestions.push('en');
  } else if (lang === 'en') {
    suggestions.push('zh');
  } else {
    suggestions.push('zh', 'en');
  }

  return suggestions;
}
