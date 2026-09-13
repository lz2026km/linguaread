import type { ListeningLesson } from './listeningLessons';

export const newsBroadcastsV7: ListeningLesson[] = [
  {
    id: 'nb7-001',
    title: 'Global Climate Summit Reaches Historic Agreement',
    titleZh: '全球气候峰会达成历史性协议',
    level: 'intermediate',
    duration: 540,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `Good evening, I'm your anchor for tonight's broadcast. The major headline tonight concerns the Global Climate Summit, which concluded today after two weeks of intensive negotiations among representatives of nearly two hundred nations.

The summit produced what diplomats are calling a historic agreement to accelerate the phase-out of fossil fuels. While the previous agreement called for reaching net-zero emissions by mid-century, the new accord sets more ambitious targets. Developed nations have committed to achieving net-zero emissions by 2040, a full decade earlier than previously pledged. Developing nations have committed to reaching the same goal by 2050, with substantial financial support from wealthier countries.

The cornerstone of the agreement is the establishment of a Loss and Damage Fund, which will provide financial assistance to nations most vulnerable to climate change. Wealthy nations have pledged a combined two hundred billion dollars over the next decade, although critics argue this falls short of the estimated four hundred billion needed annually.

Our correspondent at the summit reports that negotiations went down to the wire. The final text was revised multiple times in the closing hours as delegates sought language acceptable to all parties. The breakthrough came when a major oil-producing nation agreed to phase out fossil fuel subsidies, a position it had long resisted.

The agreement also addresses adaptation to climate impacts. Coastal nations, particularly small island states, have long called for increased adaptation funding. The new accord allocates one hundred billion dollars to help these nations protect infrastructure, manage water resources, and prepare for extreme weather events.

Reactions have been mixed. Environmental groups have welcomed the agreement but argue it does not go far enough. Industry representatives have expressed concerns about the pace of transition and the potential economic impact. Some developing nations have expressed disappointment with the level of financial support.

One notable development outside the formal agreement was the announcement by several major corporations of new commitments. Three of the world's largest automakers pledged to phase out gasoline vehicles by 2035. Several technology companies announced new investments in renewable energy.

Markets reacted positively to the agreement. Energy stocks that have positioned themselves for renewable energy saw gains, while traditional fossil fuel companies saw declines. Analysts suggest that the agreement provides clarity for long-term planning.

The summit's host closed the conference by emphasizing that the agreement represents a turning point but warned that implementation will be the real test. The next major climate meeting is scheduled for next year, where progress on these commitments will be reviewed. Reporting from the summit, this is [reporter name], back to you in the studio.`,
    transcriptZh: `晚上好，我是今晚新闻广播的主持人。今晚的主要头条是全球气候峰会，在近两百个国家代表进行了两周密集谈判后，今天结束。

峰会产生了外交官所说的加速淘汰化石燃料的历史性协议。虽然以前的协议要求在本世纪中叶实现净零排放，但新协议设定了更有抱负的目标。发达国家已承诺在2040年前实现净零排放，比之前承诺的整整提前了十年。发展中国家已承诺到2050年达到相同目标，并得到富裕国家的大量财政支持。

协议的基石是建立损失和损害基金，将向最容易受气候变化影响的国家提供财政援助。富裕国家已承诺在下一个十年中共同提供两千亿美元，尽管批评者认为这低于每年估计所需的四千亿美元。

我们记者在峰会现场报道，谈判一直到最后关头。由于代表们寻求对各方都可接受的语言，最终文本在最后几个小时内被多次修订。当一个主要的石油生产国同意逐步取消化石燃料补贴时取得了突破，这是它长期抵制的立场。

该协议还涉及适应气候影响。沿海国家，特别是小岛屿国家，长期呼吁增加适应资金。新协议分配了一千亿美元帮助这些国家保护基础设施、管理水资源并为极端天气事件做好准备。

反应褒贬不一。环保团体欢迎该协议，但认为其力度不够。行业代表对转型速度及潜在经济影响表示关切。一些发展中国家对财政支持水平表示失望。

正式协议之外的一个值得注意的发展是几大公司宣布了新承诺。全球最大的三家汽车制造商承诺到2035年逐步淘汰汽油车。几家科技公司宣布了对可再生能源的新投资。

市场对该协议反应积极。已为可再生能源定位的能源股上涨，而传统化石燃料公司下跌。分析人士认为，该协议为长期规划提供了明确性。

峰会主办国在闭幕时强调，该协议代表了一个转折点，但警告实施才是真正的考验。下一次重大气候会议定于明年举行，届时将审查这些承诺的进展。从峰会现场报道，我是[记者姓名]，回到演播室。`,
    segments: [
      { id: 's1', text: 'The summit produced a historic agreement on fossil fuel phase-out.', textZh: '峰会产生了一项关于淘汰化石燃料的历史性协议。', startTime: 0, endTime: 80, words: ['The', 'summit', 'produced', 'a', 'historic', 'agreement', 'on', 'fossil', 'fuel', 'phase-out'] },
      { id: 's2', text: 'Developed nations pledged net-zero by 2040.', textZh: '发达国家承诺到2040年实现净零。', startTime: 80, endTime: 170, words: ['Developed', 'nations', 'pledged', 'net-zero', 'by', '2040'] },
      { id: 's3', text: 'A Loss and Damage Fund was established.', textZh: '建立了一个损失和损害基金。', startTime: 170, endTime: 280, words: ['A', 'Loss', 'and', 'Damage', 'Fund', 'was', 'established'] },
      { id: 's4', text: 'Energy stocks rose while fossil fuel companies declined.', textZh: '能源股上涨而化石燃料公司下跌。', startTime: 280, endTime: 400, words: ['Energy', 'stocks', 'rose', 'while', 'fossil', 'fuel', 'companies', 'declined'] },
    ],
    questions: [
      { id: 'q1', question: 'By what year have developed nations pledged net-zero emissions?', questionZh: '发达国家承诺在哪一年实现净零排放？', options: ['2030', '2040', '2050', '2060'], optionsZh: ['2030', '2040', '2050', '2060'], correctAnswer: 1, explanation: 'Developed nations committed to net-zero by 2040, a decade earlier than before.', explanationZh: '发达国家承诺到2040年实现净零，比之前提前了十年。' },
      { id: 'q2', question: 'How much did wealthy nations pledge to the Loss and Damage Fund?', questionZh: '富裕国家向损失和损害基金承诺了多少？', options: ['100 billion', '200 billion', '400 billion', '1 trillion'], optionsZh: ['1000亿', '2000亿', '4000亿', '1万亿'], correctAnswer: 1, explanation: 'Wealthy nations pledged a combined $200 billion over the next decade.', explanationZh: '富裕国家承诺在下一个十年中共同提供2000亿美元。' },
      { id: 'q3', question: 'Which industry sectors saw stock gains after the agreement?', questionZh: '协议达成后哪些行业股票上涨？', options: ['Fossil fuel', 'Renewable energy', 'Banking', 'Real estate'], optionsZh: ['化石燃料', '可再生能源', '银行业', '房地产'], correctAnswer: 1, explanation: 'Energy stocks positioned for renewables saw gains.', explanationZh: '为可再生能源定位的能源股上涨。' },
    ],
    vocabulary: [
      { word: 'phase-out', meaning: '逐步淘汰' },
      { word: 'pledged', meaning: '承诺' },
      { word: 'adaptation', meaning: '适应' },
      { word: 'diplomat', meaning: '外交官' },
      { word: 'accord', meaning: '协议' },
    ],
  },
  {
    id: 'nb7-002',
    title: 'World Technology Expo Showcases AI and Quantum Advances',
    titleZh: '世界科技博览会展示人工智能和量子进展',
    level: 'intermediate',
    duration: 510,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `Welcome to our special coverage of the World Technology Expo, which opened today in Berlin. More than three thousand companies from over fifty countries are presenting what they describe as the future of technology.

The dominant theme this year is, unsurprisingly, artificial intelligence. Nearly every major booth features AI applications in some form. Healthcare companies are demonstrating AI systems that can detect certain cancers earlier than human radiologists. Financial firms are showing AI tools that can analyze market data and identify patterns. Educational companies are presenting adaptive learning systems that personalize instruction.

One of the most talked-about exhibits is a new AI assistant developed by a leading research lab. The system can engage in extended conversations, answer complex questions, and even generate creative content such as poetry and short stories. While similar systems have been demonstrated before, this one is notable for the sophistication of its responses and its ability to maintain coherent conversations across many turns.

Another major theme is quantum computing. Several companies are showcasing their latest quantum processors. Quantum computers use the principles of quantum mechanics to perform certain calculations exponentially faster than classical computers. While practical quantum computers are still years away, the pace of progress has surprised even experts in the field.

A breakthrough announced yesterday involves error correction in quantum systems. Quantum computers are notoriously prone to errors, which has been a major obstacle to practical applications. The new technique, developed by a team at a major university, dramatically reduces error rates. Industry analysts suggest this could accelerate the timeline for useful quantum computers by several years.

Climate technology is also prominently featured. Companies are presenting advances in solar panels, wind turbines, and battery storage. One notable exhibit is a new type of battery that promises faster charging and longer life. Another is a system for capturing carbon dioxide directly from the atmosphere at industrial scale.

Robotics has its own pavilion this year. Humanoid robots are drawing large crowds, with several companies demonstrating prototypes that can walk, manipulate objects, and interact with people. While these robots are not yet ready for commercial deployment, they offer a glimpse of a future where robots may assist with elder care, manufacturing, and many other tasks.

The expo also includes discussions on the policy implications of these technologies. A panel this morning featured experts debating how governments should regulate AI. Topics included data privacy, algorithmic bias, and the impact of AI on employment. There was general agreement that some regulation is needed, but disagreement on how strict it should be.

The expo runs for the rest of the week. Tomorrow's keynote will feature the head of a major technology company discussing the next decade of innovation. Reporting from Berlin, this is [reporter name], for World News Tonight.`,
    transcriptZh: `欢迎收看我们对今天在柏林开幕的世界科技博览会的特别报道。来自五十多个国家的三千多家公司正在展示他们所描述的技术未来。

今年的主导主题，毫不奇怪，是人工智能。几乎每个主要展位都以某种形式展示了人工智能应用。医疗公司正在展示可以在某些癌症比人类放射科医生更早地被检测到的人工智能系统。金融公司正在展示可以分析市场数据并识别模式的人工智能工具。教育公司正在展示个性化教学的适应性学习系统。

最受关注的展品之一是由一家领先研究实验室开发的新人工智能助手。该系统可以进行长时间的对话，回答复杂的问题，甚至生成创造性内容，如诗歌和短篇小说。虽然类似的系统之前已经演示过，但这个因其响应的复杂性和在多轮中保持连贯对话的能力而引人注目。

另一个主要主题是量子计算。几家公司正在展示他们最新的量子处理器。量子计算机利用量子力学的原理以比经典计算机指数级更快的方式执行某些计算。虽然实用的量子计算机仍然需要数年时间，但进展速度甚至让该领域的专家也感到惊讶。

昨天宣布的一个突破涉及量子系统中的纠错。量子计算机以容易出错而著称，这一直是实际应用的主要障碍。由一个主要大学的团队开发的这种新技术大幅降低了错误率。行业分析师认为，这可以将有用量子计算机的时间表提前几年。

气候技术也占据突出位置。公司正在展示太阳能电池板、风力涡轮机和电池存储的进步。一个值得注意的展品是一种新型电池，承诺更快的充电和更长的寿命。另一个是工业规模直接从大气中捕获二氧化碳的系统。

机器人技术今年有自己的展区。人形机器人吸引了大量人群，几家公司展示了可以行走、操作物体和与人互动的原型。虽然这些机器人尚未准备好商业部署，但它们提供了一瞥未来的机会，在未来机器人可能协助老年护理、制造业和许多其他任务。

博览会还包括关于这些技术政策影响的讨论。今天上午的一个小组讨论了专家们辩论政府应该如何监管人工智能。主题包括数据隐私、算法偏见和人工智能对就业的影响。普遍同意需要一些监管，但在监管应该多严格方面存在分歧。

博览会将在本周余下时间继续。明天的主旨演讲将邀请一家主要科技公司的负责人讨论未来十年的创新。从柏林报道，我是[记者姓名]，为今晚世界新闻报道。`,
    segments: [
      { id: 's1', text: 'AI is the dominant theme at the expo.', textZh: '人工智能是博览会的主导主题。', startTime: 0, endTime: 90, words: ['AI', 'is', 'the', 'dominant', 'theme', 'at', 'the', 'expo'] },
      { id: 's2', text: 'Quantum error correction breakthrough announced.', textZh: '宣布量子纠错突破。', startTime: 90, endTime: 200, words: ['Quantum', 'error', 'correction', 'breakthrough', 'announced'] },
      { id: 's3', text: 'Humanoid robots draw crowds.', textZh: '人形机器人吸引人群。', startTime: 200, endTime: 320, words: ['Humanoid', 'robots', 'draw', 'crowds'] },
      { id: 's4', text: 'AI regulation is debated among experts.', textZh: '人工智能监管在专家中辩论。', startTime: 320, endTime: 440, words: ['AI', 'regulation', 'is', 'debated', 'among', 'experts'] },
    ],
    questions: [
      { id: 'q1', question: 'Where is the World Technology Expo being held?', questionZh: '世界科技博览会在哪里举行？', options: ['Paris', 'Berlin', 'Tokyo', 'New York'], optionsZh: ['巴黎', '柏林', '东京', '纽约'], correctAnswer: 1, explanation: 'The expo opened today in Berlin.', explanationZh: '博览会今天在柏林开幕。' },
      { id: 'q2', question: 'What breakthrough in quantum computing was announced?', questionZh: '量子计算宣布了什么突破？', options: ['New processor', 'Error correction', 'Faster speed', 'Lower cost'], optionsZh: ['新处理器', '纠错', '更快速度', '更低成本'], correctAnswer: 1, explanation: 'A breakthrough in quantum error correction was announced.', explanationZh: '宣布了量子纠错的突破。' },
      { id: 'q3', question: 'How many companies are presenting at the expo?', questionZh: '博览会上有多少家公司参展？', options: ['300', '1500', '3000', '10000'], optionsZh: ['300', '1500', '3000', '10000'], correctAnswer: 2, explanation: 'More than three thousand companies from over fifty countries are presenting.', explanationZh: '来自五十多个国家的三千多家公司正在参展。' },
    ],
    vocabulary: [
      { word: 'expo', meaning: '博览会' },
      { word: 'quantum', meaning: '量子' },
      { word: 'humanoid', meaning: '人形的' },
      { word: 'exponentially', meaning: '指数级地' },
      { word: 'prototype', meaning: '原型' },
    ],
  },
  {
    id: 'nb7-003',
    title: 'Central Bank Announces Economic Forecast for Next Year',
    titleZh: '中央银行发布明年经济预测',
    level: 'intermediate',
    duration: 520,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `Good evening. The Central Bank released its economic forecast for the coming year today, and the picture it paints is one of cautious optimism tempered by significant uncertainties.

The Bank's governor, in a press conference this morning, projected economic growth of two and a half percent for the next year, slightly higher than the current year's projected rate. Inflation is expected to continue its gradual decline, reaching the Bank's target of two percent by the middle of next year. Unemployment is forecast to remain stable at its current low level.

However, the governor was careful to emphasize the risks. He identified three main concerns: geopolitical tensions, the possibility of renewed inflation, and the structural challenges facing the domestic economy.

On geopolitical tensions, the governor noted that conflicts in several regions continue to disrupt global supply chains and energy markets. While the Bank does not directly forecast geopolitical events, the impact of such disruptions on the domestic economy can be significant. The Bank has modeled several scenarios, ranging from a resolution of tensions to a major escalation.

On inflation, the governor acknowledged that while progress has been made, the path to the two percent target is not assured. Wage growth remains elevated in some sectors, and services inflation has been sticky. The Bank stands ready to adjust its policies as needed to ensure inflation returns to target.

The structural challenges are perhaps the most fundamental. The governor spoke at length about demographic trends, particularly the aging population and declining birth rate. These trends will reduce the labor force over time and increase pressure on public finances. Productivity growth, he said, must accelerate to maintain living standards.

The Bank's monetary policy stance remains accommodative for now. Interest rates are at their lowest level in decades, and the Bank has signaled that rate increases are not imminent unless inflation surprises to the upside. The governor noted that the Bank will be data-dependent in its decisions, watching closely employment, inflation, and growth indicators.

Markets reacted modestly to the forecast. The main stock index closed slightly higher, while the currency strengthened against major peers. Bond yields were largely unchanged. Analysts described the market reaction as a sigh of relief that the forecast did not contain negative surprises.

Several economists interviewed after the announcement praised the Bank's transparency but noted that forecasts are inherently uncertain. One economist pointed out that the Bank's track record on long-term forecasts has been mixed. Another emphasized that unexpected events, such as a sudden commodity price spike, can quickly change the picture.

The next monetary policy meeting is scheduled for next month. The Bank will publish updated forecasts at that time. Reporting on the economy, this is [reporter name], for World News Tonight.`,
    transcriptZh: `晚上好。央行今天发布了明年的经济预测，它描绘的情景是审慎乐观，但也受到重大不确定性的影响。

行长在今天上午的新闻发布会上预测明年的经济增长为百分之二点五，略高于今年的预测增长率。通货膨胀预计将继续逐步下降，在明年年中达到央行百分之二的目标。失业率预计将保持稳定，处于目前的低水平。

然而，行长谨慎地强调了风险。他确定了三个主要关切：地缘政治紧张、通胀重燃的可能性以及国内经济面临的结构性挑战。

关于地缘政治紧张，行长指出，几个地区的冲突继续扰乱全球供应链和能源市场。虽然央行不直接预测地缘政治事件，但这种扰动对国内经济的影响可能是重大的。央行已经模拟了几种情景，从紧张局势的解决到重大升级。

关于通胀，行长承认，虽然已经取得进展，但达到百分之二目标的道路并不确定。一些部门的工资增长仍然较高，服务业通胀一直很粘。央行随时准备根据需要调整政策，以确保通胀回到目标。

结构性挑战也许是最根本的。行长详谈了人口趋势，特别是人口老龄化和出生率下降。这些趋势将随着时间推移减少劳动力并增加公共财政的压力。他说，生产力增长必须加速以维持生活水平。

央行的货币政策立场目前仍保持宽松。利率处于几十年来的最低水平，央行已示意，除非通胀意外上行，否则加息并不迫在眉睫。行长指出，央行的决策将取决于数据，将密切观察就业、通胀和增长指标。

市场对预测的反应温和。主要股票指数小幅收高，而货币对主要同行走强。债券收益率基本未变。分析人士将市场反应描述为对预测未包含负面意外感到宽慰的叹息。

几位经济学家在宣布后赞扬了央行的透明度，但指出预测本质上是内在不确定的。一位经济学家指出，央行在长期预测方面的记录是喜忧参半。另一位强调，意外事件，例如商品价格突然飙升，可以迅速改变局面。

下一次货币政策会议定于下个月举行。央行将在那时发布更新的预测。报道经济，我是[记者姓名]，为今晚世界新闻报道。`,
    segments: [
      { id: 's1', text: 'The Bank projected growth of 2.5% for next year.', textZh: '央行预测明年增长2.5%。', startTime: 0, endTime: 90, words: ['The', 'Bank', 'projected', 'growth', 'of', '2.5', 'percent', 'for', 'next', 'year'] },
      { id: 's2', text: 'Inflation is expected to reach the 2% target by mid-next year.', textZh: '通胀预计在明年年中达到2%目标。', startTime: 90, endTime: 200, words: ['Inflation', 'is', 'expected', 'to', 'reach', 'the', '2', 'percent', 'target', 'by', 'mid-next', 'year'] },
      { id: 's3', text: 'Aging population is a structural challenge.', textZh: '人口老龄化是结构性挑战。', startTime: 200, endTime: 320, words: ['Aging', 'population', 'is', 'a', 'structural', 'challenge'] },
      { id: 's4', text: 'Interest rates are at their lowest in decades.', textZh: '利率处于几十年最低。', startTime: 320, endTime: 440, words: ['Interest', 'rates', 'are', 'at', 'their', 'lowest', 'in', 'decades'] },
    ],
    questions: [
      { id: 'q1', question: 'What growth rate did the Central Bank project for next year?', questionZh: '央行预测明年的增长率是多少？', options: ['1.5%', '2%', '2.5%', '3%'], optionsZh: ['1.5%', '2%', '2.5%', '3%'], correctAnswer: 2, explanation: 'The Bank projected economic growth of two and a half percent.', explanationZh: '央行预测经济增长为百分之二点五。' },
      { id: 'q2', question: 'What is the Bank\'s inflation target?', questionZh: '央行的通胀目标是多少？', options: ['1%', '2%', '3%', '4%'], optionsZh: ['1%', '2%', '3%', '4%'], correctAnswer: 1, explanation: 'The target is 2% inflation, expected by mid-next year.', explanationZh: '目标是2%通胀，预计在明年年中达到。' },
      { id: 'q3', question: 'What structural challenge was highlighted?', questionZh: '强调了什么结构性挑战？', options: ['Inflation', 'Trade deficits', 'Aging population', 'Currency volatility'], optionsZh: ['通胀', '贸易逆差', '人口老龄化', '货币波动'], correctAnswer: 2, explanation: 'The governor spoke at length about demographic trends and aging.', explanationZh: '行长详谈了人口趋势和老龄化。' },
    ],
    vocabulary: [
      { word: 'forecast', meaning: '预测' },
      { word: 'geopolitical', meaning: '地缘政治的' },
      { word: 'accommodative', meaning: '宽松的' },
      { word: 'sticky', meaning: '粘性的' },
      { word: 'imminent', meaning: '迫在眉睫的' },
    ],
  },
  {
    id: 'nb7-004',
    title: 'Revolutionary Gene Therapy Approved for Sickle Cell Disease',
    titleZh: '镰状细胞病革命性基因疗法获批',
    level: 'intermediate',
    duration: 530,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `A major medical breakthrough was announced today. Regulatory authorities have approved the first gene therapy for sickle cell disease, a painful and sometimes fatal inherited blood disorder that affects millions of people worldwide.

Sickle cell disease is caused by a mutation in a single gene that affects hemoglobin, the protein that carries oxygen in red blood cells. The mutation causes red blood cells to become rigid and curved, like sickles, rather than flexible and round. These misshapen cells can block blood flow, causing severe pain, organ damage, and stroke. Patients often require frequent hospitalization, and life expectancy has historically been reduced.

The newly approved therapy, which will be marketed under a brand name, works by editing the patient's own cells outside the body. Doctors collect stem cells from the patient's bone marrow, use a technique called CRISPR to activate a different version of the hemoglobin gene that is normally only active in newborns, and then return the edited cells to the patient. The modified cells produce healthy red blood cells, effectively curing the disease.

Clinical trials have shown remarkable results. In one trial of thirty patients, all but one experienced complete resolution of pain crises after treatment. Follow-up data extending up to four years shows that the benefits appear durable. While longer-term data is still being collected, the results so far have exceeded expectations.

The therapy is not without challenges. The treatment process is intensive, requiring chemotherapy to prepare the bone marrow, a hospital stay of several weeks, and months of careful monitoring. The cost is also substantial, with a price tag in the millions per patient. Questions remain about long-term safety and how widely the therapy will be available, particularly in lower-income countries where sickle cell disease is most common.

Reactions from the medical community have been overwhelmingly positive. The director of a leading hematology center called it a transformative moment. Patient advocacy groups have welcomed the approval while emphasizing the need to ensure access.

The approval has broader implications for gene therapy. Several companies are developing similar approaches for other genetic diseases, including beta thalassemia, hemophilia, and certain inherited forms of blindness. The success of this therapy provides validation for the entire field.

For patients and their families, the approval represents hope after decades of limited treatment options. Many describe the disease as a constant shadow over their lives, with pain crises that can come at any moment. The possibility of a cure, even an arduous one, has been welcomed as life-changing.

The company that developed the therapy expects to begin treating patients within the next few months at certified medical centers. Discussions with insurance companies and government health programs are ongoing to address the cost question. Reporting on health, this is [reporter name], for World News Tonight.`,
    transcriptZh: `今天宣布了一项重大医学突破。监管机构已批准第一种用于镰状细胞病的基因疗法，这是一种痛苦且有时致命的遗传性血液疾病，影响着全世界数百万人。

镰状细胞病是由影响血红蛋白（红细胞中携带氧气的蛋白质）的单个基因突变引起的。突变导致红细胞变得僵硬和弯曲，像镰刀一样，而不是柔韧和圆形。这些形状异常的细胞可以阻塞血流，引起严重疼痛、器官损伤和中风。患者经常需要频繁住院，预期寿命历史上一直在减少。

新批准的疗法将以品牌名称销售，通过在体外编辑患者自己的细胞来工作。医生从患者的骨髓中收集干细胞，使用称为CRISPR的技术激活通常只在新生儿中活跃的血红蛋白基因的不同版本，然后将编辑后的细胞返回给患者。修饰的细胞产生健康的红细胞，有效地治愈了这种疾病。

临床试验已显示出显著结果。在一项对三十名患者的试验中，除一人外，所有人在治疗后都经历了疼痛危机的完全缓解。长达四年的随访数据表明，益处似乎是持久的。虽然仍在收集更长期的数据，但迄今为止的结果已超出预期。

这种疗法并非没有挑战。治疗过程是密集的，需要化疗准备骨髓，几周的住院时间，以及数月的仔细监测。成本也很高，每位患者的价格达数百万。关于长期安全性以及该疗法将多广泛地可用，特别是在镰状细胞病最常见的低收入国家，仍然存在一些问题。

医学界的反应非常积极。一家领先血液学中心的主任称之为一个变革性时刻。患者权益组织欢迎批准，同时强调需要确保获得。

该批准对基因疗法有更广泛的影响。几家公司正在为其他遗传疾病开发类似方法，包括β地中海贫血、血友病和某些遗传性失明形式。这种疗法的成功为整个领域提供了验证。

对于患者及其家人来说，批准代表着在几十年来有限治疗选择之后的希望。许多人将这种疾病描述为他们生活上的恒久阴影，疼痛危机可能在任何时刻出现。即使是一种艰难的治愈可能性也作为改变生活的消息受到欢迎。

开发该疗法的公司预计将在未来几个月内在经认证的医疗中心开始治疗患者。与保险公司和政府卫生计划的讨论正在进行中以解决成本问题。报道健康，我是[记者姓名]，为今晚世界新闻报道。`,
    segments: [
      { id: 's1', text: 'A gene therapy for sickle cell disease was approved.', textZh: '镰状细胞病的基因疗法获批。', startTime: 0, endTime: 90, words: ['A', 'gene', 'therapy', 'for', 'sickle', 'cell', 'disease', 'was', 'approved'] },
      { id: 's2', text: 'CRISPR is used to edit the patient\'s cells.', textZh: 'CRISPR用于编辑患者的细胞。', startTime: 90, endTime: 210, words: ['CRISPR', 'is', 'used', 'to', 'edit', 'the', 'patients', 'cells'] },
      { id: 's3', text: 'All but one patient had complete pain resolution.', textZh: '除一人外，所有患者疼痛完全缓解。', startTime: 210, endTime: 330, words: ['All', 'but', 'one', 'patient', 'had', 'complete', 'pain', 'resolution'] },
      { id: 's4', text: 'Cost is in the millions per patient.', textZh: '每位患者的成本达数百万。', startTime: 330, endTime: 450, words: ['Cost', 'is', 'in', 'the', 'millions', 'per', 'patient'] },
    ],
    questions: [
      { id: 'q1', question: 'What causes sickle cell disease?', questionZh: '镰状细胞病的成因是什么？', options: ['A virus', 'A bacterial infection', 'A gene mutation', 'Environmental factors'], optionsZh: ['病毒', '细菌感染', '基因突变', '环境因素'], correctAnswer: 2, explanation: 'It is caused by a mutation in a single gene affecting hemoglobin.', explanationZh: '它是由影响血红蛋白的单个基因突变引起的。' },
      { id: 'q2', question: 'How many patients in the trial had complete pain resolution?', questionZh: '试验中有多少患者疼痛完全缓解？', options: ['All 30', '29 of 30', 'Half', 'Most but not all'], optionsZh: ['全部30人', '30人中29人', '一半', '多数但非全部'], correctAnswer: 1, explanation: 'All but one of thirty patients experienced complete resolution of pain crises.', explanationZh: '三十名患者中除一人外，所有人都经历了疼痛危机的完全缓解。' },
      { id: 'q3', question: 'What technique is used in the therapy?', questionZh: '该疗法使用什么技术？', options: ['Chemotherapy', 'CRISPR', 'Radiation', 'Surgery'], optionsZh: ['化疗', 'CRISPR', '放射', '手术'], correctAnswer: 1, explanation: 'Doctors use CRISPR to activate a different version of the hemoglobin gene.', explanationZh: '医生使用CRISPR激活血红蛋白基因的不同版本。' },
    ],
    vocabulary: [
      { word: 'sickle', meaning: '镰刀' },
      { word: 'hemoglobin', meaning: '血红蛋白' },
      { word: 'CRISPR', meaning: 'CRISPR基因编辑' },
      { word: 'durable', meaning: '持久的' },
      { word: 'arduous', meaning: '艰难的' },
    ],
  },
  {
    id: 'nb7-005',
    title: 'New Education Policy Emphasizes Critical Thinking',
    titleZh: '新教育政策强调批判性思维',
    level: 'intermediate',
    duration: 500,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `The Department of Education unveiled a sweeping new policy today aimed at transforming how students are taught in public schools. The policy, which will be phased in over the next five years, emphasizes critical thinking, creativity, and real-world problem solving over rote memorization and standardized test performance.

The Secretary of Education described the policy as the most significant overhaul of public education in a generation. Speaking at a press conference, she said the goal is to prepare students for an uncertain future that demands adaptability and lifelong learning, not just mastery of fixed content.

Key elements of the policy include a reduced emphasis on standardized testing, a new framework for assessing student progress, increased funding for arts and physical education, and new requirements for teacher training. Schools will be encouraged to adopt project-based learning and interdisciplinary approaches.

The policy also addresses technology in the classroom. It calls for universal access to digital tools, including laptops and high-speed internet, for all students. It also establishes guidelines for the appropriate use of artificial intelligence in education, recognizing both its potential and its risks.

Reactions have been mixed. Teachers' unions have generally welcomed the policy but raised concerns about implementation and resources. Some have questioned whether teachers will receive adequate support and training to make the changes work. Parent groups have been divided, with some praising the emphasis on creativity and others concerned about how progress will be measured.

Critics have argued that the policy lacks clear metrics for success and that previous education reforms have struggled to translate into measurable improvements. Supporters counter that the existing system, with its narrow focus on test scores, has been inadequate for decades.

Several states have already piloted similar approaches with encouraging results. Schools in one state that adopted project-based learning reported higher student engagement and improved attendance. Schools in another state that reduced emphasis on standardized testing saw no decline in academic performance, while student wellbeing improved.

International examples also support the approach. Education systems in countries like Finland and Singapore, often cited as world leaders, have long emphasized broader skills beyond test-taking. American educators studying these systems have advocated for similar reforms.

Funding for the policy will come from a combination of federal and state sources. Critics have noted that the cost is substantial and that without sustained funding, the policy could join the long list of education reforms that have failed to deliver. The Secretary acknowledged this risk and committed to working with state and local authorities to ensure resources are available.

The policy will take effect for the next academic year in pilot districts, with full implementation over the following five years. Schools will have flexibility in how they meet the policy's goals, allowing for adaptation to local contexts. Reporting on education, this is [reporter name], for World News Tonight.`,
    transcriptZh: `教育部今天公布了旨在转变公立学校教学方式的全面新政策。该政策将在未来五年内分阶段实施，强调批判性思维、创造力和现实世界问题解决，而不是死记硬背和标准化考试成绩。

教育部长将该政策描述为一代人中最重要的公共教育改革。她在新闻发布会上说，目标是让学生为一个不确定的未来做好准备，这需要适应能力和终身学习，而不仅仅是掌握固定内容。

该政策的关键要素包括减少对标准化测试的强调、评估学生进步的新框架、增加对艺术和体育教育的资金，以及对教师培训的新要求。学校将被鼓励采用项目式学习和跨学科方法。

该政策还涉及课堂技术。它要求所有学生都能使用数字工具，包括笔记本电脑和高速互联网。它还为人工智能在教育中的适当使用建立了指导方针，认识到其潜力和风险。

反应褒贬不一。教师工会总体上欢迎该政策，但提出了关于实施和资源的关切。一些人质疑教师是否会得到足够的支持和培训来使变革发挥作用。家长团体存在分歧，一些人赞扬对创造力的强调，另一些人则担心进步如何衡量。

批评者认为，该政策缺乏明确的成功指标，以前的教育改革难以转化为可衡量的改进。支持者反驳说，现有系统几十年来一直不充分，因为其狭隘地关注考试成绩。

几个州已经试点了类似方法，取得了令人鼓舞的结果。一个采用项目式学习的州报告说学生参与度提高，出勤率改善。另一个减少对标准化测试强调的州看到学业成绩没有下降，而学生福祉得到改善。

国际例子也支持这种方法。芬兰和新加坡等国家经常被引用为世界领先者，其教育系统长期以来一直强调超越应试的更广泛技能。研究这些系统的美国教育工作者一直倡导类似的改革。

该政策的资金将来自联邦和州的综合来源。批评者指出成本巨大，并且如果没有持续的资金，该政策可能会加入未能兑现的长期教育改革名单。部长承认了这一风险，并承诺与州和地方当局合作以确保资源可用。

该政策将在下一学年在试点学区生效，随后五年内全面实施。学校在如何实现政策目标方面将具有灵活性，允许适应当地环境。报道教育，我是[记者姓名]，为今晚世界新闻报道。`,
    segments: [
      { id: 's1', text: 'New education policy emphasizes critical thinking.', textZh: '新教育政策强调批判性思维。', startTime: 0, endTime: 80, words: ['New', 'education', 'policy', 'emphasizes', 'critical', 'thinking'] },
      { id: 's2', text: 'Standardized testing will be reduced.', textZh: '标准化测试将被减少。', startTime: 80, endTime: 180, words: ['Standardized', 'testing', 'will', 'be', 'reduced'] },
      { id: 's3', text: 'International examples like Finland support the approach.', textZh: '芬兰等国际例子支持这种方法。', startTime: 180, endTime: 290, words: ['International', 'examples', 'like', 'Finland', 'support', 'the', 'approach'] },
      { id: 's4', text: 'Policy will be phased in over five years.', textZh: '政策将在五年内分阶段实施。', startTime: 290, endTime: 410, words: ['Policy', 'will', 'be', 'phased', 'in', 'over', 'five', 'years'] },
    ],
    questions: [
      { id: 'q1', question: 'What does the new policy emphasize?', questionZh: '新政策强调什么？', options: ['Rote memorization', 'Standardized testing', 'Critical thinking', 'More homework'], optionsZh: ['死记硬背', '标准化测试', '批判性思维', '更多作业'], correctAnswer: 2, explanation: 'It emphasizes critical thinking, creativity, and real-world problem solving.', explanationZh: '它强调批判性思维、创造力和现实世界问题解决。' },
      { id: 'q2', question: 'How long will the policy take to fully implement?', questionZh: '政策需要多长时间才能全面实施？', options: ['1 year', '3 years', '5 years', '10 years'], optionsZh: ['1年', '3年', '5年', '10年'], correctAnswer: 2, explanation: 'The policy will be phased in over the next five years.', explanationZh: '该政策将在未来五年内分阶段实施。' },
      { id: 'q3', question: 'Which countries are cited as education leaders?', questionZh: '哪些国家被引用为教育领先者？', options: ['Finland and Singapore', 'US and Canada', 'Japan and Korea', 'Germany and France'], optionsZh: ['芬兰和新加坡', '美国和加拿大', '日本和韩国', '德国和法国'], correctAnswer: 0, explanation: 'Finland and Singapore are cited as world leaders in education.', explanationZh: '芬兰和新加坡被引用为教育世界领先者。' },
    ],
    vocabulary: [
      { word: 'unveiled', meaning: '公布' },
      { word: 'overhaul', meaning: '彻底改革' },
      { word: 'interdisciplinary', meaning: '跨学科的' },
      { word: 'pilot', meaning: '试点' },
      { word: 'adequate', meaning: '足够的' },
    ],
  },
  {
    id: 'nb7-006',
    title: 'Major Powers Reach Surprise Diplomatic Breakthrough',
    titleZh: '大国取得意外外交突破',
    level: 'intermediate',
    duration: 510,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `In a development that has surprised observers, two major powers announced today that they have reached a significant diplomatic agreement after months of tense negotiations. The agreement, announced jointly in the capitals of both nations, addresses several long-standing disputes and opens the door to broader cooperation.

The two countries have had a complicated relationship for decades, marked by periods of cooperation and rivalry. Tensions escalated in recent years over trade, security, and territorial issues. The new agreement represents a thaw in relations, though significant differences remain.

Key elements of the agreement include restored diplomatic communications at the highest level, resumed trade in several sectors, and joint cooperation on specific transnational issues such as climate change, pandemic preparedness, and counter-terrorism. The agreement also establishes mechanisms for ongoing dialogue to manage differences and prevent escalation.

Both leaders expressed cautious optimism at the announcement. One emphasized that the agreement is in the interests of both peoples and contributes to global stability. The other stressed that cooperation should be based on mutual respect and benefit. Neither leader made concessions on the most sensitive issues, suggesting that core differences have been set aside rather than resolved.

Reactions from other nations have been largely positive. Neighboring countries that had been concerned about the tensions welcomed the development. International organizations praised the agreement as an example of how dialogue can resolve even difficult disputes. Some analysts cautioned that implementation will be the true test.

Economists noted that the resumption of trade could be significant for businesses in both countries and for global supply chains. Several major companies announced investment plans in anticipation of improved relations. Financial markets reacted positively, with stocks in trade-sensitive sectors rising sharply.

The negotiations leading to the agreement were reportedly facilitated by a third country that has historically played a mediating role. The mediator's foreign minister worked for months behind the scenes to bring the parties together. International relations experts have highlighted the importance of skilled mediation in resolving complex disputes.

Not everyone is celebrating, however. Hardliners in both countries have criticized the agreement as a betrayal of national interests. Domestic political opposition could complicate implementation, particularly if economic benefits are not quickly visible. Both governments will face pressure to demonstrate that the agreement delivers concrete results.

The agreement comes at a time of multiple global challenges, including ongoing conflicts, climate concerns, and economic uncertainty. Analysts have suggested that the need to address shared challenges has created incentives for cooperation that did not exist before. Whether the agreement marks a fundamental shift or merely a tactical pause remains to be seen.

Both sides have agreed to a series of follow-up meetings over the coming months to advance the implementation of the agreement. The first high-level meeting is expected to take place next month. Reporting on international affairs, this is [reporter name], for World News Tonight.`,
    transcriptZh: `在让观察家意外的发展中，两大国今天宣布在数月紧张谈判后已达成一项重要的外交协议。该协议在两国首都联合宣布，处理了几项长期争端，并为更广泛的合作打开了大门。

两国之间的关系几十年来一直很复杂，以合作和竞争交替为特征。近年来在贸易、安全和领土问题上的紧张局势升级。新协议代表关系的解冻，尽管重大分歧仍然存在。

协议的关键要素包括在最高级别恢复外交沟通、恢复几个部门的贸易以及在特定跨国问题如气候变化、大流行病准备和反恐方面的联合合作。该协议还建立了持续对话机制以管理分歧并防止升级。

两国领导人在宣布时都表达了谨慎的乐观。一位强调协议符合两国人民的利益并有助于全球稳定。另一位强调合作应建立在相互尊重和互利的基础上。没有一位领导人在最敏感问题上做出让步，这表明核心分歧被搁置而非解决。

其他国家的反应大多是积极的。对紧张局势表示关切的邻国欢迎这一发展。国际组织赞扬该协议是对话如何解决即使困难的争端的典范。一些分析人士警告实施才是真正的考验。

经济学家指出，恢复贸易对两国企业和全球供应链可能很重要。几家主要公司宣布了投资计划以预期关系的改善。金融市场反应积极，贸易敏感部门的股票大幅上涨。

据报道，导致协议的谈判由历史上一直发挥调解作用的第三国促成。调解国的外交部长在幕后工作了几个月使双方走到一起。国际关系专家强调了熟练调解在解决复杂争端中的重要性。

然而，并非每个人都在庆祝。两国中的强硬派批评该协议是对国家利益的背叛。国内政治反对派可能会使实施复杂化，特别是如果经济效益不能很快显现。两国政府将面临展示协议带来具体成果的压力。

该协议达成之际正值多重全球挑战，包括持续冲突、气候问题和经济不确定性。分析人士认为，应对共同挑战的需要创造了以前不存在的合作激励。该协议是否标志着根本性转变还是仅仅是战术性停顿仍有待观察。

双方已同意在未来几个月内举行一系列后续会议以推进协议的实施。第一次高级别会议预计将于下月举行。报道国际事务，我是[记者姓名]，为今晚世界新闻报道。`,
    segments: [
      { id: 's1', text: 'Two major powers reached a diplomatic agreement.', textZh: '两个大国达成了外交协议。', startTime: 0, endTime: 80, words: ['Two', 'major', 'powers', 'reached', 'a', 'diplomatic', 'agreement'] },
      { id: 's2', text: 'Trade will resume in several sectors.', textZh: '贸易将在几个部门恢复。', startTime: 80, endTime: 170, words: ['Trade', 'will', 'resume', 'in', 'several', 'sectors'] },
      { id: 's3', text: 'A third country facilitated the negotiations.', textZh: '第三国促成了谈判。', startTime: 170, endTime: 290, words: ['A', 'third', 'country', 'facilitated', 'the', 'negotiations'] },
      { id: 's4', text: 'Hardliners criticized the agreement domestically.', textZh: '强硬派在国内批评该协议。', startTime: 290, endTime: 410, words: ['Hardliners', 'criticized', 'the', 'agreement', 'domestically'] },
    ],
    questions: [
      { id: 'q1', question: 'How is the relationship between the two countries described?', questionZh: '两国之间的关系如何描述？', options: ['Always hostile', 'Complicated with cooperation and rivalry', 'Recently improved', 'Recently worsened'], optionsZh: ['总是敌对', '复杂并有合作和竞争', '最近改善', '最近恶化'], correctAnswer: 1, explanation: 'The relationship has been complicated for decades, marked by cooperation and rivalry.', explanationZh: '两国关系几十年来一直很复杂，以合作和竞争交替为特征。' },
      { id: 'q2', question: 'Which issue is NOT mentioned as part of the cooperation?', questionZh: '下列哪项问题未被提及为合作的一部分？', options: ['Climate change', 'Pandemic preparedness', 'Counter-terrorism', 'Space exploration'], optionsZh: ['气候变化', '大流行病准备', '反恐', '太空探索'], correctAnswer: 3, explanation: 'Climate change, pandemic preparedness, and counter-terrorism are mentioned; space is not.', explanationZh: '气候变化、大流行病准备和反恐被提及；太空没有。' },
      { id: 'q3', question: 'What is the next step in the agreement?', questionZh: '该协议的下一步是什么？', options: ['A trade summit', 'A high-level meeting next month', 'A treaty signing', 'A public referendum'], optionsZh: ['贸易峰会', '下月高级别会议', '签署条约', '公众公投'], correctAnswer: 1, explanation: 'The first high-level meeting is expected to take place next month.', explanationZh: '第一次高级别会议预计将于下月举行。' },
    ],
    vocabulary: [
      { word: 'mediator', meaning: '调解人' },
      { word: 'thaw', meaning: '解冻' },
      { word: 'hardliner', meaning: '强硬派' },
      { word: 'transnational', meaning: '跨国的' },
      { word: 'tactical', meaning: '战术的' },
    ],
  },
  {
    id: 'nb7-007',
    title: 'Scientists Achieve Fusion Energy Milestone',
    titleZh: '科学家实现聚变能里程碑',
    level: 'intermediate',
    duration: 500,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `In what is being described as a major milestone for clean energy, scientists at a national laboratory have announced they have achieved a fusion reaction that produced more energy than was used to initiate it. The breakthrough, which has been a goal of fusion research for decades, was confirmed today by independent reviewers.

Fusion, the process that powers the sun and other stars, involves fusing light atomic nuclei to form heavier ones, releasing enormous amounts of energy. If harnessed on Earth, fusion could provide virtually limitless clean energy with minimal radioactive waste. However, achieving controlled fusion has proved extraordinarily difficult because of the extreme temperatures and pressures required.

The experiment used a technique called inertial confinement fusion. Powerful lasers were focused on a tiny pellet of fuel, compressing and igniting it. The reaction produced approximately three megajoules of energy, more than twice the energy delivered by the lasers. This net energy gain, while small in absolute terms, demonstrates that the fundamental physics of fusion can work for energy production.

The director of the laboratory called the result a proof of concept that will guide future development. Researchers caution that many engineering challenges remain before fusion can become a practical energy source. The current experiment was a single shot, not a continuous process, and the equipment is not designed for power generation.

Despite these caveats, the announcement has been hailed as historic. The Energy Secretary described it as one of the most impressive scientific achievements of the century. International partners, including research institutions in Europe and Asia, have welcomed the news as a confirmation that fusion energy is achievable.

The breakthrough has implications for private fusion ventures as well. Several startups have been pursuing fusion using different approaches, including magnetic confinement. The success at the national laboratory validates the overall field and could accelerate private investment. One prominent fusion company saw its valuation increase significantly after the announcement.

The timeline to commercial fusion power remains uncertain. Optimistic projections suggest the first commercial plants could be online in the 2030s, while more cautious estimates point to the 2040s or later. Cost remains a major challenge: building a fusion power plant is currently estimated to cost billions of dollars, far more than conventional power plants.

Environmental groups have welcomed the news but emphasized that fusion should not be an excuse to delay investments in renewable energy and efficiency. While fusion holds great promise, the climate crisis requires action with technologies available today.

The laboratory plans to conduct further experiments to refine the technique and improve efficiency. Researchers will work on increasing the energy gain, improving the durability of equipment, and developing methods for continuous operation. The goal is to make fusion a reliable, affordable source of clean energy within the next few decades.

For a world searching for solutions to climate change, the announcement provides hope that one of humanity's most elusive energy goals may finally be within reach. Reporting on science, this is [reporter name], for World News Tonight.`,
    transcriptZh: `在被描述为清洁能源重大里程碑的事件中，一个国家实验室的科学家今天宣布，他们已实现了一个聚变反应，产生的能量超过了启动它所使用的能量。这一突破几十年来一直是聚变研究的目标，今天由独立评审员确认。

聚变是为太阳和其他恒星提供动力的过程，涉及融合轻原子核以形成更重的核，释放出巨大能量。如果在地球上被利用，聚变可以提供几乎无限量的清洁能源，且放射性废物最少。然而，由于所需的极端温度和压力，实现受控聚变被证明是极其困难的。

该实验使用了一种称为惯性约束聚变的技术。强大的激光聚焦在一个微小的燃料颗粒上，对其进行压缩和点燃。反应产生大约三兆焦耳的能量，是激光所输送能量的两倍多。这种净能量增益虽然按绝对值来说很小，但表明聚变用于能源生产的基本物理学是可行的。

实验室主任将这一结果称为将指导未来发展的概念验证。研究人员警告，在聚变成为实用能源之前仍有许多工程挑战。目前的实验是单次发射，而不是连续过程，并且该设备并非为发电而设计。

尽管有这些警告，该宣布被誉为历史性的。能源部长将其描述为本世纪最令人印象深刻的科学成就之一。包括欧洲和亚洲研究机构在内的国际合作伙伴欢迎这一消息，认为它确认了聚变能是可以实现的。

这一突破对私营聚变企业也有影响。几家初创公司一直在使用包括磁约束在内的不同方法追求聚变。国家实验室的成功验证了整个领域，并可能加速私人投资。一家著名的聚变公司在宣布后其估值大幅上升。

商业聚变发电的时间表仍不确定。乐观的预测表明第一批商业电厂可能在2030年代上线，而更谨慎的估计则指向2040年代或更晚。成本仍然是一个主要挑战：建造一座聚变电厂目前估计需要数十亿美元，远高于常规电厂。

环保团体欢迎这个消息，但强调聚变不应成为推迟对可再生能源和效率投资的借口。虽然聚变有着巨大的前景，但气候危机需要使用当今可用技术采取行动。

该实验室计划进行进一步的实验以完善该技术并提高效率。研究人员将致力于增加能量增益、改善设备的耐久性以及开发连续运行的方法。目标是在未来几十年内使聚变成为可靠、价格合理的清洁能源来源。

对于一个寻找气候变化解决方案的世界来说，该宣布提供了一种希望，即人类最难以捉摸的能源目标之一可能最终触手可及。报道科学，我是[记者姓名]，为今晚世界新闻报道。`,
    segments: [
      { id: 's1', text: 'Fusion produced more energy than was used.', textZh: '聚变产生的能量超过使用的能量。', startTime: 0, endTime: 80, words: ['Fusion', 'produced', 'more', 'energy', 'than', 'was', 'used'] },
      { id: 's2', text: 'Inertial confinement fusion uses powerful lasers.', textZh: '惯性约束聚变使用强大的激光。', startTime: 80, endTime: 180, words: ['Inertial', 'confinement', 'fusion', 'uses', 'powerful', 'lasers'] },
      { id: 's3', text: 'Commercial fusion plants could be online by the 2030s.', textZh: '商业聚变电厂可能在2030年代上线。', startTime: 180, endTime: 300, words: ['Commercial', 'fusion', 'plants', 'could', 'be', 'online', 'by', 'the', '2030s'] },
      { id: 's4', text: 'Fusion should not delay renewable investments.', textZh: '聚变不应推迟可再生能源投资。', startTime: 300, endTime: 430, words: ['Fusion', 'should', 'not', 'delay', 'renewable', 'investments'] },
    ],
    questions: [
      { id: 'q1', question: 'What is fusion?', questionZh: '什么是聚变？', options: ['Splitting atoms', 'Combining atomic nuclei', 'A chemical reaction', 'A type of solar panel'], optionsZh: ['分裂原子', '合并原子核', '化学反应', '一种太阳能电池板'], correctAnswer: 1, explanation: 'Fusion involves fusing light atomic nuclei to form heavier ones.', explanationZh: '聚变涉及融合轻原子核以形成更重的核。' },
      { id: 'q2', question: 'How much energy did the experiment produce?', questionZh: '实验产生了多少能量？', options: ['1 megajoule', '3 megajoules', '10 megajoules', '100 megajoules'], optionsZh: ['1兆焦耳', '3兆焦耳', '10兆焦耳', '100兆焦耳'], correctAnswer: 1, explanation: 'The reaction produced approximately three megajoules of energy.', explanationZh: '反应产生大约三兆焦耳的能量。' },
      { id: 'q3', question: 'What technique was used?', questionZh: '使用了什么技术？', options: ['Magnetic confinement', 'Inertial confinement', 'Cold fusion', 'Nuclear fission'], optionsZh: ['磁约束', '惯性约束', '冷聚变', '核裂变'], correctAnswer: 1, explanation: 'Inertial confinement fusion used powerful lasers on a fuel pellet.', explanationZh: '惯性约束聚变在燃料颗粒上使用强大的激光。' },
    ],
    vocabulary: [
      { word: 'fusion', meaning: '聚变' },
      { word: 'inertial', meaning: '惯性的' },
      { word: 'milestone', meaning: '里程碑' },
      { word: 'ignition', meaning: '点火' },
      { word: 'elusive', meaning: '难以捉摸的' },
    ],
  },
  {
    id: 'nb7-008',
    title: 'International Cultural Festival Celebrates Diversity',
    titleZh: '国际文化节庆祝多样性',
    level: 'intermediate',
    duration: 480,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `The streets of the city are filled with color, music, and the aromas of cuisine from around the world as the annual International Cultural Festival gets underway. The festival, now in its twenty-fifth year, draws hundreds of thousands of visitors and showcases the cultures of more than one hundred countries.

The opening ceremony featured performances by artists from every continent, speeches by community leaders, and the traditional lighting of a symbolic flame representing unity. The mayor, in her opening remarks, emphasized that the festival is a celebration of both diversity and shared humanity.

Among the highlights this year is a large exhibition of indigenous art from around the world. The exhibition includes textiles, ceramics, sculptures, and digital works from communities whose artistic traditions span thousands of years. Curators say the goal is to challenge stereotypes and demonstrate the sophistication of these often-overlooked artistic traditions.

Music is a central feature of the festival, with stages scattered throughout the city featuring performances ranging from classical to contemporary. One stage hosts a continuous program of traditional music from different regions, with performers sharing both music and the stories behind their traditions. Another stage focuses on fusion, with musicians collaborating across genres and cultures.

Food, of course, plays a major role. Dozens of national pavilions offer traditional dishes prepared by home cooks and professional chefs alike. Visitors can sample everything from spicy street food to elaborate multi-course meals. Lines have been long, particularly at the most popular pavilions, but the festive atmosphere makes the wait part of the experience.

The festival also includes discussions and workshops on topics ranging from cultural preservation to the role of culture in addressing global challenges. Today's panel on climate change and traditional knowledge drew a large audience. Indigenous speakers shared how their communities have long practiced sustainable land management and how this knowledge can inform modern environmental practices.

Children have their own dedicated space at the festival. The children's area offers activities including crafts, storytelling, and language lessons in dozens of languages. Festival organizers say they hope to inspire the next generation to appreciate and engage with cultural diversity.

Security at the festival is tight but unobtrusive, with a significant police presence and extensive surveillance. Following incidents at large public events in recent years, organizers say they have invested heavily in ensuring the safety of visitors while preserving the festival's welcoming atmosphere.

Local businesses have reported increased sales during the festival period, with hotels fully booked and restaurants packed. The economic impact is estimated at hundreds of millions of dollars for the city. For many smaller businesses, the festival represents one of their busiest times of the year.

The festival runs for the next two weeks, with events continuing across the city. Organizers expect total attendance to exceed one million visitors by the end. Reporting on culture, this is [reporter name], for World News Tonight.`,
    transcriptZh: `城市街道充满了色彩、音乐和来自世界各地的美食香气，一年一度的国际文化节正在进行中。该文化节现在已进入第二十五个年头，吸引了数十万游客，展示了一百多个国家的文化。

开幕式包括来自每个大陆的艺术家的表演、社区领袖的讲话以及象征团结的火焰的传统点燃。市长在开幕词中强调，文化节是对多样性和共同人性的庆祝。

今年亮点之一是来自世界各地的土著艺术的大型展览。展览包括纺织品、陶瓷、雕塑和来自艺术传统跨越数千年的社区的数字作品。策展人说，目标是挑战刻板印象并展示这些常被忽视的艺术传统的复杂性。

音乐是文化节的核心特征，舞台遍布全城，表演范围从古典到当代。一个舞台举办不同地区传统音乐的连续节目，表演者分享音乐及其传统背后的故事。另一个舞台专注于融合，音乐家跨越流派和文化进行合作。

当然，食品扮演着重要角色。几十个国家的展馆提供由家庭厨师和专业厨师准备的传统菜肴。游客可以品尝从辣味街头食品到精致的全套餐食的一切。最受欢迎的展馆排了很长的队，但节日氛围使等待成为体验的一部分。

该文化节还包括关于从文化保护到文化在应对全球挑战中的作用等主题的讨论和研讨会。今天关于气候变化与传统知识的小组讨论吸引了大量观众。土著发言者分享了他们的社区如何长期实践可持续土地管理，以及这些知识如何告知现代环境实践。

儿童在文化节上拥有自己的专门空间。儿童区提供包括手工艺、讲故事和数十种语言的语言课程在内的活动。文化节组织者说，他们希望激励下一代欣赏和参与文化多样性。

文化节的安全是严密而不显眼的，有大量的警察存在和广泛的监控。在近年来大型公共活动事件之后，组织者说他们已大力投资以确保游客的安全，同时保持文化节的欢迎氛围。

当地企业报告在文化节期间销售额有所增加，酒店客满，餐厅拥挤。据估计该市的经济影响为数亿美元。对许多小企业来说，文化节代表着一年的最繁忙时期之一。

文化节将在未来两周内继续举行，活动在全城继续。组织者预计总出席人数到结束时将超过一百万。报道文化，我是[记者姓名]，为今晚世界新闻报道。`,
    segments: [
      { id: 's1', text: 'The festival draws hundreds of thousands of visitors.', textZh: '文化节吸引了数十万游客。', startTime: 0, endTime: 80, words: ['The', 'festival', 'draws', 'hundreds', 'of', 'thousands', 'of', 'visitors'] },
      { id: 's2', text: 'Indigenous art is featured in a major exhibition.', textZh: '土著艺术在大型展览中展出。', startTime: 80, endTime: 180, words: ['Indigenous', 'art', 'is', 'featured', 'in', 'a', 'major', 'exhibition'] },
      { id: 's3', text: 'Food pavilions offer traditional dishes.', textZh: '食品展馆提供传统菜肴。', startTime: 180, endTime: 290, words: ['Food', 'pavilions', 'offer', 'traditional', 'dishes'] },
      { id: 's4', text: 'Children have a dedicated festival area.', textZh: '儿童有专门的文化节区域。', startTime: 290, endTime: 410, words: ['Children', 'have', 'a', 'dedicated', 'festival', 'area'] },
    ],
    questions: [
      { id: 'q1', question: 'How many years has the festival been running?', questionZh: '文化节已经举办了多少年？', options: ['5', '10', '25', '50'], optionsZh: ['5', '10', '25', '50'], correctAnswer: 2, explanation: 'The festival is now in its twenty-fifth year.', explanationZh: '该文化节现在已进入第二十五个年头。' },
      { id: 'q2', question: 'How many countries are showcased?', questionZh: '展示了多少个国家？', options: ['10', '50', '100', 'Over 100'], optionsZh: ['10', '50', '100', '超过100'], correctAnswer: 3, explanation: 'More than one hundred countries are showcased.', explanationZh: '展示了超过一百个国家。' },
      { id: 'q3', question: 'What topic was discussed in today\'s panel?', questionZh: '今天的小组讨论了哪个主题？', options: ['Cooking', 'Climate change and traditional knowledge', 'Fashion', 'Sports'], optionsZh: ['烹饪', '气候变化与传统知识', '时尚', '体育'], correctAnswer: 1, explanation: 'The panel discussed climate change and traditional knowledge.', explanationZh: '小组讨论了气候变化与传统知识。' },
    ],
    vocabulary: [
      { word: 'indigenous', meaning: '土著的' },
      { word: 'curator', meaning: '策展人' },
      { word: 'sophistication', meaning: '复杂性' },
      { word: 'unobtrusive', meaning: '不显眼的' },
      { word: 'symbolic', meaning: '象征性的' },
    ],
  },
  {
    id: 'nb7-009',
    title: 'Trade Negotiations Continue Amid Global Uncertainty',
    titleZh: '贸易谈判在全球不确定中继续',
    level: 'intermediate',
    duration: 510,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `Trade negotiators from a dozen countries wrapped up another round of talks today amid signs of both progress and frustration. The negotiations aim to update trade rules for the modern economy, addressing issues from digital trade to environmental standards.

The talks, which have been ongoing for two years, involve some of the world's largest economies. The goal is to establish common rules on a range of trade-related issues and to lower barriers in certain sectors. However, disagreements on key issues have slowed progress and raised questions about whether a comprehensive agreement is achievable.

One major sticking point is digital trade. Negotiators are trying to balance the free flow of data with legitimate concerns about privacy, security, and government regulation. Different countries have taken different approaches, and finding common ground has been difficult. Some want strong rules against data localization requirements, while others see such requirements as essential for protecting citizens.

Environmental standards are another contested area. Several countries are pushing for trade agreements to include enforceable environmental provisions, including measures to combat climate change and protect biodiversity. Others are skeptical of using trade agreements for environmental goals, arguing that environmental issues should be addressed in dedicated forums.

Subsidies, particularly for industries such as fisheries and agriculture, are also being negotiated. Some countries provide significant subsidies to domestic industries, which others view as unfair competition. The challenge is reaching agreement on what constitutes acceptable subsidies and what disciplines should apply.

Despite the difficulties, negotiators expressed cautious optimism about progress in some areas. Common rules on services trade and investment protection appear closer to agreement. Discussions on small and medium enterprises have also advanced, with broad support for measures that would help these businesses engage in international trade.

The business community has been vocal throughout the negotiations. Industry groups representing technology, manufacturing, agriculture, and services have all submitted proposals. Some industries fear that new rules could disadvantage them, while others see opportunities for expanded market access. Most agree that updated trade rules are needed, even if they do not agree on the specifics.

Outside the formal negotiations, broader geopolitical tensions are affecting the talks. Trade is increasingly being used as a tool of foreign policy, with countries imposing tariffs and other measures in response to disputes unrelated to trade. This trend complicates negotiations, as countries are wary of making concessions that could be used against them.

The next round of talks is scheduled for next month. Negotiators say they hope to make substantive progress on at least some of the contested issues. There is pressure to deliver results, particularly for industries and workers affected by uncertainty. The risk of failure, however, remains real.

Analysts note that the current negotiations are taking place against a backdrop of declining support for trade liberalization in many countries. Politicians face pressure from constituencies that have been hurt by globalization, even as businesses and consumers benefit from trade. Finding a path forward requires balancing these competing interests.

Reporting on the economy, this is [reporter name], for World News Tonight.`,
    transcriptZh: `来自十几个国家的贸易谈判代表在表现出进展和挫折迹象中结束了今天的又一轮谈判。谈判旨在为现代经济更新贸易规则，处理从数字贸易到环境标准的问题。

已经持续两年的谈判涉及一些世界最大的经济体。目标是就一系列贸易相关议题建立共同规则并降低某些部门的壁垒。然而，重大议题上的分歧减缓了进展并引发了关于能否达成全面协议的质疑。

一个主要分歧点是数字贸易。谈判代表正在试图平衡数据自由流动与对隐私、安全和政府监管的合理关切。不同国家采取了不同方法，找到共同点很困难。一些国家希望对数据本地化要求有强有力的规则，而其他国家认为这些要求对于保护公民至关重要。

环境标准是另一个有争议的领域。几个国家正推动贸易协议包括可执行的环境条款，包括应对气候变化和保护生物多样性的措施。其他国家对使用贸易协议实现环境目标持怀疑态度，认为环境问题应在专门论坛上处理。

补贴，特别是对渔业和农业等行业的补贴，也在谈判中。一些国家对国内产业提供大量补贴，其他国家将其视为不公平竞争。挑战在于就什么构成可接受的补贴以及应适用什么纪律达成一致。

尽管有困难，谈判代表对一些领域的进展表达了谨慎乐观。关于服务贸易和投资保护的共同规则似乎更接近达成。关于中小企业的讨论也已取得进展，对帮助这些企业参与国际贸易的措施有广泛支持。

商业界在整个谈判过程中一直直言不讳。代表技术、制造、农业和服务的行业组织都已提交提案。一些行业担心新规则可能对他们不利，而其他行业则看到了扩大市场准入的机会。大多数人一致认为需要更新的贸易规则，即使他们不同意具体内容。

在正式谈判之外，更广泛的地缘政治紧张局势正在影响会谈。贸易越来越多地被用作外交政策的工具，各国对与贸易无关的争端以关税和其他措施作出反应。这一趋势使谈判复杂化，因为各国对可能对他们不利的让步保持警惕。

下一轮会谈定于下个月举行。谈判代表说他们希望在至少一些有争议的问题上取得实质性进展。有交付成果的压力，特别是对受不确定性影响的行业和工人。然而，失败的风险仍然存在。

分析人士指出，当前的谈判是在许多国家对贸易自由化支持下降的背景下进行的。政治家面临来自受全球化伤害的选区的压力，即使企业和消费者从贸易中受益。找到前进的道路需要平衡这些相互竞争的利益。

报道经济，我是[记者姓名]，为今晚世界新闻报道。`,
    segments: [
      { id: 's1', text: 'Trade talks aim to update rules for the modern economy.', textZh: '贸易谈判旨在更新现代经济的规则。', startTime: 0, endTime: 80, words: ['Trade', 'talks', 'aim', 'to', 'update', 'rules', 'for', 'the', 'modern', 'economy'] },
      { id: 's2', text: 'Digital trade rules balance data flow and privacy.', textZh: '数字贸易规则平衡数据流动和隐私。', startTime: 80, endTime: 190, words: ['Digital', 'trade', 'rules', 'balance', 'data', 'flow', 'and', 'privacy'] },
      { id: 's3', text: 'Subsidies are a contested issue.', textZh: '补贴是一个有争议的问题。', startTime: 190, endTime: 290, words: ['Subsidies', 'are', 'a', 'contested', 'issue'] },
      { id: 's4', text: 'Geopolitical tensions complicate trade talks.', textZh: '地缘政治紧张使贸易谈判复杂化。', startTime: 290, endTime: 420, words: ['Geopolitical', 'tensions', 'complicate', 'trade', 'talks'] },
    ],
    questions: [
      { id: 'q1', question: 'How long have the trade negotiations been ongoing?', questionZh: '贸易谈判已持续多久？', options: ['6 months', '1 year', '2 years', '5 years'], optionsZh: ['6个月', '1年', '2年', '5年'], correctAnswer: 2, explanation: 'The talks have been ongoing for two years.', explanationZh: '会谈已持续两年。' },
      { id: 'q2', question: 'What is one major sticking point?', questionZh: '一个主要分歧点是什么？', options: ['Currency', 'Digital trade', 'Currency rates', 'Tourism'], optionsZh: ['货币', '数字贸易', '汇率', '旅游'], correctAnswer: 1, explanation: 'Digital trade rules balancing data flow and privacy are a major sticking point.', explanationZh: '平衡数据流动和隐私的数字贸易规则是一个主要分歧点。' },
      { id: 'q3', question: 'When is the next round of talks scheduled?', questionZh: '下一轮会谈定于何时？', options: ['Next week', 'Next month', 'In 6 months', 'Next year'], optionsZh: ['下周', '下个月', '6个月后', '明年'], correctAnswer: 1, explanation: 'The next round of talks is scheduled for next month.', explanationZh: '下一轮会谈定于下个月举行。' },
    ],
    vocabulary: [
      { word: 'sticking', meaning: '卡住' },
      { word: 'subsidy', meaning: '补贴' },
      { word: 'liberalization', meaning: '自由化' },
      { word: 'tariff', meaning: '关税' },
      { word: 'constituency', meaning: '选区' },
    ],
  },
  {
    id: 'nb7-010',
    title: 'Historic Space Mission Launches to Asteroid',
    titleZh: '历史性太空任务发射前往小行星',
    level: 'intermediate',
    duration: 490,
    category: 'news',
    categoryZh: '新闻广播',
    transcript: `A historic space mission launched successfully today as a spacecraft began its journey to a distant asteroid. The mission, the first of its kind, aims to collect samples from an asteroid that orbits far from Earth and return them for study.

The launch took place on schedule from a spaceport, drawing thousands of spectators despite the early morning hour. The spacecraft, mounted atop a heavy-lift rocket, separated from the booster successfully and began its multi-year journey through the inner solar system. Engineers confirmed all systems were operating normally shortly after launch.

The target asteroid is of particular scientific interest because it is believed to contain materials unchanged since the formation of the solar system more than four billion years ago. Studying these materials could provide insights into the conditions that existed when the planets were forming and possibly into the origins of water and organic molecules on Earth.

The mission is technically challenging. The asteroid is millions of kilometers away, and the spacecraft will need to perform complex maneuvers to rendezvous with it. Once there, the spacecraft will spend months studying the asteroid before attempting the sample collection. The collected samples will be sealed in a special container for the long journey home.

Sample return missions are among the most ambitious undertakings in space exploration. Unlike missions that study objects remotely or land and analyze in place, sample return missions bring material back to Earth, where it can be studied with the full range of laboratory equipment. Past sample return missions, including those from the Moon and a comet, have produced major scientific discoveries.

The mission is expected to take several years to complete. The outbound journey alone will last more than two years, with the return trip taking similar time. The total mission duration is estimated at seven years, depending on the specific trajectory chosen.

The mission has international cooperation as well. While led by one space agency, several partner agencies have contributed instruments and will participate in analyzing the returned samples. International collaboration in space science has become increasingly common, with partners pooling resources and expertise.

The cost of the mission is substantial, in the billions of dollars. Supporters argue that the scientific return justifies the investment. Critics question whether robotic sample returns are the best use of limited space budgets, particularly when other missions might address more immediate concerns like climate monitoring.

Public interest in the mission is expected to build as the spacecraft approaches the asteroid. Updates will be provided regularly, and there are plans for public engagement activities as the sample collection and return occur. The mission represents the kind of ambitious exploration that has long inspired interest in space.

The success of today's launch marks the beginning of what promises to be a remarkable scientific adventure. Scientists around the world will be watching the mission's progress with great anticipation. Reporting on space, this is [reporter name], for World News Tonight.`,
    transcriptZh: `一项历史性太空任务今天成功发射，一艘航天器开始前往遥远小行星的旅程。该任务是其类型中的第一个，旨在从一颗远离地球运行的小行星收集样本并将其返回供研究。

发射按计划在航天发射场进行，尽管是清晨，仍吸引了数千名观众。航天器安装在重型运载火箭顶部，成功与助推器分离，开始了穿越内太阳系的多年旅程。工程师在发射后不久确认所有系统运行正常。

目标小行星具有特别的科学意义，因为据信它含有自四十多亿年前太阳系形成以来未发生变化的物质。研究这些物质可以提供关于行星形成时存在的条件的见解，以及可能关于地球上水和有机分子的起源。

该任务在技术上具有挑战性。小行星在数百万公里之外，航天器将需要执行复杂的机动才能与它会合。一旦到达，航天器将花费数月时间研究小行星，然后尝试收集样本。收集的样本将被密封在一个特殊容器中进行漫长的返程。

样本返回任务是太空探索中最雄心勃勃的事业之一。与远程研究物体或登陆原地分析的任务不同，样本返回任务将物质带回地球，在那里可以用全套实验室设备进行研究。过去的样本返回任务，包括来自月球和彗星的任务，已经产生了重大科学发现。

该任务预计将需要数年才能完成。单是出发的旅程将持续两年以上，返回旅程需要类似的时间。整个任务的持续时间估计为七年，取决于所选择的具体轨迹。

该任务也具有国际合作性质。虽然由一个空间机构领导，但几个合作伙伴机构已贡献了仪器并将参与分析返回的样本。太空科学的国际合作已变得越来越普遍，合作伙伴汇集资源和专业知识。

该任务的成本是巨大的，达数十亿美元。支持者认为科学回报证明了投资的合理性。批评者质疑机器人样本返回是否是有限太空预算的最佳使用，特别是当其他任务可能解决更紧迫的问题如气候监测时。

随着航天器接近小行星，公众对该任务的兴趣预计会增加。将定期提供更新，并计划在样本收集和返回时进行公众参与活动。该任务代表了长期以来一直激励人们对太空兴趣的那种雄心勃勃的探索。

今天发射的成功标志着一段必将非凡的科学冒险的开始。世界各地的科学家将以极大期待关注任务的进展。报道太空，我是[记者姓名]，为今晚世界新闻报道。`,
    segments: [
      { id: 's1', text: 'A spacecraft launched to collect asteroid samples.', textZh: '一艘航天器发射去收集小行星样本。', startTime: 0, endTime: 70, words: ['A', 'spacecraft', 'launched', 'to', 'collect', 'asteroid', 'samples'] },
      { id: 's2', text: 'The asteroid may contain materials from the solar system\'s birth.', textZh: '小行星可能含有太阳系诞生时的物质。', startTime: 70, endTime: 180, words: ['The', 'asteroid', 'may', 'contain', 'materials', 'from', 'the', 'solar', 'systems', 'birth'] },
      { id: 's3', text: 'The mission will take about seven years.', textZh: '该任务将需要大约七年。', startTime: 180, endTime: 290, words: ['The', 'mission', 'will', 'take', 'about', 'seven', 'years'] },
      { id: 's4', text: 'Several agencies collaborate internationally.', textZh: '几个机构进行国际合作。', startTime: 290, endTime: 420, words: ['Several', 'agencies', 'collaborate', 'internationally'] },
    ],
    questions: [
      { id: 'q1', question: 'What is special about the target asteroid?', questionZh: '目标小行星特别之处是什么？', options: ['It orbits near Earth', 'It contains materials unchanged since solar system formation', 'It is the largest asteroid', 'It is on collision course'], optionsZh: ['在地球附近运行', '含有自太阳系形成以来未变化的物质', '是最大的小行星', '处于碰撞轨道'], correctAnswer: 1, explanation: 'It contains materials unchanged since the solar system formed over 4 billion years ago.', explanationZh: '它含有自四十多亿年前太阳系形成以来未发生变化的物质。' },
      { id: 'q2', question: 'How long will the mission take?', questionZh: '任务将需要多长时间？', options: ['1 year', '3 years', '7 years', '15 years'], optionsZh: ['1年', '3年', '7年', '15年'], correctAnswer: 2, explanation: 'The total mission duration is estimated at seven years.', explanationZh: '整个任务的持续时间估计为七年。' },
      { id: 'q3', question: 'Why are sample return missions valuable?', questionZh: '为什么样本返回任务有价值？', options: ['They are cheap', 'Material can be studied with full lab equipment', 'They orbit close', 'They generate power'], optionsZh: ['成本低', '可以用全套实验室设备研究物质', '近距离运行', '产生电力'], correctAnswer: 1, explanation: 'Sample return allows material to be studied with full laboratory equipment on Earth.', explanationZh: '样本返回允许用地球上的全套实验室设备研究物质。' },
    ],
    vocabulary: [
      { word: 'rendezvous', meaning: '会合' },
      { word: 'asteroid', meaning: '小行星' },
      { word: 'trajectory', meaning: '轨迹' },
      { word: 'organic', meaning: '有机的' },
      { word: 'anticipation', meaning: '期待' },
    ],
  },
];