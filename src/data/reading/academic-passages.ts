import type { ReadingComprehension } from './readingComprehensions';

export const academicPassages: ReadingComprehension[] = [
  {
    id: 'ap001', title: 'The Impact of Social Media on Mental Health', titleZh: '社交媒体对心理健康的影响', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'The relationship between social media use and mental health has become a subject of intense academic scrutiny. Research indicates that excessive social media consumption is associated with increased rates of anxiety, depression, and loneliness, particularly among adolescents. The constant comparison with others\' curated online personas can lead to diminished self-esteem. However, social media also offers benefits such as maintaining social connections and providing support networks. The key appears to be mindful usage rather than complete abstinence, with moderation being crucial for positive outcomes.',
    passageZh: '社交媒体使用与心理健康之间的关系已成为学术界密切关注的主题。研究表明，过度使用社交媒体与焦虑、抑郁和孤独感的增加有关，尤其是在青少年中。不断与他人精心策划的在线形象进行比较可能导致自尊心下降。然而，社交媒体也提供了维持社交联系和提供支持网络等好处。关键似乎是明智的使用而非完全戒除，适度对于积极结果至关重要。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What is associated with excessive social media use?', questionZh: '过度使用社交媒体与什么有关？', options: ['Improved mental health', 'Increased anxiety and depression', 'Better sleep', 'Higher productivity'], optionsZh: ['改善心理健康', '增加焦虑和抑郁', '更好的睡眠', '更高的生产力'], correctAnswer: 1, explanation: 'Excessive use is associated with anxiety and depression.', explanationZh: '过度使用与焦虑和抑郁有关。' },
      { id: 'q2', question: 'What does the passage suggest as the solution?', questionZh: '文章建议的解决方案是什么？', options: ['Complete abstinence', 'Mindful usage and moderation', 'More social media', 'No solution'], optionsZh: ['完全戒除', '明智使用和适度', '更多社交媒体', '没有解决方案'], correctAnswer: 1, explanation: 'Mindful usage and moderation are suggested.', explanationZh: '建议明智使用和适度。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'The relationship has become a subject of intense ___.', sentenceZh: '这种关系已成为一个密切___的主题', blank: 'scrutiny', options: ['scrutiny', 'interest', 'ignore', 'study'], correctAnswer: 'scrutiny', explanation: 'Scrutiny means careful examination.', explanationZh: 'scrutiny意思是仔细审查。' }],
    matchPairs: [{ id: 'm1', left: 'self-esteem', right: 'self-worth' }, { id: 'm2', left: 'moderation', right: 'balance' }],
  },
  {
    id: 'ap002', title: 'Climate Change and Agricultural Productivity', titleZh: '气候变化与农业生产力', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Climate change poses significant threats to global agricultural productivity. Rising temperatures, altered precipitation patterns, and increased frequency of extreme weather events are already affecting crop yields in many regions. Staple crops such as wheat, rice, and maize are particularly vulnerable. However, agricultural adaptation strategies, including drought-resistant crop varieties, precision farming techniques, and improved irrigation systems, offer pathways to maintain productivity. The challenge lies in implementing these solutions at scale while ensuring food security for growing populations.',
    passageZh: '气候变化对全球农业生产力构成重大威胁。气温升高、降水模式改变和极端天气事件频率增加已经影响了许多地区的作物产量。小麦、水稻和玉米等主要作物尤其脆弱。然而，农业适应策略，包括抗旱作物品种、精准农业技术和改进的灌溉系统，提供了维持生产力的途径。挑战在于大规模实施这些解决方案，同时确保不断增长的人口的粮食安全。',
    wordCount: 145, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'Which crops are particularly vulnerable to climate change?', questionZh: '哪些作物特别容易受到气候变化的影响？', options: ['Only fruits', 'Wheat, rice, and maize', 'Only vegetables', 'Only nuts'], optionsZh: ['仅水果', '小麦、水稻和玉米', '仅蔬菜', '仅坚果'], correctAnswer: 1, explanation: 'Wheat, rice, and maize are particularly vulnerable.', explanationZh: '小麦、水稻和玉米特别脆弱。' },
      { id: 'q2', question: 'What adaptation strategies are mentioned?', questionZh: '提到了哪些适应策略？', options: ['Only new seeds', 'Drought-resistant crops, precision farming, irrigation', 'Only irrigation', 'Only farming'], optionsZh: ['仅新种子', '抗旱作物、精准农业、灌溉', '仅灌溉', '仅农业'], correctAnswer: 1, explanation: 'Strategies include drought-resistant crops and precision farming.', explanationZh: '策略包括抗旱作物和精准农业。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Climate change poses significant ___.', sentenceZh: '气候变化构成重大___', blank: 'threats', options: ['threats', 'benefits', 'solutions', 'opportunities'], correctAnswer: 'threats', explanation: 'Threats means dangers.', explanationZh: 'threats意思是威胁。' }],
    matchPairs: [{ id: 'm1', left: 'drought-resistant', right: 'tolerating low water' }, { id: 'm2', left: 'precision farming', right: 'technology-based agriculture' }],
  },
  {
    id: 'ap003', title: 'The Neuroscience of Learning', titleZh: '学习的神经科学', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Advances in neuroscience have transformed our understanding of how learning occurs in the brain. The discovery of neuroplasticity has shown that the brain can reorganize itself throughout life, forming new neural connections in response to experience. Spaced repetition, where information is reviewed at increasing intervals, has been shown to be one of the most effective learning strategies. Sleep plays a crucial role in memory consolidation, with studies showing that information learned before sleep is better retained. These findings have important implications for educational practices and curriculum design.',
    passageZh: '神经科学的进步改变了我们对大脑中学习发生方式的理解。神经可塑性的发现表明，大脑可以在整个生命过程中重组自身，根据经验形成新的神经连接。间隔重复——以递增的间隔复习信息——已被证明是最有效的学习策略之一。睡眠在记忆巩固中起着关键作用，研究表明睡前学习的信息更容易被记住。这些发现对教育实践和课程设计具有重要意义。',
    wordCount: 155, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What is neuroplasticity?', questionZh: '什么是神经可塑性？', options: ['Brain damage', 'Brain reorganization', 'Memory loss', 'Learning disability'], optionsZh: ['脑损伤', '大脑重组', '记忆丧失', '学习障碍'], correctAnswer: 1, explanation: 'Neuroplasticity is the brain\'s ability to reorganize.', explanationZh: '神经可塑性是大脑重组的能力。' },
      { id: 'q2', question: 'What is one of the most effective learning strategies?', questionZh: '最有效的学习策略之一是什么？', options: ['Cramming', 'Spaced repetition', 'Reading once', 'Memorizing'], optionsZh: ['突击学习', '间隔重复', '读一遍', '死记硬背'], correctAnswer: 1, explanation: 'Spaced repetition is one of the most effective strategies.', explanationZh: '间隔重复是最有效的策略之一。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Sleep plays a crucial role in ___.', sentenceZh: '睡眠在___中起着关键作用', blank: 'consolidation', options: ['consolidation', 'creation', 'destruction', 'elimination'], correctAnswer: 'consolidation', explanation: 'Consolidation means strengthening memories.', explanationZh: 'consolidation意思是巩固记忆。' }],
    matchPairs: [{ id: 'm1', left: 'spaced repetition', right: 'reviewing at intervals' }, { id: 'm2', left: 'neuroplasticity', right: 'brain reorganization' }],
  },
  {
    id: 'ap004', title: 'Quantum Computing: Potential and Challenges', titleZh: '量子计算：潜力与挑战', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Quantum computing represents a paradigm shift in computational power. Unlike classical computers that process information in binary bits, quantum computers use qubits that can exist in multiple states simultaneously through superposition. This enables quantum computers to solve certain problems exponentially faster than classical machines. Potential applications include drug discovery, climate modeling, and cryptography. However, significant challenges remain, including maintaining quantum coherence, reducing error rates, and scaling up the technology. Most experts estimate that practical, large-scale quantum computing is still a decade away.',
    passageZh: '量子计算代表了计算能力的范式转变。与以二进制位处理信息的经典计算机不同，量子计算机使用通过叠加可以同时存在于多个状态的量子比特。这使得量子计算机在解决某些问题时比经典机器快指数级。潜在应用包括药物发现、气候建模和密码学。然而，重大挑战仍然存在，包括保持量子相干性、降低错误率和扩展技术。大多数专家估计，实用的大规模量子计算仍需十年时间。',
    wordCount: 145, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What is the main advantage of quantum computers?', questionZh: '量子计算机的主要优势是什么？', options: ['They are smaller', 'They solve certain problems exponentially faster', 'They use less energy', 'They are cheaper'], optionsZh: ['它们更小', '它们解决某些问题快指数级', '它们消耗更少能源', '它们更便宜'], correctAnswer: 1, explanation: 'Quantum computers solve certain problems exponentially faster.', explanationZh: '量子计算机解决某些问题快指数级。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Quantum computing represents a ___.', sentenceZh: '量子计算代表了一个___', blank: 'paradigm shift', options: ['paradigm shift', 'minor change', 'small step', 'gradual improvement'], correctAnswer: 'paradigm shift', explanation: 'A paradigm shift is a fundamental change.', explanationZh: '范式转变是根本性的变化。' }],
    matchPairs: [{ id: 'm1', left: 'superposition', right: 'multiple states at once' }, { id: 'm2', left: 'qubit', right: 'quantum bit' }],
  },
  {
    id: 'ap005', title: 'The Ethics of Artificial Intelligence', titleZh: '人工智能的伦理', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'As artificial intelligence becomes increasingly integrated into society, ethical concerns have come to the forefront. Issues of algorithmic bias, where AI systems perpetuate or amplify existing inequalities, have been documented in areas ranging from criminal justice to hiring practices. The lack of transparency in many AI decision-making processes raises questions about accountability. Furthermore, the potential displacement of workers by automation demands thoughtful policy responses. Developing ethical AI requires interdisciplinary collaboration between technologists, ethicists, policymakers, and affected communities.',
    passageZh: '随着人工智能日益融入社会，伦理问题已成为焦点。算法偏见——AI系统延续或放大现有不平等——的问题已在从刑事司法到招聘实践等多个领域得到记录。许多AI决策过程缺乏透明度引发了问责问题。此外，自动化可能取代工人需要深思熟虑的政策回应。开发道德AI需要技术专家、伦理学家、政策制定者和受影响社区之间的跨学科合作。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What is algorithmic bias?', questionZh: '什么是算法偏见？', options: ['AI being too fast', 'AI perpetuating inequalities', 'AI being too slow', 'AI being too expensive'], optionsZh: ['AI太快', 'AI延续不平等', 'AI太慢', 'AI太贵'], correctAnswer: 1, explanation: 'Algorithmic bias perpetuates or amplifies inequalities.', explanationZh: '算法偏见延续或放大不平等。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Ethical concerns have come to the ___.', sentenceZh: '伦理问题已成为___', blank: 'forefront', options: ['forefront', 'background', 'middle', 'end'], correctAnswer: 'forefront', explanation: 'Forefront means the leading position.', explanationZh: 'forefront意思是领先位置。' }],
    matchPairs: [{ id: 'm1', left: 'algorithmic bias', right: 'systematic discrimination' }, { id: 'm2', left: 'transparency', right: 'clarity and openness' }],
  },
  {
    id: 'ap006', title: 'The Psychology of Color in Design', titleZh: '设计中的色彩心理学', level: 'intermediate', category: 'academic', categoryZh: '学术',
    passage: 'Color psychology examines how colors influence human behavior and emotions. Research has shown that different colors can evoke specific psychological responses: blue tends to promote feelings of trust and calm, while red can increase energy and urgency. Warm colors like orange and yellow are often associated with happiness and creativity, while green is linked to nature and relaxation. These findings have practical applications in marketing, interior design, and user interface design. However, cultural differences mean that color associations are not universal, making cross-cultural design particularly challenging.',
    passageZh: '色彩心理学研究颜色如何影响人类行为和情感。研究表明，不同的颜色可以唤起特定的心理反应：蓝色倾向于促进信任和平静的感觉，而红色可以增加能量和紧迫感。橙色和黄色等暖色通常与幸福和创造力相关，而绿色与自然和放松有关。这些发现在营销、室内设计和用户界面设计中有实际应用。然而，文化差异意味着颜色关联并非普遍适用，这使得跨文化设计特别具有挑战性。',
    wordCount: 145, estimatedMinutes: 6,
    questions: [
      { id: 'q1', question: 'What does blue tend to promote?', questionZh: '蓝色倾向于促进什么？', options: ['Energy and urgency', 'Trust and calm', 'Happiness', 'Creativity'], optionsZh: ['能量和紧迫感', '信任和平静', '幸福', '创造力'], correctAnswer: 1, explanation: 'Blue promotes trust and calm.', explanationZh: '蓝色促进信任和平静。' },
      { id: 'q2', question: 'Why is cross-cultural design challenging?', questionZh: '为什么跨文化设计具有挑战性？', options: ['Colors are universal', 'Color associations are not universal', 'Design is easy', 'No challenges'], optionsZh: ['颜色是普遍的', '颜色关联并非普遍适用', '设计很容易', '没有挑战'], correctAnswer: 1, explanation: 'Color associations are not universal across cultures.', explanationZh: '颜色关联在不同文化中并非普遍适用。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Color psychology examines how colors ___.', sentenceZh: '色彩心理学研究颜色如何___', blank: 'influence', options: ['influence', 'ignore', 'destroy', 'create'], correctAnswer: 'influence', explanation: 'Influence means to affect or have an effect on.', explanationZh: 'influence意思是影响。' }],
    matchPairs: [{ id: 'm1', left: 'warm colors', right: 'orange, yellow' }, { id: 'm2', left: 'color psychology', right: 'color and behavior' }],
  },
  {
    id: 'ap007', title: 'The Rise of Plant-Based Diets', titleZh: '植物性饮食的兴起', level: 'intermediate', category: 'academic', categoryZh: '学术',
    passage: 'Plant-based diets have gained significant popularity in recent years, driven by health, environmental, and ethical concerns. Research suggests that well-planned plant-based diets can provide all necessary nutrients while reducing the risk of chronic diseases such as heart disease and type 2 diabetes. Environmental studies indicate that plant-based food production generates fewer greenhouse gas emissions compared to animal agriculture. However, critics argue that plant-based alternatives may not provide adequate protein and vitamin B12, and that the food processing required for many alternatives has its own environmental impact.',
    passageZh: '近年来，植物性饮食在健康、环境和伦理关切的推动下获得了显著的普及。研究表明，精心规划的植物性饮食可以提供所有必需的营养素，同时降低心脏病和2型糖尿病等慢性疾病的风险。环境研究表明，植物性食品生产比畜牧业产生更少的温室气体排放。然而，批评者认为植物性替代品可能无法提供足够的蛋白质和维生素B12，而且许多替代品所需的食品加工本身也有环境影响。',
    wordCount: 155, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What drives the popularity of plant-based diets?', questionZh: '什么推动了植物性饮食的普及？', options: ['Only taste', 'Health, environmental, and ethical concerns', 'Only cost', 'Only convenience'], optionsZh: ['仅口味', '健康、环境和伦理关切', '仅成本', '仅便利性'], correctAnswer: 1, explanation: 'Health, environmental, and ethical concerns drive popularity.', explanationZh: '健康、环境和伦理关切推动了普及。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Plant-based diets have gained significant ___.', sentenceZh: '植物性饮食获得了显著的___', blank: 'popularity', options: ['popularity', 'criticism', 'opposition', 'rejection'], correctAnswer: 'popularity', explanation: 'Popularity means being liked by many.', explanationZh: 'popularity意思是受很多人喜欢。' }],
    matchPairs: [{ id: 'm1', left: 'plant-based', right: 'no animal products' }, { id: 'm2', left: 'greenhouse gas', right: 'climate warming emissions' }],
  },
  {
    id: 'ap008', title: 'The Digital Divide', titleZh: '数字鸿沟', level: 'intermediate', category: 'academic', categoryZh: '学术',
    passage: 'The digital divide refers to the gap between those who have access to modern information technology and those who do not. This divide exists along multiple dimensions: geographic (urban vs rural), economic (wealthy vs poor), and demographic (age, education level). In an increasingly digital world, those without access to technology are at a significant disadvantage in education, employment, and civic participation. Bridging the digital divide requires investment in infrastructure, digital literacy programs, and affordable access to devices and internet services. Without addressing this gap, existing inequalities are likely to be exacerbated.',
    passageZh: '数字鸿沟是指那些能够获取现代信息技术的人与那些不能获取的人之间的差距。这种鸿沟存在于多个维度：地理（城市vs农村）、经济（富裕vs贫穷）和人口统计（年龄、教育水平）。在一个日益数字化的世界中，那些无法获取技术的人在教育、就业和公民参与方面处于明显劣势。弥合数字鸿沟需要投资基础设施、数字素养计划以及设备和互联网服务的可负担性。如果不解决这一差距，现有的不平等可能会加剧。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What dimensions does the digital divide exist along?', questionZh: '数字鸿沟存在于哪些维度？', options: ['Only geographic', 'Geographic, economic, demographic', 'Only economic', 'Only age'], optionsZh: ['仅地理', '地理、经济、人口统计', '仅经济', '仅年龄'], correctAnswer: 1, explanation: 'The divide exists along geographic, economic, and demographic dimensions.', explanationZh: '鸿沟存在于地理、经济和人口统计维度。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'The digital divide refers to the ___.', sentenceZh: '数字鸿沟是指___', blank: 'gap', options: ['gap', 'solution', 'benefit', 'advantage'], correctAnswer: 'gap', explanation: 'Gap means a difference or disparity.', explanationZh: 'gap意思是差距。' }],
    matchPairs: [{ id: 'm1', left: 'digital divide', right: 'technology access gap' }, { id: 'm2', left: 'digital literacy', right: 'ability to use technology' }],
  },
  {
    id: 'ap009', title: 'The Science of Happiness', titleZh: '幸福的科学', level: 'intermediate', category: 'academic', categoryZh: '学术',
    passage: 'The science of happiness, or positive psychology, has identified several key factors that contribute to well-being. Research by Martin Seligman and others has found that happiness is not simply the absence of suffering but involves cultivating positive emotions, engagement, relationships, meaning, and accomplishment. Studies show that gratitude practices, acts of kindness, and strong social connections are among the most effective ways to increase happiness. Interestingly, beyond a certain income level, additional money has diminishing returns on happiness, suggesting that non-material factors are more important for lasting well-being.',
    passageZh: '幸福科学，或积极心理学，已经确定了几个对幸福有贡献的关键因素。马丁·塞利格曼等人的研究发现，幸福不仅仅是没有痛苦，还包括培养积极情绪、投入、关系、意义和成就。研究表明，感恩练习、善举和牢固的社会联系是最有效的增加幸福的方法之一。有趣的是，超过一定收入水平后，额外的钱对幸福的回报递减，这表明非物质因素对持久幸福更重要。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What does happiness involve according to the passage?', questionZh: '根据文章，幸福包括什么？', options: ['Only money', 'Positive emotions, relationships, meaning', 'Only pleasure', 'Only success'], optionsZh: ['仅金钱', '积极情绪、关系、意义', '仅快乐', '仅成功'], correctAnswer: 1, explanation: 'Happiness involves positive emotions, relationships, and meaning.', explanationZh: '幸福包括积极情绪、关系和意义。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Happiness is not simply the absence of ___.', sentenceZh: '幸福不仅仅是___的缺失', blank: 'suffering', options: ['suffering', 'money', 'work', 'friends'], correctAnswer: 'suffering', explanation: 'Suffering means pain or distress.', explanationZh: 'suffering意思是痛苦。' }],
    matchPairs: [{ id: 'm1', left: 'gratitude', right: 'being thankful' }, { id: 'm2', left: 'well-being', right: 'overall happiness' }],
  },
  {
    id: 'ap010', title: 'Renewable Energy Transition', titleZh: '可再生能源转型', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'The transition from fossil fuels to renewable energy sources is one of the most significant challenges facing humanity. Solar and wind power have become cost-competitive with conventional energy sources in many regions, and battery storage technology continues to improve. However, the transition faces obstacles including grid infrastructure limitations, intermittency of renewable sources, and the need for significant investment. Social and political factors also play a role, as communities dependent on fossil fuel industries may resist change. A just transition that addresses these concerns while accelerating the shift to clean energy is essential for meeting climate goals.',
    passageZh: '从化石燃料向可再生能源的转型是人类面临的最重大挑战之一。太阳能和风能在许多地区已与传统能源在成本上具有竞争力，电池储能技术也在不断改进。然而，转型面临障碍，包括电网基础设施限制、可再生能源的间歇性以及大量投资的需求。社会和政治因素也起着作用，因为依赖化石燃料产业的社区可能会抵制变革。在加速向清洁能源转型的同时解决这些关切的公正转型对于实现气候目标至关重要。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What has made solar and wind power competitive?', questionZh: '是什么使太阳能和风能具有竞争力？', options: ['Government subsidies only', 'Cost reductions', 'Nothing', 'Only technology'], optionsZh: ['仅政府补贴', '成本降低', '没有', '仅技术'], correctAnswer: 1, explanation: 'Cost reductions have made them competitive.', explanationZh: '成本降低使它们具有竞争力。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'The transition faces ___.', sentenceZh: '转型面临___', blank: 'obstacles', options: ['obstacles', 'benefits', 'advantages', 'solutions'], correctAnswer: 'obstacles', explanation: 'Obstacles means things that block progress.', explanationZh: 'obstacles意思是阻碍进步的事物。' }],
    matchPairs: [{ id: 'm1', left: 'intermittency', right: 'not continuous' }, { id: 'm2', left: 'just transition', right: 'fair change process' }],
  },
];
