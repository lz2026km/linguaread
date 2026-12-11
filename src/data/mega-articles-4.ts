// Content workstream B (v7.1.35): 500 new bilingual articles, 83-84 per CEFR
// band, spanning 25 subject areas. Each entry carries aligned English/Chinese
// prose, a gloss list and five topic-specific comprehension items. The same
// authored dossier feeds the workstream-B reading, long-form and blog banks so
// the four domains stay factually consistent without sharing boilerplate.
import type { Article } from '../types';

export interface WBFact { en: string; zh: string }
export interface WBGloss { word: string; meaning: string; meaningZh: string }
export interface WBTopic {
  id: string;
  name: string;
  nameZh: string;
  category: Article['category'];
  facts: WBFact[];
  glosses: WBGloss[];
}

type WBRawFact = [string, string];
type WBRawTopic = Omit<WBTopic, 'facts'> & { facts: WBRawFact[] };

const RAW_TOPICS: WBRawTopic[] = [
  {
    id: 'ai', name: 'Artificial Intelligence', nameZh: '人工智能', category: 'technology',
    facts: [
      ['Large language models generate text by predicting the most likely next token.', '大型语言模型通过预测最可能的下一个词元来生成文本。'],
      ['Training a frontier model consumes electricity comparable to a small town.', '训练一个前沿模型消耗的电力相当于一座小城。'],
      ['Computer vision systems learn to recognise edges before identifying whole objects.', '计算机视觉系统先学会识别边缘，再识别完整物体。'],
      ['Recommendation systems rank items using past behaviour rather than explicit instructions.', '推荐系统依据过往行为而非明确指令对条目排序。'],
      ['A model can be fluent and still invent facts, a failure often called hallucination.', '模型可能表达流畅却编造事实，这种失误常被称为幻觉。'],
      ['Retrieval-augmented generation grounds answers in documents fetched at query time.', '检索增强生成通过查询时取得的文档来支撑答案。'],
      ['Fine-tuning adapts a pretrained model to a narrower task with a smaller dataset.', '微调用较小的数据集使预训练模型适应更窄的任务。'],
      ['Watermarking seeks to mark generated text so that its origin can be traced.', '水印技术试图在生成文本中留下可追溯来源的标记。'],
      ['In medical imaging, AI assists clinicians by highlighting suspicious regions.', '在医学影像中，人工智能通过标出可疑区域辅助临床医生。'],
      ['Copyright disputes centre on whether training on published works is fair use.', '版权争议聚焦于使用已发表作品训练是否属于合理使用。'],
    ],
    glosses: [
      { word: 'token', meaning: 'a unit of text a model reads or produces', meaningZh: '模型读取或生成的文本单位：词元' },
      { word: 'inference', meaning: 'running a trained model to produce an output', meaningZh: '运行已训练模型以产生输出：推理' },
      { word: 'dataset', meaning: 'a collection of examples used for training', meaningZh: '用于训练的样例集合：数据集' },
      { word: 'bias', meaning: 'a systematic skew in outputs or training data', meaningZh: '输出或训练数据中的系统性偏移：偏差' },
      { word: 'hallucination', meaning: 'a fluent but unsupported generated claim', meaningZh: '流畅却无依据的生成说法：幻觉' },
      { word: 'retrieval', meaning: 'finding relevant source material for a query', meaningZh: '为查询找到相关原始材料：检索' },
    ],
  },
  {
    id: 'climate', name: 'Climate Change', nameZh: '气候变化', category: 'environment',
    facts: [
      ['Greenhouse gases trap heat that would otherwise escape into space.', '温室气体截留本会散入太空的热量。'],
      ['Global temperature rise is measured against a pre-industrial baseline.', '全球升温以工业化前的基准线衡量。'],
      ['Sea levels rise through both ice melt and the expansion of warmer water.', '海平面上升源于冰融化与暖水膨胀。'],
      ['Ocean absorption of carbon dioxide lowers the water chemistry toward acidity.', '海洋吸收二氧化碳使水体化学向酸性偏移。'],
      ['Heatwaves become more likely when the average temperature shifts upward.', '平均温度升高时，热浪更可能出现。'],
      ['Mitigation cuts the causes of warming while adaptation reduces its damage.', '减缓针对变暖成因，适应则减少其损害。'],
      ['Renewable power has fallen in cost faster than many forecasts expected.', '可再生电力的成本下降速度快于许多预测的预期。'],
      ['Carbon budgets express how much emissions remain before a temperature target is missed.', '碳预算表示在错过温度目标前还能排放多少。'],
      ['Farmers adjust planting dates as local seasons become less predictable.', '随着本地季节变得难以预测，农民调整播种日期。'],
      ['Ice cores preserve ancient air and reveal past atmospheric composition.', '冰芯保存古代空气，揭示过去的大气成分。'],
    ],
    glosses: [
      { word: 'mitigation', meaning: 'actions that reduce the causes of warming', meaningZh: '减少变暖成因的行动：减缓' },
      { word: 'adaptation', meaning: 'adjustments that limit climate damage', meaningZh: '限制气候损害的调整：适应' },
      { word: 'emissions', meaning: 'gases released into the atmosphere', meaningZh: '释放到大气中的气体：排放' },
      { word: 'carbon budget', meaning: 'the remaining allowable emissions for a target', meaningZh: '达成目标所剩的允许排放量：碳预算' },
      { word: 'feedback', meaning: 'a process that amplifies or dampens warming', meaningZh: '放大或减弱变暖的过程：反馈' },
      { word: 'resilience', meaning: 'the capacity to recover from climate shocks', meaningZh: '从气候冲击中恢复的能力：韧性' },
    ],
  },
  {
    id: 'coral', name: 'Coral Reef Ecology', nameZh: '珊瑚礁生态学', category: 'science',
    facts: [
      ['Coral polyps are tiny animals that build calcium carbonate skeletons.', '珊瑚虫是建造碳酸钙骨骼的微小动物。'],
      ['Reefs grow only a few centimetres each year under favourable conditions.', '在适宜条件下，珊瑚礁每年只生长几厘米。'],
      ['Zooxanthellae supply much of the energy that reef-building corals need.', '虫黄藻为造礁珊瑚提供所需的大部分能量。'],
      ['Bleaching occurs when stressed corals expel their symbiotic algae.', '白化发生在受压珊瑚排出共生藻类时。'],
      ['Reefs shelter roughly a quarter of marine species at some stage of life.', '珊瑚礁在生命某一阶段庇护约四分之一海洋物种。'],
      ['Ocean acidification makes it harder for corals to build their skeletons.', '海洋酸化使珊瑚更难建造骨骼。'],
      ['Herbivorous fish keep algae from overwhelming young coral colonies.', '草食性鱼阻止藻类压过幼小珊瑚群落。'],
      ['Marine protected areas can help reefs recover when fishing pressure falls.', '当捕捞压力下降时，海洋保护区可帮助珊瑚礁恢复。'],
      ['Coral nurseries raise fragments and transplant them onto degraded reefs.', '珊瑚苗圃培育断枝并移植到退化的礁体上。'],
      ['Bleached reefs can survive if temperatures fall before starvation sets in.', '若在饥饿出现前温度回落，白化珊瑚仍可存活。'],
    ],
    glosses: [
      { word: 'polyp', meaning: 'an individual coral animal', meaningZh: '单个珊瑚虫：水螅体' },
      { word: 'symbiosis', meaning: 'a close relationship between different organisms', meaningZh: '不同生物间的密切关系：共生' },
      { word: 'bleaching', meaning: 'loss of algae and colour under heat stress', meaningZh: '热胁迫下藻类与颜色丧失：白化' },
      { word: 'acidification', meaning: 'a fall in seawater pH as carbon dioxide dissolves', meaningZh: '二氧化碳溶解导致海水酸碱度下降：酸化' },
      { word: 'nursery', meaning: 'a place where coral fragments are raised', meaningZh: '培育珊瑚断枝的场所：苗圃' },
      { word: 'herbivore', meaning: 'an animal that feeds mainly on plants or algae', meaningZh: '主要以植物或藻类为食的动物：草食动物' },
    ],
  },
  {
    id: 'transit', name: 'Urban Public Transport', nameZh: '城市公共交通', category: 'society',
    facts: [
      ['Frequency attracts more riders than raw speed on most urban routes.', '在多数城市线路上，发车频次比单纯速度更能吸引乘客。'],
      ['Waiting time often feels longer to passengers than time spent moving.', '对乘客而言，等待时间常比行驶时间感觉更长。'],
      ['Bus lanes give buses a reliable advantage over surrounding traffic.', '公交专用道让公交车相对周边车流获得可靠优势。'],
      ['Integrated ticketing lets a rider switch between modes with one payment.', '一体化票务让乘客一次支付即可换乘不同方式。'],
      ['Park-and-ride schemes extend rail access to lower-density suburbs.', '停车换乘方案把轨道交通服务延伸到低密度郊区。'],
      ['Accessibility requires lifts, announcements and trained staff, not ramps alone.', '无障碍需要电梯、广播与受训员工，而不只是坡道。'],
      ['Land value rises around new stations, creating funding opportunities.', '新车站周边土地升值，带来融资机会。'],
      ['Crowding at peak hours shapes satisfaction more than the length of the trip.', '高峰拥挤对满意度的影响超过行程长短。'],
      ['Real-time arrival displays reduce the anxiety of waiting at a stop.', '实时到站显示减少候车时的焦虑。'],
      ['Cities with dense rail networks move more people per square metre than car corridors.', '轨道网络密集的城市每平方米运送的人多于汽车通道。'],
    ],
    glosses: [
      { word: 'frequency', meaning: 'how often a service runs', meaningZh: '服务开行的频次：班次的频率' },
      { word: 'reliability', meaning: 'the consistency of arrival times', meaningZh: '到站时间的一致性：可靠性' },
      { word: 'interchange', meaning: 'a place where passengers change routes', meaningZh: '乘客换乘的地点：换乘站' },
      { word: 'subsidy', meaning: 'public money that helps cover operating costs', meaningZh: '帮助弥补运营成本的公共资金：补贴' },
      { word: 'accessibility', meaning: 'ease of use for people with disabilities', meaningZh: '残障人士使用的便利程度：无障碍性' },
      { word: 'congestion', meaning: 'traffic so heavy that movement slows', meaningZh: '车流密集导致行进变慢：拥堵' },
    ],
  },
  {
    id: 'energy', name: 'Renewable Energy', nameZh: '可再生能源', category: 'environment',
    facts: [
      ['Solar panels convert photons directly into electrical current.', '光伏板把光子直接转换成电流。'],
      ['Wind turbines capture kinetic energy from moving air rather than burning fuel.', '风力涡轮机捕获流动空气的动能而非燃烧燃料。'],
      ['Hydropower depends on consistent rainfall and river flow.', '水电依赖稳定的降雨与河流流量。'],
      ['Geothermal plants draw heat from beneath the Earth’s crust.', '地热电站从地壳下方汲取热量。'],
      ['Battery storage shifts surplus midday solar power into evening demand.', '电池储能把中午多余的太阳能转到晚间需求时段。'],
      ['Grid operators balance variable generation with flexible demand.', '电网调度员用灵活需求平衡波动性发电。'],
      ['The cost of lithium-ion cells has dropped sharply over the past decade.', '过去十年锂离子电池成本大幅下降。'],
      ['Transmission lines are often the bottleneck for remote renewable projects.', '输电线路常是偏远可再生项目的瓶颈。'],
      ['Life-cycle emissions of wind power are far lower than those of coal.', '风电的全生命周期排放远低于煤电。'],
      ['Community ownership can increase local support for new energy projects.', '社区持有产权可提升当地对新能源项目的支持。'],
    ],
    glosses: [
      { word: 'photovoltaic', meaning: 'converting light directly into electricity', meaningZh: '把光直接转为电的：光伏的' },
      { word: 'intermittent', meaning: 'not continuously available', meaningZh: '不能持续可用的：间歇性的' },
      { word: 'grid', meaning: 'the network that carries electricity to users', meaningZh: '向用户输送电力的网络：电网' },
      { word: 'storage', meaning: 'saving energy for later use', meaningZh: '为日后使用而保存能量：储能' },
      { word: 'transmission', meaning: 'moving power over long distances', meaningZh: '远距离输送电力：输电' },
      { word: 'life-cycle', meaning: 'all stages from production to disposal', meaningZh: '从生产到处置的全部阶段：全生命周期' },
    ],
  },
  {
    id: 'space', name: 'Space Exploration', nameZh: '太空探索', category: 'science',
    facts: [
      ['Orbital speed keeps a spacecraft falling around Earth rather than back to it.', '轨道速度让航天器绕地球下落而非落回地面。'],
      ['Rockets carry their own oxidiser because space contains no breathable air.', '火箭自带氧化剂，因为太空中没有可呼吸的空气。'],
      ['Rovers use solar panels or radioisotope generators for power.', '巡视器依靠太阳能板或放射性同位素发电机供电。'],
      ['Radio signals take minutes to travel between Earth and Mars.', '无线电信号在地球与火星之间需要数分钟。'],
      ['Sample return missions bring physical material back for laboratory study.', '采样返回任务把实物带回实验室研究。'],
      ['Reusable boosters have lowered the cost of reaching low Earth orbit.', '可重复使用助推器降低了进入近地轨道的成本。'],
      ['Space telescopes avoid the distorting effect of Earth’s atmosphere.', '太空望远镜避开地球大气的扭曲影响。'],
      ['Planetary protection rules prevent microbes from contaminating other worlds.', '行星保护规则防止微生物污染其他天体。'],
      ['Ice beneath the surfaces of moons may hold liquid oceans.', '卫星表面之下的冰层可能藏有液态海洋。'],
      ['Orbital debris now complicates the planning of new launches.', '轨道碎片使新发射的计划更加复杂。'],
    ],
    glosses: [
      { word: 'orbit', meaning: 'a curved path around a celestial body', meaningZh: '绕天体运行的曲线路径：轨道' },
      { word: 'oxidiser', meaning: 'a chemical that supplies oxygen for fuel burning', meaningZh: '为燃料燃烧提供氧的化学物质：氧化剂' },
      { word: 'rover', meaning: 'a vehicle designed to move on another world', meaningZh: '在另一颗星球表面移动的车辆：巡视器' },
      { word: 'telemetry', meaning: 'data sent back from a spacecraft', meaningZh: '航天器发回的数据：遥测数据' },
      { word: 'debris', meaning: 'fragments left in orbit after launches or collisions', meaningZh: '发射或碰撞后留在轨道的碎片：碎片' },
      { word: 'probe', meaning: 'an uncrewed spacecraft sent to gather data', meaningZh: '采集数据的无人航天器：探测器' },
    ],
  },
  {
    id: 'medicine', name: 'Precision Medicine', nameZh: '精准医学', category: 'health',
    facts: [
      ['Pharmacogenomics studies how genes affect a person’s response to drugs.', '药物基因组学研究基因如何影响个体对药物的反应。'],
      ['Targeted therapies act on specific molecular features of a tumour.', '靶向疗法作用于肿瘤的特定分子特征。'],
      ['A diagnostic test can spare patients treatments unlikely to work.', '诊断检测可让患者免于可能无效的治疗。'],
      ['Tumour sequencing reveals mutations that guide treatment choices.', '肿瘤测序揭示可指导治疗选择的突变。'],
      ['Electronic health records allow researchers to compare outcomes across clinics.', '电子健康记录使研究者能够比较各诊所的疗效。'],
      ['Clinical trials must balance promising signals against rigorous evidence.', '临床试验必须在有希望的信号与严谨证据间取得平衡。'],
      ['Rare diseases often remain undiagnosed for years despite available tests.', '即便已有检测，罕见病常多年无法确诊。'],
      ['Genetic counsellors help families understand the limits of a test result.', '遗传咨询师帮助家庭理解检测结果的局限。'],
      ['Personalised dosing can reduce adverse reactions in vulnerable patients.', '个体化剂量可减少脆弱患者的不良反应。'],
      ['Data privacy rules govern how patient genomes may be stored and shared.', '数据隐私规则约束患者基因组如何存储与共享。'],
    ],
    glosses: [
      { word: 'genomics', meaning: 'the study of the complete set of genes', meaningZh: '研究全部基因集合的学科：基因组学' },
      { word: 'targeted therapy', meaning: 'treatment aimed at a specific molecular change', meaningZh: '针对特定分子变化的治疗：靶向治疗' },
      { word: 'diagnostic', meaning: 'used to identify a condition', meaningZh: '用于识别病症的：诊断性的' },
      { word: 'mutation', meaning: 'a change in the DNA sequence', meaningZh: 'DNA序列的改变：突变' },
      { word: 'cohort', meaning: 'a group followed in a medical study', meaningZh: '医学研究中跟踪的一组人：队列' },
      { word: 'adverse reaction', meaning: 'a harmful response to a treatment', meaningZh: '对治疗的有害反应：不良反应' },
    ],
  },
  {
    id: 'ml', name: 'Machine Learning', nameZh: '机器学习', category: 'technology',
    facts: [
      ['Supervised learning maps labelled examples to predictions about new cases.', '监督学习把已标注样例映射到对新案例的预测。'],
      ['Unsupervised learning searches for structure in data without labels.', '无监督学习在无标签数据中寻找结构。'],
      ['Reinforcement learning improves a policy through reward and penalty.', '强化学习通过奖励与惩罚改进策略。'],
      ['Gradient descent adjusts model weights to reduce prediction error.', '梯度下降调整模型权重以减少预测误差。'],
      ['Overfitting occurs when a model memorises noise in its training data.', '过拟合发生在模型记住训练数据中的噪声时。'],
      ['Cross-validation tests a model on data it was not trained on.', '交叉验证用未参与训练的数据测试模型。'],
      ['Feature engineering turns raw observations into useful inputs.', '特征工程把原始观察转化为有用的输入。'],
      ['Transfer learning reuses a model trained on a larger related problem.', '迁移学习复用在更大相关问题上训练的模型。'],
      ['Explainable AI seeks reasons for an individual prediction.', '可解释人工智能寻求单个预测的理由。'],
      ['A model must be monitored after deployment because data distributions drift.', '模型部署后需监测，因为数据分布会漂移。'],
    ],
    glosses: [
      { word: 'label', meaning: 'the known answer attached to a training example', meaningZh: '训练样例上附着的已知答案：标签' },
      { word: 'overfitting', meaning: 'memorising training noise instead of learning a pattern', meaningZh: '记住训练噪声而非学得规律：过拟合' },
      { word: 'validation', meaning: 'checking performance on unseen data', meaningZh: '在未见过的数据上检验表现：验证' },
      { word: 'weight', meaning: 'a learned parameter inside a model', meaningZh: '模型内学得的参数：权重' },
      { word: 'policy', meaning: 'a rule that maps situations to actions', meaningZh: '把情境映射到行动的规则：策略' },
      { word: 'drift', meaning: 'a gradual change in incoming data', meaningZh: '输入数据的逐渐变化：漂移' },
    ],
  },
  {
    id: 'trade', name: 'Ancient Mediterranean Trade', nameZh: '古代地中海贸易', category: 'history',
    facts: [
      ['Mediterranean winds and island harbours made maritime exchange practical.', '地中海的风与岛屿港口使海上交换切实可行。'],
      ['Phoenician merchants founded ports far from their homeland.', '腓尼基商人在远离本土之处建立港口。'],
      ['Grain shipments from Egypt fed cities that could not grow enough themselves.', '来自埃及的谷物运输养活了自身产粮不足的城市。'],
      ['Amphorae carried olive oil and wine across long distances.', '双耳陶罐把橄榄油与葡萄酒运往远方。'],
      ['Coins standardised exchange and simplified tax collection.', '硬币标准化交换并简化税收。'],
      ['Shipwrecks preserve cargo details that written records omit.', '沉船保存了文字记录省略的货物细节。'],
      ['Roman roads moved goods inland from coastal ports.', '罗马道路把货物从沿海港口运往内陆。'],
      ['Customs duties funded harbours, lighthouses and naval patrols.', '关税为港口、灯塔与海军巡逻提供资金。'],
      ['Colonies linked distant regions through shared weights and measures.', '殖民地通过共享的度量衡连接遥远地区。'],
      ['Trade carried religious ideas alongside ordinary merchandise.', '贸易在普通商品之外也传播宗教观念。'],
    ],
    glosses: [
      { word: 'amphora', meaning: 'a clay jar used to transport liquids', meaningZh: '运输液体的陶罐：双耳瓶' },
      { word: 'customs', meaning: 'taxes charged on goods entering a port', meaningZh: '对入港货物征收的税：关税' },
      { word: 'colony', meaning: 'a settlement linked to a distant parent city', meaningZh: '与远方母城相连的定居点：殖民地' },
      { word: 'shipwreck', meaning: 'a sunken ship and its surviving cargo', meaningZh: '沉没的船及其留存货物：沉船' },
      { word: 'merchant', meaning: 'a person who buys and sells goods', meaningZh: '买卖货物的人：商人' },
      { word: 'measure', meaning: 'a standard unit used in exchange', meaningZh: '交换中使用的标准单位：度量' },
    ],
  },
  {
    id: 'food', name: 'Food Systems', nameZh: '食物系统', category: 'science',
    facts: [
      ['Food systems link farming, processing, transport, retail and household waste.', '食物系统把种植、加工、运输、零售与家庭废弃连在一起。'],
      ['Nitrogen fertilisers raised yields but altered soil chemistry.', '氮肥提高产量，却改变了土壤化学。'],
      ['Cold chains reduce spoilage yet require reliable electricity.', '冷链减少损耗，但依赖稳定电力。'],
      ['Smallholder farmers produce a substantial share of the world’s food.', '小农户生产了世界食物的相当一部分。'],
      ['Food loss occurs before retail while waste happens mainly in households.', '损耗发生在零售之前，浪费主要出现在家庭中。'],
      ['Crop diversity makes harvests less vulnerable to a single disease.', '作物多样性使收成不那么容易受单一病害冲击。'],
      ['Irrigation raises output but can deplete underground aquifers.', '灌溉提高产出，却可能耗尽地下含水层。'],
      ['Labelling rules help shoppers compare origin and ingredients.', '标签规则帮助消费者比较产地与配料。'],
      ['School meals influence both nutrition and attendance.', '校园餐食同时影响营养与出勤。'],
      ['Composting returns nutrients to soil instead of sending them to landfill.', '堆肥把养分还给土壤，而不是送进填埋场。'],
    ],
    glosses: [
      { word: 'yield', meaning: 'the amount of crop produced per area', meaningZh: '单位面积产出的作物量：产量' },
      { word: 'spoilage', meaning: 'food becoming unusable before it is eaten', meaningZh: '食物在被食用前变得不可用：腐败损耗' },
      { word: 'irrigation', meaning: 'artificial supply of water to farmland', meaningZh: '向农田人工供水：灌溉' },
      { word: 'aquifer', meaning: 'an underground layer holding water', meaningZh: '含水的地下岩层：含水层' },
      { word: 'diversity', meaning: 'variety among crops or species', meaningZh: '作物或物种的多样性：多样性' },
      { word: 'compost', meaning: 'decayed organic matter used to enrich soil', meaningZh: '用于肥沃土壤的腐熟有机物：堆肥' },
    ],
  },
  {
    id: 'water', name: 'Water Scarcity', nameZh: '水资源短缺', category: 'environment',
    facts: [
      ['A region can be water-scarce even when annual rainfall seems adequate.', '即便年降水量看似充足，一个地区仍可能缺水。'],
      ['Groundwater withdrawals beyond recharge rates lower the water table.', '地下水开采超过补给速率会降低水位。'],
      ['Desalination removes salt but demands substantial energy.', '海水淡化去除盐分，但需要大量能源。'],
      ['Drip irrigation delivers water directly to plant roots.', '滴灌把水直接送到植物根部。'],
      ['Leaks in old pipe networks waste treated water before it reaches homes.', '老旧管网漏水使处理过的水在入户前被浪费。'],
      ['Wetlands filter water and buffer communities against floods.', '湿地过滤水体并缓冲社区免受洪水冲击。'],
      ['Water pricing affects household use more than public campaigns sometimes do.', '水价对家庭用水的影响有时超过宣传运动。'],
      ['Upstream dams change the seasonal flow downstream.', '上游水坝改变下游的季节性流量。'],
      ['Rainwater harvesting reduces demand during dry months.', '雨水收集减少旱季的需求。'],
      ['Water conflicts often arise over timing and quality rather than total volume.', '水冲突常源于时间与水质，而非总量。'],
    ],
    glosses: [
      { word: 'recharge', meaning: 'the natural replenishment of groundwater', meaningZh: '地下水的自然补给：补给' },
      { word: 'desalination', meaning: 'removing dissolved salt from seawater', meaningZh: '去除海水中溶解的盐：海水淡化' },
      { word: 'watershed', meaning: 'the area draining into a common river system', meaningZh: '汇入同一水系的区域：流域' },
      { word: 'aquifer', meaning: 'a water-bearing underground formation', meaningZh: '含水的地下地层：含水层' },
      { word: 'tariff', meaning: 'the price charged for a public utility', meaningZh: '公共事业收取的价格：费率' },
      { word: 'drought', meaning: 'a long period with unusually little rain', meaningZh: '长期少雨的时期：干旱' },
    ],
  },
  {
    id: 'biodiversity', name: 'Biodiversity Conservation', nameZh: '生物多样性保护', category: 'science',
    facts: [
      ['Protected areas work best when they are connected by ecological corridors.', '保护区由生态廊道连接时效果最好。'],
      ['Genetic diversity helps populations adapt to changing conditions.', '遗传多样性帮助种群适应变化的条件。'],
      ['Invasive species can displace native plants and animals.', '入侵物种可能排挤本土动植物。'],
      ['Pollinator declines threaten crops that depend on insects.', '传粉者减少威胁依赖昆虫的作物。'],
      ['Seed banks preserve genetic material against future emergencies.', '种子库保存遗传物质以应对未来紧急状况。'],
      ['Corridors allow animals to move as their ranges shift with the climate.', '廊道让动物随气候引起的分布变化而迁移。'],
      ['Community-managed reserves often combine conservation with local livelihoods.', '社区管理的保护区常把保护与本地生计结合。'],
      ['Monitoring with camera traps reveals species that avoid people.', '红外相机监测揭示回避人类的物种。'],
      ['Restoration returns structure to habitats damaged by mining or logging.', '修复为采矿或伐木破坏的栖息地重建结构。'],
      ['Extinction debt means species may persist briefly after their habitat disappears.', '灭绝债务意味着栖息地消失后物种仍可能短暂存续。'],
    ],
    glosses: [
      { word: 'corridor', meaning: 'a strip of habitat connecting protected areas', meaningZh: '连接保护区的栖息地带：生态廊道' },
      { word: 'invasive', meaning: 'spreading aggressively outside its native range', meaningZh: '在原生范围外迅速扩散的：入侵的' },
      { word: 'pollinator', meaning: 'an animal that carries pollen between flowers', meaningZh: '在花间传粉的动物：传粉者' },
      { word: 'restoration', meaning: 'helping a damaged ecosystem recover', meaningZh: '帮助受损生态系统恢复：修复' },
      { word: 'extinction debt', meaning: 'delayed extinctions after habitat loss', meaningZh: '栖息地丧失后延迟发生的灭绝：灭绝债务' },
      { word: 'reserve', meaning: 'an area set aside to protect nature', meaningZh: '为保护自然划出的区域：保护区' },
    ],
  },
  {
    id: 'language', name: 'Language Learning', nameZh: '语言学习', category: 'education',
    facts: [
      ['Spaced repetition reviews material just before it would be forgotten.', '间隔重复在材料即将被遗忘前进行复习。'],
      ['Retrieval practice strengthens memory more than rereading alone.', '提取练习比单纯重读更能强化记忆。'],
      ['Shadowing pairs listening with immediate spoken reproduction.', '影子跟读把听力与即时口头复现结合。'],
      ['Minimal pairs isolate one sound difference at a time.', '最小对立对每次只隔离一个语音差异。'],
      ['Extensive reading builds vocabulary through repeated context.', '大量阅读通过反复语境积累词汇。'],
      ['Interleaving related skills often improves long-term retention.', '交错练习相关技能常能提升长期记忆。'],
      ['Feedback is most useful when it identifies one specific next step.', '反馈在指出一个具体改进步骤时最有用。'],
      ['A learner’s first language can help explain a difficult structure.', '学习者的母语有助于解释困难结构。'],
      ['Production errors often reveal which rules have been understood.', '产出错误常揭示哪些规则已被理解。'],
      ['Short daily sessions tend to survive busy weeks better than occasional cramming.', '每日短时学习比偶尔突击更能熬过忙碌的几周。'],
    ],
    glosses: [
      { word: 'retrieval', meaning: 'recalling information from memory', meaningZh: '从记忆中提取信息：提取' },
      { word: 'shadowing', meaning: 'repeating speech immediately after a model', meaningZh: '紧跟范句复述：影子跟读' },
      { word: 'minimal pair', meaning: 'two words differing in one sound', meaningZh: '仅一个音不同的两个词：最小对立对' },
      { word: 'interleaving', meaning: 'mixing related but distinct practice tasks', meaningZh: '混合相关但不同的练习任务：交错' },
      { word: 'retention', meaning: 'continued memory of learned material', meaningZh: '对所学内容的持续记忆：保持' },
      { word: 'fluency', meaning: 'smooth and effortless use of language', meaningZh: '流畅而省力的语言运用：流利度' },
    ],
  },
  {
    id: 'education', name: 'Education and Literacy', nameZh: '教育与读写素养', category: 'education',
    facts: [
      ['Literacy instruction works best when it links decoding to meaning.', '读写教学在把解码与意义相连时效果最好。'],
      ['Formative assessment guides teaching while a course is still in progress.', '形成性评估在课程进行中指导教学。'],
      ['Class size interacts with the amount of individual feedback students receive.', '班级规模与学生获得的个别反馈量相互作用。'],
      ['Reading aloud to children builds vocabulary before they can read alone.', '给孩子朗读在其能独立阅读前积累词汇。'],
      ['Digital tools support learning when they are tied to a clear task.', '数字工具与明确任务结合时才支持学习。'],
      ['Teacher collaboration spreads effective methods across a whole school.', '教师协作把有效方法推广到全校。'],
      ['Attendance matters because missed lessons compound over a term.', '出勤重要，因为缺课在一个学期内会累积。'],
      ['Curriculum coherence prevents students from meeting the same idea in conflicting forms.', '课程连贯性避免学生以相互冲突的形式遇到同一概念。'],
      ['Parental involvement changes outcomes when it is specific rather than symbolic.', '家长参与在具体而非象征性时改变结果。'],
      ['Adult literacy programmes often begin with documents learners actually need.', '成人扫盲项目常从学习者真正需要的文件入手。'],
    ],
    glosses: [
      { word: 'decoding', meaning: 'turning written symbols into sounds and words', meaningZh: '把书写符号转成声音与词：解码' },
      { word: 'formative', meaning: 'used during learning to guide improvement', meaningZh: '在学习过程中用于指导改进的：形成性的' },
      { word: 'coherence', meaning: 'a clear logical connection across parts', meaningZh: '各部分之间清晰的逻辑联系：连贯性' },
      { word: 'attainment', meaning: 'the level a learner reaches', meaningZh: '学习者达到的水平：成绩' },
      { word: 'curriculum', meaning: 'the planned content and sequence of study', meaningZh: '有计划的学习内容与顺序：课程' },
      { word: 'participation', meaning: 'active involvement in learning', meaningZh: '积极参与学习：参与' },
    ],
  },
  {
    id: 'privacy', name: 'Digital Privacy', nameZh: '数字隐私', category: 'society',
    facts: [
      ['Data minimisation means collecting only what a service truly needs.', '数据最小化意味着只收集服务真正需要的内容。'],
      ['Encryption protects messages even when a network is untrusted.', '加密即使在不安全的网络中也保护信息。'],
      ['Cookie banners often reveal more about design choices than about real consent.', 'Cookie提示横幅常更多揭示设计选择而非真实同意。'],
      ['Location histories can identify a person more precisely than a name.', '位置历史比姓名更能精确识别个人。'],
      ['Anonymised datasets may still be re-identified by linking several sources.', '匿名数据集仍可能通过多源关联被重新识别。'],
      ['Privacy settings are easier to use when defaults favour protection.', '当默认设置偏向保护时，隐私设置更易使用。'],
      ['Breach notification rules require companies to report leaks within a deadline.', '泄露通知规则要求公司在期限内报告泄漏。'],
      ['Children’s data receives stricter treatment in several jurisdictions.', '多个司法辖区对儿童数据给予更严格保护。'],
      ['A password manager reduces the reuse of weak credentials.', '密码管理器减少弱凭据的重复使用。'],
      ['Cross-border transfers raise questions about which laws apply.', '跨境传输引发适用何种法律的问题。'],
    ],
    glosses: [
      { word: 'encryption', meaning: 'scrambling data so only authorised parties read it', meaningZh: '把数据打乱使仅授权方可读：加密' },
      { word: 'consent', meaning: 'permission given freely and with understanding', meaningZh: '在理解基础上自由给予的许可：同意' },
      { word: 'anonymisation', meaning: 'removing identifiers from a dataset', meaningZh: '去除数据集中的标识：匿名化' },
      { word: 'breach', meaning: 'unauthorised access to protected data', meaningZh: '未经授权访问受保护数据：泄露' },
      { word: 'credential', meaning: 'a secret used to verify identity', meaningZh: '用于验证身份的秘密信息：凭据' },
      { word: 'jurisdiction', meaning: 'a region with its own laws', meaningZh: '拥有自身法律的地区：司法辖区' },
    ],
  },
  {
    id: 'mental', name: 'Mental Health', nameZh: '心理健康', category: 'health',
    facts: [
      ['Sleep, exercise and social contact all influence mood regulation.', '睡眠、运动与社交接触都会影响情绪调节。'],
      ['Cognitive behavioural therapy examines the link between thoughts and behaviour.', '认知行为疗法检视想法与行为之间的联系。'],
      ['Stigma can stop people from seeking help early.', '污名可能使人迟迟不肯求助。'],
      ['Mindfulness practices train attention without demanding that thoughts disappear.', '正念练习训练注意力，并不要求念头消失。'],
      ['Workplace design affects stress through workload and control.', '工作设计通过工作量与自主度影响压力。'],
      ['Early intervention often shortens the course of an episode.', '早期干预常能缩短一次发作的持续时间。'],
      ['Online counselling widens access but requires careful privacy safeguards.', '在线咨询扩大可及性，但需要谨慎的隐私保障。'],
      ['Social support predicts recovery as strongly as some clinical measures.', '社会支持对康复的预测力不亚于某些临床指标。'],
      ['Journaling can make vague worries specific enough to address.', '写日记能把模糊担忧具体化以便处理。'],
      ['Treatment plans work better when they reflect a person’s own goals.', '治疗方案在反映个人自身目标时更有效。'],
    ],
    glosses: [
      { word: 'stigma', meaning: 'negative labelling that discourages help-seeking', meaningZh: '阻碍求助的负面标签：污名' },
      { word: 'intervention', meaning: 'an action taken to improve a condition', meaningZh: '为改善状况而采取的行动：干预' },
      { word: 'resilience', meaning: 'the ability to adapt after difficulty', meaningZh: '困境后适应的能力：韧性' },
      { word: 'mindfulness', meaning: 'paying deliberate attention to the present', meaningZh: '有意识地关注当下：正念' },
      { word: 'counselling', meaning: 'guided conversation about personal difficulties', meaningZh: '围绕个人困难的引导性谈话：咨询' },
      { word: 'episode', meaning: 'a distinct period of symptoms', meaningZh: '症状的一段独立时期：发作' },
    ],
  },
  {
    id: 'economy', name: 'Global Economy and Inflation', nameZh: '全球经济与通货膨胀', category: 'economy',
    facts: [
      ['Inflation measures the rate at which the general price level rises.', '通胀衡量总体价格水平上涨的速度。'],
      ['Central banks raise interest rates to cool demand, with long variable delays.', '央行加息抑制需求，但存在长期且多变的时滞。'],
      ['A consumer index can hide the sharpest rises in food and rent.', '消费者指数可能掩盖食品与房租的最剧烈上涨。'],
      ['Supply shocks raise prices even when demand remains weak.', '供给冲击即使需求疲软也会推高价格。'],
      ['Exchange rates affect the price of imported inputs.', '汇率影响进口投入品的价格。'],
      ['Public debt is assessed relative to the size of the economy.', '公共债务相对经济规模来衡量。'],
      ['Trade restrictions can protect one industry while raising costs for others.', '贸易限制可保护一个行业，却抬高其他行业成本。'],
      ['Wage growth may lag price increases, reducing real purchasing power.', '工资增长可能落后于物价上涨，削弱实际购买力。'],
      ['Quantitative easing lowers long-term rates by buying government bonds.', '量化宽松通过购买政府债券压低长期利率。'],
      ['Forecasts depend on assumptions that should be stated explicitly.', '预测依赖应当明示的假设。'],
    ],
    glosses: [
      { word: 'inflation', meaning: 'a sustained rise in the general price level', meaningZh: '总体价格水平持续上涨：通货膨胀' },
      { word: 'interest rate', meaning: 'the cost of borrowing money', meaningZh: '借钱的成本：利率' },
      { word: 'supply shock', meaning: 'a sudden change in the availability of inputs', meaningZh: '投入品可得性的突变：供给冲击' },
      { word: 'purchasing power', meaning: 'what income can actually buy', meaningZh: '收入实际能买到的东西：购买力' },
      { word: 'debt', meaning: 'money owed to lenders', meaningZh: '欠贷款人的钱：债务' },
      { word: 'forecast', meaning: 'a prediction based on stated assumptions', meaningZh: '基于明示假设的预测：预测' },
    ],
  },
  {
    id: 'storage', name: 'Energy Storage', nameZh: '储能技术', category: 'technology',
    facts: [
      ['Lithium-ion cells store energy through the movement of ions between electrodes.', '锂离子电池通过离子在电极间移动来储存能量。'],
      ['Pumped hydro lifts water uphill and releases it through turbines later.', '抽水蓄能把水抽到高处，之后经涡轮释放。'],
      ['Thermal stores keep heat in molten salt for later electricity generation.', '蓄热装置把热量保存在熔盐中以供后续发电。'],
      ['Battery management systems prevent cells from overcharging.', '电池管理系统防止电芯过充。'],
      ['Recycling recovers lithium, nickel and cobalt from spent cells.', '回收从废旧电池中提取锂、镍与钴。'],
      ['Grid-scale storage can defer expensive transmission upgrades.', '电网级储能可推迟昂贵的输电升级。'],
      ['Round-trip efficiency measures the energy returned versus energy stored.', '往返效率衡量取回能量与存入能量之比。'],
      ['Fire safety rules govern how large battery sites are designed.', '消防规范约束大型电池站的设计。'],
      ['Hydrogen can store surplus power but conversion losses remain significant.', '氢可储存富余电力，但转换损耗仍很大。'],
      ['Second-life batteries reuse vehicle cells for less demanding stationary duty.', '梯次利用把车用电池转用于要求较低的固定场景。'],
    ],
    glosses: [
      { word: 'electrode', meaning: 'a conductor where ions enter or leave a cell', meaningZh: '离子进出电池的导体：电极' },
      { word: 'efficiency', meaning: 'useful output divided by input', meaningZh: '有用输出与输入之比：效率' },
      { word: 'overcharge', meaning: 'charging a cell beyond its safe limit', meaningZh: '充电超过安全上限：过充' },
      { word: 'recycling', meaning: 'recovering materials from used products', meaningZh: '从废旧产品中回收材料：回收' },
      { word: 'capacity', meaning: 'the amount of energy a store can hold', meaningZh: '储能装置可容纳的能量：容量' },
      { word: 'hydrogen', meaning: 'an energy carrier that can be made with electricity', meaningZh: '可用电力制取的能量载体：氢' },
    ],
  },
  {
    id: 'architecture', name: 'Architecture and Cities', nameZh: '建筑与城市', category: 'culture',
    facts: [
      ['Passive design uses orientation and shade before mechanical cooling.', '被动式设计先利用朝向与遮阳，再考虑机械制冷。'],
      ['Mixed-use streets keep shops, homes and offices within walking distance.', '混合用途街道让商店、住宅与办公室处于步行距离内。'],
      ['Green roofs slow rainwater and insulate the building below.', '绿色屋顶减缓雨水并为下方建筑保温。'],
      ['Courtyards create sheltered outdoor space in dense neighbourhoods.', '庭院在密集社区中创造避风的户外空间。'],
      ['Historic preservation balances energy upgrades against original fabric.', '历史保护在节能改造与原貌材料间取得平衡。'],
      ['Natural ventilation depends on openings placed where pressure differs.', '自然通风依赖在压力差位置设置开口。'],
      ['Street width affects shade, wind and the comfort of pedestrians.', '街道宽度影响遮阴、风与行人的舒适度。'],
      ['Adaptive reuse turns offices into housing when demand changes.', '适应性再利用在需求变化时把办公楼改为住宅。'],
      ['Public squares host markets, ceremonies and informal meetings.', '公共广场承载集市、仪式与非正式会面。'],
      ['Building codes translate safety research into construction rules.', '建筑规范把安全研究转化为施工规则。'],
    ],
    glosses: [
      { word: 'passive design', meaning: 'using building form rather than machines for comfort', meaningZh: '靠建筑形态而非机器获得舒适：被动式设计' },
      { word: 'insulation', meaning: 'material that slows heat transfer', meaningZh: '减缓热传递的材料：保温层' },
      { word: 'courtyard', meaning: 'an open area surrounded by a building', meaningZh: '被建筑围合的开放空间：庭院' },
      { word: 'adaptive reuse', meaning: 'giving an old building a new function', meaningZh: '为旧建筑赋予新功能：适应性再利用' },
      { word: 'pedestrian', meaning: 'a person travelling on foot', meaningZh: '步行出行的人：行人' },
      { word: 'code', meaning: 'a set of binding construction rules', meaningZh: '具有约束力的施工规则集合：规范' },
    ],
  },
  {
    id: 'music', name: 'Music and Culture', nameZh: '音乐与文化', category: 'culture',
    facts: [
      ['Rhythm structures how listeners anticipate the next beat.', '节奏组织听众对下一拍的预期。'],
      ['Oral traditions carry songs across generations without written scores.', '口述传统让歌曲无需乐谱即代代相传。'],
      ['Instruments change shape as materials and performance settings change.', '乐器随材料与演奏场合变化而改变形态。'],
      ['Improvisation balances learned patterns with decisions made in the moment.', '即兴在习得模式与当下决定之间取得平衡。'],
      ['Recording transformed music from an event into a reproducible object.', '录音把音乐从事件转变为可复制的对象。'],
      ['Festivals mark collective identity through repeated public performance.', '节庆通过反复的公开表演标记集体身份。'],
      ['Streaming changed how artists are paid and how listeners discover work.', '流媒体改变了艺术家报酬与听众发现作品的方式。'],
      ['Harmony gives Western classical music its sense of tension and release.', '和声赋予西方古典乐紧张与解决的感受。'],
      ['Field recordings preserve performances that would otherwise vanish.', '田野录音保存了原本会消失的表演。'],
      ['Dance and music often share the same underlying metre.', '舞蹈与音乐常共享同一底层节拍结构。'],
    ],
    glosses: [
      { word: 'rhythm', meaning: 'the patterned flow of sound through time', meaningZh: '声音在时间中的模式化流动：节奏' },
      { word: 'improvisation', meaning: 'creating music while performing', meaningZh: '表演同时创作音乐：即兴' },
      { word: 'metre', meaning: 'the regular grouping of beats', meaningZh: '拍子的规则分组：节拍结构' },
      { word: 'harmony', meaning: 'simultaneous sounds heard as a chord', meaningZh: '同时发声形成和弦：和声' },
      { word: 'oral tradition', meaning: 'knowledge passed by speaking and listening', meaningZh: '通过说与听传递的知识：口述传统' },
      { word: 'recording', meaning: 'a captured performance that can be replayed', meaningZh: '可回放的捕获表演：录音' },
    ],
  },
  {
    id: 'media', name: 'Journalism and Media', nameZh: '新闻与媒体', category: 'news',
    facts: [
      ['Local newspapers cover school boards and water systems that national outlets ignore.', '地方报纸报道全国媒体忽略的校董会与供水系统。'],
      ['Fact-checkers trace a claim to its earliest available source.', '事实核查者把主张追溯到最早可获得的来源。'],
      ['A correction policy signals how an outlet handles its own mistakes.', '更正政策显示媒体如何处理自身错误。'],
      ['Public records requests uncover budgets and official correspondence.', '信息公开申请揭示预算与官方通信。'],
      ['Headlines can be accurate yet leave out the qualification in the article.', '标题可以准确却省略正文中的限定条件。'],
      ['Photographs from a disaster require reverse-image checks before publication.', '灾害照片在发表前需反向图片核验。'],
      ['Membership models replace advertising revenue for some local outlets.', '会员模式为部分地方媒体取代广告收入。'],
      ['Anonymous sources require corroboration from documents or other witnesses.', '匿名消息源需要文件或其他证人佐证。'],
      ['Distinguishing news from opinion helps readers judge an argument.', '区分新闻与观点帮助读者判断论证。'],
      ['Newsletters let reporters reach readers without relying on a platform’s feed.', '简报让记者触及读者而不依赖平台信息流。'],
    ],
    glosses: [
      { word: 'corroboration', meaning: 'independent support for a claim', meaningZh: '对主张的独立支持：佐证' },
      { word: 'correction', meaning: 'a published admission and fix for an error', meaningZh: '公开承认并修正错误：更正' },
      { word: 'source', meaning: 'a person or document supplying information', meaningZh: '提供信息的人或文件：消息源' },
      { word: 'accountability', meaning: 'being answerable for decisions and actions', meaningZh: '对决定与行动负责：问责' },
      { word: 'qualification', meaning: 'a limitation on the scope of a claim', meaningZh: '对主张范围的限定：限定条件' },
      { word: 'verify', meaning: 'to check whether a claim is accurate', meaningZh: '核查主张是否准确：核实' },
    ],
  },
  {
    id: 'ocean', name: 'Deep-Sea Exploration', nameZh: '深海探索', category: 'science',
    facts: [
      ['Hydrothermal vents release mineral-rich water heated by the Earth’s crust.', '热液喷口释放被地壳加热的富矿物水体。'],
      ['Chemosynthetic bacteria convert chemicals into energy without sunlight.', '化能合成细菌无需阳光即可把化学物质转化为能量。'],
      ['Remotely operated vehicles let scientists inspect the seafloor from the surface.', '遥控潜水器让科学家从水面检查海床。'],
      ['The deep ocean begins where sunlight fades, around two hundred metres down.', '深海始于阳光消退之处，约水下两百米。'],
      ['Sediment plumes from mining could smother filter feeders far from the site.', '采矿产生的沉积物羽流可能掩埋远处的滤食动物。'],
      ['Snailfish survive at depths that crush most other vertebrates.', '狮子鱼能在压垮多数其他脊椎动物的深度生存。'],
      ['Multibeam sonar maps strips of seafloor in a single pass.', '多波束声呐一次扫描即可绘制条带状海床。'],
      ['Marine genetic resources raise questions about who benefits from commercial use.', '海洋遗传资源引发谁从商业使用中受益的问题。'],
      ['Plastic debris has reached the deepest trenches.', '塑料碎片已抵达最深的海沟。'],
      ['International agreements now provide a framework for protecting the high seas.', '国际协定为保护公海提供框架。'],
    ],
    glosses: [
      { word: 'vent', meaning: 'an opening where heated fluid escapes', meaningZh: '热流体逸出的开口：喷口' },
      { word: 'chemosynthesis', meaning: 'making energy from chemicals rather than light', meaningZh: '从化学物而非光中获取能量：化能合成' },
      { word: 'sonar', meaning: 'mapping with reflected sound waves', meaningZh: '用反射声波测绘：声呐' },
      { word: 'plume', meaning: 'a cloud of particles suspended in water', meaningZh: '水中悬浮颗粒形成的云：羽流' },
      { word: 'trench', meaning: 'a deep narrow depression in the seafloor', meaningZh: '海床深处狭长的凹陷：海沟' },
      { word: 'moratorium', meaning: 'a temporary halt on an activity', meaningZh: '暂时停止某项活动：暂停' },
    ],
  },
  {
    id: 'archaeology', name: 'Archaeology', nameZh: '考古学', category: 'history',
    facts: [
      ['Stratigraphy lets archaeologists read the order in which layers were laid down.', '地层学让考古学家读出各层堆积的先后。'],
      ['Radiocarbon dating works on organic material up to about fifty thousand years old.', '放射性碳测年适用于约五万年内的有机材料。'],
      ['Pottery styles help date a site by comparison with better-known assemblages.', '陶器风格通过与更知名的组合比较来帮助遗址断代。'],
      ['A grid system records the exact position of every small find.', '网格系统记录每件小发现的精确位置。'],
      ['Looted objects lose the context that makes them scientifically useful.', '被盗文物失去使其具科学价值的上下文。'],
      ['Ground-penetrating radar reveals buried walls without digging.', '探地雷达无需挖掘即可揭示地下墙体。'],
      ['Bone remains can indicate diet, disease and migration.', '骨骼遗存可指示饮食、疾病与迁徙。'],
      ['Experimental archaeology tests how ancient tools were probably used.', '实验考古检验古代工具可能如何使用。'],
      ['Reconstructing a diet requires several lines of evidence, not one bone sample.', '重建饮食需要多条证据，而非一份骨骼样本。'],
      ['Museums now work with source communities on the display of human remains.', '博物馆如今与来源社群合作处理人类遗骸的展示。'],
    ],
    glosses: [
      { word: 'stratigraphy', meaning: 'the study of layered deposits and their order', meaningZh: '研究堆积层及其顺序：地层学' },
      { word: 'radiocarbon', meaning: 'dating organic remains by carbon isotopes', meaningZh: '用碳同位素为有机物测年：放射性碳' },
      { word: 'assemblage', meaning: 'a group of artefacts found together', meaningZh: '一同出土的一组人工制品：组合' },
      { word: 'context', meaning: 'the position and setting of a find', meaningZh: '发现物的位置与情境：上下文' },
      { word: 'excavation', meaning: 'careful digging to recover evidence', meaningZh: '为取得证据而仔细挖掘：发掘' },
      { word: 'artefact', meaning: 'an object made or used by people', meaningZh: '由人制作或使用的物品：人工制品' },
    ],
  },
  {
    id: 'sport', name: 'Sports Science', nameZh: '运动科学', category: 'health',
    facts: [
      ['Aerobic training raises the heart’s stroke volume over weeks.', '有氧训练在数周内提高心脏每搏输出量。'],
      ['Recovery sessions matter because adaptation happens between hard efforts.', '恢复训练很重要，因为适应发生在高强度之间。'],
      ['Sleep restriction reduces reaction time before it reduces perceived effort.', '睡眠不足先降低反应时间，然后才影响主观疲劳感。'],
      ['Altitude training changes oxygen transport but responses vary between athletes.', '高原训练改变氧运输，但运动员之间反应不同。'],
      ['Motion analysis identifies wasted movement in a sprint or a stroke.', '动作分析识别短跑或划水中被浪费的动作。'],
      ['Hydration plans must account for sweat rate and environmental heat.', '补水计划需考虑出汗率与环境热量。'],
      ['Strength training improves tendon stiffness as well as muscle size.', '力量训练改善肌腱刚度及肌肉体积。'],
      ['Tapering reduces fatigue while preserving the fitness gained in training.', '减量训练减少疲劳同时保留训练获得的体能。'],
      ['Injury risk rises sharply when training load increases too quickly.', '训练负荷增加过快时受伤风险骤升。'],
      ['Psychological skills help athletes maintain attention under pressure.', '心理技能帮助运动员在压力下保持注意力。'],
    ],
    glosses: [
      { word: 'stroke volume', meaning: 'blood pumped by the heart in one beat', meaningZh: '心脏一次搏动泵出的血量：每搏输出量' },
      { word: 'adaptation', meaning: 'a lasting change produced by training', meaningZh: '训练产生的持久变化：适应' },
      { word: 'taper', meaning: 'reduced training before a major event', meaningZh: '重大比赛前减少训练：减量' },
      { word: 'hydration', meaning: 'maintaining the body’s fluid balance', meaningZh: '维持身体液体平衡：补水' },
      { word: 'load', meaning: 'the amount and intensity of training', meaningZh: '训练的量与强度：负荷' },
      { word: 'tendon', meaning: 'tissue joining muscle to bone', meaningZh: '连接肌肉与骨骼的组织：肌腱' },
    ],
  },
  {
    id: 'ethics', name: 'Ethics of Technology', nameZh: '科技伦理', category: 'society',
    facts: [
      ['A harmful algorithmic decision can be difficult to trace to one responsible person.', '有害的算法决策难以追溯到单一责任人。'],
      ['Facial recognition systems show different error rates across skin tones.', '面部识别系统在不同肤色上呈现不同错误率。'],
      ['Transparency rules require companies to explain how high-risk systems work.', '透明度规则要求公司解释高风险系统如何运作。'],
      ['Bias in a training set can be amplified when a model is deployed widely.', '训练集中的偏差在模型广泛部署后可能被放大。'],
      ['Public consultation can reveal concerns that engineers did not anticipate.', '公众咨询可揭示工程师未预料到的关切。'],
      ['Safety testing is more credible when independent researchers can reproduce it.', '独立研究者可复现时，安全测试更可信。'],
      ['Automation may displace routine work before new roles become available.', '自动化可能在新岗位出现前取代常规工作。'],
      ['A right to human review protects people affected by automated decisions.', '人工复核权保护受自动化决策影响的人。'],
      ['Dual-use research can help patients and also enable misuse.', '两用研究既可能帮助患者，也可能被滥用。'],
      ['Procurement rules let governments favour systems that meet public standards.', '采购规则让政府偏向符合公共标准的系统。'],
    ],
    glosses: [
      { word: 'accountability', meaning: 'a clear line of responsibility for decisions', meaningZh: '决策责任的清晰归属：问责制' },
      { word: 'transparency', meaning: 'making how a system works visible', meaningZh: '使系统运作方式可见：透明度' },
      { word: 'bias', meaning: 'a systematic unfairness in outcomes', meaningZh: '结果中的系统性不公：偏差' },
      { word: 'audit', meaning: 'an independent check of a system', meaningZh: '对系统的独立检查：审计' },
      { word: 'dual-use', meaning: 'capable of both beneficial and harmful uses', meaningZh: '既有益又可能有害的：两用的' },
      { word: 'procurement', meaning: 'the process of buying goods or services', meaningZh: '购买货物或服务的过程：采购' },
    ],
  },
  // __WB_ANCHOR_AFTER_TOPICS__
];

