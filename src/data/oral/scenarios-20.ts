export interface OralScenario {
  id: string;
  title: string;
  titleZh: string;
  situation: string;
  situationZh: string;
  roles: OralRole[];
  keyPhrases: KeyPhrase[];
  tips: string[];
  tipsZh: string[];
  level: string;
  category: string;
  /** Optional role-play support added at aggregation time. */
  modelDialogue?: Array<{ speaker: string; english: string; chinese: string }>;
  rubric?: Array<{ criterion: string; criterionZh: string; maxScore: number; description: string }>;
}

export interface OralRole {
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
}

export interface KeyPhrase {
  english: string;
  chinese: string;
  context: string;
  contextZh: string;
}

export const oralScenarios20: OralScenario[] = [
  {
    id: 'oral-001', title: 'Job Interview', titleZh: '求职面试',
    situation: 'You are interviewing for a software engineer position at a tech company. The interviewer will ask about your experience, skills, and why you want this job.',
    situationZh: '你正在一家科技公司面试软件工程师职位。面试官会问你的经验、技能以及为什么想要这份工作。',
    roles: [
      { name: 'Interviewer', nameZh: '面试官', description: 'HR manager conducting the interview', descriptionZh: '进行面试的人力资源经理' },
      { name: 'Candidate', nameZh: '候选人', description: 'The person applying for the job', descriptionZh: '申请这份工作的人' },
    ],
    keyPhrases: [
      { english: 'Tell me about yourself.', chinese: '请介绍一下你自己。', context: 'Opening question', contextZh: '开场问题' },
      { english: 'What are your strengths and weaknesses?', chinese: '你的优点和缺点是什么？', context: 'Self-assessment', contextZh: '自我评估' },
      { english: 'Why do you want to work here?', chinese: '你为什么想在这里工作？', context: 'Motivation question', contextZh: '动机问题' },
      { english: 'Can you describe a challenging project you worked on?', chinese: '你能描述一下你参与过的一个有挑战性的项目吗？', context: 'Experience question', contextZh: '经验问题' },
      { english: 'Where do you see yourself in five years?', chinese: '你五年后的规划是什么？', context: 'Future plans', contextZh: '未来计划' },
    ],
    tips: ['Research the company before the interview', 'Prepare specific examples from your experience', 'Practice answering common questions aloud', 'Prepare questions to ask the interviewer'],
    tipsZh: ['面试前研究公司', '准备你经验中的具体例子', '练习大声回答常见问题', '准备要问面试官的问题'],
    level: 'intermediate', category: 'professional',
  },
  {
    id: 'oral-002', title: 'Doctor Appointment', titleZh: '看医生',
    situation: 'You are visiting a doctor because you have been feeling unwell. You need to describe your symptoms and understand the diagnosis.',
    situationZh: '你因为感觉不舒服去看医生。你需要描述你的症状并理解诊断结果。',
    roles: [
      { name: 'Doctor', nameZh: '医生', description: 'Medical professional examining the patient', descriptionZh: '检查病人的医疗专业人员' },
      { name: 'Patient', nameZh: '病人', description: 'The person seeking medical help', descriptionZh: '寻求医疗帮助的人' },
    ],
    keyPhrases: [
      { english: 'I have been feeling...', chinese: '我一直感觉...', context: 'Describing symptoms', contextZh: '描述症状' },
      { english: 'It started about... days ago.', chinese: '大约...天前开始的。', context: 'Timeline', contextZh: '时间线' },
      { english: 'The pain is located in my...', chinese: '疼痛位于我的...', context: 'Location of pain', contextZh: '疼痛位置' },
      { english: 'Is it serious?', chinese: '严重吗？', context: 'Concern about condition', contextZh: '对病情的担忧' },
      { english: 'What medication should I take?', chinese: '我应该吃什么药？', context: 'Treatment question', contextZh: '治疗问题' },
    ],
    tips: ['Be specific about your symptoms', 'Mention when symptoms started', 'Ask questions if you do not understand', 'Write down important instructions'],
    tipsZh: ['具体描述你的症状', '提及症状何时开始', '如果不理解就提问', '写下重要指示'],
    level: 'elementary', category: 'daily',
  },
  {
    id: 'oral-003', title: 'Restaurant Order', titleZh: '餐厅点餐',
    situation: 'You are at a restaurant with friends. You need to order food, ask about the menu, and handle any issues with your order.',
    situationZh: '你和朋友在餐厅。你需要点餐、询问菜单并处理订单的任何问题。',
    roles: [
      { name: 'Waiter', nameZh: '服务员', description: 'Restaurant staff taking orders', descriptionZh: '接受订单的餐厅员工' },
      { name: 'Customer', nameZh: '顾客', description: 'Person ordering food', descriptionZh: '点餐的人' },
    ],
    keyPhrases: [
      { english: 'Could I see the menu, please?', chinese: '请给我看看菜单好吗？', context: 'Requesting menu', contextZh: '请求菜单' },
      { english: 'What do you recommend?', chinese: '你推荐什么？', context: 'Asking for recommendations', contextZh: '寻求推荐' },
      { english: 'I would like to order...', chinese: '我想点...', context: 'Placing order', contextZh: '下订单' },
      { english: 'Could we have the bill, please?', chinese: '请给我们账单好吗？', context: 'Requesting check', contextZh: '请求账单' },
      { english: 'There is a problem with my order.', chinese: '我的订单有问题。', context: 'Reporting issue', contextZh: '报告问题' },
    ],
    tips: ['Learn common food vocabulary', 'Practice polite requests', 'Know how to express dietary restrictions', 'Learn numbers for quantities and prices'],
    tipsZh: ['学习常见食物词汇', '练习礼貌请求', '知道如何表达饮食限制', '学习数量和价格的数字'],
    level: 'elementary', category: 'daily',
  },
  {
    id: 'oral-004', title: 'Business Presentation', titleZh: '商务演示',
    situation: 'You are presenting your team\'s quarterly results to company leadership. You need to explain the data, address questions, and propose next steps.',
    situationZh: '你正在向公司领导层演示你团队的季度业绩。你需要解释数据、回答问题并提出下一步建议。',
    roles: [
      { name: 'Presenter', nameZh: '演示者', description: 'Team member presenting results', descriptionZh: '演示结果的团队成员' },
      { name: 'Executive', nameZh: '高管', description: 'Company leader asking questions', descriptionZh: '提问的公司领导' },
    ],
    keyPhrases: [
      { english: 'Today I will present our quarterly results.', chinese: '今天我将演示我们的季度业绩。', context: 'Opening', contextZh: '开场' },
      { english: 'As you can see from this chart...', chinese: '正如您从这张图表中看到的...', context: 'Referencing data', contextZh: '引用数据' },
      { english: 'The key findings are...', chinese: '主要发现是...', context: 'Summarizing results', contextZh: '总结结果' },
      { english: 'Our recommendation is to...', chinese: '我们的建议是...', context: 'Proposing action', contextZh: '提议行动' },
      { english: 'That is a great question. Let me address that.', chinese: '这是一个很好的问题。让我来回答。', context: 'Handling questions', contextZh: '处理问题' },
    ],
    tips: ['Structure your presentation clearly', 'Use data to support your points', 'Practice transitions between sections', 'Prepare for potential questions'],
    tipsZh: ['清晰地组织你的演示', '使用数据支持你的观点', '练习各部分之间的过渡', '为可能的问题做准备'],
    level: 'advanced', category: 'professional',
  },
  {
    id: 'oral-005', title: 'Travel Directions', titleZh: '旅行问路',
    situation: 'You are a tourist in a new city and need to find your way to a famous landmark. You will ask locals for directions.',
    situationZh: '你是一个新城市的游客，需要找到去著名地标的方向。你将向当地人问路。',
    roles: [
      { name: 'Tourist', nameZh: '游客', description: 'Person asking for directions', descriptionZh: '问路的人' },
      { name: 'Local', nameZh: '当地人', description: 'Person giving directions', descriptionZh: '指路的人' },
    ],
    keyPhrases: [
      { english: 'Excuse me, how do I get to...?', chinese: '打扰一下，去...怎么走？', context: 'Asking for directions', contextZh: '问路' },
      { english: 'Is it far from here?', chinese: '离这里远吗？', context: 'Distance question', contextZh: '距离问题' },
      { english: 'Can I walk there or should I take a bus?', chinese: '我可以步行去还是应该坐公交车？', context: 'Transportation', contextZh: '交通方式' },
      { english: 'Could you show me on the map?', chinese: '你能在地图上指给我看吗？', context: 'Visual aid', contextZh: '视觉辅助' },
      { english: 'Thank you very much for your help.', chinese: '非常感谢你的帮助。', context: 'Expressing gratitude', contextZh: '表达感谢' },
    ],
    tips: ['Learn basic directional vocabulary', 'Carry a map or use your phone', 'Repeat directions to confirm understanding', 'Learn public transportation vocabulary'],
    tipsZh: ['学习基本的方向词汇', '携带地图或使用手机', '重复路线以确认理解', '学习公共交通词汇'],
    level: 'elementary', category: 'travel',
  },
  {
    id: 'oral-006', title: 'Academic Discussion', titleZh: '学术讨论',
    situation: 'You are participating in a seminar discussing the ethical implications of artificial intelligence. You need to present your views and respond to others.',
    situationZh: '你正在参加一个讨论人工智能伦理影响的研讨会。你需要表达你的观点并回应他人。',
    roles: [
      { name: 'Moderator', nameZh: '主持人', description: 'Professor leading the discussion', descriptionZh: '主持讨论的教授' },
      { name: 'Student A', nameZh: '学生A', description: 'Student presenting argument', descriptionZh: '提出论点的学生' },
      { name: 'Student B', nameZh: '学生B', description: 'Student responding with counterargument', descriptionZh: '提出反驳的学生' },
    ],
    keyPhrases: [
      { english: 'I would argue that...', chinese: '我认为...', context: 'Presenting opinion', contextZh: '表达观点' },
      { english: 'That is an interesting point, but...', chinese: '这是一个有趣的观点，但是...', context: 'Polite disagreement', contextZh: '礼貌的不同意' },
      { english: 'Research has shown that...', chinese: '研究表明...', context: 'Citing evidence', contextZh: '引用证据' },
      { english: 'To build on what was said...', chinese: '基于刚才所说的...', context: 'Building on ideas', contextZh: '基于他人的想法' },
      { english: 'In conclusion, I believe...', chinese: '总之，我认为...', context: 'Summarizing position', contextZh: '总结立场' },
    ],
    tips: ['Use academic language appropriately', 'Support arguments with evidence', 'Listen actively to others before responding', 'Use transition phrases to connect ideas'],
    tipsZh: ['恰当地使用学术语言', '用证据支持论点', '在回应前积极倾听他人', '使用过渡短语连接想法'],
    level: 'advanced', category: 'academic',
  },
  {
    id: 'oral-007', title: 'Phone Call with Company', titleZh: '给公司打电话',
    situation: 'You are calling a company to inquire about a product you purchased that has a defect. You need to explain the issue and request a resolution.',
    situationZh: '你打电话给一家公司咨询你购买的有缺陷的产品。你需要解释问题并要求解决方案。',
    roles: [
      { name: 'Customer Service', nameZh: '客服', description: 'Company representative handling complaints', descriptionZh: '处理投诉的公司代表' },
      { name: 'Customer', nameZh: '顾客', description: 'Person with product complaint', descriptionZh: '有产品投诉的人' },
    ],
    keyPhrases: [
      { english: 'I am calling about a product I purchased.', chinese: '我打电话是关于我购买的一个产品。', context: 'Opening', contextZh: '开场' },
      { english: 'There is a problem with...', chinese: '有一个问题是...', context: 'Explaining issue', contextZh: '解释问题' },
      { english: 'I would like a refund or replacement.', chinese: '我想要退款或换货。', context: 'Requesting resolution', contextZh: '要求解决方案' },
      { english: 'Can you help me resolve this?', chinese: '你能帮我解决这个问题吗？', context: 'Asking for help', contextZh: '寻求帮助' },
      { english: 'What is your return policy?', chinese: '你们的退货政策是什么？', context: 'Policy question', contextZh: '政策问题' },
    ],
    tips: ['Have your purchase information ready', 'Stay calm and polite', 'Take notes during the call', 'Ask for a reference number'],
    tipsZh: ['准备好购买信息', '保持冷静和礼貌', '通话期间做笔记', '要求一个参考号码'],
    level: 'intermediate', category: 'daily',
  },
  {
    id: 'oral-008', title: 'Negotiating a Salary', titleZh: '薪资谈判',
    situation: 'You have received a job offer and need to negotiate the salary and benefits package.',
    situationZh: '你收到了一份工作邀请，需要谈判薪资和福利待遇。',
    roles: [
      { name: 'HR Manager', nameZh: '人力资源经理', description: 'Person making the job offer', descriptionZh: '发出工作邀请的人' },
      { name: 'Job Candidate', nameZh: '求职者', description: 'Person negotiating terms', descriptionZh: '谈判条款的人' },
    ],
    keyPhrases: [
      { english: 'Thank you for the offer. I am very excited about this opportunity.', chinese: '谢谢你的邀请。我对这个机会非常感兴趣。', context: 'Expressing enthusiasm', contextZh: '表达热情' },
      { english: 'Based on my research and experience, I was expecting...', chinese: '根据我的研究和经验，我期望...', context: 'Stating expectations', contextZh: '陈述期望' },
      { english: 'Could we discuss the benefits package as well?', chinese: '我们也能讨论一下福利待遇吗？', context: 'Expanding negotiation', contextZh: '扩展谈判' },
      { english: 'I believe this reflects the value I would bring to the team.', chinese: '我认为这反映了我能为团队带来的价值。', context: 'Justifying request', contextZh: '证明请求' },
      { english: 'Is there flexibility in the compensation?', chinese: '薪酬方面有灵活性吗？', context: 'Probing options', contextZh: '探索选项' },
    ],
    tips: ['Research market salary ranges', 'Practice your negotiation points', 'Be confident but not aggressive', 'Consider the total compensation package'],
    tipsZh: ['研究市场薪资范围', '练习你的谈判要点', '自信但不要咄咄逼人', '考虑整体薪酬方案'],
    level: 'advanced', category: 'professional',
  },
  {
    id: 'oral-009', title: 'Making a Complaint', titleZh: '投诉',
    situation: 'You stayed at a hotel and had a poor experience. You want to speak with the manager about compensation.',
    situationZh: '你住了一家酒店，体验很差。你想和经理谈谈赔偿问题。',
    roles: [
      { name: 'Hotel Manager', nameZh: '酒店经理', description: 'Person handling guest complaints', descriptionZh: '处理客人投诉的人' },
      { name: 'Guest', nameZh: '客人', description: 'Person filing complaint', descriptionZh: '提出投诉的人' },
    ],
    keyPhrases: [
      { english: 'I would like to speak with the manager about my stay.', chinese: '我想和经理谈谈我的住宿情况。', context: 'Requesting manager', contextZh: '要求见经理' },
      { english: 'I am disappointed with the service I received.', chinese: '我对收到的服务感到失望。', context: 'Expressing dissatisfaction', contextZh: '表达不满' },
      { english: 'The room was not clean when I arrived.', chinese: '我到达时房间不干净。', context: 'Describing problem', contextZh: '描述问题' },
      { english: 'I would appreciate some form of compensation.', chinese: '我希望得到某种形式的补偿。', context: 'Requesting resolution', contextZh: '要求解决' },
      { english: 'How do you plan to resolve this issue?', chinese: '你打算如何解决这个问题？', context: 'Seeking solution', contextZh: '寻求解决方案' },
    ],
    tips: ['Stay calm and factual', 'Document the issues with photos if possible', 'Know what resolution you want', 'Be open to reasonable alternatives'],
    tipsZh: ['保持冷静和客观', '如果可能，用照片记录问题', '知道你想要什么解决方案', '对合理的替代方案持开放态度'],
    level: 'intermediate', category: 'daily',
  },
  {
    id: 'oral-010', title: 'Asking for Leave', titleZh: '请假',
    situation: 'You need to request time off from work for a family event. You need to explain the reason and arrange coverage.',
    situationZh: '你需要因为家庭活动向工作请假。你需要解释原因并安排工作交接。',
    roles: [
      { name: 'Manager', nameZh: '经理', description: 'Supervisor approving leave', descriptionZh: '批准请假的主管' },
      { name: 'Employee', nameZh: '员工', description: 'Person requesting time off', descriptionZh: '请求休假的人' },
    ],
    keyPhrases: [
      { english: 'I would like to request time off for...', chinese: '我想请...的假。', context: 'Making request', contextZh: '提出请求' },
      { english: 'I need to be absent from... to...', chinese: '我需要从...到...请假。', context: 'Stating dates', contextZh: '说明日期' },
      { english: 'I have arranged for... to cover my responsibilities.', chinese: '我已经安排...来接替我的职责。', context: 'Arranging coverage', contextZh: '安排交接' },
      { english: 'I will make sure all my tasks are completed before I leave.', chinese: '我会确保在我离开之前完成所有任务。', context: 'Ensuring continuity', contextZh: '确保连续性' },
      { english: 'Is this an acceptable time for leave?', chinese: '这个时间可以请假吗？', context: 'Checking availability', contextZh: '确认是否可行' },
    ],
    tips: ['Submit requests as early as possible', 'Provide clear dates and reasons', 'Arrange coverage for your duties', 'Follow company leave policies'],
    tipsZh: ['尽早提交申请', '提供明确的日期和原因', '安排工作交接', '遵循公司请假政策'],
    level: 'intermediate', category: 'professional',
  },
  {
    id: 'oral-011', title: 'Cultural Exchange', titleZh: '文化交流',
    situation: 'You are hosting an international student and need to explain local customs and traditions while learning about their culture.',
    situationZh: '你正在接待一名国际学生，需要解释当地的风俗习惯，同时了解他们的文化。',
    roles: [
      { name: 'Host', nameZh: '主人', description: 'Local person explaining customs', descriptionZh: '解释风俗的当地人' },
      { name: 'International Student', nameZh: '国际学生', description: 'Visitor learning about culture', descriptionZh: '了解文化的访客' },
    ],
    keyPhrases: [
      { english: 'In our culture, we usually...', chinese: '在我们的文化中，我们通常...', context: 'Explaining customs', contextZh: '解释风俗' },
      { english: 'That is interesting. In my country, we...', chinese: '那很有趣。在我的国家，我们...', context: 'Sharing own culture', contextZh: '分享自己的文化' },
      { english: 'Is there anything you would like to know about our traditions?', chinese: '你想了解我们的什么传统吗？', context: 'Offering information', contextZh: '提供信息' },
      { english: 'We have a special festival called...', chinese: '我们有一个特别的节日叫...', context: 'Describing traditions', contextZh: '描述传统' },
      { english: 'I would love to learn more about your culture.', chinese: '我很想了解更多关于你们文化的事情。', context: 'Expressing interest', contextZh: '表达兴趣' },
    ],
    tips: ['Be open-minded and respectful', 'Ask questions to show genuine interest', 'Share your own cultural experiences', 'Avoid stereotyping or generalizing'],
    tipsZh: ['思想开放且尊重', '提问以表示真正的兴趣', '分享你自己的文化经历', '避免刻板印象或概括'],
    level: 'intermediate', category: 'cultural',
  },
  {
    id: 'oral-012', title: 'Meeting a Deadline', titleZh: '赶截止日期',
    situation: 'Your project deadline is approaching and you need to communicate with your team about progress and any obstacles.',
    situationZh: '你的项目截止日期临近，你需要与团队沟通进展和任何障碍。',
    roles: [
      { name: 'Team Lead', nameZh: '团队领导', description: 'Person coordinating the project', descriptionZh: '协调项目的人' },
      { name: 'Team Member', nameZh: '团队成员', description: 'Person reporting on progress', descriptionZh: '报告进展的人' },
    ],
    keyPhrases: [
      { english: 'Here is an update on our progress.', chinese: '这是我们的最新进展。', context: 'Progress report', contextZh: '进展报告' },
      { english: 'We have completed... so far.', chinese: '到目前为止我们已经完成了...', context: 'Status update', contextZh: '状态更新' },
      { english: 'We are facing a challenge with...', chinese: '我们在...方面遇到了挑战。', context: 'Reporting obstacles', contextZh: '报告障碍' },
      { english: 'We need additional time for...', chinese: '我们需要额外的时间来...', context: 'Requesting extension', contextZh: '请求延期' },
      { english: 'I suggest we prioritize...', chinese: '我建议我们优先处理...', context: 'Proposing solutions', contextZh: '提出解决方案' },
    ],
    tips: ['Provide regular updates even if there is no change', 'Be honest about challenges', 'Propose solutions along with problems', 'Set realistic expectations'],
    tipsZh: ['即使没有变化也要提供定期更新', '对挑战要诚实', '提出问题的同时提出解决方案', '设定切合实际的期望'],
    level: 'intermediate', category: 'professional',
  },
  {
    id: 'oral-013', title: 'Asking for Directions in Detail', titleZh: '详细问路',
    situation: 'You need to navigate a complex transportation system in a foreign city. You need to ask multiple people for help.',
    situationZh: '你需要在国外城市的复杂交通系统中导航。你需要向多个人寻求帮助。',
    roles: [
      { name: 'Traveler', nameZh: '旅行者', description: 'Person navigating the city', descriptionZh: '在城市中导航的人' },
      { name: 'Local Person 1', nameZh: '当地人1', description: 'First person giving directions', descriptionZh: '第一个指路的人' },
      { name: 'Local Person 2', nameZh: '当地人2', description: 'Second person confirming directions', descriptionZh: '确认路线的第二个人' },
    ],
    keyPhrases: [
      { english: 'I am trying to get to the train station.', chinese: '我想到火车站。', context: 'Stating destination', contextZh: '说明目的地' },
      { english: 'Which line should I take?', chinese: '我应该坐哪条线？', context: 'Asking about transit', contextZh: '询问交通' },
      { english: 'How many stops is it from here?', chinese: '从这里到那里有几站？', context: 'Distance in stops', contextZh: '站数距离' },
      { english: 'Can you repeat that more slowly?', chinese: '你能再说慢一点吗？', context: 'Requesting repetition', contextZh: '请求重复' },
      { english: 'Am I going in the right direction?', chinese: '我走的方向对吗？', context: 'Confirming direction', contextZh: '确认方向' },
    ],
    tips: ['Learn transportation vocabulary', 'Carry a map or use your phone', 'Do not hesitate to ask multiple people', 'Learn to read transit maps'],
    tipsZh: ['学习交通词汇', '携带地图或使用手机', '不要犹豫向多个人询问', '学会看交通图'],
    level: 'elementary', category: 'travel',
  },
  {
    id: 'oral-014', title: 'Discussing Current Events', titleZh: '讨论时事',
    situation: 'You are having a conversation with colleagues about recent technology developments and their social implications.',
    situationZh: '你正在与同事讨论最近的技术发展及其社会影响。',
    roles: [
      { name: 'Colleague A', nameZh: '同事A', description: 'Person presenting technology views', descriptionZh: '表达技术观点的人' },
      { name: 'Colleague B', nameZh: '同事B', description: 'Person discussing social impact', descriptionZh: '讨论社会影响的人' },
    ],
    keyPhrases: [
      { english: 'Have you heard about the latest developments in...?', chinese: '你听说过...的最新发展吗？', context: 'Introducing topic', contextZh: '引入话题' },
      { english: 'The implications for society could be significant.', chinese: '对社会的影响可能是重大的。', context: 'Discussing impact', contextZh: '讨论影响' },
      { english: 'On one hand... on the other hand...', chinese: '一方面...另一方面...', context: 'Presenting balanced view', contextZh: '呈现平衡观点' },
      { english: 'I read an article that suggested...', chinese: '我读了一篇文章说...', context: 'Citing sources', contextZh: '引用来源' },
      { english: 'What is your opinion on this matter?', chinese: '你对此事有什么看法？', context: 'Asking opinion', contextZh: '征求意见' },
    ],
    tips: ['Stay informed about current events', 'Present balanced viewpoints', 'Use evidence to support opinions', 'Respect differing perspectives'],
    tipsZh: ['了解时事', '呈现平衡的观点', '用证据支持意见', '尊重不同观点'],
    level: 'advanced', category: 'academic',
  },
  {
    id: 'oral-015', title: 'Planning a Group Trip', titleZh: '计划团体旅行',
    situation: 'You are planning a weekend trip with friends and need to discuss destinations, activities, and logistics.',
    situationZh: '你正在和朋友计划一次周末旅行，需要讨论目的地、活动和后勤安排。',
    roles: [
      { name: 'Organizer', nameZh: '组织者', description: 'Person coordinating the trip', descriptionZh: '协调旅行的人' },
      { name: 'Friend 1', nameZh: '朋友1', description: 'Participant suggesting ideas', descriptionZh: '提出想法的参与者' },
      { name: 'Friend 2', nameZh: '朋友2', description: 'Participant with concerns', descriptionZh: '有顾虑的参与者' },
    ],
    keyPhrases: [
      { english: 'Where would everyone like to go?', chinese: '大家都想去哪里？', context: 'Getting preferences', contextZh: '了解偏好' },
      { english: 'How about... for the weekend?', chinese: '周末去...怎么样？', context: 'Suggesting destination', contextZh: '建议目的地' },
      { english: 'What activities should we plan?', chinese: '我们应该计划什么活动？', context: 'Planning activities', contextZh: '计划活动' },
      { english: 'How will we split the costs?', chinese: '我们怎么分摊费用？', context: 'Discussing budget', contextZh: '讨论预算' },
      { english: 'I have a concern about...', chinese: '我对...有顾虑。', context: 'Raising issues', contextZh: '提出问题' },
    ],
    tips: ['Consider everyone\'s preferences', 'Discuss budget early', 'Plan flexible itineraries', 'Assign responsibilities clearly'],
    tipsZh: ['考虑每个人的偏好', '尽早讨论预算', '计划灵活的行程', '明确分配责任'],
    level: 'intermediate', category: 'daily',
  },
  {
    id: 'oral-016', title: 'Debating Technology Ethics', titleZh: '辩论科技伦理',
    situation: 'You are participating in a formal debate about whether social media does more harm than good for society.',
    situationZh: '你正在参加一场正式辩论，讨论社交媒体对社会是否弊大于利。',
    roles: [
      { name: 'Moderator', nameZh: '主持人', description: 'Person running the debate', descriptionZh: '主持辩论的人' },
      { name: 'Pro Technology', nameZh: '支持方', description: 'Arguing social media is beneficial', descriptionZh: '主张社交媒体有益' },
      { name: 'Anti Technology', nameZh: '反对方', description: 'Arguing social media is harmful', descriptionZh: '主张社交媒体有害' },
    ],
    keyPhrases: [
      { english: 'The evidence clearly shows that...', chinese: '证据清楚地表明...', context: 'Presenting evidence', contextZh: '呈现证据' },
      { english: 'I must respectfully disagree because...', chinese: '我必须礼貌地不同意，因为...', context: 'Disagreeing politely', contextZh: '礼貌地不同意' },
      { english: 'The research indicates that...', chinese: '研究表明...', context: 'Citing research', contextZh: '引用研究' },
      { english: 'Let me address the previous point about...', chinese: '让我回应之前关于...的观点。', context: 'Responding to arguments', contextZh: '回应论点' },
      { english: 'In conclusion, the benefits outweigh the risks.', chinese: '总之，利大于弊。', context: 'Concluding argument', contextZh: '总结论点' },
    ],
    tips: ['Prepare strong arguments with evidence', 'Listen carefully to counterarguments', 'Stay respectful even when disagreeing', 'Use clear logical structure'],
    tipsZh: ['用证据准备强有力的论点', '仔细倾听反驳论点', '即使不同意也要保持尊重', '使用清晰的逻辑结构'],
    level: 'advanced', category: 'academic',
  },
  {
    id: 'oral-017', title: 'Volunteering Abroad', titleZh: '海外志愿服务',
    situation: 'You are volunteering at an international organization and need to coordinate with local staff about project activities.',
    situationZh: '你正在一个国际组织做志愿者，需要与当地员工协调项目活动。',
    roles: [
      { name: 'Volunteer Coordinator', nameZh: '志愿者协调员', description: 'Local staff managing volunteers', descriptionZh: '管理志愿者的当地员工' },
      { name: 'Volunteer', nameZh: '志愿者', description: 'International volunteer', descriptionZh: '国际志愿者' },
    ],
    keyPhrases: [
      { english: 'What are my responsibilities for today?', chinese: '我今天的职责是什么？', context: 'Clarifying duties', contextZh: '明确职责' },
      { english: 'How can I best support the local team?', chinese: '我怎样才能最好地支持当地团队？', context: 'Offering help', contextZh: '提供帮助' },
      { english: 'Is there anything specific I should know about the community?', chinese: '关于这个社区有什么我应该知道的吗？', context: 'Cultural awareness', contextZh: '文化意识' },
      { english: 'I noticed that... Is there a reason for this?', chinese: '我注意到...这是有什么原因吗？', context: 'Asking about practices', contextZh: '询问做法' },
      { english: 'Thank you for the opportunity to contribute.', chinese: '感谢给我贡献的机会。', context: 'Expressing gratitude', contextZh: '表达感谢' },
    ],
    tips: ['Be adaptable and flexible', 'Show respect for local customs', 'Listen more than you speak initially', 'Focus on learning, not just helping'],
    tipsZh: ['适应性强且灵活', '尊重当地风俗', '最初多听少说', '专注于学习，而不仅仅是帮助'],
    level: 'intermediate', category: 'cultural',
  },
  {
    id: 'oral-018', title: 'Customer Feedback', titleZh: '客户反馈',
    situation: 'You are providing feedback about a service you used. You want to be constructive while highlighting both positives and areas for improvement.',
    situationZh: '你正在提供关于你使用的服务的反馈。你想要建设性地突出优点和需要改进的地方。',
    roles: [
      { name: 'Service Manager', nameZh: '服务经理', description: 'Person collecting feedback', descriptionZh: '收集反馈的人' },
      { name: 'Customer', nameZh: '顾客', description: 'Person providing feedback', descriptionZh: '提供反馈的人' },
    ],
    keyPhrases: [
      { english: 'Overall, I was satisfied with...', chinese: '总的来说，我对...很满意。', context: 'Positive feedback', contextZh: '正面反馈' },
      { english: 'One area for improvement could be...', chinese: '一个可以改进的地方是...', context: 'Constructive criticism', contextZh: '建设性批评' },
      { english: 'The staff was very helpful and...', chinese: '工作人员非常有帮助，而且...', context: 'Specific praise', contextZh: '具体表扬' },
      { english: 'I would suggest considering...', chinese: '我建议考虑...', context: 'Making suggestions', contextZh: '提出建议' },
      { english: 'I would definitely recommend this service to others.', chinese: '我肯定会向其他人推荐这项服务。', context: 'Endorsement', contextZh: '推荐' },
    ],
    tips: ['Be specific in your feedback', 'Balance positive and negative comments', 'Focus on actionable improvements', 'Provide concrete examples'],
    tipsZh: ['具体反馈', '平衡正面和负面评论', '专注于可操作的改进', '提供具体例子'],
    level: 'intermediate', category: 'professional',
  },
  {
    id: 'oral-019', title: 'Negotiating a Contract', titleZh: '谈判合同',
    situation: 'You are a freelancer negotiating terms with a potential client about a project scope, timeline, and payment.',
    situationZh: '你是一名自由职业者，正在与潜在客户谈判项目范围、时间线和付款条件。',
    roles: [
      { name: 'Client', nameZh: '客户', description: 'Person hiring for a project', descriptionZh: '为项目雇佣的人' },
      { name: 'Freelancer', nameZh: '自由职业者', description: 'Person offering services', descriptionZh: '提供服务的人' },
    ],
    keyPhrases: [
      { english: 'Let me clarify the project requirements.', chinese: '让我澄清项目要求。', context: 'Understanding scope', contextZh: '了解范围' },
      { english: 'Based on the scope, I estimate this will take...', chinese: '根据范围，我估计这需要...', context: 'Estimating timeline', contextZh: '估计时间' },
      { english: 'My standard rate for this type of work is...', chinese: '我做这类工作的标准费率是...', context: 'Discussing rates', contextZh: '讨论费率' },
      { english: 'I can include revisions as part of the package.', chinese: '我可以将修改包含在套餐中。', context: 'Adding value', contextZh: '增加价值' },
      { english: 'Can we agree on these terms in writing?', chinese: '我们能以书面形式同意这些条款吗？', context: 'Formalizing agreement', contextZh: '正式化协议' },
    ],
    tips: ['Know your minimum acceptable terms', 'Put everything in writing', 'Be clear about what is included', 'Build in buffer time for unexpected changes'],
    tipsZh: ['知道你的最低可接受条款', '把一切都写下来', '清楚包含什么内容', '为意外变化留出缓冲时间'],
    level: 'advanced', category: 'professional',
  },
  {
    id: 'oral-020', title: 'Language Exchange', titleZh: '语言交换',
    situation: 'You are meeting with a language exchange partner to practice speaking and learn about each other\'s cultures.',
    situationZh: '你正在与语言交换伙伴见面，练习口语并了解彼此的文化。',
    roles: [
      { name: 'English Learner', nameZh: '英语学习者', description: 'Person practicing English', descriptionZh: '练习英语的人' },
      { name: 'Chinese Learner', nameZh: '中文学习者', description: 'Person practicing Chinese', descriptionZh: '练习中文的人' },
    ],
    keyPhrases: [
      { english: 'Let us take turns practicing in each language.', chinese: '我们轮流用每种语言练习吧。', context: 'Setting structure', contextZh: '设定结构' },
      { english: 'How do you say... in your language?', chinese: '用你的语言怎么说...', context: 'Asking translations', contextZh: '询问翻译' },
      { english: 'Can you correct my pronunciation?', chinese: '你能纠正我的发音吗？', context: 'Requesting feedback', contextZh: '请求反馈' },
      { english: 'That is an interesting cultural difference.', chinese: '那是一个有趣的文化差异。', context: 'Cultural discussion', contextZh: '文化讨论' },
      { english: 'Your English is getting much better!', chinese: '你的英语进步很大！', context: 'Encouragement', contextZh: '鼓励' },
    ],
    tips: ['Set clear goals for each session', 'Balance practice time between languages', 'Be patient with each other', 'Have fun while learning'],
    tipsZh: ['为每次会话设定明确目标', '平衡两种语言的练习时间', '对彼此要有耐心', '在学习中享受乐趣'],
    level: 'intermediate', category: 'educational',
  },
];
