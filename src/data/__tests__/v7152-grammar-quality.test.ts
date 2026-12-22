import { describe, expect, it } from 'vitest';
import { grammarData } from '../grammar';

// English words only: Chinese translations in brackets do not count.
const englishWords = (text: string): number =>
  (String(text).replace(/[（(][^）)]*[\u4e00-\u9fff][^）)]*[）)]/g, ' ').match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;

const hanCount = (text: string): number => (String(text).match(/[\u4e00-\u9fff]/g) || []).length;

const GENERIC_CONTENT = [
  'This tense is best understood by comparing its form',
  'Track the time line before you choose the form',
  'Read the examples aloud and then write two sentences about your own day',
  'Structure determines how listeners interpret a sentence',
  'Sentence structure is easier to learn in small, repeatable patterns',
  'Word classes explain how a sentence is built',
  'A clause is a group of words with a subject and a verb',
  'Understanding this structure requires attention to both its form',
  'Accurate grammar is not an end in itself',
  'Regular practice with authentic sentences',
  'Learners often make progress faster by comparing',
];

const GENERIC_ZH_NOTES = [
  '可以先模仿例句写出同样结构的句子',
  '隔一天再回来做一次简短练习',
  '整理成卡片时',
  '看似是一条规则',
  '教师和学习者对',
  '不要只背规则，要问自己',
  '在口语中使用“',
  '把答案写下来，记忆会更牢',
];

const OLD_EXERCISE_TEMPLATES = [
  'Use the pattern in "',
  'Complete the sentence from the lesson: take the first example',
  'Explain in one English sentence when a speaker would choose',
];

// Entries whose contentZh was templated or shorter than 30 Han characters
// before this workstream; each now carries a real summary of the lesson.
const PREVIOUSLY_FIXED_IDS = [
  'g-ele-1', 'g-ele-48', 'g-jun-22', 'g-jun-69', 'g-jun-77', 'g-jun-102', 'g-jun-103', 'g-jun-104',
  'g-jun-105', 'g-jun-108', 'g-sen-33', 'g-sen-35', 'g-sen-56', 'g-sen-58', 'g-uni-4', 'g-uni-8',
  'g-uni-26', 'g-uni-37', 'g-uni-39', 'g-uni-44', 'g-uni-70', 'g-uni-81', 'g-uni-83', 'g-uni-85',
  'g-uni-88', 'g-uni-89', 'g-uni-104', 'g-uni-112', 'g-uni-163', 'g-uni-186', 'g-pi-19', 'g-pi-20',
  'g-pi-36', 'g-uni-struct-19', 'gex2', 'gex30', 'gex51', 'g-aca-6', 'g-aca-9', 'g-aca-45',
  'g-aca-67', 'g-adv-2', 'g-adv-8', 'g-biz-27', 'g-biz-52', 'g-biz-53', 'g-biz-61', 'g-cg-18',
  'g-cg-19', 'g-idm-19', 'g-idm-28', 'g-idm-64', 'dm-v7-09', 'mega-gr-030', 'mega-gr-035',
  'mega-gr-038', 'mega-gr-042', 'mega-gr-045', 'mega-gr-047', 'mega-gr-087', 'mega-gr-115',
  'mega2-gr-003', 'mega2-gr-030', 'mega2-gr-057', 'mega2-gr-070', 'mega2-gr-079', 'mega2-gr-088',
  'mega2-gr-092', 'mega2-gr-093', 'mega2-gr-100', 'mega2-gr-130', 'mega2-gr-132', 'mega2-gr-138',
  'mega2-gr-144', 'mega2-gr-153', 'mega2-gr-159', 'mega2-gr-187', 'mega2-gr-191', 'mg6-008',
  'mg6-022', 'mg6-032', 'mg6-039', 'mg6-054', 'mg6-074', 'mg6-091', 'mg6-094',
];

type Exercise = { prompt?: string; answer?: string; promptZh?: string; answerZh?: string };
type Entry = {
  id: string;
  title: string;
  titleZh?: string;
  content: string;
  contentZh?: string;
  examples: string[];
  exercises?: Exercise[];
};

const entries = grammarData as unknown as Entry[];

describe('v7.1.52 grammar library quality', () => {
  it('keeps the full corpus with unique ids and exercise counts', () => {
    expect(entries).toHaveLength(2240);
    const ids = entries.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(entries.reduce((total, entry) => total + (entry.exercises?.length || 0), 0)).toBe(8682);
  });

  it('has no generic filler paragraphs or templated Chinese study notes', () => {
    const contents = entries.map((entry) => entry.content).join('\n');
    for (const phrase of GENERIC_CONTENT) expect(contents).not.toContain(phrase);
    const zhNotes = entries.map((entry) => entry.contentZh || '').join('\n');
    for (const phrase of GENERIC_ZH_NOTES) expect(zhNotes).not.toContain(phrase);
  });

  it('uses unique, complete example sentences', () => {
    const counts = new Map<string, number>();
    for (const entry of entries) {
      expect(Array.isArray(entry.examples)).toBe(true);
      expect(entry.examples.length).toBeGreaterThan(0);
      for (const example of entry.examples) {
        expect(String(example).trim().length).toBeGreaterThan(0);
        expect(englishWords(example)).toBeGreaterThanOrEqual(5);
        const key = String(example).trim().toLowerCase();
        counts.set(key, (counts.get(key) || 0) + 1);
      }
    }
    expect(Math.max(...counts.values())).toBeLessThanOrEqual(2);
  });

  it('has real, bilingual exercises without the old templates', () => {
    const prompts = new Map<string, number>();
    for (const entry of entries) {
      expect(entry.exercises?.length || 0).toBeGreaterThan(0);
      for (const exercise of entry.exercises || []) {
        for (const template of OLD_EXERCISE_TEMPLATES) expect(exercise.prompt || '').not.toContain(template);
        expect(String(exercise.prompt || '').trim().length).toBeGreaterThan(0);
        expect(String(exercise.promptZh || '').trim().length).toBeGreaterThan(0);
        expect(String(exercise.answer || '').trim().length).toBeGreaterThan(0);
        expect(String(exercise.answerZh || '').trim().length).toBeGreaterThan(0);
        prompts.set(exercise.prompt!, (prompts.get(exercise.prompt!) || 0) + 1);
      }
    }
    expect(Math.max(...prompts.values())).toBeLessThanOrEqual(3);
  });

  it('gives every entry a Chinese summary and the repaired entries a full one', () => {
    for (const entry of entries) {
      expect(hanCount(entry.contentZh || '')).toBeGreaterThan(0);
      if (PREVIOUSLY_FIXED_IDS.includes(entry.id)) {
        expect(hanCount(entry.contentZh || ''), entry.id).toBeGreaterThanOrEqual(40);
      }
    }
  });

  it('contains no placeholder tokens', () => {
    const serialized = JSON.stringify(grammarData);
    expect(serialized).not.toContain('undefined');
    expect(serialized).not.toContain('TODO');
    expect(serialized).not.toContain('Lorem');
  });
});