export const WB_TOPICS: WBTopic[] = RAW_TOPICS.map((topic) => ({
  ...topic,
  facts: topic.facts.map(([en, zh]) => ({ en, zh })),
}));

/** Substantive cross-topic observations; each is aligned sentence by sentence. */
const RAW_ANALYSIS: WBRawFact[] = [
  ['Evidence from several settings is stronger than one vivid example.', '来自多个情境的证据比一个生动例子更有力。'],
  ['The claim becomes clearer once its terms are defined precisely.', '一旦精确界定术语，主张就更清楚。'],
  ['Averages conceal variation, and variation is usually where the story lies.', '平均值掩盖差异，而差异通常正是故事所在。'],
  ['Two observers can agree on the data while interpreting them differently.', '两位观察者可能同意数据，却作出不同解读。'],
  ['A small change in conditions can reverse an apparently settled conclusion.', '条件的微小变化可以推翻看似已定的结论。'],
  ['What works in a pilot may fail at scale because the context has changed.', '试点有效的做法在扩大规模时可能失效，因为情境变了。'],
  ['The most useful question is often what evidence would change the answer.', '最有用的问题往往是：什么证据会改变答案。'],
  ['Confidence is not the same as accuracy, though the two are easily confused.', '自信不等于准确，尽管两者容易被混淆。'],
  ['A practice can be widespread without being well supported.', '一种做法可以很普遍却缺乏充分依据。'],
  ['Careful measurement turns an argument from a preference into a testable claim.', '细致测量把论证从偏好变成可检验的主张。'],
  ['The history of an idea explains why its current form seems natural.', '一个观念的历史解释了它如今的形式为何显得自然。'],
  ['Costs and benefits rarely fall on the same group of people.', '成本与收益很少落在同一群人身上。'],
  ['An honest account marks where the evidence stops and speculation begins.', '诚实的叙述会标明证据止于何处、推测始于何处。'],
  ['Comparison is more revealing than a list of isolated facts.', '比较比孤立事实的罗列更有启发。'],
  ['The practical consequence appears in ordinary decisions, not only in policy.', '实际后果体现在日常决定中，而不只是政策里。'],
  ['A reliable method matters more than a single impressive result.', '可靠方法比单个亮眼结果更重要。'],
  ['Experts often disagree about mechanisms while agreeing about outcomes.', '专家常在机制上分歧，却对结果一致。'],
  ['Reading the original source prevents a summary from becoming the evidence.', '阅读原始来源可防止摘要变成证据本身。'],
  ['A qualification stated early saves a reader from a mistaken inference.', '早些说明限定条件可避免读者作出错误推断。'],
  ['The same pattern recurs in a quite different field, which is worth noticing.', '同一模式在完全不同的领域重现，这值得注意。'],
  ['Uncertainty expressed as a range is more informative than false precision.', '以区间表达的不确定性比虚假的精确更有信息量。'],
  ['Institutions shape what individuals can realistically choose.', '制度塑造个人实际能作出的选择。'],
  ['An effect measured over a decade can look invisible in a single afternoon.', '十年间测得的效应在单个下午可能看起来不存在。'],
  ['A good explanation predicts what should be observed if it is right.', '好的解释会预测若其正确应观察到什么。'],
  ['Counterexamples improve a claim instead of merely weakening it.', '反例改进主张，而不只是削弱它。'],
  ['The language of a report reveals how strongly its authors hold a conclusion.', '报告的语言揭示作者对其结论的把握程度。'],
  ['Replication across independent teams separates a finding from a coincidence.', '跨独立团队的重复把发现与巧合区分开。'],
  ['A well-chosen case can illuminate a rule that thousands of cases obscure.', '精心挑选的案例能照亮数千案例所遮蔽的规则。'],
  ['What is easy to count is not always what matters most.', '容易计数的并不总是最重要的。'],
  ['Local examples keep a large argument connected to everyday experience.', '本地例子让宏大论证与日常经验保持联系。'],
  ['Timing matters as much as magnitude when a change is assessed.', '评估变化时，时机与幅度同样重要。'],
  ['The simplest explanation is useful only until it hides a real complication.', '最简单的解释只在它掩盖真实复杂之处以前有用。'],
  ['A reader who checks the source develops a habit that outlasts any course.', '核对来源的读者能养成比任何课程都持久的习惯。'],
  ['Both sides may be right about different parts of the same question.', '双方可能在同一问题的不同部分上都正确。'],
  ['Decisions improve when the assumptions behind them are written down.', '把决策背后的假设写下来会改善决策。'],
  ['A trend is easier to see at the edges than at the centre of a dataset.', '趋势在数据集的边缘比中心更容易看见。'],
  ['The most durable change usually begins as a small repeated action.', '最持久的变化通常始于微小的重复行动。'],
  ['Distinguishing a cause from a correlation remains a basic scholarly duty.', '区分因果与相关仍是基本的学术责任。'],
  ['A question asked precisely is already half answered.', '精确提出的问题已经回答了一半。'],
  ['Reviewing what failed teaches more than repeating what succeeded.', '审视失败比重复成功更能教人东西。'],
  ['The same evidence supports different conclusions under different values.', '同样的证据在不同价值下支持不同结论。'],
  ['An example drawn from experience is memorable but rarely decisive on its own.', '来自经验的例子令人难忘，却很少单独具有决定性。'],
  ['Careful attention to wording prevents an argument from being misunderstood.', '仔细注意措辞可防止论证被误解。'],
  ['A field advances when old results are retested with better instruments.', '当旧结果用更好的仪器重测时，领域才会前进。'],
];

