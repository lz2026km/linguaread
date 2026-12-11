import { ieltsReadingQuestions, ieltsListeningQuestions, ieltsWritingQuestions, ieltsSpeakingQuestions } from './ielts';
import { greVerbalQuestions, greQuantitativeQuestions } from './gre';
import { satReadingQuestions, satMathQuestions } from './sat';
import { toeflExpandedQuestions } from './toefl-expanded';
import { toeflListeningExpanded } from './toefl-listening-expanded';
import { toeflSpeakingExpanded } from './toefl-speaking-expanded';
import { ieltsExpandedQuestions } from './ielts-expanded';
import { ieltsSpeakingExpanded } from './ielts-speaking-expanded';
import { greExpandedVerbalQuestions } from './gre-expanded';
import { greQuantExpanded } from './gre-quant-expanded';
import { satExpandedReadingQuestions } from './sat-expanded';
import { pteExpanded } from './pte-expanded';
import { becExpanded } from './bec-expanded';
import { caeExpanded } from './cae-expanded';
import { megaTestPreps } from './mega-testprep';
import { megaTestPreps2 } from './mega-testprep-2';
import { megaTestPreps3 } from './mega-testprep-3';
import { megaTestPreps4 } from './mega-testprep-4';
import { megaTestPreps5 } from './mega-testprep-5';
import { applyTestPrepQuality } from './testPrepQualityFix';

export interface TestQuestion {
  id: string;
  section: string;
  question: string;
  questionZh: string;
  options: string[];
  optionsZh: string[];
  correctAnswer: number;
  explanation: string;
  explanationZh: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number;
}

export interface TestSection {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  questions: TestQuestion[];
  timeLimit: number;
  passingScore: number;
}

export interface TestPrep {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  icon: string;
  color: string;
  sections: TestSection[];
  totalQuestions: number;
  estimatedHours: number;
}

