import type { TestQuestion, TestSection } from './toefl';

export type { TestQuestion, TestSection };

export const ieltsReadingQuestions: TestQuestion[] = [
  { id: 'ielts-r001', section: 'Reading', question: 'The passage mainly discusses:', questionZh: '文章主要讨论：', options: ['Environmental issues', 'Social media trends', 'Medical research', 'Economic policies'], optionsZh: ['环境问题', '社交媒体趋势', '医学研究', '经济政策'], correctAnswer: 0, explanation: 'The central theme is environmental.', explanationZh: '中心主题是环境。', difficulty: 'easy', estimatedTime: 90 },
  { id: 'ielts-r002', section: 'Reading', question: 'Which statement best summarizes paragraph 3?', questionZh: '以下哪项最能概括第3段？', options: ['Problems are increasing', 'Solutions exist but are limited', 'The situation is hopeless', 'No action is needed'], optionsZh: ['问题在增加', '解决方案存在但有限', '情况无望', '不需要行动'], correctAnswer: 1, explanation: 'The paragraph discusses available but limited solutions.', explanationZh: '该段讨论了可用但有限的解决方案。', difficulty: 'medium', estimatedTime: 120 },
  { id: 'ielts-r003', section: 'Reading', question: 'The author\'s attitude toward the topic is:', questionZh: '作者对这个话题的态度是：', options: ['Optimistic', 'Pessimistic', 'Neutral', 'Critical'], optionsZh: ['乐观的', '悲观的', '中立的', '批评的'], correctAnswer: 2, explanation: 'The author presents facts without strong opinion.', explanationZh: '作者陈述事实而没有强烈观点。', difficulty: 'hard', estimatedTime: 150 },
  { id: 'ielts-r004', section: 'Reading', question: 'What can be inferred from the data presented?', questionZh: '从所呈现的数据可以推断出什么？', options: ['Trends are declining', 'The problem is solved', 'More research is needed', 'The data is unreliable'], optionsZh: ['趋势在下降', '问题已解决', '需要更多研究', '数据不可靠'], correctAnswer: 2, explanation: 'The data suggests gaps in current knowledge.', explanationZh: '数据表明当前知识存在差距。', difficulty: 'medium', estimatedTime: 120 },
  { id: 'ielts-r005', section: 'Reading', question: 'The word "deteriorate" is closest in meaning to:', questionZh: '"deteriorate"一词最接近的意思是：', options: ['Improve', 'Worsen', 'Remain stable', 'Disappear'], optionsZh: ['改善', '恶化', '保持稳定', '消失'], correctAnswer: 1, explanation: '"Deteriorate" means to become worse.', explanationZh: '"deteriorate"的意思是变坏。', difficulty: 'easy', estimatedTime: 60 },
];

export const ieltsListeningQuestions: TestQuestion[] = [
  { id: 'ielts-l001', section: 'Listening', question: 'What does the speaker suggest about climate change?', questionZh: '说话者对气候变化有什么建议？', options: ['It is not real', 'Immediate action is needed', 'It will resolve itself', 'Only governments can help'], optionsZh: ['不是真实的', '需要立即行动', '会自行解决', '只有政府能帮忙'], correctAnswer: 1, explanation: 'The speaker emphasizes urgency.', explanationZh: '说话者强调紧迫性。', difficulty: 'easy', estimatedTime: 90 },
  { id: 'ielts-l002', section: 'Listening', question: 'The second speaker mainly talks about:', questionZh: '第二位说话者主要谈论：', options: ['Personal experience', 'Research findings', 'Policy recommendations', 'Historical context'], optionsZh: ['个人经历', '研究发现', '政策建议', '历史背景'], correctAnswer: 1, explanation: 'The speaker cites multiple studies.', explanationZh: '说话者引用了多项研究。', difficulty: 'medium', estimatedTime: 120 },
  { id: 'ielts-l003', section: 'Listening', question: 'What is the main topic of the conversation?', questionZh: '对话的主要话题是什么？', options: ['Travel plans', 'Academic research', 'Job interview', 'Daily routine'], optionsZh: ['旅行计划', '学术研究', '工作面试', '日常安排'], correctAnswer: 1, explanation: 'The conversation focuses on research.', explanationZh: '对话聚焦于研究。', difficulty: 'easy', estimatedTime: 90 },
];

export const ieltsWritingQuestions: TestQuestion[] = [
  { id: 'ielts-w001', section: 'Writing', question: 'Some people believe universities should focus on preparing students for employment. To what extent do you agree?', questionZh: '一些人认为大学应该专注于为学生就业做准备。你在多大程度上同意？', options: ['Fully agree', 'Fully disagree', 'Partially agree', 'Depends on field'], optionsZh: ['完全同意', '完全不同意', '部分同意', '取决于领域'], correctAnswer: 2, explanation: 'Balanced essays typically perform best.', explanationZh: '平衡的文章通常表现最好。', difficulty: 'medium', estimatedTime: 300 },
];

export const ieltsSpeakingQuestions: TestQuestion[] = [
  { id: 'ielts-s001', section: 'Speaking', question: 'Describe a place you would like to visit.', questionZh: '描述一个你想去的地方。', options: ['Give a 2-minute talk', 'Use specific details', 'Show personal connection', 'All of the above'], optionsZh: ['说2分钟', '使用具体细节', '展示个人联系', '以上所有'], correctAnswer: 3, explanation: 'A strong response covers all bullet points with detail.', explanationZh: '有力的回答涵盖所有要点并有细节。', difficulty: 'medium', estimatedTime: 120 },
];
