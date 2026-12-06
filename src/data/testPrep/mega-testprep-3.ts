// 600 additional test-prep questions for TOEIC, Duolingo and Cambridge.
// Generated from the curated vocabulary corpus; every question carries a
// bilingual explanation and an explicit question type.
export interface MegaTestQuestion3 {
  id: string;
  exam: 'TOEIC' | 'Duolingo' | 'Cambridge';
  section: string;
  type: string;
  question: string;
  questionZh: string;
  options: string[];
  optionsZh: string[];
  correctAnswer: number;
  explanation: string;
  explanationZh: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number;
}

export interface MegaTestSection3 {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  questions: MegaTestQuestion3[];
  timeLimit: number;
  passingScore: number;
}

export interface MegaTestPrep3 {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  icon: string;
  color: string;
  sections: MegaTestSection3[];
  totalQuestions: number;
  estimatedHours: number;
}

export const megaTestPreps3: MegaTestPrep3[] = [
  {
    "id": "mega3-toeic",
    "name": "TOEIC Mega Practice",
    "nameZh": "托业强化练习",
    "icon": "💼",
    "color": "from-blue-500 to-cyan-600",
    "description": "Business and workplace English questions with bilingual explanations",
    "descriptionZh": "商务与职场英语题目，附双语解析",
    "sections": [
      {
        "id": "mega3-toeic-section",
        "name": "TOEIC Mega Section",
        "nameZh": "托业强化练习专项",
        "description": "Mixed TOEIC practice",
        "descriptionZh": "TOEIC 综合练习",
        "timeLimit": 60,
        "passingScore": 176,
        "questions": [
          {
            "id": "mtp3-q001",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"student\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"student\" 最接近的意思是：",
            "options": [
              "A small bird with a red or orange breast",
              "The quality of being ridiculous or unreasonable",
              "A person who is learning.” shows how it is used in a complete sentence.",
              "A form of logical argument"
            ],
            "optionsZh": [
              "知更鸟",
              "荒谬",
              "学生",
              "三段论"
            ],
            "correctAnswer": 2,
            "explanation": "\"student\" means A person who is learning.” shows how it is used in a complete sentence.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"student\" 的意思是学生。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q004",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"I am a _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"I am a _____.\"",
            "options": [
              "robin",
              "absurdity",
              "student",
              "syllogism"
            ],
            "optionsZh": [
              "知更鸟",
              "荒谬",
              "学生",
              "三段论"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"student\", which means A person who is learning.” shows how it is used in a complete sentence.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"student\"，意思是学生。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q005",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"convenient\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"convenient\" 最接近的意思是：",
            "options": [
              "Shrewd describes someone or something that is clever and practical, and it is used when a quality needs to be ",
              "Mature describes someone or something that is fully developed, and it is used when a quality needs to be expla",
              "Convenient describes someone or something that is easy and suitable, and it is used when a quality needs to be",
              "Lasting forever.”."
            ],
            "optionsZh": [
              "精明的",
              "成熟的",
              "方便的",
              "永恒的"
            ],
            "correctAnswer": 2,
            "explanation": "\"convenient\" means Convenient describes someone or something that is easy and suitable, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"convenient\" 的意思是方便的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q008",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Her colleagues described the plan as _____: convenient describes someone or something that is easy and suitable, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"Her colleagues described the plan as _____: convenient describes someone or something that is easy and suitable, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "shrewd",
              "mature",
              "convenient",
              "eternal"
            ],
            "optionsZh": [
              "精明的",
              "成熟的",
              "方便的",
              "永恒的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"convenient\", which means Convenient describes someone or something that is easy and suitable, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"convenient\"，意思是方便的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q009",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"fair\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"fair\" 最接近的意思是：",
            "options": [
              "Self-governing.” is worth reading twice for the context.",
              "Fair describes someone or something that is treating people equally, and it is used when a quality needs to be",
              "Not cooked or processed.”.",
              "Relating to government revenue and spending"
            ],
            "optionsZh": [
              "自治的",
              "公平的",
              "生的",
              "财政的"
            ],
            "correctAnswer": 1,
            "explanation": "\"fair\" means Fair describes someone or something that is treating people equally, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"fair\" 的意思是公平的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q012",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Critics found the performance _____, since fair describes someone or something that is treating people equally, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"Critics found the performance _____, since fair describes someone or something that is treating people equally, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "autonomous",
              "fair",
              "raw",
              "fiscal"
            ],
            "optionsZh": [
              "自治的",
              "公平的",
              "生的",
              "财政的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"fair\", which means Fair describes someone or something that is treating people equally, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"fair\"，意思是公平的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q013",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"east\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"east\" 最接近的意思是：",
            "options": [
              "Energy, vitality, and the ability to adapt and grow It refers to a familiar object, idea, or experience in dai",
              "Therapy using essential oils",
              "The direction where the sun rises",
              "A particular branch of economic or commercial activity"
            ],
            "optionsZh": [
              "活力",
              "使用精油的治疗",
              "东方",
              "经济或商业活动的特定分支"
            ],
            "correctAnswer": 2,
            "explanation": "\"east\" means The direction where the sun rises. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"east\" 的意思是东方。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q016",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A useful note about _____: the term east refers to the direction of the sunrise, a concept that people commonly meet in many different contexts.\"",
            "questionZh": "选择最合适的单词补全句子：\"A useful note about _____: the term east refers to the direction of the sunrise, a concept that people commonly meet in many different contexts.\"",
            "options": [
              "dynamism",
              "aromatherapy",
              "east",
              "industry"
            ],
            "optionsZh": [
              "活力",
              "使用精油的治疗",
              "东方",
              "经济或商业活动的特定分支"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"east\", which means The direction where the sun rises. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"east\"，意思是东方。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q017",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"challenge\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"challenge\" 最接近的意思是：",
            "options": [
              "A task or situation that tests ability",
              "A container used for making and serving tea",
              "A building where plays are performed",
              "Unexpected events that cause damage or injury"
            ],
            "optionsZh": [
              "挑战",
              "茶壶",
              "剧院",
              "事故"
            ],
            "correctAnswer": 0,
            "explanation": "\"challenge\" means A task or situation that tests ability. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"challenge\" 的意思是挑战。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q020",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Every _____ is an opportunity.\"",
            "questionZh": "选择最合适的单词补全句子：\"Every _____ is an opportunity.\"",
            "options": [
              "challenge",
              "teapot",
              "theatre",
              "accidents"
            ],
            "optionsZh": [
              "挑战",
              "茶壶",
              "剧院",
              "事故"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"challenge\", which means A task or situation that tests ability. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"challenge\"，意思是挑战。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q021",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"green\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"green\" 最接近的意思是：",
            "options": [
              "Without moral quality.” narrows the meaning.",
              "Feeling upset due to inability to change things",
              "The color of grass.",
              "Thirsty describes someone or something that is wanting a drink, and it is used when a quality needs to be expl"
            ],
            "optionsZh": [
              "非道德的",
              "沮丧的",
              "绿色",
              "口渴的"
            ],
            "correctAnswer": 2,
            "explanation": "\"green\" means The color of grass.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"green\" 的意思是绿色。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q024",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The grass is _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"The grass is _____.\"",
            "options": [
              "amoral",
              "frustrated",
              "green",
              "thirsty"
            ],
            "optionsZh": [
              "非道德的",
              "沮丧的",
              "绿色",
              "口渴的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"green\", which means The color of grass.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"green\"，意思是绿色。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q025",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"boast\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"boast\" 最接近的意思是：",
            "options": [
              "To boast means to talk proudly about oneself, especially when someone makes a deliberate choice in a particula",
              "To receive from predecessor",
              "To dispute the truth or honesty of",
              "Continue to live despite danger"
            ],
            "optionsZh": [
              "吹嘘",
              "继承",
              "质疑真实性或诚实性",
              "生存"
            ],
            "correctAnswer": 0,
            "explanation": "\"boast\" means To boast means to talk proudly about oneself, especially when someone makes a deliberate choice in a particular situation.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"boast\" 的意思是吹嘘。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q028",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "options": [
              "boast",
              "inherit",
              "impugn",
              "survive"
            ],
            "optionsZh": [
              "吹嘘",
              "继承",
              "质疑真实性或诚实性",
              "生存"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"boast\", which means To boast means to talk proudly about oneself, especially when someone makes a deliberate choice in a particular situation.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"boast\"，意思是吹嘘。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q029",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"feeling\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"feeling\" 最接近的意思是：",
            "options": [
              "A mother or father.” is worth reading twice for the context.",
              "An emotional state.” narrows the meaning.",
              "A physical or virtual space where buyers and sellers meet",
              "The quality of being prudent"
            ],
            "optionsZh": [
              "父母",
              "感觉",
              "买卖双方见面的物理或虚拟空间",
              "谨慎"
            ],
            "correctAnswer": 1,
            "explanation": "\"feeling\" means An emotional state.” narrows the meaning.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"feeling\" 的意思是感觉。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q032",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"I have a good _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"I have a good _____.\"",
            "options": [
              "parent",
              "feeling",
              "marketplace",
              "prudence"
            ],
            "optionsZh": [
              "父母",
              "感觉",
              "买卖双方见面的物理或虚拟空间",
              "谨慎"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"feeling\", which means An emotional state.” narrows the meaning.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"feeling\"，意思是感觉。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q033",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"how\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"how\" 最接近的意思是：",
            "options": [
              "At a later time, after something else has already happened",
              "Not often.”.",
              "In a precise way, with no difference",
              "In what way."
            ],
            "optionsZh": [
              "后来",
              "很少",
              "确切地",
              "怎么"
            ],
            "correctAnswer": 3,
            "explanation": "\"how\" means In what way.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"how\" 的意思是怎么。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q036",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ are you?\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ are you?\"",
            "options": [
              "afterwards",
              "rarely",
              "exactly",
              "how"
            ],
            "optionsZh": [
              "后来",
              "很少",
              "确切地",
              "怎么"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"how\", which means In what way.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"how\"，意思是怎么。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q037",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"aroma\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"aroma\" 最接近的意思是：",
            "options": [
              "A piece of cloth used for painting on",
              "A small vessel that travels on water, moved by oars or a motor",
              "A cruel ruler.”.",
              "A pleasant strong smell.”."
            ],
            "optionsZh": [
              "画布",
              "船",
              "暴君",
              "香气"
            ],
            "correctAnswer": 3,
            "explanation": "\"aroma\" means A pleasant strong smell.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"aroma\" 的意思是香气。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q040",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Her essay returns to _____ three times.\"",
            "questionZh": "选择最合适的单词补全句子：\"Her essay returns to _____ three times.\"",
            "options": [
              "canvas",
              "boat",
              "tyrant",
              "aroma"
            ],
            "optionsZh": [
              "画布",
              "船",
              "暴君",
              "香气"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"aroma\", which means A pleasant strong smell.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"aroma\"，意思是香气。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q041",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"colour\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"colour\" 最接近的意思是：",
            "options": [
              "The quality of being false",
              "A small piece of metal or cloth worn to show identity or rank",
              "A thick soft covering for a floor",
              "The quality of light that makes things look red, blue or green"
            ],
            "optionsZh": [
              "虚假",
              "徽章",
              "地毯",
              "颜色"
            ],
            "correctAnswer": 3,
            "explanation": "\"colour\" means The quality of light that makes things look red, blue or green. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"colour\" 的意思是颜色。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q044",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He asked how _____ relates to the earlier example.\"",
            "questionZh": "选择最合适的单词补全句子：\"He asked how _____ relates to the earlier example.\"",
            "options": [
              "falsity",
              "badge",
              "carpet",
              "colour"
            ],
            "optionsZh": [
              "虚假",
              "徽章",
              "地毯",
              "颜色"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"colour\", which means The quality of light that makes things look red, blue or green. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"colour\"，意思是颜色。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q045",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"patience\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"patience\" 最接近的意思是：",
            "options": [
              "The capacity to accept delay without anger",
              "Discussing terms to reach an agreement",
              "The way someone or something looks to other people It refers to a familiar object, idea, or experience in dail",
              "The distance from one side to the other"
            ],
            "optionsZh": [
              "耐心",
              "讨论条款以达成协议",
              "外貌",
              "宽度"
            ],
            "correctAnswer": 0,
            "explanation": "\"patience\" means The capacity to accept delay without anger. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"patience\" 的意思是耐心。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q048",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ is a virtue.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ is a virtue.\"",
            "options": [
              "patience",
              "negotiating",
              "appearance",
              "breadth"
            ],
            "optionsZh": [
              "耐心",
              "讨论条款以达成协议",
              "外貌",
              "宽度"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"patience\", which means The capacity to accept delay without anger. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"patience\"，意思是耐心。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q049",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"fact\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"fact\" 最接近的意思是：",
            "options": [
              "Leadership or dominance of one group over others",
              "Something that is true and can be checked",
              "A small amount of food eaten between meals",
              "The release of a patient from the hospital"
            ],
            "optionsZh": [
              "霸权",
              "事实",
              "点心，小吃",
              "出院"
            ],
            "correctAnswer": 1,
            "explanation": "\"fact\" means Something that is true and can be checked. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"fact\" 的意思是事实。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q052",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the glossary, _____ means the term fact refers to a thing known to be true, a concept that people commonly meet in many different contexts.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the glossary, _____ means the term fact refers to a thing known to be true, a concept that people commonly meet in many different contexts.\"",
            "options": [
              "hegemony",
              "fact",
              "snack",
              "discharge"
            ],
            "optionsZh": [
              "霸权",
              "事实",
              "点心，小吃",
              "出院"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"fact\", which means Something that is true and can be checked. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"fact\"，意思是事实。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q053",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"cap\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"cap\" 最接近的意思是：",
            "options": [
              "A large company recognized as a legal entity",
              "A soft covering for the head with no brim or with a short front part",
              "A number, a shape, or a person's body",
              "The passing of traits to offspring"
            ],
            "optionsZh": [
              "被视为法律实体的大公司",
              "帽子",
              "数字",
              "遗传"
            ],
            "correctAnswer": 1,
            "explanation": "\"cap\" means A soft covering for the head with no brim or with a short front part. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"cap\" 的意思是帽子。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q056",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He wore a baseball _____ to protect his head from the sun\"",
            "questionZh": "选择最合适的单词补全句子：\"He wore a baseball _____ to protect his head from the sun\"",
            "options": [
              "corporation",
              "cap",
              "figure",
              "heredity"
            ],
            "optionsZh": [
              "被视为法律实体的大公司",
              "帽子",
              "数字",
              "遗传"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"cap\", which means A soft covering for the head with no brim or with a short front part. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"cap\"，意思是帽子。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q057",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"urge\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"urge\" 最接近的意思是：",
            "options": [
              "To urge means to strongly encourage someone, especially when someone makes a deliberate choice in a particular",
              "To steal means to take something without permission, especially when someone makes a deliberate choice in a pa",
              "To make musical sounds.”.",
              "To crackle means to make a series of short sharp sounds, especially when someone makes a deliberate choice in "
            ],
            "optionsZh": [
              "敦促",
              "偷",
              "唱",
              "噼啪作响"
            ],
            "correctAnswer": 0,
            "explanation": "\"urge\" means To urge means to strongly encourage someone, especially when someone makes a deliberate choice in a particular situation.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"urge\" 的意思是敦促。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q060",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "options": [
              "urge",
              "steal",
              "sing",
              "crackle"
            ],
            "optionsZh": [
              "敦促",
              "偷",
              "唱",
              "噼啪作响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"urge\", which means To urge means to strongly encourage someone, especially when someone makes a deliberate choice in a particular situation.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"urge\"，意思是敦促。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q061",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"fast\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"fast\" 最接近的意思是：",
            "options": [
              "Using satire.” narrows the meaning.",
              "Fast describes someone or something that is moving at high speed, and it is used when a quality needs to be ex",
              "Easily damaged, needing careful handling",
              "Relating to moral principles"
            ],
            "optionsZh": [
              "讽刺的",
              "快的",
              "易碎的，精致的",
              "道德的"
            ],
            "correctAnswer": 1,
            "explanation": "\"fast\" means Fast describes someone or something that is moving at high speed, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"fast\" 的意思是快的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q064",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Critics found the performance _____, since fast describes someone or something that is moving at high speed, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"Critics found the performance _____, since fast describes someone or something that is moving at high speed, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "satirical",
              "fast",
              "delicate",
              "ethical"
            ],
            "optionsZh": [
              "讽刺的",
              "快的",
              "易碎的，精致的",
              "道德的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"fast\", which means Fast describes someone or something that is moving at high speed, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"fast\"，意思是快的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q065",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"sandwich\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"sandwich\" 最接近的意思是：",
            "options": [
              "The study of genomes.”.",
              "Converting code back to data",
              "Two pieces of bread with food between them",
              "The act of excluding.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "基因组学",
              "将代码转换回数据",
              "三明治",
              "排斥"
            ],
            "correctAnswer": 2,
            "explanation": "\"sandwich\" means Two pieces of bread with food between them. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"sandwich\" 的意思是三明治。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q068",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He made a cheese _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"He made a cheese _____.\"",
            "options": [
              "genomics",
              "decryption",
              "sandwich",
              "exclusion"
            ],
            "optionsZh": [
              "基因组学",
              "将代码转换回数据",
              "三明治",
              "排斥"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"sandwich\", which means Two pieces of bread with food between them. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"sandwich\"，意思是三明治。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q069",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"science\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"science\" 最接近的意思是：",
            "options": [
              "A person who designs or builds machines and structures",
              "Chemistry of living things",
              "A helper, especially an assistant to an official",
              "Systematic study of the physical world"
            ],
            "optionsZh": [
              "工程师",
              "生物的化学",
              "助手",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 3,
            "explanation": "\"science\" means Systematic study of the physical world. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"science\" 的意思是对物理世界的系统研究。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q072",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ advances human understanding.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ advances human understanding.\"",
            "options": [
              "engineer",
              "biochemistry",
              "aide",
              "science"
            ],
            "optionsZh": [
              "工程师",
              "生物的化学",
              "助手",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"science\", which means Systematic study of the physical world. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"science\"，意思是对物理世界的系统研究。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q073",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"blemish\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"blemish\" 最接近的意思是：",
            "options": [
              "A revival of art and learning",
              "A small mark that spoils the appearance of something",
              "Chronic obstructive pulmonary disease",
              "A diplomatic building in a foreign country"
            ],
            "optionsZh": [
              "文艺复兴",
              "瑕疵",
              "慢性阻塞性肺疾病",
              "大使馆"
            ],
            "correctAnswer": 1,
            "explanation": "\"blemish\" means A small mark that spoils the appearance of something. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"blemish\" 的意思是瑕疵。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q076",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"We wrote _____ at the top of the page and discussed it.\"",
            "questionZh": "选择最合适的单词补全句子：\"We wrote _____ at the top of the page and discussed it.\"",
            "options": [
              "renaissance",
              "blemish",
              "COPD",
              "embassy"
            ],
            "optionsZh": [
              "文艺复兴",
              "瑕疵",
              "慢性阻塞性肺疾病",
              "大使馆"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"blemish\", which means A small mark that spoils the appearance of something. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"blemish\"，意思是瑕疵。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q077",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"teacher\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"teacher\" 最接近的意思是：",
            "options": [
              "A person who conspires.” narrows the meaning.",
              "The coldest season.”.",
              "The act of taxing.” narrows the meaning.",
              "A person who teaches.” narrows the meaning."
            ],
            "optionsZh": [
              "阴谋者",
              "冬天",
              "征税",
              "老师"
            ],
            "correctAnswer": 3,
            "explanation": "\"teacher\" means A person who teaches.” narrows the meaning.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"teacher\" 的意思是老师。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q080",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"My _____ is very kind.\"",
            "questionZh": "选择最合适的单词补全句子：\"My _____ is very kind.\"",
            "options": [
              "conspirator",
              "winter",
              "taxation",
              "teacher"
            ],
            "optionsZh": [
              "阴谋者",
              "冬天",
              "征税",
              "老师"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"teacher\", which means A person who teaches.” narrows the meaning.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"teacher\"，意思是老师。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q081",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"wife\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"wife\" 最接近的意思是：",
            "options": [
              "Offense or annoyance.”.",
              "Fundamental law of a country",
              "The woman a man is married to",
              "A feeling of worry or a matter that affects someone"
            ],
            "optionsZh": [
              "不满",
              "一个国家的基本法律",
              "妻子",
              "关心"
            ],
            "correctAnswer": 2,
            "explanation": "\"wife\" means The woman a man is married to. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"wife\" 的意思是妻子。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q084",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The paragraph uses _____ to introduce the main idea.\"",
            "questionZh": "选择最合适的单词补全句子：\"The paragraph uses _____ to introduce the main idea.\"",
            "options": [
              "umbrage",
              "constitution",
              "wife",
              "concern"
            ],
            "optionsZh": [
              "不满",
              "一个国家的基本法律",
              "妻子",
              "关心"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"wife\", which means The woman a man is married to. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"wife\"，意思是妻子。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q085",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"zone\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"zone\" 最接近的意思是：",
            "options": [
              "One of the hard white objects in the mouth used for biting",
              "An area with a particular purpose or character",
              "A situation where there is too much traffic or too many people",
              "A mournful poem.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "牙齿",
              "区域",
              "拥堵",
              "挽歌"
            ],
            "correctAnswer": 1,
            "explanation": "\"zone\" means An area with a particular purpose or character. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"zone\" 的意思是区域。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q088",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the glossary, _____ means the term zone refers to an area with a particular purpose, a concept that people commonly meet in many different contexts.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the glossary, _____ means the term zone refers to an area with a particular purpose, a concept that people commonly meet in many different contexts.\"",
            "options": [
              "tooth",
              "zone",
              "congestion",
              "elegy"
            ],
            "optionsZh": [
              "牙齿",
              "区域",
              "拥堵",
              "挽歌"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"zone\", which means An area with a particular purpose or character. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"zone\"，意思是区域。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q089",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"aloof\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"aloof\" 最接近的意思是：",
            "options": [
              "Famous in legend.",
              "Sensible describes someone or something that is showing good judgement, and it is used when a quality needs to",
              "Aloof describes someone or something that is distant and unfriendly, and it is used when a quality needs to be",
              "Light and thin, not strong or well made It describes a quality that people notice in everyday situations."
            ],
            "optionsZh": [
              "传奇的",
              "明智的",
              "冷淡的",
              "脆弱的"
            ],
            "correctAnswer": 2,
            "explanation": "\"aloof\" means Aloof describes someone or something that is distant and unfriendly, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"aloof\" 的意思是冷淡的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q092",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A _____ tone works here because aloof describes someone or something that is distant and unfriendly, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"A _____ tone works here because aloof describes someone or something that is distant and unfriendly, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "legendary",
              "sensible",
              "aloof",
              "flimsy"
            ],
            "optionsZh": [
              "传奇的",
              "明智的",
              "冷淡的",
              "脆弱的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"aloof\", which means Aloof describes someone or something that is distant and unfriendly, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"aloof\"，意思是冷淡的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q093",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"standard\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"standard\" 最接近的意思是：",
            "options": [
              "Person assisting childbirth",
              "The state of being infinite",
              "A level of quality that is accepted",
              "Difficulty falling asleep"
            ],
            "optionsZh": [
              "协助分娩的人",
              "无限",
              "标准",
              "难以入睡"
            ],
            "correctAnswer": 2,
            "explanation": "\"standard\" means A level of quality that is accepted. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"standard\" 的意思是标准。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q096",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The paragraph uses _____ to introduce the main idea.\"",
            "questionZh": "选择最合适的单词补全句子：\"The paragraph uses _____ to introduce the main idea.\"",
            "options": [
              "midwife",
              "infinity",
              "standard",
              "insomnia"
            ],
            "optionsZh": [
              "协助分娩的人",
              "无限",
              "标准",
              "难以入睡"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"standard\", which means A level of quality that is accepted. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"standard\"，意思是标准。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q097",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"sheet\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"sheet\" 最接近的意思是：",
            "options": [
              "A bill listing goods or services provided and due payment",
              "Something that discourages people from acting",
              "A large thin piece of cloth, paper or metal",
              "The protection of nature.”."
            ],
            "optionsZh": [
              "列出所提供商品或服务及应付账款的账单",
              "deterrent",
              "薄片",
              "保护"
            ],
            "correctAnswer": 2,
            "explanation": "\"sheet\" means A large thin piece of cloth, paper or metal. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"sheet\" 的意思是薄片。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q100",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The quiz asked what _____ means.\"",
            "questionZh": "选择最合适的单词补全句子：\"The quiz asked what _____ means.\"",
            "options": [
              "invoice",
              "deterrent",
              "sheet",
              "conservation"
            ],
            "optionsZh": [
              "列出所提供商品或服务及应付账款的账单",
              "deterrent",
              "薄片",
              "保护"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"sheet\", which means A large thin piece of cloth, paper or metal. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"sheet\"，意思是薄片。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q101",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"freezing\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"freezing\" 最接近的意思是：",
            "options": [
              "Relating to money or the currency of a country",
              "Arranged in time order.” narrows the meaning.",
              "Able to be relied on as honest",
              "Extremely cold.” clarify which sense is meant."
            ],
            "optionsZh": [
              "货币的",
              "按时间顺序的",
              "值得信赖的",
              "极冷的"
            ],
            "correctAnswer": 3,
            "explanation": "\"freezing\" means Extremely cold.” clarify which sense is meant.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"freezing\" 的意思是极冷的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q104",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"It is _____ outside.\"",
            "questionZh": "选择最合适的单词补全句子：\"It is _____ outside.\"",
            "options": [
              "monetary",
              "chronological",
              "trustworthy",
              "freezing"
            ],
            "optionsZh": [
              "货币的",
              "按时间顺序的",
              "值得信赖的",
              "极冷的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"freezing\", which means Extremely cold.” clarify which sense is meant.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"freezing\"，意思是极冷的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q105",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"automat\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"automat\" 最接近的意思是：",
            "options": [
              "A business model offering basic service for free and premium for a fee",
              "Practices maintaining health",
              "A machine that serves food or works automatically",
              "Inflammation of the gallbladder"
            ],
            "optionsZh": [
              "免费提供基本服务并收费提供高级服务的商业模式",
              "保持健康的做法",
              "自动装置",
              "胆囊炎"
            ],
            "correctAnswer": 2,
            "explanation": "\"automat\" means A machine that serves food or works automatically. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"automat\" 的意思是自动装置。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q108",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The class spent ten minutes on _____ before moving on.\"",
            "questionZh": "选择最合适的单词补全句子：\"The class spent ten minutes on _____ before moving on.\"",
            "options": [
              "freemium",
              "hygiene",
              "automat",
              "cholecystitis"
            ],
            "optionsZh": [
              "免费提供基本服务并收费提供高级服务的商业模式",
              "保持健康的做法",
              "自动装置",
              "胆囊炎"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"automat\", which means A machine that serves food or works automatically. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"automat\"，意思是自动装置。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q109",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"sort\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"sort\" 最接近的意思是：",
            "options": [
              "Be composed or made up of",
              "To uncover or make something visible or to reveal a truth",
              "Make it difficult for something to happen",
              "To sort means to arrange things into groups, especially when someone makes a deliberate choice in a particular"
            ],
            "optionsZh": [
              "由...组成",
              "暴露",
              "阻碍",
              "分类"
            ],
            "correctAnswer": 3,
            "explanation": "\"sort\" means To sort means to arrange things into groups, especially when someone makes a deliberate choice in a particular situation.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"sort\" 的意思是分类。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q112",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "options": [
              "consist",
              "expose",
              "hinder",
              "sort"
            ],
            "optionsZh": [
              "由...组成",
              "暴露",
              "阻碍",
              "分类"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"sort\", which means To sort means to arrange things into groups, especially when someone makes a deliberate choice in a particular situation.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"sort\"，意思是分类。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q113",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"car\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"car\" 最接近的意思是：",
            "options": [
              "Inflammation of joints.” is worth reading twice for the context.",
              "A group working together toward a common goal",
              "A document that allows travel or entry",
              "A road vehicle with an engine"
            ],
            "optionsZh": [
              "关节炎",
              "为共同目标一起工作的一群人",
              "票",
              "汽车"
            ],
            "correctAnswer": 3,
            "explanation": "\"car\" means A road vehicle with an engine. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"car\" 的意思是汽车。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q116",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"I drive a _____ to work.\"",
            "questionZh": "选择最合适的单词补全句子：\"I drive a _____ to work.\"",
            "options": [
              "arthritis",
              "team",
              "ticket",
              "car"
            ],
            "optionsZh": [
              "关节炎",
              "为共同目标一起工作的一群人",
              "票",
              "汽车"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"car\", which means A road vehicle with an engine. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"car\"，意思是汽车。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q117",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"total\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"total\" 最接近的意思是：",
            "options": [
              "Being the only one of its kind",
              "Fledgling describes someone or something that is new and inexperienced, and it is used when a quality needs to",
              "Very sudden and great in effect or degree It describes a quality that people notice in everyday situations.",
              "Total describes someone or something that is including everything, and it is used when a quality needs to be e"
            ],
            "optionsZh": [
              "独特的",
              "初出茅庐的",
              "激烈的",
              "总的"
            ],
            "correctAnswer": 3,
            "explanation": "\"total\" means Total describes someone or something that is including everything, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"total\" 的意思是总的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q120",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Use _____ when you mean total describes someone or something that is including everything, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"Use _____ when you mean total describes someone or something that is including everything, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "unique",
              "fledgling",
              "drastic",
              "total"
            ],
            "optionsZh": [
              "独特的",
              "初出茅庐的",
              "激烈的",
              "总的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"total\", which means Total describes someone or something that is including everything, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"total\"，意思是总的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q121",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"struggle\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"struggle\" 最接近的意思是：",
            "options": [
              "To struggle means to try hard against difficulty, especially when someone makes a deliberate choice in a parti",
              "To drift means to move slowly without direction, especially when someone makes a deliberate choice in a partic",
              "Try to do something.",
              "Move forward on your hands and knees"
            ],
            "optionsZh": [
              "奋斗",
              "漂流",
              "尝试",
              "爬行"
            ],
            "correctAnswer": 0,
            "explanation": "\"struggle\" means To struggle means to try hard against difficulty, especially when someone makes a deliberate choice in a particular situation.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"struggle\" 的意思是奋斗。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q124",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "options": [
              "struggle",
              "drift",
              "attempt",
              "crawl"
            ],
            "optionsZh": [
              "奋斗",
              "漂流",
              "尝试",
              "爬行"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"struggle\", which means To struggle means to try hard against difficulty, especially when someone makes a deliberate choice in a particular situation.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"struggle\"，意思是奋斗。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q125",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"abundance\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"abundance\" 最接近的意思是：",
            "options": [
              "The quality of being oneself",
              "Model performing well on training data but poorly on new data",
              "A very large quantity of something",
              "A hollow in rock.”."
            ],
            "optionsZh": [
              "身份",
              "模型在训练数据上表现好但在新数据上表现差",
              "丰富",
              "洞穴"
            ],
            "correctAnswer": 2,
            "explanation": "\"abundance\" means A very large quantity of something. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"abundance\" 的意思是丰富。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q128",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The paragraph uses _____ to introduce the main idea.\"",
            "questionZh": "选择最合适的单词补全句子：\"The paragraph uses _____ to introduce the main idea.\"",
            "options": [
              "identity",
              "overfitting",
              "abundance",
              "cave"
            ],
            "optionsZh": [
              "身份",
              "模型在训练数据上表现好但在新数据上表现差",
              "丰富",
              "洞穴"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"abundance\", which means A very large quantity of something. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"abundance\"，意思是丰富。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q129",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"ride\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"ride\" 最接近的意思是：",
            "options": [
              "Move a boat using oars.” is worth reading twice for the context.",
              "To ride means to sit on and control a vehicle, especially when someone makes a deliberate choice in a particul",
              "Blow air out of your nose suddenly and noisily",
              "To drain means to remove liquid from something, especially when someone makes a deliberate choice in a particu"
            ],
            "optionsZh": [
              "划船",
              "骑",
              "打喷嚏",
              "排干"
            ],
            "correctAnswer": 1,
            "explanation": "\"ride\" means To ride means to sit on and control a vehicle, especially when someone makes a deliberate choice in a particular situation.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"ride\" 的意思是骑。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q132",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "options": [
              "row",
              "ride",
              "sneeze",
              "drain"
            ],
            "optionsZh": [
              "划船",
              "骑",
              "打喷嚏",
              "排干"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"ride\", which means To ride means to sit on and control a vehicle, especially when someone makes a deliberate choice in a particular situation.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"ride\"，意思是骑。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q133",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"rice\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"rice\" 最接近的意思是：",
            "options": [
              "A long flat piece of wood or a group of people managing a company",
              "Converting source code to executable code",
              "A grain food.”.",
              "A spoken or written account of connected events"
            ],
            "optionsZh": [
              "木板",
              "将源代码转换为可执行代码",
              "米饭",
              "叙事"
            ],
            "correctAnswer": 2,
            "explanation": "\"rice\" means A grain food.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"rice\" 的意思是米饭。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q136",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"We eat _____ for dinner.\"",
            "questionZh": "选择最合适的单词补全句子：\"We eat _____ for dinner.\"",
            "options": [
              "board",
              "compilation",
              "rice",
              "narrative"
            ],
            "optionsZh": [
              "木板",
              "将源代码转换为可执行代码",
              "米饭",
              "叙事"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"rice\", which means A grain food.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"rice\"，意思是米饭。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q137",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"easy\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"easy\" 最接近的意思是：",
            "options": [
              "Most common or most powerful",
              "Easy describes someone or something that is not hard to do, and it is used when a quality needs to be explaine",
              "Eventual describes someone or something that is happening at the end, and it is used when a quality needs to b",
              "Double describes someone or something that is twice as much, and it is used when a quality needs to be explain"
            ],
            "optionsZh": [
              "主要的",
              "容易的",
              "最终的",
              "两倍的"
            ],
            "correctAnswer": 1,
            "explanation": "\"easy\" means Easy describes someone or something that is not hard to do, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"easy\" 的意思是容易的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q140",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Critics found the performance _____, since easy describes someone or something that is not hard to do, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"Critics found the performance _____, since easy describes someone or something that is not hard to do, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "predominant",
              "easy",
              "eventual",
              "double"
            ],
            "optionsZh": [
              "主要的",
              "容易的",
              "最终的",
              "两倍的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"easy\", which means Easy describes someone or something that is not hard to do, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"easy\"，意思是容易的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q141",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"where\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"where\" 最接近的意思是：",
            "options": [
              "For what reason.",
              "Toward a lower position.” clarify which sense is meant.",
              "In what place.",
              "In a sharp, eager or intense way"
            ],
            "optionsZh": [
              "为什么",
              "向下",
              "哪里",
              "敏锐地"
            ],
            "correctAnswer": 2,
            "explanation": "\"where\" means In what place.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"where\" 的意思是哪里。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q144",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ are you?\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ are you?\"",
            "options": [
              "why",
              "down",
              "where",
              "keenly"
            ],
            "optionsZh": [
              "为什么",
              "向下",
              "哪里",
              "敏锐地"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"where\", which means In what place.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"where\"，意思是哪里。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q145",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"center\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"center\" 最接近的意思是：",
            "options": [
              "The study of how organisms decay and fossilize",
              "A person or company using professional services",
              "The middle point or part of something, or a place where activities happen",
              "A piece of glass that shows your reflection"
            ],
            "optionsZh": [
              "埋藏学",
              "使用专业服务的个人或公司",
              "中心",
              "镜子"
            ],
            "correctAnswer": 2,
            "explanation": "\"center\" means The middle point or part of something, or a place where activities happen. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"center\" 的意思是中心。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q148",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"We met in the _____ of the town near the old clock tower\"",
            "questionZh": "选择最合适的单词补全句子：\"We met in the _____ of the town near the old clock tower\"",
            "options": [
              "taphonomy",
              "client",
              "center",
              "mirror"
            ],
            "optionsZh": [
              "埋藏学",
              "使用专业服务的个人或公司",
              "中心",
              "镜子"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"center\", which means The middle point or part of something, or a place where activities happen. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"center\"，意思是中心。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q149",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"midnight\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"midnight\" 最接近的意思是：",
            "options": [
              "An agent who arranges transactions",
              "A thin fog.”.",
              "Moral corruption.”.",
              "Twelve o'clock at night.”."
            ],
            "optionsZh": [
              "经纪人",
              "薄雾",
              "堕落",
              "午夜"
            ],
            "correctAnswer": 3,
            "explanation": "\"midnight\" means Twelve o'clock at night.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"midnight\" 的意思是午夜。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q152",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He asked how _____ relates to the earlier example.\"",
            "questionZh": "选择最合适的单词补全句子：\"He asked how _____ relates to the earlier example.\"",
            "options": [
              "broker",
              "mist",
              "depravity",
              "midnight"
            ],
            "optionsZh": [
              "经纪人",
              "薄雾",
              "堕落",
              "午夜"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"midnight\", which means Twelve o'clock at night.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"midnight\"，意思是午夜。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q153",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"yellow\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"yellow\" 最接近的意思是：",
            "options": [
              "Willing describes someone or something that is ready to do something, and it is used when a quality needs to b",
              "Fluent but insincere.”.",
              "Conducive to success; favorable",
              "The color of the sun.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "愿意的",
              "流利但不真诚的",
              "吉利的",
              "黄色"
            ],
            "correctAnswer": 3,
            "explanation": "\"yellow\" means The color of the sun.” is worth reading twice for the context.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"yellow\" 的意思是黄色。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q156",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The banana is _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"The banana is _____.\"",
            "options": [
              "willing",
              "glib",
              "auspicious",
              "yellow"
            ],
            "optionsZh": [
              "愿意的",
              "流利但不真诚的",
              "吉利的",
              "黄色"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"yellow\", which means The color of the sun.” is worth reading twice for the context.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"yellow\"，意思是黄色。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q157",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"pocket\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"pocket\" 最接近的意思是：",
            "options": [
              "An animal that hunts others",
              "A small bag sewn into clothing for carrying small objects",
              "The place to which someone is going",
              "A solemn promise.”."
            ],
            "optionsZh": [
              "捕食者",
              "口袋",
              "目的地",
              "誓言"
            ],
            "correctAnswer": 1,
            "explanation": "\"pocket\" means A small bag sewn into clothing for carrying small objects. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"pocket\" 的意思是口袋。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q160",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He put his phone and keys into the _____ of his jacket\"",
            "questionZh": "选择最合适的单词补全句子：\"He put his phone and keys into the _____ of his jacket\"",
            "options": [
              "predator",
              "pocket",
              "destination",
              "oath"
            ],
            "optionsZh": [
              "捕食者",
              "口袋",
              "目的地",
              "誓言"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"pocket\", which means A small bag sewn into clothing for carrying small objects. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"pocket\"，意思是口袋。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q161",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"angina\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"angina\" 最接近的意思是：",
            "options": [
              "Single-celled microorganisms",
              "Chest pain caused by reduced blood flow to the heart",
              "A young cat.”.",
              "The replacement of one thing with another"
            ],
            "optionsZh": [
              "单细胞微生物",
              "心绞痛",
              "小猫",
              "替代"
            ],
            "correctAnswer": 1,
            "explanation": "\"angina\" means Chest pain caused by reduced blood flow to the heart. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"angina\" 的意思是心绞痛。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q164",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Her essay returns to _____ three times.\"",
            "questionZh": "选择最合适的单词补全句子：\"Her essay returns to _____ three times.\"",
            "options": [
              "bacteria",
              "angina",
              "kitten",
              "substitution"
            ],
            "optionsZh": [
              "单细胞微生物",
              "心绞痛",
              "小猫",
              "替代"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"angina\", which means Chest pain caused by reduced blood flow to the heart. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"angina\"，意思是心绞痛。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q165",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"customs\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"customs\" 最接近的意思是：",
            "options": [
              "A tube of minced meat with a skin around it",
              "The place at a border where bags are checked",
              "A dual-life vertebrate.” shows how it is used in a complete sentence.",
              "A writer of dramas.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "香肠",
              "海关",
              "两栖动物",
              "戏剧家"
            ],
            "correctAnswer": 1,
            "explanation": "\"customs\" means The place at a border where bags are checked. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"customs\" 的意思是海关。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q168",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"We have to go through _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"We have to go through _____.\"",
            "options": [
              "sausage",
              "customs",
              "amphibian",
              "dramatist"
            ],
            "optionsZh": [
              "香肠",
              "海关",
              "两栖动物",
              "戏剧家"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"customs\", which means The place at a border where bags are checked. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"customs\"，意思是海关。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q169",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"cat\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"cat\" 最接近的意思是：",
            "options": [
              "An animal hunted by others",
              "A small furry pet.”.",
              "A result of an action.” shows how it is used in a complete sentence.",
              "Anti-inflammatory hormone medication"
            ],
            "optionsZh": [
              "猎物",
              "猫",
              "后果",
              "皮质类固醇"
            ],
            "correctAnswer": 1,
            "explanation": "\"cat\" means A small furry pet.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"cat\" 的意思是猫。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q172",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ is sleeping.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ is sleeping.\"",
            "options": [
              "prey",
              "cat",
              "consequence",
              "corticosteroid"
            ],
            "optionsZh": [
              "猎物",
              "猫",
              "后果",
              "皮质类固醇"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"cat\", which means A small furry pet.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"cat\"，意思是猫。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q173",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"buckle\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"buckle\" 最接近的意思是：",
            "options": [
              "A doctor who treats teeth",
              "A political approach appealing to ordinary people",
              "The development of an individual organism",
              "A metal fastener for a belt, or to bend under pressure"
            ],
            "optionsZh": [
              "牙医",
              "民粹主义",
              "个体发育",
              "扣环"
            ],
            "correctAnswer": 3,
            "explanation": "\"buckle\" means A metal fastener for a belt, or to bend under pressure. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"buckle\" 的意思是扣环。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q176",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He asked how _____ relates to the earlier example.\"",
            "questionZh": "选择最合适的单词补全句子：\"He asked how _____ relates to the earlier example.\"",
            "options": [
              "dentist",
              "populism",
              "ontogeny",
              "buckle"
            ],
            "optionsZh": [
              "牙医",
              "民粹主义",
              "个体发育",
              "扣环"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"buckle\", which means A metal fastener for a belt, or to bend under pressure. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"buckle\"，意思是扣环。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q177",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"additive\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"additive\" 最接近的意思是：",
            "options": [
              "Enjoyment and pleasure from an activity",
              "A way of pronouncing.” clarify which sense is meant.",
              "A strong feeling that someone or something is worthless or low",
              "A substance added to food or other products"
            ],
            "optionsZh": [
              "乐趣",
              "口音",
              "轻蔑",
              "添加剂"
            ],
            "correctAnswer": 3,
            "explanation": "\"additive\" means A substance added to food or other products. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"additive\" 的意思是添加剂。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q180",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"We wrote _____ at the top of the page and discussed it.\"",
            "questionZh": "选择最合适的单词补全句子：\"We wrote _____ at the top of the page and discussed it.\"",
            "options": [
              "fun",
              "accent",
              "contempt",
              "additive"
            ],
            "optionsZh": [
              "乐趣",
              "口音",
              "轻蔑",
              "添加剂"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"additive\", which means A substance added to food or other products. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"additive\"，意思是添加剂。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q181",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"question\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"question\" 最接近的意思是：",
            "options": [
              "Care during pregnancy and childbirth",
              "The process of setting goals and outlining actions",
              "Family relationships.” narrows the meaning.",
              "A sentence or phrase asked to get information or an answer"
            ],
            "optionsZh": [
              "怀孕和分娩期间的护理",
              "设定目标和概述行动的过程",
              "亲属关系",
              "问题"
            ],
            "correctAnswer": 3,
            "explanation": "\"question\" means A sentence or phrase asked to get information or an answer. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"question\" 的意思是问题。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q184",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"May I ask a _____ about the homework before we start\"",
            "questionZh": "选择最合适的单词补全句子：\"May I ask a _____ about the homework before we start\"",
            "options": [
              "obstetrics",
              "planning",
              "kinship",
              "question"
            ],
            "optionsZh": [
              "怀孕和分娩期间的护理",
              "设定目标和概述行动的过程",
              "亲属关系",
              "问题"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"question\", which means A sentence or phrase asked to get information or an answer. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"question\"，意思是问题。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q185",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"overseas\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"overseas\" 最接近的意思是：",
            "options": [
              "Cordial describes someone or something that is warm and friendly, and it is used when a quality needs to be ex",
              "Overseas describes someone or something that is in or from another country, and it is used when a quality need",
              "Causing harm.”.",
              "Relating to feudalism.”."
            ],
            "optionsZh": [
              "热忱的",
              "海外的",
              "有害的",
              "封建的"
            ],
            "correctAnswer": 1,
            "explanation": "\"overseas\" means Overseas describes someone or something that is in or from another country, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"overseas\" 的意思是海外的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q188",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He sounded _____ when he said the result was overseas describes someone or something that is in or from another country, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"He sounded _____ when he said the result was overseas describes someone or something that is in or from another country, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "cordial",
              "overseas",
              "detrimental",
              "feudal"
            ],
            "optionsZh": [
              "热忱的",
              "海外的",
              "有害的",
              "封建的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"overseas\", which means Overseas describes someone or something that is in or from another country, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"overseas\"，意思是海外的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q189",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"instruct\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"instruct\" 最接近的意思是：",
            "options": [
              "To press something hard so that it breaks or is damaged",
              "To instruct means to teach or direct someone, especially when someone makes a deliberate choice in a particula",
              "Recognize a difference between things",
              "Feel sadness at absence.” clarify which sense is meant."
            ],
            "optionsZh": [
              "压碎",
              "指导",
              "区分",
              "想念"
            ],
            "correctAnswer": 1,
            "explanation": "\"instruct\" means To instruct means to teach or direct someone, especially when someone makes a deliberate choice in a particular situation.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"instruct\" 的意思是指导。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q192",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "options": [
              "crush",
              "instruct",
              "distinguish",
              "miss"
            ],
            "optionsZh": [
              "压碎",
              "指导",
              "区分",
              "想念"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"instruct\", which means To instruct means to teach or direct someone, especially when someone makes a deliberate choice in a particular situation.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"instruct\"，意思是指导。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q193",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"blink\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"blink\" 最接近的意思是：",
            "options": [
              "Become or make larger.”.",
              "To accrue means to accumulate over time, especially when someone makes a deliberate choice in a particular sit",
              "Begin.”.",
              "Close and open the eyes quickly"
            ],
            "optionsZh": [
              "扩大",
              "累积",
              "开始",
              "眨眼"
            ],
            "correctAnswer": 3,
            "explanation": "\"blink\" means Close and open the eyes quickly. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"blink\" 的意思是眨眼。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q196",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Do not _____ or you will miss it.\"",
            "questionZh": "选择最合适的单词补全句子：\"Do not _____ or you will miss it.\"",
            "options": [
              "expand",
              "accrue",
              "start",
              "blink"
            ],
            "optionsZh": [
              "扩大",
              "累积",
              "开始",
              "眨眼"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"blink\", which means Close and open the eyes quickly. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"blink\"，意思是眨眼。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q197",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"fifteen\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"fifteen\" 最接近的意思是：",
            "options": [
              "The word fifteen means the number 15, and speakers use it in context to express a particular idea clearly.",
              "The word second means number two in a series, and speakers use it in context to express a particular idea clea",
              "The word thousand means the number 1000, and speakers use it in context to express a particular idea clearly.",
              "The number 1.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "十五",
              "第二",
              "一千",
              "一"
            ],
            "correctAnswer": 0,
            "explanation": "\"fifteen\" means The word fifteen means the number 15, and speakers use it in context to express a particular idea clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"fifteen\" 的意思是十五。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q200",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The writer used the expression _____ to make the meaning of the whole passage easier to understand.\"",
            "questionZh": "选择最合适的单词补全句子：\"The writer used the expression _____ to make the meaning of the whole passage easier to understand.\"",
            "options": [
              "fifteen",
              "second",
              "thousand",
              "one"
            ],
            "optionsZh": [
              "十五",
              "第二",
              "一千",
              "一"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"fifteen\", which means The word fifteen means the number 15, and speakers use it in context to express a particular idea clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"fifteen\"，意思是十五。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q201",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"tension\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"tension\" 最接近的意思是：",
            "options": [
              "A presentation of an idea to persuade others",
              "A spoken or written account of connected events",
              "A very strong feeling or interest",
              "Nervous strain, or the feeling of a stretched rope"
            ],
            "optionsZh": [
              "推介",
              "叙事",
              "热情",
              "紧张"
            ],
            "correctAnswer": 3,
            "explanation": "\"tension\" means Nervous strain, or the feeling of a stretched rope. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"tension\" 的意思是紧张。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q204",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He asked how _____ relates to the earlier example.\"",
            "questionZh": "选择最合适的单词补全句子：\"He asked how _____ relates to the earlier example.\"",
            "options": [
              "pitch",
              "narrative",
              "passion",
              "tension"
            ],
            "optionsZh": [
              "推介",
              "叙事",
              "热情",
              "紧张"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"tension\", which means Nervous strain, or the feeling of a stretched rope. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"tension\"，意思是紧张。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q205",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"live\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"live\" 最接近的意思是：",
            "options": [
              "Contact by phone.”.",
              "To be alive.” narrows the meaning.",
              "To criticise means to judge the bad points of something, especially when someone makes a deliberate choice in ",
              "To alienate means to make someone feel isolated or unfriendly, especially when someone makes a deliberate choi"
            ],
            "optionsZh": [
              "打电话",
              "活着",
              "批评",
              "疏远"
            ],
            "correctAnswer": 1,
            "explanation": "\"live\" means To be alive.” narrows the meaning.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"live\" 的意思是活着。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q208",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"wild\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"wild\" 最接近的意思是：",
            "options": [
              "Idyllic describes someone or something that is peaceful and charming, and it is used when a quality needs to b",
              "Free from guilt.” is worth reading twice for the context.",
              "Tasting of salt.”.",
              "Wild describes someone or something that is living in nature, not tame, and it is used when a quality needs to"
            ],
            "optionsZh": [
              "田园诗般的",
              "无辜的",
              "咸的",
              "野生的"
            ],
            "correctAnswer": 3,
            "explanation": "\"wild\" means Wild describes someone or something that is living in nature, not tame, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"wild\" 的意思是野生的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q211",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He sounded _____ when he said the result was wild describes someone or something that is living in nature, not tame, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"He sounded _____ when he said the result was wild describes someone or something that is living in nature, not tame, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "idyllic",
              "innocent",
              "salty",
              "wild"
            ],
            "optionsZh": [
              "田园诗般的",
              "无辜的",
              "咸的",
              "野生的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"wild\", which means Wild describes someone or something that is living in nature, not tame, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"wild\"，意思是野生的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q212",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"amazed\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"amazed\" 最接近的意思是：",
            "options": [
              "Intended to teach or instruct",
              "Arranged neatly.”.",
              "Without mercy.”.",
              "Greatly surprised or impressed"
            ],
            "optionsZh": [
              "旨在教导的",
              "整洁的",
              "残忍的",
              "惊奇的"
            ],
            "correctAnswer": 3,
            "explanation": "\"amazed\" means Greatly surprised or impressed. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"amazed\" 的意思是惊奇的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q215",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"I am _____ at your progress.\"",
            "questionZh": "选择最合适的单词补全句子：\"I am _____ at your progress.\"",
            "options": [
              "didactic",
              "tidy",
              "merciless",
              "amazed"
            ],
            "optionsZh": [
              "旨在教导的",
              "整洁的",
              "残忍的",
              "惊奇的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"amazed\", which means Greatly surprised or impressed. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"amazed\"，意思是惊奇的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q216",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"advantage\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"advantage\" 最接近的意思是：",
            "options": [
              "Something that puts you in a better position",
              "The practice of training people to obey rules",
              "Discouraging attack through threat of response",
              "Artwork explaining or decorating text"
            ],
            "optionsZh": [
              "优势",
              "纪律",
              "通过回应威胁阻止攻击",
              "解释或装饰文本的艺术作品"
            ],
            "correctAnswer": 0,
            "explanation": "\"advantage\" means Something that puts you in a better position. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"advantage\" 的意思是优势。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q219",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Notes on _____: the term advantage refers to a benefit or favourable factor, a concept that people commonly meet in many different contexts.\"",
            "questionZh": "选择最合适的单词补全句子：\"Notes on _____: the term advantage refers to a benefit or favourable factor, a concept that people commonly meet in many different contexts.\"",
            "options": [
              "advantage",
              "discipline",
              "deterrence",
              "illustration"
            ],
            "optionsZh": [
              "优势",
              "纪律",
              "通过回应威胁阻止攻击",
              "解释或装饰文本的艺术作品"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"advantage\", which means Something that puts you in a better position. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"advantage\"，意思是优势。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q220",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"abandonment\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"abandonment\" 最接近的意思是：",
            "options": [
              "The act of leaving someone or something permanently",
              "The act of hiding.” shows how it is used in a complete sentence.",
              "The joint in the middle of the arm",
              "The ability to face danger fearlessly"
            ],
            "optionsZh": [
              "放弃",
              "隐藏",
              "肘",
              "勇气"
            ],
            "correctAnswer": 0,
            "explanation": "\"abandonment\" means The act of leaving someone or something permanently. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"abandonment\" 的意思是放弃。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q223",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The paragraph uses _____ to introduce the main idea.\"",
            "questionZh": "选择最合适的单词补全句子：\"The paragraph uses _____ to introduce the main idea.\"",
            "options": [
              "abandonment",
              "concealment",
              "elbow",
              "courage"
            ],
            "optionsZh": [
              "放弃",
              "隐藏",
              "肘",
              "勇气"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"abandonment\", which means The act of leaving someone or something permanently. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"abandonment\"，意思是放弃。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q224",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"hen\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"hen\" 最接近的意思是：",
            "options": [
              "A period of rest from work",
              "A person or school that prepares students rapidly for exams",
              "An adult female chicken.”.",
              "A large, unexpected financial gain"
            ],
            "optionsZh": [
              "假期",
              "突击备考者",
              "母鸡",
              "一笔巨额意外收入"
            ],
            "correctAnswer": 2,
            "explanation": "\"hen\" means An adult female chicken.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"hen\" 的意思是母鸡。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q227",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The class spent ten minutes on _____ before moving on.\"",
            "questionZh": "选择最合适的单词补全句子：\"The class spent ten minutes on _____ before moving on.\"",
            "options": [
              "vacation",
              "crammer",
              "hen",
              "windfall"
            ],
            "optionsZh": [
              "假期",
              "突击备考者",
              "母鸡",
              "一笔巨额意外收入"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"hen\", which means An adult female chicken.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"hen\"，意思是母鸡。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q228",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"embarrassed\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"embarrassed\" 最接近的意思是：",
            "options": [
              "Feeling awkward or ashamed",
              "Straight describes someone or something that is not curved or bent, and it is used when a quality needs to be ",
              "Worse describes someone or something that is less good than before, and it is used when a quality needs to be ",
              "Truly what something is said to be; authentic"
            ],
            "optionsZh": [
              "尴尬的",
              "直的",
              "更差的",
              "真诚的"
            ],
            "correctAnswer": 0,
            "explanation": "\"embarrassed\" means Feeling awkward or ashamed. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"embarrassed\" 的意思是尴尬的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q231",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"I was so _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"I was so _____.\"",
            "options": [
              "embarrassed",
              "straight",
              "worse",
              "genuine"
            ],
            "optionsZh": [
              "尴尬的",
              "直的",
              "更差的",
              "真诚的"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"embarrassed\", which means Feeling awkward or ashamed. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"embarrassed\"，意思是尴尬的。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q232",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"every\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"every\" 最接近的意思是：",
            "options": [
              "A small number of people or things, not many It is a common and useful word in natural English sentences.",
              "The word some means an unspecified amount of, and speakers use it in context to express a particular idea clea",
              "The word every means each one of a group, and speakers use it in context to express a particular idea clearly.",
              "A smaller amount or degree than something else It is a common and useful word in natural English sentences."
            ],
            "optionsZh": [
              "很少的",
              "一些",
              "每个",
              "更少"
            ],
            "correctAnswer": 2,
            "explanation": "\"every\" means The word every means each one of a group, and speakers use it in context to express a particular idea clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"every\" 的意思是每个。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q235",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The writer used the expression _____ to make the meaning of the whole passage easier to understand.\"",
            "questionZh": "选择最合适的单词补全句子：\"The writer used the expression _____ to make the meaning of the whole passage easier to understand.\"",
            "options": [
              "few",
              "some",
              "every",
              "less"
            ],
            "optionsZh": [
              "很少的",
              "一些",
              "每个",
              "更少"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"every\", which means The word every means each one of a group, and speakers use it in context to express a particular idea clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"every\"，意思是每个。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q236",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"letter\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"letter\" 最接近的意思是：",
            "options": [
              "A device held over the head to keep off rain",
              "The total amount of a product available for sale",
              "Ancient times.”.",
              "A written message sent to someone, usually in an envelope"
            ],
            "optionsZh": [
              "雨伞",
              "可供销售的产品总量",
              "古代",
              "信"
            ],
            "correctAnswer": 3,
            "explanation": "\"letter\" means A written message sent to someone, usually in an envelope. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"letter\" 的意思是信。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q239",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"She wrote a long _____ to her grandmother about her new school\"",
            "questionZh": "选择最合适的单词补全句子：\"She wrote a long _____ to her grandmother about her new school\"",
            "options": [
              "umbrella",
              "supply",
              "antiquity",
              "letter"
            ],
            "optionsZh": [
              "雨伞",
              "可供销售的产品总量",
              "古代",
              "信"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"letter\", which means A written message sent to someone, usually in an envelope. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"letter\"，意思是信。其他选项不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q240",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"vein\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"vein\" 最接近的意思是：",
            "options": [
              "Human beings in general or a group of persons It refers to a familiar object, idea, or experience in daily lif",
              "A blood vessel carrying blood to the heart",
              "A state of being sick.” is worth reading twice for the context.",
              "A person involved in a lawsuit"
            ],
            "optionsZh": [
              "人们",
              "静脉",
              "生病",
              "参与诉讼的人"
            ],
            "correctAnswer": 1,
            "explanation": "\"vein\" means A blood vessel carrying blood to the heart. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"vein\" 的意思是静脉。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q243",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The nurse found a _____ for the injection.\"",
            "questionZh": "选择最合适的单词补全句子：\"The nurse found a _____ for the injection.\"",
            "options": [
              "people",
              "vein",
              "illness",
              "litigant"
            ],
            "optionsZh": [
              "人们",
              "静脉",
              "生病",
              "参与诉讼的人"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"vein\", which means A blood vessel carrying blood to the heart. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"vein\"，意思是静脉。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q244",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"magnet\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"magnet\" 最接近的意思是：",
            "options": [
              "UK's withdrawal from the EU",
              "An object that produces a magnetic field",
              "A hundredth anniversary.”.",
              "A detailed analysis of components or figures"
            ],
            "optionsZh": [
              "英国退出欧盟",
              "磁铁",
              "百年纪念",
              "对组成部分或数字的详细分析"
            ],
            "correctAnswer": 1,
            "explanation": "\"magnet\" means An object that produces a magnetic field. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"magnet\" 的意思是磁铁。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q247",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ attracted the pin.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ attracted the pin.\"",
            "options": [
              "Brexit",
              "magnet",
              "centennial",
              "breakdown"
            ],
            "optionsZh": [
              "英国退出欧盟",
              "磁铁",
              "百年纪念",
              "对组成部分或数字的详细分析"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"magnet\", which means An object that produces a magnetic field. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"magnet\"，意思是磁铁。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q248",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"ladder\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"ladder\" 最接近的意思是：",
            "options": [
              "Remote servers accessed via the internet",
              "Destruction of lung air sacs",
              "A state ruled by a prince",
              "A set of steps used for climbing up something"
            ],
            "optionsZh": [
              "云计算",
              "肺泡破坏",
              "公国",
              "梯子"
            ],
            "correctAnswer": 3,
            "explanation": "\"ladder\" means A set of steps used for climbing up something. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"ladder\" 的意思是梯子。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q251",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He climbed the _____ to fix the roof.\"",
            "questionZh": "选择最合适的单词补全句子：\"He climbed the _____ to fix the roof.\"",
            "options": [
              "cloud",
              "emphysema",
              "principality",
              "ladder"
            ],
            "optionsZh": [
              "云计算",
              "肺泡破坏",
              "公国",
              "梯子"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"ladder\", which means A set of steps used for climbing up something. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"ladder\"，意思是梯子。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q252",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"primitive\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"primitive\" 最接近的意思是：",
            "options": [
              "Relating to early times.",
              "Having high ideals.",
              "Of atoms.”.",
              "A different person or thing from the one already mentioned"
            ],
            "optionsZh": [
              "原始的",
              "理想主义的",
              "原子的",
              "其他的"
            ],
            "correctAnswer": 0,
            "explanation": "\"primitive\" means Relating to early times.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"primitive\" 的意思是原始的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q255",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ tools were made of stone.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ tools were made of stone.\"",
            "options": [
              "primitive",
              "idealistic",
              "atomic",
              "other"
            ],
            "optionsZh": [
              "原始的",
              "理想主义的",
              "原子的",
              "其他的"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"primitive\", which means Relating to early times.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"primitive\"，意思是原始的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q256",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"production\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"production\" 最接近的意思是：",
            "options": [
              "The process of manufacturing goods in large quantities",
              "The way someone acts or operates",
              "A point of view.",
              "A small decorative box, or a coffin"
            ],
            "optionsZh": [
              "大量制造商品的过程",
              "行为",
              "观点",
              "首饰盒"
            ],
            "correctAnswer": 0,
            "explanation": "\"production\" means The process of manufacturing goods in large quantities. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"production\" 的意思是大量制造商品的过程。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q259",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ resumed after the equipment repair.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ resumed after the equipment repair.\"",
            "options": [
              "production",
              "behavior",
              "viewpoint",
              "casket"
            ],
            "optionsZh": [
              "大量制造商品的过程",
              "行为",
              "观点",
              "首饰盒"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"production\", which means The process of manufacturing goods in large quantities. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"production\"，意思是大量制造商品的过程。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q260",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"malaria\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"malaria\" 最接近的意思是：",
            "options": [
              "A sweet sticky food made by bees",
              "The organ that pumps blood around the body",
              "Parasitic infection transmitted by mosquitoes",
              "A shape that is unclear because it moves or is out of focus"
            ],
            "optionsZh": [
              "蜂蜜",
              "心脏",
              "疟疾",
              "模糊"
            ],
            "correctAnswer": 2,
            "explanation": "\"malaria\" means Parasitic infection transmitted by mosquitoes. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"malaria\" 的意思是疟疾。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q263",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ is common in tropical regions.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ is common in tropical regions.\"",
            "options": [
              "honey",
              "heart",
              "malaria",
              "blur"
            ],
            "optionsZh": [
              "蜂蜜",
              "心脏",
              "疟疾",
              "模糊"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"malaria\", which means Parasitic infection transmitted by mosquitoes. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"malaria\"，意思是疟疾。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q264",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"foreshadow\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"foreshadow\" 最接近的意思是：",
            "options": [
              "To question after a completed operation",
              "Be a warning or indication of future events",
              "Set up on a permanent basis",
              "To have a relationship or connection with something else It describes a common action that people perform in m"
            ],
            "optionsZh": [
              "在完成行动后询问",
              "预示",
              "建立",
              "相关联"
            ],
            "correctAnswer": 1,
            "explanation": "\"foreshadow\" means Be a warning or indication of future events. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"foreshadow\" 的意思是预示。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q267",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"consultancy\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"consultancy\" 最接近的意思是：",
            "options": [
              "The act of persuading.”.",
              "A wetland area.” is worth reading twice for the context.",
              "A firm providing expert advice in a particular field",
              "A change that makes something better"
            ],
            "optionsZh": [
              "说服",
              "沼泽地",
              "在某一领域提供专家建议的公司",
              "改进"
            ],
            "correctAnswer": 2,
            "explanation": "\"consultancy\" means A firm providing expert advice in a particular field. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"consultancy\" 的意思是在某一领域提供专家建议的公司。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q270",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ advised the airline on cost restructuring.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ advised the airline on cost restructuring.\"",
            "options": [
              "persuasion",
              "swamp",
              "consultancy",
              "improvement"
            ],
            "optionsZh": [
              "说服",
              "沼泽地",
              "在某一领域提供专家建议的公司",
              "改进"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"consultancy\", which means A firm providing expert advice in a particular field. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"consultancy\"，意思是在某一领域提供专家建议的公司。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q271",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"hiv\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"hiv\" 最接近的意思是：",
            "options": [
              "The quality of being generous",
              "A displayed work.”.",
              "Human immunodeficiency virus",
              "A list of things to be discussed at a meeting"
            ],
            "optionsZh": [
              "慷慨",
              "展品",
              "人类免疫缺陷病毒",
              "议程"
            ],
            "correctAnswer": 2,
            "explanation": "\"hiv\" means Human immunodeficiency virus. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"hiv\" 的意思是人类免疫缺陷病毒。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q274",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ attacks the immune system.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ attacks the immune system.\"",
            "options": [
              "generosity",
              "exhibit",
              "hiv",
              "agenda"
            ],
            "optionsZh": [
              "慷慨",
              "展品",
              "人类免疫缺陷病毒",
              "议程"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"hiv\", which means Human immunodeficiency virus. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"hiv\"，意思是人类免疫缺陷病毒。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q275",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"intermediate\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"intermediate\" 最接近的意思是：",
            "options": [
              "Covering every possible detail or aspect of something It describes a quality that people notice in everyday si",
              "Containing acid.” shows how it is used in a complete sentence.",
              "Intermediate describes someone or something that is coming between two stages, and it is used when a quality n",
              "Very important or expressing careful judgment It describes a quality that people notice in everyday situations"
            ],
            "optionsZh": [
              "详尽的",
              "酸性的",
              "中间的",
              "关键的"
            ],
            "correctAnswer": 2,
            "explanation": "\"intermediate\" means Intermediate describes someone or something that is coming between two stages, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"intermediate\" 的意思是中间的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q278",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A _____ tone works here because intermediate describes someone or something that is coming between two stages, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"A _____ tone works here because intermediate describes someone or something that is coming between two stages, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "exhaustive",
              "acidic",
              "intermediate",
              "critical"
            ],
            "optionsZh": [
              "详尽的",
              "酸性的",
              "中间的",
              "关键的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"intermediate\", which means Intermediate describes someone or something that is coming between two stages, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"intermediate\"，意思是中间的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q279",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"SQL\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"SQL\" 最接近的意思是：",
            "options": [
              "To lose or cause to lose.” shows how it is used in a complete sentence.",
              "Structured query language",
              "A line showing events in time",
              "Breakdown of norms."
            ],
            "optionsZh": [
              "失败",
              "结构化查询语言",
              "时间线",
              "失范"
            ],
            "correctAnswer": 1,
            "explanation": "\"SQL\" means Structured query language. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"SQL\" 的意思是结构化查询语言。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q282",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ is essential for relational databases.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ is essential for relational databases.\"",
            "options": [
              "defeat",
              "SQL",
              "timeline",
              "anomie"
            ],
            "optionsZh": [
              "失败",
              "结构化查询语言",
              "时间线",
              "失范"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"SQL\", which means Structured query language. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"SQL\"，意思是结构化查询语言。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q283",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"co-founder\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"co-founder\" 最接近的意思是：",
            "options": [
              "The purpose or role of something",
              "The quality of being honest and direct",
              "A substance that releases OH-",
              "A person who established a company together with another"
            ],
            "optionsZh": [
              "功能",
              "坦率",
              "碱",
              "与另一人共同创立公司的人"
            ],
            "correctAnswer": 3,
            "explanation": "\"co-founder\" means A person who established a company together with another. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"co-founder\" 的意思是与另一人共同创立公司的人。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q286",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Each _____ brought complementary skills to the venture.\"",
            "questionZh": "选择最合适的单词补全句子：\"Each _____ brought complementary skills to the venture.\"",
            "options": [
              "function",
              "candour",
              "base",
              "co-founder"
            ],
            "optionsZh": [
              "功能",
              "坦率",
              "碱",
              "与另一人共同创立公司的人"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"co-founder\", which means A person who established a company together with another. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"co-founder\"，意思是与另一人共同创立公司的人。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q287",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"capacious\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"capacious\" 最接近的意思是：",
            "options": [
              "Possible and practical.",
              "Having a lot of space inside",
              "Obviously bad or wrong and done openly without shame It describes a quality that people notice in everyday sit",
              "Having a pleasant taste.”."
            ],
            "optionsZh": [
              "可能且实用的",
              "内部空间很大的",
              "公然的",
              "美味的"
            ],
            "correctAnswer": 1,
            "explanation": "\"capacious\" means Having a lot of space inside. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"capacious\" 的意思是内部空间很大的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q290",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ closet held all her clothes.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ closet held all her clothes.\"",
            "options": [
              "feasible",
              "capacious",
              "flagrant",
              "tasty"
            ],
            "optionsZh": [
              "可能且实用的",
              "内部空间很大的",
              "公然的",
              "美味的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"capacious\", which means Having a lot of space inside. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"capacious\"，意思是内部空间很大的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q291",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"deduct\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"deduct\" 最接近的意思是：",
            "options": [
              "To subtract an amount from a total",
              "Persuade someone, or cause something",
              "To observe.” clarify which sense is meant.",
              "Make something longer or wider by pulling"
            ],
            "optionsZh": [
              "从总数中减去一笔金额",
              "引起，劝诱",
              "监测",
              "伸展，拉伸"
            ],
            "correctAnswer": 0,
            "explanation": "\"deduct\" means To subtract an amount from a total. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"deduct\" 的意思是从总数中减去一笔金额。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q294",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"smooth\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"smooth\" 最接近的意思是：",
            "options": [
              "Certain to happen, unavoidable",
              "Even and not rough.”.",
              "Having a single central authority",
              "Willing to give more than expected"
            ],
            "optionsZh": [
              "不可避免的",
              "光滑的",
              "单一的",
              "慷慨的"
            ],
            "correctAnswer": 1,
            "explanation": "\"smooth\" means Even and not rough.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"smooth\" 的意思是光滑的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q297",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The stone feels _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"The stone feels _____.\"",
            "options": [
              "inevitable",
              "smooth",
              "unitary",
              "generous"
            ],
            "optionsZh": [
              "不可避免的",
              "光滑的",
              "单一的",
              "慷慨的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"smooth\", which means Even and not rough.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"smooth\"，意思是光滑的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q298",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"atherosclerosis\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"atherosclerosis\" 最接近的意思是：",
            "options": [
              "Inherited traditions and monuments",
              "Hardening of arteries from plaque buildup",
              "A deep round container used for cooking",
              "A senior male servant in a large house"
            ],
            "optionsZh": [
              "遗产",
              "因斑块堆积导致的动脉硬化",
              "锅，罐",
              "管家"
            ],
            "correctAnswer": 1,
            "explanation": "\"atherosclerosis\" means Hardening of arteries from plaque buildup. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"atherosclerosis\" 的意思是因斑块堆积导致的动脉硬化。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q301",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ increases heart attack risk.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ increases heart attack risk.\"",
            "options": [
              "heritage",
              "atherosclerosis",
              "pot",
              "butler"
            ],
            "optionsZh": [
              "遗产",
              "因斑块堆积导致的动脉硬化",
              "锅，罐",
              "管家"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"atherosclerosis\", which means Hardening of arteries from plaque buildup. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"atherosclerosis\"，意思是因斑块堆积导致的动脉硬化。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q302",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"misdemeanor\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"misdemeanor\" 最接近的意思是：",
            "options": [
              "Advantages or perks provided to employees",
              "Less serious criminal offense",
              "Viral infection affecting the brain",
              "Disease or enlargement of lymph nodes"
            ],
            "optionsZh": [
              "福利",
              "较不严重的刑事犯罪",
              "狂犬病",
              "淋巴结疾病或肿大"
            ],
            "correctAnswer": 1,
            "explanation": "\"misdemeanor\" means Less serious criminal offense. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"misdemeanor\" 的意思是较不严重的刑事犯罪。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q305",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Petit theft is usually a _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"Petit theft is usually a _____.\"",
            "options": [
              "benefits",
              "misdemeanor",
              "rabies",
              "adenopathy"
            ],
            "optionsZh": [
              "福利",
              "较不严重的刑事犯罪",
              "狂犬病",
              "淋巴结疾病或肿大"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"misdemeanor\", which means Less serious criminal offense. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"misdemeanor\"，意思是较不严重的刑事犯罪。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q306",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"throne\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"throne\" 最接近的意思是：",
            "options": [
              "Collection of related data",
              "A royal seat.” narrows the meaning.",
              "Marine invertebrate forming reefs",
              "Popular contemporary music"
            ],
            "optionsZh": [
              "相关数据的集合",
              "王位",
              "珊瑚",
              "流行音乐"
            ],
            "correctAnswer": 1,
            "explanation": "\"throne\" means A royal seat.” narrows the meaning.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"throne\" 的意思是王位。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q309",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He inherited the _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"He inherited the _____.\"",
            "options": [
              "dataset",
              "throne",
              "coral",
              "pop"
            ],
            "optionsZh": [
              "相关数据的集合",
              "王位",
              "珊瑚",
              "流行音乐"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"throne\", which means A royal seat.” narrows the meaning.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"throne\"，意思是王位。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q310",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"mural\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"mural\" 最接近的意思是：",
            "options": [
              "Large painting on a wall.",
              "A two-hundredth anniversary",
              "A god or goddess.",
              "Systems programming language"
            ],
            "optionsZh": [
              "墙上的大型绘画",
              "两百周年",
              "神",
              "系统编程语言"
            ],
            "correctAnswer": 0,
            "explanation": "\"mural\" means Large painting on a wall.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"mural\" 的意思是墙上的大型绘画。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q313",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A _____ transformed the empty wall.\"",
            "questionZh": "选择最合适的单词补全句子：\"A _____ transformed the empty wall.\"",
            "options": [
              "mural",
              "bicentennial",
              "deity",
              "Rust"
            ],
            "optionsZh": [
              "墙上的大型绘画",
              "两百周年",
              "神",
              "系统编程语言"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"mural\", which means Large painting on a wall.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"mural\"，意思是墙上的大型绘画。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q314",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"cement\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"cement\" 最接近的意思是：",
            "options": [
              "The quality of being new, or a new thing",
              "A member of the original people of a country",
              "The process of producing offspring",
              "A gray powder used in building or to make a relationship stronger"
            ],
            "optionsZh": [
              "新奇",
              "土著居民",
              "繁殖",
              "水泥"
            ],
            "correctAnswer": 3,
            "explanation": "\"cement\" means A gray powder used in building or to make a relationship stronger. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"cement\" 的意思是水泥。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q317",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The workers mixed _____ with water to build the wall\"",
            "questionZh": "选择最合适的单词补全句子：\"The workers mixed _____ with water to build the wall\"",
            "options": [
              "novelty",
              "aborigine",
              "reproduction",
              "cement"
            ],
            "optionsZh": [
              "新奇",
              "土著居民",
              "繁殖",
              "水泥"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"cement\", which means A gray powder used in building or to make a relationship stronger. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"cement\"，意思是水泥。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q318",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"adjudicate\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"adjudicate\" 最接近的意思是：",
            "options": [
              "To make something weaker, smaller, or less severe It describes a common action that people perform in many sit",
              "Stick firmly to something or follow a rule",
              "To polarise means to divide into opposing groups, especially when someone makes a deliberate choice in a parti",
              "To make a formal judgment on a disputed matter"
            ],
            "optionsZh": [
              "减弱",
              "遵守，黏附",
              "两极分化",
              "对有争议事项作出正式判决"
            ],
            "correctAnswer": 3,
            "explanation": "\"adjudicate\" means To make a formal judgment on a disputed matter. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"adjudicate\" 的意思是对有争议事项作出正式判决。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q321",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"cite\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"cite\" 最接近的意思是：",
            "options": [
              "Mention something as an example or source",
              "Leave or give up something completely",
              "Order someone not to do something",
              "Examine in detail.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "引用",
              "抛弃",
              "禁止",
              "分析"
            ],
            "correctAnswer": 0,
            "explanation": "\"cite\" means Mention something as an example or source. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"cite\" 的意思是引用。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q324",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"clause\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"clause\" 最接近的意思是：",
            "options": [
              "Selling additional products to existing customers. This is the sense used for “向现有客户销售额外产品” in the entry for c",
              "Respect and warm approval for someone",
              "A section of a legal document",
              "A landed estate.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "向现有客户销售额外产品",
              "钦佩",
              "条款",
              "庄园"
            ],
            "correctAnswer": 2,
            "explanation": "\"clause\" means A section of a legal document. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"clause\" 的意思是条款。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q327",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The contract contains a confidentiality _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"The contract contains a confidentiality _____.\"",
            "options": [
              "cross-selling",
              "admiration",
              "clause",
              "manor"
            ],
            "optionsZh": [
              "向现有客户销售额外产品",
              "钦佩",
              "条款",
              "庄园"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"clause\", which means A section of a legal document. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"clause\"，意思是条款。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q328",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"leadership\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"leadership\" 最接近的意思是：",
            "options": [
              "The action of leading a group or organization",
              "The act of chasing or trying to achieve something",
              "The triangular area at a river mouth",
              "Distrust of human motives"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "追求",
              "三角洲",
              "犬儒主义"
            ],
            "correctAnswer": 0,
            "explanation": "\"leadership\" means The action of leading a group or organization. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"leadership\" 的意思是领导一个团队或组织的行为。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q331",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Strong _____ guided the team through difficult transitions.\"",
            "questionZh": "选择最合适的单词补全句子：\"Strong _____ guided the team through difficult transitions.\"",
            "options": [
              "leadership",
              "pursuit",
              "delta",
              "cynicism"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "追求",
              "三角洲",
              "犬儒主义"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"leadership\", which means The action of leading a group or organization. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"leadership\"，意思是领导一个团队或组织的行为。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q332",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"press\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"press\" 最接近的意思是：",
            "options": [
              "A seemingly contradictory statement",
              "Things you own, or land and buildings",
              "A printing establishment.”.",
              "The lower part of the leg"
            ],
            "optionsZh": [
              "悖论",
              "财产",
              "出版社",
              "脚"
            ],
            "correctAnswer": 2,
            "explanation": "\"press\" means A printing establishment.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"press\" 的意思是出版社。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q335",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ issued novels.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ issued novels.\"",
            "options": [
              "paradox",
              "property",
              "press",
              "foot"
            ],
            "optionsZh": [
              "悖论",
              "财产",
              "出版社",
              "脚"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"press\", which means A printing establishment.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"press\"，意思是出版社。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q336",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"legend\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"legend\" 最接近的意思是：",
            "options": [
              "Security assertion markup language",
              "Special knowledge or skill in a subject",
              "A traditional story often historical",
              "Policy protecting domestic industries"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "专业知识",
              "传说",
              "保护国内产业的政策"
            ],
            "correctAnswer": 2,
            "explanation": "\"legend\" means A traditional story often historical. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"legend\" 的意思是传说。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q339",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ was passed down.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ was passed down.\"",
            "options": [
              "SAML",
              "expertise",
              "legend",
              "protectionism"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "专业知识",
              "传说",
              "保护国内产业的政策"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"legend\", which means A traditional story often historical. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"legend\"，意思是传说。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q340",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"diminution\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"diminution\" 最接近的意思是：",
            "options": [
              "Fourteen-line poem.",
              "A reduction in size, extent, or importance",
              "A ruler with great power.”.",
              "A short personal story used to illustrate a point"
            ],
            "optionsZh": [
              "十四行诗",
              "在大小、范围或重要性上的减少",
              "专制者",
              "轶事"
            ],
            "correctAnswer": 1,
            "explanation": "\"diminution\" means A reduction in size, extent, or importance. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"diminution\" 的意思是在大小、范围或重要性上的减少。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q343",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"There was a noticeable _____ in crime.\"",
            "questionZh": "选择最合适的单词补全句子：\"There was a noticeable _____ in crime.\"",
            "options": [
              "sonnet",
              "diminution",
              "despot",
              "anecdote"
            ],
            "optionsZh": [
              "十四行诗",
              "在大小、范围或重要性上的减少",
              "专制者",
              "轶事"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"diminution\", which means A reduction in size, extent, or importance. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"diminution\"，意思是在大小、范围或重要性上的减少。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q344",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"culmination\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"culmination\" 最接近的意思是：",
            "options": [
              "The highest or climactic point",
              "The belief in military strength",
              "Income generated from sales of goods or services",
              "A thick wire used to carry electricity or television signals"
            ],
            "optionsZh": [
              "最高点或高潮",
              "军国主义",
              "从销售商品或服务中产生的收入",
              "电缆"
            ],
            "correctAnswer": 0,
            "explanation": "\"culmination\" means The highest or climactic point. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"culmination\" 的意思是最高点或高潮。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q347",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The ceremony was the _____ of years of work.\"",
            "questionZh": "选择最合适的单词补全句子：\"The ceremony was the _____ of years of work.\"",
            "options": [
              "culmination",
              "militarism",
              "revenue",
              "cable"
            ],
            "optionsZh": [
              "最高点或高潮",
              "军国主义",
              "从销售商品或服务中产生的收入",
              "电缆"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"culmination\", which means The highest or climactic point. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"culmination\"，意思是最高点或高潮。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q348",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"foundation\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"foundation\" 最接近的意思是：",
            "options": [
              "The ideology of the Nazi party",
              "Typed superset of JavaScript",
              "The base on which something is built or an organization that gives money",
              "The universe as an ordered system"
            ],
            "optionsZh": [
              "纳粹主义",
              "JavaScript的类型化超集",
              "基础",
              "宇宙"
            ],
            "correctAnswer": 2,
            "explanation": "\"foundation\" means The base on which something is built or an organization that gives money. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"foundation\" 的意思是基础。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q351",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The house had a strong stone _____ that lasted many years\"",
            "questionZh": "选择最合适的单词补全句子：\"The house had a strong stone _____ that lasted many years\"",
            "options": [
              "nazism",
              "TypeScript",
              "foundation",
              "cosmos"
            ],
            "optionsZh": [
              "纳粹主义",
              "JavaScript的类型化超集",
              "基础",
              "宇宙"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"foundation\", which means The base on which something is built or an organization that gives money. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"foundation\"，意思是基础。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q352",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"operate\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"operate\" 最接近的意思是：",
            "options": [
              "To enlist means to join the army or enrol someone, especially when someone makes a deliberate choice in a part",
              "Control the functioning of",
              "Give someone a task or duty",
              "To ask someone to come to an event"
            ],
            "optionsZh": [
              "参军",
              "操作",
              "分配",
              "邀请"
            ],
            "correctAnswer": 1,
            "explanation": "\"operate\" means Control the functioning of. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"operate\" 的意思是操作。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q355",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Can you _____ this machine?\"",
            "questionZh": "选择最合适的单词补全句子：\"Can you _____ this machine?\"",
            "options": [
              "enlist",
              "operate",
              "assign",
              "invite"
            ],
            "optionsZh": [
              "参军",
              "操作",
              "分配",
              "邀请"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"operate\", which means Control the functioning of. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"operate\"，意思是操作。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q356",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"dilute\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"dilute\" 最接近的意思是：",
            "options": [
              "Make a liquid weaker by adding water",
              "To found means to establish an organisation, especially when someone makes a deliberate choice in a particular",
              "To combine two or more things into one",
              "To take goods or a message to a particular person or place"
            ],
            "optionsZh": [
              "稀释",
              "建立",
              "合并",
              "递送"
            ],
            "correctAnswer": 0,
            "explanation": "\"dilute\" means Make a liquid weaker by adding water. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"dilute\" 的意思是稀释。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q359",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ the juice with water.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ the juice with water.\"",
            "options": [
              "dilute",
              "found",
              "conflate",
              "deliver"
            ],
            "optionsZh": [
              "稀释",
              "建立",
              "合并",
              "递送"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"dilute\", which means Make a liquid weaker by adding water. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"dilute\"，意思是稀释。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q360",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"elastic\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"elastic\" 最接近的意思是：",
            "options": [
              "Relating to bureaucracy.” narrows the meaning.",
              "Able to do something well",
              "Able to stretch and return to its original shape It describes a quality that people notice in everyday situati",
              "Of communication.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "官僚的",
              "有能力的",
              "有弹性的",
              "交流的"
            ],
            "correctAnswer": 2,
            "explanation": "\"elastic\" means Able to stretch and return to its original shape It describes a quality that people notice in everyday situations.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"elastic\" 的意思是有弹性的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q363",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ band was used to tie the papers together\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ band was used to tie the papers together\"",
            "options": [
              "bureaucratic",
              "capable",
              "elastic",
              "communicative"
            ],
            "optionsZh": [
              "官僚的",
              "有能力的",
              "有弹性的",
              "交流的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"elastic\", which means Able to stretch and return to its original shape It describes a quality that people notice in everyday situations.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"elastic\"，意思是有弹性的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q364",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"fundamental\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"fundamental\" 最接近的意思是：",
            "options": [
              "Very attentive to and concerned about accuracy",
              "Following traditional beliefs",
              "Forming a necessary base or core",
              "Arable describes someone or something that is suitable for farming, and it is used when a quality needs to be "
            ],
            "optionsZh": [
              "非常关注细节和准确性的",
              "正统的",
              "基本的",
              "可耕的"
            ],
            "correctAnswer": 2,
            "explanation": "\"fundamental\" means Forming a necessary base or core. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"fundamental\" 的意思是基本的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q367",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Education is _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"Education is _____.\"",
            "options": [
              "fastidious",
              "orthodox",
              "fundamental",
              "arable"
            ],
            "optionsZh": [
              "非常关注细节和准确性的",
              "正统的",
              "基本的",
              "可耕的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"fundamental\", which means Forming a necessary base or core. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"fundamental\"，意思是基本的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q368",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"cajole\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"cajole\" 最接近的意思是：",
            "options": [
              "To codify means to organise rules into a written system, especially when someone makes a deliberate choice in ",
              "To join means to become part of a group, especially when someone makes a deliberate choice in a particular sit",
              "To put something together with another thing or increase an amount",
              "To persuade someone to do something using flattery or gentle pressure"
            ],
            "optionsZh": [
              "编成法典",
              "加入",
              "增加",
              "哄劝"
            ],
            "correctAnswer": 3,
            "explanation": "\"cajole\" means To persuade someone to do something using flattery or gentle pressure. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"cajole\" 的意思是哄劝。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q371",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"underestimate\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"underestimate\" 最接近的意思是：",
            "options": [
              "To enslave means to make someone a slave, especially when someone makes a deliberate choice in a particular si",
              "To underestimate means to guess too low a value for something, especially when someone makes a deliberate choi",
              "To mount means to climb or increase, especially when someone makes a deliberate choice in a particular situati",
              "To buy goods from stores.” clarify which sense is meant."
            ],
            "optionsZh": [
              "奴役",
              "低估",
              "登上",
              "购物"
            ],
            "correctAnswer": 1,
            "explanation": "\"underestimate\" means To underestimate means to guess too low a value for something, especially when someone makes a deliberate choice in a particular situation.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"underestimate\" 的意思是低估。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q374",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "options": [
              "enslave",
              "underestimate",
              "mount",
              "shop"
            ],
            "optionsZh": [
              "奴役",
              "低估",
              "登上",
              "购物"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"underestimate\", which means To underestimate means to guess too low a value for something, especially when someone makes a deliberate choice in a particular situation.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"underestimate\"，意思是低估。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q375",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"region\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"region\" 最接近的意思是：",
            "options": [
              "A quotation from a text.” clarify which sense is meant.",
              "The ability to borrow money with a promise to repay",
              "The right to do something given by someone",
              "An area.”."
            ],
            "optionsZh": [
              "引语",
              "以承诺偿还为条件借款的能力",
              "许可",
              "地区"
            ],
            "correctAnswer": 3,
            "explanation": "\"region\" means An area.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"region\" 的意思是地区。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q378",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Each _____ has character.\"",
            "questionZh": "选择最合适的单词补全句子：\"Each _____ has character.\"",
            "options": [
              "quote",
              "credit",
              "permission",
              "region"
            ],
            "optionsZh": [
              "引语",
              "以承诺偿还为条件借款的能力",
              "许可",
              "地区"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"region\", which means An area.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"region\"，意思是地区。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q379",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"antithetical\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"antithetical\" 最接近的意思是：",
            "options": [
              "Minimal describes someone or something that is very small in amount, and it is used when a quality needs to be",
              "Loath describes someone or something that is unwilling to do something, and it is used when a quality needs to",
              "Avoidable describes someone or something that is able to be prevented, and it is used when a quality needs to ",
              "Directly opposed or contrasted"
            ],
            "optionsZh": [
              "极小的",
              "不愿的",
              "可避免的",
              "直接对立或对比的"
            ],
            "correctAnswer": 3,
            "explanation": "\"antithetical\" means Directly opposed or contrasted. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"antithetical\" 的意思是直接对立或对比的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q382",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"His actions were _____ to his words.\"",
            "questionZh": "选择最合适的单词补全句子：\"His actions were _____ to his words.\"",
            "options": [
              "minimal",
              "loath",
              "avoidable",
              "antithetical"
            ],
            "optionsZh": [
              "极小的",
              "不愿的",
              "可避免的",
              "直接对立或对比的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"antithetical\", which means Directly opposed or contrasted. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"antithetical\"，意思是直接对立或对比的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q383",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"reprehensible\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"reprehensible\" 最接近的意思是：",
            "options": [
              "Marking the beginning.”.",
              "Of authority.”.",
              "Clear and definite, based on facts",
              "Deserving censure.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "就职的",
              "官方的",
              "具体的",
              "应受谴责的"
            ],
            "correctAnswer": 3,
            "explanation": "\"reprehensible\" means Deserving censure.” is worth reading twice for the context.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"reprehensible\" 的意思是应受谴责的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q386",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ act shocked the community.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ act shocked the community.\"",
            "options": [
              "inaugural",
              "official",
              "concrete",
              "reprehensible"
            ],
            "optionsZh": [
              "就职的",
              "官方的",
              "具体的",
              "应受谴责的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"reprehensible\", which means Deserving censure.” is worth reading twice for the context.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"reprehensible\"，意思是应受谴责的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q387",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"atom\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"atom\" 最接近的意思是：",
            "options": [
              "A sudden overthrow of government",
              "Firm and stable.”.",
              "The smallest unit of matter",
              "A round flat bread roll filled with a meat patty"
            ],
            "optionsZh": [
              "政变",
              "固体",
              "原子",
              "汉堡"
            ],
            "correctAnswer": 2,
            "explanation": "\"atom\" means The smallest unit of matter. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"atom\" 的意思是原子。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q390",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"resemble\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"resemble\" 最接近的意思是：",
            "options": [
              "Completely remove or get rid of",
              "To refuse to accept, believe, or use something It describes a common action that people perform in many situat",
              "Look like someone or something",
              "Represent as greater than it is"
            ],
            "optionsZh": [
              "消除",
              "拒绝",
              "像",
              "夸大"
            ],
            "correctAnswer": 2,
            "explanation": "\"resemble\" means Look like someone or something. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"resemble\" 的意思是像。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q393",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"manage\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"manage\" 最接近的意思是：",
            "options": [
              "Be in charge of.",
              "To advertise means to tell the public about a product, especially when someone makes a deliberate choice in a ",
              "To give up or yield.” is worth reading twice for the context.",
              "To intersect means to cross at a point, especially when someone makes a deliberate choice in a particular situ"
            ],
            "optionsZh": [
              "管理",
              "做广告",
              "投降",
              "相交"
            ],
            "correctAnswer": 0,
            "explanation": "\"manage\" means Be in charge of.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"manage\" 的意思是管理。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q396",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"semaphore\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"semaphore\" 最接近的意思是：",
            "options": [
              "An imitation for comic effect",
              "An item that decorates something",
              "Inflammation of the abdominal lining",
              "A synchronization primitive"
            ],
            "optionsZh": [
              "模仿作品",
              "装饰品",
              "腹膜炎",
              "同步原语"
            ],
            "correctAnswer": 3,
            "explanation": "\"semaphore\" means A synchronization primitive. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"semaphore\" 的意思是同步原语。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q399",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"sinusitis\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"sinusitis\" 最接近的意思是：",
            "options": [
              "The act of examining how things are alike or different",
              "A place where wild animals are kept for people to visit",
              "Inflammation of the sinuses",
              "A formal meeting or legislature"
            ],
            "optionsZh": [
              "比较",
              "动物园",
              "鼻窦炎",
              "国会"
            ],
            "correctAnswer": 2,
            "explanation": "\"sinusitis\" means Inflammation of the sinuses. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"sinusitis\" 的意思是鼻窦炎。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q402",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ causes facial pain and congestion.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ causes facial pain and congestion.\"",
            "options": [
              "comparison",
              "zoo",
              "sinusitis",
              "congress"
            ],
            "optionsZh": [
              "比较",
              "动物园",
              "鼻窦炎",
              "国会"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"sinusitis\", which means Inflammation of the sinuses. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"sinusitis\"，意思是鼻窦炎。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q403",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"bottom-line\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"bottom-line\" 最接近的意思是：",
            "options": [
              "Scene depicting future events",
              "The final net financial outcome",
              "Underactive thyroid gland",
              "High-level neural network API"
            ],
            "optionsZh": [
              "描绘未来场景的镜头",
              "最终的净财务结果",
              "甲状腺功能减退",
              "高级神经网络API"
            ],
            "correctAnswer": 1,
            "explanation": "\"bottom-line\" means The final net financial outcome. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"bottom-line\" 的意思是最终的净财务结果。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q406",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Cost-cutting measures boosted the _____ by year end.\"",
            "questionZh": "选择最合适的单词补全句子：\"Cost-cutting measures boosted the _____ by year end.\"",
            "options": [
              "flash-forward",
              "bottom-line",
              "hypothyroidism",
              "Keras"
            ],
            "optionsZh": [
              "描绘未来场景的镜头",
              "最终的净财务结果",
              "甲状腺功能减退",
              "高级神经网络API"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"bottom-line\", which means The final net financial outcome. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"bottom-line\"，意思是最终的净财务结果。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q407",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"overwhelming\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"overwhelming\" 最接近的意思是：",
            "options": [
              "Enchanting describes someone or something that is delightful and charming, and it is used when a quality needs",
              "Enduring hardship calmly.” clarify which sense is meant.",
              "Overwhelming describes someone or something that is very great or intense, and it is used when a quality needs",
              "Having a desire to harm others"
            ],
            "optionsZh": [
              "迷人的",
              "坚忍的",
              "压倒性的",
              "恶意的"
            ],
            "correctAnswer": 2,
            "explanation": "\"overwhelming\" means Overwhelming describes someone or something that is very great or intense, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"overwhelming\" 的意思是压倒性的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q410",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Her colleagues described the plan as _____: overwhelming describes someone or something that is very great or intense, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"Her colleagues described the plan as _____: overwhelming describes someone or something that is very great or intense, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "enchanting",
              "stoic",
              "overwhelming",
              "malevolent"
            ],
            "optionsZh": [
              "迷人的",
              "坚忍的",
              "压倒性的",
              "恶意的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"overwhelming\", which means Overwhelming describes someone or something that is very great or intense, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"overwhelming\"，意思是压倒性的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q411",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"remission\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"remission\" 最接近的意思是：",
            "options": [
              "A reduction or disappearance of disease signs",
              "The ability to keep customers or employees over time",
              "Quantum correlation between particles",
              "The quality of being new, or a new thing"
            ],
            "optionsZh": [
              "缓解",
              "随着时间保留客户或员工的能力",
              "粒子之间的量子相关性",
              "新奇"
            ],
            "correctAnswer": 0,
            "explanation": "\"remission\" means A reduction or disappearance of disease signs. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"remission\" 的意思是缓解。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q414",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The cancer went into _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"The cancer went into _____.\"",
            "options": [
              "remission",
              "retention",
              "entanglement",
              "novelty"
            ],
            "optionsZh": [
              "缓解",
              "随着时间保留客户或员工的能力",
              "粒子之间的量子相关性",
              "新奇"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"remission\", which means A reduction or disappearance of disease signs. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"remission\"，意思是缓解。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q415",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"cartographer\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"cartographer\" 最接近的意思是：",
            "options": [
              "The system of serf labor.”.",
              "A person who makes maps.”.",
              "Extreme scarcity of food.” narrows the meaning.",
              "Chemical killing weeds.”."
            ],
            "optionsZh": [
              "农奴制",
              "制图师",
              "饥荒",
              "杀死杂草的化学品"
            ],
            "correctAnswer": 1,
            "explanation": "\"cartographer\" means A person who makes maps.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"cartographer\" 的意思是制图师。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q418",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Her essay returns to _____ three times.\"",
            "questionZh": "选择最合适的单词补全句子：\"Her essay returns to _____ three times.\"",
            "options": [
              "serfdom",
              "cartographer",
              "famine",
              "herbicide"
            ],
            "optionsZh": [
              "农奴制",
              "制图师",
              "饥荒",
              "杀死杂草的化学品"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"cartographer\", which means A person who makes maps.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"cartographer\"，意思是制图师。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q419",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"employer\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"employer\" 最接近的意思是：",
            "options": [
              "A thin pointed tool used for sewing or giving medicine",
              "The act of being present, or the number of people present",
              "A person or company that pays workers for their labor",
              "The process of refining.”."
            ],
            "optionsZh": [
              "针",
              "出席",
              "为工人劳动支付报酬的人或公司",
              "精致"
            ],
            "correctAnswer": 2,
            "explanation": "\"employer\" means A person or company that pays workers for their labor. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"employer\" 的意思是为工人劳动支付报酬的人或公司。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q422",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ offered flexible hours to retain key staff.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ offered flexible hours to retain key staff.\"",
            "options": [
              "needle",
              "attendance",
              "employer",
              "refinement"
            ],
            "optionsZh": [
              "针",
              "出席",
              "为工人劳动支付报酬的人或公司",
              "精致"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"employer\", which means A person or company that pays workers for their labor. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"employer\"，意思是为工人劳动支付报酬的人或公司。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q423",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"embolism\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"embolism\" 最接近的意思是：",
            "options": [
              "Cross-site request forgery",
              "Obstruction of a blood vessel by a clot",
              "Drama with exaggerated emotions",
              "The act of concluding a sale"
            ],
            "optionsZh": [
              "跨站请求伪造",
              "血栓阻塞血管",
              "情感夸张的戏剧",
              "成交"
            ],
            "correctAnswer": 1,
            "explanation": "\"embolism\" means Obstruction of a blood vessel by a clot. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"embolism\" 的意思是血栓阻塞血管。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q426",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Pulmonary _____ is a medical emergency.\"",
            "questionZh": "选择最合适的单词补全句子：\"Pulmonary _____ is a medical emergency.\"",
            "options": [
              "CSRF",
              "embolism",
              "melodrama",
              "closure"
            ],
            "optionsZh": [
              "跨站请求伪造",
              "血栓阻塞血管",
              "情感夸张的戏剧",
              "成交"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"embolism\", which means Obstruction of a blood vessel by a clot. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"embolism\"，意思是血栓阻塞血管。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q427",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"rainforest\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"rainforest\" 最接近的意思是：",
            "options": [
              "A wet tropical forest.”.",
              "Behavior that conforms to standards",
              "Influenza viral illness.”.",
              "Abnormal tissue growth.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "雨林",
              "体面",
              "流感病毒性疾病",
              "异常的组织生长"
            ],
            "correctAnswer": 0,
            "explanation": "\"rainforest\" means A wet tropical forest.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"rainforest\" 的意思是雨林。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q430",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"chronic\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"chronic\" 最接近的意思是：",
            "options": [
              "Insistent describes someone or something that is demanding something firmly, and it is used when a quality nee",
              "Arranged in time order.” narrows the meaning.",
              "Extremely obvious and impossible to miss, often in a bad way",
              "Long-lasting and recurrent"
            ],
            "optionsZh": [
              "坚持的",
              "按时间顺序的",
              "显眼的",
              "慢性的"
            ],
            "correctAnswer": 3,
            "explanation": "\"chronic\" means Long-lasting and recurrent. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"chronic\" 的意思是慢性的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q433",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ diseases require ongoing management.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ diseases require ongoing management.\"",
            "options": [
              "insistent",
              "chronological",
              "glaring",
              "chronic"
            ],
            "optionsZh": [
              "坚持的",
              "按时间顺序的",
              "显眼的",
              "慢性的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"chronic\", which means Long-lasting and recurrent. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"chronic\"，意思是慢性的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q434",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"ceramics\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"ceramics\" 最接近的意思是：",
            "options": [
              "Blood clot formation in a vessel",
              "A talk between two or more people",
              "Art of making objects from clay",
              "A tangible product or outcome produced from a project"
            ],
            "optionsZh": [
              "血管内形成血栓",
              "对话",
              "用黏土制造物品的艺术",
              "项目产生的具体产品或成果"
            ],
            "correctAnswer": 2,
            "explanation": "\"ceramics\" means Art of making objects from clay. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"ceramics\" 的意思是用黏土制造物品的艺术。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q437",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ require precise kiln temperatures.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ require precise kiln temperatures.\"",
            "options": [
              "thrombosis",
              "conversation",
              "ceramics",
              "deliverable"
            ],
            "optionsZh": [
              "血管内形成血栓",
              "对话",
              "用黏土制造物品的艺术",
              "项目产生的具体产品或成果"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"ceramics\", which means Art of making objects from clay. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"ceramics\"，意思是用黏土制造物品的艺术。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q438",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"basic\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"basic\" 最接近的意思是：",
            "options": [
              "Providing a seamless experience across all customer channels",
              "Eager or quick to fight.” narrows the meaning.",
              "Not sacred.”.",
              "Simple and most important"
            ],
            "optionsZh": [
              "在所有客户渠道提供无缝体验的",
              "渴望或急于打架的",
              "世俗的",
              "基本的"
            ],
            "correctAnswer": 3,
            "explanation": "\"basic\" means Simple and most important. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"basic\" 的意思是基本的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q441",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He knows _____ Chinese.\"",
            "questionZh": "选择最合适的单词补全句子：\"He knows _____ Chinese.\"",
            "options": [
              "omnichannel",
              "pugnacious",
              "profane",
              "basic"
            ],
            "optionsZh": [
              "在所有客户渠道提供无缝体验的",
              "渴望或急于打架的",
              "世俗的",
              "基本的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"basic\", which means Simple and most important. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"basic\"，意思是基本的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q442",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"edible\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"edible\" 最接近的意思是：",
            "options": [
              "Eager describes someone or something that is strongly wanting something, and it is used when a quality needs t",
              "Not controlled by others.” clarify which sense is meant.",
              "Edible describes someone or something that is safe to eat, and it is used when a quality needs to be explained",
              "Serving as ornament.”."
            ],
            "optionsZh": [
              "渴望的",
              "独立的",
              "可食用的",
              "装饰的"
            ],
            "correctAnswer": 2,
            "explanation": "\"edible\" means Edible describes someone or something that is safe to eat, and it is used when a quality needs to be explained clearly.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"edible\" 的意思是可食用的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q445",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The reviewer called the essay _____, meaning edible describes someone or something that is safe to eat, and it is used when a quality needs to be explained clearly.\"",
            "questionZh": "选择最合适的单词补全句子：\"The reviewer called the essay _____, meaning edible describes someone or something that is safe to eat, and it is used when a quality needs to be explained clearly.\"",
            "options": [
              "eager",
              "independent",
              "edible",
              "ornamental"
            ],
            "optionsZh": [
              "渴望的",
              "独立的",
              "可食用的",
              "装饰的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"edible\", which means Edible describes someone or something that is safe to eat, and it is used when a quality needs to be explained clearly.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"edible\"，意思是可食用的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q446",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"movement\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"movement\" 最接近的意思是：",
            "options": [
              "A grouped section of a poem",
              "All performers in a show.” shows how it is used in a complete sentence.",
              "A group working for change",
              "The system of governing a country"
            ],
            "optionsZh": [
              "诗节",
              "演员阵容",
              "运动",
              "政府"
            ],
            "correctAnswer": 2,
            "explanation": "\"movement\" means A group working for change. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"movement\" 的意思是运动。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q449",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ grew rapidly.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ grew rapidly.\"",
            "options": [
              "stanza",
              "cast",
              "movement",
              "government"
            ],
            "optionsZh": [
              "诗节",
              "演员阵容",
              "运动",
              "政府"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"movement\", which means A group working for change. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"movement\"，意思是运动。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q450",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"framework\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"framework\" 最接近的意思是：",
            "options": [
              "A long curved fruit.”.",
              "Platform for developing software",
              "The release of a patient from the hospital",
              "An imitation for comic effect"
            ],
            "optionsZh": [
              "香蕉",
              "用于开发软件的平台",
              "出院",
              "模仿作品"
            ],
            "correctAnswer": 1,
            "explanation": "\"framework\" means Platform for developing software. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"framework\" 的意思是用于开发软件的平台。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q453",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A _____ provides reusable components.\"",
            "questionZh": "选择最合适的单词补全句子：\"A _____ provides reusable components.\"",
            "options": [
              "banana",
              "framework",
              "discharge",
              "parody"
            ],
            "optionsZh": [
              "香蕉",
              "用于开发软件的平台",
              "出院",
              "模仿作品"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"framework\", which means Platform for developing software. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"framework\"，意思是用于开发软件的平台。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q454",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"fuel\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"fuel\" 最接近的意思是：",
            "options": [
              "Disease of the heart muscle",
              "A medical procedure, or the way something works",
              "Platform for developing software",
              "A material burned to produce heat or power"
            ],
            "optionsZh": [
              "心肌疾病",
              "手术",
              "用于开发软件的平台",
              "燃料"
            ],
            "correctAnswer": 3,
            "explanation": "\"fuel\" means A material burned to produce heat or power. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"fuel\" 的意思是燃料。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q457",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The car ran out of _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"The car ran out of _____.\"",
            "options": [
              "cardiomyopathy",
              "operation",
              "framework",
              "fuel"
            ],
            "optionsZh": [
              "心肌疾病",
              "手术",
              "用于开发软件的平台",
              "燃料"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"fuel\", which means A material burned to produce heat or power. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"fuel\"，意思是燃料。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q458",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"exponential\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"exponential\" 最接近的意思是：",
            "options": [
              "Containing irony.” clarify which sense is meant.",
              "Not allowing fluid to pass through",
              "Increasing at an increasingly rapid rate It describes a quality that people notice in everyday situations.",
              "Not present.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "讽刺的",
              "不让液体通过的",
              "指数级的",
              "缺席的"
            ],
            "correctAnswer": 2,
            "explanation": "\"exponential\" means Increasing at an increasingly rapid rate It describes a quality that people notice in everyday situations.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"exponential\" 的意思是指数级的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q461",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"There was _____ growth in the number of internet users\"",
            "questionZh": "选择最合适的单词补全句子：\"There was _____ growth in the number of internet users\"",
            "options": [
              "ironic",
              "impervious",
              "exponential",
              "absent"
            ],
            "optionsZh": [
              "讽刺的",
              "不让液体通过的",
              "指数级的",
              "缺席的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"exponential\", which means Increasing at an increasingly rapid rate It describes a quality that people notice in everyday situations.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"exponential\"，意思是指数级的。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q462",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"coerce\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"coerce\" 最接近的意思是：",
            "options": [
              "Hold something and move it from one place to another",
              "Become or make larger.”.",
              "To persuade by force or threats",
              "To persuade someone to do something using flattery or gentle pressure"
            ],
            "optionsZh": [
              "搬运，携带",
              "扩大",
              "通过武力或威胁说服",
              "哄劝"
            ],
            "correctAnswer": 2,
            "explanation": "\"coerce\" means To persuade by force or threats. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"coerce\" 的意思是通过武力或威胁说服。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q465",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"They tried to _____ him into signing.\"",
            "questionZh": "选择最合适的单词补全句子：\"They tried to _____ him into signing.\"",
            "options": [
              "carry",
              "expand",
              "coerce",
              "cajole"
            ],
            "optionsZh": [
              "搬运，携带",
              "扩大",
              "通过武力或威胁说服",
              "哄劝"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"coerce\", which means To persuade by force or threats. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"coerce\"，意思是通过武力或威胁说服。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q466",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"incision\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"incision\" 最接近的意思是：",
            "options": [
              "The outer line or side of something",
              "A surgical cut.”.",
              "A person who lacks courage",
              "Water falling from clouds"
            ],
            "optionsZh": [
              "边缘",
              "手术切口",
              "懦夫",
              "雨"
            ],
            "correctAnswer": 1,
            "explanation": "\"incision\" means A surgical cut.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"incision\" 的意思是手术切口。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q469",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The surgeon made a small _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"The surgeon made a small _____.\"",
            "options": [
              "edge",
              "incision",
              "coward",
              "rain"
            ],
            "optionsZh": [
              "边缘",
              "手术切口",
              "懦夫",
              "雨"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"incision\", which means A surgical cut.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"incision\"，意思是手术切口。其他选项不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q470",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"STI\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"STI\" 最接近的意思是：",
            "options": [
              "Working independently rather than for an employer",
              "A large heavy gun that fires metal balls",
              "Collection of reusable code",
              "Sexually transmitted infection"
            ],
            "optionsZh": [
              "独立工作而非为雇主工作",
              "大炮",
              "可重用代码的集合",
              "性传播感染"
            ],
            "correctAnswer": 3,
            "explanation": "\"STI\" means Sexually transmitted infection. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"STI\" 的意思是性传播感染。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q473",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"ideological\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"ideological\" 最接近的意思是：",
            "options": [
              "Heavy describes someone or something that is weighing much, and it is used when a quality needs to be explaine",
              "Relating to ideology.” clarify which sense is meant.",
              "Of early 20th-c. movement",
              "Concerned with actual use rather than theory"
            ],
            "optionsZh": [
              "重的",
              "意识形态的",
              "现代主义的",
              "实际的"
            ],
            "correctAnswer": 1,
            "explanation": "\"ideological\" means Relating to ideology.” clarify which sense is meant.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"ideological\" 的意思是意识形态的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q476",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ divides harden.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ divides harden.\"",
            "options": [
              "heavy",
              "ideological",
              "Modernist",
              "practical"
            ],
            "optionsZh": [
              "重的",
              "意识形态的",
              "现代主义的",
              "实际的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"ideological\", which means Relating to ideology.” clarify which sense is meant.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"ideological\"，意思是意识形态的。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q477",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"Kanban\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"Kanban\" 最接近的意思是：",
            "options": [
              "Visual workflow management method",
              "The activity of setting prices for products",
              "A doctor who performs surgery",
              "A group of similar things close together"
            ],
            "optionsZh": [
              "可视化工作流管理方法",
              "为产品设定价格的活动",
              "外科医生",
              "群"
            ],
            "correctAnswer": 0,
            "explanation": "\"Kanban\" means Visual workflow management method. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"Kanban\" 的意思是可视化工作流管理方法。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q480",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ boards visualize work in progress.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ boards visualize work in progress.\"",
            "options": [
              "Kanban",
              "pricing",
              "surgeon",
              "cluster"
            ],
            "optionsZh": [
              "可视化工作流管理方法",
              "为产品设定价格的活动",
              "外科医生",
              "群"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"Kanban\", which means Visual workflow management method. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"Kanban\"，意思是可视化工作流管理方法。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q481",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"codify\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"codify\" 最接近的意思是：",
            "options": [
              "Go to see a person or place",
              "Put things in order.” narrows the meaning.",
              "To say that something is true without proof It describes a common action that people perform in many situation",
              "To codify means to organise rules into a written system, especially when someone makes a deliberate choice in "
            ],
            "optionsZh": [
              "参观",
              "安排",
              "声称",
              "编成法典"
            ],
            "correctAnswer": 3,
            "explanation": "\"codify\" means To codify means to organise rules into a written system, especially when someone makes a deliberate choice in a particular situation.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"codify\" 的意思是编成法典。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q484",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "options": [
              "visit",
              "arrange",
              "allege",
              "codify"
            ],
            "optionsZh": [
              "参观",
              "安排",
              "声称",
              "编成法典"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"codify\", which means To codify means to organise rules into a written system, especially when someone makes a deliberate choice in a particular situation.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"codify\"，意思是编成法典。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q485",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"folklore\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"folklore\" 最接近的意思是：",
            "options": [
              "Practical contact with events",
              "Traditional beliefs and stories",
              "Legal classification of land use",
              "A room below ground level, usually under a house"
            ],
            "optionsZh": [
              "经验",
              "民俗",
              "分区",
              "地窖"
            ],
            "correctAnswer": 1,
            "explanation": "\"folklore\" means Traditional beliefs and stories. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"folklore\" 的意思是民俗。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q488",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ preserves culture.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ preserves culture.\"",
            "options": [
              "experience",
              "folklore",
              "zoning",
              "cellar"
            ],
            "optionsZh": [
              "经验",
              "民俗",
              "分区",
              "地窖"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"folklore\", which means Traditional beliefs and stories. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"folklore\"，意思是民俗。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q489",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"sociological\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"sociological\" 最接近的意思是：",
            "options": [
              "Very thick or crowded together",
              "Of sociology.”.",
              "Anxious or apprehensive.”.",
              "Intense describes someone or something that is very strong or extreme, and it is used when a quality needs to "
            ],
            "optionsZh": [
              "密集的",
              "社会学的",
              "紧张的",
              "强烈的"
            ],
            "correctAnswer": 1,
            "explanation": "\"sociological\" means Of sociology.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"sociological\" 的意思是社会学的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q492",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ analysis helps.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ analysis helps.\"",
            "options": [
              "dense",
              "sociological",
              "nervous",
              "intense"
            ],
            "optionsZh": [
              "密集的",
              "社会学的",
              "紧张的",
              "强烈的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"sociological\", which means Of sociology.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"sociological\"，意思是社会学的。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q493",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"detect\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"detect\" 最接近的意思是：",
            "options": [
              "Discover or notice something",
              "To spread out widely or to become less concentrated It describes a common action that people perform in many s",
              "To introduce a new product or service to the market",
              "To wear away gradually.”."
            ],
            "optionsZh": [
              "察觉，检测",
              "扩散",
              "将新产品或服务推向市场",
              "侵蚀"
            ],
            "correctAnswer": 0,
            "explanation": "\"detect\" means Discover or notice something. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"detect\" 的意思是察觉，检测。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q496",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The device can _____ gas leaks.\"",
            "questionZh": "选择最合适的单词补全句子：\"The device can _____ gas leaks.\"",
            "options": [
              "detect",
              "diffuse",
              "launch",
              "erode"
            ],
            "optionsZh": [
              "察觉，检测",
              "扩散",
              "将新产品或服务推向市场",
              "侵蚀"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"detect\", which means Discover or notice something. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"detect\"，意思是察觉，检测。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q497",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"abolition\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"abolition\" 最接近的意思是：",
            "options": [
              "The act of abolishing.”.",
              "Compliance with norm.” is worth reading twice for the context.",
              "A person who established a company together with another",
              "Minimally invasive joint examination"
            ],
            "optionsZh": [
              "废除",
              "从众",
              "与另一人共同创立公司的人",
              "微创关节检查"
            ],
            "correctAnswer": 0,
            "explanation": "\"abolition\" means The act of abolishing.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"abolition\" 的意思是废除。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q500",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ of slavery was historic.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ of slavery was historic.\"",
            "options": [
              "abolition",
              "conformity",
              "co-founder",
              "arthroscopy"
            ],
            "optionsZh": [
              "废除",
              "从众",
              "与另一人共同创立公司的人",
              "微创关节检查"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"abolition\", which means The act of abolishing.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"abolition\"，意思是废除。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q501",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"hostile\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"hostile\" 最接近的意思是：",
            "options": [
              "Unanimous describes someone or something that is agreed by everyone, and it is used when a quality needs to be",
              "Impertinent describes someone or something that is rude or intruding on others, and it is used when a quality ",
              "Indomitable describes someone or something that is unable to be defeated, and it is used when a quality needs ",
              "Unfriendly and ready to argue"
            ],
            "optionsZh": [
              "一致的",
              "无礼的",
              "不屈不挠的",
              "敌对的"
            ],
            "correctAnswer": 3,
            "explanation": "\"hostile\" means Unfriendly and ready to argue. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"hostile\" 的意思是敌对的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q504",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The crowd grew _____.\"",
            "questionZh": "选择最合适的单词补全句子：\"The crowd grew _____.\"",
            "options": [
              "unanimous",
              "impertinent",
              "indomitable",
              "hostile"
            ],
            "optionsZh": [
              "一致的",
              "无礼的",
              "不屈不挠的",
              "敌对的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"hostile\", which means Unfriendly and ready to argue. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"hostile\"，意思是敌对的。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q505",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"compose\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"compose\" 最接近的意思是：",
            "options": [
              "Say that someone has done something wrong",
              "To create music.”.",
              "To light something up or to explain and clarify an idea",
              "To exhaust means to use up completely, especially when someone makes a deliberate choice in a particular situa"
            ],
            "optionsZh": [
              "指控",
              "作曲",
              "照亮",
              "耗尽"
            ],
            "correctAnswer": 1,
            "explanation": "\"compose\" means To create music.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"compose\" 的意思是作曲。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q508",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ a symphony.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ a symphony.\"",
            "options": [
              "accuse",
              "compose",
              "illuminate",
              "exhaust"
            ],
            "optionsZh": [
              "指控",
              "作曲",
              "照亮",
              "耗尽"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"compose\", which means To create music.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"compose\"，意思是作曲。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q509",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"detest\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"detest\" 最接近的意思是：",
            "options": [
              "To detest means to hate something strongly, especially when someone makes a deliberate choice in a particular ",
              "Gradually decrease in strength",
              "Control someone or something unfairly",
              "Decide something after thinking about it"
            ],
            "optionsZh": [
              "厌恶",
              "逐渐减弱",
              "操纵",
              "得出结论"
            ],
            "correctAnswer": 0,
            "explanation": "\"detest\" means To detest means to hate something strongly, especially when someone makes a deliberate choice in a particular situation.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"detest\" 的意思是厌恶。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q512",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "questionZh": "选择最合适的单词补全句子：\"In the story, the characters decide to _____ something important, and the result changes what happens next.\"",
            "options": [
              "detest",
              "wane",
              "manipulate",
              "conclude"
            ],
            "optionsZh": [
              "厌恶",
              "逐渐减弱",
              "操纵",
              "得出结论"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"detest\", which means To detest means to hate something strongly, especially when someone makes a deliberate choice in a particular situation.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"detest\"，意思是厌恶。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q513",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"crystallize\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"crystallize\" 最接近的意思是：",
            "options": [
              "To masquerade means to pretend to be something one is not, especially when someone makes a deliberate choice i",
              "To form crystals.”.",
              "Find the size or amount of something",
              "Improve the quality or value of something"
            ],
            "optionsZh": [
              "假装",
              "结晶",
              "测量",
              "丰富"
            ],
            "correctAnswer": 1,
            "explanation": "\"crystallize\" means To form crystals.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"crystallize\" 的意思是结晶。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q516",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"abacus\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"abacus\" 最接近的意思是：",
            "options": [
              "An old counting tool with beads on rods",
              "The capacity to accept delay without anger",
              "A small cupboard or room for keeping clothes",
              "The process of breaking apart"
            ],
            "optionsZh": [
              "算盘",
              "耐心",
              "壁橱",
              "瓦解"
            ],
            "correctAnswer": 0,
            "explanation": "\"abacus\" means An old counting tool with beads on rods. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"abacus\" 的意思是算盘。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q519",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The class spent ten minutes on _____ before moving on.\"",
            "questionZh": "选择最合适的单词补全句子：\"The class spent ten minutes on _____ before moving on.\"",
            "options": [
              "abacus",
              "patience",
              "closet",
              "disintegration"
            ],
            "optionsZh": [
              "算盘",
              "耐心",
              "壁橱",
              "瓦解"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"abacus\", which means An old counting tool with beads on rods. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"abacus\"，意思是算盘。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q520",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"stoicism\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"stoicism\" 最接近的意思是：",
            "options": [
              "Endurance of pain without complaint",
              "Rule by a despot.” narrows the meaning.",
              "The sister of your father or mother, or your uncle's wife",
              "Maker of silver objects.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "斯多葛主义",
              "专制统治",
              "姑姑",
              "银器的制造者"
            ],
            "correctAnswer": 0,
            "explanation": "\"stoicism\" means Endurance of pain without complaint. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"stoicism\" 的意思是斯多葛主义。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q523",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ teaches resilience.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ teaches resilience.\"",
            "options": [
              "stoicism",
              "despotism",
              "aunt",
              "silversmith"
            ],
            "optionsZh": [
              "斯多葛主义",
              "专制统治",
              "姑姑",
              "银器的制造者"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"stoicism\", which means Endurance of pain without complaint. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"stoicism\"，意思是斯多葛主义。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q524",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"theology\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"theology\" 最接近的意思是：",
            "options": [
              "A finger or toe, or one of the numerals 0 to 9",
              "A person competing in a contest",
              "The study of God and religion",
              "A range of colors used by an artist"
            ],
            "optionsZh": [
              "数字",
              "参赛者",
              "神学",
              "调色板"
            ],
            "correctAnswer": 2,
            "explanation": "\"theology\" means The study of God and religion. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"theology\" 的意思是神学。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q527",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ explores divinity.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ explores divinity.\"",
            "options": [
              "digit",
              "contestant",
              "theology",
              "palette"
            ],
            "optionsZh": [
              "数字",
              "参赛者",
              "神学",
              "调色板"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"theology\", which means The study of God and religion. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"theology\"，意思是神学。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q528",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"reengineering\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"reengineering\" 最接近的意思是：",
            "options": [
              "The dim light of early evening",
              "The redesign of business processes for greater efficiency",
              "A person who seeks mystical truth",
              "The act of looking after someone or something and being careful"
            ],
            "optionsZh": [
              "黄昏",
              "为提高效率而重新设计业务流程",
              "神秘主义者",
              "关心"
            ],
            "correctAnswer": 1,
            "explanation": "\"reengineering\" means The redesign of business processes for greater efficiency. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"reengineering\" 的意思是为提高效率而重新设计业务流程。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q531",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ the supply chain cut delivery times in half.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ the supply chain cut delivery times in half.\"",
            "options": [
              "gloaming",
              "reengineering",
              "mystic",
              "care"
            ],
            "optionsZh": [
              "黄昏",
              "为提高效率而重新设计业务流程",
              "神秘主义者",
              "关心"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"reengineering\", which means The redesign of business processes for greater efficiency. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"reengineering\"，意思是为提高效率而重新设计业务流程。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q532",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"exposure\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"exposure\" 最接近的意思是：",
            "options": [
              "A significant event or achievement in a project",
              "Practical knowledge or skill in a particular field",
              "The amount of light reaching film",
              "The quality of being selfless"
            ],
            "optionsZh": [
              "项目中的重大事件或成就",
              "某一领域的实践知识或技能",
              "曝光",
              "无私"
            ],
            "correctAnswer": 2,
            "explanation": "\"exposure\" means The amount of light reaching film. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"exposure\" 的意思是曝光。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q535",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The long _____ captured the stars.\"",
            "questionZh": "选择最合适的单词补全句子：\"The long _____ captured the stars.\"",
            "options": [
              "milestone",
              "know-how",
              "exposure",
              "selflessness"
            ],
            "optionsZh": [
              "项目中的重大事件或成就",
              "某一领域的实践知识或技能",
              "曝光",
              "无私"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"exposure\", which means The amount of light reaching film. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"exposure\"，意思是曝光。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q536",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"labyrinth\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"labyrinth\" 最接近的意思是：",
            "options": [
              "Molten rock from volcano.” is worth reading twice for the context.",
              "A formal statement given in court",
              "A complicated maze of paths",
              "An area.”."
            ],
            "optionsZh": [
              "熔岩",
              "证词",
              "迷宫",
              "地区"
            ],
            "correctAnswer": 2,
            "explanation": "\"labyrinth\" means A complicated maze of paths. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"labyrinth\" 的意思是迷宫。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q539",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The paragraph uses _____ to introduce the main idea.\"",
            "questionZh": "选择最合适的单词补全句子：\"The paragraph uses _____ to introduce the main idea.\"",
            "options": [
              "lava",
              "testimony",
              "labyrinth",
              "region"
            ],
            "optionsZh": [
              "熔岩",
              "证词",
              "迷宫",
              "地区"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"labyrinth\", which means A complicated maze of paths. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"labyrinth\"，意思是迷宫。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q540",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"SAML\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"SAML\" 最接近的意思是：",
            "options": [
              "Expenses not directly tied to producing goods",
              "The mixture of gases we breathe",
              "Security assertion markup language",
              "The act of redeeming.”."
            ],
            "optionsZh": [
              "与生产商品没有直接关系的费用",
              "空气",
              "安全断言标记语言",
              "救赎"
            ],
            "correctAnswer": 2,
            "explanation": "\"SAML\" means Security assertion markup language. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"SAML\" 的意思是安全断言标记语言。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q543",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ enables federated authentication.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ enables federated authentication.\"",
            "options": [
              "overhead",
              "air",
              "SAML",
              "redemption"
            ],
            "optionsZh": [
              "与生产商品没有直接关系的费用",
              "空气",
              "安全断言标记语言",
              "救赎"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"SAML\", which means Security assertion markup language. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"SAML\"，意思是安全断言标记语言。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q544",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"liaise\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"liaise\" 最接近的意思是：",
            "options": [
              "Eat, drink, or use up.” narrows the meaning.",
              "To return means to come or go back, especially when someone makes a deliberate choice in a particular situatio",
              "To communicate and cooperate between groups",
              "Become involved to change a situation"
            ],
            "optionsZh": [
              "消费",
              "返回",
              "在团体之间进行沟通和合作",
              "干预"
            ],
            "correctAnswer": 2,
            "explanation": "\"liaise\" means To communicate and cooperate between groups. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"liaise\" 的意思是在团体之间进行沟通和合作。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q547",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"erode\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"erode\" 最接近的意思是：",
            "options": [
              "To serve means to provide food or help, especially when someone makes a deliberate choice in a particular situ",
              "Explain or make something clear by examples",
              "To wear away gradually.”.",
              "To question after a completed operation"
            ],
            "optionsZh": [
              "服务",
              "说明",
              "侵蚀",
              "在完成行动后询问"
            ],
            "correctAnswer": 2,
            "explanation": "\"erode\" means To wear away gradually.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"erode\" 的意思是侵蚀。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q550",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"deforestation\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"deforestation\" 最接近的意思是：",
            "options": [
              "A tall structure.",
              "Something given to the winner of a competition",
              "Clearing of forests.”.",
              "A tool used for shaving hair"
            ],
            "optionsZh": [
              "塔",
              "奖品",
              "森林的砍伐",
              "剃须刀"
            ],
            "correctAnswer": 2,
            "explanation": "\"deforestation\" means Clearing of forests.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"deforestation\" 的意思是森林的砍伐。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q553",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ accelerates climate change.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ accelerates climate change.\"",
            "options": [
              "tower",
              "prize",
              "deforestation",
              "razor"
            ],
            "optionsZh": [
              "塔",
              "奖品",
              "森林的砍伐",
              "剃须刀"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"deforestation\", which means Clearing of forests.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"deforestation\"，意思是森林的砍伐。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q554",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"spirituality\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"spirituality\" 最接近的意思是：",
            "options": [
              "The quality of being spiritual",
              "Traditional beliefs and stories",
              "The power of thinking logically",
              "Legal principle preventing denial of facts"
            ],
            "optionsZh": [
              "灵性",
              "民俗",
              "理性",
              "阻止否认事实的法律原则"
            ],
            "correctAnswer": 0,
            "explanation": "\"spirituality\" means The quality of being spiritual. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"spirituality\" 的意思是灵性。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q557",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ transcends dogma.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ transcends dogma.\"",
            "options": [
              "spirituality",
              "folklore",
              "reason",
              "estoppel"
            ],
            "optionsZh": [
              "灵性",
              "民俗",
              "理性",
              "阻止否认事实的法律原则"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"spirituality\", which means The quality of being spiritual. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"spirituality\"，意思是灵性。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q558",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"craftsman\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"craftsman\" 最接近的意思是：",
            "options": [
              "A skilled worker.” shows how it is used in a complete sentence.",
              "Distributed version control system",
              "A person who travels regularly to work",
              "Forming objects by pouring material"
            ],
            "optionsZh": [
              "工匠",
              "分布式版本控制系统",
              "通勤者",
              "通过浇注材料形成物体"
            ],
            "correctAnswer": 0,
            "explanation": "\"craftsman\" means A skilled worker.” shows how it is used in a complete sentence.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"craftsman\" 的意思是工匠。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q561",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ shaped wood.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ shaped wood.\"",
            "options": [
              "craftsman",
              "Git",
              "commuter",
              "casting"
            ],
            "optionsZh": [
              "工匠",
              "分布式版本控制系统",
              "通勤者",
              "通过浇注材料形成物体"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"craftsman\", which means A skilled worker.” shows how it is used in a complete sentence.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"craftsman\"，意思是工匠。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q562",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"archaeological\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"archaeological\" 最接近的意思是：",
            "options": [
              "Close in distance.” is worth reading twice for the context.",
              "Relating to archaeology.”.",
              "Spread across multiple products, markets, or investments",
              "A production strategy minimizing inventory holding"
            ],
            "optionsZh": [
              "近的",
              "考古学的",
              "分散在多种产品、市场或投资中的",
              "最小化库存的生产策略"
            ],
            "correctAnswer": 1,
            "explanation": "\"archaeological\" means Relating to archaeology.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"archaeological\" 的意思是考古学的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q565",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"It was an _____ site.\"",
            "questionZh": "选择最合适的单词补全句子：\"It was an _____ site.\"",
            "options": [
              "near",
              "archaeological",
              "diversified",
              "just-in-time"
            ],
            "optionsZh": [
              "近的",
              "考古学的",
              "分散在多种产品、市场或投资中的",
              "最小化库存的生产策略"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"archaeological\", which means Relating to archaeology.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"archaeological\"，意思是考古学的。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q566",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"simulation\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"simulation\" 最接近的意思是：",
            "options": [
              "Imitation of a process.”.",
              "A set of written questions used to collect information",
              "The main title of a news story",
              "The action of describing or portraying something precisely"
            ],
            "optionsZh": [
              "对过程的模拟",
              "问卷",
              "标题",
              "描述"
            ],
            "correctAnswer": 0,
            "explanation": "\"simulation\" means Imitation of a process.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"simulation\" 的意思是对过程的模拟。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q569",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ predicted system behavior.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ predicted system behavior.\"",
            "options": [
              "simulation",
              "questionnaire",
              "headline",
              "delineation"
            ],
            "optionsZh": [
              "对过程的模拟",
              "问卷",
              "标题",
              "描述"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence needs \"simulation\", which means Imitation of a process.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"simulation\"，意思是对过程的模拟。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q570",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"pursue\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"pursue\" 最接近的意思是：",
            "options": [
              "To meet someone or experience something, often unexpectedly It describes a common action that people perform i",
              "Follow or try to achieve something over time",
              "To rid means to remove something unwanted, especially when someone makes a deliberate choice in a particular s",
              "Set up on a permanent basis"
            ],
            "optionsZh": [
              "遇到",
              "追求",
              "摆脱",
              "建立"
            ],
            "correctAnswer": 1,
            "explanation": "\"pursue\" means Follow or try to achieve something over time. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"pursue\" 的意思是追求。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q573",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"She decided to _____ a career in law.\"",
            "questionZh": "选择最合适的单词补全句子：\"She decided to _____ a career in law.\"",
            "options": [
              "encounter",
              "pursue",
              "rid",
              "establish"
            ],
            "optionsZh": [
              "遇到",
              "追求",
              "摆脱",
              "建立"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"pursue\", which means Follow or try to achieve something over time. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"pursue\"，意思是追求。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q574",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"allele\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"allele\" 最接近的意思是：",
            "options": [
              "A determined attempt.” clarify which sense is meant.",
              "Person performing in film",
              "A variant of a gene.”.",
              "The act of setting free.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "努力",
              "电影演员",
              "等位基因",
              "解放"
            ],
            "correctAnswer": 2,
            "explanation": "\"allele\" means A variant of a gene.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"allele\" 的意思是等位基因。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q577",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Each _____ codes for a trait.\"",
            "questionZh": "选择最合适的单词补全句子：\"Each _____ codes for a trait.\"",
            "options": [
              "effort",
              "actor",
              "allele",
              "liberation"
            ],
            "optionsZh": [
              "努力",
              "电影演员",
              "等位基因",
              "解放"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"allele\", which means A variant of a gene.”.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"allele\"，意思是等位基因。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q578",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"fraud\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"fraud\" 最接近的意思是：",
            "options": [
              "A presentation of an idea to persuade others",
              "Content security policy header",
              "Disease or enlargement of lymph nodes",
              "Deliberate deception.” narrows the meaning."
            ],
            "optionsZh": [
              "推介",
              "内容安全策略标头",
              "淋巴结疾病或肿大",
              "蓄意欺骗"
            ],
            "correctAnswer": 3,
            "explanation": "\"fraud\" means Deliberate deception.” narrows the meaning.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"fraud\" 的意思是蓄意欺骗。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q581",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ in research triggers investigations.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ in research triggers investigations.\"",
            "options": [
              "pitch",
              "CSP",
              "adenopathy",
              "fraud"
            ],
            "optionsZh": [
              "推介",
              "内容安全策略标头",
              "淋巴结疾病或肿大",
              "蓄意欺骗"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence needs \"fraud\", which means Deliberate deception.” narrows the meaning.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"fraud\"，意思是蓄意欺骗。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q582",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"canon\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"canon\" 最接近的意思是：",
            "options": [
              "Shaping molten glass by blowing",
              "A microscopic organism.”.",
              "A collection of sacred texts",
              "Imaging using ultrasound waves"
            ],
            "optionsZh": [
              "通过吹制塑造熔融玻璃",
              "微生物",
              "正典",
              "使用超声波的成像"
            ],
            "correctAnswer": 2,
            "explanation": "\"canon\" means A collection of sacred texts. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"canon\" 的意思是正典。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q585",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ was established.\"",
            "questionZh": "选择最合适的单词补全句子：\"The _____ was established.\"",
            "options": [
              "glassblowing",
              "microorganism",
              "canon",
              "ultrasonography"
            ],
            "optionsZh": [
              "通过吹制塑造熔融玻璃",
              "微生物",
              "正典",
              "使用超声波的成像"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"canon\", which means A collection of sacred texts. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"canon\"，意思是正典。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q586",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"exclusion\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"exclusion\" 最接近的意思是：",
            "options": [
              "Something inherited from the past",
              "The act of excluding.” is worth reading twice for the context.",
              "A repeated section of a song",
              "A philosophy emphasizing reality"
            ],
            "optionsZh": [
              "遗产",
              "排斥",
              "副歌",
              "现实主义"
            ],
            "correctAnswer": 1,
            "explanation": "\"exclusion\" means The act of excluding.” is worth reading twice for the context.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"exclusion\" 的意思是排斥。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q589",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ hurts societies.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ hurts societies.\"",
            "options": [
              "legacy",
              "exclusion",
              "chorus",
              "realism"
            ],
            "optionsZh": [
              "遗产",
              "排斥",
              "副歌",
              "现实主义"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence needs \"exclusion\", which means The act of excluding.” is worth reading twice for the context.. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"exclusion\"，意思是排斥。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q590",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"cross-sectional\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"cross-sectional\" 最接近的意思是：",
            "options": [
              "Eligible describes someone or something that is qualified to do something, and it is used when a quality needs",
              "Based on democracy.”.",
              "Observing data at a single point in time",
              "Done by one side only.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "合格的",
              "民主的",
              "横截面的",
              "仅由一方完成"
            ],
            "correctAnswer": 2,
            "explanation": "\"cross-sectional\" means Observing data at a single point in time. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"cross-sectional\" 的意思是横截面的。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q593",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A _____ study captures a snapshot.\"",
            "questionZh": "选择最合适的单词补全句子：\"A _____ study captures a snapshot.\"",
            "options": [
              "eligible",
              "democratic",
              "cross-sectional",
              "unilateral"
            ],
            "optionsZh": [
              "合格的",
              "民主的",
              "横截面的",
              "仅由一方完成"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"cross-sectional\", which means Observing data at a single point in time. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"cross-sectional\"，意思是横截面的。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q594",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"ETL\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"ETL\" 最接近的意思是：",
            "options": [
              "A feeling of shock and disappointment",
              "Practice of focused attention",
              "Extract, transform, and load process",
              "A learned person.”."
            ],
            "optionsZh": [
              "惊愕",
              "专注注意力的练习",
              "提取、转换和加载过程",
              "学者"
            ],
            "correctAnswer": 2,
            "explanation": "\"ETL\" means Extract, transform, and load process. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"ETL\" 的意思是提取、转换和加载过程。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q597",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ pipelines prepare data for analysis.\"",
            "questionZh": "选择最合适的单词补全句子：\"_____ pipelines prepare data for analysis.\"",
            "options": [
              "dismay",
              "meditation",
              "ETL",
              "scholar"
            ],
            "optionsZh": [
              "惊愕",
              "专注注意力的练习",
              "提取、转换和加载过程",
              "学者"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence needs \"ETL\", which means Extract, transform, and load process. The other options do not fit the meaning of the sentence.",
            "explanationZh": "句子需要 \"ETL\"，意思是提取、转换和加载过程。其他选项不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q598",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"notation\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"notation\" 最接近的意思是：",
            "options": [
              "A general description without details",
              "Written system for music.”.",
              "A large salt water body.” shows how it is used in a complete sentence.",
              "A flower on a tree, or the period when trees flower"
            ],
            "optionsZh": [
              "概述",
              "记谱法",
              "海",
              "花"
            ],
            "correctAnswer": 1,
            "explanation": "\"notation\" means Written system for music.”.. The other options describe different ideas, and the memo context points to this meaning.",
            "explanationZh": "\"notation\" 的意思是记谱法。其他选项表达的是不同的概念，备忘录的语境指向这一含义。",
            "difficulty": "hard",
            "estimatedTime": 60
          }
        ]
      }
    ],
    "totalQuestions": 292,
    "estimatedHours": 6
  },
  {
    "id": "mega3-duolingo",
    "name": "Duolingo English Test Practice",
    "nameZh": "多邻国英语测试练习",
    "icon": "🦉",
    "color": "from-green-500 to-emerald-600",
    "description": "Vocabulary matching questions in the Duolingo English Test style",
    "descriptionZh": "多邻国英语测试风格的词汇匹配题",
    "sections": [
      {
        "id": "mega3-duolingo-section",
        "name": "Duolingo Mega Section",
        "nameZh": "多邻国英语测试练习专项",
        "description": "Mixed Duolingo practice",
        "descriptionZh": "Duolingo 综合练习",
        "timeLimit": 60,
        "passingScore": 93,
        "questions": [
          {
            "id": "mtp3-q002",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “学生”?",
            "questionZh": "哪个英语单词的意思是“学生”？",
            "options": [
              "robin",
              "absurdity",
              "student",
              "syllogism"
            ],
            "optionsZh": [
              "知更鸟",
              "荒谬",
              "学生",
              "三段论"
            ],
            "correctAnswer": 2,
            "explanation": "“学生” is the Chinese gloss of student, which means A person who is learning.” shows how it is used in a complete sentence.. The other words have different meanings.",
            "explanationZh": "“学生”是 student 的中文释义，意为学生。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q006",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “方便的”?",
            "questionZh": "哪个英语单词的意思是“方便的”？",
            "options": [
              "shrewd",
              "mature",
              "convenient",
              "eternal"
            ],
            "optionsZh": [
              "精明的",
              "成熟的",
              "方便的",
              "永恒的"
            ],
            "correctAnswer": 2,
            "explanation": "“方便的” is the Chinese gloss of convenient, which means Convenient describes someone or something that is easy and suitable, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“方便的”是 convenient 的中文释义，意为方便的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q010",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “公平的”?",
            "questionZh": "哪个英语单词的意思是“公平的”？",
            "options": [
              "autonomous",
              "fair",
              "raw",
              "fiscal"
            ],
            "optionsZh": [
              "自治的",
              "公平的",
              "生的",
              "财政的"
            ],
            "correctAnswer": 1,
            "explanation": "“公平的” is the Chinese gloss of fair, which means Fair describes someone or something that is treating people equally, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“公平的”是 fair 的中文释义，意为公平的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q014",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “东方”?",
            "questionZh": "哪个英语单词的意思是“东方”？",
            "options": [
              "dynamism",
              "aromatherapy",
              "east",
              "industry"
            ],
            "optionsZh": [
              "活力",
              "使用精油的治疗",
              "东方",
              "经济或商业活动的特定分支"
            ],
            "correctAnswer": 2,
            "explanation": "“东方” is the Chinese gloss of east, which means The direction where the sun rises. The other words have different meanings.",
            "explanationZh": "“东方”是 east 的中文释义，意为东方。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q018",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “挑战”?",
            "questionZh": "哪个英语单词的意思是“挑战”？",
            "options": [
              "challenge",
              "teapot",
              "theatre",
              "accidents"
            ],
            "optionsZh": [
              "挑战",
              "茶壶",
              "剧院",
              "事故"
            ],
            "correctAnswer": 0,
            "explanation": "“挑战” is the Chinese gloss of challenge, which means A task or situation that tests ability. The other words have different meanings.",
            "explanationZh": "“挑战”是 challenge 的中文释义，意为挑战。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q022",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “绿色”?",
            "questionZh": "哪个英语单词的意思是“绿色”？",
            "options": [
              "amoral",
              "frustrated",
              "green",
              "thirsty"
            ],
            "optionsZh": [
              "非道德的",
              "沮丧的",
              "绿色",
              "口渴的"
            ],
            "correctAnswer": 2,
            "explanation": "“绿色” is the Chinese gloss of green, which means The color of grass.. The other words have different meanings.",
            "explanationZh": "“绿色”是 green 的中文释义，意为绿色。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q026",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “吹嘘”?",
            "questionZh": "哪个英语单词的意思是“吹嘘”？",
            "options": [
              "boast",
              "inherit",
              "impugn",
              "survive"
            ],
            "optionsZh": [
              "吹嘘",
              "继承",
              "质疑真实性或诚实性",
              "生存"
            ],
            "correctAnswer": 0,
            "explanation": "“吹嘘” is the Chinese gloss of boast, which means To boast means to talk proudly about oneself, especially when someone makes a deliberate choice in a particular situation.. The other words have different meanings.",
            "explanationZh": "“吹嘘”是 boast 的中文释义，意为吹嘘。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q030",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “感觉”?",
            "questionZh": "哪个英语单词的意思是“感觉”？",
            "options": [
              "parent",
              "feeling",
              "marketplace",
              "prudence"
            ],
            "optionsZh": [
              "父母",
              "感觉",
              "买卖双方见面的物理或虚拟空间",
              "谨慎"
            ],
            "correctAnswer": 1,
            "explanation": "“感觉” is the Chinese gloss of feeling, which means An emotional state.” narrows the meaning.. The other words have different meanings.",
            "explanationZh": "“感觉”是 feeling 的中文释义，意为感觉。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q034",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “怎么”?",
            "questionZh": "哪个英语单词的意思是“怎么”？",
            "options": [
              "afterwards",
              "rarely",
              "exactly",
              "how"
            ],
            "optionsZh": [
              "后来",
              "很少",
              "确切地",
              "怎么"
            ],
            "correctAnswer": 3,
            "explanation": "“怎么” is the Chinese gloss of how, which means In what way.. The other words have different meanings.",
            "explanationZh": "“怎么”是 how 的中文释义，意为怎么。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q038",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “香气”?",
            "questionZh": "哪个英语单词的意思是“香气”？",
            "options": [
              "canvas",
              "boat",
              "tyrant",
              "aroma"
            ],
            "optionsZh": [
              "画布",
              "船",
              "暴君",
              "香气"
            ],
            "correctAnswer": 3,
            "explanation": "“香气” is the Chinese gloss of aroma, which means A pleasant strong smell.”.. The other words have different meanings.",
            "explanationZh": "“香气”是 aroma 的中文释义，意为香气。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q042",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “颜色”?",
            "questionZh": "哪个英语单词的意思是“颜色”？",
            "options": [
              "falsity",
              "badge",
              "carpet",
              "colour"
            ],
            "optionsZh": [
              "虚假",
              "徽章",
              "地毯",
              "颜色"
            ],
            "correctAnswer": 3,
            "explanation": "“颜色” is the Chinese gloss of colour, which means The quality of light that makes things look red, blue or green. The other words have different meanings.",
            "explanationZh": "“颜色”是 colour 的中文释义，意为颜色。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q046",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “耐心”?",
            "questionZh": "哪个英语单词的意思是“耐心”？",
            "options": [
              "patience",
              "negotiating",
              "appearance",
              "breadth"
            ],
            "optionsZh": [
              "耐心",
              "讨论条款以达成协议",
              "外貌",
              "宽度"
            ],
            "correctAnswer": 0,
            "explanation": "“耐心” is the Chinese gloss of patience, which means The capacity to accept delay without anger. The other words have different meanings.",
            "explanationZh": "“耐心”是 patience 的中文释义，意为耐心。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q050",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “事实”?",
            "questionZh": "哪个英语单词的意思是“事实”？",
            "options": [
              "hegemony",
              "fact",
              "snack",
              "discharge"
            ],
            "optionsZh": [
              "霸权",
              "事实",
              "点心，小吃",
              "出院"
            ],
            "correctAnswer": 1,
            "explanation": "“事实” is the Chinese gloss of fact, which means Something that is true and can be checked. The other words have different meanings.",
            "explanationZh": "“事实”是 fact 的中文释义，意为事实。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q054",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “帽子”?",
            "questionZh": "哪个英语单词的意思是“帽子”？",
            "options": [
              "corporation",
              "cap",
              "figure",
              "heredity"
            ],
            "optionsZh": [
              "被视为法律实体的大公司",
              "帽子",
              "数字",
              "遗传"
            ],
            "correctAnswer": 1,
            "explanation": "“帽子” is the Chinese gloss of cap, which means A soft covering for the head with no brim or with a short front part. The other words have different meanings.",
            "explanationZh": "“帽子”是 cap 的中文释义，意为帽子。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q058",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “敦促”?",
            "questionZh": "哪个英语单词的意思是“敦促”？",
            "options": [
              "urge",
              "steal",
              "sing",
              "crackle"
            ],
            "optionsZh": [
              "敦促",
              "偷",
              "唱",
              "噼啪作响"
            ],
            "correctAnswer": 0,
            "explanation": "“敦促” is the Chinese gloss of urge, which means To urge means to strongly encourage someone, especially when someone makes a deliberate choice in a particular situation.. The other words have different meanings.",
            "explanationZh": "“敦促”是 urge 的中文释义，意为敦促。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q062",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “快的”?",
            "questionZh": "哪个英语单词的意思是“快的”？",
            "options": [
              "satirical",
              "fast",
              "delicate",
              "ethical"
            ],
            "optionsZh": [
              "讽刺的",
              "快的",
              "易碎的，精致的",
              "道德的"
            ],
            "correctAnswer": 1,
            "explanation": "“快的” is the Chinese gloss of fast, which means Fast describes someone or something that is moving at high speed, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“快的”是 fast 的中文释义，意为快的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q066",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “三明治”?",
            "questionZh": "哪个英语单词的意思是“三明治”？",
            "options": [
              "genomics",
              "decryption",
              "sandwich",
              "exclusion"
            ],
            "optionsZh": [
              "基因组学",
              "将代码转换回数据",
              "三明治",
              "排斥"
            ],
            "correctAnswer": 2,
            "explanation": "“三明治” is the Chinese gloss of sandwich, which means Two pieces of bread with food between them. The other words have different meanings.",
            "explanationZh": "“三明治”是 sandwich 的中文释义，意为三明治。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q070",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “对物理世界的系统研究”?",
            "questionZh": "哪个英语单词的意思是“对物理世界的系统研究”？",
            "options": [
              "engineer",
              "biochemistry",
              "aide",
              "science"
            ],
            "optionsZh": [
              "工程师",
              "生物的化学",
              "助手",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 3,
            "explanation": "“对物理世界的系统研究” is the Chinese gloss of science, which means Systematic study of the physical world. The other words have different meanings.",
            "explanationZh": "“对物理世界的系统研究”是 science 的中文释义，意为对物理世界的系统研究。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q074",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “瑕疵”?",
            "questionZh": "哪个英语单词的意思是“瑕疵”？",
            "options": [
              "renaissance",
              "blemish",
              "COPD",
              "embassy"
            ],
            "optionsZh": [
              "文艺复兴",
              "瑕疵",
              "慢性阻塞性肺疾病",
              "大使馆"
            ],
            "correctAnswer": 1,
            "explanation": "“瑕疵” is the Chinese gloss of blemish, which means A small mark that spoils the appearance of something. The other words have different meanings.",
            "explanationZh": "“瑕疵”是 blemish 的中文释义，意为瑕疵。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q078",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “老师”?",
            "questionZh": "哪个英语单词的意思是“老师”？",
            "options": [
              "conspirator",
              "winter",
              "taxation",
              "teacher"
            ],
            "optionsZh": [
              "阴谋者",
              "冬天",
              "征税",
              "老师"
            ],
            "correctAnswer": 3,
            "explanation": "“老师” is the Chinese gloss of teacher, which means A person who teaches.” narrows the meaning.. The other words have different meanings.",
            "explanationZh": "“老师”是 teacher 的中文释义，意为老师。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q082",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “妻子”?",
            "questionZh": "哪个英语单词的意思是“妻子”？",
            "options": [
              "umbrage",
              "constitution",
              "wife",
              "concern"
            ],
            "optionsZh": [
              "不满",
              "一个国家的基本法律",
              "妻子",
              "关心"
            ],
            "correctAnswer": 2,
            "explanation": "“妻子” is the Chinese gloss of wife, which means The woman a man is married to. The other words have different meanings.",
            "explanationZh": "“妻子”是 wife 的中文释义，意为妻子。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q086",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “区域”?",
            "questionZh": "哪个英语单词的意思是“区域”？",
            "options": [
              "tooth",
              "zone",
              "congestion",
              "elegy"
            ],
            "optionsZh": [
              "牙齿",
              "区域",
              "拥堵",
              "挽歌"
            ],
            "correctAnswer": 1,
            "explanation": "“区域” is the Chinese gloss of zone, which means An area with a particular purpose or character. The other words have different meanings.",
            "explanationZh": "“区域”是 zone 的中文释义，意为区域。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q090",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “冷淡的”?",
            "questionZh": "哪个英语单词的意思是“冷淡的”？",
            "options": [
              "legendary",
              "sensible",
              "aloof",
              "flimsy"
            ],
            "optionsZh": [
              "传奇的",
              "明智的",
              "冷淡的",
              "脆弱的"
            ],
            "correctAnswer": 2,
            "explanation": "“冷淡的” is the Chinese gloss of aloof, which means Aloof describes someone or something that is distant and unfriendly, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“冷淡的”是 aloof 的中文释义，意为冷淡的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q094",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “标准”?",
            "questionZh": "哪个英语单词的意思是“标准”？",
            "options": [
              "midwife",
              "infinity",
              "standard",
              "insomnia"
            ],
            "optionsZh": [
              "协助分娩的人",
              "无限",
              "标准",
              "难以入睡"
            ],
            "correctAnswer": 2,
            "explanation": "“标准” is the Chinese gloss of standard, which means A level of quality that is accepted. The other words have different meanings.",
            "explanationZh": "“标准”是 standard 的中文释义，意为标准。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q098",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “薄片”?",
            "questionZh": "哪个英语单词的意思是“薄片”？",
            "options": [
              "invoice",
              "deterrent",
              "sheet",
              "conservation"
            ],
            "optionsZh": [
              "列出所提供商品或服务及应付账款的账单",
              "deterrent",
              "薄片",
              "保护"
            ],
            "correctAnswer": 2,
            "explanation": "“薄片” is the Chinese gloss of sheet, which means A large thin piece of cloth, paper or metal. The other words have different meanings.",
            "explanationZh": "“薄片”是 sheet 的中文释义，意为薄片。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q102",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “极冷的”?",
            "questionZh": "哪个英语单词的意思是“极冷的”？",
            "options": [
              "monetary",
              "chronological",
              "trustworthy",
              "freezing"
            ],
            "optionsZh": [
              "货币的",
              "按时间顺序的",
              "值得信赖的",
              "极冷的"
            ],
            "correctAnswer": 3,
            "explanation": "“极冷的” is the Chinese gloss of freezing, which means Extremely cold.” clarify which sense is meant.. The other words have different meanings.",
            "explanationZh": "“极冷的”是 freezing 的中文释义，意为极冷的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q106",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “自动装置”?",
            "questionZh": "哪个英语单词的意思是“自动装置”？",
            "options": [
              "freemium",
              "hygiene",
              "automat",
              "cholecystitis"
            ],
            "optionsZh": [
              "免费提供基本服务并收费提供高级服务的商业模式",
              "保持健康的做法",
              "自动装置",
              "胆囊炎"
            ],
            "correctAnswer": 2,
            "explanation": "“自动装置” is the Chinese gloss of automat, which means A machine that serves food or works automatically. The other words have different meanings.",
            "explanationZh": "“自动装置”是 automat 的中文释义，意为自动装置。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q110",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “分类”?",
            "questionZh": "哪个英语单词的意思是“分类”？",
            "options": [
              "consist",
              "expose",
              "hinder",
              "sort"
            ],
            "optionsZh": [
              "由...组成",
              "暴露",
              "阻碍",
              "分类"
            ],
            "correctAnswer": 3,
            "explanation": "“分类” is the Chinese gloss of sort, which means To sort means to arrange things into groups, especially when someone makes a deliberate choice in a particular situation.. The other words have different meanings.",
            "explanationZh": "“分类”是 sort 的中文释义，意为分类。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q114",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “汽车”?",
            "questionZh": "哪个英语单词的意思是“汽车”？",
            "options": [
              "arthritis",
              "team",
              "ticket",
              "car"
            ],
            "optionsZh": [
              "关节炎",
              "为共同目标一起工作的一群人",
              "票",
              "汽车"
            ],
            "correctAnswer": 3,
            "explanation": "“汽车” is the Chinese gloss of car, which means A road vehicle with an engine. The other words have different meanings.",
            "explanationZh": "“汽车”是 car 的中文释义，意为汽车。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q118",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “总的”?",
            "questionZh": "哪个英语单词的意思是“总的”？",
            "options": [
              "unique",
              "fledgling",
              "drastic",
              "total"
            ],
            "optionsZh": [
              "独特的",
              "初出茅庐的",
              "激烈的",
              "总的"
            ],
            "correctAnswer": 3,
            "explanation": "“总的” is the Chinese gloss of total, which means Total describes someone or something that is including everything, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“总的”是 total 的中文释义，意为总的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q122",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “奋斗”?",
            "questionZh": "哪个英语单词的意思是“奋斗”？",
            "options": [
              "struggle",
              "drift",
              "attempt",
              "crawl"
            ],
            "optionsZh": [
              "奋斗",
              "漂流",
              "尝试",
              "爬行"
            ],
            "correctAnswer": 0,
            "explanation": "“奋斗” is the Chinese gloss of struggle, which means To struggle means to try hard against difficulty, especially when someone makes a deliberate choice in a particular situation.. The other words have different meanings.",
            "explanationZh": "“奋斗”是 struggle 的中文释义，意为奋斗。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q126",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “丰富”?",
            "questionZh": "哪个英语单词的意思是“丰富”？",
            "options": [
              "identity",
              "overfitting",
              "abundance",
              "cave"
            ],
            "optionsZh": [
              "身份",
              "模型在训练数据上表现好但在新数据上表现差",
              "丰富",
              "洞穴"
            ],
            "correctAnswer": 2,
            "explanation": "“丰富” is the Chinese gloss of abundance, which means A very large quantity of something. The other words have different meanings.",
            "explanationZh": "“丰富”是 abundance 的中文释义，意为丰富。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q130",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “骑”?",
            "questionZh": "哪个英语单词的意思是“骑”？",
            "options": [
              "row",
              "ride",
              "sneeze",
              "drain"
            ],
            "optionsZh": [
              "划船",
              "骑",
              "打喷嚏",
              "排干"
            ],
            "correctAnswer": 1,
            "explanation": "“骑” is the Chinese gloss of ride, which means To ride means to sit on and control a vehicle, especially when someone makes a deliberate choice in a particular situation.. The other words have different meanings.",
            "explanationZh": "“骑”是 ride 的中文释义，意为骑。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q134",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “米饭”?",
            "questionZh": "哪个英语单词的意思是“米饭”？",
            "options": [
              "board",
              "compilation",
              "rice",
              "narrative"
            ],
            "optionsZh": [
              "木板",
              "将源代码转换为可执行代码",
              "米饭",
              "叙事"
            ],
            "correctAnswer": 2,
            "explanation": "“米饭” is the Chinese gloss of rice, which means A grain food.”.. The other words have different meanings.",
            "explanationZh": "“米饭”是 rice 的中文释义，意为米饭。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q138",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “容易的”?",
            "questionZh": "哪个英语单词的意思是“容易的”？",
            "options": [
              "predominant",
              "easy",
              "eventual",
              "double"
            ],
            "optionsZh": [
              "主要的",
              "容易的",
              "最终的",
              "两倍的"
            ],
            "correctAnswer": 1,
            "explanation": "“容易的” is the Chinese gloss of easy, which means Easy describes someone or something that is not hard to do, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“容易的”是 easy 的中文释义，意为容易的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q142",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “哪里”?",
            "questionZh": "哪个英语单词的意思是“哪里”？",
            "options": [
              "why",
              "down",
              "where",
              "keenly"
            ],
            "optionsZh": [
              "为什么",
              "向下",
              "哪里",
              "敏锐地"
            ],
            "correctAnswer": 2,
            "explanation": "“哪里” is the Chinese gloss of where, which means In what place.. The other words have different meanings.",
            "explanationZh": "“哪里”是 where 的中文释义，意为哪里。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q146",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “中心”?",
            "questionZh": "哪个英语单词的意思是“中心”？",
            "options": [
              "taphonomy",
              "client",
              "center",
              "mirror"
            ],
            "optionsZh": [
              "埋藏学",
              "使用专业服务的个人或公司",
              "中心",
              "镜子"
            ],
            "correctAnswer": 2,
            "explanation": "“中心” is the Chinese gloss of center, which means The middle point or part of something, or a place where activities happen. The other words have different meanings.",
            "explanationZh": "“中心”是 center 的中文释义，意为中心。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q150",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “午夜”?",
            "questionZh": "哪个英语单词的意思是“午夜”？",
            "options": [
              "broker",
              "mist",
              "depravity",
              "midnight"
            ],
            "optionsZh": [
              "经纪人",
              "薄雾",
              "堕落",
              "午夜"
            ],
            "correctAnswer": 3,
            "explanation": "“午夜” is the Chinese gloss of midnight, which means Twelve o'clock at night.”.. The other words have different meanings.",
            "explanationZh": "“午夜”是 midnight 的中文释义，意为午夜。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q154",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “黄色”?",
            "questionZh": "哪个英语单词的意思是“黄色”？",
            "options": [
              "willing",
              "glib",
              "auspicious",
              "yellow"
            ],
            "optionsZh": [
              "愿意的",
              "流利但不真诚的",
              "吉利的",
              "黄色"
            ],
            "correctAnswer": 3,
            "explanation": "“黄色” is the Chinese gloss of yellow, which means The color of the sun.” is worth reading twice for the context.. The other words have different meanings.",
            "explanationZh": "“黄色”是 yellow 的中文释义，意为黄色。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q158",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “口袋”?",
            "questionZh": "哪个英语单词的意思是“口袋”？",
            "options": [
              "predator",
              "pocket",
              "destination",
              "oath"
            ],
            "optionsZh": [
              "捕食者",
              "口袋",
              "目的地",
              "誓言"
            ],
            "correctAnswer": 1,
            "explanation": "“口袋” is the Chinese gloss of pocket, which means A small bag sewn into clothing for carrying small objects. The other words have different meanings.",
            "explanationZh": "“口袋”是 pocket 的中文释义，意为口袋。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q162",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “心绞痛”?",
            "questionZh": "哪个英语单词的意思是“心绞痛”？",
            "options": [
              "bacteria",
              "angina",
              "kitten",
              "substitution"
            ],
            "optionsZh": [
              "单细胞微生物",
              "心绞痛",
              "小猫",
              "替代"
            ],
            "correctAnswer": 1,
            "explanation": "“心绞痛” is the Chinese gloss of angina, which means Chest pain caused by reduced blood flow to the heart. The other words have different meanings.",
            "explanationZh": "“心绞痛”是 angina 的中文释义，意为心绞痛。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q166",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “海关”?",
            "questionZh": "哪个英语单词的意思是“海关”？",
            "options": [
              "sausage",
              "customs",
              "amphibian",
              "dramatist"
            ],
            "optionsZh": [
              "香肠",
              "海关",
              "两栖动物",
              "戏剧家"
            ],
            "correctAnswer": 1,
            "explanation": "“海关” is the Chinese gloss of customs, which means The place at a border where bags are checked. The other words have different meanings.",
            "explanationZh": "“海关”是 customs 的中文释义，意为海关。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q170",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “猫”?",
            "questionZh": "哪个英语单词的意思是“猫”？",
            "options": [
              "prey",
              "cat",
              "consequence",
              "corticosteroid"
            ],
            "optionsZh": [
              "猎物",
              "猫",
              "后果",
              "皮质类固醇"
            ],
            "correctAnswer": 1,
            "explanation": "“猫” is the Chinese gloss of cat, which means A small furry pet.”.. The other words have different meanings.",
            "explanationZh": "“猫”是 cat 的中文释义，意为猫。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q174",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “扣环”?",
            "questionZh": "哪个英语单词的意思是“扣环”？",
            "options": [
              "dentist",
              "populism",
              "ontogeny",
              "buckle"
            ],
            "optionsZh": [
              "牙医",
              "民粹主义",
              "个体发育",
              "扣环"
            ],
            "correctAnswer": 3,
            "explanation": "“扣环” is the Chinese gloss of buckle, which means A metal fastener for a belt, or to bend under pressure. The other words have different meanings.",
            "explanationZh": "“扣环”是 buckle 的中文释义，意为扣环。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q178",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “添加剂”?",
            "questionZh": "哪个英语单词的意思是“添加剂”？",
            "options": [
              "fun",
              "accent",
              "contempt",
              "additive"
            ],
            "optionsZh": [
              "乐趣",
              "口音",
              "轻蔑",
              "添加剂"
            ],
            "correctAnswer": 3,
            "explanation": "“添加剂” is the Chinese gloss of additive, which means A substance added to food or other products. The other words have different meanings.",
            "explanationZh": "“添加剂”是 additive 的中文释义，意为添加剂。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q182",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “问题”?",
            "questionZh": "哪个英语单词的意思是“问题”？",
            "options": [
              "obstetrics",
              "planning",
              "kinship",
              "question"
            ],
            "optionsZh": [
              "怀孕和分娩期间的护理",
              "设定目标和概述行动的过程",
              "亲属关系",
              "问题"
            ],
            "correctAnswer": 3,
            "explanation": "“问题” is the Chinese gloss of question, which means A sentence or phrase asked to get information or an answer. The other words have different meanings.",
            "explanationZh": "“问题”是 question 的中文释义，意为问题。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q186",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “海外的”?",
            "questionZh": "哪个英语单词的意思是“海外的”？",
            "options": [
              "cordial",
              "overseas",
              "detrimental",
              "feudal"
            ],
            "optionsZh": [
              "热忱的",
              "海外的",
              "有害的",
              "封建的"
            ],
            "correctAnswer": 1,
            "explanation": "“海外的” is the Chinese gloss of overseas, which means Overseas describes someone or something that is in or from another country, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“海外的”是 overseas 的中文释义，意为海外的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q190",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “指导”?",
            "questionZh": "哪个英语单词的意思是“指导”？",
            "options": [
              "crush",
              "instruct",
              "distinguish",
              "miss"
            ],
            "optionsZh": [
              "压碎",
              "指导",
              "区分",
              "想念"
            ],
            "correctAnswer": 1,
            "explanation": "“指导” is the Chinese gloss of instruct, which means To instruct means to teach or direct someone, especially when someone makes a deliberate choice in a particular situation.. The other words have different meanings.",
            "explanationZh": "“指导”是 instruct 的中文释义，意为指导。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q194",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “眨眼”?",
            "questionZh": "哪个英语单词的意思是“眨眼”？",
            "options": [
              "expand",
              "accrue",
              "start",
              "blink"
            ],
            "optionsZh": [
              "扩大",
              "累积",
              "开始",
              "眨眼"
            ],
            "correctAnswer": 3,
            "explanation": "“眨眼” is the Chinese gloss of blink, which means Close and open the eyes quickly. The other words have different meanings.",
            "explanationZh": "“眨眼”是 blink 的中文释义，意为眨眼。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q198",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “十五”?",
            "questionZh": "哪个英语单词的意思是“十五”？",
            "options": [
              "fifteen",
              "second",
              "thousand",
              "one"
            ],
            "optionsZh": [
              "十五",
              "第二",
              "一千",
              "一"
            ],
            "correctAnswer": 0,
            "explanation": "“十五” is the Chinese gloss of fifteen, which means The word fifteen means the number 15, and speakers use it in context to express a particular idea clearly.. The other words have different meanings.",
            "explanationZh": "“十五”是 fifteen 的中文释义，意为十五。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q202",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “紧张”?",
            "questionZh": "哪个英语单词的意思是“紧张”？",
            "options": [
              "pitch",
              "narrative",
              "passion",
              "tension"
            ],
            "optionsZh": [
              "推介",
              "叙事",
              "热情",
              "紧张"
            ],
            "correctAnswer": 3,
            "explanation": "“紧张” is the Chinese gloss of tension, which means Nervous strain, or the feeling of a stretched rope. The other words have different meanings.",
            "explanationZh": "“紧张”是 tension 的中文释义，意为紧张。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q206",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “活着”?",
            "questionZh": "哪个英语单词的意思是“活着”？",
            "options": [
              "call",
              "live",
              "criticise",
              "alienate"
            ],
            "optionsZh": [
              "打电话",
              "活着",
              "批评",
              "疏远"
            ],
            "correctAnswer": 1,
            "explanation": "“活着” is the Chinese gloss of live, which means To be alive.” narrows the meaning.. The other words have different meanings.",
            "explanationZh": "“活着”是 live 的中文释义，意为活着。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q209",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “野生的”?",
            "questionZh": "哪个英语单词的意思是“野生的”？",
            "options": [
              "idyllic",
              "innocent",
              "salty",
              "wild"
            ],
            "optionsZh": [
              "田园诗般的",
              "无辜的",
              "咸的",
              "野生的"
            ],
            "correctAnswer": 3,
            "explanation": "“野生的” is the Chinese gloss of wild, which means Wild describes someone or something that is living in nature, not tame, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“野生的”是 wild 的中文释义，意为野生的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q213",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “惊奇的”?",
            "questionZh": "哪个英语单词的意思是“惊奇的”？",
            "options": [
              "didactic",
              "tidy",
              "merciless",
              "amazed"
            ],
            "optionsZh": [
              "旨在教导的",
              "整洁的",
              "残忍的",
              "惊奇的"
            ],
            "correctAnswer": 3,
            "explanation": "“惊奇的” is the Chinese gloss of amazed, which means Greatly surprised or impressed. The other words have different meanings.",
            "explanationZh": "“惊奇的”是 amazed 的中文释义，意为惊奇的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q217",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “优势”?",
            "questionZh": "哪个英语单词的意思是“优势”？",
            "options": [
              "advantage",
              "discipline",
              "deterrence",
              "illustration"
            ],
            "optionsZh": [
              "优势",
              "纪律",
              "通过回应威胁阻止攻击",
              "解释或装饰文本的艺术作品"
            ],
            "correctAnswer": 0,
            "explanation": "“优势” is the Chinese gloss of advantage, which means Something that puts you in a better position. The other words have different meanings.",
            "explanationZh": "“优势”是 advantage 的中文释义，意为优势。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q221",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “放弃”?",
            "questionZh": "哪个英语单词的意思是“放弃”？",
            "options": [
              "abandonment",
              "concealment",
              "elbow",
              "courage"
            ],
            "optionsZh": [
              "放弃",
              "隐藏",
              "肘",
              "勇气"
            ],
            "correctAnswer": 0,
            "explanation": "“放弃” is the Chinese gloss of abandonment, which means The act of leaving someone or something permanently. The other words have different meanings.",
            "explanationZh": "“放弃”是 abandonment 的中文释义，意为放弃。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q225",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “母鸡”?",
            "questionZh": "哪个英语单词的意思是“母鸡”？",
            "options": [
              "vacation",
              "crammer",
              "hen",
              "windfall"
            ],
            "optionsZh": [
              "假期",
              "突击备考者",
              "母鸡",
              "一笔巨额意外收入"
            ],
            "correctAnswer": 2,
            "explanation": "“母鸡” is the Chinese gloss of hen, which means An adult female chicken.”.. The other words have different meanings.",
            "explanationZh": "“母鸡”是 hen 的中文释义，意为母鸡。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q229",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “尴尬的”?",
            "questionZh": "哪个英语单词的意思是“尴尬的”？",
            "options": [
              "embarrassed",
              "straight",
              "worse",
              "genuine"
            ],
            "optionsZh": [
              "尴尬的",
              "直的",
              "更差的",
              "真诚的"
            ],
            "correctAnswer": 0,
            "explanation": "“尴尬的” is the Chinese gloss of embarrassed, which means Feeling awkward or ashamed. The other words have different meanings.",
            "explanationZh": "“尴尬的”是 embarrassed 的中文释义，意为尴尬的。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q233",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “每个”?",
            "questionZh": "哪个英语单词的意思是“每个”？",
            "options": [
              "few",
              "some",
              "every",
              "less"
            ],
            "optionsZh": [
              "很少的",
              "一些",
              "每个",
              "更少"
            ],
            "correctAnswer": 2,
            "explanation": "“每个” is the Chinese gloss of every, which means The word every means each one of a group, and speakers use it in context to express a particular idea clearly.. The other words have different meanings.",
            "explanationZh": "“每个”是 every 的中文释义，意为每个。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q237",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “信”?",
            "questionZh": "哪个英语单词的意思是“信”？",
            "options": [
              "umbrella",
              "supply",
              "antiquity",
              "letter"
            ],
            "optionsZh": [
              "雨伞",
              "可供销售的产品总量",
              "古代",
              "信"
            ],
            "correctAnswer": 3,
            "explanation": "“信” is the Chinese gloss of letter, which means A written message sent to someone, usually in an envelope. The other words have different meanings.",
            "explanationZh": "“信”是 letter 的中文释义，意为信。其他单词的含义不同。",
            "difficulty": "easy",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q241",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “静脉”?",
            "questionZh": "哪个英语单词的意思是“静脉”？",
            "options": [
              "people",
              "vein",
              "illness",
              "litigant"
            ],
            "optionsZh": [
              "人们",
              "静脉",
              "生病",
              "参与诉讼的人"
            ],
            "correctAnswer": 1,
            "explanation": "“静脉” is the Chinese gloss of vein, which means A blood vessel carrying blood to the heart. The other words have different meanings.",
            "explanationZh": "“静脉”是 vein 的中文释义，意为静脉。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q245",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “磁铁”?",
            "questionZh": "哪个英语单词的意思是“磁铁”？",
            "options": [
              "Brexit",
              "magnet",
              "centennial",
              "breakdown"
            ],
            "optionsZh": [
              "英国退出欧盟",
              "磁铁",
              "百年纪念",
              "对组成部分或数字的详细分析"
            ],
            "correctAnswer": 1,
            "explanation": "“磁铁” is the Chinese gloss of magnet, which means An object that produces a magnetic field. The other words have different meanings.",
            "explanationZh": "“磁铁”是 magnet 的中文释义，意为磁铁。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q249",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “梯子”?",
            "questionZh": "哪个英语单词的意思是“梯子”？",
            "options": [
              "cloud",
              "emphysema",
              "principality",
              "ladder"
            ],
            "optionsZh": [
              "云计算",
              "肺泡破坏",
              "公国",
              "梯子"
            ],
            "correctAnswer": 3,
            "explanation": "“梯子” is the Chinese gloss of ladder, which means A set of steps used for climbing up something. The other words have different meanings.",
            "explanationZh": "“梯子”是 ladder 的中文释义，意为梯子。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q253",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “原始的”?",
            "questionZh": "哪个英语单词的意思是“原始的”？",
            "options": [
              "primitive",
              "idealistic",
              "atomic",
              "other"
            ],
            "optionsZh": [
              "原始的",
              "理想主义的",
              "原子的",
              "其他的"
            ],
            "correctAnswer": 0,
            "explanation": "“原始的” is the Chinese gloss of primitive, which means Relating to early times.. The other words have different meanings.",
            "explanationZh": "“原始的”是 primitive 的中文释义，意为原始的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q257",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “大量制造商品的过程”?",
            "questionZh": "哪个英语单词的意思是“大量制造商品的过程”？",
            "options": [
              "production",
              "behavior",
              "viewpoint",
              "casket"
            ],
            "optionsZh": [
              "大量制造商品的过程",
              "行为",
              "观点",
              "首饰盒"
            ],
            "correctAnswer": 0,
            "explanation": "“大量制造商品的过程” is the Chinese gloss of production, which means The process of manufacturing goods in large quantities. The other words have different meanings.",
            "explanationZh": "“大量制造商品的过程”是 production 的中文释义，意为大量制造商品的过程。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q261",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “疟疾”?",
            "questionZh": "哪个英语单词的意思是“疟疾”？",
            "options": [
              "honey",
              "heart",
              "malaria",
              "blur"
            ],
            "optionsZh": [
              "蜂蜜",
              "心脏",
              "疟疾",
              "模糊"
            ],
            "correctAnswer": 2,
            "explanation": "“疟疾” is the Chinese gloss of malaria, which means Parasitic infection transmitted by mosquitoes. The other words have different meanings.",
            "explanationZh": "“疟疾”是 malaria 的中文释义，意为疟疾。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q265",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “预示”?",
            "questionZh": "哪个英语单词的意思是“预示”？",
            "options": [
              "debrief",
              "foreshadow",
              "establish",
              "correlate"
            ],
            "optionsZh": [
              "在完成行动后询问",
              "预示",
              "建立",
              "相关联"
            ],
            "correctAnswer": 1,
            "explanation": "“预示” is the Chinese gloss of foreshadow, which means Be a warning or indication of future events. The other words have different meanings.",
            "explanationZh": "“预示”是 foreshadow 的中文释义，意为预示。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q268",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “在某一领域提供专家建议的公司”?",
            "questionZh": "哪个英语单词的意思是“在某一领域提供专家建议的公司”？",
            "options": [
              "persuasion",
              "swamp",
              "consultancy",
              "improvement"
            ],
            "optionsZh": [
              "说服",
              "沼泽地",
              "在某一领域提供专家建议的公司",
              "改进"
            ],
            "correctAnswer": 2,
            "explanation": "“在某一领域提供专家建议的公司” is the Chinese gloss of consultancy, which means A firm providing expert advice in a particular field. The other words have different meanings.",
            "explanationZh": "“在某一领域提供专家建议的公司”是 consultancy 的中文释义，意为在某一领域提供专家建议的公司。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q272",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “人类免疫缺陷病毒”?",
            "questionZh": "哪个英语单词的意思是“人类免疫缺陷病毒”？",
            "options": [
              "generosity",
              "exhibit",
              "hiv",
              "agenda"
            ],
            "optionsZh": [
              "慷慨",
              "展品",
              "人类免疫缺陷病毒",
              "议程"
            ],
            "correctAnswer": 2,
            "explanation": "“人类免疫缺陷病毒” is the Chinese gloss of hiv, which means Human immunodeficiency virus. The other words have different meanings.",
            "explanationZh": "“人类免疫缺陷病毒”是 hiv 的中文释义，意为人类免疫缺陷病毒。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q276",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “中间的”?",
            "questionZh": "哪个英语单词的意思是“中间的”？",
            "options": [
              "exhaustive",
              "acidic",
              "intermediate",
              "critical"
            ],
            "optionsZh": [
              "详尽的",
              "酸性的",
              "中间的",
              "关键的"
            ],
            "correctAnswer": 2,
            "explanation": "“中间的” is the Chinese gloss of intermediate, which means Intermediate describes someone or something that is coming between two stages, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“中间的”是 intermediate 的中文释义，意为中间的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q280",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “结构化查询语言”?",
            "questionZh": "哪个英语单词的意思是“结构化查询语言”？",
            "options": [
              "defeat",
              "SQL",
              "timeline",
              "anomie"
            ],
            "optionsZh": [
              "失败",
              "结构化查询语言",
              "时间线",
              "失范"
            ],
            "correctAnswer": 1,
            "explanation": "“结构化查询语言” is the Chinese gloss of SQL, which means Structured query language. The other words have different meanings.",
            "explanationZh": "“结构化查询语言”是 SQL 的中文释义，意为结构化查询语言。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q284",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “与另一人共同创立公司的人”?",
            "questionZh": "哪个英语单词的意思是“与另一人共同创立公司的人”？",
            "options": [
              "function",
              "candour",
              "base",
              "co-founder"
            ],
            "optionsZh": [
              "功能",
              "坦率",
              "碱",
              "与另一人共同创立公司的人"
            ],
            "correctAnswer": 3,
            "explanation": "“与另一人共同创立公司的人” is the Chinese gloss of co-founder, which means A person who established a company together with another. The other words have different meanings.",
            "explanationZh": "“与另一人共同创立公司的人”是 co-founder 的中文释义，意为与另一人共同创立公司的人。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q288",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “内部空间很大的”?",
            "questionZh": "哪个英语单词的意思是“内部空间很大的”？",
            "options": [
              "feasible",
              "capacious",
              "flagrant",
              "tasty"
            ],
            "optionsZh": [
              "可能且实用的",
              "内部空间很大的",
              "公然的",
              "美味的"
            ],
            "correctAnswer": 1,
            "explanation": "“内部空间很大的” is the Chinese gloss of capacious, which means Having a lot of space inside. The other words have different meanings.",
            "explanationZh": "“内部空间很大的”是 capacious 的中文释义，意为内部空间很大的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q292",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “从总数中减去一笔金额”?",
            "questionZh": "哪个英语单词的意思是“从总数中减去一笔金额”？",
            "options": [
              "deduct",
              "induce",
              "monitor",
              "stretch"
            ],
            "optionsZh": [
              "从总数中减去一笔金额",
              "引起，劝诱",
              "监测",
              "伸展，拉伸"
            ],
            "correctAnswer": 0,
            "explanation": "“从总数中减去一笔金额” is the Chinese gloss of deduct, which means To subtract an amount from a total. The other words have different meanings.",
            "explanationZh": "“从总数中减去一笔金额”是 deduct 的中文释义，意为从总数中减去一笔金额。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q295",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “光滑的”?",
            "questionZh": "哪个英语单词的意思是“光滑的”？",
            "options": [
              "inevitable",
              "smooth",
              "unitary",
              "generous"
            ],
            "optionsZh": [
              "不可避免的",
              "光滑的",
              "单一的",
              "慷慨的"
            ],
            "correctAnswer": 1,
            "explanation": "“光滑的” is the Chinese gloss of smooth, which means Even and not rough.”.. The other words have different meanings.",
            "explanationZh": "“光滑的”是 smooth 的中文释义，意为光滑的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q299",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “因斑块堆积导致的动脉硬化”?",
            "questionZh": "哪个英语单词的意思是“因斑块堆积导致的动脉硬化”？",
            "options": [
              "heritage",
              "atherosclerosis",
              "pot",
              "butler"
            ],
            "optionsZh": [
              "遗产",
              "因斑块堆积导致的动脉硬化",
              "锅，罐",
              "管家"
            ],
            "correctAnswer": 1,
            "explanation": "“因斑块堆积导致的动脉硬化” is the Chinese gloss of atherosclerosis, which means Hardening of arteries from plaque buildup. The other words have different meanings.",
            "explanationZh": "“因斑块堆积导致的动脉硬化”是 atherosclerosis 的中文释义，意为因斑块堆积导致的动脉硬化。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q303",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “较不严重的刑事犯罪”?",
            "questionZh": "哪个英语单词的意思是“较不严重的刑事犯罪”？",
            "options": [
              "benefits",
              "misdemeanor",
              "rabies",
              "adenopathy"
            ],
            "optionsZh": [
              "福利",
              "较不严重的刑事犯罪",
              "狂犬病",
              "淋巴结疾病或肿大"
            ],
            "correctAnswer": 1,
            "explanation": "“较不严重的刑事犯罪” is the Chinese gloss of misdemeanor, which means Less serious criminal offense. The other words have different meanings.",
            "explanationZh": "“较不严重的刑事犯罪”是 misdemeanor 的中文释义，意为较不严重的刑事犯罪。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q307",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “王位”?",
            "questionZh": "哪个英语单词的意思是“王位”？",
            "options": [
              "dataset",
              "throne",
              "coral",
              "pop"
            ],
            "optionsZh": [
              "相关数据的集合",
              "王位",
              "珊瑚",
              "流行音乐"
            ],
            "correctAnswer": 1,
            "explanation": "“王位” is the Chinese gloss of throne, which means A royal seat.” narrows the meaning.. The other words have different meanings.",
            "explanationZh": "“王位”是 throne 的中文释义，意为王位。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q311",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “墙上的大型绘画”?",
            "questionZh": "哪个英语单词的意思是“墙上的大型绘画”？",
            "options": [
              "mural",
              "bicentennial",
              "deity",
              "Rust"
            ],
            "optionsZh": [
              "墙上的大型绘画",
              "两百周年",
              "神",
              "系统编程语言"
            ],
            "correctAnswer": 0,
            "explanation": "“墙上的大型绘画” is the Chinese gloss of mural, which means Large painting on a wall.. The other words have different meanings.",
            "explanationZh": "“墙上的大型绘画”是 mural 的中文释义，意为墙上的大型绘画。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q315",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “水泥”?",
            "questionZh": "哪个英语单词的意思是“水泥”？",
            "options": [
              "novelty",
              "aborigine",
              "reproduction",
              "cement"
            ],
            "optionsZh": [
              "新奇",
              "土著居民",
              "繁殖",
              "水泥"
            ],
            "correctAnswer": 3,
            "explanation": "“水泥” is the Chinese gloss of cement, which means A gray powder used in building or to make a relationship stronger. The other words have different meanings.",
            "explanationZh": "“水泥”是 cement 的中文释义，意为水泥。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q319",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “对有争议事项作出正式判决”?",
            "questionZh": "哪个英语单词的意思是“对有争议事项作出正式判决”？",
            "options": [
              "attenuate",
              "adhere",
              "polarise",
              "adjudicate"
            ],
            "optionsZh": [
              "减弱",
              "遵守，黏附",
              "两极分化",
              "对有争议事项作出正式判决"
            ],
            "correctAnswer": 3,
            "explanation": "“对有争议事项作出正式判决” is the Chinese gloss of adjudicate, which means To make a formal judgment on a disputed matter. The other words have different meanings.",
            "explanationZh": "“对有争议事项作出正式判决”是 adjudicate 的中文释义，意为对有争议事项作出正式判决。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q322",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “引用”?",
            "questionZh": "哪个英语单词的意思是“引用”？",
            "options": [
              "cite",
              "forsake",
              "forbid",
              "analyze"
            ],
            "optionsZh": [
              "引用",
              "抛弃",
              "禁止",
              "分析"
            ],
            "correctAnswer": 0,
            "explanation": "“引用” is the Chinese gloss of cite, which means Mention something as an example or source. The other words have different meanings.",
            "explanationZh": "“引用”是 cite 的中文释义，意为引用。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q325",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “条款”?",
            "questionZh": "哪个英语单词的意思是“条款”？",
            "options": [
              "cross-selling",
              "admiration",
              "clause",
              "manor"
            ],
            "optionsZh": [
              "向现有客户销售额外产品",
              "钦佩",
              "条款",
              "庄园"
            ],
            "correctAnswer": 2,
            "explanation": "“条款” is the Chinese gloss of clause, which means A section of a legal document. The other words have different meanings.",
            "explanationZh": "“条款”是 clause 的中文释义，意为条款。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q329",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “领导一个团队或组织的行为”?",
            "questionZh": "哪个英语单词的意思是“领导一个团队或组织的行为”？",
            "options": [
              "leadership",
              "pursuit",
              "delta",
              "cynicism"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "追求",
              "三角洲",
              "犬儒主义"
            ],
            "correctAnswer": 0,
            "explanation": "“领导一个团队或组织的行为” is the Chinese gloss of leadership, which means The action of leading a group or organization. The other words have different meanings.",
            "explanationZh": "“领导一个团队或组织的行为”是 leadership 的中文释义，意为领导一个团队或组织的行为。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q333",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “出版社”?",
            "questionZh": "哪个英语单词的意思是“出版社”？",
            "options": [
              "paradox",
              "property",
              "press",
              "foot"
            ],
            "optionsZh": [
              "悖论",
              "财产",
              "出版社",
              "脚"
            ],
            "correctAnswer": 2,
            "explanation": "“出版社” is the Chinese gloss of press, which means A printing establishment.”.. The other words have different meanings.",
            "explanationZh": "“出版社”是 press 的中文释义，意为出版社。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q337",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “传说”?",
            "questionZh": "哪个英语单词的意思是“传说”？",
            "options": [
              "SAML",
              "expertise",
              "legend",
              "protectionism"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "专业知识",
              "传说",
              "保护国内产业的政策"
            ],
            "correctAnswer": 2,
            "explanation": "“传说” is the Chinese gloss of legend, which means A traditional story often historical. The other words have different meanings.",
            "explanationZh": "“传说”是 legend 的中文释义，意为传说。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q341",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “在大小、范围或重要性上的减少”?",
            "questionZh": "哪个英语单词的意思是“在大小、范围或重要性上的减少”？",
            "options": [
              "sonnet",
              "diminution",
              "despot",
              "anecdote"
            ],
            "optionsZh": [
              "十四行诗",
              "在大小、范围或重要性上的减少",
              "专制者",
              "轶事"
            ],
            "correctAnswer": 1,
            "explanation": "“在大小、范围或重要性上的减少” is the Chinese gloss of diminution, which means A reduction in size, extent, or importance. The other words have different meanings.",
            "explanationZh": "“在大小、范围或重要性上的减少”是 diminution 的中文释义，意为在大小、范围或重要性上的减少。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q345",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “最高点或高潮”?",
            "questionZh": "哪个英语单词的意思是“最高点或高潮”？",
            "options": [
              "culmination",
              "militarism",
              "revenue",
              "cable"
            ],
            "optionsZh": [
              "最高点或高潮",
              "军国主义",
              "从销售商品或服务中产生的收入",
              "电缆"
            ],
            "correctAnswer": 0,
            "explanation": "“最高点或高潮” is the Chinese gloss of culmination, which means The highest or climactic point. The other words have different meanings.",
            "explanationZh": "“最高点或高潮”是 culmination 的中文释义，意为最高点或高潮。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q349",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “基础”?",
            "questionZh": "哪个英语单词的意思是“基础”？",
            "options": [
              "nazism",
              "TypeScript",
              "foundation",
              "cosmos"
            ],
            "optionsZh": [
              "纳粹主义",
              "JavaScript的类型化超集",
              "基础",
              "宇宙"
            ],
            "correctAnswer": 2,
            "explanation": "“基础” is the Chinese gloss of foundation, which means The base on which something is built or an organization that gives money. The other words have different meanings.",
            "explanationZh": "“基础”是 foundation 的中文释义，意为基础。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q353",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “操作”?",
            "questionZh": "哪个英语单词的意思是“操作”？",
            "options": [
              "enlist",
              "operate",
              "assign",
              "invite"
            ],
            "optionsZh": [
              "参军",
              "操作",
              "分配",
              "邀请"
            ],
            "correctAnswer": 1,
            "explanation": "“操作” is the Chinese gloss of operate, which means Control the functioning of. The other words have different meanings.",
            "explanationZh": "“操作”是 operate 的中文释义，意为操作。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q357",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “稀释”?",
            "questionZh": "哪个英语单词的意思是“稀释”？",
            "options": [
              "dilute",
              "found",
              "conflate",
              "deliver"
            ],
            "optionsZh": [
              "稀释",
              "建立",
              "合并",
              "递送"
            ],
            "correctAnswer": 0,
            "explanation": "“稀释” is the Chinese gloss of dilute, which means Make a liquid weaker by adding water. The other words have different meanings.",
            "explanationZh": "“稀释”是 dilute 的中文释义，意为稀释。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q361",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “有弹性的”?",
            "questionZh": "哪个英语单词的意思是“有弹性的”？",
            "options": [
              "bureaucratic",
              "capable",
              "elastic",
              "communicative"
            ],
            "optionsZh": [
              "官僚的",
              "有能力的",
              "有弹性的",
              "交流的"
            ],
            "correctAnswer": 2,
            "explanation": "“有弹性的” is the Chinese gloss of elastic, which means Able to stretch and return to its original shape It describes a quality that people notice in everyday situations.. The other words have different meanings.",
            "explanationZh": "“有弹性的”是 elastic 的中文释义，意为有弹性的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q365",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “基本的”?",
            "questionZh": "哪个英语单词的意思是“基本的”？",
            "options": [
              "fastidious",
              "orthodox",
              "fundamental",
              "arable"
            ],
            "optionsZh": [
              "非常关注细节和准确性的",
              "正统的",
              "基本的",
              "可耕的"
            ],
            "correctAnswer": 2,
            "explanation": "“基本的” is the Chinese gloss of fundamental, which means Forming a necessary base or core. The other words have different meanings.",
            "explanationZh": "“基本的”是 fundamental 的中文释义，意为基本的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q369",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “哄劝”?",
            "questionZh": "哪个英语单词的意思是“哄劝”？",
            "options": [
              "codify",
              "join",
              "add",
              "cajole"
            ],
            "optionsZh": [
              "编成法典",
              "加入",
              "增加",
              "哄劝"
            ],
            "correctAnswer": 3,
            "explanation": "“哄劝” is the Chinese gloss of cajole, which means To persuade someone to do something using flattery or gentle pressure. The other words have different meanings.",
            "explanationZh": "“哄劝”是 cajole 的中文释义，意为哄劝。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q372",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “低估”?",
            "questionZh": "哪个英语单词的意思是“低估”？",
            "options": [
              "enslave",
              "underestimate",
              "mount",
              "shop"
            ],
            "optionsZh": [
              "奴役",
              "低估",
              "登上",
              "购物"
            ],
            "correctAnswer": 1,
            "explanation": "“低估” is the Chinese gloss of underestimate, which means To underestimate means to guess too low a value for something, especially when someone makes a deliberate choice in a particular situation.. The other words have different meanings.",
            "explanationZh": "“低估”是 underestimate 的中文释义，意为低估。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q376",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “地区”?",
            "questionZh": "哪个英语单词的意思是“地区”？",
            "options": [
              "quote",
              "credit",
              "permission",
              "region"
            ],
            "optionsZh": [
              "引语",
              "以承诺偿还为条件借款的能力",
              "许可",
              "地区"
            ],
            "correctAnswer": 3,
            "explanation": "“地区” is the Chinese gloss of region, which means An area.”.. The other words have different meanings.",
            "explanationZh": "“地区”是 region 的中文释义，意为地区。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q380",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “直接对立或对比的”?",
            "questionZh": "哪个英语单词的意思是“直接对立或对比的”？",
            "options": [
              "minimal",
              "loath",
              "avoidable",
              "antithetical"
            ],
            "optionsZh": [
              "极小的",
              "不愿的",
              "可避免的",
              "直接对立或对比的"
            ],
            "correctAnswer": 3,
            "explanation": "“直接对立或对比的” is the Chinese gloss of antithetical, which means Directly opposed or contrasted. The other words have different meanings.",
            "explanationZh": "“直接对立或对比的”是 antithetical 的中文释义，意为直接对立或对比的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q384",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “应受谴责的”?",
            "questionZh": "哪个英语单词的意思是“应受谴责的”？",
            "options": [
              "inaugural",
              "official",
              "concrete",
              "reprehensible"
            ],
            "optionsZh": [
              "就职的",
              "官方的",
              "具体的",
              "应受谴责的"
            ],
            "correctAnswer": 3,
            "explanation": "“应受谴责的” is the Chinese gloss of reprehensible, which means Deserving censure.” is worth reading twice for the context.. The other words have different meanings.",
            "explanationZh": "“应受谴责的”是 reprehensible 的中文释义，意为应受谴责的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q388",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “原子”?",
            "questionZh": "哪个英语单词的意思是“原子”？",
            "options": [
              "coup",
              "solid",
              "atom",
              "hamburger"
            ],
            "optionsZh": [
              "政变",
              "固体",
              "原子",
              "汉堡"
            ],
            "correctAnswer": 2,
            "explanation": "“原子” is the Chinese gloss of atom, which means The smallest unit of matter. The other words have different meanings.",
            "explanationZh": "“原子”是 atom 的中文释义，意为原子。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q391",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “像”?",
            "questionZh": "哪个英语单词的意思是“像”？",
            "options": [
              "eliminate",
              "reject",
              "resemble",
              "exaggerate"
            ],
            "optionsZh": [
              "消除",
              "拒绝",
              "像",
              "夸大"
            ],
            "correctAnswer": 2,
            "explanation": "“像” is the Chinese gloss of resemble, which means Look like someone or something. The other words have different meanings.",
            "explanationZh": "“像”是 resemble 的中文释义，意为像。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q394",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “管理”?",
            "questionZh": "哪个英语单词的意思是“管理”？",
            "options": [
              "manage",
              "advertise",
              "surrender",
              "intersect"
            ],
            "optionsZh": [
              "管理",
              "做广告",
              "投降",
              "相交"
            ],
            "correctAnswer": 0,
            "explanation": "“管理” is the Chinese gloss of manage, which means Be in charge of.. The other words have different meanings.",
            "explanationZh": "“管理”是 manage 的中文释义，意为管理。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q397",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “同步原语”?",
            "questionZh": "哪个英语单词的意思是“同步原语”？",
            "options": [
              "parody",
              "adornment",
              "peritonitis",
              "semaphore"
            ],
            "optionsZh": [
              "模仿作品",
              "装饰品",
              "腹膜炎",
              "同步原语"
            ],
            "correctAnswer": 3,
            "explanation": "“同步原语” is the Chinese gloss of semaphore, which means A synchronization primitive. The other words have different meanings.",
            "explanationZh": "“同步原语”是 semaphore 的中文释义，意为同步原语。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q400",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “鼻窦炎”?",
            "questionZh": "哪个英语单词的意思是“鼻窦炎”？",
            "options": [
              "comparison",
              "zoo",
              "sinusitis",
              "congress"
            ],
            "optionsZh": [
              "比较",
              "动物园",
              "鼻窦炎",
              "国会"
            ],
            "correctAnswer": 2,
            "explanation": "“鼻窦炎” is the Chinese gloss of sinusitis, which means Inflammation of the sinuses. The other words have different meanings.",
            "explanationZh": "“鼻窦炎”是 sinusitis 的中文释义，意为鼻窦炎。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q404",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “最终的净财务结果”?",
            "questionZh": "哪个英语单词的意思是“最终的净财务结果”？",
            "options": [
              "flash-forward",
              "bottom-line",
              "hypothyroidism",
              "Keras"
            ],
            "optionsZh": [
              "描绘未来场景的镜头",
              "最终的净财务结果",
              "甲状腺功能减退",
              "高级神经网络API"
            ],
            "correctAnswer": 1,
            "explanation": "“最终的净财务结果” is the Chinese gloss of bottom-line, which means The final net financial outcome. The other words have different meanings.",
            "explanationZh": "“最终的净财务结果”是 bottom-line 的中文释义，意为最终的净财务结果。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q408",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “压倒性的”?",
            "questionZh": "哪个英语单词的意思是“压倒性的”？",
            "options": [
              "enchanting",
              "stoic",
              "overwhelming",
              "malevolent"
            ],
            "optionsZh": [
              "迷人的",
              "坚忍的",
              "压倒性的",
              "恶意的"
            ],
            "correctAnswer": 2,
            "explanation": "“压倒性的” is the Chinese gloss of overwhelming, which means Overwhelming describes someone or something that is very great or intense, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“压倒性的”是 overwhelming 的中文释义，意为压倒性的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q412",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “缓解”?",
            "questionZh": "哪个英语单词的意思是“缓解”？",
            "options": [
              "remission",
              "retention",
              "entanglement",
              "novelty"
            ],
            "optionsZh": [
              "缓解",
              "随着时间保留客户或员工的能力",
              "粒子之间的量子相关性",
              "新奇"
            ],
            "correctAnswer": 0,
            "explanation": "“缓解” is the Chinese gloss of remission, which means A reduction or disappearance of disease signs. The other words have different meanings.",
            "explanationZh": "“缓解”是 remission 的中文释义，意为缓解。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q416",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “制图师”?",
            "questionZh": "哪个英语单词的意思是“制图师”？",
            "options": [
              "serfdom",
              "cartographer",
              "famine",
              "herbicide"
            ],
            "optionsZh": [
              "农奴制",
              "制图师",
              "饥荒",
              "杀死杂草的化学品"
            ],
            "correctAnswer": 1,
            "explanation": "“制图师” is the Chinese gloss of cartographer, which means A person who makes maps.”.. The other words have different meanings.",
            "explanationZh": "“制图师”是 cartographer 的中文释义，意为制图师。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q420",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “为工人劳动支付报酬的人或公司”?",
            "questionZh": "哪个英语单词的意思是“为工人劳动支付报酬的人或公司”？",
            "options": [
              "needle",
              "attendance",
              "employer",
              "refinement"
            ],
            "optionsZh": [
              "针",
              "出席",
              "为工人劳动支付报酬的人或公司",
              "精致"
            ],
            "correctAnswer": 2,
            "explanation": "“为工人劳动支付报酬的人或公司” is the Chinese gloss of employer, which means A person or company that pays workers for their labor. The other words have different meanings.",
            "explanationZh": "“为工人劳动支付报酬的人或公司”是 employer 的中文释义，意为为工人劳动支付报酬的人或公司。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q424",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “血栓阻塞血管”?",
            "questionZh": "哪个英语单词的意思是“血栓阻塞血管”？",
            "options": [
              "CSRF",
              "embolism",
              "melodrama",
              "closure"
            ],
            "optionsZh": [
              "跨站请求伪造",
              "血栓阻塞血管",
              "情感夸张的戏剧",
              "成交"
            ],
            "correctAnswer": 1,
            "explanation": "“血栓阻塞血管” is the Chinese gloss of embolism, which means Obstruction of a blood vessel by a clot. The other words have different meanings.",
            "explanationZh": "“血栓阻塞血管”是 embolism 的中文释义，意为血栓阻塞血管。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q428",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “雨林”?",
            "questionZh": "哪个英语单词的意思是“雨林”？",
            "options": [
              "rainforest",
              "decency",
              "flu",
              "tumor"
            ],
            "optionsZh": [
              "雨林",
              "体面",
              "流感病毒性疾病",
              "异常的组织生长"
            ],
            "correctAnswer": 0,
            "explanation": "“雨林” is the Chinese gloss of rainforest, which means A wet tropical forest.”.. The other words have different meanings.",
            "explanationZh": "“雨林”是 rainforest 的中文释义，意为雨林。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q431",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “慢性的”?",
            "questionZh": "哪个英语单词的意思是“慢性的”？",
            "options": [
              "insistent",
              "chronological",
              "glaring",
              "chronic"
            ],
            "optionsZh": [
              "坚持的",
              "按时间顺序的",
              "显眼的",
              "慢性的"
            ],
            "correctAnswer": 3,
            "explanation": "“慢性的” is the Chinese gloss of chronic, which means Long-lasting and recurrent. The other words have different meanings.",
            "explanationZh": "“慢性的”是 chronic 的中文释义，意为慢性的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q435",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “用黏土制造物品的艺术”?",
            "questionZh": "哪个英语单词的意思是“用黏土制造物品的艺术”？",
            "options": [
              "thrombosis",
              "conversation",
              "ceramics",
              "deliverable"
            ],
            "optionsZh": [
              "血管内形成血栓",
              "对话",
              "用黏土制造物品的艺术",
              "项目产生的具体产品或成果"
            ],
            "correctAnswer": 2,
            "explanation": "“用黏土制造物品的艺术” is the Chinese gloss of ceramics, which means Art of making objects from clay. The other words have different meanings.",
            "explanationZh": "“用黏土制造物品的艺术”是 ceramics 的中文释义，意为用黏土制造物品的艺术。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q439",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “基本的”?",
            "questionZh": "哪个英语单词的意思是“基本的”？",
            "options": [
              "omnichannel",
              "pugnacious",
              "profane",
              "basic"
            ],
            "optionsZh": [
              "在所有客户渠道提供无缝体验的",
              "渴望或急于打架的",
              "世俗的",
              "基本的"
            ],
            "correctAnswer": 3,
            "explanation": "“基本的” is the Chinese gloss of basic, which means Simple and most important. The other words have different meanings.",
            "explanationZh": "“基本的”是 basic 的中文释义，意为基本的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q443",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “可食用的”?",
            "questionZh": "哪个英语单词的意思是“可食用的”？",
            "options": [
              "eager",
              "independent",
              "edible",
              "ornamental"
            ],
            "optionsZh": [
              "渴望的",
              "独立的",
              "可食用的",
              "装饰的"
            ],
            "correctAnswer": 2,
            "explanation": "“可食用的” is the Chinese gloss of edible, which means Edible describes someone or something that is safe to eat, and it is used when a quality needs to be explained clearly.. The other words have different meanings.",
            "explanationZh": "“可食用的”是 edible 的中文释义，意为可食用的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q447",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “运动”?",
            "questionZh": "哪个英语单词的意思是“运动”？",
            "options": [
              "stanza",
              "cast",
              "movement",
              "government"
            ],
            "optionsZh": [
              "诗节",
              "演员阵容",
              "运动",
              "政府"
            ],
            "correctAnswer": 2,
            "explanation": "“运动” is the Chinese gloss of movement, which means A group working for change. The other words have different meanings.",
            "explanationZh": "“运动”是 movement 的中文释义，意为运动。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q451",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “用于开发软件的平台”?",
            "questionZh": "哪个英语单词的意思是“用于开发软件的平台”？",
            "options": [
              "banana",
              "framework",
              "discharge",
              "parody"
            ],
            "optionsZh": [
              "香蕉",
              "用于开发软件的平台",
              "出院",
              "模仿作品"
            ],
            "correctAnswer": 1,
            "explanation": "“用于开发软件的平台” is the Chinese gloss of framework, which means Platform for developing software. The other words have different meanings.",
            "explanationZh": "“用于开发软件的平台”是 framework 的中文释义，意为用于开发软件的平台。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q455",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “燃料”?",
            "questionZh": "哪个英语单词的意思是“燃料”？",
            "options": [
              "cardiomyopathy",
              "operation",
              "framework",
              "fuel"
            ],
            "optionsZh": [
              "心肌疾病",
              "手术",
              "用于开发软件的平台",
              "燃料"
            ],
            "correctAnswer": 3,
            "explanation": "“燃料” is the Chinese gloss of fuel, which means A material burned to produce heat or power. The other words have different meanings.",
            "explanationZh": "“燃料”是 fuel 的中文释义，意为燃料。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q459",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “指数级的”?",
            "questionZh": "哪个英语单词的意思是“指数级的”？",
            "options": [
              "ironic",
              "impervious",
              "exponential",
              "absent"
            ],
            "optionsZh": [
              "讽刺的",
              "不让液体通过的",
              "指数级的",
              "缺席的"
            ],
            "correctAnswer": 2,
            "explanation": "“指数级的” is the Chinese gloss of exponential, which means Increasing at an increasingly rapid rate It describes a quality that people notice in everyday situations.. The other words have different meanings.",
            "explanationZh": "“指数级的”是 exponential 的中文释义，意为指数级的。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q463",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “通过武力或威胁说服”?",
            "questionZh": "哪个英语单词的意思是“通过武力或威胁说服”？",
            "options": [
              "carry",
              "expand",
              "coerce",
              "cajole"
            ],
            "optionsZh": [
              "搬运，携带",
              "扩大",
              "通过武力或威胁说服",
              "哄劝"
            ],
            "correctAnswer": 2,
            "explanation": "“通过武力或威胁说服” is the Chinese gloss of coerce, which means To persuade by force or threats. The other words have different meanings.",
            "explanationZh": "“通过武力或威胁说服”是 coerce 的中文释义，意为通过武力或威胁说服。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q467",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “手术切口”?",
            "questionZh": "哪个英语单词的意思是“手术切口”？",
            "options": [
              "edge",
              "incision",
              "coward",
              "rain"
            ],
            "optionsZh": [
              "边缘",
              "手术切口",
              "懦夫",
              "雨"
            ],
            "correctAnswer": 1,
            "explanation": "“手术切口” is the Chinese gloss of incision, which means A surgical cut.”.. The other words have different meanings.",
            "explanationZh": "“手术切口”是 incision 的中文释义，意为手术切口。其他单词的含义不同。",
            "difficulty": "medium",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q471",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “性传播感染”?",
            "questionZh": "哪个英语单词的意思是“性传播感染”？",
            "options": [
              "self-employment",
              "cannon",
              "library",
              "STI"
            ],
            "optionsZh": [
              "独立工作而非为雇主工作",
              "大炮",
              "可重用代码的集合",
              "性传播感染"
            ],
            "correctAnswer": 3,
            "explanation": "“性传播感染” is the Chinese gloss of STI, which means Sexually transmitted infection. The other words have different meanings.",
            "explanationZh": "“性传播感染”是 STI 的中文释义，意为性传播感染。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q474",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “意识形态的”?",
            "questionZh": "哪个英语单词的意思是“意识形态的”？",
            "options": [
              "heavy",
              "ideological",
              "Modernist",
              "practical"
            ],
            "optionsZh": [
              "重的",
              "意识形态的",
              "现代主义的",
              "实际的"
            ],
            "correctAnswer": 1,
            "explanation": "“意识形态的” is the Chinese gloss of ideological, which means Relating to ideology.” clarify which sense is meant.. The other words have different meanings.",
            "explanationZh": "“意识形态的”是 ideological 的中文释义，意为意识形态的。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q478",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “可视化工作流管理方法”?",
            "questionZh": "哪个英语单词的意思是“可视化工作流管理方法”？",
            "options": [
              "Kanban",
              "pricing",
              "surgeon",
              "cluster"
            ],
            "optionsZh": [
              "可视化工作流管理方法",
              "为产品设定价格的活动",
              "外科医生",
              "群"
            ],
            "correctAnswer": 0,
            "explanation": "“可视化工作流管理方法” is the Chinese gloss of Kanban, which means Visual workflow management method. The other words have different meanings.",
            "explanationZh": "“可视化工作流管理方法”是 Kanban 的中文释义，意为可视化工作流管理方法。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q482",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “编成法典”?",
            "questionZh": "哪个英语单词的意思是“编成法典”？",
            "options": [
              "visit",
              "arrange",
              "allege",
              "codify"
            ],
            "optionsZh": [
              "参观",
              "安排",
              "声称",
              "编成法典"
            ],
            "correctAnswer": 3,
            "explanation": "“编成法典” is the Chinese gloss of codify, which means To codify means to organise rules into a written system, especially when someone makes a deliberate choice in a particular situation.. The other words have different meanings.",
            "explanationZh": "“编成法典”是 codify 的中文释义，意为编成法典。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q486",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “民俗”?",
            "questionZh": "哪个英语单词的意思是“民俗”？",
            "options": [
              "experience",
              "folklore",
              "zoning",
              "cellar"
            ],
            "optionsZh": [
              "经验",
              "民俗",
              "分区",
              "地窖"
            ],
            "correctAnswer": 1,
            "explanation": "“民俗” is the Chinese gloss of folklore, which means Traditional beliefs and stories. The other words have different meanings.",
            "explanationZh": "“民俗”是 folklore 的中文释义，意为民俗。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q490",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “社会学的”?",
            "questionZh": "哪个英语单词的意思是“社会学的”？",
            "options": [
              "dense",
              "sociological",
              "nervous",
              "intense"
            ],
            "optionsZh": [
              "密集的",
              "社会学的",
              "紧张的",
              "强烈的"
            ],
            "correctAnswer": 1,
            "explanation": "“社会学的” is the Chinese gloss of sociological, which means Of sociology.”.. The other words have different meanings.",
            "explanationZh": "“社会学的”是 sociological 的中文释义，意为社会学的。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q494",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “察觉，检测”?",
            "questionZh": "哪个英语单词的意思是“察觉，检测”？",
            "options": [
              "detect",
              "diffuse",
              "launch",
              "erode"
            ],
            "optionsZh": [
              "察觉，检测",
              "扩散",
              "将新产品或服务推向市场",
              "侵蚀"
            ],
            "correctAnswer": 0,
            "explanation": "“察觉，检测” is the Chinese gloss of detect, which means Discover or notice something. The other words have different meanings.",
            "explanationZh": "“察觉，检测”是 detect 的中文释义，意为察觉，检测。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q498",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “废除”?",
            "questionZh": "哪个英语单词的意思是“废除”？",
            "options": [
              "abolition",
              "conformity",
              "co-founder",
              "arthroscopy"
            ],
            "optionsZh": [
              "废除",
              "从众",
              "与另一人共同创立公司的人",
              "微创关节检查"
            ],
            "correctAnswer": 0,
            "explanation": "“废除” is the Chinese gloss of abolition, which means The act of abolishing.”.. The other words have different meanings.",
            "explanationZh": "“废除”是 abolition 的中文释义，意为废除。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q502",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “敌对的”?",
            "questionZh": "哪个英语单词的意思是“敌对的”？",
            "options": [
              "unanimous",
              "impertinent",
              "indomitable",
              "hostile"
            ],
            "optionsZh": [
              "一致的",
              "无礼的",
              "不屈不挠的",
              "敌对的"
            ],
            "correctAnswer": 3,
            "explanation": "“敌对的” is the Chinese gloss of hostile, which means Unfriendly and ready to argue. The other words have different meanings.",
            "explanationZh": "“敌对的”是 hostile 的中文释义，意为敌对的。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q506",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “作曲”?",
            "questionZh": "哪个英语单词的意思是“作曲”？",
            "options": [
              "accuse",
              "compose",
              "illuminate",
              "exhaust"
            ],
            "optionsZh": [
              "指控",
              "作曲",
              "照亮",
              "耗尽"
            ],
            "correctAnswer": 1,
            "explanation": "“作曲” is the Chinese gloss of compose, which means To create music.”.. The other words have different meanings.",
            "explanationZh": "“作曲”是 compose 的中文释义，意为作曲。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q510",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “厌恶”?",
            "questionZh": "哪个英语单词的意思是“厌恶”？",
            "options": [
              "detest",
              "wane",
              "manipulate",
              "conclude"
            ],
            "optionsZh": [
              "厌恶",
              "逐渐减弱",
              "操纵",
              "得出结论"
            ],
            "correctAnswer": 0,
            "explanation": "“厌恶” is the Chinese gloss of detest, which means To detest means to hate something strongly, especially when someone makes a deliberate choice in a particular situation.. The other words have different meanings.",
            "explanationZh": "“厌恶”是 detest 的中文释义，意为厌恶。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q514",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “结晶”?",
            "questionZh": "哪个英语单词的意思是“结晶”？",
            "options": [
              "masquerade",
              "crystallize",
              "measure",
              "enrich"
            ],
            "optionsZh": [
              "假装",
              "结晶",
              "测量",
              "丰富"
            ],
            "correctAnswer": 1,
            "explanation": "“结晶” is the Chinese gloss of crystallize, which means To form crystals.”.. The other words have different meanings.",
            "explanationZh": "“结晶”是 crystallize 的中文释义，意为结晶。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q517",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “算盘”?",
            "questionZh": "哪个英语单词的意思是“算盘”？",
            "options": [
              "abacus",
              "patience",
              "closet",
              "disintegration"
            ],
            "optionsZh": [
              "算盘",
              "耐心",
              "壁橱",
              "瓦解"
            ],
            "correctAnswer": 0,
            "explanation": "“算盘” is the Chinese gloss of abacus, which means An old counting tool with beads on rods. The other words have different meanings.",
            "explanationZh": "“算盘”是 abacus 的中文释义，意为算盘。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q521",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “斯多葛主义”?",
            "questionZh": "哪个英语单词的意思是“斯多葛主义”？",
            "options": [
              "stoicism",
              "despotism",
              "aunt",
              "silversmith"
            ],
            "optionsZh": [
              "斯多葛主义",
              "专制统治",
              "姑姑",
              "银器的制造者"
            ],
            "correctAnswer": 0,
            "explanation": "“斯多葛主义” is the Chinese gloss of stoicism, which means Endurance of pain without complaint. The other words have different meanings.",
            "explanationZh": "“斯多葛主义”是 stoicism 的中文释义，意为斯多葛主义。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q525",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “神学”?",
            "questionZh": "哪个英语单词的意思是“神学”？",
            "options": [
              "digit",
              "contestant",
              "theology",
              "palette"
            ],
            "optionsZh": [
              "数字",
              "参赛者",
              "神学",
              "调色板"
            ],
            "correctAnswer": 2,
            "explanation": "“神学” is the Chinese gloss of theology, which means The study of God and religion. The other words have different meanings.",
            "explanationZh": "“神学”是 theology 的中文释义，意为神学。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q529",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “为提高效率而重新设计业务流程”?",
            "questionZh": "哪个英语单词的意思是“为提高效率而重新设计业务流程”？",
            "options": [
              "gloaming",
              "reengineering",
              "mystic",
              "care"
            ],
            "optionsZh": [
              "黄昏",
              "为提高效率而重新设计业务流程",
              "神秘主义者",
              "关心"
            ],
            "correctAnswer": 1,
            "explanation": "“为提高效率而重新设计业务流程” is the Chinese gloss of reengineering, which means The redesign of business processes for greater efficiency. The other words have different meanings.",
            "explanationZh": "“为提高效率而重新设计业务流程”是 reengineering 的中文释义，意为为提高效率而重新设计业务流程。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q533",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “曝光”?",
            "questionZh": "哪个英语单词的意思是“曝光”？",
            "options": [
              "milestone",
              "know-how",
              "exposure",
              "selflessness"
            ],
            "optionsZh": [
              "项目中的重大事件或成就",
              "某一领域的实践知识或技能",
              "曝光",
              "无私"
            ],
            "correctAnswer": 2,
            "explanation": "“曝光” is the Chinese gloss of exposure, which means The amount of light reaching film. The other words have different meanings.",
            "explanationZh": "“曝光”是 exposure 的中文释义，意为曝光。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q537",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “迷宫”?",
            "questionZh": "哪个英语单词的意思是“迷宫”？",
            "options": [
              "lava",
              "testimony",
              "labyrinth",
              "region"
            ],
            "optionsZh": [
              "熔岩",
              "证词",
              "迷宫",
              "地区"
            ],
            "correctAnswer": 2,
            "explanation": "“迷宫” is the Chinese gloss of labyrinth, which means A complicated maze of paths. The other words have different meanings.",
            "explanationZh": "“迷宫”是 labyrinth 的中文释义，意为迷宫。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q541",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “安全断言标记语言”?",
            "questionZh": "哪个英语单词的意思是“安全断言标记语言”？",
            "options": [
              "overhead",
              "air",
              "SAML",
              "redemption"
            ],
            "optionsZh": [
              "与生产商品没有直接关系的费用",
              "空气",
              "安全断言标记语言",
              "救赎"
            ],
            "correctAnswer": 2,
            "explanation": "“安全断言标记语言” is the Chinese gloss of SAML, which means Security assertion markup language. The other words have different meanings.",
            "explanationZh": "“安全断言标记语言”是 SAML 的中文释义，意为安全断言标记语言。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q545",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “在团体之间进行沟通和合作”?",
            "questionZh": "哪个英语单词的意思是“在团体之间进行沟通和合作”？",
            "options": [
              "consume",
              "return",
              "liaise",
              "intervene"
            ],
            "optionsZh": [
              "消费",
              "返回",
              "在团体之间进行沟通和合作",
              "干预"
            ],
            "correctAnswer": 2,
            "explanation": "“在团体之间进行沟通和合作” is the Chinese gloss of liaise, which means To communicate and cooperate between groups. The other words have different meanings.",
            "explanationZh": "“在团体之间进行沟通和合作”是 liaise 的中文释义，意为在团体之间进行沟通和合作。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q548",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “侵蚀”?",
            "questionZh": "哪个英语单词的意思是“侵蚀”？",
            "options": [
              "serve",
              "illustrate",
              "erode",
              "debrief"
            ],
            "optionsZh": [
              "服务",
              "说明",
              "侵蚀",
              "在完成行动后询问"
            ],
            "correctAnswer": 2,
            "explanation": "“侵蚀” is the Chinese gloss of erode, which means To wear away gradually.”.. The other words have different meanings.",
            "explanationZh": "“侵蚀”是 erode 的中文释义，意为侵蚀。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q551",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “森林的砍伐”?",
            "questionZh": "哪个英语单词的意思是“森林的砍伐”？",
            "options": [
              "tower",
              "prize",
              "deforestation",
              "razor"
            ],
            "optionsZh": [
              "塔",
              "奖品",
              "森林的砍伐",
              "剃须刀"
            ],
            "correctAnswer": 2,
            "explanation": "“森林的砍伐” is the Chinese gloss of deforestation, which means Clearing of forests.”.. The other words have different meanings.",
            "explanationZh": "“森林的砍伐”是 deforestation 的中文释义，意为森林的砍伐。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q555",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “灵性”?",
            "questionZh": "哪个英语单词的意思是“灵性”？",
            "options": [
              "spirituality",
              "folklore",
              "reason",
              "estoppel"
            ],
            "optionsZh": [
              "灵性",
              "民俗",
              "理性",
              "阻止否认事实的法律原则"
            ],
            "correctAnswer": 0,
            "explanation": "“灵性” is the Chinese gloss of spirituality, which means The quality of being spiritual. The other words have different meanings.",
            "explanationZh": "“灵性”是 spirituality 的中文释义，意为灵性。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q559",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “工匠”?",
            "questionZh": "哪个英语单词的意思是“工匠”？",
            "options": [
              "craftsman",
              "Git",
              "commuter",
              "casting"
            ],
            "optionsZh": [
              "工匠",
              "分布式版本控制系统",
              "通勤者",
              "通过浇注材料形成物体"
            ],
            "correctAnswer": 0,
            "explanation": "“工匠” is the Chinese gloss of craftsman, which means A skilled worker.” shows how it is used in a complete sentence.. The other words have different meanings.",
            "explanationZh": "“工匠”是 craftsman 的中文释义，意为工匠。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q563",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “考古学的”?",
            "questionZh": "哪个英语单词的意思是“考古学的”？",
            "options": [
              "near",
              "archaeological",
              "diversified",
              "just-in-time"
            ],
            "optionsZh": [
              "近的",
              "考古学的",
              "分散在多种产品、市场或投资中的",
              "最小化库存的生产策略"
            ],
            "correctAnswer": 1,
            "explanation": "“考古学的” is the Chinese gloss of archaeological, which means Relating to archaeology.”.. The other words have different meanings.",
            "explanationZh": "“考古学的”是 archaeological 的中文释义，意为考古学的。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q567",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “对过程的模拟”?",
            "questionZh": "哪个英语单词的意思是“对过程的模拟”？",
            "options": [
              "simulation",
              "questionnaire",
              "headline",
              "delineation"
            ],
            "optionsZh": [
              "对过程的模拟",
              "问卷",
              "标题",
              "描述"
            ],
            "correctAnswer": 0,
            "explanation": "“对过程的模拟” is the Chinese gloss of simulation, which means Imitation of a process.”.. The other words have different meanings.",
            "explanationZh": "“对过程的模拟”是 simulation 的中文释义，意为对过程的模拟。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q571",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “追求”?",
            "questionZh": "哪个英语单词的意思是“追求”？",
            "options": [
              "encounter",
              "pursue",
              "rid",
              "establish"
            ],
            "optionsZh": [
              "遇到",
              "追求",
              "摆脱",
              "建立"
            ],
            "correctAnswer": 1,
            "explanation": "“追求” is the Chinese gloss of pursue, which means Follow or try to achieve something over time. The other words have different meanings.",
            "explanationZh": "“追求”是 pursue 的中文释义，意为追求。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q575",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “等位基因”?",
            "questionZh": "哪个英语单词的意思是“等位基因”？",
            "options": [
              "effort",
              "actor",
              "allele",
              "liberation"
            ],
            "optionsZh": [
              "努力",
              "电影演员",
              "等位基因",
              "解放"
            ],
            "correctAnswer": 2,
            "explanation": "“等位基因” is the Chinese gloss of allele, which means A variant of a gene.”.. The other words have different meanings.",
            "explanationZh": "“等位基因”是 allele 的中文释义，意为等位基因。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q579",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “蓄意欺骗”?",
            "questionZh": "哪个英语单词的意思是“蓄意欺骗”？",
            "options": [
              "pitch",
              "CSP",
              "adenopathy",
              "fraud"
            ],
            "optionsZh": [
              "推介",
              "内容安全策略标头",
              "淋巴结疾病或肿大",
              "蓄意欺骗"
            ],
            "correctAnswer": 3,
            "explanation": "“蓄意欺骗” is the Chinese gloss of fraud, which means Deliberate deception.” narrows the meaning.. The other words have different meanings.",
            "explanationZh": "“蓄意欺骗”是 fraud 的中文释义，意为蓄意欺骗。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q583",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “正典”?",
            "questionZh": "哪个英语单词的意思是“正典”？",
            "options": [
              "glassblowing",
              "microorganism",
              "canon",
              "ultrasonography"
            ],
            "optionsZh": [
              "通过吹制塑造熔融玻璃",
              "微生物",
              "正典",
              "使用超声波的成像"
            ],
            "correctAnswer": 2,
            "explanation": "“正典” is the Chinese gloss of canon, which means A collection of sacred texts. The other words have different meanings.",
            "explanationZh": "“正典”是 canon 的中文释义，意为正典。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q587",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “排斥”?",
            "questionZh": "哪个英语单词的意思是“排斥”？",
            "options": [
              "legacy",
              "exclusion",
              "chorus",
              "realism"
            ],
            "optionsZh": [
              "遗产",
              "排斥",
              "副歌",
              "现实主义"
            ],
            "correctAnswer": 1,
            "explanation": "“排斥” is the Chinese gloss of exclusion, which means The act of excluding.” is worth reading twice for the context.. The other words have different meanings.",
            "explanationZh": "“排斥”是 exclusion 的中文释义，意为排斥。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q591",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “横截面的”?",
            "questionZh": "哪个英语单词的意思是“横截面的”？",
            "options": [
              "eligible",
              "democratic",
              "cross-sectional",
              "unilateral"
            ],
            "optionsZh": [
              "合格的",
              "民主的",
              "横截面的",
              "仅由一方完成"
            ],
            "correctAnswer": 2,
            "explanation": "“横截面的” is the Chinese gloss of cross-sectional, which means Observing data at a single point in time. The other words have different meanings.",
            "explanationZh": "“横截面的”是 cross-sectional 的中文释义，意为横截面的。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q595",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “提取、转换和加载过程”?",
            "questionZh": "哪个英语单词的意思是“提取、转换和加载过程”？",
            "options": [
              "dismay",
              "meditation",
              "ETL",
              "scholar"
            ],
            "optionsZh": [
              "惊愕",
              "专注注意力的练习",
              "提取、转换和加载过程",
              "学者"
            ],
            "correctAnswer": 2,
            "explanation": "“提取、转换和加载过程” is the Chinese gloss of ETL, which means Extract, transform, and load process. The other words have different meanings.",
            "explanationZh": "“提取、转换和加载过程”是 ETL 的中文释义，意为提取、转换和加载过程。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          },
          {
            "id": "mtp3-q599",
            "exam": "Duolingo",
            "section": "Vocabulary",
            "type": "word-match",
            "question": "Which English word means “记谱法”?",
            "questionZh": "哪个英语单词的意思是“记谱法”？",
            "options": [
              "overview",
              "notation",
              "sea",
              "blossom"
            ],
            "optionsZh": [
              "概述",
              "记谱法",
              "海",
              "花"
            ],
            "correctAnswer": 1,
            "explanation": "“记谱法” is the Chinese gloss of notation, which means Written system for music.”.. The other words have different meanings.",
            "explanationZh": "“记谱法”是 notation 的中文释义，意为记谱法。其他单词的含义不同。",
            "difficulty": "hard",
            "estimatedTime": 45
          }
        ]
      }
    ],
    "totalQuestions": 154,
    "estimatedHours": 6
  },
  {
    "id": "mega3-cambridge",
    "name": "Cambridge English Practice",
    "nameZh": "剑桥英语练习",
    "icon": "📘",
    "color": "from-indigo-500 to-purple-600",
    "description": "Use of English questions with precise definitions",
    "descriptionZh": "英语运用题目，考查精确定义",
    "sections": [
      {
        "id": "mega3-cambridge-section",
        "name": "Cambridge Mega Section",
        "nameZh": "剑桥英语练习专项",
        "description": "Mixed Cambridge practice",
        "descriptionZh": "Cambridge 综合练习",
        "timeLimit": 60,
        "passingScore": 93,
        "questions": [
          {
            "id": "mtp3-q003",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"student\".",
            "questionZh": "选出 \"student\" 最恰当的定义。",
            "options": [
              "A small bird with a red or orange breast",
              "The quality of being ridiculous or unreasonable",
              "A person who is learning.” shows how it is used in a complete sentence.",
              "A form of logical argument"
            ],
            "optionsZh": [
              "知更鸟",
              "荒谬",
              "学生",
              "三段论"
            ],
            "correctAnswer": 2,
            "explanation": "\"student\" is a noun meaning A person who is learning.” shows how it is used in a complete sentence.. The correct option states that meaning directly.",
            "explanationZh": "\"student\" 是一个名词，意思是学生。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q007",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"convenient\".",
            "questionZh": "选出 \"convenient\" 最恰当的定义。",
            "options": [
              "Shrewd describes someone or something that is clever and practical, and it is used when a quality needs to be ",
              "Mature describes someone or something that is fully developed, and it is used when a quality needs to be expla",
              "Convenient describes someone or something that is easy and suitable, and it is used when a quality needs to be",
              "Lasting forever.”."
            ],
            "optionsZh": [
              "精明的",
              "成熟的",
              "方便的",
              "永恒的"
            ],
            "correctAnswer": 2,
            "explanation": "\"convenient\" is a adjective meaning Convenient describes someone or something that is easy and suitable, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"convenient\" 是一个形容词，意思是方便的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q011",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fair\".",
            "questionZh": "选出 \"fair\" 最恰当的定义。",
            "options": [
              "Self-governing.” is worth reading twice for the context.",
              "Fair describes someone or something that is treating people equally, and it is used when a quality needs to be",
              "Not cooked or processed.”.",
              "Relating to government revenue and spending"
            ],
            "optionsZh": [
              "自治的",
              "公平的",
              "生的",
              "财政的"
            ],
            "correctAnswer": 1,
            "explanation": "\"fair\" is a adjective meaning Fair describes someone or something that is treating people equally, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"fair\" 是一个形容词，意思是公平的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q015",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"east\".",
            "questionZh": "选出 \"east\" 最恰当的定义。",
            "options": [
              "Energy, vitality, and the ability to adapt and grow It refers to a familiar object, idea, or experience in dai",
              "Therapy using essential oils",
              "The direction where the sun rises",
              "A particular branch of economic or commercial activity"
            ],
            "optionsZh": [
              "活力",
              "使用精油的治疗",
              "东方",
              "经济或商业活动的特定分支"
            ],
            "correctAnswer": 2,
            "explanation": "\"east\" is a noun meaning The direction where the sun rises. The correct option states that meaning directly.",
            "explanationZh": "\"east\" 是一个名词，意思是东方。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q019",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"challenge\".",
            "questionZh": "选出 \"challenge\" 最恰当的定义。",
            "options": [
              "A task or situation that tests ability",
              "A container used for making and serving tea",
              "A building where plays are performed",
              "Unexpected events that cause damage or injury"
            ],
            "optionsZh": [
              "挑战",
              "茶壶",
              "剧院",
              "事故"
            ],
            "correctAnswer": 0,
            "explanation": "\"challenge\" is a noun meaning A task or situation that tests ability. The correct option states that meaning directly.",
            "explanationZh": "\"challenge\" 是一个名词，意思是挑战。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q023",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"green\".",
            "questionZh": "选出 \"green\" 最恰当的定义。",
            "options": [
              "Without moral quality.” narrows the meaning.",
              "Feeling upset due to inability to change things",
              "The color of grass.",
              "Thirsty describes someone or something that is wanting a drink, and it is used when a quality needs to be expl"
            ],
            "optionsZh": [
              "非道德的",
              "沮丧的",
              "绿色",
              "口渴的"
            ],
            "correctAnswer": 2,
            "explanation": "\"green\" is a adjective meaning The color of grass.. The correct option states that meaning directly.",
            "explanationZh": "\"green\" 是一个形容词，意思是绿色。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q027",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"boast\".",
            "questionZh": "选出 \"boast\" 最恰当的定义。",
            "options": [
              "To boast means to talk proudly about oneself, especially when someone makes a deliberate choice in a particula",
              "To receive from predecessor",
              "To dispute the truth or honesty of",
              "Continue to live despite danger"
            ],
            "optionsZh": [
              "吹嘘",
              "继承",
              "质疑真实性或诚实性",
              "生存"
            ],
            "correctAnswer": 0,
            "explanation": "\"boast\" is a verb meaning To boast means to talk proudly about oneself, especially when someone makes a deliberate choice in a particular situation.. The correct option states that meaning directly.",
            "explanationZh": "\"boast\" 是一个动词，意思是吹嘘。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q031",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"feeling\".",
            "questionZh": "选出 \"feeling\" 最恰当的定义。",
            "options": [
              "A mother or father.” is worth reading twice for the context.",
              "An emotional state.” narrows the meaning.",
              "A physical or virtual space where buyers and sellers meet",
              "The quality of being prudent"
            ],
            "optionsZh": [
              "父母",
              "感觉",
              "买卖双方见面的物理或虚拟空间",
              "谨慎"
            ],
            "correctAnswer": 1,
            "explanation": "\"feeling\" is a noun meaning An emotional state.” narrows the meaning.. The correct option states that meaning directly.",
            "explanationZh": "\"feeling\" 是一个名词，意思是感觉。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q035",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"how\".",
            "questionZh": "选出 \"how\" 最恰当的定义。",
            "options": [
              "At a later time, after something else has already happened",
              "Not often.”.",
              "In a precise way, with no difference",
              "In what way."
            ],
            "optionsZh": [
              "后来",
              "很少",
              "确切地",
              "怎么"
            ],
            "correctAnswer": 3,
            "explanation": "\"how\" is a adverb meaning In what way.. The correct option states that meaning directly.",
            "explanationZh": "\"how\" 是一个词，意思是怎么。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q039",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"aroma\".",
            "questionZh": "选出 \"aroma\" 最恰当的定义。",
            "options": [
              "A piece of cloth used for painting on",
              "A small vessel that travels on water, moved by oars or a motor",
              "A cruel ruler.”.",
              "A pleasant strong smell.”."
            ],
            "optionsZh": [
              "画布",
              "船",
              "暴君",
              "香气"
            ],
            "correctAnswer": 3,
            "explanation": "\"aroma\" is a noun meaning A pleasant strong smell.”.. The correct option states that meaning directly.",
            "explanationZh": "\"aroma\" 是一个名词，意思是香气。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q043",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"colour\".",
            "questionZh": "选出 \"colour\" 最恰当的定义。",
            "options": [
              "The quality of being false",
              "A small piece of metal or cloth worn to show identity or rank",
              "A thick soft covering for a floor",
              "The quality of light that makes things look red, blue or green"
            ],
            "optionsZh": [
              "虚假",
              "徽章",
              "地毯",
              "颜色"
            ],
            "correctAnswer": 3,
            "explanation": "\"colour\" is a noun meaning The quality of light that makes things look red, blue or green. The correct option states that meaning directly.",
            "explanationZh": "\"colour\" 是一个名词，意思是颜色。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q047",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"patience\".",
            "questionZh": "选出 \"patience\" 最恰当的定义。",
            "options": [
              "The capacity to accept delay without anger",
              "Discussing terms to reach an agreement",
              "The way someone or something looks to other people It refers to a familiar object, idea, or experience in dail",
              "The distance from one side to the other"
            ],
            "optionsZh": [
              "耐心",
              "讨论条款以达成协议",
              "外貌",
              "宽度"
            ],
            "correctAnswer": 0,
            "explanation": "\"patience\" is a noun meaning The capacity to accept delay without anger. The correct option states that meaning directly.",
            "explanationZh": "\"patience\" 是一个名词，意思是耐心。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q051",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fact\".",
            "questionZh": "选出 \"fact\" 最恰当的定义。",
            "options": [
              "Leadership or dominance of one group over others",
              "Something that is true and can be checked",
              "A small amount of food eaten between meals",
              "The release of a patient from the hospital"
            ],
            "optionsZh": [
              "霸权",
              "事实",
              "点心，小吃",
              "出院"
            ],
            "correctAnswer": 1,
            "explanation": "\"fact\" is a noun meaning Something that is true and can be checked. The correct option states that meaning directly.",
            "explanationZh": "\"fact\" 是一个名词，意思是事实。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q055",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cap\".",
            "questionZh": "选出 \"cap\" 最恰当的定义。",
            "options": [
              "A large company recognized as a legal entity",
              "A soft covering for the head with no brim or with a short front part",
              "A number, a shape, or a person's body",
              "The passing of traits to offspring"
            ],
            "optionsZh": [
              "被视为法律实体的大公司",
              "帽子",
              "数字",
              "遗传"
            ],
            "correctAnswer": 1,
            "explanation": "\"cap\" is a noun meaning A soft covering for the head with no brim or with a short front part. The correct option states that meaning directly.",
            "explanationZh": "\"cap\" 是一个名词，意思是帽子。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q059",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"urge\".",
            "questionZh": "选出 \"urge\" 最恰当的定义。",
            "options": [
              "To urge means to strongly encourage someone, especially when someone makes a deliberate choice in a particular",
              "To steal means to take something without permission, especially when someone makes a deliberate choice in a pa",
              "To make musical sounds.”.",
              "To crackle means to make a series of short sharp sounds, especially when someone makes a deliberate choice in "
            ],
            "optionsZh": [
              "敦促",
              "偷",
              "唱",
              "噼啪作响"
            ],
            "correctAnswer": 0,
            "explanation": "\"urge\" is a verb meaning To urge means to strongly encourage someone, especially when someone makes a deliberate choice in a particular situation.. The correct option states that meaning directly.",
            "explanationZh": "\"urge\" 是一个动词，意思是敦促。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q063",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fast\".",
            "questionZh": "选出 \"fast\" 最恰当的定义。",
            "options": [
              "Using satire.” narrows the meaning.",
              "Fast describes someone or something that is moving at high speed, and it is used when a quality needs to be ex",
              "Easily damaged, needing careful handling",
              "Relating to moral principles"
            ],
            "optionsZh": [
              "讽刺的",
              "快的",
              "易碎的，精致的",
              "道德的"
            ],
            "correctAnswer": 1,
            "explanation": "\"fast\" is a adjective meaning Fast describes someone or something that is moving at high speed, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"fast\" 是一个形容词，意思是快的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q067",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sandwich\".",
            "questionZh": "选出 \"sandwich\" 最恰当的定义。",
            "options": [
              "The study of genomes.”.",
              "Converting code back to data",
              "Two pieces of bread with food between them",
              "The act of excluding.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "基因组学",
              "将代码转换回数据",
              "三明治",
              "排斥"
            ],
            "correctAnswer": 2,
            "explanation": "\"sandwich\" is a noun meaning Two pieces of bread with food between them. The correct option states that meaning directly.",
            "explanationZh": "\"sandwich\" 是一个名词，意思是三明治。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q071",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"science\".",
            "questionZh": "选出 \"science\" 最恰当的定义。",
            "options": [
              "A person who designs or builds machines and structures",
              "Chemistry of living things",
              "A helper, especially an assistant to an official",
              "Systematic study of the physical world"
            ],
            "optionsZh": [
              "工程师",
              "生物的化学",
              "助手",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 3,
            "explanation": "\"science\" is a noun meaning Systematic study of the physical world. The correct option states that meaning directly.",
            "explanationZh": "\"science\" 是一个名词，意思是对物理世界的系统研究。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q075",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"blemish\".",
            "questionZh": "选出 \"blemish\" 最恰当的定义。",
            "options": [
              "A revival of art and learning",
              "A small mark that spoils the appearance of something",
              "Chronic obstructive pulmonary disease",
              "A diplomatic building in a foreign country"
            ],
            "optionsZh": [
              "文艺复兴",
              "瑕疵",
              "慢性阻塞性肺疾病",
              "大使馆"
            ],
            "correctAnswer": 1,
            "explanation": "\"blemish\" is a noun meaning A small mark that spoils the appearance of something. The correct option states that meaning directly.",
            "explanationZh": "\"blemish\" 是一个名词，意思是瑕疵。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q079",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"teacher\".",
            "questionZh": "选出 \"teacher\" 最恰当的定义。",
            "options": [
              "A person who conspires.” narrows the meaning.",
              "The coldest season.”.",
              "The act of taxing.” narrows the meaning.",
              "A person who teaches.” narrows the meaning."
            ],
            "optionsZh": [
              "阴谋者",
              "冬天",
              "征税",
              "老师"
            ],
            "correctAnswer": 3,
            "explanation": "\"teacher\" is a noun meaning A person who teaches.” narrows the meaning.. The correct option states that meaning directly.",
            "explanationZh": "\"teacher\" 是一个名词，意思是老师。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q083",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"wife\".",
            "questionZh": "选出 \"wife\" 最恰当的定义。",
            "options": [
              "Offense or annoyance.”.",
              "Fundamental law of a country",
              "The woman a man is married to",
              "A feeling of worry or a matter that affects someone"
            ],
            "optionsZh": [
              "不满",
              "一个国家的基本法律",
              "妻子",
              "关心"
            ],
            "correctAnswer": 2,
            "explanation": "\"wife\" is a noun meaning The woman a man is married to. The correct option states that meaning directly.",
            "explanationZh": "\"wife\" 是一个名词，意思是妻子。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q087",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"zone\".",
            "questionZh": "选出 \"zone\" 最恰当的定义。",
            "options": [
              "One of the hard white objects in the mouth used for biting",
              "An area with a particular purpose or character",
              "A situation where there is too much traffic or too many people",
              "A mournful poem.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "牙齿",
              "区域",
              "拥堵",
              "挽歌"
            ],
            "correctAnswer": 1,
            "explanation": "\"zone\" is a noun meaning An area with a particular purpose or character. The correct option states that meaning directly.",
            "explanationZh": "\"zone\" 是一个名词，意思是区域。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q091",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"aloof\".",
            "questionZh": "选出 \"aloof\" 最恰当的定义。",
            "options": [
              "Famous in legend.",
              "Sensible describes someone or something that is showing good judgement, and it is used when a quality needs to",
              "Aloof describes someone or something that is distant and unfriendly, and it is used when a quality needs to be",
              "Light and thin, not strong or well made It describes a quality that people notice in everyday situations."
            ],
            "optionsZh": [
              "传奇的",
              "明智的",
              "冷淡的",
              "脆弱的"
            ],
            "correctAnswer": 2,
            "explanation": "\"aloof\" is a adjective meaning Aloof describes someone or something that is distant and unfriendly, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"aloof\" 是一个形容词，意思是冷淡的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q095",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"standard\".",
            "questionZh": "选出 \"standard\" 最恰当的定义。",
            "options": [
              "Person assisting childbirth",
              "The state of being infinite",
              "A level of quality that is accepted",
              "Difficulty falling asleep"
            ],
            "optionsZh": [
              "协助分娩的人",
              "无限",
              "标准",
              "难以入睡"
            ],
            "correctAnswer": 2,
            "explanation": "\"standard\" is a noun meaning A level of quality that is accepted. The correct option states that meaning directly.",
            "explanationZh": "\"standard\" 是一个名词，意思是标准。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q099",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sheet\".",
            "questionZh": "选出 \"sheet\" 最恰当的定义。",
            "options": [
              "A bill listing goods or services provided and due payment",
              "Something that discourages people from acting",
              "A large thin piece of cloth, paper or metal",
              "The protection of nature.”."
            ],
            "optionsZh": [
              "列出所提供商品或服务及应付账款的账单",
              "deterrent",
              "薄片",
              "保护"
            ],
            "correctAnswer": 2,
            "explanation": "\"sheet\" is a noun meaning A large thin piece of cloth, paper or metal. The correct option states that meaning directly.",
            "explanationZh": "\"sheet\" 是一个名词，意思是薄片。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q103",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"freezing\".",
            "questionZh": "选出 \"freezing\" 最恰当的定义。",
            "options": [
              "Relating to money or the currency of a country",
              "Arranged in time order.” narrows the meaning.",
              "Able to be relied on as honest",
              "Extremely cold.” clarify which sense is meant."
            ],
            "optionsZh": [
              "货币的",
              "按时间顺序的",
              "值得信赖的",
              "极冷的"
            ],
            "correctAnswer": 3,
            "explanation": "\"freezing\" is a adjective meaning Extremely cold.” clarify which sense is meant.. The correct option states that meaning directly.",
            "explanationZh": "\"freezing\" 是一个形容词，意思是极冷的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q107",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"automat\".",
            "questionZh": "选出 \"automat\" 最恰当的定义。",
            "options": [
              "A business model offering basic service for free and premium for a fee",
              "Practices maintaining health",
              "A machine that serves food or works automatically",
              "Inflammation of the gallbladder"
            ],
            "optionsZh": [
              "免费提供基本服务并收费提供高级服务的商业模式",
              "保持健康的做法",
              "自动装置",
              "胆囊炎"
            ],
            "correctAnswer": 2,
            "explanation": "\"automat\" is a noun meaning A machine that serves food or works automatically. The correct option states that meaning directly.",
            "explanationZh": "\"automat\" 是一个名词，意思是自动装置。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q111",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sort\".",
            "questionZh": "选出 \"sort\" 最恰当的定义。",
            "options": [
              "Be composed or made up of",
              "To uncover or make something visible or to reveal a truth",
              "Make it difficult for something to happen",
              "To sort means to arrange things into groups, especially when someone makes a deliberate choice in a particular"
            ],
            "optionsZh": [
              "由...组成",
              "暴露",
              "阻碍",
              "分类"
            ],
            "correctAnswer": 3,
            "explanation": "\"sort\" is a verb meaning To sort means to arrange things into groups, especially when someone makes a deliberate choice in a particular situation.. The correct option states that meaning directly.",
            "explanationZh": "\"sort\" 是一个动词，意思是分类。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q115",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"car\".",
            "questionZh": "选出 \"car\" 最恰当的定义。",
            "options": [
              "Inflammation of joints.” is worth reading twice for the context.",
              "A group working together toward a common goal",
              "A document that allows travel or entry",
              "A road vehicle with an engine"
            ],
            "optionsZh": [
              "关节炎",
              "为共同目标一起工作的一群人",
              "票",
              "汽车"
            ],
            "correctAnswer": 3,
            "explanation": "\"car\" is a noun meaning A road vehicle with an engine. The correct option states that meaning directly.",
            "explanationZh": "\"car\" 是一个名词，意思是汽车。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q119",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"total\".",
            "questionZh": "选出 \"total\" 最恰当的定义。",
            "options": [
              "Being the only one of its kind",
              "Fledgling describes someone or something that is new and inexperienced, and it is used when a quality needs to",
              "Very sudden and great in effect or degree It describes a quality that people notice in everyday situations.",
              "Total describes someone or something that is including everything, and it is used when a quality needs to be e"
            ],
            "optionsZh": [
              "独特的",
              "初出茅庐的",
              "激烈的",
              "总的"
            ],
            "correctAnswer": 3,
            "explanation": "\"total\" is a adjective meaning Total describes someone or something that is including everything, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"total\" 是一个形容词，意思是总的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q123",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"struggle\".",
            "questionZh": "选出 \"struggle\" 最恰当的定义。",
            "options": [
              "To struggle means to try hard against difficulty, especially when someone makes a deliberate choice in a parti",
              "To drift means to move slowly without direction, especially when someone makes a deliberate choice in a partic",
              "Try to do something.",
              "Move forward on your hands and knees"
            ],
            "optionsZh": [
              "奋斗",
              "漂流",
              "尝试",
              "爬行"
            ],
            "correctAnswer": 0,
            "explanation": "\"struggle\" is a verb meaning To struggle means to try hard against difficulty, especially when someone makes a deliberate choice in a particular situation.. The correct option states that meaning directly.",
            "explanationZh": "\"struggle\" 是一个动词，意思是奋斗。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q127",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"abundance\".",
            "questionZh": "选出 \"abundance\" 最恰当的定义。",
            "options": [
              "The quality of being oneself",
              "Model performing well on training data but poorly on new data",
              "A very large quantity of something",
              "A hollow in rock.”."
            ],
            "optionsZh": [
              "身份",
              "模型在训练数据上表现好但在新数据上表现差",
              "丰富",
              "洞穴"
            ],
            "correctAnswer": 2,
            "explanation": "\"abundance\" is a noun meaning A very large quantity of something. The correct option states that meaning directly.",
            "explanationZh": "\"abundance\" 是一个名词，意思是丰富。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q131",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ride\".",
            "questionZh": "选出 \"ride\" 最恰当的定义。",
            "options": [
              "Move a boat using oars.” is worth reading twice for the context.",
              "To ride means to sit on and control a vehicle, especially when someone makes a deliberate choice in a particul",
              "Blow air out of your nose suddenly and noisily",
              "To drain means to remove liquid from something, especially when someone makes a deliberate choice in a particu"
            ],
            "optionsZh": [
              "划船",
              "骑",
              "打喷嚏",
              "排干"
            ],
            "correctAnswer": 1,
            "explanation": "\"ride\" is a verb meaning To ride means to sit on and control a vehicle, especially when someone makes a deliberate choice in a particular situation.. The correct option states that meaning directly.",
            "explanationZh": "\"ride\" 是一个动词，意思是骑。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q135",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"rice\".",
            "questionZh": "选出 \"rice\" 最恰当的定义。",
            "options": [
              "A long flat piece of wood or a group of people managing a company",
              "Converting source code to executable code",
              "A grain food.”.",
              "A spoken or written account of connected events"
            ],
            "optionsZh": [
              "木板",
              "将源代码转换为可执行代码",
              "米饭",
              "叙事"
            ],
            "correctAnswer": 2,
            "explanation": "\"rice\" is a noun meaning A grain food.”.. The correct option states that meaning directly.",
            "explanationZh": "\"rice\" 是一个名词，意思是米饭。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q139",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"easy\".",
            "questionZh": "选出 \"easy\" 最恰当的定义。",
            "options": [
              "Most common or most powerful",
              "Easy describes someone or something that is not hard to do, and it is used when a quality needs to be explaine",
              "Eventual describes someone or something that is happening at the end, and it is used when a quality needs to b",
              "Double describes someone or something that is twice as much, and it is used when a quality needs to be explain"
            ],
            "optionsZh": [
              "主要的",
              "容易的",
              "最终的",
              "两倍的"
            ],
            "correctAnswer": 1,
            "explanation": "\"easy\" is a adjective meaning Easy describes someone or something that is not hard to do, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"easy\" 是一个形容词，意思是容易的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q143",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"where\".",
            "questionZh": "选出 \"where\" 最恰当的定义。",
            "options": [
              "For what reason.",
              "Toward a lower position.” clarify which sense is meant.",
              "In what place.",
              "In a sharp, eager or intense way"
            ],
            "optionsZh": [
              "为什么",
              "向下",
              "哪里",
              "敏锐地"
            ],
            "correctAnswer": 2,
            "explanation": "\"where\" is a adverb meaning In what place.. The correct option states that meaning directly.",
            "explanationZh": "\"where\" 是一个词，意思是哪里。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q147",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"center\".",
            "questionZh": "选出 \"center\" 最恰当的定义。",
            "options": [
              "The study of how organisms decay and fossilize",
              "A person or company using professional services",
              "The middle point or part of something, or a place where activities happen",
              "A piece of glass that shows your reflection"
            ],
            "optionsZh": [
              "埋藏学",
              "使用专业服务的个人或公司",
              "中心",
              "镜子"
            ],
            "correctAnswer": 2,
            "explanation": "\"center\" is a noun meaning The middle point or part of something, or a place where activities happen. The correct option states that meaning directly.",
            "explanationZh": "\"center\" 是一个名词，意思是中心。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q151",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"midnight\".",
            "questionZh": "选出 \"midnight\" 最恰当的定义。",
            "options": [
              "An agent who arranges transactions",
              "A thin fog.”.",
              "Moral corruption.”.",
              "Twelve o'clock at night.”."
            ],
            "optionsZh": [
              "经纪人",
              "薄雾",
              "堕落",
              "午夜"
            ],
            "correctAnswer": 3,
            "explanation": "\"midnight\" is a noun meaning Twelve o'clock at night.”.. The correct option states that meaning directly.",
            "explanationZh": "\"midnight\" 是一个名词，意思是午夜。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q155",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"yellow\".",
            "questionZh": "选出 \"yellow\" 最恰当的定义。",
            "options": [
              "Willing describes someone or something that is ready to do something, and it is used when a quality needs to b",
              "Fluent but insincere.”.",
              "Conducive to success; favorable",
              "The color of the sun.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "愿意的",
              "流利但不真诚的",
              "吉利的",
              "黄色"
            ],
            "correctAnswer": 3,
            "explanation": "\"yellow\" is a adjective meaning The color of the sun.” is worth reading twice for the context.. The correct option states that meaning directly.",
            "explanationZh": "\"yellow\" 是一个形容词，意思是黄色。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q159",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"pocket\".",
            "questionZh": "选出 \"pocket\" 最恰当的定义。",
            "options": [
              "An animal that hunts others",
              "A small bag sewn into clothing for carrying small objects",
              "The place to which someone is going",
              "A solemn promise.”."
            ],
            "optionsZh": [
              "捕食者",
              "口袋",
              "目的地",
              "誓言"
            ],
            "correctAnswer": 1,
            "explanation": "\"pocket\" is a noun meaning A small bag sewn into clothing for carrying small objects. The correct option states that meaning directly.",
            "explanationZh": "\"pocket\" 是一个名词，意思是口袋。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q163",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"angina\".",
            "questionZh": "选出 \"angina\" 最恰当的定义。",
            "options": [
              "Single-celled microorganisms",
              "Chest pain caused by reduced blood flow to the heart",
              "A young cat.”.",
              "The replacement of one thing with another"
            ],
            "optionsZh": [
              "单细胞微生物",
              "心绞痛",
              "小猫",
              "替代"
            ],
            "correctAnswer": 1,
            "explanation": "\"angina\" is a noun meaning Chest pain caused by reduced blood flow to the heart. The correct option states that meaning directly.",
            "explanationZh": "\"angina\" 是一个名词，意思是心绞痛。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q167",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"customs\".",
            "questionZh": "选出 \"customs\" 最恰当的定义。",
            "options": [
              "A tube of minced meat with a skin around it",
              "The place at a border where bags are checked",
              "A dual-life vertebrate.” shows how it is used in a complete sentence.",
              "A writer of dramas.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "香肠",
              "海关",
              "两栖动物",
              "戏剧家"
            ],
            "correctAnswer": 1,
            "explanation": "\"customs\" is a noun meaning The place at a border where bags are checked. The correct option states that meaning directly.",
            "explanationZh": "\"customs\" 是一个名词，意思是海关。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q171",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cat\".",
            "questionZh": "选出 \"cat\" 最恰当的定义。",
            "options": [
              "An animal hunted by others",
              "A small furry pet.”.",
              "A result of an action.” shows how it is used in a complete sentence.",
              "Anti-inflammatory hormone medication"
            ],
            "optionsZh": [
              "猎物",
              "猫",
              "后果",
              "皮质类固醇"
            ],
            "correctAnswer": 1,
            "explanation": "\"cat\" is a noun meaning A small furry pet.”.. The correct option states that meaning directly.",
            "explanationZh": "\"cat\" 是一个名词，意思是猫。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q175",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"buckle\".",
            "questionZh": "选出 \"buckle\" 最恰当的定义。",
            "options": [
              "A doctor who treats teeth",
              "A political approach appealing to ordinary people",
              "The development of an individual organism",
              "A metal fastener for a belt, or to bend under pressure"
            ],
            "optionsZh": [
              "牙医",
              "民粹主义",
              "个体发育",
              "扣环"
            ],
            "correctAnswer": 3,
            "explanation": "\"buckle\" is a noun meaning A metal fastener for a belt, or to bend under pressure. The correct option states that meaning directly.",
            "explanationZh": "\"buckle\" 是一个名词，意思是扣环。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q179",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"additive\".",
            "questionZh": "选出 \"additive\" 最恰当的定义。",
            "options": [
              "Enjoyment and pleasure from an activity",
              "A way of pronouncing.” clarify which sense is meant.",
              "A strong feeling that someone or something is worthless or low",
              "A substance added to food or other products"
            ],
            "optionsZh": [
              "乐趣",
              "口音",
              "轻蔑",
              "添加剂"
            ],
            "correctAnswer": 3,
            "explanation": "\"additive\" is a noun meaning A substance added to food or other products. The correct option states that meaning directly.",
            "explanationZh": "\"additive\" 是一个名词，意思是添加剂。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q183",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"question\".",
            "questionZh": "选出 \"question\" 最恰当的定义。",
            "options": [
              "Care during pregnancy and childbirth",
              "The process of setting goals and outlining actions",
              "Family relationships.” narrows the meaning.",
              "A sentence or phrase asked to get information or an answer"
            ],
            "optionsZh": [
              "怀孕和分娩期间的护理",
              "设定目标和概述行动的过程",
              "亲属关系",
              "问题"
            ],
            "correctAnswer": 3,
            "explanation": "\"question\" is a noun meaning A sentence or phrase asked to get information or an answer. The correct option states that meaning directly.",
            "explanationZh": "\"question\" 是一个名词，意思是问题。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q187",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"overseas\".",
            "questionZh": "选出 \"overseas\" 最恰当的定义。",
            "options": [
              "Cordial describes someone or something that is warm and friendly, and it is used when a quality needs to be ex",
              "Overseas describes someone or something that is in or from another country, and it is used when a quality need",
              "Causing harm.”.",
              "Relating to feudalism.”."
            ],
            "optionsZh": [
              "热忱的",
              "海外的",
              "有害的",
              "封建的"
            ],
            "correctAnswer": 1,
            "explanation": "\"overseas\" is a adjective meaning Overseas describes someone or something that is in or from another country, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"overseas\" 是一个形容词，意思是海外的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q191",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"instruct\".",
            "questionZh": "选出 \"instruct\" 最恰当的定义。",
            "options": [
              "To press something hard so that it breaks or is damaged",
              "To instruct means to teach or direct someone, especially when someone makes a deliberate choice in a particula",
              "Recognize a difference between things",
              "Feel sadness at absence.” clarify which sense is meant."
            ],
            "optionsZh": [
              "压碎",
              "指导",
              "区分",
              "想念"
            ],
            "correctAnswer": 1,
            "explanation": "\"instruct\" is a verb meaning To instruct means to teach or direct someone, especially when someone makes a deliberate choice in a particular situation.. The correct option states that meaning directly.",
            "explanationZh": "\"instruct\" 是一个动词，意思是指导。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q195",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"blink\".",
            "questionZh": "选出 \"blink\" 最恰当的定义。",
            "options": [
              "Become or make larger.”.",
              "To accrue means to accumulate over time, especially when someone makes a deliberate choice in a particular sit",
              "Begin.”.",
              "Close and open the eyes quickly"
            ],
            "optionsZh": [
              "扩大",
              "累积",
              "开始",
              "眨眼"
            ],
            "correctAnswer": 3,
            "explanation": "\"blink\" is a verb meaning Close and open the eyes quickly. The correct option states that meaning directly.",
            "explanationZh": "\"blink\" 是一个动词，意思是眨眼。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q199",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fifteen\".",
            "questionZh": "选出 \"fifteen\" 最恰当的定义。",
            "options": [
              "The word fifteen means the number 15, and speakers use it in context to express a particular idea clearly.",
              "The word second means number two in a series, and speakers use it in context to express a particular idea clea",
              "The word thousand means the number 1000, and speakers use it in context to express a particular idea clearly.",
              "The number 1.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "十五",
              "第二",
              "一千",
              "一"
            ],
            "correctAnswer": 0,
            "explanation": "\"fifteen\" is a numeral meaning The word fifteen means the number 15, and speakers use it in context to express a particular idea clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"fifteen\" 是一个词，意思是十五。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q203",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"tension\".",
            "questionZh": "选出 \"tension\" 最恰当的定义。",
            "options": [
              "A presentation of an idea to persuade others",
              "A spoken or written account of connected events",
              "A very strong feeling or interest",
              "Nervous strain, or the feeling of a stretched rope"
            ],
            "optionsZh": [
              "推介",
              "叙事",
              "热情",
              "紧张"
            ],
            "correctAnswer": 3,
            "explanation": "\"tension\" is a noun meaning Nervous strain, or the feeling of a stretched rope. The correct option states that meaning directly.",
            "explanationZh": "\"tension\" 是一个名词，意思是紧张。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q207",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"live\".",
            "questionZh": "选出 \"live\" 最恰当的定义。",
            "options": [
              "Contact by phone.”.",
              "To be alive.” narrows the meaning.",
              "To criticise means to judge the bad points of something, especially when someone makes a deliberate choice in ",
              "To alienate means to make someone feel isolated or unfriendly, especially when someone makes a deliberate choi"
            ],
            "optionsZh": [
              "打电话",
              "活着",
              "批评",
              "疏远"
            ],
            "correctAnswer": 1,
            "explanation": "\"live\" is a verb meaning To be alive.” narrows the meaning.. The correct option states that meaning directly.",
            "explanationZh": "\"live\" 是一个动词，意思是活着。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q210",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"wild\".",
            "questionZh": "选出 \"wild\" 最恰当的定义。",
            "options": [
              "Idyllic describes someone or something that is peaceful and charming, and it is used when a quality needs to b",
              "Free from guilt.” is worth reading twice for the context.",
              "Tasting of salt.”.",
              "Wild describes someone or something that is living in nature, not tame, and it is used when a quality needs to"
            ],
            "optionsZh": [
              "田园诗般的",
              "无辜的",
              "咸的",
              "野生的"
            ],
            "correctAnswer": 3,
            "explanation": "\"wild\" is a adjective meaning Wild describes someone or something that is living in nature, not tame, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"wild\" 是一个形容词，意思是野生的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q214",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"amazed\".",
            "questionZh": "选出 \"amazed\" 最恰当的定义。",
            "options": [
              "Intended to teach or instruct",
              "Arranged neatly.”.",
              "Without mercy.”.",
              "Greatly surprised or impressed"
            ],
            "optionsZh": [
              "旨在教导的",
              "整洁的",
              "残忍的",
              "惊奇的"
            ],
            "correctAnswer": 3,
            "explanation": "\"amazed\" is a adjective meaning Greatly surprised or impressed. The correct option states that meaning directly.",
            "explanationZh": "\"amazed\" 是一个形容词，意思是惊奇的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q218",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"advantage\".",
            "questionZh": "选出 \"advantage\" 最恰当的定义。",
            "options": [
              "Something that puts you in a better position",
              "The practice of training people to obey rules",
              "Discouraging attack through threat of response",
              "Artwork explaining or decorating text"
            ],
            "optionsZh": [
              "优势",
              "纪律",
              "通过回应威胁阻止攻击",
              "解释或装饰文本的艺术作品"
            ],
            "correctAnswer": 0,
            "explanation": "\"advantage\" is a noun meaning Something that puts you in a better position. The correct option states that meaning directly.",
            "explanationZh": "\"advantage\" 是一个名词，意思是优势。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q222",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"abandonment\".",
            "questionZh": "选出 \"abandonment\" 最恰当的定义。",
            "options": [
              "The act of leaving someone or something permanently",
              "The act of hiding.” shows how it is used in a complete sentence.",
              "The joint in the middle of the arm",
              "The ability to face danger fearlessly"
            ],
            "optionsZh": [
              "放弃",
              "隐藏",
              "肘",
              "勇气"
            ],
            "correctAnswer": 0,
            "explanation": "\"abandonment\" is a noun meaning The act of leaving someone or something permanently. The correct option states that meaning directly.",
            "explanationZh": "\"abandonment\" 是一个名词，意思是放弃。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q226",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"hen\".",
            "questionZh": "选出 \"hen\" 最恰当的定义。",
            "options": [
              "A period of rest from work",
              "A person or school that prepares students rapidly for exams",
              "An adult female chicken.”.",
              "A large, unexpected financial gain"
            ],
            "optionsZh": [
              "假期",
              "突击备考者",
              "母鸡",
              "一笔巨额意外收入"
            ],
            "correctAnswer": 2,
            "explanation": "\"hen\" is a noun meaning An adult female chicken.”.. The correct option states that meaning directly.",
            "explanationZh": "\"hen\" 是一个名词，意思是母鸡。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q230",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"embarrassed\".",
            "questionZh": "选出 \"embarrassed\" 最恰当的定义。",
            "options": [
              "Feeling awkward or ashamed",
              "Straight describes someone or something that is not curved or bent, and it is used when a quality needs to be ",
              "Worse describes someone or something that is less good than before, and it is used when a quality needs to be ",
              "Truly what something is said to be; authentic"
            ],
            "optionsZh": [
              "尴尬的",
              "直的",
              "更差的",
              "真诚的"
            ],
            "correctAnswer": 0,
            "explanation": "\"embarrassed\" is a adjective meaning Feeling awkward or ashamed. The correct option states that meaning directly.",
            "explanationZh": "\"embarrassed\" 是一个形容词，意思是尴尬的。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q234",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"every\".",
            "questionZh": "选出 \"every\" 最恰当的定义。",
            "options": [
              "A small number of people or things, not many It is a common and useful word in natural English sentences.",
              "The word some means an unspecified amount of, and speakers use it in context to express a particular idea clea",
              "The word every means each one of a group, and speakers use it in context to express a particular idea clearly.",
              "A smaller amount or degree than something else It is a common and useful word in natural English sentences."
            ],
            "optionsZh": [
              "很少的",
              "一些",
              "每个",
              "更少"
            ],
            "correctAnswer": 2,
            "explanation": "\"every\" is a determiner meaning The word every means each one of a group, and speakers use it in context to express a particular idea clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"every\" 是一个词，意思是每个。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q238",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"letter\".",
            "questionZh": "选出 \"letter\" 最恰当的定义。",
            "options": [
              "A device held over the head to keep off rain",
              "The total amount of a product available for sale",
              "Ancient times.”.",
              "A written message sent to someone, usually in an envelope"
            ],
            "optionsZh": [
              "雨伞",
              "可供销售的产品总量",
              "古代",
              "信"
            ],
            "correctAnswer": 3,
            "explanation": "\"letter\" is a noun meaning A written message sent to someone, usually in an envelope. The correct option states that meaning directly.",
            "explanationZh": "\"letter\" 是一个名词，意思是信。正确选项直接给出了这一含义。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q242",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"vein\".",
            "questionZh": "选出 \"vein\" 最恰当的定义。",
            "options": [
              "Human beings in general or a group of persons It refers to a familiar object, idea, or experience in daily lif",
              "A blood vessel carrying blood to the heart",
              "A state of being sick.” is worth reading twice for the context.",
              "A person involved in a lawsuit"
            ],
            "optionsZh": [
              "人们",
              "静脉",
              "生病",
              "参与诉讼的人"
            ],
            "correctAnswer": 1,
            "explanation": "\"vein\" is a noun meaning A blood vessel carrying blood to the heart. The correct option states that meaning directly.",
            "explanationZh": "\"vein\" 是一个名词，意思是静脉。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q246",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"magnet\".",
            "questionZh": "选出 \"magnet\" 最恰当的定义。",
            "options": [
              "UK's withdrawal from the EU",
              "An object that produces a magnetic field",
              "A hundredth anniversary.”.",
              "A detailed analysis of components or figures"
            ],
            "optionsZh": [
              "英国退出欧盟",
              "磁铁",
              "百年纪念",
              "对组成部分或数字的详细分析"
            ],
            "correctAnswer": 1,
            "explanation": "\"magnet\" is a noun meaning An object that produces a magnetic field. The correct option states that meaning directly.",
            "explanationZh": "\"magnet\" 是一个名词，意思是磁铁。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q250",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ladder\".",
            "questionZh": "选出 \"ladder\" 最恰当的定义。",
            "options": [
              "Remote servers accessed via the internet",
              "Destruction of lung air sacs",
              "A state ruled by a prince",
              "A set of steps used for climbing up something"
            ],
            "optionsZh": [
              "云计算",
              "肺泡破坏",
              "公国",
              "梯子"
            ],
            "correctAnswer": 3,
            "explanation": "\"ladder\" is a noun meaning A set of steps used for climbing up something. The correct option states that meaning directly.",
            "explanationZh": "\"ladder\" 是一个名词，意思是梯子。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q254",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"primitive\".",
            "questionZh": "选出 \"primitive\" 最恰当的定义。",
            "options": [
              "Relating to early times.",
              "Having high ideals.",
              "Of atoms.”.",
              "A different person or thing from the one already mentioned"
            ],
            "optionsZh": [
              "原始的",
              "理想主义的",
              "原子的",
              "其他的"
            ],
            "correctAnswer": 0,
            "explanation": "\"primitive\" is a adjective meaning Relating to early times.. The correct option states that meaning directly.",
            "explanationZh": "\"primitive\" 是一个形容词，意思是原始的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q258",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"production\".",
            "questionZh": "选出 \"production\" 最恰当的定义。",
            "options": [
              "The process of manufacturing goods in large quantities",
              "The way someone acts or operates",
              "A point of view.",
              "A small decorative box, or a coffin"
            ],
            "optionsZh": [
              "大量制造商品的过程",
              "行为",
              "观点",
              "首饰盒"
            ],
            "correctAnswer": 0,
            "explanation": "\"production\" is a noun meaning The process of manufacturing goods in large quantities. The correct option states that meaning directly.",
            "explanationZh": "\"production\" 是一个名词，意思是大量制造商品的过程。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q262",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"malaria\".",
            "questionZh": "选出 \"malaria\" 最恰当的定义。",
            "options": [
              "A sweet sticky food made by bees",
              "The organ that pumps blood around the body",
              "Parasitic infection transmitted by mosquitoes",
              "A shape that is unclear because it moves or is out of focus"
            ],
            "optionsZh": [
              "蜂蜜",
              "心脏",
              "疟疾",
              "模糊"
            ],
            "correctAnswer": 2,
            "explanation": "\"malaria\" is a noun meaning Parasitic infection transmitted by mosquitoes. The correct option states that meaning directly.",
            "explanationZh": "\"malaria\" 是一个名词，意思是疟疾。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q266",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"foreshadow\".",
            "questionZh": "选出 \"foreshadow\" 最恰当的定义。",
            "options": [
              "To question after a completed operation",
              "Be a warning or indication of future events",
              "Set up on a permanent basis",
              "To have a relationship or connection with something else It describes a common action that people perform in m"
            ],
            "optionsZh": [
              "在完成行动后询问",
              "预示",
              "建立",
              "相关联"
            ],
            "correctAnswer": 1,
            "explanation": "\"foreshadow\" is a verb meaning Be a warning or indication of future events. The correct option states that meaning directly.",
            "explanationZh": "\"foreshadow\" 是一个动词，意思是预示。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q269",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"consultancy\".",
            "questionZh": "选出 \"consultancy\" 最恰当的定义。",
            "options": [
              "The act of persuading.”.",
              "A wetland area.” is worth reading twice for the context.",
              "A firm providing expert advice in a particular field",
              "A change that makes something better"
            ],
            "optionsZh": [
              "说服",
              "沼泽地",
              "在某一领域提供专家建议的公司",
              "改进"
            ],
            "correctAnswer": 2,
            "explanation": "\"consultancy\" is a noun meaning A firm providing expert advice in a particular field. The correct option states that meaning directly.",
            "explanationZh": "\"consultancy\" 是一个名词，意思是在某一领域提供专家建议的公司。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q273",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"hiv\".",
            "questionZh": "选出 \"hiv\" 最恰当的定义。",
            "options": [
              "The quality of being generous",
              "A displayed work.”.",
              "Human immunodeficiency virus",
              "A list of things to be discussed at a meeting"
            ],
            "optionsZh": [
              "慷慨",
              "展品",
              "人类免疫缺陷病毒",
              "议程"
            ],
            "correctAnswer": 2,
            "explanation": "\"hiv\" is a noun meaning Human immunodeficiency virus. The correct option states that meaning directly.",
            "explanationZh": "\"hiv\" 是一个名词，意思是人类免疫缺陷病毒。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q277",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"intermediate\".",
            "questionZh": "选出 \"intermediate\" 最恰当的定义。",
            "options": [
              "Covering every possible detail or aspect of something It describes a quality that people notice in everyday si",
              "Containing acid.” shows how it is used in a complete sentence.",
              "Intermediate describes someone or something that is coming between two stages, and it is used when a quality n",
              "Very important or expressing careful judgment It describes a quality that people notice in everyday situations"
            ],
            "optionsZh": [
              "详尽的",
              "酸性的",
              "中间的",
              "关键的"
            ],
            "correctAnswer": 2,
            "explanation": "\"intermediate\" is a adjective meaning Intermediate describes someone or something that is coming between two stages, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"intermediate\" 是一个形容词，意思是中间的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q281",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"SQL\".",
            "questionZh": "选出 \"SQL\" 最恰当的定义。",
            "options": [
              "To lose or cause to lose.” shows how it is used in a complete sentence.",
              "Structured query language",
              "A line showing events in time",
              "Breakdown of norms."
            ],
            "optionsZh": [
              "失败",
              "结构化查询语言",
              "时间线",
              "失范"
            ],
            "correctAnswer": 1,
            "explanation": "\"SQL\" is a noun meaning Structured query language. The correct option states that meaning directly.",
            "explanationZh": "\"SQL\" 是一个名词，意思是结构化查询语言。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q285",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"co-founder\".",
            "questionZh": "选出 \"co-founder\" 最恰当的定义。",
            "options": [
              "The purpose or role of something",
              "The quality of being honest and direct",
              "A substance that releases OH-",
              "A person who established a company together with another"
            ],
            "optionsZh": [
              "功能",
              "坦率",
              "碱",
              "与另一人共同创立公司的人"
            ],
            "correctAnswer": 3,
            "explanation": "\"co-founder\" is a noun meaning A person who established a company together with another. The correct option states that meaning directly.",
            "explanationZh": "\"co-founder\" 是一个名词，意思是与另一人共同创立公司的人。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q289",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"capacious\".",
            "questionZh": "选出 \"capacious\" 最恰当的定义。",
            "options": [
              "Possible and practical.",
              "Having a lot of space inside",
              "Obviously bad or wrong and done openly without shame It describes a quality that people notice in everyday sit",
              "Having a pleasant taste.”."
            ],
            "optionsZh": [
              "可能且实用的",
              "内部空间很大的",
              "公然的",
              "美味的"
            ],
            "correctAnswer": 1,
            "explanation": "\"capacious\" is a adjective meaning Having a lot of space inside. The correct option states that meaning directly.",
            "explanationZh": "\"capacious\" 是一个形容词，意思是内部空间很大的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q293",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"deduct\".",
            "questionZh": "选出 \"deduct\" 最恰当的定义。",
            "options": [
              "To subtract an amount from a total",
              "Persuade someone, or cause something",
              "To observe.” clarify which sense is meant.",
              "Make something longer or wider by pulling"
            ],
            "optionsZh": [
              "从总数中减去一笔金额",
              "引起，劝诱",
              "监测",
              "伸展，拉伸"
            ],
            "correctAnswer": 0,
            "explanation": "\"deduct\" is a verb meaning To subtract an amount from a total. The correct option states that meaning directly.",
            "explanationZh": "\"deduct\" 是一个动词，意思是从总数中减去一笔金额。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q296",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"smooth\".",
            "questionZh": "选出 \"smooth\" 最恰当的定义。",
            "options": [
              "Certain to happen, unavoidable",
              "Even and not rough.”.",
              "Having a single central authority",
              "Willing to give more than expected"
            ],
            "optionsZh": [
              "不可避免的",
              "光滑的",
              "单一的",
              "慷慨的"
            ],
            "correctAnswer": 1,
            "explanation": "\"smooth\" is a adjective meaning Even and not rough.”.. The correct option states that meaning directly.",
            "explanationZh": "\"smooth\" 是一个形容词，意思是光滑的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q300",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"atherosclerosis\".",
            "questionZh": "选出 \"atherosclerosis\" 最恰当的定义。",
            "options": [
              "Inherited traditions and monuments",
              "Hardening of arteries from plaque buildup",
              "A deep round container used for cooking",
              "A senior male servant in a large house"
            ],
            "optionsZh": [
              "遗产",
              "因斑块堆积导致的动脉硬化",
              "锅，罐",
              "管家"
            ],
            "correctAnswer": 1,
            "explanation": "\"atherosclerosis\" is a noun meaning Hardening of arteries from plaque buildup. The correct option states that meaning directly.",
            "explanationZh": "\"atherosclerosis\" 是一个名词，意思是因斑块堆积导致的动脉硬化。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q304",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"misdemeanor\".",
            "questionZh": "选出 \"misdemeanor\" 最恰当的定义。",
            "options": [
              "Advantages or perks provided to employees",
              "Less serious criminal offense",
              "Viral infection affecting the brain",
              "Disease or enlargement of lymph nodes"
            ],
            "optionsZh": [
              "福利",
              "较不严重的刑事犯罪",
              "狂犬病",
              "淋巴结疾病或肿大"
            ],
            "correctAnswer": 1,
            "explanation": "\"misdemeanor\" is a noun meaning Less serious criminal offense. The correct option states that meaning directly.",
            "explanationZh": "\"misdemeanor\" 是一个名词，意思是较不严重的刑事犯罪。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q308",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"throne\".",
            "questionZh": "选出 \"throne\" 最恰当的定义。",
            "options": [
              "Collection of related data",
              "A royal seat.” narrows the meaning.",
              "Marine invertebrate forming reefs",
              "Popular contemporary music"
            ],
            "optionsZh": [
              "相关数据的集合",
              "王位",
              "珊瑚",
              "流行音乐"
            ],
            "correctAnswer": 1,
            "explanation": "\"throne\" is a noun meaning A royal seat.” narrows the meaning.. The correct option states that meaning directly.",
            "explanationZh": "\"throne\" 是一个名词，意思是王位。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q312",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"mural\".",
            "questionZh": "选出 \"mural\" 最恰当的定义。",
            "options": [
              "Large painting on a wall.",
              "A two-hundredth anniversary",
              "A god or goddess.",
              "Systems programming language"
            ],
            "optionsZh": [
              "墙上的大型绘画",
              "两百周年",
              "神",
              "系统编程语言"
            ],
            "correctAnswer": 0,
            "explanation": "\"mural\" is a noun meaning Large painting on a wall.. The correct option states that meaning directly.",
            "explanationZh": "\"mural\" 是一个名词，意思是墙上的大型绘画。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q316",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cement\".",
            "questionZh": "选出 \"cement\" 最恰当的定义。",
            "options": [
              "The quality of being new, or a new thing",
              "A member of the original people of a country",
              "The process of producing offspring",
              "A gray powder used in building or to make a relationship stronger"
            ],
            "optionsZh": [
              "新奇",
              "土著居民",
              "繁殖",
              "水泥"
            ],
            "correctAnswer": 3,
            "explanation": "\"cement\" is a noun meaning A gray powder used in building or to make a relationship stronger. The correct option states that meaning directly.",
            "explanationZh": "\"cement\" 是一个名词，意思是水泥。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q320",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"adjudicate\".",
            "questionZh": "选出 \"adjudicate\" 最恰当的定义。",
            "options": [
              "To make something weaker, smaller, or less severe It describes a common action that people perform in many sit",
              "Stick firmly to something or follow a rule",
              "To polarise means to divide into opposing groups, especially when someone makes a deliberate choice in a parti",
              "To make a formal judgment on a disputed matter"
            ],
            "optionsZh": [
              "减弱",
              "遵守，黏附",
              "两极分化",
              "对有争议事项作出正式判决"
            ],
            "correctAnswer": 3,
            "explanation": "\"adjudicate\" is a verb meaning To make a formal judgment on a disputed matter. The correct option states that meaning directly.",
            "explanationZh": "\"adjudicate\" 是一个动词，意思是对有争议事项作出正式判决。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q323",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cite\".",
            "questionZh": "选出 \"cite\" 最恰当的定义。",
            "options": [
              "Mention something as an example or source",
              "Leave or give up something completely",
              "Order someone not to do something",
              "Examine in detail.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "引用",
              "抛弃",
              "禁止",
              "分析"
            ],
            "correctAnswer": 0,
            "explanation": "\"cite\" is a verb meaning Mention something as an example or source. The correct option states that meaning directly.",
            "explanationZh": "\"cite\" 是一个动词，意思是引用。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q326",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"clause\".",
            "questionZh": "选出 \"clause\" 最恰当的定义。",
            "options": [
              "Selling additional products to existing customers. This is the sense used for “向现有客户销售额外产品” in the entry for c",
              "Respect and warm approval for someone",
              "A section of a legal document",
              "A landed estate.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "向现有客户销售额外产品",
              "钦佩",
              "条款",
              "庄园"
            ],
            "correctAnswer": 2,
            "explanation": "\"clause\" is a noun meaning A section of a legal document. The correct option states that meaning directly.",
            "explanationZh": "\"clause\" 是一个名词，意思是条款。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q330",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"leadership\".",
            "questionZh": "选出 \"leadership\" 最恰当的定义。",
            "options": [
              "The action of leading a group or organization",
              "The act of chasing or trying to achieve something",
              "The triangular area at a river mouth",
              "Distrust of human motives"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "追求",
              "三角洲",
              "犬儒主义"
            ],
            "correctAnswer": 0,
            "explanation": "\"leadership\" is a noun meaning The action of leading a group or organization. The correct option states that meaning directly.",
            "explanationZh": "\"leadership\" 是一个名词，意思是领导一个团队或组织的行为。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q334",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"press\".",
            "questionZh": "选出 \"press\" 最恰当的定义。",
            "options": [
              "A seemingly contradictory statement",
              "Things you own, or land and buildings",
              "A printing establishment.”.",
              "The lower part of the leg"
            ],
            "optionsZh": [
              "悖论",
              "财产",
              "出版社",
              "脚"
            ],
            "correctAnswer": 2,
            "explanation": "\"press\" is a noun meaning A printing establishment.”.. The correct option states that meaning directly.",
            "explanationZh": "\"press\" 是一个名词，意思是出版社。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q338",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"legend\".",
            "questionZh": "选出 \"legend\" 最恰当的定义。",
            "options": [
              "Security assertion markup language",
              "Special knowledge or skill in a subject",
              "A traditional story often historical",
              "Policy protecting domestic industries"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "专业知识",
              "传说",
              "保护国内产业的政策"
            ],
            "correctAnswer": 2,
            "explanation": "\"legend\" is a noun meaning A traditional story often historical. The correct option states that meaning directly.",
            "explanationZh": "\"legend\" 是一个名词，意思是传说。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q342",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"diminution\".",
            "questionZh": "选出 \"diminution\" 最恰当的定义。",
            "options": [
              "Fourteen-line poem.",
              "A reduction in size, extent, or importance",
              "A ruler with great power.”.",
              "A short personal story used to illustrate a point"
            ],
            "optionsZh": [
              "十四行诗",
              "在大小、范围或重要性上的减少",
              "专制者",
              "轶事"
            ],
            "correctAnswer": 1,
            "explanation": "\"diminution\" is a noun meaning A reduction in size, extent, or importance. The correct option states that meaning directly.",
            "explanationZh": "\"diminution\" 是一个名词，意思是在大小、范围或重要性上的减少。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q346",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"culmination\".",
            "questionZh": "选出 \"culmination\" 最恰当的定义。",
            "options": [
              "The highest or climactic point",
              "The belief in military strength",
              "Income generated from sales of goods or services",
              "A thick wire used to carry electricity or television signals"
            ],
            "optionsZh": [
              "最高点或高潮",
              "军国主义",
              "从销售商品或服务中产生的收入",
              "电缆"
            ],
            "correctAnswer": 0,
            "explanation": "\"culmination\" is a noun meaning The highest or climactic point. The correct option states that meaning directly.",
            "explanationZh": "\"culmination\" 是一个名词，意思是最高点或高潮。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q350",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"foundation\".",
            "questionZh": "选出 \"foundation\" 最恰当的定义。",
            "options": [
              "The ideology of the Nazi party",
              "Typed superset of JavaScript",
              "The base on which something is built or an organization that gives money",
              "The universe as an ordered system"
            ],
            "optionsZh": [
              "纳粹主义",
              "JavaScript的类型化超集",
              "基础",
              "宇宙"
            ],
            "correctAnswer": 2,
            "explanation": "\"foundation\" is a noun meaning The base on which something is built or an organization that gives money. The correct option states that meaning directly.",
            "explanationZh": "\"foundation\" 是一个名词，意思是基础。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q354",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"operate\".",
            "questionZh": "选出 \"operate\" 最恰当的定义。",
            "options": [
              "To enlist means to join the army or enrol someone, especially when someone makes a deliberate choice in a part",
              "Control the functioning of",
              "Give someone a task or duty",
              "To ask someone to come to an event"
            ],
            "optionsZh": [
              "参军",
              "操作",
              "分配",
              "邀请"
            ],
            "correctAnswer": 1,
            "explanation": "\"operate\" is a verb meaning Control the functioning of. The correct option states that meaning directly.",
            "explanationZh": "\"operate\" 是一个动词，意思是操作。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q358",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"dilute\".",
            "questionZh": "选出 \"dilute\" 最恰当的定义。",
            "options": [
              "Make a liquid weaker by adding water",
              "To found means to establish an organisation, especially when someone makes a deliberate choice in a particular",
              "To combine two or more things into one",
              "To take goods or a message to a particular person or place"
            ],
            "optionsZh": [
              "稀释",
              "建立",
              "合并",
              "递送"
            ],
            "correctAnswer": 0,
            "explanation": "\"dilute\" is a verb meaning Make a liquid weaker by adding water. The correct option states that meaning directly.",
            "explanationZh": "\"dilute\" 是一个动词，意思是稀释。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q362",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"elastic\".",
            "questionZh": "选出 \"elastic\" 最恰当的定义。",
            "options": [
              "Relating to bureaucracy.” narrows the meaning.",
              "Able to do something well",
              "Able to stretch and return to its original shape It describes a quality that people notice in everyday situati",
              "Of communication.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "官僚的",
              "有能力的",
              "有弹性的",
              "交流的"
            ],
            "correctAnswer": 2,
            "explanation": "\"elastic\" is a adjective meaning Able to stretch and return to its original shape It describes a quality that people notice in everyday situations.. The correct option states that meaning directly.",
            "explanationZh": "\"elastic\" 是一个形容词，意思是有弹性的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q366",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fundamental\".",
            "questionZh": "选出 \"fundamental\" 最恰当的定义。",
            "options": [
              "Very attentive to and concerned about accuracy",
              "Following traditional beliefs",
              "Forming a necessary base or core",
              "Arable describes someone or something that is suitable for farming, and it is used when a quality needs to be "
            ],
            "optionsZh": [
              "非常关注细节和准确性的",
              "正统的",
              "基本的",
              "可耕的"
            ],
            "correctAnswer": 2,
            "explanation": "\"fundamental\" is a adjective meaning Forming a necessary base or core. The correct option states that meaning directly.",
            "explanationZh": "\"fundamental\" 是一个形容词，意思是基本的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q370",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cajole\".",
            "questionZh": "选出 \"cajole\" 最恰当的定义。",
            "options": [
              "To codify means to organise rules into a written system, especially when someone makes a deliberate choice in ",
              "To join means to become part of a group, especially when someone makes a deliberate choice in a particular sit",
              "To put something together with another thing or increase an amount",
              "To persuade someone to do something using flattery or gentle pressure"
            ],
            "optionsZh": [
              "编成法典",
              "加入",
              "增加",
              "哄劝"
            ],
            "correctAnswer": 3,
            "explanation": "\"cajole\" is a verb meaning To persuade someone to do something using flattery or gentle pressure. The correct option states that meaning directly.",
            "explanationZh": "\"cajole\" 是一个动词，意思是哄劝。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q373",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"underestimate\".",
            "questionZh": "选出 \"underestimate\" 最恰当的定义。",
            "options": [
              "To enslave means to make someone a slave, especially when someone makes a deliberate choice in a particular si",
              "To underestimate means to guess too low a value for something, especially when someone makes a deliberate choi",
              "To mount means to climb or increase, especially when someone makes a deliberate choice in a particular situati",
              "To buy goods from stores.” clarify which sense is meant."
            ],
            "optionsZh": [
              "奴役",
              "低估",
              "登上",
              "购物"
            ],
            "correctAnswer": 1,
            "explanation": "\"underestimate\" is a verb meaning To underestimate means to guess too low a value for something, especially when someone makes a deliberate choice in a particular situation.. The correct option states that meaning directly.",
            "explanationZh": "\"underestimate\" 是一个动词，意思是低估。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q377",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"region\".",
            "questionZh": "选出 \"region\" 最恰当的定义。",
            "options": [
              "A quotation from a text.” clarify which sense is meant.",
              "The ability to borrow money with a promise to repay",
              "The right to do something given by someone",
              "An area.”."
            ],
            "optionsZh": [
              "引语",
              "以承诺偿还为条件借款的能力",
              "许可",
              "地区"
            ],
            "correctAnswer": 3,
            "explanation": "\"region\" is a noun meaning An area.”.. The correct option states that meaning directly.",
            "explanationZh": "\"region\" 是一个名词，意思是地区。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q381",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"antithetical\".",
            "questionZh": "选出 \"antithetical\" 最恰当的定义。",
            "options": [
              "Minimal describes someone or something that is very small in amount, and it is used when a quality needs to be",
              "Loath describes someone or something that is unwilling to do something, and it is used when a quality needs to",
              "Avoidable describes someone or something that is able to be prevented, and it is used when a quality needs to ",
              "Directly opposed or contrasted"
            ],
            "optionsZh": [
              "极小的",
              "不愿的",
              "可避免的",
              "直接对立或对比的"
            ],
            "correctAnswer": 3,
            "explanation": "\"antithetical\" is a adjective meaning Directly opposed or contrasted. The correct option states that meaning directly.",
            "explanationZh": "\"antithetical\" 是一个形容词，意思是直接对立或对比的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q385",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"reprehensible\".",
            "questionZh": "选出 \"reprehensible\" 最恰当的定义。",
            "options": [
              "Marking the beginning.”.",
              "Of authority.”.",
              "Clear and definite, based on facts",
              "Deserving censure.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "就职的",
              "官方的",
              "具体的",
              "应受谴责的"
            ],
            "correctAnswer": 3,
            "explanation": "\"reprehensible\" is a adjective meaning Deserving censure.” is worth reading twice for the context.. The correct option states that meaning directly.",
            "explanationZh": "\"reprehensible\" 是一个形容词，意思是应受谴责的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q389",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"atom\".",
            "questionZh": "选出 \"atom\" 最恰当的定义。",
            "options": [
              "A sudden overthrow of government",
              "Firm and stable.”.",
              "The smallest unit of matter",
              "A round flat bread roll filled with a meat patty"
            ],
            "optionsZh": [
              "政变",
              "固体",
              "原子",
              "汉堡"
            ],
            "correctAnswer": 2,
            "explanation": "\"atom\" is a noun meaning The smallest unit of matter. The correct option states that meaning directly.",
            "explanationZh": "\"atom\" 是一个名词，意思是原子。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q392",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"resemble\".",
            "questionZh": "选出 \"resemble\" 最恰当的定义。",
            "options": [
              "Completely remove or get rid of",
              "To refuse to accept, believe, or use something It describes a common action that people perform in many situat",
              "Look like someone or something",
              "Represent as greater than it is"
            ],
            "optionsZh": [
              "消除",
              "拒绝",
              "像",
              "夸大"
            ],
            "correctAnswer": 2,
            "explanation": "\"resemble\" is a verb meaning Look like someone or something. The correct option states that meaning directly.",
            "explanationZh": "\"resemble\" 是一个动词，意思是像。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q395",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"manage\".",
            "questionZh": "选出 \"manage\" 最恰当的定义。",
            "options": [
              "Be in charge of.",
              "To advertise means to tell the public about a product, especially when someone makes a deliberate choice in a ",
              "To give up or yield.” is worth reading twice for the context.",
              "To intersect means to cross at a point, especially when someone makes a deliberate choice in a particular situ"
            ],
            "optionsZh": [
              "管理",
              "做广告",
              "投降",
              "相交"
            ],
            "correctAnswer": 0,
            "explanation": "\"manage\" is a verb meaning Be in charge of.. The correct option states that meaning directly.",
            "explanationZh": "\"manage\" 是一个动词，意思是管理。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q398",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"semaphore\".",
            "questionZh": "选出 \"semaphore\" 最恰当的定义。",
            "options": [
              "An imitation for comic effect",
              "An item that decorates something",
              "Inflammation of the abdominal lining",
              "A synchronization primitive"
            ],
            "optionsZh": [
              "模仿作品",
              "装饰品",
              "腹膜炎",
              "同步原语"
            ],
            "correctAnswer": 3,
            "explanation": "\"semaphore\" is a noun meaning A synchronization primitive. The correct option states that meaning directly.",
            "explanationZh": "\"semaphore\" 是一个名词，意思是同步原语。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q401",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sinusitis\".",
            "questionZh": "选出 \"sinusitis\" 最恰当的定义。",
            "options": [
              "The act of examining how things are alike or different",
              "A place where wild animals are kept for people to visit",
              "Inflammation of the sinuses",
              "A formal meeting or legislature"
            ],
            "optionsZh": [
              "比较",
              "动物园",
              "鼻窦炎",
              "国会"
            ],
            "correctAnswer": 2,
            "explanation": "\"sinusitis\" is a noun meaning Inflammation of the sinuses. The correct option states that meaning directly.",
            "explanationZh": "\"sinusitis\" 是一个名词，意思是鼻窦炎。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q405",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"bottom-line\".",
            "questionZh": "选出 \"bottom-line\" 最恰当的定义。",
            "options": [
              "Scene depicting future events",
              "The final net financial outcome",
              "Underactive thyroid gland",
              "High-level neural network API"
            ],
            "optionsZh": [
              "描绘未来场景的镜头",
              "最终的净财务结果",
              "甲状腺功能减退",
              "高级神经网络API"
            ],
            "correctAnswer": 1,
            "explanation": "\"bottom-line\" is a noun meaning The final net financial outcome. The correct option states that meaning directly.",
            "explanationZh": "\"bottom-line\" 是一个名词，意思是最终的净财务结果。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q409",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"overwhelming\".",
            "questionZh": "选出 \"overwhelming\" 最恰当的定义。",
            "options": [
              "Enchanting describes someone or something that is delightful and charming, and it is used when a quality needs",
              "Enduring hardship calmly.” clarify which sense is meant.",
              "Overwhelming describes someone or something that is very great or intense, and it is used when a quality needs",
              "Having a desire to harm others"
            ],
            "optionsZh": [
              "迷人的",
              "坚忍的",
              "压倒性的",
              "恶意的"
            ],
            "correctAnswer": 2,
            "explanation": "\"overwhelming\" is a adjective meaning Overwhelming describes someone or something that is very great or intense, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"overwhelming\" 是一个形容词，意思是压倒性的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q413",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"remission\".",
            "questionZh": "选出 \"remission\" 最恰当的定义。",
            "options": [
              "A reduction or disappearance of disease signs",
              "The ability to keep customers or employees over time",
              "Quantum correlation between particles",
              "The quality of being new, or a new thing"
            ],
            "optionsZh": [
              "缓解",
              "随着时间保留客户或员工的能力",
              "粒子之间的量子相关性",
              "新奇"
            ],
            "correctAnswer": 0,
            "explanation": "\"remission\" is a noun meaning A reduction or disappearance of disease signs. The correct option states that meaning directly.",
            "explanationZh": "\"remission\" 是一个名词，意思是缓解。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q417",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cartographer\".",
            "questionZh": "选出 \"cartographer\" 最恰当的定义。",
            "options": [
              "The system of serf labor.”.",
              "A person who makes maps.”.",
              "Extreme scarcity of food.” narrows the meaning.",
              "Chemical killing weeds.”."
            ],
            "optionsZh": [
              "农奴制",
              "制图师",
              "饥荒",
              "杀死杂草的化学品"
            ],
            "correctAnswer": 1,
            "explanation": "\"cartographer\" is a noun meaning A person who makes maps.”.. The correct option states that meaning directly.",
            "explanationZh": "\"cartographer\" 是一个名词，意思是制图师。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q421",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"employer\".",
            "questionZh": "选出 \"employer\" 最恰当的定义。",
            "options": [
              "A thin pointed tool used for sewing or giving medicine",
              "The act of being present, or the number of people present",
              "A person or company that pays workers for their labor",
              "The process of refining.”."
            ],
            "optionsZh": [
              "针",
              "出席",
              "为工人劳动支付报酬的人或公司",
              "精致"
            ],
            "correctAnswer": 2,
            "explanation": "\"employer\" is a noun meaning A person or company that pays workers for their labor. The correct option states that meaning directly.",
            "explanationZh": "\"employer\" 是一个名词，意思是为工人劳动支付报酬的人或公司。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q425",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"embolism\".",
            "questionZh": "选出 \"embolism\" 最恰当的定义。",
            "options": [
              "Cross-site request forgery",
              "Obstruction of a blood vessel by a clot",
              "Drama with exaggerated emotions",
              "The act of concluding a sale"
            ],
            "optionsZh": [
              "跨站请求伪造",
              "血栓阻塞血管",
              "情感夸张的戏剧",
              "成交"
            ],
            "correctAnswer": 1,
            "explanation": "\"embolism\" is a noun meaning Obstruction of a blood vessel by a clot. The correct option states that meaning directly.",
            "explanationZh": "\"embolism\" 是一个名词，意思是血栓阻塞血管。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q429",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"rainforest\".",
            "questionZh": "选出 \"rainforest\" 最恰当的定义。",
            "options": [
              "A wet tropical forest.”.",
              "Behavior that conforms to standards",
              "Influenza viral illness.”.",
              "Abnormal tissue growth.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "雨林",
              "体面",
              "流感病毒性疾病",
              "异常的组织生长"
            ],
            "correctAnswer": 0,
            "explanation": "\"rainforest\" is a noun meaning A wet tropical forest.”.. The correct option states that meaning directly.",
            "explanationZh": "\"rainforest\" 是一个名词，意思是雨林。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q432",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"chronic\".",
            "questionZh": "选出 \"chronic\" 最恰当的定义。",
            "options": [
              "Insistent describes someone or something that is demanding something firmly, and it is used when a quality nee",
              "Arranged in time order.” narrows the meaning.",
              "Extremely obvious and impossible to miss, often in a bad way",
              "Long-lasting and recurrent"
            ],
            "optionsZh": [
              "坚持的",
              "按时间顺序的",
              "显眼的",
              "慢性的"
            ],
            "correctAnswer": 3,
            "explanation": "\"chronic\" is a adjective meaning Long-lasting and recurrent. The correct option states that meaning directly.",
            "explanationZh": "\"chronic\" 是一个形容词，意思是慢性的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q436",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ceramics\".",
            "questionZh": "选出 \"ceramics\" 最恰当的定义。",
            "options": [
              "Blood clot formation in a vessel",
              "A talk between two or more people",
              "Art of making objects from clay",
              "A tangible product or outcome produced from a project"
            ],
            "optionsZh": [
              "血管内形成血栓",
              "对话",
              "用黏土制造物品的艺术",
              "项目产生的具体产品或成果"
            ],
            "correctAnswer": 2,
            "explanation": "\"ceramics\" is a noun meaning Art of making objects from clay. The correct option states that meaning directly.",
            "explanationZh": "\"ceramics\" 是一个名词，意思是用黏土制造物品的艺术。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q440",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"basic\".",
            "questionZh": "选出 \"basic\" 最恰当的定义。",
            "options": [
              "Providing a seamless experience across all customer channels",
              "Eager or quick to fight.” narrows the meaning.",
              "Not sacred.”.",
              "Simple and most important"
            ],
            "optionsZh": [
              "在所有客户渠道提供无缝体验的",
              "渴望或急于打架的",
              "世俗的",
              "基本的"
            ],
            "correctAnswer": 3,
            "explanation": "\"basic\" is a adjective meaning Simple and most important. The correct option states that meaning directly.",
            "explanationZh": "\"basic\" 是一个形容词，意思是基本的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q444",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"edible\".",
            "questionZh": "选出 \"edible\" 最恰当的定义。",
            "options": [
              "Eager describes someone or something that is strongly wanting something, and it is used when a quality needs t",
              "Not controlled by others.” clarify which sense is meant.",
              "Edible describes someone or something that is safe to eat, and it is used when a quality needs to be explained",
              "Serving as ornament.”."
            ],
            "optionsZh": [
              "渴望的",
              "独立的",
              "可食用的",
              "装饰的"
            ],
            "correctAnswer": 2,
            "explanation": "\"edible\" is a adjective meaning Edible describes someone or something that is safe to eat, and it is used when a quality needs to be explained clearly.. The correct option states that meaning directly.",
            "explanationZh": "\"edible\" 是一个形容词，意思是可食用的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q448",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"movement\".",
            "questionZh": "选出 \"movement\" 最恰当的定义。",
            "options": [
              "A grouped section of a poem",
              "All performers in a show.” shows how it is used in a complete sentence.",
              "A group working for change",
              "The system of governing a country"
            ],
            "optionsZh": [
              "诗节",
              "演员阵容",
              "运动",
              "政府"
            ],
            "correctAnswer": 2,
            "explanation": "\"movement\" is a noun meaning A group working for change. The correct option states that meaning directly.",
            "explanationZh": "\"movement\" 是一个名词，意思是运动。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q452",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"framework\".",
            "questionZh": "选出 \"framework\" 最恰当的定义。",
            "options": [
              "A long curved fruit.”.",
              "Platform for developing software",
              "The release of a patient from the hospital",
              "An imitation for comic effect"
            ],
            "optionsZh": [
              "香蕉",
              "用于开发软件的平台",
              "出院",
              "模仿作品"
            ],
            "correctAnswer": 1,
            "explanation": "\"framework\" is a noun meaning Platform for developing software. The correct option states that meaning directly.",
            "explanationZh": "\"framework\" 是一个名词，意思是用于开发软件的平台。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q456",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fuel\".",
            "questionZh": "选出 \"fuel\" 最恰当的定义。",
            "options": [
              "Disease of the heart muscle",
              "A medical procedure, or the way something works",
              "Platform for developing software",
              "A material burned to produce heat or power"
            ],
            "optionsZh": [
              "心肌疾病",
              "手术",
              "用于开发软件的平台",
              "燃料"
            ],
            "correctAnswer": 3,
            "explanation": "\"fuel\" is a noun meaning A material burned to produce heat or power. The correct option states that meaning directly.",
            "explanationZh": "\"fuel\" 是一个名词，意思是燃料。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q460",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"exponential\".",
            "questionZh": "选出 \"exponential\" 最恰当的定义。",
            "options": [
              "Containing irony.” clarify which sense is meant.",
              "Not allowing fluid to pass through",
              "Increasing at an increasingly rapid rate It describes a quality that people notice in everyday situations.",
              "Not present.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "讽刺的",
              "不让液体通过的",
              "指数级的",
              "缺席的"
            ],
            "correctAnswer": 2,
            "explanation": "\"exponential\" is a adjective meaning Increasing at an increasingly rapid rate It describes a quality that people notice in everyday situations.. The correct option states that meaning directly.",
            "explanationZh": "\"exponential\" 是一个形容词，意思是指数级的。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q464",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"coerce\".",
            "questionZh": "选出 \"coerce\" 最恰当的定义。",
            "options": [
              "Hold something and move it from one place to another",
              "Become or make larger.”.",
              "To persuade by force or threats",
              "To persuade someone to do something using flattery or gentle pressure"
            ],
            "optionsZh": [
              "搬运，携带",
              "扩大",
              "通过武力或威胁说服",
              "哄劝"
            ],
            "correctAnswer": 2,
            "explanation": "\"coerce\" is a verb meaning To persuade by force or threats. The correct option states that meaning directly.",
            "explanationZh": "\"coerce\" 是一个动词，意思是通过武力或威胁说服。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q468",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"incision\".",
            "questionZh": "选出 \"incision\" 最恰当的定义。",
            "options": [
              "The outer line or side of something",
              "A surgical cut.”.",
              "A person who lacks courage",
              "Water falling from clouds"
            ],
            "optionsZh": [
              "边缘",
              "手术切口",
              "懦夫",
              "雨"
            ],
            "correctAnswer": 1,
            "explanation": "\"incision\" is a noun meaning A surgical cut.”.. The correct option states that meaning directly.",
            "explanationZh": "\"incision\" 是一个名词，意思是手术切口。正确选项直接给出了这一含义。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q472",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"STI\".",
            "questionZh": "选出 \"STI\" 最恰当的定义。",
            "options": [
              "Working independently rather than for an employer",
              "A large heavy gun that fires metal balls",
              "Collection of reusable code",
              "Sexually transmitted infection"
            ],
            "optionsZh": [
              "独立工作而非为雇主工作",
              "大炮",
              "可重用代码的集合",
              "性传播感染"
            ],
            "correctAnswer": 3,
            "explanation": "\"STI\" is a noun meaning Sexually transmitted infection. The correct option states that meaning directly.",
            "explanationZh": "\"STI\" 是一个名词，意思是性传播感染。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q475",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ideological\".",
            "questionZh": "选出 \"ideological\" 最恰当的定义。",
            "options": [
              "Heavy describes someone or something that is weighing much, and it is used when a quality needs to be explaine",
              "Relating to ideology.” clarify which sense is meant.",
              "Of early 20th-c. movement",
              "Concerned with actual use rather than theory"
            ],
            "optionsZh": [
              "重的",
              "意识形态的",
              "现代主义的",
              "实际的"
            ],
            "correctAnswer": 1,
            "explanation": "\"ideological\" is a adjective meaning Relating to ideology.” clarify which sense is meant.. The correct option states that meaning directly.",
            "explanationZh": "\"ideological\" 是一个形容词，意思是意识形态的。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q479",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"Kanban\".",
            "questionZh": "选出 \"Kanban\" 最恰当的定义。",
            "options": [
              "Visual workflow management method",
              "The activity of setting prices for products",
              "A doctor who performs surgery",
              "A group of similar things close together"
            ],
            "optionsZh": [
              "可视化工作流管理方法",
              "为产品设定价格的活动",
              "外科医生",
              "群"
            ],
            "correctAnswer": 0,
            "explanation": "\"Kanban\" is a noun meaning Visual workflow management method. The correct option states that meaning directly.",
            "explanationZh": "\"Kanban\" 是一个名词，意思是可视化工作流管理方法。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q483",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"codify\".",
            "questionZh": "选出 \"codify\" 最恰当的定义。",
            "options": [
              "Go to see a person or place",
              "Put things in order.” narrows the meaning.",
              "To say that something is true without proof It describes a common action that people perform in many situation",
              "To codify means to organise rules into a written system, especially when someone makes a deliberate choice in "
            ],
            "optionsZh": [
              "参观",
              "安排",
              "声称",
              "编成法典"
            ],
            "correctAnswer": 3,
            "explanation": "\"codify\" is a verb meaning To codify means to organise rules into a written system, especially when someone makes a deliberate choice in a particular situation.. The correct option states that meaning directly.",
            "explanationZh": "\"codify\" 是一个动词，意思是编成法典。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q487",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"folklore\".",
            "questionZh": "选出 \"folklore\" 最恰当的定义。",
            "options": [
              "Practical contact with events",
              "Traditional beliefs and stories",
              "Legal classification of land use",
              "A room below ground level, usually under a house"
            ],
            "optionsZh": [
              "经验",
              "民俗",
              "分区",
              "地窖"
            ],
            "correctAnswer": 1,
            "explanation": "\"folklore\" is a noun meaning Traditional beliefs and stories. The correct option states that meaning directly.",
            "explanationZh": "\"folklore\" 是一个名词，意思是民俗。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q491",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sociological\".",
            "questionZh": "选出 \"sociological\" 最恰当的定义。",
            "options": [
              "Very thick or crowded together",
              "Of sociology.”.",
              "Anxious or apprehensive.”.",
              "Intense describes someone or something that is very strong or extreme, and it is used when a quality needs to "
            ],
            "optionsZh": [
              "密集的",
              "社会学的",
              "紧张的",
              "强烈的"
            ],
            "correctAnswer": 1,
            "explanation": "\"sociological\" is a adjective meaning Of sociology.”.. The correct option states that meaning directly.",
            "explanationZh": "\"sociological\" 是一个形容词，意思是社会学的。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q495",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"detect\".",
            "questionZh": "选出 \"detect\" 最恰当的定义。",
            "options": [
              "Discover or notice something",
              "To spread out widely or to become less concentrated It describes a common action that people perform in many s",
              "To introduce a new product or service to the market",
              "To wear away gradually.”."
            ],
            "optionsZh": [
              "察觉，检测",
              "扩散",
              "将新产品或服务推向市场",
              "侵蚀"
            ],
            "correctAnswer": 0,
            "explanation": "\"detect\" is a verb meaning Discover or notice something. The correct option states that meaning directly.",
            "explanationZh": "\"detect\" 是一个动词，意思是察觉，检测。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q499",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"abolition\".",
            "questionZh": "选出 \"abolition\" 最恰当的定义。",
            "options": [
              "The act of abolishing.”.",
              "Compliance with norm.” is worth reading twice for the context.",
              "A person who established a company together with another",
              "Minimally invasive joint examination"
            ],
            "optionsZh": [
              "废除",
              "从众",
              "与另一人共同创立公司的人",
              "微创关节检查"
            ],
            "correctAnswer": 0,
            "explanation": "\"abolition\" is a noun meaning The act of abolishing.”.. The correct option states that meaning directly.",
            "explanationZh": "\"abolition\" 是一个名词，意思是废除。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q503",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"hostile\".",
            "questionZh": "选出 \"hostile\" 最恰当的定义。",
            "options": [
              "Unanimous describes someone or something that is agreed by everyone, and it is used when a quality needs to be",
              "Impertinent describes someone or something that is rude or intruding on others, and it is used when a quality ",
              "Indomitable describes someone or something that is unable to be defeated, and it is used when a quality needs ",
              "Unfriendly and ready to argue"
            ],
            "optionsZh": [
              "一致的",
              "无礼的",
              "不屈不挠的",
              "敌对的"
            ],
            "correctAnswer": 3,
            "explanation": "\"hostile\" is a adjective meaning Unfriendly and ready to argue. The correct option states that meaning directly.",
            "explanationZh": "\"hostile\" 是一个形容词，意思是敌对的。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q507",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"compose\".",
            "questionZh": "选出 \"compose\" 最恰当的定义。",
            "options": [
              "Say that someone has done something wrong",
              "To create music.”.",
              "To light something up or to explain and clarify an idea",
              "To exhaust means to use up completely, especially when someone makes a deliberate choice in a particular situa"
            ],
            "optionsZh": [
              "指控",
              "作曲",
              "照亮",
              "耗尽"
            ],
            "correctAnswer": 1,
            "explanation": "\"compose\" is a verb meaning To create music.”.. The correct option states that meaning directly.",
            "explanationZh": "\"compose\" 是一个动词，意思是作曲。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q511",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"detest\".",
            "questionZh": "选出 \"detest\" 最恰当的定义。",
            "options": [
              "To detest means to hate something strongly, especially when someone makes a deliberate choice in a particular ",
              "Gradually decrease in strength",
              "Control someone or something unfairly",
              "Decide something after thinking about it"
            ],
            "optionsZh": [
              "厌恶",
              "逐渐减弱",
              "操纵",
              "得出结论"
            ],
            "correctAnswer": 0,
            "explanation": "\"detest\" is a verb meaning To detest means to hate something strongly, especially when someone makes a deliberate choice in a particular situation.. The correct option states that meaning directly.",
            "explanationZh": "\"detest\" 是一个动词，意思是厌恶。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q515",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"crystallize\".",
            "questionZh": "选出 \"crystallize\" 最恰当的定义。",
            "options": [
              "To masquerade means to pretend to be something one is not, especially when someone makes a deliberate choice i",
              "To form crystals.”.",
              "Find the size or amount of something",
              "Improve the quality or value of something"
            ],
            "optionsZh": [
              "假装",
              "结晶",
              "测量",
              "丰富"
            ],
            "correctAnswer": 1,
            "explanation": "\"crystallize\" is a verb meaning To form crystals.”.. The correct option states that meaning directly.",
            "explanationZh": "\"crystallize\" 是一个动词，意思是结晶。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q518",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"abacus\".",
            "questionZh": "选出 \"abacus\" 最恰当的定义。",
            "options": [
              "An old counting tool with beads on rods",
              "The capacity to accept delay without anger",
              "A small cupboard or room for keeping clothes",
              "The process of breaking apart"
            ],
            "optionsZh": [
              "算盘",
              "耐心",
              "壁橱",
              "瓦解"
            ],
            "correctAnswer": 0,
            "explanation": "\"abacus\" is a noun meaning An old counting tool with beads on rods. The correct option states that meaning directly.",
            "explanationZh": "\"abacus\" 是一个名词，意思是算盘。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q522",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"stoicism\".",
            "questionZh": "选出 \"stoicism\" 最恰当的定义。",
            "options": [
              "Endurance of pain without complaint",
              "Rule by a despot.” narrows the meaning.",
              "The sister of your father or mother, or your uncle's wife",
              "Maker of silver objects.” is worth reading twice for the context."
            ],
            "optionsZh": [
              "斯多葛主义",
              "专制统治",
              "姑姑",
              "银器的制造者"
            ],
            "correctAnswer": 0,
            "explanation": "\"stoicism\" is a noun meaning Endurance of pain without complaint. The correct option states that meaning directly.",
            "explanationZh": "\"stoicism\" 是一个名词，意思是斯多葛主义。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q526",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"theology\".",
            "questionZh": "选出 \"theology\" 最恰当的定义。",
            "options": [
              "A finger or toe, or one of the numerals 0 to 9",
              "A person competing in a contest",
              "The study of God and religion",
              "A range of colors used by an artist"
            ],
            "optionsZh": [
              "数字",
              "参赛者",
              "神学",
              "调色板"
            ],
            "correctAnswer": 2,
            "explanation": "\"theology\" is a noun meaning The study of God and religion. The correct option states that meaning directly.",
            "explanationZh": "\"theology\" 是一个名词，意思是神学。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q530",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"reengineering\".",
            "questionZh": "选出 \"reengineering\" 最恰当的定义。",
            "options": [
              "The dim light of early evening",
              "The redesign of business processes for greater efficiency",
              "A person who seeks mystical truth",
              "The act of looking after someone or something and being careful"
            ],
            "optionsZh": [
              "黄昏",
              "为提高效率而重新设计业务流程",
              "神秘主义者",
              "关心"
            ],
            "correctAnswer": 1,
            "explanation": "\"reengineering\" is a noun meaning The redesign of business processes for greater efficiency. The correct option states that meaning directly.",
            "explanationZh": "\"reengineering\" 是一个名词，意思是为提高效率而重新设计业务流程。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q534",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"exposure\".",
            "questionZh": "选出 \"exposure\" 最恰当的定义。",
            "options": [
              "A significant event or achievement in a project",
              "Practical knowledge or skill in a particular field",
              "The amount of light reaching film",
              "The quality of being selfless"
            ],
            "optionsZh": [
              "项目中的重大事件或成就",
              "某一领域的实践知识或技能",
              "曝光",
              "无私"
            ],
            "correctAnswer": 2,
            "explanation": "\"exposure\" is a noun meaning The amount of light reaching film. The correct option states that meaning directly.",
            "explanationZh": "\"exposure\" 是一个名词，意思是曝光。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q538",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"labyrinth\".",
            "questionZh": "选出 \"labyrinth\" 最恰当的定义。",
            "options": [
              "Molten rock from volcano.” is worth reading twice for the context.",
              "A formal statement given in court",
              "A complicated maze of paths",
              "An area.”."
            ],
            "optionsZh": [
              "熔岩",
              "证词",
              "迷宫",
              "地区"
            ],
            "correctAnswer": 2,
            "explanation": "\"labyrinth\" is a noun meaning A complicated maze of paths. The correct option states that meaning directly.",
            "explanationZh": "\"labyrinth\" 是一个名词，意思是迷宫。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q542",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"SAML\".",
            "questionZh": "选出 \"SAML\" 最恰当的定义。",
            "options": [
              "Expenses not directly tied to producing goods",
              "The mixture of gases we breathe",
              "Security assertion markup language",
              "The act of redeeming.”."
            ],
            "optionsZh": [
              "与生产商品没有直接关系的费用",
              "空气",
              "安全断言标记语言",
              "救赎"
            ],
            "correctAnswer": 2,
            "explanation": "\"SAML\" is a noun meaning Security assertion markup language. The correct option states that meaning directly.",
            "explanationZh": "\"SAML\" 是一个名词，意思是安全断言标记语言。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q546",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"liaise\".",
            "questionZh": "选出 \"liaise\" 最恰当的定义。",
            "options": [
              "Eat, drink, or use up.” narrows the meaning.",
              "To return means to come or go back, especially when someone makes a deliberate choice in a particular situatio",
              "To communicate and cooperate between groups",
              "Become involved to change a situation"
            ],
            "optionsZh": [
              "消费",
              "返回",
              "在团体之间进行沟通和合作",
              "干预"
            ],
            "correctAnswer": 2,
            "explanation": "\"liaise\" is a verb meaning To communicate and cooperate between groups. The correct option states that meaning directly.",
            "explanationZh": "\"liaise\" 是一个动词，意思是在团体之间进行沟通和合作。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q549",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"erode\".",
            "questionZh": "选出 \"erode\" 最恰当的定义。",
            "options": [
              "To serve means to provide food or help, especially when someone makes a deliberate choice in a particular situ",
              "Explain or make something clear by examples",
              "To wear away gradually.”.",
              "To question after a completed operation"
            ],
            "optionsZh": [
              "服务",
              "说明",
              "侵蚀",
              "在完成行动后询问"
            ],
            "correctAnswer": 2,
            "explanation": "\"erode\" is a verb meaning To wear away gradually.”.. The correct option states that meaning directly.",
            "explanationZh": "\"erode\" 是一个动词，意思是侵蚀。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q552",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"deforestation\".",
            "questionZh": "选出 \"deforestation\" 最恰当的定义。",
            "options": [
              "A tall structure.",
              "Something given to the winner of a competition",
              "Clearing of forests.”.",
              "A tool used for shaving hair"
            ],
            "optionsZh": [
              "塔",
              "奖品",
              "森林的砍伐",
              "剃须刀"
            ],
            "correctAnswer": 2,
            "explanation": "\"deforestation\" is a noun meaning Clearing of forests.”.. The correct option states that meaning directly.",
            "explanationZh": "\"deforestation\" 是一个名词，意思是森林的砍伐。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q556",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"spirituality\".",
            "questionZh": "选出 \"spirituality\" 最恰当的定义。",
            "options": [
              "The quality of being spiritual",
              "Traditional beliefs and stories",
              "The power of thinking logically",
              "Legal principle preventing denial of facts"
            ],
            "optionsZh": [
              "灵性",
              "民俗",
              "理性",
              "阻止否认事实的法律原则"
            ],
            "correctAnswer": 0,
            "explanation": "\"spirituality\" is a noun meaning The quality of being spiritual. The correct option states that meaning directly.",
            "explanationZh": "\"spirituality\" 是一个名词，意思是灵性。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q560",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"craftsman\".",
            "questionZh": "选出 \"craftsman\" 最恰当的定义。",
            "options": [
              "A skilled worker.” shows how it is used in a complete sentence.",
              "Distributed version control system",
              "A person who travels regularly to work",
              "Forming objects by pouring material"
            ],
            "optionsZh": [
              "工匠",
              "分布式版本控制系统",
              "通勤者",
              "通过浇注材料形成物体"
            ],
            "correctAnswer": 0,
            "explanation": "\"craftsman\" is a noun meaning A skilled worker.” shows how it is used in a complete sentence.. The correct option states that meaning directly.",
            "explanationZh": "\"craftsman\" 是一个名词，意思是工匠。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q564",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"archaeological\".",
            "questionZh": "选出 \"archaeological\" 最恰当的定义。",
            "options": [
              "Close in distance.” is worth reading twice for the context.",
              "Relating to archaeology.”.",
              "Spread across multiple products, markets, or investments",
              "A production strategy minimizing inventory holding"
            ],
            "optionsZh": [
              "近的",
              "考古学的",
              "分散在多种产品、市场或投资中的",
              "最小化库存的生产策略"
            ],
            "correctAnswer": 1,
            "explanation": "\"archaeological\" is a adjective meaning Relating to archaeology.”.. The correct option states that meaning directly.",
            "explanationZh": "\"archaeological\" 是一个形容词，意思是考古学的。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q568",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"simulation\".",
            "questionZh": "选出 \"simulation\" 最恰当的定义。",
            "options": [
              "Imitation of a process.”.",
              "A set of written questions used to collect information",
              "The main title of a news story",
              "The action of describing or portraying something precisely"
            ],
            "optionsZh": [
              "对过程的模拟",
              "问卷",
              "标题",
              "描述"
            ],
            "correctAnswer": 0,
            "explanation": "\"simulation\" is a noun meaning Imitation of a process.”.. The correct option states that meaning directly.",
            "explanationZh": "\"simulation\" 是一个名词，意思是对过程的模拟。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q572",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"pursue\".",
            "questionZh": "选出 \"pursue\" 最恰当的定义。",
            "options": [
              "To meet someone or experience something, often unexpectedly It describes a common action that people perform i",
              "Follow or try to achieve something over time",
              "To rid means to remove something unwanted, especially when someone makes a deliberate choice in a particular s",
              "Set up on a permanent basis"
            ],
            "optionsZh": [
              "遇到",
              "追求",
              "摆脱",
              "建立"
            ],
            "correctAnswer": 1,
            "explanation": "\"pursue\" is a verb meaning Follow or try to achieve something over time. The correct option states that meaning directly.",
            "explanationZh": "\"pursue\" 是一个动词，意思是追求。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q576",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"allele\".",
            "questionZh": "选出 \"allele\" 最恰当的定义。",
            "options": [
              "A determined attempt.” clarify which sense is meant.",
              "Person performing in film",
              "A variant of a gene.”.",
              "The act of setting free.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "努力",
              "电影演员",
              "等位基因",
              "解放"
            ],
            "correctAnswer": 2,
            "explanation": "\"allele\" is a noun meaning A variant of a gene.”.. The correct option states that meaning directly.",
            "explanationZh": "\"allele\" 是一个名词，意思是等位基因。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q580",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fraud\".",
            "questionZh": "选出 \"fraud\" 最恰当的定义。",
            "options": [
              "A presentation of an idea to persuade others",
              "Content security policy header",
              "Disease or enlargement of lymph nodes",
              "Deliberate deception.” narrows the meaning."
            ],
            "optionsZh": [
              "推介",
              "内容安全策略标头",
              "淋巴结疾病或肿大",
              "蓄意欺骗"
            ],
            "correctAnswer": 3,
            "explanation": "\"fraud\" is a noun meaning Deliberate deception.” narrows the meaning.. The correct option states that meaning directly.",
            "explanationZh": "\"fraud\" 是一个名词，意思是蓄意欺骗。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q584",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"canon\".",
            "questionZh": "选出 \"canon\" 最恰当的定义。",
            "options": [
              "Shaping molten glass by blowing",
              "A microscopic organism.”.",
              "A collection of sacred texts",
              "Imaging using ultrasound waves"
            ],
            "optionsZh": [
              "通过吹制塑造熔融玻璃",
              "微生物",
              "正典",
              "使用超声波的成像"
            ],
            "correctAnswer": 2,
            "explanation": "\"canon\" is a noun meaning A collection of sacred texts. The correct option states that meaning directly.",
            "explanationZh": "\"canon\" 是一个名词，意思是正典。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q588",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"exclusion\".",
            "questionZh": "选出 \"exclusion\" 最恰当的定义。",
            "options": [
              "Something inherited from the past",
              "The act of excluding.” is worth reading twice for the context.",
              "A repeated section of a song",
              "A philosophy emphasizing reality"
            ],
            "optionsZh": [
              "遗产",
              "排斥",
              "副歌",
              "现实主义"
            ],
            "correctAnswer": 1,
            "explanation": "\"exclusion\" is a noun meaning The act of excluding.” is worth reading twice for the context.. The correct option states that meaning directly.",
            "explanationZh": "\"exclusion\" 是一个名词，意思是排斥。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q592",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cross-sectional\".",
            "questionZh": "选出 \"cross-sectional\" 最恰当的定义。",
            "options": [
              "Eligible describes someone or something that is qualified to do something, and it is used when a quality needs",
              "Based on democracy.”.",
              "Observing data at a single point in time",
              "Done by one side only.” shows how it is used in a complete sentence."
            ],
            "optionsZh": [
              "合格的",
              "民主的",
              "横截面的",
              "仅由一方完成"
            ],
            "correctAnswer": 2,
            "explanation": "\"cross-sectional\" is a adjective meaning Observing data at a single point in time. The correct option states that meaning directly.",
            "explanationZh": "\"cross-sectional\" 是一个形容词，意思是横截面的。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q596",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ETL\".",
            "questionZh": "选出 \"ETL\" 最恰当的定义。",
            "options": [
              "A feeling of shock and disappointment",
              "Practice of focused attention",
              "Extract, transform, and load process",
              "A learned person.”."
            ],
            "optionsZh": [
              "惊愕",
              "专注注意力的练习",
              "提取、转换和加载过程",
              "学者"
            ],
            "correctAnswer": 2,
            "explanation": "\"ETL\" is a noun meaning Extract, transform, and load process. The correct option states that meaning directly.",
            "explanationZh": "\"ETL\" 是一个名词，意思是提取、转换和加载过程。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q600",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"notation\".",
            "questionZh": "选出 \"notation\" 最恰当的定义。",
            "options": [
              "A general description without details",
              "Written system for music.”.",
              "A large salt water body.” shows how it is used in a complete sentence.",
              "A flower on a tree, or the period when trees flower"
            ],
            "optionsZh": [
              "概述",
              "记谱法",
              "海",
              "花"
            ],
            "correctAnswer": 1,
            "explanation": "\"notation\" is a noun meaning Written system for music.”.. The correct option states that meaning directly.",
            "explanationZh": "\"notation\" 是一个名词，意思是记谱法。正确选项直接给出了这一含义。",
            "difficulty": "hard",
            "estimatedTime": 50
          }
        ]
      }
    ],
    "totalQuestions": 154,
    "estimatedHours": 6
  }
];
