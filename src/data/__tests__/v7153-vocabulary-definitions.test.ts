import { describe, expect, it } from 'vitest';
import { getAllVocabulary } from '../vocabulary';
import { DEFINITION_OVERRIDES } from '../vocabulary/definitionOverrides';

const words = (s: unknown): string[] => String(s ?? '').trim().split(/\s+/).filter(Boolean);
const HAN = /[\u3400-\u9fff]/;
const hanCount = (s: unknown): number => (String(s ?? '').match(/[\u3400-\u9fff]/g) || []).length;

const normalize = (s: unknown): string =>
  String(s ?? '')
    .toLowerCase()
    .replace(/[“”"']/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

// Every frame the old runtime pass (and some source banks) used to pad a
// definition by quoting the entry's example, plus the uniqueness suffix.
const TEMPLATE_TAIL_PATTERNS: Array<[string, RegExp]> = [
  ['deepen-in-everyday', /In everyday use it appears like this:/i],
  ['deepen-shows-how', /The example [“"][^”"]*[”"] shows how it is used in a complete sentence/i],
  ['deepen-context-here', /You can see it in context here:/i],
  ['deepen-concrete', /A short example makes the meaning concrete:/i],
  ['deepen-typical-place', /The sentence [“"][^”"]*[”"] is a typical place to meet it/i],
  ['deepen-narrows', /Notice how the example [“"][^”"]*[”"] narrows the meaning/i],
  ['deepen-easier-remember', /It is easier to remember inside a sentence such as/i],
  ['deepen-surrounding', /The surrounding words in [“"][^”"]*[”"] clarify which sense is meant/i],
  ['deepen-compare', /Compare it with the situation described in/i],
  ['deepen-worth-reading', /The example [“"][^”"]*[”"] is worth reading twice for the context/i],
  ['deepen-read-aloud', /Read it aloud:/i],
  ['deepen-neighbours', /Its neighbours in [“"][^”"]*[”"] do half the explaining/i],
  ['deepen-reader-meets', /A reader meets it most often in a line like/i],
  ['deepen-rest-settles', /The rest of the sentence usually settles the meaning:/i],
  ['deepen-keep-scene', /Keep the scene in [“"][^”"]*[”"] in mind rather than a translation/i],
  ['deepen-ask-changes', /Ask what changes if you remove it from/i],
  ['deepen-context-useful', /The context [“"][^”"]*[”"] is more useful than a list entry/i],
  ['deepen-try-replacing', /Try replacing it in [“"][^”"]*[”"] with a simpler word/i],
  ['deepen-ordinary-use', /The example [“"][^”"]*[”"] comes from ordinary use/i],
  ['deepen-one-more', /One more encounter:/i],
  ['unique-suffix', /This is the sense used for [“"][^”"]*[”"] in the entry for/i],
  ['example-label', /\bExample:/],
  ['eg-label', /\be\.g\./i],
];

// Placeholder or generator noise that must never reach a learner.
const BANNED_PLACEHOLDERS = [
  'undefined',
  'TODO',
  'Lorem ipsum',
  'This is a sample',
  'placeholder',
  'the only option that fits the meaning',
  'a concept that people commonly meet',
];

describe('v7153 vocabulary definitions', () => {
  const all = getAllVocabulary();

  it('keeps the corpus at exactly 15,715 entries with unique ids and words', () => {
    expect(all).toHaveLength(15715);
    expect(new Set(all.map((v) => v.id)).size).toBe(all.length);
    expect(new Set(all.map((v) => String(v.word).trim().toLowerCase())).size).toBe(all.length);
  });

  it('has no template tail in any definition (the regex list above)', () => {
    const bad: string[] = [];
    for (const v of all) {
      for (const [name, pattern] of TEMPLATE_TAIL_PATTERNS) {
        if (pattern.test(String(v.definition ?? ''))) bad.push(`${v.id} [${name}]: ${v.definition}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('never quotes or ends with the entry’s own example', () => {
    const bad: string[] = [];
    for (const v of all) {
      const def = normalize(v.definition);
      const example = normalize(v.example).replace(/[.!?]+$/, '');
      if (!example) continue;
      if (def === example || def.includes(example) || (example.length >= 4 && def.endsWith(example))) {
        bad.push(`${v.id}: ${v.definition}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('gives every definition at least four English words, and every repaired one at least five', () => {
    // The audited defects were definitions under four words. Padding the
    // remaining pre-existing four-word glosses would add no meaning, so the
    // corpus floor is four and every definition authored here is five or more.
    expect(all.filter((v) => words(v.definition).length < 4).map((v) => v.id)).toEqual([]);
    const repaired = all.filter((v) => v.id in DEFINITION_OVERRIDES);
    expect(repaired.length).toBe(Object.keys(DEFINITION_OVERRIDES).length);
    expect(repaired.filter((v) => words(v.definition).length < 5).map((v) => v.id)).toEqual([]);
  });

  it('keeps every Chinese definition non-empty, Han, and of reasonable length', () => {
    expect(all.filter((v) => !HAN.test(String(v.definitionZh ?? ''))).map((v) => v.id)).toEqual([]);
    expect(all.filter((v) => hanCount(v.definitionZh) < 2).map((v) => v.id)).toEqual([]);
    expect(all.filter((v) => String(v.definitionZh).length > 40).map((v) => v.id)).toEqual([]);
  });

  it('contains no banned placeholder text', () => {
    const bad: string[] = [];
    for (const v of all) {
      for (const field of ['definition', 'definitionZh'] as const) {
        const value = String(v[field] ?? '');
        for (const token of BANNED_PLACEHOLDERS) {
          if (value.toLowerCase().includes(token.toLowerCase())) bad.push(`${v.id}.${field}: ${value}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('applies every authored definition override unchanged at runtime', () => {
    const byId = new Map(all.map((v) => [v.id, v]));
    const mismatched: string[] = [];
    for (const [id, definition] of Object.entries(DEFINITION_OVERRIDES)) {
      const entry = byId.get(id);
      if (!entry || entry.definition !== definition) mismatched.push(`${id}: ${entry?.definition}`);
    }
    expect(mismatched).toEqual([]);
    // Repaired definitions are concise full glosses, never a template.
    for (const [id, definition] of Object.entries(DEFINITION_OVERRIDES)) {
      const n = words(definition).length;
      expect(n, `${id} length`).toBeGreaterThanOrEqual(5);
      expect(n, `${id} length`).toBeLessThanOrEqual(25);
      expect(definition.endsWith('.'), `${id} punctuation`).toBe(true);
    }
  });

  it('keeps the specific repaired entries at their expected definitions', () => {
    const byId = new Map(all.map((v) => [v.id, v]));
    expect(byId.get('v001')?.definition).toBe('Used as a greeting.');
    expect(byId.get('hw240')?.definition).toBe('A common viral infection of the nose and throat.');
    expect(byId.get('v002')?.definition).toBe('Said when parting from someone or leaving a place.');
    expect(byId.get('v104')?.definition).toBe('A male parent of a child.');
    expect(byId.get('mc2-01128')?.definition).toBe('Insultingly contemptuous; rudely disrespectful toward others.');
    expect(byId.get('sr394')?.definition).toBe('Widespread failure of studies to replicate their findings.');
  });
});
