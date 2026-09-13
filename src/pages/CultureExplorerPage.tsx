import React, { useMemo, useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import {
  ArrowLeft,
  Calendar,
  Globe,
  Handshake,
  Landmark,
  Lightbulb,
  MapPin,
  MessageCircle,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Country {
  id: string;
  flag: string;
  nameEn: string;
  nameZh: string;
  capital: string;
  population: string;
  funFact: string;
  culture: string[];
  holidays: string[];
  food: string[];
  customs: string[];
  expressions: { en: string; zh: string }[];
}

const COUNTRIES: Country[] = [
  {
    id: 'us',
    flag: '🇺🇸',
    nameEn: 'United States',
    nameZh: '美国',
    capital: '华盛顿哥伦比亚特区 (Washington, D.C.)',
    population: '约 3.35 亿',
    funFact: '美国国旗上的 50 颗星代表 50 个州，每颗星都对应一个州。',
    culture: [
      '个人主义与自由精神：鼓励表达自我、追求个人梦想。',
      '多元文化熔炉：来自世界各地的移民带来了丰富多样的传统。',
      '体育文化浓厚：橄榄球、篮球和棒球是最受欢迎的运动。',
      '电影与流行音乐：好莱坞和百老汇影响全球娱乐产业。',
    ],
    holidays: [
      '独立日（7 月 4 日）：烟花、游行与家庭烧烤派对。',
      '感恩节（11 月第四个星期四）：家人团聚共享火鸡大餐。',
      '圣诞节（12 月 25 日）：交换礼物、装饰圣诞树。',
      '万圣节（10 月 31 日）：孩子们装扮上门要糖果。',
    ],
    food: [
      '汉堡与薯条：最具代表性的经典快餐搭配。',
      '感恩节火鸡：节日餐桌上不可缺席的主角。',
      '苹果派：象征美国传统的家常甜点。',
      '美式烧烤（BBQ）：南部各州的招牌料理。',
    ],
    customs: [
      '见面常握手，朋友之间会拥抱或碰拳。',
      '排队时保持距离，尊重先来后到的顺序。',
      '在餐厅给小费（15%-20%）是普遍习惯。',
      '闲聊时常从天气、运动或周末计划开始。',
    ],
    expressions: [
      { en: 'How are you doing?', zh: '你好吗？（常见问候语）' },
      { en: 'Piece of cake.', zh: '小菜一碟，非常容易。' },
      { en: 'Break a leg!', zh: '祝你好运！（常用于演出前）' },
      { en: "Let's grab lunch sometime.", zh: '改天一起吃午饭吧。' },
    ],
  },
  {
    id: 'uk',
    flag: '🇬🇧',
    nameEn: 'United Kingdom',
    nameZh: '英国',
    capital: '伦敦 (London)',
    population: '约 6800 万',
    funFact: '伦敦地铁被称为 “Tube”，是世界上最早建成的地铁系统（1863 年）。',
    culture: [
      '绅士文化与礼貌用语：“Please” 和 “Thank you” 是日常必备。',
      '下午茶传统：红茶搭配司康、三明治和甜点。',
      '深厚的文学传统：莎士比亚、狄更斯影响世界文坛。',
      '对足球的狂热：英超联赛吸引全球球迷。',
    ],
    holidays: [
      '圣诞节（12 月 25 日）：圣诞大餐与交换礼物。',
      '节礼日（12 月 26 日）：购物折扣与慈善传统。',
      '篝火之夜（11 月 5 日）：烟花与篝火纪念火药阴谋。',
      '银行假日（Bank Holiday）：全国公共假日，人们外出休闲。',
    ],
    food: [
      '炸鱼薯条（Fish and Chips）：英国国民美食。',
      '英式早餐：煎蛋、香肠、焗豆和烤番茄。',
      '下午茶司康：配果酱与凝脂奶油。',
      '周日烤肉（Sunday Roast）：家庭周末聚餐经典。',
    ],
    customs: [
      '见面常握手，说话频繁使用礼貌用语。',
      '排队文化深入人心，插队被视为非常失礼。',
      '去酒吧（Pub）喝酒是重要的社交方式。',
      '谈论天气是安全又常见的寒暄话题。',
    ],
    expressions: [
      { en: 'Cheers!', zh: '干杯！也可表示“谢谢”。' },
      { en: "It's not my cup of tea.", zh: '那不合我的胃口。' },
      { en: 'Fancy a cuppa?', zh: '想喝杯茶吗？' },
      { en: 'Mind the gap.', zh: '小心站台空隙。' },
    ],
  },
  {
    id: 'ca',
    flag: '🇨🇦',
    nameEn: 'Canada',
    nameZh: '加拿大',
    capital: '渥太华 (Ottawa)',
    population: '约 4000 万',
    funFact: '加拿大拥有全球最长的海岸线，总长度超过 20 万公里。',
    culture: [
      '双语文化：英语和法语同为官方语言。',
      '多元包容：鼓励各族裔保留自己的文化传统。',
      '热爱冰球：冰球被视为国民运动。',
      '亲近自然：露营、滑雪和独木舟非常流行。',
    ],
    holidays: [
      '加拿大日（7 月 1 日）：烟花、游行与户外庆典。',
      '感恩节（10 月第二个星期一）：家人聚餐品尝南瓜派。',
      '维多利亚日（5 月）：标志夏季正式开始。',
      '魁北克冬季嘉年华：冰雕、雪橇与狂欢活动。',
    ],
    food: [
      '肉汁奶酪薯条（Poutine）：魁北克经典小吃。',
      '枫糖浆：搭配松饼与培根的甜蜜滋味。',
      '黄油挞（Butter Tart）：传统国民甜点。',
      '纳奈莫条（Nanaimo Bar）：无需烘烤的巧克力甜点。',
    ],
    customs: [
      '见面握手，道别时常说 “Take care”。',
      '进门脱鞋是绝大多数家庭的习惯。',
      '对陌生人也会微笑问好，十分友善。',
      '冬季室内外温差大，注意分层穿衣保暖。',
    ],
    expressions: [
      { en: 'Sorry!', zh: '抱歉！（加拿大人最常说的口头禅）' },
      { en: 'Eh?', zh: '语气词，相当于“对吧？”' },
      { en: 'Double-double', zh: '双份奶油双份糖的咖啡。' },
      { en: 'Have a great one!', zh: '祝你有美好的一天！' },
    ],
  },
  {
    id: 'au',
    flag: '🇦🇺',
    nameEn: 'Australia',
    nameZh: '澳大利亚',
    capital: '堪培拉 (Canberra)',
    population: '约 2600 万',
    funFact: '澳大利亚是唯一一个国家占据整块大陆的国家。',
    culture: [
      '悠闲随性：重视工作与生活的平衡。',
      '海滩文化：冲浪和日光浴是生活方式的一部分。',
      '原住民文化：拥有数万年历史的艺术与传说。',
      '咖啡文化浓厚：墨尔本被誉为“咖啡之都”。',
    ],
    holidays: [
      '澳大利亚日（1 月 26 日）：烧烤、烟花与入籍仪式。',
      '澳新军团日（4 月 25 日）：纪念阵亡将士。',
      '圣诞节：正值盛夏，常见海滩烧烤庆祝。',
      '节礼日：悉尼至霍巴特帆船赛开幕。',
    ],
    food: [
      '肉派（Meat Pie）：随处可见的国民小吃。',
      '维吉麦（Vegemite）：涂在吐司上的咸味酱。',
      '烧烤虾（Barbecued Prawns）：节日烧烤必备。',
      '拉明顿蛋糕（Lamington）：椰蓉巧克力方形蛋糕。',
    ],
    customs: [
      '见面常打招呼 “G’day”，轻松随意。',
      '朋友之间喜欢互相调侃（Banter）。',
      '户外烧烤是常见的聚会方式。',
      '重视守时，但社交场合比较放松。',
    ],
    expressions: [
      { en: "G'day, mate!", zh: '你好，朋友！' },
      { en: 'No worries.', zh: '没关系，别客气。' },
      { en: 'Arvo', zh: '下午（afternoon 的简称）。' },
      { en: 'Fair dinkum', zh: '千真万确、货真价实。' },
    ],
  },
  {
    id: 'nz',
    flag: '🇳🇿',
    nameEn: 'New Zealand',
    nameZh: '新西兰',
    capital: '惠灵顿 (Wellington)',
    population: '约 520 万',
    funFact: '新西兰的毛利语国名是 Aotearoa，意为“长白云之乡”。',
    culture: [
      '毛利文化：哈卡战舞和碰鼻礼闻名世界。',
      '户外天堂：徒步、蹦极和帆船运动盛行。',
      '环保意识强：注重自然保护与可持续生活。',
      '电影旅游：惠灵顿是《指环王》系列的拍摄地。',
    ],
    holidays: [
      '怀唐伊日（2 月 6 日）：纪念《怀唐伊条约》签署。',
      '澳新军团日（4 月 25 日）：缅怀战争先烈。',
      '毛利新年（Matariki）：观星、纪念与家族团聚。',
      '圣诞节：夏季烧烤与海滩度假。',
    ],
    food: [
      '帕芙洛娃（Pavlova）：奶油水果蛋白霜甜点。',
      '汉吉（Hangi）：毛利传统土坑烤肉。',
      '绿唇青口贝：马尔堡地区的新鲜海产。',
      '肉派：便利店随处可见的暖心小吃。',
    ],
    customs: [
      '毛利欢迎仪式包括哈卡舞和碰鼻礼（Hongi）。',
      '进入毛利会堂（Marae）需要脱鞋。',
      '见面握手并微笑道 “Kia ora”。',
      '尊重自然环境，垃圾随身带走。',
    ],
    expressions: [
      { en: 'Kia ora!', zh: '毛利语问候：你好！' },
      { en: 'Sweet as.', zh: '太好了、没问题。' },
      { en: 'Chur', zh: '谢谢 / 太棒了（口语）。' },
      { en: "She'll be right.", zh: '一切都会没事的。' },
    ],
  },
  {
    id: 'ie',
    flag: '🇮🇪',
    nameEn: 'Ireland',
    nameZh: '爱尔兰',
    capital: '都柏林 (Dublin)',
    population: '约 520 万',
    funFact: '爱尔兰的国花是三叶草（Shamrock），圣帕特里克节时随处可见。',
    culture: [
      '文学传统：叶芝、乔伊斯和王尔德都来自爱尔兰。',
      '音乐与舞蹈：踢踏舞和传统民谣享誉世界。',
      '酒吧文化：Pub 是社交与现场音乐的中心。',
      '盖尔语（Irish）是第一官方语言。',
    ],
    holidays: [
      '圣帕特里克节（3 月 17 日）：绿色游行与全球庆典。',
      '圣诞节（12 月 25 日）：家庭聚餐与音乐聚会。',
      '圣斯蒂芬节（12 月 26 日）：传统上观看赛马。',
      '五月节（Bealtaine）：迎接夏天的古老节日。',
    ],
    food: [
      '爱尔兰炖肉（Irish Stew）：羊肉与土豆慢炖。',
      '苏打面包：传统家庭主食。',
      '黑白布丁：血肠与香肠组成的早餐。',
      '海鲜浓汤：西部海岸的招牌菜。',
    ],
    customs: [
      '见面热情问候，喜欢开玩笑和聊天。',
      '在酒吧轮流请客（Round）是社交礼仪。',
      '谈论天气是常见的开场白。',
      '节日喜欢穿绿色，尤其是圣帕特里克节。',
    ],
    expressions: [
      { en: 'Craic', zh: '乐趣、开心的聊天氛围。' },
      { en: 'Top of the morning to you!', zh: '早上好！（爱尔兰式问候）' },
      { en: 'Grand.', zh: '很好、没问题。' },
      { en: "What's the story?", zh: '最近怎么样？（都柏林口语）' },
    ],
  },
];

const DAILY_FACTS: string[] = [
  '在美国，给小费是服务文化的一部分，餐厅通常给 15%-20%。',
  '英国人排队非常讲究，插队被认为极其失礼。',
  '加拿大人以礼貌著称，“Sorry” 是他们的高频口头禅。',
  '澳大利亚人把下午叫作 “arvo”，把早餐叫作 “brekkie”。',
  '新西兰毛利人的碰鼻礼名为 “Hongi”，象征分享呼吸与生命。',
  '爱尔兰的圣帕特里克节原本是宗教节日，如今成为全球绿色狂欢。',
  '在英国，有时 “tea” 指的是晚餐，而不仅仅是一杯茶。',
  '美国 50 个州各有自己的州旗、州歌和州鸟。',
];

interface DetailSectionProps {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}

const DetailSection: React.FC<DetailSectionProps> = ({ icon: Icon, title, children }) => (
  <section className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-center gap-2 mb-3">
      <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
        <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
      </div>
      <h2 className="font-semibold text-gray-800 dark:text-gray-100">{title}</h2>
    </div>
    {children}
  </section>
);

const BulletList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
        <span className="leading-relaxed">{item}</span>
      </li>
    ))}
  </ul>
);