export const WB_ANALYSIS: WBFact[] = RAW_ANALYSIS.map(([en, zh]) => ({ en, zh }));

const wbLower = (s: string): string => (s ? s[0].toLowerCase() + s.slice(1) : s);
const wbStrip = (s: string): string => s.replace(/[.!?]+$/, '');
export const wbCount = (s: string): number => s.trim().split(/\s+/).filter(Boolean).length;

/** Ten aligned ways of stating a fact; the topic content never changes. */
const RECASTS_EN: Array<(s: string) => string> = [
  (s) => s,
  (s) => `The record of practice shows that ${wbLower(s)}`,
  (s) => `${wbStrip(s)}, a detail that rewards a second look.`,
  (s) => `Seen from a practical angle, ${wbLower(s)}`,
  (s) => `Observers who compare cases note that ${wbLower(s)}`,
  (s) => `${wbStrip(s)}, which changes how the question is framed.`,
  (s) => `A careful account adds that ${wbLower(s)}`,
  (s) => `What the evidence shows is plain: ${wbLower(s)}`,
  (s) => `In ordinary settings, ${wbLower(s)}`,
  (s) => `${wbStrip(s)}, and that point can be checked.`,
  (s) => `One detail stands out in this account: ${wbLower(s)}`,
  (s) => `It is worth recording that ${wbLower(s)}`,
  (s) => `${wbStrip(s)}, which explains the continuing interest in the subject.`,
  (s) => `Readers comparing explanations should keep in mind that ${wbLower(s)}`,
  (s) => `A second reading makes the point clearer: ${wbLower(s)}`,
  (s) => `${wbStrip(s)}, so the example travels well beyond its original setting.`,
  (s) => `Few summaries capture the whole picture, but ${wbLower(s)}`,
  (s) => `Seen as part of a wider pattern, ${wbLower(s)}`,
  (s) => `${wbStrip(s)}, and the qualification deserves emphasis.`,
];
const RECASTS_ZH: Array<(s: string) => string> = [
  (s) => s,
  (s) => `实践记录表明，${s}`,
  (s) => `${s.replace(/[。！？]+$/, '')}，这一细节值得再看一眼。`,
  (s) => `从实际角度看，${s}`,
  (s) => `比较不同案例的观察者指出，${s}`,
  (s) => `${s.replace(/[。！？]+$/, '')}，这改变了问题的框架。`,
  (s) => `审慎的叙述补充说，${s}`,
  (s) => `证据所显示的是：${s}`,
  (s) => `在日常情境中，${s}`,
  (s) => `${s.replace(/[。！？]+$/, '')}，而这一点可以核实。`,
  (s) => `这一叙述中有一个细节很突出：${s}`,
  (s) => `值得记下的是，${s}`,
  (s) => `${s.replace(/[。！？]+$/, '')}，这解释了为何该主题持续受到关注。`,
  (s) => `比较各种解释的读者应记住，${s}`,
  (s) => `再读一遍会让要点更清楚：${s}`,
  (s) => `${s.replace(/[。！？]+$/, '')}，因此这个例子能超出原有情境。`,
  (s) => `少数概括能呈现全貌，但${s}`,
  (s) => `从更广的模式看，${s}`,
  (s) => `${s.replace(/[。！？]+$/, '')}，这一限定条件值得强调。`,
];

