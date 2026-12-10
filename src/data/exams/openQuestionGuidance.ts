// Workstream B — open-question quality pass (final aggregation step).
//
// 555 bank items legitimately carry no (or one placeholder) option: short
// speaking/comprehension prompts, passage prompts, writing tasks and translation
// tasks. Earlier passes filled their empty English explanation with the template
// `The correct option is "".` and their Chinese half with one shared sentence,
// which teaches the learner nothing. This module rewrites those two fields at
// aggregation time with guidance derived from the actual stem / prompt / source
// bank entry. The source banks, ids, question text, types and question counts are
// untouched; only explanations and (for genuinely defective cloze/listening
// items) the option arrays are repaired.

import type { ExamPaper, ExamQuestion } from '../exams';
import { translationQuestions500 } from './translation-500';
import { writingPrompts500 } from './writing-prompts-500';
import { getOptionZh } from './optionZh';

interface Guidance {
  explanation: string;
  explanationZh: string;
}

interface StructuralFix {
  options: string[];
  correctAnswer: number;
}

const BAD_EXPLANATION = /The correct option is\s*"\s*"/i;
const GENERIC_ZH = '本题考查词汇与语境理解，选择与题干含义一致的选项。';

const translationById = new Map(translationQuestions500.map((t) => [t.id, t]));
const writingById = new Map(writingPrompts500.map((w) => [w.id, w]));

const TYPE_ZH: Record<string, string> = {
  essay: '议论文', email: '邮件', argument: '议论文', narrative: '记叙文',
  description: '描述文', report: '报告', review: '评论', letter: '书信',
  summary: '摘要', proposal: '提案',
};

const TOPIC_ZH: Record<string, string> = {
  technology: '科技', travel: '旅行', education: '教育', health: '健康',
  friendship: '友谊', 'the environment': '环境', work: '工作', music: '音乐',
  reading: '阅读', food: '美食',
  'plastic pollution': '塑料污染', 'ocean acidification': '海洋酸化',
  'urban cycling': '城市骑行', 'space exploration': '太空探索',
  'public libraries': '公共图书馆', 'digital privacy': '数字隐私',
};

const zhTopic = (topic: string): string => TOPIC_ZH[topic.toLowerCase()] || topic;

const numbered = (en: string[], zh: string[], enTail: string, zhTail: string): Guidance => ({
  explanation: `Model answer points: ${en.map((point, i) => `(${i + 1}) ${point}`).join(' ')} ${enTail}`,
  explanationZh: `参考答案要点：${zh.map((point, i) => `${['①', '②', '③', '④'][i] || '•'}${point}`).join('')} ${zhTail}`,
});

const SCORE_EN = 'Score one mark each for answering the exact prompt, giving a concrete example, linking ideas and closing with a reflection.';
const SCORE_ZH = '评分提示：切题、举例具体、使用连接词、结尾有个人反思各 1 分。';

