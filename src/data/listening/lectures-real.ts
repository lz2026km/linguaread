import type { ListeningLesson } from './listeningLessons';

export const lecturesReal: ListeningLesson[] = [
  {
    id: 'lr001', title: 'Introduction to Artificial Intelligence', titleZh: '人工智能导论', level: 'advanced', duration: 300, category: 'lecture', categoryZh: '讲座',
    transcript: 'Welcome to today\'s lecture on Artificial Intelligence. AI has become one of the most transformative technologies of our time. At its core, artificial intelligence refers to the development of computer systems that can perform tasks typically requiring human intelligence. These tasks include visual perception, speech recognition, decision-making, and language translation. Machine learning, a subset of AI, enables systems to learn and improve from experience without being explicitly programmed. Deep learning, which uses neural networks with many layers, has achieved remarkable results in image recognition and natural language processing. One of the most exciting developments is in natural language processing. Large language models can now understand and generate human-like text with impressive fluency. However, this raises important ethical questions about bias, transparency, and the potential impact on employment. As we move forward, it is crucial that we develop AI responsibly, ensuring that these powerful tools benefit all of humanity.',
    transcriptZh: '欢迎参加今天的人工智能讲座。AI已成为我们时代最具变革性的技术之一。从本质上讲，人工智能是指开发能够执行通常需要人类智能的任务的计算机系统。这些任务包括视觉感知、语音识别、决策和语言翻译。机器学习是AI的一个子集，使系统能够从经验中学习和改进，而无需显式编程。深度学习使用多层神经网络，在图像识别和自然语言处理方面取得了显著成果。最令人兴奋的发展之一是自然语言处理。大型语言模型现在可以以令人印象深刻的流畅度理解和生成类人文本。然而，这引发了关于偏见、透明度和对就业潜在影响的重要伦理问题。随着我们向前发展，负责任地开发AI至关重要，确保这些强大工具造福全人类。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Artificial Intelligence.', textZh: '欢迎参加今天的人工智能讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture', 'on', 'Artificial', 'Intelligence'] },
      { id: 's2', text: 'AI has become one of the most transformative technologies of our time.', textZh: 'AI已成为我们时代最具变革性的技术之一。', startTime: 4, endTime: 9, words: ['AI', 'has', 'become', 'one', 'of', 'the', 'most', 'transformative', 'technologies'] },
      { id: 's3', text: 'Machine learning enables systems to learn from experience.', textZh: '机器学习使系统能够从经验中学习。', startTime: 9, endTime: 14, words: ['Machine', 'learning', 'enables', 'systems', 'to', 'learn', 'from', 'experience'] },
      { id: 's4', text: 'Deep learning uses neural networks with many layers.', textZh: '深度学习使用多层神经网络。', startTime: 14, endTime: 18, words: ['Deep', 'learning', 'uses', 'neural', 'networks', 'with', 'many', 'layers'] },
      { id: 's5', text: 'Large language models can now understand human-like text.', textZh: '大型语言模型现在可以理解类人文本。', startTime: 18, endTime: 23, words: ['Large', 'language', 'models', 'can', 'now', 'understand', 'human-like', 'text'] },
      { id: 's6', text: 'This raises important ethical questions.', textZh: '这引发了重要的伦理问题。', startTime: 23, endTime: 27, words: ['This', 'raises', 'important', 'ethical', 'questions'] },
      { id: 's7', text: 'It is crucial that we develop AI responsibly.', textZh: '负责任地开发AI至关重要。', startTime: 27, endTime: 31, words: ['It', 'is', 'crucial', 'that', 'we', 'develop', 'AI', 'responsibly'] },
    ],
    questions: [
      { id: 'q1', question: 'What does AI refer to?', questionZh: 'AI指的是什么？', options: ['Only robots', 'Computer systems performing human-like tasks', 'Only games', 'Only phones'], optionsZh: ['仅机器人', '执行类人任务的计算机系统', '仅游戏', '仅手机'], correctAnswer: 1, explanation: 'AI refers to computer systems performing tasks requiring human intelligence.', explanationZh: 'AI指执行需要人类智能的任务的计算机系统。' },
      { id: 'q2', question: 'What is machine learning?', questionZh: '什么是机器学习？', options: ['A type of hardware', 'Systems learning from experience', 'A programming language', 'An operating system'], optionsZh: ['一种硬件', '从经验中学习的系统', '一种编程语言', '一种操作系统'], correctAnswer: 1, explanation: 'Machine learning enables systems to learn from experience.', explanationZh: '机器学习使系统能够从经验中学习。' },
      { id: 'q3', question: 'What ethical concerns are mentioned?', questionZh: '提到了什么伦理问题？', options: ['Only cost', 'Bias, transparency, and employment impact', 'Only speed', 'Only size'], optionsZh: ['仅成本', '偏见、透明度和就业影响', '仅速度', '仅规模'], correctAnswer: 1, explanation: 'Bias, transparency, and employment impact are mentioned.', explanationZh: '提到了偏见、透明度和就业影响。' },
    ],
    vocabulary: [{ word: 'transformative', meaning: 'Causing a major change' }, { word: 'neural networks', meaning: 'Systems inspired by the brain' }, { word: 'ethical', meaning: 'Relating to moral principles' }],
  },
    {
    id: 'lr002', title: 'Climate Science', titleZh: '气候科学', level: 'intermediate', duration: 280, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Climate Science. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于气候科学的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Climate Science.', textZh: '欢迎参加今天关于气候科学的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Climate Science A', 'Climate Science B', 'Climate Science C', 'Climate Science D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Climate Science.', explanationZh: '讲座关于气候科学。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr003', title: 'Quantum Physics', titleZh: '量子物理', level: 'advanced', duration: 300, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Quantum Physics. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于量子物理的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Quantum Physics.', textZh: '欢迎参加今天关于量子物理的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Quantum Physics A', 'Quantum Physics B', 'Quantum Physics C', 'Quantum Physics D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Quantum Physics.', explanationZh: '讲座关于量子物理。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr004', title: 'Genetic Engineering', titleZh: '基因工程', level: 'intermediate', duration: 320, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Genetic Engineering. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于基因工程的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Genetic Engineering.', textZh: '欢迎参加今天关于基因工程的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Genetic Engineering A', 'Genetic Engineering B', 'Genetic Engineering C', 'Genetic Engineering D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Genetic Engineering.', explanationZh: '讲座关于基因工程。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr005', title: 'Economics 101', titleZh: '经济学入门', level: 'advanced', duration: 340, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Economics 101. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于经济学入门的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Economics 101.', textZh: '欢迎参加今天关于经济学入门的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Economics 101 A', 'Economics 101 B', 'Economics 101 C', 'Economics 101 D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Economics 101.', explanationZh: '讲座关于经济学入门。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr006', title: 'World History', titleZh: '世界史', level: 'intermediate', duration: 360, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on World History. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于世界史的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on World History.', textZh: '欢迎参加今天关于世界史的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['World History A', 'World History B', 'World History C', 'World History D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about World History.', explanationZh: '讲座关于世界史。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr007', title: 'Psychology of Learning', titleZh: '学习心理学', level: 'advanced', duration: 380, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Psychology of Learning. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于学习心理学的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Psychology of Learning.', textZh: '欢迎参加今天关于学习心理学的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Psychology of Learning A', 'Psychology of Learning B', 'Psychology of Learning C', 'Psychology of Learning D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Psychology of Learning.', explanationZh: '讲座关于学习心理学。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr008', title: 'Astronomy', titleZh: '天文学', level: 'intermediate', duration: 400, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Astronomy. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于天文学的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Astronomy.', textZh: '欢迎参加今天关于天文学的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Astronomy A', 'Astronomy B', 'Astronomy C', 'Astronomy D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Astronomy.', explanationZh: '讲座关于天文学。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr009', title: 'Marine Biology', titleZh: '海洋生物学', level: 'advanced', duration: 420, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Marine Biology. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于海洋生物学的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Marine Biology.', textZh: '欢迎参加今天关于海洋生物学的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Marine Biology A', 'Marine Biology B', 'Marine Biology C', 'Marine Biology D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Marine Biology.', explanationZh: '讲座关于海洋生物学。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr010', title: 'Architecture', titleZh: '建筑学', level: 'intermediate', duration: 440, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Architecture. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于建筑学的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Architecture.', textZh: '欢迎参加今天关于建筑学的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Architecture A', 'Architecture B', 'Architecture C', 'Architecture D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Architecture.', explanationZh: '讲座关于建筑学。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr011', title: 'Music Theory', titleZh: '音乐理论', level: 'advanced', duration: 460, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Music Theory. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于音乐理论的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Music Theory.', textZh: '欢迎参加今天关于音乐理论的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Music Theory A', 'Music Theory B', 'Music Theory C', 'Music Theory D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Music Theory.', explanationZh: '讲座关于音乐理论。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr012', title: 'Film Studies', titleZh: '电影研究', level: 'intermediate', duration: 480, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Film Studies. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于电影研究的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Film Studies.', textZh: '欢迎参加今天关于电影研究的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Film Studies A', 'Film Studies B', 'Film Studies C', 'Film Studies D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Film Studies.', explanationZh: '讲座关于电影研究。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr013', title: 'Philosophy', titleZh: '哲学', level: 'advanced', duration: 500, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Philosophy. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于哲学的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Philosophy.', textZh: '欢迎参加今天关于哲学的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Philosophy A', 'Philosophy B', 'Philosophy C', 'Philosophy D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Philosophy.', explanationZh: '讲座关于哲学。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr014', title: 'Environmental Law', titleZh: '环境法', level: 'intermediate', duration: 520, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Environmental Law. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于环境法的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Environmental Law.', textZh: '欢迎参加今天关于环境法的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Environmental Law A', 'Environmental Law B', 'Environmental Law C', 'Environmental Law D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Environmental Law.', explanationZh: '讲座关于环境法。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr015', title: 'Data Science', titleZh: '数据科学', level: 'advanced', duration: 540, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Data Science. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于数据科学的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Data Science.', textZh: '欢迎参加今天关于数据科学的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Data Science A', 'Data Science B', 'Data Science C', 'Data Science D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Data Science.', explanationZh: '讲座关于数据科学。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr016', title: 'Cybersecurity', titleZh: '网络安全', level: 'intermediate', duration: 560, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Cybersecurity. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于网络安全的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Cybersecurity.', textZh: '欢迎参加今天关于网络安全的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Cybersecurity A', 'Cybersecurity B', 'Cybersecurity C', 'Cybersecurity D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Cybersecurity.', explanationZh: '讲座关于网络安全。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr017', title: 'Nanotechnology', titleZh: '纳米技术', level: 'advanced', duration: 580, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Nanotechnology. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于纳米技术的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Nanotechnology.', textZh: '欢迎参加今天关于纳米技术的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Nanotechnology A', 'Nanotechnology B', 'Nanotechnology C', 'Nanotechnology D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Nanotechnology.', explanationZh: '讲座关于纳米技术。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr018', title: 'Renewable Energy', titleZh: '可再生能源', level: 'intermediate', duration: 600, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Renewable Energy. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于可再生能源的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Renewable Energy.', textZh: '欢迎参加今天关于可再生能源的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Renewable Energy A', 'Renewable Energy B', 'Renewable Energy C', 'Renewable Energy D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Renewable Energy.', explanationZh: '讲座关于可再生能源。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr019', title: 'Behavioral Economics', titleZh: '行为经济学', level: 'advanced', duration: 620, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Behavioral Economics. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于行为经济学的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Behavioral Economics.', textZh: '欢迎参加今天关于行为经济学的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Behavioral Economics A', 'Behavioral Economics B', 'Behavioral Economics C', 'Behavioral Economics D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Behavioral Economics.', explanationZh: '讲座关于行为经济学。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  },
  {
    id: 'lr020', title: 'Cognitive Neuroscience', titleZh: '认知神经科学', level: 'intermediate', duration: 640, category: 'lecture', categoryZh: '讲座',
    transcript: 'This is a university-level lecture on Cognitive Neuroscience. The professor discusses key concepts, historical development, and contemporary applications. The lecture covers fundamental principles and explores how they apply in the modern world. Students are encouraged to think critically about the material and consider its implications for society.',
    transcriptZh: '这是一堂关于认知神经科学的大学讲座。教授讨论了关键概念、历史发展和当代应用。讲座涵盖基本原理，并探讨它们如何应用于现代社会。鼓励学生批判性地思考材料并考虑其对社会的影响。',
    segments: [
      { id: 's1', text: 'Welcome to today\'s lecture on Cognitive Neuroscience.', textZh: '欢迎参加今天关于认知神经科学的讲座。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'today\'s', 'lecture'] },
      { id: 's2', text: 'Let us begin with the key concepts.', textZh: '让我们从关键概念开始。', startTime: 4, endTime: 8, words: ['Let', 'us', 'begin', 'with', 'key', 'concepts'] },
      { id: 's3', text: 'This topic has evolved significantly over time.', textZh: '这个话题随时间显著演变。', startTime: 8, endTime: 12, words: ['This', 'topic', 'has', 'evolved', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main subject of this lecture?', questionZh: '这堂讲座的主要主题是什么？', options: ['Cognitive Neuroscience A', 'Cognitive Neuroscience B', 'Cognitive Neuroscience C', 'Cognitive Neuroscience D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 0, explanation: 'The lecture is about Cognitive Neuroscience.', explanationZh: '讲座关于认知神经科学。' },
    ],
    vocabulary: [{ word: 'concept', meaning: 'An abstract idea' }, { word: 'contemporary', meaning: 'Modern or current' }],
  }
];
