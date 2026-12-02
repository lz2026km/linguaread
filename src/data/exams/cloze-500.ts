import { dedupeClozeTests } from './generatorDedupe';

export interface ClozeTest500 {
  id: string;
  text: string;
  textZh: string;
  blank: string;
  options: string[];
  level: 'elementary' | 'junior' | 'senior' | 'university';
  category: string;
  explanation: string;
  explanationZh: string;
}

const generateCloze = (
  id: string,
  text: string,
  textZh: string,
  blank: string,
  options: string[],
  level: ClozeTest500['level'],
  category: string,
  explanation: string,
  explanationZh: string
): ClozeTest500 => ({ id, text, textZh, blank, options, level, category, explanation, explanationZh });

export const clozeTests500: ClozeTest500[] = [
  generateCloze('cl501', 'The cat is sleeping ___ the sofa.', '猫正在沙发___睡觉。', 'on', ['on', 'in', 'at', 'by'], 'elementary', 'preposition', 'Use on for surfaces', '表面上用on'),
  generateCloze('cl502', 'She has been studying English ___ five years.', '她学英语已经___五年了。', 'for', ['for', 'since', 'during', 'within'], 'elementary', 'tense', 'For + duration', 'for后接时间段'),
  generateCloze('cl503', 'If it rains tomorrow, we ___ stay home.', '如果明天下雨，我们就待在家里。', 'will', ['will', 'would', 'shall', 'should'], 'elementary', 'conditional', 'First conditional uses will', '第一条件句用will'),
  generateCloze('cl504', 'He ___ to the gym every morning.', '他每天早上去健身房。', 'goes', ['goes', 'go', 'going', 'went'], 'elementary', 'tense', 'Present simple for habits', '习惯用一般现在时'),
  generateCloze('cl505', 'The book ___ on the table belongs to my sister.', '桌子上那本书是我妹妹的。', 'that', ['that', 'which', 'who', 'whose'], 'junior', 'relative_clause', 'That introduces defining clauses', 'that引导限定性从句'),
  generateCloze('cl506', 'By next year, I ___ here for ten years.', '到明年，我就在这里十年了。', 'will have lived', ['will have lived', 'will live', 'have lived', 'am living'], 'senior', 'tense', 'Future perfect for duration', '将来完成时表示持续'),
  generateCloze('cl507', 'The scientist made a ___ discovery.', '科学家做出了___的发现。', 'groundbreaking', ['groundbreaking', 'break', 'groundbreak', 'breaking'], 'senior', 'vocabulary', 'Groundbreaking means innovative', 'groundbreaking意为创新性'),
  generateCloze('cl508', 'She is ___ intelligent than her brother.', '她比她哥哥更___。', 'more', ['more', 'most', 'much', 'very'], 'junior', 'comparison', 'Comparative with more', '比较级用more'),
  generateCloze('cl509', 'I wish I ___ more time to read.', '我希望我有更多时间读书。', 'had', ['had', 'have', 'will have', 'would have'], 'senior', 'subjunctive', 'Wish + past subjunctive', 'wish后接过去时虚拟'),
  generateCloze('cl510', 'The children are excited ___ going to the park.', '孩子们对去公园感到兴奋。', 'about', ['about', 'for', 'with', 'from'], 'junior', 'preposition', 'Excited about', '对...感到兴奋'),
  generateCloze('cl511', 'Neither he nor his friends ___ coming to the party.', '他和他的朋友们都不来参加聚会。', 'are', ['are', 'is', 'were', 'was'], 'junior', 'agreement', 'Verb agrees with nearest subject', '动词与最近主语一致'),
  generateCloze('cl512', 'The report must ___ completed by Friday.', '报告必须在周五前完成。', 'be', ['be', 'been', 'being', 'is'], 'senior', 'passive', 'Modal + be + past participle', '情态动词+be+过去分词'),
  generateCloze('cl513', 'Hardly ___ the room when the phone rang.', '他刚进房间电话就响了。', 'had he entered', ['had he entered', 'he entered', 'did he enter', 'he had entered'], 'university', 'inversion', 'Inversion after hardly', 'hardly后倒装'),
  generateCloze('cl514', 'She speaks English with a perfect London ___.', '她说英语带有完美的伦敦___。', 'accent', ['accent', 'tone', 'sound', 'voice'], 'junior', 'vocabulary', 'Accent for pronunciation style', 'accent指口音'),
  generateCloze('cl515', 'The project was completed ahead of ___.', '项目提前___完成。', 'schedule', ['schedule', 'time', 'plan', 'order'], 'senior', 'vocabulary', 'Ahead of schedule', '提前于计划'),
  generateCloze('cl516', 'You ___ have seen him yesterday; he was abroad.', '你昨天不可能见到他，他在国外。', 'couldn\'t', ['couldn\'t', 'shouldn\'t', 'mustn\'t', 'needn\'t'], 'senior', 'modal', 'Couldn\'t have for impossibility', 'couldn\'t have表示不可能'),
  generateCloze('cl517', 'The number of students in this school ___ increasing.', '这所学校的学生数量在增加。', 'is', ['is', 'are', 'has', 'have'], 'junior', 'agreement', 'The number takes singular verb', 'the number后接单数'),
  generateCloze('cl518', 'She suggested ___ to the new restaurant.', '她建议去新餐厅。', 'going', ['going', 'to go', 'go', 'gone'], 'senior', 'gerund', 'Suggest + gerund', 'suggest后接动名词'),
  generateCloze('cl519', 'It is high time we ___ action.', '现在是我们采取行动的时候了。', 'took', ['took', 'take', 'taken', 'taking'], 'university', 'subjunctive', 'It is time + past subjunctive', '是时候+过去虚拟'),
  generateCloze('cl520', 'The company plans to ___ its operations overseas.', '公司计划___海外业务。', 'expand', ['expand', 'extension', 'extensive', 'expanding'], 'senior', 'vocabulary', 'Expand means grow', 'expand意为扩展'),
  generateCloze('cl521', '___ the weather improves, we will cancel the trip.', '___天气好转，我们就取消旅行。', 'Unless', ['Unless', 'If', 'When', 'Because'], 'senior', 'conditional', 'Unless means if not', 'unless意为如果不'),
  generateCloze('cl522', 'He is ___ of the two brothers.', '他是两兄弟中___的一个。', 'the taller', ['the taller', 'taller', 'tallest', 'more tall'], 'junior', 'comparison', 'Comparative of two', '两者比较用比较级'),
  generateCloze('cl523', 'The patient ___ from a serious illness.', '病人从重病中___。', 'recovered', ['recovered', 'recovery', 'recovers', 'recovering'], 'senior', 'vocabulary', 'Recover from illness', '从疾病中康复'),
  generateCloze('cl524', 'I would rather you ___ that again.', '我宁愿你不要再做那件事。', 'didn\'t do', ['didn\'t do', 'don\'t do', 'won\'t do', 'not do'], 'university', 'subjunctive', 'Would rather + past subjunctive', '宁愿...过去虚拟'),
  generateCloze('cl525', 'She has a ___ for languages.', '她有语言___。', 'talent', ['talent', 'talented', 'tally', 'tale'], 'junior', 'vocabulary', 'Have a talent for', '有...天赋'),
  generateCloze('cl526', 'The meeting has been ___ until next Monday.', '会议已___到下周一。', 'postponed', ['postponed', 'postpone', 'posting', 'postponing'], 'senior', 'vocabulary', 'Postpone means delay', 'postpone意为推迟'),
  generateCloze('cl527', 'By the time you arrive, dinner ___ ready.', '你到达时，晚餐将___好。', 'will be', ['will be', 'will have been', 'is', 'has been'], 'junior', 'tense', 'Future simple for prediction', '一般将来时表预测'),
  generateCloze('cl528', 'The politician made a ___ speech.', '政治家发表了___的演讲。', 'compelling', ['compelling', 'compel', 'compelled', 'compellingly'], 'senior', 'vocabulary', 'Compelling means persuasive', 'compelling意为有说服力'),
  generateCloze('cl529', 'There is a strong ___ between smoking and cancer.', '吸烟和癌症之间有很强的___。', 'correlation', ['correlation', 'correlate', 'correlated', 'correlations'], 'university', 'vocabulary', 'Correlation is statistical relation', 'correlation为统计关系'),
  generateCloze('cl530', 'He ___ her since they met at university.', '自从大学相识后他就___她。', 'has known', ['has known', 'knows', 'knew', 'had known'], 'senior', 'tense', 'Present perfect for ongoing action', '现在完成时表持续'),
  generateCloze('cl531', 'She is interested ___ ancient history.', '她对古代历史感兴趣。', 'in', ['in', 'on', 'at', 'for'], 'junior', 'preposition', 'Interested in', '对...感兴趣'),
  generateCloze('cl532', 'The new policy will ___ effect next month.', '新政策下个月___生效。', 'take', ['take', 'make', 'have', 'get'], 'senior', 'vocabulary', 'Take effect', '生效'),
  generateCloze('cl533', 'I wish I ___ harder when I was young.', '我希望年轻时学习更努力。', 'had studied', ['had studied', 'studied', 'have studied', 'would study'], 'university', 'subjunctive', 'Wish + past perfect subjunctive', 'wish后接过去完成虚拟'),
  generateCloze('cl534', '___ from the top of the mountain is breathtaking.', '从山顶___的景色令人叹为观止。', 'The view', ['The view', 'View', 'Views', 'Viewing'], 'junior', 'grammar', 'Noun phrase as subject', '名词短语作主语'),
  generateCloze('cl535', 'The teacher made us ___ the poem aloud.', '老师让我们大声朗读这首诗。', 'read', ['read', 'to read', 'reading', 'reads'], 'junior', 'infinitive', 'Make + bare infinitive', 'make后接原形不定式'),
  generateCloze('cl536', 'This is the book ___ I told you about.', '这就是我告诉你的那本书。', 'that', ['that', 'which', 'what', 'who'], 'junior', 'relative_clause', 'That for object in defining clause', 'that在限定性从句中作宾语'),
  generateCloze('cl537', 'The research ___ that exercise improves memory.', '研究表明运动改善记忆。', 'suggests', ['suggests', 'suggest', 'suggested', 'suggesting'], 'senior', 'tense', 'Present simple for findings', '研究发现用一般现在时'),
  generateCloze('cl538', 'She has been working here ___ 2015.', '她从2015年___就在这里工作。', 'since', ['since', 'for', 'from', 'during'], 'junior', 'tense', 'Since + point in time', 'since后接时间点'),
  generateCloze('cl539', 'He denied ___ the money.', '他否认___钱。', 'stealing', ['stealing', 'to steal', 'stole', 'steal'], 'senior', 'gerund', 'Deny + gerund', 'deny后接动名词'),
  generateCloze('cl540', 'The population of Tokyo ___ than that of London.', '东京的人口___伦敦。', 'is larger', ['is larger', 'larger', 'is more large', 'is largest'], 'junior', 'comparison', 'Comparative with larger', '比较级用larger'),
  generateCloze('cl541', '___ it be true, we would be in trouble.', '___是真的，我们就有麻烦了。', 'Should', ['Should', 'If', 'When', 'Unless'], 'university', 'subjunctive', 'Should for formal condition', 'should表示正式条件'),
  generateCloze('cl542', 'The book is divided ___ five chapters.', '这本书分为五章。', 'into', ['into', 'in', 'to', 'by'], 'junior', 'preposition', 'Divided into', '分为'),
  generateCloze('cl543', 'I am looking forward ___ you next week.', '我期待下周见到你。', 'to seeing', ['to seeing', 'seeing', 'to see', 'see'], 'junior', 'gerund', 'Look forward to + gerund', '期待后接动名词'),
  generateCloze('cl544', 'She ___ on her thesis for two years.', '她写论文已经___两年了。', 'has been working', ['has been working', 'is working', 'worked', 'works'], 'senior', 'tense', 'Present perfect continuous', '现在完成进行时'),
  generateCloze('cl545', 'The hotel offers a ___ view of the ocean.', '酒店提供___的海景。', 'panoramic', ['panoramic', 'panorama', 'panoramas', 'panoramically'], 'senior', 'vocabulary', 'Panoramic means wide view', 'panoramic意为全景'),
  generateCloze('cl546', 'He behaves as if he ___ the boss.', '他的举止好像他是老板。', 'were', ['were', 'is', 'be', 'has been'], 'university', 'subjunctive', 'As if + subjunctive', '好像...虚拟'),
  generateCloze('cl547', 'The children were punished ___ lying.', '孩子们因撒谎而___。', 'for', ['for', 'of', 'to', 'with'], 'junior', 'preposition', 'Punished for', '因...受罚'),
  generateCloze('cl548', 'I ___ to Paris three times this year.', '我今年去过巴黎三次。', 'have been', ['have been', 'went', 'am going', 'had been'], 'senior', 'tense', 'Present perfect for experience', '现在完成时表经历'),
  generateCloze('cl549', 'The detective gathered enough ___ to solve the case.', '侦探收集了足够的___来破案。', 'evidence', ['evidence', 'evident', 'evidently', 'evidences'], 'senior', 'vocabulary', 'Evidence is uncountable', 'evidence为不可数名词'),
  generateCloze('cl550', 'She is good ___ playing the piano.', '她擅长弹钢琴。', 'at', ['at', 'in', 'on', 'with'], 'elementary', 'preposition', 'Good at', '擅长'),
  generateCloze('cl551', 'The train ___ at 8:30 every morning.', '火车每天早上8:30___。', 'leaves', ['leaves', 'leave', 'leaving', 'left'], 'elementary', 'tense', 'Present simple for schedule', '时刻表用一般现在时'),
  generateCloze('cl552', 'Could you tell me where ___ station is?', '你能告诉我___车站在哪里吗？', 'the', ['the', 'a', 'an', 'some'], 'elementary', 'article', 'The for specific station', '特定车站用the'),
  generateCloze('cl553', 'There are ___ students in the library today.', '今天图书馆里有___学生。', 'many', ['many', 'much', 'few', 'any'], 'elementary', 'quantifier', 'Many for countable', 'many修饰可数'),
  generateCloze('cl554', 'My brother is ___ than me.', '我哥哥比我___。', 'taller', ['taller', 'more tall', 'most tall', 'tall'], 'elementary', 'comparison', 'Taller for comparative', '比较级用taller'),
  generateCloze('cl555', 'She ___ her homework before dinner.', '她在晚餐前完成了作业。', 'finished', ['finished', 'finishes', 'finishing', 'finish'], 'elementary', 'tense', 'Past simple for completed action', '过去时表完成'),
  generateCloze('cl556', 'I ___ coffee, but I prefer tea.', '我___咖啡，但我更喜欢茶。', 'don\'t mind', ['don\'t mind', 'not mind', 'don\'t minds', 'no mind'], 'junior', 'vocabulary', 'Don\'t mind means tolerate', '不介意'),
  generateCloze('cl557', 'The movie was so ___ that I fell asleep.', '电影太___以至于我睡着了。', 'boring', ['boring', 'bored', 'boredom', 'bore'], 'junior', 'vocabulary', 'Boring for the cause', 'boring指令人感到无聊的'),
  generateCloze('cl558', 'He ___ for the company since 2010.', '他从2010年起就___这家公司。', 'has worked', ['has worked', 'worked', 'works', 'is working'], 'senior', 'tense', 'Present perfect for duration', '现在完成时表持续'),
  generateCloze('cl559', 'By tomorrow morning, she ___ for three days.', '到明天早上，她就___三天了。', 'will have been running', ['will have been running', 'will run', 'will be running', 'runs'], 'university', 'tense', 'Future perfect continuous', '将来完成进行时'),
  generateCloze('cl560', 'The economy has shown ___ signs of recovery.', '经济已显示出复苏的___迹象。', 'encouraging', ['encouraging', 'encourage', 'encouraged', 'encouragement'], 'senior', 'vocabulary', 'Encouraging means hopeful', '令人鼓舞的'),
  generateCloze('cl561', 'She speaks ___ Chinese and a little English.', '她___说中文和一点点英语。', 'fluently', ['fluently', 'fluent', 'fluency', 'more fluent'], 'junior', 'adverb', 'Adverb modifies verb', '副词修饰动词'),
  generateCloze('cl562', 'The new laws will come into ___ next month.', '新法律下个月生效。', 'force', ['force', 'effect', 'power', 'action'], 'senior', 'vocabulary', 'Come into force', '生效'),
  generateCloze('cl563', 'He ___ known the truth all along.', '他一直都___真相。', 'had', ['had', 'has', 'knew', 'have'], 'senior', 'tense', 'Past perfect for earlier past', '过去完成时表过去的过去'),
  generateCloze('cl564', 'It is no use ___ over spilt milk.', '覆水难收，___无益。', 'crying', ['crying', 'to cry', 'cry', 'cried'], 'senior', 'gerund', 'It is no use + gerund', '做...无用'),
  generateCloze('cl565', 'The professor is ___ in his field.', '教授在他的领域是___。', 'renowned', ['renowned', 'renown', 'renowning', 'renownedly'], 'senior', 'vocabulary', 'Renowned means famous', 'renowned意为著名'),
  generateCloze('cl566', '___ I known, I would have helped.', '___我知道了，我就会帮忙了。', 'Had', ['Had', 'If', 'When', 'Should'], 'university', 'conditional', 'Past unreal conditional', '与过去事实相反'),
  generateCloze('cl567', 'The results are ___ than expected.', '结果比预期___。', 'better', ['better', 'good', 'best', 'more good'], 'junior', 'comparison', 'Better is irregular comparative', 'better为不规则比较级'),
  generateCloze('cl568', 'He gave a ___ description of the event.', '他对事件进行了___描述。', 'vivid', ['vivid', 'vividly', 'vividness', 'vivids'], 'senior', 'vocabulary', 'Vivid means clear and detailed', 'vivid意为生动'),
  generateCloze('cl569', 'She ___ here by the time you get back.', '你回来时她就___。', 'will have arrived', ['will have arrived', 'will arrive', 'arrives', 'has arrived'], 'senior', 'tense', 'Future perfect', '将来完成时'),
  generateCloze('cl570', 'The witness was ___ to testify in court.', '证人被___在法庭上作证。', 'compelled', ['compelled', 'compel', 'compelling', 'compels'], 'university', 'passive', 'Passive with compelled', '被迫'),
  generateCloze('cl571', 'I don\'t have ___ money left.', '我没有___钱剩下了。', 'any', ['any', 'some', 'many', 'much'], 'elementary', 'quantifier', 'Any in negatives', '否定句用any'),
  generateCloze('cl572', 'She has ___ friends than I do.', '她的朋友比我的___。', 'fewer', ['fewer', 'less', 'smaller', 'lesser'], 'junior', 'comparison', 'Fewer for countable', 'fewer修饰可数'),
  generateCloze('cl573', 'He is the ___ intelligent student in class.', '他是班上___聪明的学生。', 'most', ['most', 'more', 'much', 'very'], 'junior', 'comparison', 'Most for superlative', '最高级用most'),
  generateCloze('cl574', '___ you study, ___ you learn.', '你学习越___，学到的就越多。', 'The harder / the more', ['The harder / the more', 'Harder / more', 'Hardest / most', 'The hard / the much'], 'junior', 'comparative', 'The more...the more', '越...越...'),
  generateCloze('cl575', 'The meeting has been ___ till next week.', '会议已___到下周。', 'put off', ['put off', 'put on', 'put up', 'put in'], 'senior', 'phrasal', 'Put off means postpone', 'put off意为推迟'),
  generateCloze('cl576', 'I ___ have told him the truth.', '我本应该告诉他真相。', 'should', ['should', 'must', 'need', 'could'], 'senior', 'modal', 'Should have for past regret', 'should have表过去遗憾'),
  generateCloze('cl577', 'She is ___ of spiders.', '她害怕蜘蛛。', 'afraid', ['afraid', 'fear', 'scared', 'frightened'], 'junior', 'vocabulary', 'Afraid of', '害怕'),
  generateCloze('cl578', 'He works ___ a doctor at the hospital.', '他在医院___医生。', 'as', ['as', 'like', 'for', 'with'], 'junior', 'preposition', 'Work as', '作为...工作'),
  generateCloze('cl579', 'The children are looking forward ___ the holiday.', '孩子们期待假期的到来。', 'to', ['to', 'for', 'in', 'at'], 'junior', 'preposition', 'Look forward to', '期待'),
  generateCloze('cl580', 'The scientist ___ a new theory.', '科学家___了一个新理论。', 'put forward', ['put forward', 'put off', 'put up', 'put in'], 'senior', 'phrasal', 'Put forward a theory', '提出理论'),
  generateCloze('cl581', 'I have been waiting ___ two hours.', '我已经等了两小时。', 'for', ['for', 'since', 'during', 'while'], 'junior', 'tense', 'For + duration', 'for后接时间段'),
  generateCloze('cl582', 'The teacher told us ___ quietly.', '老师让我们保持安静。', 'to keep', ['to keep', 'keep', 'keeping', 'kept'], 'junior', 'infinitive', 'Tell + object + to infinitive', 'tell后接不定式'),
  generateCloze('cl583', 'She ___ a beautiful voice.', '她有___的嗓音。', 'has', ['has', 'have', 'having', 'had'], 'elementary', 'verb', 'Has for possession', 'has表拥有'),
  generateCloze('cl584', 'We ___ to the beach every summer.', '我们每年夏天___海滩。', 'go', ['go', 'goes', 'going', 'went'], 'elementary', 'tense', 'Present simple for routine', '习惯用一般现在时'),
  generateCloze('cl585', 'He ___ in this city since he was born.', '他从出生起就___这座城市。', 'has lived', ['has lived', 'lived', 'lives', 'is living'], 'junior', 'tense', 'Present perfect for life duration', '现在完成时表生活持续'),
  generateCloze('cl586', 'The problem is too ___ for me to solve.', '这个问题对我来说太___了。', 'difficult', ['difficult', 'difficulty', 'difficulties', 'difficultly'], 'junior', 'adjective', 'Too + adjective + to', '太...而不能'),
  generateCloze('cl587', 'I ___ my keys; can you help me find them?', '我___钥匙了，你能帮我找找吗？', 'have lost', ['have lost', 'lost', 'am losing', 'lose'], 'junior', 'tense', 'Present perfect for lost items', '现在完成时表丢失'),
  generateCloze('cl588', 'She ___ a great interest in music.', '她对音乐___极大兴趣。', 'takes', ['takes', 'makes', 'has', 'gives'], 'senior', 'collocation', 'Take an interest in', '对...感兴趣'),
  generateCloze('cl589', 'The doctor advised him ___ smoking.', '医生建议他戒烟。', 'to quit', ['to quit', 'quit', 'quitting', 'quits'], 'senior', 'infinitive', 'Advise + to infinitive', 'advise后接不定式'),
  generateCloze('cl590', 'He made ___ that he was angry.', '他___自己很生气。', 'clear', ['clear', 'clearly', 'clearness', 'clearer'], 'senior', 'adjective', 'Make clear', '表明'),
  generateCloze('cl591', 'The students were ___ by the teacher\'s lecture.', '学生们被老师的讲座___。', 'inspired', ['inspired', 'inspiring', 'inspire', 'inspires'], 'senior', 'passive', 'Past participle in passive', '过去分词表被动'),
  generateCloze('cl592', '___ the rain, we went for a walk.', '___下雨，我们还是去散步了。', 'Despite', ['Despite', 'Because', 'Although', 'Since'], 'senior', 'preposition', 'Despite + noun', '尽管'),
  generateCloze('cl593', 'I ___ to the radio when the phone rang.', '电话响的时候我正在听收音机。', 'was listening', ['was listening', 'listened', 'am listening', 'had listened'], 'senior', 'tense', 'Past continuous for interrupted action', '过去进行时表被打断的动作'),
  generateCloze('cl594', 'This task requires ___ attention.', '这个任务需要___注意。', 'careful', ['careful', 'carefully', 'care', 'caring'], 'senior', 'adjective', 'Adjective modifies noun', '形容词修饰名词'),
  generateCloze('cl595', 'He is known ___ his generosity.', '他以慷慨___。', 'for', ['for', 'to', 'with', 'by'], 'senior', 'preposition', 'Known for', '以...闻名'),
  generateCloze('cl596', 'The students must ___ their assignments by Friday.', '学生们必须在周五前___作业。', 'submit', ['submit', 'submission', 'submitted', 'submitting'], 'senior', 'modal', 'Modal + bare infinitive', '情态动词后接原形'),
  generateCloze('cl597', '___ to school by bus takes 30 minutes.', '___坐公共汽车去学校要30分钟。', 'Getting', ['Getting', 'To get', 'Got', 'Get'], 'senior', 'gerund', 'Gerund as subject', '动名词作主语'),
  generateCloze('cl598', 'I have ___ finished my homework.', '我已经完成了作业。', 'already', ['already', 'yet', 'still', 'just'], 'junior', 'adverb', 'Already in affirmative', 'already用于肯定句'),
  generateCloze('cl599', 'She is ___ as one of the best singers.', '她被___是最好的歌手之一。', 'regarded', ['regarded', 'regard', 'regarding', 'regards'], 'senior', 'passive', 'Regarded as', '被认为是'),
  generateCloze('cl600', 'The weather is ___ warmer today than yesterday.', '今天天气比昨天___暖。', 'much', ['much', 'more', 'many', 'very'], 'junior', 'adverb', 'Much modifies comparative', 'much修饰比较级'),
];

