// Content workstream A: 400 additional test-prep questions across TOEIC,
// Duolingo, Cambridge KET/PET/FCE and IELTS/TOEFL. Every question carries an
// explicit type, Chinese option glosses and a bilingual explanation.
export interface MegaTestQuestion4 {
  id: string; section: string; question: string; questionZh: string;
  options: string[]; optionsZh: string[]; correctAnswer: number;
  explanation: string; explanationZh: string;
  difficulty: 'easy' | 'medium' | 'hard'; estimatedTime: number;
  type: string;
}
export interface MegaTestSection4 {
  id: string; name: string; nameZh: string; description: string; descriptionZh: string;
  questions: MegaTestQuestion4[]; timeLimit: number; passingScore: number;
}
export interface MegaTestPrep4 {
  id: string; name: string; nameZh: string; description: string; descriptionZh: string;
  icon: string; color: string; sections: MegaTestSection4[]; totalQuestions: number; estimatedHours: number;
}

export const megaTestPreps4: MegaTestPrep4[] = [
  {
    "id": "mega4-toeic",
    "name": "TOEIC",
    "nameZh": "托业",
    "description": "TOEIC Listening, Reading and Writing practice",
    "descriptionZh": "托业听力、阅读与写作练习",
    "icon": "💼",
    "color": "from-blue-600 to-sky-500",
    "sections": [
      {
        "id": "mega4-toeic-listening",
        "name": "Listening",
        "nameZh": "听力",
        "description": "TOEIC Listening practice",
        "descriptionZh": "托业听力练习",
        "questions": [
          {
            "id": "mega4-toeic-l0-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about renewable energy.\n\nProfessor: Wind and solar farms produce electricity without burning fuel. Their output changes with the weather, so storage or backup power is needed. The cost of solar panels has fallen sharply over the past decade. Of course, governments often support renewables through subsidies or guaranteed prices. Taken together, these findings suggest that renewable energy works best when expectations are realistic.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about renewable energy.\n\nProfessor: Wind and solar farms produce electricity without burning fuel. Their output changes with the weather, so storage or backup power is needed. The cost of solar panels has fallen sharply over the past decade. Of course, governments often support renewables through subsidies or guaranteed prices. Taken together, these findings suggest that renewable energy works best when expectations are realistic.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding renewable energy",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕可再生能源的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces renewable energy, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "讲座谈到「Wind and solar farms produce electricity without burning fuel」，并进一步指出「Their output changes with the weather, so storage or backup power is needed」，整段都在讨论可再生能源的问题，因此主旨题选「围绕可再生能源的主要问题」；其他选项录音里没有提及。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "listening"
          },
          {
            "id": "mega4-toeic-l0-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about renewable energy.\n\nProfessor: Wind and solar farms produce electricity without burning fuel. Their output changes with the weather, so storage or backup power is needed. The cost of solar panels has fallen sharply over the past decade. Of course, governments often support renewables through subsidies or guaranteed prices. Taken together, these findings suggest that renewable energy works best when expectations are realistic.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about renewable energy.\n\nProfessor: Wind and solar farms produce electricity without burning fuel. Their output changes with the weather, so storage or backup power is needed. The cost of solar panels has fallen sharply over the past decade. Of course, governments often support renewables through subsidies or guaranteed prices. Taken together, these findings suggest that renewable energy works best when expectations are realistic.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Their output changes with the weather, so storage or backup power is needed.",
              "Online collections allow people far from a city to see objects in detail.",
              "Critics argue that interactive exhibits sometimes prioritise spectacle over explanation.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "它们的输出随天气变化，因此需要储能或备用电源。",
              "在线藏品让远离城市的人也能仔细观看展品。",
              "批评者认为，互动展览有时优先考虑场面效果而非解释。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Their output changes with the weather, so storage or backup power is needed.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“它们的输出随天气变化，因此需要储能或备用电源。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "listening"
          },
          {
            "id": "mega4-toeic-l0-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about renewable energy.\n\nProfessor: Wind and solar farms produce electricity without burning fuel. Their output changes with the weather, so storage or backup power is needed. The cost of solar panels has fallen sharply over the past decade. Of course, governments often support renewables through subsidies or guaranteed prices. Taken together, these findings suggest that renewable energy works best when expectations are realistic.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about renewable energy.\n\nProfessor: Wind and solar farms produce electricity without burning fuel. Their output changes with the weather, so storage or backup power is needed. The cost of solar panels has fallen sharply over the past decade. Of course, governments often support renewables through subsidies or guaranteed prices. Taken together, these findings suggest that renewable energy works best when expectations are realistic.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to renewable energy",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对可再生能源的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "listening"
          },
          {
            "id": "mega4-toeic-l1-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about artificial intelligence in medicine.\n\nProfessor: On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Hospitals worry about liability when a suggestion turns out to be wrong. Of course, machine-learning models can flag suspicious shadows on medical scans. For policy makers, the lesson is that artificial intelligence in medicine cannot be judged by a single number.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about artificial intelligence in medicine.\n\nProfessor: On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Hospitals worry about liability when a suggestion turns out to be wrong. Of course, machine-learning models can flag suspicious shadows on medical scans. For policy makers, the lesson is that artificial intelligence in medicine cannot be judged by a single number.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding artificial intelligence in medicine",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕医学中的人工智能的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces artificial intelligence in medicine, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "要概括这段独白，抓住讲者反复谈到的医学中的人工智能即可；「For policy makers, the lesson is that artificial intelligence in medicine cannot be judged by a single number」正是相关细节，故选「围绕医学中的人工智能的主要问题」。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-toeic-l1-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about artificial intelligence in medicine.\n\nProfessor: On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Hospitals worry about liability when a suggestion turns out to be wrong. Of course, machine-learning models can flag suspicious shadows on medical scans. For policy makers, the lesson is that artificial intelligence in medicine cannot be judged by a single number.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about artificial intelligence in medicine.\n\nProfessor: On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Hospitals worry about liability when a suggestion turns out to be wrong. Of course, machine-learning models can flag suspicious shadows on medical scans. For policy makers, the lesson is that artificial intelligence in medicine cannot be judged by a single number.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "A model is only as good as the data used to train it.",
              "Resale platforms extend a garment's life and reduce demand for new items.",
              "Some brands advertise 'green' collections while the rest of their range is unchanged.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "模型的好坏取决于用于训练它的数据。",
              "转售平台延长了服装的寿命并减少对新品的需求。",
              "一些品牌宣传“绿色”系列，而其余产品却毫无改变。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"A model is only as good as the data used to train it.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“模型的好坏取决于用于训练它的数据。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "listening"
          },
          {
            "id": "mega4-toeic-l1-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about artificial intelligence in medicine.\n\nProfessor: On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Hospitals worry about liability when a suggestion turns out to be wrong. Of course, machine-learning models can flag suspicious shadows on medical scans. For policy makers, the lesson is that artificial intelligence in medicine cannot be judged by a single number.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about artificial intelligence in medicine.\n\nProfessor: On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Hospitals worry about liability when a suggestion turns out to be wrong. Of course, machine-learning models can flag suspicious shadows on medical scans. For policy makers, the lesson is that artificial intelligence in medicine cannot be judged by a single number.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to artificial intelligence in medicine",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对医学中的人工智能的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "listening"
          }
        ],
        "timeLimit": 8,
        "passingScore": 4
      },
      {
        "id": "mega4-toeic-reading",
        "name": "Reading",
        "nameZh": "阅读",
        "description": "TOEIC Reading practice",
        "descriptionZh": "托业阅读练习",
        "questions": [
          {
            "id": "mega4-toeic-r0-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It examines plastic pollution from more than one angle.",
              "It argues that the debate over plastic pollution has been settled.",
              "It compares plastic pollution with an unrelated historical event.",
              "It tells the story of one person who discovered plastic pollution."
            ],
            "optionsZh": [
              "它从多个角度考察塑料污染。",
              "它主张关于塑料污染的争论已经尘埃落定。",
              "它把塑料污染与一个无关的历史事件进行比较。",
              "它讲述了一个发现塑料污染的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about plastic pollution and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于塑料污染的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r0-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Seabirds mistake floating pieces for food and feed them to their chicks.",
              "Wind and solar farms produce electricity without burning fuel.",
              "Their output changes with the weather, so storage or backup power is needed.",
              "The cost of solar panels has fallen sharply over the past decade."
            ],
            "optionsZh": [
              "海鸟把漂浮的碎片误认为食物，并喂给雏鸟。",
              "风能和太阳能发电场不燃烧燃料就能发电。",
              "它们的输出随天气变化，因此需要储能或备用电源。",
              "过去十年太阳能电池板的成本大幅下降。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Seabirds mistake floating pieces for food and feed them to their chicks.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“海鸟把漂浮的碎片误认为食物，并喂给雏鸟。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r0-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Recycling helps, but only a small share of plastic is actually reprocessed.",
              "Researchers argue that reducing production is more effective than cleaning up afterwards.",
              "Plastic breaks into smaller fragments rather than disappearing.",
              "Wind and solar farms produce electricity without burning fuel."
            ],
            "optionsZh": [
              "回收有帮助，但只有一小部分塑料真正被再加工。",
              "研究人员认为，减少生产比事后清理更有效。",
              "塑料会碎成更小的碎片，而不是消失。",
              "风能和太阳能发电场不燃烧燃料就能发电。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r0-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n4. As used in the passage, the word \"fragments\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n4. 文中“fragments”一词最接近的意思是：",
            "options": [
              "a small broken piece",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "破碎的小块",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"fragments\" refers to a small broken piece. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“fragments”指的是破碎的小块。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r0-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n5. What is the author's tone toward plastic pollution?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over plastic pollution usually generates more heat than light, so it is worth examining the evidence. Seabirds mistake floating pieces for food and feed them to their chicks. Recycling helps, but only a small share of plastic is actually reprocessed. Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Not everyone is convinced. Rivers carry much of this debris from inland cities to the sea. For policy makers, the lesson is that plastic pollution cannot be judged by a single number.\n\n5. 作者对塑料污染的语气是什么？",
            "options": [
              "Measured and attentive",
              "Sarcastic and hostile",
              "Wholly uninterested",
              "Naively optimistic"
            ],
            "optionsZh": [
              "克制而专注",
              "讽刺敌意",
              "完全不感兴趣",
              "天真乐观"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r1-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It evaluates artificial intelligence in medicine, noting both strengths and limits.",
              "It argues that the debate over artificial intelligence in medicine has been settled.",
              "It compares artificial intelligence in medicine with an unrelated historical event.",
              "It tells the story of one person who discovered artificial intelligence in medicine."
            ],
            "optionsZh": [
              "它评估了医学中的人工智能，既指出优势也指出局限。",
              "它主张关于医学中的人工智能的争论已经尘埃落定。",
              "它把医学中的人工智能与一个无关的历史事件进行比较。",
              "它讲述了一个发现医学中的人工智能的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about artificial intelligence in medicine and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于医学中的人工智能的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r1-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "The most promising use is triage: ranking cases so urgent patients are seen first.",
              "Their output changes with the weather, so storage or backup power is needed.",
              "The cost of solar panels has fallen sharply over the past decade.",
              "Batteries can store surplus power for the evening, when demand peaks."
            ],
            "optionsZh": [
              "最有前景的用途是分诊：对病例排序，让紧急患者先就诊。",
              "它们的输出随天气变化，因此需要储能或备用电源。",
              "过去十年太阳能电池板的成本大幅下降。",
              "电池可以把多余的电力储存起来供需求高峰的傍晚使用。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"The most promising use is triage: ranking cases so urgent patients are seen first.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“最有前景的用途是分诊：对病例排序，让紧急患者先就诊。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r1-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Doctors remain responsible for the final decision, whatever the software recommends.",
              "Machine-learning models can flag suspicious shadows on medical scans.",
              "On some tasks they match specialist doctors, but they fail in unfamiliar cases.",
              "Their output changes with the weather, so storage or backup power is needed."
            ],
            "optionsZh": [
              "无论软件建议什么，医生仍对最终决定负责。",
              "机器学习模型可以在医学扫描中标记可疑阴影。",
              "在某些任务上它们能与专科医生匹敌，但在不熟悉的病例中会失败。",
              "它们的输出随天气变化，因此需要储能或备用电源。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r1-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n4. As used in the passage, the word \"triage\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n4. 文中“triage”一词最接近的意思是：",
            "options": [
              "sorting patients by urgency",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "按紧急程度对患者分类",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"triage\" refers to sorting patients by urgency. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“triage”指的是按紧急程度对患者分类。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r1-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n5. What is the author's tone toward artificial intelligence in medicine?",
            "questionZh": "阅读短文并回答问题。\n\nArtificial intelligence in medicine is often discussed in simple terms, but the reality is more complicated. The most promising use is triage: ranking cases so urgent patients are seen first. Doctors remain responsible for the final decision, whatever the software recommends. Machine-learning models can flag suspicious shadows on medical scans. On some tasks they match specialist doctors, but they fail in unfamiliar cases. A model is only as good as the data used to train it. Not everyone is convinced. Hospitals worry about liability when a suggestion turns out to be wrong. Whether artificial intelligence in medicine continues to grow will depend as much on public trust as on technology.\n\n5. 作者对医学中的人工智能的语气是什么？",
            "options": [
              "Objective yet engaged",
              "Bitterly dismissive",
              "Flat and uninterested",
              "Sweepingly positive"
            ],
            "optionsZh": [
              "客观而投入",
              "尖刻轻蔑",
              "平淡不感兴趣",
              "一味正面"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r2-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It gives a balanced assessment of digital privacy.",
              "It argues that the debate over digital privacy has been settled.",
              "It compares digital privacy with an unrelated historical event.",
              "It tells the story of one person who discovered digital privacy."
            ],
            "optionsZh": [
              "它给出了对数字隐私的平衡评估。",
              "它主张关于数字隐私的争论已经尘埃落定。",
              "它把数字隐私与一个无关的历史事件进行比较。",
              "它讲述了一个发现数字隐私的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about digital privacy and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于数字隐私的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r2-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Users can reduce exposure, but the burden should not fall on them alone.",
              "A model is only as good as the data used to train it.",
              "Hospitals worry about liability when a suggestion turns out to be wrong.",
              "The most promising use is triage: ranking cases so urgent patients are seen first."
            ],
            "optionsZh": [
              "用户可以降低暴露风险，但责任不应只落在他们身上。",
              "模型的好坏取决于用于训练它的数据。",
              "医院担心当建议被证明是错误时的责任问题。",
              "最有前景的用途是分诊：对病例排序，让紧急患者先就诊。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Users can reduce exposure, but the burden should not fall on them alone.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“用户可以降低暴露风险，但责任不应只落在他们身上。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r2-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Every click, search and location ping can be recorded by companies and governments.",
              "Most free services are paid for, indirectly, by advertising based on personal data.",
              "Data collected for one purpose is often reused for another.",
              "A model is only as good as the data used to train it."
            ],
            "optionsZh": [
              "每一次点击、搜索和位置信号都可能被公司和政府记录。",
              "大多数免费服务间接由基于个人数据的广告支付。",
              "为一个目的收集的数据常被用于另一个目的。",
              "模型的好坏取决于用于训练它的数据。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r2-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n4. As used in the passage, the word \"Encryption\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n4. 文中“Encryption”一词最接近的意思是：",
            "options": [
              "converting data into a code that others cannot read",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "把数据转换为他人无法读取的代码",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"Encryption\" refers to converting data into a code that others cannot read. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“Encryption”指的是把数据转换为他人无法读取的代码。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-toeic-r2-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n5. What is the author's tone toward digital privacy?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, digital privacy has moved from the margins of technology policy to the centre of public debate. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Most free services are paid for, indirectly, by advertising based on personal data. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Not everyone is convinced. Laws such as the GDPR require companies to explain what they collect and why. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n5. 作者对数字隐私的语气是什么？",
            "options": [
              "Fair-minded and curious",
              "Openly scornful",
              "Apathetic",
              "Star-struck"
            ],
            "optionsZh": [
              "公正而好奇",
              "公开嘲讽",
              "冷漠",
              "盲目崇拜"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "reading"
          }
        ],
        "timeLimit": 21,
        "passingScore": 9
      },
      {
        "id": "mega4-toeic-grammar-vocabulary",
        "name": "Grammar & Vocabulary",
        "nameZh": "语法与词汇",
        "description": "TOEIC Grammar & Vocabulary practice",
        "descriptionZh": "托业语法与词汇练习",
        "questions": [
          {
            "id": "mega4-toeic-g0",
            "section": "Grammar & Vocabulary",
            "question": "The new policy is expected to ___ the cost of housing.",
            "questionZh": "新政策预计会___住房成本。",
            "options": [
              "reduce",
              "reduces",
              "reducing",
              "reduced"
            ],
            "optionsZh": [
              "降低（原形）",
              "降低（第三人称单数）",
              "降低（动名词）",
              "降低（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "After \"to\" in an infinitive, the base form \"reduce\" is required. \"Reduces\" is finite, \"reducing\" is a participle and \"reduced\" is past, none of which follow \"to\" here.",
            "explanationZh": "不定式 to 之后需要动词原形 reduce。reduces 是限定形式，reducing 是分词，reduced 是过去式，都不能用在这里。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-g1",
            "section": "Grammar & Vocabulary",
            "question": "If I ___ more time, I would join the project.",
            "questionZh": "如果我___更多时间，我就会加入这个项目。",
            "options": [
              "had",
              "have",
              "has",
              "having"
            ],
            "optionsZh": [
              "有（过去式，虚拟）",
              "有（原形）",
              "有（第三人称单数）",
              "有（现在分词）"
            ],
            "correctAnswer": 0,
            "explanation": "This is a second conditional: past subjunctive \"had\" in the if-clause pairs with \"would join\". \"Have\" would make a present-tense condition that does not match \"would\".",
            "explanationZh": "这是第二条件句：if 从句用过去式虚拟 had，主句用 would join。若用 have，则条件句为现在时，与 would 不匹配。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-g2",
            "section": "Grammar & Vocabulary",
            "question": "The scientist devoted her career to ___ a cure.",
            "questionZh": "这位科学家把职业生涯奉献给___一种疗法。",
            "options": [
              "finding",
              "find",
              "found",
              "finds"
            ],
            "optionsZh": [
              "寻找（动名词）",
              "寻找（原形）",
              "找到（过去式）",
              "寻找（第三人称单数）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Devote ... to\" takes a gerund, so \"finding\" is correct. The bare infinitive \"find\" is a common trap because \"to\" is also the infinitive marker.",
            "explanationZh": "devote...to 中的 to 是介词，后接动名词，因此用 finding。原形 find 是常见陷阱，因为 to 也可能是动词不定式符号。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-g3",
            "section": "Grammar & Vocabulary",
            "question": "Not only ___ the deadline, but the team also exceeded the budget.",
            "questionZh": "团队不仅___截止日期，还超支了预算。",
            "options": [
              "did they miss",
              "they missed",
              "they miss",
              "do they miss"
            ],
            "optionsZh": [
              "他们错过了（倒装）",
              "他们错过了（正常语序）",
              "他们错过（现在时）",
              "他们错过（现在时倒装）"
            ],
            "correctAnswer": 0,
            "explanation": "When \"Not only\" opens the sentence, the auxiliary moves before the subject: \"did they miss\". The uninverted \"they missed\" is the most tempting wrong choice.",
            "explanationZh": "Not only 置于句首时，助动词要移到主语之前，即 did they miss。不倒装的 they missed 是最容易误选的选项。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-g4",
            "section": "Grammar & Vocabulary",
            "question": "The number of visitors ___ steadily since the museum reopened.",
            "questionZh": "自博物馆重开以来，参观者人数___稳定上升。",
            "options": [
              "has risen",
              "have risen",
              "are rising",
              "rise"
            ],
            "optionsZh": [
              "已经上升（单数完成时）",
              "已经上升（复数完成时）",
              "正在上升（复数）",
              "上升（原形）"
            ],
            "correctAnswer": 0,
            "explanation": "The subject is \"The number\", which is singular, so \"has risen\" is correct. \"Have risen\" wrongly agrees with \"visitors\" rather than with \"the number\".",
            "explanationZh": "主语是单数的 the number，因此用 has risen。have risen 误与 visitors 一致，而不是与 the number 一致。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-g5",
            "section": "Grammar & Vocabulary",
            "question": "She is used to ___ up early.",
            "questionZh": "她习惯了___早起。",
            "options": [
              "getting",
              "get",
              "got",
              "gets"
            ],
            "optionsZh": [
              "起床（动名词）",
              "起床（原形）",
              "起床（过去式）",
              "起床（第三人称单数）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Be used to\" means \"be accustomed to\" and is followed by a gerund, so \"getting\" is right. Do not confuse it with \"used to get up\", which describes a past habit.",
            "explanationZh": "be used to 意为“习惯于”，后接动名词，因此用 getting。不要与表示过去习惯的 used to get up 混淆。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-g6",
            "section": "Grammar & Vocabulary",
            "question": "The proposal, ___ was published last year, won a prize.",
            "questionZh": "那本去年出版的提案获得了奖项。",
            "options": [
              "which",
              "who",
              "where",
              "what"
            ],
            "optionsZh": [
              "哪个（指物）",
              "谁（指人）",
              "哪里",
              "什么"
            ],
            "correctAnswer": 0,
            "explanation": "The relative pronoun refers to a thing, so \"which\" is correct. \"Who\" refers to people, \"where\" to places, and \"what\" cannot head a non-defining relative clause.",
            "explanationZh": "关系代词指物，因此用 which。who 指人，where 指地点，what 不能引导非限制性定语从句。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-g7",
            "section": "Grammar & Vocabulary",
            "question": "Hardly ___ the room when the phone rang.",
            "questionZh": "她刚___房间，电话就响了。",
            "options": [
              "had she entered",
              "she had entered",
              "did she enter",
              "she entered"
            ],
            "optionsZh": [
              "她刚进入（倒装）",
              "她已进入（正常语序）",
              "她进入（倒装）",
              "她进入（正常语序）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Hardly\" at the beginning triggers inversion with the past perfect: \"had she entered\". The uninverted form and the simple past forms break the \"hardly ... when\" pattern.",
            "explanationZh": "Hardly 置于句首时，用过去完成时并倒装：had she entered。不倒装形式或一般过去时都破坏了 hardly...when 的搭配。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-v0",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Public fast chargers reduce range _____ on long journeys.\"",
            "questionZh": "选择最合适的词填空：“Public fast chargers reduce range _____ on long journeys.”",
            "options": [
              "anxiety",
              "factor",
              "change",
              "process",
              "method"
            ],
            "optionsZh": [
              "焦虑",
              "因素",
              "变化",
              "过程",
              "方法"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about electric vehicles, and \"anxiety\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是电动汽车，只有“anxiety”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-v1",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Supporters reply that access to _____ is not the same as access to a quiet, warm, staffed space.\"",
            "questionZh": "选择最合适的词填空：“Supporters reply that access to _____ is not the same as access to a quiet, warm, staffed space.”",
            "options": [
              "information",
              "benefit",
              "effect",
              "result",
              "system"
            ],
            "optionsZh": [
              "信息",
              "好处",
              "影响",
              "结果",
              "系统"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about public libraries, and \"information\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是公共图书馆，只有“information”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-v2",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Governments often support renewables through subsidies or guaranteed _____.\"",
            "questionZh": "选择最合适的词填空：“Governments often support renewables through subsidies or guaranteed _____.”",
            "options": [
              "prices",
              "changes",
              "conditions",
              "systems",
              "benefits"
            ],
            "optionsZh": [
              "（不符合上下文）prices",
              "变化",
              "条件",
              "系统",
              "好处"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about renewable energy, and \"prices\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是可再生能源，只有“prices”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-toeic-v3",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Machine-learning _____ can flag suspicious shadows on medical scans.\"",
            "questionZh": "选择最合适的词填空：“Machine-learning _____ can flag suspicious shadows on medical scans.”",
            "options": [
              "models",
              "effects",
              "results",
              "factors",
              "costs"
            ],
            "optionsZh": [
              "模型",
              "影响",
              "结果",
              "因素",
              "代价"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about artificial intelligence in medicine, and \"models\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是医学中的人工智能，只有“models”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          }
        ],
        "timeLimit": 17,
        "passingScore": 7
      },
      {
        "id": "mega4-toeic-cloze",
        "name": "Cloze",
        "nameZh": "完形填空",
        "description": "TOEIC Cloze practice",
        "descriptionZh": "托业完形填空练习",
        "questions": [
          {
            "id": "mega4-toeic-cq9",
            "section": "Cloze",
            "question": "Choose the word that best completes each blank.\n\nPublic (1) has attracted growing (2). Some critics argue that libraries are redundant now that most (3) is online. Supporters reply that (4) to information is not the same as access to a quiet, warm, staffed (5). Visits to libraries have risen in several countries during economic downturns. Libraries lend (6), but they also provide free (7), meeting rooms and heating. In many (8) the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online.\n\nBlank (1): Public (1) has attracted growing (2).",
            "questionZh": "选择最合适的词填空。\n\nPublic (1) has attracted growing (2). Some critics argue that libraries are redundant now that most (3) is online. Supporters reply that (4) to information is not the same as access to a quiet, warm, staffed (5). Visits to libraries have risen in several countries during economic downturns. Libraries lend (6), but they also provide free (7), meeting rooms and heating. In many (8) the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online.\n\n第(1)空：Public (1) has attracted growing (2).",
            "options": [
              "libraries",
              "effects",
              "communities",
              "chicks"
            ],
            "optionsZh": [
              "图书馆",
              "影响",
              "社区",
              "雏鸟"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (1) comes from a passage about public libraries, so \"libraries\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(1)空所在的句子出自关于公共图书馆的短文，因此只有“libraries”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-toeic-cq10",
            "section": "Cloze",
            "question": "Blank (2): Public (1) has attracted growing (2).",
            "questionZh": "第(2)空：Public (1) has attracted growing (2).",
            "options": [
              "attention",
              "benefit",
              "resource",
              "material"
            ],
            "optionsZh": [
              "关注",
              "好处",
              "资源",
              "材料"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (2) comes from a passage about public libraries, so \"attention\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(2)空所在的句子出自关于公共图书馆的短文，因此只有“attention”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-toeic-cq11",
            "section": "Cloze",
            "question": "Blank (3): Some critics argue that libraries are redundant now that most (3) is online.",
            "questionZh": "第(3)空：Some critics argue that libraries are redundant now that most (3) is online.",
            "options": [
              "information",
              "cost",
              "policy",
              "research"
            ],
            "optionsZh": [
              "信息",
              "代价",
              "政策",
              "研究"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (3) comes from a passage about public libraries, so \"information\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(3)空所在的句子出自关于公共图书馆的短文，因此只有“information”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-toeic-cq12",
            "section": "Cloze",
            "question": "Blank (4): Supporters reply that (4) to information is not the same as access to a quiet, warm, staffed (5).",
            "questionZh": "第(4)空：Supporters reply that (4) to information is not the same as access to a quiet, warm, staffed (5).",
            "options": [
              "access",
              "change",
              "project",
              "evidence"
            ],
            "optionsZh": [
              "获取途径",
              "变化",
              "项目",
              "证据"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (4) comes from a passage about public libraries, so \"access\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(4)空所在的句子出自关于公共图书馆的短文，因此只有“access”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "cloze"
          }
        ],
        "timeLimit": 6,
        "passingScore": 2
      },
      {
        "id": "mega4-toeic-writing",
        "name": "Writing",
        "nameZh": "写作",
        "description": "TOEIC Writing practice",
        "descriptionZh": "托业写作练习",
        "questions": [
          {
            "id": "mega4-toeic-w0",
            "section": "Writing",
            "question": "Write an email to a client explaining that a delivery will be two days late.",
            "questionZh": "给客户写一封邮件，说明货物将延迟两天送达。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "hard",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-toeic-w1",
            "section": "Writing",
            "question": "Write a short notice for employees about a new security policy in the office.",
            "questionZh": "为员工写一则关于办公室新安全政策的简短通知。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "easy",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-toeic-w2",
            "section": "Writing",
            "question": "Describe a chart showing sales in four regions and recommend where to invest next year.",
            "questionZh": "描述一张显示四个地区销售额的图表，并建议明年投资哪里。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "medium",
            "estimatedTime": 300,
            "type": "writing"
          }
        ],
        "timeLimit": 15,
        "passingScore": 2
      },
      {
        "id": "mega4-toeic-vocabulary-in-context",
        "name": "Vocabulary in Context",
        "nameZh": "语境词汇",
        "description": "TOEIC Vocabulary in Context practice",
        "descriptionZh": "托业语境词汇练习",
        "questions": [
          {
            "id": "mega4-toeic-v4",
            "section": "Vocabulary in Context",
            "question": "Choose the word that best completes the sentence: \"Studies link regular volunteering with better mental _____ and stronger social ties.\"",
            "questionZh": "选择最合适的词填空：“Studies link regular volunteering with better mental _____ and stronger social ties.”",
            "options": [
              "health",
              "effect",
              "result",
              "factor",
              "cost"
            ],
            "optionsZh": [
              "健康",
              "影响",
              "结果",
              "因素",
              "代价"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about volunteering, and \"health\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是志愿服务，只有“health”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-v5",
            "section": "Vocabulary in Context",
            "question": "Choose the word that best completes the sentence: \"Corals and shellfish build shells from calcium carbonate, which dissolves more easily in acidic _____.\"",
            "questionZh": "选择最合适的词填空：“Corals and shellfish build shells from calcium carbonate, which dissolves more easily in acidic _____.”",
            "options": [
              "water",
              "measure",
              "method",
              "benefit",
              "change"
            ],
            "optionsZh": [
              "水",
              "措施",
              "方法",
              "好处",
              "变化"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about ocean acidification, and \"water\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是海洋酸化，只有“water”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-v6",
            "section": "Vocabulary in Context",
            "question": "Choose the word that best completes the sentence: \"Operators now try to de-orbit satellites within twenty-five years of _____.\"",
            "questionZh": "选择最合适的词填空：“Operators now try to de-orbit satellites within twenty-five years of _____.”",
            "options": [
              "retirement",
              "process",
              "system",
              "cost",
              "effect"
            ],
            "optionsZh": [
              "退役",
              "过程",
              "系统",
              "代价",
              "影响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about space debris, and \"retirement\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是太空垃圾，只有“retirement”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-v7",
            "section": "Vocabulary in Context",
            "question": "Choose the word that best completes the sentence: \"Supermarkets have begun selling imperfect _____ at lower prices.\"",
            "questionZh": "选择最合适的词填空：“Supermarkets have begun selling imperfect _____ at lower prices.”",
            "options": [
              "vegetables",
              "methods",
              "benefits",
              "effects",
              "conditions"
            ],
            "optionsZh": [
              "蔬菜",
              "方法",
              "好处",
              "影响",
              "条件"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about food waste, and \"vegetables\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是食物浪费，只有“vegetables”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-v8",
            "section": "Vocabulary in Context",
            "question": "Choose the word that best completes the sentence: \"Users can reduce exposure, but the _____ should not fall on them alone.\"",
            "questionZh": "选择最合适的词填空：“Users can reduce exposure, but the _____ should not fall on them alone.”",
            "options": [
              "burden",
              "method",
              "benefit",
              "effect",
              "process"
            ],
            "optionsZh": [
              "负担",
              "方法",
              "好处",
              "影响",
              "过程"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about digital privacy, and \"burden\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是数字隐私，只有“burden”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-v9",
            "section": "Vocabulary in Context",
            "question": "Choose the word that best completes the sentence: \"Moderate _____ raises heart rate and releases hormones that improve mood.\"",
            "questionZh": "选择最合适的词填空：“Moderate _____ raises heart rate and releases hormones that improve mood.”",
            "options": [
              "exercise",
              "system",
              "cost",
              "measure",
              "result"
            ],
            "optionsZh": [
              "运动",
              "系统",
              "代价",
              "措施",
              "结果"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about exercise and mental health, and \"exercise\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是运动与心理健康，只有“exercise”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-g8",
            "section": "Vocabulary in Context",
            "question": "The committee approved the plan ___ objection.",
            "questionZh": "委员会___反对意见批准了该计划。",
            "options": [
              "without",
              "despite",
              "although",
              "unless"
            ],
            "optionsZh": [
              "没有",
              "尽管",
              "虽然",
              "除非"
            ],
            "correctAnswer": 0,
            "explanation": "\"Without objection\" means with no objection and fits the positive verb \"approved\". \"Despite\" and \"although\" would signal a contrast that the sentence does not express.",
            "explanationZh": "without objection 意为“没有反对意见”，与肯定的 approved 搭配。despite 和 although 表示转折，而本句并无转折。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-g9",
            "section": "Vocabulary in Context",
            "question": "It is essential that every participant ___ the safety rules.",
            "questionZh": "每位参与者___安全规则是至关重要的。",
            "options": [
              "follow",
              "follows",
              "following",
              "followed"
            ],
            "optionsZh": [
              "遵守（原形，虚拟）",
              "遵守（第三人称单数）",
              "遵守（分词）",
              "遵守（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "After \"It is essential that\", English uses the subjunctive, which takes the base form \"follow\" even with a singular subject. \"Follows\" is the most common wrong choice.",
            "explanationZh": "在 It is essential that 之后使用虚拟语气，即使主语是单数也用原形 follow。follows 是最常见的误选。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-g10",
            "section": "Vocabulary in Context",
            "question": "The more you practise, ___ confident you become.",
            "questionZh": "你练习得越多，就会变得___自信。",
            "options": [
              "the more",
              "more",
              "the most",
              "most"
            ],
            "optionsZh": [
              "越（the more）",
              "更",
              "最（the most）",
              "最"
            ],
            "correctAnswer": 0,
            "explanation": "The \"the more ... the more ...\" construction requires the article \"the\" in both clauses. \"More confident\" alone loses the parallel structure.",
            "explanationZh": "“the more...the more...”结构在两个分句中都需要 the。只用 more confident 会失去平行结构。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-g11",
            "section": "Vocabulary in Context",
            "question": "By next June, they ___ the bridge.",
            "questionZh": "到明年六月，他们___这座桥。",
            "options": [
              "will have completed",
              "will complete",
              "completed",
              "have completed"
            ],
            "optionsZh": [
              "将已经完成（将来完成时）",
              "将完成（一般将来时）",
              "完成了（过去式）",
              "已经完成（现在完成时）"
            ],
            "correctAnswer": 0,
            "explanation": "\"By next June\" marks completion before a future point, which requires the future perfect \"will have completed\". The simple future does not express completion by that deadline.",
            "explanationZh": "by next June 表示在未来某一时点之前完成，因此需要将来完成时 will have completed。一般将来时无法表达“到那时已完成”。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-g12",
            "section": "Vocabulary in Context",
            "question": "The data ___ that the programme was effective.",
            "questionZh": "数据___该项目是有效的。",
            "options": [
              "suggest",
              "suggests",
              "is suggesting",
              "has suggest"
            ],
            "optionsZh": [
              "表明（复数）",
              "表明（第三人称单数）",
              "正表明（进行时）",
              "表明（错误形式）"
            ],
            "correctAnswer": 0,
            "explanation": "In academic English \"data\" is treated as a plural, so \"suggest\" is correct. \"Suggests\" treats it as singular, which is common in speech but inconsistent here.",
            "explanationZh": "在学术英语中 data 被视为复数，因此用 suggest。suggests 把它当单数，口语中常见，但此处不一致。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-g13",
            "section": "Vocabulary in Context",
            "question": "He would rather ___ at home tonight.",
            "questionZh": "他今晚宁愿___在家里。",
            "options": [
              "stay",
              "to stay",
              "staying",
              "stayed"
            ],
            "optionsZh": [
              "待着（原形）",
              "待着（不定式）",
              "待着（动名词）",
              "待着（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Would rather\" is followed by the bare infinitive \"stay\". The \"to stay\" option is a frequent error because many verbs take a to-infinitive.",
            "explanationZh": "would rather 后接不带 to 的动词原形 stay。“to stay”是常见错误，因为许多动词确实接 to 不定式。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toeic-g14",
            "section": "Vocabulary in Context",
            "question": "The teacher asked us to hand in the essay ___ Friday.",
            "questionZh": "老师让我们___星期五之前交作文。",
            "options": [
              "by",
              "until",
              "since",
              "for"
            ],
            "optionsZh": [
              "到……之前",
              "直到",
              "自从",
              "为了"
            ],
            "correctAnswer": 0,
            "explanation": "\"By Friday\" means no later than Friday. \"Until Friday\" would describe a continuing action, which does not fit a one-off submission.",
            "explanationZh": "by Friday 意为不迟于周五。until Friday 描述持续的动作，不适用于一次性提交。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "vocabulary"
          }
        ],
        "timeLimit": 18,
        "passingScore": 8
      },
      {
        "id": "mega4-toeic-reading-part-",
        "name": "Reading (Part 7)",
        "nameZh": "阅读（第七部分）",
        "description": "TOEIC Reading (Part 7) practice",
        "descriptionZh": "托业阅读（第七部分）练习",
        "questions": [
          {
            "id": "mega4-toeic-cq13",
            "section": "Reading (Part 7)",
            "question": "Blank (5): Supporters reply that (4) to information is not the same as access to a quiet, warm, staffed (5).",
            "questionZh": "第(5)空：Supporters reply that (4) to information is not the same as access to a quiet, warm, staffed (5).",
            "options": [
              "space",
              "effect",
              "community",
              "pollution"
            ],
            "optionsZh": [
              "太空",
              "影响",
              "社区",
              "污染"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (5) comes from a passage about public libraries, so \"space\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(5)空所在的句子出自关于公共图书馆的短文，因此只有“space”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-toeic-cq14",
            "section": "Reading (Part 7)",
            "question": "Blank (6): Libraries lend (6), but they also provide free (7), meeting rooms and heating.",
            "questionZh": "第(6)空：Libraries lend (6), but they also provide free (7), meeting rooms and heating.",
            "options": [
              "books",
              "policies",
              "networks",
              "languages"
            ],
            "optionsZh": [
              "书籍",
              "政策",
              "网络",
              "语言"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (6) comes from a passage about public libraries, so \"books\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(6)空所在的句子出自关于公共图书馆的短文，因此只有“books”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-toeic-cq15",
            "section": "Reading (Part 7)",
            "question": "Blank (7): Libraries lend (6), but they also provide free (7), meeting rooms and heating.",
            "questionZh": "第(7)空：Libraries lend (6), but they also provide free (7), meeting rooms and heating.",
            "options": [
              "internet",
              "condition",
              "energy",
              "production"
            ],
            "optionsZh": [
              "互联网",
              "条件",
              "能源",
              "生产"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (7) comes from a passage about public libraries, so \"internet\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(7)空所在的句子出自关于公共图书馆的短文，因此只有“internet”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-toeic-cq16",
            "section": "Reading (Part 7)",
            "question": "Blank (8): In many (8) the library is the only place where a resident can use a computer without paying.",
            "questionZh": "第(8)空：In many (8) the library is the only place where a resident can use a computer without paying.",
            "options": [
              "towns",
              "communities",
              "microplastics",
              "cities"
            ],
            "optionsZh": [
              "城镇",
              "社区",
              "微塑料",
              "城市"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (8) comes from a passage about public libraries, so \"towns\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(8)空所在的句子出自关于公共图书馆的短文，因此只有“towns”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "cloze"
          }
        ],
        "timeLimit": 6,
        "passingScore": 2
      }
    ],
    "totalQuestions": 57,
    "estimatedHours": 8
  },
  {
    "id": "mega4-duolingo",
    "name": "Duolingo English Test",
    "nameZh": "多邻国英语测试",
    "description": "Adaptive reading, listening, writing and speaking practice",
    "descriptionZh": "自适应阅读、听力、写作与口语练习",
    "icon": "🦉",
    "color": "from-lime-500 to-green-600",
    "sections": [
      {
        "id": "mega4-duolingo-reading",
        "name": "Reading",
        "nameZh": "阅读",
        "description": "Duolingo English Test Reading practice",
        "descriptionZh": "多邻国英语测试阅读练习",
        "questions": [
          {
            "id": "mega4-duolingo-r0-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It evaluates community theatre, noting both strengths and limits.",
              "It argues that the debate over community theatre has been settled.",
              "It compares community theatre with an unrelated historical event.",
              "It tells the story of one person who discovered community theatre."
            ],
            "optionsZh": [
              "它评估了社区剧场，既指出优势也指出局限。",
              "它主张关于社区剧场的争论已经尘埃落定。",
              "它把社区剧场与一个无关的历史事件进行比较。",
              "它讲述了一个发现社区剧场的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about community theatre and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于社区剧场的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r0-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Tickets are usually cheap, which makes theatre available to families on tight budgets.",
              "The main obstacle is land: a garden survives only while its lease is renewed.",
              "A community garden turns an unused city lot into beds for vegetables, herbs and flowers.",
              "Gardeners share tools, compost and watering duties through a simple rota."
            ],
            "optionsZh": [
              "门票通常便宜，使预算紧张的家庭也能看戏。",
              "主要障碍是土地：花园只有在租约续签时才能存活。",
              "社区花园把城市闲置地块变成种植蔬菜、香草和花卉的苗床。",
              "园丁们通过简单的轮值表共享工具、堆肥和浇水任务。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Tickets are usually cheap, which makes theatre available to families on tight budgets.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“门票通常便宜，使预算紧张的家庭也能看戏。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r0-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Rehearsals build friendships across ages and occupations.",
              "Funding is precarious, since grants and donations change from year to year.",
              "Professional theatres sometimes recruit talent discovered on these small stages.",
              "The main obstacle is land: a garden survives only while its lease is renewed."
            ],
            "optionsZh": [
              "排练在不同年龄和职业之间建立友谊。",
              "资金不稳定，因为补助和捐款年年变化。",
              "专业剧院有时会从这些小舞台招募被发现的才华。",
              "主要障碍是土地：花园只有在租约续签时才能存活。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r0-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n4. As used in the passage, the word \"Rehearsals\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n4. 文中“Rehearsals”一词最接近的意思是：",
            "options": [
              "a practice session before a performance",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "演出前的排练",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"Rehearsals\" refers to a practice session before a performance. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“Rehearsals”指的是演出前的排练。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r0-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n5. What is the author's tone toward community theatre?",
            "questionZh": "阅读短文并回答问题。\n\nCommunity theatre is often discussed in simple terms, but the reality is more complicated. Tickets are usually cheap, which makes theatre available to families on tight budgets. Rehearsals build friendships across ages and occupations. Funding is precarious, since grants and donations change from year to year. Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. Not everyone is convinced. They give local actors, carpenters and designers a chance to practise their craft. Taken together, these findings suggest that community theatre works best when expectations are realistic.\n\n5. 作者对社区剧场的语气是什么？",
            "options": [
              "Cautious but curious",
              "Aggressively negative",
              "Neutral to the point of apathy",
              "Overly admiring"
            ],
            "optionsZh": [
              "谨慎而好奇",
              "咄咄逼人的否定",
              "中立到冷漠",
              "过度赞赏"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r1-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It gives a balanced assessment of sleep and memory.",
              "It argues that the debate over sleep and memory has been settled.",
              "It compares sleep and memory with an unrelated historical event.",
              "It tells the story of one person who discovered sleep and memory."
            ],
            "optionsZh": [
              "它给出了对睡眠与记忆的平衡评估。",
              "它主张关于睡眠与记忆的争论已经尘埃落定。",
              "它把睡眠与记忆与一个无关的历史事件进行比较。",
              "它讲述了一个发现睡眠与记忆的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about sleep and memory and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于睡眠与记忆的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r1-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Short naps can also help, although their effect is smaller than a full night of rest.",
              "Remote work grew rapidly when offices closed during the pandemic.",
              "Many employees save the time and money they once spent commuting.",
              "Managers often worry that informal conversations disappear when teams are scattered."
            ],
            "optionsZh": [
              "短暂午睡也有帮助，尽管其效果小于整夜休息。",
              "疫情期间办公室关闭，远程办公迅速发展。",
              "许多员工省下了过去用于通勤的时间和金钱。",
              "管理者常常担心，团队分散后非正式交流就消失了。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Short naps can also help, although their effect is smaller than a full night of rest.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“短暂午睡也有帮助，尽管其效果小于整夜休息。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r1-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Late-night screen use delays sleep and shortens the deep stages that matter most for memory.",
              "Researchers caution that sleep cannot replace the effort of actually learning the material.",
              "During deep sleep the brain replays patterns recorded earlier in the day.",
              "Remote work grew rapidly when offices closed during the pandemic."
            ],
            "optionsZh": [
              "深夜使用屏幕会推迟睡眠，并缩短对记忆最重要的深度阶段。",
              "研究人员提醒，睡眠不能替代真正学习材料的努力。",
              "在深度睡眠期间，大脑会重放当天早些时候记录的模式。",
              "疫情期间办公室关闭，远程办公迅速发展。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r1-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n4. As used in the passage, the word \"consolidation\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n4. 文中“consolidation”一词最接近的意思是：",
            "options": [
              "the process of making memories more stable",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "使记忆更稳定的过程",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"consolidation\" refers to the process of making memories more stable. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“consolidation”指的是使记忆更稳定的过程。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r1-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n5. What is the author's tone toward sleep and memory?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, sleep and memory has moved from the margins of science policy to the centre of public debate. Short naps can also help, although their effect is smaller than a full night of rest. Late-night screen use delays sleep and shortens the deep stages that matter most for memory. Researchers caution that sleep cannot replace the effort of actually learning the material. During deep sleep the brain replays patterns recorded earlier in the day. This replay appears to strengthen connections between neurons, a process called consolidation. Not everyone is convinced. Participants who slept after studying a list of words recalled more of them the next morning. For policy makers, the lesson is that sleep and memory cannot be judged by a single number.\n\n5. 作者对睡眠与记忆的语气是什么？",
            "options": [
              "Measured and attentive",
              "Sarcastic and hostile",
              "Wholly uninterested",
              "Naively optimistic"
            ],
            "optionsZh": [
              "克制而专注",
              "讽刺敌意",
              "完全不感兴趣",
              "天真乐观"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r2-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It weighs the evidence for and against public libraries.",
              "It argues that the debate over public libraries has been settled.",
              "It compares public libraries with an unrelated historical event.",
              "It tells the story of one person who discovered public libraries."
            ],
            "optionsZh": [
              "它权衡了支持与反对公共图书馆的证据。",
              "它主张关于公共图书馆的争论已经尘埃落定。",
              "它把公共图书馆与一个无关的历史事件进行比较。",
              "它讲述了一个发现公共图书馆的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about public libraries and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于公共图书馆的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r2-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Supporters reply that access to information is not the same as access to a quiet, warm, staffed space.",
              "Many employees save the time and money they once spent commuting.",
              "Managers often worry that informal conversations disappear when teams are scattered.",
              "Surveys of software teams found that focused work improved while mentoring suffered."
            ],
            "optionsZh": [
              "支持者回应说，获取信息并不等于获得一个安静、温暖、有人员的空间。",
              "许多员工省下了过去用于通勤的时间和金钱。",
              "管理者常常担心，团队分散后非正式交流就消失了。",
              "对软件团队的调查发现，专注工作效率提高了，而指导却受到影响。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Supporters reply that access to information is not the same as access to a quiet, warm, staffed space.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“支持者回应说，获取信息并不等于获得一个安静、温暖、有人员的空间。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r2-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Visits to libraries have risen in several countries during economic downturns.",
              "Libraries lend books, but they also provide free internet, meeting rooms and heating.",
              "In many towns the library is the only place where a resident can use a computer without paying.",
              "Many employees save the time and money they once spent commuting."
            ],
            "optionsZh": [
              "在经济低迷时期，多个国家的图书馆到访量有所上升。",
              "图书馆借出书籍，但也提供免费网络、会议室和暖气。",
              "在许多城镇，图书馆是居民唯一可以免费使用电脑的地方。",
              "许多员工省下了过去用于通勤的时间和金钱。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r2-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n4. As used in the passage, the word \"redundant\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n4. 文中“redundant”一词最接近的意思是：",
            "options": [
              "no longer needed or useful",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "不再需要或有用",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"redundant\" refers to no longer needed or useful. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“redundant”指的是不再需要或有用。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-duolingo-r2-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n5. What is the author's tone toward public libraries?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with public libraries and they will describe both enthusiasm and frustration. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. In many towns the library is the only place where a resident can use a computer without paying. Librarians help people apply for jobs, tax forms and public services online. Not everyone is convinced. Some critics argue that libraries are redundant now that most information is online. Whether public libraries continues to grow will depend as much on public trust as on technology.\n\n5. 作者对公共图书馆的语气是什么？",
            "options": [
              "Objective yet engaged",
              "Bitterly dismissive",
              "Flat and uninterested",
              "Sweepingly positive"
            ],
            "optionsZh": [
              "客观而投入",
              "尖刻轻蔑",
              "平淡不感兴趣",
              "一味正面"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          }
        ],
        "timeLimit": 21,
        "passingScore": 9
      },
      {
        "id": "mega4-duolingo-grammar",
        "name": "Grammar",
        "nameZh": "语法",
        "description": "Duolingo English Test Grammar practice",
        "descriptionZh": "多邻国英语测试语法练习",
        "questions": [
          {
            "id": "mega4-duolingo-g0",
            "section": "Grammar",
            "question": "Rarely ___ such a convincing argument.",
            "questionZh": "我很少___如此有说服力的论证。",
            "options": [
              "have I heard",
              "I have heard",
              "I heard",
              "did I heard"
            ],
            "optionsZh": [
              "我听过（倒装）",
              "我听过（正常语序）",
              "我听过（一般过去）",
              "我听到（错误形式）"
            ],
            "correctAnswer": 0,
            "explanation": "A negative adverb \"Rarely\" at the front requires inversion: \"have I heard\". The uninverted order is wrong, and \"did I heard\" mixes an auxiliary with a past form.",
            "explanationZh": "否定副词 Rarely 置于句首需要倒装：have I heard。不倒装是错误的，did I heard 则把助动词与过去式混用。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g1",
            "section": "Grammar",
            "question": "The project, ___ cost exceeded the estimate, was delayed.",
            "questionZh": "这个项目___成本超出预算，因此被推迟了。",
            "options": [
              "whose",
              "which",
              "that",
              "who"
            ],
            "optionsZh": [
              "它的（所有格关系词）",
              "哪个",
              "那个",
              "谁"
            ],
            "correctAnswer": 0,
            "explanation": "\"Whose\" expresses possession: the project's cost. \"Which\" would need \"the cost of which\", and \"who\" refers only to people.",
            "explanationZh": "whose 表示所属关系：项目的成本。which 需要写成 the cost of which，而 who 只指人。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g2",
            "section": "Grammar",
            "question": "It was not until midnight ___ the results appeared.",
            "questionZh": "直到午夜，结果___出现。",
            "options": [
              "that",
              "when",
              "which",
              "then"
            ],
            "optionsZh": [
              "才（强调句连接词）",
              "当……时",
              "哪个",
              "然后"
            ],
            "correctAnswer": 0,
            "explanation": "This is an emphatic \"It was not until ... that ...\" structure, so \"that\" is required. \"When\" is a common trap because the sentence refers to time.",
            "explanationZh": "这是强调结构 It was not until...that...，因此必须用 that。因为句子涉及时间，when 是常见陷阱。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g3",
            "section": "Grammar",
            "question": "Neither of the answers ___ correct.",
            "questionZh": "两个答案都___正确的。",
            "options": [
              "is",
              "are",
              "were",
              "have"
            ],
            "optionsZh": [
              "是（单数）",
              "是（复数）",
              "是（复数过去）",
              "有"
            ],
            "correctAnswer": 0,
            "explanation": "\"Neither of\" takes a singular verb in formal English, so \"is\" is correct. \"Are\" is often heard in informal speech but is not accepted in the exam.",
            "explanationZh": "在正式英语中 neither of 后接单数动词，因此用 is。are 在口语中常见，但考试中不被接受。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g4",
            "section": "Grammar",
            "question": "The report that the committee reviewed ___ published last week.",
            "questionZh": "委员会审查的那份报告___上周出版。",
            "options": [
              "was",
              "were",
              "have",
              "be"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "有（复数）",
              "是（原形）"
            ],
            "correctAnswer": 0,
            "explanation": "The subject is the singular noun phrase \"The report\", so the singular past form \"was\" is required. \"Were\" would agree with a plural subject, which does not occur here.",
            "explanationZh": "主语是单数名词短语“The report”，因此需要单数过去式 was。were 只能与复数主语搭配，本句不适用。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g5",
            "section": "Grammar",
            "question": "Neither the students nor the teacher ___ aware of the change.",
            "questionZh": "学生和老师都没有意识到这一变化。",
            "options": [
              "was",
              "were",
              "have",
              "are"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "有（复数）",
              "是（复数现在式）"
            ],
            "correctAnswer": 0,
            "explanation": "With \"neither ... nor\", the verb agrees with the nearer subject, \"the teacher\", which is singular, so \"was\" is correct. \"Were\" would be right only if the nearest subject were plural.",
            "explanationZh": "在 neither...nor 结构中，动词与最近的主语一致，即单数的 the teacher，所以用 was。只有当最近的主语是复数时才用 were。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g6",
            "section": "Grammar",
            "question": "Only after the meeting ___ the final decision.",
            "questionZh": "直到会议之后，他们才宣布最终决定。",
            "options": [
              "did they announce",
              "they announced",
              "they announce",
              "do they announce"
            ],
            "optionsZh": [
              "他们宣布了（倒装）",
              "他们宣布了（正常语序）",
              "他们宣布（现在时）",
              "他们宣布（现在时倒装）"
            ],
            "correctAnswer": 0,
            "explanation": "A sentence beginning with \"Only after\" requires subject-verb inversion, and the past context needs \"did they announce\". The uninverted form \"they announced\" is grammatically wrong after this opening.",
            "explanationZh": "以 Only after 开头的句子需要主谓倒装，且表示过去，因此用 did they announce。不倒装的 they announced 在这个开头后不合语法。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g7",
            "section": "Grammar",
            "question": "The new policy is expected to ___ the cost of housing.",
            "questionZh": "新政策预计会___住房成本。",
            "options": [
              "reduce",
              "reduces",
              "reducing",
              "reduced"
            ],
            "optionsZh": [
              "降低（原形）",
              "降低（第三人称单数）",
              "降低（动名词）",
              "降低（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "After \"to\" in an infinitive, the base form \"reduce\" is required. \"Reduces\" is finite, \"reducing\" is a participle and \"reduced\" is past, none of which follow \"to\" here.",
            "explanationZh": "不定式 to 之后需要动词原形 reduce。reduces 是限定形式，reducing 是分词，reduced 是过去式，都不能用在这里。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "grammar"
          }
        ],
        "timeLimit": 11,
        "passingScore": 5
      },
      {
        "id": "mega4-duolingo-vocabulary",
        "name": "Vocabulary",
        "nameZh": "词汇",
        "description": "Duolingo English Test Vocabulary practice",
        "descriptionZh": "多邻国英语测试词汇练习",
        "questions": [
          {
            "id": "mega4-duolingo-v0",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Children who hear more _____, not just more words, develop larger vocabularies.\"",
            "questionZh": "选择最合适的词填空：“Children who hear more _____, not just more words, develop larger vocabularies.”",
            "options": [
              "conversation",
              "result",
              "factor",
              "change",
              "measure"
            ],
            "optionsZh": [
              "对话",
              "结果",
              "因素",
              "变化",
              "措施"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about early language learning, and \"conversation\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是早期语言学习，只有“conversation”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-duolingo-v1",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Scientists debate whether public money is better spent on Earth-bound problems.\"",
            "questionZh": "选择最合适的词填空：“Scientists debate whether public money is better spent on Earth-bound problems.”",
            "options": [
              "probe",
              "method",
              "benefit",
              "effect",
              "process"
            ],
            "optionsZh": [
              "探测器",
              "方法",
              "好处",
              "影响",
              "过程"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about space exploration, and \"probe\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是太空探索，只有“probe”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-duolingo-v2",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Volunteers report that the _____ give neighbours a reason to talk to one another.\"",
            "questionZh": "选择最合适的词填空：“Volunteers report that the _____ give neighbours a reason to talk to one another.”",
            "options": [
              "plots",
              "factors",
              "changes",
              "conditions",
              "methods"
            ],
            "optionsZh": [
              "（不符合上下文）plots",
              "因素",
              "变化",
              "条件",
              "方法"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about urban community gardens, and \"plots\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是城市社区花园，只有“plots”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-duolingo-v3",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Researchers caution that sleep cannot replace the effort of actually learning the _____.\"",
            "questionZh": "选择最合适的词填空：“Researchers caution that sleep cannot replace the effort of actually learning the _____.”",
            "options": [
              "material",
              "factor",
              "change",
              "process",
              "method"
            ],
            "optionsZh": [
              "材料",
              "因素",
              "变化",
              "过程",
              "方法"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about sleep and memory, and \"material\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是睡眠与记忆，只有“material”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-duolingo-v4",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Remote work grew rapidly when _____ closed during the pandemic.\"",
            "questionZh": "选择最合适的词填空：“Remote work grew rapidly when _____ closed during the pandemic.”",
            "options": [
              "offices",
              "costs",
              "measures",
              "methods",
              "factors"
            ],
            "optionsZh": [
              "办公室",
              "代价",
              "措施",
              "方法",
              "因素"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about remote work, and \"offices\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是远程办公，只有“offices”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-duolingo-v5",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Particles under five millimetres are called _____.\"",
            "questionZh": "选择最合适的词填空：“Particles under five millimetres are called _____.”",
            "options": [
              "microplastics",
              "changes",
              "conditions",
              "systems",
              "benefits"
            ],
            "optionsZh": [
              "微塑料",
              "变化",
              "条件",
              "系统",
              "好处"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about plastic pollution, and \"microplastics\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是塑料污染，只有“microplastics”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-duolingo-v6",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Switching between languages exercises _____ and planning, according to cognitive studies.\"",
            "questionZh": "选择最合适的词填空：“Switching between languages exercises _____ and planning, according to cognitive studies.”",
            "options": [
              "attention",
              "change",
              "process",
              "system",
              "benefit"
            ],
            "optionsZh": [
              "关注",
              "变化",
              "过程",
              "系统",
              "好处"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about bilingual education, and \"attention\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是双语教育，只有“attention”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-duolingo-v7",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Public fast chargers reduce range _____ on long journeys.\"",
            "questionZh": "选择最合适的词填空：“Public fast chargers reduce range _____ on long journeys.”",
            "options": [
              "anxiety",
              "effect",
              "result",
              "factor",
              "cost"
            ],
            "optionsZh": [
              "焦虑",
              "影响",
              "结果",
              "因素",
              "代价"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about electric vehicles, and \"anxiety\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是电动汽车，只有“anxiety”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-duolingo-v8",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Supporters reply that access to _____ is not the same as access to a quiet, warm, staffed space.\"",
            "questionZh": "选择最合适的词填空：“Supporters reply that access to _____ is not the same as access to a quiet, warm, staffed space.”",
            "options": [
              "information",
              "measure",
              "method",
              "benefit",
              "change"
            ],
            "optionsZh": [
              "信息",
              "措施",
              "方法",
              "好处",
              "变化"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about public libraries, and \"information\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是公共图书馆，只有“information”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-duolingo-v9",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Governments often support renewables through subsidies or guaranteed _____.\"",
            "questionZh": "选择最合适的词填空：“Governments often support renewables through subsidies or guaranteed _____.”",
            "options": [
              "prices",
              "results",
              "factors",
              "changes",
              "measures"
            ],
            "optionsZh": [
              "（不符合上下文）prices",
              "结果",
              "因素",
              "变化",
              "措施"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about renewable energy, and \"prices\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是可再生能源，只有“prices”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "vocabulary"
          }
        ],
        "timeLimit": 13,
        "passingScore": 6
      },
      {
        "id": "mega4-duolingo-cloze",
        "name": "Cloze",
        "nameZh": "完形填空",
        "description": "Duolingo English Test Cloze practice",
        "descriptionZh": "多邻国英语测试完形填空练习",
        "questions": [
          {
            "id": "mega4-duolingo-cq9",
            "section": "Cloze",
            "question": "Choose the word that best completes each blank.\n\nSpace (1) has attracted growing (2). Sending humans requires life support, (3) and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the (4) of reaching orbit. International (5) on the space station survived political tension. Space missions have produced (6) satellites, navigation (7) and new materials. Robotic (8) cost less than crewed missions and take greater risks.\n\nBlank (1): Space (1) has attracted growing (2).",
            "questionZh": "选择最合适的词填空。\n\nSpace (1) has attracted growing (2). Sending humans requires life support, (3) and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the (4) of reaching orbit. International (5) on the space station survived political tension. Space missions have produced (6) satellites, navigation (7) and new materials. Robotic (8) cost less than crewed missions and take greater risks.\n\n第(1)空：Space (1) has attracted growing (2).",
            "options": [
              "exploration",
              "pollution",
              "pressure",
              "water"
            ],
            "optionsZh": [
              "探索",
              "污染",
              "压力",
              "水"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (1) comes from a passage about space exploration, so \"exploration\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(1)空所在的句子出自关于太空探索的短文，因此只有“exploration”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-duolingo-cq10",
            "section": "Cloze",
            "question": "Blank (2): Space (1) has attracted growing (2).",
            "questionZh": "第(2)空：Space (1) has attracted growing (2).",
            "options": [
              "attention",
              "production",
              "storage",
              "irrigation"
            ],
            "optionsZh": [
              "关注",
              "生产",
              "储存",
              "灌溉"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (2) comes from a passage about space exploration, so \"attention\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(2)空所在的句子出自关于太空探索的短文，因此只有“attention”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-duolingo-cq11",
            "section": "Cloze",
            "question": "Blank (3): Sending humans requires life support, (3) and a way to return them.",
            "questionZh": "第(3)空：Sending humans requires life support, (3) and a way to return them.",
            "options": [
              "shielding",
              "production",
              "storage",
              "irrigation"
            ],
            "optionsZh": [
              "防护层",
              "生产",
              "储存",
              "灌溉"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (3) comes from a passage about space exploration, so \"shielding\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(3)空所在的句子出自关于太空探索的短文，因此只有“shielding”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-duolingo-cq12",
            "section": "Cloze",
            "question": "Blank (4): Private companies have lowered the (4) of reaching orbit.",
            "questionZh": "第(4)空：Private companies have lowered the (4) of reaching orbit.",
            "options": [
              "cost",
              "picture",
              "treatment",
              "language"
            ],
            "optionsZh": [
              "代价",
              "图景",
              "治疗",
              "语言"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (4) comes from a passage about space exploration, so \"cost\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(4)空所在的句子出自关于太空探索的短文，因此只有“cost”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-duolingo-cq13",
            "section": "Cloze",
            "question": "Blank (5): International (5) on the space station survived political tension.",
            "questionZh": "第(5)空：International (5) on the space station survived political tension.",
            "options": [
              "cooperation",
              "picture",
              "treatment",
              "language"
            ],
            "optionsZh": [
              "合作",
              "图景",
              "治疗",
              "语言"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (5) comes from a passage about space exploration, so \"cooperation\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(5)空所在的句子出自关于太空探索的短文，因此只有“cooperation”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-duolingo-cq14",
            "section": "Cloze",
            "question": "Blank (6): Space missions have produced (6) satellites, navigation (7) and new materials.",
            "questionZh": "第(6)空：Space missions have produced (6) satellites, navigation (7) and new materials.",
            "options": [
              "weather",
              "activity",
              "scarcity",
              "child"
            ],
            "optionsZh": [
              "天气",
              "活动",
              "短缺",
              "孩子"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (6) comes from a passage about space exploration, so \"weather\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(6)空所在的句子出自关于太空探索的短文，因此只有“weather”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-duolingo-cq15",
            "section": "Cloze",
            "question": "Blank (7): Space missions have produced (6) satellites, navigation (7) and new materials.",
            "questionZh": "第(7)空：Space missions have produced (6) satellites, navigation (7) and new materials.",
            "options": [
              "systems",
              "employees",
              "wheels",
              "storms"
            ],
            "optionsZh": [
              "系统",
              "员工",
              "车轮",
              "风暴"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (7) comes from a passage about space exploration, so \"systems\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(7)空所在的句子出自关于太空探索的短文，因此只有“systems”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-duolingo-cq16",
            "section": "Cloze",
            "question": "Blank (8): Robotic (8) cost less than crewed missions and take greater risks.",
            "questionZh": "第(8)空：Robotic (8) cost less than crewed missions and take greater risks.",
            "options": [
              "probes",
              "employees",
              "wheels",
              "storms"
            ],
            "optionsZh": [
              "探测器",
              "员工",
              "车轮",
              "风暴"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (8) comes from a passage about space exploration, so \"probes\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(8)空所在的句子出自关于太空探索的短文，因此只有“probes”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "cloze"
          }
        ],
        "timeLimit": 11,
        "passingScore": 5
      },
      {
        "id": "mega4-duolingo-listening",
        "name": "Listening",
        "nameZh": "听力",
        "description": "Duolingo English Test Listening practice",
        "descriptionZh": "多邻国英语测试听力练习",
        "questions": [
          {
            "id": "mega4-duolingo-l0-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about urban community gardens.\n\nProfessor: A community garden turns an unused city lot into beds for vegetables, herbs and flowers. Gardeners share tools, compost and watering duties through a simple rota. Studies in several cities found that households near a garden ate more fresh produce. Of course, the main obstacle is land: a garden survives only while its lease is renewed. Whether urban community gardens continues to grow will depend as much on public trust as on technology.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about urban community gardens.\n\nProfessor: A community garden turns an unused city lot into beds for vegetables, herbs and flowers. Gardeners share tools, compost and watering duties through a simple rota. Studies in several cities found that households near a garden ate more fresh produce. Of course, the main obstacle is land: a garden survives only while its lease is renewed. Whether urban community gardens continues to grow will depend as much on public trust as on technology.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding urban community gardens",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕城市社区花园的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces urban community gardens, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "这段独白围绕城市社区花园展开：讲者说「Studies in several cities found that households near a garden ate more fresh produce」，又补充「Of course, the main obstacle is land: a garden survives only while its lease is renewed」，主旨自然对应「围绕城市社区花园的主要问题」。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "listening"
          },
          {
            "id": "mega4-duolingo-l0-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about urban community gardens.\n\nProfessor: A community garden turns an unused city lot into beds for vegetables, herbs and flowers. Gardeners share tools, compost and watering duties through a simple rota. Studies in several cities found that households near a garden ate more fresh produce. Of course, the main obstacle is land: a garden survives only while its lease is renewed. Whether urban community gardens continues to grow will depend as much on public trust as on technology.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about urban community gardens.\n\nProfessor: A community garden turns an unused city lot into beds for vegetables, herbs and flowers. Gardeners share tools, compost and watering duties through a simple rota. Studies in several cities found that households near a garden ate more fresh produce. Of course, the main obstacle is land: a garden survives only while its lease is renewed. Whether urban community gardens continues to grow will depend as much on public trust as on technology.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Gardeners share tools, compost and watering duties through a simple rota.",
              "Studies link regular volunteering with better mental health and stronger social ties.",
              "Organisations benefit from extra hands, but training volunteers also costs time.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "园丁们通过简单的轮值表共享工具、堆肥和浇水任务。",
              "研究把定期志愿服务与更好的心理健康和更强的社会联系联系起来。",
              "组织受益于额外的人手，但培训志愿者也要花费时间。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Gardeners share tools, compost and watering duties through a simple rota.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“园丁们通过简单的轮值表共享工具、堆肥和浇水任务。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "listening"
          },
          {
            "id": "mega4-duolingo-l0-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about urban community gardens.\n\nProfessor: A community garden turns an unused city lot into beds for vegetables, herbs and flowers. Gardeners share tools, compost and watering duties through a simple rota. Studies in several cities found that households near a garden ate more fresh produce. Of course, the main obstacle is land: a garden survives only while its lease is renewed. Whether urban community gardens continues to grow will depend as much on public trust as on technology.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about urban community gardens.\n\nProfessor: A community garden turns an unused city lot into beds for vegetables, herbs and flowers. Gardeners share tools, compost and watering duties through a simple rota. Studies in several cities found that households near a garden ate more fresh produce. Of course, the main obstacle is land: a garden survives only while its lease is renewed. Whether urban community gardens continues to grow will depend as much on public trust as on technology.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to urban community gardens",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对城市社区花园的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-duolingo-l1-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about sleep and memory.\n\nProfessor: This replay appears to strengthen connections between neurons, a process called consolidation. Participants who slept after studying a list of words recalled more of them the next morning. Short naps can also help, although their effect is smaller than a full night of rest. Of course, during deep sleep the brain replays patterns recorded earlier in the day. Taken together, these findings suggest that sleep and memory works best when expectations are realistic.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about sleep and memory.\n\nProfessor: This replay appears to strengthen connections between neurons, a process called consolidation. Participants who slept after studying a list of words recalled more of them the next morning. Short naps can also help, although their effect is smaller than a full night of rest. Of course, during deep sleep the brain replays patterns recorded earlier in the day. Taken together, these findings suggest that sleep and memory works best when expectations are realistic.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding sleep and memory",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕睡眠与记忆的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces sleep and memory, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "录音先说「Taken together, these findings suggest that sleep and memory works best when expectations are realistic」，又提到「This replay appears to strengthen connections between neurons, a process called consolidation」这样的局限，说明主题是睡眠与记忆，对应选项「围绕睡眠与记忆的主要问题」。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "listening"
          },
          {
            "id": "mega4-duolingo-l1-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about sleep and memory.\n\nProfessor: This replay appears to strengthen connections between neurons, a process called consolidation. Participants who slept after studying a list of words recalled more of them the next morning. Short naps can also help, although their effect is smaller than a full night of rest. Of course, during deep sleep the brain replays patterns recorded earlier in the day. Taken together, these findings suggest that sleep and memory works best when expectations are realistic.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about sleep and memory.\n\nProfessor: This replay appears to strengthen connections between neurons, a process called consolidation. Participants who slept after studying a list of words recalled more of them the next morning. Short naps can also help, although their effect is smaller than a full night of rest. Of course, during deep sleep the brain replays patterns recorded earlier in the day. Taken together, these findings suggest that sleep and memory works best when expectations are realistic.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Participants who slept after studying a list of words recalled more of them the next morning.",
              "Corals and shellfish build shells from calcium carbonate, which dissolves more easily in acidic water.",
              "Laboratory studies show thinner shells and slower growth under high carbon dioxide.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "学习单词表后睡觉的参与者第二天早上能回忆起更多单词。",
              "珊瑚和贝类用碳酸钙建造外壳，而碳酸钙在酸性水中更容易溶解。",
              "实验室研究表明，在高二氧化碳环境下，外壳更薄、生长更慢。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Participants who slept after studying a list of words recalled more of them the next morning.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“学习单词表后睡觉的参与者第二天早上能回忆起更多单词。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "listening"
          },
          {
            "id": "mega4-duolingo-l1-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about sleep and memory.\n\nProfessor: This replay appears to strengthen connections between neurons, a process called consolidation. Participants who slept after studying a list of words recalled more of them the next morning. Short naps can also help, although their effect is smaller than a full night of rest. Of course, during deep sleep the brain replays patterns recorded earlier in the day. Taken together, these findings suggest that sleep and memory works best when expectations are realistic.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about sleep and memory.\n\nProfessor: This replay appears to strengthen connections between neurons, a process called consolidation. Participants who slept after studying a list of words recalled more of them the next morning. Short naps can also help, although their effect is smaller than a full night of rest. Of course, during deep sleep the brain replays patterns recorded earlier in the day. Taken together, these findings suggest that sleep and memory works best when expectations are realistic.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to sleep and memory",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对睡眠与记忆的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "listening"
          }
        ],
        "timeLimit": 9,
        "passingScore": 4
      },
      {
        "id": "mega4-duolingo-writing",
        "name": "Writing",
        "nameZh": "写作",
        "description": "Duolingo English Test Writing practice",
        "descriptionZh": "多邻国英语测试写作练习",
        "questions": [
          {
            "id": "mega4-duolingo-w0",
            "section": "Writing",
            "question": "Write about a photograph in your mind: describe a busy market in five sentences.",
            "questionZh": "用五句话描述你想象中的一张照片：热闹的市场。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "easy",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-duolingo-w1",
            "section": "Writing",
            "question": "Some people learn better alone; others learn better in groups. Which do you prefer? Write at least 80 words.",
            "questionZh": "有些人独自学习效果更好，有些人在小组中更好。你更喜欢哪种？写至少80词。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "medium",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-duolingo-w2",
            "section": "Writing",
            "question": "Read the sentence and continue the story for three or four sentences: \"The train stopped in a town nobody had heard of.\"",
            "questionZh": "阅读句子并续写三四句：“火车停在一个谁也没听说过的小镇。”",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "hard",
            "estimatedTime": 300,
            "type": "writing"
          }
        ],
        "timeLimit": 15,
        "passingScore": 2
      },
      {
        "id": "mega4-duolingo-grammar-extended-",
        "name": "Grammar (Extended)",
        "nameZh": "语法（进阶）",
        "description": "Duolingo English Test Grammar (Extended) practice",
        "descriptionZh": "多邻国英语测试语法（进阶）练习",
        "questions": [
          {
            "id": "mega4-duolingo-g8",
            "section": "Grammar (Extended)",
            "question": "If I ___ more time, I would join the project.",
            "questionZh": "如果我___更多时间，我就会加入这个项目。",
            "options": [
              "had",
              "have",
              "has",
              "having"
            ],
            "optionsZh": [
              "有（过去式，虚拟）",
              "有（原形）",
              "有（第三人称单数）",
              "有（现在分词）"
            ],
            "correctAnswer": 0,
            "explanation": "This is a second conditional: past subjunctive \"had\" in the if-clause pairs with \"would join\". \"Have\" would make a present-tense condition that does not match \"would\".",
            "explanationZh": "这是第二条件句：if 从句用过去式虚拟 had，主句用 would join。若用 have，则条件句为现在时，与 would 不匹配。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g9",
            "section": "Grammar (Extended)",
            "question": "The scientist devoted her career to ___ a cure.",
            "questionZh": "这位科学家把职业生涯奉献给___一种疗法。",
            "options": [
              "finding",
              "find",
              "found",
              "finds"
            ],
            "optionsZh": [
              "寻找（动名词）",
              "寻找（原形）",
              "找到（过去式）",
              "寻找（第三人称单数）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Devote ... to\" takes a gerund, so \"finding\" is correct. The bare infinitive \"find\" is a common trap because \"to\" is also the infinitive marker.",
            "explanationZh": "devote...to 中的 to 是介词，后接动名词，因此用 finding。原形 find 是常见陷阱，因为 to 也可能是动词不定式符号。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g10",
            "section": "Grammar (Extended)",
            "question": "Not only ___ the deadline, but the team also exceeded the budget.",
            "questionZh": "团队不仅___截止日期，还超支了预算。",
            "options": [
              "did they miss",
              "they missed",
              "they miss",
              "do they miss"
            ],
            "optionsZh": [
              "他们错过了（倒装）",
              "他们错过了（正常语序）",
              "他们错过（现在时）",
              "他们错过（现在时倒装）"
            ],
            "correctAnswer": 0,
            "explanation": "When \"Not only\" opens the sentence, the auxiliary moves before the subject: \"did they miss\". The uninverted \"they missed\" is the most tempting wrong choice.",
            "explanationZh": "Not only 置于句首时，助动词要移到主语之前，即 did they miss。不倒装的 they missed 是最容易误选的选项。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g11",
            "section": "Grammar (Extended)",
            "question": "The number of visitors ___ steadily since the museum reopened.",
            "questionZh": "自博物馆重开以来，参观者人数___稳定上升。",
            "options": [
              "has risen",
              "have risen",
              "are rising",
              "rise"
            ],
            "optionsZh": [
              "已经上升（单数完成时）",
              "已经上升（复数完成时）",
              "正在上升（复数）",
              "上升（原形）"
            ],
            "correctAnswer": 0,
            "explanation": "The subject is \"The number\", which is singular, so \"has risen\" is correct. \"Have risen\" wrongly agrees with \"visitors\" rather than with \"the number\".",
            "explanationZh": "主语是单数的 the number，因此用 has risen。have risen 误与 visitors 一致，而不是与 the number 一致。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g12",
            "section": "Grammar (Extended)",
            "question": "She is used to ___ up early.",
            "questionZh": "她习惯了___早起。",
            "options": [
              "getting",
              "get",
              "got",
              "gets"
            ],
            "optionsZh": [
              "起床（动名词）",
              "起床（原形）",
              "起床（过去式）",
              "起床（第三人称单数）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Be used to\" means \"be accustomed to\" and is followed by a gerund, so \"getting\" is right. Do not confuse it with \"used to get up\", which describes a past habit.",
            "explanationZh": "be used to 意为“习惯于”，后接动名词，因此用 getting。不要与表示过去习惯的 used to get up 混淆。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g13",
            "section": "Grammar (Extended)",
            "question": "The proposal, ___ was published last year, won a prize.",
            "questionZh": "那本去年出版的提案获得了奖项。",
            "options": [
              "which",
              "who",
              "where",
              "what"
            ],
            "optionsZh": [
              "哪个（指物）",
              "谁（指人）",
              "哪里",
              "什么"
            ],
            "correctAnswer": 0,
            "explanation": "The relative pronoun refers to a thing, so \"which\" is correct. \"Who\" refers to people, \"where\" to places, and \"what\" cannot head a non-defining relative clause.",
            "explanationZh": "关系代词指物，因此用 which。who 指人，where 指地点，what 不能引导非限制性定语从句。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-duolingo-g14",
            "section": "Grammar (Extended)",
            "question": "Hardly ___ the room when the phone rang.",
            "questionZh": "她刚___房间，电话就响了。",
            "options": [
              "had she entered",
              "she had entered",
              "did she enter",
              "she entered"
            ],
            "optionsZh": [
              "她刚进入（倒装）",
              "她已进入（正常语序）",
              "她进入（倒装）",
              "她进入（正常语序）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Hardly\" at the beginning triggers inversion with the past perfect: \"had she entered\". The uninverted form and the simple past forms break the \"hardly ... when\" pattern.",
            "explanationZh": "Hardly 置于句首时，用过去完成时并倒装：had she entered。不倒装形式或一般过去时都破坏了 hardly...when 的搭配。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          }
        ],
        "timeLimit": 10,
        "passingScore": 4
      }
    ],
    "totalQuestions": 57,
    "estimatedHours": 6
  },
  {
    "id": "mega4-ket",
    "name": "Cambridge A2 Key (KET)",
    "nameZh": "剑桥A2 Key",
    "description": "A2 Key reading, writing, listening and speaking practice",
    "descriptionZh": "A2 Key 阅读、写作、听力与口语练习",
    "icon": "🔑",
    "color": "from-amber-500 to-orange-600",
    "sections": [
      {
        "id": "mega4-ket-reading-and-writing",
        "name": "Reading and Writing",
        "nameZh": "阅读与写作",
        "description": "Cambridge A2 Key (KET) Reading and Writing practice",
        "descriptionZh": "剑桥A2 Key阅读与写作练习",
        "questions": [
          {
            "id": "mega4-ket-r0-q1",
            "section": "Reading and Writing",
            "question": "Read the passage below and answer questions 1-8.\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It gives a balanced assessment of digital privacy.",
              "It argues that the debate over digital privacy has been settled.",
              "It compares digital privacy with an unrelated historical event.",
              "It tells the story of one person who discovered digital privacy."
            ],
            "optionsZh": [
              "它给出了对数字隐私的平衡评估。",
              "它主张关于数字隐私的争论已经尘埃落定。",
              "它把数字隐私与一个无关的历史事件进行比较。",
              "它讲述了一个发现数字隐私的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about digital privacy and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于数字隐私的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r0-q2",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Data collected for one purpose is often reused for another.",
              "Overfishing removes the fish that clean the reef and keep algae in check.",
              "Marine reserves that ban fishing allow reefs to recover more quickly.",
              "Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species."
            ],
            "optionsZh": [
              "为一个目的收集的数据常被用于另一个目的。",
              "过度捕捞移除了清理礁石并控制藻类的鱼类。",
              "禁止捕捞的海洋保护区使珊瑚礁恢复得更快。",
              "珊瑚礁覆盖不到海底的百分之一，却庇护着四分之一的海洋物种。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Data collected for one purpose is often reused for another.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“为一个目的收集的数据常被用于另一个目的。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r0-q3",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Encryption protects messages in transit, but not the person at either end.",
              "Laws such as the GDPR require companies to explain what they collect and why.",
              "Users can reduce exposure, but the burden should not fall on them alone.",
              "Overfishing removes the fish that clean the reef and keep algae in check."
            ],
            "optionsZh": [
              "加密保护传输中的消息，却不保护两端的人。",
              "像GDPR这样的法律要求公司说明收集什么以及为何收集。",
              "用户可以降低暴露风险，但责任不应只落在他们身上。",
              "过度捕捞移除了清理礁石并控制藻类的鱼类。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r0-q4",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n4. As used in the passage, the word \"Encryption\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n4. 文中“Encryption”一词最接近的意思是：",
            "options": [
              "converting data into a code that others cannot read",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "把数据转换为他人无法读取的代码",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"Encryption\" refers to converting data into a code that others cannot read. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“Encryption”指的是把数据转换为他人无法读取的代码。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r0-q5",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n5. What is the author's tone toward digital privacy?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with digital privacy and they will describe both enthusiasm and frustration. Data collected for one purpose is often reused for another. Encryption protects messages in transit, but not the person at either end. Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Not everyone is convinced. Most free services are paid for, indirectly, by advertising based on personal data. Whether digital privacy continues to grow will depend as much on public trust as on technology.\n\n5. 作者对数字隐私的语气是什么？",
            "options": [
              "Even-handed yet engaged",
              "Openly contemptuous",
              "Detached to the point of boredom",
              "Blindly enthusiastic"
            ],
            "optionsZh": [
              "公正而投入",
              "公开蔑视",
              "冷淡到无聊",
              "盲目热情"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r1-q1",
            "section": "Reading and Writing",
            "question": "Read the passage below and answer questions 1-8.\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It weighs the evidence for and against coral reefs.",
              "It argues that the debate over coral reefs has been settled.",
              "It compares coral reefs with an unrelated historical event.",
              "It tells the story of one person who discovered coral reefs."
            ],
            "optionsZh": [
              "它权衡了支持与反对珊瑚礁的证据。",
              "它主张关于珊瑚礁的争论已经尘埃落定。",
              "它把珊瑚礁与一个无关的历史事件进行比较。",
              "它讲述了一个发现珊瑚礁的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about coral reefs and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于珊瑚礁的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r1-q2",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Bleached coral can recover if temperatures fall again within a few weeks.",
              "Some cities now publish noise maps to guide planning decisions.",
              "Traffic, construction and aircraft expose millions of people to high sound levels.",
              "Prolonged noise raises blood pressure and disturbs sleep."
            ],
            "optionsZh": [
              "如果温度在几周内再次下降，白化的珊瑚可以恢复。",
              "一些城市现在发布噪音地图来指导规划决策。",
              "交通、施工和飞机使数百万人暴露在高声级中。",
              "长时间的噪音会升高血压并干扰睡眠。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Bleached coral can recover if temperatures fall again within a few weeks.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“如果温度在几周内再次下降，白化的珊瑚可以恢复。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r1-q3",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Overfishing removes the fish that clean the reef and keep algae in check.",
              "Marine reserves that ban fishing allow reefs to recover more quickly.",
              "Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species.",
              "Some cities now publish noise maps to guide planning decisions."
            ],
            "optionsZh": [
              "过度捕捞移除了清理礁石并控制藻类的鱼类。",
              "禁止捕捞的海洋保护区使珊瑚礁恢复得更快。",
              "珊瑚礁覆盖不到海底的百分之一，却庇护着四分之一的海洋物种。",
              "一些城市现在发布噪音地图来指导规划决策。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r1-q4",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n4. As used in the passage, the word \"algae\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n4. 文中“algae”一词最接近的意思是：",
            "options": [
              "simple plants that grow in water",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "生长在水中的简单植物",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"algae\" refers to simple plants that grow in water. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“algae”指的是生长在水中的简单植物。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r1-q5",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n5. What is the author's tone toward coral reefs?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over coral reefs usually generates more heat than light, so it is worth examining the evidence. Bleached coral can recover if temperatures fall again within a few weeks. Overfishing removes the fish that clean the reef and keep algae in check. Marine reserves that ban fishing allow reefs to recover more quickly. Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. Not everyone is convinced. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Taken together, these findings suggest that coral reefs works best when expectations are realistic.\n\n5. 作者对珊瑚礁的语气是什么？",
            "options": [
              "Cautious but curious",
              "Aggressively negative",
              "Neutral to the point of apathy",
              "Overly admiring"
            ],
            "optionsZh": [
              "谨慎而好奇",
              "咄咄逼人的否定",
              "中立到冷漠",
              "过度赞赏"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r2-q1",
            "section": "Reading and Writing",
            "question": "Read the passage below and answer questions 1-8.\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It examines space exploration from more than one angle.",
              "It argues that the debate over space exploration has been settled.",
              "It compares space exploration with an unrelated historical event.",
              "It tells the story of one person who discovered space exploration."
            ],
            "optionsZh": [
              "它从多个角度考察太空探索。",
              "它主张关于太空探索的争论已经尘埃落定。",
              "它把太空探索与一个无关的历史事件进行比较。",
              "它讲述了一个发现太空探索的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about space exploration and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于太空探索的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r2-q2",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Private companies have lowered the cost of reaching orbit.",
              "Traffic, construction and aircraft expose millions of people to high sound levels.",
              "Prolonged noise raises blood pressure and disturbs sleep.",
              "It is not only the volume but the unpredictability of a sound that keeps people awake."
            ],
            "optionsZh": [
              "私营公司降低了进入轨道的成本。",
              "交通、施工和飞机使数百万人暴露在高声级中。",
              "长时间的噪音会升高血压并干扰睡眠。",
              "让人保持清醒的不仅是音量，还有声音的不可预测性。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Private companies have lowered the cost of reaching orbit.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“私营公司降低了进入轨道的成本。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r2-q3",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "International cooperation on the space station survived political tension.",
              "Space missions have produced weather satellites, navigation systems and new materials.",
              "Robotic probes cost less than crewed missions and take greater risks.",
              "Traffic, construction and aircraft expose millions of people to high sound levels."
            ],
            "optionsZh": [
              "空间站上的国际合作在政治紧张中得以维持。",
              "太空任务产生了气象卫星、导航系统和新材料。",
              "机器人探测器成本低于载人任务，且能承担更大风险。",
              "交通、施工和飞机使数百万人暴露在高声级中。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r2-q4",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n4. As used in the passage, the word \"probes\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n4. 文中“probes”一词最接近的意思是：",
            "options": [
              "an unmanned craft sent to explore",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "送往探索的无人飞行器",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"probes\" refers to an unmanned craft sent to explore. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“probes”指的是送往探索的无人飞行器。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-ket-r2-q5",
            "section": "Reading and Writing",
            "question": "Read the passage and answer the question.\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n5. What is the author's tone toward space exploration?",
            "questionZh": "阅读短文并回答问题。\n\nSpace exploration is often discussed in simple terms, but the reality is more complicated. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Space missions have produced weather satellites, navigation systems and new materials. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Not everyone is convinced. Scientists debate whether public money is better spent on Earth-bound problems. For policy makers, the lesson is that space exploration cannot be judged by a single number.\n\n5. 作者对太空探索的语气是什么？",
            "options": [
              "Measured and attentive",
              "Sarcastic and hostile",
              "Wholly uninterested",
              "Naively optimistic"
            ],
            "optionsZh": [
              "克制而专注",
              "讽刺敌意",
              "完全不感兴趣",
              "天真乐观"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          }
        ],
        "timeLimit": 21,
        "passingScore": 9
      },
      {
        "id": "mega4-ket-listening",
        "name": "Listening",
        "nameZh": "听力",
        "description": "Cambridge A2 Key (KET) Listening practice",
        "descriptionZh": "剑桥A2 Key听力练习",
        "questions": [
          {
            "id": "mega4-ket-l0-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about urban cycling.\n\nProfessor: Cities that built networks first saw the number of riders rise quickly. Bicycles take far less space than cars, both on roads and when parked. Protected lanes reduce accidents more than painted lines do. Of course, winter weather and long distances remain barriers for many commuters. For policy makers, the lesson is that urban cycling cannot be judged by a single number.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about urban cycling.\n\nProfessor: Cities that built networks first saw the number of riders rise quickly. Bicycles take far less space than cars, both on roads and when parked. Protected lanes reduce accidents more than painted lines do. Of course, winter weather and long distances remain barriers for many commuters. For policy makers, the lesson is that urban cycling cannot be judged by a single number.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding urban cycling",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕城市骑行的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces urban cycling, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "录音中的「Of course, winter weather and long distances remain barriers for many commuters」点出了城市骑行的局限，而开头则描述其表现，因此主旨为「围绕城市骑行的主要问题」。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-ket-l0-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about urban cycling.\n\nProfessor: Cities that built networks first saw the number of riders rise quickly. Bicycles take far less space than cars, both on roads and when parked. Protected lanes reduce accidents more than painted lines do. Of course, winter weather and long distances remain barriers for many commuters. For policy makers, the lesson is that urban cycling cannot be judged by a single number.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about urban cycling.\n\nProfessor: Cities that built networks first saw the number of riders rise quickly. Bicycles take far less space than cars, both on roads and when parked. Protected lanes reduce accidents more than painted lines do. Of course, winter weather and long distances remain barriers for many commuters. For policy makers, the lesson is that urban cycling cannot be judged by a single number.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Bicycles take far less space than cars, both on roads and when parked.",
              "Remote work grew rapidly when offices closed during the pandemic.",
              "Many employees save the time and money they once spent commuting.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "自行车无论行驶还是停放，占用的空间都远少于汽车。",
              "疫情期间办公室关闭，远程办公迅速发展。",
              "许多员工省下了过去用于通勤的时间和金钱。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Bicycles take far less space than cars, both on roads and when parked.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“自行车无论行驶还是停放，占用的空间都远少于汽车。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "listening"
          },
          {
            "id": "mega4-ket-l0-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about urban cycling.\n\nProfessor: Cities that built networks first saw the number of riders rise quickly. Bicycles take far less space than cars, both on roads and when parked. Protected lanes reduce accidents more than painted lines do. Of course, winter weather and long distances remain barriers for many commuters. For policy makers, the lesson is that urban cycling cannot be judged by a single number.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about urban cycling.\n\nProfessor: Cities that built networks first saw the number of riders rise quickly. Bicycles take far less space than cars, both on roads and when parked. Protected lanes reduce accidents more than painted lines do. Of course, winter weather and long distances remain barriers for many commuters. For policy makers, the lesson is that urban cycling cannot be judged by a single number.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to urban cycling",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对城市骑行的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "listening"
          },
          {
            "id": "mega4-ket-l1-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about coral reefs.\n\nProfessor: Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Of course, marine reserves that ban fishing allow reefs to recover more quickly. Whether coral reefs continues to grow will depend as much on public trust as on technology.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about coral reefs.\n\nProfessor: Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Of course, marine reserves that ban fishing allow reefs to recover more quickly. Whether coral reefs continues to grow will depend as much on public trust as on technology.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding coral reefs",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕珊瑚礁的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces coral reefs, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "讲座谈到「Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species」，并进一步指出「Coral is an animal that lives with tiny algae partners inside its tissues」，整段都在讨论珊瑚礁的问题，因此主旨题选「围绕珊瑚礁的主要问题」；其他选项录音里没有提及。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "listening"
          },
          {
            "id": "mega4-ket-l1-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about coral reefs.\n\nProfessor: Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Of course, marine reserves that ban fishing allow reefs to recover more quickly. Whether coral reefs continues to grow will depend as much on public trust as on technology.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about coral reefs.\n\nProfessor: Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Of course, marine reserves that ban fishing allow reefs to recover more quickly. Whether coral reefs continues to grow will depend as much on public trust as on technology.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Coral is an animal that lives with tiny algae partners inside its tissues.",
              "Particles under five millimetres are called microplastics.",
              "Rivers carry much of this debris from inland cities to the sea.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "珊瑚是一种与微小藻类共生在组织内的动物。",
              "直径小于五毫米的颗粒被称为微塑料。",
              "河流把大部分这类碎屑从内陆城市带到海洋。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Coral is an animal that lives with tiny algae partners inside its tissues.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“珊瑚是一种与微小藻类共生在组织内的动物。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-ket-l1-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about coral reefs.\n\nProfessor: Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Of course, marine reserves that ban fishing allow reefs to recover more quickly. Whether coral reefs continues to grow will depend as much on public trust as on technology.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about coral reefs.\n\nProfessor: Reefs cover less than one percent of the ocean floor but shelter a quarter of marine species. Coral is an animal that lives with tiny algae partners inside its tissues. When water grows too warm, the coral expels the algae and turns white, a process called bleaching. Of course, marine reserves that ban fishing allow reefs to recover more quickly. Whether coral reefs continues to grow will depend as much on public trust as on technology.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to coral reefs",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对珊瑚礁的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "listening"
          }
        ],
        "timeLimit": 8,
        "passingScore": 4
      },
      {
        "id": "mega4-ket-grammar-vocabulary",
        "name": "Grammar & Vocabulary",
        "nameZh": "语法与词汇",
        "description": "Cambridge A2 Key (KET) Grammar & Vocabulary practice",
        "descriptionZh": "剑桥A2 Key语法与词汇练习",
        "questions": [
          {
            "id": "mega4-ket-g0",
            "section": "Grammar & Vocabulary",
            "question": "The more you practise, ___ confident you become.",
            "questionZh": "你练习得越多，就会变得___自信。",
            "options": [
              "the more",
              "more",
              "the most",
              "most"
            ],
            "optionsZh": [
              "越（the more）",
              "更",
              "最（the most）",
              "最"
            ],
            "correctAnswer": 0,
            "explanation": "The \"the more ... the more ...\" construction requires the article \"the\" in both clauses. \"More confident\" alone loses the parallel structure.",
            "explanationZh": "“the more...the more...”结构在两个分句中都需要 the。只用 more confident 会失去平行结构。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g1",
            "section": "Grammar & Vocabulary",
            "question": "By next June, they ___ the bridge.",
            "questionZh": "到明年六月，他们___这座桥。",
            "options": [
              "will have completed",
              "will complete",
              "completed",
              "have completed"
            ],
            "optionsZh": [
              "将已经完成（将来完成时）",
              "将完成（一般将来时）",
              "完成了（过去式）",
              "已经完成（现在完成时）"
            ],
            "correctAnswer": 0,
            "explanation": "\"By next June\" marks completion before a future point, which requires the future perfect \"will have completed\". The simple future does not express completion by that deadline.",
            "explanationZh": "by next June 表示在未来某一时点之前完成，因此需要将来完成时 will have completed。一般将来时无法表达“到那时已完成”。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g2",
            "section": "Grammar & Vocabulary",
            "question": "The data ___ that the programme was effective.",
            "questionZh": "数据___该项目是有效的。",
            "options": [
              "suggest",
              "suggests",
              "is suggesting",
              "has suggest"
            ],
            "optionsZh": [
              "表明（复数）",
              "表明（第三人称单数）",
              "正表明（进行时）",
              "表明（错误形式）"
            ],
            "correctAnswer": 0,
            "explanation": "In academic English \"data\" is treated as a plural, so \"suggest\" is correct. \"Suggests\" treats it as singular, which is common in speech but inconsistent here.",
            "explanationZh": "在学术英语中 data 被视为复数，因此用 suggest。suggests 把它当单数，口语中常见，但此处不一致。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g3",
            "section": "Grammar & Vocabulary",
            "question": "He would rather ___ at home tonight.",
            "questionZh": "他今晚宁愿___在家里。",
            "options": [
              "stay",
              "to stay",
              "staying",
              "stayed"
            ],
            "optionsZh": [
              "待着（原形）",
              "待着（不定式）",
              "待着（动名词）",
              "待着（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Would rather\" is followed by the bare infinitive \"stay\". The \"to stay\" option is a frequent error because many verbs take a to-infinitive.",
            "explanationZh": "would rather 后接不带 to 的动词原形 stay。“to stay”是常见错误，因为许多动词确实接 to 不定式。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g4",
            "section": "Grammar & Vocabulary",
            "question": "The teacher asked us to hand in the essay ___ Friday.",
            "questionZh": "老师让我们___星期五之前交作文。",
            "options": [
              "by",
              "until",
              "since",
              "for"
            ],
            "optionsZh": [
              "到……之前",
              "直到",
              "自从",
              "为了"
            ],
            "correctAnswer": 0,
            "explanation": "\"By Friday\" means no later than Friday. \"Until Friday\" would describe a continuing action, which does not fit a one-off submission.",
            "explanationZh": "by Friday 意为不迟于周五。until Friday 描述持续的动作，不适用于一次性提交。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g5",
            "section": "Grammar & Vocabulary",
            "question": "___ the heavy rain, the match continued.",
            "questionZh": "___大雨，比赛继续进行。",
            "options": [
              "Despite",
              "Although",
              "However",
              "Because"
            ],
            "optionsZh": [
              "尽管（后接名词）",
              "虽然（后接从句）",
              "然而",
              "因为"
            ],
            "correctAnswer": 0,
            "explanation": "\"Despite\" is followed by a noun phrase, which fits \"the heavy rain\". \"Although\" needs a full clause, and \"however\" cannot join the two parts this way.",
            "explanationZh": "despite 后接名词短语，与 the heavy rain 搭配。although 需要完整从句，however 也不能这样连接两部分。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g6",
            "section": "Grammar & Vocabulary",
            "question": "This is the laboratory ___ the vaccine was developed.",
            "questionZh": "这就是___疫苗的实验室。",
            "options": [
              "where",
              "which",
              "that",
              "who"
            ],
            "optionsZh": [
              "在那里（地点副词）",
              "哪个（关系代词）",
              "那个（关系代词）",
              "谁"
            ],
            "correctAnswer": 0,
            "explanation": "The clause after the blank is complete (\"the vaccine was developed\"), so a place adverb \"where\" is needed. \"Which\" or \"that\" would leave the place meaning unexpressed.",
            "explanationZh": "空格后的从句结构完整（the vaccine was developed），因此需要地点副词 where。which 或 that 无法表达地点含义。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g7",
            "section": "Grammar & Vocabulary",
            "question": "Rarely ___ such a convincing argument.",
            "questionZh": "我很少___如此有说服力的论证。",
            "options": [
              "have I heard",
              "I have heard",
              "I heard",
              "did I heard"
            ],
            "optionsZh": [
              "我听过（倒装）",
              "我听过（正常语序）",
              "我听过（一般过去）",
              "我听到（错误形式）"
            ],
            "correctAnswer": 0,
            "explanation": "A negative adverb \"Rarely\" at the front requires inversion: \"have I heard\". The uninverted order is wrong, and \"did I heard\" mixes an auxiliary with a past form.",
            "explanationZh": "否定副词 Rarely 置于句首需要倒装：have I heard。不倒装是错误的，did I heard 则把助动词与过去式混用。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g8",
            "section": "Grammar & Vocabulary",
            "question": "The project, ___ cost exceeded the estimate, was delayed.",
            "questionZh": "这个项目___成本超出预算，因此被推迟了。",
            "options": [
              "whose",
              "which",
              "that",
              "who"
            ],
            "optionsZh": [
              "它的（所有格关系词）",
              "哪个",
              "那个",
              "谁"
            ],
            "correctAnswer": 0,
            "explanation": "\"Whose\" expresses possession: the project's cost. \"Which\" would need \"the cost of which\", and \"who\" refers only to people.",
            "explanationZh": "whose 表示所属关系：项目的成本。which 需要写成 the cost of which，而 who 只指人。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g9",
            "section": "Grammar & Vocabulary",
            "question": "It was not until midnight ___ the results appeared.",
            "questionZh": "直到午夜，结果___出现。",
            "options": [
              "that",
              "when",
              "which",
              "then"
            ],
            "optionsZh": [
              "才（强调句连接词）",
              "当……时",
              "哪个",
              "然后"
            ],
            "correctAnswer": 0,
            "explanation": "This is an emphatic \"It was not until ... that ...\" structure, so \"that\" is required. \"When\" is a common trap because the sentence refers to time.",
            "explanationZh": "这是强调结构 It was not until...that...，因此必须用 that。因为句子涉及时间，when 是常见陷阱。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-v0",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Ramps and lifts are essential, but so are clear labels and trained staff.\"",
            "questionZh": "选择最合适的词填空：“Ramps and lifts are essential, but so are clear labels and trained staff.”",
            "options": [
              "overwhelming",
              "effect",
              "result",
              "factor",
              "cost"
            ],
            "optionsZh": [
              "（不符合上下文）overwhelming",
              "影响",
              "结果",
              "因素",
              "代价"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about museum accessibility, and \"overwhelming\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是博物馆无障碍，只有“overwhelming”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-v1",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Clothes are now worn far fewer times before being discarded than a _____ ago.\"",
            "questionZh": "选择最合适的词填空：“Clothes are now worn far fewer times before being discarded than a _____ ago.”",
            "options": [
              "generation",
              "measure",
              "method",
              "benefit",
              "change"
            ],
            "optionsZh": [
              "一代人",
              "措施",
              "方法",
              "好处",
              "变化"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about sustainable fashion, and \"generation\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是可持续时尚，只有“generation”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-v2",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Cargo bikes can replace a van for short delivery trips.\"",
            "questionZh": "选择最合适的词填空：“Cargo bikes can replace a van for short delivery trips.”",
            "options": [
              "protected",
              "process",
              "system",
              "cost",
              "effect"
            ],
            "optionsZh": [
              "（不符合上下文）protected",
              "过程",
              "系统",
              "代价",
              "影响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about urban cycling, and \"protected\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是城市骑行，只有“protected”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "grammar"
          }
        ],
        "timeLimit": 18,
        "passingScore": 8
      },
      {
        "id": "mega4-ket-cloze",
        "name": "Cloze",
        "nameZh": "完形填空",
        "description": "Cambridge A2 Key (KET) Cloze practice",
        "descriptionZh": "剑桥A2 Key完形填空练习",
        "questions": [
          {
            "id": "mega4-ket-cq9",
            "section": "Cloze",
            "question": "Choose the word that best completes each blank.\n\nSustainable fashion has attracted growing (1). Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a (2) ago. Resale platforms extend a (3)'s life and reduce demand for new items. Some (4) advertise 'green' collections while the rest of their (5) is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile (6) uses large amounts of (7) and synthetic dyes. The (8) deserves careful study.\n\nBlank (1): Sustainable fashion has attracted growing (1).",
            "questionZh": "选择最合适的词填空。\n\nSustainable fashion has attracted growing (1). Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a (2) ago. Resale platforms extend a (3)'s life and reduce demand for new items. Some (4) advertise 'green' collections while the rest of their (5) is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile (6) uses large amounts of (7) and synthetic dyes. The (8) deserves careful study.\n\n第(1)空：Sustainable fashion has attracted growing (1).",
            "options": [
              "attention",
              "child",
              "caution",
              "explanation"
            ],
            "optionsZh": [
              "关注",
              "孩子",
              "谨慎",
              "解释"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (1) comes from a passage about sustainable fashion, so \"attention\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(1)空所在的句子出自关于可持续时尚的短文，因此只有“attention”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-ket-cq10",
            "section": "Cloze",
            "question": "Blank (2): Clothes are now worn far fewer times before being discarded than a (2) ago.",
            "questionZh": "第(2)空：Clothes are now worn far fewer times before being discarded than a (2) ago.",
            "options": [
              "generation",
              "child",
              "caution",
              "explanation"
            ],
            "optionsZh": [
              "一代人",
              "孩子",
              "谨慎",
              "解释"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (2) comes from a passage about sustainable fashion, so \"generation\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(2)空所在的句子出自关于可持续时尚的短文，因此只有“generation”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-ket-cq11",
            "section": "Cloze",
            "question": "Blank (3): Resale platforms extend a (3)'s life and reduce demand for new items.",
            "questionZh": "第(3)空：Resale platforms extend a (3)'s life and reduce demand for new items.",
            "options": [
              "garment",
              "damage",
              "intelligence",
              "pronunciation"
            ],
            "optionsZh": [
              "服装",
              "损害",
              "智能",
              "发音"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (3) comes from a passage about sustainable fashion, so \"garment\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(3)空所在的句子出自关于可持续时尚的短文，因此只有“garment”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-ket-cq12",
            "section": "Cloze",
            "question": "Blank (4): Some (4) advertise 'green' collections while the rest of their (5) is unchanged.",
            "questionZh": "第(4)空：Some (4) advertise 'green' collections while the rest of their (5) is unchanged.",
            "options": [
              "brands",
              "floods",
              "vehicles",
              "readers"
            ],
            "optionsZh": [
              "品牌",
              "洪水",
              "车辆",
              "读者"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (4) comes from a passage about sustainable fashion, so \"brands\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(4)空所在的句子出自关于可持续时尚的短文，因此只有“brands”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-ket-cq13",
            "section": "Cloze",
            "question": "Blank (5): Some (4) advertise 'green' collections while the rest of their (5) is unchanged.",
            "questionZh": "第(5)空：Some (4) advertise 'green' collections while the rest of their (5) is unchanged.",
            "options": [
              "range",
              "retirement",
              "suggestion",
              "motion"
            ],
            "optionsZh": [
              "范围",
              "退役",
              "建议",
              "运动"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (5) comes from a passage about sustainable fashion, so \"range\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(5)空所在的句子出自关于可持续时尚的短文，因此只有“range”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-ket-cq14",
            "section": "Cloze",
            "question": "Blank (6): Textile (6) uses large amounts of (7) and synthetic dyes.",
            "questionZh": "第(6)空：Textile (6) uses large amounts of (7) and synthetic dyes.",
            "options": [
              "production",
              "consolidation",
              "accessibility",
              "arrangement"
            ],
            "optionsZh": [
              "生产",
              "巩固",
              "无障碍",
              "安排"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (6) comes from a passage about sustainable fashion, so \"production\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(6)空所在的句子出自关于可持续时尚的短文，因此只有“production”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-ket-cq15",
            "section": "Cloze",
            "question": "Blank (7): Textile (6) uses large amounts of (7) and synthetic dyes.",
            "questionZh": "第(7)空：Textile (6) uses large amounts of (7) and synthetic dyes.",
            "options": [
              "water",
              "list",
              "explanation",
              "communication"
            ],
            "optionsZh": [
              "水",
              "清单",
              "解释",
              "沟通"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (7) comes from a passage about sustainable fashion, so \"water\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(7)空所在的句子出自关于可持续时尚的短文，因此只有“water”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-ket-cq16",
            "section": "Cloze",
            "question": "Blank (8): The (8) deserves careful study.",
            "questionZh": "第(8)空：The (8) deserves careful study.",
            "options": [
              "process",
              "caution",
              "pronunciation",
              "location"
            ],
            "optionsZh": [
              "过程",
              "谨慎",
              "发音",
              "地点"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (8) comes from a passage about sustainable fashion, so \"process\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(8)空所在的句子出自关于可持续时尚的短文，因此只有“process”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "cloze"
          }
        ],
        "timeLimit": 11,
        "passingScore": 5
      },
      {
        "id": "mega4-ket-writing",
        "name": "Writing",
        "nameZh": "写作",
        "description": "Cambridge A2 Key (KET) Writing practice",
        "descriptionZh": "剑桥A2 Key写作练习",
        "questions": [
          {
            "id": "mega4-ket-w0",
            "section": "Writing",
            "question": "Write a short email to your friend inviting him or her to your birthday party. Say when and where it is.",
            "questionZh": "给朋友写一封简短的邮件，邀请他/她参加你的生日聚会，说明时间和地点。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "medium",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-ket-w1",
            "section": "Writing",
            "question": "Write about your favourite place in your town. Say what it is and why you like it.",
            "questionZh": "写写你镇上最喜欢的地方，说明它是什么以及你为什么喜欢它。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "hard",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-ket-w2",
            "section": "Writing",
            "question": "You are staying at a hotel. Write a note asking for a late breakfast on Sunday.",
            "questionZh": "你住在一家酒店。写一张便条，请求周日早餐延后供应。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "easy",
            "estimatedTime": 300,
            "type": "writing"
          }
        ],
        "timeLimit": 15,
        "passingScore": 2
      },
      {
        "id": "mega4-ket-vocabulary-extended-",
        "name": "Vocabulary (Extended)",
        "nameZh": "词汇（进阶）",
        "description": "Cambridge A2 Key (KET) Vocabulary (Extended) practice",
        "descriptionZh": "剑桥A2 Key词汇（进阶）练习",
        "questions": [
          {
            "id": "mega4-ket-v3",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Overfishing removes the _____ that clean the reef and keep algae in check.\"",
            "questionZh": "选择最合适的词填空：“Overfishing removes the _____ that clean the reef and keep algae in check.”",
            "options": [
              "fish",
              "result",
              "factor",
              "change",
              "measure"
            ],
            "optionsZh": [
              "鱼类",
              "结果",
              "因素",
              "变化",
              "措施"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about coral reefs, and \"fish\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是珊瑚礁，只有“fish”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ket-v4",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Some cities now publish _____ maps to guide planning decisions.\"",
            "questionZh": "选择最合适的词填空：“Some cities now publish _____ maps to guide planning decisions.”",
            "options": [
              "noise",
              "method",
              "benefit",
              "effect",
              "process"
            ],
            "optionsZh": [
              "噪音",
              "方法",
              "好处",
              "影响",
              "过程"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about noise pollution, and \"noise\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是噪音污染，只有“noise”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ket-v5",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Community _____ are run by volunteers and often perform in converted buildings.\"",
            "questionZh": "选择最合适的词填空：“Community _____ are run by volunteers and often perform in converted buildings.”",
            "options": [
              "theatres",
              "factors",
              "changes",
              "conditions",
              "methods"
            ],
            "optionsZh": [
              "剧院",
              "因素",
              "变化",
              "条件",
              "方法"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about community theatre, and \"theatres\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是社区剧场，只有“theatres”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ket-v6",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Agriculture consumes the largest share, mostly for _____.\"",
            "questionZh": "选择最合适的词填空：“Agriculture consumes the largest share, mostly for _____.”",
            "options": [
              "irrigation",
              "factor",
              "change",
              "process",
              "method"
            ],
            "optionsZh": [
              "灌溉",
              "因素",
              "变化",
              "过程",
              "方法"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about water scarcity, and \"irrigation\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是水资源短缺，只有“irrigation”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ket-v7",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Children who hear more _____, not just more words, develop larger vocabularies.\"",
            "questionZh": "选择最合适的词填空：“Children who hear more _____, not just more words, develop larger vocabularies.”",
            "options": [
              "conversation",
              "benefit",
              "effect",
              "result",
              "system"
            ],
            "optionsZh": [
              "对话",
              "好处",
              "影响",
              "结果",
              "系统"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about early language learning, and \"conversation\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是早期语言学习，只有“conversation”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ket-v8",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Scientists debate whether public money is better spent on Earth-bound problems.\"",
            "questionZh": "选择最合适的词填空：“Scientists debate whether public money is better spent on Earth-bound problems.”",
            "options": [
              "probe",
              "cost",
              "measure",
              "method",
              "factor"
            ],
            "optionsZh": [
              "探测器",
              "代价",
              "措施",
              "方法",
              "因素"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about space exploration, and \"probe\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是太空探索，只有“probe”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ket-v9",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Volunteers report that the _____ give neighbours a reason to talk to one another.\"",
            "questionZh": "选择最合适的词填空：“Volunteers report that the _____ give neighbours a reason to talk to one another.”",
            "options": [
              "plots",
              "effects",
              "results",
              "factors",
              "costs"
            ],
            "optionsZh": [
              "（不符合上下文）plots",
              "影响",
              "结果",
              "因素",
              "代价"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about urban community gardens, and \"plots\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是城市社区花园，只有“plots”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "vocabulary"
          }
        ],
        "timeLimit": 10,
        "passingScore": 4
      },
      {
        "id": "mega4-ket-grammar-extended-",
        "name": "Grammar (Extended)",
        "nameZh": "语法（进阶）",
        "description": "Cambridge A2 Key (KET) Grammar (Extended) practice",
        "descriptionZh": "剑桥A2 Key语法（进阶）练习",
        "questions": [
          {
            "id": "mega4-ket-g10",
            "section": "Grammar (Extended)",
            "question": "Neither of the answers ___ correct.",
            "questionZh": "两个答案都___正确的。",
            "options": [
              "is",
              "are",
              "were",
              "have"
            ],
            "optionsZh": [
              "是（单数）",
              "是（复数）",
              "是（复数过去）",
              "有"
            ],
            "correctAnswer": 0,
            "explanation": "\"Neither of\" takes a singular verb in formal English, so \"is\" is correct. \"Are\" is often heard in informal speech but is not accepted in the exam.",
            "explanationZh": "在正式英语中 neither of 后接单数动词，因此用 is。are 在口语中常见，但考试中不被接受。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g11",
            "section": "Grammar (Extended)",
            "question": "The report that the committee reviewed ___ published last week.",
            "questionZh": "委员会审查的那份报告___上周出版。",
            "options": [
              "was",
              "were",
              "have",
              "be"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "有（复数）",
              "是（原形）"
            ],
            "correctAnswer": 0,
            "explanation": "The subject is the singular noun phrase \"The report\", so the singular past form \"was\" is required. \"Were\" would agree with a plural subject, which does not occur here.",
            "explanationZh": "主语是单数名词短语“The report”，因此需要单数过去式 was。were 只能与复数主语搭配，本句不适用。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g12",
            "section": "Grammar (Extended)",
            "question": "Neither the students nor the teacher ___ aware of the change.",
            "questionZh": "学生和老师都没有意识到这一变化。",
            "options": [
              "was",
              "were",
              "have",
              "are"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "有（复数）",
              "是（复数现在式）"
            ],
            "correctAnswer": 0,
            "explanation": "With \"neither ... nor\", the verb agrees with the nearer subject, \"the teacher\", which is singular, so \"was\" is correct. \"Were\" would be right only if the nearest subject were plural.",
            "explanationZh": "在 neither...nor 结构中，动词与最近的主语一致，即单数的 the teacher，所以用 was。只有当最近的主语是复数时才用 were。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g13",
            "section": "Grammar (Extended)",
            "question": "Only after the meeting ___ the final decision.",
            "questionZh": "直到会议之后，他们才宣布最终决定。",
            "options": [
              "did they announce",
              "they announced",
              "they announce",
              "do they announce"
            ],
            "optionsZh": [
              "他们宣布了（倒装）",
              "他们宣布了（正常语序）",
              "他们宣布（现在时）",
              "他们宣布（现在时倒装）"
            ],
            "correctAnswer": 0,
            "explanation": "A sentence beginning with \"Only after\" requires subject-verb inversion, and the past context needs \"did they announce\". The uninverted form \"they announced\" is grammatically wrong after this opening.",
            "explanationZh": "以 Only after 开头的句子需要主谓倒装，且表示过去，因此用 did they announce。不倒装的 they announced 在这个开头后不合语法。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-ket-g14",
            "section": "Grammar (Extended)",
            "question": "The new policy is expected to ___ the cost of housing.",
            "questionZh": "新政策预计会___住房成本。",
            "options": [
              "reduce",
              "reduces",
              "reducing",
              "reduced"
            ],
            "optionsZh": [
              "降低（原形）",
              "降低（第三人称单数）",
              "降低（动名词）",
              "降低（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "After \"to\" in an infinitive, the base form \"reduce\" is required. \"Reduces\" is finite, \"reducing\" is a participle and \"reduced\" is past, none of which follow \"to\" here.",
            "explanationZh": "不定式 to 之后需要动词原形 reduce。reduces 是限定形式，reducing 是分词，reduced 是过去式，都不能用在这里。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          }
        ],
        "timeLimit": 7,
        "passingScore": 3
      }
    ],
    "totalQuestions": 57,
    "estimatedHours": 5
  },
  {
    "id": "mega4-pet",
    "name": "Cambridge B1 Preliminary (PET)",
    "nameZh": "剑桥B1 Preliminary",
    "description": "B1 Preliminary reading, writing, listening and speaking practice",
    "descriptionZh": "B1 Preliminary 阅读、写作、听力与口语练习",
    "icon": "🎯",
    "color": "from-rose-500 to-pink-600",
    "sections": [
      {
        "id": "mega4-pet-reading",
        "name": "Reading",
        "nameZh": "阅读",
        "description": "Cambridge B1 Preliminary (PET) Reading practice",
        "descriptionZh": "剑桥B1 Preliminary阅读练习",
        "questions": [
          {
            "id": "mega4-pet-r0-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It weighs the evidence for and against public libraries.",
              "It argues that the debate over public libraries has been settled.",
              "It compares public libraries with an unrelated historical event.",
              "It tells the story of one person who discovered public libraries."
            ],
            "optionsZh": [
              "它权衡了支持与反对公共图书馆的证据。",
              "它主张关于公共图书馆的争论已经尘埃落定。",
              "它把公共图书馆与一个无关的历史事件进行比较。",
              "它讲述了一个发现公共图书馆的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about public libraries and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于公共图书馆的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r0-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Librarians help people apply for jobs, tax forms and public services online.",
              "Wasted food also wastes the water, fuel and labour used to produce it.",
              "Supermarkets have begun selling imperfect vegetables at lower prices.",
              "Simple changes, such as smaller plates and better fridges, cut household waste noticeably."
            ],
            "optionsZh": [
              "图书馆员帮助人们在网上申请工作、填写税务表格和使用公共服务。",
              "浪费食物也浪费了用于生产它的水、燃料和劳动力。",
              "超市已开始以更低价格出售外观不完美的蔬菜。",
              "更小的餐盘和更好的冰箱等简单改变能明显减少家庭浪费。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Librarians help people apply for jobs, tax forms and public services online.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“图书馆员帮助人们在网上申请工作、填写税务表格和使用公共服务。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r0-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Some critics argue that libraries are redundant now that most information is online.",
              "Supporters reply that access to information is not the same as access to a quiet, warm, staffed space.",
              "Visits to libraries have risen in several countries during economic downturns.",
              "Wasted food also wastes the water, fuel and labour used to produce it."
            ],
            "optionsZh": [
              "一些批评者认为，既然大多数信息都能在线获取，图书馆就是多余的。",
              "支持者回应说，获取信息并不等于获得一个安静、温暖、有人员的空间。",
              "在经济低迷时期，多个国家的图书馆到访量有所上升。",
              "浪费食物也浪费了用于生产它的水、燃料和劳动力。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r0-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n4. As used in the passage, the word \"redundant\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n4. 文中“redundant”一词最接近的意思是：",
            "options": [
              "no longer needed or useful",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "不再需要或有用",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"redundant\" refers to no longer needed or useful. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“redundant”指的是不再需要或有用。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r0-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n5. What is the author's tone toward public libraries?",
            "questionZh": "阅读短文并回答问题。\n\nPublic libraries is often discussed in simple terms, but the reality is more complicated. Librarians help people apply for jobs, tax forms and public services online. Some critics argue that libraries are redundant now that most information is online. Supporters reply that access to information is not the same as access to a quiet, warm, staffed space. Visits to libraries have risen in several countries during economic downturns. Libraries lend books, but they also provide free internet, meeting rooms and heating. Not everyone is convinced. In many towns the library is the only place where a resident can use a computer without paying. For policy makers, the lesson is that public libraries cannot be judged by a single number.\n\n5. 作者对公共图书馆的语气是什么？",
            "options": [
              "Balanced but interested",
              "Dismissive and hostile",
              "Completely indifferent",
              "Uncritically enthusiastic"
            ],
            "optionsZh": [
              "平衡但关注",
              "轻蔑敌对",
              "完全漠不关心",
              "不加批判地热情"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r1-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It examines space debris from more than one angle.",
              "It argues that the debate over space debris has been settled.",
              "It compares space debris with an unrelated historical event.",
              "It tells the story of one person who discovered space debris."
            ],
            "optionsZh": [
              "它从多个角度考察太空垃圾。",
              "它主张关于太空垃圾的争论已经尘埃落定。",
              "它把太空垃圾与一个无关的历史事件进行比较。",
              "它讲述了一个发现太空垃圾的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about space debris and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于太空垃圾的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r1-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Operators now try to de-orbit satellites within twenty-five years of retirement.",
              "Laws such as the GDPR require companies to explain what they collect and why.",
              "Users can reduce exposure, but the burden should not fall on them alone.",
              "Every click, search and location ping can be recorded by companies and governments."
            ],
            "optionsZh": [
              "运营者现在试图让卫星在退役后二十五年内脱离轨道。",
              "像GDPR这样的法律要求公司说明收集什么以及为何收集。",
              "用户可以降低暴露风险，但责任不应只落在他们身上。",
              "每一次点击、搜索和位置信号都可能被公司和政府记录。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Operators now try to de-orbit satellites within twenty-five years of retirement.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“运营者现在试图让卫星在退役后二十五年内脱离轨道。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r1-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Tracking networks catalogue larger objects but miss many smaller ones.",
              "Clean-up missions are technically difficult and expensive.",
              "Thousands of defunct satellites and fragments orbit the Earth at high speed.",
              "Laws such as the GDPR require companies to explain what they collect and why."
            ],
            "optionsZh": [
              "跟踪网络记录了较大的物体，却漏掉许多较小的物体。",
              "清理任务在技术上困难且昂贵。",
              "数千颗废弃卫星和碎片高速环绕地球。",
              "像GDPR这样的法律要求公司说明收集什么以及为何收集。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r1-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n4. As used in the passage, the word \"defunct\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n4. 文中“defunct”一词最接近的意思是：",
            "options": [
              "no longer working",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "不再运作的",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"defunct\" refers to no longer working. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“defunct”指的是不再运作的。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r1-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n5. What is the author's tone toward space debris?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, space debris has moved from the margins of science policy to the centre of public debate. Operators now try to de-orbit satellites within twenty-five years of retirement. Tracking networks catalogue larger objects but miss many smaller ones. Clean-up missions are technically difficult and expensive. Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Not everyone is convinced. Collisions create more fragments, raising the risk of further collisions. Whether space debris continues to grow will depend as much on public trust as on technology.\n\n5. 作者对太空垃圾的语气是什么？",
            "options": [
              "Even-handed yet engaged",
              "Openly contemptuous",
              "Detached to the point of boredom",
              "Blindly enthusiastic"
            ],
            "optionsZh": [
              "公正而投入",
              "公开蔑视",
              "冷淡到无聊",
              "盲目热情"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r2-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It evaluates sustainable fashion, noting both strengths and limits.",
              "It argues that the debate over sustainable fashion has been settled.",
              "It compares sustainable fashion with an unrelated historical event.",
              "It tells the story of one person who discovered sustainable fashion."
            ],
            "optionsZh": [
              "它评估了可持续时尚，既指出优势也指出局限。",
              "它主张关于可持续时尚的争论已经尘埃落定。",
              "它把可持续时尚与一个无关的历史事件进行比较。",
              "它讲述了一个发现可持续时尚的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about sustainable fashion and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于可持续时尚的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r2-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Some brands advertise 'green' collections while the rest of their range is unchanged.",
              "Users can reduce exposure, but the burden should not fall on them alone.",
              "Every click, search and location ping can be recorded by companies and governments.",
              "Most free services are paid for, indirectly, by advertising based on personal data."
            ],
            "optionsZh": [
              "一些品牌宣传“绿色”系列，而其余产品却毫无改变。",
              "用户可以降低暴露风险，但责任不应只落在他们身上。",
              "每一次点击、搜索和位置信号都可能被公司和政府记录。",
              "大多数免费服务间接由基于个人数据的广告支付。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Some brands advertise 'green' collections while the rest of their range is unchanged.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“一些品牌宣传“绿色”系列，而其余产品却毫无改变。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r2-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Repairing a jacket or resoling shoes is often cheaper than replacing them.",
              "Textile production uses large amounts of water and synthetic dyes.",
              "Cotton farming accounts for a significant share of global pesticide use.",
              "Users can reduce exposure, but the burden should not fall on them alone."
            ],
            "optionsZh": [
              "修补夹克或给鞋子换底通常比更换它们更便宜。",
              "纺织品生产使用大量水和合成染料。",
              "棉花种植占全球农药使用的很大一部分。",
              "用户可以降低暴露风险，但责任不应只落在他们身上。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r2-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n4. As used in the passage, the word \"synthetic\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n4. 文中“synthetic”一词最接近的意思是：",
            "options": [
              "made by chemical processes rather than naturally",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "通过化学过程而非自然方式制造的",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"synthetic\" refers to made by chemical processes rather than naturally. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“synthetic”指的是通过化学过程而非自然方式制造的。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-pet-r2-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n5. What is the author's tone toward sustainable fashion?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with sustainable fashion and they will describe both enthusiasm and frustration. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Textile production uses large amounts of water and synthetic dyes. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Not everyone is convinced. Resale platforms extend a garment's life and reduce demand for new items. Taken together, these findings suggest that sustainable fashion works best when expectations are realistic.\n\n5. 作者对可持续时尚的语气是什么？",
            "options": [
              "Cautious but curious",
              "Aggressively negative",
              "Neutral to the point of apathy",
              "Overly admiring"
            ],
            "optionsZh": [
              "谨慎而好奇",
              "咄咄逼人的否定",
              "中立到冷漠",
              "过度赞赏"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          }
        ],
        "timeLimit": 21,
        "passingScore": 9
      },
      {
        "id": "mega4-pet-writing",
        "name": "Writing",
        "nameZh": "写作",
        "description": "Cambridge B1 Preliminary (PET) Writing practice",
        "descriptionZh": "剑桥B1 Preliminary写作练习",
        "questions": [
          {
            "id": "mega4-pet-w0",
            "section": "Writing",
            "question": "Write an article for your school magazine about the benefits of learning a musical instrument.",
            "questionZh": "为校刊写一篇关于学习乐器好处的文章。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "medium",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-pet-w1",
            "section": "Writing",
            "question": "Write an email to a friend about a film you saw recently. Give your opinion and recommend it or not.",
            "questionZh": "给朋友写一封邮件，谈谈你最近看的一部电影，给出评价并推荐或不推荐。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "hard",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-pet-w2",
            "section": "Writing",
            "question": "Your class is planning a trip. Write a short report comparing two possible destinations.",
            "questionZh": "你们班正在计划一次旅行。写一份简短报告，比较两个可能的目的地。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "easy",
            "estimatedTime": 300,
            "type": "writing"
          }
        ],
        "timeLimit": 15,
        "passingScore": 2
      },
      {
        "id": "mega4-pet-listening",
        "name": "Listening",
        "nameZh": "听力",
        "description": "Cambridge B1 Preliminary (PET) Listening practice",
        "descriptionZh": "剑桥B1 Preliminary听力练习",
        "questions": [
          {
            "id": "mega4-pet-l0-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about ocean acidification.\n\nProfessor: Cutting emissions is the only way to address the cause rather than the symptoms. The ocean absorbs roughly a quarter of the carbon dioxide released by human activity. This slows warming but makes seawater more acidic. Of course, some seagrasses appear to benefit from the extra carbon, complicating the picture. Taken together, these findings suggest that ocean acidification works best when expectations are realistic.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about ocean acidification.\n\nProfessor: Cutting emissions is the only way to address the cause rather than the symptoms. The ocean absorbs roughly a quarter of the carbon dioxide released by human activity. This slows warming but makes seawater more acidic. Of course, some seagrasses appear to benefit from the extra carbon, complicating the picture. Taken together, these findings suggest that ocean acidification works best when expectations are realistic.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding ocean acidification",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕海洋酸化的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces ocean acidification, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "讲者举例「Of course, some seagrasses appear to benefit from the extra carbon, complicating the picture」，随后承认「Taken together, these findings suggest that ocean acidification works best when expectations are realistic」，可见题目问的是围绕海洋酸化的问题，答案是「围绕海洋酸化的主要问题」。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "listening"
          },
          {
            "id": "mega4-pet-l0-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about ocean acidification.\n\nProfessor: Cutting emissions is the only way to address the cause rather than the symptoms. The ocean absorbs roughly a quarter of the carbon dioxide released by human activity. This slows warming but makes seawater more acidic. Of course, some seagrasses appear to benefit from the extra carbon, complicating the picture. Taken together, these findings suggest that ocean acidification works best when expectations are realistic.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about ocean acidification.\n\nProfessor: Cutting emissions is the only way to address the cause rather than the symptoms. The ocean absorbs roughly a quarter of the carbon dioxide released by human activity. This slows warming but makes seawater more acidic. Of course, some seagrasses appear to benefit from the extra carbon, complicating the picture. Taken together, these findings suggest that ocean acidification works best when expectations are realistic.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "The ocean absorbs roughly a quarter of the carbon dioxide released by human activity.",
              "Professional theatres sometimes recruit talent discovered on these small stages.",
              "Community theatres are run by volunteers and often perform in converted buildings.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "海洋吸收了人类活动释放的约四分之一的二氧化碳。",
              "专业剧院有时会从这些小舞台招募被发现的才华。",
              "社区剧场由志愿者运营，常在改造过的建筑中演出。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"The ocean absorbs roughly a quarter of the carbon dioxide released by human activity.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“海洋吸收了人类活动释放的约四分之一的二氧化碳。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-pet-l0-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about ocean acidification.\n\nProfessor: Cutting emissions is the only way to address the cause rather than the symptoms. The ocean absorbs roughly a quarter of the carbon dioxide released by human activity. This slows warming but makes seawater more acidic. Of course, some seagrasses appear to benefit from the extra carbon, complicating the picture. Taken together, these findings suggest that ocean acidification works best when expectations are realistic.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about ocean acidification.\n\nProfessor: Cutting emissions is the only way to address the cause rather than the symptoms. The ocean absorbs roughly a quarter of the carbon dioxide released by human activity. This slows warming but makes seawater more acidic. Of course, some seagrasses appear to benefit from the extra carbon, complicating the picture. Taken together, these findings suggest that ocean acidification works best when expectations are realistic.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to ocean acidification",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对海洋酸化的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "listening"
          },
          {
            "id": "mega4-pet-l1-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about space debris.\n\nProfessor: Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Collisions create more fragments, raising the risk of further collisions. Of course, clean-up missions are technically difficult and expensive. For policy makers, the lesson is that space debris cannot be judged by a single number.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about space debris.\n\nProfessor: Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Collisions create more fragments, raising the risk of further collisions. Of course, clean-up missions are technically difficult and expensive. For policy makers, the lesson is that space debris cannot be judged by a single number.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding space debris",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕太空垃圾的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces space debris, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "讲者先描述太空垃圾的具体情形（「A piece the size of a marble can damage a spacecraft because of its enormous velocity」），再说明限制（「Collisions create more fragments, raising the risk of further collisions」），因此选「围绕太空垃圾的主要问题」。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "listening"
          },
          {
            "id": "mega4-pet-l1-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about space debris.\n\nProfessor: Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Collisions create more fragments, raising the risk of further collisions. Of course, clean-up missions are technically difficult and expensive. For policy makers, the lesson is that space debris cannot be judged by a single number.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about space debris.\n\nProfessor: Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Collisions create more fragments, raising the risk of further collisions. Of course, clean-up missions are technically difficult and expensive. For policy makers, the lesson is that space debris cannot be judged by a single number.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "A piece the size of a marble can damage a spacecraft because of its enormous velocity.",
              "Fresh water is a small fraction of the water on Earth, and much of it is frozen.",
              "Agriculture consumes the largest share, mostly for irrigation.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "由于速度极高，弹珠大小的碎片就能损坏航天器。",
              "淡水只占地球水的一小部分，而且其中许多是冰冻的。",
              "农业消耗的份额最大，主要用于灌溉。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"A piece the size of a marble can damage a spacecraft because of its enormous velocity.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“由于速度极高，弹珠大小的碎片就能损坏航天器。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "listening"
          },
          {
            "id": "mega4-pet-l1-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about space debris.\n\nProfessor: Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Collisions create more fragments, raising the risk of further collisions. Of course, clean-up missions are technically difficult and expensive. For policy makers, the lesson is that space debris cannot be judged by a single number.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about space debris.\n\nProfessor: Thousands of defunct satellites and fragments orbit the Earth at high speed. A piece the size of a marble can damage a spacecraft because of its enormous velocity. Collisions create more fragments, raising the risk of further collisions. Of course, clean-up missions are technically difficult and expensive. For policy makers, the lesson is that space debris cannot be judged by a single number.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to space debris",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对太空垃圾的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "listening"
          }
        ],
        "timeLimit": 8,
        "passingScore": 4
      },
      {
        "id": "mega4-pet-grammar-vocabulary",
        "name": "Grammar & Vocabulary",
        "nameZh": "语法与词汇",
        "description": "Cambridge B1 Preliminary (PET) Grammar & Vocabulary practice",
        "descriptionZh": "剑桥B1 Preliminary语法与词汇练习",
        "questions": [
          {
            "id": "mega4-pet-g0",
            "section": "Grammar & Vocabulary",
            "question": "Not only ___ the deadline, but the team also exceeded the budget.",
            "questionZh": "团队不仅___截止日期，还超支了预算。",
            "options": [
              "did they miss",
              "they missed",
              "they miss",
              "do they miss"
            ],
            "optionsZh": [
              "他们错过了（倒装）",
              "他们错过了（正常语序）",
              "他们错过（现在时）",
              "他们错过（现在时倒装）"
            ],
            "correctAnswer": 0,
            "explanation": "When \"Not only\" opens the sentence, the auxiliary moves before the subject: \"did they miss\". The uninverted \"they missed\" is the most tempting wrong choice.",
            "explanationZh": "Not only 置于句首时，助动词要移到主语之前，即 did they miss。不倒装的 they missed 是最容易误选的选项。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g1",
            "section": "Grammar & Vocabulary",
            "question": "The number of visitors ___ steadily since the museum reopened.",
            "questionZh": "自博物馆重开以来，参观者人数___稳定上升。",
            "options": [
              "has risen",
              "have risen",
              "are rising",
              "rise"
            ],
            "optionsZh": [
              "已经上升（单数完成时）",
              "已经上升（复数完成时）",
              "正在上升（复数）",
              "上升（原形）"
            ],
            "correctAnswer": 0,
            "explanation": "The subject is \"The number\", which is singular, so \"has risen\" is correct. \"Have risen\" wrongly agrees with \"visitors\" rather than with \"the number\".",
            "explanationZh": "主语是单数的 the number，因此用 has risen。have risen 误与 visitors 一致，而不是与 the number 一致。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g2",
            "section": "Grammar & Vocabulary",
            "question": "She is used to ___ up early.",
            "questionZh": "她习惯了___早起。",
            "options": [
              "getting",
              "get",
              "got",
              "gets"
            ],
            "optionsZh": [
              "起床（动名词）",
              "起床（原形）",
              "起床（过去式）",
              "起床（第三人称单数）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Be used to\" means \"be accustomed to\" and is followed by a gerund, so \"getting\" is right. Do not confuse it with \"used to get up\", which describes a past habit.",
            "explanationZh": "be used to 意为“习惯于”，后接动名词，因此用 getting。不要与表示过去习惯的 used to get up 混淆。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g3",
            "section": "Grammar & Vocabulary",
            "question": "The proposal, ___ was published last year, won a prize.",
            "questionZh": "那本去年出版的提案获得了奖项。",
            "options": [
              "which",
              "who",
              "where",
              "what"
            ],
            "optionsZh": [
              "哪个（指物）",
              "谁（指人）",
              "哪里",
              "什么"
            ],
            "correctAnswer": 0,
            "explanation": "The relative pronoun refers to a thing, so \"which\" is correct. \"Who\" refers to people, \"where\" to places, and \"what\" cannot head a non-defining relative clause.",
            "explanationZh": "关系代词指物，因此用 which。who 指人，where 指地点，what 不能引导非限制性定语从句。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g4",
            "section": "Grammar & Vocabulary",
            "question": "Hardly ___ the room when the phone rang.",
            "questionZh": "她刚___房间，电话就响了。",
            "options": [
              "had she entered",
              "she had entered",
              "did she enter",
              "she entered"
            ],
            "optionsZh": [
              "她刚进入（倒装）",
              "她已进入（正常语序）",
              "她进入（倒装）",
              "她进入（正常语序）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Hardly\" at the beginning triggers inversion with the past perfect: \"had she entered\". The uninverted form and the simple past forms break the \"hardly ... when\" pattern.",
            "explanationZh": "Hardly 置于句首时，用过去完成时并倒装：had she entered。不倒装形式或一般过去时都破坏了 hardly...when 的搭配。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g5",
            "section": "Grammar & Vocabulary",
            "question": "The committee approved the plan ___ objection.",
            "questionZh": "委员会___反对意见批准了该计划。",
            "options": [
              "without",
              "despite",
              "although",
              "unless"
            ],
            "optionsZh": [
              "没有",
              "尽管",
              "虽然",
              "除非"
            ],
            "correctAnswer": 0,
            "explanation": "\"Without objection\" means with no objection and fits the positive verb \"approved\". \"Despite\" and \"although\" would signal a contrast that the sentence does not express.",
            "explanationZh": "without objection 意为“没有反对意见”，与肯定的 approved 搭配。despite 和 although 表示转折，而本句并无转折。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g6",
            "section": "Grammar & Vocabulary",
            "question": "It is essential that every participant ___ the safety rules.",
            "questionZh": "每位参与者___安全规则是至关重要的。",
            "options": [
              "follow",
              "follows",
              "following",
              "followed"
            ],
            "optionsZh": [
              "遵守（原形，虚拟）",
              "遵守（第三人称单数）",
              "遵守（分词）",
              "遵守（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "After \"It is essential that\", English uses the subjunctive, which takes the base form \"follow\" even with a singular subject. \"Follows\" is the most common wrong choice.",
            "explanationZh": "在 It is essential that 之后使用虚拟语气，即使主语是单数也用原形 follow。follows 是最常见的误选。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g7",
            "section": "Grammar & Vocabulary",
            "question": "The more you practise, ___ confident you become.",
            "questionZh": "你练习得越多，就会变得___自信。",
            "options": [
              "the more",
              "more",
              "the most",
              "most"
            ],
            "optionsZh": [
              "越（the more）",
              "更",
              "最（the most）",
              "最"
            ],
            "correctAnswer": 0,
            "explanation": "The \"the more ... the more ...\" construction requires the article \"the\" in both clauses. \"More confident\" alone loses the parallel structure.",
            "explanationZh": "“the more...the more...”结构在两个分句中都需要 the。只用 more confident 会失去平行结构。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g8",
            "section": "Grammar & Vocabulary",
            "question": "By next June, they ___ the bridge.",
            "questionZh": "到明年六月，他们___这座桥。",
            "options": [
              "will have completed",
              "will complete",
              "completed",
              "have completed"
            ],
            "optionsZh": [
              "将已经完成（将来完成时）",
              "将完成（一般将来时）",
              "完成了（过去式）",
              "已经完成（现在完成时）"
            ],
            "correctAnswer": 0,
            "explanation": "\"By next June\" marks completion before a future point, which requires the future perfect \"will have completed\". The simple future does not express completion by that deadline.",
            "explanationZh": "by next June 表示在未来某一时点之前完成，因此需要将来完成时 will have completed。一般将来时无法表达“到那时已完成”。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g9",
            "section": "Grammar & Vocabulary",
            "question": "The data ___ that the programme was effective.",
            "questionZh": "数据___该项目是有效的。",
            "options": [
              "suggest",
              "suggests",
              "is suggesting",
              "has suggest"
            ],
            "optionsZh": [
              "表明（复数）",
              "表明（第三人称单数）",
              "正表明（进行时）",
              "表明（错误形式）"
            ],
            "correctAnswer": 0,
            "explanation": "In academic English \"data\" is treated as a plural, so \"suggest\" is correct. \"Suggests\" treats it as singular, which is common in speech but inconsistent here.",
            "explanationZh": "在学术英语中 data 被视为复数，因此用 suggest。suggests 把它当单数，口语中常见，但此处不一致。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-v0",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Machine-learning _____ can flag suspicious shadows on medical scans.\"",
            "questionZh": "选择最合适的词填空：“Machine-learning _____ can flag suspicious shadows on medical scans.”",
            "options": [
              "models",
              "costs",
              "measures",
              "methods",
              "factors"
            ],
            "optionsZh": [
              "模型",
              "代价",
              "措施",
              "方法",
              "因素"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about artificial intelligence in medicine, and \"models\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是医学中的人工智能，只有“models”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-v1",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Studies link regular volunteering with better mental _____ and stronger social ties.\"",
            "questionZh": "选择最合适的词填空：“Studies link regular volunteering with better mental _____ and stronger social ties.”",
            "options": [
              "health",
              "cost",
              "measure",
              "method",
              "factor"
            ],
            "optionsZh": [
              "健康",
              "代价",
              "措施",
              "方法",
              "因素"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about volunteering, and \"health\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是志愿服务，只有“health”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-v2",
            "section": "Grammar & Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Corals and shellfish build shells from calcium carbonate, which dissolves more easily in acidic _____.\"",
            "questionZh": "选择最合适的词填空：“Corals and shellfish build shells from calcium carbonate, which dissolves more easily in acidic _____.”",
            "options": [
              "water",
              "change",
              "process",
              "system",
              "benefit"
            ],
            "optionsZh": [
              "水",
              "变化",
              "过程",
              "系统",
              "好处"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about ocean acidification, and \"water\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是海洋酸化，只有“water”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "grammar"
          }
        ],
        "timeLimit": 18,
        "passingScore": 8
      },
      {
        "id": "mega4-pet-cloze",
        "name": "Cloze",
        "nameZh": "完形填空",
        "description": "Cambridge B1 Preliminary (PET) Cloze practice",
        "descriptionZh": "剑桥B1 Preliminary完形填空练习",
        "questions": [
          {
            "id": "mega4-pet-cq9",
            "section": "Cloze",
            "question": "Choose the word that best completes each blank.\n\nVolunteering has attracted growing (1). Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental (2) and stronger social ties. Organisations benefit from extra hands, but training (3) also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public (4). The most effective programmes match a volunteer's skills to a specific task. The (5) deserves careful study. The (6) deserves careful study. The (7) deserves careful study. The (8) deserves careful study.\n\nBlank (1): Volunteering has attracted growing (1).",
            "questionZh": "选择最合适的词填空。\n\nVolunteering has attracted growing (1). Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental (2) and stronger social ties. Organisations benefit from extra hands, but training (3) also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public (4). The most effective programmes match a volunteer's skills to a specific task. The (5) deserves careful study. The (6) deserves careful study. The (7) deserves careful study. The (8) deserves careful study.\n\n第(1)空：Volunteering has attracted growing (1).",
            "options": [
              "attention",
              "unpredictability",
              "cooperation",
              "hybrid"
            ],
            "optionsZh": [
              "关注",
              "不可预测性",
              "合作",
              "混合方案"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (1) comes from a passage about volunteering, so \"attention\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(1)空所在的句子出自关于志愿服务的短文，因此只有“attention”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-pet-cq10",
            "section": "Cloze",
            "question": "Blank (2): Studies link regular volunteering with better mental (2) and stronger social ties.",
            "questionZh": "第(2)空：Studies link regular volunteering with better mental (2) and stronger social ties.",
            "options": [
              "health",
              "unpredictability",
              "cooperation",
              "hybrid"
            ],
            "optionsZh": [
              "健康",
              "不可预测性",
              "合作",
              "混合方案"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (2) comes from a passage about volunteering, so \"health\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(2)空所在的句子出自关于志愿服务的短文，因此只有“health”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-pet-cq11",
            "section": "Cloze",
            "question": "Blank (3): Organisations benefit from extra hands, but training (3) also costs time.",
            "questionZh": "第(3)空：Organisations benefit from extra hands, but training (3) also costs time.",
            "options": [
              "volunteers",
              "donations",
              "galleries",
              "herbs"
            ],
            "optionsZh": [
              "志愿者",
              "捐款",
              "展厅",
              "香草"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (3) comes from a passage about volunteering, so \"volunteers\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(3)空所在的句子出自关于志愿服务的短文，因此只有“volunteers”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-pet-cq12",
            "section": "Cloze",
            "question": "Blank (4): Sceptics note that unpaid work cannot replace adequately funded public (4).",
            "questionZh": "第(4)空：Sceptics note that unpaid work cannot replace adequately funded public (4).",
            "options": [
              "services",
              "grants",
              "exhibitions",
              "flowers"
            ],
            "optionsZh": [
              "服务",
              "补助金",
              "展览",
              "花卉"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (4) comes from a passage about volunteering, so \"services\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(4)空所在的句子出自关于志愿服务的短文，因此只有“services”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-pet-cq13",
            "section": "Cloze",
            "question": "Blank (5): The (5) deserves careful study.",
            "questionZh": "第(5)空：The (5) deserves careful study.",
            "options": [
              "process",
              "range",
              "construction",
              "orbit"
            ],
            "optionsZh": [
              "过程",
              "范围",
              "建设",
              "轨道"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (5) comes from a passage about volunteering, so \"process\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(5)空所在的句子出自关于志愿服务的短文，因此只有“process”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-pet-cq14",
            "section": "Cloze",
            "question": "Blank (6): The (6) deserves careful study.",
            "questionZh": "第(6)空：The (6) deserves careful study.",
            "options": [
              "result",
              "generation",
              "commute",
              "probe"
            ],
            "optionsZh": [
              "结果",
              "一代人",
              "通勤",
              "探测器"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (6) comes from a passage about volunteering, so \"result\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(6)空所在的句子出自关于志愿服务的短文，因此只有“result”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-pet-cq15",
            "section": "Cloze",
            "question": "Blank (7): The (7) deserves careful study.",
            "questionZh": "第(7)空：The (7) deserves careful study.",
            "options": [
              "method",
              "exploration",
              "hybrid",
              "access"
            ],
            "optionsZh": [
              "方法",
              "探索",
              "混合方案",
              "获取途径"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (7) comes from a passage about volunteering, so \"method\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(7)空所在的句子出自关于志愿服务的短文，因此只有“method”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-pet-cq16",
            "section": "Cloze",
            "question": "Blank (8): The (8) deserves careful study.",
            "questionZh": "第(8)空：The (8) deserves careful study.",
            "options": [
              "period",
              "cooperation",
              "sceptic",
              "burden"
            ],
            "optionsZh": [
              "时期",
              "合作",
              "怀疑者",
              "负担"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (8) comes from a passage about volunteering, so \"period\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(8)空所在的句子出自关于志愿服务的短文，因此只有“period”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "cloze"
          }
        ],
        "timeLimit": 11,
        "passingScore": 5
      },
      {
        "id": "mega4-pet-vocabulary-extended-",
        "name": "Vocabulary (Extended)",
        "nameZh": "词汇（进阶）",
        "description": "Cambridge B1 Preliminary (PET) Vocabulary (Extended) practice",
        "descriptionZh": "剑桥B1 Preliminary词汇（进阶）练习",
        "questions": [
          {
            "id": "mega4-pet-v3",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Operators now try to de-orbit satellites within twenty-five years of _____.\"",
            "questionZh": "选择最合适的词填空：“Operators now try to de-orbit satellites within twenty-five years of _____.”",
            "options": [
              "retirement",
              "effect",
              "result",
              "factor",
              "cost"
            ],
            "optionsZh": [
              "退役",
              "影响",
              "结果",
              "因素",
              "代价"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about space debris, and \"retirement\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是太空垃圾，只有“retirement”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-pet-v4",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Supermarkets have begun selling imperfect _____ at lower prices.\"",
            "questionZh": "选择最合适的词填空：“Supermarkets have begun selling imperfect _____ at lower prices.”",
            "options": [
              "vegetables",
              "conditions",
              "systems",
              "costs",
              "effects"
            ],
            "optionsZh": [
              "蔬菜",
              "条件",
              "系统",
              "代价",
              "影响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about food waste, and \"vegetables\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是食物浪费，只有“vegetables”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-pet-v5",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Users can reduce exposure, but the _____ should not fall on them alone.\"",
            "questionZh": "选择最合适的词填空：“Users can reduce exposure, but the _____ should not fall on them alone.”",
            "options": [
              "burden",
              "process",
              "system",
              "cost",
              "effect"
            ],
            "optionsZh": [
              "负担",
              "过程",
              "系统",
              "代价",
              "影响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about digital privacy, and \"burden\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是数字隐私，只有“burden”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-pet-v6",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Moderate _____ raises heart rate and releases hormones that improve mood.\"",
            "questionZh": "选择最合适的词填空：“Moderate _____ raises heart rate and releases hormones that improve mood.”",
            "options": [
              "exercise",
              "result",
              "factor",
              "change",
              "measure"
            ],
            "optionsZh": [
              "运动",
              "结果",
              "因素",
              "变化",
              "措施"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about exercise and mental health, and \"exercise\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是运动与心理健康，只有“exercise”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-pet-v7",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Ramps and lifts are essential, but so are clear labels and trained staff.\"",
            "questionZh": "选择最合适的词填空：“Ramps and lifts are essential, but so are clear labels and trained staff.”",
            "options": [
              "overwhelming",
              "method",
              "benefit",
              "effect",
              "process"
            ],
            "optionsZh": [
              "（不符合上下文）overwhelming",
              "方法",
              "好处",
              "影响",
              "过程"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about museum accessibility, and \"overwhelming\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是博物馆无障碍，只有“overwhelming”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-pet-v8",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Clothes are now worn far fewer times before being discarded than a _____ ago.\"",
            "questionZh": "选择最合适的词填空：“Clothes are now worn far fewer times before being discarded than a _____ ago.”",
            "options": [
              "generation",
              "system",
              "cost",
              "measure",
              "result"
            ],
            "optionsZh": [
              "一代人",
              "系统",
              "代价",
              "措施",
              "结果"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about sustainable fashion, and \"generation\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是可持续时尚，只有“generation”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-pet-v9",
            "section": "Vocabulary (Extended)",
            "question": "Choose the word that best completes the sentence: \"Cargo bikes can replace a van for short delivery trips.\"",
            "questionZh": "选择最合适的词填空：“Cargo bikes can replace a van for short delivery trips.”",
            "options": [
              "protected",
              "factor",
              "change",
              "process",
              "method"
            ],
            "optionsZh": [
              "（不符合上下文）protected",
              "因素",
              "变化",
              "过程",
              "方法"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about urban cycling, and \"protected\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是城市骑行，只有“protected”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "vocabulary"
          }
        ],
        "timeLimit": 10,
        "passingScore": 4
      },
      {
        "id": "mega4-pet-grammar-extended-",
        "name": "Grammar (Extended)",
        "nameZh": "语法（进阶）",
        "description": "Cambridge B1 Preliminary (PET) Grammar (Extended) practice",
        "descriptionZh": "剑桥B1 Preliminary语法（进阶）练习",
        "questions": [
          {
            "id": "mega4-pet-g10",
            "section": "Grammar (Extended)",
            "question": "He would rather ___ at home tonight.",
            "questionZh": "他今晚宁愿___在家里。",
            "options": [
              "stay",
              "to stay",
              "staying",
              "stayed"
            ],
            "optionsZh": [
              "待着（原形）",
              "待着（不定式）",
              "待着（动名词）",
              "待着（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Would rather\" is followed by the bare infinitive \"stay\". The \"to stay\" option is a frequent error because many verbs take a to-infinitive.",
            "explanationZh": "would rather 后接不带 to 的动词原形 stay。“to stay”是常见错误，因为许多动词确实接 to 不定式。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g11",
            "section": "Grammar (Extended)",
            "question": "The teacher asked us to hand in the essay ___ Friday.",
            "questionZh": "老师让我们___星期五之前交作文。",
            "options": [
              "by",
              "until",
              "since",
              "for"
            ],
            "optionsZh": [
              "到……之前",
              "直到",
              "自从",
              "为了"
            ],
            "correctAnswer": 0,
            "explanation": "\"By Friday\" means no later than Friday. \"Until Friday\" would describe a continuing action, which does not fit a one-off submission.",
            "explanationZh": "by Friday 意为不迟于周五。until Friday 描述持续的动作，不适用于一次性提交。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g12",
            "section": "Grammar (Extended)",
            "question": "___ the heavy rain, the match continued.",
            "questionZh": "___大雨，比赛继续进行。",
            "options": [
              "Despite",
              "Although",
              "However",
              "Because"
            ],
            "optionsZh": [
              "尽管（后接名词）",
              "虽然（后接从句）",
              "然而",
              "因为"
            ],
            "correctAnswer": 0,
            "explanation": "\"Despite\" is followed by a noun phrase, which fits \"the heavy rain\". \"Although\" needs a full clause, and \"however\" cannot join the two parts this way.",
            "explanationZh": "despite 后接名词短语，与 the heavy rain 搭配。although 需要完整从句，however 也不能这样连接两部分。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g13",
            "section": "Grammar (Extended)",
            "question": "This is the laboratory ___ the vaccine was developed.",
            "questionZh": "这就是___疫苗的实验室。",
            "options": [
              "where",
              "which",
              "that",
              "who"
            ],
            "optionsZh": [
              "在那里（地点副词）",
              "哪个（关系代词）",
              "那个（关系代词）",
              "谁"
            ],
            "correctAnswer": 0,
            "explanation": "The clause after the blank is complete (\"the vaccine was developed\"), so a place adverb \"where\" is needed. \"Which\" or \"that\" would leave the place meaning unexpressed.",
            "explanationZh": "空格后的从句结构完整（the vaccine was developed），因此需要地点副词 where。which 或 that 无法表达地点含义。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-pet-g14",
            "section": "Grammar (Extended)",
            "question": "My brother and I ___ football in the park every Saturday morning.",
            "questionZh": "我和弟弟每周六上午___足球。",
            "options": [
              "play",
              "plays",
              "playing",
              "is playing"
            ],
            "optionsZh": [
              "踢（复数主语一般现在时）",
              "踢（第三人称单数）",
              "踢（分词）",
              "正在踢（单数）"
            ],
            "correctAnswer": 0,
            "explanation": "The compound subject \"My brother and I\" is plural, so the base present form \"play\" is correct. \"Plays\" is singular, \"playing\" cannot serve as the main verb without an auxiliary, and \"is playing\" does not agree with a plural subject.",
            "explanationZh": "并列主语 My brother and I 是复数，因此应选一般现在时原形 play。plays 是第三人称单数形式，playing 没有助动词不能作谓语，is playing 与复数主语不一致。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          }
        ],
        "timeLimit": 7,
        "passingScore": 3
      }
    ],
    "totalQuestions": 57,
    "estimatedHours": 6
  },
  {
    "id": "mega4-fce",
    "name": "Cambridge B2 First (FCE)",
    "nameZh": "剑桥B2 First",
    "description": "B2 First reading, writing, listening and speaking practice",
    "descriptionZh": "B2 First 阅读、写作、听力与口语练习",
    "icon": "📘",
    "color": "from-violet-600 to-purple-500",
    "sections": [
      {
        "id": "mega4-fce-reading-and-use-of-english",
        "name": "Reading and Use of English",
        "nameZh": "阅读与英语运用",
        "description": "Cambridge B2 First (FCE) Reading and Use of English practice",
        "descriptionZh": "剑桥B2 First阅读与英语运用练习",
        "questions": [
          {
            "id": "mega4-fce-r0-q1",
            "section": "Reading and Use of English",
            "question": "Read the passage below and answer questions 1-8.\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It examines space exploration from more than one angle.",
              "It argues that the debate over space exploration has been settled.",
              "It compares space exploration with an unrelated historical event.",
              "It tells the story of one person who discovered space exploration."
            ],
            "optionsZh": [
              "它从多个角度考察太空探索。",
              "它主张关于太空探索的争论已经尘埃落定。",
              "它把太空探索与一个无关的历史事件进行比较。",
              "它讲述了一个发现太空探索的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about space exploration and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于太空探索的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r0-q2",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Robotic probes cost less than crewed missions and take greater risks.",
              "Charging at home is cheap and convenient for drivers with a private parking space.",
              "Public fast chargers reduce range anxiety on long journeys.",
              "Battery production requires lithium, cobalt and other minerals, and mining has social costs."
            ],
            "optionsZh": [
              "机器人探测器成本低于载人任务，且能承担更大风险。",
              "对拥有私人停车位的司机来说，在家充电既便宜又方便。",
              "公共快速充电桩减少了长途旅行中的续航焦虑。",
              "电池生产需要锂、钴和其他矿物，而开采有社会成本。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Robotic probes cost less than crewed missions and take greater risks.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“机器人探测器成本低于载人任务，且能承担更大风险。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r0-q3",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Sending humans requires life support, shielding and a way to return them.",
              "Scientists debate whether public money is better spent on Earth-bound problems.",
              "Private companies have lowered the cost of reaching orbit.",
              "Charging at home is cheap and convenient for drivers with a private parking space."
            ],
            "optionsZh": [
              "送人上天需要生命维持系统、防护和返回方式。",
              "科学家争论公共资金是否更适合用于地球上的问题。",
              "私营公司降低了进入轨道的成本。",
              "对拥有私人停车位的司机来说，在家充电既便宜又方便。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r0-q4",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n4. As used in the passage, the word \"probes\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n4. 文中“probes”一词最接近的意思是：",
            "options": [
              "an unmanned craft sent to explore",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "送往探索的无人飞行器",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"probes\" refers to an unmanned craft sent to explore. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“probes”指的是送往探索的无人飞行器。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r0-q5",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n5. What is the author's tone toward space exploration?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, space exploration has moved from the margins of science policy to the centre of public debate. Robotic probes cost less than crewed missions and take greater risks. Sending humans requires life support, shielding and a way to return them. Scientists debate whether public money is better spent on Earth-bound problems. Private companies have lowered the cost of reaching orbit. International cooperation on the space station survived political tension. Not everyone is convinced. Space missions have produced weather satellites, navigation systems and new materials. Taken together, these findings suggest that space exploration works best when expectations are realistic.\n\n5. 作者对太空探索的语气是什么？",
            "options": [
              "Fair-minded and curious",
              "Openly scornful",
              "Apathetic",
              "Star-struck"
            ],
            "optionsZh": [
              "公正而好奇",
              "公开嘲讽",
              "冷漠",
              "盲目崇拜"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r1-q1",
            "section": "Reading and Use of English",
            "question": "Read the passage below and answer questions 1-8.\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It evaluates bilingual education, noting both strengths and limits.",
              "It argues that the debate over bilingual education has been settled.",
              "It compares bilingual education with an unrelated historical event.",
              "It tells the story of one person who discovered bilingual education."
            ],
            "optionsZh": [
              "它评估了双语教育，既指出优势也指出局限。",
              "它主张关于双语教育的争论已经尘埃落定。",
              "它把双语教育与一个无关的历史事件进行比较。",
              "它讲述了一个发现双语教育的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about bilingual education and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于双语教育的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r1-q2",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "The quality of teachers matters more than the exact number of hours taught in each language.",
              "Batteries can store surplus power for the evening, when demand peaks.",
              "Some communities object to the visual impact of turbines on nearby hills.",
              "Governments often support renewables through subsidies or guaranteed prices."
            ],
            "optionsZh": [
              "教师质量比每种语言的准确授课时数更重要。",
              "电池可以把多余的电力储存起来供需求高峰的傍晚使用。",
              "一些社区反对涡轮机对附近山丘的视觉影响。",
              "政府通常通过补贴或保证价格支持可再生能源。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"The quality of teachers matters more than the exact number of hours taught in each language.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“教师质量比每种语言的准确授课时数更重要。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r1-q3",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Parents sometimes fear that a second language will slow their child down.",
              "Programmes that suddenly drop the home language tend to lose the earlier benefits.",
              "Bilingual programmes teach some subjects in a child's home language and others in a second language.",
              "Batteries can store surplus power for the evening, when demand peaks."
            ],
            "optionsZh": [
              "家长有时担心第二语言会拖慢孩子的进度。",
              "突然取消母语的课程往往会失去先前的好处。",
              "双语课程用孩子的母语教授一些科目，用第二语言教授另一些科目。",
              "电池可以把多余的电力储存起来供需求高峰的傍晚使用。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r1-q4",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n4. As used in the passage, the word \"monolingual\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n4. 文中“monolingual”一词最接近的意思是：",
            "options": [
              "speaking or using only one language",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "只使用一种语言的",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"monolingual\" refers to speaking or using only one language. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“monolingual”指的是只使用一种语言的。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r1-q5",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n5. What is the author's tone toward bilingual education?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over bilingual education usually generates more heat than light, so it is worth examining the evidence. The quality of teachers matters more than the exact number of hours taught in each language. Parents sometimes fear that a second language will slow their child down. Programmes that suddenly drop the home language tend to lose the earlier benefits. Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Not everyone is convinced. Switching between languages exercises attention and planning, according to cognitive studies. For policy makers, the lesson is that bilingual education cannot be judged by a single number.\n\n5. 作者对双语教育的语气是什么？",
            "options": [
              "Balanced but interested",
              "Dismissive and hostile",
              "Completely indifferent",
              "Uncritically enthusiastic"
            ],
            "optionsZh": [
              "平衡但关注",
              "轻蔑敌对",
              "完全漠不关心",
              "不加批判地热情"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r2-q1",
            "section": "Reading and Use of English",
            "question": "Read the passage below and answer questions 1-8.\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It gives a balanced assessment of volunteering.",
              "It argues that the debate over volunteering has been settled.",
              "It compares volunteering with an unrelated historical event.",
              "It tells the story of one person who discovered volunteering."
            ],
            "optionsZh": [
              "它给出了对志愿服务的平衡评估。",
              "它主张关于志愿服务的争论已经尘埃落定。",
              "它把志愿服务与一个无关的历史事件进行比较。",
              "它讲述了一个发现志愿服务的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about volunteering and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于志愿服务的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r2-q2",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Sceptics note that unpaid work cannot replace adequately funded public services.",
              "Some communities object to the visual impact of turbines on nearby hills.",
              "Governments often support renewables through subsidies or guaranteed prices.",
              "Wind and solar farms produce electricity without burning fuel."
            ],
            "optionsZh": [
              "怀疑者指出，无偿工作不能取代资金充足的公共服务。",
              "一些社区反对涡轮机对附近山丘的视觉影响。",
              "政府通常通过补贴或保证价格支持可再生能源。",
              "风能和太阳能发电场不燃烧燃料就能发电。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Sceptics note that unpaid work cannot replace adequately funded public services.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“怀疑者指出，无偿工作不能取代资金充足的公共服务。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r2-q3",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "The most effective programmes match a volunteer's skills to a specific task.",
              "Volunteers give time without pay to schools, hospitals, shelters and sports clubs.",
              "Studies link regular volunteering with better mental health and stronger social ties.",
              "Some communities object to the visual impact of turbines on nearby hills."
            ],
            "optionsZh": [
              "最有效的项目把志愿者的技能与具体任务相匹配。",
              "志愿者无偿把时间投入学校、医院、收容所和体育俱乐部。",
              "研究把定期志愿服务与更好的心理健康和更强的社会联系联系起来。",
              "一些社区反对涡轮机对附近山丘的视觉影响。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r2-q4",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n4. As used in the passage, the word \"commit\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n4. 文中“commit”一词最接近的意思是：",
            "options": [
              "to promise time or effort to something",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "为某事承诺时间或精力",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"commit\" refers to to promise time or effort to something. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“commit”指的是为某事承诺时间或精力。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-fce-r2-q5",
            "section": "Reading and Use of English",
            "question": "Read the passage and answer the question.\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n5. What is the author's tone toward volunteering?",
            "questionZh": "阅读短文并回答问题。\n\nVolunteering is often discussed in simple terms, but the reality is more complicated. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Not everyone is convinced. Short, one-off events attract people who cannot commit every week. Whether volunteering continues to grow will depend as much on public trust as on technology.\n\n5. 作者对志愿服务的语气是什么？",
            "options": [
              "Even-handed yet engaged",
              "Openly contemptuous",
              "Detached to the point of boredom",
              "Blindly enthusiastic"
            ],
            "optionsZh": [
              "公正而投入",
              "公开蔑视",
              "冷淡到无聊",
              "盲目热情"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          }
        ],
        "timeLimit": 21,
        "passingScore": 9
      },
      {
        "id": "mega4-fce-listening",
        "name": "Listening",
        "nameZh": "听力",
        "description": "Cambridge B2 First (FCE) Listening practice",
        "descriptionZh": "剑桥B2 First听力练习",
        "questions": [
          {
            "id": "mega4-fce-l0-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about plastic pollution.\n\nProfessor: Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Of course, recycling helps, but only a small share of plastic is actually reprocessed. Whether plastic pollution continues to grow will depend as much on public trust as on technology.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about plastic pollution.\n\nProfessor: Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Of course, recycling helps, but only a small share of plastic is actually reprocessed. Whether plastic pollution continues to grow will depend as much on public trust as on technology.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding plastic pollution",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕塑料污染的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces plastic pollution, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "录音先说「Whether plastic pollution continues to grow will depend as much on public trust as on technology」，又提到「Researchers argue that reducing production is more effective than cleaning up afterwards」这样的局限，说明主题是塑料污染，对应选项「围绕塑料污染的主要问题」。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-fce-l0-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about plastic pollution.\n\nProfessor: Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Of course, recycling helps, but only a small share of plastic is actually reprocessed. Whether plastic pollution continues to grow will depend as much on public trust as on technology.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about plastic pollution.\n\nProfessor: Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Of course, recycling helps, but only a small share of plastic is actually reprocessed. Whether plastic pollution continues to grow will depend as much on public trust as on technology.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Plastic breaks into smaller fragments rather than disappearing.",
              "Many people struggle to start because the first session feels uncomfortable.",
              "Small, repeatable routines work better than ambitious plans that are abandoned.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "塑料会碎成更小的碎片，而不是消失。",
              "许多人难以开始，因为第一次锻炼让人感到不适。",
              "小而可重复的习惯比被放弃的宏大计划更有效。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Plastic breaks into smaller fragments rather than disappearing.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“塑料会碎成更小的碎片，而不是消失。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "listening"
          },
          {
            "id": "mega4-fce-l0-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about plastic pollution.\n\nProfessor: Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Of course, recycling helps, but only a small share of plastic is actually reprocessed. Whether plastic pollution continues to grow will depend as much on public trust as on technology.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about plastic pollution.\n\nProfessor: Researchers argue that reducing production is more effective than cleaning up afterwards. Plastic breaks into smaller fragments rather than disappearing. Particles under five millimetres are called microplastics. Of course, recycling helps, but only a small share of plastic is actually reprocessed. Whether plastic pollution continues to grow will depend as much on public trust as on technology.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to plastic pollution",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对塑料污染的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "listening"
          },
          {
            "id": "mega4-fce-l1-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about bilingual education.\n\nProfessor: Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Switching between languages exercises attention and planning, according to cognitive studies. Of course, programmes that suddenly drop the home language tend to lose the earlier benefits. Taken together, these findings suggest that bilingual education works best when expectations are realistic.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about bilingual education.\n\nProfessor: Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Switching between languages exercises attention and planning, according to cognitive studies. Of course, programmes that suddenly drop the home language tend to lose the earlier benefits. Taken together, these findings suggest that bilingual education works best when expectations are realistic.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding bilingual education",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕双语教育的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces bilingual education, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "录音中的「Of course, programmes that suddenly drop the home language tend to lose the earlier benefits」点出了双语教育的局限，而开头则描述其表现，因此主旨为「围绕双语教育的主要问题」。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "listening"
          },
          {
            "id": "mega4-fce-l1-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about bilingual education.\n\nProfessor: Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Switching between languages exercises attention and planning, according to cognitive studies. Of course, programmes that suddenly drop the home language tend to lose the earlier benefits. Taken together, these findings suggest that bilingual education works best when expectations are realistic.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about bilingual education.\n\nProfessor: Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Switching between languages exercises attention and planning, according to cognitive studies. Of course, programmes that suddenly drop the home language tend to lose the earlier benefits. Taken together, these findings suggest that bilingual education works best when expectations are realistic.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Children in well-designed programmes often match monolingual peers in reading within a few years.",
              "Admission fees are another barrier, which is why free days matter.",
              "Many museums now offer tactile tours, audio descriptions and quiet hours.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "设计良好的课程中的孩子往往在几年内阅读水平就能与单语同龄人相当。",
              "门票费用是另一个障碍，这就是免费开放日重要的原因。",
              "许多博物馆现在提供触觉导览、语音描述和安静时段。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Children in well-designed programmes often match monolingual peers in reading within a few years.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“设计良好的课程中的孩子往往在几年内阅读水平就能与单语同龄人相当。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-fce-l1-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about bilingual education.\n\nProfessor: Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Switching between languages exercises attention and planning, according to cognitive studies. Of course, programmes that suddenly drop the home language tend to lose the earlier benefits. Taken together, these findings suggest that bilingual education works best when expectations are realistic.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about bilingual education.\n\nProfessor: Bilingual programmes teach some subjects in a child's home language and others in a second language. Children in well-designed programmes often match monolingual peers in reading within a few years. Switching between languages exercises attention and planning, according to cognitive studies. Of course, programmes that suddenly drop the home language tend to lose the earlier benefits. Taken together, these findings suggest that bilingual education works best when expectations are realistic.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to bilingual education",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对双语教育的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "listening"
          }
        ],
        "timeLimit": 8,
        "passingScore": 4
      },
      {
        "id": "mega4-fce-writing",
        "name": "Writing",
        "nameZh": "写作",
        "description": "Cambridge B2 First (FCE) Writing practice",
        "descriptionZh": "剑桥B2 First写作练习",
        "questions": [
          {
            "id": "mega4-fce-w0",
            "section": "Writing",
            "question": "Write an essay: \"Remote work is better for employees and employers than office work.\" Do you agree?",
            "questionZh": "写一篇议论文：“远程办公对员工和雇主都优于办公室办公。”你同意吗？",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "medium",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-fce-w1",
            "section": "Writing",
            "question": "Write a review of a restaurant or café you know well, for readers of a local magazine.",
            "questionZh": "为一本本地杂志的读者撰写你熟悉的一家餐厅或咖啡馆的评论。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "hard",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-fce-w2",
            "section": "Writing",
            "question": "Write a formal letter to a local council proposing better bike lanes, explaining the benefits.",
            "questionZh": "给地方议会写一封正式信函，建议改善自行车道并说明好处。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "easy",
            "estimatedTime": 300,
            "type": "writing"
          }
        ],
        "timeLimit": 15,
        "passingScore": 2
      },
      {
        "id": "mega4-fce-grammar",
        "name": "Grammar",
        "nameZh": "语法",
        "description": "Cambridge B2 First (FCE) Grammar practice",
        "descriptionZh": "剑桥B2 First语法练习",
        "questions": [
          {
            "id": "mega4-fce-g0",
            "section": "Grammar",
            "question": "Neither of the answers ___ correct.",
            "questionZh": "两个答案都___正确的。",
            "options": [
              "is",
              "are",
              "were",
              "have"
            ],
            "optionsZh": [
              "是（单数）",
              "是（复数）",
              "是（复数过去）",
              "有"
            ],
            "correctAnswer": 0,
            "explanation": "\"Neither of\" takes a singular verb in formal English, so \"is\" is correct. \"Are\" is often heard in informal speech but is not accepted in the exam.",
            "explanationZh": "在正式英语中 neither of 后接单数动词，因此用 is。are 在口语中常见，但考试中不被接受。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g1",
            "section": "Grammar",
            "question": "The report that the committee reviewed ___ published last week.",
            "questionZh": "委员会审查的那份报告___上周出版。",
            "options": [
              "was",
              "were",
              "have",
              "be"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "有（复数）",
              "是（原形）"
            ],
            "correctAnswer": 0,
            "explanation": "The subject is the singular noun phrase \"The report\", so the singular past form \"was\" is required. \"Were\" would agree with a plural subject, which does not occur here.",
            "explanationZh": "主语是单数名词短语“The report”，因此需要单数过去式 was。were 只能与复数主语搭配，本句不适用。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g2",
            "section": "Grammar",
            "question": "Neither the students nor the teacher ___ aware of the change.",
            "questionZh": "学生和老师都没有意识到这一变化。",
            "options": [
              "was",
              "were",
              "have",
              "are"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "有（复数）",
              "是（复数现在式）"
            ],
            "correctAnswer": 0,
            "explanation": "With \"neither ... nor\", the verb agrees with the nearer subject, \"the teacher\", which is singular, so \"was\" is correct. \"Were\" would be right only if the nearest subject were plural.",
            "explanationZh": "在 neither...nor 结构中，动词与最近的主语一致，即单数的 the teacher，所以用 was。只有当最近的主语是复数时才用 were。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g3",
            "section": "Grammar",
            "question": "Only after the meeting ___ the final decision.",
            "questionZh": "直到会议之后，他们才宣布最终决定。",
            "options": [
              "did they announce",
              "they announced",
              "they announce",
              "do they announce"
            ],
            "optionsZh": [
              "他们宣布了（倒装）",
              "他们宣布了（正常语序）",
              "他们宣布（现在时）",
              "他们宣布（现在时倒装）"
            ],
            "correctAnswer": 0,
            "explanation": "A sentence beginning with \"Only after\" requires subject-verb inversion, and the past context needs \"did they announce\". The uninverted form \"they announced\" is grammatically wrong after this opening.",
            "explanationZh": "以 Only after 开头的句子需要主谓倒装，且表示过去，因此用 did they announce。不倒装的 they announced 在这个开头后不合语法。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g4",
            "section": "Grammar",
            "question": "Under no circumstances ___ the emergency exit during the test.",
            "questionZh": "在任何情况下，考生都___紧急出口。",
            "options": [
              "should candidates use",
              "candidates should use",
              "candidates use should",
              "should use candidates"
            ],
            "optionsZh": [
              "绝不应使用（倒装）",
              "应使用（正常语序）",
              "语序错误",
              "语序错误"
            ],
            "correctAnswer": 0,
            "explanation": "When a negative adverbial such as \"Under no circumstances\" opens a sentence, the subject and auxiliary invert, so \"should candidates use\" is correct. \"Candidates should use\" keeps normal word order and is ungrammatical after this opening.",
            "explanationZh": "当 Under no circumstances 这类否定副词短语置于句首时，主语和助动词需要倒装，因此应选 should candidates use。candidates should use 保持正常语序，放在该句首不合语法。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g5",
            "section": "Grammar",
            "question": "Neither the manager nor her assistants ___ willing to sign the form.",
            "questionZh": "经理和她的助手们___愿意在表格上签字。",
            "options": [
              "was",
              "were",
              "is",
              "has"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "是（单数现在时）",
              "有（第三人称单数）"
            ],
            "correctAnswer": 1,
            "explanation": "With \"neither ... nor\", the verb agrees with the nearer subject; \"assistants\" is plural, so the plural past form \"were\" is required. \"Was\" and \"is\" are singular, and \"has\" cannot complete this description of willingness.",
            "explanationZh": "在 neither ... nor 结构中，动词与较近的主语保持一致；assistants 是复数，因此需要用复数过去式 were。was 和 is 是单数形式，has 不能构成表示愿意的谓语。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g6",
            "section": "Grammar",
            "question": "By the time the guests arrived, the chef ___ the main course.",
            "questionZh": "客人们到达时，主厨___好主菜。",
            "options": [
              "has prepared",
              "had prepared",
              "prepares",
              "will prepare"
            ],
            "optionsZh": [
              "已经准备（现在完成时）",
              "已经准备（过去完成时）",
              "准备（一般现在时）",
              "将准备（一般将来时）"
            ],
            "correctAnswer": 1,
            "explanation": "The arrival of the guests is a past event, and the chef's work happened before it, so the past perfect \"had prepared\" is needed. \"Has prepared\" links to the present, while \"prepares\" and \"will prepare\" do not express an earlier past action.",
            "explanationZh": "客人的到达是过去的事件，而主厨准备主菜发生在它之前，因此需要用过去完成时 had prepared。has prepared 与现在相关，而 prepares 和 will prepare 都不能表达过去之前的动作。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g7",
            "section": "Grammar",
            "question": "Had the warning been issued earlier, the residents ___ the building in time.",
            "questionZh": "如果警告发布得更早，居民们___及时撤离这栋大楼。",
            "options": [
              "would evacuate",
              "would have evacuated",
              "evacuated",
              "have evacuated"
            ],
            "optionsZh": [
              "会撤离（与现在或将来相反的虚拟）",
              "本会撤离（与过去事实相反的虚拟）",
              "撤离了（一般过去时）",
              "已经撤离（现在完成时）"
            ],
            "correctAnswer": 1,
            "explanation": "This is an inverted third conditional: \"Had the warning been issued\" replaces \"If the warning had been issued\", so the main clause needs \"would have evacuated\". \"Would evacuate\" belongs to a second conditional and does not match the past reference.",
            "explanationZh": "这是倒装的第三条件句：Had the warning been issued 相当于 If the warning had been issued，因此主句需要用 would have evacuated。would evacuate 属于第二条件句，与过去的事实不符。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g8",
            "section": "Grammar",
            "question": "The instructions were so clear that even a complete beginner ___ follow them.",
            "questionZh": "说明书写得非常清楚，连完全的新手都___照着做。",
            "options": [
              "could",
              "could to",
              "can to",
              "was able"
            ],
            "optionsZh": [
              "能够",
              "能够（错误搭配）",
              "能够（错误搭配）",
              "能够（缺少 to）"
            ],
            "correctAnswer": 0,
            "explanation": "The modal verb \"could\" is followed directly by the base verb \"follow\". \"Could to\" and \"can to\" wrongly add \"to\" after a modal, and \"was able\" needs \"to\" before the verb, so only \"could\" fits the gap.",
            "explanationZh": "情态动词 could 后面直接接动词原形 follow。could to 和 can to 在情态动词后错误地加了 to，而 was able 后面必须有 to 才能接动词，因此只有 could 能填入空格。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g9",
            "section": "Grammar",
            "question": "The novel, ___ author grew up in this town, has been translated into twelve languages.",
            "questionZh": "这部___作者在这个小镇长大的小说已被翻译成十二种语言。",
            "options": [
              "which",
              "whose",
              "who",
              "that"
            ],
            "optionsZh": [
              "哪一个",
              "它的（所有格关系词）",
              "谁",
              "那个"
            ],
            "correctAnswer": 1,
            "explanation": "The noun \"author\" belongs to \"the novel\", so the possessive relative determiner \"whose\" is needed before it. \"Which\", \"who\" and \"that\" cannot show possession and would leave the relationship between the novel and the author unclear.",
            "explanationZh": "author 与 the novel 之间是所有关系，因此前面需要用表示所有格的關係限定词 whose。which、who 和 that 都不能表示所属关系，会使小说与作者之间的联系不明确。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "grammar"
          }
        ],
        "timeLimit": 14,
        "passingScore": 6
      },
      {
        "id": "mega4-fce-cloze",
        "name": "Cloze",
        "nameZh": "完形填空",
        "description": "Cambridge B2 First (FCE) Cloze practice",
        "descriptionZh": "剑桥B2 First完形填空练习",
        "questions": [
          {
            "id": "mega4-fce-cq9",
            "section": "Cloze",
            "question": "Choose the word that best completes each blank.\n\nRemote work has attracted growing (1). The success of a remote (2) depends more on clear communication than on (3). Remote work grew rapidly when (4) closed during the pandemic. Many (5) save the time and money they once spent commuting. Managers often worry that informal (6) disappear when (7) are scattered. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The (8) deserves careful study.\n\nBlank (1): Remote work has attracted growing (1).",
            "questionZh": "选择最合适的词填空。\n\nRemote work has attracted growing (1). The success of a remote (2) depends more on clear communication than on (3). Remote work grew rapidly when (4) closed during the pandemic. Many (5) save the time and money they once spent commuting. Managers often worry that informal (6) disappear when (7) are scattered. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The (8) deserves careful study.\n\n第(1)空：Remote work has attracted growing (1).",
            "options": [
              "attention",
              "orbit",
              "rehearsal",
              "plot"
            ],
            "optionsZh": [
              "关注",
              "轨道",
              "排练",
              "地块"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (1) comes from a passage about remote work, so \"attention\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(1)空所在的句子出自关于远程办公的短文，因此只有“attention”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-fce-cq10",
            "section": "Cloze",
            "question": "Blank (2): The success of a remote (2) depends more on clear communication than on (3).",
            "questionZh": "第(2)空：The success of a remote (2) depends more on clear communication than on (3).",
            "options": [
              "arrangement",
              "probe",
              "debris",
              "electricity"
            ],
            "optionsZh": [
              "安排",
              "探测器",
              "碎屑",
              "电力"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (2) comes from a passage about remote work, so \"arrangement\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(2)空所在的句子出自关于远程办公的短文，因此只有“arrangement”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-fce-cq11",
            "section": "Cloze",
            "question": "Blank (3): The success of a remote (2) depends more on clear communication than on (3).",
            "questionZh": "第(3)空：The success of a remote (2) depends more on clear communication than on (3).",
            "options": [
              "location",
              "access",
              "fragment",
              "surplus"
            ],
            "optionsZh": [
              "地点",
              "获取途径",
              "碎片",
              "盈余"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (3) comes from a passage about remote work, so \"location\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(3)空所在的句子出自关于远程办公的短文，因此只有“location”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-fce-cq12",
            "section": "Cloze",
            "question": "Blank (4): Remote work grew rapidly when (4) closed during the pandemic.",
            "questionZh": "第(4)空：Remote work grew rapidly when (4) closed during the pandemic.",
            "options": [
              "offices",
              "managers",
              "methods",
              "effects"
            ],
            "optionsZh": [
              "办公室",
              "管理者",
              "方法",
              "影响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (4) comes from a passage about remote work, so \"offices\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(4)空所在的句子出自关于远程办公的短文，因此只有“offices”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-fce-cq13",
            "section": "Cloze",
            "question": "Blank (5): Many (5) save the time and money they once spent commuting.",
            "questionZh": "第(5)空：Many (5) save the time and money they once spent commuting.",
            "options": [
              "employees",
              "teams",
              "systems",
              "measures"
            ],
            "optionsZh": [
              "员工",
              "团队",
              "系统",
              "措施"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (5) comes from a passage about remote work, so \"employees\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(5)空所在的句子出自关于远程办公的短文，因此只有“employees”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-fce-cq14",
            "section": "Cloze",
            "question": "Blank (6): Managers often worry that informal (6) disappear when (7) are scattered.",
            "questionZh": "第(6)空：Managers often worry that informal (6) disappear when (7) are scattered.",
            "options": [
              "conversations",
              "teams",
              "systems",
              "measures"
            ],
            "optionsZh": [
              "对话",
              "团队",
              "系统",
              "措施"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (6) comes from a passage about remote work, so \"conversations\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(6)空所在的句子出自关于远程办公的短文，因此只有“conversations”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-fce-cq15",
            "section": "Cloze",
            "question": "Blank (7): Managers often worry that informal (6) disappear when (7) are scattered.",
            "questionZh": "第(7)空：Managers often worry that informal (6) disappear when (7) are scattered.",
            "options": [
              "teams",
              "surveys",
              "benefits",
              "structures"
            ],
            "optionsZh": [
              "团队",
              "调查",
              "好处",
              "结构"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (7) comes from a passage about remote work, so \"teams\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(7)空所在的句子出自关于远程办公的短文，因此只有“teams”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-fce-cq16",
            "section": "Cloze",
            "question": "Blank (8): The (8) deserves careful study.",
            "questionZh": "第(8)空：The (8) deserves careful study.",
            "options": [
              "process",
              "rehearsal",
              "electricity",
              "teacher"
            ],
            "optionsZh": [
              "过程",
              "排练",
              "电力",
              "教师"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (8) comes from a passage about remote work, so \"process\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(8)空所在的句子出自关于远程办公的短文，因此只有“process”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "cloze"
          }
        ],
        "timeLimit": 11,
        "passingScore": 5
      },
      {
        "id": "mega4-fce-vocabulary",
        "name": "Vocabulary",
        "nameZh": "词汇",
        "description": "Cambridge B2 First (FCE) Vocabulary practice",
        "descriptionZh": "剑桥B2 First词汇练习",
        "questions": [
          {
            "id": "mega4-fce-v0",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Researchers caution that sleep cannot replace the effort of actually learning the _____.\"",
            "questionZh": "选择最合适的词填空：“Researchers caution that sleep cannot replace the effort of actually learning the _____.”",
            "options": [
              "material",
              "method",
              "benefit",
              "effect",
              "process"
            ],
            "optionsZh": [
              "材料",
              "方法",
              "好处",
              "影响",
              "过程"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about sleep and memory, and \"material\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是睡眠与记忆，只有“material”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-fce-v1",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Remote work grew rapidly when _____ closed during the pandemic.\"",
            "questionZh": "选择最合适的词填空：“Remote work grew rapidly when _____ closed during the pandemic.”",
            "options": [
              "offices",
              "factors",
              "changes",
              "conditions",
              "methods"
            ],
            "optionsZh": [
              "办公室",
              "因素",
              "变化",
              "条件",
              "方法"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about remote work, and \"offices\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是远程办公，只有“offices”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-fce-v2",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Particles under five millimetres are called _____.\"",
            "questionZh": "选择最合适的词填空：“Particles under five millimetres are called _____.”",
            "options": [
              "microplastics",
              "benefits",
              "effects",
              "results",
              "systems"
            ],
            "optionsZh": [
              "微塑料",
              "好处",
              "影响",
              "结果",
              "系统"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about plastic pollution, and \"microplastics\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是塑料污染，只有“microplastics”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-fce-v3",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Switching between languages exercises _____ and planning, according to cognitive studies.\"",
            "questionZh": "选择最合适的词填空：“Switching between languages exercises _____ and planning, according to cognitive studies.”",
            "options": [
              "attention",
              "benefit",
              "effect",
              "result",
              "system"
            ],
            "optionsZh": [
              "关注",
              "好处",
              "影响",
              "结果",
              "系统"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about bilingual education, and \"attention\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是双语教育，只有“attention”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-fce-v4",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Public fast chargers reduce range _____ on long journeys.\"",
            "questionZh": "选择最合适的词填空：“Public fast chargers reduce range _____ on long journeys.”",
            "options": [
              "anxiety",
              "cost",
              "measure",
              "method",
              "factor"
            ],
            "optionsZh": [
              "焦虑",
              "代价",
              "措施",
              "方法",
              "因素"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about electric vehicles, and \"anxiety\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是电动汽车，只有“anxiety”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-fce-v5",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Supporters reply that access to _____ is not the same as access to a quiet, warm, staffed space.\"",
            "questionZh": "选择最合适的词填空：“Supporters reply that access to _____ is not the same as access to a quiet, warm, staffed space.”",
            "options": [
              "information",
              "change",
              "process",
              "system",
              "benefit"
            ],
            "optionsZh": [
              "信息",
              "变化",
              "过程",
              "系统",
              "好处"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about public libraries, and \"information\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是公共图书馆，只有“information”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-fce-v6",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Governments often support renewables through subsidies or guaranteed _____.\"",
            "questionZh": "选择最合适的词填空：“Governments often support renewables through subsidies or guaranteed _____.”",
            "options": [
              "prices",
              "measures",
              "methods",
              "benefits",
              "changes"
            ],
            "optionsZh": [
              "（不符合上下文）prices",
              "措施",
              "方法",
              "好处",
              "变化"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about renewable energy, and \"prices\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是可再生能源，只有“prices”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-fce-v7",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Machine-learning _____ can flag suspicious shadows on medical scans.\"",
            "questionZh": "选择最合适的词填空：“Machine-learning _____ can flag suspicious shadows on medical scans.”",
            "options": [
              "models",
              "conditions",
              "systems",
              "costs",
              "effects"
            ],
            "optionsZh": [
              "模型",
              "条件",
              "系统",
              "代价",
              "影响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about artificial intelligence in medicine, and \"models\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是医学中的人工智能，只有“models”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-fce-v8",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Studies link regular volunteering with better mental _____ and stronger social ties.\"",
            "questionZh": "选择最合适的词填空：“Studies link regular volunteering with better mental _____ and stronger social ties.”",
            "options": [
              "health",
              "process",
              "system",
              "cost",
              "effect"
            ],
            "optionsZh": [
              "健康",
              "过程",
              "系统",
              "代价",
              "影响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about volunteering, and \"health\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是志愿服务，只有“health”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-fce-v9",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Corals and shellfish build shells from calcium carbonate, which dissolves more easily in acidic _____.\"",
            "questionZh": "选择最合适的词填空：“Corals and shellfish build shells from calcium carbonate, which dissolves more easily in acidic _____.”",
            "options": [
              "water",
              "result",
              "factor",
              "change",
              "measure"
            ],
            "optionsZh": [
              "水",
              "结果",
              "因素",
              "变化",
              "措施"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about ocean acidification, and \"water\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是海洋酸化，只有“water”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "vocabulary"
          }
        ],
        "timeLimit": 14,
        "passingScore": 6
      },
      {
        "id": "mega4-fce-grammar-extended-",
        "name": "Grammar (Extended)",
        "nameZh": "语法（进阶）",
        "description": "Cambridge B2 First (FCE) Grammar (Extended) practice",
        "descriptionZh": "剑桥B2 First语法（进阶）练习",
        "questions": [
          {
            "id": "mega4-fce-g10",
            "section": "Grammar (Extended)",
            "question": "No sooner ___ the office than the fire alarm went off.",
            "questionZh": "他刚___办公室，火警就响了。",
            "options": [
              "had he entered",
              "he had entered",
              "did he enter",
              "he entered"
            ],
            "optionsZh": [
              "他刚进入（倒装过去完成时）",
              "他已进入（正常语序）",
              "他进入（倒装一般过去时）",
              "他进入（正常语序）"
            ],
            "correctAnswer": 0,
            "explanation": "After the fronted negative expression \"No sooner\", the auxiliary comes before the subject and the past perfect is used, giving \"had he entered\". The normal order \"he had entered\" and the simple past forms do not fit the correlative pattern with \"than\".",
            "explanationZh": "否定短语 No sooner 置于句首时，助动词要放在主语之前并使用过去完成时，因此应选 had he entered。正常语序 he had entered 以及一般过去时形式都不符合与 than 搭配的句式。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g11",
            "section": "Grammar (Extended)",
            "question": "You ___ take an umbrella; the forecast says it will stay sunny all day.",
            "questionZh": "你___带伞；天气预报说整天都会是晴天。",
            "options": [
              "needn't",
              "mustn't",
              "shouldn't have",
              "couldn't"
            ],
            "optionsZh": [
              "不必",
              "禁止",
              "本不该",
              "不可能"
            ],
            "correctAnswer": 0,
            "explanation": "The forecast makes an umbrella unnecessary, so \"needn't\" expresses absence of necessity. \"Mustn't\" would forbid taking an umbrella, \"shouldn't have\" criticizes a past action, and \"couldn't\" refers to impossibility.",
            "explanationZh": "天气预报说明不需要带伞，因此 needn't 表示没有必要。mustn't 表示禁止带伞，shouldn't have 批评过去的行为，couldn't 则表示不可能。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g12",
            "section": "Grammar (Extended)",
            "question": "It was the first time she ___ a speech in front of such a large audience.",
            "questionZh": "这是她第一次在这么多观众面前___演讲。",
            "options": [
              "gives",
              "gave",
              "had given",
              "has given"
            ],
            "optionsZh": [
              "发表（一般现在时）",
              "发表（一般过去时）",
              "发表过（过去完成时）",
              "发表过（现在完成时）"
            ],
            "correctAnswer": 2,
            "explanation": "The structure \"It was the first time ...\" takes the past perfect to describe an experience before that past moment, so \"had given\" is correct. \"Gave\" simply reports the past event, while \"gives\" and \"has given\" clash with \"was\".",
            "explanationZh": "It was the first time ... 结构需要用过去完成时来描述那个过去时刻之前的经历，因此应选 had given。gave 只陈述过去的事件，而 gives 和 has given 与 was 的时态不一致。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g13",
            "section": "Grammar (Extended)",
            "question": "Scarcely ___ the platform when the train began to move.",
            "questionZh": "他刚___站台，火车就开动了。",
            "options": [
              "he had reached",
              "had he reached",
              "he reached",
              "did he reach"
            ],
            "optionsZh": [
              "他已经到达（正常语序）",
              "他刚到（倒装过去完成时）",
              "他到达（一般过去时）",
              "他到达（强调助动词）"
            ],
            "correctAnswer": 1,
            "explanation": "When \"Scarcely\" begins the sentence, inversion is required and the earlier arrival takes the past perfect, producing \"had he reached\". The normal order \"he had reached\" and the simple past forms do not follow the \"Scarcely ... when ...\" pattern.",
            "explanationZh": "Scarcely 置于句首时需要倒装，先发生的动作要用过去完成时，因此应选 had he reached。正常语序 he had reached 和一般过去时形式都不符合 Scarcely ... when ... 的句式。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-fce-g14",
            "section": "Grammar (Extended)",
            "question": "The museum is free, so you ___ pay to get in.",
            "questionZh": "博物馆免费开放，所以你___付费进入。",
            "options": [
              "don't have to",
              "mustn't",
              "can't",
              "shouldn't have"
            ],
            "optionsZh": [
              "不必",
              "禁止",
              "不能",
              "本不该"
            ],
            "correctAnswer": 0,
            "explanation": "The museum is free, which means payment is not necessary, so \"don't have to\" is the right choice. \"Mustn't\" and \"can't\" express prohibition or impossibility, and \"shouldn't have\" refers to a past mistake.",
            "explanationZh": "博物馆免费开放，说明不需要付费，因此应选 don't have to。mustn't 和 can't 表示禁止或不可能，shouldn't have 则指过去不该做某事。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          }
        ],
        "timeLimit": 7,
        "passingScore": 3
      }
    ],
    "totalQuestions": 57,
    "estimatedHours": 7
  },
  {
    "id": "mega4-ielts",
    "name": "IELTS Practice",
    "nameZh": "雅思练习",
    "description": "IELTS Academic reading, listening, writing and speaking",
    "descriptionZh": "雅思学术类阅读、听力、写作与口语",
    "icon": "🌍",
    "color": "from-teal-500 to-cyan-600",
    "sections": [
      {
        "id": "mega4-ielts-reading",
        "name": "Reading",
        "nameZh": "阅读",
        "description": "IELTS Practice Reading practice",
        "descriptionZh": "雅思练习阅读练习",
        "questions": [
          {
            "id": "mega4-ielts-r0-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It evaluates sustainable fashion, noting both strengths and limits.",
              "It argues that the debate over sustainable fashion has been settled.",
              "It compares sustainable fashion with an unrelated historical event.",
              "It tells the story of one person who discovered sustainable fashion."
            ],
            "optionsZh": [
              "它评估了可持续时尚，既指出优势也指出局限。",
              "它主张关于可持续时尚的争论已经尘埃落定。",
              "它把可持续时尚与一个无关的历史事件进行比较。",
              "它讲述了一个发现可持续时尚的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about sustainable fashion and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于可持续时尚的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r0-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Cotton farming accounts for a significant share of global pesticide use.",
              "Robotic probes cost less than crewed missions and take greater risks.",
              "Sending humans requires life support, shielding and a way to return them.",
              "Scientists debate whether public money is better spent on Earth-bound problems."
            ],
            "optionsZh": [
              "棉花种植占全球农药使用的很大一部分。",
              "机器人探测器成本低于载人任务，且能承担更大风险。",
              "送人上天需要生命维持系统、防护和返回方式。",
              "科学家争论公共资金是否更适合用于地球上的问题。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Cotton farming accounts for a significant share of global pesticide use.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“棉花种植占全球农药使用的很大一部分。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r0-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Clothes are now worn far fewer times before being discarded than a generation ago.",
              "Resale platforms extend a garment's life and reduce demand for new items.",
              "Some brands advertise 'green' collections while the rest of their range is unchanged.",
              "Robotic probes cost less than crewed missions and take greater risks."
            ],
            "optionsZh": [
              "与上一代人相比，如今衣服在丢弃前被穿着的次数少得多。",
              "转售平台延长了服装的寿命并减少对新品的需求。",
              "一些品牌宣传“绿色”系列，而其余产品却毫无改变。",
              "机器人探测器成本低于载人任务，且能承担更大风险。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r0-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n4. As used in the passage, the word \"synthetic\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n4. 文中“synthetic”一词最接近的意思是：",
            "options": [
              "made by chemical processes rather than naturally",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "通过化学过程而非自然方式制造的",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"synthetic\" refers to made by chemical processes rather than naturally. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“synthetic”指的是通过化学过程而非自然方式制造的。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r0-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n5. What is the author's tone toward sustainable fashion?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over sustainable fashion usually generates more heat than light, so it is worth examining the evidence. Cotton farming accounts for a significant share of global pesticide use. Clothes are now worn far fewer times before being discarded than a generation ago. Resale platforms extend a garment's life and reduce demand for new items. Some brands advertise 'green' collections while the rest of their range is unchanged. Repairing a jacket or resoling shoes is often cheaper than replacing them. Not everyone is convinced. Textile production uses large amounts of water and synthetic dyes. Whether sustainable fashion continues to grow will depend as much on public trust as on technology.\n\n5. 作者对可持续时尚的语气是什么？",
            "options": [
              "Objective yet engaged",
              "Bitterly dismissive",
              "Flat and uninterested",
              "Sweepingly positive"
            ],
            "optionsZh": [
              "客观而投入",
              "尖刻轻蔑",
              "平淡不感兴趣",
              "一味正面"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r1-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It gives a balanced assessment of water scarcity.",
              "It argues that the debate over water scarcity has been settled.",
              "It compares water scarcity with an unrelated historical event.",
              "It tells the story of one person who discovered water scarcity."
            ],
            "optionsZh": [
              "它给出了对水资源短缺的平衡评估。",
              "它主张关于水资源短缺的争论已经尘埃落定。",
              "它把水资源短缺与一个无关的历史事件进行比较。",
              "它讲述了一个发现水资源短缺的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about water scarcity and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于水资源短缺的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r1-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Drip irrigation delivers water directly to roots and can cut use by half.",
              "Studies in several cities found that households near a garden ate more fresh produce.",
              "The beds also absorb rainwater, which reduces pressure on storm drains during heavy storms.",
              "Volunteers report that the plots give neighbours a reason to talk to one another."
            ],
            "optionsZh": [
              "滴灌把水直接送到根部，可以将用水量减半。",
              "在几座城市进行的研究发现，花园附近的家庭吃了更多新鲜农产品。",
              "苗床还能吸收雨水，从而在暴雨期间减轻排水系统的压力。",
              "志愿者表示，这些地块让邻居们有了彼此交谈的理由。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Drip irrigation delivers water directly to roots and can cut use by half.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“滴灌把水直接送到根部，可以将用水量减半。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r1-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Cities often lose a quarter of their water through leaking pipes.",
              "Desalination produces drinking water from the sea but requires large amounts of energy.",
              "Rainwater harvesting on roofs reduces demand during dry months.",
              "Studies in several cities found that households near a garden ate more fresh produce."
            ],
            "optionsZh": [
              "城市常因管道泄漏损失四分之一的水。",
              "海水淡化从海洋生产饮用水，但需要大量能源。",
              "屋顶雨水收集减少了旱季的需求。",
              "在几座城市进行的研究发现，花园附近的家庭吃了更多新鲜农产品。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r1-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n4. As used in the passage, the word \"irrigation\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n4. 文中“irrigation”一词最接近的意思是：",
            "options": [
              "supplying water to crops",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "给农作物供水",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"irrigation\" refers to supplying water to crops. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“irrigation”指的是给农作物供水。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r1-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n5. What is the author's tone toward water scarcity?",
            "questionZh": "阅读短文并回答问题。\n\nWater scarcity is often discussed in simple terms, but the reality is more complicated. Drip irrigation delivers water directly to roots and can cut use by half. Cities often lose a quarter of their water through leaking pipes. Desalination produces drinking water from the sea but requires large amounts of energy. Rainwater harvesting on roofs reduces demand during dry months. Fresh water is a small fraction of the water on Earth, and much of it is frozen. Not everyone is convinced. Agriculture consumes the largest share, mostly for irrigation. Taken together, these findings suggest that water scarcity works best when expectations are realistic.\n\n5. 作者对水资源短缺的语气是什么？",
            "options": [
              "Fair-minded and curious",
              "Openly scornful",
              "Apathetic",
              "Star-struck"
            ],
            "optionsZh": [
              "公正而好奇",
              "公开嘲讽",
              "冷漠",
              "盲目崇拜"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r2-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It weighs the evidence for and against remote work.",
              "It argues that the debate over remote work has been settled.",
              "It compares remote work with an unrelated historical event.",
              "It tells the story of one person who discovered remote work."
            ],
            "optionsZh": [
              "它权衡了支持与反对远程办公的证据。",
              "它主张关于远程办公的争论已经尘埃落定。",
              "它把远程办公与一个无关的历史事件进行比较。",
              "它讲述了一个发现远程办公的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about remote work and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于远程办公的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r2-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Surveys of software teams found that focused work improved while mentoring suffered.",
              "Short naps can also help, although their effect is smaller than a full night of rest.",
              "Late-night screen use delays sleep and shortens the deep stages that matter most for memory.",
              "Researchers caution that sleep cannot replace the effort of actually learning the material."
            ],
            "optionsZh": [
              "对软件团队的调查发现，专注工作效率提高了，而指导却受到影响。",
              "短暂午睡也有帮助，尽管其效果小于整夜休息。",
              "深夜使用屏幕会推迟睡眠，并缩短对记忆最重要的深度阶段。",
              "研究人员提醒，睡眠不能替代真正学习材料的努力。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Surveys of software teams found that focused work improved while mentoring suffered.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“对软件团队的调查发现，专注工作效率提高了，而指导却受到影响。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r2-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Hybrid schedules, with two or three office days, are now the most common compromise.",
              "The success of a remote arrangement depends more on clear communication than on location.",
              "Remote work grew rapidly when offices closed during the pandemic.",
              "Short naps can also help, although their effect is smaller than a full night of rest."
            ],
            "optionsZh": [
              "每周两到三天到办公室的混合安排如今是最常见的折中方案。",
              "远程安排的成功更多取决于清晰的沟通，而不是地点。",
              "疫情期间办公室关闭，远程办公迅速发展。",
              "短暂午睡也有帮助，尽管其效果小于整夜休息。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r2-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n4. As used in the passage, the word \"communication\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n4. 文中“communication”一词最接近的意思是：",
            "options": [
              "to travel regularly between home and work",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "在住所与工作地点之间定期往返",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"communication\" refers to to travel regularly between home and work. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“communication”指的是在住所与工作地点之间定期往返。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-ielts-r2-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n5. What is the author's tone toward remote work?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, remote work has moved from the margins of business policy to the centre of public debate. Surveys of software teams found that focused work improved while mentoring suffered. Hybrid schedules, with two or three office days, are now the most common compromise. The success of a remote arrangement depends more on clear communication than on location. Remote work grew rapidly when offices closed during the pandemic. Many employees save the time and money they once spent commuting. Not everyone is convinced. Managers often worry that informal conversations disappear when teams are scattered. For policy makers, the lesson is that remote work cannot be judged by a single number.\n\n5. 作者对远程办公的语气是什么？",
            "options": [
              "Balanced but interested",
              "Dismissive and hostile",
              "Completely indifferent",
              "Uncritically enthusiastic"
            ],
            "optionsZh": [
              "平衡但关注",
              "轻蔑敌对",
              "完全漠不关心",
              "不加批判地热情"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          }
        ],
        "timeLimit": 21,
        "passingScore": 9
      },
      {
        "id": "mega4-ielts-listening",
        "name": "Listening",
        "nameZh": "听力",
        "description": "IELTS Practice Listening practice",
        "descriptionZh": "雅思练习听力练习",
        "questions": [
          {
            "id": "mega4-ielts-l0-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about community theatre.\n\nProfessor: Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. They give local actors, carpenters and designers a chance to practise their craft. Of course, funding is precarious, since grants and donations change from year to year. For policy makers, the lesson is that community theatre cannot be judged by a single number.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about community theatre.\n\nProfessor: Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. They give local actors, carpenters and designers a chance to practise their craft. Of course, funding is precarious, since grants and donations change from year to year. For policy makers, the lesson is that community theatre cannot be judged by a single number.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding community theatre",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕社区剧场的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces community theatre, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "讲座谈到「Professional theatres sometimes recruit talent discovered on these small stages」，并进一步指出「Community theatres are run by volunteers and often perform in converted buildings」，整段都在讨论社区剧场的问题，因此主旨题选「围绕社区剧场的主要问题」；其他选项录音里没有提及。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-ielts-l0-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about community theatre.\n\nProfessor: Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. They give local actors, carpenters and designers a chance to practise their craft. Of course, funding is precarious, since grants and donations change from year to year. For policy makers, the lesson is that community theatre cannot be judged by a single number.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about community theatre.\n\nProfessor: Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. They give local actors, carpenters and designers a chance to practise their craft. Of course, funding is precarious, since grants and donations change from year to year. For policy makers, the lesson is that community theatre cannot be judged by a single number.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Community theatres are run by volunteers and often perform in converted buildings.",
              "Batteries can store surplus power for the evening, when demand peaks.",
              "Some communities object to the visual impact of turbines on nearby hills.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "社区剧场由志愿者运营，常在改造过的建筑中演出。",
              "电池可以把多余的电力储存起来供需求高峰的傍晚使用。",
              "一些社区反对涡轮机对附近山丘的视觉影响。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Community theatres are run by volunteers and often perform in converted buildings.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“社区剧场由志愿者运营，常在改造过的建筑中演出。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "listening"
          },
          {
            "id": "mega4-ielts-l0-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about community theatre.\n\nProfessor: Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. They give local actors, carpenters and designers a chance to practise their craft. Of course, funding is precarious, since grants and donations change from year to year. For policy makers, the lesson is that community theatre cannot be judged by a single number.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about community theatre.\n\nProfessor: Professional theatres sometimes recruit talent discovered on these small stages. Community theatres are run by volunteers and often perform in converted buildings. They give local actors, carpenters and designers a chance to practise their craft. Of course, funding is precarious, since grants and donations change from year to year. For policy makers, the lesson is that community theatre cannot be judged by a single number.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to community theatre",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对社区剧场的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "listening"
          },
          {
            "id": "mega4-ielts-l1-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about water scarcity.\n\nProfessor: Fresh water is a small fraction of the water on Earth, and much of it is frozen. Agriculture consumes the largest share, mostly for irrigation. Drip irrigation delivers water directly to roots and can cut use by half. Of course, rainwater harvesting on roofs reduces demand during dry months. Whether water scarcity continues to grow will depend as much on public trust as on technology.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about water scarcity.\n\nProfessor: Fresh water is a small fraction of the water on Earth, and much of it is frozen. Agriculture consumes the largest share, mostly for irrigation. Drip irrigation delivers water directly to roots and can cut use by half. Of course, rainwater harvesting on roofs reduces demand during dry months. Whether water scarcity continues to grow will depend as much on public trust as on technology.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding water scarcity",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕水资源短缺的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces water scarcity, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "讲者举例「Of course, rainwater harvesting on roofs reduces demand during dry months」，随后承认「Whether water scarcity continues to grow will depend as much on public trust as on technology」，可见题目问的是围绕水资源短缺的问题，答案是「围绕水资源短缺的主要问题」。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "listening"
          },
          {
            "id": "mega4-ielts-l1-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about water scarcity.\n\nProfessor: Fresh water is a small fraction of the water on Earth, and much of it is frozen. Agriculture consumes the largest share, mostly for irrigation. Drip irrigation delivers water directly to roots and can cut use by half. Of course, rainwater harvesting on roofs reduces demand during dry months. Whether water scarcity continues to grow will depend as much on public trust as on technology.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about water scarcity.\n\nProfessor: Fresh water is a small fraction of the water on Earth, and much of it is frozen. Agriculture consumes the largest share, mostly for irrigation. Drip irrigation delivers water directly to roots and can cut use by half. Of course, rainwater harvesting on roofs reduces demand during dry months. Whether water scarcity continues to grow will depend as much on public trust as on technology.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Agriculture consumes the largest share, mostly for irrigation.",
              "The most promising use is triage: ranking cases so urgent patients are seen first.",
              "Doctors remain responsible for the final decision, whatever the software recommends.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "农业消耗的份额最大，主要用于灌溉。",
              "最有前景的用途是分诊：对病例排序，让紧急患者先就诊。",
              "无论软件建议什么，医生仍对最终决定负责。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Agriculture consumes the largest share, mostly for irrigation.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“农业消耗的份额最大，主要用于灌溉。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-ielts-l1-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about water scarcity.\n\nProfessor: Fresh water is a small fraction of the water on Earth, and much of it is frozen. Agriculture consumes the largest share, mostly for irrigation. Drip irrigation delivers water directly to roots and can cut use by half. Of course, rainwater harvesting on roofs reduces demand during dry months. Whether water scarcity continues to grow will depend as much on public trust as on technology.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about water scarcity.\n\nProfessor: Fresh water is a small fraction of the water on Earth, and much of it is frozen. Agriculture consumes the largest share, mostly for irrigation. Drip irrigation delivers water directly to roots and can cut use by half. Of course, rainwater harvesting on roofs reduces demand during dry months. Whether water scarcity continues to grow will depend as much on public trust as on technology.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to water scarcity",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对水资源短缺的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "listening"
          }
        ],
        "timeLimit": 8,
        "passingScore": 4
      },
      {
        "id": "mega4-ielts-writing",
        "name": "Writing",
        "nameZh": "写作",
        "description": "IELTS Practice Writing practice",
        "descriptionZh": "雅思练习写作练习",
        "questions": [
          {
            "id": "mega4-ielts-w0",
            "section": "Writing",
            "question": "Write an essay: \"Governments should invest more in public transport than in roads for private cars.\" Discuss both views and give your opinion.",
            "questionZh": "写一篇议论文：“政府应更多投资公共交通而非私家车道路。”讨论双方观点并给出你的看法。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "medium",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-ielts-w1",
            "section": "Writing",
            "question": "The chart shows the share of households recycling in four countries: 28%, 47%, 61% and 73%. Summarise the main features and make comparisons.",
            "questionZh": "图表显示四个国家的家庭回收比例：28%、47%、61%和73%。概括主要特征并作比较。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "hard",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-ielts-w2",
            "section": "Writing",
            "question": "Write an essay: \"Universities should teach practical skills rather than pure theory.\" To what extent do you agree?",
            "questionZh": "写一篇议论文：“大学应教授实用技能而非纯理论。”你在多大程度上同意？",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "easy",
            "estimatedTime": 300,
            "type": "writing"
          }
        ],
        "timeLimit": 15,
        "passingScore": 2
      },
      {
        "id": "mega4-ielts-grammar",
        "name": "Grammar",
        "nameZh": "语法",
        "description": "IELTS Practice Grammar practice",
        "descriptionZh": "雅思练习语法练习",
        "questions": [
          {
            "id": "mega4-ielts-g0",
            "section": "Grammar",
            "question": "He would rather ___ at home tonight.",
            "questionZh": "他今晚宁愿___在家里。",
            "options": [
              "stay",
              "to stay",
              "staying",
              "stayed"
            ],
            "optionsZh": [
              "待着（原形）",
              "待着（不定式）",
              "待着（动名词）",
              "待着（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Would rather\" is followed by the bare infinitive \"stay\". The \"to stay\" option is a frequent error because many verbs take a to-infinitive.",
            "explanationZh": "would rather 后接不带 to 的动词原形 stay。“to stay”是常见错误，因为许多动词确实接 to 不定式。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g1",
            "section": "Grammar",
            "question": "The teacher asked us to hand in the essay ___ Friday.",
            "questionZh": "老师让我们___星期五之前交作文。",
            "options": [
              "by",
              "until",
              "since",
              "for"
            ],
            "optionsZh": [
              "到……之前",
              "直到",
              "自从",
              "为了"
            ],
            "correctAnswer": 0,
            "explanation": "\"By Friday\" means no later than Friday. \"Until Friday\" would describe a continuing action, which does not fit a one-off submission.",
            "explanationZh": "by Friday 意为不迟于周五。until Friday 描述持续的动作，不适用于一次性提交。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g2",
            "section": "Grammar",
            "question": "___ the heavy rain, the match continued.",
            "questionZh": "___大雨，比赛继续进行。",
            "options": [
              "Despite",
              "Although",
              "However",
              "Because"
            ],
            "optionsZh": [
              "尽管（后接名词）",
              "虽然（后接从句）",
              "然而",
              "因为"
            ],
            "correctAnswer": 0,
            "explanation": "\"Despite\" is followed by a noun phrase, which fits \"the heavy rain\". \"Although\" needs a full clause, and \"however\" cannot join the two parts this way.",
            "explanationZh": "despite 后接名词短语，与 the heavy rain 搭配。although 需要完整从句，however 也不能这样连接两部分。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g3",
            "section": "Grammar",
            "question": "This is the laboratory ___ the vaccine was developed.",
            "questionZh": "这就是___疫苗的实验室。",
            "options": [
              "where",
              "which",
              "that",
              "who"
            ],
            "optionsZh": [
              "在那里（地点副词）",
              "哪个（关系代词）",
              "那个（关系代词）",
              "谁"
            ],
            "correctAnswer": 0,
            "explanation": "The clause after the blank is complete (\"the vaccine was developed\"), so a place adverb \"where\" is needed. \"Which\" or \"that\" would leave the place meaning unexpressed.",
            "explanationZh": "空格后的从句结构完整（the vaccine was developed），因此需要地点副词 where。which 或 that 无法表达地点含义。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g4",
            "section": "Grammar",
            "question": "Rarely ___ such a convincing argument.",
            "questionZh": "我很少___如此有说服力的论证。",
            "options": [
              "have I heard",
              "I have heard",
              "I heard",
              "did I heard"
            ],
            "optionsZh": [
              "我听过（倒装）",
              "我听过（正常语序）",
              "我听过（一般过去）",
              "我听到（错误形式）"
            ],
            "correctAnswer": 0,
            "explanation": "A negative adverb \"Rarely\" at the front requires inversion: \"have I heard\". The uninverted order is wrong, and \"did I heard\" mixes an auxiliary with a past form.",
            "explanationZh": "否定副词 Rarely 置于句首需要倒装：have I heard。不倒装是错误的，did I heard 则把助动词与过去式混用。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g5",
            "section": "Grammar",
            "question": "The project, ___ cost exceeded the estimate, was delayed.",
            "questionZh": "这个项目___成本超出预算，因此被推迟了。",
            "options": [
              "whose",
              "which",
              "that",
              "who"
            ],
            "optionsZh": [
              "它的（所有格关系词）",
              "哪个",
              "那个",
              "谁"
            ],
            "correctAnswer": 0,
            "explanation": "\"Whose\" expresses possession: the project's cost. \"Which\" would need \"the cost of which\", and \"who\" refers only to people.",
            "explanationZh": "whose 表示所属关系：项目的成本。which 需要写成 the cost of which，而 who 只指人。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g6",
            "section": "Grammar",
            "question": "It was not until midnight ___ the results appeared.",
            "questionZh": "直到午夜，结果___出现。",
            "options": [
              "that",
              "when",
              "which",
              "then"
            ],
            "optionsZh": [
              "才（强调句连接词）",
              "当……时",
              "哪个",
              "然后"
            ],
            "correctAnswer": 0,
            "explanation": "This is an emphatic \"It was not until ... that ...\" structure, so \"that\" is required. \"When\" is a common trap because the sentence refers to time.",
            "explanationZh": "这是强调结构 It was not until...that...，因此必须用 that。因为句子涉及时间，when 是常见陷阱。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g7",
            "section": "Grammar",
            "question": "Neither of the answers ___ correct.",
            "questionZh": "两个答案都___正确的。",
            "options": [
              "is",
              "are",
              "were",
              "have"
            ],
            "optionsZh": [
              "是（单数）",
              "是（复数）",
              "是（复数过去）",
              "有"
            ],
            "correctAnswer": 0,
            "explanation": "\"Neither of\" takes a singular verb in formal English, so \"is\" is correct. \"Are\" is often heard in informal speech but is not accepted in the exam.",
            "explanationZh": "在正式英语中 neither of 后接单数动词，因此用 is。are 在口语中常见，但考试中不被接受。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          }
        ],
        "timeLimit": 11,
        "passingScore": 5
      },
      {
        "id": "mega4-ielts-vocabulary",
        "name": "Vocabulary",
        "nameZh": "词汇",
        "description": "IELTS Practice Vocabulary practice",
        "descriptionZh": "雅思练习词汇练习",
        "questions": [
          {
            "id": "mega4-ielts-v0",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Overfishing removes the _____ that clean the reef and keep algae in check.\"",
            "questionZh": "选择最合适的词填空：“Overfishing removes the _____ that clean the reef and keep algae in check.”",
            "options": [
              "fish",
              "measure",
              "method",
              "benefit",
              "change"
            ],
            "optionsZh": [
              "鱼类",
              "措施",
              "方法",
              "好处",
              "变化"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about coral reefs, and \"fish\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是珊瑚礁，只有“fish”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ielts-v1",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Some cities now publish _____ maps to guide planning decisions.\"",
            "questionZh": "选择最合适的词填空：“Some cities now publish _____ maps to guide planning decisions.”",
            "options": [
              "noise",
              "process",
              "system",
              "cost",
              "effect"
            ],
            "optionsZh": [
              "噪音",
              "过程",
              "系统",
              "代价",
              "影响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about noise pollution, and \"noise\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是噪音污染，只有“noise”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ielts-v2",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Community _____ are run by volunteers and often perform in converted buildings.\"",
            "questionZh": "选择最合适的词填空：“Community _____ are run by volunteers and often perform in converted buildings.”",
            "options": [
              "theatres",
              "methods",
              "benefits",
              "effects",
              "conditions"
            ],
            "optionsZh": [
              "剧院",
              "方法",
              "好处",
              "影响",
              "条件"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about community theatre, and \"theatres\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是社区剧场，只有“theatres”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ielts-v3",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Agriculture consumes the largest share, mostly for _____.\"",
            "questionZh": "选择最合适的词填空：“Agriculture consumes the largest share, mostly for _____.”",
            "options": [
              "irrigation",
              "method",
              "benefit",
              "effect",
              "process"
            ],
            "optionsZh": [
              "灌溉",
              "方法",
              "好处",
              "影响",
              "过程"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about water scarcity, and \"irrigation\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是水资源短缺，只有“irrigation”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ielts-v4",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Children who hear more _____, not just more words, develop larger vocabularies.\"",
            "questionZh": "选择最合适的词填空：“Children who hear more _____, not just more words, develop larger vocabularies.”",
            "options": [
              "conversation",
              "system",
              "cost",
              "measure",
              "result"
            ],
            "optionsZh": [
              "对话",
              "系统",
              "代价",
              "措施",
              "结果"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about early language learning, and \"conversation\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是早期语言学习，只有“conversation”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ielts-v5",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Scientists debate whether public money is better spent on Earth-bound problems.\"",
            "questionZh": "选择最合适的词填空：“Scientists debate whether public money is better spent on Earth-bound problems.”",
            "options": [
              "probe",
              "factor",
              "change",
              "process",
              "method"
            ],
            "optionsZh": [
              "探测器",
              "因素",
              "变化",
              "过程",
              "方法"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about space exploration, and \"probe\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是太空探索，只有“probe”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ielts-v6",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Volunteers report that the _____ give neighbours a reason to talk to one another.\"",
            "questionZh": "选择最合适的词填空：“Volunteers report that the _____ give neighbours a reason to talk to one another.”",
            "options": [
              "plots",
              "costs",
              "measures",
              "methods",
              "factors"
            ],
            "optionsZh": [
              "（不符合上下文）plots",
              "代价",
              "措施",
              "方法",
              "因素"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about urban community gardens, and \"plots\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是城市社区花园，只有“plots”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ielts-v7",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Researchers caution that sleep cannot replace the effort of actually learning the _____.\"",
            "questionZh": "选择最合适的词填空：“Researchers caution that sleep cannot replace the effort of actually learning the _____.”",
            "options": [
              "material",
              "cost",
              "measure",
              "method",
              "factor"
            ],
            "optionsZh": [
              "材料",
              "代价",
              "措施",
              "方法",
              "因素"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about sleep and memory, and \"material\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是睡眠与记忆，只有“material”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ielts-v8",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Remote work grew rapidly when _____ closed during the pandemic.\"",
            "questionZh": "选择最合适的词填空：“Remote work grew rapidly when _____ closed during the pandemic.”",
            "options": [
              "offices",
              "effects",
              "results",
              "factors",
              "costs"
            ],
            "optionsZh": [
              "办公室",
              "影响",
              "结果",
              "因素",
              "代价"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about remote work, and \"offices\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是远程办公，只有“offices”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-ielts-v9",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Particles under five millimetres are called _____.\"",
            "questionZh": "选择最合适的词填空：“Particles under five millimetres are called _____.”",
            "options": [
              "microplastics",
              "measures",
              "methods",
              "benefits",
              "changes"
            ],
            "optionsZh": [
              "微塑料",
              "措施",
              "方法",
              "好处",
              "变化"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about plastic pollution, and \"microplastics\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是塑料污染，只有“microplastics”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "vocabulary"
          }
        ],
        "timeLimit": 14,
        "passingScore": 6
      },
      {
        "id": "mega4-ielts-cloze",
        "name": "Cloze",
        "nameZh": "完形填空",
        "description": "IELTS Practice Cloze practice",
        "descriptionZh": "雅思练习完形填空练习",
        "questions": [
          {
            "id": "mega4-ielts-cq9",
            "section": "Cloze",
            "question": "Choose the word that best completes each blank.\n\nNoise (1) has attracted growing (2). Airport neighbourhoods often show higher rates of reported (3) problems. Some cities now publish (4) maps to guide planning decisions. Traffic, (5) and aircraft expose millions of people to high sound levels. Prolonged noise raises blood (6) and disturbs sleep. It is not only the volume but the (7) of a sound that keeps people awake. Double glazing and quiet asphalt can reduce (8) inside homes.\n\nBlank (1): Noise (1) has attracted growing (2).",
            "questionZh": "选择最合适的词填空。\n\nNoise (1) has attracted growing (2). Airport neighbourhoods often show higher rates of reported (3) problems. Some cities now publish (4) maps to guide planning decisions. Traffic, (5) and aircraft expose millions of people to high sound levels. Prolonged noise raises blood (6) and disturbs sleep. It is not only the volume but the (7) of a sound that keeps people awake. Double glazing and quiet asphalt can reduce (8) inside homes.\n\n第(1)空：Noise (1) has attracted growing (2).",
            "options": [
              "pollution",
              "substitute",
              "market",
              "risk"
            ],
            "optionsZh": [
              "污染",
              "替代品",
              "市场",
              "风险"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (1) comes from a passage about noise pollution, so \"pollution\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(1)空所在的句子出自关于噪音污染的短文，因此只有“pollution”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-ielts-cq10",
            "section": "Cloze",
            "question": "Blank (2): Noise (1) has attracted growing (2).",
            "questionZh": "第(2)空：Noise (1) has attracted growing (2).",
            "options": [
              "attention",
              "desalination",
              "price",
              "safety"
            ],
            "optionsZh": [
              "关注",
              "海水淡化",
              "价格",
              "安全"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (2) comes from a passage about noise pollution, so \"attention\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(2)空所在的句子出自关于噪音污染的短文，因此只有“attention”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-ielts-cq11",
            "section": "Cloze",
            "question": "Blank (3): Airport neighbourhoods often show higher rates of reported (3) problems.",
            "questionZh": "第(3)空：Airport neighbourhoods often show higher rates of reported (3) problems.",
            "options": [
              "sleep",
              "desalination",
              "price",
              "safety"
            ],
            "optionsZh": [
              "睡眠",
              "海水淡化",
              "价格",
              "安全"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (3) comes from a passage about noise pollution, so \"sleep\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(3)空所在的句子出自关于噪音污染的短文，因此只有“sleep”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-ielts-cq12",
            "section": "Cloze",
            "question": "Blank (4): Some cities now publish (4) maps to guide planning decisions.",
            "questionZh": "第(4)空：Some cities now publish (4) maps to guide planning decisions.",
            "options": [
              "noise",
              "scientist",
              "demand",
              "health"
            ],
            "optionsZh": [
              "噪音",
              "科学家",
              "需求",
              "健康"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (4) comes from a passage about noise pollution, so \"noise\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(4)空所在的句子出自关于噪音污染的短文，因此只有“noise”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-ielts-cq13",
            "section": "Cloze",
            "question": "Blank (5): Traffic, (5) and aircraft expose millions of people to high sound levels.",
            "questionZh": "第(5)空：Traffic, (5) and aircraft expose millions of people to high sound levels.",
            "options": [
              "construction",
              "children",
              "growth",
              "memory"
            ],
            "optionsZh": [
              "建设",
              "儿童",
              "增长",
              "记忆"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (5) comes from a passage about noise pollution, so \"construction\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(5)空所在的句子出自关于噪音污染的短文，因此只有“construction”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-ielts-cq14",
            "section": "Cloze",
            "question": "Blank (6): Prolonged noise raises blood (6) and disturbs sleep.",
            "questionZh": "第(6)空：Prolonged noise raises blood (6) and disturbs sleep.",
            "options": [
              "pressure",
              "government",
              "decline",
              "brain"
            ],
            "optionsZh": [
              "压力",
              "政府",
              "下降",
              "大脑"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (6) comes from a passage about noise pollution, so \"pressure\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(6)空所在的句子出自关于噪音污染的短文，因此只有“pressure”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-ielts-cq15",
            "section": "Cloze",
            "question": "Blank (7): It is not only the volume but the (7) of a sound that keeps people awake.",
            "questionZh": "第(7)空：It is not only the volume but the (7) of a sound that keeps people awake.",
            "options": [
              "unpredictability",
              "company",
              "risk",
              "exercise"
            ],
            "optionsZh": [
              "不可预测性",
              "公司",
              "风险",
              "运动"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (7) comes from a passage about noise pollution, so \"unpredictability\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(7)空所在的句子出自关于噪音污染的短文，因此只有“unpredictability”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-ielts-cq16",
            "section": "Cloze",
            "question": "Blank (8): Double glazing and quiet asphalt can reduce (8) inside homes.",
            "questionZh": "第(8)空：Double glazing and quiet asphalt can reduce (8) inside homes.",
            "options": [
              "exposure",
              "market",
              "safety",
              "stress"
            ],
            "optionsZh": [
              "暴露",
              "市场",
              "安全",
              "压力"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (8) comes from a passage about noise pollution, so \"exposure\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(8)空所在的句子出自关于噪音污染的短文，因此只有“exposure”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "cloze"
          }
        ],
        "timeLimit": 11,
        "passingScore": 5
      },
      {
        "id": "mega4-ielts-grammar-extended-",
        "name": "Grammar (Extended)",
        "nameZh": "语法（进阶）",
        "description": "IELTS Practice Grammar (Extended) practice",
        "descriptionZh": "雅思练习语法（进阶）练习",
        "questions": [
          {
            "id": "mega4-ielts-g8",
            "section": "Grammar (Extended)",
            "question": "The report that the committee reviewed ___ published last week.",
            "questionZh": "委员会审查的那份报告___上周出版。",
            "options": [
              "was",
              "were",
              "have",
              "be"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "有（复数）",
              "是（原形）"
            ],
            "correctAnswer": 0,
            "explanation": "The subject is the singular noun phrase \"The report\", so the singular past form \"was\" is required. \"Were\" would agree with a plural subject, which does not occur here.",
            "explanationZh": "主语是单数名词短语“The report”，因此需要单数过去式 was。were 只能与复数主语搭配，本句不适用。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g9",
            "section": "Grammar (Extended)",
            "question": "Neither the students nor the teacher ___ aware of the change.",
            "questionZh": "学生和老师都没有意识到这一变化。",
            "options": [
              "was",
              "were",
              "have",
              "are"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "有（复数）",
              "是（复数现在式）"
            ],
            "correctAnswer": 0,
            "explanation": "With \"neither ... nor\", the verb agrees with the nearer subject, \"the teacher\", which is singular, so \"was\" is correct. \"Were\" would be right only if the nearest subject were plural.",
            "explanationZh": "在 neither...nor 结构中，动词与最近的主语一致，即单数的 the teacher，所以用 was。只有当最近的主语是复数时才用 were。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g10",
            "section": "Grammar (Extended)",
            "question": "Only after the meeting ___ the final decision.",
            "questionZh": "直到会议之后，他们才宣布最终决定。",
            "options": [
              "did they announce",
              "they announced",
              "they announce",
              "do they announce"
            ],
            "optionsZh": [
              "他们宣布了（倒装）",
              "他们宣布了（正常语序）",
              "他们宣布（现在时）",
              "他们宣布（现在时倒装）"
            ],
            "correctAnswer": 0,
            "explanation": "A sentence beginning with \"Only after\" requires subject-verb inversion, and the past context needs \"did they announce\". The uninverted form \"they announced\" is grammatically wrong after this opening.",
            "explanationZh": "以 Only after 开头的句子需要主谓倒装，且表示过去，因此用 did they announce。不倒装的 they announced 在这个开头后不合语法。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g11",
            "section": "Grammar (Extended)",
            "question": "The new policy is expected to ___ the cost of housing.",
            "questionZh": "新政策预计会___住房成本。",
            "options": [
              "reduce",
              "reduces",
              "reducing",
              "reduced"
            ],
            "optionsZh": [
              "降低（原形）",
              "降低（第三人称单数）",
              "降低（动名词）",
              "降低（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "After \"to\" in an infinitive, the base form \"reduce\" is required. \"Reduces\" is finite, \"reducing\" is a participle and \"reduced\" is past, none of which follow \"to\" here.",
            "explanationZh": "不定式 to 之后需要动词原形 reduce。reduces 是限定形式，reducing 是分词，reduced 是过去式，都不能用在这里。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g12",
            "section": "Grammar (Extended)",
            "question": "The findings, ___ were published in a leading journal, have changed clinical practice.",
            "questionZh": "这些研究结果___发表在一流期刊上，已经改变了临床实践。",
            "options": [
              "that",
              "which",
              "who",
              "what"
            ],
            "optionsZh": [
              "那个（限制性关系代词）",
              "它们（非限制性关系代词）",
              "谁（指人）",
              "什么"
            ],
            "correctAnswer": 1,
            "explanation": "The clause between the commas adds extra information about \"findings\" and is non-restrictive, so \"which\" is required. \"That\" cannot introduce a non-restrictive relative clause, \"who\" refers to people, and \"what\" cannot refer back to a noun.",
            "explanationZh": "逗号之间的从句为非限制性定语从句，补充说明 findings，因此需要用 which。that 不能引导非限制性定语从句，who 指人，what 不能回指前面的名词。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g13",
            "section": "Grammar (Extended)",
            "question": "Little ___ that the decision would change the rest of his life.",
            "questionZh": "他___这个决定会改变他的余生。",
            "options": [
              "he realised",
              "did he realise",
              "he did realise",
              "realised he"
            ],
            "optionsZh": [
              "他意识到（正常语序）",
              "他意识到（倒装）",
              "他确实意识到（强调）",
              "意识到他（语序错误）"
            ],
            "correctAnswer": 1,
            "explanation": "The negative expression \"Little\" at the start of the sentence triggers inversion, so \"did he realise\" is correct. \"He realised\" keeps normal order, \"he did realise\" adds emphasis without inversion, and \"realised he\" is not a grammatical inversion.",
            "explanationZh": "否定词 Little 位于句首会触发倒装，因此应选 did he realise。he realised 保持正常语序，he did realise 只是强调而没有倒装，realised he 则不是正确的倒装结构。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-ielts-g14",
            "section": "Grammar (Extended)",
            "question": "If the weather ___ fine tomorrow, we will hold the ceremony in the garden.",
            "questionZh": "如果明天天气___好，我们将在花园里举行仪式。",
            "options": [
              "is",
              "will be",
              "would be",
              "were"
            ],
            "optionsZh": [
              "是（一般现在时）",
              "将会是（一般将来时）",
              "会是（过去虚拟）",
              "是（were 虚拟）"
            ],
            "correctAnswer": 0,
            "explanation": "In a first conditional, the if-clause uses the present simple instead of \"will\", so \"is\" is correct. \"Will be\" is not used in the if-clause, \"would be\" belongs to hypothetical conditionals, and \"were\" would suggest an unreal situation.",
            "explanationZh": "第一条件句的 if 从句用一般现在时表示将来，而不用 will，因此应选 is。if 从句中不能用 will be，would be 属于虚拟条件句，were 则表示不真实的情况。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          }
        ],
        "timeLimit": 10,
        "passingScore": 4
      }
    ],
    "totalQuestions": 57,
    "estimatedHours": 9
  },
  {
    "id": "mega4-toefl",
    "name": "TOEFL Practice",
    "nameZh": "托福练习",
    "description": "TOEFL reading, listening, writing and speaking",
    "descriptionZh": "托福阅读、听力、写作与口语",
    "icon": "📝",
    "color": "from-indigo-600 to-blue-500",
    "sections": [
      {
        "id": "mega4-toefl-reading",
        "name": "Reading",
        "nameZh": "阅读",
        "description": "TOEFL Practice Reading practice",
        "descriptionZh": "托福练习阅读练习",
        "questions": [
          {
            "id": "mega4-toefl-r0-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It gives a balanced assessment of volunteering.",
              "It argues that the debate over volunteering has been settled.",
              "It compares volunteering with an unrelated historical event.",
              "It tells the story of one person who discovered volunteering."
            ],
            "optionsZh": [
              "它给出了对志愿服务的平衡评估。",
              "它主张关于志愿服务的争论已经尘埃落定。",
              "它把志愿服务与一个无关的历史事件进行比较。",
              "它讲述了一个发现志愿服务的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about volunteering and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于志愿服务的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r0-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Studies link regular volunteering with better mental health and stronger social ties.",
              "Bicycles take far less space than cars, both on roads and when parked.",
              "Protected lanes reduce accidents more than painted lines do.",
              "Cycling improves the rider's health, but only if the air is reasonably clean."
            ],
            "optionsZh": [
              "研究把定期志愿服务与更好的心理健康和更强的社会联系联系起来。",
              "自行车无论行驶还是停放，占用的空间都远少于汽车。",
              "受保护的自行车道比画线车道更能减少事故。",
              "骑行有益骑士健康，但前提是空气相对清洁。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Studies link regular volunteering with better mental health and stronger social ties.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“研究把定期志愿服务与更好的心理健康和更强的社会联系联系起来。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r0-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Organisations benefit from extra hands, but training volunteers also costs time.",
              "Short, one-off events attract people who cannot commit every week.",
              "Sceptics note that unpaid work cannot replace adequately funded public services.",
              "Bicycles take far less space than cars, both on roads and when parked."
            ],
            "optionsZh": [
              "组织受益于额外的人手，但培训志愿者也要花费时间。",
              "短期的一次性活动吸引无法每周投入的人。",
              "怀疑者指出，无偿工作不能取代资金充足的公共服务。",
              "自行车无论行驶还是停放，占用的空间都远少于汽车。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r0-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n4. As used in the passage, the word \"commit\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n4. 文中“commit”一词最接近的意思是：",
            "options": [
              "to promise time or effort to something",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "为某事承诺时间或精力",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"commit\" refers to to promise time or effort to something. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“commit”指的是为某事承诺时间或精力。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r0-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n5. What is the author's tone toward volunteering?",
            "questionZh": "阅读短文并回答问题。\n\nOver the past decade, volunteering has moved from the margins of society policy to the centre of public debate. Studies link regular volunteering with better mental health and stronger social ties. Organisations benefit from extra hands, but training volunteers also costs time. Short, one-off events attract people who cannot commit every week. Sceptics note that unpaid work cannot replace adequately funded public services. The most effective programmes match a volunteer's skills to a specific task. Not everyone is convinced. Volunteers give time without pay to schools, hospitals, shelters and sports clubs. For policy makers, the lesson is that volunteering cannot be judged by a single number.\n\n5. 作者对志愿服务的语气是什么？",
            "options": [
              "Measured and attentive",
              "Sarcastic and hostile",
              "Wholly uninterested",
              "Naively optimistic"
            ],
            "optionsZh": [
              "克制而专注",
              "讽刺敌意",
              "完全不感兴趣",
              "天真乐观"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r1-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It weighs the evidence for and against exercise and mental health.",
              "It argues that the debate over exercise and mental health has been settled.",
              "It compares exercise and mental health with an unrelated historical event.",
              "It tells the story of one person who discovered exercise and mental health."
            ],
            "optionsZh": [
              "它权衡了支持与反对运动与心理健康的证据。",
              "它主张关于运动与心理健康的争论已经尘埃落定。",
              "它把运动与心理健康与一个无关的历史事件进行比较。",
              "它讲述了一个发现运动与心理健康的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about exercise and mental health and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于运动与心理健康的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r1-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Outdoor activity adds daylight exposure, which helps regulate sleep.",
              "Coral is an animal that lives with tiny algae partners inside its tissues.",
              "When water grows too warm, the coral expels the algae and turns white, a process called bleaching.",
              "Bleached coral can recover if temperatures fall again within a few weeks."
            ],
            "optionsZh": [
              "户外活动增加了日照，有助于调节睡眠。",
              "珊瑚是一种与微小藻类共生在组织内的动物。",
              "当水温过高时，珊瑚排出藻类并变白，这一过程被称为白化。",
              "如果温度在几周内再次下降，白化的珊瑚可以恢复。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Outdoor activity adds daylight exposure, which helps regulate sleep.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“户外活动增加了日照，有助于调节睡眠。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r1-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "The effect is not a substitute for treatment in severe depression.",
              "Many people struggle to start because the first session feels uncomfortable.",
              "Small, repeatable routines work better than ambitious plans that are abandoned.",
              "Coral is an animal that lives with tiny algae partners inside its tissues."
            ],
            "optionsZh": [
              "对于重度抑郁，这种效果不能替代治疗。",
              "许多人难以开始，因为第一次锻炼让人感到不适。",
              "小而可重复的习惯比被放弃的宏大计划更有效。",
              "珊瑚是一种与微小藻类共生在组织内的动物。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r1-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n4. As used in the passage, the word \"Moderate\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n4. 文中“Moderate”一词最接近的意思是：",
            "options": [
              "neither very small nor very large",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "既不大也不小的",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"Moderate\" refers to neither very small nor very large. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“Moderate”指的是既不大也不小的。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r1-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n5. What is the author's tone toward exercise and mental health?",
            "questionZh": "阅读短文并回答问题。\n\nAsk anyone who works with exercise and mental health and they will describe both enthusiasm and frustration. Outdoor activity adds daylight exposure, which helps regulate sleep. The effect is not a substitute for treatment in severe depression. Many people struggle to start because the first session feels uncomfortable. Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Not everyone is convinced. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Whether exercise and mental health continues to grow will depend as much on public trust as on technology.\n\n5. 作者对运动与心理健康的语气是什么？",
            "options": [
              "Objective yet engaged",
              "Bitterly dismissive",
              "Flat and uninterested",
              "Sweepingly positive"
            ],
            "optionsZh": [
              "客观而投入",
              "尖刻轻蔑",
              "平淡不感兴趣",
              "一味正面"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r2-q1",
            "section": "Reading",
            "question": "Read the passage below and answer questions 1-8.\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n1. What is the main idea of the passage?",
            "questionZh": "阅读下面的短文并回答第1-8题。\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n1. 这篇文章的主旨是什么？",
            "options": [
              "It examines noise pollution from more than one angle.",
              "It argues that the debate over noise pollution has been settled.",
              "It compares noise pollution with an unrelated historical event.",
              "It tells the story of one person who discovered noise pollution."
            ],
            "optionsZh": [
              "它从多个角度考察噪音污染。",
              "它主张关于噪音污染的争论已经尘埃落定。",
              "它把噪音污染与一个无关的历史事件进行比较。",
              "它讲述了一个发现噪音污染的人的故事。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage presents evidence about noise pollution and then balances it against a difficulty, so the main idea is a balanced evaluation. The option claiming the debate is settled is too strong: the author never says the questions are resolved.",
            "explanationZh": "文章呈现了关于噪音污染的证据，随后又指出困难，因此主旨是平衡的评估。“争论已尘埃落定”过于绝对，作者从未这样说。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r2-q2",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n2. According to the passage, which of the following is true?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n2. 根据文章，以下哪项是正确的？",
            "options": [
              "Double glazing and quiet asphalt can reduce exposure inside homes.",
              "When water grows too warm, the coral expels the algae and turns white, a process called bleaching.",
              "Bleached coral can recover if temperatures fall again within a few weeks.",
              "Overfishing removes the fish that clean the reef and keep algae in check."
            ],
            "optionsZh": [
              "双层玻璃和低噪音沥青可以减少室内的暴露。",
              "当水温过高时，珊瑚排出藻类并变白，这一过程被称为白化。",
              "如果温度在几周内再次下降，白化的珊瑚可以恢复。",
              "过度捕捞移除了清理礁石并控制藻类的鱼类。"
            ],
            "correctAnswer": 0,
            "explanation": "The passage states: \"Double glazing and quiet asphalt can reduce exposure inside homes.\" The other three statements do not appear in the passage; each comes from a different topic, so none can be supported by this text.",
            "explanationZh": "文章明确写道：“双层玻璃和低噪音沥青可以减少室内的暴露。”其余三项并未在文中出现，它们来自不同的话题，本文无法支持。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r2-q3",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n3. Which of the following is NOT mentioned in the passage?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n3. 以下哪项在文中没有提到？",
            "options": [
              "Airport neighbourhoods often show higher rates of reported sleep problems.",
              "Some cities now publish noise maps to guide planning decisions.",
              "Traffic, construction and aircraft expose millions of people to high sound levels.",
              "When water grows too warm, the coral expels the algae and turns white, a process called bleaching."
            ],
            "optionsZh": [
              "机场附近的社区往往报告更高的睡眠问题发生率。",
              "一些城市现在发布噪音地图来指导规划决策。",
              "交通、施工和飞机使数百万人暴露在高声级中。",
              "当水温过高时，珊瑚排出藻类并变白，这一过程被称为白化。"
            ],
            "correctAnswer": 3,
            "explanation": "The first three options are taken directly from the passage. The fourth statement is absent from the text, so it is the correct answer to this EXCEPT question.",
            "explanationZh": "前三项直接出自文章。第四项在文中找不到，因此是这道“除了”题的正确答案。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r2-q4",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n4. As used in the passage, the word \"Prolonged\" most nearly means:",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n4. 文中“Prolonged”一词最接近的意思是：",
            "options": [
              "lasting for a long time",
              "a formal ceremony that marks an ending",
              "a sudden drop in temperature",
              "a legal document about ownership"
            ],
            "optionsZh": [
              "持续很长时间的",
              "标志结束的正式仪式",
              "气温骤降",
              "关于所有权的法律文件"
            ],
            "correctAnswer": 0,
            "explanation": "In context, \"Prolonged\" refers to lasting for a long time. The other options describe unrelated things that do not fit the sentence.",
            "explanationZh": "在语境中，“Prolonged”指的是持续很长时间的。其他选项描述的是无关事物，不符合句意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "reading"
          },
          {
            "id": "mega4-toefl-r2-q5",
            "section": "Reading",
            "question": "Read the passage and answer the question.\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n5. What is the author's tone toward noise pollution?",
            "questionZh": "阅读短文并回答问题。\n\nThe debate over noise pollution usually generates more heat than light, so it is worth examining the evidence. Double glazing and quiet asphalt can reduce exposure inside homes. Airport neighbourhoods often show higher rates of reported sleep problems. Some cities now publish noise maps to guide planning decisions. Traffic, construction and aircraft expose millions of people to high sound levels. Prolonged noise raises blood pressure and disturbs sleep. Not everyone is convinced. It is not only the volume but the unpredictability of a sound that keeps people awake. Taken together, these findings suggest that noise pollution works best when expectations are realistic.\n\n5. 作者对噪音污染的语气是什么？",
            "options": [
              "Fair-minded and curious",
              "Openly scornful",
              "Apathetic",
              "Star-struck"
            ],
            "optionsZh": [
              "公正而好奇",
              "公开嘲讽",
              "冷漠",
              "盲目崇拜"
            ],
            "correctAnswer": 0,
            "explanation": "The author gives real evidence but also notes a serious difficulty, which shows a balanced, interested tone. An uncritically enthusiastic tone would ignore the problem, while a hostile tone would ignore the evidence.",
            "explanationZh": "作者给出了实际证据，也指出了严重困难，显示出平衡而关注的语气。不加批判地热情会忽略问题，敌对的语气则会忽略证据。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "reading"
          }
        ],
        "timeLimit": 21,
        "passingScore": 9
      },
      {
        "id": "mega4-toefl-listening",
        "name": "Listening",
        "nameZh": "听力",
        "description": "TOEFL Practice Listening practice",
        "descriptionZh": "托福练习听力练习",
        "questions": [
          {
            "id": "mega4-toefl-l0-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about digital privacy.\n\nProfessor: Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Of course, encryption protects messages in transit, but not the person at either end. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about digital privacy.\n\nProfessor: Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Of course, encryption protects messages in transit, but not the person at either end. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding digital privacy",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕数字隐私的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces digital privacy, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "讲者先描述数字隐私的具体情形（「Users can reduce exposure, but the burden should not fall on them alone」），再说明限制（「Every click, search and location ping can be recorded by companies and governments」），因此选「围绕数字隐私的主要问题」。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-toefl-l0-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about digital privacy.\n\nProfessor: Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Of course, encryption protects messages in transit, but not the person at either end. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about digital privacy.\n\nProfessor: Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Of course, encryption protects messages in transit, but not the person at either end. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Users can reduce exposure, but the burden should not fall on them alone.",
              "Participants who slept after studying a list of words recalled more of them the next morning.",
              "Short naps can also help, although their effect is smaller than a full night of rest.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "用户可以降低暴露风险，但责任不应只落在他们身上。",
              "学习单词表后睡觉的参与者第二天早上能回忆起更多单词。",
              "短暂午睡也有帮助，尽管其效果小于整夜休息。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Users can reduce exposure, but the burden should not fall on them alone.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“用户可以降低暴露风险，但责任不应只落在他们身上。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "listening"
          },
          {
            "id": "mega4-toefl-l0-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about digital privacy.\n\nProfessor: Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Of course, encryption protects messages in transit, but not the person at either end. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about digital privacy.\n\nProfessor: Laws such as the GDPR require companies to explain what they collect and why. Users can reduce exposure, but the burden should not fall on them alone. Every click, search and location ping can be recorded by companies and governments. Of course, encryption protects messages in transit, but not the person at either end. Taken together, these findings suggest that digital privacy works best when expectations are realistic.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to digital privacy",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对数字隐私的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "listening"
          },
          {
            "id": "mega4-toefl-l1-q15",
            "section": "Listening",
            "question": "You will hear part of a lecture about exercise and mental health.\n\nProfessor: Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Of course, many people struggle to start because the first session feels uncomfortable. For policy makers, the lesson is that exercise and mental health cannot be judged by a single number.\n\nQuestion 15: What is the lecture mainly about?",
            "questionZh": "You will hear part of a lecture about exercise and mental health.\n\nProfessor: Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Of course, many people struggle to start because the first session feels uncomfortable. For policy makers, the lesson is that exercise and mental health cannot be judged by a single number.\n\n第15题：这段讲座主要讲了什么？",
            "options": [
              "The main issues surrounding exercise and mental health",
              "The history of a local museum",
              "How to cook a traditional dish",
              "A famous painting"
            ],
            "optionsZh": [
              "围绕运动与心理健康的主要问题",
              "一家当地博物馆的历史",
              "如何烹饪一道传统菜肴",
              "一幅名画"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker introduces exercise and mental health, gives examples and then mentions a limitation, so the lecture is about the issues surrounding it. The other options are never mentioned.",
            "explanationZh": "录音先说「For policy makers, the lesson is that exercise and mental health cannot be judged by a single number」，又提到「Small, repeatable routines work better than ambitious plans that are abandoned」这样的局限，说明主题是运动与心理健康，对应选项「围绕运动与心理健康的主要问题」。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "listening"
          },
          {
            "id": "mega4-toefl-l1-q16",
            "section": "Listening",
            "question": "You will hear part of a lecture about exercise and mental health.\n\nProfessor: Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Of course, many people struggle to start because the first session feels uncomfortable. For policy makers, the lesson is that exercise and mental health cannot be judged by a single number.\n\nQuestion 16: According to the speaker, which statement is true?",
            "questionZh": "You will hear part of a lecture about exercise and mental health.\n\nProfessor: Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Of course, many people struggle to start because the first session feels uncomfortable. For policy makers, the lesson is that exercise and mental health cannot be judged by a single number.\n\n第16题：根据讲者，以下哪项是正确的？",
            "options": [
              "Moderate exercise raises heart rate and releases hormones that improve mood.",
              "Surveys of software teams found that focused work improved while mentoring suffered.",
              "Hybrid schedules, with two or three office days, are now the most common compromise.",
              "The topic has no practical value."
            ],
            "optionsZh": [
              "适度运动会提高心率并释放改善情绪的激素。",
              "对软件团队的调查发现，专注工作效率提高了，而指导却受到影响。",
              "每周两到三天到办公室的混合安排如今是最常见的折中方案。",
              "这个话题没有实际价值。"
            ],
            "correctAnswer": 0,
            "explanation": "The speaker says: \"Moderate exercise raises heart rate and releases hormones that improve mood.\" The other statements are not part of the lecture, and the last one contradicts the examples given.",
            "explanationZh": "讲者说：“适度运动会提高心率并释放改善情绪的激素。”其他说法不属于讲座内容，最后一项与所举例子相矛盾。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "listening"
          },
          {
            "id": "mega4-toefl-l1-q18",
            "section": "Listening",
            "question": "You will hear part of a lecture about exercise and mental health.\n\nProfessor: Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Of course, many people struggle to start because the first session feels uncomfortable. For policy makers, the lesson is that exercise and mental health cannot be judged by a single number.\n\nQuestion 18: What will the speaker probably discuss next?",
            "questionZh": "You will hear part of a lecture about exercise and mental health.\n\nProfessor: Small, repeatable routines work better than ambitious plans that are abandoned. Moderate exercise raises heart rate and releases hormones that improve mood. Trials show that thirty minutes of brisk walking can reduce symptoms of anxiety. Of course, many people struggle to start because the first session feels uncomfortable. For policy makers, the lesson is that exercise and mental health cannot be judged by a single number.\n\n第18题：讲者接下来可能讨论什么？",
            "options": [
              "Practical responses to exercise and mental health",
              "An unrelated sports result",
              "A recipe for dinner",
              "The end of the lecture"
            ],
            "optionsZh": [
              "对运动与心理健康的实际应对措施",
              "一项无关的体育比赛结果",
              "晚餐食谱",
              "讲座的结束"
            ],
            "correctAnswer": 0,
            "explanation": "After describing a limitation, a lecturer usually turns to solutions, so practical responses are the most likely next topic. The other options are unrelated to the content.",
            "explanationZh": "在描述局限之后，讲者通常会转向解决方案，因此最可能接着谈实际应对措施。其他选项与内容无关。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "listening"
          }
        ],
        "timeLimit": 8,
        "passingScore": 4
      },
      {
        "id": "mega4-toefl-writing",
        "name": "Writing",
        "nameZh": "写作",
        "description": "TOEFL Practice Writing practice",
        "descriptionZh": "托福练习写作练习",
        "questions": [
          {
            "id": "mega4-toefl-w0",
            "section": "Writing",
            "question": "Write an academic discussion post: \"Should cities ban cars from their centres?\" Give reasons and respond to another student who disagrees.",
            "questionZh": "写一篇学术讨论帖：“城市是否应禁止汽车进入市中心？”给出理由，并回应一位不同意的学生。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "medium",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-toefl-w1",
            "section": "Writing",
            "question": "Summarise the lecture you just heard on urban gardens, then state whether you agree with the professor.",
            "questionZh": "概括你刚听到的关于城市花园的讲座，然后说明你是否同意教授的观点。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "hard",
            "estimatedTime": 300,
            "type": "writing"
          },
          {
            "id": "mega4-toefl-w2",
            "section": "Writing",
            "question": "Do you agree that governments should fund space exploration? Write a short essay with examples.",
            "questionZh": "你是否同意政府应资助太空探索？写一篇带例子的短文。",
            "options": [
              "Write your response"
            ],
            "optionsZh": [
              "写出你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A strong answer addresses every part of the task, organises ideas into clear paragraphs, uses a range of grammar and vocabulary accurately, and gives specific examples rather than general claims. For this prompt, plan briefly before writing and leave time to check agreement, articles and spelling.",
            "explanationZh": "优秀回答会回应任务的每一部分，把观点组织成清晰段落，准确运用多样的语法和词汇，并给出具体例子而非泛泛而谈。针对这道题，先简要构思再动笔，并留出时间检查主谓一致、冠词和拼写。",
            "difficulty": "easy",
            "estimatedTime": 300,
            "type": "writing"
          }
        ],
        "timeLimit": 15,
        "passingScore": 2
      },
      {
        "id": "mega4-toefl-grammar",
        "name": "Grammar",
        "nameZh": "语法",
        "description": "TOEFL Practice Grammar practice",
        "descriptionZh": "托福练习语法练习",
        "questions": [
          {
            "id": "mega4-toefl-g0",
            "section": "Grammar",
            "question": "The proposal, ___ was published last year, won a prize.",
            "questionZh": "那本去年出版的提案获得了奖项。",
            "options": [
              "which",
              "who",
              "where",
              "what"
            ],
            "optionsZh": [
              "哪个（指物）",
              "谁（指人）",
              "哪里",
              "什么"
            ],
            "correctAnswer": 0,
            "explanation": "The relative pronoun refers to a thing, so \"which\" is correct. \"Who\" refers to people, \"where\" to places, and \"what\" cannot head a non-defining relative clause.",
            "explanationZh": "关系代词指物，因此用 which。who 指人，where 指地点，what 不能引导非限制性定语从句。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g1",
            "section": "Grammar",
            "question": "Hardly ___ the room when the phone rang.",
            "questionZh": "她刚___房间，电话就响了。",
            "options": [
              "had she entered",
              "she had entered",
              "did she enter",
              "she entered"
            ],
            "optionsZh": [
              "她刚进入（倒装）",
              "她已进入（正常语序）",
              "她进入（倒装）",
              "她进入（正常语序）"
            ],
            "correctAnswer": 0,
            "explanation": "\"Hardly\" at the beginning triggers inversion with the past perfect: \"had she entered\". The uninverted form and the simple past forms break the \"hardly ... when\" pattern.",
            "explanationZh": "Hardly 置于句首时，用过去完成时并倒装：had she entered。不倒装形式或一般过去时都破坏了 hardly...when 的搭配。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g2",
            "section": "Grammar",
            "question": "The committee approved the plan ___ objection.",
            "questionZh": "委员会___反对意见批准了该计划。",
            "options": [
              "without",
              "despite",
              "although",
              "unless"
            ],
            "optionsZh": [
              "没有",
              "尽管",
              "虽然",
              "除非"
            ],
            "correctAnswer": 0,
            "explanation": "\"Without objection\" means with no objection and fits the positive verb \"approved\". \"Despite\" and \"although\" would signal a contrast that the sentence does not express.",
            "explanationZh": "without objection 意为“没有反对意见”，与肯定的 approved 搭配。despite 和 although 表示转折，而本句并无转折。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g3",
            "section": "Grammar",
            "question": "It is essential that every participant ___ the safety rules.",
            "questionZh": "每位参与者___安全规则是至关重要的。",
            "options": [
              "follow",
              "follows",
              "following",
              "followed"
            ],
            "optionsZh": [
              "遵守（原形，虚拟）",
              "遵守（第三人称单数）",
              "遵守（分词）",
              "遵守（过去式）"
            ],
            "correctAnswer": 0,
            "explanation": "After \"It is essential that\", English uses the subjunctive, which takes the base form \"follow\" even with a singular subject. \"Follows\" is the most common wrong choice.",
            "explanationZh": "在 It is essential that 之后使用虚拟语气，即使主语是单数也用原形 follow。follows 是最常见的误选。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g4",
            "section": "Grammar",
            "question": "The professor insisted that the essay ___ submitted by Friday.",
            "questionZh": "教授坚持要求这篇论文在周五前___提交。",
            "options": [
              "be",
              "is",
              "was",
              "being"
            ],
            "optionsZh": [
              "被（虚拟语气原形）",
              "是（一般现在时）",
              "是（一般过去时）",
              "被（分词）"
            ],
            "correctAnswer": 0,
            "explanation": "Verbs such as \"insist\" that express a demand take the mandative subjunctive in the that-clause, which uses the base form \"be\" even in the passive. \"Is\" and \"was\" use ordinary tense marking, and \"being\" cannot form a finite predicate.",
            "explanationZh": "insist 等表示要求的动词后面的 that 从句用虚拟语气，即使是被动语态也使用原形 be。is 和 was 使用普通时态形式，being 不能单独构成谓语。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g5",
            "section": "Grammar",
            "question": "There ___ a few problems with the new software at first.",
            "questionZh": "起初，新软件___几个问题。",
            "options": [
              "was",
              "were",
              "has been",
              "is"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "已经有（单数现在完成时）",
              "是（单数现在时）"
            ],
            "correctAnswer": 1,
            "explanation": "In an existential \"there\" sentence the verb agrees with the following noun phrase, and \"a few problems\" is plural, so past plural \"were\" is correct. \"Was\", \"has been\" and \"is\" are all singular forms.",
            "explanationZh": "在 there be 存在句中，动词与后面的名词短语保持一致；a few problems 是复数，且事情发生在过去，因此应选 were。was、has been 和 is 都是单数形式。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g6",
            "section": "Grammar",
            "question": "The lecture was so boring that half the audience ___ asleep.",
            "questionZh": "讲座太无聊了，一半听众都___了。",
            "options": [
              "fell",
              "felt",
              "fallen",
              "falls"
            ],
            "optionsZh": [
              "进入（睡着，过去式）",
              "感觉（过去式）",
              "进入（过去分词）",
              "进入（第三人称单数）"
            ],
            "correctAnswer": 0,
            "explanation": "The expression for going to sleep is \"fall asleep\", and the past-tense narrative needs \"fell\". \"Felt\" means experienced a feeling, \"fallen\" needs an auxiliary such as \"had\", and \"falls\" is present tense.",
            "explanationZh": "表示睡着的固定搭配是 fall asleep，叙述过去的事情需要用过去式 fell。felt 意为感觉，fallen 需要与 had 等助动词连用，falls 则是现在时。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g7",
            "section": "Grammar",
            "question": "Only by working together ___ the team able to finish the project on time.",
            "questionZh": "只有齐心协力，团队才___按时完成项目。",
            "options": [
              "was",
              "were",
              "did",
              "has"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "助动词（过去式）",
              "有（第三人称单数）"
            ],
            "correctAnswer": 0,
            "explanation": "The fronted phrase \"Only by working together\" forces inversion of the auxiliary and subject, and the singular subject \"the team\" takes \"was\". \"Were\" disagrees with the singular subject, while \"did\" and \"has\" cannot be followed by \"able\".",
            "explanationZh": "句首的 Only by working together 要求助动词与主语倒装，单数主语 the team 应搭配 was。were 与单数主语不一致，did 和 has 后面都不能接 able。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          }
        ],
        "timeLimit": 11,
        "passingScore": 5
      },
      {
        "id": "mega4-toefl-vocabulary",
        "name": "Vocabulary",
        "nameZh": "词汇",
        "description": "TOEFL Practice Vocabulary practice",
        "descriptionZh": "托福练习词汇练习",
        "questions": [
          {
            "id": "mega4-toefl-v0",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Operators now try to de-orbit satellites within twenty-five years of _____.\"",
            "questionZh": "选择最合适的词填空：“Operators now try to de-orbit satellites within twenty-five years of _____.”",
            "options": [
              "retirement",
              "cost",
              "measure",
              "method",
              "factor"
            ],
            "optionsZh": [
              "退役",
              "代价",
              "措施",
              "方法",
              "因素"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about space debris, and \"retirement\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是太空垃圾，只有“retirement”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toefl-v1",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Supermarkets have begun selling imperfect _____ at lower prices.\"",
            "questionZh": "选择最合适的词填空：“Supermarkets have begun selling imperfect _____ at lower prices.”",
            "options": [
              "vegetables",
              "effects",
              "results",
              "factors",
              "costs"
            ],
            "optionsZh": [
              "蔬菜",
              "影响",
              "结果",
              "因素",
              "代价"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about food waste, and \"vegetables\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是食物浪费，只有“vegetables”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toefl-v2",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Users can reduce exposure, but the _____ should not fall on them alone.\"",
            "questionZh": "选择最合适的词填空：“Users can reduce exposure, but the _____ should not fall on them alone.”",
            "options": [
              "burden",
              "effect",
              "result",
              "factor",
              "cost"
            ],
            "optionsZh": [
              "负担",
              "影响",
              "结果",
              "因素",
              "代价"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about digital privacy, and \"burden\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是数字隐私，只有“burden”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toefl-v3",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Moderate _____ raises heart rate and releases hormones that improve mood.\"",
            "questionZh": "选择最合适的词填空：“Moderate _____ raises heart rate and releases hormones that improve mood.”",
            "options": [
              "exercise",
              "measure",
              "method",
              "benefit",
              "change"
            ],
            "optionsZh": [
              "运动",
              "措施",
              "方法",
              "好处",
              "变化"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about exercise and mental health, and \"exercise\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是运动与心理健康，只有“exercise”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toefl-v4",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Ramps and lifts are essential, but so are clear labels and trained staff.\"",
            "questionZh": "选择最合适的词填空：“Ramps and lifts are essential, but so are clear labels and trained staff.”",
            "options": [
              "overwhelming",
              "process",
              "system",
              "cost",
              "effect"
            ],
            "optionsZh": [
              "（不符合上下文）overwhelming",
              "过程",
              "系统",
              "代价",
              "影响"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about museum accessibility, and \"overwhelming\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是博物馆无障碍，只有“overwhelming”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toefl-v5",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Clothes are now worn far fewer times before being discarded than a _____ ago.\"",
            "questionZh": "选择最合适的词填空：“Clothes are now worn far fewer times before being discarded than a _____ ago.”",
            "options": [
              "generation",
              "result",
              "factor",
              "change",
              "measure"
            ],
            "optionsZh": [
              "一代人",
              "结果",
              "因素",
              "变化",
              "措施"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about sustainable fashion, and \"generation\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是可持续时尚，只有“generation”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toefl-v6",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Cargo bikes can replace a van for short delivery trips.\"",
            "questionZh": "选择最合适的词填空：“Cargo bikes can replace a van for short delivery trips.”",
            "options": [
              "protected",
              "method",
              "benefit",
              "effect",
              "process"
            ],
            "optionsZh": [
              "（不符合上下文）protected",
              "方法",
              "好处",
              "影响",
              "过程"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about urban cycling, and \"protected\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是城市骑行，只有“protected”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toefl-v7",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Overfishing removes the _____ that clean the reef and keep algae in check.\"",
            "questionZh": "选择最合适的词填空：“Overfishing removes the _____ that clean the reef and keep algae in check.”",
            "options": [
              "fish",
              "system",
              "cost",
              "measure",
              "result"
            ],
            "optionsZh": [
              "鱼类",
              "系统",
              "代价",
              "措施",
              "结果"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about coral reefs, and \"fish\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是珊瑚礁，只有“fish”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toefl-v8",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Some cities now publish _____ maps to guide planning decisions.\"",
            "questionZh": "选择最合适的词填空：“Some cities now publish _____ maps to guide planning decisions.”",
            "options": [
              "noise",
              "factor",
              "change",
              "process",
              "method"
            ],
            "optionsZh": [
              "噪音",
              "因素",
              "变化",
              "过程",
              "方法"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about noise pollution, and \"noise\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是噪音污染，只有“noise”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "vocabulary"
          },
          {
            "id": "mega4-toefl-v9",
            "section": "Vocabulary",
            "question": "Choose the word that best completes the sentence: \"Community _____ are run by volunteers and often perform in converted buildings.\"",
            "questionZh": "选择最合适的词填空：“Community _____ are run by volunteers and often perform in converted buildings.”",
            "options": [
              "theatres",
              "costs",
              "measures",
              "methods",
              "factors"
            ],
            "optionsZh": [
              "剧院",
              "代价",
              "措施",
              "方法",
              "因素"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence is about community theatre, and \"theatres\" is the word from the original statement that fits the context. The other options are plausible nouns but do not express the intended meaning.",
            "explanationZh": "这句话讲的是社区剧场，只有“theatres”符合原文语境。其他选项虽也是常见的名词，但不能表达原意。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "vocabulary"
          }
        ],
        "timeLimit": 14,
        "passingScore": 6
      },
      {
        "id": "mega4-toefl-cloze",
        "name": "Cloze",
        "nameZh": "完形填空",
        "description": "TOEFL Practice Cloze practice",
        "descriptionZh": "托福练习完形填空练习",
        "questions": [
          {
            "id": "mega4-toefl-cq9",
            "section": "Cloze",
            "question": "Choose the word that best completes each blank.\n\nFood (1) has attracted growing (2). Wasted food also wastes the (3), fuel and labour used to produce it. Supermarkets have begun selling imperfect (4) at lower prices. Simple (5), such as smaller plates and better fridges, cut household waste noticeably. Roughly a third of food produced for people is lost or thrown away. In rich countries most waste happens in shops and homes, at the end of the chain. In lower-income countries losses are often caused by poor (6) and transport. The (7) deserves careful study. The (8) deserves careful study.\n\nBlank (1): Food (1) has attracted growing (2).",
            "questionZh": "选择最合适的词填空。\n\nFood (1) has attracted growing (2). Wasted food also wastes the (3), fuel and labour used to produce it. Supermarkets have begun selling imperfect (4) at lower prices. Simple (5), such as smaller plates and better fridges, cut household waste noticeably. Roughly a third of food produced for people is lost or thrown away. In rich countries most waste happens in shops and homes, at the end of the chain. In lower-income countries losses are often caused by poor (6) and transport. The (7) deserves careful study. The (8) deserves careful study.\n\n第(1)空：Food (1) has attracted growing (2).",
            "options": [
              "waste",
              "sleep",
              "noise",
              "fish"
            ],
            "optionsZh": [
              "浪费",
              "睡眠",
              "噪音",
              "鱼类"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (1) comes from a passage about food waste, so \"waste\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(1)空所在的句子出自关于食物浪费的短文，因此只有“waste”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-toefl-cq10",
            "section": "Cloze",
            "question": "Blank (2): Food (1) has attracted growing (2).",
            "questionZh": "第(2)空：Food (1) has attracted growing (2).",
            "options": [
              "attention",
              "brain",
              "cycling",
              "temperature"
            ],
            "optionsZh": [
              "关注",
              "大脑",
              "骑行",
              "温度"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (2) comes from a passage about food waste, so \"attention\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(2)空所在的句子出自关于食物浪费的短文，因此只有“attention”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-toefl-cq11",
            "section": "Cloze",
            "question": "Blank (3): Wasted food also wastes the (3), fuel and labour used to produce it.",
            "questionZh": "第(3)空：Wasted food also wastes the (3), fuel and labour used to produce it.",
            "options": [
              "water",
              "exercise",
              "space",
              "climate"
            ],
            "optionsZh": [
              "水",
              "运动",
              "太空",
              "气候"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (3) comes from a passage about food waste, so \"water\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(3)空所在的句子出自关于食物浪费的短文，因此只有“water”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-toefl-cq12",
            "section": "Cloze",
            "question": "Blank (4): Supermarkets have begun selling imperfect (4) at lower prices.",
            "questionZh": "第(4)空：Supermarkets have begun selling imperfect (4) at lower prices.",
            "options": [
              "vegetables",
              "brands",
              "families",
              "corals"
            ],
            "optionsZh": [
              "蔬菜",
              "品牌",
              "家庭",
              "珊瑚"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (4) comes from a passage about food waste, so \"vegetables\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(4)空所在的句子出自关于食物浪费的短文，因此只有“vegetables”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 90,
            "type": "cloze"
          },
          {
            "id": "mega4-toefl-cq13",
            "section": "Cloze",
            "question": "Blank (5): Simple (5), such as smaller plates and better fridges, cut household waste noticeably.",
            "questionZh": "第(5)空：Simple (5), such as smaller plates and better fridges, cut household waste noticeably.",
            "options": [
              "changes",
              "critics",
              "lanes",
              "species"
            ],
            "optionsZh": [
              "变化",
              "批评者",
              "车道",
              "物种"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (5) comes from a passage about food waste, so \"changes\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(5)空所在的句子出自关于食物浪费的短文，因此只有“changes”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 105,
            "type": "cloze"
          },
          {
            "id": "mega4-toefl-cq14",
            "section": "Cloze",
            "question": "Blank (6): In lower-income countries losses are often caused by poor (6) and transport.",
            "questionZh": "第(6)空：In lower-income countries losses are often caused by poor (6) and transport.",
            "options": [
              "storage",
              "depression",
              "fish",
              "soil"
            ],
            "optionsZh": [
              "储存",
              "抑郁",
              "鱼类",
              "土壤"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (6) comes from a passage about food waste, so \"storage\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(6)空所在的句子出自关于食物浪费的短文，因此只有“storage”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "easy",
            "estimatedTime": 60,
            "type": "cloze"
          },
          {
            "id": "mega4-toefl-cq15",
            "section": "Cloze",
            "question": "Blank (7): The (7) deserves careful study.",
            "questionZh": "第(7)空：The (7) deserves careful study.",
            "options": [
              "process",
              "noise",
              "algae",
              "rain"
            ],
            "optionsZh": [
              "过程",
              "噪音",
              "藻类",
              "雨水"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (7) comes from a passage about food waste, so \"process\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(7)空所在的句子出自关于食物浪费的短文，因此只有“process”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "medium",
            "estimatedTime": 75,
            "type": "cloze"
          },
          {
            "id": "mega4-toefl-cq16",
            "section": "Cloze",
            "question": "Blank (8): The (8) deserves careful study.",
            "questionZh": "第(8)空：The (8) deserves careful study.",
            "options": [
              "result",
              "traffic",
              "temperature",
              "sea"
            ],
            "optionsZh": [
              "结果",
              "交通",
              "温度",
              "海洋"
            ],
            "correctAnswer": 0,
            "explanation": "The sentence around blank (8) comes from a passage about food waste, so \"result\" is the option that matches the meaning. The other words are possible nouns in English but describe something the passage is not discussing.",
            "explanationZh": "第(8)空所在的句子出自关于食物浪费的短文，因此只有“result”符合句意。其他词虽然在英语中也是名词，但描述的内容并非文章所谈。",
            "difficulty": "hard",
            "estimatedTime": 90,
            "type": "cloze"
          }
        ],
        "timeLimit": 11,
        "passingScore": 5
      },
      {
        "id": "mega4-toefl-grammar-extended-",
        "name": "Grammar (Extended)",
        "nameZh": "语法（进阶）",
        "description": "TOEFL Practice Grammar (Extended) practice",
        "descriptionZh": "托福练习语法（进阶）练习",
        "questions": [
          {
            "id": "mega4-toefl-g8",
            "section": "Grammar (Extended)",
            "question": "The meeting has been postponed until next Monday, ___?",
            "questionZh": "会议已经推迟到下周一了，___？",
            "options": [
              "hasn't it",
              "isn't it",
              "doesn't it",
              "wasn't it"
            ],
            "optionsZh": [
              "不是吗（现在完成时反意疑问）",
              "不是吗（一般现在时）",
              "不是吗（一般现在时助动词）",
              "不是吗（一般过去时）"
            ],
            "correctAnswer": 0,
            "explanation": "The statement uses the present perfect \"has been postponed\", so the tag question repeats the auxiliary \"has\" in negative form with the pronoun \"it\": \"hasn't it\". The other tags use the wrong auxiliary or tense.",
            "explanationZh": "陈述部分使用现在完成时 has been postponed，因此反意疑问句要用 has 的否定形式加代词 it，即 hasn't it。其他选项的助动词或时态都不正确。",
            "difficulty": "easy",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g9",
            "section": "Grammar (Extended)",
            "question": "The old bridge is believed ___ more than three hundred years ago.",
            "questionZh": "这座古桥据信___三百多年前。",
            "options": [
              "to build",
              "to have been built",
              "building",
              "to be building"
            ],
            "optionsZh": [
              "建造（不定式主动）",
              "已被建造（不定式完成被动）",
              "建造（分词）",
              "正在建造（不定式进行）"
            ],
            "correctAnswer": 1,
            "explanation": "The passive pattern \"is believed to ...\" needs a perfect passive infinitive because the building happened long ago and the bridge is the patient: \"to have been built\". \"To build\" is active, \"building\" cannot follow \"believed\" in this structure, and \"to be building\" describes an ongoing action.",
            "explanationZh": "被动结构 is believed to ... 需要用不定式的完成被动式，因为建造发生在很久以前且桥是被建造的，应选 to have been built。to build 是主动形式，building 不能用于该结构，to be building 表示正在进行的动作。",
            "difficulty": "medium",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g10",
            "section": "Grammar (Extended)",
            "question": "Not until the results were checked twice ___ the report.",
            "questionZh": "直到结果被核对了两遍，经理才___报告。",
            "options": [
              "the manager signed",
              "did the manager sign",
              "the manager did sign",
              "signed the manager"
            ],
            "optionsZh": [
              "经理签署了（正常语序）",
              "经理签署了（倒装）",
              "经理确实签署了（强调）",
              "签署了经理（语序错误）"
            ],
            "correctAnswer": 1,
            "explanation": "A sentence beginning with \"Not until\" requires subject-auxiliary inversion in the main clause, so \"did the manager sign\" is correct. \"The manager signed\" keeps normal order, \"the manager did sign\" adds emphasis without inverting, and \"signed the manager\" is ungrammatical.",
            "explanationZh": "以 Not until 开头的句子，主句需要主语与助动词倒装，因此应选 did the manager sign。the manager signed 保持正常语序，the manager did sign 只是强调，signed the manager 语序错误。",
            "difficulty": "hard",
            "estimatedTime": 75,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g11",
            "section": "Grammar (Extended)",
            "question": "If you had left earlier, you ___ the beginning of the film.",
            "questionZh": "如果你早点出发，你___电影的开头。",
            "options": [
              "would catch",
              "would have caught",
              "caught",
              "will catch"
            ],
            "optionsZh": [
              "会赶上（第二条件句）",
              "本会赶上（第三条件句）",
              "赶上了（一般过去时）",
              "将赶上（一般将来时）"
            ],
            "correctAnswer": 1,
            "explanation": "The if-clause uses the past perfect \"had left\", so this is a third conditional about an unreal past and the main clause needs \"would have caught\". \"Would catch\" belongs to a second conditional, while \"caught\" and \"will catch\" do not match the pattern.",
            "explanationZh": "if 从句使用过去完成时 had left，说明这是与过去事实相反的第三条件句，主句需要用 would have caught。would catch 属于第二条件句，caught 和 will catch 都不符合该句式。",
            "difficulty": "easy",
            "estimatedTime": 90,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g12",
            "section": "Grammar (Extended)",
            "question": "The teacher recommended that each student ___ a dictionary to class.",
            "questionZh": "老师建议每个学生都___一本词典来上课。",
            "options": [
              "brings",
              "bring",
              "bringing",
              "brought"
            ],
            "optionsZh": [
              "带来（第三人称单数）",
              "带来（虚拟语气原形）",
              "带来（分词）",
              "带来（过去式）"
            ],
            "correctAnswer": 1,
            "explanation": "\"Recommend\" is followed by a that-clause with the mandative subjunctive, which uses the base form \"bring\" for every person. \"Brings\" and \"brought\" use ordinary tense agreement, and \"bringing\" cannot serve as a finite verb.",
            "explanationZh": "recommend 后面的 that 从句使用虚拟语气，无论主语是谁都用动词原形 bring。brings 和 brought 使用普通时态一致形式，bringing 不能单独作谓语。",
            "difficulty": "medium",
            "estimatedTime": 105,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g13",
            "section": "Grammar (Extended)",
            "question": "Such ___ the demand for the new phone that shops ran out within hours.",
            "questionZh": "新款手机的需求___如此之大，以至于商店几小时内就卖光了。",
            "options": [
              "was",
              "were",
              "did",
              "has"
            ],
            "optionsZh": [
              "是（单数过去式）",
              "是（复数过去式）",
              "助动词（过去式）",
              "有（第三人称单数）"
            ],
            "correctAnswer": 0,
            "explanation": "The \"such ... that\" construction with a fronted complement takes a form of \"be\" that agrees with the singular noun \"demand\", so \"was\" is correct. \"Were\" is plural, and \"did\" and \"has\" cannot link \"such\" to the noun phrase.",
            "explanationZh": "such ... that 结构中，提前的表语需要用 be 动词并与单数名词 demand 保持一致，因此应选 was。were 是复数形式，did 和 has 都不能把 such 与后面的名词短语连接起来。",
            "difficulty": "hard",
            "estimatedTime": 60,
            "type": "grammar"
          },
          {
            "id": "mega4-toefl-g14",
            "section": "Grammar (Extended)",
            "question": "This is the same restaurant ___ we celebrated my grandmother's birthday last year.",
            "questionZh": "这就是我们去年___为祖母庆祝生日的那家餐厅。",
            "options": [
              "which",
              "where",
              "who",
              "whose"
            ],
            "optionsZh": [
              "哪一个",
              "在那里（关系副词）",
              "谁",
              "它的"
            ],
            "correctAnswer": 1,
            "explanation": "The relative clause describes a place, \"the restaurant\", and the verb \"celebrated\" already has a subject and object, so the relative adverb \"where\" is needed. \"Which\" would leave the location unexpressed, \"who\" refers only to people, and \"whose\" shows possession.",
            "explanationZh": "定语从句修饰地点 the restaurant，而动词 celebrated 已有主语和宾语，因此需要关系副词 where。which 无法表达地点，who 只指人，whose 表示所属关系。",
            "difficulty": "easy",
            "estimatedTime": 75,
            "type": "grammar"
          }
        ],
        "timeLimit": 10,
        "passingScore": 4
      },
      {
        "id": "mega4-toefl-speaking",
        "name": "Speaking",
        "nameZh": "口语",
        "description": "Independent speaking task",
        "descriptionZh": "独立口语任务",
        "questions": [
          {
            "id": "mega4-toefl-speaking-1",
            "section": "Speaking",
            "question": "Speaking task: noise pollution is often in the news. Describe one change you would like to see in this area and explain why it matters. You have 15 seconds to prepare and 45 seconds to speak.",
            "questionZh": "口语任务：噪音污染经常出现在新闻中。描述你希望在这方面看到的一项改变，并解释它为何重要。你有15秒准备、45秒作答。",
            "options": [
              "Record your response"
            ],
            "optionsZh": [
              "录制你的回答"
            ],
            "correctAnswer": 0,
            "explanation": "A high-scoring response states one concrete change in the first sentence, gives two reasons with examples, and uses clear signposting (\"first\", \"more importantly\"). It should keep speaking for most of the 45 seconds and avoid long pauses.",
            "explanationZh": "高分回答会在第一句提出一项具体改变，用两个理由和例子展开，并使用清晰的连接词（“首先”“更重要的是”）。应尽量说满45秒，避免长时间停顿。",
            "difficulty": "medium",
            "estimatedTime": 120,
            "type": "speaking"
          }
        ],
        "timeLimit": 2,
        "passingScore": 1
      }
    ],
    "totalQuestions": 58,
    "estimatedHours": 9
  }
];

export const MEGA_TESTPREP_4_VERSION = '1.0.0';
export const MEGA_TESTPREP_4_QUESTION_COUNT = megaTestPreps4.reduce(
  (n, prep) => n + prep.sections.reduce((m, section) => m + section.questions.length, 0),
  0,
);
