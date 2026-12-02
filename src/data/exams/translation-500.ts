import { dedupeTranslationQuestions } from './generatorDedupe';

export interface TranslationQuestion500 {
  id: string;
  source: string;
  sourceLang: 'en' | 'zh';
  target: string;
  targetLang: 'en' | 'zh';
  level: 'elementary' | 'junior' | 'senior' | 'university';
  category: string;
  keywords: string[];
  difficulty: number;
  notes: string;
  notesZh: string;
}

const generateTranslation = (
  id: string,
  source: string,
  sourceLang: 'en' | 'zh',
  target: string,
  targetLang: 'en' | 'zh',
  level: TranslationQuestion500['level'],
  category: string,
  keywords: string[],
  difficulty: number,
  notes: string,
  notesZh: string
): TranslationQuestion500 => ({ id, source, sourceLang, target, targetLang, level, category, keywords, difficulty, notes, notesZh });

export const translationQuestions500: TranslationQuestion500[] = [
  generateTranslation('tr501', 'Hello, how are you today?', 'en', '你好，今天怎么样？', 'zh', 'elementary', 'greeting', ['hello', 'how are you'], 0.2, 'Polite greeting', '礼貌问候'),
  generateTranslation('tr502', 'My name is John.', 'en', '我的名字叫约翰。', 'zh', 'elementary', 'introduction', ['name', 'introduction'], 0.2, 'Simple introduction', '简单介绍'),
  generateTranslation('tr503', 'What time is it now?', 'en', '现在几点了？', 'zh', 'elementary', 'daily', ['time', 'what time'], 0.3, 'Asking time', '询问时间'),
  generateTranslation('tr504', 'I would like a cup of coffee, please.', 'en', '请给我来一杯咖啡。', 'zh', 'elementary', 'restaurant', ['coffee', 'order'], 0.3, 'Restaurant order', '餐厅点餐'),
  generateTranslation('tr505', 'Thank you very much for your help.', 'en', '非常感谢你的帮助。', 'zh', 'elementary', 'gratitude', ['thank', 'help'], 0.3, 'Expressing gratitude', '表达感谢'),
  generateTranslation('tr506', '天气今天很好。', 'zh', 'The weather is nice today.', 'en', 'elementary', 'nature', ['weather'], 0.2, 'Weather description', '天气描述'),
  generateTranslation('tr507', '我是一名学生。', 'zh', 'I am a student.', 'en', 'elementary', 'introduction', ['student'], 0.2, 'Occupation', '职业'),
  generateTranslation('tr508', '请问图书馆在哪里？', 'zh', 'Excuse me, where is the library?', 'en', 'elementary', 'directions', ['library', 'where'], 0.3, 'Asking directions', '问路'),
  generateTranslation('tr509', 'I usually wake up at 7 o\'clock.', 'en', '我通常7点起床。', 'zh', 'elementary', 'daily', ['wake up', 'usually'], 0.3, 'Daily routine', '日常活动'),
  generateTranslation('tr510', 'She works at a hospital.', 'en', '她在医院工作。', 'zh', 'elementary', 'daily', ['work', 'hospital'], 0.3, 'Workplace', '工作场所'),
  generateTranslation('tr511', 'The government has implemented new economic reforms.', 'en', '政府已经实施了新的经济改革。', 'zh', 'senior', 'politics', ['government', 'reform'], 0.7, 'Formal political language', '正式政治语言'),
  generateTranslation('tr512', 'Artificial intelligence is revolutionizing healthcare.', 'en', '人工智能正在彻底改变医疗保健。', 'zh', 'senior', 'technology', ['AI', 'healthcare'], 0.7, 'Technical topic', '技术话题'),
  generateTranslation('tr513', 'The conference discussed sustainable development goals.', 'en', '会议讨论了可持续发展目标。', 'zh', 'senior', 'business', ['sustainable', 'development'], 0.6, 'Sustainability language', '可持续语言'),
  generateTranslation('tr514', '量子计算代表了计算能力的范式转变。', 'zh', 'Quantum computing represents a paradigm shift in computational power.', 'en', 'senior', 'technology', ['quantum', 'paradigm'], 0.8, 'Advanced technical term', '高级技术术语'),
  generateTranslation('tr515', '我每天早上七点起床。', 'zh', 'I wake up at seven o\'clock every morning.', 'en', 'elementary', 'daily', ['every morning'], 0.3, 'Daily routine', '日常活动'),
  generateTranslation('tr516', 'Climate change poses a significant threat to biodiversity.', 'en', '气候变化对生物多样性构成重大威胁。', 'zh', 'senior', 'environment', ['climate', 'biodiversity'], 0.7, 'Environmental science', '环境科学'),
  generateTranslation('tr517', 'The researcher published groundbreaking findings in Nature.', 'en', '研究者在《自然》杂志发表了突破性的发现。', 'zh', 'senior', 'academic', ['research', 'publish'], 0.7, 'Academic publication', '学术发表'),
  generateTranslation('tr518', 'Despite the challenges, we managed to complete the project on time.', 'en', '尽管面临挑战，我们按时完成了项目。', 'zh', 'senior', 'business', ['despite', 'on time'], 0.6, 'Concession clause', '让步从句'),
  generateTranslation('tr519', '该研究的主要发现表明，定期锻炼可以改善认知功能。', 'zh', 'The main findings of the study suggest that regular exercise improves cognitive function.', 'en', 'senior', 'academic', ['research', 'exercise'], 0.8, 'Research summary', '研究总结'),
  generateTranslation('tr520', 'The new policy will come into effect next month.', 'en', '新政策下个月生效。', 'zh', 'senior', 'politics', ['policy', 'come into effect'], 0.6, 'Policy language', '政策语言'),
  generateTranslation('tr521', 'I am looking forward to hearing from you soon.', 'en', '我期待很快收到你的回复。', 'zh', 'junior', 'email', ['looking forward', 'hearing'], 0.4, 'Email closing', '邮件结尾'),
  generateTranslation('tr522', '请在方便的时候回复我。', 'zh', 'Please reply at your convenience.', 'en', 'junior', 'email', ['reply', 'convenience'], 0.4, 'Polite request', '礼貌请求'),
  generateTranslation('tr523', 'I would appreciate it if you could send me the documents.', 'en', '如果您能把文件发给我，我将不胜感激。', 'zh', 'senior', 'email', ['appreciate', 'documents'], 0.6, 'Formal request', '正式请求'),
  generateTranslation('tr524', 'We regret to inform you that your application has been rejected.', 'en', '我们遗憾地通知您，您的申请已被拒绝。', 'zh', 'senior', 'email', ['regret', 'rejected'], 0.7, 'Formal rejection', '正式拒绝'),
  generateTranslation('tr525', 'It is essential that all employees attend the meeting.', 'en', '所有员工都必须参加会议。', 'zh', 'senior', 'business', ['essential', 'employees'], 0.6, 'Subjunctive mood', '虚拟语气'),
  generateTranslation('tr526', 'The hotel offers a panoramic view of the ocean.', 'en', '酒店提供全景海景。', 'zh', 'junior', 'travel', ['panoramic', 'ocean'], 0.5, 'Travel vocabulary', '旅游词汇'),
  generateTranslation('tr527', 'Could you please recommend a good restaurant nearby?', 'en', '你能推荐附近一家好的餐厅吗？', 'zh', 'junior', 'travel', ['recommend', 'restaurant'], 0.4, 'Polite request', '礼貌请求'),
  generateTranslation('tr528', '我需要预订一张从北京到上海的机票。', 'zh', 'I need to book a flight from Beijing to Shanghai.', 'en', 'junior', 'travel', ['flight', 'book'], 0.5, 'Travel booking', '旅行预订'),
  generateTranslation('tr529', 'The patient should take the medicine three times a day after meals.', 'en', '病人应该饭后服药，一日三次。', 'zh', 'senior', 'medical', ['medicine', 'meals'], 0.6, 'Medical instruction', '医疗指示'),
  generateTranslation('tr530', 'The doctor diagnosed the patient with hypertension.', 'en', '医生诊断病人患有高血压。', 'zh', 'senior', 'medical', ['diagnose', 'hypertension'], 0.7, 'Medical terminology', '医学术语'),
  generateTranslation('tr531', 'If I had known about the meeting, I would have attended.', 'en', '如果我知道有这个会议，我就会参加了。', 'zh', 'university', 'conditional', ['had known', 'would have'], 0.8, 'Third conditional', '第三条件句'),
  generateTranslation('tr532', 'Had I studied harder, I could have passed the exam.', 'en', '如果我学习更努力，我本可以通过考试。', 'zh', 'university', 'conditional', ['had studied', 'could have'], 0.8, 'Inverted conditional', '倒装条件句'),
  generateTranslation('tr533', 'The scientist proposed a novel hypothesis to explain the anomaly.', 'en', '科学家提出了一个新的假说来解释这个异常现象。', 'zh', 'university', 'science', ['propose', 'hypothesis'], 0.8, 'Scientific writing', '科学写作'),
  generateTranslation('tr534', 'We must take into account the cultural differences when communicating internationally.', 'en', '在国际交流时，我们必须考虑文化差异。', 'zh', 'university', 'culture', ['take into account', 'cultural'], 0.7, 'Cross-cultural communication', '跨文化交流'),
  generateTranslation('tr535', 'The novel explores themes of identity, belonging, and displacement.', 'en', '这部小说探讨了身份、归属感和流离失所的主题。', 'zh', 'senior', 'literature', ['explore', 'themes'], 0.7, 'Literary analysis', '文学分析'),
  generateTranslation('tr536', '她用诗意的语言描绘了乡村的美景。', 'zh', 'She depicted the beauty of the countryside in poetic language.', 'en', 'senior', 'literature', ['poetic', 'depict'], 0.7, 'Descriptive language', '描述性语言'),
  generateTranslation('tr537', 'The company announced a major restructuring to improve efficiency.', 'en', '公司宣布了一项重大重组以提高效率。', 'zh', 'senior', 'business', ['restructuring', 'efficiency'], 0.6, 'Business news', '商业新闻'),
  generateTranslation('tr538', 'Investors are becoming increasingly cautious about the volatile market.', 'en', '投资者对波动的市场越来越谨慎。', 'zh', 'senior', 'finance', ['investors', 'volatile'], 0.7, 'Financial vocabulary', '金融词汇'),
  generateTranslation('tr539', '由于种种原因，会议被推迟到下周。', 'zh', 'For various reasons, the meeting has been postponed until next week.', 'en', 'senior', 'business', ['postponed', 'reasons'], 0.6, 'Past passive', '过去被动'),
  generateTranslation('tr540', 'The software engineer debugged the application to fix the bug.', 'en', '软件工程师调试了应用程序以修复漏洞。', 'zh', 'senior', 'technology', ['debug', 'application'], 0.7, 'Technical vocabulary', '技术词汇'),
  generateTranslation('tr541', 'If we leave now, we will arrive on time.', 'en', '如果我们现在出发，我们就会准时到达。', 'zh', 'junior', 'conditional', ['leave now', 'on time'], 0.4, 'First conditional', '第一条件句'),
  generateTranslation('tr542', 'I would have helped if you had asked me.', 'en', '如果你问过我，我就会帮忙了。', 'zh', 'university', 'conditional', ['would have', 'had asked'], 0.8, 'Past unreal', '过去虚拟'),
  generateTranslation('tr543', 'She is looking forward to seeing her family at Christmas.', 'en', '她期待着圣诞节见到家人。', 'zh', 'junior', 'daily', ['looking forward', 'Christmas'], 0.4, 'Future plans', '未来计划'),
  generateTranslation('tr544', '请把这封信交给经理。', 'zh', 'Please deliver this letter to the manager.', 'en', 'junior', 'workplace', ['deliver', 'manager'], 0.4, 'Workplace request', '工作场所请求'),
  generateTranslation('tr545', 'The building was damaged by the earthquake.', 'en', '建筑物在地震中受损。', 'zh', 'junior', 'disaster', ['damaged', 'earthquake'], 0.5, 'Passive voice', '被动语态'),
  generateTranslation('tr546', '我想申请这份工作。', 'zh', 'I would like to apply for this job.', 'en', 'junior', 'career', ['apply', 'job'], 0.4, 'Job application', '求职申请'),
  generateTranslation('tr547', 'The students were asked to submit their essays by Friday.', 'en', '学生们被要求在周五前提交作文。', 'zh', 'senior', 'academic', ['submit', 'essays'], 0.6, 'Academic instruction', '学术指示'),
  generateTranslation('tr548', '她一边唱歌一边跳舞。', 'zh', 'She was singing while dancing.', 'en', 'junior', 'action', ['while', 'singing'], 0.4, 'Simultaneous action', '同时动作'),
  generateTranslation('tr549', 'I have been waiting for the bus for half an hour.', 'en', '我已经等公共汽车半小时了。', 'zh', 'junior', 'daily', ['waiting', 'for'], 0.5, 'Perfect continuous', '完成进行时'),
  generateTranslation('tr550', 'By the time you arrive, dinner will be ready.', 'en', '你到达时，晚餐将准备好。', 'zh', 'senior', 'tense', ['by the time', 'will be'], 0.6, 'Future in past', '将来时'),
  generateTranslation('tr551', 'Once you understand the grammar, you will find it easier.', 'en', '一旦你理解了语法，你会发现它更容易。', 'zh', 'senior', 'learning', ['once', 'grammar'], 0.6, 'Time clause', '时间从句'),
  generateTranslation('tr552', 'She apologized for being late to the meeting.', 'en', '她为开会迟到道歉。', 'zh', 'senior', 'apology', ['apologized', 'late'], 0.5, 'Apology expression', '道歉表达'),
  generateTranslation('tr553', 'The teacher encouraged the students to think critically.', 'en', '老师鼓励学生批判性思考。', 'zh', 'senior', 'education', ['encouraged', 'critically'], 0.6, 'Encouragement', '鼓励'),
  generateTranslation('tr554', 'The economy has been growing steadily for the past decade.', 'en', '过去十年经济一直在稳步增长。', 'zh', 'senior', 'economy', ['growing', 'decade'], 0.6, 'Economic trend', '经济趋势'),
  generateTranslation('tr555', 'She suggested that we take a break before continuing.', 'en', '她建议我们休息一下再继续。', 'zh', 'senior', 'suggestion', ['suggested', 'take a break'], 0.6, 'Subjunctive in suggestion', '建议虚拟'),
  generateTranslation('tr556', '请您在表格底部签名。', 'zh', 'Please sign your name at the bottom of the form.', 'en', 'junior', 'workplace', ['sign', 'bottom'], 0.4, 'Workplace instruction', '工作指示'),
  generateTranslation('tr557', 'He accused me of lying about the incident.', 'en', '他指责我对事件撒谎。', 'zh', 'senior', 'conflict', ['accused', 'lying'], 0.6, 'Accusation', '指控'),
  generateTranslation('tr558', 'The painting depicts a peaceful countryside scene.', 'en', '这幅画描绘了宁静的乡村景色。', 'zh', 'junior', 'art', ['painting', 'countryside'], 0.5, 'Art description', '艺术描述'),
  generateTranslation('tr559', 'The company will launch a new product next quarter.', 'en', '公司将在下季度推出新产品。', 'zh', 'senior', 'business', ['launch', 'product'], 0.5, 'Product launch', '产品发布'),
  generateTranslation('tr560', 'I cannot stress enough the importance of regular exercise.', 'en', '我再怎么强调定期锻炼的重要性都不为过。', 'zh', 'university', 'emphasis', ['stress', 'importance'], 0.8, 'Emphatic structure', '强调结构'),
  generateTranslation('tr561', '请告诉我您的出生日期。', 'zh', 'Please tell me your date of birth.', 'en', 'junior', 'form', ['date of birth'], 0.3, 'Form filling', '填表'),
  generateTranslation('tr562', 'The results suggest that the hypothesis is correct.', 'en', '结果表明假设是正确的。', 'zh', 'senior', 'academic', ['suggest', 'hypothesis'], 0.6, 'Research language', '研究语言'),
  generateTranslation('tr563', 'Despite his inexperience, he performed exceptionally well.', 'en', '尽管缺乏经验，他表现出色。', 'zh', 'senior', 'achievement', ['inexperience', 'exceptionally'], 0.7, 'Concession clause', '让步从句'),
  generateTranslation('tr564', 'The hotel provides complimentary breakfast for all guests.', 'en', '酒店为所有客人提供免费早餐。', 'zh', 'junior', 'travel', ['complimentary', 'guests'], 0.5, 'Hotel service', '酒店服务'),
  generateTranslation('tr565', '请帮我打印这份文件。', 'zh', 'Please help me print this document.', 'en', 'junior', 'workplace', ['print', 'document'], 0.4, 'Office request', '办公室请求'),
  generateTranslation('tr566', 'The car was severely damaged in the accident.', 'en', '汽车在事故中严重受损。', 'zh', 'senior', 'incident', ['damaged', 'accident'], 0.5, 'Accident report', '事故报告'),
  generateTranslation('tr567', 'She has made significant progress in her studies.', 'en', '她在学习上取得了显著进步。', 'zh', 'senior', 'education', ['progress', 'studies'], 0.6, 'Academic progress', '学业进步'),
  generateTranslation('tr568', '我需要更新我的护照。', 'zh', 'I need to renew my passport.', 'en', 'junior', 'travel', ['renew', 'passport'], 0.4, 'Travel documents', '旅行文件'),
  generateTranslation('tr569', 'The exhibition showcases works by contemporary artists.', 'en', '展览展示了当代艺术家的作品。', 'zh', 'senior', 'art', ['exhibition', 'contemporary'], 0.6, 'Art vocabulary', '艺术词汇'),
  generateTranslation('tr570', 'We are committed to providing excellent customer service.', 'en', '我们致力于提供卓越的客户服务。', 'zh', 'senior', 'business', ['committed', 'service'], 0.6, 'Business commitment', '商业承诺'),
  generateTranslation('tr571', '请把音量调小一些。', 'zh', 'Please turn down the volume a bit.', 'en', 'junior', 'daily', ['volume', 'turn down'], 0.3, 'Household request', '家庭请求'),
  generateTranslation('tr572', 'The book provides a comprehensive overview of world history.', 'en', '这本书全面概述了世界历史。', 'zh', 'senior', 'academic', ['comprehensive', 'overview'], 0.7, 'Academic book', '学术书籍'),
  generateTranslation('tr573', 'His argument lacks empirical evidence.', 'en', '他的论点缺乏经验证据。', 'zh', 'university', 'academic', ['argument', 'empirical'], 0.8, 'Academic critique', '学术批评'),
  generateTranslation('tr574', '我们公司致力于可持续发展。', 'zh', 'Our company is committed to sustainable development.', 'en', 'senior', 'business', ['sustainable', 'development'], 0.6, 'Sustainability language', '可持续语言'),
  generateTranslation('tr575', 'The train departed on time despite the bad weather.', 'en', '尽管天气不好，火车还是按时出发了。', 'zh', 'senior', 'travel', ['departed', 'despite'], 0.6, 'Past simple', '一般过去时'),
  generateTranslation('tr576', '请在午休期间关掉电脑。', 'zh', 'Please turn off the computer during lunch break.', 'en', 'junior', 'workplace', ['turn off', 'lunch'], 0.4, 'Office request', '办公室请求'),
  generateTranslation('tr577', 'I am writing to inquire about the position.', 'en', '我写信询问这个职位。', 'zh', 'senior', 'email', ['inquire', 'position'], 0.6, 'Formal email', '正式邮件'),
  generateTranslation('tr578', 'She has a deep understanding of classical literature.', 'en', '她对古典文学有深入的理解。', 'zh', 'senior', 'literature', ['understanding', 'classical'], 0.7, 'Literary knowledge', '文学知识'),
  generateTranslation('tr579', 'The chef prepared a delicious meal using local ingredients.', 'en', '厨师用当地食材准备了一顿美味的饭菜。', 'zh', 'junior', 'food', ['chef', 'ingredients'], 0.5, 'Culinary language', '烹饪语言'),
  generateTranslation('tr580', '请把这个包裹寄到中国。', 'zh', 'Please send this package to China.', 'en', 'junior', 'postal', ['package', 'send'], 0.4, 'Postal service', '邮政服务'),
  generateTranslation('tr581', 'The accident was caused by driver negligence.', 'en', '事故是由司机疏忽造成的。', 'zh', 'senior', 'incident', ['negligence', 'caused'], 0.7, 'Legal language', '法律语言'),
  generateTranslation('tr582', '这家商店每天24小时营业。', 'zh', 'This store is open 24 hours a day.', 'en', 'junior', 'shopping', ['24 hours', 'open'], 0.4, 'Store hours', '营业时间'),
  generateTranslation('tr583', 'The professor delivered an inspiring lecture on philosophy.', 'en', '教授做了一场鼓舞人心的哲学讲座。', 'zh', 'senior', 'academic', ['inspiring', 'philosophy'], 0.6, 'Academic lecture', '学术讲座'),
  generateTranslation('tr584', '请在十月底前完成这个项目。', 'zh', 'Please complete the project by the end of October.', 'en', 'senior', 'workplace', ['complete', 'end'], 0.5, 'Deadline expression', '截止日期表达'),
  generateTranslation('tr585', 'She received a prestigious award for her research.', 'en', '她因研究工作获得了享有盛誉的奖项。', 'zh', 'senior', 'achievement', ['prestigious', 'award'], 0.7, 'Award language', '奖项语言'),
  generateTranslation('tr586', '这本书是写给初学者的。', 'zh', 'This book is written for beginners.', 'en', 'junior', 'book', ['beginners', 'written'], 0.4, 'Book description', '书籍描述'),
  generateTranslation('tr587', 'The architect designed a sustainable building.', 'en', '建筑师设计了一座可持续的建筑。', 'zh', 'senior', 'architecture', ['architect', 'sustainable'], 0.7, 'Architecture vocabulary', '建筑词汇'),
  generateTranslation('tr588', '我今天感觉好多了。', 'zh', 'I feel much better today.', 'en', 'junior', 'health', ['feel better'], 0.3, 'Health expression', '健康表达'),
  generateTranslation('tr589', 'The hotel offers free Wi-Fi to all guests.', 'en', '酒店为所有客人提供免费Wi-Fi。', 'zh', 'junior', 'travel', ['Wi-Fi', 'guests'], 0.4, 'Hotel amenities', '酒店设施'),
  generateTranslation('tr590', 'She expressed concern about the environmental impact.', 'en', '她表达了对环境影响的担忧。', 'zh', 'senior', 'environment', ['concern', 'impact'], 0.7, 'Environmental concern', '环境关切'),
  generateTranslation('tr591', '你能在地图上指出这个城市吗？', 'zh', 'Can you point out this city on the map?', 'en', 'junior', 'directions', ['point out', 'map'], 0.4, 'Map reading', '看地图'),
  generateTranslation('tr592', 'The musician performed a beautiful piece on the piano.', 'en', '音乐家用钢琴演奏了一首美妙的曲子。', 'zh', 'senior', 'music', ['musician', 'piano'], 0.6, 'Music vocabulary', '音乐词汇'),
  generateTranslation('tr593', '请帮我预订一张机票。', 'zh', 'Please help me book a plane ticket.', 'en', 'junior', 'travel', ['book', 'ticket'], 0.4, 'Travel booking', '旅行预订'),
  generateTranslation('tr594', 'The teacher assigned homework to the students.', 'en', '老师给学生们布置了作业。', 'zh', 'junior', 'education', ['assigned', 'homework'], 0.5, 'Education vocabulary', '教育词汇'),
  generateTranslation('tr595', '她每天早上六点起床。', 'zh', 'She gets up at six o\'clock every morning.', 'en', 'junior', 'daily', ['gets up', 'every morning'], 0.3, 'Daily routine', '日常活动'),
  generateTranslation('tr596', 'The new policy aims to reduce carbon emissions.', 'en', '新政策旨在减少碳排放。', 'zh', 'senior', 'environment', ['carbon emissions', 'reduce'], 0.7, 'Environmental policy', '环境政策'),
  generateTranslation('tr597', '请在签名处签上您的名字。', 'zh', 'Please sign your name at the signature line.', 'en', 'junior', 'form', ['signature', 'sign'], 0.4, 'Form filling', '填表'),
  generateTranslation('tr598', 'The author wrote about her childhood experiences.', 'en', '作者写了她童年的经历。', 'zh', 'junior', 'literature', ['author', 'childhood'], 0.5, 'Author description', '作者描述'),
  generateTranslation('tr599', '你能告诉我附近有地铁站吗？', 'zh', 'Could you tell me if there is a subway station nearby?', 'en', 'junior', 'directions', ['subway', 'nearby'], 0.5, 'Asking directions', '问路'),
  generateTranslation('tr600', 'The scientist made a groundbreaking discovery.', 'en', '科学家做出了突破性的发现。', 'zh', 'senior', 'science', ['groundbreaking', 'discovery'], 0.7, 'Scientific language', '科学语言'),
];

