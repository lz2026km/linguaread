// Content workstream (v7.1.45): 60 original C1/C2 model essays with
// bilingual prompts, faithful Chinese translations, four rubric criteria and
// specific Chinese feedback. Every essay is written individually for its
// prompt, is 280-380 words long and carries no shared template sentence.
import type { ModelEssay } from './mega-writing-samples';

export interface ModelEssayC1C2 extends ModelEssay {
  essayZh: string;
}

export const megaWritingSamples4: ModelEssayC1C2[] = [
  {
    "id": "mws4-001",
    "promptId": "mwp4-001",
    "title": "Cycle Lanes: Cost or Investment?",
    "prompt": "Some residents argue that building protected cycle lanes takes road space from cars and wastes public money. Others say safe cycling reduces congestion, pollution and health costs. Discuss both views and give your own opinion.",
    "promptZh": "一些居民认为，修建受保护的自行车道占用了汽车道路空间，浪费公共资金。另一些人说安全的骑行能减少拥堵、污染和医疗开支。讨论双方观点并给出你的看法。",
    "type": "discussion-essay",
    "level": "C1",
    "topic": "urban cycling",
    "topicZh": "城市骑行",
    "essay": "Few transport decisions provoke as much argument in a city as removing a lane from cars to make room for bicycles. Drivers point to congestion and lost parking; cyclists point to safety and cleaner air. The disagreement is real, but it is often framed as a contest between two fixed groups rather than a question about what kind of street and city a community wants.\n\nThe case against protected lanes is not merely selfish. In towns where most journeys are longer than a comfortable cycle ride, taking road space can lengthen car journeys for tradespeople and parents. Shops on busy streets sometimes fear that fewer parking spaces will reduce takings. If lanes are built badly, empty and badly connected, they can deserve the criticism they receive, because paint on a road does not protect a nervous rider.\n\nYet the evidence from cities that have built complete networks is hard to ignore. Protected lanes raise the number of people who cycle, including older people and parents with children, and that shift reduces short car trips, noise and exhaust emissions. It also improves public health, since regular cycling lowers the risk of heart disease and costs the health service far less than traffic injuries. Experience from Seville, Seville's new lanes, and Paris suggests that shopkeepers often overestimate lost trade while underestimating the customers who arrive on foot or by bike.\n\nMy own view is that protected lanes are an investment, not a subsidy for a hobby. However, they earn public support only when planners design them as part of a connected network, keep deliveries moving, and listen to residents on streets that will change. A single lane that ends at a dangerous junction helps nobody; a well-planned route makes cycling a realistic choice for ordinary families. The debate should therefore focus not on whether cars or bicycles deserve the street, but on how to make the street work for everyone who uses it.",
    "essayZh": "在城市里，很少有什么交通决定比把一条车道从汽车手中划给自行车更能引发争论。司机说拥堵和停车位损失，骑车人说安全和清洁空气。分歧确实存在，但它常被框定为两个固定群体之争，而不是关于社区想要什么样的街道和城市的问题。\n\n反对专用车道的理由并非全然自私。在大多数出行距离超过舒适骑行范围的城镇，占用道路空间可能让技工和接送孩子的家长开车更久。繁忙街道上的店铺有时担心停车位减少会拉低收入。如果车道修得糟糕、空荡且连接不畅，它们就该受到批评，因为路上的油漆并不能保护紧张的骑行者。\n\n然而来自建成完整网络城市的证据难以忽视。受保护车道提高了骑车人数，包括老年人和带孩子的父母，这种转变减少了短途开车出行、噪音和尾气排放。它也改善公共健康，因为经常骑车降低心脏病风险，给医疗系统带来的负担远低于交通伤害。塞维利亚和巴黎的经验表明，店主常高估流失的生意，却低估步行或骑车到来的顾客。\n\n我自己的看法是，受保护车道是一项投资，而不是对爱好的补贴。然而只有规划者把车道设计成连通的网络、保障货运畅通、并倾听街道将发生变化的居民意见时，它们才能赢得公众支持。一条在危险路口终止的孤立车道帮不了任何人；规划良好的路线让骑车成为普通家庭切实可行的选择。因此，争论的焦点不应是汽车或自行车更配得上街道，而是如何让街道服务于每一位使用者。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and a clear, qualified opinion is given.",
        "commentZh": "双方观点得到公正呈现，并给出明确且有条件的个人看法。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Paragraphs progress logically from objection to evidence to judgement; linking is natural.",
        "commentZh": "段落从反对理由推进到证据再到判断，衔接自然。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise vocabulary such as subsidy, connected network and overestimate is used well.",
        "commentZh": "恰当使用 subsidy、connected network、overestimate 等准确词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Complex sentences are accurate; a few phrases such as 'Experience from Seville, Seville's new lanes' are clumsy.",
        "commentZh": "复杂句基本准确，但个别短语如 'Experience from Seville, Seville's new lanes' 表达重复。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章结构完整，正反论证平衡，并提出了“连通网络”这一具体主张，结论有说服力。塞维利亚例证处的表达重复（Seville 连续出现），建议改为“Experience from Seville and Paris suggests...”。可再补充一个具体数据或规划细节，让论证更扎实。",
    "wordCount": 321
  },
  {
    "id": "mws4-002",
    "promptId": "mwp4-002",
    "title": "The Limits of Remote Learning",
    "prompt": "During recent years many schools and universities offered classes online. Some people now believe that remote learning should replace traditional classrooms for older students. To what extent do you agree or disagree?",
    "promptZh": "近年来许多学校与大学提供在线课程。如今一些人认为，对高年级学生而言远程学习应取代传统课堂。你在多大程度上同意或不同意？",
    "type": "opinion-essay",
    "level": "C1",
    "topic": "remote learning",
    "topicZh": "远程学习",
    "essay": "Online classes have clear advantages for older students: they remove commuting costs, allow flexibility for those who work, and give access to courses from distant specialists. Yet the argument that remote learning should replace the classroom goes much too far. It mistakes a useful option for a complete education.\n\nThe first problem is social and intellectual isolation. A recorded lecture can deliver information, but discussion is where students test an argument and discover the limits of their own understanding. When a seminar becomes a gallery of silent screens, quieter students may disappear entirely, while those who dominate find it easier to talk over others. A well-run classroom is not simply a broadcast; it is a community with shared standards and obligations.\n\nThe second problem concerns practical subjects and teachers' knowledge of learners. A biology class needs microscopes and careful supervision; a nursing course needs practice with patients. Online tools can simulate demonstrations, but they cannot fully replace the experience of handling equipment or working in a team under the eye of an experienced instructor. Online platforms also produce data about attention and progress, yet a continuous stream of clicks and scores can distract teachers rather than inform them.\n\nFinally, equal access cannot be assumed. Students in crowded homes or poor internet areas fall behind, so shifting entirely online may deepen social inequalities. A laptop and a quiet room are not distributed equally, and a screen cannot notice that a pupil has stopped asking questions.\n\nI therefore disagree that remote learning should replace face-to-face teaching. Blended courses that combine the flexibility of online materials with regular classroom contact offer a more promising model. Digital resources should broaden access, not become an excuse to withdraw the human relationships on which education depends.",
    "essayZh": "在线课程对高年级学生有明显优势：省去通勤费用、允许打工者灵活安排，并让人接触远方专家的课程。然而认为远程学习应取代课堂的观点走得太远。它把一种有用的选项误当成完整的教育。\n\n第一个问题是社交与智识上的孤立。录播课能传递信息，但讨论才是学生检验论证、发现自身理解局限的地方。当研讨课变成一片沉默屏幕的画廊，较安静的学生可能完全消失，而爱发言的人更容易压过别人。良好的课堂不只是广播，而是拥有共同标准和责任的共同体。\n\n第二个问题涉及实践学科与教师对学习者的了解。生物课需要显微镜和细致监管，护理课程需要接触病人。在线工具可以模拟演示，却无法完全替代在经验丰富的教师眼皮下操作设备或团队协作的经历。在线平台还会产生关于注意力和进度的数据，但源源不断的点击和分数可能让老师分心，而非提供有用信息。\n\n最后，平等接触不能想当然。居住拥挤或网络较差地区的学生会落后，因此完全转向线上可能加深社会不平等。笔记本电脑和安静的房间并非平均分配，屏幕也无法察觉一个学生已经不再提问。\n\n因此我不同意远程学习应取代面对面教学。把在线材料的灵活性与定期课堂接触结合起来的混合课程更有前景。数字资源应扩大学习机会，而不是成为抽掉教育所依赖的人际关系的借口。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Takes a clear position and develops three distinct reasons with examples.",
        "commentZh": "立场明确，提出三个不同理由并配有例子。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Clear paragraphing and effective signposting such as 'The first problem' and 'Finally'.",
        "commentZh": "分段清晰，使用“第一个问题”“最后”等有效路标词。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Natural collocations such as 'broaden access' and 'deepen inequalities'.",
        "commentZh": "使用 broaden access、deepen inequalities 等自然搭配。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Good variety of clause structures; occasional overuse of semicolons.",
        "commentZh": "从句结构多样，个别地方分号稍多。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "论证有条理，从孤立、实践学科、平等机会三方面展开，结论提出混合式学习作为替代方案，回应了题目。改进建议：第一段中 'Online platforms also produce data...' 一句偏离“实践学科”主题，可移到单独讨论技术局限处，或删去以保持段落统一。",
    "wordCount": 290
  },
  {
    "id": "mws4-003",
    "promptId": "mwp4-003",
    "title": "Cutting Packaging Waste in Supermarkets",
    "prompt": "Supermarkets wrap far too much food in plastic, according to many shoppers, while retailers say packaging protects products and reduces food waste. What are the main causes of excessive packaging, and what measures could reduce it?",
    "promptZh": "许多购物者认为超市把太多食品包在塑料里，而零售商说包装能保护商品并减少食物浪费。过度包装的主要原因是什么？可以采取哪些措施来减少？",
    "type": "problem-solution",
    "level": "C1",
    "topic": "packaging waste",
    "topicZh": "包装浪费",
    "essay": "A modern supermarket offers peppers sealed in plastic, apples in trays and crisps in bags within bags. Customers complain about the mountain of wrapping, while retailers answer that packaging keeps food fresh and protects it on the journey. Understanding why so much packaging exists is the first step towards reducing it.\n\nThe main cause is economics. Packaging is cheap compared with wasted stock, and a neat sealed pack tells a shopper that a product is untouched and safe. Large chains also standardise portions and weights so that checkout scanners and delivery centres can operate quickly. A second cause is marketing: transparent film lets customers see the food, while printed colours and shapes make budget products look attractive. Finally, households increasingly buy small quantities for one or two people, so single portions require individual wrapping.\n\nReducing waste therefore needs more than asking shoppers to bring their own bags. Retailers can offer refill stations for dry goods such as rice, nuts and washing powder, where customers bring containers and pay by weight. They can sell more fruit and vegetables loose, with paper bags available, and use compostable or reusable crates for local deliveries. Supermarkets should also be required to report how much packaging they place on the market each year, so that plans can be measured and compared.\n\nCustomers have a role too. Choosing loose produce, bringing boxes and jars, and refusing unnecessary wrapping send a clear signal to shop managers. Councils can support this by collecting food waste separately and providing clear recycling rules.\n\nExcessive packaging is not a mysterious accident; it results from choices about cost, marketing and convenience. If those choices are made differently, with reusable containers and honest labels, supermarkets can keep food safe while giving shoppers far less plastic to carry home.",
    "essayZh": "现代超市出售密封在塑料里的甜椒、装在托盘里的苹果，以及袋中套袋的薯片。顾客抱怨堆积如山的包装，零售商则回答说包装能让食物保鲜并在路上保护商品。理解为什么存在这么多包装，是减少它的第一步。\n\n主要原因是经济。与浪费的库存相比，包装很便宜，整洁密封的包装让购物者相信商品没有被碰过且安全。大型连锁店还统一分量和重量，让收银扫描和配送中心快速运转。第二个原因是营销：透明薄膜让顾客看见食物，而印刷的颜色和形状让平价商品看起来诱人。最后，家庭越来越多为一两个人购买小份量，因此单人份需要单独包装。\n\n因此减少浪费需要的不仅是请购物者自带袋子。零售商可以为大米、坚果和洗衣粉等干货设置补充站，顾客自带容器按重量付费。他们可以更多散卖水果蔬菜并提供纸袋，用可堆肥或可重复使用的周转箱做本地配送。还应要求超市报告每年投放市场的包装数量，以便衡量和比较计划。\n\n顾客也有责任。选择散装农产品、带盒子和罐子、拒绝不必要的包装，都在向店长发出明确信号。议会可以通过单独收集厨余垃圾和提供清晰的回收规则来支持。\n\n过度包装不是什么神秘的意外，而是关于成本、营销和便利的选择造成的结果。如果这些选择以不同方式作出，使用可重复使用的容器和诚实的标签，超市就能在保持食品安全的同时，让购物者带回家的塑料少得多。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Causes and measures are both covered; the marketing point could be developed further.",
        "commentZh": "原因与措施均有涉及，营销因素可再深入展开。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Causes and solutions are clearly separated and ordered from most to least important.",
        "commentZh": "原因与解决办法分开清晰，按重要程度排序。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Good use of 'refill stations', 'by weight', 'compostable' and 'wasted stock'.",
        "commentZh": "恰当使用 refill stations、by weight、compostable、wasted stock 等表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Generally accurate; one awkward sentence about 'standardise portions and weights'.",
        "commentZh": "总体准确，个别关于 standardise portions and weights 的句子稍显生硬。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "原因分析覆盖经济、营销与家庭规模变化，解决措施具体，包括补充站、散卖、报告包装量与厨余回收，结构清楚。建议在第二段补充一个具体例子（如某类商品的双层包装），使营销原因更具体；同时注意 'standardise portions and weights so that...' 一句可拆分，提升表达清晰度。",
    "wordCount": 295
  },
  {
    "id": "mws4-004",
    "promptId": "mwp4-004",
    "title": "Should Teenagers Do Voluntary Work?",
    "prompt": "Some people believe that all secondary school students should be required to do community service. Others say volunteering should remain a personal choice. Discuss the advantages and disadvantages of compulsory volunteering for teenagers and give your opinion.",
    "promptZh": "一些人认为所有中学生都应被要求参加社区服务。另一些人说志愿服务应保持个人选择。讨论青少年强制志愿服务的利与弊，并给出你的看法。",
    "type": "advantage-disadvantage",
    "level": "C1",
    "topic": "teenage volunteering",
    "topicZh": "青少年志愿服务",
    "essay": "Many schools now ask teenagers to spend a few weeks helping in care homes, libraries, parks or food banks. Supporters regard this as character education; critics call it forced labour. Compulsory volunteering has real advantages, but it also carries risks that schools must take seriously.\n\nThe clearest benefit is exposure. A fifteen-year-old who has never met an elderly person or cooked for a shelter may discover a talent and a sense of usefulness that no classroom lesson provides. Volunteering also builds practical skills such as punctuality, teamwork and communicating with people outside the school's social circle. When the requirement is well organised, young people learn that citizenship involves obligations as well as rights.\n\nYet compulsion can sour the experience. Students who are forced to help may resent the work, behave carelessly and damage the relationship between schools and the organisations they serve. A teenager already overwhelmed by examinations and part-time jobs may see the requirement as another burden, especially if the tasks are menial or badly supervised. There is also an equity issue: students who must babysit siblings or work to support their families may be penalised for failing to complete hours they cannot fit in.\n\nSchools can reduce these problems by offering a wide menu of options, from online translation and environmental projects to visiting neighbours, and by allowing students to count existing caring responsibilities. Tasks should be supervised and linked to reflection in class so that the experience becomes learning rather than a box to tick. A modest number of hours, say ten to fifteen a year, is enough to introduce the idea without overwhelming anyone.\n\nI support a small compulsory element because it gives every student a first taste of service. The goal, however, should be voluntary commitment in later life, and that will grow only if the first experience is useful, dignified and respected.",
    "essayZh": "许多学校如今要求青少年花几周时间在养老院、图书馆、公园或食物银行帮忙。支持者视之为品格教育；批评者称之为强迫劳动。强制志愿服务确有实际好处，但也带来学校必须认真对待的风险。\n\n最明显的好处是接触面。一个从未见过老人或为收容所做过饭的十五岁少年，可能发现一种课堂无法提供的才能和有用感。志愿服务还培养守时、团队合作以及与学校社交圈之外的人沟通等实用技能。当要求组织得当时，年轻人会懂得公民身份既有权利也有义务。\n\n然而强迫可能败坏这种经历。被迫帮忙的学生可能怨恨工作，敷衍了事，并损害学校与服务对象组织之间的关系。一个已被考试和兼职压得喘不过气的青少年，可能把要求视为又一负担，尤其当任务低微或监管不力时。还有一个公平问题：必须照看弟妹或打工养家的学生，可能因无法完成工时要求而受罚。\n\n学校可以通过提供广泛选项来减少这些问题，从在线翻译、环保项目到探访邻居，并允许学生把现有的照护责任计入。任务应有监督，并与课堂反思联系起来，使经历成为学习而非打勾任务。适度的时长，比如每年十到十五小时，足以引入这一理念而不会压垮任何人。\n\n我支持小规模的强制部分，因为它让每个学生初次体验服务。然而目标应是日后生活中的自愿投入，而只有当第一次经历有用、有尊严且受尊重时，这种投入才能生长。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Advantages and disadvantages are balanced and a specific, reasonable opinion is offered.",
        "commentZh": "利弊平衡，给出了具体合理的个人观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Ideas flow smoothly with clear paragraph topics.",
        "commentZh": "思路流畅，段落主题清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Effective phrases such as 'sour the experience', 'menial' and 'a box to tick'.",
        "commentZh": "使用 sour the experience、menial、a box to tick 等有效表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good range; a few long sentences could be split for clarity.",
        "commentZh": "句式多样，个别长句可拆分以提高清晰度。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章清晰讨论强制志愿服务的利弊，并提出可操作的建议（十至十五小时、多元选项、计入照护责任）。第三段公平性论点很有深度。若要进一步提升，可在第二段加入简短的真实或假设案例，并精简 'A teenager already overwhelmed...' 这一长句。",
    "wordCount": 308
  },
  {
    "id": "mws4-005",
    "promptId": "mwp4-005",
    "title": "Junk Food Marketing and Children",
    "prompt": "In many countries, advertisements for sugary snacks and fast food are aimed at children. Why is this marketing so effective, and what can be done to protect young people from its influence?",
    "promptZh": "在许多国家，含糖零食和快餐广告针对儿童投放。为什么这类营销如此有效？可以采取什么措施保护年轻人免受其影响？",
    "type": "two-part-question",
    "level": "C1",
    "topic": "food advertising",
    "topicZh": "食品广告",
    "essay": "Advertisements for sweets, sugary drinks and burgers are hard to escape on television, buses, games and video platforms. Companies defend them as ordinary commercial speech, yet the fact that marketers spend millions targeting children suggests they believe the influence is real and measurable.\n\nThe effectiveness of this marketing rests on several features of childhood. Young children often cannot distinguish advertising from entertainment, so a cartoon character or a free toy becomes a trusted friend rather than a sales technique. Repetition works especially well on minds still learning to question claims. Colours, music and jokes create positive feelings that become attached to the product, and children then ask parents for the item at the supermarket checkout. Peer pressure does the rest: a snack advertised as fun or collectable spreads quickly through a playground.\n\nProtecting children does not require banning all advertising from public life, but it does require clear limits. Broadcasters and streaming platforms should be prohibited from showing junk food advertisements during programmes watched mainly by young children, and platforms should stop allowing advertisers to target users under sixteen. Schools should refuse sponsorship deals that place fast food logos on sports equipment or schoolbooks. Packaging can also be regulated so that cartoons do not make unhealthy snacks look like toys. Advertising also reaches children through games, videos and influencers that parents never see. Rules should cover these digital spaces as carefully as television schedules.\n\nParents have a part to play, but governments should not leave the task to them alone. A tired parent facing a crying child in a supermarket aisle is no match for a billion-pound marketing industry. Clear rules, enforced by an independent regulator and supported by nutrition education, give families a fairer chance to make healthy choices.",
    "essayZh": "糖果、含糖饮料和汉堡的广告在电视、公交、游戏和视频平台上难以躲避。公司将其辩护为普通商业言论，然而营销人员花费数百万针对儿童的事实表明，他们相信这种影响真实且可衡量。\n\n这类营销的有效性建立在童年的几个特征上。幼儿常常分不清广告和娱乐，因此卡通人物或免费玩具成为值得信赖的朋友而非销售技巧。重复对仍在学习质疑宣称的头脑尤其有效。颜色、音乐和笑话制造积极情绪并附着在产品上，然后孩子在超市收银台向父母索要。同伴压力完成剩下的工作：被宣传为有趣或可收集的零食会迅速在操场传开。\n\n保护儿童不需要禁止公共生活中的一切广告，但确实需要明确界限。广播机构和流媒体平台应被禁止在主要面向幼儿的节目中播放垃圾食品广告，平台应停止允许广告商针对十六岁以下用户投放。学校应拒绝把快餐标志印在体育器材或课本上的赞助协议。包装也可受到监管，使卡通形象不能把不健康零食包装成玩具。广告还通过家长根本看不到的游戏、视频和网红传达到儿童。规则应像对待电视节目表一样细心地覆盖这些数字空间。\n\n父母有责任，但政府不应把任务完全留给他们。一位疲惫的家长在超市货架前面对哭闹的孩子，敌不过一个价值数十亿英镑的营销产业。由独立监管者执行、并辅以营养教育的清晰规则，能给家庭更公平地作出健康选择的机会。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both questions are answered directly with relevant detail.",
        "commentZh": "两个问题都得到直接回答，细节相关。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Smooth transitions and a clear division between explanation and measures.",
        "commentZh": "过渡自然，解释与措施之间划分清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Vivid, precise language including 'checkout', 'peer pressure' and 'billion-pound marketing industry'.",
        "commentZh": "语言生动准确，如 checkout、peer pressure、billion-pound marketing industry。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate complex structures with a wide range of clauses.",
        "commentZh": "复杂结构准确，从句类型丰富。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣两问：先解释营销为何有效（分不清广告与娱乐、重复、情绪联想、同伴压力），再提出监管、平台、学校与包装等措施，论据充分。结尾用超市场景作对比，有力。小建议：第三段措施较多，可分成“平台与广播”和“学校与包装”两部分，使层次更清楚。",
    "wordCount": 290
  },
  {
    "id": "mws4-006",
    "promptId": "mwp4-006",
    "title": "Free Entry to Museums",
    "prompt": "Some cities charge entrance fees at public museums to help pay for exhibitions and repairs. Others make entry free, arguing that culture belongs to everyone. Which policy do you think is better? Give reasons for your answer.",
    "promptZh": "一些城市对公立博物馆收取门票以帮助支付展览和维修费用。另一些城市免费开放，认为文化属于每个人。你认为哪种政策更好？请说明理由。",
    "type": "opinion-essay",
    "level": "C1",
    "topic": "museum entry",
    "topicZh": "博物馆门票",
    "essay": "Should a family pay fifteen pounds each time they visit a city museum, or should public collections be open to everyone at no charge? Both policies have reasonable arguments, but on balance free entry produces greater long-term benefits for society.\n\nThe strongest argument for free entry is equality of access. A ticket price that seems modest to a professional couple may be a real barrier to a single parent, a student or an elderly resident on a fixed income. Free museums become part of ordinary life rather than a rare treat: families can drop in for half an hour, school groups can visit twice a term, and people who disliked history at school may return later out of curiosity. The city gains a population that feels entitled to its own cultural heritage.\n\nCritics rightly point out that buildings and skilled staff cost money. If entry is free, repairs, security, lighting and conservation must come from taxes, and tax budgets are always under pressure. A museum that cannot afford to fix a leaking roof or keep specialist curators will eventually lose the very collections that make it worth visiting. Some free museums have had to close galleries for months or shorten opening hours.\n\nHowever, free entry and adequate funding are not opposites. Cities can combine free general admission with paid special exhibitions, guided tours or evening events, and use membership schemes and well-run gift shops to supplement public money. National governments should recognise that local museums support education, tourism and community pride, and fund them accordingly.\n\nIn my view, free entry is the better policy because it turns culture into a public habit rather than a transaction. With imaginative funding and careful management, a city can keep its doors open and its roofs repaired at the same time.",
    "essayZh": "一家人每次参观城市博物馆该付十五英镑，还是公立收藏应免费向所有人开放？两种政策都有合理之处，但总体而言，免费开放为社会带来更大的长期益处。\n\n支持免费开放最有力的论点是机会平等。对一对职业夫妇来说看似不多的票价，对单亲家长、学生或固定收入的老年居民可能是真实障碍。免费博物馆成为日常生活的一部分而非难得的享受：家庭可以顺路进去待半小时，学校团体可以每学期来访两次，在学校讨厌历史的人也可能会出于好奇再次回来。城市得到的是感到有权拥有自身文化遗产的居民。\n\n批评者正确指出，建筑和熟练员工都需要钱。如果免费入场，维修、安保、照明和保护都必须来自税收，而税收预算总是承压。负担不起修补漏雨屋顶或留住专业策展人的博物馆，最终会失去让它值得参观的收藏。一些免费博物馆不得不关闭展厅数月或缩短开放时间。\n\n然而，免费入场与充足资金并非对立。城市可以把免费普通参观与付费特展、导览或夜间活动结合起来，并用会员计划和经营良好的礼品店补充公共资金。国家政府应认识到地方博物馆支持教育、旅游和社区自豪感，并相应提供资金。\n\n我认为免费开放是更好的政策，因为它把文化变成公共习惯而非一次交易。凭借有创意的筹资和审慎管理，城市可以同时保持大门敞开、屋顶完好。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "A clear position is supported and the main counter-argument is answered rather than ignored.",
        "commentZh": "立场明确并得到支持，主要反对论点得到回应而非被忽视。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Concession and rebuttal are clearly organised; the conclusion links back to the opening.",
        "commentZh": "让步与反驳组织清晰，结论回扣开头。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good terms such as 'equality of access', 'specialist curators' and 'conservation'.",
        "commentZh": "使用 equality of access、specialist curators、conservation 等恰当词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied and accurate syntax, including conditional and relative clauses.",
        "commentZh": "句法多样准确，包括条件从句和关系从句。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章立场鲜明，从机会平等和文化习惯角度支持免费开放，同时正面回应资金顾虑，并提出“免费普通参观＋付费特展＋会员计划”的折中方案，论证完整。可再具体说明免费开放对学校团体的影响，或引用某城市经验，使论据更生动。",
    "wordCount": 297
  },
  {
    "id": "mws4-007",
    "promptId": "mwp4-007",
    "title": "Overwork in Modern Cities",
    "prompt": "In many large cities, employees work long hours and find it difficult to switch off from their jobs in the evening. What problems does this cause, and what can employers and governments do to improve the situation?",
    "promptZh": "在许多大城市，员工工作时间长，晚上难以从工作中抽离。这会造成什么问题？雇主和政府可以做些什么来改善？",
    "type": "problem-solution",
    "level": "C1",
    "topic": "work-life balance",
    "topicZh": "工作与生活平衡",
    "essay": "For many city workers the working day no longer ends when they leave the office. Emails arrive at midnight, messages pile up on holiday and the fear of falling behind keeps people at their desks long after their contracted hours. Chronic overwork harms individuals, companies and public finances, and addressing it requires action at more than one level.\n\nThe personal costs are well documented. Long hours are linked to poor sleep, heart disease and depression, while constant connection prevents the brain from recovering. Family life suffers as parents miss meals and children spend evenings with babysitters. Employers also lose out: exhausted staff make mistakes, produce weaker ideas and leave for competitors, so high turnover adds to the cost of recruitment. The public pays too, through higher demand on health services and lost productivity.\n\nGovernments have several levers. Working-time rules should be enforced so that the most vulnerable workers, such as cleaners, delivery riders and junior staff, are protected from being expected to answer messages unpaid. Public contracts can reward firms that offer flexible hours, and fiscal incentives can support childcare and transport services that shorten the working day. Some countries have even debated a legal right to disconnect outside agreed hours.\n\nEmployers, however, have the most direct influence. Managers should model reasonable hours and avoid sending messages late at night. Teams can agree quiet periods and use shared calendars to avoid unnecessary meetings. Firms should measure employees by results and customer quality rather than visible presence, and train managers to spot early signs of burnout.\n\nOverwork is not a law of nature; it is a result of incentives, habits and expectations. A city whose workforce is rested and able to switch off will be healthier, more creative and more productive. Governments and employers share responsibility for making that culture the normal one.",
    "essayZh": "对许多城市上班族来说，工作日不再在下班离开办公室时结束。电子邮件午夜到达，假期里消息堆积，害怕落后的恐惧让人们在下班很久后仍守在桌前。长期过度劳累伤害个人、公司和公共财政，解决它需要多个层面采取行动。\n\n个人代价已有充分记录。长时间工作与睡眠差、心脏病和抑郁相关，而持续连线让大脑无法恢复。父母错过晚餐、孩子晚上和保姆度过，家庭生活受损。雇主同样吃亏：精疲力竭的员工会犯错、创意变弱并跳槽去竞争对手，高流动率增加招聘成本。公众也为此买单，因为医疗服务需求上升而生产率下降。\n\n政府有几项手段。应执行工时规则，使最弱势的劳动者如清洁工、外卖骑手和初级员工免于被期待无偿回复消息。公共合同可以奖励提供弹性工时的企业，财政激励可以支持缩短工作日的托育和交通服务。一些国家甚至讨论过在约定时间之外断开工作联系的法定权利。\n\n然而雇主的影响最直接。管理者应示范合理工时，避免深夜发消息。团队可以约定安静时段，并用共享日历避免不必要的会议。企业应按结果和客户质量而非在岗时长衡量员工，并培训管理者识别过劳的早期迹象。\n\n过度劳累不是自然规律，而是激励、习惯和期望的产物。一座让劳动者得到休息、能够抽离城市的城市会更健康、更有创造力、更具生产力。政府和雇主有共同责任让这种文化成为常态。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Problems and solutions are thorough and cover individuals, employers and government.",
        "commentZh": "问题与解决办法全面，涵盖个人、雇主和政府。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Well-organised with clear paragraph functions.",
        "commentZh": "组织良好，每段作用清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise expressions such as 'contracted hours', 'turnover', 'levers' and 'burnout'.",
        "commentZh": "准确使用 contracted hours、turnover、levers、burnout 等表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Fluent complex sentences with few errors.",
        "commentZh": "复杂句流畅，错误很少。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章从个人、雇主、公众三方面说明过度劳累的代价，并从政府与雇主两个层面提出具体对策，结构清楚。建议在第三段缩短 'Working-time rules should be enforced...' 长句，并补充一个具体政策案例（如某国的断开联系权）以增强说服力。",
    "wordCount": 302
  },
  {
    "id": "mws4-008",
    "promptId": "mwp4-008",
    "title": "Tourism in Historic Towns",
    "prompt": "Historic towns across Europe receive millions of visitors each year. Tourism brings income, but residents complain that their towns have become crowded and expensive. Discuss the advantages and disadvantages of mass tourism for such towns and give your opinion.",
    "promptZh": "欧洲各地的历史城镇每年迎来数百万游客。旅游业带来收入，但居民抱怨城镇变得拥挤而昂贵。讨论大众旅游对这类城镇的利与弊，并给出你的看法。",
    "type": "discussion-essay",
    "level": "C1",
    "topic": "tourism",
    "topicZh": "旅游业",
    "essay": "A narrow medieval street lined with souvenir shops and ice-cream stalls may delight visitors, but the people who live there often see a different reality: rising rents, rubbish bins overflowing and neighbours leaving because they can no longer afford the town they grew up in. Mass tourism is a powerful economic force, and historic towns must weigh its benefits carefully against its costs.\n\nOn the positive side, visitors bring money that supports jobs in hotels, restaurants, museums and transport. That income helps pay for the restoration of old buildings which would otherwise decay, because local taxes alone are rarely enough. Tourism can also revive crafts, markets and festivals, and give young people a reason to stay in places that might otherwise lose their population.\n\nThe drawbacks appear when visitor numbers outgrow a town's capacity. Streets designed for a few hundred residents can become impassable at noon, and narrow pavements fill with queues outside attractions. Housing is bought up for holiday lets, pushing local families out and turning whole districts into empty shells in winter. Low-paid seasonal jobs replace more stable work, and the town's shops change to serve visitors rather than residents, so everyday needs such as groceries become harder to find.\n\nManaging tourism is easier than stopping it. Many towns now charge a modest visitor tax, limit the number of holiday apartments through planning rules and spread visitors across the year with off-season events. Tourist routes can be designed to send people into quieter side streets, and guided groups can be limited in fragile sites. Residents should have a real voice in decisions about their own squares and markets.\n\nIn my view, historic towns should welcome visitors but set clear limits. A town that remains a living community, with schools, affordable homes and ordinary shops, offers far more authentic experience than one that has turned itself into a museum of itself.",
    "essayZh": "一条两旁布满纪念品商店和冰淇淋摊的狭窄中世纪街道也许让游客欣喜，但住在那里的人常看到不同的现实：房租上涨、垃圾桶溢出、邻居因再也负担不起自己成长的城镇而搬走。大众旅游是一股强大的经济力量，历史城镇必须仔细权衡其好处与代价。\n\n积极方面，游客带来的钱支持酒店、餐馆、博物馆和交通的工作。这笔收入帮助支付否则会朽坏的老建筑修缮，因为单靠地方税很少够用。旅游还能复兴手工艺、集市和节庆，并给年轻人一个留在否则可能流失人口的地方的理由。\n\n当游客数量超出城镇承载能力时，弊端就出现了。为几百居民设计的街道在正午可能无法通行，狭窄的人行道挤满景点外的长队。住房被买下做度假出租，挤走本家庭，让整片街区在冬季变成空壳。低薪季节工取代更稳定的工作，城镇商店转向服务游客而非居民，因此买菜等日常需求更难满足。\n\n管理旅游比阻止旅游容易。许多城镇现在征收适度的游客税，通过规划规则限制度假公寓数量，并用淡季活动把游客分散到全年。旅游路线可以设计成把人引向更安静的侧街，脆弱景点可以限制团队游。居民应在涉及自己广场和市场的决定中有真正发言权。\n\n我认为，历史城镇应欢迎游客，但要设定明确限度。一个仍是生活社区的城镇，拥有学校、可负担住房和普通商店，比把自己变成自身博物馆的城镇提供真实得多的体验。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Benefits and drawbacks are specific and balanced; opinion is clearly stated.",
        "commentZh": "利弊具体平衡，观点明确。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Strong opening scene and logical development from benefits to problems to management.",
        "commentZh": "开头场景生动，从好处到问题再到管理，逻辑清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Expressive vocabulary such as 'empty shells', 'holiday lets' and 'a museum of itself'.",
        "commentZh": "词汇富有表现力，如 empty shells、holiday lets、a museum of itself。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Wide range of structures used accurately.",
        "commentZh": "句式范围广且使用准确。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章开篇以中世纪街道的画面引入，利弊分析具体（就业、修缮、手工艺 vs 房租、拥堵、低薪季节工、日常商店消失），并提出游客税、规划限制、淡季活动等管理措施，结尾观点有力。可稍微精简第四段的措施列表，使每条建议展开更充分。",
    "wordCount": 312
  },
  {
    "id": "mws4-009",
    "promptId": "mwp4-009",
    "title": "Reading Literature in Translation",
    "prompt": "Some readers believe that foreign literature should only be read in the original language, because translation always loses part of the meaning. Others say translated literature opens the world to everyone. What is your view?",
    "promptZh": "一些读者认为外国文学只应读原文，因为翻译总会丢失东西。另一些人说翻译文学向所有人打开世界。你的看法是什么？",
    "type": "opinion-essay",
    "level": "C1",
    "topic": "translation",
    "topicZh": "文学翻译",
    "essay": "A friend once told me that reading a Russian novel in English was like listening to a symphony through a wall. The image captures a real truth: rhythm, wordplay and cultural echoes rarely survive translation intact. Yet the conclusion some readers draw from it, that we should not read translated literature at all, would leave most of the world's books beyond reach and make literature the property of a small linguistic elite.\n\nIt is true that part of the meaning is always lost. A pun may have no equivalent, a dialect may flatten into standard speech, and a polite pronoun in Japanese may carry social relationships that English cannot reproduce in a single word. This is why a serious translated novel usually credits a translator on its cover. Good translators are not copying words; they are recreating an experience, often after years of research and discussion about choices a writer made.\n\nAt the same time, translation gives readers extraordinary gains. It lets a student in Manchester discover the humour of a Japanese detective story, a reader in Nairobi follow a Norwegian family across generations, and a child in Lisbon meet characters whose lives are nothing like her own. Translated literature builds empathy across borders, and it also enriches the destination language, as generations of writers have borrowed images, structures and vocabulary from translated works. Moreover, most human beings cannot learn dozens of languages to a literary standard; refusing translation would leave all but a few unable to read most of the world's literature.\n\nI believe the sensible position is to read translated literature with curiosity about the translation itself. Read the translator's notes where they exist, compare two translations of a favourite poem, and learn an original language if the desire and opportunity arise. Translation is not a betrayal of the text; it is a remarkable act of writing that allows a story to travel across languages and live again in new readers.",
    "essayZh": "一位朋友曾告诉我，用英语读俄国小说就像隔着一堵墙听交响乐。这个比喻道出了一个真实的道理：节奏、文字游戏和文化回响很少能完整地在翻译中保留。然而一些读者由此得出的结论——根本不该读翻译文学——会让世界上大部分书籍遥不可及，使文学成为少数语言精英的财产。\n\n确实，总会有东西丢失。双关语可能没有对应表达，方言可能被拉平成标准语，日语中礼貌的代词可能承载着英语无法用单个词复现的社会关系。这就是为什么严肃的翻译小说通常会在封面上标明译者。优秀的译者不是复制词语；他们在重新创造一种体验，往往经过多年研究，并对作者所作选择进行反复推敲。\n\n与此同时，翻译给读者带来非凡收获。它让曼彻斯特的学生发现日本侦探小说的幽默，让内罗毕的读者追随一个挪威家庭跨越几代人，让里斯本的孩子认识与自己生活截然不同的人物。翻译文学跨越国界培养共情，也丰富了目标语言，因为一代代作家从翻译作品中借用意象、结构和词汇。而且大多数人无法把几十种语言都学到文学水平；拒绝翻译会让除少数人之外的几乎所有人无法阅读世界文学的大部分。\n\n我认为明智的立场是带着对翻译本身的好奇去读翻译文学。如有条件，阅读译者的注释、比较一首喜爱诗歌的两种译本，并在有意愿和机会时学习一门原文语言。翻译不是对文本的背叛，而是一种非凡的写作行为，让故事跨越语言并在新读者中重获生命。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Acknowledges what is lost and builds a persuasive case for translation.",
        "commentZh": "承认翻译中的损失，同时为翻译文学提出有说服力的论证。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "The symphony-and-wall image frames the argument and the paragraphs connect smoothly.",
        "commentZh": "交响乐与墙的比喻贯穿开头与论证，段落衔接流畅。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Rich lexis: 'wordplay', 'linguistic elite', 'flatten into standard speech', 'betrayal'.",
        "commentZh": "词汇丰富，如 wordplay、linguistic elite、flatten into standard speech、betrayal。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied complex structures with accurate punctuation.",
        "commentZh": "复杂结构多样，标点准确。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以“隔墙听交响乐”的比喻开篇，先承认翻译损失（双关、方言、敬语），再论证翻译带来的共情、语言丰富与普及价值，结尾提出带好奇心阅读译文的实际建议，立意成熟。可补一处具体译者或译作例子（如某经典的两个译本比较），使论证更有血肉。",
    "wordCount": 323
  },
  {
    "id": "mws4-010",
    "promptId": "mwp4-010",
    "title": "A Ban on Single-Use Plastics",
    "prompt": "Many governments have banned single-use plastic items such as straws, cutlery and shopping bags. Some businesses say the rules are costly and unnecessary; environmental groups say they do not go far enough. To what extent do you agree with a ban on single-use plastics?",
    "promptZh": "许多政府已禁止吸管、餐具和购物袋等一次性塑料制品。一些企业说这些规定成本高且不必要；环保组织说它们还远远不够。你在多大程度上同意禁止一次性塑料？",
    "type": "argumentative-essay",
    "level": "C1",
    "topic": "single-use plastics",
    "topicZh": "一次性塑料",
    "essay": "A plastic straw takes minutes to use and centuries to disappear. That simple mismatch explains why dozens of governments have banned straws, cutlery and thin shopping bags. The policy is broadly right, yet a ban works only if it is part of a wider strategy rather than a symbolic gesture.\n\nOpponents in business argue that bans raise costs and inconvenience customers. A café must buy paper straws that go soggy, a corner shop must stock thicker reusable bags, and restaurants must train staff on new rules. These complaints are understandable, but they are exaggerated when measured against the cost of plastic pollution: cleanup bills paid by councils, damage to marine life and the burden on fishing communities whose nets fill with litter. For most businesses the switch costs a small fraction of turnover, and greener alternatives can attract loyal customers.\n\nEnvironmental groups are right that a narrow ban is not enough. A paper straw does not solve a culture of disposable consumption, and replacing thin plastic bags with thicker ones can increase total plastic use unless shoppers actually reuse them many times. Governments should therefore set clear standards for alternatives, require manufacturers to take responsibility for the whole life of their products, and invest in refill, repair and recycling systems. They should also coordinate with neighbouring countries so that waste is not simply exported or burned elsewhere.\n\nConsumers must do their part too. Carrying a reusable bottle, refusing unnecessary packaging and repairing items instead of replacing them reduce demand at the source. Schools can teach children why small choices add up.\n\nI agree with a ban on single-use plastics because it changes everyday habits and draws attention to waste, but I do not expect it alone to solve the plastic crisis. Its value lies in being a first, visible step towards a system that produces and uses materials responsibly.",
    "essayZh": "一根塑料吸管用几分钟，却要数百年才能消失。这种简单的不匹配解释了为什么数十个政府已禁止吸管、餐具和薄塑料袋。这项政策总体正确，但禁令只有成为更广泛战略的一部分而非象征性姿态时才有效。\n\n企业界的反对者认为禁令提高成本并让顾客不便。咖啡馆必须购买会泡软的纸吸管，街角小店必须备货更厚的可重复使用袋，餐馆必须就新规培训员工。这些抱怨可以理解，但与塑料污染的代价——议会支付的清理账单、对海洋生物的伤害、渔网被垃圾塞满的渔业社区负担——相比就被夸大了。对多数企业来说，转型成本只占营业额很小一部分，更环保的替代品还能吸引忠实顾客。\n\n环保组织说得对，狭隘的禁令不够。纸吸管解决不了用完即弃的消费文化，而用更厚的袋子替代薄塑料袋可能增加塑料总用量，除非购物者真的多次重复使用。因此政府应为替代品制定明确标准，要求制造商为其产品整个生命周期负责，并投资于补充装、维修和回收体系。还应与邻国协调，避免垃圾只是被出口或在别处焚烧。\n\n消费者也必须尽自己的一份力。自带可重复使用的水瓶、拒绝不必要包装、修补物品而非频繁更换，都能从源头减少需求。学校可以教孩子为什么小选择会累积成大影响。\n\n我同意禁止一次性塑料，因为它改变日常习惯并让人们关注浪费，但我不指望它单独解决塑料危机。它的价值在于成为迈向负责任生产和使用的体系的第一个可见步骤。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "A clear, qualified position is supported with business, environmental and consumer perspectives.",
        "commentZh": "立场明确且有条件，从企业、环保和消费者角度展开。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Coherent progression from justification to counter-argument to conditions for success.",
        "commentZh": "从支持理由到反驳到成功条件，推进连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Strong collocations such as 'symbolic gesture', 'disposable consumption' and 'take responsibility'.",
        "commentZh": "搭配有力，如 symbolic gesture、disposable consumption、take responsibility。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate complex grammar, including concession and conditional clauses.",
        "commentZh": "复杂语法准确，包括让步和条件从句。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章对禁令持“总体支持但有条件”的立场，既回应企业成本担忧，又指出狭义禁令的局限（纸吸管、厚袋未必减少塑料），并提出标准、生产者责任、回收体系与邻国协调等配套措施。结尾简洁有力。可将第四段消费者建议稍微具体化，例如提及某类最常见的塑料制品。",
    "wordCount": 309
  },
  {
    "id": "mws4-011",
    "promptId": "mwp4-011",
    "title": "Why Second-Hand Is Going Mainstream",
    "prompt": "Buying and selling used clothes, furniture and electronics has become far more popular in recent years. What are the reasons for this trend, and is it a positive or negative development?",
    "promptZh": "近年来，买卖二手衣服、家具和电子产品变得流行得多。这一趋势的原因是什么？它是积极还是消极的发展？",
    "type": "two-part-question",
    "level": "C1",
    "topic": "second-hand goods",
    "topicZh": "二手商品",
    "essay": "Not long ago, second-hand clothing meant dusty charity shops and hand-me-down jumpers. Today online resale platforms, vintage boutiques and repair cafés attract professionals and students alike, and the trade in used goods has grown into a major industry. Several forces explain the shift, and on balance it is a development worth welcoming.\n\nThe most obvious driver is cost. With rents and food prices rising, many households look for furniture, bicycles and phones that offer good value. A repaired table or a refurbished laptop can cost half as much as a new one. Technology has made buying safer too: rating systems, photographs and secure payments reduce the risk of fraud that once discouraged cautious shoppers. For students setting up a first flat, a second-hand desk and kettle can turn an empty room into a home for very little money. At the same time, environmental concern has made people aware that the most sustainable product is often the one already made. Extending the life of a jacket or a washing machine keeps textiles and metals out of landfill and reduces demand for new raw materials.\n\nThere are drawbacks. Fast-flowing online marketplaces can encourage people to buy more than they need simply because prices are low, and the poorest sometimes sell essentials to pay bills. Some resale items carry hidden risks, such as electrical faults or worn safety components, and regulation is patchy.\n\nOverall, however, the second-hand economy is a positive trend. It saves families money, supports repair skills and small businesses, and reduces waste. Governments can make it safer by enforcing product-safety rules online, while consumers should check history and condition before buying. Buying used is no longer a sign of hardship; it is a sensible part of modern consumption.",
    "essayZh": "不久前，二手衣服还意味着落满灰尘的慈善商店和传下来的旧毛衣。如今在线转售平台、古着店和修补咖啡馆吸引着专业人士和学生，旧货交易已发展成一大产业。有几个力量解释了这一转变，总体而言，这是值得欢迎的发展。\n\n最明显的推动因素是成本。随着房租和食品价格上涨，许多家庭寻找物有所值的家具、自行车和手机。修过的桌子和翻新的笔记本电脑价格可能只有新的一半。技术也让购买更安全：评分系统、照片和安全支付降低了曾让谨慎买家却步的欺诈风险。对刚布置第一个家的学生来说，一张二手书桌和一只水壶能用很少的钱把空房间变成家。同时，环境关切让人们意识到最可持续的产品往往是已经制造出来的那一个。延长一件夹克或一台洗衣机的寿命，能让纺织品和金属不进入填埋场，也减少对新原材料的需求。\n\n也有弊端。快速流动的在线市场可能仅仅因为价格低就鼓励人们买得比需要的多，而最贫穷的人有时为了付账单卖掉必需品。一些转售商品带有隐藏风险，如电路故障或磨损的安全部件，而监管并不均衡。\n\n然而总体来看，二手经济是积极趋势。它为家庭省钱，支持维修技艺和小企业，并减少浪费。政府可以通过在网上执行产品安全规则让它更安全，消费者则应在购买前查看历史记录和商品状况。买二手不再意味着拮据，而是现代消费中明智的一部分。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Reasons are well developed and the evaluative question is answered clearly.",
        "commentZh": "原因展开充分，评价性问题回答明确。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Clear progression from causes to drawbacks to judgement.",
        "commentZh": "从原因到弊端再到判断，推进清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Good use of 'hand-me-down', 'refurbished', 'rating systems' and 'patchy'.",
        "commentZh": "恰当使用 hand-me-down、refurbished、rating systems、patchy 等表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate complex sentences with varied linking.",
        "commentZh": "复杂句准确，连接方式多样。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章解释了二手交易兴起的经济、技术和环保原因，也指出过度消费、安全风险与监管不均等弊端，结论积极并提出政府与消费者的具体责任。可将第三段电子产品的安全风险稍作展开，以平衡论证。",
    "wordCount": 289
  },
  {
    "id": "mws4-012",
    "promptId": "mwp4-012",
    "title": "Should University Be Free?",
    "prompt": "Some people argue that university education should be free for all qualified students because it benefits society. Others say students should pay at least part of the cost. To what extent do you agree or disagree?",
    "promptZh": "一些人认为大学教育应对所有合格学生免费，因为它有益于社会。另一些人说学生至少应承担部分费用。你在多大程度上同意或不同意？",
    "type": "argumentative-essay",
    "level": "C1",
    "topic": "tuition fees",
    "topicZh": "大学学费",
    "essay": "As tuition fees rise, graduates leave university with debts that take decades to repay, and students from low-income families are often deterred from applying at all. Making university free for qualified students sounds like an obvious remedy. I agree with the principle that higher education should not be rationed by family wealth, but I believe it should be funded fairly rather than simply declared free for everyone.\n\nThe case for public funding is strong. A country with more doctors, engineers, teachers and researchers gains higher productivity, better public services and faster innovation. Universities also conduct research that improves health, technology and culture. When graduates pay high fees, talented young people from poorer homes choose shorter vocational courses or no study at all, and society loses their potential. Removing fees can increase participation in regions where going to university is not a family tradition.\n\nHowever, free university is not truly free; the cost moves to taxpayers, many of whom earn less than the graduates they are subsidising. If everyone attends university, money may be diverted from technical colleges, early education or health care, which serve people with fewer opportunities. A system with no fees can also become overcrowded and underfunded unless governments raise taxes substantially.\n\nA fairer compromise is to make university affordable rather than abolishing all contributions. Governments can cover tuition for students from low-income families, set reasonable fees for others and link repayment to income so that graduates pay only when they earn enough. Living costs and part-time work should also be considered, because a free degree is little use to a student who cannot afford rent or food.\n\nUniversities should be open to talent, not to wealth. With targeted grants, income-linked repayment and secure public funding, countries can protect both access and quality without pretending that a degree costs nothing.",
    "essayZh": "随着学费上涨，毕业生带着需要数十年偿还的债务离开大学，低收入家庭的学生常因此不敢申请。对所有合格学生免学费听起来是显而易见的方法。我同意高等教育不应按家庭财富来分配这一原则，但我认为应以公平方式资助，而不是简单地宣布对所有人免费。\n\n公共资助的理由很充分。医生、工程师、教师和研究者更多的国家会获得更高生产率、更好的公共服务和更快的创新。大学还进行改善健康、技术与文化的研究。当毕业生支付高额学费时，贫困家庭的天才年轻人会选择更短的职业课程或完全不读书，社会就失去了他们的潜力。取消学费可以提高在那些上大学并非家庭传统的地区的参与率。\n\n然而，免费大学并非真正免费；成本转移到纳税人身上，而其中许多人收入低于他们资助的毕业生。如果人人上大学，资金可能从技术学院、幼儿教育或医疗服务中挪走，而这些服务于机会较少的人。除非政府大幅增税，否则零学费体系也可能变得拥挤且资金不足。\n\n更公平的折中方案是让大学负担得起，而不是完全取消贡献。政府可以为低收入家庭学生支付学费，为其他人设定合理费用，并把还款与收入挂钩，使毕业生只在收入足够时偿还。生活费用和兼职工作也应考虑，因为对一个付不起房租或饭钱的学生来说，免费学位几乎无用。\n\n大学应向才能开放，而非向财富开放。通过定向助学金、与收入挂钩的还款和可靠的公共资金，各国可以在不假装学位毫无成本的前提下兼顾入学机会与教育质量。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "A nuanced position is developed with clear support for both principle and practicality.",
        "commentZh": "立场细致，兼顾原则与实际。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Support, counter-arguments and compromise are clearly organised.",
        "commentZh": "支持、反驳与折中方案组织清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Appropriate terms such as 'rationed by family wealth', 'targeted grants' and 'income-linked'.",
        "commentZh": "恰当使用 rationed by family wealth、targeted grants、income-linked 等表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied complex sentences; punctuation mostly accurate.",
        "commentZh": "复杂句多样，标点总体准确。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章没有停留在“免费/收费”二选一，而是提出“可负担而非完全免费”的立场，并用定向助学金、收入挂钩还款等具体政策支撑，论证成熟。可加入一个不同国家制度的小比较，让论点更有依据。",
    "wordCount": 302
  },
  {
    "id": "mws4-013",
    "promptId": "mwp4-013",
    "title": "The Value of Learning an Instrument",
    "prompt": "Many schools offer music lessons, but some parents and students see them as less important than science or mathematics. Discuss the advantages and disadvantages of children learning a musical instrument at school.",
    "promptZh": "许多学校提供音乐课，但一些家长和学生认为它不如科学或数学重要。讨论孩子在学校学习乐器的利与弊。",
    "type": "advantage-disadvantage",
    "level": "C1",
    "topic": "music education",
    "topicZh": "音乐教育",
    "essay": "When school budgets are cut, music is often among the first subjects to lose hours. Supporters protest that playing an instrument builds concentration and confidence; critics reply that not every child will become a musician and that time is better spent on literacy and science. Learning an instrument at school has genuine advantages, but schools need to teach it realistically.\n\nFor many children, the first benefit is discipline. Learning to read music and practise a short piece every day teaches patience: progress comes in small steps, and mistakes can be corrected. Playing in a group adds listening, turn-taking and the experience of contributing to a shared sound. Research also suggests modest benefits for memory, coordination and phonological awareness, though claims that music makes children dramatically more intelligent are often exaggerated. For some pupils, music offers a rare chance to succeed outside examinations and to discover a lifelong pleasure.\n\nThe disadvantages are mainly practical. Instruments and specialist teachers are expensive, and lessons in large classes can be noisy and slow. Children who feel unmusical may become anxious when asked to perform, and some parents resent the cost of instrument hire and practice books. Time taken by rehearsals may overlap with other subjects, particularly around examination periods.\n\nSchools can reduce these problems by offering a variety of instruments, including low-cost ones such as recorders and percussion, and by teaching composition and listening as well as performance. Group lessons and after-school ensembles give keen pupils more time, while reluctant learners can be introduced to music through projects, technology and concert visits. Music should not replace mathematics; it should sit alongside it as part of a broad education.\n\nI believe music education is worth retaining because it develops concentration, cooperation and enjoyment. Schools should teach it as a practical subject for all pupils rather than reserving it for a fortunate few.",
    "essayZh": "每当学校预算削减，音乐常常是最先被砍课时的学科之一。支持者抗议说演奏乐器培养专注与自信；批评者回答说不是每个孩子都会成为音乐家，时间最好花在读写和科学上。在学校学乐器确有实际好处，但学校需要以现实的方式教授它。\n\n对许多孩子来说，第一个好处是纪律。学习识谱并每天练一小段曲子教会人耐心：进步是一小步一小步来的，错误可以纠正。集体演奏还增加倾听、轮流参与和为共同声音贡献力量的体验。研究也提示对记忆、协调和语音意识有适度好处，不过音乐能让儿童显著变聪明的说法常被夸大。对某些学生而言，音乐提供了在考试之外难得的成功机会，并发现一项终身乐趣。\n\n弊端主要是实际的。乐器和专业教师昂贵，大班上课可能嘈杂而缓慢。觉得自己没有音乐天赋的孩子被要求表演时可能焦虑，一些家长也对乐器租赁和练习册的费用不满。排练占用的时间可能与别的学科冲突，尤其在考试季前后。\n\n学校可以通过提供多种乐器（包括竖笛、打击乐等低成本乐器），以及教授作曲和聆听而不只是演奏来减少问题。小组课和课后乐团给热心学生更多时间，而不太积极的学习者可以通过项目、技术和音乐会参观接触音乐。音乐不应取代数学，而应与它并列，成为广泛教育的一部分。\n\n我认为音乐教育值得保留，因为它培养专注、合作与享受。学校应把它作为面向所有学生的实践学科，而不是留给少数幸运儿。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Advantages and disadvantages are balanced; exaggerated claims about music and intelligence are sensibly questioned.",
        "commentZh": "利弊平衡，理性质疑音乐提高智力的夸大说法。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Logical flow from benefits to drawbacks to practical solutions.",
        "commentZh": "从好处到弊端再到实际解决办法，逻辑流畅。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Relevant vocabulary such as 'phonological awareness', 'percussion' and 'ensembles'.",
        "commentZh": "使用 phonological awareness、percussion、ensembles 等相关词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Good range; a few long sentences remain clear.",
        "commentZh": "句式多样，个别长句仍清晰。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章平衡讨论学乐器的好处（纪律、合作、记忆、成功体验）与弊端（费用、噪音、焦虑、课时冲突），并给出低成本乐器、小组课、课后乐团等务实建议。对“音乐提升智力”的谨慎态度体现批判思维。可在第四段具体说明某类低成本乐器项目的效果。",
    "wordCount": 307
  },
  {
    "id": "mws4-014",
    "promptId": "mwp4-014",
    "title": "Living Alone or Sharing?",
    "prompt": "In many cities, more young people choose to live alone than in the past, while others prefer to share flats with friends or strangers. Discuss both choices and give your opinion.",
    "promptZh": "在许多城市，越来越多年轻人选择独居，而另一些人更喜欢与朋友或陌生人合租。讨论这两种选择并给出你的看法。",
    "type": "discussion-essay",
    "level": "C1",
    "topic": "housing choices",
    "topicZh": "居住选择",
    "essay": "Leaving home used to mean sharing a flat with friends or renting a room in someone else's house. Today a growing number of young professionals live alone, even in expensive cities, while others continue to share. Both arrangements have clear attractions and costs, and the right choice depends on money, personality and stage of life.\n\nLiving alone offers freedom and privacy. You can eat when you like, keep the flat as tidy or messy as you wish and invite guests without negotiating. For people who work shifts or need quiet evenings to study, solitude is a relief. Living alone can also build confidence, because bills, repairs and decisions are entirely yours. The obvious drawback is cost: rent, utilities and furniture are paid by one person, so a single flat often swallows half of a young worker's income. Loneliness is another risk, especially during illness or long winter evenings.\n\nSharing has the opposite profile. Splitting rent makes city life affordable and leaves money for travel, savings or further study. Flatmates provide company, practical help and occasionally lifelong friendship. Yet sharing requires compromise. Different sleeping habits, cleaning standards and attitudes to noise can cause constant friction, and a difficult housemate can make home feel like a battlefield. Shared flats also change frequently as people move for work or relationships.\n\nFor me, sharing makes more sense in early adulthood, when money is tight and social networks are still forming, provided that flatmates agree on basic rules about cleaning, guests and bills in writing. Living alone becomes more attractive later, when income and the need for privacy have grown. Whatever the choice, secure housing and fair tenancy laws matter more than the number of people under one roof.",
    "essayZh": "离开家曾意味着和朋友合租或租别人房子里的一个房间。如今越来越多的年轻专业人士即使在大城市也选择独居，而另一些人继续合租。两种安排都有明显的吸引力和代价，正确的选择取决于金钱、性格和人生阶段。\n\n独居提供自由和隐私。你可以想什么时候吃饭就什么时候吃，想让公寓整洁或凌乱都随自己，也可以不商量就请客人来。对轮班工作或需要安静夜晚学习的人，独处是一种解脱。独居也能建立自信，因为账单、维修和决定全由你负责。明显的缺点则是成本：房租、水电和家具都由一个人承担，一套单人公寓常吞掉年轻劳动者一半的收入。孤独是另一个风险，尤其在生病或漫长冬夜。\n\n合租的情况正好相反。分摊房租让城市生活负担得起，并把钱留给旅行、储蓄或进修。室友提供陪伴、实际帮助，有时还有终身友谊。然而合租需要妥协。不同的睡眠习惯、清洁标准和对噪音的态度可能引发持续摩擦，一个难相处的室友能让家变成战场。合租房也常因人们因工作或感情搬走而频繁更换成员。\n\n对我来说，在成年早期钱紧、社交网络还在形成时，合租更有意义，前提是室友对清洁、客人和账单的基本规则达成书面一致。后来收入增长、隐私需求增强时，独居变得更有吸引力。无论哪种选择，稳定的住房和公平的租赁法律比同一屋檐下住几个人更重要。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both options are discussed with concrete benefits and drawbacks, and a clear opinion is given.",
        "commentZh": "两种选择的具体利弊均得到讨论，观点明确。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Parallel structure makes the comparison easy to follow.",
        "commentZh": "并列结构使比较易于理解。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Natural expressions such as 'swallows half of an income', 'friction' and 'tenancy laws'.",
        "commentZh": "使用 swallows half of an income、friction、tenancy laws 等自然表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied sentence patterns, including conditional and participial clauses.",
        "commentZh": "句式多样，包括条件和分词从句。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章对独居与合租的利弊进行对称比较，细节贴近生活（账单、作息、清洁标准、租约），结尾按人生阶段给出条件化建议，观点务实。建议在第二段补充一个独居安全感或健康方面的例子，使论证更全面。",
    "wordCount": 284
  },
  {
    "id": "mws4-015",
    "promptId": "mwp4-015",
    "title": "Chatbots in Customer Service",
    "prompt": "Many companies now use automated chatbots to answer customer questions instead of human staff. What problems can this cause for customers and businesses, and how could these problems be solved?",
    "promptZh": "许多公司现在使用自动聊天机器人而非人工员工回答客户问题。这会给客户和企业带来什么问题？如何解决？",
    "type": "problem-solution",
    "level": "C1",
    "topic": "automated customer service",
    "topicZh": "自动客服",
    "essay": "Call a bank or an airline help line today and you are likely to meet a chatbot before a human being. Companies praise these systems for answering routine questions at any hour and reducing costs. Customers often describe a different experience: endless menus, irrelevant replies and a feeling of talking to a wall.\n\nThe problems for customers are frustration and wasted time. Chatbots are trained on past conversations and frequently fail to understand unusual problems, strong accents, sarcasm or urgent situations such as a lost bank card. When the only way to reach a human is through the same chatbot, elderly customers and people without fast internet may be excluded altogether. The damage to businesses is equally real: frustrated customers post complaints online, take their accounts elsewhere and cost more to serve once they finally reach an agent who must start the conversation again.\n\nSolutions exist, but they require companies to treat automation as a filter, not a replacement. Every chatbot should offer a clear, quick route to a human being, and that option should be visible on the first screen, not hidden after six failed attempts. Builders should test systems with older users, non-native speakers and people with disabilities, and log every failure so that repeated weaknesses are fixed. Sensitive matters such as fraud, bereavement or medical billing should go straight to trained staff.\n\nGovernments and regulators can also help by requiring companies to disclose when a customer is talking to a machine and to publish response times and complaint rates for automated systems. Customers should be able to request a call back without repeating their story.\n\nAutomation can save time when it handles simple questions well. It only damages trust when companies use it to hide from the people they serve. Clear escape routes, honest testing and respect for human judgement are what turn a frustrating robot into a useful tool.",
    "essayZh": "今天拨打银行或航空公司服务热线，你很可能会先遇到聊天机器人而不是真人。公司称赞这些系统能全天候回答常规问题并降低成本。顾客却常描述另一种体验：无尽的菜单、无关的回答，以及像在跟一堵墙说话的感觉。\n\n顾客面临的问题是挫败感和时间浪费。聊天机器人用过去的对话训练，常常无法理解不寻常的问题、浓重口音、讽刺或银行卡丢失等紧急情况。当联系真人的唯一途径是同一个机器人时，年长顾客和没有高速网络的人可能被完全排除在外。企业的损失同样真实：挫败的顾客在网上发投诉、转投别处，最终找到客服时还要从头讲起，服务成本更高。\n\n解决办法存在，但要求公司把自动化当作过滤器而非替代品。每个聊天机器人都应提供清晰、快速转接真人的途径，而且这个选项应在第一个界面就可见，而不是在六次失败后才隐藏出现。开发者应让年长用户、非母语者和残障人士测试系统，并记录每次失败以修复反复出现的弱点。欺诈、丧亲或医疗账单等敏感事务应直接转给受训员工。\n\n政府与监管者也能帮忙：要求公司披露顾客何时在与机器对话，并公布自动系统的响应时间和投诉率。顾客应能要求回电而无需重复讲述经过。\n\n自动化在妥善处理简单问题时能节省时间。只有当公司用它来躲避所服务的人时，它才损害信任。清晰的退出通道、诚实的测试和对人类判断的尊重，才能把令人沮丧的机器人变成有用的工具。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Covers problems for both customers and businesses and proposes concrete solutions.",
        "commentZh": "涵盖客户与企业双方的问题，并提出具体解决办法。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Very clear structure: problems, solutions, regulation and conclusion.",
        "commentZh": "结构非常清晰：问题、解决办法、监管与结论。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Effective phrases such as 'talking to a wall', 'bereavement' and 'escape routes'.",
        "commentZh": "使用 talking to a wall、bereavement、escape routes 等有力表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate and varied, with good use of modal verbs and relative clauses.",
        "commentZh": "准确多样，情态动词和关系从句使用良好。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章具体说明聊天机器人在理解异常问题、口音、紧急情况和排斥数字弱势群体方面的失败，并指出企业声誉与重复沟通成本，随后提出清晰转人工、包容性测试、敏感事务直转和监管披露等方案，层次分明。结尾比喻贴切。",
    "wordCount": 313
  },
  {
    "id": "mws4-016",
    "promptId": "mwp4-016",
    "title": "Keeping Old Buildings",
    "prompt": "Some people think old buildings should be preserved because they are part of a city's identity. Others say they should be replaced by modern structures that are cheaper to maintain. What is your opinion?",
    "promptZh": "一些人认为老建筑应被保护，因为它们是城市身份的一部分。另一些人说它们应被维护成本更低的现代建筑取代。你的看法是什么？",
    "type": "opinion-essay",
    "level": "C1",
    "topic": "historic buildings",
    "topicZh": "历史建筑",
    "essay": "Every city contains buildings that no longer serve their original purpose: a Victorian market hall, a disused railway station, a row of timber-framed houses. Developers look at them and see costly repairs and valuable land. Conservationists see stone, timber and stories that cannot be built again. I believe old buildings should usually be preserved, but preservation must be practical rather than sentimental.\n\nThe strongest reason to keep old buildings is identity. A skyline of glass towers looks much the same in any continent, whereas a city's older streets give residents a sense of continuity and visitors a reason to walk slowly. Old buildings also embody craftsmanship: the brick arches, carved doorways and hand-blown glass of a nineteenth-century hall are hard to match with cheap modern materials. They often anchor local businesses, since independent shops and cafés cluster in affordable historic quarters.\n\nThere is also an environmental case. Demolishing a solid building produces enormous amounts of waste and carbon, while the new structure requires concrete, steel and energy. Reusing old buildings as libraries, apartments or markets often uses far fewer resources than clearing the site and starting again.\n\nThe case for replacement is not frivolous. Some old buildings are structurally unsafe, badly insulated or impossible to adapt for wheelchair users without destroying the features that made them special. Maintenance can be a heavy drain on councils with limited budgets, and a dangerous ruin cannot be preserved simply because it looks picturesque. Here the answer is creative reuse combined with realistic funding and modern engineering, not automatic demolition.\n\nOld buildings should be kept when they are safe, valued and adaptable. Governments can help with grants, tax relief and clear planning rules, and developers should be encouraged to integrate heritage into new projects. A city that keeps the best of its past alongside the best of its present is richer than one that erases both.",
    "essayZh": "每座城市都有不再服务原有用途的建筑：维多利亚时代的市场大厅、废弃的火车站、一排木构架房屋。开发商看着它们，看到的是昂贵的修缮和宝贵的土地。保护主义者看到的是无法再造的石材、木材和故事。我认为老建筑通常应被保留，但保护必须务实而非多愁善感。\n\n保留老建筑最有力的理由是身份认同。玻璃高楼的天空线在任何大陆看起来都差不多，而城市较古老的街道给居民一种延续感，也给游客慢行的理由。老建筑还凝聚着手工艺：十九世纪大厅的砖拱、雕花门廊和手工吹制玻璃，用廉价现代材料很难复制。它们常常支撑本地商业，因为独立小店和咖啡馆聚集在租金可负担的历史街区。\n\n还有环境方面的理由。拆除一座坚固建筑会产生大量废物和碳排放，新建筑则需要混凝土、钢铁和能源。把老建筑改用作图书馆、公寓或市场，往往比清空场地重建消耗少得多的资源。\n\n主张替换的理由也并非无稽。一些老建筑结构不安全、保温很差，或在不破坏其独特风貌的情况下无法改造成适合轮椅使用者的空间。维护可能给预算有限的地方议会带来沉重负担，危险的废墟不能仅因为风景如画就保留。这里的答案是创造性再利用、现实资金和现代工程，而非自动拆除。\n\n老建筑安全、受珍视且可改造时应当保留。政府可以通过拨款、税收减免和清晰的规划规则提供帮助，开发商应被鼓励把遗产融入新项目。一个在城市过去与现在都保留精华的城市，比两者皆抹去的城市更丰富。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Clear opinion with economic, environmental and practical reasoning.",
        "commentZh": "观点明确，涵盖经济、环境和实际考量。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Well-balanced paragraphing; concession paragraph is thoughtfully placed.",
        "commentZh": "分段均衡，让步段位置得当。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise vocabulary such as 'timber-framed', 'picturesque' and 'adaptive reuse' (reuse).",
        "commentZh": "使用 timber-framed、picturesque、reuse 等准确词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied and accurate complex structures.",
        "commentZh": "复杂结构多样且准确。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章从身份认同、工匠技艺、本地商业和环境成本论证保护老建筑的价值，同时承认安全、保温、无障碍与财政负担等反对理由，提出创造性再利用和务实资助的立场。建议补充一个具体改造案例（如旧车站变身图书馆）以增强说服力。",
    "wordCount": 313
  },
  {
    "id": "mws4-017",
    "promptId": "mwp4-017",
    "title": "Financial Literacy Belongs in School",
    "prompt": "Many young people leave school knowing little about budgets, interest rates, credit and savings. Some people say financial literacy should be a compulsory school subject. To what extent do you agree or disagree?",
    "promptZh": "许多年轻人离开学校时对预算、利率、信用卡和储蓄几乎一无所知。一些人说理财素养应成为必修课。你在多大程度上同意或不同意？",
    "type": "argumentative-essay",
    "level": "C1",
    "topic": "financial education",
    "topicZh": "理财教育",
    "essay": "Within a year of leaving school, many young adults sign phone contracts, take out student loans and open credit accounts without fully understanding the interest they have agreed to pay. Financial mistakes made at eighteen can follow people for a decade. I strongly agree that financial literacy should be taught as a compulsory subject, although its content must be practical and connected to real life.\n\nThe case for compulsory lessons is that money matters affect everyone. Young people face decisions about bank accounts, rent, insurance, pensions, mobile contracts and, increasingly, cryptocurrency and buy-now-pay-later schemes. Advertisements promise easy credit, while the small print explains late fees and compounding interest. A few hours a year spent learning how interest is calculated, how to compare offers and how to build an emergency fund can save a family thousands of pounds and prevent debt cycles that are difficult to escape.\n\nCritics sometimes argue that schools should focus on literacy and mathematics and leave personal finance to parents. But not every parent is confident with money; indeed, parents struggling with debt may pass on anxiety or poor habits rather than skills. Others fear that lessons will turn into advertising for banks or encourage gambling-style investment. These dangers can be avoided with carefully designed materials, independent teaching and a focus on consumer rights and critical thinking.\n\nMaking the subject compulsory sends an important signal: financial decisions are serious matters that deserve preparation. The curriculum should include budgeting, saving, borrowing, insurance, taxes and the psychology of spending and advertising. Students should practise real tasks, such as comparing two phone contracts or planning a weekly food budget, and learn where to seek trustworthy advice.\n\nA compulsory course will not make every teenager an expert. It will, however, give young people the vocabulary and habits to ask better questions before they sign, borrow or invest. That is a far more useful legacy than one more evening of last-minute cramming.",
    "essayZh": "离开学校不到一年，许多年轻人就签手机合约、借学生贷款、开信用账户，却不完全理解他们同意支付的利息。十八岁时犯下的财务错误可能跟随人十年。我强烈同意把理财素养作为必修课教授，但内容必须务实并与现实生活相连。\n\n支持必修课的理由是金钱事务影响每个人。年轻人面临银行账户、房租、保险、养老金、手机合约等决定，还有越来越多的加密货币和先买后付方案。广告承诺轻松信贷，而小字说明逾期费和复利。每年花几小时学习利息如何计算、如何比较报价和如何建立应急基金，就能为一个家庭省下数千英镑，并防止难以摆脱的债务循环。\n\n批评者有时说学校应专注读写和数学，把个人理财留给父母。但并非每位家长都对金钱有信心；事实上，被债务困扰的父母可能传递焦虑或坏习惯，而不是技能。另一些人担心课程会变成银行广告或鼓励赌博式投资。通过精心设计的教材、独立教学以及关注消费者权利和批判性思维，这些危险可以避免。\n\n把该科目设为必修发出重要信号：财务决定是严肃事务，值得准备。课程应包括预算、储蓄、借贷、保险、税收以及消费和广告心理学。学生应练习真实任务，例如比较两份手机合约或规划一周食品预算，并学习去哪里寻求可信建议。\n\n必修课不会让每个青少年都成为专家。然而它会给年轻人词汇和习惯，让他们在签字、借贷或投资前提出更好的问题。这比多一个临时抱佛脚的夜晚更有用。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Strong position with clear reasons; counter-arguments are addressed.",
        "commentZh": "立场有力，理由清晰，并回应了反对论点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Well organised and coherent throughout.",
        "commentZh": "全文组织良好、连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Appropriate terms such as 'compounding interest', 'emergency fund' and 'small print'.",
        "commentZh": "使用 compounding interest、emergency fund、small print 等恰当表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate varied sentences; minor issue with 'buy-now-pay-later schemes' hyphenation.",
        "commentZh": "句式准确多样，个别连字符写法可微调。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣理财教育的必要性，以手机合约、学生贷款、复利、应急基金等具体例子支撑，回应“父母负责”和“商业影响”两项质疑，并提出预算、保险、税收、广告心理学等课程内容。结尾回扣“最后一个临时抱佛脚的夜晚”，收束自然。",
    "wordCount": 320
  },
  {
    "id": "mws4-018",
    "promptId": "mwp4-018",
    "title": "Reducing Food Waste at Home",
    "prompt": "A large share of the food bought by households is thrown away. What are the main reasons for household food waste, and what can families do to reduce it?",
    "promptZh": "家庭购买的食物中有很大一部分被扔掉。家庭食物浪费的主要原因是什么？家庭可以做些什么来减少浪费？",
    "type": "problem-solution",
    "level": "C1",
    "topic": "food waste",
    "topicZh": "食物浪费",
    "essay": "Open a typical family fridge and you may find a tired lettuce, half a loaf of bread and a tub of yogurt that has been there since a birthday party. Households waste food for understandable reasons, yet the combined cost to family budgets and the environment is enormous.\n\nThe main cause is planning failure. Shoppers buy fresh produce for an imagined week of healthy meals, then work late, order takeaway or eat out, leaving vegetables to rot. Special offers such as buy-one-get-one-free encourage people to buy more than they can use, and large pack sizes are cheaper per kilogram than small ones, tempting households to purchase surplus. Confusion about date labels is another factor: many people throw away food after a 'best before' date even though it remains safe to eat. Children's changing tastes and guests who cancel dinner add further waste.\n\nFamilies can reduce waste with simple habits. Before shopping, they should check the fridge and plan meals around ingredients already at home. Buying smaller quantities more often, choosing loose fruit and vegetables, and freezing leftovers in labelled portions can save money and prevent spoilage. Storing food correctly matters too: keeping bananas away from apples, putting greens in the freezer and placing older items at the front of the shelf all extend freshness.\n\nSchools and supermarkets can help. Cookery lessons can teach children how to use leftovers in soups, salads and stir-fries, while supermarkets can offer smaller pack sizes, clearer storage advice and discounts on 'wonky' produce that would otherwise be discarded. Councils can provide separate bins for food waste to be composted or turned into biogas.\n\nFood waste is not a sign of poverty or greed alone; it often comes from busy lives and good intentions. A little planning, better storage and a willingness to eat leftovers can keep both money and resources on the plate.",
    "essayZh": "打开普通家庭的冰箱，你可能会发现一棵蔫了的生菜、半条面包和一盒自生日聚会后就放着的酸奶。家庭浪费食物有可以理解的原因，然而对家庭预算和环境的合计代价极其巨大。\n\n主要原因是计划失误。购物者为想象中的一周健康餐买下新鲜农产品，随后加班、点外卖或外出吃饭，让蔬菜烂掉。买一送一之类的促销鼓励人们买得比能用的多，而大包装每公斤比小包装便宜，诱使家庭购买多余食物。关于日期标签的困惑是另一个因素：许多人在“最佳食用日期”之后就把食物扔掉，尽管它仍然安全可吃。孩子口味的变化和临时取消晚餐的客人也增加了浪费。\n\n家庭可以通过简单习惯减少浪费。购物前应检查冰箱，并围绕已有食材计划餐食。更频繁地少量购买、选择散装果蔬、把剩菜分装冷冻并贴标签，都能省钱并防止腐败。正确储存食物也很重要：把香蕉和苹果分开、把绿叶菜放进冷冻室、把较旧的东西放在架子前面，都能延长保鲜。\n\n学校和超市也能帮忙。烹饪课可以教孩子如何把剩菜做成汤、沙拉和炒菜，超市可以提供更小包装、更清晰的储存建议，以及对否则会被丢弃的“丑”果蔬打折。地方议会可以提供单独的厨余桶，用来堆肥或生产沼气。\n\n食物浪费不只是贫穷或贪婪的迹象；它常源于忙碌的生活和善意。一点规划、更好的储存和愿意吃剩菜，就能把金钱和资源留在餐盘上。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Causes and practical measures are specific and well developed.",
        "commentZh": "原因与具体措施展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Opens with a memorable scene and flows logically.",
        "commentZh": "以生动场景开篇，逻辑流畅。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Good everyday lexis such as 'surplus', 'spoilage', 'wonky' and 'leftovers'.",
        "commentZh": "使用 surplus、spoilage、wonky、leftovers 等恰当日常词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Accurate overall; some sentences could be more varied.",
        "commentZh": "总体准确，部分句式可更多样。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章用冰箱场景引入，原因分析涵盖计划不足、促销与大包装、日期标签误解、儿童口味与客人取消，措施具体到购物清单、分装冷冻、储存技巧、学校与超市角色及厨余回收，内容充实。可精简第四段措施以留出空间讨论消费者行为改变的难点。",
    "wordCount": 308
  },
  {
    "id": "mws4-019",
    "promptId": "mwp4-019",
    "title": "Rail or Short-Haul Flights?",
    "prompt": "For journeys of a few hundred kilometres, travellers can choose a short flight or a train. Discuss the advantages and disadvantages of both and say which you prefer.",
    "promptZh": "对于几百公里的旅程，旅客可以选择短途航班或火车。讨论两者的利弊，并说明你更喜欢哪一种。",
    "type": "discussion-essay",
    "level": "C1",
    "topic": "rail travel",
    "topicZh": "铁路旅行",
    "essay": "A journey of four hundred kilometres can be made in an hour by plane or in three hours by train. On paper the plane looks faster, yet once check-in, security queues, boarding and transfers to and from distant airports are counted, the difference shrinks dramatically. Both modes have real strengths and weaknesses, and my preference is clear.\n\nFlying has the advantage of speed over long distances and a network that reaches almost every region. Airlines compete fiercely on busy routes, so tickets booked early can be surprisingly cheap. For business travellers with tight schedules, a short flight may be the only way to attend a morning meeting and return the same day. Against this, airports are often far from city centres, security can take an hour, and luggage fees and carbon emissions are heavy. Flights are also vulnerable to delays from weather and air-traffic congestion.\n\nTrains leave from the heart of cities and arrive in the centre of the destination. Passengers can walk on with a suitcase, work at a table, use Wi-Fi and buy food without restrictions on liquids or baggage weight. Trains are far less damaging to the climate, especially when powered by renewable electricity. Their drawbacks are cost on some routes, aging infrastructure, and the occasional long delay when a line is blocked. On remote routes, services may run only a few times a day.\n\nFor trips under about six hours, I prefer the train. It uses time more pleasantly, avoids the stress of airports and reduces emissions. For very long journeys or urgent meetings across seas, flying remains necessary. Governments can make the greener choice easier by investing in rail and pricing aviation fairly; travellers can then choose on the basis of time, cost and environmental responsibility rather than habit.",
    "essayZh": "四百公里的旅程乘飞机一小时，乘火车三小时。纸面上飞机更快，然而一旦把值机、安检排队、登机以及往返偏远机场的接驳算进去，差距就大幅缩小。两种方式都有真实的优缺点，我的偏好很明确。\n\n飞机在长途上具有速度优势，航线网络几乎覆盖每个地区。航空公司在繁忙航线上激烈竞争，所以提前订票可能出乎意料地便宜。对日程紧张的商务旅客，短途航班也许是从早会赶回当天的唯一方式。与此相对，机场常远离市中心，安检可能花一小时，行李费和碳排放也很重。航班还容易受天气和空中交通拥堵影响而延误。\n\n火车从城市中心出发并抵达目的地中心。乘客可以拖着行李箱直接上车，在桌前工作、使用无线网络、买食物，不受液体或行李重量限制。火车对气候的破坏小得多，尤其在由可再生电力驱动时。其缺点是部分线路票价高、基础设施老化，以及线路受阻时偶尔长时间延误。在偏远线路上，列车可能每天只开几班。\n\n对大约六小时以内的行程，我更喜欢火车。它让时间过得更愉快，免去机场的压力，并减少排放。对跨海的长途或紧急会议，飞机仍不可替代。政府可以通过投资铁路和公平定价航空来让更环保的选择更容易；这样旅客就能根据时间、成本和环境责任，而非习惯来作选择。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both modes are evaluated with practical detail, and the writer’s preference is justified.",
        "commentZh": "两种方式均有具体评价，偏好理由充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Balanced paragraphs and a clear conclusion.",
        "commentZh": "段落均衡，结论清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Good transport vocabulary such as 'air-traffic congestion', 'infrastructure' and 'pricing aviation fairly'.",
        "commentZh": "使用 air-traffic congestion、infrastructure、pricing aviation fairly 等交通词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate and varied complex grammar.",
        "commentZh": "复杂语法准确多样。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章以四小时行程开篇，具体比较飞机（速度、票价、机场接驳、安检、碳排）与火车（市中心、工作条件、气候、基础设施、偏远班次），并说明六小时内优选火车的理由，结尾提出政策建议。可在第三段补充火车票价提前购买的具体情形。",
    "wordCount": 294
  },
  {
    "id": "mws4-020",
    "promptId": "mwp4-020",
    "title": "Parks in Dense Cities",
    "prompt": "As cities become more crowded, some planners want to sell or build on public parks to make room for housing. Others argue that green space is essential. Discuss the advantages and disadvantages of urban parks and give your opinion.",
    "promptZh": "随着城市拥挤，一些规划者想出售或占用公共公园来建住房。另一些人认为绿地必不可少。讨论城市公园的利与弊并给出你的看法。",
    "type": "advantage-disadvantage",
    "level": "C1",
    "topic": "urban green space",
    "topicZh": "城市绿地",
    "essay": "In dense cities, land is the most expensive resource of all, and parks sit on some of the most desirable sites. Developers see opportunities for flats and offices, while residents defend the trees, lawns and playgrounds that give their neighbourhood air and life. Urban parks have substantial benefits, though they also bring costs and management challenges that planners must address.\n\nFor residents, parks improve both physical and mental health. They provide free places to walk, run, cycle and play team sports, which matters in neighbourhoods where private gardens are rare. Doctors increasingly prescribe time outdoors for stress and mild depression, and studies link access to green space with lower blood pressure and better sleep. Parks also cool cities in summer, absorb rainwater during storms and support birds, insects and pollinators. Socially, they bring neighbours together: a shared playground or community garden can turn anonymous blocks into a community.\n\nThe disadvantages are less about the parks themselves than about their management. Poorly designed parks can feel unsafe after dark and attract vandalism, litter and anti-social behaviour. Maintenance is costly: mowing, planting, repairing benches and running toilets and sports courts require a steady budget, and when money is short a park can slide into neglect. Grass and trees also use water, and in very crowded areas a large green space may seem to sacrifice housing that families desperately need.\n\nThese tensions can be managed. Cities can build compact parks on leftover land, rooftops and former railway lines, and design them with lighting, clear sightlines and activity for different age groups. Private sponsorship and community volunteering can supplement council funds, provided that public access remains free and rules are transparent.\n\nI believe green space is not a luxury to be sold when budgets tighten. Housing need is real and must be met, but the answer lies in denser and better-designed buildings, not in paving over the last lung of a neighbourhood.",
    "essayZh": "在人口密集的城市，土地是最昂贵的资源，而公园正位于一些最抢手的地块。开发商看到公寓和写字楼的机会，居民则捍卫给街区带来空气与生机的树木、草坪和游乐场。城市公园有巨大好处，但也带来规划者必须应对的成本和管理挑战。\n\n对居民而言，公园改善身心健康。它们提供免费散步、跑步、骑行和团队运动的场所，这在私人花园稀少的街区尤为重要。医生越来越多地建议到户外缓解压力和轻度抑郁，研究也把接触绿地与较低血压、更好睡眠联系起来。公园还在夏季为城市降温、在暴雨时吸收雨水，并支持鸟类、昆虫和传粉者。在社会层面，公园把邻居聚在一起：共享的游乐场或社区花园能把无名楼群变成社区。\n\n弊端与其说在于公园本身，不如说在于管理。设计不良的公园在天黑后可能让人感到不安全，并招致破坏、乱扔垃圾和反社会行为。维护成本高：割草、种植、修长椅以及运营厕所和球场都需要稳定预算，资金短缺时公园就可能陷入失修。草地和树木也耗水，在非常拥挤的地区，大片绿地似乎牺牲了家庭迫切需要住房。\n\n这些矛盾可以管理。城市可以在剩余土地、屋顶和废弃铁路上建紧凑型公园，并用照明、清晰视线和适合不同年龄的活动来设计。私人赞助和社区志愿可以补充议会资金，前提是公众免费进入且规则透明。\n\n我认为绿地不是预算紧缩时该卖掉的奢侈品。住房需求真实且必须满足，但答案在于更密集、设计更好的建筑，而不是铺平街区最后一片肺。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Weighs health, environmental and social benefits against management costs and housing pressure.",
        "commentZh": "权衡健康、环境、社会效益与管理成本及住房压力。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Clear, logical and well linked.",
        "commentZh": "清晰、有逻辑、衔接良好。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Expressive phrases such as 'last lung of a neighbourhood', 'sightlines' and 'slide into neglect'.",
        "commentZh": "使用 last lung of a neighbourhood、sightlines、slide into neglect 等生动表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied and accurate syntax.",
        "commentZh": "句法多样准确。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章从健康、降温蓄水、生物多样性与社区凝聚论证公园价值，也指出治安、维护成本、用水与住房压力等弊端，并提出紧凑公园、屋顶绿地、照明设计、赞助与志愿维护等平衡办法。结尾“街区最后一片肺”的比喻有力。可将“leftover land”具体化为一两个例子。",
    "wordCount": 318
  },
  {
    "id": "mws4-021",
    "promptId": "mwp4-021",
    "title": "Online Shopping and the High Street",
    "prompt": "In many towns, once-busy shopping streets now have empty shops because residents buy more online. What are the causes of this change, and what effects does it have on local communities?",
    "promptZh": "在许多城镇，曾经繁忙的商业街如今空店林立，因为居民更多在网上购物。这一变化的原因是什么？它对当地社区有什么影响？",
    "type": "two-part-question",
    "level": "C1",
    "topic": "online shopping",
    "topicZh": "网购",
    "essay": "Walk along the main street of a medium-sized town and you may count as many 'to let' signs as open shop windows. Online retail has grown relentlessly, and its rise has emptied many town-centre premises. The causes are easy to identify, and the consequences for communities are more serious than many shoppers realise.\n\nThe first cause is convenience. A phone allows people to compare prices, read reviews and order goods at midnight, with delivery to the door a day or two later. For busy workers, parents and people with limited mobility, that saves time and often money. Online sellers carry less overhead than high-street shops because they need no prime-location rent or shop assistants. Local rents and business rates remain high, so when a shop loses customers it closes quickly, and the empty unit may stay vacant for years.\n\nThe effects reach beyond the shop owners. A high street without food shops, stationers and repair services becomes less useful, especially for older residents who cannot or do not shop online. Jobs disappear, and a sense of local identity weakens as identical chains and boarded windows take over. Councils lose business-rate income just when they need to pay for services. When a bookshop or bakery closes, the nearest alternative may be a bus ride away. Some streets begin to feel unsafe after dark, which pushes more shoppers away.\n\nThe change is not entirely negative; online shopping offers choice and lower prices. Towns can respond by converting some retail space into housing, libraries or community workspaces, and by making remaining high streets attractive places to spend time. But the decline will not reverse unless local people choose to buy at least some goods from local shops.",
    "essayZh": "走在一座中等城镇的主街上，你可能会发现写着“招租”的牌子与敞开的商店橱窗一样多。网络零售持续增长，其兴起让许多镇中心的店铺空了下来。原因不难找，而它对社区的影响比许多购物者意识到的更严重。\n\n第一个原因是便利。一部手机让人可以比较价格、阅读评论，并在午夜下单，一两天后送货上门。对忙碌的上班族、家长和行动不便者，这节省了时间和往往也节省了金钱。网络卖家承担的日常开支比商业街店铺少，因为它们不需要黄金地段的租金和店员。当地租金和营业税依然很高，所以店铺一旦失去顾客就迅速关闭，空出的店面可能空置数年。\n\n影响超出店主。没有食品店、文具店和维修服务的主街会变得不那么实用，尤其是对不能或不会网购的老年居民。工作岗位消失，随着千篇一律的连锁店和封起的窗户占据街道，地方认同感也被削弱。地方议会在最需要支付公共服务时损失了营业税收入。当书店或面包店关门，最近的替代选择可能要坐公交车才能到。一些街道天黑后开始显得不安全，这又赶走了更多购物者。\n\n这一变化并非全然消极；网购提供选择和更低价格。城镇可以通过把部分零售空间改为住房、图书馆或社区工作空间来应对，并让剩下的主街成为吸引人停留的地方。但除非当地居民选择至少从本地商店购买一些商品，衰落不会逆转。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Causes and effects are both addressed with concrete detail.",
        "commentZh": "原因与影响都得到具体展开。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Neat structure: scene, causes, effects, balanced conclusion.",
        "commentZh": "结构整齐：场景、原因、影响、平衡结论。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Good terms such as 'business rates', 'premises' and 'boarded windows'.",
        "commentZh": "使用 business rates、premises、boarded windows 等恰当词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate and varied complex sentences.",
        "commentZh": "复杂句准确多样。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章先分析网购便利、成本结构与商铺关闭的原因，再说明主街衰落对老年人、就业、地方认同与议会收入的影响，结尾提出空间改造与理性消费的平衡看法。第三段可补充一个具体小镇的空置率数据，以增强现实感。",
    "wordCount": 284
  },
  {
    "id": "mws4-022",
    "promptId": "mwp4-022",
    "title": "Should Children Have Smartphones?",
    "prompt": "Many children now receive their first smartphone before secondary school. Some parents say the devices keep children safe and connected; others worry about screens, distraction and online harm. What is your opinion?",
    "promptZh": "如今许多孩子在上中学前就得到第一部智能手机。一些家长说设备能保证孩子安全并保持联系；另一些人担心屏幕、分心和网络伤害。你的看法是什么？",
    "type": "opinion-essay",
    "level": "C1",
    "topic": "children and phones",
    "topicZh": "儿童与手机",
    "essay": "A smartphone is a powerful computer in a child's pocket. It can help a boy call home when football practice ends late, or allow a girl in a new school to message a friend and feel less alone. Yet the same device offers endless videos, social comparison and anonymous strangers. I believe children need access to technology, but not unrestricted smartphones at a very young age.\n\nFor many parents, peace of mind decides the issue. A phone lets a child ring after school or be tracked on the way home, and in an emergency it is faster than finding a public telephone. It also supports friendships, especially for anxious children or those who move to a new town, and gives access to educational games, dictionaries and music lessons. A reasonable use plan can teach responsibility and enable independence, such as travelling by bus alone for the first time.\n\nHowever, the harms are well documented. Children compare themselves with carefully selected images online, which can raise anxiety and lower body confidence. Games and short videos are designed to capture attention for hours and to reward impulse, which makes homework and sleep harder. Sleep is often cut short by late-night messaging, and heavy screen use reduces time for physical play. The online world also exposes minors to bullying, scams and unwanted contact from adult strangers.\n\nA sensible approach is gradual. Younger children can have a basic phone or a smartwatch for calls and location sharing, without open internet access. Older students can receive a smartphone with agreed rules about bedtime, apps, spending and privacy, while parents listen to concerns instead of simply confiscating devices. Schools and governments can support parents and enforce age limits, ensuring that platforms for children are safe by design.",
    "essayZh": "智能手机是孩子口袋里的强大电脑。它能让男孩在足球训练结束时给家里打电话，也能让转学到新学校的女孩给朋友发消息而不那么孤单。然而同一设备也提供无穷的视频、社交比较和匿名陌生人。我认为孩子需要接触技术，但不应在很小的时候拥有不受限制的智能手机。\n\n对许多家长来说，安心决定了问题。手机让孩子放学后能打电话，或在回家路上被定位，紧急时比找公共电话快。它也支持友谊，对焦虑的孩子或搬到新城镇的孩子尤其如此，还能提供教育游戏、词典和音乐课。合理的使用计划能教责任感并促进独立，比如第一次独自坐公交。\n\n然而危害已有充分记录。孩子把自己与网上精心挑选的形象比较，这可能增加焦虑、降低身体自信。游戏和短视频被设计来持续抓住注意力数小时并奖励冲动，使作业和睡眠更难。深夜发消息常缩短睡眠，重度使用屏幕减少体育活动时间。网络世界还让未成年人暴露于欺凌、诈骗和成年陌生人的不当接触。\n\n合理的方法是循序渐进。年幼孩子可以拥有只能打电话和共享位置的基础手机或智能手表，不能自由上网。年长学生可以得到智能手机，但须遵守关于就寝时间、应用、消费和隐私的约定规则，父母应倾听孩子的关切，而不是简单没收设备。学校和政府可以支持家长并执行年龄限制，确保儿童平台在设计上就是安全的。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "A clear, age-sensitive opinion is supported with benefits and harms from both sides.",
        "commentZh": "提出清晰且考虑年龄差异的观点，兼顾正反利弊。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Smooth movement from safety benefits to harms to graduated solutions.",
        "commentZh": "从安全好处到危害再到渐进办法，过渡流畅。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Natural phrases such as 'peace of mind', 'body confidence' and 'safe by design'.",
        "commentZh": "使用 peace of mind、body confidence、safe by design 等自然表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied and accurate; good use of such as and while clauses.",
        "commentZh": "句式多样准确，such as 与 while 从句使用良好。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章立场平衡：“需要接触技术，但不应年幼时不受限制使用”。既说明定位、安心、社交等家长关切，也详述社交比较、注意力、睡眠、网络欺凌等风险，最后提出基础手机/智能手表→约定规则→平台与政府责任的渐进方案。论证完整，建议第三段补充一项具体研究结果以增强说服。",
    "wordCount": 291
  },
  {
    "id": "mws4-023",
    "promptId": "mwp4-023",
    "title": "Money for Space or for Earth?",
    "prompt": "Governments spend billions on space exploration while many people on Earth lack clean water, housing and healthcare. Some argue the money should be spent on these problems instead. To what extent do you agree or disagree?",
    "promptZh": "各国政府在太空探索上花费数十亿，而地球上许多人缺乏干净水源、住房和医疗。一些人认为这些钱应转而用于解决这些问题。你在多大程度上同意或不同意？",
    "type": "argumentative-essay",
    "level": "C1",
    "topic": "space exploration",
    "topicZh": "太空探索",
    "essay": "Whenever a rocket lifts off, critics ask why billions are spent reaching for distant planets when hospitals and schools in the same country are short of money. The question is morally serious and deserves a serious answer rather than a slogan about human curiosity. I believe space spending should be modest, accountable and closely tied to earthly benefits, but I do not agree that it should be abandoned altogether.\n\nThe strongest argument for space exploration is often invisible in daily life. Satellites provide weather forecasts that help farmers, navigation for ships and ambulances, communications for remote villages and monitoring of storms, droughts and melting ice. Space agencies have spun off technologies from water purification to medical scanners, and studies of Earth from orbit are essential for understanding climate change. Human spaceflight also inspires students to study engineering and science, a benefit that is difficult to quantify but real.\n\nOpponents rightly point to opportunity cost. Every billion spent on a prestige mission is a billion not spent on clinics or clean water, and the poor benefit less from a flag on the Moon than from a functioning local hospital. Space projects also frequently exceed budgets and schedules, and private companies now carry much of the commercial activity, weakening the case for large public subsidies.\n\nA balanced policy follows. Governments should secure funding for proven Earth-observation and communications programmes, while keeping human exploration budgets transparent and limited. Costly prestige projects should be judged on measurable returns and international cooperation, where costs are shared and discoveries are public. Above all, official space budgets must not be financed by cutting services for the poorest citizens.\n\nSpace and Earth are not opposite causes. Satellites help us care for the planet, and curiosity lifts the human spirit. What matters is proportion, honesty about costs and a firm promise that the sky will never be pursued at the expense of the ground.",
    "essayZh": "每当火箭升空，批评者都会问，为何要花数十亿去够及遥远行星，而同一国家的医院和学校却缺钱。这个问题在道德上很严肃，值得认真回答，而不是用人类好奇心作答。我认为太空支出应适度、可问责，并紧密系于地面利益，但我不赞同完全放弃。\n\n支持太空探索最有力的论点在日常生活中往往看不见。卫星提供帮助农民的天气预报、为船只和救护车提供导航、连接偏远村庄的通信，并监测风暴、干旱和融冰。航天机构衍生出水净化到医疗扫描仪等技术，从轨道研究地球对理解气候变化至关重要。载人航天还激励学生学工程和科学，这种好处难以量化却真实。\n\n反对者正确地指出机会成本。花在声望任务上的每一十亿，就是没花在诊所或干净水上的十亿，穷人在月球上插旗得到的益处，不如本地一家正常运转的医院。太空项目也经常超预算、拖进度，而私营公司如今承担大部分商业活动，削弱了巨额公共补贴的理由。\n\n平衡的政策随之而来。政府应为经过验证的地球观测和通信项目保障资金，同时保持载人探索预算透明且有限。昂贵的声望项目应按可衡量的回报和国际合作来评判，让成本共担、发现公开。最重要的是，官方太空预算绝不能靠削减最贫困公民的服务来支撑。\n\n太空与地球不是对立的事业。卫星帮助我们照顾地球，好奇心提升人的精神。重要的是比例、对成本的诚实，以及坚定承诺：追逐天空永不以牺牲地面为代价。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "A qualified position is defended with concrete benefits and an honest treatment of opportunity cost.",
        "commentZh": "立场有条件且有理有据，具体说明益处并诚实面对机会成本。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Well-structured argument moving from benefit to cost to balanced policy.",
        "commentZh": "从好处理到成本再到平衡政策，结构良好。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Strong collocations such as 'opportunity cost', 'spin off technologies' and 'prestige mission'.",
        "commentZh": "使用 opportunity cost、spin off technologies、prestige mission 等有力搭配。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate complex sentences with good punctuation.",
        "commentZh": "复杂句准确，标点良好。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章承认机会成本这一道德问题，但不把太空与民生简单对立，而以卫星应用、天气预报、导航、气候监测、技术衍生与教育激励说明太空支出的实际回报，并主张预算透明、国际合作和比例原则。结尾“天空不以牺牲地面为代价”收束有力。",
    "wordCount": 315
  },
  {
    "id": "mws4-024",
    "promptId": "mwp4-024",
    "title": "Bilingual Education: Costs and Benefits",
    "prompt": "Some schools teach subjects such as science and history through a second language from an early age. Discuss the advantages and disadvantages of bilingual education for schoolchildren.",
    "promptZh": "一些学校从幼年起用第二语言教授科学、历史等科目。讨论双语教育对学龄儿童的利与弊。",
    "type": "advantage-disadvantage",
    "level": "C1",
    "topic": "bilingual education",
    "topicZh": "双语教育",
    "essay": "In many countries, parents queue for places at schools where children learn mathematics and science in English, French or another second language from the first year. Bilingual education promises fluency and international opportunity, but it is not effortless, and its advantages and disadvantages deserve careful weighing.\n\nThe advantages can be substantial. Young children's brains are flexible; learning through a second language builds vocabulary and pronunciation naturally and may strengthen problem-solving and attention control. Bilingual pupils often develop a clearer understanding of how language works, which helps in their first language too. Later, they can study abroad, travel and work internationally with confidence, and they gain an openness to other cultures that monolingual education struggles to replicate.\n\nThe disadvantages are mainly practical and emotional. Until children reach a certain level in the second language, lessons in science or history may go over their heads, so they risk gaps in subject knowledge. Teachers need fluent language skills and specialist training, which are scarce and costly. Children without family support in the new language may fall behind and feel frustrated, and some experts worry that strong mother-tongue literacy is sacrificed if instruction in the first language stops too early. Extra homework can also increase stress for young pupils.\n\nSchools can manage these risks by introducing the second language gradually, starting with songs, games and everyday routines before teaching complex content in it. It is vital to continue developing the first language to a high level, and to provide extra support for children who struggle. Assessment should look at understanding rather than accent, and parents should be able to choose a model that suits their child.\n\nBilingual education is a valuable opportunity, but only when properly funded and flexibly delivered. A child who reads, reasons and feels confident in both languages gains a lasting advantage that outweighs temporary difficulties.",
    "essayZh": "在许多国家，家长排队争取让孩子进入从第一年起就用英语、法语或其他第二语言教授数学和科学的学校。双语教育承诺流利与国际机会，但它并非轻而易举，其利与弊值得仔细权衡。\n\n好处可能很可观。幼儿大脑灵活；通过第二语言学习会自然建立词汇和发音，并可能加强问题解决和注意力控制。双语学生往往更清楚地理解语言如何运作，这也有助于母语。日后他们能自信地在国外学习、旅行和从事国际工作，并获得单语教育难以复制的一种对其他文化的开放态度。\n\n弊端主要是实际和情感上的。在孩子第二语言达到一定水平之前，科学或历史课可能听得云里雾里，因此有学科知识出现缺口的风险。教师需要流利的语言能力和专业培训，而这些既稀缺又昂贵。在新语言上得不到家庭支持的孩子可能落后并感到挫败，一些专家担心如果母语授课过早停止，扎实的母语读写能力会被牺牲。额外作业也可能增加幼小学生压力。\n\n学校可以通过逐步引入第二语言来管理这些风险，先从歌曲、游戏和日常流程开始，再用于教授复杂内容。继续把母语发展到高水平，并为学习困难的孩子提供额外支持至关重要。评估应关注理解而非口音，家长也应能选择适合孩子的模式。\n\n双语教育是宝贵机会，但只有资金充足且实施灵活时才如此。一个在两种语言中都能阅读、推理并感到自信的孩子，会获得持久的优势，远超暂时的困难。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Balanced, specific advantages and disadvantages, with sensible conditions.",
        "commentZh": "利弊具体平衡，并提出合理条件。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Clear structure from benefits to risks to management.",
        "commentZh": "从好处到风险再到管理，结构清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Good education vocabulary such as 'mother-tongue literacy', 'monolingual' and 'specialist training'.",
        "commentZh": "使用 mother-tongue literacy、monolingual、specialist training 等教育词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate and varied structures.",
        "commentZh": "结构准确多样。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章从认知灵活性、元语言意识、国际机会论证双语教育的好处，也坦率讨论学科知识缺口、师资与成本、母语发展与家庭支持不足等弊端，并提出渐进引入、母语并重、评估看理解等办法。建议补充一个具体国家或学校的双语模式作例子。",
    "wordCount": 305
  },
  {
    "id": "mws4-025",
    "promptId": "mwp4-025",
    "title": "Taming City Noise",
    "prompt": "Traffic, construction and loud music make cities noisy places to live. What problems does noise pollution cause, and what measures could reduce it?",
    "promptZh": "交通、施工和嘈杂音乐让城市成为喧闹的居住地。噪音污染造成什么问题？可以采取什么措施来减少？",
    "type": "problem-solution",
    "level": "C1",
    "topic": "noise pollution",
    "topicZh": "噪音污染",
    "essay": "City dwellers often describe noise as the most exhausting part of urban life. Sirens, delivery vans, drilling and music from open windows follow residents from morning until late at night. Unlike dirty air, noise leaves no visible trace, yet its effects on health and daily life are serious.\n\nThe health consequences are increasingly well understood. Prolonged exposure to traffic noise raises blood pressure, disrupts sleep and increases the risk of heart disease. Children living near busy roads may have poorer concentration and reading skills. Even moderate noise raises stress hormones and makes concentration at school or work more difficult. Noise also harms mental wellbeing: constant background sound makes it harder to relax, and sudden loud noises trigger stress responses that leave people tense. Socially, noisy streets discourage conversation and outdoor sitting, while noise at night from neighbours or bars can destroy relationships between residents and businesses.\n\nThe solutions operate at several levels. At source, cities can require quieter road surfaces, low-noise tyres and electric buses, limit construction hours and enforce night-time noise limits on bars and clubs. Planning can keep noisy industry and motorways away from homes and place sound barriers or dense rows of trees along busy roads. Building regulations should require better insulation so that residents hear less from their neighbours and from the street.\n\nIndividuals can help by keeping music and televisions at reasonable volume, using headphones in public and reporting persistent noise to local authorities. Classrooms and offices can install acoustic panels to reduce echo and improve concentration.\n\nNoise is often treated as an unavoidable price of city life, but that attitude is outdated. Cleaner, quieter streets are possible through sensible rules, better design and ordinary courtesy, and the reward is a healthier and more liveable city.",
    "essayZh": "城市居民常说噪音是城市生活中最令人疲惫的部分。警笛、送货车、电钻和从敞开窗户传出的音乐从早到晚跟着居民。与脏空气不同，噪音不留下可见痕迹，但它对健康与日常生活的影响很严重。\n\n健康后果正日益为人所知。长期暴露于交通噪音会升高血压、扰乱睡眠并增加心脏病风险。住在繁忙道路附近的孩子注意力和阅读能力可能更差。即使是中等噪音也会升高压力激素，让在学校或工作中集中注意力更困难。噪音也损害心理健康：持续的背景下声音让人更难放松，突然的巨响触发压力反应，使人持续紧张。在社会层面，嘈杂街道让人不愿交谈或户外久坐，而邻居或酒吧的夜间噪音可能毁掉居民与商家之间的关系。\n\n解决办法在多个层面展开。在源头，城市可以要求更安静的路面、低噪轮胎和电动公交车，限制施工时间，并对酒吧和俱乐部的夜间噪音设限并执法。规划可以把噪声产业和高速公路远离住宅，并在繁忙道路旁设置隔音屏障或密集树列。建筑规范应要求更好的隔音，让居民少听到邻居和街道的声音。\n\n个人也可以通过把音乐和电视音量保持在合理水平、在公共场合使用耳机、向地方当局举报持续噪音来帮忙。教室和办公室可以安装吸音板来减少回音并提高注意力。\n\n噪音常被视为城市生活不可避免的代价，但这种态度已经过时。通过合理规则、更好设计和日常礼貌，更清洁、更安静街道是可能的，回报是更健康、更宜居的城市。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Health, social and economic problems are covered; solutions are concrete.",
        "commentZh": "覆盖健康、社会等问题，解决办法具体。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Logical organisation and good use of reference.",
        "commentZh": "组织有逻辑，指代使用良好。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Appropriate terms such as 'prolonged exposure', 'sound barriers' and 'acoustic panels'.",
        "commentZh": "使用 prolonged exposure、sound barriers、acoustic panels 等恰当词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate, varied grammar.",
        "commentZh": "语法准确多样。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章说明噪音污染对心血管、睡眠、儿童学习、心理与邻里关系的影响，并从源头降噪、规划隔离、建筑隔音、个人礼貌与举报、室内声学等层面提出对策，内容全面。可补充一个城市限噪法规的具体例子（如夜间施工禁令）让建议更具说服力。",
    "wordCount": 291
  },
  {
    "id": "mws4-026",
    "promptId": "mwp4-026",
    "title": "Social Media and the News",
    "prompt": "More people now get their news from social media than from printed newspapers or television bulletins. Discuss the advantages and disadvantages of this shift and give your opinion.",
    "promptZh": "如今从社交媒体获取新闻的人比从纸质报纸或电视新闻节目获取的人更多。讨论这一转变的利与弊，并给出你的看法。",
    "type": "discussion-essay",
    "level": "C1",
    "topic": "news and social media",
    "topicZh": "新闻与社交媒体",
    "essay": "A generation ago, families gathered around a television for the evening news or waited for the newspaper to thump onto the doormat. Today headlines arrive continuously on phones, chosen by friends, influencers and algorithms. This shift has made news faster and more accessible, but it has also changed how citizens understand the world.\n\nThe advantages are real. Social media delivers information from many sources within minutes, including live video from ordinary people at the scene of an event. It gives voice to citizens and small publications that traditional outlets ignored, and it lets readers share stories with friends and organise around causes. During disasters, social platforms can spread warnings and locate missing relatives faster than older media. News also becomes more interactive: readers comment, question and compare accounts.\n\nYet the drawbacks are serious. Speed often beats accuracy, and unverified rumours can spread around the world before a correction appears. Platforms profit from attention, so emotional and shocking stories are pushed to the top, while careful reporting receives fewer clicks. Because users often follow people who share their opinions, they may live in filter bubbles where opposing arguments are mocked or unseen. Professional journalism, which costs money to produce, struggles as advertising revenue moves online, leaving fewer reporters to investigate governments and businesses.\n\nWhat can be done? Platforms should label sources clearly, promote reputable journalism and limit the spread of unverified content during emergencies. Media literacy should be taught in schools so that young people learn to check authorship, dates and evidence before sharing. Individuals can follow several outlets with different views and pay for at least one reliable news source.\n\nI believe social media is a useful supplement to professional journalism, not a replacement. Speed without verification informs badly; we need both the instant warning from a phone and the patient investigation that holds power to account.",
    "essayZh": "一代人之前，家庭会围在电视前看晚间新闻，或等报纸啪地落到门垫上。如今头条持续在手机上出现，由朋友、网红和算法挑选。这一转变让新闻更快、更容易获取，但也改变了公民理解世界的方式。\n\n好处真实存在。社交媒体几分钟内传递来自许多来源的信息，包括普通人在事件现场的直播。它让传统媒体忽视的公民和小刊物发声，让读者与朋友分享报道并围绕议题组织行动。灾难期间，社交平台能比旧媒体更快传播警告并寻找失踪亲人。新闻也变得更具互动性：读者评论、质疑并比较不同说法。\n\n然而弊端严重。速度常压过准确，未经核实的谣言能在更正出现前传遍全球。平台靠注意力获利，因此情绪化和震惊性报道被推到最前，而严谨报道得到较少点击。由于用户常关注观点相同的人，他们可能生活在过滤气泡中，对立论点被嘲笑或看不见。制作成本高昂的专业新闻业在广告收入转向网络时苦苦挣扎，能调查政府与企业的记者越来越少。\n\n能做什么？平台应清楚标注来源、推广可靠新闻，并在紧急时期限制未经核实内容的传播。学校应教授媒介素养，让年轻人学会在分享前核查作者、日期与证据。个人可以关注几家观点不同的媒体，并为至少一个可靠新闻源付费。\n\n我认为社交媒体是专业新闻的有用补充，而非替代。没有核实的快速信息会误导；我们既需要手机上的即时警告，也需要让权力负责的耐心调查。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Advantages and disadvantages are specific, and the opinion distinguishes supplement from replacement.",
        "commentZh": "利弊具体，观点区分了补充与替代。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Historical opening leads naturally into balanced analysis.",
        "commentZh": "历史对比开头自然引出平衡分析。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Good media vocabulary such as 'unverified rumours', 'filter bubbles' and 'hold power to account'.",
        "commentZh": "使用 unverified rumours、filter bubbles、hold power to account 等媒体词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate and varied; effective semicolon in the final sentence.",
        "commentZh": "准确多样，末句分号使用有效。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章从过去家庭读报看电视的场景切入，列举社交媒体速度快、覆盖面广、互动性强的优势，并指出谣言、情绪化推送、过滤气泡与调查新闻衰落等弊端，最后提出平台标注、媒介素养、个人关注多元来源等办法。结尾区分“补充”与“替代”，立意清楚。",
    "wordCount": 307
  },
  {
    "id": "mws4-027",
    "promptId": "mwp4-027",
    "title": "Is Handwriting Still Worth Teaching?",
    "prompt": "Children now type more than they write by hand, and some schools give every pupil a laptop. Should schools still spend time teaching handwriting? Give your opinion.",
    "promptZh": "如今孩子打字的次数多于手写，一些学校给每个学生配笔记本电脑。学校还应花时间教书写吗？请给出你的看法。",
    "type": "opinion-essay",
    "level": "C1",
    "topic": "handwriting",
    "topicZh": "手写",
    "essay": "When a teacher in a laptop school asks for a handwritten page, some students grip the pen as if it were an unfamiliar tool. The sight raises a fair question: should schools keep teaching handwriting when keyboards are faster and most adult work is typed? I believe handwriting still deserves a place in the early curriculum, though not the hours of decorative penmanship once spent on it.\n\nResearch offers several reasons to keep practising by hand. Forming letters activates brain networks involved in reading and memory, and young children who write words by hand tend to recognise them more quickly than those who type or trace them. Writing is also slower than typing, and that slowness can be useful: it forces note-takers to summarise and choose, which improves understanding. A handwritten card, label or signature also carries a personal and legal weight that a typed line lacks, and being unable to write legibly by hand can embarrass a teenager in examinations or at work.\n\nOn the other hand, keyboard skills are now essential, and typing helps children with dyslexia or poor motor control express ideas without being blocked by an unreadable scrawl. Schools face crowded timetables, and excessive handwriting drills can make lessons dull. Critics argue that beautiful copperplate belongs to the age of quill pens, not the age of touchscreens.\n\nA balanced policy teaches young children to form letters clearly and write at a comfortable speed, then allows older students to choose between pen and keyboard for different tasks. Teachers can insist on clear handwriting for exams and spelling practice while encouraging typed drafts for longer essays. Handwriting should be treated as one useful skill among many, not as a tradition defended merely out of nostalgia.",
    "essayZh": "在配发笔记本电脑的学校里，老师要一页手写作业时，有些学生握笔的样子像握着陌生工具。这一幕提出了一个合理问题：当键盘更快、多数成人工作都用打字时，学校还该继续教手写吗？我认为手写仍应在低年级课程中占有一席之地，尽管不必像过去那样花大量时间练装饰性书法。\n\n研究给出了几个继续手写练习的理由。书写字母会激活与阅读和记忆有关的脑网络，手写单词的幼儿往往比打字或描摹的幼儿更快认出它们。手写也比打字慢，这种慢有用：它迫使记笔记的人概括和选择，从而加深理解。手写卡片、标签或签名还带有打字行所缺乏的个人与法律分量，而无法写清楚的手写可能让青少年在考试或工作中尴尬。\n\n另一方面，键盘技能如今必不可少，打字也帮助有阅读障碍或运动控制差的孩子表达想法，不被难以辨认的潦草字迹阻碍。学校课程紧张，过多书写训练会让课堂枯燥。批评者说优美的铜版体属于鹅毛笔时代，不属于触屏时代。\n\n平衡的政策教幼儿清楚写字母并以舒适速度书写，然后允许高年级学生在不同任务间选择笔或键盘。教师可以在考试和拼写练习中要求清晰书写，同时鼓励用打字写长文草稿。手写应被视为众多有用技能之一，而不是仅出于怀旧而捍卫的传统。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "A clear, qualified position with evidence from learning, practical life and accessibility.",
        "commentZh": "立场明确且有条件，从学习、实际生活与无障碍角度论证。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Balanced paragraphs and a sensible conclusion.",
        "commentZh": "段落平衡，结论合理。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise words such as 'penmanship', 'unreadable scrawl' and 'motor control'.",
        "commentZh": "使用 penmanship、unreadable scrawl、motor control 等准确词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate and varied sentences.",
        "commentZh": "句子准确多样。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章以课堂场景引入，支持手写但限定在低年级与合理时长，引用书写与认读、记忆的关系、慢写的思考价值、签名的实际意义，同时承认键盘技能与阅读障碍学生的需要。建议补充一个课堂层面的具体做法（如每日十分钟书写练习），使建议更可操作。",
    "wordCount": 287
  },
  {
    "id": "mws4-028",
    "promptId": "mwp4-028",
    "title": "Local Renewable Energy Projects",
    "prompt": "Some communities are building their own solar gardens, wind turbines and small hydro schemes instead of waiting for national energy companies. What are the reasons for this trend, and what benefits can it bring?",
    "promptZh": "一些社区不等国家能源公司，而是自建太阳能电站、风力涡轮机和小型水电项目。这一趋势的原因是什么？它能带来什么好处？",
    "type": "two-part-question",
    "level": "C1",
    "topic": "community energy",
    "topicZh": "社区能源",
    "essay": "In a growing number of towns and villages, residents have formed cooperatives to install solar panels on school roofs, erect a shared wind turbine on farmland or restore a small water mill. Community energy is still a small share of total supply, but it is growing quickly. Why are local groups taking on projects that were once left to governments and large utilities?\n\nThe first reason is frustration with slow national progress and rising bills. Households watch energy prices jump while government programmes change with each election. A cooperative can act locally within months, and members often receive a share of the income or cheaper electricity. The second reason is trust in local decision-making: residents can choose sites they consider acceptable, protect viewpoints and share the profits with the village hall, sports club or fuel-poverty fund. Government grants and feed-in payments, where they exist, make such schemes financially possible.\n\nThe benefits go beyond clean electricity. Money spent on local generation circulates within the community instead of flowing to distant shareholders. A village solar scheme can fund a minibus for older residents or free insulation for low-income homes. Community projects also create local jobs in installation and maintenance, and they build skills: retired engineers, teachers and farmers often manage the cooperative together with younger volunteers. Schools use the panels as a live lesson in physics and citizenship. Crucially, supporters of renewable energy become harder to dismiss as outsiders when they are neighbours investing their own savings.\n\nThere are challenges. Community groups must navigate planning rules, grid connections and technical risks, and they need honest advice to avoid financial losses. Not every neighbourhood has the money or expertise to start.\n\nLocal energy cannot replace national investment in grids and storage, but it can make the transition faster, fairer and more visible. When people own a share of the wind turbine on the hill, clean energy stops being an abstract policy and becomes a neighbourly fact.",
    "essayZh": "在越来越多的城镇和村庄，居民组成合作社，在学校屋顶安装太阳能板、在农田上竖起共享风力涡轮机，或修复一座小水磨。社区能源在总供应中所占份额仍小，但增长迅速。为什么当地团体要承担曾经留给政府和大公用事业公司的项目？\n\n第一个原因是对缓慢的国家进展和上涨账单的不满。家庭眼看着能源价格飞涨，而政府项目每次选举都变。合作社能在几个月内就地行动，成员常能分得收入或更便宜的电。第二个原因是对地方决策的信任：居民可以选择他们认为可接受的选址，保护景观，并把利润与村礼堂、体育俱乐部或燃料贫困基金共享。政府拨款和上网电价补贴（若存在）使这类计划在财务上可行。\n\n好处超出清洁电力。花在本地发电上的钱在社区内循环，而不是流向远方的股东。村庄太阳能计划可以为老年居民资助小巴，或为低收入家庭提供免费保温改造。社区项目还在安装与维护中创造本地就业，并培养技能：退休工程师、教师和农民常与年轻志愿者一起管理合作社。学校把太阳能板当作物理与公民课的活教材。关键是，当可再生能源支持者是投资了自己积蓄的邻居时，他们更难被当作局外人否定。\n\n也有挑战。社区团体必须应付规划规则、电网接入和技术风险，并需要诚实建议以避免财务损失。并非每个街区都有资金或专业能力起步。\n\n本地能源不能取代国家对电网和储能投资，但能让转型更快、更公平、更可见。当人们拥有山上那台风力涡轮机的一份时，清洁能源不再是抽象政策，而成为邻里间的事实。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Reasons and benefits are clearly explained with vivid, relevant examples.",
        "commentZh": "原因与好处解释清楚，例子生动贴切。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Logical development with smooth transitions.",
        "commentZh": "推进有逻辑，过渡自然。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Good energy vocabulary such as 'cooperative', 'feed-in payments' and 'grid connections'.",
        "commentZh": "使用 cooperative、feed-in payments、grid connections 等能源词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate, varied and fluent.",
        "commentZh": "准确多样且流畅。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章解释社区能源兴起的两大原因（对缓慢国家行动与涨价的不满、对本地决策的信任及补贴支持），并从资金本地循环、社区基金、就业与技能、学校教材、公众认同等角度说明好处，也提到规划、并网和能力门槛。结尾“邻里间的事实”收束有力。",
    "wordCount": 323
  },
  {
    "id": "mws4-029",
    "promptId": "mwp4-029",
    "title": "Should Public Money Fund the Arts?",
    "prompt": "When public budgets are tight, theatres, orchestras, galleries and local festivals often face cuts. Some people say the arts should pay for themselves; others say public funding is essential. What is your view?",
    "promptZh": "公共预算紧张时，剧院、管弦乐团、画廊和本地节庆常面临削减。一些人说艺术应自给自足；另一些人说公共资助必不可少。你的看法是什么？",
    "type": "argumentative-essay",
    "level": "C1",
    "topic": "arts funding",
    "topicZh": "艺术资助",
    "essay": "When a city council needs to save money, the arts budget is an easy target: few voters depend on a gallery for daily survival, and a theatre ticket is not a hospital bed. Yet cutting public funding for culture often costs more in the long run than it saves. I believe public money should support the arts, but with clear conditions and a fair spread across the country.\n\nThe strongest argument is access. Tickets for professional theatre, opera or major exhibitions can cost as much as a day's wages, and without subsidy the arts become a pleasure for the wealthy and tourists. Public funding allows free museum entry, affordable youth theatre, touring orchestras in smaller towns and community choirs in areas where private sponsorship is scarce. Children who never visit a concert hall may never discover a talent or a lifelong interest, and a society that shares cultural experience is more cohesive than one divided by ticket prices.\n\nThe arts also have measurable economic value. Galleries and theatres attract visitors who spend in cafés, hotels and shops, and creative industries employ millions of people, from designers and musicians to technicians and publicists. Local festivals give towns a sense of identity and draw visitors outside the holiday season. Yet economic return should not be the only test; art also helps us understand grief, love and history, and gives communities a way to express who they are.\n\nCritics rightly ask why a professional orchestra should be subsidised while a popular film studio earns millions. Funding bodies should therefore set fair criteria: support excellence and innovation, widen participation, keep tickets affordable and publish how grants are spent. Commercial blockbusters and profitable venues can stand on their own; public money should go where it unlocks cultural opportunity that the market would otherwise ignore.\n\nArt is not a luxury added after roads and schools. It is part of what makes a society worth living in, and a modest, well-accounted share of public spending is a reasonable price for that.",
    "essayZh": "当市议会需要省钱时，艺术预算很容易成为目标：很少有选民靠画廊维持日常生存，一张剧院票也不是病床。然而削减文化公共资金从长远看往往代价高于节省。我认为公共资金应支持艺术，但须有明确条件，并在全国公平分布。\n\n最有力的论点是机会。专业剧院、歌剧或大型展览的票可能贵到一天工资，没有补贴艺术就成为富人和游客的消遣。公共资助使免费博物馆入场、可负担的青年剧场、小城镇的巡演乐团以及私人赞助稀缺地区的社区合唱团成为可能。从未进过音乐厅的孩子可能永远发现不了自己的才能或终身兴趣，而共享文化体验的社会比被票价分隔的社会更有凝聚力。\n\n艺术也有可衡量的经济价值。画廊和剧院吸引游客在咖啡馆、酒店和商店消费，创意产业雇用数百万人，从设计师、音乐家到技术人员和宣传人员。地方节庆给城镇认同感，并在假日旺季之外吸引游客。然而经济回报不应是唯一标准；艺术还帮助我们理解悲伤、爱与历史，并给社区表达自身是谁的方式。\n\n批评者合理地问，为什么专业乐团应获补贴，而一部热门电影赚数百万。因此资助机构应制定公平标准：支持卓越与创新、扩大参与、保持票价可负担，并公布拨款使用情况。商业大片和盈利场馆可以自立；公共资金应投向能开启市场否则忽视的文化机会之处。\n\n艺术不是修完道路和学校后添加的奢侈品。它是让社会值得生活的部分，一笔适度且账目清楚的公共支出是合理代价。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Access, economic and intrinsic arguments are well balanced with conditions for funding.",
        "commentZh": "机会、经济与内在价值论证平衡，并提出资助条件。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Coherent and persuasive structure.",
        "commentZh": "结构连贯有说服力。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Expressive phrases such as 'easy target', 'unlocks cultural opportunity' and 'well-accounted'.",
        "commentZh": "使用 easy target、unlocks cultural opportunity、well-accounted 等有力表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate and varied, with effective concessive clauses.",
        "commentZh": "句式准确多样，让步从句有效。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章反驳“艺术应自给自足”，从票价与机会平等、儿童接触、社区凝聚，以及旅游与创意产业的经济价值论证公共资助的必要，并回应“为何补贴乐团不补贴电影”的质疑，提出公平标准与透明拨款。结尾回扣艺术的 intrinsic 价值，收束自然。",
    "wordCount": 335
  },
  {
    "id": "mws4-030",
    "promptId": "mwp4-030",
    "title": "Eating Well on a Small Budget",
    "prompt": "Many families say that healthy food is too expensive. What problems make it difficult for low-income households to eat well, and what can be done to help them?",
    "promptZh": "许多家庭说健康食品太贵。是什么问题让低收入家庭难以吃好？可以做些什么来帮助他们？",
    "type": "problem-solution",
    "level": "C1",
    "topic": "healthy eating",
    "topicZh": "健康饮食",
    "essay": "A bag of crisps costs less than a punnet of strawberries, and a ready meal costs less than the ingredients for a fresh salad. Shoppers on tight budgets are not ignorant about nutrition; they face real barriers. Understanding those barriers is the first step towards making healthy food affordable for everyone.\n\nThe first obstacle is price and promotion. Supermarkets often discount sugary snacks and processed foods in large multi-buy offers, while fresh fruit, vegetables and fish are sold in smaller portions at higher unit prices. Families with limited money may choose filling, calorie-dense food that stretches further, even if they know it is less healthy. The second obstacle is time and equipment. Parents working long hours or two jobs may have neither the energy to cook from scratch nor a working oven or fridge large enough to store fresh produce. In some neighbourhoods, the nearest affordable greengrocer is a bus ride away, while fast-food outlets cluster near schools and housing estates.\n\nGovernments and communities can act. Planning rules can limit the number of fast-food outlets near schools and support markets and cooperatives selling affordable produce. Supermarkets can be encouraged to offer fruit and vegetables in smaller, cheaper packs and to end misleading promotions. Schools can teach basic cooking on a budget and provide breakfast or holiday meals for children who would otherwise go hungry. Food banks can supply fresh items along with tinned goods and share simple recipes.\n\nHouseholds also benefit from practical ideas: frozen vegetables are nutritious and cheaper than fresh ones that spoil; dried beans and lentils provide cheap protein; and batch cooking on free days saves both money and time during the week.\n\nHealthy eating should not be a middle-class privilege. When prices, shops, time and skills are all addressed together, families on low incomes can feed their children well without sacrificing other essentials.",
    "essayZh": "一袋薯片比一盒草莓便宜，一份即食餐比做新鲜沙拉的食材便宜。预算紧张的购物者并非不懂营养；他们面临真实障碍。理解这些障碍是让每个人都能负担健康食品的第一步。\n\n第一个障碍是价格与促销。超市常以多买优惠打折含糖零食和加工食品，而新鲜水果、蔬菜和鱼以较小份量、较高单价出售。钱有限的家庭可能选择更能填饱肚子、热量密集、更经吃的食物，即使他们知道那不那么健康。第二个障碍是时间与设备。长时间工作或打两份工的父母可能既没精力从头做饭，也没有正常工作的烤箱或足够大的冰箱储存新鲜农产品。在一些街区，最近的可负担果蔬店要坐公交，而快餐店聚集在学校和住宅区附近。\n\n政府与社区可以行动。规划规则可以限制学校附近快餐店数量，支持销售可负担农产品的市场和合作社。可以鼓励超市提供更小更便宜的果蔬包装，并终止误导性促销。学校可以教基础省钱烹饪，并为否则会挨饿的孩子提供早餐或假期餐食。食物银行可以在罐头之外供应新鲜物品，并分享简单食谱。\n\n家庭也能从实际点子中受益：冷冻蔬菜营养丰富且比会坏掉的新鲜蔬菜便宜；干豆和扁豆提供廉价蛋白质；在空闲日批量做饭能在工作日省时省钱。\n\n健康饮食不应是中产阶级的特权。当价格、商店、时间与技能一并得到解决，低收入家庭就能在不牺牲其他必需品的情况下喂好孩子。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Barriers and measures are concrete and mutually reinforcing.",
        "commentZh": "障碍与措施具体且相互呼应。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Clear problem-solution structure with practical detail.",
        "commentZh": "问题—解决办法结构清晰，细节务实。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Good terms such as 'multi-buy', 'calorie-dense', 'food banks' and 'batch cooking'.",
        "commentZh": "使用 multi-buy、calorie-dense、food banks、batch cooking 等恰当表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate and varied; effective parallel lists.",
        "commentZh": "准确多样，并列结构有效。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章开篇用价格对比点明问题，深入分析价格促销、时间设备、购物环境（食物沙漠）等结构性障碍，并从规划、超市、学校、食物银行与家庭实用技巧多方面提出办法，结尾强调健康饮食不应是特权。论证具体、有同理心。",
    "wordCount": 307
  },
  {
    "id": "mws4-031",
    "promptId": "mwp4-031",
    "title": "Privacy and Security in the Digital Age",
    "prompt": "Governments argue that collecting personal data helps prevent crime and terrorism. Civil liberties groups warn that mass surveillance erodes privacy and chills dissent. Discuss both views and give your own opinion.",
    "promptZh": "政府认为收集个人数据有助于预防犯罪和恐怖主义。公民自由团体警告大规模监控侵蚀隐私并压制异议。讨论双方观点并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "privacy and security",
    "topicZh": "隐私与安全",
    "essay": "After a terrorist attack or a banking fraud, the public often asks why authorities did not know more. After a leak of private messages or a mistaken arrest, the same public asks why so much personal information was collected at all. The tension between security and privacy is not a temporary policy dispute; it is a permanent feature of governing a complex society, and it demands a mature response rather than a choice between two slogans.\n\nAdvocates of broad data collection point to concrete successes. Police have located missing children through mobile phone signals, disrupted organised crime by tracing financial transactions, and identified extremist networks from online communication. Modern threats move quickly across borders, and agencies argue that waiting for suspicion before checking data leaves them blind. If citizens have done nothing wrong, the argument runs, they have nothing to fear from being watched.\n\nCritics challenge both the effectiveness and the ethics of that position. Mass collection creates huge databases that are vulnerable to hackers inside and outside government, and analysts may abuse access for personal or political reasons. When people suspect that every search, message and meeting is recorded, they may avoid legitimate political activity, contact journalists less freely or abandon support groups for sensitive health issues. That chilling effect damages democracy even when no one is arrested. Moreover, intelligence agencies often fail to connect information they already hold, as inquiries after several attacks have shown, so collecting more data may not be the missing answer.\n\nA defensible policy must be targeted, transparent and accountable. Surveillance should require judicial approval, be limited in time and scope, and be subject to independent review with published statistics. Whistleblowers who expose illegal snooping should be protected, and citizens should have a legal right to know whether they have been monitored.\n\nSecurity and privacy are not enemies; both serve human dignity. The proper question is not how much data can be gathered, but who authorises it, how long it is kept and who can be held responsible when the power is abused.",
    "essayZh": "恐怖袭击或银行诈骗发生后，公众常问当局为何知道的不够多。私人信息泄露或错误逮捕发生后，同一个公众又问为何要收集那么多个人信息。安全与隐私的紧张不是暂时的政策争议，而是治理复杂社会的永久特征，需要成熟回应，而不是在两条口号之间二选一。\n\n支持广泛收集数据的人指出具体成效。警方通过手机信号找到了失踪儿童，通过追踪金融交易打掉有组织犯罪，通过在线通信识别极端主义网络。现代威胁迅速跨境，机构辩称在产生怀疑后才查数据会让他们失明。支持者的论点还称，如果公民没做错事，就不必害怕被监视。\n\n批评者质疑这一立场的有效性与道德性。大规模收集制造了易受政府内外黑客攻击的庞大数据库，分析人员可能出于个人或政治原因滥用访问权限。当人们怀疑每次搜索、每条消息和每场会面都被记录时，他们可能回避正当政治活动、更不自由地联系记者，或放弃敏感健康问题的互助团体。即使无人被捕，这种寒蝉效应也损害民主。此外，正如数起袭击后的调查所示，情报机构常未能串联已掌握的信息，因此收集更多数据可能并非缺失的答案。\n\n可辩护的政策必须有针对性、透明且可问责。监控应经司法批准，在时间和范围上受限，并接受独立审查与公布统计。揭露非法监听的人应受保护，公民应有法律权利知道是否受到监控。\n\n安全与隐私不是敌人；两者都服务于人的尊严。恰当的问题不是能收集多少数据，而是谁批准、保存多久，以及权力被滥用时谁负责。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both cases are argued fully, with an authoritative and realistic conclusion.",
        "commentZh": "双方论点充分，结论有权威感且现实。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Sophisticated framing and cohesive paragraphing.",
        "commentZh": "框架成熟，段落连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 9,
        "maxScore": 9,
        "comment": "Precise, natural language including 'chilling effect', 'snooping' and 'judicial approval'.",
        "commentZh": "语言准确自然，如 chilling effect、snooping、judicial approval。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Wide range of complex structures used with precision.",
        "commentZh": "复杂句式范围广且精确。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以公众在袭击与泄露事件后自相矛盾的反应开篇，精准点出安全与隐私的永恒张力。既举出手机信号、金融追踪等具体成效，也从数据库风险、滥用、寒蝉效应、情报机构整合失败等角度反驳，最后提出司法批准、独立审查、举报人保护等可操作原则，结论有力。",
    "wordCount": 339
  },
  {
    "id": "mws4-032",
    "promptId": "mwp4-032",
    "title": "Automation and the Meaning of Work",
    "prompt": "Artificial intelligence and robotics are replacing many routine jobs and beginning to perform tasks once thought to require professionals. Some fear mass unemployment; others expect new forms of work and more leisure. What is your view?",
    "promptZh": "人工智能与机器人正在取代许多常规岗位，并开始执行曾被认为需要专业人士的任务。一些人担心大规模失业；另一些人期待新的工作形式与更多闲暇。你的看法是什么？",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "automation",
    "topicZh": "自动化",
    "essay": "Every industrial revolution has provoked predictions of mass unemployment, and every time the economy has created new kinds of work. That history is a reason for optimism, but not for complacency. Artificial intelligence differs from earlier automation because it performs cognitive as well as physical tasks and improves rapidly, so the transition may be far more compressed and socially disruptive than the spread of the factory or the computer.\n\nThe optimistic case is substantial. Automation has already removed millions of dangerous, repetitive and exhausting jobs from mines, farms and assembly lines. If machines produce more with less labour, the resulting productivity could fund shorter working weeks, better public services and more time for family life, education and creative pursuits. Those who lose a job may find new roles in maintaining the technology, or in care and education, where human contact is essential and demand is growing. History suggests that fears of a workless future are overblown, provided that education and welfare systems adapt.\n\nThe pessimistic case is equally serious. Unlike earlier machines, software can spread through an economy in months, and displaced workers may not have the skills or geographic mobility to move into new sectors. Routine office work, customer service, translation and even basic legal drafting are vulnerable, and the jobs created in AI may be far fewer than those lost, because the whole purpose is to save labour. Moreover, the dignity of work matters: a job provides not only income but identity, routine and social belonging. A society in which a few engineers own most of the productive technology while millions depend on meagre transfers would be both unstable and morally divided.\n\nGovernment can shape which prospect emerges. It should invest heavily in lifelong retraining, tax the gains from automation fairly, support small businesses adopting new tools and strengthen social insurance so that losing a job does not mean losing healthcare or housing.\n\nI am cautiously optimistic that new work will appear in care, education, craft and oversight. But I also believe that, as productivity rises, the rewards must be shared beyond shareholders. If machines take over the tedious part of our labour, we should have more time to be human, not more insecurity about our place in the economy.",
    "essayZh": "每一次工业革命都引发大规模失业的预言，而每一次经济都创造出新类型的工作。这段历史让人乐观，但并非自满的理由。人工智能不同于早先的自动化，因为它既执行体力任务也执行认知任务，并且进步迅速，因此转型可能比工厂或计算机的普及更压缩、更具社会破坏性。\n\n乐观的理由很充分。自动化已把数百万危险、重复和疲惫的工作从矿山、农场和装配线上移走。如果机器用更少劳动生产更多，由此带来的生产率可以资助更短工作周、更好公共服务，以及更多家庭生活、教育和创造追求的时间。失去工作的人可能在技术维护，或在需要人际接触且需求增长的照护与教育中找到新角色。历史表明，只要教育和福利体系适应，对无工作未来的恐惧被夸大了。\n\n悲观的论点同样严肃。与早期机器不同，软件能在几个月内扩散到整个经济，而被替代的工人可能缺乏技能或地理流动性进入新部门。常规办公室工作、客服、翻译甚至基础法律文书都易受影响，而人工智能创造的工作可能远少于失去的工作，因为其全部目的就是节省劳动。此外，工作的尊严很重要：工作不仅提供收入，还提供身份、日常与社交归属。一个少数工程师拥有大部分生产技术、数百万人依赖微薄转移支付的社会，既不稳定，也在道德上分裂。\n\n政府可以塑造哪种前景出现。应大力投资终身再培训，对自动化收益公平征税，支持采用新工具的小企业，并加强社会保险，使失业不意味着失去医疗或住房。\n\n我谨慎乐观地认为新工作会出现在照护、教育、手工艺和监督领域。但我也相信，随着生产率提高，回报必须超越股东分享。如果机器接管我们劳动中乏味的部分，我们应有更多时间做人，而不是对自己在经济中的位置更多不安。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A nuanced, well-supported view that engages with both optimism and serious risks.",
        "commentZh": "观点细致且有支撑，兼顾乐观与严肃风险。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Argument is clearly staged and elegantly linked.",
        "commentZh": "论证层次清晰，衔接优雅。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong expressions such as 'cognitively as well as physically', 'meagre transfers' and 'social insurance'.",
        "commentZh": "使用 cognitively as well as physically、meagre transfers、social insurance 等有力表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Wide and accurate range of complex structures.",
        "commentZh": "复杂结构范围广且准确。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以历史类比开篇，指出人工智能因兼具认知能力而不同。乐观面（危险工作消失、生产率红利、新照护岗位）与悲观面（扩散快、技能错配、工作尊严、财富集中）都充分展开，政策建议具体，结论区分“机器接管乏味劳动”与“人的安全感”。可补一处具体职业被替代的数据或案例。",
    "wordCount": 372
  },
  {
    "id": "mws4-033",
    "promptId": "mwp4-033",
    "title": "Meritocracy: Fair or Illusion?",
    "prompt": "Many societies claim to be meritocratic: people are said to succeed through talent and effort. Critics argue that family wealth, connections and luck matter more than we admit. What is your view?",
    "promptZh": "许多社会自称精英体制：人们据说靠才能和努力成功。批评者认为家庭财富、人脉和运气比我们承认的更重要。你的看法是什么？",
    "type": "opinion-essay",
    "level": "C2",
    "topic": "meritocracy",
    "topicZh": "精英体制",
    "essay": "The promise that anyone can rise through ability and hard work is one of the most appealing ideals of modern societies. Yet the ideal is only as fair as the starting line, and in most countries the starting line is tilted by family wealth, schooling and social networks. Meritocracy is a worthy aspiration, but an illusion when it is used to excuse inherited advantage.\n\nEvidence for the importance of background is hard to dismiss. Children from wealthy families receive better nutrition, stable housing, private tutoring, unpaid internships and the confidence that comes from seeing professionals at the dinner table. In countries where university is expensive, parental money shapes which qualifications are possible. Even measured intelligence is influenced by environment, and a person's first job often comes through a relative's friend. Meanwhile, a talented child who must work at sixteen to support the family may never discover her potential in physics or law. When outcomes differ so sharply because of birth, calling the result a pure meritocracy mistakes privilege for desert.\n\nDefenders respond that the alternative is worse. Hereditary privilege and arbitrary favouritism are less efficient and less just than selecting people by ability, and meritocratic procedures such as blind recruitment, standardised examinations and transparent promotion criteria have opened doors to many first-generation professionals. They also argue that inequality is acceptable if positions are genuinely open to talent: the problem is not unequal outcomes, but unequal opportunities. That is a fair point, and it helps explain why meritocratic tools, imperfect as they are, remain valuable.\n\nSo what should a supporter of meritocracy do? Defend the principle while attacking the obstacles to it. That means heavy investment in early education and health for poor children, free or affordable higher education, paid internships so that only the rich can afford to work for nothing no longer, and transparency in hiring and promotion. It also means a welfare floor and decent wages so that failure does not mean destitution.\n\nA genuine meritocracy is not a society that worships winners and blames losers. It is one that keeps working to make talent matter more than the family a child is born into. Until then, we should be honest that success is partly a gift of luck, and cultivate humility along with ambition.",
    "essayZh": "靠能力和努力工作任何人都能上升的承诺，是现代社会最有吸引力的理想之一。然而这一理想只有在起跑线公平时才公平，而在多数国家，起跑线被家庭财富、学校教育和社交网络倾斜。精英体制是值得追求的愿景，但当它被用来为继承的优势开脱时，就成了一种幻觉。\n\n背景重要的证据难以忽视。富裕家庭的孩子获得更好的营养、稳定住房、私人辅导、无薪实习，以及在餐桌上看到专业人士所带来的自信。在学费昂贵的国家，父母的钱决定能取得哪些资格。即使测得的智力也受环境影响，一个人的第一份工作常来自亲戚的朋友。同时，一个必须十六岁打工养家、有天赋的孩子可能永远发现不了自己在物理或法律上的潜力。当结果因出生而差异如此之大，把结果称为纯粹的精英体制就是把特权误认为应得。\n\n捍卫者回应说替代方案更糟。世袭特权和任人唯亲比按能力选拔更低效、更不公正，而盲招、标准化考试和透明晋升标准等精英工具已为许多第一代专业人士打开大门。他们还认为，如果职位真正向人才开放，不平等可以接受：问题不在结果不平等，而在机会不平等。这是公允的观点，有助于解释为何有缺陷的精英工具仍有价值。\n\n那么精英体制的支持者该做什么？捍卫原则，同时攻击阻碍原则的障碍。这意味着大力投资贫困儿童的早期教育和健康、提供免费或可负担的高等教育、提供带薪实习以免只有富人才能白干活，以及招聘和晋升的透明。还意味着福利底线与体面工资，使失败不意味着赤贫。\n\n真正的精英体制不是崇拜赢家、责怪输家的社会。它是不断努力让才能比孩子出生的家庭更重要的社会。在那之前，我们应诚实承认成功部分源于运气，并在雄心之外培养谦逊。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A mature, balanced argument that defends the principle while exposing its misuse.",
        "commentZh": "论证成熟平衡，既捍卫原则也揭露滥用。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Well-developed paragraphs and a clear concluding stance.",
        "commentZh": "段落展开充分，结论立场清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Eloquent phrases including 'mistakes privilege for desert', 'inherited advantage' and 'welfare floor'.",
        "commentZh": "使用 mistakes privilege for desert、inherited advantage、welfare floor 等有力表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate complex structures; one Chinese character appears in the translation but English is clean.",
        "commentZh": "复杂结构准确；译文有个别用词可更统一，英文本身干净。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章立场成熟：精英体制是值得追求的理想，但若被用来为继承优势开脱便成幻觉。论据具体（营养、住房、辅导、无薪实习、第一份工作靠关系、十六岁打工），也肯定盲招、标准化考试等精英工具的价值，并给出可操作建议。译文有一处夹用英文单词“societal”，请统一为中文“社会”。",
    "wordCount": 377
  },
  {
    "id": "mws4-034",
    "promptId": "mwp4-034",
    "title": "Adaptation or Mitigation First?",
    "prompt": "Faced with climate change, governments can either cut greenhouse gas emissions (mitigation) or prepare for floods, heatwaves and rising seas (adaptation). Which should receive more priority, and why?",
    "promptZh": "面对气候变化，政府可以削减温室气体排放（减缓），也可以为洪水、热浪和海平面上升做准备（适应）。哪一项应获得更多优先，为什么？",
    "type": "two-part-question",
    "level": "C2",
    "topic": "climate policy",
    "topicZh": "气候政策",
    "essay": "Climate policy divides into two broad responses. Mitigation means reducing the greenhouse gases that cause warming: replacing coal and petrol, protecting forests and redesigning industry. Adaptation means preparing for the changes already under way: building flood defences, planting shade trees and warning systems, changing farming practices and protecting coastlines. Since public money and political attention are finite, governments face a genuine choice about priority.\n\nThe case for giving priority to mitigation is that it addresses the root cause. Every tonne of carbon dioxide avoided this decade reduces the scale of future warming for centuries, whereas adaptation only limits damage from warming that has already been locked in. If mitigation is delayed, adaptation will eventually face conditions beyond engineering: heatwaves too severe for outdoor work, coastal cities that cannot be defended at reasonable cost, and mass displacement of populations. Poorer countries, which have contributed least to emissions and have the least money to adapt, argue most strongly that rich polluters must cut first. Investments in renewable energy, efficient buildings and public transport also create jobs and reduce air pollution here and now.\n\nYet giving priority to mitigation alone would be reckless. The climate is already responding, and the World Health Organization estimates that heat and flooding already affect millions each year. A city that ignores flood warnings or refuses to plan for extreme heat will suffer preventable deaths while waiting for global emissions to fall. Adaptation often delivers immediate local benefits: green roofs lower cooling bills, restored wetlands buffer storms, and drought-resistant crops protect farmers' incomes. Many adaptation measures are relatively cheap and can be implemented by local governments without waiting for international agreements.\n\nIn my view, the question should not be settled by choosing one side. Mitigation must remain the global priority because only it can stabilise the climate in the long run, but adaptation deserves far more investment than it currently receives, especially in vulnerable regions. Climate finance should fund both: rapid emission cuts in high-income countries and predictable support for poorer nations to adapt.\n\nDelay in either area raises the cost of the other. A responsible government treats mitigation as insurance against catastrophe and adaptation as protection against harm that can no longer be avoided.",
    "essayZh": "气候政策分为两大类应对。减缓意味着减少导致变暖的温室气体：替代煤炭和汽油、保护森林、重新设计工业。适应意味着为已经发生的变化做准备：建设防洪设施、种植遮阴树和预警系统、改变耕作方式、保护海岸线。由于公共资金和政治注意力有限，政府面临真正的优先顺序选择。\n\n优先减缓的理由是它针对根源。本十年避免的每一吨二氧化碳都能在数百年尺度上减小未来变暖的规模，而适应只能限制已经锁定的变暖所造成的损害。如果减缓被拖延，适应最终将面对工程无法应对的条件：酷热到无法户外工作、无法以合理成本防护的沿海城市、大规模人口流离失所。排放最少、适应资金最少的较贫穷国家最强烈地主张，富裕的污染者必须率先减排。投资可再生能源、节能建筑和公共交通也能在当下创造就业并减少空气污染。\n\n然而只优先减缓会是不负责任的。气候已经在作出反应，世界卫生组织估计高温和洪水每年已经影响数百万人。一个无视洪水预警或拒绝为极端高温做规划的城市，将在等待全球排放下降时遭受可预防的死亡。适应往往带来即时的本地益处：绿色屋顶降低制冷账单，修复湿地缓冲风暴，抗旱作物保护农民收入。许多适应措施相对便宜，地方政府无需等待国际协议就能实施。\n\n我认为不应通过选边来回答这个问题。减缓必须继续作为全球优先，因为只有它能在长期稳定气候，但适应应获得比目前多得多的投资，尤其在脆弱地区。气候资金应同时资助两者：高收入国家快速减排，以及为较贫穷国家适应提供可预测的支持。\n\n任一领域的拖延都会提高另一领域的成本。负责任的政府把减缓视为防灾难的保险，把适应视为对已无法避免之伤害的保护。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Clearly evaluates both options and reaches a reasoned priority with conditions.",
        "commentZh": "清晰评估两种选择，得出有条件的优先判断。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong, logical structure with excellent use of examples.",
        "commentZh": "结构严密有逻辑，例子运用出色。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Precise climate vocabulary such as 'locked in', 'buffer storms' and 'climate finance'.",
        "commentZh": "使用 locked in、buffer storms、climate finance 等精确气候词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Fluent, accurate and varied complex sentences.",
        "commentZh": "复杂句流畅、准确、多样。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章清晰定义减缓与适应，论证减缓针对根源且拖延会让适应超出工程极限，又从即时健康、防洪、农业与地方效益角度说明适应不可偏废，最终提出“减缓为全球优先、适应大幅增加投资”的平衡结论，并指出气候资金应兼顾两者。例子具体，语言精确。",
    "wordCount": 367
  },
  {
    "id": "mws4-035",
    "promptId": "mwp4-035",
    "title": "Should Humans Colonise Other Planets?",
    "prompt": "Some scientists and entrepreneurs argue that humanity must establish settlements on the Moon and Mars to survive future catastrophes. Others say such projects are fantasy and that resources should be spent protecting Earth. To what extent do you agree or disagree?",
    "promptZh": "一些科学家和企业家主张人类必须在月球和火星建立定居点，以在未来灾难中存续。另一些人说这类项目是幻想，资源应用于保护地球。你在多大程度上同意或不同意？",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "space settlement",
    "topicZh": "太空定居",
    "essay": "The image of a permanent city on Mars has become a favourite dream of billionaires and science-fiction readers. Its advocates present it as insurance for humanity: if an asteroid, pandemic or nuclear war devastates Earth, a self-sufficient colony would keep civilisation alive. The ambition is stirring, but as a public priority it is difficult to defend, and I largely disagree that colonising other planets deserves serious resources now.\n\nSupporters make several arguments. First, existential risk: a single inhabited planet is vulnerable, and spreading to other worlds would preserve knowledge and species. Second, scientific and technological spin-offs: the challenges of life support, closed-loop farming and radiation protection could produce innovations useful on Earth. Third, inspiration: a shared project of exploration might unite people and attract students to science and engineering. Some also argue that human curiosity and expansion have always driven progress, and that it is not in our nature to remain confined to one world.\n\nYet the scale and timing of the project undermine those claims. Mars has no breathable air, almost no magnetic field and poisonous soil; settlers would depend on supplies from Earth for decades, so a colony would hardly be 'self-sufficient' insurance in the near future. The cost of establishing and maintaining such a settlement would be astronomical, and every billion spent on rockets is a billion not spent on pandemic preparedness, renewable energy or protecting cities from floods. Worse, talk of escaping to Mars can encourage complacency about preserving the only planet already capable of supporting us. The technological spin-offs are real but could be pursued far more cheaply through targeted research.\n\nThat does not mean abandoning space science. Robotic probes and telescopes deliver remarkable knowledge at a fraction of the cost, and international cooperation in low-Earth orbit is valuable. But large-scale human settlement should wait until it is technically plausible and until Earth is governed with greater care.\n\nHumanity's most urgent task is to keep this planet habitable. If we cannot manage our own atmosphere, water and soil, carrying the same habits to Mars would merely duplicate the problem in a harsher setting.",
    "essayZh": "火星上永久城市的画面已成为亿万富翁和科幻读者最爱的梦想。其倡导者把它呈现为人类的保险：如果小行星、流行病或核战争摧毁地球，一个自给自足的殖民地会让文明存续。这一雄心令人激动，但作为公共优先事项难以辩护，我大体上不同意现在就把可观资源用于殖民其他行星。\n\n支持者提出几点论据。第一，生存风险：单一有人居住的行星很脆弱，扩散到其他世界能保存知识与物种。第二，科技衍生：生命维持、闭环农业和辐射防护的挑战可能产生对地球有用的创新。第三，激励：一个共同的探索项目或许能团结人们，并吸引学生投身科学与工程。一些人还说，人类的好奇心与扩张一直推动进步，局限在一个世界不符合我们的天性。\n\n然而项目的规模与时机削弱了这些说法。火星没有可呼吸的空气、几乎没有磁场，土壤有毒；定居者几十年内都将依赖地球补给，因此在近期很难成为“自给自足”的保险。建立和维持这样一个定居点的成本将极其巨大，而每一十亿花在火箭上的钱，就是没花在大流行准备、可再生能源或保护城市免受洪水上的钱。更糟的是，关于逃往火星的谈论可能让人对保护唯一已能支持我们的星球产生懈怠。技术衍生确实存在，但通过有针对性的研究可以便宜得多地追求。\n\n这不意味着放弃空间科学。机器人探测器和望远镜以极小部分成本带来非凡知识，近地轨道国际合作也很有价值。但大规模人类定居应等到技术上可行、并且地球得到更用心治理之后。\n\n人类最紧迫的任务是保持这颗星球宜居。如果我们管不好自己的大气、水和土壤，把同样的习惯带到火星，只会在更严酷的环境中复制问题。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A clear disagreement is argued with strong counter-arguments and a nuanced alternative.",
        "commentZh": "明确表达不同意，提出有力反驳与细致替代方案。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Well-organised and smoothly linked throughout.",
        "commentZh": "全文组织良好，衔接顺畅。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Precise expressions like 'existential risk', 'closed-loop farming', 'technological spin-offs'.",
        "commentZh": "使用 existential risk、closed-loop farming、technological spin-offs 等精确表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate, elegant complex sentences.",
        "commentZh": "复杂句准确优雅。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章先承认火星定居倡导者的生存风险、科技衍生与激励论据，再以火星环境严酷、近中期无法自给、机会成本巨大、可能助长对地球的懈怠等理由有力反驳，最后区分“放弃空间科学”与“暂缓大规模定居”并肯定机器人探测与近地合作，立场清楚、分寸得当。",
    "wordCount": 348
  },
  {
    "id": "mws4-036",
    "promptId": "mwp4-036",
    "title": "Should Every Student Study the Humanities?",
    "prompt": "Some universities require every student, including future engineers and scientists, to take courses in literature, history or philosophy. Others say students should study only their chosen field. Discuss both views and give your opinion.",
    "promptZh": "一些大学要求所有学生，包括未来的工程师和科学家，修读文学、历史或哲学课程。另一些人说学生应只学所选专业。讨论双方观点并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "general education",
    "topicZh": "通识教育",
    "essay": "A civil engineering student spends most of her week on structures, materials and hydraulics. Should she also be required to read a Shakespeare play, examine the ethics of warfare or write an essay on the causes of a nineteenth-century revolution? Many universities believe so, while others regard such requirements as a distraction from professional training. The two views reflect different ideas about what a degree is for.\n\nSupporters of compulsory humanities study argue that technical expertise without broader judgement is dangerous. An engineer who designs a bridge must weigh cost against safety and understand how a community uses public space; a doctor must interpret a patient's fears, not only test results; a software developer must ask who benefits from an algorithm and who is excluded. Literature trains empathy and attention to language, history reveals how societies change and how evidence is abused, and philosophy sharpens reasoning about right and wrong. These are not ornaments; they are the skills that allow professionals to exercise judgement when rules are ambiguous. Moreover, a university education should prepare citizens, not merely employees, and citizens encounter art, arguments and other cultures throughout life.\n\nCritics respond that students already face heavy timetables and should be free to choose. Forcing a future chemist to take several mandatory humanities courses may waste time that could go to laboratory work, and students often resent requirements they did not choose. Technical fields change quickly, so time is precious. They also argue that ethics and communication can be integrated into professional courses rather than taught as separate subjects, and that students can read widely without formal credits.\n\nMy view is that some humanities study should be required, but its design matters as much as its quantity. Courses should be relevant to the students' futures: engineering students might examine the ethics of technology and disaster failures; science students might study the history of scientific revolutions. A small number of well-taught, discussion-based courses can broaden perspective without overwhelming an already crowded degree.\n\nA university should produce graduates who can build things and ask whether they should be built. That combination is what makes an education truly useful.",
    "essayZh": "土木工程专业的学生一周大部分时间花在结构、材料和流体力学上。她是否还应被要求读一部莎士比亚戏剧、审视战争伦理，或写论文讨论十九世纪革命的起因？许多大学认为应该，另一些则把这类要求视为对专业训练的干扰。两种观点反映了对学位目的的不同理解。\n\n支持必修人文课程的人认为，没有更广阔判断力的技术专长是危险的。设计桥梁的工程师必须权衡成本与安全，理解社区如何使用公共空间；医生必须解读病人的恐惧，而不只是检验结果；软件开发者必须追问算法谁受益、谁被排除。文学训练共情与对语言的敏感，历史揭示社会如何变化、证据如何被滥用，哲学磨砺对是非的推理。这些不是装饰；它们是让专业人员在规则模糊时作出判断的能力。此外，大学教育应培养公民而非仅是雇员，而公民一生都会遇到艺术、论证与其他文化。\n\n批评者回应说学生课表已经繁重，应能自由选择。强迫未来的化学家修几门必修人文课可能浪费时间，这些时间本可用于实验室工作，而学生常常厌恶非自己选择的课。技术领域变化迅速，时间宝贵。他们还认为伦理与沟通可以融入专业课程，而不必作为单独科目教授，学生无需正式学分也能广泛阅读。\n\n我的看法是应要求一定的人文学习，但设计与其数量同样重要。课程应与学生未来相关：工科生可以审视技术伦理与灾难性工程失败；理科生可以学习科学革命史。少量教学精良、以讨论为基础的课程能拓宽视野，又不会压垮已经拥挤的学位。\n\n大学应培养既能建造东西、又能追问该不该建造的毕业生。这种结合才让教育真正有用。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both sides are developed with concrete professional examples and a practical synthesis.",
        "commentZh": "双方论点用具体职业例子展开，并提出务实综合方案。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Elegant, cohesive argument from question to synthesis.",
        "commentZh": "从设问到综合，论证优雅连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong collocations such as 'ambiguous rules', 'sharpen reasoning' and 'ornaments'.",
        "commentZh": "使用 ambiguous rules、sharpen reasoning、ornaments 等有力搭配。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Wide, accurate and natural.",
        "commentZh": "句式广泛、准确自然。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以土木工程学生的一周切入，具体说明人文学习对工程师、医生、软件开发者的判断价值，也如实呈现课表压力、学生自主与技能整合等反对理由，最后提出“应要求但重设计、少量精讲讨论课、与专业未来相关”的务实综合立场，例证贴合专业。",
    "wordCount": 354
  },
  {
    "id": "mws4-037",
    "promptId": "mwp4-037",
    "title": "Tourism and Authenticity",
    "prompt": "As tourism grows, many historic districts replace local bakeries and workshops with souvenir shops and staged folk performances. Some say this destroys authentic culture; others say cultures have always changed and tourism helps them survive. Discuss both views and give your opinion.",
    "promptZh": "随着旅游业增长，许多历史街区用纪念品店和编排的民俗表演取代本地面包店与作坊。一些人说这摧毁了真实文化；另一些人说文化一直在变，旅游帮助它们存续。讨论双方观点并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "tourism and culture",
    "topicZh": "旅游与文化",
    "essay": "In the old quarter of many historic cities, the bakery that once served neighbours now sells key rings, and a festival that marked the harvest is performed daily at fixed hours for ticket holders. Is this the murder of local culture, or simply the latest stage in its long evolution? The debate over authenticity in tourism is emotionally charged, and both sides capture part of the truth.\n\nCritics of mass tourism argue that an essential quality is lost when culture is packaged for visitors. When a workshop closes because rent is higher as a souvenir shop, residents lose both services and the everyday skills that sustained a craft. Staged performances may flatten complex ceremonies into short, colourful excerpts, selecting whatever is photogenic and ignoring meanings that locals consider sacred. Over time, young people may learn a 'tourist version' of their tradition rather than the fuller practice their grandparents knew. The result is a kind of museum of itself: picturesque but hollow, with residents turned into performers and the street into a stage.\n\nDefenders reply that no culture has ever been frozen. Authenticity is not an object kept in a glass case; it is a living process of borrowing, adapting and inventing. The tea ceremony, the tango and countless folk songs were reshaped by markets, migration and audiences long before mass tourism existed. Tourist income can pay for the restoration of buildings, the recording of songs and the teaching of crafts that would otherwise disappear. A young musician paid to perform for visitors may keep playing, and exposure to respectful outside interest can strengthen local pride rather than weaken it.\n\nI believe the outcome depends on power and limits. When residents control the terms of tourism and are not merely employees of outside investors, they can choose which traditions to share and how. Cities can protect essential shops through zoning and rents, avoid turning whole districts into souvenir zones, and encourage visitors to engage with living culture rather than a staged version.\n\nAuthenticity is not purity; it is ownership. A culture that changes on its own terms remains authentic even when tourists are watching. One that is rewritten entirely for their convenience, and emptied of the people who made it, has lost more than it has gained.",
    "essayZh": "在许多历史城市的旧城区，曾服务邻里的面包店如今卖钥匙扣，曾标志丰收的节庆每天按固定时间演给持票观众看。这是对地方文化的谋杀，还是其漫长演进的最新阶段？关于旅游“本真性”的争论情绪强烈，双方都抓住了部分真相。\n\n批评大众旅游的人认为，当文化为游客打包时，某种本质的东西丢失了。当作坊因为纪念品店抬高租金而关门，居民不仅失去服务，也失去维系手艺的日常技能。编排的表演可能把复杂仪式压成短暂艳丽的片段，挑选上镜的部分，忽略当地人视为神圣的意义。久而久之，年轻人可能学到传统的“游客版本”，而不是祖辈所知的更完整实践。结果是一种自身的博物馆：风景如画却空洞，居民变成演员，街道变成舞台。\n\n捍卫者回应说，没有哪种文化曾被冻结。本真性不是玻璃柜里的物件，而是借用、适应与创造的活过程。茶道、探戈和无数民歌早在旅游大众化之前就被市场、迁徙和观众重塑。旅游收入可以支付建筑修缮、歌曲记录和手工艺教学，否则它们会消失。靠为游客表演挣钱的年轻音乐家也许因此得以继续演奏，而尊重的外来兴趣能增强地方自豪感而非削弱它。\n\n我认为结果取决于权力与限度。当居民掌控旅游条件、而不只是外来投资者的雇员时，他们可以选择分享哪些传统以及如何分享。城市可以通过分区和租金政策保护必需店铺，避免把整片街区变成纪念品区，并鼓励游客接触活的日常生活而非编排版本。\n\n本真性不是纯洁，而是自主权。按自身条件变化的文化，即使有游客观看，仍是本真的。完全为游客便利而重写、并抽空创造它的人的文化，失去的比获得的多。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both perspectives are developed with nuance and a distinctive, well-argued conclusion.",
        "commentZh": "双方视角都有细致展开，结论独到且论证充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Beautifully structured with vivid, relevant examples.",
        "commentZh": "结构优美，例子生动贴切。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Rich lexis: 'photogenic', 'a museum of itself', 'authenticity is not purity; it is ownership'.",
        "commentZh": "词汇丰富，如 photogenic、a museum of itself、authenticity is not purity; it is ownership。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Varied, accurate and idiomatic.",
        "commentZh": "句式多样、准确地道。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以旧城区的日常场景切入，深刻对比“舞台化文化”对居民、手艺与仪式的侵蚀，以及文化本就在交流中演变的观点，并以茶道、探戈为例。结尾提出“本真性不是纯洁而是自主权/所有权”的判断，很有洞见。可进一步说明居民如何具体参与旅游决策。",
    "wordCount": 376
  },
  {
    "id": "mws4-038",
    "promptId": "mwp4-038",
    "title": "Ageing Populations: Burden or Opportunity?",
    "prompt": "Many wealthy countries now have more people over 65 than under 20. Some describe this as an economic crisis; others see an opportunity for societies to rethink work, care and community. What are the main effects of ageing, and how should governments respond?",
    "promptZh": "许多富裕国家65岁以上人口如今多于20岁以下人口。一些人将此描述为经济危机，另一些人则视为社会重新思考工作、照护与社区的机会。老龄化的主要影响是什么？政府应如何应对？",
    "type": "two-part-question",
    "level": "C2",
    "topic": "ageing societies",
    "topicZh": "老龄社会",
    "essay": "For the first time in history, most people in wealthy countries can expect to live well into their eighties, and birth rates have fallen sharply. The result is an age structure that no previous generation has known. Ageing is often reported as a looming fiscal catastrophe, with too few workers financing too many pensions. That anxiety captures some real arithmetic, but it misses the choices societies still have about how to respond.\n\nThe economic effects are serious and partly inevitable. As the share of people over 65 rises, the ratio of workers to retirees falls, putting pressure on pension systems, public health services and long-term care. Older people are more likely to live with chronic conditions such as diabetes, arthritis and dementia, which require expensive treatment and daily support. In many places, the shortage of nurses and carers is already acute, and caring responsibilities fall disproportionately on unpaid family members, usually women. Some rural regions lose young people to cities, leaving villages with emptying schools and filled churches.\n\nYet the same demographic shift offers opportunities if societies adapt. Longer lives mean that a person of sixty-five may have twenty healthy years remaining and can continue contributing through paid work, volunteering or grandparent care. Countries such as Japan and Germany have shown that flexible retirement, retraining programs and workplace redesign can keep older people employed longer. The 'silver economy' of leisure, education, housing and health products for older consumers is also a growing market. Moreover, rising life expectancy and lower birth rates are in part signs of success: better sanitation, medicine and education, and greater freedom for women to choose the size of their families.\n\nGovernments should neither deny the costs nor panic. They can make pension systems sustainable by gradually raising retirement ages while protecting workers in heavy physical jobs. They can train and pay care workers properly, and support working carers with flexible leave. They can encourage immigration of skilled workers, and promote age-friendly housing, transport and digital training so that older citizens remain independent and connected.\n\nAgeing is not simply a problem to be solved; it is a new stage in human development. How we treat the oldest generation says much about the values we claim to hold.",
    "essayZh": "历史上第一次，富裕国家的大多数人有望活到八十多岁，而出生率大幅下降。结果是此前任何世代都未经历的人口年龄结构。老龄化常被报道为迫近的财政灾难：劳动者太少，养不起太多领养老金的人。这种焦虑抓住了部分真实算术问题，却忽略了社会在如何应对上仍有的选择。\n\n经济影响严重且部分不可避免。随着65岁以上人口比例上升，劳动者与退休者之比下降，给养老金体系、公共医疗与长期照护带来压力。老年人更可能与糖尿病、关节炎和痴呆等慢性病共存，需要昂贵治疗和日常支持。在许多地方，护士与照护者的短缺已经严重，照护责任不成比例地落在无薪家庭成员尤其是女性身上。一些农村地区年轻人流向城市，留下学校空荡、教堂却坐满的村庄。\n\n然而如果社会调整，同样的人口转变也带来机会。更长的寿命意味着65岁的人可能还有二十年健康时光，可以通过有偿工作、志愿服务或照护孙辈继续贡献。日本和德国等国表明，弹性退休、再培训项目和工作场所重新设计能让老年人更久地留在就业中。面向老年消费者的休闲、教育、住房和健康产品“银发经济”也是增长中的市场。此外，预期寿命上升与出生率下降部分是成功的迹象：更好的卫生、医疗与教育，以及女性更自由地选择家庭规模。\n\n政府既不应否认成本，也不应恐慌。它们可以通过逐步提高退休年龄同时保护重体力劳动者，使养老金体系可持续；妥善培训和支付照护人员，并用弹性假期支持在职照护者；鼓励技术移民，推动适老住房、交通与数字培训，使老年公民保持独立与世界相连。\n\n老龄化不只是要解决的问题；它是人类发展的新阶段。我们如何对待最年长的一代，很大程度上说明了我们声称珍视的价值。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Effects and responses are comprehensive, balanced and specific.",
        "commentZh": "影响与应对全面、平衡且具体。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Clear progression and strong topic sentences.",
        "commentZh": "推进清晰，主题句有力。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Precise policy vocabulary such as 'dependency ratio' (implied), 'silver economy', 'age-friendly'.",
        "commentZh": "使用 silver economy、age-friendly、chronic conditions 等精确表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate, varied and fluent.",
        "commentZh": "准确多样且流畅。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章先坦承老龄化的财政与照护压力（养老金、慢性病、护理短缺、农村空心化），再从长寿带来的贡献年限、日本德国弹性退休、银发经济与寿命/教育/女性选择等角度阐明机遇，最后提出渐进退休、照护者薪酬、移民、适老住房与数字培训等系统对策。结尾有温度。",
    "wordCount": 370
  },
  {
    "id": "mws4-039",
    "promptId": "mwp4-039",
    "title": "The Ethics of Animal Experimentation",
    "prompt": "Medicines and vaccines are tested on animals before human trials, but many people believe the practice is cruel and should be replaced by alternative methods. Discuss both sides of the debate and give your opinion.",
    "promptZh": "药物和疫苗在人体试验前先在动物身上测试，但许多人认为这一做法残忍，应被替代方法取代。讨论争论双方并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "animal testing",
    "topicZh": "动物实验",
    "essay": "Almost every medicine in a pharmacy was tested on mice, rats, rabbits or dogs before it was given to a human being. Supporters of animal research treat this fact as the price of medical progress; opponents regard it as an ethical failure that modern science can now avoid. The disagreement is not about whether animals can feel pain, which is beyond serious doubt, but about how to weigh that suffering against human benefit.\n\nDefenders of animal testing argue that there is no fully equivalent alternative for complex living systems. A new heart drug must show how it affects blood pressure, organs and behaviour over time, and computer models cannot yet reproduce every interaction in a living body. Regulation requires animal tests before vaccines and cancer treatments enter human trials, and most researchers insist that the rules protecting laboratory animals are strict and that suffering is minimised. Without animal studies, they warn, risky treatments would be tested directly on people, and patients would die in the process.\n\nCritics respond that the practice is both cruel and scientifically limited. Animals are not small humans: a drug that harms mice may be safe in people, while aspirin can be toxic to cats, so animal results can mislead researchers and waste years. Millions of animals still live in small cages and undergo procedures that would be unacceptable on pets. Moreover, alternatives are improving fast. Human cell cultures, 'organs on a chip', computer simulations and volunteer studies can now predict many effects more accurately. Some countries have already banned cosmetic testing on animals, showing that change is possible.\n\nI believe animal testing should be permitted only as a last resort, not as default. Governments should require researchers to prove that no validated alternative exists before using animals, fund the development of non-animal methods and publish data so that unnecessary duplication is avoided. Standards of housing and pain relief must be enforced, and primates and companion animals deserve special protection.\n\nMedical progress is a great good, but it should not be bought at any price. The ethical goal is to reduce animal use steadily, replace it wherever science allows, and refine remaining procedures so that suffering is kept to the absolute minimum.",
    "essayZh": "药房里几乎每种药物在给人使用前都在小鼠、大鼠、兔子或狗身上测试过。动物研究的支持者把这一事实视为医学进步的代价；反对者视之为现代科学如今能够避免的伦理失败。分歧不在于动物是否能感受痛苦——这已毋庸置疑——而在于如何把这种痛苦与人类利益相权衡。\n\n为动物测试辩护的人认为，对于复杂生命系统尚无完全等同的替代品。一种新心脏药物必须显示它如何随时间影响血压、器官和行为，而计算机模型尚无法再现活体内的每一种相互作用。监管要求疫苗和癌症治疗进入人体试验前先做动物测试，多数研究者坚持保护实验动物的规则严格且痛苦被降到最低。他们警告，没有动物研究，有风险的疗法会直接在人体上试验，患者将在过程中死亡。\n\n批评者回应说，这种做法既残忍又在科学上有局限。动物不是缩小版人类：对小鼠有害的药物可能对人体安全，而阿司匹林对猫可能有毒，因此动物结果可能误导研究者并浪费数年。数以百万计的动物仍生活在狭小笼中，经历若用于宠物将不可接受的操作。此外，替代方法进步很快。人体细胞培养、器官芯片、计算机模拟和志愿者研究如今能更准确预测许多效应。一些国家已禁止化妆品动物测试，表明改变是可能的。\n\n我认为动物测试只应作为最后手段而被允许，而非默认选项。政府应要求研究者在用动物前证明不存在经过验证的替代方法，资助非动物方法开发，并公开数据以避免不必要重复。饲养和镇痛标准必须执行，灵长类和伴侣动物应获特别保护。\n\n医学进步是巨大善举，但不应该以任何代价换取。伦理目标是稳步减少动物使用，在科学允许之处取代它，并改进剩余程序，使痛苦保持在绝对最低。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both sides are treated fairly and a clear 'last resort' position is argued.",
        "commentZh": "双方得到公正讨论，并清晰论证“最后手段”立场。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Coherent and well developed.",
        "commentZh": "连贯且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Precise vocabulary such as 'organs on a chip', 'validated alternative' and 'last resort'.",
        "commentZh": "使用 organs on a chip、validated alternative、last resort 等精确词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate and varied, with effective rhetorical balance.",
        "commentZh": "准确多样，修辞平衡有效。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章超越“能否感受痛苦”的表层争论，聚焦如何权衡动物痛苦与人类利益。支持方理由（复杂活体、监管要求、避免直接人体试验）与反对方理由（物种差异、误导、动物福利、替代技术进展）都很扎实，并提出“最后手段、验证替代、公开数据、严格福利标准、特别保护灵长类与伴侣动物”的伦理框架。",
    "wordCount": 366
  },
  {
    "id": "mws4-040",
    "promptId": "mwp4-040",
    "title": "Does Language Shape How We Think?",
    "prompt": "Some researchers argue that the language we speak influences how we perceive colour, time, space and even responsibility. Others say thought is universal and language merely expresses it. What is your view?",
    "promptZh": "一些研究者认为，我们所说的语言影响我们如何感知颜色、时间、空间甚至责任。另一些人说思维是普遍的，语言只是表达它。你的看法是什么？",
    "type": "opinion-essay",
    "level": "C2",
    "topic": "language and thought",
    "topicZh": "语言与思维",
    "essay": "Does a Russian speaker, whose language has separate words for dark blue and light blue, actually see two colours where an English speaker sees one? Does a community that greets with 'where are you going?' think differently about privacy? The question of whether language shapes thought is one of the oldest in philosophy and one of the most contested in modern psychology.\n\nThe strong version of the claim, associated with the early twentieth-century linguist Benjamin Lee Whorf, held that languages impose a complete mental framework on their speakers, so that people who speak different tongues inhabit different worlds of thought. That view is now rejected by most researchers, because it would make translation impossible and because human cognition clearly shares many universal capacities: babies grasp object permanence and cause before they speak. Yet a weaker version, known as linguistic relativity, has collected persuasive experimental evidence. Speakers of languages that divide blue into two basic terms sort shades faster across that boundary; languages with absolute directions such as 'north' and 'south' rather than left and right encourage remarkable spatial memory; and the way a language describes accidents (whether it says 'the vase broke' or 'he broke the vase') can subtly shape whether witnesses remember a person as responsible.\n\nNone of this means speakers are prisoners of their grammar. Bilinguals often shift their responses depending on which language they are using, and people can learn new colour categories or spatial strategies through training. Rather, language appears to be a habit of attention: it makes certain distinctions easier and more habitual to notice, while leaving other ways of thinking available.\n\nI find the weak version convincing because it reconciles two obvious truths: human beings share a common cognitive toolkit, and yet the categories we practise daily shape what comes to mind quickly. Language is not a cage, but it is a lens with a particular polish.\n\nThis insight carries practical responsibilities. Teachers should recognise that children's thinking is enriched by reflecting on language, doctors and lawyers should be careful not to mistake fluent wording for precise memory, and societies should respect minority languages not merely as heritage but as distinctive ways of noticing the world. What we say, and how often we say it, quietly shapes what we are disposed to see.",
    "essayZh": "母语中有分别指深蓝和浅蓝两个词的俄语使用者，是否真的在两个英语使用者看到一个颜色的地方看到两个颜色？以“去哪儿”打招呼的社区，对隐私的想法是否不同？语言是否塑造思维的问题，是哲学中最古老的问题之一，也是现代心理学中争议最大的问题之一。\n\n与二十世纪初语言学家本杰明·李·沃尔夫相关的强版本主张认为，语言把完整的思维框架强加给使用者，因此说不同语言的人生活在不同的思想世界。这一观点如今被多数研究者否定，因为它会使翻译不可能，而且人类认知显然共享许多普遍能力：婴儿在说话前就理解客体永存和因果。然而称为语言相对论的弱版本已积累有说服力的实验证据。把蓝色分成两个基本词的语言使用者，在跨过该边界时辨认色调更快；使用“北”“南”等绝对方向而非左右的语言促成了非凡的空间记忆；语言描述意外的方式（说“花瓶碎了”还是“他打破了花瓶”）也能微妙影响目击者是否记得某人应负责。\n\n这一切并不意味着使用者是语法的囚徒。双语者常依据正在使用的语言改变回答，人们也能通过训练学会新的颜色范畴或空间策略。更确切地说，语言是一种注意习惯：它让某些区分更容易、更习惯被注意到，同时让其他思维方式仍然可用。\n\n我觉得弱版本令人信服，因为它调和了两个显而易见的真理：人类共享一套认知工具，而我们日常练习的范畴塑造了什么会迅速浮现在脑海。语言不是牢笼，而是一片经过特别打磨的镜片。\n\n这一洞见带来实际责任。教师应认识到反思语言能丰富孩子的思维，医生和律师应小心不要把流利措辞误当精确记忆，社会应尊重少数语言，不仅视之为遗产，更视之为注意世界的独特方式。我们说什么、说得多频繁，都在悄然塑造我们容易看到什么。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Engages with both sides, distinguishes strong and weak versions, and gives a nuanced opinion.",
        "commentZh": "兼顾双方，区分强弱版本，观点细致。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Excellent structure and vivid examples.",
        "commentZh": "结构出色，例子生动。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 9,
        "maxScore": 9,
        "comment": "Command of academic and idiomatic language such as 'linguistic relativity' and 'a lens with a particular polish'.",
        "commentZh": "熟练运用学术与地道表达，如 linguistic relativity、a lens with a particular polish。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Fluent, varied and accurate.",
        "commentZh": "流畅、多样且准确。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以俄语深浅蓝与“去哪儿”问候开篇，区分沃尔夫的强版本与语言相对论弱版本，引用颜色辨别、绝对方向、意外表述等实验证据，再以双语者和训练可改变回应说明语言不是牢笼而是注意习惯，结尾延伸到教师、医生、律师与少数语言保护，思想密度高。",
    "wordCount": 379
  },
  {
    "id": "mws4-041",
    "promptId": "mwp4-041",
    "title": "Volunteer Tourism: Help or Harm?",
    "prompt": "Each year thousands of young people pay to spend weeks volunteering abroad, teaching English, building schools or caring for wildlife. Some say this 'voluntourism' does real good; others call it a modern form of colonialism. Discuss both views and give your opinion.",
    "promptZh": "每年成千上万的年轻人付费到国外做数周志愿服务，教英语、建学校或照料野生动物。一些人说这种“志愿旅游”确有善效；另一些人称之为现代形式的殖民主义。讨论双方观点并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "volunteer tourism",
    "topicZh": "志愿旅游",
    "essay": "A gap-year student pays three thousand pounds to spend a month painting a school in Tanzania, while local builders who could do the job faster remain unemployed. The trade in short-term volunteering abroad has exploded, and it has provoked a sharp debate about whether good intentions actually produce good outcomes.\n\nSupporters point to tangible contributions. Well-run projects receive money that funds medicines, schoolbooks and conservation research that local budgets cannot cover. Volunteers bring energy, technical skills and international friendships, and many return home as advocates for global health or environmental causes. For the volunteers themselves, living in a different culture can challenge stereotypes and build confidence and practical abilities. Some placements, especially those organised with local partners, fill genuine gaps in staffing and expertise.\n\nCritics reply that the model can do more harm than good. Orphanage volunteering, for example, has been condemned by child-development charities because children become attached to a stream of temporary carers who leave every few weeks, and because some institutions remove children from their families to attract paying volunteers. Construction volunteers can take work from local tradespeople and build classrooms without toilets or ventilation. Medical students sometimes practise procedures beyond their competence on vulnerable patients. More broadly, critics argue that sending inexperienced young people to 'save' poorer communities reinforces a colonial mentality in which the global South is a setting for northern self-discovery.\n\nI believe the decisive question is not whether volunteers are sincere but whether projects are designed and led by local people. Short-term visitors should pay fairly, work under local supervision and leave when their presence no longer helps. Governments can require child-safe and labour safeguards.\n\nCross-cultural exchange and international solidarity are valuable. But they should not be built on the neediness or exposure of others for a line on a student's CV. Voluntourism is worth keeping only when local communities hold the power to say what help they need.",
    "essayZh": "一名间隔年学生付三千英镑去坦桑尼亚给一所学校刷一个月墙，而本地能更快完成工作的建筑工人却失业在家。短期海外志愿服务的交易激增，也引发了关于良好意愿是否真能带来好结果的尖锐争论。\n\n支持者指出实实在在的贡献。运作良好的项目获得资金，为地方预算无法覆盖的药品、课本和保护研究买单。志愿者带来活力、技术技能和国际友谊，许多人回国后成为全球健康或环境事业的倡导者。对志愿者本人，生活在不同文化中能挑战刻板印象、建立自信和实际能力。一些岗位，尤其与本地伙伴共同组织的，填补了人员和专长上的真实缺口。\n\n批评者回应说这一模式可能弊大于利。例如，儿童发展慈善机构谴责孤儿院志愿服务，因为孩子会依恋一批批每几周就离开的临时照护者，而且一些机构为了吸引付费志愿者让孩子离开家庭。建筑志愿者可能抢走本地工匠的工作，还建出没有厕所或通风的教室。医学生有时对脆弱患者施行超出自己能力的操作。更广泛地说，批评者认为把缺乏经验的年轻人送去“拯救”较贫困社区，强化了把全球南方当作北方自我发现背景的殖民心态。\n\n我认为决定性的问题不是志愿者是否真诚，而是项目是否由当地人设计和领导。短期访客应公平付费、在本地监督下工作，并在其存在不再有帮助时离开。政府可以要求儿童安全与劳工保障。\n\n跨文化交流与国际团结很有价值。但它们不应建立在他人的贫困或暴露之上，只为在学生简历上添一行经历。只有当本地社区有权决定需要什么帮助时，志愿旅游才值得保留。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both cases are argued with concrete, ethically serious examples and a clear condition-based view.",
        "commentZh": "双方论点有具体且伦理严肃的例子，观点明确且有条件。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Vivid opening and tightly organised paragraphs.",
        "commentZh": "开头生动，段落紧凑。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Precise terms such as 'orphanage volunteering', 'temporary carers' and 'colonial mentality'.",
        "commentZh": "使用 orphanage volunteering、temporary carers、colonial mentality 等精确表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate, varied and idiomatic.",
        "commentZh": "准确多样且地道。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以付钱刷墙而本地工人失业的矛盾画面开篇，列举志愿旅游在资金、技术、跨文化友谊与自我成长上的益处，再从孤儿院依恋伤害、抢本地工匠工作、缺乏安全设施的学校、医学生越权操作与殖民心态等角度批评，最终提出“由本地人设计主导、公平付费、儿童与劳工保障”的判断标准，立场清晰有力。",
    "wordCount": 316
  },
  {
    "id": "mws4-042",
    "promptId": "mwp4-042",
    "title": "Should Voting Be Compulsory?",
    "prompt": "Turnout in elections is falling in many democracies, and some countries have made voting compulsory, fining citizens who fail to vote without a good reason. Others say forcing people to vote undermines freedom. What is your view?",
    "promptZh": "许多民主国家的选举投票率在下降，一些国家规定投票为强制义务，对无正当理由不投票的公民处以罚款。另一些人说强迫投票损害自由。你的看法是什么？",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "compulsory voting",
    "topicZh": "强制投票",
    "essay": "In Australia, failing to vote in a federal election can cost a citizen a small fine; in most other democracies, not voting costs nothing at all. As turnout falls across established democracies, compulsory voting is increasingly proposed as a cure for political disengagement. I believe the case for it is weaker than it first appears, and that better reforms exist to strengthen participation.\n\nSupporters argue that compulsory voting makes democracy more representative. If everyone must vote, politicians cannot win by mobilising a narrow, motivated base while ignoring citizens who are young, poor or disillusioned. Compulsory systems also reduce the incentive to suppress turnout and encourage parties to appeal to the whole electorate. In Australia, turnout remains above ninety per cent, and citizens grow up treating voting as a civic duty, like jury service or paying tax. A small fine is a modest nudge, not a punishment, and provision is made for illness, religious objection and travel.\n\nCritics respond that there is a difference between a right and an obligation, and that a democracy should persuade rather than compel. Forcing uninformed citizens to vote may produce a longer ballot line without improving the quality of decisions, and a fine falls hardest on those with chaotic lives, illness or language barriers. Some argue that abstention is itself a political statement, expressing distrust in all candidates. If the only way to increase turnout is to threaten people, perhaps the deeper problem is that parties are not offering them a genuine choice.\n\nI find these objections largely convincing, though I would not rule out compulsory voting forever. More effective reforms are within reach: automatic voter registration, elections on weekends or public holidays, easier postal and advance voting, lowering the voting age for local elections and honest civic education in schools. Proportional representation and transparent funding also make each vote feel more meaningful.\n\nA healthy democracy needs citizens who believe their participation matters, not citizens counting the cost of a fine. Compulsion may raise the number of ballots; it cannot by itself create the informed engagement that makes those ballots valuable.",
    "essayZh": "在澳大利亚，联邦选举不投票可能让公民损失一小笔罚款；在大多数其他民主国家，不投票不需付出任何代价。随着成熟民主国家投票率下降，强制投票越来越多地被提出来医治政治疏离。我认为支持它的理由没有乍看那么强，存在更好的改革来加强参与。\n\n支持者认为强制投票让民主更具代表性。如果人人必须投票，政客就不能靠动员一个狭窄而积极的群体、忽视年轻、贫穷或失望的公民来取胜。强制制度还减少压制投票率的动机，并鼓励政党争取全体选民。在澳大利亚，投票率保持在九成以上，公民从小把投票视为公民义务，就像陪审或纳税。小额罚款是温和的推动而非惩罚，并对疾病、宗教异议和旅行作了安排。\n\n批评者回应说，权利与义务有别，民主应说服而非强迫。强迫不知情的公民投票可能产生更长的选票队伍，却不改善决策质量，而罚款对那些生活混乱、患病或有语言障碍的人打击最大。一些人说弃权本身就是政治表态，表达对所有候选人的不信任。如果提高投票率的唯一办法是威胁人们，也许更深层的问题是政党没有给他们真正的选择。\n\n我认为这些反对意见大体令人信服，不过我不会永远排除强制投票。更有效的改革触手可及：自动选民登记、周末或公共假日投票、更便捷的邮寄与提前投票、降低地方选举投票年龄，以及学校中诚实的公民教育。比例代表制与透明的资金也能让每一票更有意义。\n\n健康的民主需要相信自身参与有意义的公民，而不是盘算罚款成本的公民。强制可能提高选票数量；它本身无法创造让这些选票有价值的知情参与。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A reasoned, qualified disagreement that offers credible alternatives.",
        "commentZh": "有理有据且有条件的反对，并提出可信的替代改革。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Clear structure and strong conclusion.",
        "commentZh": "结构清晰，结论有力。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Appropriate political vocabulary such as 'turnout', 'nudge', 'proportional representation'.",
        "commentZh": "使用 turnout、nudge、proportional representation 等恰当政治词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate and varied, with effective antithesis.",
        "commentZh": "准确多样，对偶修辞有效。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以澳大利亚罚款与其他民主国家对比开篇，公允呈现强制投票的论点（代表性、抑制压制投票、公民义务、小型罚款与豁免），再以权利/义务之分、质量而非数量、对弱势者负担、弃权作为政治表达等反驳，最后提出自动登记、周末投票、提前投票、公民教育、比例代表制等替代方案，结论金句有力。",
    "wordCount": 346
  },
  {
    "id": "mws4-043",
    "promptId": "mwp4-043",
    "title": "Buying More, Feeling Less",
    "prompt": "People in wealthy countries own far more possessions than their grandparents did, yet surveys often find that they are no happier. Why does consumption keep rising, and does buying things bring lasting satisfaction?",
    "promptZh": "富裕国家的人拥有的物品远多于他们的祖辈，但调查常发现他们并不更幸福。为什么消费持续上升？买东西能带来持久满足吗？",
    "type": "two-part-question",
    "level": "C2",
    "topic": "consumerism",
    "topicZh": "消费主义",
    "essay": "A family in a wealthy country today may own two cars, several televisions and more clothes than anyone can wear in a month, while their grandparents shared a single radio and a wardrobe of sturdy coats. Yet happiness surveys show little long-term gain. Why does consumption keep climbing, and can buying things ever deliver satisfaction?\n\nSeveral forces keep demand high. Advertising and social media turn goods into symbols of identity, suggesting that a new phone or trainers will make us more attractive or successful. Comparisons are particularly powerful: when everyone on the street has a larger television, the ordinary set begins to feel inadequate. Easy credit and same-day delivery remove friction, while planned obsolescence ensures that phones slow down and fashion seasons change before products are worn out. Cities also make consumption an everyday habit, since shopping centres are convenient leisure spaces. In short, people buy not only to use things but to belong, compete and reassure themselves.\n\nMaterial purchases do bring real satisfaction when they solve genuine needs: a reliable washing machine, a warm coat, a bicycle that saves an hour a day. The pleasure of a new purchase, however, fades quickly as people adapt to it, and many goods create new obligations. A bigger house demands more cleaning and heating; a sporty car requires expensive insurance; a full wardrobe can make choosing clothes harder. Research on well-being finds that spending on experiences, on giving to others and on freeing time often produces more durable satisfaction than acquiring more possessions.\n\nDoes this mean buying things is pointless? No, but the source of satisfaction matters. Consumers should ask whether a purchase replaces a broken item, adds genuine convenience, or merely buys a moment of excitement. They can also use the 'declutter' test: which possessions would they replace at all? Governments can help by supporting repair, limiting manipulative advertising to children and making affordable leisure spaces available.\n\nThere is no prize for owning the most. A more satisfying life usually depends on relationships, health and meaningful activity, with possessions as useful tools rather than substitutes for those things.",
    "essayZh": "如今富裕国家的一个家庭可能拥有两辆汽车、几台电视和一个人一个月都穿不完的衣服，而他们的祖辈共用一台收音机和一柜结实的外套。然而幸福感调查显示长期收益甚微。为什么消费持续攀升？买东西能带来满足吗？\n\n有几股力量维持高需求。广告和社交媒体把商品变成身份象征，暗示新手机或运动鞋会让我们更有魅力或更成功。比较尤其有力：当街上每个人都换了更大的电视，家里的普通电视就开始显得不足。便捷信贷和当日送达消除阻力，而计划性淘汰确保手机变慢、时尚季节在产品穿坏前就已更替。城市还让消费成为日常习惯，因为购物中心是便利的休闲空间。简言之，人们买东西不仅为使用，也为归属、竞争和安抚自己。\n\n当物质购买解决真实需求时确实带来满足：可靠的洗衣机、温暖的外套、每天省一小时的自行车。然而新购物的快乐很快随适应而消退，许多商品还会带来新负担。更大的房子需要更多清洁和供暖；运动型汽车保险昂贵；满柜衣服可能让选衣服更难。幸福研究发现，把钱花在体验、赠予他人和腾出时间上，往往比获得更多物品带来更持久的满足。\n\n这是否意味着买东西毫无意义？不是，但满足的来源很重要。消费者应问一笔购买是替换坏掉的东西、增加真正便利，还是只买了一时兴奋。他们也可以用“断舍离”测试：哪些物品是自己根本不会重新买的？政府可以通过支持维修、限制针对儿童的操纵性广告和提供可负担的休闲空间来帮忙。\n\n拥有最多并没有奖品。更满足的生活通常取决于关系、健康和有意义的行动，物品是这些事物的有用工具，而不是替代品。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both questions receive thoughtful, detailed answers.",
        "commentZh": "两问都得到深入细致的回答。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Clear progress from causes to evaluation to advice.",
        "commentZh": "从原因到评价再到建议，推进清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong terms such as 'planned obsolescence', 'same-day delivery' and 'hedonic adaptation' (implied by adapt).",
        "commentZh": "使用 planned obsolescence、same-day delivery、adapt 等有力表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Wide, accurate, natural.",
        "commentZh": "句式广泛、准确自然。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章对比今昔家庭物品开篇，解释消费上升的社会比较、身份符号、便捷信贷、计划性淘汰与城市休闲习惯，区分“解决真实需要”的购买与短暂兴奋，指出大房子、运动车、满柜衣物带来的新负担，并以体验消费、赠予与时间自由研究作支撑。译文有一处夹用英文“coat”，应改为“外套”，个别表述可更统一。",
    "wordCount": 347
  },
  {
    "id": "mws4-044",
    "promptId": "mwp4-044",
    "title": "Regulating the Tech Giants",
    "prompt": "A handful of technology companies now control much of the world's online search, shopping, social communication and advertising. What problems does this concentration of power create, and how should governments respond?",
    "promptZh": "少数科技公司如今控制着世界大部分在线搜索、购物、社交沟通与广告。这种权力集中造成什么问题？政府应如何应对？",
    "type": "problem-solution",
    "level": "C2",
    "topic": "tech monopolies",
    "topicZh": "科技垄断",
    "essay": "A traveller searching for a hotel room, a small shop buying advertising, an app developer seeking users and a citizen looking for news may all pass through the same few digital gatekeepers. In less than two decades, a handful of corporations have come to dominate online markets that much of the economy now depends on. Their scale brings undoubted convenience, but it also creates problems that markets alone do not correct.\n\nThe first problem is market power. Dominant platforms can prefer their own shopping services in search results, charge small businesses rising commissions and copy competing features before rivals can grow. Because network effects reward size, a new entrant faces the choice of being bought or being crushed. The second problem is information and privacy: the same firms collect detailed data on billions of users and use it to target advertising, often without meaningful consent. Third, concentration affects politics. Platforms decide what content spreads, which news appears and whose speech is removed, and their lobbying power can shape the very rules meant to supervise them.\n\nGovernments have several tools. Competition authorities can block mergers that would entrench dominance, require firms to allow users to move their data to other services and mandate interoperability so that messaging or payments work across platforms. Specific rules can stop self-preferencing, where a search engine favours its own shops over rivals. Taxation can capture a fair share of profits earned in countries where the companies hold large markets.\n\nRegulation must be careful, however. Platforms are not only monopolies; they are essential infrastructure, and clumsy rules can raise prices or entrench incumbents by imposing heavy compliance costs that only giants can afford. Decisions should be transparent, evidence-based and subject to appeal, and they should protect innovation and free expression while targeting specific abuses.\n\nDigital markets are no longer a frontier where a light touch is enough. A fair economy needs rules that keep competition alive, protect citizens' data and ensure that gatekeepers answer to the public they serve.",
    "essayZh": "寻找酒店房间的旅客、购买广告的小店、寻找用户的应用程序开发者，以及查找新闻的公民，都可能经过同样几家数字守门人。不到二十年，少数公司已主宰了如今大部分经济所依赖的在线市场。它们的规模无疑带来便利，但也带来了市场自身无法纠正的问题。\n\n第一个问题是市场势力。占主导地位的平台可以在搜索结果中偏向自己的购物服务，向小企业收取不断上涨的佣金，并在对手壮大前复制竞争功能。由于网络效应奖励规模，新进入者面临被收购或被碾碎的选择。第二个问题是信息与隐私：同一批公司收集数十亿用户的详细数据并用来定向广告，常常没有有意义的同意。第三，集中影响政治。平台决定什么内容传播、哪些新闻出现、谁的言论被删除，而它们的游说力量能塑造本应用来监管它们的规则本身。\n\n政府有几种工具。竞争主管机构可以阻止会巩固支配地位的合并，要求企业允许用户把数据迁移到其他服务，并强制互操作性，使即时通讯或支付能跨平台使用。具体规则可以阻止自我优待，即搜索引擎把自家商店排在对手前面。税收可以获取企业在拥有大市场的国家所赚利润的公平份额。\n\n然而监管必须谨慎。平台不只是垄断者；它们是必要的基础设施，笨拙的规则可能提高价格，或通过施加只有巨头才负担得起的沉重合规成本来巩固现有企业。决定应透明、以证据为基础并允许上诉，而且应在针对具体滥用的同时保护创新和言论自由。\n\n数字市场不再是可以轻触监管的边疆。公平的经济需要规则来保持竞争活力、保护公民数据，并确保守门人对他们所服务的公众负责。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Identifies market, privacy and political problems and proposes concrete regulatory tools.",
        "commentZh": "指出市场、隐私与政治问题，并提出具体监管工具。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Very well organised, with a careful qualification of regulation.",
        "commentZh": "组织很好，并审慎限定监管风险。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong policy vocabulary: 'gatekeepers', 'interoperability', 'self-preferencing', 'entrench'.",
        "commentZh": "使用 gatekeepers、interoperability、self-preferencing、entrench 等有力政策词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate, varied and sophisticated.",
        "commentZh": "准确多样且成熟。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以旅客、小店、开发者、公民共同经过少数数字守门人的画面开篇，从市场势力、隐私与数据、政治与言论三方面分析权力集中带来的问题，提出并购审查、数据迁移、互操作、禁止自我优待、公平征税等工具，同时提醒合规成本可能巩固巨头，须透明、可上诉、保护创新。论证专业且平衡。",
    "wordCount": 332
  },
  {
    "id": "mws4-045",
    "promptId": "mwp4-045",
    "title": "The Case for and Against Open Borders",
    "prompt": "Some economists argue that allowing people to move freely between countries would greatly increase global prosperity. Others say that without border controls, public services and social trust would collapse. Discuss both views and give your opinion.",
    "promptZh": "一些经济学家认为允许人们在国家间自由流动会极大增加全球繁荣。另一些人说没有边境管制，公共服务与社会信任会崩溃。讨论双方观点并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "open borders",
    "topicZh": "开放边境",
    "essay": "Imagine that a nurse born in the Philippines could take a job in Germany as easily as a German nurse could move from Munich to Hamburg. Economists who study migration note that this single reform could raise global output by trillions, because workers would move from low-wage regions to places where their labour is far more productive. Yet the same proposal alarms citizens who worry about rapid cultural change, strained hospitals and housing, and security. Open borders remain a thought experiment rather than a realistic policy, but the debate clarifies what migration policy is for.\n\nAdvocates of free movement argue that borders are an accident of birth to which few moral claims attach. A person's country of origin, like their family income, is a lottery, and preventing someone from working where their skills are needed is both unjust and wasteful. Removing barriers would let engineers, carers and farm workers fill shortages, send remittances home and bring new ideas and languages. In wealthy countries with ageing populations, migrants help pay for pensions and start businesses at high rates.\n\nCritics respond that unlimited entry would overwhelm institutions built on national solidarity. If millions arrive within a few years, schools and clinics may lack capacity, housing costs may rise and low-skilled local workers may face falling wages. Some also argue that welfare states depend on a shared sense of belonging; rapid demographic change can weaken support for public goods and fuel populist politics. They add that open movement exposes countries to criminal networks and makes planning impossible. For these reasons, they favour selective, skills-based or humanitarian admission rather than completely open borders.\n\nI believe complete openness is not feasible at present, but the debate exposes the costs of restrictive systems and the benefits of mobility. Governments should expand legal pathways for work and study, recognise foreign qualifications quickly, protect migrants from exploitation and share the costs of resettlement more evenly across regions.\n\nFreedom of movement is not a luxury. Managed with competence rather than fear, it can enrich both newcomers and host societies.",
    "essayZh": "想象一位出生在菲律宾的护士能像德国护士从慕尼黑搬到汉堡那样容易地在德国找到工作。研究移民的经济学家指出，仅这一项改革就能让全球产出增加数万亿，因为劳动者会从低工资地区流向其劳动生产力高得多的地方。然而同一提议让担心文化快速变化、医院和住房紧张以及安全的公民感到恐慌。开放边境仍是一种思想实验而非现实政策，但这场辩论澄清了移民政策的目的。\n\n自由流动的倡导者认为，国界是偶然的出生地，很少带有道德依据。一个人的原籍国就像家庭收入一样是抽签，阻止人们在需要其技能的地方工作既不公正也浪费。消除壁垒能让工程师、照护者和农场工人填补缺口，把钱汇回家乡，并带来新思想与语言。在人口老龄化的富裕国家，移民帮助支付养老金，并以高比率创业。\n\n批评者回应说，无限制入境会压垮建立在民族团结之上的制度。如果几年内到来数百万人，学校和诊所可能容量不足，住房成本可能上升，低技能本地工人可能面临工资下降。一些人还认为福利国家依赖共同归属感；快速人口变化会削弱对公共品的支持，并助长民粹政治。他们补充说，开放流动使国家暴露于犯罪网络，并使规划变得不可能。因此他们支持选择性的、基于技能或人道主义的接纳，而非完全开放边境。\n\n我认为完全开放目前不可行，但这场辩论暴露了限制性制度的代价与流动性的好处。政府应扩大工作与学习的合法途径，快速承认外国资历，保护移民免受剥削，并更均衡地在各地区分担安置成本。\n\n流动自由不是奢侈品。以能力而非恐惧加以管理，它能让新来者与东道社会都更丰富。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong philosophical and economic framing; both sides are treated fairly.",
        "commentZh": "哲学与经济框架有力，双方得到公正对待。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Well structured and coherent.",
        "commentZh": "结构良好且连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Good terms like 'lottery of birth', 'remittances', 'solidarity'.",
        "commentZh": "使用 lottery of birth、remittances、solidarity 等恰当词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Wide range of structures, accurate throughout.",
        "commentZh": "句式范围广且通篇准确。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以菲律宾护士在德国求职的设想切入，清晰呈现支持者“出生抽签不构成道德依据、全球产出与技能匹配、老龄化与创业贡献”的论点，以及反对者“制度容量、住房、低技能工资、福利团结、犯罪网络与规划”的担忧，最终主张扩大合法路径、资历互认、保护移民与均衡分担，立场现实且平衡。",
    "wordCount": 340
  },
  {
    "id": "mws4-046",
    "promptId": "mwp4-046",
    "title": "Statues, Memory and Public Space",
    "prompt": "In recent years, cities have removed or relocated statues of figures associated with slavery, colonialism or oppressive regimes. Some citizens say this erases history; others say public monuments should not honour wrongdoing. Discuss both views and give your opinion.",
    "promptZh": "近年来，多座城市移走或迁移了与奴隶制、殖民主义或压迫性政权有关人物的雕像。一些公民说这抹去了历史；另一些说公共纪念碑不应向恶行致敬。讨论双方观点并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "public monuments",
    "topicZh": "公共纪念碑",
    "essay": "When a crowd pulls down a statue or a council quietly removes one overnight, the argument that follows is rarely only about bronze and stone. It is about who a city chooses to honour, whose story is told to children walking past, and whether public space belongs to everyone. Those who oppose removal fear the erasure of history; those who support it insist that public monuments are statements of value, not neutral archives.\n\nOpponents of removal make a case that deserves a hearing. Removing a statue does not undo the past, and it may allow a community to forget uncomfortable truths rather than confront them. A monument in a museum, accompanied by explanation, can teach visitors how earlier generations glorified slave traders or imperial conquerors; destroyed or hidden, it teaches less. They also warn that campaigns to purify public space can become arbitrary, as figures judged flawed by today's standards may include reformers who also held views we now reject. In their view, contextualisation, new labels and additional monuments are better than erasure.\n\nSupporters of removal reply that a public statue is not a history book. Its placement, scale and inscription honour its subject, and a city that displays a monument at its main square is still making a declaration. Descendants of enslaved or colonised people walk past such figures every day; asking them to treat the statue as a 'teaching moment' can feel like asking victims to tolerate an insult for the education of others. Museums and plaques can preserve memory; public squares should reflect the community that lives there now.\n\nI believe the key lies in process and voice. No council should remove a monument in secret, nor should a statue be defended simply because change is uncomfortable. Residents, historians and affected communities should deliberate openly about what the monument meant when erected, what it means now and what should replace or accompany it. Some statues belong in a museum with honest curation; others may stay, transformed by counter-monuments that tell the missing side of the story.\n\nHistory is best preserved by telling more truth, not less. Public space should honour dignity, and the way a city handles its monuments should itself be an example of democratic patience rather than mob rule or official silence.",
    "essayZh": "当人群推倒一座雕像，或市议会连夜悄悄移走一座时，随之而来的争论很少只关乎铜与石。它关乎一座城市选择尊崇谁、多少孩子的故事被讲给他们听，以及公共空间是否属于每个人。反对移走者担心历史被抹去；支持者坚持公共纪念碑是价值声明，而非中立档案。\n\n反对移走者提出了值得倾听的理由。移走雕像并不能撤销过去，而且可能让社区忘记令人不安的真相，而不是去面对。放在博物馆并附说明的纪念碑能教参观者，早先世代如何美化奴隶贩子或帝国征服者；被毁或藏起来，教得就更少。他们还警告，净化公共空间的运动可能变得武断，因为被今日标准判定有缺陷的人物中，可能包括同样持有我们如今反对之观点的改革者。他们认为，加上背景说明、新标签和新增纪念碑比抹去更好。\n\n支持移走者回应说，公共雕像不是历史书。它的位置、规模和铭文都在尊崇其对象，而一座把纪念像立在主广场的城市仍在作出宣告。被奴役者或被殖民者的后代每天走过这些人物；要求他们把雕像当作“教育时刻”，可能感觉像要求受害者为了教育他人而容忍侮辱。博物馆和铭牌可以保存记忆；公共广场应反映如今住在那里的社区。\n\n我认为关键在于程序与发声。没有议会应秘密移走纪念碑，也不应仅因改变令人不适就捍卫一座雕像。居民、历史学家和受影响社区应公开商议这座纪念碑竖立时意味着什么、如今意味着什么，以及应替换或伴随什么。有些雕像应进入博物馆并配上诚实策展；另一些可以留下，由讲述缺失一面的反向纪念碑改变其意义。\n\n保存历史最好的方式是讲出更多而非更少真相。公共空间应尊崇尊严，而一座城市处理纪念碑的方式本身应是民主耐心的榜样，而非暴民统治或官方沉默。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both sides are explored seriously and the opinion goes beyond a simple verdict.",
        "commentZh": "双方论点均认真探讨，观点超越简单裁决。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Powerful opening and held-together argument.",
        "commentZh": "开篇有力，论证紧凑。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Eloquent vocabulary including 'contextualisation', 'curation' and 'counter-monuments'.",
        "commentZh": "使用 contextualisation、curation、counter-monuments 等有力词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Sophisticated, accurate syntax; effective parallel structures.",
        "commentZh": "句法成熟准确，并列结构有效。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以雕像被推倒或连夜移走的场景开篇，指出争论关乎价值声明而非铜石。反对移走方的历史保存、博物馆语境化与“净化运动武断”论点，支持方的“雕像不是历史书、后代日常感受、公共广场应反映当下社区”论点均有力。结尾主张公开商议、诚实策展、反向纪念碑与民主耐心，思考深刻。",
    "wordCount": 377
  },
  {
    "id": "mws4-047",
    "promptId": "mwp4-047",
    "title": "Who Owns What AI Creates?",
    "prompt": "Generative artificial intelligence can now write novels, paint pictures and compose music after learning from vast numbers of works made by humans. Should the law treat these outputs as the author's work, the machine's, or nobody's?",
    "promptZh": "生成式人工智能如今能在学习大量人类作品后写小说、绘画和作曲。法律应把这些产出视为使用者的作品、机器的作品，还是无人所有的作品？",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "AI authorship",
    "topicZh": "人工智能创作",
    "essay": "A novelist spends months drafting a story; a user types a paragraph of instructions into a generative programme, and a polished chapter appears in seconds. Courts and copyright offices are now asked whether that chapter can be owned and, if so, by whom. The question matters not only for lawyers and technology companies but for the future of creative work.\n\nSome argue that the user should hold the rights, because copyright has always protected the person who makes the choices. The user selects the subject, style, length and mood and edits the result; without those decisions the output would not exist. Protecting that effort would encourage writers, designers and small businesses to use new tools without their work being copied freely by anyone who enters a similar prompt. Others contend that no one can own the product, since copyright traditionally requires a human author and machines cannot be the subject of rights. On this view, AI-generated texts and images resemble works whose protection has expired, available for all to use.\n\nA third concern cuts deeper: the training data. These systems learn from millions of books, songs, photographs and paintings created by people who were never asked or paid. If companies can sell generated outputs while the original creators receive nothing, the law will have enabled an extraordinary transfer of value from artists to technology firms. Yet treating every AI output as infringing would also punish legitimate tools and make the law unworkable.\n\nA fair framework needs several layers. AI companies should be transparent about their training data, compensate creators whose works are used commercially and respect opt-outs. Users should be able to claim rights in outputs they genuinely shape and verify, with clear labelling so consumers know when a work is machine-assisted. Pure machine generation with minimal human involvement might attract no copyright at all, or only a thin protection against direct copying.\n\nCreativity is not a single spark. It grows from culture, labour and choice. The law should protect the human choices in AI-assisted work while ensuring that the human sources feeding the machine are not simply taken for free.",
    "essayZh": "小说家花数月起草一个故事；用户在生成程序里输入一段指令，几秒钟后出现打磨好的一章。法院与版权局如今被问到，这一章能否被拥有，如果能，归谁。这个问题不仅关系到律师和科技公司，也关系到创造性劳动的未来。\n\n一些人认为用户应拥有权利，因为版权一向保护作出选择的人。用户选定主题、风格、长度和基调并编辑结果；没有这些决定，产出就不会存在。保护这种努力会鼓励作家、设计师和小企业使用新工具，而不必担心作品被任何输入相似提示的人免费复制。另一些人主张无人能拥有产出，因为版权传统上要求人类作者，而机器不能成为权利主体。按此观点，AI生成的文本与图像类似保护期已届满的作品，可供所有人使用。\n\n第三种担忧更深刻：训练数据。这些系统从数以百万计由人们创作却从未被征求许可或付费的书籍、歌曲、照片和绘画中学习。如果公司能出售生成产出而原创者分文不得，法律就促成了价值从艺术家向科技公司的惊人转移。然而把每个AI产出都视为侵权也会惩罚正当工具，使法律无法运作。\n\n公平的框架需要多层设计。AI公司应公开训练数据，补偿作品被商业使用的创作者，并尊重退出选择。用户应能对他们真正塑造和核实的产出主张权利，并配有清晰标识，让消费者知道作品是机器辅助的。人类参与极少的纯机器生成可能完全不受版权保护，或仅获针对直接复制的微弱保护。\n\n创造力不是单一火花。它从文化、劳动与选择中生长。法律应保护AI辅助工作中的人类选择，同时确保喂养机器的人类源泉不被白白拿走。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Examines user, no-ownership and training-data positions with depth and proposes a layered framework.",
        "commentZh": "深入考察用户权利、无人所有与训练数据三种立场，并提出多层框架。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Coherent, well-paced and persuasively structured.",
        "commentZh": "连贯、节奏好、结构有说服力。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Precise legal and creative vocabulary: 'copyright', 'opt-outs', 'thin protection'.",
        "commentZh": "使用 copyright、opt-outs、thin protection 等精确法律与创作词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate and varied with clear complex clauses.",
        "commentZh": "句式准确多样，复杂从句清晰。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以小说家数月写作与用户数秒生成一章的对比开篇，逐一分析“用户因作出选择而拥有权利”“机器不能成为作者故无人所有”“训练数据是无偿劳动”三种立场，并批评将一切AI产出视为侵权也不可行。最后提出训练数据透明与补偿、用户对真正塑造的产出主张权利、机器辅助标识与纯机器生成不享版权等分层方案，结论“保护人类选择、不白拿人类源泉”有力。",
    "wordCount": 351
  },
  {
    "id": "mws4-048",
    "promptId": "mwp4-048",
    "title": "In Defence of Boredom",
    "prompt": "Smartphones and streaming services mean that few people are ever left with nothing to do. Some psychologists argue that boredom is valuable and that constant stimulation harms creativity and reflection. To what extent do you agree or disagree?",
    "promptZh": "智能手机和流媒体意味着很少有人无事可做。一些心理学家认为无聊很有价值，持续刺激损害创造力与反思。你在多大程度上同意或不同意？",
    "type": "opinion-essay",
    "level": "C2",
    "topic": "boredom",
    "topicZh": "无聊",
    "essay": "Standing in a queue, waiting for a bus or sitting through a dull afternoon, most people today reach automatically for a phone. Within seconds, boredom is replaced by messages, videos or news. Psychologists have begun to warn that this small habit carries an unexpected cost: boredom, they argue, is not merely an unpleasant gap to be filled but a signal that prompts reflection, creativity and self-knowledge. I largely agree, though boredom is only valuable when it is the ordinary kind rather than chronic distress.\n\nThe case for boredom rests on what happens when the mind is left without external input. In experiments, participants who completed a dull task and were then asked to generate ideas produced more original solutions than those who had been entertained. Interviews with writers, scientists and musicians often reveal that their best ideas arrived during walks or while waiting, not while frantically scrolling. When nothing demands our attention, the brain turns inward, replaying unfinished worries and connecting distant memories. This may feel uncomfortable, but it is where plans, resolutions and creative combinations form. Boredom can also reveal what we genuinely care about: if every quiet moment is filled, we may never notice that a job or friendship no longer interests us.\n\nCritics of the 'boredom is good' argument point out that not all boredom is creative. For a child in a chaotic classroom, a lonely older person or a worker on a repetitive production line, boredom is tied to exclusion, lack of control or depression, and telling them to embrace it is unhelpful. Constant stimulation, on the other hand, can be a lifeline for people in isolated situations and provide genuine learning and connection. The problem is not entertainment itself but automatic, compulsive use that leaves no room for silence.\n\nI therefore agree that society should recover space for unplanned, unstimulated time. Families can keep phones out of meals and bedrooms, schools can allow quiet moments without filling every minute with activities, and adults can choose to walk without headphones. Boredom is not a disease to be eliminated but a room in the mind that needs occasional airing.",
    "essayZh": "在队伍里等待、等公交或熬过一个沉闷下午时，如今大多数人会下意识摸出手机。几秒钟内，无聊就被信息、视频或新闻取代。心理学家开始警告，这个小习惯带来意想不到的代价：他们认为无聊不只是有待填补的不快空白，而是一种促使反思、创造与自我认识的信号。我大体同意，不过无聊只有在日常普通意义上，而非长期痛苦时，才有价值。\n\n支持无聊的理由在于大脑没有外部输入时会发生什么。实验中，完成枯燥任务后被要求想点子的参与者，比先前被娱乐过的人产生更多原创方案。对作家、科学家和音乐家的访谈常显示，最好的想法出现在散步或等待时，而非疯狂刷屏时。当没有什么要求我们注意，大脑转向内部，重放未完成的担忧，连接遥远的记忆。这可能不舒服，但计划、决心和创造性组合就在此形成。无聊还能揭示我们真正关心什么：如果每个安静时刻都被填满，我们可能永远不会注意到一份工作或一段友谊已不再让我们感兴趣。\n\n“无聊有益”论的批评者指出，并非所有无聊都富于创造。对混乱课堂里的孩子、孤独的老人或重复流水线上的工人，无聊与排斥、失控或抑郁相连，告诉他们拥抱无聊没有帮助。另一方面，持续刺激对处于孤立处境的人可能是生命线，并提供真正的学习和联结。问题不在娱乐本身，而在自动、强迫性的使用，使安静毫无空间。\n\n因此我同意社会应找回未计划、无刺激的时间。家庭可以让手机远离餐桌和卧室，学校可以允许安静时刻而不把每一分钟填满活动，成年人可以选择不戴耳机走路。无聊不是要消灭的疾病，而是头脑中需要偶尔通风的房间。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A qualified agreement that distinguishes ordinary boredom from chronic distress.",
        "commentZh": "有条件地同意，区分日常无聊与长期痛苦。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Convincing development with excellent concrete suggestions.",
        "commentZh": "论证有说服力，建议具体出色。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Expressive phrases such as 'a room in the mind that needs occasional airing', 'compulsive use'.",
        "commentZh": "使用 a room in the mind that needs occasional airing、compulsive use 等表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Fluent and accurate with good sentence variety.",
        "commentZh": "流畅准确，句式多样。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章从排队、等车时下意识摸手机写起，论证无聊对创造力、记忆连接与自我认识的价值，并引用枯燥任务后创意实验和创作者访谈；同时区分普通无聊与慢性痛苦，指出 compulsive use 才是问题。结尾提出无手机用餐、安静时刻、不戴耳机散步等具体建议，并以“需要通风的房间”作结，意象贴切。",
    "wordCount": 352
  },
  {
    "id": "mws4-049",
    "promptId": "mwp4-049",
    "title": "Public Health and Personal Freedom",
    "prompt": "During epidemics, governments may require vaccination, quarantine or mask-wearing to protect the population. Some citizens see this as necessary protection; others regard it as an intrusion on personal liberty. Discuss both views and give your opinion.",
    "promptZh": "疫情期间，政府可能要求接种疫苗、隔离或戴口罩以保护人群。一些公民视之为必要保护；另一些人视之为对个人自由的侵犯。讨论双方观点并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "public health ethics",
    "topicZh": "公共卫生伦理",
    "essay": "A highly contagious disease creates a dilemma that liberal societies rarely face so directly: my freedom to refuse a mask or a vaccine affects your risk of illness. During recent epidemics, governments imposed curfews, quarantine and vaccine requirements, and citizens divided sharply over whether these measures were legitimate protection or unacceptable coercion.\n\nDefenders of public health measures begin from the harm principle: freedom may be limited to prevent harm to others. An infected person who refuses to isolate can pass a virus to bus drivers, teachers and elderly relatives, and an unvaccinated health worker can transmit infection to patients who cannot be protected. Hospitals overwhelmed by a surge of cases cannot treat heart attacks or cancer, so individual choices become collective consequences. Public health laws, defenders note, are not new: compulsory quarantine for infectious diseases such as plague, cholera and tuberculosis dates back centuries, and few people dispute that a person with active tuberculosis should not work in a school. Measures can also be designed to respect freedom as far as possible, using time-limited rules, exemptions for medical reasons and transparent evidence.\n\nCritics argue that mandates can slide into paternalism and discrimination. They point to vaccine mandates that cost some workers their jobs, lockdowns that closed small businesses while large chains survived, and mask rules applied inconsistently. For them, bodily autonomy is a fundamental right, and medicine should persuade rather than force. Some communities, scarred by past medical abuses, have deep and rational reasons to distrust authorities. Critics also warn that emergency powers may outlive the emergency and be used against political opponents.\n\nI believe temporary, proportionate and transparent measures are justified when a disease threatens to overwhelm health systems, but they must meet strict tests: the measure must be effective, necessary, time-limited and the least restrictive option available. Precaution does not justify unlimited power.\n\nFreedom and public health are not absolutes that simply clash. A free society depends on healthy citizens, and a healthy society depends on citizens who are treated with honesty and respect, even when asked to make sacrifices for one another.",
    "essayZh": "高传染性疾病制造了自由社会很少如此直接面对的困境：我拒绝口罩或疫苗的自由影响你患病的风险。在近年疫情中，政府实施宵禁、隔离和疫苗要求，公民对这些措施是正当保护还是不可接受的强制产生尖锐分歧。\n\n公共卫生措施的支持者从伤害原则出发：为防止伤害他人，自由可以受到限制。感染者拒绝隔离可能把病毒传给公交司机、教师和年迈亲属；未接种的医护人员可能把感染传给无法受保护的患者。被病例激增压垮的医院无法救治心脏病或癌症患者，因此个人选择成为集体后果。支持者指出，公共卫生法并非新生事物：对鼠疫、霍乱和肺结核等传染病的强制隔离可追溯数百年，几乎无人反对活动性肺结核患者不应在学校工作。措施也可以设计为尽可能尊重自由，如限时规则、医疗豁免和透明证据。\n\n批评者认为强制令可能滑向家长主义和歧视。他们指出让一些员工失业的疫苗强制令、关掉小企业而大型连锁店存活下来的封锁，以及执行不一致的口罩规定。对他们而言，身体自主是基本权利，医学应说服而非强迫。一些曾受医疗虐待创伤的社区对当局有深层而理性的不信任。批评者还警告，紧急权力可能在紧急状态结束后长期保留，并被用来对付政治对手。\n\n我认为，当疾病威胁压垮卫生系统时，临时、相称且透明的措施是正当的，但必须符合严格检验：措施必须有效、必要、限时，并且是可用的限制最少选项。预防原则并不为无限权力辩护。\n\n自由与公共卫生并非简单冲突的绝对物。自由社会依赖健康的公民，健康社会依赖被诚实和尊重对待的公民，即使他们被要求为彼此作出牺牲。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong, balanced ethical and practical analysis with clear conditions for justified mandates.",
        "commentZh": "伦理与实务分析有力平衡，并为正当强制令提出明确条件。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Well argued and coherent.",
        "commentZh": "论证有力且连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Precise terms such as 'harm principle', 'paternalism', 'bodily autonomy', 'proportionate'.",
        "commentZh": "使用 harm principle、paternalism、bodily autonomy、proportionate 等精确词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate and varied complex structures.",
        "commentZh": "复杂结构准确多样。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章直击“我的自由影响你的风险”的核心张力，为公共卫生措施提出伤害原则、历史先例（鼠疫、霍乱、结核隔离）、医护人员传播与医院挤兑等论据，也充分呈现强制令导致失业、小企业受损、身体自主、医疗不信任与紧急权力延续等反驳。最后提出有效、必要、限时、最少限制与透明的检验标准，结尾对自由与健康关系的总结有温度。",
    "wordCount": 345
  },
  {
    "id": "mws4-050",
    "promptId": "mwp4-050",
    "title": "The Housing Crisis in Growing Cities",
    "prompt": "In many successful cities, rents and house prices have risen far faster than incomes, pushing young people and key workers out. What are the main causes of this housing crisis, and what policies could ease it?",
    "promptZh": "在许多成功的城市，房租和房价上涨远快于收入，把年轻人和关键岗位工作者挤走。这场住房危机的主要原因是什么？有哪些政策可以缓解？",
    "type": "problem-solution",
    "level": "C2",
    "topic": "housing affordability",
    "topicZh": "住房可负担性",
    "essay": "A nurse, a teacher and a junior programmer in the same successful city may all find that a modest flat costs more than half their monthly pay. When even full-time workers cannot afford to live near their jobs, the city's success has become its own problem. The housing crisis has several causes, and any serious solution must address them together rather than rely on a single policy.\n\nThe most basic cause is supply failing to keep pace with demand. Growing cities attract jobs and people, but new housing is slow and expensive to build, constrained by scarce land, planning rules and local opposition to development. In some neighbourhoods, restrictive zoning allows only detached houses on large plots, which limits density near transport links. A second cause is investment demand. Low interest rates and the expectation of rising prices turn homes into financial assets; investors leave apartments empty, and short-term holiday rentals take housing off the market. Construction costs, skilled-labour shortages and higher material prices add further pressure. Meanwhile, wages in many ordinary occupations have grown far more slowly than property values, so affordability deteriorates even when new homes are built.\n\nGovernments can act on both supply and demand. Cities should upzone land near stations for apartments, streamline permits for genuinely affordable projects and convert empty offices into homes. Public investment can build social and mixed-income housing, and community land trusts can keep prices affordable permanently. On the demand side, higher taxes on empty homes and foreign investment, or limits on short-term holiday lets, can return properties to residents. Rent controls may protect sitting tenants, but economists warn that badly designed caps can discourage maintenance and new supply, so they should be combined with tenant protection and building programmes.\n\nHousing is not merely a commodity. A city where nurses, cleaners and young families cannot live becomes less diverse and less functional. The goal should be enough homes, at prices linked to local incomes, in liveable neighbourhoods with transport, schools and green space.",
    "essayZh": "同一座繁荣城市里的护士、教师和初级程序员可能都会发现，一套普通公寓的租金超过月薪一半。当连全职工作者都住不起工作地点附近时，这座城市的成功就变成了自己的问题。住房危机有多个原因，任何严肃的解决方案都必须一并处理，而不能依赖单一政策。\n\n最基本的原因是供给跟不上需求。增长中的城市吸引工作和人口，但新住房建设缓慢且昂贵，受限于稀缺土地、规划规则和当地对开发的反对。在一些街区，限制性分区只允许大地块上的独栋住宅，限制了交通枢纽附近的密度。第二个原因是投资需求。低利率和房价上涨预期把住房变成金融资产；投资者让公寓空置，短期度假租赁则把住房撤出市场。建筑成本、熟练劳动力短缺和材料价格上涨带来更多压力。同时，许多普通职业的工资增长远慢于房产价值，因此即使建了新住房，可负担性仍在恶化。\n\n政府可以在供给与需求两端行动。城市应提高车站附近土地的容积率以建公寓，简化真正可负担项目的许可，并把空置办公室改成住宅。公共投资可以建设社会住房和混合收入住房，社区土地信托可以永久保持价格可负担。在需求端，对空置房屋和外国投资征收更高税收，或限制短期度假租赁，可以让房产回到居民手中。租金管制可能保护现有租户，但经济学家警告设计糟糕的上限会抑制维护和新供给，因此应与租户保护及建设计划结合。\n\n住房不仅是商品。一座护士、清洁工和年轻家庭住不起的城市会变得不那么多元，也不那么能运转。目标应是在有交通、学校和绿地的宜居街区中，提供足够多与当地收入相匹配的住房。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Causes and policies are comprehensive, specific and economically literate.",
        "commentZh": "原因与政策全面、具体，且懂经济逻辑。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Clear, logical and cohesive.",
        "commentZh": "清晰、有逻辑且连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong housing-policy vocabulary: 'upzone', 'zoning', 'community land trusts', 'sitting tenants'.",
        "commentZh": "使用 upzone、zoning、community land trusts、sitting tenants 等住房政策词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Sophisticated, accurate and fluent.",
        "commentZh": "成熟、准确、流畅。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以护士、教师和初级程序员都负担不起半薪以上房租的场景开篇，系统分析供给滞后、分区限制、投资与短租需求、建筑成本与工资停滞等原因，并从提高容积率、简化许可、空置办公室改造、社会住房、社区土地信托、空置税、短租限制、谨慎租金管制等方面提出政策组合，结尾回归城市多样性与功能，论证完整专业。",
    "wordCount": 331
  },
  {
    "id": "mws4-051",
    "promptId": "mwp4-051",
    "title": "Learning from Failure",
    "prompt": "Many schools and universities reward success and punish mistakes, yet inventors, scientists and entrepreneurs often say that failure taught them most. Should education deliberately expose students to failure and teach them how to learn from it?",
    "promptZh": "许多学校和大学奖励成功、惩罚错误，然而发明家、科学家和企业家常说失败教给他们最多。教育是否应有意让学生经历失败并教他们如何从中学习？",
    "type": "opinion-essay",
    "level": "C2",
    "topic": "failure in education",
    "topicZh": "失败教育",
    "essay": "A student who receives a low mark may feel that the grade defines her ability; a young scientist whose experiment fails may feel the same. Yet research on learning and the testimony of inventors suggest that mistakes, handled well, are among the most powerful teachers available. I believe education should deliberately create safe opportunities for failure and teach students to analyse it, though it must never humiliate or discourage them.\n\nThe case for productive failure rests on how understanding develops. When a method works immediately, students may follow steps without grasping why; when a prediction fails, they must examine their assumptions, compare explanations and revise their model. Studies of mathematics classrooms find that students who struggle with a challenging problem before being shown the solution often understand the underlying concept more deeply than those who copy a correct method from the start. In science laboratories, experiments that do not work teach students to check equipment, question data and persist. Outside school, entrepreneurs usually fail several times before building a successful business, and resilience is now recognised as a predictor of long-term achievement.\n\nCritics worry that glorifying failure can excuse poor teaching, lower standards or harm vulnerable learners. Students who fail repeatedly without support may conclude that they are simply incapable. Young children, in particular, need early success to build confidence, and public humiliation in class can leave lasting scars. There is a difference between a well-designed challenge and neglect dressed up as rigour.\n\nSchools should therefore design failure carefully. Teachers can set open problems with multiple attempts, mark the reasoning as well as the answer, and require students to write a short analysis of what went wrong and what they would change. Feedback should focus on strategies, not on innate talent. Above all, teachers must model fallibility: when a teacher admits a mistake and corrects it, students learn that errors are information rather than shame.\n\nSuccess without struggle is shallow; failure without support is destructive. Education's task is to place students between the two, where mistakes become the raw material of understanding.",
    "essayZh": "一个拿到低分的学生可能觉得成绩定义了自己的能力；实验失败的年轻科学家可能也有同感。然而学习研究与发明家的证词表明，处理得当的错误是最有力的老师之一。我认为教育应有意识地创造安全的失败机会并教学生分析失败，但绝不能羞辱或打击他们。\n\n“有效失败”的理由建立在理解如何发展之上。当一种方法立即奏效时，学生可能照着步骤做却不明白为什么；当预测失败时，他们必须检查假设、比较解释并修正模型。数学课堂研究发现，在被告知解法前先挣扎于一道难题的学生，往往比从一开始就照抄正确方法的学生更深刻地理解底层概念。在科学实验室，不成功的实验教学生检查设备、质疑数据并坚持。在校外，企业家通常在建成成功企业前失败多次，韧性如今被视为长期成就的预测因素。\n\n批评者担心美化失败会为糟糕教学开脱、降低标准或伤害脆弱学习者。反复失败又得不到支持的学生可能断定自己就是无能。尤其幼儿需要早期成功来建立信心，当众羞辱可能留下长久伤痕。精心设计的挑战与披着严格外衣的忽视是有区别的。\n\n因此学校应精心设计失败。教师可以设置允许多次尝试的开放问题，既评答案也评推理，并要求学生写简短分析说明哪里出错、会怎样改进。反馈应聚焦策略而非天赋。最重要的是，教师要以身示范可错性：当老师承认错误并改正时，学生学到错误是信息而非耻辱。\n\n没有挣扎的成功是浅薄的；没有支持的失败是毁灭性的。教育的任务是把学生放在两者之间，让错误成为理解的原料。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A well-qualified position with strong cognitive and practical evidence.",
        "commentZh": "立场有条件且有充分认知与实践证据。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Elegant structure with a clear distinction between productive failure and neglect.",
        "commentZh": "结构优雅，清晰区分有效失败与忽视。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong phrases such as 'productive failure', 'model fallibility' and 'raw material of understanding'.",
        "commentZh": "使用 productive failure、model fallibility、raw material of understanding 等有力表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate, varied and rhetorically effective.",
        "commentZh": "准确多样，修辞有效。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章从低分学生与失败实验开篇，用数学课堂“先挣扎后讲解”研究、实验室排错与企业家韧性论证失败的学习价值，也认真回应“美化失败可能伤害脆弱学生、降低标准”的质疑，提出开放问题、评推理、写失败分析、策略性反馈与教师示范认错等具体做法。结尾对仗有力。",
    "wordCount": 342
  },
  {
    "id": "mws4-052",
    "promptId": "mwp4-052",
    "title": "Genetically Modified Crops: Promise and Protest",
    "prompt": "Crops engineered to resist pests, drought or disease could improve harvests and reduce pesticide use, yet some consumers and farmers strongly oppose genetically modified organisms. Discuss both sides and give your opinion.",
    "promptZh": "经过工程改造能抗虫、抗旱或抗病的作物可以提高收成并减少农药使用，然而一些消费者和农民强烈反对转基因生物。讨论双方并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "GM crops",
    "topicZh": "转基因作物",
    "essay": "For more than twenty-five years, farmers in the Americas and parts of Asia have grown genetically modified maize, soya and cotton on millions of hectares, while much of Europe has kept them out of fields and supermarket shelves. Supporters present genetic engineering as a precise extension of plant breeding; critics see a technology whose long-term risks and corporate control outweigh its benefits. The disagreement mixes science, economics and public trust.\n\nAdvocates argue that genetic modification is both safer and more precise than older methods. Conventional breeding transfers thousands of genes at random; genetic engineering inserts one or a few known genes, such as a bacterial gene that makes cotton resistant to a particular caterpillar, reducing insecticide spraying and farmer exposure to chemicals. Other traits allow crops to survive drought or salty soils, which matters as climate change intensifies, or to resist viral diseases that devastate papaya and cassava. Golden rice, enriched with vitamin A, was developed to prevent blindness in children whose diets lack the nutrient. Supporters also point to decades of research and to the many scientific academies that have found approved GM foods as safe as conventional ones.\n\nCritics reply that the safety record mostly covers a few commercial crops and that long-term ecological effects are difficult to assess. Genes may spread to wild relatives, creating super-weeds, and herbicide-resistant crops have encouraged heavy use of a single weedkiller. The technology is dominated by a handful of multinational firms whose patents and seed contracts can trap small farmers in debt, particularly in poorer countries. Opponents also argue that GM crops distract from agroecological approaches such as crop rotation and mixed farming, and that consumers have a right to know through clear labelling.\n\nI believe genetic engineering should be evaluated case by case, not celebrated or condemned as a category. Approval must rest on transparent, independent evidence of safety and environmental impact, patents should be balanced by support for public research and small farmers, and mandatory labelling should give consumers the information they are entitled to.",
    "essayZh": "二十五年来，美洲和亚洲部分地区的农民在数百万公顷土地上种植转基因玉米、大豆和棉花，而欧洲大部分地区把它们挡在农田和超市货架之外。支持者把基因工程视为植物育种的精确延伸；批评者认为其长期风险与企业控制大于好处。分歧混合了科学、经济与公众信任。\n\n倡导者认为基因改造比旧方法更安全也更精确。传统育种随机转移数千个基因；基因工程插入一个或几个已知基因，如使棉花抗特定毛毛虫的细菌基因，减少杀虫剂喷洒与农民化学品接触。其他性状让作物耐旱或耐盐，在气候变化加剧时很重要，或抵抗毁掉番木瓜和木薯的病毒。富含维生素A的黄金大米为饮食缺乏该营养的儿童预防失明。支持者还指出数十年研究和许多科学院的结论：已批准的转基因食品与传统食品同样安全。\n\n批评者回应说安全记录主要涉及少数商业作物，长期生态影响难以评估。基因可能扩散到野生近缘种，制造超级杂草；抗除草剂作物鼓励大量使用单一除草剂。该技术由少数跨国企业主导，其专利与种子合同可能让小农陷入债务，在较贫穷国家尤甚。反对者还说转基因作物分散了对轮作、混作等生态农业方法的注意，消费者有权通过清晰标签知情。\n\n我认为基因工程应逐案评估，而不应作为整体被颂扬或谴责。批准必须基于透明、独立的安全与环境影响证据；专利应通过支持公共研究和小农来平衡；强制标签应给消费者他们应得的信息。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both cases are well informed and the opinion is nuanced and practical.",
        "commentZh": "双方论点有充分知识支撑，观点细致务实。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Clear, balanced and well connected.",
        "commentZh": "清晰、平衡、衔接良好。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Scientific and policy vocabulary: 'conventional breeding', 'herbicide-resistant', 'agroecological'.",
        "commentZh": "使用 conventional breeding、herbicide-resistant、agroecological 等科技与政策词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate and varied; excellent control of long sentences.",
        "commentZh": "准确多样，长句掌控出色。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以美洲/亚洲大面积种植与欧洲拒绝的对比开篇，公允呈现支持方论据（精确插入少数基因、抗虫减少农药、抗旱耐盐、黄金大米、数十年研究与科学院结论）与反对方论据（长期生态风险、基因漂移、单一除草剂、跨国专利与小农债务、生态农业替代、消费者标签权），最后主张逐案评估、透明独立证据、平衡专利与公共研究、强制标签，立场专业。",
    "wordCount": 336
  },
  {
    "id": "mws4-053",
    "promptId": "mwp4-053",
    "title": "Whistleblowers: Traitors or Guardians?",
    "prompt": "Whistleblowers reveal wrongdoing inside governments or large companies, often breaking confidentiality rules or laws to do so. Some call them heroes defending the public; others say they betray trust and endanger security. What is your view?",
    "promptZh": "举报人揭露政府或大公司内部的不当行为，为此常违反保密规则或法律。一些人称他们捍卫公众的英雄；另一些人说他们背叛信任、危及安全。你的看法是什么？",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "whistleblowing",
    "topicZh": "举报",
    "essay": "When a nurse leaks evidence that a hospital is hiding infection rates, or a analyst exposes mass surveillance of citizens, the public often learns facts it could never have discovered otherwise. Yet the same act may breach a contract, a secrecy law or the trust of colleagues. Whether whistleblowers are guardians of democracy or disloyal insiders is one of the hardest ethical questions a society faces.\n\nDefenders of whistleblowing point out that large organisations are skilled at hiding misconduct. Internal complaints can be ignored, buried or punished, and regulators may lack the information or courage to act. In these circumstances, leaking documents to a journalist or independent body may be the only way to stop ongoing harm to patients, consumers, workers or the environment. Whistleblowers often pay a heavy price: they lose careers, face lawsuits or legal prosecution, and suffer stress and isolation. Their willingness to do so, supporters argue, shows genuine courage and loyalty to the public interest rather than to an institution. Many legal systems now acknowledge this by offering protection to employees who report wrongdoing through proper channels.\n\nCritics argue that unauthorised leaks can do serious damage. Diplomacy, criminal investigations and military operations depend on confidentiality, and published secrets can endanger informants, soldiers or intelligence methods. Some leaks are selective and politically motivated, misrepresenting documents to damage an opponent. Organisations also need to deliberate privately; if every internal disagreement were leaked, candid advice would dry up. For critics, the right response is stronger internal reporting procedures and independent inspectors, not rewards for breaking the law.\n\nIn my view, whistleblowers deserve legal protection and public sympathy when they act for the public interest, expose serious wrongdoing and first try internal channels, unless those channels are clearly compromised. They should not be protected when leaking solely for money or personal revenge, or when disclosure needlessly endangers lives.\n\nA healthy democracy does not expect citizens to remain silent about abuse. It builds safe, independent routes for truth to come out and punishes those who retaliate against people who speak up in good faith.",
    "essayZh": "当一名护士泄露医院隐瞒感染率的证据，或一名分析员曝光对公民的大规模监控时，公众常能得知否则永远无法发现的事。然而同一行为可能违反合同、保密法或同事的信任。举报人是民主的守护者还是不忠的内部人，是社会面临的最难伦理问题之一。\n\n支持举报的人指出，大型组织善于隐藏不当行为。内部投诉可能被忽视、掩埋或惩罚，监管者可能缺乏信息或勇气行动。在此情况下，把文件泄露给记者或独立机构可能是阻止对患者、消费者、工人或环境持续伤害的唯一途径。举报人往往付出沉重代价：失去职业、面临诉讼或起诉，遭受压力与孤立。支持者认为，他们愿意这样做表明了对公共利益而非机构利益的真正勇气与忠诚。许多法律制度如今通过保护经正当渠道报告不当行为的员工来承认这一点。\n\n批评者认为未经授权的泄露可能造成严重损害。外交、刑事侦查与军事行动依赖保密，公开机密可能危及线人、士兵或情报手段。一些泄露带有选择性和政治动机，歪曲文件以打击对手。组织也需要私下商议；如果每次内部分歧都被泄露，坦诚建议就会枯竭。对批评者而言，正确回应是加强内部报告程序与独立监察，而非奖励违法。\n\n我认为，当举报人为公共利益、揭露严重不当行为并首先尝试内部渠道（除非这些渠道明显失灵）时，他们应得到法律保护与公众同情。仅为金钱或个人报复而泄露，或披露不必要地危及生命时，不应受保护。\n\n健康的民主不指望公民对滥权保持沉默。它建立安全、独立的真相出口，并惩罚报复善意发声者的人。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A clear, principled position with carefully stated conditions.",
        "commentZh": "立场明确有原则，并列出审慎条件。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Balanced, logical and well written.",
        "commentZh": "平衡、有逻辑、写得好。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong terms such as 'genuine courage', 'compromised channels', 'retaliate'.",
        "commentZh": "使用 genuine courage、compromised channels、retaliate 等有力词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Sophisticated and accurate.",
        "commentZh": "成熟准确。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以护士泄露感染率与情报分析员曝光监控为例，分析举报对揭露被掩盖的不当行为、保护患者与公众的必要，也承认其代价（失业、诉讼、压力）并批评未经授权的泄密可能危害线人、行动与坦诚商议。结尾提出保护条件：为公共利益、揭露严重不当、先走内部渠道（除非渠道失灵），并排除为钱或报复、危及生命的情形，论证成熟。",
    "wordCount": 343
  },
  {
    "id": "mws4-054",
    "promptId": "mwp4-054",
    "title": "Why Local Languages Disappear",
    "prompt": "Linguists estimate that half of the world's seven thousand languages may disappear within a century. Why are so many languages disappearing, and what is lost when a language dies?",
    "promptZh": "语言学家估计，世界上七千种语言中可能有一半在一个世纪内消失。为什么如此多语言正在消失？一种语言消亡时，我们失去了什么？",
    "type": "two-part-question",
    "level": "C2",
    "topic": "endangered languages",
    "topicZh": "濒危语言",
    "essay": "Every two weeks, by some estimates, the last fluent speaker of a language dies. The world's linguistic diversity is shrinking faster than at any time in recorded history, and most of the languages at risk are spoken by small communities whose children are switching to a dominant tongue. Why does this happen, and what disappears with each language?\n\nThe causes are chiefly economic and political rather than linguistic. A language survives when parents believe it will help their children prosper. In many regions, however, education, government, courts and well-paid jobs operate in a national or global language, so parents speak to their children in that language to give them an advantage. Migration to cities separates families from the villages where indigenous languages thrived. Past policies of forced assimilation, boarding schools that punished children for speaking their mother tongue, and the stigma attached to rural dialects have also weakened transmission. Television and social media, dominated by a few languages, complete the pressure: a child may hear a minority language from grandparents but use the majority language with friends and online.\n\nWhat is lost is not merely a list of words. Each language encodes detailed knowledge of local plants, weather, navigation and medicine, often built up over many generations. It also carries unique ways of organising experience: some languages mark direction by landscape rather than left and right, some distinguish evidentiality, indicating how a speaker knows what they claim, and some have rich oral epics, songs and prayers that have never been written down. When a language dies, a particular way of seeing the world becomes silent.\n\nLanguages can be revived. Hebrew was reconstructed as a spoken language, and Maori and Welsh have gained speakers through immersion schools and broadcasting. Governments should fund bilingual education, allow indigenous communities to control schools and media, and give minority languages official recognition. Every language protected is a library saved from fire.",
    "essayZh": "据一些估计，每两周就有一位语言最后一位流利使用者去世。世界语言多样性正在以有记录历史上前所未有的速度萎缩，处于危险中的语言大多由孩子正转向主流语言的小社区所说。为什么会这样？每种语言消失时，什么也随之消失？\n\n原因主要是经济与政治的，而非语言学的。当父母相信一种语言能帮助孩子兴旺时，它就能存续。然而在许多地区，教育、政府、法院和高薪工作都用国家或全球语言运作，因此父母用那种语言对孩子说话以给他们优势。迁往城市让家庭离开土著语言繁荣的村庄。过去的强制同化政策、因孩子说母语而惩罚他们的寄宿学校，以及贴在乡村方言上的污名也削弱了传承。由少数语言主导的电视与社交媒体完成最后的压力：孩子可能从祖辈听到少数语言，却与朋友和网上使用多数语言。\n\n失去的不只是一张词表。每种语言都编码着关于当地植物、天气、导航与医疗的详细知识，常经过许多代人积累。它还承载组织经验的独特方式：一些语言按地形而非左右来标示方向，一些区分证据性，表明说话者如何知道自己的主张，还有一些拥有从未写下的丰富口述史诗、歌曲与祈祷文。一种语言消亡时，一种看待世界的特定方式也随之沉寂。\n\n语言可以复兴。希伯来语被重建为口语，毛利语和威尔士语通过沉浸式学校和广播增加了使用者。政府应资助双语教育、允许土著社区管理学校和媒体，并给予少数语言官方承认。每一种得到保护的语言，都是免于火灾的图书馆。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both questions are answered with a rich range of specific examples.",
        "commentZh": "两问均用丰富具体的例子回答。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Clear structure and strong conclusion.",
        "commentZh": "结构清晰，结尾有力。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Specialist terms such as 'evidentiality', 'forced assimilation', 'immersion schools'.",
        "commentZh": "使用 evidentiality、forced assimilation、immersion schools 等专业表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate, varied and fluent.",
        "commentZh": "准确、多样、流畅。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章从“每两周失去一位最后使用者”切入，分析语言消亡的经济政治原因（教育就业语言、城市化、强制同化与寄宿学校污名、电视社交媒体压力），并具体说明失去的不仅是词汇，还包括地方生态知识、方向与证据性等认知方式、口述史诗与祈祷文。最后举希伯来语、毛利语、威尔士语复兴案例，提出双语教育、社区管理学校媒体与官方承认等建议，结尾比喻动人。",
    "wordCount": 316
  },
  {
    "id": "mws4-055",
    "promptId": "mwp4-055",
    "title": "Should Employers Monitor Their Staff Online?",
    "prompt": "Many companies now track employees' emails, keystrokes and even webcams to protect data and productivity. Others say such monitoring destroys trust and invades privacy. What is your view?",
    "promptZh": "许多公司如今追踪员工的邮件、按键甚至摄像头，以保护数据和生产率。另一些人说这种监控摧毁信任、侵犯隐私。你的看法是什么？",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "workplace privacy",
    "topicZh": "职场隐私",
    "essay": "A warehouse worker's picking speed, a call-centre agent's pauses and a remote employee's keystrokes can all be recorded, scored and compared by software. Employers defend these tools as necessary for security and productivity; many workers experience them as surveillance that treats adults like suspects. I believe limited, transparent monitoring for specific security purposes is legitimate, but continuous personal tracking is both ethically questionable and poor management.\n\nThe case for monitoring is not frivolous. Companies hold confidential client data, trade secrets and financial records, and a single careless or malicious employee can cause enormous damage. Banks and hospitals must log who opens which file, and factories use cameras to prevent theft and accidents. In some roles, productivity measurement is reasonable: logistics firms need to know whether deliveries are on time, and call centres may review calls to improve service. Employers also point out that company devices and working hours are provided for work, and that they are legally responsible for what happens on their networks.\n\nYet the case against pervasive surveillance is stronger. Monitoring every email and webcam image creates a climate of suspicion. Employees who feel watched tend to hide problems, avoid asking questions and focus on hitting metrics rather than helping customers. Constant notification and performance scores increase stress, sleep problems and staff turnover. Privacy is also a matter of human dignity: people need a little space to think, make a personal call or recover from a difficult customer. Some systems now use AI to infer emotions or fatigue from facial expressions, which is deeply intrusive and often inaccurate. Data collected for one purpose can later be misused or hacked.\n\nA fair policy rests on three principles: necessity, transparency and proportionality. Employers should track only what a specific risk requires, tell staff in advance what is collected and why, keep data secure and delete it when no longer needed, and never monitor private spaces such as toilets or personal devices. Monitoring should be negotiated with staff representatives and reviewed for bias.\n\nTrust is not a weakness in security; it is the foundation of good work. Firms that explain their rules honestly and judge employees by results rather than every click will earn more loyalty than those that turn the office into a panopticon.",
    "essayZh": "仓库工人的拣货速度、呼叫中心客服的停顿和远程员工的按键都能被软件记录、评分和比较。雇主把这些工具辩护为安全与生产率所需；许多员工却把它们体验为把成年人当嫌疑人的监控。我认为为特定安全目的进行有限、透明的监控是正当的，但持续的个人追踪在道德上可疑，也是糟糕的管理。\n\n支持监控的理由并非无稽。公司持有保密客户数据、商业秘密和财务记录，一个粗心或恶意的员工就能造成巨大损失。银行和医院必须记录谁打开了哪个文件，工厂用摄像头防止盗窃和事故。在某些岗位，生产率衡量是合理的：物流公司需要知道配送是否准时，呼叫中心可能审查通话以改进服务。雇主还指出，公司设备和工作时间是用于工作的，而且他们对网络上发生的事情负法律责任。\n\n然而反对无处不在监控的理由更强。监控每封邮件和摄像头画面制造猜疑氛围。感到被监视的员工往往隐瞒问题、避免提问，并专注于达成指标而非帮助客户。持续提醒和绩效评分增加压力、睡眠问题与员工流失。隐私也关乎人的尊严：人需要一点空间思考、打私人电话或从难缠客户处缓过来。一些系统如今用人工智能从面部表情推断情绪或疲劳，这极其侵扰且常不准确。为一种目的收集的数据日后可能被滥用或遭黑客攻击。\n\n公平政策建立在三原则上：必要性、透明与相称。雇主应只追踪特定风险所需的信息，提前告知员工收集什么及原因，保证数据安全并在不再需要时删除，绝不监控厕所等私密空间或个人设备。监控应与员工代表协商，并审查是否存在偏见。\n\n信任不是安全的弱点；它是良好工作的基础。诚实解释规则、按结果而非每次点击评价员工的公司，会比把办公室变成全景敞视监狱的公司赢得更多忠诚。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A balanced, well-argued position with concrete examples and principles.",
        "commentZh": "立场平衡、论证有力，有具体例子与原则。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Clearly organised and cohesive.",
        "commentZh": "组织清晰、连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong vocabulary including 'pervasive', 'panopticon', 'proportionality'.",
        "commentZh": "使用 pervasive、panopticon、proportionality 等有力词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate and varied; strong final sentence.",
        "commentZh": "准确多样，末句有力。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章从仓库拣货速度、客服停顿与远程按键记录切入，先承认监控在数据安全、防 theft/事故、物流时效与法律合规方面的理由，再以猜疑气候、隐瞒问题、压力流失、人格尊严、AI情绪识别与数据滥用等论据反驳，最后提出必要性、透明、相称三原则及协商审查。结尾“panopticon”对比与信任论点有力。",
    "wordCount": 374
  },
  {
    "id": "mws4-056",
    "promptId": "mwp4-056",
    "title": "Digital Archives and Fragile Memory",
    "prompt": "Libraries and archives once stored knowledge on paper and parchment that lasted centuries. Today much information exists only in digital form, on formats and websites that may disappear within decades. How serious is this problem, and what should be done about it?",
    "promptZh": "图书馆和档案馆曾把知识储存在能保存数百年的纸张与羊皮纸上。如今许多信息只以数字形式存在，格式和网站可能在几十年内消失。这个问题有多严重？应如何应对？",
    "type": "opinion-essay",
    "level": "C2",
    "topic": "digital preservation",
    "topicZh": "数字保存",
    "essay": "A medieval manuscript can still be read after eight hundred years by anyone who knows Latin and has good eyesight. A document saved on a 1990s floppy disk, a link shared in a 2008 blog post or a thesis uploaded to a university page that has since closed may now be unreadable or irretrievable. The transition from paper to digital media has made writing easier, but it has also made memory unexpectedly fragile. I consider this a serious cultural and practical problem, though one that can be substantially reduced by deliberate effort.\n\nDigital fragility takes several forms. The storage media themselves decay: disks fail, cloud companies close and file formats become obsolete as software disappears. A document tied to a proprietary programme may be technically preserved as bytes yet impossible to open. Links rot as websites rearrange or vanish, and social platforms remove posts after policy changes or shutdowns. Even when files survive, their context, authors and versions may be lost, making it hard to verify what was originally written. Public institutions face much the same problem: court records, scientific datasets and government reports increasingly exist only online.\n\nYet digital material also offers extraordinary preservation opportunities that paper never had. The same text can be copied in millions of places at almost no cost, unlike a single fragile manuscript. Projects such as the Internet Archive have stored billions of web pages, and open standards such as PDF/A and plain text make long-term readability more likely. Cloud storage with multiple backups can protect data from fire or flood, provided that copies are kept in different places and managed by responsible institutions.\n\nWhat should be done? Governments should fund national digital preservation programmes with clear standards for formats, checksums and replication, and archives should keep multiple copies in different locations and formats. Copyright exceptions may be needed so libraries can copy and migrate files without breaking the law. Ordinary people can print important documents, back up photographs with open formats and save family stories in more than one place.\n\nPaper was not immortal either; much of it has already crumbled. Digital memory is simply more fragile at a shorter timescale. With sustained care and public commitment, the twenty-first century can avoid becoming a dark age of unreadable files.",
    "essayZh": "一份中世纪手稿在八百年后，任何懂拉丁文、视力尚可的人仍能阅读。而存在上世纪九十年代软盘上的文档、2008年博客中分享的链接，或上传到如今已关闭的大学网页上的论文，现在可能已无法读取或找回。从纸张转向数字媒介让书写更容易，却也让记忆出乎意料地脆弱。我认为这是严重的文化与实际问题，但通过有意识的努力可以大幅缓解。\n\n数字脆弱性有多种形式。存储介质本身会衰变：磁盘损坏、云公司关闭，随着软件消失文件格式也会过时。依赖专有程序的文档可能作为字节被完整保存，却无法打开。随着网站改版或消失链接会腐烂，社交平台在政策变化或关停后删除帖子。即使文件存活，其上下文、作者与版本也可能丢失，使核实原始内容变得困难。公共机构面临同样问题：法院记录、科学数据集和政府报告越来越多地只存在于网上。\n\n然而数字材料也提供了纸张从未有过的非凡保存机会。同一文本几乎不花成本就能复制到数百万个地方，这与唯一而脆弱的手稿不同。互联网档案馆等项目已存储数十亿网页，PDF/A 和纯文本等开放标准让长期可读性更可能。有多个备份的云存储可以保护数据免受火灾或水灾，前提是副本保存在不同地点并由负责任机构管理。\n\n该怎么做？政府应资助国家数字保存项目，制定明确的格式、校验和复制标准，档案馆应在不同地点和格式中保存多份副本。可能需要版权例外，让图书馆能合法复制和迁移文件。普通人可以打印重要文件、用开放格式备份照片，并把家族故事保存到不止一个地方。\n\n纸也并非不朽；许多已经碎裂。数字记忆只是时间尺度更短、更脆弱。通过持续照料与公共承诺，二十一世纪可以避免成为无法读取文件的黑暗时代。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Assesses the seriousness of the problem and offers realistic, layered solutions.",
        "commentZh": "评估问题严重性并提出现实的分层方案。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Eloquent opening and well-structured argument.",
        "commentZh": "开篇有文采，结构良好。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Precise terms such as 'link rot', 'checksums', 'proprietary', 'decay'.",
        "commentZh": "使用 link rot、checksums、proprietary、decay 等精确词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate, varied, elegant.",
        "commentZh": "准确、多样、优雅。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以中世纪手稿八百年后仍可读与软盘、失效链接对比开篇，具体分析介质衰变、格式过时、链接腐烂、平台删帖、上下文丢失、公共记录只存网上等风险，也说明数字复制成本低、互联网档案馆、开放格式与多地备份带来的机遇，最后向政府、档案馆与普通人提出具体措施，结尾深化“纸亦非不朽”。",
    "wordCount": 377
  },
  {
    "id": "mws4-057",
    "promptId": "mwp4-057",
    "title": "Studying Abroad: Growth and Costs",
    "prompt": "Each year millions of university students study in another country for a semester or a full degree. Discuss the advantages and disadvantages of studying abroad and give your opinion.",
    "promptZh": "每年数百万大学生到另一个国家读一学期或整个学位。讨论出国留学的利与弊，并给出你的看法。",
    "type": "advantage-disadvantage",
    "level": "C2",
    "topic": "study abroad",
    "topicZh": "出国留学",
    "essay": "A semester abroad can be the highlight of a degree or an expensive interruption. Students return with new languages, friends across continents and a broader sense of what is possible, yet some also return with debt, missed credits and a nagging feeling that they never quite belonged. The balance depends heavily on preparation and on why the student goes.\n\nThe advantages are considerable. Living in another country forces students to handle daily life in a second language, which builds fluency faster than any classroom. They encounter different ways of teaching: seminars that demand argument, laboratories with different equipment, and assessment systems that reward independent projects. Internationally minded graduates often find wider career opportunities, and the personal growth is hard to overstate: cooking, renting, navigating bureaucracy and making friends from scratch build independence. The experience also teaches cultural humility. A student who has been the outsider, struggling to follow a joke or explain a familiar custom, is less likely to treat people from other countries as stereotypes.\n\nThe disadvantages should not be underestimated. Tuition, flights, visas, insurance and accommodation can make a year abroad unaffordable for students from modest families, and scholarships are limited. Language barriers and loneliness can harm mental health, especially when students are far from familiar support and cannot easily discuss feelings in a second language. Some programmes are poorly integrated with home degrees, so students struggle to transfer credits or take longer to graduate. Other students find that a foreign degree is not recognised by employers at home, or that they spend too much time with compatriots and learn less than they hoped.\n\nI believe studying abroad is valuable but not suitable for everyone in the same form. Shorter exchanges, joint programmes and funded placements can make the benefits accessible to more students, and universities should prepare participants with language training and clear academic agreements. Whether a student goes abroad or stays home, curiosity and effort matter more than the distance travelled.",
    "essayZh": "一个海外学期可能是一个学位的亮点，也可能是一次昂贵的中断。学生回来时带着新语言、跨大洲的朋友和更宽广的可能性，但也有人带回债务、未转成学分的课程，以及总觉得自己没有真正融入的不安。平衡在很大程度上取决于准备和出行理由。\n\n好处相当可观。在另一个国家生活迫使学生用第二语言处理日常生活，这比任何课堂都更快建立流利度。他们接触不同教学方式：要求论证的研讨课、设备不同的实验室，以及奖励独立项目的评估制度。具有国际视野的毕业生往往有更广的职业机会，个人成长更难以尽述：做饭、租房、应付官僚程序、从头交朋友，这些都建立独立性。这段经历还教人文化谦逊。一个做过局外人、努力听懂笑话或解释熟悉习俗的学生，更不会把其他国家的人当作刻板印象。\n\n弊端不应低估。学费、机票、签证、保险和住宿可能让家境普通的学生负担不起一年海外学习，奖学金也有限。语言障碍和孤独可能损害心理健康，尤其当学生远离熟悉支持、难以用第二语言讨论感受时。一些项目与国内学位衔接不佳，学生难以转学分或需更久毕业。另一些学生发现外国学位不被本国雇主认可，或者花太多时间与同胞待在一起，学得不如期望。\n\n我认为出国留学有价值，但并非人人都适合同一种形式。短期交换、联合项目和资助名额能让更多学生获得好处，大学应以语言培训和清晰学术协议做好准备。无论出国还是留下，好奇心和努力都比飞行的距离更重要。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Advantages and disadvantages are thorough and the opinion is realistic and inclusive.",
        "commentZh": "利弊全面，观点现实且具包容性。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Clear, elegant and well linked.",
        "commentZh": "清晰、优雅、衔接良好。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Rich expressions such as 'nagging feeling', 'cultural humility', 'modest families'.",
        "commentZh": "使用 nagging feeling、cultural humility、modest families 等丰富表达。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate and varied.",
        "commentZh": "准确多样。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章开篇辩证：海外学期既可能是亮点也可能是昂贵中断。好处覆盖语言沉浸、教学方式、职业机会、独立生活能力与文化谦逊；弊端涵盖经济门槛、心理健康与孤独、学分衔接、学位认可与同胞圈限制。结尾提出短期交换、联合项目、资助名额与语言学术准备，并强调好奇心与努力比距离更重要，结论务实。",
    "wordCount": 325
  },
  {
    "id": "mws4-058",
    "promptId": "mwp4-058",
    "title": "Fast Fashion and Consumer Responsibility",
    "prompt": "Cheap clothing is now available in unprecedented quantities, yet garments are worn fewer times and discarded faster than ever. Why do consumers buy so much fast fashion, and how responsible are shoppers for its social and environmental costs?",
    "promptZh": "如今廉价服装的数量前所未有，然而衣服被穿的次数更少、丢弃得更快。消费者为什么买这么多快时尚？购物者对其社会与环境代价应负多大责任？",
    "type": "two-part-question",
    "level": "C2",
    "topic": "fast fashion",
    "topicZh": "快时尚",
    "essay": "A dress that costs less than a takeaway meal can be worn once to a party and forgotten. Fast fashion brands release thousands of designs each year, and shoppers increasingly treat clothes as disposable. Understanding why people buy so much is necessary before deciding how far consumers should be blamed for the industry's human and environmental costs.\n\nThe reasons for constant buying are social and commercial. Clothing signals identity, and social media rewards novelty: an outfit seen in a photograph last week feels old this week. Influencers and targeted advertising create desire at every scroll, while constant discounts convince shoppers that a bargain cannot be missed. Retailers also manufacture scarcity by labelling collections as 'limited edition' and changing stock weekly. For many young people, cheap fashion is simply the only affordable way to participate in trends, and low prices hide the true costs of production from buyers.\n\nConsumers clearly bear some responsibility. Buying clothes that are never worn, discarding garments after a few uses and ignoring how they are made contribute directly to waste, water pollution and low wages in garment factories. A shopper who chooses a durable coat or buys second-hand reduces demand for new production. Yet putting the whole burden on individuals is unfair for several reasons. Information is poor: a label rarely reveals whether workers were paid fairly or whether dyes polluted a river. Choices are constrained by income, and a factory worker on a minimum wage cannot be expected to buy expensive ethical brands. More importantly, the structure of the industry pushes volume: brands decide what to produce, set marketing budgets worth billions and plan obsolescence.\n\nResponsibility should therefore be shared. Producers must disclose suppliers, pay fair wages and design clothes that can be repaired. Governments can tax waste, set durability standards and require honest environmental labels. Consumers should buy less and choose better, repair and resell, and support companies that pay their workers properly. Individual choices matter, but they become powerful only when rules make the sustainable option the easy one.",
    "essayZh": "一条比外卖还便宜的裙子可以只在一次聚会上穿完就被遗忘。快时尚品牌每年推出数千种设计，购物者越来越把衣服当作一次性的。理解人们为何买这么多，是判断消费者应在多大程度上为这个行业的人道与环境代价负责的前提。\n\n不断购买的原因既有社会性也有商业性。服装传递身份，社交媒体奖励新奇：上周照片里见过的搭配，这周就显得过时。网红和定向广告让每次滑动都制造欲望，持续打折让购物者相信便宜不可错过。零售商还通过把系列标为“限量版”、每周更换库存来制造稀缺。对许多年轻人来说，便宜时尚只是参与潮流唯一负担得起的方式，而低价向买家隐藏了真实生产成本。\n\n消费者显然承担部分责任。买下从不穿的衣服、穿几次就丢、无视制作方式，直接助长浪费、水污染和制衣厂低薪。选择耐穿外套或买二手的人减少了新生产需求。然而把所有责任推给个人并不公平，原因有几点。信息不足：标签很少说明工人是否得到公平报酬、染料是否污染河流。选择受收入限制，不能指望拿最低工资的工厂工人购买昂贵道德品牌。更重要的是，行业结构推动销量：品牌决定生产什么、设定数十亿营销预算并规划产品过时。\n\n因此责任应分担。生产者必须披露供应商、支付公平工资并设计可修补的衣服。政府可以征收浪费税、制定耐用标准和强制诚实的环保标签。消费者应少买、买好、修补和转售，并支持给工人合理报酬的企业。个人选择很重要，但只有当规则让可持续选项变得容易时，它们才真正有力。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Explains causes thoroughly and handles the responsibility question with nuance.",
        "commentZh": "原因解释透彻，责任问题处理细致。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Coherent and well structured.",
        "commentZh": "连贯且结构良好。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong vocabulary such as 'manufacture scarcity', 'planned obsolescence' (plan obsolescence), 'durability standards'.",
        "commentZh": "使用 manufacture scarcity、durability standards 等有力词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate and varied.",
        "commentZh": "准确多样。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章从“比外卖还便宜的裙子穿一次”切入，解释快时尚消费的社会与商业原因（身份信号、社交媒体新奇、网红与定向广告、持续打折、限量与每周上新、年轻人预算），并辩证讨论消费者责任：承认个人浪费与选择责任，也指出信息不透明、收入约束与行业结构（品牌决定产量、营销预算、计划淘汰），最后提出生产者披露与公平工资、政府税收与耐用标准、消费者少买买好修补转售的共同责任框架。",
    "wordCount": 336
  },
  {
    "id": "mws4-059",
    "promptId": "mwp4-059",
    "title": "Can Diplomacy Civilise War?",
    "prompt": "International law and treaties are meant to limit how wars are fought and to protect civilians, yet terrible violations continue. Some argue that diplomacy and law are weak illusions; others say they save lives. Discuss both views and give your opinion.",
    "promptZh": "国际法和条约旨在限制战争方式并保护平民，然而可怕的违规持续发生。一些人说外交与法律是软弱的幻觉；另一些人说它们拯救生命。讨论双方观点并给出你的看法。",
    "type": "discussion-essay",
    "level": "C2",
    "topic": "international law",
    "topicZh": "国际法",
    "essay": "News bulletins regularly show hospitals destroyed, aid convoys blocked and civilians killed despite the Geneva Conventions, United Nations resolutions and solemn promises. Sceptics conclude that international law is a paper barrier, powerless against states that ignore it. Defenders reply that the same law and diplomacy constrain behaviour daily, quietly and imperfectly. The truth lies between, and our judgement of international institutions should be demanding without being cynical.\n\nThe case for scepticism is easy to document. Powerful states refuse to ratify treaties, withdraw from agreements or interpret rules to suit their interests. The Security Council is often paralysed when one permanent member or its ally is involved, and the International Criminal Court can issue warrants that alleged perpetrators ignore with impunity. Enforcement depends on states willing to impose sanctions or send peacekeepers, and when they lack the will, resolutions become empty words. Treaties signed but never implemented are worse than useless if they create the illusion that action is being taken.\n\nYet the defenders can point to concrete, though partial, achievements. The Geneva Conventions and subsequent protocols establish a universal standard that even violators rarely defend openly; armies train their soldiers in them, and commanders know that courts may eventually pursue them. The Chemical Weapons Convention produced the destruction of declared stockpiles, the Ottawa Treaty has reduced landmine use and injuries, and peacekeeping missions have protected villages and monitored ceasefires. International courts have convicted leaders and warlords who once assumed impunity. Diplomacy also opens humanitarian corridors, arranges prisoner exchanges and negotiates the release of hostages more often than headlines record.\n\nI believe international law and diplomacy are not illusions but fragile tools whose strength depends on vigilance and support. States should reinforce them by ratifying treaties, funding courts and peacekeepers, and enforcing sanctions consistently regardless of the violator's power. Citizens and journalists can shame abuses and support impartial inquiries. The alternative to imperfect law is the unrestrained power of the strongest, which history shows to be far crueller.",
    "essayZh": "新闻广播不断显示医院被毁、援助车队受阻、平民丧生，尽管有《日内瓦公约》、联合国决议和庄严承诺。怀疑者得出结论：国际法是纸屏障，对无视它的国家毫无力量。捍卫者回应说同一法律与外交每天都在低调而不完美地约束行为。真相在两者之间，我们对国际机构的评判应严格但不犬儒。\n\n怀疑的理由容易举证。大国拒绝批准条约、退出协议或按自身利益解释规则。当某个常任理事国或其盟友卷入时，安理会常陷瘫痪，国际刑事法院发出的逮捕令，被指控者可以无视而无惩罚。执行依赖愿意实施制裁或派遣维和部队的国家，而当它们缺乏意愿时，决议便成空话。签署却从未实施的条约如果制造正在行事的幻觉，比无用更糟。\n\n然而捍卫者可举出具体而不完全的成就。《日内瓦公约》及后续议定书确立了普世标准，即使违规者也鲜少公开为其辩护；军队用它们训练士兵，指挥官知道法院最终可能追究。 《禁止化学武器公约》促成了已申报库存的销毁，《渥太华条约》减少了地雷使用与伤害，维和任务保护了村庄并监督停火。国际法庭定罪了曾以为能逍遥法外的领导人和军阀。外交也开通人道走廊、安排换俘、谈判释放人质，次数多于头条报道。\n\n我认为国际法与外交不是幻觉，而是脆弱工具，其力量取决于警觉与支持。各国应批准条约、资助法院与维和、无论违规者强弱一律执行制裁来强化它们。公民和记者可以揭露滥权并支持公正调查。不完美法律的替代是最强者肆无忌惮的权力，历史表明那要残忍得多。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Both sides are richly illustrated and the opinion is balanced but committed.",
        "commentZh": "双方论点例证丰富，观点平衡而坚定。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Strong, coherent argument.",
        "commentZh": "论证有力连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Good international-relations vocabulary: 'impunity', 'ratify', 'ceasefires', 'humanitarian corridors'.",
        "commentZh": "使用 impunity、ratify、ceasefires、humanitarian corridors 等国际关系词汇。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate and varied complex sentences.",
        "commentZh": "复杂句准确多样。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以医院被毁、援助受阻的新闻画面开篇，犀利呈现怀疑论（大国拒批条约、安理会瘫痪、法院逮捕令被无视、执行依赖国家意愿），也以日内瓦公约训练、化学武器公约、渥太华条约、维和与法庭定罪、人道走廊等具体例证回应，最后主张不是幻觉而是脆弱工具，须批准条约、资助司法与维和、一致制裁。译文有一处保留英文“Chemical Weapons Convention”，应译为《禁止化学武器公约》。",
    "wordCount": 327
  },
  {
    "id": "mws4-060",
    "promptId": "mwp4-060",
    "title": "Tourism at the End of the Earth",
    "prompt": "Antarctica receives tens of thousands of visitors each year, most arriving by ship to see penguins, icebergs and pristine ice. Some say tourism inspires conservation; others say it endangers the last untouched wilderness. What is your view?",
    "promptZh": "南极洲每年迎来数万名游客，多数乘船前来看企鹅、冰山与纯净冰原。一些人说旅游激发保护意识；另一些人说它危及最后一片未受触碰的荒野。你的看法是什么？",
    "type": "argumentative-essay",
    "level": "C2",
    "topic": "polar tourism",
    "topicZh": "极地旅游",
    "essay": "Nothing prepares a visitor for the scale of an Antarctic ice shelf, and photographs cannot convey the silence broken only by wind and penguins. That experience can turn tourists into passionate advocates for the polar environment. Yet the same journey burns fuel, carries risks and brings human presence to the most fragile wilderness on Earth. I believe carefully limited tourism can be justified, but only under strict regulation and with the polar environment placed before profit.\n\nSupporters argue that firsthand experience creates conservationists. Visitors who watch a glacier calve or see a colony of penguins often return home willing to donate, vote for climate action and defend protected areas. Antarctic tourism also supports scientific logistics and gives isolated research stations additional contact with the outside world. Because only a small number of operators run expeditions, rules can be enforced relatively easily: passenger limits, landing quotas and trained guides with the authority to stop visits are already part of the Antarctic Treaty system.\n\nThe risks, however, are real. Ships carrying thousands of passengers can spill fuel or sewage in freezing waters where oil breaks down extremely slowly and cleanup is nearly impossible. A major accident in remote seas could be catastrophic for wildlife and would strain rescue services. Visitors walking among penguin colonies may disturb breeding birds, and warmer summers are already making some sites increasingly exposed to visitor pressure. The emissions from long-haul flights and cruise ships contradict the environmental message of the journey. Critics also argue that turning the continent into an expensive bucket-list destination reinforces the idea that nature exists for human consumption.\n\nI believe tourism to Antarctica should be capped and heavily regulated, not banned outright or left to the market. Independent observers should monitor every voyage, operators should be liable for full cleanup and rescue costs, and visitor numbers should be reviewed each year. Travellers should choose responsible companies and offset their emissions. If we keep asking whether Antarctica should be visited at all, we may protect it less well; if we pretend tourism is harmless, we risk loving it to death. The right path is vigilant, limited access in service of the wilderness itself.",
    "essayZh": "没有什么能让游客对南极冰架的规模做好准备，照片也无法传达只被风和企鹅打破的寂静。这种体验可以把游客变成极地环境的热烈倡导者。然而同一段旅程燃烧燃料、携带风险，并把人类的存在带到地球上最脆弱的荒野。我认为经过谨慎限制的旅游可以有正当性，但必须在严格监管下，并把极地环境置于利润之前。\n\n支持者认为亲身经历会造就保护者。目睹冰川崩解或企鹅群落的游客回国后往往愿意捐款、为气候行动投票并捍卫保护区。南极旅游也支持科研后勤，并让孤立的研究站增加与外界的接触。由于只有少数运营商经营探险，规则相对容易执行：乘客上限、登陆配额以及有权叫停参观的受训向导已属南极条约体系的一部分。\n\n然而风险真实存在。载有数千乘客的船只能在冰冷海域泄漏燃油或污水，那里石油分解极慢、清理几乎不可能。偏远海域的重大事故对野生动物可能是灾难性的，并会令救援力量不堪重负。游客在企鹅群落间行走可能干扰繁殖的鸟，而更暖的夏天已让一些地点越来越暴露于游客压力。长途航班与游轮的排放与旅程的环保信息相矛盾。批评者还说，把这片大陆变成昂贵的“人生清单”目的地强化了自然为人类消费而存在的观念。\n\n我认为南极旅游应设上限并严格监管，既不应彻底禁止，也不应交给市场。独立观察员应监督每次航行，运营商应承担全部清理与救援费用，游客数量应每年复核。旅行者应选择负责任的公司并抵消排放。如果我们一直追问南极是否该被参观，可能反而保护不好它；如果假装旅游无害，我们就有“爱它至死”的风险。正确的道路是警觉而有限的进入，服务于荒野本身。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8.5,
        "maxScore": 9,
        "comment": "A clear, qualified position with realistic regulatory proposals and vivid detail.",
        "commentZh": "立场明确且有条件，提出现实的监管建议和生动细节。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Beautifully structured and cohesive.",
        "commentZh": "结构优美、连贯。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Expressive and precise: 'bucket-list destination', 'love it to death', 'landing quotas'.",
        "commentZh": "表达生动精确，如 bucket-list destination、love it to death、landing quotas。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 8.5,
        "maxScore": 9,
        "comment": "Accurate, varied, with memorable closing cadence.",
        "commentZh": "准确多样，结尾节奏令人难忘。"
      }
    ],
    "overallBand": 8.5,
    "feedbackZh": "文章以冰架尺度与风声寂静开篇，承认亲身体验能塑造保护者、南极旅游支持科研后勤与条约体系易于执法的优势，也具体说明燃油污水泄漏、救援压力、干扰企鹅繁殖、长途排放与“消费自然”观念的威胁，最后提出设上限、强监管、独立观察员、运营商承担清理与救援费用、年度复核与抵消排放。结尾“爱它至死”的警示与“警惕而有限的进入”平衡有力。",
    "wordCount": 359
  }
];
