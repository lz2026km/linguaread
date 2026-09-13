import type { ListeningLesson } from './listeningLessons';

export const conversationsReal: ListeningLesson[] = [
  {
    id: 'cr001', title: 'Job Interview Preparation', titleZh: '面试准备', level: 'advanced', duration: 180, category: 'dialogue', categoryZh: '对话',
    transcript: 'Interviewer: Good morning. Please have a seat. Thank you for coming in today. Can you start by telling me a little about yourself? Candidate: Good morning. Thank you for the opportunity. My name is Sarah Chen. I graduated from Beijing University with a degree in Computer Science. I have been working as a software engineer for three years at a tech startup. My main responsibilities include developing web applications and mentoring junior developers. Interviewer: That sounds impressive. Why are you interested in this position? Candidate: I have been following your company for a while, and I am really impressed by your commitment to innovation. The role aligns perfectly with my skills and career goals. I am particularly excited about working on machine learning projects. Interviewer: Can you describe a challenging project you worked on? Candidate: Last year, I led a team to redesign our entire payment system. We had tight deadlines and had to ensure zero downtime during the migration. I organized daily standups, broke the project into smaller milestones, and we delivered two weeks ahead of schedule. Interviewer: Great. Where do you see yourself in five years? Candidate: In five years, I hope to have grown into a technical leadership role where I can drive innovation while mentoring the next generation of engineers. Interviewer: Thank you, Sarah. We will be in touch soon.',
    transcriptZh: '面试官：早上好。请坐。感谢你今天的到来。你能先简单介绍一下自己吗？候选人：早上好。感谢这个机会。我叫陈莎。我毕业于北京大学计算机科学专业。我在一家科技创业公司做了三年软件工程师。我的主要职责包括开发网页应用和指导初级开发者。面试官：听起来很出色。你为什么对这个职位感兴趣？候选人：我关注贵公司一段时间了，你们对创新的承诺让我印象深刻。这个职位与我的技能和职业目标完全吻合。我对参与机器学习项目特别兴奋。面试官：你能描述一个有挑战性的项目吗？候选人：去年，我领导了一个团队重新设计我们的整个支付系统。时间紧迫，我们必须确保迁移过程中零停机。我组织每日站会，把项目分成小里程碑，我们提前两周完成了。面试官：很好。你对五年后有什么规划？候选人：五年后，我希望能成长到技术领导岗位，在指导下一代工程师的同时推动创新。面试官：谢谢你，莎莉。我们会尽快联系你。',
    segments: [
      { id: 's1', text: 'Good morning. Please have a seat.', textZh: '早上好。请坐。', startTime: 0, endTime: 3, words: ['Good', 'morning', 'Please', 'have', 'a', 'seat'] },
      { id: 's2', text: 'Thank you for coming in today.', textZh: '感谢你今天的到来。', startTime: 3, endTime: 6, words: ['Thank', 'you', 'for', 'coming', 'in', 'today'] },
      { id: 's3', text: 'Can you start by telling me a little about yourself?', textZh: '你能先简单介绍一下自己吗？', startTime: 6, endTime: 10, words: ['Can', 'you', 'start', 'by', 'telling', 'me', 'a', 'little', 'about', 'yourself'] },
      { id: 's4', text: 'My name is Sarah Chen.', textZh: '我叫陈莎。', startTime: 10, endTime: 13, words: ['My', 'name', 'is', 'Sarah', 'Chen'] },
      { id: 's5', text: 'I graduated from Beijing University.', textZh: '我毕业于北京大学。', startTime: 13, endTime: 17, words: ['I', 'graduated', 'from', 'Beijing', 'University'] },
      { id: 's6', text: 'I have been working as a software engineer for three years.', textZh: '我做了三年软件工程师。', startTime: 17, endTime: 22, words: ['I', 'have', 'been', 'working', 'as', 'a', 'software', 'engineer', 'for', 'three', 'years'] },
      { id: 's7', text: 'Why are you interested in this position?', textZh: '你为什么对这个职位感兴趣？', startTime: 22, endTime: 26, words: ['Why', 'are', 'you', 'interested', 'in', 'this', 'position'] },
      { id: 's8', text: 'I have been following your company for a while.', textZh: '我关注贵公司一段时间了。', startTime: 26, endTime: 30, words: ['I', 'have', 'been', 'following', 'your', 'company', 'for', 'a', 'while'] },
      { id: 's9', text: 'I am really impressed by your commitment to innovation.', textZh: '你们对创新的承诺让我印象深刻。', startTime: 30, endTime: 35, words: ['I', 'am', 'really', 'impressed', 'by', 'your', 'commitment', 'to', 'innovation'] },
      { id: 's10', text: 'Can you describe a challenging project you worked on?', textZh: '你能描述一个有挑战性的项目吗？', startTime: 35, endTime: 40, words: ['Can', 'you', 'describe', 'a', 'challenging', 'project', 'you', 'worked', 'on'] },
    ],
    questions: [
      { id: 'q1', question: 'What degree did Sarah graduate with?', questionZh: '莎莉获得了什么学位？', options: ['Business Administration', 'Computer Science', 'Engineering', 'Mathematics'], optionsZh: ['工商管理', '计算机科学', '工程', '数学'], correctAnswer: 1, explanation: 'She graduated with a degree in Computer Science.', explanationZh: '她获得了计算机科学学位。' },
      { id: 'q2', question: 'How many years of experience does Sarah have?', questionZh: '莎莉有多少年经验？', options: ['One year', 'Two years', 'Three years', 'Five years'], optionsZh: ['一年', '两年', '三年', '五年'], correctAnswer: 2, explanation: 'She has three years of experience.', explanationZh: '她有三年经验。' },
      { id: 'q3', question: 'What was the challenging project?', questionZh: '有挑战性的项目是什么？', options: ['Building a website', 'Redesigning the payment system', 'Creating an app', 'Managing a team'], optionsZh: ['建网站', '重新设计支付系统', '创建应用', '管理团队'], correctAnswer: 1, explanation: 'She led a team to redesign the payment system.', explanationZh: '她领导团队重新设计支付系统。' },
    ],
    vocabulary: [{ word: 'commitment', meaning: 'Dedication to a cause or activity' }, { word: 'innovation', meaning: 'New methods or ideas' }, { word: 'mentor', meaning: 'To guide and support' }],
  },
  {
    id: 'cr002', title: 'Doctor Appointment', titleZh: '看医生', level: 'intermediate', duration: 120, category: 'dialogue', categoryZh: '对话',
    transcript: 'Doctor: Good afternoon. What brings you in today? Patient: Good afternoon, Doctor. I have been having headaches for the past two weeks. They are usually in the morning. Doctor: I see. Can you describe the pain? Is it sharp or dull? Patient: It is more of a dull, throbbing pain. Sometimes it gets so bad that I cannot concentrate at work. Doctor: Are you getting enough sleep? Patient: Not really. I have been staying up late working on a project. Doctor: That could be a contributing factor. How is your water intake? Patient: I probably do not drink enough water. I mostly drink coffee. Doctor: I would recommend reducing your caffeine intake and increasing water consumption. Also, try to get at least seven hours of sleep. Let me run some tests to rule out anything serious. Patient: Okay, Doctor. Should I be worried? Doctor: It is most likely tension headaches from stress and dehydration. But let us be thorough and run the tests just to be safe.',
    transcriptZh: '医生：下午好。今天什么情况？患者：下午好，医生。过去两周我一直在头痛。通常是早上。医生：我明白了。你能描述一下疼痛吗？是尖锐的还是钝痛？患者：更像是钝痛，一跳一跳的。有时候严重到我无法集中精力工作。医生：你睡够了吗？患者：没有。我一直在熬夜赶项目。医生：这可能是诱因。你喝多少水？患者：我可能喝得不够。我主要喝咖啡。医生：我建议减少咖啡因摄入，增加饮水量。另外，尽量保证至少七小时睡眠。让我做一些检查排除严重问题。患者：好的，医生。我应该担心吗？医生：很可能是压力和脱水引起的紧张性头痛。但为了安全起见，让我们做彻底检查。',
    segments: [
      { id: 's1', text: 'Good afternoon. What brings you in today?', textZh: '下午好。今天什么情况？', startTime: 0, endTime: 3, words: ['Good', 'afternoon', 'What', 'brings', 'you', 'in', 'today'] },
      { id: 's2', text: 'I have been having headaches for the past two weeks.', textZh: '过去两周我一直在头痛。', startTime: 3, endTime: 7, words: ['I', 'have', 'been', 'having', 'headaches', 'for', 'the', 'past', 'two', 'weeks'] },
      { id: 's3', text: 'Can you describe the pain?', textZh: '你能描述一下疼痛吗？', startTime: 7, endTime: 10, words: ['Can', 'you', 'describe', 'the', 'pain'] },
      { id: 's4', text: 'It is more of a dull, throbbing pain.', textZh: '更像是钝痛，一跳一跳的。', startTime: 10, endTime: 14, words: ['It', 'is', 'more', 'of', 'a', 'dull', 'throbbing', 'pain'] },
      { id: 's5', text: 'Are you getting enough sleep?', textZh: '你睡够了吗？', startTime: 14, endTime: 17, words: ['Are', 'you', 'getting', 'enough', 'sleep'] },
      { id: 's6', text: 'I have been staying up late working on a project.', textZh: '我一直在熬夜赶项目。', startTime: 17, endTime: 21, words: ['I', 'have', 'been', 'staying', 'up', 'late', 'working', 'on', 'a', 'project'] },
      { id: 's7', text: 'How is your water intake?', textZh: '你喝多少水？', startTime: 21, endTime: 24, words: ['How', 'is', 'your', 'water', 'intake'] },
      { id: 's8', text: 'I would recommend reducing your caffeine intake.', textZh: '我建议减少咖啡因摄入。', startTime: 24, endTime: 28, words: ['I', 'would', 'recommend', 'reducing', 'your', 'caffeine', 'intake'] },
      { id: 's9', text: 'It is most likely tension headaches from stress.', textZh: '很可能是压力引起的紧张性头痛。', startTime: 28, endTime: 32, words: ['It', 'is', 'most', 'likely', 'tension', 'headaches', 'from', 'stress'] },
    ],
    questions: [
      { id: 'q1', question: 'How long has the patient had headaches?', questionZh: '患者头痛多长时间了？', options: ['One week', 'Two weeks', 'One month', 'Three months'], optionsZh: ['一周', '两周', '一个月', '三个月'], correctAnswer: 1, explanation: 'For the past two weeks.', explanationZh: '过去两周。' },
      { id: 'q2', question: 'What type of pain does the patient describe?', questionZh: '患者描述的疼痛是什么类型？', options: ['Sharp pain', 'Dull, throbbing pain', 'Burning pain', 'Stabbing pain'], optionsZh: ['尖锐疼痛', '钝痛、跳痛', '灼烧感', '刺痛'], correctAnswer: 1, explanation: 'A dull, throbbing pain.', explanationZh: '钝痛、跳痛。' },
      { id: 'q3', question: 'What does the doctor recommend?', questionZh: '医生建议什么？', options: ['Surgery', 'More coffee', 'Less caffeine, more water, more sleep', 'No changes needed'], optionsZh: ['手术', '多喝咖啡', '少咖啡因、多喝水、多睡觉', '不需要改变'], correctAnswer: 2, explanation: 'Reduce caffeine, increase water, get more sleep.', explanationZh: '减少咖啡因、增加饮水、多睡觉。' },
    ],
    vocabulary: [{ word: 'throbbing', meaning: 'Pain that beats or throbs' }, { word: 'caffeine', meaning: 'A stimulant found in coffee' }, { word: 'dehydration', meaning: 'Not enough water in the body' }],
  },
  {
    id: 'cr003', title: 'Business Meeting', titleZh: '商务会议', level: 'advanced', duration: 200, category: 'dialogue', categoryZh: '对话',
    transcript: 'Manager: Let us begin. The purpose of today\'s meeting is to review our quarterly performance and discuss the roadmap for the next quarter. Sales Lead: Our sales increased by fifteen percent compared to last quarter. The European market showed the strongest growth. Marketing Director: Our digital marketing campaigns generated a forty percent increase in website traffic. However, conversion rates need improvement. Manager: Good points. What about customer retention? Customer Success: We lost three enterprise accounts this quarter. The main complaints were about response times and product customization. Manager: That is concerning. We need to address this immediately. What do you propose? Customer Success: I suggest we hire two more support specialists and implement a priority ticketing system. Manager: Approved. What is the timeline? Customer Success: We can have the new hires onboard within three weeks. Manager: Excellent. Let us also discuss the new product launch scheduled for next month.',
    transcriptZh: '经理：开始吧。今天会议的目的是审查我们的季度业绩并讨论下季度的路线图。销售主管：我们的销售额比上季度增长了15%。欧洲市场增长最强劲。市场总监：我们的数字营销活动使网站流量增长了40%。但是，转化率需要提高。经理：说得很好。客户保留率怎么样？客户成功经理：本季度我们失去了三个企业客户。主要投诉是响应时间和产品定制。经理：这令人担忧。我们需要立即解决。你有什么建议？客户成功经理：我建议再雇两个支持专家，实施优先工单系统。经理：批准。时间表是什么？客户成功经理：新员工可以在三周内入职。经理：很好。我们还要讨论下个月的新产品发布。',
    segments: [
      { id: 's1', text: 'Let us begin. The purpose of today\'s meeting is to review our quarterly performance.', textZh: '开始吧。今天会议的目的是审查我们的季度业绩。', startTime: 0, endTime: 6, words: ['Let', 'us', 'begin', 'The', 'purpose', 'of', 'today\'s', 'meeting', 'is', 'to', 'review', 'our', 'quarterly', 'performance'] },
      { id: 's2', text: 'Our sales increased by fifteen percent compared to last quarter.', textZh: '我们的销售额比上季度增长了15%。', startTime: 6, endTime: 11, words: ['Our', 'sales', 'increased', 'by', 'fifteen', 'percent', 'compared', 'to', 'last', 'quarter'] },
      { id: 's3', text: 'Our digital marketing campaigns generated a forty percent increase in website traffic.', textZh: '我们的数字营销活动使网站流量增长了40%。', startTime: 11, endTime: 17, words: ['Our', 'digital', 'marketing', 'campaigns', 'generated', 'a', 'forty', 'percent', 'increase', 'in', 'website', 'traffic'] },
      { id: 's4', text: 'We lost three enterprise accounts this quarter.', textZh: '本季度我们失去了三个企业客户。', startTime: 17, endTime: 21, words: ['We', 'lost', 'three', 'enterprise', 'accounts', 'this', 'quarter'] },
      { id: 's5', text: 'The main complaints were about response times and product customization.', textZh: '主要投诉是响应时间和产品定制。', startTime: 21, endTime: 26, words: ['The', 'main', 'complaints', 'were', 'about', 'response', 'times', 'and', 'product', 'customization'] },
      { id: 's6', text: 'I suggest we hire two more support specialists.', textZh: '我建议再雇两个支持专家。', startTime: 26, endTime: 30, words: ['I', 'suggest', 'we', 'hire', 'two', 'more', 'support', 'specialists'] },
      { id: 's7', text: 'We can have the new hires onboard within three weeks.', textZh: '新员工可以在三周内入职。', startTime: 30, endTime: 35, words: ['We', 'can', 'have', 'the', 'new', 'hires', 'onboard', 'within', 'three', 'weeks'] },
    ],
    questions: [
      { id: 'q1', question: 'By how much did sales increase?', questionZh: '销售额增长了多少？', options: ['5%', '10%', '15%', '20%'], optionsZh: ['5%', '10%', '15%', '20%'], correctAnswer: 2, explanation: 'Sales increased by 15%.', explanationZh: '销售额增长了15%。' },
      { id: 'q2', question: 'How many enterprise accounts were lost?', questionZh: '失去了多少企业客户？', options: ['One', 'Two', 'Three', 'Five'], optionsZh: ['一个', '两个', '三个', '五个'], correctAnswer: 2, explanation: 'Three enterprise accounts were lost.', explanationZh: '失去了三个企业客户。' },
      { id: 'q3', question: 'What was approved to fix the issue?', questionZh: '批准了什么来解决问题？', options: ['Lower prices', 'New product launch', 'Hiring support specialists', 'New marketing campaign'], optionsZh: ['降价', '新产品发布', '雇用支持专家', '新营销活动'], correctAnswer: 2, explanation: 'Hiring two more support specialists.', explanationZh: '雇用两个支持专家。' },
    ],
    vocabulary: [{ word: 'retention', meaning: 'Keeping customers' }, { word: 'conversion', meaning: 'Turning visitors into buyers' }, { word: 'quarterly', meaning: 'Every three months' }],
  },
    {
    id: 'cr004', title: 'Travel Planning', titleZh: '旅行计划', level: 'intermediate', duration: 140, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about travel planning. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于旅行计划的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about travel planning.', textZh: '欢迎参加我们关于旅行计划的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Travel Planning option A', 'Travel Planning option B', 'Travel Planning option C', 'Travel Planning option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers travel planning.', explanationZh: '对话涵盖了旅行计划。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr005', title: 'Restaurant Reservation', titleZh: '餐厅预订', level: 'advanced', duration: 145, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about restaurant reservation. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于餐厅预订的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about restaurant reservation.', textZh: '欢迎参加我们关于餐厅预订的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Restaurant Reservation option A', 'Restaurant Reservation option B', 'Restaurant Reservation option C', 'Restaurant Reservation option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers restaurant reservation.', explanationZh: '对话涵盖了餐厅预订。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr006', title: 'Airport Check-in', titleZh: '机场值机', level: 'beginner', duration: 150, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about airport check-in. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于机场值机的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about airport check-in.', textZh: '欢迎参加我们关于机场值机的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Airport Check-in option A', 'Airport Check-in option B', 'Airport Check-in option C', 'Airport Check-in option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers airport check-in.', explanationZh: '对话涵盖了机场值机。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr007', title: 'Real Estate Viewing', titleZh: '看房', level: 'intermediate', duration: 155, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about real estate viewing. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于看房的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about real estate viewing.', textZh: '欢迎参加我们关于看房的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Real Estate Viewing option A', 'Real Estate Viewing option B', 'Real Estate Viewing option C', 'Real Estate Viewing option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers real estate viewing.', explanationZh: '对话涵盖了看房。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr008', title: 'Parent-Teacher Conference', titleZh: '家长会', level: 'advanced', duration: 160, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about parent-teacher conference. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于家长会的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about parent-teacher conference.', textZh: '欢迎参加我们关于家长会的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Parent-Teacher Conference option A', 'Parent-Teacher Conference option B', 'Parent-Teacher Conference option C', 'Parent-Teacher Conference option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers parent-teacher conference.', explanationZh: '对话涵盖了家长会。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr009', title: 'Tech Support Call', titleZh: '技术支持', level: 'beginner', duration: 165, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about tech support call. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于技术支持的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about tech support call.', textZh: '欢迎参加我们关于技术支持的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Tech Support Call option A', 'Tech Support Call option B', 'Tech Support Call option C', 'Tech Support Call option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers tech support call.', explanationZh: '对话涵盖了技术支持。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr010', title: 'Insurance Claim', titleZh: '保险理赔', level: 'intermediate', duration: 170, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about insurance claim. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于保险理赔的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about insurance claim.', textZh: '欢迎参加我们关于保险理赔的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Insurance Claim option A', 'Insurance Claim option B', 'Insurance Claim option C', 'Insurance Claim option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers insurance claim.', explanationZh: '对话涵盖了保险理赔。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr011', title: 'Wedding Planning', titleZh: '婚礼策划', level: 'advanced', duration: 175, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about wedding planning. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于婚礼策划的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about wedding planning.', textZh: '欢迎参加我们关于婚礼策划的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Wedding Planning option A', 'Wedding Planning option B', 'Wedding Planning option C', 'Wedding Planning option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers wedding planning.', explanationZh: '对话涵盖了婚礼策划。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr012', title: 'Moving Day', titleZh: '搬家日', level: 'beginner', duration: 180, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about moving day. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于搬家日的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about moving day.', textZh: '欢迎参加我们关于搬家日的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Moving Day option A', 'Moving Day option B', 'Moving Day option C', 'Moving Day option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers moving day.', explanationZh: '对话涵盖了搬家日。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr013', title: 'Gym Consultation', titleZh: '健身咨询', level: 'intermediate', duration: 185, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about gym consultation. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于健身咨询的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about gym consultation.', textZh: '欢迎参加我们关于健身咨询的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Gym Consultation option A', 'Gym Consultation option B', 'Gym Consultation option C', 'Gym Consultation option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers gym consultation.', explanationZh: '对话涵盖了健身咨询。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr014', title: 'Dental Visit', titleZh: '看牙医', level: 'advanced', duration: 190, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about dental visit. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于看牙医的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about dental visit.', textZh: '欢迎参加我们关于看牙医的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Dental Visit option A', 'Dental Visit option B', 'Dental Visit option C', 'Dental Visit option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers dental visit.', explanationZh: '对话涵盖了看牙医。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr015', title: 'Bank Application', titleZh: '银行开户', level: 'beginner', duration: 195, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about bank application. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于银行开户的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about bank application.', textZh: '欢迎参加我们关于银行开户的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Bank Application option A', 'Bank Application option B', 'Bank Application option C', 'Bank Application option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers bank application.', explanationZh: '对话涵盖了银行开户。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr016', title: 'Fashion Shopping', titleZh: '时尚购物', level: 'intermediate', duration: 200, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about fashion shopping. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于时尚购物的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about fashion shopping.', textZh: '欢迎参加我们关于时尚购物的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Fashion Shopping option A', 'Fashion Shopping option B', 'Fashion Shopping option C', 'Fashion Shopping option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers fashion shopping.', explanationZh: '对话涵盖了时尚购物。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr017', title: 'Museum Tour', titleZh: '博物馆参观', level: 'advanced', duration: 205, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about museum tour. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于博物馆参观的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about museum tour.', textZh: '欢迎参加我们关于博物馆参观的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Museum Tour option A', 'Museum Tour option B', 'Museum Tour option C', 'Museum Tour option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers museum tour.', explanationZh: '对话涵盖了博物馆参观。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr018', title: 'Library Visit', titleZh: '图书馆访问', level: 'beginner', duration: 210, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about library visit. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于图书馆访问的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about library visit.', textZh: '欢迎参加我们关于图书馆访问的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Library Visit option A', 'Library Visit option B', 'Library Visit option C', 'Library Visit option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers library visit.', explanationZh: '对话涵盖了图书馆访问。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr019', title: 'Volunteer Sign-up', titleZh: '志愿者报名', level: 'intermediate', duration: 215, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about volunteer sign-up. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于志愿者报名的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about volunteer sign-up.', textZh: '欢迎参加我们关于志愿者报名的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Volunteer Sign-up option A', 'Volunteer Sign-up option B', 'Volunteer Sign-up option C', 'Volunteer Sign-up option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers volunteer sign-up.', explanationZh: '对话涵盖了志愿者报名。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr020', title: 'Pet Adoption', titleZh: '宠物领养', level: 'advanced', duration: 220, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about pet adoption. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于宠物领养的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about pet adoption.', textZh: '欢迎参加我们关于宠物领养的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Pet Adoption option A', 'Pet Adoption option B', 'Pet Adoption option C', 'Pet Adoption option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers pet adoption.', explanationZh: '对话涵盖了宠物领养。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr021', title: 'Car Maintenance', titleZh: '汽车保养', level: 'beginner', duration: 225, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about car maintenance. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于汽车保养的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about car maintenance.', textZh: '欢迎参加我们关于汽车保养的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Car Maintenance option A', 'Car Maintenance option B', 'Car Maintenance option C', 'Car Maintenance option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers car maintenance.', explanationZh: '对话涵盖了汽车保养。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr022', title: 'Home Renovation', titleZh: '房屋装修', level: 'intermediate', duration: 230, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about home renovation. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于房屋装修的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about home renovation.', textZh: '欢迎参加我们关于房屋装修的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Home Renovation option A', 'Home Renovation option B', 'Home Renovation option C', 'Home Renovation option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers home renovation.', explanationZh: '对话涵盖了房屋装修。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr023', title: 'Music Lesson', titleZh: '音乐课', level: 'advanced', duration: 235, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about music lesson. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于音乐课的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about music lesson.', textZh: '欢迎参加我们关于音乐课的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Music Lesson option A', 'Music Lesson option B', 'Music Lesson option C', 'Music Lesson option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers music lesson.', explanationZh: '对话涵盖了音乐课。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr024', title: 'Cooking Class', titleZh: '烹饪课', level: 'beginner', duration: 240, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about cooking class. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于烹饪课的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about cooking class.', textZh: '欢迎参加我们关于烹饪课的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Cooking Class option A', 'Cooking Class option B', 'Cooking Class option C', 'Cooking Class option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers cooking class.', explanationZh: '对话涵盖了烹饪课。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr025', title: 'Film Discussion', titleZh: '电影讨论', level: 'intermediate', duration: 245, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about film discussion. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于电影讨论的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about film discussion.', textZh: '欢迎参加我们关于电影讨论的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Film Discussion option A', 'Film Discussion option B', 'Film Discussion option C', 'Film Discussion option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers film discussion.', explanationZh: '对话涵盖了电影讨论。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr026', title: 'Book Club', titleZh: '读书会', level: 'advanced', duration: 250, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about book club. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于读书会的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about book club.', textZh: '欢迎参加我们关于读书会的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Book Club option A', 'Book Club option B', 'Book Club option C', 'Book Club option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers book club.', explanationZh: '对话涵盖了读书会。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr027', title: 'Photography Workshop', titleZh: '摄影工作坊', level: 'beginner', duration: 255, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about photography workshop. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于摄影工作坊的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about photography workshop.', textZh: '欢迎参加我们关于摄影工作坊的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Photography Workshop option A', 'Photography Workshop option B', 'Photography Workshop option C', 'Photography Workshop option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers photography workshop.', explanationZh: '对话涵盖了摄影工作坊。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr028', title: 'Language Exchange', titleZh: '语言交换', level: 'intermediate', duration: 260, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about language exchange. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于语言交换的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about language exchange.', textZh: '欢迎参加我们关于语言交换的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Language Exchange option A', 'Language Exchange option B', 'Language Exchange option C', 'Language Exchange option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers language exchange.', explanationZh: '对话涵盖了语言交换。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr029', title: 'Career Counseling', titleZh: '职业咨询', level: 'advanced', duration: 265, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about career counseling. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于职业咨询的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about career counseling.', textZh: '欢迎参加我们关于职业咨询的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Career Counseling option A', 'Career Counseling option B', 'Career Counseling option C', 'Career Counseling option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers career counseling.', explanationZh: '对话涵盖了职业咨询。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  },
  {
    id: 'cr030', title: 'Meditation Session', titleZh: '冥想课程', level: 'beginner', duration: 270, category: 'dialogue', categoryZh: '对话',
    transcript: 'This is a realistic conversation about meditation session. The speakers discuss various aspects of the topic with natural dialogue including questions, responses, and follow-up comments.',
    transcriptZh: '这是关于冥想课程的真实对话。说话者用自然的对话讨论了话题的各个方面，包括提问、回答和跟进评论。',
    segments: [
      { id: 's1', text: 'Welcome to our conversation about meditation session.', textZh: '欢迎参加我们关于冥想课程的对话。', startTime: 0, endTime: 4, words: ['Welcome', 'to', 'conversation'] },
      { id: 's2', text: 'Thank you for having me.', textZh: '谢谢你邀请我。', startTime: 4, endTime: 7, words: ['Thank', 'you', 'for', 'having', 'me'] },
      { id: 's3', text: 'Let us start with the basics.', textZh: '让我们从基础开始。', startTime: 7, endTime: 10, words: ['Let', 'us', 'start', 'with', 'the', 'basics'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the main topic of discussion?', questionZh: '讨论的主要话题是什么？', options: ['Meditation Session option A', 'Meditation Session option B', 'Meditation Session option C', 'Meditation Session option D'], optionsZh: ['选项A', '选项B', '选项C', '选项D'], correctAnswer: 1, explanation: 'The conversation covers meditation session.', explanationZh: '对话涵盖了冥想课程。' },
    ],
    vocabulary: [{ word: 'topic', meaning: 'Subject of discussion' }, { word: 'discuss', meaning: 'Talk about something' }],
  }
];
