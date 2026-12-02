import { countWords, computeWordCount, withComputedWordCount, withComputedWordCounts } from '../wordCount';

describe('countWords', () => {
  it('counts latin tokens and ignores extra whitespace/punctuation', () => {
    // "It's" is one token (apostrophes keep contractions together).
    expect(countWords('Hello, world! It\'s a test.')).toBe(5);
    expect(countWords('  one   two\nthree  ')).toBe(3);
  });

  it('counts each CJK character as a word', () => {
    expect(countWords('这是一个测试')).toBe(6);
    expect(countWords('Hello 世界')).toBe(3);
  });

  it('handles empty and missing input', () => {
    expect(countWords()).toBe(0);
    expect(countWords('')).toBe(0);
  });
});

describe('computeWordCount', () => {
  it('flags stale declared counts', () => {
    const result = computeWordCount({ wordCount: 3, contentEn: 'one two three four' });
    expect(result.wordCount).toBe(4);
    expect(result.declaredWordCount).toBe(3);
    expect(result.mismatch).toBe(true);
  });

  it('uses the longest available body', () => {
    const result = computeWordCount({ contentEn: 'one', content: 'one two three' });
    expect(result.wordCount).toBe(3);
  });

  it('returns an immutable corrected copy', () => {
    const original = { id: 'a1', wordCount: 1, contentEn: 'one two' };
    const fixed = withComputedWordCount(original);
    expect(original.wordCount).toBe(1);
    expect(fixed.wordCount).toBe(2);
    expect(withComputedWordCounts([original])[0].wordCount).toBe(2);
  });
});