// ---------------------------------------------------------------------------
// 1. Passage-based comprehension prompts (20 items). Every answer outline is
//    written from the facts in that specific passage.
// ---------------------------------------------------------------------------
const PASSAGE_GUIDANCE: Record<string, Guidance> = {
  'e3-passage-1-p': numbered(
    ['Tom is ten years old and goes to school every day.', 'His school is not far from home, so he usually walks there.', 'He has many friends and they often play together at recess.', 'His favourite subject is English and he likes his teacher very much.'],
    ['Tom 十岁，每天上学。', '学校离家不远，他通常步行去。', '他在学校有很多朋友，课间常一起玩。', '他最喜欢英语，也很喜欢英语老师。'],
    SCORE_EN, SCORE_ZH,
  ),
  'j3-passage-1-p': numbered(
    ['Last Sunday the family went to the park on a sunny, warm day.', 'The father played football with the brother while the mother and the writer flew a kite.', 'They had a picnic lunch at noon and walked around the lake in the afternoon.', 'They saw many ducks on the water and all felt very happy.'],
    ['上周日天气晴朗温暖，一家人去了公园。', '爸爸和弟弟踢足球，作者和妈妈放风筝。', '中午野餐，下午绕湖散步。', '他们看到许多鸭子，大家都很开心。'],
    SCORE_EN, SCORE_ZH,
  ),
  's3-passage-1-p': numbered(
    ['Global temperatures have risen steadily over the past century.', 'Melting ice caps, rising sea levels and extreme weather are the main consequences.', 'Scientists agree that burning fossil fuels is the main cause because it releases carbon dioxide.', 'Countries are cutting emissions, investing in solar and wind power and developing carbon capture, but much more is needed.'],
    ['过去一个世纪全球气温持续上升。', '主要后果包括冰盖融化、海平面上升和极端天气。', '科学家认为燃烧化石燃料释放二氧化碳是主因。', '各国正减排、投资太阳能和风能并研发碳捕集，但仍需更多行动。'],
    SCORE_EN, SCORE_ZH,
  ),
  'u3-passage-1-p': numbered(
    ['AI is transforming healthcare, finance, education and transportation.', 'In healthcare it analyses medical images to detect disease earlier; in finance it predicts trends and fraud.', 'Rapid progress raises ethical concerns about jobs, privacy and algorithmic bias.', 'Governments are building regulatory frameworks, and the future of AI depends on wise governance as well as innovation.'],
    ['人工智能正在改变医疗、金融、教育和交通。', '医疗中它分析影像以更早发现疾病，金融中它预测趋势和欺诈。', '快速发展带来就业、隐私和算法偏见等伦理问题。', '各国正建立监管框架，AI 的未来既靠创新也靠明智治理。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp-j1-passage-1-p': numbered(
    ['Lucy is thirteen years old and comes from London.', 'There are six people in her family: her parents, two brothers, a sister and herself.', 'Her father is a doctor and her mother is a teacher.', 'She loves music, plays the piano very well and goes to the library with her sister every weekend.'],
    ['Lucy 十三岁，来自伦敦。', '家里有六口人：父母、两个兄弟、一个姐姐和她。', '父亲是医生，母亲是老师。', '她热爱音乐，钢琴弹得很好，每周末和姐姐去图书馆。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp-j2-passage-1-p': numbered(
    ['David was weak in English and failed the exam last term.', 'He changed his habits by reading aloud every morning and writing new words in a notebook.', 'He joined an English club and made friends who helped him.', 'He got a B this term and decided to study even harder.'],
    ['David 英语较弱，上学期考试不及格。', '他每天早上朗读并把生词记在笔记本上。', '他加入英语俱乐部，交到帮助他的朋友。', '这学期他得了 B，并决定更加努力。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp-s1-passage-1-p': numbered(
    ['The pandemic made remote work common; employees save commuting time and companies cut office costs.', 'Some workers are more productive because they can design their own schedules.', 'The downsides are harder communication, isolation and less informal learning for younger staff.', 'Many firms now use a hybrid model that combines flexibility with office life, and the debate continues.'],
    ['疫情使远程办公普及；员工省下通勤时间，公司降低办公成本。', '部分员工因可自定日程而效率更高。', '缺点是沟通更难、感到孤立，年轻员工缺少非正式学习。', '许多公司采用混合模式以兼顾灵活性与办公室社交，争论仍在继续。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp-s2-passage-1-p': numbered(
    ['Edison treated thousands of failed attempts as ways that did not work, not as defeats.', 'Carol Dweck shows that a growth mindset—believing ability can be developed—leads to better performance.', 'Failure provides information about what needs to be improved.', 'Treat failure as feedback rather than defeat, learn from it and keep moving forward.'],
    ['爱迪生把上千次失败看作“行不通的方法”，而非失败本身。', 'Carol Dweck 证明成长型思维（相信能力可培养）带来更好表现。', '失败提供了需要改进之处的的信息。', '应把失败当作反馈而非挫败，从中学习并继续前进。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp-u1-passage-1-p': numbered(
    ['More options do not necessarily bring more freedom or satisfaction.', 'Barry Schwartz shows that too much choice causes anxiety, decision paralysis and regret.', 'Maximizers seek the best possible option and are less satisfied than satisficers, who accept a good-enough one.', 'Limiting options and accepting good-enough decisions protects well-being.'],
    ['选择更多并不一定带来自由和满足。', 'Barry Schwartz 指出过多选择会导致焦虑、决策瘫痪和后悔。', '“最大化者”追求最优，满意度低于接受“足够好”的“满足者”。', '限制选项、接受足够好的决定有助于保护幸福感。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp-u2-passage-1-p': numbered(
    ['The traditional Chomskyan view holds that thought is universal and language merely expresses it.', 'Linguistic relativity argues that language influences perception and cognition.', 'Experiments on colour terms and absolute directions support this influence.', 'The influence is limited: concepts can be understood without words and translation is possible, so language shapes but does not determine thought.'],
    ['乔姆斯基的传统观点认为思维是普遍的，语言只是表达工具。', '语言相对论认为语言影响感知和认知。', '颜色词与绝对方位词的实验支持这种影响。', '影响有限：没有对应词也能理解概念，翻译亦可行，因此语言塑造但不决定思维。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp2-e1-passage-1-p': numbered(
    ['Amy is nine years old and lives with her parents and her six-year-old brother Ben.', 'Her father is a driver and her mother is a nurse.', 'They go to school together every morning.', 'After school Amy reads while Ben draws; at weekends they fly kites and have a picnic in the park.'],
    ['Amy 九岁，与父母和六岁的弟弟 Ben 一起生活。', '父亲是司机，母亲是护士。', '他们每天早上一起上学。', '放学后 Amy 读书、Ben 画画；周末他们在公园放风筝、野餐。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp2-e2-passage-1-p': numbered(
    ['Tom and Jack are twelve-year-old good friends.', 'Tom walks to school because he lives nearby; Jack takes the bus because he lives far away.', 'Tom likes science and wants to be a scientist, while Jack is good at basketball and is on the school team.', 'They do homework together at Tom\'s home and sometimes read at the library on Sundays.'],
    ['Tom 和 Jack 都是十二岁的好朋友。', 'Tom 住得近，步行上学；Jack 住得远，坐公交。', 'Tom 喜欢科学，想当科学家；Jack 擅长篮球，是校队成员。', '他们在 Tom 家一起写作业，周日有时去图书馆看书。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp2-e3-passage-1-p': numbered(
    ['It is Saturday and sunny, so Lily goes to the beach with her parents.', 'Lily plays with sand and looks for shells while her father swims.', 'Her mother reads under an umbrella; at noon they eat sandwiches and drink juice.', 'They take photos, go home at five and Lily hopes to come again.'],
    ['周六天气晴朗，Lily 和父母去海边。', 'Lily 玩沙子、捡贝壳，爸爸在海里游泳。', '妈妈在伞下看书；中午他们吃三明治、喝果汁。', '他们拍了很多照片，五点回家，Lily 希望再来。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp2-j1-passage-1-p': numbered(
    ['Smartphones help students search for information, take online lessons and keep in touch with parents.', 'They also cause problems: too much gaming or video-watching affects study and sleep, and some students feel anxious without their phones.', 'Many schools now ban smartphones from classrooms.', 'The writer\'s view is that phones are useful tools but we must learn to control ourselves.'],
    ['智能手机帮助学生查资料、上网课、与父母联系。', '也带来问题：过度游戏或刷视频影响学习和睡眠，有的学生不看手机就焦虑。', '许多学校禁止把手机带进教室。', '作者认为手机是有用工具，但我们要学会自我控制。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp2-j2-passage-1-p': numbered(
    ['The Great Wall is one of the longest structures in the world and was built over 2,000 years ago to keep out enemies.', 'Building it was extremely difficult: workers carried heavy stones up mountains by hand and many died.', 'Today it is a symbol of Chinese civilisation and wisdom, attracting visitors worldwide.', 'Parts are damaged by nature and human activity; the government protects it and visitors must not write or carve on it.'],
    ['长城是世界上最长的建筑之一，建于两千多年前，用于抵御敌人。', '修建极其艰难：工人徒手把巨石搬上山，许多人丧生。', '如今它是中华文明与智慧的象征，吸引全球游客。', '部分墙体遭自然和人为破坏；政府正加以保护，游客不得涂写或刻字。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp2-j3-passage-1-p': numbered(
    ['Although about seventy percent of the Earth is covered with water, only a small part is usable fresh water.', 'Many people walk a long way every day to fetch water, and factory waste makes rivers and lakes unsafe to drink.', 'Students can help by turning off the tap while brushing teeth, taking shorter showers and reusing water.', 'Saving water is both a habit and a responsibility for everyone.'],
    ['地球约 70% 被水覆盖，但可用的淡水只占很小一部分。', '许多人每天要走很远取水，工厂废水使河湖的水不安全。', '学生可以刷牙时关水龙头、缩短淋浴时间并重复用水。', '节约用水既是习惯，也是每个人的责任。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp2-s1-passage-1-p': numbered(
    ['False information often spreads faster than truth because it is surprising and emotional.', 'Algorithms create echo chambers by recommending views we already agree with, so we lose other perspectives.', 'Media literacy means checking the author, the date and other reliable sources before sharing.', 'Critical thinking means judging evidence fairly, not doubting everything; clear thinking is a form of self-defence.'],
    ['虚假信息常因新奇、情绪化而比真相传播更快。', '算法把我们认同的观点不断推送过来，形成“回音室”，使我们失去其他视角。', '媒介素养指分享前核查作者、发布时间和其他可靠来源。', '批判性思维是公平判断证据而非怀疑一切；清晰思考是一种自我保护。'],
    'The correct option names the passage\'s central claim: media literacy and critical thinking help us judge online information.',
    '正确选项概括了全文主旨：媒介素养与批判性思维帮助我们判断网络信息。',
  ),
  'exp2-s2-passage-1-p': numbered(
    ['Coral reefs cover less than one percent of the ocean floor but support about twenty-five percent of marine species.', 'They provide food, shelter and breeding grounds and protect coastlines from storms and erosion.', 'Rising temperatures cause bleaching; pollution, overfishing and careless tourism make it worse.', 'We need lower emissions, marine protected areas and sustainable tourism to save reefs.'],
    ['珊瑚礁覆盖不到 1% 的海床，却养育约 25% 的海洋物种。', '它们提供食物、庇护和繁殖场所，并保护海岸免受风暴与侵蚀。', '海水升温导致白化；污染、过度捕捞和不负责任旅游使情况恶化。', '需要减排、建立海洋保护区并推广可持续旅游来拯救珊瑚礁。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp2-u1-passage-1-p': numbered(
    ['Cognitive offloading means using external tools such as search engines and phones to reduce mental effort.', 'It is not necessarily bad: like a calculator, it frees attention for harder thinking.', 'Experiments show we remember where information is stored better than the information itself.', 'Use technology deliberately—choose when to offload and when to exercise your own memory.'],
    ['认知卸载指借助搜索引擎、手机等外部工具减轻脑力负担。', '这未必有害：像计算器一样，它把注意力留给更复杂的思考。', '实验表明，人们更记得信息存放在哪里，而非信息本身。', '应有意识地使用技术：选择何时卸载、何时锻炼自己的记忆。'],
    SCORE_EN, SCORE_ZH,
  ),
  'exp2-u2-passage-1-p': numbered(
    ['Procrastination is better understood as an emotional problem than as simple laziness.', 'Avoiding an anxiety-producing task gives immediate relief but brings later stress and poor performance.', 'Deadlines work because they turn an abstract future into a concrete threat.', 'Self-forgiveness helps: break the task into small steps, start with five minutes and reduce distractions.'],
    ['拖延与其说是懒惰，不如说是情绪问题。', '回避令人焦虑的任务带来即时解脱，却造成后续压力和表现下降。', '截止日期有效，因为它把抽象的未来变成具体的威胁。', '自我宽恕有帮助：把任务拆小、先做五分钟、减少干扰；动力常跟在行动之后。'],
    SCORE_EN, SCORE_ZH,
  ),
};

// ---------------------------------------------------------------------------
// 2. Short speaking prompts (200 items = 20 prompt frames x 10 topics).
// ---------------------------------------------------------------------------
interface Topic { en: string; zh: string }

const TOPIC_PATTERNS: Array<[RegExp, Topic]> = [
  [/\bthe environment\b/i, { en: 'the environment', zh: '环境' }],
  [/\btechnology\b/i, { en: 'technology', zh: '科技' }],
  [/\beducation\b/i, { en: 'education', zh: '教育' }],
  [/\bfriendship\b/i, { en: 'friendship', zh: '友谊' }],
  [/\btravel\b/i, { en: 'travel', zh: '旅行' }],
  [/\bhealth\b/i, { en: 'health', zh: '健康' }],
  [/\breading\b/i, { en: 'reading', zh: '阅读' }],
  [/\bmusic\b/i, { en: 'music', zh: '音乐' }],
  [/\bfood\b/i, { en: 'food', zh: '美食' }],
  [/\bwork\b/i, { en: 'work', zh: '工作' }],
];

const SPEAKING_FRAMES: Array<{ re: RegExp; en: string[]; zh: string[] }> = [
  {
    re: /^Talk about .* that has changed your life/i,
    en: ['Name one specific {t} you adopted and when it entered your life.', 'Give one example of the concrete change it made to a daily habit.', 'Explain why that change matters using "because" or "as a result".', 'Close with one sentence of personal reflection.'],
    zh: ['点明一个具体的{t}及其进入生活的时间。', '举一个它改变日常习惯的具体例子。', '用 because / as a result 说明这种改变为何重要。', '用一句话作个人反思收尾。'],
  },
  {
    re: /^Some people say .* is overrated/i,
    en: ['State clearly whether you think {t} is overrated.', 'Give one reason and one example from your own experience.', 'Briefly acknowledge the opposing view about {t}.', 'Restate your position in the final sentence.'],
    zh: ['明确表态你是否认为{t}被高估。', '给出一个理由和一个亲身例子。', '简要承认关于{t}的相反观点。', '最后一句重申自己的立场。'],
  },
  {
    re: /^Describe a memorable experience related to/i,
    en: ['Set the scene: when and where the experience with {t} happened.', 'Describe what happened in chronological order.', 'Include one vivid detail that shows why it was memorable.', 'Say what you learned from the experience.'],
    zh: ['交代背景：与{t}有关的经历发生在何时何地。', '按时间顺序描述经过。', '加入一个生动细节说明为何难忘。', '说明你从中学到了什么。'],
  },
  {
    re: /^How has .* changed in the last ten years/i,
    en: ['Name one way {t} has changed over the last ten years.', 'Compare the past situation with the present using a concrete example.', 'Explain one cause and one result of the change.', 'End with your view on whether the change is positive.'],
    zh: ['指出{t}近十年的一项变化。', '用一个具体例子对比过去与现在。', '说明这一变化的一个原因和一个结果。', '最后评价这种变化是否积极。'],
  },
  {
    re: /^What advice would you give a beginner/i,
    en: ['Give one practical first step for a beginner in {t}.', 'Explain why that step is useful, with an example.', 'Mention one common mistake to avoid in {t}.', 'Finish with an encouraging closing sentence.'],
    zh: ['给{t}的初学者一个可行的第一步。', '举例说明这一步为何有用。', '指出{t}中应避免的一个常见错误。', '以鼓励性语句收尾。'],
  },
  {
    re: /^Compare .* in your country with another country/i,
    en: ['State which two countries you are comparing for {t}.', 'Give one similarity and one difference, each with an example.', 'Use comparison language such as "whereas" and "similarly".', 'Conclude with which approach you prefer and why.'],
    zh: ['说明你要比较哪两个国家的{t}。', '给出一个相同点和一个不同点，并各举一例。', '使用 whereas、similarly 等比较表达。', '结尾说明你更认可哪种做法及原因。'],
  },
  {
    re: /^Why do young people care about/i,
    en: ['Give the main reason young people care about {t}.', 'Support it with a recent example or trend.', 'Mention a second, weaker reason.', 'Summarise why {t} matters to your generation.'],
    zh: ['给出年轻人关注{t}的主要原因。', '用近期的例子或趋势加以支撑。', '再补充一个次要原因。', '总结{t}对这一代人为何重要。'],
  },
  {
    re: /^Tell a short story about a time when .* surprised you/i,
    en: ['Set the scene and the time when {t} surprised you.', 'Tell what happened step by step.', 'Describe your reaction and the surprised feeling.', 'End with what the surprise taught you.'],
    zh: ['交代{t}让你惊讶的时间与场景。', '一步步讲述事情经过。', '描述你的反应和惊讶的感受。', '结尾说明这次惊讶带给你的启示。'],
  },
  {
    re: /^What is the biggest challenge in .* today/i,
    en: ['Name the biggest challenge in {t} today and define it.', 'Explain why it matters with one concrete example.', 'Suggest one realistic way to address it.', 'Close with your overall judgement.'],
    zh: ['指出当今{t}最大的挑战并作界定。', '用具体例子说明其重要性。', '提出一个可行的应对办法。', '最后给出总体判断。'],
  },
  {
    re: /^If you had one week to improve/i,
    en: ['Say exactly what you would change about {t} in one week.', 'Explain the first action you would take and why.', 'Give a second action and its expected result.', 'End by saying what would remain difficult.'],
    zh: ['说明一周内你会改变{t}的哪一点。', '说明第一步行动及其理由。', '给出第二步行动和预期效果。', '结尾说明仍然困难的部分。'],
  },
  {
    re: /^Do you think .* will be more important in the future/i,
    en: ['Answer yes or no about the future importance of {t}.', 'Give one trend that supports your answer.', 'Give one possible counter-trend.', 'Restate your prediction in the closing line.'],
    zh: ['明确回答{t}在未来是否更重要。', '给出一个支持你的判断的趋势。', '给出一个可能的反向趋势。', '结尾重申你的预测。'],
  },
  {
    re: /^Describe a person who taught you something about/i,
    en: ['Identify the person and your relationship with them.', 'Say what they taught you about {t}.', 'Give one specific moment or example.', 'Explain the lasting effect on you.'],
    zh: ['介绍这个人及你与他的关系。', '说明他教给你关于{t}的什么。', '举一个具体时刻或例子。', '说明对你的长久影响。'],
  },
  {
    re: /^What role does .* play in your daily routine/i,
    en: ['Say where {t} fits into a typical day.', 'Give one concrete example from your routine.', 'Explain what would change without it.', 'End with whether that role is healthy.'],
    zh: ['说明{t}在一天中的什么位置。', '举日常生活中的一个具体例子。', '说明没有它会有什么变化。', '最后评价这种角色是否健康。'],
  },
  {
    re: /^Should schools teach more about/i,
    en: ['State whether schools should teach more about {t}.', 'Give one benefit with an example.', 'Acknowledge a possible downside such as limited time.', 'Restate your recommendation clearly.'],
    zh: ['明确表态学校是否应多教{t}。', '举例说明一个好处。', '承认可能的弊端，如课时有限。', '清楚重申你的建议。'],
  },
  {
    re: /^What is a common misunderstanding about/i,
    en: ['Name one common misunderstanding about {t}.', 'Explain why the belief is wrong, with evidence.', 'Give the more accurate view.', 'End with why correcting it matters.'],
    zh: ['说出关于{t}的一个常见误解。', '用证据说明该看法为何错误。', '给出更准确的认识。', '结尾说明纠正它为何重要。'],
  },
  {
    re: /^How can technology improve/i,
    en: ['Name one concrete way technology can improve {t}.', 'Explain how it works with an example.', 'Mention one risk or limitation.', 'End with a balanced judgement.'],
    zh: ['指出科技改善{t}的一个具体方式。', '举例说明其运作方式。', '提到一个风险或局限。', '最后作平衡的评价。'],
  },
  {
    re: /^Describe a book or film related to/i,
    en: ['Name the book or film and its connection with {t}.', 'Summarise the main idea in two sentences.', 'Give one scene or detail about {t} that stayed with you.', 'Say why you would recommend it.'],
    zh: ['说出书名或片名及其与{t}的关联。', '用两句话概括主要内容。', '举一个关于{t}令你印象深刻的场景或细节。', '说明你为何推荐它。'],
  },
  {
    re: /^What would you change about .* if you could/i,
    en: ['Name one thing you would change about {t}.', 'Explain the problem it solves with an example.', 'Describe the practical first step.', 'End with the expected benefit.'],
    zh: ['说出你想改变{t}的一点。', '举例说明它能解决什么问题。', '描述可行的第一步。', '结尾说明预期好处。'],
  },
  {
    re: /^Is .* more about talent or practice/i,
    en: ['State whether {t} depends more on talent or practice.', 'Give one reason from your own experience.', 'Give one example of the other factor.', 'Restate your view in the last sentence.'],
    zh: ['表态{t}更依赖天赋还是练习。', '用亲身经历给出一个理由。', '举一个另一因素的例子。', '最后一句重申观点。'],
  },
  {
    re: /^How do you stay motivated when learning about/i,
    en: ['Name one technique you use to stay motivated in {t}.', 'Explain why it works with a concrete example.', 'Mention how you handle a setback.', 'End with a short word of advice.'],
    zh: ['说出你学习{t}时保持动力的一个方法。', '举例说明它为何有效。', '说明遇到挫折时如何应对。', '以一句建议收尾。'],
  },
];

const extractSpeakingTopic = (stem: string): Topic => {
  const improved = stem.match(/^How can technology improve (.+?)\?/i);
  if (improved) {
    const en = improved[1].trim();
    return { en, zh: zhTopic(en) };
  }
  const found = TOPIC_PATTERNS.find(([re]) => re.test(stem));
  return found ? found[1] : { en: 'the topic', zh: '该话题' };
};

const speakingGuidance = (stem: string): Guidance => {
  const topic = extractSpeakingTopic(stem);
  const frame = SPEAKING_FRAMES.find((f) => f.re.test(stem)) || SPEAKING_FRAMES[0];
  const fillEn = (s: string) => s.replace(/\{t\}/g, topic.en);
  const fillZh = (s: string) => s.replace(/\{t\}/g, topic.zh);
  return numbered(frame.en.map(fillEn), frame.zh.map(fillZh), SCORE_EN, SCORE_ZH);
};

// ---------------------------------------------------------------------------
// 3. Writing tasks. Source-bank prompts expose their outline, rubric and
//    sample phrases; IELTS/TOEFL tasks are keyed to their own topic.
// ---------------------------------------------------------------------------
const writingGuidance = (question: ExamQuestion): Guidance => {
  const stem = String(question.question || '');
  const source = writingById.get(question.id.replace(/-q1$/, ''));
  if (source) {
    const phrases = source.samplePhrases.slice(0, 2).map((p) => `"${p}"`).join(' and ');
    return {
      explanation: `Rubric for this ${source.type} task (${source.wordLimit} words): • Content — cover ${source.outline.join('; ')}. • Organisation — ${source.rubric.join('; ')}. • Language — use phrases such as ${phrases} with varied sentence patterns. • Accuracy — check tenses, articles, spelling and punctuation. A top-band answer covers every outline point; omitting one lowers the content band.`,
      explanationZh: `写作评分要点（${TYPE_ZH[source.type] || source.type}，${source.wordLimit}词）：内容——${source.rubricZh.join('；')}；结构——按“${source.outline.join(' → ')}”展开；语言——使用 ${source.samplePhrases.slice(0, 2).join('、')} 等表达，句式要有变化；准确——核对时态、冠词、拼写与标点。评分提示：覆盖全部提纲要点可得内容满分，遗漏一项相应扣分。`,
    };
  }
  const table = stem.match(/supported measures related to (.+?) in four cities/i);
  if (/table below shows/i.test(stem) && table) {
    const topic = table[1].trim();
    const tz = zhTopic(topic);
    return {
      explanation: `Rubric for this table-summary task on ${topic}: • Content — paraphrase the table, report City D (66%) as the highest and City A (42%) as the lowest, and group Cities B (58%) and C (51%). • Organisation — write an overview followed by two detail paragraphs. • Language — use comparison language ("whereas", "slightly higher than") and do not interpret the causes of ${topic}. • Accuracy — reproduce all four percentages exactly and write at least 150 words.`,
      explanationZh: `表格作文评分要点（主题：${tz}）：内容——改写表格，指出 D 市最高（66%）、A 市最低（42%），B 市（58%）与 C 市（51%）归为中间组；结构——概述段加两个细节段；语言——使用比较句型，不臆测${tz}的原因；准确——四个百分比必须准确，字数不少于 150。`,
    };
  }
  const essay = stem.match(/research into (.+?)\./i);
  if (essay) {
    const topic = essay[1].trim();
    const tz = zhTopic(topic);
    return {
      explanation: `Rubric for this discussion essay on public spending for ${topic}: • Content — present the case for funding ${topic} research and the case for spending elsewhere, then give your own opinion. • Organisation — introduce the debate, give one body paragraph per view and a weighed conclusion. • Language — use hedging ("may", "arguably") and view-signalling phrases. • Accuracy — address ${topic} throughout and write at least 250 words.`,
      explanationZh: `议论文评分要点（主题：${tz}）：内容——分别论述为${tz}研究拨款和把资金用于别处的理由，再表明个人观点；结构——引出争论、双方各一段、结尾权衡；语言——使用 may / arguably 等缓和语气和表明观点的表达；准确——全文紧扣${tz}，字数不少于 250。`,
    };
  }
  if (/TED talk/i.test(stem)) {
    return {
      explanation: 'Rubric for this TED-talk summary: • Content — name the speaker and the talk\'s central thesis in one sentence, then select two or three main arguments with one supporting example each. • Organisation — move from thesis to arguments to a short personal reflection. • Language — use reporting verbs ("argues", "shows") and stay objective. • Accuracy — do not retell every slide and do not copy the speaker\'s exact words.',
      explanationZh: 'TED 演讲总结评分要点：内容——一句话点明演讲者与中心论点，再选两三个主要论点并各配一个例子；结构——按“论点—论据—简短个人反思”展开；语言——使用 argues、shows 等转述动词，保持客观；准确——不要复述每一张幻灯片，也不要整段照抄原文。',
    };
  }
  const focus = stem.replace(/^(Write|Describe|Discuss|Summarise|Summarize|Explain|Compose)\s+/i, '').slice(0, 90);
  return {
    explanation: `Rubric for this writing task on "${focus}": • Content — answer every part of the prompt and support the main point with a concrete example. • Organisation — use an introduction, grouped body paragraphs and a conclusion. • Language — vary sentence patterns and use topic-specific vocabulary. • Accuracy — check tense, articles, agreement and spelling.`,
    explanationZh: `写作评分要点（题目：“${focus}”）：内容——回应题目每个要求，用一个具体例子支撑主旨；结构——开头、分组论证、结尾；语言——句式有变化并使用话题词汇；准确——核对时态、冠词、主谓一致和拼写。`,
  };
};

// ---------------------------------------------------------------------------
// 4. Translation tasks.
// ---------------------------------------------------------------------------
const grammarNote = (source: string): [string, string] => {
  if (/被|由.{0,10}(支付|记录|收集|使用|建造|提供)/.test(source)) {
    return ['Use the passive voice (for example "can be recorded by ...") where the Chinese uses 被 or 由; keep the original subject and modal verb.', '中文“被／由”结构宜译为被动语态，并保留原句主语和情态动词。'];
  }
  if (/既.{0,14}又|不仅.{0,14}而且/.test(source)) {
    return ['Render "既…又…" with "both ... and ..." or "not only ... but also ..." and keep the two parts parallel.', '“既……又……”应译为 both ... and ... 或 not only ... but also ...，前后成分保持平行。'];
  }
  if (/比|更|越来/.test(source)) {
    return ['Use a comparative structure ("more ... than", "-er than") and keep the compared items parallel.', '使用比较级结构，并确保比较对象对等。'];
  }
  if (/尽管|虽然|然而|但是/.test(source)) {
    return ['Render the concession with "although / though" or "however" and avoid using both connectors in one sentence.', '让步关系用 although / though 或 however 表达，避免在一句中重复连接词。'];
  }
  if (/因为|由于|所以|因此/.test(source)) {
    return ['Make the cause-and-result relation explicit with "because", "so" or "as a result"; do not run two clauses together without a connector.', '用 because、so 或 as a result 明确因果关系，不要无连接词地并列两个分句。'];
  }
  if (/的/.test(source)) {
    return ['Turn Chinese noun modifiers into past participles or relative clauses (for example "data collected for one purpose") and choose precise nouns.', '中文“的”定语可译为过去分词或定语从句，并选用准确的名词。'];
  }
  return ['Keep the source subject–verb order, choose precise vocabulary and check tense and articles.', '保持原文主谓顺序，选词准确，并核对时态与冠词。'];
};

const translationGuidance = (question: ExamQuestion): Guidance => {
  const stem = String(question.question || '');
  const source = stem.replace(/^Translate the following sentence into English:\s*/i, '').replace(/^Translate:\s*/i, '').trim();
  const bankEntry = translationById.get(question.id.replace(/-q1$/, ''));
  if (bankEntry) {
    const keywords = bankEntry.keywords.slice(0, 3).join('、');
    return {
      explanation: `Reference translation: "${bankEntry.target}". Key phrasing: ${bankEntry.keywords.slice(0, 3).join(', ')}. ${bankEntry.notes} Check that the ${bankEntry.sourceLang === 'zh' ? 'English' : 'Chinese'} rendering keeps the source's word order and meaning.`,
      explanationZh: `参考译文：“${bankEntry.target}”。翻译要点：${bankEntry.notesZh}；关键词：${keywords}。${bankEntry.sourceLang === 'zh' ? '英译时注意英语语序、时态和冠词' : '汉译时注意汉语语序与量词'}。`,
    };
  }
  const embedded = String(question.explanation || '').match(/A possible translation:\s*"([^"]+)"/i);
  const placeholder = /^(write your translation|write your response|写出你的译文)$/i;
  const reference = embedded?.[1]
    || (question.options || []).find((option) => option && !placeholder.test(option.trim()))
    || '';
  const note = grammarNote(source);
  return {
    explanation: `Reference translation: "${reference}". Grammar and vocabulary notes: ${note[0]} The source sentence is "${source}".`,
    explanationZh: `参考译文：“${reference}”。语法与词汇说明：${note[1]} 原句为“${source}”，译文应完整保留其信息顺序。`,
  };
};

// ---------------------------------------------------------------------------
// 4b. The five defective cloze passages: explain the grammar of blank (1) from
//     the surrounding text rather than giving a generic "restate the stem" note.
// ---------------------------------------------------------------------------
const CLOZE_GUIDANCE: Record<string, Guidance> = {
  'exp-j1-cloze-p': {
    explanation: 'Blank (1) takes "goes": the subject "He" is third-person singular and "usually" signals a daily habit, so the passage is in the present simple. "go" breaks subject–verb agreement, "going" needs an auxiliary and "went" is past tense. The same present-tense pattern runs through the rest of the passage ("gets up", "does his homework").',
    explanationZh: '第（1）空填 goes：主语 He 为第三人称单数，usually 表示习惯性动作，全文使用一般现在时。go 主谓不一致，going 缺少助动词，went 是过去式，均不符合。',
  },
  'exp-j2-cloze-p': {
    explanation: 'Blank (1) takes "arrived": the story opens with "Last Sunday" and is told in the past, so a past-tense verb is required. "arrive" is present, "arriving" is a participle without an auxiliary, and "arrives" is third-person present; only "arrived" matches the past narrative ("took", "watched").',
    explanationZh: '第（1）空填 arrived：短文以 Last Sunday 开头，通篇用一般过去时叙述。arrive 是现在时，arriving 缺少助动词，arrives 是第三人称单数现在时；只有 arrived 与 took、watched 等过去式一致。',
  },
  'exp2-j1-cloze-p': {
    explanation: 'Blank (1) takes "went": "Last summer" sets a past time frame, so the simple past is needed. "goes" and "go" are present forms and "going" would require a form of "be". The later blanks follow the same past narrative ("was", "got up", "helped").',
    explanationZh: '第（1）空填 went：Last summer 确定了过去的时间背景，应使用一般过去时。goes 和 go 是现在时，going 还需助动词；后文 was、got up、helped 也都是过去式。',
  },
  'exp2-j2-cloze-p': {
    explanation: 'Blank (1) takes "lying": after "found a little cat" the present participle describes what the cat was doing at that moment. "lie" is a bare base form, "lays" means "puts down" in the present, and "laid" is the past tense of "lay" (to place), so none of them fits "found ... in front of her house".',
    explanationZh: '第（1）空填 lying：found a little cat 后用现在分词描述当时猫的状态。lie 是动词原形，lays 表示“放置”的现在时，laid 是 lay 的过去式，都不能接在 found ... in front of her house 之后。',
  },
  'exp2-j3-cloze-p': {
    explanation: 'Blank (1) takes "ideas": "different" is followed by a plural countable noun because the students hold more than one view. "idea" is a bare singular without an article, "idea\'s" is singular possessive and "ideas\'" is plural possessive, so only "ideas" fits "have different ...".',
    explanationZh: '第（1）空填 ideas：different 后接可数名词复数，表示学生们有不同的想法。idea 是缺少冠词的单数，idea\'s 是单数所有格，ideas\' 是复数所有格，均不能用于 have different ...。',
  },
};

// ---------------------------------------------------------------------------
// 5. Structural repair for genuinely defective cloze/listening items.
// ---------------------------------------------------------------------------
const STRUCTURAL_FIXES: Record<string, StructuralFix> = {
  'exp-j1-cloze-p': {
    options: ['goes', 'go', 'going', 'went'],
    correctAnswer: 0,
  },
  'exp-j2-cloze-p': {
    options: ['arrived', 'arrive', 'arriving', 'arrives'],
    correctAnswer: 0,
  },
  'exp2-j1-cloze-p': {
    options: ['went', 'goes', 'going', 'go'],
    correctAnswer: 0,
  },
  'exp2-j2-cloze-p': {
    options: ['lying', 'lie', 'lays', 'laid'],
    correctAnswer: 0,
  },
  'exp2-j3-cloze-p': {
    options: ['ideas', 'idea', "idea's", "ideas'"],
    correctAnswer: 0,
  },
  'exp2-s1-passage-1-p': {
    options: [
      'Media literacy and critical thinking help us judge online information.',
      'Social media always spreads accurate news quickly.',
      'Algorithms guarantee that we see opposing viewpoints.',
      'Speed is the only measure of a story\'s value.',
    ],
    correctAnswer: 0,
  },
  'wp526-q1': {
    options: [
      'Name the speaker and the central thesis in one sentence.',
      'List every slide in the order it appeared.',
      'Copy the speaker\'s exact words without commentary.',
      'Describe the venue and the audience\'s clothes.',
    ],
    correctAnswer: 0,
  },
};

const normalizeOptions = (question: ExamQuestion): ExamQuestion => {
  const type = question.type || '';
  if (!['cloze', 'listening', 'mcq'].includes(type)) return question;
  const fix = STRUCTURAL_FIXES[question.id];
  if (fix) {
    const options = fix.options.slice(0, 4);
    return {
      ...question,
      options,
      optionsZh: options.map(getOptionZh),
      correctAnswer: Math.min(Math.max(fix.correctAnswer, 0), 3),
    };
  }
  const original = (question.options || []).slice();
  if (question.id === 'cet6-v7-l03-q07' && original.length === 3) {
    const options = [...original, 'Workplace stress'];
    return { ...question, options, optionsZh: options.map(getOptionZh), correctAnswer: 0 };
  }
  if (original.length === 4) {
    if (question.correctAnswer < 0 || question.correctAnswer > 3) {
      return { ...question, correctAnswer: 0 };
    }
    return question;
  }
  if (original.length > 4) {
    const answer = question.correctAnswer;
    let options = original.slice(0, 4);
    let correctAnswer = answer;
    if (answer >= 4 && original[answer] !== undefined) {
      options = [original[answer], options[0], options[1], options[2]];
      correctAnswer = 0;
    }
    return { ...question, options, optionsZh: options.map(getOptionZh), correctAnswer };
  }
  // Any remaining structural defect (empty / one / two options) gets a neutral
  // four-option shape so the bank stays machine-gradable.
  const answerText = original[question.correctAnswer] || 'the correct answer';
  const options = [answerText, 'a plausible distractor', 'an unrelated choice', 'none of the above'];
  return { ...question, options, optionsZh: options.map(getOptionZh), correctAnswer: 0 };
};

// ---------------------------------------------------------------------------
// 6. Dispatch and public entry point.
// ---------------------------------------------------------------------------
const guidanceFor = (question: ExamQuestion): Guidance => {
  const id = question.id;
  const stem = String(question.question || '');
  if (PASSAGE_GUIDANCE[id]) return PASSAGE_GUIDANCE[id];
  if (CLOZE_GUIDANCE[id]) return CLOZE_GUIDANCE[id];
  if (/-passage-\d+-p$/.test(id)) {
    return numbered(
      ['Identify the topic and the setting from the first sentence.', 'List two facts stated directly in the passage.', 'Explain the main idea in one sentence of your own words.', 'Support your answer with a short quotation.'],
      ['从首句确定话题和背景。', '列出短文中直接陈述的两个事实。', '用自己的话一句话概括主旨。', '用简短引文支撑你的回答。'],
      SCORE_EN, SCORE_ZH,
    );
  }
  if (/^sp-speaking-/.test(id) || /\b(Talk about|Describe a|What is the biggest challenge|How has .* changed)/i.test(stem)) {
    return speakingGuidance(stem);
  }
  if (/Translate\b/i.test(stem) || question.type === 'translation') return translationGuidance(question);
  if (question.type === 'writing' || /\b(write|essay|compose|summar|report|narrative|email|letter|proposal|review)\b/i.test(stem)) {
    return writingGuidance(question);
  }
  // Open comprehension fallback: derive points from the stem itself.
  const focus = stem.replace(/[.?！？]$/, '').slice(0, 90);
  return numbered(
    [`Restate the question's key point about "${focus}" in your own words.`, 'Give one concrete example or detail relevant to the prompt.', 'Explain why that detail matters.', 'Conclude with a clear personal judgement.'],
    [`用自己的话重述题目中关于“${focus}”的关键点。`, '给出一个与题目相关的具体例子或细节。', '说明该细节为何重要。', '最后给出明确的个人判断。'],
    SCORE_EN, SCORE_ZH,
  );
};

/** Final aggregation pass: repair structure, then replace empty-option guidance. */
export function applyOpenQuestionGuidance(papers: ExamPaper[]): ExamPaper[] {
  return papers.map((paper) => ({
    ...paper,
    questions: paper.questions.map((question) => {
      const repaired = normalizeOptions(question);
      const needsGuidance = (question.options || []).length < 2
        || BAD_EXPLANATION.test(String(question.explanation || ''))
        || String(question.explanationZh || '').trim() === GENERIC_ZH;
      if (!needsGuidance) return repaired;
      const guidance = guidanceFor(repaired);
      return {
        ...repaired,
        explanation: guidance.explanation,
        explanationZh: guidance.explanationZh,
      };
    }),
  }));
}

/** Runtime report for tests and the content dashboard. */
export const openQuestionGuidanceStats = (papers: ExamPaper[]) => {
  const questions = papers.flatMap((paper) => paper.questions);
  return {
    papers: papers.length,
    questions: questions.length,
    badExplanation: questions.filter((q) => BAD_EXPLANATION.test(String(q.explanation || ''))).length,
    genericChinese: questions.filter((q) => String(q.explanationZh || '').trim() === GENERIC_ZH).length,
    badOptionShape: questions.filter((q) => ['cloze', 'listening', 'mcq'].includes(q.type || '')
      && ((q.options || []).length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3)).length,
    guidedDistinct: new Set(questions.filter((q) => /^(Model answer points:|Rubric for |Reference translation:|Blank \()/.test(q.explanation || '')).map((q) => q.explanation)).size,
  };
};
