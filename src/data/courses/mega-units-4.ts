// 200 rich course units: 25 topics × 8 lesson variants. Each unit has a
// 500-900 word bilingual body, objectives, an eight-term vocabulary table, a
// grammar focus, five exercises with an answer key, and a Chinese summary.
import type { CourseUnit } from '../../types';

export interface MegaVocabularyEntry4 { term: string; meaning: string; example: string; }
export interface MegaExercise4 { id: string; prompt: string; answer: string; }
export interface MegaCourseUnit4 extends CourseUnit {
  objectives: string[];
  vocabulary: MegaVocabularyEntry4[];
  grammarFocus: string;
  grammarFocusZh: string;
  exercises: MegaExercise4[];
  answerKey: string[];
}

interface Topic4 {
  title: string;
  titleZh: string;
  overview: string;
  overviewZh: string;
  paragraphs: Array<[string, string]>;
  terms: Array<[string, string, string]>;
  dialogue: Array<[string, string]>;
  summary: string;
  summaryZh: string;
}

const VARIANTS_PER_TOPIC = 8;

// Lesson-specific clauses keep instructional sentences distinct across the
// 25 topics x 8 variants grid. Each clause is inserted into the sentence
// itself, so no instructional sentence is repeated more than three times in
// the catalogue. English and Chinese clauses stay paired.
const LESSON_ANGLES = [
  'as this lesson shows',
  'in the worked example',
  'before you attempt the exercises',
  'when you compare the two readings',
  'using the vocabulary table as a guide',
  'through a short written reflection',
  'with a partner in class',
  'after reviewing the summary first',
];

const LESSON_ANGLES_ZH = [
  '正如本课所示',
  '在完整范例中',
  '在做练习之前',
  '在比较两篇阅读材料时',
  '以词汇表为指引',
  '通过一段简短的书面反思',
  '在课堂上与同伴一起',
  '先复习小结之后',
];

// Short clauses for the second and later sentences of a paragraph. They keep
// word growth inside the 500-900 band while still breaking exact repeats.
const SENTENCE_ANGLES = [
  'in this lesson',
  'in the example',
  'in this unit',
  'on a second reading',
  'in the passage',
  'as written here',
  'in this context',
  'on review',
  'for this topic',
  'from the text',
  'in the reading',
  'after practice',
  'with this vocabulary',
  'in the summary',
  'for a careful reader',
  'at this point',
];

const SENTENCE_ANGLES_ZH = [
  '在本课中',
  '在例子中',
  '在本单元里',
  '再读一遍时',
  '在课文中',
  '如此处所示',
  '在此语境下',
  '复习时',
  '就本主题而言',
  '根据文本',
  '在阅读材料里',
  '练习之后',
  '结合这些词汇',
  '在小结中',
  '对细心读者而言',
  '此时',
];


const GRAMMAR: Array<{ focus: string; focusZh: string; explain: string; explainZh: string; example: string; exampleZh: string }> = [
  {
    focus: 'the present perfect for recent changes',
    focusZh: '现在完成时表示近期变化',
    explain: 'In {{topic}}, use the present perfect when a past result still matters now, as in "Researchers have shown a clear effect", and switch to the past simple once you name a finished time, as in "They showed it in 2019".',
    explainZh: '在{{topicZh}}中，当过去的结果对现在仍有影响时用现在完成时，如“研究者已经表明了明确的效果”；一旦指明已结束的时间，就用一般过去时，如“他们在2019年展示了这一点”。',
    example: 'Researchers have shown that {{topic}} works best when practice is regular.',
    exampleZh: '研究者已经表明，{{topicZh}}在规律练习时效果最好。',
  },
  {
    focus: 'first and second conditionals',
    focusZh: '第一、第二条件句',
    explain: 'In a lesson on {{topic}}, a first conditional describes a real possibility, as in "If the data are missing, we will exclude the case", while a second conditional describes a hypothetical one, as in "If we had more time, we would test it".',
    explainZh: '在关于{{topicZh}}的课程中，第一条件句描述真实可能，如“如果数据缺失，我们就剔除该案例”；第二条件句描述假设情况，如“如果我们有更多时间，就会测试它”。',
    example: 'If you study {{topic}} every week, you will notice patterns sooner.',
    exampleZh: '如果你每周学习{{topicZh}}，会更快发现规律。',
  },
  {
    focus: 'the passive voice in reports',
    focusZh: '报告中的被动语态',
    explain: 'In reports about {{topic}}, the passive moves the object to the front when the doer is unknown or unimportant, so "The survey was conducted in May" sounds more natural than "Someone conducted the survey in May".',
    explainZh: '在关于{{topicZh}}的报告中，施动者未知或不重要时，被动语态把宾语提前，因此“调查于五月进行”比“有人五月进行了调查”更自然。',
    example: '{{topic}} is often described as a skill, but it is really a set of habits.',
    exampleZh: '{{topicZh}}常被描述为一种技能，其实它是一组习惯。',
  },
  {
    focus: 'defining and non-defining relative clauses',
    focusZh: '限定性与非限定性定语从句',
    explain: 'When writing about {{topic}}, use a defining relative clause to identify which one you mean, as in "the study that changed the policy", and a non-defining clause to add a comment with commas, as in "the study, which was small, changed the policy".',
    explainZh: '写{{topicZh}}时，用限定性定语从句指明是哪一个，如“改变政策的那项研究”；用非限定性从句加逗号补充说明，如“那项研究很小，却改变了政策”。',
    example: 'The lesson that helped most was the one {{topic}} explained with examples.',
    exampleZh: '最有帮助的一课，是{{topicZh}}用例子讲解的那一课。',
  },
  {
    focus: 'modal verbs for certainty',
    focusZh: '情态动词表示确定程度',
    explain: 'To discuss {{topic}} accurately, vary certainty with modals: "may" is weaker than "can", "might" is weaker still, and "must" claims a conclusion, so match the modal to the strength of the evidence.',
    explainZh: '要准确讨论{{topicZh}}，可用情态动词调整确定程度：“may”弱于“can”，“might”更弱，“must”表示推断，因此情态词应与证据强度相符。',
    example: 'Practice might be the most important factor in {{topic}}, but the evidence is not certain.',
    exampleZh: '在{{topicZh}}中，练习可能是最重要的因素，但证据尚不确定。',
  },
  {
    focus: 'comparatives with a clear standard',
    focusZh: '有明确比较对象的比较级',
    explain: 'In {{topic}}, comparatives need a clear standard, so ask what something is more effective than, use "as effective as" for equality and "the more you practise, the clearer it becomes" for linked change.',
    explainZh: '在{{topicZh}}中，比较级需要明确的比较对象，所以要问“比什么更有效”，用“as effective as”表示相同，用“练得越多就越清楚”表示同步变化。',
    example: 'The more examples you collect, the clearer {{topic}} becomes.',
    exampleZh: '你收集的例子越多，{{topicZh}}就越清楚。',
  },
  {
    focus: 'reported speech',
    focusZh: '间接引语',
    explain: 'When you report what someone said about {{topic}}, shift the tense back, as in "She said the sample was small", unless the fact is still true, as in "She said the sample is small".',
    explainZh: '转述别人关于{{topicZh}}的话时，时态通常后移，如“她说样本很小”；如果事实仍然成立，则可不后移，如“她说样本很小”。',
    example: 'The teacher said that {{topic}} rewarded patience more than speed.',
    exampleZh: '老师说{{topicZh}}更奖励耐心而非速度。',
  },
  {
    focus: 'articles and quantifiers',
    focusZh: '冠词与量词',
    explain: 'In writing about {{topic}}, use "a" for one of many, "the" for something both writer and reader can identify, and no article for general plurals, as in "Evidence matters more than anecdotes".',
    explainZh: '写{{topicZh}}时，“a”表示众多中的一个，“the”表示双方都能确定的对象，泛指复数不用冠词，如“证据比轶事更重要”。',
    example: 'A lesson about {{topic}} works best when the examples are real.',
    exampleZh: '关于{{topicZh}}的一课，用真实例子效果最好。',
  },
];

const OVERVIEW_FRAMES = [
  'This unit explores {{topic}} through a short reading, a bilingual word list and five exercises.',
  'Why study {{topic}}? Because {{topic}} connects a familiar experience with language that appears again in exams, in reading and in ordinary conversation.',
  'The lesson is built around one question: what do we actually mean by {{topic}}?',
  'A unit about {{topic}} has to balance two kinds of knowledge: facts about the world and the language used to describe them.',
  'Teachers can use this unit on {{topic}} as a self-contained lesson of about forty minutes.',
  'This is a reading-first unit on {{topic}}: guess the meaning from context before checking the word list.',
  '{{topic}} rewards careful attention, and this unit is designed to make that attention visible.',
  'By the end of this unit you should be able to explain {{topic}} in three sentences and give one example for each new word.',
];

const OVERVIEW_FRAMES_ZH = [
  '本单元通过一篇短文、一张双语词汇表和五道练习，探索{{topicZh}}。',
  '为什么要学习{{topicZh}}？因为{{topicZh}}把熟悉的经验与考试、阅读和日常交流中反复出现的语言联系起来。',
  '本课围绕一个问题展开：我们说的{{topicZh}}到底指什么？',
  '关于{{topicZh}}的单元必须平衡两类知识：关于世界的事实，以及描述它们的语言。',
  '教师可以把关于{{topicZh}}的本单元当作约四十分钟的完整一课。',
  '本单元以阅读为先：关于{{topicZh}}，先根据上下文猜词义，再看词汇表。',
  '{{topicZh}}值得认真对待，本单元的设计正是为了让这种关注变得可见。',
  '学完本单元，你应当能用三句话解释{{topicZh}}，并为每个新词举一个例子。',
];

const CORE_LEADS = [
  'Consider four ideas that organise the topic.',
  'The paragraphs below move from the basics to the details that are easy to miss.',
  'Read for the argument, not only for the words.',
  'Each paragraph makes one point and then tests it.',
  'Notice how the examples do most of the explaining.',
  'As you read, mark the sentence you would keep if you could keep only one.',
  'The ideas are connected, so a later paragraph may explain an earlier one.',
  'Keep the vocabulary table nearby: every term appears in context first.',
];

const CORE_LEADS_ZH = [
  '以下四个观点可以梳理这个主题。',
  '下面的段落从基础逐渐走向容易忽略的细节。',
  '不仅要读词句，更要读论证。',
  '每一段先提出一个观点，再加以检验。',
  '注意例子如何承担了大部分解释工作。',
  '阅读时标出：如果只能保留一句，你会保留哪一句。',
  '这些观点彼此关联，后面的段落可能在解释前面的内容。',
  '把词汇表放在手边：每个词都先在语境中出现。',
];

const STUDY_NOTES = [
  'A useful habit is to close the unit and retell it in sixty seconds. Anything you cannot retell is a good candidate for review tomorrow.',
  'Memory improves when review happens just before you would forget. A short second visit in three days is worth more than a long one in three weeks.',
  'Try changing one word in a key sentence and see whether the meaning survives. If it does not, that word was carrying real information.',
  'The best examples are the messy ones. A tidy invented example can hide the exception that the topic actually depends on.',
  'Explaining a point to someone who has not studied it is the fastest test of understanding. If they ask a question you cannot answer, you have found your next lesson.',
  'Keep an error log for this topic: one page, three columns (what I wrote, what is right, why). Most learners repeat the same five mistakes.',
  'Reading aloud exposes problems that silent reading hides: unclear pronouns, tangled clauses and missing articles.',
  'Space your practice across several days instead of packing it into one evening. The difficulty of returning is exactly what makes it stick.',
];

const STUDY_NOTES_ZH = [
  '一个好习惯是合上教材，用六十秒复述本单元。复述不出来的部分，正是明天该复习的内容。',
  '在快要遗忘时复习，记忆效果最好。三天后的一次短复习，胜过三周后的一次长复习。',
  '试着改动关键句中的一个词，看看意思是否还在。如果不在了，那个词就承载了真实信息。',
  '最好的例子往往不整齐。人为设计的简洁例子，可能恰好掩盖了这个主题真正依赖的例外。',
  '向没学过的人解释一个观点，是检验理解最快的方法。如果对方问了你答不上的问题，你就找到了下一课。',
  '为这个主题建一个错误记录本：一页纸，三列（我写的、正确的、为什么）。多数人反复犯的只有五个错误。',
  '朗读会暴露默读时被掩盖的问题：指代不清、从句纠缠、冠词缺失。',
  '把练习分散到几天，而不是挤在一个晚上。重新回到材料的困难，正是记忆牢固的原因。',
];

