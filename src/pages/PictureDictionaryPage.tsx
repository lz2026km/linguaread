import { useTranslation } from 'react-i18next';
import Button from '../components/ui/Button';
import React, { useMemo, useState } from 'react';
import { Search, Volume2, X, Images } from 'lucide-react';
import Header from '../components/Header';
import PageHeader from '../components/ui/PageHeader';
import PageContainer from '../components/ui/PageContainer';
import EmptyState from '../components/ui/EmptyState';

const THEME_NAMES = ['动物', '食物', '交通', '家居', '职业', '自然', '运动', '服装'] as const;
type ThemeName = (typeof THEME_NAMES)[number];

const THEME_EMOJI: Record<ThemeName, string> = {
  动物: '🐾',
  食物: '🍽️',
  交通: '🚦',
  家居: '🏠',
  职业: '💼',
  自然: '🌿',
  运动: '⚽',
  服装: '👕',
};

interface DictionaryWord {
  word: string;
  zh: string;
  phonetic: string;
  emoji: string;
  example: string;
  exampleZh: string;
}

interface DisplayWord extends DictionaryWord {
  theme: ThemeName;
}

const DICTIONARY: Record<ThemeName, DictionaryWord[]> = {
  动物: [
    { word: 'dog', zh: '狗', phonetic: '/dɔːɡ/', emoji: '🐶', example: 'The dog is barking at the mailman.', exampleZh: '那只狗正对着邮递员叫。' },
    { word: 'cat', zh: '猫', phonetic: '/kæt/', emoji: '🐱', example: 'The cat is sleeping on the sofa.', exampleZh: '猫正在沙发上睡觉。' },
    { word: 'elephant', zh: '大象', phonetic: '/ˈelɪfənt/', emoji: '🐘', example: 'Elephants have long trunks and big ears.', exampleZh: '大象有长长的鼻子和大耳朵。' },
    { word: 'lion', zh: '狮子', phonetic: '/ˈlaɪən/', emoji: '🦁', example: 'The lion is the king of the jungle.', exampleZh: '狮子是丛林之王。' },
    { word: 'rabbit', zh: '兔子', phonetic: '/ˈræbɪt/', emoji: '🐰', example: 'The rabbit has long ears and a short tail.', exampleZh: '兔子有长耳朵和短尾巴。' },
    { word: 'panda', zh: '熊猫', phonetic: '/ˈpændə/', emoji: '🐼', example: 'Pandas love eating bamboo.', exampleZh: '熊猫喜欢吃竹子。' },
    { word: 'monkey', zh: '猴子', phonetic: '/ˈmʌŋki/', emoji: '🐵', example: 'The monkey climbed up the tree quickly.', exampleZh: '猴子很快爬上了树。' },
    { word: 'tiger', zh: '老虎', phonetic: '/ˈtaɪɡər/', emoji: '🐯', example: 'The tiger has orange fur with black stripes.', exampleZh: '老虎有带黑色条纹的橙色皮毛。' },
    { word: 'horse', zh: '马', phonetic: '/hɔːrs/', emoji: '🐴', example: 'She rides a horse every weekend.', exampleZh: '她每个周末都骑马。' },
    { word: 'penguin', zh: '企鹅', phonetic: '/ˈpeŋɡwɪn/', emoji: '🐧', example: 'Penguins live in very cold places.', exampleZh: '企鹅生活在非常寒冷的地方。' },
  ],
  食物: [
    { word: 'apple', zh: '苹果', phonetic: '/ˈæpl/', emoji: '🍎', example: 'An apple a day keeps the doctor away.', exampleZh: '一天一苹果，医生远离我。' },
    { word: 'bread', zh: '面包', phonetic: '/bred/', emoji: '🍞', example: 'I had bread and milk for breakfast.', exampleZh: '我早餐吃了面包和牛奶。' },
    { word: 'rice', zh: '米饭', phonetic: '/raɪs/', emoji: '🍚', example: 'We usually eat rice for dinner.', exampleZh: '我们晚饭通常吃米饭。' },
    { word: 'noodles', zh: '面条', phonetic: '/ˈnuːdlz/', emoji: '🍜', example: 'These noodles are hot and delicious.', exampleZh: '这些面条又热又好吃。' },
    { word: 'egg', zh: '鸡蛋', phonetic: '/eɡ/', emoji: '🥚', example: 'She boiled an egg for lunch.', exampleZh: '她煮了一个鸡蛋当午饭。' },
    { word: 'milk', zh: '牛奶', phonetic: '/mɪlk/', emoji: '🥛', example: 'Drink a glass of milk before bed.', exampleZh: '睡前喝一杯牛奶。' },
    { word: 'cake', zh: '蛋糕', phonetic: '/keɪk/', emoji: '🍰', example: 'We shared a birthday cake.', exampleZh: '我们分享了一个生日蛋糕。' },
    { word: 'pizza', zh: '披萨', phonetic: '/ˈpiːtsə/', emoji: '🍕', example: 'I want to order a pizza tonight.', exampleZh: '今晚我想点个披萨。' },
    { word: 'banana', zh: '香蕉', phonetic: '/bəˈnænə/', emoji: '🍌', example: 'Monkeys love bananas.', exampleZh: '猴子喜欢香蕉。' },
    { word: 'coffee', zh: '咖啡', phonetic: '/ˈkɔːfi/', emoji: '☕', example: 'A cup of coffee wakes me up.', exampleZh: '一杯咖啡让我清醒。' },
  ],
  交通: [
    { word: 'car', zh: '汽车', phonetic: '/kɑːr/', emoji: '🚗', example: 'He drives a car to work.', exampleZh: '他开车去上班。' },
    { word: 'bus', zh: '公共汽车', phonetic: '/bʌs/', emoji: '🚌', example: 'I take the bus to school.', exampleZh: '我坐公共汽车去学校。' },
    { word: 'train', zh: '火车', phonetic: '/treɪn/', emoji: '🚆', example: 'The train leaves at eight in the morning.', exampleZh: '火车早上八点出发。' },
    { word: 'plane', zh: '飞机', phonetic: '/pleɪn/', emoji: '✈️', example: 'The plane is flying above the clouds.', exampleZh: '飞机在云层上方飞行。' },
    { word: 'bike', zh: '自行车', phonetic: '/baɪk/', emoji: '🚲', example: 'She rides her bike in the park.', exampleZh: '她在公园里骑自行车。' },
    { word: 'ship', zh: '轮船', phonetic: '/ʃɪp/', emoji: '🚢', example: 'The ship sailed across the sea.', exampleZh: '轮船横渡大海。' },
    { word: 'taxi', zh: '出租车', phonetic: '/ˈtæksi/', emoji: '🚕', example: 'We took a taxi to the airport.', exampleZh: '我们打车去了机场。' },
    { word: 'subway', zh: '地铁', phonetic: '/ˈsʌbweɪ/', emoji: '🚇', example: 'The subway is fast and cheap.', exampleZh: '地铁又快又便宜。' },
    { word: 'helicopter', zh: '直升机', phonetic: '/ˈhelɪkɒptər/', emoji: '🚁', example: 'The helicopter landed on the roof.', exampleZh: '直升机降落在屋顶上。' },
    { word: 'rocket', zh: '火箭', phonetic: '/ˈrɒkɪt/', emoji: '🚀', example: 'The rocket flew into space.', exampleZh: '火箭飞向了太空。' },
  ],
  家居: [
    { word: 'house', zh: '房子', phonetic: '/haʊs/', emoji: '🏠', example: 'They live in a big house.', exampleZh: '他们住在一栋大房子里。' },
    { word: 'bed', zh: '床', phonetic: '/bed/', emoji: '🛏️', example: 'I go to bed at ten every night.', exampleZh: '我每晚十点上床睡觉。' },
    { word: 'chair', zh: '椅子', phonetic: '/tʃer/', emoji: '🪑', example: 'Please sit on this chair.', exampleZh: '请坐在这把椅子上。' },
    { word: 'door', zh: '门', phonetic: '/dɔːr/', emoji: '🚪', example: 'Please close the door behind you.', exampleZh: '请随手关门。' },
    { word: 'window', zh: '窗户', phonetic: '/ˈwɪndoʊ/', emoji: '🪟', example: 'Open the window to let in fresh air.', exampleZh: '打开窗户让新鲜空气进来。' },
    { word: 'lamp', zh: '台灯', phonetic: '/læmp/', emoji: '💡', example: 'Turn on the lamp when it gets dark.', exampleZh: '天黑了就打开台灯。' },
    { word: 'sofa', zh: '沙发', phonetic: '/ˈsoʊfə/', emoji: '🛋️', example: 'We watched a movie on the sofa.', exampleZh: '我们在沙发上看了一部电影。' },
    { word: 'clock', zh: '时钟', phonetic: '/klɑːk/', emoji: '⏰', example: 'The clock on the wall says nine.', exampleZh: '墙上的时钟显示九点。' },
    { word: 'mirror', zh: '镜子', phonetic: '/ˈmɪrər/', emoji: '🪞', example: 'She looked at herself in the mirror.', exampleZh: '她照了照镜子。' },
    { word: 'key', zh: '钥匙', phonetic: '/kiː/', emoji: '🔑', example: 'I lost my house key again.', exampleZh: '我又把家里的钥匙弄丢了。' },
  ],
  职业: [
    { word: 'doctor', zh: '医生', phonetic: '/ˈdɑːktər/', emoji: '👨‍⚕️', example: 'The doctor examined the patient.', exampleZh: '医生给病人做了检查。' },
    { word: 'teacher', zh: '老师', phonetic: '/ˈtiːtʃər/', emoji: '👩‍🏫', example: 'Our teacher is very patient.', exampleZh: '我们的老师非常有耐心。' },
    { word: 'police officer', zh: '警察', phonetic: '/pəˈliːs ˌɔːfɪsər/', emoji: '👮', example: 'The police officer helped the lost child.', exampleZh: '警察帮助了走失的孩子。' },
    { word: 'firefighter', zh: '消防员', phonetic: '/ˈfaɪərfaɪtər/', emoji: '🧑‍🚒', example: 'The firefighter put out the fire.', exampleZh: '消防员扑灭了大火。' },
    { word: 'chef', zh: '厨师', phonetic: '/ʃef/', emoji: '👨‍🍳', example: 'The chef cooked a delicious meal.', exampleZh: '厨师做了一顿美味的饭。' },
    { word: 'farmer', zh: '农民', phonetic: '/ˈfɑːrmər/', emoji: '👨‍🌾', example: 'The farmer works hard in the field.', exampleZh: '农民在田里辛勤劳作。' },
    { word: 'engineer', zh: '工程师', phonetic: '/ˌendʒɪˈnɪr/', emoji: '👷', example: 'The engineer designed a new bridge.', exampleZh: '工程师设计了一座新桥。' },
    { word: 'nurse', zh: '护士', phonetic: '/nɜːrs/', emoji: '👩‍⚕️', example: 'The nurse takes care of the patients.', exampleZh: '护士照顾病人。' },
    { word: 'pilot', zh: '飞行员', phonetic: '/ˈpaɪlət/', emoji: '🧑‍✈️', example: 'The pilot flies a large plane.', exampleZh: '飞行员驾驶一架大飞机。' },
    { word: 'scientist', zh: '科学家', phonetic: '/ˈsaɪəntɪst/', emoji: '🔬', example: 'The scientist works in a laboratory.', exampleZh: '科学家在实验室里工作。' },
  ],
  自然: [
    { word: 'sun', zh: '太阳', phonetic: '/sʌn/', emoji: '☀️', example: 'The sun rises in the east.', exampleZh: '太阳从东方升起。' },
    { word: 'moon', zh: '月亮', phonetic: '/muːn/', emoji: '🌙', example: 'The moon is bright tonight.', exampleZh: '今晚的月亮很亮。' },
    { word: 'star', zh: '星星', phonetic: '/stɑːr/', emoji: '⭐', example: 'We counted the stars in the sky.', exampleZh: '我们数着天上的星星。' },
    { word: 'tree', zh: '树', phonetic: '/triː/', emoji: '🌳', example: 'The birds are singing in the tree.', exampleZh: '鸟儿在树上唱歌。' },
    { word: 'flower', zh: '花', phonetic: '/ˈflaʊər/', emoji: '🌸', example: 'The flowers are blooming in spring.', exampleZh: '春天花儿盛开。' },
    { word: 'mountain', zh: '山', phonetic: '/ˈmaʊntn/', emoji: '⛰️', example: 'We climbed to the top of the mountain.', exampleZh: '我们爬到了山顶。' },
    { word: 'river', zh: '河流', phonetic: '/ˈrɪvər/', emoji: '🏞️', example: 'The river flows to the sea.', exampleZh: '河水流向大海。' },
    { word: 'rain', zh: '雨', phonetic: '/reɪn/', emoji: '🌧️', example: 'The rain stopped in the afternoon.', exampleZh: '雨在下午停了。' },
    { word: 'snow', zh: '雪', phonetic: '/snoʊ/', emoji: '❄️', example: 'The children are playing in the snow.', exampleZh: '孩子们在雪地里玩耍。' },
    { word: 'rainbow', zh: '彩虹', phonetic: '/ˈreɪnboʊ/', emoji: '🌈', example: 'A rainbow appeared after the rain.', exampleZh: '雨后出现了一道彩虹。' },
  ],
  运动: [
    { word: 'football', zh: '足球', phonetic: '/ˈfʊtbɔːl/', emoji: '⚽', example: 'The boys are playing football on the field.', exampleZh: '男孩们在球场上踢足球。' },
    { word: 'basketball', zh: '篮球', phonetic: '/ˈbæskɪtbɔːl/', emoji: '🏀', example: 'He plays basketball after school.', exampleZh: '他放学后打篮球。' },
    { word: 'swimming', zh: '游泳', phonetic: '/ˈswɪmɪŋ/', emoji: '🏊', example: 'Swimming is good exercise.', exampleZh: '游泳是很好的运动。' },
    { word: 'running', zh: '跑步', phonetic: '/ˈrʌnɪŋ/', emoji: '🏃', example: 'She goes running every morning.', exampleZh: '她每天早上跑步。' },
    { word: 'tennis', zh: '网球', phonetic: '/ˈtenɪs/', emoji: '🎾', example: 'They played tennis for two hours.', exampleZh: '他们打了两个小时网球。' },
    { word: 'volleyball', zh: '排球', phonetic: '/ˈvɑːlibɔːl/', emoji: '🏐', example: 'Our team won the volleyball game.', exampleZh: '我们队赢了排球比赛。' },
    { word: 'badminton', zh: '羽毛球', phonetic: '/ˈbædmɪntən/', emoji: '🏸', example: 'We play badminton every weekend.', exampleZh: '我们每周末都打羽毛球。' },
    { word: 'boxing', zh: '拳击', phonetic: '/ˈbɑːksɪŋ/', emoji: '🥊', example: 'Boxing requires speed and strength.', exampleZh: '拳击需要速度和力量。' },
    { word: 'cycling', zh: '骑行', phonetic: '/ˈsaɪklɪŋ/', emoji: '🚴', example: 'Cycling is a great way to travel.', exampleZh: '骑行是一种很棒的旅行方式。' },
    { word: 'skiing', zh: '滑雪', phonetic: '/ˈskiːɪŋ/', emoji: '⛷️', example: 'They go skiing in the winter.', exampleZh: '他们冬天去滑雪。' },
  ],
  服装: [
    { word: 'shirt', zh: '衬衫', phonetic: '/ʃɜːrt/', emoji: '👕', example: 'He wears a white shirt to work.', exampleZh: '他穿白衬衫上班。' },
    { word: 'dress', zh: '连衣裙', phonetic: '/dres/', emoji: '👗', example: 'She bought a new dress for the party.', exampleZh: '她为聚会买了一条新连衣裙。' },
    { word: 'shoes', zh: '鞋子', phonetic: '/ʃuːz/', emoji: '👟', example: 'These shoes are very comfortable.', exampleZh: '这双鞋很舒服。' },
    { word: 'hat', zh: '帽子', phonetic: '/hæt/', emoji: '🎩', example: 'He took off his hat when he came in.', exampleZh: '他进来时摘下了帽子。' },
    { word: 'coat', zh: '外套', phonetic: '/koʊt/', emoji: '🧥', example: 'Put on your coat because it is cold outside.', exampleZh: '外面很冷，穿上外套。' },
    { word: 'scarf', zh: '围巾', phonetic: '/skɑːrf/', emoji: '🧣', example: 'She wore a red scarf in winter.', exampleZh: '她冬天戴了一条红围巾。' },
    { word: 'gloves', zh: '手套', phonetic: '/ɡlʌvz/', emoji: '🧤', example: 'Wear gloves to keep your hands warm.', exampleZh: '戴手套让手保持温暖。' },
    { word: 'socks', zh: '袜子', phonetic: '/sɑːks/', emoji: '🧦', example: 'These socks are too small for me.', exampleZh: '这双袜子对我来说太小了。' },
    { word: 'glasses', zh: '眼镜', phonetic: '/ˈɡlæsɪz/', emoji: '👓', example: 'He wears glasses when reading.', exampleZh: '他看书时戴眼镜。' },
    { word: 'boots', zh: '靴子', phonetic: '/buːts/', emoji: '👢', example: 'These boots are made for walking.', exampleZh: '这双靴子是用来走路的。' },
  ],
};

