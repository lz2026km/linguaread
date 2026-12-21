// Content workstream A (v7.1.35): 50 original speaking samples plus 250
// expanded IELTS/TOEFL samples with criterion-level band scores, bilingual
// feedback, strengths, improvements and practice tips.
import { megaSpeakingScores2 } from './mega-speaking-scores-2';
import { megaSpeakingScores3 } from './mega-speaking-scores-3';

export { megaSpeakingScores2, getSpeakingScore2ById } from './mega-speaking-scores-2';
export { megaSpeakingScores3, getSpeakingScore3ById, MEGA_SPEAKING_SCORES3_VERSION, MEGA_SPEAKING_SCORES3_STATS } from './mega-speaking-scores-3';
export type { SpeakingScoreSampleV3 } from './mega-speaking-scores-3';
export interface SpeakingCriterionFeedback {
  criterion: string;
  criterionZh: string;
  band: number;
  comment: string;
  commentZh: string;
}

export interface SpeakingScoreSample {
  id: string;
  test: 'IELTS' | 'TOEFL';
  part: string;
  prompt: string;
  promptZh: string;
  transcript: string;
  wordCount: number;
  durationSeconds: number;
  overallBand: number;
  bandLabel: string;
  criteria: SpeakingCriterionFeedback[];
  strengths: string[];
  strengthsZh: string[];
  improvements: string[];
  improvementsZh: string[];
  tips: string[];
  tipsZh: string[];
}

