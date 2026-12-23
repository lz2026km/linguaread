import { tedTalksV7 } from './ted-talks-v7';
import { newsBroadcastsV7 } from './news-broadcasts-v7';
import { academicLecturesV7 } from './academic-lectures-v7';
import { dailyConversationsV7 } from './daily-conversations-v7';
import { academicLectures20 } from './academic-lectures-20';
import { academicLecturesV2Extended } from './academic-lectures-v2-30';
import { advancedListeningLessons } from './advanced-20';
import { advancedDialogues30 } from './advanced-dialogues-30';
import { beginnerListening30 } from './beginner-30';
import { businessDialoguesExtended } from './business-dialogues-30';
import { conversationsReal } from './conversations-real';
import { expertListening20 } from './expert-20';
import { intermediateListeningLessons } from './intermediate-30';
import { intermediateAdvancedListening30 } from './intermediate-advanced-30';
import { lecturesReal } from './lectures-real';
import { podcastsReal } from './podcasts-real';
import { megaListeningLessons } from './mega-lessons';
import { megaListeningLessons2 } from './mega-lessons-2';
import { megaListeningLessons3 } from './mega-lessons-3';
import { megaListeningLessons4 } from './mega-lessons-4';
import { megaListeningLessons5 } from './mega-lessons-5';
import { withSynthesizedAudio, type AudioEnabledLesson } from './listeningAudioHelper';
import { enhanceListeningLessons } from './listeningQualityFix';
import { repairListeningDeep } from './listeningDeepQualityFix';
import { applyListeningExplanationEnrichment } from './explanationEnrichment';
import { repairListeningTitles } from './listeningTitleRepair';
import { articles } from '../articles';
import { readingComprehensions } from '../reading/readingComprehensions';
import { dedupeParagraphEntries, paragraphSet, countEnglishWords } from '../quality/paragraphVariants';
import { rebalanceAnswerIndices } from '../parameterBalance';
import { diversifyQuestions } from '../exams/explanationDiversify';

export interface ComprehensionQuestion {
  id: string;
  question: string;
  questionZh: string;
  options: string[];
  optionsZh: string[];
  correctAnswer: number;
  explanation: string;
  explanationZh: string;
}

export interface TranscriptSegment {
  id: string;
  text: string;
  textZh: string;
  startTime: number;
  endTime: number;
  words: string[];
}

export interface ListeningLesson {
  id: string;
  title: string;
  titleZh: string;
  level: string;
  duration: number;
  category: 'dialogue' | 'lecture' | 'news' | 'story' | 'interview' | 'discussion';
  categoryZh: string;
  transcript: string;
  transcriptZh: string;
  segments: TranscriptSegment[];
  questions: ComprehensionQuestion[];
  vocabulary: { word: string; meaning: string }[];
  /** TTS fallback URL (`tts://en/<id>`) when no audio file is bundled. */
  audioUrl?: string;
  audioSynthesized?: true;
}

