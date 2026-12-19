import { describe, expect, it } from 'vitest';
import { getAllTestPreps, type TestQuestion } from '../toefl';

type FlatQuestion = TestQuestion & { prepId: string; type?: string };

const BANNED_TEMPLATES = [
  'especially when someone makes a deliberate choice',
  'In the story, the characters decide to',
  'The teacher explained the word',
  'The original sentence is',
  'a concept that people commonly meet',
  'shows how it is used in a complete sentence',
  'narrows the meaning',
  'is worth reading twice for the context',
  'clarify which sense is meant',
  'describes someone or something that is',
  'It refers to a familiar object',
];

const DEFINITION_OPTION_PATTERNS = [
  /\bmeans to\b/i,
  /\bmeans\b[^.!?]{0,80}\bespecially when\b/i,
  /^To [a-z][a-z-]* means /i,
  /describes someone or something that is/i,
  /It refers to a familiar object/i,
];

// Mid-word fragments left by the legacy definition generator in mega-testprep-3.
const LEGACY_TRUNCATED_ENDINGS = [
  'particula',
  'particul',
  'expla',
  'explai',
  'dail',
  'situati',
  'parti',
];

const flatten = (): FlatQuestion[] => {
  const out: FlatQuestion[] = [];
  for (const prep of getAllTestPreps()) {
    for (const section of prep.sections) {
      for (const question of section.questions) {
        out.push({ ...question, prepId: prep.id } as FlatQuestion);
      }
    }
  }
  return out;
};

const englishWordCount = (text: string): number =>
  (String(text).match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []).length;

const stripEnd = (text: string): string => String(text).replace(/[.!?]+$/, '').trim();

const flat = flatten();

describe('TestPrep data quality regression (v7.1.49)', () => {
  it('has exactly 2800 questions with unique IDs', () => {
    expect(flat).toHaveLength(2800);
    expect(new Set(flat.map((q) => q.id)).size).toBe(2800);
  });

  it('keeps every bilingual field present and aligned', () => {
    for (const q of flat) {
      expect(q.questionZh.trim().length, `${q.id} questionZh`).toBeGreaterThan(0);
      expect(q.explanation.trim().length, `${q.id} explanation`).toBeGreaterThan(0);
      expect(q.explanationZh.trim().length, `${q.id} explanationZh`).toBeGreaterThan(0);
      expect(/[\u4e00-\u9fff]/.test(q.questionZh), `${q.id} questionZh CJK`).toBe(true);
      expect(/[\u4e00-\u9fff]/.test(q.explanationZh), `${q.id} explanationZh CJK`).toBe(true);
      expect(englishWordCount(q.explanation), `${q.id} explanation length`).toBeGreaterThanOrEqual(20);

      const options = q.options || [];
      if (options.length === 0) continue;
      expect(Array.isArray(q.optionsZh), `${q.id} optionsZh array`).toBe(true);
      expect(q.optionsZh.length, `${q.id} optionsZh length`).toBe(options.length);
      for (const gloss of q.optionsZh) {
        expect(typeof gloss === 'string' && gloss.trim().length > 0, `${q.id} empty optionsZh`).toBe(true);
      }
      expect(Number.isInteger(q.correctAnswer), `${q.id} correctAnswer integer`).toBe(true);
      expect(q.correctAnswer, `${q.id} correctAnswer range`).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswer, `${q.id} correctAnswer range`).toBeLessThan(options.length);
    }
  });

  it('fills faithful Chinese glosses for the reading-type testPrep questions', () => {
    const readingType = flat.filter((q) => q.type === 'reading' && (q.options || []).length > 0);
    expect(readingType.length).toBeGreaterThanOrEqual(388);
    for (const q of readingType) {
      expect(q.optionsZh.length, `${q.id} optionsZh length`).toBe(q.options.length);
      for (const gloss of q.optionsZh) {
        expect(/[\u4e00-\u9fff]/.test(gloss), `${q.id} reading gloss "${gloss}"`).toBe(true);
      }
    }
  });

  it('has no definition-sentence options, truncated options or banned templates', () => {
    for (const q of flat) {
      const serialized = JSON.stringify({
        question: q.question,
        questionZh: q.questionZh,
        options: q.options,
        optionsZh: q.optionsZh,
        explanation: q.explanation,
        explanationZh: q.explanationZh,
      });
      for (const template of BANNED_TEMPLATES) {
        expect(serialized.includes(template), `${q.id} contains banned template "${template}"`).toBe(false);
      }
      expect(/\bundefined\b/.test(serialized), `${q.id} contains undefined`).toBe(false);

      for (const option of q.options || []) {
        const text = String(option);
        expect(text.trim().length, `${q.id} empty option`).toBeGreaterThan(0);
        for (const pattern of DEFINITION_OPTION_PATTERNS) {
          expect(pattern.test(text), `${q.id} definition option "${text.slice(0, 80)}"`).toBe(false);
        }
        const lower = text.trim().toLowerCase();
        for (const ending of LEGACY_TRUNCATED_ENDINGS) {
          expect(lower.endsWith(ending), `${q.id} truncated option "${text.slice(-60)}"`).toBe(false);
        }
        // Legacy truncation cut options at ~100 chars with no sentence ending;
        // everything that is still long today is a complete reading/listening answer.
        if (text.length >= 85) {
          expect(/[.!?…"'”’)\]]$/.test(text), `${q.id} long option is not a finished sentence`).toBe(true);
        }
        expect(/[.]{2,}/.test(text), `${q.id} option has a double period`).toBe(false);
      }
    }
  });

  it('has no duplicate options inside a question and no exact duplicate question+options', () => {
    const seen = new Map<string, string>();
    for (const q of flat) {
      const options = (q.options || []).map((o) => String(o).trim());
      expect(new Set(options).size, `${q.id} duplicate options`).toBe(options.length);
      if (options.length === 0) continue;
      const key = `${String(q.question).trim()}\u0000${options.join('\u0001')}`;
      const previous = seen.get(key);
      expect(previous, `${q.id} duplicates ${previous}`).toBeUndefined();
      seen.set(key, q.id);
    }
  });

  it('rewrites mega-testprep-3 into concise, question-specific exam items', () => {
    const mega3 = flat.filter((q) => q.id.startsWith('mtp3-'));
    expect(mega3).toHaveLength(600);
    for (const q of mega3) {
      for (const option of q.options) {
        expect(option.length, `${q.id} mega3 option too long`).toBeLessThanOrEqual(90);
      }
      expect(englishWordCount(q.explanation), `${q.id} mega3 explanation`).toBeGreaterThanOrEqual(20);
      const answer = stripEnd(q.options[q.correctAnswer]);
      expect(q.explanation.includes(answer), `${q.id} explanation cites correct option`).toBe(true);
      const citesDistractor = q.options.some(
        (option, index) => index !== q.correctAnswer && q.explanation.includes(stripEnd(option)),
      );
      expect(citesDistractor, `${q.id} explanation cites strongest distractor`).toBe(true);
    }
  });
});
