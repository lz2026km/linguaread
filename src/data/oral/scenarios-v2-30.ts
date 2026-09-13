import type { OralScenario, OralRole, KeyPhrase } from './scenarios-20';

export const oralScenariosV230: OralScenario[] = [
  {
    id: 'oral-v2-001', title: 'Tech Startup Pitch Meeting', titleZh: '科技创业公司推介会',
    situation: 'You are pitching your tech startup to a group of venture capitalists. You need to explain your product, market opportunity, business model, and why your team can execute the vision successfully. The investors will ask tough questions about competition, scalability, and revenue projections.',
    situationZh: '你正在向一群风险投资家推介你的科技创业公司。你需要解释你的产品、市场机会、商业模式以及为什么你的团队能够成功地执行愿景。投资者将提出关于竞争、可扩展性和收入预测的尖锐问题。',
    roles: [
      { name: 'Founder', nameZh: '创始人', description: 'The startup founder presenting the pitch', descriptionZh: '推介的创业公司创始人' },
      { name: 'Investor', nameZh: '投资人', description: 'Venture capitalist evaluating the opportunity', descriptionZh: '评估机会的风险投资家' },
    ],
    keyPhrases: [
      { english: 'We are solving a $X billion problem.', chinese: '我们正在解决一个X亿美元的问题。', context: 'Market size', contextZh: '市场规模' },
      { english: 'Our solution is unique because...', chinese: '我们的解决方案是独特的，因为...', context: 'Differentiation', contextZh: '差异化' },
      { english: 'We project $X in revenue by year three.', chinese: '我们预计第三年收入达到X美元。', context: 'Financial projections', contextZh: '财务预测' },
      { english: 'What is your customer acquisition cost?', chinese: '您的客户获取成本是多少？', context: 'Investor question', contextZh: '投资人问题' },
      { english: 'How do you plan to scale?', chinese: '您计划如何扩展？', context: 'Growth strategy', contextZh: '增长策略' },
    ],
    tips: ['Know your numbers cold', 'Practice your pitch many times', 'Anticipate tough questions', 'Show passion and conviction'],
    tipsZh: ['熟悉您的数字', '多次练习您的推介', '预想尖锐问题', '展示热情和信念'],
    level: 'advanced', category: 'professional',
  },
  {
    id: 'oral-v2-002', title: 'Academic Conference Presentation', titleZh: '学术会议演讲',
    situation: 'You are presenting your research findings at an international academic conference. Your presentation will be followed by a Q&A session with peers and senior researchers. You need to explain your methodology clearly and defend your conclusions.',
    situationZh: '你正在国际学术会议上展示你的研究结果。你的演讲之后将有同行和资深研究人员的问答环节。你需要清楚地解释你的方法学并为你的结论辩护。',
    roles: [
      { name: 'Presenter', nameZh: '演讲者', description: 'The researcher presenting findings', descriptionZh: '展示研究结果的研究人员' },
      { name: 'Audience Member', nameZh: '听众', description: 'An academic asking questions', descriptionZh: '提问的学者' },
    ],
    keyPhrases: [
      { english: 'Our methodology addresses a key gap in the literature.', chinese: '我们的方法学解决了文献中的一个关键空白。', context: 'Significance', contextZh: '重要性' },
      { english: 'The data suggests a strong correlation.', chinese: '数据表明存在强相关性。', context: 'Findings', contextZh: '发现' },
      { english: 'We acknowledge the limitations of this study.', chinese: '我们承认这项研究的局限性。', context: 'Limitations', contextZh: '局限性' },
      { english: 'How did you control for confounding factors?', chinese: '您如何控制混杂因素？', context: 'Methodology question', contextZh: '方法学问题' },
      { english: 'Could you elaborate on your sample size?', chinese: '您能详细说明您的样本量吗？', context: 'Research design', contextZh: '研究设计' },
    ],
    tips: ['Practice within time limits', 'Prepare for tough questions', 'Use clear visuals', 'Be honest about limitations'],
    tipsZh: ['在时间限制内练习', '为尖锐问题做准备', '使用清晰的视觉资料', '对局限性保持诚实'],
    level: 'advanced', category: 'academic',
  },
  {
    id: 'oral-v2-003', title: 'Cross-Cultural Negotiation', titleZh: '跨文化谈判',
    situation: 'You are negotiating a business deal with partners from a different cultural background. You need to navigate cultural differences in communication style, decision-making processes, and time orientation while working toward a mutually beneficial agreement.',
    situationZh: '你正在与来自不同文化背景的合作伙伴谈判业务。你需要在文化差异中导航沟通风格、决策过程和时间导向，同时努力达成互惠互利的协议。',
    roles: [
      { name: 'Negotiator A', nameZh: '谈判者A', description: 'Your side of the negotiation', descriptionZh: '你的谈判一方' },
      { name: 'Negotiator B', nameZh: '谈判者B', description: 'The other party', descriptionZh: '另一方' },
    ],
    keyPhrases: [
      { english: 'In our culture, we typically...', chinese: '在我们的文化中，我们通常...', context: 'Cultural explanation', contextZh: '文化解释' },
      { english: 'We need to consult with our team before deciding.', chinese: '我们需要在决定前咨询我们的团队。', context: 'Decision process', contextZh: '决策过程' },
      { english: 'Could we explore other options?', chinese: '我们可以探讨其他选择吗？', context: 'Flexible approach', contextZh: '灵活方法' },
      { english: 'We value long-term relationships.', chinese: '我们重视长期关系。', context: 'Relationship building', contextZh: '关系建立' },
      { english: 'Let us propose a compromise.', chinese: '让我们提出一个妥协方案。', context: 'Finding middle ground', contextZh: '寻找中间地带' },
    ],
    tips: ['Research cultural norms beforehand', 'Be patient with different timelines', 'Build trust before pushing for deals', 'Listen actively and observe'],
    tipsZh: ['事先研究文化规范', '对不同时间表保持耐心', '在推动交易前建立信任', '积极倾听和观察'],
    level: 'advanced', category: 'professional',
  },
  {
    id: 'oral-v2-004', title: 'Medical Consultation Specialist', titleZh: '医疗专家咨询',
    situation: 'You are a specialist explaining a complex diagnosis to a patient who has been referred by their general practitioner. You need to convey medical information clearly while being empathetic and addressing the patient\'s concerns about treatment options.',
    situationZh: '你是一位专家，向被全科医生转诊的患者解释复杂的诊断。你需要在保持同理心的同时清楚地传达医疗信息，并解决患者对治疗方案的关切。',
    roles: [
      { name: 'Specialist', nameZh: '专家', description: 'The medical specialist', descriptionZh: '医学专家' },
      { name: 'Patient', nameZh: '患者', description: 'The person receiving medical consultation', descriptionZh: '接受医疗咨询的人' },
    ],
    keyPhrases: [
      { english: 'Based on your test results, I believe...', chinese: '根据您的检查结果，我相信...', context: 'Diagnosis explanation', contextZh: '诊断解释' },
      { english: 'There are several treatment options to consider.', chinese: '有几种治疗方案可以考虑。', context: 'Options discussion', contextZh: '方案讨论' },
      { english: 'What are the potential side effects?', chinese: '可能的副作用是什么？', context: 'Patient question', contextZh: '患者问题' },
      { english: 'I recommend we start with...', chinese: '我建议我们从...开始。', context: 'Treatment recommendation', contextZh: '治疗建议' },
      { english: 'Do you have any other questions?', chinese: '您还有其他问题吗？', context: 'Open communication', contextZh: '开放沟通' },
    ],
    tips: ['Use simple language, avoid jargon', 'Check patient understanding', 'Show empathy and patience', 'Provide written information'],
    tipsZh: ['使用简单语言，避免行话', '检查患者的理解', '表达同理心和耐心', '提供书面信息'],
    level: 'intermediate', category: 'healthcare',
  },
  {
    id: 'oral-v2-005', title: 'Legal Consultation Client Meeting', titleZh: '法律咨询客户会议',
    situation: 'You are a lawyer meeting with a new client about a legal matter. You need to understand their situation, explain relevant laws, discuss options, and set expectations about process and outcomes.',
    situationZh: '你是一位律师与新客户会面讨论法律事务。你需要了解他们的情况，解释相关法律，讨论方案，并对过程和结果设定期望。',
    roles: [
      { name: 'Lawyer', nameZh: '律师', description: 'The legal professional', descriptionZh: '法律专业人员' },
      { name: 'Client', nameZh: '客户', description: 'The person seeking legal advice', descriptionZh: '寻求法律建议的人' },
    ],
    keyPhrases: [
      { english: 'Could you tell me what happened?', chinese: '您能告诉我发生了什么吗？', context: 'Information gathering', contextZh: '信息收集' },
      { english: 'Based on what you have described...', chinese: '根据您描述的情况...', context: 'Legal analysis', contextZh: '法律分析' },
      { english: 'There are several possible courses of action.', chinese: '有几种可能的行动方案。', context: 'Options discussion', contextZh: '方案讨论' },
      { english: 'What outcome are you hoping for?', chinese: '您希望有什么结果？', context: 'Expectations', contextZh: '期望' },
      { english: 'I will keep you updated on progress.', chinese: '我会随时向您通报进展。', context: 'Communication commitment', contextZh: '沟通承诺' },
    ],
    tips: ['Listen carefully to the client', 'Explain legal terms in plain language', 'Be honest about chances of success', 'Document everything'],
    tipsZh: ['仔细倾听客户', '用通俗语言解释法律术语', '诚实地说明成功机会', '记录所有内容'],
    level: 'advanced', category: 'professional',
  },
  {
    id: 'oral-v2-006', title: 'Job Interview Behavioral Questions', titleZh: '工作面试行为问题',
    situation: 'You are in a job interview and the interviewer is asking behavioral questions using the STAR method (Situation, Task, Action, Result). You need to provide specific examples from your past experience that demonstrate key competencies.',
    situationZh: '你在工作面试中，面试官正在使用STAR方法（情境、任务、行动、结果）提问行为问题。你需要提供过去经历中的具体例子，展示关键能力。',
    roles: [
      { name: 'Candidate', nameZh: '候选人', description: 'The person being interviewed', descriptionZh: '被面试的人' },
      { name: 'Interviewer', nameZh: '面试官', description: 'The hiring manager', descriptionZh: '招聘经理' },
    ],
    keyPhrases: [
      { english: 'In a similar situation at my previous job...', chinese: '在我之前的工作中遇到类似情况时...', context: 'Setting context', contextZh: '设定背景' },
      { english: 'My responsibility was to...', chinese: '我的责任是...', context: 'Defining role', contextZh: '定义角色' },
      { english: 'I took the following steps...', chinese: '我采取了以下步骤...', context: 'Describing actions', contextZh: '描述行动' },
      { english: 'As a result, we achieved...', chinese: '结果，我们实现了...', context: 'Outcome', contextZh: '结果' },
      { english: 'I learned from this experience that...', chinese: '我从这次经历中学到...', context: 'Reflection', contextZh: '反思' },
    ],
    tips: ['Prepare STAR stories in advance', 'Be specific with examples', 'Quantify results when possible', 'Keep answers concise'],
    tipsZh: ['提前准备STAR故事', '例子要具体', '尽可能量化结果', '回答要简洁'],
    level: 'intermediate', category: 'career',
  },
  {
    id: 'oral-v2-007', title: 'Parent-Teacher Conference', titleZh: '家长会',
    situation: 'You are a teacher meeting with a parent to discuss their child\'s progress, strengths, areas for improvement, and how you can work together to support the child\'s learning and development.',
    situationZh: '你是一位老师与家长会面，讨论他们孩子的进步、优点、需要改进的领域以及如何合作支持孩子的学习和发展。',
    roles: [
      { name: 'Teacher', nameZh: '老师', description: 'The child\'s educator', descriptionZh: '孩子的教育者' },
      { name: 'Parent', nameZh: '家长', description: 'The child\'s parent or guardian', descriptionZh: '孩子的父母或监护人' },
    ],
    keyPhrases: [
      { english: 'Your child is doing well in...', chinese: '您的孩子在...方面表现良好。', context: 'Positive feedback', contextZh: '积极反馈' },
      { english: 'I have noticed some areas for growth.', chinese: '我注意到一些成长的领域。', context: 'Constructive feedback', contextZh: '建设性反馈' },
      { english: 'How is the behavior at home?', chinese: '在家里的行为如何？', context: 'Information gathering', contextZh: '信息收集' },
      { english: 'I suggest we focus on...', chinese: '我建议我们专注于...', context: 'Recommendations', contextZh: '建议' },
      { english: 'Let\'s schedule a follow-up meeting.', chinese: '让我们安排一次后续会议。', context: 'Next steps', contextZh: '下一步' },
    ],
    tips: ['Balance positives with areas for improvement', 'Listen to parent concerns', 'Provide specific examples', 'Suggest actionable strategies'],
    tipsZh: ['平衡积极和改进领域', '倾听家长关切', '提供具体例子', '建议可行的策略'],
    level: 'intermediate', category: 'education',
  },
  {
    id: 'oral-v2-008', title: 'Real Estate Negotiation', titleZh: '房地产谈判',
    situation: 'You are negotiating the purchase of a property. The conversation involves discussing price, contingencies, closing dates, and various terms. You need to balance getting a good deal with maintaining a positive relationship with the seller.',
    situationZh: '你正在谈判购买一处房产。对话涉及讨论价格、附带条件、过户日期和各种条款。你需要在获得好交易的同时保持与卖家的良好关系。',
    roles: [
      { name: 'Buyer', nameZh: '买方', description: 'The potential buyer', descriptionZh: '潜在买方' },
      { name: 'Seller', nameZh: '卖方', description: 'The property owner', descriptionZh: '房产所有者' },
    ],
    keyPhrases: [
      { english: 'We are very interested in the property.', chinese: '我们对这处房产非常感兴趣。', context: 'Showing interest', contextZh: '表示兴趣' },
      { english: 'Would you consider a price of...?', chinese: '您会考虑...的价格吗？', context: 'Price negotiation', contextZh: '价格谈判' },
      { english: 'We would need a home inspection contingency.', chinese: '我们需要房屋检查附带条件。', context: 'Conditions', contextZh: '条件' },
      { english: 'When are you hoping to close?', chinese: '您希望什么时候过户？', context: 'Timeline', contextZh: '时间表' },
      { english: 'I think we can reach an agreement.', chinese: '我认为我们可以达成协议。', context: 'Closing deal', contextZh: '达成交易' },
    ],
    tips: ['Do your market research', 'Have financing pre-approved', 'Be willing to walk away', 'Stay professional throughout'],
    tipsZh: ['做好市场研究', '预先批准融资', '愿意放弃', '始终保持专业'],
    level: 'intermediate', category: 'business',
  },
  {
    id: 'oral-v2-009', title: 'Travel Agency Consultation', titleZh: '旅行社咨询',
    situation: 'You are a travel agent helping customers plan their dream vacation. You need to understand their preferences, budget, and constraints to recommend suitable destinations, accommodations, and activities.',
    situationZh: '你是一位旅行社顾问，帮助客户规划他们梦想的假期。你需要了解他们的偏好、预算和限制，以推荐合适的目的地、住宿和活动。',
    roles: [
      { name: 'Travel Agent', nameZh: '旅行社顾问', description: 'The travel professional', descriptionZh: '旅行专业人士' },
      { name: 'Customer', nameZh: '客户', description: 'The person planning a trip', descriptionZh: '正在规划旅行的人' },
    ],
    keyPhrases: [
      { english: 'What type of vacation are you looking for?', chinese: '您想要什么样的假期？', context: 'Understanding needs', contextZh: '了解需求' },
      { english: 'What is your budget for this trip?', chinese: '这次旅行的预算是多少？', context: 'Budget discussion', contextZh: '预算讨论' },
      { english: 'I recommend visiting...', chinese: '我建议您去...', context: 'Suggestions', contextZh: '建议' },
      { english: 'How does this itinerary look?', chinese: '这个行程看起来如何？', context: 'Proposal', contextZh: '提案' },
      { english: 'I will book everything for you.', chinese: '我会为您预订一切。', context: 'Service commitment', contextZh: '服务承诺' },
    ],
    tips: ['Ask about preferences', 'Consider all budget levels', 'Suggest unique experiences', 'Provide options'],
    tipsZh: ['询问偏好', '考虑所有预算水平', '建议独特体验', '提供选择'],
    level: 'intermediate', category: 'travel',
  },
  {
    id: 'oral-v2-010', title: 'Tech Support Call Escalation', titleZh: '技术支持电话升级',
    situation: 'You are a technical support specialist handling an escalated issue from a frustrated customer. The product isn\'t working as expected, and you need to troubleshoot the problem, provide a solution, and ensure customer satisfaction.',
    situationZh: '你是一位技术支持专家，正在处理来自沮丧客户的升级问题。产品未按预期工作，你需要排除故障，提供解决方案，并确保客户满意。',
    roles: [
      { name: 'Tech Support', nameZh: '技术支持', description: 'The support specialist', descriptionZh: '支持专家' },
      { name: 'Customer', nameZh: '客户', description: 'The frustrated user', descriptionZh: '沮丧的用户' },
    ],
    keyPhrases: [
      { english: 'I understand your frustration.', chinese: '我理解您的沮丧。', context: 'Empathy', contextZh: '同理心' },
      { english: 'Let me help you troubleshoot this.', chinese: '让我帮您排除故障。', context: 'Problem solving', contextZh: '问题解决' },
      { english: 'Have you tried restarting the device?', chinese: '您尝试过重新启动设备吗？', context: 'Basic troubleshooting', contextZh: '基本故障排除' },
      { english: 'I will escalate this to our engineering team.', chinese: '我会将此升级到我们的工程团队。', context: 'Escalation', contextZh: '升级' },
      { english: 'I will follow up within 24 hours.', chinese: '我会在24小时内跟进。', context: 'Follow-up commitment', contextZh: '跟进承诺' },
    ],
    tips: ['Stay calm and professional', 'Listen to the full problem', 'Apologize for inconvenience', 'Provide clear next steps'],
    tipsZh: ['保持冷静和专业', '倾听完整问题', '为不便道歉', '提供清晰的下一步'],
    level: 'intermediate', category: 'technology',
  },
];