export const toeflQuestions: TestSection[] = [
  {
    id: 'toefl-reading',
    name: 'Reading',
    nameZh: '阅读',
    description: 'Academic reading comprehension',
    descriptionZh: '学术阅读理解',
    timeLimit: 54,
    passingScore: 22,
    questions: [
      { id: 'tr001', section: 'Reading', question: 'The author\'s primary purpose in the passage is to:', questionZh: '作者在文章中的主要目的是：', options: ['Describe a process', 'Compare two theories', 'Argue for a position', 'Provide historical context'], optionsZh: ['描述一个过程', '比较两个理论', '论证一个立场', '提供历史背景'], correctAnswer: 0, explanation: 'The passage describes a step-by-step process.', explanationZh: '文章描述了一个逐步的过程。', difficulty: 'easy', estimatedTime: 90 },
      { id: 'tr002', section: 'Reading', question: 'The word "profound" in paragraph 2 is closest in meaning to:', questionZh: '第2段中的"profound"一词最接近的意思是：', options: ['Deep', 'Strange', 'Obvious', 'Brief'], optionsZh: ['深刻的', '奇怪的', '明显的', '简短的'], correctAnswer: 0, explanation: '"Profound" means deep or insightful.', explanationZh: '"Profound"的意思是深刻的或有洞察力的。', difficulty: 'easy', estimatedTime: 60 },
      { id: 'tr003', section: 'Reading', question: 'According to the passage, which of the following is TRUE?', questionZh: '根据文章，以下哪项是正确的？', options: ['All species are declining', 'Technology has no impact', 'Some ecosystems are recovering', 'Climate change is insignificant'], optionsZh: ['所有物种都在减少', '技术没有影响', '一些生态系统正在恢复', '气候变化不重要'], correctAnswer: 2, explanation: 'The passage mentions recovery in some areas.', explanationZh: '文章提到一些地区的恢复。', difficulty: 'medium', estimatedTime: 120 },
      { id: 'tr004', section: 'Reading', question: 'What can be inferred from the last paragraph?', questionZh: '从最后一段可以推断出什么？', options: ['The problem is solved', 'More research is needed', 'The author disagrees', 'The topic is unimportant'], optionsZh: ['问题已解决', '需要更多研究', '作者不同意', '主题不重要'], correctAnswer: 1, explanation: 'The last paragraph suggests further investigation.', explanationZh: '最后一段建议进一步研究。', difficulty: 'medium', estimatedTime: 120 },
      { id: 'tr005', section: 'Reading', question: 'The passage suggests that the phenomenon described is:', questionZh: '文章表明所描述的现象是：', options: ['Permanent', 'Recent', 'Widespread', 'Debated'], optionsZh: ['永久的', '最近的', '广泛的', '有争议的'], correctAnswer: 3, explanation: 'The author presents multiple perspectives.', explanationZh: '作者提出了多种观点。', difficulty: 'hard', estimatedTime: 150 },
    ],
  },
  {
    id: 'toefl-listening',
    name: 'Listening',
    nameZh: '听力',
    description: 'Academic listening comprehension',
    descriptionZh: '学术听力理解',
    timeLimit: 41,
    passingScore: 22,
    questions: [
      { id: 'tl001', section: 'Listening', question: 'What is the professor mainly discussing?', questionZh: '教授主要在讨论什么？', options: ['A specific experiment', 'A historical event', 'A scientific theory', 'A research methodology'], optionsZh: ['一个特定实验', '一个历史事件', '一个科学理论', '一个研究方法'], correctAnswer: 2, explanation: 'The lecture focuses on explaining a theory.', explanationZh: '讲座重点解释一个理论。', difficulty: 'easy', estimatedTime: 90 },
      { id: 'tl002', section: 'Listening', question: 'Why does the professor mention the example of birds?', questionZh: '教授为什么提到鸟的例子？', options: ['To show a limitation', 'To provide evidence', 'To introduce a new topic', 'To correct a misconception'], optionsZh: ['展示局限性', '提供证据', '引入新话题', '纠正误解'], correctAnswer: 1, explanation: 'The example supports the main argument.', explanationZh: '这个例子支持主要论点。', difficulty: 'medium', estimatedTime: 120 },
      { id: 'tl003', section: 'Listening', question: 'What will the professor most likely discuss next?', questionZh: '教授接下来最可能讨论什么？', options: ['Another example', 'A related theory', 'Student questions', 'The next topic'], optionsZh: ['另一个例子', '相关理论', '学生问题', '下一个话题'], correctAnswer: 1, explanation: 'The lecture logically leads to related theories.', explanationZh: '讲座逻辑上导向相关理论。', difficulty: 'medium', estimatedTime: 120 },
    ],
  },
  {
    id: 'toefl-speaking',
    name: 'Speaking',
    nameZh: '口语',
    description: 'Academic speaking tasks',
    descriptionZh: '学术口语任务',
    timeLimit: 17,
    passingScore: 22,
    questions: [
      { id: 'ts001', section: 'Speaking', question: 'Describe the advantages and disadvantages of online learning.', questionZh: '描述在线学习的优缺点。', options: ['Speak for 45-60 seconds', 'Include specific examples', 'Compare with traditional learning', 'All of the above'], optionsZh: ['说45-60秒', '包含具体例子', '与传统学习比较', '以上所有'], correctAnswer: 3, explanation: 'A complete response addresses all aspects.', explanationZh: '完整的回答涵盖所有方面。', difficulty: 'medium', estimatedTime: 30 },
    ],
  },
  {
    id: 'toefl-writing',
    name: 'Writing',
    nameZh: '写作',
    description: 'Academic writing tasks',
    descriptionZh: '学术写作任务',
    timeLimit: 50,
    passingScore: 22,
    questions: [
      { id: 'tw001', section: 'Writing', question: 'Do you agree or disagree: Technology has made children less creative.', questionZh: '你同意还是不同意：科技让孩子们的创造力降低了。', options: ['Agree', 'Disagree', 'Partially agree', 'Depends on context'], optionsZh: ['同意', '不同意', '部分同意', '取决于语境'], correctAnswer: 3, explanation: 'Strong essays acknowledge complexity.', explanationZh: '优秀的文章承认复杂性。', difficulty: 'medium', estimatedTime: 300 },
    ],
  },
];

