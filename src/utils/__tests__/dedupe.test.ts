import {
  dedupeById,
  dedupeByKey,
  findDuplicateIds,
  mergeVocabularyByCategory,
  normalizeLevel,
  isSampleContent,
  memoize,
  lazyImport,
  fillEmptyFields,
  warnDuplicateIds,
  warnCountMismatch,
} from '../dedupe';

describe('dedupe utilities', () => {
  it('dedupes by id keeping the first occurrence', () => {
    const items = [
      { id: 'gre001', word: 'first' },
      { id: 'sat001', word: 'other' },
      { id: 'gre001', word: 'duplicate' },
    ];
    expect(dedupeById(items).map((i) => i.word)).toEqual(['first', 'other']);
  });

  it('supports a custom key function', () => {
    const items = [{ a: 1 }, { a: 1 }, { a: 2 }];
    expect(dedupeById(items, (i) => String(i.a))).toHaveLength(2);
    expect(dedupeByKey(items, (i) => i.a)).toHaveLength(2);
  });

  it('reports colliding ids with counts', () => {
    const duplicates = findDuplicateIds([{ id: 'a' }, { id: 'a' }, { id: 'b' }]);
    expect(duplicates.get('a')).toBe(2);
    expect(duplicates.has('b')).toBe(false);
  });

  it('warns about duplicates and count mismatches without throwing', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(warnDuplicateIds('test', [{ id: 'x' }, { id: 'x' }]).size).toBe(1);
    expect(warnCountMismatch('module', 10, 8)).toBe(true);
    expect(warnCountMismatch('module', 8, 8)).toBe(false);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('merges vocabulary modules by category and dedupes words', () => {
    const merged = mergeVocabularyByCategory([
      [
        { word: 'apple', category: 'food' },
        { word: 'book', category: 'literature' },
      ],
      [
        { word: 'Apple', category: 'FOOD' },
        { word: 'novel', category: 'literature' },
      ],
    ]);
    expect(merged.food.map((w) => w.word)).toEqual(['apple']);
    expect(merged.literature.map((w) => w.word)).toEqual(['book', 'novel']);
  });

  it('normalises formality leakage in phrasal-verb levels', () => {
    expect(normalizeLevel('Informal (B2)')).toBe('b2');
    expect(normalizeLevel('formal academic')).toBe('academic');
    expect(normalizeLevel(undefined)).toBe('');
  });

  it('detects generated sample content', () => {
    expect(isSampleContent({ id: 'mock_1' })).toBe(true);
    expect(isSampleContent({ id: 'real-1', source: 'sample' })).toBe(true);
    expect(isSampleContent({ id: 'real-1', word: 'genuine' })).toBe(false);
  });

  it('fills only empty generated fields', () => {
    const item = { word: 'test', phonetic: '', explanationZh: null as string | null, score: 0 };
    const filled = fillEmptyFields(item, {
      phonetic: '暂无音标',
      explanationZh: '暂无解释',
    });
    expect(filled.phonetic).toBe('暂无音标');
    expect(filled.explanationZh).toBe('暂无解释');
    expect(filled.score).toBe(0);
    expect(item.phonetic).toBe('');
  });

  it('memoizes pure getters and supports clearing', () => {
    const getter = vi.fn(() => ({ values: [1, 2] }));
    const memoized = memoize(getter);
    expect(memoized()).toBe(memoized());
    expect(getter).toHaveBeenCalledTimes(1);
    memoized.clear();
    memoized();
    expect(getter).toHaveBeenCalledTimes(2);
  });

  it('shares a single lazy import promise', async () => {
    const loader = vi.fn(async () => ({ ready: true }));
    const lazy = lazyImport(loader);
    const [a, b] = await Promise.all([lazy(), lazy()]);
    expect(a).toBe(b);
    expect(loader).toHaveBeenCalledTimes(1);
    lazy.clear();
    await lazy();
    expect(loader).toHaveBeenCalledTimes(2);
  });
});
