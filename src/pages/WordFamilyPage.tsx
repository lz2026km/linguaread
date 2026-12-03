import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import VocabularySkeleton from '../components/skeletons/VocabularySkeleton';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronDown, Lightbulb, Search, X, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Button from '../components/ui/Button';

type RootCategory = '拉丁词根' | '希腊词根' | '前缀' | '后缀';

interface DerivedWord {
  word: string;
  pos: string;
  phonetic: string;
  meaning: string;
  example: string;
  exampleZh: string;
}

interface RootEntry {
  id: string;
  root: string;
  meaning: string;
  origin: RootCategory;
  words: DerivedWord[];
}

const CATEGORIES = ['全部', '拉丁词根', '希腊词根', '前缀', '后缀'] as const;

type Category = (typeof CATEGORIES)[number];

const ROOTS: RootEntry[] = [
  {
    id: 'port',
    root: 'port',
    meaning: '携带 / 搬运',
    origin: '拉丁词根',
    words: [
      {
        word: 'transport',
        pos: 'v.',
        phonetic: '/trænsˈpɔːrt/',
        meaning: '运输；传送',
        example: 'The trucks transport goods across the country.',
        exampleZh: '卡车把货物运往全国各地。',
      },
      {
        word: 'export',
        pos: 'v.',
        phonetic: '/ɪkˈspɔːrt/',
        meaning: '出口；输出',
        example: 'China exports many products to Europe.',
        exampleZh: '中国向欧洲出口许多产品。',
      },
      {
        word: 'import',
        pos: 'v.',
        phonetic: '/ɪmˈpɔːrt/',
        meaning: '进口；输入',
        example: 'The country imports oil from abroad.',
        exampleZh: '这个国家从国外进口石油。',
      },
      {
        word: 'portable',
        pos: 'adj.',
        phonetic: '/ˈpɔːrtəbl/',
        meaning: '便携的；手提的',
        example: 'A laptop is light and portable.',
        exampleZh: '笔记本电脑轻便易携。',
      },
      {
        word: 'reporter',
        pos: 'n.',
        phonetic: '/rɪˈpɔːrtər/',
        meaning: '记者；报道者',
        example: 'The reporter interviewed the mayor.',
        exampleZh: '记者采访了市长。',
      },
    ],
  },
  {
    id: 'spect',
    root: 'spect',
    meaning: '看',
    origin: '拉丁词根',
    words: [
      {
        word: 'inspect',
        pos: 'v.',
        phonetic: '/ɪnˈspekt/',
        meaning: '检查；视察',
        example: 'Engineers inspect the bridge every year.',
        exampleZh: '工程师每年检查这座桥。',
      },
      {
        word: 'respect',
        pos: 'v.',
        phonetic: '/rɪˈspekt/',
        meaning: '尊重；尊敬',
        example: "We should respect other people's opinions.",
        exampleZh: '我们应该尊重他人的意见。',
      },
      {
        word: 'spectator',
        pos: 'n.',
        phonetic: '/ˈspekteɪtər/',
        meaning: '观众；旁观者',
        example: 'Thousands of spectators watched the final.',
        exampleZh: '数千名观众观看了决赛。',
      },
      {
        word: 'spectacular',
        pos: 'adj.',
        phonetic: '/spekˈtækjələr/',
        meaning: '壮观的；精彩的',
        example: 'The fireworks show was spectacular.',
        exampleZh: '烟花表演非常壮观。',
      },
    ],
  },
  {
    id: 'dict',
    root: 'dict',
    meaning: '说',
    origin: '拉丁词根',
    words: [
      {
        word: 'predict',
        pos: 'v.',
        phonetic: '/prɪˈdɪkt/',
        meaning: '预测；预言',
        example: 'Scientists predict that sea levels will rise.',
        exampleZh: '科学家预测海平面将会上升。',
      },
      {
        word: 'dictate',
        pos: 'v.',
        phonetic: '/ˈdɪkteɪt/',
        meaning: '口述；命令',
        example: 'She dictated a letter to her assistant.',
        exampleZh: '她向助手口述了一封信。',
      },
      {
        word: 'dictionary',
        pos: 'n.',
        phonetic: '/ˈdɪkʃəneri/',
        meaning: '词典；字典',
        example: 'Look up the new word in the dictionary.',
        exampleZh: '在词典里查这个生词。',
      },
      {
        word: 'contradict',
        pos: 'v.',
        phonetic: '/ˌkɑːntrəˈdɪkt/',
        meaning: '反驳；与……矛盾',
        example: 'His actions contradict his words.',
        exampleZh: '他的行为与他的话相矛盾。',
      },
    ],
  },
  {
    id: 'ject',
    root: 'ject',
    meaning: '投掷',
    origin: '拉丁词根',
    words: [
      {
        word: 'reject',
        pos: 'v.',
        phonetic: '/rɪˈdʒekt/',
        meaning: '拒绝；排斥',
        example: 'She decided to reject the job offer.',
        exampleZh: '她决定拒绝这份工作邀请。',
      },
      {
        word: 'project',
        pos: 'n.',
        phonetic: '/ˈprɑːdʒekt/',
        meaning: '项目；工程',
        example: 'Our class is working on a science project.',
        exampleZh: '我们班正在做一个科学项目。',
      },
      {
        word: 'inject',
        pos: 'v.',
        phonetic: '/ɪnˈdʒekt/',
        meaning: '注射；注入',
        example: 'The nurse will inject the medicine.',
        exampleZh: '护士将注射药物。',
      },
      {
        word: 'subject',
        pos: 'n.',
        phonetic: '/ˈsʌbdʒɪkt/',
        meaning: '主题；科目',
        example: 'Math is my favorite subject.',
        exampleZh: '数学是我最喜欢的科目。',
      },
    ],
  },
  {
    id: 'vis',
    root: 'vis / vid',
    meaning: '看',
    origin: '拉丁词根',
    words: [
      {
        word: 'visible',
        pos: 'adj.',
        phonetic: '/ˈvɪzəbl/',
        meaning: '看得见的；明显的',
        example: 'The mountain is visible from my window.',
        exampleZh: '从我的窗户可以看见那座山。',
      },
      {
        word: 'vision',
        pos: 'n.',
        phonetic: '/ˈvɪʒn/',
        meaning: '视力；愿景',
        example: 'Good vision is important for driving.',
        exampleZh: '良好的视力对开车很重要。',
      },
      {
        word: 'video',
        pos: 'n.',
        phonetic: '/ˈvɪdioʊ/',
        meaning: '视频；录像',
        example: 'We watched a video about space.',
        exampleZh: '我们看了一个关于太空的视频。',
      },
      {
        word: 'provide',
        pos: 'v.',
        phonetic: '/prəˈvaɪd/',
        meaning: '提供；供给',
        example: 'The school provides free lunch for students.',
        exampleZh: '学校为学生提供免费午餐。',
      },
    ],
  },
  {
    id: 'aud',
    root: 'aud',
    meaning: '听',
    origin: '拉丁词根',
    words: [
      {
        word: 'audience',
        pos: 'n.',
        phonetic: '/ˈɔːdiəns/',
        meaning: '观众；听众',
        example: 'The audience clapped loudly after the show.',
        exampleZh: '演出结束后观众热烈鼓掌。',
      },
      {
        word: 'audio',
        pos: 'adj.',
        phonetic: '/ˈɔːdioʊ/',
        meaning: '音频的；声音的',
        example: 'Please check the audio settings first.',
        exampleZh: '请先检查音频设置。',
      },
      {
        word: 'audible',
        pos: 'adj.',
        phonetic: '/ˈɔːdəbl/',
        meaning: '听得见的',
        example: 'Her voice was barely audible in the crowd.',
        exampleZh: '在人群中，她的声音几乎听不见。',
      },
      {
        word: 'auditorium',
        pos: 'n.',
        phonetic: '/ˌɔːdɪˈtɔːriəm/',
        meaning: '礼堂；观众席',
        example: 'The concert was held in the school auditorium.',
        exampleZh: '音乐会在学校礼堂举行。',
      },
    ],
  },
  {
    id: 'scrib',
    root: 'scrib / script',
    meaning: '写',
    origin: '拉丁词根',
    words: [
      {
        word: 'describe',
        pos: 'v.',
        phonetic: '/dɪˈskraɪb/',
        meaning: '描述；形容',
        example: 'Can you describe your hometown?',
        exampleZh: '你能描述一下你的家乡吗？',
      },
      {
        word: 'subscribe',
        pos: 'v.',
        phonetic: '/səbˈskraɪb/',
        meaning: '订阅；认购',
        example: 'I subscribe to an English learning channel.',
        exampleZh: '我订阅了一个英语学习频道。',
      },
      {
        word: 'prescription',
        pos: 'n.',
        phonetic: '/prɪˈskrɪpʃn/',
        meaning: '处方；药方',
        example: 'The doctor wrote a prescription for me.',
        exampleZh: '医生给我开了处方。',
      },
      {
        word: 'transcript',
        pos: 'n.',
        phonetic: '/ˈtrænskrɪpt/',
        meaning: '成绩单；文字记录',
        example: 'She sent her transcript to the university.',
        exampleZh: '她把成绩单寄给了那所大学。',
      },
    ],
  },
  {
    id: 'cred',
    root: 'cred',
    meaning: '相信',
    origin: '拉丁词根',
    words: [
      {
        word: 'credit',
        pos: 'n.',
        phonetic: '/ˈkredɪt/',
        meaning: '信用；学分',
        example: 'You can pay for the course by credit card.',
        exampleZh: '你可以用信用卡支付课程费用。',
      },
      {
        word: 'incredible',
        pos: 'adj.',
        phonetic: '/ɪnˈkredəbl/',
        meaning: '难以置信的；极好的',
        example: 'The view from the top is incredible.',
        exampleZh: '山顶的景色令人难以置信。',
      },
      {
        word: 'credible',
        pos: 'adj.',
        phonetic: '/ˈkredəbl/',
        meaning: '可信的；可靠的',
        example: 'The witness gave a credible story.',
        exampleZh: '证人提供了一份可信的陈述。',
      },
      {
        word: 'credential',
        pos: 'n.',
        phonetic: '/krəˈdenʃl/',
        meaning: '资格证书；凭证',
        example: 'Teachers need proper credentials to work here.',
        exampleZh: '教师在这里工作需要合格的资格证书。',
      },
    ],
  },
  {
    id: 'bio',
    root: 'bio',
    meaning: '生命',
    origin: '希腊词根',
    words: [
      {
        word: 'biology',
        pos: 'n.',
        phonetic: '/baɪˈɑːlədʒi/',
        meaning: '生物学',
        example: 'Biology is the study of living things.',
        exampleZh: '生物学是研究生物的科学。',
      },
      {
        word: 'biography',
        pos: 'n.',
        phonetic: '/baɪˈɑːɡrəfi/',
        meaning: '传记',
        example: 'I am reading a biography of Einstein.',
        exampleZh: '我正在读爱因斯坦的传记。',
      },
      {
        word: 'antibiotic',
        pos: 'n.',
        phonetic: '/ˌæntibaɪˈɑːtɪk/',
        meaning: '抗生素',
        example: 'The doctor gave him an antibiotic.',
        exampleZh: '医生给了他一种抗生素。',
      },
      {
        word: 'biodiversity',
        pos: 'n.',
        phonetic: '/ˌbaɪoʊdaɪˈvɜːrsəti/',
        meaning: '生物多样性',
        example: 'The forest is famous for its biodiversity.',
        exampleZh: '这片森林以生物多样性闻名。',
      },
    ],
  },
  {
    id: 'tele',
    root: 'tele',
    meaning: '远',
    origin: '希腊词根',
    words: [
      {
        word: 'telephone',
        pos: 'n.',
        phonetic: '/ˈtelɪfoʊn/',
        meaning: '电话',
        example: 'She answered the telephone at once.',
        exampleZh: '她立刻接了电话。',
      },
      {
        word: 'television',
        pos: 'n.',
        phonetic: '/ˈtelɪvɪʒn/',
        meaning: '电视；电视机',
        example: 'We watched the match on television.',
        exampleZh: '我们在电视上看了比赛。',
      },
      {
        word: 'telescope',
        pos: 'n.',
        phonetic: '/ˈtelɪskoʊp/',
        meaning: '望远镜',
        example: 'He looked at the stars through a telescope.',
        exampleZh: '他用望远镜观察星星。',
      },
      {
        word: 'teleport',
        pos: 'v.',
        phonetic: '/ˈtelɪpɔːrt/',
        meaning: '（科幻中）瞬间移动',
        example: 'In the story, people can teleport to other planets.',
        exampleZh: '在故事里，人们可以瞬间移动到其他星球。',
      },
    ],
  },
  {
    id: 'graph',
    root: 'graph',
    meaning: '写 / 画',
    origin: '希腊词根',
    words: [
      {
        word: 'paragraph',
        pos: 'n.',
        phonetic: '/ˈpærəɡræf/',
        meaning: '段落',
        example: 'Start a new paragraph here.',
        exampleZh: '从这里开始新的一段。',
      },
      {
        word: 'photograph',
        pos: 'n.',
        phonetic: '/ˈfoʊtəɡræf/',
        meaning: '照片',
        example: 'He took a photograph of the sunset.',
        exampleZh: '他拍了一张日落的照片。',
      },
      {
        word: 'autograph',
        pos: 'n.',
        phonetic: '/ˈɔːtəɡræf/',
        meaning: '亲笔签名',
        example: "The fans asked for the singer's autograph.",
        exampleZh: '粉丝们索要歌手的亲笔签名。',
      },
      {
        word: 'graphics',
        pos: 'n.',
        phonetic: '/ˈɡræfɪks/',
        meaning: '图形；图像',
        example: 'The game has amazing graphics.',
        exampleZh: '这个游戏的画面非常棒。',
      },
    ],
  },
  {
    id: 'phon',
    root: 'phon',
    meaning: '声音',
    origin: '希腊词根',
    words: [
      {
        word: 'phone',
        pos: 'n.',
        phonetic: '/foʊn/',
        meaning: '电话；手机',
        example: 'My phone is out of battery.',
        exampleZh: '我的手机没电了。',
      },
      {
        word: 'microphone',
        pos: 'n.',
        phonetic: '/ˈmaɪkrəfoʊn/',
        meaning: '麦克风',
        example: 'Speak into the microphone, please.',
        exampleZh: '请对着麦克风说话。',
      },
      {
        word: 'symphony',
        pos: 'n.',
        phonetic: '/ˈsɪmfəni/',
        meaning: '交响乐',
        example: 'The symphony moved everyone in the hall.',
        exampleZh: '交响乐感动了礼堂里的每一个人。',
      },
      {
        word: 'phonetics',
        pos: 'n.',
        phonetic: '/fəˈnetɪks/',
        meaning: '语音学',
        example: 'Phonetics helps you pronounce words correctly.',
        exampleZh: '语音学帮助你正确发音。',
      },
    ],
  },
  {
    id: 'geo',
    root: 'geo',
    meaning: '地球 / 土地',
    origin: '希腊词根',
    words: [
      {
        word: 'geography',
        pos: 'n.',
        phonetic: '/dʒiˈɑːɡrəfi/',
        meaning: '地理学',
        example: 'We study geography in social science class.',
        exampleZh: '我们在社会科学课上学习地理。',
      },
      {
        word: 'geology',
        pos: 'n.',
        phonetic: '/dʒiˈɑːlədʒi/',
        meaning: '地质学',
        example: 'Geology explains how rocks are formed.',
        exampleZh: '地质学解释了岩石是如何形成的。',
      },
      {
        word: 'geometry',
        pos: 'n.',
        phonetic: '/dʒiˈɑːmətri/',
        meaning: '几何学',
        example: 'Geometry is about shapes and space.',
        exampleZh: '几何学研究形状和空间。',
      },
      {
        word: 'geocentric',
        pos: 'adj.',
        phonetic: '/ˌdʒiːoʊˈsentrɪk/',
        meaning: '地心说的',
        example: 'People once believed in the geocentric model.',
        exampleZh: '人们曾经相信地心说模型。',
      },
    ],
  },
  {
    id: 'chron',
    root: 'chron',
    meaning: '时间',
    origin: '希腊词根',
    words: [
      {
        word: 'chronic',
        pos: 'adj.',
        phonetic: '/ˈkrɑːnɪk/',
        meaning: '慢性的；长期的',
        example: 'He suffers from chronic back pain.',
        exampleZh: '他患有慢性背痛。',
      },
      {
        word: 'synchronize',
        pos: 'v.',
        phonetic: '/ˈsɪŋkrənaɪz/',
        meaning: '使同步',
        example: 'Please synchronize your calendar with mine.',
        exampleZh: '请把你的日历与我的同步。',
      },
      {
        word: 'chronology',
        pos: 'n.',
        phonetic: '/krəˈnɑːlədʒi/',
        meaning: '年代顺序',
        example: 'The book lists events in chronology.',
        exampleZh: '这本书按年代顺序列出事件。',
      },
      {
        word: 'chronicle',
        pos: 'n.',
        phonetic: '/ˈkrɑːnɪkl/',
        meaning: '编年史；记事',
        example: 'The film is a chronicle of the war.',
        exampleZh: '这部电影是一部战争编年史。',
      },
    ],
  },
  {
    id: 'pre',
    root: 'pre-',
    meaning: '在前 / 预先',
    origin: '前缀',
    words: [
      {
        word: 'preview',
        pos: 'n.',
        phonetic: '/ˈpriːvjuː/',
        meaning: '预览；预习',
        example: "Let's preview the lesson before class.",
        exampleZh: '上课前我们先预习一下课程。',
      },
      {
        word: 'prepare',
        pos: 'v.',
        phonetic: '/prɪˈper/',
        meaning: '准备',
        example: 'She prepared dinner for the family.',
        exampleZh: '她为家人准备了晚餐。',
      },
      {
        word: 'prevent',
        pos: 'v.',
        phonetic: '/prɪˈvent/',
        meaning: '阻止；预防',
        example: 'Washing hands can prevent illness.',
        exampleZh: '洗手可以预防疾病。',
      },
      {
        word: 'prehistoric',
        pos: 'adj.',
        phonetic: '/ˌpriːhɪˈstɔːrɪk/',
        meaning: '史前的',
        example: 'They found prehistoric cave paintings.',
        exampleZh: '他们发现了史前洞穴壁画。',
      },
    ],
  },
  {
    id: 're',
    root: 're-',
    meaning: '再次 / 回',
    origin: '前缀',
    words: [
      {
        word: 'return',
        pos: 'v.',
        phonetic: '/rɪˈtɜːrn/',
        meaning: '返回；归还',
        example: 'Please return the book to the library.',
        exampleZh: '请把书还给图书馆。',
      },
      {
        word: 'review',
        pos: 'v.',
        phonetic: '/rɪˈvjuː/',
        meaning: '复习；评论',
        example: 'I review my notes before every exam.',
        exampleZh: '每次考试前我都会复习笔记。',
      },
      {
        word: 'rebuild',
        pos: 'v.',
        phonetic: '/ˌriːˈbɪld/',
        meaning: '重建',
        example: 'They plan to rebuild the old bridge.',
        exampleZh: '他们计划重建这座旧桥。',
      },
      {
        word: 'recall',
        pos: 'v.',
        phonetic: '/rɪˈkɔːl/',
        meaning: '回忆起；召回',
        example: 'I cannot recall his name.',
        exampleZh: '我想不起他的名字了。',
      },
    ],
  },
  {
    id: 'dis',
    root: 'dis-',
    meaning: '否定 / 分离',
    origin: '前缀',
    words: [
      {
        word: 'disagree',
        pos: 'v.',
        phonetic: '/ˌdɪsəˈɡriː/',
        meaning: '不同意',
        example: 'I disagree with his plan.',
        exampleZh: '我不同意他的计划。',
      },
      {
        word: 'discover',
        pos: 'v.',
        phonetic: '/dɪˈskʌvər/',
        meaning: '发现',
        example: 'Scientists discover new species every year.',
        exampleZh: '科学家每年都会发现新物种。',
      },
      {
        word: 'disappear',
        pos: 'v.',
        phonetic: '/ˌdɪsəˈpɪr/',
        meaning: '消失',
        example: 'The sun disappeared behind the clouds.',
        exampleZh: '太阳消失在云层后面。',
      },
      {
        word: 'disconnect',
        pos: 'v.',
        phonetic: '/ˌdɪskəˈnekt/',
        meaning: '断开；使分离',
        example: 'Remember to disconnect the charger.',
        exampleZh: '记得拔掉充电器。',
      },
    ],
  },
  {
    id: 'able',
    root: '-able',
    meaning: '能够……的',
    origin: '后缀',
    words: [
      {
        word: 'comfortable',
        pos: 'adj.',
        phonetic: '/ˈkʌmftəbl/',
        meaning: '舒适的',
        example: 'This sofa is very comfortable.',
        exampleZh: '这张沙发非常舒适。',
      },
      {
        word: 'reliable',
        pos: 'adj.',
        phonetic: '/rɪˈlaɪəbl/',
        meaning: '可靠的',
        example: 'She is a reliable friend.',
        exampleZh: '她是一个可靠的朋友。',
      },
      {
        word: 'remarkable',
        pos: 'adj.',
        phonetic: '/rɪˈmɑːrkəbl/',
        meaning: '非凡的；显著的',
        example: 'He made remarkable progress in English.',
        exampleZh: '他的英语取得了显著进步。',
      },
      {
        word: 'adaptable',
        pos: 'adj.',
        phonetic: '/əˈdæptəbl/',
        meaning: '适应性强的',
        example: 'Children are usually adaptable to new places.',
        exampleZh: '孩子们通常能适应新环境。',
      },
    ],
  },
  {
    id: 'ful',
    root: '-ful',
    meaning: '充满……的',
    origin: '后缀',
    words: [
      {
        word: 'beautiful',
        pos: 'adj.',
        phonetic: '/ˈbjuːtɪfl/',
        meaning: '美丽的',
        example: 'What a beautiful garden!',
        exampleZh: '多么美丽的花园啊！',
      },
      {
        word: 'helpful',
        pos: 'adj.',
        phonetic: '/ˈhelpfl/',
        meaning: '有帮助的',
        example: 'Your advice was very helpful.',
        exampleZh: '你的建议非常有帮助。',
      },
      {
        word: 'grateful',
        pos: 'adj.',
        phonetic: '/ˈɡreɪtfl/',
        meaning: '感激的',
        example: 'I am grateful for your support.',
        exampleZh: '我感激你的支持。',
      },
      {
        word: 'powerful',
        pos: 'adj.',
        phonetic: '/ˈpaʊərfl/',
        meaning: '强大的；有力的',
        example: 'Music has a powerful effect on people.',
        exampleZh: '音乐对人有强大的影响。',
      },
    ],
  },
  {
    id: 'less',
    root: '-less',
    meaning: '没有……的',
    origin: '后缀',
    words: [
      {
        word: 'careless',
        pos: 'adj.',
        phonetic: '/ˈkerləs/',
        meaning: '粗心的',
        example: 'A careless mistake cost him the game.',
        exampleZh: '一个粗心的错误让他输掉了比赛。',
      },
      {
        word: 'hopeless',
        pos: 'adj.',
        phonetic: '/ˈhoʊpləs/',
        meaning: '绝望的；无望的',
        example: 'Do not feel hopeless when you fail.',
        exampleZh: '失败时不要感到绝望。',
      },
      {
        word: 'fearless',
        pos: 'adj.',
        phonetic: '/ˈfɪrləs/',
        meaning: '无畏的',
        example: 'The fearless firefighter saved the child.',
        exampleZh: '那位无畏的消防员救了孩子。',
      },
      {
        word: 'endless',
        pos: 'adj.',
        phonetic: '/ˈendləs/',
        meaning: '无尽的',
        example: 'The desert seemed endless.',
        exampleZh: '沙漠似乎没有尽头。',
      },
    ],
  },
];

