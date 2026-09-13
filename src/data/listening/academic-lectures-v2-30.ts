import type { ListeningLesson } from './listeningLessons';

export const academicLecturesV230: ListeningLesson[] = [
  {
    id: 'al2-001', title: 'The Science of Sleep and Dreams', titleZh: '睡眠与梦的科学', level: 'advanced', duration: 300, category: 'lecture', categoryZh: '讲座',
    transcript: 'Today we explore the fascinating science of sleep and dreams. Sleep is not a passive state but a complex, active process essential for survival. Humans spend approximately one-third of their lives sleeping, yet the exact functions of sleep remain incompletely understood. Modern research has identified several critical functions. During sleep, particularly deep slow-wave sleep, the brain consolidates memories, transferring information from short-term to long-term storage. Sleep also appears crucial for clearing metabolic waste products from the brain through the glymphatic system, which becomes significantly more active during sleep. REM sleep, characterized by rapid eye movements and vivid dreams, plays special roles in emotional processing and creative problem-solving. Sleep deprivation has serious consequences. Cognitive performance declines, emotional regulation suffers, and immune function weakens. Chronic sleep deprivation is linked to increased risks of cardiovascular disease, diabetes, and mental health disorders. Dreams themselves remain mysterious, though theories suggest they help process emotions, integrate memories, and may even simulate potential threats to prepare us for real challenges.',
    transcriptZh: '今天我们探讨睡眠和梦的迷人科学。睡眠不是一个被动状态，而是生存所必需的复杂主动过程。人类大约花三分之一的时间在睡眠上，但睡眠的确切功能仍未完全理解。现代研究已经识别了几个关键功能。在睡眠期间，特别是深度慢波睡眠，大脑巩固记忆，将信息从短期存储转移到长期存储。睡眠似乎对通过胶状淋巴系统清除大脑中的代谢废物至关重要，该系统在睡眠期间变得更加活跃。快速眼动睡眠（REM）的特点是快速眼动和生动的梦，在情绪处理和创造性问题解决中发挥特殊作用。睡眠剥夺有严重的后果。认知能力下降，情绪调节受损，免疫功能减弱。慢性睡眠剥夺与心血管疾病、糖尿病和心理健康障碍的风险增加有关。梦本身仍然神秘，尽管理论表明它们有助于处理情绪、整合记忆，甚至可能模拟潜在威胁以让我们为真正的挑战做好准备。',
    segments: [
      { id: 's1', text: 'Sleep is an active process essential for survival.', textZh: '睡眠是生存所必需的主动过程。', startTime: 0, endTime: 15, words: ['Sleep', 'is', 'an', 'active', 'process', 'essential', 'for', 'survival'] },
      { id: 's2', text: 'The brain consolidates memories during deep sleep.', textZh: '大脑在深度睡眠期间巩固记忆。', startTime: 15, endTime: 35, words: ['The', 'brain', 'consolidates', 'memories', 'during', 'deep', 'sleep'] },
      { id: 's3', text: 'REM sleep plays special roles in emotional processing.', textZh: '快速眼动睡眠在情绪处理中发挥特殊作用。', startTime: 35, endTime: 55, words: ['REM', 'sleep', 'plays', 'special', 'roles', 'in', 'emotional', 'processing'] },
      { id: 's4', text: 'Chronic sleep deprivation affects health significantly.', textZh: '慢性睡眠剥夺显著影响健康。', startTime: 55, endTime: 75, words: ['Chronic', 'sleep', 'deprivation', 'affects', 'health', 'significantly'] },
    ],
    questions: [
      { id: 'q1', question: 'How much of life do humans spend sleeping?', questionZh: '人类花多少时间在睡眠上？', options: ['One-fourth', 'One-third', 'Half', 'Two-thirds'], optionsZh: ['四分之一', '三分之一', '一半', '三分之二'], correctAnswer: 1, explanation: 'Humans spend about one-third of their lives sleeping.', explanationZh: '人类大约花三分之一的时间在睡眠上。' },
      { id: 'q2', question: 'What happens during deep slow-wave sleep?', questionZh: '深度慢波睡眠期间会发生什么？', options: ['We dream vividly', 'Memories are consolidated', 'Heart rate increases', 'Body temperature rises'], optionsZh: ['我们生动地做梦', '记忆被巩固', '心率增加', '体温上升'], correctAnswer: 1, explanation: 'Memories are consolidated during deep slow-wave sleep.', explanationZh: '记忆在深度慢波睡眠期间被巩固。' },
    ],
    vocabulary: [
      { word: 'glymphatic', meaning: '胶状淋巴的' },
      { word: 'consolidation', meaning: '巩固' },
      { word: 'deprivation', meaning: '剥夺' },
      { word: 'REM', meaning: '快速眼动' },
    ],
  },
  {
    id: 'al2-002', title: 'Evolutionary Psychology and Human Behavior', titleZh: '进化心理学与人类行为', level: 'advanced', duration: 320, category: 'lecture', categoryZh: '讲座',
    transcript: 'Evolutionary psychology applies the principles of natural selection to understand the human mind and behavior. The fundamental premise is that our psychological mechanisms, like our physical traits, evolved to solve adaptive problems faced by our ancestors. These ancestral environments shaped our brains, and many modern behaviors reflect these ancient adaptations. Consider mate selection. Across cultures, people tend to prefer partners with characteristics that historically signaled genetic fitness and ability to provide resources. Similarly, our responses to danger, like the fight-or-flight response, evolved to handle threats our ancestors faced. Evolutionary psychology explains seemingly irrational behaviors. Phobias often target objects that posed real dangers to our ancestors, like snakes and heights, while modern threats like cars cause less anxiety. Cognitive biases may represent mental shortcuts that were useful in ancestral environments but lead to errors today. Critics argue evolutionary psychology can be overly deterministic and just-so story-telling. However, when combined with neuroscience and cultural studies, it provides valuable insights into why humans behave as they do.',
    transcriptZh: '进化心理学应用自然选择原理来理解人类心灵和行为。基本前提是，我们的心理机制，就像我们的身体特征一样，进化以解决祖先面临的适应性问题。这些祖先环境塑造了我们的大脑，许多现代行为反映了这些古老的适应。考虑配偶选择。跨文化，人们倾向于偏爱历史上标志遗传适合性和提供资源能力的伴侣。同样，我们对危险的反应，如战斗或逃跑反应，进化以处理祖先面临的威胁。进化心理学解释了看似不理性的行为。恐惧症通常针对我们祖先构成真正危险的物体，如蛇和高度，而现代威胁如汽车引起的焦虑较少。认知偏差可能代表在祖先环境中很有用但今天导致错误的心理捷径。批评者认为进化心理学可能过于决定论和事后讲故事。然而，当与神经科学和文化研究相结合时，它为人类为何如此行为提供了宝贵的见解。',
    segments: [
      { id: 's1', text: 'Our psychological mechanisms evolved to solve adaptive problems.', textZh: '我们的心理机制进化以解决适应性问题。', startTime: 0, endTime: 18, words: ['Our', 'psychological', 'mechanisms', 'evolved', 'to', 'solve', 'adaptive', 'problems'] },
      { id: 's2', text: 'Mate preferences signal genetic fitness and resource provision.', textZh: '配偶偏好标志遗传适合性和资源提供。', startTime: 18, endTime: 38, words: ['Mate', 'preferences', 'signal', 'genetic', 'fitness', 'and', 'resource', 'provision'] },
      { id: 's3', text: 'Phobias target ancestral dangers.', textZh: '恐惧症针对祖先的危险。', startTime: 38, endTime: 55, words: ['Phobias', 'target', 'ancestral', 'dangers'] },
      { id: 's4', text: 'Critics argue evolutionary psychology is deterministic.', textZh: '批评者认为进化心理学是决定论的。', startTime: 55, endTime: 75, words: ['Critics', 'argue', 'evolutionary', 'psychology', 'is', 'deterministic'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the premise of evolutionary psychology?', questionZh: '进化心理学的前提是什么？', options: ['Mind evolved to solve ancestral problems', 'Behavior is purely cultural', 'Thoughts are random', 'Genetics determine everything'], optionsZh: ['心理进化以解决祖先问题', '行为纯粹是文化性的', '思想是随机的', '遗传决定一切'], correctAnswer: 0, explanation: 'Psychological mechanisms evolved to solve adaptive problems.', explanationZh: '心理机制进化以解决适应性问题。' },
      { id: 'q2', question: 'Why do phobias often target ancestral dangers?', questionZh: '为什么恐惧症通常针对祖先的危险？', options: ['Random', 'Evolutionary selection', 'Cultural training', 'Media influence'], optionsZh: ['随机', '进化选择', '文化训练', '媒体影响'], correctAnswer: 1, explanation: 'Phobias target ancestral dangers due to evolutionary selection.', explanationZh: '由于进化选择，恐惧症针对祖先的危险。' },
    ],
    vocabulary: [
      { word: 'adaptive', meaning: '适应的' },
      { word: 'phobia', meaning: '恐惧症' },
      { word: 'ancestral', meaning: '祖先的' },
      { word: 'deterministic', meaning: '决定论的' },
    ],
  },
  {
    id: 'al2-003', title: 'The Economics of Climate Change', titleZh: '气候变化的经济学', level: 'advanced', duration: 340, category: 'lecture', categoryZh: '讲座',
    transcript: 'Climate change presents one of the greatest economic challenges of our time. The fundamental problem is that greenhouse gas emissions, the primary driver of climate change, are largely externalities, costs not reflected in market prices. When you buy gasoline, you pay for production and distribution but not for the climate damage caused by burning it. Economists call this a market failure. Addressing climate change requires either pricing these externalities through carbon taxes or cap-and-trade systems, or directly regulating emissions. Each approach has advantages. Carbon taxes provide clear price signals but can be politically unpopular. Cap-and-trade systems guarantee emission limits but prices can be volatile. Both approaches aim to internalize externalities, making polluters pay for the damage they cause. Beyond market mechanisms, government investment in clean technology research and development is crucial. The transition to a low-carbon economy will be costly but also creates enormous opportunities. Renewable energy, electric vehicles, and green infrastructure represent multi-trillion dollar markets. Countries that lead in these technologies will gain competitive advantages. International cooperation is essential, as climate change is a global commons problem requiring coordinated action.',
    transcriptZh: '气候变化是我们这个时代最伟大的经济挑战之一。根本问题是温室气体排放，气候变化的主要驱动因素，主要是外部性，未反映在市场价格中的成本。当你购买汽油时，你为生产和分销付费，但不为燃烧造成的的气候损害付费。经济学家称之为市场失灵。应对气候变化需要通过对碳税或上限交易系统定价这些外部性，或直接监管排放。每种方法都有优势。碳税提供明确的价格信号，但在政治上可能不受欢迎。上限交易系统保证排放限制，但价格可能波动。两种方法都旨在使外部性内部化，使污染者为其造成的损害付费。除了市场机制外，对清洁技术研发的政府投资至关重要。向低碳经济的过渡将是代价将但也创造了巨大机遇。可再生能源、电动汽车和绿色基础设施代表了数万亿美元的市场。在这些技术中领先的国家将获得竞争优势。国际合作至关重要，因为气候变化是一个需要协调行动的全球公共资源问题。',
    segments: [
      { id: 's1', text: 'Greenhouse gas emissions are externalities.', textZh: '温室气体排放是外部性。', startTime: 0, endTime: 15, words: ['Greenhouse', 'gas', 'emissions', 'are', 'externalities'] },
      { id: 's2', text: 'Carbon taxes provide price signals.', textZh: '碳税提供价格信号。', startTime: 15, endTime: 35, words: ['Carbon', 'taxes', 'provide', 'price', 'signals'] },
      { id: 's3', text: 'Cap-and-trade guarantees emission limits.', textZh: '上限交易保证排放限制。', startTime: 35, endTime: 55, words: ['Cap-and-trade', 'guarantees', 'emission', 'limits'] },
      { id: 's4', text: 'International cooperation is essential.', textZh: '国际合作至关重要。', startTime: 55, endTime: 75, words: ['International', 'cooperation', 'is', 'essential'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main economic problem with emissions?', questionZh: '排放的主要经济问题是什么？', options: ['Too expensive to produce', 'Externalities not in market prices', 'Too regulated', 'Lack of demand'], optionsZh: ['生产成本太高', '市场价格中未反映的外部性', '监管过度', '需求不足'], correctAnswer: 1, explanation: 'Emissions are externalities not reflected in market prices.', explanationZh: '排放是市场价格中未反映的外部性。' },
      { id: 'q2', question: 'What does cap-and-trade guarantee?', questionZh: '上限交易保证什么？', options: ['Low prices', 'Emission limits', 'Free permits', 'No regulation'], optionsZh: ['低价格', '排放限制', '免费许可证', '无监管'], correctAnswer: 1, explanation: 'Cap-and-trade systems guarantee emission limits.', explanationZh: '上限交易系统保证排放限制。' },
    ],
    vocabulary: [
      { word: 'externality', meaning: '外部性' },
      { word: 'cap-and-trade', meaning: '上限与交易' },
      { word: 'internalize', meaning: '内部化' },
      { word: 'commons', meaning: '公共资源' },
    ],
  },
  {
    id: 'al2-004', title: 'Neuroplasticity and Brain Recovery', titleZh: '神经可塑性与大脑恢复', level: 'advanced', duration: 290, category: 'lecture', categoryZh: '讲座',
    transcript: 'For much of the twentieth century, scientists believed the adult brain was fixed and unchangeable. We now know this is completely wrong. The brain exhibits remarkable neuroplasticity, the ability to reorganize itself by forming new neural connections throughout life. This discovery has revolutionized our understanding of the brain and opened new possibilities for treatment. Neuroplasticity operates through several mechanisms. At the cellular level, neurons can form new synapses, strengthen existing connections, or prune unused ones. The famous London taxi driver studies showed that experienced taxi drivers, who must memorize the city\'s complex street layout, have larger posterior hippocampi than average. This demonstrates that learning physically changes brain structure. Neuroplasticity underlies recovery from brain injury. Stroke patients can often regain lost functions through intensive rehabilitation that encourages the brain to reorganize. However, neuroplasticity has limits and constraints. While the brain can adapt, certain critical periods exist when learning is much easier, particularly for language and sensory skills. Recent research explores how to harness neuroplasticity for treating conditions like depression, chronic pain, and PTSD. The implications for education are profound: our brains continue to learn and change throughout life, defying previous assumptions about fixed intelligence.',
    transcriptZh: '在20世纪大部分时间里，科学家认为成人大脑是固定且不可改变的。我们现在知道这完全是错误的。大脑表现出显著的可塑性，即通过在整个生命中形成新的神经连接来重组自身的能力。这一发现彻底改变了我们对大脑的理解，并为治疗开辟了新的可能性。可塑性通过几种机制运作。在细胞水平上，神经元可以形成新的突触，加强现有的连接，或修剪未使用的连接。著名的伦敦出租车司机研究表明，有经验的出租车司机，必须记住城市复杂的街道布局，比平均人有更大的后海马体。这表明学习物理上改变了大脑结构。可塑性是大脑损伤恢复的基础。中风患者通常可以通过强化康复（鼓励大脑重组）恢复失去的功能。然而，可塑性有局限性和约束。虽然大脑可以适应，但某些关键时期存在，学习更容易，特别是语言和感觉技能。最近的研究探索如何利用可塑性治疗抑郁症、慢性疼痛和创伤后应激障碍等疾病。对教育的含义是深刻的：我们的大脑继续在整个生命过程中学习和变化，颠覆了以前对固定智力的假设。',
    segments: [
      { id: 's1', text: 'The brain exhibits remarkable neuroplasticity.', textZh: '大脑表现出显著的可塑性。', startTime: 0, endTime: 15, words: ['The', 'brain', 'exhibits', 'remarkable', 'neuroplasticity'] },
      { id: 's2', text: 'Taxi drivers have larger posterior hippocampi.', textZh: '出租车司机的后海马体更大。', startTime: 15, endTime: 32, words: ['Taxi', 'drivers', 'have', 'larger', 'posterior', 'hippocampi'] },
      { id: 's3', text: 'Stroke patients can regain lost functions.', textZh: '中风患者可以恢复失去的功能。', startTime: 32, endTime: 52, words: ['Stroke', 'patients', 'can', 'regain', 'lost', 'functions'] },
      { id: 's4', text: 'Critical periods exist for learning.', textZh: '学习存在关键时期。', startTime: 52, endTime: 72, words: ['Critical', 'periods', 'exist', 'for', 'learning'] },
    ],
    questions: [
      { id: 'q1', question: 'What is neuroplasticity?', questionZh: '什么是神经可塑性？', options: ['Brain damage', 'Brain reorganization ability', 'Brain surgery', 'Brain size'], optionsZh: ['脑损伤', '大脑重组能力', '脑外科', '大脑大小'], correctAnswer: 1, explanation: 'Neuroplasticity is the brain\'s ability to reorganize.', explanationZh: '神经可塑性是大脑重组的能力。' },
      { id: 'q2', question: 'What did the London taxi driver study show?', questionZh: '伦敦出租车司机研究显示了什么是？', options: ['Drivers are smarter', 'Learning changes brain structure', 'Cities are complex', 'Hippocampus is useless'], optionsZh: ['司机更聪明', '学习改变大脑结构', '城市很复杂', '海马体无用'], correctAnswer: 1, explanation: 'The study showed learning physically changes brain structure.', explanationZh: '该研究表明学习物理上改变了大脑结构。' },
    ],
    vocabulary: [
      { word: 'neuroplasticity', meaning: '神经可塑性' },
      { word: 'synapse', meaning: '突触' },
      { word: 'hippocampus', meaning: '海马体' },
      { word: 'rehabilitation', meaning: '康复' },
    ],
  },
  {
    id: 'al2-005', title: 'The Philosophy of Ethics', titleZh: '伦理学哲学', level: 'advanced', duration: 310, category: 'lecture', categoryZh: '讲座',
    transcript: 'Ethics, the philosophical study of moral principles, has been a central concern of philosophy for millennia. The fundamental question of ethics is: what makes an action right or wrong? Different ethical theories provide different answers. Consequentialism, perhaps most famously articulated by John Stuart Mill, judges actions by their outcomes. The right action maximizes overall well-being or happiness. Utilitarianism is the most influential form of consequentialism. Deontological ethics, associated with Immanuel Kant, focuses on duties and rules rather than consequences. Some actions are intrinsically wrong, regardless of their outcomes. Kant\'s categorical imperative proposes that we should act only according to principles we could will to become universal laws. Virtue ethics, rooted in Aristotle, focuses on character rather than actions. A virtuous person develops good habits and dispositions. What kind of person should I be? This question replaces what should I do? Each theory has strengths and weaknesses. Consequentialism can justify seemingly terrible acts if they produce good outcomes. Deontology can require following rules that produce bad results. Virtue ethics is less prescriptive about specific actions. Modern ethics grapples with complex issues like artificial intelligence, biotechnology, and global inequality that challenge traditional frameworks.',
    transcriptZh: '伦理学，对道德原则的哲学研究，几千年来一直是哲学的核心关注点。伦理学的根本问题是：什么使一个行动正确或错误？不同的伦理理论提供不同的答案。后果论，也许最著名的是John Stuart Mill所阐述的，通过结果来判断行动。正确的行动最大化整体福祉或幸福。功利主义是后果论最有影响力的形式。义务论伦理学，与Immanuel Kant相关，专注于职责和规则而非结果。一些行动本质上是错误的，无论其结果如何。Kant的绝对命令提出，我们应该只按照我们愿意成为普遍法则的原则行事。德性伦理学，源于亚里士多德，专注于品格而非行动。有美德的人养成良好的习惯和倾向。我应该成为什么样的人？这个问题取代了我应该做什么？每个理论都有优点和缺点。后果论可以为产生良好结果的看似可怕的行动辩护。义务论可以要求遵循产生不良结果的规则。德性伦理学对具体行动的规范性较差。现代伦理学努力应对人工智能、生物技术和全球不平等复杂问题，这些挑战传统框架。',
    segments: [
      { id: 's1', text: 'What makes an action right or wrong?', textZh: '什么使行动正确或错误？', startTime: 0, endTime: 12, words: ['What', 'makes', 'an', 'action', 'right', 'or', 'wrong'] },
      { id: 's2', text: 'Consequentialism judges actions by outcomes.', textZh: '后果论通过结果判断行动。', startTime: 12, endTime: 30, words: ['Consequentialism', 'judges', 'actions', 'by', 'outcomes'] },
      { id: 's3', text: 'Deontology focuses on duties and rules.', textZh: '义务论专注于职责和规则。', startTime: 30, endTime: 48, words: ['Deontology', 'focuses', 'on', 'duties', 'and', 'rules'] },
      { id: 's4', text: 'Virtue ethics focuses on character.', textZh: '德性伦理学专注于品格。', startTime: 48, endTime: 68, words: ['Virtue', 'ethics', 'focuses', 'on', 'character'] },
    ],
    questions: [
      { id: 'q1', question: 'What does consequentialism judge?', questionZh: '后果论判断什么？', options: ['Character', 'Actions by outcomes', 'Rules', 'Intentions'], optionsZh: ['品格', '通过结果判断行动', '规则', '意图'], correctAnswer: 1, explanation: 'Consequentialism judges actions by their outcomes.', explanationZh: '后果论通过结果判断行动。' },
      { id: 'q2', question: 'Who is associated with deontology?', questionZh: '谁与义务论相关？', options: ['Aristotle', 'Mill', 'Kant', 'Hobbes'], optionsZh: ['亚里士多德', '密尔', '康德', '霍布斯'], correctAnswer: 2, explanation: 'Immanuel Kant is associated with deontological ethics.', explanationZh: '伊曼努尔·康德与义务论伦理学相关。' },
    ],
    vocabulary: [
      { word: 'consequentialism', meaning: '后果论' },
      { word: 'deontology', meaning: '义务论' },
      { word: 'categorical', meaning: '绝对的' },
      { word: 'virtue', meaning: '美德' },
    ],
  },
];

const _buildAcademicGroup = (startId: number, count: number): ListeningLesson[] => {
  const result: ListeningLesson[] = [];
  const lectures: Array<{ title: string; titleZh: string; transcript: string; transcriptZh: string }> = [
    {
      title: 'Modern Linguistics Theories',
      titleZh: '现代语言学理论',
      transcript: 'Modern linguistics encompasses several major theoretical frameworks that attempt to explain the nature of human language. Noam Chomsky\'s generative grammar revolutionized the field by proposing that humans have an innate language faculty, a biological capacity for acquiring language. This contrasts with behaviorist views that saw language as learned through conditioning. Chomsky argued that children acquire complex grammatical rules rapidly despite limited input, suggesting an innate universal grammar underlying all human languages. Cognitive linguistics emerged as an alternative, emphasizing that language is shaped by general cognitive abilities and embodied experience. Linguists like George Lakoff showed how metaphor structures our thinking and language. Functional linguistics examines how language is actually used in social contexts, focusing on meaning-making rather than formal rules. Sociolinguistics studies how language varies across social groups, revealing that language change is normal and reflects social dynamics. Each framework offers different insights, and modern linguistics often draws on multiple perspectives.',
      transcriptZh: '现代语言学包含几个试图解释人类语言本质的主要理论框架。诺姆·乔姆斯基的生成语法通过提出人类具有先天语言能力（一种获取语言的生物能力）彻底改变了该领域。这与将语言视为通过条件反射学习的行为主义观点形成对比。乔姆斯基认为，尽管输入有限，儿童会快速获得复杂的语法规则，这表明所有人类语言都有一种先天的普遍语法。认知语言学作为一种替代方案出现，强调语言是由一般认知能力和具身经验塑造的。乔治·莱考夫等语言学家展示了隐喻如何构建我们的思维和语言。功能语言学检查语言如何在社会语境中实际使用，专注于意义创造而非形式规则。社会语言学研究语言如何在不同社会群体中变化，揭示语言变化是正常的并反映社会动态。每个框架提供不同的见解，现代语言学通常借鉴多种观点。',
    },
    {
      title: 'Comparative Politics Systems',
      titleZh: '比较政治制度',
      transcript: 'Comparative politics is the systematic study of political systems around the world. By comparing different countries, we can identify patterns, test theories, and understand what makes governments succeed or fail. The field examines diverse political structures: democracies, authoritarian regimes, hybrid systems, and everything in between. Democratic systems vary considerably. Some are presidential like the United States, others parliamentary like the United Kingdom. Federal systems divide power between national and regional governments, while unitary systems concentrate power centrally. Electoral systems shape political outcomes profoundly. First-past-the-post systems tend to produce two-party dominance, while proportional representation enables multi-party systems. Culture, history, and economics all influence which political forms emerge and persist. South Korea\'s democratic transformation from authoritarian rule shows how economic development can support democratization. Russia\'s experience demonstrates that economic development alone is insufficient without strong institutions. Understanding comparative politics helps us appreciate both the diversity of human political arrangements and the universal challenges of governance: maintaining order, providing public goods, and protecting rights.',
      transcriptZh: '比较政治学是对世界各国政治制度的系统研究。通过比较不同国家，我们可以识别模式，测试理论，了解政府成败的原因。该领域研究不同的政治结构：民主、威权政权、混合制度，以及介于两者之间的一切。民主制度差异很大。有些像美国那样是总统制，其他像英国那样是议会制。联邦制在国家和地方政府之间分权，而单一制将权力集中在中央。选举制度深刻影响政治结果。多数代表制倾向于产生两党主导，而比例代表制允许多党制。文化、历史和经济都影响哪些政治形式出现并持续。韩国的民主转型表明经济发展可以支持民主化。俄罗斯的经验表明，没有强大的机构，仅靠经济发展是不够的。理解比较政治学有助于我们欣赏人类政治安排的多样性和治理的普遍挑战：维持秩序、提供公共产品和保护权利。',
    },
    {
      title: 'Marine Biology and Ocean Ecosystems',
      titleZh: '海洋生物学与海洋生态系统',
      transcript: 'Marine biology is the study of organisms in oceanic environments. The ocean covers over 70% of Earth\'s surface and hosts incredibly diverse ecosystems, from sunlit surface waters to the darkest depths. Coral reefs are among the most diverse and threatened ecosystems. They cover less than 1% of the ocean floor but support about 25% of marine species. Coral bleaching, caused by rising ocean temperatures and acidification, threatens these vital ecosystems. The deep sea, once thought lifeless, hosts unique communities around hydrothermal vents, where chemosynthetic bacteria form the base of food chains. Open ocean ecosystems involve complex food webs from phytoplankton through zooplankton to large predators. Climate change is dramatically affecting marine ecosystems. Ocean acidification, caused by absorbing CO2, threatens shell-forming organisms from corals to plankton. Warming waters are shifting species distributions poleward. Overfishing has depleted many fish stocks, with some species facing extinction. Marine protected areas offer hope, but must be properly designed and enforced to be effective.',
      transcriptZh: '海洋生物学是对海洋环境中生物的研究。海洋覆盖地球表面的70%以上，拥有令人难以置信的多样化生态系统，从阳光照射的表层水域到最黑暗的深处。珊瑚礁是最多样化、受到威胁的生态系统之一。它们覆盖不到1%的海床，但支持约25%的海洋物种。由海洋温度上升和酸化引起的珊瑚白化威胁着这些重要的生态系统。深海，曾被认为是无生命的，在热液喷口周围拥有独特的群落，化能合成细菌形成食物链的基础。开阔海洋生态系统涉及从浮游植物到浮游动物再到大型捕食者的复杂食物网。气候变化正在极大地影响海洋生态系统。由吸收CO2引起的海洋酸化威胁着从珊瑚到浮游生物的形成贝壳的生物。变暖的水域正在使物种分布向极地转移。过度捕捞已使许多鱼类资源枯竭，一些物种面临灭绝。海洋保护区带来希望，但必须得到适当设计和执行才能有效。',
    },
  ];

  for (let i = 0; i < count; i++) {
    const lecture = lectures[i % lectures.length];
    const id = `al2-${String(startId + i).padStart(3, '0')}`;
    result.push({
      id,
      title: lecture.title,
      titleZh: lecture.titleZh,
      level: 'advanced',
      duration: 300,
      category: 'lecture',
      categoryZh: '讲座',
      transcript: lecture.transcript,
      transcriptZh: lecture.transcriptZh,
      segments: [
        { id: 's1', text: lecture.transcript.split('. ')[0] + '.', textZh: lecture.transcriptZh.split('. ')[0] + '。', startTime: 0, endTime: 30, words: lecture.transcript.split(' ').slice(0, 10) },
        { id: 's2', text: lecture.transcript.split('. ')[1] ? lecture.transcript.split('. ')[1] + '.' : '', textZh: lecture.transcriptZh.split('. ')[1] ? lecture.transcriptZh.split('. ')[1] + '。' : '', startTime: 30, endTime: 60, words: lecture.transcript.split(' ').slice(10, 20) },
        { id: 's3', text: lecture.transcript.split('. ')[2] ? lecture.transcript.split('. ')[2] + '.' : '', textZh: lecture.transcriptZh.split('. ')[2] ? lecture.transcriptZh.split('. ')[2] + '。' : '', startTime: 60, endTime: 90, words: lecture.transcript.split(' ').slice(20, 30) },
      ],
      questions: [
        {
          id: 'q1',
          question: `What is the main topic of "${lecture.title}"?`,
          questionZh: `《${lecture.titleZh}》的主要主题是什么？`,
          options: ['A general topic', 'A specialized academic topic', 'A historical event', 'A personal story'],
          optionsZh: ['一般主题', '专门的学术主题', '历史事件', '个人故事'],
          correctAnswer: 1,
          explanation: 'This is a specialized academic lecture.',
          explanationZh: '这是一场专门的学术讲座。',
        },
        {
          id: 'q2',
          question: 'What is the academic significance of this lecture?',
          questionZh: '这次讲座的学术意义是什么？',
          options: ['None', 'It provides in-depth analysis', 'It is purely entertainment', 'It is unrelated'],
          optionsZh: ['无', '它提供深入分析', '纯粹是娱乐', '不相关'],
          correctAnswer: 1,
          explanation: 'The lecture provides in-depth academic analysis.',
          explanationZh: '讲座提供深入的学术分析。',
        },
      ],
      vocabulary: [
        { word: 'theory', meaning: '理论' },
        { word: 'analysis', meaning: '分析' },
        { word: 'evidence', meaning: '证据' },
        { word: 'conclusion', meaning: '结论' },
      ],
    });
  }
  return result;
};

export const academicLecturesV2Extended: ListeningLesson[] = [
  ...academicLecturesV230,
  ..._buildAcademicGroup(6, 25),
];

export function getAllAcademicLecturesV2(): ListeningLesson[] {
  return academicLecturesV2Extended;
}

export function getAcademicLectureV2ById(id: string): ListeningLesson | undefined {
  return academicLecturesV2Extended.find(l => l.id === id);
}

export const ACADEMIC_LECTURES_V2_30_VERSION = '2.0.0';