const rawListeningLessons: ListeningLesson[] = withSynthesizedAudio(enhanceListeningLessons(repairListeningTitles([
  ...megaListeningLessons,
  ...megaListeningLessons2,
  ...megaListeningLessons3,
  ...megaListeningLessons4,
  ...megaListeningLessons5,
  // ===== BEGINNER =====
  {
    id: 'b001',
    title: 'At the Coffee Shop',
    titleZh: '在咖啡店',
    level: 'beginner',
    duration: 60,
    category: 'dialogue',
    categoryZh: '对话',
    transcript: 'Good morning! What can I get for you? Good morning! I would like a medium latte, please. Sure thing. Would you like any flavoring? Yes, please. Could I get vanilla? Absolutely. And what size? Medium, please. That will be four dollars fifty. Here you go. Thank you! Have a nice day!',
    transcriptZh: '早上好！您需要点什么？早上好！请给我一杯中杯拿铁。好的。您需要加什么口味吗？是的，请加香草。当然可以。什么规格？中杯，谢谢。一共是4.50美元。给你。谢谢！祝您愉快！',
    segments: [
      { id: 's1', text: 'Good morning! What can I get for you?', textZh: '早上好！您需要点什么？', startTime: 0, endTime: 3, words: ['Good', 'morning', 'What', 'can', 'I', 'get', 'for', 'you'] },
      { id: 's2', text: 'Good morning! I would like a medium latte, please.', textZh: '早上好！请给我一杯中杯拿铁。', startTime: 3, endTime: 7, words: ['Good', 'morning', 'I', 'would', 'like', 'a', 'medium', 'latte', 'please'] },
      { id: 's3', text: 'Sure thing. Would you like any flavoring?', textZh: '好的。您需要加什么口味吗？', startTime: 7, endTime: 10, words: ['Sure', 'thing', 'Would', 'you', 'like', 'any', 'flavoring'] },
      { id: 's4', text: 'Yes, please. Could I get vanilla?', textZh: '是的，请加香草。', startTime: 10, endTime: 13, words: ['Yes', 'please', 'Could', 'I', 'get', 'vanilla'] },
      { id: 's5', text: 'Absolutely. And what size?', textZh: '当然可以。什么规格？', startTime: 13, endTime: 15, words: ['Absolutely', 'And', 'what', 'size'] },
      { id: 's6', text: 'Medium, please.', textZh: '中杯，谢谢。', startTime: 15, endTime: 17, words: ['Medium', 'please'] },
      { id: 's7', text: 'That will be four dollars fifty.', textZh: '一共是4.50美元。', startTime: 17, endTime: 20, words: ['That', 'will', 'be', 'four', 'dollars', 'fifty'] },
      { id: 's8', text: 'Here you go. Thank you! Have a nice day!', textZh: '给你。谢谢！祝您愉快！', startTime: 20, endTime: 24, words: ['Here', 'you', 'go', 'Thank', 'you', 'Have', 'a', 'nice', 'day'] },
    ],
    questions: [
      { id: 'q1', question: 'What does the customer order?', questionZh: '顾客点了什么？', options: ['A black coffee', 'A medium latte', 'A cappuccino', 'An espresso'], optionsZh: ['黑咖啡', '中杯拿铁', '卡布奇诺', '浓缩咖啡'], correctAnswer: 1, explanation: 'The customer says "I would like a medium latte."', explanationZh: '顾客说"我要一杯中杯拿铁"。' },
      { id: 'q2', question: 'What flavor does the customer add?', questionZh: '顾客加了什么口味？', options: ['Caramel', 'Hazelnut', 'Vanilla', 'Mocha'], optionsZh: ['焦糖', '榛果', '香草', '摩卡'], correctAnswer: 2, explanation: 'The customer asks "Could I get vanilla?"', explanationZh: '顾客说"可以加香草吗？"' },
      { id: 'q3', question: 'How much does the latte cost?', questionZh: '拿铁多少钱？', options: ['$3.50', '$4.00', '$4.50', '$5.00'], optionsZh: ['3.50美元', '4.00美元', '4.50美元', '5.00美元'], correctAnswer: 2, explanation: 'The barista says "That will be four dollars fifty."', explanationZh: '店员说"一共是4.50美元"。' },
    ],
    vocabulary: [
      { word: 'latte', meaning: '拿铁咖啡' },
      { word: 'medium', meaning: '中杯' },
      { word: 'flavoring', meaning: '调味料' },
      { word: 'vanilla', meaning: '香草' },
    ],
  },
  {
    id: 'b002',
    title: 'Going to the Doctor',
    titleZh: '去看医生',
    level: 'beginner',
    duration: 75,
    category: 'dialogue',
    categoryZh: '对话',
    transcript: 'Hello, what seems to be the problem? Good morning, doctor. I have a bad headache and a sore throat. How long have you been feeling this way? Since yesterday morning. Do you have a fever? Let me check your temperature. Yes, you have a slight fever of 99.5 degrees. I am going to prescribe some medicine for you. Take it three times a day after meals.',
    transcriptZh: '你好，有什么问题吗？早上好，医生。我头疼得厉害，嗓子也疼。你这种感觉多久了？从昨天早上开始的。你发烧吗？让我量一下你的体温。是的，你有点低烧，99.5度。我会给你开一些药。一天三次，饭后服用。',
    segments: [
      { id: 's1', text: 'Hello, what seems to be the problem?', textZh: '你好，有什么问题吗？', startTime: 0, endTime: 3, words: ['Hello', 'what', 'seems', 'to', 'be', 'the', 'problem'] },
      { id: 's2', text: 'Good morning, doctor. I have a bad headache and a sore throat.', textZh: '早上好，医生。我头疼得厉害，嗓子也疼。', startTime: 3, endTime: 8, words: ['Good', 'morning', 'doctor', 'I', 'have', 'a', 'bad', 'headache', 'and', 'a', 'sore', 'throat'] },
      { id: 's3', text: 'How long have you been feeling this way?', textZh: '你这种感觉多久了？', startTime: 8, endTime: 11, words: ['How', 'long', 'have', 'you', 'been', 'feeling', 'this', 'way'] },
      { id: 's4', text: 'Since yesterday morning.', textZh: '从昨天早上开始的。', startTime: 11, endTime: 13, words: ['Since', 'yesterday', 'morning'] },
      { id: 's5', text: 'Do you have a fever? Let me check your temperature.', textZh: '你发烧吗？让我量一下你的体温。', startTime: 13, endTime: 17, words: ['Do', 'you', 'have', 'a', 'fever', 'Let', 'me', 'check', 'your', 'temperature'] },
      { id: 's6', text: 'Yes, you have a slight fever of 99.5 degrees.', textZh: '是的，你有点低烧，99.5度。', startTime: 17, endTime: 21, words: ['Yes', 'you', 'have', 'a', 'slight', 'fever', 'of', '99.5', 'degrees'] },
      { id: 's7', text: 'I am going to prescribe some medicine for you.', textZh: '我会给你开一些药。', startTime: 21, endTime: 24, words: ['I', 'am', 'going', 'to', 'prescribe', 'some', 'medicine', 'for', 'you'] },
      { id: 's8', text: 'Take it three times a day after meals.', textZh: '一天三次，饭后服用。', startTime: 24, endTime: 27, words: ['Take', 'it', 'three', 'times', 'a', 'day', 'after', 'meals'] },
    ],
    questions: [
      { id: 'q1', question: 'What are the patient\'s symptoms?', questionZh: '病人的症状是什么？', options: ['A cough and fever', 'A headache and sore throat', 'Stomach pain and nausea', 'Back pain and dizziness'], optionsZh: ['咳嗽和发烧', '头疼和嗓子疼', '胃痛和恶心', '背痛和头晕'], correctAnswer: 1, explanation: 'The patient says "I have a bad headache and a sore throat."', explanationZh: '病人说"我头疼得厉害，嗓子也疼"。' },
      { id: 'q2', question: 'What is the patient\'s temperature?', questionZh: '病人的体温是多少？', options: ['98.6 degrees', '99.0 degrees', '99.5 degrees', '100.2 degrees'], optionsZh: ['98.6度', '99.0度', '99.5度', '100.2度'], correctAnswer: 2, explanation: 'The doctor says "You have a slight fever of 99.5 degrees."', explanationZh: '医生说"你有点低烧，99.5度"。' },
      { id: 'q3', question: 'How often should the patient take the medicine?', questionZh: '病人应该多久服药一次？', options: ['Once a day', 'Twice a day', 'Three times a day', 'Four times a day'], optionsZh: ['一天一次', '一天两次', '一天三次', '一天四次'], correctAnswer: 2, explanation: 'The doctor says "Take it three times a day after meals."', explanationZh: '医生说"一天三次，饭后服用"。' },
    ],
    vocabulary: [
      { word: 'headache', meaning: '头疼' },
      { word: 'sore throat', meaning: '嗓子疼' },
      { word: 'fever', meaning: '发烧' },
      { word: 'prescribe', meaning: '开处方' },
      { word: 'temperature', meaning: '体温' },
    ],
  },
  {
    id: 'b003',
    title: 'Weather Forecast',
    titleZh: '天气预报',
    level: 'beginner',
    duration: 50,
    category: 'news',
    categoryZh: '新闻',
    transcript: 'Here is today\'s weather forecast. Good morning everyone! Today will be sunny with a high of 75 degrees. Tomorrow, expect some clouds and a chance of rain in the afternoon. The temperature will drop to around 65 degrees. For the weekend, we are expecting clear skies and warm temperatures. Perfect weather for outdoor activities!',
    transcriptZh: '以下是今天的天气预报。大家早上好！今天天气晴朗，最高温度75度。明天预计有一些云，下午可能有雨。温度将降至65度左右。周末预计晴朗温暖。非常适合户外活动！',
    segments: [
      { id: 's1', text: 'Here is today\'s weather forecast.', textZh: '以下是今天的天气预报。', startTime: 0, endTime: 3, words: ['Here', 'is', 'today\'s', 'weather', 'forecast'] },
      { id: 's2', text: 'Good morning everyone!', textZh: '大家早上好！', startTime: 3, endTime: 5, words: ['Good', 'morning', 'everyone'] },
      { id: 's3', text: 'Today will be sunny with a high of 75 degrees.', textZh: '今天天气晴朗，最高温度75度。', startTime: 5, endTime: 9, words: ['Today', 'will', 'be', 'sunny', 'with', 'a', 'high', 'of', '75', 'degrees'] },
      { id: 's4', text: 'Tomorrow, expect some clouds and a chance of rain in the afternoon.', textZh: '明天预计有一些云，下午可能有雨。', startTime: 9, endTime: 14, words: ['Tomorrow', 'expect', 'some', 'clouds', 'and', 'a', 'chance', 'of', 'rain', 'in', 'the', 'afternoon'] },
      { id: 's5', text: 'The temperature will drop to around 65 degrees.', textZh: '温度将降至65度左右。', startTime: 14, endTime: 18, words: ['The', 'temperature', 'will', 'drop', 'to', 'around', '65', 'degrees'] },
      { id: 's6', text: 'For the weekend, we are expecting clear skies and warm temperatures.', textZh: '周末预计晴朗温暖。', startTime: 18, endTime: 23, words: ['For', 'the', 'weekend', 'we', 'are', 'expecting', 'clear', 'skies', 'and', 'warm', 'temperatures'] },
      { id: 's7', text: 'Perfect weather for outdoor activities!', textZh: '非常适合户外活动！', startTime: 23, endTime: 26, words: ['Perfect', 'weather', 'for', 'outdoor', 'activities'] },
    ],
    questions: [
      { id: 'q1', question: 'What is today\'s weather?', questionZh: '今天天气怎么样？', options: ['Rainy', 'Cloudy', 'Sunny', 'Snowy'], optionsZh: ['下雨', '多云', '晴朗', '下雪'], correctAnswer: 2, explanation: 'The forecast says "Today will be sunny."', explanationZh: '天气预报说"今天天气晴朗"。' },
      { id: 'q2', question: 'What will happen tomorrow afternoon?', questionZh: '明天下午会怎样？', options: ['It will be sunny', 'It will rain', 'It will snow', 'It will be windy'], optionsZh: ['会是晴天', '会下雨', '会下雪', '会刮风'], correctAnswer: 1, explanation: 'The forecast mentions "a chance of rain in the afternoon."', explanationZh: '天气预报提到"下午可能有雨"。' },
      { id: 'q3', question: 'What is the weekend forecast?', questionZh: '周末天气预报是什么？', options: ['Rainy and cold', 'Clear and warm', 'Cloudy and cool', 'Stormy'], optionsZh: ['下雨且冷', '晴朗且暖', '多云且凉', '暴风雨'], correctAnswer: 1, explanation: 'The forecast says "clear skies and warm temperatures."', explanationZh: '天气预报说"晴朗温暖"。' },
    ],
    vocabulary: [
      { word: 'forecast', meaning: '预报' },
      { word: 'sunny', meaning: '晴朗的' },
      { word: 'temperature', meaning: '温度' },
      { word: 'outdoor', meaning: '户外的' },
    ],
  },
  {
    id: 'b004',
    title: 'My Pet Dog',
    titleZh: '我的宠物狗',
    level: 'beginner',
    duration: 55,
    category: 'story',
    categoryZh: '故事',
    transcript: 'I have a pet dog named Buddy. He is a golden retriever and he is three years old. Every morning, I take him for a walk in the park. He loves to play fetch with a tennis ball. Buddy is very friendly. He likes to meet other dogs and people. At night, he sleeps on his bed next to my bed. Buddy is my best friend.',
    transcriptZh: '我有一只宠物狗叫巴迪。它是一只金毛犬，今年三岁。每天早上，我带它去公园散步。它喜欢玩接球游戏。巴迪非常友好。它喜欢接触其他狗和人。晚上，它睡在我床边的自己的床上。巴迪是我最好的朋友。',
    segments: [
      { id: 's1', text: 'I have a pet dog named Buddy.', textZh: '我有一只宠物狗叫巴迪。', startTime: 0, endTime: 3, words: ['I', 'have', 'a', 'pet', 'dog', 'named', 'Buddy'] },
      { id: 's2', text: 'He is a golden retriever and he is three years old.', textZh: '它是一只金毛犬，今年三岁。', startTime: 3, endTime: 7, words: ['He', 'is', 'a', 'golden', 'retriever', 'and', 'he', 'is', 'three', 'years', 'old'] },
      { id: 's3', text: 'Every morning, I take him for a walk in the park.', textZh: '每天早上，我带它去公园散步。', startTime: 7, endTime: 11, words: ['Every', 'morning', 'I', 'take', 'him', 'for', 'a', 'walk', 'in', 'the', 'park'] },
      { id: 's4', text: 'He loves to play fetch with a tennis ball.', textZh: '它喜欢玩接球游戏。', startTime: 11, endTime: 14, words: ['He', 'loves', 'to', 'play', 'fetch', 'with', 'a', 'tennis', 'ball'] },
      { id: 's5', text: 'Buddy is very friendly.', textZh: '巴迪非常友好。', startTime: 14, endTime: 16, words: ['Buddy', 'is', 'very', 'friendly'] },
      { id: 's6', text: 'He likes to meet other dogs and people.', textZh: '它喜欢接触其他狗和人。', startTime: 16, endTime: 19, words: ['He', 'likes', 'to', 'meet', 'other', 'dogs', 'and', 'people'] },
      { id: 's7', text: 'At night, he sleeps on his bed next to my bed.', textZh: '晚上，它睡在我床边的自己的床上。', startTime: 19, endTime: 23, words: ['At', 'night', 'he', 'sleeps', 'on', 'his', 'bed', 'next', 'to', 'my', 'bed'] },
      { id: 's8', text: 'Buddy is my best friend.', textZh: '巴迪是我最好的朋友。', startTime: 23, endTime: 26, words: ['Buddy', 'is', 'my', 'best', 'friend'] },
    ],
    questions: [
      { id: 'q1', question: 'What kind of dog is Buddy?', questionZh: '巴迪是什么品种的狗？', options: ['A poodle', 'A golden retriever', 'A bulldog', 'A husky'], optionsZh: ['贵宾犬', '金毛犬', '斗牛犬', '哈士奇'], correctAnswer: 1, explanation: 'The speaker says "He is a golden retriever."', explanationZh: '说话者说"它是一只金毛犬"。' },
      { id: 'q2', question: 'What does Buddy like to play?', questionZh: '巴迪喜欢玩什么？', options: ['Hide and seek', 'Fetch with a tennis ball', 'Tug of war', 'Soccer'], optionsZh: ['捉迷藏', '用网球玩接球', '拔河', '足球'], correctAnswer: 1, explanation: 'The speaker says "He loves to play fetch with a tennis ball."', explanationZh: '说话者说"它喜欢用网球玩接球游戏"。' },
      { id: 'q3', question: 'Where does Buddy sleep?', questionZh: '巴迪睡在哪里？', options: ['Outside', 'On the couch', 'On his bed next to the speaker\'s bed', 'In the kitchen'], optionsZh: ['外面', '沙发上', '说话者床边的床上', '厨房里'], correctAnswer: 2, explanation: 'The speaker says "he sleeps on his bed next to my bed."', explanationZh: '说话者说"它睡在我床边的自己的床上"。' },
    ],
    vocabulary: [
      { word: 'golden retriever', meaning: '金毛犬' },
      { word: 'fetch', meaning: '接球游戏' },
      { word: 'friendly', meaning: '友好的' },
      { word: 'pet', meaning: '宠物' },
    ],
  },
  {
    id: 'b005',
    title: 'Grocery Shopping',
    titleZh: '超市购物',
    level: 'beginner',
    duration: 65,
    category: 'dialogue',
    categoryZh: '对话',
    transcript: 'Excuse me, where can I find the milk? The milk is in aisle five, on the right side. Thank you. I am also looking for fresh apples. The produce section is at the back of the store. How much are these apples? They are one dollar ninety-nine per pound. Great, I will take two pounds. Is there anything else I can help you with? No, that is all. Thank you very much! You are welcome!',
    transcriptZh: '请问，牛奶在哪里？牛奶在第五通道，右边。谢谢。我还在找新鲜苹果。农产品区在商店后面。这些苹果多少钱？1.99美元一磅。好的，我要两磅。还有什么需要帮忙的吗？没有了，就这些。非常感谢！不客气！',
    segments: [
      { id: 's1', text: 'Excuse me, where can I find the milk?', textZh: '请问，牛奶在哪里？', startTime: 0, endTime: 3, words: ['Excuse', 'me', 'where', 'can', 'I', 'find', 'the', 'milk'] },
      { id: 's2', text: 'The milk is in aisle five, on the right side.', textZh: '牛奶在第五通道，右边。', startTime: 3, endTime: 7, words: ['The', 'milk', 'is', 'in', 'aisle', 'five', 'on', 'the', 'right', 'side'] },
      { id: 's3', text: 'Thank you. I am also looking for fresh apples.', textZh: '谢谢。我还在找新鲜苹果。', startTime: 7, endTime: 11, words: ['Thank', 'you', 'I', 'am', 'also', 'looking', 'for', 'fresh', 'apples'] },
      { id: 's4', text: 'The produce section is at the back of the store.', textZh: '农产品区在商店后面。', startTime: 11, endTime: 15, words: ['The', 'produce', 'section', 'is', 'at', 'the', 'back', 'of', 'the', 'store'] },
      { id: 's5', text: 'How much are these apples?', textZh: '这些苹果多少钱？', startTime: 15, endTime: 17, words: ['How', 'much', 'are', 'these', 'apples'] },
      { id: 's6', text: 'They are one dollar ninety-nine per pound.', textZh: '1.99美元一磅。', startTime: 17, endTime: 20, words: ['They', 'are', 'one', 'dollar', 'ninety-nine', 'per', 'pound'] },
      { id: 's7', text: 'Great, I will take two pounds.', textZh: '好的，我要两磅。', startTime: 20, endTime: 22, words: ['Great', 'I', 'will', 'take', 'two', 'pounds'] },
      { id: 's8', text: 'Is there anything else I can help you with?', textZh: '还有什么需要帮忙的吗？', startTime: 22, endTime: 25, words: ['Is', 'there', 'anything', 'else', 'I', 'can', 'help', 'you', 'with'] },
      { id: 's9', text: 'No, that is all. Thank you very much!', textZh: '没有了，就这些。非常感谢！', startTime: 25, endTime: 28, words: ['No', 'that', 'is', 'all', 'Thank', 'you', 'very', 'much'] },
      { id: 's10', text: 'You are welcome!', textZh: '不客气！', startTime: 28, endTime: 30, words: ['You', 'are', 'welcome'] },
    ],
    questions: [
      { id: 'q1', question: 'Where is the milk located?', questionZh: '牛奶在哪里？', options: ['Aisle 3', 'Aisle 5', 'Aisle 7', 'Aisle 9'], optionsZh: ['第3通道', '第5通道', '第7通道', '第9通道'], correctAnswer: 1, explanation: 'The clerk says "The milk is in aisle five."', explanationZh: '店员说"牛奶在第五通道"。' },
      { id: 'q2', question: 'How much do the apples cost?', questionZh: '苹果多少钱？', options: ['$0.99 per pound', '$1.50 per pound', '$1.99 per pound', '$2.99 per pound'], optionsZh: ['0.99美元/磅', '1.50美元/磅', '1.99美元/磅', '2.99美元/磅'], correctAnswer: 2, explanation: 'The clerk says "They are one dollar ninety-nine per pound."', explanationZh: '店员说"1.99美元一磅"。' },
      { id: 'q3', question: 'How many pounds of apples does the customer buy?', questionZh: '顾客买了多少磅苹果？', options: ['One pound', 'Two pounds', 'Three pounds', 'Four pounds'], optionsZh: ['一磅', '两磅', '三磅', '四磅'], correctAnswer: 1, explanation: 'The customer says "I will take two pounds."', explanationZh: '顾客说"我要两磅"。' },
    ],
    vocabulary: [
      { word: 'aisle', meaning: '通道' },
      { word: 'produce', meaning: '农产品' },
      { word: 'per pound', meaning: '每磅' },
      { word: 'section', meaning: '区域' },
    ],
  },
  // ===== INTERMEDIATE =====
  {
    id: 'i001',
    title: 'Climate Change Discussion',
    titleZh: '气候变化讨论',
    level: 'intermediate',
    duration: 120,
    category: 'discussion',
    categoryZh: '讨论',
    transcript: 'Today we are going to discuss the impact of climate change on global food production. According to recent studies, rising temperatures could reduce wheat yields by up to 25 percent by 2050. This is particularly concerning for developing nations that rely heavily on agriculture. However, some scientists argue that new drought-resistant crop varieties could help offset these losses. The key question is whether we can develop and distribute these technologies quickly enough to make a difference.',
    transcriptZh: '今天我们将讨论气候变化对全球粮食生产的影响。根据最近的研究，到2050年，气温上升可能导致小麦产量减少多达25%。这对严重依赖农业的发展中国家尤其令人担忧。然而，一些科学家认为，新的抗旱作物品种可以帮助弥补这些损失。关键问题是我们能否足够快地开发和分发这些技术来产生影响。',
    segments: [
      { id: 's1', text: 'Today we are going to discuss the impact of climate change on global food production.', textZh: '今天我们将讨论气候变化对全球粮食生产的影响。', startTime: 0, endTime: 8, words: ['Today', 'we', 'are', 'going', 'to', 'discuss', 'the', 'impact', 'of', 'climate', 'change', 'on', 'global', 'food', 'production'] },
      { id: 's2', text: 'According to recent studies, rising temperatures could reduce wheat yields by up to 25 percent by 2050.', textZh: '根据最近的研究，到2050年，气温上升可能导致小麦产量减少多达25%。', startTime: 8, endTime: 18, words: ['According', 'to', 'recent', 'studies', 'rising', 'temperatures', 'could', 'reduce', 'wheat', 'yields', 'by', 'up', 'to', '25', 'percent', 'by', '2050'] },
      { id: 's3', text: 'This is particularly concerning for developing nations that rely heavily on agriculture.', textZh: '这对严重依赖农业的发展中国家尤其令人担忧。', startTime: 18, endTime: 26, words: ['This', 'is', 'particularly', 'concerning', 'for', 'developing', 'nations', 'that', 'rely', 'heavily', 'on', 'agriculture'] },
      { id: 's4', text: 'However, some scientists argue that new drought-resistant crop varieties could help offset these losses.', textZh: '然而，一些科学家认为，新的抗旱作物品种可以帮助弥补这些损失。', startTime: 26, endTime: 35, words: ['However', 'some', 'scientists', 'argue', 'that', 'new', 'drought-resistant', 'crop', 'varieties', 'could', 'help', 'offset', 'these', 'losses'] },
      { id: 's5', text: 'The key question is whether we can develop and distribute these technologies quickly enough to make a difference.', textZh: '关键问题是我们能否足够快地开发和分发这些技术来产生影响。', startTime: 35, endTime: 45, words: ['The', 'key', 'question', 'is', 'whether', 'we', 'can', 'develop', 'and', 'distribute', 'these', 'technologies', 'quickly', 'enough', 'to', 'make', 'a', 'difference'] },
    ],
    questions: [
      { id: 'q1', question: 'How much could wheat yields decrease by 2050?', questionZh: '到2050年小麦产量可能减少多少？', options: ['Up to 10%', 'Up to 15%', 'Up to 25%', 'Up to 50%'], optionsZh: ['最多10%', '最多15%', '最多25%', '最多50%'], correctAnswer: 2, explanation: 'The speaker mentions "reduce wheat yields by up to 25 percent."', explanationZh: '说话者提到"减少多达25%"。' },
      { id: 'q2', question: 'Which nations are most affected?', questionZh: '哪些国家受影响最大？', options: ['Developed nations', 'Island nations', 'Developing nations', 'European nations'], optionsZh: ['发达国家', '岛国', '发展中国家', '欧洲国家'], correctAnswer: 2, explanation: 'The speaker says "particularly concerning for developing nations."', explanationZh: '说话者说"对发展中国家尤其令人担忧"。' },
      { id: 'q3', question: 'What could help offset crop losses?', questionZh: '什么可以帮助弥补作物损失？', options: ['More pesticides', 'Drought-resistant crop varieties', 'Better irrigation', 'Importing food'], optionsZh: ['更多杀虫剂', '抗旱作物品种', '更好的灌溉', '进口食物'], correctAnswer: 1, explanation: 'The speaker mentions "new drought-resistant crop varieties."', explanationZh: '说话者提到"新的抗旱作物品种"。' },
    ],
    vocabulary: [
      { word: 'yield', meaning: '产量' },
      { word: 'drought-resistant', meaning: '抗旱的' },
      { word: 'offset', meaning: '弥补' },
      { word: 'agriculture', meaning: '农业' },
      { word: 'distribute', meaning: '分发' },
    ],
  },
  {
    id: 'i002',
    title: 'Interview with a Software Engineer',
    titleZh: '采访软件工程师',
    level: 'intermediate',
    duration: 140,
    category: 'interview',
    categoryZh: '采访',
    transcript: 'Welcome to our show. Today we have Sarah Chen, a senior software engineer at a leading tech company. Sarah, thank you for being here. Thank you for having me. Can you tell us about your journey into tech? Sure. I studied computer science in college and started as a junior developer. Over the years, I worked on various projects from web applications to machine learning systems. What advice would you give to aspiring engineers? I would say focus on building real projects and never stop learning. The tech industry evolves rapidly, so staying curious is essential.',
    transcriptZh: '欢迎来到我们的节目。今天我们的嘉宾是Sarah Chen，一家领先科技公司的高级软件工程师。Sarah，感谢你的到来。谢谢你邀请我。你能告诉我们你是如何进入科技行业的吗？当然。我在大学学的是计算机科学，从初级开发人员做起。多年来，我参与了各种项目，从Web应用到机器学习系统。你会给有志向的工程师什么建议？我会说专注于构建真实的项目，永远不要停止学习。科技行业变化很快，所以保持好奇心很重要。',
    segments: [
      { id: 's1', text: 'Welcome to our show. Today we have Sarah Chen, a senior software engineer at a leading tech company.', textZh: '欢迎来到我们的节目。今天我们的嘉宾是Sarah Chen，一家领先科技公司的高级软件工程师。', startTime: 0, endTime: 8, words: ['Welcome', 'to', 'our', 'show', 'Today', 'we', 'have', 'Sarah', 'Chen', 'a', 'senior', 'software', 'engineer', 'at', 'a', 'leading', 'tech', 'company'] },
      { id: 's2', text: 'Sarah, thank you for being here.', textZh: 'Sarah，感谢你的到来。', startTime: 8, endTime: 11, words: ['Sarah', 'thank', 'you', 'for', 'being', 'here'] },
      { id: 's3', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 11, endTime: 13, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's4', text: 'Can you tell us about your journey into tech?', textZh: '你能告诉我们你是如何进入科技行业的吗？', startTime: 13, endTime: 16, words: ['Can', 'you', 'tell', 'us', 'about', 'your', 'journey', 'into', 'tech'] },
      { id: 's5', text: 'Sure. I studied computer science in college and started as a junior developer.', textZh: '当然。我在大学学的是计算机科学，从初级开发人员做起。', startTime: 16, endTime: 22, words: ['Sure', 'I', 'studied', 'computer', 'science', 'in', 'college', 'and', 'started', 'as', 'a', 'junior', 'developer'] },
      { id: 's6', text: 'Over the years, I worked on various projects from web applications to machine learning systems.', textZh: '多年来，我参与了各种项目，从Web应用到机器学习系统。', startTime: 22, endTime: 30, words: ['Over', 'the', 'years', 'I', 'worked', 'on', 'various', 'projects', 'from', 'web', 'applications', 'to', 'machine', 'learning', 'systems'] },
      { id: 's7', text: 'What advice would you give to aspiring engineers?', textZh: '你会给有志向的工程师什么建议？', startTime: 30, endTime: 34, words: ['What', 'advice', 'would', 'you', 'give', 'to', 'aspiring', 'engineers'] },
      { id: 's8', text: 'I would say focus on building real projects and never stop learning.', textZh: '我会说专注于构建真实的项目，永远不要停止学习。', startTime: 34, endTime: 40, words: ['I', 'would', 'say', 'focus', 'on', 'building', 'real', 'projects', 'and', 'never', 'stop', 'learning'] },
      { id: 's9', text: 'The tech industry evolves rapidly, so staying curious is essential.', textZh: '科技行业变化很快，所以保持好奇心很重要。', startTime: 40, endTime: 46, words: ['The', 'tech', 'industry', 'evolves', 'rapidly', 'so', 'staying', 'curious', 'is', 'essential'] },
    ],
    questions: [
      { id: 'q1', question: 'What did Sarah study in college?', questionZh: 'Sarah大学学的是什么？', options: ['Mathematics', 'Computer Science', 'Engineering', 'Physics'], optionsZh: ['数学', '计算机科学', '工程', '物理'], correctAnswer: 1, explanation: 'Sarah says "I studied computer science in college."', explanationZh: 'Sarah说"我在大学学的是计算机科学"。' },
      { id: 'q2', question: 'What types of projects has Sarah worked on?', questionZh: 'Sarah参与过哪些类型的项目？', options: ['Only web development', 'Only mobile apps', 'Web applications to machine learning', 'Only data science'], optionsZh: ['仅Web开发', '仅移动应用', '从Web应用到机器学习', '仅数据科学'], correctAnswer: 2, explanation: 'Sarah mentions "various projects from web applications to machine learning systems."', explanationZh: 'Sarah提到"从Web应用到机器学习系统的各种项目"。' },
      { id: 'q3', question: 'What is Sarah\'s key advice for aspiring engineers?', questionZh: 'Sarah给有志向的工程师的关键建议是什么？', options: ['Get a PhD', 'Focus on building real projects and keep learning', 'Work at big companies', 'Specialize in one area'], optionsZh: ['读博士', '专注于构建真实项目并持续学习', '在大公司工作', '专注于一个领域'], correctAnswer: 1, explanation: 'Sarah advises to "focus on building real projects and never stop learning."', explanationZh: 'Sarah建议"专注于构建真实的项目，永远不要停止学习"。' },
    ],
    vocabulary: [
      { word: 'aspiring', meaning: '有志向的' },
      { word: 'evolves', meaning: '发展演变' },
      { word: 'essential', meaning: '必要的' },
      { word: 'journey', meaning: '历程' },
      { word: 'various', meaning: '各种各样的' },
    ],
  },
  {
    id: 'i003',
    title: 'Space Exploration News',
    titleZh: '太空探索新闻',
    level: 'intermediate',
    duration: 100,
    category: 'news',
    categoryZh: '新闻',
    transcript: 'Breaking news from NASA today. The Artemis II mission has successfully completed its first orbit around the Moon. This marks a historic milestone in humanity\'s return to lunar exploration. The four-person crew spent twelve days in space, conducting experiments and testing new technologies. The mission paves the way for the first woman and first person of color to walk on the Moon in the Artemis III mission, scheduled for 2026. Scientists say the data collected will be invaluable for future deep space missions.',
    transcriptZh: 'NASA今天发布突发新闻。阿尔忒弥斯II号任务已成功完成绕月球的首次轨道飞行。这标志着人类重返月球探索的历史性里程碑。四人机组在太空中度过了十二天，进行实验并测试新技术。该任务为2026年计划的阿尔忒弥斯III号任务中第一位女性和第一位有色人种登月铺平了道路。科学家说收集到的数据对未来的深空任务非常宝贵。',
    segments: [
      { id: 's1', text: 'Breaking news from NASA today.', textZh: 'NASA今天发布突发新闻。', startTime: 0, endTime: 3, words: ['Breaking', 'news', 'from', 'NASA', 'today'] },
      { id: 's2', text: 'The Artemis II mission has successfully completed its first orbit around the Moon.', textZh: '阿尔忒弥斯II号任务已成功完成绕月球的首次轨道飞行。', startTime: 3, endTime: 9, words: ['The', 'Artemis', 'II', 'mission', 'has', 'successfully', 'completed', 'its', 'first', 'orbit', 'around', 'the', 'Moon'] },
      { id: 's3', text: 'This marks a historic milestone in humanity\'s return to lunar exploration.', textZh: '这标志着人类重返月球探索的历史性里程碑。', startTime: 9, endTime: 15, words: ['This', 'marks', 'a', 'historic', 'milestone', 'in', 'humanity\'s', 'return', 'to', 'lunar', 'exploration'] },
      { id: 's4', text: 'The four-person crew spent twelve days in space, conducting experiments and testing new technologies.', textZh: '四人机组在太空中度过了十二天，进行实验并测试新技术。', startTime: 15, endTime: 23, words: ['The', 'four-person', 'crew', 'spent', 'twelve', 'days', 'in', 'space', 'conducting', 'experiments', 'and', 'testing', 'new', 'technologies'] },
      { id: 's5', text: 'The mission paves the way for the first woman and first person of color to walk on the Moon.', textZh: '该任务为第一位女性和第一位有色人种登月铺平了道路。', startTime: 23, endTime: 31, words: ['The', 'mission', 'paves', 'the', 'way', 'for', 'the', 'first', 'woman', 'and', 'first', 'person', 'of', 'color', 'to', 'walk', 'on', 'the', 'Moon'] },
      { id: 's6', text: 'Scientists say the data collected will be invaluable for future deep space missions.', textZh: '科学家说收集到的数据对未来的深空任务非常宝贵。', startTime: 31, endTime: 37, words: ['Scientists', 'say', 'the', 'data', 'collected', 'will', 'be', 'invaluable', 'for', 'future', 'deep', 'space', 'missions'] },
    ],
    questions: [
      { id: 'q1', question: 'What did Artemis II successfully complete?', questionZh: '阿尔忒弥斯II号成功完成了什么？', options: ['A moon landing', 'Its first orbit around the Moon', 'A Mars flyby', 'A spacewalk'], optionsZh: ['登月', '绕月球的首次轨道飞行', '火星飞越', '太空行走'], correctAnswer: 1, explanation: 'The article states it "completed its first orbit around the Moon."', explanationZh: '文章说它"完成了绕月球的首次轨道飞行"。' },
      { id: 'q2', question: 'How long was the crew in space?', questionZh: '机组在太空中待了多久？', options: ['7 days', '10 days', '12 days', '14 days'], optionsZh: ['7天', '10天', '12天', '14天'], correctAnswer: 2, explanation: 'The article says "The four-person crew spent twelve days in space."', explanationZh: '文章说"四人机组在太空中度过了十二天"。' },
      { id: 'q3', question: 'When is Artemis III scheduled?', questionZh: '阿尔忒弥斯III号计划什么时候？', options: ['2024', '2025', '2026', '2028'], optionsZh: ['2024年', '2025年', '2026年', '2028年'], correctAnswer: 2, explanation: 'The article mentions "scheduled for 2026."', explanationZh: '文章提到"计划于2026年"。' },
    ],
    vocabulary: [
      { word: 'milestone', meaning: '里程碑' },
      { word: 'lunar', meaning: '月球的' },
      { word: 'invaluable', meaning: '非常宝贵的' },
      { word: 'orbit', meaning: '轨道' },
      { word: 'pave the way', meaning: '铺平道路' },
    ],
  },
  {
    id: 'i004',
    title: 'The History of the Internet',
    titleZh: '互联网的历史',
    level: 'intermediate',
    duration: 130,
    category: 'lecture',
    categoryZh: '讲座',
    transcript: 'The internet as we know it today began as a military project in the 1960s. ARPANET, funded by the US Department of Defense, was designed to allow multiple computers to communicate on a single network. In 1989, Tim Berners-Lee invented the World Wide Web, which made the internet accessible to ordinary people. The first graphical web browser, Mosaic, was released in 1993. Since then, the internet has transformed virtually every aspect of modern life, from communication and commerce to education and entertainment.',
    transcriptZh: '我们今天所知的互联网起源于1960年代的一个军事项目。由美国国防部资助的ARPANET被设计成允许多台计算机在单一网络上通信。1989年，Tim Berners-Lee发明了万维网，使互联网变得对普通人可用。第一个图形化网页浏览器Mosaic于1993年发布。从那时起，互联网几乎改变了现代生活的方方面面，从通信和商业到教育和娱乐。',
    segments: [
      { id: 's1', text: 'The internet as we know it today began as a military project in the 1960s.', textZh: '我们今天所知的互联网起源于1960年代的一个军事项目。', startTime: 0, endTime: 6, words: ['The', 'internet', 'as', 'we', 'know', 'it', 'today', 'began', 'as', 'a', 'military', 'project', 'in', 'the', '1960s'] },
      { id: 's2', text: 'ARPANET, funded by the US Department of Defense, was designed to allow multiple computers to communicate on a single network.', textZh: '由美国国防部资助的ARPANET被设计成允许多台计算机在单一网络上通信。', startTime: 6, endTime: 16, words: ['ARPANET', 'funded', 'by', 'the', 'US', 'Department', 'of', 'Defense', 'was', 'designed', 'to', 'allow', 'multiple', 'computers', 'to', 'communicate', 'on', 'a', 'single', 'network'] },
      { id: 's3', text: 'In 1989, Tim Berners-Lee invented the World Wide Web, which made the internet accessible to ordinary people.', textZh: '1989年，Tim Berners-Lee发明了万维网，使互联网变得对普通人可用。', startTime: 16, endTime: 25, words: ['In', '1989', 'Tim', 'Berners-Lee', 'invented', 'the', 'World', 'Wide', 'Web', 'which', 'made', 'the', 'internet', 'accessible', 'to', 'ordinary', 'people'] },
      { id: 's4', text: 'The first graphical web browser, Mosaic, was released in 1993.', textZh: '第一个图形化网页浏览器Mosaic于1993年发布。', startTime: 25, endTime: 30, words: ['The', 'first', 'graphical', 'web', 'browser', 'Mosaic', 'was', 'released', 'in', '1993'] },
      { id: 's5', text: 'Since then, the internet has transformed virtually every aspect of modern life.', textZh: '从那时起，互联网几乎改变了现代生活的方方面面。', startTime: 30, endTime: 37, words: ['Since', 'then', 'the', 'internet', 'has', 'transformed', 'virtually', 'every', 'aspect', 'of', 'modern', 'life'] },
    ],
    questions: [
      { id: 'q1', question: 'When did the internet begin?', questionZh: '互联网是什么时候开始的？', options: ['1950s', '1960s', '1970s', '1980s'], optionsZh: ['1950年代', '1960年代', '1970年代', '1980年代'], correctAnswer: 1, explanation: 'The lecture states it "began as a military project in the 1960s."', explanationZh: '讲座说它"起源于1960年代的一个军事项目"。' },
      { id: 'q2', question: 'Who invented the World Wide Web?', questionZh: '谁发明了万维网？', options: ['Bill Gates', 'Steve Jobs', 'Tim Berners-Lee', 'Vint Cerf'], optionsZh: ['Bill Gates', 'Steve Jobs', 'Tim Berners-Lee', 'Vint Cerf'], correctAnswer: 2, explanation: 'The lecture says "Tim Berners-Lee invented the World Wide Web."', explanationZh: '讲座说"Tim Berners-Lee发明了万维网"。' },
      { id: 'q3', question: 'What was the first graphical web browser?', questionZh: '第一个图形化网页浏览器是什么？', options: ['Netscape', 'Internet Explorer', 'Mosaic', 'Firefox'], optionsZh: ['Netscape', 'Internet Explorer', 'Mosaic', 'Firefox'], correctAnswer: 2, explanation: 'The lecture states "The first graphical web browser, Mosaic, was released in 1993."', explanationZh: '讲座说"第一个图形化网页浏览器Mosaic于1993年发布"。' },
    ],
    vocabulary: [
      { word: 'ARPANET', meaning: '阿帕网' },
      { word: 'accessible', meaning: '可访问的' },
      { word: 'graphical', meaning: '图形化的' },
      { word: 'transform', meaning: '改变' },
    ],
  },
  {
    id: 'i005',
    title: 'Healthy Eating Habits',
    titleZh: '健康的饮食习惯',
    level: 'intermediate',
    duration: 95,
    category: 'lecture',
    categoryZh: '讲座',
    transcript: 'Good afternoon, everyone. Today I would like to talk about healthy eating habits that can improve your quality of life. First, it is important to eat a variety of foods. No single food provides all the nutrients your body needs. Second, try to eat more fruits and vegetables. They are rich in vitamins and fiber. Third, limit your intake of processed foods and sugar. Studies show that excessive sugar consumption is linked to obesity and diabetes. Finally, remember to drink plenty of water. The recommended daily intake is about eight glasses.',
    transcriptZh: '大家下午好。今天我想谈谈能提高生活质量的健康饮食习惯。首先，吃各种食物很重要。没有单一食物能提供身体所需的所有营养。其次，多吃水果和蔬菜。它们富含维生素和纤维。第三，限制加工食品和糖的摄入。研究表明，过量糖分摄入与肥胖和糖尿病有关。最后，记得多喝水。建议的每日摄入量约为八杯。',
    segments: [
      { id: 's1', text: 'Good afternoon, everyone.', textZh: '大家下午好。', startTime: 0, endTime: 2, words: ['Good', 'afternoon', 'everyone'] },
      { id: 's2', text: 'Today I would like to talk about healthy eating habits that can improve your quality of life.', textZh: '今天我想谈谈能提高生活质量的健康饮食习惯。', startTime: 2, endTime: 9, words: ['Today', 'I', 'would', 'like', 'to', 'talk', 'about', 'healthy', 'eating', 'habits', 'that', 'can', 'improve', 'your', 'quality', 'of', 'life'] },
      { id: 's3', text: 'First, it is important to eat a variety of foods.', textZh: '首先，吃各种食物很重要。', startTime: 9, endTime: 13, words: ['First', 'it', 'is', 'important', 'to', 'eat', 'a', 'variety', 'of', 'foods'] },
      { id: 's4', text: 'No single food provides all the nutrients your body needs.', textZh: '没有单一食物能提供身体所需的所有营养。', startTime: 13, endTime: 18, words: ['No', 'single', 'food', 'provides', 'all', 'the', 'nutrients', 'your', 'body', 'needs'] },
      { id: 's5', text: 'Second, try to eat more fruits and vegetables.', textZh: '其次，多吃水果和蔬菜。', startTime: 18, endTime: 22, words: ['Second', 'try', 'to', 'eat', 'more', 'fruits', 'and', 'vegetables'] },
      { id: 's6', text: 'They are rich in vitamins and fiber.', textZh: '它们富含维生素和纤维。', startTime: 22, endTime: 25, words: ['They', 'are', 'rich', 'in', 'vitamins', 'and', 'fiber'] },
      { id: 's7', text: 'Third, limit your intake of processed foods and sugar.', textZh: '第三，限制加工食品和糖的摄入。', startTime: 25, endTime: 30, words: ['Third', 'limit', 'your', 'intake', 'of', 'processed', 'foods', 'and', 'sugar'] },
      { id: 's8', text: 'Studies show that excessive sugar consumption is linked to obesity and diabetes.', textZh: '研究表明，过量糖分摄入与肥胖和糖尿病有关。', startTime: 30, endTime: 37, words: ['Studies', 'show', 'that', 'excessive', 'sugar', 'consumption', 'is', 'linked', 'to', 'obesity', 'and', 'diabetes'] },
      { id: 's9', text: 'Finally, remember to drink plenty of water.', textZh: '最后，记得多喝水。', startTime: 37, endTime: 41, words: ['Finally', 'remember', 'to', 'drink', 'plenty', 'of', 'water'] },
      { id: 's10', text: 'The recommended daily intake is about eight glasses.', textZh: '建议的每日摄入量约为八杯。', startTime: 41, endTime: 45, words: ['The', 'recommended', 'daily', 'intake', 'is', 'about', 'eight', 'glasses'] },
    ],
    questions: [
      { id: 'q1', question: 'Why should you eat a variety of foods?', questionZh: '为什么要吃各种食物？', options: ['It tastes better', 'It is cheaper', 'No single food provides all nutrients', 'It takes less time'], optionsZh: ['味道更好', '更便宜', '没有单一食物能提供所有营养', '花更少时间'], correctAnswer: 2, explanation: 'The speaker says "No single food provides all the nutrients your body needs."', explanationZh: '说话者说"没有单一食物能提供身体所需的所有营养"。' },
      { id: 'q2', question: 'What health problems are linked to excessive sugar?', questionZh: '过量糖分与哪些健康问题有关？', options: ['Headaches and fatigue', 'Obesity and diabetes', 'Heart disease and cancer', 'Allergies and asthma'], optionsZh: ['头痛和疲劳', '肥胖和糖尿病', '心脏病和癌症', '过敏和哮喘'], correctAnswer: 1, explanation: 'The speaker says "excessive sugar consumption is linked to obesity and diabetes."', explanationZh: '说话者说"过量糖分摄入与肥胖和糖尿病有关"。' },
      { id: 'q3', question: 'How much water should you drink daily?', questionZh: '每天应该喝多少水？', options: ['4 glasses', '6 glasses', '8 glasses', '10 glasses'], optionsZh: ['4杯', '6杯', '8杯', '10杯'], correctAnswer: 2, explanation: 'The speaker says "The recommended daily intake is about eight glasses."', explanationZh: '说话者说"建议的每日摄入量约为八杯"。' },
    ],
    vocabulary: [
      { word: 'nutrients', meaning: '营养素' },
      { word: 'fiber', meaning: '纤维' },
      { word: 'processed', meaning: '加工的' },
      { word: 'intake', meaning: '摄入量' },
      { word: 'obesity', meaning: '肥胖' },
    ],
  },
  // ===== ADVANCED =====
  {
    id: 'a001',
    title: 'The Ethics of Artificial Intelligence',
    titleZh: '人工智能的伦理',
    level: 'advanced',
    duration: 180,
    category: 'lecture',
    categoryZh: '讲座',
    transcript: 'The rapid advancement of artificial intelligence raises profound ethical questions that society must address. One central concern is algorithmic bias. When AI systems are trained on historical data, they often perpetuate existing inequalities. For example, facial recognition technology has been shown to have significantly higher error rates for people of color. Another pressing issue is job displacement. While AI creates new industries, it also automates roles previously held by humans. The question is not whether AI will change the job market, but how we prepare workers for this transition. Furthermore, the development of autonomous weapons systems presents an existential risk that demands international regulation.',
    transcriptZh: '人工智能的快速发展引发了社会必须解决的深刻的伦理问题。一个核心关注点是算法偏见。当人工智能系统用历史数据训练时，它们往往会延续现有的不平等。例如，面部识别技术已被证明对有色人种的错误率显著更高。另一个紧迫的问题是工作替代。虽然人工智能创造了新产业，但它也自动化了以前由人类担任的角色。问题不在于人工智能是否会改变就业市场，而在于我们如何让工人做好过渡准备。此外，自主武器系统的开发带来了需要国际监管的生存风险。',
    segments: [
      { id: 's1', text: 'The rapid advancement of artificial intelligence raises profound ethical questions that society must address.', textZh: '人工智能的快速发展引发了社会必须解决的深刻的伦理问题。', startTime: 0, endTime: 8, words: ['The', 'rapid', 'advancement', 'of', 'artificial', 'intelligence', 'raises', 'profound', 'ethical', 'questions', 'that', 'society', 'must', 'address'] },
      { id: 's2', text: 'One central concern is algorithmic bias.', textZh: '一个核心关注点是算法偏见。', startTime: 8, endTime: 11, words: ['One', 'central', 'concern', 'is', 'algorithmic', 'bias'] },
      { id: 's3', text: 'When AI systems are trained on historical data, they often perpetuate existing inequalities.', textZh: '当人工智能系统用历史数据训练时，它们往往会延续现有的不平等。', startTime: 11, endTime: 18, words: ['When', 'AI', 'systems', 'are', 'trained', 'on', 'historical', 'data', 'they', 'often', 'perpetuate', 'existing', 'inequalities'] },
      { id: 's4', text: 'For example, facial recognition technology has been shown to have significantly higher error rates for people of color.', textZh: '例如，面部识别技术已被证明对有色人种的错误率显著更高。', startTime: 18, endTime: 28, words: ['For', 'example', 'facial', 'recognition', 'technology', 'has', 'been', 'shown', 'to', 'have', 'significantly', 'higher', 'error', 'rates', 'for', 'people', 'of', 'color'] },
      { id: 's5', text: 'Another pressing issue is job displacement.', textZh: '另一个紧迫的问题是工作替代。', startTime: 28, endTime: 32, words: ['Another', 'pressing', 'issue', 'is', 'job', 'displacement'] },
      { id: 's6', text: 'While AI creates new industries, it also automates roles previously held by humans.', textZh: '虽然人工智能创造了新产业，但它也自动化了以前由人类担任的角色。', startTime: 32, endTime: 39, words: ['While', 'AI', 'creates', 'new', 'industries', 'it', 'also', 'automates', 'roles', 'previously', 'held', 'by', 'humans'] },
      { id: 's7', text: 'The question is not whether AI will change the job market, but how we prepare workers for this transition.', textZh: '问题不在于人工智能是否会改变就业市场，而在于我们如何让工人做好过渡准备。', startTime: 39, endTime: 48, words: ['The', 'question', 'is', 'not', 'whether', 'AI', 'will', 'change', 'the', 'job', 'market', 'but', 'how', 'we', 'prepare', 'workers', 'for', 'this', 'transition'] },
      { id: 's8', text: 'Furthermore, the development of autonomous weapons systems presents an existential risk that demands international regulation.', textZh: '此外，自主武器系统的开发带来了需要国际监管的生存风险。', startTime: 48, endTime: 58, words: ['Furthermore', 'the', 'development', 'of', 'autonomous', 'weapons', 'systems', 'presents', 'an', 'existential', 'risk', 'that', 'demands', 'international', 'regulation'] },
    ],
    questions: [
      { id: 'q1', question: 'What is a key concern about AI algorithmic bias?', questionZh: '关于AI算法偏见的关键担忧是什么？', options: ['It makes AI slower', 'It perpetuates existing inequalities', 'It uses too much memory', 'It is hard to program'], optionsZh: ['使AI变慢', '延续现有不平等', '使用太多内存', '难以编程'], correctAnswer: 1, explanation: 'The lecture states AI systems "perpetuate existing inequalities."', explanationZh: '讲座说AI系统"延续现有的不平等"。' },
      { id: 'q2', question: 'What is the main challenge with job displacement?', questionZh: '工作替代的主要挑战是什么？', options: ['Jobs will disappear forever', 'Workers need to be prepared for transition', 'AI cannot do human jobs', 'Companies refuse to adopt AI'], optionsZh: ['工作会永远消失', '需要让工人做好过渡准备', 'AI无法做人类的工作', '公司拒绝采用AI'], correctAnswer: 1, explanation: 'The lecture says "how we prepare workers for this transition."', explanationZh: '讲座说"我们如何让工人做好过渡准备"。' },
      { id: 'q3', question: 'Why do autonomous weapons demand regulation?', questionZh: '为什么自主武器需要监管？', options: ['They are expensive', 'They present an existential risk', 'They are unreliable', 'They are too complex'], optionsZh: ['它们很昂贵', '它们带来生存风险', '它们不可靠', '它们太复杂'], correctAnswer: 1, explanation: 'The lecture says they present "an existential risk that demands international regulation."', explanationZh: '讲座说它们带来"需要国际监管的生存风险"。' },
    ],
    vocabulary: [
      { word: 'algorithmic bias', meaning: '算法偏见' },
      { word: 'perpetuate', meaning: '延续' },
      { word: 'displacement', meaning: '替代' },
      { word: 'autonomous', meaning: '自主的' },
      { word: 'existential', meaning: '存在性的' },
      { word: 'regulation', meaning: '监管' },
    ],
  },
  {
    id: 'a002',
    title: 'Economic Impact of Globalization',
    titleZh: '全球化的经济影响',
    level: 'advanced',
    duration: 170,
    category: 'lecture',
    categoryZh: '讲座',
    transcript: 'Globalization has fundamentally reshaped the world economy over the past four decades. The integration of markets, the movement of capital across borders, and the global division of labor have generated unprecedented economic growth. However, this growth has not been evenly distributed. Developed nations have benefited disproportionately, while many developing countries struggle with debt, environmental degradation, and labor exploitation. The 2008 financial crisis exposed the vulnerabilities of an interconnected global system. Today, we face a new challenge: how to balance economic efficiency with social equity and environmental sustainability.',
    transcriptZh: '在过去四十年里，全球化从根本上重塑了世界经济。市场一体化、资本跨境流动和全球劳动分工创造了前所未有的经济增长。然而，这种增长并不均衡。发达国家获得了不成比例的利益，而许多发展中国家则面临债务、环境退化和劳动剥削的困境。2008年金融危机暴露了相互关联的全球系统的脆弱性。今天，我们面临一个新的挑战：如何在经济效率与社会公平和环境可持续性之间取得平衡。',
    segments: [
      { id: 's1', text: 'Globalization has fundamentally reshaped the world economy over the past four decades.', textZh: '在过去四十年里，全球化从根本上重塑了世界经济。', startTime: 0, endTime: 7, words: ['Globalization', 'has', 'fundamentally', 'reshaped', 'the', 'world', 'economy', 'over', 'the', 'past', 'four', 'decades'] },
      { id: 's2', text: 'The integration of markets, the movement of capital across borders, and the global division of labor have generated unprecedented economic growth.', textZh: '市场一体化、资本跨境流动和全球劳动分工创造了前所未有的经济增长。', startTime: 7, endTime: 18, words: ['The', 'integration', 'of', 'markets', 'the', 'movement', 'of', 'capital', 'across', 'borders', 'and', 'the', 'global', 'division', 'of', 'labor', 'have', 'generated', 'unprecedented', 'economic', 'growth'] },
      { id: 's3', text: 'However, this growth has not been evenly distributed.', textZh: '然而，这种增长并不均衡。', startTime: 18, endTime: 22, words: ['However', 'this', 'growth', 'has', 'not', 'been', 'evenly', 'distributed'] },
      { id: 's4', text: 'Developed nations have benefited disproportionately, while many developing countries struggle with debt, environmental degradation, and labor exploitation.', textZh: '发达国家获得了不成比例的利益，而许多发展中国家则面临债务、环境退化和劳动剥削的困境。', startTime: 22, endTime: 34, words: ['Developed', 'nations', 'have', 'benefited', 'disproportionately', 'while', 'many', 'developing', 'countries', 'struggle', 'with', 'debt', 'environmental', 'degradation', 'and', 'labor', 'exploitation'] },
      { id: 's5', text: 'The 2008 financial crisis exposed the vulnerabilities of an interconnected global system.', textZh: '2008年金融危机暴露了相互关联的全球系统的脆弱性。', startTime: 34, endTime: 42, words: ['The', '2008', 'financial', 'crisis', 'exposed', 'the', 'vulnerabilities', 'of', 'an', 'interconnected', 'global', 'system'] },
      { id: 's6', text: 'Today, we face a new challenge: how to balance economic efficiency with social equity and environmental sustainability.', textZh: '今天，我们面临一个新的挑战：如何在经济效率与社会公平和环境可持续性之间取得平衡。', startTime: 42, endTime: 52, words: ['Today', 'we', 'face', 'a', 'new', 'challenge', 'how', 'to', 'balance', 'economic', 'efficiency', 'with', 'social', 'equity', 'and', 'environmental', 'sustainability'] },
    ],
    questions: [
      { id: 'q1', question: 'How has globalization affected economic growth?', questionZh: '全球化如何影响了经济增长？', options: ['It has slowed growth', 'It has generated unprecedented growth', 'It has had no effect', 'It has reduced growth'], optionsZh: ['减缓了增长', '创造了前所未有的增长', '没有影响', '减少了增长'], correctAnswer: 1, explanation: 'The lecture says it "generated unprecedented economic growth."', explanationZh: '讲座说它"创造了前所未有的经济增长"。' },
      { id: 'q2', question: 'What did the 2008 financial crisis reveal?', questionZh: '2008年金融危机揭示了什么？', options: ['That globalization was a success', 'The vulnerabilities of the interconnected global system', 'That banks are too big', 'That regulation is unnecessary'], optionsZh: ['全球化是成功的', '相互关联的全球系统的脆弱性', '银行太大了', '不需要监管'], correctAnswer: 1, explanation: 'The lecture says it "exposed the vulnerabilities of an interconnected global system."', explanationZh: '讲座说它"暴露了相互关联的全球系统的脆弱性"。' },
      { id: 'q3', question: 'What is the new challenge mentioned?', questionZh: '提到的新挑战是什么？', options: ['Increasing GDP', 'Balancing efficiency with equity and sustainability', 'Eliminating all debt', 'Stopping globalization'], optionsZh: ['增加GDP', '平衡效率与公平和可持续性', '消除所有债务', '阻止全球化'], correctAnswer: 1, explanation: 'The lecture says "how to balance economic efficiency with social equity and environmental sustainability."', explanationZh: '讲座说"如何在经济效率与社会公平和环境可持续性之间取得平衡"。' },
    ],
    vocabulary: [
      { word: 'globalization', meaning: '全球化' },
      { word: 'disproportionately', meaning: '不成比例地' },
      { word: 'degradation', meaning: '退化' },
      { word: 'exploitation', meaning: '剥削' },
      { word: 'sustainability', meaning: '可持续性' },
    ],
  },
  {
    id: 'a003',
    title: 'Quantum Computing Revolution',
    titleZh: '量子计算革命',
    level: 'advanced',
    duration: 160,
    category: 'lecture',
    categoryZh: '讲座',
    transcript: 'Quantum computing represents a paradigm shift in computational power. Unlike classical computers that process information as bits, quantum computers use qubits that can exist in multiple states simultaneously through superposition. This allows quantum computers to solve certain problems exponentially faster than classical machines. Companies like IBM, Google, and startups like IonQ are racing to build practical quantum computers. However, significant challenges remain, including error correction, decoherence, and the need for extremely low operating temperatures. The potential applications range from drug discovery and materials science to cryptography and financial modeling.',
    transcriptZh: '量子计算代表了计算能力的范式转变。与将信息处理为比特的经典计算机不同，量子计算机使用量子比特，通过叠加可以同时存在于多个状态。这使得量子计算机在解决某些问题时比经典机器快指数倍。IBM、Google和IonQ等公司正在竞相建造实用的量子计算机。然而，重大挑战仍然存在，包括纠错、退相干和极低运行温度的需求。潜在应用范围从药物发现和材料科学到密码学和金融建模。',
    segments: [
      { id: 's1', text: 'Quantum computing represents a paradigm shift in computational power.', textZh: '量子计算代表了计算能力的范式转变。', startTime: 0, endTime: 5, words: ['Quantum', 'computing', 'represents', 'a', 'paradigm', 'shift', 'in', 'computational', 'power'] },
      { id: 's2', text: 'Unlike classical computers that process information as bits, quantum computers use qubits that can exist in multiple states simultaneously through superposition.', textZh: '与将信息处理为比特的经典计算机不同，量子计算机使用量子比特，通过叠加可以同时存在于多个状态。', startTime: 5, endTime: 16, words: ['Unlike', 'classical', 'computers', 'that', 'process', 'information', 'as', 'bits', 'quantum', 'computers', 'use', 'qubits', 'that', 'can', 'exist', 'in', 'multiple', 'states', 'simultaneously', 'through', 'superposition'] },
      { id: 's3', text: 'This allows quantum computers to solve certain problems exponentially faster than classical machines.', textZh: '这使得量子计算机在解决某些问题时比经典机器快指数倍。', startTime: 16, endTime: 24, words: ['This', 'allows', 'quantum', 'computers', 'to', 'solve', 'certain', 'problems', 'exponentially', 'faster', 'than', 'classical', 'machines'] },
      { id: 's4', text: 'Companies like IBM, Google, and startups like IonQ are racing to build practical quantum computers.', textZh: 'IBM、Google和IonQ等公司正在竞相建造实用的量子计算机。', startTime: 24, endTime: 32, words: ['Companies', 'like', 'IBM', 'Google', 'and', 'startups', 'like', 'IonQ', 'are', 'racing', 'to', 'build', 'practical', 'quantum', 'computers'] },
      { id: 's5', text: 'However, significant challenges remain, including error correction, decoherence, and the need for extremely low operating temperatures.', textZh: '然而，重大挑战仍然存在，包括纠错、退相干和极低运行温度的需求。', startTime: 32, endTime: 42, words: ['However', 'significant', 'challenges', 'remain', 'including', 'error', 'correction', 'decoherence', 'and', 'the', 'need', 'for', 'extremely', 'low', 'operating', 'temperatures'] },
      { id: 's6', text: 'The potential applications range from drug discovery and materials science to cryptography and financial modeling.', textZh: '潜在应用范围从药物发现和材料科学到密码学和金融建模。', startTime: 42, endTime: 50, words: ['The', 'potential', 'applications', 'range', 'from', 'drug', 'discovery', 'and', 'materials', 'science', 'to', 'cryptography', 'and', 'financial', 'modeling'] },
    ],
    questions: [
      { id: 'q1', question: 'How do qubits differ from classical bits?', questionZh: '量子比特与经典比特有何不同？', options: ['They are smaller', 'They can exist in multiple states simultaneously', 'They are faster', 'They use less power'], optionsZh: ['它们更小', '它们可以同时存在于多个状态', '它们更快', '它们耗电更少'], correctAnswer: 1, explanation: 'The lecture says qubits "can exist in multiple states simultaneously through superposition."', explanationZh: '讲座说量子比特"通过叠加可以同时存在于多个状态"。' },
      { id: 'q2', question: 'What is a major challenge for quantum computing?', questionZh: '量子计算的主要挑战是什么？', options: ['Lack of funding', 'Error correction and decoherence', 'Too many companies working on it', 'Limited applications'], optionsZh: ['缺乏资金', '纠错和退相干', '太多公司在做', '应用有限'], correctAnswer: 1, explanation: 'The lecture mentions "error correction, decoherence" as challenges.', explanationZh: '讲座提到"纠错、退相干"作为挑战。' },
      { id: 'q3', question: 'Which fields could benefit from quantum computing?', questionZh: '哪些领域可以从量子计算中受益？', options: ['Only gaming', 'Only social media', 'Drug discovery, materials science, cryptography, finance', 'Only weather forecasting'], optionsZh: ['仅游戏', '仅社交媒体', '药物发现、材料科学、密码学、金融', '仅天气预报'], correctAnswer: 2, explanation: 'The lecture lists "drug discovery, materials science, cryptography, and financial modeling."', explanationZh: '讲座列出了"药物发现、材料科学、密码学和金融建模"。' },
    ],
    vocabulary: [
      { word: 'paradigm', meaning: '范式' },
      { word: 'qubit', meaning: '量子比特' },
      { word: 'superposition', meaning: '叠加' },
      { word: 'decoherence', meaning: '退相干' },
      { word: 'cryptography', meaning: '密码学' },
    ],
  },
  {
    id: 'a004',
    title: 'Modern Philosophy of Mind',
    titleZh: '现代心灵哲学',
    level: 'advanced',
    duration: 175,
    category: 'lecture',
    categoryZh: '讲座',
    transcript: 'The question of consciousness has puzzled philosophers and scientists for centuries. David Chalmers famously described it as the hard problem of consciousness. Why do we have subjective experiences? Why does seeing red feel a particular way? The dominant theory in neuroscience is that consciousness emerges from complex neural activity. However, critics argue this is merely a correlation, not an explanation. Some philosophers advocate for panpsychism, the idea that consciousness is a fundamental feature of the universe, present even in basic particles. Others propose that consciousness is an illusion created by the brain to make sense of its own activity.',
    transcriptZh: '意识问题几个世纪以来一直困扰着哲学家和科学家。David Chalmers将其著名地描述为意识的困难问题。为什么我们有主观体验？为什么看到红色会有特定的感觉？神经科学中的主导理论是意识从复杂的神经活动中涌现。然而，批评者认为这仅仅是相关性，而不是解释。一些哲学家倡导泛心论，认为意识是宇宙的基本特征，甚至存在于基本粒子中。另一些人提出意识是大脑为理解自身活动而创造的幻觉。',
    segments: [
      { id: 's1', text: 'The question of consciousness has puzzled philosophers and scientists for centuries.', textZh: '意识问题几个世纪以来一直困扰着哲学家和科学家。', startTime: 0, endTime: 6, words: ['The', 'question', 'of', 'consciousness', 'has', 'puzzled', 'philosophers', 'and', 'scientists', 'for', 'centuries'] },
      { id: 's2', text: 'David Chalmers famously described it as the hard problem of consciousness.', textZh: 'David Chalmers将其著名地描述为意识的困难问题。', startTime: 6, endTime: 12, words: ['David', 'Chalmers', 'famously', 'described', 'it', 'as', 'the', 'hard', 'problem', 'of', 'consciousness'] },
      { id: 's3', text: 'Why do we have subjective experiences? Why does seeing red feel a particular way?', textZh: '为什么我们有主观体验？为什么看到红色会有特定的感觉？', startTime: 12, endTime: 18, words: ['Why', 'do', 'we', 'have', 'subjective', 'experiences', 'Why', 'does', 'seeing', 'red', 'feel', 'a', 'particular', 'way'] },
      { id: 's4', text: 'The dominant theory in neuroscience is that consciousness emerges from complex neural activity.', textZh: '神经科学中的主导理论是意识从复杂的神经活动中涌现。', startTime: 18, endTime: 26, words: ['The', 'dominant', 'theory', 'in', 'neuroscience', 'is', 'that', 'consciousness', 'emerges', 'from', 'complex', 'neural', 'activity'] },
      { id: 's5', text: 'However, critics argue this is merely a correlation, not an explanation.', textZh: '然而，批评者认为这仅仅是相关性，而不是解释。', startTime: 26, endTime: 32, words: ['However', 'critics', 'argue', 'this', 'is', 'merely', 'a', 'correlation', 'not', 'an', 'explanation'] },
      { id: 's6', text: 'Some philosophers advocate for panpsychism, the idea that consciousness is a fundamental feature of the universe.', textZh: '一些哲学家倡导泛心论，认为意识是宇宙的基本特征。', startTime: 32, endTime: 40, words: ['Some', 'philosophers', 'advocate', 'for', 'panpsychism', 'the', 'idea', 'that', 'consciousness', 'is', 'a', 'fundamental', 'feature', 'of', 'the', 'universe'] },
      { id: 's7', text: 'Others propose that consciousness is an illusion created by the brain to make sense of its own activity.', textZh: '另一些人提出意识是大脑为理解自身活动而创造的幻觉。', startTime: 40, endTime: 48, words: ['Others', 'propose', 'that', 'consciousness', 'is', 'an', 'illusion', 'created', 'by', 'the', 'brain', 'to', 'make', 'sense', 'of', 'its', 'own', 'activity'] },
    ],
    questions: [
      { id: 'q1', question: 'What does David Chalmers call the consciousness problem?', questionZh: 'David Chalmers如何称呼意识问题？', options: ['The easy problem', 'The hard problem', 'The brain problem', 'The mind problem'], optionsZh: ['简单问题', '困难问题', '大脑问题', '心灵问题'], correctAnswer: 1, explanation: 'The lecture says he "described it as the hard problem of consciousness."', explanationZh: '讲座说他"将其描述为意识的困难问题"。' },
      { id: 'q2', question: 'What is the dominant neuroscience theory of consciousness?', questionZh: '神经科学关于意识的主导理论是什么？', options: ['It is an illusion', 'It emerges from complex neural activity', 'It comes from the soul', 'It is a fundamental feature of matter'], optionsZh: ['它是幻觉', '它从复杂的神经活动中涌现', '它来自灵魂', '它是物质的基本特征'], correctAnswer: 1, explanation: 'The lecture says "consciousness emerges from complex neural activity."', explanationZh: '讲座说"意识从复杂的神经活动中涌现"。' },
      { id: 'q3', question: 'What is panpsychism?', questionZh: '什么是泛心论？', options: ['The mind is separate from the body', 'Consciousness is a fundamental feature of the universe', 'Only humans are conscious', 'The brain creates reality'], optionsZh: ['心灵与身体分离', '意识是宇宙的基本特征', '只有人类有意识', '大脑创造现实'], correctAnswer: 1, explanation: 'The lecture defines it as "the idea that consciousness is a fundamental feature of the universe."', explanationZh: '讲座将其定义为"意识是宇宙的基本特征"。' },
    ],
    vocabulary: [
      { word: 'consciousness', meaning: '意识' },
      { word: 'subjective', meaning: '主观的' },
      { word: 'panpsychism', meaning: '泛心论' },
      { word: 'fundamental', meaning: '基本的' },
      { word: 'illusion', meaning: '幻觉' },
    ],
  },
  {
    id: 'a005',
    title: 'Climate Policy and International Cooperation',
    titleZh: '气候政策与国际合作',
    level: 'advanced',
    duration: 165,
    category: 'discussion',
    categoryZh: '讨论',
    transcript: 'The Paris Agreement of 2015 represented a landmark achievement in international climate cooperation. However, implementation has been uneven. While some nations have made significant progress in reducing emissions, others continue to expand fossil fuel production. The tension between economic development and environmental protection remains the central challenge. Developing nations argue that developed countries, which historically contributed the most to greenhouse gas emissions, should bear a greater share of the financial burden. Meanwhile, small island nations facing existential threats from rising sea levels demand more aggressive action. The upcoming COP summit will be critical in determining whether the world stays on track to meet the 1.5-degree target.',
    transcriptZh: '2015年的《巴黎协定》代表了国际气候合作的里程碑成就。然而，实施情况参差不齐。虽然一些国家在减少排放方面取得了重大进展，但其他国家继续扩大化石燃料生产。经济发展与环境保护之间的紧张关系仍然是核心挑战。发展中国家认为，历史上对温室气体排放贡献最大的发达国家应该承担更大份额的财务负担。同时，面临海平面上升带来的生存威胁的小岛屿国家要求采取更积极的行动。即将到来的COP峰会对于确定世界能否保持实现1.5度目标的轨道至关重要。',
    segments: [
      { id: 's1', text: 'The Paris Agreement of 2015 represented a landmark achievement in international climate cooperation.', textZh: '2015年的《巴黎协定》代表了国际气候合作的里程碑成就。', startTime: 0, endTime: 8, words: ['The', 'Paris', 'Agreement', 'of', '2015', 'represented', 'a', 'landmark', 'achievement', 'in', 'international', 'climate', 'cooperation'] },
      { id: 's2', text: 'However, implementation has been uneven.', textZh: '然而，实施情况参差不齐。', startTime: 8, endTime: 11, words: ['However', 'implementation', 'has', 'been', 'uneven'] },
      { id: 's3', text: 'While some nations have made significant progress in reducing emissions, others continue to expand fossil fuel production.', textZh: '虽然一些国家在减少排放方面取得了重大进展，但其他国家继续扩大化石燃料生产。', startTime: 11, endTime: 20, words: ['While', 'some', 'nations', 'have', 'made', 'significant', 'progress', 'in', 'reducing', 'emissions', 'others', 'continue', 'to', 'expand', 'fossil', 'fuel', 'production'] },
      { id: 's4', text: 'The tension between economic development and environmental protection remains the central challenge.', textZh: '经济发展与环境保护之间的紧张关系仍然是核心挑战。', startTime: 20, endTime: 28, words: ['The', 'tension', 'between', 'economic', 'development', 'and', 'environmental', 'protection', 'remains', 'the', 'central', 'challenge'] },
      { id: 's5', text: 'Developing nations argue that developed countries should bear a greater share of the financial burden.', textZh: '发展中国家认为发达国家应该承担更大份额的财务负担。', startTime: 28, endTime: 36, words: ['Developing', 'nations', 'argue', 'that', 'developed', 'countries', 'should', 'bear', 'a', 'greater', 'share', 'of', 'the', 'financial', 'burden'] },
      { id: 's6', text: 'Meanwhile, small island nations facing existential threats from rising sea levels demand more aggressive action.', textZh: '同时，面临海平面上升带来的生存威胁的小岛屿国家要求采取更积极的行动。', startTime: 36, endTime: 45, words: ['Meanwhile', 'small', 'island', 'nations', 'facing', 'existential', 'threats', 'from', 'rising', 'sea', 'levels', 'demand', 'more', 'aggressive', 'action'] },
      { id: 's7', text: 'The upcoming COP summit will be critical in determining whether the world stays on track to meet the 1.5-degree target.', textZh: '即将到来的COP峰会对于确定世界能否保持实现1.5度目标的轨道至关重要。', startTime: 45, endTime: 55, words: ['The', 'upcoming', 'COP', 'summit', 'will', 'be', 'critical', 'in', 'determining', 'whether', 'the', 'world', 'stays', 'on', 'track', 'to', 'meet', 'the', '1.5-degree', 'target'] },
    ],
    questions: [
      { id: 'q1', question: 'What has been the main issue with the Paris Agreement?', questionZh: '《巴黎协定》的主要问题是什么？', options: ['Too many countries signed', 'Uneven implementation', 'It was never ratified', 'It set goals too high'], optionsZh: ['签署国家太多', '实施不均衡', '从未被批准', '目标定得太高'], correctAnswer: 1, explanation: 'The discussion states "implementation has been uneven."', explanationZh: '讨论说"实施情况参差不齐"。' },
      { id: 'q2', question: 'What do developing nations argue about financial responsibility?', questionZh: '发展中国家对财务责任有什么看法？', options: ['They should pay more', 'Developed countries should bear more', 'Everyone should pay equally', 'No one should pay'], optionsZh: ['他们应该付更多', '发达国家应该承担更多', '每个人应该平等支付', '不应该有人付'], correctAnswer: 1, explanation: 'The discussion says developing nations argue "developed countries should bear a greater share."', explanationZh: '讨论说发展中国家认为"发达国家应该承担更大份额"。' },
      { id: 'q3', question: 'What climate target is mentioned?', questionZh: '提到了什么气候目标？', options: ['2.0 degrees', '1.5 degrees', '3.0 degrees', '1.0 degree'], optionsZh: ['2.0度', '1.5度', '3.0度', '1.0度'], correctAnswer: 1, explanation: 'The discussion mentions "the 1.5-degree target."', explanationZh: '讨论提到"1.5度目标"。' },
    ],
    vocabulary: [
      { word: 'landmark', meaning: '里程碑' },
      { word: 'implementation', meaning: '实施' },
      { word: 'emissions', meaning: '排放' },
      { word: 'aggressive', meaning: '积极的' },
      { word: 'summit', meaning: '峰会' },
    ],
  },
  ...tedTalksV7,
  ...newsBroadcastsV7,
  ...academicLecturesV7,
  ...dailyConversationsV7,
  ...academicLectures20,
  ...academicLecturesV2Extended,
  ...advancedListeningLessons,
  ...advancedDialogues30,
  ...beginnerListening30,
  ...businessDialoguesExtended,
  ...conversationsReal,
  ...expertListening20,
  ...intermediateListeningLessons,
  ...intermediateAdvancedListening30,
  ...lecturesReal,
  ...podcastsReal,
] as ListeningLesson[])));