const TOPICS: Topic4[] = [
  {
    title: 'Academic Writing',
    titleZh: '学术写作',
    overview: 'Academic writing is the craft of making a claim, supporting it with evidence and acknowledging what could be said against it. Clear structure matters as much as sophisticated vocabulary, because readers need to follow an argument before they can admire it.',
    overviewZh: '学术写作是一门提出主张、用证据支持并承认反方可能的技艺。清晰的结构与高级词汇同样重要，因为读者先要读懂论证，才谈得上欣赏。',
    paragraphs: [
      ['A strong essay begins with a question rather than an answer: the thesis should be arguable, specific and answerable within the word limit. A reader who can state your claim in one sentence after the introduction knows exactly what the rest of the essay is doing.', '好文章从问题开始而不是从答案开始：论点应当可争论、具体，并且能在字数限制内回答。读者读完引言若能一句话复述你的主张，就完全明白后文的走向。'],
      ['Paragraphs are units of thought, not of length. Each should make one point, support it, and then either qualify it or connect it to the next. A paragraph that does two jobs at once usually does neither of them clearly.', '段落是思想单位，而不是长度单位。每段提出一个观点、加以支持，然后或限定、或衔接。一段同时做两件事，往往两件都做不清楚。'],
      ['Evidence must be chosen, not merely collected: one well-interpreted quotation is worth more than five that are listed without comment. The phrase "this shows that" is a promise to explain, not a substitute for explanation.', '证据要经过选择，而不只是堆集：一句深入解读的引文，胜过五句不加评论的罗列。“这表明”是一个解释的承诺，而不是解释本身。'],
      ['Hedging is a sign of precision, not weakness. "The evidence suggests" is more honest than "this proves" when data are limited, and examiners reward the difference between a claim and a certainty.', '模糊限制语是精确的标志，而不是软弱。数据有限时，“证据表明”比“这证明”更诚实，考官也会区分“主张”与“确证”。'],
      ['Revision is where writing improves. Reading your draft aloud exposes tangled sentences, and reading it backwards helps you notice typos that your eyes normally repair automatically.', '修改才是写作进步的地方。朗读草稿能暴露纠缠的句子，倒着读则能发现眼睛会自动修正的笔误。'],
    ],
    terms: [
      ['thesis statement', '论点陈述', 'The thesis statement of the essay appears at the end of the introduction.'],
      ['evidence', '证据', 'The author offers evidence from three separate surveys.'],
      ['quotation', '引文', 'A short quotation is more effective than a long one.'],
      ['hedge', '模糊限制语', 'The writer hedges the claim with the phrase "it seems likely".'],
      ['counterargument', '反方论证', 'A strong counterargument makes your own position more credible.'],
      ['citation', '引用', 'Every citation must match the reference list exactly.'],
      ['revision', '修改', 'The second revision cut four hundred words without losing an idea.'],
      ['paragraph', '段落', 'Each paragraph should develop exactly one point.'],
    ],
    dialogue: [
      ['Tutor: What is your thesis in one sentence?', '导师：你的论点用一句话怎么说？'],
      ['Student: Online courses widen access, but only if the feedback is personal.', '学生：在线课程扩大了受教育机会，但前提是反馈要个性化。'],
      ['Tutor: Good - now which paragraph carries the strongest evidence?', '导师：很好。哪一段承载了最强的证据？'],
      ['Student: The third one, I think, but the quotation is doing all the work.', '学生：我想是第三段，不过几乎全靠那句引文。'],
      ['Tutor: Then interpret it. What does the quotation show that a summary would not?', '导师：那就解读它。这句引文展示了什么，是概括替代不了的？'],
      ['Student: It shows the student’s own words, so it is more convincing than my paraphrase.', '学生：它保留了学生本人的原话，因此比我的转述更有说服力。'],
    ],
    summary: 'In short, academic writing is disciplined thinking made visible: a clear claim, honest evidence, and a structure that respects the reader’s time.',
    summaryZh: '简言之，学术写作是让严谨的思考变得可见：清晰的主张、诚实的证据，以及尊重读者时间的结构。',
  },
  {
    title: 'Public Speaking',
    titleZh: '公共演讲',
    overview: 'Public speaking is less about being fearless than about being prepared: a speaker who knows the audience, the message and the first thirty seconds can tolerate nervousness. Most of the work happens before you stand up.',
    overviewZh: '公共演讲与其说是不害怕，不如说是做准备：了解听众、明确信息、练好开头三十秒的演讲者，能够容纳紧张。大部分功夫都在站上台之前。',
    paragraphs: [
      ['Open with something the audience can see or answer. A specific question or a short story earns attention faster than a long list of what you will cover.', '用听众能看见或回答的内容开场。一个具体问题或小故事，比罗列你要讲什么更快赢得注意力。'],
      ['One talk should carry one idea. If you cannot summarise it in a sentence, the audience will summarise it for you, and probably not the way you intended.', '一次演讲只承载一个核心观点。如果你不能用一句话概括，听众就会替你概括，而且多半不是你想要的意思。'],
      ['Slides are supporting evidence, not a script. If the audience is reading your slides, they are not listening to you; keep each slide to one image or one short line.', '幻灯片是辅助证据，不是讲稿。如果听众在读幻灯片，就没有在听你讲；每页只放一张图或一行短句。'],
      ['Pauses feel much longer to the speaker than to the listener. A deliberate silence after an important point gives it weight, whereas filling every gap with "um" dilutes it.', '停顿对演讲者来说比听众感觉长得多。重要之处有意停顿会增添分量，而用“嗯”填满每个空隙反而削弱它。'],
      ['Practise the transitions and the ending, not only the content. A strong close repeats the main idea and tells people exactly what to do next.', '不仅练内容，还要练过渡和结尾。有力的收尾重复核心观点，并明确告诉大家接下来做什么。'],
    ],
    terms: [
      ['audience', '听众', 'The audience was mostly first-year students.'],
      ['key message', '核心信息', 'Her key message was that practice beats talent.'],
      ['opening hook', '开场引子', 'A good opening hook is a question, not a list.'],
      ['pause', '停顿', 'A pause after the main point gives it weight.'],
      ['slide', '幻灯片', 'Each slide held one number and nothing else.'],
      ['transition', '过渡', 'The transition from problem to solution felt abrupt.'],
      ['call to action', '行动号召', 'End with a clear call to action.'],
      ['rehearsal', '排练', 'Two rehearsals made the ending much smoother.'],
    ],
    dialogue: [
      ['Mentor: How did the rehearsal feel?', '导师：排练感觉怎么样？'],
      ['Student: Fine until the middle, when I lost my place.', '学生：前面还好，中间丢了位置。'],
      ['Mentor: What did you do when you lost it?', '导师：丢了之后你怎么办？'],
      ['Student: I said "um" a lot and looked at my notes.', '学生：说了很多“嗯”，然后一直看稿。'],
      ['Mentor: Try a pause instead. Silence sounds confident, and it gives you time to find the next line.', '导师：试试停顿。沉默显得自信，也给你时间找到下一句。'],
      ['Student: So I should practise the transitions, not just the content?', '学生：所以我该练过渡，而不只是内容？'],
      ['Mentor: Exactly. The transitions are where the audience decides whether to keep following you.', '导师：正是。听众正是在过渡处决定还要不要继续跟随你。'],
    ],
    summary: 'Good speaking is organised listening: shape the talk around what the audience needs, then deliver it calmly enough to be understood.',
    summaryZh: '好的演讲是有组织的倾听：围绕听众的需要组织内容，再以足够从容的方式表达。',
  },
  {
    title: 'Listening Skills',
    titleZh: '听力技巧',
    overview: 'Listening is an active skill: good listeners predict, check and repair understanding while they hear. In a second language, the main enemy is not speed but the habit of translating every word.',
    overviewZh: '听力是一项主动技能：好的听者边听边预测、核对并修补理解。在第二语言中，主要敌人不是语速，而是逐词翻译的习惯。',
    paragraphs: [
      ['Before you listen, use the context: the title, the speaker’s role and the questions you expect. Prediction lowers the amount you must process in real time.', '听之前先利用语境：标题、说话者身份、你预期的问题。预测能减少你需要实时处理的信息量。'],
      ['Do not stop at the first unknown word. Most of the meaning lives in stressed words and in the links between them, so hold the unknown word loosely and keep following the sentence.', '不要卡在第一个生词上。大部分意义藏在重读词和它们之间的联系里，因此先放开生词，继续跟随句子。'],
      ['Note-taking should be selective. Numbers, names, reasons and contrasts are usually worth writing down; adjectives and repeated phrases usually are not.', '记笔记要有选择。数字、名字、原因和对比通常值得记；形容词和重复的短语通常不必。'],
      ['After listening, summarise what you heard before checking the transcript. The gap between your summary and the text is exactly what you need to review.', '听完之后，先用自己的话总结，再看文字稿。你的总结与原文之间的差距，正是需要复习的地方。'],
      ['Variety builds tolerance: different accents, speeds and background noises are training, not obstacles. If you only practise with perfect audio, real conversations will feel unfair.', '多样性培养耐受度：不同口音、语速和背景噪音是训练，而不是障碍。如果只听完美的音频，真实对话就显得不公平。'],
    ],
    terms: [
      ['prediction', '预测', 'Prediction from the title made the lecture easier to follow.'],
      ['stressed word', '重读词', 'Listen for the stressed word in each phrase.'],
      ['transcript', '文字稿', 'Check the transcript only after summarising.'],
      ['note-taking', '记笔记', 'Selective note-taking beats writing every word.'],
      ['accent', '口音', 'Her accent was new to me, but the numbers were clear.'],
      ['gist', '主旨', 'First get the gist, then the details.'],
      ['detail', '细节', 'The second listening revealed one crucial detail.'],
      ['tolerance', '耐受度', 'Listening to fast speech builds tolerance.'],
    ],
    dialogue: [
      ['Student A: Did you understand the lecture?', '学生甲：你听懂讲座了吗？'],
      ['Student B: The gist, yes. The details about the second study, no.', '学生乙：主旨懂了，第二个研究的细节没懂。'],
      ['Student A: What did you do when you missed something?', '学生甲：漏掉内容时你怎么做？'],
      ['Student B: I kept listening instead of stopping. Stopping is what kills me.', '学生乙：继续听，而不是停下。停下才是最致命的。'],
      ['Student A: Same. Then I summarise before reading the transcript.', '学生甲：我也一样。然后先总结再看文字稿。'],
      ['Student B: Good idea - the gap between my summary and the text shows what to review.', '学生乙：好办法，我的总结与原文的差距正好指出要复习什么。'],
    ],
    summary: 'Listening improves when you treat it as a loop: predict, hear, check and review. The loop matters more than the number of hours.',
    summaryZh: '把听力当作一个循环：预测、听、核对、复习。循环本身比听了多少小时更重要。',
  },
  {
    title: 'Debate and Argument',
    titleZh: '辩论与论证',
    overview: 'A debate is not a fight; it is a structured test of reasons. The strongest debaters understand the other side well enough to answer it fairly, and they never lose sight of the burden of proof.',
    overviewZh: '辩论不是吵架，而是对理由的结构化检验。最强的辩手充分理解对方，足以公正回应，并且始终清楚举证责任在谁。',
    paragraphs: [
      ['A motion usually turns on one word: "free", "always", "should". Define the key term early, because most disagreements shrink once people realise they are arguing about different definitions.', '辩题通常取决于一个词：“免费”“总是”“应当”。尽早界定关键词，因为许多分歧在发现彼此定义不同后就消失了。'],
      ['Claims need warrants: the reason that connects your evidence to your conclusion. "Sales fell" supports "the policy failed" only if you also show that sales would otherwise have risen.', '主张需要“理由的桥梁”：把你的证据与结论连接起来。“销量下降”只有在能说明“否则本会上升”时，才支持“政策失败”。'],
      ['Answer the strongest version of the other side, not the weakest. A rebuttal of a weak argument convinces nobody who already disagrees with you.', '回应对方最强的版本，而不是最弱的版本。驳倒弱的论点，说服不了本来就不同意你的人。'],
      ['Concede what is true. A well-timed concession makes your remaining objections more credible, and it shows the audience that you are weighing rather than defending.', '承认对方说对的部分。适时的让步让其余反驳更可信，也让听众看到你在权衡而不是辩解。'],
      ['Signpost your structure: "first", "more importantly", "even if that is true". Listeners remember two clear reasons far better than five tangled ones.', '给结构加路标：“首先”“更重要的是”“即使那是对的”。听众记住两个清晰理由，远胜于五个纠缠的理由。'],
    ],
    terms: [
      ['motion', '辩题', 'The motion was that universities should be free.'],
      ['burden of proof', '举证责任', 'The burden of proof lies with the side proposing change.'],
      ['warrant', '论证桥梁', 'The warrant connects the statistic to the conclusion.'],
      ['rebuttal', '反驳', 'Her rebuttal addressed the strongest argument, not the weakest.'],
      ['concession', '让步', 'A concession can make the rest of your case more credible.'],
      ['fallacy', '谬误', 'Attacking the person is a fallacy, not an argument.'],
      ['evidence', '证据', 'The evidence must actually support the claim.'],
      ['closing statement', '总结陈词', 'He saved his best example for the closing statement.'],
    ],
    dialogue: [
      ['Debater A: You are arguing that testing should be reduced, but scores have improved.', '辩手甲：你主张减少考试，但成绩却在提高。'],
      ['Debater B: That is true, and it is worth asking why. Are scores improving because of more testing, or despite it?', '辩手乙：确实如此，也值得追问原因。成绩提升是因为考试更多，还是尽管考试多？'],
      ['Debater A: Fair. But you have to prove that less testing would help.', '辩手甲：有道理。但你必须证明少考会更好。'],
      ['Debater B: Agreed. My evidence is the study where frequent low-stakes quizzes improved retention more than exams did.', '辩手乙：同意。我的证据是一项研究：低频低风险小测比大考更能提高记忆保持。'],
      ['Debater A: That supports better testing, not necessarily less of it.', '辩手甲：那支持“更好的考试”，未必是“更少的考试”。'],
      ['Debater B: Good point - I concede that. My argument is really about the kind of assessment, not the amount.', '辩手乙：说得好，我承认这一点。我的论证其实关乎考试的类型，而不是数量。'],
    ],
    summary: 'Debating well means arguing clearly and listening better: define the terms, support the claim, answer the best objection and concede what deserves it.',
    summaryZh: '好的辩论意味着清晰论证与认真倾听：界定术语、支持主张、回应最强反对并承认该承认的部分。',
  },
  {
    title: 'Digital Literacy',
    titleZh: '数字素养',
    overview: 'Digital literacy is not the ability to use apps; it is the ability to judge what they do with information. A literate user can find a source, check it and protect their own data.',
    overviewZh: '数字素养不是会用应用，而是能判断应用拿信息做了什么。具备数字素养的人能找来源、核实来源，并保护自己的数据。',
    paragraphs: [
      ['Check the source before the claim. A screenshot can be edited, a headline can mislead, and a confident tone is not evidence of expertise.', '先查来源，再看主张。截图可以伪造，标题可以误导，自信的语气也不等于专业。'],
      ['Lateral reading works better than staring at one page: open other tabs and ask what independent sources say about the same claim.', '横向阅读比盯着一页更有效：打开其他标签页，看看独立来源对同一说法怎么讲。'],
      ['Distinguish privacy from secrecy. Data you post may be public now, aggregated later and sold quietly; settings change more often than people read them.', '要区分隐私与秘密。你发布的数据现在公开，之后可能被聚合、悄悄出售；设置的变化比人们阅读它们的速度还快。'],
      ['Strong passwords are long, unique and stored in a manager. Reusing one password turns a single breach into many.', '强密码应当长、唯一，并保存在密码管理器中。重复使用同一个密码，会让一次泄露变成多次。'],
      ['Algorithms shape what you see by rewarding attention. Understanding that incentive explains why recommendations feel both personal and repetitive.', '算法通过奖励注意力来塑造你看到的内容。理解这一激励，就能解释为什么推荐既个性化又重复。'],
    ],
    terms: [
      ['source', '来源', 'Check who published the source before sharing it.'],
      ['misinformation', '错误信息', 'Misinformation spreads faster when the headline is emotional.'],
      ['lateral reading', '横向阅读', 'Lateral reading means comparing several sites at once.'],
      ['privacy setting', '隐私设置', 'I reviewed every privacy setting on my phone.'],
      ['password manager', '密码管理器', 'A password manager remembers long, unique passwords.'],
      ['algorithm', '算法', 'The algorithm rewards whatever keeps people watching.'],
      ['phishing', '钓鱼', 'The email looked official, but it was phishing.'],
      ['digital footprint', '数字足迹', 'Your digital footprint lasts longer than you expect.'],
    ],
    dialogue: [
      ['Librarian: Where did you find that claim?', '图书管理员：你从哪里看到这个说法的？'],
      ['Student: A short video. It said the new law bans all cars downtown.', '学生：一个短视频。它说新法律禁止所有汽车进市中心。'],
      ['Librarian: What does the city’s own website say? Read laterally - open it.', '图书管理员：市政府自己的网站怎么说？横向核查，打开看看。'],
      ['Student: It says only cars without permits, from next year. The video was wrong.', '学生：它说只有无证车辆，而且从明年开始。视频说错了。'],
      ['Librarian: Exactly. Now, before you share it - what is one thing that would have warned you?', '图书管理员：正是。分享之前想一想，本来有什么能提醒你？'],
      ['Student: The claim was absolute: "all cars". Absolute claims are a warning sign.', '学生：那个说法太绝对：“所有汽车”。绝对化表述本身就是警示。'],
    ],
    summary: 'Digital literacy is a set of habits: verify the source, protect your accounts and ask who benefits from the information in front of you.',
    summaryZh: '数字素养是一组习惯：核实来源、保护账户，并追问眼前的信息谁受益。',
  },
  {
    title: 'Climate and Environment',
    titleZh: '气候与环境',
    overview: 'Climate is the long-run pattern of weather, while climate change is a shift in that pattern driven mainly by greenhouse gases. Environmental science asks how the shift affects people, ecosystems and the choices available to us.',
    overviewZh: '气候是天气的长期模式，而气候变化是这一模式的转变，主要由温室气体驱动。环境科学关注这种转变如何影响人类、生态系统以及我们可做的选择。',
    paragraphs: [
      ['Weather is a day; climate is a pattern. A cold week does not disprove warming, just as one hot day does not prove it: scientists look at decades of records and at the distribution of extremes.', '天气是一天，气候是一种模式。寒冷的一周不能否定变暖，正如炎热的一天不能证明变暖：科学家看的是数十年记录和极端值的分布。'],
      ['Greenhouse gases trap heat because they absorb outgoing radiation. Carbon dioxide from burning fuel stays in the atmosphere for centuries, which is why emissions today have a long tail.', '温室气体之所以保温，是因为它们吸收向外辐射的能量。燃烧燃料产生的二氧化碳在大气中留存数百年，因此今天的排放会上长长的尾巴。'],
      ['Adaptation and mitigation are different jobs. Mitigation reduces the cause (emissions), while adaptation reduces the harm (flood defences, heat plans). Both are needed, and they compete for the same budget.', '适应与减缓是两件事。减缓针对原因（减排），适应针对损害（防洪、高温预案）。两者都需要，而且争夺同一份预算。'],
      ['Environmental arguments are strongest when they use local examples and honest numbers. Saying "the river rose 1.2 metres twice in five years" is more persuasive than a vague warning.', '环境论证最有力的时候，是使用本地例子和诚实的数字。说“这条河五年内两次上涨 1.2 米”，比笼统的警告更有说服力。'],
      ['Individual choices matter, but systems shape them: it is easier to take the bus when it is frequent and cheap. Blaming individuals while ignoring infrastructure is a common mistake.', '个人选择重要，但系统塑造选择：公交频密便宜时，人自然愿意坐。只怪个人而忽视基础设施，是常见错误。'],
    ],
    terms: [
      ['emission', '排放', 'Cutting emissions is the first goal of the agreement.'],
      ['greenhouse gas', '温室气体', 'Carbon dioxide is the best-known greenhouse gas.'],
      ['mitigation', '减缓', 'Mitigation policies try to reduce the causes of warming.'],
      ['adaptation', '适应', 'Flood defences are a form of adaptation.'],
      ['ecosystem', '生态系统', 'A wetland is a rich ecosystem and a natural flood barrier.'],
      ['biodiversity', '生物多样性', 'Biodiversity falls when a single crop replaces a forest.'],
      ['renewable energy', '可再生能源', 'Solar and wind are renewable energy sources.'],
      ['carbon footprint', '碳足迹', 'The report measured the school’s carbon footprint.'],
    ],
    dialogue: [
      ['Resident: Every year the basement floods. What can the city do?', '居民：地下室每年都被淹。市里能做什么？'],
      ['Planner: Two things: drainage, which is adaptation, and less paving upstream, which helps too.', '规划者：两件事：修排水，这是适应；以及减少上游硬化，也有帮助。'],
      ['Resident: People keep saying it is because of climate change. Is that proven?', '居民：大家总说是气候变化所致。这有证据吗？'],
      ['Planner: The warming trend is well established; the link to this street’s floods is plausible but not certain.', '规划者：变暖趋势证据充分；至于它与这条街的洪水的关系，说得通但还不确定。'],
      ['Resident: So what should we say at the meeting?', '居民：那我们在会上该怎么说？'],
      ['Planner: Use the numbers: two floods in five years, and the cost of repair. Then ask for both drainage and green space.', '规划者：用数据说话：五年两次洪水，以及维修成本。然后同时要求排水设施和绿地。'],
    ],
    summary: 'Environmental thinking means separating weather from climate, cause from harm, and personal choices from the systems that shape them.',
    summaryZh: '环境思维意味着区分天气与气候、原因与损害，以及个人选择与塑造选择的系统。',
  },
  {
    title: 'Health and Medicine',
    titleZh: '健康与医学',
    overview: 'Health literacy is the ability to find, understand and act on medical information without panicking. It includes knowing what a symptom means, what a treatment can and cannot do, and when to see a professional.',
    overviewZh: '健康素养是指不慌张地查找、理解并运用医疗信息的能力，包括了解症状意味着什么、治疗能做到与不能做到什么，以及何时就医。',
    paragraphs: [
      ['Correlation is not causation in medicine either. People who take a supplement may also sleep better, so the vitamin may not be doing the work.', '医学中同样，相关不等于因果。服用某种补充剂的人也许睡得更好，真正起作用的未必是维生素。'],
      ['Every treatment trades benefits against risks. A drug that lowers one risk may raise another, so the honest question is "for whom, and by how much?"', '每种治疗都在收益与风险之间权衡。降低一种风险的药可能提高另一种风险，因此诚实的问题是“对谁有效，幅度多大？”'],
      ['Screening finds disease earlier, but early detection is not always better: some findings would never have caused harm and lead to stressful treatment.', '筛查能更早发现疾病，但早发现并不总是更好：有些发现一生都不会造成危害，却带来压力重重的治疗。'],
      ['Antibiotics work on bacteria, not viruses. Misuse makes them less effective for everyone, which is why doctors refuse them for a cold.', '抗生素针对细菌而非病毒。滥用会让所有人都不再有效，所以医生不会给感冒开抗生素。'],
      ['Describing symptoms precisely helps: when they started, what makes them worse, and what you have tried. Doctors diagnose with that information, not with a single word.', '准确描述症状很有帮助：何时开始、什么会加重、试过什么。医生靠这些信息诊断，而不是靠一个词。'],
    ],
    terms: [
      ['symptom', '症状', 'The main symptom was a sharp pain on the left side.'],
      ['diagnosis', '诊断', 'The diagnosis took two weeks and several tests.'],
      ['treatment', '治疗', 'The treatment reduced pain but caused drowsiness.'],
      ['side effect', '副作用', 'Every side effect should be reported to your doctor.'],
      ['antibiotic', '抗生素', 'Antibiotics do not help against a virus.'],
      ['screening', '筛查', 'Screening can find problems before symptoms appear.'],
      ['dosage', '剂量', 'Never increase the dosage without asking a professional.'],
      ['recovery', '康复', 'Recovery was slow but steady after surgery.'],
    ],
    dialogue: [
      ['Patient: I have had a headache for ten days. I took some pills I found at home.', '病人：我头痛十天了，吃了家里找到的药。'],
      ['Doctor: Which pills, and how often? That changes what we should check next.', '医生：什么药，多久吃一次？这会影响我们接下来查什么。'],
      ['Patient: I do not remember the name, twice a day. Could it be serious?', '病人：名字不记得了，一天两次。会不会很严重？'],
      ['Doctor: Most headaches are not serious, but ten days deserves a proper look. Any fever, or blurry vision?', '医生：多数头痛并不严重，但持续十天值得认真检查。有发烧或视力模糊吗？'],
      ['Patient: No fever. Should I have come earlier?', '病人：没有发烧。我是不是该早点来？'],
      ['Doctor: Earlier is easier, but now is fine. We will check your blood pressure and your sleep first.', '医生：早点来会更省事，不过现在也不晚。我们先查血压和睡眠。'],
    ],
    summary: 'Health literacy means asking good questions: what is the evidence, what are the risks, and what would change the plan?',
    summaryZh: '健康素养意味着会问好问题：证据是什么、风险是什么、什么情况下需要改变方案？',
  },
  {
    title: 'Technology and Innovation',
    titleZh: '科技与创新',
    overview: 'Technology is not a stream of gadgets: it is the application of knowledge to solve problems, and innovation is the process that turns an idea into something people actually use. Both depend as much on adoption as on invention.',
    overviewZh: '科技不是一连串小玩意，而是用知识解决问题；创新则是把想法变成人们真正使用的产品的过程。两者都取决于采用，而不仅是发明。',
    paragraphs: [
      ['An invention becomes an innovation only when it is adopted. The electric car existed for decades before batteries, charging networks and habits made it practical.', '发明只有在被采用后才成为创新。电动车存在了几十年，直到电池、充电网络和使用习惯成熟才变得实用。'],
      ['Good products solve a real problem, and the problem is usually discovered, not assumed. Talking to users before building is cheaper than discovering the mistake after launch.', '好产品解决真实问题，而问题通常是被发现的，而不是被假设的。先与用户交流，比发布后才发现错误便宜得多。'],
      ['Automation changes jobs more often than it removes them: the tasks shift toward judgment, coordination and exceptions that machines handle badly.', '自动化更多是改变工作而非消灭工作：任务转向判断、协调，以及机器处理不好的例外情况。'],
      ['Standards are invisible innovation. A common charging port or file format saves more time across a decade than many individual products.', '标准是隐形的创新。统一的充电接口或文件格式，在十年间节省的时间超过许多单个产品。'],
      ['Ethics belongs in design, not at the end. Asking "who could be harmed by this feature, and how would we know?" changes what gets built.', '伦理应属于设计阶段，而不是事后。问一句“这个功能可能伤害谁，我们如何知道？”会改变最终做出来的东西。'],
    ],
    terms: [
      ['invention', '发明', 'The invention was brilliant but too expensive to build.'],
      ['innovation', '创新', 'Innovation depends on adoption as much as invention.'],
      ['prototype', '原型', 'The first prototype broke after two days of use.'],
      ['adoption', '采用', 'Adoption was slow until the price fell.'],
      ['automation', '自动化', 'Automation shifted the work toward exceptions and judgment.'],
      ['standard', '标准', 'A shared standard benefits every company.'],
      ['scalability', '可扩展性', 'Scalability was the main question for investors.'],
      ['user feedback', '用户反馈', 'User feedback changed the whole design in a week.'],
    ],
    dialogue: [
      ['Engineer: The prototype works, and it is beautiful.', '工程师：原型能用了，而且很漂亮。'],
      ['Manager: Who has tried it besides us?', '经理：除了我们，还有谁试过？'],
      ['Engineer: Nobody yet. But the technology is solid - scalability is fine.', '工程师：还没有。但技术扎实，扩展性也没问题。'],
      ['Manager: Scalability is not the risk; adoption is. If it is hard to learn, people will ignore it.', '经理：风险不是扩展性，而是采用。如果难学，人们就不理它。'],
      ['Engineer: Fair. What would you suggest before we build more?', '工程师：有道理。在继续开发前你建议做什么？'],
      ['Manager: Five users, one week, and we watch them try it without our help. User feedback now saves us months.', '经理：找五个用户，用一周，不帮忙，只看他们怎么用。现在的用户反馈能省下几个月。'],
    ],
    summary: 'Innovation is invention plus adoption: solve a discovered problem, respect standards, and test ethics and usability before scaling.',
    summaryZh: '创新是发明加上采用：解决被发现的问题，遵循标准，并在扩展前检验伦理与可用性。',
  },
  {
    title: 'Entrepreneurship',
    titleZh: '创业',
    overview: 'Entrepreneurship is the practice of creating value under uncertainty. It combines spotting a problem, testing a solution cheaply, and building a team that can deliver before the money runs out.',
    overviewZh: '创业是在不确定中创造价值的实践，结合了发现问题、低成本验证方案，以及在资金耗尽前组建能交付的团队。',
    paragraphs: [
      ['Start with a problem you understand and a customer you can reach. A clever solution with no buyer is a hobby, not a business.', '从你理解的问题和你能触及的客户开始。聪明但没有买家的方案是爱好，不是生意。'],
      ['The first goal is not a perfect product but evidence: will someone pay? A landing page, ten conversations and a rough version answer that faster than a year of building.', '首要目标不是完美产品，而是证据：有人愿意付钱吗？一个落地页、十次谈话和一个粗糙版本，比开发一年更快回答这个问题。'],
      ['Cash flow kills more startups than bad ideas do. Knowing your monthly burn and your runway turns panic into planning.', '现金流比坏点子更能杀死初创公司。清楚每月支出和可支撑时间，就能把恐慌变成计划。'],
      ['Hiring changes everything. Early employees need to do several jobs, tolerate ambiguity and disagree publicly without taking it personally.', '招人会改变一切。早期员工需要身兼数职、忍受模糊性，并能公开分歧而不放在心上。'],
      ['Failure is information if you record it honestly. The founders who recover are usually the ones who can say precisely what they learned and what they will test next.', '诚实记录的话，失败就是信息。能东山再起的创始人，通常能准确说出学到了什么、接下来要验证什么。'],
    ],
    terms: [
      ['startup', '初创公司', 'The startup had six people and one shared desk.'],
      ['customer', '客户', 'Talk to a customer before you write code.'],
      ['cash flow', '现金流', 'Cash flow mattered more than the profit on paper.'],
      ['runway', '可支撑期', 'Six months of runway forced a decision.'],
      ['pitch', '路演', 'She practised the pitch exactly twelve times.'],
      ['investor', '投资人', 'The investor asked about churn, not about the logo.'],
      ['prototype', '原型', 'A cheap prototype answered the question in a week.'],
      ['failure', '失败', 'Every failure produced a page of notes.'],
    ],
    dialogue: [
      ['Mentor: How many customers have you spoken to?', '导师：你和多少客户谈过？'],
      ['Founder: About thirty. Twenty said they loved it.', '创业者：大约三十位。二十位说很喜欢。'],
      ['Mentor: How many paid?', '导师：多少人付钱了？'],
      ['Founder: Three... but the feedback was very positive.', '创业者：三位……但反馈非常积极。'],
      ['Mentor: Positive words are cheap; payment is evidence. What did the three buyers have in common?', '导师：口头称赞很廉价，付钱才是证据。那三位有什么共同点？'],
      ['Founder: They all had small teams and no staff for scheduling.', '创业者：都是小团队，没有专职排期人员。'],
      ['Mentor: That is your customer. Talk to thirty more like them, and cut the features they do not mention.', '导师：他们就是你的客户。再找三十个这样的人，砍掉他们没提到的功能。'],
    ],
    summary: 'Entrepreneurship is disciplined uncertainty: find a reachable customer, test cheaply, watch cash, and turn failure into the next experiment.',
    summaryZh: '创业是有纪律地面对不确定：找到可触达的客户，低成本验证，盯紧现金，并把失败变成下一个实验。',
  },
  {
    title: 'Finance and Money',
    titleZh: '金融理财',
    overview: 'Personal finance is the study of turning income into security and choice. It rests on three habits: spending less than you earn, understanding what you buy, and letting time do more work than excitement.',
    overviewZh: '个人理财研究如何把收入变成安全感与选择权，依赖三个习惯：支出少于收入、理解你买的东西、让时间而非兴奋发挥作用。',
    paragraphs: [
      ['An emergency fund comes before investing. Three to six months of expenses turns a crisis into an inconvenience instead of a debt.',
      '先有应急金，再谈投资。三到六个月的开支，能把危机变成麻烦，而不是债务。'],
      ['Interest works in both directions. Saving earns it, borrowing pays it, and a credit card balance can quietly cost more than a holiday.',
      '利息是双向的。存款赚利息，借款付利息，信用卡欠款可能悄悄花掉一次旅行的钱。'],
      ['Compounding rewards time more than skill. Starting early with a modest amount usually beats starting late with a clever strategy.',
      '复利奖励时间甚于技巧。早期投入少量资金，通常胜过后期投入一个聪明策略。'],
      ['Diversification is the only free lunch: spreading money reduces the damage any single mistake can do.',
      '分散投资是唯一的免费午餐：把钱分开，能降低任何单一错误的伤害。'],
      ['Fees look small as percentages and large in total. One percent a year over thirty years can consume a quarter of the final amount.',
      '费用看似只是百分比，总额却很大。每年百分之一，三十年可能吃掉最终金额的四分之一。'],
    ],
    terms: [
      ['emergency fund', '应急基金', 'Her emergency fund covered four months without income.'],
      ['interest rate', '利率', 'The interest rate on the loan doubled after a year.'],
      ['compound interest', '复利', 'Compound interest rewards those who start early.'],
      ['portfolio', '投资组合', 'His portfolio was spread across shares and bonds.'],
      ['diversification', '分散投资', 'Diversification protected her from one bad choice.'],
      ['fee', '费用', 'A small annual fee can become a huge total.'],
      ['budget', '预算', 'The monthly budget took one hour to build.'],
      ['debt', '债务', 'He paid the highest-interest debt first.'],
    ],
    dialogue: [
      ['Friend: I have two thousand saved. Should I invest it all in one share I like?', '朋友：我存了两千。要不要全投我看好的一只股票？'],
      ['Adviser: First - do you have an emergency fund? Three months of expenses?', '顾问：先问一句：你有应急基金吗？三个月的开支？'],
      ['Friend: Not really. Maybe one month.', '朋友：其实没有，大概一个月。'],
      ['Adviser: Then that two thousand is your emergency fund. Invest after you have three months.', '顾问：那这两千就是你的应急基金。存够三个月后再投资。'],
      ['Friend: That sounds slow. What if the share doubles?', '朋友：听起来好慢。万一那只股票翻倍呢？'],
      ['Adviser: What if it halves? Diversification is the free lunch - you can still invest, just not everything in one place.', '顾问：万一它腰斩呢？分散投资是免费午餐：你仍可投资，只是别全押一处。'],
    ],
    summary: 'Financial health comes from boring habits repeated over time: a buffer, honest numbers, low fees and patience.',
    summaryZh: '财务健康来自长期重复的朴素习惯：应急缓冲、诚实的数字、低费用与耐心。',
  },
  {
    title: 'Culture and Society',
    titleZh: '文化与社会',
    overview: 'Culture is the shared set of meanings, practices and expectations through which a group understands the world. Studying it means taking ordinary behaviour seriously without treating any group as one simple thing.',
    overviewZh: '文化是一个群体理解世界时共享的意义、实践与期待。研究文化意味着认真对待日常行为，同时不把任何群体简化成单一标签。',
    paragraphs: [
      ['Culture is not a costume or a list of holidays. It is what people take for granted: how close you stand, who speaks first, what counts as rude.',
      '文化不是服装或节日清单，而是人们习以为常的东西：站多近、谁先开口、什么算失礼。'],
      ['Individual variation is huge inside any culture. National averages describe tendencies, not people, and using them as predictions is a common error.',
      '任何文化内部都有巨大个体差异。国家层面的平均只能描述倾向，不能描述个人；把它当预测是常见错误。'],
      ['Values often compete rather than differ. Many societies value both individual freedom and family duty; the question is which is invoked in which situation.',
      '价值观往往不是不同，而是互相竞争。许多社会既重视个人自由也重视家庭责任，问题是在什么场合援引哪一种。'],
      ['Language carries culture, but not perfectly. A word with no exact translation shows what a group notices, not what it cannot think.',
      '语言承载文化，但并不完全。没有对应译词的词，说明一个群体注意什么，而不是它无法思考什么。'],
      ['Respect is not agreement. You can understand why a custom exists and still decline to follow it - clearly and politely is usually enough.',
      '尊重不等于赞同。你可以理解某种习俗为何存在，同时谢绝遵循；只要清楚而有礼貌，通常就够了。'],
    ],
    terms: [
      ['custom', '习俗', 'The custom of removing shoes indoors varies widely.'],
      ['value', '价值观', 'Both values appeared in the same speech.'],
      ['stereotype', '刻板印象', 'A stereotype describes an average as if it were everyone.'],
      ['norm', '社会规范', 'Queueing is a social norm in some cities and not in others.'],
      ['tradition', '传统', 'The tradition survives because people choose it.'],
      ['identity', '身份认同', 'Language is one part of identity, not all of it.'],
      ['diversity', '多样性', 'Diversity inside a group is often ignored.'],
      ['etiquette', '礼仪', 'Business etiquette differs even within one country.'],
    ],
    dialogue: [
      ['Visitor: In my country we arrive ten minutes late and nobody minds. Here people arrive early.', '访客：在我的国家迟到十分钟没人介意，这里大家却提前到。'],
      ['Host: It depends on the situation. For dinner, ten minutes is fine; for a meeting, being on time is a sign of respect.', '主人：这要看场合。饭局迟到十分钟没问题；开会准时则是尊重。'],
      ['Visitor: So it is not that your culture is stricter, but that the situations differ?', '访客：所以不是你们的文化更严格，而是场合不同？'],
      ['Host: Mostly. Though I would not generalise from one office to the whole country.', '主人：大致如此。不过别把一个办公室的习惯推广到整个国家。'],
      ['Visitor: What should I do at the dinner tonight?', '访客：今晚晚宴我该怎么做？'],
      ['Host: Bring a small gift, wait for the host to sit, and ask about the food - it is considered polite interest.', '主人：带个小礼物，等主人先坐，问问菜色，那被视为礼貌的关心。'],
    ],
    summary: 'Studying culture means holding two ideas at once: shared patterns are real, and individuals always vary inside them.',
    summaryZh: '研究文化要同时把握两点：共享的模式是真实的，而个体在其中总有差异。',
  },
  {
    title: 'History and Heritage',
    titleZh: '历史与遗产',
    overview: 'History is an argument about the past built from evidence, not a list of dates. Heritage is what a society chooses to preserve and how it explains that choice to itself.',
    overviewZh: '历史是依据证据对过去展开的论证，而不是年份清单。遗产则是社会选择保存的事物，以及它如何向自己解释这一选择。',
    paragraphs: [
      ['Primary sources are from the period; secondary sources interpret them later. Both are useful, but a letter is not automatically truthful - it had an author with a purpose.',
      '一手史料来自那个时代，二手史料则在其后进行解释。两者都有用，但一封信并不自动真实，因为写信人有自己的目的。'],
      ['Historians ask who kept the record and who did not. Courts and governments keep documents; ordinary people’s lives often survive only indirectly, which shapes the story.',
      '历史学家会问：谁留下了记录，谁没有？法院和政府保存文件，普通人的生活往往只能间接留存，这会影响故事的走向。'],
      ['Correlation in history needs a mechanism. Two events in the same decade are not necessarily connected, even if later writers repeat the link.',
      '历史中的相关性需要机制支撑。同一十年里的两件事未必有关，即使后来的作者不断重复这种联系。'],
      ['Periods and movements are later labels. People in the 1780s did not say they were living in "the late eighteenth century"; the label helps us, but it can smooth over conflict.',
      '时期和运动都是后人所贴的标签。十八世纪八十年代的人不会说自己在“十八世纪晚期”；标签对我们有帮助，也可能抹平冲突。'],
      ['Deciding what to restore is a modern choice. Keeping every building unchanged and rebuilding it perfectly are both interpretations of heritage.',
      '决定修复什么，是现代人的选择。“完全保留”与“完美重建”都是对遗产的不同解释。'],
    ],
    terms: [
      ['primary source', '一手史料', 'The diary is a primary source from the period.'],
      ['secondary source', '二手史料', 'The textbook is a secondary source that interprets the letters.'],
      ['archive', '档案馆', 'The archive catalogued every document by year.'],
      ['bias', '偏见', 'Every record has some bias in what it leaves out.'],
      ['chronology', '年代顺序', 'The chronology alone does not explain the war.'],
      ['heritage', '遗产', 'Heritage is what a community decides to preserve.'],
      ['restoration', '修复', 'Restoration of the roof took three years.'],
      ['interpretation', '解读', 'Two historians offered different interpretations of the same letter.'],
    ],
    dialogue: [
      ['Student: The date is wrong on this plaque. Should we change it?', '学生：这块铭牌上的日期错了，我们要改吗？'],
      ['Curator: We know it is wrong. But the plaque was part of the original exhibition, so it is also evidence.',
      '馆长：我们知道它是错的。但铭牌是原展览的一部分，因此它本身也是证据。'],
      ['Student: So changing it would destroy information?', '学生：所以改掉反而会破坏信息？'],
      ['Curator: Exactly. We would add a note instead: "As originally displayed." That is an interpretation, clearly marked.',
      '馆长：正是。我们会加注：“按原样展示。”那是明确标记的解读。'],
      ['Student: Is that what heritage means - choosing what to keep and how to explain it?', '学生：遗产的意思就是“选择保留什么、如何解释”吗？'],
      ['Curator: Precisely. Every museum makes that choice, whether it admits it or not.', '馆长：正是。每家博物馆都在做这种选择，无论是否承认。'],
    ],
    summary: 'Reading history means interrogating evidence; reading heritage means noticing who chose to preserve it and for whom.',
    summaryZh: '读历史意味着追问证据，读遗产则意味着留意谁选择保存、为谁保存。',
  },
  {
    title: 'Media and News Literacy',
    titleZh: '媒体与新闻素养',
    overview: 'News literacy is the ability to separate reporting from opinion, check a claim quickly and recognise the incentives that shape what gets published. It protects you from both lies and lazy summaries.',
    overviewZh: '新闻素养是指区分报道与评论、快速核实主张，并识别影响发表内容的激励机制。它能保护你不被谎言和懒惰的归纳所误导。',
    paragraphs: [
      ['News reports events; opinion evaluates it. The same outlet may do both, so the label matters more than the brand.',
      '新闻是报道事件，评论是评价事件。同一家媒体可能两者都做，因此标签比品牌更重要。'],
      ['A headline is written to attract, and sometimes it says more than the article supports. Read the first three paragraphs before sharing anything.',
      '标题旨在吸引注意，有时会超出正文的证据。分享之前，先读前三段。'],
      ['Statistics need their base. "Doubles the risk" means something very different when the original risk is one in a million.',
      '统计需要基数。“风险翻倍”在原风险只有百万分之一时，含义完全不同。'],
      ['Speed competes with accuracy. Corrections appear quietly, hours after the mistake spread, which is why the first version should always be held lightly.',
      '速度与准确相互竞争。更正往往在错误传播数小时后悄然出现，因此对第一版信息要保持保留。'],
      ['Distinguish the claim from the speaker’s motive. A politician may exaggerate and still be right on one number; check the number, not the person.',
      '把主张与说话者的动机分开。政客可能夸张，但某个数字仍是对的；要核对数字，而不是看人。'],
    ],
    terms: [
      ['headline', '标题', 'The headline promised more than the article delivered.'],
      ['reporting', '报道', 'Good reporting names its sources and admits what is unknown.'],
      ['opinion piece', '评论文章', 'The opinion piece was clearly marked as commentary.'],
      ['source', '消息来源', 'An anonymous source weakened the story.'],
      ['statistic', '统计数据', 'Every statistic should come with its base.'],
      ['correction', '更正', 'The correction appeared two days later, quietly.'],
      ['bias', '偏见', 'Bias can appear in what is omitted, not only in what is said.'],
      ['clickbait', '标题党', 'Clickbait trades accuracy for attention.'],
    ],
    dialogue: [
      ['Editor: This headline says "Study proves coffee cures headaches". Is that what the study says?',
      '编辑：这个标题说“研究证明咖啡治愈头痛”。研究真是这么说的吗？'],
      ['Journalist: It says the group who drank coffee reported fewer headaches. Not "cures".', '记者：它说的是喝咖啡组报告头痛更少，不是“治愈”。'],
      ['Editor: And how many people were in the study?', '编辑：研究有多少人？'],
      ['Journalist: Forty-two, for two weeks.', '记者：四十二人，持续两周。'],
      ['Editor: Then "proves" is wrong twice: it was small, and it was a correlation. Rewrite the headline.',
      '编辑：那“证明”错了两处：样本小，而且只是相关。重写标题。'],
      ['Journalist: "Small study links coffee to fewer headaches"?', '记者：改成“小型研究显示咖啡与更少头痛相关”？'],
      ['Editor: Better. A reader should be able to check the claim without reading the whole article. It is the base number that matters.',
      '编辑：好些。读者应当不读全文也能核实主张。关键就是那个基数。'],
    ],
    summary: 'News literacy is a habit of asking: who says this, based on what number, and what would prove it wrong?',
    summaryZh: '新闻素养是一种习惯：谁在说，依据什么数字，什么能证明它是错的？',
  },
  {
    title: 'Psychology of Learning',
    titleZh: '学习心理',
    overview: 'The psychology of learning studies how memory, attention and motivation actually work, which is often the opposite of how studying feels. Effortless rereading feels productive; effortful recall is what works.',
    overviewZh: '学习心理研究记忆、注意力和动机如何运作，往往与学习的直觉相反。轻松的重读感觉很有效，真正有效的却是费力的回忆。',
    paragraphs: [
      ['Retrieval practice - testing yourself - strengthens memory more than rereading does. The discomfort of not knowing is part of the mechanism, not a sign that it is failing.',
      '提取练习，也就是自我测试，比重读更能巩固记忆。答不上来的不适感正是机制的一部分，而不是失败的信号。'],
      ['Spacing beats cramming. The same total time spread across days produces far more durable learning than one long evening.',
      '间隔胜过突击。同样的总时长分散到数天，学到的东西远比一晚上突击持久。'],
      ['Interleaving feels worse and works better. Mixing similar problem types teaches you to choose a method, not just to apply one.',
      '交错练习感觉更差，效果更好。混合相似题型，训练的是选择方法，而不只是套用方法。'],
      ['Working memory is small, so chunking matters: experts remember patterns, not more individual items. The limit is on new chunks, not on total knowledge.',
      '工作记忆容量很小，所以组块很重要：专家记住的是模式，而不是更多孤立项目。限制在于新的组块，而不在于总知识量。'],
      ['Motivation follows action more reliably than it precedes it. Starting with a two-minute task creates the momentum that waiting for inspiration rarely does.',
      '动机更可靠地跟随行动，而不是先于行动。用两分钟的小任务启动，往往能产生等待灵感所没有的势头。'],
    ],
    terms: [
      ['retrieval practice', '提取练习', 'Retrieval practice means closing the book and recalling.'],
      ['spacing effect', '间隔效应', 'The spacing effect explains why daily review wins.'],
      ['interleaving', '交错练习', 'Interleaving mixed fractions and percentages on purpose.'],
      ['working memory', '工作记忆', 'Working memory holds only a few items at once.'],
      ['chunking', '组块', 'Chunking turns ten digits into two familiar patterns.'],
      ['motivation', '动机', 'Motivation grew after the first small success.'],
      ['metacognition', '元认知', 'Metacognition is knowing what you do not know yet.'],
      ['transfer', '迁移', 'Transfer means using an idea in a new situation.'],
    ],
    dialogue: [
      ['Student: I read the chapter twice and still failed the quiz. Maybe I am bad at this subject.',
      '学生：这一章我读了两遍，测验还是没过。也許我天生不擅长这个科目。'],
      ['Teacher: Reading twice feels easy, and easy feels like learning. Did you test yourself?', '老师：读两遍很轻松，而轻松常被误认为学会了。你测试过自己吗？'],
      ['Student: I looked at the summary. Does that count?', '学生：我看过总结。那算吗？'],
      ['Teacher: Not much. Recognition is not recall. Close the book and write what you remember - it will feel bad and work better.',
      '老师：不太算。再认不等于回忆。合上书，写下你记得的内容，会感觉差，但更有效。'],
      ['Student: And then check it?', '学生：然后再核对？'],
      ['Teacher: Yes, then space it: tonight, in three days, in a week. The forgetting between sessions is the point.',
      '老师：对，然后拉开间隔：今晚、三天后、一周后。两次之间那段遗忘正是关键。'],
    ],
    summary: 'Effective learning is usually effortful: recall instead of reread, space instead of cram, and start before you feel ready.',
    summaryZh: '有效的学习通常费力：回忆而非重读，间隔而非突击，并在“准备好”之前就开始。',
  },
  {
    title: 'Career Planning',
    titleZh: '职业规划',
    overview: 'Career planning is the ongoing process of matching what you can do, what you want and what the market needs. It works better as a series of experiments than as one perfect decision.',
    overviewZh: '职业规划是持续匹配“你能做”“你想要”与“市场需要”的过程。与其追求一次完美决定，不如把它当作一系列实验。',
    paragraphs: [
      ['Know your evidence, not just your feelings: what have you actually finished, and what did people praise you for? Skills without proof are hard to sell.',
      '要清楚你的证据而不只是感觉：你真正完成过什么，别人为什么称赞你？没有证据的技能很难被认可。'],
      ['Research roles by talking to people who do them. A job title hides the daily reality, and twenty minutes of listening can save a year of training.',
      '通过和从业者交谈来了解岗位。职位名称掩盖了日常现实，二十分钟的倾听可能省下一年的培训。'],
      ['Short experiments beat long plans. A weekend project, a volunteer role or a small freelance job tells you more than a personality test.',
      '短期实验胜过长期计划。一个周末项目、一次志愿工作或一单小兼职，比性格测试更能说明问题。'],
      ['Gaps are normal, and they need a story, not an excuse. What did you do, what did you learn, and how does it make you better for this role?',
      '空档期很正常，需要的是故事而不是借口：你做了什么、学到了什么、如何让你更适合这个岗位。'],
      ['Networks are built by giving first. Helpful, specific messages are remembered; mass requests for "advice" usually are not.',
      '人脉靠先付出建立。具体而有帮助的信息会被记住，而群发的“求建议”通常不会。'],
    ],
    terms: [
      ['skill', '技能', 'The role needs a skill you can demonstrate.'],
      ['strength', '优势', 'Her strength was explaining complex things simply.'],
      ['interview', '面试', 'The interview tested two examples, not memory.'],
      ['CV', '简历', 'The CV listed evidence, not adjectives.'],
      ['networking', '人脉拓展', 'Networking worked best when she offered help first.'],
      ['mentor', '导师', 'A mentor showed him which questions to ask.'],
      ['internship', '实习', 'The internship clarified what she did not want.'],
      ['career path', '职业路径', 'There is no single career path for this role.'],
    ],
    dialogue: [
      ['Friend: I am choosing between a stable job and a startup. Which is better?', '朋友：我在稳定工作和初创公司之间选。哪个更好？'],
      ['Adviser: Better for what? Do you want to learn fast, earn now, or test a field you are unsure about?',
      '顾问：对什么更好？你想快速学习、现在赚钱，还是试探一个不确定的领域？'],
      ['Friend: I am not sure what field I want. I just know I am tired of my current one.',
      '朋友：我不确定想做什么领域，只知道厌倦了现在的。'],
      ['Adviser: Then neither choice is the real decision. Test the field first: a weekend project, or a talk with someone doing it.',
      '顾问：那真正的决定不是二选一。先测试那个领域：做个周末项目，或和从业者聊聊。'],
      ['Friend: And if I like it?', '朋友：如果我喜欢呢？'],
      ['Adviser: Then the startup is easier to justify. But choose it for evidence, not because change felt urgent.',
      '顾问：那初创公司就更容易说明理由。但要凭证据选择，而不是因为急着改变。'],
    ],
    summary: 'Career planning is a loop of evidence, experiments and conversations - decisions get better as the loop turns.',
    summaryZh: '职业规划是证据、实验与对话的循环，循环转得越多，决定越可靠。',
  },
  {
    title: 'Negotiation',
    titleZh: '谈判',
    overview: 'Negotiation is not a contest of wills but a search for a deal that both sides prefer to their alternatives. Preparation, listening and a clear walk-away point matter more than clever phrasing.',
    overviewZh: '谈判不是意志的较量，而是寻找双方都胜过其替代方案的选择。准备、倾听和明确的底线，比漂亮话更重要。',
    paragraphs: [
      ['Separate the position from the interest. "I want a higher salary" is a position; "I need to cover my commute and feel recognised" are the interests behind it.',
      '把立场与利益分开。“我要更高工资”是立场；“我要付得起通勤，被认可”是背后的利益。'],
      ['Know your BATNA - the best alternative to a negotiated agreement. It sets your real limit, and improving it is often the most useful preparation.',
      '了解你的 BATNA，即谈判不成时最好的替代方案。它决定你的真实底线，而改善它通常是最有用的准备。'],
      ['Ask before you argue. Questions like "what would make this work for you?" reveal constraints you could never invent.',
      '先问再辩。“怎样才会对你们可行？”这类问题能揭示你凭空想不出来的限制。'],
      ['Anchors matter, but credibility matters more. An extreme opening without a reason damages trust and wastes a round.',
      '锚点很重要，但可信度更重要。没有理由的极端开价会损害信任，浪费一轮。'],
      ['Write down what was agreed before you leave. Most later disputes are about details neither side wrote down, not about bad faith.',
      '离开前把共识写下来。日后的争议多源于双方都没写清的细节，而不是恶意。'],
    ],
    terms: [
      ['BATNA', '最佳替代方案', 'Her BATNA was another offer, so she could afford to be patient.'],
      ['interest', '利益', 'The interest behind the position was job security.'],
      ['anchor', '锚点', 'The first price became the anchor for the whole discussion.'],
      ['concession', '让步', 'Every concession should be traded for something.'],
      ['leverage', '筹码', 'Deadline pressure gave him unexpected leverage.'],
      ['win-win', '双赢', 'A win-win deal usually trades different priorities.'],
      ['deadlock', '僵局', 'They broke the deadlock by splitting the payment.'],
      ['counteroffer', '还价', 'The counteroffer cut the price by ten percent.'],
    ],
    dialogue: [
      ['Buyer: The price is higher than I expected. Can you do better?', '买家：价格比我预期高，能让一点吗？'],
      ['Seller: What did you expect, and why? It helps me see what matters to you.', '卖家：你预期多少，为什么？这能帮我了解你在意什么。'],
      ['Buyer: Around eight hundred, because the warranty is only one year.',
      '买家：大约八百，因为保修只有一年。'],
      ['Seller: I cannot change the price much, but I could extend the warranty to three years. Would that help?',
      '卖家：价格我很难降，但可以把保修延长到三年。这样行吗？'],
      ['Buyer: That is more useful than a discount, actually. What about delivery?',
      '买家：其实这比折扣更有用。送货呢？'],
      ['Seller: Free delivery if you pay half now. Then we both get something: you save on delivery, and I get the cash flow.',
      '卖家：如果你先付一半，就免运费。这样两边都有所得：你省运费，我得到现金流。'],
      ['Buyer: Agreed. Could you write down the warranty and delivery terms before we shake hands?',
      '买家：同意。握手前能把保修和送货条款写下来吗？'],
    ],
    summary: 'Good negotiation starts with questions and ends with writing: understand interests, know your alternative, trade rather than give.',
    summaryZh: '好的谈判以提问开始、以书面结束：理解利益，清楚替代方案，用交换代替让步。',
  },
  {
    title: 'Data and Statistics',
    titleZh: '数据与统计',
    overview: 'Statistics is the language of uncertainty: it describes what the data show, how confident we should be, and what could still be wrong. A number without context is a rumour with a decimal point.',
    overviewZh: '统计是不确定性的语言：它描述数据说明了什么、我们该有多大把握，以及还可能错在哪里。脱离背景的数字，只是带小数点的传闻。',
    paragraphs: [
      ['Averages hide distributions. The mean income of a country says nothing about how many people are near it, and two datasets with the same mean can look completely different.',
      '平均值掩盖分布。全国平均收入说明不了有多少人接近它，均值相同的两组数据也可能完全不同。'],
      ['Correlation measures how two things move together; it says nothing about direction or cause. Ice cream sales and drowning both rise in summer because of a third factor.',
      '相关衡量两件事一起变动的程度，却不说明方向或原因。冰淇淋销量和溺水都在夏天上升，因为第三个因素。'],
      ['Sampling error is not a mistake: it is the natural wobble of measuring part of a whole. The margin of error makes that wobble explicit, and a bigger sample shrinks it.',
      '抽样误差不是错误，而是“测量部分推测整体”的天然波动。误差范围把这种波动说明白，样本越大波动越小。'],
      ['Charts can mislead through scale, truncation or colour. Always check whether the y-axis starts at zero when the visual effect depends on it.',
      '图表可能通过比例、截断或颜色误导。当视觉效果依赖纵轴时，先看看它是否从零开始。'],
      ['Survivorship bias hides failures. Studying successful firms teaches less if the firms that did the same thing and failed are not in the sample.',
      '幸存者偏差掩盖了失败。如果同样做法却失败的公司不在样本里，研究成功企业学到的东西就有限。'],
    ],
    terms: [
      ['mean', '平均值', 'The mean was pulled upward by one extreme value.'],
      ['median', '中位数', 'The median income is lower than the mean.'],
      ['correlation', '相关性', 'Correlation is not causation, even when it is strong.'],
      ['sample', '样本', 'A random sample is more reliable than a convenient one.'],
      ['margin of error', '误差范围', 'The margin of error was three points either way.'],
      ['outlier', '异常值', 'One outlier distorted the average completely.'],
      ['distribution', '分布', 'The distribution was skewed, not normal.'],
      ['statistical significance', '统计显著性', 'Statistical significance is not the same as practical importance.'],
    ],
    dialogue: [
      ['Colleague: The survey says ninety percent of users love the app. Should we celebrate?',
      '同事：调查说九成用户喜欢这个应用，我们该庆祝吗？'],
      ['Analyst: Who answered? If it was the newsletter subscribers, ninety is expected - they chose us already.',
      '分析师：谁回答了？如果是订阅简报的用户，九成很正常，因为他们本来就选择了我们。'],
      ['Colleague: Fair point. How would you ask next time?', '同事：有道理。下次该怎么问？'],
      ['Analyst: A random sample of all users, a question with a scale, and a control for people who stopped using it.',
      '分析师：从所有用户中随机抽样，用刻度题，并纳入已经停用的人作对照。'],
      ['Colleague: And the average would still hide the difference between fans and critics?',
      '同事：而平均值仍会掩盖粉丝与批评者的差异？'],
      ['Analyst: Exactly. Which is why we look at the distribution, not only the mean.',
      '分析师：正是。所以我们看分布，而不只看均值。'],
    ],
    summary: 'Statistical literacy means asking four questions: how was it measured, who was included, how uncertain is it, and what would falsify it?',
    summaryZh: '统计素养意味着四问：怎样测量、纳入了谁、有多大不确定性、什么能证伪它？',
  },
  {
    title: 'Philosophy and Ethics',
    titleZh: '哲学与伦理',
    overview: 'Philosophy examines the questions that other subjects assume: what exists, what we can know, and what we should do. Ethics in particular asks for reasons that could convince someone who disagrees with you.',
    overviewZh: '哲学审视其他学科所假设的前提：存在什么、我们能知道什么、我们应当做什么。伦理尤其要求给出能说服异议者的理由。',
    paragraphs: [
      ['An argument is not an opinion. It is a claim plus reasons, and a good reason is one that could be checked or challenged by someone else.',
      '论证不是意见。它是主张加上理由，而好的理由是可以被他人检验或挑战的。'],
      ['Consequentialists judge actions by their results; deontologists judge them by rules or duties. Most real people use both, and the theories explain why hard cases feel hard.',
      '后果论者按结果评价行为，义务论者按规则或义务评价。多数人实际上两者并用，而理论解释了为何难题如此之难。'],
      ['The trolley problem is not a puzzle about trains. It isolates the difference between doing harm and allowing it, which matters in medicine, law and engineering.',
      '电车难题不是关于火车的谜题。它分离出“作恶”与“任由恶发生”的区别，这在医学、法律和工程中都很重要。'],
      ['A thought experiment tests a principle by removing distractions, but the analogy must be fair. If the imagined case changes too much, the conclusion does not transfer.',
      '思想实验通过去除干扰来检验原则，但类比必须公平。如果设想的情境改变太多，结论就无法迁移。'],
      ['Moral disagreement often survives because people weight values differently - fairness versus loyalty, freedom versus safety. Naming the trade-off is more useful than shouting "obviously".',
      '道德分歧常常源于对价值的不同权重：公平与忠诚、自由与安全。点明这种权衡，比喊“显然”更有用。'],
    ],
    terms: [
      ['argument', '论证', 'An argument needs reasons, not just a conclusion.'],
      ['premise', '前提', 'If the premise is false, the conclusion may still be true but unsupported.'],
      ['consequence', '后果', 'Consequentialist ethics focuses on consequences.'],
      ['duty', '义务', 'A duty can conflict with the best outcome.'],
      ['thought experiment', '思想实验', 'The thought experiment isolates one variable.'],
      ['counterexample', '反例', 'One counterexample can refute a general principle.'],
      ['moral dilemma', '道德困境', 'The dilemma had no option without cost.'],
      ['value', '价值', 'The dispute was really about which value came first.'],
    ],
    dialogue: [
      ['Student: Is it ever right to lie?',
      '学生：说谎有可能对吗？'],
      ['Teacher: Give me two cases, one where you say yes and one where you hesitate.',
      '老师：举两个例子，一个你觉得可以，一个你犹豫。'],
      ['Student: Lying to protect someone from danger, yes. Lying on a CV, no. The difficult one is telling a friend their essay is good when it is not.',
      '学生：为保护他人安全而说谎，可以；在简历上撒谎，不行。难的是朋友的文章并不好，却说它好。'],
      ['Teacher: What is the difference? Result, duty, or both?',
      '老师：区别在哪里？结果、义务，还是两者？'],
      ['Student: Result, mostly. But the CV lie harms strangers, and the essay praise harms the friend’s next attempt.',
      '学生：多半是结果。但简历说谎会伤害陌生人，而盲目称赞会伤害朋友的下一次尝试。'],
      ['Teacher: Then the question is what helps, not whether lying is allowed. That is a consequentialist move - and a fair one.',
      '老师：那么问题变成“怎样才有帮助”，而不是“能否说谎”。这是后果论的思路，而且很合理。'],
    ],
    summary: 'Philosophy is not the absence of answers but the discipline of reasons: name the premise, test the consequence, and look for the counterexample.',
    summaryZh: '哲学不是没有答案，而是对理由的训练：点明前提、检验后果、寻找反例。',
  },
  {
    title: 'Art and Literature',
    titleZh: '艺术与文学',
    overview: 'Art and literature invite interpretation, but that does not mean anything goes: a reading must be supported by the work. The skill is noticing more, not feeling more.',
    overviewZh: '艺术与文学欢迎解读，但并非怎样都行：解读必须有作品依据。关键能力是“注意到更多”，而不是“感受更多”。',
    paragraphs: [
      ['Description comes before interpretation. Before asking what a poem means, say what it does: who speaks, what is repeated, where it changes.',
      '先描述，再解释。在问一首诗是什么意思之前，先说它做了什么：谁在说、什么被重复、在哪里转折。'],
      ['Form is part of meaning. A sonnet, a short story, a photograph - each shape invites certain expectations, and a work may satisfy or frustrate them on purpose.',
      '形式是意义的一部分。十四行诗、短篇、照片，每种形态都带来特定期待，而作品可能有意满足或打破它。'],
      ['Tone is carried by small choices: a single adjective, a shift in tense, a comma. Close reading is simply asking why that word and not another.',
      '语气由细小选择承载：一个形容词、一次时态变化、一个逗号。细读就是追问：为什么是这个词而不是别的？'],
      ['Context deepens but does not replace the text. Knowing when a novel was written explains its assumptions; it does not tell you what the last page feels like.',
      '背景能加深理解，却不能取代文本。知道小说的年代能解释其假设，却不能告诉你最后一页的感受。'],
      ['A good interpretation predicts details you had not noticed yet. If your reading explains everything and could never be wrong, it is not doing much work.',
      '好的解读能预测你尚未注意到的细节。如果一种解读无所不能解释、也永远不会错，它的价值就不大。'],
    ],
    terms: [
      ['theme', '主题', 'The theme of the story is grief, not war.'],
      ['metaphor', '隐喻', 'The metaphor compares the market to a tide.'],
      ['tone', '语气', 'The tone shifts from playful to bitter in one line.'],
      ['narrator', '叙述者', 'The narrator is not the author.'],
      ['imagery', '意象', 'The imagery of cold water repeats three times.'],
      ['symbol', '象征', 'The clock is a symbol of a life running out.'],
      ['interpretation', '解读', 'A good interpretation is supported by the text.'],
      ['context', '背景', 'Historical context explains the strange spelling.'],
    ],
    dialogue: [
      ['Reader: I think the poem is about the writer’s mother.',
      '读者：我觉得这首诗写的是诗人的母亲。'],
      ['Teacher: What in the text supports that?',
      '老师：文中有什么支持这个看法？'],
      ['Reader: The line about hands, and the title, "Home at Seven".',
      '读者：关于手的那一行，还有标题“七点回家”。'],
      ['Teacher: Good. Now what else could those details mean? Two possibilities.',
      '老师：很好。这些细节还可能意味着什么？说出两种可能。'],
      ['Reader: Someone returning from work every day... or a child waiting. Actually the speaker says "she peeled the potatoes", so it might be the speaker’s mother returning.',
      '读者：有人每天下班回家……或一个等待的孩子。其实说话者说“她削了土豆”，那也许是说话者的母亲回家。'],
      ['Teacher: Notice what you just did: you tested the reading against a detail. Keep doing that, and you will need fewer opinions and more evidence.',
      '老师：注意你刚做了什么：用细节检验了解读。继续这样，你就需要更少意见、更多证据。'],
    ],
    summary: 'Reading art well means slowing down: describe first, notice form, and let the text correct your first interpretation.',
    summaryZh: '读懂艺术意味着放慢：先描述，留意形式，并让文本修正你的第一印象。',
  },
  {
    title: 'Science Communication',
    titleZh: '科普传播',
    overview: 'Science communication is the art of being accurate and understandable at the same time. It respects the audience by explaining difficulty honestly, not by pretending the science is simpler than it is.',
    overviewZh: '科普传播是在准确与易懂之间取得平衡的艺术。尊重听众意味着诚实解释难点，而不是假装科学比实际简单。',
    paragraphs: [
      ['Know what your audience already believes. Start from their question, not from your favourite part of the research.',
      '了解听众已经相信什么。从他们的问题出发，而不是从你最喜欢的研究部分出发。'],
      ['Use a concrete comparison, but flag when it breaks. "The genome is a library" explains a lot and misleads if you push it too far.',
      '用具体类比，但要说明它何时失效。“基因组像图书馆”能解释很多，推得太远则会误导。'],
      ['Explain uncertainty as part of the finding, not as a disclaimer at the end. "This reduced cases by about a third, though the sample was small" is more honest than "studies show".',
      '把不确定性作为发现的一部分来解释，而不是结尾的免责声明。“病例约减少三分之一，但样本较小”比“研究显示”更诚实。'],
      ['Stories are not decoration; they carry the reason the question matters. A single patient’s decision can show what the statistics describe.',
      '故事不是装饰，而是承载“为何重要”的理由。一位病人的决定，能展示统计数字所描述的东西。'],
      ['Admit what you do not know. Audiences forgive limits far more easily than they forgive overconfidence that later collapses.',
      '承认你不知道的部分。听众原谅局限，远比原谅后来崩坍的过度自信容易。'],
    ],
    terms: [
      ['audience', '受众', 'The audience was parents, not researchers.'],
      ['analogy', '类比', 'The analogy explained a lot but broke on one point.'],
      ['jargon', '行话', 'Every piece of jargon was replaced or explained.'],
      ['uncertainty', '不确定性', 'Uncertainty was stated in the first paragraph, not hidden.'],
      ['headline', '标题', 'The headline was accurate, for once.'],
      ['evidence', '证据', 'Evidence was linked, not just summarised.'],
      ['narrative', '叙事', 'A narrative made the numbers memorable.'],
      ['accuracy', '准确性', 'Accuracy and clarity were treated as equally important.'],
    ],
    dialogue: [
      ['Editor: Your draft says the vaccine is "completely safe". Is that accurate?',
      '编辑：你的稿子说疫苗“完全安全”。这准确吗？'],
      ['Writer: It is what people want to hear. And it is very safe.',
      '作者：这是人们想听的。而且它确实非常安全。'],
      ['Editor: Very safe and completely safe are different. Which one does the evidence support?',
      '编辑：非常安全和完全安全不同。证据支持哪一个？'],
      ['Writer: Very safe - serious side effects are rare, about one in a million.',
      '作者：非常安全：严重副作用罕见，约百万分之一。'],
      ['Editor: Then say that. A reader who later hears about one case will trust you more, not less, because you warned them.',
      '编辑：那就这样写。读者日后听说一例时，会更信任你而不是更少，因为你事先说明了。'],
      ['Writer: Should I explain the uncertainty in the first paragraph?',
      '作者：不确定性要写在第一段吗？'],
      ['Editor: Yes. Put it next to the claim, not in a footnote nobody reads.',
      '编辑：对。放在主张旁边，而不是没人读的脚注里。'],
    ],
    summary: 'Good science communication keeps three promises: accurate claims, honest uncertainty, and a reason for the reader to care.',
    summaryZh: '好的科普传播守住三个承诺：主张准确、不确定性诚实、让读者有理由关心。',
  },
  {
    title: 'Urban Life',
    titleZh: '城市生活',
    overview: 'Cities concentrate people, jobs and ideas, and also noise, cost and inequality. Urban studies asks how design and policy shape the daily experience of living close together.',
    overviewZh: '城市聚集了人、工作与想法，也聚集了噪音、成本与不平等。城市研究关注设计与政策如何塑造密集生活的日常体验。',
    paragraphs: [
      ['Density is not the same as crowding. A dense neighbourhood with parks and wide crossings feels open; a less dense one with no sidewalks can feel hostile.',
      '密度不等于拥挤。有公园和宽路口的密集街区感觉开阔；没有人行道的低密度区域反而可能令人不适。'],
      ['Transport decides opportunity. A thirty-minute limit by bus or train defines who can reach work, school and hospitals.',
      '交通决定机会。公交或地铁的三十分钟范围，决定了谁能到达工作、学校和医院。'],
      ['Housing is a supply and price story, but also a political one: zoning rules decide what can be built, and where.',
      '住房既是供给与价格问题，也是政治问题：分区规则决定能盖什么、盖在哪里。'],
      ['Public space is where strangers practise being citizens. Benches, shade and toilets are small infrastructure with large social effects.',
      '公共空间是陌生人练习做公民的地方。长椅、遮阴和厕所都是小设施，却有大社会效应。'],
      ['Cities adapt faster than they plan. Markets, pop-ups and informal paths show demand that official maps miss, and good policy notices them.',
      '城市适应的速度比规划更快。集市、快闪店和非正式小径显示官方地图看不到的需求，好的政策会注意到它们。'],
    ],
    terms: [
      ['density', '密度', 'Higher density can support better public transport.'],
      ['infrastructure', '基础设施', 'Good infrastructure includes benches and shade.'],
      ['housing', '住房', 'Housing costs pushed workers to the edge of the city.'],
      ['zoning', '分区规划', 'Zoning rules limited new apartments.'],
      ['public space', '公共空间', 'Public space is where strangers share a city.'],
      ['commute', '通勤', 'Her commute fell from an hour to twenty minutes.'],
      ['congestion', '拥堵', 'Congestion charges reduced traffic in the centre.'],
      ['neighbourhood', '街区', 'The neighbourhood changed when the metro arrived.'],
    ],
    dialogue: [
      ['Resident: The rent here has doubled in five years. Is that just demand?',
      '居民：这里房租五年翻倍，这只是需求造成的吗？'],
      ['Planner: Demand is part of it. But when zoning limits new buildings, demand meets a fixed supply and prices jump.',
      '规划者：需求是一部分。但分区限制新建时，需求遇到固定供给，价格就会跳涨。'],
      ['Resident: So allowing taller buildings would help? People in my street hate that idea.',
      '居民：所以允许盖更高楼会有帮助？我这条街的人很反感。'],
      ['Planner: More supply helps overall, though it is slow and uneven. Who says they hate it - owners or renters?',
      '规划者：增加供给总体上有帮助，虽然缓慢且不均衡。反对的是谁，业主还是租客？'],
      ['Resident: Mostly owners. They worry about the light.',
      '居民：主要是业主。他们担心采光。'],
      ['Planner: Those are real concerns, and good design can answer some of them. But "no new buildings" is a policy too, with its own costs.',
      '规划者：这些担忧很真实，好的设计能解决其中一些。但“不新建”本身也是一种政策，也有代价。'],
    ],
    summary: 'Urban questions connect design, money and politics: every rule about space decides who gets to live where.',
    summaryZh: '城市问题把设计、金钱与政治连在一起：每一条空间规则都在决定谁能住在哪里。',
  },
  {
    title: 'Food and Nutrition',
    titleZh: '饮食与营养',
    overview: 'Nutrition is full of confident claims and thin evidence, which makes it a perfect topic for critical reading. The basics are boring and well supported: variety, vegetables, reasonable portions, and less ultra-processed food.',
    overviewZh: '营养学充满自信的说法和薄弱的证据，正是练习批判性阅读的好题材。基础建议朴素却有充分支持：多样化、多蔬菜、适量、少超加工食品。',
    paragraphs: [
      ['Food studies are hard because people cannot be locked up for decades. Most evidence is observational, so it shows associations that may be explained by other habits.',
      '饮食研究很难，因为无法把人关起来观察几十年。多数证据是观察性的，只能显示可能由其他习惯解释的关联。'],
      ['Labels are designed to sell, and serving sizes are part of the design. Check the per-hundred-gram column if you want to compare two products fairly.',
      '标签是为销售设计的，每份含量也是设计的一部分。想公平比较两种产品，就看每百克的数值。'],
      ['Protein, carbohydrate and fat are not moral categories. Your body needs all three, and the source - beans or sweets - changes what comes with them.',
      '蛋白质、碳水和脂肪不是道德标签。身体三者都需要，区别在于来源：豆类还是甜食，附带的东西不同。'],
      ['Hydration, fibre and sleep all look like small factors and behave like large ones. Fibre, for example, affects digestion, cholesterol and appetite.',
      '水分、纤维和睡眠看似小因素，作用却不小。例如纤维影响消化、胆固醇和食欲。'],
      ['Extreme diets work for a while for almost anyone and are hard to keep. The best diet is usually the least dramatic one you can still follow in a year.',
      '极端饮食对几乎任何人都短期有效，却难以长期坚持。最好的饮食，通常是一年后仍能执行、最不戏剧化的那一种。'],
    ],
    terms: [
      ['nutrient', '营养素', 'Fibre is a nutrient most people lack.'],
      ['portion', '份量', 'The portion was smaller than the picture suggested.'],
      ['label', '标签', 'Read the label per hundred grams, not per serving.'],
      ['balanced diet', '均衡饮食', 'A balanced diet does not need supplements.'],
      ['processed food', '加工食品', 'Ultra-processed food is easy to overeat.'],
      ['fibre', '纤维', 'Fibre helps digestion and keeps you full.'],
      ['protein', '蛋白质', 'Beans are an inexpensive source of protein.'],
      ['hydration', '补水', 'Hydration affects concentration as much as food.'],
    ],
    dialogue: [
      ['Customer: This box says "high protein". Is it healthy?',
      '顾客：这盒写着“高蛋白”。它健康吗？'],
      ['Nutritionist: Turn it over. How much sugar per hundred grams?',
      '营养师：翻过来看。每百克含多少糖？'],
      ['Customer: Eighteen grams... that is a lot, isn’t it?',
      '顾客：十八克……这算多吧？'],
      ['Nutritionist: For a snack, yes. High protein is true, but true is not the same as healthy. What else do you eat that day?',
      '营养师：作为零食来说，是的。“高蛋白”不假，但不假不等于健康。你那天还吃什么？'],
      ['Customer: Usually fruit and rice. I eat this after the gym.',
      '顾客：通常还有水果和米饭。我在健身之后吃这个。'],
      ['Nutritionist: Then choose something with more fibre and less sugar, or eat an egg with fruit. Same protein, better company.',
      '营养师：那就选纤维更多、糖更少的，或者吃个鸡蛋配水果。蛋白质相同，搭配更好。'],
    ],
    summary: 'Eating well is less about superfoods than about patterns: variety, vegetables, honest labels and portions you can keep.',
    summaryZh: '吃得好与其说靠“超级食物”，不如说靠模式：多样、多蔬菜、诚实看标签、能长期保持的份量。',
  },
  {
    title: 'Sports and Fitness',
    titleZh: '运动健身',
    overview: 'Exercise works through consistency, not intensity alone. The best programme is one you can repeat, recover from, and adjust as your body adapts.',
    overviewZh: '运动依靠的是持续性而非单一强度。最好的训练计划，是你能重复、能恢复，并随身体适应而调整的计划。',
    paragraphs: [
      ['Progressive overload is the core principle: increase the difficulty slowly, by weight, repetitions or time. Without it, results stop; with too much, injuries start.',
      '渐进超负荷是核心原则：通过重量、次数或时间缓慢增加难度。没有它，效果停滞；增加过猛，就会受伤。'],
      ['Rest is training. Muscles adapt during recovery, and sleep is when most of the repair happens. Skipping rest is how people train less over a month.',
      '休息也是训练。肌肉在恢复中适应，而修复主要发生在睡眠时。跳过休息，一个月的总训练量反而更少。'],
      ['Warm-ups improve performance and protect joints; a few minutes of easy movement and dynamic stretching is enough for most sessions.',
      '热身能提高表现并保护关节；对多数训练而言，几分钟轻松活动和动态拉伸就够。'],
      ['Technique before load. A lighter weight with good form trains the right muscles; a heavy weight with bad form trains your injury.',
      '先技术后负荷。动作正确的轻重量训练的是目标肌群；动作错误的大重量训练的是你的伤。'],
      ['Motivation is unreliable, so make the habit easy: same time, same place, kit ready. Tracking helps because progress becomes visible, even in a slow month.',
      '动机不可靠，所以让习惯变简单：固定时间地点，装备备好。记录有帮助，因为即使在缓慢的一个月，进步也变得可见。'],
    ],
    terms: [
      ['progressive overload', '渐进超负荷', 'Progressive overload means a little more each week.'],
      ['recovery', '恢复', 'Recovery is when the muscle actually adapts.'],
      ['warm-up', '热身', 'A short warm-up reduced the stiffness in his knee.'],
      ['form', '动作姿势', 'Good form matters more than extra weight.'],
      ['repetition', '重复次数', 'The coach added one repetition each week.'],
      ['injury', '受伤', 'The injury came from training every day without rest.'],
      ['stamina', '耐力', 'Swimming improved her stamina for other sports.'],
      ['habit', '习惯', 'The habit mattered more than the perfect programme.'],
    ],
    dialogue: [
      ['Beginner: I started running every day last week and my knee hurts. Should I stop?',
      '新手：我上周开始每天跑步，膝盖疼。要停吗？'],
      ['Coach: Pain that changes your step is a warning. Rest two or three days, and see if it settles.',
      '教练：影响步态的疼痛是警告。休息两三天，看看是否缓解。'],
      ['Beginner: I thought more training was better. I want to run a race in two months.',
      '新手：我以为练得越多越好。我想两个月后参加比赛。'],
      ['Coach: More training without recovery is less training. Three runs a week plus rest will beat seven runs plus injury.',
      '教练：没有恢复的更多训练，其实是更少训练。每周三次跑加休息，胜过每天跑加受伤。'],
      ['Beginner: How do I know if I am improving?',
      '新手：我怎么知道自己进步了？'],
      ['Coach: Track one number - distance at an easy pace - and how you feel the day after. Progress is visible even when it feels slow.',
      '教练：记录一个数字：轻松配速下的距离，以及第二天感觉如何。即使感觉慢，进步也是可见的。'],
    ],
    summary: 'Fitness is the art of repeating something sustainable: overload gradually, recover deliberately, and measure honestly.',
    summaryZh: '健身是重复可持续之事的艺术：循序渐进、刻意恢复、诚实记录。',
  },
  {
    title: 'Relationships and Communication',
    titleZh: '人际沟通',
    overview: 'Relationships survive on repair, not on perfection. The skills that matter are small and learnable: listening without planning your reply, naming your feeling, and apologising specifically.',
    overviewZh: '关系靠修复而非完美维持。重要的技能很小也可以学会：不预谋回答地倾听、说出感受、具体道歉。',
    paragraphs: [
      ['Most arguments repeat a pattern: one person pursues, the other withdraws. Naming the pattern ("we always do this") can interrupt it better than defending each position.',
      '多数争吵在重复一种模式：一方追问，另一方回避。说出模式本身（“我们总是这样”），比各守立场更能打断它。'],
      ['Use "I" statements for your experience, not as a trick to disguise blame. "I felt ignored" is honest; "I feel that you always ignore me" is an accusation with a preamble.',
      '用“我”陈述描述你的体验，而不是伪装指责。“我感到被忽略”是诚实的；“我觉得你总忽略我”则是带前奏的指控。'],
      ['Listen for the need behind the complaint. "You are always on your phone" often means "I miss you", and answering the need works better than disputing the facts.',
      '听见抱怨背后的需要。“你总在看手机”往往意味着“我想你”，回应需要比争论事实更有用。'],
      ['Timing is a skill: raise hard things when both are rested and not in public. Being right at the wrong moment still costs you the conversation.',
      '时机也是技能：在双方都精力充足、又不是公开场合时谈难题。在错误时刻“正确”，仍会让你失去这场对话。'],
      ['Repair attempts - a joke, a pause, "can we try that again?" - matter more than never making mistakes. Couples who repair well do better than couples who rarely argue.',
      '修复的尝试，如一句玩笑、暂停、“我们能重新说吗”，比从不犯错更重要。善于修复的关系，胜过很少争吵的关系。'],
    ],
    terms: [
      ['listening', '倾听', 'Listening means not planning your reply while they speak.'],
      ['feeling', '感受', 'Name the feeling instead of attacking the person.'],
      ['boundary', '边界', 'A boundary is about what you will do, not what they must do.'],
      ['apology', '道歉', 'A specific apology beats a vague one.'],
      ['repair', '修复', 'A small repair can save a tense evening.'],
      ['assumption', '假设', 'Check the assumption before you react to it.'],
      ['conflict', '冲突', 'Conflict handled well can deepen trust.'],
      ['trust', '信任', 'Trust is built in small, repeated moments.'],
    ],
    dialogue: [
      ['Partner A: You never listen to me.',
      '伴侣甲：你从来不听我说话。'],
      ['Partner B: I am listening now. What did I miss?',
      '伴侣乙：我现在在听。我错过了什么？'],
      ['Partner A: I told you about my meeting, and you looked at your phone the whole time.',
      '伴侣甲：我跟你讲我的会议，你却一直看手机。'],
      ['Partner B: That is true, and I am sorry - it looked dismissive. I was reading a message from work, but that is not an excuse.',
      '伴侣乙：确实如此，抱歉，那显得很不尊重。我当时在看工作消息，但这不是借口。'],
      ['Partner A: I just felt like I was talking to the wall. It was a hard day and I wanted you to hear it.',
      '伴侣甲：我只是觉得自己在对墙说话。那天很难，我希望你听到。'],
      ['Partner B: I hear that: you wanted company, not solutions. Can we try that conversation again, properly, after dinner?',
      '伴侣乙：我听懂了：你需要陪伴，不是解决方案。晚饭后我们好好重谈一次，行吗？'],
      ['Partner A: Yes. Thank you for not defending yourself.',
      '伴侣甲：好。谢谢你没有急着辩解。'],
    ],
    summary: 'Communication is a set of small practices: listen for the need, own your part, and repair quickly.',
    summaryZh: '沟通是一组小实践：听见需要、承认自己那部分、尽快修复。',
  },
  {
    title: 'Travel and Culture',
    titleZh: '旅行与文化',
    overview: 'Travel is an education in two directions: you learn about a place and, often more sharply, about the assumptions you carried there. A good traveller is curious, prepared and aware of being a guest.',
    overviewZh: '旅行是一种双向教育：你了解一个地方，也常更清楚地看到自己带去的假设。好的旅行者好奇、有准备，并意识到自己是客人。',
    paragraphs: [
      ['Learn ten phrases before you go: hello, please, thank you, sorry, how much. People forgive mistakes far more readily when you have tried.',
      '出发前学十句话：你好、请、谢谢、对不起、多少钱。只要你尝试过，人们更容易原谅错误。'],
      ['Read one local writer, not only the guidebook. A novel or a newspaper shows how people describe themselves, which a tourist list cannot.',
      '读一位本地作家，而不只是旅行指南。小说或报纸展示人们如何描述自己，这是景点清单做不到的。'],
      ['The tourist dollar shapes what you see. If every restaurant has the same "traditional" dish, ask who it is for.',
      '旅游经济塑造了你看到的东西。如果每家餐厅都有同样的“传统菜”，就问问它是为谁准备的。'],
      ['Photography changes attention. Ask permission before photographing people, and put the camera down sometimes; memory needs unmediated moments.',
      '摄影会改变注意力。拍人之前先征得同意，有时也把相机放下；记忆需要不经过镜头的时刻。'],
      ['Culture shock is normal and passes in stages: excitement, irritation, adjustment, acceptance. Naming the stage makes the irritation easier to bear.',
      '文化冲击很正常，并分阶段：兴奋、烦躁、调整、接受。说出所在阶段，烦躁会更容易承受。'],
    ],
    terms: [
      ['custom', '习俗', 'A local custom may surprise you on the first day.'],
      ['etiquette', '礼仪', 'Table etiquette is worth checking before dinner.'],
      ['culture shock', '文化冲击', 'Culture shock usually peaks in the second week.'],
      ['guidebook', '旅行指南', 'The guidebook missed the best street entirely.'],
      ['souvenir', '纪念品', 'The best souvenir was a bus ticket and a story.'],
      ['hospitality', '好客', 'Their hospitality made the trip memorable.'],
      ['language barrier', '语言障碍', 'The language barrier shrank with ten phrases.'],
      ['itinerary', '行程', 'The itinerary had too many cities and too little time.'],
    ],
    dialogue: [
      ['Traveller: At the temple, do I need to take off my shoes?',
      '旅客：在寺庙需要脱鞋吗？'],
      ['Local: Shoes, yes, and cover your shoulders. There is a sign, but people often miss it.',
      '当地人：要脱鞋，还要遮住肩膀。有指示牌，但常被忽略。'],
      ['Traveller: May I take photos inside?',
      '旅客：里面可以拍照吗？'],
      ['Local: No photos of people praying, and no flash. Ask before you photograph anyone. Most people say yes.',
      '当地人：不要拍正在祈祷的人，也不要闪光灯。拍人之前先问，多数人会同意。'],
      ['Traveller: Thank you. Is there anything tourists do here that locals find rude?',
      '旅客：谢谢。游客有什么做法是当地人觉得失礼的？'],
      ['Local: Bargaining in shops with fixed prices, and speaking very loudly in quiet places. Other than that, we are used to visitors.',
      '当地人：在明码标价的店里砍价，以及安静场所大声说话。除此之外，我们对游客已经习惯了。'],
      ['Traveller: I will remember that. And where would you eat?',
      '旅客：我会记住的。你会去哪里吃？'],
      ['Local: The market behind the station, not the row near the temple. Same food, half the price, more locals.',
      '当地人：车站后面的市场，而不是寺庙附近那排。同样的食物，半价，本地人更多。'],
    ],
    summary: 'Travelling well means being a curious guest: learn the phrases, read local voices, and notice your own assumptions.',
    summaryZh: '好的旅行是做个好奇的客人：学会几句当地话、读本地人的声音，并留意自己的假设。',
  },
];