const megaSpeakingScoresBase: SpeakingScoreSample[] = [
  {
    "id": "mss-001",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Let's talk about remote work. Do you think it is important in daily life?",
    "promptZh": "我们来谈谈远程办公。你认为它在日常生活中重要吗？",
    "transcript": "Um, I want to talk about remote work. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think remote work is good and we should do more.",
    "wordCount": 75,
    "durationSeconds": 38,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about remote work",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于远程办公的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-002",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe something related to social media that changed your mind. You should say what happened, who was involved, and why it mattered.",
    "promptZh": "描述一件与社交媒体相关、改变了你想法的经历。说明发生了什么、涉及谁，以及为何重要。",
    "transcript": "I'd like to talk about social media. First, I think social media lets people maintain friendships across distance and share useful information almost instantly. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 90,
    "durationSeconds": 43,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about social media",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于社交媒体的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-003",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Some people say cutting emissions now is cheaper than paying for floods, heatwaves and crop failures later Others disagree. What is your view of climate change?",
    "promptZh": "有人说现在减排比日后为洪水、热浪和歉收付出代价更便宜。另一些人不同意。你对气候变化怎么看？",
    "transcript": "I'd like to discuss climate change, which I find quite interesting. On the one hand, cutting emissions now is cheaper than paying for floods, heatwaves and crop failures later. For instance, a city that replaced coal heating with heat pumps saw winter air pollution fall while household bills initially rose. That suggests the benefits are practical, not just theoretical. On the other hand, some governments argue that rapid restrictions could raise energy prices for ordinary families. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the choice is not between the economy and the climate but between different ways of investing.",
    "wordCount": 115,
    "durationSeconds": 53,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about climate change",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于气候变化的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-004",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Let's talk about artificial intelligence. Do you think it is important in daily life?",
    "promptZh": "我们来谈谈人工智能。你认为它在日常生活中重要吗？",
    "transcript": "To begin with, artificial intelligence is a topic that touches almost everyone. AI tools can remove repetitive work and help experts spot patterns they would otherwise miss. What strikes me most is the concrete side of it: a hospital found that a screening model helped radiologists prioritise scans, yet it underperformed on images from a different machine. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, the same systems can reproduce the biases in their training data and make confident mistakes. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, the useful question is who is responsible when a recommendation is wrong.",
    "wordCount": 131,
    "durationSeconds": 59,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around artificial intelligence",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕人工智能组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-005",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe something related to university education that changed your mind. You should say what happened, who was involved, and why it mattered.",
    "promptZh": "描述一件与大学教育相关、改变了你想法的经历。说明发生了什么、涉及谁，以及为何重要。",
    "transcript": "Let me start with what I find most compelling about university education. Universities do more than deliver knowledge: they teach people to question evidence and work with others. The evidence is not only statistical but human: an employer interviewed by a careers service said she valued lab work and group projects more than lecture attendance. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, critics ask why students should pay large fees when much of the same material is available online. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes the debate is really about what a degree should certify: knowledge, skills or the opportunity to build a network. That is why I come down cautiously in favour.",
    "wordCount": 148,
    "durationSeconds": 64,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around university education",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕大学教育组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-006",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Some people say reliable buses and trains move far more people per metre of road than private cars do Others disagree. What is your view of public transport?",
    "promptZh": "有人说每米道路上的可靠公交和铁路运送的人远多于私家车。另一些人不同意。你对公共交通怎么看？",
    "transcript": "Um, I want to talk about public transport. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think public transport is good and we should do more.",
    "wordCount": 75,
    "durationSeconds": 38,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about public transport",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于公共交通的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-007",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Let's talk about healthy eating. Do you think it is important in daily life?",
    "promptZh": "我们来谈谈健康饮食。你认为它在日常生活中重要吗？",
    "transcript": "I'd like to talk about healthy eating. First, I think small changes in diet, such as eating more vegetables and drinking water instead of soda, produce measurable health gains. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 95,
    "durationSeconds": 46,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about healthy eating",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于健康饮食的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-008",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe something related to online learning that changed your mind. You should say what happened, who was involved, and why it mattered.",
    "promptZh": "描述一件与在线学习相关、改变了你想法的经历。说明发生了什么、涉及谁，以及为何重要。",
    "transcript": "I'd like to discuss online learning, which I find quite interesting. On the one hand, online learning makes courses available to people who cannot move to a campus or attend at a fixed hour. For instance, one university reported that short weekly quizzes doubled the share of students who finished an online course, while long video lectures did not. That suggests the benefits are practical, not just theoretical. On the other hand, completion rates are often low, and discussion is harder without face-to-face contact. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the evidence suggests the medium matters less than the design of the tasks and the support around them.",
    "wordCount": 127,
    "durationSeconds": 59,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about online learning",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于在线学习的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-009",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Some people say tourism creates jobs in places with few other industries and gives communities a reason to protect their heritage Others disagree. What is your view of tourism?",
    "promptZh": "有人说旅游业在缺少其他产业的地方创造就业，并让社区有理由保护自己的遗产。另一些人不同意。你对旅游业怎么看？",
    "transcript": "To begin with, tourism is a topic that touches almost everyone. Tourism creates jobs in places with few other industries and gives communities a reason to protect their heritage. What strikes me most is the concrete side of it: a coastal town that limited holiday rentals for one season reported higher rents for residents but fewer jobs for cleaners and waiters. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, in popular cities, short-term rentals push up housing costs and crowded streets reduce residents' quality of life. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, the aim should be not to stop tourism but to decide who pays for it and who gains.",
    "wordCount": 144,
    "durationSeconds": 65,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around tourism",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕旅游业组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-010",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Let's talk about space exploration. Do you think it is important in daily life?",
    "promptZh": "我们来谈谈太空探索。你认为它在日常生活中重要吗？",
    "transcript": "Let me start with what I find most compelling about space exploration. Space research has produced practical tools, from weather forecasting to navigation and lightweight materials. The evidence is not only statistical but human: a satellite programme improved storm warnings for fishing villages, while a crewed mission captured more public attention than any budget line. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, opponents argue that the same money could fund hospitals or clean water on Earth. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes the real disagreement is about how much of a limited budget should go to exploration rather than immediate needs. That is why I come down cautiously in favour.",
    "wordCount": 145,
    "durationSeconds": 63,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around space exploration",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕太空探索组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-011",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe something related to languages that changed your mind. You should say what happened, who was involved, and why it mattered.",
    "promptZh": "描述一件与语言相关、改变了你想法的经历。说明发生了什么、涉及谁，以及为何重要。",
    "transcript": "Um, I want to talk about languages. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think languages is good and we should do more.",
    "wordCount": 73,
    "durationSeconds": 37,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about languages",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于语言的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-012",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Some people say volunteering supplies help that tight budgets cannot pay for and gives the volunteer new skills and relationships Others disagree. What is your view of volunteering?",
    "promptZh": "有人说志愿服务提供了紧缩预算无法支付的帮助，也让志愿者获得新技能和人际关系。另一些人不同意。你对志愿服务怎么看？",
    "transcript": "I'd like to talk about volunteering. First, I think volunteering supplies help that tight budgets cannot pay for and gives the volunteer new skills and relationships. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 92,
    "durationSeconds": 44,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about volunteering",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于志愿服务的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-013",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Let's talk about sport. Do you think it is important in daily life?",
    "promptZh": "我们来谈谈体育。你认为它在日常生活中重要吗？",
    "transcript": "I'd like to discuss sport, which I find quite interesting. On the one hand, regular sport improves physical fitness and gives young people a structured way to spend their energy. For instance, a youth league that introduced mandatory rest periods and free medical checks saw serious injuries fall without reducing participation. That suggests the benefits are practical, not just theoretical. On the other hand, competitive systems can push children too hard, and injuries are common when training is poorly supervised. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the goal should be lifelong participation, not only the production of a few elite champions.",
    "wordCount": 118,
    "durationSeconds": 55,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about sport",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于体育的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-014",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe something related to music that changed your mind. You should say what happened, who was involved, and why it mattered.",
    "promptZh": "描述一件与音乐相关、改变了你想法的经历。说明发生了什么、涉及谁，以及为何重要。",
    "transcript": "To begin with, music is a topic that touches almost everyone. Music education improves concentration, memory and the ability to work in a group. What strikes me most is the concrete side of it: a primary school that kept orchestra lessons during budget cuts reported better attendance, though its test scores were unchanged. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, when budgets are tight, critics see music as a luxury compared with reading and mathematics. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, the debate is about what schools are for: test results or a broader education.",
    "wordCount": 129,
    "durationSeconds": 58,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around music",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕音乐组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-015",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Some people say cheap clothing makes fashion accessible to people with modest incomes and supports millions of jobs Others disagree. What is your view of fast fashion?",
    "promptZh": "有人说廉价服装让收入不高的人也能追求时尚，并支撑数百万就业。另一些人不同意。你对快时尚怎么看？",
    "transcript": "Let me start with what I find most compelling about fast fashion. Cheap clothing makes fashion accessible to people with modest incomes and supports millions of jobs. The evidence is not only statistical but human: after a brand published its supplier list, investigators found that one factory had fired workers who complained about safety. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, the industry uses enormous amounts of water and dye, and many workers are paid poorly in dangerous conditions. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes consumers, companies and governments each bear part of the responsibility, and the cheapest solution is rarely the fairest. That is why I come down cautiously in favour.",
    "wordCount": 147,
    "durationSeconds": 64,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around fast fashion",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕快时尚组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-016",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Let's talk about mental health. Do you think it is important in daily life?",
    "promptZh": "我们来谈谈心理健康。你认为它在日常生活中重要吗？",
    "transcript": "Um, I want to talk about mental health. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think mental health is good and we should do more.",
    "wordCount": 75,
    "durationSeconds": 38,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about mental health",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于心理健康的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-017",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe something related to food waste that changed your mind. You should say what happened, who was involved, and why it mattered.",
    "promptZh": "描述一件与食物浪费相关、改变了你想法的经历。说明发生了什么、涉及谁，以及为何重要。",
    "transcript": "I'd like to talk about food waste. First, I think reducing food waste saves households money and reduces the water, land and fuel used in production. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 92,
    "durationSeconds": 44,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about food waste",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于食物浪费的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-018",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Some people say dense cities use land and energy more efficiently and bring jobs, schools and hospitals within reach Others disagree. What is your view of cities?",
    "promptZh": "有人说高密度城市更高效地利用土地和能源，并让工作、学校和医院更易到达。另一些人不同意。你对城市怎么看？",
    "transcript": "I'd like to discuss cities, which I find quite interesting. On the one hand, dense cities use land and energy more efficiently and bring jobs, schools and hospitals within reach. For instance, a city that legalised small apartment buildings saw rents stabilise, while a neighbour with strict zoning saw them double. That suggests the benefits are practical, not just theoretical. On the other hand, rapid growth strains housing, transport and clean water, and the poorest residents are often pushed to the edge. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the choice is between managing growth and pretending it will not happen.",
    "wordCount": 117,
    "durationSeconds": 54,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about cities",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于城市的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-019",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Let's talk about reading. Do you think it is important in daily life?",
    "promptZh": "我们来谈谈阅读。你认为它在日常生活中重要吗？",
    "transcript": "To begin with, reading is a topic that touches almost everyone. Reading long texts builds concentration and exposes people to complex arguments that short posts cannot carry. What strikes me most is the concrete side of it: a library that extended evening hours saw borrowing rise most among teenagers, who borrowed graphic novels rather than classics. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, supporters of screens reply that audio books and articles on phones reach people who would otherwise read nothing. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, the question is not paper versus screen but whether people are reading attentively at all.",
    "wordCount": 136,
    "durationSeconds": 61,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around reading",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕阅读组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-020",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe something related to money that changed your mind. You should say what happened, who was involved, and why it mattered.",
    "promptZh": "描述一件与金钱相关、改变了你想法的经历。说明发生了什么、涉及谁，以及为何重要。",
    "transcript": "Let me start with what I find most compelling about money. Personal finance education helps people avoid debt and plan for emergencies. The evidence is not only statistical but human: a programme that gave matched savings to low-income workers saw them build a buffer, while a lecture-only course had no effect. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, critics argue that advice is powerless when wages are low and housing costs high. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes knowledge helps, but structure and income decide whether it can be used. That is why I come down cautiously in favour.",
    "wordCount": 136,
    "durationSeconds": 59,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around money",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕金钱组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-021",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Some people say family relationships provide support that is hard to replace, especially in illness or financial difficulty Others disagree. What is your view of family?",
    "promptZh": "有人说家庭关系提供了难以替代的支持，尤其在生病或经济困难时。另一些人不同意。你对家庭怎么看？",
    "transcript": "Um, I want to talk about family. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think family is good and we should do more.",
    "wordCount": 73,
    "durationSeconds": 37,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about family",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于家庭的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-022",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Let's talk about technology at work. Do you think it is important in daily life?",
    "promptZh": "我们来谈谈工作科技。你认为它在日常生活中重要吗？",
    "transcript": "I'd like to talk about technology at work. First, I think workplace technology can remove tedious tasks and free employees for judgement and creativity. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 90,
    "durationSeconds": 43,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about technology at work",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于工作科技的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-023",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe something related to media that changed your mind. You should say what happened, who was involved, and why it mattered.",
    "promptZh": "描述一件与媒体相关、改变了你想法的经历。说明发生了什么、涉及谁，以及为何重要。",
    "transcript": "I'd like to discuss media, which I find quite interesting. On the one hand, a free press holds governments and companies accountable by publishing evidence they would prefer to hide. For instance, after a local paper closed, a study found residents paid more in municipal borrowing costs, because officials faced less scrutiny. That suggests the benefits are practical, not just theoretical. On the other hand, advertising pressure, ownership concentration and speed can all distort coverage. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the question is how to fund careful reporting when attention is abundant but paid subscribers are few.",
    "wordCount": 115,
    "durationSeconds": 53,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about media",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于媒体的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-024",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Some people say sleep repairs the body and consolidates memories, so short sleep harms both health and learning Others disagree. What is your view of sleep?",
    "promptZh": "有人说睡眠修复身体并巩固记忆，因此睡眠不足损害健康和学习。另一些人不同意。你对睡眠怎么看？",
    "transcript": "To begin with, sleep is a topic that touches almost everyone. Sleep repairs the body and consolidates memories, so short sleep harms both health and learning. What strikes me most is the concrete side of it: a school that moved its start time an hour later saw attendance and grades rise, while bus schedules had to change. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, many people cut sleep because work, family and screens demand the hours, and advice alone does not create more time. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, treating sleep as a personal choice ignores the schedules that employers and schools set.",
    "wordCount": 138,
    "durationSeconds": 62,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around sleep",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕睡眠组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-025",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Let's talk about friendship. Do you think it is important in daily life?",
    "promptZh": "我们来谈谈友谊。你认为它在日常生活中重要吗？",
    "transcript": "Let me start with what I find most compelling about friendship. Strong friendships improve well-being and even physical health, especially in difficult periods. The evidence is not only statistical but human: a study of older adults found that those with a few close friends recovered faster from surgery than those with many casual contacts. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, social networks can become narrow or exhausting, and quantity is not quality. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes maintaining friendship takes time and effort, which is exactly what modern schedules make scarce. That is why I come down cautiously in favour.",
    "wordCount": 138,
    "durationSeconds": 60,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around friendship",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕友谊组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-026",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that remote work gives employees more control over their time and removes hours of daily commuting? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意远程办公让员工更好地掌控时间，并省去每天数小时的通勤？给出理由和例子。",
    "transcript": "Um, I want to talk about remote work. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think remote work is good and we should do more.",
    "wordCount": 75,
    "durationSeconds": 38,
    "overallBand": 5.5,
    "bandLabel": "TOEFL 18/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about remote work",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于远程办公的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-027",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that social media lets people maintain friendships across distance and share useful information almost instantly? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意社交媒体让人们跨距离维系友谊，并几乎即时地分享有用信息？给出理由和例子。",
    "transcript": "I'd like to talk about social media. First, I think social media lets people maintain friendships across distance and share useful information almost instantly. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 90,
    "durationSeconds": 43,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about social media",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于社交媒体的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-028",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that cutting emissions now is cheaper than paying for floods, heatwaves and crop failures later? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意现在减排比日后为洪水、热浪和歉收付出代价更便宜？给出理由和例子。",
    "transcript": "I'd like to discuss climate change, which I find quite interesting. On the one hand, cutting emissions now is cheaper than paying for floods, heatwaves and crop failures later. For instance, a city that replaced coal heating with heat pumps saw winter air pollution fall while household bills initially rose. That suggests the benefits are practical, not just theoretical. On the other hand, some governments argue that rapid restrictions could raise energy prices for ordinary families. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the choice is not between the economy and the climate but between different ways of investing.",
    "wordCount": 115,
    "durationSeconds": 53,
    "overallBand": 6.5,
    "bandLabel": "TOEFL 24/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about climate change",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于气候变化的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-029",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that aI tools can remove repetitive work and help experts spot patterns they would otherwise miss? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意人工智能工具能取代重复劳动，并帮助专家发现他们本可能错过的模式？给出理由和例子。",
    "transcript": "To begin with, artificial intelligence is a topic that touches almost everyone. AI tools can remove repetitive work and help experts spot patterns they would otherwise miss. What strikes me most is the concrete side of it: a hospital found that a screening model helped radiologists prioritise scans, yet it underperformed on images from a different machine. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, the same systems can reproduce the biases in their training data and make confident mistakes. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, the useful question is who is responsible when a recommendation is wrong.",
    "wordCount": 131,
    "durationSeconds": 59,
    "overallBand": 7,
    "bandLabel": "TOEFL 26/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around artificial intelligence",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕人工智能组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-030",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that universities do more than deliver knowledge: they teach people to question evidence and work with others? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意大学不仅传授知识，还教人质疑证据并与他人合作？给出理由和例子。",
    "transcript": "Let me start with what I find most compelling about university education. Universities do more than deliver knowledge: they teach people to question evidence and work with others. The evidence is not only statistical but human: an employer interviewed by a careers service said she valued lab work and group projects more than lecture attendance. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, critics ask why students should pay large fees when much of the same material is available online. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes the debate is really about what a degree should certify: knowledge, skills or the opportunity to build a network. That is why I come down cautiously in favour.",
    "wordCount": 148,
    "durationSeconds": 64,
    "overallBand": 7.5,
    "bandLabel": "TOEFL 28/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around university education",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕大学教育组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-031",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that reliable buses and trains move far more people per metre of road than private cars do? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意每米道路上的可靠公交和铁路运送的人远多于私家车？给出理由和例子。",
    "transcript": "Um, I want to talk about public transport. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think public transport is good and we should do more.",
    "wordCount": 75,
    "durationSeconds": 38,
    "overallBand": 5.5,
    "bandLabel": "TOEFL 18/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about public transport",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于公共交通的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-032",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that small changes in diet, such as eating more vegetables and drinking water instead of soda, produce measurable health gains? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意饮食的小改变，例如多吃蔬菜、用水代替汽水，会带来可测量的健康收益？给出理由和例子。",
    "transcript": "I'd like to talk about healthy eating. First, I think small changes in diet, such as eating more vegetables and drinking water instead of soda, produce measurable health gains. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 95,
    "durationSeconds": 46,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about healthy eating",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于健康饮食的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-033",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that online learning makes courses available to people who cannot move to a campus or attend at a fixed hour? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意在线学习让无法搬到校园或按时上课的人也能获得课程？给出理由和例子。",
    "transcript": "I'd like to discuss online learning, which I find quite interesting. On the one hand, online learning makes courses available to people who cannot move to a campus or attend at a fixed hour. For instance, one university reported that short weekly quizzes doubled the share of students who finished an online course, while long video lectures did not. That suggests the benefits are practical, not just theoretical. On the other hand, completion rates are often low, and discussion is harder without face-to-face contact. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the evidence suggests the medium matters less than the design of the tasks and the support around them.",
    "wordCount": 127,
    "durationSeconds": 59,
    "overallBand": 6.5,
    "bandLabel": "TOEFL 24/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about online learning",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于在线学习的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-034",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that tourism creates jobs in places with few other industries and gives communities a reason to protect their heritage? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意旅游业在缺少其他产业的地方创造就业，并让社区有理由保护自己的遗产？给出理由和例子。",
    "transcript": "To begin with, tourism is a topic that touches almost everyone. Tourism creates jobs in places with few other industries and gives communities a reason to protect their heritage. What strikes me most is the concrete side of it: a coastal town that limited holiday rentals for one season reported higher rents for residents but fewer jobs for cleaners and waiters. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, in popular cities, short-term rentals push up housing costs and crowded streets reduce residents' quality of life. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, the aim should be not to stop tourism but to decide who pays for it and who gains.",
    "wordCount": 144,
    "durationSeconds": 65,
    "overallBand": 7,
    "bandLabel": "TOEFL 26/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around tourism",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕旅游业组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-035",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that space research has produced practical tools, from weather forecasting to navigation and lightweight materials? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意太空研究产生了实用工具，从天气预报到导航和轻质材料？给出理由和例子。",
    "transcript": "Let me start with what I find most compelling about space exploration. Space research has produced practical tools, from weather forecasting to navigation and lightweight materials. The evidence is not only statistical but human: a satellite programme improved storm warnings for fishing villages, while a crewed mission captured more public attention than any budget line. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, opponents argue that the same money could fund hospitals or clean water on Earth. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes the real disagreement is about how much of a limited budget should go to exploration rather than immediate needs. That is why I come down cautiously in favour.",
    "wordCount": 145,
    "durationSeconds": 63,
    "overallBand": 7.5,
    "bandLabel": "TOEFL 28/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around space exploration",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕太空探索组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-036",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that learning another language improves communication and gives people a way to understand how their own language works? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意学习另一种语言能改善沟通，并让人理解自己的语言如何运作？给出理由和例子。",
    "transcript": "Um, I want to talk about languages. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think languages is good and we should do more.",
    "wordCount": 73,
    "durationSeconds": 37,
    "overallBand": 5.5,
    "bandLabel": "TOEFL 18/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about languages",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于语言的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-037",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that volunteering supplies help that tight budgets cannot pay for and gives the volunteer new skills and relationships? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意志愿服务提供了紧缩预算无法支付的帮助，也让志愿者获得新技能和人际关系？给出理由和例子。",
    "transcript": "I'd like to talk about volunteering. First, I think volunteering supplies help that tight budgets cannot pay for and gives the volunteer new skills and relationships. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 92,
    "durationSeconds": 44,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about volunteering",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于志愿服务的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-038",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that regular sport improves physical fitness and gives young people a structured way to spend their energy? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意规律运动改善身体素质，并给年轻人一个有条理的方式释放精力？给出理由和例子。",
    "transcript": "I'd like to discuss sport, which I find quite interesting. On the one hand, regular sport improves physical fitness and gives young people a structured way to spend their energy. For instance, a youth league that introduced mandatory rest periods and free medical checks saw serious injuries fall without reducing participation. That suggests the benefits are practical, not just theoretical. On the other hand, competitive systems can push children too hard, and injuries are common when training is poorly supervised. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the goal should be lifelong participation, not only the production of a few elite champions.",
    "wordCount": 118,
    "durationSeconds": 55,
    "overallBand": 6.5,
    "bandLabel": "TOEFL 24/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about sport",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于体育的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-039",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that music education improves concentration, memory and the ability to work in a group? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意音乐教育提升专注力、记忆力和团队协作能力？给出理由和例子。",
    "transcript": "To begin with, music is a topic that touches almost everyone. Music education improves concentration, memory and the ability to work in a group. What strikes me most is the concrete side of it: a primary school that kept orchestra lessons during budget cuts reported better attendance, though its test scores were unchanged. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, when budgets are tight, critics see music as a luxury compared with reading and mathematics. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, the debate is about what schools are for: test results or a broader education.",
    "wordCount": 129,
    "durationSeconds": 58,
    "overallBand": 7,
    "bandLabel": "TOEFL 26/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around music",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕音乐组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-040",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that cheap clothing makes fashion accessible to people with modest incomes and supports millions of jobs? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意廉价服装让收入不高的人也能追求时尚，并支撑数百万就业？给出理由和例子。",
    "transcript": "Let me start with what I find most compelling about fast fashion. Cheap clothing makes fashion accessible to people with modest incomes and supports millions of jobs. The evidence is not only statistical but human: after a brand published its supplier list, investigators found that one factory had fired workers who complained about safety. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, the industry uses enormous amounts of water and dye, and many workers are paid poorly in dangerous conditions. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes consumers, companies and governments each bear part of the responsibility, and the cheapest solution is rarely the fairest. That is why I come down cautiously in favour.",
    "wordCount": 147,
    "durationSeconds": 64,
    "overallBand": 7.5,
    "bandLabel": "TOEFL 28/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around fast fashion",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕快时尚组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-041",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that talking openly about mental health encourages people to seek help earlier? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意公开谈论心理健康能鼓励人们更早求助？给出理由和例子。",
    "transcript": "Um, I want to talk about mental health. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think mental health is good and we should do more.",
    "wordCount": 75,
    "durationSeconds": 38,
    "overallBand": 5.5,
    "bandLabel": "TOEFL 18/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about mental health",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于心理健康的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-042",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that reducing food waste saves households money and reduces the water, land and fuel used in production? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意减少食物浪费既为家庭省钱，也减少生产所用的水、土地和燃料？给出理由和例子。",
    "transcript": "I'd like to talk about food waste. First, I think reducing food waste saves households money and reduces the water, land and fuel used in production. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 92,
    "durationSeconds": 44,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about food waste",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于食物浪费的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-043",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that dense cities use land and energy more efficiently and bring jobs, schools and hospitals within reach? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意高密度城市更高效地利用土地和能源，并让工作、学校和医院更易到达？给出理由和例子。",
    "transcript": "I'd like to discuss cities, which I find quite interesting. On the one hand, dense cities use land and energy more efficiently and bring jobs, schools and hospitals within reach. For instance, a city that legalised small apartment buildings saw rents stabilise, while a neighbour with strict zoning saw them double. That suggests the benefits are practical, not just theoretical. On the other hand, rapid growth strains housing, transport and clean water, and the poorest residents are often pushed to the edge. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the choice is between managing growth and pretending it will not happen.",
    "wordCount": 117,
    "durationSeconds": 54,
    "overallBand": 6.5,
    "bandLabel": "TOEFL 24/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about cities",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于城市的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-044",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that reading long texts builds concentration and exposes people to complex arguments that short posts cannot carry? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意阅读长文培养专注力，并让人接触短帖无法承载的复杂论证？给出理由和例子。",
    "transcript": "To begin with, reading is a topic that touches almost everyone. Reading long texts builds concentration and exposes people to complex arguments that short posts cannot carry. What strikes me most is the concrete side of it: a library that extended evening hours saw borrowing rise most among teenagers, who borrowed graphic novels rather than classics. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, supporters of screens reply that audio books and articles on phones reach people who would otherwise read nothing. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, the question is not paper versus screen but whether people are reading attentively at all.",
    "wordCount": 136,
    "durationSeconds": 61,
    "overallBand": 7,
    "bandLabel": "TOEFL 26/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around reading",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕阅读组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-045",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that personal finance education helps people avoid debt and plan for emergencies? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意个人理财教育帮助人们避免债务并为紧急情况做准备？给出理由和例子。",
    "transcript": "Let me start with what I find most compelling about money. Personal finance education helps people avoid debt and plan for emergencies. The evidence is not only statistical but human: a programme that gave matched savings to low-income workers saw them build a buffer, while a lecture-only course had no effect. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, critics argue that advice is powerless when wages are low and housing costs high. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes knowledge helps, but structure and income decide whether it can be used. That is why I come down cautiously in favour.",
    "wordCount": 136,
    "durationSeconds": 59,
    "overallBand": 7.5,
    "bandLabel": "TOEFL 28/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around money",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕金钱组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-046",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that family relationships provide support that is hard to replace, especially in illness or financial difficulty? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意家庭关系提供了难以替代的支持，尤其在生病或经济困难时？给出理由和例子。",
    "transcript": "Um, I want to talk about family. I think it is very important, you know, because it helps many people. For example, in my town I saw that it made a difference for some families. Um, and maybe there is a problem too, because sometimes it costs a lot of money. But I think we can solve it with better rules. So, yeah, I think family is good and we should do more.",
    "wordCount": 73,
    "durationSeconds": 37,
    "overallBand": 5.5,
    "bandLabel": "TOEFL 18/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Speech is understandable but marked by long pauses, fillers and repetition; ideas are linked mainly with \"and\" and \"but\".",
        "commentZh": "表达可以理解，但有较长停顿、填充词和重复，观点主要靠 and 和 but 连接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5,
        "comment": "Vocabulary is basic and often repeated; several words are used imprecisely.",
        "commentZh": "词汇基础且重复较多，有几个词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Simple forms are mostly correct, but complex sentences break down and tense errors appear.",
        "commentZh": "简单句式基本正确，但复杂句会出错，时态错误也出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: limited stress and intonation variety would probably make some words hard to follow.",
        "commentZh": "据文本估计：重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about family",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于家庭的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-047",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that workplace technology can remove tedious tasks and free employees for judgement and creativity? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意工作科技能取代乏味任务，让员工腾出时间做判断和创造？给出理由和例子。",
    "transcript": "I'd like to talk about technology at work. First, I think workplace technology can remove tedious tasks and free employees for judgement and creativity. For example, I read about a place where it really helped people in their daily life. Second, it can also bring other benefits, I think. Of course, some people say it is not always good, because it can cost money and cause problems. I understand this, but I think we can fix it with better rules. So overall, I believe we should use it more carefully.",
    "wordCount": 90,
    "durationSeconds": 43,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas are connected and the response is mostly continuous, though fillers and restarts interrupt some sentences.",
        "commentZh": "观点之间有联系，回答基本连续，但填充词和重起句打断了一些句子。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Everyday vocabulary is adequate, with some collocations right and others invented.",
        "commentZh": "日常词汇够用，一些搭配正确，另一些则是自造的。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Simple sentences are accurate and some complex ones work, though errors are frequent.",
        "commentZh": "简单句准确，部分复杂句可用，但错误频繁。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: generally intelligible, with L1 influence in stress and some consonant sounds.",
        "commentZh": "据文本估计：总体可懂，但重音和部分辅音受母语影响。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about technology at work",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于工作科技的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-048",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that a free press holds governments and companies accountable by publishing evidence they would prefer to hide? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意自由媒体通过公布政府和企业不愿公开的证据来追究其责任？给出理由和例子。",
    "transcript": "I'd like to discuss media, which I find quite interesting. On the one hand, a free press holds governments and companies accountable by publishing evidence they would prefer to hide. For instance, after a local paper closed, a study found residents paid more in municipal borrowing costs, because officials faced less scrutiny. That suggests the benefits are practical, not just theoretical. On the other hand, advertising pressure, ownership concentration and speed can all distort coverage. This is a fair concern, but it seems to me a question of design rather than a reason to stop. In the end, the question is how to fund careful reporting when attention is abundant but paid subscribers are few.",
    "wordCount": 115,
    "durationSeconds": 53,
    "overallBand": 6.5,
    "bandLabel": "TOEFL 24/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The response flows with some hesitation; a range of linking words is used, though not always accurately.",
        "commentZh": "回答较为流畅，有少量犹豫，使用了多种连接词，但并非都准确。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "A fair range of vocabulary is used, including some topic-specific terms, with occasional imprecision.",
        "commentZh": "使用了相当多样的词汇，包括一些主题词，偶尔不够准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A mix of simple and complex structures is attempted; errors rarely block meaning.",
        "commentZh": "尝试了简单句与复杂句的混合，错误很少影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: mostly intelligible with some misplaced stress; intonation is developing.",
        "commentZh": "据文本估计：大体可懂，个别重音位置有误，语调仍在发展。"
      }
    ],
    "strengths": [
      "Willingness to develop the answer about media",
      "A relevant example is included",
      "The main idea is understandable"
    ],
    "strengthsZh": [
      "愿意展开关于媒体的回答",
      "包含相关例子",
      "主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with short pauses",
      "Use more topic vocabulary instead of general words",
      "Check verb tenses in complex sentences"
    ],
    "improvementsZh": [
      "用短暂停顿代替填充词",
      "多用主题词汇而非泛词",
      "检查复杂句中的动词时态"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-049",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that sleep repairs the body and consolidates memories, so short sleep harms both health and learning? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意睡眠修复身体并巩固记忆，因此睡眠不足损害健康和学习？给出理由和例子。",
    "transcript": "To begin with, sleep is a topic that touches almost everyone. Sleep repairs the body and consolidates memories, so short sleep harms both health and learning. What strikes me most is the concrete side of it: a school that moved its start time an hour later saw attendance and grades rise, while bus schedules had to change. That example shows that the debate is not only about theory but about how people actually spend their time and money. That said, many people cut sleep because work, family and screens demand the hours, and advice alone does not create more time. I take that seriously, yet I would reply that a well-designed policy can keep the benefits while limiting the risks. All things considered, treating sleep as a personal choice ignores the schedules that employers and schools set.",
    "wordCount": 138,
    "durationSeconds": 62,
    "overallBand": 7,
    "bandLabel": "TOEFL 26/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Speech is largely fluent with natural self-correction and clear signposting between ideas.",
        "commentZh": "表达大体流利，能自然自我纠正，观点之间有清晰的路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Topic-specific and less common vocabulary is used flexibly, including paraphrase when a word is missing.",
        "commentZh": "能灵活使用主题词和较不常见的词汇，缺词时会换一种说法。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A wide range of structures is used with good accuracy; slips are occasional.",
        "commentZh": "句式多样且准确度较高，偶尔有失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: clear chunking and stress would likely make the response easy to follow.",
        "commentZh": "据文本估计：清晰的意群和重音应使回答容易听懂。"
      }
    ],
    "strengths": [
      "Clear organisation around sleep",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕睡眠组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  },
  {
    "id": "mss-050",
    "test": "TOEFL",
    "part": "Independent Speaking",
    "prompt": "Independent speaking: Do you agree that strong friendships improve well-being and even physical health, especially in difficult periods? Give reasons and examples.",
    "promptZh": "独立口语：你是否同意牢固的友谊改善幸福感甚至身体健康，尤其在困难时期？给出理由和例子。",
    "transcript": "Let me start with what I find most compelling about friendship. Strong friendships improve well-being and even physical health, especially in difficult periods. The evidence is not only statistical but human: a study of older adults found that those with a few close friends recovered faster from surgery than those with many casual contacts. In other words, the effects show up in ordinary decisions, which is exactly where a policy should be judged. Having said that, social networks can become narrow or exhausting, and quantity is not quality. A naive supporter would dismiss this; I would rather treat it as a design constraint. If we measure who gains and who pays, the answer becomes maintaining friendship takes time and effort, which is exactly what modern schedules make scarce. That is why I come down cautiously in favour.",
    "wordCount": 138,
    "durationSeconds": 60,
    "overallBand": 7.5,
    "bandLabel": "TOEFL 28/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "Ideas flow smoothly and are organised logically; only minor hesitation appears under pressure.",
        "commentZh": "观点流畅、组织有逻辑，只有在压力下才有轻微犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Precise, idiomatic vocabulary is used with control, including collocation and effective paraphrase.",
        "commentZh": "能精准、地道且有控制地使用词汇，包括搭配和有效的改述。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex and varied structures are handled accurately; rare errors do not impede understanding.",
        "commentZh": "能准确处理复杂多样的句式，极少错误不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: varied sentence stress and clear chunking would likely support effortless comprehension.",
        "commentZh": "据文本估计：多变的句子重音和清晰意群应让人轻松理解。"
      }
    ],
    "strengths": [
      "Clear organisation around friendship",
      "Effective use of a concrete example",
      "Varied sentence linking"
    ],
    "strengthsZh": [
      "围绕友谊组织清晰",
      "有效使用具体例子",
      "句子连接方式多样"
    ],
    "improvements": [
      "Reduce the one long sentence in the middle",
      "Add a precise number or source",
      "Finish with a shorter conclusion"
    ],
    "improvementsZh": [
      "缩短中间那句过长的句子",
      "补充准确数字或来源",
      "用更简短的结论收尾"
    ],
    "tips": [
      "Record yourself and count the fillers in one minute.",
      "Answer with point-example-link in each turn.",
      "Learn five collocations on this topic and use them once."
    ],
    "tipsZh": [
      "录下自己的回答，数一数一分钟内的填充词。",
      "每轮回答都用“观点—例子—联系”的结构。",
      "学习五个本主题的搭配并各用一次。"
    ]
  }
];

export const megaSpeakingScores: SpeakingScoreSample[] = [...megaSpeakingScoresBase, ...megaSpeakingScores2, ...megaSpeakingScores3];

export const getSpeakingScoreById = (id: string): SpeakingScoreSample | undefined =>
  megaSpeakingScores.find((sample) => sample.id === id);

export const MEGA_SPEAKING_SCORES_VERSION = '1.0.0';
export const MEGA_SPEAKING_SCORES_STATS = {
  samples: megaSpeakingScores.length,
  ielts: megaSpeakingScores.filter((s) => s.test === 'IELTS').length,
  toefl: megaSpeakingScores.filter((s) => s.test === 'TOEFL').length,
  averageBand: Math.round((megaSpeakingScores.reduce((n, s) => n + s.overallBand, 0) / megaSpeakingScores.length) * 10) / 10,
};
