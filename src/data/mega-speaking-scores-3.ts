// Content workstream A (v7.1.51): 100 additional IELTS/TOEFL speaking samples
// with transcript-estimated pronunciation feedback, bilingual criteria comments,
// strengths, improvements and practice tips.
import type { SpeakingScoreSample } from './mega-speaking-scores';

export interface SpeakingScoreSampleV3 extends SpeakingScoreSample {
  pronunciationEstimated: boolean;
  topic: string;
  topicZh: string;
}

export const megaSpeakingScores3: SpeakingScoreSampleV3[] = [
  {
    "id": "mss3-001",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you use your local library? Why or why not?",
    "promptZh": "你会去社区图书馆吗？为什么？",
    "transcript": "Yes, I go to the library near my flat about twice a month, usually on Saturday mornings. I like it because the reading room is quiet and there is a big window facing the park, which makes it a nice place to work. I often borrow travel guides and sometimes novels, though I have to admit I return them late more often than I should. The staff are friendly and they helped me find a book about starting a small business. One thing I would change is the opening hours, because it closes at five on Sundays, which is early for people who work all week. I just wish it opened later in the evening. Overall, it is still one of my favourite places in the neighbourhood.",
    "wordCount": 127,
    "durationSeconds": 59,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response on local libraries is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于社区图书馆的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Vocabulary on local libraries is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于社区图书馆的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex sentences about local libraries is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于社区图书馆的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: pronunciation of local libraries vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：社区图书馆相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on local libraries with a clear overall structure",
      "Supports the view on local libraries with relevant detail",
      "Uses connecting words to guide the listener through local libraries"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于社区图书馆的回答",
      "用相关细节支撑关于社区图书馆的观点",
      "使用连接词引导听者理解社区图书馆"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining local libraries",
      "Use more precise vocabulary about local libraries instead of general words",
      "Work on complex clauses so ideas about local libraries stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释社区图书馆时减少重复的句子开头",
      "多用与社区图书馆相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达社区图书馆的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about local libraries and count the fillers.",
      "Prepare three specific details about local libraries before the next practice.",
      "Learn five collocations on local libraries and use them once."
    ],
    "tipsZh": [
      "录一段关于社区图书馆的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于社区图书馆的具体细节。",
      "学习五个与社区图书馆相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "local libraries",
    "topicZh": "社区图书馆"
  },
  {
    "id": "mss3-002",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you enjoy cooking? Why or why not?",
    "promptZh": "你喜欢做饭吗？为什么？",
    "transcript": "Um, I like cooking, but, you know, I am not very good at it. I usually cook pasta or rice with vegetables because it is cheap and fast. Sometimes I try a recipe from the internet, but it, um, it takes too much time and I make a mess in the kitchen. My mother is a great cook, so when I go home she teaches me some dishes. I think cooking is important because it saves money and it is, like, healthier than eating out every day. But after a long day at work I am too tired, so I often order food. Maybe I should plan my meals better. That is something I want to improve this year. Cooking also makes me feel more independent.",
    "wordCount": 126,
    "durationSeconds": 60,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas about cooking come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "烹饪的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "The speaker has enough everyday words to discuss cooking, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论烹饪，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Basic grammar for discussing cooking is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论烹饪的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around cooking would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕烹饪的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about cooking despite hesitation",
      "A relevant personal example connected to cooking",
      "The main idea about cooking is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论烹饪",
      "包含与烹饪相关的个人例子",
      "关于烹饪的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about cooking",
      "Learn five topic collocations about cooking and use them once each",
      "Check verb tenses and articles in longer sentences about cooking"
    ],
    "improvementsZh": [
      "谈论烹饪时用短暂停顿代替填充词",
      "学习五个与烹饪相关的搭配并各用一次",
      "检查谈论烹饪的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about cooking and count the fillers.",
      "Prepare three specific details about cooking before the next practice.",
      "Learn five collocations on cooking and use them once."
    ],
    "tipsZh": [
      "录一段关于烹饪的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于烹饪的具体细节。",
      "学习五个与烹饪相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "cooking",
    "topicZh": "烹饪"
  },
  {
    "id": "mss3-003",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "What do you usually do during the first hour after waking up?",
    "promptZh": "你醒来后的第一个小时通常做些什么？",
    "transcript": "After my alarm goes off, the first thing I do is open the curtains and drink a glass of water, because I find it helps me wake up properly. Then I make a cup of coffee and spend about ten minutes reading the news on my phone, although I know I should probably read a book instead. On weekdays I go for a short run around the park before breakfast, but at weekends I take things much more slowly and usually cook pancakes with my sister. I have noticed that if I look at my phone immediately, I feel rushed for the rest of the morning, so I have started leaving it on the kitchen table until I have eaten. It is a small habit, but it makes a real difference to my mood.",
    "wordCount": 134,
    "durationSeconds": 61,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "The speaker discusses morning routines at length with natural pacing and effective signposting.",
        "commentZh": "说话者能自然地长篇谈论早晨习惯，节奏自然且过渡清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Lexical choices around morning routines are specific and expressive, with only one or two slightly awkward phrases.",
        "commentZh": "围绕早晨习惯的选词具体而富有表现力，只有一两处措辞略显别扭。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Grammar in the answer on morning routines is flexible and mostly accurate, including conditionals and relative clauses.",
        "commentZh": "关于早晨习惯的语法灵活且大体准确，包括条件句和关系从句。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: the speaker communicates morning routines clearly, using varied stress to highlight key points.",
        "commentZh": "据文本估计：说话者能清楚表达早晨习惯，并用重音变化突出要点。"
      }
    ],
    "strengths": [
      "Develops ideas about morning routines fluently and at length",
      "Uses topic-specific vocabulary about morning routines with good control",
      "Links ideas on morning routines with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于早晨习惯的观点",
      "对早晨习惯相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于早晨习惯的观点"
    ],
    "improvements": [
      "Develop the counter-argument around morning routines more fully",
      "Avoid overusing one discourse marker when discussing morning routines",
      "Fine-tune word stress and intonation on key terms about morning routines"
    ],
    "improvementsZh": [
      "更充分地展开关于早晨习惯的反方观点",
      "讨论早晨习惯时避免过度使用同一个话语标记",
      "微调早晨习惯关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about morning routines and mark every repeated word.",
      "Practise linking two contrasting ideas about morning routines with a concession phrase.",
      "Learn five collocations on morning routines and use them once."
    ],
    "tipsZh": [
      "录一段关于早晨习惯的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于早晨习惯的两个对立观点。",
      "学习五个与早晨习惯相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "morning routines",
    "topicZh": "早晨习惯"
  },
  {
    "id": "mss3-004",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you prefer taking the bus or the underground?",
    "promptZh": "你更喜欢坐公交车还是地铁？",
    "transcript": "I usually take the underground to work because it is faster and I do not have to worry about traffic. The bus is cheaper and I can see the city from the window, but it gets stuck in the morning rush hour, so sometimes twenty minutes becomes fifty minutes. I also like the tram, which is clean and quiet, but there are only two lines near my home. If the weather is nice, I sometimes walk to the station instead of taking the bus, because it is only fifteen minutes. The main problem with public transport here is that the trains are crowded at about eight o'clock, and I often cannot find a seat. Still, I would rather take the train than drive.",
    "wordCount": 123,
    "durationSeconds": 58,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "There is a clear line of thought about public transport, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于公共交通的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Word choice for public transport is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于公共交通的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Control of grammar on public transport is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对公共交通的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: key words on public transport are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：公共交通的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on public transport with a clear overall structure",
      "Supports the view on public transport with relevant detail",
      "Uses connecting words to guide the listener through public transport"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于公共交通的回答",
      "用相关细节支撑关于公共交通的观点",
      "使用连接词引导听者理解公共交通"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining public transport",
      "Use more precise vocabulary about public transport instead of general words",
      "Work on complex clauses so ideas about public transport stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释公共交通时减少重复的句子开头",
      "多用与公共交通相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达公共交通的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about public transport and count the fillers.",
      "Prepare three specific details about public transport before the next practice.",
      "Learn five collocations on public transport and use them once."
    ],
    "tipsZh": [
      "录一段关于公共交通的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于公共交通的具体细节。",
      "学习五个与公共交通相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "public transport",
    "topicZh": "公共交通"
  },
  {
    "id": "mss3-005",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you like taking photos? Why or why not?",
    "promptZh": "你喜欢拍照吗？为什么？",
    "transcript": "Um, yes, I like taking photos, you know, with my phone. I take photos of my friends and my cat and sometimes the food when I go to a restaurant. I am not good at it, because, um, my hands are shaking sometimes and the picture is not clear. But I think it is important to keep memories, so I take a lot of photos and save them in my phone. My friend has a big camera and he says the light is important, but I do not understand all the settings. Maybe one day I will learn, but now I just point and click. It is fun. Sometimes I look at the old photos and I feel happy. I want to remember my trips when I am older.",
    "wordCount": 129,
    "durationSeconds": 63,
    "overallBand": 5,
    "bandLabel": "IELTS Band 5.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 4.5,
        "comment": "The answer on taking photos is understandable, but long pauses, fillers and repetition break the flow.",
        "commentZh": "关于拍照的回答可以理解，但较长停顿、填充词和重复打断了流畅度。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5,
        "comment": "Vocabulary for taking photos is basic and repetitive, with several general words used where a more precise term is needed.",
        "commentZh": "谈论拍照的词汇基础且重复，一些泛词本可以用更准确的词替代。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5,
        "comment": "Simple sentence forms about taking photos are mostly correct, but complex clauses break down and tense errors recur.",
        "commentZh": "关于拍照的简单句大体正确，但复杂从句会出错，时态错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: stress and intonation on taking photos are limited, so some words would probably be hard to follow.",
        "commentZh": "据文本估计：谈论拍照时的重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about taking photos despite hesitation",
      "A relevant personal example connected to taking photos",
      "The main idea about taking photos is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论拍照",
      "包含与拍照相关的个人例子",
      "关于拍照的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about taking photos",
      "Learn five topic collocations about taking photos and use them once each",
      "Check verb tenses and articles in longer sentences about taking photos"
    ],
    "improvementsZh": [
      "谈论拍照时用短暂停顿代替填充词",
      "学习五个与拍照相关的搭配并各用一次",
      "检查谈论拍照的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about taking photos and count the fillers.",
      "Prepare three specific details about taking photos before the next practice.",
      "Learn five collocations on taking photos and use them once."
    ],
    "tipsZh": [
      "录一段关于拍照的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于拍照的具体细节。",
      "学习五个与拍照相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "taking photos",
    "topicZh": "拍照"
  },
  {
    "id": "mss3-006",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "How do you feel about rainy days?",
    "promptZh": "你如何看待下雨天？",
    "transcript": "To be honest, I have grown quite fond of rainy days, as long as I do not have to cycle to work in the middle of a downpour. I love the sound of rain on the windows and the way the streets smell afterwards, and I often use the excuse to stay indoors with a cup of tea and a long book. When I was a child, though, rain annoyed me because it meant we could not play football in the yard. These days I see it differently: a rainy afternoon feels like permission to slow down, and the city looks calmer and greener. The only thing I really dislike is getting my shoes soaked, so I keep a pair of boots by the door.",
    "wordCount": 125,
    "durationSeconds": 56,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "Ideas about rainy days develop in a logical sequence, and the speaker rarely pauses in the wrong place.",
        "commentZh": "下雨天的观点按逻辑顺序展开，说话者很少在不恰当处停顿。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "A varied range of words and idioms related to rainy days is used mostly accurately and appropriately.",
        "commentZh": "与下雨天相关的词汇和习语丰富多样，使用大体准确得体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "The speaker controls different sentence patterns on rainy days well and makes very few grammatical errors.",
        "commentZh": "说话者很好地掌握了谈论下雨天的不同句式，语法错误很少。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: pronunciation of rainy days terms is accurate, with generally natural intonation and linking.",
        "commentZh": "据文本估计：下雨天相关术语发音准确，语调和连读总体自然。"
      }
    ],
    "strengths": [
      "Develops ideas about rainy days fluently and at length",
      "Uses topic-specific vocabulary about rainy days with good control",
      "Links ideas on rainy days with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于下雨天的观点",
      "对下雨天相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于下雨天的观点"
    ],
    "improvements": [
      "Develop the counter-argument around rainy days more fully",
      "Avoid overusing one discourse marker when discussing rainy days",
      "Fine-tune word stress and intonation on key terms about rainy days"
    ],
    "improvementsZh": [
      "更充分地展开关于下雨天的反方观点",
      "讨论下雨天时避免过度使用同一个话语标记",
      "微调下雨天关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about rainy days and mark every repeated word.",
      "Practise linking two contrasting ideas about rainy days with a concession phrase.",
      "Learn five collocations on rainy days and use them once."
    ],
    "tipsZh": [
      "录一段关于下雨天的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于下雨天的两个对立观点。",
      "学习五个与下雨天相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "rainy days",
    "topicZh": "下雨天"
  },
  {
    "id": "mss3-007",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Which mobile app do you use most often, and why?",
    "promptZh": "你最常用哪个手机应用？为什么？",
    "transcript": "Probably the app I use most is a map app, because I travel around the city a lot and I get lost very easily. I use it to check buses and trains, and also to find small restaurants that are not too expensive. At night I sometimes use a fitness app to count my steps, although I do not always believe the numbers. I also spend too much time on a video app before bed, and I know it is a bad habit because I stay up late watching short clips. I tried to set a time limit once, but I turned the warning off after two days. Maybe I should delete it for a week and see what happens.",
    "wordCount": 120,
    "durationSeconds": 57,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The speaker sustains the answer on mobile apps well, using basic discourse markers but occasionally losing momentum.",
        "commentZh": "说话者能较好地持续谈论手机应用，会使用基础话语标记，但偶尔失去节奏。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "There is some topic vocabulary about mobile apps and occasional less common expressions, but repetition still appears.",
        "commentZh": "谈及手机应用时有一些主题词汇和少量较不常见的表达，但重复仍然存在。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "The speaker attempts complex structures about mobile apps with partial success and a few recurring errors.",
        "commentZh": "说话者尝试使用关于手机应用的复杂结构，部分成功，但有些错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: the message about mobile apps is easy to follow, but rhythm and emphasis are somewhat even.",
        "commentZh": "据文本估计：关于手机应用的信息容易跟上，但节奏和强调略显平均。"
      }
    ],
    "strengths": [
      "Sustains the answer on mobile apps with a clear overall structure",
      "Supports the view on mobile apps with relevant detail",
      "Uses connecting words to guide the listener through mobile apps"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于手机应用的回答",
      "用相关细节支撑关于手机应用的观点",
      "使用连接词引导听者理解手机应用"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining mobile apps",
      "Use more precise vocabulary about mobile apps instead of general words",
      "Work on complex clauses so ideas about mobile apps stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释手机应用时减少重复的句子开头",
      "多用与手机应用相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达手机应用的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about mobile apps and count the fillers.",
      "Prepare three specific details about mobile apps before the next practice.",
      "Learn five collocations on mobile apps and use them once."
    ],
    "tipsZh": [
      "录一段关于手机应用的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于手机应用的具体细节。",
      "学习五个与手机应用相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "mobile apps",
    "topicZh": "手机应用"
  },
  {
    "id": "mss3-008",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you prefer typing or writing by hand?",
    "promptZh": "你更喜欢打字还是手写？",
    "transcript": "Um, I think typing is faster for me, you know, because I type every day at work. But I also like writing by hand, especially in a notebook, because I remember things better when I write them. At school we had to write everything by hand, so my handwriting is, um, quite okay but not beautiful. Now I use my laptop for reports and my notebook for shopping lists and ideas. Sometimes my hand hurts if I write too long, but that is not a big problem. I think both are useful, and, uh, it depends on what I am doing. For a letter to a friend, I would choose a pen. I also like to use different coloured pens for different ideas.",
    "wordCount": 123,
    "durationSeconds": 59,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "The response about handwriting keeps going, but uneven pacing and simple linking words limit coherence.",
        "commentZh": "关于手写的回答能持续下去，但节奏不均且连接词单一，限制了连贯性。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "The answer on handwriting relies on common words, and a few topic-specific terms are used inaccurately.",
        "commentZh": "关于手写的回答依赖常见词，少数主题词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Grammar around handwriting is limited to familiar patterns, with noticeable mistakes in tense and word order.",
        "commentZh": "围绕手写的语法局限于熟悉句型，时态和语序有明显错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: pronunciation of key terms on handwriting may cause listeners to ask for repetition.",
        "commentZh": "据文本估计：手写关键术语的发音可能让听者要求重复。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about handwriting despite hesitation",
      "A relevant personal example connected to handwriting",
      "The main idea about handwriting is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论手写",
      "包含与手写相关的个人例子",
      "关于手写的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about handwriting",
      "Learn five topic collocations about handwriting and use them once each",
      "Check verb tenses and articles in longer sentences about handwriting"
    ],
    "improvementsZh": [
      "谈论手写时用短暂停顿代替填充词",
      "学习五个与手写相关的搭配并各用一次",
      "检查谈论手写的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about handwriting and count the fillers.",
      "Prepare three specific details about handwriting before the next practice.",
      "Learn five collocations on handwriting and use them once."
    ],
    "tipsZh": [
      "录一段关于手写的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于手写的具体细节。",
      "学习五个与手写相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "handwriting",
    "topicZh": "手写"
  },
  {
    "id": "mss3-009",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you listen to music while you study or work?",
    "promptZh": "你学习或工作时会听音乐吗？",
    "transcript": "It depends on what kind of task I am doing. If I am answering emails or tidying up spreadsheets, I usually put on instrumental music, because lyrics distract me when I need to read carefully. When I am writing something creative, I prefer complete silence or the low hum of a café, since any melody tends to pull my attention away. I used to study with loud pop songs all through university, and looking back I have no idea how I remembered anything at all. Nowadays I make a short playlist at the start of the afternoon and let it run without choosing new songs, which stops me from touching my phone every five minutes. Music definitely lifts my mood, even if it does not always help my concentration.",
    "wordCount": 129,
    "durationSeconds": 59,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "The answer on music while working flows smoothly, with only occasional hesitation and well-chosen linking words.",
        "commentZh": "关于工作时听音乐的回答流畅，只有偶尔犹豫，连接词使用得当。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "The speaker uses precise vocabulary for music while working, including natural collocations and only occasional repetition.",
        "commentZh": "说话者谈论工作时听音乐时用词准确，搭配自然，只有偶尔重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "A range of complex structures about music while working is used accurately, with only minor slips that do not affect meaning.",
        "commentZh": "关于工作时听音乐的多种复杂结构使用准确，只有不影响意思的小失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: clear stress and chunking around music while working would make the answer easy to follow.",
        "commentZh": "据文本估计：围绕工作时听音乐的重音和意群清晰，回答应容易跟上。"
      }
    ],
    "strengths": [
      "Develops ideas about music while working fluently and at length",
      "Uses topic-specific vocabulary about music while working with good control",
      "Links ideas on music while working with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于工作时听音乐的观点",
      "对工作时听音乐相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于工作时听音乐的观点"
    ],
    "improvements": [
      "Develop the counter-argument around music while working more fully",
      "Avoid overusing one discourse marker when discussing music while working",
      "Fine-tune word stress and intonation on key terms about music while working"
    ],
    "improvementsZh": [
      "更充分地展开关于工作时听音乐的反方观点",
      "讨论工作时听音乐时避免过度使用同一个话语标记",
      "微调工作时听音乐关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about music while working and mark every repeated word.",
      "Practise linking two contrasting ideas about music while working with a concession phrase.",
      "Learn five collocations on music while working and use them once."
    ],
    "tipsZh": [
      "录一段关于工作时听音乐的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于工作时听音乐的两个对立观点。",
      "学习五个与工作时听音乐相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "music while working",
    "topicZh": "工作时听音乐"
  },
  {
    "id": "mss3-010",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you prefer tea or coffee?",
    "promptZh": "你更喜欢茶还是咖啡？",
    "transcript": "I drink both, but it depends on the time of day. In the morning I need a strong coffee with a little milk to wake up, and if I skip it I feel sleepy until lunchtime. In the afternoon I switch to green tea, because coffee after three o'clock keeps me awake at night. My grandmother always makes tea with ginger and honey when I visit her, and that is probably my favourite drink in winter. I once tried to give up coffee for a month, but I only lasted five days because the smell from the office machine was too tempting. I do not like very sweet drinks, so I rarely add sugar. I suppose I am not very disciplined when it comes to caffeine.",
    "wordCount": 126,
    "durationSeconds": 59,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Ideas about tea and coffee are linked logically, although hesitation and a few repeated phrases interrupt the smoother stretches.",
        "commentZh": "茶与咖啡的观点衔接有逻辑，不过犹豫和少量重复短语打断了较流畅的部分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "The speaker uses a reasonable range of words for tea and coffee, though general terms sometimes replace more exact vocabulary.",
        "commentZh": "说话者为茶与咖啡使用了尚可的词汇范围，不过有时会用泛词替代更准确的词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Grammar for tea and coffee is mostly correct; occasional tense slips and awkward clauses do not obscure meaning.",
        "commentZh": "谈论茶与咖啡的语法大体正确，偶有时态失误和别扭从句，但不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: the speaker is mostly clear on tea and coffee, though some endings and vowel sounds need work.",
        "commentZh": "据文本估计：说话者谈论茶与咖啡时大体清楚，但部分词尾和元音需要改进。"
      }
    ],
    "strengths": [
      "Sustains the answer on tea and coffee with a clear overall structure",
      "Supports the view on tea and coffee with relevant detail",
      "Uses connecting words to guide the listener through tea and coffee"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于茶与咖啡的回答",
      "用相关细节支撑关于茶与咖啡的观点",
      "使用连接词引导听者理解茶与咖啡"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining tea and coffee",
      "Use more precise vocabulary about tea and coffee instead of general words",
      "Work on complex clauses so ideas about tea and coffee stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释茶与咖啡时减少重复的句子开头",
      "多用与茶与咖啡相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达茶与咖啡的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about tea and coffee and count the fillers.",
      "Prepare three specific details about tea and coffee before the next practice.",
      "Learn five collocations on tea and coffee and use them once."
    ],
    "tipsZh": [
      "录一段关于茶与咖啡的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于茶与咖啡的具体细节。",
      "学习五个与茶与咖啡相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "tea and coffee",
    "topicZh": "茶与咖啡"
  },
  {
    "id": "mss3-011",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "What makes a good neighbour?",
    "promptZh": "什么样的人算是好邻居？",
    "transcript": "For me, a good neighbour is someone who is considerate rather than constantly sociable. They notice when you might need a hand, whether that is collecting a parcel or moving a heavy piece of furniture, but they do not expect to be invited in for coffee every weekend. I have been fortunate enough to live next door to an elderly couple who keep an eye on the street without being nosy; they will mention a broken gate or an unfamiliar car, and then leave you to get on with your day. Shared spaces also matter enormously. If everyone takes a turn sweeping the steps and respects quiet hours, small irritations never escalate into proper disputes. In short, I value quiet reliability over loud friendliness, because that is what makes a street feel safe and easy to live in.",
    "wordCount": 138,
    "durationSeconds": 61,
    "overallBand": 8,
    "bandLabel": "IELTS Band 8.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "The speaker sustains a polished, coherent discussion of good neighbours from start to finish.",
        "commentZh": "说话者从头到尾对好邻居进行了流畅而有条理的论述。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Lexical resource on good neighbours is sophisticated yet natural, and any paraphrase sounds effortless.",
        "commentZh": "关于好邻居的词汇既高级又自然，任何转述都显得毫不费力。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8,
        "comment": "Complex forms on good neighbours, including concession and inversion, are handled with precision and flexibility.",
        "commentZh": "关于好邻居的复杂形式，包括让步和倒装，处理得精准而灵活。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8.5,
        "comment": "Estimated from the transcript: pronunciation of good neighbours vocabulary is precise and the delivery would be easy to follow throughout.",
        "commentZh": "据文本估计：好邻居相关词汇发音精准，整段表达应始终容易跟上。"
      }
    ],
    "strengths": [
      "Discusses good neighbours with confidence and a natural speaking style",
      "Uses precise, varied vocabulary about good neighbours without sounding rehearsed",
      "Organises complex ideas about good neighbours effortlessly for the listener"
    ],
    "strengthsZh": [
      "以自信自然的表达风格讨论好邻居",
      "关于好邻居的词汇精准多样，且不显背诵",
      "能毫不费力地为听者组织关于好邻居的复杂观点"
    ],
    "improvements": [
      "Add one more concrete example about good neighbours to balance the abstract points",
      "Keep the closing point on good neighbours as tight as the opening",
      "Vary register slightly to make the discussion of good neighbours even more engaging"
    ],
    "improvementsZh": [
      "为好邻居再补一个具体例子，以平衡抽象论述",
      "让关于好邻居的结尾与开头一样紧凑",
      "略微调整语体，让关于好邻居的讨论更有吸引力"
    ],
    "tips": [
      "Record a two-minute answer about good neighbours and mark every repeated word.",
      "Practise linking two contrasting ideas about good neighbours with a concession phrase.",
      "Learn five collocations on good neighbours and use them once."
    ],
    "tipsZh": [
      "录一段关于好邻居的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于好邻居的两个对立观点。",
      "学习五个与好邻居相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "good neighbours",
    "topicZh": "好邻居"
  },
  {
    "id": "mss3-012",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "What do you usually do at the weekend?",
    "promptZh": "你周末通常做什么？",
    "transcript": "Um, at the weekend I usually stay at home in the morning, you know, because I am tired from work. I clean my room and maybe cook lunch with my sister. In the afternoon I sometimes meet my friends and we go to a café or walk in the park. If the weather is bad, we watch a film at my flat and order pizza. On Sunday evening I prepare my clothes and my bag for Monday, because I do not want to be in a hurry. I do not do anything special, but I like it because I can relax and do things I like. Sometimes I go to visit my parents if I have time. Sometimes I just stay at home and watch a series.",
    "wordCount": 127,
    "durationSeconds": 61,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "The response about weekends keeps going, but uneven pacing and simple linking words limit coherence.",
        "commentZh": "关于周末的回答能持续下去，但节奏不均且连接词单一，限制了连贯性。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "The answer on weekends relies on common words, and a few topic-specific terms are used inaccurately.",
        "commentZh": "关于周末的回答依赖常见词，少数主题词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Grammar around weekends is limited to familiar patterns, with noticeable mistakes in tense and word order.",
        "commentZh": "围绕周末的语法局限于熟悉句型，时态和语序有明显错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: pronunciation of key terms on weekends may cause listeners to ask for repetition.",
        "commentZh": "据文本估计：周末关键术语的发音可能让听者要求重复。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about weekends despite hesitation",
      "A relevant personal example connected to weekends",
      "The main idea about weekends is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论周末",
      "包含与周末相关的个人例子",
      "关于周末的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about weekends",
      "Learn five topic collocations about weekends and use them once each",
      "Check verb tenses and articles in longer sentences about weekends"
    ],
    "improvementsZh": [
      "谈论周末时用短暂停顿代替填充词",
      "学习五个与周末相关的搭配并各用一次",
      "检查谈论周末的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about weekends and count the fillers.",
      "Prepare three specific details about weekends before the next practice.",
      "Learn five collocations on weekends and use them once."
    ],
    "tipsZh": [
      "录一段关于周末的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于周末的具体细节。",
      "学习五个与周末相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "weekends",
    "topicZh": "周末"
  },
  {
    "id": "mss3-013",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you like having plants at home?",
    "promptZh": "你喜欢在家里养植物吗？",
    "transcript": "I do, although I have killed more plants than I care to admit. My flat does not get much direct sunlight, so I stick to things that survive in shade, like a snake plant and a few herbs on the kitchen windowsill. I like having something green to look at while I am having breakfast, and watering them has become a small ritual at the end of the day. Mint is the only thing I have managed to grow well enough to actually cook with, and I use it in salads and tea. I would love a balcony one day so I could grow tomatoes, but for now my little collection of pots is enough. They make the rooms feel warmer and less bare.",
    "wordCount": 124,
    "durationSeconds": 58,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response on house plants is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于室内植物的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Vocabulary on house plants is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于室内植物的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex sentences about house plants is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于室内植物的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: pronunciation of house plants vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：室内植物相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on house plants with a clear overall structure",
      "Supports the view on house plants with relevant detail",
      "Uses connecting words to guide the listener through house plants"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于室内植物的回答",
      "用相关细节支撑关于室内植物的观点",
      "使用连接词引导听者理解室内植物"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining house plants",
      "Use more precise vocabulary about house plants instead of general words",
      "Work on complex clauses so ideas about house plants stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释室内植物时减少重复的句子开头",
      "多用与室内植物相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达室内植物的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about house plants and count the fillers.",
      "Prepare three specific details about house plants before the next practice.",
      "Learn five collocations on house plants and use them once."
    ],
    "tipsZh": [
      "录一段关于室内植物的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于室内植物的具体细节。",
      "学习五个与室内植物相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "house plants",
    "topicZh": "室内植物"
  },
  {
    "id": "mss3-014",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you prefer shopping in a supermarket or at small local shops?",
    "promptZh": "你更喜欢在超市购物还是在本地小店购物？",
    "transcript": "I tend to do my main shop at a supermarket because it is convenient and I can carry everything home in one trip, but I make an effort to buy fresh bread and vegetables from the small shops on my street. The owners know what is good that week, and they often suggest recipes when I look unsure. The prices are a little higher, so I cannot afford to buy everything locally, but I would rather spend a bit more on tomatoes that actually taste of tomatoes. Supermarkets are efficient, yet they can be quite impersonal, and I always end up buying things I did not plan to buy. Splitting my shopping between the two seems like a reasonable compromise.",
    "wordCount": 120,
    "durationSeconds": 55,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Ideas about shopping habits develop in a logical sequence, and the speaker rarely pauses in the wrong place.",
        "commentZh": "购物习惯的观点按逻辑顺序展开，说话者很少在不恰当处停顿。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "A varied range of words and idioms related to shopping habits is used mostly accurately and appropriately.",
        "commentZh": "与购物习惯相关的词汇和习语丰富多样，使用大体准确得体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "The speaker controls different sentence patterns on shopping habits well and makes very few grammatical errors.",
        "commentZh": "说话者很好地掌握了谈论购物习惯的不同句式，语法错误很少。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: pronunciation of shopping habits terms is accurate, with generally natural intonation and linking.",
        "commentZh": "据文本估计：购物习惯相关术语发音准确，语调和连读总体自然。"
      }
    ],
    "strengths": [
      "Develops ideas about shopping habits fluently and at length",
      "Uses topic-specific vocabulary about shopping habits with good control",
      "Links ideas on shopping habits with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于购物习惯的观点",
      "对购物习惯相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于购物习惯的观点"
    ],
    "improvements": [
      "Develop the counter-argument around shopping habits more fully",
      "Avoid overusing one discourse marker when discussing shopping habits",
      "Fine-tune word stress and intonation on key terms about shopping habits"
    ],
    "improvementsZh": [
      "更充分地展开关于购物习惯的反方观点",
      "讨论购物习惯时避免过度使用同一个话语标记",
      "微调购物习惯关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about shopping habits and mark every repeated word.",
      "Practise linking two contrasting ideas about shopping habits with a concession phrase.",
      "Learn five collocations on shopping habits and use them once."
    ],
    "tipsZh": [
      "录一段关于购物习惯的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于购物习惯的两个对立观点。",
      "学习五个与购物习惯相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "shopping habits",
    "topicZh": "购物习惯"
  },
  {
    "id": "mss3-015",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "How many hours do you sleep at night?",
    "promptZh": "你晚上通常睡几个小时？",
    "transcript": "Um, I usually sleep about six hours, maybe five in the week, you know. I stay up late and look at my phone. In the morning it is very hard to get up, and I drink coffee. On the weekend I sleep a lot, maybe ten hours, and then I feel strange. I know it is not good for my health, and my friend says I should sleep earlier, but, um, I have too many things to do. Sometimes I watch a film at night and then it is one o'clock. I think I need to change my habit. Maybe I will try to put my phone away at ten o'clock. In the afternoon I often feel sleepy after lunch, especially in summer.",
    "wordCount": 123,
    "durationSeconds": 60,
    "overallBand": 5,
    "bandLabel": "IELTS Band 5.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Speech on sleep habits is fairly clear, yet hesitation and repeated phrases make the middle of the answer difficult to follow.",
        "commentZh": "关于睡眠习惯的表达还算清楚，但犹豫和重复短语让回答中段难以跟上。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5,
        "comment": "Word choice around sleep habits is simple; some expressions are paraphrased clumsily because the exact phrase is missing.",
        "commentZh": "围绕睡眠习惯的选词较简单，由于缺少准确表达，一些释义显得生硬。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "The speaker handles short structures on sleep habits reasonably, but longer sentences lose control halfway through.",
        "commentZh": "说话者能较好地处理睡眠习惯的短结构，但较长句子说到一半就失去控制。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: individual words about sleep habits are recognisable, but rhythm and word stress need clearer contrast.",
        "commentZh": "据文本估计：与睡眠习惯有关的单词尚可辨认，但节奏和词重音需更明显的对比。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about sleep habits despite hesitation",
      "A relevant personal example connected to sleep habits",
      "The main idea about sleep habits is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论睡眠习惯",
      "包含与睡眠习惯相关的个人例子",
      "关于睡眠习惯的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about sleep habits",
      "Learn five topic collocations about sleep habits and use them once each",
      "Check verb tenses and articles in longer sentences about sleep habits"
    ],
    "improvementsZh": [
      "谈论睡眠习惯时用短暂停顿代替填充词",
      "学习五个与睡眠习惯相关的搭配并各用一次",
      "检查谈论睡眠习惯的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about sleep habits and count the fillers.",
      "Prepare three specific details about sleep habits before the next practice.",
      "Learn five collocations on sleep habits and use them once."
    ],
    "tipsZh": [
      "录一段关于睡眠习惯的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于睡眠习惯的具体细节。",
      "学习五个与睡眠习惯相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "sleep habits",
    "topicZh": "睡眠习惯"
  },
  {
    "id": "mss3-016",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you like visiting museums?",
    "promptZh": "你喜欢参观博物馆吗？",
    "transcript": "Yes, I do, especially small local museums rather than big famous ones. The large museums in the capital are amazing, but there are so many rooms that after two hours my feet hurt and I cannot remember anything I have seen. A small museum usually tells one story, like the history of a bridge or a traditional craft, and you can finish it in an hour and still have time for lunch. I like the audio guides if they are not too long, and I always read the little labels beside the objects. Last month I visited a museum about old bicycles, and it was much more interesting than I expected. I would go more often if the tickets were cheaper.",
    "wordCount": 121,
    "durationSeconds": 57,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "There is a clear line of thought about museums, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于博物馆的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Word choice for museums is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于博物馆的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Control of grammar on museums is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对博物馆的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: key words on museums are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：博物馆的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on museums with a clear overall structure",
      "Supports the view on museums with relevant detail",
      "Uses connecting words to guide the listener through museums"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于博物馆的回答",
      "用相关细节支撑关于博物馆的观点",
      "使用连接词引导听者理解博物馆"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining museums",
      "Use more precise vocabulary about museums instead of general words",
      "Work on complex clauses so ideas about museums stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释博物馆时减少重复的句子开头",
      "多用与博物馆相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达博物馆的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about museums and count the fillers.",
      "Prepare three specific details about museums before the next practice.",
      "Learn five collocations on museums and use them once."
    ],
    "tipsZh": [
      "录一段关于博物馆的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于博物馆的具体细节。",
      "学习五个与博物馆相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "museums",
    "topicZh": "博物馆"
  },
  {
    "id": "mss3-017",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Is it easy for you to ask other people for help?",
    "promptZh": "你容易向别人求助吗？",
    "transcript": "Not as easy as it should be, if I am honest. I have always been the sort of person who tries to sort things out alone, partly out of pride and partly because I do not want to be a burden, and that has cost me a lot of time and stress over the years. I have slowly learned that most people are actually pleased to be asked, as it makes them feel trusted and useful. At work I now try to frame a request clearly, saying what I have already tried and what kind of help I need, which makes it easier for both sides. Asking for help is not a sign of weakness; it is usually the quickest way to learn something properly.",
    "wordCount": 125,
    "durationSeconds": 56,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The answer on asking for help flows smoothly, with only occasional hesitation and well-chosen linking words.",
        "commentZh": "关于寻求帮助的回答流畅，只有偶尔犹豫，连接词使用得当。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "The speaker uses precise vocabulary for asking for help, including natural collocations and only occasional repetition.",
        "commentZh": "说话者谈论寻求帮助时用词准确，搭配自然，只有偶尔重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "A range of complex structures about asking for help is used accurately, with only minor slips that do not affect meaning.",
        "commentZh": "关于寻求帮助的多种复杂结构使用准确，只有不影响意思的小失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8,
        "comment": "Estimated from the transcript: clear stress and chunking around asking for help would make the answer easy to follow.",
        "commentZh": "据文本估计：围绕寻求帮助的重音和意群清晰，回答应容易跟上。"
      }
    ],
    "strengths": [
      "Develops ideas about asking for help fluently and at length",
      "Uses topic-specific vocabulary about asking for help with good control",
      "Links ideas on asking for help with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于寻求帮助的观点",
      "对寻求帮助相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于寻求帮助的观点"
    ],
    "improvements": [
      "Develop the counter-argument around asking for help more fully",
      "Avoid overusing one discourse marker when discussing asking for help",
      "Fine-tune word stress and intonation on key terms about asking for help"
    ],
    "improvementsZh": [
      "更充分地展开关于寻求帮助的反方观点",
      "讨论寻求帮助时避免过度使用同一个话语标记",
      "微调寻求帮助关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about asking for help and mark every repeated word.",
      "Practise linking two contrasting ideas about asking for help with a concession phrase.",
      "Learn five collocations on asking for help and use them once."
    ],
    "tipsZh": [
      "录一段关于寻求帮助的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于寻求帮助的两个对立观点。",
      "学习五个与寻求帮助相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "asking for help",
    "topicZh": "寻求帮助"
  },
  {
    "id": "mss3-018",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "What do you usually do to celebrate your birthday?",
    "promptZh": "你通常会做些什么来庆祝自己的生日？",
    "transcript": "Um, I do not have a big party, you know. Usually I have dinner with my family at home, and my mother cooks my favourite food. My friends maybe come for cake in the evening, and we talk and play games. Last year my friend surprised me with a small party in a restaurant, and it was very nice, but I also felt a little shy because everyone looked at me. I do not need expensive gifts; a message from a friend makes me happy. For my next birthday I want to go to the seaside with two or three close friends. It will be quiet and relaxing, and that is the plan. A birthday should be simple and warm, not stressful.",
    "wordCount": 122,
    "durationSeconds": 59,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Ideas about birthdays come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "生日的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "The speaker has enough everyday words to discuss birthdays, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论生日，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Basic grammar for discussing birthdays is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论生日的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around birthdays would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕生日的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about birthdays despite hesitation",
      "A relevant personal example connected to birthdays",
      "The main idea about birthdays is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论生日",
      "包含与生日相关的个人例子",
      "关于生日的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about birthdays",
      "Learn five topic collocations about birthdays and use them once each",
      "Check verb tenses and articles in longer sentences about birthdays"
    ],
    "improvementsZh": [
      "谈论生日时用短暂停顿代替填充词",
      "学习五个与生日相关的搭配并各用一次",
      "检查谈论生日的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about birthdays and count the fillers.",
      "Prepare three specific details about birthdays before the next practice.",
      "Learn five collocations on birthdays and use them once."
    ],
    "tipsZh": [
      "录一段关于生日的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于生日的具体细节。",
      "学习五个与生日相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "birthdays",
    "topicZh": "生日"
  },
  {
    "id": "mss3-019",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you like walking? Why?",
    "promptZh": "你喜欢步行吗？为什么？",
    "transcript": "I do, and I walk much more than I used to. Since I moved closer to the office, I walk to work every day, which takes about twenty-five minutes, and I listen to a podcast on the way. It is a good way to wake up before sitting at a desk all morning, and I notice things in the neighbourhood that I would never see from a bus, like new shops and people working in their gardens. At weekends I sometimes take a longer walk by the river with my cousin. The only problem is the rain, because I always forget my umbrella. I have also discovered a few quiet streets near the river. Still, walking is free, healthy and surprisingly relaxing.",
    "wordCount": 122,
    "durationSeconds": 58,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The speaker sustains the answer on walking well, using basic discourse markers but occasionally losing momentum.",
        "commentZh": "说话者能较好地持续谈论步行，会使用基础话语标记，但偶尔失去节奏。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "There is some topic vocabulary about walking and occasional less common expressions, but repetition still appears.",
        "commentZh": "谈及步行时有一些主题词汇和少量较不常见的表达，但重复仍然存在。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "The speaker attempts complex structures about walking with partial success and a few recurring errors.",
        "commentZh": "说话者尝试使用关于步行的复杂结构，部分成功，但有些错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: the message about walking is easy to follow, but rhythm and emphasis are somewhat even.",
        "commentZh": "据文本估计：关于步行的信息容易跟上，但节奏和强调略显平均。"
      }
    ],
    "strengths": [
      "Sustains the answer on walking with a clear overall structure",
      "Supports the view on walking with relevant detail",
      "Uses connecting words to guide the listener through walking"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于步行的回答",
      "用相关细节支撑关于步行的观点",
      "使用连接词引导听者理解步行"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining walking",
      "Use more precise vocabulary about walking instead of general words",
      "Work on complex clauses so ideas about walking stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释步行时减少重复的句子开头",
      "多用与步行相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达步行的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about walking and count the fillers.",
      "Prepare three specific details about walking before the next practice.",
      "Learn five collocations on walking and use them once."
    ],
    "tipsZh": [
      "录一段关于步行的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于步行的具体细节。",
      "学习五个与步行相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "walking",
    "topicZh": "步行"
  },
  {
    "id": "mss3-020",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you prefer writing emails or making phone calls?",
    "promptZh": "你更喜欢写邮件还是打电话？",
    "transcript": "In most situations I would rather write an email, because I can think about what I want to say and the other person can reply when they have time. It also leaves a clear record, which is useful when plans change or when several people are involved. Having said that, phone calls are much better when a problem is complicated or when a message could easily be misunderstood, because you can ask questions immediately and hear the other person's tone. I used to dread making calls, but I have got used to it since starting my job. I think a short call is often faster than ten messages. My rule is simple: if the email would take more than two paragraphs, pick up the phone.",
    "wordCount": 125,
    "durationSeconds": 57,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Coherence on emails and phone calls is strong, although a few unnecessary repetitions slightly slow the delivery.",
        "commentZh": "邮件与电话的连贯性很强，但少量不必要的重复略微拖慢了表达。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "The answer on emails and phone calls shows good control of less common vocabulary and paraphrases ideas effectively.",
        "commentZh": "关于邮件与电话的回答显示对较不常见词汇的良好掌握，并能有效转述观点。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex sentences about emails and phone calls are generally well formed, with occasional small errors under longer turns.",
        "commentZh": "关于邮件与电话的复杂句通常结构完整，长段表达中偶有小错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: sounds and word stress on emails and phone calls are mostly precise, with only minor L1 traces.",
        "commentZh": "据文本估计：邮件与电话相关的音素和词重音大多精准，仅带轻微母语痕迹。"
      }
    ],
    "strengths": [
      "Develops ideas about emails and phone calls fluently and at length",
      "Uses topic-specific vocabulary about emails and phone calls with good control",
      "Links ideas on emails and phone calls with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于邮件与电话的观点",
      "对邮件与电话相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于邮件与电话的观点"
    ],
    "improvements": [
      "Develop the counter-argument around emails and phone calls more fully",
      "Avoid overusing one discourse marker when discussing emails and phone calls",
      "Fine-tune word stress and intonation on key terms about emails and phone calls"
    ],
    "improvementsZh": [
      "更充分地展开关于邮件与电话的反方观点",
      "讨论邮件与电话时避免过度使用同一个话语标记",
      "微调邮件与电话关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about emails and phone calls and mark every repeated word.",
      "Practise linking two contrasting ideas about emails and phone calls with a concession phrase.",
      "Learn five collocations on emails and phone calls and use them once."
    ],
    "tipsZh": [
      "录一段关于邮件与电话的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于邮件与电话的两个对立观点。",
      "学习五个与邮件与电话相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "emails and phone calls",
    "topicZh": "邮件与电话"
  },
  {
    "id": "mss3-021",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Would you like to live in the city or in the countryside?",
    "promptZh": "你想住在城市还是乡村？",
    "transcript": "Um, I think I want to live in the city, you know, because it is very convenient. There are buses and shops and many restaurants, and it is easy to meet friends. But the city is noisy and the rent is high, so maybe I can live in a small town near the city. In the countryside the air is fresh and the houses are big, but, uh, there is no subway and it is boring for young people. My grandparents live in a village and I like to visit them, but I cannot stay for a long time because I need the internet. So, yes, the city is better for me now. Maybe when I am older I will prefer a quieter place.",
    "wordCount": 124,
    "durationSeconds": 60,
    "overallBand": 5,
    "bandLabel": "IELTS Band 5.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "The answer on city or countryside is understandable, but long pauses, fillers and repetition break the flow.",
        "commentZh": "关于城市与乡村的回答可以理解，但较长停顿、填充词和重复打断了流畅度。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5,
        "comment": "Vocabulary for city or countryside is basic and repetitive, with several general words used where a more precise term is needed.",
        "commentZh": "谈论城市与乡村的词汇基础且重复，一些泛词本可以用更准确的词替代。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Simple sentence forms about city or countryside are mostly correct, but complex clauses break down and tense errors recur.",
        "commentZh": "关于城市与乡村的简单句大体正确，但复杂从句会出错，时态错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: stress and intonation on city or countryside are limited, so some words would probably be hard to follow.",
        "commentZh": "据文本估计：谈论城市与乡村时的重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about city or countryside despite hesitation",
      "A relevant personal example connected to city or countryside",
      "The main idea about city or countryside is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论城市与乡村",
      "包含与城市与乡村相关的个人例子",
      "关于城市与乡村的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about city or countryside",
      "Learn five topic collocations about city or countryside and use them once each",
      "Check verb tenses and articles in longer sentences about city or countryside"
    ],
    "improvementsZh": [
      "谈论城市与乡村时用短暂停顿代替填充词",
      "学习五个与城市与乡村相关的搭配并各用一次",
      "检查谈论城市与乡村的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about city or countryside and count the fillers.",
      "Prepare three specific details about city or countryside before the next practice.",
      "Learn five collocations on city or countryside and use them once."
    ],
    "tipsZh": [
      "录一段关于城市与乡村的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于城市与乡村的具体细节。",
      "学习五个与城市与乡村相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "city or countryside",
    "topicZh": "城市与乡村"
  },
  {
    "id": "mss3-022",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you find it easy to choose gifts for other people?",
    "promptZh": "你觉得给别人挑礼物容易吗？",
    "transcript": "I actually enjoy choosing presents, although I would not say it is easy. I try to think about what the person has mentioned in passing over the previous months, because the best gifts I have received were things I had forgotten I wanted. For my close friends I usually make something, like a photo album or a batch of biscuits, since it feels more personal than a voucher. When I am stuck for ideas, I listen for hints or ask their partner. The hardest people to buy for are the ones who say they do not need anything, because they genuinely mean it. I have learned never to buy clothes for anyone without knowing their exact size. I also keep a note of ideas on my phone when I hear a hint.",
    "wordCount": 132,
    "durationSeconds": 61,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Ideas about choosing gifts are linked logically, although hesitation and a few repeated phrases interrupt the smoother stretches.",
        "commentZh": "挑选礼物的观点衔接有逻辑，不过犹豫和少量重复短语打断了较流畅的部分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "The speaker uses a reasonable range of words for choosing gifts, though general terms sometimes replace more exact vocabulary.",
        "commentZh": "说话者为挑选礼物使用了尚可的词汇范围，不过有时会用泛词替代更准确的词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "Grammar for choosing gifts is mostly correct; occasional tense slips and awkward clauses do not obscure meaning.",
        "commentZh": "谈论挑选礼物的语法大体正确，偶有时态失误和别扭从句，但不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: the speaker is mostly clear on choosing gifts, though some endings and vowel sounds need work.",
        "commentZh": "据文本估计：说话者谈论挑选礼物时大体清楚，但部分词尾和元音需要改进。"
      }
    ],
    "strengths": [
      "Sustains the answer on choosing gifts with a clear overall structure",
      "Supports the view on choosing gifts with relevant detail",
      "Uses connecting words to guide the listener through choosing gifts"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于挑选礼物的回答",
      "用相关细节支撑关于挑选礼物的观点",
      "使用连接词引导听者理解挑选礼物"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining choosing gifts",
      "Use more precise vocabulary about choosing gifts instead of general words",
      "Work on complex clauses so ideas about choosing gifts stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释挑选礼物时减少重复的句子开头",
      "多用与挑选礼物相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达挑选礼物的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about choosing gifts and count the fillers.",
      "Prepare three specific details about choosing gifts before the next practice.",
      "Learn five collocations on choosing gifts and use them once."
    ],
    "tipsZh": [
      "录一段关于挑选礼物的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于挑选礼物的具体细节。",
      "学习五个与挑选礼物相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "choosing gifts",
    "topicZh": "挑选礼物"
  },
  {
    "id": "mss3-023",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "How do advertisements affect your shopping decisions?",
    "promptZh": "广告如何影响你的购物决定？",
    "transcript": "I would like to think that I am fairly immune to advertising, but that would be complacent. What I have noticed is that adverts rarely persuade me to buy something outright; instead they plant a brand name in my mind so that when I actually need a new pair of trainers or a coffee machine, that name surfaces first. Online reviews are more influential for me personally, although many of them are themselves a form of marketing. What irritates me is targeted advertising that follows me across every website for weeks after I have glanced at a product once. I therefore try to delay purchases for a couple of days, which usually reveals whether the desire was genuine or simply a reaction to a cleverly designed campaign.",
    "wordCount": 127,
    "durationSeconds": 56,
    "overallBand": 8,
    "bandLabel": "IELTS Band 8.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "The speaker sustains a polished, coherent discussion of advertising from start to finish.",
        "commentZh": "说话者从头到尾对广告进行了流畅而有条理的论述。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Lexical resource on advertising is sophisticated yet natural, and any paraphrase sounds effortless.",
        "commentZh": "关于广告的词汇既高级又自然，任何转述都显得毫不费力。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8,
        "comment": "Complex forms on advertising, including concession and inversion, are handled with precision and flexibility.",
        "commentZh": "关于广告的复杂形式，包括让步和倒装，处理得精准而灵活。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8.5,
        "comment": "Estimated from the transcript: pronunciation of advertising vocabulary is precise and the delivery would be easy to follow throughout.",
        "commentZh": "据文本估计：广告相关词汇发音精准，整段表达应始终容易跟上。"
      }
    ],
    "strengths": [
      "Discusses advertising with confidence and a natural speaking style",
      "Uses precise, varied vocabulary about advertising without sounding rehearsed",
      "Organises complex ideas about advertising effortlessly for the listener"
    ],
    "strengthsZh": [
      "以自信自然的表达风格讨论广告",
      "关于广告的词汇精准多样，且不显背诵",
      "能毫不费力地为听者组织关于广告的复杂观点"
    ],
    "improvements": [
      "Add one more concrete example about advertising to balance the abstract points",
      "Keep the closing point on advertising as tight as the opening",
      "Vary register slightly to make the discussion of advertising even more engaging"
    ],
    "improvementsZh": [
      "为广告再补一个具体例子，以平衡抽象论述",
      "让关于广告的结尾与开头一样紧凑",
      "略微调整语体，让关于广告的讨论更有吸引力"
    ],
    "tips": [
      "Record a two-minute answer about advertising and mark every repeated word.",
      "Practise linking two contrasting ideas about advertising with a concession phrase.",
      "Learn five collocations on advertising and use them once."
    ],
    "tipsZh": [
      "录一段关于广告的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于广告的两个对立观点。",
      "学习五个与广告相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "advertising",
    "topicZh": "广告"
  },
  {
    "id": "mss3-024",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you enjoy learning foreign languages?",
    "promptZh": "你喜欢学习外语吗？",
    "transcript": "Um, I think it is interesting but also difficult, you know. I studied English for many years at school, and I can read and write okay, but speaking makes me nervous. I forget the words when I talk to a foreigner, and my pronunciation is, uh, not very good. Last year I tried a phone app for ten minutes every morning, and it was fun because there were games and short stories. But after two months I stopped because I was busy with work. I think language is important for travel and for work, so maybe I will join a class with a teacher and other students next month. I am still not confident, but I enjoy it more than before. That is a small improvement.",
    "wordCount": 126,
    "durationSeconds": 60,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "The response about learning languages keeps going, but uneven pacing and simple linking words limit coherence.",
        "commentZh": "关于学习语言的回答能持续下去，但节奏不均且连接词单一，限制了连贯性。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "The answer on learning languages relies on common words, and a few topic-specific terms are used inaccurately.",
        "commentZh": "关于学习语言的回答依赖常见词，少数主题词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Grammar around learning languages is limited to familiar patterns, with noticeable mistakes in tense and word order.",
        "commentZh": "围绕学习语言的语法局限于熟悉句型，时态和语序有明显错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: pronunciation of key terms on learning languages may cause listeners to ask for repetition.",
        "commentZh": "据文本估计：学习语言关键术语的发音可能让听者要求重复。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about learning languages despite hesitation",
      "A relevant personal example connected to learning languages",
      "The main idea about learning languages is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论学习语言",
      "包含与学习语言相关的个人例子",
      "关于学习语言的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about learning languages",
      "Learn five topic collocations about learning languages and use them once each",
      "Check verb tenses and articles in longer sentences about learning languages"
    ],
    "improvementsZh": [
      "谈论学习语言时用短暂停顿代替填充词",
      "学习五个与学习语言相关的搭配并各用一次",
      "检查谈论学习语言的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about learning languages and count the fillers.",
      "Prepare three specific details about learning languages before the next practice.",
      "Learn five collocations on learning languages and use them once."
    ],
    "tipsZh": [
      "录一段关于学习语言的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于学习语言的具体细节。",
      "学习五个与学习语言相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "learning languages",
    "topicZh": "学习语言"
  },
  {
    "id": "mss3-025",
    "test": "IELTS",
    "part": "Part 1 (Interview)",
    "prompt": "Do you enjoy long train journeys?",
    "promptZh": "你喜欢长途火车旅行吗？",
    "transcript": "I do, as long as I am not in a rush to arrive. A long train journey gives me time that I would never allow myself at home: I can read a novel, look out of the window or simply stare at the fields going past. I usually pack a flask of tea and some sandwiches, because the food on board is expensive and not very good. The seats are more spacious than on a plane, and you can walk up and down if your legs get stiff. My only complaint is that delays are common on the route I take, so I always carry a book and a charged phone. In a way, the journey feels like part of the holiday.",
    "wordCount": 122,
    "durationSeconds": 57,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response on train journeys is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于火车旅行的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Vocabulary on train journeys is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于火车旅行的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex sentences about train journeys is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于火车旅行的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: pronunciation of train journeys vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：火车旅行相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on train journeys with a clear overall structure",
      "Supports the view on train journeys with relevant detail",
      "Uses connecting words to guide the listener through train journeys"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于火车旅行的回答",
      "用相关细节支撑关于火车旅行的观点",
      "使用连接词引导听者理解火车旅行"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining train journeys",
      "Use more precise vocabulary about train journeys instead of general words",
      "Work on complex clauses so ideas about train journeys stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释火车旅行时减少重复的句子开头",
      "多用与火车旅行相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达火车旅行的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about train journeys and count the fillers.",
      "Prepare three specific details about train journeys before the next practice.",
      "Learn five collocations on train journeys and use them once."
    ],
    "tipsZh": [
      "录一段关于火车旅行的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于火车旅行的具体细节。",
      "学习五个与火车旅行相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "train journeys",
    "topicZh": "火车旅行"
  },
  {
    "id": "mss3-026",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a skill you learned online. You should say what the skill was, why you wanted to learn it, how you learned it, and how you felt about the result.",
    "promptZh": "描述一项你在网上学到的技能。说明这是什么技能、你为什么想学、你是如何学的，以及你对结果的感受。",
    "transcript": "I would like to talk about basic video editing, which I taught myself online during the winter holidays. I had just bought a second-hand camera because I wanted to make short travel films for my friends, but at first all my clips looked messy. I found a free course on a video platform, and the teacher explained cutting, sound and colour in very short lessons. I practised by editing a weekend trip to the coast, and it took me about four hours to make a three-minute film. The hardest part was not the software but learning to be patient and cut scenes I liked. In the end my friends were really impressed, and I now make a little film every time we go somewhere new. I think online learning worked for me because I could pause and repeat the difficult parts.",
    "wordCount": 141,
    "durationSeconds": 65,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Ideas about learning online are linked logically, although hesitation and a few repeated phrases interrupt the smoother stretches.",
        "commentZh": "在线学习的观点衔接有逻辑，不过犹豫和少量重复短语打断了较流畅的部分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "The speaker uses a reasonable range of words for learning online, though general terms sometimes replace more exact vocabulary.",
        "commentZh": "说话者为在线学习使用了尚可的词汇范围，不过有时会用泛词替代更准确的词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Grammar for learning online is mostly correct; occasional tense slips and awkward clauses do not obscure meaning.",
        "commentZh": "谈论在线学习的语法大体正确，偶有时态失误和别扭从句，但不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: the speaker is mostly clear on learning online, though some endings and vowel sounds need work.",
        "commentZh": "据文本估计：说话者谈论在线学习时大体清楚，但部分词尾和元音需要改进。"
      }
    ],
    "strengths": [
      "Sustains the answer on learning online with a clear overall structure",
      "Supports the view on learning online with relevant detail",
      "Uses connecting words to guide the listener through learning online"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于在线学习的回答",
      "用相关细节支撑关于在线学习的观点",
      "使用连接词引导听者理解在线学习"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining learning online",
      "Use more precise vocabulary about learning online instead of general words",
      "Work on complex clauses so ideas about learning online stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释在线学习时减少重复的句子开头",
      "多用与在线学习相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达在线学习的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about learning online and count the fillers.",
      "Prepare three specific details about learning online before the next practice.",
      "Learn five collocations on learning online and use them once."
    ],
    "tipsZh": [
      "录一段关于在线学习的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于在线学习的具体细节。",
      "学习五个与在线学习相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "learning online",
    "topicZh": "在线学习"
  },
  {
    "id": "mss3-027",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a market you visited. You should say where it was, what was sold there, who you went with, and why you remember it.",
    "promptZh": "描述你逛过的一个市场。说明它在哪里、卖些什么、你和谁一起去，以及你为什么记得它。",
    "transcript": "The market I remember best is a Saturday street market in my hometown, which I visited last summer with my aunt. It takes place in a square behind the old church, and every week farmers and bakers put up their stalls early in the morning. I went there to buy fruit for a family lunch, but I ended up spending nearly two hours walking around. One stall sold homemade cheese, and the owner let me try three different kinds before I chose one. Another woman was selling second-hand books, and I found a cookbook for only two euros. The atmosphere was lively but not too crowded, and there was a man playing the guitar near the entrance. I liked the market because the prices were fair and the sellers explained where the food came from. I would definitely go back next time I visit my aunt.",
    "wordCount": 146,
    "durationSeconds": 69,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The speaker sustains the answer on a market well, using basic discourse markers but occasionally losing momentum.",
        "commentZh": "说话者能较好地持续谈论市场，会使用基础话语标记，但偶尔失去节奏。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "There is some topic vocabulary about a market and occasional less common expressions, but repetition still appears.",
        "commentZh": "谈及市场时有一些主题词汇和少量较不常见的表达，但重复仍然存在。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "The speaker attempts complex structures about a market with partial success and a few recurring errors.",
        "commentZh": "说话者尝试使用关于市场的复杂结构，部分成功，但有些错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: the message about a market is easy to follow, but rhythm and emphasis are somewhat even.",
        "commentZh": "据文本估计：关于市场的信息容易跟上，但节奏和强调略显平均。"
      }
    ],
    "strengths": [
      "Sustains the answer on a market with a clear overall structure",
      "Supports the view on a market with relevant detail",
      "Uses connecting words to guide the listener through a market"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于市场的回答",
      "用相关细节支撑关于市场的观点",
      "使用连接词引导听者理解市场"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining a market",
      "Use more precise vocabulary about a market instead of general words",
      "Work on complex clauses so ideas about a market stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释市场时减少重复的句子开头",
      "多用与市场相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达市场的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about a market and count the fillers.",
      "Prepare three specific details about a market before the next practice.",
      "Learn five collocations on a market and use them once."
    ],
    "tipsZh": [
      "录一段关于市场的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于市场的具体细节。",
      "学习五个与市场相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a market",
    "topicZh": "市场"
  },
  {
    "id": "mss3-028",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe an app you find useful. You should say what it is, when you started using it, how it helps you, and whether it has any problems.",
    "promptZh": "描述一个你觉得实用的应用。说明它是什么、你什么时候开始用的、它如何帮助你，以及它是否有缺点。",
    "transcript": "Um, the app I want to talk about is a plant reminder app on my phone. I downloaded it, you know, about six months ago because I always forgot to water my plants, and two of them died. You can put a photo of each plant in the app, and it tells you when to water it and how much light it needs. It is very simple, but for me it is really useful. I use it every morning when I have breakfast, and I check the little list. Sometimes the app sends too many notifications, and once it told me to water a plant after it was already dead, so it is not perfect. But my plants look much better now, and I think it is a good example of technology helping with a small daily problem.",
    "wordCount": 138,
    "durationSeconds": 66,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "The response about a useful app keeps going, but uneven pacing and simple linking words limit coherence.",
        "commentZh": "关于实用应用的回答能持续下去，但节奏不均且连接词单一，限制了连贯性。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "The answer on a useful app relies on common words, and a few topic-specific terms are used inaccurately.",
        "commentZh": "关于实用应用的回答依赖常见词，少数主题词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Grammar around a useful app is limited to familiar patterns, with noticeable mistakes in tense and word order.",
        "commentZh": "围绕实用应用的语法局限于熟悉句型，时态和语序有明显错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: pronunciation of key terms on a useful app may cause listeners to ask for repetition.",
        "commentZh": "据文本估计：实用应用关键术语的发音可能让听者要求重复。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about a useful app despite hesitation",
      "A relevant personal example connected to a useful app",
      "The main idea about a useful app is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论实用应用",
      "包含与实用应用相关的个人例子",
      "关于实用应用的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about a useful app",
      "Learn five topic collocations about a useful app and use them once each",
      "Check verb tenses and articles in longer sentences about a useful app"
    ],
    "improvementsZh": [
      "谈论实用应用时用短暂停顿代替填充词",
      "学习五个与实用应用相关的搭配并各用一次",
      "检查谈论实用应用的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about a useful app and count the fillers.",
      "Prepare three specific details about a useful app before the next practice.",
      "Learn five collocations on a useful app and use them once."
    ],
    "tipsZh": [
      "录一段关于实用应用的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于实用应用的具体细节。",
      "学习五个与实用应用相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a useful app",
    "topicZh": "实用应用"
  },
  {
    "id": "mss3-029",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a quiet place where you like to read. You should say where it is, what you do there, how often you go, and why it suits you.",
    "promptZh": "描述一个你喜欢阅读的安静地方。说明它在哪里、你在那里做什么、你多久去一次，以及它为什么适合你。",
    "transcript": "The place where I read most happily is a small café on the top floor of a bookshop near the river. It is not completely silent, but the sounds there are gentle: cups being washed, pages turning and the occasional murmur of a conversation. There are only about eight tables, most of them by the window, and from my usual seat I can watch boats go past without feeling distracted. I usually go late on Sunday afternoons, order a pot of tea and read for an hour or two. What makes it special is that there is no music playing, which is rare in cafés these days, and the staff never rush you. I suppose it feels like a little private library that happens to sell cake. It is the one place where I can concentrate even when I am tired.",
    "wordCount": 142,
    "durationSeconds": 65,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The answer on a quiet place to read flows smoothly, with only occasional hesitation and well-chosen linking words.",
        "commentZh": "关于安静的阅读处的回答流畅，只有偶尔犹豫，连接词使用得当。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "The speaker uses precise vocabulary for a quiet place to read, including natural collocations and only occasional repetition.",
        "commentZh": "说话者谈论安静的阅读处时用词准确，搭配自然，只有偶尔重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A range of complex structures about a quiet place to read is used accurately, with only minor slips that do not affect meaning.",
        "commentZh": "关于安静的阅读处的多种复杂结构使用准确，只有不影响意思的小失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: clear stress and chunking around a quiet place to read would make the answer easy to follow.",
        "commentZh": "据文本估计：围绕安静的阅读处的重音和意群清晰，回答应容易跟上。"
      }
    ],
    "strengths": [
      "Develops ideas about a quiet place to read fluently and at length",
      "Uses topic-specific vocabulary about a quiet place to read with good control",
      "Links ideas on a quiet place to read with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于安静的阅读处的观点",
      "对安静的阅读处相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于安静的阅读处的观点"
    ],
    "improvements": [
      "Develop the counter-argument around a quiet place to read more fully",
      "Avoid overusing one discourse marker when discussing a quiet place to read",
      "Fine-tune word stress and intonation on key terms about a quiet place to read"
    ],
    "improvementsZh": [
      "更充分地展开关于安静的阅读处的反方观点",
      "讨论安静的阅读处时避免过度使用同一个话语标记",
      "微调安静的阅读处关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about a quiet place to read and mark every repeated word.",
      "Practise linking two contrasting ideas about a quiet place to read with a concession phrase.",
      "Learn five collocations on a quiet place to read and use them once."
    ],
    "tipsZh": [
      "录一段关于安静的阅读处的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于安静的阅读处的两个对立观点。",
      "学习五个与安静的阅读处相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a quiet place to read",
    "topicZh": "安静的阅读处"
  },
  {
    "id": "mss3-030",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a time you helped someone. You should say who you helped, what the situation was, what you did, and how you felt afterwards.",
    "promptZh": "描述一次你帮助别人的经历。说明你帮助了谁、当时的情况、你做了什么，以及事后你的感受。",
    "transcript": "I remember helping my neighbour carry her shopping up the stairs last winter. She is in her seventies and lives on the fourth floor of our building, and the lift was out of order for nearly a week. I had just come home from work and saw her outside with four heavy bags, trying to work out how to manage them all by herself. I took the two heaviest bags and walked up with her, and she stopped on each floor to catch her breath. When we reached her door she was very grateful and insisted that I come in for a cup of tea, so I stayed for about twenty minutes and met her cat. It was not a big thing for me, but she told me later that she had been worried about going out that day. It made me realize how small acts can really matter to people living alone.",
    "wordCount": 153,
    "durationSeconds": 72,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Ideas about helping a neighbour are linked logically, although hesitation and a few repeated phrases interrupt the smoother stretches.",
        "commentZh": "帮助邻居的观点衔接有逻辑，不过犹豫和少量重复短语打断了较流畅的部分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "The speaker uses a reasonable range of words for helping a neighbour, though general terms sometimes replace more exact vocabulary.",
        "commentZh": "说话者为帮助邻居使用了尚可的词汇范围，不过有时会用泛词替代更准确的词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Grammar for helping a neighbour is mostly correct; occasional tense slips and awkward clauses do not obscure meaning.",
        "commentZh": "谈论帮助邻居的语法大体正确，偶有时态失误和别扭从句，但不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: the speaker is mostly clear on helping a neighbour, though some endings and vowel sounds need work.",
        "commentZh": "据文本估计：说话者谈论帮助邻居时大体清楚，但部分词尾和元音需要改进。"
      }
    ],
    "strengths": [
      "Sustains the answer on helping a neighbour with a clear overall structure",
      "Supports the view on helping a neighbour with relevant detail",
      "Uses connecting words to guide the listener through helping a neighbour"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于帮助邻居的回答",
      "用相关细节支撑关于帮助邻居的观点",
      "使用连接词引导听者理解帮助邻居"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining helping a neighbour",
      "Use more precise vocabulary about helping a neighbour instead of general words",
      "Work on complex clauses so ideas about helping a neighbour stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释帮助邻居时减少重复的句子开头",
      "多用与帮助邻居相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达帮助邻居的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about helping a neighbour and count the fillers.",
      "Prepare three specific details about helping a neighbour before the next practice.",
      "Learn five collocations on helping a neighbour and use them once."
    ],
    "tipsZh": [
      "录一段关于帮助邻居的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于帮助邻居的具体细节。",
      "学习五个与帮助邻居相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "helping a neighbour",
    "topicZh": "帮助邻居"
  },
  {
    "id": "mss3-031",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a meal you cooked for other people. You should say who the people were, what you cooked, how you prepared it, and how the meal went.",
    "promptZh": "描述一顿你为别人做的饭。说明那些人是谁、你做了什么菜、你是如何准备的，以及这顿饭进行得怎么样。",
    "transcript": "I would like to describe a dinner I cooked for four close friends last month to celebrate one of them moving into a new flat. I decided to make a slow-roasted lamb shoulder with garlic and rosemary, because it was the first time I had cooked for a group in my tiny kitchen and I wanted something that would not require last-minute panic. I also made roasted carrots, a big bowl of lemony potatoes and a simple salad, and my flatmate baked a chocolate cake for dessert. The shopping took longer than expected because two different shops had run out of fresh rosemary, and I nearly forgot to turn the oven on in time. Somehow, though, everything came out together at about eight o'clock. The best part was sitting around the table afterwards, when nobody wanted to rush home. It gave me confidence that I can host properly with a little planning.",
    "wordCount": 152,
    "durationSeconds": 68,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "The speaker discusses cooking for friends at length with natural pacing and effective signposting.",
        "commentZh": "说话者能自然地长篇谈论为朋友做饭，节奏自然且过渡清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Lexical choices around cooking for friends are specific and expressive, with only one or two slightly awkward phrases.",
        "commentZh": "围绕为朋友做饭的选词具体而富有表现力，只有一两处措辞略显别扭。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Grammar in the answer on cooking for friends is flexible and mostly accurate, including conditionals and relative clauses.",
        "commentZh": "关于为朋友做饭的语法灵活且大体准确，包括条件句和关系从句。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: the speaker communicates cooking for friends clearly, using varied stress to highlight key points.",
        "commentZh": "据文本估计：说话者能清楚表达为朋友做饭，并用重音变化突出要点。"
      }
    ],
    "strengths": [
      "Develops ideas about cooking for friends fluently and at length",
      "Uses topic-specific vocabulary about cooking for friends with good control",
      "Links ideas on cooking for friends with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于为朋友做饭的观点",
      "对为朋友做饭相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于为朋友做饭的观点"
    ],
    "improvements": [
      "Develop the counter-argument around cooking for friends more fully",
      "Avoid overusing one discourse marker when discussing cooking for friends",
      "Fine-tune word stress and intonation on key terms about cooking for friends"
    ],
    "improvementsZh": [
      "更充分地展开关于为朋友做饭的反方观点",
      "讨论为朋友做饭时避免过度使用同一个话语标记",
      "微调为朋友做饭关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about cooking for friends and mark every repeated word.",
      "Practise linking two contrasting ideas about cooking for friends with a concession phrase.",
      "Learn five collocations on cooking for friends and use them once."
    ],
    "tipsZh": [
      "录一段关于为朋友做饭的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于为朋友做饭的两个对立观点。",
      "学习五个与为朋友做饭相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "cooking for friends",
    "topicZh": "为朋友做饭"
  },
  {
    "id": "mss3-032",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a short trip you took. You should say where you went, who was with you, what you did, and how you felt about the trip.",
    "promptZh": "描述一次短途旅行。说明你去了哪里、和谁一起、做了什么，以及你对这次旅行的感受。",
    "transcript": "Um, last spring I went on a short trip to a small town in the mountains with my cousin. We only stayed for two nights, because we both had to work on Monday. We took a bus early in the morning, and it took about four hours. The town was quiet, with a river and a lot of old wooden houses. On the first day we walked around and ate noodles in a small restaurant, and the owner was very friendly. On the second day it rained, so we just stayed in a café and played cards and talked. It was not exciting, but it was nice to get away from the city and breathe fresh air. I want to go back again in autumn when the leaves change colour.",
    "wordCount": 130,
    "durationSeconds": 63,
    "overallBand": 5,
    "bandLabel": "IELTS Band 5.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5,
        "comment": "The response about a short trip keeps going, but uneven pacing and simple linking words limit coherence.",
        "commentZh": "关于短途旅行的回答能持续下去，但节奏不均且连接词单一，限制了连贯性。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5,
        "comment": "The answer on a short trip relies on common words, and a few topic-specific terms are used inaccurately.",
        "commentZh": "关于短途旅行的回答依赖常见词，少数主题词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Grammar around a short trip is limited to familiar patterns, with noticeable mistakes in tense and word order.",
        "commentZh": "围绕短途旅行的语法局限于熟悉句型，时态和语序有明显错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 4.5,
        "comment": "Estimated from the transcript: pronunciation of key terms on a short trip may cause listeners to ask for repetition.",
        "commentZh": "据文本估计：短途旅行关键术语的发音可能让听者要求重复。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about a short trip despite hesitation",
      "A relevant personal example connected to a short trip",
      "The main idea about a short trip is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论短途旅行",
      "包含与短途旅行相关的个人例子",
      "关于短途旅行的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about a short trip",
      "Learn five topic collocations about a short trip and use them once each",
      "Check verb tenses and articles in longer sentences about a short trip"
    ],
    "improvementsZh": [
      "谈论短途旅行时用短暂停顿代替填充词",
      "学习五个与短途旅行相关的搭配并各用一次",
      "检查谈论短途旅行的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about a short trip and count the fillers.",
      "Prepare three specific details about a short trip before the next practice.",
      "Learn five collocations on a short trip and use them once."
    ],
    "tipsZh": [
      "录一段关于短途旅行的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于短途旅行的具体细节。",
      "学习五个与短途旅行相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a short trip",
    "topicZh": "短途旅行"
  },
  {
    "id": "mss3-033",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a decision you delayed making. You should say what the decision was, why you waited, what finally made you decide, and how you feel about it now.",
    "promptZh": "描述一个你迟迟未做的决定。说明这个决定是什么、你为什么拖延、最终是什么让你下定决心，以及你现在怎么看。",
    "transcript": "A decision I put off for far too long was buying a new laptop. For almost a year I kept using my old one, even though the battery lasted barely half an hour and it would suddenly shut down during video calls. I must have spent months reading reviews and comparing different models, but every time I was about to order one, I convinced myself that the old machine would last a few more months. What finally pushed me was a presentation at work that failed because the laptop froze halfway through. I went to a shop the next day and bought a simple mid-range model, which was actually cheaper than the one I had been considering online. Looking back, I wasted a lot of time and stress purely because I was afraid of paying too much. The lesson for me was that delaying a decision is still a choice with a cost.",
    "wordCount": 153,
    "durationSeconds": 71,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response on delaying a decision is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于拖延决定的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Vocabulary on delaying a decision is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于拖延决定的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A mix of simple and complex sentences about delaying a decision is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于拖延决定的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: pronunciation of delaying a decision vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：拖延决定相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on delaying a decision with a clear overall structure",
      "Supports the view on delaying a decision with relevant detail",
      "Uses connecting words to guide the listener through delaying a decision"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于拖延决定的回答",
      "用相关细节支撑关于拖延决定的观点",
      "使用连接词引导听者理解拖延决定"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining delaying a decision",
      "Use more precise vocabulary about delaying a decision instead of general words",
      "Work on complex clauses so ideas about delaying a decision stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释拖延决定时减少重复的句子开头",
      "多用与拖延决定相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达拖延决定的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about delaying a decision and count the fillers.",
      "Prepare three specific details about delaying a decision before the next practice.",
      "Learn five collocations on delaying a decision and use them once."
    ],
    "tipsZh": [
      "录一段关于拖延决定的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于拖延决定的具体细节。",
      "学习五个与拖延决定相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "delaying a decision",
    "topicZh": "拖延决定"
  },
  {
    "id": "mss3-034",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a teacher who influenced you. You should say who the teacher was, what subject they taught, what made them special, and how they influenced you.",
    "promptZh": "描述一位影响过你的老师。说明这位老师是谁、教什么科目、有什么特别之处，以及他或她如何影响了你。",
    "transcript": "The teacher who influenced me most was my secondary school chemistry teacher, Ms Doyle. She had a way of making difficult ideas feel like puzzles rather than rules to memorise. What impressed me was not just her knowledge but her patience: if a student answered incorrectly, she would ask questions until the student found the gap instead of simply giving the answer. I remember struggling with moles and equations one term, and she stayed behind twice a week to explain them using cooking recipes, which somehow made the ratios make sense. She also encouraged me to take part in a science competition, even though I was sure I would fail. We came third, and the confidence I gained from that was worth more than the certificate. Although I did not become a chemist, I still use her habit of asking why something works instead of memorising it.",
    "wordCount": 147,
    "durationSeconds": 67,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Ideas about an influential teacher develop in a logical sequence, and the speaker rarely pauses in the wrong place.",
        "commentZh": "影响我的老师的观点按逻辑顺序展开，说话者很少在不恰当处停顿。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "A varied range of words and idioms related to an influential teacher is used mostly accurately and appropriately.",
        "commentZh": "与影响我的老师相关的词汇和习语丰富多样，使用大体准确得体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "The speaker controls different sentence patterns on an influential teacher well and makes very few grammatical errors.",
        "commentZh": "说话者很好地掌握了谈论影响我的老师的不同句式，语法错误很少。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: pronunciation of an influential teacher terms is accurate, with generally natural intonation and linking.",
        "commentZh": "据文本估计：影响我的老师相关术语发音准确，语调和连读总体自然。"
      }
    ],
    "strengths": [
      "Develops ideas about an influential teacher fluently and at length",
      "Uses topic-specific vocabulary about an influential teacher with good control",
      "Links ideas on an influential teacher with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于影响我的老师的观点",
      "对影响我的老师相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于影响我的老师的观点"
    ],
    "improvements": [
      "Develop the counter-argument around an influential teacher more fully",
      "Avoid overusing one discourse marker when discussing an influential teacher",
      "Fine-tune word stress and intonation on key terms about an influential teacher"
    ],
    "improvementsZh": [
      "更充分地展开关于影响我的老师的反方观点",
      "讨论影响我的老师时避免过度使用同一个话语标记",
      "微调影响我的老师关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about an influential teacher and mark every repeated word.",
      "Practise linking two contrasting ideas about an influential teacher with a concession phrase.",
      "Learn five collocations on an influential teacher and use them once."
    ],
    "tipsZh": [
      "录一段关于影响我的老师的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于影响我的老师的两个对立观点。",
      "学习五个与影响我的老师相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "an influential teacher",
    "topicZh": "影响我的老师"
  },
  {
    "id": "mss3-035",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a time you repaired something. You should say what the object was, what was wrong with it, how you fixed it, and how you felt about the result.",
    "promptZh": "描述一次你修理东西的经历。说明那是什么物品、出了什么问题、你是怎么修好的，以及你对结果的感受。",
    "transcript": "Um, once I fixed my bicycle wheel with my uncle. It was last summer, and one morning I found that the back tyre was flat before I had to go to a football match. My uncle has a small shed full of tools, so he said we could repair it together instead of taking it to a shop. I did not know anything about bikes, so he showed me how to take off the wheel and find the hole in the inner tube. We put it in a bowl of water and saw little bubbles coming from one spot. Then I put a patch on it and pumped the tyre up again. It took about forty minutes, and my hands were black with oil. I was quite proud of myself, and I even made it to the match in time. Now I want to learn more simple repairs.",
    "wordCount": 148,
    "durationSeconds": 71,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5,
        "comment": "Speech on fixing a bicycle is fairly clear, yet hesitation and repeated phrases make the middle of the answer difficult to follow.",
        "commentZh": "关于修自行车的表达还算清楚，但犹豫和重复短语让回答中段难以跟上。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Word choice around fixing a bicycle is simple; some expressions are paraphrased clumsily because the exact phrase is missing.",
        "commentZh": "围绕修自行车的选词较简单，由于缺少准确表达，一些释义显得生硬。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "The speaker handles short structures on fixing a bicycle reasonably, but longer sentences lose control halfway through.",
        "commentZh": "说话者能较好地处理修自行车的短结构，但较长句子说到一半就失去控制。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: individual words about fixing a bicycle are recognisable, but rhythm and word stress need clearer contrast.",
        "commentZh": "据文本估计：与修自行车有关的单词尚可辨认，但节奏和词重音需更明显的对比。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about fixing a bicycle despite hesitation",
      "A relevant personal example connected to fixing a bicycle",
      "The main idea about fixing a bicycle is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论修自行车",
      "包含与修自行车相关的个人例子",
      "关于修自行车的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about fixing a bicycle",
      "Learn five topic collocations about fixing a bicycle and use them once each",
      "Check verb tenses and articles in longer sentences about fixing a bicycle"
    ],
    "improvementsZh": [
      "谈论修自行车时用短暂停顿代替填充词",
      "学习五个与修自行车相关的搭配并各用一次",
      "检查谈论修自行车的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about fixing a bicycle and count the fillers.",
      "Prepare three specific details about fixing a bicycle before the next practice.",
      "Learn five collocations on fixing a bicycle and use them once."
    ],
    "tipsZh": [
      "录一段关于修自行车的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于修自行车的具体细节。",
      "学习五个与修自行车相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "fixing a bicycle",
    "topicZh": "修自行车"
  },
  {
    "id": "mss3-036",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a public event you attended. You should say what the event was, where and when it happened, who you went with, and what you enjoyed about it.",
    "promptZh": "描述一次你参加过的公共活动。说明活动是什么、在哪里和何时举行、你和谁一起去，以及你喜欢它的什么。",
    "transcript": "A public event I remember clearly is a lantern parade in my city last autumn. It took place on a Saturday evening along the river, and people of all ages gathered with paper lanterns they had made in workshops during the week. I went with two friends from university, and we each carried a small lantern with a different animal painted on it. There were drummers at the front of the parade, and local food stalls had been set up near the bridge, so the whole evening felt like a festival. What I liked most was how simple it was: no big stage or famous singers, just families walking together and children running around. Along the riverbank, hundreds of lanterns reflected in the water and it looked beautiful in the dark. The only problem was getting home afterwards, because the buses were completely full. Even so, I would go again.",
    "wordCount": 150,
    "durationSeconds": 71,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "There is a clear line of thought about a public event, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于公共活动的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Word choice for a public event is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于公共活动的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Control of grammar on a public event is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对公共活动的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: key words on a public event are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：公共活动的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on a public event with a clear overall structure",
      "Supports the view on a public event with relevant detail",
      "Uses connecting words to guide the listener through a public event"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于公共活动的回答",
      "用相关细节支撑关于公共活动的观点",
      "使用连接词引导听者理解公共活动"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining a public event",
      "Use more precise vocabulary about a public event instead of general words",
      "Work on complex clauses so ideas about a public event stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释公共活动时减少重复的句子开头",
      "多用与公共活动相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达公共活动的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about a public event and count the fillers.",
      "Prepare three specific details about a public event before the next practice.",
      "Learn five collocations on a public event and use them once."
    ],
    "tipsZh": [
      "录一段关于公共活动的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于公共活动的具体细节。",
      "学习五个与公共活动相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a public event",
    "topicZh": "公共活动"
  },
  {
    "id": "mss3-037",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a book you have read more than once. You should say what the book is, when you first read it, why you read it again, and what you noticed the second time.",
    "promptZh": "描述一本你读过不止一次的书。说明这是什么书、你第一次读是什么时候、为什么重读，以及第二次读时你注意到了什么。",
    "transcript": "The book I have returned to more than any other is The Remains of the Day by Kazuo Ishiguro. I first read it as an undergraduate, and if I am honest I simply felt sorry for the butler without noticing how carefully his own account conceals the truth. When I read it again in my late twenties, the whole novel seemed to shift: the small evasions in his narration became the most interesting part, and I found myself rereading passages to check whether I had missed a clue. What I admire is the restraint. Ishiguro never tells you directly how to judge Stevens, so you have to weigh his loyalty against the opportunities he quietly lets slip. I have probably read it three times now, and each time my sympathy is a little more complicated. I keep lending it to friends and buying replacements, which I suppose is the surest sign that a book matters to me.",
    "wordCount": 157,
    "durationSeconds": 69,
    "overallBand": 8,
    "bandLabel": "IELTS Band 8.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8.5,
        "comment": "The response on a book I reread is fluent and well organised, with natural pauses used for emphasis rather than hesitation.",
        "commentZh": "关于重读的书的回答流利且条理清晰，自然停顿用于强调而非犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Vocabulary for a book I reread is precise, wide-ranging and idiomatic, with natural collocations throughout.",
        "commentZh": "谈论重读的书的词汇精准、丰富且地道，搭配自然贯穿全篇。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8,
        "comment": "Grammar on a book I reread is varied and consistently accurate, with sophisticated structures used naturally.",
        "commentZh": "关于重读的书的语法多样且始终准确，复杂结构使用自然。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: varied stress, natural chunking and precise sounds on a book I reread would support effortless listening.",
        "commentZh": "据文本估计：重读的书相关的重音变化、自然意群和精准发音应让人轻松听懂。"
      }
    ],
    "strengths": [
      "Discusses a book I reread with confidence and a natural speaking style",
      "Uses precise, varied vocabulary about a book I reread without sounding rehearsed",
      "Organises complex ideas about a book I reread effortlessly for the listener"
    ],
    "strengthsZh": [
      "以自信自然的表达风格讨论重读的书",
      "关于重读的书的词汇精准多样，且不显背诵",
      "能毫不费力地为听者组织关于重读的书的复杂观点"
    ],
    "improvements": [
      "Add one more concrete example about a book I reread to balance the abstract points",
      "Keep the closing point on a book I reread as tight as the opening",
      "Vary register slightly to make the discussion of a book I reread even more engaging"
    ],
    "improvementsZh": [
      "为重读的书再补一个具体例子，以平衡抽象论述",
      "让关于重读的书的结尾与开头一样紧凑",
      "略微调整语体，让关于重读的书的讨论更有吸引力"
    ],
    "tips": [
      "Record a two-minute answer about a book I reread and mark every repeated word.",
      "Practise linking two contrasting ideas about a book I reread with a concession phrase.",
      "Learn five collocations on a book I reread and use them once."
    ],
    "tipsZh": [
      "录一段关于重读的书的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于重读的书的两个对立观点。",
      "学习五个与重读的书相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a book I reread",
    "topicZh": "重读的书"
  },
  {
    "id": "mss3-038",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a time you got lost. You should say where you were, why you got lost, what you did, and how the experience ended.",
    "promptZh": "描述一次你迷路的经历。说明你在哪里、为什么迷路、你做了什么，以及这件事最后如何结束。",
    "transcript": "Um, I got lost once in a big city when I was travelling alone two years ago. I was trying to find a museum, and I had saved the address on my phone, but my battery died because I had used the map all morning. I walked in the wrong direction for about twenty minutes, and nothing looked familiar. In the end I went into a small bookshop and asked the woman at the counter for help. She was very kind, and she drew a simple map on a piece of paper and told me to take two left turns. I found the museum after about ten minutes, and I was so relieved. After that I started carrying a paper map and a power bank in my bag. It was frustrating at the time, but now it is a funny story.",
    "wordCount": 141,
    "durationSeconds": 68,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas about getting lost come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "迷路的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "The speaker has enough everyday words to discuss getting lost, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论迷路，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Basic grammar for discussing getting lost is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论迷路的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around getting lost would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕迷路的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about getting lost despite hesitation",
      "A relevant personal example connected to getting lost",
      "The main idea about getting lost is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论迷路",
      "包含与迷路相关的个人例子",
      "关于迷路的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about getting lost",
      "Learn five topic collocations about getting lost and use them once each",
      "Check verb tenses and articles in longer sentences about getting lost"
    ],
    "improvementsZh": [
      "谈论迷路时用短暂停顿代替填充词",
      "学习五个与迷路相关的搭配并各用一次",
      "检查谈论迷路的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about getting lost and count the fillers.",
      "Prepare three specific details about getting lost before the next practice.",
      "Learn five collocations on getting lost and use them once."
    ],
    "tipsZh": [
      "录一段关于迷路的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于迷路的具体细节。",
      "学习五个与迷路相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "getting lost",
    "topicZh": "迷路"
  },
  {
    "id": "mss3-039",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a hobby you had as a child. You should say what it was, how you started it, what you did with it, and whether you still do it now.",
    "promptZh": "描述一个你小时候的爱好。说明它是什么、你是怎么开始的、你在这上面做些什么，以及你现在是否还在做。",
    "transcript": "When I was a child, my main hobby was collecting stamps. It started because my grandfather had an old album from his days as a sailor, and I was fascinated by the pictures of ships and foreign places. Every time relatives visited, they would bring me envelopes from letters, and I would cut off the stamps carefully and soak them in water so they came off the paper. I did not care much about the value of the stamps; I just liked sorting them by country and colour and finding out what the buildings were. I kept the albums on the shelf above my bed and used to look at them when I could not sleep. I stopped collecting when I was about fifteen, when schoolwork and football took up my time, but the albums are still at my parents' house. Last year I opened one again and remembered every trip and every visitor.",
    "wordCount": 154,
    "durationSeconds": 73,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The speaker sustains the answer on a childhood hobby well, using basic discourse markers but occasionally losing momentum.",
        "commentZh": "说话者能较好地持续谈论童年爱好，会使用基础话语标记，但偶尔失去节奏。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "There is some topic vocabulary about a childhood hobby and occasional less common expressions, but repetition still appears.",
        "commentZh": "谈及童年爱好时有一些主题词汇和少量较不常见的表达，但重复仍然存在。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "The speaker attempts complex structures about a childhood hobby with partial success and a few recurring errors.",
        "commentZh": "说话者尝试使用关于童年爱好的复杂结构，部分成功，但有些错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: the message about a childhood hobby is easy to follow, but rhythm and emphasis are somewhat even.",
        "commentZh": "据文本估计：关于童年爱好的信息容易跟上，但节奏和强调略显平均。"
      }
    ],
    "strengths": [
      "Sustains the answer on a childhood hobby with a clear overall structure",
      "Supports the view on a childhood hobby with relevant detail",
      "Uses connecting words to guide the listener through a childhood hobby"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于童年爱好的回答",
      "用相关细节支撑关于童年爱好的观点",
      "使用连接词引导听者理解童年爱好"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining a childhood hobby",
      "Use more precise vocabulary about a childhood hobby instead of general words",
      "Work on complex clauses so ideas about a childhood hobby stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释童年爱好时减少重复的句子开头",
      "多用与童年爱好相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达童年爱好的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about a childhood hobby and count the fillers.",
      "Prepare three specific details about a childhood hobby before the next practice.",
      "Learn five collocations on a childhood hobby and use them once."
    ],
    "tipsZh": [
      "录一段关于童年爱好的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于童年爱好的具体细节。",
      "学习五个与童年爱好相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a childhood hobby",
    "topicZh": "童年爱好"
  },
  {
    "id": "mss3-040",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a piece of advice that was useful to you. You should say who gave it to you, what the advice was, when you used it, and why it helped.",
    "promptZh": "描述一条对你有用的建议。说明是谁给你的、建议内容是什么、你什么时候用到了它，以及它为什么有帮助。",
    "transcript": "The best piece of advice I have ever received came from my first manager, who told me to finish a rough draft before trying to make anything perfect. At the time I was working on my first big project report, and I was spending hours rewriting the opening paragraph while the rest of the document was still empty. She sat down beside me and said that a complete messy draft is far more useful than a perfect first page, because it shows you what the argument actually looks like. I followed her advice and produced the whole thing in one afternoon, then spent the next day improving it. It sounds obvious when I repeat it, but it changed the way I work. I used to confuse polishing with progress, and now I recognize that fear of making mistakes is often what causes delays. I still pass that advice on to new colleagues.",
    "wordCount": 152,
    "durationSeconds": 69,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Coherence on useful advice is strong, although a few unnecessary repetitions slightly slow the delivery.",
        "commentZh": "有用的建议的连贯性很强，但少量不必要的重复略微拖慢了表达。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "The answer on useful advice shows good control of less common vocabulary and paraphrases ideas effectively.",
        "commentZh": "关于有用的建议的回答显示对较不常见词汇的良好掌握，并能有效转述观点。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Complex sentences about useful advice are generally well formed, with occasional small errors under longer turns.",
        "commentZh": "关于有用的建议的复杂句通常结构完整，长段表达中偶有小错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: sounds and word stress on useful advice are mostly precise, with only minor L1 traces.",
        "commentZh": "据文本估计：有用的建议相关的音素和词重音大多精准，仅带轻微母语痕迹。"
      }
    ],
    "strengths": [
      "Develops ideas about useful advice fluently and at length",
      "Uses topic-specific vocabulary about useful advice with good control",
      "Links ideas on useful advice with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于有用的建议的观点",
      "对有用的建议相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于有用的建议的观点"
    ],
    "improvements": [
      "Develop the counter-argument around useful advice more fully",
      "Avoid overusing one discourse marker when discussing useful advice",
      "Fine-tune word stress and intonation on key terms about useful advice"
    ],
    "improvementsZh": [
      "更充分地展开关于有用的建议的反方观点",
      "讨论有用的建议时避免过度使用同一个话语标记",
      "微调有用的建议关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about useful advice and mark every repeated word.",
      "Practise linking two contrasting ideas about useful advice with a concession phrase.",
      "Learn five collocations on useful advice and use them once."
    ],
    "tipsZh": [
      "录一段关于有用的建议的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于有用的建议的两个对立观点。",
      "学习五个与有用的建议相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "useful advice",
    "topicZh": "有用的建议"
  },
  {
    "id": "mss3-041",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a time you saved money. You should say what you wanted to save money for or on, what you did, how much you saved, and how you felt about it.",
    "promptZh": "描述一次你省钱的经历。说明你想为什么省钱或在什么方面省钱、你做了什么、省了多少，以及你的感受。",
    "transcript": "A time I managed to save a useful amount of money was when I decided to repair my old washing machine instead of replacing it. It had started making a loud noise during the spin cycle, and two people told me I should just buy a new one because repairs were not worth it. I asked a neighbour who used to work as an electrician to take a look, and he said the problem was a worn belt that cost less than ten pounds. I ordered the part online, watched a short video about how to fit it, and we spent an afternoon taking the back off the machine. It was awkward and a bit dirty, but it worked perfectly afterwards and has lasted another three years. In total I spent about twenty pounds instead of four hundred. The experience also made me more willing to try fixing things before throwing them away.",
    "wordCount": 153,
    "durationSeconds": 71,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "The response on saving money is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于省钱的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Vocabulary on saving money is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于省钱的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex sentences about saving money is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于省钱的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: pronunciation of saving money vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：省钱相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on saving money with a clear overall structure",
      "Supports the view on saving money with relevant detail",
      "Uses connecting words to guide the listener through saving money"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于省钱的回答",
      "用相关细节支撑关于省钱的观点",
      "使用连接词引导听者理解省钱"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining saving money",
      "Use more precise vocabulary about saving money instead of general words",
      "Work on complex clauses so ideas about saving money stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释省钱时减少重复的句子开头",
      "多用与省钱相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达省钱的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about saving money and count the fillers.",
      "Prepare three specific details about saving money before the next practice.",
      "Learn five collocations on saving money and use them once."
    ],
    "tipsZh": [
      "录一段关于省钱的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于省钱的具体细节。",
      "学习五个与省钱相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "saving money",
    "topicZh": "省钱"
  },
  {
    "id": "mss3-042",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a festival in your town or city. You should say when it takes place, what people do, who you go with, and why you like it.",
    "promptZh": "描述你所在城镇或城市的一个节日。说明它在什么时候举行、人们会做什么、你和谁一起去，以及你为什么喜欢它。",
    "transcript": "Um, in my town there is a small festival every summer called the flower festival. It happens in June, and people decorate the main street with flowers and paper flags. It is not very big, but there is music and a small market where farmers sell cheese, honey and cakes. Last year I went with my parents and my little cousin. We watched a parade with children in costumes and then ate ice cream by the river. My cousin won a small prize in a painting game, and she was very excited. I like this festival because I always see people I have not met for a long time. The town is crowded that day, but the atmosphere is friendly. It is my favourite day of the year.",
    "wordCount": 128,
    "durationSeconds": 62,
    "overallBand": 5,
    "bandLabel": "IELTS Band 5.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas about a local festival come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "地方节日的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "The speaker has enough everyday words to discuss a local festival, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论地方节日，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5,
        "comment": "Basic grammar for discussing a local festival is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论地方节日的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around a local festival would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕地方节日的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about a local festival despite hesitation",
      "A relevant personal example connected to a local festival",
      "The main idea about a local festival is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论地方节日",
      "包含与地方节日相关的个人例子",
      "关于地方节日的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about a local festival",
      "Learn five topic collocations about a local festival and use them once each",
      "Check verb tenses and articles in longer sentences about a local festival"
    ],
    "improvementsZh": [
      "谈论地方节日时用短暂停顿代替填充词",
      "学习五个与地方节日相关的搭配并各用一次",
      "检查谈论地方节日的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about a local festival and count the fillers.",
      "Prepare three specific details about a local festival before the next practice.",
      "Learn five collocations on a local festival and use them once."
    ],
    "tipsZh": [
      "录一段关于地方节日的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于地方节日的具体细节。",
      "学习五个与地方节日相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a local festival",
    "topicZh": "地方节日"
  },
  {
    "id": "mss3-043",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a walk you remember well. You should say where you walked, who was with you, what happened during the walk, and why you remember it.",
    "promptZh": "描述一次你记忆深刻的步行。说明你走在哪里、和谁一起、途中发生了什么，以及你为什么记得它。",
    "transcript": "The walk I remember most vividly was a coastal path I took with my sister about three years ago. We had planned a long hike along the cliffs, but the weather forecast was so bad that we nearly cancelled. In the end we decided to go for just an hour before the rain arrived, and that hour turned into four. The path kept curving around headlands, and each time we thought we had seen the best view, another bay appeared below us with water so clear that you could see the rocks under the surface. We hardly met anyone, apart from a farmer walking his dog and two cyclists pushing their bikes uphill. The wind was strong enough to make conversation difficult, so we walked in a comfortable silence for long stretches. When the rain finally caught us, we sheltered in a bus stop and laughed about how soaked we were. I think that walk matters to me because it reminded me that the best days are often unplanned.",
    "wordCount": 169,
    "durationSeconds": 76,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "The speaker discusses an unforgettable walk at length with natural pacing and effective signposting.",
        "commentZh": "说话者能自然地长篇谈论难忘的徒步，节奏自然且过渡清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Lexical choices around an unforgettable walk are specific and expressive, with only one or two slightly awkward phrases.",
        "commentZh": "围绕难忘的徒步的选词具体而富有表现力，只有一两处措辞略显别扭。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Grammar in the answer on an unforgettable walk is flexible and mostly accurate, including conditionals and relative clauses.",
        "commentZh": "关于难忘的徒步的语法灵活且大体准确，包括条件句和关系从句。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: the speaker communicates an unforgettable walk clearly, using varied stress to highlight key points.",
        "commentZh": "据文本估计：说话者能清楚表达难忘的徒步，并用重音变化突出要点。"
      }
    ],
    "strengths": [
      "Develops ideas about an unforgettable walk fluently and at length",
      "Uses topic-specific vocabulary about an unforgettable walk with good control",
      "Links ideas on an unforgettable walk with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于难忘的徒步的观点",
      "对难忘的徒步相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于难忘的徒步的观点"
    ],
    "improvements": [
      "Develop the counter-argument around an unforgettable walk more fully",
      "Avoid overusing one discourse marker when discussing an unforgettable walk",
      "Fine-tune word stress and intonation on key terms about an unforgettable walk"
    ],
    "improvementsZh": [
      "更充分地展开关于难忘的徒步的反方观点",
      "讨论难忘的徒步时避免过度使用同一个话语标记",
      "微调难忘的徒步关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about an unforgettable walk and mark every repeated word.",
      "Practise linking two contrasting ideas about an unforgettable walk with a concession phrase.",
      "Learn five collocations on an unforgettable walk and use them once."
    ],
    "tipsZh": [
      "录一段关于难忘的徒步的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于难忘的徒步的两个对立观点。",
      "学习五个与难忘的徒步相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "an unforgettable walk",
    "topicZh": "难忘的徒步"
  },
  {
    "id": "mss3-044",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a time you had to write something difficult. You should say what you had to write, who it was for, why it was difficult, and what happened after you sent it.",
    "promptZh": "描述一次你不得不写一些难写内容的经历。说明你要写什么、写给谁、为什么难写，以及发出后发生了什么。",
    "transcript": "I once had to write a difficult email to a client to explain that we could not deliver a website by the agreed deadline. It was my first job after university, and I was terrified because the client had already postponed the launch of her shop twice. I spent nearly an hour choosing every word. I started by apologizing clearly, then explained the specific reason for the delay instead of hiding behind vague excuses. I also offered two options: either launch with fewer features on the original date or wait ten days for the complete version. I checked the email with my manager before sending it, and she changed a few phrases to make it sound more direct. The client replied within an hour and chose the second option, and she actually thanked us for being honest. It taught me that bad news is easier to accept when it comes with a plan.",
    "wordCount": 153,
    "durationSeconds": 72,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "There is a clear line of thought about a difficult email, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于难写的邮件的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Word choice for a difficult email is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于难写的邮件的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "Control of grammar on a difficult email is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对难写的邮件的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: key words on a difficult email are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：难写的邮件的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on a difficult email with a clear overall structure",
      "Supports the view on a difficult email with relevant detail",
      "Uses connecting words to guide the listener through a difficult email"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于难写的邮件的回答",
      "用相关细节支撑关于难写的邮件的观点",
      "使用连接词引导听者理解难写的邮件"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining a difficult email",
      "Use more precise vocabulary about a difficult email instead of general words",
      "Work on complex clauses so ideas about a difficult email stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释难写的邮件时减少重复的句子开头",
      "多用与难写的邮件相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达难写的邮件的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about a difficult email and count the fillers.",
      "Prepare three specific details about a difficult email before the next practice.",
      "Learn five collocations on a difficult email and use them once."
    ],
    "tipsZh": [
      "录一段关于难写的邮件的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于难写的邮件的具体细节。",
      "学习五个与难写的邮件相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a difficult email",
    "topicZh": "难写的邮件"
  },
  {
    "id": "mss3-045",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a small business you admire. You should say what the business is, how you know about it, what makes it successful, and why you admire it.",
    "promptZh": "描述一家你欣赏的小企业。说明它是什么企业、你是怎么知道的、它成功在哪里，以及你为什么欣赏它。",
    "transcript": "There is a family-run bakery a few streets from where I live that I admire enormously. It has been open for over thirty years, and the same couple still arrive at half past four every morning to mix dough before the first customers appear. What impresses me is not only the quality of the bread but the way they have adapted without losing their character. When a large supermarket opened nearby, they did not try to compete on price or turn the place into a trendy café; instead they started baking a wider range of traditional loaves and allowed local restaurants to collect orders on credit. During the pandemic they set up a simple online payment system so older customers could collect bread without coming inside. The owner knows most people by name, and she remembers which loaf they usually buy. That combination of craft, stubbornness and quiet common sense is rare, and I would rather spend my money there than anywhere else.",
    "wordCount": 163,
    "durationSeconds": 72,
    "overallBand": 8,
    "bandLabel": "IELTS Band 8.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8.5,
        "comment": "The response on a small business is fluent and well organised, with natural pauses used for emphasis rather than hesitation.",
        "commentZh": "关于小微企业的回答流利且条理清晰，自然停顿用于强调而非犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Vocabulary for a small business is precise, wide-ranging and idiomatic, with natural collocations throughout.",
        "commentZh": "谈论小微企业的词汇精准、丰富且地道，搭配自然贯穿全篇。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8.5,
        "comment": "Grammar on a small business is varied and consistently accurate, with sophisticated structures used naturally.",
        "commentZh": "关于小微企业的语法多样且始终准确，复杂结构使用自然。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8,
        "comment": "Estimated from the transcript: varied stress, natural chunking and precise sounds on a small business would support effortless listening.",
        "commentZh": "据文本估计：小微企业相关的重音变化、自然意群和精准发音应让人轻松听懂。"
      }
    ],
    "strengths": [
      "Discusses a small business with confidence and a natural speaking style",
      "Uses precise, varied vocabulary about a small business without sounding rehearsed",
      "Organises complex ideas about a small business effortlessly for the listener"
    ],
    "strengthsZh": [
      "以自信自然的表达风格讨论小微企业",
      "关于小微企业的词汇精准多样，且不显背诵",
      "能毫不费力地为听者组织关于小微企业的复杂观点"
    ],
    "improvements": [
      "Add one more concrete example about a small business to balance the abstract points",
      "Keep the closing point on a small business as tight as the opening",
      "Vary register slightly to make the discussion of a small business even more engaging"
    ],
    "improvementsZh": [
      "为小微企业再补一个具体例子，以平衡抽象论述",
      "让关于小微企业的结尾与开头一样紧凑",
      "略微调整语体，让关于小微企业的讨论更有吸引力"
    ],
    "tips": [
      "Record a two-minute answer about a small business and mark every repeated word.",
      "Practise linking two contrasting ideas about a small business with a concession phrase.",
      "Learn five collocations on a small business and use them once."
    ],
    "tipsZh": [
      "录一段关于小微企业的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于小微企业的两个对立观点。",
      "学习五个与小微企业相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a small business",
    "topicZh": "小微企业"
  },
  {
    "id": "mss3-046",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a tool or object you use often. You should say what it is, where you got it, how you use it, and why it is important to you.",
    "promptZh": "描述一件你经常使用的工具或物品。说明它是什么、你从哪里得到的、你如何使用它，以及它为什么对你重要。",
    "transcript": "Um, a tool I use every day is my old pocket knife. My father gave it to me when I moved into my first flat, and I did not think I would use it so much. I use it to open boxes when I order things online, to cut fruit, and sometimes to tighten a screw on a chair or a cupboard. It is small and not expensive, but it is well made. Once I used it to open a jammed window in my kitchen, and another time I cut some string to tie up old newspapers. My friends laugh at me because I always have it in my bag, but then they ask me to borrow it. I know I should not carry it on planes, so when I travel I leave it at home. It is just a simple thing, but it makes daily life easier.",
    "wordCount": 148,
    "durationSeconds": 71,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas about a useful tool come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "常用工具的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "The speaker has enough everyday words to discuss a useful tool, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论常用工具，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Basic grammar for discussing a useful tool is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论常用工具的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around a useful tool would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕常用工具的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about a useful tool despite hesitation",
      "A relevant personal example connected to a useful tool",
      "The main idea about a useful tool is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论常用工具",
      "包含与常用工具相关的个人例子",
      "关于常用工具的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about a useful tool",
      "Learn five topic collocations about a useful tool and use them once each",
      "Check verb tenses and articles in longer sentences about a useful tool"
    ],
    "improvementsZh": [
      "谈论常用工具时用短暂停顿代替填充词",
      "学习五个与常用工具相关的搭配并各用一次",
      "检查谈论常用工具的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about a useful tool and count the fillers.",
      "Prepare three specific details about a useful tool before the next practice.",
      "Learn five collocations on a useful tool and use them once."
    ],
    "tipsZh": [
      "录一段关于常用工具的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于常用工具的具体细节。",
      "学习五个与常用工具相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a useful tool",
    "topicZh": "常用工具"
  },
  {
    "id": "mss3-047",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a time you changed your mind about something. You should say what you changed your mind about, why you had thought differently before, what made you change, and how you feel now.",
    "promptZh": "描述一次你改变想法的经历。说明你改变了什么看法、你以前为什么那样想、是什么让你改变，以及你现在怎么看。",
    "transcript": "I changed my mind about working from home after the pandemic. Before that, I was convinced that remote work was less productive and that teams needed to be in the same room to cooperate properly. Then my company sent everyone home for a few months, and I had to admit that my own work did not suffer at all. In fact, without the constant interruptions of an open-plan office, I finished tasks more quickly and had fewer headaches at the end of the day. What really shifted my view was a project where we worked across three cities; because we wrote everything down clearly, our communication actually improved. I still think there are things you lose when you never meet in person, especially informal conversations and training younger colleagues. So I did not become a complete convert; I now believe a mixture of office and home is best. But I was wrong to be so absolute before trying it.",
    "wordCount": 159,
    "durationSeconds": 73,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The speaker discusses changing my mind at length with natural pacing and effective signposting.",
        "commentZh": "说话者能自然地长篇谈论改变想法，节奏自然且过渡清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Lexical choices around changing my mind are specific and expressive, with only one or two slightly awkward phrases.",
        "commentZh": "围绕改变想法的选词具体而富有表现力，只有一两处措辞略显别扭。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Grammar in the answer on changing my mind is flexible and mostly accurate, including conditionals and relative clauses.",
        "commentZh": "关于改变想法的语法灵活且大体准确，包括条件句和关系从句。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: the speaker communicates changing my mind clearly, using varied stress to highlight key points.",
        "commentZh": "据文本估计：说话者能清楚表达改变想法，并用重音变化突出要点。"
      }
    ],
    "strengths": [
      "Develops ideas about changing my mind fluently and at length",
      "Uses topic-specific vocabulary about changing my mind with good control",
      "Links ideas on changing my mind with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于改变想法的观点",
      "对改变想法相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于改变想法的观点"
    ],
    "improvements": [
      "Develop the counter-argument around changing my mind more fully",
      "Avoid overusing one discourse marker when discussing changing my mind",
      "Fine-tune word stress and intonation on key terms about changing my mind"
    ],
    "improvementsZh": [
      "更充分地展开关于改变想法的反方观点",
      "讨论改变想法时避免过度使用同一个话语标记",
      "微调改变想法关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about changing my mind and mark every repeated word.",
      "Practise linking two contrasting ideas about changing my mind with a concession phrase.",
      "Learn five collocations on changing my mind and use them once."
    ],
    "tipsZh": [
      "录一段关于改变想法的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于改变想法的两个对立观点。",
      "学习五个与改变想法相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "changing my mind",
    "topicZh": "改变想法"
  },
  {
    "id": "mss3-048",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a neighbour you know well. You should say who the neighbour is, how long you have known them, what you do together or for each other, and what kind of person they are.",
    "promptZh": "描述一位你很熟悉的邻居。说明这位邻居是谁、你认识他或她多久了、你们一起做什么或互相帮助什么，以及他或她是什么样的人。",
    "transcript": "The neighbour I know best is a retired man called Mr Chen who lives across the corridor from my flat. He used to be a primary school teacher, and he is now in his seventies. When I moved in three years ago, he knocked on my door to introduce himself and gave me a small box of tea from his hometown. Since then we have become good friends in a quiet way. He feeds the stray cats in the courtyard every evening, and he grows herbs and tomatoes on his balcony. I sometimes help him carry heavy things, and he gives me cooking advice and keeps an eye on my flat when I go away. He loves telling stories about the old neighbourhood, which has changed a lot over the years. I feel lucky to have such a reliable neighbour.",
    "wordCount": 140,
    "durationSeconds": 66,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "There is a clear line of thought about a neighbour, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于邻居的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Word choice for a neighbour is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于邻居的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Control of grammar on a neighbour is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对邻居的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: key words on a neighbour are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：邻居的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on a neighbour with a clear overall structure",
      "Supports the view on a neighbour with relevant detail",
      "Uses connecting words to guide the listener through a neighbour"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于邻居的回答",
      "用相关细节支撑关于邻居的观点",
      "使用连接词引导听者理解邻居"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining a neighbour",
      "Use more precise vocabulary about a neighbour instead of general words",
      "Work on complex clauses so ideas about a neighbour stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释邻居时减少重复的句子开头",
      "多用与邻居相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达邻居的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about a neighbour and count the fillers.",
      "Prepare three specific details about a neighbour before the next practice.",
      "Learn five collocations on a neighbour and use them once."
    ],
    "tipsZh": [
      "录一段关于邻居的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于邻居的具体细节。",
      "学习五个与邻居相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a neighbour",
    "topicZh": "邻居"
  },
  {
    "id": "mss3-049",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a course you would like to take in the future. You should say what the course is, where you could take it, why you are interested in it, and what you hope to gain from it.",
    "promptZh": "描述一门你将来想上的课程。说明这是什么课程、你可以在哪里上、你为什么感兴趣，以及你希望从中收获什么。",
    "transcript": "A course I would really like to take is a photography course at the community arts centre near my office. I have enjoyed taking pictures for years, but I have never learned how to use my camera properly, so I mostly rely on automatic settings. The course I found lasts twelve weeks, one evening a week, and it covers light, composition and editing. What attracts me most is that each student has to complete a small exhibition at the end, which would give me a reason to finish a project instead of leaving hundreds of photos on my computer. The only problem is the price: it costs about three hundred euros, and the classes are on Tuesdays when I sometimes work late. I am planning to save a little each month and ask my manager to change my Tuesday schedule. I think it would be a good way to meet people with similar interests too.",
    "wordCount": 155,
    "durationSeconds": 72,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response on a course to take is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于想上的课程的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Vocabulary on a course to take is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于想上的课程的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex sentences about a course to take is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于想上的课程的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: pronunciation of a course to take vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：想上的课程相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on a course to take with a clear overall structure",
      "Supports the view on a course to take with relevant detail",
      "Uses connecting words to guide the listener through a course to take"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于想上的课程的回答",
      "用相关细节支撑关于想上的课程的观点",
      "使用连接词引导听者理解想上的课程"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining a course to take",
      "Use more precise vocabulary about a course to take instead of general words",
      "Work on complex clauses so ideas about a course to take stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释想上的课程时减少重复的句子开头",
      "多用与想上的课程相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达想上的课程的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about a course to take and count the fillers.",
      "Prepare three specific details about a course to take before the next practice.",
      "Learn five collocations on a course to take and use them once."
    ],
    "tipsZh": [
      "录一段关于想上的课程的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于想上的课程的具体细节。",
      "学习五个与想上的课程相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a course to take",
    "topicZh": "想上的课程"
  },
  {
    "id": "mss3-050",
    "test": "IELTS",
    "part": "Part 2 (Cue Card)",
    "prompt": "Describe a journey you remember. You should say where you were going, how you travelled, what happened on the way, and why you remember it.",
    "promptZh": "描述一次你记得的旅程。说明你要去哪里、你如何出行、途中发生了什么，以及你为什么记得它。",
    "transcript": "Um, a bus journey I will never forget happened two years ago when I was going home for the New Year holiday. The bus was supposed to leave at nine in the morning, but there was heavy snow and we waited on the bus for almost two hours before it moved. Then the road was very slow, and what should have been four hours became eight. But the atmosphere on the bus was actually quite nice. A woman shared her oranges with the people around her, and a young father played songs on his phone for his little son. I talked to an old man next to me for a long time, and he told me about his years working on a farm. We finally arrived after dark, and my mother was waiting for me with hot soup. Usually I hate delays, but that day I did not mind so much.",
    "wordCount": 151,
    "durationSeconds": 72,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas about a memorable bus journey come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "难忘的巴士之旅的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "The speaker has enough everyday words to discuss a memorable bus journey, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论难忘的巴士之旅，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Basic grammar for discussing a memorable bus journey is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论难忘的巴士之旅的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around a memorable bus journey would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕难忘的巴士之旅的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about a memorable bus journey despite hesitation",
      "A relevant personal example connected to a memorable bus journey",
      "The main idea about a memorable bus journey is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论难忘的巴士之旅",
      "包含与难忘的巴士之旅相关的个人例子",
      "关于难忘的巴士之旅的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about a memorable bus journey",
      "Learn five topic collocations about a memorable bus journey and use them once each",
      "Check verb tenses and articles in longer sentences about a memorable bus journey"
    ],
    "improvementsZh": [
      "谈论难忘的巴士之旅时用短暂停顿代替填充词",
      "学习五个与难忘的巴士之旅相关的搭配并各用一次",
      "检查谈论难忘的巴士之旅的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about a memorable bus journey and count the fillers.",
      "Prepare three specific details about a memorable bus journey before the next practice.",
      "Learn five collocations on a memorable bus journey and use them once."
    ],
    "tipsZh": [
      "录一段关于难忘的巴士之旅的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于难忘的巴士之旅的具体细节。",
      "学习五个与难忘的巴士之旅相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "a memorable bus journey",
    "topicZh": "难忘的巴士之旅"
  },
  {
    "id": "mss3-051",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Should public libraries receive more government funding than they do today? Why?",
    "promptZh": "公共图书馆是否应该获得比现在更多的政府拨款？为什么？",
    "transcript": "I think they probably should, although I would not pretend that libraries are the only service worth funding. The reason I would prioritise them is that they serve people who have very few other places to go. A teenager revising for exams, an older person who wants to use the internet or someone who cannot afford books all find the same free, quiet space. In my experience, libraries also do far more than lend books: they run reading groups, help people apply for jobs and give children a safe place after school. Having said that, simply pouring money into old buildings will not help if opening hours are cut or staff are poorly trained. So I would support an increase, but I would expect libraries to show how they are using it. Overall, I see them as basic local infrastructure rather than a luxury.",
    "wordCount": 144,
    "durationSeconds": 66,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "The speaker discusses library funding at length with natural pacing and effective signposting.",
        "commentZh": "说话者能自然地长篇谈论图书馆经费，节奏自然且过渡清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Lexical choices around library funding are specific and expressive, with only one or two slightly awkward phrases.",
        "commentZh": "围绕图书馆经费的选词具体而富有表现力，只有一两处措辞略显别扭。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Grammar in the answer on library funding is flexible and mostly accurate, including conditionals and relative clauses.",
        "commentZh": "关于图书馆经费的语法灵活且大体准确，包括条件句和关系从句。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: the speaker communicates library funding clearly, using varied stress to highlight key points.",
        "commentZh": "据文本估计：说话者能清楚表达图书馆经费，并用重音变化突出要点。"
      }
    ],
    "strengths": [
      "Develops ideas about library funding fluently and at length",
      "Uses topic-specific vocabulary about library funding with good control",
      "Links ideas on library funding with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于图书馆经费的观点",
      "对图书馆经费相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于图书馆经费的观点"
    ],
    "improvements": [
      "Develop the counter-argument around library funding more fully",
      "Avoid overusing one discourse marker when discussing library funding",
      "Fine-tune word stress and intonation on key terms about library funding"
    ],
    "improvementsZh": [
      "更充分地展开关于图书馆经费的反方观点",
      "讨论图书馆经费时避免过度使用同一个话语标记",
      "微调图书馆经费关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about library funding and mark every repeated word.",
      "Practise linking two contrasting ideas about library funding with a concession phrase.",
      "Learn five collocations on library funding and use them once."
    ],
    "tipsZh": [
      "录一段关于图书馆经费的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于图书馆经费的两个对立观点。",
      "学习五个与图书馆经费相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "library funding",
    "topicZh": "图书馆经费"
  },
  {
    "id": "mss3-052",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Some cities are selling public parks and gardens to build housing. Do the benefits outweigh the disadvantages?",
    "promptZh": "一些城市出售公共公园和花园来建住房。好处是否大于坏处？",
    "transcript": "That is a difficult balance, because cities genuinely need more homes and land in the centre is limited. However, I think selling parks usually creates more problems than it solves. A park is not just empty space; it is used every day by children, runners and elderly people who cannot afford gyms, and once it is built on, you never get it back. I have seen a neighbourhood near me where a small green area was replaced by flats, and summer evenings became much hotter and noisier because there were fewer trees. On the other hand, if a city is facing a serious housing shortage, refusing every development is not realistic either. My view is that parks should be protected, and new housing should be built on brownfield land or above transport stations instead. The benefits of more homes matter, but they should not come at the cost of the few green spaces people already have.",
    "wordCount": 156,
    "durationSeconds": 72,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "There is a clear line of thought about parks and housing, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于公园与住房的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Word choice for parks and housing is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于公园与住房的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "Control of grammar on parks and housing is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对公园与住房的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: key words on parks and housing are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：公园与住房的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on parks and housing with a clear overall structure",
      "Supports the view on parks and housing with relevant detail",
      "Uses connecting words to guide the listener through parks and housing"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于公园与住房的回答",
      "用相关细节支撑关于公园与住房的观点",
      "使用连接词引导听者理解公园与住房"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining parks and housing",
      "Use more precise vocabulary about parks and housing instead of general words",
      "Work on complex clauses so ideas about parks and housing stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释公园与住房时减少重复的句子开头",
      "多用与公园与住房相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达公园与住房的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about parks and housing and count the fillers.",
      "Prepare three specific details about parks and housing before the next practice.",
      "Learn five collocations on parks and housing and use them once."
    ],
    "tipsZh": [
      "录一段关于公园与住房的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于公园与住房的具体细节。",
      "学习五个与公园与住房相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "parks and housing",
    "topicZh": "公园与住房"
  },
  {
    "id": "mss3-053",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "How much do online reviews influence the choices people make today?",
    "promptZh": "网络评价在多大程度上影响人们今天的选择？",
    "transcript": "Online reviews influence people a lot, especially for things like restaurants, hotels and electronics. When I buy something new, I always look at the reviews first, because I want to know if other customers had problems. A few bad reviews can easily make me change my mind, even if most of them are positive. However, I think reviews are not always reliable. Some shops ask their friends to write nice comments, and competitors sometimes write negative ones on purpose. Also, people who are very angry are more likely to write a review than people who are satisfied, so the picture can be unbalanced. I usually read the detailed reviews rather than just the star rating, and I look for patterns. So reviews are useful, but I try not to trust them completely.",
    "wordCount": 132,
    "durationSeconds": 62,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "The response on online reviews is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于网络评价的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Vocabulary on online reviews is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于网络评价的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "A mix of simple and complex sentences about online reviews is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于网络评价的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: pronunciation of online reviews vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：网络评价相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on online reviews with a clear overall structure",
      "Supports the view on online reviews with relevant detail",
      "Uses connecting words to guide the listener through online reviews"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于网络评价的回答",
      "用相关细节支撑关于网络评价的观点",
      "使用连接词引导听者理解网络评价"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining online reviews",
      "Use more precise vocabulary about online reviews instead of general words",
      "Work on complex clauses so ideas about online reviews stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释网络评价时减少重复的句子开头",
      "多用与网络评价相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达网络评价的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about online reviews and count the fillers.",
      "Prepare three specific details about online reviews before the next practice.",
      "Learn five collocations on online reviews and use them once."
    ],
    "tipsZh": [
      "录一段关于网络评价的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于网络评价的具体细节。",
      "学习五个与网络评价相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "online reviews",
    "topicZh": "网络评价"
  },
  {
    "id": "mss3-054",
    "test": "IELTS",
    "part": "Part 3 (Abstract Discussion)",
    "prompt": "Are boundaries between work and personal life becoming harder to maintain? What could employers do about it?",
    "promptZh": "工作与个人生活之间的界限是否越来越难维持？雇主可以怎么做？",
    "transcript": "I think they are, largely because technology has made it so easy for work to follow us home. Even if nobody says you must answer emails at ten in the evening, the feeling that you should be available is hard to switch off. When your laptop and phone are also used for family life, the line between the two becomes blurry. Employers could do a great deal without spending much money. They could set clear expectations about response times, for example that nobody is required to reply outside working hours except in a genuine emergency. Managers should model that behaviour themselves, because employees notice quickly if a manager sends messages at midnight and expects answers. I also think it helps to agree on what urgent really means, and to review workloads regularly. Policies on paper are not enough; the everyday habits of senior staff set the tone. That is where change has to start.",
    "wordCount": 154,
    "durationSeconds": 69,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "Ideas about work-life boundaries develop in a logical sequence, and the speaker rarely pauses in the wrong place.",
        "commentZh": "工作与生活界限的观点按逻辑顺序展开，说话者很少在不恰当处停顿。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "A varied range of words and idioms related to work-life boundaries is used mostly accurately and appropriately.",
        "commentZh": "与工作与生活界限相关的词汇和习语丰富多样，使用大体准确得体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "The speaker controls different sentence patterns on work-life boundaries well and makes very few grammatical errors.",
        "commentZh": "说话者很好地掌握了谈论工作与生活界限的不同句式，语法错误很少。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: pronunciation of work-life boundaries terms is accurate, with generally natural intonation and linking.",
        "commentZh": "据文本估计：工作与生活界限相关术语发音准确，语调和连读总体自然。"
      }
    ],
    "strengths": [
      "Develops ideas about work-life boundaries fluently and at length",
      "Uses topic-specific vocabulary about work-life boundaries with good control",
      "Links ideas on work-life boundaries with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于工作与生活界限的观点",
      "对工作与生活界限相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于工作与生活界限的观点"
    ],
    "improvements": [
      "Develop the counter-argument around work-life boundaries more fully",
      "Avoid overusing one discourse marker when discussing work-life boundaries",
      "Fine-tune word stress and intonation on key terms about work-life boundaries"
    ],
    "improvementsZh": [
      "更充分地展开关于工作与生活界限的反方观点",
      "讨论工作与生活界限时避免过度使用同一个话语标记",
      "微调工作与生活界限关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about work-life boundaries and mark every repeated word.",
      "Practise linking two contrasting ideas about work-life boundaries with a concession phrase.",
      "Learn five collocations on work-life boundaries and use them once."
    ],
    "tipsZh": [
      "录一段关于工作与生活界限的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于工作与生活界限的两个对立观点。",
      "学习五个与工作与生活界限相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "work-life boundaries",
    "topicZh": "工作与生活界限"
  },
  {
    "id": "mss3-055",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Do you think cash will disappear completely in the future?",
    "promptZh": "你认为现金将来会完全消失吗？",
    "transcript": "Um, I think cash will become much less common, but I do not think it will disappear completely, you know. In many shops in my city, most people pay by card or by phone now, and some cafés do not even accept cash. It is fast and easy, especially for young people. But there are old people who are not comfortable with technology, and some small shops still like cash because the card fee is high for them. Also, I think you spend more money when you just touch your phone, so sometimes using cash helps you control your budget. And what happens if the electricity or internet goes down? Then the card machine does not work. So cash is still useful as a backup. Maybe in thirty years it will be rare, but I do not think it will vanish entirely.",
    "wordCount": 143,
    "durationSeconds": 69,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Speech on cashless payments is fairly clear, yet hesitation and repeated phrases make the middle of the answer difficult to follow.",
        "commentZh": "关于无现金支付的表达还算清楚，但犹豫和重复短语让回答中段难以跟上。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Word choice around cashless payments is simple; some expressions are paraphrased clumsily because the exact phrase is missing.",
        "commentZh": "围绕无现金支付的选词较简单，由于缺少准确表达，一些释义显得生硬。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "The speaker handles short structures on cashless payments reasonably, but longer sentences lose control halfway through.",
        "commentZh": "说话者能较好地处理无现金支付的短结构，但较长句子说到一半就失去控制。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: individual words about cashless payments are recognisable, but rhythm and word stress need clearer contrast.",
        "commentZh": "据文本估计：与无现金支付有关的单词尚可辨认，但节奏和词重音需更明显的对比。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about cashless payments despite hesitation",
      "A relevant personal example connected to cashless payments",
      "The main idea about cashless payments is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论无现金支付",
      "包含与无现金支付相关的个人例子",
      "关于无现金支付的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about cashless payments",
      "Learn five topic collocations about cashless payments and use them once each",
      "Check verb tenses and articles in longer sentences about cashless payments"
    ],
    "improvementsZh": [
      "谈论无现金支付时用短暂停顿代替填充词",
      "学习五个与无现金支付相关的搭配并各用一次",
      "检查谈论无现金支付的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about cashless payments and count the fillers.",
      "Prepare three specific details about cashless payments before the next practice.",
      "Learn five collocations on cashless payments and use them once."
    ],
    "tipsZh": [
      "录一段关于无现金支付的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于无现金支付的具体细节。",
      "学习五个与无现金支付相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "cashless payments",
    "topicZh": "无现金支付"
  },
  {
    "id": "mss3-056",
    "test": "IELTS",
    "part": "Part 3 (Abstract Discussion)",
    "prompt": "What problems can too much tourism cause for local residents, and how can cities manage them?",
    "promptZh": "旅游业过度发展会给当地居民带来哪些问题？城市该如何管理？",
    "transcript": "Tourism brings income and jobs, but when a city becomes too popular, residents pay the price. The most obvious issue is housing: landlords can earn more from short-term lets than from long-term tenants, so rents rise and young people are pushed out of the neighbourhoods where they grew up. Crowds also put pressure on buses, rubbish collection and hospitals, and quiet streets can turn into noisy ones at night. I would not blame individual visitors for this; it is a question of regulation. Cities could limit short-term rentals, spread visitors across different seasons and neighbourhoods, and charge a small tourist levy that is spent on local services. It also helps to make attractions accessible outside peak weeks. You do not want to make tourists feel unwelcome, because the income matters, but the city has to remain a decent place to live all year round.",
    "wordCount": 144,
    "durationSeconds": 66,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Coherence on tourism and housing is strong, although a few unnecessary repetitions slightly slow the delivery.",
        "commentZh": "旅游与住房的连贯性很强，但少量不必要的重复略微拖慢了表达。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "The answer on tourism and housing shows good control of less common vocabulary and paraphrases ideas effectively.",
        "commentZh": "关于旅游与住房的回答显示对较不常见词汇的良好掌握，并能有效转述观点。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex sentences about tourism and housing are generally well formed, with occasional small errors under longer turns.",
        "commentZh": "关于旅游与住房的复杂句通常结构完整，长段表达中偶有小错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: sounds and word stress on tourism and housing are mostly precise, with only minor L1 traces.",
        "commentZh": "据文本估计：旅游与住房相关的音素和词重音大多精准，仅带轻微母语痕迹。"
      }
    ],
    "strengths": [
      "Develops ideas about tourism and housing fluently and at length",
      "Uses topic-specific vocabulary about tourism and housing with good control",
      "Links ideas on tourism and housing with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于旅游与住房的观点",
      "对旅游与住房相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于旅游与住房的观点"
    ],
    "improvements": [
      "Develop the counter-argument around tourism and housing more fully",
      "Avoid overusing one discourse marker when discussing tourism and housing",
      "Fine-tune word stress and intonation on key terms about tourism and housing"
    ],
    "improvementsZh": [
      "更充分地展开关于旅游与住房的反方观点",
      "讨论旅游与住房时避免过度使用同一个话语标记",
      "微调旅游与住房关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about tourism and housing and mark every repeated word.",
      "Practise linking two contrasting ideas about tourism and housing with a concession phrase.",
      "Learn five collocations on tourism and housing and use them once."
    ],
    "tipsZh": [
      "录一段关于旅游与住房的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于旅游与住房的两个对立观点。",
      "学习五个与旅游与住房相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "tourism and housing",
    "topicZh": "旅游与住房"
  },
  {
    "id": "mss3-057",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Are school uniforms a good idea for secondary schools?",
    "promptZh": "中学穿校服是个好主意吗？",
    "transcript": "I think school uniforms are useful, but they are not magic. On the positive side, they make students look neat and reduce the pressure to buy expensive clothes, which is important for poorer families. When everyone wears the same thing, there is less competition about brands and students spend less time thinking about what to wear in the morning. On the other hand, uniforms do not automatically improve behaviour or grades, and they can be expensive if the school changes the design often. Also, some students say uniforms stop them expressing their personality, which I understand, though I think there is plenty of time outside school for that. My opinion is that uniforms are good if they are comfortable, reasonably priced and not too strictly enforced. A simple, practical uniform is probably better than a very formal one.",
    "wordCount": 138,
    "durationSeconds": 65,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The response on school uniforms is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于校服的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Vocabulary on school uniforms is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于校服的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex sentences about school uniforms is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于校服的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: pronunciation of school uniforms vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：校服相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on school uniforms with a clear overall structure",
      "Supports the view on school uniforms with relevant detail",
      "Uses connecting words to guide the listener through school uniforms"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于校服的回答",
      "用相关细节支撑关于校服的观点",
      "使用连接词引导听者理解校服"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining school uniforms",
      "Use more precise vocabulary about school uniforms instead of general words",
      "Work on complex clauses so ideas about school uniforms stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释校服时减少重复的句子开头",
      "多用与校服相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达校服的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about school uniforms and count the fillers.",
      "Prepare three specific details about school uniforms before the next practice.",
      "Learn five collocations on school uniforms and use them once."
    ],
    "tipsZh": [
      "录一段关于校服的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于校服的具体细节。",
      "学习五个与校服相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "school uniforms",
    "topicZh": "校服"
  },
  {
    "id": "mss3-058",
    "test": "IELTS",
    "part": "Part 3 (Abstract Discussion)",
    "prompt": "Should schools allow students to use AI tools for writing and research? What limits and safeguards would you recommend?",
    "promptZh": "学校应该允许学生使用人工智能工具进行写作和研究吗？你会建议哪些限制和保障措施？",
    "transcript": "I think banning AI in schools outright would be as short-sighted as banning calculators was, but allowing it without any rules would be equally foolish. The real question is what we want students to become better at. If the goal is to improve their writing, then letting AI generate entire essays undermines that completely; if the goal is to analyse a topic, then using AI to suggest counterarguments or check grammar can be genuinely useful. My own view is that schools should explicitly require students to disclose where they have used these tools, much as researchers cite their sources. Assessment would also have to change, with more in-class work, presentations and oral defence of what a student has written, so that teachers can see the student's own thinking. I would also insist on transparency about how student data is stored. We are dealing with powerful technology, and supervision needs to be thoughtful rather than punitive.",
    "wordCount": 155,
    "durationSeconds": 69,
    "overallBand": 8,
    "bandLabel": "IELTS Band 8.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "Ideas about AI in education unfold effortlessly, linked by varied and precise discourse markers.",
        "commentZh": "人工智能与教育的观点展开自如，衔接靠多样而精准的话语标记。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8.5,
        "comment": "The speaker handles nuanced expressions about AI in education with ease and almost no repetition.",
        "commentZh": "说话者能自如使用关于人工智能与教育的细腻表达，几乎没有重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8,
        "comment": "The speaker commands a wide range of sentence patterns about AI in education, and errors are rare and minor.",
        "commentZh": "说话者熟练使用关于人工智能与教育的多种句式，错误极少且轻微。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: intonation and rhythm in the discussion of AI in education appear natural, with key terms clearly stressed.",
        "commentZh": "据文本估计：讨论人工智能与教育时的语调和节奏显得自然，关键术语重音清楚。"
      }
    ],
    "strengths": [
      "Discusses AI in education with confidence and a natural speaking style",
      "Uses precise, varied vocabulary about AI in education without sounding rehearsed",
      "Organises complex ideas about AI in education effortlessly for the listener"
    ],
    "strengthsZh": [
      "以自信自然的表达风格讨论人工智能与教育",
      "关于人工智能与教育的词汇精准多样，且不显背诵",
      "能毫不费力地为听者组织关于人工智能与教育的复杂观点"
    ],
    "improvements": [
      "Add one more concrete example about AI in education to balance the abstract points",
      "Keep the closing point on AI in education as tight as the opening",
      "Vary register slightly to make the discussion of AI in education even more engaging"
    ],
    "improvementsZh": [
      "为人工智能与教育再补一个具体例子，以平衡抽象论述",
      "让关于人工智能与教育的结尾与开头一样紧凑",
      "略微调整语体，让关于人工智能与教育的讨论更有吸引力"
    ],
    "tips": [
      "Record a two-minute answer about AI in education and mark every repeated word.",
      "Practise linking two contrasting ideas about AI in education with a concession phrase.",
      "Learn five collocations on AI in education and use them once."
    ],
    "tipsZh": [
      "录一段关于人工智能与教育的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于人工智能与教育的两个对立观点。",
      "学习五个与人工智能与教育相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "AI in education",
    "topicZh": "人工智能与教育"
  },
  {
    "id": "mss3-059",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Why do some people volunteer in their free time, and should it be encouraged more?",
    "promptZh": "为什么有些人会在空闲时间做志愿服务？是否应该更多地鼓励这种行为？",
    "transcript": "People volunteer for a mix of reasons. Some feel strongly about a particular cause, like helping animals or supporting recent arrivals in a city, while others volunteer because they want to meet new people or gain experience for work. I also know retired people who volunteer mainly to get out of the house and have a sense of purpose. I think it should be encouraged, because so many useful tasks would simply not happen otherwise, especially in small charities. However, we should be careful not to rely on volunteers to do jobs that ought to be paid, like essential care work, because that pushes people into unpaid employment. Encouragement can come from giving staff a few days of paid leave for volunteering, or from schools offering community projects with proper training. It should be a choice, not an obligation. If people feel forced, the spirit of volunteering disappears.",
    "wordCount": 148,
    "durationSeconds": 69,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "The speaker sustains the answer on volunteering well, using basic discourse markers but occasionally losing momentum.",
        "commentZh": "说话者能较好地持续谈论志愿服务，会使用基础话语标记，但偶尔失去节奏。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "There is some topic vocabulary about volunteering and occasional less common expressions, but repetition still appears.",
        "commentZh": "谈及志愿服务时有一些主题词汇和少量较不常见的表达，但重复仍然存在。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "The speaker attempts complex structures about volunteering with partial success and a few recurring errors.",
        "commentZh": "说话者尝试使用关于志愿服务的复杂结构，部分成功，但有些错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: the message about volunteering is easy to follow, but rhythm and emphasis are somewhat even.",
        "commentZh": "据文本估计：关于志愿服务的信息容易跟上，但节奏和强调略显平均。"
      }
    ],
    "strengths": [
      "Sustains the answer on volunteering with a clear overall structure",
      "Supports the view on volunteering with relevant detail",
      "Uses connecting words to guide the listener through volunteering"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于志愿服务的回答",
      "用相关细节支撑关于志愿服务的观点",
      "使用连接词引导听者理解志愿服务"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining volunteering",
      "Use more precise vocabulary about volunteering instead of general words",
      "Work on complex clauses so ideas about volunteering stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释志愿服务时减少重复的句子开头",
      "多用与志愿服务相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达志愿服务的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about volunteering and count the fillers.",
      "Prepare three specific details about volunteering before the next practice.",
      "Learn five collocations on volunteering and use them once."
    ],
    "tipsZh": [
      "录一段关于志愿服务的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于志愿服务的具体细节。",
      "学习五个与志愿服务相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "volunteering",
    "topicZh": "志愿服务"
  },
  {
    "id": "mss3-060",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Should public transport be free in big cities?",
    "promptZh": "大城市的公共交通应该免费吗？",
    "transcript": "Um, I think free public transport sounds very nice, but it is, you know, expensive for the city. Also, many people already use buses and trains, so maybe the money is better spent on more buses and better services. If the buses are crowded and always late, making them free will not help much. But I also see the good side. If public transport is free, people may leave their cars at home, and the streets become less noisy and polluted. Poorer people and students would also save money. I think for students and old people it is already cheap in many places, and maybe small cities can try free buses first. In my town, I would prefer more frequent buses and cheaper tickets, rather than completely free. That seems more practical.",
    "wordCount": 132,
    "durationSeconds": 64,
    "overallBand": 5,
    "bandLabel": "IELTS Band 5.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "The response about free public transport keeps going, but uneven pacing and simple linking words limit coherence.",
        "commentZh": "关于免费公共交通的回答能持续下去，但节奏不均且连接词单一，限制了连贯性。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "The answer on free public transport relies on common words, and a few topic-specific terms are used inaccurately.",
        "commentZh": "关于免费公共交通的回答依赖常见词，少数主题词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5,
        "comment": "Grammar around free public transport is limited to familiar patterns, with noticeable mistakes in tense and word order.",
        "commentZh": "围绕免费公共交通的语法局限于熟悉句型，时态和语序有明显错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: pronunciation of key terms on free public transport may cause listeners to ask for repetition.",
        "commentZh": "据文本估计：免费公共交通关键术语的发音可能让听者要求重复。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about free public transport despite hesitation",
      "A relevant personal example connected to free public transport",
      "The main idea about free public transport is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论免费公共交通",
      "包含与免费公共交通相关的个人例子",
      "关于免费公共交通的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about free public transport",
      "Learn five topic collocations about free public transport and use them once each",
      "Check verb tenses and articles in longer sentences about free public transport"
    ],
    "improvementsZh": [
      "谈论免费公共交通时用短暂停顿代替填充词",
      "学习五个与免费公共交通相关的搭配并各用一次",
      "检查谈论免费公共交通的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about free public transport and count the fillers.",
      "Prepare three specific details about free public transport before the next practice.",
      "Learn five collocations on free public transport and use them once."
    ],
    "tipsZh": [
      "录一段关于免费公共交通的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于免费公共交通的具体细节。",
      "学习五个与免费公共交通相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "free public transport",
    "topicZh": "免费公共交通"
  },
  {
    "id": "mss3-061",
    "test": "IELTS",
    "part": "Part 3 (Abstract Discussion)",
    "prompt": "What are the effects of fast fashion on consumers and on the environment?",
    "promptZh": "快时尚对消费者和环境分别有什么影响？",
    "transcript": "Fast fashion makes new styles very cheap, which is attractive, especially for students and families who cannot spend a lot on clothes. But the low price hides several costs. For consumers, the problem is that clothes are often worn a few times and then lose their shape, and people end up buying more and more. There is also pressure to keep up with trends, which can feel stressful. For the environment, the effects are serious. Cotton uses a huge amount of water, synthetic fabrics shed plastic fibres in the wash, and mountains of unwanted clothing end up in landfills or shipped to other countries. In my opinion, the answer is not to blame shoppers for every purchase. Governments could require clearer information about durability and recycling, and retailers should offer repairs and second-hand options. For individuals, buying fewer but better pieces is a reasonable place to start.",
    "wordCount": 147,
    "durationSeconds": 68,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response on fast fashion is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于快时尚的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Vocabulary on fast fashion is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于快时尚的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex sentences about fast fashion is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于快时尚的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: pronunciation of fast fashion vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：快时尚相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on fast fashion with a clear overall structure",
      "Supports the view on fast fashion with relevant detail",
      "Uses connecting words to guide the listener through fast fashion"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于快时尚的回答",
      "用相关细节支撑关于快时尚的观点",
      "使用连接词引导听者理解快时尚"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining fast fashion",
      "Use more precise vocabulary about fast fashion instead of general words",
      "Work on complex clauses so ideas about fast fashion stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释快时尚时减少重复的句子开头",
      "多用与快时尚相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达快时尚的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about fast fashion and count the fillers.",
      "Prepare three specific details about fast fashion before the next practice.",
      "Learn five collocations on fast fashion and use them once."
    ],
    "tipsZh": [
      "录一段关于快时尚的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于快时尚的具体细节。",
      "学习五个与快时尚相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "fast fashion",
    "topicZh": "快时尚"
  },
  {
    "id": "mss3-062",
    "test": "IELTS",
    "part": "Part 3 (Abstract Discussion)",
    "prompt": "Why is food waste such a serious problem, and what can governments do to reduce it?",
    "promptZh": "为什么食物浪费如此严重？政府可以做些什么来减少浪费？",
    "transcript": "Food waste is serious for several reasons at once. It wastes the water, fuel and labour that went into producing the food, and when it rots in landfills it releases methane, a powerful greenhouse gas. At the same time, millions of people are struggling to afford enough to eat, so throwing away edible food is both an environmental and a moral problem. I think governments have a role at several points in the chain. Supermarkets should not be allowed to destroy unsold food, and large shops could be required to donate what is still safe to eat to food banks. Labeling rules also confuse people, so clearer definitions of best before and use by would help households. Schools can teach practical meal planning and how to use leftovers. In my own kitchen, I try to freeze bread and cook vegetables that are starting to look tired. Small habits add up, but the big decisions are made in shops and in policy.",
    "wordCount": 161,
    "durationSeconds": 74,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Ideas about food waste develop in a logical sequence, and the speaker rarely pauses in the wrong place.",
        "commentZh": "食物浪费的观点按逻辑顺序展开，说话者很少在不恰当处停顿。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "A varied range of words and idioms related to food waste is used mostly accurately and appropriately.",
        "commentZh": "与食物浪费相关的词汇和习语丰富多样，使用大体准确得体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "The speaker controls different sentence patterns on food waste well and makes very few grammatical errors.",
        "commentZh": "说话者很好地掌握了谈论食物浪费的不同句式，语法错误很少。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: pronunciation of food waste terms is accurate, with generally natural intonation and linking.",
        "commentZh": "据文本估计：食物浪费相关术语发音准确，语调和连读总体自然。"
      }
    ],
    "strengths": [
      "Develops ideas about food waste fluently and at length",
      "Uses topic-specific vocabulary about food waste with good control",
      "Links ideas on food waste with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于食物浪费的观点",
      "对食物浪费相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于食物浪费的观点"
    ],
    "improvements": [
      "Develop the counter-argument around food waste more fully",
      "Avoid overusing one discourse marker when discussing food waste",
      "Fine-tune word stress and intonation on key terms about food waste"
    ],
    "improvementsZh": [
      "更充分地展开关于食物浪费的反方观点",
      "讨论食物浪费时避免过度使用同一个话语标记",
      "微调食物浪费关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about food waste and mark every repeated word.",
      "Practise linking two contrasting ideas about food waste with a concession phrase.",
      "Learn five collocations on food waste and use them once."
    ],
    "tipsZh": [
      "录一段关于食物浪费的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于食物浪费的两个对立观点。",
      "学习五个与食物浪费相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "food waste",
    "topicZh": "食物浪费"
  },
  {
    "id": "mss3-063",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Should university students work part-time jobs while they are studying?",
    "promptZh": "大学生在校期间应该做兼职吗？",
    "transcript": "Um, I think it is a good idea, but only if the student does not work too many hours, you know. A part-time job helps because you earn your own money, and you do not have to ask your parents for everything. It also teaches you things like being on time, talking to customers and working in a team, which are useful for future jobs. But if someone works twenty or thirty hours every week, they are too tired for lectures and they do not have time to study. Some jobs, like in a restaurant or a shop, can finish late at night, and then the next morning is very hard. I think maybe ten or fifteen hours a week is okay. Also, universities could offer more jobs on campus, because the hours are more flexible. So yes, I support it with limits.",
    "wordCount": 143,
    "durationSeconds": 69,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Speech on student part-time jobs is fairly clear, yet hesitation and repeated phrases make the middle of the answer difficult to follow.",
        "commentZh": "关于学生兼职的表达还算清楚，但犹豫和重复短语让回答中段难以跟上。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Word choice around student part-time jobs is simple; some expressions are paraphrased clumsily because the exact phrase is missing.",
        "commentZh": "围绕学生兼职的选词较简单，由于缺少准确表达，一些释义显得生硬。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "The speaker handles short structures on student part-time jobs reasonably, but longer sentences lose control halfway through.",
        "commentZh": "说话者能较好地处理学生兼职的短结构，但较长句子说到一半就失去控制。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: individual words about student part-time jobs are recognisable, but rhythm and word stress need clearer contrast.",
        "commentZh": "据文本估计：与学生兼职有关的单词尚可辨认，但节奏和词重音需更明显的对比。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about student part-time jobs despite hesitation",
      "A relevant personal example connected to student part-time jobs",
      "The main idea about student part-time jobs is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论学生兼职",
      "包含与学生兼职相关的个人例子",
      "关于学生兼职的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about student part-time jobs",
      "Learn five topic collocations about student part-time jobs and use them once each",
      "Check verb tenses and articles in longer sentences about student part-time jobs"
    ],
    "improvementsZh": [
      "谈论学生兼职时用短暂停顿代替填充词",
      "学习五个与学生兼职相关的搭配并各用一次",
      "检查谈论学生兼职的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about student part-time jobs and count the fillers.",
      "Prepare three specific details about student part-time jobs before the next practice.",
      "Learn five collocations on student part-time jobs and use them once."
    ],
    "tipsZh": [
      "录一段关于学生兼职的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于学生兼职的具体细节。",
      "学习五个与学生兼职相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "student part-time jobs",
    "topicZh": "学生兼职"
  },
  {
    "id": "mss3-064",
    "test": "IELTS",
    "part": "Part 3 (Abstract Discussion)",
    "prompt": "Do famous people have a responsibility to behave well because young people admire them?",
    "promptZh": "名人是否因为年轻人崇拜他们而有责任规范自己的行为？",
    "transcript": "It is a complicated question, because we cannot force celebrities to be perfect and I think it is unhealthy to expect them to be. Still, when somebody makes a living from public attention, they should recognize that young fans copy what they do. That is not the same as saying a singer should never make a mistake, because nobody can live up to that. What I would expect is honesty, especially when they get something wrong, and a willingness to use their platform for something beyond selling products. The bigger problem is that young people often see a carefully edited version of a famous person's life, which can make their own lives feel ordinary. So perhaps the responsibility lies less with individual stars and more with the magazines and social platforms that shape what young people see. But famous people can still choose to be decent, and that does have influence.",
    "wordCount": 151,
    "durationSeconds": 68,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Coherence on celebrity role models is strong, although a few unnecessary repetitions slightly slow the delivery.",
        "commentZh": "名人榜样的连贯性很强，但少量不必要的重复略微拖慢了表达。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "The answer on celebrity role models shows good control of less common vocabulary and paraphrases ideas effectively.",
        "commentZh": "关于名人榜样的回答显示对较不常见词汇的良好掌握，并能有效转述观点。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex sentences about celebrity role models are generally well formed, with occasional small errors under longer turns.",
        "commentZh": "关于名人榜样的复杂句通常结构完整，长段表达中偶有小错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: sounds and word stress on celebrity role models are mostly precise, with only minor L1 traces.",
        "commentZh": "据文本估计：名人榜样相关的音素和词重音大多精准，仅带轻微母语痕迹。"
      }
    ],
    "strengths": [
      "Develops ideas about celebrity role models fluently and at length",
      "Uses topic-specific vocabulary about celebrity role models with good control",
      "Links ideas on celebrity role models with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于名人榜样的观点",
      "对名人榜样相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于名人榜样的观点"
    ],
    "improvements": [
      "Develop the counter-argument around celebrity role models more fully",
      "Avoid overusing one discourse marker when discussing celebrity role models",
      "Fine-tune word stress and intonation on key terms about celebrity role models"
    ],
    "improvementsZh": [
      "更充分地展开关于名人榜样的反方观点",
      "讨论名人榜样时避免过度使用同一个话语标记",
      "微调名人榜样关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about celebrity role models and mark every repeated word.",
      "Practise linking two contrasting ideas about celebrity role models with a concession phrase.",
      "Learn five collocations on celebrity role models and use them once."
    ],
    "tipsZh": [
      "录一段关于名人榜样的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于名人榜样的两个对立观点。",
      "学习五个与名人榜样相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "celebrity role models",
    "topicZh": "名人榜样"
  },
  {
    "id": "mss3-065",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Should governments ban single-use plastic items completely?",
    "promptZh": "政府应该完全禁用一次性塑料制品吗？",
    "transcript": "I agree with banning some single-use plastics, but I do not think a complete ban is the best way to describe it. Certain items like plastic straws and cutlery are easy to replace with paper or reusable alternatives, so banning them makes sense. For other things, like medical packaging or plastic bags used for food, a ban could create new problems, and hygiene matters. I think the most effective approach is a combination of rules and incentives. Shops could charge a small fee for plastic bags, which already reduced usage in many countries. Governments should also make reusable products cheaper and easier to find. It is also important that any replacement is actually better for the environment, not just a different kind of waste. So my answer is yes to strong limits on single-use plastic, but the details should be based on what genuinely works.",
    "wordCount": 145,
    "durationSeconds": 68,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "The response on single-use plastic is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于一次性塑料的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Vocabulary on single-use plastic is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于一次性塑料的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "A mix of simple and complex sentences about single-use plastic is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于一次性塑料的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: pronunciation of single-use plastic vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：一次性塑料相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on single-use plastic with a clear overall structure",
      "Supports the view on single-use plastic with relevant detail",
      "Uses connecting words to guide the listener through single-use plastic"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于一次性塑料的回答",
      "用相关细节支撑关于一次性塑料的观点",
      "使用连接词引导听者理解一次性塑料"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining single-use plastic",
      "Use more precise vocabulary about single-use plastic instead of general words",
      "Work on complex clauses so ideas about single-use plastic stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释一次性塑料时减少重复的句子开头",
      "多用与一次性塑料相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达一次性塑料的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about single-use plastic and count the fillers.",
      "Prepare three specific details about single-use plastic before the next practice.",
      "Learn five collocations on single-use plastic and use them once."
    ],
    "tipsZh": [
      "录一段关于一次性塑料的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于一次性塑料的具体细节。",
      "学习五个与一次性塑料相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "single-use plastic",
    "topicZh": "一次性塑料"
  },
  {
    "id": "mss3-066",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Should secondary schools start later in the morning? What are the arguments for and against?",
    "promptZh": "中学是否应该推迟早晨上课时间？支持和反对的理由各是什么？",
    "transcript": "There is quite strong evidence that teenagers' body clocks make it difficult for them to fall asleep early, so starting school later could help them get more rest and concentrate better in the first lesson. That is the main argument in favour, and I find it convincing. When I was at school, the first class at eight o'clock was basically a waste because half the class was half asleep. On the other hand, moving the start time affects everything else: buses, parents' work schedules, after-school sports and family routines. If a school starts at nine thirty, it may also finish later, which leaves less time for homework or part-time jobs. So it is not a simple change. I think a modest shift of thirty or forty minutes would be worth trying, and schools should monitor whether attendance and results improve before making a bigger change. Families need to be consulted too, not just told.",
    "wordCount": 154,
    "durationSeconds": 70,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Ideas about school start times develop in a logical sequence, and the speaker rarely pauses in the wrong place.",
        "commentZh": "上学时间的观点按逻辑顺序展开，说话者很少在不恰当处停顿。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "A varied range of words and idioms related to school start times is used mostly accurately and appropriately.",
        "commentZh": "与上学时间相关的词汇和习语丰富多样，使用大体准确得体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "The speaker controls different sentence patterns on school start times well and makes very few grammatical errors.",
        "commentZh": "说话者很好地掌握了谈论上学时间的不同句式，语法错误很少。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: pronunciation of school start times terms is accurate, with generally natural intonation and linking.",
        "commentZh": "据文本估计：上学时间相关术语发音准确，语调和连读总体自然。"
      }
    ],
    "strengths": [
      "Develops ideas about school start times fluently and at length",
      "Uses topic-specific vocabulary about school start times with good control",
      "Links ideas on school start times with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于上学时间的观点",
      "对上学时间相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于上学时间的观点"
    ],
    "improvements": [
      "Develop the counter-argument around school start times more fully",
      "Avoid overusing one discourse marker when discussing school start times",
      "Fine-tune word stress and intonation on key terms about school start times"
    ],
    "improvementsZh": [
      "更充分地展开关于上学时间的反方观点",
      "讨论上学时间时避免过度使用同一个话语标记",
      "微调上学时间关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about school start times and mark every repeated word.",
      "Practise linking two contrasting ideas about school start times with a concession phrase.",
      "Learn five collocations on school start times and use them once."
    ],
    "tipsZh": [
      "录一段关于上学时间的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于上学时间的两个对立观点。",
      "学习五个与上学时间相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "school start times",
    "topicZh": "上学时间"
  },
  {
    "id": "mss3-067",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Is working from home better than working in an office?",
    "promptZh": "居家办公比在办公室工作更好吗？",
    "transcript": "Um, I think it depends on the job and the person, you know. For me, working from home is nice because I do not need to spend an hour on the bus, and I can have lunch at home. It is quiet in the morning, so I can finish my work faster. But after a long time, I start to feel lonely, and sometimes I do not know what is happening in the office. In the office I can ask a colleague a question quickly, and we can solve a problem together. Also, for young people it is important to watch and learn from older workers. So I think the best is a mix. Maybe two or three days at home and two days in the office. Working from home is not always better; it is just different, and it depends on the task.",
    "wordCount": 144,
    "durationSeconds": 69,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Speech on working from home is fairly clear, yet hesitation and repeated phrases make the middle of the answer difficult to follow.",
        "commentZh": "关于居家办公的表达还算清楚，但犹豫和重复短语让回答中段难以跟上。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Word choice around working from home is simple; some expressions are paraphrased clumsily because the exact phrase is missing.",
        "commentZh": "围绕居家办公的选词较简单，由于缺少准确表达，一些释义显得生硬。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "The speaker handles short structures on working from home reasonably, but longer sentences lose control halfway through.",
        "commentZh": "说话者能较好地处理居家办公的短结构，但较长句子说到一半就失去控制。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: individual words about working from home are recognisable, but rhythm and word stress need clearer contrast.",
        "commentZh": "据文本估计：与居家办公有关的单词尚可辨认，但节奏和词重音需更明显的对比。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about working from home despite hesitation",
      "A relevant personal example connected to working from home",
      "The main idea about working from home is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论居家办公",
      "包含与居家办公相关的个人例子",
      "关于居家办公的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about working from home",
      "Learn five topic collocations about working from home and use them once each",
      "Check verb tenses and articles in longer sentences about working from home"
    ],
    "improvementsZh": [
      "谈论居家办公时用短暂停顿代替填充词",
      "学习五个与居家办公相关的搭配并各用一次",
      "检查谈论居家办公的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about working from home and count the fillers.",
      "Prepare three specific details about working from home before the next practice.",
      "Learn five collocations on working from home and use them once."
    ],
    "tipsZh": [
      "录一段关于居家办公的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于居家办公的具体细节。",
      "学习五个与居家办公相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "working from home",
    "topicZh": "居家办公"
  },
  {
    "id": "mss3-068",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Should museums and galleries be free for everyone?",
    "promptZh": "博物馆和美术馆应该对所有人免费吗？",
    "transcript": "I would love museums to be free for everyone, and in some cities they already are, which makes a huge difference. If there is a charge, even a small one, it can put people off, especially families with several children or students. When entry is free, people can drop in for twenty minutes instead of feeling they must stay all day to get their money's worth. However, museums are expensive to run, and they need money for staff, security, insurance and looking after the collection. If tickets are free, the money has to come from somewhere, usually taxes or donations. I think free entry is wonderful if public funding is stable, but I would not want it to mean that exhibitions are always crowded or that rare pieces are poorly cared for. A system where permanent collections are free and special exhibitions cost something seems like a fair compromise.",
    "wordCount": 149,
    "durationSeconds": 70,
    "overallBand": 6,
    "bandLabel": "IELTS Band 6.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "There is a clear line of thought about free museum entry, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于博物馆免费开放的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Word choice for free museum entry is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于博物馆免费开放的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "Control of grammar on free museum entry is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对博物馆免费开放的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: key words on free museum entry are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：博物馆免费开放的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on free museum entry with a clear overall structure",
      "Supports the view on free museum entry with relevant detail",
      "Uses connecting words to guide the listener through free museum entry"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于博物馆免费开放的回答",
      "用相关细节支撑关于博物馆免费开放的观点",
      "使用连接词引导听者理解博物馆免费开放"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining free museum entry",
      "Use more precise vocabulary about free museum entry instead of general words",
      "Work on complex clauses so ideas about free museum entry stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释博物馆免费开放时减少重复的句子开头",
      "多用与博物馆免费开放相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达博物馆免费开放的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about free museum entry and count the fillers.",
      "Prepare three specific details about free museum entry before the next practice.",
      "Learn five collocations on free museum entry and use them once."
    ],
    "tipsZh": [
      "录一段关于博物馆免费开放的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于博物馆免费开放的具体细节。",
      "学习五个与博物馆免费开放相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "free museum entry",
    "topicZh": "博物馆免费开放"
  },
  {
    "id": "mss3-069",
    "test": "IELTS",
    "part": "Part 3 (Abstract Discussion)",
    "prompt": "Some cities have many empty homes while others have people sleeping rough. What causes this, and how should governments respond?",
    "promptZh": "一些城市有许多空置房屋，同时却有人露宿街头。原因是什么？政府应该如何应对？",
    "transcript": "It is a scandal when you see boarded-up apartments a few streets away from people sleeping in doorways, so I understand why this makes people angry. The causes are rarely simple, though. Often the properties are owned by investors waiting for prices to rise, or by families caught in long legal disputes over inheritance. In other cases, the homes are simply in poor condition and need repairs that nobody wants to pay for. I would not simply seize them, because that would create uncertainty for ordinary owners who might be moving or renovating. However, I do think governments should be much more willing to use empty-property taxes, and to offer owners grants or loans if they agree to rent the home at an affordable level. Cities could also buy vacant buildings and hand them to housing associations. Making housing affordable requires persistence rather than one dramatic policy.",
    "wordCount": 147,
    "durationSeconds": 65,
    "overallBand": 8,
    "bandLabel": "IELTS Band 8.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8.5,
        "comment": "The response on empty homes is fluent and well organised, with natural pauses used for emphasis rather than hesitation.",
        "commentZh": "关于空置房屋的回答流利且条理清晰，自然停顿用于强调而非犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Vocabulary for empty homes is precise, wide-ranging and idiomatic, with natural collocations throughout.",
        "commentZh": "谈论空置房屋的词汇精准、丰富且地道，搭配自然贯穿全篇。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8.5,
        "comment": "Grammar on empty homes is varied and consistently accurate, with sophisticated structures used naturally.",
        "commentZh": "关于空置房屋的语法多样且始终准确，复杂结构使用自然。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8,
        "comment": "Estimated from the transcript: varied stress, natural chunking and precise sounds on empty homes would support effortless listening.",
        "commentZh": "据文本估计：空置房屋相关的重音变化、自然意群和精准发音应让人轻松听懂。"
      }
    ],
    "strengths": [
      "Discusses empty homes with confidence and a natural speaking style",
      "Uses precise, varied vocabulary about empty homes without sounding rehearsed",
      "Organises complex ideas about empty homes effortlessly for the listener"
    ],
    "strengthsZh": [
      "以自信自然的表达风格讨论空置房屋",
      "关于空置房屋的词汇精准多样，且不显背诵",
      "能毫不费力地为听者组织关于空置房屋的复杂观点"
    ],
    "improvements": [
      "Add one more concrete example about empty homes to balance the abstract points",
      "Keep the closing point on empty homes as tight as the opening",
      "Vary register slightly to make the discussion of empty homes even more engaging"
    ],
    "improvementsZh": [
      "为空置房屋再补一个具体例子，以平衡抽象论述",
      "让关于空置房屋的结尾与开头一样紧凑",
      "略微调整语体，让关于空置房屋的讨论更有吸引力"
    ],
    "tips": [
      "Record a two-minute answer about empty homes and mark every repeated word.",
      "Practise linking two contrasting ideas about empty homes with a concession phrase.",
      "Learn five collocations on empty homes and use them once."
    ],
    "tipsZh": [
      "录一段关于空置房屋的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于空置房屋的两个对立观点。",
      "学习五个与空置房屋相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "empty homes",
    "topicZh": "空置房屋"
  },
  {
    "id": "mss3-070",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Should people be expected to work until an older age as populations age?",
    "promptZh": "随着人口老龄化，人们是否应该工作到更大年龄？",
    "transcript": "I think people will have to work longer, almost certainly, because people are living longer and there are fewer young workers paying into pension systems. But I do not think it is fair to simply raise the retirement age for everyone in the same way. Some jobs are physically demanding, like construction or nursing, and a person of sixty-five may genuinely not be able to continue. Others, like office jobs, are easier to do at seventy. So I would prefer flexible rules: allow people to keep working if they choose, and make the pension system fairer for those who cannot. The other important thing is that older workers need training and decent working conditions, not just to be told to work longer. Also, there should be time for caring for grandchildren or volunteering. In my view, gradually raising the age while protecting people in hard manual work is a reasonable balance.",
    "wordCount": 151,
    "durationSeconds": 70,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Ideas about retirement age are linked logically, although hesitation and a few repeated phrases interrupt the smoother stretches.",
        "commentZh": "退休年龄的观点衔接有逻辑，不过犹豫和少量重复短语打断了较流畅的部分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "The speaker uses a reasonable range of words for retirement age, though general terms sometimes replace more exact vocabulary.",
        "commentZh": "说话者为退休年龄使用了尚可的词汇范围，不过有时会用泛词替代更准确的词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "Grammar for retirement age is mostly correct; occasional tense slips and awkward clauses do not obscure meaning.",
        "commentZh": "谈论退休年龄的语法大体正确，偶有时态失误和别扭从句，但不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: the speaker is mostly clear on retirement age, though some endings and vowel sounds need work.",
        "commentZh": "据文本估计：说话者谈论退休年龄时大体清楚，但部分词尾和元音需要改进。"
      }
    ],
    "strengths": [
      "Sustains the answer on retirement age with a clear overall structure",
      "Supports the view on retirement age with relevant detail",
      "Uses connecting words to guide the listener through retirement age"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于退休年龄的回答",
      "用相关细节支撑关于退休年龄的观点",
      "使用连接词引导听者理解退休年龄"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining retirement age",
      "Use more precise vocabulary about retirement age instead of general words",
      "Work on complex clauses so ideas about retirement age stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释退休年龄时减少重复的句子开头",
      "多用与退休年龄相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达退休年龄的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about retirement age and count the fillers.",
      "Prepare three specific details about retirement age before the next practice.",
      "Learn five collocations on retirement age and use them once."
    ],
    "tipsZh": [
      "录一段关于退休年龄的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于退休年龄的具体细节。",
      "学习五个与退休年龄相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "retirement age",
    "topicZh": "退休年龄"
  },
  {
    "id": "mss3-071",
    "test": "IELTS",
    "part": "Part 3 (Abstract Discussion)",
    "prompt": "How worried should people be about their personal data online, and what can they do about it?",
    "promptZh": "人们应该对网上的个人数据有多担心？他们能做些什么？",
    "transcript": "I think people should be concerned, but not panicked. Most of us hand over data constantly, often without noticing, because the terms and conditions are long and we just click agree. That data can be used to target advertising, influence what we read and sometimes even to make decisions about loans or insurance. The risks become greater when companies leak information or when a platform is hacked. On the individual side, there are practical steps: use different passwords, turn on two-factor authentication, and check the privacy settings of the apps you actually use. It is also worth deleting accounts you have forgotten about. But I would not place all the responsibility on ordinary users, because no one can read every privacy policy. Governments need to require clearer information and strong penalties for misuse. So yes, be alert, but the real solution is regulation and better design.",
    "wordCount": 146,
    "durationSeconds": 67,
    "overallBand": 7,
    "bandLabel": "IELTS Band 7.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The speaker discusses digital privacy at length with natural pacing and effective signposting.",
        "commentZh": "说话者能自然地长篇谈论数字隐私，节奏自然且过渡清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Lexical choices around digital privacy are specific and expressive, with only one or two slightly awkward phrases.",
        "commentZh": "围绕数字隐私的选词具体而富有表现力，只有一两处措辞略显别扭。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Grammar in the answer on digital privacy is flexible and mostly accurate, including conditionals and relative clauses.",
        "commentZh": "关于数字隐私的语法灵活且大体准确，包括条件句和关系从句。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: the speaker communicates digital privacy clearly, using varied stress to highlight key points.",
        "commentZh": "据文本估计：说话者能清楚表达数字隐私，并用重音变化突出要点。"
      }
    ],
    "strengths": [
      "Develops ideas about digital privacy fluently and at length",
      "Uses topic-specific vocabulary about digital privacy with good control",
      "Links ideas on digital privacy with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于数字隐私的观点",
      "对数字隐私相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于数字隐私的观点"
    ],
    "improvements": [
      "Develop the counter-argument around digital privacy more fully",
      "Avoid overusing one discourse marker when discussing digital privacy",
      "Fine-tune word stress and intonation on key terms about digital privacy"
    ],
    "improvementsZh": [
      "更充分地展开关于数字隐私的反方观点",
      "讨论数字隐私时避免过度使用同一个话语标记",
      "微调数字隐私关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about digital privacy and mark every repeated word.",
      "Practise linking two contrasting ideas about digital privacy with a concession phrase.",
      "Learn five collocations on digital privacy and use them once."
    ],
    "tipsZh": [
      "录一段关于数字隐私的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于数字隐私的两个对立观点。",
      "学习五个与数字隐私相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "digital privacy",
    "topicZh": "数字隐私"
  },
  {
    "id": "mss3-072",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Do community gardens bring real benefits to a neighbourhood?",
    "promptZh": "社区花园真的能给街区带来好处吗？",
    "transcript": "Um, yes, I think they do, especially in big cities where there is not much green space, you know. My cousin lives in an apartment near a community garden, and people there grow vegetables and flowers together. It is a nice place for old people and children, and neighbours who never talked before start to say hello. The children learn where food comes from, and the vegetables taste very fresh. Also, the garden is cooler than the street in summer because of the plants and trees. But there are some problems too. It takes time and someone must organise the watering and the cleaning. Sometimes people argue about the small pieces of land. So I think the government or the local council should give a little money and rules, and then the garden can work well. Overall, the benefits are real and I would like to see more.",
    "wordCount": 148,
    "durationSeconds": 71,
    "overallBand": 5.5,
    "bandLabel": "IELTS Band 5.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "The response about community gardens keeps going, but uneven pacing and simple linking words limit coherence.",
        "commentZh": "关于社区花园的回答能持续下去，但节奏不均且连接词单一，限制了连贯性。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "The answer on community gardens relies on common words, and a few topic-specific terms are used inaccurately.",
        "commentZh": "关于社区花园的回答依赖常见词，少数主题词使用不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Grammar around community gardens is limited to familiar patterns, with noticeable mistakes in tense and word order.",
        "commentZh": "围绕社区花园的语法局限于熟悉句型，时态和语序有明显错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: pronunciation of key terms on community gardens may cause listeners to ask for repetition.",
        "commentZh": "据文本估计：社区花园关键术语的发音可能让听者要求重复。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about community gardens despite hesitation",
      "A relevant personal example connected to community gardens",
      "The main idea about community gardens is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论社区花园",
      "包含与社区花园相关的个人例子",
      "关于社区花园的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about community gardens",
      "Learn five topic collocations about community gardens and use them once each",
      "Check verb tenses and articles in longer sentences about community gardens"
    ],
    "improvementsZh": [
      "谈论社区花园时用短暂停顿代替填充词",
      "学习五个与社区花园相关的搭配并各用一次",
      "检查谈论社区花园的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about community gardens and count the fillers.",
      "Prepare three specific details about community gardens before the next practice.",
      "Learn five collocations on community gardens and use them once."
    ],
    "tipsZh": [
      "录一段关于社区花园的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于社区花园的具体细节。",
      "学习五个与社区花园相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "community gardens",
    "topicZh": "社区花园"
  },
  {
    "id": "mss3-073",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Should governments spend more money on public sports facilities or on support for professional athletes?",
    "promptZh": "政府应该把更多资金投入公共体育设施，还是支持职业运动员？",
    "transcript": "I would put most of the money into public facilities, even though I understand why people admire professional athletes. A town with a good swimming pool, safe cycle paths and well-lit football pitches improves the health of thousands of ordinary people. That is also much cheaper than treating heart disease later. Funding elite athletes can bring national pride and inspire young people, and we should not pretend that medals come for free. But it benefits far fewer people directly, and there is always a risk that money is spent on a shiny stadium while local courts fall into disrepair. I suppose the right balance depends on the country and the sport. In general, I would prioritise the facilities people use every week, and fund elite sport through a mixture of public money and sponsors. Health should come first.",
    "wordCount": 138,
    "durationSeconds": 64,
    "overallBand": 6.5,
    "bandLabel": "IELTS Band 6.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response on sports funding is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于体育经费的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Vocabulary on sports funding is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于体育经费的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "A mix of simple and complex sentences about sports funding is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于体育经费的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: pronunciation of sports funding vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：体育经费相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on sports funding with a clear overall structure",
      "Supports the view on sports funding with relevant detail",
      "Uses connecting words to guide the listener through sports funding"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于体育经费的回答",
      "用相关细节支撑关于体育经费的观点",
      "使用连接词引导听者理解体育经费"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining sports funding",
      "Use more precise vocabulary about sports funding instead of general words",
      "Work on complex clauses so ideas about sports funding stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释体育经费时减少重复的句子开头",
      "多用与体育经费相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达体育经费的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about sports funding and count the fillers.",
      "Prepare three specific details about sports funding before the next practice.",
      "Learn five collocations on sports funding and use them once."
    ],
    "tipsZh": [
      "录一段关于体育经费的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于体育经费的具体细节。",
      "学习五个与体育经费相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "sports funding",
    "topicZh": "体育经费"
  },
  {
    "id": "mss3-074",
    "test": "IELTS",
    "part": "Part 3 (Abstract Discussion)",
    "prompt": "How important is it for adults to continue learning after they finish formal education?",
    "promptZh": "成年人完成正规教育后继续学习有多重要？",
    "transcript": "I think it is extremely important, partly because the world of work changes so quickly that a qualification earned at twenty-two cannot last a lifetime. People change careers, new technology arrives and whole industries shrink, so adults need chances to learn new skills without feeling that they have failed. But I would argue that learning is not only about jobs. Adult classes in languages, history or cooking give people confidence, help them meet others and keep their minds active, which matters especially as populations age. The barriers are usually time and money, and also fear: many adults assume they are too old to be beginners. That is why affordable evening classes, childcare and online options make such a difference. I would like to see learning accounts that allow everyone to take a short course every few years. Education should not stop at graduation.",
    "wordCount": 143,
    "durationSeconds": 64,
    "overallBand": 7.5,
    "bandLabel": "IELTS Band 7.5",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Ideas about adult education develop in a logical sequence, and the speaker rarely pauses in the wrong place.",
        "commentZh": "成人教育的观点按逻辑顺序展开，说话者很少在不恰当处停顿。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "A varied range of words and idioms related to adult education is used mostly accurately and appropriately.",
        "commentZh": "与成人教育相关的词汇和习语丰富多样，使用大体准确得体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8,
        "comment": "The speaker controls different sentence patterns on adult education well and makes very few grammatical errors.",
        "commentZh": "说话者很好地掌握了谈论成人教育的不同句式，语法错误很少。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: pronunciation of adult education terms is accurate, with generally natural intonation and linking.",
        "commentZh": "据文本估计：成人教育相关术语发音准确，语调和连读总体自然。"
      }
    ],
    "strengths": [
      "Develops ideas about adult education fluently and at length",
      "Uses topic-specific vocabulary about adult education with good control",
      "Links ideas on adult education with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于成人教育的观点",
      "对成人教育相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于成人教育的观点"
    ],
    "improvements": [
      "Develop the counter-argument around adult education more fully",
      "Avoid overusing one discourse marker when discussing adult education",
      "Fine-tune word stress and intonation on key terms about adult education"
    ],
    "improvementsZh": [
      "更充分地展开关于成人教育的反方观点",
      "讨论成人教育时避免过度使用同一个话语标记",
      "微调成人教育关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about adult education and mark every repeated word.",
      "Practise linking two contrasting ideas about adult education with a concession phrase.",
      "Learn five collocations on adult education and use them once."
    ],
    "tipsZh": [
      "录一段关于成人教育的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于成人教育的两个对立观点。",
      "学习五个与成人教育相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "adult education",
    "topicZh": "成人教育"
  },
  {
    "id": "mss3-075",
    "test": "IELTS",
    "part": "Part 3 (Discussion)",
    "prompt": "Is noise pollution a serious problem in modern cities?",
    "promptZh": "噪音污染是现代城市中的严重问题吗？",
    "transcript": "Um, yes, I think it is a serious problem, but people do not talk about it enough, you know. In my city there is always noise from cars, motorbikes and building work. I live near a main road, and sometimes at night I cannot sleep because of the traffic. My friend lives above a bar, and she says the music is very loud on weekends. Too much noise makes people tired and stressed, and it is bad for children too. I think the government should make some rules, like quieter roads near hospitals and schools, and better windows in old buildings. Also, maybe electric buses are quieter than normal buses. It is not as easy to see as dirty air, but I think it is just as important for health.",
    "wordCount": 130,
    "durationSeconds": 63,
    "overallBand": 5,
    "bandLabel": "IELTS Band 5.0",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Speech on noise pollution is fairly clear, yet hesitation and repeated phrases make the middle of the answer difficult to follow.",
        "commentZh": "关于噪音污染的表达还算清楚，但犹豫和重复短语让回答中段难以跟上。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5,
        "comment": "Word choice around noise pollution is simple; some expressions are paraphrased clumsily because the exact phrase is missing.",
        "commentZh": "围绕噪音污染的选词较简单，由于缺少准确表达，一些释义显得生硬。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "The speaker handles short structures on noise pollution reasonably, but longer sentences lose control halfway through.",
        "commentZh": "说话者能较好地处理噪音污染的短结构，但较长句子说到一半就失去控制。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: individual words about noise pollution are recognisable, but rhythm and word stress need clearer contrast.",
        "commentZh": "据文本估计：与噪音污染有关的单词尚可辨认，但节奏和词重音需更明显的对比。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about noise pollution despite hesitation",
      "A relevant personal example connected to noise pollution",
      "The main idea about noise pollution is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论噪音污染",
      "包含与噪音污染相关的个人例子",
      "关于噪音污染的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about noise pollution",
      "Learn five topic collocations about noise pollution and use them once each",
      "Check verb tenses and articles in longer sentences about noise pollution"
    ],
    "improvementsZh": [
      "谈论噪音污染时用短暂停顿代替填充词",
      "学习五个与噪音污染相关的搭配并各用一次",
      "检查谈论噪音污染的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about noise pollution and count the fillers.",
      "Prepare three specific details about noise pollution before the next practice.",
      "Learn five collocations on noise pollution and use them once."
    ],
    "tipsZh": [
      "录一段关于噪音污染的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于噪音污染的具体细节。",
      "学习五个与噪音污染相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "noise pollution",
    "topicZh": "噪音污染"
  },
  {
    "id": "mss3-076",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Some students prefer to study alone, while others prefer to study in groups. Which do you prefer? Explain your preference with details.",
    "promptZh": "独立口语：有些学生喜欢独自学习，另一些学生喜欢小组学习。你更喜欢哪一种？给出理由和例子。",
    "transcript": "I prefer studying alone most of the time. When I am in a group, it is easy to start talking about other things, and we often spend more time making a plan than actually studying. For example, last semester my friends and I agreed to review for a maths test together, but after thirty minutes we were just ordering food and talking about a basketball game. When I study alone in the library, I can decide how much time to spend on each chapter, and I can repeat a difficult part until I understand it. I still ask my classmates questions when I have a problem, so I am not completely alone. But for reading and memorising material, I think personal study is more efficient. Maybe group study is better for projects where we need different ideas, but for everyday homework I choose to work by myself.",
    "wordCount": 147,
    "durationSeconds": 69,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "There is a clear line of thought about studying alone or in groups, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于独自学习与小组学习的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Word choice for studying alone or in groups is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于独自学习与小组学习的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Control of grammar on studying alone or in groups is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对独自学习与小组学习的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: key words on studying alone or in groups are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：独自学习与小组学习的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on studying alone or in groups with a clear overall structure",
      "Supports the view on studying alone or in groups with relevant detail",
      "Uses connecting words to guide the listener through studying alone or in groups"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于独自学习与小组学习的回答",
      "用相关细节支撑关于独自学习与小组学习的观点",
      "使用连接词引导听者理解独自学习与小组学习"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining studying alone or in groups",
      "Use more precise vocabulary about studying alone or in groups instead of general words",
      "Work on complex clauses so ideas about studying alone or in groups stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释独自学习与小组学习时减少重复的句子开头",
      "多用与独自学习与小组学习相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达独自学习与小组学习的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about studying alone or in groups and count the fillers.",
      "Prepare three specific details about studying alone or in groups before the next practice.",
      "Learn five collocations on studying alone or in groups and use them once."
    ],
    "tipsZh": [
      "录一段关于独自学习与小组学习的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于独自学习与小组学习的具体细节。",
      "学习五个与独自学习与小组学习相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "studying alone or in groups",
    "topicZh": "独自学习与小组学习"
  },
  {
    "id": "mss3-077",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Some people prefer living in a big city, while others prefer living in a small town. Which would you choose? Use specific examples to support your choice.",
    "promptZh": "独立口语：有些人喜欢住在大城市，另一些人喜欢住在小城镇。你会选择哪一种？给出理由和例子。",
    "transcript": "Although a small town is calmer, I would rather live in a big city. The main reason is opportunity: there are more jobs, more courses and more chances to meet people from different backgrounds. When I was a student, I attended free lectures at three different universities just by taking the underground, which would be impossible in a village. I also like not needing a car. Buses and trains often run until late, and there is always a shop open if I need medicine at midnight. Of course, rent in a large city is high and the streets can be noisy, so I understand why some people move away. But for me, the energy and convenience are worth the cost. A small town might suit me later when I want to slow down, but right now a city offers experiences I cannot get anywhere else.",
    "wordCount": 145,
    "durationSeconds": 66,
    "overallBand": 7,
    "bandLabel": "TOEFL 26/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The answer on big city or small town flows smoothly, with only occasional hesitation and well-chosen linking words.",
        "commentZh": "关于大城市与小城镇的回答流畅，只有偶尔犹豫，连接词使用得当。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "The speaker uses precise vocabulary for big city or small town, including natural collocations and only occasional repetition.",
        "commentZh": "说话者谈论大城市与小城镇时用词准确，搭配自然，只有偶尔重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A range of complex structures about big city or small town is used accurately, with only minor slips that do not affect meaning.",
        "commentZh": "关于大城市与小城镇的多种复杂结构使用准确，只有不影响意思的小失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: clear stress and chunking around big city or small town would make the answer easy to follow.",
        "commentZh": "据文本估计：围绕大城市与小城镇的重音和意群清晰，回答应容易跟上。"
      }
    ],
    "strengths": [
      "Develops ideas about big city or small town fluently and at length",
      "Uses topic-specific vocabulary about big city or small town with good control",
      "Links ideas on big city or small town with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于大城市与小城镇的观点",
      "对大城市与小城镇相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于大城市与小城镇的观点"
    ],
    "improvements": [
      "Develop the counter-argument around big city or small town more fully",
      "Avoid overusing one discourse marker when discussing big city or small town",
      "Fine-tune word stress and intonation on key terms about big city or small town"
    ],
    "improvementsZh": [
      "更充分地展开关于大城市与小城镇的反方观点",
      "讨论大城市与小城镇时避免过度使用同一个话语标记",
      "微调大城市与小城镇关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about big city or small town and mark every repeated word.",
      "Practise linking two contrasting ideas about big city or small town with a concession phrase.",
      "Learn five collocations on big city or small town and use them once."
    ],
    "tipsZh": [
      "录一段关于大城市与小城镇的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于大城市与小城镇的两个对立观点。",
      "学习五个与大城市与小城镇相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "big city or small town",
    "topicZh": "大城市与小城镇"
  },
  {
    "id": "mss3-078",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Do you prefer taking notes by hand or on a laptop? Why?",
    "promptZh": "独立口语：你更喜欢手写记笔记还是用笔记本电脑记笔记？为什么？",
    "transcript": "Um, I prefer writing notes by hand, you know. For me, when I write with a pen, I remember the words better. Maybe it is because I cannot write every word, so I have to think and choose only the important things. On my laptop, I type everything very fast, and then when I look at my notes at home, I do not remember what the teacher said. Also, the laptop has the internet, so sometimes I open a website and I stop listening. But there is one bad thing about handwriting: it is slow, and when the teacher speaks fast, I miss some points. My handwriting is also not very clear. So for some classes, like history, I use a notebook, and for a computer class I use my laptop because I need to follow the steps. Mostly, I think handwriting is better for learning.",
    "wordCount": 146,
    "durationSeconds": 70,
    "overallBand": 5.5,
    "bandLabel": "TOEFL 18/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "Ideas about handwritten notes come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "手写笔记的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "The speaker has enough everyday words to discuss handwritten notes, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论手写笔记，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Basic grammar for discussing handwritten notes is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论手写笔记的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around handwritten notes would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕手写笔记的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about handwritten notes despite hesitation",
      "A relevant personal example connected to handwritten notes",
      "The main idea about handwritten notes is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论手写笔记",
      "包含与手写笔记相关的个人例子",
      "关于手写笔记的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about handwritten notes",
      "Learn five topic collocations about handwritten notes and use them once each",
      "Check verb tenses and articles in longer sentences about handwritten notes"
    ],
    "improvementsZh": [
      "谈论手写笔记时用短暂停顿代替填充词",
      "学习五个与手写笔记相关的搭配并各用一次",
      "检查谈论手写笔记的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about handwritten notes and count the fillers.",
      "Prepare three specific details about handwritten notes before the next practice.",
      "Learn five collocations on handwritten notes and use them once."
    ],
    "tipsZh": [
      "录一段关于手写笔记的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于手写笔记的具体细节。",
      "学习五个与手写笔记相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "handwritten notes",
    "topicZh": "手写笔记"
  },
  {
    "id": "mss3-079",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Do you agree or disagree that schools should teach practical skills such as cooking and managing money alongside academic subjects? Give reasons for your answer.",
    "promptZh": "独立口语：你是否同意学校应在学术科目之外教授烹饪、理财等实用技能？给出理由和例子。",
    "transcript": "I definitely think schools should teach more practical skills, although I would not want them to replace academic subjects entirely. The main argument for practical subjects is that they prepare students for ordinary adult life. Many young people leave school without knowing how to cook a simple meal, compare loan offers or fix a leaking tap, and those gaps cost them money and confidence later. I am not saying that everyone needs to become a carpenter or a stockbroker; the goal is basic competence. Schools could also use practical lessons to make academic concepts more concrete, so a student who struggles with fractions might understand them while following a recipe. The objection is usually that there is not enough room in the timetable and that exams do not measure these skills. But financial literacy and basic cookery could be taught as part of existing subjects, and I think the long-term benefits outweigh the scheduling difficulties. A well-rounded education should include both.",
    "wordCount": 161,
    "durationSeconds": 72,
    "overallBand": 7.5,
    "bandLabel": "TOEFL 28/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "The speaker discusses practical skills at school at length with natural pacing and effective signposting.",
        "commentZh": "说话者能自然地长篇谈论学校教授实用技能，节奏自然且过渡清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "Lexical choices around practical skills at school are specific and expressive, with only one or two slightly awkward phrases.",
        "commentZh": "围绕学校教授实用技能的选词具体而富有表现力，只有一两处措辞略显别扭。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Grammar in the answer on practical skills at school is flexible and mostly accurate, including conditionals and relative clauses.",
        "commentZh": "关于学校教授实用技能的语法灵活且大体准确，包括条件句和关系从句。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: the speaker communicates practical skills at school clearly, using varied stress to highlight key points.",
        "commentZh": "据文本估计：说话者能清楚表达学校教授实用技能，并用重音变化突出要点。"
      }
    ],
    "strengths": [
      "Develops ideas about practical skills at school fluently and at length",
      "Uses topic-specific vocabulary about practical skills at school with good control",
      "Links ideas on practical skills at school with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于学校教授实用技能的观点",
      "对学校教授实用技能相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于学校教授实用技能的观点"
    ],
    "improvements": [
      "Develop the counter-argument around practical skills at school more fully",
      "Avoid overusing one discourse marker when discussing practical skills at school",
      "Fine-tune word stress and intonation on key terms about practical skills at school"
    ],
    "improvementsZh": [
      "更充分地展开关于学校教授实用技能的反方观点",
      "讨论学校教授实用技能时避免过度使用同一个话语标记",
      "微调学校教授实用技能关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about practical skills at school and mark every repeated word.",
      "Practise linking two contrasting ideas about practical skills at school with a concession phrase.",
      "Learn five collocations on practical skills at school and use them once."
    ],
    "tipsZh": [
      "录一段关于学校教授实用技能的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于学校教授实用技能的两个对立观点。",
      "学习五个与学校教授实用技能相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "practical skills at school",
    "topicZh": "学校教授实用技能"
  },
  {
    "id": "mss3-080",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Some schools allow students to use smartphones in class for learning, while others ban them completely. Which policy do you think is better? Support your answer with examples.",
    "promptZh": "独立口语：有些学校允许学生在课堂上用智能手机辅助学习，另一些学校则完全禁止。你认为哪种规定更好？给出理由和例子。",
    "transcript": "I think students should not be allowed to use their phones during class, except maybe when the teacher asks them to do a quick online activity. The problem is that a phone is very distracting. Even when a student puts it in their pocket, they can feel it vibrate, and they start thinking about messages instead of the lesson. In my school, when phones were allowed, many students played games under the desk, and the teachers had to repeat instructions. Some people say phones are useful because students can check facts or use a dictionary, but the teacher can provide those tools on the board or on a computer. Also, if the rule is not clear, students will always argue about it. So I support a simple rule: phones stay off and in the bag. I think it makes class calmer and helps students focus.",
    "wordCount": 145,
    "durationSeconds": 68,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "There is a clear line of thought about phones in class, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于课堂手机的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Word choice for phones in class is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于课堂手机的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "Control of grammar on phones in class is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对课堂手机的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: key words on phones in class are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：课堂手机的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on phones in class with a clear overall structure",
      "Supports the view on phones in class with relevant detail",
      "Uses connecting words to guide the listener through phones in class"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于课堂手机的回答",
      "用相关细节支撑关于课堂手机的观点",
      "使用连接词引导听者理解课堂手机"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining phones in class",
      "Use more precise vocabulary about phones in class instead of general words",
      "Work on complex clauses so ideas about phones in class stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释课堂手机时减少重复的句子开头",
      "多用与课堂手机相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达课堂手机的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about phones in class and count the fillers.",
      "Prepare three specific details about phones in class before the next practice.",
      "Learn five collocations on phones in class and use them once."
    ],
    "tipsZh": [
      "录一段关于课堂手机的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于课堂手机的具体细节。",
      "学习五个与课堂手机相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "phones in class",
    "topicZh": "课堂手机"
  },
  {
    "id": "mss3-081",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Which is more important when choosing a job, a high salary or job satisfaction? Explain your view with details.",
    "promptZh": "独立口语：选择工作时，高薪和工作满意度哪个更重要？给出理由和例子。",
    "transcript": "I think salary matters more than job satisfaction for most people, although it is not a simple choice. Obviously, if you cannot afford your rent, your meals and your transport, it is very hard to be happy in your work, no matter how interesting the tasks are. I have a friend who quit a well-paid job because she was bored and stressed, and she was much happier afterwards, but she had some savings and no children, so she could afford the change. For someone supporting a family, choosing a lower salary can be a luxury they cannot afford. I also think these two things are not really opposites. A job that pays well but makes you miserable affects your health and relationships. The best situation is to find work that pays enough and that you do not dread every morning. So my answer is that money comes first up to a reasonable point, and satisfaction matters more after that.",
    "wordCount": 159,
    "durationSeconds": 74,
    "overallBand": 6.5,
    "bandLabel": "TOEFL 24/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "The response on salary or satisfaction is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于薪水与工作满意度的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Vocabulary on salary or satisfaction is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于薪水与工作满意度的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "A mix of simple and complex sentences about salary or satisfaction is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于薪水与工作满意度的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: pronunciation of salary or satisfaction vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：薪水与工作满意度相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on salary or satisfaction with a clear overall structure",
      "Supports the view on salary or satisfaction with relevant detail",
      "Uses connecting words to guide the listener through salary or satisfaction"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于薪水与工作满意度的回答",
      "用相关细节支撑关于薪水与工作满意度的观点",
      "使用连接词引导听者理解薪水与工作满意度"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining salary or satisfaction",
      "Use more precise vocabulary about salary or satisfaction instead of general words",
      "Work on complex clauses so ideas about salary or satisfaction stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释薪水与工作满意度时减少重复的句子开头",
      "多用与薪水与工作满意度相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达薪水与工作满意度的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about salary or satisfaction and count the fillers.",
      "Prepare three specific details about salary or satisfaction before the next practice.",
      "Learn five collocations on salary or satisfaction and use them once."
    ],
    "tipsZh": [
      "录一段关于薪水与工作满意度的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于薪水与工作满意度的具体细节。",
      "学习五个与薪水与工作满意度相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "salary or satisfaction",
    "topicZh": "薪水与工作满意度"
  },
  {
    "id": "mss3-082",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Some people prefer eating at home, while others prefer eating in restaurants. Which do you prefer? Use examples to support your answer.",
    "promptZh": "独立口语：有些人喜欢在家吃饭，另一些人喜欢去餐厅吃饭。你更喜欢哪一种？给出理由和例子。",
    "transcript": "Um, I think eating at home is better for me, you know. It is much cheaper, and I can choose what I put in my food. I can buy fresh vegetables and cook them with less oil and salt. Also, I do not have to wait for a table, and I can eat in my comfortable clothes. But sometimes I like going to a restaurant with my friends. It is nice to sit and talk, and I do not need to wash the dishes afterwards. Maybe once a week I go out, and on other days I cook. If I am very tired from work, it is difficult to cook, so I order food sometimes. But I think home cooking is healthier and saves money, so I try to do it most days. On the weekend I sometimes try a new recipe.",
    "wordCount": 142,
    "durationSeconds": 69,
    "overallBand": 5,
    "bandLabel": "TOEFL 15/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5,
        "comment": "Ideas about eating at home come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "在家吃饭的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "The speaker has enough everyday words to discuss eating at home, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论在家吃饭，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5,
        "comment": "Basic grammar for discussing eating at home is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论在家吃饭的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 4.5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around eating at home would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕在家吃饭的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about eating at home despite hesitation",
      "A relevant personal example connected to eating at home",
      "The main idea about eating at home is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论在家吃饭",
      "包含与在家吃饭相关的个人例子",
      "关于在家吃饭的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about eating at home",
      "Learn five topic collocations about eating at home and use them once each",
      "Check verb tenses and articles in longer sentences about eating at home"
    ],
    "improvementsZh": [
      "谈论在家吃饭时用短暂停顿代替填充词",
      "学习五个与在家吃饭相关的搭配并各用一次",
      "检查谈论在家吃饭的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about eating at home and count the fillers.",
      "Prepare three specific details about eating at home before the next practice.",
      "Learn five collocations on eating at home and use them once."
    ],
    "tipsZh": [
      "录一段关于在家吃饭的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于在家吃饭的具体细节。",
      "学习五个与在家吃饭相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "eating at home",
    "topicZh": "在家吃饭"
  },
  {
    "id": "mss3-083",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Do you prefer shopping online or in physical stores? Give reasons for your preference.",
    "promptZh": "独立口语：你更喜欢网上购物还是在实体店购物？给出理由和例子。",
    "transcript": "I do most of my shopping online, but I do not think it is better for everything. For books, electronics and household items, online shopping is hard to beat. I can compare prices in a few minutes, read reviews and have the order delivered to my door, which is especially useful when I work long hours. However, I still prefer physical shops for clothes and shoes, because sizes are not consistent and I want to feel the material before I pay. I also think local high streets suffer when everyone buys online, so I try to buy fresh food from the market near my flat. The other issue is returns: sending something back can be inconvenient and wasteful. So online shopping is faster and more convenient, but physical shops still have a purpose. A sensible approach is to use each one for what it does best.",
    "wordCount": 146,
    "durationSeconds": 67,
    "overallBand": 7,
    "bandLabel": "TOEFL 26/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The speaker discusses online shopping at length with natural pacing and effective signposting.",
        "commentZh": "说话者能自然地长篇谈论网上购物，节奏自然且过渡清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "Lexical choices around online shopping are specific and expressive, with only one or two slightly awkward phrases.",
        "commentZh": "围绕网上购物的选词具体而富有表现力，只有一两处措辞略显别扭。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Grammar in the answer on online shopping is flexible and mostly accurate, including conditionals and relative clauses.",
        "commentZh": "关于网上购物的语法灵活且大体准确，包括条件句和关系从句。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: the speaker communicates online shopping clearly, using varied stress to highlight key points.",
        "commentZh": "据文本估计：说话者能清楚表达网上购物，并用重音变化突出要点。"
      }
    ],
    "strengths": [
      "Develops ideas about online shopping fluently and at length",
      "Uses topic-specific vocabulary about online shopping with good control",
      "Links ideas on online shopping with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于网上购物的观点",
      "对网上购物相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于网上购物的观点"
    ],
    "improvements": [
      "Develop the counter-argument around online shopping more fully",
      "Avoid overusing one discourse marker when discussing online shopping",
      "Fine-tune word stress and intonation on key terms about online shopping"
    ],
    "improvementsZh": [
      "更充分地展开关于网上购物的反方观点",
      "讨论网上购物时避免过度使用同一个话语标记",
      "微调网上购物关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about online shopping and mark every repeated word.",
      "Practise linking two contrasting ideas about online shopping with a concession phrase.",
      "Learn five collocations on online shopping and use them once."
    ],
    "tipsZh": [
      "录一段关于网上购物的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于网上购物的两个对立观点。",
      "学习五个与网上购物相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "online shopping",
    "topicZh": "网上购物"
  },
  {
    "id": "mss3-084",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Should cities protect old historic buildings even if it means building fewer new homes? Support your choice with specific examples.",
    "promptZh": "独立口语：城市是否应该保护古老的历史建筑，即使这意味着新建住房会减少？给出理由和例子。",
    "transcript": "This is a genuinely difficult trade-off, and I would resist the temptation to say that old buildings are always worth saving. Some historic structures have real cultural value and give a city its identity, so knocking them down for another anonymous block of flats would be a loss. On the other hand, cities face an urgent housing shortage, and treating every old warehouse as untouchable pushes prices even higher for ordinary residents. What I would argue for is adaptive reuse rather than a simple choice between preservation and demolition. Many old buildings can be converted into apartments, workshops or community spaces while keeping their façade and character. Where that is structurally impossible, the case for demolition becomes stronger, particularly if the new development includes mixed-income housing rather than luxury flats. The decision should be made building by building, with honest costing and public consultation, instead of applying a blanket rule in either direction. Heritage matters, but so does the right to live somewhere affordable.",
    "wordCount": 165,
    "durationSeconds": 73,
    "overallBand": 8,
    "bandLabel": "TOEFL 29/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8.5,
        "comment": "Speech on historic buildings moves smoothly between general points and detail, with virtually no wasted words.",
        "commentZh": "关于历史建筑的表达在概括与细节间顺畅切换，几乎没有废话。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8.5,
        "comment": "Word choice in the discussion of historic buildings is consistently apt, varied and stylistically effective.",
        "commentZh": "讨论历史建筑时的选词始终贴切、多样且富有表达效果。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8,
        "comment": "The discussion of historic buildings displays very strong grammatical control without sounding rehearsed.",
        "commentZh": "对历史建筑的讨论展现出很强的语法掌控力，同时不显背诵痕迹。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8,
        "comment": "Estimated from the transcript: the speaker uses pauses and emphasis on historic buildings skilfully, making meaning immediately clear.",
        "commentZh": "据文本估计：说话者巧妙运用停顿和强调来呈现历史建筑，意思一听就明白。"
      }
    ],
    "strengths": [
      "Discusses historic buildings with confidence and a natural speaking style",
      "Uses precise, varied vocabulary about historic buildings without sounding rehearsed",
      "Organises complex ideas about historic buildings effortlessly for the listener"
    ],
    "strengthsZh": [
      "以自信自然的表达风格讨论历史建筑",
      "关于历史建筑的词汇精准多样，且不显背诵",
      "能毫不费力地为听者组织关于历史建筑的复杂观点"
    ],
    "improvements": [
      "Add one more concrete example about historic buildings to balance the abstract points",
      "Keep the closing point on historic buildings as tight as the opening",
      "Vary register slightly to make the discussion of historic buildings even more engaging"
    ],
    "improvementsZh": [
      "为历史建筑再补一个具体例子，以平衡抽象论述",
      "让关于历史建筑的结尾与开头一样紧凑",
      "略微调整语体，让关于历史建筑的讨论更有吸引力"
    ],
    "tips": [
      "Record a two-minute answer about historic buildings and mark every repeated word.",
      "Practise linking two contrasting ideas about historic buildings with a concession phrase.",
      "Learn five collocations on historic buildings and use them once."
    ],
    "tipsZh": [
      "录一段关于历史建筑的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于历史建筑的两个对立观点。",
      "学习五个与历史建筑相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "historic buildings",
    "topicZh": "历史建筑"
  },
  {
    "id": "mss3-085",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Should people who live in apartments be allowed to keep pets? Explain your position with examples.",
    "promptZh": "独立口语：住在公寓里的人应该被允许养宠物吗？给出理由和例子。",
    "transcript": "Um, I think pets should be allowed in apartments, but with some rules, you know. Many people who live in flats are lonely, and a cat or a small dog can be very good company. Also, a pet is a big responsibility, and it is not fair if only people with houses can have one. But there are some problems. Dogs need to go outside and exercise, and in a small apartment it can be hard. Some neighbours are afraid of dogs, and some are allergic to cats. Also, noise can be a problem at night. So I think the building should allow pets, but the owner must make sure the animal is quiet and clean, and dogs should not run in the shared garden without a lead. Maybe the owner can pay a small deposit too. If everyone is responsible, I think it is fine.",
    "wordCount": 146,
    "durationSeconds": 70,
    "overallBand": 5.5,
    "bandLabel": "TOEFL 18/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6,
        "comment": "The answer on pets in apartments is understandable, but long pauses, fillers and repetition break the flow.",
        "commentZh": "关于公寓养宠物的回答可以理解，但较长停顿、填充词和重复打断了流畅度。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "Vocabulary for pets in apartments is basic and repetitive, with several general words used where a more precise term is needed.",
        "commentZh": "谈论公寓养宠物的词汇基础且重复，一些泛词本可以用更准确的词替代。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Simple sentence forms about pets in apartments are mostly correct, but complex clauses break down and tense errors recur.",
        "commentZh": "关于公寓养宠物的简单句大体正确，但复杂从句会出错，时态错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: stress and intonation on pets in apartments are limited, so some words would probably be hard to follow.",
        "commentZh": "据文本估计：谈论公寓养宠物时的重音和语调变化有限，部分词可能难以听懂。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about pets in apartments despite hesitation",
      "A relevant personal example connected to pets in apartments",
      "The main idea about pets in apartments is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论公寓养宠物",
      "包含与公寓养宠物相关的个人例子",
      "关于公寓养宠物的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about pets in apartments",
      "Learn five topic collocations about pets in apartments and use them once each",
      "Check verb tenses and articles in longer sentences about pets in apartments"
    ],
    "improvementsZh": [
      "谈论公寓养宠物时用短暂停顿代替填充词",
      "学习五个与公寓养宠物相关的搭配并各用一次",
      "检查谈论公寓养宠物的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about pets in apartments and count the fillers.",
      "Prepare three specific details about pets in apartments before the next practice.",
      "Learn five collocations on pets in apartments and use them once."
    ],
    "tipsZh": [
      "录一段关于公寓养宠物的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于公寓养宠物的具体细节。",
      "学习五个与公寓养宠物相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "pets in apartments",
    "topicZh": "公寓养宠物"
  },
  {
    "id": "mss3-086",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Do you agree or disagree that schools should spend more money on competitive sports teams than on other sports activities? Give reasons and examples from your experience.",
    "promptZh": "独立口语：你是否同意学校应在竞技运动队上比在其他体育活动上投入更多资金？给出理由和例子。",
    "transcript": "I think school sports teams are valuable, but schools should make sure they do not only serve the best players. Being part of a team teaches students to turn up on time, to encourage each other and to accept a loss without blaming everyone else. I played on a basketball team at school, and although we did not win many games, the training gave me a routine and some of my closest friends. However, I have also seen schools spend most of their sports budget on one impressive football team while ordinary students get very little space or equipment. That seems backwards. If the aim is health and participation, schools should offer casual clubs, dance, swimming and other activities, not just competitive teams. Competitive sport can be part of the picture, but it should not be the only option. The point is to help students enjoy moving, not only to win trophies.",
    "wordCount": 152,
    "durationSeconds": 71,
    "overallBand": 6.5,
    "bandLabel": "TOEFL 24/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "Ideas about school sports teams are linked logically, although hesitation and a few repeated phrases interrupt the smoother stretches.",
        "commentZh": "学校运动队的观点衔接有逻辑，不过犹豫和少量重复短语打断了较流畅的部分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "The speaker uses a reasonable range of words for school sports teams, though general terms sometimes replace more exact vocabulary.",
        "commentZh": "说话者为学校运动队使用了尚可的词汇范围，不过有时会用泛词替代更准确的词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Grammar for school sports teams is mostly correct; occasional tense slips and awkward clauses do not obscure meaning.",
        "commentZh": "谈论学校运动队的语法大体正确，偶有时态失误和别扭从句，但不影响理解。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: the speaker is mostly clear on school sports teams, though some endings and vowel sounds need work.",
        "commentZh": "据文本估计：说话者谈论学校运动队时大体清楚，但部分词尾和元音需要改进。"
      }
    ],
    "strengths": [
      "Sustains the answer on school sports teams with a clear overall structure",
      "Supports the view on school sports teams with relevant detail",
      "Uses connecting words to guide the listener through school sports teams"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于学校运动队的回答",
      "用相关细节支撑关于学校运动队的观点",
      "使用连接词引导听者理解学校运动队"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining school sports teams",
      "Use more precise vocabulary about school sports teams instead of general words",
      "Work on complex clauses so ideas about school sports teams stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释学校运动队时减少重复的句子开头",
      "多用与学校运动队相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达学校运动队的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about school sports teams and count the fillers.",
      "Prepare three specific details about school sports teams before the next practice.",
      "Learn five collocations on school sports teams and use them once."
    ],
    "tipsZh": [
      "录一段关于学校运动队的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于学校运动队的具体细节。",
      "学习五个与学校运动队相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "school sports teams",
    "topicZh": "学校运动队"
  },
  {
    "id": "mss3-087",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Do you think social media is a good main source of news? Support your view with details.",
    "promptZh": "独立口语：你认为社交媒体是获取新闻的好主要来源吗？给出理由和例子。",
    "transcript": "I think social media is useful for finding out that something has happened, but I do not trust it as my main source of news. On social media, news arrives very fast, and you can see videos and opinions from many people. But it is also easy to share something that is not true, or to see only the side you already agree with. During a storm in my city last year, there were many false posts saying that a bridge had collapsed, and my aunt was very worried until she checked the official website. That showed me the importance of reliable sources. Newspapers and their websites may be slower, and sometimes they have their own biases too, but they usually check facts before publishing. My routine is to get quick updates from social media and then read a proper article to understand the details. So I use both, but I do not treat every post as real news.",
    "wordCount": 159,
    "durationSeconds": 75,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The speaker sustains the answer on news sources well, using basic discourse markers but occasionally losing momentum.",
        "commentZh": "说话者能较好地持续谈论新闻来源，会使用基础话语标记，但偶尔失去节奏。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "There is some topic vocabulary about news sources and occasional less common expressions, but repetition still appears.",
        "commentZh": "谈及新闻来源时有一些主题词汇和少量较不常见的表达，但重复仍然存在。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6.5,
        "comment": "The speaker attempts complex structures about news sources with partial success and a few recurring errors.",
        "commentZh": "说话者尝试使用关于新闻来源的复杂结构，部分成功，但有些错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: the message about news sources is easy to follow, but rhythm and emphasis are somewhat even.",
        "commentZh": "据文本估计：关于新闻来源的信息容易跟上，但节奏和强调略显平均。"
      }
    ],
    "strengths": [
      "Sustains the answer on news sources with a clear overall structure",
      "Supports the view on news sources with relevant detail",
      "Uses connecting words to guide the listener through news sources"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于新闻来源的回答",
      "用相关细节支撑关于新闻来源的观点",
      "使用连接词引导听者理解新闻来源"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining news sources",
      "Use more precise vocabulary about news sources instead of general words",
      "Work on complex clauses so ideas about news sources stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释新闻来源时减少重复的句子开头",
      "多用与新闻来源相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达新闻来源的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about news sources and count the fillers.",
      "Prepare three specific details about news sources before the next practice.",
      "Learn five collocations on news sources and use them once."
    ],
    "tipsZh": [
      "录一段关于新闻来源的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于新闻来源的具体细节。",
      "学习五个与新闻来源相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "news sources",
    "topicZh": "新闻来源"
  },
  {
    "id": "mss3-088",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Do you prefer travelling alone or with companions? Explain your answer with examples.",
    "promptZh": "独立口语：你更喜欢独自旅行还是与人结伴旅行？给出理由和例子。",
    "transcript": "I have done both, and I would say travelling alone is better for some trips and with company for others. When I went to Kyoto by myself for five days, I could decide to spend three hours in one temple without worrying that my friends were bored, and I ate wherever I happened to be at lunchtime. That freedom is the main advantage of travelling alone, and it also forces you to talk to strangers, which is how I met a family who invited me to a local festival. The obvious problem is that there is nobody to share the moment with, and if something goes wrong, you have to solve it by yourself. Travelling with a close friend can make even a delayed train funny, as long as you agree on the budget and the pace before you leave. So I would choose solo travel for a long trip where I want flexibility, and travel with one easy-going companion for a holiday where the point is shared memories.",
    "wordCount": 169,
    "durationSeconds": 76,
    "overallBand": 7.5,
    "bandLabel": "TOEFL 28/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "Coherence on travelling alone is strong, although a few unnecessary repetitions slightly slow the delivery.",
        "commentZh": "独自旅行的连贯性很强，但少量不必要的重复略微拖慢了表达。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "The answer on travelling alone shows good control of less common vocabulary and paraphrases ideas effectively.",
        "commentZh": "关于独自旅行的回答显示对较不常见词汇的良好掌握，并能有效转述观点。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex sentences about travelling alone are generally well formed, with occasional small errors under longer turns.",
        "commentZh": "关于独自旅行的复杂句通常结构完整，长段表达中偶有小错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: sounds and word stress on travelling alone are mostly precise, with only minor L1 traces.",
        "commentZh": "据文本估计：独自旅行相关的音素和词重音大多精准，仅带轻微母语痕迹。"
      }
    ],
    "strengths": [
      "Develops ideas about travelling alone fluently and at length",
      "Uses topic-specific vocabulary about travelling alone with good control",
      "Links ideas on travelling alone with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于独自旅行的观点",
      "对独自旅行相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于独自旅行的观点"
    ],
    "improvements": [
      "Develop the counter-argument around travelling alone more fully",
      "Avoid overusing one discourse marker when discussing travelling alone",
      "Fine-tune word stress and intonation on key terms about travelling alone"
    ],
    "improvementsZh": [
      "更充分地展开关于独自旅行的反方观点",
      "讨论独自旅行时避免过度使用同一个话语标记",
      "微调独自旅行关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about travelling alone and mark every repeated word.",
      "Practise linking two contrasting ideas about travelling alone with a concession phrase.",
      "Learn five collocations on travelling alone and use them once."
    ],
    "tipsZh": [
      "录一段关于独自旅行的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于独自旅行的两个对立观点。",
      "学习五个与独自旅行相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "travelling alone",
    "topicZh": "独自旅行"
  },
  {
    "id": "mss3-089",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Should schools teach public speaking skills to all students? Use specific reasons and examples.",
    "promptZh": "独立口语：学校应该向所有学生教授公众演讲技能吗？给出理由和例子。",
    "transcript": "I think public speaking is a skill that schools should teach, although I would phrase it more broadly as learning to explain your ideas clearly to a group. Not everyone needs to give conference keynotes, but most people will at some point present a project, speak at a meeting or give a toast at a wedding. What makes these situations frightening is usually unfamiliarity rather than a lack of ability, so practice in a supportive setting helps enormously. I would not advocate a narrow focus on formal speeches. Students could practise explaining a graph, chairing a discussion or disagreeing politely, which are just as useful in working life. The objection is often that shy students find it uncomfortable, and that is a fair point. However, avoiding it altogether only makes the fear worse. A good teacher starts with pair work and small groups before asking anyone to stand in front of the whole class. With gradual exposure, most people become noticeably more confident, and that confidence transfers to other areas of life.",
    "wordCount": 172,
    "durationSeconds": 76,
    "overallBand": 8,
    "bandLabel": "TOEFL 29/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "The response on public speaking is fluent and well organised, with natural pauses used for emphasis rather than hesitation.",
        "commentZh": "关于公众演讲的回答流利且条理清晰，自然停顿用于强调而非犹豫。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Vocabulary for public speaking is precise, wide-ranging and idiomatic, with natural collocations throughout.",
        "commentZh": "谈论公众演讲的词汇精准、丰富且地道，搭配自然贯穿全篇。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8,
        "comment": "Grammar on public speaking is varied and consistently accurate, with sophisticated structures used naturally.",
        "commentZh": "关于公众演讲的语法多样且始终准确，复杂结构使用自然。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8.5,
        "comment": "Estimated from the transcript: varied stress, natural chunking and precise sounds on public speaking would support effortless listening.",
        "commentZh": "据文本估计：公众演讲相关的重音变化、自然意群和精准发音应让人轻松听懂。"
      }
    ],
    "strengths": [
      "Discusses public speaking with confidence and a natural speaking style",
      "Uses precise, varied vocabulary about public speaking without sounding rehearsed",
      "Organises complex ideas about public speaking effortlessly for the listener"
    ],
    "strengthsZh": [
      "以自信自然的表达风格讨论公众演讲",
      "关于公众演讲的词汇精准多样，且不显背诵",
      "能毫不费力地为听者组织关于公众演讲的复杂观点"
    ],
    "improvements": [
      "Add one more concrete example about public speaking to balance the abstract points",
      "Keep the closing point on public speaking as tight as the opening",
      "Vary register slightly to make the discussion of public speaking even more engaging"
    ],
    "improvementsZh": [
      "为公众演讲再补一个具体例子，以平衡抽象论述",
      "让关于公众演讲的结尾与开头一样紧凑",
      "略微调整语体，让关于公众演讲的讨论更有吸引力"
    ],
    "tips": [
      "Record a two-minute answer about public speaking and mark every repeated word.",
      "Practise linking two contrasting ideas about public speaking with a concession phrase.",
      "Learn five collocations on public speaking and use them once."
    ],
    "tipsZh": [
      "录一段关于公众演讲的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于公众演讲的两个对立观点。",
      "学习五个与公众演讲相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "public speaking",
    "topicZh": "公众演讲"
  },
  {
    "id": "mss3-090",
    "test": "TOEFL",
    "part": "TOEFL Independent",
    "prompt": "Independent speaking: Should university students take part-time jobs while they are studying? Give reasons for your opinion.",
    "promptZh": "独立口语：大学生在学习期间应该做兼职吗？给出理由和例子。",
    "transcript": "Um, I think it is okay for university students to work, but they should not work too much, you know. My cousin worked in a café when she was a student. She earned money for her books and she also made some friends there. She said it was good to do something different from studying. But in her final year she worked every weekend and she was very tired, so she did not study enough and her grades went down. I think a student should study first, because the university is expensive and the main reason to go there is to learn. Maybe ten hours a week is fine, or working only in the holiday. Also, a job related to your subject is very useful. I think it depends on the person and the subject, but health and study should come first. Maybe the university can help students find flexible jobs.",
    "wordCount": 151,
    "durationSeconds": 74,
    "overallBand": 5,
    "bandLabel": "TOEFL 15/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas about working at university come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "大学期间打工的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "The speaker has enough everyday words to discuss working at university, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论大学期间打工，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5,
        "comment": "Basic grammar for discussing working at university is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论大学期间打工的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around working at university would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕大学期间打工的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about working at university despite hesitation",
      "A relevant personal example connected to working at university",
      "The main idea about working at university is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论大学期间打工",
      "包含与大学期间打工相关的个人例子",
      "关于大学期间打工的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about working at university",
      "Learn five topic collocations about working at university and use them once each",
      "Check verb tenses and articles in longer sentences about working at university"
    ],
    "improvementsZh": [
      "谈论大学期间打工时用短暂停顿代替填充词",
      "学习五个与大学期间打工相关的搭配并各用一次",
      "检查谈论大学期间打工的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about working at university and count the fillers.",
      "Prepare three specific details about working at university before the next practice.",
      "Learn five collocations on working at university and use them once."
    ],
    "tipsZh": [
      "录一段关于大学期间打工的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于大学期间打工的具体细节。",
      "学习五个与大学期间打工相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "working at university",
    "topicZh": "大学期间打工"
  },
  {
    "id": "mss3-091",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they cast doubt on the reading's claim that green roofs are too expensive and impractical for most cities.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“绿色屋顶对多数城市而言过于昂贵且不切实际”的观点。",
    "transcript": "The reading says green roofs are not practical because they are expensive to build and difficult to maintain, but the lecture disagrees with both points. First, about the cost. The professor explains that although the first cost is high, a green roof lasts much longer than a normal roof, so you do not need to replace it as often. Also, the building uses less energy for heating and cooling, so the owner saves money every month. Second, the reading says maintenance is a problem, but the lecture says the plants are mostly native grasses and they do not need much watering. Workers only need to check them a few times a year. The lecture also mentions that green roofs hold rainwater after heavy storms, which reduces pressure on the city's drains. So the professor thinks the reading looks only at the short-term cost and ignores the long-term benefits.",
    "wordCount": 148,
    "durationSeconds": 70,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The speaker sustains the answer on green roofs well, using basic discourse markers but occasionally losing momentum.",
        "commentZh": "说话者能较好地持续谈论绿色屋顶，会使用基础话语标记，但偶尔失去节奏。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "There is some topic vocabulary about green roofs and occasional less common expressions, but repetition still appears.",
        "commentZh": "谈及绿色屋顶时有一些主题词汇和少量较不常见的表达，但重复仍然存在。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "The speaker attempts complex structures about green roofs with partial success and a few recurring errors.",
        "commentZh": "说话者尝试使用关于绿色屋顶的复杂结构，部分成功，但有些错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: the message about green roofs is easy to follow, but rhythm and emphasis are somewhat even.",
        "commentZh": "据文本估计：关于绿色屋顶的信息容易跟上，但节奏和强调略显平均。"
      }
    ],
    "strengths": [
      "Sustains the answer on green roofs with a clear overall structure",
      "Supports the view on green roofs with relevant detail",
      "Uses connecting words to guide the listener through green roofs"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于绿色屋顶的回答",
      "用相关细节支撑关于绿色屋顶的观点",
      "使用连接词引导听者理解绿色屋顶"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining green roofs",
      "Use more precise vocabulary about green roofs instead of general words",
      "Work on complex clauses so ideas about green roofs stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释绿色屋顶时减少重复的句子开头",
      "多用与绿色屋顶相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达绿色屋顶的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about green roofs and count the fillers.",
      "Prepare three specific details about green roofs before the next practice.",
      "Learn five collocations on green roofs and use them once."
    ],
    "tipsZh": [
      "录一段关于绿色屋顶的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于绿色屋顶的具体细节。",
      "学习五个与绿色屋顶相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "green roofs",
    "topicZh": "绿色屋顶"
  },
  {
    "id": "mss3-092",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they challenge the reading's claim that a four-day working week would harm productivity and customer service.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“四天工作制会损害生产率和客户服务”的观点。",
    "transcript": "The reading claims that a four-day working week would hurt companies because productivity would fall and customers would not get help on Fridays. The lecturer challenges both claims by describing a pilot programme in a software company. First, she says output did not decrease when employees worked one day less; in fact, the number of completed projects rose slightly because meetings were shorter and people wasted less time. Second, the reading worries about customer service, but the company changed its schedule so that some staff take Monday off and others take Friday, and everyone works longer hours on the remaining days. As a result, the office stayed open all week and clients did not notice a difference. The professor also mentions that sick leave fell sharply, which saved money. She concludes that the problem is not the number of days itself, but how companies organise the work. So the lecture suggests the reading's fears are based on assumptions rather than evidence.",
    "wordCount": 161,
    "durationSeconds": 75,
    "overallBand": 6.5,
    "bandLabel": "TOEFL 24/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "There is a clear line of thought about four-day working week, though pauses and self-corrections appear at key moments.",
        "commentZh": "关于四天工作制的思路清晰，但在关键处会出现停顿和自我纠正。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6.5,
        "comment": "Word choice for four-day working week is mostly appropriate, with meaning clear despite a few awkward collocations.",
        "commentZh": "关于四天工作制的选词大体恰当，虽有少数搭配别扭，但意思清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Control of grammar on four-day working week is adequate, with simple forms accurate and complex ones sometimes faulty.",
        "commentZh": "对四天工作制的语法掌握够用，简单句式准确，复杂句式有时出错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6,
        "comment": "Estimated from the transcript: key words on four-day working week are usually clear, with first-language influence in a few sounds.",
        "commentZh": "据文本估计：四天工作制的关键词通常清楚，少数音素带有母语影响。"
      }
    ],
    "strengths": [
      "Sustains the answer on four-day working week with a clear overall structure",
      "Supports the view on four-day working week with relevant detail",
      "Uses connecting words to guide the listener through four-day working week"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于四天工作制的回答",
      "用相关细节支撑关于四天工作制的观点",
      "使用连接词引导听者理解四天工作制"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining four-day working week",
      "Use more precise vocabulary about four-day working week instead of general words",
      "Work on complex clauses so ideas about four-day working week stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释四天工作制时减少重复的句子开头",
      "多用与四天工作制相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达四天工作制的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about four-day working week and count the fillers.",
      "Prepare three specific details about four-day working week before the next practice.",
      "Learn five collocations on four-day working week and use them once."
    ],
    "tipsZh": [
      "录一段关于四天工作制的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于四天工作制的具体细节。",
      "学习五个与四天工作制相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "four-day working week",
    "topicZh": "四天工作制"
  },
  {
    "id": "mss3-093",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they cast doubt on the reading's claim that wildlife bridges and tunnels are a waste of money.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“野生动物桥梁和隧道是浪费资金”的观点。",
    "transcript": "The reading claims that wildlife bridges and tunnels are a waste of money because they are expensive and animals may not use them. The lecture disputes this with evidence from a two-year study in a national park. First, the professor explains that the cost of building a crossing is small compared with the cost of accidents when cars hit large animals. In the area studied, collisions with deer fell by about eighty percent after the bridge opened, so the insurance savings alone paid for part of the project. Second, the reading worries that animals will avoid the crossing, but the lecture says that automatic cameras recorded bears, deer and even small animals using it within a few months. The professor admits that the bridge must be placed where animals naturally move, and that is why researchers used GPS collars before building it. Overall, she argues that careful planning makes wildlife crossings effective, not wasteful.",
    "wordCount": 154,
    "durationSeconds": 70,
    "overallBand": 7,
    "bandLabel": "TOEFL 26/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7.5,
        "comment": "The answer on wildlife crossings flows smoothly, with only occasional hesitation and well-chosen linking words.",
        "commentZh": "关于野生动物通道的回答流畅，只有偶尔犹豫，连接词使用得当。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7,
        "comment": "The speaker uses precise vocabulary for wildlife crossings, including natural collocations and only occasional repetition.",
        "commentZh": "说话者谈论野生动物通道时用词准确，搭配自然，只有偶尔重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "A range of complex structures about wildlife crossings is used accurately, with only minor slips that do not affect meaning.",
        "commentZh": "关于野生动物通道的多种复杂结构使用准确，只有不影响意思的小失误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7,
        "comment": "Estimated from the transcript: clear stress and chunking around wildlife crossings would make the answer easy to follow.",
        "commentZh": "据文本估计：围绕野生动物通道的重音和意群清晰，回答应容易跟上。"
      }
    ],
    "strengths": [
      "Develops ideas about wildlife crossings fluently and at length",
      "Uses topic-specific vocabulary about wildlife crossings with good control",
      "Links ideas on wildlife crossings with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于野生动物通道的观点",
      "对野生动物通道相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于野生动物通道的观点"
    ],
    "improvements": [
      "Develop the counter-argument around wildlife crossings more fully",
      "Avoid overusing one discourse marker when discussing wildlife crossings",
      "Fine-tune word stress and intonation on key terms about wildlife crossings"
    ],
    "improvementsZh": [
      "更充分地展开关于野生动物通道的反方观点",
      "讨论野生动物通道时避免过度使用同一个话语标记",
      "微调野生动物通道关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about wildlife crossings and mark every repeated word.",
      "Practise linking two contrasting ideas about wildlife crossings with a concession phrase.",
      "Learn five collocations on wildlife crossings and use them once."
    ],
    "tipsZh": [
      "录一段关于野生动物通道的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于野生动物通道的两个对立观点。",
      "学习五个与野生动物通道相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "wildlife crossings",
    "topicZh": "野生动物通道"
  },
  {
    "id": "mss3-094",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they challenge the reading's claim that school uniforms save families money and help students focus.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“校服能为家庭省钱并帮助学生专注”的观点。",
    "transcript": "The reading says school uniforms are good because they are cheaper for families and help students focus on studying. The lecture thinks these arguments are not so strong. First, the professor says uniforms are not really cheaper, because parents must buy several sets for different seasons, and the price can be high when the school chooses a special supplier. Families also have to buy normal clothes for weekends, so the saving is small. Second, the reading says uniforms reduce social differences, but the lecture says students still compete with shoes, bags and phones, so the pressure does not disappear. She also mentions a study where schools with uniforms did not have better grades than schools without them. The only point she accepts is that uniforms make it easier for teachers to identify students on trips. But overall, she believes the benefits are exaggerated and schools should focus on clear rules and good teaching instead of uniforms.",
    "wordCount": 156,
    "durationSeconds": 75,
    "overallBand": 5.5,
    "bandLabel": "TOEFL 18/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas about school uniform research come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "校服研究证据的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "The speaker has enough everyday words to discuss school uniform research, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论校服研究证据，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 5.5,
        "comment": "Basic grammar for discussing school uniform research is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论校服研究证据的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around school uniform research would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕校服研究证据的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about school uniform research despite hesitation",
      "A relevant personal example connected to school uniform research",
      "The main idea about school uniform research is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论校服研究证据",
      "包含与校服研究证据相关的个人例子",
      "关于校服研究证据的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about school uniform research",
      "Learn five topic collocations about school uniform research and use them once each",
      "Check verb tenses and articles in longer sentences about school uniform research"
    ],
    "improvementsZh": [
      "谈论校服研究证据时用短暂停顿代替填充词",
      "学习五个与校服研究证据相关的搭配并各用一次",
      "检查谈论校服研究证据的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about school uniform research and count the fillers.",
      "Prepare three specific details about school uniform research before the next practice.",
      "Learn five collocations on school uniform research and use them once."
    ],
    "tipsZh": [
      "录一段关于校服研究证据的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于校服研究证据的具体细节。",
      "学习五个与校服研究证据相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "school uniform research",
    "topicZh": "校服研究证据"
  },
  {
    "id": "mss3-095",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they challenge the reading's claim that electronic textbooks are cheaper and more convenient than printed books.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“电子教材比纸质书更便宜、更方便”的观点。",
    "transcript": "The reading argues that electronic textbooks are better than printed ones because they are lighter to carry and cheaper for students. The lecture partly agrees that they are convenient, but it points out three problems. First, the professor says the licence for an e-book often lasts only one year, so a student may pay again if they retake a course, while a printed book can be sold after the year ends. Second, she explains that students reading on screens are more likely to check messages or move between pages, which makes it harder to concentrate for a long time. Third, some students cannot afford a tablet, so the university has to lend devices, and that cost is not counted in the price of the e-book. The professor does not say e-textbooks are useless; she says the reading's claim that they are simply cheaper and better ignores these practical problems. So the lecture casts doubt on the reading's conclusion.",
    "wordCount": 158,
    "durationSeconds": 75,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "The speaker sustains the answer on electronic textbooks well, using basic discourse markers but occasionally losing momentum.",
        "commentZh": "说话者能较好地持续谈论电子教材，会使用基础话语标记，但偶尔失去节奏。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "There is some topic vocabulary about electronic textbooks and occasional less common expressions, but repetition still appears.",
        "commentZh": "谈及电子教材时有一些主题词汇和少量较不常见的表达，但重复仍然存在。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "The speaker attempts complex structures about electronic textbooks with partial success and a few recurring errors.",
        "commentZh": "说话者尝试使用关于电子教材的复杂结构，部分成功，但有些错误反复出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: the message about electronic textbooks is easy to follow, but rhythm and emphasis are somewhat even.",
        "commentZh": "据文本估计：关于电子教材的信息容易跟上，但节奏和强调略显平均。"
      }
    ],
    "strengths": [
      "Sustains the answer on electronic textbooks with a clear overall structure",
      "Supports the view on electronic textbooks with relevant detail",
      "Uses connecting words to guide the listener through electronic textbooks"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于电子教材的回答",
      "用相关细节支撑关于电子教材的观点",
      "使用连接词引导听者理解电子教材"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining electronic textbooks",
      "Use more precise vocabulary about electronic textbooks instead of general words",
      "Work on complex clauses so ideas about electronic textbooks stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释电子教材时减少重复的句子开头",
      "多用与电子教材相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达电子教材的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about electronic textbooks and count the fillers.",
      "Prepare three specific details about electronic textbooks before the next practice.",
      "Learn five collocations on electronic textbooks and use them once."
    ],
    "tipsZh": [
      "录一段关于电子教材的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于电子教材的具体细节。",
      "学习五个与电子教材相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "electronic textbooks",
    "topicZh": "电子教材"
  },
  {
    "id": "mss3-096",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they challenge the reading's claim that children should not start learning a foreign language until secondary school.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“儿童不应在中学前开始学习外语”的观点。",
    "transcript": "The reading argues that children should not start learning a foreign language until secondary school because early lessons take time away from other subjects and may confuse young learners. The lecturer finds this argument unconvincing. First, she points out that young children do not study grammar rules in a formal way; they learn through songs, games and simple stories, so the lessons do not overload them. On the contrary, she says that learning another language early helps children understand their own language better, because they notice how words and sentences are built. Second, the professor questions the idea that early learners fall behind in other subjects. In the programme she describes, primary school pupils had the same number of maths and reading hours as pupils in a comparison school, and their scores were almost identical. The real difference appeared later: students who started early were much more willing to speak in secondary school and reached a higher level by the end of school. So the lecture claims the long-term benefits clearly outweigh the reading's worries.",
    "wordCount": 175,
    "durationSeconds": 79,
    "overallBand": 7.5,
    "bandLabel": "TOEFL 28/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8,
        "comment": "Coherence on early language learning is strong, although a few unnecessary repetitions slightly slow the delivery.",
        "commentZh": "早期语言学习的连贯性很强，但少量不必要的重复略微拖慢了表达。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "The answer on early language learning shows good control of less common vocabulary and paraphrases ideas effectively.",
        "commentZh": "关于早期语言学习的回答显示对较不常见词汇的良好掌握，并能有效转述观点。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7.5,
        "comment": "Complex sentences about early language learning are generally well formed, with occasional small errors under longer turns.",
        "commentZh": "关于早期语言学习的复杂句通常结构完整，长段表达中偶有小错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 7.5,
        "comment": "Estimated from the transcript: sounds and word stress on early language learning are mostly precise, with only minor L1 traces.",
        "commentZh": "据文本估计：早期语言学习相关的音素和词重音大多精准，仅带轻微母语痕迹。"
      }
    ],
    "strengths": [
      "Develops ideas about early language learning fluently and at length",
      "Uses topic-specific vocabulary about early language learning with good control",
      "Links ideas on early language learning with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于早期语言学习的观点",
      "对早期语言学习相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于早期语言学习的观点"
    ],
    "improvements": [
      "Develop the counter-argument around early language learning more fully",
      "Avoid overusing one discourse marker when discussing early language learning",
      "Fine-tune word stress and intonation on key terms about early language learning"
    ],
    "improvementsZh": [
      "更充分地展开关于早期语言学习的反方观点",
      "讨论早期语言学习时避免过度使用同一个话语标记",
      "微调早期语言学习关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about early language learning and mark every repeated word.",
      "Practise linking two contrasting ideas about early language learning with a concession phrase.",
      "Learn five collocations on early language learning and use them once."
    ],
    "tipsZh": [
      "录一段关于早期语言学习的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于早期语言学习的两个对立观点。",
      "学习五个与早期语言学习相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "early language learning",
    "topicZh": "早期语言学习"
  },
  {
    "id": "mss3-097",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they cast doubt on the reading's claim that vertical farming uses too much energy and can grow too few crops.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“垂直农业耗能过多且作物种类太少”的观点。",
    "transcript": "The reading says vertical farming is not a real solution because it uses too much electricity and can only grow a few kinds of food. The lecture challenges both points. First, about energy, the professor says that vertical farms use special LED lights that are much more efficient than normal lights, and because the farms are built inside cities, food travels only a short distance to shops. That reduces fuel for transport, so the total energy use is lower than many people think. Second, the reading says only lettuce and herbs can be grown, but the lecture explains that newer farms also produce tomatoes and strawberries, and researchers are testing wheat. The professor does not claim vertical farming will feed the whole world; she says it can supply fresh vegetables in cities with little land and water. So the lecture suggests the reading ignores recent improvements and looks only at the problems of early versions.",
    "wordCount": 155,
    "durationSeconds": 73,
    "overallBand": 6,
    "bandLabel": "TOEFL 20/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 6.5,
        "comment": "The response on vertical farming is generally coherent, with some fillers and restarts but a clear overall direction.",
        "commentZh": "关于垂直农业的回答总体连贯，虽有填充词和重起句，但整体方向清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 6,
        "comment": "Vocabulary on vertical farming is adequate, with some good collocations alongside a few imprecise or repeated choices.",
        "commentZh": "关于垂直农业的词汇够用，有一些不错的搭配，但也有少量不准确或重复的选词。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "A mix of simple and complex sentences about vertical farming is used with reasonable accuracy, though errors appear under pressure.",
        "commentZh": "关于垂直农业的简单句和复杂句混用，准确性尚可，但紧张时会出现错误。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5.5,
        "comment": "Estimated from the transcript: pronunciation of vertical farming vocabulary is generally intelligible, with occasional stress or sound errors.",
        "commentZh": "据文本估计：垂直农业相关词汇的发音总体可懂，偶尔有重音或音素错误。"
      }
    ],
    "strengths": [
      "Sustains the answer on vertical farming with a clear overall structure",
      "Supports the view on vertical farming with relevant detail",
      "Uses connecting words to guide the listener through vertical farming"
    ],
    "strengthsZh": [
      "能以清晰的整体结构展开关于垂直农业的回答",
      "用相关细节支撑关于垂直农业的观点",
      "使用连接词引导听者理解垂直农业"
    ],
    "improvements": [
      "Reduce repeated sentence openers when explaining vertical farming",
      "Use more precise vocabulary about vertical farming instead of general words",
      "Work on complex clauses so ideas about vertical farming stay accurate under pressure"
    ],
    "improvementsZh": [
      "解释垂直农业时减少重复的句子开头",
      "多用与垂直农业相关的精准词汇而非泛词",
      "完善复杂从句，让紧张时表达垂直农业的观点仍然准确"
    ],
    "tips": [
      "Record a one-minute answer about vertical farming and count the fillers.",
      "Prepare three specific details about vertical farming before the next practice.",
      "Learn five collocations on vertical farming and use them once."
    ],
    "tipsZh": [
      "录一段关于垂直农业的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于垂直农业的具体细节。",
      "学习五个与垂直农业相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "vertical farming",
    "topicZh": "垂直农业"
  },
  {
    "id": "mss3-098",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they challenge the reading's claim that requiring students to volunteer makes them less caring.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“要求学生参加志愿服务会让他们变得缺乏爱心”的观点。",
    "transcript": "The reading says that if schools require students to volunteer, they will not learn to care about others, because they will only do it because they must. The lecture thinks this is too simple. First, the professor says that a requirement can help students try something they would never choose on their own. In his study, many students who had to complete twenty hours of community service continued to volunteer a year later, even though it was no longer required. Second, he says the programme was successful because students could choose among several kinds of work, such as helping at a food bank or teaching younger children, so they did not feel forced into one task. The reading also says required volunteering takes time from homework, but the lecture says most students used free periods and their grades did not change. He accepts that a badly organised programme can feel like punishment, but he believes a flexible one can build lasting habits.",
    "wordCount": 162,
    "durationSeconds": 78,
    "overallBand": 5.5,
    "bandLabel": "TOEFL 18/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 5.5,
        "comment": "Ideas about required volunteering come through, though the speaker often restarts sentences and links points mainly with basic connectors.",
        "commentZh": "必修志愿服务的观点能够表达出来，但说话者常重起句子，主要靠基础连接词衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 5.5,
        "comment": "The speaker has enough everyday words to discuss required volunteering, but limited range leads to repetition and imprecise choices.",
        "commentZh": "说话者有足够的日常词汇谈论必修志愿服务，但范围有限，导致重复和用词不准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 6,
        "comment": "Basic grammar for discussing required volunteering is understandable, yet verb endings and article errors appear frequently.",
        "commentZh": "讨论必修志愿服务的基础语法可以理解，但动词词尾和冠词错误频繁出现。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 5,
        "comment": "Estimated from the transcript: flat delivery and unclear pauses around required volunteering would make parts of the answer difficult to catch.",
        "commentZh": "据文本估计：语调平淡且围绕必修志愿服务的停顿不清，回答的部分内容可能难以听清。"
      }
    ],
    "strengths": [
      "Willingness to keep speaking about required volunteering despite hesitation",
      "A relevant personal example connected to required volunteering",
      "The main idea about required volunteering is understandable"
    ],
    "strengthsZh": [
      "尽管犹豫，仍愿意持续谈论必修志愿服务",
      "包含与必修志愿服务相关的个人例子",
      "关于必修志愿服务的主要观点可以理解"
    ],
    "improvements": [
      "Replace fillers with a short pause when talking about required volunteering",
      "Learn five topic collocations about required volunteering and use them once each",
      "Check verb tenses and articles in longer sentences about required volunteering"
    ],
    "improvementsZh": [
      "谈论必修志愿服务时用短暂停顿代替填充词",
      "学习五个与必修志愿服务相关的搭配并各用一次",
      "检查谈论必修志愿服务的较长句子中的时态和冠词"
    ],
    "tips": [
      "Record a one-minute answer about required volunteering and count the fillers.",
      "Prepare three specific details about required volunteering before the next practice.",
      "Learn five collocations on required volunteering and use them once."
    ],
    "tipsZh": [
      "录一段关于必修志愿服务的一分钟回答，并数一数填充词。",
      "下次练习前准备三个关于必修志愿服务的具体细节。",
      "学习五个与必修志愿服务相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "required volunteering",
    "topicZh": "必修志愿服务"
  },
  {
    "id": "mss3-099",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they challenge the reading's claim that remote work weakens collaboration and isolates employees.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“远程工作会削弱协作并让员工孤立”的观点。",
    "transcript": "The reading argues that remote work weakens collaboration because employees miss informal conversations and feel isolated from their colleagues. The lecturer acknowledges that isolation can be a problem, but she argues that the reading's conclusion is based on a very traditional idea of how teams work. In the company she studied, managers had worried that junior staff would stop learning by observing senior colleagues. Instead, the company introduced short weekly mentoring calls and a shared document for questions, and new employees actually asked for help sooner than they had in the office, because they were not afraid of interrupting someone at their desk. The professor also notes that although casual chats declined, the quality of meetings improved, since people arrived prepared and kept to the agenda. She concedes that some departments struggled, particularly those whose work depended on quick creative exchanges, and those teams now meet in person twice a month. Her point is not that remote work suits everyone, but that the reading exaggerates its disadvantages and ignores how thoughtful structures can preserve collaboration.",
    "wordCount": 175,
    "durationSeconds": 77,
    "overallBand": 8,
    "bandLabel": "TOEFL 29/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 8.5,
        "comment": "The speaker sustains a polished, coherent discussion of remote collaboration from start to finish.",
        "commentZh": "说话者从头到尾对远程协作进行了流畅而有条理的论述。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 8,
        "comment": "Lexical resource on remote collaboration is sophisticated yet natural, and any paraphrase sounds effortless.",
        "commentZh": "关于远程协作的词汇既高级又自然，任何转述都显得毫不费力。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 8.5,
        "comment": "Complex forms on remote collaboration, including concession and inversion, are handled with precision and flexibility.",
        "commentZh": "关于远程协作的复杂形式，包括让步和倒装，处理得精准而灵活。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 8,
        "comment": "Estimated from the transcript: pronunciation of remote collaboration vocabulary is precise and the delivery would be easy to follow throughout.",
        "commentZh": "据文本估计：远程协作相关词汇发音精准，整段表达应始终容易跟上。"
      }
    ],
    "strengths": [
      "Discusses remote collaboration with confidence and a natural speaking style",
      "Uses precise, varied vocabulary about remote collaboration without sounding rehearsed",
      "Organises complex ideas about remote collaboration effortlessly for the listener"
    ],
    "strengthsZh": [
      "以自信自然的表达风格讨论远程协作",
      "关于远程协作的词汇精准多样，且不显背诵",
      "能毫不费力地为听者组织关于远程协作的复杂观点"
    ],
    "improvements": [
      "Add one more concrete example about remote collaboration to balance the abstract points",
      "Keep the closing point on remote collaboration as tight as the opening",
      "Vary register slightly to make the discussion of remote collaboration even more engaging"
    ],
    "improvementsZh": [
      "为远程协作再补一个具体例子，以平衡抽象论述",
      "让关于远程协作的结尾与开头一样紧凑",
      "略微调整语体，让关于远程协作的讨论更有吸引力"
    ],
    "tips": [
      "Record a two-minute answer about remote collaboration and mark every repeated word.",
      "Practise linking two contrasting ideas about remote collaboration with a concession phrase.",
      "Learn five collocations on remote collaboration and use them once."
    ],
    "tipsZh": [
      "录一段关于远程协作的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于远程协作的两个对立观点。",
      "学习五个与远程协作相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "remote collaboration",
    "topicZh": "远程协作"
  },
  {
    "id": "mss3-100",
    "test": "TOEFL",
    "part": "TOEFL Integrated",
    "prompt": "Integrated speaking: Summarise the points made in the lecture and explain how they cast doubt on the reading's claim that bike-sharing programmes fail because of theft, vandalism and expensive stations.",
    "promptZh": "综合口语：总结讲座中的要点，并说明它们如何质疑阅读材料中“共享单车项目因盗窃、破坏和昂贵的站点而失败”的观点。",
    "transcript": "The reading says bike-sharing programmes struggle because bicycles are stolen or damaged and because stations are expensive to build and maintain. The lecture does not deny these problems, but it argues that newer systems have solved most of them. First, about theft, the professor explains that modern bikes use built-in locks and GPS trackers, so companies can find them quickly, and some cities have cut vandalism by requiring users to scan an identity card before unlocking a bike. Second, the reading mentions the cost of fixed stations, but the lecture says many programmes now use flexible zones instead of docking stations, which means bicycles can be left in marked areas on the street and no expensive machine is needed at each corner. The professor also gives an example from a city where bike-sharing reduced short car trips and improved air quality. She concludes that the reading describes the first generation of bike-sharing, while the technology and business model have changed a lot since then.",
    "wordCount": 164,
    "durationSeconds": 75,
    "overallBand": 7,
    "bandLabel": "TOEFL 26/30",
    "criteria": [
      {
        "criterion": "Fluency and Coherence",
        "criterionZh": "流利度与连贯性",
        "band": 7,
        "comment": "Coherence on bike-sharing schemes is strong, although a few unnecessary repetitions slightly slow the delivery.",
        "commentZh": "共享单车的连贯性很强，但少量不必要的重复略微拖慢了表达。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "band": 7.5,
        "comment": "The answer on bike-sharing schemes shows good control of less common vocabulary and paraphrases ideas effectively.",
        "commentZh": "关于共享单车的回答显示对较不常见词汇的良好掌握，并能有效转述观点。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "band": 7,
        "comment": "Complex sentences about bike-sharing schemes are generally well formed, with occasional small errors under longer turns.",
        "commentZh": "关于共享单车的复杂句通常结构完整，长段表达中偶有小错。"
      },
      {
        "criterion": "Pronunciation",
        "criterionZh": "发音",
        "band": 6.5,
        "comment": "Estimated from the transcript: sounds and word stress on bike-sharing schemes are mostly precise, with only minor L1 traces.",
        "commentZh": "据文本估计：共享单车相关的音素和词重音大多精准，仅带轻微母语痕迹。"
      }
    ],
    "strengths": [
      "Develops ideas about bike-sharing schemes fluently and at length",
      "Uses topic-specific vocabulary about bike-sharing schemes with good control",
      "Links ideas on bike-sharing schemes with natural discourse markers"
    ],
    "strengthsZh": [
      "能流利而充分地展开关于共享单车的观点",
      "对共享单车相关主题词汇的掌握较好",
      "用自然的话语标记衔接关于共享单车的观点"
    ],
    "improvements": [
      "Develop the counter-argument around bike-sharing schemes more fully",
      "Avoid overusing one discourse marker when discussing bike-sharing schemes",
      "Fine-tune word stress and intonation on key terms about bike-sharing schemes"
    ],
    "improvementsZh": [
      "更充分地展开关于共享单车的反方观点",
      "讨论共享单车时避免过度使用同一个话语标记",
      "微调共享单车关键术语的词重音和语调"
    ],
    "tips": [
      "Record a two-minute answer about bike-sharing schemes and mark every repeated word.",
      "Practise linking two contrasting ideas about bike-sharing schemes with a concession phrase.",
      "Learn five collocations on bike-sharing schemes and use them once."
    ],
    "tipsZh": [
      "录一段关于共享单车的两分钟回答，标出所有重复的词。",
      "练习用让步短语衔接关于共享单车的两个对立观点。",
      "学习五个与共享单车相关的搭配并各用一次。"
    ],
    "pronunciationEstimated": true,
    "topic": "bike-sharing schemes",
    "topicZh": "共享单车"
  }
];

export const getSpeakingScore3ById = (id: string) => megaSpeakingScores3.find((s) => s.id === id);
export const MEGA_SPEAKING_SCORES3_VERSION = '3.0.0';
export const MEGA_SPEAKING_SCORES3_STATS = {
  samples: megaSpeakingScores3.length,
  ielts: megaSpeakingScores3.filter((s) => s.test === 'IELTS').length,
  toefl: megaSpeakingScores3.filter((s) => s.test === 'TOEFL').length,
  averageBand: Math.round((megaSpeakingScores3.reduce((n, s) => n + s.overallBand, 0) / megaSpeakingScores3.length) * 10) / 10,
};
