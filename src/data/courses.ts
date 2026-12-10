import { Course, CourseUnit } from '../types';
import { academicVocabularyUnits } from './courses/expanded/academic-vocabulary';
import { academicWritingUnits } from './courses/expanded/academic-writing';
import { advancedAcademicEnglishUnits } from './courses/expanded/advanced-academic-english';
import { aiFluencyUnits } from './courses/expanded/ai-fluency';
import { businessEnglishUnits } from './courses/expanded/business-english';
import { businessNegotiationUnits } from './courses/expanded/business-negotiation';
import { climateSolutionsUnits } from './courses/expanded/climate-solutions';
import { conversationMasteryUnits } from './courses/expanded/conversation-mastery';
import { creativeMediaUnits } from './courses/expanded/creative-media';
import { creativeWritingWorkshopUnits } from './courses/expanded/creative-writing-workshop';
import { crossCulturalBusinessUnits } from './courses/expanded/cross-cultural-business';
import { crossCulturalUnits } from './courses/expanded/cross-cultural';
import { culturalFluencyUnits } from './courses/expanded/cultural-fluency';
import { digitalEconomyUnits } from './courses/expanded/digital-economy';
import { elementaryExtraUnits } from './courses/expanded/elementary-extra';
import { futureWorkUnits } from './courses/expanded/future-work';
import { globalHealthUnits } from './courses/expanded/global-health';
import { humanitiesClassicsUnits } from './courses/expanded/humanities-classics';
import { ieltsAcademicProUnits } from './courses/expanded/ielts-academic-pro';
import { ieltsAcademicUnits } from './courses/expanded/ielts-academic';
import { juniorExtraUnits } from './courses/expanded/junior-extra';
import { listeningBreakthroughUnits } from './courses/expanded/listening-breakthrough';
import { literaryAppreciationUnits } from './courses/expanded/literary-appreciation';
import { negotiationEnglishUnits } from './courses/expanded/negotiation-english';
import { newsLiteracyUnits } from './courses/expanded/news-literacy';
import { oralEnglishMasteryUnits } from './courses/expanded/oral-english-mastery';
import { pronunciationProUnits } from './courses/expanded/pronunciation-pro';
import { publicSpeakingAdvancedUnits } from './courses/expanded/public-speaking-advanced';
import { readingStrategiesUnits } from './courses/expanded/reading-strategies';
import { seniorExtraUnits } from './courses/expanded/senior-extra';
import { techEnglishUnits } from './courses/expanded/tech-english';
import { techFrontiersUnits } from './courses/expanded/tech-frontiers';
import { thesisWritingUnits } from './courses/expanded/thesis-writing';
import { translationTechniquesUnits } from './courses/expanded/translation-techniques';
import { travelEnglishUnits } from './courses/expanded/travel-english';
import { universityExtraUnits } from './courses/expanded/university-extra';
import { writingMasterUnits } from './courses/expanded/writing-master';
import { megaCourseUnits } from './courses/mega-units';
import { megaCourseUnits2 } from './courses/mega-units-2';
import { megaCourseUnits3 } from './courses/mega-units-3';
import { megaCourseUnits4 } from './courses/mega-units-4';
import { withCourseEnhancements, dedupeUnitBodies, type EnhancedCourseUnit } from './courses/courseEnhancer';
import { expandShortUnits, reconcileWordCounts } from './courses/shortUnitExpander';

