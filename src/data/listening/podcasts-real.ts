import type { ListeningLesson } from './listeningLessons';

export const podcastsReal: ListeningLesson[] = [
  {
    id: 'pr001', title: 'The Future of Work', titleZh: '工作的未来', level: 'advanced', duration: 300, category: 'discussion', categoryZh: '讨论',
    transcript: 'Host: Welcome to today\'s episode where we discuss the future of work. Joining me is Dr. Lisa Park, an expert in workplace innovation. Dr. Park, thank you for being here. Dr. Park: Thank you for having me. Host: The pandemic has fundamentally changed how we work. What trends do you see continuing? Dr. Park: Remote and hybrid work are here to stay. Companies that try to force everyone back to the office full-time are struggling with talent retention. We are also seeing a rise in asynchronous collaboration tools. Host: What about artificial intelligence in the workplace? Dr. Park: AI is not going to replace workers entirely, but it will transform jobs. Workers who can collaborate effectively with AI tools will have a significant advantage. The key is to focus on skills that complement AI: creativity, emotional intelligence, and complex problem-solving. Host: What advice would you give to young professionals entering the workforce? Dr. Park: Be adaptable. The jobs of tomorrow may not exist today. Focus on learning how to learn, build strong networks, and do not be afraid to take calculated risks.',
    transcriptZh: '主持人：欢迎收听今天的节目，我们将讨论工作的未来。跟我一起的是工作场所创新专家丽莎·帕克博士。帕克博士，感谢你的到来。帕克博士：谢谢你的邀请。主持人：疫情从根本上改变了我们的工作方式。你看到什么趋势会持续？帕克博士：远程和混合工作方式将持续存在。试图让所有人全职回到办公室的公司正在努力留住人才。我们还看到异步协作工具的兴起。主持人：AI在工作场所呢？帕克博士：AI不会完全取代工人，但它会改变工作。能够有效与AI工具合作的工人将有显著优势。关键是专注于与AI互补的技能：创造力、情商和复杂问题解决能力。主持人：你对刚进入职场的年轻人有什么建议？帕克博士：要有适应能力。明天的工作可能今天还不存在。专注于学习如何学习，建立强大的网络，不要害怕承担经过计算的风险。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s episode where we discuss the future of work.', textZh: '欢迎收听今天的节目，我们将讨论工作的未来。', startTime: 0, endTime: 5, words: ['Welcome', 'to', 'today\'s', 'episode'] },
      { id: 's2', text: 'The pandemic has fundamentally changed how we work.', textZh: '疫情从根本上改变了我们的工作方式。', startTime: 5, endTime: 9, words: ['The', 'pandemic', 'has', 'fundamentally', 'changed', 'how', 'we', 'work'] },
      { id: 's3', text: 'Remote and hybrid work are here to stay.', textZh: '远程和混合工作方式将持续存在。', startTime: 9, endTime: 13, words: ['Remote', 'and', 'hybrid', 'work', 'are', 'here', 'to', 'stay'] },
      { id: 's4', text: 'AI is not going to replace workers entirely.', textZh: 'AI不会完全取代工人。', startTime: 13, endTime: 17, words: ['AI', 'is', 'not', 'going', 'to', 'replace', 'workers', 'entirely'] },
      { id: 's5', text: 'Focus on skills that complement AI: creativity and emotional intelligence.', textZh: '专注于与AI互补的技能：创造力和情商。', startTime: 17, endTime: 23, words: ['Focus', 'on', 'skills', 'complement', 'AI', 'creativity', 'emotional', 'intelligence'] },
      { id: 's6', text: 'Be adaptable. The jobs of tomorrow may not exist today.', textZh: '要有适应能力。明天的工作可能今天还不存在。', startTime: 23, endTime: 28, words: ['Be', 'adaptable', 'The', 'jobs', 'of', 'tomorrow', 'may', 'not', 'exist', 'today'] },
    ],
    questions: [
      { id: 'q1', question: 'What trend does Dr. Park identify?', questionZh: '帕克博士识别了什么趋势？', options: ['More office work', 'Remote and hybrid work', 'Less technology', 'More travel'], optionsZh: ['更多办公室工作', '远程和混合工作', '更少技术', '更多旅行'], correctAnswer: 1, explanation: 'Remote and hybrid work are here to stay.', explanationZh: '远程和混合工作方式将持续存在。' },
      { id: 'q2', question: 'What skills complement AI?', questionZh: '什么技能与AI互补？', options: ['Typing speed', 'Creativity and emotional intelligence', 'Physical strength', 'Memorization'], optionsZh: ['打字速度', '创造力和情商', '体力', '记忆力'], correctAnswer: 1, explanation: 'Creativity and emotional intelligence complement AI.', explanationZh: '创造力和情商与AI互补。' },
      { id: 'q3', question: 'What advice does Dr. Park give?', questionZh: '帕克博士给什么建议？', options: ['Stick to one career', 'Be adaptable and learn continuously', 'Avoid technology', 'Work alone'], optionsZh: ['坚持一个职业', '适应并持续学习', '避免技术', '独自工作'], correctAnswer: 1, explanation: 'Be adaptable and learn continuously.', explanationZh: '要有适应能力并持续学习。' },
    ],
    vocabulary: [{ word: 'asynchronous', meaning: 'Not happening at the same time' }, { word: 'retention', meaning: 'Keeping employees' }, { word: 'calculated', meaning: 'Carefully planned' }],
  },
    {
    id: 'pr002', title: 'Mindful Living', titleZh: '正念生活', level: 'intermediate', duration: 240, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of mindful living. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on mindful living.',
    transcriptZh: '这期播客节目探讨了正念生活的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于正念生活的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about mindful living.', textZh: '欢迎收听我们关于正念生活的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Mindful Living A', 'Mindful Living B', 'Mindful Living C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses mindful living.', explanationZh: '播客讨论正念生活。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr003', title: 'Startup Stories', titleZh: '创业故事', level: 'advanced', duration: 270, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of startup stories. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on startup stories.',
    transcriptZh: '这期播客节目探讨了创业故事的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于创业故事的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about startup stories.', textZh: '欢迎收听我们关于创业故事的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Startup Stories A', 'Startup Stories B', 'Startup Stories C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses startup stories.', explanationZh: '播客讨论创业故事。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr004', title: 'Health & Wellness', titleZh: '健康与养生', level: 'intermediate', duration: 300, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of health & wellness. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on health & wellness.',
    transcriptZh: '这期播客节目探讨了健康与养生的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于健康与养生的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about health & wellness.', textZh: '欢迎收听我们关于健康与养生的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Health & Wellness A', 'Health & Wellness B', 'Health & Wellness C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses health & wellness.', explanationZh: '播客讨论健康与养生。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr005', title: 'Science Discovery', titleZh: '科学发现', level: 'advanced', duration: 330, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of science discovery. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on science discovery.',
    transcriptZh: '这期播客节目探讨了科学发现的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于科学发现的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about science discovery.', textZh: '欢迎收听我们关于科学发现的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Science Discovery A', 'Science Discovery B', 'Science Discovery C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses science discovery.', explanationZh: '播客讨论科学发现。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr006', title: 'Cultural Perspectives', titleZh: '文化视角', level: 'intermediate', duration: 360, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of cultural perspectives. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on cultural perspectives.',
    transcriptZh: '这期播客节目探讨了文化视角的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于文化视角的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about cultural perspectives.', textZh: '欢迎收听我们关于文化视角的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Cultural Perspectives A', 'Cultural Perspectives B', 'Cultural Perspectives C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses cultural perspectives.', explanationZh: '播客讨论文化视角。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr007', title: 'Education Reform', titleZh: '教育改革', level: 'advanced', duration: 390, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of education reform. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on education reform.',
    transcriptZh: '这期播客节目探讨了教育改革的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于教育改革的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about education reform.', textZh: '欢迎收听我们关于教育改革的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Education Reform A', 'Education Reform B', 'Education Reform C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses education reform.', explanationZh: '播客讨论教育改革。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr008', title: 'Digital detox', titleZh: '数字排毒', level: 'intermediate', duration: 420, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of digital detox. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on digital detox.',
    transcriptZh: '这期播客节目探讨了数字排毒的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于数字排毒的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about digital detox.', textZh: '欢迎收听我们关于数字排毒的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Digital detox A', 'Digital detox B', 'Digital detox C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses digital detox.', explanationZh: '播客讨论数字排毒。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr009', title: 'Space Exploration', titleZh: '太空探索', level: 'advanced', duration: 450, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of space exploration. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on space exploration.',
    transcriptZh: '这期播客节目探讨了太空探索的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于太空探索的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about space exploration.', textZh: '欢迎收听我们关于太空探索的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Space Exploration A', 'Space Exploration B', 'Space Exploration C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses space exploration.', explanationZh: '播客讨论太空探索。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr010', title: 'Environmental Action', titleZh: '环境行动', level: 'intermediate', duration: 480, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of environmental action. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on environmental action.',
    transcriptZh: '这期播客节目探讨了环境行动的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于环境行动的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about environmental action.', textZh: '欢迎收听我们关于环境行动的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Environmental Action A', 'Environmental Action B', 'Environmental Action C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses environmental action.', explanationZh: '播客讨论环境行动。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr011', title: 'Creative Thinking', titleZh: '创意思维', level: 'advanced', duration: 510, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of creative thinking. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on creative thinking.',
    transcriptZh: '这期播客节目探讨了创意思维的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于创意思维的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about creative thinking.', textZh: '欢迎收听我们关于创意思维的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Creative Thinking A', 'Creative Thinking B', 'Creative Thinking C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses creative thinking.', explanationZh: '播客讨论创意思维。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr012', title: 'Personal Finance', titleZh: '个人理财', level: 'intermediate', duration: 540, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of personal finance. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on personal finance.',
    transcriptZh: '这期播客节目探讨了个人理财的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于个人理财的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about personal finance.', textZh: '欢迎收听我们关于个人理财的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Personal Finance A', 'Personal Finance B', 'Personal Finance C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses personal finance.', explanationZh: '播客讨论个人理财。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr013', title: 'Relationships', titleZh: '人际关系', level: 'advanced', duration: 570, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of relationships. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on relationships.',
    transcriptZh: '这期播客节目探讨了人际关系的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于人际关系的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about relationships.', textZh: '欢迎收听我们关于人际关系的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Relationships A', 'Relationships B', 'Relationships C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses relationships.', explanationZh: '播客讨论人际关系。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr014', title: 'Travel Stories', titleZh: '旅行故事', level: 'intermediate', duration: 600, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of travel stories. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on travel stories.',
    transcriptZh: '这期播客节目探讨了旅行故事的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于旅行故事的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about travel stories.', textZh: '欢迎收听我们关于旅行故事的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Travel Stories A', 'Travel Stories B', 'Travel Stories C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses travel stories.', explanationZh: '播客讨论旅行故事。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
  {
    id: 'pr015', title: 'Technology Ethics', titleZh: '技术伦理', level: 'advanced', duration: 630, category: 'discussion', categoryZh: '讨论',
    transcript: 'This podcast episode explores the topic of technology ethics. The host interviews experts and shares insights about current trends and future directions. The discussion covers practical advice and thought-provoking perspectives on technology ethics.',
    transcriptZh: '这期播客节目探讨了技术伦理的话题。主持人采访专家，分享关于当前趋势和未来方向的见解。讨论涵盖了关于技术伦理的实用建议和发人深思的观点。',
    segments: [
      { id: 's1', text: 'Welcome to our podcast about technology ethics.', textZh: '欢迎收听我们关于技术伦理的播客。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'podcast'] },
      { id: 's2', text: 'Today we explore this fascinating topic.', textZh: '今天我们将探索这个迷人的话题。', startTime: 4, endTime: 8, words: ['Today', 'we', 'explore', 'this', 'fascinating', 'topic'] },
      { id: 's3', text: 'Let us hear from our expert guest.', textZh: '让我们听听专家嘉宾怎么说。', startTime: 8, endTime: 12, words: ['Let', 'us', 'hear', 'from', 'our', 'expert', 'guest'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the podcast about?', questionZh: '播客是关于什么的？', options: ['Technology Ethics A', 'Technology Ethics B', 'Technology Ethics C', 'Unknown'], optionsZh: ['选项A', '选项B', '选项C', '未知'], correctAnswer: 0, explanation: 'The podcast discusses technology ethics.', explanationZh: '播客讨论技术伦理。' },
    ],
    vocabulary: [{ word: 'insight', meaning: 'Deep understanding' }, { word: 'perspective', meaning: 'A way of viewing things' }],
  },
];