export const ieltsQuestions: TestSection[] = [
  {
    id: 'ielts-reading',
    name: 'Reading',
    nameZh: '阅读',
    description: 'Academic reading passages',
    descriptionZh: '学术阅读文章',
    timeLimit: 60,
    passingScore: 6.5,
    questions: ieltsReadingQuestions,
  },
  {
    id: 'ielts-listening',
    name: 'Listening',
    nameZh: '听力',
    description: 'Academic listening',
    descriptionZh: '学术听力',
    timeLimit: 30,
    passingScore: 6.5,
    questions: ieltsListeningQuestions,
  },
  {
    id: 'ielts-writing',
    name: 'Writing',
    nameZh: '写作',
    description: 'Task 1 & Task 2',
    descriptionZh: '任务1和任务2',
    timeLimit: 60,
    passingScore: 6.5,
    questions: ieltsWritingQuestions,
  },
  {
    id: 'ielts-speaking',
    name: 'Speaking',
    nameZh: '口语',
    description: 'Part 1, 2, 3',
    descriptionZh: '第1、2、3部分',
    timeLimit: 14,
    passingScore: 6.5,
    questions: ieltsSpeakingQuestions,
  },
];

export const greQuestions: TestSection[] = [
  {
    id: 'gre-verbal',
    name: 'Verbal Reasoning',
    nameZh: '文字推理',
    description: 'Text completion, sentence equivalence, reading comprehension',
    descriptionZh: '文本填空、句子等价、阅读理解',
    timeLimit: 30,
    passingScore: 155,
    questions: greVerbalQuestions,
  },
  {
    id: 'gre-quantitative',
    name: 'Quantitative Reasoning',
    nameZh: '数量推理',
    description: 'Mathematical problem solving',
    descriptionZh: '数学问题解决',
    timeLimit: 35,
    passingScore: 160,
    questions: greQuantitativeQuestions,
  },
];

export const satQuestions: TestSection[] = [
  {
    id: 'sat-reading',
    name: 'Reading and Writing',
    nameZh: '阅读和写作',
    description: 'Evidence-based reading and grammar',
    descriptionZh: '循证阅读和语法',
    timeLimit: 64,
    passingScore: 1050,
    questions: satReadingQuestions,
  },
  {
    id: 'sat-math',
    name: 'Math',
    nameZh: '数学',
    description: 'Algebra, problem solving, advanced math',
    descriptionZh: '代数、问题解决、高等数学',
    timeLimit: 70,
    passingScore: 530,
    questions: satMathQuestions,
  },
];

// ===== 此前后未被引用的扩展题库并入对应考试 =====
const normalizeDifficulty = (d: string): TestQuestion['difficulty'] =>
  (d === 'easy' || d === 'medium' || d === 'hard' ? d : 'medium') as TestQuestion['difficulty'];

const speakingPromptsToQuestions = (prompts: typeof toeflSpeakingExpanded): TestQuestion[] =>
  prompts.map((p) => ({
    id: p.id,
    section: p.section,
    question: p.prompt,
    questionZh: p.promptZh,
    options: [],
    optionsZh: [],
    correctAnswer: 0,
    explanation: p.tips.join('; '),
    explanationZh: p.tipsZh.join('；'),
    difficulty: normalizeDifficulty(p.difficulty),
    estimatedTime: p.responseTime,
  }));

const ieltsSpeakingToQuestions = (tasks: typeof ieltsSpeakingExpanded): TestQuestion[] =>
  tasks.map((t) => ({
    id: t.id,
    section: 'Speaking',
    question: t.cueCard || t.topic,
    questionZh: t.cueCardZh || t.topicZh,
    options: [],
    optionsZh: [],
    correctAnswer: 0,
    explanation: t.tips.join('; '),
    explanationZh: t.tipsZh.join('；'),
    difficulty: 'medium' as const,
    estimatedTime: 120,
  }));

interface GenericQuestionLike {
  id: string;
  question: string;
  questionZh: string;
  options: string[];
  optionsZh: string[];
  correctAnswer: number;
  explanation: string;
  explanationZh: string;
  difficulty: string;
  skill?: string;
  topic?: string;
}

