import { readingExpansion1 } from './reading-expansion-1';
import { readingExpansion2 } from './reading-expansion-2';
import { academicPassages } from './academic-passages';
import { advancedPassages50 } from './advanced-passages-50';
import { businessCasesV7 } from './business-cases-v7';
import { businessPassages } from './business-passages';
import { culturalEssaysV7 } from './cultural-essays-v7';
import { expandedReadingPassages } from './expanded-passages';
import { megaReadingPassages } from './mega-passages';
import { megaReadingPassages2 } from './mega-passages-2';
import { megaPassages3 } from './mega-passages-3';
import { megaPassages4 } from './mega-passages-4';
import { megaPassages5, megaClozeSets5 } from './mega-passages-5';
import { megaPassages6 } from './mega-passages-6';
import { megaPassages7 } from './mega-passages-7';
import { withReadingBackfills } from './readingExplanationBackfill';
import { applyReadingQualityFix } from './readingQualityFix';
import { applyReadingExplanationEnrichment } from './explanationEnrichment';
import { literaryPassages } from './literary-passages';
import { professionalPassagesExtended } from './professional-passages-50';
import { getReadingOptionZh } from './readingOptionZh';
import { satStylePassages } from './sat-style';
import { scientificPapersV7 } from './scientific-papers-v7';
import { diversifyReadingPassages } from './uniqueSentences';
import { fillMissingQuestions } from './clozeQuestions';
import { backfillLegacyReadingExercises } from './legacyExerciseBackfill';
import { rebalanceAnswerIndices } from '../parameterBalance';
import { diversifyQuestions } from '../exams/explanationDiversify';
import type { ReadingPassageV7 } from './business-cases-v7';

export interface ReadingComprehensionQuestion {
  id: string;
  question: string;
  questionZh: string;
  options: string[];
  optionsZh: string[];
  correctAnswer: number;
  explanation: string;
  explanationZh: string;
  // 开放式问答题（无选项）的参考答案/提示
  referenceAnswer?: string;
}

export interface FillInBlankQuestion {
  id: string;
  sentence: string;
  sentenceZh: string;
  blank: string;
  options: string[];
  /** Workstream A: Chinese gloss for each option. */
  optionsZh?: string[];
  correctAnswer: string;
  explanation: string;
  explanationZh: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
  /** Authored rationale for the pairing, added at aggregation time. */
  explanation?: string;
  explanationZh?: string;
}

export interface ReadingComprehension {
  id: string;
  title: string;
  titleZh: string;
  level: string;
  category: string;
  categoryZh: string;
  passage: string;
  passageZh: string;
  wordCount: number;
  questions: ReadingComprehensionQuestion[];
  fillInBlanks: FillInBlankQuestion[];
  matchPairs: MatchPair[];
  estimatedMinutes: number;
  vocabulary?: Array<{ word: string; meaning: string; meaningZh: string }>;
}

// V7 阅读篇章使用独立结构（content/translation/questions: string[]），映射为 ReadingComprehension
// V7 的 questions 只有题干、没有选项，因此映射为开放式问答题（options 为空），
// 由 ReadingCompPage 渲染为"查看参考答案"形式，且不计入选择题得分。
const V7_OPEN_ANSWER_HINT = '本题为开放式问答题，没有唯一答案。请结合文章内容，用自己的话作答。';

const toReadingComprehension = (passages: ReadingPassageV7[]): ReadingComprehension[] =>
  passages.map((p) => ({
    id: p.id,
    title: p.title,
    titleZh: p.titleZh,
    level: p.level,
    category: p.category,
    categoryZh: p.category,
    passage: p.content,
    passageZh: p.translation,
    wordCount: p.wordCount,
    estimatedMinutes: Math.max(1, Math.round(p.wordCount / 30)),
    questions: p.questions.map((q, i) => ({
      id: `${p.id}-q${i + 1}`,
      question: q,
      questionZh: p.questionsZh?.[i] || '',
      options: [],
      optionsZh: [],
      correctAnswer: 0,
      explanation: '',
      explanationZh: '',
      referenceAnswer: V7_OPEN_ANSWER_HINT,
    })),
    fillInBlanks: [],
    matchPairs: [],
    vocabulary: p.vocabulary,
  }));

const businessCasesComprehensions = toReadingComprehension(businessCasesV7);
const culturalEssaysComprehensions = toReadingComprehension(culturalEssaysV7);
const scientificPapersComprehensions = toReadingComprehension(scientificPapersV7);

