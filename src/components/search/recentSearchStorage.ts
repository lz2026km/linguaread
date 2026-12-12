import {
  getSearchHistory,
  type SearchHistoryEntry,
} from '../../services/search/advanced/searchHistory';

/**
 * 历史记录来自 localStorage，可能被旧版本或第三方写入脏数据
 * （非数组、缺字段、重复查询等）。这里统一校验后再喂给 UI，
 * 避免搜索页因为一条坏记录整体崩溃。
 */
export function sanitizeRecentSearches(raw: unknown, limit = 8): SearchHistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: SearchHistoryEntry[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Partial<SearchHistoryEntry>;
    if (typeof candidate.query !== 'string') continue;

    const query = candidate.query.trim();
    if (!query || seen.has(query)) continue;
    seen.add(query);

    result.push({
      id: typeof candidate.id === 'string' && candidate.id ? candidate.id : `recent-${query}-${result.length}`,
      query,
      timestamp:
        typeof candidate.timestamp === 'number' && Number.isFinite(candidate.timestamp)
          ? candidate.timestamp
          : 0,
      resultCount:
        typeof candidate.resultCount === 'number' && Number.isFinite(candidate.resultCount)
          ? candidate.resultCount
          : 0,
      ...(typeof candidate.language === 'string' ? { language: candidate.language } : {}),
      ...(typeof candidate.category === 'string' ? { category: candidate.category } : {}),
    });

    if (result.length >= limit) break;
  }

  return result;
}

/** 防御式读取最近搜索；任何存储异常都退化为空列表。 */
export function loadRecentSearches(limit = 8): SearchHistoryEntry[] {
  try {
    return sanitizeRecentSearches(getSearchHistory(), limit);
  } catch {
    return [];
  }
}
