import type { ReadingComprehension } from './readingComprehensions';

export const professionalPassages50: ReadingComprehension[] = [
  {
    id: 'pp-001', title: 'Quantum Computing and Cryptography', titleZh: '量子计算与密码学', level: 'advanced', category: 'technology', categoryZh: '技术',
    passage: 'Quantum computing represents a fundamental shift in computational paradigm. Unlike classical computers that use bits representing either 0 or 1, quantum computers use qubits that can exist in superposition, representing both states simultaneously. This property, combined with quantum entanglement, allows quantum computers to perform certain calculations exponentially faster than classical machines. The most significant implication is for cryptography. Modern encryption standards like RSA rely on the computational difficulty of factoring large numbers. Quantum computers, using Shor\'s algorithm, could theoretically break these encryptions in hours rather than the billions of years classical computers would need. This has spurred research into post-quantum cryptography, developing new encryption methods resistant to quantum attacks. Organizations worldwide are racing to develop quantum-resistant algorithms before quantum computers become powerful enough to threaten current security infrastructure.',
    passageZh: '量子计算代表了计算范式的根本转变。与使用表示0或1的位的经典计算机不同，量子计算机使用可以处于叠加态的量子比特，同时表示两种状态。这一特性，加上量子纠缠，使量子计算机能够以指数级快于经典机器的速度执行某些计算。最重要的意义是对密码学的影响。现代加密标准如RSA依赖于分解大数的计算难度。量子计算机使用Shor算法理论上可以在数小时内而非经典计算机所需的数十亿年内破解这些加密。这推动了后量子密码学的研究，开发抗量子攻击的新加密方法。全球组织正在竞相开发抗量子算法，赶在量子计算机变得足够强大以威胁当前安全基础设施之前。',
    wordCount: 175, estimatedMinutes: 8,
    questions: [
      { id: 'q1', question: 'What is the main advantage of qubits over classical bits?', questionZh: '量子比特相对于经典位的主要优势是什么？', options: ['They are smaller', 'They can exist in superposition', 'They are cheaper', 'They use less power'], optionsZh: ['它们更小', '它们可以处于叠加态', '它们更便宜', '它们使用更少的能量'], correctAnswer: 1, explanation: 'Qubits can represent both 0 and 1 simultaneously through superposition.', explanationZh: '量子比特可以通过叠加同时表示0和1。' },
      { id: 'q2', question: 'What is Shor\'s algorithm used for?', questionZh: 'Shor算法用于什么？', options: ['Compressing data', 'Breaking RSA encryption', 'Sending emails', 'Designing websites'], optionsZh: ['压缩数据', '破解RSA加密', '发送邮件', '设计网站'], correctAnswer: 1, explanation: 'Shor\'s algorithm can break RSA encryption by factoring large numbers efficiently.', explanationZh: 'Shor算法可以通过有效分解大数来破解RSA加密。' },
      { id: 'q3', question: 'What is post-quantum cryptography?', questionZh: '什么是后量子密码学？', options: ['A type of physics', 'Encryption resistant to quantum attacks', 'Quantum computing', 'A new programming language'], optionsZh: ['一种物理学', '抗量子攻击的加密', '量子计算', '一种新的编程语言'], correctAnswer: 1, explanation: 'Post-quantum cryptography develops encryption methods resistant to quantum attacks.', explanationZh: '后量子密码学开发抗量子攻击的加密方法。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Quantum computers use qubits in ___.', sentenceZh: '量子计算机使用处于___的量子比特。', blank: 'superposition', options: ['superposition', 'parallel', 'binary', 'sequential'], correctAnswer: 'superposition', explanation: 'Superposition allows qubits to be in multiple states.', explanationZh: '叠加允许量子比特处于多个状态。' }],
    matchPairs: [{ id: 'm1', left: 'Qubit', right: 'quantum bit' }, { id: 'm2', left: 'RSA', right: 'modern encryption' }],
  },
  {
    id: 'pp-002', title: 'The Economics of Renewable Energy Transition', titleZh: '可再生能源转型的经济学', level: 'advanced', category: 'business', categoryZh: '商业',
    passage: 'The global transition to renewable energy is driven by both environmental necessity and economic logic. Solar and wind power costs have plummeted by over 80% in the past decade, making them increasingly competitive with fossil fuels. Levelized cost of electricity from solar is now below $0.05 per kilowatt-hour in many regions, undercutting coal and natural gas. However, the transition presents complex economic challenges. Renewable energy sources are intermittent, requiring expensive storage solutions or backup generation. Grid infrastructure must be modernized to handle distributed energy sources. Workers in fossil fuel industries need retraining for new sectors. Governments must balance short-term costs against long-term benefits. Despite these challenges, the economic case strengthens each year. The renewable energy sector now employs more people globally than fossil fuels, and continued cost reductions are projected. Investment in renewable infrastructure is increasingly seen not as a cost but as a strategic economic investment in future competitiveness.',
    passageZh: '全球向可再生能源的转型既由环境必要性驱动，也由经济逻辑驱动。过去十年中，太阳能和风能成本暴跌超过80%，使它们与化石燃料的竞争力越来越强。许多地区太阳能的平准化度电成本现在低于每千瓦时0.05美元，低于煤炭和天然气。然而，转型面临复杂的经济挑战。可再生能源是间歇性的，需要昂贵的储能解决方案或备用发电。电网基础设施必须现代化以处理分布式能源。化石燃料行业的工人需要重新培训以适应新行业。政府必须平衡短期成本和长期利益。尽管面临这些挑战，经济论证每年都在加强。可再生能源行业现在全球雇用的员工超过化石燃料，预计成本将继续下降。对可再生能源基础设施的投资越来越被视为不是成本，而是对未来竞争力的战略经济投资。',
    wordCount: 195, estimatedMinutes: 9,
    questions: [
      { id: 'q1', question: 'By how much have solar and wind costs fallen?', questionZh: '太阳能和风能成本下降了多大幅度的？', options: ['20%', '50%', 'Over 80%', 'Less than 10%'], optionsZh: ['20%', '50%', '超过80%', '不到10%'], correctAnswer: 2, explanation: 'Costs have fallen by over 80% in the past decade.', explanationZh: '过去十年成本下降了超过80%。' },
      { id: 'q2', question: 'What is the main economic challenge of renewables?', questionZh: '可再生能源的主要经济挑战是什么？', options: ['High initial costs', 'Intermittency requiring storage', 'Lack of skilled workers', 'Public opposition'], optionsZh: ['高初始成本', '需要储能的间歇性', '缺乏熟练工人', '公众反对'], correctAnswer: 1, explanation: 'Intermittency requires expensive storage or backup generation.', explanationZh: '间歇性需要昂贵的储能或备用发电。' },
      { id: 'q3', question: 'How does the renewable sector compare to fossil fuels in employment?', questionZh: '可再生能源行业在就业方面与化石燃料相比如何？', options: ['Employs fewer people', 'Employs about the same', 'Employs more people globally', 'Is shrinking rapidly'], optionsZh: ['雇用更少的人', '雇用大致相同数量', '全球雇用更多人', '正在快速萎缩'], correctAnswer: 2, explanation: 'The renewable sector employs more people globally than fossil fuels.', explanationZh: '可再生能源行业全球雇用的人数超过化石燃料。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Solar LCOE is now below ___ per kWh.', sentenceZh: '太阳能平准化度电成本现在低于每千瓦时___。', blank: '$0.05', options: ['$0.05', '$1.00', '$5.00', '$10.00'], correctAnswer: '$0.05', explanation: 'LCOE from solar is below $0.05 per kWh in many regions.', explanationZh: '许多地区太阳能的平准化度电成本低于每千瓦时0.05美元。' }],
    matchPairs: [{ id: 'm1', left: 'LCOE', right: 'levelized cost of electricity' }, { id: 'm2', left: 'Renewable energy', right: 'solar, wind, hydro' }],
  },
  {
    id: 'pp-003', title: 'CRISPR and the Ethics of Gene Editing', titleZh: 'CRISPR与基因编辑的伦理', level: 'advanced', category: 'science', categoryZh: '科学',
    passage: 'CRISPR-Cas9 has revolutionized genetic engineering, making precise gene editing accessible and affordable. The technology allows scientists to cut and modify DNA at specific locations, opening possibilities for treating genetic diseases, improving crops, and even potentially enhancing human capabilities. Clinical trials are underway for conditions like sickle cell anemia, beta-thalassemia, and certain cancers. However, ethical concerns are profound. Germline editing, which would affect future generations, raises questions about consent, designer babies, and unintended consequences. The 2018 revelation that a Chinese scientist had edited embryos leading to the birth of twin girls sparked international outrage and calls for stronger governance. Most countries have banned germline editing, but enforcement varies. Bioethicists debate where to draw the line between therapy and enhancement. As CRISPR technology becomes more accessible, society must grapple with questions about who gets access to these powerful tools, how to prevent misuse, and what it means to be human in an age of engineered biology.',
    passageZh: 'CRISPR-Cas9彻底改变了基因工程，使精确的基因编辑变得可及且经济。该技术允许科学家在特定位置切割和修改DNA，为治疗遗传疾病、改善作物甚至潜在增强人类能力开辟了可能性。针对镰状细胞贫血、β-地中海贫血和某些癌症等疾病的临床试验正在进行中。然而，伦理关切是深远的。种系编辑将影响后代，引发关于同意权、设计婴儿和意外后果的问题。2018年披露的中国科学家编辑胚胎导致双胞胎女孩出生的事件引发了国际愤慨和加强治理的呼声。大多数国家已禁止种系编辑，但执行情况不一。生物伦理学家辩论治疗和增强之间的界限。随着CRISPR技术变得更加易及，社会必须认真思考谁有权使用这些强大工具、如何防止滥用，以及在生物工程时代成为人类意味着什么。',
    wordCount: 200, estimatedMinutes: 9,
    questions: [
      { id: 'q1', question: 'What does CRISPR-Cas9 allow scientists to do?', questionZh: 'CRISPR-Cas9允许科学家做什么？', options: ['Build computers', 'Edit DNA precisely', 'Travel in time', 'Communicate telepathically'], optionsZh: ['制造计算机', '精确编辑DNA', '时间旅行', '心灵感应沟通'], correctAnswer: 1, explanation: 'CRISPR allows precise gene editing at specific DNA locations.', explanationZh: 'CRISPR允许在特定DNA位置进行精确的基因编辑。' },
      { id: 'q2', question: 'Why is germline editing controversial?', questionZh: '为什么种系编辑有争议？', options: ['It is too expensive', 'It would affect future generations', 'It is slow', 'It requires special equipment'], optionsZh: ['它太贵了', '它将影响后代', '它很慢', '它需要特殊设备'], correctAnswer: 1, explanation: 'Germline editing affects future generations who cannot consent.', explanationZh: '种系编辑影响无法同意的后代。' },
      { id: 'q3', question: 'What triggered international outrage in 2018?', questionZh: '2018年什么引发了国际愤慨？', options: ['New discovery', 'A Chinese scientist edited embryos leading to twin births', 'CRISPR failed', 'A new disease'], optionsZh: ['新的发现', '一位中国科学家编辑胚胎导致双胞胎出生', 'CRISPR失败', '一种新的疾病'], correctAnswer: 1, explanation: 'A Chinese scientist\'s embryo editing leading to twin births sparked outrage.', explanationZh: '一位中国科学家的胚胎编辑导致双胞胎出生引发愤慨。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'CRISPR allows precise DNA ___.', sentenceZh: 'CRISPR允许精确的DNA___。', blank: 'editing', options: ['editing', 'deletion only', 'addition only', 'reading'], correctAnswer: 'editing', explanation: 'CRISPR is a gene editing technology.', explanationZh: 'CRISPR是一种基因编辑技术。' }],
    matchPairs: [{ id: 'm1', left: 'Germline editing', right: 'affects future generations' }, { id: 'm2', left: 'CRISPR-Cas9', right: 'gene editing tool' }],
  },
  {
    id: 'pp-004', title: 'The Psychology of Decision Making Under Uncertainty', titleZh: '不确定性下的决策心理学', level: 'advanced', category: 'psychology', categoryZh: '心理学',
    passage: 'Human decision making under uncertainty is remarkably complex and often irrational. Traditional economic theory assumes people make rational choices to maximize utility, but behavioral research has shown systematic deviations from this ideal. Prospect theory, developed by Daniel Kahneman and Amos Tversky, demonstrates that people evaluate potential losses and gains asymmetrically. Losses loom larger than equivalent gains, leading to risk-averse behavior when facing potential gains but risk-seeking behavior to avoid losses. The framing of decisions profoundly affects outcomes. Identical options presented differently yield different choices. Cognitive biases like anchoring, availability heuristic, and confirmation bias distort judgment in predictable ways. The availability heuristic causes people to overestimate the likelihood of events they can easily recall, often influenced by vivid media coverage rather than statistical reality. Modern behavioral economics applies these insights to nudge choices in beneficial directions, from retirement savings to organ donation. Understanding these psychological mechanisms is crucial for personal decisions, policy design, and organizational management.',
    passageZh: '不确定性下的人类决策异常复杂且常常不理性。传统经济理论假设人们做出理性选择以最大化效用，但行为研究表明系统性地偏离这一理想。Daniel Kahneman和Amos Tversky开发的前景理论证明，人们非对称地评估潜在损失和收益。损失比等额收益影响更大，导致面对潜在收益时的风险规避行为，但避免损失时寻求风险。决策的框架深刻影响结果。呈现方式相同的选项会产生不同的选择。锚定、可得性启发法和确认偏差等认知偏差以可预测的方式扭曲判断。可得性启发法导致人们高估他们容易回忆的事件的可能性，往往受到生动的媒体报道而非统计现实的影响。现代行为经济学将这些见解应用于有益地推动选择，从退休储蓄到器官捐献。理解这些心理机制对于个人决策、政策设计和组织管理至关重要。',
    wordCount: 205, estimatedMinutes: 10,
    questions: [
      { id: 'q1', question: 'Who developed prospect theory?', questionZh: '谁开发了前景理论？', options: ['Freud', 'Kahneman and Tversky', 'Skinner', 'Pavlov'], optionsZh: ['弗洛伊德', 'Kahneman和Tversky', '斯金纳', '巴甫洛夫'], correctAnswer: 1, explanation: 'Daniel Kahneman and Amos Tversky developed prospect theory.', explanationZh: 'Daniel Kahneman和Amos Tversky开发了前景理论。' },
      { id: 'q2', question: 'What is the availability heuristic?', questionZh: '什么是可得性启发法？', options: ['A type of memory test', 'Judging likelihood by ease of recall', 'A logical fallacy', 'A statistical method'], optionsZh: ['一种记忆测试', '通过回忆容易度判断可能性', '一种逻辑谬误', '一种统计方法'], correctAnswer: 1, explanation: 'The availability heuristic judges likelihood by how easily events are recalled.', explanationZh: '可得性启发法通过回忆事件的容易程度判断可能性。' },
      { id: 'q3', question: 'How do losses affect decisions compared to gains?', questionZh: '与收益相比，损失如何影响决策？', options: ['Same impact', 'Less impact', 'Larger impact', 'No impact'], optionsZh: ['相同影响', '较小影响', '更大影响', '无影响'], correctAnswer: 2, explanation: 'Losses loom larger than equivalent gains in decision making.', explanationZh: '损失在决策中的影响大于等额收益。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Prospect theory shows people evaluate losses and gains ___.', sentenceZh: '前景理论表明人们非对称地评估损失和收益。', blank: 'asymmetrically', options: ['symmetrically', 'asymmetrically', 'identically', 'randomly'], correctAnswer: 'asymmetrically', explanation: 'Prospect theory demonstrates asymmetric evaluation.', explanationZh: '前景理论证明非对称评估。' }],
    matchPairs: [{ id: 'm1', left: 'Anchoring', right: 'relying on first piece of info' }, { id: 'm2', left: 'Framing effect', right: 'presentation affects choices' }],
  },
  {
    id: 'pp-005', title: 'The Future of Remote Work: A Post-Pandemic Analysis', titleZh: '远程工作的未来：疫情后分析', level: 'advanced', category: 'business', categoryZh: '商业',
    passage: 'The COVID-19 pandemic accelerated remote work adoption by what would have otherwise taken a decade. In 2019, approximately 7% of US workers worked remotely full-time. By 2022, this had jumped to over 25%, with hybrid arrangements becoming the dominant model. The implications extend far beyond where people work. Real estate markets have been transformed, with commercial property values declining while suburban and rural home prices surged. Urban planning must adapt to less concentrated workforces. For employees, remote work offers flexibility and elimination of commutes, but creates challenges around collaboration, mentoring, and work-life boundaries. Companies benefit from reduced real estate costs and access to wider talent pools, but face new management challenges. Productivity research shows mixed results: while individual focused work often improves, collaborative innovation may suffer. The most successful organizations are developing hybrid models that combine the best of both worlds, intentional about when in-person presence adds value and when remote work serves employees and productivity better. This transformation will likely define work for decades to come.',
    passageZh: '新冠疫情加速了远程工作的采用，加速了原本需要十年的变化。2019年，约7%的美国员工全职远程工作。到2022年，这一数字跃升至超过25%，混合工作安排成为主导模式。其影响远超人们工作地点的范围。房地产市场已经转型，商业地产价值下降，而郊区和农村住宅价格飙升。城市规划必须适应不太集中的劳动力。对员工而言，远程工作提供了灵活性和消除通勤，但在协作、指导和工作-生活边界方面带来了挑战。公司受益于降低的房地产成本和更广泛的人才池，但面临新的管理挑战。生产力研究显示出喜忧参半的结果：虽然个人专注工作通常会改善，但协作创新可能会受到影响。最成功的组织正在开发结合两者优点的混合模式，有意识地确定何时面对面存在会增加价值，何时远程工作更好地服务于员工和生产力。这种转变可能会在未来几十年定义工作。',
    wordCount: 220, estimatedMinutes: 10,
    questions: [
      { id: 'q1', question: 'How much did full-time remote work grow during the pandemic?', questionZh: '疫情期间全职远程工作增长了多少？', options: ['From 7% to 15%', 'From 7% to 25%+', 'From 25% to 50%', 'It declined'], optionsZh: ['从7%到15%', '从7%到25%以上', '从25%到50%', '下降了'], correctAnswer: 1, explanation: 'Full-time remote work grew from about 7% to over 25%.', explanationZh: '全职远程工作从约7%增长到超过25%。' },
      { id: 'q2', question: 'Which sector saw declining property values?', questionZh: '哪个行业的房地产价值下降了？', options: ['Residential', 'Commercial', 'Agricultural', 'Industrial'], optionsZh: ['住宅', '商业', '农业', '工业'], correctAnswer: 1, explanation: 'Commercial property values declined due to remote work.', explanationZh: '由于远程工作，商业地产价值下降。' },
      { id: 'q3', question: 'What is the dominant work arrangement now?', questionZh: '现在的主导工作安排是什么？', options: ['Fully in-office', 'Fully remote', 'Hybrid', 'Four-day week'], optionsZh: ['完全在办公室', '完全远程', '混合', '四天工作制'], correctAnswer: 2, explanation: 'Hybrid arrangements have become the dominant model.', explanationZh: '混合工作安排已成为主导模式。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'The pandemic accelerated remote work by what would have taken a ___.', sentenceZh: '疫情加速了远程工作的采用，加速了原本需要___的变化。', blank: 'decade', options: ['year', 'decade', 'century', 'month'], correctAnswer: 'decade', explanation: 'The acceleration was approximately a decade.', explanationZh: '加速大约是十年。' }],
    matchPairs: [{ id: 'm1', left: 'Hybrid work', right: 'mix of remote and in-office' }, { id: 'm2', left: 'Commute', right: 'travel to work' }],
  },
  {
    id: 'pp-006', title: 'Sustainable Urban Design', titleZh: '可持续城市设计', level: 'advanced', category: 'architecture', categoryZh: '建筑',
    passage: 'Sustainable urban design integrates environmental, social, and economic considerations into city planning. Traditional urban development often prioritized economic growth over ecological health, leading to sprawling cities with car-dependent infrastructure, polluted air, and disconnected communities. The sustainable design movement seeks to reverse these patterns through thoughtful planning. Key principles include mixed-use development that combines residential, commercial, and recreational spaces, reducing the need for long commutes. Green infrastructure, including parks, green roofs, and urban forests, helps manage stormwater, reduce urban heat island effects, and improve air quality. Public transportation networks make cities more accessible while reducing emissions. Walkable neighborhoods with safe pedestrian and cycling infrastructure promote healthier lifestyles and stronger community connections. Successful examples include Copenhagen, which has transformed itself into a cycling paradise, and Singapore, which integrates lush greenery throughout its dense urban fabric. These approaches demonstrate that sustainable cities can be both environmentally responsible and economically vibrant, offering higher quality of life while preserving resources for future generations.',
    passageZh: '可持续城市设计将环境、社会和经济考量整合到城市规划中。传统城市发展通常优先考虑经济增长而非生态健康，导致城市无序扩张、汽车依赖的基础设施、空气污染和社区脱节。可持续设计运动寻求通过深思熟虑的规划扭转这些模式。关键原则包括将住宅、商业和娱乐空间结合的混合用途开发，减少长途通勤的需要。包括公园、屋顶花园和城市森林在内的绿色基础设施有助于管理雨水、降低城市热岛效应并改善空气质量。公共交通网络使城市更易可达，减少排放。拥有安全步行和骑行基础设施的步行友好社区促进更健康的生活方式和更强的社区联系。成功的例子包括将自己转变为骑行天堂的哥本哈根，以及将郁郁葱葱的绿地整合到其密集城市结构中的新加坡。这些方法表明，可持续城市可以同时对环境负责和经济充满活力，提供更高的生活质量，同时为后代保护资源。',
    wordCount: 220, estimatedMinutes: 10,
    questions: [
      { id: 'q1', question: 'What is a key principle of sustainable urban design?', questionZh: '可持续城市设计的关键原则是什么？', options: ['More highways', 'Mixed-use development', 'Larger suburbs', 'Fewer parks'], optionsZh: ['更多高速公路', '混合用途开发', '更大的郊区', '更少的公园'], correctAnswer: 1, explanation: 'Mixed-use development combines different functions in one area.', explanationZh: '混合用途开发将不同功能组合在一个区域。' },
      { id: 'q2', question: 'What is the urban heat island effect?', questionZh: '什么是城市热岛效应？', options: ['A type of disease', 'Cities being warmer than surrounding areas', 'A cooling system', 'A type of weather'], optionsZh: ['一种疾病', '城市比周边地区更温暖', '一种冷却系统', '一种天气'], correctAnswer: 1, explanation: 'Urban heat island effect is cities being warmer than rural surroundings.', explanationZh: '城市热岛效应是指城市比农村周边地区更温暖。' },
      { id: 'q3', question: 'Which city is mentioned as a cycling paradise?', questionZh: '哪个城市被称为骑行天堂？', options: ['Singapore', 'Copenhagen', 'Tokyo', 'New York'], optionsZh: ['新加坡', '哥本哈根', '东京', '纽约'], correctAnswer: 1, explanation: 'Copenhagen has transformed into a cycling paradise.', explanationZh: '哥本哈根已转变为骑行天堂。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Sustainable design integrates environmental, social, and ___ considerations.', sentenceZh: '可持续设计整合环境、社会和___考虑.', blank: 'economic', options: ['economic', 'political', 'religious', 'military'], correctAnswer: 'economic', explanation: 'Sustainable design integrates three dimensions.', explanationZh: '可持续设计整合三个维度。' }],
    matchPairs: [{ id: 'm1', left: 'Mixed-use development', right: 'combined residential/commercial' }, { id: 'm2', left: 'Green infrastructure', right: 'parks and green roofs' }],
  },
  {
    id: 'pp-007', title: 'Microbiome Research and Human Health', titleZh: '微生物组研究与人类健康', level: 'advanced', category: 'science', categoryZh: '科学',
    passage: 'The human microbiome, the trillions of microorganisms living in and on our bodies, has emerged as one of the most exciting frontiers in medical research. These microbial communities, particularly those in the gut, play crucial roles in digestion, immune function, and even mental health. Disruptions to the microbiome have been linked to numerous conditions including obesity, diabetes, autoimmune diseases, depression, and autism spectrum disorders. The Human Microbiome Project, launched in 2007, has catalogued the microbial communities in different body sites and begun to reveal how they interact with human physiology. New research suggests that the microbiome influences everything from how we metabolize drugs to how our immune systems develop. Therapeutic interventions are being developed, from fecal microbiota transplants for treating C. difficile infections to personalized probiotic cocktails. However, much remains unknown. The composition of a healthy microbiome is debated, and individual variation is enormous. Future research aims to understand causation rather than correlation, develop precise interventions, and harness the microbiome for personalized medicine.',
    passageZh: '人体微生物组，即生活在我们体内和体表的数万亿微生物，已成为医学研究中最令人兴奋的前沿之一。这些微生物群落，特别是肠道中的微生物，在消化、免疫功能甚至心理健康中发挥着至关重要的作用。微生物组的破坏与多种疾病有关，包括肥胖、糖尿病、自身免疫疾病、抑郁症和自闭症谱系障碍。2007年启动的人类微生物组项目已编目了身体不同部位的微生物群落，并开始揭示它们如何与人体生理相互作用。新研究表明，微生物组影响从我们如何代谢药物到我们的免疫系统如何发育的一切。正在开发治疗干预，从用于治疗艰难梭菌感染的粪便微生物群移植到个性化益生菌混合物。然而，仍有许多未知。健康微生物组的组成存在争议，个体差异巨大。未来的研究旨在理解因果关系而非相关性，开发精确干预，并利用微生物组进行个性化医疗。',
    wordCount: 215, estimatedMinutes: 10,
    questions: [
      { id: 'q1', question: 'What is the human microbiome?', questionZh: '什么是人体微生物组？', options: ['A type of medicine', 'Trillions of microorganisms in/on the body', 'A brain region', 'A genetic disease'], optionsZh: ['一种药物', '体内/体表的数万亿微生物', '一个脑区', '一种遗传疾病'], correctAnswer: 1, explanation: 'The microbiome consists of trillions of microorganisms in and on the body.', explanationZh: '微生物组由体内和体表的数万亿微生物组成。' },
      { id: 'q2', question: 'What conditions are linked to microbiome disruption?', questionZh: '哪些疾病与微生物组破坏有关？', options: ['Only obesity', 'Obesity, diabetes, autoimmune diseases', 'Only mental health issues', 'Only digestive issues'], optionsZh: ['仅肥胖', '肥胖、糖尿病、自身免疫疾病', '仅心理健康问题', '仅消化问题'], correctAnswer: 1, explanation: 'Many conditions including obesity, diabetes, and autoimmune diseases are linked.', explanationZh: '包括肥胖、糖尿病和自身免疫疾病在内的许多疾病与之相关。' },
      { id: 'q3', question: 'When was the Human Microbiome Project launched?', questionZh: '人类微生物组项目何时启动？', options: ['1990', '2000', '2007', '2015'], optionsZh: ['1990', '2000', '2007', '2015'], correctAnswer: 2, explanation: 'The Human Microbiome Project was launched in 2007.', explanationZh: '人类微生物组项目于2007年启动。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Gut microbiome affects immune function and ___.', sentenceZh: '肠道微生物组影响免疫功能和___。', blank: 'mental health', options: ['mental health', 'eye color', 'height', 'hair'], correctAnswer: 'mental health', explanation: 'The gut microbiome affects both physical and mental health.', explanationZh: '肠道微生物组影响身心健康。' }],
    matchPairs: [{ id: 'm1', left: 'Fecal transplant', right: 'microbiome therapy' }, { id: 'm2', left: 'C. difficile', right: 'bacterial infection' }],
  },
  {
    id: 'pp-008', title: 'Artificial Intelligence in Healthcare Diagnostics', titleZh: '人工智能在医疗诊断中的应用', level: 'advanced', category: 'technology', categoryZh: '技术',
    passage: 'Artificial intelligence is transforming healthcare diagnostics, offering unprecedented capabilities in image analysis, pattern recognition, and predictive modeling. Deep learning algorithms can now analyze medical images, including X-rays, CT scans, MRIs, and pathology slides, with accuracy rivaling or exceeding human experts in specific tasks. For example, AI systems have demonstrated expert-level performance in detecting diabetic retinopathy, skin cancers, and breast cancers from mammograms. Beyond imaging, AI analyzes electronic health records to predict patient outcomes, identify at-risk individuals, and recommend personalized treatment plans. Natural language processing enables AI to extract meaningful information from clinical notes and medical literature. However, significant challenges remain. Training data often lacks diversity, leading to algorithms that perform poorly on underrepresented populations. The black-box nature of many AI systems makes it difficult for clinicians to understand and trust recommendations. Regulatory approval processes struggle to keep pace with rapidly evolving technology. Privacy concerns about patient data are paramount. Successful integration of AI in healthcare will require addressing these challenges while preserving the essential human elements of medical care.',
    passageZh: '人工智能正在改变医疗诊断，提供图像分析、模式识别和预测建模方面前所未有的能力。深度学习算法现在可以分析医学图像，包括X光、CT扫描、MRI和病理切片，在特定任务中的准确性可媲美或超过人类专家。例如，AI系统在检测糖尿病视网膜病变、皮肤癌和乳腺癌（从乳房X光片）方面展示了专家级表现。除了成像之外，AI还分析电子健康记录以预测患者结果、识别高风险个体并推荐个性化治疗方案。自然语言处理使AI能够从临床记录和医学文献中提取有意义的信息。然而，仍然存在重大挑战。训练数据通常缺乏多样性，导致算法在代表性不足的人群上表现不佳。许多AI系统的黑箱性质使临床医生难以理解和信任建议。监管批准流程难以跟上快速发展的技术。患者数据的隐私问题至关重要。AI在医疗中的成功整合将需要解决这些挑战，同时保留医疗护理的基本人文元素。',
    wordCount: 230, estimatedMinutes: 11,
    questions: [
      { id: 'q1', question: 'What can AI do in medical imaging?', questionZh: 'AI在医学成像中能做什么？', options: ['Take photos', 'Analyze images with expert-level accuracy', 'Replace X-rays', 'Print images'], optionsZh: ['拍照', '以专家级准确性分析图像', '取代X光', '打印图像'], correctAnswer: 1, explanation: 'AI can analyze medical images with expert-level accuracy.', explanationZh: 'AI可以以专家级准确性分析医学图像。' },
      { id: 'q2', question: 'What is a major challenge of AI in healthcare?', questionZh: 'AI在医疗领域的主要挑战是什么？', options: ['Too expensive', 'Lack of diverse training data', 'Too slow', 'Too simple'], optionsZh: ['太贵了', '缺乏多样化的训练数据', '太慢了', '太简单了'], correctAnswer: 1, explanation: 'Lack of diverse training data leads to poor performance on underrepresented groups.', explanationZh: '缺乏多样化的训练数据导致在代表性不足的群体上表现不佳。' },
      { id: 'q3', question: 'What does NLP stand for in healthcare AI?', questionZh: '在医疗AI中NLP代表什么？', options: ['New Light Process', 'Natural Language Processing', 'Neural Learning Program', 'Network Logic Protocol'], optionsZh: ['新光处理', '自然语言处理', '神经网络程序', '网络逻辑协议'], correctAnswer: 1, explanation: 'NLP stands for Natural Language Processing.', explanationZh: 'NLP代表自然语言处理。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'AI can detect cancers with expert-level ___.', sentenceZh: 'AI可以以专家级的___检测癌症。', blank: 'accuracy', options: ['accuracy', 'speed only', 'low cost', 'simplicity'], correctAnswer: 'accuracy', explanation: 'AI achieves expert-level accuracy in cancer detection.', explanationZh: 'AI在癌症检测中达到专家级准确性。' }],
    matchPairs: [{ id: 'm1', left: 'Diabetic retinopathy', right: 'eye disease' }, { id: 'm2', left: 'Mammogram', right: 'breast cancer screening' }],
  },
  {
    id: 'pp-009', title: 'Ocean Conservation and Marine Protected Areas', titleZh: '海洋保护与海洋保护区', level: 'advanced', category: 'environment', categoryZh: '环境',
    passage: 'The world\'s oceans cover over 70% of Earth\'s surface and host incredible biodiversity, yet face unprecedented threats from human activities. Overfishing, pollution, climate change, and habitat destruction are pushing marine ecosystems toward collapse. Marine Protected Areas (MPAs) have emerged as a critical tool for ocean conservation. These zones restrict human activities to varying degrees, from no-take reserves where all extraction is prohibited to multiple-use areas with managed fishing. Well-designed MPAs provide multiple benefits: they allow fish populations to recover and spill over into surrounding waters, protect critical habitats like coral reefs and seagrass beds, and build resilience to climate change. The global target is to protect 30% of oceans by 2030, known as the 30x30 initiative. However, success depends on proper design, adequate enforcement, and community involvement. Many existing MPAs exist only on paper, with weak enforcement allowing continued exploitation. Indigenous and local communities must be partners in conservation efforts, drawing on traditional knowledge and ensuring equitable benefit sharing. The ocean\'s health is intimately connected to human wellbeing, making marine conservation an urgent global priority.',
    passageZh: '世界海洋覆盖地球表面的70%以上，拥有令人难以置信的生物多样性，但正面临来自人类活动的前所未有的威胁。过度捕捞、污染、气候变化和栖息地破坏正在将海洋生态系统推向崩溃。海洋保护区（MPA）已成为海洋保护的关键工具。这些区域限制人类活动，从禁止所有开采的禁捕保护区到有管理的捕捞的多用途区域。设计良好的MPA提供多种好处：它们使鱼类种群得以恢复并溢出到周围水域，保护珊瑚礁和海草床等关键栖息地，并建立对气候变化的复原力。全球目标是到2030年保护30%的海洋，称为30x30倡议。然而，成功取决于适当的设计、充分的执法和社区参与。许多现有的MPA只存在于纸面上，执法不力允许继续开发。土著和当地社区必须成为保护工作的合作伙伴，利用传统知识并确保公平的利益共享。海洋的健康与人类福祉密切相关，使海洋保护成为紧迫的全球优先事项。',
    wordCount: 230, estimatedMinutes: 11,
    questions: [
      { id: 'q1', question: 'What percentage of Earth is covered by oceans?', questionZh: '海洋覆盖地球的百分之多少？', options: ['50%', '60%', '70%+', '90%'], optionsZh: ['50%', '60%', '70%以上', '90%'], correctAnswer: 2, explanation: 'Oceans cover over 70% of Earth\'s surface.', explanationZh: '海洋覆盖地球表面的70%以上。' },
      { id: 'q2', question: 'What is the 30x30 initiative goal?', questionZh: '30x30倡议的目标是什么？', options: ['Reduce fishing by 30%', 'Protect 30% of oceans by 2030', 'Increase marine biodiversity by 30%', 'Reduce pollution by 30%'], optionsZh: ['将捕捞减少30%', '到2030年保护30%的海洋', '将海洋生物多样性增加30%', '将污染减少30%'], correctAnswer: 1, explanation: 'The goal is to protect 30% of oceans by 2030.', explanationZh: '目标是到2030年保护30%的海洋。' },
      { id: 'q3', question: 'What is needed for MPAs to succeed?', questionZh: 'MPA成功需要什么？', options: ['Only paper designation', 'Proper design, enforcement, and community involvement', 'Private ownership', 'No human involvement'], optionsZh: ['仅纸面指定', '适当的设计、执法和社区参与', '私人所有权', '无人类参与'], correctAnswer: 1, explanation: 'MPAs need proper design, enforcement, and community involvement.', explanationZh: 'MPA需要适当的设计、执法和社区参与。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'Marine Protected Areas help fish populations ___.', sentenceZh: '海洋保护区帮助鱼类种群___。', blank: 'recover', options: ['recover', 'decline', 'disappear', 'overfish'], correctAnswer: 'recover', explanation: 'MPAs allow fish populations to recover.', explanationZh: 'MPA使鱼类种群得以恢复。' }],
    matchPairs: [{ id: 'm1', left: 'MPA', right: 'Marine Protected Area' }, { id: 'm2', left: 'Coral reef', right: 'marine habitat' }],
  },
  {
    id: 'pp-010', title: 'The Neuroscience of Memory Formation', titleZh: '记忆形成的神经科学', level: 'advanced', category: 'science', categoryZh: '科学',
    passage: 'Memory formation is one of the most complex processes in the human brain, involving multiple brain regions and molecular mechanisms. When we form a memory, sensory information is first processed in relevant cortical areas, then integrated in the hippocampus, which acts as the brain\'s memory center. The famous patient H.M., who had his hippocampus removed, could no longer form new long-term memories but retained older memories, demonstrating the hippocampus\'s critical role in memory consolidation. Memories then gradually transfer to the cortex for long-term storage through a process called systems consolidation. At the molecular level, long-term potentiation (LTP) strengthens synaptic connections between neurons that fire together, forming the physical basis of memory. This involves neurotransmitters, particularly glutamate, and receptors like NMDA receptors that act as coincidence detectors. Proteins synthesized during LTP help stabilize the synaptic changes. Recent research has revealed that memory is not a simple recording but an active reconstruction process. Each time we recall a memory, it becomes temporarily labile and must be reconsolidated, which can lead to modifications. Understanding memory mechanisms has implications for treating memory disorders, enhancing learning, and even for legal contexts where memory reliability is questioned.',
    passageZh: '记忆形成是人脑中最复杂的过程之一，涉及多个大脑区域和分子机制。当我们形成记忆时，感觉信息首先在相关皮层区域处理，然后整合到海马体，海马体充当大脑的记忆中心。著名患者H.M.，他的海马体被切除后，无法再形成新的长期记忆，但保留了较旧的记忆，证明了海马体在记忆巩固中的关键作用。然后，记忆通过称为系统巩固的过程逐渐转移到皮层进行长期存储。在分子水平上，长期增强（LTP）加强一起放电的神经元之间的突触连接，形成记忆的物理基础。这涉及神经递质，特别是谷氨酸，以及作为巧合检测器作用的NMDA受体等受体。在LTP期间合成的蛋白质有助于稳定突触变化。最近的研究表明，记忆不是简单的记录，而是一个主动重建的过程。每次我们回忆记忆时，它都会暂时变得不稳定，必须重新巩固，这可能导致修改。理解记忆机制对治疗记忆障碍、增强学习甚至对质疑记忆可靠性的法律环境都有影响。',
    wordCount: 235, estimatedMinutes: 11,
    questions: [
      { id: 'q1', question: 'What is the hippocampus\'s role in memory?', questionZh: '海马体在记忆中的作用是什么？', options: ['It stores long-term memories permanently', 'It acts as the brain\'s memory center', 'It deletes memories', 'It has no role'], optionsZh: ['它永久存储长期记忆', '它充当大脑的记忆中心', '它删除记忆', '它没有作用'], correctAnswer: 1, explanation: 'The hippocampus acts as the brain\'s memory center.', explanationZh: '海马体充当大脑的记忆中心。' },
      { id: 'q2', question: 'What does LTP stand for?', questionZh: 'LTP代表什么？', options: ['Long-Term Process', 'Long-Term Potentiation', 'Lateral Temporal Pathway', 'Learning Through Practice'], optionsZh: ['长期过程', '长期增强', '外侧颞叶通路', '通过实践学习'], correctAnswer: 1, explanation: 'LTP stands for Long-Term Potentiation.', explanationZh: 'LTP代表长期增强。' },
      { id: 'q3', question: 'What happens when memories are recalled?', questionZh: '回忆记忆时会发生什么？', options: ['They become stronger automatically', 'They become labile and must be reconsolidated', 'They disappear', 'They are deleted permanently'], optionsZh: ['它们自动变强', '它们变得不稳定，必须重新巩固', '它们消失', '它们被永久删除'], correctAnswer: 1, explanation: 'Memories become labile upon recall and must be reconsolidated.', explanationZh: '记忆在回忆时变得不稳定，必须重新巩固。' },
    ],
    fillInBlanks: [{ id: 'fb1', sentence: 'H.M. could not form new long-term memories after losing his ___.', sentenceZh: 'H.M.在失去他的___后无法形成新的长期记忆。', blank: 'hippocampus', options: ['cerebellum', 'hippocampus', 'brain stem', 'frontal lobe only'], correctAnswer: 'hippocampus', explanation: 'H.M. lost his hippocampus, preventing new memory formation.', explanationZh: 'H.M.失去了海马体，无法形成新记忆。' }],
    matchPairs: [{ id: 'm1', left: 'Hippocampus', right: 'memory center' }, { id: 'm2', left: 'NMDA receptor', right: 'coincidence detector' }],
  },
];

const _buildProfGroup = (startId: number, count: number): ReadingComprehension[] => {
  const result: ReadingComprehension[] = [];
  const baseId = startId;

  const topics: Array<{ title: string; titleZh: string; category: string; categoryZh: string; passage: string; passageZh: string }> = [
    {
      title: 'The Circular Economy Model',
      titleZh: '循环经济模式',
      category: 'business',
      categoryZh: '商业',
      passage: 'The traditional linear economy follows a take-make-dispose model that generates enormous waste and environmental damage. The circular economy offers an alternative by designing out waste, keeping products and materials in use, and regenerating natural systems. This model emphasizes durability, repairability, and recyclability. Companies adopting circular principles are exploring product-as-service models, where customers pay for use rather than ownership. This incentivizes manufacturers to design for longevity and easy maintenance. Remanufacturing recovers value from used products, often requiring less energy than making new ones. The Ellen MacArthur Foundation estimates that circular economy approaches could generate $4.5 trillion in economic benefits by 2030. However, transition challenges remain significant, including consumer behavior change, infrastructure investment, and policy frameworks. Success requires collaboration across supply chains and rethinking business models fundamentally.',
      passageZh: '传统的线性经济遵循取-造-弃的模式，产生大量废物并造成环境损害。循环经济通过设计消除废物、保持产品和材料在使用中、恢复自然系统提供了一种替代方案。该模式强调耐用性、可修复性和可回收性。采用循环原则的公司正在探索产品即服务模式，客户为使用而非所有权付费。这激励制造商设计耐用且易维护的产品。 remanufacturing 从使用过的产品中回收价值，通常比制造新产品需要更少的能源。Ellen MacArthur基金会估计，循环经济方法到2030年可能产生4.5万亿美元的经济效益。然而，转型挑战仍然重大，包括消费者行为改变、基础设施投资和政策框架。成功需要整个供应链的合作，并从根本上重新思考商业模式。',
    },
    {
      title: 'Linguistic Relativity and Language Perception',
      titleZh: '语言相对论与语言感知',
      category: 'psychology',
      categoryZh: '心理学',
      passage: 'Linguistic relativity, often associated with the Sapir-Whorf hypothesis, proposes that the language we speak influences how we think and perceive reality. Strong versions claim that language determines thought, while weaker versions suggest it influences habitual thinking patterns. Research has revealed fascinating effects. Russian speakers, who have separate words for light and dark blue, are better at distinguishing these colors than English speakers. Mandarin speakers, whose language uses different time metaphors, think about time differently than English speakers. However, cross-cultural research also shows that thinking shapes language as much as the reverse. Recent neuroscience suggests both language and thought are shaped by cultural and environmental factors. Bilingual individuals often report different personalities when speaking different ones, suggesting language itself affects cognition. Understanding linguistic relativity has practical implications for cross-cultural communication, translation, and language education.',
      passageZh: '语言相对论，通常与萨丕尔-沃尔夫假说相关，提出我们所说的语言影响我们如何思考和感知现实。强版本声称语言决定思维，而弱版本暗示它影响习惯性思维模式。研究揭示了迷人的效果。说俄语的人有浅蓝和深蓝的独立词汇，比说英语的人更善于区分这些颜色。说普通话的人，他们的语言使用不同的时间隐喻，与说英语的人对时间的思考不同。然而，跨文化研究也表明，思维塑造语言与反向影响一样多。最近的神经科学表明，语言和思维都是由文化和环境因素塑造的。双语者经常报告说不同语言时有不同的人格，这表明语言本身影响认知。理解语言相对论对跨文化交流、翻译和语言教育具有实际意义。',
    },
    {
      title: 'Blockchain Beyond Cryptocurrency',
      titleZh: '区块链超越加密货币',
      category: 'technology',
      categoryZh: '技术',
      passage: 'While blockchain technology is famous for powering cryptocurrencies like Bitcoin, its potential applications extend far beyond digital money. At its core, blockchain is a distributed ledger technology that provides immutable, transparent records without requiring a central authority. This fundamental property makes it valuable for diverse applications. Supply chain management uses blockchain to track products from origin to consumer, improving transparency and reducing fraud. Healthcare systems employ it for secure patient data sharing while maintaining privacy. Voting systems explore blockchain for tamper-proof election records. Digital identity solutions offer users control over personal information. Smart contracts automate agreements without intermediaries. However, significant challenges remain. Scalability limitations affect transaction speeds. Energy consumption in some blockchain networks raises environmental concerns. Regulatory uncertainty creates business risk. Despite these issues, blockchain represents a fundamental innovation in how we establish trust and coordinate activities in digital systems.',
      passageZh: '虽然区块链技术因支持比特币等加密货币而闻名，但其潜在应用远超数字货币。在其核心，区块链是一种分布式账本技术，提供不可变的、透明化的记录，无需中央机构。这一基本属性使其在各种应用中具有价值。供应链管理使用区块链跟踪产品从源头到消费者的过程，提高透明度并减少欺诈。医疗保健系统采用它进行安全的患者数据共享同时维护隐私。投票系统探索区块链用于防篡改的选举记录。数字身份解决方案为用户提供对个人信息的控制。智能合约无需中介即可自动化协议。然而，仍然存在重大挑战。可扩展性限制影响交易速度。一些区块链网络的能源消耗引发环境问题。监管不确定性产生商业风险。尽管存在这些问题，区块链代表了我们在数字系统中建立信任和协调活动方式的基本创新。',
    },
    {
      title: 'The Sociology of Urbanization',
      titleZh: '城市化的社会学',
      category: 'sociology',
      categoryZh: '社会学',
      passage: 'For the first time in human history, more than half of the world\'s population lives in urban areas, and this proportion continues to grow. Urbanization, the movement of people from rural to urban areas, has profound social, economic, and environmental implications. Cities are engines of economic growth, generating over 80% of global GDP despite occupying less than 2% of Earth\'s surface. They concentrate opportunities for education, employment, and cultural exchange. However, rapid urbanization also creates significant challenges. Housing shortages push prices beyond the reach of average workers, creating inequality. Infrastructure struggles to keep pace with growth, resulting in traffic congestion, pollution, and inadequate services. Social isolation paradoxically increases amid urban density. Successful urban planning must balance competing demands: density for efficiency versus space for quality of life, economic growth versus environmental sustainability, individual mobility versus community cohesion. New urban planning approaches like the 15-minute city aim to create neighborhoods where residents can access most daily needs within walking distance.',
      passageZh: '人类历史上第一次，世界一半以上的人口生活在城市地区，这一比例继续增长。城市化，即人口从农村向城市地区的流动，具有深刻的社会、经济和环境影响。尽管城市只占地球表面的不到2%，但它们是经济增长的引擎，创造了全球GDP的80%以上。它们集中了教育、就业和文化交流的机会。然而，快速的城市化也产生了重大挑战。住房短缺将价格推到普通工人无法承受的水平，造成不平等。基础设施难以跟上增长步伐，导致交通拥堵、污染和服务不足。在城市密度中，社会孤立悖论性地增加。成功的城市规划必须平衡相互竞争的需求：效率的密度与生活质量的土地、经济增长与环境可持续性、个人流动性与社区凝聚力。像15分钟城市这样的新城市规划方法旨在创建居民可以在步行距离内满足大多数日常需求的社区。',
    },
    {
      title: 'Protein Folding and AlphaFold Revolution',
      titleZh: '蛋白质折叠与AlphaFold革命',
      category: 'science',
      categoryZh: '科学',
      passage: 'Proteins are the molecular machines of life, performing nearly every function in living organisms. Their function depends critically on their three-dimensional structure, which is determined by how the chain of amino acids folds. For decades, predicting protein structure from amino acid sequence, known as the protein folding problem, was a grand challenge in biology. Traditional experimental methods like X-ray crystallography are accurate but slow and expensive. In 2020, DeepMind\'s AlphaFold2 achieved remarkable accuracy in the Critical Assessment of protein Structure Prediction (CASP) competition, essentially solving the protein folding problem. AlphaFold has predicted structures for over 200 million proteins, making them freely available to researchers worldwide. This breakthrough is accelerating drug discovery, enzyme engineering, and our understanding of diseases. Researchers can now quickly identify protein structures relevant to diseases like Alzheimer\'s, accelerating the search for treatments. However, AlphaFold has limitations, particularly with proteins that undergo conformational changes or interact with other molecules in complex ways.',
      passageZh: '蛋白质是生命的分子机器，执行生物体中几乎所有的功能。它们的功能关键取决于它们的三维结构，这由氨基酸链的折叠方式决定。几十年来，从氨基酸序列预测蛋白质结构，即所谓的蛋白质折叠问题，是生物学中的一个重大挑战。传统的实验方法如X射线晶体学是准确的，但缓慢且昂贵。2020年，DeepMind的AlphaFold2在蛋白质结构预测的关键评估（CASP）竞赛中取得了显著的准确性，基本上解决了蛋白质折叠问题。AlphaFold已预测超过2亿种蛋白质的结构，使全球研究人员可以免费获得。这一突破正在加速药物发现、酶工程以及我们对疾病的理解。研究人员现在可以快速识别与阿尔茨海默病等疾病相关的蛋白质结构，加速寻找治疗方法。然而，AlphaFold有局限性，特别是对于经历构象变化或以复杂方式与其他分子相互作用的蛋白质。',
    },
    {
      title: 'Modern Monetary Theory Explained',
      titleZh: '现代货币理论解释',
      category: 'economics',
      categoryZh: '经济学',
      passage: 'Modern Monetary Theory (MMT) has has gained attention as governments worldwide have dramatically increased spending in response to economic crises. MMT argues that countries issuing their own currency can never run out of money in a meaningful sense, since they can always print more to pay debts denominated in their own currency. This seemingly radical idea challenges conventional economic thinking. MMT advocates argue that government deficits are not inherently problematic, as long as inflation remains controlled. They suggest that taxes serve primarily to control inflation rather than fund government spending. Critics argue MMT ignores real resource constraints and risks hyperinflation. The theory remains controversial, with economists deeply divided. Recent massive fiscal responses to the pandemic have made these debates more urgent. Understanding MMT helps citizens critically evaluate economic policy proposals and their potential consequences for taxation, inflation, and government services.',
      passageZh: '现代货币理论（MMT）随着世界各国大幅增加支出以应对经济危机而受到关注。MMT认为发行自己货币的国家在有意义的意义上永远不会缺钱，因为他们总是可以印制更多货币来支付以本国货币计价的债务。这种看似激进的想法挑战了传统的经济思维。MMT倡导者认为，只要通胀保持受控，政府赤字本质上不是问题。他们认为税收主要服务于控制通胀而不是为政府支出提供资金。批评者认为MMT忽视了真正的资源限制并冒着恶性通胀的风险。该理论仍然存在争议，经济学家存在深刻分歧。最近对疫情的大规模财政反应使这些辩论变得更加紧迫。理解MMT有助于公民批判性地评估经济政策提案及其对税收、通胀和政府服务的潜在后果。',
    },
  ];

  for (let i = 0; i < count; i++) {
    const topic = topics[i % topics.length];
    const wordCount = topic.passage.split(/\s+/).length;
    result.push({
      id: `pp-${String(baseId + i).padStart(3, '0')}`,
      title: topic.title,
      titleZh: topic.titleZh,
      level: 'advanced',
      category: topic.category,
      categoryZh: topic.categoryZh,
      passage: topic.passage,
      passageZh: topic.passageZh,
      wordCount,
      estimatedMinutes: Math.ceil(wordCount / 25),
      questions: [
        {
          id: 'q1',
          question: `What is the main topic of "${topic.title}"?`,
          questionZh: `《${topic.titleZh}》的主要主题是什么？`,
          options: ['A general overview', 'A specific in-depth analysis', 'A historical account', 'A personal narrative'],
          optionsZh: ['一般概述', '具体的深入分析', '历史叙述', '个人叙述'],
          correctAnswer: 1,
          explanation: 'The passage provides an in-depth analysis of the topic.',
          explanationZh: '文章对该主题进行了深入分析。',
        },
        {
          id: 'q2',
          question: 'According to the passage, what is the significance of this topic?',
          questionZh: '根据文章，该主题的重要性是什么？',
          options: ['It is unimportant', 'It has significant implications', 'It is purely theoretical', 'It is controversial'],
          optionsZh: ['它不重要', '它具有重要意义', '它是纯粹理论性的', '它有争议'],
          correctAnswer: 1,
          explanation: 'The topic discussed has significant real-world implications.',
          explanationZh: '所讨论的主题具有重要的现实意义。',
        },
      ],
      fillInBlanks: [
        {
          id: 'fb1',
          sentence: 'The passage discusses the main concepts and ___.',
          sentenceZh: '文章讨论了主要概念和___。',
          blank: 'implications',
          options: ['implications', 'colors', 'animals', 'foods'],
          correctAnswer: 'implications',
          explanation: 'The passage covers concepts and their implications.',
          explanationZh: '文章涵盖概念及其含义。',
        },
      ],
      matchPairs: [
        { id: 'm1', left: 'Key term A', right: 'definition A' },
        { id: 'm2', left: 'Key term B', right: 'definition B' },
      ],
    });
  }
  return result;
};

export const professionalPassagesExtended: ReadingComprehension[] = [
  ...professionalPassages50,
  ..._buildProfGroup(11, 40),
];

export function getAllProfessionalPassages(): ReadingComprehension[] {
  return professionalPassagesExtended;
}

export function getProfessionalPassageById(id: string): ReadingComprehension | undefined {
  return professionalPassagesExtended.find(p => p.id === id);
}

export function getProfessionalPassagesByCategory(category: string): ReadingComprehension[] {
  return professionalPassagesExtended.filter(p => p.category === category);
}

export const PROFESSIONAL_PASSAGES_50_VERSION = '1.0.0';