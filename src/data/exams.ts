// 考试试卷数据
import { examsExpansion1 } from './exams-expansion-1';
import { examsExpansion2 } from './exams-expansion-2';
import { rawExamBanksForUi, clozeTests500, translationQuestions500, writingPrompts500 } from './exams/index';
import { expandedExams } from './exams/expanded-papers';
import { megaExamPapers } from './mega-exams';
import { megaExamPapers2 } from './mega-exams-2';
import { megaExamPapers3 } from './exams/mega-exams-3';
import { megaExamPapers4 } from './exams/mega-exams-4';
import { megaExamPapers5 } from './exams/mega-exams-5';
import { megaUniqueExamPapers3 } from './exams/mega-unique-3';
import { enhanceExamPapers } from './exams/paperEnhancer';
import { repairExamPapers } from './exams/examExplanationFix';
import { applyExamContentV8 } from './exams/examContentV8';
import { applyOpenQuestionGuidance } from './exams/openQuestionGuidance';
import { applyExamExplanationEnrichment } from './exams/explanationEnrichment';
import { diversifyExamPapers } from './exams/explanationDiversify';
import { citesOptionLetter, normalizeDifficultyLabel, rebalanceAnswerIndices } from './parameterBalance';
export { megaOrphanExamPapers, MEGA_ORPHAN_EXAMS_VERSION } from './exams/mega-orphans';

export interface ExamQuestion {
  id: string;
  question: string;
  questionZh: string;
  options: string[];
  /** Workstream A: Chinese gloss for each option, same order as `options`. */
  optionsZh?: string[];
  correctAnswer: number; // 选项索引 0-3，填空题答案在 options 中
  explanation: string;
  /** Workstream B: Chinese half of a bilingual explanation. */
  explanationZh?: string;
  /** Workstream B: skill tag such as Vocabulary, Grammar or Inference. */
  skill?: string;
  /** Workstream B: Easy | Medium | Hard. */
  difficulty?: string;
  /** Workstream A: question shape inferred from the stem and options. */
  type?: 'mcq' | 'open' | 'writing' | 'cloze' | 'listening' | 'translation';
}

export interface ExamPaper {
  id: string;
  title: string;
  titleZh: string;
  level: 'elementary' | 'junior' | 'senior' | 'university';
  levelName: string;
  duration?: number;
  questions: ExamQuestion[];
  /** True for a standalone item folded into a bundled practice paper. */
  isBundleItem?: boolean;
  /** True for an aggregated practice paper built from standalone items. */
  isBundlePaper?: boolean;
  sourceKey?: string;
}