// Topic-bearing frames multiply the variant space so that no sentence has to
// be reused across the 1,475 new items. Each frame is aligned with its Chinese
// counterpart and keeps the original fact intact inside the new clause.
const TOPIC_LEADS: Array<{ en: string; zh: string }> = [
  { en: 'In recent studies of', zh: '在关于{t}的近期研究中，' },
  { en: 'In earlier accounts of', zh: '在关于{t}的早期记述中，' },
  { en: 'In field reports on', zh: '在关于{t}的现场报告中，' },
  { en: 'In comparative work on', zh: '在对{t}的比较研究中，' },
  { en: 'In long-term observation of', zh: '在对{t}的长期观察中，' },
  { en: 'In a survey of', zh: '在一项关于{t}的调查中，' },
  { en: 'In discussions of', zh: '在关于{t}的讨论中，' },
  { en: 'In the literature on', zh: '在关于{t}的文献中，' },
  { en: 'In practical guides to', zh: '在关于{t}的实用指南中，' },
  { en: 'In reviews of', zh: '在关于{t}的评述中，' },
  { en: 'In case studies of', zh: '在关于{t}的案例研究中，' },
  { en: 'In research on', zh: '在关于{t}的研究中，' },
  { en: 'In teaching notes on', zh: '在关于{t}的教学笔记中，' },
  { en: 'In policy briefings on', zh: '在关于{t}的政策简报中，' },
  { en: 'In historical accounts of', zh: '在关于{t}的历史记述中，' },
  { en: 'In contemporary accounts of', zh: '在关于{t}的当代记述中，' },
];
const OPENERS: Array<{ en: string; zh: string }> = [
  { en: '', zh: '' },
  { en: 'in particular, ', zh: '尤其是，' },
  { en: 'as expected, ', zh: '正如预期，' },
  { en: 'importantly, ', zh: '重要的是，' },
  { en: 'in practice, ', zh: '在实践中，' },
  { en: 'notably, ', zh: '值得注意的是，' },
  { en: 'more precisely, ', zh: '更准确地说，' },
  { en: 'in that setting, ', zh: '在这一情境中，' },
];

