import { ExamQuestion, ExamPaper } from './elementary-full';

export const greFullExams: ExamPaper[] = [
  {
    id: 'gre-verbal-001',
    title: 'GRE Verbal Reasoning 1',
    titleZh: 'GRE语文推理 1',
    level: 'gre',
    category: 'verbal',
    duration: 30,
    totalQuestions: 20,
    difficulty: 5,
    questions: [
      { id: 'gv001-01', question: 'Choose the pair that best completes the analogy: PIANO : INSTRUMENT :: ROSE : ?', questionZh: '选择最佳类比对：钢琴：乐器 :: 玫瑰：?', options: ['Flower', 'Garden', 'Thorn', 'Stem'], correctAnswer: 0, explanation: 'A piano is a type of instrument; a rose is a type of flower.', explanationZh: '钢琴是一种乐器；玫瑰是一种花。', category: 'verbal' },
      { id: 'gv001-02', question: '"Ephemeral" is closest in meaning to:', questionZh: '"ephemeral"最接近的意思是：', options: ['Eternal', 'Short-lived', 'Powerful', 'Ancient'], correctAnswer: 1, explanation: 'Ephemeral means lasting for a very short time.', explanationZh: 'ephemeral意思是持续时间很短的。', category: 'verbal' },
      { id: 'gv001-03', question: 'The author\'s tone in the passage is best described as:', questionZh: '文章中作者的语气最好描述为：', options: ['Enthusiastic', 'Objective and analytical', 'Angry', 'Humorous'], correctAnswer: 1, explanation: 'Academic passages typically maintain an objective and analytical tone.', explanationZh: '学术文章通常保持客观和分析的语气。', category: 'verbal' },
      { id: 'gv001-04', question: '"Enervate" means:', questionZh: '"enervate"的意思是：', options: ['To energize', 'To weaken or drain of energy', 'To excite', 'To motivate'], correctAnswer: 1, explanation: 'Enervate means to weaken or drain of energy.', explanationZh: 'enervate意思是削弱或耗尽精力。', category: 'verbal' },
      { id: 'gv001-05', question: 'Which sentence is grammatically correct?', questionZh: '哪个句子语法正确？', options: ['Him and me went to the store', 'He and I went to the store', 'Him and I went to the store', 'He and me went to the store'], correctAnswer: 1, explanation: 'Use subject pronouns "he and I" as subjects.', explanationZh: '作为主语使用主格代词"he and I"。', category: 'verbal' },
      { id: 'gv001-06', question: '"Magnanimous" means:', questionZh: '"magnanimous"的意思是：', options: ['Petty', 'Generous and forgiving', 'Cruel', 'Selfish'], correctAnswer: 1, explanation: 'Magnanimous means generous and forgiving.', explanationZh: 'magnanimous意思是慷慨和宽容的。', category: 'verbal' },
      { id: 'gv001-07', question: 'A "syllogism" is:', questionZh: '"syllogism"是：', options: ['A type of poem', 'A form of logical reasoning', 'A musical term', 'A scientific method'], correctAnswer: 1, explanation: 'A syllogism is a form of deductive reasoning.', explanationZh: '三段论是一种演绎推理形式。', category: 'verbal' },
      { id: 'gv001-08', question: '"Recalcitrant" means:', questionZh: '"recalcitrant"的意思是：', options: ['Obedient', 'Stubbornly resistant', 'Helpful', 'Friendly'], correctAnswer: 1, explanation: 'Recalcitrant means stubbornly resistant.', explanationZh: 'recalcitrant意思是顽固抵抗的。', category: 'verbal' },
      { id: 'gv001-09', question: 'The passage implies that:', questionZh: '文章暗示：', options: ['A fact stated directly', 'A conclusion not directly stated', 'A contradiction', 'Nothing'], correctAnswer: 1, explanation: 'Implications are conclusions drawn from the text.', explanationZh: '暗示是从文本中得出的结论。', category: 'verbal' },
      { id: 'gv001-10', question: '"Ubiquitous" means:', questionZh: '"ubiquitous"的意思是：', options: ['Rare', 'Present everywhere', 'Unique', 'Hidden'], correctAnswer: 1, explanation: 'Ubiquitous means present or found everywhere.', explanationZh: 'ubiquitous意思是无处不在的。', category: 'verbal' },
      { id: 'gv001-11', question: 'Which word is an antonym of "loquacious"?', questionZh: '哪个词是"loquacious"的反义词？', options: ['Talkative', 'Silent', 'Verbose', 'Chatty'], correctAnswer: 1, explanation: 'Loquacious means talkative; its antonym is silent.', explanationZh: 'loquacious意思是健谈的；反义词是沉默的。', category: 'verbal' },
      { id: 'gv001-12', question: '"Perspicacious" means:', questionZh: '"perspicacious"的意思是：', options: ['Dull', 'Having keen insight', 'Clumsy', 'Lazy'], correctAnswer: 1, explanation: 'Perspicacious means having keen insight or judgment.', explanationZh: 'perspicacious意思是具有敏锐洞察力的。', category: 'verbal' },
      { id: 'gv001-13', question: 'A "paradox" is:', questionZh: '"paradox"是：', options: ['A simple fact', 'A seemingly contradictory statement', 'A question', 'A command'], correctAnswer: 1, explanation: 'A paradox is a seemingly contradictory statement.', explanationZh: '悖论是看似矛盾的陈述。', category: 'verbal' },
      { id: 'gv001-14', question: '"Equivocate" means:', questionZh: '"equivocate"的意思是：', options: ['Speak clearly', 'Use ambiguous language', 'Shout', 'Whisper'], correctAnswer: 1, explanation: 'Equivocate means to use ambiguous language.', explanationZh: 'equivocate意思是使用模棱两可的语言。', category: 'verbal' },
      { id: 'gv001-15', question: 'Which best describes "cogent" reasoning?', questionZh: '哪个最能描述"cogent"推理？', options: ['Weak', 'Logical and convincing', 'Unclear', 'Emotional'], correctAnswer: 1, explanation: 'Cogent reasoning is logical and convincing.', explanationZh: 'cogent推理是逻辑和令人信服的。', category: 'verbal' },
      { id: 'gv001-16', question: '"Truculent" means:', questionZh: '"truculent"的意思是：', options: ['Gentle', 'Aggressively defiant', 'Polite', 'Shy'], correctAnswer: 1, explanation: 'Truculent means aggressively defiant or hostile.', explanationZh: 'truculent意思是具有攻击性挑衅的。', category: 'verbal' },
      { id: 'gv001-17', question: 'An "inference" is:', questionZh: '"inference"是：', options: ['A stated fact', 'A conclusion from evidence', 'An opinion', 'A guess'], correctAnswer: 1, explanation: 'An inference is a conclusion drawn from evidence.', explanationZh: '推论是从证据中得出的结论。', category: 'verbal' },
      { id: 'gv001-18', question: '"Prodigious" means:', questionZh: '"prodigious"的意思是：', options: ['Small', 'Enormous or impressive', 'Tiny', 'Ordinary'], correctAnswer: 1, explanation: 'Prodigious means enormous in size or degree.', explanationZh: 'prodigious意思是巨大或令人印象深刻的。', category: 'verbal' },
      { id: 'gv001-19', question: 'Which is a valid logical argument?', questionZh: '哪个是有效的逻辑论证？', options: ['All A are B; C is A; therefore C is B', 'All A are B; C is B; therefore C is A', 'Some A are B; C is A; therefore C is B', 'No A are B; C is B; therefore C is not A'], correctAnswer: 0, explanation: 'This is a valid syllogism (Barbara form).', explanationZh: '这是有效的三段论。', category: 'verbal' },
      { id: 'gv001-20', question: '"Ameliorate" means:', questionZh: '"ameliorate"的意思是：', options: ['Worsen', 'Make better', 'Ignore', 'Create'], correctAnswer: 1, explanation: 'Ameliorate means to make something better.', explanationZh: 'ameliorate意思是使某事变得更好。', category: 'verbal' }
    ]
  },
  {
    id: 'gre-quant-001',
    title: 'GRE Quantitative Reasoning 1',
    titleZh: 'GRE数量推理 1',
    level: 'gre',
    category: 'quantitative',
    duration: 35,
    totalQuestions: 20,
    difficulty: 4,
    questions: [
      { id: 'gq001-01', question: 'If 3x + 7 = 22, what is x?', questionZh: '如果3x + 7 = 22，x是多少？', options: ['3', '5', '7', '15'], correctAnswer: 1, explanation: '3x = 22 - 7 = 15, so x = 5.', explanationZh: '3x = 22 - 7 = 15，所以x = 5。', category: 'quantitative' },
      { id: 'gq001-02', question: 'What is 15% of 200?', questionZh: '200的15%是多少？', options: ['15', '20', '30', '35'], correctAnswer: 2, explanation: '15% of 200 = 0.15 × 200 = 30.', explanationZh: '200的15% = 0.15 × 200 = 30。', category: 'quantitative' },
      { id: 'gq001-03', question: 'What is the area of a circle with radius 5?', questionZh: '半径为5的圆的面积是多少？', options: ['25π', '10π', '50π', '15π'], correctAnswer: 0, explanation: 'Area = πr² = π(5)² = 25π.', explanationZh: '面积 = πr² = π(5)² = 25π。', category: 'quantitative' },
      { id: 'gq001-04', question: 'If x² = 49, what is x?', questionZh: '如果x² = 49，x是多少？', options: ['7 only', '-7 only', '±7', '49'], correctAnswer: 2, explanation: 'x² = 49 means x = ±7.', explanationZh: 'x² = 49意味着x = ±7。', category: 'quantitative' },
      { id: 'gq001-05', question: 'What is the average of 4, 8, 12, and 16?', questionZh: '4、8、12和16的平均值是多少？', options: ['8', '10', '12', '14'], correctAnswer: 1, explanation: 'Average = (4+8+12+16)/4 = 40/4 = 10.', explanationZh: '平均值 = (4+8+12+16)/4 = 40/4 = 10。', category: 'quantitative' },
      { id: 'gq001-06', question: 'What is 2³ × 2²?', questionZh: '2³ × 2²等于多少？', options: ['8', '16', '32', '64'], correctAnswer: 2, explanation: '2³ × 2² = 8 × 4 = 32 (or 2⁵ = 32).', explanationZh: '2³ × 2² = 8 × 4 = 32。', category: 'quantitative' },
      { id: 'gq001-07', question: 'If a rectangle has length 10 and width 6, what is its perimeter?', questionZh: '如果矩形长10宽6，周长是多少？', options: ['16', '32', '60', '36'], correctAnswer: 1, explanation: 'Perimeter = 2(10+6) = 2(16) = 32.', explanationZh: '周长 = 2(10+6) = 2(16) = 32。', category: 'quantitative' },
      { id: 'gq001-08', question: 'What is √144?', questionZh: '√144等于多少？', options: ['11', '12', '13', '14'], correctAnswer: 1, explanation: '√144 = 12 because 12² = 144.', explanationZh: '√144 = 12，因为12² = 144。', category: 'quantitative' },
      { id: 'gq001-09', question: 'If 2x - 5 = 11, what is x?', questionZh: '如果2x - 5 = 11，x是多少？', options: ['3', '6', '8', '16'], correctAnswer: 2, explanation: '2x = 16, so x = 8.', explanationZh: '2x = 16，所以x = 8。', category: 'quantitative' },
      { id: 'gq001-10', question: 'What is 3/4 expressed as a decimal?', questionZh: '3/4表示为小数是多少？', options: ['0.25', '0.50', '0.75', '0.33'], correctAnswer: 2, explanation: '3/4 = 0.75.', explanationZh: '3/4 = 0.75。', category: 'quantitative' },
      { id: 'gq001-11', question: 'What is the volume of a cube with side 3?', questionZh: '边长为3的立方体的体积是多少？', options: ['9', '18', '27', '81'], correctAnswer: 2, explanation: 'Volume = s³ = 3³ = 27.', explanationZh: '体积 = s³ = 3³ = 27。', category: 'quantitative' },
      { id: 'gq001-12', question: 'What is 25% of 80?', questionZh: '80的25%是多少？', options: ['10', '15', '20', '25'], correctAnswer: 2, explanation: '25% of 80 = 0.25 × 80 = 20.', explanationZh: '80的25% = 0.25 × 80 = 20。', category: 'quantitative' },
      { id: 'gq001-13', question: 'If x + y = 10 and x - y = 4, what is x?', questionZh: '如果x + y = 10且x - y = 4，x是多少？', options: ['3', '5', '7', '14'], correctAnswer: 2, explanation: 'Adding: 2x = 14, so x = 7.', explanationZh: '相加：2x = 14，所以x = 7。', category: 'quantitative' },
      { id: 'gq001-14', question: 'What is the slope of y = 3x + 2?', questionZh: 'y = 3x + 2的斜率是多少？', options: ['2', '3', '5', '6'], correctAnswer: 1, explanation: 'The slope is the coefficient of x, which is 3.', explanationZh: '斜率是x的系数，即3。', category: 'quantitative' },
      { id: 'gq001-15', question: 'What is 7! (7 factorial)?', questionZh: '7!（7的阶乘）是多少？', options: ['720', '5040', '40320', '362880'], correctAnswer: 1, explanation: '7! = 7×6×5×4×3×2×1 = 5040.', explanationZh: '7! = 7×6×5×4×3×2×1 = 5040。', category: 'quantitative' },
      { id: 'gq001-16', question: 'What is 3⁻²?', questionZh: '3⁻²等于多少？', options: ['-9', '1/9', '-1/9', '9'], correctAnswer: 1, explanation: '3⁻² = 1/3² = 1/9.', explanationZh: '3⁻² = 1/3² = 1/9。', category: 'quantitative' },
      { id: 'gq001-17', question: 'The median of 3, 7, 9, 12, 15 is:', questionZh: '3、7、9、12、15的中位数是：', options: ['7', '9', '10', '12'], correctAnswer: 1, explanation: 'The median is the middle value: 9.', explanationZh: '中位数是中间的值：9。', category: 'quantitative' },
      { id: 'gq001-18', question: 'If the probability of an event is 0.3, what is the probability it does not occur?', questionZh: '如果事件的概率是0.3，它不发生的概率是多少？', options: ['0.3', '0.5', '0.7', '1.0'], correctAnswer: 2, explanation: 'P(not event) = 1 - P(event) = 1 - 0.3 = 0.7.', explanationZh: 'P(不发生) = 1 - P(发生) = 1 - 0.3 = 0.7。', category: 'quantitative' },
      { id: 'gq001-19', question: 'What is the distance between points (1,2) and (4,6)?', questionZh: '点(1,2)和(4,6)之间的距离是多少？', options: ['3', '4', '5', '7'], correctAnswer: 2, explanation: 'Distance = √((4-1)² + (6-2)²) = √(9+16) = √25 = 5.', explanationZh: '距离 = √((4-1)² + (6-2)²) = √(9+16) = √25 = 5。', category: 'quantitative' },
      { id: 'gq001-20', question: 'If a triangle has angles 60°, 70°, and x°, what is x?', questionZh: '如果三角形有角60°、70°和x°，x是多少？', options: ['40', '50', '60', '70'], correctAnswer: 1, explanation: 'Sum of angles = 180°, so x = 180 - 60 - 70 = 50.', explanationZh: '角度之和 = 180°，所以x = 180 - 60 - 70 = 50。', category: 'quantitative' }
    ]
  }
];
