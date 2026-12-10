import { describe, it, expect } from 'vitest';
import { readingComprehensions } from '../readingComprehensions';
import { VARIANT_PATTERN_COUNT, getRewriteLeadingPhrases } from '../uniqueSentences';
import { sentenceFrames } from '../../mega-sentence-frames';
import { countWords } from '../../../utils/wordCount';

const SENTENCE_RE = /[^.!?。！？]+[.!?。！？]+(?:["'”’])?/g;
const splitSentences = (text: string): string[] =>
  (text.match(SENTENCE_RE) || []).map((s) => s.trim()).filter(Boolean);

describe('reading sentence diversity and sentence frames', () => {
  it('eliminates cross-passage sentence reuse', () => {
    const freq = new Map<string, number>();
    let total = 0;
    for (const p of readingComprehensions) {
      for (const sentence of splitSentences(p.passage)) {
        total++;
        freq.set(sentence, (freq.get(sentence) || 0) + 1);
      }
    }
    const topRepeat = Math.max(...freq.values());
    expect(readingComprehensions.length).toBe(1000);
    expect(topRepeat).toBeLessThanOrEqual(1);
    expect(freq.size).toBe(total);
  });

  it('uses many structural openers without one dominating the rewrites', () => {
    const audit = getRewriteLeadingPhrases();
    expect(VARIANT_PATTERN_COUNT).toBeGreaterThanOrEqual(80);
    expect(audit.total).toBeGreaterThan(10000);
    expect(audit.phrases.length).toBeGreaterThanOrEqual(80);
    const topShare = Math.max(...audit.phrases.map((p) => p.count)) / audit.total;
    expect(topShare).toBeLessThan(0.05);

    // Same check measured directly on the delivered corpus: the first three
    // words of every sentence, not just the rewritten ones.
    const leading = new Map<string, number>();
    for (const p of readingComprehensions) {
      for (const sentence of splitSentences(p.passage)) {
        const key = sentence.replace(/^[^A-Za-z]+/, '').split(/\s+/).slice(0, 3).join(' ').toLowerCase();
        leading.set(key, (leading.get(key) || 0) + 1);
      }
    }
    const corpusTop = Math.max(...leading.values()) / [...leading.values()].reduce((a, b) => a + b, 0);
    expect(corpusTop).toBeLessThan(0.05);
  });

  it('keeps passages bilingual, long enough and structurally intact', () => {
    const ids = new Set<string>();
    for (const p of readingComprehensions) {
      ids.add(p.id);
      expect(p.passageZh.trim().length).toBeGreaterThan(0);
      expect(countWords(p.passage)).toBeGreaterThanOrEqual(250);
      expect(p.wordCount).toBe(countWords(p.passage));
    }
    expect(ids.size).toBe(readingComprehensions.length);
    // Regression: cloze sets used to arrive with questions: [], so reading
    // pages rendered "0 questions". Every passage must expose at least one MCQ.
    expect(readingComprehensions.filter((p) => p.questions.length === 0)).toHaveLength(0);
    for (const p of readingComprehensions) {
      expect(p.questions.length).toBeGreaterThanOrEqual(1);
      for (const q of p.questions) {
        expect(q.explanation.trim().length).toBeGreaterThan(0);
        expect(q.explanationZh.trim().length).toBeGreaterThan(0);
        if (q.options.length === 0) continue; // open-response items
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.optionsZh.length).toBe(q.options.length);
        expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswer).toBeLessThan(q.options.length);
      }
    }
    expect(readingComprehensions.reduce((n, p) => n + p.questions.length, 0)).toBeGreaterThan(0);
    expect(readingComprehensions.reduce((n, p) => n + p.fillInBlanks.length, 0)).toBeGreaterThan(0);
    expect(readingComprehensions.reduce((n, p) => n + p.matchPairs.length, 0)).toBeGreaterThan(0);
  });

  it('keeps sentence frames complete, unique and placeholder-free', () => {
    const placeholder = /\bundefined\b|\bsomething\b/i;
    const texts = new Set<string>();
    const framesIds = new Set<string>();
    for (const f of sentenceFrames) {
      framesIds.add(f.id);
      texts.add(f.frame);
      expect(placeholder.test(f.frame)).toBe(false);
      expect(placeholder.test(f.frameZh)).toBe(false);
      expect(placeholder.test(f.example)).toBe(false);
      expect(placeholder.test(f.exampleZh)).toBe(false);
      expect(f.example.trim().length).toBeGreaterThan(0);
      expect(f.exampleZh.trim().length).toBeGreaterThan(0);
      expect(f.function.trim().length).toBeGreaterThan(0);
      expect(f.level.trim().length).toBeGreaterThan(0);
    }
    expect(sentenceFrames.length).toBeGreaterThanOrEqual(714);
    expect(framesIds.size).toBe(sentenceFrames.length);
    expect(texts.size).toBe(sentenceFrames.length);
  });
});