const keywordLabel = (search: string, count: number): string => {
  if (search.trim()) return `找到 ${count} 个词根`;
  return count === ROOTS.length ? `共 ${ROOTS.length} 个词根` : `当前分类 ${count} 个词根`;
};

const ORIGIN_STYLES: Record<RootCategory, string> = {
  拉丁词根: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
  希腊词根: 'bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300',
  前缀: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
  后缀: 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300',
};

const WordFamilyPage: React.FC = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category>('全部');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  const filteredRoots = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return ROOTS.filter((root) => {
      const matchCategory = category === '全部' || root.origin === category;
      if (!matchCategory) return false;
      if (!keyword) return true;
      return (
        root.root.toLowerCase().includes(keyword) ||
        root.meaning.toLowerCase().includes(keyword) ||
        root.words.some(
          (w) =>
            w.word.toLowerCase().includes(keyword) ||
            w.meaning.toLowerCase().includes(keyword)
        )
      );
    });
  }, [search, category]);

  const toggleRoot = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title="词族学习" />

      <PageContainer width="wide">
        <PageHeader title={t('wordFamily.title', '词族学习')} subtitle={t('wordFamily.subtitle', '高效学习，每天进步一点点')} icon={<Sparkles className="w-5 h-5" />} />

        <div className="flex items-start gap-3 p-4 rounded-card bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg mb-5">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-semibold mb-1">什么是词族？</h2>
            <p className="text-sm text-white/85 leading-relaxed">
              掌握一个词根，记住一串单词
            </p>
          </div>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="搜索词根、含义或衍生词..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {CATEGORIES.map((item) => (
            <Button variant="ghost"
              key={item}
              onClick={() => setCategory(item)}
              className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                category === item
                  ? 'bg-indigo-600 text-white dark:text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-indigo-100 dark:hover:bg-gray-600'
              }`}
            >
              {item}
            </Button>
          ))}
        </div>

        <p className="text-sm text-text-muted mb-4">
          {keywordLabel(search, filteredRoots.length)}
        </p>

        {loading ? <VocabularySkeleton /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 xl:gap-4">
          {filteredRoots.map((root) => {
            const isExpanded = expandedId === root.id;
            return (
              <React.Fragment key={root.id}>
                <Button variant="outline"
                  onClick={() => toggleRoot(root.id)}
                  className={`text-left bg-white dark:bg-gray-800 rounded-card p-4 border shadow-e1 transition-all ${
                    isExpanded
                      ? 'border-indigo-400 dark:border-indigo-500 ring-2 ring-indigo-200 dark:ring-indigo-900'
                      : 'border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                      {root.root}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-text-muted transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-text-muted">{root.meaning}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${ORIGIN_STYLES[root.origin]}`}
                    >
                      {root.origin}
                    </span>
                    <span className="text-xs text-text-muted">
                      衍生词 {root.words.length} 个
                    </span>
                  </div>
                </Button>

                {isExpanded && (
                  <div className="col-span-1 sm:col-span-2 xl:col-span-3 bg-white dark:bg-gray-800 rounded-card border border-indigo-100 dark:border-indigo-900 shadow-e1 p-4 sm:p-5 transition-shadow hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 min-w-0">
                        <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                        <h3 className="font-semibold text-gray-800 dark:text-gray-100 truncate">
                          {root.root} · {root.meaning}
                        </h3>
                      </div>
                      <Button variant="ghost"
                        onClick={() => setExpandedId(null)}
                        aria-label="收起详情"
                        className="p-1.5 rounded-full text-text-muted hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-3">
                      {root.words.map((item) => (
                        <div
                          key={item.word}
                          className="p-3 rounded-control bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-700"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-gray-800 dark:text-gray-100">
                              {item.word}
                            </span>
                            <span className="text-xs px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                              {item.pos}
                            </span>
                            <span className="text-xs text-text-muted">
                              {item.phonetic}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-text-muted mt-1">
                            {item.meaning}
                          </p>
                          <p className="text-sm text-text-muted mt-2 italic">
                            {item.example}
                          </p>
                          <p className="text-sm text-text-muted">
                            {item.exampleZh}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
        )}

        {!loading && filteredRoots.length === 0 && (
          <EmptyState
            icon={<Search className="w-12 h-12" />}
            title={t('wordFamily.emptyTitle', '未找到匹配的词根')}
            description={t('wordFamily.emptyDesc', '换个关键词或切换分类再试试')}
            action={{ label: t('wordFamily.reset', '清空搜索'), onClick: () => setSearch('') }}
          />
        )}
      </PageContainer>

    </div>
  );
};

export default WordFamilyPage;