// ============================================================
// 人教版小学英语 PEP（三年级起点）3-6年级共24个单元
// ============================================================
const elementaryUnits: CourseUnit[] = [
  // ===== 三年级上册（Grade 3 Semester 1）=====
  {
    id: 'ele-g3s1-u1',
    title: 'Hello!',
    titleZh: '你好！',
    contentEn: `Hello! My name is Chen Yang. I am eight years old. I am in Class One, Grade Three. Nice to meet you!

Good morning, Miss Wang! Good morning! How are you? I am fine, thank you. And you? I am fine, too.

This is my school. It is big and beautiful. There are many classrooms and a big playground. I like my school very much.

I have a new friend. His name is Mike. He is from the USA. He is tall and friendly. We often play together at recess. We are good friends now!`,
    contentZh: `你好！我叫陈阳。我今年八岁了。我在三年级一班。很高兴认识你！

早上好，王老师！早上好！你好吗？我很好，谢谢。你呢？我也很好。

这是我的学校。它又大又美丽。有很多教室和一个大的操场。我非常喜欢我的学校。

我有一个新朋友。他叫麦克。他来自美国。他又高又友好。我们常常在下课时一起玩。我们现在是好朋友了！`,
    wordCount: 108,
  },
  {
    id: 'ele-g3s1-u2',
    title: 'Colours',
    titleZh: '颜色',
    contentEn: `Red, yellow, blue, green, orange, purple, pink and white. These are beautiful colours! I can see colours everywhere.

Look at my balloon! It is red. Very nice! What colour is your bag? My bag is blue.

The sky is blue. The sun is yellow. The grass is green. The clouds are white. Colours make our world beautiful!

I like blue best. What about you? What is your favourite colour?`,
    contentZh: `红色、黄色、蓝色、绿色、橙色、紫色、粉色和白色。这些是美丽的颜色！我到处都能看到颜色。

看我的气球！它是红色的。真好看！你的书包是什么颜色？我的书包是蓝色的。

天空是蓝色的。太阳是黄色的。草地是绿色的。云是白色的。颜色使我们的世界变得美丽！

我最喜欢蓝色。你呢？你最喜欢什么颜色？`,
    wordCount: 98,
  },
  {
    id: 'ele-g3s1-u3',
    title: 'Look at Me!',
    titleZh: '看我！',
    contentEn: `This is my face. I have two eyes, one nose and one mouth. I can see with my eyes. I can smell with my nose.

How are you today? I am happy! I am sad. I am tired. I am excited.

Touch your head. Touch your face. Touch your nose. Touch your ears. Touch your eyes. Touch your mouth. Great job!

I can draw a face. Two eyes, one nose and one mouth. This is me!`,
    contentZh: `这是我的脸。我有两只眼睛、一个鼻子和一张嘴。我用眼睛看东西。我用鼻子闻味道。

你今天怎么样？我很开心！我很伤心。我很累。我很兴奋。

摸摸你的头。摸摸你的脸。摸摸你的鼻子。摸摸你的耳朵。摸摸你的眼睛。摸摸你的嘴巴。真棒！

我会画一张脸。两只眼睛、一个鼻子和一张嘴。这是我！`,
    wordCount: 92,
  },
  {
    id: 'ele-g3s1-u4',
    title: 'We Love Animals',
    titleZh: '我们爱动物',
    contentEn: `I love animals! What is this? It is a bird. It is small and can fly. What is that? That is a panda. It is from China. It is cute!

Look at the elephant! It is big. It has a long nose. The elephant can drink water with its nose. How interesting!

I have a dog. Its name is Wangwang. It is brown and white. It likes to run and play. It is my good friend.

We should protect animals. They are our friends.`,
    contentZh: `我喜欢动物！这是什么？它是一只鸟。它很小，会飞。那是什么？那是熊猫。它来自中国。它很可爱！

看那只大象！它很大。它有一个长长的鼻子。大象能用鼻子喝水。真有趣！

我有一只狗。它叫汪汪。它是棕色和白色的。它喜欢跑和玩。它是我的好朋友。

我们应该保护动物。它们是我们的朋友。`,
    wordCount: 98,
  },
  {
    id: 'ele-g3s1-u5',
    title: "Let's Eat!",
    titleZh: '一起吃东西吧！',
    contentEn: `I am hungry! I would like some bread, please. Here you are. Thank you! You are welcome.

I like milk and eggs. I like juice and rice. What would you like? I would like some water, please.

Have some cake, Tom. No, thank you. Have some fruit. Oh, yes, please! An apple a day keeps the doctor away!

Breakfast is important. Lunch is important. Dinner is important. We should eat three meals a day. Healthy food makes us strong!`,
    contentZh: `我饿了！我想要一些面包。给你。谢谢！不客气。

我喜欢牛奶和鸡蛋。我喜欢果汁和米饭。你想要什么？我想要一些水。

吃点蛋糕吧，汤姆。不，谢谢。吃点水果吧。哦，好的，请给我一个！一天一苹果，医生远离我！

早餐很重要。午餐很重要。晚餐很重要。我们应该每天吃三顿饭。健康食物使我们强壮！`,
    wordCount: 98,
  },
  {
    id: 'ele-g3s1-u6',
    title: 'Happy Birthday!',
    titleZh: '生日快乐！',
    contentEn: `Happy birthday to you! Happy birthday to you! Today is my birthday. I am nine years old now!

How old are you, Li Ming? I am nine. How about you? I am eight. Nice!

I have many gifts. A red pencil, a blue bag, a big cake and some flowers. Thank you, Mum and Dad! You are the best!

Let's eat the birthday cake! One, two, three... Make a wish! I wish for a new bicycle.`,
    contentZh: `祝你生日快乐！祝你生日快乐！今天是我的生日。我现在九岁了！

你几岁了，李明？我九岁了。你呢？我八岁了。真好！

我有很多礼物。一支红色的铅笔、一个蓝色的书包、一个大的生日蛋糕和一些花。谢谢爸爸妈妈！你们是最棒的！

让我们吃生日蛋糕吧！一、二、三……许个愿吧！我希望得到一辆新自行车。`,
    wordCount: 95,
  },
  // ===== 三年级下册（Grade 3 Semester 2）=====
  {
    id: 'ele-g3s2-u1',
    title: 'Welcome Back to School!',
    titleZh: '欢迎回到学校！',
    contentEn: `Welcome back to school! Nice to see you again! Nice to see you, too!

I have a new teacher. Her name is Miss White. She is from the UK. She teaches us English. She is kind and beautiful.

This is my friend, Amy. She is from Canada. She has big eyes and brown hair. We are in the same class.

I have a new schoolbag. It is blue and white. I have many new books in it. I am happy to be back at school!`,
    contentZh: `欢迎回到学校！很高兴又见到你了！我也很高兴见到你！

我有一位新老师。她叫怀特老师。她来自英国。她教我们英语。她很善良很美丽。

这是我的朋友，艾米。她来自加拿大。她有大大的眼睛和棕色的头发。我们在同一个班。

我有一个新书包。它是蓝白相间的。里面有好多新书。我很高兴回到学校！`,
    wordCount: 92,
  },
  {
    id: 'ele-g3s2-u2',
    title: 'My Family',
    titleZh: '我的家人',
    contentEn: `This is my family. There are four people in my family. My father, my mother, my sister and me.

My father is a doctor. He works in a hospital. He wears a white coat. He is busy but kind.

My mother is a teacher. She teaches in a primary school. She is very patient. She cooks delicious food for us every day.

My sister is a student too. She is in Grade Five. She likes to draw pictures. I love my family!`,
    contentZh: `这是我的家人。我家有四口人。爸爸、妈妈、姐姐和我。

我爸爸是一名医生。他在医院工作。他穿着白大褂。他很忙但很善良。

我妈妈是一名老师。她在一所小学教书。她很有耐心。她每天为我们做美味的饭菜。

我姐姐也是一名学生。她上五年级了。她喜欢画画。我爱我的家人！`,
    wordCount: 92,
  },
  {
    id: 'ele-g3s2-u3',
    title: 'At the Zoo',
    titleZh: '在动物园',
    contentEn: `Today we go to the zoo. I am so excited! Look at the giraffe! It is so tall. It has a very long neck.

The elephant has a long nose and big ears. It can splash water. The monkey is so funny! It climbs up and down the tree.

The panda is black and white. It eats bamboo. It is shy. The tiger is scary. It has sharp teeth.

I love all the animals. Animals are interesting and wonderful!`,
    contentZh: `今天我们去动物园。我太兴奋了！看那只长颈鹿！它好高啊。它有长长的脖子。

大象有长长的鼻子和大大的耳朵。它能喷水。猴子太好笑了！它上下爬树。

熊猫是黑白相间的。它吃竹子。它很害羞。老虎很可怕。它有尖尖的牙齿。

我喜欢所有的动物。动物真有趣真奇妙！`,
    wordCount: 95,
  },
  {
    id: 'ele-g3s2-u4',
    title: 'Where Is My Car?',
    titleZh: '我的小汽车在哪里？',
    contentEn: `Where is my car? Is it in the toy box? No, it is not. Is it under the chair? Yes, it is there!

I have many toys. A ball, a doll, a car and some books. I put them in the toy box after playing.

Mum, where is my schoolbag? Is it on the desk? No, it is not. Is it in your bedroom? Oh, yes! Here it is!

I need to be more organized. I should put things in the right place every time.`,
    contentZh: `我的小汽车在哪里？它在玩具箱里吗？不，它不在。它在椅子下面吗？是的，它在那里！

我有很多玩具。一个球、一个娃娃、一辆小汽车和一些书。玩完之后我把它们放进玩具箱。

妈妈，我的书包在哪里？它在桌子上吗？不，它不在。它在你的卧室里吗？哦，是的！找到了！

我需要更有条理。我应该每次把东西放在正确的地方。`,
    wordCount: 95,
  },
  {
    id: 'ele-g3s2-u5',
    title: 'Do You Like Pears?',
    titleZh: '你喜欢梨吗？',
    contentEn: `Do you like pears? Yes, I do. They are sweet and juicy. Do you like apples? No, I do not like apples.

I like bananas. They are yellow and delicious. I like oranges. They are round and sweet. What about you?

I do not like grapes. They are too sour. But my brother likes grapes very much. Everyone has different tastes.

Fruits are good for us. We should eat more fruits and vegetables every day. An apple a day keeps the doctor away!`,
    contentZh: `你喜欢梨吗？是的，我喜欢。它们又甜又多汁。你喜欢苹果吗？不，我不喜欢苹果。

我喜欢香蕉。它们是黄色的，很好吃。我喜欢橙子。它们又圆又甜。你呢？

我不喜欢葡萄。它们太酸了。但我哥哥非常喜欢葡萄。每个人口味不同。

水果对我们有好处。我们应该每天多吃水果和蔬菜。一天一个苹果，医生远离我！`,
    wordCount: 95,
  },
  {
    id: 'ele-g3s2-u6',
    title: 'How Many?',
    titleZh: '有多少？',
    contentEn: `One, two, three, four, five, six, seven, eight, nine, ten. I can count from one to ten now!

Look at the blackboard! How many books do you see? One, two, three... I see ten books. Very good!

I have eleven pencils in my pencil box. I have twelve crayons. How many rulers do you have? I have eight rulers.

Counting is fun! We can count everything. How many stars can you count in the sky?`,
    contentZh: `一、二、三、四、五、六、七、八、九、十。我现在能从一数到十了！

看黑板！你能看到多少本书？一、二、三……我看到了十本书。非常好！

我的铅笔盒里有十一支铅笔。我有十二支蜡笔。你有多少把尺子？我有八把尺子。

数数真有趣！我们可以数任何东西。你能数到天上有多少颗星星吗？`,
    wordCount: 95,
  },
  // ===== 四年级上册（Grade 4 Semester 1）=====
  {
    id: 'ele-g4s1-u1',
    title: 'My Classroom',
    titleZh: '我的教室',
    contentEn: `This is my classroom. It is big and clean. There is a blackboard, a teacher's desk and many chairs.

Where is the map? It is on the wall. Where is the clock? It is on the wall, too.

I sit near the window. I can see the garden from my seat. It is very nice and peaceful.

We clean the classroom every day. We keep it clean and tidy. I love my classroom!`,
    contentZh: `这是我的教室。它又大又干净。有一块黑板、一张讲台和很多椅子。

地图在哪里？它在墙上。时钟在哪里？它也在墙上。

我坐在窗户旁边。我可以从座位上看到花园。它非常美丽和宁静。

我们每天打扫教室。我们保持它干净整洁。我爱我的教室！`,
    wordCount: 98,
  },
  {
    id: 'ele-g4s1-u2',
    title: 'School Things',
    titleZh: '学习用品',
    contentEn: `I have a new pencil box. It is blue and beautiful. In my pencil box, I have pencils, erasers and rulers.

May I use your pencil? Sure! Here you are. Thank you! You are welcome.

I need a pen. I need some paper. I need my notebook. I need my schoolbag.

Being organized with school things is important. I always keep my things in order.`,
    contentZh: `我有一个新的铅笔盒。它是蓝色的，很漂亮。在我的铅笔盒里，我有铅笔、橡皮和尺子。

我可以用一下你的铅笔吗？当然！给你。谢谢！不客气。

我需要一支笔。我需要一些纸。我需要我的笔记本。我需要我的书包。

整理好学习用品很重要。我总是把我的东西整理得井井有条。`,
    wordCount: 95,
  },
  {
    id: 'ele-g4s1-u3',
    title: 'Food and Drinks',
    titleZh: '食物和饮料',
    contentEn: `I am hungry after class. I go to the school shop. I would like a hamburger and some juice.

What would you like? I would like some rice and vegetables. I do not like hot food.

My favourite food is dumplings. They are delicious! My mother makes the best dumplings in the world.

Drinking water is important. I drink eight glasses of water every day. Water is good for my health.`,
    contentZh: `下课后我很饿。我去学校的小卖部。我想要一个汉堡和一些果汁。

你想要什么？我想要一些米饭和蔬菜。我不喜欢辣的食物。

我最喜欢的食物是饺子。饺子很好吃！我妈妈做的饺子是世界上最好吃的。

喝水很重要。我每天喝八杯水。水对我的健康有好处。`,
    wordCount: 95,
  },
  {
    id: 'ele-g4s1-u4',
    title: 'Vegetables',
    titleZh: '蔬菜',
    contentEn: `Vegetables are good for us. I eat tomatoes and potatoes every day. They are healthy and delicious.

Do you like carrots? Yes, I do. They are sweet and good for my eyes.

I do not like onions. They make me cry! But my father says they are very nutritious.

We should eat more vegetables. Green vegetables like spinach and broccoli are super healthy!`,
    contentZh: `蔬菜对我们有好处。我每天吃西红柿和土豆。它们健康又好吃。

你喜欢胡萝卜吗？是的，我喜欢。它们甜甜的，对眼睛有好处。

我不喜欢洋葱。它们让我流泪！但是我爸爸说它们很有营养。

我们应该多吃蔬菜。绿叶蔬菜如菠菜和西兰花超级健康！`,
    wordCount: 92,
  },
  {
    id: 'ele-g4s1-u5',
    title: 'Weather',
    titleZh: '天气',
    contentEn: `What is the weather like today? It is sunny and warm. It is a beautiful day!

Yesterday it was rainy and cool. I brought my umbrella and wore my raincoat.

In spring, the weather is warm and windy. In summer, it is hot and sunny.

I like sunny days best. What is your favourite weather? I like snowy days too!`,
    contentZh: `今天天气怎么样？天气晴朗又暖和。这是美好的一天！

昨天又下雨又凉爽。我带了雨伞，穿了雨衣。

春天，天气温暖又多风。夏天，天气炎热又阳光充足。

我最喜欢晴天。你呢？我也喜欢下雪天！`,
    wordCount: 95,
  },
  {
    id: 'ele-g4s1-u6',
    title: 'Seasons',
    titleZh: '季节',
    contentEn: `There are four seasons in a year: spring, summer, autumn and winter. Each season is beautiful in its own way.

In spring, flowers bloom and birds sing. The weather is warm and comfortable. It is the best season for outings.

In summer, it is very hot. Children love to swim in summer. In autumn, leaves turn yellow and fall.

Winter is cold and snowy. Children can make snowmen and go skating. Every season brings us joy!`,
    contentZh: `一年有四个季节：春、夏、秋、冬。每个季节都有自己的美。

春天，花儿盛开，鸟儿歌唱。天气温暖舒适。这是最适合郊游的季节。

夏天，天气很热。孩子们喜欢在夏天游泳。秋天，叶子变黄飘落。

冬天寒冷又下雪。孩子们可以堆雪人、滑雪。每个季节都给我们带来快乐！`,
    wordCount: 95,
  },
  // ===== 四年级下册（Grade 4 Semester 2）=====
  {
    id: 'ele-g4s2-u1',
    title: 'My Town',
    titleZh: '我的城镇',
    contentEn: `I live in a small town. There is a park, a supermarket and a hospital near my home.

Where is the post office? It is next to the bank. The bank is across from the school.

I usually walk to school. It takes about fifteen minutes. My school is not far from my home.

My town is quiet and beautiful. I love my town very much!`,
    contentZh: `我住在一个小镇上。我家附近有一个公园、一个超市和一家医院。

邮递局在哪里？它在银行旁边。银行在学校对面。

我通常走路去学校。大约需要十五分钟。我的学校离家不远。

我的小镇安静又美丽。我非常喜欢我的小镇！`,
    wordCount: 98,
  },
  {
    id: 'ele-g4s2-u2',
    title: 'What Time Is It?',
    titleZh: '现在几点了？',
    contentEn: `What time is it? It is seven o'clock. Time for breakfast! It is eight o'clock. Time for class!

I get up at six thirty every morning. I go to school at seven forty-five.

Classes start at eight thirty. We have four classes in the morning and two in the afternoon.

It is four thirty. School is over! I go home and do my homework first, then play.`,
    contentZh: `现在几点了？七点了。该吃早餐了！八点了。该上课了！

我每天早上六点半起床。七点四十五分去上学。

八点半开始上课。上午有四节课，下午有两节课。

四点半了。放学了！我回家先做作业，然后玩耍。`,
    wordCount: 95,
  },
  {
    id: 'ele-g4s2-u3',
    title: 'Clothes',
    titleZh: '衣服',
    contentEn: `It is cold today. I wear my warm coat and scarf. I also wear my gloves and boots.

What are you wearing? I am wearing a blue sweater and grey pants. I look smart!

In summer, I wear T-shirts and shorts. They are cool and comfortable.

We should wear appropriate clothes for different weather. It keeps us healthy!`,
    contentZh: `今天很冷。我穿着暖和的外套和围巾。我也戴着手套和靴子。

你穿着什么？我穿着蓝色毛衣和灰色裤子。我看起来很精神！

夏天，我穿T恤和短裤。它们凉爽又舒服。

我们应该根据不同天气穿合适的衣服。这样能保持健康！`,
    wordCount: 92,
  },
  {
    id: 'ele-g4s2-u4',
    title: 'Hobbies',
    titleZh: '爱好',
    contentEn: `What are your hobbies? I like reading books and drawing pictures. I also like singing and dancing.

My brother likes playing football. He plays football every Saturday with his friends.

I collect stamps. I have stamps from many countries. Some are very old and valuable.

Hobbies make our life interesting and enjoyable. Everyone should have a hobby!`,
    contentZh: `你的爱好是什么？我喜欢读书和画画。我也喜欢唱歌跳舞。

我哥哥喜欢踢足球。他每周六和朋友们踢足球。

我收集邮票。我有来自很多国家的邮票。有些很旧，很珍贵。

爱好让我们的生活有趣愉快。每个人都应该有一个爱好！`,
    wordCount: 95,
  },
  {
    id: 'ele-g4s2-u5',
    title: 'Chores',
    titleZh: '家务',
    contentEn: `I help my mother with chores at home. I make my bed every morning before school.

I also set the table for dinner. After dinner, I wash the dishes. It is not too hard.

I sweep the floor on weekends. I water the flowers every day. My parents say I am a helpful child.

Doing chores teaches me to be responsible. Every family member should contribute!`,
    contentZh: `我在家帮妈妈做家务。每天早上上学前，我整理床铺。

我也摆餐桌准备晚餐。晚餐后，我洗碗。不是很辛苦。

我周末扫地。我每天浇花。爸爸妈妈说我是个有用的孩子。

做家务教会我负责任。每个家庭成员都应该出一份力！`,
    wordCount: 95,
  },
  {
    id: 'ele-g4s2-u6',
    title: 'Review',
    titleZh: '复习',
    contentEn: `We review what we have learned this semester. We review words, sentences and dialogues.

I can introduce myself in English now. I can describe my family, my school and my hobbies.

I can talk about the weather and the seasons. I can count numbers and tell the time.

I have learned so much! I am proud of myself. Next semester, I will learn even more!`,
    contentZh: `我们复习这学期学到的东西。我们复习单词、句子和对话。

我现在能用英语介绍自己了。我能描述我的家人、学校和爱好。

我能谈论天气和季节。我能数数字和报时间。

我学到了这么多！我为自己感到骄傲。下学期，我会学到更多！`,
    wordCount: 92,
  },
  // ===== 五年级上册（Grade 5 Semester 1）=====
  {
    id: 'ele-g5s1-u1',
    title: 'My Day',
    titleZh: '我的一天',
    contentEn: `I have a busy day every day. I get up at six thirty. I brush my teeth and wash my face, then have breakfast.

I go to school at seven thirty. Classes start at eight. I have math, Chinese, English and other subjects.

After school, I do my homework first. Then I practice the piano for one hour. After that, I play with my friends.

I go to bed at nine thirty. Every day is busy but meaningful!`,
    contentZh: `我每天都很忙。六点半起床。刷牙洗脸，然后吃早餐。

七点半去上学。八点开始上课。我有数学、语文、英语和其他科目。

放学后，我首先做作业。然后练习钢琴一小时。之后，和朋友们玩。

九点半上床睡觉。每天都很忙但很有意义！`,
    wordCount: 98,
  },
  {
    id: 'ele-g5s1-u2',
    title: 'Physical Appearance',
    titleZh: '外貌',
    contentEn: `What does your mother look like? She is tall and has long black hair. She has kind eyes.

My father is of medium height. He has short hair and wears glasses. He looks very smart.

I take after my mother. I have her eyes and smile. My brother takes after our father.

Everyone has a unique appearance. That is what makes us special!`,
    contentZh: `你妈妈长什么样？她很高，有一头长长的黑发。她有慈祥的眼睛。

我爸爸中等身材。他留着短发，戴眼镜。他看起来很帅。

我随我妈妈。我有她的眼睛和微笑。我哥哥随我们爸爸。

每个人都有独特的外貌。这就是让我们特别的地方！`,
    wordCount: 95,
  },
  {
    id: 'ele-g5s1-u3',
    title: 'Clothing',
    titleZh: '服装',
    contentEn: `I like wearing casual clothes on weekends. I wear T-shirts and jeans. They are comfortable.

For school, I wear a uniform. It is a white shirt and blue pants or skirt. I look neat and tidy.

What should I wear for the party? You could wear a dress or a suit. You will look wonderful!

Different occasions need different clothing. It is important to dress appropriately!`,
    contentZh: `周末我喜欢穿休闲装。我穿T恤和牛仔裤。它们很舒服。

上学时，我穿校服。是白色衬衫和蓝色裤子或裙子。我看起来整洁又精神。

参加聚会我应该穿什么？你可以穿连衣裙或西装。你会很漂亮的！

不同场合需要不同的服装。穿得得体很重要！`,
    wordCount: 95,
  },
  {
    id: 'ele-g5s1-u4',
    title: 'Hobbies',
    titleZh: '爱好',
    contentEn: `What are your hobbies? I like collecting stamps and reading novels in my free time.

My friend Peter likes taking photos. He has a beautiful camera. He takes photos of everything beautiful.

Another hobby of mine is gardening. I grow flowers in my small garden. They bloom beautifully every spring.

Hobbies enrich our lives. They help us relax and learn new things. What is your hobby?`,
    contentZh: `你的爱好是什么？我喜欢在空闲时间收集邮票和读小说。

我的朋友彼得喜欢摄影。他有一台漂亮的相机。他拍摄所有美丽的事物。

我的另一个爱好是园艺。我在我小花园里种花。它们每年春天都很美丽地绽放。

爱好丰富我们的生活。它们帮助我们放松和学习新事物。你的爱好是什么？`,
    wordCount: 98,
  },
  {
    id: 'ele-g5s1-u5',
    title: 'Animals',
    titleZh: '动物',
    contentEn: `I am interested in wild animals. The lion is called the king of the animal world. It is strong and powerful.

The cheetah is the fastest land animal. It can run as fast as a car on the highway.

Dolphins are very intelligent. They can understand human commands and perform amazing tricks.

We must protect endangered animals. They are in danger of disappearing forever. Let us save them!`,
    contentZh: `我对野生动物感兴趣。狮子被称为动物世界的国王。它强壮有力。

猎豹是跑得最快的陆地动物。它能像高速公路上的汽车一样快。

海豚非常聪明。它们能理解人类的命令，表演精彩的把戏。

我们必须保护濒危动物。它们面临永远消失的危险。让我们拯救它们！`,
    wordCount: 95,
  },
  {
    id: 'ele-g5s1-u6',
    title: 'Places',
    titleZh: '场所',
    contentEn: `There are many interesting places in our city. The science museum is very popular. I learned a lot there.

The library is quiet and peaceful. Many people go there to read and study. It is my favourite place.

The amusement park is exciting. There are many fun rides and games. Children love it!

The hospital is important but not fun. When we are sick, we go there to see the doctor.`,
    contentZh: `我们城市有很多有趣的地方。科学博物馆很受欢迎。我在那里学到了很多。

图书馆安静祥和。很多人去那里读书和学习。那是我最喜欢的地方。

游乐园很刺激。有很多好玩的游乐设施和游戏。孩子们都喜欢！

医院重要但不好玩。当我们生病时，我们去那里看医生。`,
    wordCount: 95,
  },
  // ===== 五年级下册（Grade 5 Semester 2）=====
  {
    id: 'ele-g5s2-u1',
    title: 'School Subjects',
    titleZh: '学校科目',
    contentEn: `What subjects do you have this term? We have Chinese, Math, English, Science, Art, Music and PE.

My favourite subject is Science. We do fun experiments and learn about the world around us.

I also like English very much. Miss Wang is our English teacher. She makes the class interesting and lively.

What is your favourite subject? I like Math because it challenges my brain. Solving problems is exciting!`,
    contentZh: `这学期你有哪些科目？我们有语文、数学、英语、科学、美术、音乐和体育。

我最喜欢的科目是科学。我们做有趣的实验，了解我们周围的世界。

我也非常喜欢英语。王老师是我们的英语老师。她让课堂有趣又生动。

你最喜欢什么科目？我喜欢数学，因为它挑战我的大脑。解决问题真让人兴奋！`,
    wordCount: 98,
  },
  {
    id: 'ele-g5s2-u2',
    title: 'Weekend Activities',
    titleZh: '周末活动',
    contentEn: `What do you usually do on weekends? On Saturday morning, I sleep late. It is so nice to rest!

In the afternoon, I often play basketball with my friends at the community court. It is great exercise.

On Sunday, I go to the park with my family. We have a picnic and enjoy the sunshine.

Sometimes I visit my grandparents. They live in the countryside. The air there is fresh and clean.`,
    contentZh: `你周末通常做什么？周六早上，我睡懒觉。休息真好！

下午，我经常和朋友们在社区篮球场打篮球。这是很棒的运动。

周日，我和家人去公园。我们野餐，享受阳光。

有时候我去探望爷爷奶奶。他们住在乡下。那里的空气清新干净。`,
    wordCount: 95,
  },
  {
    id: 'ele-g5s2-u3',
    title: 'Plans',
    titleZh: '计划',
    contentEn: `What are you going to do this summer? I am going to travel to Beijing with my family.

We are going to visit the Great Wall. It is one of the greatest wonders in the world!

I am also going to learn swimming this summer. It will be a useful skill to have.

Do you have any plans? I am going to read more books and practice my English. Reading makes me smarter!`,
    contentZh: `这个夏天你打算做什么？我要和家人去北京旅游。

我们要去参观长城。它是世界上最伟大的奇迹之一！

这个夏天我还打算学游泳。这将是一项有用的技能。

你有什么计划吗？我打算读更多的书，练习英语。阅读让我更聪明！`,
    wordCount: 95,
  },
  {
    id: 'ele-g5s2-u4',
    title: 'Travel',
    titleZh: '旅行',
    contentEn: `Have you ever been to Shanghai? Yes, I have! It is a modern and bustling city with tall buildings everywhere.

The Bund at night is beautiful. The lights from the buildings reflect on the Huangpu River. It is amazing!

I went to Xi'an last year. I visited the Terracotta Army. It was incredible to see so many ancient soldiers.

Travelling broadens our minds. We learn about different cultures and make wonderful memories.`,
    contentZh: `你去过上海吗？是的，我去过！它是一座现代化、繁华的城市，到处都是高楼大厦。

外滩的夜景很美。高楼上的灯光映照在黄浦江上。太美了！

去年我去了西安。我参观了兵马俑。看到这么多古老的士兵真令人难以置信。

旅行开阔我们的眼界。我们了解不同的文化，创造美好的回忆。`,
    wordCount: 95,
  },
  {
    id: 'ele-g5s2-u5',
    title: 'Festivals',
    titleZh: '节日',
    contentEn: `My favourite festival is the Spring Festival. It is the most important festival in China.

During the Spring Festival, families get together. We have a big dinner on New Year Eve. We eat dumplings and fish.

Children receive red packets with lucky money. We set off firecrackers and watch the Spring Festival Gala.

Another festival I like is the Mid Autumn Festival. We eat mooncakes and enjoy the full moon with our families.`,
    contentZh: `我最喜欢的节日是春节。它是中国最重要的节日。

春节期间，家人团聚。除夕晚上我们吃大餐。我们吃饺子和鱼。

孩子们收到装有压岁钱的红包。我们放鞭炮，看春晚。

我喜欢的另一个节日是中秋节。我们吃月饼，和家人一起赏月。`,
    wordCount: 95,
  },
  {
    id: 'ele-g5s2-u6',
    title: 'Nature',
    titleZh: '自然',
    contentEn: `Nature is beautiful and powerful. The sun rises in the east and sets in the west every day.

The mountains are grand and magnificent. Rivers flow from high places to low places, finally reaching the sea.

The ocean covers most of the earth. It is home to millions of species of fish and plants.

We must protect nature. It gives us air, water and food. Without nature, we cannot survive.`,
    contentZh: `大自然是美丽而强大的。太阳每天从东方升起，从西方落下。

山脉雄伟壮观。河流从高处流向低处，最终汇入大海。

海洋覆盖了地球的大部分。它是数百万种鱼类和植物的家园。

我们必须保护大自然。它给我们空气、水和食物。没有大自然，我们无法生存。`,
    wordCount: 95,
  },
  // ===== 六年级上册（Grade 6 Semester 1）=====
  {
    id: 'ele-g6s1-u1',
    title: 'Daily Routines',
    titleZh: '日常生活',
    contentEn: `I am a busy sixth grader. Every day, I follow a regular routine that keeps me healthy and productive.

I wake up at six fifteen. I do morning exercises for ten minutes before breakfast. A healthy body supports a sharp mind!

After school, I review my lessons and complete homework. I also help with housework like washing dishes and taking out the trash.

Before bed, I read for thirty minutes. Good sleep is essential for growth and learning.`,
    contentZh: `我是一个忙碌的六年级学生。每天，我遵循一个规律的作息，这让我健康且有成效。

六点一刻起床。早饭前做十分钟早操。健康的身体支持敏捷的头脑！

放学后，我复习功课，完成作业。我也帮忙做家务，如洗碗和倒垃圾。

睡前，我阅读三十分钟。良好的睡眠对成长和学习至关重要。`,
    wordCount: 98,
  },
  {
    id: 'ele-g6s1-u2',
    title: 'Locations',
    titleZh: '位置与方向',
    contentEn: `Excuse me, where is the hospital? Go straight and turn left at the second intersection. It is on your right.

Thank you so much! You are welcome. The park is across from the hospital. The school is next to the park.

I am new here. Can you tell me how to get to the library? It is behind the supermarket, near the bus station.

Asking for directions is an important skill. It helps us navigate and be independent.`,
    contentZh: `打扰一下，医院在哪里？直走，在第二个路口左转。它在你的右边。

非常感谢！不客气。公园在医院对面。学校在公园旁边。

我是新来的。你能告诉我怎么去图书馆吗？它在超市后面，靠近汽车站。

问路是一项重要的技能。它帮助我们导航，变得独立。`,
    wordCount: 95,
  },
  {
    id: 'ele-g6s1-u3',
    title: 'Diet and Health',
    titleZh: '饮食与健康',
    contentEn: `A balanced diet is the key to good health. We need food from all five food groups every day.

Grains give us energy. Vegetables and fruits provide vitamins. Meat and beans give us protein. Dairy products give us calcium.

I drink milk every day. It makes my bones strong. I eat an apple every morning. An apple a day keeps the doctor away!

Junk food tastes good but is not healthy. We should limit sweets and oily food. Health is wealth!`,
    contentZh: `均衡的饮食是健康的关键。我们每天需要吃所有五种食物。

谷物给我们能量。蔬菜和水果提供维生素。肉和豆类给我们蛋白质。乳制品给我们钙。

我每天喝牛奶。它让我的骨骼强壮。我每天早上吃一个苹果。一天一苹果，医生远离我！

垃圾食品好吃但不健康。我们应该限制甜食和油腻食物。健康就是财富！`,
    wordCount: 95,
  },
  {
    id: 'ele-g6s1-u4',
    title: 'Holiday Plans',
    titleZh: '假期计划',
    contentEn: `Winter vacation is coming! I am so excited. I am going to visit my grandparents in Hainan.

Hainan is in the south of China. It is warm there even in winter. I can swim in the sea!

My parents are going to book flights and a hotel. We will stay there for one week.

I am also planning to learn to cook a special dish. I want to surprise my grandparents with homemade food!`,
    contentZh: `寒假要来了！我太兴奋了。我打算去海南看望爷爷奶奶。

海南在中国南方。即使在冬天，那里也很暖和。我可以在海里游泳！

我父母要订机票和酒店。我们将在那里待一周。

我还计划学做一道特别的菜。我想用自制美食给爷爷奶奶一个惊喜！`,
    wordCount: 95,
  },
  {
    id: 'ele-g6s1-u5',
    title: 'Science and Nature',
    titleZh: '科学与自然',
    contentEn: `The earth is our home. It is the only planet we know that has life. We must take good care of it.

The earth goes around the sun. It also spins around itself. That is why we have day and night.

The moon goes around the earth. It looks different on different nights. We call them phases of the moon.

Space is vast and mysterious. Many scientists dedicate their lives to exploring the universe.`,
    contentZh: `地球是我们的家园。它是我们所知道的唯一有生命的星球。我们必须好好保护它。

地球绕太阳转。它也自转。这就是我们有白天和黑夜的原因。

月亮绕地球转。它在不同的夜晚看起来不一样。我们称之为月相。

太空广阔而神秘。许多科学家毕生致力于探索宇宙。`,
    wordCount: 95,
  },
  {
    id: 'ele-g6s1-u6',
    title: 'Review and Farewell',
    titleZh: '复习与告别',
    contentEn: `Time flies! We are about to graduate from primary school. I feel excited but also a little sad.

I will miss my teachers and classmates. They have been part of my life for six wonderful years.

In primary school, I learned not only knowledge but also important life lessons. I grew from a shy child into a confident student.

I am ready for middle school. I will carry these wonderful memories with me. Thank you, primary school!`,
    contentZh: `时光飞逝！我们要小学毕业了。我既兴奋又有点伤感。

我会想念我的老师和同学。他们是我六年美好生活的一部分。

在小学里，我不仅学到了知识，也学到了重要的人生道理。我从一个害羞的孩子成长为一个自信的学生。

我准备好上中学了。我会带着这些美好的回忆前行。谢谢你，小学！`,
    wordCount: 95,
  },
  // ===== 六年级下册（Grade 6 Semester 2）=====
  {
    id: 'ele-g6s2-u1',
    title: 'Changes',
    titleZh: '变化',
    contentEn: `How have you changed since you started school? I am taller and stronger now. I can run faster and jump higher!

I have also changed in other ways. I am more responsible and independent. I can solve problems by myself.

My personality has changed too. I used to be shy, but now I am more outgoing. I have made many good friends.

Change is a natural part of growing up. Every day, we are becoming better versions of ourselves!`,
    contentZh: `自从你上学以来，你有什么变化？我现在更高更强壮了。我能跑得更快，跳得更高！

我在其他方面也有变化。我更有责任心，更独立了。我能自己解决问题了。

我的性格也变了。我以前很害羞，但现在更开朗了。我交了很多好朋友。

变化是成长的自然组成部分。每一天，我们都在成为更好的自己！`,
    wordCount: 98,
  },
  {
    id: 'ele-g6s2-u2',
    title: 'Famous People',
    titleZh: '名人',
    contentEn: `Who is the most famous person in Chinese history? I think it is Confucius. He was a great philosopher and teacher.

His ideas about education and life are still influential today. He said, "Is it not a pleasure to learn and to review what has been learned?"

Another famous person is Dr. Sun Yat-sen. He is called the Father of Modern China. He worked hard to change China.

Learning about famous people inspires us. Their stories teach us courage, wisdom and perseverance.`,
    contentZh: `中国历史上最有名的人是谁？我觉得是孔子。他是一位伟大的哲学家和教育家。

他的教育和人生思想至今仍有影响。他说："学而时习之，不亦说乎？"

另一位名人是孙中山博士。他被称为中国国父。他努力改变中国。

了解名人激励我们。他们的故事教会我们勇气、智慧和毅力。`,
    wordCount: 95,
  },
  {
    id: 'ele-g6s2-u3',
    title: 'Communication',
    titleZh: '交流',
    contentEn: `Communication is an important skill. It helps us express thoughts and understand others.

We communicate in many ways. We can talk face to face, write letters, make phone calls or send emails.

With technology, we can also video chat with people far away. I often video call my grandparents. They live far away, but we feel close.

Good communication requires listening as well as speaking. Being a good listener is just as important!`,
    contentZh: `交流是一项重要的技能。它帮助我们表达想法，理解他人。

我们有很多交流方式。我们可以面对面交谈，写信，打电话或发电子邮件。

有了技术，我们还可以和远方的人视频聊天。我经常和爷爷奶奶视频通话。他们住得很远，但我们感觉很亲近。

好的交流需要倾听和说话同样重要！`,
    wordCount: 95,
  },
  {
    id: 'ele-g6s2-u4',
    title: 'The World',
    titleZh: '世界',
    contentEn: `Our world is big and beautiful. There are seven continents and four oceans on our planet.

Asia is the largest continent. China is in Asia. Europe is known for its history and culture. The United States and Canada are in North America.

Africa has the longest river in the world, the Nile. Australia is both a continent and a country. Antarctica is the coldest place.

Knowing about the world makes us more open minded. We can appreciate differences and celebrate diversity!`,
    contentZh: `我们的世界又大又美丽。我们的星球有七大洲和四大洋。

亚洲是最大的洲。中国在亚洲。欧洲以历史和文化闻名。美国和加拿大在北美洲。

非洲有世界上最长的河——尼罗河。澳大利亚既是一个洲也是一个国家。南极洲是最冷的地方。

了解世界让我们更开放。我们能欣赏差异，赞美多样性！`,
    wordCount: 95,
  },
  {
    id: 'ele-g6s2-u5',
    title: 'Dreams',
    titleZh: '梦想',
    contentEn: `What do you want to be when you grow up? I want to be a scientist and explore the mysteries of the universe.

My best friend wants to be a doctor. She wants to help sick people and save lives. That is a noble dream.

Another friend wants to be a teacher. She says teaching is sharing knowledge and shaping future generations.

Dreams give us direction. They inspire us to work hard and never give up. Every big achievement starts with a dream!`,
    contentZh: `你长大后想做什么？我想当一名科学家，探索宇宙的奥秘。

我最好的朋友想当医生。她想帮助病人，挽救生命。这是一个崇高的梦想。

另一个朋友想当老师。她说教学是分享知识，塑造下一代。

梦想给我们方向。它们激励我们努力工作，永不放弃。每一个伟大成就都始于一个梦想！`,
    wordCount: 95,
  },
  {
    id: 'ele-g6s2-u6',
    title: 'Looking Forward',
    titleZh: '展望未来',
    contentEn: `We are about to start a new chapter in our lives. Middle school is waiting for us with new challenges and opportunities.

We will learn more difficult subjects and make new friends. We will grow taller, smarter and more confident.

I am a little nervous but mostly excited. Change can be scary, but it is also full of possibilities.

Let us look forward to the future with hope and courage. The best is yet to come! Thank you, primary school, for wonderful six years!`,
    contentZh: `我们即将开始人生的新篇章。中学正等待着我们的新挑战和机遇。

我们将学习更难的知识，交新的朋友。我们会长得更高、更聪明、更自信。

我有点紧张但更多是兴奋。变化可能令人害怕，但也充满可能。

让我们满怀希望和勇气展望未来。最好的尚未到来！谢谢你，小学，六年美好的时光！`,
    wordCount: 98,
  },
];

