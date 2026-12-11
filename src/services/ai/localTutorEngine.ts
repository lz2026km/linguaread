/**
 * Deterministic, offline tutoring engine.
 *
 * Everything in this file is authored local knowledge: a small grammar rule
 * book, a small bilingual phrase table, a small lexical table and a few IPA
 * entries. The engine deliberately does NOT pretend to call a remote model,
 * does not fetch anything, and never invents facts outside those tables.
 *
 * Callers provide optional learning state (page name, CEFR level, words from
 * their own lookup history, recent writing). Heavy content data is never
 * imported here; it is supplied by the caller at runtime.
 */

import { analyzeText } from './correctionEngine';
import { checkContent } from './safetyFilter';

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type TutorIntent =
  | 'grammar'
  | 'translation'
  | 'vocabulary'
  | 'pronunciation'
  | 'writing'
  | 'exam-writing'
  | 'register'
  | 'study-plan'
  | 'out-of-scope'
  | 'general';

export const LOCAL_ENGINE_NOTICE =
  '（本地引擎：答案由内置规则与本机学习数据生成，未连接外部 AI，也未联网查询）';

const CEFR_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export interface LocalTutorContext {
  /** Page the learner is currently on, e.g. 'AI 导师 · 餐厅点餐'. */
  currentPage?: string;
  /** If absent the engine infers a level from the learner's own input. */
  cefr?: CEFRLevel;
  /** Words supplied by the caller from the local lookup history / notebook. */
  localVocabulary?: string[];
  /** Recent learner writing supplied by the caller, used for grounding. */
  localWritingSample?: string;
  /** Previous turns so short follow-ups ("再举个例子") stay contextual. */
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

export interface TutorAnswer {
  text: string;
  intent: TutorIntent;
  level: CEFRLevel;
  followUp: string;
  /** Human-readable names of the local material actually used. */
  citedCorpus: string[];
  stance: 'local-only';
}

interface GrammarRule {
  id: string;
  titleZh: string;
  title: string;
  patterns: RegExp[];
  simple: string;
  standard: string;
  advanced?: string;
  examples: string[];
  mistake: string;
}

interface LexiconEntry {
  key: string;
  meaningZh: string;
  partOfSpeech: string;
  usage: string;
  collocations: string[];
  examples: string[];
}

interface PhraseEntry {
  en: string;
  zh: string;
  note?: string;
}

const GRAMMAR_RULES: GrammarRule[] = [
  {
    id: 'present-perfect',
    titleZh: '现在完成时与一般过去时',
    title: 'Present perfect vs. simple past',
    patterns: [
      /\bpresent\s+perfect\b/i,
      /现在完成(时)?/,
      /\b(have|has)\s+(been|gone|finished|lived|worked|studied|seen|done)\b/i,
    ],
    simple: 'have/has + 过去分词。它讲的是过去发生、但对现在还有影响的事，常和 for、since、already、yet 一起用。一般过去时只讲过去已经结束的事，常和 yesterday、last year 一起用。',
    standard: '现在完成时 = have/has + 过去分词，强调过去动作与现在的联系（经历、持续、结果）。since 后面接时间点（since 2020），for 后面接一段时间（for three years）。一般过去时描述已结束的过去动作，要和明确的过去时间状语连用。',
    advanced: '注意语体差别：美式英语在口语里常把刚发生的事说成一般过去时（I just saw him），而英式英语更倾向现在完成时（I have just seen him）。叙事时，现在完成时用于引出话题，随后通常切换为一般过去时展开细节。',
    examples: [
      'I have lived here for three years.（我在这里住了三年，现在还住着）',
      'I lived here in 2020.（我 2020 年住在这里，现在已经不住了）',
    ],
    mistake: '❌ I have seen him yesterday.　✅ I saw him yesterday. 明确过去时间（yesterday / last week / in 2020）不能和现在完成时搭配。',
  },
  {
    id: 'conditionals',
    titleZh: '条件句',
    title: 'Conditionals',
    patterns: [/\bconditionals?\b/i, /条件句|虚拟语气/, /\bif\b.{0,80}\bwould\b/i],
    simple: 'If 表示“如果”。If + 现在，就会……：If it rains, I will stay home. 表示与现在事实相反的假设时，用 If + 过去，would + 动词原形。',
    standard: '零条件句：If + 现在，现在（普遍真理，If you heat ice, it melts）。第一条件句：If + 现在，will + 动词（真实可能）。第二条件句：If + 过去，would + 动词原形（与现在事实相反）。if 从句和主句可以互换位置，互换时逗号位置要跟着变。',
    advanced: '第三条件句 If + had done, would have done 用于与过去事实相反的假设；混合条件句可以把过去条件与现在结果组合（If I had studied, I would be a doctor now）。',
    examples: [
      'If you study today, you will pass the test.',
      'If I were you, I would practise every day.',
    ],
    mistake: '❌ If I will be you, I would go.　✅ If I were you, I would go. if 从句里通常不用 will 表示将来。',
  },
  {
    id: 'passive-voice',
    titleZh: '被动语态',
    title: 'Passive voice',
    patterns: [/\bpassive\b/i, /被动语态/, /\bbe\s+\w+ed\s+by\b/i],
    simple: '被动语态 = be + 过去分词。不知道或不必说谁做的动作时，就用被动。The window was broken.',
    standard: '被动语态结构为 be + 过去分词（+ by + 动作发出者）。一般现在时 is/are done，一般过去时 was/were done，完成时 have/has been done。被动常用于科技、新闻与正式写作，因为动作本身比执行者更重要。',
    advanced: '只有及物动词通常才能变被动；不及物动词（happen, arrive, sleep）没有被动形式。学术写作常用 "It is believed that..." 这类形式客观化表述。',
    examples: [
      'The book was written by a Chinese author.',
      'The experiment has been repeated three times.',
    ],
    mistake: '❌ The accident was happened yesterday.　✅ The accident happened yesterday. happen 是不及物动词。',
  },
  {
    id: 'agreement',
    titleZh: '主谓一致',
    title: 'Subject-verb agreement',
    patterns: [/主谓一致/, /\bsubject[- ]verb\b/i, /\b(he|she|it)\s+(don't|dont|have|are)\b/i, /\b(they|we|you)\s+(doesn't|is|has)\b/i],
    simple: 'he / she / it 后面，一般现在时动词要加 -s 或 -es；I / you / we / they 用原形。be 动词：I am，he/she/it is，you/we/they are。',
    standard: '第三人称单数主语在一般现在时里使用动词的 -s/-es 形式（She works）。助动词 do/does 后面的实义动词一律用原形（Does she like it?）。主语由 and 连接通常视为复数，由 either/or、neither/nor 连接时遵循就近原则。',
    examples: [
      'She works in a library.',
      'Does she like classical music?',
    ],
    mistake: '❌ She have a dog. / Does she likes it?　✅ She has a dog. / Does she like it?',
  },
  {
    id: 'articles',
    titleZh: '冠词 a / an / the',
    title: 'Articles',
    patterns: [/冠词/, /\barticles?\b/i, /\ba\s+or\s+an\b/i],
    simple: '第一次提到的单数可数名词用 a/an，再次提到或双方都知道的用 the。元音音素前用 an：an apple, an hour。',
    standard: 'a/an 用于首次提及的可数单数名词；the 用于特指、第二次提及、双方都知道的事物以及独一无二的事物（the sun）。不可数名词与复数名词泛指时不加 a/an：I like music. / I like books.',
    advanced: '专有名词、职位头衔与餐食语言名通常零冠词（become president, speak English, have breakfast）；当它们被限定为具体的一次时则加冠词（the England I remember）。',
    examples: [
      'I bought a book. The book is interesting.',
      'She is an honest person.',
    ],
    mistake: '❌ He is a honest man.　✅ He is an honest man. honest 的 h 不发音，开头是元音音素。',
  },
  {
    id: 'comparatives',
    titleZh: '比较级与最高级',
    title: 'Comparatives and superlatives',
    patterns: [/比较级|最高级/, /\bcomparative\b/i, /\bsuperlative\b/i, /\bmore\s+(better|best|good)\b/i],
    simple: '短词一般加 -er / -est（taller, tallest）；长词用 more / most（more interesting）。better 和 best 本身已经是比较级和最高级。',
    standard: '单音节和部分双音节形容词用 -er/-est；三音节及以上用 more/most。不规则形式需要单独记：good → better → best，bad → worse → worst。比较两者用 than，同类事物才能比较。',
    advanced: '程度修饰语 much / far / a lot 可以加强比较级（much better），但 very 通常不能修饰比较级（very better 不自然）；修饰最高级可用 by far / the very best。',
    examples: [
      'This book is more interesting than that one.',
      'She is the best student in our class.',
    ],
    mistake: '❌ This is more better than that.　✅ This is better than that.',
  },
  {
    id: 'quantifiers',
    titleZh: 'many / much 与可数名词',
    title: 'Countable and uncountable nouns',
    patterns: [/可数名词|不可数/, /\bcountable\b/i, /\buncountable\b/i, /\b(much|many)\s+(people|water|money|information|advice|books)\b/i],
    simple: 'many 用在可数复数前（many books），much 用在不可数名词前（much water / money / information）。a lot of 两个都能用。',
    standard: 'many + 可数复数；much + 不可数名词；a lot of / lots of 既能修饰可数复数也能修饰不可数名词。注意 advice、information、news、furniture 在英语里是不可数名词，不能加 -s。',
    examples: [
      'How many people are coming?',
      'I do not have much time today.',
    ],
    mistake: '❌ much people / many information　✅ many people / much information',
  },
  {
    id: 'there-be',
    titleZh: 'there be 句型',
    title: 'There is / There are',
    patterns: [/\bthere\s+(is|are|was|were)\b/i, /there\s+be\b/i, /there\s+.*(有|存在)/],
    simple: 'there is 后面接单数或不可数名词，there are 后面接复数名词。There is a book on the desk.',
    standard: 'there be 表示“某处有某物”。be 的形式由后面最先出现的名词决定（就近原则）：There is a book and two pens on the desk. 过去式用 there was / there were，将来时用 There will be。',
    examples: [
      'There are three students in the room.',
      'There was a problem with the ticket.',
    ],
    mistake: '❌ There are a book on the desk.　✅ There is a book on the desk.',
  },
  {
    id: 'time-prepositions',
    titleZh: '时间介词 in / on / at',
    title: 'Prepositions of time',
    patterns: [/时间介词/, /\bprepositions?\s+of\s+time\b/i, /\bin\s+(january|2020|summer|the\s+morning)\b/i, /\bon\s+monday/i],
    simple: 'in 用在月、年、季节和上午下午晚上前（in July, in 2020, in the morning）；on 用在具体某一天前（on Monday）；at 用在具体时刻前（at 8 o’clock）。',
    standard: 'in + 较长的时间段（月/年/季节/世纪/泛指上下午）；on + 具体某一天或某天的上下午晚上（on Monday, on the evening of May 1st）；at + 具体时刻或固定搭配（at night, at the weekend）。this / last / next / every 前面不加介词。',
    examples: [
      'We will meet on Friday at 3 p.m.',
      'She was born in 1998.',
    ],
    mistake: '❌ I will call you in Monday.　✅ I will call you on Monday.',
  },
  {
    id: 'since-vs-for',
    titleZh: 'since 与 for',
    title: 'Since vs. for',
    patterns: [
      /since\s*(和|vs\.?|与)\s*for/i,
      /for\s*(和|vs\.?|与)\s*since/i,
      /since.{0,30}for.{0,20}区别/i,
      /\bsince\s+(19\d{2}|20\d{2}|january|monday|yesterday|last\s+year|i\s+was|i\s+started)\b/i,
      /\bfor\s+(three|two|several|many|a)\s+(years|months|weeks|days|hours)\b/i,
    ],
    simple: 'for 后面接一段时间（for three years，三年）；since 后面接点（since 2020，从 2020 年起）。两者常和现在完成时一起用。',
    standard: 'for + 一段时间（for two weeks / for a long time），回答“多久”；since + 时间点（since 2019 / since last Monday / since I was a child），回答“从何时起”。since 引导的从句常用一般过去时（since I moved here），主句常用现在完成时。',
    advanced: '在正式写作里 since 还可以作连词表示“因为”，语气比 because 弱，常放在句首：Since the data are limited, we draw a cautious conclusion. 不要和“自从”的用法混淆。',
    examples: [
      'I have studied English for three years.（我学英语三年了）',
      'I have studied English since 2021.（我从 2021 年起学英语）',
    ],
    mistake: '❌ I have studied English since three years.　✅ I have studied English for three years. 一段时间前用 for。',
  },
  {
    id: 'some-vs-any',
    titleZh: 'some 与 any',
    title: 'Some vs. any',
    patterns: [/some\s*(和|vs\.?|与)\s*any/i, /any\s*(和|vs\.?|与)\s*some/i, /some.{0,20}any.{0,20}区别/i],
    simple: '肯定句一般用 some（I have some questions）；否定句和疑问句一般用 any（I do not have any questions）。',
    standard: 'some 常用于肯定句，以及表示请求或建议的疑问句（Would you like some tea?）；any 常用于否定句、普通疑问句和条件句（If you have any questions...）。some 还可表示“某个”（some day），any 可表示“任何一个”（Any student can join）。',
    examples: ['There is some milk in the fridge.', 'Are there any apples left?'],
    mistake: '❌ I do not have some money.　✅ I do not have any money. 否定句中通常用 any。',
  },
  {
    id: 'will-vs-going-to',
    titleZh: 'will 与 be going to',
    title: 'Will vs. be going to',
    patterns: [/will\s*(和|vs\.?|与)\s*going\s+to/i, /going\s+to\s*(和|vs\.?|与)\s*will/i, /将来时.{0,20}区别/i],
    simple: 'be going to 表示“打算、计划好的事”；will 常表示临时决定、预测或承诺。看云的时候说：It is going to rain.',
    standard: 'be going to 强调说话前已有的计划或现有迹象（I am going to visit my grandma tomorrow）；will 常用于说话时作出的决定（I will answer the phone）、预测（It will rain tomorrow）和承诺（I will help you）。很多日常场景里两者可以互换，语气差别很细微。',
    advanced: '书面语里 will 更常用于客观预测，be going to 偏口语。注意 be going to 后面接动词原形：I am going to study，不要说成 I will going to study。',
    examples: ['I am going to study abroad next year.（已计划好）', 'I will help you with your English.（临时承诺）'],
    mistake: '❌ I will going to study.　✅ I am going to study. going to 前需要 be 动词。',
  },
  {
    id: 'ed-ing-adjectives',
    titleZh: '-ed 与 -ing 形容词',
    title: '-ed vs. -ing adjectives',
    patterns: [
      /\bed\s*(和|vs\.?|与)\s*ing\b/i,
      /\b(bored|boring|interested|interesting|excited|exciting|tired|tiring|confused|confusing|surprised|surprising)\b/i,
    ],
    simple: '-ing 形容词表示“令人……的”（The book is interesting）；-ed 形容词表示“人感到……的”（I am interested）。',
    standard: '-ing 形容词描述事物本身的性质：a boring class（一节无聊的课）；-ed 形容词描述人的感受：I am bored（我感到无聊）。常见成对词：interested / interesting、excited / exciting、tired / tiring、confused / confusing、surprised / surprising。',
    examples: ['I was excited about the trip. The trip was exciting.', 'The lecture was confusing, so I felt confused.'],
    mistake: '❌ I am interesting in English.　✅ I am interested in English. 表示“感兴趣”用 -ed。',
  },
  {
    id: 'gerund-infinitive',
    titleZh: '动名词与不定式',
    title: 'Gerund vs. infinitive',
    patterns: [
      /动名词.{0,12}不定式|gerund.{0,20}infinitive/i,
      /\b(enjoy|avoid|finish|mind|suggest|keep|practise|practice)\s+(doing|to\s+do)\b/i,
      /\b(want|decide|hope|plan|agree|promise)\s+(doing|to\s+do)\b/i,
      /\b(enjoy|avoid|finish|mind|suggest)\s+to\b/i,
    ],
    simple: '有些动词后面接 doing（enjoy doing, avoid doing, finish doing）；有些接 to do（want to do, decide to do, hope to do）。',
    standard: '常接动名词（doing）的动词：enjoy, avoid, finish, mind, suggest, keep, practise；常接不定式（to do）的动词：want, decide, hope, plan, agree, promise。介词后面也用 doing：be good at drawing、look forward to seeing you。',
    advanced: '少数动词两种形式都有但意思不同：remember doing（记得做过）与 remember to do（记得去做）；stop doing（停止正在做的事）与 stop to do（停下来去做另一件事）。',
    examples: ['I enjoy reading in my free time.', 'She decided to study abroad.'],
    mistake: '❌ I enjoy to read.　✅ I enjoy reading. enjoy 后接动名词。',
  },
  {
    id: 'make-vs-do',
    titleZh: 'make 与 do 的搭配',
    title: 'Make vs. do collocations',
    patterns: [
      /make\s*(和|vs\.?|与)\s*do/i,
      /do\s*(和|vs\.?|与)\s*make/i,
      /\b(make|do)\s+(a\s+decision|homework|research|progress|a\s+mistake|the\s+dishes|a\s+promise)\b/i,
    ],
    simple: 'make 偏向“创造、产生结果”（make a decision, make progress）；do 偏向“执行、完成任务”（do homework, do the dishes）。',
    standard: '常见 make 搭配：make a decision / make progress / make a mistake / make a promise / make friends。常见 do 搭配：do homework / do research / do the dishes / do exercise / do your best。很多搭配属于习惯用法，最好整组记忆。',
    examples: ['I need to make a decision today.', 'I do my homework after dinner.'],
    mistake: '❌ do a decision / make homework　✅ make a decision / do homework',
  },
  {
    id: 'because-vs-because-of',
    titleZh: 'because 与 because of',
    title: 'Because vs. because of',
    patterns: [/because\s*(和|vs\.?|与)\s*because\s*of/i, /\bbecause\s+of\b/i],
    simple: 'because 后面接完整句子（because it rained）；because of 后面接名词或动名词（because of the rain）。',
    standard: 'because 是连词，后接“主语 + 谓语”的从句；because of 是介词短语，后接名词、代词或动名词。同类区别还有 although（接句子）与 despite（接名词或动名词）。',
    examples: ['We stayed home because it rained.', 'We stayed home because of the rain.'],
    mistake: '❌ because of it rained　✅ because it rained / because of the rain',
  },
  {
    id: 'too-vs-enough',
    titleZh: 'too 与 enough',
    title: 'Too vs. enough',
    patterns: [
      /too\s*(和|vs\.?|与)\s*enough/i,
      /\btoo\s+(young|old|tired|busy|early|late|expensive)\b/i,
      /\benough\s+(time|money|sleep|to\s+\w+)\b/i,
    ],
    simple: 'too + 形容词表示“太……（以致于不能）”；enough 放在形容词或副词后面，表示“足够……”。',
    standard: 'too + adj. + to do 表示否定结果：He is too young to go alone（他太小，不能独自去）。adj./adv. + enough + to do 表示足够：She is old enough to decide（她够大，可以自己决定）。enough 修饰名词时放在名词前：enough time。',
    examples: ['It is too cold to swim today.', 'We have enough time to finish.'],
    mistake: '❌ He is enough old.　✅ He is old enough. enough 修饰形容词时要后置。',
  },
  {
    id: 'relative-clauses',
    titleZh: '定语从句 who / which / that',
    title: 'Relative clauses',
    patterns: [/定语从句|relative\s+clause/i, /\b(the\s+(man|woman|girl|boy|book|city))\s+(who|which|that)\b/i],
    simple: '定语从句用来修饰前面的名词。指人常用 who/that，指物常用 which/that：The man who lives next door is a doctor.',
    standard: '限定性定语从句不用逗号：The book that I bought is interesting。非限定性定语从句用逗号，且不能用 that：My brother, who lives in Beijing, is a teacher。关系词作宾语时可以省略（The book I bought...）。',
    examples: ['The girl who won the prize is my classmate.', 'This is the house where I was born.'],
    mistake: '❌ My brother, that lives in Beijing, is a teacher.　✅ My brother, who lives in Beijing, is a teacher. 非限定性从句不用 that。',
  },
  {
    id: 'used-to-vs-be-used-to',
    titleZh: 'used to 与 be used to',
    title: 'Used to vs. be used to',
    patterns: [/used\s+to\s*(和|vs\.?|与)\s*be\s+used\s+to/i, /\bbe\s+used\s+to\b/i, /\bget\s+used\s+to\b/i],
    simple: 'used to + 动词原形表示“过去常常（现在不这样了）”；be used to + 名词/动名词表示“习惯于”。',
    standard: 'used to do 表示“过去常常、过去的状态”，暗示现在已改变（I used to live here）。be used to doing / 名词 表示“已经习惯”（I am used to getting up early）。get used to 强调“逐渐习惯”的过程。',
    examples: ['I used to walk to school, but now I take the bus.', 'She is used to working late.'],
    mistake: '❌ I am used to get up early.　✅ I am used to getting up early. be used to 后接动名词。',
  },
  {
    id: 'must-vs-have-to',
    titleZh: 'must 与 have to',
    title: 'Must vs. have to',
    patterns: [/must\s*(和|vs\.?|与)\s*have\s+to/i, /have\s+to\s*(和|vs\.?|与)\s*must/i],
    simple: 'must 多表示说话人认为“必须”；have to 多表示外部规定或客观需要“不得不”。',
    standard: 'must 强调内在必要性和说话人的态度（I must finish this today）；have to 强调外部要求（I have to wear a uniform at school）。过去或将来的“必须”通常用 have to 的变形（had to / will have to），因为 must 没有过去式。',
    examples: ['I must remember to call her.', 'We had to leave early because of the rain.'],
    mistake: '❌ I musted go.　✅ I had to go. must 没有过去式。',
  },
  {
    id: 'place-prepositions',
    titleZh: '地点介词 in / on / at',
    title: 'Prepositions of place',
    patterns: [
      /地点介词|prepositions?\s+of\s+place/i,
      /\bin\s+(the\s+room|the\s+kitchen|the\s+box)\b/i,
      /\bon\s+(the\s+table|the\s+wall)\b/i,
    ],
    simple: 'in 表示“在……里面”（in the room），on 表示“在……上面”（on the table），at 表示“在某一点/地点”（at the bus stop）。',
    standard: 'in 用于封闭空间或较大区域（in the room / in Beijing）；on 用于表面或街道（on the table / on Main Street）；at 用于具体地点或活动场所（at the door / at school）。判断依据是空间关系，和时间介词的 in/on/at 思路类似。',
    examples: ['My keys are on the table.', 'She is waiting at the bus stop.'],
    mistake: '❌ I will meet you in the bus stop.　✅ I will meet you at the bus stop.',
  },
];

const LEXICON: LexiconEntry[] = [
  {
    key: 'look forward to',
    meaningZh: '期待；盼望',
    partOfSpeech: '短语动词',
    usage: 'to 是介词，后面接名词或动名词（-ing）。写信结尾很常用。',
    collocations: ['look forward to hearing from you', 'look forward to the weekend'],
    examples: ['I look forward to seeing you again.', 'We are looking forward to the holiday.'],
  },
  {
    key: 'make a decision',
    meaningZh: '做决定',
    partOfSpeech: '搭配',
    usage: '英语习惯说 make a decision，不说 do a decision。可以用 reach / come to a decision。',
    collocations: ['make a quick decision', 'make a final decision'],
    examples: ['It took me a long time to make a decision.', 'We need to make a decision today.'],
  },
  {
    key: 'be used to',
    meaningZh: '习惯于……',
    partOfSpeech: '短语',
    usage: 'be used to + 名词/动名词，表示“已经习惯”。不要和 used to + 动词原形（过去常常）混淆。',
    collocations: ['be used to getting up early', 'be used to the weather'],
    examples: ['I am used to spicy food.', 'She is used to working late.'],
  },
  {
    key: 'affect',
    meaningZh: '影响（动词）',
    partOfSpeech: '动词',
    usage: 'affect 通常是动词；effect 通常是名词（结果、影响）。',
    collocations: ['affect the result', 'deeply affected'],
    examples: ['The weather affected our plans.', 'This rule affects everyone.'],
  },
  {
    key: 'effect',
    meaningZh: '效果；影响（名词）',
    partOfSpeech: '名词',
    usage: 'effect 通常是名词，常见搭配 have an effect on。动词“实现/造成”才用 effect，但初学者少用。',
    collocations: ['have an effect on', 'side effect'],
    examples: ['The medicine had a good effect.', 'What effect does it have?'],
  },
  {
    key: 'advice',
    meaningZh: '建议（不可数名词）',
    partOfSpeech: '名词',
    usage: 'advice 不可数，不能说 an advice 或 advices。动词是 advise。',
    collocations: ['give advice', 'a piece of advice'],
    examples: ['Can you give me some advice?', 'Let me give you a piece of advice.'],
  },
  {
    key: 'however',
    meaningZh: '然而；不过',
    partOfSpeech: '副词',
    usage: '表示转折，可放句首并用逗号隔开，也可插在句中。书面语中比 but 更正式。',
    collocations: ['However, ...', 'is, however, ...'],
    examples: ['I wanted to go; however, it rained.', 'This is, however, only a start.'],
  },
  {
    key: 'although',
    meaningZh: '虽然；尽管',
    partOfSpeech: '连词',
    usage: 'although 引导让步从句，主句里不要再加 but。',
    collocations: ['although it was late', 'even although'],
    examples: ['Although it was late, we kept working.', 'Although he is young, he knows a lot.'],
  },
  {
    key: 'despite',
    meaningZh: '尽管',
    partOfSpeech: '介词',
    usage: 'despite 后面接名词或动名词，不直接接句子；接句子要用 although / though。',
    collocations: ['despite the rain', 'despite the fact that ...'],
    examples: ['Despite the rain, we went out.', 'Despite his age, he runs fast.'],
  },
  {
    key: 'opportunity',
    meaningZh: '机会',
    partOfSpeech: '名词',
    usage: 'opportunity 强调“有利的时机”，常接 to do 或 for something；chance 更口语化。',
    collocations: ['a good opportunity', 'take the opportunity to do'],
    examples: ['This is a great opportunity to learn.', 'I took the opportunity to ask a question.'],
  },
  {
    key: 'conversation',
    meaningZh: '对话；交谈',
    partOfSpeech: '名词',
    usage: 'conversation 指两个人以上的交谈；have a conversation with somebody 是常用搭配。',
    collocations: ['have a conversation', 'in conversation with'],
    examples: ['We had a long conversation about culture.', 'She joined our conversation.'],
  },
  {
    key: 'pronunciation',
    meaningZh: '发音',
    partOfSpeech: '名词',
    usage: 'pronunciation 是名词；动词是 pronounce。注意拼写中间的 -nun-。',
    collocations: ['improve your pronunciation', 'word pronunciation'],
    examples: ['Practice improves your pronunciation.', 'Her pronunciation is very clear.'],
  },
  {
    key: 'take part in',
    meaningZh: '参加（活动）',
    partOfSpeech: '短语动词',
    usage: 'take part in + 活动，强调“参与”；join 侧重“加入组织或某人”。',
    collocations: ['take part in an activity', 'take an active part in'],
    examples: ['I took part in the English competition.', 'Everyone can take part in the discussion.'],
  },
  {
    key: 'be responsible for',
    meaningZh: '对……负责',
    partOfSpeech: '搭配',
    usage: 'be responsible for + 名词/动名词；responsible 后不能用 to do。',
    collocations: ['be responsible for the project', 'be responsible for cleaning'],
    examples: ['She is responsible for the sales team.', 'Who is responsible for this mistake?'],
  },
  {
    key: 'in charge of',
    meaningZh: '主管；负责',
    partOfSpeech: '搭配',
    usage: 'in charge of + 名词，指“掌管、主管”；和 be responsible for 接近，但更强调管理权。',
    collocations: ['be in charge of a team', 'the person in charge'],
    examples: ['He is in charge of the library.', 'I am in charge of ordering the books.'],
  },
  {
    key: 'on purpose',
    meaningZh: '故意地',
    partOfSpeech: '副词短语',
    usage: 'on purpose = deliberately；反义表达是 by accident（偶然地）。',
    collocations: ['do something on purpose', 'not on purpose'],
    examples: ['He apologised because he broke the cup on purpose.', 'I did not ignore you on purpose.'],
  },
  {
    key: 'by accident',
    meaningZh: '偶然地；意外地',
    partOfSpeech: '副词短语',
    usage: 'by accident 表示“不是故意的”，常位于句末；也可以说 by chance。',
    collocations: ['find something by accident', 'meet by accident'],
    examples: ['I found this old photo by accident.', 'We met by accident at the station.'],
  },
  {
    key: 'get used to',
    meaningZh: '逐渐习惯于',
    partOfSpeech: '短语',
    usage: 'get used to + 名词/动名词，强调“从不习惯到习惯”的过程；be used to 表示已经习惯的状态。',
    collocations: ['get used to the weather', 'get used to getting up early'],
    examples: ['I am still getting used to the food here.', 'You will get used to it soon.'],
  },
  {
    key: 'be familiar with',
    meaningZh: '熟悉……',
    partOfSpeech: '搭配',
    usage: '人作主语用 be familiar with something；事物作主语用 be familiar to somebody。',
    collocations: ['be familiar with the rules', 'be familiar to readers'],
    examples: ['I am familiar with this software.', 'This song is familiar to most students.'],
  },
  {
    key: 'contribute to',
    meaningZh: '有助于；促成',
    partOfSpeech: '短语动词',
    usage: 'contribute to + 名词/动名词，表示“对……有贡献 / 促成”；to 是介词。',
    collocations: ['contribute to the discussion', 'contribute to success'],
    examples: ['Reading contributes to a larger vocabulary.', 'Everyone contributed to the project.'],
  },
  {
    key: 'result in',
    meaningZh: '导致（结果）',
    partOfSpeech: '短语动词',
    usage: 'result in 后面接“结果”；主语通常是原因。和 result from 方向相反。',
    collocations: ['result in a change', 'result in failure'],
    examples: ['The storm resulted in delays.', 'Hard work can result in success.'],
  },
  {
    key: 'result from',
    meaningZh: '由……引起',
    partOfSpeech: '短语动词',
    usage: 'result from 后面接“原因”；主语通常是结果。和 result in 方向相反。',
    collocations: ['result from a mistake', 'result from poor planning'],
    examples: ['The delays resulted from the storm.', 'Many problems result from poor planning.'],
  },
  {
    key: 'look after',
    meaningZh: '照顾',
    partOfSpeech: '短语动词',
    usage: 'look after = take care of，比 take care of 更口语化；后接名词或代词。',
    collocations: ['look after the children', 'look after yourself'],
    examples: ['I look after my little brother after school.', 'Please look after your passport.'],
  },
  {
    key: 'give up',
    meaningZh: '放弃',
    partOfSpeech: '短语动词',
    usage: 'give up + 名词/动名词；give it up 中代词要放在中间。',
    collocations: ['give up smoking', 'never give up'],
    examples: ['He gave up smoking last year.', 'Do not give up when it gets hard.'],
  },
  {
    key: 'deal with',
    meaningZh: '处理；应对',
    partOfSpeech: '短语动词',
    usage: 'deal with + 名词，表示“处理问题/与人打交道”；比 handle 更常用在口语和写作中。',
    collocations: ['deal with a problem', 'deal with pressure'],
    examples: ['We need to deal with this problem quickly.', 'She knows how to deal with difficult customers.'],
  },
  {
    key: 'complement',
    meaningZh: '补充；与……相辅相成（动词）',
    partOfSpeech: '动词',
    usage: 'complement 表示“使完整、相配”；compliment 表示“赞美”。两个词只差一个字母，含义完全不同。',
    collocations: ['complement each other', 'complement the main idea'],
    examples: ['The two colours complement each other.', 'This example complements the argument.'],
  },
  {
    key: 'compliment',
    meaningZh: '赞美（动词/名词）',
    partOfSpeech: '动词/名词',
    usage: 'compliment somebody on something 表示“因某事称赞某人”；不要和 complement（补充）混淆。',
    collocations: ['compliment somebody on', 'pay a compliment'],
    examples: ['She complimented me on my English.', 'He took it as a compliment.'],
  },
  {
    key: 'adapt',
    meaningZh: '适应；改编',
    partOfSpeech: '动词',
    usage: 'adapt to + 名词 表示“适应”；adapt something for 表示“为……改编”。adopt 是“采纳/收养”。',
    collocations: ['adapt to a new environment', 'be adapted from'],
    examples: ['It takes time to adapt to a new city.', 'The book was adapted for younger readers.'],
  },
  {
    key: 'adopt',
    meaningZh: '采纳；收养',
    partOfSpeech: '动词',
    usage: 'adopt a plan / an idea 表示“采纳”；adopt a child 表示“收养”。不要和 adapt（适应）混淆。',
    collocations: ['adopt a policy', 'adopt an approach'],
    examples: ['The school adopted a new reading plan.', 'They decided to adopt a puppy.'],
  },
  {
    key: 'in terms of',
    meaningZh: '就……而言',
    partOfSpeech: '介词短语',
    usage: 'in terms of + 名词，用于限定讨论角度，是考试写作里较正式的表达。',
    collocations: ['in terms of cost', 'in terms of quality'],
    examples: ['In terms of price, this one is better.', 'In terms of grammar, the essay is strong.'],
  },
  {
    key: 'play a role in',
    meaningZh: '在……中起作用',
    partOfSpeech: '搭配',
    usage: 'play a role in + 名词/动名词；可用 an important / key role 加强语气。',
    collocations: ['play an important role in', 'play a key role in'],
    examples: ['Education plays a key role in development.', 'Family plays a role in language learning.'],
  },
  {
    key: 'have an impact on',
    meaningZh: '对……有影响',
    partOfSpeech: '搭配',
    usage: 'have an impact on + 名词；正式写作里比 affect 更显客观，impact 前常加 positive / negative。',
    collocations: ['have a positive impact on', 'have a negative impact on'],
    examples: ['Exercise has a positive impact on health.', 'Social media has an impact on how we read.'],
  },
  {
    key: 'a wide range of',
    meaningZh: '广泛的；各种各样的',
    partOfSpeech: '搭配',
    usage: 'a wide range of + 复数名词或不可数名词，是考试写作中常用的正式表达。',
    collocations: ['a wide range of topics', 'a wide range of choices'],
    examples: ['The course covers a wide range of topics.', 'Students have a wide range of interests.'],
  },
  {
    key: 'furthermore',
    meaningZh: '此外；而且',
    partOfSpeech: '副词',
    usage: 'furthermore 用于补充并加强前一个论点，语体正式；放在句首并用逗号隔开。',
    collocations: ['Furthermore, ...', 'Furthermore, it is clear that ...'],
    examples: ['The plan is cheap. Furthermore, it is easy to apply.', 'Furthermore, the results were consistent.'],
  },
  {
    key: 'nevertheless',
    meaningZh: '尽管如此',
    partOfSpeech: '副词',
    usage: 'nevertheless 表示让步转折，语体正式，相当于 however，但转折力度更强。',
    collocations: ['Nevertheless, ...', 'It is, nevertheless, true that ...'],
    examples: ['It rained all day. Nevertheless, we went out.', 'The task was hard; nevertheless, we finished it.'],
  },
];

const PHRASEBOOK: PhraseEntry[] = [
  { en: 'thank you', zh: '谢谢', note: '口语里也常说 thanks。' },
  { en: 'thanks', zh: '谢谢' },
  { en: 'how are you', zh: '你好吗？', note: '常见回答：I’m fine, thanks.' },
  { en: 'good morning', zh: '早上好' },
  { en: 'good evening', zh: '晚上好' },
  { en: 'goodbye', zh: '再见' },
  { en: 'please', zh: '请' },
  { en: 'sorry', zh: '对不起' },
  { en: 'i love you', zh: '我爱你' },
  { en: 'nice to meet you', zh: '很高兴认识你' },
  { en: 'how much is it', zh: '多少钱？' },
  { en: 'can you help me', zh: '你能帮我吗？' },
  { en: 'i would like', zh: '我想要', note: '点餐、购物时比 I want 更礼貌。' },
  { en: 'see you later', zh: '回头见' },
];

const IPA_TABLE: Record<string, string> = {
  pronunciation: '/prəˌnʌnsiˈeɪʃən/',
  conversation: '/ˌkɒnvəˈseɪʃən/',
  opportunity: '/ˌɒpəˈtjuːnəti/',
  decision: '/dɪˈsɪʒən/',
  however: '/haʊˈevə/',
};

const OUT_OF_SCOPE_PATTERNS: RegExp[] = [
  /\b(weather forecast|stock price|football score|lottery|president of|capital of|population of)\b/i,
  /\b(write code|debug|python|javascript|medical advice|legal advice|investment advice)\b/i,
  /天气|股价|汇率|彩票|球赛比分|总统是谁|首都|人口是多少|看病|投资建议|写代码|编程题/,
];

const LEARNING_ASK_PATTERN =
  /用法|意思|翻译|语法|单词|词汇|搭配|怎么说|怎么用|造句|grammar|vocabulary|word|usage|translate|meaning|phrase|pronunciation|写作|作文|口语|听力|学习|method|example|例子|语体|正式|非正式|register|rubric|评分标准|考试|雅思|托福|四级|六级|考研|批改|改错|纠正|检查句子/i;

/** Explicit correction requests win over a grammar keyword in the same sentence. */
const WRITING_REQUEST_PATTERN =
  /作文|写作|essay|writing|批改|改错|纠正|改一下|这句话.{0,8}(对吗|怎么改|怎么改)|检查.{0,6}(句子|英文|这段|作文)|correct\s+(this|my)|grammar\s+check/i;

const EXAM_WRITING_PATTERN =
  /考试作文|考试写作|写作评分|评分标准|作文评分|写作检查清单|雅思|托福|中考|高考|四级|六级|考研|rubric|exam\s+writing|ielts|toefl/i;

const REGISTER_PATTERN =
  /语体|正式.{0,4}非正式|非正式|书面语|口语化|formal|informal|register/i;

const FOLLOW_UP_PATTERN =
  /^(再|另外|继续|举个|举一个|例子|为什么|为什么.?|不懂|没懂|没听懂|more|another|again|why|example|go on|\?)/i;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, '').trim();
}

