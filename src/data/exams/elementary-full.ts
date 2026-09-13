export interface ExamQuestion {
  id: string;
  question: string;
  questionZh: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  explanationZh: string;
  category: string;
}

export interface ExamPaper {
  id: string;
  title: string;
  titleZh: string;
  level: string;
  category: string;
  duration: number;
  totalQuestions: number;
  difficulty: number;
  questions: ExamQuestion[];
}

export const elementaryFullExams: ExamPaper[] = [
  {
    id: 'elem-basic-001',
    title: 'Elementary Vocabulary Test 1',
    titleZh: '基础词汇测试 1',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-001-01',
        question: 'What does "happy" mean?',
        questionZh: '"happy"是什么意思？',
        options: ['Sad', 'Joyful', 'Angry', 'Tired'],
        correctAnswer: 1,
        explanation: '"Happy" means feeling or showing pleasure or contentment.',
        explanationZh: '"happy"表示感到或表现出快乐或满足。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-02',
        question: 'Which word means the opposite of "big"?',
        questionZh: '哪个词是"big"的反义词？',
        options: ['Large', 'Huge', 'Small', 'Tall'],
        correctAnswer: 2,
        explanation: '"Small" is the antonym of "big", meaning little in size.',
        explanationZh: '"small"是"big"的反义词，意思是尺寸小。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-03',
        question: 'What is a "dog"?',
        questionZh: '"dog"是什么？',
        options: ['A type of cat', 'A type of bird', 'A four-legged animal', 'A fish'],
        correctAnswer: 2,
        explanation: 'A dog is a domesticated four-legged mammal, often kept as a pet.',
        explanationZh: '狗是一种驯化的四足哺乳动物，常被作为宠物饲养。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-04',
        question: 'Which word describes the color of snow?',
        questionZh: '哪个词描述雪的颜色？',
        options: ['Red', 'Blue', 'White', 'Green'],
        correctAnswer: 2,
        explanation: 'Snow is typically white in color.',
        explanationZh: '雪通常是白色的。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-05',
        question: 'What does "eat" mean?',
        questionZh: '"eat"是什么意思？',
        options: ['To drink', 'To consume food', 'To sleep', 'To run'],
        correctAnswer: 1,
        explanation: '"Eat" means to put food in the mouth and swallow it.',
        explanationZh: '"eat"意思是把食物放进嘴里并吞下去。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-06',
        question: 'Which is a fruit?',
        questionZh: '哪个是水果？',
        options: ['Carrot', 'Apple', 'Potato', 'Onion'],
        correctAnswer: 1,
        explanation: 'An apple is a fruit that grows on trees and is typically red, green, or yellow.',
        explanationZh: '苹果是一种长在树上的水果，通常是红色、绿色或黄色。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-07',
        question: 'What is the opposite of "hot"?',
        questionZh: '"hot"的反义词是什么？',
        options: ['Warm', 'Cool', 'Cold', 'Mild'],
        correctAnswer: 2,
        explanation: '"Cold" is the opposite of "hot", meaning low temperature.',
        explanationZh: '"cold"是"hot"的反义词，意思是温度低。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-08',
        question: 'Which word means "to look at quickly"?',
        questionZh: '哪个词表示"快速看"？',
        options: ['Stare', 'Glance', 'Gaze', 'Peek'],
        correctAnswer: 1,
        explanation: '"Glance" means to look at something briefly or quickly.',
        explanationZh: '"glance"意思是快速短暂地看某物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-09',
        question: 'What does "listen" mean?',
        questionZh: '"listen"是什么意思？',
        options: ['To speak', 'To hear carefully', 'To be quiet', 'To sing'],
        correctAnswer: 1,
        explanation: '"Listen" means to pay attention to sound.',
        explanationZh: '"listen"意思是注意听声音。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-10',
        question: 'Which is a bird?',
        questionZh: '哪个是鸟类？',
        options: ['Fish', 'Snake', 'Eagle', 'Frog'],
        correctAnswer: 2,
        explanation: 'An eagle is a large bird of prey with sharp talons and a hooked beak.',
        explanationZh: '鹰是一种大型猛禽，有锋利的爪子和钩状喙。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-11',
        question: 'What is the plural of "child"?',
        questionZh: '"child"的复数形式是什么？',
        options: ['Childs', 'Childes', 'Children', 'Childrens'],
        correctAnswer: 2,
        explanation: 'The plural of "child" is "children", an irregular plural form.',
        explanationZh: '"child"的复数是"children"，这是一个不规则复数形式。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-12',
        question: 'Which word means "very big"?',
        questionZh: '哪个词表示"非常大"？',
        options: ['Tiny', 'Enormous', 'Small', 'Little'],
        correctAnswer: 1,
        explanation: '"Enormous" means extremely large in size or quantity.',
        explanationZh: '"enormous"意思是尺寸或数量极大。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-13',
        question: 'What does "run" mean?',
        questionZh: '"run"是什么意思？',
        options: ['To walk', 'To move quickly on foot', 'To jump', 'To crawl'],
        correctAnswer: 1,
        explanation: '"Run" means to move at a speed faster than walking.',
        explanationZh: '"run"意思是比走路更快的速度移动。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-14',
        question: 'Which is a vegetable?',
        questionZh: '哪个是蔬菜？',
        options: ['Banana', 'Carrot', 'Orange', 'Mango'],
        correctAnswer: 1,
        explanation: 'A carrot is an orange root vegetable.',
        explanationZh: '胡萝卜是一种橙色的根茎蔬菜。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-15',
        question: 'What is the past tense of "go"?',
        questionZh: '"go"的过去式是什么？',
        options: ['Goed', 'Gone', 'Went', 'Going'],
        correctAnswer: 2,
        explanation: 'The past tense of "go" is "went", an irregular verb form.',
        explanationZh: '"go"的过去式是"went"，这是一个不规则动词形式。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-16',
        question: 'Which word means "not happy"?',
        questionZh: '哪个词表示"不开心"？',
        options: ['Joyful', 'Sad', 'Excited', 'Happy'],
        correctAnswer: 1,
        explanation: '"Sad" means feeling sorrow or unhappiness.',
        explanationZh: '"sad"意思是感到悲伤或不快乐。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-17',
        question: 'What is a "book"?',
        questionZh: '"book"是什么？',
        options: ['A type of food', 'Something you read', 'A type of animal', 'A tool'],
        correctAnswer: 1,
        explanation: 'A book is a written or printed work of pages bound together.',
        explanationZh: '书是装订在一起的书写或印刷作品。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-18',
        question: 'Which word describes the opposite of "fast"?',
        questionZh: '哪个词描述"fast"的反义词？',
        options: ['Quick', 'Rapid', 'Slow', 'Speedy'],
        correctAnswer: 2,
        explanation: '"Slow" is the opposite of "fast", meaning not quick.',
        explanationZh: '"slow"是"fast"的反义词，意思是不快。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-19',
        question: 'What does "sleep" mean?',
        questionZh: '"sleep"是什么意思？',
        options: ['To wake up', 'To rest with eyes closed', 'To work', 'To play'],
        correctAnswer: 1,
        explanation: '"Sleep" means to rest with eyes closed and body inactive.',
        explanationZh: '"sleep"意思是闭着眼睛休息，身体不活动。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-001-20',
        question: 'Which is a color?',
        questionZh: '哪个是颜色？',
        options: ['Monday', 'Blue', 'Happy', 'Dog'],
        correctAnswer: 1,
        explanation: 'Blue is a color between green and violet on the spectrum.',
        explanationZh: '蓝色是光谱上介于绿色和紫色之间的颜色。',
        category: 'vocabulary'
      }
    ]
  },
  {
    id: 'elem-basic-002',
    title: 'Elementary Vocabulary Test 2',
    titleZh: '基础词汇测试 2',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-002-01',
        question: 'What does "beautiful" mean?',
        questionZh: '"beautiful"是什么意思？',
        options: ['Ugly', 'Pretty or attractive', 'Old', 'New'],
        correctAnswer: 1,
        explanation: '"Beautiful" means pleasing to the senses or mind aesthetically.',
        explanationZh: '"beautiful"意思是感官或审美上令人愉悦的。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-02',
        question: 'Which word is a synonym for "big"?',
        questionZh: '哪个词是"big"的同义词？',
        options: ['Small', 'Large', 'Little', 'Tiny'],
        correctAnswer: 1,
        explanation: '"Large" is a synonym for "big", meaning of considerable size.',
        explanationZh: '"large"是"big"的同义词，意思是相当大的。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-03',
        question: 'What is a "house"?',
        questionZh: '"house"是什么？',
        options: ['A type of car', 'A place to live', 'A type of food', 'A toy'],
        correctAnswer: 1,
        explanation: 'A house is a building for human habitation.',
        explanationZh: '房子是供人居住的建筑物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-04',
        question: 'Which word means "to speak loudly"?',
        questionZh: '哪个词表示"大声说话"？',
        options: ['Whisper', 'Shout', 'Murmur', 'Mutter'],
        correctAnswer: 1,
        explanation: '"Shout" means to call or cry out in a loud voice.',
        explanationZh: '"shout"意思是大声地叫喊。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-05',
        question: 'What is the opposite of "clean"?',
        questionZh: '"clean"的反义词是什么？',
        options: ['Dirty', 'Pure', 'Fresh', 'Clear'],
        correctAnswer: 0,
        explanation: '"Dirty" is the opposite of "clean", meaning covered with unclean substance.',
        explanationZh: '"dirty"是"clean"的反义词，意思是覆盖着不干净的物质。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-06',
        question: 'Which is a time of day?',
        questionZh: '哪个是一天中的时间？',
        options: ['Monday', 'Morning', 'January', 'Spring'],
        correctAnswer: 1,
        explanation: 'Morning is the period from sunrise to noon.',
        explanationZh: '早上是从日出到中午的时段。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-07',
        question: 'What does "drink" mean?',
        questionZh: '"drink"是什么意思？',
        options: ['To eat', 'To swallow liquid', 'To cook', 'To wash'],
        correctAnswer: 1,
        explanation: '"Drink" means to take liquid into the mouth and swallow.',
        explanationZh: '"drink"意思是把液体放进嘴里并吞下去。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-08',
        question: 'Which word describes something that is not heavy?',
        questionZh: '哪个词描述不重的东西？',
        options: ['Heavy', 'Light', 'Dark', 'Bright'],
        correctAnswer: 1,
        explanation: '"Light" can mean not heavy, having little weight.',
        explanationZh: '"light"可以表示不重，重量轻。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-09',
        question: 'What is a "friend"?',
        questionZh: '"friend"是什么？',
        options: ['An enemy', 'A person you like and trust', 'A stranger', 'A teacher'],
        correctAnswer: 1,
        explanation: 'A friend is a person you know well and like.',
        explanationZh: '朋友是你熟悉并喜欢的人。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-10',
        question: 'Which word means "to give water to plants"?',
        questionZh: '哪个词表示"给植物浇水"？',
        options: ['Plant', 'Water', 'Grow', 'Dig'],
        correctAnswer: 1,
        explanation: '"Water" as a verb means to pour water on plants.',
        explanationZh: '"water"作为动词表示给植物浇水。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-11',
        question: 'What is the opposite of "old"?',
        questionZh: '"old"的反义词是什么？',
        options: ['Ancient', 'New', 'Young', 'Fresh'],
        correctAnswer: 1,
        explanation: '"New" is the opposite of "old", meaning recently made or discovered.',
        explanationZh: '"new"是"old"的反义词，意思是最近制造或发现的。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-12',
        question: 'Which is a shape?',
        questionZh: '哪个是形状？',
        options: ['Red', 'Circle', 'Hot', 'Fast'],
        correctAnswer: 1,
        explanation: 'A circle is a round shape with no corners.',
        explanationZh: '圆形是一种没有角的圆形形状。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-13',
        question: 'What does "open" mean?',
        questionZh: '"open"是什么意思？',
        options: ['To close', 'To allow access', 'To hide', 'To break'],
        correctAnswer: 1,
        explanation: '"Open" means to move so as to allow access or passage.',
        explanationZh: '"open"意思是移动以允许进入或通过。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-14',
        question: 'Which word means "not slow"?',
        questionZh: '哪个词表示"不慢"？',
        options: ['Slow', 'Quick', 'Late', 'Early'],
        correctAnswer: 1,
        explanation: '"Quick" means moving fast or done in a short time.',
        explanationZh: '"quick"意思是移动快或在短时间内完成。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-15',
        question: 'What is a "school"?',
        questionZh: '"school"是什么？',
        options: ['A place to sleep', 'A place to learn', 'A place to eat', 'A place to work'],
        correctAnswer: 1,
        explanation: 'A school is an institution for educating children.',
        explanationZh: '学校是教育儿童的机构。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-16',
        question: 'Which word describes the weather when it rains?',
        questionZh: '哪个词描述下雨的天气？',
        options: ['Sunny', 'Rainy', 'Snowy', 'Windy'],
        correctAnswer: 1,
        explanation: '"Rainy" means characterized by frequent or heavy rainfall.',
        explanationZh: '"rainy"意思是经常或大量降雨的。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-17',
        question: 'What does "stop" mean?',
        questionZh: '"stop"是什么意思？',
        options: ['To start', 'To cease moving or doing', 'To continue', 'To begin'],
        correctAnswer: 1,
        explanation: '"Stop" means to cease moving or doing something.',
        explanationZh: '"stop"意思是停止移动或做某事。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-18',
        question: 'Which is an animal?',
        questionZh: '哪个是动物？',
        options: ['Table', 'Chair', 'Cat', 'Book'],
        correctAnswer: 2,
        explanation: 'A cat is a small domesticated carnivorous mammal.',
        explanationZh: '猫是一种小型驯化的食肉哺乳动物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-19',
        question: 'What is the opposite of "full"?',
        questionZh: '"full"的反义词是什么？',
        options: ['Complete', 'Empty', 'Half', 'Part'],
        correctAnswer: 1,
        explanation: '"Empty" is the opposite of "full", meaning containing nothing.',
        explanationZh: '"empty"是"full"的反义词，意思是里面什么都没有。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-002-20',
        question: 'Which word means "to move through water"?',
        questionZh: '哪个词表示"在水中移动"？',
        options: ['Walk', 'Run', 'Swim', 'Fly'],
        correctAnswer: 2,
        explanation: '"Swim" means to move through water by moving the body.',
        explanationZh: '"swim"意思是通过移动身体在水中移动。',
        category: 'vocabulary'
      }
    ]
  },
  {
    id: 'elem-basic-003',
    title: 'Elementary Vocabulary Test 3',
    titleZh: '基础词汇测试 3',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-003-01',
        question: 'What does "angry" mean?',
        questionZh: '"angry"是什么意思？',
        options: ['Happy', 'Mad or furious', 'Sad', 'Scared'],
        correctAnswer: 1,
        explanation: '"Angry" means feeling or showing strong displeasure.',
        explanationZh: '"angry"意思是感到或表现出强烈的不满。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-02',
        question: 'Which word means "the opposite of day"?',
        questionZh: '哪个词表示"白天的反义词"？',
        options: ['Morning', 'Afternoon', 'Night', 'Evening'],
        correctAnswer: 2,
        explanation: '"Night" is the opposite of "day", the period of darkness.',
        explanationZh: '"night"是"day"的反义词，是黑暗的时段。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-03',
        question: 'What is a "car"?',
        questionZh: '"car"是什么？',
        options: ['A type of food', 'A vehicle', 'A building', 'An animal'],
        correctAnswer: 1,
        explanation: 'A car is a road vehicle with an engine and wheels.',
        explanationZh: '汽车是一种有发动机和轮子的公路车辆。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-04',
        question: 'Which word means "to create something new"?',
        questionZh: '哪个词表示"创造新东西"？',
        options: ['Destroy', 'Make', 'Break', 'Lose'],
        correctAnswer: 1,
        explanation: '"Make" means to bring into existence by putting parts together.',
        explanationZh: '"make"意思是通过组合各部分来创造。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-05',
        question: 'What is the opposite of "up"?',
        questionZh: '"up"的反义词是什么？',
        options: ['Top', 'High', 'Down', 'Above'],
        correctAnswer: 2,
        explanation: '"Down" is the opposite of "up", meaning toward a lower position.',
        explanationZh: '"down"是"up"的反义词，意思是朝向更低的位置。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-06',
        question: 'Which is a body part?',
        questionZh: '哪个是身体部位？',
        options: ['Book', 'Hand', 'Chair', 'Table'],
        correctAnswer: 1,
        explanation: 'A hand is the end part of the arm beyond the wrist.',
        explanationZh: '手是手腕以外的手臂末端部分。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-07',
        question: 'What does "write" mean?',
        questionZh: '"write"是什么意思？',
        options: ['To read', 'To form letters or words', 'To speak', 'To listen'],
        correctAnswer: 1,
        explanation: '"Write" means to form letters or words on a surface.',
        explanationZh: '"write"意思是把字母或单词写在表面上。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-08',
        question: 'Which word describes something that is not wet?',
        questionZh: '哪个词描述不湿的东西？',
        options: ['Wet', 'Dry', 'Damp', 'Moist'],
        correctAnswer: 1,
        explanation: '"Dry" means not wet or having little moisture.',
        explanationZh: '"dry"意思是不湿或水分很少。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-09',
        question: 'What is a "teacher"?',
        questionZh: '"teacher"是什么？',
        options: ['A student', 'A person who teaches', 'A doctor', 'A driver'],
        correctAnswer: 1,
        explanation: 'A teacher is a person who instructs or educates others.',
        explanationZh: '老师是教导或教育他人的人。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-10',
        question: 'Which word means "not young"?',
        questionZh: '哪个词表示"不年轻"？',
        options: ['Young', 'Old', 'New', 'Fresh'],
        correctAnswer: 1,
        explanation: '"Old" means having lived for many years.',
        explanationZh: '"old"意思是活了很多年。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-11',
        question: 'What is a "window"?',
        questionZh: '"window"是什么？',
        options: ['A door', 'An opening in a wall with glass', 'A roof', 'A floor'],
        correctAnswer: 1,
        explanation: 'A window is an opening in a wall to let in light and air.',
        explanationZh: '窗户是墙上的开口，用来采光和通风。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-12',
        question: 'Which word means "to take food into the mouth"?',
        questionZh: '哪个词表示"把食物放进嘴里"？',
        options: ['Cook', 'Eat', 'Serve', 'Buy'],
        correctAnswer: 1,
        explanation: '"Eat" means to consume food by putting it in the mouth.',
        explanationZh: '"eat"意思是通过把食物放进嘴里来消耗。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-13',
        question: 'What is the plural of "mouse"?',
        questionZh: '"mouse"的复数形式是什么？',
        options: ['Mouses', 'Mice', 'Mouse', 'Mices'],
        correctAnswer: 1,
        explanation: 'The plural of "mouse" is "mice", an irregular plural.',
        explanationZh: '"mouse"的复数是"mice"，这是一个不规则复数。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-14',
        question: 'Which word means "to ask a question"?',
        questionZh: '哪个词表示"问问题"？',
        options: ['Answer', 'Ask', 'Tell', 'Say'],
        correctAnswer: 1,
        explanation: '"Ask" means to put a question to someone.',
        explanationZh: '"ask"意思是向某人提出问题。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-15',
        question: 'What is a "clock"?',
        questionZh: '"clock"是什么？',
        options: ['A type of food', 'Something that shows time', 'A type of clothing', 'A tool'],
        correctAnswer: 1,
        explanation: 'A clock is a device for measuring and showing time.',
        explanationZh: '时钟是测量和显示时间的装置。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-16',
        question: 'Which word means "very small"?',
        questionZh: '哪个词表示"非常小"？',
        options: ['Big', 'Huge', 'Tiny', 'Large'],
        correctAnswer: 2,
        explanation: '"Tiny" means extremely small in size.',
        explanationZh: '"tiny"意思是尺寸极小。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-17',
        question: 'What does "sit" mean?',
        questionZh: '"sit"是什么意思？',
        options: ['To stand', 'To be in a seated position', 'To walk', 'To run'],
        correctAnswer: 1,
        explanation: '"Sit" means to be in a position with the weight supported by the buttocks.',
        explanationZh: '"sit"意思是臀部支撑体重的位置。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-18',
        question: 'Which is a day of the week?',
        questionZh: '哪个是一周中的一天？',
        options: ['January', 'Summer', 'Wednesday', 'Morning'],
        correctAnswer: 2,
        explanation: 'Wednesday is the fourth day of the week.',
        explanationZh: '星期三是一周中的第四天。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-19',
        question: 'What is the opposite of "near"?',
        questionZh: '"near"的反义词是什么？',
        options: ['Close', 'Far', 'Here', 'Next'],
        correctAnswer: 1,
        explanation: '"Far" is the opposite of "near", meaning a great distance away.',
        explanationZh: '"far"是"near"的反义词，意思是距离很远。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-003-20',
        question: 'Which word means "to move through the air"?',
        questionZh: '哪个词表示"在空中移动"？',
        options: ['Walk', 'Swim', 'Fly', 'Run'],
        correctAnswer: 2,
        explanation: '"Fly" means to move through the air using wings.',
        explanationZh: '"fly"意思是用翅膀在空中移动。',
        category: 'vocabulary'
      }
    ]
  },
  {
    id: 'elem-basic-004',
    title: 'Elementary Vocabulary Test 4',
    titleZh: '基础词汇测试 4',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-004-01',
        question: 'What does "scared" mean?',
        questionZh: '"scared"是什么意思？',
        options: ['Happy', 'Afraid', 'Angry', 'Excited'],
        correctAnswer: 1,
        explanation: '"Scared" means feeling fear or anxiety.',
        explanationZh: '"scared"意思是感到恐惧或焦虑。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-02',
        question: 'Which word means "not hard"?',
        questionZh: '哪个词表示"不硬"？',
        options: ['Hard', 'Soft', 'Tough', 'Strong'],
        correctAnswer: 1,
        explanation: '"Soft" means easy to mold, cut, or compress.',
        explanationZh: '"soft"意思是容易塑造、切割或压缩。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-03',
        question: 'What is a "shoe"?',
        questionZh: '"shoe"是什么？',
        options: ['A type of hat', 'Footwear', 'A type of glove', 'A belt'],
        correctAnswer: 1,
        explanation: 'A shoe is an item of footwear covering the foot.',
        explanationZh: '鞋子是覆盖脚的 footwear。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-04',
        question: 'Which word means "to look for"?',
        questionZh: '哪个词表示"寻找"？',
        options: ['Find', 'Search', 'Hide', 'Lose'],
        correctAnswer: 1,
        explanation: '"Search" means to look carefully for something.',
        explanationZh: '"search"意思是仔细寻找某物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-05',
        question: 'What is the opposite of "dark"?',
        questionZh: '"dark"的反义词是什么？',
        options: ['Dim', 'Bright', 'Black', 'Shadow'],
        correctAnswer: 1,
        explanation: '"Bright" is the opposite of "dark", meaning giving out much light.',
        explanationZh: '"bright"是"dark"的反义词，意思是发出很多光。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-06',
        question: 'Which is a type of weather?',
        questionZh: '哪种是天气类型？',
        options: ['Table', 'Snow', 'Chair', 'Floor'],
        correctAnswer: 1,
        explanation: 'Snow is precipitation in the form of frozen crystals.',
        explanationZh: '雪是以冰冻晶体形式的降水。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-07',
        question: 'What does "build" mean?',
        questionZh: '"build"是什么意思？',
        options: ['To destroy', 'To construct', 'To break', 'To knock'],
        correctAnswer: 1,
        explanation: '"Build" means to construct something by putting parts together.',
        explanationZh: '"build"意思是通过组合各部分来建造。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-08',
        question: 'Which word means "not new"?',
        questionZh: '哪个词表示"不新"？',
        options: ['New', 'Old', 'Fresh', 'Modern'],
        correctAnswer: 1,
        explanation: '"Old" means having existed for a long time.',
        explanationZh: '"old"意思是存在很长时间了。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-09',
        question: 'What is a "family"?',
        questionZh: '"family"是什么？',
        options: ['A type of food', 'A group of related people', 'A type of animal', 'A place'],
        correctAnswer: 1,
        explanation: 'A family is a group of people related by blood or marriage.',
        explanationZh: '家庭是由血缘或婚姻关系联系在一起的一群人。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-10',
        question: 'Which word means "to hold water"?',
        questionZh: '哪个词表示"装水"？',
        options: ['Pour', 'Drink', 'Hold', 'Container'],
        correctAnswer: 3,
        explanation: '"Container" means an object that can be used to hold things.',
        explanationZh: '"container"意思是可以用来装东西的物体。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-11',
        question: 'What is the opposite of "above"?',
        questionZh: '"above"的反义词是什么？',
        options: ['Over', 'Below', 'Top', 'High'],
        correctAnswer: 1,
        explanation: '"Below" is the opposite of "above", meaning in a lower position.',
        explanationZh: '"below"是"above"的反义词，意思是位置更低。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-12',
        question: 'Which is a piece of furniture?',
        questionZh: '哪个是家具？',
        options: ['Apple', 'Bed', 'Dog', 'Tree'],
        correctAnswer: 1,
        explanation: 'A bed is a piece of furniture for sleeping on.',
        explanationZh: '床是用来睡觉的家具。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-13',
        question: 'What does "carry" mean?',
        questionZh: '"carry"是什么意思？',
        options: ['To drop', 'To hold and move', 'To throw', 'To catch'],
        correctAnswer: 1,
        explanation: '"Carry" means to hold and move something from one place to another.',
        explanationZh: '"carry"意思是拿着某物从一个地方移到另一个地方。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-14',
        question: 'Which word means "the first meal of the day"?',
        questionZh: '哪个词表示"一天中的第一餐"？',
        options: ['Lunch', 'Dinner', 'Breakfast', 'Snack'],
        correctAnswer: 2,
        explanation: '"Breakfast" is the first meal of the day, eaten in the morning.',
        explanationZh: '"breakfast"是一天中的第一餐，在早上吃。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-15',
        question: 'What is a "key"?',
        questionZh: '"key"是什么？',
        options: ['A type of food', 'A tool for opening locks', 'A type of clothing', 'A toy'],
        correctAnswer: 1,
        explanation: 'A key is a metal instrument for opening a lock.',
        explanationZh: '钥匙是开锁的金属工具。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-16',
        question: 'Which word means "not quiet"?',
        questionZh: '哪个词表示"不安静"？',
        options: ['Quiet', 'Loud', 'Silent', 'Soft'],
        correctAnswer: 1,
        explanation: '"Loud" means producing much noise or sound.',
        explanationZh: '"loud"意思是产生很多噪音或声音。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-17',
        question: 'What does "carry" mean?',
        questionZh: '"carry"是什么意思？',
        options: ['To hold and move', 'To throw', 'To catch', 'To drop'],
        correctAnswer: 0,
        explanation: '"Carry" means to hold and move something.',
        explanationZh: '"carry"意思是拿着并移动某物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-18',
        question: 'Which is a season?',
        questionZh: '哪个是季节？',
        options: ['Monday', 'Summer', 'Morning', 'January'],
        correctAnswer: 1,
        explanation: 'Summer is one of the four seasons, the warmest time of year.',
        explanationZh: '夏天是四季之一，一年中最温暖的时候。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-19',
        question: 'What is the opposite of "right" (direction)?',
        questionZh: '"right"(方向)的反义词是什么？',
        options: ['Left', 'Center', 'Up', 'Down'],
        correctAnswer: 0,
        explanation: '"Left" is the opposite of "right" as a direction.',
        explanationZh: '"left"是方向上"right"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-004-20',
        question: 'Which word means "to fix something broken"?',
        questionZh: '哪个词表示"修理坏的东西"？',
        options: ['Break', 'Repair', 'Destroy', 'Damage'],
        correctAnswer: 1,
        explanation: '"Repair" means to fix or mend something that is broken.',
        explanationZh: '"repair"意思是修理或修补坏了的东西。',
        category: 'vocabulary'
      }
    ]
  },
  {
    id: 'elem-basic-005',
    title: 'Elementary Vocabulary Test 5',
    titleZh: '基础词汇测试 5',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-005-01',
        question: 'What does "busy" mean?',
        questionZh: '"busy"是什么意思？',
        options: ['Free', 'Having much to do', 'Lazy', 'Tired'],
        correctAnswer: 1,
        explanation: '"Busy" means having much to do.',
        explanationZh: '"busy"意思是有很多事情要做。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-02',
        question: 'Which word means "not dirty"?',
        questionZh: '哪个词表示"不脏"？',
        options: ['Dirty', 'Clean', 'Messy', 'Stained'],
        correctAnswer: 1,
        explanation: '"Clean" means free from dirt or impurities.',
        explanationZh: '"clean"意思是没有污垢或杂质。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-03',
        question: 'What is a "tree"?',
        questionZh: '"tree"是什么？',
        options: ['A type of flower', 'A tall plant with a trunk', 'A type of grass', 'A bush'],
        correctAnswer: 1,
        explanation: 'A tree is a tall perennial plant with a trunk and branches.',
        explanationZh: '树是一种有树干和树枝的高大多年生植物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-04',
        question: 'Which word means "to speak softly"?',
        questionZh: '哪个词表示"轻声说话"？',
        options: ['Shout', 'Whisper', 'Yell', 'Scream'],
        correctAnswer: 1,
        explanation: '"Whisper" means to speak very softly using one\'s breath.',
        explanationZh: '"whisper"意思是用气息非常轻柔地说话。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-05',
        question: 'What is the opposite of "long"?',
        questionZh: '"long"的反义词是什么？',
        options: ['Tall', 'Short', 'Wide', 'Narrow'],
        correctAnswer: 1,
        explanation: '"Short" is the opposite of "long", meaning measuring a small distance.',
        explanationZh: '"short"是"long"的反义词，意思是测量距离小。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-06',
        question: 'Which is a type of drink?',
        questionZh: '哪种是饮料类型？',
        options: ['Bread', 'Water', 'Rice', 'Cheese'],
        correctAnswer: 1,
        explanation: 'Water is a clear liquid essential for life.',
        explanationZh: '水是生命必需的清澈液体。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-07',
        question: 'What does "listen" mean?',
        questionZh: '"listen"是什么意思？',
        options: ['To speak', 'To pay attention to sound', 'To sing', 'To shout'],
        correctAnswer: 1,
        explanation: '"Listen" means to give attention to sound.',
        explanationZh: '"listen"意思是注意听声音。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-08',
        question: 'Which word means "not empty"?',
        questionZh: '哪个词表示"不空"？',
        options: ['Empty', 'Full', 'Half', 'Part'],
        correctAnswer: 1,
        explanation: '"Full" means containing as much as possible.',
        explanationZh: '"full"意思是包含尽可能多的。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-09',
        question: 'What is a "window"?',
        questionZh: '"window"是什么？',
        options: ['A door', 'An opening with glass in a wall', 'A roof', 'A floor'],
        correctAnswer: 1,
        explanation: 'A window is an opening in a wall fitted with glass.',
        explanationZh: '窗户是墙上装有玻璃的开口。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-10',
        question: 'Which word means "to move quickly on foot"?',
        questionZh: '哪个词表示"在脚上快速移动"？',
        options: ['Walk', 'Run', 'Crawl', 'Jump'],
        correctAnswer: 1,
        explanation: '"Run" means to move at a speed faster than walking.',
        explanationZh: '"run"意思是比走路更快的速度移动。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-11',
        question: 'What is the opposite of "hot"?',
        questionZh: '"hot"的反义词是什么？',
        options: ['Warm', 'Cool', 'Cold', 'Mild'],
        correctAnswer: 2,
        explanation: '"Cold" is the opposite of "hot", meaning low temperature.',
        explanationZh: '"cold"是"hot"的反义词，意思是温度低。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-12',
        question: 'Which is a month of the year?',
        questionZh: '哪个是一年中的月份？',
        options: ['Monday', 'Summer', 'March', 'Morning'],
        correctAnswer: 2,
        explanation: 'March is the third month of the year.',
        explanationZh: '三月是一年中的第三个月。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-13',
        question: 'What does "sleep" mean?',
        questionZh: '"sleep"是什么意思？',
        options: ['To wake', 'To rest with eyes closed', 'To work', 'To play'],
        correctAnswer: 1,
        explanation: '"Sleep" means to rest with eyes closed and body inactive.',
        explanationZh: '"sleep"意思是闭着眼睛休息，身体不活动。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-14',
        question: 'Which word means "very big"?',
        questionZh: '哪个词表示"非常大"？',
        options: ['Tiny', 'Huge', 'Small', 'Little'],
        correctAnswer: 1,
        explanation: '"Huge" means extremely large in size.',
        explanationZh: '"huge"意思是尺寸极大。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-15',
        question: 'What is a "shoe"?',
        questionZh: '"shoe"是什么？',
        options: ['A hat', 'Footwear for the foot', 'A glove', 'A sock'],
        correctAnswer: 1,
        explanation: 'A shoe is an outer covering for the foot.',
        explanationZh: '鞋子是脚的外部覆盖物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-16',
        question: 'Which word means "not heavy"?',
        questionZh: '哪个词表示"不重"？',
        options: ['Heavy', 'Light', 'Dark', 'Bright'],
        correctAnswer: 1,
        explanation: '"Light" means having little weight.',
        explanationZh: '"light"意思是重量轻。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-17',
        question: 'What does "open" mean?',
        questionZh: '"open"是什么意思？',
        options: ['To close', 'To allow access', 'To hide', 'To cover'],
        correctAnswer: 1,
        explanation: '"Open" means to move so as to allow access.',
        explanationZh: '"open"意思是移动以允许进入。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-18',
        question: 'Which is a type of food?',
        questionZh: '哪种是食物类型？',
        options: ['Chair', 'Apple', 'Table', 'Bed'],
        correctAnswer: 1,
        explanation: 'An apple is a common fruit eaten as food.',
        explanationZh: '苹果是常见的可食用水果。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-19',
        question: 'What is the opposite of "near"?',
        questionZh: '"near"的反义词是什么？',
        options: ['Close', 'Far', 'Here', 'Next'],
        correctAnswer: 1,
        explanation: '"Far" is the opposite of "near", meaning a great distance away.',
        explanationZh: '"far"是"near"的反义词，意思是距离很远。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-005-20',
        question: 'Which word means "to create something"?',
        questionZh: '哪个词表示"创造某物"？',
        options: ['Destroy', 'Make', 'Break', 'Lose'],
        correctAnswer: 1,
        explanation: '"Make" means to bring into existence.',
        explanationZh: '"make"意思是使存在。',
        category: 'vocabulary'
      }
    ]
  },
  {
    id: 'elem-basic-006',
    title: 'Elementary Vocabulary Test 6',
    titleZh: '基础词汇测试 6',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-006-01',
        question: 'What does "tired" mean?',
        questionZh: '"tired"是什么意思？',
        options: ['Energetic', 'Need rest', 'Happy', 'Angry'],
        correctAnswer: 1,
        explanation: '"Tired" means in need of sleep or rest.',
        explanationZh: '"tired"意思是需要睡眠或休息。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-02',
        question: 'Which word means "to put into water"?',
        questionZh: '哪个词表示"放入水中"？',
        options: ['Dry', 'Wash', 'Drink', 'Cook'],
        correctAnswer: 1,
        explanation: '"Wash" means to clean something with water.',
        explanationZh: '"wash"意思是用水清洗某物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-03',
        question: 'What is a "pen"?',
        questionZh: '"pen"是什么？',
        options: ['A type of food', 'A writing instrument', 'A tool', 'A toy'],
        correctAnswer: 1,
        explanation: 'A pen is an instrument for writing with ink.',
        explanationZh: '笔是用墨水书写的工具。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-04',
        question: 'Which word means "not far"?',
        questionZh: '哪个词表示"不远"？',
        options: ['Far', 'Near', 'Distant', 'Remote'],
        correctAnswer: 1,
        explanation: '"Near" means a short distance away.',
        explanationZh: '"near"意思是距离很短。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-05',
        question: 'What is the opposite of "up"?',
        questionZh: '"up"的反义词是什么？',
        options: ['Top', 'High', 'Down', 'Above'],
        correctAnswer: 2,
        explanation: '"Down" is the opposite of "up".',
        explanationZh: '"down"是"up"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-06',
        question: 'Which is a type of animal?',
        questionZh: '哪种是动物类型？',
        options: ['Table', 'Cat', 'Chair', 'Book'],
        correctAnswer: 1,
        explanation: 'A cat is a small domesticated animal.',
        explanationZh: '猫是一种小型驯化动物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-07',
        question: 'What does "learn" mean?',
        questionZh: '"learn"是什么意思？',
        options: ['To forget', 'To gain knowledge', 'To teach', 'To ignore'],
        correctAnswer: 1,
        explanation: '"Learn" means to gain knowledge or skill.',
        explanationZh: '"learn"意思是获得知识或技能。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-08',
        question: 'Which word means "not soft"?',
        questionZh: '哪个词表示"不软"？',
        options: ['Soft', 'Hard', 'Smooth', 'Gentle'],
        correctAnswer: 1,
        explanation: '"Hard" means solid and firm, not soft.',
        explanationZh: '"hard"意思是坚实，不软。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-09',
        question: 'What is a "table"?',
        questionZh: '"table"是什么？',
        options: ['A chair', 'Furniture with a flat top', 'A bed', 'A sofa'],
        correctAnswer: 1,
        explanation: 'A table is a piece of furniture with a flat top.',
        explanationZh: '桌子是一种有平坦顶部的家具。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-10',
        question: 'Which word means "to speak to someone"?',
        questionZh: '哪个词表示"对某人说话"？',
        options: ['Listen', 'Talk', 'Hear', 'Read'],
        correctAnswer: 1,
        explanation: '"Talk" means to speak or communicate.',
        explanationZh: '"talk"意思是说话或交流。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-11',
        question: 'What is the opposite of "happy"?',
        questionZh: '"happy"的反义词是什么？',
        options: ['Joyful', 'Sad', 'Excited', 'Glad'],
        correctAnswer: 1,
        explanation: '"Sad" is the opposite of "happy".',
        explanationZh: '"sad"是"happy"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-12',
        question: 'Which is a color?',
        questionZh: '哪个是颜色？',
        options: ['Dog', 'Blue', 'Cat', 'Fish'],
        correctAnswer: 1,
        explanation: 'Blue is a color.',
        explanationZh: '蓝色是一种颜色。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-13',
        question: 'What does "give" mean?',
        questionZh: '"give"是什么意思？',
        options: ['To take', 'To hand over', 'To receive', 'To keep'],
        correctAnswer: 1,
        explanation: '"Give" means to freely transfer possession.',
        explanationZh: '"give"意思是自由地转移所有权。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-14',
        question: 'Which word means "not big"?',
        questionZh: '哪个词表示"不大"？',
        options: ['Big', 'Small', 'Huge', 'Large'],
        correctAnswer: 1,
        explanation: '"Small" means of limited size.',
        explanationZh: '"small"意思是尺寸有限。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-15',
        question: 'What is a "chair"?',
        questionZh: '"chair"是什么？',
        options: ['A table', 'A seat with a back', 'A bed', 'A sofa'],
        correctAnswer: 1,
        explanation: 'A chair is a separate seat with a back.',
        explanationZh: '椅子是一种有靠背的单独座位。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-16',
        question: 'Which word means "to move through the air"?',
        questionZh: '哪个词表示"在空中移动"？',
        options: ['Walk', 'Swim', 'Fly', 'Run'],
        correctAnswer: 2,
        explanation: '"Fly" means to move through the air.',
        explanationZh: '"fly"意思是穿过空气移动。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-17',
        question: 'What does "eat" mean?',
        questionZh: '"eat"是什么意思？',
        options: ['To drink', 'To consume food', 'To cook', 'To buy'],
        correctAnswer: 1,
        explanation: '"Eat" means to put food in the mouth.',
        explanationZh: '"eat"意思是把食物放进嘴里。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-18',
        question: 'Which is a month?',
        questionZh: '哪个是月份？',
        options: ['Monday', 'June', 'Summer', 'Morning'],
        correctAnswer: 1,
        explanation: 'June is a month of the year.',
        explanationZh: '六月是一年中的一个月份。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-19',
        question: 'What is the opposite of "old"?',
        questionZh: '"old"的反义词是什么？',
        options: ['Ancient', 'New', 'Young', 'Modern'],
        correctAnswer: 1,
        explanation: '"New" is the opposite of "old".',
        explanationZh: '"new"是"old"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-006-20',
        question: 'Which word means "to put down"?',
        questionZh: '哪个词表示"放下"？',
        options: ['Pick up', 'Put down', 'Lift', 'Raise'],
        correctAnswer: 1,
        explanation: '"Put down" means to place something on a surface.',
        explanationZh: '"put down"意思是把某物放在表面上。',
        category: 'vocabulary'
      }
    ]
  },
  {
    id: 'elem-basic-007',
    title: 'Elementary Vocabulary Test 7',
    titleZh: '基础词汇测试 7',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-007-01',
        question: 'What does "cold" mean?',
        questionZh: '"cold"是什么意思？',
        options: ['Hot', 'Low temperature', 'Warm', 'Cool'],
        correctAnswer: 1,
        explanation: '"Cold" means having a low temperature.',
        explanationZh: '"cold"意思是温度低。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-02',
        question: 'Which word means "to see with eyes"?',
        questionZh: '哪个词表示"用眼睛看"？',
        options: ['Hear', 'See', 'Touch', 'Smell'],
        correctAnswer: 1,
        explanation: '"See" means to perceive with the eyes.',
        explanationZh: '"see"意思是用眼睛感知。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-03',
        question: 'What is a "door"?',
        questionZh: '"door"是什么？',
        options: ['A window', 'An entrance', 'A wall', 'A roof'],
        correctAnswer: 1,
        explanation: 'A door is a hinged barrier used to close an entrance.',
        explanationZh: '门是用来关闭入口的铰链屏障。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-04',
        question: 'Which word means "to hold in hand"?',
        questionZh: '哪个词表示"拿在手里"？',
        options: ['Drop', 'Hold', 'Throw', 'Catch'],
        correctAnswer: 1,
        explanation: '"Hold" means to grasp or carry in one\'s hands.',
        explanationZh: '"hold"意思是用手抓住或拿着。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-05',
        question: 'What is the opposite of "short" (height)?',
        questionZh: '"short"(高度)的反义词是什么？',
        options: ['Low', 'Tall', 'Wide', 'Narrow'],
        correctAnswer: 1,
        explanation: '"Tall" is the opposite of "short" when describing height.',
        explanationZh: '"tall"是描述高度时"short"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-06',
        question: 'Which is a shape?',
        questionZh: '哪个是形状？',
        options: ['Red', 'Square', 'Hot', 'Big'],
        correctAnswer: 1,
        explanation: 'A square is a shape with four equal sides.',
        explanationZh: '正方形是一种有四条相等边的形状。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-07',
        question: 'What does "fix" mean?',
        questionZh: '"fix"是什么意思？',
        options: ['Break', 'Repair', 'Destroy', 'Damage'],
        correctAnswer: 1,
        explanation: '"Fix" means to repair something that is broken.',
        explanationZh: '"fix"意思是修理坏了的东西。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-08',
        question: 'Which word means "not sad"?',
        questionZh: '哪个词表示"不悲伤"？',
        options: ['Sad', 'Happy', 'Crying', 'Angry'],
        correctAnswer: 1,
        explanation: '"Happy" means feeling pleasure.',
        explanationZh: '"happy"意思是感到快乐。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-09',
        question: 'What is a "foot"?',
        questionZh: '"foot"是什么？',
        options: ['A hand', 'The lower part of the leg', 'An arm', 'A head'],
        correctAnswer: 1,
        explanation: 'A foot is the lower extremity of the leg.',
        explanationZh: '脚是腿的下部。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-10',
        question: 'Which word means "to pull toward you"?',
        questionZh: '哪个词表示"向你拉"？',
        options: ['Push', 'Pull', 'Throw', 'Drop'],
        correctAnswer: 1,
        explanation: '"Pull" means to exert force to move something toward you.',
        explanationZh: '"pull"意思是用力使某物向你移动。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-11',
        question: 'What is the opposite of "clean"?',
        questionZh: '"clean"的反义词是什么？',
        options: ['Pure', 'Dirty', 'Fresh', 'Clear'],
        correctAnswer: 1,
        explanation: '"Dirty" is the opposite of "clean".',
        explanationZh: '"dirty"是"clean"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-12',
        question: 'Which is a season?',
        questionZh: '哪个是季节？',
        options: ['Monday', 'Winter', 'Morning', 'June'],
        correctAnswer: 1,
        explanation: 'Winter is one of the four seasons.',
        explanationZh: '冬天是四季之一。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-13',
        question: 'What does "count" mean?',
        questionZh: '"count"是什么意思？',
        options: ['To hide', 'To find the number', 'To guess', 'To lose'],
        correctAnswer: 1,
        explanation: '"Count" means to determine the total number.',
        explanationZh: '"count"意思是确定总数。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-14',
        question: 'Which word means "not fast"?',
        questionZh: '哪个词表示"不快"？',
        options: ['Fast', 'Slow', 'Quick', 'Rapid'],
        correctAnswer: 1,
        explanation: '"Slow" means not moving quickly.',
        explanationZh: '"slow"意思是移动不快。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-15',
        question: 'What is a "hat"?',
        questionZh: '"hat"是什么？',
        options: ['A shoe', 'Head covering', 'A glove', 'A belt'],
        correctAnswer: 1,
        explanation: 'A hat is a covering for the head.',
        explanationZh: '帽子是头部的覆盖物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-16',
        question: 'Which word means "to push away"?',
        questionZh: '哪个词表示"推开"？',
        options: ['Pull', 'Push', 'Hold', 'Carry'],
        correctAnswer: 1,
        explanation: '"Push" means to exert force to move something away.',
        explanationZh: '"push"意思是用力使某物移开。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-17',
        question: 'What does "speak" mean?',
        questionZh: '"speak"是什么意思？',
        options: ['To listen', 'To talk', 'To hear', 'To read'],
        correctAnswer: 1,
        explanation: '"Speak" means to say words aloud.',
        explanationZh: '"speak"意思是大声说出 words。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-18',
        question: 'Which is a body part?',
        questionZh: '哪个是身体部位？',
        options: ['Table', 'Hand', 'Chair', 'Book'],
        correctAnswer: 1,
        explanation: 'A hand is a body part.',
        explanationZh: '手是身体部位。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-19',
        question: 'What is the opposite of "fast"?',
        questionZh: '"fast"的反义词是什么？',
        options: ['Quick', 'Slow', 'Rapid', 'Speedy'],
        correctAnswer: 1,
        explanation: '"Slow" is the opposite of "fast".',
        explanationZh: '"slow"是"fast"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-007-20',
        question: 'Which word means "not dark"?',
        questionZh: '哪个词表示"不暗"？',
        options: ['Dark', 'Bright', 'Black', 'Dim'],
        correctAnswer: 1,
        explanation: '"Bright" means giving out much light.',
        explanationZh: '"bright"意思是发出很多光。',
        category: 'vocabulary'
      }
    ]
  },
  {
    id: 'elem-basic-008',
    title: 'Elementary Vocabulary Test 8',
    titleZh: '基础词汇测试 8',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-008-01',
        question: 'What does "eat" mean?',
        questionZh: '"eat"是什么意思？',
        options: ['To drink', 'To consume food', 'To cook', 'To buy'],
        correctAnswer: 1,
        explanation: '"Eat" means to put food in the mouth.',
        explanationZh: '"eat"意思是把食物放进嘴里。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-02',
        question: 'Which word means "not new"?',
        questionZh: '哪个词表示"不新"？',
        options: ['New', 'Old', 'Fresh', 'Modern'],
        correctAnswer: 1,
        explanation: '"Old" means having existed for a long time.',
        explanationZh: '"old"意思是存在很长时间了。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-03',
        question: 'What is a "book"?',
        questionZh: '"book"是什么？',
        options: ['A type of food', 'Written or printed pages', 'A type of animal', 'A tool'],
        correctAnswer: 1,
        explanation: 'A book is a written or printed work of pages.',
        explanationZh: '书是书写或印刷的页面作品。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-04',
        question: 'Which word means "to look at"?',
        questionZh: '哪个词表示"看"？',
        options: ['Listen', 'Look', 'Hear', 'Touch'],
        correctAnswer: 1,
        explanation: '"Look" means to direct your eyes toward something.',
        explanationZh: '"look"意思是把眼睛朝向某物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-05',
        question: 'What is the opposite of "big"?',
        questionZh: '"big"的反义词是什么？',
        options: ['Large', 'Small', 'Huge', 'Tall'],
        correctAnswer: 1,
        explanation: '"Small" is the opposite of "big".',
        explanationZh: '"small"是"big"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-06',
        question: 'Which is a fruit?',
        questionZh: '哪个是水果？',
        options: ['Carrot', 'Banana', 'Potato', 'Onion'],
        correctAnswer: 1,
        explanation: 'A banana is a long curved fruit.',
        explanationZh: '香蕉是一种长弯曲的水果。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-07',
        question: 'What does "drink" mean?',
        questionZh: '"drink"是什么意思？',
        options: ['To eat', 'To swallow liquid', 'To cook', 'To wash'],
        correctAnswer: 1,
        explanation: '"Drink" means to take liquid into the mouth.',
        explanationZh: '"drink"意思是把液体放进嘴里。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-08',
        question: 'Which word means "to rest"?',
        questionZh: '哪个词表示"休息"？',
        options: ['Work', 'Sleep', 'Run', 'Play'],
        correctAnswer: 1,
        explanation: '"Sleep" means to rest with eyes closed.',
        explanationZh: '"sleep"意思是闭着眼睛休息。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-09',
        question: 'What is a "cat"?',
        questionZh: '"cat"是什么？',
        options: ['A dog', 'A small animal', 'A bird', 'A fish'],
        correctAnswer: 1,
        explanation: 'A cat is a small domesticated animal.',
        explanationZh: '猫是一种小型驯化动物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-10',
        question: 'Which word means "not old"?',
        questionZh: '哪个词表示"不老"？',
        options: ['Old', 'New', 'Ancient', 'Young'],
        correctAnswer: 1,
        explanation: '"New" means recently made.',
        explanationZh: '"new"意思是最近制造的。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-11',
        question: 'What does "go" mean?',
        questionZh: '"go"是什么意思？',
        options: ['To stay', 'To move', 'To stop', 'To wait'],
        correctAnswer: 1,
        explanation: '"Go" means to move or travel.',
        explanationZh: '"go"意思是移动或旅行。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-12',
        question: 'Which is a color?',
        questionZh: '哪个是颜色？',
        options: ['Dog', 'Red', 'Cat', 'Fish'],
        correctAnswer: 1,
        explanation: 'Red is a color.',
        explanationZh: '红色是一种颜色。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-13',
        question: 'What is a "dog"?',
        questionZh: '"dog"是什么？',
        options: ['A cat', 'An animal', 'A bird', 'A fish'],
        correctAnswer: 1,
        explanation: 'A dog is an animal.',
        explanationZh: '狗是一种动物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-14',
        question: 'Which word means "to say something"?',
        questionZh: '哪个词表示"说某事"？',
        options: ['Listen', 'Say', 'Hear', 'Read'],
        correctAnswer: 1,
        explanation: '"Say" means to speak words.',
        explanationZh: '"say"意思是说出 words。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-15',
        question: 'What is the opposite of "hot"?',
        questionZh: '"hot"的反义词是什么？',
        options: ['Warm', 'Cold', 'Cool', 'Mild'],
        correctAnswer: 1,
        explanation: '"Cold" is the opposite of "hot".',
        explanationZh: '"cold"是"hot"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-16',
        question: 'Which is a month?',
        questionZh: '哪个是月份？',
        options: ['Monday', 'July', 'Summer', 'Morning'],
        correctAnswer: 1,
        explanation: 'July is a month.',
        explanationZh: '七月是一个月份。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-17',
        question: 'What does "run" mean?',
        questionZh: '"run"是什么意思？',
        options: ['To walk', 'To move fast', 'To jump', 'To crawl'],
        correctAnswer: 1,
        explanation: '"Run" means to move at a fast pace.',
        explanationZh: '"run"意思是快速移动。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-18',
        question: 'Which word means "not small"?',
        questionZh: '哪个词表示"不小"？',
        options: ['Small', 'Big', 'Tiny', 'Little'],
        correctAnswer: 1,
        explanation: '"Big" means large in size.',
        explanationZh: '"big"意思是尺寸大。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-19',
        question: 'What is a "bird"?',
        questionZh: '"bird"是什么？',
        options: ['A fish', 'An animal with wings', 'A dog', 'A cat'],
        correctAnswer: 1,
        explanation: 'A bird is an animal with feathers and wings.',
        explanationZh: '鸟是有羽毛和翅膀的动物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-008-20',
        question: 'Which word means "to take food"?',
        questionZh: '哪个词表示"拿食物"？',
        options: ['Drink', 'Eat', 'Cook', 'Buy'],
        correctAnswer: 1,
        explanation: '"Eat" means to consume food.',
        explanationZh: '"eat"意思是消耗食物。',
        category: 'vocabulary'
      }
    ]
  },
  {
    id: 'elem-basic-009',
    title: 'Elementary Vocabulary Test 9',
    titleZh: '基础词汇测试 9',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-009-01',
        question: 'What does "happy" mean?',
        questionZh: '"happy"是什么意思？',
        options: ['Sad', 'Joyful', 'Angry', 'Tired'],
        correctAnswer: 1,
        explanation: '"Happy" means feeling pleasure.',
        explanationZh: '"happy"意思是感到快乐。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-02',
        question: 'Which word means "not happy"?',
        questionZh: '哪个词表示"不开心"？',
        options: ['Happy', 'Sad', 'Joyful', 'Excited'],
        correctAnswer: 1,
        explanation: '"Sad" means feeling sorrow.',
        explanationZh: '"sad"意思是感到悲伤。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-03',
        question: 'What is a "hand"?',
        questionZh: '"hand"是什么？',
        options: ['A foot', 'Part of the arm', 'A head', 'A leg'],
        correctAnswer: 1,
        explanation: 'A hand is the end part of the arm.',
        explanationZh: '手是手臂的末端部分。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-04',
        question: 'Which word means "to hold water"?',
        questionZh: '哪个词表示"装水"？',
        options: ['Pour', 'Container', 'Drink', 'Wash'],
        correctAnswer: 1,
        explanation: '"Container" means something that holds things.',
        explanationZh: '"container"意思是装东西的东西。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-05',
        question: 'What is the opposite of "full"?',
        questionZh: '"full"的反义词是什么？',
        options: ['Complete', 'Empty', 'Half', 'Part'],
        correctAnswer: 1,
        explanation: '"Empty" is the opposite of "full".',
        explanationZh: '"empty"是"full"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-06',
        question: 'Which is a vegetable?',
        questionZh: '哪个是蔬菜？',
        options: ['Apple', 'Tomato', 'Banana', 'Orange'],
        correctAnswer: 1,
        explanation: 'A tomato is often used as a vegetable in cooking.',
        explanationZh: '番茄在烹饪中常被用作蔬菜。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-07',
        question: 'What does "write" mean?',
        questionZh: '"write"是什么意思？',
        options: ['To read', 'To form letters', 'To speak', 'To listen'],
        correctAnswer: 1,
        explanation: '"Write" means to form letters on a surface.',
        explanationZh: '"write"意思是把字母写在表面上。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-08',
        question: 'Which word means "not hard"?',
        questionZh: '哪个词表示"不硬"？',
        options: ['Hard', 'Soft', 'Tough', 'Strong'],
        correctAnswer: 1,
        explanation: '"Soft" means not hard.',
        explanationZh: '"soft"意思是不硬。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-09',
        question: 'What is a "nose"?',
        questionZh: '"nose"是什么？',
        options: ['An eye', 'Part of the face', 'An ear', 'A mouth'],
        correctAnswer: 1,
        explanation: 'A nose is the part of the face used for smelling.',
        explanationZh: '鼻子是脸上用来闻的部分。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-10',
        question: 'Which word means "to open"?',
        questionZh: '哪个词表示"打开"？',
        options: ['Close', 'Open', 'Shut', 'Cover'],
        correctAnswer: 1,
        explanation: '"Open" means to move so as to allow access.',
        explanationZh: '"open"意思是移动以允许进入。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-11',
        question: 'What is the opposite of "near"?',
        questionZh: '"near"的反义词是什么？',
        options: ['Close', 'Far', 'Here', 'Next'],
        correctAnswer: 1,
        explanation: '"Far" is the opposite of "near".',
        explanationZh: '"far"是"near"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-12',
        question: 'Which is a time of day?',
        questionZh: '哪个是一天中的时间？',
        options: ['Monday', 'Afternoon', 'January', 'Summer'],
        correctAnswer: 1,
        explanation: 'Afternoon is the time from noon to evening.',
        explanationZh: '下午是从中午到晚上的时间。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-13',
        question: 'What does "carry" mean?',
        questionZh: '"carry"是什么意思？',
        options: ['To drop', 'To hold and move', 'To throw', 'To catch'],
        correctAnswer: 1,
        explanation: '"Carry" means to hold and move something.',
        explanationZh: '"carry"意思是拿着并移动某物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-14',
        question: 'Which word means "not fast"?',
        questionZh: '哪个词表示"不快"？',
        options: ['Fast', 'Slow', 'Quick', 'Rapid'],
        correctAnswer: 1,
        explanation: '"Slow" means not fast.',
        explanationZh: '"slow"意思是不快。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-15',
        question: 'What is a "head"?',
        questionZh: '"head"是什么？',
        options: ['A hand', 'The top part of the body', 'A foot', 'An arm'],
        correctAnswer: 1,
        explanation: 'A head is the upper part of the body.',
        explanationZh: '头是身体的上部。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-16',
        question: 'Which word means "to fall down"?',
        questionZh: '哪个词表示"倒下"？',
        options: ['Stand', 'Fall', 'Jump', 'Run'],
        correctAnswer: 1,
        explanation: '"Fall" means to move downward quickly.',
        explanationZh: '"fall"意思是快速向下移动。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-17',
        question: 'What does "help" mean?',
        questionZh: '"help"是什么意思？',
        options: ['To hurt', 'To assist', 'To ignore', 'To avoid'],
        correctAnswer: 1,
        explanation: '"Help" means to assist someone.',
        explanationZh: '"help"意思是帮助某人。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-18',
        question: 'Which is an animal?',
        questionZh: '哪个是动物？',
        options: ['Table', 'Bird', 'Chair', 'Book'],
        correctAnswer: 1,
        explanation: 'A bird is an animal.',
        explanationZh: '鸟是一种动物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-19',
        question: 'What is the opposite of "open"?',
        questionZh: '"open"的反义词是什么？',
        options: ['Uncover', 'Close', 'Start', 'Begin'],
        correctAnswer: 1,
        explanation: '"Close" is the opposite of "open".',
        explanationZh: '"close"是"open"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-009-20',
        question: 'Which word means "not quiet"?',
        questionZh: '哪个词表示"不安静"？',
        options: ['Quiet', 'Loud', 'Silent', 'Soft'],
        correctAnswer: 1,
        explanation: '"Loud" means making much noise.',
        explanationZh: '"loud"意思是发出很多噪音。',
        category: 'vocabulary'
      }
    ]
  },
  {
    id: 'elem-basic-010',
    title: 'Elementary Vocabulary Test 10',
    titleZh: '基础词汇测试 10',
    level: 'elementary',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 1,
    questions: [
      {
        id: 'elem-basic-010-01',
        question: 'What does "cold" mean?',
        questionZh: '"cold"是什么意思？',
        options: ['Hot', 'Low temperature', 'Warm', 'Cool'],
        correctAnswer: 1,
        explanation: '"Cold" means having a low temperature.',
        explanationZh: '"cold"意思是温度低。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-02',
        question: 'Which word means "to see"?',
        questionZh: '哪个词表示"看"？',
        options: ['Hear', 'See', 'Touch', 'Smell'],
        correctAnswer: 1,
        explanation: '"See" means to perceive with the eyes.',
        explanationZh: '"see"意思是用眼睛感知。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-03',
        question: 'What is a "door"?',
        questionZh: '"door"是什么？',
        options: ['A window', 'An entrance', 'A wall', 'A roof'],
        correctAnswer: 1,
        explanation: 'A door is an entrance.',
        explanationZh: '门是一个入口。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-04',
        question: 'Which word means "to hold"?',
        questionZh: '哪个词表示"拿着"？',
        options: ['Drop', 'Hold', 'Throw', 'Catch'],
        correctAnswer: 1,
        explanation: '"Hold" means to grasp in the hands.',
        explanationZh: '"hold"意思是用手抓住。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-05',
        question: 'What is the opposite of "tall"?',
        questionZh: '"tall"的反义词是什么？',
        options: ['High', 'Short', 'Long', 'Wide'],
        correctAnswer: 1,
        explanation: '"Short" is the opposite of "tall".',
        explanationZh: '"short"是"tall"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-06',
        question: 'Which is a shape?',
        questionZh: '哪个是形状？',
        options: ['Red', 'Circle', 'Hot', 'Big'],
        correctAnswer: 1,
        explanation: 'A circle is a round shape.',
        explanationZh: '圆形是一种圆形形状。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-07',
        question: 'What does "fix" mean?',
        questionZh: '"fix"是什么意思？',
        options: ['Break', 'Repair', 'Destroy', 'Damage'],
        correctAnswer: 1,
        explanation: '"Fix" means to repair.',
        explanationZh: '"fix"意思是修理。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-08',
        question: 'Which word means "not sad"?',
        questionZh: '哪个词表示"不悲伤"？',
        options: ['Sad', 'Happy', 'Crying', 'Angry'],
        correctAnswer: 1,
        explanation: '"Happy" means not sad.',
        explanationZh: '"happy"意思是不悲伤。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-09',
        question: 'What is a "foot"?',
        questionZh: '"foot"是什么？',
        options: ['A hand', 'The lower leg', 'An arm', 'A head'],
        correctAnswer: 1,
        explanation: 'A foot is the lower part of the leg.',
        explanationZh: '脚是腿的下部。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-10',
        question: 'Which word means "to pull"?',
        questionZh: '哪个词表示"拉"？',
        options: ['Push', 'Pull', 'Throw', 'Drop'],
        correctAnswer: 1,
        explanation: '"Pull" means to draw toward you.',
        explanationZh: '"pull"意思是向你拉。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-11',
        question: 'What is the opposite of "clean"?',
        questionZh: '"clean"的反义词是什么？',
        options: ['Pure', 'Dirty', 'Fresh', 'Clear'],
        correctAnswer: 1,
        explanation: '"Dirty" is the opposite of "clean".',
        explanationZh: '"dirty"是"clean"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-12',
        question: 'Which is a season?',
        questionZh: '哪个是季节？',
        options: ['Monday', 'Spring', 'Morning', 'June'],
        correctAnswer: 1,
        explanation: 'Spring is a season.',
        explanationZh: '春天是一个季节。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-13',
        question: 'What does "count" mean?',
        questionZh: '"count"是什么意思？',
        options: ['To hide', 'To find the number', 'To guess', 'To lose'],
        correctAnswer: 1,
        explanation: '"Count" means to determine the number.',
        explanationZh: '"count"意思是确定数量。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-14',
        question: 'Which word means "not fast"?',
        questionZh: '哪个词表示"不快"？',
        options: ['Fast', 'Slow', 'Quick', 'Rapid'],
        correctAnswer: 1,
        explanation: '"Slow" means not fast.',
        explanationZh: '"slow"意思是不快。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-15',
        question: 'What is a "hat"?',
        questionZh: '"hat"是什么？',
        options: ['A shoe', 'Head covering', 'A glove', 'A belt'],
        correctAnswer: 1,
        explanation: 'A hat is a head covering.',
        explanationZh: '帽子是头部的覆盖物。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-16',
        question: 'Which word means "to push"?',
        questionZh: '哪个词表示"推"？',
        options: ['Pull', 'Push', 'Hold', 'Carry'],
        correctAnswer: 1,
        explanation: '"Push" means to exert force away.',
        explanationZh: '"push"意思是用力推开。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-17',
        question: 'What does "speak" mean?',
        questionZh: '"speak"是什么意思？',
        options: ['To listen', 'To talk', 'To hear', 'To read'],
        correctAnswer: 1,
        explanation: '"Speak" means to say words.',
        explanationZh: '"speak"意思是说话。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-18',
        question: 'Which is a body part?',
        questionZh: '哪个是身体部位？',
        options: ['Table', 'Eye', 'Chair', 'Book'],
        correctAnswer: 1,
        explanation: 'An eye is a body part.',
        explanationZh: '眼睛是身体部位。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-19',
        question: 'What is the opposite of "fast"?',
        questionZh: '"fast"的反义词是什么？',
        options: ['Quick', 'Slow', 'Rapid', 'Speedy'],
        correctAnswer: 1,
        explanation: '"Slow" is the opposite of "fast".',
        explanationZh: '"slow"是"fast"的反义词。',
        category: 'vocabulary'
      },
      {
        id: 'elem-basic-010-20',
        question: 'Which word means "not dark"?',
        questionZh: '哪个词表示"不暗"？',
        options: ['Dark', 'Bright', 'Black', 'Dim'],
        correctAnswer: 1,
        explanation: '"Bright" means not dark.',
        explanationZh: '"bright"意思是不暗。',
        category: 'vocabulary'
      }
    ]
  }
];