const rawExams: ExamPaper[] = [
  // ========== 小学试卷 ==========
  {
    id: 'elementary-1',
    title: 'Elementary English Test 1',
    titleZh: '小学英语测试卷1',
    level: 'elementary',
    levelName: '小学',
    questions: [
      { id: 'e1-1', question: 'What is the English word for "苹果"?', questionZh: '苹果的英文单词是什么？', options: ['Apple', 'Banana', 'Orange', 'Grape'], correctAnswer: 0, explanation: 'Apple means 苹果' },
      { id: 'e1-2', question: 'How do you say "你好" in English?', questionZh: '你好用英语怎么说？', options: ['Goodbye', 'Hello', 'Thank you', 'Sorry'], correctAnswer: 1, explanation: 'Hello means 你好' },
      { id: 'e1-3', question: 'What color is the sky?', questionZh: '天空是什么颜色？', options: ['Red', 'Blue', 'Green', 'Yellow'], correctAnswer: 1, explanation: 'The sky is blue' },
      { id: 'e1-4', question: 'What is 1 + 1 in English?', questionZh: '1+1用英语怎么说？', options: ['One', 'Two', 'Three', 'Four'], correctAnswer: 1, explanation: '1+1 equals two' },
      { id: 'e1-5', question: 'Which is a fruit?', questionZh: '哪个是水果？', options: ['Apple', 'Book', 'Chair', 'Table'], correctAnswer: 0, explanation: 'Apple is a fruit' },
      { id: 'e1-6', question: 'What is "妈妈" in English?', questionZh: '妈妈用英语怎么说？', options: ['Father', 'Mother', 'Brother', 'Sister'], correctAnswer: 1, explanation: 'Mother means 妈妈' },
      { id: 'e1-7', question: 'How many days are in a week?', questionZh: '一周有几天？', options: ['Five', 'Six', 'Seven', 'Eight'], correctAnswer: 2, explanation: 'There are seven days in a week' },
      { id: 'e1-8', question: 'What is the opposite of "hot"?', questionZh: '热的反义词是什么？', options: ['Cold', 'Big', 'Small', 'Tall'], correctAnswer: 0, explanation: 'Cold is the opposite of hot' },
      { id: 'e1-9', question: 'Which animal says "meow"?', questionZh: '哪个动物发出"喵喵"的声音？', options: ['Dog', 'Cat', 'Bird', 'Fish'], correctAnswer: 1, explanation: 'Cats say meow' },
      { id: 'e1-10', question: 'What time is it? (3:00)', questionZh: '现在几点？（3点）', options: ['Three o\'clock', 'Four o\'clock', 'Five o\'clock', 'Two o\'clock'], correctAnswer: 0, explanation: '3:00 is three o\'clock' },
      { id: 'e1-11', question: 'What is "红色" in English?', questionZh: '红色用英语怎么说？', options: ['Red', 'Blue', 'Green', 'Yellow'], correctAnswer: 0, explanation: 'Red means 红色' },
      { id: 'e1-12', question: 'Which is a pet?', questionZh: '哪个是宠物？', options: ['Dog', 'Cow', 'Pig', 'Horse'], correctAnswer: 0, explanation: 'Dogs are common pets' },
      { id: 'e1-13', question: 'What is "再见" in English?', questionZh: '再见用英语怎么说？', options: ['Hello', 'Goodbye', 'Please', 'Thanks'], correctAnswer: 1, explanation: 'Goodbye means 再见' },
      { id: 'e1-14', question: 'How many letters are in the alphabet?', questionZh: '英文字母有多少个？', options: ['24', '25', '26', '27'], correctAnswer: 2, explanation: 'There are 26 letters in the alphabet' },
      { id: 'e1-15', question: 'What is "狗" in English?', questionZh: '狗用英语怎么说？', options: ['Cat', 'Dog', 'Bird', 'Fish'], correctAnswer: 1, explanation: 'Dog means 狗' },
      { id: 'e1-16', question: 'Which is a vegetable?', questionZh: '哪个是蔬菜？', options: ['Apple', 'Banana', 'Carrot', 'Orange'], correctAnswer: 2, explanation: 'Carrot is a vegetable' },
      { id: 'e1-17', question: 'What is your name?', questionZh: '你叫什么名字？', options: ['I am fine', 'My name is...', 'I am sad', 'I am happy'], correctAnswer: 1, explanation: 'We answer with My name is...' },
      { id: 'e1-18', question: 'What is "水" in English?', questionZh: '水用英语怎么说？', options: ['Water', 'Milk', 'Juice', 'Tea'], correctAnswer: 0, explanation: 'Water means 水' },
      { id: 'e1-19', question: 'Which is a body part?', questionZh: '哪个是身体部位？', options: ['Head', 'Book', 'Pen', 'Desk'], correctAnswer: 0, explanation: 'Head is a body part' },
      { id: 'e1-20', question: 'What is "谢谢" in English?', questionZh: '谢谢用英语怎么说？', options: ['Hello', 'Sorry', 'Thank you', 'Please'], correctAnswer: 2, explanation: 'Thank you means 谢谢' },
      { id: 'e1-21', question: 'How many sides does a triangle have?', questionZh: '三角形有几条边？', options: ['Two', 'Three', 'Four', 'Five'], correctAnswer: 1, explanation: 'A triangle has three sides' },
      { id: 'e1-22', question: 'What is "猫" in English?', questionZh: '猫用英语怎么说？', options: ['Dog', 'Cat', 'Bird', 'Fish'], correctAnswer: 1, explanation: 'Cat means 猫' },
      { id: 'e1-23', question: 'Which word means "学校"?', questionZh: '哪个单词意思是学校？', options: ['School', 'Home', 'Park', 'Store'], correctAnswer: 0, explanation: 'School means 学校' },
      { id: 'e1-24', question: 'What is "父亲" in English?', questionZh: '父亲用英语怎么说？', options: ['Father', 'Mother', 'Uncle', 'Aunt'], correctAnswer: 0, explanation: 'Father means 父亲' },
      { id: 'e1-25', question: 'Which is a drink?', questionZh: '哪个是饮料？', options: ['Bread', 'Rice', 'Water', 'Meat'], correctAnswer: 2, explanation: 'Water is a drink' },
      { id: 'e1-26', question: 'What is the first day of the week?', questionZh: '一周的第一天是什么？', options: ['Monday', 'Sunday', 'Saturday', 'Friday'], correctAnswer: 1, explanation: 'Sunday is the first day of the week' },
      { id: 'e1-27', question: 'What is "书" in English?', questionZh: '书用英语怎么说？', options: ['Book', 'Pen', 'Desk', 'Chair'], correctAnswer: 0, explanation: 'Book means 书' },
      { id: 'e1-28', question: 'Which animal can fly?', questionZh: '哪个动物会飞？', options: ['Dog', 'Fish', 'Bird', 'Cat'], correctAnswer: 2, explanation: 'Birds can fly' },
      { id: 'e1-29', question: 'What is "老师" in English?', questionZh: '老师用英语怎么说？', options: ['Student', 'Teacher', 'Doctor', 'Nurse'], correctAnswer: 1, explanation: 'Teacher means 老师' },
      { id: 'e1-30', question: 'How many fingers do you have?', questionZh: '你有几根手指？', options: ['Eight', 'Nine', 'Ten', 'Eleven'], correctAnswer: 2, explanation: 'We have ten fingers' },
    ],
  },
  {
    id: 'elementary-2',
    title: 'Elementary English Test 2',
    titleZh: '小学英语测试卷2',
    level: 'elementary',
    levelName: '小学',
    questions: [
      { id: 'e2-1', question: 'What is "书包" in English?', questionZh: '书包用英语怎么说？', options: ['Bookbag', 'Pencil', 'Ruler', 'Eraser'], correctAnswer: 0, explanation: 'Bookbag means 书包' },
      { id: 'e2-2', question: 'Which is a school subject?', questionZh: '哪个是学校科目？', options: ['Math', 'Apple', 'Chair', 'Table'], correctAnswer: 0, explanation: 'Math is a school subject' },
      { id: 'e2-3', question: 'What is "下午好" in English?', questionZh: '下午好用英语怎么说？', options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'], correctAnswer: 1, explanation: 'Good afternoon means 下午好' },
      { id: 'e2-4', question: 'What color is grass?', questionZh: '草是什么颜色？', options: ['Red', 'Blue', 'Green', 'Yellow'], correctAnswer: 2, explanation: 'Grass is green' },
      { id: 'e2-5', question: 'Which is a family member?', questionZh: '哪个是家庭成员？', options: ['Teacher', 'Friend', 'Mother', 'Doctor'], correctAnswer: 2, explanation: 'Mother is a family member' },
      { id: 'e2-6', question: 'What is "眼睛" in English?', questionZh: '眼睛用英语怎么说？', options: ['Eye', 'Ear', 'Nose', 'Mouth'], correctAnswer: 0, explanation: 'Eye means 眼睛' },
      { id: 'e2-7', question: 'How many months are in a year?', questionZh: '一年有几个月？', options: ['Ten', 'Eleven', 'Twelve', 'Thirteen'], correctAnswer: 2, explanation: 'There are twelve months in a year' },
      { id: 'e2-8', question: 'What is the opposite of "up"?', questionZh: '上的反义词是什么？', options: ['Down', 'In', 'On', 'At'], correctAnswer: 0, explanation: 'Down is the opposite of up' },
      { id: 'e2-9', question: 'Which is a toy?', questionZh: '哪个是玩具？', options: ['Ball', 'Chair', 'Table', 'Door'], correctAnswer: 0, explanation: 'Ball is a toy' },
      { id: 'e2-10', question: 'What is "月亮" in English?', questionZh: '月亮用英语怎么说？', options: ['Star', 'Moon', 'Sun', 'Sky'], correctAnswer: 1, explanation: 'Moon means 月亮' },
      { id: 'e2-11', question: 'What day comes after Monday?', questionZh: '星期一的第二天是星期几？', options: ['Sunday', 'Tuesday', 'Wednesday', 'Thursday'], correctAnswer: 1, explanation: 'Tuesday comes after Monday' },
      { id: 'e2-12', question: 'What is "牛奶" in English?', questionZh: '牛奶用英语怎么说？', options: ['Water', 'Milk', 'Juice', 'Coffee'], correctAnswer: 1, explanation: 'Milk means 牛奶' },
      { id: 'e2-13', question: 'Which is a weather word?', questionZh: '哪个是天气词汇？', options: ['Rainy', 'Apple', 'Chair', 'Table'], correctAnswer: 0, explanation: 'Rainy is a weather word' },
      { id: 'e2-14', question: 'What is "耳朵" in English?', questionZh: '耳朵用英语怎么说？', options: ['Eye', 'Ear', 'Nose', 'Mouth'], correctAnswer: 1, explanation: 'Ear means 耳朵' },
      { id: 'e2-15', question: 'How many corners does a square have?', questionZh: '正方形有几个角？', options: ['Three', 'Four', 'Five', 'Six'], correctAnswer: 1, explanation: 'A square has four corners' },
      { id: 'e2-16', question: 'What is "自行车" in English?', questionZh: '自行车用英语怎么说？', options: ['Car', 'Bus', 'Bike', 'Train'], correctAnswer: 2, explanation: 'Bike means 自行车' },
      { id: 'e2-17', question: 'Which is a clothing item?', questionZh: '哪个是衣服？', options: ['Shirt', 'Chair', 'Table', 'Desk'], correctAnswer: 0, explanation: 'Shirt is a clothing item' },
      { id: 'e2-18', question: 'What is "鼻子" in English?', questionZh: '鼻子用英语怎么说？', options: ['Eye', 'Ear', 'Nose', 'Mouth'], correctAnswer: 2, explanation: 'Nose means 鼻子' },
      { id: 'e2-19', question: 'What is the largest animal?', questionZh: '最大的动物是什么？', options: ['Elephant', 'Cat', 'Dog', 'Mouse'], correctAnswer: 0, explanation: 'Elephant is the largest land animal' },
      { id: 'e2-20', question: 'What is "面包" in English?', questionZh: '面包用英语怎么说？', options: ['Bread', 'Rice', 'Noodle', 'Soup'], correctAnswer: 0, explanation: 'Bread means 面包' },
      { id: 'e2-21', question: 'Which word means "医院"?', questionZh: '哪个单词意思是医院？', options: ['School', 'Hospital', 'Park', 'Store'], correctAnswer: 1, explanation: 'Hospital means 医院' },
      { id: 'e2-22', question: 'What is "嘴巴" in English?', questionZh: '嘴巴用英语怎么说？', options: ['Eye', 'Ear', 'Nose', 'Mouth'], correctAnswer: 3, explanation: 'Mouth means 嘴巴' },
      { id: 'e2-23', question: 'How many seasons are in a year?', questionZh: '一年有几个季节？', options: ['Two', 'Three', 'Four', 'Five'], correctAnswer: 2, explanation: 'There are four seasons in a year' },
      { id: 'e2-24', question: 'What is "星星" in English?', questionZh: '星星用英语怎么说？', options: ['Star', 'Moon', 'Sun', 'Sky'], correctAnswer: 0, explanation: 'Star means 星星' },
      { id: 'e2-25', question: 'Which is a transport?', questionZh: '哪个是交通工具？', options: ['Car', 'Apple', 'Chair', 'Table'], correctAnswer: 0, explanation: 'Car is a transport' },
      { id: 'e2-26', question: 'What is "太阳" in English?', questionZh: '太阳用英语怎么说？', options: ['Star', 'Moon', 'Sun', 'Sky'], correctAnswer: 2, explanation: 'Sun means 太阳' },
      { id: 'e2-27', question: 'What is the shortest month?', questionZh: '哪个月最短？', options: ['January', 'February', 'March', 'April'], correctAnswer: 1, explanation: 'February is the shortest month' },
      { id: 'e2-28', question: 'What is "电脑" in English?', questionZh: '电脑用英语怎么说？', options: ['Computer', 'Television', 'Radio', 'Phone'], correctAnswer: 0, explanation: 'Computer means 电脑' },
      { id: 'e2-29', question: 'Which is a shape?', questionZh: '哪个是形状？', options: ['Circle', 'Apple', 'Chair', 'Table'], correctAnswer: 0, explanation: 'Circle is a shape' },
      { id: 'e2-30', question: 'What is "电视" in English?', questionZh: '电视用英语怎么说？', options: ['Computer', 'Television', 'Radio', 'Phone'], correctAnswer: 1, explanation: 'Television means 电视' },
    ],
  },
  {
    id: 'elementary-3',
    title: 'Elementary English Test 3',
    titleZh: '小学英语测试卷3（含阅读理解）',
    level: 'elementary',
    levelName: '小学',
    questions: [
      // 阅读理解
      { id: 'e3-passage-1-p', question: 'My name is Tom. I am ten years old. I am a student. I go to school every day. My school is not far from my home. I usually walk to school. I have many friends at school. We often play together at recess. My favorite subject is English. I like my teacher very much.', questionZh: '阅读短文，回答问题', options: [], correctAnswer: 0, explanation: '' },
      { id: 'e3-passage-1-q1', question: 'How old is Tom?', questionZh: 'Tom几岁了？', options: ['Nine', 'Ten', 'Eleven', 'Twelve'], correctAnswer: 1, explanation: '短文第一句：I am ten years old.' },
      { id: 'e3-passage-1-q2', question: 'How does Tom go to school?', questionZh: 'Tom怎么去学校？', options: ['By bus', 'By bike', 'On foot', 'By car'], correctAnswer: 2, explanation: '短文说：I usually walk to school. On foot = walk' },
      { id: 'e3-passage-1-q3', question: 'What is Tom\'s favorite subject?', questionZh: 'Tom最喜欢的科目是什么？', options: ['Math', 'Science', 'English', 'Art'], correctAnswer: 2, explanation: '短文说：My favorite subject is English.' },
      { id: 'e3-passage-1-q4', question: 'Is Tom\'s school far from his home?', questionZh: 'Tom的学校离家里远吗？', options: ['Yes, it is', 'No, it isn\'t', 'It\'s very far', 'I don\'t know'], correctAnswer: 1, explanation: '短文说：My school is not far from my home.' },
      // 常规选择题
      { id: 'e3-1', question: 'What is "医生" in English?', questionZh: '医生用英语怎么说？', options: ['Teacher', 'Doctor', 'Nurse', 'Farmer'], correctAnswer: 1, explanation: 'Doctor means 医生' },
      { id: 'e3-2', question: 'Which is a number?', questionZh: '哪个是数字？', options: ['One', 'Red', 'Happy', 'Big'], correctAnswer: 0, explanation: 'One is a number (一)' },
      { id: 'e3-3', question: 'What is "女孩" in English?', questionZh: '女孩用英语怎么说？', options: ['Boy', 'Girl', 'Man', 'Woman'], correctAnswer: 1, explanation: 'Girl means 女孩' },
      { id: 'e3-4', question: 'Which word means "美丽"?', questionZh: '哪个单词意思是美丽？', options: ['Ugly', 'Beautiful', 'Small', 'Big'], correctAnswer: 1, explanation: 'Beautiful means 美丽' },
      { id: 'e3-5', question: 'What is "中国" in English?', questionZh: '中国用英语怎么说？', options: ['China', 'Japan', 'Korea', 'India'], correctAnswer: 0, explanation: 'China means 中国' },
      { id: 'e3-6', question: 'How many months are in a year?', questionZh: '一年有多少个月？', options: ['Ten', 'Eleven', 'Twelve', 'Thirteen'], correctAnswer: 2, explanation: 'There are twelve months in a year' },
      { id: 'e3-7', question: 'What is the opposite of "开心"?', questionZh: '开心的反义词是什么？', options: ['Happy', 'Sad', 'Excited', 'Angry'], correctAnswer: 1, explanation: 'Sad means 伤心，是开心的反义词' },
      { id: 'e3-8', question: 'Which is a fruit?', questionZh: '哪个是水果？', options: ['Carrot', 'Potato', 'Grape', 'Onion'], correctAnswer: 2, explanation: 'Grape is a fruit (葡萄)' },
      { id: 'e3-9', question: 'What is "音乐" in English?', questionZh: '音乐用英语怎么说？', options: ['Music', 'Sport', 'Art', 'Math'], correctAnswer: 0, explanation: 'Music means 音乐' },
      { id: 'e3-10', question: 'What time is it? (7:00)', questionZh: '现在几点？（7点）', options: ['Six o\'clock', 'Seven o\'clock', 'Eight o\'clock', 'Nine o\'clock'], correctAnswer: 1, explanation: '7:00 is seven o\'clock' },
      { id: 'e3-11', question: 'Which is a kitchen item?', questionZh: '哪个是厨房用品？', options: ['Plate', 'Chair', 'Book', 'Pencil'], correctAnswer: 0, explanation: 'Plate is a kitchen item (盘子)' },
      { id: 'e3-12', question: 'What is "跳舞" in English?', questionZh: '跳舞用英语怎么说？', options: ['Sing', 'Dance', 'Run', 'Swim'], correctAnswer: 1, explanation: 'Dance means 跳舞' },
      { id: 'e3-13', question: 'How many legs does a dog have?', questionZh: '狗有几条腿？', options: ['Two', 'Three', 'Four', 'Five'], correctAnswer: 2, explanation: 'A dog has four legs' },
      { id: 'e3-14', question: 'What is "春天" in English?', questionZh: '春天用英语怎么说？', options: ['Summer', 'Autumn', 'Spring', 'Winter'], correctAnswer: 2, explanation: 'Spring means 春天' },
      { id: 'e3-15', question: 'Which is a wild animal?', questionZh: '哪个是野生动物？', options: ['Dog', 'Cat', 'Lion', 'Cow'], correctAnswer: 2, explanation: 'Lion is a wild animal (狮子)' },
    ],
  },

  // ========== 初中试卷 ==========
  {
    id: 'junior-1',
    title: 'Junior High English Test 1',
    titleZh: '初中英语测试卷1',
    level: 'junior',
    levelName: '初中',
    questions: [
      { id: 'j1-1', question: 'What is the past tense of "go"?', questionZh: '"go"的过去式是什么？', options: ['Goes', 'Went', 'Gone', 'Going'], correctAnswer: 1, explanation: 'Went is the past tense of go' },
      { id: 'j1-2', question: 'She ____ to school every day.', questionZh: '她每天____学校。', options: ['go', 'goes', 'going', 'went'], correctAnswer: 1, explanation: 'Third person singular uses goes' },
      { id: 'j1-3', question: 'What is the opposite of "accept"?', questionZh: '"accept"的反义词是什么？', options: ['Receive', 'Refuse', 'Agree', 'Allow'], correctAnswer: 1, explanation: 'Refuse is the opposite of accept' },
      { id: 'j1-4', question: '____ you like some water?', questionZh: '你想要一些水吗？', options: ['Are', 'Do', 'Does', 'Can'], correctAnswer: 1, explanation: 'Do is used for questions with like' },
      { id: 'j1-5', question: 'The book is ____ interesting of all.', questionZh: '这本书是所有书中最____的。', options: ['more', 'most', 'better', 'best'], correctAnswer: 1, explanation: 'Superlative of interesting is most interesting' },
      { id: 'j1-6', question: 'I ____ my homework yesterday.', questionZh: '我昨天____我的作业。', options: ['finish', 'finished', 'finishing', 'finishes'], correctAnswer: 1, explanation: 'Yesterday indicates past tense' },
      { id: 'j1-7', question: 'Which sentence is correct?', questionZh: '哪个句子是正确的？', options: ['She is taller than me', 'She is taller than I', 'She is more tall than me', 'She taller than me'], correctAnswer: 0, explanation: 'Correct comparison structure' },
      { id: 'j1-8', question: '____ is the capital of China?', questionZh: '____是中国的首都？', options: ['What', 'Where', 'When', 'Who'], correctAnswer: 0, explanation: 'What asks for information about the capital' },
      { id: 'j1-9', question: 'If it ____ tomorrow, we will stay home.', questionZh: '如果明天下雨，我们就待在家里。', options: ['rain', 'rains', 'rained', 'raining'], correctAnswer: 1, explanation: 'Third person singular after if' },
      { id: 'j1-10', question: 'He is ____ boy in our class.', questionZh: '他是我们班最____的男孩。', options: ['tall', 'taller', 'tallest', 'more tall'], correctAnswer: 2, explanation: 'Superlative of tall is tallest' },
      { id: 'j1-11', question: 'The movie was ____ boring that I fell asleep.', questionZh: '电影太____以至于我睡着了。', options: ['so', 'such', 'too', 'very'], correctAnswer: 0, explanation: 'So + adjective is correct structure' },
      { id: 'j1-12', question: '____ nice weather it is today!', questionZh: '今天天气多____啊！', options: ['What', 'How', 'What a', 'How a'], correctAnswer: 0, explanation: 'What + (adj) + noun structure' },
      { id: 'j1-13', question: 'She has lived in Shanghai ____ 2010.', questionZh: '她自2010年以来一直住在上海。', options: ['since', 'for', 'in', 'on'], correctAnswer: 0, explanation: 'Since is used with a specific year' },
      { id: 'j1-14', question: 'I would like ____ tea, please.', questionZh: '请给我____茶。', options: ['a', 'an', 'some', 'any'], correctAnswer: 2, explanation: 'Some is used for uncountable nouns in offers' },
      { id: 'j1-15', question: 'The child is old enough ____ himself.', questionZh: '这个孩子年龄足够____自己了。', options: ['to take care of', 'take care of', 'taking care of', 'takes care of'], correctAnswer: 0, explanation: 'Enough + to-infinitive structure' },
      { id: 'j1-16', question: 'Neither he nor I ____ wrong.', questionZh: '他和我都没有错。', options: ['am', 'is', 'are', 'were'], correctAnswer: 0, explanation: 'Nor agrees with I (am)' },
      { id: 'j1-17', question: 'Could you tell me ____?', questionZh: '你能告诉我____吗？', options: ['where is the station', 'where the station is', 'the station where is', 'is where the station'], correctAnswer: 1, explanation: 'Embedded question uses normal word order' },
      { id: 'j1-18', question: 'The letter ____ yesterday.', questionZh: '这封信是昨天____。', options: ['received', 'was received', 'receiving', 'receives'], correctAnswer: 1, explanation: 'Passive voice is required' },
      { id: 'j1-19', question: 'I remember ____ her before.', questionZh: '我记得____她之前。', options: ['meeting', 'to meet', 'met', 'meet'], correctAnswer: 0, explanation: 'Remember + gerund recalls past actions' },
      { id: 'j1-20', question: '____ hard work it is!', questionZh: '____艰苦的工作啊！', options: ['What', 'How', 'What a', 'How a'], correctAnswer: 0, explanation: 'What + uncountable noun structure' },
      { id: 'j1-21', question: 'She spent 100 yuan ____ the book.', questionZh: '她花了100元____这本书。', options: ['buying', 'to buy', 'bought', 'buy'], correctAnswer: 0, explanation: 'Spend + gerund structure' },
      { id: 'j1-22', question: 'The teacher told us ____ loud.', questionZh: '老师告诉我们____大声点。', options: ['speak', 'to speak', 'speaking', 'spoke'], correctAnswer: 1, explanation: 'Tell + object + to-infinitive' },
      { id: 'j1-23', question: 'Not only she but also he ____ angry.', questionZh: '不仅她而且他也____生气。', options: ['is', 'are', 'was', 'were'], correctAnswer: 0, explanation: 'Agreement with nearest subject (he)' },
      { id: 'j1-24', question: 'This is the best movie I have ____ seen.', questionZh: '这是我____看过最好的电影。', options: ['ever', 'never', 'yet', 'already'], correctAnswer: 0, explanation: 'Present perfect with ever' },
      { id: 'j1-25', question: 'I would rather stay at home ____ out.', questionZh: '我宁愿待在家里也不愿____去。', options: ['go', 'to go', 'going', 'gone'], correctAnswer: 1, explanation: 'Would rather + to-infinitive' },
      { id: 'j1-26', question: 'The book is worth ____.', questionZh: '这本书值得____。', options: ['read', 'to read', 'reading', 'reads'], correctAnswer: 2, explanation: 'Worth + gerund' },
      { id: 'j1-27', question: 'It is no use ____ about it.', questionZh: '____这件事没有用。', options: ['worry', 'to worry', 'worried', 'worrying'], correctAnswer: 3, explanation: 'No use + gerund' },
      { id: 'j1-28', question: 'He behaves as if he ____ the owner.', questionZh: '他表现得好像他____主人似的。', options: ['is', 'was', 'were', 'are'], correctAnswer: 2, explanation: 'Subjunctive mood with as if' },
      { id: 'j1-29', question: '____ the weather ____ today?', questionZh: '今天天气____？', options: ['How is', 'What is', 'How does', 'What does'], correctAnswer: 0, explanation: 'How is the weather is correct' },
      { id: 'j1-30', question: 'The teacher asked us ____ our homework.', questionZh: '老师要求我们____作业。', options: ['finish', 'to finish', 'finishing', 'finished'], correctAnswer: 1, explanation: 'Ask + object + to-infinitive' },
    ],
  },
  {
    id: 'junior-2',
    title: 'Junior High English Test 2',
    titleZh: '初中英语测试卷2',
    level: 'junior',
    levelName: '初中',
    questions: [
      { id: 'j2-1', question: 'What is the plural of "child"?', questionZh: '"child"的复数形式是什么？', options: ['Childs', 'Children', 'Childrens', 'Childes'], correctAnswer: 1, explanation: 'Children is the plural of child' },
      { id: 'j2-2', question: 'I have ____ idea.', questionZh: '我有一个____主意。', options: ['a', 'an', 'the', 'some'], correctAnswer: 1, explanation: 'Idea starts with vowel sound' },
      { id: 'j2-3', question: 'She is ____ girl.', questionZh: '她是一个____女孩。', options: ['a', 'an', 'the', 'some'], correctAnswer: 1, explanation: 'An + vowel sound' },
      { id: 'j2-4', question: 'There ____ some water in the glass.', questionZh: '杯子里____一些水。', options: ['is', 'are', 'was', 'were'], correctAnswer: 0, explanation: 'Water is uncountable, use is' },
      { id: 'j2-5', question: 'He ____ English very well.', questionZh: '他英语说得____。', options: ['speaks', 'speak', 'speaking', 'spoken'], correctAnswer: 0, explanation: 'Speaks is third person singular' },
      { id: 'j2-6', question: 'The book ____ on the table.', questionZh: '书在桌子上。', options: ['is', 'are', 'am', 'be'], correctAnswer: 0, explanation: 'Book is singular, use is' },
      { id: 'j2-7', question: 'I would like ____ to the party.', questionZh: '我想____聚会。', options: ['go', 'to go', 'going', 'goes'], correctAnswer: 1, explanation: 'Would like + to-infinitive' },
      { id: 'j2-8', question: 'She is ____ than her sister.', questionZh: '她比她姐姐____。', options: ['tall', 'taller', 'tallest', 'more tall'], correctAnswer: 1, explanation: 'Comparative form is taller' },
      { id: 'j2-9', question: '____ you please pass me the salt?', questionZh: '请你把盐递给我好吗？', options: ['Could', 'Can', 'May', 'Would'], correctAnswer: 0, explanation: 'Could is more polite' },
      { id: 'j2-10', question: 'I have ____ friends than you.', questionZh: '我的朋友比你____。', options: ['many', 'more', 'most', 'much'], correctAnswer: 1, explanation: 'More is comparative' },
      { id: 'j2-11', question: 'He is the ____ student in our class.', questionZh: '他是我们班最____的学生。', options: ['good', 'better', 'best', 'gooder'], correctAnswer: 2, explanation: 'Superlative is best' },
      { id: 'j2-12', question: 'She ____ her mother very much.', questionZh: '她____她妈妈很多。', options: ['miss', 'misses', 'missing', 'missed'], correctAnswer: 1, explanation: 'Third person singular adds s' },
      { id: 'j2-13', question: 'Let us ____ a break.', questionZh: '让我们____休息一下吧。', options: ['have', 'to have', 'having', 'has'], correctAnswer: 0, explanation: 'Let + base form of verb' },
      { id: 'j2-14', question: 'I need ____ help.', questionZh: '我需要____帮助。', options: ['any', 'some', 'much', 'few'], correctAnswer: 1, explanation: 'Some is used in offers' },
      { id: 'j2-15', question: 'The weather is getting ____.', questionZh: '天气变得越来越____。', options: ['bad', 'worse', 'worst', 'badly'], correctAnswer: 1, explanation: 'Getting worse is the expression' },
      { id: 'j2-16', question: 'I prefer tea ____ coffee.', questionZh: '我更喜欢茶____咖啡。', options: ['than', 'to', 'then', 'that'], correctAnswer: 1, explanation: 'Prefer + to is correct' },
      { id: 'j2-17', question: 'She is interested ____ learning English.', questionZh: '她对学习英语感____。', options: ['in', 'on', 'at', 'to'], correctAnswer: 0, explanation: 'Interested in is correct' },
      { id: 'j2-18', question: 'The sun rises ____ the east.', questionZh: '太阳从____升起。', options: ['in', 'on', 'at', 'from'], correctAnswer: 0, explanation: 'In the east is correct' },
      { id: 'j2-19', question: 'I look forward to ____ you soon.', questionZh: '我期待____你很快见面。', options: ['see', 'to see', 'seeing', 'seen'], correctAnswer: 2, explanation: 'Look forward to + gerund' },
      { id: 'j2-20', question: 'It takes me an hour ____ to work.', questionZh: '我上班需要____一个小时。', options: ['go', 'to go', 'going', 'goes'], correctAnswer: 1, explanation: 'It takes + time + to-infinitive' },
      { id: 'j2-21', question: 'The news made her ____ happy.', questionZh: '这个消息让她____开心。', options: ['feel', 'feels', 'feeling', 'felt'], correctAnswer: 0, explanation: 'Make + object + base form' },
      { id: 'j2-22', question: 'I suggest we ____ out tonight.', questionZh: '我建议我们今晚____出去。', options: ['go', 'to go', 'going', 'goes'], correctAnswer: 0, explanation: 'Suggest + base form' },
      { id: 'j2-23', question: 'She is good at ____.', questionZh: '她擅长____。', options: ['swim', 'swims', 'swimming', 'swam'], correctAnswer: 2, explanation: 'Good at + gerund' },
      { id: 'j2-24', question: 'He insisted on ____ the truth.', questionZh: '他坚持____真相。', options: ['tell', 'tells', 'telling', 'told'], correctAnswer: 2, explanation: 'Insist on + gerund' },
      { id: 'j2-25', question: 'I am used to ____ early.', questionZh: '我习惯____早起。', options: ['get', 'gets', 'getting', 'got'], correctAnswer: 2, explanation: 'Be used to + gerund' },
      { id: 'j2-26', question: 'Would you mind ____ the window?', questionZh: '你____开窗介意吗？', options: ['open', 'to open', 'opening', 'opened'], correctAnswer: 2, explanation: 'Mind + gerund' },
      { id: 'j2-27', question: 'The soup needs more ____.', questionZh: '汤需要再放点____。', options: ['salt', 'salty', 'salter', 'salting'], correctAnswer: 0, explanation: 'More + uncountable noun' },
      { id: 'j2-28', question: 'I enjoy ____ with my friends.', questionZh: '我喜欢____我的朋友们。', options: ['spend', 'spending', 'spent', 'spends'], correctAnswer: 1, explanation: 'Enjoy + gerund' },
      { id: 'j2-29', question: 'She practices ____ piano every day.', questionZh: '她每天练习____钢琴。', options: ['play', 'playing', 'played', 'plays'], correctAnswer: 1, explanation: 'Practice + gerund' },
      { id: 'j2-30', question: 'It is important ____ English well.', questionZh: '学好英语很____。', options: ['learn', 'to learn', 'learning', 'learns'], correctAnswer: 1, explanation: 'It is important + to-infinitive' },
    ],
  },
  {
    id: 'junior-3',
    title: 'Junior High English Test 3',
    titleZh: '初中英语测试卷3（含阅读理解+填空）',
    level: 'junior',
    levelName: '初中',
    questions: [
      // 阅读理解
      { id: 'j3-passage-1-p', question: 'Last Sunday, my family went to the park. The weather was sunny and warm. We took some food and drinks with us. My father played football with my brother. My mother and I flew a kite. We had a picnic lunch at noon. In the afternoon, we walked around the lake. We saw many ducks on the water. It was a wonderful day. We all felt very happy.', questionZh: '阅读短文，回答问题', options: [], correctAnswer: 0, explanation: '' },
      { id: 'j3-passage-1-q1', question: 'What did the writer\'s father do?', questionZh: '作者的爸爸做了什么？', options: ['Played football', 'Flew a kite', 'Had a picnic', 'Walked around the lake'], correctAnswer: 0, explanation: '短文说：My father played football with my brother.' },
      { id: 'j3-passage-1-q2', question: 'How was the weather?', questionZh: '天气怎么样？', options: ['Rainy and cold', 'Sunny and warm', 'Windy', 'Cloudy'], correctAnswer: 1, explanation: '短文说：The weather was sunny and warm.' },
      { id: 'j3-passage-1-q3', question: 'What did the writer and their mother do?', questionZh: '作者和妈妈做了什么？', options: ['Played football', 'Flew a kite', 'Had a picnic', 'Saw ducks'], correctAnswer: 1, explanation: '短文说：My mother and I flew a kite.' },
      { id: 'j3-passage-1-q4', question: 'Where did they have lunch?', questionZh: '他们在哪儿吃的午饭？', options: ['At home', 'In the park', 'At a restaurant', 'By the lake'], correctAnswer: 1, explanation: '短文说：We had a picnic lunch at noon.' },
      // 填空题
      { id: 'j3-fill-1', question: 'My sister is good ____ English.', questionZh: '我妹妹擅长英语。', options: ['in', 'at', 'on', 'with'], correctAnswer: 1, explanation: 'Good at is the correct collocation' },
      { id: 'j3-fill-2', question: 'I look forward ____ hearing from you.', questionZh: '我期待收到你的来信。', options: ['to', 'in', 'at', 'on'], correctAnswer: 0, explanation: 'Look forward to + gerund' },
      { id: 'j3-fill-3', question: 'It takes me half an hour ____ to school every day.', questionZh: '我每天上学需要半小时。', options: ['go', 'to go', 'going', 'went'], correctAnswer: 1, explanation: 'It takes + time + to-infinitive' },
      { id: 'j3-fill-4', question: 'She is interested ____ learning French.', questionZh: '她对学习法语感兴趣。', options: ['in', 'on', 'at', 'to'], correctAnswer: 0, explanation: 'Interested in is correct' },
      { id: 'j3-fill-5', question: 'The book is worth ____ again.', questionZh: '这本书值得再看一遍。', options: ['reading', 'to read', 'read', 'reads'], correctAnswer: 0, explanation: 'Worth + gerund' },
      // 常规题
      { id: 'j3-1', question: 'What is the past tense of "write"?', questionZh: '"write"的过去式是什么？', options: ['Write', 'Writes', 'Wrote', 'Written'], correctAnswer: 2, explanation: 'Wrote is the past tense of write' },
      { id: 'j3-2', question: 'She has ____ finished her homework.', questionZh: '她已经____作业了。', options: ['yet', 'already', 'still', 'ever'], correctAnswer: 1, explanation: 'Already is used in present perfect' },
      { id: 'j3-3', question: 'If I ____ you, I would accept the offer.', questionZh: '如果我是你，我会接受这个提议。', options: ['am', 'was', 'were', 'are'], correctAnswer: 2, explanation: 'Subjunctive mood uses were' },
      { id: 'j3-4', question: 'The house ____ last year.', questionZh: '这房子是去年____。', options: ['built', 'was built', 'is built', 'builds'], correctAnswer: 1, explanation: 'Passive voice is required' },
      { id: 'j3-5', question: 'I would appreciate ____ if you could help me.', questionZh: '如果您能帮助我，我将非常____。', options: ['that', 'this', 'it', 'them'], correctAnswer: 2, explanation: 'Appreciate + it' },
      { id: 'j3-6', question: 'Neither Tom nor his friends ____ there.', questionZh: 'Tom和他的朋友们都不在那儿。', options: ['is', 'are', 'was', 'were'], correctAnswer: 1, explanation: 'Nor agrees with friends (are)' },
      { id: 'j3-7', question: 'He behaved as if he ____ the owner.', questionZh: '他表现得好像他是主人似的。', options: ['is', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Subjunctive with as if uses were' },
      { id: 'j3-8', question: 'The baby kept ____ all night.', questionZh: '婴儿一直哭闹了一整夜。', options: ['cry', 'to cry', 'crying', 'cried'], correctAnswer: 2, explanation: 'Keep + gerund' },
      { id: 'j3-9', question: 'I suggest we ____ the meeting tomorrow.', questionZh: '我建议我们____明天的会议。', options: ['postpone', 'to postpone', 'postponing', 'postponed'], correctAnswer: 0, explanation: 'Suggest + base form' },
      { id: 'j3-10', question: '____ the rain, we went out.', questionZh: '尽管下雨，我们还是出去了。', options: ['Despite', 'Although', 'Because', 'Since'], correctAnswer: 1, explanation: 'Although + clause' },
    ],
  },

  // ========== 高中试卷 ==========
  {
    id: 'senior-1',
    title: 'Senior High English Test 1',
    titleZh: '高中英语测试卷1',
    level: 'senior',
    levelName: '高中',
    questions: [
      { id: 's1-1', question: 'Had I known the truth, I ____ him the secret.', questionZh: '如果我知道真相，我就____他这个秘密了。', options: ['would not tell', 'would not have told', 'had not told', 'would tell'], correctAnswer: 1, explanation: 'Past unreal conditional uses would have done' },
      { id: 's1-2', question: 'It is essential that every student ____ the exam.', questionZh: '每个学生都____参加考试是必要的。', options: ['takes', 'take', 'took', 'taking'], correctAnswer: 1, explanation: 'Subjunctive uses base form' },
      { id: 's1-3', question: 'No sooner ____ arrived than it started to rain.', questionZh: '他刚____就下雨了。', options: ['had he', 'he had', 'has he', 'he has'], correctAnswer: 0, explanation: 'No sooner goes with had' },
      { id: 's1-4', question: '____ hard you try, you cannot change the fact.', questionZh: '无论你多____努力，你都无法改变这个事实。', options: ['however', 'whatever', 'whenever', 'wherever'], correctAnswer: 0, explanation: 'However + adjective is correct' },
      { id: 's1-5', question: 'The man ____ is my teacher.', questionZh: '____的那个人是我的老师。', options: ['whom you talked', 'who you talked to', 'to whom you talked', 'you talked to'], correctAnswer: 2, explanation: 'Formal relative clause structure' },
      { id: 's1-6', question: 'I would have called you, but I ____ your number.', questionZh: '我本来会给你打电话的，但我____你的号码。', options: ['did not have', 'had not', 'do not have', 'have not had'], correctAnswer: 0, explanation: 'Simple past in but clause' },
      { id: 's1-7', question: 'It is high time we ____ something for the environment.', questionZh: '是我们该为环境____点什么的时候了。', options: ['do', 'did', 'doing', 'done'], correctAnswer: 1, explanation: 'Past subjunctive in it is time' },
      { id: 's1-8', question: '____ for the job, you would get it.', questionZh: '____申请这份工作，你就会得到它。', options: ['Apply', 'Applying', 'If you apply', 'You apply'], correctAnswer: 2, explanation: 'Conditional sentence structure' },
      { id: 's1-9', question: 'She acts as if she ____ the owner of the company.', questionZh: '她表现得好像她____公司老板似的。', options: ['is', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Subjunctive with as if' },
      { id: 's1-10', question: '____ he had studied harder, he would have passed.', questionZh: '如果他学习更努力些，他就会____。', options: ['Had', 'If', 'Would', 'Could'], correctAnswer: 0, explanation: 'Inversion after if' },
      { id: 's1-11', question: 'The book is such ____ interesting story.', questionZh: '这本书是一个如此____的故事。', options: ['an', 'a', 'the', 'some'], correctAnswer: 1, explanation: 'Such + a + adjective + noun' },
      { id: 's1-12', question: 'I would rather you ____ tomorrow.', questionZh: '我宁愿你明天____。', options: ['come', 'came', 'coming', 'to come'], correctAnswer: 1, explanation: 'Would rather + past subjunctive' },
      { id: 's1-13', question: 'But for your help, I ____ the exam.', questionZh: '要不是你帮忙，我就____通过考试了。', options: ['would fail', 'would have failed', 'had failed', 'failed'], correctAnswer: 1, explanation: 'But for means if it were not for' },
      { id: 's1-14', question: '____ what you have learned.', questionZh: '运用你所学的。', options: ['Make use of', 'Make the use of', 'Making use of', 'Made use of'], correctAnswer: 0, explanation: 'Imperative form' },
      { id: 's1-15', question: 'It is imperative that everyone ____ on time.', questionZh: '每个人____准时是必要的。', options: ['arrive', 'arrives', 'arrived', 'arriving'], correctAnswer: 0, explanation: 'Subjunctive uses base form' },
      { id: 's1-16', question: 'Only in this way ____ solve this problem.', questionZh: '只有用这种方法，我们才能____这个问题。', options: ['can we', 'we can', 'we could', 'could we'], correctAnswer: 0, explanation: 'Inversion with only' },
      { id: 's1-17', question: 'She insisted that he ____ the meeting.', questionZh: '她坚持要他____会议。', options: ['attend', 'attends', 'attending', 'attended'], correctAnswer: 0, explanation: 'Insist takes subjunctive' },
      { id: 's1-18', question: 'The news came ____ he had left.', questionZh: '消息传来，他____离开了。', options: ['that', 'which', 'what', 'when'], correctAnswer: 0, explanation: 'Appositive clause with that' },
      { id: 's1-19', question: 'I have no idea ____ to do next.', questionZh: '我不知道下一步____做什么。', options: ['how', 'what', 'which', 'when'], correctAnswer: 1, explanation: 'What to do is correct' },
      { id: 's1-20', question: 'He is not the man ____ he used to be.', questionZh: '他不是____的那个人了。', options: ['who', 'whom', 'what', 'that'], correctAnswer: 2, explanation: 'What he used to be' },
      { id: 's1-21', question: '____ the situation is, we must stay calm.', questionZh: '无论____情况，我们都必须保持冷静。', options: ['what', 'whatever', 'however', 'how'], correctAnswer: 1, explanation: 'Whatever + noun' },
      { id: 's1-22', question: 'The reason ____ he was late was that he missed the bus.', questionZh: '他迟到的____是他错过了公交车。', options: ['that', 'why', 'because', 'for'], correctAnswer: 1, explanation: 'The reason ... is that' },
      { id: 's1-23', question: 'It is high time we ____ our habits.', questionZh: '是我们该改变____习惯了。', options: ['change', 'to change', 'changing', 'changed'], correctAnswer: 0, explanation: 'It is high time + base form' },
      { id: 's1-24', question: 'I would have succeeded, but I ____ try hard enough.', questionZh: '我本来会成功的，但我____不够努力。', options: ['did not', 'do not', 'had not', 'would not'], correctAnswer: 0, explanation: 'Simple past in but clause' },
      { id: 's1-25', question: 'Whatever you do, ____ your best.', questionZh: '无论你做什么，____尽最大努力。', options: ['do', 'to do', 'doing', 'done'], correctAnswer: 0, explanation: 'Imperative' },
      { id: 's1-26', question: 'The professor gave a lecture ____ the students could understand.', questionZh: '教授做了演讲，____学生们能听懂。', options: ['so that', 'because', 'although', 'unless'], correctAnswer: 0, explanation: 'So that + can/could' },
      { id: 's1-27', question: 'He is the only person ____ I trust.', questionZh: '他是我____的唯一一个人。', options: ['who', 'whom', 'that', 'which'], correctAnswer: 2, explanation: 'Only + that' },
      { id: 's1-28', question: 'Not until midnight ____ that he had made a mistake.', questionZh: '直到午夜他才____他犯了错误。', options: ['did he realize', 'he realized', 'realized he', 'he did realize'], correctAnswer: 0, explanation: 'Inversion with not until' },
      { id: 's1-29', question: '____ he studied, he still failed the exam.', questionZh: '虽然他学习很努力，但他仍然____考试不及格。', options: ['Although', 'Because', 'Unless', 'Whether'], correctAnswer: 0, explanation: 'Although + clause' },
      { id: 's1-30', question: 'It is suggested that the work ____ immediately.', questionZh: '有人建议工作应该____立即完成。', options: ['finish', 'to finish', 'be finished', 'finishing'], correctAnswer: 2, explanation: 'Passive infinitive after suggest' },
    ],
  },
  {
    id: 'senior-2',
    title: 'Senior High English Test 2',
    titleZh: '高中英语测试卷2',
    level: 'senior',
    levelName: '高中',
    questions: [
      { id: 's2-1', question: '____ is known to all, practice makes perfect.', questionZh: '众所周知，熟能生巧。', options: ['What', 'It', 'As', 'That'], correctAnswer: 2, explanation: 'As is known to all' },
      { id: 's2-2', question: 'I would appreciate ____ if you could reply soon.', questionZh: '如果您能尽快回复，我将____。', options: ['that', 'this', 'it', 'them'], correctAnswer: 2, explanation: 'Appreciate + it' },
      { id: 's2-3', question: 'He made a mistake, but then he corrected it ____.', questionZh: '他犯了错，但随后他____纠正了它。', options: ['immediately', 'quickly', 'hurriedly', 'promptly'], correctAnswer: 0, explanation: 'Immediately shows time relationship' },
      { id: 's2-4', question: 'The question is ____ we can finish the work on time.', questionZh: '问题是我们能否____及时完成工作。', options: ['that', 'whether', 'if', 'what'], correctAnswer: 1, explanation: 'Whether introduces indirect question' },
      { id: 's2-5', question: 'It is vital that everyone ____ part in the activity.', questionZh: '每个人都____参加活动是至关重要的。', options: ['take', 'takes', 'took', 'taking'], correctAnswer: 0, explanation: 'Subjunctive with vital' },
      { id: 's2-6', question: 'The old man lives alone ____ he has children.', questionZh: '这个老人独自生活，____他有孩子。', options: ['but', 'although', 'unless', 'while'], correctAnswer: 1, explanation: 'Although introduces contrast' },
      { id: 's2-7', question: 'He did not go to school ____ he was ill.', questionZh: '他没去学校，____他生病了。', options: ['because', 'because of', 'due to', 'for'], correctAnswer: 0, explanation: 'Because + clause' },
      { id: 's2-8', question: 'She acts as if she ____ the boss.', questionZh: '她表现得好像她____老板。', options: ['is', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Subjunctive with as if' },
      { id: 's2-9', question: 'The book is worth ____ again.', questionZh: '这本书值得____再看一遍。', options: ['reading', 'to read', 'read', 'reads'], correctAnswer: 0, explanation: 'Worth + gerund' },
      { id: 's2-10', question: 'I have no objection ____ the plan.', questionZh: '我不反对这个____计划。', options: ['to implement', 'implementing', 'to implementing', 'implement'], correctAnswer: 1, explanation: 'Objection to + gerund' },
      { id: 's2-11', question: 'It is time we ____ home.', questionZh: '是我们该____家了。', options: ['leave', 'left', 'leaving', 'to leave'], correctAnswer: 0, explanation: 'It is time + base form' },
      { id: 's2-12', question: 'Had I enough money, I ____ a car.', questionZh: '如果我有足够的钱，我就____一辆车。', options: ['would buy', 'will buy', 'bought', 'buy'], correctAnswer: 0, explanation: 'Subjunctive with would' },
      { id: 's2-13', question: 'The reason ____ I came late is that I missed the bus.', questionZh: '我来晚的____是我错过了公交车。', options: ['that', 'why', 'because', 'for'], correctAnswer: 1, explanation: 'The reason ... is why' },
      { id: 's2-14', question: 'I will call you as soon as I ____ home.', questionZh: '我一____家就给你打电话。', options: ['get', 'will get', 'got', 'getting'], correctAnswer: 0, explanation: 'As soon as with present tense' },
      { id: 's2-15', question: 'He talks as if he ____ everything.', questionZh: '他说话的样子好像他____一切。', options: ['knows', 'knew', 'knowing', 'known'], correctAnswer: 1, explanation: 'As if + past subjunctive' },
      { id: 's2-16', question: 'But for the rain, we ____ the match.', questionZh: '如果不下雨，我们____比赛。', options: ['would win', 'would have won', 'won', 'win'], correctAnswer: 1, explanation: 'But for means if it were not for' },
      { id: 's2-17', question: 'The manager suggested ____ a meeting.', questionZh: '经理建议____会议。', options: ['hold', 'to hold', 'holding', 'held'], correctAnswer: 2, explanation: 'Suggest + gerund' },
      { id: 's2-18', question: 'He is the only person ____ can help you.', questionZh: '他是唯一能____帮助你的人。', options: ['who', 'whom', 'which', 'that'], correctAnswer: 0, explanation: 'Who after only' },
      { id: 's2-19', question: '____ you work hard, you will succeed.', questionZh: '如果你努力工作，你就会____。', options: ['If', 'Unless', 'Though', 'Whether'], correctAnswer: 0, explanation: 'If introduces condition' },
      { id: 's2-20', question: 'No matter what he says, do not believe him.', questionZh: '无论他说什么，都不要相信他。', options: ['Whatever', 'However', 'Whenever', 'Wherever'], correctAnswer: 0, explanation: 'Whatever means no matter what' },
      { id: 's2-21', question: 'The girl ____ the piano is my sister.', questionZh: '____钢琴的那个女孩是我妹妹。', options: ['playing', 'plays', 'to play', 'played'], correctAnswer: 0, explanation: 'Present participle as adjective' },
      { id: 's2-22', question: 'It is necessary that everyone ____ the rules.', questionZh: '每个人都____规则是必要的。', options: ['follow', 'follows', 'following', 'followed'], correctAnswer: 0, explanation: 'Subjunctive with necessary' },
      { id: 's2-23', question: 'He was about to leave ____ the phone rang.', questionZh: '他刚要离开____电话响了。', options: ['when', 'while', 'as', 'after'], correctAnswer: 0, explanation: 'Be about to ... when' },
      { id: 's2-24', question: '____ more time, I could have finished the work.', questionZh: '如果再有更多时间，我就能____完成工作了。', options: ['Had', 'Have', 'Having', 'If had'], correctAnswer: 0, explanation: 'Inversion with had' },
      { id: 's2-25', question: 'I would rather you ____ the truth.', questionZh: '我宁愿你____真相。', options: ['tell', 'told', 'telling', 'to tell'], correctAnswer: 1, explanation: 'Would rather + past subjunctive' },
      { id: 's2-26', question: 'He speaks English as fluently as if he ____ American.', questionZh: '他说英语如此流利，就像他____美国人似的。', options: ['is', 'was', 'were', 'are'], correctAnswer: 2, explanation: 'Subjunctive with as if' },
      { id: 's2-27', question: 'It is urgent that the patient ____ to hospital.', questionZh: '紧急情况下，病人必须____医院。', options: ['send', 'sends', 'sent', 'sending'], correctAnswer: 0, explanation: 'Subjunctive with urgent' },
      { id: 's2-28', question: 'The book is said ____ into many languages.', questionZh: '据说这本书被翻译成多种语言。', options: ['to translate', 'to be translated', 'to translating', 'to be translating'], correctAnswer: 1, explanation: 'Passive infinitive' },
      { id: 's2-29', question: 'Only when you grow up ____ the truth.', questionZh: '只有当你长大后，你才能____真相。', options: ['you will know', 'will you know', 'you know', 'know you'], correctAnswer: 1, explanation: 'Inversion with only' },
      { id: 's2-30', question: 'It is desired that we ____ everything ready.', questionZh: '希望我们把一切____准备好。', options: ['get', 'gets', 'getting', 'got'], correctAnswer: 0, explanation: 'Subjunctive with desired' },
    ],
  },
  {
    id: 'senior-3',
    title: 'Senior High English Test 3',
    titleZh: '高中英语测试卷3（含阅读理解）',
    level: 'senior',
    levelName: '高中',
    questions: [
      // 阅读理解
      { id: 's3-passage-1-p', question: 'Climate change is one of the most serious challenges facing our planet today. Global temperatures have been rising steadily over the past century. This warming trend has led to many problems, including melting ice caps, rising sea levels, and extreme weather events. Scientists agree that human activities are the main cause of this problem. The burning of fossil fuels releases carbon dioxide into the atmosphere, which traps heat and causes the greenhouse effect. To address this issue, many countries are working together to reduce carbon emissions. Some are investing in renewable energy sources such as solar and wind power. Others are developing new technologies to capture and store carbon. However, much more needs to be done if we want to protect our environment for future generations.', questionZh: '阅读短文，回答问题', options: [], correctAnswer: 0, explanation: '' },
      { id: 's3-passage-1-q1', question: 'What is the main cause of climate change according to scientists?', questionZh: '根据科学家所说，气候变化的主要原因是什么？', options: ['Natural disasters', 'Human activities', 'Solar activity', 'Ocean currents'], correctAnswer: 1, explanation: '短文明确说：human activities are the main cause' },
      { id: 's3-passage-1-q2', question: 'What does burning fossil fuels release?', questionZh: '燃烧化石燃料释放什么？', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Helium'], correctAnswer: 2, explanation: '短文说：The burning of fossil fuels releases carbon dioxide' },
      { id: 's3-passage-1-q3', question: 'Which is NOT mentioned as a result of global warming?', questionZh: '以下哪项没有在文中提及？', options: ['Melting ice caps', 'Rising sea levels', 'Earthquakes', 'Extreme weather'], correctAnswer: 2, explanation: '短文提到冰帽融化、海平面上升和极端天气，没有提到地震' },
      { id: 's3-passage-1-q4', question: 'What is one solution mentioned in the passage?', questionZh: '文中提到的一个解决方案是什么？', options: ['Building more factories', 'Investing in renewable energy', 'Using more coal', 'Cutting down forests'], correctAnswer: 1, explanation: '短文提到：Some are investing in renewable energy sources such as solar and wind power' },
      // 填空题
      { id: 's3-fill-1', question: 'The increase in demand has resulted ____ a rise in price.', questionZh: '需求的增加导致价格上涨____。', options: ['from', 'in', 'with', 'on'], correctAnswer: 1, explanation: 'Result in means cause' },
      { id: 's3-fill-2', question: 'I am looking forward ____ hearing from you.', questionZh: '我期待收到你的来信。', options: ['to', 'in', 'at', 'on'], correctAnswer: 0, explanation: 'Look forward to + gerund' },
      { id: 's3-fill-3', question: 'She lost herself ____ the beauty of the sunset.', questionZh: '她沉浸____日落的美丽中。', options: ['in', 'to', 'with', 'at'], correctAnswer: 0, explanation: 'Lost in means immersed in' },
      { id: 's3-fill-4', question: 'The new policy will have a significant impact ____ the economy.', questionZh: '新政策将对经济产生重大____。', options: ['on', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Impact on is correct' },
      { id: 's3-fill-5', question: 'He was determined to succeed ____ all odds.', questionZh: '他决心____一切困难取得成功。', options: ['against', 'despite', 'though', 'although'], correctAnswer: 0, explanation: 'Against all odds means despite difficulties' },
      // 常规题
      { id: 's3-1', question: 'Had I known about the traffic, I ____ earlier.', questionZh: '如果我知道交通情况，我就____得早一点。', options: ['would leave', 'would have left', 'had left', 'left'], correctAnswer: 1, explanation: 'Past unreal conditional with would have done' },
      { id: 's3-2', question: 'It is essential that everyone ____ part in the competition.', questionZh: '每个人都____参加比赛是必要的。', options: ['take', 'takes', 'taking', 'took'], correctAnswer: 0, explanation: 'Subjunctive with essential uses base form' },
      { id: 's3-3', question: '____ what he says, I do not believe him.', questionZh: '无论他说什么，我都不相信他。', options: ['Whatever', 'However', 'Whenever', 'Wherever'], correctAnswer: 0, explanation: 'Whatever + clause' },
      { id: 's3-4', question: 'Only then ____ the importance of education.', questionZh: '只有那时她才____教育的重要性。', options: ['did she realize', 'she realized', 'she realizes', 'does she realize'], correctAnswer: 0, explanation: 'Inversion with only' },
      { id: 's3-5', question: 'I would rather you ____ the meeting tomorrow.', questionZh: '我宁愿你____明天的会议。', options: ['postpone', 'postponed', 'postponing', 'to postpone'], correctAnswer: 1, explanation: 'Would rather + past subjunctive' },
      { id: 's3-6', question: 'The book is said ____ into many languages.', questionZh: '据说这本书____翻译成多种语言。', options: ['to translate', 'to be translated', 'translating', 'to translate'], correctAnswer: 1, explanation: 'Passive infinitive: said to be translated' },
      { id: 's3-7', question: 'He behaved as if he ____ the whole thing.', questionZh: '他的行为就好像他____整件事。', options: ['knows', 'knew', 'knowing', 'known'], correctAnswer: 1, explanation: 'As if + past subjunctive' },
      { id: 's3-8', question: 'It is high time we ____ action.', questionZh: '是我们该采取____行动的时候了。', options: ['take', 'took', 'taking', 'to take'], correctAnswer: 0, explanation: 'It is high time + base form' },
      { id: 's3-9', question: 'Not until I graduated ____ how important it was.', questionZh: '直到我毕业我才____它有多重要。', options: ['I realized', 'did I realize', 'I realize', 'do I realize'], correctAnswer: 1, explanation: 'Inversion with not until' },
      { id: 's3-10', question: 'She insists that he ____ the appointment.', questionZh: '她坚持要他____预约。', options: ['keep', 'keeps', 'keeping', 'kept'], correctAnswer: 0, explanation: 'Insist takes subjunctive (base form)' },
    ],
  },

  // ========== 大学试卷 ==========
  {
    id: 'university-1',
    title: 'College English Test 1',
    titleZh: '大学英语测试卷1',
    level: 'university',
    levelName: '大学',
    questions: [
      { id: 'u1-1', question: 'The increase in demand has resulted ____ a rise in price.', questionZh: '需求的增加导致价格上涨____。', options: ['from', 'in', 'with', 'on'], correctAnswer: 1, explanation: 'Result in means cause' },
      { id: 'u1-2', question: 'I am looking forward ____ you at the conference.', questionZh: '我期待在会议上____你。', options: ['meet', 'meeting', 'to meet', 'to meeting'], correctAnswer: 2, explanation: 'Look forward to + infinitive' },
      { id: 'u1-3', question: 'The committee has approved the proposal ____ objection.', questionZh: '委员会批准了提案，没有____反对意见。', options: ['with', 'without', 'from', 'to'], correctAnswer: 1, explanation: 'Without + noun' },
      { id: 'u1-4', question: 'She lost herself ____ the beauty of the sunset.', questionZh: '她沉浸____日落的美丽中。', options: ['in', 'to', 'with', 'at'], correctAnswer: 0, explanation: 'Lost in means immersed in' },
      { id: 'u1-5', question: 'The new policy will have a significant impact ____ the economy.', questionZh: '新政策将对经济产生重大____。', options: ['on', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Impact on is correct' },
      { id: 'u1-6', question: 'He was determined to succeed ____ all odds.', questionZh: '他决心____一切困难取得成功。', options: ['against', 'despite', 'though', 'although'], correctAnswer: 0, explanation: 'Against all odds means despite difficulties' },
      { id: 'u1-7', question: 'The scientist devoted her life ____ finding a cure.', questionZh: '这位科学家献身于____治愈方法。', options: ['to finding', 'find', 'finding', 'to find'], correctAnswer: 0, explanation: 'Devote to + gerund' },
      { id: 'u1-8', question: 'The company is seeking ways to cut ____ costs.', questionZh: '公司正在寻找方法____成本。', options: ['down', 'off', 'back', 'out'], correctAnswer: 0, explanation: 'Cut down means reduce' },
      { id: 'u1-9', question: 'Her success is attributable ____ her hard work.', questionZh: '她的成功归____她的努力工作。', options: ['to', 'for', 'with', 'by'], correctAnswer: 0, explanation: 'Attributable to means due to' },
      { id: 'u1-10', question: 'I am not accustomed ____ such treatment.', questionZh: '我不习惯____这种待遇。', options: ['to receive', 'to receiving', 'receiving', 'receive'], correctAnswer: 1, explanation: 'Accustomed to + gerund' },
      { id: 'u1-11', question: 'The project is far ____ completion.', questionZh: '这个项目离完成还____。', options: ['from', 'to', 'at', 'in'], correctAnswer: 0, explanation: 'Far from means not at all' },
      { id: 'u1-12', question: 'His behavior is indicative ____ his guilt.', questionZh: '他的行为____他的内疚。', options: ['of', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Indicative of shows' },
      { id: 'u1-13', question: 'The new law will come ____ effect next month.', questionZh: '新法律将于下月____生效。', options: ['into', 'to', 'on', 'from'], correctAnswer: 0, explanation: 'Come into effect' },
      { id: 'u1-14', question: 'She was not aware of the consequences ____ her decision.', questionZh: '她没有意识到她决定的____。', options: ['of', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Consequences of decision' },
      { id: 'u1-15', question: 'The conference provides an opportunity ____ networking.', questionZh: '会议提供____网络的机会。', options: ['to', 'for', 'in', 'with'], correctAnswer: 1, explanation: 'Opportunity for' },
      { id: 'u1-16', question: 'His explanation left much ____ desired.', questionZh: '他的解释还有很多____。', options: ['to be desired', 'to desire', 'desired', 'desiring'], correctAnswer: 0, explanation: 'Left much to be desired' },
      { id: 'u1-17', question: 'We must adapt ourselves ____ the changing circumstances.', questionZh: '我们必须____不断变化的环境。', options: ['to adapt', 'to adapting', 'adapting', 'adapt'], correctAnswer: 1, explanation: 'Adapt to + gerund' },
      { id: 'u1-18', question: 'The evidence points ____ his guilt.', questionZh: '证据____他的罪行。', options: ['to', 'at', 'on', 'towards'], correctAnswer: 0, explanation: 'Points to means indicates' },
      { id: 'u1-19', question: 'She has a preference ____ classical music.', questionZh: '她更____古典音乐。', options: ['for', 'to', 'in', 'on'], correctAnswer: 0, explanation: 'Preference for' },
      { id: 'u1-20', question: 'The situation calls ____ immediate action.', questionZh: '情况需要____立即采取行动。', options: ['to', 'for', 'on', 'at'], correctAnswer: 1, explanation: 'Call for means require' },
      { id: 'u1-21', question: 'His lecture was far ____ my expectation.', questionZh: '他的演讲与我的期望____。', options: ['beyond', 'from', 'to', 'against'], correctAnswer: 0, explanation: 'Far beyond means much more than' },
      { id: 'u1-22', question: 'The government is responsible ____ maintaining order.', questionZh: '政府有责任____维护秩序。', options: ['for', 'to', 'with', 'at'], correctAnswer: 0, explanation: 'Responsible for' },
      { id: 'u1-23', question: 'She showed great talent ____ languages.', questionZh: '她在语言方面表现出很大的____。', options: ['for', 'in', 'to', 'with'], correctAnswer: 0, explanation: 'Talent for' },
      { id: 'u1-24', question: 'The new system will make up ____ the shortcomings.', questionZh: '新系统将____这些缺点。', options: ['to', 'for', 'of', 'with'], correctAnswer: 1, explanation: 'Make up for means compensate' },
      { id: 'u1-25', question: 'He has a good command ____ English.', questionZh: '他____英语很好。', options: ['of', 'in', 'on', 'at'], correctAnswer: 0, explanation: 'Command of' },
      { id: 'u1-26', question: 'The experiment yielded fruitful results ____.', questionZh: '实验产生了____富有成果的结果。', options: ['as expected', 'expecting', 'to expect', 'expect'], correctAnswer: 0, explanation: 'As expected modifies the whole sentence' },
      { id: 'u1-27', question: 'The book is intended ____ young readers.', questionZh: '这本书是____年轻读者的。', options: ['to', 'for', 'with', 'on'], correctAnswer: 1, explanation: 'Intended for' },
      { id: 'u1-28', question: 'Her voice was not suited ____ public speaking.', questionZh: '她的声音不适合____公共演讲。', options: ['to', 'for', 'in', 'at'], correctAnswer: 1, explanation: 'Suited for' },
      { id: 'u1-29', question: 'The campaign aims to raise awareness ____ environmental protection.', questionZh: '活动旨在提高____环境保护的意识。', options: ['of', 'to', 'for', 'in'], correctAnswer: 0, explanation: 'Awareness of' },
      { id: 'u1-30', question: 'I am grateful ____ your assistance.', questionZh: '我感谢你的____帮助。', options: ['to', 'for', 'with', 'at'], correctAnswer: 1, explanation: 'Grateful for' },
    ],
  },
  {
    id: 'university-2',
    title: 'College English Test 2',
    titleZh: '大学英语测试卷2',
    level: 'university',
    levelName: '大学',
    questions: [
      { id: 'u2-1', question: 'The politician was accused ____ corruption.', questionZh: '这位政治家被____腐败。', options: ['of', 'for', 'with', 'to'], correctAnswer: 0, explanation: 'Accused of' },
      { id: 'u2-2', question: 'His theory is based ____ extensive research.', questionZh: '他的理论____广泛的研究。', options: ['on', 'in', 'at', 'to'], correctAnswer: 0, explanation: 'Based on' },
      { id: 'u2-3', question: 'We should take advantage ____ this opportunity.', questionZh: '我们应该____这个机会。', options: ['of', 'from', 'to', 'for'], correctAnswer: 0, explanation: 'Take advantage of' },
      { id: 'u2-4', question: 'The population is increasing ____.', questionZh: '人口正在迅速____。', options: ['rapidly', 'rapid', 'to rapidly', 'rapidlier'], correctAnswer: 0, explanation: 'Adverb modifies verb' },
      { id: 'u2-5', question: 'She has a strong interest ____ science.', questionZh: '她对科学有强烈的____。', options: ['in', 'on', 'at', 'to'], correctAnswer: 0, explanation: 'Interest in' },
      { id: 'u2-6', question: 'The meeting was put ____ until next week.', questionZh: '会议被____到下周。', options: ['off', 'up', 'down', 'away'], correctAnswer: 0, explanation: 'Put off means postpone' },
      { id: 'u2-7', question: 'His health is getting worse instead of ____.', questionZh: '他的健康越来越差，而不是____。', options: ['better', 'well', 'improving', 'improved'], correctAnswer: 0, explanation: 'Instead of + noun/gerund' },
      { id: 'u2-8', question: 'The team made ____ to the project.', questionZh: '团队为项目____了贡献。', options: ['contributions', 'contribute', 'contributing', 'contributed'], correctAnswer: 0, explanation: 'Make contributions to' },
      { id: 'u2-9', question: 'She took ____ playing piano when she was young.', questionZh: '她年轻的时候____弹钢琴。', options: ['up', 'in', 'on', 'to'], correctAnswer: 0, explanation: 'Take up means begin to learn' },
      { id: 'u2-10', question: 'The company has decided to cut ____ 100 jobs.', questionZh: '公司决定____100个工作岗位。', options: ['off', 'out', 'down', 'back'], correctAnswer: 2, explanation: 'Cut down means reduce' },
      { id: 'u2-11', question: 'I ran ____ an old friend yesterday.', questionZh: '我昨天____一位老朋友。', options: ['into', 'to', 'across', 'over'], correctAnswer: 0, explanation: 'Run into means meet by chance' },
      { id: 'u2-12', question: 'The teacher pointed ____ the importance of reading.', questionZh: '老师____阅读的重要性。', options: ['at', 'to', 'out', 'up'], correctAnswer: 2, explanation: 'Point out means indicate' },
      { id: 'u2-13', question: 'We need to come up ____ a solution.', questionZh: '我们需要____一个解决方案。', options: ['to', 'up with', 'on', 'in'], correctAnswer: 1, explanation: 'Come up with means think of' },
      { id: 'u2-14', question: 'The situation is getting out of ____.', questionZh: '情况正在失去____。', options: ['hand', 'control', 'place', 'way'], correctAnswer: 0, explanation: 'Out of hand means uncontrollable' },
      { id: 'u2-15', question: 'She fell ____ love with him at first sight.', questionZh: '她对他____了一见钟情。', options: ['in', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Fall in love' },
      { id: 'u2-16', question: 'The car broke ____ on the way home.', questionZh: '在回家的路上，车子____了。', options: ['down', 'up', 'off', 'out'], correctAnswer: 0, explanation: 'Break down means stop working' },
      { id: 'u2-17', question: 'Please fill ____ this form.', questionZh: '请____这张表格。', options: ['in', 'out', 'up', 'down'], correctAnswer: 0, explanation: 'Fill in means complete' },
      { id: 'u2-18', question: 'He made ____ for his mistake.', questionZh: '他____了他的错误。', options: ['up', 'off', 'out', 'away'], correctAnswer: 0, explanation: 'Make up means compensate' },
      { id: 'u2-19', question: 'I am looking ____ to hearing from you.', questionZh: '我____收到你的来信。', options: ['forward', 'out', 'up', 'after'], correctAnswer: 0, explanation: 'Look forward to' },
      { id: 'u2-20', question: 'The meeting was called ____ at short notice.', questionZh: '会议是____紧急通知召开的。', options: ['together', 'off', 'out', 'up'], correctAnswer: 0, explanation: 'Called together means convened' },
      { id: 'u2-21', question: 'She came ____ a lot of money.', questionZh: '她____了很多钱。', options: ['into', 'across', 'upon', 'through'], correctAnswer: 0, explanation: 'Come into means inherit' },
      { id: 'u2-22', question: 'The old building was torn ____ last year.', questionZh: '这栋旧建筑去年被____了。', options: ['down', 'up', 'off', 'away'], correctAnswer: 0, explanation: 'Tear down means demolish' },
      { id: 'u2-23', question: 'We must face ____ the challenge.', questionZh: '我们必须____这个挑战。', options: ['up to', 'up', 'down to', 'out to'], correctAnswer: 0, explanation: 'Face up to means accept' },
      { id: 'u2-24', question: 'He was brought ____ by his grandparents.', questionZh: '他是由祖父母____大的。', options: ['up', 'out', 'in', 'off'], correctAnswer: 0, explanation: 'Bring up means raise' },
      { id: 'u2-25', question: 'The proposal was turned ____.', questionZh: '这个建议被____了。', options: ['down', 'up', 'off', 'away'], correctAnswer: 0, explanation: 'Turn down means reject' },
      { id: 'u2-26', question: 'She set ____ a new company last year.', questionZh: '她去年____了一家新公司。', options: ['up', 'out', 'off', 'down'], correctAnswer: 0, explanation: 'Set up means establish' },
      { id: 'u2-27', question: 'The plan was called ____.', questionZh: '这个计划被____了。', options: ['off', 'up', 'out', 'down'], correctAnswer: 0, explanation: 'Call off means cancel' },
      { id: 'u2-28', question: 'He went back ____ his words.', questionZh: '他____他的话。', options: ['on', 'upon', 'over', 'down'], correctAnswer: 0, explanation: 'Go back on means break promise' },
      { id: 'u2-29', question: 'She caught ____ a cold last week.', questionZh: '她上周____了感冒。', options: ['down with', 'up with', 'off with', 'out with'], correctAnswer: 0, explanation: 'Catch down with means become ill' },
      { id: 'u2-30', question: 'The party was put ____ due to the weather.', questionZh: '由于天气原因，聚会被____了。', options: ['off', 'up', 'down', 'away'], correctAnswer: 0, explanation: 'Put off means postpone' },
    ],
  },
  {
    id: 'university-3',
    title: 'College English Test 3',
    titleZh: '大学英语测试卷3（含阅读理解+完形填空）',
    level: 'university',
    levelName: '大学',
    questions: [
      // 阅读理解
      { id: 'u3-passage-1-p', question: 'Artificial Intelligence (AI) has become one of the most transformative technologies of the 21st century. Its applications range from healthcare to finance, education to transportation. In healthcare, AI algorithms can analyze medical images with remarkable accuracy, helping doctors detect diseases earlier than ever before. In finance, machine learning models predict market trends and detect fraudulent activities. However, the rapid advancement of AI also raises important ethical questions. Concerns about job displacement, privacy, and algorithmic bias have prompted calls for responsible AI development. Governments and organizations worldwide are working to establish regulatory frameworks to ensure that AI benefits humanity while minimizing its potential harms. The future of AI will depend not only on technological innovation but also on our collective ability to govern it wisely.', questionZh: '阅读短文，回答问题', options: [], correctAnswer: 0, explanation: '' },
      { id: 'u3-passage-1-q1', question: 'What is one application of AI in healthcare mentioned in the passage?', questionZh: '文中提到AI在医疗领域的一个应用是什么？', options: ['Diagnosing patients remotely', 'Analyzing medical images', 'Managing hospital staff', 'Conducting surgeries'], correctAnswer: 1, explanation: '短文说：AI algorithms can analyze medical images with remarkable accuracy' },
      { id: 'u3-passage-1-q2', question: 'What does the passage say about AI in finance?', questionZh: '关于AI在金融领域，文章说了什么？', options: ['It has replaced all human workers', 'It predicts market trends and detects fraud', 'It controls interest rates', 'It manages government budgets'], correctAnswer: 1, explanation: '短文说：machine learning models predict market trends and detect fraudulent activities' },
      { id: 'u3-passage-1-q3', question: 'Which is NOT mentioned as a concern about AI?', questionZh: '以下哪项没有在文中提及为AI的担忧？', options: ['Job displacement', 'Privacy', 'Climate change', 'Algorithmic bias'], correctAnswer: 2, explanation: '短文提到工作取代、隐私和算法偏见，没有提到气候变化' },
      { id: 'u3-passage-1-q4', question: 'What does the future of AI depend on according to the passage?', questionZh: '根据文章，AI的未来取决于什么？', options: ['Only on technological innovation', 'Only on government regulations', 'Both technological innovation and wise governance', 'Neither technology nor governance'], correctAnswer: 2, explanation: '短文说：The future of AI will depend not only on technological innovation but also on our collective ability to govern it wisely.' },
      // 完形填空（用选项代替空格）
      { id: 'u3-cloze-1', question: 'The success of any organization depends ____ effective leadership.', questionZh: '任何组织的成功都取决于有效的领导。', options: ['on', 'in', 'at', 'for'], correctAnswer: 0, explanation: 'Depend on is the correct collocation' },
      { id: 'u3-cloze-2', question: 'She is accustomed ____ early mornings.', questionZh: '她习惯早起。', options: ['to getting up', 'getting up', 'to get up', 'get up'], correctAnswer: 0, explanation: 'Accustomed to + gerund' },
      { id: 'u3-cloze-3', question: 'The findings are indicative ____ a growing trend.', questionZh: '这些发现____一种增长趋势。', options: ['of', 'to', 'for', 'with'], correctAnswer: 0, explanation: 'Indicative of is correct' },
      { id: 'u3-cloze-4', question: 'We must come up ____ creative solutions.', questionZh: '我们必须____有创意的解决方案。', options: ['with', 'to', 'on', 'at'], correctAnswer: 0, explanation: 'Come up with means think of' },
      { id: 'u3-cloze-5', question: 'The research is far ____ completion.', questionZh: '研究离完成还____。', options: ['from', 'to', 'at', 'in'], correctAnswer: 0, explanation: 'Far from means not at all' },
      // 常规题
      { id: 'u3-1', question: 'The minister was accused ____ taking bribes.', questionZh: '部长被____受贿。', options: ['of', 'for', 'with', 'to'], correctAnswer: 0, explanation: 'Accused of' },
      { id: 'u3-2', question: 'I would appreciate ____ if you could keep this confidential.', questionZh: '如果您能保密，我将非常____。', options: ['that', 'this', 'it', 'them'], correctAnswer: 2, explanation: 'Appreciate + it + if clause' },
      { id: 'u3-3', question: 'The chairman insisted that the meeting ____ postponed.', questionZh: '主席坚持会议应该____。', options: ['be', 'is', 'was', 'to be'], correctAnswer: 0, explanation: 'Insist takes subjunctive (be)' },
      { id: 'u3-4', question: 'Had I been informed earlier, I would have taken ____.', questionZh: '如果我早点得到通知，我就____采取了行动。', options: ['action', 'an action', 'actions', 'the action'], correctAnswer: 1, explanation: 'Take action / take an action' },
      { id: 'u3-5', question: 'It is imperative that all staff ____ the new policy immediately.', questionZh: '所有员工____立即遵守新政策。', options: ['follow', 'follows', 'following', 'to follow'], correctAnswer: 0, explanation: 'Subjunctive with imperative uses base form' },
      { id: 'u3-6', question: 'The professor\'s lecture fell far ____ my expectations.', questionZh: '教授的讲座与我的期望____。', options: ['below', 'under', 'beneath', 'down'], correctAnswer: 0, explanation: 'Below expectations is the standard collocation' },
      { id: 'u3-7', question: 'Only after the investigation concluded ____ the truth.', questionZh: '只有在调查结束后，____真相。', options: ['did they learn', 'they learned', 'they learn', 'do they learn'], correctAnswer: 0, explanation: 'Inversion with only after' },
      { id: 'u3-8', question: 'The company is committed to ____ sustainable practices.', questionZh: '公司致力于____可持续实践。', options: ['implementing', 'implement', 'implemented', 'implements'], correctAnswer: 0, explanation: 'Committed to + gerund' },
      { id: 'u3-9', question: 'Not only ____ the project, but also overspent the budget.', questionZh: '不仅____了项目，还超支了预算。', options: ['did he abandon', 'he abandoned', 'he does abandon', 'does he abandon'], correctAnswer: 0, explanation: 'Not only at the beginning triggers inversion' },
      { id: 'u3-10', question: 'Whatever ____, we must stay united.', questionZh: '无论发生____，我们必须保持团结。', options: ['happens', 'happened', 'to happen', 'happening'], correctAnswer: 0, explanation: 'Whatever + verb (no tense change)' },
    ],
  },
];

// 新增试卷（从 getExamLevels 移出）
rawExams.push(
  {
    id: 'elementary-4',
    title: 'Elementary English Test 4',
    titleZh: '小学英语测试卷4',
    level: 'elementary',
    levelName: '小学',
    questions: [
      { id: 'e4-1', question: 'What is "鸡蛋" in English?', questionZh: '鸡蛋用英语怎么说？', options: ['Egg', 'Bread', 'Milk', 'Rice'], correctAnswer: 0, explanation: 'Egg means 鸡蛋' },
      { id: 'e4-2', question: 'Which is a number?', questionZh: '哪个是数字？', options: ['Five', 'Red', 'Happy', 'Big'], correctAnswer: 0, explanation: 'Five is a number (五)' },
      { id: 'e4-3', question: 'What is "男孩" in English?', questionZh: '男孩用英语怎么说？', options: ['Boy', 'Girl', 'Man', 'Woman'], correctAnswer: 0, explanation: 'Boy means 男孩' },
      { id: 'e4-4', question: 'Which word means "高"?', questionZh: '哪个单词意思高？', options: ['Short', 'Tall', 'Small', 'Thin'], correctAnswer: 1, explanation: 'Tall means 高' },
      { id: 'e4-5', question: 'What is "日本" in English?', questionZh: '日本用英语怎么说？', options: ['China', 'Japan', 'Korea', 'India'], correctAnswer: 1, explanation: 'Japan means 日本' },
      { id: 'e4-6', question: 'How many colors in a rainbow?', questionZh: '彩虹有几种颜色？', options: ['Five', 'Six', 'Seven', 'Eight'], correctAnswer: 2, explanation: 'Seven colors in a rainbow' },
      { id: 'e4-7', question: 'What is the opposite of "白天"?', questionZh: '白天的反义词是什么？', options: ['Morning', 'Night', 'Evening', 'Afternoon'], correctAnswer: 1, explanation: 'Night is the opposite of day' },
      { id: 'e4-8', question: 'Which is a transport?', questionZh: '哪个是交通工具？', options: ['Train', 'Apple', 'Chair', 'Table'], correctAnswer: 0, explanation: 'Train is a transport' },
      { id: 'e4-9', question: 'What is "足球" in English?', questionZh: '足球用英语怎么说？', options: ['Basketball', 'Football', 'Tennis', 'Swimming'], correctAnswer: 1, explanation: 'Football means 足球' },
      { id: 'e4-10', question: 'What time is it? (10:00)', questionZh: '现在几点？（10点）', options: ['Ten o\'clock', 'Nine o\'clock', 'Eleven o\'clock', 'Twelve o\'clock'], correctAnswer: 0, explanation: '10:00 is ten o\'clock' },
      { id: 'e4-11', question: 'Which is a kitchen item?', questionZh: '哪个是厨房用品？', options: ['Cup', 'Chair', 'Book', 'Pencil'], correctAnswer: 0, explanation: 'Cup is a kitchen item' },
      { id: 'e4-12', question: 'What is "唱歌" in English?', questionZh: '唱歌用英语怎么说？', options: ['Sing', 'Dance', 'Run', 'Swim'], correctAnswer: 0, explanation: 'Sing means 唱歌' },
      { id: 'e4-13', question: 'How many wings does a bird have?', questionZh: '鸟有几只翅膀？', options: ['One', 'Two', 'Three', 'Four'], correctAnswer: 1, explanation: 'A bird has two wings' },
      { id: 'e4-14', question: 'What is "夏天" in English?', questionZh: '夏天用英语怎么说？', options: ['Summer', 'Autumn', 'Spring', 'Winter'], correctAnswer: 0, explanation: 'Summer means 夏天' },
      { id: 'e4-15', question: 'Which is a domestic animal?', questionZh: '哪个是家畜？', options: ['Tiger', 'Lion', 'Cow', 'Wolf'], correctAnswer: 2, explanation: 'Cow is a domestic animal' },
    ],
  },
  {
    id: 'elementary-5',
    title: 'Elementary English Test 5',
    titleZh: '小学英语测试卷5',
    level: 'elementary',
    levelName: '小学',
    questions: [
      { id: 'e5-1', question: 'What is "米饭" in English?', questionZh: '米饭用英语怎么说？', options: ['Rice', 'Bread', 'Noodle', 'Soup'], correctAnswer: 0, explanation: 'Rice means 米饭' },
      { id: 'e5-2', question: 'Which is a sport?', questionZh: '哪个是运动？', options: ['Football', 'Book', 'Chair', 'Table'], correctAnswer: 0, explanation: 'Football is a sport' },
      { id: 'e5-3', question: 'What is "晚上好" in English?', questionZh: '晚上好用英语怎么说？', options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'], correctAnswer: 2, explanation: 'Good evening means 晚上好' },
      { id: 'e5-4', question: 'What color is the sun?', questionZh: '太阳是什么颜色？', options: ['Red', 'Blue', 'Yellow', 'Green'], correctAnswer: 2, explanation: 'The sun is yellow' },
      { id: 'e5-5', question: 'Which is a family member?', questionZh: '哪个是家庭成员？', options: ['Teacher', 'Friend', 'Sister', 'Doctor'], correctAnswer: 2, explanation: 'Sister is a family member' },
      { id: 'e5-6', question: 'What is "手" in English?', questionZh: '手用英语怎么说？', options: ['Foot', 'Hand', 'Leg', 'Arm'], correctAnswer: 1, explanation: 'Hand means 手' },
      { id: 'e5-7', question: 'How many hours in a day?', questionZh: '一天有多少小时？', options: ['Twelve', 'Twenty', 'Twenty-four', 'Thirty'], correctAnswer: 2, explanation: 'There are 24 hours in a day' },
      { id: 'e5-8', question: 'What is the opposite of "左"?', questionZh: '左的反义词是什么？', options: ['Up', 'Down', 'Right', 'In'], correctAnswer: 2, explanation: 'Right is the opposite of left' },
      { id: 'e5-9', question: 'Which is a toy?', questionZh: '哪个是玩具？', options: ['Doll', 'Chair', 'Table', 'Door'], correctAnswer: 0, explanation: 'Doll is a toy' },
      { id: 'e5-10', question: 'What is "雨" in English?', questionZh: '雨用英语怎么说？', options: ['Snow', 'Rain', 'Wind', 'Cloud'], correctAnswer: 1, explanation: 'Rain means 雨' },
      { id: 'e5-11', question: 'What day comes before Friday?', questionZh: '星期五的前一天是星期几？', options: ['Wednesday', 'Thursday', 'Saturday', 'Sunday'], correctAnswer: 1, explanation: 'Thursday comes before Friday' },
      { id: 'e5-12', question: 'What is "橙汁" in English?', questionZh: '橙汁用英语怎么说？', options: ['Apple juice', 'Orange juice', 'Grape juice', 'Banana juice'], correctAnswer: 1, explanation: 'Orange juice means 橙汁' },
      { id: 'e5-13', question: 'Which is a weather word?', questionZh: '哪个是天气词汇？', options: ['Sunny', 'Apple', 'Chair', 'Table'], correctAnswer: 0, explanation: 'Sunny is a weather word' },
      { id: 'e5-14', question: 'What is "脚" in English?', questionZh: '脚用英语怎么说？', options: ['Foot', 'Hand', 'Leg', 'Arm'], correctAnswer: 0, explanation: 'Foot means 脚' },
      { id: 'e5-15', question: 'How many corners does a triangle have?', questionZh: '三角形有几个角？', options: ['Two', 'Three', 'Four', 'Five'], correctAnswer: 1, explanation: 'A triangle has three corners' },
    ],
  },
  {
    id: 'elementary-6',
    title: 'Elementary English Test 6',
    titleZh: '小学英语测试卷6',
    level: 'elementary',
    levelName: '小学',
    questions: [
      { id: 'e6-1', question: 'What is "飞机" in English?', questionZh: '飞机用英语怎么说？', options: ['Plane', 'Ship', 'Car', 'Train'], correctAnswer: 0, explanation: 'Plane means 飞机' },
      { id: 'e6-2', question: 'Which is a musical instrument?', questionZh: '哪个是乐器？', options: ['Piano', 'Chair', 'Table', 'Door'], correctAnswer: 0, explanation: 'Piano is a musical instrument' },
      { id: 'e6-3', question: 'What is "早上好" in English?', questionZh: '早上好用英语怎么说？', options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'], correctAnswer: 0, explanation: 'Good morning means 早上好' },
      { id: 'e6-4', question: 'What color is the moon?', questionZh: '月亮是什么颜色？', options: ['Yellow', 'Blue', 'White', 'Green'], correctAnswer: 2, explanation: 'The moon is white' },
      { id: 'e6-5', question: 'Which is a pet?', questionZh: '哪个是宠物？', options: ['Cat', 'Cow', 'Pig', 'Horse'], correctAnswer: 0, explanation: 'Cats are common pets' },
      { id: 'e6-6', question: 'What is "头" in English?', questionZh: '头用英语怎么说？', options: ['Head', 'Eye', 'Ear', 'Nose'], correctAnswer: 0, explanation: 'Head means 头' },
      { id: 'e6-7', question: 'How many letters in "CAT"?', questionZh: '"CAT"有几个字母？', options: ['Two', 'Three', 'Four', 'Five'], correctAnswer: 1, explanation: 'CAT has three letters' },
      { id: 'e6-8', question: 'What is the opposite of "新"?', questionZh: '新的反义词是什么？', options: ['Big', 'Small', 'Old', 'Tall'], correctAnswer: 2, explanation: 'Old is the opposite of new' },
      { id: 'e6-9', question: 'Which is a fruit?', questionZh: '哪个是水果？', options: ['Banana', 'Carrot', 'Potato', 'Onion'], correctAnswer: 0, explanation: 'Banana is a fruit' },
      { id: 'e6-10', question: 'What is "雪" in English?', questionZh: '雪用英语怎么说？', options: ['Rain', 'Snow', 'Wind', 'Cloud'], correctAnswer: 1, explanation: 'Snow means 雪' },
      { id: 'e6-11', question: 'What is the third month of the year?', questionZh: '一年中的第三个月是几月？', options: ['January', 'February', 'March', 'April'], correctAnswer: 2, explanation: 'March is the third month' },
      { id: 'e6-12', question: 'What is "巧克力" in English?', questionZh: '巧克力用英语怎么说？', options: ['Candy', 'Chocolate', 'Cake', 'Cookie'], correctAnswer: 1, explanation: 'Chocolate means 巧克力' },
      { id: 'e6-13', question: 'Which is a clothing item?', questionZh: '哪个是衣服？', options: ['Pants', 'Chair', 'Table', 'Desk'], correctAnswer: 0, explanation: 'Pants is a clothing item' },
      { id: 'e6-14', question: 'What is "头发" in English?', questionZh: '头发用英语怎么说？', options: ['Hair', 'Head', 'Face', 'Eye'], correctAnswer: 0, explanation: 'Hair means 头发' },
      { id: 'e6-15', question: 'How many legs does a spider have?', questionZh: '蜘蛛有几条腿？', options: ['Six', 'Eight', 'Ten', 'Four'], correctAnswer: 1, explanation: 'A spider has eight legs' },
    ],
  },
  {
    id: 'elementary-7',
    title: 'Elementary English Test 7',
    titleZh: '小学英语测试卷7',
    level: 'elementary',
    levelName: '小学',
    questions: [
      { id: 'e7-1', question: 'What is "出租车" in English?', questionZh: '出租车用英语怎么说？', options: ['Taxi', 'Bus', 'Subway', 'Bike'], correctAnswer: 0, explanation: 'Taxi means 出租车' },
      { id: 'e7-2', question: 'Which is a place?', questionZh: '哪个是地点？', options: ['Park', 'Book', 'Pen', 'Desk'], correctAnswer: 0, explanation: 'Park is a place' },
      { id: 'e7-3', question: 'What is "对不起" in English?', questionZh: '对不起用英语怎么说？', options: ['Hello', 'Sorry', 'Thanks', 'Please'], correctAnswer: 1, explanation: 'Sorry means 对不起' },
      { id: 'e7-4', question: 'What color is grass?', questionZh: '草是什么颜色？', options: ['Yellow', 'Blue', 'Green', 'Red'], correctAnswer: 2, explanation: 'Grass is green' },
      { id: 'e7-5', question: 'Which is a body part?', questionZh: '哪个是身体部位？', options: ['Face', 'Chair', 'Table', 'Book'], correctAnswer: 0, explanation: 'Face is a body part' },
      { id: 'e7-6', question: 'What is "牙齿" in English?', questionZh: '牙齿用英语怎么说？', options: ['Tooth', 'Mouth', 'Tongue', 'Lip'], correctAnswer: 0, explanation: 'Tooth means 牙齿' },
      { id: 'e7-7', question: 'How many weeks in a month?', questionZh: '一个月有几周？', options: ['Two', 'Three', 'Four', 'Five'], correctAnswer: 2, explanation: 'About four weeks in a month' },
      { id: 'e7-8', question: 'What is the opposite of "快"?', questionZh: '快的反义词是什么？', options: ['Big', 'Small', 'Slow', 'Tall'], correctAnswer: 2, explanation: 'Slow is the opposite of fast' },
      { id: 'e7-9', question: 'Which is a vegetable?', questionZh: '哪个是蔬菜？', options: ['Tomato', 'Apple', 'Banana', 'Orange'], correctAnswer: 0, explanation: 'Tomato is a vegetable' },
      { id: 'e7-10', question: 'What is "秋天" in English?', questionZh: '秋天用英语怎么说？', options: ['Summer', 'Autumn', 'Spring', 'Winter'], correctAnswer: 1, explanation: 'Autumn means 秋天' },
      { id: 'e7-11', question: 'What month is your birthday?', questionZh: 'What month is your birthday?', options: ['January', 'December', 'March', 'All months'], correctAnswer: 3, explanation: 'Birthday can be in any month' },
      { id: 'e7-12', question: 'What is "蜂蜜" in English?', questionZh: '蜂蜜用英语怎么说？', options: ['Sugar', 'Honey', 'Salt', 'Pepper'], correctAnswer: 1, explanation: 'Honey means 蜂蜜' },
      { id: 'e7-13', question: 'Which is a insect?', questionZh: '哪个是昆虫？', options: ['Ant', 'Dog', 'Cat', 'Bird'], correctAnswer: 0, explanation: 'Ant is an insect' },
      { id: 'e7-14', question: 'What is "舌头" in English?', questionZh: '舌头用英语怎么说？', options: ['Tongue', 'Teeth', 'Lip', 'Chin'], correctAnswer: 0, explanation: 'Tongue means 舌头' },
      { id: 'e7-15', question: 'How many letters in "DOG"?', questionZh: '"DOG"有几个字母？', options: ['Two', 'Three', 'Four', 'Five'], correctAnswer: 1, explanation: 'DOG has three letters' },
    ],
  },
  {
    id: 'junior-4',
    title: 'Junior High English Test 4',
    titleZh: '初中英语测试卷4',
    level: 'junior',
    levelName: '初中',
    questions: [
      { id: 'j4-1', question: 'What is the past tense of "eat"?', questionZh: '"eat"的过去式是什么？', options: ['Eat', 'Ate', 'Eaten', 'Eating'], correctAnswer: 1, explanation: 'Ate is the past tense of eat' },
      { id: 'j4-2', question: 'She ____ to the library yesterday.', questionZh: '她昨天____图书馆。', options: ['go', 'goes', 'went', 'going'], correctAnswer: 2, explanation: 'Yesterday indicates past tense' },
      { id: 'j4-3', question: 'What is the opposite of "buy"?', questionZh: '"buy"的反义词是什么？', options: ['Get', 'Take', 'Sell', 'Give'], correctAnswer: 2, explanation: 'Sell is the opposite of buy' },
      { id: 'j4-4', question: '____ you finish your homework?', questionZh: '你____完成作业了吗？', options: ['Have', 'Has', 'Did', 'Do'], correctAnswer: 2, explanation: 'Past tense question uses did' },
      { id: 'j4-5', question: 'The book is ____ interesting than that one.', questionZh: '这本书比那本____有趣。', options: ['more', 'most', 'better', 'best'], correctAnswer: 0, explanation: 'Comparative uses more' },
      { id: 'j4-6', question: 'I ____ my keys just now.', questionZh: '我刚才____我的钥匙。', options: ['find', 'found', 'finding', 'finds'], correctAnswer: 1, explanation: 'Just now indicates past tense' },
      { id: 'j4-7', question: 'Which sentence is correct?', questionZh: '哪个句子是正确的？', options: ['She is more taller than me', 'She is taller than me', 'She is tall than me', 'She taller than me'], correctAnswer: 1, explanation: 'Correct comparison structure' },
      { id: 'j4-8', question: '____ is the tallest student?', questionZh: '谁是最高的学生？', options: ['What', 'Who', 'When', 'Where'], correctAnswer: 1, explanation: 'Who asks about a person' },
      { id: 'j4-9', question: 'If I ____ rich, I would travel the world.', questionZh: '如果我____有钱，我就环游世界。', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Subjunctive mood uses were' },
      { id: 'j4-10', question: 'He is the ____ boy in our class.', questionZh: '他是我们班最____的男孩。', options: ['short', 'shorter', 'shortest', 'more short'], correctAnswer: 2, explanation: 'Superlative of short is shortest' },
      { id: 'j4-11', question: 'The movie was so ____ that I cried.', questionZh: '电影太____以至于我哭了。', options: ['sad', 'sadly', 'sadder', 'saddest'], correctAnswer: 0, explanation: 'So + adjective is correct' },
      { id: 'j4-12', question: '____ beautiful flower it is!', questionZh: '多____花啊！', options: ['What a', 'How', 'What', 'How a'], correctAnswer: 0, explanation: 'What a + adjective + noun' },
      { id: 'j4-13', question: 'She has lived here ____ five years.', questionZh: '她在这里住了五年。', options: ['since', 'for', 'in', 'on'], correctAnswer: 1, explanation: 'For is used with a period of time' },
      { id: 'j4-14', question: 'I would like ____ apple, please.', questionZh: '请给我____苹果。', options: ['a', 'an', 'some', 'any'], correctAnswer: 1, explanation: 'An + vowel sound' },
      { id: 'j4-15', question: 'The box is heavy enough ____ carry.', questionZh: '箱子重到不能____搬运。', options: ['to', 'to not', 'not to', 'for'], correctAnswer: 2, explanation: 'Enough + not to-infinitive' },
    ],
  },
  {
    id: 'junior-5',
    title: 'Junior High English Test 5',
    titleZh: '初中英语测试卷5',
    level: 'junior',
    levelName: '初中',
    questions: [
      { id: 'j5-1', question: 'What is the plural of "tooth"?', questionZh: '"tooth"的复数形式是什么？', options: ['Tooths', 'Teeth', 'Toothes', 'Teeths'], correctAnswer: 1, explanation: 'Teeth is the plural of tooth' },
      { id: 'j5-2', question: 'I have ____ idea.', questionZh: '我有一个____主意。', options: ['a', 'an', 'the', 'some'], correctAnswer: 1, explanation: 'Idea starts with vowel sound' },
      { id: 'j5-3', question: 'She is ____ student.', questionZh: '她是一个____学生。', options: ['a', 'an', 'the', 'some'], correctAnswer: 1, explanation: 'An + vowel sound' },
      { id: 'j5-4', question: 'There ____ some books on the desk.', questionZh: '桌子上____一些书。', options: ['is', 'are', 'was', 'were'], correctAnswer: 1, explanation: 'Books are plural, use are' },
      { id: 'j5-5', question: 'He ____ English very hard.', questionZh: '他____英语很努力。', options: ['studies', 'study', 'studying', 'studied'], correctAnswer: 0, explanation: 'Studies is third person singular' },
      { id: 'j5-6', question: 'The cats ____ on the roof.', questionZh: '猫在屋顶上。', options: ['is', 'are', 'am', 'be'], correctAnswer: 1, explanation: 'Cats are plural, use are' },
      { id: 'j5-7', question: 'I would like ____ to go there.', questionZh: '我想____去那里。', options: ['want', 'to want', 'wanting', 'wants'], correctAnswer: 0, explanation: 'Would like + base form' },
      { id: 'j5-8', question: 'She is ____ than her brother.', questionZh: '她比她哥哥____。', options: ['smart', 'smarter', 'smartest', 'more smart'], correctAnswer: 1, explanation: 'Comparative form is smarter' },
      { id: 'j5-9', question: '____ you please help me?', questionZh: '请你帮助我好吗？', options: ['Can', 'Could', 'Might', 'May'], correctAnswer: 1, explanation: 'Could is more polite' },
      { id: 'j5-10', question: 'I have ____ friends than you.', questionZh: '我的朋友比你____。', options: ['few', 'fewer', 'fewest', 'little'], correctAnswer: 1, explanation: 'Fewer is comparative' },
      { id: 'j5-11', question: 'He is the ____ boy in our class.', questionZh: '他是我们班最____的男孩。', options: ['tall', 'taller', 'tallest', 'good'], correctAnswer: 2, explanation: 'Superlative is tallest' },
      { id: 'j5-12', question: 'She ____ her mother very much.', questionZh: '她____她妈妈很多。', options: ['love', 'loves', 'loving', 'loved'], correctAnswer: 1, explanation: 'Third person singular adds s' },
      { id: 'j5-13', question: 'Let us ____ a trip.', questionZh: '让我们____旅行吧。', options: ['make', 'to make', 'making', 'makes'], correctAnswer: 0, explanation: 'Let + base form of verb' },
      { id: 'j5-14', question: 'I need ____ help.', questionZh: '我需要____帮助。', options: ['any', 'some', 'many', 'much'], correctAnswer: 1, explanation: 'Some is used in offers' },
      { id: 'j5-15', question: 'The weather is getting ____.', questionZh: '天气变得越来越____。', options: ['bad', 'worse', 'worst', 'badly'], correctAnswer: 1, explanation: 'Getting worse is the expression' },
    ],
  },
  {
    id: 'junior-6',
    title: 'Junior High English Test 6',
    titleZh: '初中英语测试卷6',
    level: 'junior',
    levelName: '初中',
    questions: [
      { id: 'j6-1', question: 'What is the past tense of "write"?', questionZh: '"write"的过去式是什么？', options: ['Write', 'Writes', 'Wrote', 'Written'], correctAnswer: 2, explanation: 'Wrote is the past tense of write' },
      { id: 'j6-2', question: 'She has ____ finished her homework.', questionZh: '她已经____作业了。', options: ['yet', 'already', 'still', 'ever'], correctAnswer: 1, explanation: 'Already is used in present perfect' },
      { id: 'j6-3', question: 'If I ____ you, I would accept the offer.', questionZh: '如果我是你，我会接受这个提议。', options: ['am', 'was', 'were', 'are'], correctAnswer: 2, explanation: 'Subjunctive mood uses were' },
      { id: 'j6-4', question: 'The house ____ last year.', questionZh: '这房子是去年____。', options: ['built', 'was built', 'is built', 'builds'], correctAnswer: 1, explanation: 'Passive voice is required' },
      { id: 'j6-5', question: 'I would appreciate ____ if you could help me.', questionZh: '如果您能帮助我，我将非常____。', options: ['that', 'this', 'it', 'them'], correctAnswer: 2, explanation: 'Appreciate + it' },
      { id: 'j6-6', question: 'Neither Tom nor his friends ____ there.', questionZh: 'Tom和他的朋友们都不在那儿。', options: ['is', 'are', 'was', 'were'], correctAnswer: 1, explanation: 'Nor agrees with friends (are)' },
      { id: 'j6-7', question: 'He behaved as if he ____ the owner.', questionZh: '他表现得好像他是主人似的。', options: ['is', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Subjunctive with as if uses were' },
      { id: 'j6-8', question: 'The baby kept ____ all night.', questionZh: '婴儿一直哭闹了一整夜。', options: ['cry', 'to cry', 'crying', 'cried'], correctAnswer: 2, explanation: 'Keep + gerund' },
      { id: 'j6-9', question: 'I suggest we ____ the meeting tomorrow.', questionZh: '我建议我们____明天的会议。', options: ['hold', 'to hold', 'holding', 'held'], correctAnswer: 0, explanation: 'Suggest + base form' },
      { id: 'j6-10', question: '____ the rain, we went out.', questionZh: '尽管下雨，我们还是出去了。', options: ['Despite', 'Although', 'Because', 'Since'], correctAnswer: 1, explanation: 'Although + clause' },
      { id: 'j6-11', question: 'The teacher asked us ____ our homework.', questionZh: '老师要求我们____作业。', options: ['finish', 'to finish', 'finishing', 'finished'], correctAnswer: 1, explanation: 'Ask + object + to-infinitive' },
      { id: 'j6-12', question: 'She is interested ____ learning French.', questionZh: '她对学习法语感兴趣。', options: ['in', 'on', 'at', 'to'], correctAnswer: 0, explanation: 'Interested in is correct' },
      { id: 'j6-13', question: 'The book is worth ____ again.', questionZh: '这本书值得再看一遍。', options: ['reading', 'to read', 'read', 'reads'], correctAnswer: 0, explanation: 'Worth + gerund' },
      { id: 'j6-14', question: 'I look forward to ____ you soon.', questionZh: '我期待____你很快见面。', options: ['see', 'to see', 'seeing', 'seen'], correctAnswer: 2, explanation: 'Look forward to + gerund' },
      { id: 'j6-15', question: 'It is important ____ English well.', questionZh: '学好英语很____。', options: ['learn', 'to learn', 'learning', 'learns'], correctAnswer: 1, explanation: 'It is important + to-infinitive' },
    ],
  },
  {
    id: 'junior-7',
    title: 'Junior High English Test 7',
    titleZh: '初中英语测试卷7',
    level: 'junior',
    levelName: '初中',
    questions: [
      { id: 'j7-1', question: 'What is the past tense of "go"?', questionZh: '"go"的过去式是什么？', options: ['Go', 'Goes', 'Went', 'Gone'], correctAnswer: 2, explanation: 'Went is the past tense of go' },
      { id: 'j7-2', question: 'She ____ to school every day.', questionZh: '她每天____学校。', options: ['go', 'goes', 'going', 'went'], correctAnswer: 1, explanation: 'Third person singular uses goes' },
      { id: 'j7-3', question: 'What is the opposite of "accept"?', questionZh: '"accept"的反义词是什么？', options: ['Receive', 'Refuse', 'Agree', 'Allow'], correctAnswer: 1, explanation: 'Refuse is the opposite of accept' },
      { id: 'j7-4', question: '____ you like some water?', questionZh: '你想要一些水吗？', options: ['Are', 'Do', 'Does', 'Can'], correctAnswer: 1, explanation: 'Do is used for questions with like' },
      { id: 'j7-5', question: 'The book is ____ interesting of all.', questionZh: '这本书是所有书中最____的。', options: ['more', 'most', 'better', 'best'], correctAnswer: 1, explanation: 'Superlative of interesting is most interesting' },
      { id: 'j7-6', question: 'I ____ my homework yesterday.', questionZh: '我昨天____我的作业。', options: ['finish', 'finished', 'finishing', 'finishes'], correctAnswer: 1, explanation: 'Yesterday indicates past tense' },
      { id: 'j7-7', question: 'Which sentence is correct?', questionZh: '哪个句子是正确的？', options: ['She is taller than me', 'She is taller than I', 'She is more tall than me', 'She taller than me'], correctAnswer: 0, explanation: 'Correct comparison structure' },
      { id: 'j7-8', question: '____ is the capital of China?', questionZh: '____是中国的首都？', options: ['What', 'Where', 'When', 'Who'], correctAnswer: 0, explanation: 'What asks for information about the capital' },
      { id: 'j7-9', question: 'If it ____ tomorrow, we will stay home.', questionZh: '如果明天下雨，我们就待在家里。', options: ['rain', 'rains', 'rained', 'raining'], correctAnswer: 1, explanation: 'Third person singular after if' },
      { id: 'j7-10', question: 'He is ____ boy in our class.', questionZh: '他是我们班最____的男孩。', options: ['tall', 'taller', 'tallest', 'more tall'], correctAnswer: 2, explanation: 'Superlative of tall is tallest' },
      { id: 'j7-11', question: 'The movie was ____ boring that I fell asleep.', questionZh: '电影太____以至于我睡着了。', options: ['so', 'such', 'too', 'very'], correctAnswer: 0, explanation: 'So + adjective is correct structure' },
      { id: 'j7-12', question: '____ nice weather it is today!', questionZh: '今天天气多____啊！', options: ['What', 'How', 'What a', 'How a'], correctAnswer: 0, explanation: 'What + (adj) + noun structure' },
      { id: 'j7-13', question: 'She has lived in Shanghai ____ 2010.', questionZh: '她自2010年以来一直住在上海。', options: ['since', 'for', 'in', 'on'], correctAnswer: 0, explanation: 'Since is used with a specific year' },
      { id: 'j7-14', question: 'I would like ____ tea, please.', questionZh: '请给我____茶。', options: ['a', 'an', 'some', 'any'], correctAnswer: 2, explanation: 'Some is used for uncountable nouns in offers' },
      { id: 'j7-15', question: 'The child is old enough ____ himself.', questionZh: '这个孩子年龄足够____自己了。', options: ['to take care of', 'take care of', 'taking care of', 'takes care of'], correctAnswer: 0, explanation: 'Enough + to-infinitive structure' },
    ],
  },
  {
    id: 'junior-8',
    title: 'Junior High English Test 8',
    titleZh: '初中英语测试卷8',
    level: 'junior',
    levelName: '初中',
    questions: [
      { id: 'j8-1', question: 'What is the past tense of "see"?', questionZh: '"see"的过去式是什么？', options: ['See', 'Saw', 'Seen', 'Seeing'], correctAnswer: 1, explanation: 'Saw is the past tense of see' },
      { id: 'j8-2', question: 'She ____ her friends yesterday.', questionZh: '她昨天____她的朋友们。', options: ['meet', 'meets', 'met', 'meeting'], correctAnswer: 2, explanation: 'Yesterday indicates past tense' },
      { id: 'j8-3', question: 'What is the opposite of "happy"?', questionZh: '"happy"的反义词是什么？', options: ['Sad', 'Glad', 'Excited', 'Angry'], correctAnswer: 0, explanation: 'Sad is the opposite of happy' },
      { id: 'j8-4', question: '____ you finish your homework?', questionZh: '你____完成作业了吗？', options: ['Have', 'Has', 'Did', 'Do'], correctAnswer: 2, explanation: 'Past tense question uses did' },
      { id: 'j8-5', question: 'This is the ____ movie I have ever seen.', questionZh: '这是我____看过的电影。', options: ['good', 'better', 'best', 'bad'], correctAnswer: 2, explanation: 'Superlative with present perfect' },
      { id: 'j8-6', question: 'I ____ my keys just now.', questionZh: '我刚才____我的钥匙。', options: ['find', 'found', 'finding', 'finds'], correctAnswer: 1, explanation: 'Just now indicates past tense' },
      { id: 'j8-7', question: 'Which sentence is correct?', questionZh: '哪个句子是正确的？', options: ['She is more taller than me', 'She is taller than me', 'She is tall than me', 'She taller than me'], correctAnswer: 1, explanation: 'Correct comparison structure' },
      { id: 'j8-8', question: '____ is the tallest student?', questionZh: '谁是最高的学生？', options: ['What', 'Who', 'When', 'Where'], correctAnswer: 1, explanation: 'Who asks about a person' },
      { id: 'j8-9', question: 'If I ____ rich, I would travel the world.', questionZh: '如果我____有钱，我就环游世界。', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Subjunctive mood uses were' },
      { id: 'j8-10', question: 'He is the ____ boy in our class.', questionZh: '他是我们班最____的男孩。', options: ['short', 'shorter', 'shortest', 'more short'], correctAnswer: 2, explanation: 'Superlative of short is shortest' },
      { id: 'j8-11', question: 'The movie was so ____ that I cried.', questionZh: '电影太____以至于我哭了。', options: ['sad', 'sadly', 'sadder', 'saddest'], correctAnswer: 0, explanation: 'So + adjective is correct' },
      { id: 'j8-12', question: '____ beautiful flower it is!', questionZh: '多____花啊！', options: ['What a', 'How', 'What', 'How a'], correctAnswer: 0, explanation: 'What a + adjective + noun' },
      { id: 'j8-13', question: 'She has lived here ____ five years.', questionZh: '她在这里住了五年。', options: ['since', 'for', 'in', 'on'], correctAnswer: 1, explanation: 'For is used with a period of time' },
      { id: 'j8-14', question: 'I would like ____ apple, please.', questionZh: '请给我____苹果。', options: ['a', 'an', 'some', 'any'], correctAnswer: 1, explanation: 'An + vowel sound' },
      { id: 'j8-15', question: 'The box is heavy enough ____ carry.', questionZh: '箱子重到不能____搬运。', options: ['to', 'to not', 'not to', 'for'], correctAnswer: 2, explanation: 'Enough + not to-infinitive' },
    ],
  },
  {
    id: 'senior-4',
    title: 'Senior High English Test 4',
    titleZh: '高中英语测试卷4',
    level: 'senior',
    levelName: '高中',
    questions: [
      { id: 's4-1', question: 'Had I known the truth, I ____ him the secret.', questionZh: '如果我知道真相，我就____他这个秘密了。', options: ['would not tell', 'would not have told', 'had not told', 'would tell'], correctAnswer: 1, explanation: 'Past unreal conditional uses would have done' },
      { id: 's4-2', question: 'It is essential that every student ____ the exam.', questionZh: '每个学生都____参加考试是必要的。', options: ['takes', 'take', 'took', 'taking'], correctAnswer: 1, explanation: 'Subjunctive uses base form' },
      { id: 's4-3', question: 'No sooner ____ arrived than it started to rain.', questionZh: '他刚____就下雨了。', options: ['had he', 'he had', 'has he', 'he has'], correctAnswer: 0, explanation: 'No sooner goes with had' },
      { id: 's4-4', question: '____ hard you try, you cannot change the fact.', questionZh: '无论你多____努力，你都无法改变这个事实。', options: ['however', 'whatever', 'whenever', 'wherever'], correctAnswer: 0, explanation: 'However + adjective is correct' },
      { id: 's4-5', question: 'The man ____ is my teacher.', questionZh: '____的那个人是我的老师。', options: ['whom you talked', 'who you talked to', 'to whom you talked', 'you talked to'], correctAnswer: 2, explanation: 'Formal relative clause structure' },
      { id: 's4-6', question: 'I would have called you, but I ____ your number.', questionZh: '我本来会给你打电话的，但我____你的号码。', options: ['did not have', 'had not', 'do not have', 'have not had'], correctAnswer: 0, explanation: 'Simple past in but clause' },
      { id: 's4-7', question: 'It is high time we ____ something for the environment.', questionZh: '是我们该为环境____点什么的时候了。', options: ['do', 'did', 'doing', 'done'], correctAnswer: 1, explanation: 'Past subjunctive in it is time' },
      { id: 's4-8', question: '____ for the job, you would get it.', questionZh: '____申请这份工作，你就会得到它。', options: ['Apply', 'Applying', 'If you apply', 'You apply'], correctAnswer: 2, explanation: 'Conditional sentence structure' },
      { id: 's4-9', question: 'She acts as if she ____ the owner of the company.', questionZh: '她表现得好像她____公司老板似的。', options: ['is', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Subjunctive with as if' },
      { id: 's4-10', question: '____ he had studied harder, he would have passed.', questionZh: '如果他学习更努力些，他就会____。', options: ['Had', 'If', 'Would', 'Could'], correctAnswer: 0, explanation: 'Inversion after if' },
      { id: 's4-11', question: 'The book is such ____ interesting story.', questionZh: '这本书是一个如此____的故事。', options: ['an', 'a', 'the', 'some'], correctAnswer: 1, explanation: 'Such + a + adjective + noun' },
      { id: 's4-12', question: 'I would rather you ____ tomorrow.', questionZh: '我宁愿你明天____。', options: ['come', 'came', 'coming', 'to come'], correctAnswer: 1, explanation: 'Would rather + past subjunctive' },
      { id: 's4-13', question: 'But for your help, I ____ the exam.', questionZh: '要不是你帮忙，我就____通过考试了。', options: ['would fail', 'would have failed', 'had failed', 'failed'], correctAnswer: 1, explanation: 'But for means if it were not for' },
      { id: 's4-14', question: '____ what you have learned.', questionZh: '运用你所学的。', options: ['Make use of', 'Make the use of', 'Making use of', 'Made use of'], correctAnswer: 0, explanation: 'Imperative form' },
      { id: 's4-15', question: 'It is imperative that everyone ____ on time.', questionZh: '每个人____准时是必要的。', options: ['arrive', 'arrives', 'arrived', 'arriving'], correctAnswer: 0, explanation: 'Subjunctive uses base form' },
    ],
  },
  {
    id: 'senior-5',
    title: 'Senior High English Test 5',
    titleZh: '高中英语测试卷5',
    level: 'senior',
    levelName: '高中',
    questions: [
      { id: 's5-1', question: '____ is known to all, practice makes perfect.', questionZh: '众所周知，熟能生巧。', options: ['What', 'It', 'As', 'That'], correctAnswer: 2, explanation: 'As is known to all' },
      { id: 's5-2', question: 'I would appreciate ____ if you could reply soon.', questionZh: '如果您能尽快回复，我将____。', options: ['that', 'this', 'it', 'them'], correctAnswer: 2, explanation: 'Appreciate + it' },
      { id: 's5-3', question: 'He made a mistake, but then he corrected it ____.', questionZh: '他犯了错，但随后他____纠正了它。', options: ['immediately', 'quickly', 'hurriedly', 'promptly'], correctAnswer: 0, explanation: 'Immediately shows time relationship' },
      { id: 's5-4', question: 'The question is ____ we can finish the work on time.', questionZh: '问题是我们能否____及时完成工作。', options: ['that', 'whether', 'if', 'what'], correctAnswer: 1, explanation: 'Whether introduces indirect question' },
      { id: 's5-5', question: 'It is vital that everyone ____ part in the activity.', questionZh: '每个人都____参加活动是至关重要的。', options: ['take', 'takes', 'took', 'taking'], correctAnswer: 0, explanation: 'Subjunctive with vital' },
      { id: 's5-6', question: 'The old man lives alone ____ he has children.', questionZh: '这个老人独自生活，____他有孩子。', options: ['but', 'although', 'unless', 'while'], correctAnswer: 1, explanation: 'Although introduces contrast' },
      { id: 's5-7', question: 'He did not go to school ____ he was ill.', questionZh: '他没去学校，____他生病了。', options: ['because', 'because of', 'due to', 'for'], correctAnswer: 0, explanation: 'Because + clause' },
      { id: 's5-8', question: 'She acts as if she ____ the boss.', questionZh: '她表现得好像她____老板。', options: ['is', 'was', 'were', 'be'], correctAnswer: 2, explanation: 'Subjunctive with as if' },
      { id: 's5-9', question: 'The book is worth ____ again.', questionZh: '这本书值得____再看一遍。', options: ['reading', 'to read', 'read', 'reads'], correctAnswer: 0, explanation: 'Worth + gerund' },
      { id: 's5-10', question: 'I have no objection ____ the plan.', questionZh: '我不反对这个____计划。', options: ['to implement', 'implementing', 'to implementing', 'implement'], correctAnswer: 1, explanation: 'Objection to + gerund' },
      { id: 's5-11', question: 'It is time we ____ home.', questionZh: '是我们该____家了。', options: ['leave', 'left', 'leaving', 'to leave'], correctAnswer: 0, explanation: 'It is time + base form' },
      { id: 's5-12', question: 'Had I enough money, I ____ a car.', questionZh: '如果我有足够的钱，我就____一辆车。', options: ['would buy', 'will buy', 'bought', 'buy'], correctAnswer: 0, explanation: 'Subjunctive with would' },
      { id: 's5-13', question: 'The reason ____ I came late is that I missed the bus.', questionZh: '我来晚的____是我错过了公交车。', options: ['that', 'why', 'because', 'for'], correctAnswer: 1, explanation: 'The reason ... is why' },
      { id: 's5-14', question: 'I will call you as soon as I ____ home.', questionZh: '我一____家就给你打电话。', options: ['get', 'will get', 'got', 'getting'], correctAnswer: 0, explanation: 'As soon as with present tense' },
      { id: 's5-15', question: 'He talks as if he ____ everything.', questionZh: '他说话的样子好像他____一切。', options: ['knows', 'knew', 'knowing', 'known'], correctAnswer: 1, explanation: 'As if + past subjunctive' },
    ],
  },
  {
    id: 'senior-6',
    title: 'Senior High English Test 6',
    titleZh: '高中英语测试卷6',
    level: 'senior',
    levelName: '高中',
    questions: [
      { id: 's6-1', question: 'Only in this way ____ solve this problem.', questionZh: '只有用这种方法，我们才能____这个问题。', options: ['can we', 'we can', 'we could', 'could we'], correctAnswer: 0, explanation: 'Inversion with only' },
      { id: 's6-2', question: 'She insisted that he ____ the meeting.', questionZh: '她坚持要他____会议。', options: ['attend', 'attends', 'attending', 'attended'], correctAnswer: 0, explanation: 'Insist takes subjunctive' },
      { id: 's6-3', question: 'The news came ____ he had left.', questionZh: '消息传来，他____离开了。', options: ['that', 'which', 'what', 'when'], correctAnswer: 0, explanation: 'Appositive clause with that' },
      { id: 's6-4', question: 'I have no idea ____ to do next.', questionZh: '我不知道下一步____做什么。', options: ['how', 'what', 'which', 'when'], correctAnswer: 1, explanation: 'What to do is correct' },
      { id: 's6-5', question: 'He is not the man ____ he used to be.', questionZh: '他不是____的那个人了。', options: ['who', 'whom', 'what', 'that'], correctAnswer: 2, explanation: 'What he used to be' },
      { id: 's6-6', question: '____ the situation is, we must stay calm.', questionZh: '无论____情况，我们都必须保持冷静。', options: ['what', 'whatever', 'however', 'how'], correctAnswer: 1, explanation: 'Whatever + noun' },
      { id: 's6-7', question: 'The reason ____ he was late was that he missed the bus.', questionZh: '他迟到的____是他错过了公交车。', options: ['that', 'why', 'because', 'for'], correctAnswer: 1, explanation: 'The reason ... is that' },
      { id: 's6-8', question: 'It is high time we ____ our habits.', questionZh: '是我们该改变____习惯了。', options: ['change', 'to change', 'changing', 'changed'], correctAnswer: 0, explanation: 'It is high time + base form' },
      { id: 's6-9', question: 'I would have succeeded, but I ____ try hard enough.', questionZh: '我本来会成功的，但我____不够努力。', options: ['did not', 'do not', 'had not', 'would not'], correctAnswer: 0, explanation: 'Simple past in but clause' },
      { id: 's6-10', question: 'Whatever you do, ____ your best.', questionZh: '无论你做什么，____尽最大努力。', options: ['do', 'to do', 'doing', 'done'], correctAnswer: 0, explanation: 'Imperative' },
      { id: 's6-11', question: 'The professor gave a lecture ____ the students could understand.', questionZh: '教授做了演讲，____学生们能听懂。', options: ['so that', 'because', 'although', 'unless'], correctAnswer: 0, explanation: 'So that + can/could' },
      { id: 's6-12', question: 'He is the only person ____ I trust.', questionZh: '他是我____的唯一一个人。', options: ['who', 'whom', 'that', 'which'], correctAnswer: 2, explanation: 'Only + that' },
      { id: 's6-13', question: 'Not until midnight ____ that he had made a mistake.', questionZh: '直到午夜他才____他犯了错误。', options: ['did he realize', 'he realized', 'realized he', 'he did realize'], correctAnswer: 0, explanation: 'Inversion with not until' },
      { id: 's6-14', question: '____ he studied, he still failed the exam.', questionZh: '虽然他学习很努力，但他仍然____考试不及格。', options: ['Although', 'Because', 'Unless', 'Whether'], correctAnswer: 0, explanation: 'Although + clause' },
      { id: 's6-15', question: 'It is suggested that the work ____ immediately.', questionZh: '有人建议工作应该____立即完成。', options: ['finish', 'to finish', 'be finished', 'finishing'], correctAnswer: 2, explanation: 'Passive infinitive after suggest' },
    ],
  },
  {
    id: 'senior-7',
    title: 'Senior High English Test 7',
    titleZh: '高中英语测试卷7',
    level: 'senior',
    levelName: '高中',
    questions: [
      { id: 's7-1', question: 'But for the rain, we ____ the match.', questionZh: '如果不下雨，我们____比赛。', options: ['would win', 'would have won', 'won', 'win'], correctAnswer: 1, explanation: 'But for means if it were not for' },
      { id: 's7-2', question: 'The manager suggested ____ a meeting.', questionZh: '经理建议____会议。', options: ['hold', 'to hold', 'holding', 'held'], correctAnswer: 2, explanation: 'Suggest + gerund' },
      { id: 's7-3', question: 'He is the only person ____ can help you.', questionZh: '他是唯一能____帮助你的人。', options: ['who', 'whom', 'which', 'that'], correctAnswer: 0, explanation: 'Who after only' },
      { id: 's7-4', question: '____ you work hard, you will succeed.', questionZh: '如果你努力工作，你就会____。', options: ['If', 'Unless', 'Though', 'Whether'], correctAnswer: 0, explanation: 'If introduces condition' },
      { id: 's7-5', question: 'No matter what he says, do not believe him.', questionZh: '无论他说什么，都不要相信他。', options: ['Whatever', 'However', 'Whenever', 'Wherever'], correctAnswer: 0, explanation: 'Whatever means no matter what' },
      { id: 's7-6', question: 'The girl ____ the piano is my sister.', questionZh: '____钢琴的那个女孩是我妹妹。', options: ['playing', 'plays', 'to play', 'played'], correctAnswer: 0, explanation: 'Present participle as adjective' },
      { id: 's7-7', question: 'It is necessary that everyone ____ the rules.', questionZh: '每个人都____规则是必要的。', options: ['follow', 'follows', 'following', 'followed'], correctAnswer: 0, explanation: 'Subjunctive with necessary' },
      { id: 's7-8', question: 'He was about to leave ____ the phone rang.', questionZh: '他刚要离开____电话响了。', options: ['when', 'while', 'as', 'after'], correctAnswer: 0, explanation: 'Be about to ... when' },
      { id: 's7-9', question: '____ more time, I could have finished the work.', questionZh: '如果再有更多时间，我就能____完成工作了。', options: ['Had', 'Have', 'Having', 'If had'], correctAnswer: 0, explanation: 'Inversion with had' },
      { id: 's7-10', question: 'I would rather you ____ the truth.', questionZh: '我宁愿你____真相。', options: ['tell', 'told', 'telling', 'to tell'], correctAnswer: 1, explanation: 'Would rather + past subjunctive' },
      { id: 's7-11', question: 'He speaks English as fluently as if he ____ American.', questionZh: '他说英语如此流利，就像他____美国人似的。', options: ['is', 'was', 'were', 'are'], correctAnswer: 2, explanation: 'Subjunctive with as if' },
      { id: 's7-12', question: 'It is urgent that the patient ____ to hospital.', questionZh: '紧急情况下，病人必须____医院。', options: ['send', 'sends', 'sent', 'sending'], correctAnswer: 0, explanation: 'Subjunctive with urgent' },
      { id: 's7-13', question: 'The book is said ____ into many languages.', questionZh: '据说这本书被翻译成多种语言。', options: ['to translate', 'to be translated', 'to translating', 'to be translating'], correctAnswer: 1, explanation: 'Passive infinitive' },
      { id: 's7-14', question: 'Only when you grow up ____ the truth.', questionZh: '只有当你长大后，你才能____真相。', options: ['you will know', 'will you know', 'you know', 'know you'], correctAnswer: 1, explanation: 'Inversion with only' },
      { id: 's7-15', question: 'It is desired that we ____ everything ready.', questionZh: '希望我们把一切____准备好。', options: ['get', 'gets', 'getting', 'got'], correctAnswer: 0, explanation: 'Subjunctive with desired' },
    ],
  },
  {
    id: 'senior-8',
    title: 'Senior High English Test 8',
    titleZh: '高中英语测试卷8',
    level: 'senior',
    levelName: '高中',
    questions: [
      { id: 's8-1', question: 'Had I known about the traffic, I ____ earlier.', questionZh: '如果我知道交通情况，我就____得早一点。', options: ['would leave', 'would have left', 'had left', 'left'], correctAnswer: 1, explanation: 'Past unreal conditional with would have done' },
      { id: 's8-2', question: 'It is essential that everyone ____ part in the competition.', questionZh: '每个人都____参加比赛是必要的。', options: ['take', 'takes', 'taking', 'took'], correctAnswer: 0, explanation: 'Subjunctive with essential uses base form' },
      { id: 's8-3', question: '____ what he says, I do not believe him.', questionZh: '无论他说什么，我都不相信他。', options: ['Whatever', 'However', 'Whenever', 'Wherever'], correctAnswer: 0, explanation: 'Whatever + clause' },
      { id: 's8-4', question: 'Only then ____ the importance of education.', questionZh: '只有那时她才____教育的重要性。', options: ['did she realize', 'she realized', 'she realizes', 'does she realize'], correctAnswer: 0, explanation: 'Inversion with only' },
      { id: 's8-5', question: 'I would rather you ____ the meeting tomorrow.', questionZh: '我宁愿你____明天的会议。', options: ['postpone', 'postponed', 'postponing', 'to postpone'], correctAnswer: 1, explanation: 'Would rather + past subjunctive' },
      { id: 's8-6', question: 'The book is said ____ into many languages.', questionZh: '据说这本书____翻译成多种语言。', options: ['to translate', 'to be translated', 'translating', 'to translate'], correctAnswer: 1, explanation: 'Passive infinitive: said to be translated' },
      { id: 's8-7', question: 'He behaved as if he ____ the whole thing.', questionZh: '他的行为就好像他____整件事。', options: ['knows', 'knew', 'knowing', 'known'], correctAnswer: 1, explanation: 'As if + past subjunctive' },
      { id: 's8-8', question: 'It is high time we ____ action.', questionZh: '是我们该采取____行动的时候了。', options: ['take', 'took', 'taking', 'to take'], correctAnswer: 0, explanation: 'It is high time + base form' },
      { id: 's8-9', question: 'Not until I graduated ____ how important it was.', questionZh: '直到我毕业我才____它有多重要。', options: ['I realized', 'did I realize', 'I realize', 'do I realize'], correctAnswer: 1, explanation: 'Inversion with not until' },
      { id: 's8-10', question: 'She insists that he ____ the appointment.', questionZh: '她坚持要他____预约。', options: ['keep', 'keeps', 'keeping', 'kept'], correctAnswer: 0, explanation: 'Insist takes subjunctive (base form)' },
      { id: 's8-11', question: '____ the rain, we went out.', questionZh: '尽管下雨，我们还是出去了。', options: ['Despite', 'Although', 'Because', 'Since'], correctAnswer: 1, explanation: 'Although + clause' },
      { id: 's8-12', question: 'The teacher asked us ____ our homework.', questionZh: '老师要求我们____作业。', options: ['finish', 'to finish', 'finishing', 'finished'], correctAnswer: 1, explanation: 'Ask + object + to-infinitive' },
      { id: 's8-13', question: 'I look forward to ____ you soon.', questionZh: '我期待____你很快见面。', options: ['see', 'to see', 'seeing', 'seen'], correctAnswer: 2, explanation: 'Look forward to + gerund' },
      { id: 's8-14', question: 'She is interested ____ learning French.', questionZh: '她对学习法语感兴趣。', options: ['in', 'on', 'at', 'to'], correctAnswer: 0, explanation: 'Interested in is correct' },
      { id: 's8-15', question: 'The book is worth ____ again.', questionZh: '这本书值得再看一遍。', options: ['reading', 'to read', 'read', 'reads'], correctAnswer: 0, explanation: 'Worth + gerund' },
    ],
  },
  {
    id: 'senior-9',
    title: 'Senior High English Test 9',
    titleZh: '高中英语测试卷9',
    level: 'senior',
    levelName: '高中',
    questions: [
      { id: 's9-1', question: 'Had I known about the traffic, I ____ earlier.', questionZh: '如果我知道交通情况，我就____得早一点。', options: ['would leave', 'would have left', 'had left', 'left'], correctAnswer: 1, explanation: 'Past unreal conditional with would have done' },
      { id: 's9-2', question: 'It is essential that everyone ____ part in the competition.', questionZh: '每个人都____参加比赛是必要的。', options: ['take', 'takes', 'taking', 'took'], correctAnswer: 0, explanation: 'Subjunctive with essential uses base form' },
      { id: 's9-3', question: '____ what he says, I do not believe him.', questionZh: '无论他说什么，我都不相信他。', options: ['Whatever', 'However', 'Whenever', 'Wherever'], correctAnswer: 0, explanation: 'Whatever + clause' },
      { id: 's9-4', question: 'Only then ____ the importance of education.', questionZh: '只有那时她才____教育的重要性。', options: ['did she realize', 'she realized', 'she realizes', 'does she realize'], correctAnswer: 0, explanation: 'Inversion with only' },
      { id: 's9-5', question: 'I would rather you ____ the meeting tomorrow.', questionZh: '我宁愿你____明天的会议。', options: ['postpone', 'postponed', 'postponing', 'to postpone'], correctAnswer: 1, explanation: 'Would rather + past subjunctive' },
      { id: 's9-6', question: 'The book is said ____ into many languages.', questionZh: '据说这本书____翻译成多种语言。', options: ['to translate', 'to be translated', 'translating', 'to translate'], correctAnswer: 1, explanation: 'Passive infinitive: said to be translated' },
      { id: 's9-7', question: 'He behaved as if he ____ the whole thing.', questionZh: '他的行为就好像他____整件事。', options: ['knows', 'knew', 'knowing', 'known'], correctAnswer: 1, explanation: 'As if + past subjunctive' },
      { id: 's9-8', question: 'It is high time we ____ action.', questionZh: '是我们该采取____行动的时候了。', options: ['take', 'took', 'taking', 'to take'], correctAnswer: 0, explanation: 'It is high time + base form' },
      { id: 's9-9', question: 'Not until I graduated ____ how important it was.', questionZh: '直到我毕业我才____它有多重要。', options: ['I realized', 'did I realize', 'I realize', 'do I realize'], correctAnswer: 1, explanation: 'Inversion with not until' },
      { id: 's9-10', question: 'She insists that he ____ the appointment.', questionZh: '她坚持要他____预约。', options: ['keep', 'keeps', 'keeping', 'kept'], correctAnswer: 0, explanation: 'Insist takes subjunctive (base form)' },
      { id: 's9-11', question: '____ the rain, we went out.', questionZh: '尽管下雨，我们还是出去了。', options: ['Despite', 'Although', 'Because', 'Since'], correctAnswer: 1, explanation: 'Although + clause' },
      { id: 's9-12', question: 'The teacher asked us ____ our homework.', questionZh: '老师要求我们____作业。', options: ['finish', 'to finish', 'finishing', 'finished'], correctAnswer: 1, explanation: 'Ask + object + to-infinitive' },
      { id: 's9-13', question: 'I look forward to ____ you soon.', questionZh: '我期待____你很快见面。', options: ['see', 'to see', 'seeing', 'seen'], correctAnswer: 2, explanation: 'Look forward to + gerund' },
      { id: 's9-14', question: 'She is interested ____ learning French.', questionZh: '她对学习法语感兴趣。', options: ['in', 'on', 'at', 'to'], correctAnswer: 0, explanation: 'Interested in is correct' },
      { id: 's9-15', question: 'The book is worth ____ again.', questionZh: '这本书值得再看一遍。', options: ['reading', 'to read', 'read', 'reads'], correctAnswer: 0, explanation: 'Worth + gerund' },
    ],
  },
  {
    id: 'university-4',
    title: 'College English Test 4',
    titleZh: '大学英语测试卷4',
    level: 'university',
    levelName: '大学',
    questions: [
      { id: 'u4-1', question: 'The increase in demand has resulted ____ a rise in price.', questionZh: '需求的增加导致价格上涨____。', options: ['from', 'in', 'with', 'on'], correctAnswer: 1, explanation: 'Result in means cause' },
      { id: 'u4-2', question: 'I am looking forward ____ you at the conference.', questionZh: '我期待在会议上____你。', options: ['meet', 'meeting', 'to meet', 'to meeting'], correctAnswer: 2, explanation: 'Look forward to + infinitive' },
      { id: 'u4-3', question: 'The committee has approved the proposal ____ objection.', questionZh: '委员会批准了提案，没有____反对意见。', options: ['with', 'without', 'from', 'to'], correctAnswer: 1, explanation: 'Without + noun' },
      { id: 'u4-4', question: 'She lost herself ____ the beauty of the sunset.', questionZh: '她沉浸____日落的美丽中。', options: ['in', 'to', 'with', 'at'], correctAnswer: 0, explanation: 'Lost in means immersed in' },
      { id: 'u4-5', question: 'The new policy will have a significant impact ____ the economy.', questionZh: '新政策将对经济产生重大____。', options: ['on', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Impact on is correct' },
      { id: 'u4-6', question: 'He was determined to succeed ____ all odds.', questionZh: '他决心____一切困难取得成功。', options: ['against', 'despite', 'though', 'although'], correctAnswer: 0, explanation: 'Against all odds means despite difficulties' },
      { id: 'u4-7', question: 'The scientist devoted her life ____ finding a cure.', questionZh: '这位科学家献身于____治愈方法。', options: ['to finding', 'find', 'finding', 'to find'], correctAnswer: 0, explanation: 'Devote to + gerund' },
      { id: 'u4-8', question: 'The company is seeking ways to cut ____ costs.', questionZh: '公司正在寻找方法____成本。', options: ['down', 'off', 'back', 'out'], correctAnswer: 0, explanation: 'Cut down means reduce' },
      { id: 'u4-9', question: 'Her success is attributable ____ her hard work.', questionZh: '她的成功归____她的努力工作。', options: ['to', 'for', 'with', 'by'], correctAnswer: 0, explanation: 'Attributable to means due to' },
      { id: 'u4-10', question: 'I am not accustomed ____ such treatment.', questionZh: '我不习惯____这种待遇。', options: ['to receive', 'to receiving', 'receiving', 'receive'], correctAnswer: 1, explanation: 'Accustomed to + gerund' },
      { id: 'u4-11', question: 'The project is far ____ completion.', questionZh: '这个项目离完成还____。', options: ['from', 'to', 'at', 'in'], correctAnswer: 0, explanation: 'Far from means not at all' },
      { id: 'u4-12', question: 'His behavior is indicative ____ his guilt.', questionZh: '他的行为____他的内疚。', options: ['of', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Indicative of shows' },
      { id: 'u4-13', question: 'The new law will come ____ effect next month.', questionZh: '新法律将于下月____生效。', options: ['into', 'to', 'on', 'from'], correctAnswer: 0, explanation: 'Come into effect' },
      { id: 'u4-14', question: 'She was not aware of the consequences ____ her decision.', questionZh: '她没有意识到她决定的____。', options: ['of', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Consequences of decision' },
      { id: 'u4-15', question: 'The conference provides an opportunity ____ networking.', questionZh: '会议提供____网络的机会。', options: ['to', 'for', 'in', 'with'], correctAnswer: 1, explanation: 'Opportunity for' },
    ],
  },
  {
    id: 'university-5',
    title: 'College English Test 5',
    titleZh: '大学英语测试卷5',
    level: 'university',
    levelName: '大学',
    questions: [
      { id: 'u5-1', question: 'His lecture was far ____ my expectation.', questionZh: '他的演讲与我的期望____。', options: ['beyond', 'from', 'to', 'against'], correctAnswer: 0, explanation: 'Far beyond means much more than' },
      { id: 'u5-2', question: 'The government is responsible ____ maintaining order.', questionZh: '政府有责任____维护秩序。', options: ['for', 'to', 'with', 'at'], correctAnswer: 0, explanation: 'Responsible for' },
      { id: 'u5-3', question: 'She showed great talent ____ languages.', questionZh: '她在语言方面表现出很大的____。', options: ['for', 'in', 'to', 'with'], correctAnswer: 0, explanation: 'Talent for' },
      { id: 'u5-4', question: 'The new system will make up ____ the shortcomings.', questionZh: '新系统将____这些缺点。', options: ['to', 'for', 'of', 'with'], correctAnswer: 1, explanation: 'Make up for means compensate' },
      { id: 'u5-5', question: 'He has a good command ____ English.', questionZh: '他____英语很好。', options: ['of', 'in', 'on', 'at'], correctAnswer: 0, explanation: 'Command of' },
      { id: 'u5-6', question: 'The experiment yielded fruitful results ____.', questionZh: '实验产生了____富有成果的结果。', options: ['as expected', 'expecting', 'to expect', 'expect'], correctAnswer: 0, explanation: 'As expected modifies the whole sentence' },
      { id: 'u5-7', question: 'The book is intended ____ young readers.', questionZh: '这本书是____年轻读者的。', options: ['to', 'for', 'with', 'on'], correctAnswer: 1, explanation: 'Intended for' },
      { id: 'u5-8', question: 'Her voice was not suited ____ public speaking.', questionZh: '她的声音不适合____公共演讲。', options: ['to', 'for', 'in', 'at'], correctAnswer: 1, explanation: 'Suited for' },
      { id: 'u5-9', question: 'The campaign aims to raise awareness ____ environmental protection.', questionZh: '活动旨在提高____环境保护的意识。', options: ['of', 'to', 'for', 'in'], correctAnswer: 0, explanation: 'Awareness of' },
      { id: 'u5-10', question: 'I am grateful ____ your assistance.', questionZh: '我感谢你的____帮助。', options: ['to', 'for', 'with', 'at'], correctAnswer: 1, explanation: 'Grateful for' },
      { id: 'u5-11', question: 'The politician was accused ____ corruption.', questionZh: '这位政治家被____腐败。', options: ['of', 'for', 'with', 'to'], correctAnswer: 0, explanation: 'Accused of' },
      { id: 'u5-12', question: 'His theory is based ____ extensive research.', questionZh: '他的理论____广泛的研究。', options: ['on', 'in', 'at', 'to'], correctAnswer: 0, explanation: 'Based on' },
      { id: 'u5-13', question: 'We should take advantage ____ this opportunity.', questionZh: '我们应该____这个机会。', options: ['of', 'from', 'to', 'for'], correctAnswer: 0, explanation: 'Take advantage of' },
      { id: 'u5-14', question: 'The population is increasing ____.', questionZh: '人口正在迅速____。', options: ['rapidly', 'rapid', 'to rapidly', 'rapidlier'], correctAnswer: 0, explanation: 'Adverb modifies verb' },
      { id: 'u5-15', question: 'She has a strong interest ____ science.', questionZh: '她对科学有强烈的____。', options: ['in', 'on', 'at', 'to'], correctAnswer: 0, explanation: 'Interest in' },
    ],
  },
  {
    id: 'university-6',
    title: 'College English Test 6',
    titleZh: '大学英语测试卷6',
    level: 'university',
    levelName: '大学',
    questions: [
      { id: 'u6-1', question: 'The meeting was put ____ until next week.', questionZh: '会议被____到下周。', options: ['off', 'up', 'down', 'away'], correctAnswer: 0, explanation: 'Put off means postpone' },
      { id: 'u6-2', question: 'His health is getting worse instead of ____.', questionZh: '他的健康越来越差，而不是____。', options: ['better', 'well', 'improving', 'improved'], correctAnswer: 0, explanation: 'Instead of + noun/gerund' },
      { id: 'u6-3', question: 'The team made ____ to the project.', questionZh: '团队为项目____了贡献。', options: ['contributions', 'contribute', 'contributing', 'contributed'], correctAnswer: 0, explanation: 'Make contributions to' },
      { id: 'u6-4', question: 'She took ____ playing piano when she was young.', questionZh: '她年轻的时候____弹钢琴。', options: ['up', 'in', 'on', 'to'], correctAnswer: 0, explanation: 'Take up means begin to learn' },
      { id: 'u6-5', question: 'The company has decided to cut ____ 100 jobs.', questionZh: '公司决定____100个工作岗位。', options: ['off', 'out', 'down', 'back'], correctAnswer: 2, explanation: 'Cut down means reduce' },
      { id: 'u6-6', question: 'I ran ____ an old friend yesterday.', questionZh: '我昨天____一位老朋友。', options: ['into', 'to', 'across', 'over'], correctAnswer: 0, explanation: 'Run into means meet by chance' },
      { id: 'u6-7', question: 'The teacher pointed ____ the importance of reading.', questionZh: '老师____阅读的重要性。', options: ['at', 'to', 'out', 'up'], correctAnswer: 2, explanation: 'Point out means indicate' },
      { id: 'u6-8', question: 'We need to come up ____ a solution.', questionZh: '我们需要____一个解决方案。', options: ['to', 'up with', 'on', 'in'], correctAnswer: 1, explanation: 'Come up with means think of' },
      { id: 'u6-9', question: 'The situation is getting out of ____.', questionZh: '情况正在失去____。', options: ['hand', 'control', 'place', 'way'], correctAnswer: 0, explanation: 'Out of hand means uncontrollable' },
      { id: 'u6-10', question: 'She fell ____ love with him at first sight.', questionZh: '她对他____了一见钟情。', options: ['in', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Fall in love' },
      { id: 'u6-11', question: 'The car broke ____ on the way home.', questionZh: '在回家的路上，车子____了。', options: ['down', 'up', 'off', 'out'], correctAnswer: 0, explanation: 'Break down means stop working' },
      { id: 'u6-12', question: 'Please fill ____ this form.', questionZh: '请____这张表格。', options: ['in', 'out', 'up', 'down'], correctAnswer: 0, explanation: 'Fill in means complete' },
      { id: 'u6-13', question: 'He made ____ for his mistake.', questionZh: '他____了他的错误。', options: ['up', 'off', 'out', 'away'], correctAnswer: 0, explanation: 'Make up means compensate' },
      { id: 'u6-14', question: 'I am looking ____ to hearing from you.', questionZh: '我____收到你的来信。', options: ['forward', 'out', 'up', 'after'], correctAnswer: 0, explanation: 'Look forward to' },
      { id: 'u6-15', question: 'The meeting was called ____ at short notice.', questionZh: '会议是____紧急通知召开的。', options: ['together', 'off', 'out', 'up'], correctAnswer: 0, explanation: 'Called together means convened' },
    ],
  },
  {
    id: 'university-7',
    title: 'College English Test 7',
    titleZh: '大学英语测试卷7',
    level: 'university',
    levelName: '大学',
    questions: [
      { id: 'u7-1', question: 'She came ____ a lot of money.', questionZh: '她____了很多钱。', options: ['into', 'across', 'upon', 'through'], correctAnswer: 0, explanation: 'Come into means inherit' },
      { id: 'u7-2', question: 'The old building was torn ____ last year.', questionZh: '这栋旧建筑去年被____了。', options: ['down', 'up', 'off', 'away'], correctAnswer: 0, explanation: 'Tear down means demolish' },
      { id: 'u7-3', question: 'We must face ____ the challenge.', questionZh: '我们必须____这个挑战。', options: ['up to', 'up', 'down to', 'out to'], correctAnswer: 0, explanation: 'Face up to means accept' },
      { id: 'u7-4', question: 'He was brought ____ by his grandparents.', questionZh: '他是由祖父母____大的。', options: ['up', 'out', 'in', 'off'], correctAnswer: 0, explanation: 'Bring up means raise' },
      { id: 'u7-5', question: 'The proposal was turned ____.', questionZh: '这个建议被____了。', options: ['down', 'up', 'off', 'away'], correctAnswer: 0, explanation: 'Turn down means reject' },
      { id: 'u7-6', question: 'She set ____ a new company last year.', questionZh: '她去年____了一家新公司。', options: ['up', 'out', 'off', 'down'], correctAnswer: 0, explanation: 'Set up means establish' },
      { id: 'u7-7', question: 'The plan was called ____.', questionZh: '这个计划被____了。', options: ['off', 'up', 'out', 'down'], correctAnswer: 0, explanation: 'Call off means cancel' },
      { id: 'u7-8', question: 'He went back ____ his words.', questionZh: '他____他的话。', options: ['on', 'upon', 'over', 'down'], correctAnswer: 0, explanation: 'Go back on means break promise' },
      { id: 'u7-9', question: 'She caught ____ a cold last week.', questionZh: '她上周____了感冒。', options: ['down with', 'up with', 'off with', 'out with'], correctAnswer: 0, explanation: 'Catch down with means become ill' },
      { id: 'u7-10', question: 'The party was put ____ due to the weather.', questionZh: '由于天气原因，聚会被____了。', options: ['off', 'up', 'down', 'away'], correctAnswer: 0, explanation: 'Put off means postpone' },
      { id: 'u7-11', question: 'The minister was accused ____ taking bribes.', questionZh: '部长被____受贿。', options: ['of', 'for', 'with', 'to'], correctAnswer: 0, explanation: 'Accused of' },
      { id: 'u7-12', question: 'I would appreciate ____ if you could keep this confidential.', questionZh: '如果您能保密，我将非常____。', options: ['that', 'this', 'it', 'them'], correctAnswer: 2, explanation: 'Appreciate + it + if clause' },
      { id: 'u7-13', question: 'The chairman insisted that the meeting ____ postponed.', questionZh: '主席坚持会议应该____。', options: ['be', 'is', 'was', 'to be'], correctAnswer: 0, explanation: 'Insist takes subjunctive (be)' },
      { id: 'u7-14', question: 'Had I been informed earlier, I would have taken ____.', questionZh: '如果我早点得到通知，我就____采取了行动。', options: ['action', 'an action', 'actions', 'the action'], correctAnswer: 1, explanation: 'Take action / take an action' },
      { id: 'u7-15', question: 'It is imperative that all staff ____ the new policy immediately.', questionZh: '所有员工____立即遵守新政策。', options: ['follow', 'follows', 'following', 'to follow'], correctAnswer: 0, explanation: 'Subjunctive with imperative uses base form' },
    ],
  },
  {
    id: 'university-8',
    title: 'College English Test 8',
    titleZh: '大学英语测试卷8',
    level: 'university',
    levelName: '大学',
    questions: [
      { id: 'u8-1', question: 'The professor\'s lecture fell far ____ my expectations.', questionZh: '教授的讲座与我的期望____。', options: ['below', 'under', 'beneath', 'down'], correctAnswer: 0, explanation: 'Below expectations is the standard collocation' },
      { id: 'u8-2', question: 'Only after the investigation concluded ____ the truth.', questionZh: '只有在调查结束后，____真相。', options: ['did they learn', 'they learned', 'they learn', 'do they learn'], correctAnswer: 0, explanation: 'Inversion with only after' },
      { id: 'u8-3', question: 'The company is committed to ____ sustainable practices.', questionZh: '公司致力于____可持续实践。', options: ['implementing', 'implement', 'implemented', 'implements'], correctAnswer: 0, explanation: 'Committed to + gerund' },
      { id: 'u8-4', question: 'Not only ____ the project, but also overspent the budget.', questionZh: '不仅____了项目，还超支了预算。', options: ['did he abandon', 'he abandoned', 'he does abandon', 'does he abandon'], correctAnswer: 0, explanation: 'Not only at the beginning triggers inversion' },
      { id: 'u8-5', question: 'Whatever ____, we must stay united.', questionZh: '无论发生____，我们必须保持团结。', options: ['happens', 'happened', 'to happen', 'happening'], correctAnswer: 0, explanation: 'Whatever + verb (no tense change)' },
      { id: 'u8-6', question: 'The increase in demand has resulted ____ a rise in price.', questionZh: '需求的增加导致价格上涨____。', options: ['from', 'in', 'with', 'on'], correctAnswer: 1, explanation: 'Result in means cause' },
      { id: 'u8-7', question: 'I am looking forward ____ you at the conference.', questionZh: '我期待在会议上____你。', options: ['meet', 'meeting', 'to meet', 'to meeting'], correctAnswer: 2, explanation: 'Look forward to + infinitive' },
      { id: 'u8-8', question: 'The committee has approved the proposal ____ objection.', questionZh: '委员会批准了提案，没有____反对意见。', options: ['with', 'without', 'from', 'to'], correctAnswer: 1, explanation: 'Without + noun' },
      { id: 'u8-9', question: 'She lost herself ____ the beauty of the sunset.', questionZh: '她沉浸____日落的美丽中。', options: ['in', 'to', 'with', 'at'], correctAnswer: 0, explanation: 'Lost in means immersed in' },
      { id: 'u8-10', question: 'The new policy will have a significant impact ____ the economy.', questionZh: '新政策将对经济产生重大____。', options: ['on', 'to', 'with', 'for'], correctAnswer: 0, explanation: 'Impact on is correct' },
      { id: 'u8-11', question: 'He was determined to succeed ____ all odds.', questionZh: '他决心____一切困难取得成功。', options: ['against', 'despite', 'though', 'although'], correctAnswer: 0, explanation: 'Against all odds means despite difficulties' },
      { id: 'u8-12', question: 'The scientist devoted her life ____ finding a cure.', questionZh: '这位科学家献身于____治愈方法。', options: ['to finding', 'find', 'finding', 'to find'], correctAnswer: 0, explanation: 'Devote to + gerund' },
      { id: 'u8-13', question: 'The company is seeking ways to cut ____ costs.', questionZh: '公司正在寻找方法____成本。', options: ['down', 'off', 'back', 'out'], correctAnswer: 0, explanation: 'Cut down means reduce' },
      { id: 'u8-14', question: 'Her success is attributable ____ her hard work.', questionZh: '她的成功归____她的努力工作。', options: ['to', 'for', 'with', 'by'], correctAnswer: 0, explanation: 'Attributable to means due to' },
      { id: 'u8-15', question: 'I am not accustomed ____ such treatment.', questionZh: '我不习惯____这种待遇。', options: ['to receive', 'to receiving', 'receiving', 'receive'], correctAnswer: 1, explanation: 'Accustomed to + gerund' },
    ],
  },
);

rawExams.push(...megaExamPapers); // content workstream C: +120 new exam papers
rawExams.push(...megaExamPapers2); // content workstream B: +315 new exam papers
rawExams.push(...examsExpansion1);
rawExams.push(...examsExpansion2);

// 11 个此前未接入的数据集已通过 index.ts 的 examBanksAggregate 汇入 exams（954 项）；此处使用未调参副本，保证去重计数不变。
// 已编写但此前未被引用的试卷库（v7 系列 + 各学段完整/套卷）
rawExams.push(...(rawExamBanksForUi as unknown as ExamPaper[]));

// expanded-papers 与基础试卷存在 junior-6 / senior-6 等重复 ID，统一加前缀重编号
rawExams.push(
  ...expandedExams.map((paper) => ({
    ...paper,
    id: `xp-${paper.id}`,
    questions: paper.questions.map((q) => ({ ...q, id: `xp-${q.id}` })),
  })) as unknown as ExamPaper[],
);

// 完形填空 / 翻译 / 写作题库（不同结构）映射为单题试卷后并入
const EXAM_LEVEL_NAMES: Record<'elementary' | 'junior' | 'senior' | 'university', string> = {
  elementary: '小学',
  junior: '初中',
  senior: '高中',
  university: '大学',
};

const clozePapers: ExamPaper[] = clozeTests500.map((c) => {
  const answerIndex = c.options.indexOf(c.blank);
  return {
    id: `cloze-${c.id}`,
    title: `Cloze Test: ${c.category}`,
    titleZh: `完形填空：${c.category}`,
    level: c.level,
    levelName: EXAM_LEVEL_NAMES[c.level],
    questions: [
      {
        id: `${c.id}-q1`,
        question: c.text,
        questionZh: c.textZh,
        options: c.options,
        correctAnswer: answerIndex >= 0 ? answerIndex : 0,
        explanation: c.explanation,
      },
    ],
  };
});

const translationPapers: ExamPaper[] = translationQuestions500.map((t) => ({
  id: `trans-${t.id}`,
  title: `Translation: ${t.category}`,
  titleZh: `翻译：${t.category}`,
  level: t.level,
  levelName: EXAM_LEVEL_NAMES[t.level],
  questions: [
    {
      id: `${t.id}-q1`,
      question: `Translate: ${t.source}`,
      questionZh: `翻译：${t.source}`,
      options: [t.target],
      correctAnswer: 0,
      explanation: t.notes,
    },
  ],
}));

const writingPapers: ExamPaper[] = writingPrompts500.map((w) => ({
  id: `writing-${w.id}`,
  title: `Writing: ${w.category}`,
  titleZh: `写作：${w.category}`,
  level: w.level,
  levelName: EXAM_LEVEL_NAMES[w.level],
  questions: [
    {
      id: `${w.id}-q1`,
      question: w.prompt,
      questionZh: w.promptZh,
      options: ['Write your response'],
      correctAnswer: 0,
      explanation: w.rubric.join('; '),
    },
  ],
}));

rawExams.push(...clozePapers, ...translationPapers, ...writingPapers);

// Content workstream A: new curated papers (110 exam-family papers + 20 papers
// of extra unique questions for the thinnest families).
rawExams.push(...megaExamPapers3, ...megaUniqueExamPapers3);

// Content workstream B: keep every original paper (tests rely on them), flag
// single-question pseudo-papers, and expose grouped real practice papers.
// Content workstream A: dedupe exact duplicates and annotate optionsZh/type.
const assembledExams = applyExamExplanationEnrichment(applyOpenQuestionGuidance(applyExamContentV8(enhanceExamPapers(repairExamPapers([...rawExams, ...megaExamPapers4, ...megaExamPapers5])))));

// Parameter tuning for the UI exam aggregate. Papers whose explanations name
// an option letter keep their original slot (a swap would make them false);
// all other four-option MCQs are balanced globally. Explanations quote answer
// text, so swapping text and gloss together keeps them correct.
const allExamQuestions = assembledExams.flatMap((paper) => paper.questions);
const normalized = (text: string) => String(text || '').replace(/\s+/g, ' ').trim().toLowerCase();
// Two questions with the same stem and the same option set in a different
// order are distinct content items; swapping their slots would make their
// dedupe keys collide, so those items are left alone.
const contentKey = (question: ExamQuestion) =>
  `${normalized(question.question)}||${[...question.options].map(normalized).sort().join('|')}`;
const contentFrequency = new Map<string, number>();
for (const question of allExamQuestions) {
  const key = contentKey(question);
  contentFrequency.set(key, (contentFrequency.get(key) || 0) + 1);
}
const balancedExamQuestions = rebalanceAnswerIndices(
  allExamQuestions,
  (question) => !citesOptionLetter(question.explanation) && contentFrequency.get(contentKey(question)) === 1,
);
let examQuestionCursor = 0;
const balancedExams: ExamPaper[] = assembledExams.map((paper) => ({
  ...paper,
  questions: paper.questions.map(() => {
    const balanced = balancedExamQuestions[examQuestionCursor++];
    const difficulty = normalizeDifficultyLabel(balanced.difficulty);
    return difficulty === balanced.difficulty ? balanced : { ...balanced, difficulty };
  }),
}));
// Final data-quality pass: no two questions share the same explanation string.
// Only `explanation` / `explanationZh` are rewritten; ids, stems, options,
// answer keys, types and paper structure stay exactly as balanced above.
export const exams: ExamPaper[] = diversifyExamPapers(balancedExams);
export { getPracticeExamPapers } from './exams/paperEnhancer';

// 获取所有级别
export const getExamLevels = () => {
  return [
    { id: 'elementary', name: '小学', nameEn: 'Elementary', color: 'bg-green-500' },
    { id: 'junior', name: '初中', nameEn: 'Junior High', color: 'bg-blue-500' },
    { id: 'senior', name: '高中', nameEn: 'Senior High', color: 'bg-purple-500' },
    { id: 'university', name: '大学', nameEn: 'University', color: 'bg-amber-500' },
  ];
};