// Cross-domain dedupe: listening transcripts that reuse an article or reading
// paragraph receive a topic-specific closing sentence. A second pass then
// removes exact transcript repeats inside the listening bank itself.
const listeningParagraphs = dedupeParagraphEntries(
  rawListeningLessons.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    en: lesson.transcript,
    zh: lesson.transcriptZh,
  })),
  new Set([
    ...paragraphSet(articles.map((article) => article.contentEn)),
    ...paragraphSet(readingComprehensions.map((item) => item.passage)),
  ]),
);

// Parameter tuning: the source generators put the right answer in slot A far
// too often. Rebalance across the whole aggregate; option text and Chinese
// glosses move together, so every explanation still quotes the right answer.
const balancedListeningQuestions = rebalanceAnswerIndices(
  rawListeningLessons.flatMap((lesson) => lesson.questions),
);
let listeningQuestionCursor = 0;

const mappedListeningLessons: AudioEnabledLesson[] = rawListeningLessons.map((lesson, index) => {
  const transcript = listeningParagraphs[index].en;
  return {
    ...lesson,
    transcript,
    transcriptZh: listeningParagraphs[index].zh,
    duration: Math.max(lesson.duration, Math.ceil(countEnglishWords(transcript) / 2.2)),
    questions: lesson.questions.map(() => balancedListeningQuestions[listeningQuestionCursor++]),
  };
}) as AudioEnabledLesson[];

