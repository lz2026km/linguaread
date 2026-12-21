import { describe, expect, it } from 'vitest';
import { readingComprehensions } from '../readingComprehensions';

const CJK_RE = /[\u4e00-\u9fff]/;

const maxFrequency = (values: string[]): [number, string] => {
  const counts = new Map<string, number>();
  let best = 0;
  let bestValue = '';
  for (const value of values) {
    const next = (counts.get(value) || 0) + 1;
    counts.set(value, next);
    if (next > best) {
      best = next;
      bestValue = value;
    }
  }
  return [best, bestValue];
};

const englishWords = (text: string): number =>
  (String(text || '').match(/[A-Za-z]+/g) || []).length;

const BANNED_PHRASES = [
  'The teacher explained the word',
  'The original sentence is',
  'relates to the idea of',
  'the only option that fits the meaning and the context given here',
  'a concept that people commonly meet',
  'especially when someone makes a deliberate choice',
  'describes the way an action happens, namely',
  '指在具体情境中出现的相关概念或行为',
  'The correct option is ""',
];

describe('reading exercise completeness (legacy backfill)', () => {
  it('gives all 1,400 passages at least 5 vocabulary items, 3 fill-ins and 3 match pairs', () => {
    expect(readingComprehensions).toHaveLength(1400);
    for (const passage of readingComprehensions) {
      const vocab = passage.vocabulary || [];
      expect(vocab.length, `${passage.id} vocabulary length`).toBeGreaterThanOrEqual(5);
      for (const entry of vocab) {
        expect(String(entry.word || '').trim(), `${passage.id} vocab word`).not.toBe('');
        expect(String(entry.meaning || '').trim(), `${passage.id}/${entry.word} vocab meaning`).not.toBe('');
        expect(String(entry.meaningZh || '').trim(), `${passage.id}/${entry.word} vocab meaningZh`).not.toBe('');
        expect(CJK_RE.test(entry.meaningZh), `${passage.id}/${entry.word} Chinese gloss`).toBe(true);
      }
      expect(passage.fillInBlanks.length, `${passage.id} fillInBlanks length`).toBeGreaterThanOrEqual(3);
      expect(passage.matchPairs.length, `${passage.id} matchPairs length`).toBeGreaterThanOrEqual(3);
    }
  });

  it('keeps every fill-in-the-blank item complete and internally consistent', () => {
    for (const passage of readingComprehensions) {
      for (const item of passage.fillInBlanks) {
        const label = `${passage.id}/${item.id}`;
        expect(String(item.sentence || '').trim(), `${label} sentence`).not.toBe('');
        expect(String(item.sentenceZh || '').trim(), `${label} sentenceZh`).not.toBe('');
        expect(/_{3,}/.test(item.sentence), `${label} sentence blank marker`).toBe(true);
        expect(String(item.blank || '').trim(), `${label} blank`).not.toBe('');
        expect(Array.isArray(item.options), `${label} options array`).toBe(true);
        expect(item.options, `${label} option count`).toHaveLength(4);
        expect(new Set(item.options).size, `${label} distinct options`).toBe(4);
        expect(item.options, `${label} correctAnswer in options`).toContain(item.correctAnswer);
        expect(Array.isArray(item.optionsZh), `${label} optionsZh array`).toBe(true);
        expect(item.optionsZh, `${label} optionsZh length`).toHaveLength(4);
        for (const gloss of item.optionsZh) {
          expect(typeof gloss === 'string' && gloss.trim().length > 0, `${label} non-empty optionsZh`).toBe(true);
          expect(CJK_RE.test(gloss), `${label} optionsZh Chinese gloss: ${gloss}`).toBe(true);
          expect(/[A-Za-z]/.test(gloss), `${label} optionsZh has untranslated English: ${gloss}`).toBe(false);
        }
        expect(String(item.explanation || '').trim(), `${label} explanation`).not.toBe('');
        expect(englishWords(item.explanation), `${label} explanation words`).toBeGreaterThanOrEqual(12);
        expect(String(item.explanationZh || '').trim(), `${label} explanationZh`).not.toBe('');
        expect(CJK_RE.test(item.explanationZh), `${label} explanationZh Chinese`).toBe(true);
      }
    }
  });

  it('keeps every match pair complete with bilingual rationale', () => {
    for (const passage of readingComprehensions) {
      for (const pair of passage.matchPairs) {
        const label = `${passage.id}/${pair.id}`;
        expect(String(pair.left || '').trim(), `${label} left`).not.toBe('');
        expect(String(pair.right || '').trim(), `${label} right`).not.toBe('');
        expect(String(pair.explanation || '').trim(), `${label} explanation`).not.toBe('');
        expect(String(pair.explanationZh || '').trim(), `${label} explanationZh`).not.toBe('');
        expect(CJK_RE.test(pair.explanationZh || ''), `${label} explanationZh Chinese`).toBe(true);
        expect(String(pair.left).trim().toLowerCase(), `${label} left differs from right`).not.toBe(
          String(pair.right).trim().toLowerCase(),
        );
      }
    }
  });

  it('keeps fill and match ids unique within each passage', () => {
    for (const passage of readingComprehensions) {
      const ids = new Set<string>();
      for (const item of passage.fillInBlanks) {
        expect(ids.has(item.id), `${passage.id} duplicate fill id ${item.id}`).toBe(false);
        ids.add(item.id);
      }
      for (const pair of passage.matchPairs) {
        expect(ids.has(pair.id), `${passage.id} duplicate match id ${pair.id}`).toBe(false);
        ids.add(pair.id);
      }
    }
  });

  it('contains no banned template phrases or literal placeholders', () => {
    const serialized = JSON.stringify(
      readingComprehensions.map((passage) => ({
        vocabulary: passage.vocabulary,
        fillInBlanks: passage.fillInBlanks,
        matchPairs: passage.matchPairs,
      })),
    );
    for (const phrase of BANNED_PHRASES) {
      expect(serialized.includes(phrase), `banned phrase: ${phrase}`).toBe(false);
    }
    expect(/\bundefined\b/.test(serialized), 'literal undefined placeholder').toBe(false);
  });

  it('replaces legacy fill template wording with item-specific bilingual explanations', () => {
    const legacyPatterns = [
      'The passage reads',
      'is the only option that completes',
      'the surrounding words and preserves the meaning',
      'is the word removed from this sentence',
      '原文为',
      '能保持上下文含义',
      '与上下文自然衔接',
      '是这句话中被删去的词',
    ];
    const fillText = readingComprehensions
      .flatMap((passage) => passage.fillInBlanks)
      .map((item) => `${item.explanation}\n${item.explanationZh}`)
      .join('\n');
    for (const phrase of legacyPatterns) {
      expect(fillText.includes(phrase), `legacy fill template: ${phrase}`).toBe(false);
    }
  });

  it('does not reuse fill or match explanation text more than 3 times across passages', () => {
    const fillItems = readingComprehensions.flatMap((passage) => passage.fillInBlanks);
    const matchPairs = readingComprehensions.flatMap((passage) => passage.matchPairs);
    const sentences = new Map<string, string[]>();
    for (const passage of readingComprehensions) {
      for (const item of passage.fillInBlanks) {
        const list = sentences.get(item.sentence) || [];
        list.push(`${passage.id}/${item.id}`);
        sentences.set(item.sentence, list);
      }
    }
    const [maxSentenceReuse, reusedSentence] = maxFrequency(
      fillItems.map((item) => item.sentence),
    );
    expect(maxSentenceReuse, `most reused fill sentence: ${reusedSentence}`).toBeLessThanOrEqual(3);
    for (const [sentence, refs] of sentences) {
      expect(refs.length, `${sentence} shared by ${refs.join(', ')}`).toBeLessThanOrEqual(3);
    }
    expect(maxFrequency(fillItems.map((item) => item.explanation))[0]).toBeLessThanOrEqual(3);
    expect(maxFrequency(fillItems.map((item) => item.explanationZh))[0]).toBeLessThanOrEqual(3);
    expect(maxFrequency(matchPairs.map((pair) => pair.explanation || ''))[0]).toBeLessThanOrEqual(3);
    expect(maxFrequency(matchPairs.map((pair) => pair.explanationZh || ''))[0]).toBeLessThanOrEqual(3);
  });
});
