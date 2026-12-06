import { describe, expect, it } from 'vitest';
import {
  checkGrammar,
  getCoherenceScore,
  getSuggestions,
  getVocabularyScore,
} from '../writing/grammarChecker';

describe('writing/grammarChecker', () => {
  it('flags common spelling and grammar mistakes with positions', () => {
    const result = checkGrammar('I recieve teh message.');

    const messages = result.issues.map((issue) => issue.message);
    expect(messages).toContain('Spelling should be "receive"');
    expect(messages).toContain('Possible misspelling of "the"');

    const receive = result.issues.find((issue) => issue.message.includes('receive'))!;
    expect('I recieve teh message.'.slice(receive.start, receive.end)).toBe('recieve');
    expect(receive.suggestion).toBe('receive');
    expect(result.score).toBeLessThan(100);
  });

  it('sorts issues by position and scores clean text at 100', () => {
    const messy = checkGrammar('teh wierd occured');
    const positions = messy.issues.map((issue) => issue.start);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));

    const clean = checkGrammar('The quick brown fox jumps over the lazy dog.');
    expect(clean.score).toBe(100);
    expect(clean.issues).toEqual([]);
  });

  it('suggests structure improvements for weak text', () => {
    const suggestions = getSuggestions('hello world');
    expect(suggestions).toContain('Consider adding more details to your writing.');
    expect(suggestions).toContain('Start your sentence with a capital letter.');
    expect(suggestions).toContain('End your sentence with proper punctuation.');

    const polished = getSuggestions(
      'This is a complete sentence that is long enough to avoid the short-writing hint, and it ends properly with punctuation.'
    );
    expect(polished).not.toContain('Consider adding more details to your writing.');
  });

  it('rewards advanced vocabulary and connectors', () => {
    expect(getVocabularyScore('simple words only')).toBe(60);
    expect(getVocabularyScore('furthermore this is sophisticated')).toBeGreaterThan(60);

    expect(getCoherenceScore('One sentence.')).toBe(60);
    expect(getCoherenceScore('However, this happened. Therefore, that followed.')).toBeGreaterThan(60);
  });
});
