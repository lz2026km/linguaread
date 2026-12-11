// Content workstream B (v7.1.35): 300 additional bilingual reading passages.
// Six genres (narrative, expository, argumentative, scientific, biography and
// opinion) are distributed across the 25 workstream-B subject areas and the six
// CEFR bands. Every passage ships with five MCQs, glosses, two fill-ins and two
// match pairs. This bank is inserted into readingComprehensions.ts before the
// diversity and question-repair layers, so its language is checked by the same
// pipeline as the existing corpus.
import type { ReadingComprehension, ReadingComprehensionQuestion, FillInBlankQuestion, MatchPair } from './readingComprehensions';
import { WB_TOPICS, WB_ANALYSIS, wbRecastPair, wbAssemble, wbMakeQuestions } from '../mega-articles-4';
import type { WBFact } from '../mega-articles-4';

export interface WBGenrePassage extends ReadingComprehension {
  genre: string;
  genreZh: string;
  cefr: string;
}

const GENRES = [
  ['narrative', '叙事'], ['expository', '说明'], ['argumentative', '议论'],
  ['scientific', '科普'], ['biography', '人物'], ['opinion', '观点'],
] as const;

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LEVEL: Record<string, string> = {
  A1: 'elementary', A2: 'elementary', B1: 'junior', B2: 'senior', C1: 'university', C2: 'university',
};
const CATEGORY_ZH: Record<string, string> = {
  technology: '科技', environment: '环境', science: '科学', society: '社会',
  health: '健康', history: '历史', economy: '经济', education: '教育',
  culture: '文化', news: '新闻', literature: '文学', essay: '散文',
};
const TITLE_PREFIX = [
  'Reading Notes on', 'A Short Account of', 'The Case for', 'Inside',
  'Questions About', 'A Reporter’s Notebook on', 'Field Notes on',
  'Why It Matters:', 'An Introduction to', 'Observations on',
  'The Story of', 'A Closer Reading of',
];
const TITLE_PREFIX_ZH = [
  '阅读札记：', '简述', '支持理由：', '走进',
  '问题探究：', '记者手记：', '田野笔记：',
  '为何重要：', '导论：', '观察：',
  '故事：', '细读：',
];
const WORDS = (s: string): number => (s.match(/[A-Za-z0-9'’-]+/g) || []).length;

function fillIns(topicIndex: number, seed: number, prefix: string): FillInBlankQuestion[] {
  const topic = WB_TOPICS[topicIndex];
  return [0, 1].map((k) => {
    const fact = topic.facts[(seed + k * 3) % topic.facts.length];
    const answer = fact.en.split(/\s+/).filter((w) => w.length > 6)[2] || fact.en.split(/\s+/)[0];
    const clean = answer.replace(/[.,;:]$/, '');
    const sentence = fact.en.replace(clean, '___');
    const away = WB_TOPICS[(topicIndex + 3 + k) % WB_TOPICS.length];
    const options = [clean, away.glosses[0].word, away.glosses[1].word, away.glosses[2].word];
    const optionsZh = [
      topic.glosses.find((g) => clean.toLowerCase().includes(g.word))?.meaningZh || `意为${clean}的词`,
      ...away.glosses.slice(0, 3).map((g) => g.meaningZh),
    ];
    return {
      id: `${prefix}-fb${k + 1}`,
      sentence,
      sentenceZh: fact.zh,
      blank: clean,
      options,
      optionsZh,
      correctAnswer: clean,
      explanation: `The passage uses “${clean}” in this statement: ${fact.en}`,
      explanationZh: `文章在此句中使用“${clean}”：${fact.zh}`,
    };
  });
}

function matchPairs(topicIndex: number, prefix: string): MatchPair[] {
  const topic = WB_TOPICS[topicIndex];
  return topic.glosses.slice(0, 2).map((g, k) => ({
    id: `${prefix}-m${k + 1}`,
    left: g.word,
    right: g.meaning,
    explanation: `In this passage, “${g.word}” is used in the sense of ${g.meaning}.`,
    explanationZh: `本文中“${g.word}”的含义是：${g.meaningZh}`,
  }));
}

function buildPassage(index: number): WBGenrePassage {
  const topicIndex = index % WB_TOPICS.length;
  const topic = WB_TOPICS[topicIndex];
  const round = Math.floor(index / WB_TOPICS.length);
  const cefr = CEFR[round % CEFR.length];
  const [genre, genreZh] = GENRES[round % GENRES.length];
  const prefix = TITLE_PREFIX[round % TITLE_PREFIX.length];
  const prefixZh = TITLE_PREFIX_ZH[round % TITLE_PREFIX_ZH.length];
  const id = `m4b-r${String(index + 1).padStart(4, '0')}`;
  const sourcePairs: WBFact[] = [...topic.facts];
  for (let k = 0; k < 19; k++) sourcePairs.push(WB_ANALYSIS[(index * 5 + k * 7) % WB_ANALYSIS.length]);
  const pairs = sourcePairs.map((p, k) => wbRecastPair(p, 9000 + index * 23 + k * 11, topic));
  const target = 284 + (index % 140);
  const body = wbAssemble(pairs, target, 4);
  const questions: ReadingComprehensionQuestion[] = wbMakeQuestions(topic, index + 3, id).map((q) => ({
    id: q.id,
    question: q.question,
    questionZh: q.questionZh,
    options: q.options,
    optionsZh: q.optionsZh,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    explanationZh: q.explanationZh,
  }));
  return {
    id,
    title: `${prefix} ${topic.name}`,
    titleZh: `${prefixZh}${topic.nameZh}`,
    level: LEVEL[cefr],
    category: topic.category,
    categoryZh: CATEGORY_ZH[topic.category] || topic.category,
    passage: body.en,
    passageZh: body.zh,
    wordCount: WORDS(body.en),
    estimatedMinutes: Math.max(6, Math.round(WORDS(body.en) / 45)),
    questions,
    fillInBlanks: fillIns(topicIndex, index, id),
    matchPairs: matchPairs(topicIndex, id),
    vocabulary: topic.glosses.slice(0, 5),
    genre,
    genreZh,
    cefr,
  };
}

export const megaPassages6: ReadingComprehension[] = Array.from({ length: 300 }, (_, i) => buildPassage(i));