// ============================================================
// 人教版初中英语 Go for It! 七年级共12个单元
// ============================================================
const juniorUnits: CourseUnit[] = [
  // ===== 七年级上册（Grade 7 Semester 1）=====
  {
    id: 'jun-j7s1-u1',
    title: 'Making Friends',
    titleZh: '交朋友',
    contentEn: `How do you make friends? Making friends is an important skill in life. When you meet someone new, smile and say hello.

My name is Li Wei. I am twelve years old. I am a new student in Class 1, Grade 7. I am a little shy but I want to make new friends.

To make friends, you need to be friendly and honest. Listen carefully when others speak. Share your things and ideas. Be kind to everyone.

A true friend is someone who helps you when you are in trouble. A true friend laughs with you and cries with you. Friendship is one of the most valuable things in life.`,
    contentZh: `你是怎样交朋友的？交朋友是生活中的一项重要技能。当你遇到新人时，微笑并打招呼。

我叫李伟。我今年十二岁。我是七年级一班的新学生。我有点害羞，但我想交新朋友。

要交朋友，你需要友善和诚实。别人说话时仔细听。分享你的东西和想法。对每个人都要友善。

真正的朋友是在你有困难时帮助你的人。真正的朋友与你同笑同哭。友谊是人生最有价值的东西之一。`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s1-u2',
    title: 'Family and Home',
    titleZh: '家庭与家',
    contentEn: `Home is where the heart is. Everyone needs a home. A home is a place where we feel safe and loved.

I live in a small apartment in the city. There are three rooms: a bedroom, a living room and a bathroom. It is not big, but it is warm and comfortable.

My family consists of four members: my father, my mother, my younger sister and me. My father is a businessman. He works hard and is always busy. My mother is a nurse. She takes care of patients in a hospital.

I love my home and my family. No matter where I go, home is always my favourite place.`,
    contentZh: `家是心之所在。每个人都需要一个家。家是一个让我们感到安全和被爱的地方。

我住在城市的一间小公寓里。有三个房间：一间卧室、一间客厅和一间浴室。它不大，但温暖舒适。

我的家庭有四口人：爸爸、妈妈、妹妹和我。我爸爸是一名商人。他工作努力，总是很忙。我妈妈是一名护士。她在医院照顾病人。

我爱我的家和我家人。无论走到哪里，家永远是我最喜欢的地方。`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s1-u3',
    title: 'School Life',
    titleZh: '学校生活',
    contentEn: `School life is an important part of our growth. In school, we not only learn knowledge but also develop skills and values.

My school starts at 7:30 in the morning. We have five classes in the morning and three in the afternoon. Our subjects include Chinese, Math, English, History, Geography, Biology, Art, Music and PE.

I like English class best. Our English teacher, Ms. Chen, is very enthusiastic. She makes the class interesting and interactive. I also enjoy PE class because I love sports.

School life is colorful. I participate in the school choir and the basketball team. These activities make my school life more enjoyable.`,
    contentZh: `学校生活是我们成长的重要部分。在学校里，我们不仅学习知识，还培养技能和价值观。

我的学校早上七点半开始上课。上午有五节课，下午有三节课。我们的科目包括语文、数学、英语、历史、地理、生物、美术、音乐和体育。

我最喜欢英语课。我们的英语老师陈老师非常有热情。她让课堂有趣且互动性强。我也喜欢体育课，因为我喜欢运动。

学校生活丰富多彩。我参加学校合唱团和篮球队。这些活动让我的学校生活更加愉快。`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s1-u4',
    title: 'Food and Culture',
    titleZh: '食物与文化',
    contentEn: `Food is not just about nutrition. It is also an important part of culture. Different countries have different food cultures.

Chinese food is famous all over the world. It has a long history and a variety of styles. Cantonese food is light and fresh. Sichuan food is spicy and flavorful. Beijing food is rich and hearty.

In my family, we eat rice and vegetables every day. My mother cooks delicious meals for us. On special occasions, we make dumplings together. Making dumplings is a family activity that brings us closer.

I also enjoy trying foreign food. Pizza and spaghetti from Italy are my favourites. Food brings people together.`,
    contentZh: `食物不仅仅是营养。它还是文化的重要组成部分。不同国家有不同的饮食文化。

中餐闻名世界。它历史悠久，风格多样。粤菜清淡新鲜。川菜麻辣可口。北京菜浓郁实在。

在我家，我们每天吃米饭和蔬菜。妈妈为我们做美味的饭菜。在特殊场合，我们一起包饺子。包饺子是一种让我们更亲密的家庭活动。

我也喜欢尝试外国食物。意大利的披萨和意面是我的最爱。食物把人们聚在一起。`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s1-u5',
    title: 'Shopping',
    titleZh: '购物',
    contentEn: `Shopping is a common activity in our daily life. We need to buy food, clothes, school supplies and many other things.

There are different places to shop. Supermarkets have a variety of goods under one roof. Shopping malls are large and modern. Online shopping has become very popular because it is convenient and often cheaper.

When I go shopping with my mother, I learn to compare prices and quality. I also learn to manage my pocket money wisely.

However, I think it is important not to waste money on things we do not need. Being a smart shopper means buying what is necessary and good in value.`,
    contentZh: `购物是我们日常生活中的常见活动。我们需要购买食物、衣服、学习用品和许多其他东西。

购物的地方各不相同。超市在一个屋檐下有各种各样的商品。购物中心大而现代。在线购物变得非常流行，因为它方便且通常更便宜。

当我和妈妈一起购物时，我学会比较价格和质量。我也学会明智地管理我的零花钱。

然而，我认为重要的是不要把钱浪费在我们不需要的东西上。做一个聪明的购物者意味着买必要且有价值的东西。`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s1-u6',
    title: 'Holidays and Festivals',
    titleZh: '节假日',
    contentEn: `Holidays and festivals are important in every culture. They give us time to relax, celebrate and spend time with family and friends.

The most important festival in China is the Spring Festival. It marks the beginning of the Chinese New Year. Families get together for a big dinner. People set off fireworks and give red packets to children.

Another important festival is the Mid Autumn Festival. Families eat mooncakes and enjoy the full moon together. The moon represents reunion and completeness.

Western festivals like Christmas and Thanksgiving are also becoming popular in China. Festivals bring joy and happiness to our lives.`,
    contentZh: `节假日和节日在每种文化中都很重要。它们给我们时间放松、庆祝和与家人朋友共度时光。

中国最重要的节日是春节。它标志着中国新年的开始。家人团聚吃大餐。人们放烟花，给孩子发红包。

另一个重要的节日是中秋节。家人一起吃月饼，赏月。月亮象征着团圆和完满。

西方节日如圣诞节和感恩节在中国也越来越流行。节日给我们的生活带来欢乐和幸福。`,
    wordCount: 120,
  },
  // ===== 七年级下册（Grade 7 Semester 2）=====
  {
    id: 'jun-j7s2-u1',
    title: 'Daily Life',
    titleZh: '日常生活',
    contentEn: `A typical day in my life starts early. I wake up at six thirty and get ready for school. I have a quick breakfast and then head to school.

School usually ends at four thirty. After school, I either go to club activities or walk home with my friends. We often chat about our day and share funny stories.

At home, I do my homework first. It usually takes me one or two hours. After finishing homework, I have dinner with my family.

In the evening, I sometimes watch TV or read books before bed. I try to be in bed by nine thirty. A well-organized daily life helps me stay healthy and productive.`,
    contentZh: `我典型的一天很早就开始了。六点半起床，准备上学。我快速吃完早餐，然后去学校。

学校通常四点半结束。放学后，我要么参加社团活动，要么和朋友们一起走回家。我们经常聊天，分享一天中有趣的事情。

在家里，我首先做作业。通常需要一到两个小时。完成作业后，我和家人一起吃晚饭。

晚上，我有时在睡前看电视或看书。我争取九点半前上床。有条理的日常生活帮助我保持健康和高效。`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s2-u2',
    title: 'Weather and Climate',
    titleZh: '天气与气候',
    contentEn: `Weather affects our daily lives in many ways. We check the weather forecast before going out or planning activities.

The weather in China varies greatly from north to south. In the north, winters are cold and dry, often with snow. In the south, summers are hot and humid, with plenty of rain.

Spring is the best season in many places. The weather is mild and flowers bloom everywhere. Autumn is also pleasant, with cool temperatures and golden leaves.

Because of climate change, weather patterns are becoming more unpredictable. It is important for us to protect the environment and reduce carbon emissions.`,
    contentZh: `天气在很多方面影响我们的日常生活。我们在出门或计划活动前会查看天气预报。

中国的天气从北到南变化很大。北方冬天寒冷干燥，经常下雪。南方夏天炎热潮湿，雨水充沛。

春天在很多地方是最好的季节。天气温和，到处鲜花盛开。秋天也很宜人，气温凉爽，金色的叶子飘落。

由于气候变化，天气模式变得越来越不可预测。保护环境、减少碳排放对我们来说很重要。`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s2-u3',
    title: 'Transportation',
    titleZh: '交通',
    contentEn: `Transportation is essential in modern society. It connects people and moves goods from one place to another.

In cities, people use various means of transportation. Buses and subways are the most common. They are affordable and can carry many passengers at once. Taxis and ride-sharing services offer convenience but cost more.

Many students in my school ride bicycles to school. It is eco-friendly and good for health. Some students walk if they live close enough.

In recent years, China has built the world's leading high-speed railway network. It makes travel between cities fast and comfortable. Transportation technology continues to improve our lives.`,
    contentZh: `交通在现代社会中至关重要。它连接人们，将货物从一个地方运到另一个地方。

在城市里，人们使用各种交通工具。公交车和地铁最常见。它们便宜，能一次运载很多乘客。出租车和网约车服务提供便利，但费用更高。

我学校很多学生骑自行车上学。它环保且对健康有益。如果住得近，有些学生走路上学。

近年来，中国建成了世界领先的高速铁路网络。它使城市间出行快速舒适。交通技术继续改善我们的生活。`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s2-u4',
    title: 'Animals and Nature',
    titleZh: '动物与自然',
    contentEn: `Animals are an important part of our natural world. They contribute to the balance of ecosystems and bring joy to our lives.

There are two main categories of animals: domestic animals and wild animals. Domestic animals like dogs and cats live with humans and provide companionship. Wild animals live in nature and have their own habitats.

However, many wild animals are in danger due to habitat loss and illegal hunting. We should take action to protect endangered species.

Visiting zoos and aquariums can help us learn about animals. But the best way to appreciate wildlife is to protect their natural habitats.`,
    contentZh: `动物是我们自然世界的重要组成部分。它们为生态平衡做出贡献，给我们的生活带来欢乐。

动物主要分为两类：家养动物和野生动物。像狗和猫这样的家养动物与人类一起生活，提供陪伴。野生动物生活在自然界，有自己的栖息地。

然而，许多野生动物由于栖息地丧失和非法捕猎而处于危险中。我们应该采取行动保护濒危物种。

参观动物园和水族馆可以帮助我们了解动物。但欣赏野生动物的最好方式是保护它们的自然栖息地。`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s2-u5',
    title: 'Health and Fitness',
    titleZh: '健康与健身',
    contentEn: `Health is wealth. Without good health, we cannot enjoy life or achieve our goals. Taking care of our bodies should be a top priority.

A healthy lifestyle includes balanced diet, regular exercise and enough sleep. We should eat more vegetables and fruits, and less junk food.

Exercise is essential for physical fitness. I play basketball twice a week. It not only keeps me fit but also teaches me teamwork.

Mental health is equally important. We should manage stress, stay positive and maintain good relationships with family and friends. A sound mind in a sound body!`,
    contentZh: `健康就是财富。没有健康，我们无法享受生活或实现目标。照顾好身体应该是重中之重。

健康的生活方式包括均衡饮食、规律运动和充足睡眠。我们应该多吃蔬菜水果，少吃垃圾食品。

运动对身体健康至关重要。我每周打两次篮球。它不仅让我保持健康，还教会我团队合作。

心理健康同样重要。我们应该管理压力，保持积极，与家人和朋友保持良好关系。健全的精神寓于健全的身体！`,
    wordCount: 120,
  },
  {
    id: 'jun-j7s2-u6',
    title: 'Learning Strategies',
    titleZh: '学习策略',
    contentEn: `Learning is a lifelong journey. Developing good learning strategies can make our study more effective and enjoyable.

First, it is important to pay attention in class. Listen carefully and take notes. Notes help us review what we have learned.

Second, we should review regularly. Studying a little bit every day is better than cramming before exams. Spaced repetition helps us remember things longer.

Third, find your learning style. Some people learn best by reading, others by listening or doing. Understanding how you learn best can improve your efficiency.

Finally, never be afraid of making mistakes. Mistakes are the best teachers. They show us what we need to improve.`,
    contentZh: `学习是一生的旅程。培养良好的学习策略可以让我们的学习更有效、更有趣。

首先，上课集中注意力很重要。认真听讲，做笔记。笔记帮助我们复习所学内容。

其次，我们应该定期复习。每天学一点比考试前临时抱佛脚要好。间隔重复帮助我们更长时间地记住东西。

第三，找到你的学习风格。有些人最适合通过阅读学习，有些通过听或做。了解你最擅长的学习方式可以提高效率。

最后，永远不要害怕犯错。错误是最好的老师。它们告诉我们需要改进什么。`,
    wordCount: 120,
  },
  // 八年级上册 Grade 8 Semester 1
  {
    id: 'jun-j8s1-u1',
    title: 'What\'s the matter?',
    titleZh: "怎么了？",
    contentEn: `What's the matter with you? Are you feeling well? I have a headache and fever. You should see a doctor and take some rest.

Health is the most valuable wealth we have. Without good health, nothing else matters much. Taking care of your body means eating right, sleeping enough, and exercising regularly.

When we are sick, our bodies send signals. A fever means our immune system is fighting infection. A headache might mean we need rest or water.`,
    contentZh: `生病时身体会发出信号。发烧说明免疫系统正在与感染作斗争，头痛可能意味着需要休息或补水。健康是最宝贵的财富，要均衡饮食、充足睡眠、规律锻炼。`,
    wordCount: 118,
  },
  {
    id: 'jun-j8s1-u2',
    title: 'I\'ll help to clean up the city parks.',
    titleZh: "我将帮忙打扫城市公园",
    contentEn: `Volunteering makes our community a better place. Many people volunteer their time to help clean up parks, plant trees, and teach children.

Why do people volunteer? Some do it to give back to their community. Others do it to meet new people and make friends. Many find that volunteering gives them a sense of purpose and happiness.

Last weekend, our class went to the city park to help clean up. We picked up litter, planted flowers, and painted the benches.`,
    contentZh: `志愿服务让我们的社区更美好，人们贡献时间帮助清理公园、种树、教孩子。有人为了回馈社区，有人为了结识新朋友，许多人从中获得目标感和快乐。上周末我们班去城市公园捡垃圾、种花、粉刷长椅。`,
    wordCount: 120,
  },
  {
    id: 'jun-j8s1-u3',
    title: 'Could you please clean your room?',
    titleZh: "请你打扫一下房间好吗？",
    contentEn: `Could you please clean your room? It's really messy. Yes, Mom. I'll do it right away.

Keeping our living spaces clean and organized is an important life skill. A clean room helps us think clearly and reduces stress. It also shows respect for the people we live with.

Making your bed, folding clothes, and putting things back where they belong are simple habits that make a big difference.`,
    contentZh: `保持生活空间整洁有序是一项重要的生活技能。干净的房间有助于我们清晰思考、减轻压力，也体现对同住者的尊重。铺床、叠衣服、把东西放回原处，这些简单习惯能带来很大的改变。`,
    wordCount: 110,
  },
  {
    id: 'jun-j8s1-u4',
    title: 'Why don\'t you talk to your parents?',
    titleZh: "你为什么不和父母谈谈？",
    contentEn: `Communication is the bridge between people. When we have problems or worries, talking to our parents can help us find solutions.

Many teenagers feel shy about discussing their feelings with their parents. However, parents usually want to help and understand. They were once young too and faced similar challenges.

Effective communication means listening as well as speaking. Try to explain how you feel clearly.`,
    contentZh: `沟通是人与人之间的桥梁。当我们遇到问题或烦恼时，和父母谈谈能帮助我们找到解决办法。有效的沟通既要说也要听，试着清楚地表达自己的感受。`,
    wordCount: 108,
  },
  {
    id: 'jun-j8s1-u5',
    title: 'What were you doing when the rainstorm came?',
    titleZh: "暴风雨来的时候你在做什么？",
    contentEn: `Last Tuesday, a big rainstorm came suddenly. What were you doing when it happened? I was walking home from school.

Unexpected events can catch us off guard. The key is to stay calm and think clearly. When the rainstorm came, some people ran for shelter while others waited patiently.

Natural weather events like rainstorms remind us that we cannot control everything in nature.`,
    contentZh: `上周二突然下了一场大暴雨。突发事件会让人措手不及，关键是保持冷静、清楚思考。暴风雨来临时，有人跑去躲雨，有人耐心等待。风雨等自然现象提醒我们，无法掌控大自然中的一切。`,
    wordCount: 105,
  },
  {
    id: 'jun-j8s1-u6',
    title: 'An old man tried to move the mountains.',
    titleZh: "愚公移山",
    contentEn: `The story of Yu Gong, the old man who tried to move the mountains, teaches us about determination and hard work.

Yu Gong was an old man who lived near two huge mountains. Every day, he and his family had to walk a long way around the mountains. One day, he decided to dig the mountains away.

Everyone thought he was foolish, but Yu Gong said, I may be old, but I will keep digging until the mountains are moved.`,
    contentZh: `愚公移山的故事教导我们坚持和努力。愚公住在两座大山附近，每天全家都要绕很远的路。他决定把山挖走，别人都笑他傻，他却说：我虽然老了，但会一直挖下去，直到把山移走。`,
    wordCount: 115,
  },
  // 八年级下册 Grade 8 Semester 2
  {
    id: 'jun-j8s2-u1',
    title: 'What\'s the highest mountain in the world?',
    titleZh: "世界上最高的山是什么？",
    contentEn: `What's the highest mountain in the world? Mount Qomolangma, also known as Mount Everest, is the highest mountain on Earth.

The natural world is full of amazing facts. Mount Qomolangma stands at 8,848 meters above sea level. It is located in the Himalayan Mountains between Nepal and China.

Climbing Mount Qomolangma is extremely dangerous. Many climbers have died trying to reach its summit.`,
    contentZh: `珠穆朗玛峰（又称圣母峰）是地球最高峰，海拔8848米，位于尼泊尔与中国之间的喜马拉雅山脉。攀登珠峰极其危险，许多登山者在试图登顶时丧生。`,
    wordCount: 112,
  },
  {
    id: 'jun-j8s2-u2',
    title: 'How do you get to school?',
    titleZh: "你是怎样上学的？",
    contentEn: `How do you get to school every day? I usually take the bus, but sometimes my dad drives me.

Transportation choices depend on where we live. In big cities, many people use subways, buses, or bikes. In small towns, walking or taking a bus is more common.

Whatever way we choose, getting to school safely is the most important thing.`,
    contentZh: `你每天怎样上学？交通方式取决于我们住在哪里。在大城市，许多人乘坐地铁、公交或骑自行车；在小城镇，步行或坐公交更常见。无论选择哪种方式，安全到校都是最重要的。`,
    wordCount: 105,
  },
  {
    id: 'jun-j8s2-u3',
    title: 'Could you please tell me where the restrooms are?',
    titleZh: "请问洗手间在哪里？",
    contentEn: `Excuse me, could you please tell me where the restrooms are? Of course, they are on the second floor, next to the elevator.

Learning to ask for help politely is an important social skill. Using phrases like Could you please and Excuse me shows respect.

When traveling in foreign countries, being able to ask for directions politely can help you navigate new places.`,
    contentZh: `学会礼貌地求助是一项重要的社交技能。使用"Could you please"和"Excuse me"这样的表达能表示尊重。在国外旅行时，礼貌地问路可以帮助你熟悉新地方。`,
    wordCount: 108,
  },
  {
    id: 'jun-j8s2-u4',
    title: 'I used to be afraid of the dark.',
    titleZh: "我曾经害怕黑暗",
    contentEn: `I used to be afraid of the dark when I was a child. Now I'm not afraid anymore. What changed?

People change and grow over time. Things that once scared us may no longer bother us as we get older and gain more confidence.

Understanding our past fears can help us understand ourselves better.`,
    contentZh: `我小时候害怕黑暗，现在已经不再害怕了，是什么改变了？人会随着时间成长，随着长大和自信增强，曾经让我们害怕的事可能不再困扰我们。了解过去的恐惧有助于更好地认识自己。`,
    wordCount: 105,
  },
  {
    id: 'jun-j8s2-u5',
    title: 'What were you doing when the accident happened?',
    titleZh: "事故发生时你在做什么？",
    contentEn: `An accident happened near our school yesterday. Were you there? Yes, I saw everything.

Being a witness to an accident can be scary and confusing. The most important thing is to stay calm and call for help immediately.

Many accidents can be prevented if we are careful and follow safety rules.`,
    contentZh: `昨天我们学校附近发生了一起事故。目睹事故可能让人害怕和困惑，最重要的是保持冷静并立即求助。如果我们小心谨慎、遵守安全规则，许多事故都是可以预防的。`,
    wordCount: 95,
  },
  {
    id: 'jun-j8s2-u6',
    title: 'Life is full of the unexpected.',
    titleZh: "生活充满了意想不到的事",
    contentEn: `Life is full of the unexpected. Sometimes wonderful things happen, and sometimes difficult things occur. The important thing is how we respond.

When unexpected events happen, we have a choice. We can feel sorry for ourselves, or we can try to make the best of the situation.

Remember, even the darkest night will end and the sun will rise again.`,
    contentZh: `生活充满意想不到的事，有时是美好的，有时是艰难的，重要的是我们如何应对。面对突发事件，我们可以自怨自艾，也可以尽力把局面变好。记住，再黑暗的夜也会结束，太阳终将再次升起。`,
    wordCount: 110,
  },
  // 九年级上册 Grade 9 Semester 1
  {
    id: 'jun-j9s1-u1',
    title: 'How can we become good learners?',
    titleZh: "我们怎样才能成为好的学习者？",
    contentEn: `How can we become good learners? Good learners have some things in common. They practice regularly and never give up easily.

Learning is not just about being smart. It is about having the right attitude and using good methods. The more you learn, the easier it becomes.

Effective learners take notes, review their work, and ask questions when they don't understand.`,
    contentZh: `怎样才能成为好的学习者？优秀的学习者有一些共同点：他们经常练习，绝不轻易放弃。学习不只是聪明与否，更在于正确的态度和好的方法。高效的学习者会记笔记、复习功课，遇到不懂就提问。`,
    wordCount: 108,
  },
  {
    id: 'jun-j9s1-u2',
    title: 'I think that mooncakes are delicious!',
    titleZh: "我觉得月饼很好吃！",
    contentEn: `The Mid-Autumn Festival is one of the most important traditional festivals in China. It is celebrated on the 15th day of the 8th lunar month.

During the festival, families gather together to admire the full moon and eat mooncakes. The round shape of the moon and the mooncakes symbolize family reunion and completeness.

Many poems and stories are connected with this festival.`,
    contentZh: `中秋节是中国最重要的传统节日之一，在农历八月十五庆祝。节日里，家人团聚在一起赏月、吃月饼，圆圆的月亮和月饼象征着团圆与圆满。许多诗歌和故事都与这个节日有关。`,
    wordCount: 105,
  },
  {
    id: 'jun-j9s1-u3',
    title: 'Could you please tell me your name?',
    titleZh: "请问你叫什么名字？",
    contentEn: `When we meet new people, we usually exchange names. Could you please tell me your name? My name is Li Ming. Nice to meet you.

Making friends is an important part of life. A good friend is someone who accepts you as you are and supports you through difficult times.

There are many ways to meet new people: at school, through hobbies, or in your neighborhood.`,
    contentZh: `认识新朋友时，我们通常会互相交换名字。交朋友是生活中重要的一部分，好朋友会接纳真实的你，并在困难时支持你。结识新朋友的方式有很多：在学校、通过爱好，或在社区里。`,
    wordCount: 110,
  },
  {
    id: 'jun-j9s1-u4',
    title: 'I used to be afraid of the dark.',
    titleZh: "我曾经害怕黑暗",
    contentEn: `Many people are afraid of something when they are young. What were you afraid of? I used to be afraid of the dark and of speaking in front of people.

Fear is a natural emotion. The key is not to let fear control our lives. Overcoming fear takes time and courage.

Most of the things we fear never actually happen. By facing our fears step by step, we can become braver.`,
    contentZh: `很多人在小时候都有害怕的东西。恐惧是一种自然的情感，关键是不要让恐惧控制我们的生活。我们害怕的大多数事情其实都不会发生；一步步面对恐惧，我们就能变得更勇敢。`,
    wordCount: 105,
  },
  {
    id: 'jun-j9s1-u5',
    title: 'What are the shirts made of?',
    titleZh: "这些衬衫是什么做的？",
    contentEn: `What are your favorite clothes made of? Many clothes are made of cotton, which comes from a plant. Other clothes are made of silk, wool, or synthetic materials.

Understanding what things are made of helps us make better choices. Natural materials like cotton are comfortable but can be expensive.

The clothes we wear tell something about our personality and culture.`,
    contentZh: `你最喜欢的衣服是什么做的？许多衣服由棉花制成，棉花来自一种植物；还有些衣服由丝绸、羊毛或合成材料制成。了解物品的材质有助于我们做出更好的选择。我们穿的衣服也能体现个性和文化。`,
    wordCount: 112,
  },
  {
    id: 'jun-j9s1-u6',
    title: 'When was it invented?',
    titleZh: "它是什么时候发明的？",
    contentEn: `When was the telephone invented? The telephone was invented by Alexander Graham Bell in 1876. It changed the way people communicate forever.

Inventions shape our world. Many things we use every day were invented by people who wanted to solve problems and make life better.

Learning about inventions and inventors inspires us to be creative and curious.`,
    contentZh: `电话是何时发明的？1876年，亚历山大·格雷厄姆·贝尔发明了电话，永远改变了人们的交流方式。发明塑造着我们的世界，许多日常用品都出自那些想解决问题、让生活更美好的人。了解发明和发明家能激励我们保持创造力和好奇心。`,
    wordCount: 112,
  },
  // 九年级下册 Grade 9 Semester 2
  {
    id: 'jun-j9s2-u1',
    title: 'The winning team lost.',
    titleZh: "获胜的队伍输了",
    contentEn: `The winning team lost? That doesn't make sense. Actually, the score was tied, so they had to share the prize.

Life is full of surprises. Sometimes things don't go as we expect. The important thing is to learn from every experience and keep trying.

Success and failure are both part of life. Winners are not those who never lose, but those who never give up.`,
    contentZh: `获胜的队伍输了？这说不通——其实比分打平，所以他们只能共享奖品。生活充满惊喜，事情未必如我们所愿，重要的是从每一次经历中学习并继续努力。成功与失败都是生活的一部分，真正的赢家不是从不失败，而是从不放弃。`,
    wordCount: 102,
  },
  {
    id: 'jun-j9s2-u2',
    title: 'I believe that the world is what you think it is.',
    titleZh: "我相信世界是你认为的样子",
    contentEn: `I believe that the world is what you think it is. If you think positively, your world will be full of hope and possibility.

Our thoughts shape our reality. People who think positively tend to be happier and healthier.

Training your mind to think positively is a skill that can be developed with practice.`,
    contentZh: `我相信世界就是你认为的样子：如果你积极思考，你的世界就会充满希望和可能。我们的思想塑造着现实，积极思考的人往往更快乐、更健康。训练大脑积极思考是一项可以通过练习培养的技能。`,
    wordCount: 108,
  },
  {
    id: 'jun-j9s2-u3',
    title: 'Rainy days make me sad.',
    titleZh: "雨天让我悲伤",
    contentEn: `Rainy days make me sad. But sunny days make me happy. How about you? Different weather affects people differently.

Our emotions can be influenced by external factors like weather, music, or the company we keep.

On rainy days, we can read a good book, listen to music, or spend time with family.`,
    contentZh: `雨天让我悲伤，但晴天让我快乐。不同天气对人有不同的影响。我们的情绪会受到天气、音乐或身边人的影响。雨天里，我们可以读一本好书、听听音乐，或陪伴家人。`,
    wordCount: 110,
  },
  {
    id: 'jun-j9s2-u4',
    title: 'I\'ve been to a theme park.',
    titleZh: "我去了主题公园",
    contentEn: `Have you ever been to a theme park? Yes, I went to Happy Valley last summer. It was amazing!

Theme parks offer exciting experiences for people of all ages. From thrilling roller coasters to magical shows, there is something for everyone.

Visiting theme parks is a great way to have fun with family and friends.`,
    contentZh: `你去过主题公园吗？我去年夏天去了欢乐谷，那里棒极了。主题公园为各个年龄段的人提供刺激的体验，从惊险的过山车到神奇的表演，应有尽有。逛主题公园是与家人朋友共度欢乐时光的好方式。`,
    wordCount: 108,
  },
  {
    id: 'jun-j9s2-u5',
    title: 'You\'re supposed to shake hands.',
    titleZh: "你应该握手",
    contentEn: `In China, you're supposed to shake hands when you meet someone. But in Japan, people usually bow instead.

Different cultures have different customs. Understanding and respecting these differences is important in our connected world.

When visiting a new place, it is always good to learn about local customs first.`,
    contentZh: `在中国，见面时应该握手；但在日本，人们通常鞠躬。不同文化有不同的习俗，在这个紧密相连的世界里，理解并尊重这些差异很重要。到一个新地方时，最好先了解当地的风俗习惯。`,
    wordCount: 105,
  },
  {
    id: 'jun-j9s2-u6',
    title: 'Life on Mars?',
    titleZh: "火星上的生活？",
    contentEn: `Do you think there is life on Mars? Scientists have been searching for signs of life on the red planet for many years.

Space exploration has always captured human imagination. The possibility of life on other planets raises exciting questions about our universe.

Exploring space helps us understand our own planet Earth better.`,
    contentZh: `你认为火星上有生命吗？多年来，科学家一直在红色星球上寻找生命的迹象。太空探索一直激发着人类的想象，其他星球上存在生命的可能性引发了关于宇宙的种种疑问。探索太空也帮助我们更好地了解自己所在的地球。`,
    wordCount: 112,
  },
];