const _buildOralScenariosGroup = (startId: number, count: number): OralScenario[] => {
  const result: OralScenario[] = [];
  const scenarioTemplates: Array<{
    title: string; titleZh: string; situation: string; situationZh: string;
    roles: OralRole[];
    keyPhrases: KeyPhrase[];
    tips: string[]; tipsZh: string[];
    level: 'intermediate' | 'advanced';
    category: string;
  }> = [
    {
      title: 'Grant Proposal Review', titleZh: '资助提案审查',
      situation: 'You are presenting a research grant proposal to a funding committee. You need to justify your research question, methodology, budget, and potential impact within a limited time.',
      situationZh: '你正在向资助委员会展示研究资助提案。你需要在有限的时间内证明你的研究问题、方法学、预算和潜在影响。',
      roles: [
        { name: 'Researcher', nameZh: '研究员', description: 'The grant applicant', descriptionZh: '资助申请者' },
        { name: 'Committee Member', nameZh: '委员会成员', description: 'Reviewer evaluating the proposal', descriptionZh: '评估提案的审查员' },
      ],
      keyPhrases: [
        { english: 'This research addresses a critical gap.', chinese: '这项研究解决了一个关键的空白。', context: 'Significance', contextZh: '重要性' },
        { english: 'Our methodology is rigorous and feasible.', chinese: '我们的方法学严格且可行。', context: 'Approach', contextZh: '方法' },
        { english: 'We expect significant societal impact.', chinese: '我们预期显著的社会影响。', context: 'Impact', contextZh: '影响' },
        { english: 'How will you ensure data quality?', chinese: '您如何确保数据质量？', context: 'Reviewer question', contextZh: '审查员问题' },
        { english: 'We have a realistic timeline and budget.', chinese: '我们有现实的时间表和预算。', context: 'Feasibility', contextZh: '可行性' },
      ],
      tips: ['Know your budget thoroughly', 'Be clear about expected outcomes', 'Anticipate reviewer concerns', 'Demonstrate team expertise'],
      tipsZh: ['充分了解您的预算', '清楚地说明预期结果', '预想审查员关切', '展示团队专业知识'],
      level: 'advanced', category: 'academic',
    },
    {
      title: 'Hotel Complaint Resolution', titleZh: '酒店投诉解决',
      situation: 'A guest is complaining about multiple issues with their stay. You need to listen to their concerns, apologize appropriately, and offer solutions that will satisfy them while following hotel policies.',
      situationZh: '客人正在投诉他们住宿的多个问题。你需要倾听他们的关切，恰当道歉，并提供满足他们的解决方案，同时遵守酒店政策。',
      roles: [
        { name: 'Hotel Manager', nameZh: '酒店经理', description: 'The person resolving complaints', descriptionZh: '解决投诉的人' },
        { name: 'Guest', nameZh: '客人', description: 'The unhappy customer', descriptionZh: '不满意的客户' },
      ],
      keyPhrases: [
        { english: 'I sincerely apologize for the inconvenience.', chinese: '我对给您带来的不便深表歉意。', context: 'Apology', contextZh: '道歉' },
        { english: 'Let me make this right immediately.', chinese: '让我立即纠正这一点。', context: 'Solution commitment', contextZh: '解决承诺' },
        { english: 'I will upgrade you to a suite tonight.', chinese: '今晚我会为您升级到套房。', context: 'Compensation', contextZh: '补偿' },
        { english: 'This is not our usual standard.', chinese: '这不是我们通常的标准。', context: 'Acknowledging standards', contextZh: '承认标准' },
        { english: 'Thank you for bringing this to our attention.', chinese: '感谢您提醒我们注意此事。', context: 'Gratitude', contextZh: '感谢' },
      ],
      tips: ['Listen without interrupting', 'Apologize sincerely', 'Offer concrete solutions', 'Follow up after resolution'],
      tipsZh: ['倾听不打断', '真诚道歉', '提供具体解决方案', '解决后跟进'],
      level: 'intermediate', category: 'service',
    },
    {
      title: 'Wedding Planning Consultation', titleZh: '婚礼策划咨询',
      situation: 'A couple is meeting with a wedding planner to discuss their dream wedding. You need to understand their vision, budget, and preferences to create a customized plan that meets their needs.',
      situationZh: '一对情侣正在与婚礼策划师会面，讨论他们梦想的婚礼。你需要了解他们的愿景、预算和偏好，以创建一个满足他们需求的定制计划。',
      roles: [
        { name: 'Wedding Planner', nameZh: '婚礼策划师', description: 'The professional planner', descriptionZh: '专业策划师' },
        { name: 'Couple', nameZh: '情侣', description: 'The engaged couple', descriptionZh: '订婚的情侣' },
      ],
      keyPhrases: [
        { english: 'What is your vision for the wedding?', chinese: '您对婚礼的愿景是什么？', context: 'Vision discovery', contextZh: '愿景探索' },
        { english: 'What is your total budget?', chinese: '您的总预算是多少？', context: 'Budget discussion', contextZh: '预算讨论' },
        { english: 'How many guests are you expecting?', chinese: '您预计会有多少客人？', context: 'Logistics', contextZh: '后勤' },
        { english: 'I suggest this a a beautiful venue.', chinese: '我建议这个美丽的场地。', context: 'Recommendation', contextZh: '建议' },
        { english: 'I will create a detailed proposal.', chinese: '我会创建一个详细的提案。', context: 'Next steps', contextZh: '下一步' },
      ],
      tips: ['Listen carefully to their vision', 'Respect budget constraints', 'Be creative within limits', 'Build rapport with the couple'],
      tipsZh: ['仔细倾听他们的愿景', '尊重预算限制', '在限制内发挥创造力', '与情侣建立融洽关系'],
      level: 'intermediate', category: 'personal',
    },
  ];

  for (let i = 0; i < count; i++) {
    const t = scenarioTemplates[i % scenarioTemplates.length];
    const id = `oral-v2-${String(startId + i).padStart(3, '0')}`;
    result.push({
      id,
      title: t.title,
      titleZh: t.titleZh,
      situation: t.situation,
      situationZh: t.situationZh,
      roles: t.roles,
      keyPhrases: t.keyPhrases,
      tips: t.tips,
      tipsZh: t.tipsZh,
      level: t.level,
      category: t.category,
    });
  }
  return result;
};

export const oralScenariosV2Extended: OralScenario[] = [
  ...oralScenariosV230,
  ..._buildOralScenariosGroup(11, 20),
];

export function getAllOralScenariosV2(): OralScenario[] {
  return oralScenariosV2Extended;
}

export function getOralScenarioV2ById(id: string): OralScenario | undefined {
  return oralScenariosV2Extended.find(s => s.id === id);
}

export const ORAL_SCENARIOS_V2_30_VERSION = '2.0.0';