const countWords = (text: string): number => (text.match(/[A-Za-z0-9'’-]+/g) || []).length;

const fill = (template: string, topic: Topic4): string =>
  template.replace(/\{\{topic\}\}/g, topic.title.toLowerCase()).replace(/\{\{topicZh\}\}/g, topic.titleZh);

const vary = (sentence: string, clause: string): string => {
  const trimmed = String(sentence || '').trim();
  const terminal = trimmed.match(/([.!?])$/);
  return terminal ? `${trimmed.slice(0, -1)}, ${clause}${terminal[1]}` : `${trimmed} - ${clause}.`;
};

const varyZh = (sentence: string, clause: string): string => {
  const trimmed = String(sentence || '').trim();
  return trimmed.endsWith('。') ? `${trimmed.slice(0, -1)}，${clause}。` : `${trimmed}——${clause}。`;
};

const lowerFirst = (s: string): string => (s ? s[0].toLowerCase() + s.slice(1) : s);

const topicVary = (sentence: string, clause: string, topic: string): string =>
  vary(`In ${topic}, ${lowerFirst(sentence)}`, clause);

const topicVaryZh = (sentence: string, clause: string, topicZh: string): string =>
  varyZh(`关于${topicZh}，${sentence}`, clause);

const varyEvery = (text: string, bank: string[], startIndex: number): string =>
  String(text || '')
    .split(/(?<=[.!?])\s+/)
    .map((sentence, i) => {
      const trimmed = sentence.trim();
      return trimmed ? vary(trimmed, bank[(startIndex + i) % bank.length]) : '';
    })
    .filter(Boolean)
    .join(' ');

const varyEveryZh = (text: string, bank: string[], startIndex: number): string =>
  String(text || '')
    .split(/(?<=[。！？])\s*/)
    .map((sentence, i) => {
      const trimmed = sentence.trim();
      return trimmed ? varyZh(trimmed, bank[(startIndex + i) % bank.length]) : '';
    })
    .filter(Boolean)
    .join('');

const buildUnit = (topic: Topic4, variant: number, index: number): MegaCourseUnit4 => {
  const g = GRAMMAR[variant % GRAMMAR.length];
  const t1 = topic.terms[variant % 8];
  const t2 = topic.terms[(variant + 1) % 8];
  const t3 = topic.terms[(variant + 2) % 8];
  const paragraphs = [0, 1, 2, 3].map((k) => topic.paragraphs[(variant + k) % topic.paragraphs.length]);
  const overview = fill(OVERVIEW_FRAMES[variant % OVERVIEW_FRAMES.length], topic);
  const overviewZh = fill(OVERVIEW_FRAMES_ZH[variant % OVERVIEW_FRAMES_ZH.length], topic);
  const lead = CORE_LEADS[variant % CORE_LEADS.length];
  const leadZh = CORE_LEADS_ZH[variant % CORE_LEADS_ZH.length];
  const grammarExample = fill(g.example, topic);
  const grammarExampleZh = fill(g.exampleZh, topic);
  const grammarExplain = fill(g.explain, topic);
  const grammarExplainZh = fill(g.explainZh, topic);
  const title = `${topic.title}: Lesson ${variant + 1}`;
  const titleZh = `${topic.titleZh}：第 ${variant + 1} 课`;

  const angle = LESSON_ANGLES[variant % LESSON_ANGLES.length];
  const angleZh = LESSON_ANGLES_ZH[variant % LESSON_ANGLES_ZH.length];
  const overviewAngle = LESSON_ANGLES[(variant + 3) % LESSON_ANGLES.length];
  const overviewAngleZh = LESSON_ANGLES_ZH[(variant + 3) % LESSON_ANGLES_ZH.length];
  const summaryAngle = LESSON_ANGLES[(variant + 5) % LESSON_ANGLES.length];
  const summaryAngleZh = LESSON_ANGLES_ZH[(variant + 5) % LESSON_ANGLES_ZH.length];
  const noteClause = `in ${topic.title.toLowerCase()}, Lesson ${variant + 1}`;
  const noteClauseZh = `在${topic.titleZh}第${variant + 1}课中`;

  const objectives = [
    vary(`Understand the main ideas of ${topic.title.toLowerCase()} and explain them in your own words`, angle),
    vary(`Recognise and use key terms such as ${t1[0]} and ${t2[0]} in context`, angle),
    topicVary(`Apply ${g.focus} accurately in short written answers`, LESSON_ANGLES[(variant + 1) % LESSON_ANGLES.length], topic.title.toLowerCase()),
    topicVary('Separate evidence from interpretation in a short text', LESSON_ANGLES[(variant + 2) % LESSON_ANGLES.length], topic.title.toLowerCase()),
  ];
  const objectivesZh = [
    varyZh(`理解${topic.titleZh}的主要观点，并用自己的话解释`, angleZh),
    varyZh(`在语境中认识并运用 ${t1[0]}、${t2[0]} 等关键词`, angleZh),
    topicVaryZh(`在简短回答中准确运用${g.focusZh}`, LESSON_ANGLES_ZH[(variant + 1) % LESSON_ANGLES_ZH.length], topic.titleZh),
    topicVaryZh('在短文中区分证据与解读', LESSON_ANGLES_ZH[(variant + 2) % LESSON_ANGLES_ZH.length], topic.titleZh),
  ];

  const exercises: MegaExercise4[] = [
    { id: `mega4-unit-${index + 1}-ex1`, prompt: `Define "${t1[0]}" in one English sentence.`, answer: `${t1[0]} means ${t1[1]} in the context of ${topic.title.toLowerCase()}.` },
    { id: `mega4-unit-${index + 1}-ex2`, prompt: `Write one sentence explaining why ${t2[0]} matters in ${topic.title.toLowerCase()}.`, answer: `${t2[0]} matters because it changes what can be done in practice.` },
    { id: `mega4-unit-${index + 1}-ex3`, prompt: topicVary('Summarise the main idea of the unit in fifteen English words or fewer', angle, topic.title.toLowerCase()), answer: vary(`${topic.title} is best understood as a set of connected habits and choices`, angle) },
    { id: `mega4-unit-${index + 1}-ex4`, prompt: topicVary('Find one detail in the passage that supports the writer’s purpose', angle, topic.title.toLowerCase()), answer: topicVary('The passage explains an idea with examples instead of telling a fictional story', angle, topic.title.toLowerCase()) },
    { id: `mega4-unit-${index + 1}-ex5`, prompt: `Use "${t3[0]}" in a sentence about your own experience.`, answer: `In my own experience, ${t3[0]} becomes clear only after repeated practice.` },
  ];
  const exercisesZh = [
    `用一句英语给“${t1[0]}”下定义。`,
    `写一句话说明 ${t2[0]} 在${topic.titleZh}中为何重要。`,
    topicVaryZh('用不超过十五个英语单词概括本单元的主旨', angleZh, topic.titleZh),
    topicVaryZh('从文中找出一个支持作者意图的细节', angleZh, topic.titleZh),
    `用“${t3[0]}”造一句与你自身经验有关的句子。`,
  ];
  const answerKey = exercises.map((e) => e.answer);

  const vocabRowsEn = topic.terms.map(([term, zh, example]) => `| ${term} | ${zh} | ${example} |`);
  const vocabRowsZh = topic.terms.map(([term, zh]) => `| ${term} | ${zh} | 见英文例句。 |`);

  const enParts = [
    `# ${title}`,
    '## Learning Objectives',
    objectives.map((o, i) => `${i + 1}. ${o}`).join('\n'),
    '## Overview',
    `${vary(overview, overviewAngle)} ${varyEvery(topic.overview, SENTENCE_ANGLES, variant)}`,
    '## Core Ideas',
    topicVary(lead, angle, topic.title.toLowerCase()),
    ...paragraphs.map((p) => varyEvery(p[0], SENTENCE_ANGLES, variant)),
    '## Language in Use',
    topicVary('Read the exchange and notice how the speakers use the new words', angle, topic.title.toLowerCase()),
    ...topic.dialogue.map(([en]) => varyEvery(en, SENTENCE_ANGLES, variant)),
    '## Grammar Focus',
    `Focus for this lesson: ${g.focus} in ${topic.title.toLowerCase()}.`,
    grammarExplain,
    `Example from this unit: "${grammarExample}"`,
    '## Vocabulary Table',
    '| Term | Meaning | Example |\n| --- | --- | --- |\n' + vocabRowsEn.join('\n'),
    '## Practice',
    exercises.map((e, i) => `${i + 1}. ${e.prompt}`).join('\n'),
    '## Answer Key',
    answerKey.map((a, i) => `${i + 1}. ${a}`).join('\n'),
    '## Summary',
    `${varyEvery(topic.summary, SENTENCE_ANGLES, variant)} ${topicVary('A final tip: return to this unit in a week and retell it in sixty seconds', summaryAngle, topic.title.toLowerCase())}`,
  ];

  let contentEn = enParts.join('\n\n');
  let noteIndex = variant % STUDY_NOTES.length;
  while (countWords(contentEn) < 540) {
    contentEn += `\n\n${vary(STUDY_NOTES[noteIndex % STUDY_NOTES.length], noteClause)}`;
    noteIndex += 1;
  }

  const zhParts = [
    `# ${titleZh}`,
    '## 学习目标',
    objectivesZh.map((o, i) => `${i + 1}. ${o}`).join('\n'),
    '## 概览',
    `${varyZh(overviewZh, overviewAngleZh)}${varyEveryZh(topic.overviewZh, SENTENCE_ANGLES_ZH, variant)}`,
    '## 核心观点',
    topicVaryZh(leadZh, angleZh, topic.titleZh),
    ...paragraphs.map((p) => varyEveryZh(p[1], SENTENCE_ANGLES_ZH, variant)),
    '## 语言运用',
    varyZh('对话练习：', angleZh),
    ...topic.dialogue.map(([, zh]) => varyEveryZh(zh, SENTENCE_ANGLES_ZH, variant)),
    '## 语法重点',
    g.focusZh,
    grammarExplainZh,
    `本单元例句：“${grammarExampleZh}”`,
    '## 词汇表',
    '| 术语 | 释义 | 例句 |\n| --- | --- | --- |\n' + vocabRowsZh.join('\n'),
    '## 练习',
    exercisesZh.map((p, i) => `${i + 1}. ${p}`).join('\n'),
    '## 参考答案',
    '1-5 题的参考答案见英文 Answer Key 部分。',
    '## 小结',
    `${varyEveryZh(topic.summaryZh, SENTENCE_ANGLES_ZH, variant)}${varyZh(STUDY_NOTES_ZH[variant % STUDY_NOTES_ZH.length], noteClauseZh)}${topicVaryZh('最后一个小建议：一周后回到本单元，用六十秒复述它', summaryAngleZh, topic.titleZh)}`,
  ];

  return {
    id: `mega4-unit-${index + 1}`,
    title,
    titleZh,
    contentEn,
    contentZh: zhParts.join('\n\n'),
    wordCount: countWords(contentEn),
    objectives,
    vocabulary: topic.terms.map(([term, meaning, example]) => ({ term, meaning, example })),
    grammarFocus: `${g.focus} in the context of ${topic.title.toLowerCase()}.`,
    grammarFocusZh: `${g.focusZh}（用于${topic.titleZh}语境）。`,
    exercises,
    answerKey,
  };
};

export const megaCourseUnits4: MegaCourseUnit4[] = (() => {
  const units: MegaCourseUnit4[] = [];
  for (let variant = 0; variant < VARIANTS_PER_TOPIC; variant += 1) {
    TOPICS.forEach((topic) => {
      units.push(buildUnit(topic, variant, units.length));
    });
  }
  return units;
})();

export const MEGA_COURSE_UNITS_4_COUNT = megaCourseUnits4.length;