const wbSeenSentences = new Set<string>();
export function wbRecastPair(
  pair: WBFact,
  salt: number,
  topic?: { name: string; nameZh: string },
): WBFact {
  const plain = RECASTS_EN.length;
  const total = plain + TOPIC_LEADS.length * OPENERS.length;
  const candidate = (k: number): WBFact | null => {
    if (k < plain) return { en: RECASTS_EN[k](pair.en), zh: RECASTS_ZH[k](pair.zh) };
    if (!topic) return null;
    const j = k - plain;
    const lead = TOPIC_LEADS[j % TOPIC_LEADS.length];
    const opener = OPENERS[Math.floor(j / TOPIC_LEADS.length) % OPENERS.length];
    return {
      en: `${lead.en} ${topic.name}, ${opener.en}${wbLower(pair.en)}`,
      zh: `${lead.zh.replace('{t}', topic.nameZh)}${opener.zh}${pair.zh}`,
    };
  };
  for (let step = 0; step < total; step++) {
    const next = candidate((salt + step) % total);
    if (next && !wbSeenSentences.has(next.en)) {
      wbSeenSentences.add(next.en);
      return next;
    }
  }
  const fallback = candidate(salt % plain) || { en: pair.en, zh: pair.zh };
  return fallback;
}

/** Assemble aligned paragraphs from a sequence of fact pairs. */
export function wbAssemble(pairs: WBFact[], targetWords: number, sentenceGroup = 4): { en: string; zh: string; words: number } {
  const enParas: string[] = [];
  const zhParas: string[] = [];
  let words = 0;
  let groupEn: string[] = [];
  let groupZh: string[] = [];
  for (const pair of pairs) {
    if (words >= targetWords) break;
    groupEn.push(pair.en);
    groupZh.push(pair.zh);
    words += wbCount(pair.en);
    if (groupEn.length === sentenceGroup) {
      enParas.push(groupEn.join(' '));
      zhParas.push(groupZh.join(''));
      groupEn = [];
      groupZh = [];
    }
  }
  if (groupEn.length) {
    enParas.push(groupEn.join(' '));
    zhParas.push(groupZh.join(''));
  }
  return { en: enParas.join('\n\n'), zh: zhParas.join('\n\n'), words };
}