const PictureDictionaryPage: React.FC = () => {
  const { t } = useTranslation();
  const [theme, setTheme] = useState<ThemeName>('动物');
  const [search, setSearch] = useState('');
  const [detail, setDetail] = useState<DisplayWord | null>(null);

  const isSearching = search.trim() !== '';

  const words = useMemo<DisplayWord[]>(() => {
    const keyword = search.trim().toLowerCase();
    if (keyword) {
      return THEME_NAMES.flatMap((name) =>
        DICTIONARY[name]
          .filter((w) => w.word.toLowerCase().includes(keyword) || w.zh.includes(search.trim()))
          .map((w) => ({ ...w, theme: name }))
      );
    }
    return DICTIONARY[theme].map((w) => ({ ...w, theme }));
  }, [theme, search]);

  const speak = (text: string) => {
    if (typeof window === 'undefined' || typeof window.speechSynthesis === 'undefined') return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const totalCount = THEME_NAMES.reduce((sum, name) => sum + DICTIONARY[name].length, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title={t('picture.title', '图片词典')} />

      <PageContainer width="wide">
        <PageHeader
          title={t('picture.title', '图片词典')}
          subtitle={t('picture.subtitle', '共 {{count}} 个单词，看图学词更轻松', { count: totalCount })}
          icon={<Images className="w-5 h-5" />}
        />

        {/* 搜索框 */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder={t('picture.searchPlaceholder', '搜索单词或中文释义...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* 主题分类 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {THEME_NAMES.map((name) => (
            <Button
              key={name}
              onClick={() => {
                setTheme(name);
                setSearch('');
              }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
                !isSearching && theme === name
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-gray-600'
              }`}
            >
              <span>{THEME_EMOJI[name]}</span>
              {name}
            </Button>
          ))}
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {isSearching
            ? `找到 ${words.length} 个单词`
            : `${theme} · 共 ${words.length} 个单词，点击卡片查看例句`}
        </p>

        {/* 单词卡片 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 xl:gap-4">
          {words.map((item) => (
            <div
              key={`${item.theme}-${item.word}`}
              role="button"
              tabIndex={0}
              onClick={() => setDetail(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setDetail(item);
                }
              }}
              className="flex flex-col items-center bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 shadow-sm cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <span className="text-4xl sm:text-5xl mb-2">{item.emoji}</span>
              <span className="text-sm sm:text-base font-semibold text-gray-800 dark:text-gray-100 text-center break-words">
                {item.word}
              </span>
              <span className="text-[11px] font-mono text-gray-400 dark:text-gray-500 mt-0.5">{item.phonetic}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.zh}</span>
              {isSearching && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 mt-1.5">
                  {item.theme}
                </span>
              )}
              <Button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speak(item.word);
                }}
                aria-label={`朗读 ${item.word}`}
                className="mt-2 w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        {words.length === 0 && (
          <EmptyState
            icon={<Search className="w-12 h-12" />}
            title={t('picture.emptyTitle', '未找到匹配的单词')}
            description={t('picture.emptyDesc', '换个关键词或切换主题再试试')}
            action={{ label: t('picture.reset', '清空搜索'), onClick: () => setSearch('') }}
          />
        )}
      </PageContainer>

      {/* 单词详情弹窗 */}
      {detail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setDetail(null)}
        >
          <div
            className="relative w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              onClick={() => setDetail(null)}
              aria-label="关闭"
              className="absolute top-3 right-3 p-1.5 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </Button>
            <div className="flex flex-col items-center text-center">
              <span className="text-6xl mb-3">{detail.emoji}</span>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{detail.word}</h2>
                <Button
                  type="button"
                  onClick={() => speak(detail.word)}
                  aria-label={`朗读 ${detail.word}`}
                  className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-sm font-mono text-gray-400 dark:text-gray-500 mt-1">{detail.phonetic}</p>
              <p className="text-base text-gray-600 dark:text-gray-300 mt-2">{detail.zh}</p>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mt-3">
                {detail.theme}
              </span>
              <div className="w-full mt-5 text-left bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-1.5">例句</p>
                <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">{detail.example}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">{detail.exampleZh}</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PictureDictionaryPage;