const genericToQuestions = (items: GenericQuestionLike[]): TestQuestion[] =>
  items.map((q) => ({
    id: q.id,
    section: q.skill || q.topic || 'General',
    question: q.question,
    questionZh: q.questionZh,
    options: q.options,
    optionsZh: q.optionsZh,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    explanationZh: q.explanationZh,
    difficulty: normalizeDifficulty(q.difficulty),
    estimatedTime: 90,
  }));

export const greQuantitativeExpandedSections: TestSection[] = [
  {
    id: 'gre-quantitative-expanded',
    name: 'Quantitative Expanded',
    nameZh: '数量推理扩展',
    description: 'Expanded quantitative reasoning practice',
    descriptionZh: '扩展数量推理练习',
    timeLimit: 35,
    passingScore: 160,
    questions: genericToQuestions(greQuantExpanded),
  },
];

export const pteSections: TestSection[] = [
  {
    id: 'pte-academic',
    name: 'PTE Academic',
    nameZh: 'PTE学术英语',
    description: 'PTE Academic practice questions',
    descriptionZh: 'PTE学术英语练习题',
    timeLimit: 120,
    passingScore: 60,
    questions: genericToQuestions(pteExpanded),
  },
];

export const becSections: TestSection[] = [
  {
    id: 'bec-expanded',
    name: 'BEC',
    nameZh: '剑桥商务英语',
    description: 'Business English Certificate practice questions',
    descriptionZh: '商务英语证书练习题',
    timeLimit: 120,
    passingScore: 60,
    questions: genericToQuestions(becExpanded),
  },
];

export const caeSections: TestSection[] = [
  {
    id: 'cae-expanded',
    name: 'CAE',
    nameZh: '剑桥高级英语',
    description: 'Certificate in Advanced English practice questions',
    descriptionZh: '高级英语证书练习题',
    timeLimit: 120,
    passingScore: 60,
    questions: genericToQuestions(caeExpanded),
  },
];

toeflQuestions.push(...toeflExpandedQuestions);
toeflQuestions.push({
  id: 'toefl-listening-expanded',
  name: 'Listening Expanded',
  nameZh: '听力扩展',
  description: 'Expanded academic listening practice',
  descriptionZh: '扩展学术听力练习',
  timeLimit: 41,
  passingScore: 22,
  questions: toeflListeningExpanded,
});
toeflQuestions.push({
  id: 'toefl-speaking-expanded',
  name: 'Speaking Expanded',
  nameZh: '口语扩展',
  description: 'Expanded academic speaking practice',
  descriptionZh: '扩展学术口语练习',
  timeLimit: 17,
  passingScore: 22,
  questions: speakingPromptsToQuestions(toeflSpeakingExpanded),
});

ieltsQuestions.push(...ieltsExpandedQuestions);
ieltsQuestions.push({
  id: 'ielts-speaking-expanded',
  name: 'Speaking Expanded',
  nameZh: '口语扩展',
  description: 'Expanded IELTS speaking tasks',
  descriptionZh: '扩展雅思口语任务',
  timeLimit: 14,
  passingScore: 6.5,
  questions: ieltsSpeakingToQuestions(ieltsSpeakingExpanded),
});

greQuestions.push(...greExpandedVerbalQuestions, ...greQuantitativeExpandedSections);
satQuestions.push(...satExpandedReadingQuestions);

export const getTestPrepById = (id: string): TestPrep | undefined => {
  const allPreps = getAllTestPreps();
  return allPreps.find(p => p.id === id);
};

const sectionQuestionType = (sectionName: string): string => {
  const name = sectionName.toLowerCase();
  if (name.includes('read')) return 'reading';
  if (name.includes('listen')) return 'listening';
  if (name.includes('writ')) return 'writing';
  if (name.includes('speak')) return 'speaking';
  if (name.includes('math') || name.includes('quant')) return 'quantitative';
  return 'multiple-choice';
};

/** Attach a stable question `type` used by filters and analytics. */
const withQuestionTypes = (preps: TestPrep[]): TestPrep[] => preps.map((prep) => ({
  ...prep,
  sections: prep.sections.map((section) => ({
    ...section,
    questions: section.questions.map((question) => {
      const typed = question as TestQuestion & { questionType?: string };
      return {
        ...question,
        type: typed.questionType || sectionQuestionType(section.name),
      } as TestQuestion;
    }),
  })),
}));