// ============================================================
// 人教版高中英语 必修1-3共12个单元
// ============================================================
const seniorUnits: CourseUnit[] = [
  // ===== 必修一（Senior High 1）=====
  {
    id: 'sen-s1-u1',
    title: 'Teenage Life',
    titleZh: '青春岁月',
    contentEn: `Being a teenager is an exciting phase of life. It is a time of growth, discovery and self-identity.

As teenagers, we experience many physical and emotional changes. We start to think more independently and develop our own opinions. We begin to understand who we are and what we want in life.

Teenage life is not always easy. We face academic pressure, social challenges and the task of building our identity. However, these challenges help us grow into responsible adults.

It is important to have a positive attitude during these years. Setting goals, developing good habits and maintaining healthy relationships are key to making the most of our teenage years.

I believe that every teenager has the potential to achieve great things. With hard work and determination, we can turn our dreams into reality.`,
    contentZh: `青少年时期是人生中令人兴奋的阶段。这是一个成长、发现和自我认同的时期。

作为青少年，我们经历许多身体和情感的变化。我们开始更独立地思考，形成自己的观点。我们开始了解自己是什么样的人，想要什么样的人生。

青少年生活并不总是一帆风顺的。我们面临学业压力、社交挑战和建立自我认同的任务。然而，这些挑战帮助我们成长为负责任的成年人。

在这些岁月里保持积极的态度很重要。设定目标、养成好习惯、保持健康的人际关系是充分利用青少年时期的关键。

我相信每个青少年都有潜力成就伟大的事情。有了努力和决心，我们可以将梦想变为现实。`,
    wordCount: 150,
  },
  {
    id: 'sen-s1-u2',
    title: 'Sports and Fitness',
    titleZh: '运动与健康',
    contentEn: `Sports play an important role in our lives. They not only keep us physically fit but also teach us valuable life lessons.

Through sports, we learn about teamwork, perseverance and fair play. Whether we win or lose, the experience helps us grow. Winning builds confidence, while losing teaches us resilience.

Different sports suit different people. Some enjoy team sports like basketball, football and volleyball. Others prefer individual sports like swimming, running and tennis. What matters most is finding a sport we enjoy and can stick with.

In modern society, where many of us spend long hours sitting at desks or in front of screens, regular exercise is more important than ever. It helps prevent health problems and improves our mental well-being.

Let us all make exercise a part of our daily life. A healthy body is the foundation of a happy life.`,
    contentZh: `运动在我们的生活中扮演着重要角色。它们不仅让我们保持身体健康，还教会我们宝贵的人生经验。

通过运动，我们学到团队合作、毅力和公平竞争。无论输赢，这种经历都帮助我们成长。胜利建立信心，失败教会我们韧性。

不同的运动适合不同的人。有些人喜欢篮球、足球和排球等团队运动。其他人更喜欢游泳、跑步和网球等个人运动。最重要的是找到一项我们喜欢并能坚持的运动。

在现代社会中，我们中的许多人长时间坐在办公桌前或屏幕前，定期锻炼比以往任何时候都更重要。它有助于预防健康问题，改善我们的心理健康。

让我们都把锻炼作为日常生活的一部分。健康的身体是幸福生活的基础。`,
    wordCount: 150,
  },
  {
    id: 'sen-s1-u3',
    title: 'Travel and Transportation',
    titleZh: '旅行与交通',
    contentEn: `Travel broadens the mind and enriches the soul. There is no better way to learn about the world than to explore it ourselves.

When we travel, we experience new cultures, taste new foods and meet people from different backgrounds. These experiences change the way we see the world and ourselves.

China has a well-developed transportation system that makes travel convenient. High-speed trains connect major cities in hours. Domestic flights are affordable and save time for long distances.

However, with the convenience of modern travel comes responsibility. We should travel sustainably, respect local cultures and protect natural environments. Being a responsible traveller means leaving places as beautiful as we found them.

Whether it is a trip to a nearby city or a journey to a distant land, every travel experience teaches us something new about the world and ourselves.`,
    contentZh: `旅行开阔眼界，丰富心灵。没有比亲自探索世界更好的方式去了解世界了。

当我们旅行时，我们体验新的文化，品尝新的食物，遇见来自不同背景的人。这些经历改变了我们看待世界和自己的方式。

中国有发达的交通系统，使旅行方便快捷。高速列车在几小时内连接主要城市。国内航班价格合理，为长途旅行节省时间。

然而，现代旅行的便利也伴随着责任。我们应该可持续地旅行，尊重当地文化，保护自然环境。做一个负责任的旅行者意味着让目的地保持我们发现时的美丽。

无论是去附近城市旅行还是去远方，每一次旅行经历都教会我们关于世界和自我的新东西。`,
    wordCount: 150,
  },
  {
    id: 'sen-s1-u4',
    title: 'Nature and Environment',
    titleZh: '自然与环境',
    contentEn: `Nature is our most precious heritage. It provides us with air, water, food and countless other resources that sustain life.

However, our planet is facing serious environmental challenges. Climate change, air and water pollution, deforestation and loss of biodiversity are threatening the delicate balance of our ecosystems.

The consequences of environmental degradation are already visible. Rising temperatures cause glaciers to melt and sea levels to rise. Extreme weather events are becoming more frequent. Wildlife habitats are shrinking.

But there is still hope. Individuals, governments and organizations around the world are taking action. Many countries have committed to reducing carbon emissions. Companies are developing clean energy technologies.

As young people, we also have a role to play. Simple actions like reducing waste, conserving energy and planting trees can make a difference. Together, we can protect our planet for future generations.`,
    contentZh: `自然是我们最宝贵的遗产。它为我们提供空气、水、食物和无数其他维持生命的资源。

然而，我们的星球正面临严峻的环境挑战。气候变化、空气和水污染、森林砍伐和生物多样性丧失正威胁着我们生态系统的微妙平衡。

环境退化的后果已经显而易见。气温上升导致冰川融化，海平面上升。极端天气事件越来越频繁。野生动物栖息地正在萎缩。

但仍有希望。世界各地的个人、政府和组织正在采取行动。许多国家承诺减少碳排放。企业正在开发清洁能源技术。

作为年轻人，我们也有一份责任。像减少垃圾、节约能源和植树等简单行动都可以产生影响。我们一起努力，可以为子孙后代保护我们的星球。`,
    wordCount: 150,
  },
  // ===== 必修二（Senior High 2）=====
  {
    id: 'sen-s2-u1',
    title: 'Culture and Heritage',
    titleZh: '文化与遗产',
    contentEn: `Cultural heritage connects us to our past and shapes our identity. It includes traditions, customs, art, architecture and many other aspects of human civilization.

China has a rich cultural heritage that spans thousands of years. The Great Wall, the Terracotta Army, the Forbidden City and countless temples and monuments bear witness to the brilliance of Chinese civilization.

However, cultural heritage faces threats from modernization, natural disasters and human activities. Protecting and preserving our cultural heritage is the responsibility of every generation.

UNESCO designates World Heritage Sites to recognize and protect places of outstanding universal value. These sites belong not only to the nations where they are located but to all of humanity.

As young people, we should learn about and appreciate our cultural heritage. By understanding our past, we can better navigate the present and shape the future.`,
    contentZh: `文化遗产把我们与过去联系起来，塑造我们的身份。它包括传统、习俗、艺术、建筑和人类文明的许多其他方面。

中国有跨越数千年的丰富文化遗产。长城、兵马俑、故宫和无数的寺庙和纪念碑见证了中国文明的辉煌。

然而，文化遗产面临现代化、自然灾害和人类活动的威胁。保护和保存我们的文化遗产是每一代人的责任。

联合国教科文组织指定世界遗产地，以承认和保护具有突出普遍价值的地点。这些遗址不仅属于其所在国家，也属于全人类。

作为年轻人，我们应该了解并欣赏我们的文化遗产。通过了解过去，我们能更好地把握现在，塑造未来。`,
    wordCount: 150,
  },
  {
    id: 'sen-s2-u2',
    title: 'Science and Technology',
    titleZh: '科技',
    contentEn: `Science and technology have transformed our world more than anything else in human history. From the wheel to the internet, each technological advancement has changed the way we live, work and communicate.

In the 21st century, technology is advancing at an unprecedented pace. Artificial intelligence, gene editing, renewable energy and quantum computing are revolutionizing every field.

These advances bring tremendous benefits. Medical technology saves lives. Communication technology connects people across the globe. Transportation technology makes the world smaller.

But technology also raises ethical questions. Issues of privacy, job displacement and digital divide require careful consideration. Technology should serve humanity, not control it.

As students preparing for the future, we must not only learn to use technology but also think critically about its impact. The goal should be to use science and technology for the greater good of all.`,
    contentZh: `科学技术在人类历史上比任何其他东西都更深刻地改变了我们的世界。从轮到互联网，每一项技术进步都改变了我们生活、工作和交流的方式。

在21世纪，技术正以前所未有的速度发展。人工智能、基因编辑、可再生能源和量子计算正在革新各个领域。

这些进步带来了巨大好处。医疗技术拯救生命。通信技术连接全球人民。交通技术让世界变得更小。

但技术也引发伦理问题。隐私、工作替代和数字鸿沟问题需要认真思考。技术应该为人类服务，而不是控制人类。

作为为未来做准备的学生，我们不仅必须学会使用技术，还要批判性地思考其影响。目标应该是为全体人类的更大利益使用科学技术。`,
    wordCount: 150,
  },
  {
    id: 'sen-s2-u3',
    title: 'Literature and Art',
    titleZh: '文学与艺术',
    contentEn: `Literature and art are expressions of the human spirit. They allow us to explore emotions, ideas and experiences that transcend the ordinary.

Through literature, we can travel to distant lands, experience different times and lives, and see the world through others' eyes. Great literary works like Shakespeare, Tolstoy and Lu Xun continue to move and inspire readers centuries after they were written.

Art in all its forms, from painting to music to dance, speaks a universal language. It can communicate emotions and ideas that words alone cannot express. Art inspires creativity and enriches our souls.

Studying literature and art helps us develop empathy and critical thinking. It broadens our perspective and deepens our understanding of human nature.

In our busy modern lives, let us not forget to nourish our spirits with literature and art. They are the food and nourishment essential for the soul.`,
    contentZh: `文学和艺术是人类精神的表现。它们让我们探索超越平凡的情感、想法和体验。

通过文学，我们可以旅行到遥远的地方，体验不同的时代和生活，通过他人的眼光看世界。莎士比亚、托尔斯泰和鲁迅等伟大的文学作品在写成几个世纪后继续感动和激励读者。

各种形式的艺术，从绘画到音乐到舞蹈，说着一种通用的语言。它可以传达仅靠言语无法表达的情感和想法。艺术激发创造力，丰富我们的灵魂。

学习文学和艺术帮助我们培养同理心和批判性思维。它拓宽我们的视角，加深我们对人性的理解。

在我们忙碌的现代生活中，让我们不要忘记用文学和艺术滋养我们的精神。它们是灵魂不可或缺的食物和营养。`,
    wordCount: 150,
  },
  {
    id: 'sen-s2-u4',
    title: 'Social Issues',
    titleZh: '社会问题',
    contentEn: `Every society faces social issues that require attention and action. Poverty, inequality, discrimination and injustice are problems that affect millions of people around the world.

Poverty remains one of the most pressing challenges. Despite remarkable economic progress, many people still lack access to basic necessities like food, clean water and healthcare.

Inequality between rich and poor, between different regions, and between men and women continues to exist. Discrimination based on race, ethnicity, religion or sexual orientation is still prevalent in many societies.

Addressing these issues requires collective effort. Governments, organizations and individuals all have a role to play. Volunteering, donating and raising awareness are ways we can contribute.

As the next generation, we have the responsibility to build a more just and equitable society. Change begins with awareness and action. Let us all do our part.`,
    contentZh: `每个社会都面临需要关注和行动的社会问题。贫困、不平等、歧视和不公正是影响全世界数百万人的问题。

贫困仍然是最紧迫的挑战之一。尽管经济成就显著，但许多人仍然缺乏食物、干净水和医疗保健等基本必需品。

富人与穷人之间、不同地区之间、男女之间的不平等继续存在。基于种族、民族、宗教或性取向的歧视在许多社会中仍然普遍。

解决这些问题需要集体努力。政府、组织和个人都可以发挥作用。志愿服务、捐赠和提高意识是我们可以做出贡献的方式。

作为下一代，我们有责任建设一个更加公正和公平的社会。变革始于意识和行动。让我们都尽自己的一份力量。`,
    wordCount: 150,
  },
  // ===== 必修三（Senior High 3）=====
  {
    id: 'sen-s3-u1',
    title: 'Philosophy and Thinking',
    titleZh: '哲学与思考',
    contentEn: `Philosophy is the study of fundamental questions about existence, knowledge, truth and morality. It encourages us to think deeply and critically about the world and our place in it.

The great philosophers of history have shaped human thought. Socrates taught us to question everything. Confucius emphasized moral cultivation and social harmony. These ideas continue to influence our world.

Philosophical thinking helps us develop analytical skills and form well-reasoned opinions. It enables us to examine our beliefs and values, and to understand different perspectives.

In our daily lives, we can practice philosophical thinking by asking questions, challenging assumptions and seeking deeper meaning. Why do we believe what we believe? Is this belief justified? What does it mean to live a good life?

These questions may not have easy answers, but the pursuit of answers enriches our minds and lives.`,
    contentZh: `哲学是对存在、知识、真理和道德等根本问题的研究。它鼓励我们深入批判地思考世界以及我们在世界中的位置。

历史上伟大的哲学家塑造了人类思想。苏格拉底教导我们质疑一切。孔子强调道德修养和社会和谐。这些思想继续影响我们的世界。

哲学思考帮助我们发展分析能力，形成合理意见。它使我们能够审视我们的信仰和价值观，理解不同的观点。

在我们的日常生活中，我们可以通过提问、挑战假设和寻求更深层的意义来实践哲学思考。我们为什么相信我们所相信的？这个信念有道理吗？过美好生活意味着什么？

这些问题可能没有简单的答案，但对答案的追求丰富了我们的思想和生命。`,
    wordCount: 150,
  },
  {
    id: 'sen-s3-u2',
    title: 'Globalization',
    titleZh: '全球化',
    contentEn: `Globalization has connected the world like never before. Trade, communication and travel have created an interconnected global community.

On the positive side, globalization has brought economic growth, cultural exchange and technological progress. It has lifted millions out of poverty and created new opportunities for education and employment.

However, globalization also presents challenges. It can lead to cultural homogenization, where local traditions and languages are lost. Economic inequality between and within nations can widen. Some industries and workers are left behind.

Furthermore, global challenges like climate change and pandemics require international cooperation. No country can solve these problems alone.

As young people, we should embrace the opportunities that globalization offers while being mindful of its challenges. Being global citizens means understanding our connection to the wider world and taking responsibility for our collective future.`,
    contentZh: `全球化以前所未有的方式连接了世界。贸易、通信和旅行创造了一个相互联系的全球社区。

从积极方面看，全球化带来了经济增长、文化交流和技术进步。它使数百万人摆脱了贫困，为教育和就业创造了新机会。

然而，全球化也带来了挑战。它可能导致文化同质化，使当地传统和语言消失。国家和国家内部的经济不平等可能扩大。一些行业和工人被抛在后面。

此外，气候变化和流行病等全球挑战需要国际合作。没有一个国家能独自解决这些问题。

作为年轻人，我们应该拥抱全球化带来的机遇，同时关注其挑战。作为全球公民意味着理解我们与更广阔世界的联系，为我们共同的未来承担责任。`,
    wordCount: 150,
  },
  {
    id: 'sen-s3-u3',
    title: 'Personal Growth',
    titleZh: '个人成长',
    contentEn: `Personal growth is a lifelong process. From the moment we are born, we are constantly learning, changing and developing as individuals.

The teenage years are particularly important for personal growth. This is when we develop our identity, form our values and build the foundation for our future lives.

Personal growth requires self-awareness. We need to understand our strengths and weaknesses, our passions and fears. It requires courage to step out of our comfort zones and face challenges.

Setting goals is essential for personal growth. Goals give us direction and motivation. Whether it is learning a new skill, improving our health or building better relationships, clear goals help us make progress.

Setbacks and failures are inevitable parts of growth. What matters is not that we fall, but that we learn from our failures and keep moving forward. Every obstacle is an opportunity to grow stronger and wiser.`,
    contentZh: `个人成长是一生的过程。从我们出生的那一刻起，我们就在不断地学习、改变和发展。

青少年时期对个人成长尤为重要。这是我们发展自我认同、形成价值观和为未来生活打基础的时候。

个人成长需要自我意识。我们需要了解我们的优势和劣势，我们的热情和恐惧。走出舒适区、面对挑战需要勇气。

设定目标对个人成长至关重要。目标给我们方向和动力。无论是学习新技能、改善健康还是建立更好的人际关系，清晰的目标帮助我们取得进步。

挫折和失败是成长中不可避免的部分。重要的不是我们跌倒，而是我们从失败中学习，继续前进。每个障碍都是成长为更强壮、更聪明的人的机会。`,
    wordCount: 150,
  },
  {
    id: 'sen-s3-u4',
    title: 'Future and Innovation',
    titleZh: '未来与创新',
    contentEn: `The future is shaped by the decisions we make today. As young people, we are the architects of tomorrow's world.

Innovation drives progress. From the agricultural revolution to the industrial revolution to the digital revolution, each wave of innovation has transformed society. The next wave is already coming with technologies like artificial intelligence, biotechnology and clean energy.

These emerging technologies promise to solve many of humanity's greatest challenges. They could cure diseases, end energy poverty and protect our environment. But they also raise new ethical and social questions.

Being prepared for the future means developing skills that will be valuable in a changing world. Critical thinking, creativity, adaptability and digital literacy are essential.

But most importantly, we must never lose sight of what makes us human. In a world of rapid change, our values, empathy and humanity are what truly matter. The best future is one where technology serves human flourishing.`,
    contentZh: `未来是由我们今天做出的决定塑造的。作为年轻人，我们是明天世界的建设者。

创新推动进步。从农业革命到工业革命再到数字革命，每一波创新都改变了社会。下一波浪潮已经来临，包括人工智能、生物技术和清洁能源等技术。

这些新兴技术有望解决人类面临的许多最大挑战。它们可以治愈疾病、结束能源贫困，保护我们的环境。但它们也引发了新的伦理和社会问题。

为未来做好准备意味着培养在变化的世界中有价值的技能。批判性思维、创造力、适应能力和数字素养是必不可少的。

但最重要的是，我们绝不能忽视使我们成为人类的东西。在一个快速变化的世界中，我们的价值观、同理心和人性才是真正重要的。最好的未来是技术为人类繁荣服务的未来。`,
    wordCount: 150,
  },
  // ===== 高中扩展单元 (Extended Senior High Units) =====
  {
    id: 'sen-s1-u5',
    title: 'Information and Media',
    titleZh: '信息与媒体',
    contentEn: `In the digital age, information is everywhere. We are constantly surrounded by news, advertisements, social media posts and countless other messages competing for our attention.

The internet has revolutionized how we access and share information. With a few clicks, we can learn about events happening on the other side of the world or share our own stories with a global audience.

However, this abundance of information comes with challenges. Not all information is accurate or trustworthy. Misinformation and fake news can spread rapidly, especially through social media. Developing critical media literacy is essential for navigating this complex landscape.

We must learn to evaluate sources, cross-check facts and think critically about the information we encounter. As informed citizens, we have the responsibility to seek truth and avoid spreading false information.

The media shapes our perception of reality. By understanding how media works, we can become more discerning consumers and responsible participants in public discourse.`,
    contentZh: `在数字时代，信息无处不在。我们不断被新闻、广告、社交媒体帖子和无数其他信息所包围，这些信息争夺着我们的注意力。

互联网彻底改变了我们获取和分享信息的方式。只需点击几下，我们就可以了解世界另一端发生的事件，或者与全球观众分享我们自己的故事。

然而，信息的丰富也带来了挑战。并非所有信息都是准确或可信的。错误信息和假新闻可以迅速传播，特别是在社交媒体上。培养批判性媒体素养对于应对这一复杂环境至关重要。

我们必须学会评估来源、核实事实，并对我们遇到的信息进行批判性思考。作为知情的公民，我们有责任寻求真相，避免传播虚假信息。

媒体塑造我们对现实的感知。通过了解媒体如何运作，我们可以成为更有辨别力的消费者和公共讨论中负责任的参与者。`,
    wordCount: 150,
  },
  {
    id: 'sen-s1-u6',
    title: 'Law and Rights',
    titleZh: '法律与权利',
    contentEn: `Law is the foundation of a just society. It establishes rules that govern behavior, protect individual rights and maintain order. Understanding law is essential for responsible citizenship.

Every citizen has fundamental rights protected by law. These include the right to life, liberty and property. Freedom of speech, religion and assembly are also protected. These rights define us as free people.

However, rights come with responsibilities. We must respect the rights of others while exercising our own. The law applies equally to all people, regardless of their status or position.

When laws are unjust, it is the responsibility of citizens to work toward change through peaceful and democratic means. The rule of law ensures that power is not abused and that justice is accessible to all.

Studying law helps us understand our legal system and our place within it. It empowers us to defend our rights and fulfill our obligations as citizens.`,
    contentZh: `法律是正义社会的基础。它建立了管理行为的规则，保护个人权利，维护秩序。了解法律对于负责任的公民身份至关重要。

每个公民都有受法律保护的基本权利。这些权利包括生命权、自由权和财产权。言论、宗教和集会自由也受到保护。这些权利定义了我们的自由人身份。

然而，权利伴随着责任。在行使我们自身权利的同时，我们必须尊重他人的权利。法律平等地适用于所有人，无论其地位或职位如何。

当法律不公正时，公民有责任通过和平民主的方式推动变革。法治确保权力不被滥用，正义人人可得。

学习法律帮助我们了解我们的法律制度和我们其中的位置。它使我们能够维护我们的权利，履行作为公民的义务。`,
    wordCount: 150,
  },
  {
    id: 'sen-s2-u5',
    title: 'Innovation and Entrepreneurship',
    titleZh: '创新与创业',
    contentEn: `Innovation is the engine of progress. Throughout history, innovative thinkers have transformed society with new ideas, technologies and solutions to problems.

Innovation requires creativity, curiosity and courage to challenge conventional wisdom. It involves looking at familiar problems from new angles and finding unexpected solutions.

Entrepreneurship brings innovation to market. Entrepreneurs identify needs and create products or services to meet them. They take risks in pursuit of their visions, accepting that failure is often part of the journey.

China has become a global leader in innovation and entrepreneurship. From e-commerce to renewable energy, Chinese companies are developing solutions that impact the world.

For students, developing an innovative mindset means being open to new ideas, willing to experiment and persistent in the face of setbacks. These qualities will serve you well regardless of the career path you choose.

The future belongs to those who can imagine it differently and have the courage to pursue their visions despite obstacles.`,
    contentZh: `创新是进步的引擎。纵观历史，创新思想家以新的想法、技术和问题解决方案改变了社会。

创新需要创造力、好奇心和挑战传统观念的勇气。它涉及从新的角度看待熟悉的问题，找到意想不到的解决方案。

创业将创新推向市场。企业家识别需求并创造满足需求的产品或服务。他们为追求愿景而承担风险，接受失败往往是旅程的一部分。

中国已成为全球创新和创业的领导者。从电子商务到可再生能源，中国公司正在开发影响世界的解决方案。

对于学生来说，培养创新思维意味着对新想法持开放态度，愿意尝试，面对挫折坚持不懈。无论你选择什么职业道路，这些品质都会让你受益匪浅。

未来属于那些能够以不同方式想象未来的人，属于那些有勇气克服障碍追求愿景的人。`,
    wordCount: 150,
  },
  {
    id: 'sen-s2-u6',
    title: 'Ethics in Business',
    titleZh: '商业伦理',
    contentEn: `Business ethics examines moral principles and ethical problems that arise in commercial settings. It asks how we can pursue profit while maintaining integrity and social responsibility.

The foundation of business ethics is honesty and transparency. Companies should be truthful in their advertising, fair in their dealings with suppliers and respectful of consumer privacy.

Corporate social responsibility extends beyond legal requirements. Businesses have obligations to their employees, communities and the environment. Companies that ignore these responsibilities may gain short-term profits but will ultimately suffer reputational damage.

Whistleblowers who expose unethical practices play an important role in maintaining corporate accountability. However, they often face significant personal risks and deserve protection.

Ethical leadership starts at the top. When executives model ethical behavior, it cascades throughout the organization. Creating an ethical culture requires clear values, proper incentives and mechanisms for reporting concerns.

As future business leaders or consumers, understanding ethics prepares us to make decisions that balance profit with principle.`,
    contentZh: `商业伦理研究商业环境中出现的道德原则和伦理问题。它问的是我们如何在保持诚信和社会责任的同时追求利润。

商业伦理的基础是诚实和透明。公司应在广告中实事求是，在与供应商交易中公平，尊重消费者隐私。

企业社会责任超出法律要求。企业对员工、社区和环境负有责任。忽视这些责任的公司可能获得短期利润，但最终会遭受声誉损害。

举报不道德行为的举报人在维持企业问责制方面发挥重要作用。然而，他们往往面临重大个人风险，值得保护。

道德领导力从高层开始。当高管以身作则践行道德行为时，它会渗透到整个组织。创建道德文化需要明确的价值观、适当的激励措施和报告问题的机制。

作为未来的商业领袖或消费者，理解伦理使我们能够做出平衡利润与原则的决策。`,
    wordCount: 150,
  },
  {
    id: 'sen-s3-u5',
    title: 'Cognitive Science',
    titleZh: '认知科学',
    contentEn: `Cognitive science is the interdisciplinary study of the mind and its processes. It draws on psychology, neuroscience, linguistics, philosophy and artificial intelligence to understand how we think, learn and remember.

Our brains process vast amounts of information every second. Sensory input is filtered, organized and interpreted to create our experience of the world. Understanding these processes helps us become more effective learners and thinkers.

Memory is not a single mechanism but involves multiple systems. Working memory holds information temporarily for processing. Long-term memory stores our knowledge and experiences. The hippocampus plays a crucial role in transferring information between these systems.

Learning strategies informed by cognitive science are more effective than traditional approaches. Spaced repetition, active recall and elaborative interrogation all leverage how our brains naturally process information.

As technology advances, the boundary between human cognition and artificial intelligence becomes increasingly blurred. Understanding cognition helps us prepare for a future where these distinctions may change fundamentally.`,
    contentZh: `认知科学是对心灵及其过程的跨学科研究。它结合心理学、神经科学、语言学、哲学和人工智能来理解我们如何思考、学习和记忆。

我们的大脑每秒处理大量信息。感觉输入被过滤、组织和解释，以创造我们对世界的体验。理解这些过程帮助我们成为更有效的学习者和思考者。

记忆不是单一机制，而是涉及多个系统。工作记忆临时保存信息进行处理。长期记忆存储我们的知识和经验。海马体在将这些信息在不同系统间传递方面起着关键作用。

基于认知科学的学习策略比传统方法更有效。间隔重复、主动回忆和详细询问都利用了我们大脑自然处理信息的方式。

随着技术进步，人类认知与人工智能之间的界限变得越来越模糊。理解认知帮助我们为一个可能在根本层面发生改变的未来做准备。`,
    wordCount: 150,
  },
  {
    id: 'sen-s3-u6',
    title: 'History and Memory',
    titleZh: '历史与记忆',
    contentEn: `History is more than a collection of facts and dates. It is the story of human experience across time and space, shaping our identities and informing our choices.

How we remember history matters as much as the historical events themselves. Collective memory is constructed through education, monuments, holidays and family narratives. These collective memories form the basis of national and cultural identity.

The study of history develops critical thinking skills. We must evaluate sources, consider multiple perspectives and recognize bias. No historical account is completely objective; all are shaped by the viewpoints and purposes of their creators.

Historical amnesia can lead to repeating past mistakes. By remembering and learning from history, we gain wisdom for navigating present challenges and future uncertainties.

The relationship between history and memory is complex. Official histories often reflect the perspectives of the powerful. Alternative histories give voice to marginalized groups whose experiences might otherwise be forgotten.

Studying history is an act of remembrance that connects us to those who came before and informs those who will come after.`,
    contentZh: `历史不仅仅是事实和日期的集合。它是人类在时间和空间中的经验故事，塑造我们的身份，影响我们的选择。

我们如何记忆历史与历史事件本身同样重要。集体记忆通过教育、纪念碑、节日和家庭叙述来构建。这些集体记忆形成了国家和文化认同的基础。

历史研究培养批判性思维技能。我们必须评估来源，考虑多种观点，识别偏见。没有历史记载是完全客观的；所有记载都受到其创造者的观点和目的的影响。

历史遗忘可能导致重复过去的错误。通过记忆和学习历史，我们获得智慧来应对当前的挑战和未来的不确定性。

历史与记忆之间的关系是复杂的。官方历史往往反映权贵的观点。替代历史为边缘化群体发声，否则他们的经历可能被遗忘。

学习历史是一种记忆行为，将我们与前人联系起来，为后人提供信息。`,
    wordCount: 150,
  },
  {
    id: 'sen-s4-u1',
    title: 'Urbanization and Society',
    titleZh: '城市化与社会',
    contentEn: `Urbanization is one of the most significant demographic shifts in human history. More than half of the world's population now lives in cities, a trend that continues to accelerate.

Cities are centers of innovation, culture and economic activity. They offer diverse opportunities for education, employment and personal growth. However, rapid urbanization also creates challenges.

Housing affordability, traffic congestion, environmental pollution and social inequality are pressing issues in many cities. The concentration of wealth and opportunity in urban areas can leave rural communities behind.

Sustainable urban development seeks to balance economic growth with environmental protection and social equity. Green buildings, public transportation and accessible public spaces are essential components of livable cities.

The future of humanity is urban. How we design, build and govern our cities will determine the quality of life for billions of people and the health of our planet.`,
    contentZh: `城市化是人类历史上最重要的人口转变之一。现在世界上有一半以上的人口生活在城市，这一趋势继续加速。

城市是创新、文化和经济活动的中心。它们为教育、就业和个人成长提供多样化机会。然而，快速城市化也带来了挑战。

住房负担能力、交通拥堵、环境污染和社会不平等是许多城市面临的紧迫问题。财富和机会集中在城市地区可能使农村社区落后。

可持续城市发展寻求在经济增长、环境保护和社会公平之间取得平衡。绿色建筑、公共交通和无障碍公共空间是宜居城市的基本组成部分。

人类的未来是城市化的。我们如何设计、建造和管理我们的城市将决定数十亿人的生活质量和地球的健康。`,
    wordCount: 150,
  },
  {
    id: 'sen-s4-u2',
    title: 'Psychology of Relationships',
    titleZh: '人际关系心理学',
    contentEn: `Human beings are social creatures. From birth to death, our relationships with others shape who we are and significantly influence our well-being.

Attachment theory reveals how early relationships with caregivers form templates for future relationships. Secure attachment in childhood promotes healthy relationships in adulthood.

Effective communication is the foundation of strong relationships. Active listening, expressing emotions appropriately and resolving conflicts constructively are essential skills.

Trust is the cornerstone of intimate relationships. Building trust requires consistency, reliability and integrity over time. Breaking trust is easy; rebuilding it is extraordinarily difficult.

Relationships require ongoing investment. Like gardens, they need regular care and attention to flourish. Neglected relationships wither and may eventually fail.

Understanding relationship dynamics helps us build stronger connections with family, friends and romantic partners. These connections, in turn, support our mental health and happiness throughout life.`,
    contentZh: `人类是社会性动物。从出生到死亡，我们与他人的关系塑造了我们是谁，并显著影响我们的幸福感。

依恋理论揭示了早期与照顾者的关系如何形成未来关系的模板。童年时期的安全依恋促进了成年期的健康关系。

有效沟通是牢固关系的基础。积极倾听、适当表达情感和建设性地解决冲突是必不可少的技能。

信任是亲密关系的基石。建立信任需要时间上的一致性、可靠性和正直。破坏信任容易；重建信任却异常困难。

关系需要持续投入。就像花园一样，它们需要定期的照顾和关注才能茁壮成长。被忽视的关系会枯萎，最终可能失败。

理解关系动态帮助我们与家人、朋友和恋人建立更紧密的联系。这些联系反过来又在一生中支持我们的心理健康和幸福。`,
    wordCount: 150,
  },
  {
    id: 'sen-s4-u3',
    title: 'Art and Identity',
    titleZh: '艺术与认同',
    contentEn: `Art is a powerful expression of human identity and cultural heritage. Through art, individuals and communities communicate their values, beliefs and experiences across generations.

Visual arts, music, literature, dance and theater all offer unique windows into different cultures and perspectives. They allow us to experience lives different from our own and develop empathy.

Personal identity is expressed through aesthetic choices. The art we create and consume reflects who we are and who we aspire to be. Art-making can be a form of self-discovery and personal growth.

Art also serves social and political functions. Throughout history, artists have challenged norms, protested injustice and imagined new possibilities. Their works become catalysts for social change.

In a globalized world, questions of cultural appropriation and authenticity become complex. We must navigate between appreciating diverse traditions and respecting their origins.

Engaging with art expands our understanding of what it means to be human. It nourishes our spirits and connects us to something greater than ourselves.`,
    contentZh: `艺术是人类身份和文化遗产的有力表达。通过艺术，个人和社区跨越世代交流他们的价值观、信仰和经历。

视觉艺术、音乐、文学、舞蹈和戏剧都提供了独特窗口，让我们了解不同的文化和观点。它们让我们体验不同于自己的生活，培养同理心。

个人身份通过审美选择来表达。我们创作和消费的艺术反映了我们是谁和我们渴望成为谁。艺术创作可以是一种自我发现和个人成长的形式。

艺术也具有社会和政治功能。纵观历史，艺术家挑战规范、抗议不公正、想象新的可能性。他们的作品成为社会变革的催化剂。

在全球化世界中，文化挪用和真实性的问题变得复杂。我们必须在欣赏不同传统和尊重其起源之间找到平衡。

接触艺术扩展了我们对人性的理解。它滋养我们的精神，将我们与比自己更伟大的事物联系起来。`,
    wordCount: 150,
  },
  {
    id: 'sen-s4-u4',
    title: 'Technology and Privacy',
    titleZh: '科技与隐私',
    contentEn: `In the digital age, privacy has become both more important and more vulnerable. Our personal information is collected, analyzed and used in ways that would have been unimaginable just decades ago.

Every click, search and transaction generates data that can be tracked and analyzed. Social media platforms, apps and websites collect extensive information about users' behaviors, preferences and social networks.

This data has tremendous value for businesses targeting advertising and for governments conducting surveillance. However, the collection and use of personal data raise serious ethical concerns.

Issues of consent, data security and algorithmic bias are increasingly important. Who owns our data? How should it be protected? What transparency should individuals have about how their data is used?

Privacy is fundamental to human dignity and autonomy. Without privacy, we cannot fully exercise other rights. It protects our ability to think independently, form opinions and develop our identities.

As digital citizens, we must advocate for strong privacy protections while navigating the conveniences that modern technology offers. Finding this balance is one of the defining challenges of our time.`,
    contentZh: `在数字时代，隐私变得更加重要，也更加脆弱。我们的个人信息以几十年前难以想象的方式被收集、分析和使用。

每一次点击、搜索和交易都会产生可被追踪和分析的数据。社交媒体平台、应用程序和网站收集关于用户行为、偏好和社交网络的广泛信息。

这些数据对企业定向广告和政府开展监控具有巨大价值。然而，个人数据的收集和使用引发了严重的伦理问题。

同意、数据安全和算法偏见问题越来越重要。谁拥有我们的数据？它应该如何被保护？个人应该对他们的数据如何使用有多大透明度？

隐私对于人类尊严和自主至关重要。没有隐私，我们就不能充分行使其他权利。它保护我们独立思考、形成观点和发展自己身份的能力。

作为数字公民，我们必须倡导强有力的隐私保护，同时利用现代技术提供的便利。找到这种平衡是我们这个时代的标志性挑战之一。`,
    wordCount: 150,
  },
];