const repairedListeningLessons = repairListeningDeep(mappedListeningLessons);

const enrichedListeningLessons: AudioEnabledLesson[] = applyListeningExplanationEnrichment(repairedListeningLessons) as AudioEnabledLesson[];

// Final data-quality pass: repeated explanation strings across the listening
// bank are rewritten from each item's own lesson transcript, stem, options and
// answer key. Only explanation / explanationZh are replaced.
const diversifyListeningLessons = (lessons: AudioEnabledLesson[]): AudioEnabledLesson[] => {
  const refs: Array<{ lessonIndex: number; questionIndex: number }> = [];
  const flat: ComprehensionQuestion[] = [];
  const meta: Array<{ lessonId: string; title: string; titleZh: string; transcript: string }> = [];
  lessons.forEach((lesson, lessonIndex) => {
    lesson.questions.forEach((question, questionIndex) => {
      refs.push({ lessonIndex, questionIndex });
      flat.push(question);
      meta.push({ lessonId: lesson.id, title: lesson.title, titleZh: lesson.titleZh, transcript: lesson.transcript });
    });
  });
  const { items } = diversifyQuestions<ComprehensionQuestion>(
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
      sourceText: meta[index].transcript,
      sourceTitle: meta[index].title,
      sourceTitleZh: meta[index].titleZh,
      paperId: meta[index].lessonId,
      bank: 'listening',
    }),
    (question, patch) => ({ ...question, ...patch }),
    { maxEnShare: 1, maxZhShare: 1, minEnglishWords: 20 },
  );
  if (items.every((question, index) => question === flat[index])) return lessons;
  const out = lessons.map((lesson) => ({ ...lesson, questions: [...lesson.questions] }));
  items.forEach((question, index) => {
    const ref = refs[index];
    out[ref.lessonIndex].questions[ref.questionIndex] = question;
  });
  return out;
};