export const getAllTestPreps = (): TestPrep[] => {
  const toeflTotal = toeflQuestions.reduce((sum, s) => sum + s.questions.length, 0);
  const ieltsTotal = ieltsQuestions.reduce((sum, s) => sum + s.questions.length, 0);
  const greTotal = greQuestions.reduce((sum, s) => sum + s.questions.length, 0);
  const satTotal = satQuestions.reduce((sum, s) => sum + s.questions.length, 0);
  const pteTotal = pteSections.reduce((sum, s) => sum + s.questions.length, 0);
  const becTotal = becSections.reduce((sum, s) => sum + s.questions.length, 0);
  const caeTotal = caeSections.reduce((sum, s) => sum + s.questions.length, 0);

  return applyTestPrepQuality(withQuestionTypes([
    {
      id: 'toefl',
      name: 'TOEFL',
      nameZh: '托福',
      description: 'Test of English as a Foreign Language',
      descriptionZh: '托福英语考试',
      icon: '📝',
      color: 'from-blue-500 to-indigo-600',
      sections: toeflQuestions,
      totalQuestions: toeflTotal,
      estimatedHours: 20,
    },
    {
      id: 'ielts',
      name: 'IELTS',
      nameZh: '雅思',
      description: 'International English Language Testing System',
      descriptionZh: '国际英语语言测试系统',
      icon: '🌍',
      color: 'from-teal-500 to-cyan-600',
      sections: ieltsQuestions,
      totalQuestions: ieltsTotal,
      estimatedHours: 18,
    },
    {
      id: 'gre',
      name: 'GRE',
      nameZh: 'GRE',
      description: 'Graduate Record Examinations',
      descriptionZh: '研究生入学考试',
      icon: '🎓',
      color: 'from-purple-500 to-violet-600',
      sections: greQuestions,
      totalQuestions: greTotal,
      estimatedHours: 25,
    },
    {
      id: 'sat',
      name: 'SAT',
      nameZh: 'SAT',
      description: 'Scholastic Assessment Test',
      descriptionZh: '学术能力评估测试',
      icon: '📊',
      color: 'from-orange-500 to-red-600',
      sections: satQuestions,
      totalQuestions: satTotal,
      estimatedHours: 15,
    },
    {
      id: 'pte',
      name: 'PTE',
      nameZh: 'PTE学术英语',
      description: 'Pearson Test of English Academic',
      descriptionZh: '培生学术英语考试',
      icon: '🗣️',
      color: 'from-pink-500 to-rose-600',
      sections: pteSections,
      totalQuestions: pteTotal,
      estimatedHours: 12,
    },
    {
      id: 'bec',
      name: 'BEC',
      nameZh: '剑桥商务英语',
      description: 'Business English Certificate',
      descriptionZh: '商务英语证书考试',
      icon: '💼',
      color: 'from-emerald-500 to-teal-600',
      sections: becSections,
      totalQuestions: becTotal,
      estimatedHours: 12,
    },
    {
      id: 'cae',
      name: 'CAE',
      nameZh: '剑桥高级英语',
      description: 'Certificate in Advanced English',
      descriptionZh: '高级英语证书考试',
      icon: '📘',
      color: 'from-sky-500 to-blue-600',
      sections: caeSections,
      totalQuestions: caeTotal,
      estimatedHours: 14,
    },
    ...(megaTestPreps as unknown as TestPrep[]), // content workstream C: +200 questions across 7 exams
    ...(megaTestPreps2 as unknown as TestPrep[]), // content workstream C: +353 questions incl. error ID, equivalence and essays
    ...(megaTestPreps3 as unknown as TestPrep[]), // content workstream B: +600 TOEIC / Duolingo / Cambridge questions
    ...(megaTestPreps4 as unknown as TestPrep[]), // content workstream A: +400 TOEIC / Duolingo / Cambridge / IELTS / TOEFL questions
    ...(megaTestPreps5 as unknown as TestPrep[]), // workstream E: +400 TOEIC / Duolingo / KET / PET / FCE / IELTS / TOEFL / DET questions
  ]));
};