// ============================================================
// 人教版大学英语 共12个单元
// ============================================================
const universityUnits: CourseUnit[] = [
  // ===== 大学英语上册 Unit 1-6 =====
  {
    id: 'uni-u1-u1',
    title: 'The Art of Critical Thinking',
    titleZh: '批判性思维的艺术',
    contentEn: `Critical thinking is the ability to analyze information objectively and make reasoned judgments. In an age of information overload, this skill has become more important than ever.

The process of critical thinking involves several steps. First, we identify and clearly define the issue or question. Second, we gather relevant information from reliable sources. Third, we analyze the information, looking for biases, assumptions and logical fallacies. Fourth, we evaluate the evidence and consider alternative perspectives. Finally, we reach well-reasoned conclusions.

Critical thinking protects us from misinformation and manipulation. It enables us to make informed decisions in our personal and professional lives. It is essential for engaged citizenship in a democratic society.

Developing critical thinking skills requires practice and humility. We must be willing to question our own beliefs and consider perspectives different from our own. As Socrates said, "The unexamined life is not worth living."

In academic settings, critical thinking is the foundation of scholarly inquiry. In the workplace, it leads to better problem-solving and innovation. In daily life, it helps us navigate complex issues and make choices aligned with our values.`,
    contentZh: `批判性思维是客观分析信息并做出合理判断的能力。在信息爆炸的时代，这项技能变得比以往任何时候都更加重要。

批判性思维的过程包括几个步骤。首先，我们识别并清楚地定义问题或疑问。其次，我们从可靠来源收集相关信息。第三，我们分析信息，寻找偏见、假设和逻辑谬误。第四，我们评估证据并考虑替代观点。最后，我们得出合理结论。

批判性思维保护我们免受错误信息和操纵。它使我们能够在个人和职业生活中做出明智的决定。它是民主社会中积极参与公民社会的必要条件。

培养批判性思维技能需要练习和谦逊。我们必须愿意质疑自己的信仰，考虑与己不同的观点。正如苏格拉底所说："未经审视的生活不值得过。"

在学术环境中，批判性思维是学术探究的基础。在工作场所，它带来更好的问题解决和创新。在日常生活中，它帮助我们应对复杂问题，做出与价值观一致的选择。`,
    wordCount: 180,
  },
  {
    id: 'uni-u1-u2',
    title: 'Academic Writing',
    titleZh: '学术写作',
    contentEn: `Academic writing is a formal style of writing used in universities and scholarly publications. It requires precision, clarity and rigorous argumentation.

The key features of academic writing include a clear thesis statement, logical organization, evidence-based argumentation and proper citation of sources. Academic writers must avoid vague generalizations and support their claims with specific evidence.

The writing process typically involves several stages: brainstorming, outlining, drafting, revising and editing. Good academic writing rarely comes easily; it is the product of careful thinking and multiple revisions.

Proper attribution is crucial in academic writing. We must always cite the sources of our ideas and information to avoid plagiarism. This not only gives credit to original authors but also allows readers to verify and build upon our work.

Academic writing is a skill that develops over time. Through practice and feedback, students can become effective academic writers capable of contributing to scholarly discourse in their fields.`,
    contentZh: `学术写作是大学和学术出版物中使用的正式写作风格。它需要精确性、清晰度和严格的论证。

学术写作的主要特征包括明确的论题陈述、逻辑组织、基于证据的论证和适当的来源引用。学术写作者必须避免模糊的概括，用具体证据支持他们的主张。

写作过程通常包括几个阶段：头脑风暴、列提纲、草稿、修改和编辑。好的学术写作很少能轻易完成；它是认真思考和多次修改的产物。

适当的归属在学术写作中至关重要。我们必须始终引用我们想法和信息的来源，以避免抄袭。这不仅给原创作者应有的荣誉，也允许读者验证并在我们的工作基础上继续发展。

学术写作是一项随着时间推移而发展的技能。通过练习和反馈，学生可以成为有效的学术写作者，能够为各自领域的学术讨论做出贡献。`,
    wordCount: 180,
  },
  {
    id: 'uni-u1-u3',
    title: 'Cross-cultural Communication',
    titleZh: '跨文化交流',
    contentEn: `In our increasingly interconnected world, cross-cultural communication has become an essential skill. Understanding and respecting cultural differences is crucial for personal and professional success.

Culture shapes how we perceive the world, communicate with others and interpret messages. What is considered polite in one culture may be rude in another. High-context cultures rely heavily on nonverbal cues and shared understanding, while low-context cultures prefer explicit, direct communication.

Effective cross-cultural communicators develop cultural awareness and sensitivity. They learn about other cultures without stereotyping or judging. They adapt their communication style to suit different cultural contexts.

Cross-cultural communication skills are particularly important in international business, diplomacy and healthcare. Misunderstandings can lead to failed negotiations, damaged relationships or even conflict.

As global citizens, we should embrace cultural diversity as a source of strength and creativity. By learning from different cultures, we enrich our own lives and contribute to a more harmonious world.`,
    contentZh: `在我们日益互联的世界中，跨文化交流已成为一项基本技能。理解和尊重文化差异对个人和职业成功至关重要。

文化塑造我们感知世界、与他人交流和解释信息的方式。在一种文化中被视为礼貌的东西在另一种文化中可能被视为粗鲁的。高语境文化严重依赖非语言线索和共同理解，而低语境文化更喜欢明确的、直接的交流。

有效的跨文化交流者培养文化意识和敏感性。他们学习其他文化，而不进行刻板印象或评判。他们调整自己的交流风格以适应不同的文化背景。

跨文化交流技能在国际商业、外交和医疗保健中尤为重要。误解可能导致谈判失败、关系受损，甚至冲突。

作为全球公民，我们应该将文化多样性视为力量和创造力的源泉。通过学习不同文化，我们丰富自己的生活，为更和谐的世界做出贡献。`,
    wordCount: 180,
  },
  {
    id: 'uni-u1-u4',
    title: 'Digital Literacy',
    titleZh: '数字素养',
    contentEn: `Digital literacy is the ability to use, understand and evaluate digital technology and information effectively and responsibly. In the 21st century, it has become as fundamental as traditional literacy.

A digitally literate person can navigate various digital platforms, create and share content, and communicate effectively online. They understand how digital technologies work and are aware of their limitations and potential biases.

However, digital literacy also includes critical aspects. We must be able to evaluate the credibility of online information, recognize misinformation and protect our privacy and security in the digital world.

The digital divide remains a significant issue. Not everyone has equal access to digital technology and the internet. This creates inequalities in education, employment and civic participation.

As digital citizens, we must use technology responsibly and ethically. We should respect others online, protect personal data and contribute positively to digital communities. The goal is to harness the power of technology for the greater good.`,
    contentZh: `数字素养是有效和负责任地使用、理解和评估数字技术及信息的能力。在21世纪，它已成为与传统素养一样基础的东西。

具有数字素养的人可以导航各种数字平台，创建和分享内容，并有效地在线交流。他们了解数字技术如何运作，并意识到其局限性和潜在偏见。

然而，数字素养也包括批判性方面。我们必须能够评估在线信息的可信度，识别错误信息，并在数字世界中保护我们的隐私和安全。

数字鸿沟仍然是一个重要问题。并非每个人都有平等获得数字技术和互联网的机会。这在教育、就业和公民参与方面造成了不平等。

作为数字公民，我们必须负责任和合乎道德地使用技术。我们应该尊重他人在线，保护个人数据，为数字社区做出积极贡献。目标是利用技术的力量为更大的利益服务。`,
    wordCount: 180,
  },
  {
    id: 'uni-u1-u5',
    title: 'Environmental Ethics',
    titleZh: '环境伦理',
    contentEn: `Environmental ethics is the branch of philosophy that examines the moral relationship between humans and the natural environment. It asks fundamental questions about our obligations to nature and future generations.

Traditional Western ethics focused primarily on duties between humans. Environmental ethics expands this circle to include non-human beings and ecosystems. This raises challenging questions: Do trees have rights? Do ecosystems have intrinsic value?

Various ethical frameworks offer different perspectives. Anthropocentrism places human interests at the center. Biocentrism argues that all living beings have inherent worth. Deep ecology emphasizes the interconnectedness of all life and advocates for radical changes in human behavior.

Environmental ethics has practical implications for policy and individual behavior. It challenges us to consider the environmental consequences of our choices and to adopt more sustainable ways of living.

As we face the climate crisis, environmental ethics provides a moral framework for action. It reminds us that we are not owners of the earth but stewards of a precious planet that belongs to future generations as well.`,
    contentZh: `环境伦理是哲学的一个分支，研究人类与自然环境之间的道德关系。它提出了关于我们对自然和后代义务的根本问题。

传统西方伦理主要关注人与人之间的责任。环境伦理将这个圈子扩展到包括非人类生命和生态系统。这提出了具有挑战性的问题：树有权利吗？生态系统有内在价值吗？

各种伦理框架提供了不同的观点。人类中心主义将人类利益放在中心。生物中心主义认为所有生物都有内在价值。深生态学强调所有生命的相互联系，倡导人类行为的根本改变。

环境伦理对政策和个人行为有实际意义。它挑战我们考虑我们选择的环境后果，采取更可持续的生活方式。

当我们面对气候危机时，环境伦理为行动提供了道德框架。它提醒我们，我们不是地球的所有者，而是属于后代的珍贵星球的管家。`,
    wordCount: 180,
  },
  {
    id: 'uni-u1-u6',
    title: 'Artificial Intelligence and Society',
    titleZh: '人工智能与社会',
    contentEn: `Artificial Intelligence (AI) is transforming every aspect of our society. From healthcare to transportation, from education to entertainment, AI systems are reshaping how we live and work.

The benefits of AI are enormous. In medicine, AI helps diagnose diseases and discover new drugs. In business, it optimizes operations and creates new products. In daily life, virtual assistants and recommendation systems make our lives more convenient.

However, AI also raises serious concerns. Job displacement due to automation threatens economic security for millions. Algorithmic bias can perpetuate discrimination. The concentration of AI power in a few large companies raises questions about accountability and democracy.

Perhaps most profound is the question of AI consciousness. As AI systems become more sophisticated, we must consider whether they could develop something like rights or moral status.

The development of AI should be guided by human values and oversight. We must ensure that AI serves humanity rather than the other way around. The future of AI is ultimately a choice we make together as a society.`,
    contentZh: `人工智能（AI）正在改变我们社会的方方面面。从医疗到交通，从教育到娱乐，AI系统正在重塑我们的生活和工作方式。

AI的好处是巨大的。在医学领域，AI帮助诊断疾病和发现新药。在商业领域，它优化运营并创造新产品。在日常生活中，虚拟助手和推荐系统让我们的生活更方便。

然而，AI也引发了严重关切。自动化导致的失业威胁着数百万人的经济安全。算法偏见可能使歧视永久化。AI权力集中在少数大公司引发关于问责制和民主的问题。

也许最深刻的是AI意识的问题。随着AI系统变得越来越复杂，我们必须考虑它们是否可以发展出类似权利或道德地位的东西。

AI的发展应该由人类价值观和监督来指导。我们必须确保AI为人类服务，而不是反过来。AI的未来最终是我们作为一个社会共同做出的选择。`,
    wordCount: 180,
  },
  // ===== 大学英语下册 Unit 1-6 =====
  {
    id: 'uni-u2-u1',
    title: 'Media and Democracy',
    titleZh: '媒体与民主',
    contentEn: `A free and independent media is essential for democracy. It informs citizens, holds power accountable and facilitates public discourse on important issues.

The media serves several crucial functions in a democratic society. First, it provides citizens with accurate and timely information about events at home and abroad. Second, it offers a platform for diverse viewpoints and public debate. Third, it acts as a watchdog, investigating and exposing corruption, abuse of power and social injustices.

However, the media landscape is changing dramatically. The rise of social media has democratized information creation and distribution. Anyone with internet access can now publish content and reach a global audience. This has both positive and negative implications.

On the positive side, social media amplifies marginalized voices and facilitates grassroots movements. On the negative side, it can spread misinformation rapidly and create echo chambers that reinforce existing biases.

As informed citizens, we must develop media literacy skills. We must learn to evaluate sources, recognize bias and seek diverse perspectives. The health of our democracy depends on an engaged and critical citizenry.`,
    contentZh: `自由独立的媒体对民主至关重要。它告知公民，让权力承担起责任，促进对重要问题的公共讨论。

媒体在民主社会中发挥着几个至关重要的作用。首先，它向公民提供关于国内外事件的准确及时信息。其次，它为不同观点和公共辩论提供平台。第三，它充当看门狗，调查和揭露腐败、滥用权力和社会不公。

然而，媒体格局正在发生巨大变化。社交媒体的兴起使信息创建和分发民主化了。任何有互联网接入的人现在都可以发布内容并接触全球受众。这既有积极也有消极的影响。

从积极方面看，社交媒体放大了边缘化的声音，促进了草根运动。从消极方面看，它可以快速传播错误信息，创造强化现有偏见的回音室。

作为知情的公民，我们必须培养媒体素养技能。我们必须学会评估来源，识别偏见，寻求不同观点。民主的健康取决于积极参与和批判的公民。`,
    wordCount: 180,
  },
  {
    id: 'uni-u2-u2',
    title: 'Public Speaking and Persuasion',
    titleZh: '公共演讲与说服',
    contentEn: `Public speaking is one of the most important skills in professional and public life. The ability to communicate ideas clearly and persuasively can open doors and create opportunities.

Effective public speaking begins with understanding your audience. What do they already know? What are their concerns and interests? Tailoring your message to your audience is essential for engagement.

A well-structured speech typically has three parts: introduction, body and conclusion. The introduction captures attention and presents the main thesis. The body develops arguments with evidence and examples. The conclusion summarizes key points and calls for action or reflection.

Nonverbal communication is equally important. Eye contact, gestures, facial expressions and vocal variety all contribute to the impact of a speech. Confidence and authenticity help connect with the audience.

Persuasion is at the heart of public speaking. Whether advocating for a policy, selling a product or inspiring action, speakers must appeal to both logic and emotion. Understanding rhetorical devices and psychological principles can make communication more effective and ethical.`,
    contentZh: `公共演讲是职业和公共生活中最重要的技能之一。清晰和有说服力地进行沟通的能力可以打开大门，创造机会。

有效的公共演讲始于了解你的听众。他们已经知道了什么？他们的关切和兴趣是什么？根据听众调整你的信息对于吸引注意力至关重要。

结构良好的演讲通常有三个部分：引言、正文和结论。引言吸引注意力，提出主要论题。正文用证据和例子展开论证。结论总结要点，呼吁行动或反思。

非语言交流同样重要。眼神交流、手势、面部表情和声音变化都有助于演讲的效果。自信和真诚有助于与听众建立联系。

说服是公共演讲的核心。无论是倡导一项政策，推销产品还是激励行动，演讲者必须同时诉诸逻辑和情感。了解修辞手法和心理学原理可以使沟通更有效和合乎道德。`,
    wordCount: 180,
  },
  {
    id: 'uni-u2-u3',
    title: 'Leadership and Teamwork',
    titleZh: '领导力与团队合作',
    contentEn: `Leadership and teamwork are essential skills in the modern workplace. Whether in business, government or civil society, the ability to work effectively with others is crucial for success.

Leadership is not just about authority or position. True leadership is about inspiring others, building trust and creating a shared vision. Effective leaders listen to their team members, acknowledge their contributions and empower them to grow.

Different situations require different leadership styles. Autocratic leadership may be appropriate in crises requiring quick decisions. Democratic leadership fosters participation and innovation. Servant leadership prioritizes the needs of team members.

Teamwork complements leadership. No individual can achieve great things alone. Effective teams leverage diverse skills and perspectives, communicate openly and support each other.

Building successful teams requires attention to group dynamics. Trust must be established. Conflicts must be resolved constructively. Clear roles and responsibilities prevent confusion. Regular reflection helps the team improve continuously.`,
    contentZh: `领导力和团队合作是现代工作场所的基本技能。无论是在商业、政府还是公民社会，与他人有效合作的能力对成功至关重要。

领导力不仅仅是权威或职位。真正的领导力是激励他人、建立信任和创造共同愿景。有效的领导者倾听团队成员的意见，承认他们的贡献，赋权他们成长。

不同情况需要不同的领导风格。专制型领导在需要快速决策的危机中可能适当。民主型领导促进参与和创新。仆人型领导优先考虑团队成员的需求。

团队合作补充领导力。没有人能独自成就大事。有效的团队利用多样化的技能和观点，公开沟通，相互支持。

建立成功的团队需要关注群体动态。必须建立信任。冲突必须建设性地解决。明确的角色和责任防止混乱。定期反思帮助团队持续改进。`,
    wordCount: 180,
  },
  {
    id: 'uni-u2-u4',
    title: 'Philosophy of Happiness',
    titleZh: '幸福的哲学',
    contentEn: `What is happiness? This simple question has occupied philosophers for millennia. Understanding the nature of happiness is essential for living a good life.

Hedonistic theories define happiness as pleasure and the absence of pain. According to this view, happiness is achieved by maximizing pleasure and minimizing suffering. However, this view has been criticized for being too superficial.

Eudaimonic theories, associated with Aristotle, define happiness in terms of flourishing and living virtuously. True happiness, according to this view, comes from developing our capabilities and living in accordance with our values.

Modern positive psychology research has identified several factors that contribute to well-being: positive relationships, engagement in meaningful activities, a sense of accomplishment, and physical health.

Perhaps the most important insight is that happiness is not a destination but a journey. It is found not in the pursuit of pleasure but in the pursuit of a meaningful life. As the poet William Wordsworth wrote, "Getting and spending, we lay waste our powers; Little we see in Nature that is ours."`,
    contentZh: `什么是幸福？这个简单的问题困扰了哲学家数千年。了解幸福的本质对于过美好生活至关重要。

享乐主义理论将幸福定义为快乐和没有痛苦。根据这一观点，幸福是通过最大化快乐和最小化痛苦来实现的。然而，这一观点因过于肤浅而受到批评。

与亚里士多德相关的幸福论将幸福定义为繁荣和美德生活。根据这一观点，真正的幸福来自于发展我们的能力，按照我们的价值观生活。

现代积极心理学研究确定了有助于幸福的几个因素：积极的关系、参与有意义的活动、成就感以及身体健康。

也许最重要的见解是，幸福不是目的地，而是一段旅程。它不是在追求快乐中发现的，而是在追求有意义的生活中发现的。正如诗人威廉·华兹华斯所写："获取与花费，我们浪费了我们的力量；在自然中我们几乎看不到属于我们自己的东西。"`,
    wordCount: 180,
  },
  {
    id: 'uni-u2-u5',
    title: 'Global Health',
    titleZh: '全球健康',
    contentEn: `Global health refers to health problems that transcend national boundaries and require collaboration for their solution. In an interconnected world, health challenges in one country can quickly become challenges everywhere.

Infectious diseases do not respect borders. COVID-19 demonstrated how a virus can spread rapidly around the world, causing devastation everywhere. Fighting such pandemics requires international cooperation in surveillance, vaccine development and distribution.

Non-communicable diseases like heart disease, cancer and diabetes are also global challenges. These diseases are linked to lifestyle factors and are spreading as countries adopt Western diets and sedentary behaviors.

Global health disparities are staggering. People in low-income countries have much shorter life expectancy and higher child mortality rates. They lack access to basic healthcare, essential medicines and trained health workers.

Addressing global health challenges requires addressing their root causes, including poverty, inequality and climate change. It requires building stronger health systems and ensuring equitable access to healthcare. Global solidarity is not just a moral imperative; it is a practical necessity.`,
    contentZh: `全球健康指的是超越国界、需要合作才能解决的健康问题。在一个互联的世界中，一个国家的健康挑战可以迅速成为各地的挑战。

传染病不分国界。COVID-19证明了病毒如何迅速传播到世界各地，在各地造成破坏。应对此类大流行病需要在监测、疫苗开发和分发方面进行国际合作。

心脏病、癌症和糖尿病等非传染性疾病也是全球挑战。这些疾病与生活方式因素相关，随着各国采用西方饮食和久坐行为而蔓延。

全球健康差异令人震惊。低收入国家的人均预期寿命短得多，儿童死亡率更高。他们缺乏基本医疗保健、基本药物和训练有素的卫生工作者。

应对全球健康挑战需要解决其根本原因，包括贫困、不平等和气候变化。它需要建立更强的卫生系统，确保公平获得医疗保健。全球团结不仅是道德要求，也是实际必要性。`,
    wordCount: 180,
  },
  {
    id: 'uni-u2-u6',
    title: 'Sustainable Development',
    titleZh: '可持续发展',
    contentEn: `Sustainable development meets the needs of the present without compromising the ability of future generations to meet their own needs. It is the guiding principle for addressing the great challenges of our time.

The concept of sustainable development rests on three pillars: economic growth, social inclusion and environmental protection. These three dimensions are interconnected and mutually reinforcing.

Economic growth is necessary for reducing poverty and improving living standards. However, growth must be inclusive, benefiting all segments of society. Social inclusion ensures that everyone has access to opportunities and resources.

Environmental protection is essential for safeguarding the planet that sustains us. Climate change, biodiversity loss and pollution threaten not only our quality of life but the very survival of human civilization.

Achieving sustainable development requires transformation in how we produce and consume. It requires transitioning to clean energy, adopting circular economy principles and rethinking our relationship with nature. The Sustainable Development Goals provide a roadmap for this transformation.`,
    contentZh: `可持续发展满足当前需求而不损害后代满足自身需求的能力。它是应对我们这个时代重大挑战的指导原则。

可持续发展的概念建立在三个支柱上：经济增长、社会包容和环境保护。这三个维度相互关联、相互强化。

经济增长对于减少贫困和提高生活水平是必要的。然而，增长必须是包容性的，使社会各阶层都能受益。社会包容确保每个人都能获得机会和资源。

环境保护对于保护维持我们的星球至关重要。气候变化、生物多样性丧失和污染不仅威胁我们的生活质量，而且威胁人类文明的生存。

实现可持续发展需要在我们的生产和消费方式进行转变。它需要转向清洁能源，采用循环经济原则，重新思考我们与自然的关系。可持续发展目标为这一转型提供了路线图。`,
    wordCount: 180,
  },
  // ===== 大学英语扩展单元 (Extended University Units) =====
  {
    id: 'uni-u3-u1',
    title: 'Neuroscience and Consciousness',
    titleZh: '神经科学与意识',
    contentEn: `Consciousness remains one of the greatest mysteries in science and philosophy. Despite centuries of investigation, we still do not fully understand how subjective experience arises from physical processes in the brain.

Neuroscience has made remarkable progress in mapping brain structures and functions. We can observe which brain regions are active during different mental processes through techniques like fMRI and PET scans. However, correlating brain activity with conscious experience remains challenging.

The hard problem of consciousness, as philosopher David Chalmers termed it, asks why and how physical processes give rise to subjective phenomenal experience. Why does seeing red feel a certain way? Why is there something it is like to be us?

Various theories attempt to explain consciousness. Global workspace theory suggests that consciousness arises when information becomes widely available across brain networks. Integrated information theory proposes that consciousness corresponds to integrated information in a system.

As AI systems become more sophisticated, questions about machine consciousness arise. Could sufficiently complex computational systems develop something like subjective experience? This question has profound ethical implications.

Understanding consciousness is not merely an academic exercise. It touches on fundamental questions about personal identity, free will and the nature of reality itself.`,
    contentZh: `意识仍然是科学和哲学中最大的谜团之一。尽管经过数个世纪的探索，我们仍然不完全理解主观体验如何从大脑的物理过程中产生。

神经科学在绘制大脑结构和功能图方面取得了显著进展。我们可以通过 fMRI 和 PET 扫描等技术观察不同心理过程期间哪些大脑区域活跃。然而，将大脑活动与意识体验相关联仍然具有挑战性。

哲学家大卫·查尔默斯称之为"意识的难题"，问的是为什么以及如何产生物理过程导致主观现象体验。为什么看红色会有特定的感觉？为什么成为我们会有某种感觉？

各种理论试图解释意识。全局工作空间理论表明，当信息在大脑网络中广泛可获得时就会产生意识。整合信息理论认为，意识对应于系统中的整合信息。

随着人工智能系统变得越来越复杂，关于机器意识的问题出现了。足够复杂的计算系统是否可能发展出类似主观体验的东西？这个问题具有深刻的伦理含义。

理解意识不仅仅是学术活动。它涉及关于个人身份、自由意志和现实本质的基本问题。`,
    wordCount: 180,
  },
  {
    id: 'uni-u3-u2',
    title: 'Climate Change Policy',
    titleZh: '气候变化政策',
    contentEn: `Climate change represents an existential threat to human civilization and ecosystems worldwide. Addressing it requires unprecedented global cooperation and transformative policy changes.

The Paris Agreement, adopted in 2015, marked a historic milestone. Nearly all nations committed to limiting global warming to well below 2 degrees Celsius and pursuing efforts to limit warming to 1.5 degrees. However, current national commitments are insufficient to achieve these goals.

Climate policy operates across multiple domains. Carbon pricing mechanisms like carbon taxes and emissions trading systems create economic incentives for reducing emissions. Regulations on industry, transportation and buildings establish direct requirements.

International climate negotiations reveal tensions between developed and developing nations. Developed countries, having contributed most to historical emissions, bear moral responsibility to lead mitigation efforts. Developing countries seek space for sustainable development.

Adaptation policies help communities cope with climate impacts already underway. These include infrastructure improvements, disaster preparedness and agricultural adjustments. Vulnerable populations require special protection.

The transition to a low-carbon economy will reshape industries, create new jobs and require massive investment. Managing this transition equitably is both a policy challenge and a moral imperative.`,
    contentZh: `气候变化对全球人类文明和生态系统构成生存威胁。应对它需要前所未有的全球合作和变革性政策变化。

2015 年通过的《巴黎协定》是一个历史性里程碑。几乎所有国家都承诺将全球变暖控制在远低于 2 摄氏度的水平，并努力将升温限制在 1.5 度以内。然而，当前的国家承诺不足以实现这些目标。

气候政策在多个领域运作。碳定价机制如碳税和排放交易系统为减少排放创造了经济激励。对工业、交通和建筑物的监管建立了直接要求。

国际气候谈判揭示了发达和发展中国家之间的紧张关系。发达国家对历史排放贡献最大，在道义上有责任领导缓解努力。发展中国家寻求可持续发展空间。

适应政策帮助社区应对已经开始的气候影响。这些包括基础设施改进、灾害备灾和农业调整。弱势群体需要特别保护。

向低碳经济转型将重塑行业、创造新就业机会并需要大量投资。公平地管理这一转型既是政策挑战，也是道德要求。`,
    wordCount: 180,
  },
  {
    id: 'uni-u3-u3',
    title: 'Bioethics',
    titleZh: '生物伦理学',
    contentEn: `Bioethics examines moral issues arising from biological and medical advances. As technology gives us unprecedented power over life itself, ethical frameworks become essential for guiding responsible innovation.

Gene editing technologies like CRISPR offer hope for treating genetic diseases. However, the possibility of editing human embryos raises profound questions about enhancement, consent and the integrity of the human genome.

Organ transplantation saves millions of lives but creates ethical dilemmas around allocation. Who should receive a scarce organ? How should priority be determined? What role should age, lifestyle or social worth play?

Human enhancement technologies blur the line between therapy and enhancement. Should we use technology to improve human capabilities beyond normal functioning? What are the implications for equality and human dignity?

Animal research remains necessary for medical progress but conflicts with animal welfare concerns. Finding ethical balance requires careful consideration of alternatives, refined methods and the minimization of suffering.

Bioethics also grapples with end-of-life issues, including physician-assisted dying, palliative care and the definition of death itself. These questions become more complex as medical technology can sustain biological functions indefinitely.`,
    contentZh: `生物伦理学研究来自生物和医学进步的伦理问题。随着技术赋予我们对生命本身前所未有的权力，伦理框架对于指导负责任的创新变得至关重要。

像 CRISPR 这样的基因编辑技术为治疗遗传疾病带来了希望。然而，编辑人类胚胎的可能性引发了关于增强、知情同意和人类基因组完整性的深刻问题。

器官移植挽救了数百万人的生命，但造成了关于分配的伦理困境。谁应该接受稀缺的器官？优先权应该如何决定？年龄、生活方式或社会价值应该扮演什么角色？

人体增强技术模糊了治疗和增强之间的界限。我们应该使用技术将人类能力提高到正常功能以上吗？这对平等和人类尊严有什么影响？

动物研究对医学进步仍然必要，但与动物福利关切相冲突。找到伦理平衡需要仔细考虑替代方案、改进方法和尽量减少痛苦。

生物伦理学还努力应对临终问题，包括医师协助自杀、安宁疗护和死亡本身的定义。随着医疗技术可以无限期地维持生物功能，这些问题变得更加复杂。`,
    wordCount: 180,
  },
  {
    id: 'uni-u3-u4',
    title: 'International Relations',
    titleZh: '国际关系',
    contentEn: `International relations shape the global landscape in which nations interact, cooperate and compete. Understanding IR theory and practice is essential for navigating our interconnected world.

Realism, one of the oldest IR theories, emphasizes state sovereignty, power politics and the anarchic nature of the international system. States must rely on self-help and military strength for security.

Liberalism focuses on international institutions, economic interdependence and international law as means of fostering cooperation. Institutions like the United Nations provide forums for dialogue and collective action.

Constructivism examines how ideas and norms shape international politics. What states believe about identity, legitimacy and appropriate behavior influences their actions in profound ways.

Emerging powers like China and India are reshaping the international order. The rules-based international system faces challenges from nationalism, great power competition and regional conflicts.

Global challenges like climate change, pandemics and economic instability require international cooperation. Yet achieving cooperation remains difficult given divergent national interests.

For citizens of an interconnected world, understanding international relations is not merely academic. It informs our choices as voters, consumers and participants in global civil society.`,
    contentZh: `国际关系塑造了国家互动、合作和竞争的国际格局。理解国际关系理论和实践对于在我们互联的世界中前行至关重要。

现实主义是最古老的国际关系理论之一，强调国家主权、权力政治和国际体系的无政府性质。国家必须依靠自助和军事力量来获取安全。

自由主义关注国际机构、经济相互依存和国际法作为促进合作的手段。像联合国这样的机构为对话和集体行动提供了论坛。

建构主义研究思想和规范如何塑造国际政治。各国对身份、合法性和适当行为的看法以深刻的方式影响其行动。

中国和印度等新兴大国正在重塑国际秩序。以规则为基础的国际体系面临民族主义、大国竞争和地区冲突的挑战。

气候变化、流行病和经济不稳定等全球挑战需要国际合作。然而，鉴于不同的国家利益，实现合作仍然困难。

对于互联世界的公民来说，理解国际关系不仅仅是学术问题。它影响着我们作为选民、消费者和全球公民参与者的选择。`,
    wordCount: 180,
  },
  {
    id: 'uni-u3-u5',
    title: 'Data Science and Society',
    titleZh: '数据科学与社会',
    contentEn: `Data science has emerged as a transformative discipline, extracting insights from vast quantities of information to inform decision-making across fields from business to healthcare to governance.

The proliferation of data raises profound questions about privacy, surveillance and the nature of knowledge itself. When algorithms can predict our behavior, what does it mean to be an autonomous individual?

Machine learning, a cornerstone of modern data science, enables computers to learn from data without explicit programming. This has led to remarkable achievements in image recognition, natural language processing and strategic games.

However, machine learning systems can perpetuate and amplify existing biases. When trained on historical data that reflects societal inequities, algorithms may produce discriminatory outcomes in hiring, lending and criminal justice.

The concept of algorithmic accountability has gained prominence. Who is responsible when an algorithm makes a mistake that harms someone? How do we ensure fairness and transparency in automated decision-making?

Data literacy has become essential for informed citizenship. Understanding data collection, analysis and presentation helps individuals evaluate claims and participate in data-driven democratic discourse.`,
    contentZh: `数据科学已成为一门变革性学科，从海量信息中提取洞察，为从商业到医疗再到治理等各个领域的决策提供信息。

数据的泛滥引发了关于隐私、监控和知识本身性质的深刻问题。当算法可以预测我们的行为时，作为自主个体意味着什么？

机器学习是现代数据科学的基石，使计算机能够从数据中学习而无需明确编程。这导致了图像识别、自然语言处理和战略游戏领域的显著成就。

然而，机器学习系统可以延续和放大现有偏见。当在反映社会不平等的历史数据上进行训练时，算法可能在招聘、贷款和刑事司法方面产生歧视性结果。

算法问责的概念已获得突出关注。当算法犯下伤害某人的错误时，谁应该负责？我们如何确保自动化决策中的公平性和透明度？

数据素养已成为知情公民的必备条件。理解数据收集、分析和展示帮助个人评估主张并参与数据驱动的民主讨论。`,
    wordCount: 180,
  },
  {
    id: 'uni-u3-u6',
    title: 'Philosophy of Mind',
    titleZh: '心灵哲学',
    contentEn: `Philosophy of mind investigates the nature of mental phenomena and their relationship to the physical world. It addresses questions that lie at the heart of our understanding of ourselves.

The mind-body problem is the central issue. How can physical processes in the brain give rise to subjective conscious experience? This puzzle has puzzled philosophers for centuries and remains unresolved.

Materialism or physicalism holds that the mind is identical to or reducible to the brain. If this view is correct, mental states are simply brain states. However, it struggles to explain how subjective experience fits into a purely physical world.

Dualism proposes that mind and body are fundamentally different substances. René Descartes famously argued that the mind is a non-physical thinking thing distinct from the body. Critics point out that dualism faces difficulties explaining causal interaction between mind and body.

Alternative views like functionalism suggest that mental states are defined by their functional roles rather than their physical implementation. This allows that mental states could in principle be realized by non-biological systems.

As our understanding of the brain advances and AI systems become more sophisticated, philosophy of mind becomes increasingly relevant. Questions about machine consciousness and the limits of artificial intelligence demand philosophical analysis.`,
    contentZh: `心灵哲学研究精神现象的本质及其与物理世界的关系。它解决了我们理解自身核心的问题。

身心问题是核心问题。大脑中的物理过程如何产生主观意识体验？这个谜题困扰了哲学家几个世纪，至今仍未解决。

唯物主义或物理主义认为心灵与大脑相同或可还原为大脑。如果这个观点正确，精神状态就是大脑状态。然而，它难以解释主观体验如何适应纯物理世界。

二元论提出心灵和身体是根本不同的物质。勒内·笛卡尔著名地论证心灵是一种不同于身体、非物理的思维实体。批评者指出二元论在解释心灵与身体之间的因果相互作用方面面临困难。

像功能主义这样的替代观点表明，精神状态是由其功能角色定义的，而不是由其物理实现定义的。这允许精神状态原则上可以由非生物系统实现。

随着我们对大脑的理解进步和人工智能系统变得更加复杂，心灵哲学变得越来越相关。关于机器意识极限和人工智能限制的问题需要哲学分析。`,
    wordCount: 180,
  },
  {
    id: 'uni-u4-u1',
    title: 'Urban Planning and Design',
    titleZh: '城市规划与设计',
    contentEn: `Urban planning shapes the physical and social environments in which billions of people live, work and play. It involves the design, regulation and management of urban spaces.

Good urban planning considers multiple factors: transportation, housing, economic development, environmental sustainability and quality of life. Integrated approaches that balance these elements create livable, vibrant cities.

The history of urban planning reveals both successes and failures. Garden cities, skyscrapers and transit-oriented development have all influenced how cities grow and function. Failed experiments like poorly designed housing projects offer lessons about what to avoid.

Modern urban design increasingly emphasizes sustainability. Green infrastructure, walkability and carbon-neutral development are essential for cities to address climate change and improve resident well-being.

Public participation in planning processes ensures that urban development serves community needs. When residents are involved in shaping their neighborhoods, outcomes tend to be more equitable and effective.

The future of cities depends on innovative planning approaches that can accommodate population growth while preserving environmental quality and social cohesion.`,
    contentZh: `城市规划塑造了数十亿人生活、工作和娱乐的物质和社会环境。它涉及城市空间的设计、规制和管理。

良好的城市规划考虑多种因素：交通、住房、经济发展、环境保护可持续性和生活质量。平衡这些要素的综合方法创造了宜居、充满活力的城市。

城市规划的历史揭示了成功和失败。花园城市、摩天大楼和交通导向开发都影响了城市的增长和运作方式。像设计不当的住房项目这样的失败实验提供了关于避免什么的教训。

现代城市设计越来越强调可持续性。绿色基础设施、步行性和碳中和开发对于城市应对气候变化和改善居民福祉至关重要。

公众参与规划过程确保城市发展服务于社区需求。当居民参与塑造他们的社区时，结果往往更公平、更有效。

城市的未来取决于创新的规划方法，这些方法可以容纳人口增长，同时保护环境质量和社会凝聚力。`,
    wordCount: 180,
  },
  {
    id: 'uni-u4-u2',
    title: 'Comparative Literature',
    titleZh: '比较文学',
    contentEn: `Comparative literature transcends national and linguistic boundaries to study literature across cultures. It seeks to understand how literary works interact, influence and reflect the societies that produce them.

By comparing themes, motifs and narrative structures across traditions, scholars discover both universal human concerns and culturally specific expressions. Love, death, identity and justice appear everywhere, yet manifest differently.

Translation plays a crucial role in comparative literature. It enables access to works that would otherwise remain inaccessible, but it also raises questions about fidelity, interpretation and cultural transfer.

World literature, as a field, examines how literary works circulate globally and are transformed by new contexts. Goethe's concept of Weltliteratur envisioned a cosmopolitan exchange of literary ideas.

Comparative approaches reveal how colonialism, globalization and cultural exchange have shaped literary traditions. Non-Western literatures challenge Eurocentric perspectives and expand our understanding of what literature can be.

In an era of globalization, comparative literacy fosters cross-cultural understanding. Reading across boundaries helps us appreciate difference while recognizing our shared humanity.`,
    contentZh: `比较文学超越国家和语言界限，研究跨文化的文学。它试图理解文学作品如何相互作用、影响和反映产生它们的社会。

通过比较不同传统的 themes、motifs 和叙事结构，学者发现了普遍的人类关切和文化特定表达。爱情、死亡、身份和正义无处不在，但又以不同方式表现。

翻译在比较文学中起着至关重要的作用。它使原本无法接触的作品得以访问，但也引发了关于忠实、解释和文化转移的问题。

世界文学作为一个领域，研究文学作品如何在全球范围内循环并在新的语境中转变。歌德的世界文学概念设想了一种文学思想的全球性交流。

比较方法揭示了殖民主义、全球化和文化交流如何塑造文学传统。非西方文学挑战欧洲中心主义视角，扩展了我们对文学可能是什么的理解。

在全球化时代，比较素养促进跨文化理解。跨越边界的阅读帮助我们欣赏差异，同时认识到我们共同的人性。`,
    wordCount: 180,
  },
  {
    id: 'uni-u4-u3',
    title: 'Cybersecurity',
    titleZh: '网络安全',
    contentEn: `Cybersecurity has become a critical concern in our interconnected digital world. Threats range from individual identity theft to attacks on critical infrastructure that can affect millions.

Cyberattacks take many forms. Malware, ransomware, phishing and denial-of-service attacks are among the tools used by cybercriminals and state actors. The motivations include financial gain, political objectives and strategic advantage.

The security of digital systems depends on multiple factors: strong encryption, secure protocols, regular updates and user awareness. However, the complexity of modern systems creates vulnerabilities that attackers can exploit.

State-sponsored cyber operations have become a major dimension of international conflict. Cyber espionage, infrastructure attacks and information warfare raise novel questions about sovereignty, deterrence and international law.

Individual users bear responsibility for their own cybersecurity through practices like using strong passwords, enabling two-factor authentication and being cautious of suspicious messages.

As more of daily life moves online, cybersecurity becomes inseparable from personal safety and national security. Building a secure digital future requires technological innovation, policy frameworks and educated users.`,
    contentZh: `网络安全在我们互联的数字世界已成为关键关切。威胁范围从个人身份盗窃到可能影响数百万人的关键基础设施攻击。

网络攻击采取多种形式。恶意软件、勒索软件、网络钓鱼和拒绝服务攻击是网络犯罪分子和国家行为者使用的工具。动机包括经济利益、政治目标和战略优势。

数字系统的安全取决于多个因素：强大的加密、安全协议、定期更新和用户意识。然而，现代系统的复杂性创造了攻击者可以利用的漏洞。

国家支持的网络行动已成为国际冲突的主要方面。网络间谍活动、基础设施攻击和信息战引发了关于主权、威慑和国际法的新问题。

个人用户通过使用强密码、启用双因素身份验证和对可疑消息保持警惕等做法对自己的网络安全负责。

随着日常生活越来越多地转移到网上，网络安全变得与个人安全和国家安全密不可分。建设安全的数字未来需要技术创新、政策框架和教育良好的用户。`,
    wordCount: 180,
  },
  {
    id: 'uni-u4-u4',
    title: 'Social Psychology',
    titleZh: '社会心理学',
    contentEn: `Social psychology examines how individuals think, feel and behave in social contexts. It explores the powerful influences that social environments have on human psychology.

Attitude formation and change are central topics. Persuasion research reveals how messages, sources and channels interact to influence what we believe and do. Understanding these processes helps us become more critical consumers of information.

Group dynamics reveal how the presence of others affects individual behavior. Social facilitation improves performance on simple tasks but can impair complex ones. Deindividuation can lead people to act in ways they would not alone.

Conformity, compliance and obedience demonstrate the power of social influence. Asch's line experiments and Milgram's obedience studies revealed disturbing capacities for social pressure to override personal ethics.

Prejudice and discrimination remain persistent social problems. Social psychological research on stereotypes, implicit bias and intergroup relations informs interventions aimed at promoting equality.

Social psychology provides insights relevant to addressing pressing social issues, from climate change to health behaviors to political polarization. Its findings remind us that we are profoundly social beings shaped by the contexts in which we live.`,
    contentZh: `社会心理学研究个人在社会环境中的思考、感受和行为。它探索社会环境对人类心理的强大影响。

态度的形成和改变是核心主题。说服研究揭示了信息、来源和渠道如何相互作用来影响我们的信仰和行为。理解这些过程帮助我们成为更具批判性的信息消费者。

群体动力学揭示了他人的存在如何影响个人行为。社会促进改善了简单任务的绩效，但可能损害复杂任务的表现。去个体化可能导致人们以他们独自一人时不会采取的方式行动。

从众、顺从和服从展示了社会影响的强大力量。阿希的线条实验和米尔格拉姆的服从研究揭示了社会压力压倒个人伦理的令人不安的能力。

偏见和歧视仍然是持久的社会问题。社会心理学对刻板印象、隐性偏见和群体间关系的研究为旨在促进平等的干预措施提供了信息。

社会心理学提供了与解决紧迫社会问题相关的见解，从气候变化到健康行为再到政治极化。其发现提醒我们，我们是深受我们所生活的环境塑造的深刻社会存在。`,
    wordCount: 180,
  },
];

