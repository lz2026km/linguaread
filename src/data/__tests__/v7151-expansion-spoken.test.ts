import { describe, expect, it } from 'vitest';
import { allOralScenarios, megaOralScenarios5 } from '../oral/index';
import { megaOralScenarios4 } from '../oral/mega-scenarios-4';
import { megaSpeakingScores, megaSpeakingScores3 } from '../mega-speaking-scores';
import { megaSpeakingScores2 } from '../mega-speaking-scores-2';
import { writingPrompts, megaWritingPrompts3 } from '../mega-writing-prompts';
import { megaWritingPrompts2 } from '../mega-writing-prompts-2';
import { sentenceFrames, sentenceFramesExtra4 } from '../mega-sentence-frames';
import { sentenceFramesExtra3 } from '../mega-sentence-frames-3';
import type { MegaOralScenario } from '../oral/mega-scenarios';
import type { SpeakingScoreSampleV3 } from '../mega-speaking-scores-3';
import type { WritingPromptExtended } from '../mega-writing-prompts-2';
import type { SentenceFrame } from '../mega-sentence-frames';

const HAN = /[\u4e00-\u9fff]/;
const WORD_RE = /[A-Za-z0-9'’-]+/g;
const words = (s: string): number => (String(s || '').match(WORD_RE) || []).length;
const nonEmpty = (v: unknown): boolean => typeof v === 'string' && v.trim().length > 0;
const hasHan = (v: unknown): boolean => typeof v === 'string' && HAN.test(v);
const shortZh = (v: string): boolean => !/[A-Za-z]{20}/.test(v);

const splitSentences = (text: string): string[] =>
  String(text)
    .split(/(?<=[.!?。！？])\s*/)
    .map((part) => part.trim())
    .filter(Boolean);

const BANNED_PATTERNS: RegExp[] = [
  /\bundefined\b/i,
  /\bTODO\b/,
  /Lorem ipsum/i,
  /Example scenario/i,
  /This is a sample/i,
  /relates to the idea of/i,
  /The teacher explained the word/i,
  /the only option that fits the meaning/i,
  /a concept that people commonly meet/i,
  /describes the way an action happens/i,
  /指在具体情境中出现的相关概念或行为/,
];

const oralProse = (s: MegaOralScenario): string[] => [
  s.title,
  s.titleZh,
  s.situation,
  s.situationZh,
  ...s.roles.flatMap((r) => [r.description, r.descriptionZh]),
  ...s.keyPhrases.flatMap((p) => [p.english, p.chinese]),
  ...s.modelDialogue.flatMap((t) => [t.english, t.chinese]),
  ...s.tips,
  ...s.tipsZh,
  ...s.rubric.map((r) => r.description),
];

const speakingProse = (s: SpeakingScoreSampleV3): string[] => [
  s.prompt,
  s.promptZh,
  s.transcript,
  ...s.criteria.flatMap((c) => [c.comment, c.commentZh]),
  ...s.strengths,
  ...s.strengthsZh,
  ...s.improvements,
  ...s.improvementsZh,
  ...s.tips,
  ...s.tipsZh,
];

const writingProse = (p: Partial<WritingPromptExtended>): string[] => [
  ...(p.title ? [p.title] : []),
  ...(p.prompt ? [p.prompt] : []),
  ...(p.promptZh ? [p.promptZh] : []),
  ...(p.tips ? [p.tips] : []),
  ...(p.tipsZh ? [p.tipsZh] : []),
  ...(p.rubric || []),
  ...(p.rubricZh || []),
];

const frameProse = (f: SentenceFrame): string[] => [f.frame, f.frameZh, f.example, f.exampleZh];

const oralNewSet = new Set(megaOralScenarios5.map((s) => s.id));
const speakingNewSet = new Set(megaSpeakingScores3.map((s) => s.id));
const writingNewSet = new Set(megaWritingPrompts3.map((s) => s.id));
const frameNewSet = new Set(sentenceFramesExtra4.map((f) => f.id));

const priorOral = allOralScenarios.filter((s) => !oralNewSet.has(s.id));
const priorSpeaking = megaSpeakingScores.filter((s) => !speakingNewSet.has(s.id));
const priorWriting = writingPrompts.filter((p) => !writingNewSet.has(p.id));
const priorFrames = sentenceFrames.filter((f) => !frameNewSet.has(f.id));

describe('v7.1.51 content expansion: speaking, oral, writing and sentence frames', () => {
  it('reaches the runtime aggregate targets of 600 / 400 / 600 / 1000', () => {
    expect(allOralScenarios).toHaveLength(600);
    expect(megaSpeakingScores).toHaveLength(400);
    expect(writingPrompts).toHaveLength(600);
    expect(sentenceFrames).toHaveLength(1000);

    expect(megaOralScenarios5).toHaveLength(100);
    expect(megaSpeakingScores3).toHaveLength(100);
    expect(megaWritingPrompts3).toHaveLength(100);
    expect(sentenceFramesExtra4).toHaveLength(100);
  });

  it('keeps existing aggregates and samples intact ahead of the new items', () => {
    expect(megaOralScenarios4).toHaveLength(330);
    expect(megaSpeakingScores2).toHaveLength(250);
    expect(megaWritingPrompts2).toHaveLength(400);
    expect(sentenceFramesExtra3).toHaveLength(186);

    expect(allOralScenarios[0]).toMatchObject({
      id: 'oral-001',
      title: 'Job Interview',
      titleZh: '求职面试',
      level: 'intermediate',
      category: 'professional',
    });
    expect(allOralScenarios[499].id).toBe('m4-oral-330');
    expect(allOralScenarios[500].id).toBe('m5-oral-001');
    expect(megaOralScenarios4[0].id).toBe('m4-oral-001');
    expect(megaOralScenarios4[329].id).toBe('m4-oral-330');

    expect(megaSpeakingScores[0]).toMatchObject({
      id: 'mss-001',
      test: 'IELTS',
      overallBand: 5.5,
      wordCount: 75,
    });
    expect(megaSpeakingScores[299].id).toBe('mss2-250');
    expect(megaSpeakingScores[300].id).toBe('mss3-001');
    expect(megaSpeakingScores2[0].id).toBe('mss2-001');

    expect(writingPrompts[0]).toMatchObject({
      id: 'wp-001',
      title: 'Argumentative Essay: Remote Work',
      type: 'argumentative-essay',
      level: 'B2',
      wordLimit: 250,
    });
    expect(writingPrompts[499].id).toBe('mwp2-400');
    expect(writingPrompts[500].id).toBe('mwp3-001');
    expect(megaWritingPrompts2[0].id).toBe('mwp2-001');

    expect(sentenceFrames[0]).toMatchObject({
      id: 'sf-001',
      frame: 'In my opinion ___ is more important than ___ in the long run.',
      function: 'opinion',
    });
    expect(sentenceFrames[899].id).toBe('sf-1043');
    expect(sentenceFrames[900].id).toBe('sf-1201');
    expect(sentenceFramesExtra3[0].id).toBe('sf-901');
  });

  it('adds unique ids that never collide with the existing 500 / 300 / 500 / 900 items', () => {
    expect(new Set(megaOralScenarios5.map((s) => s.id)).size).toBe(100);
    expect(new Set(megaSpeakingScores3.map((s) => s.id)).size).toBe(100);
    expect(new Set(megaWritingPrompts3.map((s) => s.id)).size).toBe(100);
    expect(new Set(sentenceFramesExtra4.map((f) => f.id)).size).toBe(100);

    const priorOralIds = new Set(priorOral.map((s) => s.id));
    const priorSpeakingIds = new Set(priorSpeaking.map((s) => s.id));
    const priorWritingIds = new Set(priorWriting.map((p) => p.id));
    const priorFrameIds = new Set(priorFrames.map((f) => f.id));
    expect(megaOralScenarios5.every((s) => !priorOralIds.has(s.id))).toBe(true);
    expect(megaSpeakingScores3.every((s) => !priorSpeakingIds.has(s.id))).toBe(true);
    expect(megaWritingPrompts3.every((p) => !priorWritingIds.has(p.id))).toBe(true);
    expect(sentenceFramesExtra4.every((f) => !priorFrameIds.has(f.id))).toBe(true);

    expect(new Set(allOralScenarios.map((s) => s.id)).size).toBe(allOralScenarios.length);
    expect(new Set(megaSpeakingScores.map((s) => s.id)).size).toBe(megaSpeakingScores.length);
    expect(new Set(writingPrompts.map((p) => p.id)).size).toBe(writingPrompts.length);
    expect(new Set(sentenceFrames.map((f) => f.id)).size).toBe(sentenceFrames.length);
  });

  it('keeps every new oral scenario complete, bilingual and role-play ready', () => {
    const allowedCategories = new Set([
      'travel', 'workplace', 'academic', 'social', 'service', 'daily',
      'health', 'finance', 'technology', 'interview', 'housing', 'food',
    ]);
    const allowedLevels = new Set(['beginner', 'intermediate', 'advanced']);
    for (const s of megaOralScenarios5) {
      expect(nonEmpty(s.id) && nonEmpty(s.title) && nonEmpty(s.situation)).toBe(true);
      expect(nonEmpty(s.titleZh) && hasHan(s.titleZh) && shortZh(s.titleZh)).toBe(true);
      expect(nonEmpty(s.situationZh) && hasHan(s.situationZh) && shortZh(s.situationZh)).toBe(true);
      expect(allowedLevels.has(s.level)).toBe(true);
      expect(allowedCategories.has(s.category)).toBe(true);

      expect(s.roles).toHaveLength(2);
      for (const role of s.roles) {
        expect(nonEmpty(role.name) && nonEmpty(role.description)).toBe(true);
        expect(nonEmpty(role.nameZh) && hasHan(role.nameZh) && shortZh(role.nameZh)).toBe(true);
        expect(nonEmpty(role.descriptionZh) && hasHan(role.descriptionZh) && shortZh(role.descriptionZh)).toBe(true);
      }

      expect(s.keyPhrases.length).toBeGreaterThanOrEqual(5);
      for (const phrase of s.keyPhrases) {
        expect(nonEmpty(phrase.english) && nonEmpty(phrase.context)).toBe(true);
        expect(nonEmpty(phrase.chinese) && hasHan(phrase.chinese) && shortZh(phrase.chinese)).toBe(true);
        expect(nonEmpty(phrase.contextZh) && hasHan(phrase.contextZh)).toBe(true);
      }

      expect(s.modelDialogue.length).toBeGreaterThanOrEqual(8);
      expect(s.modelDialogue.length).toBeLessThanOrEqual(12);
      for (const turn of s.modelDialogue) {
        expect(nonEmpty(turn.speaker) && nonEmpty(turn.english)).toBe(true);
        expect(nonEmpty(turn.chinese) && hasHan(turn.chinese) && shortZh(turn.chinese)).toBe(true);
        expect(words(turn.english)).toBeGreaterThanOrEqual(3);
      }

      expect(s.tips).toHaveLength(3);
      expect(s.tipsZh).toHaveLength(s.tips.length);
      expect(s.tips.every((tip) => nonEmpty(tip))).toBe(true);
      expect(s.tipsZh.every((tip) => nonEmpty(tip) && hasHan(tip) && shortZh(tip))).toBe(true);

      expect(s.rubric).toHaveLength(4);
      for (const criterion of s.rubric) {
        expect(nonEmpty(criterion.criterion) && nonEmpty(criterion.description)).toBe(true);
        expect(nonEmpty(criterion.criterionZh) && hasHan(criterion.criterionZh)).toBe(true);
        expect(criterion.maxScore).toBe(25);
      }
    }

    expect(new Set(megaOralScenarios5.map((s) => s.category)).size).toBeGreaterThanOrEqual(10);
    expect(new Set(megaOralScenarios5.map((s) => s.level)).size).toBe(3);
    expect(new Set(megaOralScenarios5.map((s) => s.title)).size).toBe(100);
    expect(new Set(megaOralScenarios5.map((s) => s.situation)).size).toBe(100);
    expect(new Set(megaOralScenarios5.map((s) => s.titleZh)).size).toBe(100);
    const priorTitles = new Set(priorOral.map((s) => s.title));
    const priorSituations = new Set(priorOral.map((s) => s.situation));
    expect(megaOralScenarios5.every((s) => !priorTitles.has(s.title) && !priorSituations.has(s.situation))).toBe(true);
    const dialogues = megaOralScenarios5.map((s) => s.modelDialogue.map((t) => t.english).join('\n'));
    expect(new Set(dialogues).size).toBe(100);
  });

  it('keeps every new speaking sample scored, word-count accurate and bilingual', () => {
    const criterionNames = [
      'Fluency and Coherence',
      'Lexical Resource',
      'Grammatical Range and Accuracy',
      'Pronunciation',
    ];
    for (const sample of megaSpeakingScores3) {
      expect(nonEmpty(sample.id) && nonEmpty(sample.prompt) && nonEmpty(sample.transcript)).toBe(true);
      expect(sample.test === 'IELTS' || sample.test === 'TOEFL').toBe(true);
      expect(nonEmpty(sample.part) && nonEmpty(sample.bandLabel)).toBe(true);
      expect(sample.bandLabel).toContain(sample.test);
      expect(nonEmpty(sample.topic) && nonEmpty(sample.topicZh) && hasHan(sample.topicZh)).toBe(true);
      expect(nonEmpty(sample.promptZh) && hasHan(sample.promptZh) && shortZh(sample.promptZh)).toBe(true);

      expect(sample.wordCount).toBe(words(sample.transcript));
      expect(sample.wordCount).toBeGreaterThanOrEqual(120);
      expect(sample.wordCount).toBeLessThanOrEqual(220);
      expect(sample.durationSeconds).toBeGreaterThanOrEqual(45);
      expect(sample.durationSeconds).toBeLessThanOrEqual(110);
      expect(sample.overallBand).toBeGreaterThanOrEqual(5);
      expect(sample.overallBand).toBeLessThanOrEqual(8);
      expect(sample.pronunciationEstimated).toBe(true);

      expect(sample.criteria).toHaveLength(4);
      expect(sample.criteria.map((c) => c.criterion)).toEqual(criterionNames);
      for (const criterion of sample.criteria) {
        expect(nonEmpty(criterion.comment) && words(criterion.comment) >= 8).toBe(true);
        expect(nonEmpty(criterion.commentZh) && hasHan(criterion.commentZh) && shortZh(criterion.commentZh)).toBe(true);
        expect(nonEmpty(criterion.criterionZh) && hasHan(criterion.criterionZh)).toBe(true);
        expect(typeof criterion.band).toBe('number');
      }
      const pronunciation = sample.criteria[3];
      expect(pronunciation.comment.startsWith('Estimated from the transcript:')).toBe(true);
      expect(pronunciation.commentZh.startsWith('据文本估计：')).toBe(true);

      for (const list of [sample.strengths, sample.improvements, sample.tips]) {
        expect(list).toHaveLength(3);
        expect(list.every((line) => nonEmpty(line))).toBe(true);
      }
      for (const list of [sample.strengthsZh, sample.improvementsZh, sample.tipsZh]) {
        expect(list).toHaveLength(3);
        expect(list.every((line) => nonEmpty(line) && hasHan(line) && shortZh(line))).toBe(true);
      }
    }

    expect(new Set(megaSpeakingScores3.map((s) => s.transcript)).size).toBe(100);
    expect(new Set(megaSpeakingScores3.map((s) => s.prompt)).size).toBe(100);
    expect(new Set(megaSpeakingScores3.map((s) => s.topic)).size).toBe(100);
    expect(new Set(megaSpeakingScores3.map((s) => s.part)).size).toBeGreaterThanOrEqual(5);
    expect(new Set(megaSpeakingScores3.map((s) => s.test)).size).toBe(2);
    expect(new Set(megaSpeakingScores3.map((s) => s.overallBand)).size).toBeGreaterThanOrEqual(5);

    const priorTranscripts = new Set(priorSpeaking.map((s) => s.transcript));
    const priorPrompts = new Set(priorSpeaking.map((s) => s.prompt));
    expect(megaSpeakingScores3.every((s) => !priorTranscripts.has(s.transcript))).toBe(true);
    expect(megaSpeakingScores3.every((s) => !priorPrompts.has(s.prompt))).toBe(true);
  });

  it('keeps every new writing prompt complete, extended, bilingual and topic-distinct', () => {
    for (const prompt of megaWritingPrompts3) {
      expect(nonEmpty(prompt.id) && nonEmpty(prompt.title) && nonEmpty(prompt.prompt)).toBe(true);
      expect(nonEmpty(prompt.type) && nonEmpty(prompt.level)).toBe(true);
      expect(['B1', 'B2', 'C1']).toContain(prompt.level);
      expect(prompt.wordLimit).toBeGreaterThanOrEqual(100);
      expect(prompt.wordLimit).toBeLessThanOrEqual(360);
      const promptWords = words(prompt.prompt);
      expect(promptWords).toBeGreaterThanOrEqual(40);
      expect(promptWords).toBeLessThanOrEqual(130);

      expect(nonEmpty(prompt.topic) && nonEmpty(prompt.topicZh)).toBe(true);
      for (const zh of [
        prompt.promptZh,
        prompt.topicZh,
        prompt.tipsZh,
        prompt.sourcePlaceZh,
        prompt.issueZh,
      ]) {
        expect(nonEmpty(zh) && hasHan(zh) && shortZh(zh)).toBe(true);
      }
      expect((String(prompt.promptZh).match(/[\u4e00-\u9fff]/g) || []).length).toBeGreaterThanOrEqual(30);
      expect(nonEmpty(prompt.tips) && nonEmpty(prompt.sourcePlace) && nonEmpty(prompt.issue)).toBe(true);

      expect(prompt.rubric).toHaveLength(4);
      expect(prompt.rubricZh).toHaveLength(4);
      expect(prompt.rubric.every((line) => nonEmpty(line) && words(line) >= 8)).toBe(true);
      expect(prompt.rubricZh.every((line) => nonEmpty(line) && hasHan(line) && shortZh(line))).toBe(true);
    }

    expect(new Set(megaWritingPrompts3.map((p) => p.prompt)).size).toBe(100);
    expect(new Set(megaWritingPrompts3.map((p) => p.title)).size).toBe(100);
    expect(new Set(megaWritingPrompts3.map((p) => p.topic)).size).toBe(100);
    expect(new Set(megaWritingPrompts3.map((p) => p.topicZh)).size).toBe(100);
    expect(new Set(megaWritingPrompts3.map((p) => p.type)).size).toBeGreaterThanOrEqual(20);
    expect(new Set(megaWritingPrompts3.map((p) => p.issue)).size).toBe(100);
    expect(new Set(megaWritingPrompts3.map((p) => p.issueZh)).size).toBe(100);

    const priorPromptTexts = new Set(priorWriting.map((p) => p.prompt));
    const priorPromptTitles = new Set(priorWriting.map((p) => p.title));
    expect(megaWritingPrompts3.every((p) => !priorPromptTexts.has(p.prompt))).toBe(true);
    expect(megaWritingPrompts3.every((p) => !priorPromptTitles.has(p.title))).toBe(true);
  });

  it('keeps every new sentence frame well formed, unique and placeholder-free', () => {
    const forbidden = /\bundefined\b|\bsomething\b/i;
    for (const frame of sentenceFramesExtra4) {
      for (const field of [frame.id, frame.frame, frame.frameZh, frame.function, frame.functionZh, frame.example, frame.exampleZh, frame.level]) {
        expect(nonEmpty(field)).toBe(true);
      }
      expect(hasHan(frame.frameZh) && shortZh(frame.frameZh)).toBe(true);
      expect(hasHan(frame.exampleZh) && shortZh(frame.exampleZh)).toBe(true);
      expect(frame.frame).toContain('___');
      expect(frame.example).not.toContain('___');
      expect((frame.frame.match(/___/g) || []).length).toBe((frame.frameZh.match(/___/g) || []).length);
      for (const field of [frame.frame, frame.frameZh, frame.example, frame.exampleZh]) {
        expect(forbidden.test(field)).toBe(false);
      }
      expect(words(frame.example)).toBeGreaterThanOrEqual(5);
      expect(nonEmpty(frame.functionZh) && hasHan(frame.functionZh)).toBe(true);
    }

    expect(new Set(sentenceFramesExtra4.map((f) => f.frame)).size).toBe(100);
    expect(new Set(sentenceFramesExtra4.map((f) => f.example)).size).toBe(100);
    expect(new Set(sentenceFramesExtra4.map((f) => f.function)).size).toBeGreaterThanOrEqual(15);
    expect(new Set(sentenceFramesExtra4.map((f) => f.level)).size).toBeGreaterThanOrEqual(3);

    const priorFrameTexts = new Set(priorFrames.map((f) => f.frame));
    expect(sentenceFramesExtra4.every((f) => !priorFrameTexts.has(f.frame))).toBe(true);
    expect(new Set(sentenceFrames.map((f) => f.frame)).size).toBe(sentenceFrames.length);
  });

  it('contains no banned template or placeholder text in any new item', () => {
    const payloads = [
      JSON.stringify(megaOralScenarios5),
      JSON.stringify(megaSpeakingScores3),
      JSON.stringify(megaWritingPrompts3),
      JSON.stringify(sentenceFramesExtra4),
    ];
    for (const payload of payloads) {
      for (const pattern of BANNED_PATTERNS) {
        expect(pattern.test(payload), `matched ${pattern}`).toBe(false);
      }
    }
  });

  it('does not reuse any new prose sentence more than three times or copy existing prose', () => {
    const newProse = [
      ...megaOralScenarios5.flatMap(oralProse),
      ...megaSpeakingScores3.flatMap(speakingProse),
      ...megaWritingPrompts3.flatMap(writingProse),
      ...sentenceFramesExtra4.flatMap(frameProse),
    ];
    const priorProse = [
      ...priorOral.flatMap((s) => oralProse(s as MegaOralScenario)),
      ...priorSpeaking.flatMap((s) => speakingProse(s as SpeakingScoreSampleV3)),
      ...priorWriting.flatMap((p) => writingProse(p)),
      ...priorFrames.flatMap(frameProse),
    ];
    const priorSentences = new Set<string>();
    for (const text of priorProse) {
      for (const sentence of splitSentences(text)) {
        if (sentence.length > 30) priorSentences.add(sentence);
      }
    }
    const newFreq = new Map<string, number>();
    const copied: string[] = [];
    for (const text of newProse) {
      for (const sentence of splitSentences(text)) {
        if (sentence.length <= 30) continue;
        newFreq.set(sentence, (newFreq.get(sentence) || 0) + 1);
        if (priorSentences.has(sentence)) copied.push(sentence);
      }
    }
    const topRepeat = Math.max(0, ...newFreq.values());
    expect(topRepeat).toBeLessThanOrEqual(3);
    expect(newFreq.size).toBeGreaterThan(5000);
    expect(copied).toHaveLength(0);
  });
});
