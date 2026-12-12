import { loadRecentSearches, sanitizeRecentSearches } from '../recentSearchStorage';

const HISTORY_KEY = 'linguaread_search_history';

describe('recentSearchStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('非数组数据退化为空列表，不抛异常', () => {
    expect(sanitizeRecentSearches(null)).toEqual([]);
    expect(sanitizeRecentSearches({ query: 'grammar' })).toEqual([]);
    expect(sanitizeRecentSearches('grammar')).toEqual([]);
  });

  it('过滤缺字段与空查询，并补齐默认字段', () => {
    const result = sanitizeRecentSearches([
      null,
      { id: 'x', query: '   ', timestamp: 1, resultCount: 2 },
      { id: 'a', query: ' grammar ', timestamp: 100, resultCount: 4, language: 'en' },
      { query: 'reading' },
    ]);
    expect(result).toHaveLength(2);
    expect(result[0]).toMatchObject({ query: 'grammar', resultCount: 4, language: 'en' });
    expect(result[1]).toMatchObject({ query: 'reading', resultCount: 0, timestamp: 0 });
  });

  it('按关键词去重并遵守上限', () => {
    const result = sanitizeRecentSearches(
      [
        { id: '1', query: 'a', timestamp: 3, resultCount: 1 },
        { id: '2', query: 'a', timestamp: 2, resultCount: 1 },
        { id: '3', query: 'b', timestamp: 1, resultCount: 1 },
        { id: '4', query: 'c', timestamp: 1, resultCount: 1 },
      ],
      2
    );
    expect(result.map((item) => item.query)).toEqual(['a', 'b']);
  });

  it('从损坏的 localStorage 中安全读取', () => {
    localStorage.setItem(HISTORY_KEY, '{not json');
    expect(loadRecentSearches()).toEqual([]);

    localStorage.setItem(HISTORY_KEY, JSON.stringify([{ query: 'vocabulary', resultCount: 5 }]));
    expect(loadRecentSearches()[0].query).toBe('vocabulary');
  });
});