// 辅助函数
export function getCourseById(id: string): Course | undefined {
  return courses.find(c => c.id === id);
}

export function getUnitById(courseId: string, unitId: string): CourseUnit | undefined {
  const course = getCourseById(courseId);
  return course?.units.find(u => u.id === unitId);
}

// 创建课程数据
export const courses: Course[] = [
  {
    id: 'ele-course-1',
    title: 'PEP Primary English',
    titleZh: '人教版小学英语',
    level: 'elementary',
    grade: 'Grade 3-6',
    publisher: "People's Education Press",
    coverColor: 'from-green-400 to-emerald-600',
    description: '人教版PEP小学英语教材（三年级起点），3-6年级共24个单元，涵盖日常生活、校园、家庭、自然等主题',
    units: elementaryUnits,
  },
  {
    id: 'jun-course-1',
    title: "Go for It!",
    titleZh: '人教版初中英语',
    level: 'junior',
    grade: 'Grade 7-8',
    publisher: "People's Education Press",
    coverColor: 'from-blue-400 to-indigo-600',
    description: '人教版Go for It!初中英语教材，七年级共12个单元，涵盖交友、家庭、学校生活、饮食、文化等主题',
    units: juniorUnits,
  },
  {
    id: 'sen-course-1',
    title: 'Senior High School English',
    titleZh: '人教版高中英语',
    level: 'senior',
    grade: 'Grade 10-11',
    publisher: "People's Education Press",
    coverColor: 'from-purple-400 to-violet-600',
    description: '人教版高中英语必修教材，必修1-3共12个单元，涵盖青春、运动、文化遗产、科技、环境、社会等主题',
    units: seniorUnits,
  },
  {
    id: 'uni-course-1',
    title: 'College English',
    titleZh: '人教版大学英语',
    level: 'university',
    grade: 'College',
    publisher: "People's Education Press",
    coverColor: 'from-amber-400 to-orange-600',
    description: '人教版大学英语综合教程，上下册共12个单元，涵盖批判性思维、学术写作、跨文化交流、AI与社会、可持续发展等主题',
    units: universityUnits,
  },
  // ===== Expanded Courses =====
  {
    id: 'ele-extra-1',
    title: 'Elementary English Extra',
    titleZh: '小学英语拓展',
    level: 'elementary',
    grade: 'Grade 3-6',
    publisher: 'LinguaRead',
    coverColor: 'from-green-300 to-teal-500',
    description: '小学英语拓展课程，涵盖更多日常场景和趣味话题',
    units: elementaryExtraUnits,
  },
  {
    id: 'jun-extra-1',
    title: 'Junior English Extra',
    titleZh: '初中英语拓展',
    level: 'junior',
    grade: 'Grade 7-9',
    publisher: 'LinguaRead',
    coverColor: 'from-blue-300 to-cyan-500',
    description: '初中英语拓展课程，深入学习语法和交际表达',
    units: juniorExtraUnits,
  },
  {
    id: 'sen-extra-1',
    title: 'Senior English Extra',
    titleZh: '高中英语拓展',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-purple-300 to-pink-500',
    description: '高中英语拓展课程，提升学术阅读和写作能力',
    units: seniorExtraUnits,
  },
  {
    id: 'uni-extra-1',
    title: 'University English Extra',
    titleZh: '大学英语拓展',
    level: 'university',
    grade: 'College',
    publisher: 'LinguaRead',
    coverColor: 'from-amber-300 to-yellow-500',
    description: '大学英语拓展课程，培养批判性思维和学术写作',
    units: universityExtraUnits,
  },
  // AI and Technology
  {
    id: 'ai-fluency-1',
    title: 'AI Fluency',
    titleZh: 'AI英语应用',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-indigo-400 to-purple-600',
    description: 'AI时代英语应用课程，学习人工智能相关词汇和话题',
    units: aiFluencyUnits,
  },
  {
    id: 'tech-english-1',
    title: 'Tech English',
    titleZh: '科技英语',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-cyan-400 to-blue-600',
    description: '科技英语课程，学习科技领域专业词汇和表达',
    units: techEnglishUnits,
  },
  {
    id: 'tech-frontiers-1',
    title: 'Tech Frontiers',
    titleZh: '科技前沿',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-blue-500 to-indigo-700',
    description: '科技前沿英语，探索最新科技发展和创新',
    units: techFrontiersUnits,
  },
  {
    id: 'digital-economy-1',
    title: 'Digital Economy',
    titleZh: '数字经济',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-emerald-400 to-teal-600',
    description: '数字经济英语课程，学习数字经济相关概念和讨论',
    units: digitalEconomyUnits,
  },
  // Business and Professional
  {
    id: 'business-english-1',
    title: 'Business English',
    titleZh: '商务英语',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-slate-400 to-gray-600',
    description: '商务英语课程，学习职场沟通和商务场景表达',
    units: businessEnglishUnits,
  },
  {
    id: 'business-negotiation-1',
    title: 'Business Negotiation',
    titleZh: '商务谈判',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-gray-500 to-slate-700',
    description: '商务谈判英语，掌握谈判技巧和专业表达',
    units: businessNegotiationUnits,
  },
  {
    id: 'negotiation-english-1',
    title: 'Negotiation English',
    titleZh: '谈判英语',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-zinc-400 to-neutral-600',
    description: '谈判英语专项训练，提升协商和沟通能力',
    units: negotiationEnglishUnits,
  },
  {
    id: 'cross-cultural-business-1',
    title: 'Cross-Cultural Business',
    titleZh: '跨文化商务',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-stone-400 to-amber-600',
    description: '跨文化商务英语，理解不同文化背景下的商业沟通',
    units: crossCulturalBusinessUnits,
  },
  // Communication Skills
  {
    id: 'conversation-mastery-1',
    title: 'Conversation Mastery',
    titleZh: '会话精通',
    level: 'junior',
    grade: 'Grade 7-9',
    publisher: 'LinguaRead',
    coverColor: 'from-orange-400 to-red-500',
    description: '会话精通课程，提升日常英语对话流利度',
    units: conversationMasteryUnits,
  },
  {
    id: 'oral-english-mastery-1',
    title: 'Oral English Mastery',
    titleZh: '口语精通',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-red-400 to-rose-600',
    description: '口语精通课程，掌握地道英语口语表达',
    units: oralEnglishMasteryUnits,
  },
  {
    id: 'public-speaking-advanced-1',
    title: 'Public Speaking Advanced',
    titleZh: '高级公共演讲',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-violet-400 to-purple-600',
    description: '高级公共演讲英语，提升演讲技巧和说服力',
    units: publicSpeakingAdvancedUnits,
  },
  {
    id: 'pronunciation-pro-1',
    title: 'Pronunciation Pro',
    titleZh: '发音进阶',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-pink-400 to-fuchsia-600',
    description: '发音进阶课程，纠正发音习惯，提升口语清晰度',
    units: pronunciationProUnits,
  },
  // Academic and Writing
  {
    id: 'academic-vocabulary-1',
    title: 'Academic Vocabulary',
    titleZh: '学术词汇',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-indigo-300 to-blue-500',
    description: '学术词汇课程，掌握学术英语核心词汇',
    units: academicVocabularyUnits,
  },
  {
    id: 'academic-writing-1',
    title: 'Academic Writing',
    titleZh: '学术写作',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-blue-300 to-indigo-500',
    description: '学术写作课程，学习英文学术论文写作规范',
    units: academicWritingUnits,
  },
  {
    id: 'advanced-academic-english-1',
    title: 'Advanced Academic English',
    titleZh: '高级学术英语',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-cyan-300 to-blue-500',
    description: '高级学术英语课程，提升学术阅读和写作能力',
    units: advancedAcademicEnglishUnits,
  },
  {
    id: 'writing-master-1',
    title: 'Writing Master',
    titleZh: '写作大师',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-teal-300 to-emerald-500',
    description: '写作大师课程，掌握各种文体的英语写作技巧',
    units: writingMasterUnits,
  },
  {
    id: 'creative-writing-workshop-1',
    title: 'Creative Writing Workshop',
    titleZh: '创意写作工作坊',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-amber-300 to-orange-500',
    description: '创意写作工作坊，培养英语创意写作能力',
    units: creativeWritingWorkshopUnits,
  },
  {
    id: 'thesis-writing-1',
    title: 'Thesis Writing',
    titleZh: '论文写作',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-lime-300 to-green-500',
    description: '论文写作课程，学习英文学术论文写作方法',
    units: thesisWritingUnits,
  },
  // Culture and Literature
  {
    id: 'cross-cultural-1',
    title: 'Cross-Cultural Communication',
    titleZh: '跨文化交际',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-rose-400 to-pink-600',
    description: '跨文化交际课程，了解不同文化背景下的沟通方式',
    units: crossCulturalUnits,
  },
  {
    id: 'cultural-fluency-1',
    title: 'Cultural Fluency',
    titleZh: '文化流利度',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-fuchsia-400 to-purple-600',
    description: '文化流利度课程，深入理解英语国家文化',
    units: culturalFluencyUnits,
  },
  {
    id: 'literary-appreciation-1',
    title: 'Literary Appreciation',
    titleZh: '文学鉴赏',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-violet-300 to-indigo-500',
    description: '文学鉴赏课程，学习英美文学作品的阅读和理解',
    units: literaryAppreciationUnits,
  },
  {
    id: 'humanities-classics-1',
    title: 'Humanities Classics',
    titleZh: '人文经典',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-purple-300 to-violet-500',
    description: '人文经典课程，学习西方人文经典著作',
    units: humanitiesClassicsUnits,
  },
  {
    id: 'news-literacy-1',
    title: 'News Literacy',
    titleZh: '新闻素养',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-sky-400 to-blue-600',
    description: '新闻素养课程，学习英语新闻阅读和分析能力',
    units: newsLiteracyUnits,
  },
  // Global Issues
  {
    id: 'climate-solutions-1',
    title: 'Climate Solutions',
    titleZh: '气候解决方案',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-green-400 to-emerald-600',
    description: '气候解决方案英语课程，学习环保和可持续发展话题',
    units: climateSolutionsUnits,
  },
  {
    id: 'global-health-1',
    title: 'Global Health',
    titleZh: '全球健康',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-emerald-300 to-teal-500',
    description: '全球健康英语课程，学习健康医疗领域英语表达',
    units: globalHealthUnits,
  },
  {
    id: 'future-work-1',
    title: 'Future of Work',
    titleZh: '未来工作',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-blue-400 to-cyan-600',
    description: '未来工作英语课程，探讨工作方式变革和职业发展',
    units: futureWorkUnits,
  },
  // Skills
  {
    id: 'listening-breakthrough-1',
    title: 'Listening Breakthrough',
    titleZh: '听力突破',
    level: 'junior',
    grade: 'Grade 7-9',
    publisher: 'LinguaRead',
    coverColor: 'from-yellow-400 to-amber-600',
    description: '听力突破课程，提升英语听力理解能力',
    units: listeningBreakthroughUnits,
  },
  {
    id: 'reading-strategies-1',
    title: 'Reading Strategies',
    titleZh: '阅读策略',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-teal-400 to-cyan-600',
    description: '阅读策略课程，学习高效英语阅读方法和技巧',
    units: readingStrategiesUnits,
  },
  {
    id: 'translation-techniques-1',
    title: 'Translation Techniques',
    titleZh: '翻译技巧',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-orange-300 to-amber-500',
    description: '翻译技巧课程，学习英汉互译的方法和技巧',
    units: translationTechniquesUnits,
  },
  // Lifestyle
  {
    id: 'travel-english-1',
    title: 'Travel English',
    titleZh: '旅游英语',
    level: 'junior',
    grade: 'Grade 7-9',
    publisher: 'LinguaRead',
    coverColor: 'from-sky-300 to-blue-500',
    description: '旅游英语课程，学习旅行场景中的实用英语表达',
    units: travelEnglishUnits,
  },
  {
    id: 'creative-media-1',
    title: 'Creative Media',
    titleZh: '创意媒体',
    level: 'senior',
    grade: 'Grade 10-12',
    publisher: 'LinguaRead',
    coverColor: 'from-pink-300 to-rose-500',
    description: '创意媒体英语课程，学习媒体和创意产业相关表达',
    units: creativeMediaUnits,
  },
  // Test Prep
  {
    id: 'ielts-academic-1',
    title: 'IELTS Academic',
    titleZh: '雅思学术',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-red-400 to-orange-600',
    description: '雅思学术考试备考课程',
    units: ieltsAcademicUnits,
  },
  {
    id: 'ielts-academic-pro-1',
    title: 'IELTS Academic Pro',
    titleZh: '雅思学术进阶',
    level: 'university',
    grade: 'Advanced',
    publisher: 'LinguaRead',
    coverColor: 'from-orange-400 to-red-600',
    description: '雅思学术进阶课程，冲刺高分',
    units: ieltsAcademicProUnits,
  },
];

