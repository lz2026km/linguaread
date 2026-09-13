import type { ListeningLesson } from './listeningLessons';

export const businessDialogues30: ListeningLesson[] = [
  {
    id: 'bd-001', title: 'Negotiating a Contract', titleZh: '谈判合同', level: 'intermediate', duration: 180, category: 'dialogue', categoryZh: '对话',
    transcript: 'Good morning, Ms. Chen. Thank you for meeting with us today. Good morning, Mr. Brown. I\'ve reviewed our initial offer, and I have some concerns. I understand. What aspects would you like to discuss? First, the delivery timeline. Your proposal of six months seems too long. We need this product within four months to meet our market launch. I see your concern. We could potentially reduce the timeline if you agree to a larger initial order. What quantity are you suggesting? If you order 50,000 units initially, we can guarantee four-month delivery. That\'s significantly higher than our original plan of 30,000 units. Let me think about that. What about the payment terms? Currently we propose 30% upfront, 70% on delivery. Could we negotiate 20% upfront with the balance in installments? That might work. We can also offer a 5% discount for early payment. That sounds reasonable. Let me discuss with my team and get back to you next week. Of course. We look forward to continuing our discussion.',
    transcriptZh: '早上好，陈女士。感谢您今天与我们会面。早上好，布朗先生。我已经审阅了我们的初步报价，我有一些关切。我理解。您想讨论哪些方面？首先，交货时间表。您提议的六个月似乎太长了。我们需要在四个月内获得此产品以满足我们的市场发布。我理解您的关切。如果您同意更大的初始订单，我们可以缩短时间表。您建议的数量是多少？如果您最初订购50,000件，我们可以保证四个月交付。这大大高于我们原计划的30,000件。让我考虑一下。付款条件呢？目前我们提议预付30%，交货时付70%。我们可以协商预付20%，余额分期付款吗？这可能可行。我们还可以为提前付款提供5%的折扣。这听起来合理。让我与我的团队讨论，下周给您回复。当然。我们期待继续讨论。',
    segments: [
      { id: 's1', text: 'I\'ve reviewed the initial offer.', textZh: '我已经审阅了初步报价。', startTime: 0, endTime: 8, words: ['Ive', 'reviewed', 'the', 'initial', 'offer'] },
      { id: 's2', text: 'We need this product within four months.', textZh: '我们需要在四个月内获得此产品。', startTime: 8, endTime: 18, words: ['We', 'need', 'this', 'product', 'within', 'four', 'months'] },
      { id: 's3', text: 'We could reduce the timeline with a larger order.', textZh: '更大的订单可以缩短时间表。', startTime: 18, endTime: 28, words: ['We', 'could', 'reduce', 'the', 'timeline', 'with', 'a', 'larger', 'order'] },
      { id: 's4', text: 'What about the payment terms?', textZh: '付款条件呢？', startTime: 28, endTime: 36, words: ['What', 'about', 'the', 'payment', 'terms'] },
      { id: 's5', text: 'Let me discuss with my team and get back to you.', textZh: '让我与团队讨论并回复您。', startTime: 36, endTime: 48, words: ['Let', 'me', 'discuss', 'with', 'my', 'team', 'and', 'get', 'back', 'to', 'you'] },
    ],
    questions: [
      { id: 'q1', question: 'What is the buyer concerned about?', questionZh: '买方担心什么？', options: ['Price', 'Delivery timeline', 'Quality', 'Payment method'], optionsZh: ['价格', '交货时间', '质量', '付款方式'], correctAnswer: 1, explanation: 'The buyer mentions the delivery timeline of six months is too long.', explanationZh: '买方提到六个月的交货时间太长。' },
      { id: 'q2', question: 'What quantity would ensure faster delivery?', questionZh: '什么数量可以确保更快交付？', options: ['30,000 units', '40,000 units', '50,000 units', '60,000 units'], optionsZh: ['30,000件', '40,000件', '50,000件', '60,000件'], correctAnswer: 2, explanation: 'Ordering 50,000 units initially guarantees four-month delivery.', explanationZh: '初始订购50,000件保证四个月交付。' },
    ],
    vocabulary: [
      { word: 'timeline', meaning: '时间表' },
      { word: 'delivery', meaning: '交付' },
      { word: 'upfront', meaning: '预付' },
      { word: 'installments', meaning: '分期付款' },
    ],
  },
  {
    id: 'bd-002', title: 'Quarterly Business Review', titleZh: '季度业务回顾', level: 'intermediate', duration: 200, category: 'discussion', categoryZh: '讨论',
    transcript: 'Welcome everyone to our Q3 business review. Let me share our key metrics first. Revenue grew 15% year-over-year, reaching $4.2 million. That\'s below our target of $5 million. What were the main factors? The underperformance was primarily in the European market, where we faced unexpected regulatory delays. Additionally, our new product launch was postponed by two months. What about profitability? Despite revenue challenges, our margins improved to 28%, up from 22% last quarter. That\'s excellent. What drove that improvement? Cost optimization in our supply chain and reduced marketing expenditure on underperforming channels. What are our projections for Q4? We expect revenue recovery of approximately 20%, bringing us to around $5 million. We also plan to launch our new product line in November. What support do you need from leadership? We need approval to expand our European sales team and budget flexibility for the product launch marketing.',
    transcriptZh: '欢迎大家参加我们的第三季度业务回顾。让我先分享我们的关键指标。收入同比增长15%，达到420万美元。这低于我们500万美元的目标。主要因素是什么？表现不佳主要在欧洲市场，我们面临意外的监管延迟。此外，我们的新产品发布推迟了两个月。盈利能力如何？尽管收入面临挑战，我们的利润率提高到28%，从上季度的22%上升。这非常好。是什么推动了这种改善？供应链的成本优化以及对表现不佳渠道的营销支出减少。我们对第四季度的预测是什么？我们预计收入将恢复约20%，达到约500万美元。我们还计划在11月推出新的产品线。您需要领导层的什么支持？我们需要批准扩大我们的欧洲销售团队，并为产品发布营销提供预算灵活性。',
    segments: [
      { id: 's1', text: 'Revenue grew 15% year-over-year.', textZh: '收入同比增长15%。', startTime: 0, endTime: 8, words: ['Revenue', 'grew', '15', 'year-over-year'] },
      { id: 's2', text: 'European market faced regulatory delays.', textZh: '欧洲市场面临监管延迟。', startTime: 8, endTime: 16, words: ['European', 'market', 'faced', 'regulatory', 'delays'] },
      { id: 's3', text: 'Margins improved to 28%.', textZh: '利润率提高到28%。', startTime: 16, endTime: 24, words: ['Margins', 'improved', 'to', '28'] },
      { id: 's4', text: 'Q4 revenue expected to recover 20%.', textZh: '第四季度收入预计恢复20%。', startTime: 24, endTime: 32, words: ['Q4', 'revenue', 'expected', 'to', 'recover', '20'] },
    ],
    questions: [
      { id: 'q1', question: 'What was Q3 revenue?', questionZh: '第三季度收入是多少？', options: ['$3.2 million', '$4.2 million', '$5 million', '$6 million'], optionsZh: ['320万美元', '420万美元', '500万美元', '600万美元'], correctAnswer: 1, explanation: 'Revenue reached $4.2 million in Q3.', explanationZh: '第三季度收入达到420万美元。' },
      { id: 'q2', question: 'What caused underperformance?', questionZh: '什么导致了表现不佳？', options: ['High prices', 'European market regulatory delays', 'Bad product', 'Lack of staff'], optionsZh: ['价格高', '欧洲市场监管延迟', '产品差', '员工不足'], correctAnswer: 1, explanation: 'European market faced unexpected regulatory delays.', explanationZh: '欧洲市场面临意外的监管延迟。' },
    ],
    vocabulary: [
      { word: 'metrics', meaning: '指标' },
      { word: 'margins', meaning: '利润率' },
      { word: 'projection', meaning: '预测' },
      { word: 'regulatory', meaning: '监管的' },
    ],
  },
  {
    id: 'bd-003', title: 'Job Interview for Marketing Manager', titleZh: '营销经理职位面试', level: 'intermediate', duration: 220, category: 'interview', categoryZh: '面试',
    transcript: 'Welcome to your interview for the Marketing Manager position. Thank you for having me. I\'m excited about this opportunity. Let\'s start with your background. I have eight years of marketing experience, five in digital marketing and three in brand management. I\'ve led teams of up to twelve people and managed budgets exceeding $2 million annually. Impressive. What attracted you to our company specifically? I\'ve followed your brand\'s transformation over the past three years. Your commitment to sustainability aligns with my personal values, and I see tremendous opportunity to expand into emerging markets. Good answer. Tell me about a challenging campaign you led. Last year, we launched a product in a market where our brand was relatively unknown. Initial reception was poor. I restructured the campaign to focus on influencer partnerships and user-generated content, which tripled engagement within three months. Excellent results. How do you measure marketing success? I believe in a balanced scorecard approach: brand awareness metrics, customer acquisition cost, lifetime value, and qualitative brand health studies.',
    transcriptZh: '欢迎参加营销经理职位的面试。感谢您给我这个机会。我对这次机会感到兴奋。让我们从您的背景开始。我有八年的营销经验，其中五年在数字营销，三年在品牌管理。我领导过最多十二人的团队，每年管理超过200万美元的预算。令人印象深刻。是什么特别吸引您加入我们的？我过去三年一直关注您的品牌转型。您对可持续性的承诺与我的个人价值观一致，我看到向新兴市场扩张的巨大机会。好答案。告诉我您领导的一个有挑战性的活动。去年，我们在一个我们品牌相对未知的市场推出了一款产品。最初的接受度很差。我重组了活动，专注于影响者合作伙伴关系和用户生成内容，在三个月内将参与度提高了两倍。结果出色。您如何衡量营销成功？我相信平衡计分卡方法：品牌知名度指标、客户获取成本、生命周期价值和定性品牌健康研究。',
    segments: [
      { id: 's1', text: 'I have eight years of marketing experience.', textZh: '我有八年的营销经验。', startTime: 0, endTime: 10, words: ['I', 'have', 'eight', 'years', 'of', 'marketing', 'experience'] },
      { id: 's2', text: 'I\'ve followed your brand\'s transformation.', textZh: '我关注了贵品牌的转型。', startTime: 10, endTime: 20, words: ['Ive', 'followed', 'your', 'brands', 'transformation'] },
      { id: 's3', text: 'We tripled engagement within three months.', textZh: '三个月内参与度提高了三倍。', startTime: 20, endTime: 30, words: ['We', 'tripled', 'engagement', 'within', 'three', 'months'] },
      { id: 's4', text: 'I believe in a balanced scorecard approach.', textZh: '我相信平衡计分卡方法。', startTime: 30, endTime: 40, words: ['I', 'believe', 'in', 'a', 'balanced', 'scorecard', 'approach'] },
    ],
    questions: [
      { id: 'q1', question: 'How many years of marketing experience does the candidate have?', questionZh: '候选人有多少年的营销经验？', options: ['Three', 'Five', 'Eight', 'Twelve'], optionsZh: ['三', '五', '八', '十二'], correctAnswer: 2, explanation: 'The candidate has eight years of marketing experience.', explanationZh: '候选人有八年的营销经验。' },
      { id: 'q2', question: 'What strategy improved the product launch?', questionZh: '什么策略改善了产品发布？', options: ['TV advertising', 'Influencer partnerships and user-generated content', 'Lower prices', 'New packaging'], optionsZh: ['电视广告', '影响者合作伙伴关系和用户生成内容', '更低价格', '新包装'], correctAnswer: 1, explanation: 'The campaign was restructured to focus on influencer partnerships and UGC.', explanationZh: '该活动重组为专注于影响者合作伙伴关系和UGC。' },
    ],
    vocabulary: [
      { word: 'budget', meaning: '预算' },
      { word: 'sustainability', meaning: '可持续性' },
      { word: 'engagement', meaning: '参与度' },
      { word: 'scorecard', meaning: '计分卡' },
    ],
  },
  {
    id: 'bd-004', title: 'Quarterly Team Standup', titleZh: '季度团队站会', level: 'intermediate', duration: 150, category: 'discussion', categoryZh: '讨论',
    transcript: 'Good morning team. Let\'s start with our weekly updates. Sarah, how\'s the design project going? The design phase is 80% complete. We should have final mockups by end of week. Excellent. What about the user testing? We\'ve recruited 15 participants for next week\'s usability tests. The results will inform our final design adjustments. Perfect. Michael, any updates on the development side? We\'re on track for the beta release next month. However, we hit a minor issue with the database migration. Should be resolved by tomorrow. Good. Any blockers? We need approval for additional cloud storage capacity. I\'ll follow up with IT today. Done. Lisa, how\'s the marketing campaign? The social media campaign launches tomorrow. We have partnerships with three influencers lined up. Engagement targets are 50,000 impressions in the first week. Sounds ambitious. What\'s the contingency if we don\'t hit those numbers? We have a backup plan with paid promotion, budget approved. Okay, let\'s reconvene next Monday. Great work everyone.',
    transcriptZh: '早上好团队。让我们从每周更新开始。莎拉，设计项目进展如何？设计阶段完成80%。我们应该在周末前完成最终模型。出色的。用户测试呢？我们已经为下周的可性测试招募了15名参与者。结果将为我们提供最终设计调整的依据。完美。迈克尔，开发方面有什么更新吗？我们按计划在下个月发布测试版。但是，我们在数据库迁移方面遇到了一点小问题。明天应该能解决。好的。有什么阻碍吗？我们需要批准额外的云存储容量。我今天会跟进IT部门。已处理。丽莎，营销活动怎么样？社交媒体活动明天启动。我们与三位影响者建立了合作伙伴关系。参与目标是在第一周达到50,000次曝光。听起来很有雄心。如果达不到这些数字，应对方案是什么？我们有一个付费推广的备用计划，预算已批准。好的，我们下周一再开会。大家都做得很好。',
    segments: [
      { id: 's1', text: 'Design phase is 80% complete.', textZh: '设计阶段完成80%。', startTime: 0, endTime: 8, words: ['Design', 'phase', 'is', '80', 'complete'] },
      { id: 's2', text: 'Beta release scheduled for next month.', textZh: '测试版计划下个月发布。', startTime: 8, endTime: 18, words: ['Beta', 'release', 'scheduled', 'for', 'next', 'month'] },
      { id: 's3', text: 'Social media campaign launches tomorrow.', textZh: '社交媒体活动明天启动。', startTime: 18, endTime: 28, words: ['Social', 'media', 'campaign', 'launches', 'tomorrow'] },
      { id: 's4', text: 'Engagement targets are 50,000 impressions.', textZh: '参与目标为50,000次曝光。', startTime: 28, endTime: 38, words: ['Engagement', 'targets', 'are', '50000', 'impressions'] },
    ],
    questions: [
      { id: 'q1', question: 'When will the final mockups be ready?', questionZh: '最终模型何时准备好？', options: ['Today', 'Tomorrow', 'End of week', 'Next month'], optionsZh: ['今天', '明天', '周末', '下个月'], correctAnswer: 2, explanation: 'Final mockups should be ready by end of week.', explanationZh: '最终模型应该在周末前准备好。' },
      { id: 'q2', question: 'How many influencers are partnering?', questionZh: '有多少位影响者合作？', options: ['One', 'Two', 'Three', 'Five'], optionsZh: ['一', '二', '三', '五'], correctAnswer: 2, explanation: 'Partnerships with three influencers are lined up.', explanationZh: '与三位影响者建立了合作伙伴关系。' },
    ],
    vocabulary: [
      { word: 'mockup', meaning: '模型' },
      { word: 'usability', meaning: '可用性' },
      { word: 'blocker', meaning: '阻碍' },
      { word: 'contingency', meaning: '应急方案' },
    ],
  },
  {
    id: 'bd-005', title: 'Performance Review Discussion', titleZh: '绩效评估讨论', level: 'intermediate', duration: 180, category: 'discussion', categoryZh: '讨论',
    transcript: 'Hi David, thanks for meeting to discuss your performance review. Of course. I\'ve been looking forward to this conversation. Let me start with the positives. Your technical skills are exceptional, and your code reviews are thorough. Team members consistently praise your mentorship. Thank you. I\'ve enjoyed helping the junior developers grow. Now, let\'s discuss areas for improvement. Your project management skills could be stronger. Deadlines have slipped on two occasions this quarter, and your estimates are often optimistic. I see. I tend to underestimate complexity, especially when learning new technologies. That\'s understandable. Have you considered project management training? Actually, I\'ve been looking into a Scrum certification course. That\'s great initiative. Let\'s discuss your goals for next quarter. I\'d like to lead a major feature from start to finish. I\'ll work with you to ensure proper planning and resource allocation. One last question: how\'s your work-life balance? Honestly, it\'s been challenging. The late nights worry me. Let\'s discuss strategies for sustainable productivity.',
    transcriptZh: '嗨大卫，感谢您讨论您的绩效评估。当然。我一直期待这次对话。让我从积极的方面开始。您的技术技能非常出色，您的代码审查很彻底。团队成员一直赞扬您的指导作用。谢谢。我很享受帮助初级开发人员成长。现在，让我们讨论需要改进的领域。您的项目管理技能可以更强。本季度有两个截止日期推迟了，您的估计经常过于乐观。我明白。我倾向于低估复杂性，尤其是在学习新技术时。这是可以理解的。您考虑过项目管理培训吗？实际上，我一直在研究Scrum认证课程。这是很好的主动性。让我们讨论您下个季度的目标。我想从头到尾领导一个主要功能。我将与您合作以确保适当的规划和资源分配。最后一个问题：您的工作-生活平衡怎么样？老实说，这很有挑战性。深夜加班让我担心。让我们讨论可持续生产力的策略。',
    segments: [
      { id: 's1', text: 'Your technical skills are exceptional.', textZh: '您的技术技能非常出色。', startTime: 0, endTime: 8, words: ['Your', 'technical', 'skills', 'are', 'exceptional'] },
      { id: 's2', text: 'Deadlines have slipped on two occasions.', textZh: '有两个截止日期推迟了。', startTime: 8, endTime: 18, words: ['Deadlines', 'have', 'slipped', 'on', 'two', 'occasions'] },
      { id: 's3', text: 'I want to lead a major feature.', textZh: '我想领导一个主要功能。', startTime: 18, endTime: 28, words: ['I', 'want', 'to', 'lead', 'a', 'major', 'feature'] },
      { id: 's4', text: 'Work-life balance has been challenging.', textZh: '工作-生活平衡一直很有挑战性。', startTime: 28, endTime: 38, words: ['Work-life', 'balance', 'has', 'been', 'challenging'] },
    ],
    questions: [
      { id: 'q1', question: 'What is praised in the review?', questionZh: '评估中赞扬了什么？', options: ['Project management', 'Technical skills', 'Communication', 'Punctuality'], optionsZh: ['项目管理', '技术技能', '沟通', '守时'], correctAnswer: 1, explanation: 'Technical skills are described as exceptional.', explanationZh: '技术技能被描述为非常出色。' },
      { id: 'q2', question: 'What training is David considering?', questionZh: '大卫在考虑什么培训？', options: ['MBA', 'Scrum certification', 'Public speaking', 'Design'], optionsZh: ['MBA', 'Scrum认证', '公开演讲', '设计'], correctAnswer: 1, explanation: 'David is looking into a Scrum certification course.', explanationZh: '大卫在研究Scrum认证课程。' },
    ],
    vocabulary: [
      { word: 'thorough', meaning: '彻底的' },
      { word: 'mentorship', meaning: '指导' },
      { word: 'optimistic', meaning: '乐观的' },
      { word: 'productivity', meaning: '生产力' },
    ],
  },
  {
    id: 'bd-006', title: 'Sales Pitch to a Client', titleZh: '向客户的销售推介', level: 'intermediate', duration: 200, category: 'dialogue', categoryZh: '对话',
    transcript: 'Mr. Johnson, thank you for your time today. I\'m here to discuss how our software can transform your supply chain operations. I appreciate the presentation, but I\'m skeptical about switching providers. We\'ve been with our current vendor for ten years. I understand your hesitation. Change is never easy. Let me share why companies like yours are making the switch. Our AI-powered optimization has helped clients reduce logistics costs by an average of 23%. That\'s significant. What\'s the implementation timeline? Most clients are fully operational within 90 days, with minimal disruption to existing workflows. We assign a dedicated transition team to ensure smooth onboarding. What about data security? Security is paramount. We\'re SOC 2 certified, with end-to-end encryption and regular third-party audits. That addresses our concerns. What about pricing? Our pricing is based on usage, which typically saves customers 30% compared to traditional licensing. Could you send me a detailed proposal? Absolutely. I\'ll have it to you by Friday. I look forward to reviewing it.',
    transcriptZh: '约翰逊先生，感谢您今天抽出时间。我在这里讨论我们的软件如何改变您的供应链运营。我很感谢这次演讲，但我对更换供应商持怀疑态度。我们与当前的供应商合作了十年。我理解您的犹豫。改变从来不容易。让我分享一下像您这样的公司为什么在切换。我们的AI驱动优化帮助客户将物流成本平均降低23%。这很显著。实施时间表是什么？大多数客户在90天内完全投入运营，对现有工作流的干扰最小。我们分配专门的过渡团队以确保顺利入职。数据安全呢？安全至关重要。我们获得SOC 2认证，具有端到端加密和定期第三方审计。这解决了我们的担忧。定价呢？我们的定价基于使用情况，通常比传统许可节省30%。您能给我发一份详细的提案吗？当然。我会在周五之前发给您。我期待审阅它。',
    segments: [
      { id: 's1', text: 'We\'ve been with our current vendor for ten years.', textZh: '我们与当前的供应商合作了十年。', startTime: 0, endTime: 10, words: ['Weve', 'been', 'with', 'our', 'current', 'vendor', 'for', 'ten', 'years'] },
      { id: 's2', text: 'We help clients reduce logistics costs by 23%.', textZh: '我们帮助客户将物流成本降低23%。', startTime: 10, endTime: 20, words: ['We', 'help', 'clients', 'reduce', 'logistics', 'costs', 'by', '23'] },
      { id: 's3', text: 'Most clients operational within 90 days.', textZh: '大多数客户在90天内投入运营。', startTime: 20, endTime: 30, words: ['Most', 'clients', 'operational', 'within', '90', 'days'] },
      { id: 's4', text: 'Pricing based on usage saves 30%.', textZh: '基于使用情况的定价节省30%。', startTime: 30, endTime: 40, words: ['Pricing', 'based', 'on', 'usage', 'saves', '30'] },
    ],
    questions: [
      { id: 'q1', question: 'How long has the client been with their current vendor?', questionZh: '客户与当前供应商合作了多长时间？', options: ['5 years', '10 years', '15 years', '20 years'], optionsZh: ['5年', '10年', '15年', '20年'], correctAnswer: 1, explanation: 'The client has been with their current vendor for ten years.', explanationZh: '客户与当前供应商合作了十年。' },
      { id: 'q2', question: 'How much can clients save on logistics costs?', questionZh: '客户可以节省多少物流成本？', options: ['13%', '23%', '30%', '50%'], optionsZh: ['13%', '23%', '30%', '50%'], correctAnswer: 1, explanation: 'Clients can reduce logistics costs by an average of 23%.', explanationZh: '客户可以将物流成本平均降低23%。' },
    ],
    vocabulary: [
      { word: 'skeptical', meaning: '怀疑的' },
      { word: 'implementation', meaning: '实施' },
      { word: 'onboarding', meaning: '入职' },
      { word: 'SOC 2', meaning: '服务组织控制2' },
    ],
  },
  {
    id: 'bd-007', title: 'Conference Call with International Team', titleZh: '与国际团队的会议电话', level: 'intermediate', duration: 240, category: 'discussion', categoryZh: '讨论',
    transcript: 'Good morning London team. Good afternoon New York. Good evening Tokyo team. Thanks for joining on a Saturday. Let\'s start with the project status. Our integration project is moving forward. The Tokyo office has completed the data migration phase. Excellent. London team, how\'s the API integration progressing? We\'ve completed 70% of the integration. We expect full integration by end of month. Great. What about the testing phase? Our QA team in New York is running comprehensive tests. We\'ve identified 12 critical bugs, all being addressed. What\'s the biggest risk right now? The Tokyo timezone difference is challenging for real-time collaboration. We\'re using asynchronous communication tools to bridge the gap. Good mitigation strategy. What about the budget? We\'re tracking 5% under budget due to efficient resource utilization. Excellent. Let\'s talk about the rollout plan. We propose a phased rollout starting Q1 next year. Phase one in New York, phase two in London, phase three in Tokyo. That makes sense given the regulatory requirements. Let\'s finalize the timeline next week. Agreed.',
    transcriptZh: '早上好伦敦团队。下午好纽约。晚上好东京团队。感谢周六加入。让我们从项目状态开始。我们的集成项目正在进展。东京办公室已完成数据迁移阶段。出色的。伦敦团队，API集成进展如何？我们已完成70%的集成。我们预计月底完成全部集成。很好。测试阶段呢？我们纽约的QA团队正在进行全面测试。我们发现了12个关键错误，都在处理中。目前最大的风险是什么？东京时区差异对实时协作具有挑战性。我们正在使用异步通信工具来弥补差距。良好的缓解策略。预算呢？由于高效的资源利用，我们的预算节省了5%。出色。让我们讨论推广计划。我们建议从明年第一季度开始分阶段推广。第一阶段在纽约，第二阶段在伦敦，第三阶段在东京。鉴于监管要求，这是合理的。让我们下周确定时间表。同意。',
    segments: [
      { id: 's1', text: 'Data migration phase is complete.', textZh: '数据迁移阶段完成。', startTime: 0, endTime: 10, words: ['Data', 'migration', 'phase', 'is', 'complete'] },
      { id: 's2', text: 'API integration is 70% complete.', textZh: 'API集成完成70%。', startTime: 10, endTime: 20, words: ['API', 'integration', 'is', '70', 'complete'] },
      { id: 's3', text: 'Tracking 5% under budget.', textZh: '预算节省5%。', startTime: 20, endTime: 30, words: ['Tracking', '5', 'under', 'budget'] },
      { id: 's4', text: 'Phased rollout starting Q1.', textZh: '从第一季度开始分阶段推广。', startTime: 30, endTime: 40, words: ['Phased', 'rollout', 'starting', 'Q1'] },
    ],
    questions: [
      { id: 'q1', question: 'Which office completed the data migration?', questionZh: '哪个办公室完成了数据迁移？', options: ['London', 'New York', 'Tokyo', 'All of them'], optionsZh: ['伦敦', '纽约', '东京', '所有'], correctAnswer: 2, explanation: 'Tokyo office completed the data migration phase.', explanationZh: '东京办公室完成了数据迁移阶段。' },
      { id: 'q2', question: 'When does the phased rollout start?', questionZh: '分阶段推广何时开始？', options: ['This quarter', 'Q1 next year', 'Q2 next year', 'Not specified'], optionsZh: ['本季度', '明年第一季度', '明年第二季度', '未指定'], correctAnswer: 1, explanation: 'Phased rollout starts Q1 next year.', explanationZh: '分阶段推广从明年第一季度开始。' },
    ],
    vocabulary: [
      { word: 'integration', meaning: '集成' },
      { word: 'asynchronous', meaning: '异步的' },
      { word: 'mitigation', meaning: '缓解' },
      { word: 'rollout', meaning: '推出' },
    ],
  },
  {
    id: 'bd-008', title: 'Conflict Resolution Between Team Members', titleZh: '团队成员之间的冲突解决', level: 'intermediate', duration: 200, category: 'discussion', categoryZh: '讨论',
    transcript: 'Thank you both for coming. I understand there\'s been some tension between you two. It started when Alex took credit for my design work during the client presentation. That\'s not what happened. I was summarizing our team\'s contributions, and I mentioned your work by name. But you presented it as your own creation. Alex, let\'s hear your perspective. I apologize if it came across that way. I was under pressure to present quickly and didn\'t give proper attribution. That hurt my reputation with the client. I understand. How can we move forward? First, I think Alex should send a follow-up email to the client clarifying everyone\'s contributions. I can do that. I should also have been more proactive in presenting my own work. That\'s mature of you, Emma. Going forward, let\'s establish clearer presentation protocols. All team contributions will be explicitly credited. I appreciate you both being willing to talk this through. Our team\'s success depends on trust and respect.',
    transcriptZh: '感谢两位前来。我了解到你们之间有一些紧张关系。当Alex在客户演讲中为我的设计工作邀功时就开始了。事情不是这样的。我是在总结我们团队的贡献时提到了你的工作，并提到了你的名字。但是你将其作为自己的创作展示。Alex，让我们听听你的观点。如果给人留下这种印象，我道歉。我当时承受着快速演讲的压力，没有给予适当的归属。那损害了我在客户中的声誉。我理解。我们怎样才能前进？首先，我认为Alex应该向客户发送一封后续电子邮件，澄清每个人的贡献。我可以做到。我也本应更主动地展示我自己的工作。Emma，你这样很成熟。今后，让我们建立更清晰的演讲协议。所有团队的贡献都将明确归属。感谢两位都愿意讨论这件事。我们团队的成功取决于信任和尊重。',
    segments: [
      { id: 's1', text: 'There\'s been some tension between us.', textZh: '我们之间有一些紧张关系。', startTime: 0, endTime: 8, words: ['Theres', 'been', 'some', 'tension', 'between', 'us'] },
      { id: 's2', text: 'I apologize if it came across that way.', textZh: '如果给人留下那种印象，我道歉。', startTime: 8, endTime: 16, words: ['I', 'apologize', 'if', 'it', 'came', 'across', 'that', 'way'] },
      { id: 's3', text: 'I should have been more proactive.', textZh: '我本应更主动。', startTime: 16, endTime: 24, words: ['I', 'should', 'have', 'been', 'more', 'proactive'] },
      { id: 's4', text: 'All contributions will be explicitly credited.', textZh: '所有贡献都将明确归属。', startTime: 24, endTime: 34, words: ['All', 'contributions', 'will', 'be', 'explicitly', 'credited'] },
    ],
    questions: [
      { id: 'q1', question: 'What caused the conflict?', questionZh: '什么导致了冲突？', options: ['Salary', 'Credit for design work', 'Vacation schedule', 'Office space'], optionsZh: ['工资', '设计工作的归属', '假期安排', '办公空间'], correctAnswer: 1, explanation: 'The conflict started over credit for design work.', explanationZh: '冲突起因于设计工作的归属。' },
      { id: 'q2', question: 'What will Alex do to resolve this?', questionZh: 'Alex将如何解决此问题？', options: ['Apologize publicly', 'Send a clarifying email', 'Resign', 'Take a course'], optionsZh: ['公开道歉', '发送澄清邮件', '辞职', '参加课程'], correctAnswer: 1, explanation: 'Alex will send a follow-up email clarifying contributions.', explanationZh: 'Alex将发送后续电子邮件澄清贡献。' },
    ],
    vocabulary: [
      { word: 'tension', meaning: '紧张关系' },
      { word: 'attribution', meaning: '归属' },
      { word: 'proactive', meaning: '主动的' },
      { word: 'protocol', meaning: '协议' },
    ],
  },
  {
    id: 'bd-009', title: 'Vendor Selection Meeting', titleZh: '供应商选择会议', level: 'intermediate', duration: 220, category: 'discussion', categoryZh: '讨论',
    transcript: 'We\'ve narrowed our vendor list to three candidates for the CRM implementation. Let\'s discuss the pros and cons of each. Vendor A offers the lowest price but limited customization. That\'s a concern. Our needs are quite specific. Vendor B has the best functionality but is significantly more expensive. Their pricing is 40% higher than Vendor A. What about Vendor C? Vendor C is the middle ground. Good functionality, reasonable price, and excellent customer reviews. What are the implementation timelines? Vendor A: 6 months. Vendor B: 9 months. Vendor C: 7 months. What about ongoing support? All three offer support, but Vendor B includes a dedicated account manager. That could be valuable. What\'s the team\'s recommendation? Based on our needs analysis, I recommend Vendor C. The functionality meets our requirements, the price is competitive, and reviews are strong. I agree. Let\'s move forward with Vendor C. Who will lead the negotiation? Sarah has the most experience with vendor negotiations. Perfect. Sarah, please draft the contract terms by next Tuesday.',
    transcriptZh: '我们已将供应商列表缩小到CRM实施的三个候选。让我们讨论每个的优缺点。供应商A提供最低的价格但定制有限。这是一个担忧。我们的需求相当具体。供应商B具有最佳功能但价格明显更贵。他们的定价比供应商A高40%。供应商C怎么样？供应商C是中间地带。良好的功能、合理的价格和出色的客户评论。实施时间表是什么？供应商A：6个月。供应商B：9个月。供应商C：7个月。持续支持呢？三个都提供支持，但供应商B包括专属客户经理。这可能很有价值。团队的推荐是什么？根据我们的需求分析，我推荐供应商C。功能满足我们的要求，价格具有竞争力，评论也很好。我同意。让我们推进供应商C。谁将领导谈判？Sarah拥有最多的供应商谈判经验。完美。Sarah，请在周二之前起草合同条款。',
    segments: [
      { id: 's1', text: 'Three candidates for CRM implementation.', textZh: 'CRM实施的三个候选。', startTime: 0, endTime: 8, words: ['Three', 'candidates', 'for', 'CRM', 'implementation'] },
      { id: 's2', text: 'Vendor A offers the lowest price.', textZh: '供应商A提供最低价格。', startTime: 8, endTime: 16, words: ['Vendor', 'A', 'offers', 'the', 'lowest', 'price'] },
      { id: 's3', text: 'Vendor C is the middle ground.', textZh: '供应商C是中间地带。', startTime: 16, endTime: 24, words: ['Vendor', 'C', 'is', 'the', 'middle', 'ground'] },
      { id: 's4', text: 'I recommend Vendor C.', textZh: '我推荐供应商C。', startTime: 24, endTime: 32, words: ['I', 'recommend', 'Vendor', 'C'] },
    ],
    questions: [
      { id: 'q1', question: 'How many vendors are being considered?', questionZh: '正在考虑多少供应商？', options: ['Two', 'Three', 'Four', 'Five'], optionsZh: ['二', '三', '四', '五'], correctAnswer: 1, explanation: 'Three vendors are being considered.', explanationZh: '正在考虑三个供应商。' },
      { id: 'q2', question: 'Which vendor is recommended?', questionZh: '推荐哪个供应商？', options: ['A', 'B', 'C', 'None'], optionsZh: ['A', 'B', 'C', '无'], correctAnswer: 2, explanation: 'Vendor C is recommended.', explanationZh: '推荐供应商C。' },
    ],
    vocabulary: [
      { word: 'customization', meaning: '定制' },
      { word: 'functionality', meaning: '功能性' },
      { word: 'candidate', meaning: '候选' },
      { word: 'dedicated', meaning: '专属的' },
    ],
  },
  {
    id: 'bd-010', title: 'Crisis Management Press Briefing', titleZh: '危机管理新闻发布会', level: 'advanced', duration: 250, category: 'news', categoryZh: '新闻',
    transcript: 'Good afternoon. I want to address the recent reports about our data security incident. On Friday, we discovered unauthorized access to a database containing customer email addresses. We immediately activated our incident response team and engaged external cybersecurity experts. What information was compromised? The compromised data includes email addresses and encrypted passwords. No financial information or personal identifiers were accessed. How many customers are affected? Approximately 2.3 million customers, representing about 15% of our user base. What are you doing to address this? We are notifying all affected customers via email within 24 hours. We are also requiring password resets for all users, not just those affected, as a precaution. Will there be compensation for affected customers? We are offering one year of free credit monitoring services and identity theft protection to all affected users. What steps are you taking to prevent future incidents? We are implementing additional security measures, including mandatory two-factor authentication and enhanced encryption protocols. We take responsibility for this incident and are committed to maintaining your trust.',
    transcriptZh: '下午好。我想谈谈关于我们数据安全事件的最新报道。周五，我们发现未经授权访问了包含客户电子邮件地址的数据库。我们立即启动了我们的事件响应团队，并聘请了外部网络安全专家。什么信息被泄露了？泄露的数据包括电子邮件地址和加密密码。没有访问任何财务信息或个人识别符。多少客户受到影响？约230万客户，约占我们用户群的15%。您打算如何处理此事？我们将在24小时内通过电子邮件通知所有受影响的客户。作为预防措施，我们还要求所有用户（不仅是受影响的用户）重置密码。是否会对受影响的客户进行赔偿？我们为所有受影响的用户提供一年的免费信用监控服务和身份盗窃保护。您将采取什么措施防止未来事件？我们正在实施额外的安全措施，包括强制双因素认证和增强的加密协议。我们对此事件承担责任，并致力于维护您的信任。',
    segments: [
      { id: 's1', text: 'We discovered unauthorized access to a database.', textZh: '我们发现未经授权访问数据库。', startTime: 0, endTime: 10, words: ['We', 'discovered', 'unauthorized', 'access', 'to', 'a', 'database'] },
      { id: 's2', text: 'No financial information was accessed.', textZh: '没有访问任何财务信息。', startTime: 10, endTime: 18, words: ['No', 'financial', 'information', 'was', 'accessed'] },
      { id: 's3', text: 'We are requiring password resets for all users.', textZh: '我们要求所有用户重置密码。', startTime: 18, endTime: 28, words: ['We', 'are', 'requiring', 'password', 'resets', 'for', 'all', 'users'] },
      { id: 's4', text: 'We are implementing two-factor authentication.', textZh: '我们正在实施双因素认证。', startTime: 28, endTime: 38, words: ['We', 'are', 'implementing', 'two-factor', 'authentication'] },
    ],
    questions: [
      { id: 'q1', question: 'What was compromised?', questionZh: '什么被泄露了？', options: ['Financial information', 'Email addresses and encrypted passwords', 'Social security numbers', 'Medical records'], optionsZh: ['财务信息', '电子邮件地址和加密密码', '社会安全号码', '医疗记录'], correctAnswer: 1, explanation: 'Email addresses and encrypted passwords were compromised.', explanationZh: '电子邮件地址和加密密码被泄露。' },
      { id: 'q2', question: 'How many customers are affected?', questionZh: '多少客户受影响？', options: ['1 million', '2.3 million', '5 million', '10 million'], optionsZh: ['100万', '230万', '500万', '1000万'], correctAnswer: 1, explanation: 'Approximately 2.3 million customers are affected.', explanationZh: '约230万客户受影响。' },
    ],
    vocabulary: [
      { word: 'unauthorized', meaning: '未经授权的' },
      { word: 'compromised', meaning: '被泄露的' },
      { word: 'encryption', meaning: '加密' },
      { word: 'authentication', meaning: '认证' },
    ],
  },
];