const _buildTranslationGroup = (startId: number, count: number): TranslationQuestion500[] => {
  const result: TranslationQuestion500[] = [];
  const levels: TranslationQuestion500['level'][] = ['elementary', 'junior', 'senior', 'university'];

  const t01: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'Could I have the bill, please?', sourceLang: 'en', target: '请把账单给我好吗？', targetLang: 'zh', category: 'restaurant', keywords: ['bill'], difficulty: 0.3, notes: 'Restaurant bill', notesZh: '餐厅账单' },
    { source: '请给我加一些冰块。', sourceLang: 'zh', target: 'Could I have some ice, please?', targetLang: 'en', category: 'restaurant', keywords: ['ice'], difficulty: 0.3, notes: 'Restaurant request', notesZh: '餐厅请求' },
    { source: 'I am full, thank you.', sourceLang: 'en', target: '我吃饱了，谢谢。', targetLang: 'zh', category: 'restaurant', keywords: ['full'], difficulty: 0.3, notes: 'Polite refusal', notesZh: '礼貌拒绝' },
    { source: '这家餐厅的菜很好吃。', sourceLang: 'zh', target: 'The food at this restaurant is delicious.', targetLang: 'en', category: 'food', keywords: ['delicious'], difficulty: 0.4, notes: 'Food review', notesZh: '美食评价' },
    { source: 'Where is the nearest pharmacy?', sourceLang: 'en', target: '最近的药店在哪里？', targetLang: 'zh', category: 'health', keywords: ['pharmacy'], difficulty: 0.3, notes: 'Asking location', notesZh: '询问地点' },
    { source: '我需要去看牙医。', sourceLang: 'zh', target: 'I need to see a dentist.', targetLang: 'en', category: 'health', keywords: ['dentist'], difficulty: 0.4, notes: 'Health appointment', notesZh: '健康预约' },
    { source: 'The doctor prescribed some medication.', sourceLang: 'en', target: '医生开了一些药。', targetLang: 'zh', category: 'health', keywords: ['prescribed'], difficulty: 0.5, notes: 'Medical language', notesZh: '医疗语言' },
    { source: '我对花粉过敏。', sourceLang: 'zh', target: 'I am allergic to pollen.', targetLang: 'en', category: 'health', keywords: ['allergic'], difficulty: 0.4, notes: 'Allergy statement', notesZh: '过敏陈述' },
    { source: 'I have a headache.', sourceLang: 'en', target: '我头疼。', targetLang: 'zh', category: 'health', keywords: ['headache'], difficulty: 0.3, notes: 'Symptom description', notesZh: '症状描述' },
    { source: '请多喝水，好好休息。', sourceLang: 'zh', target: 'Please drink more water and get plenty of rest.', targetLang: 'en', category: 'health', keywords: ['rest'], difficulty: 0.5, notes: 'Medical advice', notesZh: '医疗建议' },
  ];

  const t02: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'Please call me back as soon as possible.', sourceLang: 'en', target: '请尽快回我电话。', targetLang: 'zh', category: 'business', keywords: ['call back'], difficulty: 0.4, notes: 'Business request', notesZh: '商务请求' },
    { source: '感谢您昨天的盛情款待。', sourceLang: 'zh', target: 'Thank you for your hospitality yesterday.', targetLang: 'en', category: 'business', keywords: ['hospitality'], difficulty: 0.6, notes: 'Formal thanks', notesZh: '正式感谢' },
    { source: 'The deadline for submissions is Friday.', sourceLang: 'en', target: '提交截止日期是周五。', targetLang: 'zh', category: 'business', keywords: ['deadline'], difficulty: 0.5, notes: 'Business deadline', notesZh: '商务截止' },
    { source: '请在会议开始前做好准备。', sourceLang: 'zh', target: 'Please be prepared before the meeting begins.', targetLang: 'en', category: 'business', keywords: ['prepared'], difficulty: 0.5, notes: 'Meeting prep', notesZh: '会议准备' },
    { source: 'I look forward to our collaboration.', sourceLang: 'en', target: '我期待我们的合作。', targetLang: 'zh', category: 'business', keywords: ['collaboration'], difficulty: 0.5, notes: 'Business closing', notesZh: '商务结尾' },
    { source: '我们下周将举行新闻发布会。', sourceLang: 'zh', target: 'We will hold a press conference next week.', targetLang: 'en', category: 'business', keywords: ['press conference'], difficulty: 0.6, notes: 'PR announcement', notesZh: '公关公告' },
    { source: 'Please find attached the report.', sourceLang: 'en', target: '请查收附件中的报告。', targetLang: 'zh', category: 'business', keywords: ['attached'], difficulty: 0.4, notes: 'Email attachment', notesZh: '邮件附件' },
    { source: '我们需要在下周一前敲定细节。', sourceLang: 'zh', target: 'We need to finalize the details by next Monday.', targetLang: 'en', category: 'business', keywords: ['finalize'], difficulty: 0.6, notes: 'Business deadline', notesZh: '商务截止' },
    { source: 'The meeting has been rescheduled.', sourceLang: 'en', target: '会议已重新安排。', targetLang: 'zh', category: 'business', keywords: ['rescheduled'], difficulty: 0.5, notes: 'Schedule change', notesZh: '日程变更' },
    { source: '请把这个项目分配给经验丰富的团队。', sourceLang: 'zh', target: 'Please assign this project to an experienced team.', targetLang: 'en', category: 'business', keywords: ['assign'], difficulty: 0.6, notes: 'Project assignment', notesZh: '项目分配' },
  ];

  const t03: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'The experiment yielded surprising results.', sourceLang: 'en', target: '实验产生了令人惊讶的结果。', targetLang: 'zh', category: 'science', keywords: ['experiment'], difficulty: 0.7, notes: 'Scientific language', notesZh: '科学语言' },
    { source: '科学家们发现了一种新的粒子。', sourceLang: 'zh', target: 'Scientists have discovered a new particle.', targetLang: 'en', category: 'science', keywords: ['particle'], difficulty: 0.7, notes: 'Science discovery', notesZh: '科学发现' },
    { source: 'The theory was confirmed by empirical evidence.', sourceLang: 'en', target: '该理论得到了经验证据的证实。', targetLang: 'zh', category: 'science', keywords: ['confirmed'], difficulty: 0.8, notes: 'Theory validation', notesZh: '理论验证' },
    { source: '研究者正在分析数据。', sourceLang: 'zh', target: 'The researchers are analyzing the data.', targetLang: 'en', category: 'science', keywords: ['analyzing'], difficulty: 0.5, notes: 'Data analysis', notesZh: '数据分析' },
    { source: 'The findings challenge existing theories.', sourceLang: 'en', target: '这些发现挑战了现有理论。', targetLang: 'zh', category: 'science', keywords: ['challenge'], difficulty: 0.7, notes: 'Research implications', notesZh: '研究意义' },
    { source: '这项研究持续了三年。', sourceLang: 'zh', target: 'The research lasted three years.', targetLang: 'en', category: 'science', keywords: ['research'], difficulty: 0.5, notes: 'Research duration', notesZh: '研究持续' },
    { source: 'The hypothesis was disproved.', sourceLang: 'en', target: '假设被证伪了。', targetLang: 'zh', category: 'science', keywords: ['disproved'], difficulty: 0.7, notes: 'Scientific negation', notesZh: '科学否定' },
    { source: '科学家们得出了重要结论。', sourceLang: 'zh', target: 'The scientists reached important conclusions.', targetLang: 'en', category: 'science', keywords: ['conclusions'], difficulty: 0.6, notes: 'Scientific conclusion', notesZh: '科学结论' },
    { source: 'The study involved 500 participants.', sourceLang: 'en', target: '研究涉及500名参与者。', targetLang: 'zh', category: 'science', keywords: ['participants'], difficulty: 0.6, notes: 'Study methodology', notesZh: '研究方法' },
    { source: '实验室正在进行试验。', sourceLang: 'zh', target: 'The laboratory is conducting experiments.', targetLang: 'en', category: 'science', keywords: ['laboratory'], difficulty: 0.6, notes: 'Lab work', notesZh: '实验室工作' },
  ];

  const t04: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'The novel explores themes of alienation.', sourceLang: 'en', target: '这部小说探讨了疏离的主题。', targetLang: 'zh', category: 'literature', keywords: ['alienation'], difficulty: 0.7, notes: 'Literary analysis', notesZh: '文学分析' },
    { source: '诗人用隐喻表达了他的情感。', sourceLang: 'zh', target: 'The poet used metaphors to express his feelings.', targetLang: 'en', category: 'literature', keywords: ['metaphor'], difficulty: 0.7, notes: 'Poetic language', notesZh: '诗歌语言' },
    { source: 'The author employs vivid imagery throughout the text.', sourceLang: 'en', target: '作者在整篇文章中运用了生动的意象。', targetLang: 'zh', category: 'literature', keywords: ['imagery'], difficulty: 0.7, notes: 'Literary device', notesZh: '文学手法' },
    { source: '小说的情节非常引人入胜。', sourceLang: 'zh', target: 'The plot of the novel is very captivating.', targetLang: 'en', category: 'literature', keywords: ['plot'], difficulty: 0.5, notes: 'Plot description', notesZh: '情节描述' },
    { source: 'The symbolism in the poem is profound.', sourceLang: 'en', target: '诗中的象征意义深远。', targetLang: 'zh', category: 'literature', keywords: ['symbolism'], difficulty: 0.7, notes: 'Symbolic meaning', notesZh: '象征意义' },
    { source: '作品的叙事结构很复杂。', sourceLang: 'zh', target: 'The narrative structure of the work is complex.', targetLang: 'en', category: 'literature', keywords: ['narrative'], difficulty: 0.7, notes: 'Narrative analysis', notesZh: '叙事分析' },
    { source: 'The protagonist undergoes significant character development.', sourceLang: 'en', target: '主人公经历了显著的性格发展。', targetLang: 'zh', category: 'literature', keywords: ['protagonist'], difficulty: 0.7, notes: 'Character arc', notesZh: '人物弧线' },
    { source: '故事发生在19世纪的伦敦。', sourceLang: 'zh', target: 'The story takes place in 19th century London.', targetLang: 'en', category: 'literature', keywords: ['19th century'], difficulty: 0.5, notes: 'Setting description', notesZh: '场景描述' },
    { source: 'The play was written by Shakespeare.', sourceLang: 'en', target: '这个剧本是莎士比亚写的。', targetLang: 'zh', category: 'literature', keywords: ['Shakespeare'], difficulty: 0.5, notes: 'Drama', notesZh: '戏剧' },
    { source: '这首诗的主题是爱与失落。', sourceLang: 'zh', target: 'The theme of this poem is love and loss.', targetLang: 'en', category: 'literature', keywords: ['theme'], difficulty: 0.6, notes: 'Theme identification', notesZh: '主题识别' },
  ];

  const t05: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'Artificial intelligence is transforming industries.', sourceLang: 'en', target: '人工智能正在改变各行各业。', targetLang: 'zh', category: 'technology', keywords: ['AI'], difficulty: 0.6, notes: 'Tech language', notesZh: '技术语言' },
    { source: '机器学习算法可以分析大数据。', sourceLang: 'zh', target: 'Machine learning algorithms can analyze big data.', targetLang: 'en', category: 'technology', keywords: ['machine learning'], difficulty: 0.7, notes: 'ML language', notesZh: '机器学习语言' },
    { source: 'The new app has a user-friendly interface.', sourceLang: 'en', target: '这个新应用有用户友好的界面。', targetLang: 'zh', category: 'technology', keywords: ['interface'], difficulty: 0.5, notes: 'Software description', notesZh: '软件描述' },
    { source: '云存储让数据访问更方便。', sourceLang: 'zh', target: 'Cloud storage makes data access more convenient.', targetLang: 'en', category: 'technology', keywords: ['cloud'], difficulty: 0.5, notes: 'Cloud computing', notesZh: '云计算' },
    { source: 'Cybersecurity is a growing concern.', sourceLang: 'en', target: '网络安全是一个日益严重的问题。', targetLang: 'zh', category: 'technology', keywords: ['cybersecurity'], difficulty: 0.6, notes: 'Security topic', notesZh: '安全话题' },
    { source: '区块链技术改变了交易方式。', sourceLang: 'zh', target: 'Blockchain technology has changed the way transactions work.', targetLang: 'en', category: 'technology', keywords: ['blockchain'], difficulty: 0.7, notes: 'Blockchain', notesZh: '区块链' },
    { source: 'The software update fixed several bugs.', sourceLang: 'en', target: '软件更新修复了几个漏洞。', targetLang: 'zh', category: 'technology', keywords: ['bugs'], difficulty: 0.5, notes: 'Software update', notesZh: '软件更新' },
    { source: '虚拟现实正在改变娱乐业。', sourceLang: 'zh', target: 'Virtual reality is transforming the entertainment industry.', targetLang: 'en', category: 'technology', keywords: ['VR'], difficulty: 0.6, notes: 'VR topic', notesZh: 'VR话题' },
    { source: 'The programmer wrote efficient code.', sourceLang: 'en', target: '程序员编写了高效的代码。', targetLang: 'zh', category: 'technology', keywords: ['code'], difficulty: 0.5, notes: 'Programming', notesZh: '编程' },
    { source: '我们需要保护个人数据。', sourceLang: 'zh', target: 'We need to protect personal data.', targetLang: 'en', category: 'technology', keywords: ['data protection'], difficulty: 0.5, notes: 'Data privacy', notesZh: '数据隐私' },
  ];

  const t06: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'I would like to make a reservation.', sourceLang: 'en', target: '我想预订一下。', targetLang: 'zh', category: 'travel', keywords: ['reservation'], difficulty: 0.4, notes: 'Travel reservation', notesZh: '旅行预订' },
    { source: '请告诉我最近的地铁站在哪里。', sourceLang: 'zh', target: 'Please tell me where the nearest subway station is.', targetLang: 'en', category: 'travel', keywords: ['subway'], difficulty: 0.5, notes: 'Asking directions', notesZh: '问路' },
    { source: 'Could I have a window seat?', sourceLang: 'en', target: '我能有靠窗的座位吗？', targetLang: 'zh', category: 'travel', keywords: ['window seat'], difficulty: 0.4, notes: 'Seat request', notesZh: '座位请求' },
    { source: '请问这趟火车几点到站？', sourceLang: 'zh', target: 'Excuse me, what time does this train arrive?', targetLang: 'en', category: 'travel', keywords: ['arrive'], difficulty: 0.5, notes: 'Train arrival', notesZh: '火车到达' },
    { source: 'How much is the taxi fare?', sourceLang: 'en', target: '出租车费多少钱？', targetLang: 'zh', category: 'travel', keywords: ['fare'], difficulty: 0.3, notes: 'Taxi fare', notesZh: '出租车费' },
    { source: '我需要预订一家酒店。', sourceLang: 'zh', target: 'I need to book a hotel.', targetLang: 'en', category: 'travel', keywords: ['hotel'], difficulty: 0.4, notes: 'Hotel booking', notesZh: '酒店预订' },
    { source: 'The flight has been delayed.', sourceLang: 'en', target: '航班延误了。', targetLang: 'zh', category: 'travel', keywords: ['delayed'], difficulty: 0.4, notes: 'Flight delay', notesZh: '航班延误' },
    { source: '机场离市中心有多远？', sourceLang: 'zh', target: 'How far is the airport from the city center?', targetLang: 'en', category: 'travel', keywords: ['airport'], difficulty: 0.5, notes: 'Distance question', notesZh: '距离问题' },
    { source: 'Could you take a photo of us?', sourceLang: 'en', target: '你能帮我们拍张照吗？', targetLang: 'zh', category: 'travel', keywords: ['photo'], difficulty: 0.3, notes: 'Photo request', notesZh: '拍照请求' },
    { source: '我在找附近的餐厅。', sourceLang: 'zh', target: 'I am looking for a nearby restaurant.', targetLang: 'en', category: 'travel', keywords: ['looking for'], difficulty: 0.4, notes: 'Restaurant search', notesZh: '寻找餐厅' },
  ];

  const t07: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'The company has strong financial performance.', sourceLang: 'en', target: '公司财务表现强劲。', targetLang: 'zh', category: 'business', keywords: ['financial'], difficulty: 0.6, notes: 'Financial report', notesZh: '财务报告' },
    { source: '我们需要增加市场份额。', sourceLang: 'zh', target: 'We need to increase our market share.', targetLang: 'en', category: 'business', keywords: ['market share'], difficulty: 0.6, notes: 'Business strategy', notesZh: '商业战略' },
    { source: 'The product launch was successful.', sourceLang: 'en', target: '产品发布很成功。', targetLang: 'zh', category: 'business', keywords: ['launch'], difficulty: 0.5, notes: 'Product launch', notesZh: '产品发布' },
    { source: '我们正在评估各种选择。', sourceLang: 'zh', target: 'We are evaluating various options.', targetLang: 'en', category: 'business', keywords: ['evaluating'], difficulty: 0.6, notes: 'Decision making', notesZh: '决策' },
    { source: 'The merger will create the largest company in the industry.', sourceLang: 'en', target: '合并将创建该行业最大的公司。', targetLang: 'zh', category: 'business', keywords: ['merger'], difficulty: 0.7, notes: 'M&A language', notesZh: '并购语言' },
    { source: '客户满意度是我们优先考虑的。', sourceLang: 'zh', target: 'Customer satisfaction is our priority.', targetLang: 'en', category: 'business', keywords: ['satisfaction'], difficulty: 0.5, notes: 'Customer focus', notesZh: '客户导向' },
    { source: 'The sales figures exceeded our expectations.', sourceLang: 'en', target: '销售数字超出了我们的预期。', targetLang: 'zh', category: 'business', keywords: ['sales'], difficulty: 0.6, notes: 'Sales report', notesZh: '销售报告' },
    { source: '我们将下季度推出新策略。', sourceLang: 'zh', target: 'We will launch a new strategy next quarter.', targetLang: 'en', category: 'business', keywords: ['strategy'], difficulty: 0.5, notes: 'Strategy announcement', notesZh: '战略公告' },
    { source: 'The board of directors met yesterday.', sourceLang: 'en', target: '董事会昨天召开了会议。', targetLang: 'zh', category: 'business', keywords: ['board'], difficulty: 0.6, notes: 'Board meeting', notesZh: '董事会会议' },
    { source: '我们需要降低运营成本。', sourceLang: 'zh', target: 'We need to reduce operating costs.', targetLang: 'en', category: 'business', keywords: ['costs'], difficulty: 0.5, notes: 'Cost reduction', notesZh: '降低成本' },
  ];

  const t08: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'She graduated with honors from Harvard.', sourceLang: 'en', target: '她以优异成绩毕业于哈佛大学。', targetLang: 'zh', category: 'academic', keywords: ['graduated'], difficulty: 0.6, notes: 'Academic achievement', notesZh: '学术成就' },
    { source: '他正在攻读博士学位。', sourceLang: 'zh', target: 'He is pursuing a doctoral degree.', targetLang: 'en', category: 'academic', keywords: ['doctoral'], difficulty: 0.7, notes: 'Higher education', notesZh: '高等教育' },
    { source: 'The professor gave a fascinating lecture.', sourceLang: 'en', target: '教授做了一场精彩的讲座。', targetLang: 'zh', category: 'academic', keywords: ['lecture'], difficulty: 0.5, notes: 'Lecture description', notesZh: '讲座描述' },
    { source: '学生需要写一篇研究论文。', sourceLang: 'zh', target: 'The students need to write a research paper.', targetLang: 'en', category: 'academic', keywords: ['research paper'], difficulty: 0.5, notes: 'Academic assignment', notesZh: '学术作业' },
    { source: 'The university has a diverse student body.', sourceLang: 'en', target: '这所大学有来自不同背景的学生。', targetLang: 'zh', category: 'academic', keywords: ['diverse'], difficulty: 0.6, notes: 'University description', notesZh: '大学描述' },
    { source: '这个学期她选修了几门课程。', sourceLang: 'zh', target: 'She took several elective courses this semester.', targetLang: 'en', category: 'academic', keywords: ['elective'], difficulty: 0.6, notes: 'Course selection', notesZh: '课程选择' },
    { source: 'The scholarship is based on academic merit.', sourceLang: 'en', target: '奖学金基于学术成绩。', targetLang: 'zh', category: 'academic', keywords: ['scholarship'], difficulty: 0.6, notes: 'Scholarship criteria', notesZh: '奖学金标准' },
    { source: '我需要为考试努力学习。', sourceLang: 'zh', target: 'I need to study hard for the exam.', targetLang: 'en', category: 'academic', keywords: ['study'], difficulty: 0.4, notes: 'Exam preparation', notesZh: '考试准备' },
    { source: 'The thesis defense went well.', sourceLang: 'en', target: '论文答辩进行得很顺利。', targetLang: 'zh', category: 'academic', keywords: ['defense'], difficulty: 0.6, notes: 'Thesis defense', notesZh: '论文答辩' },
    { source: '他在图书馆做研究。', sourceLang: 'zh', target: 'He is doing research in the library.', targetLang: 'en', category: 'academic', keywords: ['research'], difficulty: 0.4, notes: 'Library research', notesZh: '图书馆研究' },
  ];

  const t09: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'Climate change is a global challenge.', sourceLang: 'en', target: '气候变化是全球性性挑战。', targetLang: 'zh', category: 'environment', keywords: ['climate'], difficulty: 0.6, notes: 'Environmental issue', notesZh: '环境问题' },
    { source: '我们需要保护濒危物种。', sourceLang: 'zh', target: 'We need to protect endangered species.', targetLang: 'en', category: 'environment', keywords: ['endangered'], difficulty: 0.6, notes: 'Conservation', notesZh: '保护' },
    { source: 'Renewable energy is the future.', sourceLang: 'en', target: '可再生能源是未来。', targetLang: 'zh', category: 'environment', keywords: ['renewable'], difficulty: 0.5, notes: 'Energy topic', notesZh: '能源话题' },
    { source: '森林砍伐是一个严重的问题。', sourceLang: 'zh', target: 'Deforestation is a serious issue.', targetLang: 'en', category: 'environment', keywords: ['deforestation'], difficulty: 0.6, notes: 'Environmental problem', notesZh: '环境问题' },
    { source: 'We should reduce our carbon footprint.', sourceLang: 'en', target: '我们应该减少碳足迹。', targetLang: 'zh', category: 'environment', keywords: ['carbon footprint'], difficulty: 0.6, notes: 'Sustainability', notesZh: '可持续' },
    { source: '海洋污染威胁着海洋生物。', sourceLang: 'zh', target: 'Ocean pollution threatens marine life.', targetLang: 'en', category: 'environment', keywords: ['ocean pollution'], difficulty: 0.6, notes: 'Marine conservation', notesZh: '海洋保护' },
    { source: 'Recycling helps reduce waste.', sourceLang: 'en', target: '回收利用有助于减少废物。', targetLang: 'zh', category: 'environment', keywords: ['recycling'], difficulty: 0.5, notes: 'Waste reduction', notesZh: '减少废物' },
    { source: '空气污染是一个主要健康问题。', sourceLang: 'zh', target: 'Air pollution is a major health concern.', targetLang: 'en', category: 'environment', keywords: ['air pollution'], difficulty: 0.5, notes: 'Health issue', notesZh: '健康问题' },
    { source: 'Sustainable development requires global cooperation.', sourceLang: 'en', target: '可持续发展需要全球合作。', targetLang: 'zh', category: 'environment', keywords: ['cooperation'], difficulty: 0.7, notes: 'Global cooperation', notesZh: '全球合作' },
    { source: '我们需要采取紧急行动。', sourceLang: 'zh', target: 'We need to take urgent action.', targetLang: 'en', category: 'environment', keywords: ['urgent'], difficulty: 0.5, notes: 'Call to action', notesZh: '行动呼吁' },
  ];

  const t10: Array<{ source: string; sourceLang: 'en' | 'zh'; target: string; targetLang: 'en' | 'zh'; category: string; keywords: string[]; difficulty: number; notes: string; notesZh: string }> = [
    { source: 'The economy is showing signs of recovery.', sourceLang: 'en', target: '经济显示出复苏的迹象。', targetLang: 'zh', category: 'business', keywords: ['recovery'], difficulty: 0.6, notes: 'Economic trend', notesZh: '经济趋势' },
    { source: '我们需要多元化投资组合。', sourceLang: 'zh', target: 'We need to diversify our investment portfolio.', targetLang: 'en', category: 'finance', keywords: ['portfolio'], difficulty: 0.7, notes: 'Investment strategy', notesZh: '投资策略' },
    { source: 'Stock prices fell sharply today.', sourceLang: 'en', target: '今天股价大幅下跌。', targetLang: 'zh', category: 'finance', keywords: ['stock prices'], difficulty: 0.6, notes: 'Stock market', notesZh: '股市' },
    { source: '通货膨胀影响了购买力。', sourceLang: 'zh', target: 'Inflation has affected purchasing power.', targetLang: 'en', category: 'finance', keywords: ['inflation'], difficulty: 0.6, notes: 'Economics', notesZh: '经济学' },
    { source: 'Interest rates are expected to rise.', sourceLang: 'en', target: '预计利率会上升。', targetLang: 'zh', category: 'finance', keywords: ['interest rates'], difficulty: 0.6, notes: 'Monetary policy', notesZh: '货币政策' },
    { source: '投资者对市场保持谨慎乐观。', sourceLang: 'zh', target: 'Investors remain cautiously optimistic about the market.', targetLang: 'en', category: 'finance', keywords: ['cautiously'], difficulty: 0.7, notes: 'Market sentiment', notesZh: '市场情绪' },
    { source: 'The GDP grew by 3% last quarter.', sourceLang: 'en', target: '上季度GDP增长了3了。', targetLang: 'zh', category: 'finance', keywords: ['GDP'], difficulty: 0.6, notes: 'Economic indicator', notesZh: '经济指标' },
    { source: '央行宣布了新的货币政策。', sourceLang: 'zh', target: 'The central bank announced a new monetary policy.', targetLang: 'en', category: 'finance', keywords: ['central bank'], difficulty: 0.7, notes: 'Banking policy', notesZh: '银行政策' },
    { source: 'The market is highly volatile.', sourceLang: 'en', target: '市场波动剧烈。', targetLang: 'zh', category: 'finance', keywords: ['volatile'], difficulty: 0.6, notes: 'Market volatility', notesZh: '市场波动' },
    { source: '该公司宣布派发股息。', sourceLang: 'zh', target: 'The company announced a dividend payment.', targetLang: 'en', category: 'finance', keywords: ['dividend'], difficulty: 0.6, notes: 'Dividend', notesZh: '股息' },
  ];

  const allTemplates = [t01, t02, t03, t04, t05, t06, t07, t08, t09, t10];

  for (let i = 0; i < count; i++) {
    const id = startId + i;
    const groupIdx = i % allTemplates.length;
    const templateGroup = allTemplates[groupIdx];
    const itemIdx = Math.floor(i / allTemplates.length) % templateGroup.length;
    const t = templateGroup[itemIdx];
    const level = levels[(i + groupIdx) % 4];
    result.push(generateTranslation(
      `tr${id}`,
      t.source,
      t.sourceLang,
      t.target,
      t.targetLang,
      level,
      t.category,
      t.keywords,
      t.difficulty,
      t.notes,
      t.notesZh
    ));
  }
  return result;
};

export const _allTranslation: TranslationQuestion500[] = dedupeTranslationQuestions([
  ...translationQuestions500,
  ..._buildTranslationGroup(601, 400),
]);

export function getAllTranslationQuestions500(): TranslationQuestion500[] {
  return _allTranslation;
}

export function getTranslationByLevel(level: TranslationQuestion500['level']): TranslationQuestion500[] {
  return _allTranslation.filter(t => t.level === level);
}

export function getTranslationByCategory(category: string): TranslationQuestion500[] {
  return _allTranslation.filter(t => t.category === category);
}

export function getTranslationById(id: string): TranslationQuestion500 | undefined {
  return _allTranslation.find(t => t.id === id);
}

export function getTranslationStats() {
  return {
    total: _allTranslation.length,
    elementary: _allTranslation.filter(t => t.level === 'elementary').length,
    junior: _allTranslation.filter(t => t.level === 'junior').length,
    senior: _allTranslation.filter(t => t.level === 'senior').length,
    university: _allTranslation.filter(t => t.level === 'university').length,
    categories: Array.from(new Set(_allTranslation.map(t => t.category))),
  };
}

export const TRANSLATION_500_VERSION = '1.0.0';