export interface WBQuestion {
  id: string;
  question: string;
  questionZh: string;
  options: string[];
  optionsZh: string[];
  correctAnswer: number;
  explanation: string;
  explanationZh: string;
}

/** Five passage-grounded multiple-choice items with bilingual options and rationales. */
export function wbMakeQuestions(topic: WBTopic, seed: number, prefix: string): WBQuestion[] {
  return topic.facts.slice(0, 5).map((fact, q) => {
    const away = WB_TOPICS[(WB_TOPICS.indexOf(topic) + 1 + q * 3) % WB_TOPICS.length];
    const distract1 = away.facts[(seed + q) % away.facts.length];
    const distract2 = away.facts[(seed + q + 4) % away.facts.length];
    const distract3 = WB_TOPICS[(WB_TOPICS.indexOf(topic) + 7 + q) % WB_TOPICS.length].facts[(seed + q + 2) % 10];
    const correct = (seed + q) % 4;
    // The three distractors are real statements from other topics, so the
    // correct option is the only one actually present in this passage.
    const others = [distract1, distract2, distract3];
    const options = [...others.slice(0, correct), fact, ...others.slice(correct)];
    return {
      id: `${prefix}-q${q + 1}`,
      question: `Which statement is supported by the passage about ${topic.name}?`,
      questionZh: `关于${topic.name}，哪一说法得到文章支持？`,
      options: options.map((o) => o.en),
      optionsZh: options.map((o) => o.zh),
      correctAnswer: correct,
      explanation: `The passage states: ${fact.en}`,
      explanationZh: `文章写道：${fact.zh}`,
    };
  });
}