// Content workstream C: attach 100 rich units to existing courses.
// The generated units carry source unit ids as courseId; reassign them to real courses.
megaCourseUnits.forEach((unit, index) => {
  const course = courses[index % courses.length];
  if (course) {
    course.units.push(unit as unknown as CourseUnit);
  }
});

// Content workstream B: attach 249 rich units round-robin to real courses.
megaCourseUnits2.forEach((unit, index) => {
  const course = courses[index % courses.length];
  if (course) {
    course.units.push(unit as unknown as CourseUnit);
  }
});

// Content workstream B: 650 more units (400 elementary, 250 junior) attached
// round-robin to courses of the matching level.
const elementaryCourses = courses.filter((course) => course.level === 'elementary');
const juniorCourses = courses.filter((course) => course.level === 'junior');
let elementaryCursor = 0;
let juniorCursor = 0;
megaCourseUnits3.forEach((unit) => {
  const isJunior = unit.level === 'junior';
  const pool = isJunior ? juniorCourses : elementaryCourses;
  const cursor = isJunior ? juniorCursor++ : elementaryCursor++;
  const course = pool[cursor % pool.length];
  if (course) {
    course.units.push(unit as unknown as CourseUnit);
  }
});

// Content workstream B: attach 200 rich units round-robin to real courses.
megaCourseUnits4.forEach((unit, index) => {
  const course = courses[index % courses.length];
  if (course) {
    course.units.push(unit as unknown as CourseUnit);
  }
});

// Repair boilerplate bodies and generate comprehension drills for every unit.
courses.forEach((course) => {
  course.units = withCourseEnhancements(course.units) as CourseUnit[];
});

// Deduplicate bodies across the whole catalogue, not just within a course.
const allEnhancedUnits = courses.flatMap((course) => course.units) as EnhancedCourseUnit[];
const globallyDedupedUnits = dedupeUnitBodies(allEnhancedUnits);
let unitCursor = 0;
courses.forEach((course) => {
  course.units = course.units.map(() => {
    const unit = globallyDedupedUnits[unitCursor];
    unitCursor += 1;
    return unit as unknown as CourseUnit;
  });
});

// Course quality workstream A: every unit must carry at least 300 words of
// real, level-appropriate English with a complete Chinese translation. Short
// legacy and repaired units receive topic-specific bilingual practice blocks;
// no id, title, objective, vocabulary item, exercise or placement is changed.
courses.forEach((course) => {
  course.units = expandShortUnits(course.units as CourseUnit[], course.level) as CourseUnit[];
});

// Word counts are derived from the final English body, including any closing
// sentences added by the deduplication pass above.
courses.forEach((course) => {
  course.units = reconcileWordCounts(course.units as CourseUnit[]) as CourseUnit[];
});
