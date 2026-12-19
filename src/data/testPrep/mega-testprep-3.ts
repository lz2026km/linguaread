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
              "The action of leading a group or organization",
              "A person who is learning",
              "To subtract an amount from a total",
              "To form crystals"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "正在学习的人",
              "从总数中减去一笔数额",
              "形成晶体"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"student\" most nearly means \"A person who is learning.\" The strongest distractor, \"The action of leading a group or organization.\" belongs to another concept and does not fit the context, so \"A person who is learning.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"student\" 最接近的意思是“正在学习的人”。最强的干扰项“领导一个团队或组织的行为”表达的是另一个概念，不符合语境，因此应选“正在学习的人”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q004",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The new _____ in the programme receives a reading list and a student card.\"",
            "questionZh": "选择最恰当的单词完成句子：\"该项目新来的_____会领到一份阅读书单和一张学生证。\"",
            "options": [
              "student",
              "sandwich",
              "pocket",
              "ladder"
            ],
            "optionsZh": [
              "学生",
              "三明治",
              "口袋",
              "梯子"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The new _____ in the programme receives a reading list and a student card.\" calls for \"student\", which means a person who is learning. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"student\" is the only suitable choice.",
            "explanationZh": "句子“该项目新来的_____会领到一份阅读书单和一张学生证。”需要填 \"student\"，意思是“正在学习的人”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"student\" 合适。",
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
              "A variant of a gene",
              "Easy and suitable for a particular purpose",
              "To persuade by force or threats",
              "A complicated maze of paths"
            ],
            "optionsZh": [
              "基因的一种变体",
              "方便易用、适合特定目的的",
              "通过武力或威胁说服",
              "错综复杂的迷宫路径"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"convenient\" most nearly means \"Easy and suitable for a particular purpose.\" The strongest distractor, \"A variant of a gene.\" belongs to another concept and does not fit the context, so \"Easy and suitable for a particular purpose.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"convenient\" 最接近的意思是“方便易用、适合特定目的的”。最强的干扰项“基因的一种变体”表达的是另一个概念，不符合语境，因此应选“方便易用、适合特定目的的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q008",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Online banking is _____ for customers who cannot visit a branch during office hours.\"",
            "questionZh": "选择最恰当的单词完成句子：\"对于无法在办公时间前往网点的客户来说，网上银行非常_____。\"",
            "options": [
              "convenient",
              "antithetical",
              "reprehensible",
              "chronic"
            ],
            "optionsZh": [
              "方便的",
              "直接对立或对比的",
              "应受谴责的",
              "慢性的"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"Online banking is _____ for customers who cannot visit a branch during office hours.\" calls for \"convenient\", which means easy and suitable for a particular purpose. The strongest distractor, \"antithetical\", does not fit the context and would make the sentence illogical, so \"convenient\" is the only suitable choice.",
            "explanationZh": "句子“对于无法在办公时间前往网点的客户来说，网上银行非常_____。”需要填 \"convenient\"，意思是“方便易用、适合特定目的的”。最接近的干扰项 \"antithetical\"（直接对立或对比的）不符合语境，会使句意不通，因此只有 \"convenient\" 合适。",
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
              "To control the functioning of a machine",
              "Treating people equally and reasonably",
              "To communicate and cooperate between groups",
              "Even and not rough"
            ],
            "optionsZh": [
              "操控机器的运转",
              "公平对待他人、合情合理的",
              "在团体之间沟通与合作",
              "平坦而不粗糙的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"fair\" most nearly means \"Treating people equally and reasonably.\" The strongest distractor, \"To control the functioning of a machine.\" belongs to another concept and does not fit the context, so \"Treating people equally and reasonably.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"fair\" 最接近的意思是“公平对待他人、合情合理的”。最强的干扰项“操控机器的运转”表达的是另一个概念，不符合语境，因此应选“公平对待他人、合情合理的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q012",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The manager tried to be _____ by giving every team member the same chance to speak.\"",
            "questionZh": "选择最恰当的单词完成句子：\"经理尽量做到_____，让每位团队成员都有同样的发言机会。\"",
            "options": [
              "capacious",
              "fair",
              "elastic",
              "freezing"
            ],
            "optionsZh": [
              "内部空间很大的",
              "公平的",
              "有弹性的",
              "极冷的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The manager tried to be _____ by giving every team member the same chance to speak.\" calls for \"fair\", which means treating people equally and reasonably. The strongest distractor, \"capacious\", does not fit the context and would make the sentence illogical, so \"fair\" is the only suitable choice.",
            "explanationZh": "句子“经理尽量做到_____，让每位团队成员都有同样的发言机会。”需要填 \"fair\"，意思是“公平对待他人、合情合理的”。最接近的干扰项 \"capacious\"（内部空间很大的）不符合语境，会使句意不通，因此只有 \"fair\" 合适。",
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
              "The direction where the sun rises",
              "The redesign of business processes for greater efficiency",
              "To form crystals",
              "Safe to eat"
            ],
            "optionsZh": [
              "太阳升起的方向",
              "为提高效率而重新设计业务流程",
              "形成晶体",
              "可以安全食用的"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"east\" most nearly means \"The direction where the sun rises.\" The strongest distractor, \"The redesign of business processes for greater efficiency.\" belongs to another concept and does not fit the context, so \"The direction where the sun rises.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"east\" 最接近的意思是“太阳升起的方向”。最强的干扰项“为提高效率而重新设计业务流程”表达的是另一个概念，不符合语境，因此应选“太阳升起的方向”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q016",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The morning sun rises in the _____ and lights up the whole valley.\"",
            "questionZh": "选择最恰当的单词完成句子：\"清晨的太阳从_____升起，照亮了整个山谷。\"",
            "options": [
              "allele",
              "east",
              "throne",
              "consultancy"
            ],
            "optionsZh": [
              "等位基因",
              "东方",
              "王位",
              "在某一领域提供专家建议的公司"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The morning sun rises in the _____ and lights up the whole valley.\" calls for \"east\", which means the direction where the sun rises. The strongest distractor, \"allele\", does not fit the context and would make the sentence illogical, so \"east\" is the only suitable choice.",
            "explanationZh": "句子“清晨的太阳从_____升起，照亮了整个山谷。”需要填 \"east\"，意思是“太阳升起的方向”。最接近的干扰项 \"allele\"（等位基因）不符合语境，会使句意不通，因此只有 \"east\" 合适。",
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
              "The amount of light reaching film",
              "Imitation of a process",
              "Moving at high speed"
            ],
            "optionsZh": [
              "考验能力的任务或处境",
              "照射到胶片上的光量",
              "对某一过程的模拟",
              "高速移动的"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"challenge\" most nearly means \"A task or situation that tests ability.\" The strongest distractor, \"The amount of light reaching film.\" belongs to another concept and does not fit the context, so \"A task or situation that tests ability.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"challenge\" 最接近的意思是“考验能力的任务或处境”。最强的干扰项“照射到胶片上的光量”表达的是另一个概念，不符合语境，因此应选“考验能力的任务或处境”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q020",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Learning to speak a new language fluently is a difficult _____ that requires daily practice.\"",
            "questionZh": "选择最恰当的单词完成句子：\"学会流利地说一门新语言是一项艰难的_____，需要每天练习。\"",
            "options": [
              "ceramics",
              "green",
              "challenge",
              "angina"
            ],
            "optionsZh": [
              "用黏土制造物品的艺术",
              "绿色",
              "挑战",
              "心绞痛"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"Learning to speak a new language fluently is a difficult _____ that requires daily practice.\" calls for \"challenge\", which means a task or situation that tests ability. The strongest distractor, \"angina\", does not fit the context and would make the sentence illogical, so \"challenge\" is the only suitable choice.",
            "explanationZh": "句子“学会流利地说一门新语言是一项艰难的_____，需要每天练习。”需要填 \"challenge\"，意思是“考验能力的任务或处境”。最接近的干扰项 \"angina\"（心绞痛）不符合语境，会使句意不通，因此只有 \"challenge\" 合适。",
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
              "Each one of a group",
              "Very great or intense",
              "A grain food eaten as a staple in many countries",
              "The color of grass and leaves"
            ],
            "optionsZh": [
              "群体中的每一个",
              "极其巨大或强烈的",
              "许多国家当作主食的谷物",
              "草和树叶的颜色"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"green\" most nearly means \"The color of grass and leaves.\" The strongest distractor, \"A grain food eaten as a staple in many countries.\" belongs to another concept and does not fit the context, so \"The color of grass and leaves.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"green\" 最接近的意思是“草和树叶的颜色”。最强的干扰项“许多国家当作主食的谷物”表达的是另一个概念，不符合语境，因此应选“草和树叶的颜色”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q024",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In spring the hills turn _____ as fresh grass and leaves appear.\"",
            "questionZh": "选择最恰当的单词完成句子：\"春天，随着新草和树叶长出，山丘变成一片_____。\"",
            "options": [
              "ideological",
              "sociological",
              "green",
              "reprehensible"
            ],
            "optionsZh": [
              "意识形态的",
              "社会学的",
              "绿色",
              "应受谴责的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"In spring the hills turn _____ as fresh grass and leaves appear.\" calls for \"green\", which means the color of grass and leaves. The strongest distractor, \"reprehensible\", does not fit the context and would make the sentence illogical, so \"green\" is the only suitable choice.",
            "explanationZh": "句子“春天，随着新草和树叶长出，山丘变成一片_____。”需要填 \"green\"，意思是“草和树叶的颜色”。最接近的干扰项 \"reprehensible\"（应受谴责的）不符合语境，会使句意不通，因此只有 \"green\" 合适。",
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
              "Even and not rough",
              "In what place",
              "The color of ripe bananas or lemons",
              "To talk proudly about oneself"
            ],
            "optionsZh": [
              "平坦而不粗糙的",
              "在什么地方",
              "熟香蕉或柠檬的颜色",
              "自夸，骄傲地谈论自己"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"boast\" most nearly means \"To talk proudly about oneself.\" The strongest distractor, \"The color of ripe bananas or lemons.\" belongs to another concept and does not fit the context, so \"To talk proudly about oneself.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"boast\" 最接近的意思是“自夸，骄傲地谈论自己”。最强的干扰项“熟香蕉或柠檬的颜色”表达的是另一个概念，不符合语境，因此应选“自夸，骄傲地谈论自己”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q028",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"It is rude to _____ about your salary in front of colleagues who earn much less.\"",
            "questionZh": "选择最恰当的单词完成句子：\"在收入低得多的同事面前_____自己的薪水是很无礼的。\"",
            "options": [
              "crystallize",
              "manage",
              "boast",
              "blink"
            ],
            "optionsZh": [
              "结晶",
              "管理",
              "吹嘘",
              "眨眼"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"It is rude to _____ about your salary in front of colleagues who earn much less.\" calls for \"boast\", which means to talk proudly about oneself. The strongest distractor, \"blink\", does not fit the context and would make the sentence illogical, so \"boast\" is the only suitable choice.",
            "explanationZh": "句子“在收入低得多的同事面前_____自己的薪水是很无礼的。”需要填 \"boast\"，意思是“自夸，骄傲地谈论自己”。最接近的干扰项 \"blink\"（眨眼）不符合语境，会使句意不通，因此只有 \"boast\" 合适。",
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
              "A royal seat",
              "The middle point or part of something",
              "Relating to ideology",
              "An emotional state"
            ],
            "optionsZh": [
              "国王或女王的座椅，王位",
              "某物的中间点或中间部分",
              "与意识形态有关的",
              "一种情绪状态"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"feeling\" most nearly means \"An emotional state.\" The strongest distractor, \"Relating to ideology.\" belongs to another concept and does not fit the context, so \"An emotional state.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"feeling\" 最接近的意思是“一种情绪状态”。最强的干扰项“与意识形态有关的”表达的是另一个概念，不符合语境，因此应选“一种情绪状态”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q032",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"She had a strange _____ that someone was watching her from the other side of the street.\"",
            "questionZh": "选择最恰当的单词完成句子：\"她有一种奇怪的_____，觉得街对面有人在盯着她。\"",
            "options": [
              "rainforest",
              "embolism",
              "deforestation",
              "feeling"
            ],
            "optionsZh": [
              "雨林",
              "血栓阻塞血管",
              "森林的砍伐",
              "感觉"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"She had a strange _____ that someone was watching her from the other side of the street.\" calls for \"feeling\", which means an emotional state. The strongest distractor, \"deforestation\", does not fit the context and would make the sentence illogical, so \"feeling\" is the only suitable choice.",
            "explanationZh": "句子“她有一种奇怪的_____，觉得街对面有人在盯着她。”需要填 \"feeling\"，意思是“一种情绪状态”。最接近的干扰项 \"deforestation\"（森林的砍伐）不符合语境，会使句意不通，因此只有 \"feeling\" 合适。",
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
              "To follow or try to achieve something over time",
              "To be a warning or indication of future events",
              "In what way",
              "A set of steps used for climbing up something"
            ],
            "optionsZh": [
              "长期追随或努力实现某事",
              "预示未来事件即将发生的迹象",
              "以何种方式",
              "用来向上攀爬的一组踏步"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"how\" most nearly means \"In what way.\" The strongest distractor, \"A set of steps used for climbing up something.\" belongs to another concept and does not fit the context, so \"In what way.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"how\" 最接近的意思是“以何种方式”。最强的干扰项“用来向上攀爬的一组踏步”表达的是另一个概念，不符合语境，因此应选“以何种方式”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q036",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Could you tell me _____ many people attended the meeting last night?\"",
            "questionZh": "选择最恰当的单词完成句子：\"你能告诉我昨晚有_____人参加了会议吗？\"",
            "options": [
              "fifteen",
              "every",
              "where",
              "how"
            ],
            "optionsZh": [
              "十五",
              "每个",
              "哪里",
              "怎么"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"Could you tell me _____ many people attended the meeting last night?\" calls for \"how\", which means in what way. The strongest distractor, \"where\", does not fit the context and would make the sentence illogical, so \"how\" is the only suitable choice.",
            "explanationZh": "句子“你能告诉我昨晚有_____人参加了会议吗？”需要填 \"how\"，意思是“以何种方式”。最接近的干扰项 \"where\"（哪里）不符合语境，会使句意不通，因此只有 \"how\" 合适。",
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
              "An adult female chicken",
              "An area of a country or the world",
              "A pleasant strong smell",
              "A large thin piece of cloth, paper or metal"
            ],
            "optionsZh": [
              "成年的雌性鸡",
              "国家或世界上的一个地区",
              "一种怡人而浓烈的气味",
              "一大片薄的布、纸或金属"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"aroma\" most nearly means \"A pleasant strong smell.\" The strongest distractor, \"A large thin piece of cloth, paper or metal.\" belongs to another concept and does not fit the context, so \"A pleasant strong smell.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"aroma\" 最接近的意思是“一种怡人而浓烈的气味”。最强的干扰项“一大片薄的布、纸或金属”表达的是另一个概念，不符合语境，因此应选“一种怡人而浓烈的气味”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q040",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ of freshly baked bread filled the small kitchen.\"",
            "questionZh": "选择最恰当的单词完成句子：\"新烤面包的_____充满了小厨房。\"",
            "options": [
              "aroma",
              "colour",
              "science",
              "additive"
            ],
            "optionsZh": [
              "香气",
              "颜色",
              "对物理世界的系统研究",
              "添加剂"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The _____ of freshly baked bread filled the small kitchen.\" calls for \"aroma\", which means a pleasant strong smell. The strongest distractor, \"colour\", does not fit the context and would make the sentence illogical, so \"aroma\" is the only suitable choice.",
            "explanationZh": "句子“新烤面包的_____充满了小厨房。”需要填 \"aroma\"，意思是“一种怡人而浓烈的气味”。最接近的干扰项 \"colour\"（颜色）不符合语境，会使句意不通，因此只有 \"aroma\" 合适。",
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
              "The color of grass and leaves",
              "The quality of light that makes things look red, blue or green",
              "A firm providing expert advice in a particular field",
              "To make a formal judgment on a disputed matter"
            ],
            "optionsZh": [
              "草和树叶的颜色",
              "使物体呈现红、蓝、绿等颜色的光的属性",
              "在特定领域提供专家建议的公司",
              "对有争议的事项作出正式裁决"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"colour\" most nearly means \"The quality of light that makes things look red, blue or green.\" The strongest distractor, \"The color of grass and leaves.\" belongs to another concept and does not fit the context, so \"The quality of light that makes things look red, blue or green.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"colour\" 最接近的意思是“使物体呈现红、蓝、绿等颜色的光的属性”。最强的干扰项“草和树叶的颜色”表达的是另一个概念，不符合语境，因此应选“使物体呈现红、蓝、绿等颜色的光的属性”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q044",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The artist mixed blue and yellow paint to produce a bright green _____.\"",
            "questionZh": "选择最恰当的单词完成句子：\"画家把蓝色和黄色颜料混合，调出一种明亮的绿色_____。\"",
            "options": [
              "colour",
              "bottom-line",
              "atom",
              "abundance"
            ],
            "optionsZh": [
              "颜色",
              "最终的净财务结果",
              "原子",
              "丰富"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The artist mixed blue and yellow paint to produce a bright green _____.\" calls for \"colour\", which means the quality of light that makes things look red, blue or green. The strongest distractor, \"bottom-line\", does not fit the context and would make the sentence illogical, so \"colour\" is the only suitable choice.",
            "explanationZh": "句子“画家把蓝色和黄色颜料混合，调出一种明亮的绿色_____。”需要填 \"colour\"，意思是“使物体呈现红、蓝、绿等颜色的光的属性”。最接近的干扰项 \"bottom-line\"（最终的净财务结果）不符合语境，会使句意不通，因此只有 \"colour\" 合适。",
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
              "The redesign of business processes for greater efficiency",
              "The capacity to accept delay without anger",
              "A large painting on a wall",
              "A written system for music"
            ],
            "optionsZh": [
              "为提高效率而重新设计业务流程",
              "面对延误而不发怒的忍耐力",
              "画在墙上的大型绘画",
              "为音乐记谱的书面体系"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"patience\" most nearly means \"The capacity to accept delay without anger.\" The strongest distractor, \"The redesign of business processes for greater efficiency.\" belongs to another concept and does not fit the context, so \"The capacity to accept delay without anger.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"patience\" 最接近的意思是“面对延误而不发怒的忍耐力”。最强的干扰项“为提高效率而重新设计业务流程”表达的是另一个概念，不符合语境，因此应选“面对延误而不发怒的忍耐力”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q048",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Teaching young children requires a great deal of _____ when they ask the same question many times.\"",
            "questionZh": "选择最恰当的单词完成句子：\"教年幼的孩子需要极大的_____，因为他们会把同一个问题问很多遍。\"",
            "options": [
              "patience",
              "rice",
              "theology",
              "bottom-line"
            ],
            "optionsZh": [
              "耐心",
              "米饭",
              "神学",
              "最终的净财务结果"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"Teaching young children requires a great deal of _____ when they ask the same question many times.\" calls for \"patience\", which means the capacity to accept delay without anger. The strongest distractor, \"rice\", does not fit the context and would make the sentence illogical, so \"patience\" is the only suitable choice.",
            "explanationZh": "句子“教年幼的孩子需要极大的_____，因为他们会把同一个问题问很多遍。”需要填 \"patience\"，意思是“面对延误而不发怒的忍耐力”。最接近的干扰项 \"rice\"（米饭）不符合语境，会使句意不通，因此只有 \"patience\" 合适。",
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
              "The process of manufacturing goods in large quantities",
              "Something that is true and can be checked",
              "In what way",
              "Human immunodeficiency virus"
            ],
            "optionsZh": [
              "大批量制造商品的过程",
              "真实且可以核实的事情",
              "以何种方式",
              "人类免疫缺陷病毒"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"fact\" most nearly means \"Something that is true and can be checked.\" The strongest distractor, \"The process of manufacturing goods in large quantities.\" belongs to another concept and does not fit the context, so \"Something that is true and can be checked.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"fact\" 最接近的意思是“真实且可以核实的事情”。最强的干扰项“大批量制造商品的过程”表达的是另一个概念，不符合语境，因此应选“真实且可以核实的事情”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q052",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"It is a well-known _____ that water boils at one hundred degrees Celsius at sea level.\"",
            "questionZh": "选择最恰当的单词完成句子：\"水在海平面一百摄氏度沸腾，这是一个众所周知的_____。\"",
            "options": [
              "throne",
              "fact",
              "region",
              "science"
            ],
            "optionsZh": [
              "王位",
              "事实",
              "地区",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"It is a well-known _____ that water boils at one hundred degrees Celsius at sea level.\" calls for \"fact\", which means something that is true and can be checked. The strongest distractor, \"throne\", does not fit the context and would make the sentence illogical, so \"fact\" is the only suitable choice.",
            "explanationZh": "句子“水在海平面一百摄氏度沸腾，这是一个众所周知的_____。”需要填 \"fact\"，意思是“真实且可以核实的事情”。最接近的干扰项 \"throne\"（王位）不符合语境，会使句意不通，因此只有 \"fact\" 合适。",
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
              "A soft covering for the head, often with a short front part",
              "To organize rules into a written system",
              "To make a liquid weaker by adding water",
              "Relating to ideology"
            ],
            "optionsZh": [
              "戴在头上的软帽，通常前部有短帽檐",
              "把规则整理成书面体系",
              "加水使液体变淡",
              "与意识形态有关的"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"cap\" most nearly means \"A soft covering for the head, often with a short front part.\" The strongest distractor, \"To organize rules into a written system.\" belongs to another concept and does not fit the context, so \"A soft covering for the head, often with a short front part.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"cap\" 最接近的意思是“戴在头上的软帽，通常前部有短帽檐”。最强的干扰项“把规则整理成书面体系”表达的是另一个概念，不符合语境，因此应选“戴在头上的软帽，通常前部有短帽檐”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q056",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The worker wore a hard _____ to protect his head on the construction site.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这名工人在建筑工地上戴着一顶安全_____来保护头部。\"",
            "options": [
              "employer",
              "cap",
              "customs",
              "remission"
            ],
            "optionsZh": [
              "为工人劳动支付报酬的人或公司",
              "帽子",
              "海关",
              "缓解"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The worker wore a hard _____ to protect his head on the construction site.\" calls for \"cap\", which means a soft covering for the head, often with a short front part. The strongest distractor, \"employer\", does not fit the context and would make the sentence illogical, so \"cap\" is the only suitable choice.",
            "explanationZh": "句子“这名工人在建筑工地上戴着一顶安全_____来保护头部。”需要填 \"cap\"，意思是“戴在头上的软帽，通常前部有短帽檐”。最接近的干扰项 \"employer\"（为工人劳动支付报酬的人或公司）不符合语境，会使句意不通，因此只有 \"cap\" 合适。",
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
              "To strongly encourage someone to act",
              "Imitation of a process",
              "In what way",
              "Human immunodeficiency virus"
            ],
            "optionsZh": [
              "强烈鼓励某人采取行动",
              "对某一过程的模拟",
              "以何种方式",
              "人类免疫缺陷病毒"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"urge\" most nearly means \"To strongly encourage someone to act.\" The strongest distractor, \"Imitation of a process.\" belongs to another concept and does not fit the context, so \"To strongly encourage someone to act.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"urge\" 最接近的意思是“强烈鼓励某人采取行动”。最强的干扰项“对某一过程的模拟”表达的是另一个概念，不符合语境，因此应选“强烈鼓励某人采取行动”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q060",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Doctors strongly _____ patients with high blood pressure to reduce salt in their diet.\"",
            "questionZh": "选择最恰当的单词完成句子：\"医生强烈_____高血压患者减少饮食中的盐分。\"",
            "options": [
              "detest",
              "erode",
              "urge",
              "resemble"
            ],
            "optionsZh": [
              "厌恶",
              "侵蚀",
              "敦促",
              "像"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"Doctors strongly _____ patients with high blood pressure to reduce salt in their diet.\" calls for \"urge\", which means to strongly encourage someone to act. The strongest distractor, \"resemble\", does not fit the context and would make the sentence illogical, so \"urge\" is the only suitable choice.",
            "explanationZh": "句子“医生强烈_____高血压患者减少饮食中的盐分。”需要填 \"urge\"，意思是“强烈鼓励某人采取行动”。最接近的干扰项 \"resemble\"（像）不符合语境，会使句意不通，因此只有 \"urge\" 合适。",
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
              "Sexually transmitted infection",
              "A royal seat",
              "Extract, transform, and load process",
              "Moving at high speed"
            ],
            "optionsZh": [
              "性传播感染",
              "国王或女王的座椅，王位",
              "提取、转换和加载过程",
              "高速移动的"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"fast\" most nearly means \"Moving at high speed.\" The strongest distractor, \"Extract, transform, and load process.\" belongs to another concept and does not fit the context, so \"Moving at high speed.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"fast\" 最接近的意思是“高速移动的”。最强的干扰项“提取、转换和加载过程”表达的是另一个概念，不符合语境，因此应选“高速移动的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q064",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The new train is so _____ that it reaches the coast in less than two hours.\"",
            "questionZh": "选择最恰当的单词完成句子：\"新火车非常_____，不到两小时就能到达海岸。\"",
            "options": [
              "edible",
              "primitive",
              "fast",
              "smooth"
            ],
            "optionsZh": [
              "可食用的",
              "原始的",
              "快的",
              "光滑的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The new train is so _____ that it reaches the coast in less than two hours.\" calls for \"fast\", which means moving at high speed. The strongest distractor, \"smooth\", does not fit the context and would make the sentence illogical, so \"fast\" is the only suitable choice.",
            "explanationZh": "句子“新火车非常_____，不到两小时就能到达海岸。”需要填 \"fast\"，意思是“高速移动的”。最接近的干扰项 \"smooth\"（光滑的）不符合语境，会使句意不通，因此只有 \"fast\" 合适。",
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
              "The action of leading a group or organization",
              "To try hard against difficulty",
              "Relating to early times",
              "Two pieces of bread with food between them"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "在困难中努力奋斗",
              "与早期时代有关的",
              "两片面包中间夹着食物的食品"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"sandwich\" most nearly means \"Two pieces of bread with food between them.\" The strongest distractor, \"Relating to early times.\" belongs to another concept and does not fit the context, so \"Two pieces of bread with food between them.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"sandwich\" 最接近的意思是“两片面包中间夹着食物的食品”。最强的干扰项“与早期时代有关的”表达的是另一个概念，不符合语境，因此应选“两片面包中间夹着食物的食品”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q068",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"She packed a cheese _____ and an apple for lunch.\"",
            "questionZh": "选择最恰当的单词完成句子：\"她午餐带了一个奶酪_____和一个苹果。\"",
            "options": [
              "east",
              "abundance",
              "sandwich",
              "ceramics"
            ],
            "optionsZh": [
              "东方",
              "丰富",
              "三明治",
              "用黏土制造物品的艺术"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"She packed a cheese _____ and an apple for lunch.\" calls for \"sandwich\", which means two pieces of bread with food between them. The strongest distractor, \"ceramics\", does not fit the context and would make the sentence illogical, so \"sandwich\" is the only suitable choice.",
            "explanationZh": "句子“她午餐带了一个奶酪_____和一个苹果。”需要填 \"sandwich\"，意思是“两片面包中间夹着食物的食品”。最接近的干扰项 \"ceramics\"（用黏土制造物品的艺术）不符合语境，会使句意不通，因此只有 \"sandwich\" 合适。",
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
              "The process of manufacturing goods in large quantities",
              "To control the functioning of a machine",
              "To persuade by force or threats",
              "Systematic study of the physical world"
            ],
            "optionsZh": [
              "大批量制造商品的过程",
              "操控机器的运转",
              "通过武力或威胁说服",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"science\" most nearly means \"Systematic study of the physical world.\" The strongest distractor, \"To persuade by force or threats.\" belongs to another concept and does not fit the context, so \"Systematic study of the physical world.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"science\" 最接近的意思是“对物理世界的系统研究”。最强的干扰项“通过武力或威胁说服”表达的是另一个概念，不符合语境，因此应选“对物理世界的系统研究”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q072",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Modern _____ relies on careful experiments and evidence rather than on guesswork.\"",
            "questionZh": "选择最恰当的单词完成句子：\"现代_____依靠严谨的实验和证据，而不是猜测。\"",
            "options": [
              "employer",
              "allele",
              "clause",
              "science"
            ],
            "optionsZh": [
              "为工人劳动支付报酬的人或公司",
              "等位基因",
              "条款",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"Modern _____ relies on careful experiments and evidence rather than on guesswork.\" calls for \"science\", which means systematic study of the physical world. The strongest distractor, \"clause\", does not fit the context and would make the sentence illogical, so \"science\" is the only suitable choice.",
            "explanationZh": "句子“现代_____依靠严谨的实验和证据，而不是猜测。”需要填 \"science\"，意思是“对物理世界的系统研究”。最接近的干扰项 \"clause\"（条款）不符合语境，会使句意不通，因此只有 \"science\" 合适。",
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
              "Clearing of forests",
              "To persuade someone using flattery or gentle pressure",
              "A small mark that spoils the appearance of something",
              "Greatly surprised or impressed"
            ],
            "optionsZh": [
              "砍伐森林",
              "用奉承或温和的压力劝说某人",
              "破坏事物外观的小斑点",
              "非常惊讶或赞叹的"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"blemish\" most nearly means \"A small mark that spoils the appearance of something.\" The strongest distractor, \"Greatly surprised or impressed.\" belongs to another concept and does not fit the context, so \"A small mark that spoils the appearance of something.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"blemish\" 最接近的意思是“破坏事物外观的小斑点”。最强的干扰项“非常惊讶或赞叹的”表达的是另一个概念，不符合语境，因此应选“破坏事物外观的小斑点”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q076",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A single _____ on the apple made the customer put it back in the crate.\"",
            "questionZh": "选择最恰当的单词完成句子：\"苹果上的一个小_____让顾客把它放回了箱子。\"",
            "options": [
              "center",
              "employer",
              "culmination",
              "blemish"
            ],
            "optionsZh": [
              "中心",
              "为工人劳动支付报酬的人或公司",
              "最高点或高潮",
              "瑕疵"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"A single _____ on the apple made the customer put it back in the crate.\" calls for \"blemish\", which means a small mark that spoils the appearance of something. The strongest distractor, \"culmination\", does not fit the context and would make the sentence illogical, so \"blemish\" is the only suitable choice.",
            "explanationZh": "句子“苹果上的一个小_____让顾客把它放回了箱子。”需要填 \"blemish\"，意思是“破坏事物外观的小斑点”。最接近的干扰项 \"culmination\"（最高点或高潮）不符合语境，会使句意不通，因此只有 \"blemish\" 合适。",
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
              "Extract, transform, and load process",
              "The act of abolishing",
              "A person who teaches",
              "Unfriendly and ready to argue"
            ],
            "optionsZh": [
              "提取、转换和加载过程",
              "废除的行为",
              "教书育人的人",
              "不友好且动辄争吵的"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"teacher\" most nearly means \"A person who teaches.\" The strongest distractor, \"Unfriendly and ready to argue.\" belongs to another concept and does not fit the context, so \"A person who teaches.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"teacher\" 最接近的意思是“教书育人的人”。最强的干扰项“不友好且动辄争吵的”表达的是另一个概念，不符合语境，因此应选“教书育人的人”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q080",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ wrote the new lesson plan on the blackboard before the pupils arrived.\"",
            "questionZh": "选择最恰当的单词完成句子：\"_____在学生们到校前把新的教案写在了黑板上。\"",
            "options": [
              "teacher",
              "sandwich",
              "pocket",
              "magnet"
            ],
            "optionsZh": [
              "老师",
              "三明治",
              "口袋",
              "磁铁"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The _____ wrote the new lesson plan on the blackboard before the pupils arrived.\" calls for \"teacher\", which means a person who teaches. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"teacher\" is the only suitable choice.",
            "explanationZh": "句子“_____在学生们到校前把新的教案写在了黑板上。”需要填 \"teacher\"，意思是“教书育人的人”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"teacher\" 合适。",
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
              "The process of manufacturing goods in large quantities",
              "The woman a man is married to",
              "Observing data at a single point in time",
              "Something that puts you in a better position"
            ],
            "optionsZh": [
              "大批量制造商品的过程",
              "男人与之结婚的女性",
              "在单一时间点观察数据的",
              "让你处于更有利地位的事物"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"wife\" most nearly means \"The woman a man is married to.\" The strongest distractor, \"The process of manufacturing goods in large quantities.\" belongs to another concept and does not fit the context, so \"The woman a man is married to.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"wife\" 最接近的意思是“男人与之结婚的女性”。最强的干扰项“大批量制造商品的过程”表达的是另一个概念，不符合语境，因此应选“男人与之结婚的女性”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q084",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The businessman thanked his _____ for supporting him during the long years of building the company.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这位商人感谢他的_____在他多年创业期间给予支持。\"",
            "options": [
              "wife",
              "ladder",
              "pocket",
              "mural"
            ],
            "optionsZh": [
              "妻子",
              "梯子",
              "口袋",
              "墙上的大型绘画"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The businessman thanked his _____ for supporting him during the long years of building the company.\" calls for \"wife\", which means the woman a man is married to. The strongest distractor, \"ladder\", does not fit the context and would make the sentence illogical, so \"wife\" is the only suitable choice.",
            "explanationZh": "句子“这位商人感谢他的_____在他多年创业期间给予支持。”需要填 \"wife\"，意思是“男人与之结婚的女性”。最接近的干扰项 \"ladder\"（梯子）不符合语境，会使句意不通，因此只有 \"wife\" 合适。",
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
              "The number 15",
              "An area with a particular purpose or character",
              "Not hard to do",
              "The quality of light that makes things look red, blue or green"
            ],
            "optionsZh": [
              "数字十五",
              "具有特定用途或特点的区域",
              "不难做到的",
              "使物体呈现红、蓝、绿等颜色的光的属性"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"zone\" most nearly means \"An area with a particular purpose or character.\" The strongest distractor, \"The number 15.\" belongs to another concept and does not fit the context, so \"An area with a particular purpose or character.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"zone\" 最接近的意思是“具有特定用途或特点的区域”。最强的干扰项“数字十五”表达的是另一个概念，不符合语境，因此应选“具有特定用途或特点的区域”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q088",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Cars are not allowed in the pedestrian _____ of the city centre between nine and five.\"",
            "questionZh": "选择最恰当的单词完成句子：\"上午九点到下午五点，汽车不得进入市中心的步行_____。\"",
            "options": [
              "zone",
              "embolism",
              "craftsman",
              "science"
            ],
            "optionsZh": [
              "区域",
              "血栓阻塞血管",
              "工匠",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"Cars are not allowed in the pedestrian _____ of the city centre between nine and five.\" calls for \"zone\", which means an area with a particular purpose or character. The strongest distractor, \"embolism\", does not fit the context and would make the sentence illogical, so \"zone\" is the only suitable choice.",
            "explanationZh": "句子“上午九点到下午五点，汽车不得进入市中心的步行_____。”需要填 \"zone\"，意思是“具有特定用途或特点的区域”。最接近的干扰项 \"embolism\"（血栓阻塞血管）不符合语境，会使句意不通，因此只有 \"zone\" 合适。",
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
              "To create music",
              "Distant and unfriendly",
              "A large painting on a wall",
              "A written system for music"
            ],
            "optionsZh": [
              "创作音乐",
              "疏远而冷漠的",
              "画在墙上的大型绘画",
              "为音乐记谱的书面体系"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"aloof\" most nearly means \"Distant and unfriendly.\" The strongest distractor, \"To create music.\" belongs to another concept and does not fit the context, so \"Distant and unfriendly.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"aloof\" 最接近的意思是“疏远而冷漠的”。最强的干扰项“创作音乐”表达的是另一个概念，不符合语境，因此应选“疏远而冷漠的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q092",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He seemed cold and _____ at the party, answering every question with a single word.\"",
            "questionZh": "选择最恰当的单词完成句子：\"他在聚会上显得冷淡而_____，每个问题只答一个词。\"",
            "options": [
              "edible",
              "aloof",
              "capacious",
              "elastic"
            ],
            "optionsZh": [
              "可食用的",
              "冷淡的",
              "内部空间很大的",
              "有弹性的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"He seemed cold and _____ at the party, answering every question with a single word.\" calls for \"aloof\", which means distant and unfriendly. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"aloof\" is the only suitable choice.",
            "explanationZh": "句子“他在聚会上显得冷淡而_____，每个问题只答一个词。”需要填 \"aloof\"，意思是“疏远而冷漠的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"aloof\" 合适。",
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
              "A level of quality that is accepted",
              "The base on which something is built",
              "Forming a necessary base or core",
              "To be a warning or indication of future events"
            ],
            "optionsZh": [
              "被普遍认可的质量水准",
              "建筑物所依托的基座，基础",
              "构成必要基础的，根本的",
              "预示未来事件即将发生的迹象"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"standard\" most nearly means \"A level of quality that is accepted.\" The strongest distractor, \"The base on which something is built.\" belongs to another concept and does not fit the context, so \"A level of quality that is accepted.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"standard\" 最接近的意思是“被普遍认可的质量水准”。最强的干扰项“建筑物所依托的基座，基础”表达的是另一个概念，不符合语境，因此应选“被普遍认可的质量水准”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q096",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The company sets a high _____ for customer service and trains every new employee carefully.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这家公司对客户服务设定了很高的_____，并认真培训每一位新员工。\"",
            "options": [
              "letter",
              "standard",
              "sandwich",
              "leadership"
            ],
            "optionsZh": [
              "信",
              "标准",
              "三明治",
              "领导一个团队或组织的行为"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The company sets a high _____ for customer service and trains every new employee carefully.\" calls for \"standard\", which means a level of quality that is accepted. The strongest distractor, \"letter\", does not fit the context and would make the sentence illogical, so \"standard\" is the only suitable choice.",
            "explanationZh": "句子“这家公司对客户服务设定了很高的_____，并认真培训每一位新员工。”需要填 \"standard\"，意思是“被普遍认可的质量水准”。最接近的干扰项 \"letter\"（信）不符合语境，会使句意不通，因此只有 \"standard\" 合适。",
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
              "A large thin piece of cloth, paper or metal",
              "A complicated maze of paths",
              "Traditional beliefs and stories",
              "An area of a country or the world"
            ],
            "optionsZh": [
              "一大片薄的布、纸或金属",
              "错综复杂的迷宫路径",
              "传统的信仰和故事",
              "国家或世界上的一个地区"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"sheet\" most nearly means \"A large thin piece of cloth, paper or metal.\" The strongest distractor, \"A complicated maze of paths.\" belongs to another concept and does not fit the context, so \"A large thin piece of cloth, paper or metal.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"sheet\" 最接近的意思是“一大片薄的布、纸或金属”。最强的干扰项“错综复杂的迷宫路径”表达的是另一个概念，不符合语境，因此应选“一大片薄的布、纸或金属”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q100",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Write your name at the top of the answer _____ before you turn it in.\"",
            "questionZh": "选择最恰当的单词完成句子：\"交卷前请把你的名字写在答题_____的顶部。\"",
            "options": [
              "customs",
              "sheet",
              "pocket",
              "ceramics"
            ],
            "optionsZh": [
              "海关",
              "薄片",
              "口袋",
              "用黏土制造物品的艺术"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Write your name at the top of the answer _____ before you turn it in.\" calls for \"sheet\", which means a large thin piece of cloth, paper or metal. The strongest distractor, \"customs\", does not fit the context and would make the sentence illogical, so \"sheet\" is the only suitable choice.",
            "explanationZh": "句子“交卷前请把你的名字写在答题_____的顶部。”需要填 \"sheet\"，意思是“一大片薄的布、纸或金属”。最接近的干扰项 \"customs\"（海关）不符合语境，会使句意不通，因此只有 \"sheet\" 合适。",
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
              "Extremely cold",
              "A gray powder used in building",
              "Observing data at a single point in time",
              "Each one of a group"
            ],
            "optionsZh": [
              "极其寒冷的",
              "用于建筑的一种灰色粉末",
              "在单一时间点观察数据的",
              "群体中的每一个"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"freezing\" most nearly means \"Extremely cold.\" The strongest distractor, \"A gray powder used in building.\" belongs to another concept and does not fit the context, so \"Extremely cold.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"freezing\" 最接近的意思是“极其寒冷的”。最强的干扰项“用于建筑的一种灰色粉末”表达的是另一个概念，不符合语境，因此应选“极其寒冷的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q104",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Wear a thick coat because it is _____ outside and the roads are icy.\"",
            "questionZh": "选择最恰当的单词完成句子：\"穿件厚外套，因为外面_____，路面都结冰了。\"",
            "options": [
              "edible",
              "freezing",
              "smooth",
              "elastic"
            ],
            "optionsZh": [
              "可食用的",
              "极冷的",
              "光滑的",
              "有弹性的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Wear a thick coat because it is _____ outside and the roads are icy.\" calls for \"freezing\", which means extremely cold. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"freezing\" is the only suitable choice.",
            "explanationZh": "句子“穿件厚外套，因为外面_____，路面都结冰了。”需要填 \"freezing\"，意思是“极其寒冷的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"freezing\" 合适。",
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
              "A machine that serves food or works automatically",
              "Twelve o'clock at night",
              "Greatly surprised or impressed",
              "A blood vessel carrying blood to the heart"
            ],
            "optionsZh": [
              "自动供应食物或自动运作的机器",
              "夜晚十二点",
              "非常惊讶或赞叹的",
              "把血液送回心脏的血管"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"automat\" most nearly means \"A machine that serves food or works automatically.\" The strongest distractor, \"Twelve o'clock at night.\" belongs to another concept and does not fit the context, so \"A machine that serves food or works automatically.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"automat\" 最接近的意思是“自动供应食物或自动运作的机器”。最强的干扰项“夜晚十二点”表达的是另一个概念，不符合语境，因此应选“自动供应食物或自动运作的机器”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q108",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"At the old railway station, an _____ sold hot soup to hungry travellers at any hour.\"",
            "questionZh": "选择最恰当的单词完成句子：\"在老火车站，一台_____昼夜向饥饿的旅客出售热汤。\"",
            "options": [
              "atom",
              "automat",
              "exclusion",
              "zone"
            ],
            "optionsZh": [
              "原子",
              "自动装置",
              "排斥",
              "区域"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"At the old railway station, an _____ sold hot soup to hungry travellers at any hour.\" calls for \"automat\", which means a machine that serves food or works automatically. The strongest distractor, \"atom\", does not fit the context and would make the sentence illogical, so \"automat\" is the only suitable choice.",
            "explanationZh": "句子“在老火车站，一台_____昼夜向饥饿的旅客出售热汤。”需要填 \"automat\"，意思是“自动供应食物或自动运作的机器”。最接近的干扰项 \"atom\"（原子）不符合语境，会使句意不通，因此只有 \"automat\" 合适。",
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
              "To arrange things into groups",
              "Security assertion markup language",
              "The smallest unit of matter",
              "The base on which something is built"
            ],
            "optionsZh": [
              "把事物按类别整理",
              "安全断言标记语言",
              "物质的最小单位",
              "建筑物所依托的基座，基础"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"sort\" most nearly means \"To arrange things into groups.\" The strongest distractor, \"Security assertion markup language.\" belongs to another concept and does not fit the context, so \"To arrange things into groups.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"sort\" 最接近的意思是“把事物按类别整理”。最强的干扰项“安全断言标记语言”表达的是另一个概念，不符合语境，因此应选“把事物按类别整理”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q112",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Could you help me _____ these documents into three piles according to their date?\"",
            "questionZh": "选择最恰当的单词完成句子：\"你能帮我把这些文件按日期_____成三堆吗？\"",
            "options": [
              "sort",
              "instruct",
              "foreshadow",
              "liaise"
            ],
            "optionsZh": [
              "分类",
              "指导",
              "预示",
              "在团体之间进行沟通和合作"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"Could you help me _____ these documents into three piles according to their date?\" calls for \"sort\", which means to arrange things into groups. The strongest distractor, \"instruct\", does not fit the context and would make the sentence illogical, so \"sort\" is the only suitable choice.",
            "explanationZh": "句子“你能帮我把这些文件按日期_____成三堆吗？”需要填 \"sort\"，意思是“把事物按类别整理”。最接近的干扰项 \"instruct\"（指导）不符合语境，会使句意不通，因此只有 \"sort\" 合适。",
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
              "The act of leaving someone or something permanently",
              "A road vehicle with an engine",
              "Long-lasting and recurrent",
              "A wet tropical forest"
            ],
            "optionsZh": [
              "永久离开某人或某物的行为",
              "带发动机的公路车辆",
              "长期持续且反复发作的",
              "潮湿的热带森林"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"car\" most nearly means \"A road vehicle with an engine.\" The strongest distractor, \"The act of leaving someone or something permanently.\" belongs to another concept and does not fit the context, so \"A road vehicle with an engine.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"car\" 最接近的意思是“带发动机的公路车辆”。最强的干扰项“永久离开某人或某物的行为”表达的是另一个概念，不符合语境，因此应选“带发动机的公路车辆”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q116",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"She parked her _____ in the garage and walked the short distance to the office.\"",
            "questionZh": "选择最恰当的单词完成句子：\"她把_____停在车库里，然后步行一小段路到办公室。\"",
            "options": [
              "car",
              "fact",
              "abundance",
              "culmination"
            ],
            "optionsZh": [
              "汽车",
              "事实",
              "丰富",
              "最高点或高潮"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"She parked her _____ in the garage and walked the short distance to the office.\" calls for \"car\", which means a road vehicle with an engine. The strongest distractor, \"fact\", does not fit the context and would make the sentence illogical, so \"car\" is the only suitable choice.",
            "explanationZh": "句子“她把_____停在车库里，然后步行一小段路到办公室。”需要填 \"car\"，意思是“带发动机的公路车辆”。最接近的干扰项 \"fact\"（事实）不符合语境，会使句意不通，因此只有 \"car\" 合适。",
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
              "The number 15",
              "Including everything; complete",
              "Imitation of a process",
              "To guess too low a value for something"
            ],
            "optionsZh": [
              "数字十五",
              "包含一切的；全部的",
              "对某一过程的模拟",
              "对某事的数值估计过低"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"total\" most nearly means \"Including everything; complete.\" The strongest distractor, \"The number 15.\" belongs to another concept and does not fit the context, so \"Including everything; complete.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"total\" 最接近的意思是“包含一切的；全部的”。最强的干扰项“数字十五”表达的是另一个概念，不符合语境，因此应选“包含一切的；全部的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q120",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ cost of the repair, including parts and labour, came to four hundred dollars.\"",
            "questionZh": "选择最恰当的单词完成句子：\"包括零件和人工在内，这次维修的_____费用达到四百美元。\"",
            "options": [
              "elastic",
              "edible",
              "hostile",
              "total"
            ],
            "optionsZh": [
              "有弹性的",
              "可食用的",
              "敌对的",
              "总的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The _____ cost of the repair, including parts and labour, came to four hundred dollars.\" calls for \"total\", which means including everything; complete. The strongest distractor, \"hostile\", does not fit the context and would make the sentence illogical, so \"total\" is the only suitable choice.",
            "explanationZh": "句子“包括零件和人工在内，这次维修的_____费用达到四百美元。”需要填 \"total\"，意思是“包含一切的；全部的”。最接近的干扰项 \"hostile\"（敌对的）不符合语境，会使句意不通，因此只有 \"total\" 合适。",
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
              "Imitation of a process",
              "Treating people equally and reasonably",
              "To try hard against difficulty",
              "The redesign of business processes for greater efficiency"
            ],
            "optionsZh": [
              "对某一过程的模拟",
              "公平对待他人、合情合理的",
              "在困难中努力奋斗",
              "为提高效率而重新设计业务流程"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"struggle\" most nearly means \"To try hard against difficulty.\" The strongest distractor, \"The redesign of business processes for greater efficiency.\" belongs to another concept and does not fit the context, so \"To try hard against difficulty.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"struggle\" 最接近的意思是“在困难中努力奋斗”。最强的干扰项“为提高效率而重新设计业务流程”表达的是另一个概念，不符合语境，因此应选“在困难中努力奋斗”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q124",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Small businesses often _____ to survive when rents rise sharply and customers spend less.\"",
            "questionZh": "选择最恰当的单词完成句子：\"当租金猛涨、顾客减少消费时，小企业往往要_____求生存。\"",
            "options": [
              "compose",
              "resemble",
              "detest",
              "struggle"
            ],
            "optionsZh": [
              "作曲",
              "像",
              "厌恶",
              "奋斗"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"Small businesses often _____ to survive when rents rise sharply and customers spend less.\" calls for \"struggle\", which means to try hard against difficulty. The strongest distractor, \"detest\", does not fit the context and would make the sentence illogical, so \"struggle\" is the only suitable choice.",
            "explanationZh": "句子“当租金猛涨、顾客减少消费时，小企业往往要_____求生存。”需要填 \"struggle\"，意思是“在困难中努力奋斗”。最接近的干扰项 \"detest\"（厌恶）不符合语境，会使句意不通，因此只有 \"struggle\" 合适。",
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
              "Coming between two stages",
              "A task or situation that tests ability",
              "A very large quantity of something",
              "A synchronization primitive"
            ],
            "optionsZh": [
              "介于两个阶段之间的",
              "考验能力的任务或处境",
              "大量的某物",
              "一种同步原语"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"abundance\" most nearly means \"A very large quantity of something.\" The strongest distractor, \"A synchronization primitive.\" belongs to another concept and does not fit the context, so \"A very large quantity of something.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"abundance\" 最接近的意思是“大量的某物”。最强的干扰项“一种同步原语”表达的是另一个概念，不符合语境，因此应选“大量的某物”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q128",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The region has an _____ of fresh water, so farmers never worry about drought.\"",
            "questionZh": "选择最恰当的单词完成句子：\"该地区淡水_____，农民从不担心干旱。\"",
            "options": [
              "clause",
              "framework",
              "foundation",
              "abundance"
            ],
            "optionsZh": [
              "条款",
              "用于开发软件的平台",
              "基础",
              "丰富"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The region has an _____ of fresh water, so farmers never worry about drought.\" calls for \"abundance\", which means a very large quantity of something. The strongest distractor, \"foundation\", does not fit the context and would make the sentence illogical, so \"abundance\" is the only suitable choice.",
            "explanationZh": "句子“该地区淡水_____，农民从不担心干旱。”需要填 \"abundance\"，意思是“大量的某物”。最接近的干扰项 \"foundation\"（基础）不符合语境，会使句意不通，因此只有 \"abundance\" 合适。",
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
              "Greatly surprised or impressed",
              "In what way",
              "To sit on and control a vehicle",
              "To make a formal judgment on a disputed matter"
            ],
            "optionsZh": [
              "非常惊讶或赞叹的",
              "以何种方式",
              "坐在并操控交通工具",
              "对有争议的事项作出正式裁决"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"ride\" most nearly means \"To sit on and control a vehicle.\" The strongest distractor, \"To make a formal judgment on a disputed matter.\" belongs to another concept and does not fit the context, so \"To sit on and control a vehicle.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"ride\" 最接近的意思是“坐在并操控交通工具”。最强的干扰项“对有争议的事项作出正式裁决”表达的是另一个概念，不符合语境，因此应选“坐在并操控交通工具”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q132",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Children under twelve are not allowed to _____ this horse without an adult nearby.\"",
            "questionZh": "选择最恰当的单词完成句子：\"十二岁以下的儿童不得在附近没有成人的情况下_____这匹马。\"",
            "options": [
              "sort",
              "boast",
              "ride",
              "foreshadow"
            ],
            "optionsZh": [
              "分类",
              "吹嘘",
              "骑",
              "预示"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"Children under twelve are not allowed to _____ this horse without an adult nearby.\" calls for \"ride\", which means to sit on and control a vehicle. The strongest distractor, \"foreshadow\", does not fit the context and would make the sentence illogical, so \"ride\" is the only suitable choice.",
            "explanationZh": "句子“十二岁以下的儿童不得在附近没有成人的情况下_____这匹马。”需要填 \"ride\"，意思是“坐在并操控交通工具”。最接近的干扰项 \"foreshadow\"（预示）不符合语境，会使句意不通，因此只有 \"ride\" 合适。",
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
              "The study of God and religion",
              "Nervous strain, or the state of being stretched tight",
              "A level of quality that is accepted",
              "A grain food eaten as a staple in many countries"
            ],
            "optionsZh": [
              "对上帝和宗教的研究",
              "精神紧张，或绳子被拉紧的状态",
              "被普遍认可的质量水准",
              "许多国家当作主食的谷物"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"rice\" most nearly means \"A grain food eaten as a staple in many countries.\" The strongest distractor, \"A level of quality that is accepted.\" belongs to another concept and does not fit the context, so \"A grain food eaten as a staple in many countries.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"rice\" 最接近的意思是“许多国家当作主食的谷物”。最强的干扰项“被普遍认可的质量水准”表达的是另一个概念，不符合语境，因此应选“许多国家当作主食的谷物”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q136",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"In many Asian countries, steamed _____ is served with almost every evening meal.\"",
            "questionZh": "选择最恰当的单词完成句子：\"在许多亚洲国家，几乎每顿晚餐都会配上蒸_____。\"",
            "options": [
              "embolism",
              "mural",
              "rice",
              "semaphore"
            ],
            "optionsZh": [
              "血栓阻塞血管",
              "墙上的大型绘画",
              "米饭",
              "同步原语"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"In many Asian countries, steamed _____ is served with almost every evening meal.\" calls for \"rice\", which means a grain food eaten as a staple in many countries. The strongest distractor, \"semaphore\", does not fit the context and would make the sentence illogical, so \"rice\" is the only suitable choice.",
            "explanationZh": "句子“在许多亚洲国家，几乎每顿晚餐都会配上蒸_____。”需要填 \"rice\"，意思是“许多国家当作主食的谷物”。最接近的干扰项 \"semaphore\"（同步原语）不符合语境，会使句意不通，因此只有 \"rice\" 合适。",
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
              "Extract, transform, and load process",
              "To talk proudly about oneself",
              "The study of God and religion",
              "Not hard to do"
            ],
            "optionsZh": [
              "提取、转换和加载过程",
              "自夸，骄傲地谈论自己",
              "对上帝和宗教的研究",
              "不难做到的"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"easy\" most nearly means \"Not hard to do.\" The strongest distractor, \"The study of God and religion.\" belongs to another concept and does not fit the context, so \"Not hard to do.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"easy\" 最接近的意思是“不难做到的”。最强的干扰项“对上帝和宗教的研究”表达的是另一个概念，不符合语境，因此应选“不难做到的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q140",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The first exercise was so _____ that every student finished it in five minutes.\"",
            "questionZh": "选择最恰当的单词完成句子：\"第一道练习非常_____，每个学生五分钟就做完了。\"",
            "options": [
              "edible",
              "easy",
              "antithetical",
              "freezing"
            ],
            "optionsZh": [
              "可食用的",
              "容易的",
              "直接对立或对比的",
              "极冷的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The first exercise was so _____ that every student finished it in five minutes.\" calls for \"easy\", which means not hard to do. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"easy\" is the only suitable choice.",
            "explanationZh": "句子“第一道练习非常_____，每个学生五分钟就做完了。”需要填 \"easy\"，意思是“不难做到的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"easy\" 合适。",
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
              "In what place",
              "To subtract an amount from a total",
              "A substance added to food or other products",
              "A soft covering for the head, often with a short front part"
            ],
            "optionsZh": [
              "在什么地方",
              "从总数中减去一笔数额",
              "添加到食品或其他产品中的物质",
              "戴在头上的软帽，通常前部有短帽檐"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"where\" most nearly means \"In what place.\" The strongest distractor, \"To subtract an amount from a total.\" belongs to another concept and does not fit the context, so \"In what place.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"where\" 最接近的意思是“在什么地方”。最强的干扰项“从总数中减去一笔数额”表达的是另一个概念，不符合语境，因此应选“在什么地方”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q144",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The tourists asked the guide _____ the nearest pharmacy was located.\"",
            "questionZh": "选择最恰当的单词完成句子：\"游客们问导游最近的药店位于_____。\"",
            "options": [
              "how",
              "where",
              "fifteen",
              "every"
            ],
            "optionsZh": [
              "怎么",
              "哪里",
              "十五",
              "每个"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The tourists asked the guide _____ the nearest pharmacy was located.\" calls for \"where\", which means in what place. The strongest distractor, \"how\", does not fit the context and would make the sentence illogical, so \"where\" is the only suitable choice.",
            "explanationZh": "句子“游客们问导游最近的药店位于_____。”需要填 \"where\"，意思是“在什么地方”。最接近的干扰项 \"how\"（怎么）不符合语境，会使句意不通，因此只有 \"where\" 合适。",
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
              "The middle point or part of something",
              "A platform for developing software",
              "Structured query language",
              "An old counting tool with beads on rods"
            ],
            "optionsZh": [
              "某物的中间点或中间部分",
              "用于开发软件的平台",
              "结构化查询语言",
              "一种带珠子的古老计算工具"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"center\" most nearly means \"The middle point or part of something.\" The strongest distractor, \"A platform for developing software.\" belongs to another concept and does not fit the context, so \"The middle point or part of something.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"center\" 最接近的意思是“某物的中间点或中间部分”。最强的干扰项“用于开发软件的平台”表达的是另一个概念，不符合语境，因此应选“某物的中间点或中间部分”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q148",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The new library stands in the _____ of the campus, right next to the main square.\"",
            "questionZh": "选择最恰当的单词完成句子：\"新图书馆坐落在校园的_____，紧邻主广场。\"",
            "options": [
              "yellow",
              "center",
              "teacher",
              "production"
            ],
            "optionsZh": [
              "黄色",
              "中心",
              "老师",
              "大量制造商品的过程"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The new library stands in the _____ of the campus, right next to the main square.\" calls for \"center\", which means the middle point or part of something. The strongest distractor, \"yellow\", does not fit the context and would make the sentence illogical, so \"center\" is the only suitable choice.",
            "explanationZh": "句子“新图书馆坐落在校园的_____，紧邻主广场。”需要填 \"center\"，意思是“某物的中间点或中间部分”。最接近的干扰项 \"yellow\"（黄色）不符合语境，会使句意不通，因此只有 \"center\" 合适。",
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
              "Twelve o'clock at night",
              "A small mark that spoils the appearance of something",
              "A visual workflow management method",
              "A written message sent to someone, usually in an envelope"
            ],
            "optionsZh": [
              "夜晚十二点",
              "破坏事物外观的小斑点",
              "可视化的工作流管理方法",
              "寄给某人的书面信息，通常装在信封里"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"midnight\" most nearly means \"Twelve o'clock at night.\" The strongest distractor, \"A small mark that spoils the appearance of something.\" belongs to another concept and does not fit the context, so \"Twelve o'clock at night.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"midnight\" 最接近的意思是“夜晚十二点”。最强的干扰项“破坏事物外观的小斑点”表达的是另一个概念，不符合语境，因此应选“夜晚十二点”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q152",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The train finally arrived at _____, long after the last bus had left.\"",
            "questionZh": "选择最恰当的单词完成句子：\"火车终于在_____到达，那时末班公交车早已开走。\"",
            "options": [
              "midnight",
              "mural",
              "cement",
              "deforestation"
            ],
            "optionsZh": [
              "午夜",
              "墙上的大型绘画",
              "水泥",
              "森林的砍伐"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The train finally arrived at _____, long after the last bus had left.\" calls for \"midnight\", which means twelve o'clock at night. The strongest distractor, \"mural\", does not fit the context and would make the sentence illogical, so \"midnight\" is the only suitable choice.",
            "explanationZh": "句子“火车终于在_____到达，那时末班公交车早已开走。”需要填 \"midnight\"，意思是“夜晚十二点”。最接近的干扰项 \"mural\"（墙上的大型绘画）不符合语境，会使句意不通，因此只有 \"midnight\" 合适。",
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
              "Extremely cold",
              "The color of ripe bananas or lemons",
              "Relating to early times",
              "Even and not rough"
            ],
            "optionsZh": [
              "极其寒冷的",
              "熟香蕉或柠檬的颜色",
              "与早期时代有关的",
              "平坦而不粗糙的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"yellow\" most nearly means \"The color of ripe bananas or lemons.\" The strongest distractor, \"Extremely cold.\" belongs to another concept and does not fit the context, so \"The color of ripe bananas or lemons.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"yellow\" 最接近的意思是“熟香蕉或柠檬的颜色”。最强的干扰项“极其寒冷的”表达的是另一个概念，不符合语境，因此应选“熟香蕉或柠檬的颜色”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q156",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Ripe bananas turn _____ and soft, which makes them easy to mash.\"",
            "questionZh": "选择最恰当的单词完成句子：\"熟透的香蕉会变_____变软，很容易压成泥。\"",
            "options": [
              "yellow",
              "hostile",
              "antithetical",
              "reprehensible"
            ],
            "optionsZh": [
              "黄色",
              "敌对的",
              "直接对立或对比的",
              "应受谴责的"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"Ripe bananas turn _____ and soft, which makes them easy to mash.\" calls for \"yellow\", which means the color of ripe bananas or lemons. The strongest distractor, \"hostile\", does not fit the context and would make the sentence illogical, so \"yellow\" is the only suitable choice.",
            "explanationZh": "句子“熟透的香蕉会变_____变软，很容易压成泥。”需要填 \"yellow\"，意思是“熟香蕉或柠檬的颜色”。最接近的干扰项 \"hostile\"（敌对的）不符合语境，会使句意不通，因此只有 \"yellow\" 合适。",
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
              "To be in charge of",
              "A small bag sewn into clothing for carrying small objects",
              "Systematic study of the physical world",
              "The amount of light reaching film"
            ],
            "optionsZh": [
              "负责掌管",
              "缝在衣服里用来装小物件的袋子",
              "对物理世界的系统研究",
              "照射到胶片上的光量"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"pocket\" most nearly means \"A small bag sewn into clothing for carrying small objects.\" The strongest distractor, \"To be in charge of.\" belongs to another concept and does not fit the context, so \"A small bag sewn into clothing for carrying small objects.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"pocket\" 最接近的意思是“缝在衣服里用来装小物件的袋子”。最强的干扰项“负责掌管”表达的是另一个概念，不符合语境，因此应选“缝在衣服里用来装小物件的袋子”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q160",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He slipped his wallet into the inside _____ of his jacket and zipped it shut.\"",
            "questionZh": "选择最恰当的单词完成句子：\"他把钱包塞进夹克内侧的_____里，然后拉上了拉链。\"",
            "options": [
              "production",
              "letter",
              "movement",
              "pocket"
            ],
            "optionsZh": [
              "大量制造商品的过程",
              "信",
              "运动",
              "口袋"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"He slipped his wallet into the inside _____ of his jacket and zipped it shut.\" calls for \"pocket\", which means a small bag sewn into clothing for carrying small objects. The strongest distractor, \"movement\", does not fit the context and would make the sentence illogical, so \"pocket\" is the only suitable choice.",
            "explanationZh": "句子“他把钱包塞进夹克内侧的_____里，然后拉上了拉链。”需要填 \"pocket\"，意思是“缝在衣服里用来装小物件的袋子”。最接近的干扰项 \"movement\"（运动）不符合语境，会使句意不通，因此只有 \"pocket\" 合适。",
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
              "To strongly encourage someone to act",
              "The highest or climactic point",
              "Chest pain caused by reduced blood flow to the heart",
              "A royal seat"
            ],
            "optionsZh": [
              "强烈鼓励某人采取行动",
              "最高点或高潮",
              "因心脏血流减少引起的胸痛",
              "国王或女王的座椅，王位"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"angina\" most nearly means \"Chest pain caused by reduced blood flow to the heart.\" The strongest distractor, \"A royal seat.\" belongs to another concept and does not fit the context, so \"Chest pain caused by reduced blood flow to the heart.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"angina\" 最接近的意思是“因心脏血流减少引起的胸痛”。最强的干扰项“国王或女王的座椅，王位”表达的是另一个概念，不符合语境，因此应选“因心脏血流减少引起的胸痛”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q164",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The patient complained of chest pain, and the doctor explained that it was _____ caused by narrowed arteries.\"",
            "questionZh": "选择最恰当的单词完成句子：\"病人主诉胸痛，医生解释说这是由动脉狭窄引起的_____。\"",
            "options": [
              "ladder",
              "pocket",
              "sandwich",
              "angina"
            ],
            "optionsZh": [
              "梯子",
              "口袋",
              "三明治",
              "心绞痛"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The patient complained of chest pain, and the doctor explained that it was _____ caused by narrowed arteries.\" calls for \"angina\", which means chest pain caused by reduced blood flow to the heart. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"angina\" is the only suitable choice.",
            "explanationZh": "句子“病人主诉胸痛，医生解释说这是由动脉狭窄引起的_____。”需要填 \"angina\"，意思是“因心脏血流减少引起的胸痛”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"angina\" 合适。",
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
              "To communicate and cooperate between groups",
              "The quality of being spiritual",
              "The place at a border where bags are checked",
              "A small mark that spoils the appearance of something"
            ],
            "optionsZh": [
              "在团体之间沟通与合作",
              "具有灵性的特质",
              "边境上检查行李的地方",
              "破坏事物外观的小斑点"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"customs\" most nearly means \"The place at a border where bags are checked.\" The strongest distractor, \"A small mark that spoils the appearance of something.\" belongs to another concept and does not fit the context, so \"The place at a border where bags are checked.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"customs\" 最接近的意思是“边境上检查行李的地方”。最强的干扰项“破坏事物外观的小斑点”表达的是另一个概念，不符合语境，因此应选“边境上检查行李的地方”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q168",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"After the plane landed, passengers had to show their passports at _____ before collecting their bags.\"",
            "questionZh": "选择最恰当的单词完成句子：\"飞机降落后，乘客必须先到_____出示护照，然后才能取行李。\"",
            "options": [
              "deforestation",
              "consultancy",
              "remission",
              "customs"
            ],
            "optionsZh": [
              "森林的砍伐",
              "在某一领域提供专家建议的公司",
              "缓解",
              "海关"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"After the plane landed, passengers had to show their passports at _____ before collecting their bags.\" calls for \"customs\", which means the place at a border where bags are checked. The strongest distractor, \"remission\", does not fit the context and would make the sentence illogical, so \"customs\" is the only suitable choice.",
            "explanationZh": "句子“飞机降落后，乘客必须先到_____出示护照，然后才能取行李。”需要填 \"customs\"，意思是“边境上检查行李的地方”。最接近的干扰项 \"remission\"（缓解）不符合语境，会使句意不通，因此只有 \"customs\" 合适。",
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
              "A person or company that pays workers for their labor",
              "To make a liquid weaker by adding water",
              "A small furry pet that catches mice",
              "A task or situation that tests ability"
            ],
            "optionsZh": [
              "为工人劳动支付报酬的人或公司",
              "加水使液体变淡",
              "会捉老鼠的毛茸茸的小宠物",
              "考验能力的任务或处境"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"cat\" most nearly means \"A small furry pet that catches mice.\" The strongest distractor, \"A task or situation that tests ability.\" belongs to another concept and does not fit the context, so \"A small furry pet that catches mice.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"cat\" 最接近的意思是“会捉老鼠的毛茸茸的小宠物”。最强的干扰项“考验能力的任务或处境”表达的是另一个概念，不符合语境，因此应选“会捉老鼠的毛茸茸的小宠物”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q172",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ curled up on the warm windowsill and slept for hours.\"",
            "questionZh": "选择最恰当的单词完成句子：\"那只_____蜷在温暖的窗台上睡了好几个小时。\"",
            "options": [
              "deforestation",
              "cap",
              "cat",
              "reengineering"
            ],
            "optionsZh": [
              "森林的砍伐",
              "帽子",
              "猫",
              "为提高效率而重新设计业务流程"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The _____ curled up on the warm windowsill and slept for hours.\" calls for \"cat\", which means a small furry pet that catches mice. The strongest distractor, \"reengineering\", does not fit the context and would make the sentence illogical, so \"cat\" is the only suitable choice.",
            "explanationZh": "句子“那只_____蜷在温暖的窗台上睡了好几个小时。”需要填 \"cat\"，意思是“会捉老鼠的毛茸茸的小宠物”。最接近的干扰项 \"reengineering\"（为提高效率而重新设计业务流程）不符合语境，会使句意不通，因此只有 \"cat\" 合适。",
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
              "Very great or intense",
              "A wet tropical forest",
              "A task or situation that tests ability",
              "A metal fastener for a belt"
            ],
            "optionsZh": [
              "极其巨大或强烈的",
              "潮湿的热带森林",
              "考验能力的任务或处境",
              "皮带上的金属扣"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"buckle\" most nearly means \"A metal fastener for a belt.\" The strongest distractor, \"A task or situation that tests ability.\" belongs to another concept and does not fit the context, so \"A metal fastener for a belt.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"buckle\" 最接近的意思是“皮带上的金属扣”。最强的干扰项“考验能力的任务或处境”表达的是另一个概念，不符合语境，因此应选“皮带上的金属扣”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q176",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He fastened the metal _____ on his leather belt before putting on his coat.\"",
            "questionZh": "选择最恰当的单词完成句子：\"他先系好皮带上的金属_____，然后穿上外套。\"",
            "options": [
              "colour",
              "cement",
              "buckle",
              "exposure"
            ],
            "optionsZh": [
              "颜色",
              "水泥",
              "扣环",
              "曝光"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"He fastened the metal _____ on his leather belt before putting on his coat.\" calls for \"buckle\", which means a metal fastener for a belt. The strongest distractor, \"exposure\", does not fit the context and would make the sentence illogical, so \"buckle\" is the only suitable choice.",
            "explanationZh": "句子“他先系好皮带上的金属_____，然后穿上外套。”需要填 \"buckle\"，意思是“皮带上的金属扣”。最接近的干扰项 \"exposure\"（曝光）不符合语境，会使句意不通，因此只有 \"buckle\" 合适。",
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
              "Relating to early times",
              "An area of a country or the world",
              "To control the functioning of a machine",
              "A substance added to food or other products"
            ],
            "optionsZh": [
              "与早期时代有关的",
              "国家或世界上的一个地区",
              "操控机器的运转",
              "添加到食品或其他产品中的物质"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"additive\" most nearly means \"A substance added to food or other products.\" The strongest distractor, \"To control the functioning of a machine.\" belongs to another concept and does not fit the context, so \"A substance added to food or other products.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"additive\" 最接近的意思是“添加到食品或其他产品中的物质”。最强的干扰项“操控机器的运转”表达的是另一个概念，不符合语境，因此应选“添加到食品或其他产品中的物质”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q180",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The label lists every food _____ used in the snack, including artificial colours.\"",
            "questionZh": "选择最恰当的单词完成句子：\"标签列出了这种零食中使用的每一种食品_____，包括人工色素。\"",
            "options": [
              "center",
              "additive",
              "semaphore",
              "employer"
            ],
            "optionsZh": [
              "中心",
              "添加剂",
              "同步原语",
              "为工人劳动支付报酬的人或公司"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The label lists every food _____ used in the snack, including artificial colours.\" calls for \"additive\", which means a substance added to food or other products. The strongest distractor, \"center\", does not fit the context and would make the sentence illogical, so \"additive\" is the only suitable choice.",
            "explanationZh": "句子“标签列出了这种零食中使用的每一种食品_____，包括人工色素。”需要填 \"additive\"，意思是“添加到食品或其他产品中的物质”。最接近的干扰项 \"center\"（中心）不符合语境，会使句意不通，因此只有 \"additive\" 合适。",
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
              "A sentence or phrase asked to get information or an answer",
              "To persuade by force or threats",
              "Treating people equally and reasonably",
              "The number 15"
            ],
            "optionsZh": [
              "为获取信息或答案而提出的句子或短语",
              "通过武力或威胁说服",
              "公平对待他人、合情合理的",
              "数字十五"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"question\" most nearly means \"A sentence or phrase asked to get information or an answer.\" The strongest distractor, \"To persuade by force or threats.\" belongs to another concept and does not fit the context, so \"A sentence or phrase asked to get information or an answer.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"question\" 最接近的意思是“为获取信息或答案而提出的句子或短语”。最强的干扰项“通过武力或威胁说服”表达的是另一个概念，不符合语境，因此应选“为获取信息或答案而提出的句子或短语”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q184",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"If you have a _____ about the assignment, please ask me after class.\"",
            "questionZh": "选择最恰当的单词完成句子：\"如果你对作业有_____，请在课后问我。\"",
            "options": [
              "cement",
              "question",
              "employer",
              "colour"
            ],
            "optionsZh": [
              "水泥",
              "问题",
              "为工人劳动支付报酬的人或公司",
              "颜色"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"If you have a _____ about the assignment, please ask me after class.\" calls for \"question\", which means a sentence or phrase asked to get information or an answer. The strongest distractor, \"cement\", does not fit the context and would make the sentence illogical, so \"question\" is the only suitable choice.",
            "explanationZh": "句子“如果你对作业有_____，请在课后问我。”需要填 \"question\"，意思是“为获取信息或答案而提出的句子或短语”。最接近的干扰项 \"cement\"（水泥）不符合语境，会使句意不通，因此只有 \"question\" 合适。",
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
              "In or from another country",
              "Extract, transform, and load process",
              "A skilled worker who makes things by hand",
              "A person or company that pays workers for their labor"
            ],
            "optionsZh": [
              "在另一国家或来自另一国家的",
              "提取、转换和加载过程",
              "手艺娴熟的工匠",
              "为工人劳动支付报酬的人或公司"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"overseas\" most nearly means \"In or from another country.\" The strongest distractor, \"Extract, transform, and load process.\" belongs to another concept and does not fit the context, so \"In or from another country.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"overseas\" 最接近的意思是“在另一国家或来自另一国家的”。最强的干扰项“提取、转换和加载过程”表达的是另一个概念，不符合语境，因此应选“在另一国家或来自另一国家的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q188",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The company plans to open three _____ branches in Southeast Asia next year.\"",
            "questionZh": "选择最恰当的单词完成句子：\"公司计划明年在东南亚开设三家_____分支机构。\"",
            "options": [
              "edible",
              "overseas",
              "chronic",
              "fair"
            ],
            "optionsZh": [
              "可食用的",
              "海外的",
              "慢性的",
              "公平的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The company plans to open three _____ branches in Southeast Asia next year.\" calls for \"overseas\", which means in or from another country. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"overseas\" is the only suitable choice.",
            "explanationZh": "句子“公司计划明年在东南亚开设三家_____分支机构。”需要填 \"overseas\"，意思是“在另一国家或来自另一国家的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"overseas\" 合适。",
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
              "To teach or direct someone",
              "Clearing of forests",
              "To follow or try to achieve something over time",
              "Extremely cold"
            ],
            "optionsZh": [
              "教导或指示某人",
              "砍伐森林",
              "长期追随或努力实现某事",
              "极其寒冷的"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"instruct\" most nearly means \"To teach or direct someone.\" The strongest distractor, \"Clearing of forests.\" belongs to another concept and does not fit the context, so \"To teach or direct someone.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"instruct\" 最接近的意思是“教导或指示某人”。最强的干扰项“砍伐森林”表达的是另一个概念，不符合语境，因此应选“教导或指示某人”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q192",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The supervisor will _____ the new staff on how to handle customer complaints safely.\"",
            "questionZh": "选择最恰当的单词完成句子：\"主管将_____新员工如何安全地处理客户投诉。\"",
            "options": [
              "instruct",
              "detest",
              "resemble",
              "compose"
            ],
            "optionsZh": [
              "指导",
              "厌恶",
              "像",
              "作曲"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The supervisor will _____ the new staff on how to handle customer complaints safely.\" calls for \"instruct\", which means to teach or direct someone. The strongest distractor, \"detest\", does not fit the context and would make the sentence illogical, so \"instruct\" is the only suitable choice.",
            "explanationZh": "句子“主管将_____新员工如何安全地处理客户投诉。”需要填 \"instruct\"，意思是“教导或指示某人”。最接近的干扰项 \"detest\"（厌恶）不符合语境，会使句意不通，因此只有 \"instruct\" 合适。",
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
              "Simple and most important",
              "To close and open the eyes quickly",
              "A printing establishment or publisher",
              "Traditional beliefs and stories"
            ],
            "optionsZh": [
              "简单而最重要的",
              "快速闭合又睁开双眼",
              "印刷出版机构，出版社",
              "传统的信仰和故事"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"blink\" most nearly means \"To close and open the eyes quickly.\" The strongest distractor, \"Simple and most important.\" belongs to another concept and does not fit the context, so \"To close and open the eyes quickly.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"blink\" 最接近的意思是“快速闭合又睁开双眼”。最强的干扰项“简单而最重要的”表达的是另一个概念，不符合语境，因此应选“快速闭合又睁开双眼”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q196",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The bright light forced her to _____ several times before she could see clearly.\"",
            "questionZh": "选择最恰当的单词完成句子：\"强光迫使她_____了好几次，才看清东西。\"",
            "options": [
              "blink",
              "adjudicate",
              "resemble",
              "codify"
            ],
            "optionsZh": [
              "眨眼",
              "对有争议事项作出正式判决",
              "像",
              "编成法典"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The bright light forced her to _____ several times before she could see clearly.\" calls for \"blink\", which means to close and open the eyes quickly. The strongest distractor, \"adjudicate\", does not fit the context and would make the sentence illogical, so \"blink\" is the only suitable choice.",
            "explanationZh": "句子“强光迫使她_____了好几次，才看清东西。”需要填 \"blink\"，意思是“快速闭合又睁开双眼”。最接近的干扰项 \"adjudicate\"（对有争议事项作出正式判决）不符合语境，会使句意不通，因此只有 \"blink\" 合适。",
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
              "Relating to early times",
              "The number 15",
              "To arrange things into groups",
              "Feeling awkward or ashamed"
            ],
            "optionsZh": [
              "与早期时代有关的",
              "数字十五",
              "把事物按类别整理",
              "感到尴尬或羞愧的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"fifteen\" most nearly means \"The number 15.\" The strongest distractor, \"Relating to early times.\" belongs to another concept and does not fit the context, so \"The number 15.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"fifteen\" 最接近的意思是“数字十五”。最强的干扰项“与早期时代有关的”表达的是另一个概念，不符合语境，因此应选“数字十五”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q200",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The short course consists of _____ lessons, and each lesson lasts forty minutes.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这门短期课程共包含_____节课，每节课四十分钟。\"",
            "options": [
              "how",
              "where",
              "fifteen",
              "every"
            ],
            "optionsZh": [
              "怎么",
              "哪里",
              "十五",
              "每个"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The short course consists of _____ lessons, and each lesson lasts forty minutes.\" calls for \"fifteen\", which means the number 15. The strongest distractor, \"every\", does not fit the context and would make the sentence illogical, so \"fifteen\" is the only suitable choice.",
            "explanationZh": "句子“这门短期课程共包含_____节课，每节课四十分钟。”需要填 \"fifteen\"，意思是“数字十五”。最接近的干扰项 \"every\"（每个）不符合语境，会使句意不通，因此只有 \"fifteen\" 合适。",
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
              "Traditional beliefs and stories",
              "Observing data at a single point in time",
              "Inflammation of the sinuses",
              "Nervous strain, or the state of being stretched tight"
            ],
            "optionsZh": [
              "传统的信仰和故事",
              "在单一时间点观察数据的",
              "鼻窦的炎症",
              "精神紧张，或绳子被拉紧的状态"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"tension\" most nearly means \"Nervous strain, or the state of being stretched tight.\" The strongest distractor, \"Inflammation of the sinuses.\" belongs to another concept and does not fit the context, so \"Nervous strain, or the state of being stretched tight.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"tension\" 最接近的意思是“精神紧张，或绳子被拉紧的状态”。最强的干扰项“鼻窦的炎症”表达的是另一个概念，不符合语境，因此应选“精神紧张，或绳子被拉紧的状态”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q204",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"You could feel the _____ in the room as the two rivals waited for the results.\"",
            "questionZh": "选择最恰当的单词完成句子：\"当两位对手等待结果时，你可以感觉到房间里的_____。\"",
            "options": [
              "pocket",
              "ladder",
              "tension",
              "sandwich"
            ],
            "optionsZh": [
              "口袋",
              "梯子",
              "紧张",
              "三明治"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"You could feel the _____ in the room as the two rivals waited for the results.\" calls for \"tension\", which means nervous strain, or the state of being stretched tight. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"tension\" is the only suitable choice.",
            "explanationZh": "句子“当两位对手等待结果时，你可以感觉到房间里的_____。”需要填 \"tension\"，意思是“精神紧张，或绳子被拉紧的状态”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"tension\" 合适。",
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
              "Something that is true and can be checked",
              "Chest pain caused by reduced blood flow to the heart",
              "Treating people equally and reasonably",
              "To be alive"
            ],
            "optionsZh": [
              "真实且可以核实的事情",
              "因心脏血流减少引起的胸痛",
              "公平对待他人、合情合理的",
              "活着，生存"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"live\" most nearly means \"To be alive.\" The strongest distractor, \"Treating people equally and reasonably.\" belongs to another concept and does not fit the context, so \"To be alive.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"live\" 最接近的意思是“活着，生存”。最强的干扰项“公平对待他人、合情合理的”表达的是另一个概念，不符合语境，因此应选“活着，生存”。",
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
              "A large thin piece of cloth, paper or metal",
              "Deliberate deception",
              "Living in nature, not tame",
              "A substance added to food or other products"
            ],
            "optionsZh": [
              "一大片薄的布、纸或金属",
              "蓄意的欺骗",
              "生活在自然界、未经驯化的",
              "添加到食品或其他产品中的物质"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"wild\" most nearly means \"Living in nature, not tame.\" The strongest distractor, \"A substance added to food or other products.\" belongs to another concept and does not fit the context, so \"Living in nature, not tame.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"wild\" 最接近的意思是“生活在自然界、未经驯化的”。最强的干扰项“添加到食品或其他产品中的物质”表达的是另一个概念，不符合语境，因此应选“生活在自然界、未经驯化的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q211",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The park rangers warned visitors not to feed the _____ animals because they may bite.\"",
            "questionZh": "选择最恰当的单词完成句子：\"公园护林员警告游客不要喂食_____动物，因为它们可能会咬人。\"",
            "options": [
              "wild",
              "elastic",
              "capacious",
              "edible"
            ],
            "optionsZh": [
              "野生的",
              "有弹性的",
              "内部空间很大的",
              "可食用的"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The park rangers warned visitors not to feed the _____ animals because they may bite.\" calls for \"wild\", which means living in nature, not tame. The strongest distractor, \"elastic\", does not fit the context and would make the sentence illogical, so \"wild\" is the only suitable choice.",
            "explanationZh": "句子“公园护林员警告游客不要喂食_____动物，因为它们可能会咬人。”需要填 \"wild\"，意思是“生活在自然界、未经驯化的”。最接近的干扰项 \"elastic\"（有弹性的）不符合语境，会使句意不通，因此只有 \"wild\" 合适。",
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
              "A less serious criminal offense",
              "Chest pain caused by reduced blood flow to the heart",
              "A synchronization primitive",
              "Greatly surprised or impressed"
            ],
            "optionsZh": [
              "较不严重的刑事犯罪",
              "因心脏血流减少引起的胸痛",
              "一种同步原语",
              "非常惊讶或赞叹的"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"amazed\" most nearly means \"Greatly surprised or impressed.\" The strongest distractor, \"A synchronization primitive.\" belongs to another concept and does not fit the context, so \"Greatly surprised or impressed.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"amazed\" 最接近的意思是“非常惊讶或赞叹的”。最强的干扰项“一种同步原语”表达的是另一个概念，不符合语境，因此应选“非常惊讶或赞叹的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q215",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"We were _____ at how quickly the tiny village had grown into a busy modern town.\"",
            "questionZh": "选择最恰当的单词完成句子：\"我们对这个小村庄如此迅速地发展为繁忙的现代城镇感到_____。\"",
            "options": [
              "amazed",
              "reprehensible",
              "chronic",
              "edible"
            ],
            "optionsZh": [
              "惊奇的",
              "应受谴责的",
              "慢性的",
              "可食用的"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"We were _____ at how quickly the tiny village had grown into a busy modern town.\" calls for \"amazed\", which means greatly surprised or impressed. The strongest distractor, \"reprehensible\", does not fit the context and would make the sentence illogical, so \"amazed\" is the only suitable choice.",
            "explanationZh": "句子“我们对这个小村庄如此迅速地发展为繁忙的现代城镇感到_____。”需要填 \"amazed\"，意思是“非常惊讶或赞叹的”。最接近的干扰项 \"reprehensible\"（应受谴责的）不符合语境，会使句意不通，因此只有 \"amazed\" 合适。",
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
              "A reduction or disappearance of disease signs",
              "Long-lasting and recurrent",
              "Treating people equally and reasonably",
              "Something that puts you in a better position"
            ],
            "optionsZh": [
              "疾病征兆的减轻或消失",
              "长期持续且反复发作的",
              "公平对待他人、合情合理的",
              "让你处于更有利地位的事物"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"advantage\" most nearly means \"Something that puts you in a better position.\" The strongest distractor, \"Treating people equally and reasonably.\" belongs to another concept and does not fit the context, so \"Something that puts you in a better position.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"advantage\" 最接近的意思是“让你处于更有利地位的事物”。最强的干扰项“公平对待他人、合情合理的”表达的是另一个概念，不符合语境，因此应选“让你处于更有利地位的事物”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q219",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Living close to the station is a great _____ because I can walk to work in ten minutes.\"",
            "questionZh": "选择最恰当的单词完成句子：\"住在车站附近是一大_____，因为我步行十分钟就能到公司。\"",
            "options": [
              "advantage",
              "craftsman",
              "rainforest",
              "reengineering"
            ],
            "optionsZh": [
              "优势",
              "工匠",
              "雨林",
              "为提高效率而重新设计业务流程"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"Living close to the station is a great _____ because I can walk to work in ten minutes.\" calls for \"advantage\", which means something that puts you in a better position. The strongest distractor, \"craftsman\", does not fit the context and would make the sentence illogical, so \"advantage\" is the only suitable choice.",
            "explanationZh": "句子“住在车站附近是一大_____，因为我步行十分钟就能到公司。”需要填 \"advantage\"，意思是“让你处于更有利地位的事物”。最接近的干扰项 \"craftsman\"（工匠）不符合语境，会使句意不通，因此只有 \"advantage\" 合适。",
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
              "A task or situation that tests ability",
              "Feeling awkward or ashamed",
              "To organize rules into a written system"
            ],
            "optionsZh": [
              "永久离开某人或某物的行为",
              "考验能力的任务或处境",
              "感到尴尬或羞愧的",
              "把规则整理成书面体系"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"abandonment\" most nearly means \"The act of leaving someone or something permanently.\" The strongest distractor, \"A task or situation that tests ability.\" belongs to another concept and does not fit the context, so \"The act of leaving someone or something permanently.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"abandonment\" 最接近的意思是“永久离开某人或某物的行为”。最强的干扰项“考验能力的任务或处境”表达的是另一个概念，不符合语境，因此应选“永久离开某人或某物的行为”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q223",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ of the old factory left hundreds of workers without jobs.\"",
            "questionZh": "选择最恰当的单词完成句子：\"旧工厂的_____使数百名工人失去了工作。\"",
            "options": [
              "abolition",
              "incision",
              "labyrinth",
              "abandonment"
            ],
            "optionsZh": [
              "废除",
              "手术切口",
              "迷宫",
              "放弃"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The _____ of the old factory left hundreds of workers without jobs.\" calls for \"abandonment\", which means the act of leaving someone or something permanently. The strongest distractor, \"labyrinth\", does not fit the context and would make the sentence illogical, so \"abandonment\" is the only suitable choice.",
            "explanationZh": "句子“旧工厂的_____使数百名工人失去了工作。”需要填 \"abandonment\"，意思是“永久离开某人或某物的行为”。最接近的干扰项 \"labyrinth\"（迷宫）不符合语境，会使句意不通，因此只有 \"abandonment\" 合适。",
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
              "An adult female chicken",
              "A printing establishment or publisher",
              "The color of ripe bananas or lemons",
              "To create music"
            ],
            "optionsZh": [
              "成年的雌性鸡",
              "印刷出版机构，出版社",
              "熟香蕉或柠檬的颜色",
              "创作音乐"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"hen\" most nearly means \"An adult female chicken.\" The strongest distractor, \"A printing establishment or publisher.\" belongs to another concept and does not fit the context, so \"An adult female chicken.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"hen\" 最接近的意思是“成年的雌性鸡”。最强的干扰项“印刷出版机构，出版社”表达的是另一个概念，不符合语境，因此应选“成年的雌性鸡”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q227",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"One _____ laid four eggs in the straw nest behind the barn.\"",
            "questionZh": "选择最恰当的单词完成句子：\"一只_____在谷仓后面的草窝里下了四个蛋。\"",
            "options": [
              "center",
              "leadership",
              "co-founder",
              "hen"
            ],
            "optionsZh": [
              "中心",
              "领导一个团队或组织的行为",
              "与另一人共同创立公司的人",
              "母鸡"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"One _____ laid four eggs in the straw nest behind the barn.\" calls for \"hen\", which means an adult female chicken. The strongest distractor, \"co-founder\", does not fit the context and would make the sentence illogical, so \"hen\" is the only suitable choice.",
            "explanationZh": "句子“一只_____在谷仓后面的草窝里下了四个蛋。”需要填 \"hen\"，意思是“成年的雌性鸡”。最接近的干扰项 \"co-founder\"（与另一人共同创立公司的人）不符合语境，会使句意不通，因此只有 \"hen\" 合适。",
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
              "Living in nature, not tame",
              "An area with a particular purpose or character",
              "A wet tropical forest"
            ],
            "optionsZh": [
              "感到尴尬或羞愧的",
              "生活在自然界、未经驯化的",
              "具有特定用途或特点的区域",
              "潮湿的热带森林"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"embarrassed\" most nearly means \"Feeling awkward or ashamed.\" The strongest distractor, \"Living in nature, not tame.\" belongs to another concept and does not fit the context, so \"Feeling awkward or ashamed.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"embarrassed\" 最接近的意思是“感到尴尬或羞愧的”。最强的干扰项“生活在自然界、未经驯化的”表达的是另一个概念，不符合语境，因此应选“感到尴尬或羞愧的”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q231",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"She felt _____ when she realized she had called her new boss by the wrong name.\"",
            "questionZh": "选择最恰当的单词完成句子：\"当她意识到自己叫错了新老板的名字时，她感到很_____。\"",
            "options": [
              "capacious",
              "antithetical",
              "embarrassed",
              "edible"
            ],
            "optionsZh": [
              "内部空间很大的",
              "直接对立或对比的",
              "尴尬的",
              "可食用的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"She felt _____ when she realized she had called her new boss by the wrong name.\" calls for \"embarrassed\", which means feeling awkward or ashamed. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"embarrassed\" is the only suitable choice.",
            "explanationZh": "句子“当她意识到自己叫错了新老板的名字时，她感到很_____。”需要填 \"embarrassed\"，意思是“感到尴尬或羞愧的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"embarrassed\" 合适。",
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
              "An old counting tool with beads on rods",
              "Each one of a group",
              "A small mark that spoils the appearance of something",
              "To communicate and cooperate between groups"
            ],
            "optionsZh": [
              "一种带珠子的古老计算工具",
              "群体中的每一个",
              "破坏事物外观的小斑点",
              "在团体之间沟通与合作"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"every\" most nearly means \"Each one of a group.\" The strongest distractor, \"An old counting tool with beads on rods.\" belongs to another concept and does not fit the context, so \"Each one of a group.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"every\" 最接近的意思是“群体中的每一个”。最强的干扰项“一种带珠子的古老计算工具”表达的是另一个概念，不符合语境，因此应选“群体中的每一个”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q235",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"_____ member of the team must attend the safety training on Friday.\"",
            "questionZh": "选择最恰当的单词完成句子：\"团队中的_____成员都必须参加周五的安全培训。\"",
            "options": [
              "how",
              "where",
              "every",
              "fifteen"
            ],
            "optionsZh": [
              "怎么",
              "哪里",
              "每个",
              "十五"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"_____ member of the team must attend the safety training on Friday.\" calls for \"every\", which means each one of a group. The strongest distractor, \"fifteen\", does not fit the context and would make the sentence illogical, so \"every\" is the only suitable choice.",
            "explanationZh": "句子“团队中的_____成员都必须参加周五的安全培训。”需要填 \"every\"，意思是“群体中的每一个”。最接近的干扰项 \"fifteen\"（十五）不符合语境，会使句意不通，因此只有 \"every\" 合适。",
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
              "Relating to early times",
              "A written message sent to someone, usually in an envelope",
              "Relating to archaeology",
              "Imitation of a process"
            ],
            "optionsZh": [
              "与早期时代有关的",
              "寄给某人的书面信息，通常装在信封里",
              "与考古学有关的",
              "对某一过程的模拟"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"letter\" most nearly means \"A written message sent to someone, usually in an envelope.\" The strongest distractor, \"Relating to early times.\" belongs to another concept and does not fit the context, so \"A written message sent to someone, usually in an envelope.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"letter\" 最接近的意思是“寄给某人的书面信息，通常装在信封里”。最强的干扰项“与早期时代有关的”表达的是另一个概念，不符合语境，因此应选“寄给某人的书面信息，通常装在信封里”。",
            "difficulty": "easy",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q239",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"She wrote a long _____ to her grandmother describing her first week at university.\"",
            "questionZh": "选择最恰当的单词完成句子：\"她给祖母写了一封长_____，描述自己上大学的头一周。\"",
            "options": [
              "simulation",
              "embolism",
              "letter",
              "labyrinth"
            ],
            "optionsZh": [
              "对过程的模拟",
              "血栓阻塞血管",
              "信",
              "迷宫"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"She wrote a long _____ to her grandmother describing her first week at university.\" calls for \"letter\", which means a written message sent to someone, usually in an envelope. The strongest distractor, \"labyrinth\", does not fit the context and would make the sentence illogical, so \"letter\" is the only suitable choice.",
            "explanationZh": "句子“她给祖母写了一封长_____，描述自己上大学的头一周。”需要填 \"letter\"，意思是“寄给某人的书面信息，通常装在信封里”。最接近的干扰项 \"labyrinth\"（迷宫）不符合语境，会使句意不通，因此只有 \"letter\" 合适。",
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
              "A synchronization primitive",
              "The act of excluding",
              "A blood vessel carrying blood to the heart",
              "Greatly surprised or impressed"
            ],
            "optionsZh": [
              "一种同步原语",
              "排斥在外的行为",
              "把血液送回心脏的血管",
              "非常惊讶或赞叹的"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"vein\" most nearly means \"A blood vessel carrying blood to the heart.\" The strongest distractor, \"Greatly surprised or impressed.\" belongs to another concept and does not fit the context, so \"A blood vessel carrying blood to the heart.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"vein\" 最接近的意思是“把血液送回心脏的血管”。最强的干扰项“非常惊讶或赞叹的”表达的是另一个概念，不符合语境，因此应选“把血液送回心脏的血管”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q243",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The nurse gently inserted the needle into a _____ in the patient's left arm.\"",
            "questionZh": "选择最恰当的单词完成句子：\"护士轻轻将针头刺入病人左臂的一条_____。\"",
            "options": [
              "challenge",
              "vein",
              "aroma",
              "angina"
            ],
            "optionsZh": [
              "挑战",
              "静脉",
              "香气",
              "心绞痛"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The nurse gently inserted the needle into a _____ in the patient's left arm.\" calls for \"vein\", which means a blood vessel carrying blood to the heart. The strongest distractor, \"challenge\", does not fit the context and would make the sentence illogical, so \"vein\" is the only suitable choice.",
            "explanationZh": "句子“护士轻轻将针头刺入病人左臂的一条_____。”需要填 \"vein\"，意思是“把血液送回心脏的血管”。最接近的干扰项 \"challenge\"（挑战）不符合语境，会使句意不通，因此只有 \"vein\" 合适。",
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
              "Deserving censure or strong disapproval",
              "A material burned to produce heat or power",
              "An object that produces a magnetic field",
              "Able to stretch and return to its original shape"
            ],
            "optionsZh": [
              "应受谴责或强烈反对的",
              "燃烧以产生热量或动力的材料",
              "能产生磁场的物体",
              "能伸展并恢复原状的"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"magnet\" most nearly means \"An object that produces a magnetic field.\" The strongest distractor, \"Able to stretch and return to its original shape.\" belongs to another concept and does not fit the context, so \"An object that produces a magnetic field.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"magnet\" 最接近的意思是“能产生磁场的物体”。最强的干扰项“能伸展并恢复原状的”表达的是另一个概念，不符合语境，因此应选“能产生磁场的物体”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q247",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He used a small _____ to pick up the steel pins that had fallen under the desk.\"",
            "questionZh": "选择最恰当的单词完成句子：\"他用一块小_____吸起了掉在桌子下面的钢针。\"",
            "options": [
              "Kanban",
              "magnet",
              "student",
              "rice"
            ],
            "optionsZh": [
              "可视化工作流管理方法",
              "磁铁",
              "学生",
              "米饭"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"He used a small _____ to pick up the steel pins that had fallen under the desk.\" calls for \"magnet\", which means an object that produces a magnetic field. The strongest distractor, \"Kanban\", does not fit the context and would make the sentence illogical, so \"magnet\" is the only suitable choice.",
            "explanationZh": "句子“他用一块小_____吸起了掉在桌子下面的钢针。”需要填 \"magnet\"，意思是“能产生磁场的物体”。最接近的干扰项 \"Kanban\"（可视化工作流管理方法）不符合语境，会使句意不通，因此只有 \"magnet\" 合适。",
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
              "Greatly surprised or impressed",
              "A small bag sewn into clothing for carrying small objects",
              "A set of steps used for climbing up something",
              "The art of making objects from clay"
            ],
            "optionsZh": [
              "非常惊讶或赞叹的",
              "缝在衣服里用来装小物件的袋子",
              "用来向上攀爬的一组踏步",
              "用黏土制作器物的艺术"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"ladder\" most nearly means \"A set of steps used for climbing up something.\" The strongest distractor, \"The art of making objects from clay.\" belongs to another concept and does not fit the context, so \"A set of steps used for climbing up something.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"ladder\" 最接近的意思是“用来向上攀爬的一组踏步”。最强的干扰项“用黏土制作器物的艺术”表达的是另一个概念，不符合语境，因此应选“用来向上攀爬的一组踏步”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q251",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The painter climbed the _____ to reach the top of the high wall.\"",
            "questionZh": "选择最恰当的单词完成句子：\"油漆工爬上_____去够高墙的顶部。\"",
            "options": [
              "ladder",
              "sandwich",
              "notation",
              "zone"
            ],
            "optionsZh": [
              "梯子",
              "三明治",
              "记谱法",
              "区域"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The painter climbed the _____ to reach the top of the high wall.\" calls for \"ladder\", which means a set of steps used for climbing up something. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"ladder\" is the only suitable choice.",
            "explanationZh": "句子“油漆工爬上_____去够高墙的顶部。”需要填 \"ladder\"，意思是“用来向上攀爬的一组踏步”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"ladder\" 合适。",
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
              "Chest pain caused by reduced blood flow to the heart",
              "To be in charge of",
              "A large painting on a wall",
              "Relating to early times"
            ],
            "optionsZh": [
              "因心脏血流减少引起的胸痛",
              "负责掌管",
              "画在墙上的大型绘画",
              "与早期时代有关的"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"primitive\" most nearly means \"Relating to early times.\" The strongest distractor, \"A large painting on a wall.\" belongs to another concept and does not fit the context, so \"Relating to early times.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"primitive\" 最接近的意思是“与早期时代有关的”。最强的干扰项“画在墙上的大型绘画”表达的是另一个概念，不符合语境，因此应选“与早期时代有关的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q255",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The museum displays _____ tools made of stone and bone from the earliest settlements.\"",
            "questionZh": "选择最恰当的单词完成句子：\"博物馆展出来自最早定居点的石制和骨制_____工具。\"",
            "options": [
              "primitive",
              "sociological",
              "fast",
              "reprehensible"
            ],
            "optionsZh": [
              "原始的",
              "社会学的",
              "快的",
              "应受谴责的"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The museum displays _____ tools made of stone and bone from the earliest settlements.\" calls for \"primitive\", which means relating to early times. The strongest distractor, \"sociological\", does not fit the context and would make the sentence illogical, so \"primitive\" is the only suitable choice.",
            "explanationZh": "句子“博物馆展出来自最早定居点的石制和骨制_____工具。”需要填 \"primitive\"，意思是“与早期时代有关的”。最接近的干扰项 \"sociological\"（社会学的）不符合语境，会使句意不通，因此只有 \"primitive\" 合适。",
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
              "Relating to early times",
              "The highest or climactic point",
              "To make a liquid weaker by adding water",
              "The process of manufacturing goods in large quantities"
            ],
            "optionsZh": [
              "与早期时代有关的",
              "最高点或高潮",
              "加水使液体变淡",
              "大批量制造商品的过程"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"production\" most nearly means \"The process of manufacturing goods in large quantities.\" The strongest distractor, \"To make a liquid weaker by adding water.\" belongs to another concept and does not fit the context, so \"The process of manufacturing goods in large quantities.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"production\" 最接近的意思是“大批量制造商品的过程”。最强的干扰项“加水使液体变淡”表达的是另一个概念，不符合语境，因此应选“大批量制造商品的过程”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q259",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The factory increased its _____ by twenty percent after installing the new machines.\"",
            "questionZh": "选择最恰当的单词完成句子：\"安装新机器后，这家工厂的_____提高了百分之二十。\"",
            "options": [
              "production",
              "sandwich",
              "pocket",
              "ladder"
            ],
            "optionsZh": [
              "大量制造商品的过程",
              "三明治",
              "口袋",
              "梯子"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The factory increased its _____ by twenty percent after installing the new machines.\" calls for \"production\", which means the process of manufacturing goods in large quantities. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"production\" is the only suitable choice.",
            "explanationZh": "句子“安装新机器后，这家工厂的_____提高了百分之二十。”需要填 \"production\"，意思是“大批量制造商品的过程”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"production\" 合适。",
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
              "Parasitic infection transmitted by mosquitoes",
              "A machine that serves food or works automatically",
              "A pleasant strong smell",
              "To teach or direct someone"
            ],
            "optionsZh": [
              "由蚊子传播的寄生虫感染",
              "自动供应食物或自动运作的机器",
              "一种怡人而浓烈的气味",
              "教导或指示某人"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"malaria\" most nearly means \"Parasitic infection transmitted by mosquitoes.\" The strongest distractor, \"A machine that serves food or works automatically.\" belongs to another concept and does not fit the context, so \"Parasitic infection transmitted by mosquitoes.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"malaria\" 最接近的意思是“由蚊子传播的寄生虫感染”。最强的干扰项“自动供应食物或自动运作的机器”表达的是另一个概念，不符合语境，因此应选“由蚊子传播的寄生虫感染”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q263",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Travellers to tropical regions should take medicine to protect themselves against _____.\"",
            "questionZh": "选择最恰当的单词完成句子：\"前往热带地区的旅客应服药以预防_____。\"",
            "options": [
              "labyrinth",
              "east",
              "rice",
              "malaria"
            ],
            "optionsZh": [
              "迷宫",
              "东方",
              "米饭",
              "疟疾"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"Travellers to tropical regions should take medicine to protect themselves against _____.\" calls for \"malaria\", which means parasitic infection transmitted by mosquitoes. The strongest distractor, \"rice\", does not fit the context and would make the sentence illogical, so \"malaria\" is the only suitable choice.",
            "explanationZh": "句子“前往热带地区的旅客应服药以预防_____。”需要填 \"malaria\"，意思是“由蚊子传播的寄生虫感染”。最接近的干扰项 \"rice\"（米饭）不符合语境，会使句意不通，因此只有 \"malaria\" 合适。",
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
              "To be a warning or indication of future events",
              "A small furry pet that catches mice",
              "The direction where the sun rises",
              "Able to stretch and return to its original shape"
            ],
            "optionsZh": [
              "预示未来事件即将发生的迹象",
              "会捉老鼠的毛茸茸的小宠物",
              "太阳升起的方向",
              "能伸展并恢复原状的"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"foreshadow\" most nearly means \"To be a warning or indication of future events.\" The strongest distractor, \"A small furry pet that catches mice.\" belongs to another concept and does not fit the context, so \"To be a warning or indication of future events.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"foreshadow\" 最接近的意思是“预示未来事件即将发生的迹象”。最强的干扰项“会捉老鼠的毛茸茸的小宠物”表达的是另一个概念，不符合语境，因此应选“预示未来事件即将发生的迹象”。",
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
              "A visual workflow management method",
              "Relating to early times",
              "A less serious criminal offense",
              "A firm providing expert advice in a particular field"
            ],
            "optionsZh": [
              "可视化的工作流管理方法",
              "与早期时代有关的",
              "较不严重的刑事犯罪",
              "在特定领域提供专家建议的公司"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"consultancy\" most nearly means \"A firm providing expert advice in a particular field.\" The strongest distractor, \"A less serious criminal offense.\" belongs to another concept and does not fit the context, so \"A firm providing expert advice in a particular field.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"consultancy\" 最接近的意思是“在特定领域提供专家建议的公司”。最强的干扰项“较不严重的刑事犯罪”表达的是另一个概念，不符合语境，因此应选“在特定领域提供专家建议的公司”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q270",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"She works for a small _____ that advises banks on how to manage risk.\"",
            "questionZh": "选择最恰当的单词完成句子：\"她在一家小型的_____工作，为银行提供风险管理建议。\"",
            "options": [
              "ladder",
              "magnet",
              "pocket",
              "consultancy"
            ],
            "optionsZh": [
              "梯子",
              "磁铁",
              "口袋",
              "在某一领域提供专家建议的公司"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"She works for a small _____ that advises banks on how to manage risk.\" calls for \"consultancy\", which means a firm providing expert advice in a particular field. The strongest distractor, \"pocket\", does not fit the context and would make the sentence illogical, so \"consultancy\" is the only suitable choice.",
            "explanationZh": "句子“她在一家小型的_____工作，为银行提供风险管理建议。”需要填 \"consultancy\"，意思是“在特定领域提供专家建议的公司”。最接近的干扰项 \"pocket\"（口袋）不符合语境，会使句意不通，因此只有 \"consultancy\" 合适。",
            "difficulty": "medium",
            "estimatedTime": 55
          },
          {
            "id": "mtp3-q271",
            "exam": "TOEIC",
            "section": "Reading",
            "type": "meaning-in-context",
            "question": "In the business memo, the word \"HIV\" most nearly means:",
            "questionZh": "在商务备忘录中，单词 \"HIV\" 最接近的意思是：",
            "options": [
              "Each one of a group",
              "A soft covering for the head, often with a short front part",
              "Human immunodeficiency virus",
              "A less serious criminal offense"
            ],
            "optionsZh": [
              "群体中的每一个",
              "戴在头上的软帽，通常前部有短帽檐",
              "人类免疫缺陷病毒",
              "较不严重的刑事犯罪"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"HIV\" most nearly means \"Human immunodeficiency virus.\" The strongest distractor, \"A less serious criminal offense.\" belongs to another concept and does not fit the context, so \"Human immunodeficiency virus.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"HIV\" 最接近的意思是“人类免疫缺陷病毒”。最强的干扰项“较不严重的刑事犯罪”表达的是另一个概念，不符合语境，因此应选“人类免疫缺陷病毒”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q274",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A blood test can show whether a person has been infected with _____.\"",
            "questionZh": "选择最恰当的单词完成句子：\"血液检测可以显示一个人是否感染了_____。\"",
            "options": [
              "SAML",
              "SQL",
              "ETL",
              "HIV"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "结构化查询语言",
              "提取、转换和加载过程",
              "人类免疫缺陷病毒"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"A blood test can show whether a person has been infected with _____.\" calls for \"HIV\", which means human immunodeficiency virus. The strongest distractor, \"ETL\", does not fit the context and would make the sentence illogical, so \"HIV\" is the only suitable choice.",
            "explanationZh": "句子“血液检测可以显示一个人是否感染了_____。”需要填 \"HIV\"，意思是“人类免疫缺陷病毒”。最接近的干扰项 \"ETL\"（提取、转换和加载过程）不符合语境，会使句意不通，因此只有 \"HIV\" 合适。",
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
              "An old counting tool with beads on rods",
              "Security assertion markup language",
              "Coming between two stages",
              "A metal fastener for a belt"
            ],
            "optionsZh": [
              "一种带珠子的古老计算工具",
              "安全断言标记语言",
              "介于两个阶段之间的",
              "皮带上的金属扣"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"intermediate\" most nearly means \"Coming between two stages.\" The strongest distractor, \"A metal fastener for a belt.\" belongs to another concept and does not fit the context, so \"Coming between two stages.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"intermediate\" 最接近的意思是“介于两个阶段之间的”。最强的干扰项“皮带上的金属扣”表达的是另一个概念，不符合语境，因此应选“介于两个阶段之间的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q278",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Students who pass the beginner course move on to the _____ level next term.\"",
            "questionZh": "选择最恰当的单词完成句子：\"通过初级课程的学生下学期将升入_____水平。\"",
            "options": [
              "hostile",
              "elastic",
              "edible",
              "intermediate"
            ],
            "optionsZh": [
              "敌对的",
              "有弹性的",
              "可食用的",
              "中间的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"Students who pass the beginner course move on to the _____ level next term.\" calls for \"intermediate\", which means coming between two stages. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"intermediate\" is the only suitable choice.",
            "explanationZh": "句子“通过初级课程的学生下学期将升入_____水平。”需要填 \"intermediate\"，意思是“介于两个阶段之间的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"intermediate\" 合适。",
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
              "Long-lasting and recurrent",
              "A person who established a company together with another",
              "Structured query language",
              "A person who makes maps"
            ],
            "optionsZh": [
              "长期持续且反复发作的",
              "与另一人共同创办公司的人",
              "结构化查询语言",
              "绘制地图的人"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"SQL\" most nearly means \"Structured query language.\" The strongest distractor, \"A person who makes maps.\" belongs to another concept and does not fit the context, so \"Structured query language.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"SQL\" 最接近的意思是“结构化查询语言”。最强的干扰项“绘制地图的人”表达的是另一个概念，不符合语境，因此应选“结构化查询语言”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q282",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The analyst used _____ to query the sales database and produce a weekly report.\"",
            "questionZh": "选择最恰当的单词完成句子：\"分析师用_____查询销售数据库并生成周报。\"",
            "options": [
              "SQL",
              "SAML",
              "ETL",
              "STI"
            ],
            "optionsZh": [
              "结构化查询语言",
              "安全断言标记语言",
              "提取、转换和加载过程",
              "性传播感染"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The analyst used _____ to query the sales database and produce a weekly report.\" calls for \"SQL\", which means structured query language. The strongest distractor, \"SAML\", does not fit the context and would make the sentence illogical, so \"SQL\" is the only suitable choice.",
            "explanationZh": "句子“分析师用_____查询销售数据库并生成周报。”需要填 \"SQL\"，意思是“结构化查询语言”。最接近的干扰项 \"SAML\"（安全断言标记语言）不符合语境，会使句意不通，因此只有 \"SQL\" 合适。",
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
              "A small bag sewn into clothing for carrying small objects",
              "A person who established a company together with another",
              "Not hard to do",
              "Long-lasting and recurrent"
            ],
            "optionsZh": [
              "缝在衣服里用来装小物件的袋子",
              "与另一人共同创办公司的人",
              "不难做到的",
              "长期持续且反复发作的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"co-founder\" most nearly means \"A person who established a company together with another.\" The strongest distractor, \"A small bag sewn into clothing for carrying small objects.\" belongs to another concept and does not fit the context, so \"A person who established a company together with another.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"co-founder\" 最接近的意思是“与另一人共同创办公司的人”。最强的干扰项“缝在衣服里用来装小物件的袋子”表达的是另一个概念，不符合语境，因此应选“与另一人共同创办公司的人”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q286",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The company's _____ left after five years to start a new project in another city.\"",
            "questionZh": "选择最恰当的单词完成句子：\"公司的_____在五年后离开，去另一座城市开始新项目。\"",
            "options": [
              "co-founder",
              "reengineering",
              "production",
              "challenge"
            ],
            "optionsZh": [
              "与另一人共同创立公司的人",
              "为提高效率而重新设计业务流程",
              "大量制造商品的过程",
              "挑战"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The company's _____ left after five years to start a new project in another city.\" calls for \"co-founder\", which means a person who established a company together with another. The strongest distractor, \"reengineering\", does not fit the context and would make the sentence illogical, so \"co-founder\" is the only suitable choice.",
            "explanationZh": "句子“公司的_____在五年后离开，去另一座城市开始新项目。”需要填 \"co-founder\"，意思是“与另一人共同创办公司的人”。最接近的干扰项 \"reengineering\"（为提高效率而重新设计业务流程）不符合语境，会使句意不通，因此只有 \"co-founder\" 合适。",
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
              "Relating to early times",
              "Having a lot of space inside",
              "A reduction in size, extent, or importance",
              "A reduction or disappearance of disease signs"
            ],
            "optionsZh": [
              "与早期时代有关的",
              "内部空间很大的",
              "在大小、范围或重要性上的减少",
              "疾病征兆的减轻或消失"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"capacious\" most nearly means \"Having a lot of space inside.\" The strongest distractor, \"Relating to early times.\" belongs to another concept and does not fit the context, so \"Having a lot of space inside.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"capacious\" 最接近的意思是“内部空间很大的”。最强的干扰项“与早期时代有关的”表达的是另一个概念，不符合语境，因此应选“内部空间很大的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q290",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The new minivan has a _____ boot that can hold five large suitcases.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这辆新小型面包车有一个_____的后备箱，可以放下五个大行李箱。\"",
            "options": [
              "edible",
              "capacious",
              "exponential",
              "hostile"
            ],
            "optionsZh": [
              "可食用的",
              "内部空间很大的",
              "指数级的",
              "敌对的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The new minivan has a _____ boot that can hold five large suitcases.\" calls for \"capacious\", which means having a lot of space inside. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"capacious\" is the only suitable choice.",
            "explanationZh": "句子“这辆新小型面包车有一个_____的后备箱，可以放下五个大行李箱。”需要填 \"capacious\"，意思是“内部空间很大的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"capacious\" 合适。",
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
              "Relating to ideology",
              "To close and open the eyes quickly",
              "A reduction or disappearance of disease signs"
            ],
            "optionsZh": [
              "从总数中减去一笔数额",
              "与意识形态有关的",
              "快速闭合又睁开双眼",
              "疾病征兆的减轻或消失"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"deduct\" most nearly means \"To subtract an amount from a total.\" The strongest distractor, \"Relating to ideology.\" belongs to another concept and does not fit the context, so \"To subtract an amount from a total.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"deduct\" 最接近的意思是“从总数中减去一笔数额”。最强的干扰项“与意识形态有关的”表达的是另一个概念，不符合语境，因此应选“从总数中减去一笔数额”。",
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
              "Structured query language",
              "Even and not rough",
              "Simple and most important",
              "A firm providing expert advice in a particular field"
            ],
            "optionsZh": [
              "结构化查询语言",
              "平坦而不粗糙的",
              "简单而最重要的",
              "在特定领域提供专家建议的公司"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"smooth\" most nearly means \"Even and not rough.\" The strongest distractor, \"Structured query language.\" belongs to another concept and does not fit the context, so \"Even and not rough.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"smooth\" 最接近的意思是“平坦而不粗糙的”。最强的干扰项“结构化查询语言”表达的是另一个概念，不符合语境，因此应选“平坦而不粗糙的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q297",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The table was sanded until its surface became completely _____ to the touch.\"",
            "questionZh": "选择最恰当的单词完成句子：\"桌子被打磨到表面摸起来完全_____。\"",
            "options": [
              "edible",
              "ideological",
              "smooth",
              "hostile"
            ],
            "optionsZh": [
              "可食用的",
              "意识形态的",
              "光滑的",
              "敌对的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The table was sanded until its surface became completely _____ to the touch.\" calls for \"smooth\", which means even and not rough. The strongest distractor, \"hostile\", does not fit the context and would make the sentence illogical, so \"smooth\" is the only suitable choice.",
            "explanationZh": "句子“桌子被打磨到表面摸起来完全_____。”需要填 \"smooth\"，意思是“平坦而不粗糙的”。最接近的干扰项 \"hostile\"（敌对的）不符合语境，会使句意不通，因此只有 \"smooth\" 合适。",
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
              "Very great or intense",
              "Hardening of arteries from plaque buildup",
              "A pleasant strong smell",
              "The quality of being spiritual"
            ],
            "optionsZh": [
              "极其巨大或强烈的",
              "因斑块堆积而导致的动脉硬化",
              "一种怡人而浓烈的气味",
              "具有灵性的特质"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"atherosclerosis\" most nearly means \"Hardening of arteries from plaque buildup.\" The strongest distractor, \"Very great or intense.\" belongs to another concept and does not fit the context, so \"Hardening of arteries from plaque buildup.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"atherosclerosis\" 最接近的意思是“因斑块堆积而导致的动脉硬化”。最强的干扰项“极其巨大或强烈的”表达的是另一个概念，不符合语境，因此应选“因斑块堆积而导致的动脉硬化”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q301",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A diet high in saturated fat can contribute to _____, the hardening of the arteries.\"",
            "questionZh": "选择最恰当的单词完成句子：\"高饱和脂肪饮食会导致_____，即动脉硬化。\"",
            "options": [
              "malaria",
              "abandonment",
              "atherosclerosis",
              "abolition"
            ],
            "optionsZh": [
              "疟疾",
              "放弃",
              "因斑块堆积导致的动脉硬化",
              "废除"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"A diet high in saturated fat can contribute to _____, the hardening of the arteries.\" calls for \"atherosclerosis\", which means hardening of arteries from plaque buildup. The strongest distractor, \"abolition\", does not fit the context and would make the sentence illogical, so \"atherosclerosis\" is the only suitable choice.",
            "explanationZh": "句子“高饱和脂肪饮食会导致_____，即动脉硬化。”需要填 \"atherosclerosis\"，意思是“因斑块堆积而导致的动脉硬化”。最接近的干扰项 \"abolition\"（废除）不符合语境，会使句意不通，因此只有 \"atherosclerosis\" 合适。",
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
              "A task or situation that tests ability",
              "A less serious criminal offense",
              "Very great or intense",
              "Directly opposed or contrasted"
            ],
            "optionsZh": [
              "考验能力的任务或处境",
              "较不严重的刑事犯罪",
              "极其巨大或强烈的",
              "直接对立或相反的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"misdemeanor\" most nearly means \"A less serious criminal offense.\" The strongest distractor, \"A task or situation that tests ability.\" belongs to another concept and does not fit the context, so \"A less serious criminal offense.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"misdemeanor\" 最接近的意思是“较不严重的刑事犯罪”。最强的干扰项“考验能力的任务或处境”表达的是另一个概念，不符合语境，因此应选“较不严重的刑事犯罪”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q305",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Driving without a licence is treated as a _____ rather than a serious crime in many places.\"",
            "questionZh": "选择最恰当的单词完成句子：\"在许多地方，无证驾驶被视为_____而非重罪。\"",
            "options": [
              "notation",
              "fact",
              "misdemeanor",
              "movement"
            ],
            "optionsZh": [
              "记谱法",
              "事实",
              "较不严重的刑事犯罪",
              "运动"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"Driving without a licence is treated as a _____ rather than a serious crime in many places.\" calls for \"misdemeanor\", which means a less serious criminal offense. The strongest distractor, \"movement\", does not fit the context and would make the sentence illogical, so \"misdemeanor\" is the only suitable choice.",
            "explanationZh": "句子“在许多地方，无证驾驶被视为_____而非重罪。”需要填 \"misdemeanor\"，意思是“较不严重的刑事犯罪”。最接近的干扰项 \"movement\"（运动）不符合语境，会使句意不通，因此只有 \"misdemeanor\" 合适。",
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
              "The action of leading a group or organization",
              "A royal seat",
              "A small bag sewn into clothing for carrying small objects",
              "An emotional state"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "国王或女王的座椅，王位",
              "缝在衣服里用来装小物件的袋子",
              "一种情绪状态"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"throne\" most nearly means \"A royal seat.\" The strongest distractor, \"The action of leading a group or organization.\" belongs to another concept and does not fit the context, so \"A royal seat.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"throne\" 最接近的意思是“国王或女王的座椅，王位”。最强的干扰项“领导一个团队或组织的行为”表达的是另一个概念，不符合语境，因此应选“国王或女王的座椅，王位”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q309",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The young prince was crowned and took his place on the _____ after his father's death.\"",
            "questionZh": "选择最恰当的单词完成句子：\"年轻的王子在父亲去世后加冕，登上了_____。\"",
            "options": [
              "additive",
              "abolition",
              "throne",
              "malaria"
            ],
            "optionsZh": [
              "添加剂",
              "废除",
              "王位",
              "疟疾"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The young prince was crowned and took his place on the _____ after his father's death.\" calls for \"throne\", which means a royal seat. The strongest distractor, \"malaria\", does not fit the context and would make the sentence illogical, so \"throne\" is the only suitable choice.",
            "explanationZh": "句子“年轻的王子在父亲去世后加冕，登上了_____。”需要填 \"throne\"，意思是“国王或女王的座椅，王位”。最接近的干扰项 \"malaria\"（疟疾）不符合语境，会使句意不通，因此只有 \"throne\" 合适。",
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
              "A large painting on a wall",
              "Clearing of forests",
              "Deserving censure or strong disapproval",
              "The quality of light that makes things look red, blue or green"
            ],
            "optionsZh": [
              "画在墙上的大型绘画",
              "砍伐森林",
              "应受谴责或强烈反对的",
              "使物体呈现红、蓝、绿等颜色的光的属性"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"mural\" most nearly means \"A large painting on a wall.\" The strongest distractor, \"Clearing of forests.\" belongs to another concept and does not fit the context, so \"A large painting on a wall.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"mural\" 最接近的意思是“画在墙上的大型绘画”。最强的干扰项“砍伐森林”表达的是另一个概念，不符合语境，因此应选“画在墙上的大型绘画”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q313",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A huge colourful _____ covering the side of the building has become a local landmark.\"",
            "questionZh": "选择最恰当的单词完成句子：\"一幅覆盖整面建筑侧墙的巨幅彩色_____已成为当地地标。\"",
            "options": [
              "region",
              "ceramics",
              "legend",
              "mural"
            ],
            "optionsZh": [
              "地区",
              "用黏土制造物品的艺术",
              "传说",
              "墙上的大型绘画"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"A huge colourful _____ covering the side of the building has become a local landmark.\" calls for \"mural\", which means a large painting on a wall. The strongest distractor, \"legend\", does not fit the context and would make the sentence illogical, so \"mural\" is the only suitable choice.",
            "explanationZh": "句子“一幅覆盖整面建筑侧墙的巨幅彩色_____已成为当地地标。”需要填 \"mural\"，意思是“画在墙上的大型绘画”。最接近的干扰项 \"legend\"（传说）不符合语境，会使句意不通，因此只有 \"mural\" 合适。",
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
              "A gray powder used in building",
              "The capacity to accept delay without anger",
              "Two pieces of bread with food between them",
              "A written system for music"
            ],
            "optionsZh": [
              "用于建筑的一种灰色粉末",
              "面对延误而不发怒的忍耐力",
              "两片面包中间夹着食物的食品",
              "为音乐记谱的书面体系"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"cement\" most nearly means \"A gray powder used in building.\" The strongest distractor, \"The capacity to accept delay without anger.\" belongs to another concept and does not fit the context, so \"A gray powder used in building.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"cement\" 最接近的意思是“用于建筑的一种灰色粉末”。最强的干扰项“面对延误而不发怒的忍耐力”表达的是另一个概念，不符合语境，因此应选“用于建筑的一种灰色粉末”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q317",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The workers mixed _____ with sand and water to make concrete for the foundation.\"",
            "questionZh": "选择最恰当的单词完成句子：\"工人们把_____与沙子和水混合，制成地基用的混凝土。\"",
            "options": [
              "car",
              "automat",
              "abolition",
              "cement"
            ],
            "optionsZh": [
              "汽车",
              "自动装置",
              "废除",
              "水泥"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The workers mixed _____ with sand and water to make concrete for the foundation.\" calls for \"cement\", which means a gray powder used in building. The strongest distractor, \"abolition\", does not fit the context and would make the sentence illogical, so \"cement\" is the only suitable choice.",
            "explanationZh": "句子“工人们把_____与沙子和水混合，制成地基用的混凝土。”需要填 \"cement\"，意思是“用于建筑的一种灰色粉末”。最接近的干扰项 \"abolition\"（废除）不符合语境，会使句意不通，因此只有 \"cement\" 合适。",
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
              "To make a formal judgment on a disputed matter",
              "A level of quality that is accepted",
              "Very great or intense",
              "To look like someone or something"
            ],
            "optionsZh": [
              "对有争议的事项作出正式裁决",
              "被普遍认可的质量水准",
              "极其巨大或强烈的",
              "看起来像某人或某物"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"adjudicate\" most nearly means \"To make a formal judgment on a disputed matter.\" The strongest distractor, \"A level of quality that is accepted.\" belongs to another concept and does not fit the context, so \"To make a formal judgment on a disputed matter.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"adjudicate\" 最接近的意思是“对有争议的事项作出正式裁决”。最强的干扰项“被普遍认可的质量水准”表达的是另一个概念，不符合语境，因此应选“对有争议的事项作出正式裁决”。",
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
              "To mention something as an example or source",
              "An area with a particular purpose or character",
              "To persuade by force or threats",
              "Able to stretch and return to its original shape"
            ],
            "optionsZh": [
              "把某事作为例子或来源提及",
              "具有特定用途或特点的区域",
              "通过武力或威胁说服",
              "能伸展并恢复原状的"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"cite\" most nearly means \"To mention something as an example or source.\" The strongest distractor, \"An area with a particular purpose or character.\" belongs to another concept and does not fit the context, so \"To mention something as an example or source.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"cite\" 最接近的意思是“把某事作为例子或来源提及”。最强的干扰项“具有特定用途或特点的区域”表达的是另一个概念，不符合语境，因此应选“把某事作为例子或来源提及”。",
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
              "A wet tropical forest",
              "A section of a legal document",
              "The highest or climactic point",
              "Deserving censure or strong disapproval"
            ],
            "optionsZh": [
              "潮湿的热带森林",
              "法律文件中的一个条款",
              "最高点或高潮",
              "应受谴责或强烈反对的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"clause\" most nearly means \"A section of a legal document.\" The strongest distractor, \"A wet tropical forest.\" belongs to another concept and does not fit the context, so \"A section of a legal document.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"clause\" 最接近的意思是“法律文件中的一个条款”。最强的干扰项“潮湿的热带森林”表达的是另一个概念，不符合语境，因此应选“法律文件中的一个条款”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q327",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The contract contains a special _____ allowing either side to end the agreement early.\"",
            "questionZh": "选择最恰当的单词完成句子：\"合同中有一条特殊_____，允许任何一方提前终止协议。\"",
            "options": [
              "sinusitis",
              "abacus",
              "clause",
              "bottom-line"
            ],
            "optionsZh": [
              "鼻窦炎",
              "算盘",
              "条款",
              "最终的净财务结果"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The contract contains a special _____ allowing either side to end the agreement early.\" calls for \"clause\", which means a section of a legal document. The strongest distractor, \"bottom-line\", does not fit the context and would make the sentence illogical, so \"clause\" is the only suitable choice.",
            "explanationZh": "句子“合同中有一条特殊_____，允许任何一方提前终止协议。”需要填 \"clause\"，意思是“法律文件中的一个条款”。最接近的干扰项 \"bottom-line\"（最终的净财务结果）不符合语境，会使句意不通，因此只有 \"clause\" 合适。",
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
              "A small mark that spoils the appearance of something",
              "The action of leading a group or organization",
              "The place at a border where bags are checked",
              "The quality of being spiritual"
            ],
            "optionsZh": [
              "破坏事物外观的小斑点",
              "领导一个团队或组织的行为",
              "边境上检查行李的地方",
              "具有灵性的特质"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"leadership\" most nearly means \"The action of leading a group or organization.\" The strongest distractor, \"A small mark that spoils the appearance of something.\" belongs to another concept and does not fit the context, so \"The action of leading a group or organization.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"leadership\" 最接近的意思是“领导一个团队或组织的行为”。最强的干扰项“破坏事物外观的小斑点”表达的是另一个概念，不符合语境，因此应选“领导一个团队或组织的行为”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q331",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Her calm _____ during the crisis earned her the respect of the whole team.\"",
            "questionZh": "选择最恰当的单词完成句子：\"她在危机中沉着的_____为她赢得了整个团队的尊重。\"",
            "options": [
              "fact",
              "malaria",
              "folklore",
              "leadership"
            ],
            "optionsZh": [
              "事实",
              "疟疾",
              "民俗",
              "领导一个团队或组织的行为"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"Her calm _____ during the crisis earned her the respect of the whole team.\" calls for \"leadership\", which means the action of leading a group or organization. The strongest distractor, \"folklore\", does not fit the context and would make the sentence illogical, so \"leadership\" is the only suitable choice.",
            "explanationZh": "句子“她在危机中沉着的_____为她赢得了整个团队的尊重。”需要填 \"leadership\"，意思是“领导一个团队或组织的行为”。最接近的干扰项 \"folklore\"（民俗）不符合语境，会使句意不通，因此只有 \"leadership\" 合适。",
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
              "A printing establishment or publisher",
              "To subtract an amount from a total",
              "A synchronization primitive",
              "Relating to early times"
            ],
            "optionsZh": [
              "印刷出版机构，出版社",
              "从总数中减去一笔数额",
              "一种同步原语",
              "与早期时代有关的"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"press\" most nearly means \"A printing establishment or publisher.\" The strongest distractor, \"To subtract an amount from a total.\" belongs to another concept and does not fit the context, so \"A printing establishment or publisher.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"press\" 最接近的意思是“印刷出版机构，出版社”。最强的干扰项“从总数中减去一笔数额”表达的是另一个概念，不符合语境，因此应选“印刷出版机构，出版社”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q335",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The university _____ has published more than fifty textbooks on economics.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这家大学_____已经出版了五十多本经济学教材。\"",
            "options": [
              "incision",
              "abundance",
              "abolition",
              "press"
            ],
            "optionsZh": [
              "手术切口",
              "丰富",
              "废除",
              "出版社"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The university _____ has published more than fifty textbooks on economics.\" calls for \"press\", which means a printing establishment or publisher. The strongest distractor, \"abolition\", does not fit the context and would make the sentence illogical, so \"press\" is the only suitable choice.",
            "explanationZh": "句子“这家大学_____已经出版了五十多本经济学教材。”需要填 \"press\"，意思是“印刷出版机构，出版社”。最接近的干扰项 \"abolition\"（废除）不符合语境，会使句意不通，因此只有 \"press\" 合适。",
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
              "A traditional story often about historical events",
              "A less serious criminal offense",
              "Twelve o'clock at night",
              "Structured query language"
            ],
            "optionsZh": [
              "常与历史事件有关的传统故事",
              "较不严重的刑事犯罪",
              "夜晚十二点",
              "结构化查询语言"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"legend\" most nearly means \"A traditional story often about historical events.\" The strongest distractor, \"A less serious criminal offense.\" belongs to another concept and does not fit the context, so \"A traditional story often about historical events.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"legend\" 最接近的意思是“常与历史事件有关的传统故事”。最强的干扰项“较不严重的刑事犯罪”表达的是另一个概念，不符合语境，因此应选“常与历史事件有关的传统故事”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q339",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"According to local _____, a brave sailor once saved the village from a terrible storm.\"",
            "questionZh": "选择最恰当的单词完成句子：\"根据当地_____，一位勇敢的水手曾从可怕的风暴中拯救了村庄。\"",
            "options": [
              "clause",
              "pocket",
              "center",
              "legend"
            ],
            "optionsZh": [
              "条款",
              "口袋",
              "中心",
              "传说"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"According to local _____, a brave sailor once saved the village from a terrible storm.\" calls for \"legend\", which means a traditional story often about historical events. The strongest distractor, \"center\", does not fit the context and would make the sentence illogical, so \"legend\" is the only suitable choice.",
            "explanationZh": "句子“根据当地_____，一位勇敢的水手曾从可怕的风暴中拯救了村庄。”需要填 \"legend\"，意思是“常与历史事件有关的传统故事”。最接近的干扰项 \"center\"（中心）不符合语境，会使句意不通，因此只有 \"legend\" 合适。",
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
              "Traditional beliefs and stories",
              "The act of abolishing",
              "A wet tropical forest",
              "A reduction in size, extent, or importance"
            ],
            "optionsZh": [
              "传统的信仰和故事",
              "废除的行为",
              "潮湿的热带森林",
              "在大小、范围或重要性上的减少"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"diminution\" most nearly means \"A reduction in size, extent, or importance.\" The strongest distractor, \"A wet tropical forest.\" belongs to another concept and does not fit the context, so \"A reduction in size, extent, or importance.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"diminution\" 最接近的意思是“在大小、范围或重要性上的减少”。最强的干扰项“潮湿的热带森林”表达的是另一个概念，不符合语境，因此应选“在大小、范围或重要性上的减少”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q343",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The new safety rules led to a clear _____ in the number of accidents at the plant.\"",
            "questionZh": "选择最恰当的单词完成句子：\"新的安全规定使工厂事故数量明显_____。\"",
            "options": [
              "diminution",
              "wife",
              "labyrinth",
              "science"
            ],
            "optionsZh": [
              "在大小、范围或重要性上的减少",
              "妻子",
              "迷宫",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The new safety rules led to a clear _____ in the number of accidents at the plant.\" calls for \"diminution\", which means a reduction in size, extent, or importance. The strongest distractor, \"wife\", does not fit the context and would make the sentence illogical, so \"diminution\" is the only suitable choice.",
            "explanationZh": "句子“新的安全规定使工厂事故数量明显_____。”需要填 \"diminution\"，意思是“在大小、范围或重要性上的减少”。最接近的干扰项 \"wife\"（妻子）不符合语境，会使句意不通，因此只有 \"diminution\" 合适。",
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
              "A firm providing expert advice in a particular field",
              "A large thin piece of cloth, paper or metal",
              "A substance added to food or other products",
              "The highest or climactic point"
            ],
            "optionsZh": [
              "在特定领域提供专家建议的公司",
              "一大片薄的布、纸或金属",
              "添加到食品或其他产品中的物质",
              "最高点或高潮"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"culmination\" most nearly means \"The highest or climactic point.\" The strongest distractor, \"A substance added to food or other products.\" belongs to another concept and does not fit the context, so \"The highest or climactic point.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"culmination\" 最接近的意思是“最高点或高潮”。最强的干扰项“添加到食品或其他产品中的物质”表达的是另一个概念，不符合语境，因此应选“最高点或高潮”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q347",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The awards ceremony was the _____ of months of hard work by the whole cast.\"",
            "questionZh": "选择最恰当的单词完成句子：\"颁奖典礼是整个剧组数月努力的_____。\"",
            "options": [
              "culmination",
              "sandwich",
              "pocket",
              "magnet"
            ],
            "optionsZh": [
              "最高点或高潮",
              "三明治",
              "口袋",
              "磁铁"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The awards ceremony was the _____ of months of hard work by the whole cast.\" calls for \"culmination\", which means the highest or climactic point. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"culmination\" is the only suitable choice.",
            "explanationZh": "句子“颁奖典礼是整个剧组数月努力的_____。”需要填 \"culmination\"，意思是“最高点或高潮”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"culmination\" 合适。",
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
              "The place at a border where bags are checked",
              "To make a formal judgment on a disputed matter",
              "To make a liquid weaker by adding water",
              "The base on which something is built"
            ],
            "optionsZh": [
              "边境上检查行李的地方",
              "对有争议的事项作出正式裁决",
              "加水使液体变淡",
              "建筑物所依托的基座，基础"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"foundation\" most nearly means \"The base on which something is built.\" The strongest distractor, \"To make a liquid weaker by adding water.\" belongs to another concept and does not fit the context, so \"The base on which something is built.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"foundation\" 最接近的意思是“建筑物所依托的基座，基础”。最强的干扰项“加水使液体变淡”表达的是另一个概念，不符合语境，因此应选“建筑物所依托的基座，基础”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q351",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Engineers poured concrete for the _____ before any of the walls were built.\"",
            "questionZh": "选择最恰当的单词完成句子：\"工程师在砌墙之前先浇筑了_____的混凝土。\"",
            "options": [
              "sandwich",
              "foundation",
              "press",
              "folklore"
            ],
            "optionsZh": [
              "三明治",
              "基础",
              "出版社",
              "民俗"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Engineers poured concrete for the _____ before any of the walls were built.\" calls for \"foundation\", which means the base on which something is built. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"foundation\" is the only suitable choice.",
            "explanationZh": "句子“工程师在砌墙之前先浇筑了_____的混凝土。”需要填 \"foundation\"，意思是“建筑物所依托的基座，基础”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"foundation\" 合适。",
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
              "Nervous strain, or the state of being stretched tight",
              "A small bag sewn into clothing for carrying small objects",
              "To control the functioning of a machine",
              "Greatly surprised or impressed"
            ],
            "optionsZh": [
              "精神紧张，或绳子被拉紧的状态",
              "缝在衣服里用来装小物件的袋子",
              "操控机器的运转",
              "非常惊讶或赞叹的"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"operate\" most nearly means \"To control the functioning of a machine.\" The strongest distractor, \"Greatly surprised or impressed.\" belongs to another concept and does not fit the context, so \"To control the functioning of a machine.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"operate\" 最接近的意思是“操控机器的运转”。最强的干扰项“非常惊讶或赞叹的”表达的是另一个概念，不符合语境，因此应选“操控机器的运转”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q355",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Only trained staff are allowed to _____ this machine after the safety briefing.\"",
            "questionZh": "选择最恰当的单词完成句子：\"只有受过培训的员工才被允许在安全培训后_____这台机器。\"",
            "options": [
              "liaise",
              "operate",
              "compose",
              "cajole"
            ],
            "optionsZh": [
              "在团体之间进行沟通和合作",
              "操作",
              "作曲",
              "哄劝"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Only trained staff are allowed to _____ this machine after the safety briefing.\" calls for \"operate\", which means to control the functioning of a machine. The strongest distractor, \"liaise\", does not fit the context and would make the sentence illogical, so \"operate\" is the only suitable choice.",
            "explanationZh": "句子“只有受过培训的员工才被允许在安全培训后_____这台机器。”需要填 \"operate\"，意思是“操控机器的运转”。最接近的干扰项 \"liaise\"（在团体之间进行沟通和合作）不符合语境，会使句意不通，因此只有 \"operate\" 合适。",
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
              "Greatly surprised or impressed",
              "To talk proudly about oneself",
              "To make a liquid weaker by adding water",
              "A wet tropical forest"
            ],
            "optionsZh": [
              "非常惊讶或赞叹的",
              "自夸，骄傲地谈论自己",
              "加水使液体变淡",
              "潮湿的热带森林"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"dilute\" most nearly means \"To make a liquid weaker by adding water.\" The strongest distractor, \"A wet tropical forest.\" belongs to another concept and does not fit the context, so \"To make a liquid weaker by adding water.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"dilute\" 最接近的意思是“加水使液体变淡”。最强的干扰项“潮湿的热带森林”表达的是另一个概念，不符合语境，因此应选“加水使液体变淡”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q359",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Always _____ the concentrated cleaner with cold water before you apply it to the floor.\"",
            "questionZh": "选择最恰当的单词完成句子：\"在地板上使用之前，务必用冷水_____浓缩清洁剂。\"",
            "options": [
              "urge",
              "dilute",
              "erode",
              "codify"
            ],
            "optionsZh": [
              "敦促",
              "稀释",
              "侵蚀",
              "编成法典"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Always _____ the concentrated cleaner with cold water before you apply it to the floor.\" calls for \"dilute\", which means to make a liquid weaker by adding water. The strongest distractor, \"urge\", does not fit the context and would make the sentence illogical, so \"dilute\" is the only suitable choice.",
            "explanationZh": "句子“在地板上使用之前，务必用冷水_____浓缩清洁剂。”需要填 \"dilute\"，意思是“加水使液体变淡”。最接近的干扰项 \"urge\"（敦促）不符合语境，会使句意不通，因此只有 \"dilute\" 合适。",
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
              "A written message sent to someone, usually in an envelope",
              "Able to stretch and return to its original shape",
              "An emotional state",
              "Relating to ideology"
            ],
            "optionsZh": [
              "寄给某人的书面信息，通常装在信封里",
              "能伸展并恢复原状的",
              "一种情绪状态",
              "与意识形态有关的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"elastic\" most nearly means \"Able to stretch and return to its original shape.\" The strongest distractor, \"A written message sent to someone, usually in an envelope.\" belongs to another concept and does not fit the context, so \"Able to stretch and return to its original shape.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"elastic\" 最接近的意思是“能伸展并恢复原状的”。最强的干扰项“寄给某人的书面信息，通常装在信封里”表达的是另一个概念，不符合语境，因此应选“能伸展并恢复原状的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q363",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The waistband is made of an _____ material that stretches comfortably.\"",
            "questionZh": "选择最恰当的单词完成句子：\"腰带由一种可以舒适伸展的_____材料制成。\"",
            "options": [
              "smooth",
              "overseas",
              "elastic",
              "aloof"
            ],
            "optionsZh": [
              "光滑的",
              "海外的",
              "有弹性的",
              "冷淡的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The waistband is made of an _____ material that stretches comfortably.\" calls for \"elastic\", which means able to stretch and return to its original shape. The strongest distractor, \"aloof\", does not fit the context and would make the sentence illogical, so \"elastic\" is the only suitable choice.",
            "explanationZh": "句子“腰带由一种可以舒适伸展的_____材料制成。”需要填 \"elastic\"，意思是“能伸展并恢复原状的”。最接近的干扰项 \"aloof\"（冷淡的）不符合语境，会使句意不通，因此只有 \"elastic\" 合适。",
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
              "The place at a border where bags are checked",
              "Forming a necessary base or core",
              "An object that produces a magnetic field",
              "A road vehicle with an engine"
            ],
            "optionsZh": [
              "边境上检查行李的地方",
              "构成必要基础的，根本的",
              "能产生磁场的物体",
              "带发动机的公路车辆"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"fundamental\" most nearly means \"Forming a necessary base or core.\" The strongest distractor, \"The place at a border where bags are checked.\" belongs to another concept and does not fit the context, so \"Forming a necessary base or core.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"fundamental\" 最接近的意思是“构成必要基础的，根本的”。最强的干扰项“边境上检查行李的地方”表达的是另一个概念，不符合语境，因此应选“构成必要基础的，根本的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q367",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Access to clean drinking water is a _____ human right, not a luxury.\"",
            "questionZh": "选择最恰当的单词完成句子：\"获得清洁饮用水是一项_____人权，而不是奢侈品。\"",
            "options": [
              "elastic",
              "antithetical",
              "fundamental",
              "edible"
            ],
            "optionsZh": [
              "有弹性的",
              "直接对立或对比的",
              "基本的",
              "可食用的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"Access to clean drinking water is a _____ human right, not a luxury.\" calls for \"fundamental\", which means forming a necessary base or core. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"fundamental\" is the only suitable choice.",
            "explanationZh": "句子“获得清洁饮用水是一项_____人权，而不是奢侈品。”需要填 \"fundamental\"，意思是“构成必要基础的，根本的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"fundamental\" 合适。",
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
              "The process of manufacturing goods in large quantities",
              "To persuade someone using flattery or gentle pressure",
              "A group working for change",
              "To wear away gradually"
            ],
            "optionsZh": [
              "大批量制造商品的过程",
              "用奉承或温和的压力劝说某人",
              "为推动变革而组成的群体，运动",
              "逐渐磨损、侵蚀"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"cajole\" most nearly means \"To persuade someone using flattery or gentle pressure.\" The strongest distractor, \"The process of manufacturing goods in large quantities.\" belongs to another concept and does not fit the context, so \"To persuade someone using flattery or gentle pressure.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"cajole\" 最接近的意思是“用奉承或温和的压力劝说某人”。最强的干扰项“大批量制造商品的过程”表达的是另一个概念，不符合语境，因此应选“用奉承或温和的压力劝说某人”。",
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
              "The process of manufacturing goods in large quantities",
              "The smallest unit of matter",
              "An old counting tool with beads on rods",
              "To guess too low a value for something"
            ],
            "optionsZh": [
              "大批量制造商品的过程",
              "物质的最小单位",
              "一种带珠子的古老计算工具",
              "对某事的数值估计过低"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"underestimate\" most nearly means \"To guess too low a value for something.\" The strongest distractor, \"An old counting tool with beads on rods.\" belongs to another concept and does not fit the context, so \"To guess too low a value for something.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"underestimate\" 最接近的意思是“对某事的数值估计过低”。最强的干扰项“一种带珠子的古老计算工具”表达的是另一个概念，不符合语境，因此应选“对某事的数值估计过低”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q374",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Never _____ the time it takes to test and document a large software release.\"",
            "questionZh": "选择最恰当的单词完成句子：\"千万不要_____测试和记录一次大型软件发布所需的时间。\"",
            "options": [
              "detest",
              "compose",
              "underestimate",
              "resemble"
            ],
            "optionsZh": [
              "厌恶",
              "作曲",
              "低估",
              "像"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"Never _____ the time it takes to test and document a large software release.\" calls for \"underestimate\", which means to guess too low a value for something. The strongest distractor, \"resemble\", does not fit the context and would make the sentence illogical, so \"underestimate\" is the only suitable choice.",
            "explanationZh": "句子“千万不要_____测试和记录一次大型软件发布所需的时间。”需要填 \"underestimate\"，意思是“对某事的数值估计过低”。最接近的干扰项 \"resemble\"（像）不符合语境，会使句意不通，因此只有 \"underestimate\" 合适。",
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
              "Chest pain caused by reduced blood flow to the heart",
              "To create music",
              "Security assertion markup language",
              "An area of a country or the world"
            ],
            "optionsZh": [
              "因心脏血流减少引起的胸痛",
              "创作音乐",
              "安全断言标记语言",
              "国家或世界上的一个地区"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"region\" most nearly means \"An area of a country or the world.\" The strongest distractor, \"Security assertion markup language.\" belongs to another concept and does not fit the context, so \"An area of a country or the world.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"region\" 最接近的意思是“国家或世界上的一个地区”。最强的干扰项“安全断言标记语言”表达的是另一个概念，不符合语境，因此应选“国家或世界上的一个地区”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q378",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"This mountainous _____ is famous for its tea plantations and cool summers.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这个多山的_____以茶园和凉爽的夏季闻名。\"",
            "options": [
              "notation",
              "question",
              "region",
              "movement"
            ],
            "optionsZh": [
              "记谱法",
              "问题",
              "地区",
              "运动"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"This mountainous _____ is famous for its tea plantations and cool summers.\" calls for \"region\", which means an area of a country or the world. The strongest distractor, \"movement\", does not fit the context and would make the sentence illogical, so \"region\" is the only suitable choice.",
            "explanationZh": "句子“这个多山的_____以茶园和凉爽的夏季闻名。”需要填 \"region\"，意思是“国家或世界上的一个地区”。最接近的干扰项 \"movement\"（运动）不符合语境，会使句意不通，因此只有 \"region\" 合适。",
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
              "A sentence or phrase asked to get information or an answer",
              "A traditional story often about historical events",
              "In or from another country",
              "Directly opposed or contrasted"
            ],
            "optionsZh": [
              "为获取信息或答案而提出的句子或短语",
              "常与历史事件有关的传统故事",
              "在另一国家或来自另一国家的",
              "直接对立或相反的"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"antithetical\" most nearly means \"Directly opposed or contrasted.\" The strongest distractor, \"In or from another country.\" belongs to another concept and does not fit the context, so \"Directly opposed or contrasted.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"antithetical\" 最接近的意思是“直接对立或相反的”。最强的干扰项“在另一国家或来自另一国家的”表达的是另一个概念，不符合语境，因此应选“直接对立或相反的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q382",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"His generous behaviour is completely _____ to the selfish image created by the newspapers.\"",
            "questionZh": "选择最恰当的单词完成句子：\"他慷慨的行为与报纸塑造的自私形象完全_____。\"",
            "options": [
              "edible",
              "antithetical",
              "smooth",
              "capacious"
            ],
            "optionsZh": [
              "可食用的",
              "直接对立或对比的",
              "光滑的",
              "内部空间很大的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"His generous behaviour is completely _____ to the selfish image created by the newspapers.\" calls for \"antithetical\", which means directly opposed or contrasted. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"antithetical\" is the only suitable choice.",
            "explanationZh": "句子“他慷慨的行为与报纸塑造的自私形象完全_____。”需要填 \"antithetical\"，意思是“直接对立或相反的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"antithetical\" 合适。",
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
              "Deserving censure or strong disapproval",
              "A reduction in size, extent, or importance",
              "Extremely cold",
              "To strongly encourage someone to act"
            ],
            "optionsZh": [
              "应受谴责或强烈反对的",
              "在大小、范围或重要性上的减少",
              "极其寒冷的",
              "强烈鼓励某人采取行动"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"reprehensible\" most nearly means \"Deserving censure or strong disapproval.\" The strongest distractor, \"A reduction in size, extent, or importance.\" belongs to another concept and does not fit the context, so \"Deserving censure or strong disapproval.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"reprehensible\" 最接近的意思是“应受谴责或强烈反对的”。最强的干扰项“在大小、范围或重要性上的减少”表达的是另一个概念，不符合语境，因此应选“应受谴责或强烈反对的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q386",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Cheating vulnerable customers is a _____ practice that deserves strong criticism.\"",
            "questionZh": "选择最恰当的单词完成句子：\"欺骗弱势客户是一种_____的做法，理应受到强烈谴责。\"",
            "options": [
              "edible",
              "reprehensible",
              "capacious",
              "elastic"
            ],
            "optionsZh": [
              "可食用的",
              "应受谴责的",
              "内部空间很大的",
              "有弹性的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Cheating vulnerable customers is a _____ practice that deserves strong criticism.\" calls for \"reprehensible\", which means deserving censure or strong disapproval. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"reprehensible\" is the only suitable choice.",
            "explanationZh": "句子“欺骗弱势客户是一种_____的做法，理应受到强烈谴责。”需要填 \"reprehensible\"，意思是“应受谴责或强烈反对的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"reprehensible\" 合适。",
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
              "The smallest unit of matter",
              "A written system for music",
              "A substance added to food or other products",
              "Each one of a group"
            ],
            "optionsZh": [
              "物质的最小单位",
              "为音乐记谱的书面体系",
              "添加到食品或其他产品中的物质",
              "群体中的每一个"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"atom\" most nearly means \"The smallest unit of matter.\" The strongest distractor, \"A written system for music.\" belongs to another concept and does not fit the context, so \"The smallest unit of matter.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"atom\" 最接近的意思是“物质的最小单位”。最强的干扰项“为音乐记谱的书面体系”表达的是另一个概念，不符合语境，因此应选“物质的最小单位”。",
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
              "To look like someone or something",
              "Able to stretch and return to its original shape",
              "Parasitic infection transmitted by mosquitoes",
              "Nervous strain, or the state of being stretched tight"
            ],
            "optionsZh": [
              "看起来像某人或某物",
              "能伸展并恢复原状的",
              "由蚊子传播的寄生虫感染",
              "精神紧张，或绳子被拉紧的状态"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"resemble\" most nearly means \"To look like someone or something.\" The strongest distractor, \"Able to stretch and return to its original shape.\" belongs to another concept and does not fit the context, so \"To look like someone or something.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"resemble\" 最接近的意思是“看起来像某人或某物”。最强的干扰项“能伸展并恢复原状的”表达的是另一个概念，不符合语境，因此应选“看起来像某人或某物”。",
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
              "A written system for music",
              "Each one of a group",
              "To be alive",
              "To be in charge of"
            ],
            "optionsZh": [
              "为音乐记谱的书面体系",
              "群体中的每一个",
              "活着，生存",
              "负责掌管"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"manage\" most nearly means \"To be in charge of.\" The strongest distractor, \"To be alive.\" belongs to another concept and does not fit the context, so \"To be in charge of.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"manage\" 最接近的意思是“负责掌管”。最强的干扰项“活着，生存”表达的是另一个概念，不符合语境，因此应选“负责掌管”。",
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
              "A royal seat",
              "To create music",
              "A synchronization primitive",
              "A reduction in size, extent, or importance"
            ],
            "optionsZh": [
              "国王或女王的座椅，王位",
              "创作音乐",
              "一种同步原语",
              "在大小、范围或重要性上的减少"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"semaphore\" most nearly means \"A synchronization primitive.\" The strongest distractor, \"A reduction in size, extent, or importance.\" belongs to another concept and does not fit the context, so \"A synchronization primitive.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"semaphore\" 最接近的意思是“一种同步原语”。最强的干扰项“在大小、范围或重要性上的减少”表达的是另一个概念，不符合语境，因此应选“一种同步原语”。",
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
              "Two pieces of bread with food between them",
              "Inflammation of the sinuses",
              "A reduction in size, extent, or importance",
              "Each one of a group"
            ],
            "optionsZh": [
              "两片面包中间夹着食物的食品",
              "鼻窦的炎症",
              "在大小、范围或重要性上的减少",
              "群体中的每一个"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"sinusitis\" most nearly means \"Inflammation of the sinuses.\" The strongest distractor, \"Two pieces of bread with food between them.\" belongs to another concept and does not fit the context, so \"Inflammation of the sinuses.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"sinusitis\" 最接近的意思是“鼻窦的炎症”。最强的干扰项“两片面包中间夹着食物的食品”表达的是另一个概念，不符合语境，因此应选“鼻窦的炎症”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q402",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A cold that does not improve after ten days may turn into _____ with facial pressure and headache.\"",
            "questionZh": "选择最恰当的单词完成句子：\"感冒十天未见好转可能发展为_____，伴随面部压迫感和头痛。\"",
            "options": [
              "abolition",
              "letter",
              "sinusitis",
              "yellow"
            ],
            "optionsZh": [
              "废除",
              "信",
              "鼻窦炎",
              "黄色"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"A cold that does not improve after ten days may turn into _____ with facial pressure and headache.\" calls for \"sinusitis\", which means inflammation of the sinuses. The strongest distractor, \"yellow\", does not fit the context and would make the sentence illogical, so \"sinusitis\" is the only suitable choice.",
            "explanationZh": "句子“感冒十天未见好转可能发展为_____，伴随面部压迫感和头痛。”需要填 \"sinusitis\"，意思是“鼻窦的炎症”。最接近的干扰项 \"yellow\"（黄色）不符合语境，会使句意不通，因此只有 \"sinusitis\" 合适。",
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
              "The highest or climactic point",
              "An area of a country or the world",
              "To control the functioning of a machine",
              "The final net financial outcome"
            ],
            "optionsZh": [
              "最高点或高潮",
              "国家或世界上的一个地区",
              "操控机器的运转",
              "最终的净财务结果"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"bottom-line\" most nearly means \"The final net financial outcome.\" The strongest distractor, \"To control the functioning of a machine.\" belongs to another concept and does not fit the context, so \"The final net financial outcome.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"bottom-line\" 最接近的意思是“最终的净财务结果”。最强的干扰项“操控机器的运转”表达的是另一个概念，不符合语境，因此应选“最终的净财务结果”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q406",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Higher fuel prices reduced the airline's _____ despite record numbers of passengers.\"",
            "questionZh": "选择最恰当的单词完成句子：\"尽管乘客数量创下纪录，燃油价格上涨仍降低了航空公司的_____。\"",
            "options": [
              "pocket",
              "ladder",
              "bottom-line",
              "sandwich"
            ],
            "optionsZh": [
              "口袋",
              "梯子",
              "最终的净财务结果",
              "三明治"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"Higher fuel prices reduced the airline's _____ despite record numbers of passengers.\" calls for \"bottom-line\", which means the final net financial outcome. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"bottom-line\" is the only suitable choice.",
            "explanationZh": "句子“尽管乘客数量创下纪录，燃油价格上涨仍降低了航空公司的_____。”需要填 \"bottom-line\"，意思是“最终的净财务结果”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"bottom-line\" 合适。",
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
              "Something that puts you in a better position",
              "A large thin piece of cloth, paper or metal",
              "To follow or try to achieve something over time",
              "Very great or intense"
            ],
            "optionsZh": [
              "让你处于更有利地位的事物",
              "一大片薄的布、纸或金属",
              "长期追随或努力实现某事",
              "极其巨大或强烈的"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"overwhelming\" most nearly means \"Very great or intense.\" The strongest distractor, \"To follow or try to achieve something over time.\" belongs to another concept and does not fit the context, so \"Very great or intense.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"overwhelming\" 最接近的意思是“极其巨大或强烈的”。最强的干扰项“长期追随或努力实现某事”表达的是另一个概念，不符合语境，因此应选“极其巨大或强烈的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q410",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The proposal to close the local library met with _____ opposition from residents.\"",
            "questionZh": "选择最恰当的单词完成句子：\"关闭当地图书馆的提议遭到居民_____的反对。\"",
            "options": [
              "capacious",
              "elastic",
              "edible",
              "overwhelming"
            ],
            "optionsZh": [
              "内部空间很大的",
              "有弹性的",
              "可食用的",
              "压倒性的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The proposal to close the local library met with _____ opposition from residents.\" calls for \"overwhelming\", which means very great or intense. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"overwhelming\" is the only suitable choice.",
            "explanationZh": "句子“关闭当地图书馆的提议遭到居民_____的反对。”需要填 \"overwhelming\"，意思是“极其巨大或强烈的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"overwhelming\" 合适。",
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
              "A level of quality that is accepted",
              "To be a warning or indication of future events",
              "A reduction or disappearance of disease signs",
              "A person who is learning"
            ],
            "optionsZh": [
              "被普遍认可的质量水准",
              "预示未来事件即将发生的迹象",
              "疾病征兆的减轻或消失",
              "正在学习的人"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"remission\" most nearly means \"A reduction or disappearance of disease signs.\" The strongest distractor, \"A person who is learning.\" belongs to another concept and does not fit the context, so \"A reduction or disappearance of disease signs.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"remission\" 最接近的意思是“疾病征兆的减轻或消失”。最强的干扰项“正在学习的人”表达的是另一个概念，不符合语境，因此应选“疾病征兆的减轻或消失”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q414",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"After six months of treatment, her cancer went into _____ and she returned to work.\"",
            "questionZh": "选择最恰当的单词完成句子：\"经过六个月治疗，她的癌症进入_____，她重返工作岗位。\"",
            "options": [
              "additive",
              "cartographer",
              "diminution",
              "remission"
            ],
            "optionsZh": [
              "添加剂",
              "制图师",
              "在大小、范围或重要性上的减少",
              "缓解"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"After six months of treatment, her cancer went into _____ and she returned to work.\" calls for \"remission\", which means a reduction or disappearance of disease signs. The strongest distractor, \"diminution\", does not fit the context and would make the sentence illogical, so \"remission\" is the only suitable choice.",
            "explanationZh": "句子“经过六个月治疗，她的癌症进入_____，她重返工作岗位。”需要填 \"remission\"，意思是“疾病征兆的减轻或消失”。最接近的干扰项 \"diminution\"（在大小、范围或重要性上的减少）不符合语境，会使句意不通，因此只有 \"remission\" 合适。",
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
              "To persuade by force or threats",
              "The color of ripe bananas or lemons",
              "A person who makes maps",
              "The process of manufacturing goods in large quantities"
            ],
            "optionsZh": [
              "通过武力或威胁说服",
              "熟香蕉或柠檬的颜色",
              "绘制地图的人",
              "大批量制造商品的过程"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"cartographer\" most nearly means \"A person who makes maps.\" The strongest distractor, \"The process of manufacturing goods in large quantities.\" belongs to another concept and does not fit the context, so \"A person who makes maps.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"cartographer\" 最接近的意思是“绘制地图的人”。最强的干扰项“大批量制造商品的过程”表达的是另一个概念，不符合语境，因此应选“绘制地图的人”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q418",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ drew a detailed map of the coastline using satellite images and old sea charts.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这位_____利用卫星图像和旧海图绘制了海岸线的详尽地图。\"",
            "options": [
              "reengineering",
              "employer",
              "spirituality",
              "cartographer"
            ],
            "optionsZh": [
              "为提高效率而重新设计业务流程",
              "为工人劳动支付报酬的人或公司",
              "灵性",
              "制图师"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The _____ drew a detailed map of the coastline using satellite images and old sea charts.\" calls for \"cartographer\", which means a person who makes maps. The strongest distractor, \"spirituality\", does not fit the context and would make the sentence illogical, so \"cartographer\" is the only suitable choice.",
            "explanationZh": "句子“这位_____利用卫星图像和旧海图绘制了海岸线的详尽地图。”需要填 \"cartographer\"，意思是“绘制地图的人”。最接近的干扰项 \"spirituality\"（灵性）不符合语境，会使句意不通，因此只有 \"cartographer\" 合适。",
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
              "A soft covering for the head, often with a short front part",
              "The process of manufacturing goods in large quantities",
              "A person or company that pays workers for their labor",
              "A large painting on a wall"
            ],
            "optionsZh": [
              "戴在头上的软帽，通常前部有短帽檐",
              "大批量制造商品的过程",
              "为工人劳动支付报酬的人或公司",
              "画在墙上的大型绘画"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"employer\" most nearly means \"A person or company that pays workers for their labor.\" The strongest distractor, \"A large painting on a wall.\" belongs to another concept and does not fit the context, so \"A person or company that pays workers for their labor.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"employer\" 最接近的意思是“为工人劳动支付报酬的人或公司”。最强的干扰项“画在墙上的大型绘画”表达的是另一个概念，不符合语境，因此应选“为工人劳动支付报酬的人或公司”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q422",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A good _____ offers fair pay, safe working conditions and paid holidays.\"",
            "questionZh": "选择最恰当的单词完成句子：\"一个好的_____提供公平的薪酬、安全的工作条件和带薪假期。\"",
            "options": [
              "employer",
              "production",
              "region",
              "throne"
            ],
            "optionsZh": [
              "为工人劳动支付报酬的人或公司",
              "大量制造商品的过程",
              "地区",
              "王位"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"A good _____ offers fair pay, safe working conditions and paid holidays.\" calls for \"employer\", which means a person or company that pays workers for their labor. The strongest distractor, \"production\", does not fit the context and would make the sentence illogical, so \"employer\" is the only suitable choice.",
            "explanationZh": "句子“一个好的_____提供公平的薪酬、安全的工作条件和带薪假期。”需要填 \"employer\"，意思是“为工人劳动支付报酬的人或公司”。最接近的干扰项 \"production\"（大量制造商品的过程）不符合语境，会使句意不通，因此只有 \"employer\" 合适。",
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
              "A section of a legal document",
              "Obstruction of a blood vessel by a clot",
              "Feeling awkward or ashamed",
              "The act of excluding"
            ],
            "optionsZh": [
              "法律文件中的一个条款",
              "血栓阻塞血管",
              "感到尴尬或羞愧的",
              "排斥在外的行为"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"embolism\" most nearly means \"Obstruction of a blood vessel by a clot.\" The strongest distractor, \"A section of a legal document.\" belongs to another concept and does not fit the context, so \"Obstruction of a blood vessel by a clot.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"embolism\" 最接近的意思是“血栓阻塞血管”。最强的干扰项“法律文件中的一个条款”表达的是另一个概念，不符合语境，因此应选“血栓阻塞血管”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q426",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A pulmonary _____ happens when a blood clot blocks an artery in the lungs and requires emergency care.\"",
            "questionZh": "选择最恰当的单词完成句子：\"当血栓阻塞肺部动脉时会发生肺_____，需要紧急救治。\"",
            "options": [
              "embolism",
              "additive",
              "aroma",
              "allele"
            ],
            "optionsZh": [
              "血栓阻塞血管",
              "添加剂",
              "香气",
              "等位基因"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"A pulmonary _____ happens when a blood clot blocks an artery in the lungs and requires emergency care.\" calls for \"embolism\", which means obstruction of a blood vessel by a clot. The strongest distractor, \"additive\", does not fit the context and would make the sentence illogical, so \"embolism\" is the only suitable choice.",
            "explanationZh": "句子“当血栓阻塞肺部动脉时会发生肺_____，需要紧急救治。”需要填 \"embolism\"，意思是“血栓阻塞血管”。最接近的干扰项 \"additive\"（添加剂）不符合语境，会使句意不通，因此只有 \"embolism\" 合适。",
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
              "Unfriendly and ready to argue",
              "A wet tropical forest",
              "The middle point or part of something",
              "To look like someone or something"
            ],
            "optionsZh": [
              "不友好且动辄争吵的",
              "潮湿的热带森林",
              "某物的中间点或中间部分",
              "看起来像某人或某物"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"rainforest\" most nearly means \"A wet tropical forest.\" The strongest distractor, \"Unfriendly and ready to argue.\" belongs to another concept and does not fit the context, so \"A wet tropical forest.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"rainforest\" 最接近的意思是“潮湿的热带森林”。最强的干扰项“不友好且动辄争吵的”表达的是另一个概念，不符合语境，因此应选“潮湿的热带森林”。",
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
              "The act of abolishing",
              "Long-lasting and recurrent",
              "A collection of sacred texts",
              "To make a liquid weaker by adding water"
            ],
            "optionsZh": [
              "废除的行为",
              "长期持续且反复发作的",
              "宗教圣典的合集",
              "加水使液体变淡"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"chronic\" most nearly means \"Long-lasting and recurrent.\" The strongest distractor, \"The act of abolishing.\" belongs to another concept and does not fit the context, so \"Long-lasting and recurrent.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"chronic\" 最接近的意思是“长期持续且反复发作的”。最强的干扰项“废除的行为”表达的是另一个概念，不符合语境，因此应选“长期持续且反复发作的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q433",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Patients with _____ back pain often need long-term physiotherapy rather than a single course of pills.\"",
            "questionZh": "选择最恰当的单词完成句子：\"患有_____背痛的患者通常需要长期理疗，而不是一个疗程的药片。\"",
            "options": [
              "elastic",
              "capacious",
              "chronic",
              "edible"
            ],
            "optionsZh": [
              "有弹性的",
              "内部空间很大的",
              "慢性的",
              "可食用的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"Patients with _____ back pain often need long-term physiotherapy rather than a single course of pills.\" calls for \"chronic\", which means long-lasting and recurrent. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"chronic\" is the only suitable choice.",
            "explanationZh": "句子“患有_____背痛的患者通常需要长期理疗，而不是一个疗程的药片。”需要填 \"chronic\"，意思是“长期持续且反复发作的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"chronic\" 合适。",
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
              "Two pieces of bread with food between them",
              "The art of making objects from clay",
              "A material burned to produce heat or power",
              "Unfriendly and ready to argue"
            ],
            "optionsZh": [
              "两片面包中间夹着食物的食品",
              "用黏土制作器物的艺术",
              "燃烧以产生热量或动力的材料",
              "不友好且动辄争吵的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"ceramics\" most nearly means \"The art of making objects from clay.\" The strongest distractor, \"Two pieces of bread with food between them.\" belongs to another concept and does not fit the context, so \"The art of making objects from clay.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"ceramics\" 最接近的意思是“用黏土制作器物的艺术”。最强的干扰项“两片面包中间夹着食物的食品”表达的是另一个概念，不符合语境，因此应选“用黏土制作器物的艺术”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q437",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The gallery is showing an exhibition of ancient Chinese _____, including bowls and vases.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这家美术馆正在举办中国古代_____展，展品包括碗和花瓶。\"",
            "options": [
              "patience",
              "hen",
              "ceramics",
              "green"
            ],
            "optionsZh": [
              "耐心",
              "母鸡",
              "用黏土制造物品的艺术",
              "绿色"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The gallery is showing an exhibition of ancient Chinese _____, including bowls and vases.\" calls for \"ceramics\", which means the art of making objects from clay. The strongest distractor, \"green\", does not fit the context and would make the sentence illogical, so \"ceramics\" is the only suitable choice.",
            "explanationZh": "句子“这家美术馆正在举办中国古代_____展，展品包括碗和花瓶。”需要填 \"ceramics\"，意思是“用黏土制作器物的艺术”。最接近的干扰项 \"green\"（绿色）不符合语境，会使句意不通，因此只有 \"ceramics\" 合适。",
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
              "Security assertion markup language",
              "Simple and most important",
              "The final net financial outcome",
              "To mention something as an example or source"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "简单而最重要的",
              "最终的净财务结果",
              "把某事作为例子或来源提及"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"basic\" most nearly means \"Simple and most important.\" The strongest distractor, \"Security assertion markup language.\" belongs to another concept and does not fit the context, so \"Simple and most important.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"basic\" 最接近的意思是“简单而最重要的”。最强的干扰项“安全断言标记语言”表达的是另一个概念，不符合语境，因此应选“简单而最重要的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q441",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Before you can write essays, you must master the _____ rules of English grammar.\"",
            "questionZh": "选择最恰当的单词完成句子：\"在会写文章之前，你必须掌握英语语法的_____规则。\"",
            "options": [
              "edible",
              "basic",
              "antithetical",
              "capacious"
            ],
            "optionsZh": [
              "可食用的",
              "基本的",
              "直接对立或对比的",
              "内部空间很大的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Before you can write essays, you must master the _____ rules of English grammar.\" calls for \"basic\", which means simple and most important. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"basic\" is the only suitable choice.",
            "explanationZh": "句子“在会写文章之前，你必须掌握英语语法的_____规则。”需要填 \"basic\"，意思是“简单而最重要的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"basic\" 合适。",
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
              "Something that puts you in a better position",
              "Structured query language",
              "Safe to eat",
              "The amount of light reaching film"
            ],
            "optionsZh": [
              "让你处于更有利地位的事物",
              "结构化查询语言",
              "可以安全食用的",
              "照射到胶片上的光量"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"edible\" most nearly means \"Safe to eat.\" The strongest distractor, \"The amount of light reaching film.\" belongs to another concept and does not fit the context, so \"Safe to eat.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"edible\" 最接近的意思是“可以安全食用的”。最强的干扰项“照射到胶片上的光量”表达的是另一个概念，不符合语境，因此应选“可以安全食用的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q445",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Some wild berries are sweet and _____, while others are poisonous.\"",
            "questionZh": "选择最恰当的单词完成句子：\"有些野生浆果既甜又_____，而另一些则有剧毒。\"",
            "options": [
              "antithetical",
              "edible",
              "primitive",
              "cross-sectional"
            ],
            "optionsZh": [
              "直接对立或对比的",
              "可食用的",
              "原始的",
              "横截面的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Some wild berries are sweet and _____, while others are poisonous.\" calls for \"edible\", which means safe to eat. The strongest distractor, \"antithetical\", does not fit the context and would make the sentence illogical, so \"edible\" is the only suitable choice.",
            "explanationZh": "句子“有些野生浆果既甜又_____，而另一些则有剧毒。”需要填 \"edible\"，意思是“可以安全食用的”。最接近的干扰项 \"antithetical\"（直接对立或对比的）不符合语境，会使句意不通，因此只有 \"edible\" 合适。",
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
              "To close and open the eyes quickly",
              "The color of ripe bananas or lemons",
              "A group working for change",
              "Relating to archaeology"
            ],
            "optionsZh": [
              "快速闭合又睁开双眼",
              "熟香蕉或柠檬的颜色",
              "为推动变革而组成的群体，运动",
              "与考古学有关的"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"movement\" most nearly means \"A group working for change.\" The strongest distractor, \"Relating to archaeology.\" belongs to another concept and does not fit the context, so \"A group working for change.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"movement\" 最接近的意思是“为推动变革而组成的群体，运动”。最强的干扰项“与考古学有关的”表达的是另一个概念，不符合语境，因此应选“为推动变革而组成的群体，运动”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q449",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The environmental _____ attracted thousands of young supporters across the country.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这场环保_____吸引了全国成千上万的年轻支持者。\"",
            "options": [
              "atherosclerosis",
              "movement",
              "legend",
              "press"
            ],
            "optionsZh": [
              "因斑块堆积导致的动脉硬化",
              "运动",
              "传说",
              "出版社"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The environmental _____ attracted thousands of young supporters across the country.\" calls for \"movement\", which means a group working for change. The strongest distractor, \"atherosclerosis\", does not fit the context and would make the sentence illogical, so \"movement\" is the only suitable choice.",
            "explanationZh": "句子“这场环保_____吸引了全国成千上万的年轻支持者。”需要填 \"movement\"，意思是“为推动变革而组成的群体，运动”。最接近的干扰项 \"atherosclerosis\"（因斑块堆积导致的动脉硬化）不符合语境，会使句意不通，因此只有 \"movement\" 合适。",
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
              "Observing data at a single point in time",
              "A person who teaches",
              "A variant of a gene",
              "A platform for developing software"
            ],
            "optionsZh": [
              "在单一时间点观察数据的",
              "教书育人的人",
              "基因的一种变体",
              "用于开发软件的平台"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"framework\" most nearly means \"A platform for developing software.\" The strongest distractor, \"A variant of a gene.\" belongs to another concept and does not fit the context, so \"A platform for developing software.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"framework\" 最接近的意思是“用于开发软件的平台”。最强的干扰项“基因的一种变体”表达的是另一个概念，不符合语境，因此应选“用于开发软件的平台”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q453",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The team chose a popular open-source _____ that provides ready-made tools for building web applications.\"",
            "questionZh": "选择最恰当的单词完成句子：\"团队选择了一个流行的开源_____，它提供构建网页应用的现成工具。\"",
            "options": [
              "framework",
              "region",
              "reengineering",
              "science"
            ],
            "optionsZh": [
              "用于开发软件的平台",
              "地区",
              "为提高效率而重新设计业务流程",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The team chose a popular open-source _____ that provides ready-made tools for building web applications.\" calls for \"framework\", which means a platform for developing software. The strongest distractor, \"region\", does not fit the context and would make the sentence illogical, so \"framework\" is the only suitable choice.",
            "explanationZh": "句子“团队选择了一个流行的开源_____，它提供构建网页应用的现成工具。”需要填 \"framework\"，意思是“用于开发软件的平台”。最接近的干扰项 \"region\"（地区）不符合语境，会使句意不通，因此只有 \"framework\" 合适。",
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
              "The capacity to accept delay without anger",
              "A visual workflow management method",
              "Including everything; complete",
              "A material burned to produce heat or power"
            ],
            "optionsZh": [
              "面对延误而不发怒的忍耐力",
              "可视化的工作流管理方法",
              "包含一切的；全部的",
              "燃烧以产生热量或动力的材料"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"fuel\" most nearly means \"A material burned to produce heat or power.\" The strongest distractor, \"Including everything; complete.\" belongs to another concept and does not fit the context, so \"A material burned to produce heat or power.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"fuel\" 最接近的意思是“燃烧以产生热量或动力的材料”。最强的干扰项“包含一切的；全部的”表达的是另一个概念，不符合语境，因此应选“燃烧以产生热量或动力的材料”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q457",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The ferry cannot leave the harbour until it takes on enough _____ for the crossing.\"",
            "questionZh": "选择最恰当的单词完成句子：\"渡轮在装载足够完成航程的_____之前不能离港。\"",
            "options": [
              "fuel",
              "misdemeanor",
              "clause",
              "abacus"
            ],
            "optionsZh": [
              "燃料",
              "较不严重的刑事犯罪",
              "条款",
              "算盘"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The ferry cannot leave the harbour until it takes on enough _____ for the crossing.\" calls for \"fuel\", which means a material burned to produce heat or power. The strongest distractor, \"misdemeanor\", does not fit the context and would make the sentence illogical, so \"fuel\" is the only suitable choice.",
            "explanationZh": "句子“渡轮在装载足够完成航程的_____之前不能离港。”需要填 \"fuel\"，意思是“燃烧以产生热量或动力的材料”。最接近的干扰项 \"misdemeanor\"（较不严重的刑事犯罪）不符合语境，会使句意不通，因此只有 \"fuel\" 合适。",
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
              "The color of ripe bananas or lemons",
              "A metal fastener for a belt",
              "Unfriendly and ready to argue",
              "Increasing at an increasingly rapid rate"
            ],
            "optionsZh": [
              "熟香蕉或柠檬的颜色",
              "皮带上的金属扣",
              "不友好且动辄争吵的",
              "以越来越快的速度增长的"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"exponential\" most nearly means \"Increasing at an increasingly rapid rate.\" The strongest distractor, \"Unfriendly and ready to argue.\" belongs to another concept and does not fit the context, so \"Increasing at an increasingly rapid rate.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"exponential\" 最接近的意思是“以越来越快的速度增长的”。最强的干扰项“不友好且动辄争吵的”表达的是另一个概念，不符合语境，因此应选“以越来越快的速度增长的”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q461",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The spread of the virus showed _____ growth during the first weeks of the outbreak.\"",
            "questionZh": "选择最恰当的单词完成句子：\"在疫情暴发的最初几周，病毒传播呈现_____增长。\"",
            "options": [
              "sociological",
              "primitive",
              "ideological",
              "exponential"
            ],
            "optionsZh": [
              "社会学的",
              "原始的",
              "意识形态的",
              "指数级的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The spread of the virus showed _____ growth during the first weeks of the outbreak.\" calls for \"exponential\", which means increasing at an increasingly rapid rate. The strongest distractor, \"ideological\", does not fit the context and would make the sentence illogical, so \"exponential\" is the only suitable choice.",
            "explanationZh": "句子“在疫情暴发的最初几周，病毒传播呈现_____增长。”需要填 \"exponential\"，意思是“以越来越快的速度增长的”。最接近的干扰项 \"ideological\"（意识形态的）不符合语境，会使句意不通，因此只有 \"exponential\" 合适。",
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
              "To persuade by force or threats",
              "To arrange things into groups",
              "A visual workflow management method",
              "Each one of a group"
            ],
            "optionsZh": [
              "通过武力或威胁说服",
              "把事物按类别整理",
              "可视化的工作流管理方法",
              "群体中的每一个"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"coerce\" most nearly means \"To persuade by force or threats.\" The strongest distractor, \"To arrange things into groups.\" belongs to another concept and does not fit the context, so \"To persuade by force or threats.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"coerce\" 最接近的意思是“通过武力或威胁说服”。最强的干扰项“把事物按类别整理”表达的是另一个概念，不符合语境，因此应选“通过武力或威胁说服”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q465",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"It is illegal to _____ employees into signing a contract by threatening to dismiss them.\"",
            "questionZh": "选择最恰当的单词完成句子：\"以解雇相威胁来_____员工签署合同是违法的。\"",
            "options": [
              "compose",
              "resemble",
              "cajole",
              "coerce"
            ],
            "optionsZh": [
              "作曲",
              "像",
              "哄劝",
              "通过武力或威胁说服"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"It is illegal to _____ employees into signing a contract by threatening to dismiss them.\" calls for \"coerce\", which means to persuade by force or threats. The strongest distractor, \"cajole\", does not fit the context and would make the sentence illogical, so \"coerce\" is the only suitable choice.",
            "explanationZh": "句子“以解雇相威胁来_____员工签署合同是违法的。”需要填 \"coerce\"，意思是“通过武力或威胁说服”。最接近的干扰项 \"cajole\"（哄劝）不符合语境，会使句意不通，因此只有 \"coerce\" 合适。",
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
              "A surgical cut",
              "To communicate and cooperate between groups",
              "The quality of light that makes things look red, blue or green",
              "A collection of sacred texts"
            ],
            "optionsZh": [
              "手术造成的切口",
              "在团体之间沟通与合作",
              "使物体呈现红、蓝、绿等颜色的光的属性",
              "宗教圣典的合集"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"incision\" most nearly means \"A surgical cut.\" The strongest distractor, \"To communicate and cooperate between groups.\" belongs to another concept and does not fit the context, so \"A surgical cut.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"incision\" 最接近的意思是“手术造成的切口”。最强的干扰项“在团体之间沟通与合作”表达的是另一个概念，不符合语境，因此应选“手术造成的切口”。",
            "difficulty": "medium",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q469",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The surgeon made a small _____ just below the knee to repair the damaged ligament.\"",
            "questionZh": "选择最恰当的单词完成句子：\"外科医生在膝盖下方切了一个小_____来修复受损的韧带。\"",
            "options": [
              "cat",
              "challenge",
              "employer",
              "incision"
            ],
            "optionsZh": [
              "猫",
              "挑战",
              "为工人劳动支付报酬的人或公司",
              "手术切口"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The surgeon made a small _____ just below the knee to repair the damaged ligament.\" calls for \"incision\", which means a surgical cut. The strongest distractor, \"employer\", does not fit the context and would make the sentence illogical, so \"incision\" is the only suitable choice.",
            "explanationZh": "句子“外科医生在膝盖下方切了一个小_____来修复受损的韧带。”需要填 \"incision\"，意思是“手术造成的切口”。最接近的干扰项 \"employer\"（为工人劳动支付报酬的人或公司）不符合语境，会使句意不通，因此只有 \"incision\" 合适。",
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
              "Each one of a group",
              "Sexually transmitted infection",
              "The amount of light reaching film",
              "To strongly encourage someone to act"
            ],
            "optionsZh": [
              "群体中的每一个",
              "性传播感染",
              "照射到胶片上的光量",
              "强烈鼓励某人采取行动"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"STI\" most nearly means \"Sexually transmitted infection.\" The strongest distractor, \"Each one of a group.\" belongs to another concept and does not fit the context, so \"Sexually transmitted infection.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"STI\" 最接近的意思是“性传播感染”。最强的干扰项“群体中的每一个”表达的是另一个概念，不符合语境，因此应选“性传播感染”。",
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
              "In what place",
              "To make a liquid weaker by adding water",
              "Relating to ideology",
              "The base on which something is built"
            ],
            "optionsZh": [
              "在什么地方",
              "加水使液体变淡",
              "与意识形态有关的",
              "建筑物所依托的基座，基础"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"ideological\" most nearly means \"Relating to ideology.\" The strongest distractor, \"The base on which something is built.\" belongs to another concept and does not fit the context, so \"Relating to ideology.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"ideological\" 最接近的意思是“与意识形态有关的”。最强的干扰项“建筑物所依托的基座，基础”表达的是另一个概念，不符合语境，因此应选“与意识形态有关的”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q476",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The debate was driven by deep _____ differences rather than by practical concerns.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这场争论是由深刻的_____分歧而非实际问题驱动的。\"",
            "options": [
              "intermediate",
              "elastic",
              "convenient",
              "ideological"
            ],
            "optionsZh": [
              "中间的",
              "有弹性的",
              "方便的",
              "意识形态的"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"The debate was driven by deep _____ differences rather than by practical concerns.\" calls for \"ideological\", which means relating to ideology. The strongest distractor, \"convenient\", does not fit the context and would make the sentence illogical, so \"ideological\" is the only suitable choice.",
            "explanationZh": "句子“这场争论是由深刻的_____分歧而非实际问题驱动的。”需要填 \"ideological\"，意思是“与意识形态有关的”。最接近的干扰项 \"convenient\"（方便的）不符合语境，会使句意不通，因此只有 \"ideological\" 合适。",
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
              "Security assertion markup language",
              "To make a formal judgment on a disputed matter",
              "A visual workflow management method",
              "The color of grass and leaves"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "对有争议的事项作出正式裁决",
              "可视化的工作流管理方法",
              "草和树叶的颜色"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"Kanban\" most nearly means \"A visual workflow management method.\" The strongest distractor, \"The color of grass and leaves.\" belongs to another concept and does not fit the context, so \"A visual workflow management method.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"Kanban\" 最接近的意思是“可视化的工作流管理方法”。最强的干扰项“草和树叶的颜色”表达的是另一个概念，不符合语境，因此应选“可视化的工作流管理方法”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q480",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The team uses a simple _____ board with three columns: to do, doing and done.\"",
            "questionZh": "选择最恰当的单词完成句子：\"团队使用一块简单的_____看板，上面有三栏：待办、进行中和已完成。\"",
            "options": [
              "Kanban",
              "incision",
              "abolition",
              "colour"
            ],
            "optionsZh": [
              "可视化工作流管理方法",
              "手术切口",
              "废除",
              "颜色"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The team uses a simple _____ board with three columns: to do, doing and done.\" calls for \"Kanban\", which means a visual workflow management method. The strongest distractor, \"incision\", does not fit the context and would make the sentence illogical, so \"Kanban\" is the only suitable choice.",
            "explanationZh": "句子“团队使用一块简单的_____看板，上面有三栏：待办、进行中和已完成。”需要填 \"Kanban\"，意思是“可视化的工作流管理方法”。最接近的干扰项 \"incision\"（手术切口）不符合语境，会使句意不通，因此只有 \"Kanban\" 合适。",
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
              "Relating to sociology",
              "To organize rules into a written system",
              "Something that is true and can be checked",
              "Relating to ideology"
            ],
            "optionsZh": [
              "与社会学有关的",
              "把规则整理成书面体系",
              "真实且可以核实的事情",
              "与意识形态有关的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"codify\" most nearly means \"To organize rules into a written system.\" The strongest distractor, \"Relating to sociology.\" belongs to another concept and does not fit the context, so \"To organize rules into a written system.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"codify\" 最接近的意思是“把规则整理成书面体系”。最强的干扰项“与社会学有关的”表达的是另一个概念，不符合语境，因此应选“把规则整理成书面体系”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q484",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The committee spent two years trying to _____ the safety rules into a single written standard.\"",
            "questionZh": "选择最恰当的单词完成句子：\"委员会花了两年时间，试图把安全规则_____成一套统一的书面标准。\"",
            "options": [
              "codify",
              "resemble",
              "detest",
              "compose"
            ],
            "optionsZh": [
              "编成法典",
              "像",
              "厌恶",
              "作曲"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The committee spent two years trying to _____ the safety rules into a single written standard.\" calls for \"codify\", which means to organize rules into a written system. The strongest distractor, \"resemble\", does not fit the context and would make the sentence illogical, so \"codify\" is the only suitable choice.",
            "explanationZh": "句子“委员会花了两年时间，试图把安全规则_____成一套统一的书面标准。”需要填 \"codify\"，意思是“把规则整理成书面体系”。最接近的干扰项 \"resemble\"（像）不符合语境，会使句意不通，因此只有 \"codify\" 合适。",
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
              "A machine that serves food or works automatically",
              "Traditional beliefs and stories",
              "A person who makes maps",
              "Easy and suitable for a particular purpose"
            ],
            "optionsZh": [
              "自动供应食物或自动运作的机器",
              "传统的信仰和故事",
              "绘制地图的人",
              "方便易用、适合特定目的的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"folklore\" most nearly means \"Traditional beliefs and stories.\" The strongest distractor, \"A machine that serves food or works automatically.\" belongs to another concept and does not fit the context, so \"Traditional beliefs and stories.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"folklore\" 最接近的意思是“传统的信仰和故事”。最强的干扰项“自动供应食物或自动运作的机器”表达的是另一个概念，不符合语境，因此应选“传统的信仰和故事”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q488",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Local _____ says that a golden fish guards the lake and brings luck to honest fishermen.\"",
            "questionZh": "选择最恰当的单词完成句子：\"当地_____说，一条金鱼守护着这片湖，并为诚实的渔夫带来好运。\"",
            "options": [
              "folklore",
              "embolism",
              "abandonment",
              "labyrinth"
            ],
            "optionsZh": [
              "民俗",
              "血栓阻塞血管",
              "放弃",
              "迷宫"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"Local _____ says that a golden fish guards the lake and brings luck to honest fishermen.\" calls for \"folklore\", which means traditional beliefs and stories. The strongest distractor, \"embolism\", does not fit the context and would make the sentence illogical, so \"folklore\" is the only suitable choice.",
            "explanationZh": "句子“当地_____说，一条金鱼守护着这片湖，并为诚实的渔夫带来好运。”需要填 \"folklore\"，意思是“传统的信仰和故事”。最接近的干扰项 \"embolism\"（血栓阻塞血管）不符合语境，会使句意不通，因此只有 \"folklore\" 合适。",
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
              "Something that is true and can be checked",
              "Relating to sociology",
              "The highest or climactic point",
              "Moving at high speed"
            ],
            "optionsZh": [
              "真实且可以核实的事情",
              "与社会学有关的",
              "最高点或高潮",
              "高速移动的"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"sociological\" most nearly means \"Relating to sociology.\" The strongest distractor, \"Something that is true and can be checked.\" belongs to another concept and does not fit the context, so \"Relating to sociology.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"sociological\" 最接近的意思是“与社会学有关的”。最强的干扰项“真实且可以核实的事情”表达的是另一个概念，不符合语境，因此应选“与社会学有关的”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q492",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The study takes a _____ approach, examining how family income affects educational opportunities.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这项研究采用_____方法，考察家庭收入如何影响教育机会。\"",
            "options": [
              "edible",
              "sociological",
              "overseas",
              "reprehensible"
            ],
            "optionsZh": [
              "可食用的",
              "社会学的",
              "海外的",
              "应受谴责的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The study takes a _____ approach, examining how family income affects educational opportunities.\" calls for \"sociological\", which means relating to sociology. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"sociological\" is the only suitable choice.",
            "explanationZh": "句子“这项研究采用_____方法，考察家庭收入如何影响教育机会。”需要填 \"sociological\"，意思是“与社会学有关的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"sociological\" 合适。",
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
              "To discover or notice something",
              "Living in nature, not tame",
              "To strongly encourage someone to act",
              "The final net financial outcome"
            ],
            "optionsZh": [
              "发现或察觉到某物",
              "生活在自然界、未经驯化的",
              "强烈鼓励某人采取行动",
              "最终的净财务结果"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"detect\" most nearly means \"To discover or notice something.\" The strongest distractor, \"Living in nature, not tame.\" belongs to another concept and does not fit the context, so \"To discover or notice something.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"detect\" 最接近的意思是“发现或察觉到某物”。最强的干扰项“生活在自然界、未经驯化的”表达的是另一个概念，不符合语境，因此应选“发现或察觉到某物”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q496",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"New smoke alarms can _____ even tiny amounts of carbon monoxide in the air.\"",
            "questionZh": "选择最恰当的单词完成句子：\"新型烟雾报警器可以_____空气中哪怕极少量的一氧化碳。\"",
            "options": [
              "operate",
              "detect",
              "blink",
              "boast"
            ],
            "optionsZh": [
              "操作",
              "察觉，检测",
              "眨眼",
              "吹嘘"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"New smoke alarms can _____ even tiny amounts of carbon monoxide in the air.\" calls for \"detect\", which means to discover or notice something. The strongest distractor, \"operate\", does not fit the context and would make the sentence illogical, so \"detect\" is the only suitable choice.",
            "explanationZh": "句子“新型烟雾报警器可以_____空气中哪怕极少量的一氧化碳。”需要填 \"detect\"，意思是“发现或察觉到某物”。最接近的干扰项 \"operate\"（操作）不符合语境，会使句意不通，因此只有 \"detect\" 合适。",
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
              "The act of abolishing",
              "A collection of sacred texts",
              "Each one of a group",
              "A group working for change"
            ],
            "optionsZh": [
              "废除的行为",
              "宗教圣典的合集",
              "群体中的每一个",
              "为推动变革而组成的群体，运动"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"abolition\" most nearly means \"The act of abolishing.\" The strongest distractor, \"A collection of sacred texts.\" belongs to another concept and does not fit the context, so \"The act of abolishing.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"abolition\" 最接近的意思是“废除的行为”。最强的干扰项“宗教圣典的合集”表达的是另一个概念，不符合语境，因此应选“废除的行为”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q500",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ of the death penalty was debated in parliament for more than a decade.\"",
            "questionZh": "选择最恰当的单词完成句子：\"关于_____死刑的问题在议会辩论了十多年。\"",
            "options": [
              "customs",
              "abolition",
              "co-founder",
              "embolism"
            ],
            "optionsZh": [
              "海关",
              "废除",
              "与另一人共同创立公司的人",
              "血栓阻塞血管"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The _____ of the death penalty was debated in parliament for more than a decade.\" calls for \"abolition\", which means the act of abolishing. The strongest distractor, \"customs\", does not fit the context and would make the sentence illogical, so \"abolition\" is the only suitable choice.",
            "explanationZh": "句子“关于_____死刑的问题在议会辩论了十多年。”需要填 \"abolition\"，意思是“废除的行为”。最接近的干扰项 \"customs\"（海关）不符合语境，会使句意不通，因此只有 \"abolition\" 合适。",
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
              "Unfriendly and ready to argue",
              "A variant of a gene",
              "An area of a country or the world",
              "To make a formal judgment on a disputed matter"
            ],
            "optionsZh": [
              "不友好且动辄争吵的",
              "基因的一种变体",
              "国家或世界上的一个地区",
              "对有争议的事项作出正式裁决"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"hostile\" most nearly means \"Unfriendly and ready to argue.\" The strongest distractor, \"A variant of a gene.\" belongs to another concept and does not fit the context, so \"Unfriendly and ready to argue.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"hostile\" 最接近的意思是“不友好且动辄争吵的”。最强的干扰项“基因的一种变体”表达的是另一个概念，不符合语境，因此应选“不友好且动辄争吵的”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q504",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The audience turned _____ when the speaker refused to answer questions about the budget.\"",
            "questionZh": "选择最恰当的单词完成句子：\"当演讲者拒绝回答有关预算的问题时，观众变得_____。\"",
            "options": [
              "edible",
              "hostile",
              "capacious",
              "elastic"
            ],
            "optionsZh": [
              "可食用的",
              "敌对的",
              "内部空间很大的",
              "有弹性的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The audience turned _____ when the speaker refused to answer questions about the budget.\" calls for \"hostile\", which means unfriendly and ready to argue. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"hostile\" is the only suitable choice.",
            "explanationZh": "句子“当演讲者拒绝回答有关预算的问题时，观众变得_____。”需要填 \"hostile\"，意思是“不友好且动辄争吵的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"hostile\" 合适。",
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
              "To create music",
              "To be alive",
              "Two pieces of bread with food between them",
              "The quality of light that makes things look red, blue or green"
            ],
            "optionsZh": [
              "创作音乐",
              "活着，生存",
              "两片面包中间夹着食物的食品",
              "使物体呈现红、蓝、绿等颜色的光的属性"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"compose\" most nearly means \"To create music.\" The strongest distractor, \"To be alive.\" belongs to another concept and does not fit the context, so \"To create music.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"compose\" 最接近的意思是“创作音乐”。最强的干扰项“活着，生存”表达的是另一个概念，不符合语境，因此应选“创作音乐”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q508",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He was asked to _____ a short piece of music for the opening ceremony.\"",
            "questionZh": "选择最恰当的单词完成句子：\"他被邀请为开幕式_____一段短曲。\"",
            "options": [
              "live",
              "compose",
              "cite",
              "urge"
            ],
            "optionsZh": [
              "活着",
              "作曲",
              "引用",
              "敦促"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"He was asked to _____ a short piece of music for the opening ceremony.\" calls for \"compose\", which means to create music. The strongest distractor, \"live\", does not fit the context and would make the sentence illogical, so \"compose\" is the only suitable choice.",
            "explanationZh": "句子“他被邀请为开幕式_____一段短曲。”需要填 \"compose\"，意思是“创作音乐”。最接近的干扰项 \"live\"（活着）不符合语境，会使句意不通，因此只有 \"compose\" 合适。",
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
              "To hate something strongly",
              "A large thin piece of cloth, paper or metal",
              "A road vehicle with an engine",
              "A soft covering for the head, often with a short front part"
            ],
            "optionsZh": [
              "强烈地憎恨某物",
              "一大片薄的布、纸或金属",
              "带发动机的公路车辆",
              "戴在头上的软帽，通常前部有短帽檐"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"detest\" most nearly means \"To hate something strongly.\" The strongest distractor, \"A large thin piece of cloth, paper or metal.\" belongs to another concept and does not fit the context, so \"To hate something strongly.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"detest\" 最接近的意思是“强烈地憎恨某物”。最强的干扰项“一大片薄的布、纸或金属”表达的是另一个概念，不符合语境，因此应选“强烈地憎恨某物”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q512",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Many commuters _____ sitting in traffic for an hour every morning and evening.\"",
            "questionZh": "选择最恰当的单词完成句子：\"许多通勤者_____每天早晚在路上堵一个小时。\"",
            "options": [
              "operate",
              "detest",
              "resemble",
              "compose"
            ],
            "optionsZh": [
              "操作",
              "厌恶",
              "像",
              "作曲"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Many commuters _____ sitting in traffic for an hour every morning and evening.\" calls for \"detest\", which means to hate something strongly. The strongest distractor, \"resemble\", does not fit the context and would make the sentence illogical, so \"detest\" is the only suitable choice.",
            "explanationZh": "句子“许多通勤者_____每天早晚在路上堵一个小时。”需要填 \"detest\"，意思是“强烈地憎恨某物”。最接近的干扰项 \"resemble\"（像）不符合语境，会使句意不通，因此只有 \"detest\" 合适。",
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
              "In what way",
              "To form crystals",
              "The color of grass and leaves",
              "Structured query language"
            ],
            "optionsZh": [
              "以何种方式",
              "形成晶体",
              "草和树叶的颜色",
              "结构化查询语言"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"crystallize\" most nearly means \"To form crystals.\" The strongest distractor, \"In what way.\" belongs to another concept and does not fit the context, so \"To form crystals.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"crystallize\" 最接近的意思是“形成晶体”。最强的干扰项“以何种方式”表达的是另一个概念，不符合语境，因此应选“形成晶体”。",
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
              "Able to stretch and return to its original shape",
              "The color of grass and leaves",
              "The number 15"
            ],
            "optionsZh": [
              "一种带珠子的古老计算工具",
              "能伸展并恢复原状的",
              "草和树叶的颜色",
              "数字十五"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"abacus\" most nearly means \"An old counting tool with beads on rods.\" The strongest distractor, \"Able to stretch and return to its original shape.\" belongs to another concept and does not fit the context, so \"An old counting tool with beads on rods.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"abacus\" 最接近的意思是“一种带珠子的古老计算工具”。最强的干扰项“能伸展并恢复原状的”表达的是另一个概念，不符合语境，因此应选“一种带珠子的古老计算工具”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q519",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Long before calculators existed, merchants used an _____ to add and subtract numbers quickly.\"",
            "questionZh": "选择最恰当的单词完成句子：\"早在计算器出现之前，商人就用_____来快速加减数字。\"",
            "options": [
              "sandwich",
              "folklore",
              "Kanban",
              "abacus"
            ],
            "optionsZh": [
              "三明治",
              "民俗",
              "可视化工作流管理方法",
              "算盘"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"Long before calculators existed, merchants used an _____ to add and subtract numbers quickly.\" calls for \"abacus\", which means an old counting tool with beads on rods. The strongest distractor, \"Kanban\", does not fit the context and would make the sentence illogical, so \"abacus\" is the only suitable choice.",
            "explanationZh": "句子“早在计算器出现之前，商人就用_____来快速加减数字。”需要填 \"abacus\"，意思是“一种带珠子的古老计算工具”。最接近的干扰项 \"Kanban\"（可视化工作流管理方法）不符合语境，会使句意不通，因此只有 \"abacus\" 合适。",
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
              "To guess too low a value for something",
              "A large painting on a wall",
              "A wet tropical forest",
              "Endurance of pain without complaint"
            ],
            "optionsZh": [
              "对某事的数值估计过低",
              "画在墙上的大型绘画",
              "潮湿的热带森林",
              "忍受痛苦而不抱怨"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"stoicism\" most nearly means \"Endurance of pain without complaint.\" The strongest distractor, \"A wet tropical forest.\" belongs to another concept and does not fit the context, so \"Endurance of pain without complaint.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"stoicism\" 最接近的意思是“忍受痛苦而不抱怨”。最强的干扰项“潮湿的热带森林”表达的是另一个概念，不符合语境，因此应选“忍受痛苦而不抱怨”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q523",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"His _____ surprised everyone: he accepted the bad news without a single complaint.\"",
            "questionZh": "选择最恰当的单词完成句子：\"他的_____让所有人惊讶：他接受这个坏消息时没有一句抱怨。\"",
            "options": [
              "stoicism",
              "framework",
              "green",
              "theology"
            ],
            "optionsZh": [
              "斯多葛主义",
              "用于开发软件的平台",
              "绿色",
              "神学"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"His _____ surprised everyone: he accepted the bad news without a single complaint.\" calls for \"stoicism\", which means endurance of pain without complaint. The strongest distractor, \"framework\", does not fit the context and would make the sentence illogical, so \"stoicism\" is the only suitable choice.",
            "explanationZh": "句子“他的_____让所有人惊讶：他接受这个坏消息时没有一句抱怨。”需要填 \"stoicism\"，意思是“忍受痛苦而不抱怨”。最接近的干扰项 \"framework\"（用于开发软件的平台）不符合语境，会使句意不通，因此只有 \"stoicism\" 合适。",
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
              "The quality of light that makes things look red, blue or green",
              "A section of a legal document",
              "A gray powder used in building",
              "The study of God and religion"
            ],
            "optionsZh": [
              "使物体呈现红、蓝、绿等颜色的光的属性",
              "法律文件中的一个条款",
              "用于建筑的一种灰色粉末",
              "对上帝和宗教的研究"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"theology\" most nearly means \"The study of God and religion.\" The strongest distractor, \"A gray powder used in building.\" belongs to another concept and does not fit the context, so \"The study of God and religion.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"theology\" 最接近的意思是“对上帝和宗教的研究”。最强的干扰项“用于建筑的一种灰色粉末”表达的是另一个概念，不符合语境，因此应选“对上帝和宗教的研究”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q527",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"He studied _____ at university and later wrote several books about early Christian thought.\"",
            "questionZh": "选择最恰当的单词完成句子：\"他在大学学习_____，后来写了几本关于早期基督教思想的著作。\"",
            "options": [
              "theology",
              "fuel",
              "cement",
              "abolition"
            ],
            "optionsZh": [
              "神学",
              "燃料",
              "水泥",
              "废除"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"He studied _____ at university and later wrote several books about early Christian thought.\" calls for \"theology\", which means the study of God and religion. The strongest distractor, \"fuel\", does not fit the context and would make the sentence illogical, so \"theology\" is the only suitable choice.",
            "explanationZh": "句子“他在大学学习_____，后来写了几本关于早期基督教思想的著作。”需要填 \"theology\"，意思是“对上帝和宗教的研究”。最接近的干扰项 \"fuel\"（燃料）不符合语境，会使句意不通，因此只有 \"theology\" 合适。",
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
              "The number 15",
              "An old counting tool with beads on rods",
              "An object that produces a magnetic field",
              "The redesign of business processes for greater efficiency"
            ],
            "optionsZh": [
              "数字十五",
              "一种带珠子的古老计算工具",
              "能产生磁场的物体",
              "为提高效率而重新设计业务流程"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"reengineering\" most nearly means \"The redesign of business processes for greater efficiency.\" The strongest distractor, \"An object that produces a magnetic field.\" belongs to another concept and does not fit the context, so \"The redesign of business processes for greater efficiency.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"reengineering\" 最接近的意思是“为提高效率而重新设计业务流程”。最强的干扰项“能产生磁场的物体”表达的是另一个概念，不符合语境，因此应选“为提高效率而重新设计业务流程”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q531",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The _____ of the company's ordering process cut delivery times from ten days to three.\"",
            "questionZh": "选择最恰当的单词完成句子：\"对公司订购流程的_____把交货时间从十天缩短到了三天。\"",
            "options": [
              "folklore",
              "reengineering",
              "embolism",
              "employer"
            ],
            "optionsZh": [
              "民俗",
              "为提高效率而重新设计业务流程",
              "血栓阻塞血管",
              "为工人劳动支付报酬的人或公司"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The _____ of the company's ordering process cut delivery times from ten days to three.\" calls for \"reengineering\", which means the redesign of business processes for greater efficiency. The strongest distractor, \"folklore\", does not fit the context and would make the sentence illogical, so \"reengineering\" is the only suitable choice.",
            "explanationZh": "句子“对公司订购流程的_____把交货时间从十天缩短到了三天。”需要填 \"reengineering\"，意思是“为提高效率而重新设计业务流程”。最接近的干扰项 \"folklore\"（民俗）不符合语境，会使句意不通，因此只有 \"reengineering\" 合适。",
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
              "A set of steps used for climbing up something",
              "A synchronization primitive",
              "The amount of light reaching film",
              "The smallest unit of matter"
            ],
            "optionsZh": [
              "用来向上攀爬的一组踏步",
              "一种同步原语",
              "照射到胶片上的光量",
              "物质的最小单位"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"exposure\" most nearly means \"The amount of light reaching film.\" The strongest distractor, \"The smallest unit of matter.\" belongs to another concept and does not fit the context, so \"The amount of light reaching film.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"exposure\" 最接近的意思是“照射到胶片上的光量”。最强的干扰项“物质的最小单位”表达的是另一个概念，不符合语境，因此应选“照射到胶片上的光量”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q535",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The photograph was too dark because the camera's automatic _____ was set too low.\"",
            "questionZh": "选择最恰当的单词完成句子：\"照片太暗，因为相机的自动_____设置得太低。\"",
            "options": [
              "atom",
              "exposure",
              "theology",
              "cat"
            ],
            "optionsZh": [
              "原子",
              "曝光",
              "神学",
              "猫"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The photograph was too dark because the camera's automatic _____ was set too low.\" calls for \"exposure\", which means the amount of light reaching film. The strongest distractor, \"atom\", does not fit the context and would make the sentence illogical, so \"exposure\" is the only suitable choice.",
            "explanationZh": "句子“照片太暗，因为相机的自动_____设置得太低。”需要填 \"exposure\"，意思是“照射到胶片上的光量”。最接近的干扰项 \"atom\"（原子）不符合语境，会使句意不通，因此只有 \"exposure\" 合适。",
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
              "The place at a border where bags are checked",
              "In what place",
              "A complicated maze of paths",
              "An old counting tool with beads on rods"
            ],
            "optionsZh": [
              "边境上检查行李的地方",
              "在什么地方",
              "错综复杂的迷宫路径",
              "一种带珠子的古老计算工具"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"labyrinth\" most nearly means \"A complicated maze of paths.\" The strongest distractor, \"An old counting tool with beads on rods.\" belongs to another concept and does not fit the context, so \"A complicated maze of paths.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"labyrinth\" 最接近的意思是“错综复杂的迷宫路径”。最强的干扰项“一种带珠子的古老计算工具”表达的是另一个概念，不符合语境，因此应选“错综复杂的迷宫路径”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q539",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The narrow streets of the old town form a _____ that confuses even experienced taxi drivers.\"",
            "questionZh": "选择最恰当的单词完成句子：\"老城狭窄的街道构成了一座_____，连经验丰富的出租车司机也会迷路。\"",
            "options": [
              "reengineering",
              "labyrinth",
              "ladder",
              "aroma"
            ],
            "optionsZh": [
              "为提高效率而重新设计业务流程",
              "迷宫",
              "梯子",
              "香气"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The narrow streets of the old town form a _____ that confuses even experienced taxi drivers.\" calls for \"labyrinth\", which means a complicated maze of paths. The strongest distractor, \"reengineering\", does not fit the context and would make the sentence illogical, so \"labyrinth\" is the only suitable choice.",
            "explanationZh": "句子“老城狭窄的街道构成了一座_____，连经验丰富的出租车司机也会迷路。”需要填 \"labyrinth\"，意思是“错综复杂的迷宫路径”。最接近的干扰项 \"reengineering\"（为提高效率而重新设计业务流程）不符合语境，会使句意不通，因此只有 \"labyrinth\" 合适。",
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
              "Clearing of forests",
              "Security assertion markup language",
              "Imitation of a process",
              "The quality of being spiritual"
            ],
            "optionsZh": [
              "砍伐森林",
              "安全断言标记语言",
              "对某一过程的模拟",
              "具有灵性的特质"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"SAML\" most nearly means \"Security assertion markup language.\" The strongest distractor, \"Clearing of forests.\" belongs to another concept and does not fit the context, so \"Security assertion markup language.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"SAML\" 最接近的意思是“安全断言标记语言”。最强的干扰项“砍伐森林”表达的是另一个概念，不符合语境，因此应选“安全断言标记语言”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q543",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The login system uses _____ to exchange authentication data securely between the university and external services.\"",
            "questionZh": "选择最恰当的单词完成句子：\"登录系统使用_____在大学与外部服务之间安全地交换认证数据。\"",
            "options": [
              "ETL",
              "STI",
              "SAML",
              "SQL"
            ],
            "optionsZh": [
              "提取、转换和加载过程",
              "性传播感染",
              "安全断言标记语言",
              "结构化查询语言"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The login system uses _____ to exchange authentication data securely between the university and external services.\" calls for \"SAML\", which means security assertion markup language. The strongest distractor, \"SQL\", does not fit the context and would make the sentence illogical, so \"SAML\" is the only suitable choice.",
            "explanationZh": "句子“登录系统使用_____在大学与外部服务之间安全地交换认证数据。”需要填 \"SAML\"，意思是“安全断言标记语言”。最接近的干扰项 \"SQL\"（结构化查询语言）不符合语境，会使句意不通，因此只有 \"SAML\" 合适。",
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
              "To create music",
              "To communicate and cooperate between groups",
              "To guess too low a value for something",
              "The quality of being spiritual"
            ],
            "optionsZh": [
              "创作音乐",
              "在团体之间沟通与合作",
              "对某事的数值估计过低",
              "具有灵性的特质"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"liaise\" most nearly means \"To communicate and cooperate between groups.\" The strongest distractor, \"To create music.\" belongs to another concept and does not fit the context, so \"To communicate and cooperate between groups.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"liaise\" 最接近的意思是“在团体之间沟通与合作”。最强的干扰项“创作音乐”表达的是另一个概念，不符合语境，因此应选“在团体之间沟通与合作”。",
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
              "A large thin piece of cloth, paper or metal",
              "To communicate and cooperate between groups",
              "To wear away gradually",
              "Something that puts you in a better position"
            ],
            "optionsZh": [
              "一大片薄的布、纸或金属",
              "在团体之间沟通与合作",
              "逐渐磨损、侵蚀",
              "让你处于更有利地位的事物"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"erode\" most nearly means \"To wear away gradually.\" The strongest distractor, \"Something that puts you in a better position.\" belongs to another concept and does not fit the context, so \"To wear away gradually.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"erode\" 最接近的意思是“逐渐磨损、侵蚀”。最强的干扰项“让你处于更有利地位的事物”表达的是另一个概念，不符合语境，因此应选“逐渐磨损、侵蚀”。",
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
              "A platform for developing software",
              "Forming a necessary base or core",
              "Clearing of forests",
              "To create music"
            ],
            "optionsZh": [
              "用于开发软件的平台",
              "构成必要基础的，根本的",
              "砍伐森林",
              "创作音乐"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"deforestation\" most nearly means \"Clearing of forests.\" The strongest distractor, \"To create music.\" belongs to another concept and does not fit the context, so \"Clearing of forests.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"deforestation\" 最接近的意思是“砍伐森林”。最强的干扰项“创作音乐”表达的是另一个概念，不符合语境，因此应选“砍伐森林”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q553",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Rapid _____ in the Amazon threatens thousands of species that depend on the rainforest.\"",
            "questionZh": "选择最恰当的单词完成句子：\"亚马孙地区快速的_____威胁着成千上万依赖雨林的物种。\"",
            "options": [
              "advantage",
              "deforestation",
              "craftsman",
              "center"
            ],
            "optionsZh": [
              "优势",
              "森林的砍伐",
              "工匠",
              "中心"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Rapid _____ in the Amazon threatens thousands of species that depend on the rainforest.\" calls for \"deforestation\", which means clearing of forests. The strongest distractor, \"advantage\", does not fit the context and would make the sentence illogical, so \"deforestation\" is the only suitable choice.",
            "explanationZh": "句子“亚马孙地区快速的_____威胁着成千上万依赖雨林的物种。”需要填 \"deforestation\"，意思是“砍伐森林”。最接近的干扰项 \"advantage\"（优势）不符合语境，会使句意不通，因此只有 \"deforestation\" 合适。",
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
              "A visual workflow management method",
              "Simple and most important",
              "The quality of being spiritual",
              "The base on which something is built"
            ],
            "optionsZh": [
              "可视化的工作流管理方法",
              "简单而最重要的",
              "具有灵性的特质",
              "建筑物所依托的基座，基础"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"spirituality\" most nearly means \"The quality of being spiritual.\" The strongest distractor, \"The base on which something is built.\" belongs to another concept and does not fit the context, so \"The quality of being spiritual.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"spirituality\" 最接近的意思是“具有灵性的特质”。最强的干扰项“建筑物所依托的基座，基础”表达的是另一个概念，不符合语境，因此应选“具有灵性的特质”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q557",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Her book explores _____ through daily practices such as meditation, gratitude and silent walking.\"",
            "questionZh": "选择最恰当的单词完成句子：\"她的书通过冥想、感恩和静走等日常实践来探讨_____。\"",
            "options": [
              "misdemeanor",
              "spirituality",
              "region",
              "buckle"
            ],
            "optionsZh": [
              "较不严重的刑事犯罪",
              "灵性",
              "地区",
              "扣环"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Her book explores _____ through daily practices such as meditation, gratitude and silent walking.\" calls for \"spirituality\", which means the quality of being spiritual. The strongest distractor, \"misdemeanor\", does not fit the context and would make the sentence illogical, so \"spirituality\" is the only suitable choice.",
            "explanationZh": "句子“她的书通过冥想、感恩和静走等日常实践来探讨_____。”需要填 \"spirituality\"，意思是“具有灵性的特质”。最接近的干扰项 \"misdemeanor\"（较不严重的刑事犯罪）不符合语境，会使句意不通，因此只有 \"spirituality\" 合适。",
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
              "To subtract an amount from a total",
              "An area with a particular purpose or character",
              "A skilled worker who makes things by hand",
              "Relating to sociology"
            ],
            "optionsZh": [
              "从总数中减去一笔数额",
              "具有特定用途或特点的区域",
              "手艺娴熟的工匠",
              "与社会学有关的"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"craftsman\" most nearly means \"A skilled worker who makes things by hand.\" The strongest distractor, \"Relating to sociology.\" belongs to another concept and does not fit the context, so \"A skilled worker who makes things by hand.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"craftsman\" 最接近的意思是“手艺娴熟的工匠”。最强的干扰项“与社会学有关的”表达的是另一个概念，不符合语境，因此应选“手艺娴熟的工匠”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q561",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The wooden chair was made by a local _____ who has worked with oak for thirty years.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这把木椅由一位当地_____制作，他和橡木打了三十年交道。\"",
            "options": [
              "pocket",
              "ladder",
              "craftsman",
              "sandwich"
            ],
            "optionsZh": [
              "口袋",
              "梯子",
              "工匠",
              "三明治"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The wooden chair was made by a local _____ who has worked with oak for thirty years.\" calls for \"craftsman\", which means a skilled worker who makes things by hand. The strongest distractor, \"sandwich\", does not fit the context and would make the sentence illogical, so \"craftsman\" is the only suitable choice.",
            "explanationZh": "句子“这把木椅由一位当地_____制作，他和橡木打了三十年交道。”需要填 \"craftsman\"，意思是“手艺娴熟的工匠”。最接近的干扰项 \"sandwich\"（三明治）不符合语境，会使句意不通，因此只有 \"craftsman\" 合适。",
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
              "Chest pain caused by reduced blood flow to the heart",
              "Relating to archaeology",
              "A synchronization primitive",
              "A less serious criminal offense"
            ],
            "optionsZh": [
              "因心脏血流减少引起的胸痛",
              "与考古学有关的",
              "一种同步原语",
              "较不严重的刑事犯罪"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"archaeological\" most nearly means \"Relating to archaeology.\" The strongest distractor, \"Chest pain caused by reduced blood flow to the heart.\" belongs to another concept and does not fit the context, so \"Relating to archaeology.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"archaeological\" 最接近的意思是“与考古学有关的”。最强的干扰项“因心脏血流减少引起的胸痛”表达的是另一个概念，不符合语境，因此应选“与考古学有关的”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q565",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The team uncovered an _____ site containing pottery and tools from the Bronze Age.\"",
            "questionZh": "选择最恰当的单词完成句子：\"团队发掘了一处_____遗址，里面有青铜时代的陶器和工具。\"",
            "options": [
              "hostile",
              "elastic",
              "archaeological",
              "edible"
            ],
            "optionsZh": [
              "敌对的",
              "有弹性的",
              "考古学的",
              "可食用的"
            ],
            "correctAnswer": 2,
            "explanation": "The sentence \"The team uncovered an _____ site containing pottery and tools from the Bronze Age.\" calls for \"archaeological\", which means relating to archaeology. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"archaeological\" is the only suitable choice.",
            "explanationZh": "句子“团队发掘了一处_____遗址，里面有青铜时代的陶器和工具。”需要填 \"archaeological\"，意思是“与考古学有关的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"archaeological\" 合适。",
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
              "A traditional story often about historical events",
              "Imitation of a process",
              "A machine that serves food or works automatically",
              "A small bag sewn into clothing for carrying small objects"
            ],
            "optionsZh": [
              "常与历史事件有关的传统故事",
              "对某一过程的模拟",
              "自动供应食物或自动运作的机器",
              "缝在衣服里用来装小物件的袋子"
            ],
            "correctAnswer": 1,
            "explanation": "In the business memo, the word \"simulation\" most nearly means \"Imitation of a process.\" The strongest distractor, \"A traditional story often about historical events.\" belongs to another concept and does not fit the context, so \"Imitation of a process.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"simulation\" 最接近的意思是“对某一过程的模拟”。最强的干扰项“常与历史事件有关的传统故事”表达的是另一个概念，不符合语境，因此应选“对某一过程的模拟”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q569",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Engineers ran a computer _____ to see how the bridge would behave in a strong earthquake.\"",
            "questionZh": "选择最恰当的单词完成句子：\"工程师运行了一次计算机_____，以观察这座桥在强烈地震中的表现。\"",
            "options": [
              "leadership",
              "simulation",
              "vein",
              "student"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "对过程的模拟",
              "静脉",
              "学生"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"Engineers ran a computer _____ to see how the bridge would behave in a strong earthquake.\" calls for \"simulation\", which means imitation of a process. The strongest distractor, \"vein\", does not fit the context and would make the sentence illogical, so \"simulation\" is the only suitable choice.",
            "explanationZh": "句子“工程师运行了一次计算机_____，以观察这座桥在强烈地震中的表现。”需要填 \"simulation\"，意思是“对某一过程的模拟”。最接近的干扰项 \"vein\"（静脉）不符合语境，会使句意不通，因此只有 \"simulation\" 合适。",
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
              "To follow or try to achieve something over time",
              "A person or company that pays workers for their labor",
              "To make a formal judgment on a disputed matter",
              "The quality of light that makes things look red, blue or green"
            ],
            "optionsZh": [
              "长期追随或努力实现某事",
              "为工人劳动支付报酬的人或公司",
              "对有争议的事项作出正式裁决",
              "使物体呈现红、蓝、绿等颜色的光的属性"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"pursue\" most nearly means \"To follow or try to achieve something over time.\" The strongest distractor, \"A person or company that pays workers for their labor.\" belongs to another concept and does not fit the context, so \"To follow or try to achieve something over time.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"pursue\" 最接近的意思是“长期追随或努力实现某事”。最强的干扰项“为工人劳动支付报酬的人或公司”表达的是另一个概念，不符合语境，因此应选“长期追随或努力实现某事”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q573",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"After graduating, she decided to _____ a career in environmental law rather than join the family business.\"",
            "questionZh": "选择最恰当的单词完成句子：\"毕业后，她决定_____环境法方面的职业，而不是加入家族企业。\"",
            "options": [
              "deduct",
              "detect",
              "dilute",
              "pursue"
            ],
            "optionsZh": [
              "从总数中减去一笔金额",
              "察觉，检测",
              "稀释",
              "追求"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"After graduating, she decided to _____ a career in environmental law rather than join the family business.\" calls for \"pursue\", which means to follow or try to achieve something over time. The strongest distractor, \"dilute\", does not fit the context and would make the sentence illogical, so \"pursue\" is the only suitable choice.",
            "explanationZh": "句子“毕业后，她决定_____环境法方面的职业，而不是加入家族企业。”需要填 \"pursue\"，意思是“长期追随或努力实现某事”。最接近的干扰项 \"dilute\"（稀释）不符合语境，会使句意不通，因此只有 \"pursue\" 合适。",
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
              "A variant of a gene",
              "Structured query language",
              "A grain food eaten as a staple in many countries",
              "To sit on and control a vehicle"
            ],
            "optionsZh": [
              "基因的一种变体",
              "结构化查询语言",
              "许多国家当作主食的谷物",
              "坐在并操控交通工具"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"allele\" most nearly means \"A variant of a gene.\" The strongest distractor, \"Structured query language.\" belongs to another concept and does not fit the context, so \"A variant of a gene.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"allele\" 最接近的意思是“基因的一种变体”。最强的干扰项“结构化查询语言”表达的是另一个概念，不符合语境，因此应选“基因的一种变体”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q577",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"Each parent passes one _____ for eye colour to their child.\"",
            "questionZh": "选择最恰当的单词完成句子：\"父母双方各把一个决定眼睛颜色的_____遗传给孩子。\"",
            "options": [
              "science",
              "mural",
              "stoicism",
              "allele"
            ],
            "optionsZh": [
              "对物理世界的系统研究",
              "墙上的大型绘画",
              "斯多葛主义",
              "等位基因"
            ],
            "correctAnswer": 3,
            "explanation": "The sentence \"Each parent passes one _____ for eye colour to their child.\" calls for \"allele\", which means a variant of a gene. The strongest distractor, \"stoicism\", does not fit the context and would make the sentence illogical, so \"allele\" is the only suitable choice.",
            "explanationZh": "句子“父母双方各把一个决定眼睛颜色的_____遗传给孩子。”需要填 \"allele\"，意思是“基因的一种变体”。最接近的干扰项 \"stoicism\"（斯多葛主义）不符合语境，会使句意不通，因此只有 \"allele\" 合适。",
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
              "Deliberate deception",
              "To try hard against difficulty",
              "A metal fastener for a belt",
              "A variant of a gene"
            ],
            "optionsZh": [
              "蓄意的欺骗",
              "在困难中努力奋斗",
              "皮带上的金属扣",
              "基因的一种变体"
            ],
            "correctAnswer": 0,
            "explanation": "In the business memo, the word \"fraud\" most nearly means \"Deliberate deception.\" The strongest distractor, \"To try hard against difficulty.\" belongs to another concept and does not fit the context, so \"Deliberate deception.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"fraud\" 最接近的意思是“蓄意的欺骗”。最强的干扰项“在困难中努力奋斗”表达的是另一个概念，不符合语境，因此应选“蓄意的欺骗”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q581",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The bank froze the account after detecting signs of credit card _____.\"",
            "questionZh": "选择最恰当的单词完成句子：\"银行发现信用卡_____的迹象后冻结了该账户。\"",
            "options": [
              "fraud",
              "east",
              "center",
              "deforestation"
            ],
            "optionsZh": [
              "蓄意欺骗",
              "东方",
              "中心",
              "森林的砍伐"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The bank froze the account after detecting signs of credit card _____.\" calls for \"fraud\", which means deliberate deception. The strongest distractor, \"east\", does not fit the context and would make the sentence illogical, so \"fraud\" is the only suitable choice.",
            "explanationZh": "句子“银行发现信用卡_____的迹象后冻结了该账户。”需要填 \"fraud\"，意思是“蓄意的欺骗”。最接近的干扰项 \"east\"（东方）不符合语境，会使句意不通，因此只有 \"fraud\" 合适。",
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
              "To arrange things into groups",
              "The woman a man is married to",
              "Easy and suitable for a particular purpose",
              "A collection of sacred texts"
            ],
            "optionsZh": [
              "把事物按类别整理",
              "男人与之结婚的女性",
              "方便易用、适合特定目的的",
              "宗教圣典的合集"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"canon\" most nearly means \"A collection of sacred texts.\" The strongest distractor, \"Easy and suitable for a particular purpose.\" belongs to another concept and does not fit the context, so \"A collection of sacred texts.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"canon\" 最接近的意思是“宗教圣典的合集”。最强的干扰项“方便易用、适合特定目的的”表达的是另一个概念，不符合语境，因此应选“宗教圣典的合集”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q585",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The literature course begins with the classical _____ of Greek and Roman texts.\"",
            "questionZh": "选择最恰当的单词完成句子：\"这门文学课程从希腊和罗马文本的经典_____开始。\"",
            "options": [
              "canon",
              "exclusion",
              "mural",
              "clause"
            ],
            "optionsZh": [
              "正典",
              "排斥",
              "墙上的大型绘画",
              "条款"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The literature course begins with the classical _____ of Greek and Roman texts.\" calls for \"canon\", which means a collection of sacred texts. The strongest distractor, \"exclusion\", does not fit the context and would make the sentence illogical, so \"canon\" is the only suitable choice.",
            "explanationZh": "句子“这门文学课程从希腊和罗马文本的经典_____开始。”需要填 \"canon\"，意思是“宗教圣典的合集”。最接近的干扰项 \"exclusion\"（排斥）不符合语境，会使句意不通，因此只有 \"canon\" 合适。",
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
              "To look like someone or something",
              "Directly opposed or contrasted",
              "Endurance of pain without complaint",
              "The act of excluding"
            ],
            "optionsZh": [
              "看起来像某人或某物",
              "直接对立或相反的",
              "忍受痛苦而不抱怨",
              "排斥在外的行为"
            ],
            "correctAnswer": 3,
            "explanation": "In the business memo, the word \"exclusion\" most nearly means \"The act of excluding.\" The strongest distractor, \"Endurance of pain without complaint.\" belongs to another concept and does not fit the context, so \"The act of excluding.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"exclusion\" 最接近的意思是“排斥在外的行为”。最强的干扰项“忍受痛苦而不抱怨”表达的是另一个概念，不符合语境，因此应选“排斥在外的行为”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q589",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The report criticized the social _____ of older people from digital services.\"",
            "questionZh": "选择最恰当的单词完成句子：\"报告批评了老年人在数字服务方面受到的社会_____。\"",
            "options": [
              "exclusion",
              "stoicism",
              "canon",
              "angina"
            ],
            "optionsZh": [
              "排斥",
              "斯多葛主义",
              "正典",
              "心绞痛"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence \"The report criticized the social _____ of older people from digital services.\" calls for \"exclusion\", which means the act of excluding. The strongest distractor, \"stoicism\", does not fit the context and would make the sentence illogical, so \"exclusion\" is the only suitable choice.",
            "explanationZh": "句子“报告批评了老年人在数字服务方面受到的社会_____。”需要填 \"exclusion\"，意思是“排斥在外的行为”。最接近的干扰项 \"stoicism\"（斯多葛主义）不符合语境，会使句意不通，因此只有 \"exclusion\" 合适。",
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
              "To close and open the eyes quickly",
              "A written message sent to someone, usually in an envelope",
              "Observing data at a single point in time",
              "A small furry pet that catches mice"
            ],
            "optionsZh": [
              "快速闭合又睁开双眼",
              "寄给某人的书面信息，通常装在信封里",
              "在单一时间点观察数据的",
              "会捉老鼠的毛茸茸的小宠物"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"cross-sectional\" most nearly means \"Observing data at a single point in time.\" The strongest distractor, \"A small furry pet that catches mice.\" belongs to another concept and does not fit the context, so \"Observing data at a single point in time.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"cross-sectional\" 最接近的意思是“在单一时间点观察数据的”。最强的干扰项“会捉老鼠的毛茸茸的小宠物”表达的是另一个概念，不符合语境，因此应选“在单一时间点观察数据的”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q593",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"A _____ survey collects information from different people at one single point in time.\"",
            "questionZh": "选择最恰当的单词完成句子：\"一项_____调查在单一时间点从不同人群收集信息。\"",
            "options": [
              "edible",
              "cross-sectional",
              "capacious",
              "elastic"
            ],
            "optionsZh": [
              "可食用的",
              "横截面的",
              "内部空间很大的",
              "有弹性的"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"A _____ survey collects information from different people at one single point in time.\" calls for \"cross-sectional\", which means observing data at a single point in time. The strongest distractor, \"edible\", does not fit the context and would make the sentence illogical, so \"cross-sectional\" is the only suitable choice.",
            "explanationZh": "句子“一项_____调查在单一时间点从不同人群收集信息。”需要填 \"cross-sectional\"，意思是“在单一时间点观察数据的”。最接近的干扰项 \"edible\"（可食用的）不符合语境，会使句意不通，因此只有 \"cross-sectional\" 合适。",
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
              "A small furry pet that catches mice",
              "Increasing at an increasingly rapid rate",
              "Extract, transform, and load process",
              "A road vehicle with an engine"
            ],
            "optionsZh": [
              "会捉老鼠的毛茸茸的小宠物",
              "以越来越快的速度增长的",
              "提取、转换和加载过程",
              "带发动机的公路车辆"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"ETL\" most nearly means \"Extract, transform, and load process.\" The strongest distractor, \"A road vehicle with an engine.\" belongs to another concept and does not fit the context, so \"Extract, transform, and load process.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"ETL\" 最接近的意思是“提取、转换和加载过程”。最强的干扰项“带发动机的公路车辆”表达的是另一个概念，不符合语境，因此应选“提取、转换和加载过程”。",
            "difficulty": "hard",
            "estimatedTime": 60
          },
          {
            "id": "mtp3-q597",
            "exam": "TOEIC",
            "section": "Listening & Reading",
            "type": "sentence-completion",
            "question": "Choose the word that best completes the sentence: \"The data team built an _____ pipeline that cleans raw records before loading them into the warehouse.\"",
            "questionZh": "选择最恰当的单词完成句子：\"数据团队搭建了一条_____管道，在把原始记录载入仓库前先进行清洗。\"",
            "options": [
              "SQL",
              "ETL",
              "STI",
              "SAML"
            ],
            "optionsZh": [
              "结构化查询语言",
              "提取、转换和加载过程",
              "性传播感染",
              "安全断言标记语言"
            ],
            "correctAnswer": 1,
            "explanation": "The sentence \"The data team built an _____ pipeline that cleans raw records before loading them into the warehouse.\" calls for \"ETL\", which means extract, transform, and load process. The strongest distractor, \"SQL\", does not fit the context and would make the sentence illogical, so \"ETL\" is the only suitable choice.",
            "explanationZh": "句子“数据团队搭建了一条_____管道，在把原始记录载入仓库前先进行清洗。”需要填 \"ETL\"，意思是“提取、转换和加载过程”。最接近的干扰项 \"SQL\"（结构化查询语言）不符合语境，会使句意不通，因此只有 \"ETL\" 合适。",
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
              "Relating to sociology",
              "Very great or intense",
              "A written system for music",
              "Directly opposed or contrasted"
            ],
            "optionsZh": [
              "与社会学有关的",
              "极其巨大或强烈的",
              "为音乐记谱的书面体系",
              "直接对立或相反的"
            ],
            "correctAnswer": 2,
            "explanation": "In the business memo, the word \"notation\" most nearly means \"A written system for music.\" The strongest distractor, \"Directly opposed or contrasted.\" belongs to another concept and does not fit the context, so \"A written system for music.\" is the best choice.",
            "explanationZh": "在商务备忘录中，单词 \"notation\" 最接近的意思是“为音乐记谱的书面体系”。最强的干扰项“直接对立或相反的”表达的是另一个概念，不符合语境，因此应选“为音乐记谱的书面体系”。",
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
              "press",
              "mural",
              "student",
              "cap"
            ],
            "optionsZh": [
              "出版社",
              "墙上的大型绘画",
              "学生",
              "帽子"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “学生” matches the English word \"student\", which means a person who is learning. The closest distractor, \"cap\", means “帽子” and refers to a different idea, so it cannot replace \"student\" in this item.",
            "explanationZh": "中文释义“学生”对应的英语单词是 \"student\"，意为正在学习的人。最接近的干扰项 \"cap\" 的意思是“帽子”，指的是另一个概念，因此不能替代 \"student\"。",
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
              "fundamental",
              "capacious",
              "convenient",
              "sociological"
            ],
            "optionsZh": [
              "基本的",
              "内部空间很大的",
              "方便的",
              "社会学的"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “方便的” matches the English word \"convenient\", which means easy and suitable for a particular purpose. The closest distractor, \"sociological\", means “社会学的” and refers to a different idea, so it cannot replace \"convenient\" in this item.",
            "explanationZh": "中文释义“方便的”对应的英语单词是 \"convenient\"，意为方便易用、适合特定目的的。最接近的干扰项 \"sociological\" 的意思是“社会学的”，指的是另一个概念，因此不能替代 \"convenient\"。",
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
              "fast",
              "chronic",
              "smooth",
              "fair"
            ],
            "optionsZh": [
              "快的",
              "慢性的",
              "光滑的",
              "公平的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “公平的” matches the English word \"fair\", which means treating people equally and reasonably. The closest distractor, \"smooth\", means “光滑的” and refers to a different idea, so it cannot replace \"fair\" in this item.",
            "explanationZh": "中文释义“公平的”对应的英语单词是 \"fair\"，意为公平对待他人、合情合理的。最接近的干扰项 \"smooth\" 的意思是“光滑的”，指的是另一个概念，因此不能替代 \"fair\"。",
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
              "tension",
              "sheet",
              "press",
              "east"
            ],
            "optionsZh": [
              "紧张",
              "薄片",
              "出版社",
              "东方"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “东方” matches the English word \"east\", which means the direction where the sun rises. The closest distractor, \"press\", means “出版社” and refers to a different idea, so it cannot replace \"east\" in this item.",
            "explanationZh": "中文释义“东方”对应的英语单词是 \"east\"，意为太阳升起的方向。最接近的干扰项 \"press\" 的意思是“出版社”，指的是另一个概念，因此不能替代 \"east\"。",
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
              "teacher",
              "fact",
              "simulation",
              "challenge"
            ],
            "optionsZh": [
              "老师",
              "事实",
              "对过程的模拟",
              "挑战"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “挑战” matches the English word \"challenge\", which means a task or situation that tests ability. The closest distractor, \"simulation\", means “对过程的模拟” and refers to a different idea, so it cannot replace \"challenge\" in this item.",
            "explanationZh": "中文释义“挑战”对应的英语单词是 \"challenge\"，意为考验能力的任务或处境。最接近的干扰项 \"simulation\" 的意思是“对过程的模拟”，指的是另一个概念，因此不能替代 \"challenge\"。",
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
              "green",
              "bottom-line",
              "customs",
              "yellow"
            ],
            "optionsZh": [
              "绿色",
              "最终的净财务结果",
              "海关",
              "黄色"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “绿色” matches the English word \"green\", which means the color of grass and leaves. The closest distractor, \"bottom-line\", means “最终的净财务结果” and refers to a different idea, so it cannot replace \"green\" in this item.",
            "explanationZh": "中文释义“绿色”对应的英语单词是 \"green\"，意为草和树叶的颜色。最接近的干扰项 \"bottom-line\" 的意思是“最终的净财务结果”，指的是另一个概念，因此不能替代 \"green\"。",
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
              "struggle",
              "erode",
              "operate"
            ],
            "optionsZh": [
              "吹嘘",
              "奋斗",
              "侵蚀",
              "操作"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “吹嘘” matches the English word \"boast\", which means to talk proudly about oneself. The closest distractor, \"struggle\", means “奋斗” and refers to a different idea, so it cannot replace \"boast\" in this item.",
            "explanationZh": "中文释义“吹嘘”对应的英语单词是 \"boast\"，意为自夸，骄傲地谈论自己。最接近的干扰项 \"struggle\" 的意思是“奋斗”，指的是另一个概念，因此不能替代 \"boast\"。",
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
              "customs",
              "feeling",
              "notation",
              "employer"
            ],
            "optionsZh": [
              "海关",
              "感觉",
              "记谱法",
              "为工人劳动支付报酬的人或公司"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “感觉” matches the English word \"feeling\", which means an emotional state. The closest distractor, \"customs\", means “海关” and refers to a different idea, so it cannot replace \"feeling\" in this item.",
            "explanationZh": "中文释义“感觉”对应的英语单词是 \"feeling\"，意为一种情绪状态。最接近的干扰项 \"customs\" 的意思是“海关”，指的是另一个概念，因此不能替代 \"feeling\"。",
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
              "where",
              "how",
              "fifteen",
              "every"
            ],
            "optionsZh": [
              "哪里",
              "怎么",
              "十五",
              "每个"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “怎么” matches the English word \"how\", which means in what way. The closest distractor, \"where\", means “哪里” and refers to a different idea, so it cannot replace \"how\" in this item.",
            "explanationZh": "中文释义“怎么”对应的英语单词是 \"how\"，意为以何种方式。最接近的干扰项 \"where\" 的意思是“哪里”，指的是另一个概念，因此不能替代 \"how\"。",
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
              "advantage",
              "aroma",
              "production",
              "feeling"
            ],
            "optionsZh": [
              "优势",
              "香气",
              "大量制造商品的过程",
              "感觉"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “香气” matches the English word \"aroma\", which means a pleasant strong smell. The closest distractor, \"advantage\", means “优势” and refers to a different idea, so it cannot replace \"aroma\" in this item.",
            "explanationZh": "中文释义“香气”对应的英语单词是 \"aroma\"，意为一种怡人而浓烈的气味。最接近的干扰项 \"advantage\" 的意思是“优势”，指的是另一个概念，因此不能替代 \"aroma\"。",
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
              "cement",
              "craftsman",
              "colour",
              "magnet"
            ],
            "optionsZh": [
              "水泥",
              "工匠",
              "颜色",
              "磁铁"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “颜色” matches the English word \"colour\", which means the quality of light that makes things look red, blue or green. The closest distractor, \"magnet\", means “磁铁” and refers to a different idea, so it cannot replace \"colour\" in this item.",
            "explanationZh": "中文释义“颜色”对应的英语单词是 \"colour\"，意为使物体呈现红、蓝、绿等颜色的光的属性。最接近的干扰项 \"magnet\" 的意思是“磁铁”，指的是另一个概念，因此不能替代 \"colour\"。",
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
              "buckle",
              "science",
              "patience",
              "challenge"
            ],
            "optionsZh": [
              "扣环",
              "对物理世界的系统研究",
              "耐心",
              "挑战"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “耐心” matches the English word \"patience\", which means the capacity to accept delay without anger. The closest distractor, \"challenge\", means “挑战” and refers to a different idea, so it cannot replace \"patience\" in this item.",
            "explanationZh": "中文释义“耐心”对应的英语单词是 \"patience\"，意为面对延误而不发怒的忍耐力。最接近的干扰项 \"challenge\" 的意思是“挑战”，指的是另一个概念，因此不能替代 \"patience\"。",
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
              "zone",
              "buckle",
              "standard",
              "fact"
            ],
            "optionsZh": [
              "区域",
              "扣环",
              "标准",
              "事实"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “事实” matches the English word \"fact\", which means something that is true and can be checked. The closest distractor, \"standard\", means “标准” and refers to a different idea, so it cannot replace \"fact\" in this item.",
            "explanationZh": "中文释义“事实”对应的英语单词是 \"fact\"，意为真实且可以核实的事情。最接近的干扰项 \"standard\" 的意思是“标准”，指的是另一个概念，因此不能替代 \"fact\"。",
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
              "fact",
              "midnight",
              "theology",
              "cap"
            ],
            "optionsZh": [
              "事实",
              "午夜",
              "神学",
              "帽子"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “帽子” matches the English word \"cap\", which means a soft covering for the head, often with a short front part. The closest distractor, \"theology\", means “神学” and refers to a different idea, so it cannot replace \"cap\" in this item.",
            "explanationZh": "中文释义“帽子”对应的英语单词是 \"cap\"，意为戴在头上的软帽，通常前部有短帽檐。最接近的干扰项 \"theology\" 的意思是“神学”，指的是另一个概念，因此不能替代 \"cap\"。",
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
              "coerce",
              "struggle",
              "instruct",
              "urge"
            ],
            "optionsZh": [
              "通过武力或威胁说服",
              "奋斗",
              "指导",
              "敦促"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “敦促” matches the English word \"urge\", which means to strongly encourage someone to act. The closest distractor, \"instruct\", means “指导” and refers to a different idea, so it cannot replace \"urge\" in this item.",
            "explanationZh": "中文释义“敦促”对应的英语单词是 \"urge\"，意为强烈鼓励某人采取行动。最接近的干扰项 \"instruct\" 的意思是“指导”，指的是另一个概念，因此不能替代 \"urge\"。",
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
              "fast",
              "amazed",
              "hostile",
              "fundamental"
            ],
            "optionsZh": [
              "快的",
              "惊奇的",
              "敌对的",
              "基本的"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “快的” matches the English word \"fast\", which means moving at high speed. The closest distractor, \"amazed\", means “惊奇的” and refers to a different idea, so it cannot replace \"fast\" in this item.",
            "explanationZh": "中文释义“快的”对应的英语单词是 \"fast\"，意为高速移动的。最接近的干扰项 \"amazed\" 的意思是“惊奇的”，指的是另一个概念，因此不能替代 \"fast\"。",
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
              "sandwich",
              "cat",
              "canon",
              "cap"
            ],
            "optionsZh": [
              "三明治",
              "猫",
              "正典",
              "帽子"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “三明治” matches the English word \"sandwich\", which means two pieces of bread with food between them. The closest distractor, \"cat\", means “猫” and refers to a different idea, so it cannot replace \"sandwich\" in this item.",
            "explanationZh": "中文释义“三明治”对应的英语单词是 \"sandwich\"，意为两片面包中间夹着食物的食品。最接近的干扰项 \"cat\" 的意思是“猫”，指的是另一个概念，因此不能替代 \"sandwich\"。",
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
              "ladder",
              "science",
              "remission",
              "buckle"
            ],
            "optionsZh": [
              "梯子",
              "对物理世界的系统研究",
              "缓解",
              "扣环"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “对物理世界的系统研究” matches the English word \"science\", which means systematic study of the physical world. The closest distractor, \"ladder\", means “梯子” and refers to a different idea, so it cannot replace \"science\" in this item.",
            "explanationZh": "中文释义“对物理世界的系统研究”对应的英语单词是 \"science\"，意为对物理世界的系统研究。最接近的干扰项 \"ladder\" 的意思是“梯子”，指的是另一个概念，因此不能替代 \"science\"。",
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
              "yellow",
              "blemish",
              "angina",
              "abundance"
            ],
            "optionsZh": [
              "黄色",
              "瑕疵",
              "心绞痛",
              "丰富"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “瑕疵” matches the English word \"blemish\", which means a small mark that spoils the appearance of something. The closest distractor, \"yellow\", means “黄色” and refers to a different idea, so it cannot replace \"blemish\" in this item.",
            "explanationZh": "中文释义“瑕疵”对应的英语单词是 \"blemish\"，意为破坏事物外观的小斑点。最接近的干扰项 \"yellow\" 的意思是“黄色”，指的是另一个概念，因此不能替代 \"blemish\"。",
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
              "automat",
              "teacher",
              "simulation",
              "exposure"
            ],
            "optionsZh": [
              "自动装置",
              "老师",
              "对过程的模拟",
              "曝光"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “老师” matches the English word \"teacher\", which means a person who teaches. The closest distractor, \"automat\", means “自动装置” and refers to a different idea, so it cannot replace \"teacher\" in this item.",
            "explanationZh": "中文释义“老师”对应的英语单词是 \"teacher\"，意为教书育人的人。最接近的干扰项 \"automat\" 的意思是“自动装置”，指的是另一个概念，因此不能替代 \"teacher\"。",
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
              "consultancy",
              "hen",
              "wife",
              "foundation"
            ],
            "optionsZh": [
              "在某一领域提供专家建议的公司",
              "母鸡",
              "妻子",
              "基础"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “妻子” matches the English word \"wife\", which means the woman a man is married to. The closest distractor, \"foundation\", means “基础” and refers to a different idea, so it cannot replace \"wife\" in this item.",
            "explanationZh": "中文释义“妻子”对应的英语单词是 \"wife\"，意为男人与之结婚的女性。最接近的干扰项 \"foundation\" 的意思是“基础”，指的是另一个概念，因此不能替代 \"wife\"。",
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
              "east",
              "teacher",
              "zone",
              "abolition"
            ],
            "optionsZh": [
              "东方",
              "老师",
              "区域",
              "废除"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “区域” matches the English word \"zone\", which means an area with a particular purpose or character. The closest distractor, \"abolition\", means “废除” and refers to a different idea, so it cannot replace \"zone\" in this item.",
            "explanationZh": "中文释义“区域”对应的英语单词是 \"zone\"，意为具有特定用途或特点的区域。最接近的干扰项 \"abolition\" 的意思是“废除”，指的是另一个概念，因此不能替代 \"zone\"。",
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
              "amazed",
              "fast",
              "sociological",
              "aloof"
            ],
            "optionsZh": [
              "惊奇的",
              "快的",
              "社会学的",
              "冷淡的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “冷淡的” matches the English word \"aloof\", which means distant and unfriendly. The closest distractor, \"sociological\", means “社会学的” and refers to a different idea, so it cannot replace \"aloof\" in this item.",
            "explanationZh": "中文释义“冷淡的”对应的英语单词是 \"aloof\"，意为疏远而冷漠的。最接近的干扰项 \"sociological\" 的意思是“社会学的”，指的是另一个概念，因此不能替代 \"aloof\"。",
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
              "incision",
              "teacher",
              "co-founder",
              "standard"
            ],
            "optionsZh": [
              "手术切口",
              "老师",
              "与另一人共同创立公司的人",
              "标准"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “标准” matches the English word \"standard\", which means a level of quality that is accepted. The closest distractor, \"co-founder\", means “与另一人共同创立公司的人” and refers to a different idea, so it cannot replace \"standard\" in this item.",
            "explanationZh": "中文释义“标准”对应的英语单词是 \"standard\"，意为被普遍认可的质量水准。最接近的干扰项 \"co-founder\" 的意思是“与另一人共同创立公司的人”，指的是另一个概念，因此不能替代 \"standard\"。",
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
              "labyrinth",
              "reengineering",
              "customs",
              "sheet"
            ],
            "optionsZh": [
              "迷宫",
              "为提高效率而重新设计业务流程",
              "海关",
              "薄片"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “薄片” matches the English word \"sheet\", which means a large thin piece of cloth, paper or metal. The closest distractor, \"customs\", means “海关” and refers to a different idea, so it cannot replace \"sheet\" in this item.",
            "explanationZh": "中文释义“薄片”对应的英语单词是 \"sheet\"，意为一大片薄的布、纸或金属。最接近的干扰项 \"customs\" 的意思是“海关”，指的是另一个概念，因此不能替代 \"sheet\"。",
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
              "wild",
              "cross-sectional",
              "hostile",
              "freezing"
            ],
            "optionsZh": [
              "野生的",
              "横截面的",
              "敌对的",
              "极冷的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “极冷的” matches the English word \"freezing\", which means extremely cold. The closest distractor, \"hostile\", means “敌对的” and refers to a different idea, so it cannot replace \"freezing\" in this item.",
            "explanationZh": "中文释义“极冷的”对应的英语单词是 \"freezing\"，意为极其寒冷的。最接近的干扰项 \"hostile\" 的意思是“敌对的”，指的是另一个概念，因此不能替代 \"freezing\"。",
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
              "ladder",
              "cement",
              "foundation",
              "automat"
            ],
            "optionsZh": [
              "梯子",
              "水泥",
              "基础",
              "自动装置"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “自动装置” matches the English word \"automat\", which means a machine that serves food or works automatically. The closest distractor, \"foundation\", means “基础” and refers to a different idea, so it cannot replace \"automat\" in this item.",
            "explanationZh": "中文释义“自动装置”对应的英语单词是 \"automat\"，意为自动供应食物或自动运作的机器。最接近的干扰项 \"foundation\" 的意思是“基础”，指的是另一个概念，因此不能替代 \"automat\"。",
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
              "detest",
              "detect",
              "sort",
              "dilute"
            ],
            "optionsZh": [
              "厌恶",
              "察觉，检测",
              "分类",
              "稀释"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “分类” matches the English word \"sort\", which means to arrange things into groups. The closest distractor, \"dilute\", means “稀释” and refers to a different idea, so it cannot replace \"sort\" in this item.",
            "explanationZh": "中文释义“分类”对应的英语单词是 \"sort\"，意为把事物按类别整理。最接近的干扰项 \"dilute\" 的意思是“稀释”，指的是另一个概念，因此不能替代 \"sort\"。",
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
              "labyrinth",
              "incision",
              "car",
              "allele"
            ],
            "optionsZh": [
              "迷宫",
              "手术切口",
              "汽车",
              "等位基因"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “汽车” matches the English word \"car\", which means a road vehicle with an engine. The closest distractor, \"allele\", means “等位基因” and refers to a different idea, so it cannot replace \"car\" in this item.",
            "explanationZh": "中文释义“汽车”对应的英语单词是 \"car\"，意为带发动机的公路车辆。最接近的干扰项 \"allele\" 的意思是“等位基因”，指的是另一个概念，因此不能替代 \"car\"。",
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
              "aloof",
              "fundamental",
              "total",
              "intermediate"
            ],
            "optionsZh": [
              "冷淡的",
              "基本的",
              "总的",
              "中间的"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “总的” matches the English word \"total\", which means including everything; complete. The closest distractor, \"intermediate\", means “中间的” and refers to a different idea, so it cannot replace \"total\" in this item.",
            "explanationZh": "中文释义“总的”对应的英语单词是 \"total\"，意为包含一切的；全部的。最接近的干扰项 \"intermediate\" 的意思是“中间的”，指的是另一个概念，因此不能替代 \"total\"。",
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
              "operate",
              "struggle",
              "pursue",
              "sort"
            ],
            "optionsZh": [
              "操作",
              "奋斗",
              "追求",
              "分类"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “奋斗” matches the English word \"struggle\", which means to try hard against difficulty. The closest distractor, \"operate\", means “操作” and refers to a different idea, so it cannot replace \"struggle\" in this item.",
            "explanationZh": "中文释义“奋斗”对应的英语单词是 \"struggle\"，意为在困难中努力奋斗。最接近的干扰项 \"operate\" 的意思是“操作”，指的是另一个概念，因此不能替代 \"struggle\"。",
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
              "zone",
              "abundance",
              "wife",
              "additive"
            ],
            "optionsZh": [
              "区域",
              "丰富",
              "妻子",
              "添加剂"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “丰富” matches the English word \"abundance\", which means a very large quantity of something. The closest distractor, \"zone\", means “区域” and refers to a different idea, so it cannot replace \"abundance\" in this item.",
            "explanationZh": "中文释义“丰富”对应的英语单词是 \"abundance\"，意为大量的某物。最接近的干扰项 \"zone\" 的意思是“区域”，指的是另一个概念，因此不能替代 \"abundance\"。",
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
              "ride",
              "crystallize",
              "coerce",
              "underestimate"
            ],
            "optionsZh": [
              "骑",
              "结晶",
              "通过武力或威胁说服",
              "低估"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “骑” matches the English word \"ride\", which means to sit on and control a vehicle. The closest distractor, \"crystallize\", means “结晶” and refers to a different idea, so it cannot replace \"ride\" in this item.",
            "explanationZh": "中文释义“骑”对应的英语单词是 \"ride\"，意为坐在并操控交通工具。最接近的干扰项 \"crystallize\" 的意思是“结晶”，指的是另一个概念，因此不能替代 \"ride\"。",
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
              "rice",
              "pocket",
              "feeling",
              "co-founder"
            ],
            "optionsZh": [
              "米饭",
              "口袋",
              "感觉",
              "与另一人共同创立公司的人"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “米饭” matches the English word \"rice\", which means a grain food eaten as a staple in many countries. The closest distractor, \"pocket\", means “口袋” and refers to a different idea, so it cannot replace \"rice\" in this item.",
            "explanationZh": "中文释义“米饭”对应的英语单词是 \"rice\"，意为许多国家当作主食的谷物。最接近的干扰项 \"pocket\" 的意思是“口袋”，指的是另一个概念，因此不能替代 \"rice\"。",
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
              "easy",
              "freezing",
              "edible",
              "amazed"
            ],
            "optionsZh": [
              "容易的",
              "极冷的",
              "可食用的",
              "惊奇的"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “容易的” matches the English word \"easy\", which means not hard to do. The closest distractor, \"freezing\", means “极冷的” and refers to a different idea, so it cannot replace \"easy\" in this item.",
            "explanationZh": "中文释义“容易的”对应的英语单词是 \"easy\"，意为不难做到的。最接近的干扰项 \"freezing\" 的意思是“极冷的”，指的是另一个概念，因此不能替代 \"easy\"。",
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
              "every",
              "how",
              "fifteen",
              "where"
            ],
            "optionsZh": [
              "每个",
              "怎么",
              "十五",
              "哪里"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “哪里” matches the English word \"where\", which means in what place. The closest distractor, \"fifteen\", means “十五” and refers to a different idea, so it cannot replace \"where\" in this item.",
            "explanationZh": "中文释义“哪里”对应的英语单词是 \"where\"，意为在什么地方。最接近的干扰项 \"fifteen\" 的意思是“十五”，指的是另一个概念，因此不能替代 \"where\"。",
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
              "east",
              "leadership",
              "theology",
              "center"
            ],
            "optionsZh": [
              "东方",
              "领导一个团队或组织的行为",
              "神学",
              "中心"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “中心” matches the English word \"center\", which means the middle point or part of something. The closest distractor, \"theology\", means “神学” and refers to a different idea, so it cannot replace \"center\" in this item.",
            "explanationZh": "中文释义“中心”对应的英语单词是 \"center\"，意为某物的中间点或中间部分。最接近的干扰项 \"theology\" 的意思是“神学”，指的是另一个概念，因此不能替代 \"center\"。",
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
              "leadership",
              "challenge",
              "midnight",
              "bottom-line"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "挑战",
              "午夜",
              "最终的净财务结果"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “午夜” matches the English word \"midnight\", which means twelve o'clock at night. The closest distractor, \"bottom-line\", means “最终的净财务结果” and refers to a different idea, so it cannot replace \"midnight\" in this item.",
            "explanationZh": "中文释义“午夜”对应的英语单词是 \"midnight\"，意为夜晚十二点。最接近的干扰项 \"bottom-line\" 的意思是“最终的净财务结果”，指的是另一个概念，因此不能替代 \"midnight\"。",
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
              "labyrinth",
              "rice",
              "yellow",
              "center"
            ],
            "optionsZh": [
              "迷宫",
              "米饭",
              "黄色",
              "中心"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “黄色” matches the English word \"yellow\", which means the color of ripe bananas or lemons. The closest distractor, \"center\", means “中心” and refers to a different idea, so it cannot replace \"yellow\" in this item.",
            "explanationZh": "中文释义“黄色”对应的英语单词是 \"yellow\"，意为熟香蕉或柠檬的颜色。最接近的干扰项 \"center\" 的意思是“中心”，指的是另一个概念，因此不能替代 \"yellow\"。",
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
              "movement",
              "abolition",
              "pocket",
              "canon"
            ],
            "optionsZh": [
              "运动",
              "废除",
              "口袋",
              "正典"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “口袋” matches the English word \"pocket\", which means a small bag sewn into clothing for carrying small objects. The closest distractor, \"canon\", means “正典” and refers to a different idea, so it cannot replace \"pocket\" in this item.",
            "explanationZh": "中文释义“口袋”对应的英语单词是 \"pocket\"，意为缝在衣服里用来装小物件的袋子。最接近的干扰项 \"canon\" 的意思是“正典”，指的是另一个概念，因此不能替代 \"pocket\"。",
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
              "ladder",
              "angina",
              "exposure",
              "remission"
            ],
            "optionsZh": [
              "梯子",
              "心绞痛",
              "曝光",
              "缓解"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “心绞痛” matches the English word \"angina\", which means chest pain caused by reduced blood flow to the heart. The closest distractor, \"ladder\", means “梯子” and refers to a different idea, so it cannot replace \"angina\" in this item.",
            "explanationZh": "中文释义“心绞痛”对应的英语单词是 \"angina\"，意为因心脏血流减少引起的胸痛。最接近的干扰项 \"ladder\" 的意思是“梯子”，指的是另一个概念，因此不能替代 \"angina\"。",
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
              "green",
              "customs",
              "yellow",
              "simulation"
            ],
            "optionsZh": [
              "绿色",
              "海关",
              "黄色",
              "对过程的模拟"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “海关” matches the English word \"customs\", which means the place at a border where bags are checked. The closest distractor, \"green\", means “绿色” and refers to a different idea, so it cannot replace \"customs\" in this item.",
            "explanationZh": "中文释义“海关”对应的英语单词是 \"customs\"，意为边境上检查行李的地方。最接近的干扰项 \"green\" 的意思是“绿色”，指的是另一个概念，因此不能替代 \"customs\"。",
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
              "cat",
              "ceramics",
              "green",
              "pocket"
            ],
            "optionsZh": [
              "猫",
              "用黏土制造物品的艺术",
              "绿色",
              "口袋"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “猫” matches the English word \"cat\", which means a small furry pet that catches mice. The closest distractor, \"ceramics\", means “用黏土制造物品的艺术” and refers to a different idea, so it cannot replace \"cat\" in this item.",
            "explanationZh": "中文释义“猫”对应的英语单词是 \"cat\"，意为会捉老鼠的毛茸茸的小宠物。最接近的干扰项 \"ceramics\" 的意思是“用黏土制造物品的艺术”，指的是另一个概念，因此不能替代 \"cat\"。",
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
              "buckle",
              "exposure",
              "patience",
              "abandonment"
            ],
            "optionsZh": [
              "扣环",
              "曝光",
              "耐心",
              "放弃"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “扣环” matches the English word \"buckle\", which means a metal fastener for a belt. The closest distractor, \"exposure\", means “曝光” and refers to a different idea, so it cannot replace \"buckle\" in this item.",
            "explanationZh": "中文释义“扣环”对应的英语单词是 \"buckle\"，意为皮带上的金属扣。最接近的干扰项 \"exposure\" 的意思是“曝光”，指的是另一个概念，因此不能替代 \"buckle\"。",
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
              "additive",
              "atherosclerosis",
              "bottom-line",
              "ceramics"
            ],
            "optionsZh": [
              "添加剂",
              "因斑块堆积导致的动脉硬化",
              "最终的净财务结果",
              "用黏土制造物品的艺术"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “添加剂” matches the English word \"additive\", which means a substance added to food or other products. The closest distractor, \"atherosclerosis\", means “因斑块堆积导致的动脉硬化” and refers to a different idea, so it cannot replace \"additive\" in this item.",
            "explanationZh": "中文释义“添加剂”对应的英语单词是 \"additive\"，意为添加到食品或其他产品中的物质。最接近的干扰项 \"atherosclerosis\" 的意思是“因斑块堆积导致的动脉硬化”，指的是另一个概念，因此不能替代 \"additive\"。",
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
              "exposure",
              "green",
              "standard",
              "question"
            ],
            "optionsZh": [
              "曝光",
              "绿色",
              "标准",
              "问题"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “问题” matches the English word \"question\", which means a sentence or phrase asked to get information or an answer. The closest distractor, \"standard\", means “标准” and refers to a different idea, so it cannot replace \"question\" in this item.",
            "explanationZh": "中文释义“问题”对应的英语单词是 \"question\"，意为为获取信息或答案而提出的句子或短语。最接近的干扰项 \"standard\" 的意思是“标准”，指的是另一个概念，因此不能替代 \"question\"。",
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
              "capacious",
              "reprehensible",
              "fundamental",
              "overseas"
            ],
            "optionsZh": [
              "内部空间很大的",
              "应受谴责的",
              "基本的",
              "海外的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “海外的” matches the English word \"overseas\", which means in or from another country. The closest distractor, \"fundamental\", means “基本的” and refers to a different idea, so it cannot replace \"overseas\" in this item.",
            "explanationZh": "中文释义“海外的”对应的英语单词是 \"overseas\"，意为在另一国家或来自另一国家的。最接近的干扰项 \"fundamental\" 的意思是“基本的”，指的是另一个概念，因此不能替代 \"overseas\"。",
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
              "blink",
              "manage",
              "instruct",
              "sort"
            ],
            "optionsZh": [
              "眨眼",
              "管理",
              "指导",
              "分类"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “指导” matches the English word \"instruct\", which means to teach or direct someone. The closest distractor, \"sort\", means “分类” and refers to a different idea, so it cannot replace \"instruct\" in this item.",
            "explanationZh": "中文释义“指导”对应的英语单词是 \"instruct\"，意为教导或指示某人。最接近的干扰项 \"sort\" 的意思是“分类”，指的是另一个概念，因此不能替代 \"instruct\"。",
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
              "codify",
              "erode",
              "blink",
              "sort"
            ],
            "optionsZh": [
              "编成法典",
              "侵蚀",
              "眨眼",
              "分类"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “眨眼” matches the English word \"blink\", which means to close and open the eyes quickly. The closest distractor, \"sort\", means “分类” and refers to a different idea, so it cannot replace \"blink\" in this item.",
            "explanationZh": "中文释义“眨眼”对应的英语单词是 \"blink\"，意为快速闭合又睁开双眼。最接近的干扰项 \"sort\" 的意思是“分类”，指的是另一个概念，因此不能替代 \"blink\"。",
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
              "how",
              "where",
              "fifteen",
              "every"
            ],
            "optionsZh": [
              "怎么",
              "哪里",
              "十五",
              "每个"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “十五” matches the English word \"fifteen\", which means the number 15. The closest distractor, \"every\", means “每个” and refers to a different idea, so it cannot replace \"fifteen\" in this item.",
            "explanationZh": "中文释义“十五”对应的英语单词是 \"fifteen\"，意为数字十五。最接近的干扰项 \"every\" 的意思是“每个”，指的是另一个概念，因此不能替代 \"fifteen\"。",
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
              "tension",
              "canon",
              "misdemeanor",
              "simulation"
            ],
            "optionsZh": [
              "紧张",
              "正典",
              "较不严重的刑事犯罪",
              "对过程的模拟"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “紧张” matches the English word \"tension\", which means nervous strain, or the state of being stretched tight. The closest distractor, \"canon\", means “正典” and refers to a different idea, so it cannot replace \"tension\" in this item.",
            "explanationZh": "中文释义“紧张”对应的英语单词是 \"tension\"，意为精神紧张，或绳子被拉紧的状态。最接近的干扰项 \"canon\" 的意思是“正典”，指的是另一个概念，因此不能替代 \"tension\"。",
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
              "live",
              "cite",
              "cajole",
              "foreshadow"
            ],
            "optionsZh": [
              "活着",
              "引用",
              "哄劝",
              "预示"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “活着” matches the English word \"live\", which means to be alive. The closest distractor, \"cite\", means “引用” and refers to a different idea, so it cannot replace \"live\" in this item.",
            "explanationZh": "中文释义“活着”对应的英语单词是 \"live\"，意为活着，生存。最接近的干扰项 \"cite\" 的意思是“引用”，指的是另一个概念，因此不能替代 \"live\"。",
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
              "antithetical",
              "total",
              "smooth",
              "wild"
            ],
            "optionsZh": [
              "直接对立或对比的",
              "总的",
              "光滑的",
              "野生的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “野生的” matches the English word \"wild\", which means living in nature, not tame. The closest distractor, \"smooth\", means “光滑的” and refers to a different idea, so it cannot replace \"wild\" in this item.",
            "explanationZh": "中文释义“野生的”对应的英语单词是 \"wild\"，意为生活在自然界、未经驯化的。最接近的干扰项 \"smooth\" 的意思是“光滑的”，指的是另一个概念，因此不能替代 \"wild\"。",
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
              "primitive",
              "basic",
              "amazed",
              "overseas"
            ],
            "optionsZh": [
              "原始的",
              "基本的",
              "惊奇的",
              "海外的"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “惊奇的” matches the English word \"amazed\", which means greatly surprised or impressed. The closest distractor, \"overseas\", means “海外的” and refers to a different idea, so it cannot replace \"amazed\" in this item.",
            "explanationZh": "中文释义“惊奇的”对应的英语单词是 \"amazed\"，意为非常惊讶或赞叹的。最接近的干扰项 \"overseas\" 的意思是“海外的”，指的是另一个概念，因此不能替代 \"amazed\"。",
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
              "region",
              "framework",
              "advantage",
              "theology"
            ],
            "optionsZh": [
              "地区",
              "用于开发软件的平台",
              "优势",
              "神学"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “优势” matches the English word \"advantage\", which means something that puts you in a better position. The closest distractor, \"theology\", means “神学” and refers to a different idea, so it cannot replace \"advantage\" in this item.",
            "explanationZh": "中文释义“优势”对应的英语单词是 \"advantage\"，意为让你处于更有利地位的事物。最接近的干扰项 \"theology\" 的意思是“神学”，指的是另一个概念，因此不能替代 \"advantage\"。",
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
              "press",
              "abandonment",
              "movement",
              "atom"
            ],
            "optionsZh": [
              "出版社",
              "放弃",
              "运动",
              "原子"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “放弃” matches the English word \"abandonment\", which means the act of leaving someone or something permanently. The closest distractor, \"press\", means “出版社” and refers to a different idea, so it cannot replace \"abandonment\" in this item.",
            "explanationZh": "中文释义“放弃”对应的英语单词是 \"abandonment\"，意为永久离开某人或某物的行为。最接近的干扰项 \"press\" 的意思是“出版社”，指的是另一个概念，因此不能替代 \"abandonment\"。",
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
              "legend",
              "hen",
              "sheet",
              "spirituality"
            ],
            "optionsZh": [
              "传说",
              "母鸡",
              "薄片",
              "灵性"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “母鸡” matches the English word \"hen\", which means an adult female chicken. The closest distractor, \"legend\", means “传说” and refers to a different idea, so it cannot replace \"hen\" in this item.",
            "explanationZh": "中文释义“母鸡”对应的英语单词是 \"hen\"，意为成年的雌性鸡。最接近的干扰项 \"legend\" 的意思是“传说”，指的是另一个概念，因此不能替代 \"hen\"。",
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
              "total",
              "embarrassed",
              "fundamental",
              "capacious"
            ],
            "optionsZh": [
              "总的",
              "尴尬的",
              "基本的",
              "内部空间很大的"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “尴尬的” matches the English word \"embarrassed\", which means feeling awkward or ashamed. The closest distractor, \"total\", means “总的” and refers to a different idea, so it cannot replace \"embarrassed\" in this item.",
            "explanationZh": "中文释义“尴尬的”对应的英语单词是 \"embarrassed\"，意为感到尴尬或羞愧的。最接近的干扰项 \"total\" 的意思是“总的”，指的是另一个概念，因此不能替代 \"embarrassed\"。",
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
              "every",
              "how",
              "fifteen",
              "where"
            ],
            "optionsZh": [
              "每个",
              "怎么",
              "十五",
              "哪里"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “每个” matches the English word \"every\", which means each one of a group. The closest distractor, \"how\", means “怎么” and refers to a different idea, so it cannot replace \"every\" in this item.",
            "explanationZh": "中文释义“每个”对应的英语单词是 \"every\"，意为群体中的每一个。最接近的干扰项 \"how\" 的意思是“怎么”，指的是另一个概念，因此不能替代 \"every\"。",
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
              "letter",
              "ceramics",
              "question",
              "leadership"
            ],
            "optionsZh": [
              "信",
              "用黏土制造物品的艺术",
              "问题",
              "领导一个团队或组织的行为"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “信” matches the English word \"letter\", which means a written message sent to someone, usually in an envelope. The closest distractor, \"ceramics\", means “用黏土制造物品的艺术” and refers to a different idea, so it cannot replace \"letter\" in this item.",
            "explanationZh": "中文释义“信”对应的英语单词是 \"letter\"，意为寄给某人的书面信息，通常装在信封里。最接近的干扰项 \"ceramics\" 的意思是“用黏土制造物品的艺术”，指的是另一个概念，因此不能替代 \"letter\"。",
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
              "throne",
              "aroma",
              "theology",
              "vein"
            ],
            "optionsZh": [
              "王位",
              "香气",
              "神学",
              "静脉"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “静脉” matches the English word \"vein\", which means a blood vessel carrying blood to the heart. The closest distractor, \"theology\", means “神学” and refers to a different idea, so it cannot replace \"vein\" in this item.",
            "explanationZh": "中文释义“静脉”对应的英语单词是 \"vein\"，意为把血液送回心脏的血管。最接近的干扰项 \"theology\" 的意思是“神学”，指的是另一个概念，因此不能替代 \"vein\"。",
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
              "simulation",
              "misdemeanor",
              "student",
              "magnet"
            ],
            "optionsZh": [
              "对过程的模拟",
              "较不严重的刑事犯罪",
              "学生",
              "磁铁"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “磁铁” matches the English word \"magnet\", which means an object that produces a magnetic field. The closest distractor, \"student\", means “学生” and refers to a different idea, so it cannot replace \"magnet\" in this item.",
            "explanationZh": "中文释义“磁铁”对应的英语单词是 \"magnet\"，意为能产生磁场的物体。最接近的干扰项 \"student\" 的意思是“学生”，指的是另一个概念，因此不能替代 \"magnet\"。",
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
              "center",
              "culmination",
              "co-founder",
              "ladder"
            ],
            "optionsZh": [
              "中心",
              "最高点或高潮",
              "与另一人共同创立公司的人",
              "梯子"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “梯子” matches the English word \"ladder\", which means a set of steps used for climbing up something. The closest distractor, \"co-founder\", means “与另一人共同创立公司的人” and refers to a different idea, so it cannot replace \"ladder\" in this item.",
            "explanationZh": "中文释义“梯子”对应的英语单词是 \"ladder\"，意为用来向上攀爬的一组踏步。最接近的干扰项 \"co-founder\" 的意思是“与另一人共同创立公司的人”，指的是另一个概念，因此不能替代 \"ladder\"。",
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
              "elastic",
              "capacious",
              "primitive",
              "hostile"
            ],
            "optionsZh": [
              "有弹性的",
              "内部空间很大的",
              "原始的",
              "敌对的"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “原始的” matches the English word \"primitive\", which means relating to early times. The closest distractor, \"hostile\", means “敌对的” and refers to a different idea, so it cannot replace \"primitive\" in this item.",
            "explanationZh": "中文释义“原始的”对应的英语单词是 \"primitive\"，意为与早期时代有关的。最接近的干扰项 \"hostile\" 的意思是“敌对的”，指的是另一个概念，因此不能替代 \"primitive\"。",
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
              "bottom-line",
              "fraud",
              "production",
              "leadership"
            ],
            "optionsZh": [
              "最终的净财务结果",
              "蓄意欺骗",
              "大量制造商品的过程",
              "领导一个团队或组织的行为"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “大量制造商品的过程” matches the English word \"production\", which means the process of manufacturing goods in large quantities. The closest distractor, \"leadership\", means “领导一个团队或组织的行为” and refers to a different idea, so it cannot replace \"production\" in this item.",
            "explanationZh": "中文释义“大量制造商品的过程”对应的英语单词是 \"production\"，意为大批量制造商品的过程。最接近的干扰项 \"leadership\" 的意思是“领导一个团队或组织的行为”，指的是另一个概念，因此不能替代 \"production\"。",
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
              "bottom-line",
              "malaria",
              "ladder",
              "canon"
            ],
            "optionsZh": [
              "最终的净财务结果",
              "疟疾",
              "梯子",
              "正典"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “疟疾” matches the English word \"malaria\", which means parasitic infection transmitted by mosquitoes. The closest distractor, \"bottom-line\", means “最终的净财务结果” and refers to a different idea, so it cannot replace \"malaria\" in this item.",
            "explanationZh": "中文释义“疟疾”对应的英语单词是 \"malaria\"，意为由蚊子传播的寄生虫感染。最接近的干扰项 \"bottom-line\" 的意思是“最终的净财务结果”，指的是另一个概念，因此不能替代 \"malaria\"。",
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
              "liaise",
              "foreshadow",
              "compose",
              "struggle"
            ],
            "optionsZh": [
              "在团体之间进行沟通和合作",
              "预示",
              "作曲",
              "奋斗"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “预示” matches the English word \"foreshadow\", which means to be a warning or indication of future events. The closest distractor, \"liaise\", means “在团体之间进行沟通和合作” and refers to a different idea, so it cannot replace \"foreshadow\" in this item.",
            "explanationZh": "中文释义“预示”对应的英语单词是 \"foreshadow\"，意为预示未来事件即将发生的迹象。最接近的干扰项 \"liaise\" 的意思是“在团体之间进行沟通和合作”，指的是另一个概念，因此不能替代 \"foreshadow\"。",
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
              "consultancy",
              "diminution",
              "sinusitis",
              "foundation"
            ],
            "optionsZh": [
              "在某一领域提供专家建议的公司",
              "在大小、范围或重要性上的减少",
              "鼻窦炎",
              "基础"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “在某一领域提供专家建议的公司” matches the English word \"consultancy\", which means a firm providing expert advice in a particular field. The closest distractor, \"diminution\", means “在大小、范围或重要性上的减少” and refers to a different idea, so it cannot replace \"consultancy\" in this item.",
            "explanationZh": "中文释义“在某一领域提供专家建议的公司”对应的英语单词是 \"consultancy\"，意为在特定领域提供专家建议的公司。最接近的干扰项 \"diminution\" 的意思是“在大小、范围或重要性上的减少”，指的是另一个概念，因此不能替代 \"consultancy\"。",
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
              "ETL",
              "HIV",
              "SQL",
              "SAML"
            ],
            "optionsZh": [
              "提取、转换和加载过程",
              "人类免疫缺陷病毒",
              "结构化查询语言",
              "安全断言标记语言"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “人类免疫缺陷病毒” matches the English word \"HIV\", which means human immunodeficiency virus. The closest distractor, \"ETL\", means “提取、转换和加载过程” and refers to a different idea, so it cannot replace \"HIV\" in this item.",
            "explanationZh": "中文释义“人类免疫缺陷病毒”对应的英语单词是 \"HIV\"，意为人类免疫缺陷病毒。最接近的干扰项 \"ETL\" 的意思是“提取、转换和加载过程”，指的是另一个概念，因此不能替代 \"HIV\"。",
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
              "hostile",
              "intermediate",
              "exponential",
              "overseas"
            ],
            "optionsZh": [
              "敌对的",
              "中间的",
              "指数级的",
              "海外的"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “中间的” matches the English word \"intermediate\", which means coming between two stages. The closest distractor, \"hostile\", means “敌对的” and refers to a different idea, so it cannot replace \"intermediate\" in this item.",
            "explanationZh": "中文释义“中间的”对应的英语单词是 \"intermediate\"，意为介于两个阶段之间的。最接近的干扰项 \"hostile\" 的意思是“敌对的”，指的是另一个概念，因此不能替代 \"intermediate\"。",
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
              "SAML",
              "HIV",
              "SQL",
              "ETL"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "人类免疫缺陷病毒",
              "结构化查询语言",
              "提取、转换和加载过程"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “结构化查询语言” matches the English word \"SQL\", which means structured query language. The closest distractor, \"ETL\", means “提取、转换和加载过程” and refers to a different idea, so it cannot replace \"SQL\" in this item.",
            "explanationZh": "中文释义“结构化查询语言”对应的英语单词是 \"SQL\"，意为结构化查询语言。最接近的干扰项 \"ETL\" 的意思是“提取、转换和加载过程”，指的是另一个概念，因此不能替代 \"SQL\"。",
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
              "additive",
              "science",
              "co-founder",
              "movement"
            ],
            "optionsZh": [
              "添加剂",
              "对物理世界的系统研究",
              "与另一人共同创立公司的人",
              "运动"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “与另一人共同创立公司的人” matches the English word \"co-founder\", which means a person who established a company together with another. The closest distractor, \"movement\", means “运动” and refers to a different idea, so it cannot replace \"co-founder\" in this item.",
            "explanationZh": "中文释义“与另一人共同创立公司的人”对应的英语单词是 \"co-founder\"，意为与另一人共同创办公司的人。最接近的干扰项 \"movement\" 的意思是“运动”，指的是另一个概念，因此不能替代 \"co-founder\"。",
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
              "overseas",
              "smooth",
              "capacious",
              "convenient"
            ],
            "optionsZh": [
              "海外的",
              "光滑的",
              "内部空间很大的",
              "方便的"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “内部空间很大的” matches the English word \"capacious\", which means having a lot of space inside. The closest distractor, \"convenient\", means “方便的” and refers to a different idea, so it cannot replace \"capacious\" in this item.",
            "explanationZh": "中文释义“内部空间很大的”对应的英语单词是 \"capacious\"，意为内部空间很大的。最接近的干扰项 \"convenient\" 的意思是“方便的”，指的是另一个概念，因此不能替代 \"capacious\"。",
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
              "live",
              "liaise",
              "codify",
              "deduct"
            ],
            "optionsZh": [
              "活着",
              "在团体之间进行沟通和合作",
              "编成法典",
              "从总数中减去一笔金额"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “从总数中减去一笔金额” matches the English word \"deduct\", which means to subtract an amount from a total. The closest distractor, \"codify\", means “编成法典” and refers to a different idea, so it cannot replace \"deduct\" in this item.",
            "explanationZh": "中文释义“从总数中减去一笔金额”对应的英语单词是 \"deduct\"，意为从总数中减去一笔数额。最接近的干扰项 \"codify\" 的意思是“编成法典”，指的是另一个概念，因此不能替代 \"deduct\"。",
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
              "smooth",
              "primitive",
              "easy",
              "ideological"
            ],
            "optionsZh": [
              "光滑的",
              "原始的",
              "容易的",
              "意识形态的"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “光滑的” matches the English word \"smooth\", which means even and not rough. The closest distractor, \"primitive\", means “原始的” and refers to a different idea, so it cannot replace \"smooth\" in this item.",
            "explanationZh": "中文释义“光滑的”对应的英语单词是 \"smooth\"，意为平坦而不粗糙的。最接近的干扰项 \"primitive\" 的意思是“原始的”，指的是另一个概念，因此不能替代 \"smooth\"。",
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
              "atherosclerosis",
              "deforestation",
              "sinusitis",
              "movement"
            ],
            "optionsZh": [
              "因斑块堆积导致的动脉硬化",
              "森林的砍伐",
              "鼻窦炎",
              "运动"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “因斑块堆积导致的动脉硬化” matches the English word \"atherosclerosis\", which means hardening of arteries from plaque buildup. The closest distractor, \"deforestation\", means “森林的砍伐” and refers to a different idea, so it cannot replace \"atherosclerosis\" in this item.",
            "explanationZh": "中文释义“因斑块堆积导致的动脉硬化”对应的英语单词是 \"atherosclerosis\"，意为因斑块堆积而导致的动脉硬化。最接近的干扰项 \"deforestation\" 的意思是“森林的砍伐”，指的是另一个概念，因此不能替代 \"atherosclerosis\"。",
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
              "misdemeanor",
              "mural",
              "theology",
              "center"
            ],
            "optionsZh": [
              "较不严重的刑事犯罪",
              "墙上的大型绘画",
              "神学",
              "中心"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “较不严重的刑事犯罪” matches the English word \"misdemeanor\", which means a less serious criminal offense. The closest distractor, \"mural\", means “墙上的大型绘画” and refers to a different idea, so it cannot replace \"misdemeanor\" in this item.",
            "explanationZh": "中文释义“较不严重的刑事犯罪”对应的英语单词是 \"misdemeanor\"，意为较不严重的刑事犯罪。最接近的干扰项 \"mural\" 的意思是“墙上的大型绘画”，指的是另一个概念，因此不能替代 \"misdemeanor\"。",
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
              "throne",
              "Kanban",
              "fuel",
              "additive"
            ],
            "optionsZh": [
              "王位",
              "可视化工作流管理方法",
              "燃料",
              "添加剂"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “王位” matches the English word \"throne\", which means a royal seat. The closest distractor, \"Kanban\", means “可视化工作流管理方法” and refers to a different idea, so it cannot replace \"throne\" in this item.",
            "explanationZh": "中文释义“王位”对应的英语单词是 \"throne\"，意为国王或女王的座椅，王位。最接近的干扰项 \"Kanban\" 的意思是“可视化工作流管理方法”，指的是另一个概念，因此不能替代 \"throne\"。",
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
              "yellow",
              "mural",
              "embolism",
              "clause"
            ],
            "optionsZh": [
              "黄色",
              "墙上的大型绘画",
              "血栓阻塞血管",
              "条款"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “墙上的大型绘画” matches the English word \"mural\", which means a large painting on a wall. The closest distractor, \"yellow\", means “黄色” and refers to a different idea, so it cannot replace \"mural\" in this item.",
            "explanationZh": "中文释义“墙上的大型绘画”对应的英语单词是 \"mural\"，意为画在墙上的大型绘画。最接近的干扰项 \"yellow\" 的意思是“黄色”，指的是另一个概念，因此不能替代 \"mural\"。",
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
              "tension",
              "cement",
              "fact",
              "wife"
            ],
            "optionsZh": [
              "紧张",
              "水泥",
              "事实",
              "妻子"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “水泥” matches the English word \"cement\", which means a gray powder used in building. The closest distractor, \"tension\", means “紧张” and refers to a different idea, so it cannot replace \"cement\" in this item.",
            "explanationZh": "中文释义“水泥”对应的英语单词是 \"cement\"，意为用于建筑的一种灰色粉末。最接近的干扰项 \"tension\" 的意思是“紧张”，指的是另一个概念，因此不能替代 \"cement\"。",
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
              "cajole",
              "adjudicate",
              "crystallize",
              "manage"
            ],
            "optionsZh": [
              "哄劝",
              "对有争议事项作出正式判决",
              "结晶",
              "管理"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “对有争议事项作出正式判决” matches the English word \"adjudicate\", which means to make a formal judgment on a disputed matter. The closest distractor, \"cajole\", means “哄劝” and refers to a different idea, so it cannot replace \"adjudicate\" in this item.",
            "explanationZh": "中文释义“对有争议事项作出正式判决”对应的英语单词是 \"adjudicate\"，意为对有争议的事项作出正式裁决。最接近的干扰项 \"cajole\" 的意思是“哄劝”，指的是另一个概念，因此不能替代 \"adjudicate\"。",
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
              "urge",
              "foreshadow",
              "codify",
              "cite"
            ],
            "optionsZh": [
              "敦促",
              "预示",
              "编成法典",
              "引用"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “引用” matches the English word \"cite\", which means to mention something as an example or source. The closest distractor, \"codify\", means “编成法典” and refers to a different idea, so it cannot replace \"cite\" in this item.",
            "explanationZh": "中文释义“引用”对应的英语单词是 \"cite\"，意为把某事作为例子或来源提及。最接近的干扰项 \"codify\" 的意思是“编成法典”，指的是另一个概念，因此不能替代 \"cite\"。",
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
              "clause",
              "labyrinth",
              "center",
              "abandonment"
            ],
            "optionsZh": [
              "条款",
              "迷宫",
              "中心",
              "放弃"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “条款” matches the English word \"clause\", which means a section of a legal document. The closest distractor, \"labyrinth\", means “迷宫” and refers to a different idea, so it cannot replace \"clause\" in this item.",
            "explanationZh": "中文释义“条款”对应的英语单词是 \"clause\"，意为法律文件中的一个条款。最接近的干扰项 \"labyrinth\" 的意思是“迷宫”，指的是另一个概念，因此不能替代 \"clause\"。",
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
              "spirituality",
              "magnet",
              "standard"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "灵性",
              "磁铁",
              "标准"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “领导一个团队或组织的行为” matches the English word \"leadership\", which means the action of leading a group or organization. The closest distractor, \"spirituality\", means “灵性” and refers to a different idea, so it cannot replace \"leadership\" in this item.",
            "explanationZh": "中文释义“领导一个团队或组织的行为”对应的英语单词是 \"leadership\"，意为领导一个团队或组织的行为。最接近的干扰项 \"spirituality\" 的意思是“灵性”，指的是另一个概念，因此不能替代 \"leadership\"。",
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
              "question",
              "press",
              "deforestation",
              "teacher"
            ],
            "optionsZh": [
              "问题",
              "出版社",
              "森林的砍伐",
              "老师"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “出版社” matches the English word \"press\", which means a printing establishment or publisher. The closest distractor, \"question\", means “问题” and refers to a different idea, so it cannot replace \"press\" in this item.",
            "explanationZh": "中文释义“出版社”对应的英语单词是 \"press\"，意为印刷出版机构，出版社。最接近的干扰项 \"question\" 的意思是“问题”，指的是另一个概念，因此不能替代 \"press\"。",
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
              "theology",
              "standard",
              "legend",
              "car"
            ],
            "optionsZh": [
              "神学",
              "标准",
              "传说",
              "汽车"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “传说” matches the English word \"legend\", which means a traditional story often about historical events. The closest distractor, \"standard\", means “标准” and refers to a different idea, so it cannot replace \"legend\" in this item.",
            "explanationZh": "中文释义“传说”对应的英语单词是 \"legend\"，意为常与历史事件有关的传统故事。最接近的干扰项 \"standard\" 的意思是“标准”，指的是另一个概念，因此不能替代 \"legend\"。",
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
              "wife",
              "throne",
              "diminution",
              "notation"
            ],
            "optionsZh": [
              "妻子",
              "王位",
              "在大小、范围或重要性上的减少",
              "记谱法"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “在大小、范围或重要性上的减少” matches the English word \"diminution\", which means a reduction in size, extent, or importance. The closest distractor, \"notation\", means “记谱法” and refers to a different idea, so it cannot replace \"diminution\" in this item.",
            "explanationZh": "中文释义“在大小、范围或重要性上的减少”对应的英语单词是 \"diminution\"，意为在大小、范围或重要性上的减少。最接近的干扰项 \"notation\" 的意思是“记谱法”，指的是另一个概念，因此不能替代 \"diminution\"。",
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
              "midnight",
              "exposure",
              "culmination",
              "fuel"
            ],
            "optionsZh": [
              "午夜",
              "曝光",
              "最高点或高潮",
              "燃料"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “最高点或高潮” matches the English word \"culmination\", which means the highest or climactic point. The closest distractor, \"fuel\", means “燃料” and refers to a different idea, so it cannot replace \"culmination\" in this item.",
            "explanationZh": "中文释义“最高点或高潮”对应的英语单词是 \"culmination\"，意为最高点或高潮。最接近的干扰项 \"fuel\" 的意思是“燃料”，指的是另一个概念，因此不能替代 \"culmination\"。",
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
              "cartographer",
              "colour",
              "foundation",
              "cement"
            ],
            "optionsZh": [
              "制图师",
              "颜色",
              "基础",
              "水泥"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “基础” matches the English word \"foundation\", which means the base on which something is built. The closest distractor, \"cement\", means “水泥” and refers to a different idea, so it cannot replace \"foundation\" in this item.",
            "explanationZh": "中文释义“基础”对应的英语单词是 \"foundation\"，意为建筑物所依托的基座，基础。最接近的干扰项 \"cement\" 的意思是“水泥”，指的是另一个概念，因此不能替代 \"foundation\"。",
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
              "pursue",
              "underestimate",
              "cajole",
              "operate"
            ],
            "optionsZh": [
              "追求",
              "低估",
              "哄劝",
              "操作"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “操作” matches the English word \"operate\", which means to control the functioning of a machine. The closest distractor, \"cajole\", means “哄劝” and refers to a different idea, so it cannot replace \"operate\" in this item.",
            "explanationZh": "中文释义“操作”对应的英语单词是 \"operate\"，意为操控机器的运转。最接近的干扰项 \"cajole\" 的意思是“哄劝”，指的是另一个概念，因此不能替代 \"operate\"。",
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
              "boast",
              "compose",
              "struggle",
              "dilute"
            ],
            "optionsZh": [
              "吹嘘",
              "作曲",
              "奋斗",
              "稀释"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “稀释” matches the English word \"dilute\", which means to make a liquid weaker by adding water. The closest distractor, \"struggle\", means “奋斗” and refers to a different idea, so it cannot replace \"dilute\" in this item.",
            "explanationZh": "中文释义“稀释”对应的英语单词是 \"dilute\"，意为加水使液体变淡。最接近的干扰项 \"struggle\" 的意思是“奋斗”，指的是另一个概念，因此不能替代 \"dilute\"。",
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
              "elastic",
              "easy",
              "aloof",
              "hostile"
            ],
            "optionsZh": [
              "有弹性的",
              "容易的",
              "冷淡的",
              "敌对的"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “有弹性的” matches the English word \"elastic\", which means able to stretch and return to its original shape. The closest distractor, \"easy\", means “容易的” and refers to a different idea, so it cannot replace \"elastic\" in this item.",
            "explanationZh": "中文释义“有弹性的”对应的英语单词是 \"elastic\"，意为能伸展并恢复原状的。最接近的干扰项 \"easy\" 的意思是“容易的”，指的是另一个概念，因此不能替代 \"elastic\"。",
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
              "fundamental",
              "amazed",
              "overseas",
              "elastic"
            ],
            "optionsZh": [
              "基本的",
              "惊奇的",
              "海外的",
              "有弹性的"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “基本的” matches the English word \"fundamental\", which means forming a necessary base or core. The closest distractor, \"amazed\", means “惊奇的” and refers to a different idea, so it cannot replace \"fundamental\" in this item.",
            "explanationZh": "中文释义“基本的”对应的英语单词是 \"fundamental\"，意为构成必要基础的，根本的。最接近的干扰项 \"amazed\" 的意思是“惊奇的”，指的是另一个概念，因此不能替代 \"fundamental\"。",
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
              "cajole",
              "detest",
              "detect",
              "deduct"
            ],
            "optionsZh": [
              "哄劝",
              "厌恶",
              "察觉，检测",
              "从总数中减去一笔金额"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “哄劝” matches the English word \"cajole\", which means to persuade someone using flattery or gentle pressure. The closest distractor, \"detest\", means “厌恶” and refers to a different idea, so it cannot replace \"cajole\" in this item.",
            "explanationZh": "中文释义“哄劝”对应的英语单词是 \"cajole\"，意为用奉承或温和的压力劝说某人。最接近的干扰项 \"detest\" 的意思是“厌恶”，指的是另一个概念，因此不能替代 \"cajole\"。",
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
              "underestimate",
              "sort",
              "compose",
              "liaise"
            ],
            "optionsZh": [
              "低估",
              "分类",
              "作曲",
              "在团体之间进行沟通和合作"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “低估” matches the English word \"underestimate\", which means to guess too low a value for something. The closest distractor, \"sort\", means “分类” and refers to a different idea, so it cannot replace \"underestimate\" in this item.",
            "explanationZh": "中文释义“低估”对应的英语单词是 \"underestimate\"，意为对某事的数值估计过低。最接近的干扰项 \"sort\" 的意思是“分类”，指的是另一个概念，因此不能替代 \"underestimate\"。",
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
              "region",
              "reengineering",
              "patience",
              "additive"
            ],
            "optionsZh": [
              "地区",
              "为提高效率而重新设计业务流程",
              "耐心",
              "添加剂"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “地区” matches the English word \"region\", which means an area of a country or the world. The closest distractor, \"reengineering\", means “为提高效率而重新设计业务流程” and refers to a different idea, so it cannot replace \"region\" in this item.",
            "explanationZh": "中文释义“地区”对应的英语单词是 \"region\"，意为国家或世界上的一个地区。最接近的干扰项 \"reengineering\" 的意思是“为提高效率而重新设计业务流程”，指的是另一个概念，因此不能替代 \"region\"。",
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
              "embarrassed",
              "primitive",
              "intermediate",
              "antithetical"
            ],
            "optionsZh": [
              "尴尬的",
              "原始的",
              "中间的",
              "直接对立或对比的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “直接对立或对比的” matches the English word \"antithetical\", which means directly opposed or contrasted. The closest distractor, \"intermediate\", means “中间的” and refers to a different idea, so it cannot replace \"antithetical\" in this item.",
            "explanationZh": "中文释义“直接对立或对比的”对应的英语单词是 \"antithetical\"，意为直接对立或相反的。最接近的干扰项 \"intermediate\" 的意思是“中间的”，指的是另一个概念，因此不能替代 \"antithetical\"。",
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
              "overwhelming",
              "sociological",
              "antithetical",
              "reprehensible"
            ],
            "optionsZh": [
              "压倒性的",
              "社会学的",
              "直接对立或对比的",
              "应受谴责的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “应受谴责的” matches the English word \"reprehensible\", which means deserving censure or strong disapproval. The closest distractor, \"antithetical\", means “直接对立或对比的” and refers to a different idea, so it cannot replace \"reprehensible\" in this item.",
            "explanationZh": "中文释义“应受谴责的”对应的英语单词是 \"reprehensible\"，意为应受谴责或强烈反对的。最接近的干扰项 \"antithetical\" 的意思是“直接对立或对比的”，指的是另一个概念，因此不能替代 \"reprehensible\"。",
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
              "fuel",
              "canon",
              "legend",
              "atom"
            ],
            "optionsZh": [
              "燃料",
              "正典",
              "传说",
              "原子"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “原子” matches the English word \"atom\", which means the smallest unit of matter. The closest distractor, \"legend\", means “传说” and refers to a different idea, so it cannot replace \"atom\" in this item.",
            "explanationZh": "中文释义“原子”对应的英语单词是 \"atom\"，意为物质的最小单位。最接近的干扰项 \"legend\" 的意思是“传说”，指的是另一个概念，因此不能替代 \"atom\"。",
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
              "detect",
              "resemble",
              "struggle",
              "detest"
            ],
            "optionsZh": [
              "察觉，检测",
              "像",
              "奋斗",
              "厌恶"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “像” matches the English word \"resemble\", which means to look like someone or something. The closest distractor, \"detect\", means “察觉，检测” and refers to a different idea, so it cannot replace \"resemble\" in this item.",
            "explanationZh": "中文释义“像”对应的英语单词是 \"resemble\"，意为看起来像某人或某物。最接近的干扰项 \"detect\" 的意思是“察觉，检测”，指的是另一个概念，因此不能替代 \"resemble\"。",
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
              "resemble",
              "detest",
              "detect"
            ],
            "optionsZh": [
              "管理",
              "像",
              "厌恶",
              "察觉，检测"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “管理” matches the English word \"manage\", which means to be in charge of. The closest distractor, \"resemble\", means “像” and refers to a different idea, so it cannot replace \"manage\" in this item.",
            "explanationZh": "中文释义“管理”对应的英语单词是 \"manage\"，意为负责掌管。最接近的干扰项 \"resemble\" 的意思是“像”，指的是另一个概念，因此不能替代 \"manage\"。",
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
              "cat",
              "ladder",
              "letter",
              "semaphore"
            ],
            "optionsZh": [
              "猫",
              "梯子",
              "信",
              "同步原语"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “同步原语” matches the English word \"semaphore\", which means a synchronization primitive. The closest distractor, \"letter\", means “信” and refers to a different idea, so it cannot replace \"semaphore\" in this item.",
            "explanationZh": "中文释义“同步原语”对应的英语单词是 \"semaphore\"，意为一种同步原语。最接近的干扰项 \"letter\" 的意思是“信”，指的是另一个概念，因此不能替代 \"semaphore\"。",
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
              "sinusitis",
              "challenge",
              "letter",
              "stoicism"
            ],
            "optionsZh": [
              "鼻窦炎",
              "挑战",
              "信",
              "斯多葛主义"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “鼻窦炎” matches the English word \"sinusitis\", which means inflammation of the sinuses. The closest distractor, \"challenge\", means “挑战” and refers to a different idea, so it cannot replace \"sinusitis\" in this item.",
            "explanationZh": "中文释义“鼻窦炎”对应的英语单词是 \"sinusitis\"，意为鼻窦的炎症。最接近的干扰项 \"challenge\" 的意思是“挑战”，指的是另一个概念，因此不能替代 \"sinusitis\"。",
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
              "bottom-line",
              "additive",
              "customs",
              "pocket"
            ],
            "optionsZh": [
              "最终的净财务结果",
              "添加剂",
              "海关",
              "口袋"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “最终的净财务结果” matches the English word \"bottom-line\", which means the final net financial outcome. The closest distractor, \"additive\", means “添加剂” and refers to a different idea, so it cannot replace \"bottom-line\" in this item.",
            "explanationZh": "中文释义“最终的净财务结果”对应的英语单词是 \"bottom-line\"，意为最终的净财务结果。最接近的干扰项 \"additive\" 的意思是“添加剂”，指的是另一个概念，因此不能替代 \"bottom-line\"。",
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
              "overwhelming",
              "chronic",
              "ideological",
              "sociological"
            ],
            "optionsZh": [
              "压倒性的",
              "慢性的",
              "意识形态的",
              "社会学的"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “压倒性的” matches the English word \"overwhelming\", which means very great or intense. The closest distractor, \"chronic\", means “慢性的” and refers to a different idea, so it cannot replace \"overwhelming\" in this item.",
            "explanationZh": "中文释义“压倒性的”对应的英语单词是 \"overwhelming\"，意为极其巨大或强烈的。最接近的干扰项 \"chronic\" 的意思是“慢性的”，指的是另一个概念，因此不能替代 \"overwhelming\"。",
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
              "abandonment",
              "remission",
              "press",
              "clause"
            ],
            "optionsZh": [
              "放弃",
              "缓解",
              "出版社",
              "条款"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “缓解” matches the English word \"remission\", which means a reduction or disappearance of disease signs. The closest distractor, \"abandonment\", means “放弃” and refers to a different idea, so it cannot replace \"remission\" in this item.",
            "explanationZh": "中文释义“缓解”对应的英语单词是 \"remission\"，意为疾病征兆的减轻或消失。最接近的干扰项 \"abandonment\" 的意思是“放弃”，指的是另一个概念，因此不能替代 \"remission\"。",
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
              "cat",
              "cartographer",
              "wife",
              "car"
            ],
            "optionsZh": [
              "猫",
              "制图师",
              "妻子",
              "汽车"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “制图师” matches the English word \"cartographer\", which means a person who makes maps. The closest distractor, \"cat\", means “猫” and refers to a different idea, so it cannot replace \"cartographer\" in this item.",
            "explanationZh": "中文释义“制图师”对应的英语单词是 \"cartographer\"，意为绘制地图的人。最接近的干扰项 \"cat\" 的意思是“猫”，指的是另一个概念，因此不能替代 \"cartographer\"。",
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
              "Kanban",
              "abolition",
              "employer",
              "buckle"
            ],
            "optionsZh": [
              "可视化工作流管理方法",
              "废除",
              "为工人劳动支付报酬的人或公司",
              "扣环"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “为工人劳动支付报酬的人或公司” matches the English word \"employer\", which means a person or company that pays workers for their labor. The closest distractor, \"buckle\", means “扣环” and refers to a different idea, so it cannot replace \"employer\" in this item.",
            "explanationZh": "中文释义“为工人劳动支付报酬的人或公司”对应的英语单词是 \"employer\"，意为为工人劳动支付报酬的人或公司。最接近的干扰项 \"buckle\" 的意思是“扣环”，指的是另一个概念，因此不能替代 \"employer\"。",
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
              "fuel",
              "standard",
              "embolism",
              "magnet"
            ],
            "optionsZh": [
              "燃料",
              "标准",
              "血栓阻塞血管",
              "磁铁"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “血栓阻塞血管” matches the English word \"embolism\", which means obstruction of a blood vessel by a clot. The closest distractor, \"magnet\", means “磁铁” and refers to a different idea, so it cannot replace \"embolism\" in this item.",
            "explanationZh": "中文释义“血栓阻塞血管”对应的英语单词是 \"embolism\"，意为血栓阻塞血管。最接近的干扰项 \"magnet\" 的意思是“磁铁”，指的是另一个概念，因此不能替代 \"embolism\"。",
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
              "bottom-line",
              "vein",
              "rainforest",
              "spirituality"
            ],
            "optionsZh": [
              "最终的净财务结果",
              "静脉",
              "雨林",
              "灵性"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “雨林” matches the English word \"rainforest\", which means a wet tropical forest. The closest distractor, \"spirituality\", means “灵性” and refers to a different idea, so it cannot replace \"rainforest\" in this item.",
            "explanationZh": "中文释义“雨林”对应的英语单词是 \"rainforest\"，意为潮湿的热带森林。最接近的干扰项 \"spirituality\" 的意思是“灵性”，指的是另一个概念，因此不能替代 \"rainforest\"。",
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
              "chronic",
              "capacious",
              "wild",
              "overseas"
            ],
            "optionsZh": [
              "慢性的",
              "内部空间很大的",
              "野生的",
              "海外的"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “慢性的” matches the English word \"chronic\", which means long-lasting and recurrent. The closest distractor, \"capacious\", means “内部空间很大的” and refers to a different idea, so it cannot replace \"chronic\" in this item.",
            "explanationZh": "中文释义“慢性的”对应的英语单词是 \"chronic\"，意为长期持续且反复发作的。最接近的干扰项 \"capacious\" 的意思是“内部空间很大的”，指的是另一个概念，因此不能替代 \"chronic\"。",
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
              "ceramics",
              "rainforest",
              "remission",
              "advantage"
            ],
            "optionsZh": [
              "用黏土制造物品的艺术",
              "雨林",
              "缓解",
              "优势"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “用黏土制造物品的艺术” matches the English word \"ceramics\", which means the art of making objects from clay. The closest distractor, \"rainforest\", means “雨林” and refers to a different idea, so it cannot replace \"ceramics\" in this item.",
            "explanationZh": "中文释义“用黏土制造物品的艺术”对应的英语单词是 \"ceramics\"，意为用黏土制作器物的艺术。最接近的干扰项 \"rainforest\" 的意思是“雨林”，指的是另一个概念，因此不能替代 \"ceramics\"。",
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
              "basic",
              "exponential",
              "easy",
              "embarrassed"
            ],
            "optionsZh": [
              "基本的",
              "指数级的",
              "容易的",
              "尴尬的"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “基本的” matches the English word \"basic\", which means simple and most important. The closest distractor, \"exponential\", means “指数级的” and refers to a different idea, so it cannot replace \"basic\" in this item.",
            "explanationZh": "中文释义“基本的”对应的英语单词是 \"basic\"，意为简单而最重要的。最接近的干扰项 \"exponential\" 的意思是“指数级的”，指的是另一个概念，因此不能替代 \"basic\"。",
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
              "ideological",
              "capacious",
              "convenient",
              "edible"
            ],
            "optionsZh": [
              "意识形态的",
              "内部空间很大的",
              "方便的",
              "可食用的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “可食用的” matches the English word \"edible\", which means safe to eat. The closest distractor, \"convenient\", means “方便的” and refers to a different idea, so it cannot replace \"edible\" in this item.",
            "explanationZh": "中文释义“可食用的”对应的英语单词是 \"edible\"，意为可以安全食用的。最接近的干扰项 \"convenient\" 的意思是“方便的”，指的是另一个概念，因此不能替代 \"edible\"。",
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
              "spirituality",
              "wife",
              "co-founder",
              "movement"
            ],
            "optionsZh": [
              "灵性",
              "妻子",
              "与另一人共同创立公司的人",
              "运动"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “运动” matches the English word \"movement\", which means a group working for change. The closest distractor, \"co-founder\", means “与另一人共同创立公司的人” and refers to a different idea, so it cannot replace \"movement\" in this item.",
            "explanationZh": "中文释义“运动”对应的英语单词是 \"movement\"，意为为推动变革而组成的群体，运动。最接近的干扰项 \"co-founder\" 的意思是“与另一人共同创立公司的人”，指的是另一个概念，因此不能替代 \"movement\"。",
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
              "exposure",
              "colour",
              "framework",
              "stoicism"
            ],
            "optionsZh": [
              "曝光",
              "颜色",
              "用于开发软件的平台",
              "斯多葛主义"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “用于开发软件的平台” matches the English word \"framework\", which means a platform for developing software. The closest distractor, \"stoicism\", means “斯多葛主义” and refers to a different idea, so it cannot replace \"framework\" in this item.",
            "explanationZh": "中文释义“用于开发软件的平台”对应的英语单词是 \"framework\"，意为用于开发软件的平台。最接近的干扰项 \"stoicism\" 的意思是“斯多葛主义”，指的是另一个概念，因此不能替代 \"framework\"。",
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
              "mural",
              "angina",
              "fuel",
              "atherosclerosis"
            ],
            "optionsZh": [
              "墙上的大型绘画",
              "心绞痛",
              "燃料",
              "因斑块堆积导致的动脉硬化"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “燃料” matches the English word \"fuel\", which means a material burned to produce heat or power. The closest distractor, \"atherosclerosis\", means “因斑块堆积导致的动脉硬化” and refers to a different idea, so it cannot replace \"fuel\" in this item.",
            "explanationZh": "中文释义“燃料”对应的英语单词是 \"fuel\"，意为燃烧以产生热量或动力的材料。最接近的干扰项 \"atherosclerosis\" 的意思是“因斑块堆积导致的动脉硬化”，指的是另一个概念，因此不能替代 \"fuel\"。",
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
              "total",
              "fast",
              "exponential",
              "basic"
            ],
            "optionsZh": [
              "总的",
              "快的",
              "指数级的",
              "基本的"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “指数级的” matches the English word \"exponential\", which means increasing at an increasingly rapid rate. The closest distractor, \"basic\", means “基本的” and refers to a different idea, so it cannot replace \"exponential\" in this item.",
            "explanationZh": "中文释义“指数级的”对应的英语单词是 \"exponential\"，意为以越来越快的速度增长的。最接近的干扰项 \"basic\" 的意思是“基本的”，指的是另一个概念，因此不能替代 \"exponential\"。",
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
              "struggle",
              "coerce",
              "codify",
              "operate"
            ],
            "optionsZh": [
              "奋斗",
              "通过武力或威胁说服",
              "编成法典",
              "操作"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “通过武力或威胁说服” matches the English word \"coerce\", which means to persuade by force or threats. The closest distractor, \"struggle\", means “奋斗” and refers to a different idea, so it cannot replace \"coerce\" in this item.",
            "explanationZh": "中文释义“通过武力或威胁说服”对应的英语单词是 \"coerce\"，意为通过武力或威胁说服。最接近的干扰项 \"struggle\" 的意思是“奋斗”，指的是另一个概念，因此不能替代 \"coerce\"。",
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
              "abacus",
              "incision",
              "center",
              "craftsman"
            ],
            "optionsZh": [
              "算盘",
              "手术切口",
              "中心",
              "工匠"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “手术切口” matches the English word \"incision\", which means a surgical cut. The closest distractor, \"abacus\", means “算盘” and refers to a different idea, so it cannot replace \"incision\" in this item.",
            "explanationZh": "中文释义“手术切口”对应的英语单词是 \"incision\"，意为手术造成的切口。最接近的干扰项 \"abacus\" 的意思是“算盘”，指的是另一个概念，因此不能替代 \"incision\"。",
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
              "STI",
              "SAML",
              "ETL",
              "SQL"
            ],
            "optionsZh": [
              "性传播感染",
              "安全断言标记语言",
              "提取、转换和加载过程",
              "结构化查询语言"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “性传播感染” matches the English word \"STI\", which means sexually transmitted infection. The closest distractor, \"SAML\", means “安全断言标记语言” and refers to a different idea, so it cannot replace \"STI\" in this item.",
            "explanationZh": "中文释义“性传播感染”对应的英语单词是 \"STI\"，意为性传播感染。最接近的干扰项 \"SAML\" 的意思是“安全断言标记语言”，指的是另一个概念，因此不能替代 \"STI\"。",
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
              "overwhelming",
              "ideological",
              "exponential",
              "total"
            ],
            "optionsZh": [
              "压倒性的",
              "意识形态的",
              "指数级的",
              "总的"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “意识形态的” matches the English word \"ideological\", which means relating to ideology. The closest distractor, \"overwhelming\", means “压倒性的” and refers to a different idea, so it cannot replace \"ideological\" in this item.",
            "explanationZh": "中文释义“意识形态的”对应的英语单词是 \"ideological\"，意为与意识形态有关的。最接近的干扰项 \"overwhelming\" 的意思是“压倒性的”，指的是另一个概念，因此不能替代 \"ideological\"。",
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
              "automat",
              "Kanban",
              "atherosclerosis",
              "simulation"
            ],
            "optionsZh": [
              "自动装置",
              "可视化工作流管理方法",
              "因斑块堆积导致的动脉硬化",
              "对过程的模拟"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “可视化工作流管理方法” matches the English word \"Kanban\", which means a visual workflow management method. The closest distractor, \"automat\", means “自动装置” and refers to a different idea, so it cannot replace \"Kanban\" in this item.",
            "explanationZh": "中文释义“可视化工作流管理方法”对应的英语单词是 \"Kanban\"，意为可视化的工作流管理方法。最接近的干扰项 \"automat\" 的意思是“自动装置”，指的是另一个概念，因此不能替代 \"Kanban\"。",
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
              "operate",
              "detect",
              "codify",
              "instruct"
            ],
            "optionsZh": [
              "操作",
              "察觉，检测",
              "编成法典",
              "指导"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “编成法典” matches the English word \"codify\", which means to organize rules into a written system. The closest distractor, \"instruct\", means “指导” and refers to a different idea, so it cannot replace \"codify\" in this item.",
            "explanationZh": "中文释义“编成法典”对应的英语单词是 \"codify\"，意为把规则整理成书面体系。最接近的干扰项 \"instruct\" 的意思是“指导”，指的是另一个概念，因此不能替代 \"codify\"。",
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
              "abolition",
              "exposure",
              "folklore",
              "press"
            ],
            "optionsZh": [
              "废除",
              "曝光",
              "民俗",
              "出版社"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “民俗” matches the English word \"folklore\", which means traditional beliefs and stories. The closest distractor, \"press\", means “出版社” and refers to a different idea, so it cannot replace \"folklore\" in this item.",
            "explanationZh": "中文释义“民俗”对应的英语单词是 \"folklore\"，意为传统的信仰和故事。最接近的干扰项 \"press\" 的意思是“出版社”，指的是另一个概念，因此不能替代 \"folklore\"。",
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
              "embarrassed",
              "archaeological",
              "overwhelming",
              "sociological"
            ],
            "optionsZh": [
              "尴尬的",
              "考古学的",
              "压倒性的",
              "社会学的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “社会学的” matches the English word \"sociological\", which means relating to sociology. The closest distractor, \"overwhelming\", means “压倒性的” and refers to a different idea, so it cannot replace \"sociological\" in this item.",
            "explanationZh": "中文释义“社会学的”对应的英语单词是 \"sociological\"，意为与社会学有关的。最接近的干扰项 \"overwhelming\" 的意思是“压倒性的”，指的是另一个概念，因此不能替代 \"sociological\"。",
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
              "boast",
              "compose",
              "detest",
              "detect"
            ],
            "optionsZh": [
              "吹嘘",
              "作曲",
              "厌恶",
              "察觉，检测"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “察觉，检测” matches the English word \"detect\", which means to discover or notice something. The closest distractor, \"detest\", means “厌恶” and refers to a different idea, so it cannot replace \"detect\" in this item.",
            "explanationZh": "中文释义“察觉，检测”对应的英语单词是 \"detect\"，意为发现或察觉到某物。最接近的干扰项 \"detest\" 的意思是“厌恶”，指的是另一个概念，因此不能替代 \"detect\"。",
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
              "diminution",
              "green",
              "bottom-line",
              "abolition"
            ],
            "optionsZh": [
              "在大小、范围或重要性上的减少",
              "绿色",
              "最终的净财务结果",
              "废除"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “废除” matches the English word \"abolition\", which means the act of abolishing. The closest distractor, \"bottom-line\", means “最终的净财务结果” and refers to a different idea, so it cannot replace \"abolition\" in this item.",
            "explanationZh": "中文释义“废除”对应的英语单词是 \"abolition\"，意为废除的行为。最接近的干扰项 \"bottom-line\" 的意思是“最终的净财务结果”，指的是另一个概念，因此不能替代 \"abolition\"。",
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
              "convenient",
              "ideological",
              "exponential",
              "hostile"
            ],
            "optionsZh": [
              "方便的",
              "意识形态的",
              "指数级的",
              "敌对的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “敌对的” matches the English word \"hostile\", which means unfriendly and ready to argue. The closest distractor, \"exponential\", means “指数级的” and refers to a different idea, so it cannot replace \"hostile\" in this item.",
            "explanationZh": "中文释义“敌对的”对应的英语单词是 \"hostile\"，意为不友好且动辄争吵的。最接近的干扰项 \"exponential\" 的意思是“指数级的”，指的是另一个概念，因此不能替代 \"hostile\"。",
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
              "liaise",
              "struggle",
              "foreshadow",
              "compose"
            ],
            "optionsZh": [
              "在团体之间进行沟通和合作",
              "奋斗",
              "预示",
              "作曲"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “作曲” matches the English word \"compose\", which means to create music. The closest distractor, \"foreshadow\", means “预示” and refers to a different idea, so it cannot replace \"compose\" in this item.",
            "explanationZh": "中文释义“作曲”对应的英语单词是 \"compose\"，意为创作音乐。最接近的干扰项 \"foreshadow\" 的意思是“预示”，指的是另一个概念，因此不能替代 \"compose\"。",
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
              "blink",
              "live",
              "detest",
              "crystallize"
            ],
            "optionsZh": [
              "眨眼",
              "活着",
              "厌恶",
              "结晶"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “厌恶” matches the English word \"detest\", which means to hate something strongly. The closest distractor, \"crystallize\", means “结晶” and refers to a different idea, so it cannot replace \"detest\" in this item.",
            "explanationZh": "中文释义“厌恶”对应的英语单词是 \"detest\"，意为强烈地憎恨某物。最接近的干扰项 \"crystallize\" 的意思是“结晶”，指的是另一个概念，因此不能替代 \"detest\"。",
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
              "operate",
              "detest",
              "crystallize",
              "adjudicate"
            ],
            "optionsZh": [
              "操作",
              "厌恶",
              "结晶",
              "对有争议事项作出正式判决"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “结晶” matches the English word \"crystallize\", which means to form crystals. The closest distractor, \"adjudicate\", means “对有争议事项作出正式判决” and refers to a different idea, so it cannot replace \"crystallize\" in this item.",
            "explanationZh": "中文释义“结晶”对应的英语单词是 \"crystallize\"，意为形成晶体。最接近的干扰项 \"adjudicate\" 的意思是“对有争议事项作出正式判决”，指的是另一个概念，因此不能替代 \"crystallize\"。",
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
              "atom",
              "abacus",
              "incision",
              "notation"
            ],
            "optionsZh": [
              "原子",
              "算盘",
              "手术切口",
              "记谱法"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “算盘” matches the English word \"abacus\", which means an old counting tool with beads on rods. The closest distractor, \"atom\", means “原子” and refers to a different idea, so it cannot replace \"abacus\" in this item.",
            "explanationZh": "中文释义“算盘”对应的英语单词是 \"abacus\"，意为一种带珠子的古老计算工具。最接近的干扰项 \"atom\" 的意思是“原子”，指的是另一个概念，因此不能替代 \"abacus\"。",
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
              "production",
              "misdemeanor",
              "stoicism",
              "malaria"
            ],
            "optionsZh": [
              "大量制造商品的过程",
              "较不严重的刑事犯罪",
              "斯多葛主义",
              "疟疾"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “斯多葛主义” matches the English word \"stoicism\", which means endurance of pain without complaint. The closest distractor, \"malaria\", means “疟疾” and refers to a different idea, so it cannot replace \"stoicism\" in this item.",
            "explanationZh": "中文释义“斯多葛主义”对应的英语单词是 \"stoicism\"，意为忍受痛苦而不抱怨。最接近的干扰项 \"malaria\" 的意思是“疟疾”，指的是另一个概念，因此不能替代 \"stoicism\"。",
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
              "angina",
              "zone",
              "theology",
              "diminution"
            ],
            "optionsZh": [
              "心绞痛",
              "区域",
              "神学",
              "在大小、范围或重要性上的减少"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “神学” matches the English word \"theology\", which means the study of God and religion. The closest distractor, \"diminution\", means “在大小、范围或重要性上的减少” and refers to a different idea, so it cannot replace \"theology\" in this item.",
            "explanationZh": "中文释义“神学”对应的英语单词是 \"theology\"，意为对上帝和宗教的研究。最接近的干扰项 \"diminution\" 的意思是“在大小、范围或重要性上的减少”，指的是另一个概念，因此不能替代 \"theology\"。",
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
              "abandonment",
              "clause",
              "reengineering",
              "remission"
            ],
            "optionsZh": [
              "放弃",
              "条款",
              "为提高效率而重新设计业务流程",
              "缓解"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “为提高效率而重新设计业务流程” matches the English word \"reengineering\", which means the redesign of business processes for greater efficiency. The closest distractor, \"remission\", means “缓解” and refers to a different idea, so it cannot replace \"reengineering\" in this item.",
            "explanationZh": "中文释义“为提高效率而重新设计业务流程”对应的英语单词是 \"reengineering\"，意为为提高效率而重新设计业务流程。最接近的干扰项 \"remission\" 的意思是“缓解”，指的是另一个概念，因此不能替代 \"reengineering\"。",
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
              "fraud",
              "vein",
              "feeling",
              "exposure"
            ],
            "optionsZh": [
              "蓄意欺骗",
              "静脉",
              "感觉",
              "曝光"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “曝光” matches the English word \"exposure\", which means the amount of light reaching film. The closest distractor, \"feeling\", means “感觉” and refers to a different idea, so it cannot replace \"exposure\" in this item.",
            "explanationZh": "中文释义“曝光”对应的英语单词是 \"exposure\"，意为照射到胶片上的光量。最接近的干扰项 \"feeling\" 的意思是“感觉”，指的是另一个概念，因此不能替代 \"exposure\"。",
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
              "midnight",
              "science",
              "customs",
              "labyrinth"
            ],
            "optionsZh": [
              "午夜",
              "对物理世界的系统研究",
              "海关",
              "迷宫"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “迷宫” matches the English word \"labyrinth\", which means a complicated maze of paths. The closest distractor, \"customs\", means “海关” and refers to a different idea, so it cannot replace \"labyrinth\" in this item.",
            "explanationZh": "中文释义“迷宫”对应的英语单词是 \"labyrinth\"，意为错综复杂的迷宫路径。最接近的干扰项 \"customs\" 的意思是“海关”，指的是另一个概念，因此不能替代 \"labyrinth\"。",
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
              "SAML",
              "STI",
              "ETL",
              "HIV"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "性传播感染",
              "提取、转换和加载过程",
              "人类免疫缺陷病毒"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “安全断言标记语言” matches the English word \"SAML\", which means security assertion markup language. The closest distractor, \"STI\", means “性传播感染” and refers to a different idea, so it cannot replace \"SAML\" in this item.",
            "explanationZh": "中文释义“安全断言标记语言”对应的英语单词是 \"SAML\"，意为安全断言标记语言。最接近的干扰项 \"STI\" 的意思是“性传播感染”，指的是另一个概念，因此不能替代 \"SAML\"。",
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
              "liaise",
              "crystallize",
              "coerce",
              "operate"
            ],
            "optionsZh": [
              "在团体之间进行沟通和合作",
              "结晶",
              "通过武力或威胁说服",
              "操作"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “在团体之间进行沟通和合作” matches the English word \"liaise\", which means to communicate and cooperate between groups. The closest distractor, \"crystallize\", means “结晶” and refers to a different idea, so it cannot replace \"liaise\" in this item.",
            "explanationZh": "中文释义“在团体之间进行沟通和合作”对应的英语单词是 \"liaise\"，意为在团体之间沟通与合作。最接近的干扰项 \"crystallize\" 的意思是“结晶”，指的是另一个概念，因此不能替代 \"liaise\"。",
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
              "operate",
              "erode",
              "underestimate",
              "manage"
            ],
            "optionsZh": [
              "操作",
              "侵蚀",
              "低估",
              "管理"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “侵蚀” matches the English word \"erode\", which means to wear away gradually. The closest distractor, \"operate\", means “操作” and refers to a different idea, so it cannot replace \"erode\" in this item.",
            "explanationZh": "中文释义“侵蚀”对应的英语单词是 \"erode\"，意为逐渐磨损、侵蚀。最接近的干扰项 \"operate\" 的意思是“操作”，指的是另一个概念，因此不能替代 \"erode\"。",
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
              "blemish",
              "exclusion",
              "east",
              "deforestation"
            ],
            "optionsZh": [
              "瑕疵",
              "排斥",
              "东方",
              "森林的砍伐"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “森林的砍伐” matches the English word \"deforestation\", which means clearing of forests. The closest distractor, \"east\", means “东方” and refers to a different idea, so it cannot replace \"deforestation\" in this item.",
            "explanationZh": "中文释义“森林的砍伐”对应的英语单词是 \"deforestation\"，意为砍伐森林。最接近的干扰项 \"east\" 的意思是“东方”，指的是另一个概念，因此不能替代 \"deforestation\"。",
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
              "cap",
              "ceramics",
              "advantage",
              "spirituality"
            ],
            "optionsZh": [
              "帽子",
              "用黏土制造物品的艺术",
              "优势",
              "灵性"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “灵性” matches the English word \"spirituality\", which means the quality of being spiritual. The closest distractor, \"advantage\", means “优势” and refers to a different idea, so it cannot replace \"spirituality\" in this item.",
            "explanationZh": "中文释义“灵性”对应的英语单词是 \"spirituality\"，意为具有灵性的特质。最接近的干扰项 \"advantage\" 的意思是“优势”，指的是另一个概念，因此不能替代 \"spirituality\"。",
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
              "magnet",
              "east",
              "legend",
              "craftsman"
            ],
            "optionsZh": [
              "磁铁",
              "东方",
              "传说",
              "工匠"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “工匠” matches the English word \"craftsman\", which means a skilled worker who makes things by hand. The closest distractor, \"legend\", means “传说” and refers to a different idea, so it cannot replace \"craftsman\" in this item.",
            "explanationZh": "中文释义“工匠”对应的英语单词是 \"craftsman\"，意为手艺娴熟的工匠。最接近的干扰项 \"legend\" 的意思是“传说”，指的是另一个概念，因此不能替代 \"craftsman\"。",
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
              "archaeological",
              "intermediate",
              "embarrassed",
              "hostile"
            ],
            "optionsZh": [
              "考古学的",
              "中间的",
              "尴尬的",
              "敌对的"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “考古学的” matches the English word \"archaeological\", which means relating to archaeology. The closest distractor, \"intermediate\", means “中间的” and refers to a different idea, so it cannot replace \"archaeological\" in this item.",
            "explanationZh": "中文释义“考古学的”对应的英语单词是 \"archaeological\"，意为与考古学有关的。最接近的干扰项 \"intermediate\" 的意思是“中间的”，指的是另一个概念，因此不能替代 \"archaeological\"。",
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
              "movement",
              "buckle",
              "craftsman"
            ],
            "optionsZh": [
              "对过程的模拟",
              "运动",
              "扣环",
              "工匠"
            ],
            "correctAnswer": 0,
            "explanation": "The Chinese gloss “对过程的模拟” matches the English word \"simulation\", which means imitation of a process. The closest distractor, \"movement\", means “运动” and refers to a different idea, so it cannot replace \"simulation\" in this item.",
            "explanationZh": "中文释义“对过程的模拟”对应的英语单词是 \"simulation\"，意为对某一过程的模拟。最接近的干扰项 \"movement\" 的意思是“运动”，指的是另一个概念，因此不能替代 \"simulation\"。",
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
              "foreshadow",
              "pursue",
              "cajole",
              "compose"
            ],
            "optionsZh": [
              "预示",
              "追求",
              "哄劝",
              "作曲"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “追求” matches the English word \"pursue\", which means to follow or try to achieve something over time. The closest distractor, \"foreshadow\", means “预示” and refers to a different idea, so it cannot replace \"pursue\" in this item.",
            "explanationZh": "中文释义“追求”对应的英语单词是 \"pursue\"，意为长期追随或努力实现某事。最接近的干扰项 \"foreshadow\" 的意思是“预示”，指的是另一个概念，因此不能替代 \"pursue\"。",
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
              "student",
              "allele",
              "patience",
              "remission"
            ],
            "optionsZh": [
              "学生",
              "等位基因",
              "耐心",
              "缓解"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “等位基因” matches the English word \"allele\", which means a variant of a gene. The closest distractor, \"student\", means “学生” and refers to a different idea, so it cannot replace \"allele\" in this item.",
            "explanationZh": "中文释义“等位基因”对应的英语单词是 \"allele\"，意为基因的一种变体。最接近的干扰项 \"student\" 的意思是“学生”，指的是另一个概念，因此不能替代 \"allele\"。",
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
              "fuel",
              "fraud",
              "science",
              "tension"
            ],
            "optionsZh": [
              "燃料",
              "蓄意欺骗",
              "对物理世界的系统研究",
              "紧张"
            ],
            "correctAnswer": 1,
            "explanation": "The Chinese gloss “蓄意欺骗” matches the English word \"fraud\", which means deliberate deception. The closest distractor, \"fuel\", means “燃料” and refers to a different idea, so it cannot replace \"fraud\" in this item.",
            "explanationZh": "中文释义“蓄意欺骗”对应的英语单词是 \"fraud\"，意为蓄意的欺骗。最接近的干扰项 \"fuel\" 的意思是“燃料”，指的是另一个概念，因此不能替代 \"fraud\"。",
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
              "legend",
              "press",
              "canon",
              "sheet"
            ],
            "optionsZh": [
              "传说",
              "出版社",
              "正典",
              "薄片"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “正典” matches the English word \"canon\", which means a collection of sacred texts. The closest distractor, \"sheet\", means “薄片” and refers to a different idea, so it cannot replace \"canon\" in this item.",
            "explanationZh": "中文释义“正典”对应的英语单词是 \"canon\"，意为宗教圣典的合集。最接近的干扰项 \"sheet\" 的意思是“薄片”，指的是另一个概念，因此不能替代 \"canon\"。",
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
              "yellow",
              "mural",
              "exclusion",
              "ladder"
            ],
            "optionsZh": [
              "黄色",
              "墙上的大型绘画",
              "排斥",
              "梯子"
            ],
            "correctAnswer": 2,
            "explanation": "The Chinese gloss “排斥” matches the English word \"exclusion\", which means the act of excluding. The closest distractor, \"ladder\", means “梯子” and refers to a different idea, so it cannot replace \"exclusion\" in this item.",
            "explanationZh": "中文释义“排斥”对应的英语单词是 \"exclusion\"，意为排斥在外的行为。最接近的干扰项 \"ladder\" 的意思是“梯子”，指的是另一个概念，因此不能替代 \"exclusion\"。",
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
              "fundamental",
              "ideological",
              "fair",
              "cross-sectional"
            ],
            "optionsZh": [
              "基本的",
              "意识形态的",
              "公平的",
              "横截面的"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “横截面的” matches the English word \"cross-sectional\", which means observing data at a single point in time. The closest distractor, \"fair\", means “公平的” and refers to a different idea, so it cannot replace \"cross-sectional\" in this item.",
            "explanationZh": "中文释义“横截面的”对应的英语单词是 \"cross-sectional\"，意为在单一时间点观察数据的。最接近的干扰项 \"fair\" 的意思是“公平的”，指的是另一个概念，因此不能替代 \"cross-sectional\"。",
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
              "SAML",
              "STI",
              "SQL",
              "ETL"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "性传播感染",
              "结构化查询语言",
              "提取、转换和加载过程"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “提取、转换和加载过程” matches the English word \"ETL\", which means extract, transform, and load process. The closest distractor, \"SQL\", means “结构化查询语言” and refers to a different idea, so it cannot replace \"ETL\" in this item.",
            "explanationZh": "中文释义“提取、转换和加载过程”对应的英语单词是 \"ETL\"，意为提取、转换和加载过程。最接近的干扰项 \"SQL\" 的意思是“结构化查询语言”，指的是另一个概念，因此不能替代 \"ETL\"。",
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
              "exclusion",
              "standard",
              "allele",
              "notation"
            ],
            "optionsZh": [
              "排斥",
              "标准",
              "等位基因",
              "记谱法"
            ],
            "correctAnswer": 3,
            "explanation": "The Chinese gloss “记谱法” matches the English word \"notation\", which means a written system for music. The closest distractor, \"allele\", means “等位基因” and refers to a different idea, so it cannot replace \"notation\" in this item.",
            "explanationZh": "中文释义“记谱法”对应的英语单词是 \"notation\"，意为为音乐记谱的书面体系。最接近的干扰项 \"allele\" 的意思是“等位基因”，指的是另一个概念，因此不能替代 \"notation\"。",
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
            "questionZh": "选择 \"student\" 的最佳定义。",
            "options": [
              "To organize rules into a written system",
              "Sexually transmitted infection",
              "Twelve o'clock at night",
              "A person who is learning"
            ],
            "optionsZh": [
              "把规则整理成书面体系",
              "性传播感染",
              "夜晚十二点",
              "正在学习的人"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"student\" is \"A person who is learning.\" The closest distractor, \"Twelve o'clock at night.\" describes a different idea and does not capture what \"student\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"student\" 的最佳定义是“正在学习的人”。最接近的干扰项“夜晚十二点”描述的是另一个概念，没有准确表达 \"student\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q007",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"convenient\".",
            "questionZh": "选择 \"convenient\" 的最佳定义。",
            "options": [
              "A platform for developing software",
              "An emotional state",
              "The woman a man is married to",
              "Easy and suitable for a particular purpose"
            ],
            "optionsZh": [
              "用于开发软件的平台",
              "一种情绪状态",
              "男人与之结婚的女性",
              "方便易用、适合特定目的的"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"convenient\" is \"Easy and suitable for a particular purpose.\" The closest distractor, \"The woman a man is married to.\" describes a different idea and does not capture what \"convenient\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"convenient\" 的最佳定义是“方便易用、适合特定目的的”。最接近的干扰项“男人与之结婚的女性”描述的是另一个概念，没有准确表达 \"convenient\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q011",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fair\".",
            "questionZh": "选择 \"fair\" 的最佳定义。",
            "options": [
              "Clearing of forests",
              "The number 15",
              "Treating people equally and reasonably",
              "Very great or intense"
            ],
            "optionsZh": [
              "砍伐森林",
              "数字十五",
              "公平对待他人、合情合理的",
              "极其巨大或强烈的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"fair\" is \"Treating people equally and reasonably.\" The closest distractor, \"Very great or intense.\" describes a different idea and does not capture what \"fair\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"fair\" 的最佳定义是“公平对待他人、合情合理的”。最接近的干扰项“极其巨大或强烈的”描述的是另一个概念，没有准确表达 \"fair\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q015",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"east\".",
            "questionZh": "选择 \"east\" 的最佳定义。",
            "options": [
              "To communicate and cooperate between groups",
              "Feeling awkward or ashamed",
              "The direction where the sun rises",
              "The study of God and religion"
            ],
            "optionsZh": [
              "在团体之间沟通与合作",
              "感到尴尬或羞愧的",
              "太阳升起的方向",
              "对上帝和宗教的研究"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"east\" is \"The direction where the sun rises.\" The closest distractor, \"The study of God and religion.\" describes a different idea and does not capture what \"east\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"east\" 的最佳定义是“太阳升起的方向”。最接近的干扰项“对上帝和宗教的研究”描述的是另一个概念，没有准确表达 \"east\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q019",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"challenge\".",
            "questionZh": "选择 \"challenge\" 的最佳定义。",
            "options": [
              "Increasing at an increasingly rapid rate",
              "A reduction or disappearance of disease signs",
              "A task or situation that tests ability",
              "The quality of light that makes things look red, blue or green"
            ],
            "optionsZh": [
              "以越来越快的速度增长的",
              "疾病征兆的减轻或消失",
              "考验能力的任务或处境",
              "使物体呈现红、蓝、绿等颜色的光的属性"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"challenge\" is \"A task or situation that tests ability.\" The closest distractor, \"The quality of light that makes things look red, blue or green.\" describes a different idea and does not capture what \"challenge\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"challenge\" 的最佳定义是“考验能力的任务或处境”。最接近的干扰项“使物体呈现红、蓝、绿等颜色的光的属性”描述的是另一个概念，没有准确表达 \"challenge\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q023",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"green\".",
            "questionZh": "选择 \"green\" 的最佳定义。",
            "options": [
              "The final net financial outcome",
              "The color of grass and leaves",
              "A visual workflow management method",
              "A less serious criminal offense"
            ],
            "optionsZh": [
              "最终的净财务结果",
              "草和树叶的颜色",
              "可视化的工作流管理方法",
              "较不严重的刑事犯罪"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"green\" is \"The color of grass and leaves.\" The closest distractor, \"The final net financial outcome.\" describes a different idea and does not capture what \"green\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"green\" 的最佳定义是“草和树叶的颜色”。最接近的干扰项“最终的净财务结果”描述的是另一个概念，没有准确表达 \"green\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q027",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"boast\".",
            "questionZh": "选择 \"boast\" 的最佳定义。",
            "options": [
              "To arrange things into groups",
              "To talk proudly about oneself",
              "A level of quality that is accepted",
              "Imitation of a process"
            ],
            "optionsZh": [
              "把事物按类别整理",
              "自夸，骄傲地谈论自己",
              "被普遍认可的质量水准",
              "对某一过程的模拟"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"boast\" is \"To talk proudly about oneself.\" The closest distractor, \"To arrange things into groups.\" describes a different idea and does not capture what \"boast\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"boast\" 的最佳定义是“自夸，骄傲地谈论自己”。最接近的干扰项“把事物按类别整理”描述的是另一个概念，没有准确表达 \"boast\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q031",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"feeling\".",
            "questionZh": "选择 \"feeling\" 的最佳定义。",
            "options": [
              "An emotional state",
              "To create music",
              "To mention something as an example or source",
              "Distant and unfriendly"
            ],
            "optionsZh": [
              "一种情绪状态",
              "创作音乐",
              "把某事作为例子或来源提及",
              "疏远而冷漠的"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"feeling\" is \"An emotional state.\" The closest distractor, \"To create music.\" describes a different idea and does not capture what \"feeling\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"feeling\" 的最佳定义是“一种情绪状态”。最接近的干扰项“创作音乐”描述的是另一个概念，没有准确表达 \"feeling\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q035",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"how\".",
            "questionZh": "选择 \"how\" 的最佳定义。",
            "options": [
              "In what way",
              "To be in charge of",
              "A collection of sacred texts",
              "Twelve o'clock at night"
            ],
            "optionsZh": [
              "以何种方式",
              "负责掌管",
              "宗教圣典的合集",
              "夜晚十二点"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"how\" is \"In what way.\" The closest distractor, \"To be in charge of.\" describes a different idea and does not capture what \"how\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"how\" 的最佳定义是“以何种方式”。最接近的干扰项“负责掌管”描述的是另一个概念，没有准确表达 \"how\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q039",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"aroma\".",
            "questionZh": "选择 \"aroma\" 的最佳定义。",
            "options": [
              "A pleasant strong smell",
              "The act of abolishing",
              "Even and not rough",
              "The redesign of business processes for greater efficiency"
            ],
            "optionsZh": [
              "一种怡人而浓烈的气味",
              "废除的行为",
              "平坦而不粗糙的",
              "为提高效率而重新设计业务流程"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"aroma\" is \"A pleasant strong smell.\" The closest distractor, \"The act of abolishing.\" describes a different idea and does not capture what \"aroma\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"aroma\" 的最佳定义是“一种怡人而浓烈的气味”。最接近的干扰项“废除的行为”描述的是另一个概念，没有准确表达 \"aroma\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q043",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"colour\".",
            "questionZh": "选择 \"colour\" 的最佳定义。",
            "options": [
              "A large thin piece of cloth, paper or metal",
              "A traditional story often about historical events",
              "A printing establishment or publisher",
              "The quality of light that makes things look red, blue or green"
            ],
            "optionsZh": [
              "一大片薄的布、纸或金属",
              "常与历史事件有关的传统故事",
              "印刷出版机构，出版社",
              "使物体呈现红、蓝、绿等颜色的光的属性"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"colour\" is \"The quality of light that makes things look red, blue or green.\" The closest distractor, \"A printing establishment or publisher.\" describes a different idea and does not capture what \"colour\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"colour\" 的最佳定义是“使物体呈现红、蓝、绿等颜色的光的属性”。最接近的干扰项“印刷出版机构，出版社”描述的是另一个概念，没有准确表达 \"colour\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q047",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"patience\".",
            "questionZh": "选择 \"patience\" 的最佳定义。",
            "options": [
              "Relating to sociology",
              "To discover or notice something",
              "To hate something strongly",
              "The capacity to accept delay without anger"
            ],
            "optionsZh": [
              "与社会学有关的",
              "发现或察觉到某物",
              "强烈地憎恨某物",
              "面对延误而不发怒的忍耐力"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"patience\" is \"The capacity to accept delay without anger.\" The closest distractor, \"To hate something strongly.\" describes a different idea and does not capture what \"patience\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"patience\" 的最佳定义是“面对延误而不发怒的忍耐力”。最接近的干扰项“强烈地憎恨某物”描述的是另一个概念，没有准确表达 \"patience\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q051",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fact\".",
            "questionZh": "选择 \"fact\" 的最佳定义。",
            "options": [
              "Unfriendly and ready to argue",
              "Twelve o'clock at night",
              "Something that is true and can be checked",
              "Moving at high speed"
            ],
            "optionsZh": [
              "不友好且动辄争吵的",
              "夜晚十二点",
              "真实且可以核实的事情",
              "高速移动的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"fact\" is \"Something that is true and can be checked.\" The closest distractor, \"Moving at high speed.\" describes a different idea and does not capture what \"fact\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"fact\" 的最佳定义是“真实且可以核实的事情”。最接近的干扰项“高速移动的”描述的是另一个概念，没有准确表达 \"fact\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q055",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cap\".",
            "questionZh": "选择 \"cap\" 的最佳定义。",
            "options": [
              "Inflammation of the sinuses",
              "A less serious criminal offense",
              "A soft covering for the head, often with a short front part",
              "In what place"
            ],
            "optionsZh": [
              "鼻窦的炎症",
              "较不严重的刑事犯罪",
              "戴在头上的软帽，通常前部有短帽檐",
              "在什么地方"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"cap\" is \"A soft covering for the head, often with a short front part.\" The closest distractor, \"In what place.\" describes a different idea and does not capture what \"cap\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"cap\" 的最佳定义是“戴在头上的软帽，通常前部有短帽檐”。最接近的干扰项“在什么地方”描述的是另一个概念，没有准确表达 \"cap\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q059",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"urge\".",
            "questionZh": "选择 \"urge\" 的最佳定义。",
            "options": [
              "Simple and most important",
              "A person who established a company together with another",
              "To strongly encourage someone to act",
              "The highest or climactic point"
            ],
            "optionsZh": [
              "简单而最重要的",
              "与另一人共同创办公司的人",
              "强烈鼓励某人采取行动",
              "最高点或高潮"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"urge\" is \"To strongly encourage someone to act.\" The closest distractor, \"The highest or climactic point.\" describes a different idea and does not capture what \"urge\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"urge\" 的最佳定义是“强烈鼓励某人采取行动”。最接近的干扰项“最高点或高潮”描述的是另一个概念，没有准确表达 \"urge\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q063",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fast\".",
            "questionZh": "选择 \"fast\" 的最佳定义。",
            "options": [
              "The act of abolishing",
              "Moving at high speed",
              "A gray powder used in building",
              "Chest pain caused by reduced blood flow to the heart"
            ],
            "optionsZh": [
              "废除的行为",
              "高速移动的",
              "用于建筑的一种灰色粉末",
              "因心脏血流减少引起的胸痛"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"fast\" is \"Moving at high speed.\" The closest distractor, \"The act of abolishing.\" describes a different idea and does not capture what \"fast\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"fast\" 的最佳定义是“高速移动的”。最接近的干扰项“废除的行为”描述的是另一个概念，没有准确表达 \"fast\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q067",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sandwich\".",
            "questionZh": "选择 \"sandwich\" 的最佳定义。",
            "options": [
              "An object that produces a magnetic field",
              "Two pieces of bread with food between them",
              "The action of leading a group or organization",
              "Imitation of a process"
            ],
            "optionsZh": [
              "能产生磁场的物体",
              "两片面包中间夹着食物的食品",
              "领导一个团队或组织的行为",
              "对某一过程的模拟"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"sandwich\" is \"Two pieces of bread with food between them.\" The closest distractor, \"An object that produces a magnetic field.\" describes a different idea and does not capture what \"sandwich\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"sandwich\" 的最佳定义是“两片面包中间夹着食物的食品”。最接近的干扰项“能产生磁场的物体”描述的是另一个概念，没有准确表达 \"sandwich\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q071",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"science\".",
            "questionZh": "选择 \"science\" 的最佳定义。",
            "options": [
              "Systematic study of the physical world",
              "A set of steps used for climbing up something",
              "The middle point or part of something",
              "A small mark that spoils the appearance of something"
            ],
            "optionsZh": [
              "对物理世界的系统研究",
              "用来向上攀爬的一组踏步",
              "某物的中间点或中间部分",
              "破坏事物外观的小斑点"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"science\" is \"Systematic study of the physical world.\" The closest distractor, \"A set of steps used for climbing up something.\" describes a different idea and does not capture what \"science\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"science\" 的最佳定义是“对物理世界的系统研究”。最接近的干扰项“用来向上攀爬的一组踏步”描述的是另一个概念，没有准确表达 \"science\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q075",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"blemish\".",
            "questionZh": "选择 \"blemish\" 的最佳定义。",
            "options": [
              "A small mark that spoils the appearance of something",
              "Relating to ideology",
              "The amount of light reaching film",
              "Chest pain caused by reduced blood flow to the heart"
            ],
            "optionsZh": [
              "破坏事物外观的小斑点",
              "与意识形态有关的",
              "照射到胶片上的光量",
              "因心脏血流减少引起的胸痛"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"blemish\" is \"A small mark that spoils the appearance of something.\" The closest distractor, \"Relating to ideology.\" describes a different idea and does not capture what \"blemish\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"blemish\" 的最佳定义是“破坏事物外观的小斑点”。最接近的干扰项“与意识形态有关的”描述的是另一个概念，没有准确表达 \"blemish\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q079",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"teacher\".",
            "questionZh": "选择 \"teacher\" 的最佳定义。",
            "options": [
              "A person who teaches",
              "To communicate and cooperate between groups",
              "To subtract an amount from a total",
              "A road vehicle with an engine"
            ],
            "optionsZh": [
              "教书育人的人",
              "在团体之间沟通与合作",
              "从总数中减去一笔数额",
              "带发动机的公路车辆"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"teacher\" is \"A person who teaches.\" The closest distractor, \"To communicate and cooperate between groups.\" describes a different idea and does not capture what \"teacher\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"teacher\" 的最佳定义是“教书育人的人”。最接近的干扰项“在团体之间沟通与合作”描述的是另一个概念，没有准确表达 \"teacher\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q083",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"wife\".",
            "questionZh": "选择 \"wife\" 的最佳定义。",
            "options": [
              "A metal fastener for a belt",
              "To be alive",
              "A small bag sewn into clothing for carrying small objects",
              "The woman a man is married to"
            ],
            "optionsZh": [
              "皮带上的金属扣",
              "活着，生存",
              "缝在衣服里用来装小物件的袋子",
              "男人与之结婚的女性"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"wife\" is \"The woman a man is married to.\" The closest distractor, \"A small bag sewn into clothing for carrying small objects.\" describes a different idea and does not capture what \"wife\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"wife\" 的最佳定义是“男人与之结婚的女性”。最接近的干扰项“缝在衣服里用来装小物件的袋子”描述的是另一个概念，没有准确表达 \"wife\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q087",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"zone\".",
            "questionZh": "选择 \"zone\" 的最佳定义。",
            "options": [
              "A substance added to food or other products",
              "The act of excluding",
              "A large painting on a wall",
              "An area with a particular purpose or character"
            ],
            "optionsZh": [
              "添加到食品或其他产品中的物质",
              "排斥在外的行为",
              "画在墙上的大型绘画",
              "具有特定用途或特点的区域"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"zone\" is \"An area with a particular purpose or character.\" The closest distractor, \"A large painting on a wall.\" describes a different idea and does not capture what \"zone\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"zone\" 的最佳定义是“具有特定用途或特点的区域”。最接近的干扰项“画在墙上的大型绘画”描述的是另一个概念，没有准确表达 \"zone\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q091",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"aloof\".",
            "questionZh": "选择 \"aloof\" 的最佳定义。",
            "options": [
              "A visual workflow management method",
              "To teach or direct someone",
              "Distant and unfriendly",
              "To arrange things into groups"
            ],
            "optionsZh": [
              "可视化的工作流管理方法",
              "教导或指示某人",
              "疏远而冷漠的",
              "把事物按类别整理"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"aloof\" is \"Distant and unfriendly.\" The closest distractor, \"To arrange things into groups.\" describes a different idea and does not capture what \"aloof\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"aloof\" 的最佳定义是“疏远而冷漠的”。最接近的干扰项“把事物按类别整理”描述的是另一个概念，没有准确表达 \"aloof\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q095",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"standard\".",
            "questionZh": "选择 \"standard\" 的最佳定义。",
            "options": [
              "Extremely cold",
              "Relating to archaeology",
              "A level of quality that is accepted",
              "A reduction or disappearance of disease signs"
            ],
            "optionsZh": [
              "极其寒冷的",
              "与考古学有关的",
              "被普遍认可的质量水准",
              "疾病征兆的减轻或消失"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"standard\" is \"A level of quality that is accepted.\" The closest distractor, \"A reduction or disappearance of disease signs.\" describes a different idea and does not capture what \"standard\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"standard\" 的最佳定义是“被普遍认可的质量水准”。最接近的干扰项“疾病征兆的减轻或消失”描述的是另一个概念，没有准确表达 \"standard\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q099",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sheet\".",
            "questionZh": "选择 \"sheet\" 的最佳定义。",
            "options": [
              "Unfriendly and ready to argue",
              "Not hard to do",
              "A large thin piece of cloth, paper or metal",
              "Easy and suitable for a particular purpose"
            ],
            "optionsZh": [
              "不友好且动辄争吵的",
              "不难做到的",
              "一大片薄的布、纸或金属",
              "方便易用、适合特定目的的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"sheet\" is \"A large thin piece of cloth, paper or metal.\" The closest distractor, \"Easy and suitable for a particular purpose.\" describes a different idea and does not capture what \"sheet\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"sheet\" 的最佳定义是“一大片薄的布、纸或金属”。最接近的干扰项“方便易用、适合特定目的的”描述的是另一个概念，没有准确表达 \"sheet\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q103",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"freezing\".",
            "questionZh": "选择 \"freezing\" 的最佳定义。",
            "options": [
              "A metal fastener for a belt",
              "The place at a border where bags are checked",
              "Extremely cold",
              "Treating people equally and reasonably"
            ],
            "optionsZh": [
              "皮带上的金属扣",
              "边境上检查行李的地方",
              "极其寒冷的",
              "公平对待他人、合情合理的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"freezing\" is \"Extremely cold.\" The closest distractor, \"Treating people equally and reasonably.\" describes a different idea and does not capture what \"freezing\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"freezing\" 的最佳定义是“极其寒冷的”。最接近的干扰项“公平对待他人、合情合理的”描述的是另一个概念，没有准确表达 \"freezing\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q107",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"automat\".",
            "questionZh": "选择 \"automat\" 的最佳定义。",
            "options": [
              "A wet tropical forest",
              "To make a liquid weaker by adding water",
              "A machine that serves food or works automatically",
              "A task or situation that tests ability"
            ],
            "optionsZh": [
              "潮湿的热带森林",
              "加水使液体变淡",
              "自动供应食物或自动运作的机器",
              "考验能力的任务或处境"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"automat\" is \"A machine that serves food or works automatically.\" The closest distractor, \"A task or situation that tests ability.\" describes a different idea and does not capture what \"automat\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"automat\" 的最佳定义是“自动供应食物或自动运作的机器”。最接近的干扰项“考验能力的任务或处境”描述的是另一个概念，没有准确表达 \"automat\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q111",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sort\".",
            "questionZh": "选择 \"sort\" 的最佳定义。",
            "options": [
              "To close and open the eyes quickly",
              "The act of abolishing",
              "Deserving censure or strong disapproval",
              "To arrange things into groups"
            ],
            "optionsZh": [
              "快速闭合又睁开双眼",
              "废除的行为",
              "应受谴责或强烈反对的",
              "把事物按类别整理"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"sort\" is \"To arrange things into groups.\" The closest distractor, \"Deserving censure or strong disapproval.\" describes a different idea and does not capture what \"sort\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"sort\" 的最佳定义是“把事物按类别整理”。最接近的干扰项“应受谴责或强烈反对的”描述的是另一个概念，没有准确表达 \"sort\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q115",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"car\".",
            "questionZh": "选择 \"car\" 的最佳定义。",
            "options": [
              "To organize rules into a written system",
              "Long-lasting and recurrent",
              "A synchronization primitive",
              "A road vehicle with an engine"
            ],
            "optionsZh": [
              "把规则整理成书面体系",
              "长期持续且反复发作的",
              "一种同步原语",
              "带发动机的公路车辆"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"car\" is \"A road vehicle with an engine.\" The closest distractor, \"A synchronization primitive.\" describes a different idea and does not capture what \"car\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"car\" 的最佳定义是“带发动机的公路车辆”。最接近的干扰项“一种同步原语”描述的是另一个概念，没有准确表达 \"car\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q119",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"total\".",
            "questionZh": "选择 \"total\" 的最佳定义。",
            "options": [
              "The middle point or part of something",
              "Nervous strain, or the state of being stretched tight",
              "Extract, transform, and load process",
              "Including everything; complete"
            ],
            "optionsZh": [
              "某物的中间点或中间部分",
              "精神紧张，或绳子被拉紧的状态",
              "提取、转换和加载过程",
              "包含一切的；全部的"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"total\" is \"Including everything; complete.\" The closest distractor, \"Extract, transform, and load process.\" describes a different idea and does not capture what \"total\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"total\" 的最佳定义是“包含一切的；全部的”。最接近的干扰项“提取、转换和加载过程”描述的是另一个概念，没有准确表达 \"total\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q123",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"struggle\".",
            "questionZh": "选择 \"struggle\" 的最佳定义。",
            "options": [
              "To try hard against difficulty",
              "A written message sent to someone, usually in an envelope",
              "A wet tropical forest",
              "Extremely cold"
            ],
            "optionsZh": [
              "在困难中努力奋斗",
              "寄给某人的书面信息，通常装在信封里",
              "潮湿的热带森林",
              "极其寒冷的"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"struggle\" is \"To try hard against difficulty.\" The closest distractor, \"A written message sent to someone, usually in an envelope.\" describes a different idea and does not capture what \"struggle\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"struggle\" 的最佳定义是“在困难中努力奋斗”。最接近的干扰项“寄给某人的书面信息，通常装在信封里”描述的是另一个概念，没有准确表达 \"struggle\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q127",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"abundance\".",
            "questionZh": "选择 \"abundance\" 的最佳定义。",
            "options": [
              "A very large quantity of something",
              "To create music",
              "A printing establishment or publisher",
              "An adult female chicken"
            ],
            "optionsZh": [
              "大量的某物",
              "创作音乐",
              "印刷出版机构，出版社",
              "成年的雌性鸡"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"abundance\" is \"A very large quantity of something.\" The closest distractor, \"To create music.\" describes a different idea and does not capture what \"abundance\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"abundance\" 的最佳定义是“大量的某物”。最接近的干扰项“创作音乐”描述的是另一个概念，没有准确表达 \"abundance\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q131",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ride\".",
            "questionZh": "选择 \"ride\" 的最佳定义。",
            "options": [
              "An area with a particular purpose or character",
              "To sit on and control a vehicle",
              "Directly opposed or contrasted",
              "A small furry pet that catches mice"
            ],
            "optionsZh": [
              "具有特定用途或特点的区域",
              "坐在并操控交通工具",
              "直接对立或相反的",
              "会捉老鼠的毛茸茸的小宠物"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"ride\" is \"To sit on and control a vehicle.\" The closest distractor, \"An area with a particular purpose or character.\" describes a different idea and does not capture what \"ride\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"ride\" 的最佳定义是“坐在并操控交通工具”。最接近的干扰项“具有特定用途或特点的区域”描述的是另一个概念，没有准确表达 \"ride\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q135",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"rice\".",
            "questionZh": "选择 \"rice\" 的最佳定义。",
            "options": [
              "A reduction in size, extent, or importance",
              "A grain food eaten as a staple in many countries",
              "An old counting tool with beads on rods",
              "Something that puts you in a better position"
            ],
            "optionsZh": [
              "在大小、范围或重要性上的减少",
              "许多国家当作主食的谷物",
              "一种带珠子的古老计算工具",
              "让你处于更有利地位的事物"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"rice\" is \"A grain food eaten as a staple in many countries.\" The closest distractor, \"A reduction in size, extent, or importance.\" describes a different idea and does not capture what \"rice\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"rice\" 的最佳定义是“许多国家当作主食的谷物”。最接近的干扰项“在大小、范围或重要性上的减少”描述的是另一个概念，没有准确表达 \"rice\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q139",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"easy\".",
            "questionZh": "选择 \"easy\" 的最佳定义。",
            "options": [
              "Able to stretch and return to its original shape",
              "Not hard to do",
              "Observing data at a single point in time",
              "A small bag sewn into clothing for carrying small objects"
            ],
            "optionsZh": [
              "能伸展并恢复原状的",
              "不难做到的",
              "在单一时间点观察数据的",
              "缝在衣服里用来装小物件的袋子"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"easy\" is \"Not hard to do.\" The closest distractor, \"Able to stretch and return to its original shape.\" describes a different idea and does not capture what \"easy\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"easy\" 的最佳定义是“不难做到的”。最接近的干扰项“能伸展并恢复原状的”描述的是另一个概念，没有准确表达 \"easy\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q143",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"where\".",
            "questionZh": "选择 \"where\" 的最佳定义。",
            "options": [
              "Simple and most important",
              "A small bag sewn into clothing for carrying small objects",
              "In what place",
              "A platform for developing software"
            ],
            "optionsZh": [
              "简单而最重要的",
              "缝在衣服里用来装小物件的袋子",
              "在什么地方",
              "用于开发软件的平台"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"where\" is \"In what place.\" The closest distractor, \"A platform for developing software.\" describes a different idea and does not capture what \"where\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"where\" 的最佳定义是“在什么地方”。最接近的干扰项“用于开发软件的平台”描述的是另一个概念，没有准确表达 \"where\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q147",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"center\".",
            "questionZh": "选择 \"center\" 的最佳定义。",
            "options": [
              "The smallest unit of matter",
              "To organize rules into a written system",
              "The middle point or part of something",
              "A surgical cut"
            ],
            "optionsZh": [
              "物质的最小单位",
              "把规则整理成书面体系",
              "某物的中间点或中间部分",
              "手术造成的切口"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"center\" is \"The middle point or part of something.\" The closest distractor, \"A surgical cut.\" describes a different idea and does not capture what \"center\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"center\" 的最佳定义是“某物的中间点或中间部分”。最接近的干扰项“手术造成的切口”描述的是另一个概念，没有准确表达 \"center\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q151",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"midnight\".",
            "questionZh": "选择 \"midnight\" 的最佳定义。",
            "options": [
              "Easy and suitable for a particular purpose",
              "The quality of being spiritual",
              "Each one of a group",
              "Twelve o'clock at night"
            ],
            "optionsZh": [
              "方便易用、适合特定目的的",
              "具有灵性的特质",
              "群体中的每一个",
              "夜晚十二点"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"midnight\" is \"Twelve o'clock at night.\" The closest distractor, \"Each one of a group.\" describes a different idea and does not capture what \"midnight\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"midnight\" 的最佳定义是“夜晚十二点”。最接近的干扰项“群体中的每一个”描述的是另一个概念，没有准确表达 \"midnight\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q155",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"yellow\".",
            "questionZh": "选择 \"yellow\" 的最佳定义。",
            "options": [
              "The highest or climactic point",
              "The final net financial outcome",
              "An area of a country or the world",
              "The color of ripe bananas or lemons"
            ],
            "optionsZh": [
              "最高点或高潮",
              "最终的净财务结果",
              "国家或世界上的一个地区",
              "熟香蕉或柠檬的颜色"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"yellow\" is \"The color of ripe bananas or lemons.\" The closest distractor, \"An area of a country or the world.\" describes a different idea and does not capture what \"yellow\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"yellow\" 的最佳定义是“熟香蕉或柠檬的颜色”。最接近的干扰项“国家或世界上的一个地区”描述的是另一个概念，没有准确表达 \"yellow\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q159",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"pocket\".",
            "questionZh": "选择 \"pocket\" 的最佳定义。",
            "options": [
              "A reduction in size, extent, or importance",
              "To make a formal judgment on a disputed matter",
              "Observing data at a single point in time",
              "A small bag sewn into clothing for carrying small objects"
            ],
            "optionsZh": [
              "在大小、范围或重要性上的减少",
              "对有争议的事项作出正式裁决",
              "在单一时间点观察数据的",
              "缝在衣服里用来装小物件的袋子"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"pocket\" is \"A small bag sewn into clothing for carrying small objects.\" The closest distractor, \"Observing data at a single point in time.\" describes a different idea and does not capture what \"pocket\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"pocket\" 的最佳定义是“缝在衣服里用来装小物件的袋子”。最接近的干扰项“在单一时间点观察数据的”描述的是另一个概念，没有准确表达 \"pocket\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q163",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"angina\".",
            "questionZh": "选择 \"angina\" 的最佳定义。",
            "options": [
              "Chest pain caused by reduced blood flow to the heart",
              "The act of leaving someone or something permanently",
              "A reduction or disappearance of disease signs",
              "Safe to eat"
            ],
            "optionsZh": [
              "因心脏血流减少引起的胸痛",
              "永久离开某人或某物的行为",
              "疾病征兆的减轻或消失",
              "可以安全食用的"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"angina\" is \"Chest pain caused by reduced blood flow to the heart.\" The closest distractor, \"The act of leaving someone or something permanently.\" describes a different idea and does not capture what \"angina\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"angina\" 的最佳定义是“因心脏血流减少引起的胸痛”。最接近的干扰项“永久离开某人或某物的行为”描述的是另一个概念，没有准确表达 \"angina\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q167",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"customs\".",
            "questionZh": "选择 \"customs\" 的最佳定义。",
            "options": [
              "The place at a border where bags are checked",
              "A written system for music",
              "A grain food eaten as a staple in many countries",
              "To sit on and control a vehicle"
            ],
            "optionsZh": [
              "边境上检查行李的地方",
              "为音乐记谱的书面体系",
              "许多国家当作主食的谷物",
              "坐在并操控交通工具"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"customs\" is \"The place at a border where bags are checked.\" The closest distractor, \"A written system for music.\" describes a different idea and does not capture what \"customs\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"customs\" 的最佳定义是“边境上检查行李的地方”。最接近的干扰项“为音乐记谱的书面体系”描述的是另一个概念，没有准确表达 \"customs\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q171",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cat\".",
            "questionZh": "选择 \"cat\" 的最佳定义。",
            "options": [
              "The action of leading a group or organization",
              "A small furry pet that catches mice",
              "Simple and most important",
              "A machine that serves food or works automatically"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "会捉老鼠的毛茸茸的小宠物",
              "简单而最重要的",
              "自动供应食物或自动运作的机器"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"cat\" is \"A small furry pet that catches mice.\" The closest distractor, \"The action of leading a group or organization.\" describes a different idea and does not capture what \"cat\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"cat\" 的最佳定义是“会捉老鼠的毛茸茸的小宠物”。最接近的干扰项“领导一个团队或组织的行为”描述的是另一个概念，没有准确表达 \"cat\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q175",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"buckle\".",
            "questionZh": "选择 \"buckle\" 的最佳定义。",
            "options": [
              "A less serious criminal offense",
              "A metal fastener for a belt",
              "Directly opposed or contrasted",
              "Relating to ideology"
            ],
            "optionsZh": [
              "较不严重的刑事犯罪",
              "皮带上的金属扣",
              "直接对立或相反的",
              "与意识形态有关的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"buckle\" is \"A metal fastener for a belt.\" The closest distractor, \"A less serious criminal offense.\" describes a different idea and does not capture what \"buckle\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"buckle\" 的最佳定义是“皮带上的金属扣”。最接近的干扰项“较不严重的刑事犯罪”描述的是另一个概念，没有准确表达 \"buckle\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q179",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"additive\".",
            "questionZh": "选择 \"additive\" 的最佳定义。",
            "options": [
              "Something that is true and can be checked",
              "A substance added to food or other products",
              "Sexually transmitted infection",
              "Moving at high speed"
            ],
            "optionsZh": [
              "真实且可以核实的事情",
              "添加到食品或其他产品中的物质",
              "性传播感染",
              "高速移动的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"additive\" is \"A substance added to food or other products.\" The closest distractor, \"Something that is true and can be checked.\" describes a different idea and does not capture what \"additive\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"additive\" 的最佳定义是“添加到食品或其他产品中的物质”。最接近的干扰项“真实且可以核实的事情”描述的是另一个概念，没有准确表达 \"additive\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q183",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"question\".",
            "questionZh": "选择 \"question\" 的最佳定义。",
            "options": [
              "To persuade someone using flattery or gentle pressure",
              "To hate something strongly",
              "A sentence or phrase asked to get information or an answer",
              "To communicate and cooperate between groups"
            ],
            "optionsZh": [
              "用奉承或温和的压力劝说某人",
              "强烈地憎恨某物",
              "为获取信息或答案而提出的句子或短语",
              "在团体之间沟通与合作"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"question\" is \"A sentence or phrase asked to get information or an answer.\" The closest distractor, \"To communicate and cooperate between groups.\" describes a different idea and does not capture what \"question\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"question\" 的最佳定义是“为获取信息或答案而提出的句子或短语”。最接近的干扰项“在团体之间沟通与合作”描述的是另一个概念，没有准确表达 \"question\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q187",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"overseas\".",
            "questionZh": "选择 \"overseas\" 的最佳定义。",
            "options": [
              "Distant and unfriendly",
              "The place at a border where bags are checked",
              "In or from another country",
              "A wet tropical forest"
            ],
            "optionsZh": [
              "疏远而冷漠的",
              "边境上检查行李的地方",
              "在另一国家或来自另一国家的",
              "潮湿的热带森林"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"overseas\" is \"In or from another country.\" The closest distractor, \"A wet tropical forest.\" describes a different idea and does not capture what \"overseas\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"overseas\" 的最佳定义是“在另一国家或来自另一国家的”。最接近的干扰项“潮湿的热带森林”描述的是另一个概念，没有准确表达 \"overseas\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q191",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"instruct\".",
            "questionZh": "选择 \"instruct\" 的最佳定义。",
            "options": [
              "The act of abolishing",
              "A pleasant strong smell",
              "A written system for music",
              "To teach or direct someone"
            ],
            "optionsZh": [
              "废除的行为",
              "一种怡人而浓烈的气味",
              "为音乐记谱的书面体系",
              "教导或指示某人"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"instruct\" is \"To teach or direct someone.\" The closest distractor, \"A written system for music.\" describes a different idea and does not capture what \"instruct\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"instruct\" 的最佳定义是“教导或指示某人”。最接近的干扰项“为音乐记谱的书面体系”描述的是另一个概念，没有准确表达 \"instruct\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q195",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"blink\".",
            "questionZh": "选择 \"blink\" 的最佳定义。",
            "options": [
              "To mention something as an example or source",
              "A substance added to food or other products",
              "The woman a man is married to",
              "To close and open the eyes quickly"
            ],
            "optionsZh": [
              "把某事作为例子或来源提及",
              "添加到食品或其他产品中的物质",
              "男人与之结婚的女性",
              "快速闭合又睁开双眼"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"blink\" is \"To close and open the eyes quickly.\" The closest distractor, \"The woman a man is married to.\" describes a different idea and does not capture what \"blink\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"blink\" 的最佳定义是“快速闭合又睁开双眼”。最接近的干扰项“男人与之结婚的女性”描述的是另一个概念，没有准确表达 \"blink\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q199",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fifteen\".",
            "questionZh": "选择 \"fifteen\" 的最佳定义。",
            "options": [
              "To make a liquid weaker by adding water",
              "Directly opposed or contrasted",
              "To organize rules into a written system",
              "The number 15"
            ],
            "optionsZh": [
              "加水使液体变淡",
              "直接对立或相反的",
              "把规则整理成书面体系",
              "数字十五"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"fifteen\" is \"The number 15.\" The closest distractor, \"To organize rules into a written system.\" describes a different idea and does not capture what \"fifteen\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"fifteen\" 的最佳定义是“数字十五”。最接近的干扰项“把规则整理成书面体系”描述的是另一个概念，没有准确表达 \"fifteen\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q203",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"tension\".",
            "questionZh": "选择 \"tension\" 的最佳定义。",
            "options": [
              "To subtract an amount from a total",
              "Nervous strain, or the state of being stretched tight",
              "A less serious criminal offense",
              "Including everything; complete"
            ],
            "optionsZh": [
              "从总数中减去一笔数额",
              "精神紧张，或绳子被拉紧的状态",
              "较不严重的刑事犯罪",
              "包含一切的；全部的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"tension\" is \"Nervous strain, or the state of being stretched tight.\" The closest distractor, \"To subtract an amount from a total.\" describes a different idea and does not capture what \"tension\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"tension\" 的最佳定义是“精神紧张，或绳子被拉紧的状态”。最接近的干扰项“从总数中减去一笔数额”描述的是另一个概念，没有准确表达 \"tension\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q207",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"live\".",
            "questionZh": "选择 \"live\" 的最佳定义。",
            "options": [
              "Systematic study of the physical world",
              "To be alive",
              "A section of a legal document",
              "Having a lot of space inside"
            ],
            "optionsZh": [
              "对物理世界的系统研究",
              "活着，生存",
              "法律文件中的一个条款",
              "内部空间很大的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"live\" is \"To be alive.\" The closest distractor, \"Systematic study of the physical world.\" describes a different idea and does not capture what \"live\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"live\" 的最佳定义是“活着，生存”。最接近的干扰项“对物理世界的系统研究”描述的是另一个概念，没有准确表达 \"live\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q210",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"wild\".",
            "questionZh": "选择 \"wild\" 的最佳定义。",
            "options": [
              "To persuade by force or threats",
              "Living in nature, not tame",
              "To organize rules into a written system",
              "Simple and most important"
            ],
            "optionsZh": [
              "通过武力或威胁说服",
              "生活在自然界、未经驯化的",
              "把规则整理成书面体系",
              "简单而最重要的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"wild\" is \"Living in nature, not tame.\" The closest distractor, \"To persuade by force or threats.\" describes a different idea and does not capture what \"wild\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"wild\" 的最佳定义是“生活在自然界、未经驯化的”。最接近的干扰项“通过武力或威胁说服”描述的是另一个概念，没有准确表达 \"wild\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q214",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"amazed\".",
            "questionZh": "选择 \"amazed\" 的最佳定义。",
            "options": [
              "A surgical cut",
              "Greatly surprised or impressed",
              "To wear away gradually",
              "Clearing of forests"
            ],
            "optionsZh": [
              "手术造成的切口",
              "非常惊讶或赞叹的",
              "逐渐磨损、侵蚀",
              "砍伐森林"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"amazed\" is \"Greatly surprised or impressed.\" The closest distractor, \"A surgical cut.\" describes a different idea and does not capture what \"amazed\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"amazed\" 的最佳定义是“非常惊讶或赞叹的”。最接近的干扰项“手术造成的切口”描述的是另一个概念，没有准确表达 \"amazed\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q218",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"advantage\".",
            "questionZh": "选择 \"advantage\" 的最佳定义。",
            "options": [
              "Imitation of a process",
              "Something that puts you in a better position",
              "To talk proudly about oneself",
              "A machine that serves food or works automatically"
            ],
            "optionsZh": [
              "对某一过程的模拟",
              "让你处于更有利地位的事物",
              "自夸，骄傲地谈论自己",
              "自动供应食物或自动运作的机器"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"advantage\" is \"Something that puts you in a better position.\" The closest distractor, \"Imitation of a process.\" describes a different idea and does not capture what \"advantage\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"advantage\" 的最佳定义是“让你处于更有利地位的事物”。最接近的干扰项“对某一过程的模拟”描述的是另一个概念，没有准确表达 \"advantage\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q222",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"abandonment\".",
            "questionZh": "选择 \"abandonment\" 的最佳定义。",
            "options": [
              "A platform for developing software",
              "The process of manufacturing goods in large quantities",
              "The act of leaving someone or something permanently",
              "Relating to ideology"
            ],
            "optionsZh": [
              "用于开发软件的平台",
              "大批量制造商品的过程",
              "永久离开某人或某物的行为",
              "与意识形态有关的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"abandonment\" is \"The act of leaving someone or something permanently.\" The closest distractor, \"Relating to ideology.\" describes a different idea and does not capture what \"abandonment\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"abandonment\" 的最佳定义是“永久离开某人或某物的行为”。最接近的干扰项“与意识形态有关的”描述的是另一个概念，没有准确表达 \"abandonment\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q226",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"hen\".",
            "questionZh": "选择 \"hen\" 的最佳定义。",
            "options": [
              "The study of God and religion",
              "An old counting tool with beads on rods",
              "An adult female chicken",
              "The capacity to accept delay without anger"
            ],
            "optionsZh": [
              "对上帝和宗教的研究",
              "一种带珠子的古老计算工具",
              "成年的雌性鸡",
              "面对延误而不发怒的忍耐力"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"hen\" is \"An adult female chicken.\" The closest distractor, \"The capacity to accept delay without anger.\" describes a different idea and does not capture what \"hen\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"hen\" 的最佳定义是“成年的雌性鸡”。最接近的干扰项“面对延误而不发怒的忍耐力”描述的是另一个概念，没有准确表达 \"hen\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q230",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"embarrassed\".",
            "questionZh": "选择 \"embarrassed\" 的最佳定义。",
            "options": [
              "The action of leading a group or organization",
              "Relating to archaeology",
              "Security assertion markup language",
              "Feeling awkward or ashamed"
            ],
            "optionsZh": [
              "领导一个团队或组织的行为",
              "与考古学有关的",
              "安全断言标记语言",
              "感到尴尬或羞愧的"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"embarrassed\" is \"Feeling awkward or ashamed.\" The closest distractor, \"Security assertion markup language.\" describes a different idea and does not capture what \"embarrassed\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"embarrassed\" 的最佳定义是“感到尴尬或羞愧的”。最接近的干扰项“安全断言标记语言”描述的是另一个概念，没有准确表达 \"embarrassed\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q234",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"every\".",
            "questionZh": "选择 \"every\" 的最佳定义。",
            "options": [
              "Nervous strain, or the state of being stretched tight",
              "A person who teaches",
              "An area of a country or the world",
              "Each one of a group"
            ],
            "optionsZh": [
              "精神紧张，或绳子被拉紧的状态",
              "教书育人的人",
              "国家或世界上的一个地区",
              "群体中的每一个"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"every\" is \"Each one of a group.\" The closest distractor, \"An area of a country or the world.\" describes a different idea and does not capture what \"every\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"every\" 的最佳定义是“群体中的每一个”。最接近的干扰项“国家或世界上的一个地区”描述的是另一个概念，没有准确表达 \"every\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q238",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"letter\".",
            "questionZh": "选择 \"letter\" 的最佳定义。",
            "options": [
              "To be in charge of",
              "Treating people equally and reasonably",
              "Nervous strain, or the state of being stretched tight",
              "A written message sent to someone, usually in an envelope"
            ],
            "optionsZh": [
              "负责掌管",
              "公平对待他人、合情合理的",
              "精神紧张，或绳子被拉紧的状态",
              "寄给某人的书面信息，通常装在信封里"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"letter\" is \"A written message sent to someone, usually in an envelope.\" The closest distractor, \"Nervous strain, or the state of being stretched tight.\" describes a different idea and does not capture what \"letter\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"letter\" 的最佳定义是“寄给某人的书面信息，通常装在信封里”。最接近的干扰项“精神紧张，或绳子被拉紧的状态”描述的是另一个概念，没有准确表达 \"letter\" 的含义，因此其余选项可以排除。",
            "difficulty": "easy",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q242",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"vein\".",
            "questionZh": "选择 \"vein\" 的最佳定义。",
            "options": [
              "A blood vessel carrying blood to the heart",
              "Treating people equally and reasonably",
              "Moving at high speed",
              "Nervous strain, or the state of being stretched tight"
            ],
            "optionsZh": [
              "把血液送回心脏的血管",
              "公平对待他人、合情合理的",
              "高速移动的",
              "精神紧张，或绳子被拉紧的状态"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"vein\" is \"A blood vessel carrying blood to the heart.\" The closest distractor, \"Treating people equally and reasonably.\" describes a different idea and does not capture what \"vein\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"vein\" 的最佳定义是“把血液送回心脏的血管”。最接近的干扰项“公平对待他人、合情合理的”描述的是另一个概念，没有准确表达 \"vein\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q246",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"magnet\".",
            "questionZh": "选择 \"magnet\" 的最佳定义。",
            "options": [
              "An object that produces a magnetic field",
              "To create music",
              "Inflammation of the sinuses",
              "Systematic study of the physical world"
            ],
            "optionsZh": [
              "能产生磁场的物体",
              "创作音乐",
              "鼻窦的炎症",
              "对物理世界的系统研究"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"magnet\" is \"An object that produces a magnetic field.\" The closest distractor, \"To create music.\" describes a different idea and does not capture what \"magnet\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"magnet\" 的最佳定义是“能产生磁场的物体”。最接近的干扰项“创作音乐”描述的是另一个概念，没有准确表达 \"magnet\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q250",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ladder\".",
            "questionZh": "选择 \"ladder\" 的最佳定义。",
            "options": [
              "Greatly surprised or impressed",
              "A set of steps used for climbing up something",
              "Two pieces of bread with food between them",
              "Observing data at a single point in time"
            ],
            "optionsZh": [
              "非常惊讶或赞叹的",
              "用来向上攀爬的一组踏步",
              "两片面包中间夹着食物的食品",
              "在单一时间点观察数据的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"ladder\" is \"A set of steps used for climbing up something.\" The closest distractor, \"Greatly surprised or impressed.\" describes a different idea and does not capture what \"ladder\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"ladder\" 的最佳定义是“用来向上攀爬的一组踏步”。最接近的干扰项“非常惊讶或赞叹的”描述的是另一个概念，没有准确表达 \"ladder\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q254",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"primitive\".",
            "questionZh": "选择 \"primitive\" 的最佳定义。",
            "options": [
              "To form crystals",
              "Relating to early times",
              "In or from another country",
              "A wet tropical forest"
            ],
            "optionsZh": [
              "形成晶体",
              "与早期时代有关的",
              "在另一国家或来自另一国家的",
              "潮湿的热带森林"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"primitive\" is \"Relating to early times.\" The closest distractor, \"To form crystals.\" describes a different idea and does not capture what \"primitive\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"primitive\" 的最佳定义是“与早期时代有关的”。最接近的干扰项“形成晶体”描述的是另一个概念，没有准确表达 \"primitive\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q258",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"production\".",
            "questionZh": "选择 \"production\" 的最佳定义。",
            "options": [
              "Very great or intense",
              "The process of manufacturing goods in large quantities",
              "The redesign of business processes for greater efficiency",
              "Deserving censure or strong disapproval"
            ],
            "optionsZh": [
              "极其巨大或强烈的",
              "大批量制造商品的过程",
              "为提高效率而重新设计业务流程",
              "应受谴责或强烈反对的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"production\" is \"The process of manufacturing goods in large quantities.\" The closest distractor, \"Very great or intense.\" describes a different idea and does not capture what \"production\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"production\" 的最佳定义是“大批量制造商品的过程”。最接近的干扰项“极其巨大或强烈的”描述的是另一个概念，没有准确表达 \"production\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q262",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"malaria\".",
            "questionZh": "选择 \"malaria\" 的最佳定义。",
            "options": [
              "Living in nature, not tame",
              "The woman a man is married to",
              "Parasitic infection transmitted by mosquitoes",
              "The capacity to accept delay without anger"
            ],
            "optionsZh": [
              "生活在自然界、未经驯化的",
              "男人与之结婚的女性",
              "由蚊子传播的寄生虫感染",
              "面对延误而不发怒的忍耐力"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"malaria\" is \"Parasitic infection transmitted by mosquitoes.\" The closest distractor, \"The capacity to accept delay without anger.\" describes a different idea and does not capture what \"malaria\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"malaria\" 的最佳定义是“由蚊子传播的寄生虫感染”。最接近的干扰项“面对延误而不发怒的忍耐力”描述的是另一个概念，没有准确表达 \"malaria\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q266",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"foreshadow\".",
            "questionZh": "选择 \"foreshadow\" 的最佳定义。",
            "options": [
              "To strongly encourage someone to act",
              "Directly opposed or contrasted",
              "To be a warning or indication of future events",
              "A surgical cut"
            ],
            "optionsZh": [
              "强烈鼓励某人采取行动",
              "直接对立或相反的",
              "预示未来事件即将发生的迹象",
              "手术造成的切口"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"foreshadow\" is \"To be a warning or indication of future events.\" The closest distractor, \"A surgical cut.\" describes a different idea and does not capture what \"foreshadow\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"foreshadow\" 的最佳定义是“预示未来事件即将发生的迹象”。最接近的干扰项“手术造成的切口”描述的是另一个概念，没有准确表达 \"foreshadow\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q269",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"consultancy\".",
            "questionZh": "选择 \"consultancy\" 的最佳定义。",
            "options": [
              "Imitation of a process",
              "Treating people equally and reasonably",
              "A firm providing expert advice in a particular field",
              "Including everything; complete"
            ],
            "optionsZh": [
              "对某一过程的模拟",
              "公平对待他人、合情合理的",
              "在特定领域提供专家建议的公司",
              "包含一切的；全部的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"consultancy\" is \"A firm providing expert advice in a particular field.\" The closest distractor, \"Treating people equally and reasonably.\" describes a different idea and does not capture what \"consultancy\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"consultancy\" 的最佳定义是“在特定领域提供专家建议的公司”。最接近的干扰项“公平对待他人、合情合理的”描述的是另一个概念，没有准确表达 \"consultancy\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q273",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"HIV\".",
            "questionZh": "选择 \"HIV\" 的最佳定义。",
            "options": [
              "Human immunodeficiency virus",
              "To communicate and cooperate between groups",
              "An adult female chicken",
              "The act of excluding"
            ],
            "optionsZh": [
              "人类免疫缺陷病毒",
              "在团体之间沟通与合作",
              "成年的雌性鸡",
              "排斥在外的行为"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"HIV\" is \"Human immunodeficiency virus.\" The closest distractor, \"To communicate and cooperate between groups.\" describes a different idea and does not capture what \"HIV\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"HIV\" 的最佳定义是“人类免疫缺陷病毒”。最接近的干扰项“在团体之间沟通与合作”描述的是另一个概念，没有准确表达 \"HIV\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q277",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"intermediate\".",
            "questionZh": "选择 \"intermediate\" 的最佳定义。",
            "options": [
              "Coming between two stages",
              "Each one of a group",
              "A synchronization primitive",
              "To persuade someone using flattery or gentle pressure"
            ],
            "optionsZh": [
              "介于两个阶段之间的",
              "群体中的每一个",
              "一种同步原语",
              "用奉承或温和的压力劝说某人"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"intermediate\" is \"Coming between two stages.\" The closest distractor, \"Each one of a group.\" describes a different idea and does not capture what \"intermediate\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"intermediate\" 的最佳定义是“介于两个阶段之间的”。最接近的干扰项“群体中的每一个”描述的是另一个概念，没有准确表达 \"intermediate\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q281",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"SQL\".",
            "questionZh": "选择 \"SQL\" 的最佳定义。",
            "options": [
              "An old counting tool with beads on rods",
              "A material burned to produce heat or power",
              "Relating to sociology",
              "Structured query language"
            ],
            "optionsZh": [
              "一种带珠子的古老计算工具",
              "燃烧以产生热量或动力的材料",
              "与社会学有关的",
              "结构化查询语言"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"SQL\" is \"Structured query language.\" The closest distractor, \"Relating to sociology.\" describes a different idea and does not capture what \"SQL\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"SQL\" 的最佳定义是“结构化查询语言”。最接近的干扰项“与社会学有关的”描述的是另一个概念，没有准确表达 \"SQL\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q285",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"co-founder\".",
            "questionZh": "选择 \"co-founder\" 的最佳定义。",
            "options": [
              "Imitation of a process",
              "A large painting on a wall",
              "An area with a particular purpose or character",
              "A person who established a company together with another"
            ],
            "optionsZh": [
              "对某一过程的模拟",
              "画在墙上的大型绘画",
              "具有特定用途或特点的区域",
              "与另一人共同创办公司的人"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"co-founder\" is \"A person who established a company together with another.\" The closest distractor, \"An area with a particular purpose or character.\" describes a different idea and does not capture what \"co-founder\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"co-founder\" 的最佳定义是“与另一人共同创办公司的人”。最接近的干扰项“具有特定用途或特点的区域”描述的是另一个概念，没有准确表达 \"co-founder\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q289",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"capacious\".",
            "questionZh": "选择 \"capacious\" 的最佳定义。",
            "options": [
              "The direction where the sun rises",
              "A platform for developing software",
              "Forming a necessary base or core",
              "Having a lot of space inside"
            ],
            "optionsZh": [
              "太阳升起的方向",
              "用于开发软件的平台",
              "构成必要基础的，根本的",
              "内部空间很大的"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"capacious\" is \"Having a lot of space inside.\" The closest distractor, \"Forming a necessary base or core.\" describes a different idea and does not capture what \"capacious\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"capacious\" 的最佳定义是“内部空间很大的”。最接近的干扰项“构成必要基础的，根本的”描述的是另一个概念，没有准确表达 \"capacious\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q293",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"deduct\".",
            "questionZh": "选择 \"deduct\" 的最佳定义。",
            "options": [
              "Security assertion markup language",
              "To hate something strongly",
              "To subtract an amount from a total",
              "To make a formal judgment on a disputed matter"
            ],
            "optionsZh": [
              "安全断言标记语言",
              "强烈地憎恨某物",
              "从总数中减去一笔数额",
              "对有争议的事项作出正式裁决"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"deduct\" is \"To subtract an amount from a total.\" The closest distractor, \"To make a formal judgment on a disputed matter.\" describes a different idea and does not capture what \"deduct\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"deduct\" 的最佳定义是“从总数中减去一笔数额”。最接近的干扰项“对有争议的事项作出正式裁决”描述的是另一个概念，没有准确表达 \"deduct\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q296",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"smooth\".",
            "questionZh": "选择 \"smooth\" 的最佳定义。",
            "options": [
              "The final net financial outcome",
              "Nervous strain, or the state of being stretched tight",
              "To teach or direct someone",
              "Even and not rough"
            ],
            "optionsZh": [
              "最终的净财务结果",
              "精神紧张，或绳子被拉紧的状态",
              "教导或指示某人",
              "平坦而不粗糙的"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"smooth\" is \"Even and not rough.\" The closest distractor, \"To teach or direct someone.\" describes a different idea and does not capture what \"smooth\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"smooth\" 的最佳定义是“平坦而不粗糙的”。最接近的干扰项“教导或指示某人”描述的是另一个概念，没有准确表达 \"smooth\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q300",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"atherosclerosis\".",
            "questionZh": "选择 \"atherosclerosis\" 的最佳定义。",
            "options": [
              "Able to stretch and return to its original shape",
              "An adult female chicken",
              "Relating to early times",
              "Hardening of arteries from plaque buildup"
            ],
            "optionsZh": [
              "能伸展并恢复原状的",
              "成年的雌性鸡",
              "与早期时代有关的",
              "因斑块堆积而导致的动脉硬化"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"atherosclerosis\" is \"Hardening of arteries from plaque buildup.\" The closest distractor, \"Relating to early times.\" describes a different idea and does not capture what \"atherosclerosis\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"atherosclerosis\" 的最佳定义是“因斑块堆积而导致的动脉硬化”。最接近的干扰项“与早期时代有关的”描述的是另一个概念，没有准确表达 \"atherosclerosis\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q304",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"misdemeanor\".",
            "questionZh": "选择 \"misdemeanor\" 的最佳定义。",
            "options": [
              "To organize rules into a written system",
              "An old counting tool with beads on rods",
              "A large painting on a wall",
              "A less serious criminal offense"
            ],
            "optionsZh": [
              "把规则整理成书面体系",
              "一种带珠子的古老计算工具",
              "画在墙上的大型绘画",
              "较不严重的刑事犯罪"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"misdemeanor\" is \"A less serious criminal offense.\" The closest distractor, \"A large painting on a wall.\" describes a different idea and does not capture what \"misdemeanor\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"misdemeanor\" 的最佳定义是“较不严重的刑事犯罪”。最接近的干扰项“画在墙上的大型绘画”描述的是另一个概念，没有准确表达 \"misdemeanor\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q308",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"throne\".",
            "questionZh": "选择 \"throne\" 的最佳定义。",
            "options": [
              "A task or situation that tests ability",
              "The number 15",
              "A large painting on a wall",
              "A royal seat"
            ],
            "optionsZh": [
              "考验能力的任务或处境",
              "数字十五",
              "画在墙上的大型绘画",
              "国王或女王的座椅，王位"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"throne\" is \"A royal seat.\" The closest distractor, \"A large painting on a wall.\" describes a different idea and does not capture what \"throne\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"throne\" 的最佳定义是“国王或女王的座椅，王位”。最接近的干扰项“画在墙上的大型绘画”描述的是另一个概念，没有准确表达 \"throne\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q312",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"mural\".",
            "questionZh": "选择 \"mural\" 的最佳定义。",
            "options": [
              "In or from another country",
              "To discover or notice something",
              "A large painting on a wall",
              "Chest pain caused by reduced blood flow to the heart"
            ],
            "optionsZh": [
              "在另一国家或来自另一国家的",
              "发现或察觉到某物",
              "画在墙上的大型绘画",
              "因心脏血流减少引起的胸痛"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"mural\" is \"A large painting on a wall.\" The closest distractor, \"Chest pain caused by reduced blood flow to the heart.\" describes a different idea and does not capture what \"mural\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"mural\" 的最佳定义是“画在墙上的大型绘画”。最接近的干扰项“因心脏血流减少引起的胸痛”描述的是另一个概念，没有准确表达 \"mural\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q316",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cement\".",
            "questionZh": "选择 \"cement\" 的最佳定义。",
            "options": [
              "In what way",
              "Obstruction of a blood vessel by a clot",
              "A gray powder used in building",
              "Increasing at an increasingly rapid rate"
            ],
            "optionsZh": [
              "以何种方式",
              "血栓阻塞血管",
              "用于建筑的一种灰色粉末",
              "以越来越快的速度增长的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"cement\" is \"A gray powder used in building.\" The closest distractor, \"Increasing at an increasingly rapid rate.\" describes a different idea and does not capture what \"cement\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"cement\" 的最佳定义是“用于建筑的一种灰色粉末”。最接近的干扰项“以越来越快的速度增长的”描述的是另一个概念，没有准确表达 \"cement\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q320",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"adjudicate\".",
            "questionZh": "选择 \"adjudicate\" 的最佳定义。",
            "options": [
              "Extremely cold",
              "To make a formal judgment on a disputed matter",
              "To be a warning or indication of future events",
              "To organize rules into a written system"
            ],
            "optionsZh": [
              "极其寒冷的",
              "对有争议的事项作出正式裁决",
              "预示未来事件即将发生的迹象",
              "把规则整理成书面体系"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"adjudicate\" is \"To make a formal judgment on a disputed matter.\" The closest distractor, \"Extremely cold.\" describes a different idea and does not capture what \"adjudicate\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"adjudicate\" 的最佳定义是“对有争议的事项作出正式裁决”。最接近的干扰项“极其寒冷的”描述的是另一个概念，没有准确表达 \"adjudicate\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q323",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cite\".",
            "questionZh": "选择 \"cite\" 的最佳定义。",
            "options": [
              "A blood vessel carrying blood to the heart",
              "To teach or direct someone",
              "To mention something as an example or source",
              "The act of excluding"
            ],
            "optionsZh": [
              "把血液送回心脏的血管",
              "教导或指示某人",
              "把某事作为例子或来源提及",
              "排斥在外的行为"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"cite\" is \"To mention something as an example or source.\" The closest distractor, \"The act of excluding.\" describes a different idea and does not capture what \"cite\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"cite\" 的最佳定义是“把某事作为例子或来源提及”。最接近的干扰项“排斥在外的行为”描述的是另一个概念，没有准确表达 \"cite\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q326",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"clause\".",
            "questionZh": "选择 \"clause\" 的最佳定义。",
            "options": [
              "A sentence or phrase asked to get information or an answer",
              "An area with a particular purpose or character",
              "A variant of a gene",
              "A section of a legal document"
            ],
            "optionsZh": [
              "为获取信息或答案而提出的句子或短语",
              "具有特定用途或特点的区域",
              "基因的一种变体",
              "法律文件中的一个条款"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"clause\" is \"A section of a legal document.\" The closest distractor, \"A variant of a gene.\" describes a different idea and does not capture what \"clause\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"clause\" 的最佳定义是“法律文件中的一个条款”。最接近的干扰项“基因的一种变体”描述的是另一个概念，没有准确表达 \"clause\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q330",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"leadership\".",
            "questionZh": "选择 \"leadership\" 的最佳定义。",
            "options": [
              "Human immunodeficiency virus",
              "Distant and unfriendly",
              "The action of leading a group or organization",
              "In what way"
            ],
            "optionsZh": [
              "人类免疫缺陷病毒",
              "疏远而冷漠的",
              "领导一个团队或组织的行为",
              "以何种方式"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"leadership\" is \"The action of leading a group or organization.\" The closest distractor, \"In what way.\" describes a different idea and does not capture what \"leadership\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"leadership\" 的最佳定义是“领导一个团队或组织的行为”。最接近的干扰项“以何种方式”描述的是另一个概念，没有准确表达 \"leadership\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q334",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"press\".",
            "questionZh": "选择 \"press\" 的最佳定义。",
            "options": [
              "To hate something strongly",
              "To subtract an amount from a total",
              "A printing establishment or publisher",
              "To discover or notice something"
            ],
            "optionsZh": [
              "强烈地憎恨某物",
              "从总数中减去一笔数额",
              "印刷出版机构，出版社",
              "发现或察觉到某物"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"press\" is \"A printing establishment or publisher.\" The closest distractor, \"To discover or notice something.\" describes a different idea and does not capture what \"press\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"press\" 的最佳定义是“印刷出版机构，出版社”。最接近的干扰项“发现或察觉到某物”描述的是另一个概念，没有准确表达 \"press\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q338",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"legend\".",
            "questionZh": "选择 \"legend\" 的最佳定义。",
            "options": [
              "Simple and most important",
              "Two pieces of bread with food between them",
              "A traditional story often about historical events",
              "A substance added to food or other products"
            ],
            "optionsZh": [
              "简单而最重要的",
              "两片面包中间夹着食物的食品",
              "常与历史事件有关的传统故事",
              "添加到食品或其他产品中的物质"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"legend\" is \"A traditional story often about historical events.\" The closest distractor, \"A substance added to food or other products.\" describes a different idea and does not capture what \"legend\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"legend\" 的最佳定义是“常与历史事件有关的传统故事”。最接近的干扰项“添加到食品或其他产品中的物质”描述的是另一个概念，没有准确表达 \"legend\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q342",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"diminution\".",
            "questionZh": "选择 \"diminution\" 的最佳定义。",
            "options": [
              "Endurance of pain without complaint",
              "A reduction in size, extent, or importance",
              "A synchronization primitive",
              "The direction where the sun rises"
            ],
            "optionsZh": [
              "忍受痛苦而不抱怨",
              "在大小、范围或重要性上的减少",
              "一种同步原语",
              "太阳升起的方向"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"diminution\" is \"A reduction in size, extent, or importance.\" The closest distractor, \"Endurance of pain without complaint.\" describes a different idea and does not capture what \"diminution\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"diminution\" 的最佳定义是“在大小、范围或重要性上的减少”。最接近的干扰项“忍受痛苦而不抱怨”描述的是另一个概念，没有准确表达 \"diminution\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q346",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"culmination\".",
            "questionZh": "选择 \"culmination\" 的最佳定义。",
            "options": [
              "Safe to eat",
              "The highest or climactic point",
              "A road vehicle with an engine",
              "To be a warning or indication of future events"
            ],
            "optionsZh": [
              "可以安全食用的",
              "最高点或高潮",
              "带发动机的公路车辆",
              "预示未来事件即将发生的迹象"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"culmination\" is \"The highest or climactic point.\" The closest distractor, \"Safe to eat.\" describes a different idea and does not capture what \"culmination\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"culmination\" 的最佳定义是“最高点或高潮”。最接近的干扰项“可以安全食用的”描述的是另一个概念，没有准确表达 \"culmination\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q350",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"foundation\".",
            "questionZh": "选择 \"foundation\" 的最佳定义。",
            "options": [
              "The base on which something is built",
              "An adult female chicken",
              "To make a formal judgment on a disputed matter",
              "Directly opposed or contrasted"
            ],
            "optionsZh": [
              "建筑物所依托的基座，基础",
              "成年的雌性鸡",
              "对有争议的事项作出正式裁决",
              "直接对立或相反的"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"foundation\" is \"The base on which something is built.\" The closest distractor, \"An adult female chicken.\" describes a different idea and does not capture what \"foundation\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"foundation\" 的最佳定义是“建筑物所依托的基座，基础”。最接近的干扰项“成年的雌性鸡”描述的是另一个概念，没有准确表达 \"foundation\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q354",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"operate\".",
            "questionZh": "选择 \"operate\" 的最佳定义。",
            "options": [
              "To control the functioning of a machine",
              "The final net financial outcome",
              "Two pieces of bread with food between them",
              "Each one of a group"
            ],
            "optionsZh": [
              "操控机器的运转",
              "最终的净财务结果",
              "两片面包中间夹着食物的食品",
              "群体中的每一个"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"operate\" is \"To control the functioning of a machine.\" The closest distractor, \"The final net financial outcome.\" describes a different idea and does not capture what \"operate\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"operate\" 的最佳定义是“操控机器的运转”。最接近的干扰项“最终的净财务结果”描述的是另一个概念，没有准确表达 \"operate\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q358",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"dilute\".",
            "questionZh": "选择 \"dilute\" 的最佳定义。",
            "options": [
              "To make a liquid weaker by adding water",
              "A person who teaches",
              "To talk proudly about oneself",
              "In or from another country"
            ],
            "optionsZh": [
              "加水使液体变淡",
              "教书育人的人",
              "自夸，骄傲地谈论自己",
              "在另一国家或来自另一国家的"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"dilute\" is \"To make a liquid weaker by adding water.\" The closest distractor, \"A person who teaches.\" describes a different idea and does not capture what \"dilute\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"dilute\" 的最佳定义是“加水使液体变淡”。最接近的干扰项“教书育人的人”描述的是另一个概念，没有准确表达 \"dilute\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q362",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"elastic\".",
            "questionZh": "选择 \"elastic\" 的最佳定义。",
            "options": [
              "To be a warning or indication of future events",
              "The process of manufacturing goods in large quantities",
              "Easy and suitable for a particular purpose",
              "Able to stretch and return to its original shape"
            ],
            "optionsZh": [
              "预示未来事件即将发生的迹象",
              "大批量制造商品的过程",
              "方便易用、适合特定目的的",
              "能伸展并恢复原状的"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"elastic\" is \"Able to stretch and return to its original shape.\" The closest distractor, \"Easy and suitable for a particular purpose.\" describes a different idea and does not capture what \"elastic\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"elastic\" 的最佳定义是“能伸展并恢复原状的”。最接近的干扰项“方便易用、适合特定目的的”描述的是另一个概念，没有准确表达 \"elastic\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q366",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fundamental\".",
            "questionZh": "选择 \"fundamental\" 的最佳定义。",
            "options": [
              "A large thin piece of cloth, paper or metal",
              "Twelve o'clock at night",
              "The process of manufacturing goods in large quantities",
              "Forming a necessary base or core"
            ],
            "optionsZh": [
              "一大片薄的布、纸或金属",
              "夜晚十二点",
              "大批量制造商品的过程",
              "构成必要基础的，根本的"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"fundamental\" is \"Forming a necessary base or core.\" The closest distractor, \"The process of manufacturing goods in large quantities.\" describes a different idea and does not capture what \"fundamental\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"fundamental\" 的最佳定义是“构成必要基础的，根本的”。最接近的干扰项“大批量制造商品的过程”描述的是另一个概念，没有准确表达 \"fundamental\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q370",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cajole\".",
            "questionZh": "选择 \"cajole\" 的最佳定义。",
            "options": [
              "In or from another country",
              "A very large quantity of something",
              "To persuade someone using flattery or gentle pressure",
              "A sentence or phrase asked to get information or an answer"
            ],
            "optionsZh": [
              "在另一国家或来自另一国家的",
              "大量的某物",
              "用奉承或温和的压力劝说某人",
              "为获取信息或答案而提出的句子或短语"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"cajole\" is \"To persuade someone using flattery or gentle pressure.\" The closest distractor, \"A sentence or phrase asked to get information or an answer.\" describes a different idea and does not capture what \"cajole\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"cajole\" 的最佳定义是“用奉承或温和的压力劝说某人”。最接近的干扰项“为获取信息或答案而提出的句子或短语”描述的是另一个概念，没有准确表达 \"cajole\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q373",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"underestimate\".",
            "questionZh": "选择 \"underestimate\" 的最佳定义。",
            "options": [
              "The capacity to accept delay without anger",
              "To guess too low a value for something",
              "To teach or direct someone",
              "To talk proudly about oneself"
            ],
            "optionsZh": [
              "面对延误而不发怒的忍耐力",
              "对某事的数值估计过低",
              "教导或指示某人",
              "自夸，骄傲地谈论自己"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"underestimate\" is \"To guess too low a value for something.\" The closest distractor, \"The capacity to accept delay without anger.\" describes a different idea and does not capture what \"underestimate\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"underestimate\" 的最佳定义是“对某事的数值估计过低”。最接近的干扰项“面对延误而不发怒的忍耐力”描述的是另一个概念，没有准确表达 \"underestimate\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q377",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"region\".",
            "questionZh": "选择 \"region\" 的最佳定义。",
            "options": [
              "The color of grass and leaves",
              "An area of a country or the world",
              "A small bag sewn into clothing for carrying small objects",
              "Forming a necessary base or core"
            ],
            "optionsZh": [
              "草和树叶的颜色",
              "国家或世界上的一个地区",
              "缝在衣服里用来装小物件的袋子",
              "构成必要基础的，根本的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"region\" is \"An area of a country or the world.\" The closest distractor, \"The color of grass and leaves.\" describes a different idea and does not capture what \"region\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"region\" 的最佳定义是“国家或世界上的一个地区”。最接近的干扰项“草和树叶的颜色”描述的是另一个概念，没有准确表达 \"region\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q381",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"antithetical\".",
            "questionZh": "选择 \"antithetical\" 的最佳定义。",
            "options": [
              "A material burned to produce heat or power",
              "Safe to eat",
              "Directly opposed or contrasted",
              "The quality of being spiritual"
            ],
            "optionsZh": [
              "燃烧以产生热量或动力的材料",
              "可以安全食用的",
              "直接对立或相反的",
              "具有灵性的特质"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"antithetical\" is \"Directly opposed or contrasted.\" The closest distractor, \"The quality of being spiritual.\" describes a different idea and does not capture what \"antithetical\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"antithetical\" 的最佳定义是“直接对立或相反的”。最接近的干扰项“具有灵性的特质”描述的是另一个概念，没有准确表达 \"antithetical\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q385",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"reprehensible\".",
            "questionZh": "选择 \"reprehensible\" 的最佳定义。",
            "options": [
              "Inflammation of the sinuses",
              "Relating to early times",
              "Deserving censure or strong disapproval",
              "The act of excluding"
            ],
            "optionsZh": [
              "鼻窦的炎症",
              "与早期时代有关的",
              "应受谴责或强烈反对的",
              "排斥在外的行为"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"reprehensible\" is \"Deserving censure or strong disapproval.\" The closest distractor, \"The act of excluding.\" describes a different idea and does not capture what \"reprehensible\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"reprehensible\" 的最佳定义是“应受谴责或强烈反对的”。最接近的干扰项“排斥在外的行为”描述的是另一个概念，没有准确表达 \"reprehensible\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q389",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"atom\".",
            "questionZh": "选择 \"atom\" 的最佳定义。",
            "options": [
              "An old counting tool with beads on rods",
              "A person or company that pays workers for their labor",
              "The smallest unit of matter",
              "A small mark that spoils the appearance of something"
            ],
            "optionsZh": [
              "一种带珠子的古老计算工具",
              "为工人劳动支付报酬的人或公司",
              "物质的最小单位",
              "破坏事物外观的小斑点"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"atom\" is \"The smallest unit of matter.\" The closest distractor, \"A small mark that spoils the appearance of something.\" describes a different idea and does not capture what \"atom\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"atom\" 的最佳定义是“物质的最小单位”。最接近的干扰项“破坏事物外观的小斑点”描述的是另一个概念，没有准确表达 \"atom\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q392",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"resemble\".",
            "questionZh": "选择 \"resemble\" 的最佳定义。",
            "options": [
              "Structured query language",
              "Living in nature, not tame",
              "To look like someone or something",
              "The quality of being spiritual"
            ],
            "optionsZh": [
              "结构化查询语言",
              "生活在自然界、未经驯化的",
              "看起来像某人或某物",
              "具有灵性的特质"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"resemble\" is \"To look like someone or something.\" The closest distractor, \"The quality of being spiritual.\" describes a different idea and does not capture what \"resemble\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"resemble\" 的最佳定义是“看起来像某人或某物”。最接近的干扰项“具有灵性的特质”描述的是另一个概念，没有准确表达 \"resemble\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q395",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"manage\".",
            "questionZh": "选择 \"manage\" 的最佳定义。",
            "options": [
              "Unfriendly and ready to argue",
              "To be in charge of",
              "Able to stretch and return to its original shape",
              "A blood vessel carrying blood to the heart"
            ],
            "optionsZh": [
              "不友好且动辄争吵的",
              "负责掌管",
              "能伸展并恢复原状的",
              "把血液送回心脏的血管"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"manage\" is \"To be in charge of.\" The closest distractor, \"Unfriendly and ready to argue.\" describes a different idea and does not capture what \"manage\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"manage\" 的最佳定义是“负责掌管”。最接近的干扰项“不友好且动辄争吵的”描述的是另一个概念，没有准确表达 \"manage\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q398",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"semaphore\".",
            "questionZh": "选择 \"semaphore\" 的最佳定义。",
            "options": [
              "A synchronization primitive",
              "To be a warning or indication of future events",
              "To persuade someone using flattery or gentle pressure",
              "An emotional state"
            ],
            "optionsZh": [
              "一种同步原语",
              "预示未来事件即将发生的迹象",
              "用奉承或温和的压力劝说某人",
              "一种情绪状态"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"semaphore\" is \"A synchronization primitive.\" The closest distractor, \"To be a warning or indication of future events.\" describes a different idea and does not capture what \"semaphore\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"semaphore\" 的最佳定义是“一种同步原语”。最接近的干扰项“预示未来事件即将发生的迹象”描述的是另一个概念，没有准确表达 \"semaphore\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q401",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sinusitis\".",
            "questionZh": "选择 \"sinusitis\" 的最佳定义。",
            "options": [
              "To be a warning or indication of future events",
              "Inflammation of the sinuses",
              "To form crystals",
              "Not hard to do"
            ],
            "optionsZh": [
              "预示未来事件即将发生的迹象",
              "鼻窦的炎症",
              "形成晶体",
              "不难做到的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"sinusitis\" is \"Inflammation of the sinuses.\" The closest distractor, \"To be a warning or indication of future events.\" describes a different idea and does not capture what \"sinusitis\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"sinusitis\" 的最佳定义是“鼻窦的炎症”。最接近的干扰项“预示未来事件即将发生的迹象”描述的是另一个概念，没有准确表达 \"sinusitis\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q405",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"bottom-line\".",
            "questionZh": "选择 \"bottom-line\" 的最佳定义。",
            "options": [
              "The color of ripe bananas or lemons",
              "The final net financial outcome",
              "To make a liquid weaker by adding water",
              "A small furry pet that catches mice"
            ],
            "optionsZh": [
              "熟香蕉或柠檬的颜色",
              "最终的净财务结果",
              "加水使液体变淡",
              "会捉老鼠的毛茸茸的小宠物"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"bottom-line\" is \"The final net financial outcome.\" The closest distractor, \"The color of ripe bananas or lemons.\" describes a different idea and does not capture what \"bottom-line\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"bottom-line\" 的最佳定义是“最终的净财务结果”。最接近的干扰项“熟香蕉或柠檬的颜色”描述的是另一个概念，没有准确表达 \"bottom-line\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q409",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"overwhelming\".",
            "questionZh": "选择 \"overwhelming\" 的最佳定义。",
            "options": [
              "A small furry pet that catches mice",
              "Very great or intense",
              "Relating to archaeology",
              "Forming a necessary base or core"
            ],
            "optionsZh": [
              "会捉老鼠的毛茸茸的小宠物",
              "极其巨大或强烈的",
              "与考古学有关的",
              "构成必要基础的，根本的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"overwhelming\" is \"Very great or intense.\" The closest distractor, \"A small furry pet that catches mice.\" describes a different idea and does not capture what \"overwhelming\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"overwhelming\" 的最佳定义是“极其巨大或强烈的”。最接近的干扰项“会捉老鼠的毛茸茸的小宠物”描述的是另一个概念，没有准确表达 \"overwhelming\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q413",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"remission\".",
            "questionZh": "选择 \"remission\" 的最佳定义。",
            "options": [
              "A reduction or disappearance of disease signs",
              "In what place",
              "To make a formal judgment on a disputed matter",
              "Easy and suitable for a particular purpose"
            ],
            "optionsZh": [
              "疾病征兆的减轻或消失",
              "在什么地方",
              "对有争议的事项作出正式裁决",
              "方便易用、适合特定目的的"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"remission\" is \"A reduction or disappearance of disease signs.\" The closest distractor, \"In what place.\" describes a different idea and does not capture what \"remission\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"remission\" 的最佳定义是“疾病征兆的减轻或消失”。最接近的干扰项“在什么地方”描述的是另一个概念，没有准确表达 \"remission\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q417",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cartographer\".",
            "questionZh": "选择 \"cartographer\" 的最佳定义。",
            "options": [
              "A person who makes maps",
              "An object that produces a magnetic field",
              "Safe to eat",
              "Clearing of forests"
            ],
            "optionsZh": [
              "绘制地图的人",
              "能产生磁场的物体",
              "可以安全食用的",
              "砍伐森林"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"cartographer\" is \"A person who makes maps.\" The closest distractor, \"An object that produces a magnetic field.\" describes a different idea and does not capture what \"cartographer\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"cartographer\" 的最佳定义是“绘制地图的人”。最接近的干扰项“能产生磁场的物体”描述的是另一个概念，没有准确表达 \"cartographer\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q421",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"employer\".",
            "questionZh": "选择 \"employer\" 的最佳定义。",
            "options": [
              "A blood vessel carrying blood to the heart",
              "To make a formal judgment on a disputed matter",
              "Including everything; complete",
              "A person or company that pays workers for their labor"
            ],
            "optionsZh": [
              "把血液送回心脏的血管",
              "对有争议的事项作出正式裁决",
              "包含一切的；全部的",
              "为工人劳动支付报酬的人或公司"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"employer\" is \"A person or company that pays workers for their labor.\" The closest distractor, \"Including everything; complete.\" describes a different idea and does not capture what \"employer\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"employer\" 的最佳定义是“为工人劳动支付报酬的人或公司”。最接近的干扰项“包含一切的；全部的”描述的是另一个概念，没有准确表达 \"employer\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q425",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"embolism\".",
            "questionZh": "选择 \"embolism\" 的最佳定义。",
            "options": [
              "Treating people equally and reasonably",
              "To strongly encourage someone to act",
              "Each one of a group",
              "Obstruction of a blood vessel by a clot"
            ],
            "optionsZh": [
              "公平对待他人、合情合理的",
              "强烈鼓励某人采取行动",
              "群体中的每一个",
              "血栓阻塞血管"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"embolism\" is \"Obstruction of a blood vessel by a clot.\" The closest distractor, \"Each one of a group.\" describes a different idea and does not capture what \"embolism\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"embolism\" 的最佳定义是“血栓阻塞血管”。最接近的干扰项“群体中的每一个”描述的是另一个概念，没有准确表达 \"embolism\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q429",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"rainforest\".",
            "questionZh": "选择 \"rainforest\" 的最佳定义。",
            "options": [
              "A visual workflow management method",
              "Security assertion markup language",
              "The color of ripe bananas or lemons",
              "A wet tropical forest"
            ],
            "optionsZh": [
              "可视化的工作流管理方法",
              "安全断言标记语言",
              "熟香蕉或柠檬的颜色",
              "潮湿的热带森林"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"rainforest\" is \"A wet tropical forest.\" The closest distractor, \"The color of ripe bananas or lemons.\" describes a different idea and does not capture what \"rainforest\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"rainforest\" 的最佳定义是“潮湿的热带森林”。最接近的干扰项“熟香蕉或柠檬的颜色”描述的是另一个概念，没有准确表达 \"rainforest\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q432",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"chronic\".",
            "questionZh": "选择 \"chronic\" 的最佳定义。",
            "options": [
              "Relating to sociology",
              "Observing data at a single point in time",
              "Hardening of arteries from plaque buildup",
              "Long-lasting and recurrent"
            ],
            "optionsZh": [
              "与社会学有关的",
              "在单一时间点观察数据的",
              "因斑块堆积而导致的动脉硬化",
              "长期持续且反复发作的"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"chronic\" is \"Long-lasting and recurrent.\" The closest distractor, \"Hardening of arteries from plaque buildup.\" describes a different idea and does not capture what \"chronic\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"chronic\" 的最佳定义是“长期持续且反复发作的”。最接近的干扰项“因斑块堆积而导致的动脉硬化”描述的是另一个概念，没有准确表达 \"chronic\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q436",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ceramics\".",
            "questionZh": "选择 \"ceramics\" 的最佳定义。",
            "options": [
              "Able to stretch and return to its original shape",
              "To sit on and control a vehicle",
              "The direction where the sun rises",
              "The art of making objects from clay"
            ],
            "optionsZh": [
              "能伸展并恢复原状的",
              "坐在并操控交通工具",
              "太阳升起的方向",
              "用黏土制作器物的艺术"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"ceramics\" is \"The art of making objects from clay.\" The closest distractor, \"The direction where the sun rises.\" describes a different idea and does not capture what \"ceramics\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"ceramics\" 的最佳定义是“用黏土制作器物的艺术”。最接近的干扰项“太阳升起的方向”描述的是另一个概念，没有准确表达 \"ceramics\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q440",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"basic\".",
            "questionZh": "选择 \"basic\" 的最佳定义。",
            "options": [
              "Simple and most important",
              "Systematic study of the physical world",
              "A synchronization primitive",
              "Living in nature, not tame"
            ],
            "optionsZh": [
              "简单而最重要的",
              "对物理世界的系统研究",
              "一种同步原语",
              "生活在自然界、未经驯化的"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"basic\" is \"Simple and most important.\" The closest distractor, \"Systematic study of the physical world.\" describes a different idea and does not capture what \"basic\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"basic\" 的最佳定义是“简单而最重要的”。最接近的干扰项“对物理世界的系统研究”描述的是另一个概念，没有准确表达 \"basic\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q444",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"edible\".",
            "questionZh": "选择 \"edible\" 的最佳定义。",
            "options": [
              "Safe to eat",
              "Extremely cold",
              "To create music",
              "The art of making objects from clay"
            ],
            "optionsZh": [
              "可以安全食用的",
              "极其寒冷的",
              "创作音乐",
              "用黏土制作器物的艺术"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"edible\" is \"Safe to eat.\" The closest distractor, \"Extremely cold.\" describes a different idea and does not capture what \"edible\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"edible\" 的最佳定义是“可以安全食用的”。最接近的干扰项“极其寒冷的”描述的是另一个概念，没有准确表达 \"edible\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q448",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"movement\".",
            "questionZh": "选择 \"movement\" 的最佳定义。",
            "options": [
              "A group working for change",
              "To form crystals",
              "A person who makes maps",
              "The capacity to accept delay without anger"
            ],
            "optionsZh": [
              "为推动变革而组成的群体，运动",
              "形成晶体",
              "绘制地图的人",
              "面对延误而不发怒的忍耐力"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"movement\" is \"A group working for change.\" The closest distractor, \"To form crystals.\" describes a different idea and does not capture what \"movement\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"movement\" 的最佳定义是“为推动变革而组成的群体，运动”。最接近的干扰项“形成晶体”描述的是另一个概念，没有准确表达 \"movement\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q452",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"framework\".",
            "questionZh": "选择 \"framework\" 的最佳定义。",
            "options": [
              "A surgical cut",
              "A platform for developing software",
              "To discover or notice something",
              "To hate something strongly"
            ],
            "optionsZh": [
              "手术造成的切口",
              "用于开发软件的平台",
              "发现或察觉到某物",
              "强烈地憎恨某物"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"framework\" is \"A platform for developing software.\" The closest distractor, \"A surgical cut.\" describes a different idea and does not capture what \"framework\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"framework\" 的最佳定义是“用于开发软件的平台”。最接近的干扰项“手术造成的切口”描述的是另一个概念，没有准确表达 \"framework\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q456",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fuel\".",
            "questionZh": "选择 \"fuel\" 的最佳定义。",
            "options": [
              "A variant of a gene",
              "A material burned to produce heat or power",
              "A reduction in size, extent, or importance",
              "To persuade by force or threats"
            ],
            "optionsZh": [
              "基因的一种变体",
              "燃烧以产生热量或动力的材料",
              "在大小、范围或重要性上的减少",
              "通过武力或威胁说服"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"fuel\" is \"A material burned to produce heat or power.\" The closest distractor, \"A variant of a gene.\" describes a different idea and does not capture what \"fuel\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"fuel\" 的最佳定义是“燃烧以产生热量或动力的材料”。最接近的干扰项“基因的一种变体”描述的是另一个概念，没有准确表达 \"fuel\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q460",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"exponential\".",
            "questionZh": "选择 \"exponential\" 的最佳定义。",
            "options": [
              "The study of God and religion",
              "Deliberate deception",
              "Increasing at an increasingly rapid rate",
              "Extremely cold"
            ],
            "optionsZh": [
              "对上帝和宗教的研究",
              "蓄意的欺骗",
              "以越来越快的速度增长的",
              "极其寒冷的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"exponential\" is \"Increasing at an increasingly rapid rate.\" The closest distractor, \"Extremely cold.\" describes a different idea and does not capture what \"exponential\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"exponential\" 的最佳定义是“以越来越快的速度增长的”。最接近的干扰项“极其寒冷的”描述的是另一个概念，没有准确表达 \"exponential\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q464",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"coerce\".",
            "questionZh": "选择 \"coerce\" 的最佳定义。",
            "options": [
              "Imitation of a process",
              "Something that puts you in a better position",
              "To persuade by force or threats",
              "An object that produces a magnetic field"
            ],
            "optionsZh": [
              "对某一过程的模拟",
              "让你处于更有利地位的事物",
              "通过武力或威胁说服",
              "能产生磁场的物体"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"coerce\" is \"To persuade by force or threats.\" The closest distractor, \"An object that produces a magnetic field.\" describes a different idea and does not capture what \"coerce\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"coerce\" 的最佳定义是“通过武力或威胁说服”。最接近的干扰项“能产生磁场的物体”描述的是另一个概念，没有准确表达 \"coerce\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q468",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"incision\".",
            "questionZh": "选择 \"incision\" 的最佳定义。",
            "options": [
              "The redesign of business processes for greater efficiency",
              "A blood vessel carrying blood to the heart",
              "A surgical cut",
              "The color of grass and leaves"
            ],
            "optionsZh": [
              "为提高效率而重新设计业务流程",
              "把血液送回心脏的血管",
              "手术造成的切口",
              "草和树叶的颜色"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"incision\" is \"A surgical cut.\" The closest distractor, \"The color of grass and leaves.\" describes a different idea and does not capture what \"incision\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"incision\" 的最佳定义是“手术造成的切口”。最接近的干扰项“草和树叶的颜色”描述的是另一个概念，没有准确表达 \"incision\" 的含义，因此其余选项可以排除。",
            "difficulty": "medium",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q472",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"STI\".",
            "questionZh": "选择 \"STI\" 的最佳定义。",
            "options": [
              "Having a lot of space inside",
              "Relating to ideology",
              "A complicated maze of paths",
              "Sexually transmitted infection"
            ],
            "optionsZh": [
              "内部空间很大的",
              "与意识形态有关的",
              "错综复杂的迷宫路径",
              "性传播感染"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"STI\" is \"Sexually transmitted infection.\" The closest distractor, \"A complicated maze of paths.\" describes a different idea and does not capture what \"STI\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"STI\" 的最佳定义是“性传播感染”。最接近的干扰项“错综复杂的迷宫路径”描述的是另一个概念，没有准确表达 \"STI\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q475",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ideological\".",
            "questionZh": "选择 \"ideological\" 的最佳定义。",
            "options": [
              "Relating to ideology",
              "In or from another country",
              "Inflammation of the sinuses",
              "To wear away gradually"
            ],
            "optionsZh": [
              "与意识形态有关的",
              "在另一国家或来自另一国家的",
              "鼻窦的炎症",
              "逐渐磨损、侵蚀"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"ideological\" is \"Relating to ideology.\" The closest distractor, \"In or from another country.\" describes a different idea and does not capture what \"ideological\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"ideological\" 的最佳定义是“与意识形态有关的”。最接近的干扰项“在另一国家或来自另一国家的”描述的是另一个概念，没有准确表达 \"ideological\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q479",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"Kanban\".",
            "questionZh": "选择 \"Kanban\" 的最佳定义。",
            "options": [
              "A visual workflow management method",
              "A person or company that pays workers for their labor",
              "To mention something as an example or source",
              "An area of a country or the world"
            ],
            "optionsZh": [
              "可视化的工作流管理方法",
              "为工人劳动支付报酬的人或公司",
              "把某事作为例子或来源提及",
              "国家或世界上的一个地区"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"Kanban\" is \"A visual workflow management method.\" The closest distractor, \"A person or company that pays workers for their labor.\" describes a different idea and does not capture what \"Kanban\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"Kanban\" 的最佳定义是“可视化的工作流管理方法”。最接近的干扰项“为工人劳动支付报酬的人或公司”描述的是另一个概念，没有准确表达 \"Kanban\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q483",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"codify\".",
            "questionZh": "选择 \"codify\" 的最佳定义。",
            "options": [
              "A material burned to produce heat or power",
              "To try hard against difficulty",
              "A metal fastener for a belt",
              "To organize rules into a written system"
            ],
            "optionsZh": [
              "燃烧以产生热量或动力的材料",
              "在困难中努力奋斗",
              "皮带上的金属扣",
              "把规则整理成书面体系"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"codify\" is \"To organize rules into a written system.\" The closest distractor, \"A metal fastener for a belt.\" describes a different idea and does not capture what \"codify\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"codify\" 的最佳定义是“把规则整理成书面体系”。最接近的干扰项“皮带上的金属扣”描述的是另一个概念，没有准确表达 \"codify\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q487",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"folklore\".",
            "questionZh": "选择 \"folklore\" 的最佳定义。",
            "options": [
              "The quality of being spiritual",
              "Coming between two stages",
              "Relating to sociology",
              "Traditional beliefs and stories"
            ],
            "optionsZh": [
              "具有灵性的特质",
              "介于两个阶段之间的",
              "与社会学有关的",
              "传统的信仰和故事"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"folklore\" is \"Traditional beliefs and stories.\" The closest distractor, \"Relating to sociology.\" describes a different idea and does not capture what \"folklore\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"folklore\" 的最佳定义是“传统的信仰和故事”。最接近的干扰项“与社会学有关的”描述的是另一个概念，没有准确表达 \"folklore\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q491",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"sociological\".",
            "questionZh": "选择 \"sociological\" 的最佳定义。",
            "options": [
              "The color of grass and leaves",
              "Sexually transmitted infection",
              "Relating to sociology",
              "Long-lasting and recurrent"
            ],
            "optionsZh": [
              "草和树叶的颜色",
              "性传播感染",
              "与社会学有关的",
              "长期持续且反复发作的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"sociological\" is \"Relating to sociology.\" The closest distractor, \"Long-lasting and recurrent.\" describes a different idea and does not capture what \"sociological\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"sociological\" 的最佳定义是“与社会学有关的”。最接近的干扰项“长期持续且反复发作的”描述的是另一个概念，没有准确表达 \"sociological\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q495",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"detect\".",
            "questionZh": "选择 \"detect\" 的最佳定义。",
            "options": [
              "To subtract an amount from a total",
              "A printing establishment or publisher",
              "To discover or notice something",
              "A synchronization primitive"
            ],
            "optionsZh": [
              "从总数中减去一笔数额",
              "印刷出版机构，出版社",
              "发现或察觉到某物",
              "一种同步原语"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"detect\" is \"To discover or notice something.\" The closest distractor, \"A synchronization primitive.\" describes a different idea and does not capture what \"detect\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"detect\" 的最佳定义是“发现或察觉到某物”。最接近的干扰项“一种同步原语”描述的是另一个概念，没有准确表达 \"detect\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q499",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"abolition\".",
            "questionZh": "选择 \"abolition\" 的最佳定义。",
            "options": [
              "Inflammation of the sinuses",
              "To arrange things into groups",
              "The act of abolishing",
              "Directly opposed or contrasted"
            ],
            "optionsZh": [
              "鼻窦的炎症",
              "把事物按类别整理",
              "废除的行为",
              "直接对立或相反的"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"abolition\" is \"The act of abolishing.\" The closest distractor, \"Directly opposed or contrasted.\" describes a different idea and does not capture what \"abolition\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"abolition\" 的最佳定义是“废除的行为”。最接近的干扰项“直接对立或相反的”描述的是另一个概念，没有准确表达 \"abolition\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q503",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"hostile\".",
            "questionZh": "选择 \"hostile\" 的最佳定义。",
            "options": [
              "To sit on and control a vehicle",
              "To arrange things into groups",
              "Unfriendly and ready to argue",
              "The color of grass and leaves"
            ],
            "optionsZh": [
              "坐在并操控交通工具",
              "把事物按类别整理",
              "不友好且动辄争吵的",
              "草和树叶的颜色"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"hostile\" is \"Unfriendly and ready to argue.\" The closest distractor, \"The color of grass and leaves.\" describes a different idea and does not capture what \"hostile\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"hostile\" 的最佳定义是“不友好且动辄争吵的”。最接近的干扰项“草和树叶的颜色”描述的是另一个概念，没有准确表达 \"hostile\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q507",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"compose\".",
            "questionZh": "选择 \"compose\" 的最佳定义。",
            "options": [
              "A grain food eaten as a staple in many countries",
              "A pleasant strong smell",
              "To create music",
              "To sit on and control a vehicle"
            ],
            "optionsZh": [
              "许多国家当作主食的谷物",
              "一种怡人而浓烈的气味",
              "创作音乐",
              "坐在并操控交通工具"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"compose\" is \"To create music.\" The closest distractor, \"To sit on and control a vehicle.\" describes a different idea and does not capture what \"compose\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"compose\" 的最佳定义是“创作音乐”。最接近的干扰项“坐在并操控交通工具”描述的是另一个概念，没有准确表达 \"compose\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q511",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"detest\".",
            "questionZh": "选择 \"detest\" 的最佳定义。",
            "options": [
              "To subtract an amount from a total",
              "Clearing of forests",
              "Two pieces of bread with food between them",
              "To hate something strongly"
            ],
            "optionsZh": [
              "从总数中减去一笔数额",
              "砍伐森林",
              "两片面包中间夹着食物的食品",
              "强烈地憎恨某物"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"detest\" is \"To hate something strongly.\" The closest distractor, \"Two pieces of bread with food between them.\" describes a different idea and does not capture what \"detest\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"detest\" 的最佳定义是“强烈地憎恨某物”。最接近的干扰项“两片面包中间夹着食物的食品”描述的是另一个概念，没有准确表达 \"detest\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q515",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"crystallize\".",
            "questionZh": "选择 \"crystallize\" 的最佳定义。",
            "options": [
              "To look like someone or something",
              "Having a lot of space inside",
              "The act of leaving someone or something permanently",
              "To form crystals"
            ],
            "optionsZh": [
              "看起来像某人或某物",
              "内部空间很大的",
              "永久离开某人或某物的行为",
              "形成晶体"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"crystallize\" is \"To form crystals.\" The closest distractor, \"The act of leaving someone or something permanently.\" describes a different idea and does not capture what \"crystallize\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"crystallize\" 的最佳定义是“形成晶体”。最接近的干扰项“永久离开某人或某物的行为”描述的是另一个概念，没有准确表达 \"crystallize\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q518",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"abacus\".",
            "questionZh": "选择 \"abacus\" 的最佳定义。",
            "options": [
              "A written system for music",
              "A firm providing expert advice in a particular field",
              "An old counting tool with beads on rods",
              "A printing establishment or publisher"
            ],
            "optionsZh": [
              "为音乐记谱的书面体系",
              "在特定领域提供专家建议的公司",
              "一种带珠子的古老计算工具",
              "印刷出版机构，出版社"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"abacus\" is \"An old counting tool with beads on rods.\" The closest distractor, \"A printing establishment or publisher.\" describes a different idea and does not capture what \"abacus\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"abacus\" 的最佳定义是“一种带珠子的古老计算工具”。最接近的干扰项“印刷出版机构，出版社”描述的是另一个概念，没有准确表达 \"abacus\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q522",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"stoicism\".",
            "questionZh": "选择 \"stoicism\" 的最佳定义。",
            "options": [
              "A traditional story often about historical events",
              "Endurance of pain without complaint",
              "An old counting tool with beads on rods",
              "A pleasant strong smell"
            ],
            "optionsZh": [
              "常与历史事件有关的传统故事",
              "忍受痛苦而不抱怨",
              "一种带珠子的古老计算工具",
              "一种怡人而浓烈的气味"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"stoicism\" is \"Endurance of pain without complaint.\" The closest distractor, \"A traditional story often about historical events.\" describes a different idea and does not capture what \"stoicism\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"stoicism\" 的最佳定义是“忍受痛苦而不抱怨”。最接近的干扰项“常与历史事件有关的传统故事”描述的是另一个概念，没有准确表达 \"stoicism\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q526",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"theology\".",
            "questionZh": "选择 \"theology\" 的最佳定义。",
            "options": [
              "A variant of a gene",
              "The study of God and religion",
              "Feeling awkward or ashamed",
              "An object that produces a magnetic field"
            ],
            "optionsZh": [
              "基因的一种变体",
              "对上帝和宗教的研究",
              "感到尴尬或羞愧的",
              "能产生磁场的物体"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"theology\" is \"The study of God and religion.\" The closest distractor, \"A variant of a gene.\" describes a different idea and does not capture what \"theology\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"theology\" 的最佳定义是“对上帝和宗教的研究”。最接近的干扰项“基因的一种变体”描述的是另一个概念，没有准确表达 \"theology\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q530",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"reengineering\".",
            "questionZh": "选择 \"reengineering\" 的最佳定义。",
            "options": [
              "The redesign of business processes for greater efficiency",
              "To sit on and control a vehicle",
              "A person who makes maps",
              "The act of abolishing"
            ],
            "optionsZh": [
              "为提高效率而重新设计业务流程",
              "坐在并操控交通工具",
              "绘制地图的人",
              "废除的行为"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"reengineering\" is \"The redesign of business processes for greater efficiency.\" The closest distractor, \"To sit on and control a vehicle.\" describes a different idea and does not capture what \"reengineering\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"reengineering\" 的最佳定义是“为提高效率而重新设计业务流程”。最接近的干扰项“坐在并操控交通工具”描述的是另一个概念，没有准确表达 \"reengineering\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q534",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"exposure\".",
            "questionZh": "选择 \"exposure\" 的最佳定义。",
            "options": [
              "The amount of light reaching film",
              "To talk proudly about oneself",
              "A very large quantity of something",
              "To wear away gradually"
            ],
            "optionsZh": [
              "照射到胶片上的光量",
              "自夸，骄傲地谈论自己",
              "大量的某物",
              "逐渐磨损、侵蚀"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"exposure\" is \"The amount of light reaching film.\" The closest distractor, \"To talk proudly about oneself.\" describes a different idea and does not capture what \"exposure\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"exposure\" 的最佳定义是“照射到胶片上的光量”。最接近的干扰项“自夸，骄傲地谈论自己”描述的是另一个概念，没有准确表达 \"exposure\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q538",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"labyrinth\".",
            "questionZh": "选择 \"labyrinth\" 的最佳定义。",
            "options": [
              "A complicated maze of paths",
              "A material burned to produce heat or power",
              "Treating people equally and reasonably",
              "An adult female chicken"
            ],
            "optionsZh": [
              "错综复杂的迷宫路径",
              "燃烧以产生热量或动力的材料",
              "公平对待他人、合情合理的",
              "成年的雌性鸡"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"labyrinth\" is \"A complicated maze of paths.\" The closest distractor, \"A material burned to produce heat or power.\" describes a different idea and does not capture what \"labyrinth\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"labyrinth\" 的最佳定义是“错综复杂的迷宫路径”。最接近的干扰项“燃烧以产生热量或动力的材料”描述的是另一个概念，没有准确表达 \"labyrinth\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q542",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"SAML\".",
            "questionZh": "选择 \"SAML\" 的最佳定义。",
            "options": [
              "Treating people equally and reasonably",
              "To strongly encourage someone to act",
              "A set of steps used for climbing up something",
              "Security assertion markup language"
            ],
            "optionsZh": [
              "公平对待他人、合情合理的",
              "强烈鼓励某人采取行动",
              "用来向上攀爬的一组踏步",
              "安全断言标记语言"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"SAML\" is \"Security assertion markup language.\" The closest distractor, \"A set of steps used for climbing up something.\" describes a different idea and does not capture what \"SAML\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"SAML\" 的最佳定义是“安全断言标记语言”。最接近的干扰项“用来向上攀爬的一组踏步”描述的是另一个概念，没有准确表达 \"SAML\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q546",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"liaise\".",
            "questionZh": "选择 \"liaise\" 的最佳定义。",
            "options": [
              "The woman a man is married to",
              "A large painting on a wall",
              "Observing data at a single point in time",
              "To communicate and cooperate between groups"
            ],
            "optionsZh": [
              "男人与之结婚的女性",
              "画在墙上的大型绘画",
              "在单一时间点观察数据的",
              "在团体之间沟通与合作"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"liaise\" is \"To communicate and cooperate between groups.\" The closest distractor, \"Observing data at a single point in time.\" describes a different idea and does not capture what \"liaise\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"liaise\" 的最佳定义是“在团体之间沟通与合作”。最接近的干扰项“在单一时间点观察数据的”描述的是另一个概念，没有准确表达 \"liaise\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q549",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"erode\".",
            "questionZh": "选择 \"erode\" 的最佳定义。",
            "options": [
              "To wear away gradually",
              "A task or situation that tests ability",
              "To organize rules into a written system",
              "To make a liquid weaker by adding water"
            ],
            "optionsZh": [
              "逐渐磨损、侵蚀",
              "考验能力的任务或处境",
              "把规则整理成书面体系",
              "加水使液体变淡"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"erode\" is \"To wear away gradually.\" The closest distractor, \"A task or situation that tests ability.\" describes a different idea and does not capture what \"erode\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"erode\" 的最佳定义是“逐渐磨损、侵蚀”。最接近的干扰项“考验能力的任务或处境”描述的是另一个概念，没有准确表达 \"erode\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q552",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"deforestation\".",
            "questionZh": "选择 \"deforestation\" 的最佳定义。",
            "options": [
              "Clearing of forests",
              "A traditional story often about historical events",
              "Nervous strain, or the state of being stretched tight",
              "A written system for music"
            ],
            "optionsZh": [
              "砍伐森林",
              "常与历史事件有关的传统故事",
              "精神紧张，或绳子被拉紧的状态",
              "为音乐记谱的书面体系"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"deforestation\" is \"Clearing of forests.\" The closest distractor, \"A traditional story often about historical events.\" describes a different idea and does not capture what \"deforestation\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"deforestation\" 的最佳定义是“砍伐森林”。最接近的干扰项“常与历史事件有关的传统故事”描述的是另一个概念，没有准确表达 \"deforestation\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q556",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"spirituality\".",
            "questionZh": "选择 \"spirituality\" 的最佳定义。",
            "options": [
              "The quality of being spiritual",
              "To control the functioning of a machine",
              "A surgical cut",
              "Unfriendly and ready to argue"
            ],
            "optionsZh": [
              "具有灵性的特质",
              "操控机器的运转",
              "手术造成的切口",
              "不友好且动辄争吵的"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"spirituality\" is \"The quality of being spiritual.\" The closest distractor, \"To control the functioning of a machine.\" describes a different idea and does not capture what \"spirituality\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"spirituality\" 的最佳定义是“具有灵性的特质”。最接近的干扰项“操控机器的运转”描述的是另一个概念，没有准确表达 \"spirituality\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q560",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"craftsman\".",
            "questionZh": "选择 \"craftsman\" 的最佳定义。",
            "options": [
              "The study of God and religion",
              "A soft covering for the head, often with a short front part",
              "An old counting tool with beads on rods",
              "A skilled worker who makes things by hand"
            ],
            "optionsZh": [
              "对上帝和宗教的研究",
              "戴在头上的软帽，通常前部有短帽檐",
              "一种带珠子的古老计算工具",
              "手艺娴熟的工匠"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"craftsman\" is \"A skilled worker who makes things by hand.\" The closest distractor, \"An old counting tool with beads on rods.\" describes a different idea and does not capture what \"craftsman\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"craftsman\" 的最佳定义是“手艺娴熟的工匠”。最接近的干扰项“一种带珠子的古老计算工具”描述的是另一个概念，没有准确表达 \"craftsman\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q564",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"archaeological\".",
            "questionZh": "选择 \"archaeological\" 的最佳定义。",
            "options": [
              "A substance added to food or other products",
              "The color of ripe bananas or lemons",
              "A written system for music",
              "Relating to archaeology"
            ],
            "optionsZh": [
              "添加到食品或其他产品中的物质",
              "熟香蕉或柠檬的颜色",
              "为音乐记谱的书面体系",
              "与考古学有关的"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"archaeological\" is \"Relating to archaeology.\" The closest distractor, \"A written system for music.\" describes a different idea and does not capture what \"archaeological\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"archaeological\" 的最佳定义是“与考古学有关的”。最接近的干扰项“为音乐记谱的书面体系”描述的是另一个概念，没有准确表达 \"archaeological\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q568",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"simulation\".",
            "questionZh": "选择 \"simulation\" 的最佳定义。",
            "options": [
              "To look like someone or something",
              "The amount of light reaching film",
              "A substance added to food or other products",
              "Imitation of a process"
            ],
            "optionsZh": [
              "看起来像某人或某物",
              "照射到胶片上的光量",
              "添加到食品或其他产品中的物质",
              "对某一过程的模拟"
            ],
            "correctAnswer": 3,
            "explanation": "The best definition of \"simulation\" is \"Imitation of a process.\" The closest distractor, \"A substance added to food or other products.\" describes a different idea and does not capture what \"simulation\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"simulation\" 的最佳定义是“对某一过程的模拟”。最接近的干扰项“添加到食品或其他产品中的物质”描述的是另一个概念，没有准确表达 \"simulation\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q572",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"pursue\".",
            "questionZh": "选择 \"pursue\" 的最佳定义。",
            "options": [
              "Having a lot of space inside",
              "To be alive",
              "To follow or try to achieve something over time",
              "A firm providing expert advice in a particular field"
            ],
            "optionsZh": [
              "内部空间很大的",
              "活着，生存",
              "长期追随或努力实现某事",
              "在特定领域提供专家建议的公司"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"pursue\" is \"To follow or try to achieve something over time.\" The closest distractor, \"A firm providing expert advice in a particular field.\" describes a different idea and does not capture what \"pursue\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"pursue\" 的最佳定义是“长期追随或努力实现某事”。最接近的干扰项“在特定领域提供专家建议的公司”描述的是另一个概念，没有准确表达 \"pursue\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q576",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"allele\".",
            "questionZh": "选择 \"allele\" 的最佳定义。",
            "options": [
              "A complicated maze of paths",
              "To control the functioning of a machine",
              "A variant of a gene",
              "To communicate and cooperate between groups"
            ],
            "optionsZh": [
              "错综复杂的迷宫路径",
              "操控机器的运转",
              "基因的一种变体",
              "在团体之间沟通与合作"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"allele\" is \"A variant of a gene.\" The closest distractor, \"To communicate and cooperate between groups.\" describes a different idea and does not capture what \"allele\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"allele\" 的最佳定义是“基因的一种变体”。最接近的干扰项“在团体之间沟通与合作”描述的是另一个概念，没有准确表达 \"allele\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q580",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"fraud\".",
            "questionZh": "选择 \"fraud\" 的最佳定义。",
            "options": [
              "Relating to ideology",
              "Deliberate deception",
              "Parasitic infection transmitted by mosquitoes",
              "A section of a legal document"
            ],
            "optionsZh": [
              "与意识形态有关的",
              "蓄意的欺骗",
              "由蚊子传播的寄生虫感染",
              "法律文件中的一个条款"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"fraud\" is \"Deliberate deception.\" The closest distractor, \"Relating to ideology.\" describes a different idea and does not capture what \"fraud\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"fraud\" 的最佳定义是“蓄意的欺骗”。最接近的干扰项“与意识形态有关的”描述的是另一个概念，没有准确表达 \"fraud\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q584",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"canon\".",
            "questionZh": "选择 \"canon\" 的最佳定义。",
            "options": [
              "Increasing at an increasingly rapid rate",
              "A collection of sacred texts",
              "Distant and unfriendly",
              "Greatly surprised or impressed"
            ],
            "optionsZh": [
              "以越来越快的速度增长的",
              "宗教圣典的合集",
              "疏远而冷漠的",
              "非常惊讶或赞叹的"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"canon\" is \"A collection of sacred texts.\" The closest distractor, \"Increasing at an increasingly rapid rate.\" describes a different idea and does not capture what \"canon\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"canon\" 的最佳定义是“宗教圣典的合集”。最接近的干扰项“以越来越快的速度增长的”描述的是另一个概念，没有准确表达 \"canon\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q588",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"exclusion\".",
            "questionZh": "选择 \"exclusion\" 的最佳定义。",
            "options": [
              "The color of grass and leaves",
              "The act of excluding",
              "Inflammation of the sinuses",
              "A substance added to food or other products"
            ],
            "optionsZh": [
              "草和树叶的颜色",
              "排斥在外的行为",
              "鼻窦的炎症",
              "添加到食品或其他产品中的物质"
            ],
            "correctAnswer": 1,
            "explanation": "The best definition of \"exclusion\" is \"The act of excluding.\" The closest distractor, \"The color of grass and leaves.\" describes a different idea and does not capture what \"exclusion\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"exclusion\" 的最佳定义是“排斥在外的行为”。最接近的干扰项“草和树叶的颜色”描述的是另一个概念，没有准确表达 \"exclusion\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q592",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"cross-sectional\".",
            "questionZh": "选择 \"cross-sectional\" 的最佳定义。",
            "options": [
              "Observing data at a single point in time",
              "A written message sent to someone, usually in an envelope",
              "Even and not rough",
              "A visual workflow management method"
            ],
            "optionsZh": [
              "在单一时间点观察数据的",
              "寄给某人的书面信息，通常装在信封里",
              "平坦而不粗糙的",
              "可视化的工作流管理方法"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"cross-sectional\" is \"Observing data at a single point in time.\" The closest distractor, \"A written message sent to someone, usually in an envelope.\" describes a different idea and does not capture what \"cross-sectional\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"cross-sectional\" 的最佳定义是“在单一时间点观察数据的”。最接近的干扰项“寄给某人的书面信息，通常装在信封里”描述的是另一个概念，没有准确表达 \"cross-sectional\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q596",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"ETL\".",
            "questionZh": "选择 \"ETL\" 的最佳定义。",
            "options": [
              "Extract, transform, and load process",
              "To wear away gradually",
              "Endurance of pain without complaint",
              "An adult female chicken"
            ],
            "optionsZh": [
              "提取、转换和加载过程",
              "逐渐磨损、侵蚀",
              "忍受痛苦而不抱怨",
              "成年的雌性鸡"
            ],
            "correctAnswer": 0,
            "explanation": "The best definition of \"ETL\" is \"Extract, transform, and load process.\" The closest distractor, \"To wear away gradually.\" describes a different idea and does not capture what \"ETL\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"ETL\" 的最佳定义是“提取、转换和加载过程”。最接近的干扰项“逐渐磨损、侵蚀”描述的是另一个概念，没有准确表达 \"ETL\" 的含义，因此其余选项可以排除。",
            "difficulty": "hard",
            "estimatedTime": 50
          },
          {
            "id": "mtp3-q600",
            "exam": "Cambridge",
            "section": "Use of English",
            "type": "definition",
            "question": "Choose the best definition of \"notation\".",
            "questionZh": "选择 \"notation\" 的最佳定义。",
            "options": [
              "Including everything; complete",
              "To strongly encourage someone to act",
              "A written system for music",
              "The direction where the sun rises"
            ],
            "optionsZh": [
              "包含一切的；全部的",
              "强烈鼓励某人采取行动",
              "为音乐记谱的书面体系",
              "太阳升起的方向"
            ],
            "correctAnswer": 2,
            "explanation": "The best definition of \"notation\" is \"A written system for music.\" The closest distractor, \"The direction where the sun rises.\" describes a different idea and does not capture what \"notation\" means, so the remaining choices can be eliminated.",
            "explanationZh": "\"notation\" 的最佳定义是“为音乐记谱的书面体系”。最接近的干扰项“太阳升起的方向”描述的是另一个概念，没有准确表达 \"notation\" 的含义，因此其余选项可以排除。",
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