export const listeningLessons: AudioEnabledLesson[] = diversifyListeningLessons(enrichedListeningLessons);

export const getListeningLessonsByLevel = (level: string): ListeningLesson[] => {
  return listeningLessons.filter(l => l.level === level);
};

export const getListeningLessonsByCategory = (category: string): ListeningLesson[] => {
  return listeningLessons.filter(l => l.category === category);
};

export const getListeningLessonById = (id: string): ListeningLesson | undefined => {
  return listeningLessons.find(l => l.id === id);
};

export const LISTENING_CATEGORIES = [
  { id: 'all', name: 'All', nameZh: '全部' },
  { id: 'dialogue', name: 'Dialogue', nameZh: '对话' },
  { id: 'lecture', name: 'Lecture', nameZh: '讲座' },
  { id: 'news', name: 'News', nameZh: '新闻' },
  { id: 'story', name: 'Story', nameZh: '故事' },
  { id: 'interview', name: 'Interview', nameZh: '采访' },
  { id: 'discussion', name: 'Discussion', nameZh: '讨论' },
];

export const LISTENING_LEVELS = [
  { id: 'beginner', name: 'Beginner', nameZh: '初级' },
  { id: 'intermediate', name: 'Intermediate', nameZh: '中级' },
  { id: 'advanced', name: 'Advanced', nameZh: '高级' },
];