const baseReadingComprehensions: ReadingComprehension[] = [
  // ===== ELEMENTARY =====
  {
    id: 'rc-e001',
    title: 'My Family',
    titleZh: '我的家庭',
    level: 'elementary',
    category: 'daily',
    categoryZh: '日常',
    passage: 'I have a small family. There are four people in my family: my father, my mother, my sister, and me. My father is a doctor. He works at a hospital. My mother is a teacher. She teaches English at a school. My sister is ten years old. She likes to draw pictures. I am twelve years old. I like to play soccer. We live in a big house with a beautiful garden. On weekends, we often go to the park together. My family is very happy.',
    passageZh: '我有一个小家庭。我家有四口人：爸爸、妈妈、姐姐和我。我爸爸是医生。他在医院工作。我妈妈是老师。她在学校教英语。我姐姐十岁。她喜欢画画。我十二岁。我喜欢踢足球。我们住在一个带美丽花园的大房子里。周末，我们经常一起去公园。我的家庭很幸福。',
    wordCount: 120,
    estimatedMinutes: 5,
    questions: [
      { id: 'q1', question: 'How many people are in the family?', questionZh: '家里有几口人？', options: ['Three', 'Four', 'Five', 'Six'], optionsZh: ['三口', '四口', '五口', '六口'], correctAnswer: 1, explanation: 'The passage says "There are four people in my family."', explanationZh: '文章说"我家有四口人"。' },
      { id: 'q2', question: 'What does the mother do?', questionZh: '妈妈是做什么的？', options: ['She is a doctor', 'She is a teacher', 'She is a nurse', 'She is a cook'], optionsZh: ['她是医生', '她是老师', '她是护士', '她是厨师'], correctAnswer: 1, explanation: 'The passage says "My mother is a teacher."', explanationZh: '文章说"我妈妈是老师"。' },
      { id: 'q3', question: 'What does the sister like to do?', questionZh: '姐姐喜欢做什么？', options: ['Play soccer', 'Read books', 'Draw pictures', 'Watch TV'], optionsZh: ['踢足球', '读书', '画画', '看电视'], correctAnswer: 2, explanation: 'The passage says "She likes to draw pictures."', explanationZh: '文章说"她喜欢画画"。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'My father is a ___.', sentenceZh: '我爸爸是一名___。', blank: 'doctor', options: ['teacher', 'doctor', 'driver', 'cook'], correctAnswer: 'doctor', explanation: 'The passage states "My father is a doctor."', explanationZh: '文章说"我爸爸是医生"。' },
      { id: 'fb2', sentence: 'I like to play ___.', sentenceZh: '我喜欢踢___。', blank: 'soccer', options: ['tennis', 'soccer', 'basketball', 'golf'], correctAnswer: 'soccer', explanation: 'The passage states "I like to play soccer."', explanationZh: '文章说"我喜欢踢足球"。' },
    ],
    matchPairs: [
      { id: 'm1', left: 'Father', right: 'Doctor' },
      { id: 'm2', left: 'Mother', right: 'Teacher' },
      { id: 'm3', left: 'Sister', right: 'Draws pictures' },
    ],
  },
  {
    id: 'rc-e002',
    title: 'A Day at School',
    titleZh: '学校的一天',
    level: 'elementary',
    category: 'education',
    categoryZh: '教育',
    passage: 'School starts at eight o\'clock in the morning. First, we have a math class. Math is my favorite subject because I like numbers. Then we have English class. Our English teacher is very kind. She always speaks slowly so we can understand. After English, we have a short break. During the break, I play with my friends. Lunch is at twelve o\'clock. The cafeteria serves rice, vegetables, and chicken. After lunch, we have science class. We learn about animals and plants. School ends at three o\'clock. After school, I go to the library to read books before going home.',
    passageZh: '学校早上八点开始上课。首先，我们有数学课。数学是我最喜欢的科目，因为我喜欢数字。然后我们有英语课。我们的英语老师非常和蔼。她总是说得很慢，这样我们就能听懂。英语课后，我们有短暂的课间休息。课间休息时，我和朋友们一起玩。十二点吃午餐。食堂提供米饭、蔬菜和鸡肉。午餐后，我们有科学课。我们学习动物和植物。学校三点放学。放学后，我在回家前去图书馆看书。',
    wordCount: 145,
    estimatedMinutes: 6,
    questions: [
      { id: 'q1', question: 'What time does school start?', questionZh: '学校几点开始上课？', options: ['7:00', '7:30', '8:00', '8:30'], optionsZh: ['7:00', '7:30', '8:00', '8:30'], correctAnswer: 2, explanation: 'The passage says "School starts at eight o\'clock."', explanationZh: '文章说"学校早上八点开始上课"。' },
      { id: 'q2', question: 'What is the narrator\'s favorite subject?', questionZh: '叙述者最喜欢的科目是什么？', options: ['English', 'Science', 'Math', 'History'], optionsZh: ['英语', '科学', '数学', '历史'], correctAnswer: 2, explanation: 'The passage says "Math is my favorite subject."', explanationZh: '文章说"数学是我最喜欢的科目"。' },
      { id: 'q3', question: 'Where does the narrator go after school?', questionZh: '放学后叙述者去哪里？', options: ['Home', 'The park', 'The library', 'The store'], optionsZh: ['回家', '公园', '图书馆', '商店'], correctAnswer: 2, explanation: 'The passage says "I go to the library to read books."', explanationZh: '文章说"我去图书馆看书"。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'School starts at ___ o\'clock.', sentenceZh: '学校___点开始上课。', blank: 'eight', options: ['seven', 'eight', 'nine', 'ten'], correctAnswer: 'eight', explanation: 'The passage says "eight o\'clock."', explanationZh: '文章说"八点"。' },
      { id: 'fb2', sentence: 'Lunch is at ___ o\'clock.', sentenceZh: '___点吃午餐。', blank: 'twelve', options: ['eleven', 'twelve', 'one', 'two'], correctAnswer: 'twelve', explanation: 'The passage says "Lunch is at twelve o\'clock."', explanationZh: '文章说"十二点吃午餐"。' },
    ],
    matchPairs: [
      { id: 'm1', left: '8:00 AM', right: 'School starts' },
      { id: 'm2', left: '12:00 PM', right: 'Lunch time' },
      { id: 'm3', left: '3:00 PM', right: 'School ends' },
    ],
  },
  {
    id: 'rc-e003',
    title: 'My Pet Cat',
    titleZh: '我的宠物猫',
    level: 'elementary',
    category: 'daily',
    categoryZh: '日常',
    passage: 'My cat\'s name is Mimi. She is white and very cute. She is three years old. Mimi likes to sleep during the day. She sleeps on my bed or on the sofa. At night, she likes to play with a ball of yarn. She also likes to eat fish. Every morning, I give her milk. Mimi is very clean. She washes herself every day. When I come home from school, she always runs to the door to welcome me. I love my cat very much.',
    passageZh: '我的猫叫咪咪。她是白色的，非常可爱。她三岁了。咪咪白天喜欢睡觉。她睡在我的床上或沙发上。晚上，她喜欢玩毛线球。她还喜欢吃鱼。每天早上，我给她喝牛奶。咪咪很爱干净。她每天都给自己洗澡。当我放学回家时，她总是跑到门口迎接我。我非常爱我的猫。',
    wordCount: 115,
    estimatedMinutes: 5,
    questions: [
      { id: 'q1', question: 'What color is Mimi?', questionZh: '咪咪是什么颜色的？', options: ['Black', 'White', 'Brown', 'Gray'], optionsZh: ['黑色', '白色', '棕色', '灰色'], correctAnswer: 1, explanation: 'The passage says "She is white."', explanationZh: '文章说"她是白色的"。' },
      { id: 'q2', question: 'What does Mimi do at night?', questionZh: '咪咪晚上做什么？', options: ['Sleeps', 'Eats', 'Plays with yarn', 'Runs'], optionsZh: ['睡觉', '吃东西', '玩毛线', '跑步'], correctAnswer: 2, explanation: 'The passage says "she likes to play with a ball of yarn."', explanationZh: '文章说"她喜欢玩毛线球"。' },
      { id: 'q3', question: 'How does Mimi welcome the narrator?', questionZh: '咪咪怎样迎接叙述者？', options: ['She barks', 'She meows at the window', 'She runs to the door', 'She jumps on the table'], optionsZh: ['她叫', '她在窗户叫', '她跑到门口', '她跳到桌子上'], correctAnswer: 2, explanation: 'The passage says "she always runs to the door to welcome me."', explanationZh: '文章说"她总是跑到门口迎接我"。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'Mimi likes to eat ___.', sentenceZh: '咪咪喜欢吃___。', blank: 'fish', options: ['meat', 'fish', 'bread', 'fruit'], correctAnswer: 'fish', explanation: 'The passage says "She also likes to eat fish."', explanationZh: '文章说"她还喜欢吃鱼"。' },
    ],
    matchPairs: [
      { id: 'm1', left: 'Day', right: 'Sleeps' },
      { id: 'm2', left: 'Night', right: 'Plays with yarn' },
      { id: 'm3', left: 'Morning', right: 'Drinks milk' },
    ],
  },
  // ===== JUNIOR =====
  {
    id: 'rc-j001',
    title: 'The Great Wall of China',
    titleZh: '中国长城',
    level: 'junior',
    category: 'history',
    categoryZh: '历史',
    passage: 'The Great Wall of China is one of the most famous structures in the world. It stretches over 13,000 miles across northern China. The wall was built over many centuries by different dynasties. The first walls were built during the 7th century BC. The most well-known sections were built during the Ming Dynasty (1368-1644). The wall was originally built to protect China from invasions by nomadic groups from the north. Today, the Great Wall is a UNESCO World Heritage Site and attracts millions of tourists every year. Walking along the wall, visitors can see the stunning mountain landscapes and imagine the soldiers who once guarded these ancient walls.',
    passageZh: '中国长城是世界上最著名的建筑之一。它横跨中国北部超过13000英里。长城是不同朝代经过几个世纪建造的。最早的城墙建于公元前7世纪。最著名的部分建于明朝（1368-1644年）。长城最初是为了保护中国免受北方游牧民族的入侵。今天，长城是联合国教科文组织世界遗产，每年吸引数百万游客。沿着长城行走，游客可以欣赏到令人惊叹的山景，并想象曾经守卫这些古老城墙的士兵。',
    wordCount: 165,
    estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'How long is the Great Wall?', questionZh: '长城有多长？', options: ['Over 5,000 miles', 'Over 10,000 miles', 'Over 13,000 miles', 'Over 20,000 miles'], optionsZh: ['超过5000英里', '超过10000英里', '超过13000英里', '超过20000英里'], correctAnswer: 2, explanation: 'The passage says "It stretches over 13,000 miles."', explanationZh: '文章说"它横跨超过13000英里"。' },
      { id: 'q2', question: 'Why was the wall built?', questionZh: '长城为什么被建造？', options: ['For tourism', 'To protect from invasions', 'To store food', 'As a border marker'], optionsZh: ['为了旅游', '为了防御入侵', '为了储存食物', '作为边界标记'], correctAnswer: 1, explanation: 'The passage says it was "built to protect China from invasions."', explanationZh: '文章说它"是为了保护中国免受入侵"。' },
      { id: 'q3', question: 'When were the most well-known sections built?', questionZh: '最著名的部分是什么时候建造的？', options: ['7th century BC', 'Ming Dynasty', 'Qin Dynasty', 'Han Dynasty'], optionsZh: ['公元前7世纪', '明朝', '秦朝', '汉朝'], correctAnswer: 1, explanation: 'The passage says "The most well-known sections were built during the Ming Dynasty."', explanationZh: '文章说"最著名的部分建于明朝"。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'The Great Wall is a UNESCO World ___ Site.', sentenceZh: '长城是联合国教科文组织世界___。', blank: 'Heritage', options: ['Heritage', 'History', 'Landmark', 'Wonder'], correctAnswer: 'Heritage', explanation: 'The passage says "UNESCO World Heritage Site."', explanationZh: '文章说"联合国教科文组织世界遗产"。' },
    ],
    matchPairs: [
      { id: 'm1', left: '7th century BC', right: 'First walls built' },
      { id: 'm2', left: 'Ming Dynasty', right: 'Famous sections built' },
      { id: 'm3', left: 'Today', right: 'Tourist attraction' },
    ],
  },
  {
    id: 'rc-j002',
    title: 'The Water Cycle',
    titleZh: '水循环',
    level: 'junior',
    category: 'science',
    categoryZh: '科学',
    passage: 'The water cycle is the continuous movement of water on, above, and below the surface of the Earth. It is one of the most important natural processes. The cycle begins when the sun heats water in oceans, lakes, and rivers. This causes the water to evaporate and rise into the atmosphere as water vapor. As the water vapor rises, it cools and condenses to form clouds. When the clouds become heavy enough, the water falls back to Earth as precipitation, which can be rain, snow, sleet, or hail. Some water flows into rivers and lakes, while some seeps into the ground to become groundwater. Eventually, all this water makes its way back to the oceans, and the cycle begins again.',
    passageZh: '水循环是水在地球表面、上方和下方的持续运动。它是最重要的自然过程之一。循环开始于太阳加热海洋、湖泊和河流中的水。这导致水蒸发并以水蒸气的形式上升到大气中。当水蒸气上升时，它冷却并凝结形成云。当云变得足够重时，水以降水的形式落回地球，可以是雨、雪、雨夹雪或冰雹。一些水流入河流和湖泊，而一些渗入地下成为地下水。最终，所有这些水都会回到海洋，循环再次开始。',
    wordCount: 155,
    estimatedMinutes: 6,
    questions: [
      { id: 'q1', question: 'What causes water to evaporate?', questionZh: '什么导致水蒸发？', options: ['Wind', 'The sun', 'Rain', 'Gravity'], optionsZh: ['风', '太阳', '雨', '重力'], correctAnswer: 1, explanation: 'The passage says "the sun heats water... causing it to evaporate."', explanationZh: '文章说"太阳加热水...导致它蒸发"。' },
      { id: 'q2', question: 'What is precipitation?', questionZh: '什么是降水？', options: ['Water flowing in rivers', 'Water vapor in clouds', 'Water falling to Earth', 'Water underground'], optionsZh: ['河流中的水', '云中的水蒸气', '落到地球上的水', '地下水'], correctAnswer: 2, explanation: 'The passage says precipitation is when "water falls back to Earth."', explanationZh: '文章说降水是"水落回地球"。' },
      { id: 'q3', question: 'What forms when water vapor cools?', questionZh: '水蒸气冷却时会形成什么？', options: ['Rain', 'Clouds', 'Ice', 'Wind'], optionsZh: ['雨', '云', '冰', '风'], correctAnswer: 1, explanation: 'The passage says "it cools and condenses to form clouds."', explanationZh: '文章说"它冷却并凝结形成云"。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'The sun causes water to ___.', sentenceZh: '太阳导致水___。', blank: 'evaporate', options: ['freeze', 'evaporate', 'flow', 'sink'], correctAnswer: 'evaporate', explanation: 'The passage says the sun causes water to evaporate.', explanationZh: '文章说太阳导致水蒸发。' },
    ],
    matchPairs: [
      { id: 'm1', left: 'Evaporation', right: 'Water rises as vapor' },
      { id: 'm2', left: 'Condensation', right: 'Clouds form' },
      { id: 'm3', left: 'Precipitation', right: 'Rain or snow falls' },
    ],
  },
  {
    id: 'rc-j003',
    title: 'Healthy Lifestyle Choices',
    titleZh: '健康的生活方式选择',
    level: 'junior',
    category: 'health',
    categoryZh: '健康',
    passage: 'Maintaining a healthy lifestyle is important for everyone. There are several key habits that can help you stay healthy. First, eat a balanced diet that includes fruits, vegetables, whole grains, and lean proteins. Avoid eating too much junk food or sugary drinks. Second, exercise regularly. Aim for at least 30 minutes of physical activity each day. This can be as simple as walking, cycling, or swimming. Third, get enough sleep. Most teenagers need 8-10 hours of sleep per night. Lack of sleep can affect your concentration and mood. Finally, manage your stress through activities like meditation, reading, or spending time with friends. Remember, small changes in your daily routine can make a big difference in your overall health.',
    passageZh: '保持健康的生活方式对每个人都很重要。有几个关键习惯可以帮助你保持健康。首先，均衡饮食，包括水果、蔬菜、全谷物和瘦肉蛋白。避免吃太多垃圾食品或含糖饮料。其次，定期锻炼。每天至少进行30分钟的体育活动。这可以是简单的散步、骑自行车或游泳。第三，保证充足的睡眠。大多数青少年每晚需要8-10小时的睡眠。睡眠不足会影响你的注意力和情绪。最后，通过冥想、阅读或与朋友共度时光等活动来管理压力。记住，日常生活中 small changes can make a big difference in your overall health.',
    wordCount: 165,
    estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'How much exercise is recommended daily?', questionZh: '建议每天锻炼多少？', options: ['10 minutes', '20 minutes', '30 minutes', '60 minutes'], optionsZh: ['10分钟', '20分钟', '30分钟', '60分钟'], correctAnswer: 2, explanation: 'The passage says "at least 30 minutes of physical activity each day."', explanationZh: '文章说"每天至少30分钟的体育活动"。' },
      { id: 'q2', question: 'How many hours of sleep do teenagers need?', questionZh: '青少年需要多少小时的睡眠？', options: ['5-6 hours', '6-7 hours', '8-10 hours', '10-12 hours'], optionsZh: ['5-6小时', '6-7小时', '8-10小时', '10-12小时'], correctAnswer: 2, explanation: 'The passage says "Most teenagers need 8-10 hours of sleep."', explanationZh: '文章说"大多数青少年需要8-10小时的睡眠"。' },
      { id: 'q3', question: 'What is NOT mentioned as a stress management technique?', questionZh: '以下哪项没有被提到作为压力管理技巧？', options: ['Meditation', 'Reading', 'Playing video games', 'Spending time with friends'], optionsZh: ['冥想', '阅读', '玩电子游戏', '与朋友共度时光'], correctAnswer: 2, explanation: 'The passage mentions meditation, reading, and spending time with friends, not video games.', explanationZh: '文章提到了冥想、阅读和与朋友共度时光，没有提到电子游戏。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'Lack of sleep can affect your ___ and mood.', sentenceZh: '睡眠不足会影响你的___和情绪。', blank: 'concentration', options: ['concentration', 'height', 'weight', 'speed'], correctAnswer: 'concentration', explanation: 'The passage says "Lack of sleep can affect your concentration."', explanationZh: '文章说"睡眠不足会影响你的注意力"。' },
    ],
    matchPairs: [
      { id: 'm1', left: 'Balanced diet', right: 'Eat fruits and vegetables' },
      { id: 'm2', left: 'Exercise', right: '30 minutes daily' },
      { id: 'm3', left: 'Sleep', right: '8-10 hours per night' },
    ],
  },
  // ===== SENIOR =====
  {
    id: 'rc-s001',
    title: 'The Impact of Social Media on Society',
    titleZh: '社交媒体对社会的影响',
    level: 'senior',
    category: 'society',
    categoryZh: '社会',
    passage: 'Social media has revolutionized the way people communicate and share information. Platforms like Facebook, Twitter, and Instagram have connected billions of people worldwide. However, the impact of social media on society is complex and multifaceted. On the positive side, social media has enabled people to maintain relationships across distances, access news and information instantly, and organize social movements. It has also provided new opportunities for businesses and entrepreneurs. On the negative side, studies have linked excessive social media use to increased rates of anxiety, depression, and loneliness, particularly among young people. The spread of misinformation on social media platforms has also raised concerns about its influence on public opinion and democratic processes. Additionally, the addictive nature of these platforms, designed to maximize user engagement, has led to debates about digital wellness and the need for regulation.',
    passageZh: '社交媒体彻底改变了人们交流和分享信息的方式。Facebook、Twitter和Instagram等平台连接了全球数十亿人。然而，社交媒体对社会的影响是复杂且多方面的。从积极的一面来看，社交媒体使人们能够跨越距离维持关系，即时获取新闻和信息，并组织社会运动。它还为企业和创业者提供了新的机会。从消极的一面来看，研究表明过度使用社交媒体与焦虑、抑郁和孤独感的增加有关，尤其是在年轻人中。社交媒体平台上虚假信息的传播也引起了人们对其影响公众舆论和民主进程的关注。此外，这些平台的成瘾性——旨在最大化用户参与度——引发了关于数字健康和监管必要性的辩论。',
    wordCount: 195,
    estimatedMinutes: 8,
    questions: [
      { id: 'q1', question: 'What is a positive effect of social media mentioned?', questionZh: '提到的社交媒体的积极影响是什么？', options: ['It makes people richer', 'It enables maintaining relationships across distances', 'It eliminates all problems', 'It replaces face-to-face communication'], optionsZh: ['让人更富有', '能跨越距离维持关系', '消除所有问题', '替代面对面交流'], correctAnswer: 1, explanation: 'The passage mentions "maintaining relationships across distances" as a positive effect.', explanationZh: '文章提到"跨越距离维持关系"作为积极影响。' },
      { id: 'q2', question: 'What negative effects are linked to social media use?', questionZh: '社交媒体使用与哪些负面影响有关？', options: ['Better grades', 'Anxiety, depression, and loneliness', 'Improved sleep', 'More friends'], optionsZh: ['更好的成绩', '焦虑、抑郁和孤独', '改善睡眠', '更多朋友'], correctAnswer: 1, explanation: 'The passage links social media use to "anxiety, depression, and loneliness."', explanationZh: '文章将社交媒体使用与"焦虑、抑郁和孤独"联系起来。' },
      { id: 'q3', question: 'Why are social media platforms considered addictive?', questionZh: '为什么社交媒体平台被认为具有成瘾性？', options: ['They are free', 'They are designed to maximize user engagement', 'They have good content', 'They are easy to use'], optionsZh: ['因为免费', '设计为最大化用户参与度', '内容好', '易于使用'], correctAnswer: 1, explanation: 'The passage says platforms are "designed to maximize user engagement."', explanationZh: '文章说平台"设计为最大化用户参与度"。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'Social media has ___ the way people communicate.', sentenceZh: '社交媒体___了人们交流的方式。', blank: 'revolutionized', options: ['improved', 'revolutionized', 'changed', 'damaged'], correctAnswer: 'revolutionized', explanation: 'The passage says "Social media has revolutionized the way people communicate."', explanationZh: '文章说"社交媒体彻底改变了人们交流的方式"。' },
    ],
    matchPairs: [
      { id: 'm1', left: 'Positive', right: 'Maintains relationships' },
      { id: 'm2', left: 'Negative', right: 'Causes anxiety' },
      { id: 'm3', left: 'Concern', right: 'Spread of misinformation' },
    ],
  },
  {
    id: 'rc-s002',
    title: 'Renewable Energy Sources',
    titleZh: '可再生能源',
    level: 'senior',
    category: 'science',
    categoryZh: '科学',
    passage: 'As the world faces the challenges of climate change and dwindling fossil fuel reserves, renewable energy sources have become increasingly important. Solar power, wind energy, and hydroelectric power are the three main types of renewable energy. Solar panels convert sunlight directly into electricity. They are becoming more efficient and affordable every year. Wind turbines harness the power of wind to generate electricity. Offshore wind farms, located in the ocean, can produce large amounts of energy. Hydroelectric dams use the force of flowing water to create electricity. While renewable energy has many advantages, including reduced greenhouse gas emissions and infinite supply, there are also challenges. Solar and wind energy are intermittent, meaning they depend on weather conditions. Energy storage technology needs to improve to ensure a reliable supply.',
    passageZh: '随着世界面临气候变化和化石燃料储量减少的挑战，可再生能源变得越来越重要。太阳能、风能和水力发电是三种主要的可再生能源类型。太阳能电池板将阳光直接转化为电力。它们每年都在变得更高效、更经济。风力涡轮机利用风能发电。位于海洋中的海上风电场可以产生大量能源。水力发电大坝利用流水的力量来发电。虽然可再生能源有许多优势，包括减少温室气体排放和无限供应，但也存在挑战。太阳能和风能是间歇性的，意味着它们取决于天气条件。储能技术需要改进以确保可靠的供应。',
    wordCount: 175,
    estimatedMinutes: 7,
    questions: [
      { id: 'q1', question: 'What are the three main types of renewable energy?', questionZh: '三种主要的可再生能源是什么？', options: ['Coal, oil, gas', 'Solar, wind, hydroelectric', 'Nuclear, solar, wind', 'Geothermal, tidal, solar'], optionsZh: ['煤炭、石油、天然气', '太阳能、风能、水力发电', '核能、太阳能、风能', '地热能、潮汐能、太阳能'], correctAnswer: 1, explanation: 'The passage lists "Solar power, wind energy, and hydroelectric power."', explanationZh: '文章列出了"太阳能、风能和水力发电"。' },
      { id: 'q2', question: 'What is the main challenge of solar and wind energy?', questionZh: '太阳能和风能的主要挑战是什么？', options: ['They are too expensive', 'They are intermittent', 'They cause pollution', 'They are hard to build'], optionsZh: ['太贵了', '间歇性的', '造成污染', '难以建造'], correctAnswer: 1, explanation: 'The passage says "Solar and wind energy are intermittent."', explanationZh: '文章说"太阳能和风能是间歇性的"。' },
      { id: 'q3', question: 'Where are offshore wind farms located?', questionZh: '海上风电场位于哪里？', options: ['On mountains', 'In the ocean', 'In deserts', 'In cities'], optionsZh: ['山上', '海洋中', '沙漠里', '城市里'], correctAnswer: 1, explanation: 'The passage says they are "located in the ocean."', explanationZh: '文章说它们"位于海洋中"。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'Solar panels convert ___ into electricity.', sentenceZh: '太阳能电池板将___转化为电力。', blank: 'sunlight', options: ['wind', 'sunlight', 'water', 'heat'], correctAnswer: 'sunlight', explanation: 'The passage says "Solar panels convert sunlight directly into electricity."', explanationZh: '文章说"太阳能电池板将阳光直接转化为电力"。' },
    ],
    matchPairs: [
      { id: 'm1', left: 'Solar power', right: 'Converts sunlight' },
      { id: 'm2', left: 'Wind energy', right: 'Uses turbines' },
      { id: 'm3', left: 'Hydroelectric', right: 'Uses flowing water' },
    ],
  },
  // ===== UNIVERSITY =====
  {
    id: 'rc-u001',
    title: 'The Neuroscience of Learning',
    titleZh: '学习的神经科学',
    level: 'university',
    category: 'science',
    categoryZh: '科学',
    passage: 'Recent advances in neuroscience have provided remarkable insights into how the brain learns and retains information. The process of learning involves the formation of new neural connections and the strengthening of existing ones, a phenomenon known as neuroplasticity. When we encounter new information, neurons in the brain fire together, and according to Hebb\'s principle, neurons that fire together wire together. This synaptic strengthening forms the basis of memory formation. Sleep plays a crucial role in memory consolidation, as the brain replays and organizes information during different sleep stages. Research has also shown that exercise increases the production of brain-derived neurotrophic factor (BDNF), which promotes the growth of new neurons. Furthermore, stress hormones like cortisol can impair memory formation when present in high levels, highlighting the importance of a supportive learning environment.',
    passageZh: '神经科学的最新进展为大脑如何学习和保留信息提供了深刻的见解。学习过程涉及新神经连接的形成和现有连接的加强，这种现象被称为神经可塑性。当我们遇到新信息时，大脑中的神经元一起放电，根据Hebb原则，一起放电的神经元会连接在一起。这种突触强化构成了记忆形成的基础。睡眠在记忆巩固中起着至关重要的作用，因为大脑在不同的睡眠阶段重放和组织信息。研究还表明，运动增加了脑源性神经营养因子（BDNF）的产生，这促进了新神经元的生长。此外，当压力荷尔蒙如皮质醇水平过高时，会损害记忆形成，这突出了支持性学习环境的重要性。',
    wordCount: 190,
    estimatedMinutes: 8,
    questions: [
      { id: 'q1', question: 'What is neuroplasticity?', questionZh: '什么是神经可塑性？', options: ['The brain\'s ability to heal', 'The formation of new neural connections', 'The loss of brain cells', 'The speed of thought'], optionsZh: ['大脑的自愈能力', '新神经连接的形成', '脑细胞的丢失', '思维速度'], correctAnswer: 1, explanation: 'The passage defines it as "the formation of new neural connections."', explanationZh: '文章将其定义为"新神经连接的形成"。' },
      { id: 'q2', question: 'What role does sleep play in learning?', questionZh: '睡眠在学习中起什么作用？', options: ['It stops learning', 'It helps consolidate memories', 'It has no role', 'It erases information'], optionsZh: ['停止学习', '帮助巩固记忆', '没有作用', '擦除信息'], correctAnswer: 1, explanation: 'The passage says "Sleep plays a crucial role in memory consolidation."', explanationZh: '文章说"睡眠在记忆巩固中起着至关重要的作用"。' },
      { id: 'q3', question: 'What can impair memory formation?', questionZh: '什么会损害记忆形成？', options: ['Exercise', 'Low cortisol levels', 'High levels of cortisol', 'Good sleep'], optionsZh: ['运动', '低皮质醇水平', '高皮质醇水平', '良好睡眠'], correctAnswer: 2, explanation: 'The passage says "stress hormones like cortisol can impair memory formation when present in high levels."', explanationZh: '文章说"当压力荷尔蒙如皮质醇水平过高时，会损害记忆形成"。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'Neurons that fire together ___ together.', sentenceZh: '一起放电的神经元会___在一起。', blank: 'wire', options: ['fire', 'wire', 'connect', 'grow'], correctAnswer: 'wire', explanation: 'The passage references Hebb\'s principle: "neurons that fire together wire together."', explanationZh: '文章引用了Hebb原则："一起放电的神经元会连接在一起"。' },
    ],
    matchPairs: [
      { id: 'm1', left: 'Neuroplasticity', right: 'New neural connections' },
      { id: 'm2', left: 'Sleep', right: 'Memory consolidation' },
      { id: 'm3', left: 'BDNF', right: 'Promotes new neurons' },
    ],
  },
  {
    id: 'rc-u002',
    title: 'The Philosophy of Artificial Intelligence',
    titleZh: '人工智能的哲学',
    level: 'university',
    category: 'technology',
    categoryZh: '科技',
    passage: 'The question of whether machines can think has been debated since Alan Turing first proposed his famous test in 1950. Modern artificial intelligence has made tremendous progress in narrow tasks, defeating world champions in games like chess and Go, and achieving superhuman performance in image recognition. However, these achievements rely on pattern recognition and statistical learning rather than true understanding. The Chinese Room argument, proposed by philosopher John Searle, suggests that manipulating symbols according to rules does not constitute understanding. This raises fundamental questions about the nature of consciousness and intelligence. If a machine can perfectly simulate intelligent behavior, does it truly understand, or is it merely an imitation? The development of large language models has intensified this debate, as these systems demonstrate remarkable language abilities while their inner workings remain largely opaque.',
    passageZh: '机器能否思考的问题自Alan Turing于1950年首次提出他著名的测试以来就一直被争论。现代人工智能在狭义任务上取得了巨大进步，在国际象棋和围棋等游戏中击败了世界冠军，并在图像识别方面达到了超越人类的表现。然而，这些成就依赖于模式识别和统计学习，而不是真正的理解。哲学家John Searle提出的中文房间论证认为，根据规则操作符号并不构成理解。这引发了关于意识和智能本质的根本问题。如果一台机器可以完美地模拟智能行为，它是真正理解，还是仅仅是模仿？大型语言模型的发展加剧了这一辩论，因为这些系统展示了非凡的语言能力，而其内部工作原理在很大程度上仍然不透明。',
    wordCount: 195,
    estimatedMinutes: 8,
    questions: [
      { id: 'q1', question: 'What is the Chinese Room argument?', questionZh: '什么是中文房间论证？', options: ['Machines can think', 'Symbol manipulation does not equal understanding', 'AI is dangerous', 'Language is universal'], optionsZh: ['机器能思考', '符号操作不等于理解', 'AI是危险的', '语言是通用的'], correctAnswer: 1, explanation: 'The passage says it suggests "manipulating symbols according to rules does not constitute understanding."', explanationZh: '文章说它认为"根据规则操作符号并不构成理解"。' },
      { id: 'q2', question: 'How do modern AI systems achieve their results?', questionZh: '现代AI系统如何取得成果？', options: ['True understanding', 'Pattern recognition and statistical learning', 'Consciousness', 'Human-like reasoning'], optionsZh: ['真正的理解', '模式识别和统计学习', '意识', '类人推理'], correctAnswer: 1, explanation: 'The passage says achievements "rely on pattern recognition and statistical learning."', explanationZh: '文章说成就"依赖于模式识别和统计学习"。' },
      { id: 'q3', question: 'What challenge do large language models present?', questionZh: '大型语言模型带来了什么挑战？', options: ['They are too slow', 'They show remarkable abilities while inner workings remain opaque', 'They cannot understand language', 'They are too expensive'], optionsZh: ['太慢了', '展示了非凡的能力但内部工作原理不透明', '不能理解语言', '太贵了'], correctAnswer: 1, explanation: 'The passage says they "demonstrate remarkable language abilities while their inner workings remain largely opaque."', explanationZh: '文章说它们"展示了非凡的语言能力，而其内部工作原理在很大程度上仍然不透明"。' },
    ],
    fillInBlanks: [
      { id: 'fb1', sentence: 'The question of whether machines can ___ has been debated since 1950.', sentenceZh: '机器能否___的问题自1950年以来就一直被争论。', blank: 'think', options: ['think', 'speak', 'move', 'see'], correctAnswer: 'think', explanation: 'The passage says "The question of whether machines can think."', explanationZh: '文章说"机器能否思考的问题"。' },
    ],
    matchPairs: [
      { id: 'm1', left: 'Turing Test', right: 'Can machines think?' },
      { id: 'm2', left: 'Chinese Room', right: 'Symbol manipulation ≠ understanding' },
      { id: 'm3', left: 'LLMs', right: 'Remarkable but opaque' },
    ],
  },
];

// Workstream A: fill the Chinese option glosses that the fill-in-the-blank
// banks never carried, and include the 40 extended professional passages that
// were previously only reachable through the module's own getters.
import { countWords as countEnglishWords } from '../../utils/wordCount';

const withFillInOptionsZh = (passages: ReadingComprehension[]): ReadingComprehension[] =>
  passages.map((passage) => ({
    ...passage,
    // Recompute after the quality repairs above may have appended paragraphs,
    // so the displayed word count always matches the final passage text.
    wordCount: countEnglishWords(passage.passage),
    fillInBlanks: (passage.fillInBlanks || []).map((item) => ({
      ...item,
      optionsZh: item.optionsZh && item.optionsZh.length === (item.options || []).length
        ? item.optionsZh
        : (item.options || []).map((option) => getReadingOptionZh(option)),
    })),
  }));

const assembledReadingComprehensions = applyReadingExplanationEnrichment(withFillInOptionsZh(diversifyReadingPassages(fillMissingQuestions(applyReadingQualityFix(withReadingBackfills([
  ...baseReadingComprehensions,
  ...readingExpansion1,
  ...readingExpansion2,
  ...academicPassages,
  ...advancedPassages50,
  ...businessPassages,
  ...expandedReadingPassages,
  ...literaryPassages,
  ...professionalPassagesExtended,
  ...satStylePassages,
  ...businessCasesComprehensions,
  ...culturalEssaysComprehensions,
  ...scientificPapersComprehensions,
  ...megaReadingPassages,
  ...megaReadingPassages2,
  ...megaPassages3,
  ...megaPassages4,
  ...megaPassages5,
  ...megaPassages6,
  ...megaPassages7,
  ...megaClozeSets5,
]))))));

// Parameter tuning only: balance the correct-option slot across all MCQs.
// The option strings and their Chinese glosses are swapped together, so the
// passage text, explanations, ids and counts stay exactly as authored.
const balancedReadingQuestions = rebalanceAnswerIndices(
  assembledReadingComprehensions.flatMap((passage) => passage.questions),
);
let readingQuestionCursor = 0;
const balancedReadingComprehensions: ReadingComprehension[] = assembledReadingComprehensions.map((passage) => ({
  ...passage,
  questions: passage.questions.map(() => balancedReadingQuestions[readingQuestionCursor++]),
}));

// Final data-quality pass: repeated explanation strings across the reading
// bank are rewritten from each item's own passage, stem, options and answer.
// Only explanation / explanationZh are replaced; ids, passages, options and
// answer keys stay untouched.
const diversifyReadingComprehensions = (passages: ReadingComprehension[]): ReadingComprehension[] => {
  const refs: Array<{ passageIndex: number; questionIndex: number }> = [];
  const flat: ReadingComprehensionQuestion[] = [];
  const meta: Array<{ passageId: string; title: string; titleZh: string; passage: string }> = [];
  passages.forEach((passage, passageIndex) => {
    passage.questions.forEach((question, questionIndex) => {
      refs.push({ passageIndex, questionIndex });
      flat.push(question);
      meta.push({ passageId: passage.id, title: passage.title, titleZh: passage.titleZh, passage: passage.passage });
    });
  });
  const { items } = diversifyQuestions<ReadingComprehensionQuestion>(
    flat,
    (question, index) => ({
      id: question.id,
      question: question.question,
      questionZh: question.questionZh,
      options: question.options,
      optionsZh: question.optionsZh,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      explanationZh: question.explanationZh,
      referenceAnswer: question.referenceAnswer,
      sourceText: meta[index].passage,
      sourceTitle: meta[index].title,
      sourceTitleZh: meta[index].titleZh,
      paperId: meta[index].passageId,
      bank: 'reading',
    }),
    (question, patch) => ({ ...question, ...patch }),
    { maxEnShare: 1, maxZhShare: 1, minEnglishWords: 20 },
  );
  if (items.every((question, index) => question === flat[index])) return passages;
  const out = passages.map((passage) => ({ ...passage, questions: [...passage.questions] }));
  items.forEach((question, index) => {
    const ref = refs[index];
    out[ref.passageIndex].questions[ref.questionIndex] = question;
  });
  return out;
};

export const readingComprehensions: ReadingComprehension[] = backfillLegacyReadingExercises(
  diversifyReadingComprehensions(balancedReadingComprehensions),
);

const allReadingComprehensions: ReadingComprehension[] = readingComprehensions;

export const getReadingComprehensionsByLevel = (level: string): ReadingComprehension[] => {
  return allReadingComprehensions.filter(r => r.level === level);
};

export const getReadingComprehensionById = (id: string): ReadingComprehension | undefined => {
  return allReadingComprehensions.find(r => r.id === id);
};

export const READING_LEVELS = [
  { id: 'elementary', name: 'Elementary', nameZh: '小学' },
  { id: 'junior', name: 'Junior High', nameZh: '初中' },
  { id: 'senior', name: 'Senior High', nameZh: '高中' },
  { id: 'university', name: 'University', nameZh: '大学' },
];
