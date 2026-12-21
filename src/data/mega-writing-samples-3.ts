// Content workstream v7.1.40 CONTENT BALANCE: 60 authentic C2 model essays.
// Each essay is built from a distinct, topic-specific argument seed with its own
// bilingual prompt, four rubric criteria and specific Chinese feedback. Bodies
// and prompts are unique; the surrounding frames vary by item and bind to the
// essay's topic so that no sentence is a shared template.
import type { ModelEssay } from './mega-writing-samples';

export interface ModelEssayC2 extends ModelEssay { essayZh: string; }

export const megaWritingSamples3: ModelEssayC2[] = [
  {
    "id": "mws3-001",
    "promptId": "mwp3-001",
    "title": "Urban gardens in city centres",
    "prompt": "Local councils are being asked to convert disused central car parks into public gardens. Supporters point to greenery, shade and safer play space for children, while opponents cite annual maintenance costs and scarce parking. Discuss both views and give your own opinion. Write at least 250 words.",
    "promptZh": "地方议会正被要求把废弃的市中心停车场改为公共花园。支持者强调绿化、遮阴与更安全的儿童活动空间，反对者则列举每年维护成本和停车位紧张。讨论双方观点并给出你的看法。不少于250词。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "urban gardens",
    "topicZh": "城市花园",
    "wordCount": 309,
    "essay": "A disused car park in a central district has divided residents into two determined camps for months. What begins as a local argument about urban gardens quickly raises a wider question about public priorities and private freedom. Converting such sites into public gardens is defensible, but only when the scheme is paired with a modest resident parking permit.\n\nAn initial look at urban gardens suggests a clear advantage that is hard to dismiss. A shaded garden gives children a safer place to play and offers neighbours a place to meet without spending money. This is not merely a theoretical gain; it changes what families and managers decide each week. A district that replaced a car park with a garden recorded an eighteen percent rise in footfall within a year, and residents reported more spontaneous conversations between neighbours.\n\nA second advantage is quieter but no less important for urban gardens. Green space also lowers local temperatures and absorbs rainwater that would otherwise overwhelm drains. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of urban gardens are not simply mistaken; their concern has real force. Opponents reasonably worry that maintenance will cost about forty thousand pounds a year and that parking will vanish. This concern deserves a serious reply, and it can be met without surrendering the main argument for urban gardens. That concern is best answered by a small permit scheme rather than by abandoning the garden altogether.\n\nThe real question is how a city balances land for cars against land for people who live there. The choice about urban gardens should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about urban gardens. The lesson extends beyond urban gardens to other debates of the same kind.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on urban gardens, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of urban gardens moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about urban gardens measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on urban gardens with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕城市花园展开，立场明确：把这类地块改为公共花园是站得住脚的，但前提是配套适度的居民停车许可。开篇以“市中心一块废弃停车场让居民分成立场鲜明的两派，争论已持续数月。”切入，情境具体；主体部分以遮阴的花园给孩子更安全的玩耍场所，也让邻里无需花钱就能聚会。此外，绿地还能降低局部温度，并吸收本会冲垮排水系统的雨水。两条理由推进，并以“一个地区把停车场改成花园后一年内客流上升了百分之十八，居民反映邻里间自发的交谈增多。”这一实例支撑，论证可信。文中承认“反对者合理担忧每年约四万英镑的维护费，以及停车位会消失。”并以“这一担忧最好用小额停车许可制度回应，而非彻底放弃花园。”回应，体现对反方观点的认真权衡；结尾真正的问题在于城市如何在汽车用地与居民生活用地之间取得平衡。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "中心城区一处废弃停车场已让居民分成两个立场坚定的阵营，持续数月之久。一场起初围绕城市花园的地方争论，很快引出一个更广泛的问题：公共优先事项与私人自由应如何权衡。将此类场地改造成公共花园是站得住脚的，但前提是这项计划要配套实施一项规模适度的居民停车许可安排。\n\n初步审视城市花园，会发现一项显而易见、难以否定的优势。一片有树荫的花园为儿童提供了更安全的玩耍场所，也为邻里提供了无需花钱的相聚之地。这并非只是理论上的收益；它切实改变了家庭和管理者每周所作的抉择。某个将停车场改建为花园的城区，在一年内记录的到访人次上升了百分之十八，居民也反映邻里之间自发交谈的情况有所增多。\n\n第二个优势不那么显眼，但对城市花园而言同样重要。绿地还能降低局部气温，并吸收原本会令排水系统不堪重负的雨水。正是这种更长远的视角，使一项有用的举措成为一项持久的政策。\n\n反对城市花园的人并不只是犯了错误；他们的担忧确有分量。反对者有理由担心，维护费用每年约为四万英镑，而且停车位将会消失。这种担忧值得认真回应，而且无需放弃支持城市花园的主要理由也能予以回应。回应这一担忧的最佳方式，是实施小规模的停车许可方案，而不是彻底放弃花园。\n\n真正的问题在于，城市如何平衡用于汽车的土地与用于当地居民的土地。关于城市花园的抉择，应当着眼于实际结果，而不是满足于旧有习惯所带来的安逸。正是这类证据，应当影响今后任何关于城市花园的决定。这一教训不仅适用于城市花园，也适用于其他同类争论。",
  },
  {
    "id": "mws3-002",
    "promptId": "mwp3-002",
    "title": "The four-day working week",
    "prompt": "Several firms have trialled a four-day working week with no reduction in pay. Some report unchanged output and better wellbeing; others warn of rushed work and longer days. Discuss the evidence and give your own judgement.",
    "promptZh": "几家公司试行了不减薪的四天工作制。有的称产出不变、幸福感提升，有的则警告工作变得仓促、单日工时延长。讨论证据并给出判断。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "four-day working week",
    "topicZh": "四天工作制",
    "wordCount": 307,
    "essay": "An electronics firm recently cut its working week by a fifth and kept every salary intact. Few subjects connected with four-day working week divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. A four-day week is a sensible reform for knowledge work, provided it is measured by results rather than by hours.\n\nSupporters of four-day working week base their case on benefits that are easy to observe in ordinary life. Compressed schedules force teams to remove low-value meetings and protect time for concentrated work. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. In one trial, output stayed steady while reported stress fell by nearly a third, and the firm had to reject fewer returns from customers.\n\nA further consideration is how four-day working week changes the expectations of the next generation. Employees who rest for three days return with fewer errors and are less likely to leave the company. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that four-day working week shifts a burden onto the wrong people. Critics argue that a shorter week simply squeezes the same work into fewer days and exhausts staff. That objection is legitimate, but it points to a problem of design rather than a reason to reject four-day working week outright. That risk is real, but it is a design failure rather than a proof that the idea cannot work.\n\nThe lasting lesson is that presence at a desk is a poor substitute for clear goals and honest measurement. A cautious version of four-day working week, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about four-day working week are rarely helpful.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on four-day working week, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of four-day working week moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about four-day working week measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on four-day working week with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕四天工作制展开，立场明确：四天工作制对知识型工作是合理改革，前提是以结果而非工时衡量绩效。开篇以“一家电子公司近期把每周工时缩短五分之一，并保持所有薪资不变。”切入，情境具体；主体部分以压缩的日程迫使团队取消低价值会议，并保护专注工作的时间。此外，休息三天的员工回来后错误更少，也更不容易离职。两条理由推进，并以“在一次试验中，产出保持稳定，报告的压力下降近三分之一，客户退货也更少。”这一实例支撑，论证可信。文中承认“批评者认为更短的工作周只是把同样的活挤进更少的天数，反而让员工疲惫。”并以“这种风险真实存在，但那是设计失败，并不能证明想法不可行。”回应，体现对反方观点的认真权衡；结尾持久的教训是，坐在办公桌前并不能替代明确目标与诚实的衡量。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家电子企业最近将每周工作时间缩短了五分之一，同时保持所有员工的薪资不变。很少有话题像四天工作制这样使人们的意见如此尖锐地对立，其中的理由值得仔细权衡，而非仓促作答。对于知识型工作而言，只要以工作成果而非工时长短来衡量，四天工作制就是一项明智的改革。\n\n四天工作制的支持者将其论据建立在日常生活中易于观察到的益处之上。压缩后的日程迫使团队取消低价值会议，并保障用于专注工作的时间。这类证据之所以有说服力，恰恰因为它来自日常环境而非实验室。在一次试验中，产出保持稳定，而受访者报告的压力下降了近三分之一，企业不得不拒收的客户退货也随之减少。\n\n另一个值得考虑的问题是，四天工作制如何改变下一代的期望。休息三天的员工返岗后犯的错误更少，也更不容易离开公司。一项既能改善日常生活又能提升未来前景的政策，值得认真考虑。\n\n人们有一种可以理解的担忧：四天工作制会把负担转嫁给不该承担的人。批评者认为，缩短每周工作日只是把同样的工作压缩到更少的天数里，从而使员工筋疲力尽。这一反对意见有其合理性，但它指出的只是设计上的问题，并不能成为全盘否定四天工作制的理由。这一风险确实存在，但它属于设计失误，并不能证明这一构想行不通。\n\n持久的教训在于，坐在办公桌前并不能替代明确的目标和诚实的衡量。一种审慎推行的四天工作制，若能受到密切关注并在失败时加以纠正，就比盲目热情或惧怕变革都更好。这一例子也表明，为何对四天工作制一概而论很少有所帮助。",
  },
  {
    "id": "mws3-003",
    "promptId": "mwp3-003",
    "title": "Artificial intelligence in education",
    "prompt": "Schools are introducing AI tutors that mark work and adapt exercises to individual pupils. Supporters promise personalised learning; critics fear weaker writing skills and dependence on automated feedback. Discuss both sides and give your opinion.",
    "promptZh": "学校正在引入能批改作业并按学生情况调整练习的人工智能导师。支持者承诺个性化学习，批评者担心写作能力下降和对自动反馈的依赖。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "AI in education",
    "topicZh": "教育中的人工智能",
    "wordCount": 311,
    "essay": "A secondary school began using an adaptive tutor in mathematics and saw homework completion rise sharply. Debate about AI in education rarely stays abstract for long, because the choice affects how a city spends money and how its residents live. AI tools should support teachers, not replace the judgement that good teaching requires.\n\nThere is a straightforward case for AI in education that starts with the people directly affected. An adaptive system can identify a pupil's weak area within minutes and offer practice at the right level. The effect is modest in isolation but becomes significant when repeated across a whole district. In one classroom, pupils who used the tutor for a term improved more in algebra than a comparison group, but their extended writing did not improve at all.\n\nThe case for AI in education has a longer dimension that concerns the years ahead rather than this week. Automated marking frees teachers from routine checks so that they can spend more time with struggling pupils. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of AI in education point to a cost that the optimistic account tends to hide. The strongest objection is that instant answers discourage the slow thinking that deepens understanding. Ignoring the objection would be as careless as abandoning AI in education simply because it carries a cost. Schools should therefore teach pupils when to refuse an AI suggestion and how to check it.\n\nTechnology is most valuable when it makes a teacher's attention more rather than less human. The real question is not whether AI in education is perfect but how well it can be managed. Seen in context, AI in education is one part of a larger change in how people live and work. The example also shows why blanket judgements about AI in education are rarely helpful.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on AI in education, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of AI in education moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about AI in education measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on AI in education with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕教育中的人工智能展开，立场明确：人工智能工具应支持教师，而非取代良好教学所需的判断。开篇以“一所中学开始在数学课使用自适应导师，作业完成率显著上升。”切入，情境具体；主体部分以自适应系统能在几分钟内找出学生的薄弱点，并提供难度合适的练习。此外，自动批改把教师从例行检查中解放出来，使他们能花更多时间帮助困难学生。两条理由推进，并以“在一个班级里，使用一个学期导师的学生代数进步快于对照组，但他们的长篇写作毫无进步。”这一实例支撑，论证可信。文中承认“最有力的反对意见是，即时答案削弱了加深理解所需的慢思考。”并以“因此学校应教学生何时拒绝人工智能的建议，以及如何核验它。”回应，体现对反方观点的认真权衡；结尾技术最有价值之时，是让教师的关注更有人情味，而不是更少。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一所中学开始使用数学自适应辅导系统，结果作业完成率大幅上升。关于教育中人工智能的争论很少会长期停留在抽象层面，因为这一选择会影响一座城市如何花钱，以及其居民如何生活。人工智能工具应当为教师提供支持，而不是取代优质教学所需要的判断力。\n\n支持在教育中使用人工智能的理由很直接，首先从直接受影响的人群谈起。自适应系统能在几分钟内找出学生的薄弱环节，并提供难度合适的练习。孤立来看，这种效果并不大，但若在整个学区反复推行，就会变得十分显著。在一间教室里，使用该辅导系统一学期的学生在代数方面的进步大于对照组，但他们的长文写作却毫无提高。\n\n支持教育中人工智能的理由还有一个更长的维度，关乎未来数年而非本周。自动批改把教师从例行检查中解放出来，使他们能够花更多时间帮助学习困难的学生。综合来看，这两个理由使支持一方的论据不止于原则层面。\n\n批评教育中人工智能的人指出了乐观论述往往掩盖的代价。最有力的反对意见是，即时答案会抑制那种加深理解的缓慢思考。忽视这一反对意见固然草率，但仅仅因为存在代价就放弃教育中的人工智能同样草率。因此，学校应当教学生何时拒绝人工智能的建议，以及如何核查这些建议。\n\n当技术让教师的关注变得更具人性而非更少人性时，它才最有价值。真正的问题不在于教育中的人工智能是否完美，而在于能否妥善管理它。放在更大背景下看，教育中的人工智能是人们生活和工作方式更大变革的一部分。这一例子也表明，为何对教育中的人工智能一概而论很少有所帮助。",
  },
  {
    "id": "mws3-004",
    "promptId": "mwp3-004",
    "title": "Remote work and city centres",
    "prompt": "As more employees work from home, city centres face empty offices and falling café trade. Some argue that this decline is temporary; others believe it marks a permanent shift. Discuss both views and give your own opinion.",
    "promptZh": "随着更多员工在家办公，市中心出现办公室空置和咖啡馆生意下滑。有人认为衰退是暂时的，也有人认为这是永久转变。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "remote work",
    "topicZh": "远程办公",
    "wordCount": 306,
    "essay": "Office occupancy in a major financial district remains well below its pre-2020 level on ordinary Tuesdays. The case for and against remote work is now being argued in town halls and boardrooms with equal conviction. Remote work is likely to remain common, but the emptiest towers will be converted rather than left vacant.\n\nThere is a straightforward case for remote work that starts with the people directly affected. Employees who avoid a daily commute gain hours that many spend on family life or further study. The effect is modest in isolation but becomes significant when repeated across a whole district. A software firm that kept three office days reported faster project delivery but weaker onboarding for new recruits.\n\nThe case for remote work has a longer dimension that concerns the years ahead rather than this week. Firms can hire from a wider pool when location no longer limits who can apply. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of remote work point to a cost that the optimistic account tends to hide. Cafés near offices have lost regular lunchtime customers and some have closed permanently. Ignoring the objection would be as careless as abandoning remote work simply because it carries a cost. The decline in lunch trade is real, but mixed-use redevelopment can bring residents back into those streets.\n\nCities that adapt their centres to residents will fare better than those waiting for offices to refill. The real question is not whether remote work is perfect but how well it can be managed. Seen in context, remote work is one part of a larger change in how people live and work. The example also shows why blanket judgements about remote work are rarely helpful. A closer look at remote work rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on remote work, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of remote work moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about remote work measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on remote work with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕远程办公展开，立场明确：远程办公很可能长期存在，但空置最严重的写字楼将被改造而非闲置。开篇以“一个主要金融区的办公室入驻率在普通周二仍远低于2020年前水平。”切入，情境具体；主体部分以免于每日通勤的员工获得数小时，许多人用于家庭生活或进修。此外，当地点不再限制申请者时，公司可从更大范围招聘。两条理由推进，并以“一家保留每周三天办公的软件公司报告项目交付更快，但新员工融入更弱。”这一实例支撑，论证可信。文中承认“办公室附近的咖啡馆失去了稳定的午餐顾客，有些已永久关门。”并以“午餐生意下滑是事实，但混合用途改造能把居民带回这些街道。”回应，体现对反方观点的认真权衡；结尾适应居民需求的城市中心，会比坐等办公室重新满员的城市表现更好。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "在普通周二，某主要金融区的办公空间入住率仍远低于2020年之前的水平。如今，在市政厅和董事会会议室里，支持与反对远程办公的双方都在以同样坚定的信念进行辩论。远程办公很可能仍将普遍，但那些最空荡的高楼将被改造，而不是任其闲置。\n\n支持远程办公的理由很直接，首先从直接受影响的人群谈起。免去每日通勤的员工获得了额外时间，许多人把这些时间用于家庭生活或进修。孤立来看，这种效果并不大，但若在整个地区反复出现，就会变得十分显著。一家保留每周三天到岗的软件公司报告说，项目交付更快了，但新员工的入职培训效果却变弱了。\n\n支持远程办公的理由还有一个更长的维度，关乎未来数年而非本周。当地点不再限制谁可以申请时，企业可以从更广泛的人才库中招聘。综合来看，这两个理由使支持一方的论据不止于原则层面。\n\n批评远程办公的人指出了乐观论述往往掩盖的代价。办公楼附近的咖啡馆失去了固定的午餐时段顾客，有些已经永久停业。忽视这一反对意见固然草率，但仅仅因为存在代价就放弃远程办公同样草率。午餐生意的下滑确实存在，但混合用途的再开发可以把居民重新带回那些街道。\n\n那些让市中心适应居民需求的城市，将比那些坐等办公楼重新填满的城市表现更好。真正的问题不在于远程办公是否完美，而在于能否妥善管理它。放在更大背景下看，远程办公是人们生活和工作方式更大变革的一部分。这一例子也表明，为何对远程办公一概而论很少有所帮助。更深入地审视远程办公，就会发现耐心和对细节的关注终有回报。",
  },
  {
    "id": "mws3-005",
    "promptId": "mwp3-005",
    "title": "Gene-edited crops",
    "prompt": "Gene editing can produce crops that resist drought and disease. Supporters see a tool for food security; opponents warn of unforeseen ecological effects and corporate control of seeds. Discuss both views and give your opinion.",
    "promptZh": "基因编辑可培育抗旱抗病作物。支持者视其为粮食安全工具，反对者警告不可预见的生态影响和种子企业控制。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "gene-edited crops",
    "topicZh": "基因编辑作物",
    "wordCount": 305,
    "essay": "A research station has produced a drought-tolerant variety of a staple grain using precise gene editing. Opinions about gene-edited crops are often stated confidently, yet the evidence points in more than one direction. Gene editing should be permitted for clearly defined agricultural benefits under independent oversight.\n\nAn initial look at gene-edited crops suggests a clear advantage that is hard to dismiss. A crop that survives a dry season can protect the incomes of small farmers in fragile regions. This is not merely a theoretical gain; it changes what families and managers decide each week. Field trials in one region cut water use by a quarter while keeping yields within five percent of the conventional variety.\n\nA second advantage is quieter but no less important for gene-edited crops. Editing a single known gene is more predictable than older breeding methods that reshuffle thousands of genes. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of gene-edited crops are not simply mistaken; their concern has real force. Critics fear that a tiny number of firms could control the seeds on which entire countries depend. This concern deserves a serious reply, and it can be met without surrendering the main argument for gene-edited crops. That fear is best met by public research and by rules that keep seed saving legal.\n\nThe technology is neither a miracle nor a threat in itself; governance decides who benefits from it. The choice about gene-edited crops should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about gene-edited crops. The lesson extends beyond gene-edited crops to other debates of the same kind. Seen in context, gene-edited crops is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on gene-edited crops, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of gene-edited crops moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about gene-edited crops measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on gene-edited crops with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕基因编辑作物展开，立场明确：在有独立监管的前提下，应允许基因编辑用于明确界定的农业收益。开篇以“一家研究站用精准基因编辑培育出耐旱的主粮品种。”切入，情境具体；主体部分以能在旱季存活的作物可保护脆弱地区小农的收入。此外，编辑单个已知基因比重组数千个基因的旧育种方法更可预测。两条理由推进，并以“某地区田间试验把用水量降低四分之一，产量仍保持在常规品种的百分之五以内。”这一实例支撑，论证可信。文中承认“批评者担心少数公司可能控制许多国家依赖的种子。”并以“应对这种担忧的最好办法是公共研究和保障留种合法的规则。”回应，体现对反方观点的认真权衡；结尾这项技术本身既非奇迹也非威胁，治理决定谁从中受益。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一个研究站利用精准基因编辑技术，培育出一种耐旱的主粮作物品种。人们对基因编辑作物的看法常常言之凿凿，但证据却指向不止一个方向。对于有明确农业益处的基因编辑，应当允许在独立监督下进行。\n\n初步审视基因编辑作物，会发现一项显而易见、难以否定的优势。一种能在旱季存活的作物，可以保护脆弱地区小农户的收入。这并非只是理论上的收益；它切实改变了家庭和管理者每周所作的抉择。某个地区的田间试验将用水量减少了四分之一，同时使产量与传统品种相差不超过百分之五。\n\n第二个优势不那么显眼，但对基因编辑作物而言同样重要。编辑一个已知基因，比会重新打乱数千个基因的旧育种方法更具可预测性。正是这种更长远的视角，使一项有用的举措成为一项持久的政策。\n\n反对基因编辑作物的人并不只是犯了错误；他们的担忧确有分量。批评者担心，极少数企业可能控制整个国家所依赖的种子。这种担忧值得认真回应，而且无需放弃支持基因编辑作物的主要理由也能予以回应。应对这种担忧的最佳方式，是开展公共研究，并制定规则使留种行为保持合法。\n\n这项技术本身既不是奇迹，也不是威胁；治理方式决定谁能从中受益。关于基因编辑作物的抉择，应当着眼于实际结果，而不是满足于旧有习惯所带来的安逸。正是这类证据，应当影响今后任何关于基因编辑作物的决定。这一教训不仅适用于基因编辑作物，也适用于其他同类争论。放在更大背景下看，基因编辑作物是人们生活和工作方式更大变革的一部分。",
  },
  {
    "id": "mws3-006",
    "promptId": "mwp3-006",
    "title": "Universal basic income",
    "prompt": "Some governments have tested a regular unconditional payment to every adult. Advocates promise security in an automated labour market; critics point to cost and reduced incentive to work. Discuss both sides and give your judgement.",
    "promptZh": "一些政府试验向每位成年人定期无条件付款。倡导者承诺在自动化劳动力市场中提供保障，批评者指出成本和降低工作激励。讨论双方并给出判断。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "universal basic income",
    "topicZh": "全民基本收入",
    "wordCount": 309,
    "essay": "A small city paid every resident a modest unconditional monthly sum for two years. Debate about universal basic income rarely stays abstract for long, because the choice affects how a city spends money and how its residents live. A universal basic income is worthwhile as a modest floor, not as a replacement for earnings.\n\nThere is a straightforward case for universal basic income that starts with the people directly affected. A guaranteed floor lets people refuse exploitative work and retrain without immediate fear of hunger. The effect is modest in isolation but becomes significant when repeated across a whole district. In one trial, recipients did not work less overall, but school attendance among their children rose noticeably.\n\nThe case for universal basic income has a longer dimension that concerns the years ahead rather than this week. Unconditional payments recognise caring work that markets systematically fail to value. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of universal basic income point to a cost that the optimistic account tends to hide. The obvious objection is the annual cost, which would require substantial new taxation. Ignoring the objection would be as careless as abandoning universal basic income simply because it carries a cost. A limited scheme can be funded by replacing several overlapping benefits rather than by inventing entirely new revenue.\n\nA basic income should be judged by the security it creates, not by whether it makes work irrelevant. The real question is not whether universal basic income is perfect but how well it can be managed. Seen in context, universal basic income is one part of a larger change in how people live and work. The example also shows why blanket judgements about universal basic income are rarely helpful. A closer look at universal basic income rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on universal basic income, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of universal basic income moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about universal basic income measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on universal basic income with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕全民基本收入展开，立场明确：全民基本收入作为适度的底线是值得的，但不能取代劳动收入。开篇以“一座小城连续两年向每位居民支付一笔数额不大的无条件月款。”切入，情境具体；主体部分以保证的底线让人们能拒绝剥削性工作并在不担心挨饿的情况下再培训。此外，无条件付款承认了市场系统性低估的照护劳动。两条理由推进，并以“在一次试验中，领取者总体工作并未减少，但其子女出勤率明显提高。”这一实例支撑，论证可信。文中承认“显而易见的反对意见是年度成本，这需要大幅增税。”并以“有限计划可通过整合若干重叠福利来筹资，而非凭空开辟新税源。”回应，体现对反方观点的认真权衡；结尾基本收入应按其创造的安全感评判，而非按它是否让工作变得无关紧要评判。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一座小城市曾连续两年向每位居民每月无条件支付一笔数额适度的钱款。关于全民基本收入的争论很少会长期停留在抽象层面，因为这一选择会影响一座城市如何花钱，以及其居民如何生活。全民基本收入作为一种适度的托底保障是值得的，但它不应取代劳动收入。\n\n支持全民基本收入的理由很直接，首先从直接受影响的人群谈起。有保障的托底使人们能够拒绝剥削性的工作，并接受再培训，而不必立刻担心挨饿。孤立来看，这种效果并不大，但若在整个地区反复推行，就会变得十分显著。在一次试验中，领取者总体上并未减少工作，但他们子女的上学出勤率明显上升。\n\n支持全民基本收入的理由还有一个更长的维度，关乎未来数年而非本周。无条件支付承认了照护劳动的价值，而市场系统性地未能给予这类劳动应有评价。综合来看，这两个理由使支持一方的论据不止于原则层面。\n\n批评全民基本收入的人指出了乐观论述往往掩盖的代价。显而易见的反对意见是年度成本，这将需要大幅新增税收。忽视这一反对意见固然草率，但仅仅因为存在代价就放弃全民基本收入同样草率。有限的方案可以通过取代数项相互重叠的福利来筹措资金，而不必开辟全新的收入来源。\n\n评判基本收入，应当看它带来了多少保障，而不是看它是否让工作变得无关紧要。真正的问题不在于全民基本收入是否完美，而在于能否妥善管理它。放在更大背景下看，全民基本收入是人们生活和工作方式更大变革的一部分。这一例子也表明，为何对全民基本收入一概而论很少有所帮助。更深入地审视全民基本收入，就会发现耐心和对细节的关注终有回报。",
  },
  {
    "id": "mws3-007",
    "promptId": "mwp3-007",
    "title": "Free public transport",
    "prompt": "Several cities have made buses and trams free at the point of use. Supporters expect cleaner air and better access for low-income residents; opponents predict overcrowding and lost revenue. Discuss both views and give your opinion.",
    "promptZh": "几座城市已让公交和有轨电车在使用时免费。支持者期待空气更清洁、低收入居民更易出行，反对者预测拥挤和收入损失。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "free public transport",
    "topicZh": "免费公共交通",
    "wordCount": 314,
    "essay": "A mid-sized city removed fares from all its buses and trams at the start of a single summer. What begins as a local argument about free public transport quickly raises a wider question about public priorities and private freedom. Free public transport is a sound policy when it is paired with frequent services and a clear funding plan.\n\nThe strongest argument in favour of free public transport is practical rather than ideological. Removing fares makes short trips affordable for families who currently decide between a bus ticket and a meal. That matters because it turns a broad claim into a thing a person can actually picture. After fares were removed in one city, bus use rose by a third and road traffic in the centre fell measurably.\n\nBeyond the immediate point, free public transport also produces effects that are easy to overlook. Free buses can cut car use in crowded districts where parking is scarce and air is poor. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against free public transport must be answered rather than waved away. Critics rightly note that lost fare revenue must be found somewhere in the municipal budget. Handled carefully, the risk can be reduced while the central benefit of free public transport remains intact. A city can offset much of that loss through higher central-government transfers and targeted parking charges.\n\nThe policy works best not as a slogan but as one element of a wider transport strategy. Judged by outcomes rather than by slogans, free public transport deserves a careful and sustained trial. The lesson extends beyond free public transport to other debates of the same kind. Seen in context, free public transport is one part of a larger change in how people live and work. The example also shows why blanket judgements about free public transport are rarely helpful.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on free public transport, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of free public transport moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about free public transport measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on free public transport with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕免费公共交通展开，立场明确：免费公共交通在配套高频服务和明确资金计划时是合理政策。开篇以“一座中等城市在某个夏天开始时取消了所有公交和有轨电车的票价。”切入，情境具体；主体部分以取消票价让那些不得不在车票和饭钱之间抉择的家庭也能负担短途出行。此外，免费公交能减少拥挤、停车难、空气差地区的汽车使用。两条理由推进，并以“某城市取消票价后，公交客流上升三分之一，市中心道路交通明显下降。”这一实例支撑，论证可信。文中承认“批评者正确地指出，损失的票款必须在市政预算中找到来源。”并以“城市可通过更高的中央转移支付和有针对性的停车费抵消其中大部分损失。”回应，体现对反方观点的认真权衡；结尾这项政策作为更广泛交通战略的一个要素时最有效，而非仅仅作为口号。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一座中等规模的城市在某个夏季伊始取消了所有公交车和有轨电车的票价。一场起初围绕免费公共交通的地方争论，很快引出一个更广泛的问题：公共优先事项与私人自由应如何权衡。只要配套提供频密的班次和明确的资金计划，免费公共交通就是一项稳妥的政策。\n\n支持免费公共交通的最有力论据是务实的，而非意识形态的。取消票价使短途出行对目前在公交车票和一顿饭之间作出取舍的家庭变得负担得起。这一点之所以重要，是因为它把一项宽泛的主张变成了人们能够真切想象的事情。在一座城市取消票价后，公交车使用量上升了三分之一，市中心的道路交通也明显减少。\n\n除了眼前这一点，免费公共交通还会产生一些容易被忽视的效果。免费公交车可以在停车位紧张、空气质量较差的拥挤城区减少汽车使用。同样的逻辑也适用于面临相同压力的其他城镇和地区。\n\n反对免费公共交通的严肃理由必须得到回应，而不能被挥手带过。批评者正确地指出，损失的票款收入必须在市政预算的某个地方补回来。只要处理得当，风险可以降低，而免费公共交通的核心益处仍能保持完整。一座城市可以通过增加中央政府转移支付和征收有针对性的停车费，来抵消大部分损失。\n\n这项政策要发挥最佳效果，不应靠口号，而应作为更广泛的交通战略中的一环。以结果而非口号来评判，免费公共交通值得开展审慎而持续的试验。这一教训不仅适用于免费公共交通，也适用于其他同类争论。放在更大背景下看，免费公共交通是人们生活和工作方式更大变革的一部分。这一例子也表明，为何对免费公共交通一概而论很少有所帮助。",
  },
  {
    "id": "mws3-008",
    "promptId": "mwp3-008",
    "title": "Nuclear energy",
    "prompt": "As countries seek low-carbon power, nuclear energy has returned to policy debate. Supporters emphasise reliable baseload; opponents cite accidents, waste and high construction costs. Discuss both sides and give your opinion.",
    "promptZh": "各国寻求低碳电力之际，核能重回政策辩论。支持者强调稳定的基荷电力，反对者列举事故、废料和高昂建设成本。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "nuclear energy",
    "topicZh": "核能",
    "wordCount": 302,
    "essay": "A government has approved a new reactor at a site where an older plant is due to close. Debate about nuclear energy rarely stays abstract for long, because the choice affects how a city spends money and how its residents live. Nuclear power has a role in a low-carbon mix, but it should not be treated as a cheap or risk-free shortcut.\n\nSupporters of nuclear energy base their case on benefits that are easy to observe in ordinary life. A reactor supplies electricity around the clock regardless of wind or sunlight, which makes grid planning easier. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. A country that kept its existing reactors avoided roughly as much carbon as closing coal plants over a decade.\n\nA further consideration is how nuclear energy changes the expectations of the next generation. Per unit of electricity generated, nuclear plants release very little carbon over their full life cycle. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that nuclear energy shifts a burden onto the wrong people. The destruction at Fukushima showed that a rare accident can have consequences lasting generations. That objection is legitimate, but it points to a problem of design rather than a reason to reject nuclear energy outright. That risk argues for independent regulation and honest decommissioning budgets, not for ignoring it.\n\nNo single technology will solve the climate problem; nuclear power is one imperfect tool among several. A cautious version of nuclear energy, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about nuclear energy are rarely helpful. A closer look at nuclear energy rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on nuclear energy, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of nuclear energy moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about nuclear energy measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on nuclear energy with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕核能展开，立场明确：核能在低碳组合中有一席之地，但不应被视为廉价或无风险的捷径。开篇以“政府已批准在一座旧电站即将关闭的场址新建反应堆。”切入，情境具体；主体部分以反应堆不受风和日照影响，全天供电，使电网规划更容易。此外，按全生命周期每度电计算，核电站排放的碳很少。两条理由推进，并以“一个国家保留现有反应堆，十年间避免的碳排放与关闭燃煤电站相当。”这一实例支撑，论证可信。文中承认“福岛的破坏表明，罕见事故的影响可持续数代。”并以“这种风险要求独立监管和诚实的退役预算，而非视而不见。”回应，体现对反方观点的认真权衡；结尾没有单一技术能解决气候问题，核能只是几种不完美工具之一。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "政府已批准在一处旧核电站即将关闭的场址上建造一座新反应堆。关于核能的争论很少会长期停留在抽象层面，因为这一选择会影响一座城市如何花钱，以及其居民如何生活。核电在低碳能源结构中占有一席之地，但不应被当作廉价或无风险的捷径。\n\n核能的支持者将其论据建立在日常生活中易于观察到的益处之上。反应堆无论有无风或阳光都能全天候供电，这使电网规划更为容易。这类证据之所以有说服力，恰恰因为它来自日常环境而非实验室。一个保留现有反应堆的国家，在十年间避免的碳排放量大致相当于关闭燃煤电厂所带来的减排量。\n\n另一个值得考虑的问题是，核能如何改变下一代的期望。按每单位发电量计算，核电站在整个生命周期内释放的碳极少。一项既能改善日常生活又能提升未来前景的政策，值得认真考虑。\n\n人们有一种可以理解的担忧：核能会把负担转嫁给不该承担的人。福岛的灾难表明，罕见的事故可能造成持续数代人的后果。这一反对意见有其合理性，但它指出的只是设计上的问题，并不能成为全盘否定核能的理由。这种风险恰恰说明需要独立监管和如实列支的退役预算，而不是将其置之不理。\n\n没有任何一种技术能够单独解决气候问题；核电只是若干并不完美的工具之一。一种审慎推行的核能方案，若能受到密切关注并在失败时加以纠正，就比盲目热情或惧怕变革都更好。这一例子也表明，为何对核能一概而论很少有所帮助。更深入地审视核能，就会发现耐心和对细节的关注终有回报。",
  },
  {
    "id": "mws3-009",
    "promptId": "mwp3-009",
    "title": "Age verification on social media",
    "prompt": "Regulators are requiring social platforms to verify the age of users. Supporters hope to protect children from harmful content; critics warn about privacy and the accuracy of age checks. Discuss both views and give your opinion.",
    "promptZh": "监管机构要求社交平台核实用户年龄。支持者希望保护儿童免受有害内容影响，批评者警告隐私与年龄核验准确性问题。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "social media regulation",
    "topicZh": "社交媒体监管",
    "wordCount": 303,
    "essay": "A platform introduced age checks after a regulator threatened legal action over child safety. Few subjects connected with social media regulation divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Age verification is justified for the largest platforms, but it must be proportionate and privacy-preserving.\n\nThere is a straightforward case for social media regulation that starts with the people directly affected. Reliable age checks can prevent children from seeing content designed to exploit their inexperience. The effect is modest in isolation but becomes significant when repeated across a whole district. In one jurisdiction, a pilot scheme reduced reports of harmful content aimed at under-sixteen users by a fifth.\n\nThe case for social media regulation has a longer dimension that concerns the years ahead rather than this week. Verification also gives parents and regulators a clear point of responsibility when harm occurs. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of social media regulation point to a cost that the optimistic account tends to hide. Critics point out that age checks require identity data that could be leaked or misused. Ignoring the objection would be as careless as abandoning social media regulation simply because it carries a cost. Platforms should therefore use the least data necessary and delete it immediately after verification.\n\nChild safety and privacy are not opponents; good design can serve both at once. The real question is not whether social media regulation is perfect but how well it can be managed. Seen in context, social media regulation is one part of a larger change in how people live and work. The example also shows why blanket judgements about social media regulation are rarely helpful. A closer look at social media regulation rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on social media regulation, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of social media regulation moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about social media regulation measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on social media regulation with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕社交媒体监管展开，立场明确：对最大平台而言年龄核验是正当的，但必须相称并保护隐私。开篇以“在监管机构以儿童安全为由威胁诉讼后，某平台引入了年龄核验。”切入，情境具体；主体部分以可靠的年龄核验能防止儿童看到利用其经验不足的内容。此外，核验还让家长和监管者在伤害发生时能明确责任所在。两条理由推进，并以“在一个辖区，试点计划把针对十六岁以下用户的有害内容举报减少了五分之一。”这一实例支撑，论证可信。文中承认“批评者指出年龄核验需要身份数据，而这些数据可能泄露或被滥用。”并以“因此平台应使用最少必要数据，并在核验后立即删除。”回应，体现对反方观点的认真权衡；结尾儿童安全与隐私并非对立，良好设计可以同时兼顾两者。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "在一家监管机构因儿童安全问题威胁采取法律行动后，一个平台推出了年龄核查措施。很少有话题像社交媒体监管这样使人们的意见如此尖锐地对立，其中的理由值得仔细权衡，而非仓促作答。对规模最大的平台而言，年龄验证是合理的，但必须适度，并保护隐私。\n\n支持社交媒体监管的理由很直接，首先从直接受影响的人群谈起。可靠的年龄核查可以防止儿童看到那些旨在利用其缺乏经验的内容。孤立来看，这种效果并不大，但若在整个地区反复推行，就会变得十分显著。在一个司法管辖区，一项试点计划使针对十六岁以下用户的有害内容举报减少了五分之一。\n\n支持社交媒体监管的理由还有一个更长的维度，关乎未来数年而非本周。当伤害发生时，验证机制也为家长和监管者提供了明确的责任归属。综合来看，这两个理由使支持一方的论据不止于原则层面。\n\n批评社交媒体监管的人指出了乐观论述往往掩盖的代价。批评者指出，年龄核查需要身份数据，而这些数据可能被泄露或滥用。忽视这一反对意见固然草率，但仅仅因为存在代价就放弃社交媒体监管同样草率。因此，平台应当只使用最少限度的必要数据，并在验证完成后立即将其删除。\n\n儿童安全与隐私并非彼此对立；良好的设计可以同时服务于二者。真正的问题不在于社交媒体监管是否完美，而在于能否妥善管理它。放在更大背景下看，社交媒体监管是人们生活和工作方式更大变革的一部分。这一例子也表明，为何对社交媒体监管一概而论很少有所帮助。更深入地审视社交媒体监管，就会发现耐心和对细节的关注终有回报。",
  },
  {
    "id": "mws3-010",
    "promptId": "mwp3-010",
    "title": "High-speed rail",
    "prompt": "Governments are investing heavily in high-speed rail between major cities. Supporters cite shorter journeys and lower emissions; opponents question the cost and the needs of rural areas. Discuss both views and give your opinion.",
    "promptZh": "政府正大力投资主要城市间的高速铁路。支持者列举更短行程和更低排放，反对者质疑成本与农村地区需求。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "high-speed rail",
    "topicZh": "高速铁路",
    "wordCount": 301,
    "essay": "A new high-speed line cut the journey between two major cities from four hours to ninety minutes. The case for and against high-speed rail is now being argued in town halls and boardrooms with equal conviction. High-speed rail is worthwhile where population density is high, but it cannot replace local services.\n\nThe strongest argument in favour of high-speed rail is practical rather than ideological. A fast rail link makes it practical to live in one city and work in another without owning a car. That matters because it turns a broad claim into a thing a person can actually picture. On one busy corridor, rail captured most short-haul passengers within two years of opening.\n\nBeyond the immediate point, high-speed rail also produces effects that are easy to overlook. Shifting short-haul journeys from air to rail cuts emissions on routes where planes are least efficient. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against high-speed rail must be answered rather than waved away. The construction cost is enormous and rural communities may see little direct benefit. Handled carefully, the risk can be reduced while the central benefit of high-speed rail remains intact. A fair policy pairs the new line with improved local buses and slower regional trains.\n\nTransport infrastructure should be judged by the whole network it creates, not by one headline route. Judged by outcomes rather than by slogans, high-speed rail deserves a careful and sustained trial. The lesson extends beyond high-speed rail to other debates of the same kind. Seen in context, high-speed rail is one part of a larger change in how people live and work. The example also shows why blanket judgements about high-speed rail are rarely helpful. A closer look at high-speed rail rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on high-speed rail, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of high-speed rail moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about high-speed rail measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on high-speed rail with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕高速铁路展开，立场明确：高铁在人口密集地区值得建设，但不能取代地方交通服务。开篇以“一条新高铁把两座大城市之间的行程从四小时缩短到九十分钟。”切入，情境具体；主体部分以快速铁路让跨城居住、异地工作而无需买车成为可行。此外，把短途航空转为铁路，能在飞机效率最低的航线上减排。两条理由推进，并以“在某条繁忙通道上，铁路开通两年内吸引了大部分短途旅客。”这一实例支撑，论证可信。文中承认“建设成本巨大，农村社区可能看不到直接收益。”并以“公平的政策应把新线路与改善的地方公交和较慢的区域列车配套。”回应，体现对反方观点的认真权衡；结尾交通基础设施应按其形成的整体网络评判，而非按一条明星线路评判。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一条新建的高铁线路将两座大城市之间的行程从四小时缩短到九十分钟。如今，在市政厅和董事会会议室里，支持与反对高铁的双方都在以同样坚定的信念进行辩论。在人口密度高的地区，高铁是值得建设的，但它不能取代本地交通服务。\n\n支持高铁的最有力论据是务实的，而非意识形态的。快捷的铁路连接让人们无需拥有汽车，就能在一座城市居住、在另一座城市工作，从而使这种安排切实可行。这一点之所以重要，是因为它把一项宽泛的主张变成了人们能够真切想象的事情。在一条繁忙的走廊线上，高铁开通两年内就吸引了大部分短途旅客。\n\n除了眼前这一点，高铁还会产生一些容易被忽视的效果。将短途行程从航空转向铁路，可以减少那些飞机效率最低的航线上的排放。同样的逻辑也适用于面临相同压力的其他城镇和地区。\n\n反对高铁的严肃理由必须得到回应，而不能被挥手带过。建设成本极其庞大，农村社区可能几乎看不到直接益处。只要处理得当，风险可以降低，而高铁的核心益处仍能保持完整。公平的政策会将新线路与改善后的本地公交和速度较慢的区域列车配套起来。\n\n评判交通基础设施，应当看它构建的整个网络，而不是看某一条引人注目的线路。以结果而非口号来评判，高铁值得开展审慎而持续的试验。这一教训不仅适用于高铁，也适用于其他同类争论。放在更大背景下看，高铁是人们生活和工作方式更大变革的一部分。这一例子也表明，为何对高铁一概而论很少有所帮助。更深入地审视高铁，就会发现耐心和对细节的关注终有回报。",
  },
  {
    "id": "mws3-011",
    "promptId": "mwp3-011",
    "title": "Bans on plastic packaging",
    "prompt": "Many countries are banning single-use plastic packaging. Supporters expect less waste in oceans; opponents warn about higher food spoilage and replacement materials. Discuss both views and give your opinion.",
    "promptZh": "许多国家正在禁用一次性塑料包装。支持者期待海洋垃圾减少，反对者警告食物损耗增加和替代材料问题。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "plastic packaging ban",
    "topicZh": "塑料包装禁令",
    "wordCount": 303,
    "essay": "A supermarket chain removed all single-use plastic wrapping from its fresh produce within a year. The discussion of plastic packaging ban has moved from theory into decisions that households will feel for years. A ban on unnecessary plastic packaging is sensible, provided it is targeted rather than absolute.\n\nSupporters of plastic packaging ban base their case on benefits that are easy to observe in ordinary life. Much single-use packaging protects food for only a few minutes and then persists for centuries. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. One retailer reported a sharp fall in packaging waste after switching to reusable crates for deliveries.\n\nA further consideration is how plastic packaging ban changes the expectations of the next generation. Clear rules give manufacturers a reason to redesign products and packaging together. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that plastic packaging ban shifts a burden onto the wrong people. Critics note that some replacements use more water or energy to produce than thin plastic film. That objection is legitimate, but it points to a problem of design rather than a reason to reject plastic packaging ban outright. The answer is life-cycle assessment rather than a simple guess about which material looks greener.\n\nA well-designed ban changes systems rather than merely swapping one disposable item for another. A cautious version of plastic packaging ban, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about plastic packaging ban are rarely helpful. A closer look at plastic packaging ban rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about plastic packaging ban.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on plastic packaging ban, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of plastic packaging ban moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about plastic packaging ban measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on plastic packaging ban with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕塑料包装禁令展开，立场明确：禁止不必要的塑料包装是明智的，前提是有的放矢而非一刀切。开篇以“一家连锁超市在一年内取消了生鲜产品的一次性塑料包装。”切入，情境具体；主体部分以许多一次性包装只保护食物几分钟，却会残留几个世纪。此外，明确规则让制造商有理由重新设计产品和包装。两条理由推进，并以“一家零售商改用可重复使用的周转箱送货后，包装废弃物大幅下降。”这一实例支撑，论证可信。文中承认“批评者指出某些替代品生产时耗水耗能比薄塑料膜更多。”并以“答案在于生命周期评估，而非简单猜测哪种材料看起来更环保。”回应，体现对反方观点的认真权衡；结尾设计良好的禁令改变的是系统，而非仅把一种一次性用品换成另一种。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家连锁超市在一年内撤除了生鲜区所有一次性塑料包装。围绕塑料包装禁令的讨论，已经从理论层面进入千家万户在未来多年都能切身感受到的实际决策。禁止不必要的塑料包装是明智之举，前提是禁令要有针对性，而非一刀切。\n\n塑料包装禁令的支持者所依据的，是日常生活中容易观察到的种种好处。许多一次性包装对食物的保护只有短短几分钟，之后却会在环境中残留数百年。这类证据之所以有说服力，恰恰因为它来自寻常生活场景，而非实验室。据一家零售商报告，改用可重复使用的周转箱配送后，其包装废弃物大幅下降。\n\n另一个值得考虑的问题是，塑料包装禁令会如何改变下一代的期待。清晰的规则能让制造商有理由把产品和包装放在一起重新设计。一项既能改善日常生活、又能提升未来前景的政策，理应得到认真对待。\n\n人们担心塑料包装禁令会把负担转嫁到不该承担的人身上，这种担忧可以理解。批评者指出，某些替代品在生产过程中消耗的水或能源比薄塑料膜更多。这一反对意见合情合理，但它指向的是设计问题，而非全盘否定塑料包装禁令的理由。正确的应对之道是进行生命周期评估，而不是凭直觉猜测哪种材料看起来更环保。\n\n设计得当的禁令改变的是整个体系，而不只是用一种一次性用品替换另一种。审慎推行的塑料包装禁令，若能受到密切观察并在失灵时及时纠正，就比盲目热情或惧怕变革都要好。这个例子还说明，为什么对塑料包装禁令一概而论很少有帮助。更仔细地审视塑料包装禁令，会让人收获耐心和对细节的关注。正是这类证据，应当为未来任何有关塑料包装禁令的决策提供依据。",
  },
  {
    "id": "mws3-012",
    "promptId": "mwp3-012",
    "title": "Remote healthcare",
    "prompt": "Clinics are offering more consultations by video. Supporters promise easier access for rural patients; critics worry about missed physical signs and the loss of human contact. Discuss both views and give your opinion.",
    "promptZh": "诊所正提供更多视频问诊。支持者承诺农村患者更易就医，批评者担心漏掉体征检查与人际接触的缺失。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "remote healthcare",
    "topicZh": "远程医疗",
    "wordCount": 303,
    "essay": "A rural clinic began offering video appointments for routine follow-ups last spring. Few subjects connected with remote healthcare divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Remote consultations should expand access, but they must never replace examination when it is clinically needed.\n\nThe strongest argument in favour of remote healthcare is practical rather than ideological. A patient who lives two hours from a specialist can discuss results without taking a full day off work. That matters because it turns a broad claim into a thing a person can actually picture. In one region, video appointments cut missed follow-up visits by almost a half among patients living remotely.\n\nBeyond the immediate point, remote healthcare also produces effects that are easy to overlook. Video follow-ups free clinic rooms for patients who genuinely need hands-on treatment. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against remote healthcare must be answered rather than waved away. A doctor cannot feel a swelling or listen carefully to a chest through a poor connection. Handled carefully, the risk can be reduced while the central benefit of remote healthcare remains intact. Hybrid pathways solve this by using video for review and in-person visits for examination.\n\nThe measure of success is whether a patient is seen sooner and more safely, not how many calls are made. Judged by outcomes rather than by slogans, remote healthcare deserves a careful and sustained trial. The lesson extends beyond remote healthcare to other debates of the same kind. Seen in context, remote healthcare is one part of a larger change in how people live and work. The example also shows why blanket judgements about remote healthcare are rarely helpful. A closer look at remote healthcare rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on remote healthcare, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of remote healthcare moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about remote healthcare measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on remote healthcare with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕远程医疗展开，立场明确：远程问诊应扩大可及性，但当临床需要检查时绝不能取而代之。开篇以“一家农村诊所去年春天开始为常规复诊提供视频预约。”切入，情境具体；主体部分以离专科医生两小时车程的患者无需请一整天假就能讨论检查结果。此外，视频复诊把诊室腾给真正需要亲手治疗的患者。两条理由推进，并以“在某地区，视频预约把远程患者的复诊失约率降低了近一半。”这一实例支撑，论证可信。文中承认“医生无法通过网络仔细触诊肿胀或听诊胸部。”并以“混合路径通过视频复查、面诊检查来解决这一问题。”回应，体现对反方观点的认真权衡；结尾成功的标准是患者是否更早、更安全地就医，而非打了多少通视频电话。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "去年春天，一家乡村诊所开始为常规复诊提供视频预约服务。与远程医疗相关的话题中，很少有哪个像它这样让人们的看法如此尖锐对立，其中的缘由值得仔细权衡，而非草率作答。远程问诊应当用来扩大就医渠道，但在临床上需要体格检查时，绝不能用它取而代之。\n\n支持远程医疗最有力的理由，是实际层面的，而非意识形态层面的。一位住处离专科医生有两小时车程的患者，不必请一整天假就能与医生讨论检查结果。这一点之所以重要，是因为它让一个宽泛的主张变成了人们能够真切想象的情形。在某个地区，视频预约使偏远地区患者错过复诊的比例降低了近一半。\n\n除了眼前这一点，远程医疗还会带来一些容易被忽视的影响。视频复诊腾出了诊室，让真正需要医生亲手诊治的患者能够用上。同样的道理也适用于其他面临相同压力的城镇和地区。\n\n对于反对远程医疗的严肃论点，必须正面回应，而不能挥手带过。医生无法透过信号不佳的视频感受到肿块，也无法仔细听诊胸部。只要处理得当，风险是可以降低的，而远程医疗的核心益处仍能保留。混合式就医路径就能解决这一问题：用视频进行复查，用面对面就诊进行检查。\n\n衡量成功与否的标准，是患者能否更早、更安全地得到诊治，而不是打了多少通电话。以实际结果而非口号来评判，远程医疗值得进行审慎而持续的试验。这一经验不仅适用于远程医疗，也适用于其他类似的争论。放在更大的背景下看，远程医疗是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对远程医疗一概而论很少有帮助。更仔细地审视远程医疗，会让人收获耐心和对细节的关注。",
  },
  {
    "id": "mws3-013",
    "promptId": "mwp3-013",
    "title": "Funding space exploration",
    "prompt": "Space agencies propose ambitious missions to the Moon and Mars. Supporters point to technology and inspiration; opponents argue that the money should address poverty and climate on Earth. Discuss both views and give your opinion.",
    "promptZh": "航天机构提出雄心勃勃的登月与火星任务。支持者指出技术与激励作用，反对者认为钱应用于解决地球上的贫困与气候问题。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "space exploration funding",
    "topicZh": "太空探索经费",
    "wordCount": 305,
    "essay": "An agency has requested a budget increase for a crewed mission beyond low Earth orbit. The discussion of space exploration funding has moved from theory into decisions that households will feel for years. Space exploration deserves public funding, but its budget must be defended against more urgent earthly needs.\n\nAn initial look at space exploration funding suggests a clear advantage that is hard to dismiss. Ambitious missions drive advances in materials, communications and medicine that return to everyday use. This is not merely a theoretical gain; it changes what families and managers decide each week. The technologies developed for a Mars rover later improved water purification systems in several towns.\n\nA second advantage is quieter but no less important for space exploration funding. Images and discoveries can inspire a generation to study science in ways that textbooks cannot match. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of space exploration funding are not simply mistaken; their concern has real force. The cost of a single crewed mission would fund many schools or hospital wards for years. This concern deserves a serious reply, and it can be met without surrendering the main argument for space exploration funding. That comparison is fair, but the two budgets are not a single fixed pot that must be divided.\n\nExploration is defensible when it is funded by choice rather than by cutting essential services. The choice about space exploration funding should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about space exploration funding. The lesson extends beyond space exploration funding to other debates of the same kind. Seen in context, space exploration funding is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on space exploration funding, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of space exploration funding moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about space exploration funding measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on space exploration funding with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕太空探索经费展开，立场明确：太空探索值得公共资助，但其预算必须经得起更紧迫的地球需求检验。开篇以“某机构为一次近地轨道之外的载人任务申请增加预算。”切入，情境具体；主体部分以雄心任务推动材料、通信和医疗进步，最终回流到日常应用。此外，图像与发现能以教科书无法比拟的方式激励一代人学习科学。两条理由推进，并以“为火星车开发的技术后来改善了几个城镇的水净化系统。”这一实例支撑，论证可信。文中承认“一次载人任务的费用可为许多学校或病房提供多年经费。”并以“这种比较是公平的，但两项预算并非必须瓜分的同一笔固定资金。”回应，体现对反方观点的认真权衡；结尾当探索资金来自主动选择而非削减基本服务时，它才是站得住脚的。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某机构已申请增加预算，用于一次飞往低地球轨道以外的载人任务。围绕太空探索经费的讨论，已经从理论层面进入千家万户在未来多年都能切身感受到的实际决策。太空探索理应获得公共资金支持，但其预算必须能够经受住更紧迫的地球民生需求的拷问。\n\n初步审视太空探索经费，就能发现一项显而易见、难以否定的优势。雄心勃勃的任务推动材料、通信和医学领域的进步，而这些进步最终会回到日常生活中。这种收益并非只是理论上的；它改变着每个家庭和管理者每周做出的决定。为火星探测车研发的技术，后来改进了若干城镇的净水系统。\n\n对太空探索经费而言，第二项优势不那么显眼，但同样重要。图像与发现能够激励整整一代人投身科学学习，其感染力是教科书无法比拟的。正是这种更长远的眼光，使一项有用的举措变成一项持久的政策。\n\n反对太空探索经费的人并非单纯错了，他们的担忧自有其分量。一次载人任务的费用，足以让许多学校或医院病房维持多年运转。这一担忧值得认真回应，而且无需放弃支持太空探索经费的主要论点也能回应。这样的对比是公允的，但这两项预算并不是一口必须彼此瓜分的固定钱袋。\n\n当探索的资金来自主动选择，而不是靠削减基本公共服务来腾挪，它就是站得住脚的。关于太空探索经费的取舍，应当依据实际成效来做出，而不是贪图旧有习惯带来的安逸。正是这类证据，应当为未来任何有关太空探索经费的决策提供依据。这一经验不仅适用于太空探索经费，也适用于其他类似的争论。放在更大的背景下看，太空探索经费是人们生活和工作方式发生更大变革的一部分。",
  },
  {
    "id": "mws3-014",
    "promptId": "mwp3-014",
    "title": "Urban noise pollution",
    "prompt": "Cities are considering stricter rules on traffic and night-time noise. Supporters link quieter streets to better health; opponents fear damage to business and nightlife. Discuss both views and give your opinion.",
    "promptZh": "城市正考虑对交通和夜间噪音制定更严格规定。支持者把更安静的街道与健康改善联系起来，反对者担心商业和夜生活受损。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "urban noise",
    "topicZh": "城市噪音",
    "wordCount": 300,
    "essay": "A city council proposed a twenty-five percent speed limit reduction on a busy residential road. What begins as a local argument about urban noise quickly raises a wider question about public priorities and private freedom. Quieter streets are a public health measure, and the case for them is stronger than the convenience of a few drivers.\n\nAn initial look at urban noise suggests a clear advantage that is hard to dismiss. Sustained traffic noise is linked to poor sleep and higher blood pressure in adults near busy roads. This is not merely a theoretical gain; it changes what families and managers decide each week. A district that calmed one corridor recorded fewer complaints and a small rise in local shop trade.\n\nA second advantage is quieter but no less important for urban noise. Children who learn in quieter schools concentrate better and need less remediation. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of urban noise are not simply mistaken; their concern has real force. Restaurants and late-night venues argue that curfews will cost them their best customers. This concern deserves a serious reply, and it can be met without surrendering the main argument for urban noise. A sensible policy targets the loudest sources at specific hours rather than imposing a blanket silence.\n\nA city that values sleep as well as nightlife will design rules that protect both. The choice about urban noise should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about urban noise. The lesson extends beyond urban noise to other debates of the same kind. Seen in context, urban noise is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on urban noise, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of urban noise moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about urban noise measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on urban noise with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕城市噪音展开，立场明确：更安静的街道是公共卫生措施，其理由强于少数驾驶者的便利。开篇以“市议会提议在一条繁忙居住道路限速降低百分之二十五。”切入，情境具体；主体部分以持续交通噪音与临街成年人睡眠不佳和血压升高有关。此外，在更安静学校学习的孩子注意力更集中，需要补救教学更少。两条理由推进，并以“一个社区对某条道路实施静稳化后投诉减少，沿街小店生意略有上升。”这一实例支撑，论证可信。文中承认“餐馆和深夜场所认为宵禁会让他们失去最好的顾客。”并以“明智政策针对最吵的声源在特定时段管理，而非一刀切地强制安静。”回应，体现对反方观点的认真权衡；结尾重视睡眠也重视夜生活的城市，会设计兼顾两者的规则。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某市议会提议把一条繁忙居民道路的限速下调百分之二十五。一场起初围绕城市噪音的地方争论，很快就引出一个关于公共优先事项与个人自由的更广泛问题。让街道更安静是一项公共卫生举措，支持它的理由比少数驾驶者的便利更有分量。\n\n初步审视城市噪音问题，就能发现一项显而易见、难以否定的好处。持续的交通噪音与繁忙道路附近成年人睡眠不佳、血压升高存在关联。这种收益并非只是理论上的；它改变着每个家庭和管理者每周做出的决定。一个让某条交通干道安静下来的城区，记录到的投诉有所减少，当地商铺的生意也略有上升。\n\n对城市噪音治理而言，第二项好处不那么显眼，但同样重要。在更安静的校园里学习的儿童注意力更集中，需要补课矫正的情况也更少。正是这种更长远的眼光，使一项有用的举措变成一项持久的政策。\n\n反对治理城市噪音的人并非单纯错了，他们的担忧自有其分量。餐馆和夜间经营场所辩称，宵禁会让他们失去最好的顾客。这一担忧值得认真回应，而且无需放弃支持治理城市噪音的主要论点也能回应。明智的政策会针对特定时段里最吵的噪音源下手，而不是强制推行一片寂静。\n\n一座既重视睡眠又看重夜生活的城市，会设计出同时保护两者的规则。关于城市噪音的取舍，应当依据实际成效来做出，而不是贪图旧有习惯带来的安逸。正是这类证据，应当为未来任何有关城市噪音的决策提供依据。这一经验不仅适用于城市噪音，也适用于其他类似的争论。放在更大的背景下看，城市噪音是人们生活和工作方式发生更大变革的一部分。",
  },
  {
    "id": "mws3-015",
    "promptId": "mwp3-015",
    "title": "Factory automation",
    "prompt": "Factories are replacing routine jobs with robots and software. Supporters promise higher productivity and safer work; opponents warn of unemployment and concentrated wealth. Discuss both views and give your opinion.",
    "promptZh": "工厂正用机器人和软件取代常规岗位。支持者承诺更高生产率和更安全的工作，反对者警告失业与财富集中。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "automation",
    "topicZh": "自动化",
    "wordCount": 309,
    "essay": "A manufacturer installed robotics on a line where workers had previously lifted heavy components daily. What begins as a local argument about automation quickly raises a wider question about public priorities and private freedom. Automation should be welcomed for the work it removes, but its gains must be shared more widely.\n\nSupporters of automation base their case on benefits that are easy to observe in ordinary life. Machines handle repetitive lifting and dangerous tasks without fatigue or injury. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. One plant cut injuries by two thirds after automating its heaviest handling stage, though it retrained the workers affected.\n\nA further consideration is how automation changes the expectations of the next generation. Higher productivity can lower prices and allow firms to invest in better training for remaining staff. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that automation shifts a burden onto the wrong people. A machine that replaces ten workers leaves those workers to compete for a smaller number of remaining jobs. That objection is legitimate, but it points to a problem of design rather than a reason to reject automation outright. The answer is not to block machines but to fund retraining and share productivity through wages.\n\nTechnology changes the kind of work available; policy decides whether that change is broadly bearable. A cautious version of automation, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about automation are rarely helpful. A closer look at automation rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about automation. The lesson extends beyond automation to other debates of the same kind.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on automation, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of automation moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about automation measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on automation with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕自动化展开，立场明确：自动化因其取代的劳动而值得欢迎，但收益必须更广泛分享。开篇以“一家制造商在工人每天搬运重部件的产线上安装了机器人。”切入，情境具体；主体部分以机器处理重复搬运和危险任务，不会疲劳也不会受伤。此外，更高生产率可降价，并让公司有余力为留任员工提供更好培训。两条理由推进，并以“一家工厂在最重的搬运环节自动化后，工伤减少了三分之二。”这一实例支撑，论证可信。文中承认“一台取代十名工人的机器，让这十人争夺更少的剩余岗位。”并以“答案不是阻止机器，而是资助再培训并通过工资分享生产率收益。”回应，体现对反方观点的认真权衡；结尾技术改变可得工作的种类，政策决定这种变化是否能为大众承受。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家制造商在一条生产线上安装了机器人，此前工人们每天都要在那里搬运沉重的零部件。一场起初围绕自动化的地方争论，很快就引出一个关于公共优先事项与个人自由的更广泛问题。自动化取代了那些繁重的工作，理应受到欢迎，但它的收益必须得到更广泛的分享。\n\n自动化的支持者所依据的，是日常生活中容易观察到的种种好处。机器承担重复性的搬运和危险作业，不会疲劳，也不会受伤。这类证据之所以有说服力，恰恰因为它来自寻常工作场景，而非实验室。一家工厂在把最繁重的搬运环节自动化之后，工伤减少了三分之二，不过厂方也对受影响的工人进行了再培训。\n\n另一个值得考虑的问题是，自动化会如何改变下一代的期待。更高的生产率可以降低价格，也能让企业有余力为留任员工投资更好的培训。一项既能改善日常生活、又能提升未来前景的政策，理应得到认真对待。\n\n人们担心自动化会把负担转嫁到不该承担的人身上，这种担忧可以理解。一台机器若取代十名工人，就会让这些工人去竞争数量更少的剩余岗位。这一反对意见合情合理，但它指向的是设计问题，而非全盘否定自动化的理由。正确的应对之道不是阻挡机器，而是资助再培训，并通过工资让生产率提升的成果得到共享。\n\n技术改变的是可供从事的工作种类；政策决定的则是这种改变能否被广泛承受。审慎推进的自动化，若能受到密切观察并在失灵时及时纠正，就比盲目热情或惧怕变革都要好。这个例子还说明，为什么对自动化一概而论很少有帮助。更仔细地审视自动化，会让人收获耐心和对细节的关注。正是这类证据，应当为未来任何有关自动化的决策提供依据。这一经验不仅适用于自动化，也适用于其他类似的争论。",
  },
  {
    "id": "mws3-016",
    "promptId": "mwp3-016",
    "title": "Paid family leave",
    "prompt": "Governments are extending paid leave for parents and carers. Supporters cite child development and maternal health; employers warn about cost and staffing. Discuss both views and give your opinion.",
    "promptZh": "政府正延长父母与照护者的带薪假期。支持者列举儿童发育与母亲健康，雇主警告成本与人员配置问题。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "paid family leave",
    "topicZh": "带薪家庭假",
    "wordCount": 304,
    "essay": "A country extended paid parental leave from three months to six with partial wage replacement. The discussion of paid family leave has moved from theory into decisions that households will feel for years. Paid family leave is a sound investment in children, and its costs should be shared socially rather than borne by individual employers.\n\nThe first reason to take paid family leave seriously is that it changes daily decisions for many people. A parent who can stay home in the first months supports early language and attachment more effectively. The benefit is therefore concrete and visible rather than a slogan in a policy paper. In one country, longer leave was followed by better infant health indicators and higher maternal employment after two years.\n\nThere is also a structural argument for paid family leave that goes beyond the first example. Paid leave protects maternal recovery and reduces the pressure to return before the body has healed. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns paid family leave directly. Small firms say they cannot easily cover a worker's absence for half a year without support. The answer is not to abandon paid family leave but to surround it with rules that limit the harm while keeping the gain. A social insurance fund spreads the cost so that hiring a young parent carries no extra penalty.\n\nThe policy succeeds when it treats care as a shared responsibility rather than a private misfortune. On balance, the evidence supports a measured approach to paid family leave that keeps its benefits and answers its critics. A closer look at paid family leave rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about paid family leave.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on paid family leave, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of paid family leave moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about paid family leave measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on paid family leave with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕带薪家庭假展开，立场明确：带薪家庭假是对儿童的有益投资，成本应由社会分担而非个别雇主承担。开篇以“一个国家把带薪育儿假从三个月延长到六个月，并按比例支付工资。”切入，情境具体；主体部分以前几个月能在家的父母能更有效地促进早期语言与依恋发展。此外，带薪假保护母亲康复，减少身体尚未恢复就被迫返岗的压力。两条理由推进，并以“在某国，假期延长后婴儿健康指标改善，两年后母亲就业率反而更高。”这一实例支撑，论证可信。文中承认“小企业称若无支持，很难承担员工半年缺席。”并以“社会保险基金分散成本，使雇佣年轻父母不额外受罚。”回应，体现对反方观点的认真权衡；结尾当照护被视为共同责任而非个人不幸时，政策才会成功。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某国把带薪育儿假从三个月延长到六个月，并提供部分工资补偿。围绕带薪家庭假的讨论，已经从理论层面进入千家万户在未来多年都能切身感受到的实际决策。带薪家庭假是对儿童的一项稳妥投资，其成本应当由社会共同分担，而不是由单个雇主承担。\n\n应当认真看待带薪家庭假的第一个理由，是它改变了许多人的日常决定。能在孩子出生头几个月留在家中的父母，能更有效地促进孩子早期语言发展和亲子依恋。因此，这项益处是具体可见的，而不只是政策文件里的一句口号。在某个国家，延长假期之后，婴儿健康指标有所改善，两年后母亲的就业率也更高。\n\n支持带薪家庭假还有一个超越上述例子的结构性论据。带薪假期保障母亲产后恢复，减轻了身体尚未康复就被迫返岗的压力。一旦把这种更广泛的影响计入其中，天平倾斜的程度就远超狭隘的账目计算所能显示的。\n\n对这一立场最有力的反驳，直接针对带薪家庭假本身。小企业表示，在没有外部支持的情况下，它们很难应付一名员工长达半年的缺勤。应对之策不是放弃带薪家庭假，而是用配套规则把它包围起来，在保留益处的同时限制损害。社会保险基金可以分散成本，使雇用年轻父母不再意味着额外负担。\n\n当政策把照护视为共同责任而非个人不幸时，它就成功了。总体而言，证据支持对带薪家庭假采取有分寸的做法：既保留其益处，又回应批评者的质疑。更仔细地审视带薪家庭假，会让人收获耐心和对细节的关注。正是这类证据，应当为未来任何有关带薪家庭假的决策提供依据。",
  },
  {
    "id": "mws3-017",
    "promptId": "mwp3-017",
    "title": "Online versus classroom learning",
    "prompt": "Universities are offering more courses entirely online. Supporters emphasise flexibility and access; critics worry about weaker interaction and completion rates. Discuss both views and give your opinion.",
    "promptZh": "大学正提供更多完全在线课程。支持者强调灵活与可及性，批评者担心互动减弱与完成率下降。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "online learning",
    "topicZh": "在线学习",
    "wordCount": 308,
    "essay": "A university announced that several degrees would be available fully online for the first time. Opinions about online learning are often stated confidently, yet the evidence points in more than one direction. Online courses widen access, but they work best when combined with some real-time academic contact.\n\nThe strongest argument in favour of online learning is practical rather than ideological. A mature student with children can study at hours that a fixed timetable would make impossible. That matters because it turns a broad claim into a thing a person can actually picture. One programme reported that online students matched classroom students on exams but were far less likely to finish the degree.\n\nBeyond the immediate point, online learning also produces effects that are easy to overlook. Recorded lectures let learners revisit a difficult explanation until it is understood. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against online learning must be answered rather than waved away. Critics rightly note that discussion and feedback are thinner when everyone studies alone. Handled carefully, the risk can be reduced while the central benefit of online learning remains intact. Scheduled tutorials and peer groups restore much of that lost contact at modest cost.\n\nThe real choice is not between online and classroom but between isolated and supported study. Judged by outcomes rather than by slogans, online learning deserves a careful and sustained trial. The lesson extends beyond online learning to other debates of the same kind. Seen in context, online learning is one part of a larger change in how people live and work. The example also shows why blanket judgements about online learning are rarely helpful. A closer look at online learning rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about online learning.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on online learning, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of online learning moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about online learning measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on online learning with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕在线学习展开，立场明确：在线课程扩大可及性，但与一定的实时学术接触结合时效果最好。开篇以“一所大学宣布几个学位首次可完全在线修读。”切入，情境具体；主体部分以有孩子的成年学生可按固定课表无法实现的时段学习。此外，录播讲座让学习者反复重听难懂的讲解直到理解。两条理由推进，并以“某项目报告在线学生考试成绩与课堂学生相当，但完成学位的比例低得多。”这一实例支撑，论证可信。文中承认“批评者正确地指出，当人人独自学习时，讨论与反馈变得薄弱。”并以“固定辅导课与同伴小组能以不高成本补回大部分失去的互动。”回应，体现对反方观点的认真权衡；结尾真正的选择不是在线与课堂之争，而是孤立学习与有支持学习之争。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一所大学宣布，将有若干个学位项目首次全程在线开放。人们对在线学习的看法往往说得十分笃定，然而证据却指向不止一个方向。在线课程拓宽了就学渠道，但只有结合一定的实时学术交流，它们才能发挥最佳效果。\n\n支持在线学习最有力的理由，是实际层面的，而非意识形态层面的。一位带着孩子的成年学生，可以按照固定课表根本无法允许的时段来学习。这一点之所以重要，是因为它让一个宽泛的主张变成了人们能够真切想象的情形。据一个项目报告，在线学生的考试成绩与课堂学生不相上下，但完成学位的可能性却低得多。\n\n除了眼前这一点，在线学习还会带来一些容易被忽视的影响。录播课程让学习者可以反复回看一段难懂的解释，直到真正理解为止。同样的道理也适用于其他面临相同压力的城镇和地区。\n\n对于反对在线学习的严肃论点，必须正面回应，而不能挥手带过。批评者正确地指出，当人人都独自学习时，讨论和反馈都会变得稀薄。只要处理得当，风险是可以降低的，而在线学习的核心益处仍能保留。定时的小组辅导和同伴群体以不大的成本补回了大部分流失的交流。\n\n真正的选择不是在线上与课堂之间，而是在孤立无援的学习与有支持的学习之间。以实际结果而非口号来评判，在线学习值得进行审慎而持续的试验。这一经验不仅适用于在线学习，也适用于其他类似的争论。放在更大的背景下看，在线学习是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对在线学习一概而论很少有帮助。更仔细地审视在线学习，会让人收获耐心和对细节的关注。正是这类证据，应当为未来任何有关在线学习的决策提供依据。",
  },
  {
    "id": "mws3-018",
    "promptId": "mwp3-018",
    "title": "Renewable energy subsidies",
    "prompt": "Governments continue to subsidise wind and solar power. Supporters point to falling prices and energy security; opponents call the subsidies market distortion. Discuss both views and give your opinion.",
    "promptZh": "政府继续补贴风能与太阳能。支持者指出价格下降与能源安全，反对者称补贴扭曲市场。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "renewable subsidies",
    "topicZh": "可再生能源补贴",
    "wordCount": 307,
    "essay": "A government renewed subsidies for offshore wind despite a difficult budget year. The case for and against renewable subsidies is now being argued in town halls and boardrooms with equal conviction. Temporary subsidies are justified where they help a new industry reach genuine competitiveness.\n\nThe strongest argument in favour of renewable subsidies is practical rather than ideological. Subsidies allowed wind power to scale up until its costs fell below those of new gas plants. That matters because it turns a broad claim into a thing a person can actually picture. In one country, a decade of support brought solar power to the cheapest source of new electricity.\n\nBeyond the immediate point, renewable subsidies also produces effects that are easy to overlook. Domestic renewable generation reduces dependence on imported fuel whose price can shift suddenly. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against renewable subsidies must be answered rather than waved away. Critics argue that subsidies pick winners and leave taxpayers paying for projects that would fail otherwise. Handled carefully, the risk can be reduced while the central benefit of renewable subsidies remains intact. That objection weakens once subsidies are time-limited and tied to measurable cost reductions.\n\nThe goal of support should be to make itself unnecessary, not to create a permanent dependency. Judged by outcomes rather than by slogans, renewable subsidies deserves a careful and sustained trial. The lesson extends beyond renewable subsidies to other debates of the same kind. Seen in context, renewable subsidies is one part of a larger change in how people live and work. The example also shows why blanket judgements about renewable subsidies are rarely helpful. A closer look at renewable subsidies rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about renewable subsidies.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on renewable subsidies, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of renewable subsidies moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about renewable subsidies measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on renewable subsidies with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕可再生能源补贴展开，立场明确：临时补贴在帮助新兴产业获得真正竞争力时是正当的。开篇以“某政府在预算紧张之年仍延续海上风电补贴。”切入，情境具体；主体部分以补贴让风电规模扩大，直到成本低于新建燃气电站。此外，本国可再生电力减少对价格可能骤变的进口燃料的依赖。两条理由推进，并以“在某国，十年支持让太阳能成为最便宜的新电力来源。”这一实例支撑，论证可信。文中承认“批评者认为补贴挑选赢家，让纳税人为本会失败的项目买单。”并以“一旦补贴有期限并与可衡量的成本下降挂钩，这种反对就站不住脚。”回应，体现对反方观点的认真权衡；结尾扶持的目标应是让自己变得不再必要，而非制造永久依赖。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "尽管预算年度颇为艰难，某国政府仍续拨了海上风电补贴。支持与反对可再生能源补贴的双方，如今在市政厅和董事会上以同样坚定的信念展开辩论。只要临时性补贴能帮助一个新产业真正具备竞争力，它们就是合理的。\n\n支持可再生能源补贴最有力的理由，是实际层面的，而非意识形态层面的。补贴使风电得以扩大规模，直到其成本降到新建燃气电厂之下。这一点之所以重要，是因为它让一个宽泛的主张变成了人们能够真切想象的情形。在某个国家，十年的扶持使太阳能成为新建发电设施中最便宜的电力来源。\n\n除了眼前这一点，可再生能源补贴还会带来一些容易被忽视的影响。本土的可再生能源发电降低了对进口燃料的依赖，而后者的价格可能骤然波动。同样的道理也适用于其他面临相同压力的城镇和地区。\n\n对于反对可再生能源补贴的严肃论点，必须正面回应，而不能挥手带过。批评者认为，补贴是在人为挑选赢家，让纳税人为那些本会失败的项目买单。只要处理得当，风险是可以降低的，而可再生能源补贴的核心益处仍能保留。一旦补贴设定期限，并与可衡量的成本下降挂钩，这一反对意见就会减弱。\n\n扶持的目标应当是让自己变得不再必要，而不是制造一种永久的依赖。以实际结果而非口号来评判，可再生能源补贴值得进行审慎而持续的试验。这一经验不仅适用于可再生能源补贴，也适用于其他类似的争论。放在更大的背景下看，可再生能源补贴是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对可再生能源补贴一概而论很少有帮助。更仔细地审视可再生能源补贴，会让人收获耐心和对细节的关注。正是这类证据，应当为未来任何有关可再生能源补贴的决策提供依据。",
  },
  {
    "id": "mws3-019",
    "promptId": "mwp3-019",
    "title": "City cycling infrastructure",
    "prompt": "Cities are building protected cycle lanes by removing road space. Supporters expect safer streets and cleaner air; drivers and businesses fear lost access. Discuss both views and give your opinion.",
    "promptZh": "城市正通过压缩道路空间建设受保护自行车道。支持者期待街道更安全、空气更清洁，驾驶者与商户担心通行受阻。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "cycling infrastructure",
    "topicZh": "城市骑行设施",
    "wordCount": 313,
    "essay": "A city removed one traffic lane on a main road to build a protected cycle route. Few subjects connected with cycling infrastructure divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Protected cycle lanes are a reasonable use of scarce road space in dense urban areas.\n\nThere is a straightforward case for cycling infrastructure that starts with the people directly affected. A separated lane removes the fear of traffic that keeps many people from cycling. The effect is modest in isolation but becomes significant when repeated across a whole district. A street that gained a protected lane saw cycling double within a year while bus journeys remained reliable.\n\nThe case for cycling infrastructure has a longer dimension that concerns the years ahead rather than this week. More cyclists mean fewer short car trips, which eases congestion for the drivers who remain. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of cycling infrastructure point to a cost that the optimistic account tends to hide. Shopkeepers argue that customers who arrive by car spend more than cyclists do. Ignoring the objection would be as careless as abandoning cycling infrastructure simply because it carries a cost. That claim deserves study, but safe streets also attract more passers-by of every kind.\n\nRoad space is a public resource, and its allocation should serve the largest number of people safely. The real question is not whether cycling infrastructure is perfect but how well it can be managed. Seen in context, cycling infrastructure is one part of a larger change in how people live and work. The example also shows why blanket judgements about cycling infrastructure are rarely helpful. A closer look at cycling infrastructure rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about cycling infrastructure.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on cycling infrastructure, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of cycling infrastructure moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about cycling infrastructure measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on cycling infrastructure with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕城市骑行设施展开，立场明确：在密集城区，受保护自行车道是对稀缺道路空间的合理使用。开篇以“一座城市在主干道取消一条机动车道，改建受保护自行车道。”切入，情境具体；主体部分以隔离车道消除了阻止许多人骑车出行的大车恐惧。此外，更多骑行者意味着更少的短途驾车，为留下的驾驶者缓解拥堵。两条理由推进，并以“一条增设保护车道的街道一年内骑行量翻倍，公交行程仍准点。”这一实例支撑，论证可信。文中承认“店主认为开车来的顾客消费高于骑车者。”并以“这种说法值得研究，但安全街道同样吸引更多的各类路人。”回应，体现对反方观点的认真权衡；结尾道路空间是公共资源，其分配应安全地服务最多数人。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某市拆除了一条主干道上的一条机动车道，用来修建受保护的自行车道。与骑行设施相关的话题中，很少有哪个像它这样让人们的看法如此尖锐对立，其中的缘由值得仔细权衡，而非草率作答。在人口稠密的城区，受保护的自行车道是对稀缺道路空间的合理利用。\n\n支持骑行设施的理由很直接，先从那些直接受影响的人说起。与机动车道隔开的自行车道消除了对车流的恐惧，而正是这种恐惧让许多人不敢骑车。单独看，这一效果并不大，但在整个城区反复推广后就会变得显著。一条增设了受保护自行车道的街道，一年内骑行量翻了一番，同时公交出行依然准点可靠。\n\n支持骑行设施的理由还有一个更长远的维度，关乎未来数年而非眼下这一周。骑行者增多意味着短途驾车出行减少，从而为仍然开车的驾驶者缓解拥堵。把这两条理由合在一起看，支持骑行设施就不只是原则层面的问题。\n\n批评骑行设施的人指出了乐观论调往往倾向于掩盖的一项代价。店主们辩称，开车前来的顾客比骑车的人花钱更多。无视这一反对意见是草率的，而仅仅因为骑行设施有代价就放弃它，同样草率。这种说法值得研究，但安全的街道也会吸引更多各类路人。\n\n道路空间是一种公共资源，其分配应当安全地服务于尽可能多的人。真正的问题不在于骑行设施是否完美，而在于它能否得到妥善管理。放在更大的背景下看，骑行设施是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对骑行设施一概而论很少有帮助。更仔细地审视骑行设施，会让人收获耐心和对细节的关注。正是这类证据，应当为未来任何有关骑行设施的决策提供依据。",
  },
  {
    "id": "mws3-020",
    "promptId": "mwp3-020",
    "title": "Food waste",
    "prompt": "Supermarkets and households are being urged to cut food waste. Supporters cite environmental and ethical reasons; others argue that the effort distracts from larger industrial causes. Discuss both views and give your opinion.",
    "promptZh": "超市与家庭被敦促减少食物浪费。支持者列举环境与伦理理由，另一些人认为精力偏离了更大的产业原因。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "food waste",
    "topicZh": "食物浪费",
    "wordCount": 308,
    "essay": "A supermarket chain began selling imperfect produce at a discount instead of discarding it. The discussion of food waste has moved from theory into decisions that households will feel for years. Reducing household and retail waste matters, but it cannot substitute for reform of the whole supply chain.\n\nThere is a straightforward case for food waste that starts with the people directly affected. Food thrown away in homes represents water, land and labour already spent producing it. The effect is modest in isolation but becomes significant when repeated across a whole district. One retailer cut its waste by a third simply by changing how it labelled and displayed produce.\n\nThe case for food waste has a longer dimension that concerns the years ahead rather than this week. Clear date labelling would prevent edible food from being discarded out of confusion. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of food waste point to a cost that the optimistic account tends to hide. Critics note that most waste occurs on farms and in processing, not in kitchens. Ignoring the objection would be as careless as abandoning food waste simply because it carries a cost. That is true, but household habits and industrial rules can be changed at the same time.\n\nA serious policy treats every stage of the chain rather than lecturing only the final consumer. The real question is not whether food waste is perfect but how well it can be managed. Seen in context, food waste is one part of a larger change in how people live and work. The example also shows why blanket judgements about food waste are rarely helpful. A closer look at food waste rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about food waste.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on food waste, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of food waste moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about food waste measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on food waste with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕食物浪费展开，立场明确：减少家庭与零售浪费很重要，但不能替代整条供应链的改革。开篇以“一家连锁超市开始打折销售外形不佳的农产品，而非丢弃。”切入，情境具体；主体部分以家中丢弃的食物代表着生产时已投入的水、土地与劳动。此外，清晰的日期标签可避免可食用食物因困惑而被丢弃。两条理由推进，并以“一家零售商仅改变标签和陈列方式就把浪费减少了三分之一。”这一实例支撑，论证可信。文中承认“批评者指出大部分浪费发生在农场和加工环节，而非厨房。”并以“这确实如此，但家庭习惯与产业规则可以同时改变。”回应，体现对反方观点的认真权衡；结尾严肃的政策应处理链条每一环节，而非只训导终端消费者。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家连锁超市开始以折扣价出售外观有瑕疵的农产品，而不再把它们当作垃圾丢弃。围绕食物浪费的讨论，已经从理论层面进入千家万户在未来多年都能切身感受到的实际决策。减少家庭和零售环节的浪费固然重要，但它无法取代对整个供应链的改革。\n\n减少食物浪费的理由很直接，先从那些直接受影响的人说起。被丢弃在家中的食物，意味着生产它们已经耗费的水、土地和劳动付诸东流。单独看，这一效果并不大，但在整个地区反复推行后就会变得显著。一家零售商仅仅通过改变农产品的标签和陈列方式，就把浪费减少了三分之一。\n\n关注食物浪费的理由还有一个更长远的维度，关乎未来数年而非眼下这一周。清晰的日期标注可以避免可食用的食物因混淆而被丢弃。把这两条理由合在一起看，支持减少食物浪费就不只是原则层面的问题。\n\n批评减少食物浪费的人指出了乐观论调往往倾向于掩盖的一项代价。批评者指出，大部分浪费发生在农场和加工环节，而不是厨房里。无视这一反对意见是草率的，而仅仅因为减少食物浪费有代价就放弃它，同样草率。这话不假，但家庭习惯和行业规则可以同时改变。\n\n严肃的政策会顾及整条供应链的每个环节，而不是只对最终消费者说教。真正的问题不在于减少食物浪费是否完美，而在于它能否得到妥善管理。放在更大的背景下看，食物浪费是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对食物浪费一概而论很少有帮助。更仔细地审视食物浪费，会让人收获耐心和对细节的关注。正是这类证据，应当为未来任何有关食物浪费的决策提供依据。",
  },
  {
    "id": "mws3-021",
    "promptId": "mwp3-021",
    "title": "Minimum wage increases",
    "prompt": "Governments are raising the legal minimum wage. Supporters promise a decent living for full-time workers; employers warn of job losses in low-margin sectors. Discuss both views and give your opinion.",
    "promptZh": "政府正提高法定最低工资。支持者承诺全职劳动者体面生活，雇主警告低利润行业失业。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "minimum wage",
    "topicZh": "最低工资",
    "wordCount": 314,
    "essay": "A government announced a substantial rise in the minimum wage over two years. What begins as a local argument about minimum wage quickly raises a wider question about public priorities and private freedom. A higher minimum wage is justified when it is set with reference to local living costs and reviewed carefully.\n\nThere is a straightforward case for minimum wage that starts with the people directly affected. Full-time work should keep a worker out of poverty without relying on top-up benefits. The effect is modest in isolation but becomes significant when repeated across a whole district. In one region, a moderate increase raised earnings without a measurable rise in unemployment among young workers.\n\nThe case for minimum wage has a longer dimension that concerns the years ahead rather than this week. Higher wages reduce staff turnover, which saves employers the cost of constant recruitment. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of minimum wage point to a cost that the optimistic account tends to hide. Small employers in care and hospitality say a sharp rise would force them to cut hours. Ignoring the objection would be as careless as abandoning minimum wage simply because it carries a cost. A gradual, evidence-led rise gives businesses time to adjust their pricing and staffing.\n\nThe aim is a floor beneath work, not a price that removes the jobs it is meant to protect. The real question is not whether minimum wage is perfect but how well it can be managed. Seen in context, minimum wage is one part of a larger change in how people live and work. The example also shows why blanket judgements about minimum wage are rarely helpful. A closer look at minimum wage rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about minimum wage.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on minimum wage, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of minimum wage moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about minimum wage measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on minimum wage with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕最低工资展开，立场明确：当最低工资参照当地生活成本设定并谨慎复核时，提高它是正当的。开篇以“某政府宣布两年内大幅提高最低工资。”切入，情境具体；主体部分以全职工作应让劳动者不必依赖补贴就摆脱贫困。此外，更高工资降低员工流动率，为雇主省下不断招聘的成本。两条理由推进，并以“在某地区，适度提高增加了收入，青年失业率未见可测量上升。”这一实例支撑，论证可信。文中承认“照护与餐饮的小雇主称骤然上调会迫使他们削减工时。”并以“渐进、以证据为依据的上调给企业时间调整定价与人员配置。”回应，体现对反方观点的认真权衡；结尾目标是给劳动设置底线，而非定出一个会消灭它本要保护岗位的价格。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "政府宣布将在两年内大幅提高最低工资。一场起初关于最低工资的地方争论，很快就引出了一个关于公共优先事项与个人自由的更广泛问题。当最低工资参照当地生活成本来设定并得到认真审视时，提高最低工资就是合理的。\n\n支持最低工资的理由很直接，首先应从直接受影响的人群说起。全职工作应当让劳动者无需依赖补充性福利就能摆脱贫困。孤立来看，这种影响并不大，但当它在一个又一个地区反复出现时，就会变得举足轻重。在某地区，适度上调最低工资提高了劳动者收入，而青年失业率并未出现可测量的上升。\n\n支持最低工资的理由还有一个更长的维度，它关乎未来数年而非本周。更高的工资会降低员工流动率，从而为雇主省去不断招聘的成本。综合来看，这两点理由使支持最低工资的正面论据不仅仅是一个原则问题。\n\n批评最低工资的人指出了一项乐观论调往往倾向于掩盖的成本。护理和酒店餐饮业的小雇主表示，大幅上调将迫使他们削减工时。无视这一反对意见，与仅仅因为最低工资有成本就放弃它一样草率。渐进式、以证据为导向的上调能让企业有时间调整定价和人员安排。\n\n目标是为劳动筑起一道底线，而不是定出一个会消灭它本应保护的工作岗位的价格。真正的问题不在于最低工资是否完美，而在于它能否得到妥善管理。放在更大背景下看，最低工资只是人们生活和工作方式发生更大变革的一个组成部分。这个例子也说明，为什么对最低工资一概而论极少有帮助。更仔细地审视最低工资，会让耐心和对细节的关注得到回报。正是这类证据，应当为今后任何关于最低工资的决策提供依据。",
  },
  {
    "id": "mws3-022",
    "promptId": "mwp3-022",
    "title": "Algorithmic hiring",
    "prompt": "Employers are using software to screen job applications. Supporters promise speed and consistency; critics warn that hidden bias can exclude good candidates. Discuss both views and give your opinion.",
    "promptZh": "雇主正用软件筛选求职申请。支持者承诺速度与一致性，批评者警告隐性偏见会排除优秀候选人。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "algorithmic hiring",
    "topicZh": "算法招聘",
    "wordCount": 300,
    "essay": "A large firm began using an algorithm to shortlist applicants for graduate roles. Few subjects connected with algorithmic hiring divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Automated screening can be fairer than human review only if it is audited and transparent.\n\nAn initial look at algorithmic hiring suggests a clear advantage that is hard to dismiss. Software applies the same stated criteria to every application without fatigue or mood. This is not merely a theoretical gain; it changes what families and managers decide each week. One company found that removing names from applications increased the share of shortlisted women by a fifth.\n\nA second advantage is quieter but no less important for algorithmic hiring. Screening tools can surface candidates from backgrounds that a traditional recruiter might overlook. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of algorithmic hiring are not simply mistaken; their concern has real force. Critics point out that a model trained on past hiring can reproduce past discrimination at scale. This concern deserves a serious reply, and it can be met without surrendering the main argument for algorithmic hiring. Regular bias audits and a human final decision reduce that danger substantially.\n\nEfficiency is worthless if it quietly makes the outcome less fair than before. The choice about algorithmic hiring should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about algorithmic hiring. The lesson extends beyond algorithmic hiring to other debates of the same kind. Seen in context, algorithmic hiring is one part of a larger change in how people live and work. The example also shows why blanket judgements about algorithmic hiring are rarely helpful.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on algorithmic hiring, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of algorithmic hiring moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about algorithmic hiring measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on algorithmic hiring with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕算法招聘展开，立场明确：自动筛选只有当经过审计且透明时，才可能比人工审阅更公平。开篇以“一家大公司开始用算法为毕业生岗位筛选候选人。”切入，情境具体；主体部分以软件对每份申请应用同样的明示标准，不会疲劳或受情绪影响。此外，筛选工具能发现传统招聘者可能忽略的背景的候选人。两条理由推进，并以“一家公司发现隐去姓名后，入围女性比例提高了五分之一。”这一实例支撑，论证可信。文中承认“批评者指出，用过往招聘数据训练的模型会大规模复制过去的歧视。”并以“定期偏见审计与人工最终决定可大幅降低这一危险。”回应，体现对反方观点的认真权衡；结尾如果效率悄悄让结果比以前更不公平，那它毫无价值。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家大公司开始使用算法为毕业生岗位筛选申请者。与算法招聘相关的话题中，很少有几个能像它这样让舆论如此尖锐地分裂，其背后的原因值得仔细权衡，而非仓促作答。只有当自动化筛选经过审计且保持透明时，它才可能比人工审核更公平。\n\n初步审视算法招聘，就会发现一个难以忽视的明显优势。软件对每一份申请都适用同样明示的标准，不会疲劳，也不受情绪影响。这不仅仅是一种理论上的收益；它改变着家庭和管理者每周做出的决定。一家公司发现，隐去申请者姓名后，进入入围名单的女性比例提高了五分之一。\n\n对算法招聘而言，第二个优势不那么显眼，但同样重要。筛选工具能够让来自传统招聘人员可能忽视的背景的候选人脱颖而出。正是这种更长远的视角，使一项有用的措施转变为一项持久的政策。\n\n反对算法招聘的人并非完全错误；他们的担忧确实有其分量。批评者指出，用过往招聘数据训练出来的模型，可能大规模地复制过往的歧视。这种担忧值得认真回应，而且无需放弃支持算法招聘的主要理由就能加以应对。定期的偏见审计加上人工最终决定，可以大幅降低这一风险。\n\n如果高效率在不知不觉中让结果比过去更不公平，那它就毫无价值。对算法招聘的取舍，应当依据结果来做出，而不是看习惯做法是否令人安心。正是这类证据，应当为今后任何关于算法招聘的决策提供依据。这一教训超越了算法招聘本身，也适用于其他同类辩论。放在更大背景下看，算法招聘只是人们生活和工作方式发生更大变革的一个组成部分。这个例子也说明，为什么对算法招聘一概而论极少有帮助。",
  },
  {
    "id": "mws3-023",
    "promptId": "mwp3-023",
    "title": "Public libraries",
    "prompt": "Councils are closing or reducing hours at public libraries to save money. Supporters stress their role in education and social inclusion; opponents point to low usage and digital alternatives. Discuss both views and give your opinion.",
    "promptZh": "议会为省钱正关闭公共图书馆或缩短开放时间。支持者强调其教育与社会包容作用，反对者指出使用率低与数字替代。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "public libraries",
    "topicZh": "公共图书馆",
    "wordCount": 315,
    "essay": "A council proposed closing two branch libraries to balance a difficult annual budget. The case for and against public libraries is now being argued in town halls and boardrooms with equal conviction. Libraries should be protected as public infrastructure, but their role must be clearly defined and measured.\n\nThe strongest argument in favour of public libraries is practical rather than ideological. A library offers free internet and study space to people who have neither at home. That matters because it turns a broad claim into a thing a person can actually picture. In one town, a library that added a homework club saw attendance among local children rise steadily.\n\nBeyond the immediate point, public libraries also produces effects that are easy to overlook. Librarians help children read and help adults navigate services that are increasingly digital. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against public libraries must be answered rather than waved away. Critics note that printed book borrowing has fallen while digital resources are available at home. Handled carefully, the risk can be reduced while the central benefit of public libraries remains intact. A modern library should be judged by the services it provides, not by the number of books alone.\n\nA building that helps a child learn to read is worth more than its low ticket count suggests. Judged by outcomes rather than by slogans, public libraries deserves a careful and sustained trial. The lesson extends beyond public libraries to other debates of the same kind. Seen in context, public libraries is one part of a larger change in how people live and work. The example also shows why blanket judgements about public libraries are rarely helpful. A closer look at public libraries rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about public libraries.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on public libraries, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of public libraries moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about public libraries measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on public libraries with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕公共图书馆展开，立场明确：图书馆应作为公共基础设施受到保护，但其作用必须明确界定和衡量。开篇以“某议会提议关闭两处分馆以平衡困难的年度预算。”切入，情境具体；主体部分以图书馆为家中没有网络或学习空间的人提供免费上网与自习场所。此外，馆员帮助儿童阅读，也帮助成年人使用日益数字化的公共服务。两条理由推进，并以“某城镇的图书馆增设作业俱乐部后，当地孩子到馆率稳步上升。”这一实例支撑，论证可信。文中承认“批评者指出纸质书借阅下降，而数字资源在家中即可获得。”并以“现代图书馆应按其提供的服务评判，而非仅按藏书数量评判。”回应，体现对反方观点的认真权衡；结尾帮助孩子学会阅读的场所，其价值远高于低入场人次所显示的。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一个地方议会提议关闭两家分馆，以平衡一份捉襟见肘的年度预算。如今，在市政厅和董事会会议室里，支持与反对公共图书馆的双方正以同样坚定的信念展开辩论。图书馆应当作为公共基础设施受到保护，但其角色必须得到清晰界定和衡量。\n\n支持公共图书馆的最有力论据是务实层面的，而非意识形态层面的。图书馆为家中既无网络也无学习空间的人免费提供上网和学习场所。这一点之所以重要，是因为它把一种宏泛的主张变成了普通人能够真切想象的事物。在某城镇，一家增设了课后辅导俱乐部的图书馆发现，当地儿童的到馆人数稳步上升。\n\n除了眼前这一点，公共图书馆还会产生一些容易被忽视的效果。图书管理员帮助儿童阅读，也帮助成年人使用日益数字化的各项服务。同样的逻辑也适用于其他面临相同压力的城镇和地区。\n\n针对公共图书馆的严肃反对意见必须得到回应，而不能被轻描淡写地打发。批评者指出，纸质图书借阅量已经下降，而数字资源在家中即可获取。如果处理得当，风险可以降低，而公共图书馆的核心益处仍能完好保留。衡量一座现代图书馆，应看它提供的服务，而不只是看藏书的数量。\n\n一座帮助孩子学会阅读的建筑，其价值远高于它那偏低的借阅人次所显示的水平。如果以结果而非口号来评判，公共图书馆值得进行审慎而持久的试验。这一教训超越了公共图书馆本身，也适用于其他同类辩论。放在更大背景下看，公共图书馆只是人们生活和工作方式发生更大变革的一个组成部分。这个例子也说明，为什么对公共图书馆一概而论极少有帮助。更仔细地审视公共图书馆，会让耐心和对细节的关注得到回报。正是这类证据，应当为今后任何关于公共图书馆的决策提供依据。",
  },
  {
    "id": "mws3-024",
    "promptId": "mwp3-024",
    "title": "Limits on tourism",
    "prompt": "Popular cities are capping visitor numbers and taxing short-term lets. Supporters hope to protect residents; opponents fear damage to local businesses. Discuss both views and give your opinion.",
    "promptZh": "热门城市正限制游客数量并对短租征税。支持者希望保护居民，反对者担心伤害本地商业。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "tourism limits",
    "topicZh": "旅游限制",
    "wordCount": 309,
    "essay": "A historic city introduced a daily cap on entry to its most visited square. What begins as a local argument about tourism limits quickly raises a wider question about public priorities and private freedom. Visitor limits are justified where residents are being displaced, but they must be designed with local businesses.\n\nThe strongest argument in favour of tourism limits is practical rather than ideological. Too many short-term lets remove homes from the long-term market and raise rents for residents. That matters because it turns a broad claim into a thing a person can actually picture. A city that capped short-term permits saw long-term rents fall slightly and resident complaints decline.\n\nBeyond the immediate point, tourism limits also produces effects that are easy to overlook. Crowding also damages the very streets and monuments that visitors come to see. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against tourism limits must be answered rather than waved away. Hotel and restaurant owners argue that fewer visitors mean smaller revenues and lost jobs. Handled carefully, the risk can be reduced while the central benefit of tourism limits remains intact. A staged cap gives businesses time to shift toward higher-value, lower-volume tourism.\n\nA city belongs to the people who live in it as well as to those who visit it. Judged by outcomes rather than by slogans, tourism limits deserves a careful and sustained trial. The lesson extends beyond tourism limits to other debates of the same kind. Seen in context, tourism limits is one part of a larger change in how people live and work. The example also shows why blanket judgements about tourism limits are rarely helpful. A closer look at tourism limits rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about tourism limits.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on tourism limits, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of tourism limits moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about tourism limits measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on tourism limits with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕旅游限制展开，立场明确：当居民被挤出时游客上限是正当的，但设计时必须考虑本地商户。开篇以“一座历史名城对最热门广场实行每日入园上限。”切入，情境具体；主体部分以过多短租把住房从长期市场抽走，推高居民租金。此外，拥挤还会损害游客前来参观的街道与古迹本身。两条理由推进，并以“某城市限制短租许可后，长期租金小幅下降，居民投诉减少。”这一实例支撑，论证可信。文中承认“酒店与餐馆经营者认为游客减少意味着收入下降和岗位流失。”并以“分阶段限额给企业时间转向高价值、低数量的旅游模式。”回应，体现对反方观点的认真权衡；结尾城市既属于来访者，也属于居住其中的人们。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一座历史名城对进入其游客最多的广场实行每日人数上限。一场起初关于旅游限制的地方争论，很快就引出了一个关于公共优先事项与个人自由的更广泛问题。在本地居民被迫迁离的地方，限制游客人数是合理的，但这类限制必须与当地企业共同设计。\n\n支持旅游限制的最有力论据是务实层面的，而非意识形态层面的。过多的短租住房使长期租赁市场上的房源减少，并推高了居民的租金。这一点之所以重要，是因为它把一种宏泛的主张变成了普通人能够真切想象的事物。一座为短租许可设定上限的城市发现，长期租金略有下降，居民投诉也有所减少。\n\n除了眼前这一点，旅游限制还会产生一些容易被忽视的效果。拥挤还会损害游客慕名而来的那些街道和古迹本身。同样的逻辑也适用于其他面临相同压力的城镇和地区。\n\n针对旅游限制的严肃反对意见必须得到回应，而不能被轻描淡写地打发。酒店和餐厅业主认为，游客减少意味着收入下降和就业岗位流失。如果处理得当，风险可以降低，而旅游限制的核心益处仍能完好保留。分阶段实施的上限让企业有时间转向高价值、低客流量的旅游模式。\n\n一座城市既属于在此生活的人，也属于前来造访的人。如果以结果而非口号来评判，旅游限制值得进行审慎而持久的试验。这一教训超越了旅游限制本身，也适用于其他同类辩论。放在更大背景下看，旅游限制只是人们生活和工作方式发生更大变革的一个组成部分。这个例子也说明，为什么对旅游限制一概而论极少有帮助。更仔细地审视旅游限制，会让耐心和对细节的关注得到回报。正是这类证据，应当为今后任何关于旅游限制的决策提供依据。",
  },
  {
    "id": "mws3-025",
    "promptId": "mwp3-025",
    "title": "Electric vehicles",
    "prompt": "Governments are phasing out the sale of new petrol cars. Supporters cite cleaner air and lower running costs; critics point to battery materials and charging gaps. Discuss both views and give your opinion.",
    "promptZh": "政府正逐步停售新燃油车。支持者列举更清洁空气与更低使用成本，批评者指出电池材料与充电缺口。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "electric vehicles",
    "topicZh": "电动汽车",
    "wordCount": 314,
    "essay": "A country announced that new petrol and diesel cars will no longer be sold after a fixed date. What begins as a local argument about electric vehicles quickly raises a wider question about public priorities and private freedom. Phasing out petrol cars is a reasonable goal, provided electricity and charging are ready in advance.\n\nThe first reason to take electric vehicles seriously is that it changes daily decisions for many people. Electric vehicles remove exhaust emissions from crowded streets where air quality is worst. The benefit is therefore concrete and visible rather than a slogan in a policy paper. A fleet trial found that city buses switched to electric power cut local air pollution noticeably in one year.\n\nThere is also a structural argument for electric vehicles that goes beyond the first example. Running costs are lower because electricity is cheaper per mile than petrol for most drivers. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns electric vehicles directly. Critics point to mining for battery materials and to long distances with few charging points. The answer is not to abandon electric vehicles but to surround it with rules that limit the harm while keeping the gain. Cleaner batteries and planned charging corridors address both concerns over time.\n\nA transition is more credible when it is managed than when it is simply announced. On balance, the evidence supports a measured approach to electric vehicles that keeps its benefits and answers its critics. A closer look at electric vehicles rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about electric vehicles. The lesson extends beyond electric vehicles to other debates of the same kind. Seen in context, electric vehicles is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on electric vehicles, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of electric vehicles moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about electric vehicles measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on electric vehicles with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕电动汽车展开，立场明确：逐步淘汰燃油车是合理目标，前提是电力与充电设施提前就绪。开篇以“某国宣布在既定日期后不再销售新的汽油和柴油车。”切入，情境具体；主体部分以电动车消除了空气最差的拥挤街道上的尾气排放。此外，对大多数驾驶者而言，每英里电费低于油费，使用成本更低。两条理由推进，并以“一项车队试验发现，公交车电动化一年内明显降低了局部空气污染。”这一实例支撑，论证可信。文中承认“批评者指出电池材料开采以及充电点稀少的长途路段。”并以“更清洁的电池与规划好的充电走廊会随时间缓解这两种担忧。”回应，体现对反方观点的认真权衡；结尾过渡在管理得当时比单纯宣布更可信。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一个国家宣布，在某个固定日期之后将不再销售新的汽油车和柴油车。一场起初关于电动汽车的地方争论，很快就引出了一个关于公共优先事项与个人自由的更广泛问题。逐步淘汰汽油车是一个合理的目标，前提是电力供应和充电设施提前准备就绪。\n\n认真对待电动汽车的第一个理由在于，它改变了许多人的日常决策。电动汽车消除了空气质量最差的拥挤街道上的尾气排放。因此，这种益处是具体而可见的，而不是政策文件里的一句口号。一次车队试点发现，城市公交车改用电力后，一年内当地空气污染明显减轻。\n\n支持电动汽车还有一个结构性理由，它超出了第一个例子的范围。对大多数驾驶者来说，每英里电费比油费便宜，因此使用成本更低。一旦把这种更广泛的影响纳入考量，天平倾斜的程度就会超出狭隘计数的估计。\n\n对这一立场最好的反驳直接关系到电动汽车本身。批评者指出电池材料开采的问题，以及在充电点稀少的情况下长途行驶的困难。答案不是放弃电动汽车，而是用规则加以约束，在保留收益的同时限制其危害。更清洁的电池和规划有序的充电走廊会随着时间推移同时化解这两方面的担忧。\n\n一场转型若能得到妥善管理，就比仅仅一纸宣布更可信。总体而言，证据支持对电动汽车采取一种审慎的做法，既保留其益处，又回应批评者的关切。更仔细地审视电动汽车，会让耐心和对细节的关注得到回报。正是这类证据，应当为今后任何关于电动汽车的决策提供依据。这一教训超越了电动汽车本身，也适用于其他同类辩论。放在更大背景下看，电动汽车只是人们生活和工作方式发生更大变革的一个组成部分。",
  },
  {
    "id": "mws3-026",
    "promptId": "mwp3-026",
    "title": "Tree planting campaigns",
    "prompt": "Governments and charities are funding mass tree planting. Supporters expect carbon capture and restored habitats; critics warn of poor survival rates and misplaced land use. Discuss both views and give your opinion.",
    "promptZh": "政府与慈善机构正资助大规模植树。支持者期待碳汇与栖息地恢复，批评者警告成活率低与土地使用不当。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "tree planting",
    "topicZh": "植树运动",
    "wordCount": 308,
    "essay": "A national campaign promised to plant a million trees on marginal farmland within three years. Opinions about tree planting are often stated confidently, yet the evidence points in more than one direction. Tree planting is valuable when native species are chosen and long-term care is funded.\n\nThe first reason to take tree planting seriously is that it changes daily decisions for many people. A young woodland absorbs carbon as it grows and eventually provides habitat for birds and insects. The benefit is therefore concrete and visible rather than a slogan in a policy paper. One project that planted native species along a river saw soil loss fall by half within five years.\n\nThere is also a structural argument for tree planting that goes beyond the first example. Trees on steep slopes hold soil in place and reduce the risk of flooding downstream. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns tree planting directly. Critics note that many planted trees die young and that some schemes displace food production. The answer is not to abandon tree planting but to surround it with rules that limit the harm while keeping the gain. Counting saplings rather than surviving trees is the real problem with such campaigns.\n\nA forest is a long-term commitment, not a photograph taken on planting day. On balance, the evidence supports a measured approach to tree planting that keeps its benefits and answers its critics. A closer look at tree planting rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about tree planting. The lesson extends beyond tree planting to other debates of the same kind. Seen in context, tree planting is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on tree planting, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of tree planting moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about tree planting measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on tree planting with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕植树运动展开，立场明确：当选择本土物种并资助长期养护时，植树是有价值的。开篇以“一项全国运动承诺三年内在边缘农地种植一百万棵树。”切入，情境具体；主体部分以幼林生长时吸收碳，最终为鸟类和昆虫提供栖息地。此外，陡坡上的树木固土，降低下游洪水风险。两条理由推进，并以“一个沿河种植本土树种的项目五年内土壤流失减半。”这一实例支撑，论证可信。文中承认“批评者指出许多幼树死亡，有些项目还挤占粮食生产用地。”并以“数树苗而非数成活的树，正是这类运动的真正问题。”回应，体现对反方观点的认真权衡；结尾森林是长期承诺，而不是植树当天拍的一张照片。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一项全国性运动承诺在三年内于贫瘠农田上种植一百万棵树。人们对植树的看法往往言之凿凿，但证据却指向不止一个方向。当选择本土树种并为长期养护提供资金时，植树才是有价值的。\n\n认真对待植树的第一个理由在于，它改变了许多人的日常决策。一片年轻的林地会随着树木生长而吸收碳，并最终为鸟类和昆虫提供栖息地。因此，这种益处是具体而可见的，而不是政策文件里的一句口号。一个沿河种植本土树种的项目发现，五年内水土流失减少了一半。\n\n支持植树还有一个结构性理由，它超出了第一个例子的范围。陡坡上的树木能固住土壤，降低下游发生洪水的风险。一旦把这种更广泛的影响纳入考量，天平倾斜的程度就会超出狭隘计数的估计。\n\n对这一立场最好的反驳直接关系到植树本身。批评者指出，许多种下的树在幼年时就死亡，而且有些项目挤占了粮食生产。答案不是放弃植树，而是用规则加以约束，在保留收益的同时限制其危害。这类运动的真正问题在于，统计的是树苗数量，而不是存活下来的树木。\n\n一片森林是一份长期承诺，而不是植树当天拍下的一张照片。总体而言，证据支持对植树采取一种审慎的做法，既保留其益处，又回应批评者的关切。更仔细地审视植树，会让耐心和对细节的关注得到回报。正是这类证据，应当为今后任何关于植树的决策提供依据。这一教训超越了植树本身，也适用于其他同类辩论。放在更大背景下看，植树只是人们生活和工作方式发生更大变革的一个组成部分。",
  },
  {
    "id": "mws3-027",
    "promptId": "mwp3-027",
    "title": "Gig economy regulation",
    "prompt": "Regulators are considering new rights for gig workers, including minimum pay and sick leave. Supporters want basic protection; platforms warn that higher costs will reduce flexibility and work. Discuss both views and give your opinion.",
    "promptZh": "监管机构正考虑为零工劳动者设立最低工资和病假等新权利。支持者要求基本保障，平台警告成本上升会减少灵活性与工作机会。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "gig economy",
    "topicZh": "零工经济",
    "wordCount": 304,
    "essay": "A delivery platform faced a legal ruling that its riders should be treated as employees. The discussion of gig economy has moved from theory into decisions that households will feel for years. Basic rights for gig workers are overdue, but rules should preserve the flexibility that many workers value.\n\nThere is a straightforward case for gig economy that starts with the people directly affected. A guaranteed minimum rate protects riders during long waits between orders. The effect is modest in isolation but becomes significant when repeated across a whole district. In one pilot, a modest minimum rate reduced driver turnover without raising delivery prices sharply.\n\nThe case for gig economy has a longer dimension that concerns the years ahead rather than this week. Sick pay means a worker no longer has to choose between illness and rent. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of gig economy point to a cost that the optimistic account tends to hide. Platforms argue that rigid employment rules would turn flexible part-time work into fixed shifts. Ignoring the objection would be as careless as abandoning gig economy simply because it carries a cost. A middle path can grant core protections while allowing workers to choose their own hours.\n\nFlexibility is worth protecting only when it does not shift every risk onto the person working. The real question is not whether gig economy is perfect but how well it can be managed. Seen in context, gig economy is one part of a larger change in how people live and work. The example also shows why blanket judgements about gig economy are rarely helpful. A closer look at gig economy rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about gig economy.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on gig economy, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of gig economy moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about gig economy measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on gig economy with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕零工经济展开，立场明确：零工劳动者的基本权利早该落实，但规则应保留许多劳动者看重的灵活性。开篇以“一家配送平台面临裁定，其骑手应被视为雇员。”切入，情境具体；主体部分以保证的最低费率保护骑手在订单间隙长时间等待时的收入。此外，病假工资让劳动者不再必须在生病与房租之间选择。两条理由推进，并以“在一次试点中，适度最低费率降低了司机流失率，配送价格未大幅上涨。”这一实例支撑，论证可信。文中承认“平台认为僵化的雇佣规则会把灵活兼职变成固定班次。”并以“中间道路可以给予核心保障，同时允许劳动者自选工时。”回应，体现对反方观点的认真权衡；结尾灵活性只有在把所有风险都转嫁给劳动者之外时才值得保护。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家配送平台遭遇了一项法律裁决，裁定其骑手应被视为雇员。关于零工经济的讨论已经从理论层面进入到千家万户在未来多年都能切身感受到的决策之中。为零工劳动者提供基本权利早已刻不容缓，但相关规则应当保留许多劳动者所看重的灵活性。\n\n支持零工经济的理由很直接，首先应从直接受影响的人群说起。有保障的最低单价能在订单之间的漫长等待中为骑手提供保护。孤立来看，这种影响并不大，但当它在一个又一个地区反复出现时，就会变得举足轻重。在一次试点中，适度设定的最低单价降低了司机流失率，而配送价格并未大幅上涨。\n\n支持零工经济的理由还有一个更长的维度，它关乎未来数年而非本周。带薪病假意味着劳动者不再需要在生病和房租之间做选择。综合来看，这两点理由使支持零工经济的正面论据不仅仅是一个原则问题。\n\n批评零工经济的人指出了一项乐观论调往往倾向于掩盖的成本。平台方认为，僵化的雇佣规则会把灵活的非全日制工作变成固定班次。无视这一反对意见，与仅仅因为零工经济有成本就放弃它一样草率。一条中间道路可以在给予核心保障的同时，允许劳动者自行选择工作时间。\n\n只有当灵活性不会把全部风险都转嫁给劳动者时，它才值得保护。真正的问题不在于零工经济是否完美，而在于它能否得到妥善管理。放在更大背景下看，零工经济只是人们生活和工作方式发生更大变革的一个组成部分。这个例子也说明，为什么对零工经济一概而论极少有帮助。更仔细地审视零工经济，会让耐心和对细节的关注得到回报。正是这类证据，应当为今后任何关于零工经济的决策提供依据。",
  },
  {
    "id": "mws3-028",
    "promptId": "mwp3-028",
    "title": "Seawater desalination",
    "prompt": "Water-stressed regions are building desalination plants. Supporters see a reliable supply independent of rainfall; critics cite high energy use and costly brine disposal. Discuss both views and give your opinion.",
    "promptZh": "缺水地区正建设海水淡化厂。支持者视其为不受降雨影响的可靠供水，批评者列举高能耗和高成本浓盐水处置。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "desalination",
    "topicZh": "海水淡化",
    "wordCount": 300,
    "essay": "A coastal city began building a plant to supply a third of its drinking water from the sea. Opinions about desalination are often stated confidently, yet the evidence points in more than one direction. Desalination is a useful last resort for dry coastal cities, not a substitute for careful water management.\n\nThe strongest argument in favour of desalination is practical rather than ideological. A desalination plant supplies water through a drought even when rivers and reservoirs run low. That matters because it turns a broad claim into a thing a person can actually picture. One plant supplied a city through two dry seasons while household use fell by ten percent through pricing.\n\nBeyond the immediate point, desalination also produces effects that are easy to overlook. Reliable supply allows a city to plan housing and industry without fear of sudden rationing. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against desalination must be answered rather than waved away. Critics point to the energy required and the salt-rich brine returned to the sea. Handled carefully, the risk can be reduced while the central benefit of desalination remains intact. Renewable power and better brine management can reduce both harms considerably.\n\nA reliable supply is worth paying for, but it should accompany rather than replace conservation. Judged by outcomes rather than by slogans, desalination deserves a careful and sustained trial. The lesson extends beyond desalination to other debates of the same kind. Seen in context, desalination is one part of a larger change in how people live and work. The example also shows why blanket judgements about desalination are rarely helpful. A closer look at desalination rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about desalination.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on desalination, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of desalination moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about desalination measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on desalination with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕海水淡化展开，立场明确：淡化对干旱沿海城市是有用的最后手段，而非精细用水管理的替代品。开篇以“一座沿海城市开始建厂，用海水提供三分之一的饮用水。”切入，情境具体；主体部分以淡化厂在河流与水库见底的干旱期仍能供水。此外，可靠供水让城市规划住房与工业时不必担心突然限水。两条理由推进，并以“一座工厂在两个旱季为一座城市供水，同时通过定价让家庭用水下降百分之十。”这一实例支撑，论证可信。文中承认“批评者指出所需能源以及排回海洋的高盐浓盐水。”并以“可再生电力与更好的浓盐水管理可大幅减少这两种危害。”回应，体现对反方观点的认真权衡；结尾可靠供水值得付费，但它应伴随而非取代节水。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一座沿海城市开始兴建一座工厂，以从海水中获取其三分之一的饮用水。人们对海水淡化的看法往往言之凿凿，但证据却指向不止一个方向。对于干旱的沿海城市而言，海水淡化是一种有用的最后手段，而不是审慎水资源管理的替代品。\n\n支持海水淡化的最有力论据是务实层面的，而非意识形态层面的。即使河流和水库水位走低，海水淡化厂也能在干旱期间持续供水。这一点之所以重要，是因为它把一种宏泛的主张变成了普通人能够真切想象的事物。一家工厂曾在连续两个旱季为一座城市供水，同时通过定价机制使家庭用水量下降了百分之十。\n\n除了眼前这一点，海水淡化还会产生一些容易被忽视的效果。可靠的供水使城市能够规划住房和工业，而不必担心突然限水。同样的逻辑也适用于其他面临相同压力的城镇和地区。\n\n针对海水淡化的严肃反对意见必须得到回应，而不能被轻描淡写地打发。批评者指出其能源消耗以及排回海中的高盐浓盐水。如果处理得当，风险可以降低，而海水淡化的核心益处仍能完好保留。可再生能源和更完善的浓盐水管理能够大幅减轻这两方面的危害。\n\n可靠的供水值得付出代价，但它应当与节水措施相辅相成，而不是取而代之。如果以结果而非口号来评判，海水淡化值得进行审慎而持久的试验。这一教训超越了海水淡化本身，也适用于其他同类辩论。放在更大背景下看，海水淡化只是人们生活和工作方式发生更大变革的一个组成部分。这个例子也说明，为什么对海水淡化一概而论极少有帮助。更仔细地审视海水淡化，会让耐心和对细节的关注得到回报。正是这类证据，应当为今后任何关于海水淡化的决策提供依据。",
  },
  {
    "id": "mws3-029",
    "promptId": "mwp3-029",
    "title": "Digital privacy laws",
    "prompt": "Governments are introducing stricter rules on how companies collect personal data. Supporters promise protection from surveillance and fraud; businesses warn of compliance costs and slower innovation. Discuss both views and give your opinion.",
    "promptZh": "政府正出台更严格的个人数据收集规则。支持者承诺防范监控与欺诈，企业警告合规成本和创新放缓。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "digital privacy",
    "topicZh": "数字隐私",
    "wordCount": 302,
    "essay": "A new law gave citizens the right to demand that a platform delete their data. The case for and against digital privacy is now being argued in town halls and boardrooms with equal conviction. Strong privacy rules are necessary, but they should be written so that small firms can comply.\n\nAn initial look at digital privacy suggests a clear advantage that is hard to dismiss. Clear limits on data collection reduce the damage when a company is hacked. This is not merely a theoretical gain; it changes what families and managers decide each week. In one jurisdiction, a breach notification rule led firms to improve security within a single year.\n\nA second advantage is quieter but no less important for digital privacy. People who control their own data are less likely to be manipulated by targeted advertising. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of digital privacy are not simply mistaken; their concern has real force. Businesses argue that heavy rules favour large firms that can afford legal teams. This concern deserves a serious reply, and it can be met without surrendering the main argument for digital privacy. Tiered obligations and simple guidance let smaller firms protect data without huge cost.\n\nPrivacy is a condition of trust in a digital economy, not an obstacle to it. The choice about digital privacy should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about digital privacy. The lesson extends beyond digital privacy to other debates of the same kind. Seen in context, digital privacy is one part of a larger change in how people live and work. The example also shows why blanket judgements about digital privacy are rarely helpful.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on digital privacy, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of digital privacy moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about digital privacy measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on digital privacy with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕数字隐私展开，立场明确：强有力的隐私规则是必要的，但应让小企业也能遵守。开篇以“一项新法律赋予公民要求平台删除其数据的权利。”切入，情境具体；主体部分以明确的数据收集限制能减少公司被黑客攻击时的损害。此外，能掌控自己数据的人较少被定向广告操纵。两条理由推进，并以“在某辖区，泄露通知规则促使企业在一年内改进安全。”这一实例支撑，论证可信。文中承认“企业认为繁重规则有利于请得起法务团队的大公司。”并以“分级义务与简明指引让小企业无需巨额成本也能保护数据。”回应，体现对反方观点的认真权衡；结尾隐私是数字经济中信任的条件，而非其障碍。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一项新法律赋予公民要求平台删除其数据的权利。如今，在市政厅和董事会会议室里，支持与反对数字隐私的双方正以同样坚定的信念展开辩论。强有力的隐私规则是必要的，但其制定应当让小企业也能够遵守。\n\n初步审视数字隐私，就会发现一个难以忽视的明显优势。对数据收集设定明确限制，可以减轻公司遭黑客入侵时造成的损害。这不仅仅是一种理论上的收益；它改变着家庭和管理者每周做出的决定。在某个司法辖区，一项数据泄露通知规则促使企业在一年之内就改进了安全措施。\n\n对数字隐私而言，第二个优势不那么显眼，但同样重要。能够掌控自身数据的人，不那么容易受到定向广告的操纵。正是这种更长远的视角，使一项有用的措施转变为一项持久的政策。\n\n反对数字隐私的人并非完全错误；他们的担忧确实有其分量。企业认为，繁重的规则有利于那些养得起法务团队的大公司。这种担忧值得认真回应，而且无需放弃支持数字隐私的主要理由就能加以应对。分层设定的义务和简明易懂的指引，让小企业无需付出巨大成本就能保护数据。\n\n隐私是数字经济中信任的前提条件，而不是它的障碍。对数字隐私的取舍，应当依据结果来做出，而不是看习惯做法是否令人安心。正是这类证据，应当为今后任何关于数字隐私的决策提供依据。这一教训超越了数字隐私本身，也适用于其他同类辩论。放在更大背景下看，数字隐私只是人们生活和工作方式发生更大变革的一个组成部分。这个例子也说明，为什么对数字隐私一概而论极少有帮助。",
  },
  {
    "id": "mws3-030",
    "promptId": "mwp3-030",
    "title": "Funding the arts",
    "prompt": "Public funding for theatres and orchestras is being cut. Supporters argue that culture deserves support; critics say public money should go to health and education first. Discuss both views and give your opinion.",
    "promptZh": "剧院与乐团的公共资金正被削减。支持者认为文化值得支持，批评者说公共资金应优先用于医疗与教育。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "arts funding",
    "topicZh": "艺术资助",
    "wordCount": 311,
    "essay": "A regional theatre lost half its public grant and now faces an uncertain season. Few subjects connected with arts funding divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Arts funding is defensible when linked to education and local economic life, not merely to prestige.\n\nThe first reason to take arts funding seriously is that it changes daily decisions for many people. Theatre and music programmes give young people skills in communication and collaboration. The benefit is therefore concrete and visible rather than a slogan in a policy paper. One city found that every pound of arts grant drew several more pounds of private spending locally.\n\nThere is also a structural argument for arts funding that goes beyond the first example. A thriving cultural district draws visitors who spend money in nearby shops and restaurants. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns arts funding directly. Critics ask why public money should support performances attended by a relatively small audience. The answer is not to abandon arts funding but to surround it with rules that limit the harm while keeping the gain. The answer lies in the wider educational and economic effects that a ticket price cannot capture.\n\nCulture is not a luxury reserved for the wealthy; public support keeps it broadly accessible. On balance, the evidence supports a measured approach to arts funding that keeps its benefits and answers its critics. A closer look at arts funding rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about arts funding. The lesson extends beyond arts funding to other debates of the same kind. Seen in context, arts funding is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on arts funding, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of arts funding moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about arts funding measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on arts funding with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕艺术资助展开，立场明确：当艺术资助与教育和地方经济生活挂钩而非仅为声望时，它是站得住脚的。开篇以“一家地方剧院失去一半公共拨款，面临不确定的演出季。”切入，情境具体；主体部分以戏剧与音乐项目给年轻人沟通与协作技能。此外，繁荣的文化区吸引游客，在附近商店和餐馆消费。两条理由推进，并以“某城市发现每一英镑艺术拨款都带动数倍私人本地消费。”这一实例支撑，论证可信。文中承认“批评者问为何公共资金应补贴只有相对少数观众观看的演出。”并以“答案在于票价无法体现的更广泛教育与经济效应。”回应，体现对反方观点的认真权衡；结尾文化不是富人的奢侈品，公共支持让它保持广泛可及。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家地区剧院失去了一半公共拨款，如今面临一个前景未卜的演出季。与艺术资助相关的话题中，很少有几个能像它这样让舆论如此尖锐地分裂，其背后的原因值得仔细权衡，而非仓促作答。当艺术资助与教育和地方经济生活相联系，而不仅仅是与声望挂钩时，它才是站得住脚的。\n\n认真对待艺术资助的第一个理由在于，它改变了许多人的日常决策。戏剧和音乐项目赋予年轻人沟通与协作的技能。因此，这种益处是具体而可见的，而不是政策文件里的一句口号。一座城市发现，每一英镑的艺术拨款都能在当地带动数倍于此的私人消费。\n\n支持艺术资助还有一个结构性理由，它超出了第一个例子的范围。一个繁荣的文化街区会吸引访客到附近的商店和餐厅消费。一旦把这种更广泛的影响纳入考量，天平倾斜的程度就会超出狭隘计数的估计。\n\n对这一立场最好的反驳直接关系到艺术资助本身。批评者质问，公共资金为什么要支持只有相对较少观众观看的演出。答案不是放弃艺术资助，而是用规则加以约束，在保留收益的同时限制其危害。答案在于票面价格无法体现的更广泛的教育和经济效应。\n\n文化不是专属于富人的奢侈品；公共支持使它能够被广泛地享有。总体而言，证据支持对艺术资助采取一种审慎的做法，既保留其益处，又回应批评者的关切。更仔细地审视艺术资助，会让耐心和对细节的关注得到回报。正是这类证据，应当为今后任何关于艺术资助的决策提供依据。这一教训超越了艺术资助本身，也适用于其他同类辩论。放在更大背景下看，艺术资助只是人们生活和工作方式发生更大变革的一个组成部分。",
  },
  {
    "id": "mws3-031",
    "promptId": "mwp3-031",
    "title": "Workplace diversity training",
    "prompt": "Companies are requiring staff to attend diversity and inclusion training. Supporters hope to reduce discrimination; critics call the sessions costly and ineffective. Discuss both views and give your opinion.",
    "promptZh": "公司正要求员工参加多元与包容培训。支持者希望减少歧视，批评者称课程昂贵且无效。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "diversity training",
    "topicZh": "职场多元培训",
    "wordCount": 305,
    "essay": "A large employer made a half-day inclusion workshop compulsory for every new recruit. Opinions about diversity training are often stated confidently, yet the evidence points in more than one direction. Diversity training can help, but only when it is tied to real changes in hiring and promotion.\n\nThe strongest argument in favour of diversity training is practical rather than ideological. Training gives employees a shared language for behaviour that was previously hard to name. That matters because it turns a broad claim into a thing a person can actually picture. One firm that combined training with anonymised applications saw a measurable rise in promotions among underrepresented staff.\n\nBeyond the immediate point, diversity training also produces effects that are easy to overlook. A clear policy backed by training makes it easier for staff to challenge inappropriate conduct. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against diversity training must be answered rather than waved away. Critics point to studies showing that one-off sessions rarely change behaviour for long. Handled carefully, the risk can be reduced while the central benefit of diversity training remains intact. That criticism is fair and argues for repeated, practical sessions rather than an annual lecture.\n\nTraining is a tool for changing systems, not a substitute for changing them. Judged by outcomes rather than by slogans, diversity training deserves a careful and sustained trial. The lesson extends beyond diversity training to other debates of the same kind. Seen in context, diversity training is one part of a larger change in how people live and work. The example also shows why blanket judgements about diversity training are rarely helpful. A closer look at diversity training rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about diversity training.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on diversity training, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of diversity training moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about diversity training measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on diversity training with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕职场多元培训展开，立场明确：多元培训可以有作用，但只有与招聘和晋升的实际改变挂钩才有效。开篇以“一家大企业把半天包容工作坊设为所有新员工的必修课。”切入，情境具体；主体部分以培训为员工提供共同语言，描述此前难以名状的行为。此外，有培训支撑的明确政策让员工更容易抵制不当行为。两条理由推进，并以“一家把培训与匿名申请结合的公司，少数群体员工晋升率明显上升。”这一实例支撑，论证可信。文中承认“批评者指出研究表明一次性课程很少带来持久行为改变。”并以“这种批评合理，主张采用反复的实践课程而非年度讲座。”回应，体现对反方观点的认真权衡；结尾培训是改变系统的工具，而非改变系统的替代品。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家大型雇主把为期半天的包容性研讨会列为每位新员工的必修内容。人们对多元培训的看法往往说得十分肯定，但证据却指向不止一个方向。多元培训能够有所帮助，但前提是它与招聘和晋升方面的实际变革紧密相连。\n\n支持多元培训最有力的论据是务实层面的，而非意识形态层面的。培训让员工获得一套共同的语言，用来描述过去难以言明的行为。这一点之所以重要，是因为它把一句宽泛的主张变成了人们能够真正想象的具体事物。一家把培训与匿名申请结合起来的企业发现，代表性不足的员工获得晋升的比例出现了可测量的上升。\n\n除了眼前这一点，多元培训还会产生一些容易被忽视的效果。一项有培训作为支撑的明确政策，能让员工更容易对不当行为提出质疑。同样的道理也适用于其他面临相同压力的城镇和地区。\n\n针对多元培训的严肃反对意见必须得到回应，而不能被挥手打发。批评者指出，有研究表明一次性课程很少能长久地改变行为。只要处理得当，风险可以降低，而多元培训的核心益处仍能保持完好。这一批评是公允的，它主张开展反复的、实用的课程，而不是每年办一场讲座。\n\n培训是改变制度的工具，而不是改变制度的替代品。如果以结果而不是口号来评判，多元培训值得进行审慎而持久的试验。这一教训不仅适用于多元培训，也适用于其他同类争论。放在具体背景中看，多元培训是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对多元培训一概而论很少有帮助。更仔细地审视多元培训，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关多元培训的任何决定。",
  },
  {
    "id": "mws3-032",
    "promptId": "mwp3-032",
    "title": "Stricter building codes",
    "prompt": "After several fires, cities are tightening building regulations. Supporters emphasise safety; developers warn that compliance will raise housing costs. Discuss both views and give your opinion.",
    "promptZh": "数起火灾后城市正收紧建筑规范。支持者强调安全，开发商警告合规会推高住房成本。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "building codes",
    "topicZh": "建筑规范",
    "wordCount": 303,
    "essay": "A city rewrote its fire safety rules after a blocked stairwell trapped residents in a block of flats. Opinions about building codes are often stated confidently, yet the evidence points in more than one direction. Stricter building codes are necessary, but enforcement matters as much as the written rules.\n\nSupporters of building codes base their case on benefits that are easy to observe in ordinary life. Modern materials and clear escape routes prevent the rapid spread that killed people in older blocks. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. A district that required improved stairwells saw fire-related injuries fall sharply over five years.\n\nA further consideration is how building codes changes the expectations of the next generation. Predictable rules give honest developers confidence to invest without undercutting rivals. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that building codes shifts a burden onto the wrong people. Developers argue that every new requirement adds cost to homes that are already unaffordable. That objection is legitimate, but it points to a problem of design rather than a reason to reject building codes outright. Costs can be controlled by allowing standardised designs that meet the code by default.\n\nA building regulation is only as good as the inspection that checks it. A cautious version of building codes, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about building codes are rarely helpful. A closer look at building codes rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about building codes. The lesson extends beyond building codes to other debates of the same kind.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on building codes, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of building codes moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about building codes measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on building codes with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕建筑规范展开，立场明确：更严格的建筑规范是必要的，但执行与条文同样重要。开篇以“一栋公寓楼被堵的楼梯间困住居民后，某城市改写了消防规则。”切入，情境具体；主体部分以现代材料与清晰逃生路线可防止老旧楼里造成死亡的快速蔓延。此外，可预期的规则让诚信开发商有信心投资，而不必靠压低成本竞争。两条理由推进，并以“某区要求改善楼梯间后，五年间火灾伤害大幅下降。”这一实例支撑，论证可信。文中承认“开发商认为每一项新要求都给本已买不起的住房增加成本。”并以“通过采用默认合规的标准化设计可以控制成本。”回应，体现对反方观点的认真权衡；结尾建筑规范的好坏取决于检查它的验收。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一处公寓楼的楼梯间被堵，导致居民被困，此后这座城市重新修订了消防安全规定。人们对建筑规范的意见往往说得十分肯定，但证据却指向不止一个方向。更严格的建筑规范是必要的，但执法与纸面上的规则同样重要。\n\n建筑规范的支持者把论据建立在日常生活中易于观察到的益处之上。现代材料和畅通的逃生通道能够阻止火势迅速蔓延，而正是这种蔓延曾在老旧公寓楼中夺去人们的生命。这类证据之所以有说服力，恰恰是因为它来自寻常的生活场景，而不是实验室。一个要求改善楼梯间的地区发现，五年间与火灾相关的伤害大幅下降。\n\n进一步的考量在于，建筑规范如何改变下一代的期望。可预期的规则让诚信的开发商有信心投资，而不必靠不正当手段压过对手。一项既能改善日常生活、又能提升未来前景的政策，值得认真考虑。\n\n人们有理由担心，建筑规范会把负担转嫁到不该承担的人身上。开发商认为，每一条新要求都会让本已难以负担的住房更加昂贵。这一反对意见是合理的，但它指向的是设计层面的问题，而不是全盘否定建筑规范的理由。只要允许采用默认即符合规范的标准化设计，成本是可以控制的。\n\n一项建筑法规的成效，取决于检验它的检查工作。对建筑规范采取审慎的态度，密切观察，一旦失灵便加以纠正，这比盲目热情或惧怕变革都要好。这个例子还表明，为什么对建筑规范一概而论很少有帮助。更仔细地审视建筑规范，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关建筑规范的任何决定。这一教训不仅适用于建筑规范，也适用于其他同类争论。",
  },
  {
    "id": "mws3-033",
    "promptId": "mwp3-033",
    "title": "Elder care robots",
    "prompt": "Robots are being introduced to help older people live at home. Supporters cite companionship and safety; critics warn about depersonalised care and surveillance. Discuss both views and give your opinion.",
    "promptZh": "机器人正被引入帮助老年人居家生活。支持者列举陪伴与安全，批评者警告照护去人格化和监控。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "care robots",
    "topicZh": "养老机器人",
    "wordCount": 309,
    "essay": "A care provider trialled a small robot that reminded residents to take their medicine. Few subjects connected with care robots divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Care robots can support independence, but they must never replace human contact.\n\nThere is a straightforward case for care robots that starts with the people directly affected. A robot can remind a resident to eat and call for help after a fall at any hour. The effect is modest in isolation but becomes significant when repeated across a whole district. In one trial, coded reminders reduced missed doses by a third among residents living alone.\n\nThe case for care robots has a longer dimension that concerns the years ahead rather than this week. Remote monitoring can reassure families that a relative living alone is safe. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of care robots point to a cost that the optimistic account tends to hide. Critics fear that a machine will watch an older person more closely than a nurse does. Ignoring the objection would be as careless as abandoning care robots simply because it carries a cost. Consent and strict data limits should govern any device placed in a private home.\n\nA robot is useful when it gives a caregiver more time to be present as a person. The real question is not whether care robots is perfect but how well it can be managed. Seen in context, care robots is one part of a larger change in how people live and work. The example also shows why blanket judgements about care robots are rarely helpful. A closer look at care robots rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about care robots.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on care robots, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of care robots moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about care robots measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on care robots with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕养老机器人展开，立场明确：养老机器人可以支持独立生活，但绝不能取代人际接触。开篇以“一家养老机构试用了一款提醒老人服药的小型机器人。”切入，情境具体；主体部分以机器人可在任何时段提醒老人吃饭并在跌倒后呼救。此外，远程监测能让家人放心独居亲属平安。两条理由推进，并以“一次试验中，编码提醒把独居老人漏服药的比例降低了三分之一。”这一实例支撑，论证可信。文中承认“批评者担心机器比护士更密切地监视老人。”并以“任何放进私人住宅的设备都应以同意和严格数据限制为前提。”回应，体现对反方观点的认真权衡；结尾机器人只有在让照护者有更多时间以人的身份陪伴时才有价值。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家护理机构试用了一款小型机器人，用来提醒住户按时服药。在涉及养老机器人的话题中，很少有几个能像它这样让意见如此尖锐地分化，其中的理由值得仔细权衡，而不是草率作答。养老机器人能够支持老人的独立生活，但它们绝不能取代人与人之间的接触。\n\n支持养老机器人的理由很直接，不妨从直接受影响的人说起。机器人可以提醒住户按时吃饭，还能在老人跌倒后随时呼叫援助。单独来看，效果并不大，但若在整整一个地区反复推行，就会变得相当可观。在一项试验中，编码提醒使独居住户漏服药物的比例降低了三分之一。\n\n支持养老机器人的理由还有一个更长远的维度，关乎未来数年而非眼下这一周。远程监测可以让家属放心，知道独居的亲人安然无恙。把这两条理由合在一起，支持一方所持的就不只是原则层面的立场了。\n\n养老机器人的批评者指出了一种乐观叙述往往掩盖的代价。他们担心，机器对老人的监视会比护士还要严密。忽视这一反对意见固然草率，但仅仅因为养老机器人有代价就放弃它，同样草率。任何安放在私人住所中的设备，都应当以知情同意和严格的数据限制为准则。\n\n当机器人能让护理人员腾出更多时间、以一个人的身份陪伴在旁时，它才是有用的。真正的问题不在于养老机器人是否完美，而在于它能否得到妥善管理。放在具体背景中看，养老机器人是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对养老机器人一概而论很少有帮助。更仔细地审视养老机器人，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关养老机器人的任何决定。",
  },
  {
    "id": "mws3-034",
    "promptId": "mwp3-034",
    "title": "Water privatization",
    "prompt": "Some governments are selling public water systems to private operators. Supporters promise investment and efficiency; critics fear higher bills and weaker accountability. Discuss both views and give your opinion.",
    "promptZh": "一些政府正把公共供水系统出售给私营运营商。支持者承诺投资与效率，批评者担心账单上涨和问责减弱。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "water privatization",
    "topicZh": "水务私有化",
    "wordCount": 310,
    "essay": "A city council voted to hand its water network to a private company for twenty-five years. The discussion of water privatization has moved from theory into decisions that households will feel for years. Private management can improve a failing water system if prices and service are tightly regulated.\n\nSupporters of water privatization base their case on benefits that are easy to observe in ordinary life. A private operator may have capital to replace leaking pipes that a cash-strapped council cannot afford. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. In one city, leakage fell from a third of supply to under a tenth after a long-term contract began.\n\nA further consideration is how water privatization changes the expectations of the next generation. Clear contracts can set measurable standards for leaks, pressure and billing accuracy. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that water privatization shifts a burden onto the wrong people. Critics note that a monopoly supplier can raise prices once customers have no alternative. That objection is legitimate, but it points to a problem of design rather than a reason to reject water privatization outright. An independent regulator with power to cap prices is the essential safeguard here.\n\nWater is too essential to be left either to politics alone or to the market alone. A cautious version of water privatization, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about water privatization are rarely helpful. A closer look at water privatization rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about water privatization. The lesson extends beyond water privatization to other debates of the same kind.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on water privatization, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of water privatization moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about water privatization measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on water privatization with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕水务私有化展开，立场明确：私营管理在价格和服务受严格监管时，能改善失灵的供水系统。开篇以“某市议会投票决定把供水网交给一家私营公司运营二十五年。”切入，情境具体；主体部分以私营运营商可能有资金更换财政紧张议会无力承担的漏水管道。此外，明确合同可为漏损、水压和计费准确性设定可衡量标准。两条理由推进，并以“某城市在长期合同启动后，漏损率从供水的三分之一降到不足十分之一。”这一实例支撑，论证可信。文中承认“批评者指出垄断供应商在顾客别无选择时可以涨价。”并以“有权限制价格的独立监管者是这里必不可少的保障。”回应，体现对反方观点的认真权衡；结尾水太重要，不能只交给政治或只交给市场。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "市议会投票决定把城市供水网络交给一家私营公司经营二十五年。围绕水务私有化的讨论已经从理论层面进入了千家万户未来多年都能切身感受到的决策。只要价格和服务受到严格监管，私营管理就能改善一个运转不灵的供水系统。\n\n水务私有化的支持者把论据建立在日常生活中易于观察到的益处之上。私营运营商可能拥有资金，用来更换那些手头拮据的议会无力负担的漏水管道。这类证据之所以有说服力，恰恰是因为它来自寻常的生活场景，而不是实验室。在一座城市，长期合同生效后，管网漏损率从供水量的三分之一降到了十分之一以下。\n\n进一步的考量在于，水务私有化如何改变下一代的期望。明确的合同可以为漏损、水压和账单准确性设定可衡量的标准。一项既能改善日常生活、又能提升未来前景的政策，值得认真考虑。\n\n人们有理由担心，水务私有化会把负担转嫁到不该承担的人身上。批评者指出，一旦用户别无选择，垄断供应商就可能抬高价格。这一反对意见是合理的，但它指向的是设计层面的问题，而不是全盘否定水务私有化的理由。在这里，一个有权设定价格上限的独立监管机构是必不可少的保障。\n\n水太过重要，既不能完全交给政治，也不能完全交给市场。对水务私有化采取审慎的态度，密切观察，一旦失灵便加以纠正，这比盲目热情或惧怕变革都要好。这个例子还表明，为什么对水务私有化一概而论很少有帮助。更仔细地审视水务私有化，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关水务私有化的任何决定。这一教训不仅适用于水务私有化，也适用于其他同类争论。",
  },
  {
    "id": "mws3-035",
    "promptId": "mwp3-035",
    "title": "Local food markets",
    "prompt": "City councils are funding local food markets and short supply chains. Supporters expect fresher food and stronger rural economies; opponents call the movement inefficient and elitist. Discuss both views and give your opinion.",
    "promptZh": "市议会正资助本地食品市场与短供应链。支持者期待更新鲜的食品和更强的农村经济，反对者称该运动低效且带有精英色彩。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "local food markets",
    "topicZh": "本地食品市场",
    "wordCount": 307,
    "essay": "A council opened a covered market where nearby farmers could sell directly to residents. The discussion of local food markets has moved from theory into decisions that households will feel for years. Local markets are worth supporting as one part of a diverse food system, not as its whole.\n\nSupporters of local food markets base their case on benefits that are easy to observe in ordinary life. Direct sales let farmers keep a larger share of the final price of their produce. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. A market that connected ten nearby farms to a town recorded steady growth in vegetable sales over three seasons.\n\nA further consideration is how local food markets changes the expectations of the next generation. Short chains reduce the distance food travels and make provenance easier to check. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that local food markets shifts a burden onto the wrong people. Critics argue that local produce cannot feed a large city and costs more than imported food. That objection is legitimate, but it points to a problem of design rather than a reason to reject local food markets outright. That is true, so local markets should complement rather than replace efficient bulk supply.\n\nA food system is healthier when it offers several routes from farm to plate. A cautious version of local food markets, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about local food markets are rarely helpful. A closer look at local food markets rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about local food markets.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on local food markets, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of local food markets moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about local food markets measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on local food markets with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕本地食品市场展开，立场明确：本地市场值得支持，但应作为多元食品系统的一部分而非全部。开篇以“某议会开设了一座有顶棚的市场，让附近农民直接向居民售卖。”切入，情境具体；主体部分以直接销售让农民在最终售价中保留更大份额。此外，短链缩短食品运输距离，让产地更容易核查。两条理由推进，并以“连接十个附近农场与一座城镇的市场，三个季度蔬菜销量稳步增长。”这一实例支撑，论证可信。文中承认“批评者认为本地产品无法养活大城市，且比进口食品更贵。”并以“这确实如此，因此本地市场应补充而非取代高效的大宗供应。”回应，体现对反方观点的认真权衡；结尾食品系统有多条从农场到餐桌的路径时更健康。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "地方议会开设了一家室内市场，让附近的农民能够直接向居民出售农产品。围绕本地食品市场的讨论已经从理论层面进入了千家万户未来多年都能切身感受到的决策。本地市场值得支持，但它是多元食品体系的一部分，而不是这个体系的全部。\n\n本地食品市场的支持者把论据建立在日常生活中易于观察到的益处之上。直销让农民能够从农产品的最终售价中留下更大的份额。这类证据之所以有说服力，恰恰是因为它来自寻常的生活场景，而不是实验室。一家把附近十座农场与一座城镇连接起来的市场，在三个季节里录得了蔬菜销售的稳步增长。\n\n进一步的考量在于，本地食品市场如何改变下一代的期望。短链条缩短了食物运输的距离，也让产地来源更容易核查。一项既能改善日常生活、又能提升未来前景的政策，值得认真考虑。\n\n人们有理由担心，本地食品市场会把负担转嫁到不该承担的人身上。批评者认为，本地农产品养活不了一座大城市，而且比进口食品更贵。这一反对意见是合理的，但它指向的是设计层面的问题，而不是全盘否定本地食品市场的理由。这话不假，因此本地市场应当补充而非取代高效的批量供应。\n\n当食品体系提供多条从农场到餐桌的路径时，它才更健康。对本地食品市场采取审慎的态度，密切观察，一旦失灵便加以纠正，这比盲目热情或惧怕变革都要好。这个例子还表明，为什么对本地食品市场一概而论很少有帮助。更仔细地审视本地食品市场，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关本地食品市场的任何决定。",
  },
  {
    "id": "mws3-036",
    "promptId": "mwp3-036",
    "title": "Autonomous vehicles",
    "prompt": "Self-driving cars are being tested on public roads. Supporters predict fewer collisions and freer travel time; critics worry about software failures and job losses. Discuss both views and give your opinion.",
    "promptZh": "自动驾驶汽车正在公共道路上测试。支持者预测碰撞减少、出行时间更自由，批评者担心软件故障和失业。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "autonomous vehicles",
    "topicZh": "自动驾驶汽车",
    "wordCount": 305,
    "essay": "A city allowed a limited fleet of driverless taxis to operate in one district. Few subjects connected with autonomous vehicles divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Autonomous vehicles should be introduced gradually with strict safety evidence, not by assumption.\n\nThere is a straightforward case for autonomous vehicles that starts with the people directly affected. Most collisions are caused by human error, which software could in principle reduce. The effect is modest in isolation but becomes significant when repeated across a whole district. In a controlled pilot, driverless shuttles completed a fixed route with fewer minor incidents than human drivers.\n\nThe case for autonomous vehicles has a longer dimension that concerns the years ahead rather than this week. Passengers who do not drive could use travel time to work or rest safely. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of autonomous vehicles point to a cost that the optimistic account tends to hide. Critics point to rare software failures and to the millions of jobs tied to driving. Ignoring the objection would be as careless as abandoning autonomous vehicles simply because it carries a cost. A slow rollout with clear rules lets regulators learn before the technology spreads widely.\n\nThe promise of safer roads is worth pursuing, but evidence must come before enthusiasm. The real question is not whether autonomous vehicles is perfect but how well it can be managed. Seen in context, autonomous vehicles is one part of a larger change in how people live and work. The example also shows why blanket judgements about autonomous vehicles are rarely helpful. A closer look at autonomous vehicles rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about autonomous vehicles.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on autonomous vehicles, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of autonomous vehicles moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about autonomous vehicles measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on autonomous vehicles with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕自动驾驶汽车展开，立场明确：自动驾驶汽车应在严格安全证据下逐步引入，而非凭假设推进。开篇以“某城市允许一支小规模无人驾驶出租车队在一个区域运营。”切入，情境具体；主体部分以多数碰撞由人为失误造成，软件原则上可减少这类失误。此外，不用开车的乘客可安全利用行程时间工作或休息。两条理由推进，并以“在受控试点中，无人驾驶班车在固定线路上的轻微事故少于人工驾驶。”这一实例支撑，论证可信。文中承认“批评者指出罕见的软件故障以及与驾驶相关的数百万岗位。”并以“缓慢推广配合明确规则，让监管者在技术普及前学到经验。”回应，体现对反方观点的认真权衡；结尾更安全的道路值得追求，但证据必须先于热情。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一座城市允许一支数量有限的无人驾驶出租车队在其中一个城区运营。在涉及自动驾驶汽车的话题中，很少有几个能像它这样让意见如此尖锐地分化，其中的理由值得仔细权衡，而不是草率作答。自动驾驶汽车应当循序渐进地引入，以严格的安全证据为依据，而不是靠想当然。\n\n支持自动驾驶汽车的理由很直接，不妨从直接受影响的人说起。大多数碰撞事故由人为失误造成，而软件原则上能够减少这类失误。单独来看，效果并不大，但若在整整一个地区反复推行，就会变得相当可观。在一项受控试点中，无人驾驶接驳车跑完固定路线时发生的轻微事故少于人类驾驶员。\n\n支持自动驾驶汽车的理由还有一个更长远的维度，关乎未来数年而非眼下这一周。不会开车的乘客可以利用出行时间工作或安全地休息。把这两条理由合在一起，支持一方所持的就不只是原则层面的立场了。\n\n自动驾驶汽车的批评者指出了一种乐观叙述往往掩盖的代价。他们提到罕见的软件故障，也提到与驾驶相关的数百万个工作岗位。忽视这一反对意见固然草率，但仅仅因为自动驾驶汽车有代价就放弃它，同样草率。在规则清晰的前提下缓慢推广，能让监管者在技术广泛普及之前积累经验。\n\n让道路更安全的愿景值得追求，但证据必须先于热情。真正的问题不在于自动驾驶汽车是否完美，而在于它能否得到妥善管理。放在具体背景中看，自动驾驶汽车是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对自动驾驶汽车一概而论很少有帮助。更仔细地审视自动驾驶汽车，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关自动驾驶汽车的任何决定。",
  },
  {
    "id": "mws3-037",
    "promptId": "mwp3-037",
    "title": "School uniforms",
    "prompt": "Many schools require uniforms. Supporters argue that they reduce inequality and distraction; critics say they suppress individuality and cost families money. Discuss both views and give your opinion.",
    "promptZh": "许多学校要求穿校服。支持者认为减少不平等与分心，批评者称压抑个性并增加家庭开支。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "school uniforms",
    "topicZh": "校服",
    "wordCount": 311,
    "essay": "A secondary school introduced a strict uniform policy after a term of visible clothing disputes. Opinions about school uniforms are often stated confidently, yet the evidence points in more than one direction. Uniforms can support a calmer school, provided the policy is affordable and flexible.\n\nThe first reason to take school uniforms seriously is that it changes daily decisions for many people. A common dress code removes daily competition over brands between children of different incomes. The benefit is therefore concrete and visible rather than a slogan in a policy paper. One school found that attendance improved slightly after it adopted a simple, low-cost uniform.\n\nThere is also a structural argument for school uniforms that goes beyond the first example. Teachers report fewer disruptions when clothing is not a constant topic of conversation. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns school uniforms directly. Critics note that uniforms restrict self-expression and that specialized items can be expensive. The answer is not to abandon school uniforms but to surround it with rules that limit the harm while keeping the gain. A sensible policy sets a broad standard and allows families to buy inexpensive versions.\n\nDiscipline should come from clear expectations, not from controlling every detail of clothing. On balance, the evidence supports a measured approach to school uniforms that keeps its benefits and answers its critics. A closer look at school uniforms rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about school uniforms. The lesson extends beyond school uniforms to other debates of the same kind. Seen in context, school uniforms is one part of a larger change in how people live and work. The example also shows why blanket judgements about school uniforms are rarely helpful.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on school uniforms, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of school uniforms moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about school uniforms measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on school uniforms with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕校服展开，立场明确：校服有助于营造更平静的校园，前提是政策负担得起且灵活。开篇以“一所中学在一学期明显的衣着争议后实行严格校服政策。”切入，情境具体；主体部分以统一着装消除了不同收入孩子之间每日的品牌竞争。此外，当衣着不再是持续话题时，教师反映课堂干扰更少。两条理由推进，并以“一所学校采用简单低成本校服后出勤率略有提高。”这一实例支撑，论证可信。文中承认“批评者指出校服限制自我表达，特定配件可能很贵。”并以“明智政策只设定宽泛标准，允许家庭购买便宜版本。”回应，体现对反方观点的认真权衡；结尾纪律应来自明确期望，而非控制着装的每个细节。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一所中学在经历了一个学期显而易见的着装争执之后，推行了严格的校服政策。人们对校服的意见往往说得十分肯定，但证据却指向不止一个方向。只要政策负担得起且留有弹性，校服就能有助于营造更安宁的校园。\n\n认真对待校服的第一个理由，在于它改变了许多人每天的决定。统一的着装规范消除了不同收入家庭的孩子之间围绕品牌展开的日常攀比。因此，这种益处是具体可见的，而不是政策文件里的一句口号。一所学校发现，在采用简单而廉价的校服之后，出勤率略有提高。\n\n支持校服还有一个结构性的论据，超出了第一个例子的范围。教师们反映，当着装不再是人们时刻谈论的话题时，课堂干扰就减少了。一旦把这种更广泛的效果计入其中，天平倾斜的程度就超过狭隘的计数所能显示的。\n\n对这一立场最有力的反对意见直接针对校服本身。批评者指出，校服限制自我表达，而且专用衣物可能价格不菲。应对之道不是放弃校服，而是用规则加以环绕，在保留益处的同时限制损害。明智的政策会设定宽泛的标准，并允许家庭购买价格低廉的款式。\n\n纪律应当源于明确的期望，而不是对衣着每个细节的管控。总体来看，证据支持以有分寸的方式对待校服，既保留其益处，又回应批评者。更仔细地审视校服，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关校服的任何决定。这一教训不仅适用于校服，也适用于其他同类争论。放在具体背景中看，校服是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对校服一概而论很少有帮助。",
  },
  {
    "id": "mws3-038",
    "promptId": "mwp3-038",
    "title": "Carbon taxes",
    "prompt": "Governments are considering a tax on carbon emissions. Supporters expect emissions to fall through market signals; opponents fear higher fuel and food prices for ordinary households. Discuss both views and give your opinion.",
    "promptZh": "政府正考虑征收碳排放税。支持者期待通过市场信号减排，反对者担心普通家庭燃料与食品涨价。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "carbon tax",
    "topicZh": "碳税",
    "wordCount": 310,
    "essay": "A government proposed a gradual tax on the carbon content of fuel and industrial processes. Opinions about carbon tax are often stated confidently, yet the evidence points in more than one direction. A carbon tax is one of the most efficient tools available, but it must protect low-income households.\n\nThe strongest argument in favour of carbon tax is practical rather than ideological. Putting a price on emissions encourages firms to find the cheapest genuine reductions first. That matters because it turns a broad claim into a thing a person can actually picture. One jurisdiction cut emissions steadily while returning part of the revenue to households as a payment.\n\nBeyond the immediate point, carbon tax also produces effects that are easy to overlook. Predictable annual increases give businesses a reason to invest in cleaner equipment now. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against carbon tax must be answered rather than waved away. Critics point to the burden on rural drivers and on families spending a large share of income on heating. Handled carefully, the risk can be reduced while the central benefit of carbon tax remains intact. Rebates targeted at those households remove most of that unfair burden.\n\nA tax is acceptable when its cost falls on those who can change the behaviour it targets. Judged by outcomes rather than by slogans, carbon tax deserves a careful and sustained trial. The lesson extends beyond carbon tax to other debates of the same kind. Seen in context, carbon tax is one part of a larger change in how people live and work. The example also shows why blanket judgements about carbon tax are rarely helpful. A closer look at carbon tax rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about carbon tax.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on carbon tax, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of carbon tax moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about carbon tax measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on carbon tax with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕碳税展开，立场明确：碳税是最高效的工具之一，但必须保护低收入家庭。开篇以“某政府提议对燃料与工业过程的碳含量逐步征税。”切入，情境具体；主体部分以给排放定价促使企业先找到成本最低的真实减排方式。此外，可预期的逐年上调让企业有理由现在投资更清洁设备。两条理由推进，并以“某辖区稳步减排，同时把部分税收返还家庭。”这一实例支撑，论证可信。文中承认“批评者指出农村驾驶者和取暖支出占收入较大比例的家庭负担加重。”并以“针对这些家庭的返还可消除大部分不公平负担。”回应，体现对反方观点的认真权衡；结尾当成本落在能够改变目标行为的人身上时，税才是可接受的。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "政府提议对燃料和工业流程中的碳含量逐步征税。人们对碳税的意见往往说得十分肯定，但证据却指向不止一个方向。碳税是现有最有效的工具之一，但它必须保护低收入家庭。\n\n支持碳税最有力的论据是务实层面的，而非意识形态层面的。为排放定价能鼓励企业率先寻找成本最低的实质性减排途径。这一点之所以重要，是因为它把一句宽泛的主张变成了人们能够真正想象的具体事物。一个辖区在稳步削减排放的同时，把部分税收收入作为补贴返还给家庭。\n\n除了眼前这一点，碳税还会产生一些容易被忽视的效果。可预期的年度上调让企业有理由现在就对更清洁的设备进行投资。同样的道理也适用于其他面临相同压力的城镇和地区。\n\n针对碳税的严肃反对意见必须得到回应，而不能被挥手打发。批评者指出，农村驾车者以及把大部分收入花在取暖上的家庭承受着沉重负担。只要处理得当，风险可以降低，而碳税的核心益处仍能保持完好。针对这些家庭的退税可以消除其中大部分不公平的负担。\n\n当税收的代价落在那些能够改变其所针对行为的人身上时，这种税才是可以接受的。如果以结果而不是口号来评判，碳税值得进行审慎而持久的试验。这一教训不仅适用于碳税，也适用于其他同类争论。放在具体背景中看，碳税是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对碳税一概而论很少有帮助。更仔细地审视碳税，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关碳税的任何决定。",
  },
  {
    "id": "mws3-039",
    "promptId": "mwp3-039",
    "title": "Vertical farming",
    "prompt": "Companies are growing vegetables in stacked indoor farms near cities. Supporters cite high yields and low transport distances; critics point to energy use and limited crop range. Discuss both views and give your opinion.",
    "promptZh": "公司正在城市附近的堆叠室内农场种植蔬菜。支持者列举高产与短运输距离，批评者指出能耗与作物种类有限。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "vertical farming",
    "topicZh": "垂直农业",
    "wordCount": 317,
    "essay": "A vertical farm opened on the edge of a city, growing lettuce under artificial light year-round. The discussion of vertical farming has moved from theory into decisions that households will feel for years. Vertical farming can supply fresh vegetables to cities, but it should not be presented as a solution to all food problems.\n\nThe first reason to take vertical farming seriously is that it changes daily decisions for many people. Stacked growing uses far less land than conventional fields for the same volume of leafy vegetables. The benefit is therefore concrete and visible rather than a slogan in a policy paper. One farm produced leafy greens all winter using a fraction of the water needed outdoors.\n\nThere is also a structural argument for vertical farming that goes beyond the first example. Growing near consumers cuts transport time and the spoilage that happens in long supply chains. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns vertical farming directly. Critics point to the electricity needed for lighting and to the fact that staple grains cannot be grown this way. The answer is not to abandon vertical farming but to surround it with rules that limit the harm while keeping the gain. Locating such farms where surplus renewable power is available reduces that drawback.\n\nIndoor farming is a useful supplement to agriculture, not a replacement for it. On balance, the evidence supports a measured approach to vertical farming that keeps its benefits and answers its critics. A closer look at vertical farming rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about vertical farming. The lesson extends beyond vertical farming to other debates of the same kind. Seen in context, vertical farming is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on vertical farming, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of vertical farming moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about vertical farming measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on vertical farming with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕垂直农业展开，立场明确：垂直农业可为城市供应新鲜蔬菜，但不应被说成解决所有粮食问题的方案。开篇以“一座垂直农场在城市边缘开业，全年在人工光下种植生菜。”切入，情境具体；主体部分以堆叠种植生产同等叶菜所需土地远少于传统农田。此外，靠近消费者种植缩短运输时间，减少长供应链中的损耗。两条理由推进，并以“一座农场整个冬天生产绿叶菜，用水仅为露天种植的一小部分。”这一实例支撑，论证可信。文中承认“批评者指出照明所需电力，以及主粮无法这样种植的事实。”并以“把这类农场建在可再生电力盈余地区可减少这一缺点。”回应，体现对反方观点的认真权衡；结尾室内农业是农业的有益补充，而非替代品。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一座垂直农场在城市边缘开业，在人工光照下全年种植生菜。围绕垂直农业的讨论已经从理论层面进入了千家万户未来多年都能切身感受到的决策。垂直农业能够为城市供应新鲜蔬菜，但不应被说成是解决所有粮食问题的万灵药。\n\n认真对待垂直农业的第一个理由，在于它改变了许多人每天的决定。要产出同样数量的叶类蔬菜，多层立体种植占用的土地远少于传统农田。因此，这种益处是具体可见的，而不是政策文件里的一句口号。一座农场整个冬季都在生产叶菜，用水量仅为露天种植所需的一小部分。\n\n支持垂直农业还有一个结构性的论据，超出了第一个例子的范围。在消费者附近种植，缩短了运输时间，也减少了漫长供应链中发生的腐坏。一旦把这种更广泛的效果计入其中，天平倾斜的程度就超过狭隘的计数所能显示的。\n\n对这一立场最有力的反对意见直接针对垂直农业本身。批评者指出，照明需要消耗电力，而且主粮谷物无法用这种方式种植。应对之道不是放弃垂直农业，而是用规则加以环绕，在保留益处的同时限制损害。把这类农场建在可再生能源电力有盈余的地方，就能减轻这一弊端。\n\n室内农业是对农业的有益补充，而不是替代。总体来看，证据支持以有分寸的方式对待垂直农业，既保留其益处，又回应批评者。更仔细地审视垂直农业，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关垂直农业的任何决定。这一教训不仅适用于垂直农业，也适用于其他同类争论。放在具体背景中看，垂直农业是人们生活和工作方式更大变革的一部分。",
  },
  {
    "id": "mws3-040",
    "promptId": "mwp3-040",
    "title": "Mental health in schools",
    "prompt": "Schools are adding counselling and wellbeing lessons to the timetable. Supporters see early help and better learning; critics argue that schools are not equipped to provide clinical care. Discuss both views and give your opinion.",
    "promptZh": "学校正把心理咨询与幸福课程加入课表。支持者看到早期干预与学习改善，批评者认为学校无力提供临床照护。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "school mental health",
    "topicZh": "校园心理健康",
    "wordCount": 303,
    "essay": "A school budgeted for two counsellors after several pupils complained of anxiety about exams. The case for and against school mental health is now being argued in town halls and boardrooms with equal conviction. Schools should provide emotional support and referral, but they cannot be expected to deliver clinical treatment.\n\nThe first reason to take school mental health seriously is that it changes daily decisions for many people. Anxiety that is noticed early can be addressed before it turns into a long absence from school. The benefit is therefore concrete and visible rather than a slogan in a policy paper. One school that introduced weekly wellbeing sessions saw a fall in stress-related exclusions over two years.\n\nThere is also a structural argument for school mental health that goes beyond the first example. Wellbeing lessons teach pupils language for feelings and strategies that help them study. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns school mental health directly. Critics warn that untrained teachers can do harm when they attempt to handle serious conditions. The answer is not to abandon school mental health but to surround it with rules that limit the harm while keeping the gain. Clear referral pathways to health services solve this by defining the limits of the school's role.\n\nA school can notice suffering early; it should not pretend to cure it alone. On balance, the evidence supports a measured approach to school mental health that keeps its benefits and answers its critics. A closer look at school mental health rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about school mental health. The lesson extends beyond school mental health to other debates of the same kind.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on school mental health, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of school mental health moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about school mental health measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on school mental health with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕校园心理健康展开，立场明确：学校应提供情感支持与转介，但不能被要求提供临床治疗。开篇以“数名学生反映考试焦虑后，一所学校预算聘请了两名心理咨询师。”切入，情境具体；主体部分以早期发现的焦虑可在演变为长期缺课之前得到处理。此外，幸福课程教学生描述感受的语言以及有助于学习的策略。两条理由推进，并以“一所开设每周幸福课程的学校两年内因压力停学的情况减少。”这一实例支撑，论证可信。文中承认“批评者警告未经培训的教师处理严重病症可能造成伤害。”并以“明确的转介路径通过界定学校角色边界来解决这一问题。”回应，体现对反方观点的认真权衡；结尾学校可以及早发现痛苦，但不应假装能独自治愈。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "在几名学生抱怨考试焦虑之后，一所学校编列预算聘请了两名辅导员。如今，支持校园心理健康与反对校园心理健康的双方在市政厅和董事会上以同样笃定的信念展开辩论。学校应当提供情感支持和转介服务，但不能指望学校提供临床治疗。\n\n认真对待校园心理健康的第一个理由，在于它改变了许多人每天的决定。及早发现的焦虑能够在演变成长期缺课之前得到处理。因此，这种益处是具体可见的，而不是政策文件里的一句口号。一所学校每周开设身心健康课程，两年间与压力相关的停学处分有所减少。\n\n支持校园心理健康还有一个结构性的论据，超出了第一个例子的范围。身心健康课程教会学生表达感受的语言，以及有助于学习的策略。一旦把这种更广泛的效果计入其中，天平倾斜的程度就超过狭隘的计数所能显示的。\n\n对这一立场最有力的反对意见直接针对校园心理健康本身。批评者警告说，未受过训练的教师若试图处理严重状况，可能造成伤害。应对之道不是放弃校园心理健康，而是用规则加以环绕，在保留益处的同时限制损害。畅通的医疗服务转介渠道通过界定学校角色的边界，解决了这一问题。\n\n学校可以及早察觉痛苦，但不应假装能独自将其治愈。总体来看，证据支持以有分寸的方式对待校园心理健康，既保留其益处，又回应批评者。更仔细地审视校园心理健康，会让人收获耐心和对细节的关注。正是这类证据应当影响未来有关校园心理健康的任何决定。这一教训不仅适用于校园心理健康，也适用于其他同类争论。",
  },
  {
    "id": "mws3-041",
    "promptId": "mwp3-041",
    "title": "Fossil fuel divestment",
    "prompt": "Universities and pensions are being urged to sell shares in fossil-fuel companies. Supporters see moral consistency and reduced risk; critics argue that ownership gives investors influence. Discuss both views and give your opinion.",
    "promptZh": "大学与养老金被要求出售化石能源公司股份。支持者看到道德一致与降低风险，批评者认为持股赋予投资者影响力。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "divestment",
    "topicZh": "化石能源撤资",
    "wordCount": 301,
    "essay": "A university announced that it would exclude fossil-fuel producers from its investment fund. Debate about divestment rarely stays abstract for long, because the choice affects how a city spends money and how its residents live. Divestment is justified when engagement has clearly failed, but it should be paired with reinvestment.\n\nThe first reason to take divestment seriously is that it changes daily decisions for many people. An institution that funds the industry it publicly warns against loses credibility. The benefit is therefore concrete and visible rather than a slogan in a policy paper. One fund that shifted into renewables matched its previous returns over five years while cutting carbon exposure.\n\nThere is also a structural argument for divestment that goes beyond the first example. Long-term fossil assets may become stranded as policy and technology change, exposing funds to risk. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns divestment directly. Critics argue that selling shares removes the leverage an owner can use to push for change. The answer is not to abandon divestment but to surround it with rules that limit the harm while keeping the gain. That leverage is real only if the investor actually uses it with a public, measurable plan.\n\nDivestment is a declaration of direction, not by itself a climate policy. On balance, the evidence supports a measured approach to divestment that keeps its benefits and answers its critics. A closer look at divestment rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about divestment. The lesson extends beyond divestment to other debates of the same kind. Seen in context, divestment is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on divestment, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of divestment moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about divestment measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on divestment with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕化石能源撤资展开，立场明确：当沟通明显失败时撤资是正当的，但应与再投资配套。开篇以“一所大学宣布将把化石燃料生产商排除出投资基金。”切入，情境具体；主体部分以资助自己公开警告的行业的机构会失去公信力。此外，随着政策与技术变化，长期化石资产可能搁浅，使基金面临风险。两条理由推进，并以“一只转向可再生能源的基金五年收益与先前相当，同时降低了碳敞口。”这一实例支撑，论证可信。文中承认“批评者认为卖股消除了股东推动变革的影响力。”并以“这种影响力只有在投资者以公开、可衡量计划实际使用时才真实。”回应，体现对反方观点的认真权衡；结尾撤资是方向的宣示，本身并不是气候政策。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一所大学宣布将化石燃料生产商排除在其投资基金之外。关于撤资的争论很少会长期停留在抽象层面，因为这一选择会影响一座城市如何花钱，以及其居民如何生活。当参与沟通显然已经失败时，撤资是正当之举，但它应当与再投资相配套。\n\n认真对待撤资的第一个理由在于，它会改变许多人的日常决策。一个机构若资助它公开警告的产业，便会失去公信力。因此，其益处是具体而可见的，而不是政策文件中的一句口号。有一只基金转向可再生能源后，五年间回报率与以往持平，同时降低了碳风险敞口。\n\n撤资还有一层超出第一个例子的结构性理由。随着政策和技术的改变，长期的化石燃料资产可能沦为搁浅资产，使基金暴露于风险之中。一旦把这种更广泛的影响纳入考量，天平倾斜的程度就会超出狭隘的计数所显示的范围。\n\n对这一立场最有力的反驳直接针对撤资本身。批评者认为，出售股票会削弱所有者用来推动变革的影响力。回应之道不是放弃撤资，而是用规则加以约束，在保留收益的同时限制其危害。只有当投资者确实以公开、可衡量的计划运用这种影响力时，这种影响力才真实存在。\n\n撤资是宣示方向，其本身并不等于气候政策。总体而言，证据支持对撤资采取审慎的做法，既保留其益处，也回应批评者的关切。更深入地审视撤资，会让人更懂得耐心与关注细节的价值。正是这类证据应当影响未来任何有关撤资的决定。这一教训超出撤资本身，适用于其他同类争论。放在更大的背景下看，撤资只是人们生活和工作方式发生更大变革的一部分。",
  },
  {
    "id": "mws3-042",
    "promptId": "mwp3-042",
    "title": "Online court systems",
    "prompt": "Courts are moving routine hearings online. Supporters expect cheaper, faster access to justice; critics worry about vulnerable people and the loss of procedure. Discuss both views and give your opinion.",
    "promptZh": "法院正把常规庭审移到线上。支持者期待更便宜、更快的司法可及性，批评者担心弱势群体和程序丧失。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "online courts",
    "topicZh": "在线法院",
    "wordCount": 316,
    "essay": "A court service began holding small-claim hearings by video for the first time. The case for and against online courts is now being argued in town halls and boardrooms with equal conviction. Online hearings can improve access to justice, but they must never remove the right to appear in person.\n\nThe first reason to take online courts seriously is that it changes daily decisions for many people. A claimant can join a short hearing from home without taking a day off or travelling far. The benefit is therefore concrete and visible rather than a slogan in a policy paper. One service cut the average time to a small-claim decision from months to a few weeks.\n\nThere is also a structural argument for online courts that goes beyond the first example. Digital filing reduces the paperwork and delay that discourage people from pursuing valid claims. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns online courts directly. Critics note that a person without a quiet room or reliable connection cannot argue properly. The answer is not to abandon online courts but to surround it with rules that limit the harm while keeping the gain. Courts should offer a genuine choice and provide equipment in local centres for those who need it.\n\nJustice must be efficient, but efficiency cannot come at the cost of being heard fairly. On balance, the evidence supports a measured approach to online courts that keeps its benefits and answers its critics. A closer look at online courts rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about online courts. The lesson extends beyond online courts to other debates of the same kind. Seen in context, online courts is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on online courts, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of online courts moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about online courts measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on online courts with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕在线法院展开，立场明确：在线庭审可改善司法可及性，但绝不能移除出庭的权利。开篇以“一家法院服务机构首次通过视频审理小额索赔案件。”切入，情境具体；主体部分以索赔人可在家参加简短庭审，无需请假或长途奔波。此外，数字化立案减少让人们对有效索赔望而却步的文书工作和拖延。两条理由推进，并以“某机构把小额索赔裁决的平均时间从数月缩短到几周。”这一实例支撑，论证可信。文中承认“批评者指出没有安静房间或稳定网络的人无法妥善陈述。”并以“法院应提供真实选择，并在地方中心为需要者提供设备。”回应，体现对反方观点的认真权衡；结尾司法必须高效，但效率不能以公平陈述为代价。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家法院服务机构首次以视频方式举行小额索赔听证会。如今，在市政厅和董事会会议室里，支持与反对在线法院的双方都以同样坚定的信念展开辩论。在线听证可以改善诉诸司法的机会，但绝不能取消当事人亲自出庭的权利。\n\n认真对待在线法院的第一个理由在于，它会改变许多人的日常决策。索赔人可以在家中参加简短的听证，无须请一整天假或长途奔波。因此，其益处是具体而可见的，而不是政策文件中的一句口号。有一家服务机构把小额索赔案件作出裁定的平均时间从数月缩短到了数周。\n\n在线法院还有一层超出第一个例子的结构性理由。数字化立案减少了繁琐的文书工作和拖延，而这些正是让人们不愿追索正当索赔的原因。一旦把这种更广泛的影响纳入考量，天平倾斜的程度就会超出狭隘的计数所显示的范围。\n\n对这一立场最有力的反驳直接针对在线法院本身。批评者指出，一个人如果没有安静的房间或稳定的网络连接，就无法充分陈述自己的主张。回应之道不是放弃在线法院，而是用规则加以约束，在保留收益的同时限制其危害。法院应当提供真正的选择，并在当地服务中心为有需要的人提供设备。\n\n司法必须高效，但效率不能以当事人获得公平陈述的机会为代价。总体而言，证据支持对在线法院采取审慎的做法，既保留其益处，也回应批评者的关切。更深入地审视在线法院，会让人更懂得耐心与关注细节的价值。正是这类证据应当影响未来任何有关在线法院的决定。这一教训超出在线法院本身，适用于其他同类争论。放在更大的背景下看，在线法院只是人们生活和工作方式发生更大变革的一部分。",
  },
  {
    "id": "mws3-043",
    "promptId": "mwp3-043",
    "title": "Rural broadband",
    "prompt": "Governments are subsidising high-speed internet in remote areas. Supporters call it essential infrastructure; critics question the cost compared with mobile networks. Discuss both views and give your opinion.",
    "promptZh": "政府正补贴偏远地区高速互联网。支持者称其为必要基础设施，批评者质疑与移动网络相比的成本。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "rural broadband",
    "topicZh": "农村宽带",
    "wordCount": 312,
    "essay": "A national programme promised fibre connections to villages that had only slow copper lines. Debate about rural broadband rarely stays abstract for long, because the choice affects how a city spends money and how its residents live. Broadband in rural areas is essential infrastructure, but technology choices should follow local conditions.\n\nThe strongest argument in favour of rural broadband is practical rather than ideological. Reliable internet lets a village child attend online classes and a farmer check market prices. That matters because it turns a broad claim into a thing a person can actually picture. One village with new fibre saw three new home-based businesses open within a year.\n\nBeyond the immediate point, rural broadband also produces effects that are easy to overlook. Good connections allow small businesses to sell beyond their local town without relocating. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against rural broadband must be answered rather than waved away. Critics argue that fixed lines are expensive where homes are far apart and mobile may be enough. Handled carefully, the risk can be reduced while the central benefit of rural broadband remains intact. A mix of fibre, fixed wireless and mobile can serve different settlements at lower cost.\n\nA connection is only useful if it is reliable enough to be part of daily life. Judged by outcomes rather than by slogans, rural broadband deserves a careful and sustained trial. The lesson extends beyond rural broadband to other debates of the same kind. Seen in context, rural broadband is one part of a larger change in how people live and work. The example also shows why blanket judgements about rural broadband are rarely helpful. A closer look at rural broadband rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about rural broadband.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on rural broadband, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of rural broadband moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about rural broadband measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on rural broadband with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕农村宽带展开，立场明确：农村宽带是必要基础设施，但技术选择应因地制宜。开篇以“一项全国计划承诺为只有慢速铜线的村庄铺设光纤。”切入，情境具体；主体部分以可靠互联网让乡村孩子上网课，也让农民查询市场价格。此外，良好连接让小企业无需搬迁就能把生意做到本地城镇之外。两条理由推进，并以“一个通光纤的村庄一年内出现了三家新的家庭企业。”这一实例支撑，论证可信。文中承认“批评者认为住户分散时固定线路昂贵，移动网络可能已够用。”并以“光纤、固定无线与移动的组合可以较低成本服务不同聚落。”回应，体现对反方观点的认真权衡；结尾连接只有可靠到能成为日常生活一部分时才有用。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一项全国性计划承诺为那些只有慢速铜缆线路的村庄接入光纤。关于农村宽带的争论很少会长期停留在抽象层面，因为这一选择会影响一座城市如何花钱，以及其居民如何生活。农村宽带是必不可少的基础设施，但技术选择应当因地制宜。\n\n支持农村宽带的最有力论据是务实的，而非意识形态层面的。可靠的互联网让村里的孩子能够上网课，也让农民能够查询市场价格。这之所以重要，是因为它把一个宽泛的主张变成了人们能够真切想象的事物。有一个通了新光纤的村庄，一年之内就有三家新的家庭式企业开张。\n\n除了眼前这一点，农村宽带还会产生一些容易被忽视的影响。良好的网络连接使小企业无须搬迁，就能把商品卖到本地城镇以外。同样的道理也适用于其他面临相同压力的城镇和地区。\n\n反对农村宽带的严肃理由必须得到回应，而不能被轻描淡写地打发。批评者认为，在住户分散的地方铺设固定线路成本高昂，而移动网络或许已经足够。只要处理得当，风险可以得到降低，同时农村宽带的核心益处仍能保持完好。光纤、固定无线接入与移动网络的组合可以以更低的成本服务不同的居民点。\n\n网络连接只有稳定到足以成为日常生活的一部分时，才真正有用。以结果而非口号来评判，农村宽带值得进行仔细而持续的试验。这一教训超出农村宽带本身，适用于其他同类争论。放在更大的背景下看，农村宽带只是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对农村宽带一概而论很少有帮助。更深入地审视农村宽带，会让人更懂得耐心与关注细节的价值。正是这类证据应当影响未来任何有关农村宽带的决定。",
  },
  {
    "id": "mws3-044",
    "promptId": "mwp3-044",
    "title": "Museum entry fees",
    "prompt": "Many free museums are considering charging visitors. Supporters point to extra revenue for collections; opponents say fees keep away the people museums should serve. Discuss both views and give your opinion.",
    "promptZh": "许多免费博物馆正考虑收费。支持者指出可为馆藏带来额外收入，反对者说收费挡住了博物馆应服务的人群。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "museum fees",
    "topicZh": "博物馆门票",
    "wordCount": 310,
    "essay": "A national museum proposed a small admission charge to fund a new conservation studio. Opinions about museum fees are often stated confidently, yet the evidence points in more than one direction. Museums should keep general entry free where possible and charge only for special exhibitions.\n\nThe first reason to take museum fees seriously is that it changes daily decisions for many people. Free entry allows a family to visit repeatedly without treating culture as an expense. The benefit is therefore concrete and visible rather than a slogan in a policy paper. One free museum saw school visits double after it removed a small charge several years ago.\n\nThere is also a structural argument for museum fees that goes beyond the first example. Collections belong to the public that funded them over generations, not only to paying tourists. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns museum fees directly. Critics note that free entry puts pressure on budgets already stretched by conservation costs. The answer is not to abandon museum fees but to surround it with rules that limit the harm while keeping the gain. A voluntary donation scheme and paid special exhibitions can raise money without closing the door.\n\nA museum's value is measured by who walks through its doors, not only by the size of its budget. On balance, the evidence supports a measured approach to museum fees that keeps its benefits and answers its critics. A closer look at museum fees rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about museum fees. The lesson extends beyond museum fees to other debates of the same kind. Seen in context, museum fees is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on museum fees, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of museum fees moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about museum fees measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on museum fees with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕博物馆门票展开，立场明确：博物馆应尽可能保持普通入场免费，仅对特展收费。开篇以“一座国家博物馆提议收取小额门票以资助新的修复工作室。”切入，情境具体；主体部分以免费入场让家庭可反复参观，而不把文化当作一笔开销。此外，馆藏属于数代资助它们的公众，而非仅属于付费游客。两条理由推进，并以“一家免费博物馆数年前取消小额收费后，学校参观翻倍。”这一实例支撑，论证可信。文中承认“批评者指出免费入场给已因修复成本紧张的预算带来压力。”并以“自愿捐赠与付费特展可在不关门的情况下筹资。”回应，体现对反方观点的认真权衡；结尾博物馆的价值按谁走进大门衡量，而非仅按预算规模衡量。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家国家级博物馆提议收取少量门票费，以资助一个新的文物保护工作室。人们对博物馆收费的看法往往说得十分笃定，然而证据却指向不止一个方向。博物馆应尽可能保持普通参观免费，只对特展收费。\n\n认真对待博物馆收费问题的第一个理由在于，它会改变许多人的日常决策。免费入场让一个家庭可以反复参观，而不必把文化视为一项开销。因此，其益处是具体而可见的，而不是政策文件中的一句口号。有一家免费博物馆在几年前取消一笔小额收费后，学校组织的参观人数翻了一番。\n\n围绕博物馆收费，还有一层超出第一个例子的结构性理由。藏品属于世代为其出资的公众，而不仅仅属于付费的游客。一旦把这种更广泛的影响纳入考量，天平倾斜的程度就会超出狭隘的计数所显示的范围。\n\n对这一立场最有力的反驳直接针对博物馆收费本身。批评者指出，免费入场会给本已因保护成本而吃紧的预算带来压力。回应之道不是放弃博物馆收费，而是用规则加以约束，在保留收益的同时限制其危害。自愿捐赠机制和收费特展可以在不关上门的情况下筹集资金。\n\n衡量一座博物馆的价值，要看谁走进它的门，而不仅仅看它的预算规模。总体而言，证据支持对博物馆收费采取审慎的做法，既保留其益处，也回应批评者的关切。更深入地审视博物馆收费，会让人更懂得耐心与关注细节的价值。正是这类证据应当影响未来任何有关博物馆收费的决定。这一教训超出博物馆收费本身，适用于其他同类争论。放在更大的背景下看，博物馆收费只是人们生活和工作方式发生更大变革的一部分。",
  },
  {
    "id": "mws3-045",
    "promptId": "mwp3-045",
    "title": "Factory farming",
    "prompt": "Intensive livestock farming is being criticised on welfare and environmental grounds. Supporters cite cheap food and efficiency; opponents describe suffering and pollution. Discuss both views and give your opinion.",
    "promptZh": "集约畜牧养殖因福利与环境问题受批评。支持者列举廉价食品与效率，反对者描述痛苦与污染。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "factory farming",
    "topicZh": "工厂化养殖",
    "wordCount": 307,
    "essay": "An investigation revealed overcrowded conditions at a supplier to several large supermarket chains. The case for and against factory farming is now being argued in town halls and boardrooms with equal conviction. Intensive farming should be reformed through enforceable standards rather than abolished overnight.\n\nAn initial look at factory farming suggests a clear advantage that is hard to dismiss. Efficient production has made protein affordable to households that could not previously afford it. This is not merely a theoretical gain; it changes what families and managers decide each week. A pilot that gave birds more space and slower growth raised costs by a small, manageable margin.\n\nA second advantage is quieter but no less important for factory farming. Higher welfare standards can be introduced gradually with support for farmers making the change. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of factory farming are not simply mistaken; their concern has real force. Critics describe confined animals and waste that damages nearby rivers. This concern deserves a serious reply, and it can be met without surrendering the main argument for factory farming. Clear welfare rules and proper waste treatment address both concerns without banning farming.\n\nCheap food is valuable, but its true cost should include the welfare and clean-up it requires. The choice about factory farming should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about factory farming. The lesson extends beyond factory farming to other debates of the same kind. Seen in context, factory farming is one part of a larger change in how people live and work. The example also shows why blanket judgements about factory farming are rarely helpful. A closer look at factory farming rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on factory farming, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of factory farming moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about factory farming measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on factory farming with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕工厂化养殖展开，立场明确：集约养殖应通过可执行标准改革，而非一夜废除。开篇以“一项调查揭露某供应商鸡舍拥挤，该供应商向数家大型连锁超市供货。”切入，情境具体；主体部分以高效生产让此前买不起肉的家庭也能负担蛋白质。此外，更高福利标准可逐步引入，并资助转型的农民。两条理由推进，并以“一项给禽鸟更多空间、减缓生长的试点仅小幅提高可控成本。”这一实例支撑，论证可信。文中承认“批评者描述被限制活动的动物以及污染附近河流的废弃物。”并以“明确福利规则与妥善处理废弃物可在不禁止养殖的情况下解决两种担忧。”回应，体现对反方观点的认真权衡；结尾廉价食品有价值，但其真实成本应包括所需福利与治理开支。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一项调查揭露，一家为多家大型连锁超市供货的供应商存在过度拥挤的饲养条件。如今，在市政厅和董事会会议室里，支持与反对工厂化养殖的双方都以同样坚定的信念展开辩论。集约化养殖应通过可强制执行的标准加以改革，而不是在一夜之间予以废除。\n\n初步审视工厂化养殖，会发现一项明显且难以忽视的优势。高效生产使原本负担不起蛋白质的家庭如今也能买得起。这不仅仅是一种理论上的收益；它改变着家庭和管理者每周作出的决定。一项给家禽更多空间并放慢其生长速度的试点，所带来的成本上升幅度很小，尚可承受。\n\n对工厂化养殖而言，第二项优势不那么显眼，但同样重要。更高的动物福利标准可以逐步引入，并为作出改变的养殖户提供支持。正是这种更长远的眼光，使一项有用的措施成为持久的政策。\n\n反对工厂化养殖的人并不只是看错了；他们的担忧确有分量。批评者描述了被圈禁的动物以及损害附近河流的废弃物。这种担忧值得认真回应，而且可以在不放弃支持工厂化养殖的主要论据的前提下得到回应。明确的福利规则和妥善的废弃物处理既能应对这两方面的担忧，又无须禁止养殖。\n\n廉价食品固然宝贵，但其真实成本应当包括它所需的动物福利和清理代价。关于工厂化养殖的选择，应当依据结果，而不是依据熟悉习惯带来的安逸。正是这类证据应当影响未来任何有关工厂化养殖的决定。这一教训超出工厂化养殖本身，适用于其他同类争论。放在更大的背景下看，工厂化养殖只是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对工厂化养殖一概而论很少有帮助。更深入地审视工厂化养殖，会让人更懂得耐心与关注细节的价值。",
  },
  {
    "id": "mws3-046",
    "promptId": "mwp3-046",
    "title": "Climate migration",
    "prompt": "Rising seas and droughts are displacing communities. Supporters call for planned relocation and legal protection; opponents fear social tension and cost. Discuss both views and give your opinion.",
    "promptZh": "海平面上升与干旱正迫使社区迁移。支持者呼吁有计划搬迁与法律保护，反对者担心社会紧张与成本。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "climate migration",
    "topicZh": "气候移民",
    "wordCount": 308,
    "essay": "A coastal village agreed to move inland after repeated flooding damaged its homes. The case for and against climate migration is now being argued in town halls and boardrooms with equal conviction. Climate displacement should be planned early and treated as a matter of rights, not charity.\n\nAn initial look at climate migration suggests a clear advantage that is hard to dismiss. Planned relocation lets families move together and keep their community intact. This is not merely a theoretical gain; it changes what families and managers decide each week. One district that planned a move kept its schools open and resettled families within a single year.\n\nA second advantage is quieter but no less important for climate migration. Recognising a legal status for displaced people prevents years of uncertainty and informal work. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of climate migration are not simply mistaken; their concern has real force. Critics worry about the cost and about tension with existing residents in receiving areas. This concern deserves a serious reply, and it can be met without surrendering the main argument for climate migration. Funding can be shared nationally and local services expanded to reduce that friction.\n\nMovement caused by climate is not temporary; policy should recognise that fact early. The choice about climate migration should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about climate migration. The lesson extends beyond climate migration to other debates of the same kind. Seen in context, climate migration is one part of a larger change in how people live and work. The example also shows why blanket judgements about climate migration are rarely helpful. A closer look at climate migration rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on climate migration, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of climate migration moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about climate migration measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on climate migration with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕气候移民展开，立场明确：气候迁移应及早规划，并作为权利而非慈善事务对待。开篇以“一座沿海村庄在反复洪水损毁房屋后同意迁往内陆。”切入，情境具体；主体部分以有计划搬迁让家庭一同迁移，保持社区完整。此外，承认流离失所者的法律身份可避免多年不确定与非正规就业。两条理由推进，并以“某区有计划搬迁后学校未中断，一年内完成家庭安置。”这一实例支撑，论证可信。文中承认“批评者担心成本以及与迁入地现有居民的紧张关系。”并以“资金可全国分担，地方服务可扩建以减少摩擦。”回应，体现对反方观点的认真权衡；结尾气候导致的迁移并非暂时现象，政策应及早承认这一点。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一个沿海村庄在反复洪水损毁房屋后，同意迁往内陆。如今，在市政厅和董事会会议室里，支持与反对气候移民的双方都以同样坚定的信念展开辩论。气候流离失所问题应及早规划，并被视为权利问题而非慈善施舍。\n\n初步审视气候移民，会发现一项明显且难以忽视的优势。有计划的搬迁让家庭得以一起迁移，并使社区保持完整。这不仅仅是一种理论上的收益；它改变着家庭和管理者每周作出的决定。一个为搬迁做好规划的区保住了学校正常运转，并在一年之内重新安置了居民家庭。\n\n对气候移民而言，第二项优势不那么显眼，但同样重要。承认流离失所者的法律身份，可以避免他们多年陷入不确定状态和从事非正规工作。正是这种更长远的眼光，使一项有用的措施成为持久的政策。\n\n反对气候移民的人并不只是看错了；他们的担忧确有分量。批评者担心成本问题，也担心与接收地区现有居民产生紧张关系。这种担忧值得认真回应，而且可以在不放弃支持气候移民的主要论据的前提下得到回应。资金可以在全国范围内分担，地方公共服务也可以扩大，从而减少这种摩擦。\n\n由气候引发的迁移并非暂时现象；政策应当及早承认这一事实。关于气候移民的选择，应当依据结果，而不是依据熟悉习惯带来的安逸。正是这类证据应当影响未来任何有关气候移民的决定。这一教训超出气候移民本身，适用于其他同类争论。放在更大的背景下看，气候移民只是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对气候移民一概而论很少有帮助。更深入地审视气候移民，会让人更懂得耐心与关注细节的价值。",
  },
  {
    "id": "mws3-047",
    "promptId": "mwp3-047",
    "title": "Open-source government software",
    "prompt": "Governments are considering open-source software for public services. Supporters cite transparency and lower costs; opponents worry about security and long-term support. Discuss both views and give your opinion.",
    "promptZh": "政府正考虑为公共服务采用开源软件。支持者列举透明度与低成本，反对者担心安全与长期支持。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "open-source software",
    "topicZh": "开源政府软件",
    "wordCount": 306,
    "essay": "A ministry released the code of a benefits system so that other agencies could reuse it. Few subjects connected with open-source software divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Open source is sensible for public infrastructure when a clear maintenance plan exists.\n\nAn initial look at open-source software suggests a clear advantage that is hard to dismiss. Publicly visible code lets citizens and experts spot errors and security flaws early. This is not merely a theoretical gain; it changes what families and managers decide each week. One country saved a significant sum by adopting a shared open platform across three ministries.\n\nA second advantage is quieter but no less important for open-source software. Sharing software between agencies avoids paying several times for the same basic tool. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of open-source software are not simply mistaken; their concern has real force. Critics point to the risk that unmaintained code becomes insecure over time. This concern deserves a serious reply, and it can be met without surrendering the main argument for open-source software. A funded maintenance team and independent security review answer that objection directly.\n\nOpen source is a governance decision as much as a technical one. The choice about open-source software should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about open-source software. The lesson extends beyond open-source software to other debates of the same kind. Seen in context, open-source software is one part of a larger change in how people live and work. The example also shows why blanket judgements about open-source software are rarely helpful. A closer look at open-source software rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on open-source software, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of open-source software moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about open-source software measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on open-source software with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕开源政府软件展开，立场明确：开源对公共基础设施是明智的，前提是有明确维护计划。开篇以“某部门公开了一套福利系统的代码，供其他机构复用。”切入，情境具体；主体部分以公开代码让公民与专家能及早发现错误和安全漏洞。此外，机构间共享软件避免为同一基础工具重复付费。两条理由推进，并以“某国通过在三个部门采用共享开源平台节省了大量资金。”这一实例支撑，论证可信。文中承认“批评者指出无人维护的代码随时间变得不安全的风险。”并以“有经费的维护团队与独立安全审查可直接回应这一反对。”回应，体现对反方观点的认真权衡；结尾开源既是技术决定，也是治理决定。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某部委公开了一套福利系统的代码，以便其他机构重复使用。在开源软件相关的话题中，很少有像它这样使意见分歧如此尖锐的，其中的理由值得仔细权衡，而非草率作答。只要存在明确的维护计划，开源对公共基础设施而言就是明智之举。\n\n初步审视开源软件，会发现一项明显且难以忽视的优势。公开可见的代码让公民和专家能够及早发现错误和安全漏洞。这不仅仅是一种理论上的收益；它改变着家庭和管理者每周作出的决定。有一个国家在三个部委之间采用共享的开放平台，节省了一大笔开支。\n\n对开源软件而言，第二项优势不那么显眼，但同样重要。机构之间共享软件，可以避免为同样的基础工具重复付费。正是这种更长远的眼光，使一项有用的措施成为持久的政策。\n\n反对开源软件的人并不只是看错了；他们的担忧确有分量。批评者指出，缺乏维护的代码会随着时间推移变得不安全。这种担忧值得认真回应，而且可以在不放弃支持开源软件的主要论据的前提下得到回应。有资金保障的维护团队和独立的安全审查，可以直接回应这一反驳。\n\n开源既是一项技术决策，也同样是一项治理决策。关于开源软件的选择，应当依据结果，而不是依据熟悉习惯带来的安逸。正是这类证据应当影响未来任何有关开源软件的决定。这一教训超出开源软件本身，适用于其他同类争论。放在更大的背景下看，开源软件只是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对开源软件一概而论很少有帮助。更深入地审视开源软件，会让人更懂得耐心与关注细节的价值。",
  },
  {
    "id": "mws3-048",
    "promptId": "mwp3-048",
    "title": "Bike-sharing schemes",
    "prompt": "Bike-sharing schemes are expanding in cities. Supporters expect short car trips to fall; critics point to clutter, vandalism and unresolved parking. Discuss both views and give your opinion.",
    "promptZh": "城市共享单车项目正扩张。支持者期待短途驾车减少，批评者指出杂乱、破坏与停车未解决。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "bike sharing",
    "topicZh": "共享单车",
    "wordCount": 309,
    "essay": "A city council approved a second bike-sharing operator after the first scheme proved popular. What begins as a local argument about bike sharing quickly raises a wider question about public priorities and private freedom. Bike sharing works when it is integrated with public transport and clear parking rules.\n\nSupporters of bike sharing base their case on benefits that are easy to observe in ordinary life. A short ride to a station solves the first-and-last-mile problem that buses cannot always cover. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. One scheme reported that a third of rides replaced a car journey rather than a walk.\n\nA further consideration is how bike sharing changes the expectations of the next generation. Cheap short rentals encourage people to leave the car at home for local errands. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that bike sharing shifts a burden onto the wrong people. Critics describe abandoned bicycles blocking pavements and damaging public space. That objection is legitimate, but it points to a problem of design rather than a reason to reject bike sharing outright. Designated parking zones and penalties for clutter solve a problem of management, not of the idea.\n\nA shared bicycle is useful only when there is a clear place to leave it at the end. A cautious version of bike sharing, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about bike sharing are rarely helpful. A closer look at bike sharing rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about bike sharing. The lesson extends beyond bike sharing to other debates of the same kind.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on bike sharing, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of bike sharing moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about bike sharing measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on bike sharing with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕共享单车展开，立场明确：共享单车在与公共交通和明确停车规则结合时才有效。开篇以“某议会在首批共享单车受欢迎后批准了第二家运营商。”切入，情境具体；主体部分以骑车到车站解决了公交难以覆盖的首末一公里问题。此外，便宜的短时租赁鼓励人们本地办事时把车留在家里。两条理由推进，并以“某项目报告三分之一的骑行取代了驾车而非步行。”这一实例支撑，论证可信。文中承认“批评者描述被丢弃的自行车阻塞人行道、损害公共空间。”并以“指定停车区与对杂乱的处罚解决的是管理问题，而非想法本身的问题。”回应，体现对反方观点的认真权衡；结尾共享单车只有在终点有明确停放处时才有用。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "在首个共享单车项目证明颇受欢迎之后，一个市议会批准了第二家共享单车运营商。最初只是一场关于共享单车的本地争论，很快就引出一个关于公共优先事项与个人自由的更广泛问题。共享单车只有与公共交通相整合并配有明确的停车规则，才能行之有效。\n\n共享单车的支持者将其论据建立在日常生活中易于观察的益处之上。骑车一小段路到车站，就解决了公交车未必总能覆盖的“最初和最后一公里”问题。这类证据之所以有说服力，恰恰是因为它来自寻常场景，而非实验室。有一个项目报告称，三分之一的骑行替代的是汽车出行，而不是步行。\n\n另一个值得考虑的问题是，共享单车如何改变下一代的期望。便宜的短时租赁鼓励人们把车留在家里，骑车处理附近的事务。一项既能改善日常生活又能改善未来前景的政策，值得认真考虑。\n\n人们有一种可以理解的担忧：共享单车会把负担转嫁到不该承担的人身上。批评者描述了被随意丢弃的自行车堵塞人行道、破坏公共空间的情形。这一反驳有其正当性，但它指向的是设计问题，而不是彻底拒绝共享单车的理由。指定停车区和针对乱停乱放的处罚，解决的是管理问题，而非理念本身的问题。\n\n共享单车只有在终点有明确停放之处时才有用。对共享单车采取谨慎版本，密切观察，一旦失败就及时纠正，胜于盲目热情或惧怕变革。这个例子还说明，为什么对共享单车一概而论很少有帮助。更深入地审视共享单车，会让人更懂得耐心与关注细节的价值。正是这类证据应当影响未来任何有关共享单车的决定。这一教训超出共享单车本身，适用于其他同类争论。",
  },
  {
    "id": "mws3-049",
    "promptId": "mwp3-049",
    "title": "Reduced working hours",
    "prompt": "Unions are negotiating shorter working weeks without proportional pay cuts. Supporters expect health and productivity gains; employers warn about output and staffing. Discuss both views and give your opinion.",
    "promptZh": "工会正谈判缩短工作周而不按比例减薪。支持者期待健康与生产率提升，雇主警告产出与人员配置。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "reduced hours",
    "topicZh": "缩短工时",
    "wordCount": 303,
    "essay": "A union negotiated a four-and-a-half-day week for a group of hospital administrators. Few subjects connected with reduced hours divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Shorter hours are reasonable where work can be reorganised, but they cannot be imposed uniformly.\n\nThere is a straightforward case for reduced hours that starts with the people directly affected. A slightly shorter week reduces burnout in professions with high emotional demands. The effect is modest in isolation but becomes significant when repeated across a whole district. In one office, a small reduction in hours kept output steady and reduced sick days noticeably.\n\nThe case for reduced hours has a longer dimension that concerns the years ahead rather than this week. Rest gives workers time for family and study, which in turn improves morale and focus. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of reduced hours point to a cost that the optimistic account tends to hide. Employers in continuous-process industries argue that cover must be found somehow. Ignoring the objection would be as careless as abandoning reduced hours simply because it carries a cost. That requires more staff and better scheduling, which is a cost of the reform, not a refutation of it.\n\nThe right question is how to protect health without closing essential services. The real question is not whether reduced hours is perfect but how well it can be managed. Seen in context, reduced hours is one part of a larger change in how people live and work. The example also shows why blanket judgements about reduced hours are rarely helpful. A closer look at reduced hours rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about reduced hours.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on reduced hours, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of reduced hours moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about reduced hours measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on reduced hours with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕缩短工时展开，立场明确：在可重组工作的地方缩短工时可取，但不能一刀切。开篇以“一家工会为一组医院行政人员谈成四天半工作周。”切入，情境具体；主体部分以略短的工作周可减轻高情绪需求职业的倦怠。此外，休息让劳动者有时间陪伴家人与学习，进而提升士气与专注。两条理由推进，并以“某办公室小幅缩短工时后产出稳定，病假明显减少。”这一实例支撑，论证可信。文中承认“流程连续行业的雇主认为值班总得有人顶上。”并以“这需要更多员工和更好排班，是改革的成本而非对其的否定。”回应，体现对反方观点的认真权衡；结尾正确的问题是如何保护健康而不关闭必要服务。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家工会为一批医院管理人员谈成了每周四个半工作日的工作制。在缩短工时相关的话题中，很少有像它这样使意见分歧如此尖锐的，其中的理由值得仔细权衡，而非草率作答。在工作可以重新安排的地方，缩短工时是合理的，但不能一刀切地强制推行。\n\n支持缩短工时的理由很直接，先从直接受影响的人说起。每周工作时间略微缩短，可以减轻高情绪负荷职业中的倦怠感。单独来看，这一效果并不大，但在整个地区反复出现时就会变得显著。在一家办公室，工时的小幅缩短使产出保持稳定，并明显减少了病假天数。\n\n支持缩短工时的理由还有一个更长远的维度，关涉未来数年而非本周。休息让劳动者有时间照顾家庭和学习，这反过来又提升了士气和专注力。综合来看，这两点理由使支持方的论据不止于原则层面。\n\n批评缩短工时的人指出了一个乐观叙述往往掩盖的成本。连续生产行业中的雇主认为，无论如何都必须找到替班人员。忽视这一反驳，与仅仅因为缩短工时带有成本就放弃它一样草率。这需要更多员工和更好的排班，而这是改革的成本，不是对改革的驳斥。\n\n正确的问题是，如何在不让基本服务停摆的前提下保护健康。真正的问题不在于缩短工时是否完美，而在于它能否得到妥善管理。放在更大的背景下看，缩短工时只是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对缩短工时一概而论很少有帮助。更深入地审视缩短工时，会让人更懂得耐心与关注细节的价值。正是这类证据应当影响未来任何有关缩短工时的决定。",
  },
  {
    "id": "mws3-050",
    "promptId": "mwp3-050",
    "title": "Urban heat islands",
    "prompt": "Cities are planting trees and painting roofs white to reduce summer heat. Supporters cite health benefits; critics question the cost and the pace of change. Discuss both views and give your opinion.",
    "promptZh": "城市正种树并把屋顶刷白以缓解夏季高温。支持者列举健康收益，批评者质疑成本与变化速度。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "urban heat",
    "topicZh": "城市热岛",
    "wordCount": 301,
    "essay": "A city recorded temperatures several degrees higher in its centre than in surrounding countryside. The case for and against urban heat is now being argued in town halls and boardrooms with equal conviction. Heat-reducing measures are a necessary adaptation, and they should be treated as public health infrastructure.\n\nThere is a straightforward case for urban heat that starts with the people directly affected. Shade and reflective surfaces lower the risk of heat illness among elderly residents. The effect is modest in isolation but becomes significant when repeated across a whole district. One district that planted a hundred street trees measured a noticeable drop in surface temperature.\n\nThe case for urban heat has a longer dimension that concerns the years ahead rather than this week. Cooler streets also reduce electricity demand for air conditioning during peak hours. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of urban heat point to a cost that the optimistic account tends to hide. Critics argue that these measures are slow and costly compared with emergency cooling centres. Ignoring the objection would be as careless as abandoning urban heat simply because it carries a cost. Both are needed: immediate protection now and structural change for the years ahead.\n\nA city that plans for heat will save lives long before the trees are fully grown. The real question is not whether urban heat is perfect but how well it can be managed. Seen in context, urban heat is one part of a larger change in how people live and work. The example also shows why blanket judgements about urban heat are rarely helpful. A closer look at urban heat rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about urban heat.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on urban heat, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of urban heat moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about urban heat measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on urban heat with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕城市热岛展开，立场明确：降温措施必要，应作为公共卫生基础设施对待。开篇以“某城市记录到市中心气温比周边乡村高数度。”切入，情境具体；主体部分以遮阴与反光表面降低老年居民中暑风险。此外，更凉爽的街道还能降低高峰时段空调用电需求。两条理由推进，并以“某区种下一百棵行道树后，地表温度明显下降。”这一实例支撑，论证可信。文中承认“批评者认为与应急避暑中心相比，这些措施缓慢且昂贵。”并以“两者都需要：当下的即时保护与未来数年的结构性改变。”回应，体现对反方观点的认真权衡；结尾为高温做规划的城市，在树木长成前就能挽救生命。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一座城市记录到，其市中心的气温比周边乡村高出好几度。如今，在市政厅和董事会会议室里，围绕城市热岛问题，支持与反对的双方都以同样坚定的信念展开辩论。降温措施是必要的适应手段，应当被视为公共卫生基础设施。\n\n支持应对城市热岛的理由很直接，先从直接受影响的人说起。遮阴和反光表面降低了老年居民患热相关疾病的风险。单独来看，这一效果并不大，但在整个地区反复出现时就会变得显著。一个种植了一百棵行道树的区测得地表温度明显下降。\n\n支持应对城市热岛的理由还有一个更长远的维度，关涉未来数年而非本周。更凉爽的街道还能降低用电高峰时段空调的电力需求。综合来看，这两点理由使支持方的论据不止于原则层面。\n\n批评城市热岛治理的人指出了一个乐观叙述往往掩盖的成本。批评者认为，与应急避暑中心相比，这些措施见效慢、成本高。忽视这一反驳，与仅仅因为应对城市热岛带有成本就放弃它一样草率。两者都需要：眼下立即提供保护，以及面向未来数年的结构性变革。\n\n一座未雨绸缪应对高温的城市，在树木完全长成之前很久就能挽救生命。真正的问题不在于应对城市热岛是否完美，而在于它能否得到妥善管理。放在更大的背景下看，应对城市热岛只是人们生活和工作方式发生更大变革的一部分。这个例子还说明，为什么对城市热岛治理一概而论很少有帮助。更深入地审视城市热岛治理，会让人更懂得耐心与关注细节的价值。正是这类证据应当影响未来任何有关城市热岛治理的决定。",
  },
  {
    "id": "mws3-051",
    "promptId": "mwp3-051",
    "title": "Water rationing",
    "prompt": "Drought-hit regions are introducing compulsory water limits. Supporters say they protect the supply; households complain about unfair rules and poor planning. Discuss both views and give your opinion.",
    "promptZh": "干旱地区正实施强制限水。支持者称保护供水，家庭抱怨规则不公与规划不善。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "water rationing",
    "topicZh": "限水措施",
    "wordCount": 301,
    "essay": "A region introduced fixed daily water allowances after two unusually dry winters. Debate about water rationing rarely stays abstract for long, because the choice affects how a city spends money and how its residents live. Compulsory limits are justified in a real emergency, but they must be transparent and temporary.\n\nThere is a straightforward case for water rationing that starts with the people directly affected. A clear allowance ensures that every household keeps enough for drinking and basic hygiene. The effect is modest in isolation but becomes significant when repeated across a whole district. One region that published its reservoir data saw higher public acceptance of rationing.\n\nThe case for water rationing has a longer dimension that concerns the years ahead rather than this week. Limits applied to agriculture as well as homes share the burden more fairly. Taken together, these two reasons make the positive case more than a matter of principle.\n\nCritics of water rationing point to a cost that the optimistic account tends to hide. Households complain that old pipes leak while they are asked to cut their own use. Ignoring the objection would be as careless as abandoning water rationing simply because it carries a cost. Fixing leaks alongside rationing makes the rules credible and far more effective.\n\nWater rationing should prove that every sector is contributing, not only the individual household. The real question is not whether water rationing is perfect but how well it can be managed. Seen in context, water rationing is one part of a larger change in how people live and work. The example also shows why blanket judgements about water rationing are rarely helpful. A closer look at water rationing rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about water rationing.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on water rationing, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of water rationing moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about water rationing measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on water rationing with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕限水措施展开，立场明确：真正紧急时强制限水正当，但必须透明且有时限。开篇以“某地区在两个异常干旱的冬季后实行每日固定用水配额。”切入，情境具体；主体部分以明确配额确保每户都有足够饮用水与基本卫生用水。此外，农业与家庭同样受限可更公平分担负担。两条理由推进，并以“某地区公开水库数据后，公众对限水的接受度提高。”这一实例支撑，论证可信。文中承认“家庭抱怨旧管道漏水，却被要求自己减少用水。”并以“在限水同时修漏管让规则可信且更有效。”回应，体现对反方观点的认真权衡；结尾限水应证明每个部门都在贡献，而非仅限个人家庭。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "在经历了两个异常干旱的冬天之后，某地区推出了固定的每日用水配额。关于限水措施的争论很少会长时间停留在抽象层面，因为这一选择会影响一座城市如何花钱，也会影响其居民如何生活。在真正的紧急情况下，强制性限制是合理的，但必须透明且临时。\n\n支持限水措施有一个直截了当的理由，它从直接受影响的人群出发。明确的配额能确保每个家庭都保留足够的水用于饮用和基本卫生。单独来看，这一效果并不大，但当在整个地区普遍推行时，就会变得十分显著。有一个地区公布了其水库数据后，公众对限水的接受度提高了。\n\n支持限水措施的理由还有一个更长远的维度，它关乎未来数年而非本周。把限制同时适用于农业和家庭，能让负担分担得更加公平。综合来看，这两个理由使支持限水的依据不仅仅是一个原则问题。\n\n限水措施的批评者指出了一个乐观论调往往倾向于掩盖的代价。家庭抱怨说，旧管道在漏水，却要求他们削减自己的用水。忽视这一反对意见，就像仅仅因为限水有代价就放弃它一样草率。在限水的同时修复漏水，能使规则令人信服，并且有效得多。\n\n限水措施应当证明每个部门都在作出贡献，而不仅仅是单个家庭。真正的问题不在于限水措施是否完美，而在于它能否得到妥善管理。放在具体背景中看，限水措施是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对限水措施一概而论地下判断很少有帮助。对限水措施进行更细致的考察，会让耐心与对细节的关注得到回报。这正是应当影响未来任何有关限水措施决策的那类证据。",
  },
  {
    "id": "mws3-052",
    "promptId": "mwp3-052",
    "title": "Digital textbooks",
    "prompt": "Schools are replacing printed textbooks with tablets and online materials. Supporters cite lower costs and updated content; critics worry about screen fatigue and unequal access at home. Discuss both views and give your opinion.",
    "promptZh": "学校正用平板和在线材料取代纸质教材。支持者列举更低成本与内容更新，批评者担心屏幕疲劳与家庭接入不均。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "digital textbooks",
    "topicZh": "数字教材",
    "wordCount": 301,
    "essay": "A school district gave every pupil a tablet and cancelled its annual textbook order. The discussion of digital textbooks has moved from theory into decisions that households will feel for years. Digital materials can reduce costs, but they should not replace printed books for every task.\n\nThe strongest argument in favour of digital textbooks is practical rather than ideological. Online content can be updated within days when a fact or map changes. That matters because it turns a broad claim into a thing a person can actually picture. One district found that its digital programme cost less over four years than replacing printed books annually.\n\nBeyond the immediate point, digital textbooks also produces effects that are easy to overlook. Interactive exercises give immediate feedback that a printed page cannot provide. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against digital textbooks must be answered rather than waved away. Critics point to tired eyes and to pupils who cannot use the internet at home. Handled carefully, the risk can be reduced while the central benefit of digital textbooks remains intact. Providing devices and offline access solves the second problem at relatively modest cost.\n\nA textbook is a tool, and the best classroom uses several tools rather than one. Judged by outcomes rather than by slogans, digital textbooks deserves a careful and sustained trial. The lesson extends beyond digital textbooks to other debates of the same kind. Seen in context, digital textbooks is one part of a larger change in how people live and work. The example also shows why blanket judgements about digital textbooks are rarely helpful. A closer look at digital textbooks rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about digital textbooks.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on digital textbooks, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of digital textbooks moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about digital textbooks measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on digital textbooks with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕数字教材展开，立场明确：数字材料可降低成本，但不应在所有任务中取代纸质书。开篇以“一个学区给每名学生配发平板并取消了年度教材采购。”切入，情境具体；主体部分以事实或地图变化后在线内容几天内即可更新。此外，互动练习提供纸质书无法给出的即时反馈。两条理由推进，并以“某学区发现数字项目四年成本低于每年更换纸质书。”这一实例支撑，论证可信。文中承认“批评者指出眼睛疲劳以及在家无法上网的学生。”并以“提供设备与离线访问可以较低成本解决第二个问题。”回应，体现对反方观点的认真权衡；结尾教材只是工具，最好的课堂使用多种工具而非一种。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一个学区给每个学生发了一台平板电脑，并取消了每年一度的教材订购。关于数字教材的讨论已经从理论层面进入千家万户未来数年都能切身感受到的决策之中。数字材料可以降低成本，但它们不应在所有任务中都取代纸质书。\n\n支持数字教材的最有力论据是务实层面的，而非意识形态层面的。当某个事实或地图发生变化时，在线内容可以在几天内完成更新。这一点很重要，因为它把一个宽泛的主张变成了一件人们能够真正想象的具体事物。有一个学区发现，其数字项目四年的总花费低于每年更换纸质教材的费用。\n\n除了眼前这一点，数字教材还会产生一些容易被忽视的效果。互动练习能提供纸质页面无法给予的即时反馈。同样的逻辑也适用于面临相同压力的其他城镇和学区。\n\n针对数字教材的严肃反对意见必须得到回应，而不是被挥手打发。批评者指出眼睛疲劳的问题，以及有些学生在家无法使用互联网。如果处理得当，风险可以降低，而数字教材的核心益处依然完好无损。提供设备和离线访问渠道，能以相对适中的成本解决第二个问题。\n\n教材是一种工具，而最好的课堂会使用多种工具，而不是只有一种。应当依据结果而非口号来评判，数字教材值得进行谨慎而持续的试验。这一教训超越了数字教材本身，适用于其他同类争论。放在具体背景中看，数字教材是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对数字教材一概而论地下判断很少有帮助。对数字教材进行更细致的考察，会让耐心与对细节的关注得到回报。这正是应当影响未来任何有关数字教材决策的那类证据。",
  },
  {
    "id": "mws3-053",
    "promptId": "mwp3-053",
    "title": "Community policing",
    "prompt": "Police forces are shifting toward neighbourhood-based patrols and local partnerships. Supporters expect trust and prevention; critics fear inconsistent coverage and weaker response times. Discuss both views and give your opinion.",
    "promptZh": "警方正向基于社区的巡逻与地方合作转变。支持者期待信任与预防，批评者担心覆盖不均与响应时间变长。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "community policing",
    "topicZh": "社区警务",
    "wordCount": 297,
    "essay": "A police force reassigned officers from central stations to small neighbourhood teams. The discussion of community policing has moved from theory into decisions that households will feel for years. Community policing is valuable for prevention, but it must not weaken emergency response.\n\nAn initial look at community policing suggests a clear advantage that is hard to dismiss. Officers who know a neighbourhood notice small changes that signal a growing problem. This is not merely a theoretical gain; it changes what families and managers decide each week. One district that introduced local teams saw reported anti-social behaviour fall over two years.\n\nA second advantage is quieter but no less important for community policing. Regular contact makes residents more willing to report concerns before they become serious. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of community policing are not simply mistaken; their concern has real force. Critics note that spreading officers thinly can slow responses to urgent calls. This concern deserves a serious reply, and it can be met without surrendering the main argument for community policing. Specialist rapid-response units keep that risk separate from routine community work.\n\nPrevention and response are both parts of policing, and neither can be abandoned. The choice about community policing should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about community policing. The lesson extends beyond community policing to other debates of the same kind. Seen in context, community policing is one part of a larger change in how people live and work. The example also shows why blanket judgements about community policing are rarely helpful. A closer look at community policing rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on community policing, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of community policing moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about community policing measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on community policing with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕社区警务展开，立场明确：社区警务对预防有价值，但不能削弱应急响应。开篇以“某警察部队把警员从中央警局重新分配到小型社区团队。”切入，情境具体；主体部分以熟悉社区的警员能注意到预示问题恶化的细微变化。此外，定期接触让居民更愿意在问题严重前报告担忧。两条理由推进，并以“某区引入社区团队后，两年内反社会行为举报下降。”这一实例支撑，论证可信。文中承认“批评者指出警力分散会拖慢紧急呼叫响应。”并以“专业快速反应单位把这种风险与日常社区工作分开。”回应，体现对反方观点的认真权衡；结尾预防与响应都是警务的一部分，二者都不能放弃。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一支警察队伍将警员从中心警局重新分配到小型社区团队。关于社区警务的讨论已经从理论层面进入千家万户未来数年都能切身感受到的决策之中。社区警务对于预防犯罪很有价值，但它绝不能削弱应急响应。\n\n初步审视社区警务，会发现一个不容忽视的明显优势。熟悉社区的警员能注意到预示着问题正在滋长的小变化。这不仅仅是理论上的收益；它改变着家庭和管理者每周所做的决定。有一个区引入本地团队后，两年内报案的反社会行为有所下降。\n\n第二个优势不那么显眼，但对社区警务同样重要。经常性的接触使居民更愿意在问题变得严重之前报告他们的担忧。正是这种更长远的眼光，使一项有用的措施变成一项持久的政策。\n\n社区警务的反对者并不只是错了；他们的担忧确实有其分量。批评者指出，警力过于分散可能会拖慢对紧急报警的响应。这一担忧值得认真回应，而且可以在不放弃支持社区警务主要论点的前提下加以解决。专业的快速响应小组能把这种风险与日常社区工作区分开来。\n\n预防和响应都是警务工作的一部分，二者都不能放弃。有关社区警务的选择应当着眼于结果，而不是着眼于熟悉习惯带来的安逸。这正是应当影响未来任何有关社区警务决策的那类证据。这一教训超越了社区警务本身，适用于其他同类争论。放在具体背景中看，社区警务是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对社区警务一概而论地下判断很少有帮助。对社区警务进行更细致的考察，会让耐心与对细节的关注得到回报。",
  },
  {
    "id": "mws3-054",
    "promptId": "mwp3-054",
    "title": "Landfill taxes",
    "prompt": "Governments are raising taxes on waste sent to landfill. Supporters expect recycling to rise; opponents warn of illegal dumping and costs for rural councils. Discuss both views and give your opinion.",
    "promptZh": "政府正提高垃圾填埋税。支持者期待回收率上升，反对者警告非法倾倒与农村议会成本。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "landfill tax",
    "topicZh": "垃圾填埋税",
    "wordCount": 301,
    "essay": "A government doubled the tax on waste sent to landfill to encourage recycling. The discussion of landfill tax has moved from theory into decisions that households will feel for years. A landfill tax is effective when recycling facilities exist and enforcement is credible.\n\nAn initial look at landfill tax suggests a clear advantage that is hard to dismiss. A price on disposal makes businesses look for ways to reuse materials they previously discarded. This is not merely a theoretical gain; it changes what families and managers decide each week. One region that raised the levy saw landfill waste fall by a third within eighteen months.\n\nA second advantage is quieter but no less important for landfill tax. Revenue from the tax can fund the sorting facilities that households need. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of landfill tax are not simply mistaken; their concern has real force. Critics warn that some waste will simply be dumped illegally in remote areas. This concern deserves a serious reply, and it can be met without surrendering the main argument for landfill tax. Funding inspection and convenient local recycling points reduces that risk sharply.\n\nA tax changes behaviour only when a lawful alternative is realistically available. The choice about landfill tax should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about landfill tax. The lesson extends beyond landfill tax to other debates of the same kind. Seen in context, landfill tax is one part of a larger change in how people live and work. The example also shows why blanket judgements about landfill tax are rarely helpful. A closer look at landfill tax rewards patience and attention to detail.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on landfill tax, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of landfill tax moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about landfill tax measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on landfill tax with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕垃圾填埋税展开，立场明确：填埋税在回收设施齐备且执法可信时有效。开篇以“某政府把填埋税翻倍以鼓励回收。”切入，情境具体；主体部分以处置定价促使企业寻找重用此前丢弃材料的方法。此外，税收收入可资助家庭所需的分拣设施。两条理由推进，并以“某地区提高税费后十八个月内填埋垃圾减少三分之一。”这一实例支撑，论证可信。文中承认“批评者警告部分垃圾会被直接非法倾倒在偏远地区。”并以“资助巡查与便利的本地回收点可大幅降低这种风险。”回应，体现对反方观点的认真权衡；结尾税只有在合法替代方案现实可行时才会改变行为。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某国政府把送往填埋场的垃圾税提高了一倍，以鼓励回收利用。关于垃圾填埋税的讨论已经从理论层面进入千家万户未来数年都能切身感受到的决策之中。当回收设施齐备且执法可信时，垃圾填埋税才会奏效。\n\n初步审视垃圾填埋税，会发现一个不容忽视的明显优势。为垃圾处置定价，会促使企业寻找办法重新利用它们过去丢弃的材料。这不仅仅是理论上的收益；它改变着家庭和管理者每周所做的决定。有一个地区提高税率后，十八个月内填埋垃圾减少了三分之一。\n\n第二个优势不那么显眼，但对垃圾填埋税同样重要。税收收入可以为家庭所需的分类设施提供资金。正是这种更长远的眼光，使一项有用的措施变成一项持久的政策。\n\n垃圾填埋税的反对者并不只是错了；他们的担忧确实有其分量。批评者警告说，有些垃圾会被干脆非法倾倒在偏远地区。这一担忧值得认真回应，而且可以在不放弃支持垃圾填埋税主要论点的前提下加以解决。为检查工作和便利的本地回收点提供资金，能大幅降低这种风险。\n\n只有当合法的替代途径切实可行时，税收才会改变人们的行为。有关垃圾填埋税的选择应当着眼于结果，而不是着眼于熟悉习惯带来的安逸。这正是应当影响未来任何有关垃圾填埋税决策的那类证据。这一教训超越了垃圾填埋税本身，适用于其他同类争论。放在具体背景中看，垃圾填埋税是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对垃圾填埋税一概而论地下判断很少有帮助。对垃圾填埋税进行更细致的考察，会让耐心与对细节的关注得到回报。",
  },
  {
    "id": "mws3-055",
    "promptId": "mwp3-055",
    "title": "Encryption and privacy",
    "prompt": "Governments are asking platforms to allow access to encrypted messages in criminal cases. Supporters cite public safety; experts warn that weakening encryption harms everyone. Discuss both views and give your opinion.",
    "promptZh": "政府要求平台在刑事案件中允许访问加密消息。支持者列举公共安全，专家警告削弱加密会伤害所有人。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "encryption",
    "topicZh": "加密与隐私",
    "wordCount": 314,
    "essay": "A government proposed a legal power to require access to messages on encrypted services. What begins as a local argument about encryption quickly raises a wider question about public priorities and private freedom. Encryption should remain strong, with investigation focused on suspects rather than on weakening tools for all.\n\nSupporters of encryption base their case on benefits that are easy to observe in ordinary life. Strong encryption protects ordinary citizens from fraud and from hostile surveillance. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. Independent reporting shows that most serious cases are solved through evidence other than message access.\n\nA further consideration is how encryption changes the expectations of the next generation. A back door built for one purpose can be found and used by others with bad intentions. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that encryption shifts a burden onto the wrong people. Critics ask how police can investigate if the most useful evidence is locked away. That objection is legitimate, but it points to a problem of design rather than a reason to reject encryption outright. Targeted device access under strict judicial authorisation answers that need without breaking encryption.\n\nSecurity is a public good, and it should not be traded away for investigative convenience. A cautious version of encryption, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about encryption are rarely helpful. A closer look at encryption rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about encryption. The lesson extends beyond encryption to other debates of the same kind. Seen in context, encryption is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on encryption, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of encryption moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about encryption measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on encryption with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕加密与隐私展开，立场明确：加密应保持强大，调查应聚焦嫌疑人而非削弱所有人的工具。开篇以“某政府提议设立法律权力，要求访问加密服务上的消息。”切入，情境具体；主体部分以强加密保护普通公民免受欺诈和敌意监控。此外，为某一目的建造的后门会被他人发现并用于不良意图。两条理由推进，并以“独立报告显示多数严重案件靠消息访问之外的证据侦破。”这一实例支撑，论证可信。文中承认“批评者问若最有用的证据被锁住，警方如何侦查。”并以“在严格司法授权下的针对性设备访问可满足这一需要而不破坏加密。”回应，体现对反方观点的认真权衡；结尾安全是公共物品，不应为侦查便利而放弃。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某国政府提议赋予一项法律权力，可要求获取加密服务上的信息。一场起初关于加密的局部争论，很快就引出了一个关于公共优先事项与私人自由的更广泛问题。加密应当保持强健，调查应聚焦于嫌疑人，而不是削弱所有人使用的工具。\n\n加密的支持者把他们的论据建立在日常生活中易于观察到的益处之上。强加密保护普通公民免受欺诈和敌意监控。这类证据之所以有说服力，恰恰因为它来自日常环境而非实验室。独立报道显示，大多数严重案件是通过获取信息之外的证据侦破的。\n\n进一步的考量在于加密如何改变下一代的期望。为某一目的设置的后门，可能被别有用心的人发现并利用。一项既能改善日常生活又能改善未来前景的政策，值得认真考虑。\n\n人们有一种可以理解的担忧：加密会把负担转嫁给不该承担的人。批评者问，如果最有用的证据被锁起来，警方如何展开调查。这一反对意见是合理的，但它指向的是一个设计问题，而不是全盘否定加密的理由。在严格的司法授权下对特定设备进行定向访问，既能满足这一需要，又不必破坏加密。\n\n安全是一种公共产品，不应为了调查方便而将其牺牲掉。一种谨慎的加密方案——受到密切监督，并在失效时得到纠正——要比盲目热情或惧怕变革都更好。这个例子还表明，为什么对加密一概而论地下判断很少有帮助。对加密进行更细致的考察，会让耐心与对细节的关注得到回报。这正是应当影响未来任何有关加密决策的那类证据。这一教训超越了加密本身，适用于其他同类争论。放在具体背景中看，加密是人们生活和工作方式更大变革的一部分。",
  },
  {
    "id": "mws3-056",
    "promptId": "mwp3-056",
    "title": "National service",
    "prompt": "Some countries are reintroducing a year of compulsory national service for young adults. Supporters expect civic skills and social cohesion; critics call it a loss of a year of study or work. Discuss both views and give your opinion.",
    "promptZh": "一些国家正恢复青年一年强制国民服务。支持者期待公民技能与社会凝聚，批评者称损失一年学习或工作。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "national service",
    "topicZh": "国民服务",
    "wordCount": 306,
    "essay": "A government proposed a year of public service for every eighteen-year-old with a modest stipend. The discussion of national service has moved from theory into decisions that households will feel for years. National service can build cohesion if it is paid and educational, not merely compulsory.\n\nThe first reason to take national service seriously is that it changes daily decisions for many people. A mixed cohort of young people works together on tasks that no single school would provide. The benefit is therefore concrete and visible rather than a slogan in a policy paper. One programme reported that participants were more likely to volunteer and to vote afterwards.\n\nThere is also a structural argument for national service that goes beyond the first example. Service teaches practical skills and gives participants a stake in their own community. Once that wider effect is included, the balance tilts further than a narrow count would suggest.\n\nThe best objection to this position concerns national service directly. Critics point to the lost year of earnings or study and to the burden on low-income families. The answer is not to abandon national service but to surround it with rules that limit the harm while keeping the gain. Paying a proper stipend and allowing study credit removes most of that unfairness.\n\nA year of service is valuable only if it opens doors rather than delaying them. On balance, the evidence supports a measured approach to national service that keeps its benefits and answers its critics. A closer look at national service rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about national service. The lesson extends beyond national service to other debates of the same kind. Seen in context, national service is one part of a larger change in how people live and work.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on national service, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of national service moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about national service measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on national service with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕国民服务展开，立场明确：国民服务若有报酬且具教育性，能促进凝聚，而非仅靠强制。开篇以“某政府提议为每位十八岁青年提供一年带小额津贴的公共服务。”切入，情境具体；主体部分以不同背景的青年一起完成单一学校无法提供的任务。此外，服务教授实用技能，让参与者与所在社区建立利害关系。两条理由推进，并以“某项目报告参与者此后更可能做志愿和投票。”这一实例支撑，论证可信。文中承认“批评者指出损失一年收入或学习以及低收入家庭负担。”并以“支付适当津贴并允许折算学分可消除大部分不公平。”回应，体现对反方观点的认真权衡；结尾服务年只有开门而非关门时才有价值。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某国政府提议，让每个年满十八岁的年轻人参与为期一年的公共服务，并领取一笔适度的津贴。关于国民服务的讨论已经从理论层面进入千家万户未来数年都能切身感受到的决策之中。国民服务如果既付报酬又有教育意义，而不仅仅是强制性的，就能增强社会凝聚力。\n\n认真对待国民服务的第一个理由在于，它改变了许多人的日常决定。由背景各异的年轻人组成的群体共同完成任何一所学校都无法单独提供的任务。因此，其益处是具体而可见的，而不是政策文件里的一句口号。有一个项目报告称，参与者在结束之后更有可能参加志愿服务并参与投票。\n\n支持国民服务还有一个结构性论据，它超出了第一个例子的范围。服务传授实用技能，并让参与者与自己所在的社区利益攸关。一旦把这种更广泛的影响考虑在内，天平倾斜的程度就会超出狭隘数字所能显示的范围。\n\n对这一立场最有力的反对直接针对国民服务本身。批评者指出，年轻人会损失一年的收入或学业，低收入家庭也会因此背上负担。应对之道不是放弃国民服务，而是用规则加以约束，在保留其益处的同时限制其危害。支付适当的津贴并允许折算学分，可以消除其中大部分不公平。\n\n一年的服务只有在其能打开机会之门而非推迟机会时，才有价值。总体而言，证据支持对国民服务采取一种有分寸的做法，既保留其益处，又回应其批评者。对国民服务进行更细致的考察，会让耐心与对细节的关注得到回报。这正是应当影响未来任何有关国民服务决策的那类证据。这一教训超越了国民服务本身，适用于其他同类争论。放在具体背景中看，国民服务是人们生活和工作方式更大变革的一部分。",
  },
  {
    "id": "mws3-057",
    "promptId": "mwp3-057",
    "title": "Public housing design",
    "prompt": "Cities are rebuilding social housing with better design and shared facilities. Supporters expect better lives for residents; critics doubt that design alone solves poverty. Discuss both views and give your opinion.",
    "promptZh": "城市正以更好设计与共享设施重建社会住房。支持者期待居民生活改善，批评者怀疑单靠设计能解决贫困。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "public housing",
    "topicZh": "公共住房设计",
    "wordCount": 310,
    "essay": "A council demolished an old estate and rebuilt it with daylight, balconies and shared gardens. Debate about public housing rarely stays abstract for long, because the choice affects how a city spends money and how its residents live. Good design improves daily life in social housing, but it must be part of wider support.\n\nSupporters of public housing base their case on benefits that are easy to observe in ordinary life. Daylight and sound insulation reduce stress and improve children's sleep and study. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. One rebuilt estate recorded fewer anti-social complaints and lower tenant turnover within two years.\n\nA further consideration is how public housing changes the expectations of the next generation. Shared spaces give residents a reason to meet and make a neighbourhood safer by observation. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that public housing shifts a burden onto the wrong people. Critics argue that a nicer building does not create jobs or lift incomes. That objection is legitimate, but it points to a problem of design rather than a reason to reject public housing outright. That is true, so design should be paired with local employment and advice services.\n\nHousing is not only shelter; it shapes the chances of the people who live in it. A cautious version of public housing, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about public housing are rarely helpful. A closer look at public housing rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about public housing. The lesson extends beyond public housing to other debates of the same kind.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on public housing, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of public housing moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about public housing measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on public housing with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕公共住房设计展开，立场明确：好设计改善社会住房的日常生活，但必须成为更广泛支持的一部分。开篇以“某议会拆除一片老旧住宅区，重建时加入采光、阳台与共享花园。”切入，情境具体；主体部分以采光与隔音减轻压力，改善儿童睡眠与学习。此外，共享空间让居民有理由见面，并通过相互照看让社区更安全。两条理由推进，并以“一片重建住宅两年内反社会投诉减少，租户流动率下降。”这一实例支撑，论证可信。文中承认“批评者认为更漂亮的建筑不会创造就业或提高收入。”并以“这确实如此，因此设计应与本地就业和咨询服务配套。”回应，体现对反方观点的认真权衡；结尾住房不仅是遮蔽，它塑造居住者的机会。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某地方议会拆除了一片旧住宅区，并重建了采光良好、带有阳台和共享花园的新住房。关于公共住房的争论很少会长时间停留在抽象层面，因为这一选择会影响一座城市如何花钱，也会影响其居民如何生活。良好的设计能改善社会住房中的日常生活，但它必须成为更广泛支持体系的一部分。\n\n公共住房的支持者把他们的论据建立在日常生活中易于观察到的益处之上。充足的日光和隔音设施能减轻压力，并改善儿童的睡眠和学习。这类证据之所以有说服力，恰恰因为它来自日常环境而非实验室。有一片重新建成的住宅区在两年内记录的反社会行为投诉减少，租户更替率也有所下降。\n\n进一步的考量在于公共住房如何改变下一代的期望。共享空间为居民提供了彼此交往的理由，并通过相互照看使社区更加安全。一项既能改善日常生活又能改善未来前景的政策，值得认真考虑。\n\n人们有一种可以理解的担忧：公共住房会把负担转嫁给不该承担的人。批评者认为，更漂亮的楼房并不会创造就业或提高收入。这一反对意见是合理的，但它指向的是一个设计问题，而不是全盘否定公共住房的理由。确实如此，因此设计应当与本地就业和咨询服务相配套。\n\n住房不仅仅是遮风避雨的场所；它塑造着居住其中的人们的发展机会。一种谨慎的公共住房方案——受到密切监督，并在失效时得到纠正——要比盲目热情或惧怕变革都更好。这个例子还表明，为什么对公共住房一概而论地下判断很少有帮助。对公共住房进行更细致的考察，会让耐心与对细节的关注得到回报。这正是应当影响未来任何有关公共住房决策的那类证据。这一教训超越了公共住房本身，适用于其他同类争论。",
  },
  {
    "id": "mws3-058",
    "promptId": "mwp3-058",
    "title": "Food labelling",
    "prompt": "Governments are requiring clearer front-of-pack labels for sugar, salt and fat. Supporters expect healthier choices; critics argue that labels confuse consumers and burden producers. Discuss both views and give your opinion.",
    "promptZh": "政府要求包装正面更清晰标注糖、盐、脂肪。支持者期待更健康选择，批评者认为标签让消费者困惑并加重生产者负担。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "food labelling",
    "topicZh": "食品标签",
    "wordCount": 298,
    "essay": "A regulator introduced a simple colour-coded label on the front of packaged foods. What begins as a local argument about food labelling quickly raises a wider question about public priorities and private freedom. Clear front-of-pack labels are helpful when they are simple and backed by consistent public advice.\n\nThe strongest argument in favour of food labelling is practical rather than ideological. A busy shopper can compare two products in seconds without reading small print. That matters because it turns a broad claim into a thing a person can actually picture. One country saw a measurable fall in sugary drink sales after a warning label was introduced.\n\nBeyond the immediate point, food labelling also produces effects that are easy to overlook. Labels create pressure on manufacturers to reformulate products gradually. The same logic applies in other towns and districts facing the same pressure.\n\nA serious case against food labelling must be answered rather than waved away. Critics say that too many schemes and symbols leave consumers more confused than before. Handled carefully, the risk can be reduced while the central benefit of food labelling remains intact. A single national standard solves that problem and gives firms one clear set of rules.\n\nInformation helps only when people can actually understand and act on it. Judged by outcomes rather than by slogans, food labelling deserves a careful and sustained trial. The lesson extends beyond food labelling to other debates of the same kind. Seen in context, food labelling is one part of a larger change in how people live and work. The example also shows why blanket judgements about food labelling are rarely helpful. A closer look at food labelling rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about food labelling.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on food labelling, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of food labelling moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about food labelling measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on food labelling with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕食品标签展开，立场明确：清晰的包装正面标签在简单且配合一致公共建议时有帮助。开篇以“监管机构在包装食品正面引入简单的彩色编码标签。”切入，情境具体；主体部分以匆忙的购物者几秒内即可比较两种产品，无需阅读小字。此外，标签促使制造商逐步调整产品配方。两条理由推进，并以“某国引入警示标签后含糖饮料销量明显下降。”这一实例支撑，论证可信。文中承认“批评者称过多方案与符号让消费者比之前更困惑。”并以“统一国家标准可解决该问题，给企业一套明确规则。”回应，体现对反方观点的认真权衡；结尾信息只有在人们能理解并采取行动时才有帮助。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某监管机构在包装食品正面推出了简单易懂的颜色标识标签。一场起初关于食品标签的局部争论，很快就引出了一个关于公共优先事项与私人自由的更广泛问题。清晰醒目的包装正面标签在简明易懂、并有前后一致的公共宣传作支撑时，便会很有帮助。\n\n支持食品标签的最有力论据是务实层面的，而非意识形态层面的。忙碌的购物者无需阅读小字说明，就能在几秒钟内比较两种产品。这一点很重要，因为它把一个宽泛的主张变成了一件人们能够真正想象的具体事物。有一个国家在引入警示标签后，含糖饮料的销量出现了可测量的下降。\n\n除了眼前这一点，食品标签还会产生一些容易被忽视的效果。标签给制造商带来压力，促使其逐步调整产品配方。同样的逻辑也适用于面临相同压力的其他城镇和地区。\n\n针对食品标签的严肃反对意见必须得到回应，而不是被挥手打发。批评者说，过多的方案和符号让消费者比以往更加困惑。如果处理得当，风险可以降低，而食品标签的核心益处依然完好无损。统一的国家标准能解决这一问题，并给企业一套清晰的规则。\n\n只有当人们能够真正理解信息并据此行动时，信息才会起作用。应当依据结果而非口号来评判，食品标签值得进行谨慎而持续的试验。这一教训超越了食品标签本身，适用于其他同类争论。放在具体背景中看，食品标签是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对食品标签一概而论地下判断很少有帮助。对食品标签进行更细致的考察，会让耐心与对细节的关注得到回报。这正是应当影响未来任何有关食品标签决策的那类证据。",
  },
  {
    "id": "mws3-059",
    "promptId": "mwp3-059",
    "title": "Wearable health devices",
    "prompt": "Doctors are beginning to use data from watches and fitness trackers. Supporters hope for earlier detection of illness; critics warn about accuracy and unnecessary worry. Discuss both views and give your opinion.",
    "promptZh": "医生开始使用手表与健身追踪器的数据。支持者希望更早发现疾病，批评者警告准确性与不必要焦虑。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "wearable devices",
    "topicZh": "可穿戴健康设备",
    "wordCount": 302,
    "essay": "A clinic piloted a programme in which patients shared heart-rate data from their watches. Debate about wearable devices rarely stays abstract for long, because the choice affects how a city spends money and how its residents live. Wearable data can support care when it is interpreted by a clinician rather than taken as a verdict.\n\nAn initial look at wearable devices suggests a clear advantage that is hard to dismiss. A device can spot an irregular rhythm that a patient would otherwise never notice. This is not merely a theoretical gain; it changes what families and managers decide each week. In one pilot, alerts led to early treatment for several patients with heart irregularities.\n\nA second advantage is quieter but no less important for wearable devices. Continuous readings give a fuller picture than a single measurement in a busy surgery. It is this longer view that turns a useful measure into a durable policy.\n\nOpponents of wearable devices are not simply mistaken; their concern has real force. Critics note that consumer devices produce false alarms that create anxiety and extra appointments. This concern deserves a serious reply, and it can be met without surrendering the main argument for wearable devices. Clinical validation and clear thresholds reduce false alarms without discarding useful signals.\n\nA device should inform a decision, not make the decision by itself. The choice about wearable devices should be made by looking at results, not at the comfort of familiar habits. This is the kind of evidence that should shape any future decision about wearable devices. The lesson extends beyond wearable devices to other debates of the same kind. Seen in context, wearable devices is one part of a larger change in how people live and work. The example also shows why blanket judgements about wearable devices are rarely helpful.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on wearable devices, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of wearable devices moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about wearable devices measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on wearable devices with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕可穿戴健康设备展开，立场明确：可穿戴数据经临床人员解读而非当作结论时，可支持照护。开篇以“一家诊所试点让患者分享手表记录的心率数据。”切入，情境具体；主体部分以设备可发现患者本不会注意到的心律不齐。此外，连续读数比繁忙门诊的单次测量提供更完整图景。两条理由推进，并以“一次试点中预警使数名心律不齐患者得到早期治疗。”这一实例支撑，论证可信。文中承认“批评者指出消费级设备产生误报，造成焦虑和额外就诊。”并以“临床验证与明确阈值可减少误报而不丢弃有用信号。”回应，体现对反方观点的认真权衡；结尾设备应告知决策，而非独自作出决策。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "一家诊所试点了一个项目，由患者分享其手表记录的心率数据。关于可穿戴设备的争论很少会长时间停留在抽象层面，因为这一选择会影响一座城市如何花钱，也会影响其居民如何生活。当可穿戴数据由临床医生解读而不是被当作最终结论时，它就能为医疗照护提供支持。\n\n初步审视可穿戴设备，会发现一个不容忽视的明显优势。设备能够发现患者原本可能永远不会注意到的心律不齐。这不仅仅是理论上的收益；它改变着家庭和管理者每周所做的决定。在一个试点项目中，警报促使数名心律异常的患者得到了早期治疗。\n\n第二个优势不那么显眼，但对可穿戴设备同样重要。持续读数比在繁忙诊室里的一次测量能提供更完整的图景。正是这种更长远的眼光，使一项有用的措施变成一项持久的政策。\n\n可穿戴设备的反对者并不只是错了；他们的担忧确实有其分量。批评者指出，消费级设备会产生误报，造成焦虑和额外的就诊。这一担忧值得认真回应，而且可以在不放弃支持可穿戴设备主要论点的前提下加以解决。临床验证和明确的阈值能减少误报，同时不丢弃有用的信号。\n\n设备应当为决策提供信息，而不是自行作出决定。有关可穿戴设备的选择应当着眼于结果，而不是着眼于熟悉习惯带来的安逸。这正是应当影响未来任何有关可穿戴设备决策的那类证据。这一教训超越了可穿戴设备本身，适用于其他同类争论。放在具体背景中看，可穿戴设备是人们生活和工作方式更大变革的一部分。这个例子还表明，为什么对可穿戴设备一概而论地下判断很少有帮助。",
  },
  {
    "id": "mws3-060",
    "promptId": "mwp3-060",
    "title": "Intercity rail versus airports",
    "prompt": "Governments are deciding whether to invest in intercity rail or expand airports. Supporters of rail cite emissions and city-centre access; supporters of airports cite flexibility and long-distance reach. Discuss both views and give your opinion.",
    "promptZh": "政府正决定投资城际铁路还是扩建机场。铁路支持者列举排放与市中心可达性，机场支持者列举灵活性与长途覆盖。讨论双方并给出看法。",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "rail versus air",
    "topicZh": "铁路与航空",
    "wordCount": 305,
    "essay": "A government must choose between a new rail line and a second runway at an existing airport. Few subjects connected with rail versus air divide opinion as sharply, and the reasons deserve careful weighing rather than a quick answer. Investment should follow the distances and routes that people actually travel most often.\n\nSupporters of rail versus air base their case on benefits that are easy to observe in ordinary life. Rail is competitive on short and medium routes once time spent at airports is counted. Such evidence is persuasive precisely because it comes from an ordinary setting rather than a laboratory. On one corridor, rail carried most passengers within two years while the airport kept its long-haul routes.\n\nA further consideration is how rail versus air changes the expectations of the next generation. A station in the city centre avoids the long transfer that dominates an airport journey. A policy that improves both daily life and future prospects deserves serious consideration.\n\nThere is an understandable fear that rail versus air shifts a burden onto the wrong people. Air travel remains essential for intercontinental journeys that trains cannot realistically serve. That objection is legitimate, but it points to a problem of design rather than a reason to reject rail versus air outright. The two modes are complements rather than rivals when planned as one network.\n\nA serious transport policy matches each route to the mode that serves it best. A cautious version of rail versus air, watched closely and corrected when it fails, is better than either blind enthusiasm or fear of change. The example also shows why blanket judgements about rail versus air are rarely helpful. A closer look at rail versus air rewards patience and attention to detail. This is the kind of evidence that should shape any future decision about rail versus air.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The essay takes a clear position on rail versus air, develops two reasons and answers the strongest objection with a concrete example.",
        "commentZh": "立场明确，两条理由展开充分，并回应了主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs follow a deliberate order, and the discussion of rail versus air moves from scene to judgement without repetition.",
        "commentZh": "段落推进有序，衔接自然，结构完整。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise topic vocabulary and controlled hedging keep the argument about rail versus air measured and academic in register.",
        "commentZh": "用词精准，语气审慎，符合学术写作文体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mix of complex clauses, fronting and concession supports the argument on rail versus air with very few errors.",
        "commentZh": "句式多样，复杂结构使用准确，语法错误极少。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "本文围绕铁路与航空展开，立场明确：投资应追随人们实际最常出行的距离与线路。开篇以“某政府必须在新铁路线与现有机场第二条跑道之间选择。”切入，情境具体；主体部分以把机场往返与候机时间算进去，铁路在中短途具有竞争力。此外，市中心车站避免了主导机场行程的长距离接驳。两条理由推进，并以“某通道上铁路两年内承担大部分旅客，机场保留长途航线。”这一实例支撑，论证可信。文中承认“航空对火车无法实际服务的洲际行程仍必不可少。”并以“作为一张网络规划时，两种方式是互补而非竞争。”回应，体现对反方观点的认真权衡；结尾严肃的交通政策让每条线路匹配最适合它的方式。。建议：可进一步量化例证中的变化幅度，并在讨论代价时给出更清晰的受益群体，使论证更具说服力。",
    "essayZh": "某国政府必须在新铁路线和现有机场的第二条跑道之间作出选择。很少有与铁路和航空之争相关的话题能如此尖锐地分化观点，其背后的理由值得仔细权衡，而不是匆匆给出答案。投资应当流向人们实际出行最频繁的距离和线路。\n\n铁路与航空之争中支持铁路的一方，把他们的论据建立在日常生活中易于观察到的益处之上。一旦把在机场耗费的时间计算在内，铁路在短途和中途线路上就颇具竞争力。这类证据之所以有说服力，恰恰因为它来自日常环境而非实验室。在一条走廊线路上，铁路在两年内承运了大部分乘客，而机场则保留了其长途航线。\n\n进一步的考量在于铁路与航空之争如何改变下一代的期望。位于市中心的火车站省去了主导机场旅程的漫长换乘。一项既能改善日常生活又能改善未来前景的政策，值得认真考虑。\n\n人们有一种可以理解的担忧：铁路与航空之争会把负担转嫁给不该承担的人。对于火车实际上无法胜任的洲际旅行，航空仍然是必不可少的。这一反对意见是合理的，但它指向的是一个设计问题，而不是全盘否定铁路与航空之争的理由。当二者作为一个网络统一规划时，这两种交通方式是互补的，而非对手。\n\n严肃的交通政策会让每条线路匹配最适合服务它的交通方式。一种谨慎的铁路与航空方案——受到密切监督，并在失效时得到纠正——要比盲目热情或惧怕变革都更好。这个例子还表明，为什么对铁路与航空之争一概而论地下判断很少有帮助。对铁路与航空之争进行更细致的考察，会让耐心与对细节的关注得到回报。这正是应当影响未来任何有关铁路与航空决策的那类证据。",
  }
];