function hasCJK(value: string): boolean {
  return /[\u4e00-\u9fff]/.test(value);
}

/** Pure, deterministic CEFR inference — used only when the caller gave no level. */
export function resolveCEFRLevel(input: string, context?: LocalTutorContext): CEFRLevel {
  if (context?.cefr && CEFR_LEVELS.includes(context.cefr)) return context.cefr;
  const latinWords: string[] = input.toLowerCase().match(/[a-z]+/g) ?? [];
  const avgLength = latinWords.length > 0
    ? latinWords.reduce((sum, word) => sum + word.length, 0) / latinWords.length
    : 0;
  const advancedMarker = /(nevertheless|furthermore|consequently|although|despite|hypothetical|nuance|register|sophisticated|achievement|subjunctive)/i.test(input);
  if (advancedMarker || (latinWords.length >= 12 && avgLength >= 6.5)) return 'C1';
  if (latinWords.length >= 8 && avgLength >= 5.5) return 'B2';
  if (latinWords.length >= 4) return 'B1';
  if (latinWords.length >= 1 || hasCJK(input)) return 'A2';
  return 'A1';
}

function findGrammarRule(input: string): GrammarRule | undefined {
  return GRAMMAR_RULES.find(rule => rule.patterns.some(pattern => pattern.test(input)));
}

