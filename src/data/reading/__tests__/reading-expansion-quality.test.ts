import { describe, expect, it } from 'vitest';
import { readingComprehensions } from '../readingComprehensions';
import { READING_EXPANSION_PARAGRAPHS } from '../readingExpansionParagraphs';
import { countWords } from '../../../utils/wordCount';

const CJK_RE = /[\u4e00-\u9fff]/;
const SENTENCE_RE = /[^.!?。！？]+[.!?。！？]+(?:["'”’])?/g;

const splitSentences = (text: string): string[] =>
  (String(text || '').match(SENTENCE_RE) || []).map((s) => s.trim()).filter(Boolean);

// The generic padding paragraphs that upgradeReadingTasks() used to append.
const OLD_FILLER_PHRASES = [
  'A second way to read this passage is to look for the assumptions behind its claims.',
  'The subject becomes clearer when one concrete example is examined closely.',
  'Evidence about this topic comes from several directions, and the directions do not always agree.',
  'One useful habit is to separate what the passage states from what it merely suggests.',
  'The passage also shows why context matters.',
  'Reading this topic again after a short break often reveals a connection that was invisible at first.',
  'look for the assumptions behind its claims',
  'one concrete example is examined closely',
  'evidence about this topic comes from several directions',
  'separate what the passage states from what it merely suggests',
  'the passage also shows why context matters',
  'reading this topic again after a short break',
];

// Shared closing tails appended to repeated paragraphs (paragraphVariants.ts) and
// the old suffix recipes from uniqueSentences.ts that turned a repeated sentence
// into generic commentary.
const OLD_TAIL_PATTERNS: RegExp[] = [
  /This closing thought connects/i,
  /decisions people actually make/i,
  /This is the point that a careful reader of/i,
  /should carry into the next example/i,
  /The same reasoning explains why/i,
  /a small distinction of this kind often changes the conclusion/i,
  /Readers who return to .* later will notice how much this detail supports/i,
  /The example is modest, yet it shows why/i,
  /That is also why teachers of/i,
  /A second look at .* usually reveals that the first impression was too broad/i,
  /The observation matters because it links the general argument about/i,
  /Anyone comparing sources on .* should keep this qualification in view/i,
  /The point becomes clearer when .* is placed beside a contrasting case/i,
  /This is the part of .* that rewards slow reading rather than quick agreement/i,
  /rewards slow reading rather than quick agreement/i,
  /this is the easiest detail to miss and the most useful to remember/i,
  /The wording here signals that the writer on/i,
  /Once the assumption is named, the debate about/i,
  /The example also explains why two careful readers of/i,
  /the gap between what is measured and what is valued deserves explicit attention/i,
  /carries much of the structure of the argument about/i,
  /is less likely to mistake fashion for fact/i,
  /the practical lesson is to check the evidence before repeating a confident summary/i,
  /turns an abstract claim into something a reader can test/i,
  /the same evidence takes on a slightly different emphasis/i,
  /is worth keeping because it can be checked against experience/i,
  /that distinction is the difference between a useful summary and a misleading one/i,
  /the comparison with .* is instructive/i,
  /this follows from the nature of/i,
  /; keep .* in view\./i,
  / is the clearer case\./i,
  / is no exception\./i,
  / proves otherwise\./i,
  / — a point that matters for /i,
  / That lesson applies to /i,
  / The same caution is needed with /i,
  / This is why .* deserves a close read/i,
  / makes no exception\./i,
  / Readers of .* should take note/i,
  / The parallel with .* is close/i,
  / It is a useful warning for /i,
  / brings the point home\./i,
  / Consider it in relation to /i,
  / The claim is tested by /i,
  / Few examples of .* are more telling/i,
];

const hasOldGenericText = (text: string): boolean => {
  const lower = String(text || '').toLowerCase();
  if (OLD_FILLER_PHRASES.some((phrase) => lower.includes(phrase.toLowerCase()))) return true;
  return OLD_TAIL_PATTERNS.some((pattern) => pattern.test(String(text || '')));
};

const passageWithContext = (passage: (typeof readingComprehensions)[number]): string =>
  [
    passage.passage,
    passage.passageZh,
    ...passage.fillInBlanks.flatMap((item) => [
      item.sentence,
      item.sentenceZh,
      item.explanation,
      item.explanationZh,
      ...item.options,
      ...(item.optionsZh || []),
    ]),
    ...passage.matchPairs.flatMap((pair) => [pair.left, pair.right, pair.explanation || '', pair.explanationZh || '']),
    ...passage.questions.flatMap((question) => [
      question.question,
      question.questionZh,
      question.explanation,
      question.explanationZh,
      ...question.options,
      ...question.optionsZh,
    ]),
    ...(passage.vocabulary || []).flatMap((entry) => [entry.word, entry.meaning, entry.meaningZh]),
  ].join('\n');

describe('reading expansion quality', () => {
  it('has 1,400 passages with no generic EXPANSION filler or closing tails', () => {
    expect(readingComprehensions).toHaveLength(1400);
    const contaminated = readingComprehensions
      .filter((passage) => hasOldGenericText(passage.passage) || hasOldGenericText(passage.passageZh))
      .map((passage) => passage.id);
    expect(contaminated).toEqual([]);
  });

  it('keeps every passage at or above 250 words with a recomputed wordCount', () => {
    const broken = readingComprehensions
      .filter((passage) => {
        const words = countWords(passage.passage);
        return words < 250 || passage.wordCount !== words;
      })
      .map((passage) => passage.id);
    expect(broken).toEqual([]);
  });

  it('applies authored continuations to every short passage and keeps it within 250–420 words', () => {
    const entries = Object.keys(READING_EXPANSION_PARAGRAPHS);
    expect(entries).toHaveLength(238);
    const byId = new Map(readingComprehensions.map((passage) => [passage.id, passage]));
    expect(new Set(entries).size).toBe(entries.length);

    for (const id of entries) {
      const passage = byId.get(id);
      expect(passage, `missing passage ${id}`).toBeDefined();
      const authored = READING_EXPANSION_PARAGRAPHS[id];
      // The authored continuation is applied verbatim (no closing tail added).
      expect(passage!.passage.includes(authored.en), `${id} EN continuation applied`).toBe(true);
      expect(passage!.passageZh.includes(authored.zh), `${id} ZH continuation applied`).toBe(true);
      // Final length stays inside the authored-continuation window.
      const words = countWords(passage!.passage);
      expect(words, `${id} words`).toBeGreaterThanOrEqual(250);
      expect(words, `${id} words`).toBeLessThanOrEqual(420);
      // Paragraph counts line up between English and Chinese.
      expect(passage!.passage.split(/\n\n+/).length, `${id} EN/ZH paragraph count`).toBe(
        passage!.passageZh.split(/\n\n+/).length,
      );
    }
  });

  it('keeps authored continuation paragraphs unique, bilingual and paragraph-aligned', () => {
    const paragraphs: Array<{ id: string; text: string }> = [];
    const sentences: Array<{ id: string; text: string }> = [];

    for (const [id, authored] of Object.entries(READING_EXPANSION_PARAGRAPHS)) {
      expect(authored.en.trim().length, `${id} EN empty`).toBeGreaterThan(0);
      expect(authored.zh.trim().length, `${id} ZH empty`).toBeGreaterThan(0);
      const enParagraphs = authored.en.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
      const zhParagraphs = authored.zh.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
      expect(enParagraphs.length, `${id} paragraph count`).toBeGreaterThanOrEqual(1);
      expect(enParagraphs.length, `${id} EN/ZH paragraph alignment`).toBe(zhParagraphs.length);

      enParagraphs.forEach((text, index) => {
        expect(text.length, `${id} paragraph ${index} too short`).toBeGreaterThan(60);
        expect(CJK_RE.test(zhParagraphs[index]), `${id} paragraph ${index} Chinese present`).toBe(true);
        expect(zhParagraphs[index].length, `${id} paragraph ${index} ZH too short`).toBeGreaterThan(30);
        paragraphs.push({ id, text });
        for (const sentence of splitSentences(text)) {
          if (sentence.replace(/[^A-Za-z]/g, '').length >= 12) sentences.push({ id, text: sentence });
        }
      });
    }

    const paragraphCounts = new Map<string, number>();
    paragraphs.forEach(({ text }) => paragraphCounts.set(text, (paragraphCounts.get(text) || 0) + 1));
    expect(Math.max(...paragraphCounts.values())).toBe(1);

    const sentenceCounts = new Map<string, number>();
    sentences.forEach(({ text }) => sentenceCounts.set(text, (sentenceCounts.get(text) || 0) + 1));
    expect(sentences.length).toBeGreaterThan(1000);
    expect(Math.max(...sentenceCounts.values())).toBe(1);
  });

  it('keeps exercises free of old generic filler and repairs mp4-014', () => {
    const dirtyPassages = readingComprehensions
      .filter((passage) => hasOldGenericText(passageWithContext(passage)))
      .map((passage) => passage.id);
    expect(dirtyPassages).toEqual([]);

    const mp4 = readingComprehensions.find((passage) => passage.id === 'mp4-014');
    expect(mp4).toBeDefined();
    expect(mp4!.fillInBlanks.length).toBeGreaterThanOrEqual(3);
    for (const item of mp4!.fillInBlanks) {
      expect(hasOldGenericText(JSON.stringify(item)), `${item.id} filler-free`).toBe(false);
      expect(item.options).toHaveLength(4);
      expect(new Set(item.options).size).toBe(4);
      expect(item.options).toContain(item.correctAnswer);
      expect(CJK_RE.test(item.explanationZh)).toBe(true);
    }
  });
});