const CultureExplorerPage: React.FC = () => {
  const [selected, setSelected] = useState<Country | null>(null);

  const dailyFact = useMemo(() => {
    const start = new Date(new Date().getFullYear(), 0, 0);
    const dayOfYear = Math.floor((Date.now() - start.getTime()) / 86400000);
    return DAILY_FACTS[dayOfYear % DAILY_FACTS.length];
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="文化探索" />

      <main className="pt-20 pb-24 px-3 sm:px-4 max-w-4xl mx-auto">
        {selected === null ? (
          <>
            {/* 页面标题 */}
            <div className="flex items-center gap-3 mb-5">
              <Globe className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
              <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">文化探索</h1>
              <span className="ml-auto text-sm text-gray-500 dark:text-gray-400">
                {COUNTRIES.length} 个国家
              </span>
            </div>

            {/* 每日文化小知识 */}
            <div className="mb-5 p-4 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-100 dark:border-amber-800/50">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-amber-700 dark:text-amber-300 mb-1">
                    每日文化小知识
                  </p>
                  <p className="text-sm text-amber-700/90 dark:text-amber-200/90 leading-relaxed">
                    {dailyFact}
                  </p>
                </div>
              </div>
            </div>

            {/* 国家卡片列表 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {COUNTRIES.map((country) => (
                <button
                  key={country.id}
                  type="button"
                  onClick={() => {
                    setSelected(country);
                    window.scrollTo({ top: 0 });
                  }}
                  className="text-left bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-700 transition-all active:scale-[0.99]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-4xl leading-none">{country.flag}</span>
                    <div>
                      <h3 className="font-bold text-gray-800 dark:text-gray-100">{country.nameZh}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{country.nameEn}</p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <MapPin className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                      <span className="truncate">首都：{country.capital}</span>
                    </p>
                    <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <Users className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                      人口：{country.population}
                    </p>
                  </div>

                  <p className="mt-3 text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/20 rounded-lg p-2 leading-relaxed">
                    💡 {country.funFact}
                  </p>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* 返回按钮 */}
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="flex items-center gap-1 mb-4 px-3 py-1.5 rounded-full text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回国家列表
            </button>

            {/* 国家信息头部 */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-5 mb-5 text-white shadow-sm">
              <div className="flex items-center gap-4">
                <span className="text-5xl leading-none">{selected.flag}</span>
                <div className="min-w-0">
                  <h1 className="text-xl font-bold">{selected.nameZh}</h1>
                  <p className="text-sm text-white/80">{selected.nameEn}</p>
                  <div className="mt-2 space-y-0.5 text-sm text-white/90">
                    <p>首都：{selected.capital}</p>
                    <p>人口：{selected.population}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 详细内容 */}
            <div className="space-y-4">
              <DetailSection icon={Landmark} title="文化特色">
                <BulletList items={selected.culture} />
              </DetailSection>

              <DetailSection icon={Calendar} title="节日">
                <BulletList items={selected.holidays} />
              </DetailSection>

              <DetailSection icon={UtensilsCrossed} title="美食">
                <BulletList items={selected.food} />
              </DetailSection>

              <DetailSection icon={Handshake} title="习俗">
                <BulletList items={selected.customs} />
              </DetailSection>

              <DetailSection icon={MessageCircle} title="常用表达">
                <ul className="space-y-2">
                  {selected.expressions.map((expr) => (
                    <li
                      key={expr.en}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-lg bg-indigo-50/60 dark:bg-indigo-900/20 px-3 py-2"
                    >
                      <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
                        {expr.en}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{expr.zh}</span>
                    </li>
                  ))}
                </ul>
              </DetailSection>
            </div>
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default CultureExplorerPage;
