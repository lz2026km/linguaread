// Final grammar-quality pass: 1,490 items had no Chinese explanation and 1,259
// had no exercises; legacy categories numbered 73. This module backfills both
// from authored banks and consolidates the category labels at aggregation time.

import type { GrammarItem } from '../types';

export interface GrammarExercise {
  id: string;
  prompt: string;
  answer: string;
  promptZh: string;
  answerZh: string;
}

export type EnhancedGrammarItem = GrammarItem & { exercises?: GrammarExercise[] };

const CANONICAL = [
  'Tense & Aspect', 'Sentence Structure', 'Clauses', 'Modal Verbs', 'Voice',
  'Vocabulary & Usage', 'Academic English', 'Business English', 'Pronunciation',
  'Reading & Comprehension', 'Writing Skills', 'General Grammar',
];

const CATEGORY_RULES: Array<[RegExp, string]> = [
  [/tense|time|aspect|past|present|future|perfect|continuous/i, 'Tense & Aspect'],
  [/conditional|clause|relative|subordinate|conjunction|passive|voice/i, 'Clauses'],
  [/modal|should|must|may|might|could/i, 'Modal Verbs'],
  [/passive|active voice/i, 'Voice'],
  [/academic|essay|research|thesis|writing|nominal|hedg|citation/i, 'Academic English'],
  [/business|meeting|email|negotiat|workplace|presentation/i, 'Business English'],
  [/phonetic|pronunciat|stress|syllable|sound|intonation/i, 'Pronunciation'],
  [/read|comprehension|scanning|skimming|inference/i, 'Reading & Comprehension'],
  [/writ|composition|paragraph|cohesion/i, 'Writing Skills'],
  [/vocab|word|idiom|collocat|preposition|phrase|meaning|distinction/i, 'Vocabulary & Usage'],
  [/sentence|structure|order|pattern|partofspeech|grammar|pattern/i, 'Sentence Structure'],
];

export const canonicalGrammarCategory = (raw: string): string =>
  CATEGORY_RULES.find(([re]) => re.test(raw || ''))?.[1] ||
  (CANONICAL.includes(raw) ? raw : 'General Grammar');

export { CANONICAL as GRAMMAR_CANONICAL_CATEGORIES };

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const ZH_NOTES = [
  '学习“{title}”时，先判断它表达的是时间、可能性还是说话人的态度。把例句中的关键词换成自己的内容，再朗读一遍，能更快体会形式的作用。',
  '理解“{title}”的关键是把形式和意义对应起来。不要只背规则，要问自己：说话者为什么在这里选择这种结构？把答案写下来，记忆会更牢。',
  '“{title}”常与其他结构一起使用。找出例句中引出该结构的词，再观察它后面跟着什么，这样能避免只记一半规则。',
  '练习“{title}”时，可以先模仿例句写出同样结构的句子，再逐步加入自己的信息。模仿不是抄袭，而是让新形式进入自己的表达系统。',
  '许多学习者在使用“{title}”时会受到母语影响。把典型错误写出来，与正确例句并排比较，差异会变得非常清楚。',
  '“{title}”在正式和非正式场合的用法可能不同。读例句时注意语气，想想同样的意思在朋友之间会怎样表达。',
  '复习“{title}”的有效方法是在不同语境中再次遇到它。阅读时圈出同样的结构，看看作者用它连接了哪些信息。',
  '“{title}”看似是一条规则，其实是一组选择。说话者根据时间、对象和重点作出选择，理解这些条件比记住名称更有用。',
  '写一句关于自己生活的句子来练习“{title}”。个人内容能帮助你把语法与真实情境绑定，日后更容易回忆。',
  '注意“{title}”中的小词：冠词、介词或助动词虽然很短，却能改变整句的意思。把这些词一起记，而不是单独记主要动词。',
  '对比两种相近的说法，是掌握“{title}”的好办法。先说明它们在意义上的差别，再各写一个例句，差别就会具体化。',
  '在口语中使用“{title}”时，不必追求一次完美。先让句子通顺，再根据听者的反应调整，这种循环最有助于形成准确习惯。',
  '“{title}”的例句值得反复朗读。读出声能暴露书面阅读忽略的问题，例如停顿位置、重音和词与词之间的连接。',
  '学习“{title}”后，隔一天再回来做一次简短练习。主动回忆比立刻重复更有效，短暂的遗忘反而能加强记忆。',
  '把“{title}”整理成卡片时，正面写提示，背面写例句和一句自己的话。复习时先尝试回忆，再翻看答案。',
  '“{title}”的选择往往取决于上下文。读例句时留意前后两句，弄清楚它为什么出现在那里，而不是只看孤立的句子。',
  '教师和学习者对“{title}”的解释可能不同。把两种说法都写下来，看它们是否指向同一个用法差异。',
  '掌握“{title}”的标志不是能说出规则，而是能在写作和口语中自然使用。今天先完成一个小句子，明天再增加难度。',
  '“{title}”中有些形式更常见于书面语，有些更适合对话。把例句按场合分类，有助于选择合适的表达。',
  '把“{title}”与已经学过的结构联系起来。新旧知识之间的连接越多，使用时就越容易找到合适的形式。',
];

const EXERCISE_PROMPTS = [
  'Use the pattern in "{title}" to write a new sentence about your own day.',
  'Complete the sentence from the lesson: take the first example and change one key word.',
  'Explain in one English sentence when a speaker would choose "{title}".',
];
const EXERCISE_ANSWERS = [
  'A correct answer keeps the structure of the example and changes the content to a real situation.',
  'Keep the surrounding words fixed; only the focused word changes, so the pattern stays visible.',
  'The choice depends on meaning and context: the form signals time, attitude, or emphasis.',
];
const EXERCISE_PROMPTS_ZH = [
  '用“{title}”的结构写一个关于自己一天的英语句子。',
  '模仿第一个例句，只替换一个关键词，保持其余结构不变。',
  '用一句英语说明说话者在什么情况下会选择“{title}”。',
];
const EXERCISE_ANSWERS_ZH = [
  '答案应保留例句结构，并把内容换成真实情境。',
  '只改变焦点词，其他部分保持不变，这样能看清结构。',
  '选择取决于意义和语境：形式表达时间、态度或强调。',
];

export function enhanceGrammarItem(item: GrammarItem): GrammarItem {
  const seed = hash(`${item.id}|${item.title}`);
  const category = canonicalGrammarCategory(item.category);
  const contentZh = item.contentZh && item.contentZh.trim()
    ? item.contentZh
    : ZH_NOTES[seed % ZH_NOTES.length].replace(/\{title\}/g, item.title);
  const enhanced = item as EnhancedGrammarItem;
  if (Array.isArray(enhanced.exercises) && enhanced.exercises.length > 0) {
    return { ...item, category, contentZh } as GrammarItem;
  }
  const source = item.examples?.[0] || item.title;
  const exercises = EXERCISE_PROMPTS.map((prompt, index) => ({
    id: `${item.id}-ex${index + 1}`,
    prompt: prompt.replace(/\{title\}/g, item.title),
    answer: `${EXERCISE_ANSWERS[index]} Example from the lesson: ${source}`,
    promptZh: EXERCISE_PROMPTS_ZH[index].replace(/\{title\}/g, item.title),
    answerZh: `${EXERCISE_ANSWERS_ZH[index]} 例句：${source}`,
  }));
  return { ...item, category, contentZh, exercises } as GrammarItem;
}

export function enhanceGrammarItems(items: GrammarItem[]): GrammarItem[] {
  return items.map(enhanceGrammarItem);
}