function findLexiconEntry(input: string): LexiconEntry | undefined {
  return LEXICON.find(entry =>
    new RegExp(`(^|[^a-z])${escapeRegExp(entry.key)}([^a-z]|$)`, 'i').test(input)
  );
}

function findPhrase(subject: string): PhraseEntry | undefined {
  const key = normalize(subject);
  return PHRASEBOOK.find(entry => normalize(entry.en) === key || normalize(entry.zh) === key);
}

function extractTranslationSubject(input: string): string {
  const quoted = input.match(/["“「'']([^"”」'']{1,160})["”」'']/);
  if (quoted) return quoted[1].trim();
  const marked = input.match(/(?:翻译|translate|译成|译为|怎么说)[:：\s]*(?:成|为|into|to)?\s*(.+)$/i);
  if (marked) return marked[1].trim().replace(/[。！？.!?]+$/, '');
  return input
    .replace(/^(请|帮我|麻烦)?\s*(翻译|translate|把|译成|译为|怎么说)\s*/i, '')
    .trim()
    .replace(/[。！？.!?]+$/, '');
}

function previousUserQuestion(context?: LocalTutorContext): string | undefined {
  const history = context?.history ?? [];
  for (let i = history.length - 1; i >= 0; i--) {
    if (history[i].role === 'user' && history[i].content.trim()) return history[i].content;
  }
  return undefined;
}

interface Classification {
  intent: TutorIntent;
  subject: string;
  grammarRule?: GrammarRule;
  lexiconEntry?: LexiconEntry;
  followUpTopic?: string;
  safetyReason?: string;
}

function isOutOfScope(input: string): boolean {
  if (LEARNING_ASK_PATTERN.test(input)) return false;
  return OUT_OF_SCOPE_PATTERNS.some(pattern => pattern.test(input));
}

function classify(input: string, context?: LocalTutorContext): Classification {
  const safety = checkContent(input);
  if (!safety.safe) {
    return { intent: 'out-of-scope', subject: input, safetyReason: safety.reason };
  }

  let subject = input;
  let followUpTopic: string | undefined;
  if (FOLLOW_UP_PATTERN.test(input.trim())) {
    const previous = previousUserQuestion(context);
    if (previous) {
      subject = previous;
      followUpTopic = previous;
    }
  }

  if (isOutOfScope(subject)) {
    return { intent: 'out-of-scope', subject };
  }
  if (EXAM_WRITING_PATTERN.test(subject)) {
    return { intent: 'exam-writing', subject, followUpTopic };
  }
  if (REGISTER_PATTERN.test(subject)) {
    return { intent: 'register', subject, followUpTopic };
  }
  if (/翻译|translate|translation|译成|译为|怎么说|what.*(in english|in chinese)/i.test(subject)) {
    return { intent: 'translation', subject, followUpTopic };
  }
  // An explicit correction request takes priority over grammar keywords that
  // happen to appear inside the sentence being corrected.
  if (WRITING_REQUEST_PATTERN.test(subject)) {
    return { intent: 'writing', subject, followUpTopic };
  }
  const grammarRule = findGrammarRule(subject);
  if (grammarRule) return { intent: 'grammar', subject, grammarRule, followUpTopic };
  const lexiconEntry = findLexiconEntry(subject);
  if (lexiconEntry) return { intent: 'vocabulary', subject, lexiconEntry, followUpTopic };
  if (/发音|音标|pronunciation|phonetic|\bipa\b|重音|stress|intonation/i.test(subject)) {
    return { intent: 'pronunciation', subject, followUpTopic };
  }
  if (/学习方法|怎么提高|如何学|学习计划|study plan|study method|how (can i|to) improve|口语练习/i.test(subject)) {
    return { intent: 'study-plan', subject, followUpTopic };
  }
  if (/语法|grammar/i.test(subject)) return { intent: 'grammar', subject, followUpTopic };
  if (/单词|词汇|vocabulary|搭配|collocation/i.test(subject)) {
    return { intent: 'vocabulary', subject, followUpTopic };
  }
  return { intent: 'general', subject, followUpTopic };
}

function buildFollowUp(intent: TutorIntent, level: CEFRLevel, rule?: GrammarRule, entry?: LexiconEntry): string {
  if (level === 'A1' || level === 'A2') {
    switch (intent) {
      case 'grammar': return '照着例句写一句你自己的话，好吗？写完告诉我你用了哪个形式。';
      case 'translation': return '你能用刚看到的中文说一句简单英文吗？';
      case 'vocabulary': return `试着用 "${entry?.key ?? '这个词'}" 说一句关于今天的话。`;
      case 'pronunciation': return '你想再核对哪一个词的音标？';
      case 'writing': return '把改好的句子再抄一遍，我帮你用本地规则复核。';
      case 'exam-writing': return '要不要先按清单写三句（观点、理由、例子），我再帮你检查？';
      case 'register': return '你能把一句口语说法改成正式说法吗？';
      case 'study-plan': return '你今天愿意先试第一步吗？';
      case 'out-of-scope': return '要不要我教你用英语说这个话题的常用词？';
      default: return '你想先练语法、单词还是翻译？说一个具体例子就行。';
    }
  }
  switch (intent) {
    case 'grammar': return rule
      ? `你能用 ${rule.titleZh} 自己造一句，并说明为什么不用另一种形式吗？`
      : '你能否说出一个你想弄清的具体语法点，我再按你的水平展开？';
    case 'translation': return '你能用刚学到的表达自己造一句，并说清楚使用的场景吗？';
    case 'vocabulary': return entry
      ? `你能用 "${entry.key}" 造一个句子，并告诉我它和近义词在语体上有什么不同吗？`
      : '你能把你查到的词放进一个真实场景里造句吗？';
    case 'pronunciation': return '你想让我用本地 IPA 小词表再核对哪个词，或者对比哪两个词？';
    case 'writing': return '要不要把你改写后的段落再发一次，我用同一套本地规则帮你复核？';
    case 'exam-writing': return '把按清单改写后的段落发给我，我用同一套本地规则再检查一遍。';
    case 'register': return '你能把一句正式句子改成日常口语，并说出改了哪些词吗？';
    case 'study-plan': return '你每天大概有多少时间？告诉我，我把步骤压缩到适合你的长度。';
    case 'out-of-scope': return '要不要我教你用英语描述这个话题的常用表达？';
    default: return '你想先练语法、词汇还是翻译？给我一个具体句子，我就接着讲。';
  }
}

function grammarBody(rule: GrammarRule | undefined, level: CEFRLevel): { body: string; cited: string[] } {
  if (!rule) {
    return {
      body: [
        '我本地语法规则库覆盖这些主题：现在完成时与一般过去时、条件句、被动语态、主谓一致、冠词、比较级、many/much、there be、时间介词，以及 since/for、some/any、will/be going to、-ed/-ing 形容词、动名词/不定式、make/do、because/because of、too/enough、定语从句、used to/be used to、must/have to、地点介词。',
        '你可以说“解释现在完成时”或“since 和 for 有什么区别”，我会按你的水平讲，并给例句和一个练习。',
      ].join('\n'),
      cited: ['本地语法规则库（主题索引）'],
    };
  }
  const levelIndex = CEFR_LEVELS.indexOf(level);
  const lines: string[] = [`【${rule.titleZh} / ${rule.title}】`];
  lines.push(levelIndex <= 1 ? rule.simple : rule.standard);
  if (levelIndex >= 4 && rule.advanced) lines.push(`进阶补充：${rule.advanced}`);
  lines.push('', '例句：');
  rule.examples.slice(0, levelIndex <= 1 ? 1 : 2).forEach(example => lines.push(`• ${example}`));
  if (levelIndex >= 2) lines.push('', `常见错误：${rule.mistake}`);
  return {
    body: lines.join('\n'),
    cited: [`本地语法规则库：${rule.titleZh}`],
  };
}

function translationBody(subject: string): { body: string; cited: string[] } {
  const phrase = findPhrase(subject);
  if (phrase) {
    const lines = [
      `“${subject}”在本地短语表里对应：**${hasCJK(subject) ? phrase.en : phrase.zh}**。`,
    ];
    if (phrase.note) lines.push(`用法提示：${phrase.note}`);
    lines.push('这是本地固定词条的译法；我没有联网，不会为未收录的句子编造译文。');
    return { body: lines.join('\n'), cited: ['本地中英短语表'] };
  }
  const toChinese = !hasCJK(subject);
  const tokens = subject.split(/\s+/).filter(Boolean).slice(0, 24);
  const glosses = tokens.map(token => {
    const clean = token.toLowerCase().replace(/[^a-z\u4e00-\u9fff]/g, '');
    const hit = PHRASEBOOK.find(item => normalize(item.en) === clean || normalize(item.zh) === clean);
    if (!hit) return `${token} → 本地短语表未收录`;
    return `${token} → ${toChinese ? hit.zh : hit.en}`;
  });
  const body = [
    `“${subject}”没有完整收录在本地短语表里。我能给出的只有逐词提示：`,
    ...glosses.map(gloss => `• ${gloss}`),
    '',
    '逐词对照不等于地道译文；未收录的部分我不猜测，也不联网查询。若这是课本句子，请把整句发给老师确认。',
  ].join('\n');
  return { body, cited: ['本地中英短语表（逐词匹配）'] };
}

function vocabularyBody(
  entry: LexiconEntry | undefined,
  input: string,
  localVocabulary: string[]
): { body: string; cited: string[] } {
  if (!entry) {
    return {
      body: [
        '本地小词表收录三类内容：① 易混词：affect/effect、advice、complement/compliment、adapt/adopt；② 高频搭配：look forward to、make a decision、be used to、get used to、take part in、be responsible for、in charge of、deal with、give up、on purpose、by accident；③ 写作表达：in terms of、play a role in、have an impact on、a wide range of、furthermore、nevertheless。',
        '背搭配建议：先看例句，再把整个搭配放进自己的句子里；比单独抄单词表有效。你也可以把本机查词记录里的词发给我，我按同样方式讲。',
      ].join('\n'),
      cited: ['本地小词表（主题索引）', '本地词汇学习方法'],
    };
  }
  const lines = [
    `【${entry.key}】${entry.meaningZh}（${entry.partOfSpeech}）`,
    `用法：${entry.usage}`,
    '常见搭配：' + entry.collocations.join('；'),
    '例句：',
    ...entry.examples.map(example => `• ${example}`),
  ];
  const cited = [`本地小词表：${entry.key}`];
  const notebookHit = localVocabulary.find(word =>
    word && normalize(word) === normalize(entry.key)
  );
  if (notebookHit) {
    lines.push('', `依据：你本机的查词/生词记录里也有 “${notebookHit}”（由当前页面提供）。`);
    cited.push(`本机生词记录：${notebookHit}`);
  } else if (localVocabulary.some(word => word && input.toLowerCase().includes(word.toLowerCase()))) {
    const other = localVocabulary.find(word => word && input.toLowerCase().includes(word.toLowerCase()))!;
    lines.push('', `依据：你本机的查词记录里有 “${other}”（由当前页面提供）。`);
    cited.push(`本机生词记录：${other}`);
  }
  return { body: lines.join('\n'), cited };
}

function pronunciationBody(input: string): { body: string; cited: string[] } {
  const lower = input.toLowerCase();
  const hits = Object.keys(IPA_TABLE).filter(word =>
    new RegExp(`(^|[^a-z])${escapeRegExp(word)}([^a-z]|$)`, 'i').test(lower)
  );
  const lines = [
    '发音练习建议：先听标准音频，再逐音节跟读，最后整句跟读并录音对比。',
  ];
  if (hits.length > 0) {
    lines.push('', '本地 IPA 小词表命中：');
    hits.slice(0, 4).forEach(word => lines.push(`• ${word} ${IPA_TABLE[word]}`));
    lines.push('未收录的单词我不会猜音标，请用词典或课本的音频确认。');
  } else {
    lines.push('这句话里没有本地 IPA 小词表收录的词；我不猜测音标，请用词典或课本音频确认。');
  }
  lines.push('注意：这里不分析你的真实声波，只依据文本给出练习步骤。');
  return { body: lines.join('\n'), cited: ['本地 IPA 小词表'] };
}

function writingBody(input: string, localWritingSample?: string): { body: string; cited: string[] } {
  const candidate = (localWritingSample && localWritingSample.trim().length > input.trim().length)
    ? localWritingSample
    : input;
  const wordCount = (candidate.match(/[A-Za-z]+/g) ?? []).length;
  if (wordCount < 4) {
    return {
      body: [
        '写作练习建议：先写 3 句——一句观点、一句理由、一句例子；再用本地规则检查一遍。',
        '把英文段落发给我，我可以按本地语法规则指出具体问题；我不会编造“AI 老师”的评分。',
      ].join('\n'),
      cited: ['本地写作规则'],
    };
  }
  const analysis = analyzeText(candidate);
  const corrections = analysis.corrections.slice(0, 3);
  const lines = [`本地规则检查：${analysis.summary}`];
  if (corrections.length > 0) {
    lines.push('', '可改进的地方：');
    corrections.forEach((correction, index) => {
      lines.push(`${index + 1}. “${correction.original}” → “${correction.corrected}”：${correction.explanation}`);
    });
  } else {
    lines.push('', '本地规则未发现明显错误；下一步可以检查句子长短与连接词是否自然。');
  }
  lines.push('', '这是基于固定规则的文本检查，不是声学评测，也不是外部模型批改。');
  return { body: lines.join('\n'), cited: ['本地写作规则（correctionEngine）'] };
}

function studyPlanBody(level: CEFRLevel): { body: string; cited: string[] } {
  const levelIndex = CEFR_LEVELS.indexOf(level);
  const steps = levelIndex <= 1
    ? [
        '1. 每天 10 分钟：跟读一小段课文，先模仿语调，再模仿节奏。',
        '2. 每天 5 个词：查词后各造一句，写在自己的本子上。',
        '3. 每周一次：用 5 句话复述你读过的内容。',
      ]
    : levelIndex <= 3
      ? [
          '1. 每天 15 分钟精读：标出不会的语法点，用本地语法规则库逐条查。',
          '2. 每天 10 分钟输出：用当天学到的 3 个搭配写一段短日记。',
          '3. 每周两次录音：把日记读出来，对照文本找出漏读和错读。',
        ]
      : [
          '1. 输入：读一篇略高于你水平的文章，记录地道搭配与语体差异。',
          '2. 输出：仿写其中一段，刻意使用连接词与从句。',
          '3. 复盘：用本地写作规则检查后，自己改写一版并比较差异。',
        ];
  return {
    body: [`按 ${level} 水平，给你一个可以马上开始的本地计划：`, '', ...steps].join('\n'),
    cited: ['本地学习方法库', `CEFR 水平推断：${level}`],
  };
}

function outOfScopeBody(reason?: string): { body: string; cited: string[] } {
  const lines = [
    '这个问题超出了我的本地能力范围。',
    reason ? `原因：${reason}` : '',
    '我只能依据设备上的英语学习资料（语法规则、小词表、短语表、写作规则）回答；不能联网查实时信息，也不提供医疗、法律、财务、编程等其他领域的建议。',
    '如果你是要练习相关英语表达，把英文句子或想说的中文发给我，我可以帮你解释用法、翻译短语或批改文字。',
  ].filter(Boolean);
  return { body: lines.join('\n'), cited: [] };
}

/**
 * Exam-writing feedback patterns. Deliberately a checklist rather than a
 * fabricated score: the engine has no model and never pretends to grade like
 * an examiner.
 */
function examWritingBody(input: string, level: CEFRLevel): { body: string; cited: string[] } {
  const levelIndex = CEFR_LEVELS.indexOf(level);
  const wordCount = (input.match(/[A-Za-z]+/g) ?? []).length;
  const lines = [
    '【考试写作 · 本地检查清单】',
    '说明：我不会给出虚构分数，也不代表考官评分；下面是按常见评分维度整理的本地自查项。',
    '',
    '一、结构',
    '1. 开头是否直接回应题目，并写出你的观点（thesis statement）？',
    '2. 主体每段是否只有一个中心，并有例子或理由支撑？',
    '3. 结尾是否总结观点，而不是提出全新的论点？',
    '',
    '二、衔接',
    '• 段与段之间是否用了 however / therefore / in addition 等连接词？',
    '• 连接词是否堆得太多？多数段落一段一个就够。',
    '',
    '三、语体与用词',
    '• 正式写作尽量避免缩写（do not 代替 don\'t）和太口语的词（children 代替 kids）。',
    '• 不要反复写 I think；可换成 In my view 或 It is widely believed that。',
  ];
  if (levelIndex <= 1) {
    lines.push('', '入门做法：先写三句——一句观点、一句理由、一句例子；然后逐句检查时态和主谓一致。');
  } else {
    lines.push('', '常见中式表达提醒（本地规则提示，不是绝对禁令）：',
      '• “With the development of society” 常被过度使用；可直接说 “Nowadays, ...”。',
      '• “I very like it” 不地道；说 “I like it very much” 或 “I really like it”。');
  }
  if (levelIndex >= 4) {
    lines.push('', '进阶：用 may / tend to / in general 等保留语气，避免过度绝对化；检查名词化表达是否让句子过重。');
  }
  lines.push('', '改前 → 改后示例：',
    '• I very like English. → I like English very much.',
    '• In my opinion I think it is good. → In my opinion, it is good.',
    '',
    `本次输入约 ${wordCount} 个英文词；这只是计数，不是评分。`);
  return { body: lines.join('\n'), cited: ['本地考试写作检查清单', `CEFR 水平推断：${level}`] };
}

function registerBody(level: CEFRLevel): { body: string; cited: string[] } {
  const levelIndex = CEFR_LEVELS.indexOf(level);
  const lines = [
    '【语体：正式与非正式】',
    '语体（register）指语言随场合变化的正式程度。作文、申请信和报告通常用较正式的语体；聊天、日记可以用非正式语体。',
    '',
    '本地对照表：',
    '• 缩写：非正式 I\'m / don\'t / can\'t；正式 I am / do not / cannot。',
    '• 词汇：非正式 kids / a lot of / get；正式 children / many / obtain。',
    '• 句式：非正式多用短句和省略；正式写作常用完整句和连接词。',
    '',
    '注意：正式不等于堆砌长难词；清晰永远优先。',
  ];
  if (levelIndex >= 3) {
    lines.push('', '进阶：学术写作常用被动语态和名词化（The results were analysed / the analysis of ...），但过度使用会降低可读性，适当用主动语态平衡。');
  }
  return { body: lines.join('\n'), cited: ['本地语体规则表', `CEFR 水平推断：${level}`] };
}

function generalBody(level: CEFRLevel, page?: string, followUpTopic?: string): { body: string; cited: string[] } {
  const lines = [
    '你好，我是老刘爱英语的本地学习引擎。我可以在这台设备上帮你：',
    '• 讲语法规则、给例句和练习（含易混点，如 since/for、-ed/-ing）',
    '• 查本地短语表，做逐词翻译提示',
    '• 讲单词用法、搭配和写作表达',
    '• 按本地写作规则检查你写的英文，并给考试写作自查清单',
    '• 解释正式与非正式语体的差别',
  ];
  if (page) lines.push('', `当前位置：${page}。`);
  if (followUpTopic) lines.push(`接着你上一个问题“${followUpTopic}”继续：`);
  lines.push('', `我会按 ${level} 水平调整解释的深浅。请注意：我不联网，也没有外部模型。`);
  return { body: lines.join('\n'), cited: ['本地能力说明', `CEFR 水平推断：${level}`] };
}

/**
 * answerLocalTutor — the single entry point. Pure: the same input and context
 * always produce the same answer (no random replies, no timestamps in text).
 */
export function answerLocalTutor(input: string, context: LocalTutorContext = {}): TutorAnswer {
  const text = input.trim();
  const classification = classify(text, context);
  const level = resolveCEFRLevel(classification.subject, context);
  const localVocabulary = (context.localVocabulary ?? []).filter(Boolean).slice(0, 50);

  let composed: { body: string; cited: string[] };
  switch (classification.intent) {
    case 'grammar':
      composed = grammarBody(classification.grammarRule, level);
      break;
    case 'translation':
      composed = translationBody(extractTranslationSubject(classification.subject));
      break;
    case 'vocabulary':
      composed = vocabularyBody(classification.lexiconEntry, classification.subject, localVocabulary);
      break;
    case 'pronunciation':
      composed = pronunciationBody(classification.subject);
      break;
    case 'writing':
      composed = writingBody(classification.subject, context.localWritingSample);
      break;
    case 'exam-writing':
      composed = examWritingBody(classification.subject, level);
      break;
    case 'register':
      composed = registerBody(level);
      break;
    case 'study-plan':
      composed = studyPlanBody(level);
      break;
    case 'out-of-scope':
      composed = outOfScopeBody(classification.safetyReason);
      break;
    default:
      composed = generalBody(level, context.currentPage, classification.followUpTopic);
  }

  const followUp = buildFollowUp(
    classification.intent,
    level,
    classification.grammarRule,
    classification.lexiconEntry
  );
  const citedCorpus = composed.cited;
  const bodyParts = [composed.body];
  if (citedCorpus.length > 0) bodyParts.push(`依据：${citedCorpus.join('；')}`);
  bodyParts.push(followUp, LOCAL_ENGINE_NOTICE);

  return {
    text: bodyParts.join('\n\n'),
    intent: classification.intent,
    level,
    followUp,
    citedCorpus,
    stance: 'local-only',
  };
}
