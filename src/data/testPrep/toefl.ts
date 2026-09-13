import { ieltsReadingQuestions, ieltsListeningQuestions, ieltsWritingQuestions, ieltsSpeakingQuestions } from './ielts';
import { greVerbalQuestions, greQuantitativeQuestions } from './gre';
import { satReadingQuestions, satMathQuestions } from './sat';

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

export const getTestPrepById = (id: string): TestPrep | undefined => {
  const allPreps = getAllTestPreps();
  return allPreps.find(p => p.id === id);
};

export const getAllTestPreps = (): TestPrep[] => {
  const toeflTotal = toeflQuestions.reduce((sum, s) => sum + s.questions.length, 0);
  const ieltsTotal = ieltsQuestions.reduce((sum, s) => sum + s.questions.length, 0);
  const greTotal = greQuestions.reduce((sum, s) => sum + s.questions.length, 0);
  const satTotal = satQuestions.reduce((sum, s) => sum + s.questions.length, 0);

  return [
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
  ];
};