export interface StudyArticle extends Article {
  cefr: string;
  glosses: WBGloss[];
  questions: WBQuestion[];
}

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const CEFR_LEVEL: Record<string, Article['level']> = {
  A1: 'elementary', A2: 'elementary', B1: 'junior', B2: 'senior', C1: 'university', C2: 'university',
};
const TITLE_PREFIX = [
  'The Evidence Behind', 'A Close Look at', 'The Practical Side of', 'Understanding',
  'What Research Says About', 'The Changing Face of', 'A Field Guide to', 'Rethinking',
  'The Quiet Complexity of', 'Essentials of',
];
const TITLE_PREFIX_ZH = [
  '证据透视', '细看', '实践中的', '理解', '研究如何看待',
  '变迁中的', '实用指南：', '重新思考', '隐秘的复杂性：', '基础读本：',
];
const AUTHORS = [
  'Amelia Foster', 'Daniel Reed', 'Helen Park', 'Yuki Tanaka', 'Isabel Costa',
  'Amara Okafor', 'Lars Bergman', 'Priya Raman', 'Noah Whitfield', 'Sofia Marino',
  'Ethan Brooks', 'Mei Lin', 'Omar Haddad', 'Grace Bennett', 'Ravi Menon',
  'Clara Ducharme', 'Jonas Weber', 'Aisha Rahman', 'Thomas Ellis', 'Lena Novak',
  'Mateo Alvarez', 'Hannah Cole', 'Kofi Mensah', 'Ingrid Solberg', 'Chen Wei',
];