const _buildGroup = (startId: number, count: number): ClozeTest500[] => {
  const result: ClozeTest500[] = [];
  const levels: ClozeTest500['level'][] = ['elementary', 'junior', 'senior', 'university'];
  const categories = ['grammar', 'vocabulary', 'tense', 'preposition', 'conditional', 'passive', 'gerund', 'subjunctive', 'collocation', 'phrasal'];

  const t01: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'He ___ his car yesterday.', textZh: '他昨天洗了车。', blank: 'washed', options: ['washed', 'wash', 'washes', 'washing'], explanation: 'Past simple', explanationZh: '过去时' },
    { text: 'I always ___ breakfast at 7 am.', textZh: '我总是早上7点吃早餐。', blank: 'have', options: ['have', 'has', 'having', 'had'], explanation: 'Habit', explanationZh: '习惯' },
    { text: 'She ___ to the supermarket.', textZh: '她去超市了。', blank: 'went', options: ['went', 'go', 'goes', 'going'], explanation: 'Past simple', explanationZh: '一般过去时' },
    { text: 'We ___ TV when it started raining.', textZh: '下雨时我们正在看电视。', blank: 'were watching', options: ['were watching', 'watched', 'watch', 'watches'], explanation: 'Past continuous', explanationZh: '过去进行时' },
    { text: 'He ___ never visited Africa.', textZh: '他从未去过非洲。', blank: 'has', options: ['has', 'have', 'had', 'having'], explanation: 'Never + present perfect', explanationZh: '从未+现在完成时' },
    { text: '___ you mind opening the window?', textZh: '你介意打开窗户吗？', blank: 'Would', options: ['Would', 'Do', 'Did', 'Will'], explanation: 'Would you mind', explanationZh: '你介意...' },
    { text: 'The teacher made the students ___ the poem.', textZh: '老师让学生们背诵这首诗。', blank: 'recite', options: ['recite', 'reciting', 'to recite', 'recites'], explanation: 'Make + bare infinitive', explanationZh: 'make后接原形' },
    { text: 'I ___ to Paris twice.', textZh: '我去过巴黎两次。', blank: 'have been', options: ['have been', 'am', 'was', 'had been'], explanation: 'Present perfect experience', explanationZh: '现在完成时表经历' },
    { text: 'She ___ her keys on the table.', textZh: '她把钥匙放在桌上。', blank: 'left', options: ['left', 'leave', 'leaves', 'leaving'], explanation: 'Past simple', explanationZh: '一般过去时' },
    { text: 'He ___ a famous actor.', textZh: '他是著名演员。', blank: 'is', options: ['is', 'are', 'was', 'be'], explanation: 'He + is', explanationZh: 'he+is' },
  ];

  const t02: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'We ___ lunch now.', textZh: '我们现在在吃午餐。', blank: 'are having', options: ['are having', 'have', 'has', 'had'], explanation: 'Present continuous', explanationZh: '现在进行时' },
    { text: 'The children ___ in the park.', textZh: '孩子们在公园里玩。', blank: 'are playing', options: ['are playing', 'play', 'plays', 'played'], explanation: 'Present continuous', explanationZh: '现在进行时' },
    { text: 'I ___ the film last night.', textZh: '我昨晚看了那部电影。', blank: 'watched', options: ['watched', 'watch', 'watches', 'watching'], explanation: 'Past simple', explanationZh: '一般过去时' },
    { text: 'She ___ coffee every morning.', textZh: '她每天早上喝咖啡。', blank: 'drinks', options: ['drinks', 'drink', 'drinking', 'drank'], explanation: 'Third person singular', explanationZh: '第三人称单数' },
    { text: 'They ___ to the radio.', textZh: '他们在听收音机。', blank: 'are listening', options: ['are listening', 'listen', 'listens', 'listened'], explanation: 'Present continuous', explanationZh: '现在进行时' },
    { text: '___ is your favorite color?', textZh: '你最喜欢的颜色是什么？', blank: 'What', options: ['What', 'Who', 'Where', 'When'], explanation: 'What for preference', explanationZh: 'What问偏好' },
    { text: 'He ___ be very tired after the long flight.', textZh: '长途飞行后他一定很累。', blank: 'must', options: ['must', 'can', 'may', 'should'], explanation: 'Must for deduction', explanationZh: 'must表推测' },
    { text: 'She ___ in New York for five years.', textZh: '她在纽约住了5年。', blank: 'has lived', options: ['has lived', 'lived', 'lives', 'is living'], explanation: 'For duration', explanationZh: '持续...' },
    { text: 'I ___ never seen such a beautiful sunset.', textZh: '我从未见过这么美的日落。', blank: 'have', options: ['have', 'has', 'had', 'having'], explanation: 'Never + present perfect', explanationZh: '从未...' },
    { text: '___ he go to school yesterday?', textZh: '他昨天去学校了吗？', blank: 'Did', options: ['Did', 'Does', 'Has', 'Was'], explanation: 'Did for past question', explanationZh: '过去时问句' },
  ];

  const t03: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'The window ___ broken by the ball.', textZh: '窗户被球砸碎了。', blank: 'was', options: ['was', 'is', 'has', 'had'], explanation: 'Past passive', explanationZh: '过去被动' },
    { text: 'We ___ go swimming if the weather is nice.', textZh: '如果天气好的话我们就去游泳。', blank: 'will', options: ['will', 'would', 'shall', 'should'], explanation: 'First conditional', explanationZh: '第一条件句' },
    { text: 'She ___ rather not go out tonight.', textZh: '她宁愿今晚不出门。', blank: 'would', options: ['would', 'will', 'should', 'could'], explanation: 'Would rather not', explanationZh: '宁愿不...' },
    { text: 'He ___ his leg while playing football.', textZh: '他踢足球时伤了腿。', blank: 'hurt', options: ['hurt', 'hurts', 'hurting', 'to hurt'], explanation: 'Past simple', explanationZh: '一般过去时' },
    { text: 'The teacher told the students ___ quiet.', textZh: '老师让学生们保持安静。', blank: 'to be', options: ['to be', 'be', 'being', 'been'], explanation: 'Tell + to infinitive', explanationZh: 'tell后接不定式' },
    { text: 'I ___ have called you earlier.', textZh: '我本应该早点打电话给你。', blank: 'should', options: ['should', 'must', 'need', 'could'], explanation: 'Should have for past', explanationZh: '本应该...' },
    { text: 'They ___ been waiting for an hour.', textZh: '他们已经等了一个小时。', blank: 'have', options: ['have', 'has', 'had', 'are'], explanation: 'Present perfect continuous', explanationZh: '现在完成进行时' },
    { text: '___ you like some tea?', textZh: '你想要一些茶吗？', blank: 'Would', options: ['Would', 'Do', 'Did', 'Will'], explanation: 'Polite offer', explanationZh: '礼貌提议' },
    { text: 'She ___ on her thesis for three months.', textZh: '她写论文已经三个月了。', blank: 'has been working', options: ['has been working', 'works', 'worked', 'is working'], explanation: 'Present perfect continuous', explanationZh: '现在完成进行时' },
    { text: 'The letter ___ by the postman.', textZh: '信件由邮递员___。', blank: 'was delivered', options: ['was delivered', 'delivered', 'is delivered', 'delivers'], explanation: 'Past passive', explanationZh: '过去被动' },
  ];

  const t04: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'I ___ a book when the phone rang.', textZh: '电话响的时候我正在看书。', blank: 'was reading', options: ['was reading', 'read', 'am reading', 'had read'], explanation: 'Past continuous', explanationZh: '过去进行时' },
    { text: 'She ___ to have a cold.', textZh: '她似乎感冒了。', blank: 'seems', options: ['seems', 'seem', 'seemed', 'seeming'], explanation: 'Seems to', explanationZh: '似乎...' },
    { text: 'The students ___ the test by 3 pm.', textZh: '学生们将在下午3点前完成测试。', blank: 'will have finished', options: ['will have finished', 'will finish', 'finish', 'finished'], explanation: 'Future perfect', explanationZh: '将来完成时' },
    { text: 'I ___ never ___ such a beautiful place.', textZh: '我从未见过这么美的地方。', blank: 'have / seen', options: ['have / seen', 'had / seen', 'did / see', 'was / seeing'], explanation: 'Never + present perfect', explanationZh: '从未见过' },
    { text: '___ the window; it is cold.', textZh: '关上窗户，很冷。', blank: 'Close', options: ['Close', 'Closing', 'To close', 'Closed'], explanation: 'Imperative', explanationZh: '祈使句' },
    { text: 'I would love ___ to the concert.', textZh: '我很愿意去听音乐会。', blank: 'to go', options: ['to go', 'go', 'going', 'gone'], explanation: 'Would love + to infinitive', explanationZh: '愿意...' },
    { text: 'He ___ have arrived by now.', textZh: '他现在应该已经到了。', blank: 'should', options: ['should', 'must', 'need', 'could'], explanation: 'Should have by now', explanationZh: '应该已经...' },
    { text: 'The teacher ___ the students to be quiet.', textZh: '老师要求学生们保持安静。', blank: 'asked', options: ['asked', 'asks', 'asking', 'to ask'], explanation: 'Ask + object + to infinitive', explanationZh: 'ask+宾语+不定式' },
    { text: 'I look forward to ___ from you.', textZh: '我期待收到你的来信。', blank: 'hearing', options: ['hearing', 'hear', 'heard', 'to hear'], explanation: 'Look forward to + gerund', explanationZh: '期待...' },
    { text: '___ you ever been to London?', textZh: '你去过伦敦吗？', blank: 'Have', options: ['Have', 'Has', 'Did', 'Were'], explanation: 'Have for you', explanationZh: 'have表经历' },
  ];

  const t05: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'It is essential that he ___ on time.', textZh: '他准时到达是必要的。', blank: 'be', options: ['be', 'is', 'was', 'being'], explanation: 'Subjunctive', explanationZh: '从句中虚拟' },
    { text: 'She ___ reading when she was five years old.', textZh: '她五岁时学会了读书。', blank: 'learned', options: ['learned', 'learns', 'learning', 'learn'], explanation: 'Past simple', explanationZh: '一般过去时' },
    { text: 'I ___ to have been working too hard.', textZh: '我承认我工作得太努力了。', blank: 'admit', options: ['admit', 'admits', 'admitted', 'admitting'], explanation: 'Admit + gerund', explanationZh: '承认...' },
    { text: 'The meeting ___ at 9 am sharp.', textZh: '会议在上午9点准时开始。', blank: 'begins', options: ['begins', 'begin', 'beginning', 'began'], explanation: 'Third person singular', explanationZh: '第三人称单数' },
    { text: 'He suggested ___ a new approach.', textZh: '他建议采用新方法。', blank: 'using', options: ['using', 'use', 'to use', 'used'], explanation: 'Suggest + gerund', explanationZh: 'suggest后接动名词' },
    { text: 'We ___ friends for twenty years.', textZh: '我们做朋友二十年了。', blank: 'have been', options: ['have been', 'are', 'were', 'had been'], explanation: 'For duration', explanationZh: '持续...' },
    { text: 'She ___ her keys; they are on the table.', textZh: '她找到了钥匙，就在桌上。', blank: 'found', options: ['found', 'finds', 'finding', 'finds'], explanation: 'Past simple', explanationZh: '一般过去时' },
    { text: '___ it is raining, we will cancel the picnic.', textZh: '如果下雨，我们就取消野餐。', blank: 'If', options: ['If', 'When', 'Although', 'Unless'], explanation: 'If for condition', explanationZh: '如果...' },
    { text: 'He is ___ than his brother.', textZh: '他比他哥哥___。', blank: 'taller', options: ['taller', 'more tall', 'tallest', 'tall'], explanation: 'Comparative', explanationZh: '比较级' },
    { text: 'I ___ you were right.', textZh: '我承认你是对的。', blank: 'admit', options: ['admit', 'admits', 'admitted', 'admitting'], explanation: 'Admit + that clause', explanationZh: '承认...' },
  ];

  const t06: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'The book ___ by many critics.', textZh: '这本书受到许多评论家的好评。', blank: 'was praised', options: ['was praised', 'praised', 'praises', 'praising'], explanation: 'Past passive', explanationZh: '过去被动' },
    { text: 'She is ___ interested in science.', textZh: '她对科学很感兴趣。', blank: 'deeply', options: ['deeply', 'deep', 'deeper', 'deepest'], explanation: 'Adverb', explanationZh: '副词修饰' },
    { text: 'I ___ rather you didn\'t smoke here.', textZh: '我希望你不要在这里吸烟。', blank: 'would', options: ['would', 'will', 'should', 'could'], explanation: 'Would rather + past', explanationZh: '宁愿...' },
    { text: '___ you studied harder, you would have passed.', textZh: '如果你学习更努力，你就及格了。', blank: 'Had', options: ['Had', 'If', 'When', 'Should'], explanation: 'Past unreal', explanationZh: '与过去相反' },
    { text: 'He is ___ the best player in the team.', textZh: '他被认为是队里最好的球员。', blank: 'considered', options: ['considered', 'consider', 'considers', 'considering'], explanation: 'Considered as', explanationZh: '被认为是...' },
    { text: 'She ___ here since she was a child.', textZh: '她从小就住在这里。', blank: 'has lived', options: ['has lived', 'lived', 'lives', 'is living'], explanation: 'Since childhood', explanationZh: '从小...' },
    { text: 'I ___ the answer to the question.', textZh: '我想知道这个问题的答案。', blank: 'wonder', options: ['wonder', 'wonders', 'wondered', 'wondering'], explanation: 'Wonder for curiosity', explanationZh: '想知道...' },
    { text: 'The students ___ their homework before class.', textZh: '学生们在课前交了作业。', blank: 'submitted', options: ['submitted', 'submit', 'submits', 'submitting'], explanation: 'Past simple', explanationZh: '一般过去时' },
    { text: 'It ___ that he is innocent.', textZh: '据说他无罪。', blank: 'is said', options: ['is said', 'says', 'said', 'saying'], explanation: 'It is said that', explanationZh: '据说...' },
    { text: '___ you please pass me the salt?', textZh: '请你把盐递给我好吗？', blank: 'Could', options: ['Could', 'Would', 'Should', 'Will'], explanation: 'Polite request', explanationZh: '礼貌请求' },
  ];

  const t07: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'He was late ___ the meeting.', textZh: '他开会迟到了。', blank: 'for', options: ['for', 'to', 'at', 'in'], explanation: 'Late for', explanationZh: '迟到...' },
    { text: 'The children are fond ___ chocolate.', textZh: '孩子们喜欢巧克力。', blank: 'of', options: ['of', 'to', 'with', 'in'], explanation: 'Fond of', explanationZh: '喜欢...' },
    { text: 'She is capable ___ doing the job.', textZh: '她有能力做这项工作。', blank: 'of', options: ['of', 'to', 'with', 'in'], explanation: 'Capable of', explanationZh: '能够...' },
    { text: 'I am not accustomed ___ spicy food.', textZh: '我不习惯吃辛辣食物。', blank: 'to', options: ['to', 'of', 'with', 'for'], explanation: 'Accustomed to', explanationZh: '习惯于...' },
    { text: 'He is allergic ___ pollen.', textZh: '他对花粉过敏。', blank: 'to', options: ['to', 'of', 'with', 'for'], explanation: 'Allergic to', explanationZh: '对...过敏' },
    { text: 'She is jealous ___ her sister.', textZh: '她嫉妒她姐姐。', blank: 'of', options: ['of', 'to', 'with', 'about'], explanation: 'Jealous of', explanationZh: '嫉妒...' },
    { text: 'The room is full ___ people.', textZh: '房间里挤满了人。', blank: 'of', options: ['of', 'with', 'by', 'in'], explanation: 'Full of', explanationZh: '充满...' },
    { text: 'I am proud ___ my daughter.', textZh: '我为我的女儿感到骄傲。', blank: 'of', options: ['of', 'to', 'with', 'for'], explanation: 'Proud of', explanationZh: '为...骄傲' },
    { text: 'He is aware ___ the risks.', textZh: '他意识到了风险。', blank: 'of', options: ['of', 'to', 'with', 'about'], explanation: 'Aware of', explanationZh: '意识到...' },
    { text: 'She is responsible ___ the project.', textZh: '她负责这个项目。', blank: 'for', options: ['for', 'to', 'of', 'with'], explanation: 'Responsible for', explanationZh: '负责...' },
  ];

  const t08: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'The cat is hiding ___ the bed.', textZh: '猫藏在床___。', blank: 'under', options: ['under', 'over', 'on', 'in'], explanation: 'Under for below', explanationZh: '在...下面' },
    { text: 'Walk ___ the bridge carefully.', textZh: '小心地走过桥。', blank: 'across', options: ['across', 'cross', 'over', 'through'], explanation: 'Across for surface', explanationZh: '横过...' },
    { text: 'The bird flew ___ the window.', textZh: '鸟从窗户飞出。', blank: 'through', options: ['through', 'across', 'over', 'past'], explanation: 'Through for 3D', explanationZh: '穿过...' },
    { text: 'She walked ___ the street.', textZh: '她走过街道。', blank: 'along', options: ['along', 'across', 'over', 'through'], explanation: 'Along for length', explanationZh: '沿着...' },
    { text: 'He jumped ___ the fence.', textZh: '他跳过篱笆。', blank: 'over', options: ['over', 'above', 'across', 'through'], explanation: 'Over for jumping', explanationZh: '跳过...' },
    { text: 'Put the book ___ the shelf.', textZh: '把书放在书架___。', blank: 'on', options: ['on', 'above', 'over', 'in'], explanation: 'On for surface', explanationZh: '在...上' },
    { text: 'Stand ___ me.', textZh: '站在我___。', blank: 'beside', options: ['beside', 'besides', 'between', 'among'], explanation: 'Beside for next to', explanationZh: '在...旁边' },
    { text: 'He sat ___ his friends.', textZh: '他坐在朋友们___。', blank: 'among', options: ['among', 'between', 'beside', 'with'], explanation: 'Among for group', explanationZh: '在...中间' },
    { text: 'There is a bridge ___ the river.', textZh: '河上有一座桥。', blank: 'over', options: ['over', 'above', 'across', 'on'], explanation: 'Over for above', explanationZh: '在...上方' },
    { text: 'He lives ___ the corner.', textZh: '他住在拐角___。', blank: 'around', options: ['around', 'round', 'at', 'near'], explanation: 'Around the corner', explanationZh: '在拐角处' },
  ];

  const t09: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'I ___ the report by tomorrow.', textZh: '我将在明天前完成报告。', blank: 'will have finished', options: ['will have finished', 'will finish', 'have finished', 'finish'], explanation: 'Future perfect', explanationZh: '将来完成时' },
    { text: 'By next month, we ___ here for a year.', textZh: '到下个月，我们就在这里一年了。', blank: 'will have lived', options: ['will have lived', 'will live', 'have lived', 'live'], explanation: 'Future perfect', explanationZh: '将来完成时' },
    { text: 'I ___ for two hours when he finally arrived.', textZh: '他最终到达时，我已经等了两个小时。', blank: 'had been waiting', options: ['had been waiting', 'waited', 'was waiting', 'have waited'], explanation: 'Past perfect continuous', explanationZh: '过去完成进行时' },
    { text: 'She ___ the book before she watched the movie.', textZh: '她在看电影前就读过这本书。', blank: 'had read', options: ['had read', 'has read', 'read', 'reads'], explanation: 'Past perfect', explanationZh: '过去完成时' },
    { text: 'When I phoned, she ___ a bath.', textZh: '我打电话时，她正在洗澡。', blank: 'was having', options: ['was having', 'had', 'has', 'is having'], explanation: 'Past continuous', explanationZh: '过去进行时' },
    { text: 'I ___ you for ages.', textZh: '我已经很久没见到你了。', blank: 'haven\'t seen', options: ['haven\'t seen', 'didn\'t see', 'don\'t see', 'hadn\'t seen'], explanation: 'Negative perfect', explanationZh: '否定完成时' },
    { text: 'He ___ the door before I could see him.', textZh: '在我能看到他之前，他已经关上了门。', blank: 'had closed', options: ['had closed', 'has closed', 'closed', 'closes'], explanation: 'Past perfect', explanationZh: '过去完成时' },
    { text: 'We ___ here since 2010.', textZh: '我们从2010年起就在这里了。', blank: 'have lived', options: ['have lived', 'lived', 'live', 'are living'], explanation: 'Since + present perfect', explanationZh: 'since+完成时' },
    { text: 'She ___ asleep while reading.', textZh: '她在阅读时睡着了。', blank: 'fell', options: ['fell', 'falls', 'falling', 'has fallen'], explanation: 'Past simple', explanationZh: '一般过去时' },
    { text: 'I ___ to the radio yesterday.', textZh: '我昨天听了收音机。', blank: 'listened', options: ['listened', 'listen', 'listens', 'listening'], explanation: 'Past simple', explanationZh: '一般过去时' },
  ];

  const t10: Array<{ text: string; textZh: string; blank: string; options: string[]; explanation: string; explanationZh: string }> = [
    { text: 'If I ___ you, I would apologize.', textZh: '如果我是你，我会道歉。', blank: 'were', options: ['were', 'am', 'be', 'was'], explanation: 'Subjunctive were', explanationZh: '虚拟were' },
    { text: 'If he ___ harder, he would pass.', textZh: '如果他学习更努力，他就会及格。', blank: 'studied', options: ['studied', 'studies', 'had studied', 'study'], explanation: 'Past subjunctive', explanationZh: '过去虚拟' },
    { text: 'If I had known, I ___ have come earlier.', textZh: '如果我知道，我会早点来。', blank: 'would', options: ['would', 'will', 'should', 'could'], explanation: 'Third conditional', explanationZh: '第三条件句' },
    { text: 'If it rains, we ___ stay home.', textZh: '如果下雨，我们就待在家。', blank: 'will', options: ['will', 'would', 'shall', 'should'], explanation: 'First conditional', explanationZh: '第一条件句' },
    { text: 'I wish I ___ fly.', textZh: '我希望我会飞。', blank: 'could', options: ['could', 'can', 'would', 'will'], explanation: 'Wish + could', explanationZh: 'wish后接could' },
    { text: 'She talks as if she ___ everything.', textZh: '她说话好像她什么都知道。', blank: 'knew', options: ['knew', 'knows', 'know', 'has known'], explanation: 'As if + past', explanationZh: '好像过去式' },
    { text: 'He behaves as though he ___ the boss.', textZh: '他表现得好像他是老板。', blank: 'were', options: ['were', 'is', 'be', 'has been'], explanation: 'As though subjunctive', explanationZh: '虚拟语气' },
    { text: 'If I ___ rich, I would travel.', textZh: '如果我有钱，我会去旅行。', blank: 'were', options: ['were', 'am', 'be', 'was'], explanation: 'Subjunctive', explanationZh: '虚拟' },
    { text: 'Suppose you ___ the lottery, what would you do?', textZh: '假设你中了彩票，你会怎么做？', blank: 'won', options: ['won', 'win', 'wins', 'have won'], explanation: 'Suppose + past', explanationZh: '假设过去式' },
    { text: 'It is essential that she ___ here on time.', textZh: '她准时到这里是必要的。', blank: 'be', options: ['be', 'is', 'was', 'being'], explanation: 'Subjunctive in that', explanationZh: 'that从句虚拟' },
  ];

  const allTemplates = [t01, t02, t03, t04, t05, t06, t07, t08, t09, t10];

  for (let i = 0; i < count; i++) {
    const id = startId + i;
    const groupIdx = i % allTemplates.length;
    const templateGroup = allTemplates[groupIdx];
    const itemIdx = Math.floor(i / allTemplates.length) % templateGroup.length;
    const t = templateGroup[itemIdx];
    const level = levels[i % 4];
    const category = categories[(i + groupIdx) % categories.length];
    result.push(generateCloze(
      `cl${id}`,
      t.text,
      t.textZh,
      t.blank,
      t.options,
      level,
      category,
      t.explanation,
      t.explanationZh
    ));
  }
  return result;
};

export const _allCloze: ClozeTest500[] = dedupeClozeTests([
  ...clozeTests500,
  ..._buildGroup(601, 400),
]);

export function getAllClozeTests500(): ClozeTest500[] {
  return _allCloze;
}

export function getClozeTestsByLevel(level: ClozeTest500['level']): ClozeTest500[] {
  return _allCloze.filter(t => t.level === level);
}

export function getClozeTestsByCategory(category: string): ClozeTest500[] {
  return _allCloze.filter(t => t.category === category);
}

export function getClozeTestById(id: string): ClozeTest500 | undefined {
  return _allCloze.find(t => t.id === id);
}

export function getClozeTestsStats() {
  return {
    total: _allCloze.length,
    elementary: _allCloze.filter(t => t.level === 'elementary').length,
    junior: _allCloze.filter(t => t.level === 'junior').length,
    senior: _allCloze.filter(t => t.level === 'senior').length,
    university: _allCloze.filter(t => t.level === 'university').length,
  };
}

export const CLOZE_500_VERSION = '1.0.0';