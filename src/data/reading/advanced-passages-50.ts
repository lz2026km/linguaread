import type { ReadingComprehension } from './readingComprehensions';

export const advancedPassages50: ReadingComprehension[] = [
  {
    id: 'ap50-001', title: 'The Impact of Artificial Intelligence on Healthcare', titleZh: '人工智能对医疗保健的影响', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Artificial intelligence is revolutionizing healthcare through its ability to analyze vast amounts of medical data with unprecedented speed and accuracy. Machine learning algorithms can now detect certain cancers from medical images with accuracy rivaling that of experienced radiologists. AI-powered diagnostic tools are being deployed in remote areas where specialist doctors are scarce, democratizing access to quality healthcare. However, the integration of AI in medicine raises important questions about patient privacy, algorithmic bias, and the changing role of healthcare professionals.',
    passageZh: '人工智能正在通过以前所未有的速度和准确性分析大量医疗数据来彻底改变医疗保健。机器学习算法现在可以从医学图像中检测某些癌症，其准确性可与经验丰富的放射科医生相媲美。AI驱动的诊断工具正在部署在专科医生稀缺的偏远地区，使人们能够平等地获得优质医疗保健。然而，AI在医学中的整合引发了关于患者隐私、算法偏见和医疗保健专业人员角色变化的重要问题。',
    wordCount: 145, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What is one benefit of AI in healthcare mentioned?', questionZh: '文中提到的AI在医疗保健中的一个好处是什么？', options: ['Replacing all doctors', 'Detecting cancers from medical images', 'Reducing hospital costs', 'Eliminating diseases'], optionsZh: ['取代所有医生', '从医学图像中检测癌症', '降低医院成本', '消除疾病'], correctAnswer: 1, explanation: 'AI can detect certain cancers from medical images.', explanationZh: 'AI可以从医学图像中检测某些癌症。' },
      { id: 'q2', question: 'What concern is raised about AI in medicine?', questionZh: '关于医学中的AI提出了什么担忧？', options: ['It is too expensive', 'Patient privacy and algorithmic bias', 'It is too slow', 'It requires too much data'], optionsZh: ['它太贵了', '患者隐私和算法偏见', '它太慢了', '它需要太多数据'], correctAnswer: 1, explanation: 'Privacy and algorithmic bias are concerns.', explanationZh: '隐私和算法偏见是担忧。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'AI is ___ healthcare through data analysis.', sentenceZh: 'AI正在通过数据分析___医疗保健', blank: 'revolutionizing', options: ['revolutionizing', 'destroying', 'ignoring', 'maintaining'], correctAnswer: 'revolutionizing', explanation: 'Revolutionizing means completely transforming.', explanationZh: 'revolutionizing意味着彻底改变。' }],
    matchPairs: [{ id: 'm1', left: 'radiologist', right: 'medical image specialist' }, { id: 'm2', left: 'algorithmic bias', right: 'systematic discrimination' }],
  },
  {
    id: 'ap50-002', title: 'The Psychology of Decision-Making', titleZh: '决策心理学', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Human decision-making is far from the rational process that classical economics assumed. Behavioral economists have identified numerous cognitive biases that systematically distort our judgments. The anchoring effect causes us to rely too heavily on the first piece of information we receive. Confirmation bias leads us to seek out information that confirms our existing beliefs while ignoring contradictory evidence. Loss aversion makes us weigh potential losses more heavily than equivalent gains. Understanding these biases is crucial for making better decisions in both personal and professional contexts.',
    passageZh: '人类决策远非古典经济学所假设的理性过程。行为经济学家已经识别出许多系统性地扭曲我们判断的认知偏差。锚定效应使我们过于依赖收到的第一个信息。确认偏差导致我们寻找支持现有信念的信息，同时忽略矛盾的证据。损失厌恶使我们对潜在损失的重视超过同等收益。理解这些偏差对于在个人和职业环境中做出更好的决策至关重要。',
    wordCount: 140, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What is the anchoring effect?', questionZh: '什么是锚定效应？', options: ['Relying on first information too much', 'Ignoring new data', 'Making random choices', 'Following others blindly'], optionsZh: ['过于依赖第一个信息', '忽略新数据', '随机选择', '盲目跟随他人'], correctAnswer: 0, explanation: 'The anchoring effect means relying too heavily on initial information.', explanationZh: '锚定效应意味着过于依赖初始信息。' },
      { id: 'q2', question: 'What does loss aversion cause?', questionZh: '损失厌恶导致什么？', options: ['Ignoring losses', 'Weighing losses more than gains', 'Taking more risks', 'Being more optimistic'], optionsZh: ['忽略损失', '对损失的重视超过收益', '承担更多风险', '更乐观'], correctAnswer: 1, explanation: 'Loss aversion makes us weigh losses more heavily than gains.', explanationZh: '损失厌恶使我们对损失的重视超过收益。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Human decision-making is far from ___.', sentenceZh: '人类决策远非___', blank: 'rational', options: ['rational', 'emotional', 'random', 'perfect'], correctAnswer: 'rational', explanation: 'Rational means based on reason.', explanationZh: 'rational意味着基于理性的。' }],
    matchPairs: [{ id: 'm1', left: 'anchoring effect', right: 'over-relying on first info' }, { id: 'm2', left: 'confirmation bias', right: 'seeking confirming evidence' }],
  },
  {
    id: 'ap50-003', title: 'Quantum Computing: The Next Technological Frontier', titleZh: '量子计算：下一个技术前沿', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Quantum computing represents a paradigm shift in computational capability. Unlike classical computers that process information in binary bits (0 or 1), quantum computers use qubits that can exist in multiple states simultaneously through superposition. This enables them to solve certain complex problems exponentially faster than traditional machines. The technology holds promise for drug discovery, climate modeling, cryptography, and optimization problems. However, significant engineering challenges remain, including maintaining quantum coherence and reducing error rates. Most experts estimate that practical, large-scale quantum computing is still a decade away.',
    passageZh: '量子计算代表了计算能力的范式转变。与以二进制位（0或1）处理信息的经典计算机不同，量子计算机使用可以通过叠加同时存在于多个状态的量子比特。这使得它们在解决某些复杂问题时比传统机器快指数级。该技术在药物发现、气候建模、密码学和优化问题方面前景广阔。然而，重大的工程挑战仍然存在，包括保持量子相干性和降低错误率。大多数专家估计，实用的大规模量子计算仍需十年时间。',
    wordCount: 155, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What makes quantum computers different from classical ones?', questionZh: '量子计算机与经典计算机有什么不同？', options: ['They are smaller', 'They use qubits with superposition', 'They use less energy', 'They are cheaper'], optionsZh: ['它们更小', '它们使用叠加的量子比特', '它们消耗更少能源', '它们更便宜'], correctAnswer: 1, explanation: 'Quantum computers use qubits that can exist in multiple states through superposition.', explanationZh: '量子计算机使用可以通过叠加同时存在于多个状态的量子比特。' },
      { id: 'q2', question: 'When will practical quantum computing be available?',questionZh: '实用的量子计算什么时候可以实现？',options: ['Now', 'Next year', 'In about a decade', 'Never'],optionsZh: ['现在', '明年', '大约十年后', '永远不会'],correctAnswer: 2, explanation: 'Experts estimate it is still a decade away.', explanationZh: '专家估计仍需十年。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Quantum computing represents a ___.', sentenceZh: '量子计算代表了一个___', blank: 'paradigm shift', options: ['paradigm shift', 'minor change', 'small step', 'gradual improvement'], correctAnswer: 'paradigm shift', explanation: 'A paradigm shift is a fundamental change.', explanationZh: '范式转变是根本性的变化。' }],
    matchPairs: [{ id: 'm1', left: 'superposition', right: 'multiple states at once' }, { id: 'm2', left: 'qubit', right: 'quantum bit' }],
  },
  {
    id: 'ap50-004', title: 'The Ethics of Genetic Engineering', titleZh: '基因工程的伦理', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Genetic engineering technologies like CRISPR-Cas9 have opened unprecedented possibilities for modifying living organisms. While these tools offer potential cures for genetic diseases and improvements in agricultural productivity, they also raise profound ethical concerns. The possibility of editing human embryos to eliminate genetic disorders blurs the line between therapy and enhancement. Designer babies could exacerbate social inequalities if only wealthy families can afford genetic improvements. Additionally, unintended consequences of altering complex genetic systems remain poorly understood, and the potential ecological impacts of releasing genetically modified organisms into the environment require careful consideration.',
    passageZh: '像CRISPR-Cas9这样的基因工程技术为修改生物体开辟了前所未有的可能性。虽然这些工具为遗传疾病提供了潜在治愈方法，并提高了农业生产力，但它们也引发了深刻的伦理关切。编辑人类胚胎以消除遗传疾病的可能性模糊了治疗和增强之间的界限。如果只有富裕家庭能够负担得起基因改善，设计婴儿可能会加剧社会不平等。此外，改变复杂遗传系统的意外后果仍知之甚少，将转基因生物释放到环境中的潜在生态影响需要仔细考虑。',
    wordCount: 155, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What ethical concern is mentioned about designer babies?',questionZh: '关于设计婴儿提到了什么伦理问题？',options: ['They are too expensive to make', 'They could worsen social inequality', 'They are impossible', 'They are always harmful'],optionsZh: ['制造成本太高', '可能加剧社会不平等', '不可能实现', '总是有害的'],correctAnswer: 1, explanation: 'Designer babies could exacerbate social inequalities.', explanationZh: '设计婴儿可能加剧社会不平等。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'CRISPR has opened ___.', sentenceZh: 'CRISPR打开了___', blank: 'unprecedented possibilities', options: ['unprecedented possibilities', 'small opportunities', 'limited options', 'minor changes'], correctAnswer: 'unprecedented possibilities', explanation: 'Unprecedented means never done before.', explanationZh: 'unprecedented意味着前所未有的。' }],
    matchPairs: [{ id: 'm1', left: 'CRISPR-Cas9', right: 'gene editing tool' }, { id: 'm2', left: 'therapy', right: 'treating diseases' }],
  },
  {
    id: 'ap50-005', title: 'The Rise of Remote Work and Its Societal Impact', titleZh: '远程工作的兴起及其社会影响', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'The shift to remote work, accelerated by the COVID-19 pandemic, has fundamentally changed the relationship between workers and their workplaces. Studies show that remote workers often report higher job satisfaction and productivity, while companies save on office space costs. However, this transformation also presents challenges: social isolation, difficulty maintaining work-life boundaries, and the digital divide that excludes workers without reliable internet access. Urban planners are now rethinking city design as commuting patterns change, and some economists predict a redistribution of economic activity from city centers to suburban and rural areas.',
    passageZh: '由新冠疫情加速的远程工作转变从根本上改变了员工与其工作场所之间的关系。研究表明，远程工作者通常报告更高的工作满意度和生产力，而公司则节省了办公空间成本。然而，这种转变也带来了挑战：社交孤立、难以维持工作与生活的界限，以及排除没有可靠互联网接入的工人的数字鸿沟。随着通勤模式的变化，城市规划者现在正在重新思考城市设计，一些经济学家预测经济活动将从城市中心向郊区和农村地区重新分配。',
    wordCount: 148, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What benefit do remote workers report?', questionZh: '远程工作者报告了什么好处？', options: ['Lower pay', 'Higher job satisfaction', 'Less flexibility', 'More meetings'], optionsZh: ['更低的工资', '更高的工作满意度', '更少的灵活性', '更多的会议'], correctAnswer: 1, explanation: 'Remote workers report higher job satisfaction.', explanationZh: '远程工作者报告更高的工作满意度。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Remote work has ___ changed workplaces.', sentenceZh: '远程工作___改变了工作场所', blank: 'fundamentally', options: ['fundamentally', 'slightly', 'barely', 'temporarily'], correctAnswer: 'fundamentally', explanation: 'Fundamentally means completely or essentially.', explanationZh: 'fundamentally意味着完全或根本地。' }],
    matchPairs: [{ id: 'm1', left: 'work-life boundaries', right: 'separation of work and personal time' }, { id: 'm2', left: 'digital divide', right: 'gap in technology access' }],
  },
  {
    id: 'ap50-006', title: 'The Neuroscience of Language Learning', titleZh: '语言学习的神经科学', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Neuroscience research has revealed that language learning physically changes the brain. Studies using brain imaging show that bilingual individuals have denser gray matter in regions associated with language processing and executive function. The critical period hypothesis suggests that language acquisition is most effective before puberty, when the brain exhibits greater neuroplasticity. However, adult learners can still achieve high proficiency, particularly with immersive methods. Spaced repetition, where learners review material at increasing intervals, has been shown to enhance long-term retention by strengthening neural pathways associated with memory consolidation.',
    passageZh: '神经科学研究表明，语言学习会从物理上改变大脑。使用脑成像的研究显示，双语者在与语言处理和执行功能相关的区域拥有更密集的灰质。关键期假说表明，语言习得在青春期之前最有效，此时大脑表现出更大的神经可塑性。然而，成年学习者仍然可以获得高水平的熟练程度，特别是通过沉浸式方法。间隔重复——学习者以递增的间隔复习材料——已被证明可以通过加强与记忆巩固相关的神经通路来增强长期记忆。',
    wordCount: 145, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What happens to the brains of bilingual people?', questionZh: '双语者的大脑会发生什么？', options: ['They shrink', 'They have denser gray matter', 'They stop developing', 'They become slower'], optionsZh: ['它们萎缩', '它们有更密集的灰质', '它们停止发育', '它们变得更慢'], correctAnswer: 1, explanation: 'Bilingual individuals have denser gray matter.', explanationZh: '双语者拥有更密集的灰质。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Language learning ___ changes the brain.', sentenceZh: '语言学习___改变了大脑', blank: 'physically', options: ['physically', 'mentally', 'emotionally', 'socially'], correctAnswer: 'physically', explanation: 'Physically means in a bodily way.', explanationZh: 'physically意味着在身体上。' }],
    matchPairs: [{ id: 'm1', left: 'spaced repetition', right: 'reviewing at increasing intervals' }, { id: 'm2', left: 'neuroplasticity', right: 'brain reorganization ability' }],
  },
  {
    id: 'ap50-007', title: 'Sustainable Architecture and Green Building Design', titleZh: '可持续建筑与绿色建筑设计', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Sustainable architecture integrates environmental considerations into every stage of building design and construction. Green buildings minimize energy consumption through passive solar design, high-performance insulation, and efficient HVAC systems. Materials selection prioritizes recycled, locally sourced, and low-carbon-footprint options. Living roofs and walls improve insulation while supporting biodiversity. Water management systems capture rainwater and recycle gray water. Beyond environmental benefits, sustainable buildings often provide healthier indoor environments with better air quality and natural lighting, leading to improved occupant well-being and productivity.',
    passageZh: '可持续建筑将环境考虑纳入建筑设计和施工的每个阶段。绿色建筑通过被动式太阳能设计、高性能隔热和高效暖通空调系统来最小化能源消耗。材料选择优先考虑回收的、本地采购的和低碳足迹的选择。绿色屋顶和墙壁改善隔热同时支持生物多样性。水管理系统收集雨水和回收灰水。除了环境效益外，可持续建筑通常提供更健康的室内环境，具有更好的空气质量自然采光，从而提高居住者的健康和生产力。',
    wordCount: 140, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'How do green buildings reduce energy consumption?',questionZh: '绿色建筑如何减少能源消耗？',options: ['By using more electricity', 'Through passive solar design and insulation', 'By keeping windows open', 'Using old technology'],optionsZh: ['通过使用更多电力', '通过被动式太阳能设计和隔热', '通过打开窗户', '使用旧技术'],correctAnswer: 1, explanation: 'Green buildings use passive solar design and insulation.', explanationZh: '绿色建筑使用被动式太阳能设计和隔热。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Sustainable architecture integrates ___ considerations.', sentenceZh: '可持续建筑整合了___考虑', blank: 'environmental', options: ['environmental', 'financial', 'social', 'political'], correctAnswer: 'environmental', explanation: 'Environmental relates to the natural world.', explanationZh: 'environmental与自然世界有关。' }],
    matchPairs: [{ id: 'm1', left: 'living roofs', right: 'vegetated roof systems' }, { id: 'm2', left: 'HVAC', right: 'heating, ventilation, air conditioning' }],
  },
  {
    id: 'ap50-008', title: 'The Psychology of Creativity', titleZh: '创造力心理学', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Creativity is not a mysterious gift but a cognitive process that can be understood and nurtured. Research identifies two key components: divergent thinking, the ability to generate multiple solutions to a problem, and convergent thinking, the ability to select the best solution. The brain\'s default mode network, active during daydreaming and mind-wandering, plays a crucial role in creative insight. Environmental factors also matter: moderate noise levels enhance creative thinking, while excessive structure can inhibit it. Importantly, creativity thrives on constraints rather than unlimited freedom, as boundaries force the mind to find innovative solutions.',
    passageZh: '创造力不是神秘的礼物，而是可以被理解和培养的认知过程。研究确定了两个关键组成部分：发散思维，即产生多种问题解决方案的能力；以及聚合思维，即选择最佳解决方案的能力。大脑的默认模式网络在白日梦和走神时活跃，在创造性洞察中起着关键作用。环境因素也很重要：适度的噪音水平增强创造性思维，而过度的结构则会抑制它。重要的是，创造力在约束而非无限自由中茁壮成长，因为界限迫使大脑寻找创新解决方案。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What are the two key components of creativity?',questionZh: '创造力的两个关键组成部分是什么？',options: ['Memory and attention', 'Divergent and convergent thinking', 'Logic and emotion', 'Planning and execution'],optionsZh: ['记忆和注意力', '发散思维和聚合思维', '逻辑和情感', '计划和执行'],correctAnswer: 1, explanation: 'Divergent and convergent thinking are key components.', explanationZh: '发散思维和聚合思维是关键组成部分。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Creativity is not a ___ gift.', sentenceZh: '创造力不是___礼物', blank: 'mysterious', options: ['mysterious', 'common', 'scientific', 'mechanical'], correctAnswer: 'mysterious', explanation: 'Mysterious means difficult to understand.', explanationZh: 'mysterious意味着难以理解的。' }],
    matchPairs: [{ id: 'm1', left: 'divergent thinking', right: 'generating multiple solutions' }, { id: 'm2', left: 'default mode network', right: 'active during daydreaming' }],
  },
  {
    id: 'ap50-009', title: 'The Impact of Social Media on Democracy', titleZh: '社交媒体对民主的影响', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Social media has transformed political communication and civic engagement, creating both opportunities and threats to democratic processes. On one hand, platforms enable grassroots organizing, amplify marginalized voices, and increase government transparency. Citizens can now directly interact with elected officials and organize collective action with unprecedented speed. On the other hand, algorithmic echo chambers reinforce existing beliefs, misinformation spreads faster than corrections, and foreign actors can manipulate public opinion through coordinated campaigns. The challenge for democracies is harnessing social media\'s connective power while mitigating its polarizing effects on public discourse.',
    passageZh: '社交媒体改变了政治传播和公民参与，为民主进程创造了机遇和威胁。一方面，平台使基层组织成为可能，放大了边缘化声音，提高了政府透明度。公民现在可以直接与民选官员互动，并以前所未有的速度组织集体行动。另一方面，算法回音室强化了现有信念，错误信息传播速度超过更正，外国行为者可以通过协调运动操纵公众舆论。民主国家的挑战是利用社交媒体的连接力量，同时减轻其对公共话语的两极分化影响。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What is a benefit of social media for democracy?',questionZh: '社交媒体对民主有什么好处？',options: ['It eliminates all politics', 'It enables grassroots organizing', 'It prevents all disagreement', 'It makes voting easier'],optionsZh: ['它消除所有政治', '它使基层组织成为可能', '它防止所有分歧', '它使投票更容易'],correctAnswer: 1, explanation: 'Social media enables grassroots organizing.', explanationZh: '社交媒体使基层组织成为可能。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Social media has ___ political communication.', sentenceZh: '社交媒体___了政治传播', blank: 'transformed', options: ['transformed', 'ignored', 'destroyed', 'prevented'], correctAnswer: 'transformed', explanation: 'Transformed means completely changed.', explanationZh: 'transformed意味着完全改变。' }],
    matchPairs: [{ id: 'm1', left: 'echo chambers', right: 'reinforcing existing beliefs' }, { id: 'm2', left: 'grassroots organizing', right: 'community-level activism' }],
  },
  {
    id: 'ap50-010', title: 'The Future of Food: Lab-Grown Meat', titleZh: '食物的未来：实验室培育肉类', level: 'advanced', category: 'academic', categoryZh: '学术',
    passage: 'Cultured meat, produced by growing animal cells in bioreactors, promises to transform the food industry. Proponents argue it could drastically reduce the environmental impact of meat production, which currently accounts for 14.5% of global greenhouse gas emissions. Lab-grown meat also eliminates the need for animal slaughter and reduces the risk of antibiotic resistance from factory farming. However, challenges remain: production costs must decrease significantly, consumer acceptance needs to grow, and regulatory frameworks must be established. Critics also question whether the nutritional profile of cultured meat matches that of conventional meat.',
    passageZh: '通过在生物反应器中培养动物细胞生产的培养肉有望改变食品行业。支持者认为它可以大幅减少肉类生产的环境影响，目前肉类生产占全球温室气体排放的14.5%。实验室培育的肉类还消除了屠宰动物的需要，并降低了工厂化养殖中抗生素耐药性的风险。然而，挑战仍然存在：生产成本必须大幅降低，消费者接受度需要增长，监管框架必须建立。批评者还质疑培养肉的营养成分是否与传统肉类相当。',
    wordCount: 145, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What percentage of greenhouse gases does meat production account for?',questionZh: '肉类生产占温室气体排放的百分比是多少？',options: ['5%','10%','14.5%','25%'],optionsZh: ['5%','10%','14.5%','25%'],correctAnswer: 2, explanation: 'Meat production accounts for 14.5% of emissions.', explanationZh: '肉类生产占排放的14.5%。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Cultured meat is produced in ___.', sentenceZh: '培养肉在___中生产', blank: 'bioreactors', options: ['bioreactors', 'factories', 'kitchens', 'fields'], correctAnswer: 'bioreactors', explanation: 'Bioreactors are vessels for cell growth.', explanationZh: 'bioreactors是细胞生长的容器。' }],
    matchPairs: [{ id: 'm1', left: 'cultured meat', right: 'lab-grown animal cells' }, { id: 'm2', left: 'antibiotic resistance', right: 'medicine becoming less effective' }],
  },
];
