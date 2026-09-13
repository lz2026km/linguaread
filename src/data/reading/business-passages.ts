import type { ReadingComprehension } from './readingComprehensions';

export const businessPassages: ReadingComprehension[] = [
  {
    id: 'bp001', title: 'The Rise of Remote Work', titleZh: '远程工作的兴起', level: 'advanced', category: 'business', categoryZh: '商业',
    passage: 'The COVID-19 pandemic accelerated a trend that was already underway: the shift to remote work. Companies that had previously resisted flexible work arrangements were forced to adopt them virtually overnight. Research from Stanford University found that remote workers were 13% more productive than their office counterparts. However, the transition also brought challenges, including feelings of isolation, difficulty maintaining work-life boundaries, and the need for new collaboration tools. Many organizations are now adopting hybrid models that combine the benefits of both remote and in-office work.',
    passageZh: '新冠疫情加速了一个已经在进行的趋势：向远程工作的转变。此前抵制灵活工作安排的公司被迫几乎在一夜之间采用了它们。斯坦福大学的研究发现，远程工作者比办公室同事的生产力高出13%。然而，这一转变也带来了挑战，包括孤立感、难以维持工作与生活的界限，以及对新协作工具的需求。许多组织现在正在采用混合模式，结合远程和办公室工作的优势。',
    wordCount: 180, estimatedMinutes: 8,
    questions: [
      { id: 'q1', question: 'What accelerated the remote work trend?', questionZh: '什么加速了远程工作趋势？', options: ['Technology advancement', 'The COVID-19 pandemic', 'Employee demand', 'Government regulation'], optionsZh: ['技术进步', '新冠疫情', '员工需求', '政府监管'], correctAnswer: 1, explanation: 'The pandemic accelerated the remote work trend.', explanationZh: '疫情加速了远程工作趋势。' },
      { id: 'q2', question: 'How much more productive were remote workers?', questionZh: '远程工作者的生产力高多少？', options: ['5%', '10%', '13%', '20%'], optionsZh: ['5%', '10%', '13%', '20%'], correctAnswer: 2, explanation: 'Remote workers were 13% more productive.', explanationZh: '远程工作者的生产力高13%。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'The pandemic ___ a trend toward remote work.', sentenceZh: '疫情___了远程工作的趋势', blank: 'accelerated', options: ['accelerated', 'prevented', 'ignored', 'slowed'], correctAnswer: 'accelerated', explanation: 'Accelerated means made faster.', explanationZh: 'accelerated意思是加速。' }],
    matchPairs: [{ id: 'm1', left: 'remote work', right: 'working from home' }, { id: 'm2', left: 'productivity', right: 'output efficiency' }],
  },
  {
    id: 'bp002', title: 'Digital Transformation in Banking', titleZh: '银行业的数字化转型', level: 'advanced', category: 'business', categoryZh: '商业',
    passage: 'The banking industry is undergoing a profound digital transformation. Traditional banks are investing heavily in mobile apps, online platforms, and AI-powered customer service. Fintech startups are disrupting the sector by offering faster, more convenient services. Blockchain technology promises to revolutionize payment systems and reduce transaction costs. However, this transformation also raises concerns about data privacy, cybersecurity, and the digital divide. Banks must balance innovation with regulatory compliance and customer trust.',
    passageZh: '银行业正在经历深刻的数字化转型。传统银行正在大力投资移动应用、在线平台和人工智能驱动的客户服务。金融科技初创公司正在通过提供更快、更便捷的服务颠覆这个行业。区块链技术有望革命性地改变支付系统并降低交易成本。然而，这种转型也引发了对数据隐私、网络安全和数字鸿沟的担忧。银行必须在创新与监管合规和客户信任之间取得平衡。',
    wordCount: 160, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What are fintech startups doing?', questionZh: '金融科技初创公司正在做什么？', options: ['Slowing down', 'Disrupting the sector', 'Following tradition', 'Ignoring technology'], optionsZh: ['放慢速度', '颠覆行业', '遵循传统', '忽视技术'], correctAnswer: 1, explanation: 'Fintech startups are disrupting the sector.', explanationZh: '金融科技初创公司正在颠覆行业。' },
      { id: 'q2', question: 'What concerns does digital transformation raise?', questionZh: '数字化转型引发了什么担忧？', options: ['Only cost', 'Data privacy and cybersecurity', 'Only speed', 'Only design'], optionsZh: ['仅成本', '数据隐私和网络安全', '仅速度', '仅设计'], correctAnswer: 1, explanation: 'Concerns include data privacy and cybersecurity.', explanationZh: '担忧包括数据隐私和网络安全。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Traditional banks are ___ in mobile apps.', sentenceZh: '传统银行正在___移动应用', blank: 'investing', options: ['investing', 'ignoring', 'removing', 'selling'], correctAnswer: 'investing', explanation: 'Investing means putting money into.', explanationZh: 'investing意思是投资。' }],
    matchPairs: [{ id: 'm1', left: 'fintech', right: 'financial technology' }, { id: 'm2', left: 'blockchain', right: 'distributed ledger' }],
  },
  {
    id: 'bp003', title: 'Sustainable Business Practices', titleZh: '可持续商业实践', level: 'intermediate', category: 'business', categoryZh: '商业',
    passage: 'Sustainability is no longer just a buzzword in business; it has become a strategic imperative. Companies are discovering that sustainable practices can reduce costs, attract customers, and improve brand reputation. From reducing carbon emissions to implementing circular economy principles, businesses are finding innovative ways to operate more sustainably. However, the transition requires significant investment and may involve short-term trade-offs. The key is to integrate sustainability into core business strategy rather than treating it as a separate initiative.',
    passageZh: '可持续发展在商业中不再只是一个流行词；它已成为一种战略需要。公司正在发现可持续实践可以降低成本、吸引客户并提高品牌声誉。从减少碳排放到实施循环经济原则，企业正在找到创新的方式来更可持续地运营。然而，这一转变需要大量投资，可能涉及短期权衡。关键是将可持续发展纳入核心业务战略，而不是将其视为一个单独的倡议。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'Why is sustainability important for businesses?', questionZh: '为什么可持续发展对企业很重要？', options: ['It is trendy', 'Reduces costs and attracts customers', 'Government forces it', 'It is easy'], optionsZh: ['它很时髦', '降低成本并吸引客户', '政府强制', '它很容易'], correctAnswer: 1, explanation: 'Sustainability reduces costs and attracts customers.', explanationZh: '可持续发展降低成本并吸引客户。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Sustainability has become a strategic ___.', sentenceZh: '可持续发展已成为一种战略___', blank: 'imperative', options: ['imperative', 'option', 'burden', 'hobby'], correctAnswer: 'imperative', explanation: 'Imperative means essential requirement.', explanationZh: 'imperative意思是必要的要求。' }],
    matchPairs: [{ id: 'm1', left: 'sustainability', right: 'long-term viability' }, { id: 'm2', left: 'circular economy', right: 'reuse and recycle' }],
  },
  {
    id: 'bp004', title: 'The Gig Economy', titleZh: '零工经济', level: 'intermediate', category: 'business', categoryZh: '商业',
    passage: 'The gig economy has transformed how millions of people work. Platforms like Uber, Deliveroo, and Upwork connect freelancers with clients, offering flexibility and autonomy. Workers can choose when and where to work, often earning income from multiple sources simultaneously. However, the gig economy also raises important questions about worker protections, benefits, and job security. Many gig workers lack health insurance, retirement plans, and paid leave. As this sector grows, policymakers face the challenge of creating regulations that protect workers without stifling innovation.',
    passageZh: '零工经济改变了数百万人的工作方式。Uber、Deliveroo和Upwork等平台将自由职业者与客户联系起来，提供灵活性和自主权。工人可以选择何时何地工作，通常同时从多个来源获得收入。然而，零工经济也引发了关于工人保护、福利和工作保障的重要问题。许多零工工人缺乏健康保险、退休计划和带薪休假。随着这个行业的增长，政策制定者面临着在保护工人和不扼杀创新之间制定法规的挑战。',
    wordCount: 170, estimatedMinutes: 8,
    questions: [
      { id: 'q1', question: 'What do gig economy platforms provide?', questionZh: '零工经济平台提供什么？', options: ['Only money', 'Flexibility and autonomy', 'Only transportation', 'Only food'], optionsZh: ['仅金钱', '灵活性和自主权', '仅交通', '仅食物'], correctAnswer: 1, explanation: 'Platforms provide flexibility and autonomy.', explanationZh: '平台提供灵活性和自主权。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'The gig economy has ___ how people work.', sentenceZh: '零工经济___了人们的工作方式', blank: 'transformed', options: ['transformed', 'maintained', 'destroyed', 'ignored'], correctAnswer: 'transformed', explanation: 'Transformed means completely changed.', explanationZh: 'transformed意思是完全改变。' }],
    matchPairs: [{ id: 'm1', left: 'gig economy', right: 'freelance work' }, { id: 'm2', left: 'worker protections', right: 'benefits and security' }],
  },
  {
    id: 'bp005', title: 'Supply Chain Management', titleZh: '供应链管理', level: 'advanced', category: 'business', categoryZh: '商业',
    passage: 'Global supply chains have become increasingly complex, spanning multiple countries and involving numerous intermediaries. The COVID-19 pandemic exposed vulnerabilities in these networks, leading to shortages and delays worldwide. Companies are now rethinking their supply chain strategies, with many shifting toward nearshoring and diversifying their supplier base. Technology plays a crucial role, with AI and blockchain being used to improve visibility, predict disruptions, and enhance efficiency. Building resilient supply chains has become a top priority for businesses worldwide.',
    passageZh: '全球供应链变得越来越复杂，跨越多个国家并涉及众多中间商。新冠疫情暴露了这些网络的脆弱性，导致全球范围的短缺和延误。公司现在正在重新思考他们的供应链战略，许多人转向近岸外包并多元化其供应商基础。技术发挥着关键作用，人工智能和区块链被用于提高可见性、预测中断和增强效率。建立有韧性的供应链已成为全球企业的首要任务。',
    wordCount: 160, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What did the pandemic expose in supply chains?', questionZh: '疫情暴露了供应链中的什么？', options: ['Strengths', 'Vulnerabilities', 'Profitability', 'Simplicity'], optionsZh: ['优势', '脆弱性', '盈利能力', '简单性'], correctAnswer: 1, explanation: 'The pandemic exposed vulnerabilities.', explanationZh: '疫情暴露了脆弱性。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Companies are ___ their supplier base.', sentenceZh: '公司正在___其供应商基础', blank: 'diversifying', options: ['diversifying', 'reducing', 'eliminating', 'ignoring'], correctAnswer: 'diversifying', explanation: 'Diversifying means making more varied.', explanationZh: 'diversifying意思是使更多样化。' }],
    matchPairs: [{ id: 'm1', left: 'nearshoring', right: 'moving closer to home' }, { id: 'm2', left: 'supply chain', right: 'production to delivery network' }],
  },
  {
    id: 'bp006', title: 'Artificial Intelligence in Marketing', titleZh: '人工智能在营销中的应用', level: 'intermediate', category: 'business', categoryZh: '商业',
    passage: 'Artificial intelligence is revolutionizing marketing by enabling unprecedented levels of personalization. AI algorithms analyze consumer behavior to predict preferences and deliver targeted content. Chatbots provide 24/7 customer support, while predictive analytics help companies anticipate market trends. However, the use of AI in marketing raises ethical questions about data privacy and the potential for manipulation. Companies must balance the benefits of AI-driven marketing with responsible data practices to maintain consumer trust.',
    passageZh: '人工智能正在通过实现前所未有的个性化水平来革新营销。人工智能算法分析消费者行为以预测偏好并提供针对性内容。聊天机器人提供24/7客户支持，而预测分析帮助公司预测市场趋势。然而，人工智能在营销中的使用引发了关于数据隐私和潜在操纵的伦理问题。公司必须在人工智能驱动营销的好处与负责任的数据实践之间取得平衡，以维持消费者信任。',
    wordCount: 140, estimatedMinutes: 6,
    questions: [
      { id: 'q1', question: 'How does AI personalize marketing?', questionZh: 'AI如何个性化营销？', options: ['By ignoring customers', 'By analyzing consumer behavior', 'By increasing prices', 'By reducing quality'], optionsZh: ['通过忽视客户', '通过分析消费者行为', '通过提高价格', '通过降低质量'], correctAnswer: 1, explanation: 'AI analyzes consumer behavior for personalization.', explanationZh: 'AI分析消费者行为以实现个性化。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'AI is ___ marketing.', sentenceZh: 'AI正在___营销', blank: 'revolutionizing', options: ['revolutionizing', 'destroying', 'ignoring', 'slowing'], correctAnswer: 'revolutionizing', explanation: 'Revolutionizing means completely transforming.', explanationZh: 'revolutionizing意思是彻底变革。' }],
    matchPairs: [{ id: 'm1', left: 'personalization', right: 'tailored content' }, { id: 'm2', left: 'predictive analytics', right: 'forecasting trends' }],
  },
  {
    id: 'bp007', title: 'Corporate Social Responsibility', titleZh: '企业社会责任', level: 'intermediate', category: 'business', categoryZh: '商业',
    passage: 'Corporate social responsibility (CSR) has evolved from a nice-to-have to a business necessity. Consumers increasingly favor brands that demonstrate social and environmental responsibility. CSR initiatives can improve brand reputation, attract talent, and even boost financial performance. Successful CSR programs are integrated into core business operations rather than being treated as separate charitable activities. However, companies must avoid "greenwashing" - making misleading claims about their environmental impact - as this can damage trust and reputation.',
    passageZh: '企业社会责任已从可有可无发展为商业必需。消费者越来越青睐展示社会和环境责任的品牌。CSR倡议可以提高品牌声誉、吸引人才，甚至提高财务绩效。成功的CSR计划被整合到核心业务运营中，而不是被视为单独的慈善活动。然而，公司必须避免"漂绿"——对其环境影响做出误导性声明——因为这会损害信任和声誉。',
    wordCount: 145, estimatedMinutes: 6,
    questions: [
      { id: 'q1', question: 'Why is CSR important for businesses?', questionZh: '为什么CSR对企业很重要？', options: ['It is required by law', 'Consumers favor responsible brands', 'It is cheap', 'It is easy'], optionsZh: ['法律要求', '消费者青睐负责任的品牌', '它很便宜', '它很容易'], correctAnswer: 1, explanation: 'Consumers increasingly favor responsible brands.', explanationZh: '消费者越来越青睐负责任的品牌。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'CSR has evolved from a nice-to-have to a business ___.', sentenceZh: 'CSR已从可有可无发展为商业___', blank: 'necessity', options: ['necessity', 'option', 'burden', 'hobby'], correctAnswer: 'necessity', explanation: 'Necessity means something essential.', explanationZh: 'necessity意思是必要的东西。' }],
    matchPairs: [{ id: 'm1', left: 'CSR', right: 'corporate social responsibility' }, { id: 'm2', left: 'greenwashing', right: 'false environmental claims' }],
  },
  {
    id: 'bp008', title: 'The Future of E-Commerce', titleZh: '电子商务的未来', level: 'intermediate', category: 'business', categoryZh: '商业',
    passage: 'E-commerce continues to grow at a remarkable pace, with global online sales projected to reach $8 trillion by 2026. Mobile commerce is driving much of this growth, as consumers increasingly shop on their smartphones. Social commerce, where purchases are made directly through social media platforms, is emerging as a significant channel. Artificial intelligence is enhancing the shopping experience through personalized recommendations and virtual try-on features. However, challenges such as last-mile delivery, returns management, and maintaining customer loyalty remain significant hurdles for e-commerce businesses.',
    passageZh: '电子商务继续以惊人的速度增长，全球在线销售额预计到2026年将达到8万亿美元。移动商务正在推动大部分增长，因为消费者越来越多地在智能手机上购物。社交商务——直接通过社交媒体平台进行购买——正在成为一个重要的渠道。人工智能正在通过个性化推荐和虚拟试穿功能增强购物体验。然而，最后一英里配送、退货管理和维持客户忠诚度等挑战仍然是电子商务企业的重要障碍。',
    wordCount: 155, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What is driving e-commerce growth?', questionZh: '什么在推动电子商务增长？', options: ['Only desktop shopping', 'Mobile commerce', 'Only in-store shopping', 'Only phone calls'], optionsZh: ['仅桌面购物', '移动商务', '仅店内购物', '仅电话'], correctAnswer: 1, explanation: 'Mobile commerce is driving growth.', explanationZh: '移动商务正在推动增长。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Global online sales are projected to reach $___ trillion.', sentenceZh: '全球在线销售额预计将达到___万亿美元', blank: '8', options: ['4', '6', '8', '10'], correctAnswer: '8', explanation: 'The projection is $8 trillion.', explanationZh: '预测是8万亿美元。' }],
    matchPairs: [{ id: 'm1', left: 'e-commerce', right: 'online selling' }, { id: 'm2', left: 'social commerce', right: 'buying through social media' }],
  },
  {
    id: 'bp009', title: 'Employee Wellbeing Programs', titleZh: '员工健康计划', level: 'intermediate', category: 'business', categoryZh: '商业',
    passage: 'Employee wellbeing has become a critical focus for organizations seeking to attract and retain talent. Comprehensive wellbeing programs typically address physical health, mental health, financial wellness, and social connection. Research shows that companies with strong wellbeing programs experience lower turnover, higher productivity, and reduced healthcare costs. However, simply offering programs is not enough; they must be accessible, culturally sensitive, and supported by leadership. The most effective programs create a workplace culture that prioritizes holistic employee health.',
    passageZh: '员工健康已成为寻求吸引和留住人才的组织的关键重点。全面的健康计划通常涵盖身体健康、心理健康、财务健康和社交联系。研究表明，拥有强大健康计划的公司经历较低的人员流动率、较高的生产力和较低的医疗成本。然而，仅仅提供计划是不够的；它们必须是可获得的、文化敏感的，并得到领导层的支持。最有效的计划创造了一种优先考虑整体员工健康的工作场所文化。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What do comprehensive wellbeing programs address?', questionZh: '全面的健康计划涵盖什么？', options: ['Only physical health', 'Physical, mental, financial, social', 'Only mental health', 'Only financial'], optionsZh: ['仅身体健康', '身体、心理、财务、社交', '仅心理健康', '仅财务'], correctAnswer: 1, explanation: 'They address physical, mental, financial, and social health.', explanationZh: '它们涵盖身体、心理、财务和社交健康。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Employee wellbeing has become a critical ___.', sentenceZh: '员工健康已成为一个关键___', blank: 'focus', options: ['focus', 'problem', 'burden', 'hobby'], correctAnswer: 'focus', explanation: 'Focus means a center of attention.', explanationZh: 'focus意思是关注的中心。' }],
    matchPairs: [{ id: 'm1', left: 'wellbeing', right: 'overall health' }, { id: 'm2', left: 'turnover', right: 'employee departure rate' }],
  },
  {
    id: 'bp010', title: 'The Sharing Economy', titleZh: '共享经济', level: 'intermediate', category: 'business', categoryZh: '商业',
    passage: 'The sharing economy has fundamentally changed how people access goods and services. Platforms like Airbnb, Uber, and WeWork enable individuals to share resources, reducing the need for ownership. This model offers numerous benefits: lower costs for consumers, additional income for providers, and more efficient use of underutilized assets. However, the sharing economy also raises regulatory challenges, as existing laws often do not account for these new business models. Issues of worker classification, taxation, and consumer protection continue to be debated.',
    passageZh: '共享经济从根本上改变了人们获取商品和服务的方式。Airbnb、Uber和WeWork等平台使个人能够共享资源，减少对所有权的需求。这种模式提供了许多好处：消费者成本更低、提供者获得额外收入，以及更有效地利用未充分利用的资产。然而，共享经济也提出了监管挑战，因为现有法律通常没有考虑到这些新的商业模式。工人分类、税收和消费者保护等问题仍在辩论中。',
    wordCount: 150, estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What does the sharing economy enable?', questionZh: '共享经济使什么成为可能？', options: ['More ownership', 'Sharing resources', 'Higher costs', 'Less efficiency'], optionsZh: ['更多所有权', '共享资源', '更高成本', '更低效率'], correctAnswer: 1, explanation: 'The sharing economy enables resource sharing.', explanationZh: '共享经济使资源共享成为可能。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'The sharing economy has ___ changed how people access services.', sentenceZh: '共享经济___改变了人们获取服务的方式', blank: 'fundamentally', options: ['fundamentally', 'slightly', 'barely', 'never'], correctAnswer: 'fundamentally', explanation: 'Fundamentally means at a basic level.', explanationZh: 'fundamentally意思是从根本上。' }],
    matchPairs: [{ id: 'm1', left: 'sharing economy', right: 'peer-to-peer resource sharing' }, { id: 'm2', left: 'underutilized assets', right: 'resources not fully used' }],
  },
];