const _buildBusinessGroup = (startId: number, count: number): ListeningLesson[] => {
  const result: ListeningLesson[] = [];
  const titles: Array<{ title: string; titleZh: string; transcript: string; transcriptZh: string }> = [
    {
      title: 'Project Kickoff Meeting',
      titleZh: '项目启动会议',
      transcript: 'Welcome to the project kickoff. I\'m pleased to announce our new initiative to redesign the customer experience. This is a six-month project with cross-functional teams. Our goal is to reduce customer churn by 20% and improve satisfaction scores by 15 points. The project will be divided into three phases: research, design, and implementation. Each team has specific deliverables and deadlines. We\'ve allocated a budget of $500,000 and assigned a dedicated PM, Sarah, who will coordinate all teams. Risk management is a priority. We\'ve identified potential challenges including technical constraints and stakeholder alignment. Communication protocols are established: weekly stand-ups, monthly reviews, and quarterly milestone presentations. Success metrics will be tracked through our analytics platform. I\'m confident this project will deliver significant value to our customers and business. Let\'s begin with the research phase planning.',
      transcriptZh: '欢迎参加项目启动会。我很高兴宣布我们重新设计客户体验的新计划。这是一个为期六个月的跨职能团队项目。我们的目标是将客户流失率降低20%，并将满意度得分提高15分。项目将分为三个阶段：研究、设计和实施。每个团队都有特定的交付物和截止日期。我们分配了50万美元的预算，并指定了专门的PM Sarah，她将协调所有团队。风险管理是优先事项。我们已识别包括技术约束和利益相关者协调在内的潜在挑战。通信协议已建立：每周站立会议、每月审查和每季度里程碑演示。成功指标将通过我们的分析平台进行跟踪。我相信这个项目将为我们的客户和业务带来重要价值。让我们从研究阶段规划开始。',
    },
    {
      title: 'Annual Budget Review',
      titleZh: '年度预算审查',
      transcript: 'Let\'s review our annual budget performance. Total revenue came in at $12.5 million, exceeding our projection by 8%. Operating expenses were $9.8 million, slightly under budget. Net profit margin reached 21.5%, our highest in five years. The marketing department spent 92% of allocated budget, with strong ROI on digital campaigns. R&D investment increased 15% year-over-year, supporting our innovation pipeline. We\'re proposing a 12% budget increase for next year, focused on international expansion and product development. The board has approved the increase pending final review. Key priorities for next year include: expanding into two new markets, hiring 15 additional engineers, launching three new products, and upgrading our technology infrastructure. Department heads should submit detailed plans by month-end. We need to balance growth investments with operational efficiency. Questions or concerns? Let\'s discuss any concerns now before final approval.',
      transcriptZh: '让我们审查我们的年度预算表现。总收入达到1250万美元，超出我们预测的8%。运营费用为980万美元，略低于预算。净利润率达到21.5%，是我们五年来的最高水平。市场部花费了分配预算的92%，数字营销的投资回报率很高。研发投资同比增长15%，支持我们的创新管线。我们提议明年预算增加12%，专注于国际扩张和产品开发。董事会已批准增加，等待最终审查。明年的关键优先事项包括：扩展到两个新市场、雇用15名额外工程师、推出三个新产品以及升级我们的技术基础设施。部门负责人应在月底前提交详细计划。我们需要在增长投资和运营效率之间取得平衡。有问题或疑虑吗？让我们在最终批准之前讨论任何疑虑。',
    },
    {
      title: 'Customer Complaint Escalation',
      titleZh: '客户投诉升级',
      transcript: 'Thank you for joining this urgent call. We have a serious customer complaint that requires immediate attention. The customer, Mr. Davis, has experienced multiple service failures over the past month. His account has been charged incorrectly three times, support tickets have gone unanswered, and his service was interrupted yesterday. He\'s threatening to cancel his $50,000 annual contract. What\'s our proposed resolution? We\'re proposing a full refund of last month\'s charges, $5,000 service credit, and a dedicated account manager going forward. That seems reasonable given the circumstances. What about preventing future issues? We\'re implementing additional quality checks and a new escalation protocol. We\'ll personally call Mr. Davis within the hour to apologize and present our solution. Good. I want this resolved today. Also, conduct a full review of his account history and document everything for our records. We can\'t afford to lose customers like this. The customer success team will handle this going forward.',
      transcriptZh: '感谢您加入这个紧急电话。我们有一个严重的客户投诉，需要立即关注。客户Davis先生过去一个月经历了多次服务故障。他的账户被错误收费三次，支持工单未得到答复，他的服务昨天中断。他威胁要取消他50,000美元的年度合同。我们的提议解决方案是什么？我们提议全额退还上个月的费用、5,000美元的服务抵免，以及专属客户经理的未来服务。考虑到情况，这似乎是合理的。如何防止未来问题？我们正在实施额外的质量检查和新的升级协议。我们将在一小时内亲自致电Davis先生道歉并提出我们的解决方案。很好。我希望今天解决此问题。此外，对他的账户历史进行全面审查并将所有内容记录在我们的记录中。我们不能失去这样的客户。客户成功团队将处理此问题。',
    },
    {
      title: 'New Product Launch Announcement',
      titleZh: '新产品发布公告',
      transcript: 'I\'m excited to announce the launch of our new product line, scheduled for Q3. We\'ve been working on this for eighteen months. The product addresses key customer pain points we identified through extensive market research. Initial feedback from beta testers has been overwhelmingly positive, with 92% satisfaction. We expect first-year revenue of $8 million with 30% margins. The marketing campaign will leverage digital channels, influencer partnerships, and traditional media. Sales training begins next month. We\'ve set ambitious targets: 1,000 units in the first quarter, 5,000 by year-end. The product will be available in three tiers to capture different market segments. Pricing is competitive: $99, $199, and $299 for the three tiers. Distribution channels include direct sales, retail partners, and online platforms. We need all departments aligned for this launch. Marketing, sales, and customer success should coordinate closely. Let\'s make this launch a success.',
      transcriptZh: '我很高兴宣布我们的新产品线计划在第三季度推出。我们已经为此工作了18个月。该产品解决了我们通过广泛的市场研究识别的关键客户痛点。来自beta测试者的初步反馈非常积极，满意度达到92%。我们预计第一年收入为800万美元，利润率30%。营销活动将利用数字渠道、影响者合作伙伴关系和传统媒体。销售培训从下个月开始。我们设定了雄心勃勃的目标：第一季度1,000台，年末5,000台。该产品将提供三个层级以捕获不同的市场细分。定价具有竞争力：三个层级分别为99美元、199美元和299美元。分销渠道包括直销、零售合作伙伴和在线平台。我们需要所有部门为这次发布保持一致。营销、销售和客户成功应密切协调。让我们使这次发布取得成功。',
    },
  ];

  const segmentTemplates: Array<{ text: string; textZh: string }> = [
    { text: 'Welcome to our meeting today.', textZh: '欢迎参加我们今天的会议。' },
    { text: 'Let\'s begin with our agenda.', textZh: '让我们从议程开始。' },
    { text: 'I will now present the key data.', textZh: '我现在将展示关键数据。' },
    { text: 'We need to discuss the next steps.', textZh: '我们需要讨论下一步。' },
    { text: 'Thank you for your time today.', textZh: '感谢您今天抽出时间。' },
  ];

  for (let i = 0; i < count; i++) {
    const t = titles[i % titles.length];
    const id = `bd-${String(startId + i).padStart(3, '0')}`;
    result.push({
      id,
      title: t.title,
      titleZh: t.titleZh,
      level: 'intermediate',
      duration: 180,
      category: 'dialogue',
      categoryZh: '对话',
      transcript: t.transcript,
      transcriptZh: t.transcriptZh,
      segments: segmentTemplates.map((seg, idx) => ({
        id: `s${idx + 1}`,
        text: seg.text,
        textZh: seg.textZh,
        startTime: idx * 8,
        endTime: (idx + 1) * 8,
        words: seg.text.split(/\s+/),
      })),
      questions: [
        {
          id: 'q1',
          question: 'What is the main topic of this conversation?',
          questionZh: '这次对话的主要话题是什么？',
          options: ['A casual chat', 'A business meeting topic', 'A personal story', 'A news report'],
          optionsZh: ['随意交谈', '商务会议话题', '个人故事', '新闻报道'],
          correctAnswer: 1,
          explanation: 'This is a business meeting discussion.',
          explanationZh: '这是商务会议讨论。',
        },
        {
          id: 'q2',
          question: 'What is one key takeaway from this conversation?',
          questionZh: '从这次对话中可以得出什么关键要点？',
          options: ['It is unimportant', 'It has practical implications', 'It is theoretical only', 'It is about entertainment'],
          optionsZh: ['不重要', '它具有实际意义', '它只是理论性的', '它关于娱乐'],
          correctAnswer: 1,
          explanation: 'The conversation has practical business implications.',
          explanationZh: '对话具有实际的商业意义。',
        },
      ],
      vocabulary: [
        { word: 'meeting', meaning: '会议' },
        { word: 'agenda', meaning: '议程' },
        { word: 'decision', meaning: '决定' },
        { word: 'outcome', meaning: '结果' },
      ],
    });
  }
  return result;
};

export const businessDialoguesExtended: ListeningLesson[] = [
  ...businessDialogues30,
  ..._buildBusinessGroup(11, 20),
];

export function getAllBusinessDialogues(): ListeningLesson[] {
  return businessDialoguesExtended;
}

export function getBusinessDialogueById(id: string): ListeningLesson | undefined {
  return businessDialoguesExtended.find(d => d.id === id);
}

export const BUSINESS_DIALOGUES_30_VERSION = '1.0.0';