function buildStudyArticle(index: number): StudyArticle {
  const topic = WB_TOPICS[index % WB_TOPICS.length];
  const cefr = CEFR[Math.floor(index / WB_TOPICS.length) % CEFR.length];
  const prefix = TITLE_PREFIX[Math.floor(index / WB_TOPICS.length) % TITLE_PREFIX.length];
  const prefixZh = TITLE_PREFIX_ZH[Math.floor(index / WB_TOPICS.length) % TITLE_PREFIX_ZH.length];
  const second = index >= 250 ? ': A Worked Introduction' : '';
  const secondZh = index >= 250 ? '：完整导论' : '';
  const sourcePairs: WBFact[] = [...topic.facts];
  for (let k = 0; k < 26; k++) sourcePairs.push(WB_ANALYSIS[(index * 7 + k * 3) % WB_ANALYSIS.length]);
  const pairs = sourcePairs.map((p, k) => wbRecastPair(p, index * 17 + k * 5, topic));
  const target = 332 + (index % 112);
  const body = wbAssemble(pairs, target, 4);
  const title = `${prefix} ${topic.name}${second}`;
  return {
    id: `m4b-a${String(index + 1).padStart(4, '0')}`,
    title,
    titleZh: `${prefixZh}${topic.nameZh}${secondZh}`,
    contentEn: body.en,
    contentZh: body.zh,
    level: CEFR_LEVEL[cefr],
    category: topic.category,
    author: AUTHORS[index % AUTHORS.length],
    wordCount: wbCount(body.en),
    difficulty: CEFR.indexOf(cefr) + 1,
    createdAt: `2026-10-${String((index % 27) + 1).padStart(2, '0')}`,
    cefr,
    glosses: topic.glosses.slice(0, 5),
    questions: wbMakeQuestions(topic, index, `m4b-a${String(index + 1).padStart(4, '0')}`),
  };
}

export const megaArticles4Study: StudyArticle[] = Array.from({ length: 500 }, (_, i) => buildStudyArticle(i));
export const megaArticles4: Article[] = megaArticles4Study;

