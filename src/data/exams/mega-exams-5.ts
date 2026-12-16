// Content workstream (v7.1.45): 300 authentic exam-style questions across 15
// practice papers covering IELTS, TOEFL, CET-4, CET-6, Gaokao, TOEIC and
// Zhongkao. Items include reading comprehension based on short passages,
// contextual cloze and grammar-in-context; every item has four English options
// with Chinese glosses, a bilingual explanation naming the correct option and
// the strongest distractor, and an exactly balanced answer-key distribution
// (75 items in each slot). No question reuses a stem or option set.
import type { ExamPaper } from '../exams';

export const megaExamPapers5: ExamPaper[] = [
  {
    "id": "mx5-paper-001",
    "title": "IELTS Reading Practice Set 1",
    "titleZh": "雅思阅读练习（第1套）",
    "level": "university",
    "levelName": "大学",
    "duration": 60,
    "questions": [
      {
        "id": "mx5-q001",
        "question": "Read the notice: “The museum will close at 3 p.m. on Friday for staff training, and the café will shut one hour earlier.” What does the notice say about Friday?",
        "questionZh": "阅读通知：“博物馆周五下午三点因员工培训闭馆，咖啡馆将提前一小时关门。”通知关于周五说了什么？",
        "options": [
          "The café closes at 2 p.m.",
          "The whole museum stays open until evening.",
          "Staff training is cancelled on Friday.",
          "The café remains open after the museum closes."
        ],
        "optionsZh": [
          "咖啡馆下午两点关门",
          "整个博物馆开放到晚上",
          "周五的员工培训取消了",
          "博物馆闭馆后咖啡馆仍营业"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “The café closes at 2 p.m.”, because shutting one hour before the 3 p.m. museum closure gives 2 p.m. The strongest distractor, “The café remains open after the museum closes.”, reverses the order described in the notice.",
        "explanationZh": "正确答案是“咖啡馆下午两点关门”，因为比博物馆下午三点闭馆提前一小时就是两点。最强的干扰项“博物馆闭馆后咖啡馆仍营业”颠倒了通知描述的顺序。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q002",
        "question": "Before the town restored its old tram line, visitors parked at the edge of the centre and walked fifteen minutes to the cathedral. Since the trams began running every ten minutes, shopkeepers report more customers from neighbouring villages, though some drivers complain that parking near the market has become harder. What can be inferred about the trams?",
        "questionZh": "在小镇修复旧有轨电车线路之前，游客把车停在市中心边缘，步行十五分钟到大教堂。自电车开始每十分钟一班以来，店主们报告来自邻近村庄的顾客增多，不过一些司机抱怨市场附近的停车变得更难。关于有轨电车可以推断出什么？",
        "options": [
          "They reduced the number of visitors to the cathedral.",
          "They brought more people into the centre from nearby villages.",
          "They made parking near the market easier.",
          "They replaced the need for any parking in the town."
        ],
        "optionsZh": [
          "它们减少了前往大教堂的游客数量。",
          "它们把更多来自附近村庄的人带到了市中心。",
          "它们让市场附近停车更容易。",
          "它们取代了镇上所有停车的需要。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “They brought more people into the centre from nearby villages.”, since shopkeepers report more customers from neighbouring villages after the trams started running. The strongest distractor, “They reduced the number of visitors to the cathedral.”, is unsupported because the text mentions walking before the trams, not fewer visitors.",
        "explanationZh": "正确答案是“它们把更多来自附近村庄的人带到了市中心”，因为有轨电车开通后店主报告来自邻村的顾客增多。最强的干扰项“它们减少了前往大教堂的游客数量”没有依据，因为文中提到的是电车开通前需要步行，并非游客减少。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q003",
        "question": "City trees do more than shade streets. A study of 120 streets found that those with mature trees were up to five degrees cooler on summer afternoons than bare streets nearby. Residents on tree-lined streets also reported sleeping better during heatwaves, and electricity bills for air conditioning were lower. The researchers cautioned that young trees take twenty years to provide similar cooling, so planting programmes need long-term funding. Why do the researchers stress long-term funding?",
        "questionZh": "城市树木的作用不只是遮阴。一项针对120条街道的研究发现，种有成熟树木的街道在夏季下午比附近没有树木的街道最多低五度。住在绿树成荫街道上的居民还报告在热浪期间睡得更好，空调电费也更低。研究人员提醒，幼树需要二十年才能提供类似的降温效果，因此植树计划需要长期资金。研究人员为何强调长期资金？",
        "options": [
          "Mature trees are too expensive to maintain.",
          "Electricity prices rise sharply during heatwaves.",
          "Young trees need many years before they deliver full cooling benefits.",
          "Most residents prefer bare streets in winter."
        ],
        "optionsZh": [
          "成熟树木的维护成本太高。",
          "热浪期间电价大幅上涨。",
          "幼树需要许多年才能提供充分的降温效益。",
          "大多数居民在冬天更喜欢没有树木的街道。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Young trees need many years before they deliver full cooling benefits.”, because the passage states that young trees take twenty years to provide similar cooling. The strongest distractor, “Mature trees are too expensive to maintain.”, is never mentioned and misreads the funding point.",
        "explanationZh": "正确答案是“幼树需要许多年才能提供充分的降温效益”，因为文章指出幼树需要二十年才能提供相似降温效果。最强的干扰项“成熟树木的维护成本太高”文中从未提及，是对资金问题的误读。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q004",
        "question": "The committee’s report was praised for its “measured” tone: it avoided alarmist language and presented the risks in proportion. What does “measured” mean in this sentence?",
        "questionZh": "委员会的报告因其“measured”的语气而受到称赞：它避免危言耸听，恰如其分地呈现了风险。句中“measured”是什么意思？",
        "options": [
          "Slow and delayed",
          "Slightly shorter than expected",
          "Based on exact measurements",
          "Careful and restrained"
        ],
        "optionsZh": [
          "缓慢而拖延的",
          "比预期略短的",
          "基于精确测量的",
          "谨慎而克制的"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Careful and restrained”, because avoiding alarmist language and presenting risks in proportion describes a controlled tone. The strongest distractor, “Based on exact measurements”, is tempting because it uses the literal meaning of measure but does not fit the comment on tone.",
        "explanationZh": "正确答案是“谨慎而克制的”，因为避免危言耸听并恰如其分地呈现风险描述的正是一种有节制的语气。最强的干扰项“基于精确测量的”之所以有吸引力，是因为它用了measure的字面义，但不符合对语气的评价。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q005",
        "question": "For years the village library lent only books. When it added seed packets, cake tins and a drill to its catalogue, some residents predicted the shelves would empty. Instead, borrowing rose by a third, and many newcomers joined after donating tools. The librarian says the objects act as a reason to walk through the door. What is the main idea of the passage?",
        "questionZh": "多年来，村图书馆只外借书籍。当它把种子包、蛋糕模具和电钻加入目录后，一些居民预言书架会被搬空。结果借阅量反而上升了三分之一，许多新读者在捐赠工具后加入了图书馆。图书管理员说，这些物品让人们有了走进馆门的理由。这段文字的主旨是什么？",
        "options": [
          "Offering unusual items brought more people into the library.",
          "The library stopped lending books after the change.",
          "Residents donated more books than ever before.",
          "The librarian regrets expanding the catalogue."
        ],
        "optionsZh": [
          "提供不寻常的物品把更多人吸引进了图书馆。",
          "改革后图书馆不再外借书籍。",
          "居民捐赠的书籍比以往任何时候都多。",
          "图书管理员后悔扩大了馆藏目录。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Offering unusual items brought more people into the library.”, which captures the rise in borrowing and the newcomers who joined. The strongest distractor, “Residents donated more books than ever before.”, focuses on one detail about donated tools and misses the overall effect on visits.",
        "explanationZh": "正确答案是“提供不寻常的物品把更多人吸引进了图书馆”，它概括了借阅量上升和新读者加入的结果。最强的干扰项“居民捐赠的书籍比以往任何时候都多”只关注捐赠工具这一细节，忽略了人们对到馆的整体效果。",
        "skill": "Main Idea",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q006",
        "question": "The city’s overnight bus network was redesigned after nurses complained that late shifts left them waiting fifty minutes. Under the new timetable, the longest wait after midnight is fifteen minutes, but the buses run only from Thursday to Sunday. What is a limitation of the new timetable?",
        "questionZh": "护士们抱怨晚班后要等五十分钟，于是该市的夜间公交网络被重新设计。根据新时刻表，午夜后最长等待时间为十五分钟，但公交车只在周四到周日运行。新时刻表的一个局限是什么？",
        "options": [
          "It still leaves nurses waiting fifty minutes.",
          "It does not operate every night of the week.",
          "It runs only during daytime hours.",
          "It serves only hospital staff."
        ],
        "optionsZh": [
          "它仍让护士等五十分钟。",
          "它并非每周每晚都运行。",
          "它只在白天运行。",
          "它只为医院员工服务。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “It does not operate every night of the week.”, because the buses run only from Thursday to Sunday. The strongest distractor, “It still leaves nurses waiting fifty minutes.”, quotes the old problem rather than the new timetable, whose longest wait is fifteen minutes.",
        "explanationZh": "正确答案是“它并非每周每晚都运行”，因为公交车只在周四至周日运行。最强的干扰项“它仍让护士等五十分钟”引用的是旧问题而非新时刻表，新时刻表的最长等待是十五分钟。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q007",
        "question": "Although the two historians agree on the causes of the strike, their accounts diverge sharply on who ended it. What does “diverge” most nearly mean?",
        "questionZh": "尽管两位历史学家对罢工的起因意见一致，他们的叙述在谁结束了罢工这一点上却大相径庭。diverge最接近的意思是什么？",
        "options": [
          "Become more detailed over time",
          "Agree after long debate",
          "Move apart in direction or opinion",
          "Remain incomplete"
        ],
        "optionsZh": [
          "随着时间变得更详细",
          "经过长时间辩论后达成一致",
          "在方向或观点上分开",
          "保持不完整"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Move apart in direction or opinion”, because the historians agree on causes yet separate sharply over who ended the strike. The strongest distractor, “Agree after long debate”, reverses the contrast signalled by although and sharply.",
        "explanationZh": "正确答案是“在方向或观点上分开”，因为历史学家对起因意见一致，却在谁结束罢工的问题上分歧尖锐。最强的干扰项“经过长时间辩论后达成一致”与although和sharply所表达的对比相反。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q008",
        "question": "Planting a single flower bed will attract bees, but researchers found that butterfly numbers rose only on sites with at least six native plant species. Caterpillars, they explain, eat specific leaves that most ornamental flowers do not provide. Gardens designed only for adult butterflies therefore miss half the life cycle. Why did butterfly numbers rise only on sites with native plants?",
        "questionZh": "种一片花坛会吸引蜜蜂，但研究人员发现蝴蝶数量只在拥有至少六种本地植物的地点上升。他们解释说，毛毛虫吃特定的叶子，而大多数观赏花卉并不提供这些叶子。因此只为成年蝴蝶设计的花园错过了生命周期的一半。为什么蝴蝶数量只在有本地植物的地点上升？",
        "options": [
          "Butterflies dislike brightly coloured ornamentals.",
          "Native plants need less watering in summer.",
          "Bees drive butterflies away from single flower beds.",
          "Caterpillars need particular native leaves to eat."
        ],
        "optionsZh": [
          "蝴蝶不喜欢颜色鲜艳的观赏植物。",
          "本地植物在夏天需要更少浇水。",
          "蜜蜂会把蝴蝶从单个花坛赶走。",
          "毛毛虫需要吃特定的本地植物叶子。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Caterpillars need particular native leaves to eat.”, because the passage says caterpillars eat specific leaves that most ornamentals lack. The strongest distractor, “Bees drive butterflies away from single flower beds.”, mentions bees from the opening sentence but never explains the native-plant result.",
        "explanationZh": "正确答案是“毛毛虫需要吃特定的本地植物叶子”，因为文章说毛毛虫吃大多数观赏植物没有的特定叶子。最强的干扰项“蜜蜂会把蝴蝶从单个花坛赶走”提到首句的蜜蜂，却完全不能解释本地植物的结果。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q009",
        "question": "When a coastal town replaced its concrete sea wall with a dune and marsh system, engineers expected waves to be slowed, but they were surprised by the cost of maintenance. Officials now say the natural barrier needs occasional replanting, whereas the wall needed repairs after every major storm. How does the natural barrier compare with the old sea wall?",
        "questionZh": "当一个沿海小镇用沙丘和沼泽系统取代混凝土海堤时，工程师预料海浪会减弱，但维护成本让他们吃惊。官员们现在说，自然屏障只需偶尔补种，而旧海堤每次大风暴后都要维修。自然屏障与旧海堤相比如何？",
        "options": [
          "It needs occasional replanting instead of frequent storm repairs.",
          "It failed to slow waves during storms.",
          "It costs more to maintain than the sea wall.",
          "It needs no human attention after planting."
        ],
        "optionsZh": [
          "它需要偶尔补种，而不是频繁的风暴后维修。",
          "它在风暴期间未能减缓海浪。",
          "它的维护成本比海堤更高。",
          "种下后完全不需要人工照料。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “It needs occasional replanting instead of frequent storm repairs.”, which matches the comparison between occasional replanting and repairs after every storm. The strongest distractor, “It costs more to maintain than the sea wall.”, contradicts the passage, where the maintenance cost was lower than expected rather than higher.",
        "explanationZh": "正确答案是“它需要偶尔补种，而不是频繁的风暴后维修”，这与偶尔补种和每次风暴后维修的对比一致。最强的干扰项“它的维护成本比海堤更高”与文章矛盾，文中维护成本是低于预期而非更高。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q010",
        "question": "The mayor’s plan was popular, but its funding remained “precarious” because it depended on a grant that would expire in June. What does “precarious” most nearly mean?",
        "questionZh": "市长的计划很受欢迎，但其资金仍然“precarious”，因为它依赖一笔六月到期的拨款。precarious最接近的意思是什么？",
        "options": [
          "Generous and secure",
          "Uncertain and likely to fail",
          "Illegal under local rules",
          "Postponed until June"
        ],
        "optionsZh": [
          "慷慨且稳固",
          "不确定且可能失败",
          "违反当地规定",
          "推迟到六月"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Uncertain and likely to fail”, because funding tied to a grant expiring in June could disappear. The strongest distractor, “Generous and secure”, is nearly the opposite of precarious and ignores the coming expiry date.",
        "explanationZh": "正确答案是“不确定且可能失败”，因为依赖六月到期拨款的资金可能消失。最强的干扰项“慷慨且稳固”几乎与precarious相反，并且忽略了即将到来的到期日。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q011",
        "question": "For a century, the town’s annual regatta was rowed in wooden boats built by local shipwrights. Plastic hulls arrived in the 1970s and soon dominated the race, but a group of apprentices has recently begun building wooden boats again, using plans stored in the museum’s archive. Their first entry finished last in the race, yet the crowd cheered loudest for it. What does the crowd’s reaction suggest?",
        "questionZh": "一个世纪以来，该镇一年一度的赛船会都用当地造船匠打造的木船划行。二十世纪七十年代塑料船体出现并很快主宰比赛，但一群学徒最近开始依据博物馆档案中的图纸重新建造木船。他们第一次参赛的船最后一个到达终点，观众却为它欢呼得最响。观众的反应暗示了什么？",
        "options": [
          "They believed the wooden boat was faster than plastic hulls.",
          "They had bet money on the apprentices.",
          "They valued the revival of a local tradition even though it lost.",
          "They disliked the plastic hulls used by other crews."
        ],
        "optionsZh": [
          "他们相信木船比塑料船体更快。",
          "他们在学徒身上押了钱。",
          "尽管输了，他们仍珍视当地传统的复兴。",
          "他们讨厌其他船队使用的塑料船体。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “They valued the revival of a local tradition even though it lost.”, since the crowd cheered loudest for the last-place wooden boat built from archived plans. The strongest distractor, “They disliked the plastic hulls used by other crews.”, goes beyond the text, which gives no sign of hostility toward plastic hulls.",
        "explanationZh": "正确答案是“尽管输了，他们仍珍视当地传统的复兴”，因为观众为最后一名、依据档案图纸建造的木船欢呼最响。最强的干扰项“他们讨厌其他船队使用的塑料船体”超出原文，文中没有对塑料船体表现出敌意。",
        "skill": "Inference",
        "difficulty": "Hard",
        "type": "mcq"
      },
      {
        "id": "mx5-q012",
        "question": "Remote sensors on the river now send hourly readings to the water authority, yet the old manual gauges are still checked every morning. The director explains that the instruments agree most of the time, but an early fault in the automatic system once reported a flood when the river was calm; local staff caught the error. Why does the authority keep checking the manual gauges?",
        "questionZh": "河上的远程传感器现在每小时向水务部门发送读数，但旧的手动水尺仍然每天早上被查看。主任解释说，两套仪器大多数时候读数一致，但自动系统早期的一次故障曾在河水平静时报告洪水；当地工作人员发现了这个错误。水务部门为什么仍要查看手动水尺？",
        "options": [
          "Because the sensors cannot measure water level",
          "To reduce the cost of the new system",
          "Because staff distrust all digital instruments",
          "To verify automatic readings and catch errors"
        ],
        "optionsZh": [
          "因为传感器无法测量水位",
          "为了降低新系统的成本",
          "因为员工不信任所有数字仪器",
          "核对自动读数并发现错误"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “To verify automatic readings and catch errors.”, because staff once caught a false flood report from the automatic system. The strongest distractor, “Because staff distrust all digital instruments.”, is too absolute: the director says the instruments agree most of the time.",
        "explanationZh": "正确答案是“核对自动读数并发现错误”，因为工作人员曾发现自动系统误报洪水。最强的干扰项“因为员工不信任所有数字仪器”过于绝对，主任说两套仪器大多数时候读数一致。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q013",
        "question": "In the first week of the scheme, only fifty households sorted their waste into three bins; by the end of the year the figure had risen to eight hundred. The council had expected resistance to the extra effort, so this “uptake” exceeded its most optimistic forecast. What does “uptake” mean here?",
        "questionZh": "该计划实施的第一周只有五十户家庭把垃圾分进三个桶；到年底这一数字已升至八百户。议会原本预料人们会抵触额外的麻烦，因此这种“uptake”超出了最乐观的预测。这里uptake是什么意思？",
        "options": [
          "The number of people who began using the scheme",
          "The amount of waste collected each week",
          "The council’s spending on new bins",
          "The speed of the collection lorries"
        ],
        "optionsZh": [
          "开始使用该计划的人数",
          "每周收集的垃圾量",
          "议会在新垃圾桶上的支出",
          "收运卡车的速度"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “The number of people who began using the scheme”, because the figure rises from fifty to eight hundred households sorting their waste. The strongest distractor, “The amount of waste collected each week”, confuses the count of participating households with the weight of rubbish itself.",
        "explanationZh": "正确答案是“开始使用该计划的人数”，因为数字从五十户升至八百户参与垃圾分类。最强的干扰项“每周收集的垃圾量”把参与家庭的数量与垃圾本身的重量混淆了。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q014",
        "question": "Graphene is often called a wonder material, but a sheet one atom thick is also extremely difficult to handle: it tears easily, sticks to anything it touches and cannot yet be produced on a large scale at a predictable price. What is the author’s attitude toward graphene?",
        "questionZh": "石墨烯常被称为神奇材料，但仅一个原子厚的薄片也极难处理：它容易撕裂，碰到什么就粘什么，而且尚无法以可预测的价格大规模生产。作者对石墨烯的态度是什么？",
        "options": [
          "Convinced it will replace all other materials",
          "Impressed but realistic about practical limits",
          "Dismissive of its scientific value",
          "Angry about wasted research funding"
        ],
        "optionsZh": [
          "确信它将取代所有其他材料",
          "印象深刻但对实际限制保持清醒",
          "轻视其科学价值",
          "对浪费研究经费感到愤怒"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Impressed but realistic about practical limits”, because the author calls graphene a wonder material yet lists handling and production problems. The strongest distractor, “Convinced it will replace all other materials.”, ignores the passage’s clear emphasis on current limitations.",
        "explanationZh": "正确答案是“印象深刻但对实际限制保持清醒”，因为作者称石墨烯为神奇材料，同时列举了处理和量产难题。最强的干扰项“确信它将取代所有其他材料”忽略了文章对当前局限的强调。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q015",
        "question": "The drama club’s decision to rehearse in the gym after the auditorium roof began to leak meant that actors had to project their voices over the squeak of basketball shoes. On opening night, however, the gym was empty and silent, and several parents said the performance was the clearest they had ever heard. What can be inferred?",
        "questionZh": "礼堂屋顶开始漏水后，戏剧社决定在体育馆排练，这意味着演员必须压过篮球鞋的吱吱声把声音送出去。然而首演之夜，体育馆空无一人、十分安静，几位家长说这是他们听过最清楚的演出。可以推断出什么？",
        "options": [
          "The auditorium roof was repaired before opening night.",
          "The audience arrived before the actors did.",
          "Rehearsing in the noisy gym improved the actors’ vocal delivery.",
          "Basketball practice continued during the performance."
        ],
        "optionsZh": [
          "礼堂屋顶在首演前修好了。",
          "观众比演员先到。",
          "在嘈杂的体育馆排练改善了演员的发声表现。",
          "演出期间篮球训练仍在继续。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Rehearsing in the noisy gym improved the actors’ vocal delivery.”, since practice projecting over squeaking shoes made the quiet performance unusually clear. The strongest distractor, “The auditorium roof was repaired before opening night.”, is never stated and is not needed to explain the clearer voices.",
        "explanationZh": "正确答案是“在嘈杂的体育馆排练改善了演员的发声表现”，因为在吱吱鞋声中练习发声让安静的演出格外清楚。最强的干扰项“礼堂屋顶在首演前修好了”文中并未提及，也不是解释声音更清楚所必需的。",
        "skill": "Inference",
        "difficulty": "Hard",
        "type": "mcq"
      },
      {
        "id": "mx5-q016",
        "question": "Most commuters assume that a longer train is always better, but a study of five busy lines found that adding carriages without changing how passengers used platforms and doors actually increased crowding at key stations. Why did extra carriages fail to reduce crowding?",
        "questionZh": "大多数通勤者以为列车越长越好，但一项针对五条繁忙线路的研究发现，如果不改变乘客使用站台和车门的方式，仅仅加挂车厢实际上会加剧主要车站的拥挤。为什么加挂车厢未能减少拥挤？",
        "options": [
          "The new carriages were too small to hold anyone.",
          "Signalling systems broke down every morning.",
          "Commuting times increased because trains moved more slowly.",
          "Passengers and staff did not change how they used platforms and doors."
        ],
        "optionsZh": [
          "新车厢太小，装不下任何人。",
          "信号系统每天早上都故障。",
          "由于列车变慢，通勤时间增加了。",
          "乘客和工作人员没有改变使用站台和车门的方式。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Passengers and staff did not change how they used platforms and doors.”, which restates the study’s point about adding carriages without changing passenger movement. The strongest distractor, “Commuting times increased because trains moved more slowly.”, invents a speed problem that the study never mentions.",
        "explanationZh": "正确答案是“乘客和工作人员没有改变使用站台和车门的方式”，这重述了研究关于只加车厢不改变乘客流动的观点。最强的干扰项“由于列车变慢，通勤时间增加了”编造了研究中从未提及的速度问题。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q017",
        "question": "The council’s new recycling rule was initially criticised as “onerous” by small cafés, who said it required them to rinse and sort five kinds of packaging. What does “onerous” most nearly mean?",
        "questionZh": "议会新的回收规定最初被小咖啡馆批评为“onerous”，他们说规定要求冲洗并分拣五种包装。onerous最接近的意思是什么？",
        "options": [
          "Involving a heavy amount of effort or burden",
          "Easy to understand",
          "Financially profitable",
          "Legally optional"
        ],
        "optionsZh": [
          "涉及大量精力或负担",
          "容易理解",
          "经济上有利可图",
          "法律上可选择的"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Involving a heavy amount of effort or burden”, because rinsing and sorting five kinds of packaging imposes extra work on small cafés. The strongest distractor, “Legally optional”, contradicts the passage’s description of a rule the cafés must follow.",
        "explanationZh": "正确答案是“涉及大量精力或负担”，因为冲洗并分拣五种包装给小咖啡馆增加了工作量。最强的干扰项“法律上可选择的”与文中咖啡馆必须遵守的规定相矛盾。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q018",
        "question": "A study asked volunteers to learn forty unfamiliar faces while listening either to silence or to a conversation for seven minutes. Those who heard the conversation recognised fewer faces a week later, even though they had paid attention during the learning task. The researchers argue that short bursts of quiet between lessons may protect memory. What do the researchers suggest?",
        "questionZh": "一项研究让志愿者在听七分钟静默或对话的同时学习四十张陌生面孔。听对话的那组一周后认出的面孔更少，尽管他们在学习任务中一直集中注意力。研究人员认为，课间短暂的安静时段可能保护记忆。研究人员建议什么？",
        "options": [
          "Conversation should be banned during all learning.",
          "Brief silent pauses between lessons could help protect memory.",
          "Faces are harder to remember than names.",
          "Seven minutes is too long for any lesson."
        ],
        "optionsZh": [
          "所有学习过程中都应禁止交谈。",
          "课间短暂的安静停顿可能有助于保护记忆。",
          "面孔比名字更难记住。",
          "七分钟对任何课来说都太长了。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Brief silent pauses between lessons could help protect memory.”, which reflects the closing argument that short bursts of quiet may protect memory. The strongest distractor, “Conversation should be banned during all learning.”, turns a modest suggestion into an extreme rule not claimed by the study.",
        "explanationZh": "正确答案是“课间短暂的安静停顿可能有助于保护记忆”，这反映了结尾关于短暂安静可能保护记忆的论点。最强的干扰项“所有学习过程中都应禁止交谈”把温和的建议变成研究并未主张的极端规定。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q019",
        "question": "When the textile mill closed in 1987, the town lost two thousand jobs. For a decade the empty buildings stood untouched; then a group of artists rented three floors cheaply, and their studios attracted a café, a printing workshop and eventually a film school. The mill’s owner now calls the site an “innovation quarter”. Which sequence of events does the passage describe?",
        "questionZh": "1987年纺织厂关闭时，小镇失去了两千个工作岗位。十年来空荡的厂房无人问津；后来一群艺术家以低价租下三层，他们的工作室吸引来一家咖啡馆、一间印刷作坊，最终还有一所电影学校。厂主现在称这里为“创新街区”。文章描述了怎样的时间顺序？",
        "options": [
          "Artist studios, a film school, then the mill closing.",
          "A film school built the mill before the artists arrived.",
          "Job losses, abandoned buildings, artist studios and then new businesses.",
          "New businesses opened first, then two thousand jobs were lost."
        ],
        "optionsZh": [
          "艺术家工作室、电影学校，然后工厂关闭。",
          "电影学校在艺术家到来之前建造了工厂。",
          "失业、废弃厂房、艺术家工作室，然后是新的商业。",
          "新商业先开张，然后流失了两千个岗位。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Job losses, abandoned buildings, artist studios and then new businesses.”, which follows the dates and links from the 1987 closure through the artists to the café and film school. The strongest distractor, “Artist studios, a film school, then the mill closing.”, reverses the opening event with the final developments.",
        "explanationZh": "正确答案是“失业、废弃厂房、艺术家工作室，然后是新的商业”，它按照1987年关闭、艺术家进驻、咖啡馆和电影学校先后的时间与因果顺序展开。最强的干扰项“艺术家工作室、电影学校，然后工厂关闭”把开头事件与最后的发展颠倒了。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q020",
        "question": "The evidence for the new treatment is still “sparse”: only two small trials have been completed, and neither followed patients for more than six months. What does “sparse” most nearly mean?",
        "questionZh": "这种新疗法的证据仍然“sparse”：只完成了两项小型试验，而且两项试验对患者的随访都不超过六个月。sparse最接近的意思是什么？",
        "options": [
          "Very convincing and detailed",
          "Completely absent",
          "Financially expensive",
          "Thin and incomplete in amount"
        ],
        "optionsZh": [
          "非常有说服力且详尽",
          "完全不存在",
          "经济上昂贵",
          "数量稀少且不完整"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Thin and incomplete in amount”, because only two small, short trials exist. The strongest distractor, “Completely absent”, is too extreme since the passage says two trials have been completed.",
        "explanationZh": "正确答案是“数量稀少且不完整”，因为只有两项小型短期试验。最强的干扰项“完全不存在”过于极端，文章明确说已完成两项试验。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "mcq"
      }
    ]
  },
  {
    "id": "mx5-paper-002",
    "title": "IELTS Grammar and Vocabulary in Context",
    "titleZh": "雅思语境语法与词汇",
    "level": "university",
    "levelName": "大学",
    "duration": 45,
    "questions": [
      {
        "id": "mx5-q021",
        "question": "By the time the ferry finally arrived, the passengers ____ in the rain for over an hour.",
        "questionZh": "等渡轮终于到达时，乘客们已经在雨中____了一个多小时。",
        "options": [
          "had been waiting",
          "have been waiting",
          "were waiting",
          "wait"
        ],
        "optionsZh": [
          "一直等待",
          "一直在等待（现在时）",
          "在等待",
          "等待"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “had been waiting”, because the waiting lasted for over an hour before another past event, the ferry’s arrival. The strongest distractor, “were waiting”, reports only that the action was in progress and does not express the duration completed before that past moment.",
        "explanationZh": "正确答案是“had been waiting”，因为等待持续了一个多小时，直到另一个过去事件渡轮到达。最强的干扰项“were waiting”只说明动作正在进行，没有表达在那个过去时刻之前已完成的持续时间。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q022",
        "question": "The committee recommended that the report ____ before the next meeting.",
        "questionZh": "委员会建议在下次会议前____这份报告。",
        "options": [
          "is circulated",
          "be circulated",
          "was circulated",
          "will circulate"
        ],
        "optionsZh": [
          "被分发（一般现在时）",
          "被分发",
          "被分发（过去时）",
          "将传阅"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “be circulated”, because recommend that normally takes a subjunctive base form, and the report receives the action so the passive is needed. The strongest distractor, “is circulated”, sounds natural in everyday English but breaks the subjunctive pattern required after recommend in formal usage.",
        "explanationZh": "正确答案是“be circulated”，因为recommend that后通常接虚拟语气动词原形，而报告是被分发，所以需要被动。最强的干扰项“is circulated”在日常英语中听起来自然，但在正式用法中不符合recommend后的虚拟语气结构。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q023",
        "question": "____ the heavy fog, the flight took off on schedule.",
        "questionZh": "____浓雾，航班仍按时起飞。",
        "options": [
          "Although",
          "However",
          "Despite",
          "Even though"
        ],
        "optionsZh": [
          "虽然",
          "然而",
          "尽管",
          "即使"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Despite”, because it is a preposition followed by a noun phrase. The strongest distractor, “Although”, carries a similar concessive meaning but must introduce a clause with a subject and verb.",
        "explanationZh": "正确答案是“Despite”，因为它是介词，后面接名词短语。最强的干扰项“Although”虽有类似的让步含义，但必须引导带有主语和动词的从句。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q024",
        "question": "The new bridge is ____ longer than the old one.",
        "questionZh": "新桥比旧桥____长。",
        "options": [
          "considerable",
          "considering",
          "considerate",
          "considerably"
        ],
        "optionsZh": [
          "相当大的",
          "考虑到",
          "体贴的",
          "大大地；相当多地"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “considerably”, an adverb needed to modify the comparative adjective longer. The strongest distractor, “considerable”, has the right meaning of large in amount but is an adjective and cannot modify longer.",
        "explanationZh": "正确答案是“considerably”，它是修饰比较级形容词longer所需的副词。最强的干扰项“considerable”虽有大数量的意思，但它是形容词，不能修饰longer。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q025",
        "question": "If the supplier had delivered the parts on time, the factory ____ production last week.",
        "questionZh": "如果供应商按时交付零件，工厂上周就____生产了。",
        "options": [
          "would have resumed",
          "will resume",
          "would resume",
          "had resumed"
        ],
        "optionsZh": [
          "就已经恢复",
          "将恢复",
          "会恢复",
          "已经恢复"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “would have resumed”, which completes the third conditional about an unreal past event. The strongest distractor, “would resume”, forms a mixed conditional that does not fit the past result marked by last week.",
        "explanationZh": "正确答案是“would have resumed”，它补全了关于过去非真实情况的第三条件句。最强的干扰项“would resume”构成混合条件句，不符合last week所标的过去结果。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q026",
        "question": "The scientist’s findings were met with ____; few colleagues were willing to accept them at first.",
        "questionZh": "这位科学家的发现遭到了____；起初很少有同行愿意接受。",
        "options": [
          "enthusiasm",
          "scepticism",
          "indifference",
          "certainty"
        ],
        "optionsZh": [
          "热情",
          "怀疑",
          "冷漠",
          "确信"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “scepticism”, because the clause says few colleagues were willing to accept the findings. The strongest distractor, “indifference”, suggests people did not care, whereas the evidence points to active doubt about the claims.",
        "explanationZh": "正确答案是“scepticism”，因为分句说很少有同行愿意接受这些发现。最强的干扰项“indifference”表示人们不在乎，而线索指向对主张的积极怀疑。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q027",
        "question": "She was on the ____ of resigning when the company offered her a new role.",
        "questionZh": "她正____辞职，公司给了她一个新职位。",
        "options": [
          "margin",
          "border",
          "verge",
          "surface"
        ],
        "optionsZh": [
          "页边；差额",
          "边界",
          "边缘； verge（即将）",
          "表面"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “verge”, because on the verge of is the fixed phrase for being about to take an imminent action. The strongest distractor, “border”, can mean an edge in space, but on the border of resigning is not idiomatic for an imminent personal decision.",
        "explanationZh": "正确答案是“verge”，因为on the verge of是表示即将做某事的固定搭配。最强的干扰项“border”可指空间边缘，但on the border of resigning并非表达即将做出个人决定的习惯说法。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q028",
        "question": "The museum’s latest exhibition has been praised for its ____ approach, combining paintings with sound and sculpture.",
        "questionZh": "博物馆的最新展览因其____方式而受到称赞，把绘画与声音和雕塑结合起来。",
        "options": [
          "monotonous",
          "cautious",
          "repetitive",
          "innovative"
        ],
        "optionsZh": [
          "单调的",
          "谨慎的",
          "重复的",
          "创新的"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “innovative”, because combining paintings with sound and sculpture is presented as a new and praised approach. The strongest distractor, “cautious”, is opposite in tone to an exhibition praised for mixing three art forms.",
        "explanationZh": "正确答案是“innovative”，因为把绘画与声音和雕塑结合被呈现为一种受称赞的新方式。最强的干扰项“cautious”与因融合三种艺术形式而受称赞的展览语气相反。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q029",
        "question": "No sooner ____ the stage than the audience burst into applause.",
        "questionZh": "她刚____舞台，观众就爆发出掌声。",
        "options": [
          "had she stepped onto",
          "she had stepped onto",
          "did she stepped onto",
          "she stepped onto"
        ],
        "optionsZh": [
          "她走上",
          "她已走上",
          "她走上（助动词错误）",
          "她走上"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “had she stepped onto”, because no sooner at the start of a sentence triggers inversion with past perfect. The strongest distractor, “she stepped onto”, uses ordinary word order and ignores the inversion required after no sooner.",
        "explanationZh": "正确答案是“had she stepped onto”，因为no sooner置于句首时触发过去完成时的倒装。最强的干扰项“she stepped onto”采用普通语序，忽略了no sooner后必需的倒装。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q030",
        "question": "The council has promised to ____ the concerns raised by residents at the public meeting.",
        "questionZh": "议会承诺____居民在公开会议上提出的关切。",
        "options": [
          "adopt",
          "address",
          "dress",
          "express"
        ],
        "optionsZh": [
          "采纳",
          "处理；回应",
          "穿衣",
          "表达"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “address”, because address concerns means to deal with or respond to them. The strongest distractor, “express”, collocates with concerns when people voice them, but a council is being asked to act on concerns that residents have already raised.",
        "explanationZh": "正确答案是“address”，因为address concerns意为处理或回应关切。最强的干扰项“express”可以与concerns搭配表示表达关切，但议会需要做的是处理居民已经提出的关切。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q031",
        "question": "The two companies agreed to ____ the cost of the new rail link.",
        "questionZh": "两家公司同意____新铁路连接线的成本。",
        "options": [
          "spare",
          "separate",
          "share",
          "sever"
        ],
        "optionsZh": [
          "抽出；饶恕",
          "分开",
          "分担",
          "切断"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “share”, because share the cost is the natural collocation for dividing an expense between two parties. The strongest distractor, “separate”, suggests pulling things apart, which makes no sense with a single cost.",
        "explanationZh": "正确答案是“share”，因为share the cost是两方分摊费用的自然搭配。最强的干扰项“separate”表示把事物分开，与单一成本搭配不合逻辑。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q032",
        "question": "It was the first time that the young pianist ____ before such a large audience.",
        "questionZh": "这是这位年轻钢琴家第一次在如此众多的观众面前____。",
        "options": [
          "has performed",
          "was performing",
          "performs",
          "had performed"
        ],
        "optionsZh": [
          "演出（现在完成时）",
          "正在演出",
          "演出（一般现在时）",
          "演出"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “had performed”, because after it was the first time the past perfect marks the earlier experience. The strongest distractor, “has performed”, shifts to present perfect, which clashes with the past reporting frame It was.",
        "explanationZh": "正确答案是“had performed”，因为在it was the first time之后，过去完成时表示更早的经历。最强的干扰项“has performed”转到现在完成时，与过去的叙述框架It was冲突。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q033",
        "question": "The mayor refused to ____ on the details of the proposed tax until the budget was finalised.",
        "questionZh": "在预算敲定之前，市长拒绝____拟议税收的细节。",
        "options": [
          "elaborate",
          "collaborate",
          "cooperate",
          "operate"
        ],
        "optionsZh": [
          "详细说明",
          "合作",
          "配合",
          "操作"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “elaborate”, because elaborate on means to give more detail about a point. The strongest distractor, “collaborate”, looks similar and can take on, but it means work jointly with others rather than explain details.",
        "explanationZh": "正确答案是“elaborate”，因为elaborate on意为详细说明某一点。最强的干扰项“collaborate”拼写相近且可接on，但意思是与他人合作，而非解释细节。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q034",
        "question": "Environmental groups argue that the new dam will have a(n) ____ effect on fish populations.",
        "questionZh": "环保组织认为新水坝将对鱼类种群产生____影响。",
        "options": [
          "advertised",
          "adverse",
          "avid",
          "inverse"
        ],
        "optionsZh": [
          "广告宣传的",
          "不利的",
          "热切的",
          "相反的（方向或次序）"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “adverse”, which means harmful or unfavourable and fits the environmental groups’ warning. The strongest distractor, “inverse”, sounds similar and suggests an opposite relationship, but it does not collocate with effect to mean harmful.",
        "explanationZh": "正确答案是“adverse”，意为有害或不利，符合环保组织的警告。最强的干扰项“inverse”读音相近，表示相反关系，但不能与effect搭配表示有害。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q035",
        "question": "____ the fact that the team was missing three key players, they still managed to win.",
        "questionZh": "____缺少三名关键球员的事实，他们仍然设法赢了。",
        "options": [
          "Giving",
          "To give",
          "Given",
          "Give"
        ],
        "optionsZh": [
          "给予",
          "为了给",
          "考虑到",
          "给"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Given”, because given the fact that is a set expression meaning taking into account. The strongest distractor, “Giving”, is a present participle that would illogically say the team was handing over the fact.",
        "explanationZh": "正确答案是“Given”，因为given the fact that是表示考虑在内的固定表达。最强的干扰项“Giving”是现在分词，会荒谬地表示球队正在把事实交出去。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q036",
        "question": "The professor managed to ____ a complex theory in a way that beginners could understand.",
        "questionZh": "教授设法以一种初学者能理解的方式____一个复杂的理论。",
        "options": [
          "convoy",
          "survey",
          "deploy",
          "convey"
        ],
        "optionsZh": [
          "护送",
          "调查",
          "部署",
          "传达；解释"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “convey”, because convey an idea means to communicate or make it understood. The strongest distractor, “convoy”, differs by one letter and means to escort vehicles, which cannot take a theory as its object here.",
        "explanationZh": "正确答案是“convey”，因为convey an idea意为传达或使人理解观点。最强的干扰项“convoy”只差一个字母，意为护送车队，这里不能以理论作宾语。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q037",
        "question": "The residents are strongly ____ to the plan to build a motorway through the park.",
        "questionZh": "居民们强烈____修建穿过公园的高速公路的计划。",
        "options": [
          "opposed",
          "opposing",
          "opposite",
          "opposition"
        ],
        "optionsZh": [
          "反对",
          "反对的（主动）",
          "对面的",
          "反对（名词）"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “opposed”, because be opposed to is the fixed passive pattern meaning disagree with. The strongest distractor, “opposite”, is an adjective meaning facing or contrary in position and does not fit the pattern are strongly opposite to the plan.",
        "explanationZh": "正确答案是“opposed”，因为be opposed to是表示反对的固定被动搭配。最强的干扰项“opposite”是形容词，表示位置相对或相反，不符合are strongly opposite to the plan这一结构。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q038",
        "question": "By next December, the charity ____ clean water to every village in the district.",
        "questionZh": "到明年十二月，该慈善机构将已经____净水给该地区的每个村庄。",
        "options": [
          "will bring",
          "will have brought",
          "has brought",
          "had brought"
        ],
        "optionsZh": [
          "带来",
          "送达",
          "已经带来",
          "曾带来"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “will have brought”, because by plus a future time calls for the future perfect to show completion before that deadline. The strongest distractor, “will bring”, states a future action but does not express that every village will be supplied before next December.",
        "explanationZh": "正确答案是“will have brought”，因为by加将来时间需要用将来完成时表示在该期限前完成。最强的干扰项“will bring”陈述将来的动作，但没有表达每个村庄都将在明年十二月前得到供水。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q039",
        "question": "The manager’s ____ remarks about the new intern were reported to the HR department.",
        "questionZh": "经理关于新实习生的____言论被报告给了人力资源部。",
        "options": [
          "disparate",
          "dispassionate",
          "disparaging",
          "dispensing"
        ],
        "optionsZh": [
          "迥然不同的",
          "不动感情的",
          "贬低的",
          "分发"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “disparaging”, which means belittling or critical and explains why the remarks went to human resources. The strongest distractor, “disparate”, sounds close but means essentially different, which makes little sense when describing rude comments about a person.",
        "explanationZh": "正确答案是“disparaging”，意为贬低或批评，解释了为何这些言论被报告给人力资源部。最强的干扰项“disparate”读音相近，但意为本质不同，用来形容针对个人的无礼评论讲不通。",
        "skill": "Vocabulary",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q040",
        "question": "Hardly ____ the office when the power went out.",
        "questionZh": "他刚____办公室，电就断了。",
        "options": [
          "he had entered",
          "did he enter",
          "he entered",
          "had he entered"
        ],
        "optionsZh": [
          "他已进入",
          "他进入（一般过去时倒装）",
          "他进入",
          "进入"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “had he entered”, because hardly at the beginning of a clause requires inversion with the past perfect. The strongest distractor, “did he enter”, uses the wrong auxiliary and tense with hardly, which pairs with the past perfect to show one event immediately followed another.",
        "explanationZh": "正确答案是“had he entered”，因为hardly置于句首时需要与过去完成时倒装。最强的干扰项“did he enter”与hardly搭配时助动词和时态都错了，hardly应与过去完成时搭配表示一个事件紧接着另一个发生。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-003",
    "title": "TOEFL iBT Reading Practice",
    "titleZh": "托福阅读练习",
    "level": "university",
    "levelName": "大学",
    "duration": 60,
    "questions": [
      {
        "id": "mx5-q041",
        "question": "Many desert plants open their stomata at night to take in carbon dioxide, store it as an acid, and use it for photosynthesis the next day with closed pores. This schedule sharply reduces water loss in the midday heat. What is the main advantage of the night-time schedule?",
        "questionZh": "许多沙漠植物在夜间打开气孔吸收二氧化碳，将其以酸的形式储存，第二天在气孔关闭时用于光合作用。这一安排大幅减少了正午高温下的水分流失。这种夜间安排的主要优势是什么？",
        "options": [
          "It limits water loss during the hottest part of the day.",
          "It allows plants to grow without sunlight.",
          "It protects the plant from cold desert nights.",
          "It helps roots absorb more water from the soil."
        ],
        "optionsZh": [
          "它限制了白天最热时段的水分流失。",
          "它让植物无需阳光也能生长。",
          "它保护植物免受沙漠寒夜侵害。",
          "它帮助根部从土壤吸收更多水分。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “It limits water loss during the hottest part of the day.”, because keeping pores closed at midday sharply reduces water loss in the heat. The strongest distractor, “It allows plants to grow without sunlight.”, misreads the schedule: the plants still use sunlight for photosynthesis the next day.",
        "explanationZh": "正确答案是“它限制了白天最热时段的水分流失”，因为正午关闭气孔大幅减少了高温下的水分流失。最强的干扰项“它让植物无需阳光也能生长”误读了这一安排：植物第二天仍利用阳光进行光合作用。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q042",
        "question": "In the 1930s, physicists found that when certain metals were cooled almost to absolute zero, their electrical resistance vanished completely, and current could flow for years without a battery. Which phenomenon does the passage describe?",
        "questionZh": "二十世纪三十年代，物理学家发现某些金属被冷却到接近绝对零度时，电阻完全消失，电流无需电池也能流动数年。这段文字描述的是哪种现象？",
        "options": [
          "Magnetism",
          "Superconductivity",
          "Evaporation",
          "Insulation"
        ],
        "optionsZh": [
          "磁性",
          "超导现象",
          "蒸发",
          "绝缘"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Superconductivity”, which names the complete disappearance of electrical resistance at very low temperatures. The strongest distractor, “Insulation”, is related to blocking current, the opposite of resistance vanishing so that current flows freely.",
        "explanationZh": "正确答案是“超导现象”，它指极低温下电阻完全消失。最强的干扰项“绝缘”与阻断电流有关，与电阻消失、电流自由流动正好相反。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q043",
        "question": "Fossilized dinosaur footprints are rarely found in deserts because loose sand does not hold a shape well; however, when footprints are preserved, they can reveal walking speed, group behaviour, and even whether an animal limped. What can fossil footprints reveal?",
        "questionZh": "恐龙足迹化石在沙漠中很少见，因为松散的沙子不易保持形状；然而足迹被保存下来时，可以揭示行走速度、群体行为，甚至一只动物是否跛行。化石足迹能揭示什么？",
        "options": [
          "What colour the animal was",
          "How long the animal lived",
          "How an animal moved and behaved",
          "What sounds the animal made"
        ],
        "optionsZh": [
          "动物的颜色",
          "动物活了多久",
          "动物如何移动和行为",
          "动物发出什么声音"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “How an animal moved and behaved”, since speed, group behaviour and limping all concern movement and behaviour. The strongest distractor, “How long the animal lived”, concerns lifespan, which footprints cannot show.",
        "explanationZh": "正确答案是“动物如何移动和行为”，因为速度、群体行为和跛行都属于移动与行为。最强的干扰项“动物活了多久”涉及寿命，足迹无法显示。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q044",
        "question": "The soil in the valley is so porous that rainwater sinks through it almost at once, leaving the surface dry only hours after a storm. What does “porous” mean?",
        "questionZh": "山谷里的土壤非常porous，雨水几乎立刻就渗下去了，风暴过后仅几小时地表就干了。porous是什么意思？",
        "options": [
          "Hard and impermeable",
          "Rich in minerals",
          "Dry and dusty",
          "Full of small spaces that let liquid pass through"
        ],
        "optionsZh": [
          "坚硬且不透水",
          "富含矿物质",
          "干燥多尘",
          "充满可让液体通过的小空隙"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Full of small spaces that let liquid pass through”, because rainwater sinks through the soil almost at once. The strongest distractor, “Hard and impermeable”, is the opposite of porous and would make water stay on the surface.",
        "explanationZh": "正确答案是“充满可让液体通过的小空隙”，因为雨水几乎立刻渗过土壤。最强的干扰项“坚硬且不透水”与porous相反，会使水停留在表面。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q045",
        "question": "Unlike lions, which hunt mainly in groups, most leopards hunt alone and drag their prey up trees to keep it away from scavengers. Why do leopards drag their prey up trees?",
        "questionZh": "与主要成群捕猎的狮子不同，大多数豹独自捕猎，并把猎物拖上树以免被食腐动物抢走。豹为什么把猎物拖上树？",
        "options": [
          "To prevent other animals from taking it",
          "To feed their cubs",
          "To sharpen their claws",
          "To attract mates"
        ],
        "optionsZh": [
          "为了防止其他动物抢走",
          "为了喂养幼崽",
          "为了磨利爪子",
          "为了吸引配偶"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “To prevent other animals from taking it”, because the passage says leopards drag prey up trees to keep it away from scavengers. The strongest distractor, “To feed their cubs”, is plausible behaviour but is not the reason stated in the text.",
        "explanationZh": "正确答案是“为了防止其他动物抢走”，因为文章说豹把猎物拖上树是为了不让食腐动物靠近。最强的干扰项“为了喂养幼崽”虽是合理行为，但并非文中陈述的原因。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q046",
        "question": "The term “moonshot” has spread from space engineering to business, where it describes a project that aims at an extremely ambitious goal despite a high chance of failure. What does “moonshot” mean in business?",
        "questionZh": "“moonshot”一词已从航天工程扩展到商业领域，用来形容尽管失败几率很高却瞄准极其宏大目标的项目。在商业语境中moonshot是什么意思？",
        "options": [
          "A carefully budgeted routine project",
          "An ambitious project with a high risk of failure",
          "A mission to explore the Moon",
          "A short-term advertising campaign"
        ],
        "optionsZh": [
          "预算谨慎的常规项目",
          "目标宏大且失败风险高的项目",
          "探索月球的航天任务",
          "短期广告活动"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “An ambitious project with a high risk of failure”, which matches the business sense defined in the sentence. The strongest distractor, “A mission to explore the Moon”, gives the original literal meaning but ignores the passage’s shift to business.",
        "explanationZh": "正确答案是“目标宏大且失败风险高的项目”，与句中定义的商业含义相符。最强的干扰项“探索月球的航天任务”给出的是原字面义，忽略了文章向商业领域的转移。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q047",
        "question": "Some birds, such as the Arctic tern, migrate farther than any other animal, travelling from the Arctic to the Antarctic and back each year. Scientists track them with tiny geolocators that record light levels. Why do scientists use geolocators?",
        "questionZh": "有些鸟类，如北极燕鸥，迁徙距离超过任何其他动物，每年从北极飞到南极再返回。科学家用记录光照水平的微型地理定位器追踪它们。科学家为什么使用地理定位器？",
        "options": [
          "To weigh the birds during flight",
          "To record the birds’ calls",
          "To estimate the birds’ location from light patterns",
          "To measure ocean temperature"
        ],
        "optionsZh": [
          "在飞行中称量鸟的体重",
          "记录鸟的叫声",
          "根据光照模式估算鸟的位置",
          "测量海洋温度"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “To estimate the birds’ location from light patterns”, because geolocators record light levels, which indicate position and day length. The strongest distractor, “To measure ocean temperature”, describes an environmental measurement rather than tracking the birds themselves.",
        "explanationZh": "正确答案是“根据光照模式估算鸟的位置”，因为地理定位器记录光照水平，而光照可反映位置和昼长。最强的干扰项“测量海洋温度”描述的是环境测量而非追踪鸟类本身。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q048",
        "question": "In a double-blind drug trial, neither the patients nor the doctors know who receives the real medicine until the results are analysed. This design reduces the risk that expectations influence reported symptoms. What is the purpose of a double-blind design?",
        "questionZh": "在双盲药物试验中，患者和医生在结果分析之前都不知道谁接受了真正的药物。这一设计降低了期望影响所报告症状的风险。双盲设计的目的是什么？",
        "options": [
          "To test two medicines at once",
          "To shorten the trial",
          "To treat more patients",
          "To stop expectations from affecting the results"
        ],
        "optionsZh": [
          "同时测试两种药物",
          "缩短试验时间",
          "治疗更多患者",
          "防止期望影响结果"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “To stop expectations from affecting the results”, since the passage says the design reduces the risk that expectations influence reported symptoms. The strongest distractor, “To test two medicines at once”, is a misunderstanding of the word double in double-blind.",
        "explanationZh": "正确答案是“防止期望影响结果”，因为文章说该设计降低期望影响所报告症状的风险。最强的干扰项“同时测试两种药物”是对double-blind中double一词的误解。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q049",
        "question": "A phonograph preserved sound by making a needle vibrate along a groove; the depth of each groove reflected the loudness of the original sound. What did the depth of the groove represent?",
        "questionZh": "留声机通过让唱针沿凹槽振动来保存声音；每个凹槽的深度反映了原声音的响度。凹槽深度代表什么？",
        "options": [
          "Loudness",
          "Pitch",
          "Duration",
          "Tempo"
        ],
        "optionsZh": [
          "响度",
          "音高",
          "时长",
          "速度"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Loudness”, because the sentence explicitly says the groove’s depth reflected the loudness of the original sound. The strongest distractor, “Pitch”, is another quality of sound but is linked to vibration speed rather than groove depth here.",
        "explanationZh": "正确答案是“响度”，因为句子明确说凹槽深度反映原声音的响度。最强的干扰项“音高”是另一种声音属性，但这里与振动速度而非凹槽深度相关。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q050",
        "question": "The printing press did not merely make books cheaper. By producing identical copies, it made it possible for scholars in different cities to cite the same page and argue over the same text. What broader effect of printing does the passage emphasize?",
        "questionZh": "印刷机不仅仅让书变便宜。通过生产完全相同的副本，它使不同城市的学者能够引用同一页并就同一文本展开争论。文章强调了印刷术的什么更广泛影响？",
        "options": [
          "It made books more beautiful.",
          "It allowed scholars to share exact references.",
          "It eliminated handwritten manuscripts immediately.",
          "It increased the price of paper."
        ],
        "optionsZh": [
          "它使书籍更美观。",
          "它使学者能够共享精确的引用。",
          "它立刻消灭了手抄本。",
          "它提高了纸张价格。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “It allowed scholars to share exact references.”, because identical copies let scholars in different cities cite the same page. The strongest distractor, “It eliminated handwritten manuscripts immediately.”, uses the extreme word immediately and claims more than the passage says.",
        "explanationZh": "正确答案是“它使学者能够共享精确的引用”，因为相同副本让不同城市的学者能引用同一页。最强的干扰项“它立刻消灭了手抄本”使用极端词immediately，夸大了文章内容。",
        "skill": "Main Idea",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q051",
        "question": "Cells in the human gut are replaced roughly every three to five days, which is why the lining can heal quickly after minor damage but is also vulnerable to chemotherapy, which targets dividing cells. Why is the gut lining vulnerable to chemotherapy?",
        "questionZh": "人体肠道细胞大约每三到五天更新一次，这就是肠壁在轻微损伤后能迅速愈合，却也容易受到针对分裂细胞的化疗影响的原因。为什么肠壁容易受化疗影响？",
        "options": [
          "It contains no blood vessels.",
          "It stores too much acid.",
          "Its cells divide frequently.",
          "It cannot be replaced at all."
        ],
        "optionsZh": [
          "它不含血管。",
          "它储存过多胃酸。",
          "它的细胞频繁分裂。",
          "它完全无法更新。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Its cells divide frequently.”, because the lining is replaced every few days and chemotherapy targets dividing cells. The strongest distractor, “It cannot be replaced at all.”, directly contradicts the passage’s statement that the lining heals quickly and is replaced regularly.",
        "explanationZh": "正确答案是“它的细胞频繁分裂”，因为肠壁每几天更新一次，而化疗针对分裂细胞。最强的干扰项“它完全无法更新”与文章所说肠壁能迅速愈合和定期更新直接矛盾。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q052",
        "question": "The geologist’s theory remained tentative for years, because a single core sample could not confirm what lay beneath the entire basin. What does “tentative” most nearly mean?",
        "questionZh": "这位地质学家的理论多年来一直是tentative的，因为仅凭一个岩芯样本无法确认整个盆地下面有什么。tentative最接近什么意思？",
        "options": [
          "Widely accepted",
          "Carefully hidden",
          "Based on no evidence",
          "Not certain or final"
        ],
        "optionsZh": [
          "被广泛接受的",
          "被小心隐藏的",
          "毫无证据的",
          "不确定或非最终的"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Not certain or final”, because one core sample could not confirm the whole basin. The strongest distractor, “Based on no evidence”, is too extreme, since the theory did rest on a single core sample.",
        "explanationZh": "正确答案是“不确定或非最终的”，因为一个岩芯样本无法确认整个盆地。最强的干扰项“毫无证据的”过于极端，该理论确实基于一个岩芯样本。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q053",
        "question": "Bees perform a waggle dance that encodes both the direction and the distance of a food source. The angle of the dance relative to vertical corresponds to the angle of the flowers relative to the sun. What does the angle of the dance encode?",
        "questionZh": "蜜蜂通过摇摆舞编码食物来源的方向和距离。舞蹈相对于竖直方向的角度对应花朵相对于太阳的角度。舞蹈角度编码了什么？",
        "options": [
          "The direction of food relative to the sun",
          "The sweetness of the nectar",
          "The number of bees needed",
          "The time of day"
        ],
        "optionsZh": [
          "食物相对于太阳的方向",
          "花蜜的甜度",
          "需要的蜜蜂数量",
          "一天中的时间"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “The direction of food relative to the sun”, because the dance angle relative to vertical matches the flowers’ angle relative to the sun. The strongest distractor, “The time of day”, is not encoded by the angle, although the sun’s position changes through the day.",
        "explanationZh": "正确答案是“食物相对于太阳的方向”，因为舞蹈相对于竖直线的角度与花朵相对于太阳的角度一致。最强的干扰项“一天中的时间”并非由该角度编码，尽管太阳位置会随时间变化。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q054",
        "question": "When mountain glaciers retreat, they leave behind ridges of loose rock called moraines. The position of these ridges shows how far the ice once extended and can be used to date past advances. What can moraines indicate?",
        "questionZh": "当山地冰川退缩时，会留下被称为冰碛的松散岩石脊。这些岩脊的位置显示了冰曾经延伸多远，并可用于测定过去冰川推进的年代。冰碛能表明什么？",
        "options": [
          "The temperature of the ocean",
          "The former size and timing of a glacier",
          "The age of nearby trees",
          "The depth of the valley soil"
        ],
        "optionsZh": [
          "海洋的温度",
          "冰川过去的规模和时间",
          "附近树木的年龄",
          "山谷土壤的深度"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “The former size and timing of a glacier”, because the ridges show how far the ice extended and help date past advances. The strongest distractor, “The age of nearby trees”, confuses dating glaciers with dating vegetation, which the passage does not mention.",
        "explanationZh": "正确答案是“冰川过去的规模和时间”，因为岩脊显示冰曾延伸到多远，并有助于测定过去推进的年代。最强的干扰项“附近树木的年龄”把测定冰川年代与测定植被年代混淆，文章并未提及后者。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q055",
        "question": "The novel’s narrator admits at the start that he has invented several conversations, so readers cannot treat the book as a reliable record of events. How should readers treat the book?",
        "questionZh": "小说的叙述者在开头承认自己虚构了几段对话，因此读者不能把这本书当作事件的可靠记录。读者应该如何看待这本书？",
        "options": [
          "As a precise historical document",
          "As a collection of poems",
          "As a partly fictional account",
          "As an official biography"
        ],
        "optionsZh": [
          "作为精确的历史文献",
          "作为诗集",
          "作为部分虚构的叙述",
          "作为官方传记"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “As a partly fictional account”, because the narrator admits inventing conversations, which makes the book unreliable as a factual record. The strongest distractor, “As a precise historical document”, contradicts the warning about invented conversations.",
        "explanationZh": "正确答案是“作为部分虚构的叙述”，因为叙述者承认虚构对话，使该书不能作为事实记录。最强的干扰项“作为精确的历史文献”与关于虚构对话的提醒相矛盾。",
        "skill": "Inference",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q056",
        "question": "Ocean currents carry warm water toward the poles and cold water back toward the equator, transferring heat across the planet and moderating temperatures on nearby coasts. What is the main function described?",
        "questionZh": "洋流把暖水带向两极，把冷水带回赤道，在全球范围内输送热量，并调节附近海岸的温度。文章描述的主要功能是什么？",
        "options": [
          "Creating new ocean basins",
          "Raising sea levels",
          "Producing coral reefs",
          "Distributing heat around the planet"
        ],
        "optionsZh": [
          "形成新的海洋盆地",
          "提高海平面",
          "生成珊瑚礁",
          "在全球范围内分配热量"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Distributing heat around the planet”, because the passage describes currents moving warm and cold water and transferring heat globally. The strongest distractor, “Raising sea levels”, is a separate climate process not described in this sentence.",
        "explanationZh": "正确答案是“在全球范围内分配热量”，因为文章描述洋流运送冷暖水并在全球输送热量。最强的干扰项“提高海平面”是这句话未描述的另一气候过程。",
        "skill": "Main Idea",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q057",
        "question": "In the early telephone network, operators manually connected calls by plugging cables into a switchboard; a single operator could handle only a handful of conversations at once. What limitation is described?",
        "questionZh": "在早期电话网络中，接线员通过把线缆插入交换机手动接通电话；一名接线员一次只能处理少量通话。文中描述了什么局限？",
        "options": [
          "Each operator could connect only a few calls at a time",
          "The cables were too short",
          "The switchboard needed electricity",
          "Calls could not travel between cities"
        ],
        "optionsZh": [
          "每名接线员一次只能接通少量电话",
          "线缆太短",
          "交换机需要电力",
          "电话无法在城市间传输"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Each operator could connect only a few calls at a time”, because the sentence says a single operator could handle only a handful of conversations. The strongest distractor, “Calls could not travel between cities”, introduces a geographic limit that the passage does not mention.",
        "explanationZh": "正确答案是“每名接线员一次只能接通少量电话”，因为句子说一名接线员一次只能处理少量通话。最强的干扰项“电话无法在城市间传输”引入了文章未提及的地域限制。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q058",
        "question": "Her argument was compelling not because it was loud but because every claim rested on data collected over ten years. What does “compelling” mean?",
        "questionZh": "她的论证之所以compelling，不是因为声音大，而是因为每个主张都建立在收集了十年的数据之上。compelling是什么意思？",
        "options": [
          "Loud and forceful",
          "Convincing and persuasive",
          "Boring and lengthy",
          "Unsupported and weak"
        ],
        "optionsZh": [
          "响亮有力的",
          "有说服力的",
          "乏味冗长的",
          "缺乏支持且薄弱的"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Convincing and persuasive”, because claims resting on ten years of data make an argument persuasive. The strongest distractor, “Loud and forceful”, is explicitly rejected by the phrase not because it was loud.",
        "explanationZh": "正确答案是“有说服力的”，因为建立在十年数据上的主张使论证令人信服。最强的干扰项“响亮有力的”被not because it was loud明确排除。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q059",
        "question": "During the Little Ice Age, European painters depicted frozen rivers and snowy winters more often, yet historians caution that art reflects fashion and imagination as well as real climate. Why do historians caution?",
        "questionZh": "在小冰期，欧洲画家更频繁地描绘冰封的河流和白雪皑皑的冬天，但历史学家提醒，艺术既反映真实气候，也反映时尚和想象。历史学家为什么提醒？",
        "options": [
          "The Little Ice Age never happened.",
          "European painters disliked snow.",
          "Paintings do not automatically record actual weather.",
          "Frozen rivers were rare in paintings."
        ],
        "optionsZh": [
          "小冰期从未发生。",
          "欧洲画家不喜欢雪。",
          "绘画不会自动记录真实天气。",
          "冰封的河流在画中很罕见。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Paintings do not automatically record actual weather.”, because art also reflects fashion and imagination. The strongest distractor, “Frozen rivers were rare in paintings.”, directly contradicts the text, which says painters showed frozen rivers more often.",
        "explanationZh": "正确答案是“绘画不会自动记录真实天气”，因为艺术也反映时尚和想象。最强的干扰项“冰封的河流在画中很罕见”与文章说画家更频繁描绘冰封河流直接矛盾。",
        "skill": "Inference",
        "difficulty": "Hard",
        "type": "mcq"
      },
      {
        "id": "mx5-q060",
        "question": "A zero-sum game is one in which one player’s gain is exactly another’s loss, so the total payoff never changes; most real negotiations, by contrast, allow creative agreements that enlarge the total benefit. What does the passage imply about real negotiations?",
        "questionZh": "零和博弈是指一方的所得恰好是另一方的损失，因此总收益从不改变；相比之下，大多数真实谈判允许创造性协议扩大总利益。文章对真实谈判暗示了什么？",
        "options": [
          "They always end with one side losing.",
          "They are identical to zero-sum games.",
          "They should avoid creative agreements.",
          "They can create value beyond dividing a fixed amount."
        ],
        "optionsZh": [
          "它们总是以一方失败告终。",
          "它们与零和博弈完全相同。",
          "它们应避免创造性协议。",
          "它们能创造超出分配固定数额的价值。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “They can create value beyond dividing a fixed amount.”, because real negotiations allow creative agreements that enlarge the total benefit, unlike fixed zero-sum games. The strongest distractor, “They are identical to zero-sum games.”, is contradicted by the phrase by contrast.",
        "explanationZh": "正确答案是“它们能创造超出分配固定数额的价值”，因为真实谈判允许创造性协议扩大总利益，与固定的零和博弈不同。最强的干扰项“它们与零和博弈完全相同”被by contrast一语否定。",
        "skill": "Inference",
        "difficulty": "Hard",
        "type": "mcq"
      }
    ]
  },
  {
    "id": "mx5-paper-004",
    "title": "TOEFL Structure and Written Expression",
    "titleZh": "托福结构与书面表达",
    "level": "university",
    "levelName": "大学",
    "duration": 45,
    "questions": [
      {
        "id": "mx5-q061",
        "question": "The professor insisted that each student ____ a draft before the deadline.",
        "questionZh": "教授坚持要求每位学生在截止日期前____一份草稿。",
        "options": [
          "submit",
          "submits",
          "submitted",
          "submitting"
        ],
        "optionsZh": [
          "提交",
          "提交（第三人称单数）",
          "提交了",
          "正在提交"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “submit”, because insist that takes the base form in a subjunctive clause after a demand. The strongest distractor, “submits”, fits an ordinary present-tense clause but not the subjunctive required after insisted that.",
        "explanationZh": "正确答案是“submit”，因为insist that在表示要求时从句使用虚拟语气动词原形。最强的干扰项“submits”适用于普通现在时从句，但不符合insisted that后所需的虚拟语气。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q062",
        "question": "____ at high altitude, the climbers found it difficult to breathe.",
        "questionZh": "____高海拔地区，攀登者发现呼吸困难。",
        "options": [
          "Arrived",
          "Having arrived",
          "To arrive",
          "Arrive"
        ],
        "optionsZh": [
          "被到达",
          "到达之后",
          "即将到达",
          "到达"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Having arrived”, because the perfect participle shows the arrival happened before they found breathing difficult. The strongest distractor, “To arrive”, suggests purpose or a future event and cannot describe an earlier completed action here.",
        "explanationZh": "正确答案是“Having arrived”，因为完成式分词表示到达发生在他们发现呼吸困难之前。最强的干扰项“To arrive”表示目的或将来事件，无法在此描述先完成的动作。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q063",
        "question": "The bridge, ____ was completed in 1890, still carries traffic today.",
        "questionZh": "这座桥____于1890年完工，如今仍在通行。",
        "options": [
          "that",
          "what",
          "which",
          "it"
        ],
        "optionsZh": [
          "关系代词that",
          "关系代词what",
          "关系代词which",
          "它"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “which”, because a non-defining relative clause between commas needs which, not that. The strongest distractor, “that”, would be acceptable in a defining clause without commas but is avoided in this non-defining clause.",
        "explanationZh": "正确答案是“which”，因为逗号之间的非限制性定语从句需要which而非that。最强的干扰项“that”可用于无逗号的限制性从句，但在此非限制性从句中应避免。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q064",
        "question": "Neither the manager nor the employees ____ satisfied with the new schedule.",
        "questionZh": "经理和员工都____对新日程感到满意。",
        "options": [
          "was",
          "is",
          "has been",
          "were"
        ],
        "optionsZh": [
          "感到（单数过去时）",
          "是（单数现在时）",
          "一直是（单数）",
          "感到（复数过去时）"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “were”, because with neither…nor the verb agrees with the nearer subject, the plural employees. The strongest distractor, “was”, agrees with the manager, which is farther away and not the subject that controls agreement here.",
        "explanationZh": "正确答案是“were”，因为neither…nor结构中动词与较近的主语复数employees一致。最强的干扰项“was”与较远的manager一致，而这里支配一致关系的是较近的主语。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q065",
        "question": "So rapidly ____ that the city built a new ring road within five years.",
        "questionZh": "人口增长如此迅速，____该市在五年内修建了一条新环路。",
        "options": [
          "did the population grow",
          "the population grew",
          "the population did grow",
          "grew the population"
        ],
        "optionsZh": [
          "人口增长（倒装）",
          "人口增长了",
          "人口确实增长了",
          "增长了人口"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “did the population grow”, because so rapidly at the front requires subject-auxiliary inversion in the main clause. The strongest distractor, “the population grew”, keeps normal word order and misses the inversion forced by the fronted so rapidly.",
        "explanationZh": "正确答案是“did the population grow”，因为so rapidly置于句首时主句需要主谓倒装。最强的干扰项“the population grew”保持正常语序，忽略了前置so rapidly所要求的倒装。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q066",
        "question": "The research team is looking for a laboratory ____ they can test water samples.",
        "questionZh": "研究团队正在寻找一个____可以检测水样的实验室。",
        "options": [
          "which",
          "in which",
          "where in",
          "that"
        ],
        "optionsZh": [
          "关系代词which",
          "在其中",
          "其中在",
          "关系代词that"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “in which”, because the clause needs a place expression that is already complete without repeating they can test water samples in it. The strongest distractor, “which”, would leave the clause without a preposition for the location.",
        "explanationZh": "正确答案是“in which”，因为从句需要地点表达，而they can test water samples本身已完整，不能再缺地点介词。最强的干扰项“which”会使从句缺少表示地点的介词。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q067",
        "question": "By the time the treaty was signed, the two countries ____ for almost a decade.",
        "questionZh": "条约签署时，两国已经____将近十年。",
        "options": [
          "have negotiated",
          "were negotiating",
          "had been negotiating",
          "negotiate"
        ],
        "optionsZh": [
          "已经谈判（现在完成时）",
          "正在谈判",
          "一直在谈判",
          "谈判"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “had been negotiating”, because the past perfect continuous shows an activity continuing for a decade up to a past moment. The strongest distractor, “were negotiating”, shows an action in progress but not the completed duration up to the signing.",
        "explanationZh": "正确答案是“had been negotiating”，因为过去完成进行时表示持续近十年的活动直至一个过去时刻。最强的干扰项“were negotiating”表示动作正在进行，却无法表达截至签署时已完成的持续时间。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q068",
        "question": "The more carefully you proofread the draft, ____ errors you will miss.",
        "questionZh": "你越仔细校对草稿，漏掉的错误就____。",
        "options": [
          "fewer",
          "the less",
          "less",
          "the fewer"
        ],
        "optionsZh": [
          "更少（不作比较结构）",
          "越少（不可数）",
          "更少（不可数）",
          "越少"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “the fewer”, because the more…the fewer pattern takes the comparative with count noun errors. The strongest distractor, “the less”, forms the same pattern but less is used with uncountable nouns rather than countable errors.",
        "explanationZh": "正确答案是“the fewer”，因为the more…the fewer结构中对可数名词errors要用fewer。最强的干扰项“the less”结构相同，但less用于不可数名词而非可数名词errors。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q069",
        "question": "The committee objected to ____ the meeting without prior notice.",
        "questionZh": "委员会反对____事先通知就取消会议。",
        "options": [
          "his cancelling",
          "he cancelled",
          "him cancel",
          "his cancel"
        ],
        "optionsZh": [
          "他取消",
          "他取消了",
          "他取消（宾格加原形）",
          "他的取消（名词误用）"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “his cancelling”, because a gerund after a preposition can take a possessive determiner as its subject. The strongest distractor, “him cancel”, uses an object pronoun with a bare verb, which cannot follow the preposition to in this construction.",
        "explanationZh": "正确答案是“his cancelling”，因为介词后的动名词可以用物主限定词作其主语。最强的干扰项“him cancel”用宾格代词加动词原形，在此结构中不能跟在介词to之后。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q070",
        "question": "Only after the audit was complete ____ the extent of the losses.",
        "questionZh": "只有在审计完成后，____损失的严重程度。",
        "options": [
          "the board understood",
          "did the board understand",
          "the board did understand",
          "understood the board"
        ],
        "optionsZh": [
          "董事会明白了",
          "董事会才明白",
          "董事会确实明白了",
          "董事会明白"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “did the board understand”, because a clause beginning with only after triggers inversion in the main clause. The strongest distractor, “the board understood”, is grammatical on its own but loses the required inversion after only after.",
        "explanationZh": "正确答案是“did the board understand”，因为以only after开头的从句会触发主句倒装。最强的干扰项“the board understood”单独看语法正确，但缺少only after之后所需的倒装。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q071",
        "question": "It is essential that every sample ____ labelled clearly before storage.",
        "questionZh": "至关重要的是每个样本在储存前____清晰标注。",
        "options": [
          "is",
          "was",
          "be",
          "being"
        ],
        "optionsZh": [
          "是（陈述语气）",
          "曾被",
          "被（虚拟语气）",
          "正在被"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “be”, because essential that clauses take the subjunctive base form, here passive be labelled. The strongest distractor, “is”, is normal indicative agreement but ignores the subjunctive required after it is essential that.",
        "explanationZh": "正确答案是“be”，因为essential that从句使用虚拟语气动词原形，此处为被动be labelled。最强的干扰项“is”是正常的陈述语气一致，却忽略了it is essential that后所需的虚拟语气。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q072",
        "question": "The scientist ____ research changed the field passed away last week.",
        "questionZh": "____研究改变了该领域的科学家上周去世了。",
        "options": [
          "who",
          "which",
          "whom",
          "whose"
        ],
        "optionsZh": [
          "who（主格）",
          "which",
          "whom（宾格）",
          "其"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “whose”, because the scientist’s research possessed or produced by the scientist requires the possessive relative whose. The strongest distractor, “who”, can refer to people but cannot directly mark the possessive relationship with research.",
        "explanationZh": "正确答案是“whose”，因为研究属于这位科学家，需要表示所属关系的whose。最强的干扰项“who”虽可指人，却不能直接表示与research的所属关系。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q073",
        "question": "The new regulations, ____ aim is to cut emissions, take effect in January.",
        "questionZh": "新规____目标是减少排放，将于一月生效。",
        "options": [
          "whose",
          "which",
          "that",
          "their"
        ],
        "optionsZh": [
          "其",
          "which",
          "that",
          "它们的"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “whose”, which links the regulations to their aim in a non-defining relative clause. The strongest distractor, “their”, is a possessive determiner that cannot join two clauses without a conjunction.",
        "explanationZh": "正确答案是“whose”，它在非限制性定语从句中把regulations与其目标aim连接起来。最强的干扰项“their”是物主限定词，没有连词不能连接两个分句。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q074",
        "question": "Seldom ____ such a talented group of musicians in one orchestra.",
        "questionZh": "我们____在一个乐团里见到如此有才华的音乐家群体。",
        "options": [
          "we hear",
          "do we hear",
          "we are hearing",
          "hear we"
        ],
        "optionsZh": [
          "我们听到",
          "很少听到（倒装）",
          "我们正在听到",
          "听到我们"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “do we hear”, because the negative frequency adverb seldom at the start requires inversion. The strongest distractor, “we hear”, uses ordinary statement order and ignores the fronted negative adverb.",
        "explanationZh": "正确答案是“do we hear”，因为否定频率副词seldom置于句首时需要倒装。最强的干扰项“we hear”使用普通陈述语序，忽略了前置否定副词。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q075",
        "question": "The company denied ____ harmful chemicals into the river.",
        "questionZh": "该公司否认____有害化学物质排入河中。",
        "options": [
          "to discharge",
          "discharge",
          "having discharged",
          "had discharged"
        ],
        "optionsZh": [
          "排放（不定式）",
          "排放（原形）",
          "曾排放",
          "已经排放（过去完成时）"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “having discharged”, because deny takes a gerund, and having discharged marks the earlier action. The strongest distractor, “to discharge”, uses an infinitive, which deny does not take in this sense.",
        "explanationZh": "正确答案是“having discharged”，因为deny后接动名词，having discharged表示更早的动作。最强的干扰项“to discharge”使用不定式，deny在此义下不接不定式。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q076",
        "question": "____ the rain, the outdoor concert was moved to the town hall.",
        "questionZh": "____下雨，露天音乐会被移到了市政厅。",
        "options": [
          "Because",
          "Although",
          "Despite of",
          "Because of"
        ],
        "optionsZh": [
          "因为（连词）",
          "虽然",
          "尽管（错误搭配）",
          "因为"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Because of”, because it is a prepositional phrase followed by the noun the rain. The strongest distractor, “Because”, has the right causal meaning but needs a full clause with a subject and verb.",
        "explanationZh": "正确答案是“Because of”，因为它是介词短语，后接名词the rain。最强的干扰项“Because”因果含义正确，但需要接带主语和动词的完整从句。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q077",
        "question": "No decision will be made until the manager ____ the report.",
        "questionZh": "在经理____报告之前不会做出任何决定。",
        "options": [
          "has read",
          "will read",
          "will have read",
          "would read"
        ],
        "optionsZh": [
          "已经读过",
          "将读",
          "将已经读过",
          "会读"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “has read”, because time clauses after until use the present perfect to refer to a completed future action. The strongest distractor, “will read”, uses will in a time clause, which standard English avoids after until.",
        "explanationZh": "正确答案是“has read”，因为until后的时间状语从句用现在完成时表示将来完成的动作。最强的干扰项“will read”在时间状语从句中使用will，而标准英语避免在until后这样用。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q078",
        "question": "The old machine was not only slow ____ expensive to repair.",
        "questionZh": "这台旧机器不仅慢，____维修昂贵。",
        "options": [
          "and also",
          "but also",
          "but too",
          "also"
        ],
        "optionsZh": [
          "并且",
          "而且",
          "但也",
          "也"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “but also”, because not only…but also is the paired correlative conjunction. The strongest distractor, “and also”, carries a similar additive meaning but does not complete the fixed correlative pattern.",
        "explanationZh": "正确答案是“but also”，因为not only…but also是成对的关联连词。最强的干扰项“and also”也有类似递进含义，但不能补全这一固定关联结构。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q079",
        "question": "His explanation was so clear that even the beginners ____ the concept immediately.",
        "questionZh": "他的解释如此清楚，连初学者都立刻____了这个概念。",
        "options": [
          "grasping",
          "grasp",
          "grasped",
          "to grasp"
        ],
        "optionsZh": [
          "理解（分词）",
          "理解（原形）",
          "理解",
          "去理解"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “grasped”, because the main clause describes a past event and needs a finite past-tense verb. The strongest distractor, “grasp”, is the base form and cannot serve as the finite past verb of the clause.",
        "explanationZh": "正确答案是“grasped”，因为主句描述过去事件，需要限定式过去时动词。最强的干扰项“grasp”是原形，不能充当该从句的限定过去式动词。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q080",
        "question": "The archaeologist discovered a tomb ____ had remained sealed for three thousand years.",
        "questionZh": "考古学家发现了一座____封闭了三千年的墓。",
        "options": [
          "what",
          "whose",
          "it",
          "that"
        ],
        "optionsZh": [
          "关系代词what",
          "whose",
          "它",
          "关系代词that"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “that”, which introduces the defining relative clause describing the tomb. The strongest distractor, “what”, cannot introduce a relative clause after a noun; it would create a noun clause with no antecedent role.",
        "explanationZh": "正确答案是“that”，它引导修饰tomb的限制性定语从句。最强的干扰项“what”不能在名词后引导定语从句，它会构成没有先行词成分的名词性从句。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-005",
    "title": "CET-4 Reading and Cloze",
    "titleZh": "大学英语四级阅读与完形",
    "level": "university",
    "levelName": "大学",
    "duration": 45,
    "questions": [
      {
        "id": "mx5-q081",
        "question": "Many students believe that highlighting a textbook is a form of studying. Yet experiments show that highlighting alone produces weaker recall than closing the book and trying to remember what it said. The act of retrieving information, even unsuccessfully, strengthens memory more than rereading does. What do experiments show about highlighting?",
        "questionZh": "许多学生认为在课本上划重点就是学习。然而实验表明，仅划重点比合上书尝试回忆内容产生的记忆效果更差。提取信息的行为即使不成功也比重读更能强化记忆。实验表明划重点怎么样？",
        "options": [
          "It is less effective than trying to recall the material.",
          "It is the best way to prepare for exams.",
          "It improves memory more than retrieval practice.",
          "It works only for short textbooks."
        ],
        "optionsZh": [
          "它不如尝试回忆材料有效。",
          "它是备考的最佳方式。",
          "它比提取练习更能提高记忆。",
          "它只对短课本有效。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “It is less effective than trying to recall the material.”, because highlighting alone produced weaker recall than retrieving unseen material. The strongest distractor, “It improves memory more than retrieval practice.”, reverses the comparison the experiment actually found.",
        "explanationZh": "正确答案是“它不如尝试回忆材料有效”，因为仅划重点比提取回忆产生的记忆更弱。最强的干扰项“它比提取练习更能提高记忆”颠倒了实验实际发现的比较结果。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q082",
        "question": "The number of people cycling to work in the city doubled between 2015 and 2023. The council credits new protected lanes, but a survey found that most new cyclists started after the price of bus passes rose sharply. What does the survey suggest?",
        "questionZh": "2015年至2023年间，该市骑车上班的人数翻了一番。议会将其归功于新的受保护自行车道，但一项调查发现，大多数新骑行者是在公交月票价格大幅上涨后开始骑车的。调查表明了什么？",
        "options": [
          "Protected lanes played no role at all.",
          "Higher bus fares contributed to the growth in cycling.",
          "Cycling is cheaper than walking.",
          "Bus passes became free in 2015."
        ],
        "optionsZh": [
          "受保护车道完全没有起作用。",
          "公交票价上涨促成了骑车人数增长。",
          "骑车比步行更便宜。",
          "2015年公交月票免费了。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Higher bus fares contributed to the growth in cycling.”, because most new cyclists started after bus passes became much more expensive. The strongest distractor, “Protected lanes played no role at all.”, is too absolute: the survey adds a factor but does not erase the council’s point about lanes.",
        "explanationZh": "正确答案是“公交票价上涨促成了骑车人数增长”，因为大多数新骑行者是在公交月票大幅涨价后开始骑车的。最强的干扰项“受保护车道完全没有起作用”过于绝对：调查补充了另一因素，并未否定议会的说法。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q083",
        "question": "In some offices, “hot desking” means employees have no fixed desk and choose any free workstation each morning. Supporters say it saves space and encourages teams to sit together; critics complain that it wastes time and makes it hard to keep personal items. What is a criticism of hot desking?",
        "questionZh": "在一些办公室，“hot desking”指员工没有固定办公桌，每天早上选择任意空闲工位。支持者说这节省空间并鼓励团队坐在一起；批评者抱怨这浪费时间，而且很难存放个人物品。对hot desking的一项批评是什么？",
        "options": [
          "It uses more office space than fixed desks.",
          "It prevents teams from sitting together.",
          "It can waste time and makes storing personal things difficult.",
          "It forces employees to work from home."
        ],
        "optionsZh": [
          "它比固定办公桌占用更多办公空间。",
          "它阻止团队坐在一起。",
          "它可能浪费时间，并且让存放私人物品变难。",
          "它强迫员工在家办公。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “It can waste time and makes storing personal things difficult.”, which directly reports the critics’ complaint. The strongest distractor, “It uses more office space than fixed desks.”, contradicts the supporters’ claim that hot desking saves space.",
        "explanationZh": "正确答案是“它可能浪费时间，并且让存放私人物品变难”，直接转述了批评者的抱怨。最强的干扰项“它比固定办公桌占用更多办公空间”与支持者所说节省空间相矛盾。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q084",
        "question": "The instructions were so ambiguous that half the class did the exercise in one way and half in another. What does “ambiguous” mean?",
        "questionZh": "说明如此ambiguous，以至于全班一半人用一种方式做练习，另一半人用另一种方式。ambiguous是什么意思？",
        "options": [
          "Extremely easy to follow",
          "Written in a foreign language",
          "Too short to read",
          "Having more than one possible meaning"
        ],
        "optionsZh": [
          "非常容易遵循",
          "用外语写成",
          "太短而无法阅读",
          "具有不止一种可能含义"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Having more than one possible meaning”, because the two halves of the class interpreted the instructions differently. The strongest distractor, “Extremely easy to follow”, is the opposite of ambiguous and would not produce two different interpretations.",
        "explanationZh": "正确答案是“具有不止一种可能含义”，因为全班两半对说明作出了不同理解。最强的干扰项“非常容易遵循”与ambiguous相反，不会导致两种不同理解。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q085",
        "question": "When a library in a small town began lending umbrellas and phone chargers, staff expected the items to be lost quickly. Six months later, more than ninety per cent had been returned, often with a note thanking the library for helping during a storm or a dead battery. What surprised the library staff?",
        "questionZh": "当小镇的一家图书馆开始出借雨伞和手机充电器时，工作人员以为这些物品很快就会丢失。六个月后，超过百分之九十的物品被归还，还常常附有便条感谢图书馆在暴风雨或手机没电时提供帮助。什么让图书馆工作人员吃惊？",
        "options": [
          "Most borrowed items were returned.",
          "The library ran out of umbrellas.",
          "People stopped borrowing books.",
          "The town built a new library."
        ],
        "optionsZh": [
          "大多数借出的物品都被归还了。",
          "图书馆的雨伞用完了。",
          "人们不再借书了。",
          "小镇建了一座新图书馆。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Most borrowed items were returned.”, because staff expected losses yet over ninety per cent came back. The strongest distractor, “People stopped borrowing books.”, is never suggested; the passage only describes the new lending items and their return notes.",
        "explanationZh": "正确答案是“大多数借出的物品都被归还了”，因为工作人员原以为会丢失，却有超过九成归还。最强的干扰项“人们不再借书了”文中毫无暗示，文章只描述了新出借物品和归还便条。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q086",
        "question": "The first bicycles had no pedals; riders pushed along the ground with their feet. Pedals were added in the 1860s, and within twenty years the “safety bicycle” with two equal wheels and a chain drive had made cycling popular among ordinary people. What change made cycling popular among ordinary people?",
        "questionZh": "最早的自行车没有脚踏板，骑行者用脚蹬地前进。十九世纪六十年代加入了脚踏板，二十年内，带有两个等大车轮和链条传动的“安全自行车”使骑车在普通人中流行起来。什么变化使骑车在普通人中流行？",
        "options": [
          "The invention of the first pedal-less bicycle.",
          "The safety bicycle with equal wheels and a chain drive.",
          "The decision to hold bicycle races.",
          "The building of special cycling tracks."
        ],
        "optionsZh": [
          "第一辆无脚踏自行车的发明。",
          "带有等大车轮和链条传动的安全自行车。",
          "决定举办自行车比赛。",
          "修建专门的自行车道。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “The safety bicycle with equal wheels and a chain drive.”, because the passage says that design made cycling popular within twenty years. The strongest distractor, “The invention of the first pedal-less bicycle.”, refers to the earliest machine, which predates the popularity described.",
        "explanationZh": "正确答案是“带有等大车轮和链条传动的安全自行车”，因为文章说这一设计在二十年内使骑车流行起来。最强的干扰项“第一辆无脚踏自行车的发明”指的是最早的机器，早于文中所述的普及。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q087",
        "question": "Although the museum’s new wing was criticised at first, it has proved to be a great asset; visitor numbers have risen by forty per cent. What does “asset” most nearly mean?",
        "questionZh": "尽管博物馆的新翼楼起初受到批评，但它已证明是一大asset；参观人数上升了百分之四十。asset最接近什么意思？",
        "options": [
          "A costly mistake",
          "A hidden danger",
          "A valuable or useful thing",
          "A temporary exhibition"
        ],
        "optionsZh": [
          "代价高昂的错误",
          "隐藏的危险",
          "有价值或有用的东西",
          "临时展览"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “A valuable or useful thing”, because the new wing raised visitor numbers by forty per cent. The strongest distractor, “A costly mistake”, echoes the early criticism but ignores the proved benefit described after the semicolon.",
        "explanationZh": "正确答案是“有价值或有用的东西”，因为新翼楼使参观人数上升了百分之四十。最强的干扰项“代价高昂的错误”呼应了起初的批评，却忽略了分号后所述的益处。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q088",
        "question": "Farmers in the region have begun planting trees along the edges of their fields. The trees shelter crops from strong winds, and their fallen leaves add nutrients to the soil. The main cost is the time needed before the trees grow tall enough to help. Why do farmers plant trees?",
        "questionZh": "该地区的农民开始在田边种树。树木为庄稼遮挡强风，落叶为土壤增添养分。主要代价是树木长到足够高以发挥作用所需的时间。农民为什么种树？",
        "options": [
          "They immediately increase farmers’ income.",
          "They replace the need for rain.",
          "They allow farmers to grow more crops per field.",
          "They protect crops and improve the soil."
        ],
        "optionsZh": [
          "它们立刻增加农民收入。",
          "它们取代了对雨水的需求。",
          "它们让农民每块地种更多庄稼。",
          "它们保护庄稼并改善土壤。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “They protect crops and improve the soil.”, because trees shelter crops from wind and their leaves add nutrients. The strongest distractor, “They immediately increase farmers’ income.”, is tempting but the passage stresses the time cost before the trees help.",
        "explanationZh": "正确答案是“它们保护庄稼并改善土壤”，因为树木为庄稼挡风，落叶增添养分。最强的干扰项“它们立刻增加农民收入”看似合理，但文章强调树木发挥作用前需要时间成本。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q089",
        "question": "A study found that people who took a ten-minute walk after meals had lower blood sugar levels than those who sat at their desks. The effect was strongest after dinner, when people typically sit for the longest time. What is the main finding?",
        "questionZh": "一项研究发现，饭后步行十分钟的人血糖水平低于坐在桌前的人。这一效果在晚餐后最明显，因为人们通常那时坐得最久。主要发现是什么？",
        "options": [
          "A short walk after eating was linked to lower blood sugar.",
          "People should skip dinner to lower blood sugar.",
          "Sitting at a desk causes diabetes.",
          "Ten minutes of exercise replaces medicine."
        ],
        "optionsZh": [
          "饭后短暂步行与较低血糖有关。",
          "人们应该不吃晚饭来降低血糖。",
          "坐在桌前会导致糖尿病。",
          "十分钟运动可以代替药物。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “A short walk after eating was linked to lower blood sugar.”, which states the study’s measured result without exaggeration. The strongest distractor, “Ten minutes of exercise replaces medicine.”, turns a modest association into a medical claim the study never makes.",
        "explanationZh": "正确答案是“饭后短暂步行与较低血糖有关”，它不加夸张地陈述了研究测得的结果。最强的干扰项“十分钟运动可以代替药物”把有限的关联变成研究从未提出的医学主张。",
        "skill": "Main Idea",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q090",
        "question": "The village’s annual festival has been held every year without fail since 1892, except for two years during the war. What does “without fail” mean in this sentence?",
        "questionZh": "该村的年度节庆自1892年以来每年都without fail举行，战争期间有两年除外。句中without fail是什么意思？",
        "options": [
          "Usually, but not always.",
          "Every year, with no exception apart from the stated war years.",
          "Only when the weather was good.",
          "At a different time each year."
        ],
        "optionsZh": [
          "通常如此，但并非总是。",
          "每年都举行，除所述的战争年份外没有例外。",
          "只在天气好的时候。",
          "每年时间都不同。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Every year, with no exception apart from the stated war years.”, because without fail means consistently, and the only exceptions are the two war years. The strongest distractor, “Usually, but not always.”, weakens the strong sense of reliability that without fail conveys.",
        "explanationZh": "正确答案是“每年都举行，除所述的战争年份外没有例外”，因为without fail意为始终如一，唯一例外是战争两年。最强的干扰项“通常如此，但并非总是”削弱了without fail所传达的可靠性。",
        "skill": "Vocabulary",
        "difficulty": "Hard",
        "type": "mcq"
      },
      {
        "id": "mx5-q091",
        "question": "The new smartphone has a battery that can ____ two full days of heavy use.",
        "questionZh": "这款新智能手机的电池可以____两天重度使用。",
        "options": [
          "continue",
          "remain",
          "last",
          "stay"
        ],
        "optionsZh": [
          "继续",
          "保持",
          "持续",
          "停留"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “last”, because last is used intransitively to say how long a battery or supply continues to work. The strongest distractor, “continue”, has a similar meaning but normally needs a following verb or complement rather than a duration phrase like two full days.",
        "explanationZh": "正确答案是“last”，因为last可作不及物动词表示电池或供应能持续多久。最强的干扰项“continue”意思相近，但通常需要后接动词或补语，而不是像two full days这样的时长短语。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q092",
        "question": "Please ____ the instructions carefully before assembling the bookshelf.",
        "questionZh": "组装书架前请仔细____说明。",
        "options": [
          "obey",
          "watch",
          "listen",
          "follow"
        ],
        "optionsZh": [
          "服从",
          "观看",
          "听",
          "遵循"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “follow”, because follow instructions is the natural collocation for carrying out written directions. The strongest distractor, “obey”, is used for rules, laws or orders from a person rather than for written assembly instructions.",
        "explanationZh": "正确答案是“follow”，因为follow instructions是执行书面说明的自然搭配。最强的干扰项“obey”用于规则、法律或人的命令，而非书面的组装说明。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q093",
        "question": "If you ____ the keys, we would have been able to leave earlier.",
        "questionZh": "如果你____钥匙，我们本来能更早离开。",
        "options": [
          "had found",
          "found",
          "have found",
          "would find"
        ],
        "optionsZh": [
          "已经找到",
          "找到了",
          "已经找到（现在完成时）",
          "会找到"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “had found”, because the result would have been able to leave marks a third conditional about an unreal past. The strongest distractor, “found”, is simple past and cannot form the past perfect condition needed for would have been able.",
        "explanationZh": "正确答案是“had found”，因为would have been able to leave表明这是关于非真实过去的第三条件句。最强的干扰项“found”是一般过去时，不能构成would have been able所需的过去完成条件。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q094",
        "question": "The museum is free, but visitors are asked to make a small ____ to help with running costs.",
        "questionZh": "博物馆免费开放，但请参观者做一点小小的____来帮助支付运营费用。",
        "options": [
          "decision",
          "donation",
          "direction",
          "division"
        ],
        "optionsZh": [
          "决定",
          "捐赠",
          "方向",
          "划分"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “donation”, because make a small donation means give money to support an organization. The strongest distractor, “decision”, begins with the same sound and can follow make a small, but it makes no sense with help with running costs.",
        "explanationZh": "正确答案是“donation”，因为make a small donation意为捐一点钱支持机构。最强的干扰项“decision”开头发音相同，也可接make a small，但与帮助支付运营费用讲不通。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q095",
        "question": "It took me several minutes to ____ what the sign said because it was written in tiny letters.",
        "questionZh": "我花了几分钟才____标牌上写的是什么，因为字太小了。",
        "options": [
          "make up",
          "make off",
          "make out",
          "make for"
        ],
        "optionsZh": [
          "编造",
          "匆匆离开",
          "辨认出",
          "走向"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “make out”, because make out means manage to see or read a thing with difficulty. The strongest distractor, “make up”, shares the verb make but means invent or compose, which does not fit reading a tiny sign.",
        "explanationZh": "正确答案是“make out”，因为make out意为费力地看清或读出。最强的干扰项“make up”同用动词make，但意为编造或组成，不符合辨认小字标牌的语境。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q096",
        "question": "She apologized ____ arriving late to the interview.",
        "questionZh": "她为面试迟到____道歉。",
        "options": [
          "of",
          "to",
          "with",
          "for"
        ],
        "optionsZh": [
          "的",
          "向",
          "和",
          "因为"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “for”, because apologize for is the fixed pattern followed by a noun or gerund describing the fault. The strongest distractor, “to”, belongs to apologize to someone, which requires a person rather than arriving late.",
        "explanationZh": "正确答案是“for”，因为apologize for是固定搭配，后接描述过错的动名词或名词。最强的干扰项“to”属于apologize to someone，需要接人而不是arriving late。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q097",
        "question": "The factory was ____ down by the council after the fire.",
        "questionZh": "火灾后，议会____了这家工厂。",
        "options": [
          "pulled",
          "pushed",
          "passed",
          "paid"
        ],
        "optionsZh": [
          "拆除",
          "推",
          "通过",
          "支付"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “pulled”, because pull down is the phrasal verb meaning demolish a building. The strongest distractor, “pushed”, suggests physically shoving rather than officially demolishing a structure.",
        "explanationZh": "正确答案是“pulled”，因为pull down是意为拆除建筑的短语动词。最强的干扰项“pushed”表示物理推挤而非官方拆除建筑。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q098",
        "question": "I can’t ____ the noise from the construction site any longer.",
        "questionZh": "我再也无法____建筑工地的噪音了。",
        "options": [
          "put off",
          "put up with",
          "put on",
          "put out"
        ],
        "optionsZh": [
          "推迟",
          "忍受",
          "穿上；上演",
          "扑灭"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “put up with”, which means tolerate an annoying situation. The strongest distractor, “put off”, shares the verb put but means postpone, which does not fit tolerating noise.",
        "explanationZh": "正确答案是“put up with”，意为容忍恼人的情况。最强的干扰项“put off”同用动词put，但意为推迟，不符合容忍噪音的语境。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q099",
        "question": "The teacher asked the students to ____ in their essays by Friday.",
        "questionZh": "老师要求学生周五前____论文。",
        "options": [
          "give",
          "bring",
          "hand",
          "take"
        ],
        "optionsZh": [
          "给",
          "带来",
          "上交",
          "拿"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “hand”, because hand in means submit work to a teacher. The strongest distractor, “give”, expresses the general idea of transferring, but give in means surrender and give alone does not carry the submission sense required here.",
        "explanationZh": "正确答案是“hand”，因为hand in意为向老师交作业。最强的干扰项“give”表达一般的给予含义，但give in意为屈服，单独用give也不能表达此处所需的上交含义。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q100",
        "question": "The company offered a full ____ for the defective laptop.",
        "questionZh": "公司为这台有缺陷的笔记本电脑提供全额____。",
        "options": [
          "return",
          "reward",
          "repair",
          "refund"
        ],
        "optionsZh": [
          "退货",
          "奖励",
          "维修",
          "退款"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “refund”, because a full refund is money paid back to a customer for faulty goods. The strongest distractor, “return”, is related to sending goods back but collocates with free or full only when describing the act, not the money returned.",
        "explanationZh": "正确答案是“refund”，因为full refund是向顾客全额退还购买缺陷商品的货款。最强的干扰项“return”与退回商品有关，但在表示退款金额时不能与full搭配。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-006",
    "title": "CET-4 Vocabulary and Grammar",
    "titleZh": "大学英语四级词汇与语法",
    "level": "university",
    "levelName": "大学",
    "duration": 40,
    "questions": [
      {
        "id": "mx5-q101",
        "question": "The doctor advised him to ____ smoking immediately.",
        "questionZh": "医生建议他立即____吸烟。",
        "options": [
          "give up",
          "give away",
          "give off",
          "give out"
        ],
        "optionsZh": [
          "戒掉",
          "赠送；泄露",
          "散发",
          "分发"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “give up”, because give up smoking means stop the habit. The strongest distractor, “give away”, means donate or reveal, which does not fit quitting a habit.",
        "explanationZh": "正确答案是“give up”，因为give up smoking意为戒烟。最强的干扰项“give away”意为赠送或泄露，不符合戒除习惯的语境。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q102",
        "question": "The two brothers look so ____ that people often mistake them for twins.",
        "questionZh": "这对兄弟长得如此____，人们常把他们误认为双胞胎。",
        "options": [
          "like",
          "alike",
          "likely",
          "unlike"
        ],
        "optionsZh": [
          "像（介词）",
          "相像",
          "可能的",
          "不像"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “alike”, because look alike is the pattern meaning resemble each other. The strongest distractor, “like”, can introduce a comparison but cannot stand alone after so in this sense.",
        "explanationZh": "正确答案是“alike”，因为look alike是表示彼此相像的结构。最强的干扰项“like”可用于引出比较，但在此义下不能单独跟在so后面。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q103",
        "question": "We had to ____ the picnic because of the sudden storm.",
        "questionZh": "由于突如其来的暴风雨，我们不得不____野餐。",
        "options": [
          "call on",
          "call for",
          "call off",
          "call up"
        ],
        "optionsZh": [
          "拜访",
          "需要",
          "取消",
          "打电话"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “call off”, which means cancel an arranged event. The strongest distractor, “call for”, shares the verb call but means require or demand, not cancel a picnic.",
        "explanationZh": "正确答案是“call off”，意为取消已安排的活动。最强的干扰项“call for”同用动词call，但意为需要或要求，并非取消野餐。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q104",
        "question": "The new employee was praised for her ____ to detail.",
        "questionZh": "新员工因她对细节的____而受到表扬。",
        "options": [
          "intention",
          "invention",
          "extension",
          "attention"
        ],
        "optionsZh": [
          "意图",
          "发明",
          "延伸",
          "关注"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “attention”, because attention to detail is the fixed collocation for careful observation. The strongest distractor, “intention”, begins with a similar sound but does not pair with to detail to describe careful work.",
        "explanationZh": "正确答案是“attention”，因为attention to detail是表示仔细关注细节的固定搭配。最强的干扰项“intention”发音开头相近，但不能与to detail搭配描述细致工作。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q105",
        "question": "The road was closed ____ the heavy snow.",
        "questionZh": "____大雪，道路被封闭了。",
        "options": [
          "owing to",
          "in spite of",
          "instead of",
          "according to"
        ],
        "optionsZh": [
          "由于",
          "尽管",
          "代替",
          "根据"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “owing to”, because it introduces the cause of the closure followed by a noun phrase. The strongest distractor, “in spite of”, also takes a noun phrase but signals contrast, which reverses the logic of the snowy road.",
        "explanationZh": "正确答案是“owing to”，它引出封路的原因并后接名词短语。最强的干扰项“in spite of”也接名词短语，但表示转折，与大雪封路的逻辑相反。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q106",
        "question": "He is not used to ____ up early in winter.",
        "questionZh": "他不习惯冬天早起。",
        "options": [
          "get",
          "getting",
          "got",
          "gets"
        ],
        "optionsZh": [
          "起床（原形）",
          "起床（动名词）",
          "起了床",
          "起床（第三人称单数）"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “getting”, because be used to takes a gerund when it means be accustomed to. The strongest distractor, “get”, would fit used to do in the different structure describing a past habit.",
        "explanationZh": "正确答案是“getting”，因为be used to表示习惯于时后接动名词。最强的干扰项“get”适用于used to do这一表示过去习惯的不同结构。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q107",
        "question": "The manager praised the team, ____ the fact that they had missed the deadline.",
        "questionZh": "经理表扬了团队，____他们错过了截止日期这一事实。",
        "options": [
          "although",
          "however",
          "despite",
          "because of"
        ],
        "optionsZh": [
          "虽然",
          "然而",
          "尽管",
          "因为"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “despite”, because despite the fact that is a standard concessive phrase with a noun clause. The strongest distractor, “although”, is a conjunction that cannot be followed by the fact that without creating a faulty clause.",
        "explanationZh": "正确答案是“despite”，因为despite the fact that是接名词性从句的标准让步短语。最强的干扰项“although”是连词，后接the fact that会造成结构错误。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q108",
        "question": "The restaurant was ____ crowded that we could not find a table.",
        "questionZh": "餐馆____拥挤，我们找不到桌子。",
        "options": [
          "such",
          "too",
          "very",
          "so"
        ],
        "optionsZh": [
          "如此（形容词性）",
          "太",
          "非常",
          "如此"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “so”, because so crowded that is the so + adjective + that result pattern. The strongest distractor, “such”, has a similar emphatic meaning but must be followed by a noun phrase such as such a crowded restaurant.",
        "explanationZh": "正确答案是“so”，因为so crowded that是so加形容词加that的结果结构。最强的干扰项“such”强调含义相近，但后面必须接名词短语，如such a crowded restaurant。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q109",
        "question": "The old man lives ____ in a small cottage in the woods.",
        "questionZh": "这位老人____住在林中的一间小屋里。",
        "options": [
          "alone",
          "lonely",
          "only",
          "single"
        ],
        "optionsZh": [
          "独自",
          "孤独的",
          "只有",
          "单个的"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “alone”, which describes being without other people and fits live alone. The strongest distractor, “lonely”, describes a sad feeling rather than the fact of living by oneself.",
        "explanationZh": "正确答案是“alone”，描述没有他人陪伴的事实，符合live alone。最强的干扰项“lonely”描述的是悲伤的感受，而非独自居住的事实。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q110",
        "question": "Please ____ me if you have any questions about the form.",
        "questionZh": "如果你对表格有任何问题，请____我。",
        "options": [
          "connect",
          "contact",
          "communicate",
          "relate"
        ],
        "optionsZh": [
          "连接",
          "联系",
          "交流",
          "关联"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “contact”, because contact someone directly means get in touch with that person. The strongest distractor, “connect”, usually requires with or to when people are joined, as in connect me with the office.",
        "explanationZh": "正确答案是“contact”，因为contact someone直接表示与某人联系。最强的干扰项“connect”在表示把人联系起来时通常需要with或to，如connect me with the office。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q111",
        "question": "The company is trying to ____ the cost of production by using cheaper materials.",
        "questionZh": "公司正试图通过使用更便宜的材料____生产成本。",
        "options": [
          "deduce",
          "produce",
          "reduce",
          "induce"
        ],
        "optionsZh": [
          "推断",
          "生产",
          "降低",
          "诱导"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “reduce”, which collocates with cost to mean make it lower. The strongest distractor, “deduce”, looks and sounds similar but means reach a conclusion by reasoning, not lower an amount.",
        "explanationZh": "正确答案是“reduce”，与cost搭配表示使成本降低。最强的干扰项“deduce”形音相近，但意为通过推理得出结论，而非降低数额。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q112",
        "question": "Her speech was so ____ that everyone stood up and cheered.",
        "questionZh": "她的演讲如此____，大家都站起来欢呼。",
        "options": [
          "moved",
          "move",
          "movement",
          "moving"
        ],
        "optionsZh": [
          "感到感动的",
          "移动",
          "运动",
          "感人"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “moving”, because the adjective describing a thing that causes emotion is moving. The strongest distractor, “moved”, describes how a person feels rather than the quality of a speech that affects listeners.",
        "explanationZh": "正确答案是“moving”，因为描述某物引发情感的形容词是moving。最强的干扰项“moved”描述人的感受，而非演讲影响听众的品质。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q113",
        "question": "The hotel offers a wide ____ of services, from laundry to airport pickup.",
        "questionZh": "这家酒店提供____服务，从洗衣到机场接送。",
        "options": [
          "range",
          "number",
          "amount",
          "scale"
        ],
        "optionsZh": [
          "一系列",
          "数量",
          "数量（不可数）",
          "规模"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “range”, because a wide range of services means many different kinds offered together. The strongest distractor, “number”, can mean quantity, but a wide number of is less natural than a wide range of and loses the sense of variety.",
        "explanationZh": "正确答案是“range”，因为a wide range of services指一并提供的多种不同服务。最强的干扰项“number”可表数量，但a wide number of不如a wide range of自然，也失去了多样性的含义。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q114",
        "question": "You had better ____ the doctor if the pain continues.",
        "questionZh": "如果疼痛持续，你最好____医生。",
        "options": [
          "to see",
          "see",
          "seeing",
          "saw"
        ],
        "optionsZh": [
          "去看（不定式）",
          "去看",
          "正在看",
          "看了"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “see”, because had better takes the bare infinitive without to. The strongest distractor, “to see”, is the normal infinitive form but is not used after had better in standard English.",
        "explanationZh": "正确答案是“see”，因为had better后接不带to的动词原形。最强的干扰项“to see”是通常的不定式形式，但标准英语中不用于had better之后。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q115",
        "question": "The missing letter finally ____ in the bottom of her bag.",
        "questionZh": "那封丢失的信最终____在她包底。",
        "options": [
          "turned down",
          "turned out",
          "turned up",
          "turned over"
        ],
        "optionsZh": [
          "拒绝了；调低",
          "结果是",
          "出现了",
          "翻转"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “turned up”, which means appeared unexpectedly after being lost. The strongest distractor, “turned out”, means proved to be or resulted, which does not describe a physical letter being found.",
        "explanationZh": "正确答案是“turned up”，意为丢失后意外出现。最强的干扰项“turned out”意为结果是或原来是，不能描述一封实体信件被找到。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q116",
        "question": "It is no use ____ over spilt milk.",
        "questionZh": "____打翻的牛奶是没有用的。",
        "options": [
          "to cry",
          "cry",
          "cried",
          "crying"
        ],
        "optionsZh": [
          "去哭",
          "哭",
          "哭了",
          "哭泣"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “crying”, because it is no use takes a gerund as its subject-like complement. The strongest distractor, “to cry”, uses the infinitive, which does not follow it is no use in this fixed saying.",
        "explanationZh": "正确答案是“crying”，因为it is no use后用动名词作类似主语的补足成分。最强的干扰项“to cry”使用不定式，不用于it is no use这一固定说法之后。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q117",
        "question": "The new policy will come into ____ next month.",
        "questionZh": "新政策将于下月____。",
        "options": [
          "effect",
          "affect",
          "effort",
          "affection"
        ],
        "optionsZh": [
          "生效",
          "影响",
          "努力",
          "喜爱"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “effect”, because come into effect is the fixed phrase meaning become valid or start operating. The strongest distractor, “affect”, is a verb meaning influence and cannot form this noun phrase.",
        "explanationZh": "正确答案是“effect”，因为come into effect是表示开始生效的固定短语。最强的干扰项“affect”是动词，意为影响，不能构成这个名词短语。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q118",
        "question": "The teacher’s words made a deep ____ on the young student.",
        "questionZh": "老师的话给这位年轻学生留下了深刻的____。",
        "options": [
          "expression",
          "impression",
          "expansion",
          "explanation"
        ],
        "optionsZh": [
          "表达",
          "印象",
          "扩张",
          "解释"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “impression”, because make a deep impression on someone means have a lasting effect on them. The strongest distractor, “expression”, shares the ending and relates to words, but it does not fit the collocation make a deep impression.",
        "explanationZh": "正确答案是“impression”，因为make a deep impression on someone意为给某人留下持久影响。最强的干扰项“expression”词尾相近且与言语有关，但不符合make a deep impression这一搭配。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q119",
        "question": "I would rather ____ at home than go out in this rain.",
        "questionZh": "我宁愿____在家，也不愿冒雨出门。",
        "options": [
          "to stay",
          "staying",
          "stay",
          "stayed"
        ],
        "optionsZh": [
          "待着（不定式）",
          "待着（动名词）",
          "待",
          "待了"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “stay”, because would rather is followed by the bare infinitive. The strongest distractor, “to stay”, is the ordinary infinitive with to, which would rather does not take.",
        "explanationZh": "正确答案是“stay”，因为would rather后接动词原形。最强的干扰项“to stay”是带to的普通不定式，would rather不接这种形式。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q120",
        "question": "The ancient temple is well ____ by the local government.",
        "questionZh": "这座古庙受到当地政府的妥善____。",
        "options": [
          "reserved",
          "observed",
          "deserved",
          "preserved"
        ],
        "optionsZh": [
          "预订",
          "观察",
          "值得",
          "保护"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “preserved”, which means kept in good condition and protected from damage. The strongest distractor, “reserved”, sounds similar but means booked or set aside for future use.",
        "explanationZh": "正确答案是“preserved”，意为保存良好并受到保护免遭损坏。最强的干扰项“reserved”读音相近，但意为预订或留作将来使用。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-007",
    "title": "CET-6 Reading Comprehension",
    "titleZh": "大学英语六级阅读理解",
    "level": "university",
    "levelName": "大学",
    "duration": 50,
    "questions": [
      {
        "id": "mx5-q121",
        "question": "The notion that people use only ten per cent of their brains is a myth with remarkable staying power. Brain imaging shows that even simple tasks recruit widely distributed networks, and damage to almost any region produces noticeable deficits. Why is the ten-per-cent myth false?",
        "questionZh": "人们只使用大脑百分之十的说法是一个根深蒂固的迷思。脑成像显示，即使简单的任务也会调动广泛分布的网络，而且几乎任何区域的损伤都会产生明显缺陷。为什么百分之十的迷思是错误的？",
        "options": [
          "Imaging shows that simple tasks use widespread brain networks.",
          "People use only five per cent of their brains.",
          "Brain damage never causes noticeable effects.",
          "Simple tasks require no brain activity at all."
        ],
        "optionsZh": [
          "成像显示简单任务会使用广泛的脑网络。",
          "人们只使用大脑的百分之五。",
          "脑损伤从不会造成明显影响。",
          "简单任务完全不需要大脑活动。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Imaging shows that simple tasks use widespread brain networks.”, which directly contradicts the idea that most of the brain sits idle. The strongest distractor, “Simple tasks require no brain activity at all.”, is plainly absurd and runs against the imaging evidence in the passage.",
        "explanationZh": "正确答案是“成像显示简单任务会使用广泛的脑网络”，这直接反驳了大部分大脑闲置的说法。最强的干扰项“简单任务完全不需要大脑活动”明显荒谬，与文中成像证据相悖。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q122",
        "question": "When researchers offered shoppers a taste of six varieties of jam, more stopped to sample than when only two were displayed. Yet shoppers who saw the smaller display were more likely to buy. What did the study show?",
        "questionZh": "当研究人员让购物者品尝六种果酱时，停下来品尝的人比只展示两种时更多。然而看到较少品种展示的购物者更可能购买。这项研究说明了什么？",
        "options": [
          "More choices always increase sales.",
          "Fewer choices can lead to more purchases.",
          "Shoppers dislike tasting jam.",
          "Larger displays attract no attention."
        ],
        "optionsZh": [
          "更多选择总会增加销量。",
          "较少的选​​择可能带来更多购买。",
          "购物者不喜欢品尝果酱。",
          "较大的展示吸引不了任何注意。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Fewer choices can lead to more purchases.”, because the smaller display produced more buyers despite attracting fewer samplers. The strongest distractor, “More choices always increase sales.”, is directly contradicted by the purchase result and the absolute word always.",
        "explanationZh": "正确答案是“较少的选​​择可能带来更多购买”，因为较小的展示虽吸引品尝者较少，却带来更多购买者。最强的干扰项“更多选择总会增加销量”与购买结果直接矛盾，且使用绝对词always。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q123",
        "question": "The “tragedy of the commons” describes what happens when shared resources such as fish stocks or grazing land are used by individuals acting in their own interest; each gains from taking more, while the cost of depletion is borne by everyone. What causes the tragedy?",
        "questionZh": "“公地悲剧”描述的是当鱼群或牧场等共享资源被追求自身利益的个人使用时发生的情况；每个人都从多拿中获益，而耗竭的成本由所有人承担。这场悲剧的起因是什么？",
        "options": [
          "Shared resources are owned by a single company.",
          "Individuals refuse to use shared resources.",
          "Individual users gain from overuse while the whole group bears the cost.",
          "Governments ban fishing in common waters."
        ],
        "optionsZh": [
          "共享资源归单一公司所有。",
          "个人拒绝使用共享资源。",
          "个人从过度使用中获益，而整个群体承担成本。",
          "政府禁止在公共水域捕鱼。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Individual users gain from overuse while the whole group bears the cost.”, which restates the passage’s account of private gain and shared depletion cost. The strongest distractor, “Shared resources are owned by a single company.”, contradicts the definition of shared resources used by many individuals.",
        "explanationZh": "正确答案是“个人从过度使用中获益，而整个群体承担成本”，这重述了文章关于私人获益与共同承担耗竭成本的说法。最强的干扰项“共享资源归单一公司所有”与由许多个人使用的共享资源这一界定相矛盾。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q124",
        "question": "Her rebuttal was so cogent that even her opponents admitted she had answered every point. What does “cogent” mean?",
        "questionZh": "她的反驳如此cogent，连对手都承认她回应了每一个要点。cogent是什么意思？",
        "options": [
          "Rude and aggressive",
          "Long and repetitive",
          "Emotional but confused",
          "Clear, logical and convincing"
        ],
        "optionsZh": [
          "粗鲁且具有攻击性",
          "冗长且重复",
          "情绪化且混乱",
          "清晰、有逻辑且有说服力"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Clear, logical and convincing”, because the rebuttal answered every point well enough to satisfy opponents. The strongest distractor, “Emotional but confused”, is almost the opposite of a reasoned reply that wins over opponents.",
        "explanationZh": "正确答案是“清晰、有逻辑且有说服力”，因为反驳回应了每个要点，连对手都信服。最强的干扰项“情绪化且混乱”与说服对手的理性回应几乎相反。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q125",
        "question": "In a classic experiment, participants who were asked to hold a pen between their teeth—forcing a smile—rated cartoons funnier than those who held it with their lips. Critics note, however, that the effect is small and has not always been replicated. What is the critics’ point?",
        "questionZh": "在一项经典实验中，被要求用牙齿咬住笔（迫使自己微笑）的参与者比用嘴唇夹笔的人认为卡通更好笑。然而批评者指出，这一效应很小，而且并非总能被重复验证。批评者的要点是什么？",
        "options": [
          "The result is weak and not consistently reproduced.",
          "The experiment proves smiling has no effect on mood.",
          "Cartoons are funnier than most people think.",
          "Participants holding pens with lips smiled more."
        ],
        "optionsZh": [
          "结果微弱且未能稳定复现。",
          "实验证明微笑对情绪没有影响。",
          "卡通比大多数人以为的更好笑。",
          "用嘴唇夹笔的参与者笑得更多。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “The result is weak and not consistently reproduced.”, because the critics call the effect small and not always replicated. The strongest distractor, “The experiment proves smiling has no effect on mood.”, overstates the criticism, which questions reliability rather than denying any effect.",
        "explanationZh": "正确答案是“结果微弱且未能稳定复现”，因为批评者指出效应小且并非总能重复。最强的干扰项“实验证明微笑对情绪没有影响”夸大了批评，批评质疑的是可靠性而非否定任何效应。",
        "skill": "Inference",
        "difficulty": "Hard",
        "type": "mcq"
      },
      {
        "id": "mx5-q126",
        "question": "A fall in the price of a good normally raises the quantity demanded. For necessities such as salt, however, demand is inelastic: people buy roughly the same amount whether the price doubles or falls by half. What does inelastic demand mean for salt?",
        "questionZh": "商品价格下降通常会提高需求量。然而对于盐等必需品，需求缺乏弹性：无论价格翻倍还是减半，人们购买的数量大致相同。对盐而言，需求缺乏弹性意味着什么？",
        "options": [
          "People stop buying salt when the price doubles.",
          "Purchases change very little when the price changes.",
          "Salt becomes a luxury good at high prices.",
          "Quantity demanded falls when price falls."
        ],
        "optionsZh": [
          "价格翻倍时人们停止买盐。",
          "价格变化时购买量变化很小。",
          "价格高时盐变成奢侈品。",
          "价格下降时需求量下降。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Purchases change very little when the price changes.”, because people buy roughly the same amount whether the price doubles or halves. The strongest distractor, “Quantity demanded falls when price falls.”, reverses the normal law of demand described in the first sentence.",
        "explanationZh": "正确答案是“价格变化时购买量变化很小”，因为无论价格翻倍还是减半，人们购买量大致相同。最强的干扰项“价格下降时需求量下降”颠倒了首句所述的一般需求规律。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q127",
        "question": "The committee’s report was criticized as tendentious because it selected only evidence supporting its recommendation. What does “tendentious” mean?",
        "questionZh": "委员会的报告因tendentious而受到批评，因为它只挑选支持其建议的证据。tendentious是什么意思？",
        "options": [
          "Carefully balanced and neutral",
          "Too technical for general readers",
          "Unfairly biased toward a particular view",
          "Written in a lively style"
        ],
        "optionsZh": [
          "仔细平衡且中立",
          "对普通读者太专业",
          "不公平地偏向某一观点",
          "文风生动"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Unfairly biased toward a particular view”, because the report selected only evidence that supported its recommendation. The strongest distractor, “Carefully balanced and neutral”, is the opposite of the one-sided selection described.",
        "explanationZh": "正确答案是“不公平地偏向某一观点”，因为报告只挑选支持其建议的证据。最强的干扰项“仔细平衡且中立”与所述的单方面挑选正好相反。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q128",
        "question": "Unlike most birds, which have a poor sense of smell, turkey vultures locate carcasses largely by scent and can detect a gas produced by decaying flesh at extremely low concentrations. What is unusual about turkey vultures?",
        "questionZh": "与大多数嗅觉不佳的鸟类不同，火鸡鹫主要靠气味寻找动物尸体，并能探测到腐烂血肉产生的极低浓度气体。火鸡鹫有什么不寻常之处？",
        "options": [
          "They cannot detect decaying flesh at all.",
          "They hunt live prey by sight alone.",
          "They have no sense of smell whatsoever.",
          "They rely heavily on smell to find food."
        ],
        "optionsZh": [
          "它们完全探测不到腐烂血肉。",
          "它们仅靠视觉捕猎活物。",
          "它们完全没有嗅觉。",
          "它们主要依靠嗅觉寻找食物。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “They rely heavily on smell to find food.”, because turkey vultures locate carcasses largely by scent. The strongest distractor, “They hunt live prey by sight alone.”, contradicts the passage’s focus on finding carcasses by smell.",
        "explanationZh": "正确答案是“它们主要依靠嗅觉寻找食物”，因为火鸡鹫主要靠气味寻找尸体。最强的干扰项“它们仅靠视觉捕猎活物”与文章强调靠嗅觉寻找尸体相矛盾。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q129",
        "question": "When a language dies, linguists lose more than a list of words. Many endangered languages encode detailed knowledge of local plants, weather patterns and navigation that is rarely recorded elsewhere. What do linguists mean?",
        "questionZh": "当一种语言消亡时，语言学家失去的不仅仅是一份词汇表。许多濒危语言编码了当地植物、天气模式和导航的详细知识，而这些知识很少被记录在其他地方。语言学家的意思是什么？",
        "options": [
          "Endangered languages contain valuable knowledge beyond vocabulary.",
          "Dead languages can always be revived from dictionaries.",
          "Languages die only because of natural disasters.",
          "Local knowledge is never useful to linguists."
        ],
        "optionsZh": [
          "濒危语言蕴含词汇之外的宝贵知识。",
          "消亡的语言总能靠词典复活。",
          "语言灭亡只是因为自然灾害。",
          "地方知识对语言学家从无用处。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Endangered languages contain valuable knowledge beyond vocabulary.”, because the languages encode plant, weather and navigation knowledge. The strongest distractor, “Dead languages can always be revived from dictionaries.”, ignores the warning that such detailed knowledge is rarely recorded elsewhere.",
        "explanationZh": "正确答案是“濒危语言蕴含词汇之外的宝贵知识”，因为这些语言编码了植物、天气和导航知识。最强的干扰项“消亡的语言总能靠词典复活”忽略了文中提醒：这类详细知识很少被记录在其他地方。",
        "skill": "Main Idea",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q130",
        "question": "The negotiations reached an impasse when neither side would compromise on the border. What is an “impasse”?",
        "questionZh": "当双方都不愿在边界问题上妥协时，谈判陷入了impasse。impasse是什么？",
        "options": [
          "A final agreement",
          "A situation in which no progress is possible",
          "A secret meeting",
          "A sudden victory"
        ],
        "optionsZh": [
          "最终协议",
          "无法取得进展的局面",
          "秘密会议",
          "突然的胜利"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “A situation in which no progress is possible”, because neither side would compromise and the talks stalled. The strongest distractor, “A final agreement”, is nearly the opposite of the deadlock described.",
        "explanationZh": "正确答案是“无法取得进展的局面”，因为双方都不肯妥协，谈判停滞。最强的干扰项“最终协议”与所述的僵局几乎相反。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q131",
        "question": "Although the printing of cheap paperbacks in the 1930s was resisted by many publishers, it eventually expanded rather than reduced the market for serious books, because readers who began with thrillers often moved on to history and fiction. What did cheap paperbacks do?",
        "questionZh": "尽管二十世纪三十年代廉价平装书的印刷遭到许多出版商抵制，它最终扩大而非缩小了严肃书籍的市场，因为从惊悚小说读起的读者常常转向历史与文学。廉价平装书带来了什么？",
        "options": [
          "They caused serious books to stop selling.",
          "They were welcomed by all publishers from the start.",
          "They eventually broadened the market for serious books.",
          "They were bought only by university professors."
        ],
        "optionsZh": [
          "它们导致严肃书籍停止销售。",
          "它们从一开始就受到所有出版商欢迎。",
          "它们最终扩大了严肃书籍的市场。",
          "它们只被大学教授购买。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “They eventually broadened the market for serious books.”, because readers who started with thrillers often moved on to history and fiction. The strongest distractor, “They were welcomed by all publishers from the start.”, ignores the initial resistance mentioned at the beginning.",
        "explanationZh": "正确答案是“它们最终扩大了严肃书籍的市场”，因为从惊悚小说入门的读者常转向历史和文学。最强的干扰项“它们从一开始就受到所有出版商欢迎”忽略了开头提到的起初抵制。",
        "skill": "Main Idea",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q132",
        "question": "The “bystander effect” predicts that a person is less likely to help when others are present, partly because responsibility is divided. Yet camera footage from real emergencies shows that in most public incidents someone steps forward quickly. What does the footage suggest?",
        "questionZh": "“旁观者效应”预测他人在场时一个人更不可能施以援手，部分原因是责任被分散。然而真实紧急事件的监控录像显示，大多数公共事件中都有人迅速上前。录像暗示什么？",
        "options": [
          "People never help in real emergencies.",
          "Responsibility is always divided among ten people.",
          "Cameras discourage people from helping.",
          "The bystander effect may be weaker in real emergencies than predicted."
        ],
        "optionsZh": [
          "人们在真实紧急事件中从不帮忙。",
          "责任总是由十个人分担。",
          "摄像头会阻止人们帮忙。",
          "旁观者效应在真实紧急事件中可能比预测的更弱。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “The bystander effect may be weaker in real emergencies than predicted.”, since real footage shows someone stepping forward quickly in most incidents. The strongest distractor, “Cameras discourage people from helping.”, is unsupported because the cameras merely recorded the incidents.",
        "explanationZh": "正确答案是“旁观者效应在真实紧急事件中可能比预测的更弱”，因为真实录像显示大多数事件中有人迅速上前。最强的干扰项“摄像头会阻止人们帮忙”没有依据，摄像头只是记录了事件。",
        "skill": "Inference",
        "difficulty": "Hard",
        "type": "mcq"
      },
      {
        "id": "mx5-q133",
        "question": "The economist offered a nuanced account of inflation, distinguishing between rises driven by energy costs and those caused by wages. What does “nuanced” mean?",
        "questionZh": "这位经济学家对通货膨胀作了nuanced阐述，区分了能源成本推动的上涨和工资导致的上涨。nuanced是什么意思？",
        "options": [
          "Showing subtle differences rather than a simple judgement",
          "Extremely one-sided",
          "Based on no data",
          "Highly emotional"
        ],
        "optionsZh": [
          "显示细微差别而非简单判断",
          "极其片面",
          "毫无数据依据",
          "高度情绪化"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Showing subtle differences rather than a simple judgement”, because the account distinguishes between two different causes of inflation. The strongest distractor, “Extremely one-sided”, is the opposite of an analysis that separates several causes.",
        "explanationZh": "正确答案是“显示细微差别而非简单判断”，因为该阐述区分了通胀的两种不同成因。最强的干扰项“极其片面”与分析区分多种成因相反。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q134",
        "question": "In honeybee colonies, workers that find a rich food source perform a more vigorous dance, and nestmates respond by flying out in the indicated direction. Researchers have found that the dances encode not just direction but also the quality of the food. What do the dances convey?",
        "questionZh": "在蜜蜂群体中，找到丰富食物来源的工蜂会跳得更起劲，同伴则朝指示的方向飞出。研究人员发现，舞蹈不仅编码方向，还编码食物的质量。舞蹈传达什么？",
        "options": [
          "Only the distance to the food.",
          "Direction and quality of a food source.",
          "The age of the dancing bee.",
          "The temperature of the hive."
        ],
        "optionsZh": [
          "只有到食物的距离。",
          "食物来源的方向和质量。",
          "跳舞蜜蜂的年龄。",
          "蜂巢的温度。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Direction and quality of a food source.”, because the passage says the dances encode direction and the quality of the food. The strongest distractor, “Only the distance to the food.”, mentions distance, which is not the pair of features the sentence emphasizes.",
        "explanationZh": "正确答案是“食物来源的方向和质量”，因为文章说舞蹈编码方向和食物质量。最强的干扰项“只有到食物的距离”只提距离，而文章强调的是方向与质量两点。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q135",
        "question": "Psychologists distinguish between “state” and “trait” anxiety. State anxiety is temporary, triggered by a situation such as an exam; trait anxiety is a stable tendency to feel anxious across many situations. What is trait anxiety?",
        "questionZh": "心理学家区分“状态”焦虑与“特质”焦虑。状态焦虑是暂时的，由考试等情境触发；特质焦虑是在许多情境中感到焦虑的稳定倾向。什么是特质焦虑？",
        "options": [
          "A short-lived reaction to one exam",
          "A fear of physical exercise",
          "A lasting tendency to feel anxious in many situations",
          "A habit of hiding feelings from others"
        ],
        "optionsZh": [
          "对一次考试的短暂反应",
          "对体育锻炼的恐惧",
          "在许多情境中感到焦虑的持久倾向",
          "向他人隐藏感受的习惯"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “A lasting tendency to feel anxious in many situations.”, which matches the definition of trait anxiety as stable across situations. The strongest distractor, “A short-lived reaction to one exam.”, describes state anxiety instead.",
        "explanationZh": "正确答案是“在许多情境中感到焦虑的持久倾向”，与特质焦虑跨情境稳定的定义一致。最强的干扰项“对一次考试的短暂反应”描述的是状态焦虑。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q136",
        "question": "Although the opera is often remembered for its spectacular staging, its initial success depended more on its unusually natural dialogue, which audiences found refreshing after decades of stiff formal verse. What contributed most to the opera’s initial success?",
        "questionZh": "尽管这部歌剧常因壮观的舞台布景而被铭记，它最初的成功更多取决于异常自然的对白，观众在数十年僵硬的形式化韵文之后觉得耳目一新。什么对这部歌剧最初的成功贡献最大？",
        "options": [
          "Costumes made by famous designers.",
          "A lack of any staging at all.",
          "Formal verse that audiences preferred.",
          "Natural dialogue that audiences found refreshing."
        ],
        "optionsZh": [
          "著名设计师制作的服装。",
          "完全没有舞台布景。",
          "观众偏爱的形式化韵文。",
          "观众觉得耳目一新的自然对白。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Natural dialogue that audiences found refreshing.”, because the passage says initial success depended more on the natural dialogue than on staging. The strongest distractor, “Formal verse that audiences preferred.”, reverses the passage, which says audiences were tired of stiff formal verse.",
        "explanationZh": "正确答案是“观众觉得耳目一新的自然对白”，因为文章说最初的成功更多取决于自然对白而非布景。最强的干扰项“观众偏爱的形式化韵文”颠倒了文章：观众厌倦的是僵硬的形式化韵文。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q137",
        "question": "The historian’s claims were dismissed as untenable because they depended on documents later shown to be forgeries. What does “untenable” mean?",
        "questionZh": "这位历史学家的主张因untenable而被驳回，因为它们依赖后来被证明是伪造的文件。untenable是什么意思？",
        "options": [
          "Unable to be defended or maintained",
          "Difficult to understand",
          "Widely accepted by experts",
          "Still awaiting proof"
        ],
        "optionsZh": [
          "无法辩护或维持的",
          "难以理解的",
          "被专家广泛接受",
          "仍在等待证实"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Unable to be defended or maintained”, because forged documents destroy the basis of the claims. The strongest distractor, “Still awaiting proof”, suggests the claims might yet be confirmed, but the documents were already exposed as forgeries.",
        "explanationZh": "正确答案是“无法辩护或维持的”，因为伪造文件摧毁了主张的基础。最强的干扰项“仍在等待证实”暗示主张仍可能被证实，但文件已被揭露为伪造。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q138",
        "question": "The discovery of insulin in the 1920s turned diabetes from a rapid death sentence into a manageable condition. Yet the first patients received extracts from animal pancreases, which sometimes caused allergic reactions, while modern synthetic insulin avoids most of these problems. What limitation is mentioned about early insulin?",
        "questionZh": "二十世纪二十年代胰岛素的发现使糖尿病从迅速致命的判决变成可控的疾病。然而最早的患者接受的是动物胰腺提取物，有时会引起过敏反应，而现代合成胰岛素避免了大部分这类问题。文中提到早期胰岛素有什么局限？",
        "options": [
          "It could not control blood sugar at all.",
          "Animal extracts could cause allergic reactions.",
          "It was made from human donors only.",
          "It was available only after 1950."
        ],
        "optionsZh": [
          "它完全无法控制血糖。",
          "动物提取物可能引起过敏反应。",
          "它只由人类捐赠者制成。",
          "它直到1950年后才出现。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Animal extracts could cause allergic reactions.”, because the passage says extracts from animal pancreases sometimes caused allergic reactions. The strongest distractor, “It could not control blood sugar at all.”, contradicts the statement that insulin made diabetes manageable.",
        "explanationZh": "正确答案是“动物提取物可能引起过敏反应”，因为文章说动物胰腺提取物有时引起过敏反应。最强的干扰项“它完全无法控制血糖”与胰岛素使糖尿病变得可控的说法相矛盾。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q139",
        "question": "In a study of 4,000 middle-aged adults, those who reported reading for pleasure daily were more likely to show slower memory decline over a decade, but the authors warn that people who read may differ in other ways that protect memory, such as education and income. Why do the authors warn?",
        "questionZh": "一项针对四千名中年人的研究发现，每天为消遣而阅读的人十年间记忆衰退更慢，但作者提醒，阅读者可能在其他保护记忆的方面存在差异，例如教育和收入。作者为什么提醒？",
        "options": [
          "Reading causes memory loss.",
          "The study included only children.",
          "Other factors linked to readers may explain the slower decline.",
          "Education has no effect on memory."
        ],
        "optionsZh": [
          "阅读会导致记忆丧失。",
          "研究只纳入了儿童。",
          "与阅读者相关的其他因素可能解释较慢的衰退。",
          "教育对记忆没有影响。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Other factors linked to readers may explain the slower decline.”, because the authors mention education and income as alternative explanations. The strongest distractor, “Education has no effect on memory.”, contradicts the warning, which lists education as a protective factor.",
        "explanationZh": "正确答案是“与阅读者相关的其他因素可能解释较慢的衰退”，因为作者提到教育和收入等替代解释。最强的干扰项“教育对记忆没有影响”与提醒相矛盾，提醒把教育列为保护因素。",
        "skill": "Inference",
        "difficulty": "Hard",
        "type": "mcq"
      },
      {
        "id": "mx5-q140",
        "question": "The judge was known for her laconic style on the bench, often concluding lengthy arguments with a single brief sentence. What does “laconic” mean?",
        "questionZh": "这位法官以在法庭上laconic的风格著称，常用一句简短的话结束冗长的辩论。laconic是什么意思？",
        "options": [
          "Extremely rude",
          "Long-winded",
          "Unpredictable",
          "Using very few words"
        ],
        "optionsZh": [
          "极其无礼",
          "冗长啰嗦",
          "难以预测",
          "用词极少"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Using very few words”, because she concluded lengthy arguments with a single brief sentence. The strongest distractor, “Long-winded”, is the exact opposite of her concise style.",
        "explanationZh": "正确答案是“用词极少”，因为她用一句简短的话结束冗长辩论。最强的干扰项“冗长啰嗦”与她的简洁风格正好相反。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      }
    ]
  },
  {
    "id": "mx5-paper-008",
    "title": "CET-6 Cloze and Grammar",
    "titleZh": "大学英语六级完形与语法",
    "level": "university",
    "levelName": "大学",
    "duration": 45,
    "questions": [
      {
        "id": "mx5-q141",
        "question": "The new evidence, together with earlier findings, ____ researchers to revise their theory.",
        "questionZh": "新证据连同早先的研究结果，已____研究人员修改他们的理论。",
        "options": [
          "has led",
          "have led",
          "have been led",
          "are leading"
        ],
        "optionsZh": [
          "促使（单数）",
          "促使（复数）",
          "被促使",
          "正促使"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “has led”, because the subject is the singular noun evidence; together with earlier findings does not change the subject. The strongest distractor, “have led”, agrees with the nearby plural findings instead of the real subject.",
        "explanationZh": "正确答案是“has led”，因为主语是单数名词evidence，together with earlier findings不改变主语数。最强的干扰项“have led”与靠近的复数findings一致，而非真正的主语。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q142",
        "question": "____ had she finished the report than her manager called.",
        "questionZh": "她刚完成报告，经理就打来了电话。",
        "options": [
          "Hardly",
          "No sooner",
          "Scarcely",
          "Only when"
        ],
        "optionsZh": [
          "几乎不",
          "一……就",
          "几乎不",
          "只有当"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “No sooner”, because the correlative pattern is no sooner…than with past perfect inversion. The strongest distractor, “Hardly”, expresses the same immediate sequence but pairs with when rather than than.",
        "explanationZh": "正确答案是“No sooner”，因为关联结构是no sooner…than并配合过去完成时倒装。最强的干扰项“Hardly”也表达紧接着发生，但与when而非than搭配。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q143",
        "question": "She denied ____ any knowledge of the plan.",
        "questionZh": "她否认____对该计划有任何了解。",
        "options": [
          "to have",
          "have",
          "having",
          "has"
        ],
        "optionsZh": [
          "拥有（不定式）",
          "有",
          "拥有",
          "有（第三人称）"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “having”, because deny takes a gerund, and the perfect gerund marks knowledge before the denial. The strongest distractor, “to have”, uses an infinitive, which deny does not take in this pattern.",
        "explanationZh": "正确答案是“having”，因为deny后接动名词，完成式动名词表示否认之前已了解。最强的干扰项“to have”使用不定式，deny在此结构中不接不定式。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q144",
        "question": "Only when the rain stopped ____ to inspect the damage.",
        "questionZh": "只有当雨停了，他们才____检查损失。",
        "options": [
          "they were able",
          "they could",
          "was they able",
          "were they able"
        ],
        "optionsZh": [
          "他们能够",
          "他们可以",
          "他们能够（错误一致）",
          "能够（倒装）"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “were they able”, because only when at the start triggers inversion in the main clause. The strongest distractor, “they were able”, keeps statement order and misses the inversion required after the fronted only when clause.",
        "explanationZh": "正确答案是“were they able”，因为only when置于句首时主句需要倒装。最强的干扰项“they were able”保持陈述语序，缺少前置only when从句后所需的倒装。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q145",
        "question": "The proposal was rejected on the ____ that it would cost too much.",
        "questionZh": "该提案被拒绝，____是成本过高。",
        "options": [
          "grounds",
          "reasons",
          "bases",
          "causes"
        ],
        "optionsZh": [
          "理由；依据",
          "原因",
          "基础；基地",
          "原因；事业"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “grounds”, because on the grounds that is the fixed phrase introducing a stated justification. The strongest distractor, “bases”, is close in meaning but the idiom is on the grounds that, not on the bases that.",
        "explanationZh": "正确答案是“grounds”，因为on the grounds that是引出所述理由的固定短语。最强的干扰项“bases”含义相近，但习语是on the grounds that而非on the bases that。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q146",
        "question": "It was not until the 19th century ____ the cause of the disease was understood.",
        "questionZh": "直到十九世纪，____人们才了解了这种疾病的病因。",
        "options": [
          "when",
          "that",
          "which",
          "since"
        ],
        "optionsZh": [
          "当……时",
          "（强调句连接词）",
          "关系代词which",
          "自从"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “that”, because the sentence is an it was not until…that cleft structure. The strongest distractor, “when”, seems natural after a time phrase but cannot complete this emphatic cleft sentence.",
        "explanationZh": "正确答案是“that”，因为这是it was not until…that强调句型。最强的干扰项“when”在时间短语后看似自然，但不能补全这个强调句。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q147",
        "question": "The committee called for the immediate ____ of the unsafe buildings.",
        "questionZh": "委员会呼吁立即____这些不安全建筑。",
        "options": [
          "demolish",
          "demolished",
          "demolition",
          "demolishing"
        ],
        "optionsZh": [
          "拆除（动词）",
          "拆除了",
          "拆除",
          "正在拆除"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “demolition”, because the adjective immediate and the preposition of require a noun. The strongest distractor, “demolish”, is the verb form the noun is derived from but cannot stand between the and of.",
        "explanationZh": "正确答案是“demolition”，因为形容词immediate和介词of需要名词。最强的干扰项“demolish”是派生该名词的动词形式，但不能放在the和of之间。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q148",
        "question": "His account of the events was dismissed as ____ because he had not witnessed them.",
        "questionZh": "他对事件的叙述被斥为____，因为他并未亲眼目睹。",
        "options": [
          "evidence",
          "testimony",
          "documentation",
          "hearsay"
        ],
        "optionsZh": [
          "证据",
          "证词",
          "文件记录",
          "道听途说"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “hearsay”, which means information heard from others rather than witnessed directly. The strongest distractor, “testimony”, suggests a formal statement given by a witness, which contradicts the fact that he had not witnessed the events.",
        "explanationZh": "正确答案是“hearsay”，意为从他人处听来而非亲眼目睹的信息。最强的干扰项“testimony”暗示证人正式陈述，与他并未亲眼目睹事件相矛盾。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q149",
        "question": "____ the two sides had signed the agreement, the dispute continued for years.",
        "questionZh": "____双方已经签署协议，争端仍持续多年。",
        "options": [
          "Even though",
          "Even if",
          "Despite",
          "In spite"
        ],
        "optionsZh": [
          "尽管（事实）",
          "即使（假设）",
          "尽管（介词）",
          "尽管（不完整）"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Even though”, because the clause describes a real past fact, the signing of the agreement, followed by an unexpected result. The strongest distractor, “Even if”, is hypothetical and does not present the signing as established fact.",
        "explanationZh": "正确答案是“Even though”，因为该从句陈述真实过去事实即签署协议，后接出乎意料的结果。最强的干扰项“Even if”表示假设，并未把签署当作既定事实。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q150",
        "question": "She was regarded as the most ____ candidate because she had led three successful departments.",
        "questionZh": "她被认为是最____的候选人，因为她领导过三个成功的部门。",
        "options": [
          "formulaic",
          "formidable",
          "formative",
          "forgettable"
        ],
        "optionsZh": [
          "公式化的",
          "令人敬畏的；强有力的",
          "形成性的",
          "易被遗忘的"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “formidable”, which means impressive and commanding respect, fitting a candidate who led three successful departments. The strongest distractor, “formative”, looks similar but means shaping development rather than inspiring respect as a candidate.",
        "explanationZh": "正确答案是“formidable”，意为令人敬畏、有实力，符合领导过三个成功部门的候选人。最强的干扰项“formative”形似但意为对发展有塑造作用，而非作为候选人令人敬畏。",
        "skill": "Vocabulary",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q151",
        "question": "The report’s findings are ____ with the results of earlier surveys.",
        "questionZh": "报告的发现与早先调查的结果____。",
        "options": [
          "persistent",
          "insistent",
          "consistent",
          "subsistent"
        ],
        "optionsZh": [
          "坚持不懈的",
          "坚持的",
          "一致的",
          "勉强维持的"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “consistent”, because be consistent with means agree with or match. The strongest distractor, “persistent”, sounds similar and means continuing firmly, but it does not collocate with with to mean agreement.",
        "explanationZh": "正确答案是“consistent”，因为be consistent with意为与……一致。最强的干扰项“persistent”读音相近，意为坚持不懈，但不能与with搭配表示一致。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q152",
        "question": "The old port has ____ into a lively district of galleries and restaurants.",
        "questionZh": "旧港口已____成一个充满画廊和餐馆的热闹街区。",
        "options": [
          "transferred",
          "transmitted",
          "transcribed",
          "transformed"
        ],
        "optionsZh": [
          "转移",
          "传输",
          "抄写",
          "转变"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “transformed”, because transform into means change completely into a different form. The strongest distractor, “transferred”, looks similar and means moved from one place or person to another, not changed in character.",
        "explanationZh": "正确答案是“transformed”，因为transform into意为彻底变成另一种形态。最强的干扰项“transferred”形似，意为从一处或一人转移到另一处，并非性质改变。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q153",
        "question": "He spoke so softly that his words were barely ____ at the back of the hall.",
        "questionZh": "他说话如此轻，大厅后排几乎____他的话。",
        "options": [
          "audible",
          "edible",
          "legible",
          "visible"
        ],
        "optionsZh": [
          "听得见的",
          "可食用的",
          "可辨认的",
          "可见的"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “audible”, because audible describes sound loud enough to be heard. The strongest distractor, “legible”, also means able to be perceived, but it applies to handwriting or print rather than speech.",
        "explanationZh": "正确答案是“audible”，因为audible描述声音大到能听见。最强的干扰项“legible”也意为可辨认，但适用于字迹或印刷而非言语。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q154",
        "question": "The government came under fire for failing to ____ the public health risks clearly.",
        "questionZh": "政府因未能清楚____公共健康风险而受到抨击。",
        "options": [
          "commute",
          "communicate",
          "commemorate",
          "commence"
        ],
        "optionsZh": [
          "通勤",
          "传达",
          "纪念",
          "开始"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “communicate”, because communicate risks means make them understood by the public. The strongest distractor, “commute”, looks similar but means travel regularly to work or reduce a sentence.",
        "explanationZh": "正确答案是“communicate”，因为communicate risks意为让公众理解风险。最强的干扰项“commute”形似，但意为定期通勤或减刑。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q155",
        "question": "The manuscript, ____ centuries of neglect, was still legible in parts.",
        "questionZh": "这份手稿____数百年冷落，部分内容仍可辨认。",
        "options": [
          "although",
          "because",
          "despite",
          "since"
        ],
        "optionsZh": [
          "虽然",
          "因为",
          "尽管",
          "由于"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “despite”, because it is followed by a noun phrase and signals concession. The strongest distractor, “although”, also signals concession but requires a full clause with a subject and verb.",
        "explanationZh": "正确答案是“despite”，因为它后接名词短语并表示让步。最强的干扰项“although”也表示让步，但需要带主语和动词的完整从句。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q156",
        "question": "Her reluctance to ____ the offer surprised everyone in the room.",
        "questionZh": "她不愿____这个提议，让屋里所有人都感到惊讶。",
        "options": [
          "except",
          "expect",
          "aspect",
          "accept"
        ],
        "optionsZh": [
          "除……之外",
          "期待",
          "方面",
          "接受"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “accept”, because accept an offer means agree to take it. The strongest distractor, “except”, sounds almost the same but is a preposition or verb meaning exclude.",
        "explanationZh": "正确答案是“accept”，因为accept an offer意为同意接受。最强的干扰项“except”发音几乎相同，但作介词或动词意为排除。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q157",
        "question": "The new rules apply to all employees, ____ their length of service.",
        "questionZh": "新规定适用于所有员工，____其服务年限长短。",
        "options": [
          "irrespective of",
          "regardless to",
          "in spite",
          "independent from"
        ],
        "optionsZh": [
          "不论",
          "不论（搭配错误）",
          "尽管（不完整）",
          "独立于"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “irrespective of”, because it is a prepositional phrase meaning without regard to. The strongest distractor, “regardless to”, resembles the correct idiom regardless of but uses the wrong preposition.",
        "explanationZh": "正确答案是“irrespective of”，因为它是意为不论的介词短语。最强的干扰项“regardless to”类似正确习语regardless of，但介词用错。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q158",
        "question": "By the end of the decade, the population of the coastal city ____ to nearly four million.",
        "questionZh": "到那个十年结束时，这座沿海城市的人口已____近四百万。",
        "options": [
          "has risen",
          "had risen",
          "would rise",
          "rises"
        ],
        "optionsZh": [
          "已经上升（现在完成时）",
          "上升",
          "将上升",
          "上升（一般现在时）"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “had risen”, because by the end of the decade in a past narrative marks an earlier completed change. The strongest distractor, “has risen”, shifts the time frame to the present and clashes with the past narrative.",
        "explanationZh": "正确答案是“had risen”，因为在过去叙述中by the end of the decade标示更早完成的变动。最强的干扰项“has risen”把时间框架转到现在，与过去叙述冲突。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q159",
        "question": "The charity relies ____ voluntary donations from the public.",
        "questionZh": "这家慈善机构依赖公众的自愿捐款。",
        "options": [
          "of",
          "for",
          "on",
          "with"
        ],
        "optionsZh": [
          "的",
          "为了",
          "依靠",
          "用"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “on”, because rely on is the fixed collocation meaning depend on. The strongest distractor, “for”, can appear after rely only in a different pattern such as rely on someone for help, not directly after rely.",
        "explanationZh": "正确答案是“on”，因为rely on是表示依靠的固定搭配。最强的干扰项“for”只能在rely on someone for help这类不同结构中出现在rely之后，不能直接跟rely。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q160",
        "question": "The judge ordered that the evidence ____ from the record.",
        "questionZh": "法官命令将该证据从记录中____。",
        "options": [
          "is excluded",
          "was excluded",
          "excludes",
          "be excluded"
        ],
        "optionsZh": [
          "被排除（陈述语气）",
          "曾被排除",
          "排除（主动）",
          "排除（虚拟语气被动）"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “be excluded”, because ordered that takes a subjunctive clause, and the evidence receives the action. The strongest distractor, “is excluded”, uses indicative mood, which does not follow a demand in formal legal English.",
        "explanationZh": "正确答案是“be excluded”，因为ordered that后接虚拟语气从句，而证据是动作承受者。最强的干扰项“is excluded”使用陈述语气，在正式法律英语中不跟在命令之后。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-009",
    "title": "Gaokao Reading and Cloze",
    "titleZh": "高考英语阅读与完形",
    "level": "senior",
    "levelName": "高中",
    "duration": 50,
    "questions": [
      {
        "id": "mx5-q161",
        "question": "When 16-year-old Maya noticed that older neighbours struggled to carry shopping up the hill, she started a weekend delivery service with six classmates. They use borrowed cargo bikes and charge only the cost of repairs. “We are not trying to build a business,” she says. “We just want the hill to be easier for everyone.” Why does Maya run the service?",
        "questionZh": "当十六岁的玛雅注意到年长的邻居提着购物袋上坡很吃力时，她和六名同学开办了周末配送服务。他们使用借来的货运自行车，只收维修成本费。“我们不是想做生意，”她说，“我们只是想让这座山坡对每个人都更容易。”玛雅为什么经营这项服务？",
        "options": [
          "To help older neighbours with a daily difficulty.",
          "To make a large profit from deliveries.",
          "To prepare for a cycling race.",
          "To advertise a bike shop."
        ],
        "optionsZh": [
          "帮助年长邻居解决日常困难。",
          "从配送中赚取巨额利润。",
          "为自行车比赛做准备。",
          "为自行车店做广告。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “To help older neighbours with a daily difficulty.”, because she says they simply want the hill to be easier for everyone. The strongest distractor, “To make a large profit from deliveries.”, is ruled out by the statement that they charge only repair costs and are not building a business.",
        "explanationZh": "正确答案是“帮助年长邻居解决日常困难”，因为她说只是想让山坡对每个人都更容易。最强的干扰项“从配送中赚取巨额利润”被只收维修成本且不打算做生意的说明排除。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q162",
        "question": "Scientists studying city foxes found that the animals were more active at night in busy districts than in quiet suburbs. The likely reason is not that foxes prefer darkness, but that they avoid humans when traffic and pedestrians are most numerous. Why are city foxes more active at night in busy districts?",
        "questionZh": "研究城市狐狸的科学家发现，在繁忙城区，狐狸夜间比安静郊区更活跃。可能的原因并非狐狸偏爱黑暗，而是它们在车辆和行人最多时避开人类。为什么繁忙城区的狐狸夜间更活跃？",
        "options": [
          "They can see much better in the dark.",
          "They avoid people when the streets are busiest.",
          "There is more food available at night.",
          "They prefer quiet suburbs at all times."
        ],
        "optionsZh": [
          "它们在黑暗中视力好得多。",
          "它们在街道最繁忙时避开人群。",
          "夜间可获得更多食物。",
          "它们任何时候都更喜欢安静的郊区。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “They avoid people when the streets are busiest.”, because the passage explicitly says foxes avoid humans when traffic and pedestrians are most numerous. The strongest distractor, “They can see much better in the dark.”, is a common assumption but the text says the reason is not a preference for darkness.",
        "explanationZh": "正确答案是“它们在街道最繁忙时避开人群”，因为文章明确说狐狸在车辆和行人最多时避开人类。最强的干扰项“它们在黑暗中视力好得多”是常见假设，但文章说原因并非偏爱黑暗。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q163",
        "question": "The school library introduced “blind date with a book”: books are wrapped in plain paper with only three clues written on the cover. Borrowing of fiction rose sharply, and students said the mystery made them try authors they would never have chosen themselves. What caused the rise in borrowing?",
        "questionZh": "学校图书馆推出了“与书盲约”：书用素纸包起来，封面上只写三条线索。小说借阅量大幅上升，学生说这种神秘感让他们尝试了自己绝不会选的作者。借阅量上升的原因是什么？",
        "options": [
          "A new rule requiring students to read fiction.",
          "A large order of new textbooks.",
          "The mystery of choosing a wrapped book.",
          "Longer opening hours at the library."
        ],
        "optionsZh": [
          "要求学生读小说的新规定。",
          "一大批新教材。",
          "挑选包装书的神秘感。",
          "图书馆延长开放时间。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “The mystery of choosing a wrapped book.”, because students said the mystery made them try unfamiliar authors. The strongest distractor, “A new rule requiring students to read fiction.”, invents a requirement; the change was a voluntary book-display idea.",
        "explanationZh": "正确答案是“挑选包装书的神秘感”，因为学生说这种神秘感让他们尝试不熟悉的作者。最强的干扰项“要求学生读小说的新规定”编造了一项要求；这一变化只是自愿参与的图书展示创意。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q164",
        "question": "The village well, once the heart of community life, has fallen into disuse since piped water reached every house. What does “disuse” mean?",
        "questionZh": "村里的水井曾是社区生活的中心，自从自来水通到每家每户后便陷入disuse。disuse是什么意思？",
        "options": [
          "A state of being repaired",
          "A condition of being full",
          "A lack of clean water",
          "The state of no longer being used"
        ],
        "optionsZh": [
          "正在维修的状态",
          "装满的状态",
          "缺乏干净的水",
          "不再被使用的状态"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “The state of no longer being used”, because piped water replaced the well, so people stopped using it. The strongest distractor, “A lack of clean water”, confuses the well falling out of use with water scarcity.",
        "explanationZh": "正确答案是“不再被使用的状态”，因为自来水取代了水井，人们不再使用它。最强的干扰项“缺乏干净的水”把水井被弃用与缺水晶混。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q165",
        "question": "A team of students designed a lunchbox that keeps food cool without electricity by using a layer of material that releases heat slowly when frozen. Their design won a national prize and is now being tested in three schools. What is special about the lunchbox?",
        "questionZh": "一组学生设计了一款无需电就能保持食物凉爽的饭盒，它使用一层冷冻后缓慢释放热量的材料。他们的设计获得全国奖项，目前正在三所学校测试。这款饭盒有什么特别之处？",
        "options": [
          "It keeps food cool without needing electricity.",
          "It cooks hot meals for students.",
          "It can only be used once.",
          "It runs on a small battery."
        ],
        "optionsZh": [
          "它无需电就能保持食物凉爽。",
          "它为学生烹制热饭。",
          "它只能使用一次。",
          "它靠小电池运行。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “It keeps food cool without needing electricity.”, because the design uses a frozen layer rather than a power source. The strongest distractor, “It runs on a small battery.”, contradicts the passage’s clear no-electricity feature.",
        "explanationZh": "正确答案是“它无需电就能保持食物凉爽”，因为设计使用冷冻层而非电源。最强的干扰项“它靠小电池运行”与文中明确的无电特点相矛盾。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q166",
        "question": "In many old towns, narrow streets were designed for horses and carts, not cars. Some towns now limit traffic in these streets to delivery vehicles in the morning and pedestrians for the rest of the day, and shopkeepers report that sales have increased. Why did shopkeepers’ sales increase?",
        "questionZh": "在许多老城，狭窄的街道是为马车而非汽车设计的。一些城镇现在把这些街道的交通限制为上午只允许送货车辆、其余时间只允许行人，店主报告销售额上升了。店主的销售额为什么上升？",
        "options": [
          "Delivery vehicles bring more goods each morning.",
          "More people walk and shop in the traffic-free streets.",
          "Cars drive faster through narrow streets.",
          "Rents in the old town have fallen."
        ],
        "optionsZh": [
          "送货车辆每天上午带来更多货物。",
          "更多人在无车街道上步行和购物。",
          "汽车在窄街上开得更快。",
          "老城的租金下降了。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “More people walk and shop in the traffic-free streets.”, because pedestrians use the streets for most of the day after morning deliveries. The strongest distractor, “Cars drive faster through narrow streets.”, is the opposite of the policy, which restricts cars to make room for walkers.",
        "explanationZh": "正确答案是“更多人在无车街道上步行和购物”，因为上午送货后街道大部分时间供行人使用。最强的干扰项“汽车在窄街上开得更快”与限制汽车为行人让路的政策相反。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q167",
        "question": "Volunteers cleaning a beach found that most of the plastic came not from beach visitors but from fishing gear and packaging washed in by rivers. The group now works with fishers to collect old nets and asks local shops to use paper boxes. Where did most of the plastic come from?",
        "questionZh": "清理海滩的志愿者发现，大部分塑料并非来自海滩游客，而是来自被河流冲来的渔具和包装。该组织现在与渔民合作收集旧渔网，并请当地商店使用纸盒。大部分塑料来自哪里？",
        "options": [
          "Food left by beach visitors.",
          "Trees growing along the shore.",
          "Fishing gear and packaging carried by rivers.",
          "Boats built on the beach."
        ],
        "optionsZh": [
          "海滩游客留下的食物。",
          "沿岸生长的树木。",
          "河流带来的渔具和包装。",
          "海滩上建造的船只。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Fishing gear and packaging carried by rivers.”, because the volunteers found most plastic came from fishing gear and river-borne packaging. The strongest distractor, “Food left by beach visitors.”, is explicitly ruled out by the phrase not from beach visitors.",
        "explanationZh": "正确答案是“河流带来的渔具和包装”，因为志愿者发现大部分塑料来自渔具和河流带来的包装。最强的干扰项“海滩游客留下的食物”被not from beach visitors明确排除。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q168",
        "question": "The coach remained adamant that the captain should play despite his recent injury. What does “adamant” mean?",
        "questionZh": "尽管队长最近受伤，教练仍然adamant要他上场。adamant是什么意思？",
        "options": [
          "Willing to listen to advice",
          "Uncertain about the decision",
          "Angry about the team’s results",
          "Firmly determined not to change one’s mind"
        ],
        "optionsZh": [
          "愿意听取建议",
          "对决定不确定",
          "对球队成绩愤怒",
          "坚定地不肯改变主意"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Firmly determined not to change one’s mind”, because the coach insists on playing the captain despite the injury. The strongest distractor, “Willing to listen to advice.”, is the opposite of remaining adamant against concerns about injury.",
        "explanationZh": "正确答案是“坚定地不肯改变主意”，因为尽管有伤，教练仍坚持让队长上场。最强的干扰项“愿意听取建议”与不顾伤病担忧仍adamant相反。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q169",
        "question": "After years of decline, the town’s market was revived when the council allowed young farmers to sell directly from stalls at no rent for the first year. Older traders worried at first, but a survey found that visitors who came for the new stalls also bought from established shops. What did the survey show?",
        "questionZh": "在多年衰落之后，议会允许年轻农民第一年免租在摊位直接销售，小镇集市得以复兴。年长的商贩起初担心，但调查发现，为新摊位而来的游客也会从老店购物。调查表明了什么？",
        "options": [
          "New stalls also brought customers to existing shops.",
          "Older traders left the market because of the new stalls.",
          "Young farmers earned no money in the first year.",
          "Visitors only bought from the new stalls."
        ],
        "optionsZh": [
          "新摊位也为现有商店带来了顾客。",
          "老商贩因新摊位离开了集市。",
          "年轻农民第一年没赚到钱。",
          "游客只从新摊位购物。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “New stalls also brought customers to existing shops.”, because the survey found visitors also bought from established shops. The strongest distractor, “Visitors only bought from the new stalls.”, directly contradicts the word also in the survey finding.",
        "explanationZh": "正确答案是“新摊位也为现有商店带来了顾客”，因为调查发现游客也会从老店购物。最强的干扰项“游客只从新摊位购物”与调查结果中的also直接矛盾。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q170",
        "question": "For a long time, people believed that goldfish had a memory of only three seconds. Recent experiments show that they can learn to press a lever for food and remember the skill for months, and can even tell different pieces of music apart. What do recent experiments show about goldfish?",
        "questionZh": "长期以来，人们认为金鱼只有三秒钟记忆。近期实验表明，它们能学会按杠杆取食并把这一技能记住数月，甚至能分辨不同的乐曲。近期实验表明金鱼怎样？",
        "options": [
          "They cannot distinguish between sounds.",
          "They can learn and remember tasks for months.",
          "They forget everything after three seconds.",
          "They refuse to eat when music plays."
        ],
        "optionsZh": [
          "它们无法分辨声音。",
          "它们能学会并记住任务数月。",
          "它们三秒后忘掉一切。",
          "音乐响起时它们拒绝进食。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “They can learn and remember tasks for months.”, because the experiments show they remember lever-pressing for months and distinguish music. The strongest distractor, “They forget everything after three seconds.”, repeats the old belief that the new experiments overturn.",
        "explanationZh": "正确答案是“它们能学会并记住任务数月”，因为实验显示它们能记住按杠杆数月并分辨音乐。最强的干扰项“它们三秒后忘掉一切”重复了被新实验推翻的旧观念。",
        "skill": "Main Idea",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q171",
        "question": "She has a talent ____ languages and speaks four fluently.",
        "questionZh": "她有____语言的才能，能流利地说四种语言。",
        "options": [
          "of",
          "in",
          "for",
          "with"
        ],
        "optionsZh": [
          "的",
          "在……方面",
          "……的",
          "和"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “for”, because have a talent for is the fixed pattern meaning have a natural ability in. The strongest distractor, “in”, is used with ability or skill in, but the noun talent takes for.",
        "explanationZh": "正确答案是“for”，因为have a talent for是表示在某方面有天赋的固定搭配。最强的干扰项“in”可用于ability或skill in，但名词talent接for。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q172",
        "question": "The shop is open every day ____ Christmas Day.",
        "questionZh": "这家商店每天营业，____圣诞节。",
        "options": [
          "besides",
          "beside",
          "without",
          "except"
        ],
        "optionsZh": [
          "除……之外还",
          "在……旁边",
          "没有",
          "除……之外"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “except”, because it excludes Christmas Day from the days the shop is open. The strongest distractor, “besides”, means in addition to, which would wrongly say the shop is open on Christmas Day too.",
        "explanationZh": "正确答案是“except”，因为它把圣诞节排除在营业日之外。最强的干扰项“besides”意为除……之外还有，会错误地表示圣诞节也营业。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q173",
        "question": "It is the third time he ____ late for the morning meeting this week.",
        "questionZh": "这是他本周第三次早会____。",
        "options": [
          "has been",
          "was",
          "is",
          "had been"
        ],
        "optionsZh": [
          "迟到（现在完成时）",
          "迟到（一般过去时）",
          "是",
          "迟到（过去完成时）"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “has been”, because it is the third time is followed by the present perfect for a repeated event up to now. The strongest distractor, “was”, is simple past and does not fit the present relevance of it is the third time.",
        "explanationZh": "正确答案是“has been”，因为it is the third time后跟现在完成时表示直到现在的重复事件。最强的干扰项“was”是一般过去时，不符合it is the third time的现在关联。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q174",
        "question": "The number of visitors to the museum ____ increased every year since 2019.",
        "questionZh": "自2019年以来，博物馆的参观人数每年____增长。",
        "options": [
          "have",
          "has",
          "is",
          "was"
        ],
        "optionsZh": [
          "已经（复数助动词）",
          "已经（单数助动词）",
          "是",
          "曾是"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “has”, because the subject is the number, a singular noun, not the plural visitors. The strongest distractor, “have”, agrees with the nearby plural visitors rather than the true subject the number.",
        "explanationZh": "正确答案是“has”，因为主语是单数名词the number，而非复数visitors。最强的干扰项“have”与靠近的复数visitors一致，而非真正的主语the number。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q175",
        "question": "When I got to the station, the train ____ already left.",
        "questionZh": "我到达车站时，火车____开走了。",
        "options": [
          "has",
          "was",
          "had",
          "did"
        ],
        "optionsZh": [
          "已经（现在完成时助动词）",
          "是",
          "已经（过去完成时助动词）",
          "做"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “had”, because the train left before another past event, my arrival at the station. The strongest distractor, “has”, uses the present perfect and clashes with the past time frame set by got.",
        "explanationZh": "正确答案是“had”，因为火车在我到达车站这一过去事件之前就已开走。最强的干扰项“has”使用现在完成时，与got设定的过去时间框架冲突。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q176",
        "question": "He is looking forward to ____ his grandparents during the summer holiday.",
        "questionZh": "他正期待着暑假期间____祖父母。",
        "options": [
          "visit",
          "visited",
          "visits",
          "visiting"
        ],
        "optionsZh": [
          "看望（原形）",
          "看望了",
          "看望（第三人称）",
          "看望"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “visiting”, because in look forward to the word to is a preposition followed by a gerund. The strongest distractor, “visit”, treats to as an infinitive marker, which is the common mistake with this phrase.",
        "explanationZh": "正确答案是“visiting”，因为look forward to中的to是介词，后接动名词。最强的干扰项“visit”把to当作不定式标志，这是该短语的常见错误。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q177",
        "question": "The teacher told us that light ____ faster than sound.",
        "questionZh": "老师告诉我们光比声音____得快。",
        "options": [
          "travels",
          "traveled",
          "will travel",
          "is traveling"
        ],
        "optionsZh": [
          "传播",
          "传播了",
          "将传播",
          "正在传播"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “travels”, because a general scientific truth stays in the present simple even after a past reporting verb. The strongest distractor, “traveled”, follows the past tense of told but wrongly shifts a timeless fact into the past.",
        "explanationZh": "正确答案是“travels”，因为普遍科学真理即使在过去转述动词后仍用一般现在时。最强的干扰项“traveled”跟随told的过去时，却错误地把永恒事实移到过去。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q178",
        "question": "We couldn’t decide ____ to go by bus or by train.",
        "questionZh": "我们无法决定____乘公交车还是乘火车去。",
        "options": [
          "if",
          "whether",
          "that",
          "what"
        ],
        "optionsZh": [
          "是否（不能直接接不定式）",
          "是否",
          "that",
          "什么"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “whether”, because whether can be followed directly by a to-infinitive in an embedded question. The strongest distractor, “if”, carries the same meaning but cannot normally introduce a to-infinitive phrase.",
        "explanationZh": "正确答案是“whether”，因为whether可以直接接不定式构成嵌入式疑问。最强的干扰项“if”含义相同，但通常不能引导不定式短语。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q179",
        "question": "The more you practise, the ____ you will become.",
        "questionZh": "你练习得越多，就会变得越____。",
        "options": [
          "good",
          "best",
          "better",
          "well"
        ],
        "optionsZh": [
          "好的",
          "最好",
          "好",
          "好地"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “better”, because the more…the better pattern needs a comparative adjective after the. The strongest distractor, “good”, is the positive form and does not complete the comparative correlative structure.",
        "explanationZh": "正确答案是“better”，因为the more…the better结构在the后需要比较级形容词。最强的干扰项“good”是原级，不能补全比较级关联结构。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q180",
        "question": "The bridge ____ in 1998 is now closed for repairs.",
        "questionZh": "1998年____的那座桥现在因维修而封闭。",
        "options": [
          "building",
          "to build",
          "was built",
          "built"
        ],
        "optionsZh": [
          "正在建造",
          "待建造",
          "被建造",
          "建造"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “built”, because the past participle phrase built in 1998 reduces a passive relative clause describing the bridge. The strongest distractor, “was built”, creates a second finite clause with no connector alongside is closed.",
        "explanationZh": "正确答案是“built”，因为过去分词短语built in 1998缩减了修饰桥的被动定语从句。最强的干扰项“was built”造成另一个没有连接词的限定分句，与is closed并存。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-010",
    "title": "Gaokao Grammar in Context",
    "titleZh": "高考语境语法",
    "level": "senior",
    "levelName": "高中",
    "duration": 40,
    "questions": [
      {
        "id": "mx5-q181",
        "question": "The old temple, ____ roof was damaged in the storm, will be repaired next month.",
        "questionZh": "这座____屋顶在风暴中受损的古庙将于下月修缮。",
        "options": [
          "whose",
          "which",
          "that",
          "its"
        ],
        "optionsZh": [
          "其（关系代词）",
          "关系代词which",
          "关系代词that",
          "它的"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “whose”, because the relative clause needs a possessive word linking the temple to its roof. The strongest distractor, “its”, is a possessive determiner but cannot join the relative clause to the noun without a connector.",
        "explanationZh": "正确答案是“whose”，因为定语从句需要把古庙与其屋顶联系起来的所属词。最强的干扰项“its”是物主限定词，但没有连接词无法把定语从句接到名词上。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q182",
        "question": "Hardly had the bell rung ____ the students rushed out of the classroom.",
        "questionZh": "铃声一响，学生们就冲出了教室。",
        "options": [
          "than",
          "when",
          "then",
          "while"
        ],
        "optionsZh": [
          "比（与no sooner搭配）",
          "就（与hardly搭配）",
          "然后",
          "当……时"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “when”, because hardly had…when is the fixed inverted pattern for one event following another immediately. The strongest distractor, “than”, belongs to no sooner…than, not hardly.",
        "explanationZh": "正确答案是“when”，因为hardly had…when是表示两个事件紧接发生的固定倒装结构。最强的干扰项“than”属于no sooner…than，而不与hardly搭配。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q183",
        "question": "It was in the small village ____ he spent his childhood.",
        "questionZh": "他正是在那个小村庄____度过了童年。",
        "options": [
          "where",
          "which",
          "that",
          "when"
        ],
        "optionsZh": [
          "在……的地方",
          "关系代词which",
          "（强调句连接词）",
          "当……时"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “that”, because the sentence is an emphatic cleft structure focusing on the place phrase in the small village. The strongest distractor, “where”, seems natural after a place noun but duplicates the location idea already carried by in the village.",
        "explanationZh": "正确答案是“that”，因为这是强调地点短语in the small village的强调句。最强的干扰项“where”在地点名词后看似自然，却重复了in the village已表达的地点含义。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q184",
        "question": "____ from the top of the hill, the whole town looks like a garden.",
        "questionZh": "从山顶____，整个小镇看起来像一座花园。",
        "options": [
          "Seeing",
          "To see",
          "See",
          "Seen"
        ],
        "optionsZh": [
          "看到",
          "为了看到",
          "看到（原形）",
          "被看到"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Seen”, because the town is seen by the viewer, so a past participle phrase is needed. The strongest distractor, “Seeing”, suggests the town itself is doing the seeing, which is logically impossible.",
        "explanationZh": "正确答案是“Seen”，因为小镇是被观看的对象，需要过去分词短语。最强的干扰项“Seeing”暗示小镇自己在看，逻辑上不可能。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q185",
        "question": "The teacher suggested that the meeting ____ until Friday.",
        "questionZh": "老师建议会议____到周五。",
        "options": [
          "be put off",
          "was put off",
          "is put off",
          "put off"
        ],
        "optionsZh": [
          "被推迟（虚拟语气）",
          "被推迟了",
          "被推迟（一般现在时）",
          "推迟"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “be put off”, because suggest that takes the subjunctive base form, and the meeting receives the action. The strongest distractor, “was put off”, uses past indicative and ignores the subjunctive required after a suggestion.",
        "explanationZh": "正确答案是“be put off”，因为suggest that后接虚拟语气原形，而会议是动作承受者。最强的干扰项“was put off”使用过去陈述语气，忽略了建议后所需的虚拟语气。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q186",
        "question": "I would appreciate it ____ you could reply before Monday.",
        "questionZh": "____你能在周一前回复，我将不胜感激。",
        "options": [
          "that",
          "if",
          "when",
          "whether"
        ],
        "optionsZh": [
          "that",
          "如果",
          "当……时",
          "是否"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “if”, because would appreciate it if is the fixed polite request pattern. The strongest distractor, “that”, can follow appreciate in other patterns but does not fit the standard would appreciate it if request.",
        "explanationZh": "正确答案是“if”，因为would appreciate it if是固定礼貌请求句式。最强的干扰项“that”在其他结构中可接appreciate，但不符合would appreciate it if这一标准请求句式。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q187",
        "question": "The film was so boring that ____ of us wanted to stay until the end.",
        "questionZh": "电影如此无聊，____我们想留到最后。",
        "options": [
          "a few",
          "little",
          "few",
          "many"
        ],
        "optionsZh": [
          "有几个",
          "很少（不可数）",
          "几乎没有",
          "许多"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “few”, because few of us wanted to stay means almost nobody wanted to stay, matching the film being very boring. The strongest distractor, “a few”, means some people wanted to stay, which weakens the result clause.",
        "explanationZh": "正确答案是“few”，因为few of us wanted to stay意为几乎没人想留下，符合电影非常无聊的语境。最强的干扰项“a few”意为有几个人想留下，削弱了结果从句。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q188",
        "question": "____ he said at the meeting surprised everyone present.",
        "questionZh": "他在会上说的____让在场所有人吃惊。",
        "options": [
          "That",
          "Which",
          "Whether",
          "What"
        ],
        "optionsZh": [
          "That",
          "Which",
          "是否",
          "所……的事"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “What”, because the clause needs a subject pronoun meaning the thing that he said. The strongest distractor, “That”, introduces a complete statement and cannot serve as the object of said inside the clause.",
        "explanationZh": "正确答案是“What”，因为从句需要意为“他所说的事”的主语代词。最强的干扰项“That”引导完整陈述，不能在从句中充当said的宾语。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q189",
        "question": "The young man ____ next to the window is our new monitor.",
        "questionZh": "____窗边的年轻人是我们的新班长。",
        "options": [
          "sitting",
          "sat",
          "to sit",
          "sits"
        ],
        "optionsZh": [
          "坐着",
          "坐了",
          "去坐",
          "坐（第三人称）"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “sitting”, because the present participle phrase describes the young man and is equivalent to who is sitting. The strongest distractor, “sat”, is a finite past verb that would create a second clause without a connector.",
        "explanationZh": "正确答案是“sitting”，因为现在分词短语修饰年轻人，相当于who is sitting。最强的干扰项“sat”是限定过去式动词，会构成没有连词的第二个分句。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q190",
        "question": "By the time we hurry to the station, the train ____.",
        "questionZh": "等我们匆匆赶到车站时，火车____。",
        "options": [
          "left",
          "will have left",
          "was leaving",
          "has left"
        ],
        "optionsZh": [
          "开走了",
          "将已经开走",
          "正开走",
          "已经开走（现在完成时）"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “will have left”, because by the time plus a present-time clause refers to a future deadline and needs the future perfect. The strongest distractor, “has left”, uses present perfect and does not show completion before a future arrival.",
        "explanationZh": "正确答案是“will have left”，因为by the time加现在时从句指向将来期限，需要将来完成时。最强的干扰项“has left”使用现在完成时，不能表达在将来到达之前完成。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q191",
        "question": "She spoke English so fluently as if she ____ in London all her life.",
        "questionZh": "她英语说得如此流利，仿佛她一辈子____在伦敦。",
        "options": [
          "was living",
          "lived",
          "had lived",
          "has lived"
        ],
        "optionsZh": [
          "正住",
          "住（一般过去时）",
          "住过",
          "住过（现在完成时）"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “had lived”, because as if describes an unreal past situation earlier than her speaking, requiring the past perfect. The strongest distractor, “lived”, is simple past and does not mark the life in London as prior to the past speaking.",
        "explanationZh": "正确答案是“had lived”，因为as if描述早于她说话的非真实过去情况，需要过去完成时。最强的干扰项“lived”是一般过去时，未能表明在伦敦生活早于说话这一过去时刻。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q192",
        "question": "No matter ____ hard the task is, we must finish it on time.",
        "questionZh": "____任务多么艰难，我们都必须按时完成。",
        "options": [
          "what",
          "however",
          "so",
          "how"
        ],
        "optionsZh": [
          "什么",
          "然而",
          "如此",
          "多么"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “how”, because no matter how + adjective + subject + verb is the concessive pattern. The strongest distractor, “however”, has a similar meaning but cannot be followed directly by an adjective in this no matter construction.",
        "explanationZh": "正确答案是“how”，因为no matter how加形容词加主谓是让步结构。最强的干扰项“however”含义相近，但在no matter结构中不能直接接形容词。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q193",
        "question": "The reason ____ he was absent was that he had missed the bus.",
        "questionZh": "他缺席的____是他错过了公交车。",
        "options": [
          "why",
          "which",
          "that",
          "because"
        ],
        "optionsZh": [
          "原因（关系副词）",
          "which",
          "that",
          "因为"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “why”, because the reason why is the standard relative pattern when the clause explains the reason. The strongest distractor, “because”, is a common error that repeats the causal meaning already carried by the reason.",
        "explanationZh": "正确答案是“why”，因为the reason why是解释原因时的标准关系结构。最强的干扰项“because”是常见错误，重复了the reason已包含的因果含义。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q194",
        "question": "____ the bad weather, the football match was postponed.",
        "questionZh": "____恶劣天气，足球比赛被推迟了。",
        "options": [
          "Because",
          "Because of",
          "Although",
          "As"
        ],
        "optionsZh": [
          "因为（连词）",
          "因为",
          "虽然",
          "由于（连词）"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Because of”, because it is a prepositional phrase followed by the noun phrase the bad weather. The strongest distractor, “As”, can express cause but as a conjunction it needs a full clause with a verb.",
        "explanationZh": "正确答案是“Because of”，因为它是介词短语，后接名词短语the bad weather。最强的干扰项“As”也可表原因，但作连词需要带动词的完整从句。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q195",
        "question": "Only after he read the letter ____ the truth.",
        "questionZh": "直到读完信之后，他____真相。",
        "options": [
          "he realized",
          "realized he",
          "did he realize",
          "he did realize"
        ],
        "optionsZh": [
          "他意识到",
          "意识到了他",
          "才意识到",
          "他确实意识到"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “did he realize”, because only after at the start of the sentence triggers inversion in the main clause. The strongest distractor, “he realized”, keeps normal word order and misses the required inversion.",
        "explanationZh": "正确答案是“did he realize”，因为only after置于句首时主句要倒装。最强的干扰项“he realized”保持正常语序，缺少所需倒装。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q196",
        "question": "The book is said ____ into more than thirty languages.",
        "questionZh": "据说这本书____成三十多种语言。",
        "options": [
          "to translate",
          "having translated",
          "to be translated",
          "to have been translated"
        ],
        "optionsZh": [
          "翻译",
          "翻译了",
          "被翻译（不定式一般式）",
          "已被翻译"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “to have been translated”, because the translation happened before the present report and the book receives the action, so the perfect passive infinitive is needed. The strongest distractor, “to be translated”, suggests a present or future event rather than an already completed translation.",
        "explanationZh": "正确答案是“to have been translated”，因为翻译发生在现在报道之前且书是动作承受者，需要完成式被动不定式。最强的干扰项“to be translated”暗示现在或将来事件，而非已完成的翻译。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q197",
        "question": "He is the only one of the students who ____ the answer.",
        "questionZh": "他是学生中唯一____答案的人。",
        "options": [
          "knows",
          "know",
          "knowing",
          "have known"
        ],
        "optionsZh": [
          "知道（单数）",
          "知道（复数）",
          "知道（分词）",
          "已经知道"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “knows”, because the relative clause refers to the only one, which is singular, not to the plural students. The strongest distractor, “know”, agrees with the nearby students instead of the singular antecedent the only one.",
        "explanationZh": "正确答案是“knows”，因为定语从句修饰单数的the only one，而非复数students。最强的干扰项“know”与靠近的students一致，而非单数先行词the only one。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q198",
        "question": "The new library, ____ will open next month, has a reading room for children.",
        "questionZh": "新图书馆____下月开放，设有儿童阅览室。",
        "options": [
          "that",
          "which",
          "what",
          "it"
        ],
        "optionsZh": [
          "关系代词that",
          "关系代词which",
          "关系代词what",
          "它"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “which”, because the clause between commas is a non-defining relative clause that needs which. The strongest distractor, “that”, is used in defining clauses and is not placed between commas in this way.",
        "explanationZh": "正确答案是“which”，因为逗号之间的从句是非限制性定语从句，需要which。最强的干扰项“that”用于限制性从句，不这样放在逗号之间。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q199",
        "question": "He hurried to the station, ____ that the train had already left.",
        "questionZh": "他匆匆赶到车站，____火车已经开走了。",
        "options": [
          "finding",
          "found",
          "only to find",
          "to find"
        ],
        "optionsZh": [
          "发现",
          "发现了",
          "却发现",
          "去发现"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “only to find”, because only + infinitive expresses an unexpected or disappointing result. The strongest distractor, “finding”, presents a routine accompanying action and loses the sense of disappointing surprise.",
        "explanationZh": "正确答案是“only to find”，因为only加不定式表达出乎意料或令人失望的结果。最强的干扰项“finding”表示伴随动作，失去了令人失望的意外感。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q200",
        "question": "____ she was tired, she continued working until midnight.",
        "questionZh": "____她很累，她还是继续工作到午夜。",
        "options": [
          "Despite",
          "Because of",
          "However",
          "Although"
        ],
        "optionsZh": [
          "尽管",
          "因为",
          "然而",
          "虽然"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Although”, because it introduces a full concessive clause with subject and verb. The strongest distractor, “Despite”, also signals concession but is a preposition that needs a noun phrase rather than a clause.",
        "explanationZh": "正确答案是“Although”，因为它引导带主语和动词的完整让步从句。最强的干扰项“Despite”也表示让步，但它是介词，需要名词短语而非从句。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-011",
    "title": "TOEIC Reading: Emails and Notices",
    "titleZh": "托业阅读：邮件与通知",
    "level": "university",
    "levelName": "大学",
    "duration": 45,
    "questions": [
      {
        "id": "mx5-q201",
        "question": "Email from Facilities Team: “The east lift will be out of service on Tuesday from 8 a.m. to noon while its doors are replaced. Please use the west lift or the stairs. We apologise for the inconvenience.” Why is the email sent?",
        "questionZh": "设施团队邮件：“东侧电梯周二上午八点至中午因更换电梯门停用。请使用西侧电梯或楼梯。给您带来不便，敬请谅解。”这封邮件为什么发出？",
        "options": [
          "To inform staff about a temporary lift closure.",
          "To announce that a new lift has been installed.",
          "To ask staff to avoid the west lift.",
          "To request repair quotes from staff."
        ],
        "optionsZh": [
          "通知员工电梯临时停用。",
          "宣布新电梯已经安装。",
          "要求员工不要使用西侧电梯。",
          "向员工征集维修报价。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “To inform staff about a temporary lift closure.”, because the east lift will be out of service for a few hours on Tuesday. The strongest distractor, “To announce that a new lift has been installed.”, confuses door replacement with a completely new lift, which the notice does not mention.",
        "explanationZh": "正确答案是“通知员工电梯临时停用”，因为东侧电梯周二将停用几小时。最强的干扰项“宣布新电梯已经安装”把更换电梯门误当成安装全新电梯，通知并未提到后者。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q202",
        "question": "Staff canteen notice: “From 1 May, hot meals will be served only between 12:00 and 14:00. Sandwiches, salad and drinks remain available all day. Cash payments will no longer be accepted after 30 June; please use your staff card.” What change happens after 30 June?",
        "questionZh": "员工食堂通知：“自5月1日起，热餐仅在12:00至14:00供应。三明治、沙拉和饮料全天供应。6月30日之后不再接受现金支付，请使用员工卡。”6月30日之后有什么变化？",
        "options": [
          "Hot meals will stop being served.",
          "Cash will not be accepted in the canteen.",
          "Sandwiches will be removed from the menu.",
          "The canteen will close at 14:00."
        ],
        "optionsZh": [
          "热餐将停止供应。",
          "食堂将不再接受现金。",
          "三明治将从菜单中取消。",
          "食堂将在14:00关门。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Cash will not be accepted in the canteen.”, because cash payments end after 30 June. The strongest distractor, “Hot meals will stop being served.”, confuses the 1 May change in hot-meal hours with the later payment change at the end of June.",
        "explanationZh": "正确答案是“食堂将不再接受现金”，因为6月30日之后停止现金支付。最强的干扰项“热餐将停止供应”把5月1日热餐供应时段的变化与六月底的支付方式变化混淆了。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q203",
        "question": "Memo to all sales staff: “The quarterly target has been raised from 120 to 140 units per person. Those who exceed the new target by at least ten per cent will receive a bonus. Training on the new pricing tool will be held on Friday.” What must staff do to receive a bonus?",
        "questionZh": "致全体销售人员的备忘录：“季度目标已从每人120件提高到140件。超过新目标至少百分之十的人将获得奖金。新定价工具培训将于周五举行。”员工怎样才能获得奖金？",
        "options": [
          "Sell exactly 140 units.",
          "Attend Friday’s training session.",
          "Sell at least 154 units.",
          "Reduce prices by ten per cent."
        ],
        "optionsZh": [
          "正好售出140件。",
          "参加周五的培训。",
          "售出至少154件。",
          "将价格降低百分之十。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Sell at least 154 units.”, because ten per cent above 140 units is 154. The strongest distractor, “Sell exactly 140 units.”, reaches the new target but not the extra ten per cent needed for the bonus.",
        "explanationZh": "正确答案是“售出至少154件”，因为140件再加百分之十是154件。最强的干扰项“正好售出140件”达到了新目标，但未达到获得奖金所需的额外百分之十。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q204",
        "question": "Notice: “The car park will be resurfaced from 2 to 6 June. During this period, staff with permits may park free of charge at the Riverside Centre, five minutes’ walk away. Show your permit at the barrier.” Where can permit holders park during the work?",
        "questionZh": "通知：“停车场将于6月2日至6日重新铺设路面。此期间持证员工可免费在步行五分钟的河畔中心停车。请在道闸处出示许可证。”施工期间持证者可以在哪里停车？",
        "options": [
          "In the staff car park",
          "At the town library",
          "At the hotel opposite",
          "At the Riverside Centre"
        ],
        "optionsZh": [
          "在员工停车场",
          "在镇图书馆",
          "在对面的酒店",
          "在河畔中心"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “At the Riverside Centre”, because permit holders are allowed to park there free during the resurfacing. The strongest distractor, “In the staff car park”, is exactly where the work is taking place and therefore unavailable.",
        "explanationZh": "正确答案是“在河畔中心”，因为重新铺设路面期间持证者可以在那里免费停车。最强的干扰项“在员工停车场”正是施工地点，因此无法使用。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q205",
        "question": "Email: “Dear Mr Chen, Thank you for your order of 12 June. The desk lamps are in stock, but the floor lamps are delayed until 30 June. We can send the desk lamps now at no extra delivery charge or hold the whole order until the floor lamps arrive. Please let us know which you prefer. Regards, Anna Lee, Customer Service.” What is Anna asking Mr Chen?",
        "questionZh": "邮件：“亲爱的陈先生，感谢您6月12日的订单。台灯有现货，但落地灯要推迟到6月30日。我们可以现在免额外运费寄出台灯，或者保留整份订单直到落地灯到货。请告知您更倾向哪种方式。客户服务部 Anna Lee 敬上。”Anna 在问陈先生什么？",
        "options": [
          "Whether to send part of the order now or wait for all items",
          "Whether he wants to cancel the desk lamps",
          "Whether he will pay an extra delivery charge",
          "Whether he wants a different lamp colour"
        ],
        "optionsZh": [
          "是现在先寄部分订单还是等全部商品到齐",
          "他是否想取消台灯",
          "他是否愿意支付额外运费",
          "他是否想要别的台灯颜色"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Whether to send part of the order now or wait for all items.”, because Anna offers two shipping options for the in-stock desk lamps versus waiting for the delayed floor lamps. The strongest distractor, “Whether he will pay an extra delivery charge.”, contradicts the email’s statement of no extra delivery charge.",
        "explanationZh": "正确答案是“是现在先寄部分订单还是等全部商品到齐”，因为Anna就现货台灯和延迟的落地灯提供两种发货选择。最强的干扰项“他是否愿意支付额外运费”与邮件中免额外运费的说明矛盾。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q206",
        "question": "Advertisement: “City Business Expo. Meet over 80 suppliers, attend free talks on online marketing, and enter a prize draw for a year’s office coffee supply. Entry is free for anyone who registers online before 15 September; tickets at the door cost £15.” What is the advantage of registering online before 15 September?",
        "questionZh": "广告：“城市商业博览会。与80多家供应商会面，参加在线营销免费讲座，并参与抽取一年办公室咖啡供应的抽奖。9月15日前在线注册者可免费入场；现场门票15英镑。”9月15日前在线注册有什么好处？",
        "options": [
          "A guaranteed win in the prize draw.",
          "Free entry instead of paying £15 at the door.",
          "A free year of office coffee.",
          "A private meeting with all 80 suppliers."
        ],
        "optionsZh": [
          "保证在抽奖中获胜。",
          "免费入场，无需在现场支付15英镑。",
          "一年免费办公室咖啡。",
          "与全部80家供应商私下会面。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Free entry instead of paying £15 at the door.”, because online registration before 15 September is free while door tickets cost £15. The strongest distractor, “A guaranteed win in the prize draw.”, turns the chance to enter a draw into a guaranteed prize.",
        "explanationZh": "正确答案是“免费入场，无需在现场支付15英镑”，因为9月15日前在线注册免费而现场票15英镑。最强的干扰项“保证在抽奖中获胜”把参与抽奖的机会变成保证获奖。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q207",
        "question": "Notice: “Bicycle storage. The old bike shed behind Building B will be removed on 20 July. New racks with space for 60 bicycles have been installed beside the north entrance. Cyclists should remove all bicycles and locks from the old shed before that date.” What should cyclists do before 20 July?",
        "questionZh": "通知：“自行车存放处。B楼后面的旧自行车棚将于7月20日拆除。北入口旁已安装可停放60辆自行车的新车架。骑车者应在此日期前将所有自行车和车锁移出旧车棚。”骑车者在7月20日前应做什么？",
        "options": [
          "Move their bicycles into Building B.",
          "Register for a new lock at reception.",
          "Take their bicycles and locks out of the old shed.",
          "Pay a fee for the new racks."
        ],
        "optionsZh": [
          "把自行车搬进B楼。",
          "在前台登记领取新车锁。",
          "把自行车和车锁移出旧车棚。",
          "为新车架付费。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Take their bicycles and locks out of the old shed.”, because the shed will be removed on 20 July and cyclists must clear their property before then. The strongest distractor, “Move their bicycles into Building B.”, misreads behind Building B, which only locates the old shed.",
        "explanationZh": "正确答案是“把自行车和车锁移出旧车棚”，因为车棚将于7月20日拆除，骑车者必须提前清走物品。最强的干扰项“把自行车搬进B楼”误读了behind Building B，它只是标明旧车棚的位置。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q208",
        "question": "Email: “Hi team, the client has moved our presentation from Monday morning to Wednesday afternoon. This gives us two extra days to finish the budget slides. I have booked Room 4 for Tuesday at 2 p.m. so we can rehearse. Please bring your laptop and any updated figures. Thanks, Priya.” Why does Priya book Room 4?",
        "questionZh": "邮件：“大家好，客户把我们的演示从周一上午改到了周三下午。这让我们多出两天完成预算幻灯片。我已预订4号会议室周二下午两点，以便我们排练。请带上笔记本电脑和最新数据。谢谢，Priya。”Priya 为什么预订4号会议室？",
        "options": [
          "For the client presentation on Wednesday.",
          "For a team lunch on Monday.",
          "For a budget meeting with the client.",
          "For a rehearsal on Tuesday afternoon."
        ],
        "optionsZh": [
          "供周三的客户演示使用。",
          "供周一的团队午餐使用。",
          "供与客户的预算会议使用。",
          "供周二下午排练使用。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “For a rehearsal on Tuesday afternoon.”, because she booked Room 4 for Tuesday at 2 p.m. so the team can rehearse. The strongest distractor, “For the client presentation on Wednesday.”, confuses the rehearsal time with the actual presentation scheduled for Wednesday afternoon elsewhere.",
        "explanationZh": "正确答案是“供周二下午排练使用”，因为她预订了周二下午两点的4号会议室以便团队排练。最强的干扰项“供周三的客户演示使用”把排练时间与安排在周三下午别处的正式演示混淆了。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q209",
        "question": "Instruction: “To reset your staff password, enter your old password, then choose a new one of at least ten characters containing both letters and numbers. You cannot reuse any of your last three passwords. A confirmation email will be sent to your work address.” Which new password would be accepted?",
        "questionZh": "说明：“重设员工密码时，先输入旧密码，再选择至少十个字符且同时包含字母和数字的新密码。不得重复使用最近三个密码中的任何一个。确认邮件将发送到您的工作邮箱。”哪个新密码会被接受？",
        "options": [
          "Harbour2024",
          "harbourlights",
          "20242024",
          "BlueSkyBlue"
        ],
        "optionsZh": [
          "Harbour2024",
          "harbourlights",
          "20242024",
          "BlueSkyBlue"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Harbour2024”, because it has at least ten characters and includes both letters and numbers. The strongest distractor, “20242024”, has ten characters but contains only numbers, so it fails the letter requirement.",
        "explanationZh": "正确答案是“Harbour2024”，因为它至少有十个字符且同时包含字母和数字。最强的干扰项“20242024”有十个字符但只含数字，不符合字母要求。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q210",
        "question": "Notice: “From next term, the fine for returning a book late will rise from 20p to 30p per day. Borrowers will receive a reminder email two days before a book is due. Lost books will still be charged at their replacement price.” What is unchanged?",
        "questionZh": "通知：“从下学期起，图书逾期归还罚款将从每天20便士提高到30便士。借阅者将在图书到期前两天收到提醒邮件。遗失图书仍按替换价格收费。”什么没有变化？",
        "options": [
          "The daily fine for late returns",
          "The charge for lost books",
          "The timing of reminder emails",
          "The price of new books in the shop"
        ],
        "optionsZh": [
          "逾期归还的每日罚款",
          "遗失图书的收费",
          "提醒邮件的发送时间",
          "商店中新书的价格"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “The charge for lost books”, because the notice says lost books will still be charged at their replacement price. The strongest distractor, “The daily fine for late returns.”, is the item that changes, rising from 20p to 30p.",
        "explanationZh": "正确答案是“遗失图书的收费”，因为通知说遗失图书仍按替换价格收费。最强的干扰项“逾期归还的每日罚款”正是发生变化的一项，从20便士涨到30便士。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q211",
        "question": "Email: “Dear Ms Ortiz, We have received your application for the part-time receptionist post. Due to the number of applicants, interviews will be held only for shortlisted candidates, who will be contacted by 12 May. If you have not heard from us by then, please assume your application was unsuccessful. Kind regards, HR Department.” What does the email tell Ms Ortiz?",
        "questionZh": "邮件：“亲爱的Ortiz女士，我们已收到您对兼职前台职位的申请。由于申请人数众多，只有入围候选人会获得面试，我们将在5月12日前联系他们。如果届时您未收到我们的消息，请视为申请未成功。人力资源部敬上。”这封邮件告诉Ortiz女士什么？",
        "options": [
          "She has already been invited to an interview.",
          "She must call HR before 12 May.",
          "She will be contacted by 12 May only if she is shortlisted.",
          "She has been offered the receptionist post."
        ],
        "optionsZh": [
          "她已经被邀请参加面试。",
          "她必须在5月12日前致电人力资源部。",
          "只有她入围，才会在5月12日前收到联系。",
          "她已经得到前台职位。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “She will be contacted by 12 May only if she is shortlisted.”, because the email says shortlisted candidates will be contacted by that date and silence means failure. The strongest distractor, “She has already been invited to an interview.”, assumes she is shortlisted, which the email does not say.",
        "explanationZh": "正确答案是“只有她入围，才会在5月12日前收到联系”，因为邮件说入围候选人将在该日期前获联系，未收到消息即失败。最强的干扰项“她已经被邀请参加面试”假定她已入围，而邮件并未这样说。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q212",
        "question": "Memo: “The photocopier on the third floor is being replaced. Until the new machine arrives, please use the copier in the mailroom on the ground floor. For print jobs over 100 pages, send them to the print shop two days in advance.” Where should staff make copies now?",
        "questionZh": "备忘录：“三楼的复印机正在更换。新机器到达之前，请使用一楼收发室的复印机。超过100页的打印任务请提前两天送到打印店。”员工现在应该在哪里复印？",
        "options": [
          "On the third floor",
          "At the print shop",
          "In the manager’s office",
          "In the mailroom on the ground floor"
        ],
        "optionsZh": [
          "在三楼",
          "在打印店",
          "在经理办公室",
          "在一楼收发室"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “In the mailroom on the ground floor”, because staff are told to use the ground-floor mailroom copier until the new machine arrives. The strongest distractor, “At the print shop”, is only for print jobs over 100 pages, not for ordinary copying.",
        "explanationZh": "正确答案是“在一楼收发室”，因为员工被告知在新机器到达前使用一楼收发室复印机。最强的干扰项“在打印店”只适用于超过100页的打印任务，不适用于一般复印。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q213",
        "question": "Notice: “Museum late openings. On the first Thursday of each month, the museum stays open until 9 p.m. Last entry is at 8:15 p.m. The café closes at 8:30 p.m. and the shop at 8:45 p.m.” What is the latest time a visitor can enter the museum?",
        "questionZh": "通知：“博物馆周四延时开放。每月第一个周四，博物馆开放至晚上九点。最晚入场时间为晚上八点十五分。咖啡厅八点三十分关门，商店八点四十五分关门。”参观者最晚几点可以进入博物馆？",
        "options": [
          "8:15 p.m.",
          "8:30 p.m.",
          "8:45 p.m.",
          "9:00 p.m."
        ],
        "optionsZh": [
          "晚上八点十五分",
          "晚上八点三十分",
          "晚上八点四十五分",
          "晚上九点"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “8:15 p.m.”, because the notice states that last entry is at 8:15 p.m. even though the museum stays open until 9 p.m. The strongest distractor, “9:00 p.m.”, is the closing time rather than the last admission time.",
        "explanationZh": "正确答案是“晚上八点十五分”，因为通知说明尽管博物馆开放到晚上九点，最晚入场时间是八点十五分。最强的干扰项“晚上九点”是闭馆时间而非最晚入场时间。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q214",
        "question": "Email: “Team, the supplier has confirmed that the 200 chairs will arrive on Thursday morning, one day later than planned. Could two volunteers help unload them between 9 and 11 a.m.? We still expect the hall to be ready for Saturday’s event. Thanks, Mark.” Why does Mark write?",
        "questionZh": "邮件：“团队各位，供应商已确认200把椅子将在周四上午送到，比计划晚一天。能有两位志愿者在上午九点到十一点帮忙卸货吗？我们仍预计大厅能赶上周六的活动。谢谢，Mark。”Mark 为什么写邮件？",
        "options": [
          "To cancel Saturday’s event.",
          "To ask for help unloading a delayed delivery.",
          "To complain that 200 chairs are missing.",
          "To announce that the hall has been redecorated."
        ],
        "optionsZh": [
          "取消周六的活动。",
          "请求帮忙卸载延迟送达的货物。",
          "抱怨200把椅子丢失。",
          "宣布大厅已重新装修。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “To ask for help unloading a delayed delivery.”, because he asks for two volunteers to unload the chairs arriving Thursday morning. The strongest distractor, “To cancel Saturday’s event.”, contradicts his statement that the hall should still be ready for Saturday.",
        "explanationZh": "正确答案是“请求帮忙卸载延迟送达的货物”，因为他请两名志愿者在周四上午卸椅子。最强的干扰项“取消周六的活动”与他所说大厅仍能赶上周六相矛盾。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q215",
        "question": "Employee handbook: “Overtime is paid at 1.5 times the normal hourly rate for weekday hours beyond 40 per week. Sunday work is paid at double the normal rate. Overtime must be approved by a manager in advance. Unapproved extra hours will not be paid.” What happens to extra hours worked without approval?",
        "questionZh": "员工手册：“每周工作日超过40小时的部分按正常时薪的1.5倍支付加班费。周日工作按正常时薪的两倍支付。加班必须事先经经理批准。未经批准的额外工时不予支付。”未经批准多出的工时怎么处理？",
        "options": [
          "They are paid at double the normal rate.",
          "They are added to the next week’s hours.",
          "They are not paid as overtime.",
          "They are paid at 1.5 times the normal rate."
        ],
        "optionsZh": [
          "按正常时薪两倍支付。",
          "计入下一周的工时。",
          "不作为加班支付报酬。",
          "按正常时薪1.5倍支付。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “They are not paid as overtime.”, because the handbook says unapproved extra hours will not be paid. The strongest distractor, “They are paid at 1.5 times the normal rate.”, applies only to approved weekday overtime beyond 40 hours.",
        "explanationZh": "正确答案是“不作为加班支付报酬”，因为手册说未经批准的额外工时不予支付。最强的干扰项“按正常时薪1.5倍支付”仅适用于经批准的工作日超过40小时的加班。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q216",
        "question": "Notice: “Room bookings for the conference. Rooms A and B can be joined to seat 120 people. Room C seats 40 and has a projector. Room D is small and has no windows. The main hall is reserved for the opening ceremony on Monday morning.” Which room seats about forty people and has a projector?",
        "questionZh": "通知：“会议房间预订。A、B两室可合并容纳120人。C室可容纳40人并配有投影仪。D室较小且没有窗户。主厅周一上午预留给开幕式。”哪个房间可容纳约四十人并配有投影仪？",
        "options": [
          "Room A",
          "Room B",
          "Room D",
          "Room C"
        ],
        "optionsZh": [
          "A室",
          "B室",
          "D室",
          "C室"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Room C”, because the notice says Room C seats 40 and has a projector. The strongest distractor, “Room A”, is mentioned only as part of the combined A and B space that seats 120, not as a forty-seat room with a projector.",
        "explanationZh": "正确答案是“C室”，因为通知说C室可容纳40人并配有投影仪。最强的干扰项“A室”只被提到可与B室合并容纳120人，并非带投影仪的四十人房间。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q217",
        "question": "Email: “Dear customer, your subscription to Home Chef magazine will renew automatically on 15 August at £36 for 12 issues. If you do not wish to renew, please cancel in your online account at least seven days before the renewal date. Cancelling by phone is not currently available.” How can a customer stop the automatic renewal?",
        "questionZh": "邮件：“亲爱的顾客，您对Home Chef杂志的订阅将于8月15日自动续订，12期36英镑。如不想续订，请在续订日期至少七天前在您的在线账户中取消。目前不支持电话取消。”顾客怎样才能停止自动续订？",
        "options": [
          "By cancelling online at least seven days before 15 August.",
          "By calling customer service before 15 August.",
          "By emailing the editor on 15 August.",
          "By returning the August issue."
        ],
        "optionsZh": [
          "在8月15日前至少七天在线取消。",
          "在8月15日前致电客服。",
          "在8月15日给编辑发邮件。",
          "退回八月刊。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “By cancelling online at least seven days before 15 August.”, because the email directs customers to cancel in their online account at least seven days before renewal. The strongest distractor, “By calling customer service before 15 August.”, is ruled out because phone cancellation is not available.",
        "explanationZh": "正确答案是“在8月15日前至少七天在线取消”，因为邮件要求顾客在续订前至少七天在在线账户中取消。最强的干扰项“在8月15日前致电客服”被目前不支持电话取消所排除。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q218",
        "question": "Memo: “Sales conference. This year’s conference will be held online on 18 November. Sessions run from 9 a.m. to 3 p.m. with a 45-minute lunch break. Staff should register through the intranet by 10 November. The link will be sent to registered participants the day before.” What should staff do by 10 November?",
        "questionZh": "备忘录：“销售会议。今年会议将于11月18日在线上举行。会议从上午九点持续到下午三点，午休45分钟。员工应在11月10日前通过内网注册。链接将在会议前一天发送给已注册的参与者。”员工应在11月10日前做什么？",
        "options": [
          "Travel to the conference venue.",
          "Register for the conference on the intranet.",
          "Submit their lunch orders.",
          "Send the session link to colleagues."
        ],
        "optionsZh": [
          "前往会议地点。",
          "在内网注册会议。",
          "提交午餐订单。",
          "把会议链接发给同事。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Register for the conference on the intranet.”, because staff should register through the intranet by 10 November. The strongest distractor, “Send the session link to colleagues.”, reverses roles: organisers send the link, not staff, and it is sent the day before.",
        "explanationZh": "正确答案是“在内网注册会议”，因为员工应在11月10日前通过内网注册。最强的干扰项“把会议链接发给同事”颠倒了角色：链接由组织者发送而非员工，并在会前一天发出。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q219",
        "question": "Notice: “Factory tour. Visitors must wear safety shoes and a high-visibility vest, both provided free at reception. Photography is not allowed in the production area. Groups of more than ten people must book at least a week in advance.” What is provided free to visitors?",
        "questionZh": "通知：“工厂参观。参观者必须穿安全鞋和高可视度背心，两者均在接待处免费提供。生产区域禁止拍照。十人以上的团体须至少提前一周预订。”向参观者免费提供什么？",
        "options": [
          "Photographs of the production area",
          "Refreshments after the tour",
          "Safety shoes and a high-visibility vest",
          "A guidebook for groups"
        ],
        "optionsZh": [
          "生产区域的照片",
          "参观后的茶点",
          "安全鞋和高可视度背心",
          "团体导览手册"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Safety shoes and a high-visibility vest”, because the notice says both are provided free at reception. The strongest distractor, “Photographs of the production area.”, twists the photography ban into an item supposedly provided, when photographs are not allowed there.",
        "explanationZh": "正确答案是“安全鞋和高可视度背心”，因为通知说两者均在接待处免费提供。最强的干扰项“生产区域的照片”把禁止拍照曲解为提供照片，而生产区域不允许拍照。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q220",
        "question": "Email: “Hi Alex, could you cover the front desk on Friday afternoon from 1 to 5? I have to attend a training session. The phone list and delivery schedule are in the top drawer. Thanks, Sam.” What does Sam ask Alex to do?",
        "questionZh": "邮件：“嗨 Alex，你周五下午一点到五点能顶一下前台吗？我得参加培训。电话名单和送货时间表在最上面抽屉里。谢谢，Sam。”Sam 请 Alex 做什么？",
        "options": [
          "Attend a training session.",
          "Prepare the delivery schedule.",
          "Move the phone list to the top drawer.",
          "Cover the front desk on Friday afternoon."
        ],
        "optionsZh": [
          "参加培训。",
          "准备送货时间表。",
          "把电话名单移到最上面抽屉。",
          "周五下午顶前台。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Cover the front desk on Friday afternoon.”, because Sam asks Alex to mind the front desk from 1 to 5 while Sam attends training. The strongest distractor, “Attend a training session.”, is Sam’s own task, not what Alex is being asked to do.",
        "explanationZh": "正确答案是“周五下午顶前台”，因为Sam请Alex在一点到五点照看前台，而Sam自己去参加培训。最强的干扰项“参加培训”是Sam自己的任务，而非请Alex做的事。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      }
    ]
  },
  {
    "id": "mx5-paper-012",
    "title": "TOEIC Grammar and Business Cloze",
    "titleZh": "托业语法与商务完形",
    "level": "university",
    "levelName": "大学",
    "duration": 40,
    "questions": [
      {
        "id": "mx5-q221",
        "question": "All employees are required to ____ their ID badges while on company premises.",
        "questionZh": "所有员工在公司场所内都必须____身份证件牌。",
        "options": [
          "wear",
          "wearing",
          "wore",
          "be worn"
        ],
        "optionsZh": [
          "佩戴",
          "佩戴（动名词）",
          "戴了",
          "被佩戴"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “wear”, because require someone to do takes the bare infinitive after to. The strongest distractor, “be worn”, uses a passive form, but the employees are the ones performing the action of wearing badges.",
        "explanationZh": "正确答案是“wear”，因为require someone to do在to后用动词原形。最强的干扰项“be worn”使用被动形式，但佩戴证件牌的动作是员工发出的。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q222",
        "question": "The shipment will be delayed ____ a shortage of packing materials.",
        "questionZh": "由于包装材料短缺，货物将____延迟。",
        "options": [
          "despite",
          "due to",
          "although",
          "owing"
        ],
        "optionsZh": [
          "尽管",
          "由于",
          "虽然",
          "欠着"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “due to”, because it is a prepositional phrase followed by the noun phrase a shortage of packing materials. The strongest distractor, “despite”, also takes a noun phrase but signals contrast, which reverses the cause of the delay.",
        "explanationZh": "正确答案是“due to”，因为它是介词短语，后接名词短语a shortage of packing materials。最强的干扰项“despite”也接名词短语，但表示转折，颠倒了延误的原因。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q223",
        "question": "Please ____ your expense claims to the accounting department by the end of the month.",
        "questionZh": "请在月底前将费用报销单____会计部门。",
        "options": [
          "admit",
          "commit",
          "submit",
          "permit"
        ],
        "optionsZh": [
          "承认",
          "承诺",
          "提交",
          "允许"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “submit”, because submit claims to a department means formally send them for processing. The strongest distractor, “commit”, looks similar and can mean pledge, but it does not collocate with expense claims in this administrative sense.",
        "explanationZh": "正确答案是“submit”，因为submit claims to a department意为正式送交部门处理。最强的干扰项“commit”形似且可表示承诺，但在此行政语境中不与expense claims搭配。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q224",
        "question": "The branch manager is responsible ____ opening the till each morning.",
        "questionZh": "分行经理负责每天早上____收银机。",
        "options": [
          "of",
          "to",
          "with",
          "for"
        ],
        "optionsZh": [
          "的",
          "向",
          "和",
          "负责"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “for”, because be responsible for plus a gerund means be in charge of doing that task. The strongest distractor, “to”, appears in be responsible to someone, which requires a person rather than opening the till.",
        "explanationZh": "正确答案是“for”，因为be responsible for加动名词意为负责做某事。最强的干扰项“to”出现在be responsible to someone中，后面需要接人而非opening the till。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q225",
        "question": "We regret to inform you that the position has already been ____.",
        "questionZh": "我们遗憾地通知您，该职位已经____。",
        "options": [
          "filled",
          "filling",
          "fill",
          "full"
        ],
        "optionsZh": [
          "填补；招满",
          "正在填补",
          "填补",
          "满的"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “filled”, because the present perfect passive has been filled describes the position as already taken. The strongest distractor, “full”, is an adjective close in meaning but cannot follow has been to express the passive action of filling a post.",
        "explanationZh": "正确答案是“filled”，因为现在完成时被动has been filled表示职位已被填补。最强的干扰项“full”是形容词，含义接近，但不能跟在has been后表达填补职位的被动动作。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q226",
        "question": "The new software allows staff ____ customer records securely from any office.",
        "questionZh": "新软件允许员工从任何办公室安全____客户记录。",
        "options": [
          "accessing",
          "to access",
          "access",
          "accessed"
        ],
        "optionsZh": [
          "正在访问",
          "访问",
          "访问（原形）",
          "被访问"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “to access”, because allow someone to do takes a to-infinitive with the person as object. The strongest distractor, “access”, omits the required to, which the allow someone structure does not permit.",
        "explanationZh": "正确答案是“to access”，因为allow someone to do在宾语人之后接带to的不定式。最强的干扰项“access”省略了必需的to，allow someone结构不允许这样省略。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q227",
        "question": "Ms Tanaka has been with the company ____ 2015.",
        "questionZh": "田中女士自2015年____一直在公司工作。",
        "options": [
          "for",
          "from",
          "since",
          "during"
        ],
        "optionsZh": [
          "长达",
          "从",
          "自……以来",
          "在……期间"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “since”, because 2015 is a starting point and the present perfect describes continuing service from that point. The strongest distractor, “for”, is used with a length of time such as for ten years, not a specific year.",
        "explanationZh": "正确答案是“since”，因为2015年是起始时间点，现在完成时描述从那时持续的服务。最强的干扰项“for”用于表示时长，如for ten years，而非具体年份。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q228",
        "question": "Invoices should be paid within 30 days of ____.",
        "questionZh": "发票应在____后三十天内付款。",
        "options": [
          "receive",
          "received",
          "receiving",
          "receipt"
        ],
        "optionsZh": [
          "收到（动词）",
          "收到了",
          "正在收到",
          "收到"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “receipt”, because the preposition of needs a noun and the fixed business phrase is within 30 days of receipt. The strongest distractor, “receiving”, is a gerund that could fit grammatically but is not the standard billing expression used in payment terms.",
        "explanationZh": "正确答案是“receipt”，因为介词of后需要名词，标准商务短语是within 30 days of receipt。最强的干扰项“receiving”是动名词，语法上可行，但并非付款条款所用的标准账单表达。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q229",
        "question": "The conference room is ____ for meetings of up to twenty people.",
        "questionZh": "这间会议室____最多二十人的会议。",
        "options": [
          "suitable",
          "suit",
          "suite",
          "suitably"
        ],
        "optionsZh": [
          "合适的",
          "套装；适合",
          "套房",
          "合适地"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “suitable”, because be suitable for needs an adjective between is and the preposition for. The strongest distractor, “suit”, sounds similar but is a noun or verb, not the adjective required after is.",
        "explanationZh": "正确答案是“suitable”，因为be suitable for在is和介词for之间需要形容词。最强的干扰项“suit”读音相近，但它是名词或动词，不是is后所需的形容词。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q230",
        "question": "If the buyer cancels the order, the deposit will not be ____.",
        "questionZh": "如果买方取消订单，定金将不予____。",
        "options": [
          "refund",
          "refunded",
          "refunding",
          "refunds"
        ],
        "optionsZh": [
          "退还（原形）",
          "退还",
          "正在退还",
          "退款（第三人称）"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “refunded”, because the passive future will not be needs a past participle, and the deposit receives the action. The strongest distractor, “refund”, is the base form and cannot complete the passive construction after be.",
        "explanationZh": "正确答案是“refunded”，因为被动将来时will not be需要过去分词，而定金是动作承受者。最强的干扰项“refund”是原形，不能补全be后的被动结构。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q231",
        "question": "Our prices are ____ than those of our main competitors.",
        "questionZh": "我们的价格比主要竞争对手的____。",
        "options": [
          "low",
          "lowest",
          "lower",
          "little"
        ],
        "optionsZh": [
          "低",
          "最低",
          "更低",
          "少"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “lower”, because the comparison word than requires the comparative form of the adjective. The strongest distractor, “low”, is the positive form and cannot be paired with than in this comparison.",
        "explanationZh": "正确答案是“lower”，因为比较词than需要形容词比较级。最强的干扰项“low”是原级，不能与than搭配构成比较。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q232",
        "question": "The marketing team is ____ a new advertising campaign for next spring.",
        "questionZh": "营销团队正在为明年春天____一项新广告活动。",
        "options": [
          "develop",
          "developed",
          "development",
          "developing"
        ],
        "optionsZh": [
          "开发（原形）",
          "开发了",
          "发展（名词）",
          "开发"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “developing”, because the present continuous is developing describes an ongoing project after is. The strongest distractor, “developed”, would make the sentence passive or completed, neither of which fits an activity planned for next spring.",
        "explanationZh": "正确答案是“developing”，因为现在进行时is developing描述正在进行中的项目。最强的干扰项“developed”会使句子变成被动或已完成，都不符合为明年春天筹备的活动。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q233",
        "question": "The factory has increased production ____ 15 per cent this year.",
        "questionZh": "该工厂今年____百分之十五提高了产量。",
        "options": [
          "by",
          "for",
          "to",
          "of"
        ],
        "optionsZh": [
          "以……幅度",
          "为了",
          "到",
          "的"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “by”, because increase by a percentage states the size of the change. The strongest distractor, “to”, marks the final level reached rather than the amount of increase, which would give a different meaning.",
        "explanationZh": "正确答案是“by”，因为increase by加百分比表示变化的幅度。最强的干扰项“to”标示达到的最终水平而非增长量，含义不同。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q234",
        "question": "Passengers are reminded that hand luggage must ____ in the overhead lockers.",
        "questionZh": "乘客们被提醒，手提行李必须____在头顶行李舱中。",
        "options": [
          "store",
          "be stored",
          "storing",
          "stores"
        ],
        "optionsZh": [
          "存放",
          "被存放",
          "正在存放",
          "存放（第三人称）"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “be stored”, because the luggage receives the action and must is followed by a passive bare infinitive. The strongest distractor, “store”, is active and would make the hand luggage perform the storing itself.",
        "explanationZh": "正确答案是“be stored”，因为行李是动作承受者，must后接被动原形。最强的干扰项“store”是主动形式，会使手提行李自己执行存放动作。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q235",
        "question": "We would be grateful if you ____ confirm your attendance by Friday.",
        "questionZh": "如果您能在周五前____确认出席，我们将不胜感激。",
        "options": [
          "can",
          "must",
          "could",
          "are"
        ],
        "optionsZh": [
          "能（现在时）",
          "必须",
          "能够（委婉请求）",
          "是"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “could”, because would be grateful if you could is the standard polite request formula. The strongest distractor, “can”, is close in meaning but less natural in this softened conditional request after would be grateful.",
        "explanationZh": "正确答案是“could”，因为would be grateful if you could是标准的礼貌请求句式。最强的干扰项“can”含义相近，但在would be grateful后的委婉条件请求中不够自然。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q236",
        "question": "The company is committed to ____ the highest standards of customer service.",
        "questionZh": "公司致力于____最高标准的客户服务。",
        "options": [
          "maintain",
          "maintained",
          "maintenance",
          "maintaining"
        ],
        "optionsZh": [
          "维持（原形）",
          "维持了",
          "维护（名词）",
          "维持"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “maintaining”, because be committed to takes a gerund, with to acting as a preposition. The strongest distractor, “maintain”, treats to as an infinitive marker, which is the common mistake with committed to.",
        "explanationZh": "正确答案是“maintaining”，因为be committed to后接动名词，to是介词。最强的干扰项“maintain”把to当作不定式标志，这是committed to的常见错误。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q237",
        "question": "All staff must complete the online safety course ____ the end of June.",
        "questionZh": "所有员工必须在六月底____完成在线安全课程。",
        "options": [
          "by",
          "until",
          "since",
          "for"
        ],
        "optionsZh": [
          "之前",
          "直到",
          "自从",
          "长达"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “by”, because it marks a deadline for completing the course, no later than the end of June. The strongest distractor, “until”, describes continuing an action up to a time rather than finishing it before a deadline.",
        "explanationZh": "正确答案是“by”，因为它标明完成课程的截止期限，不晚于六月底。最强的干扰项“until”描述动作持续到某时，而非在期限前完成。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q238",
        "question": "Sales rose sharply in July, ____ fell slightly in August.",
        "questionZh": "七月销售额大幅上升，____八月略有下降。",
        "options": [
          "after",
          "before",
          "while",
          "unless"
        ],
        "optionsZh": [
          "之后",
          "之后",
          "而",
          "除非"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “before”, because it links the earlier July rise to the later August fall in time order. The strongest distractor, “while”, suggests two changes happening at the same time, but the sentence gives consecutive months.",
        "explanationZh": "正确答案是“before”，因为它按时间顺序把七月先上升与八月后下降连接起来。最强的干扰项“while”暗示两个变化同时发生，但句子说的是连续的两个月。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q239",
        "question": "The manager asked the team to ____ the client’s complaint as soon as possible.",
        "questionZh": "经理要求团队尽快____客户的投诉。",
        "options": [
          "adopt",
          "adjust",
          "address",
          "admire"
        ],
        "optionsZh": [
          "采纳",
          "调整",
          "处理",
          "钦佩"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “address”, because address a complaint means deal with or respond to it seriously. The strongest distractor, “adopt”, shares the initial letters but means take up an idea or method, which does not fit a complaint.",
        "explanationZh": "正确答案是“address”，因为address a complaint意为认真处理或回应投诉。最强的干扰项“adopt”开头字母相同，但意为采纳观点或方法，不符合投诉语境。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q240",
        "question": "A valid passport is ____ for all international flights.",
        "questionZh": "所有国际航班都____有效护照。",
        "options": [
          "requested",
          "acquired",
          "inquired",
          "required"
        ],
        "optionsZh": [
          "被请求的",
          "获得的",
          "询问的",
          "必须的"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “required”, because require a document means need it as an official condition. The strongest distractor, “requested”, means asked for politely, which is weaker than an official requirement for boarding international flights.",
        "explanationZh": "正确答案是“required”，因为require a document意为作为正式条件需要某物。最强的干扰项“requested”意为礼貌地请求，弱于国际航班登机的正式要求。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-013",
    "title": "Zhongkao Reading and Cloze",
    "titleZh": "中考英语阅读与完形",
    "level": "junior",
    "levelName": "初中",
    "duration": 40,
    "questions": [
      {
        "id": "mx5-q241",
        "question": "Li Wei gets up at six every morning. Before school, he feeds his two rabbits and cleans their cage. He says the rabbits teach him to be responsible and patient. Why does Li Wei get up early?",
        "questionZh": "李伟每天早上六点起床。上学前，他给两只兔子喂食并清理笼子。他说兔子教会他负责和有耐心。李伟为什么早起？",
        "options": [
          "To look after his rabbits before school.",
          "To catch an early bus.",
          "To finish his homework.",
          "To water the garden."
        ],
        "optionsZh": [
          "上学前照顾他的兔子。",
          "赶早班车。",
          "完成作业。",
          "给花园浇水。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “To look after his rabbits before school.”, because he feeds them and cleans their cage before school. The strongest distractor, “To finish his homework.”, is not mentioned; the passage only describes caring for the rabbits.",
        "explanationZh": "正确答案是“上学前照顾他的兔子”，因为他在上学前喂兔子并清理笼子。最强的干扰项“完成作业”文中未提及，文章只描述了照顾兔子。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q242",
        "question": "Last Saturday, our class visited a farm. We picked strawberries, fed the goats and learned how rice grows. The farmer told us that every grain of rice takes months of work, so we should not waste food. What did the students learn?",
        "questionZh": "上周六我们班参观了一个农场。我们摘了草莓、喂了山羊，还了解了水稻如何生长。农民告诉我们，每一粒米都需要数月的劳作，所以我们不应浪费粮食。学生们学到了什么？",
        "options": [
          "Strawberries grow on tall trees.",
          "Rice takes a long time and hard work to grow.",
          "Goats do not eat grass.",
          "Farms are only for holidays."
        ],
        "optionsZh": [
          "草莓长在高大的树上。",
          "水稻需要很长时间和辛勤劳动才能长出。",
          "山羊不吃草。",
          "农场只是度假用的。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Rice takes a long time and hard work to grow.”, because the farmer says every grain of rice takes months of work. The strongest distractor, “Strawberries grow on tall trees.”, contradicts the fact that the students picked strawberries on a farm, where they grow low to the ground.",
        "explanationZh": "正确答案是“水稻需要很长时间和辛勤劳动才能长出”，因为农民说每一粒米都需要数月劳作。最强的干扰项“草莓长在高大的树上”与学生们在农场摘草莓的事实相矛盾，草莓长得很低。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q243",
        "question": "The school library has a “book doctor” corner. If a book has a torn page, students can bring it there and learn how to mend it with special tape. Last term, they repaired more than 200 books. What can students do at the book doctor corner?",
        "questionZh": "学校图书馆有一个“图书医生”角。如果书有撕破的书页，学生可以把它带到那里，学习用专用胶带修补。上学期他们修好了200多本书。学生可以在图书医生角做什么？",
        "options": [
          "Buy new books at a lower price.",
          "Write their own stories.",
          "Learn to repair damaged books.",
          "Borrow books for a longer time."
        ],
        "optionsZh": [
          "以更低价格买新书。",
          "写自己的故事。",
          "学习修补破损的书。",
          "借书更长时间。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Learn to repair damaged books.”, because students bring torn books there and learn to mend them. The strongest distractor, “Borrow books for a longer time.”, relates to libraries in general but is not described for this corner.",
        "explanationZh": "正确答案是“学习修补破损的书”，因为学生把撕破的书带去并学习修补。最强的干扰项“借书更长时间”与图书馆一般功能有关，但文中并未描述这个角提供该服务。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q244",
        "question": "My grandmother lives in a small village by a river. She grows vegetables in her garden and makes clothes for my cousins and me. Every New Year, we visit her and help her make dumplings. What does the writer’s grandmother do?",
        "questionZh": "我的祖母住在河边的一个小村庄。她在菜园里种菜，还给我和表兄弟姐妹做衣服。每年新年，我们去看望她，帮她包饺子。作者的祖母做什么？",
        "options": [
          "She sells clothes in the city.",
          "She works in a restaurant.",
          "She keeps fish in the river.",
          "She grows vegetables and makes clothes."
        ],
        "optionsZh": [
          "她在城里卖衣服。",
          "她在餐馆工作。",
          "她在河里养鱼。",
          "她种菜并做衣服。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “She grows vegetables and makes clothes.”, because the passage says she grows vegetables in her garden and makes clothes for the family. The strongest distractor, “She works in a restaurant.”, is never mentioned; the dumplings are made at home during New Year visits.",
        "explanationZh": "正确答案是“她种菜并做衣服”，因为文章说她在菜园种菜并为家人做衣服。最强的干扰项“她在餐馆工作”从未提及，饺子是新年拜访时在家包的。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q245",
        "question": "Tom’s family got a new puppy last month. At first, the puppy hid under the sofa whenever someone opened the door. Now it runs to greet everyone and waits by the door in the afternoon. How has the puppy changed?",
        "questionZh": "汤姆家上个月养了一只新小狗。起初，每当有人开门，小狗就躲在沙发下。现在它会跑过去迎接每个人，下午还会在门边等候。小狗发生了怎样的变化？",
        "options": [
          "It has become friendly and greets people.",
          "It still hides under the sofa all day.",
          "It has stopped waiting by the door.",
          "It has grown much bigger than before."
        ],
        "optionsZh": [
          "它变得友好，会迎接人。",
          "它仍然整天躲在沙发下。",
          "它不再在门边等候。",
          "它比以前大了许多。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “It has become friendly and greets people.”, because the puppy now runs to greet everyone instead of hiding. The strongest distractor, “It still hides under the sofa all day.”, describes its first behaviour, which the word now shows has changed.",
        "explanationZh": "正确答案是“它变得友好，会迎接人”，因为小狗现在会跑过去迎接每个人而不再躲藏。最强的干扰项“它仍然整天躲在沙发下”描述的是它最初的行为，而now表明已经改变。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q246",
        "question": "In our city, people must sort rubbish into four bins: recyclable paper, plastic and glass, kitchen waste, and other waste. Since the new rule started, the amount of rubbish sent to the landfill has dropped by a quarter. What happened after the rule started?",
        "questionZh": "在我们城市，人们必须把垃圾分到四个桶：可回收纸类、塑料和玻璃、厨余垃圾和其他垃圾。自新规实施以来，送往填埋场的垃圾量下降了四分之一。新规实施后发生了什么？",
        "options": [
          "People stopped producing kitchen waste.",
          "Less rubbish was sent to the landfill.",
          "The city built more landfills.",
          "More rubbish was thrown away each day."
        ],
        "optionsZh": [
          "人们不再产生厨余垃圾。",
          "送往填埋场的垃圾减少了。",
          "城市建了更多填埋场。",
          "每天扔掉的垃圾更多了。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Less rubbish was sent to the landfill.”, because the amount sent to the landfill dropped by a quarter. The strongest distractor, “More rubbish was thrown away each day.”, contradicts the drop described after the rule started.",
        "explanationZh": "正确答案是“送往填埋场的垃圾减少了”，因为送往填埋场的垃圾量下降了四分之一。最强的干扰项“每天扔掉的垃圾更多了”与新规实施后所述下降相矛盾。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q247",
        "question": "The instructions on the packet are very clear; even my little brother can follow them. What does “clear” mean here?",
        "questionZh": "包装上的说明非常clear；连我弟弟都能照着做。这里clear是什么意思？",
        "options": [
          "Bright in colour",
          "Free of dirt",
          "Easy to understand",
          "Open to the sky"
        ],
        "optionsZh": [
          "颜色鲜亮",
          "没有灰尘",
          "容易理解",
          "对天空敞开"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “Easy to understand”, because even the writer’s little brother can follow the instructions. The strongest distractor, “Free of dirt”, gives another common meaning of clear but does not explain why a young child could follow the steps.",
        "explanationZh": "正确答案是“容易理解”，因为连作者的弟弟都能照着说明做。最强的干扰项“没有灰尘”给出clear的另一常见含义，却不能解释为何小孩子能照做。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q248",
        "question": "Wang Fang wants to be a nurse when she grows up. She often reads books about health and helps the school doctor during first-aid practice. “I like helping people feel better,” she says. Why does Wang Fang want to be a nurse?",
        "questionZh": "王芳长大后想当护士。她常读健康方面的书，并在急救练习时帮助校医。“我喜欢帮助人们好起来，”她说。王芳为什么想当护士？",
        "options": [
          "She wants to work in a hospital far away.",
          "She dislikes reading books.",
          "Her parents told her to choose it.",
          "She enjoys helping people feel better."
        ],
        "optionsZh": [
          "她想去很远的医院工作。",
          "她不喜欢读书。",
          "她的父母让她选的。",
          "她喜欢帮助人们感觉好起来。"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “She enjoys helping people feel better.”, because she says exactly that she likes helping people feel better. The strongest distractor, “Her parents told her to choose it.”, invents a reason; the passage gives her own words as the motive.",
        "explanationZh": "正确答案是“她喜欢帮助人们感觉好起来”，因为她亲口说喜欢帮助人们好起来。最强的干扰项“她的父母让她选的”编造了原因；文章以她自己的话作为动机。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q249",
        "question": "The science club built a small garden on the roof of the school. They planted beans, tomatoes and sunflowers. The garden keeps the classroom cooler in summer and gives students a place to watch insects. What is one benefit of the roof garden?",
        "questionZh": "科学社在学校屋顶建了一个小花园。他们种了豆子、番茄和向日葵。花园让教室在夏天更凉爽，也给学生提供了观察昆虫的地方。屋顶花园的一项好处是什么？",
        "options": [
          "It makes the classroom cooler in summer.",
          "It takes the place of the school playground.",
          "It grows only flowers that cannot be eaten.",
          "It keeps insects away from the school."
        ],
        "optionsZh": [
          "它让教室在夏天更凉爽。",
          "它取代了学校操场。",
          "它只种不能吃的花。",
          "它让昆虫远离学校。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “It makes the classroom cooler in summer.”, because the passage says the garden keeps the classroom cooler in summer. The strongest distractor, “It keeps insects away from the school.”, reverses the text, which says the garden gives students a place to watch insects.",
        "explanationZh": "正确答案是“它让教室在夏天更凉爽”，因为文章说花园让教室在夏天更凉爽。最强的干扰项“它让昆虫远离学校”颠倒了文章：花园给学生提供了观察昆虫的地方。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q250",
        "question": "Yesterday it rained heavily on my way home. I forgot my umbrella, so I waited at the bus stop for twenty minutes. Kind Mrs Liu, who lives next door, saw me and shared her umbrella all the way to my building. How did the writer get home?",
        "questionZh": "昨天回家的路上下着大雨。我忘了带伞，所以在公交站等了二十分钟。住在隔壁的刘阿姨看见了我，一路和我共伞走到我家楼下。作者是怎样到家的？",
        "options": [
          "The writer ran home in the rain.",
          "Mrs Liu shared her umbrella with the writer.",
          "The bus driver gave the writer an umbrella.",
          "The writer waited until the rain stopped."
        ],
        "optionsZh": [
          "作者冒雨跑回家。",
          "刘阿姨和作者共伞。",
          "公交司机给了作者一把伞。",
          "作者等到雨停。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Mrs Liu shared her umbrella with the writer.”, because Mrs Liu saw the writer and shared her umbrella all the way to the building. The strongest distractor, “The writer waited until the rain stopped.”, is wrong because the writer only waited twenty minutes and then walked under Mrs Liu’s umbrella.",
        "explanationZh": "正确答案是“刘阿姨和作者共伞”，因为刘阿姨看见作者后一路共伞走到楼下。最强的干扰项“作者等到雨停”错误，因为作者只等了二十分钟，随后在刘阿姨伞下走回家。",
        "skill": "Reading",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q251",
        "question": "My sister enjoys ____ the piano after dinner.",
        "questionZh": "我姐姐喜欢晚饭后____钢琴。",
        "options": [
          "play",
          "plays",
          "playing",
          "played"
        ],
        "optionsZh": [
          "弹奏（原形）",
          "弹奏（第三人称）",
          "弹奏",
          "弹奏了"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “playing”, because enjoy is followed by a gerund, not by a bare verb or finite form. The strongest distractor, “play”, is the base form and cannot follow enjoy directly.",
        "explanationZh": "正确答案是“playing”，因为enjoy后接动名词，而非动词原形或限定形式。最强的干扰项“play”是原形，不能直接跟在enjoy后。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q252",
        "question": "There ____ a lot of books on the shelf in the reading room.",
        "questionZh": "阅览室的书架上____很多书。",
        "options": [
          "is",
          "has",
          "have",
          "are"
        ],
        "optionsZh": [
          "有（单数）",
          "有（第三人称）",
          "有（复数主语）",
          "有（复数）"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “are”, because there be agrees with the plural subject books. The strongest distractor, “is”, agrees with the singular-looking phrase a lot of instead of the plural noun books that follows it.",
        "explanationZh": "正确答案是“are”，因为there be与复数主语books一致。最强的干扰项“is”与单数形式的a lot of一致，而非其后复数名词books。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q253",
        "question": "Look! The boys ____ football on the playground.",
        "questionZh": "看！男孩们正在操场上____足球。",
        "options": [
          "are playing",
          "play",
          "played",
          "plays"
        ],
        "optionsZh": [
          "正在踢",
          "踢（一般现在时）",
          "踢了",
          "踢（第三人称）"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “are playing”, because Look! signals an action happening now and needs the present continuous. The strongest distractor, “play”, uses the simple present, which does not describe the action in progress at the moment of looking.",
        "explanationZh": "正确答案是“are playing”，因为Look!提示动作正在发生，需要现在进行时。最强的干扰项“play”用一般现在时，不能描述看到瞬间正在进行的动作。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q254",
        "question": "This is my new bike. I like ____ colour very much.",
        "questionZh": "这是我的新自行车。我非常喜欢____颜色。",
        "options": [
          "it",
          "its",
          "it's",
          "itself"
        ],
        "optionsZh": [
          "它",
          "它的",
          "它是",
          "它自己"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “its”, because the sentence needs a possessive determiner before the noun colour. The strongest distractor, “it’s”, sounds the same but is the contraction of it is and cannot modify a noun.",
        "explanationZh": "正确答案是“its”，因为句子在名词colour前需要物主限定词。最强的干扰项“it’s”读音相同，但它是it is的缩写，不能修饰名词。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q255",
        "question": "The supermarket is ____ from the post office.",
        "questionZh": "超市在邮局____。",
        "options": [
          "oppose",
          "opposition",
          "opposite",
          "opposed"
        ],
        "optionsZh": [
          "反对",
          "反对（名词）",
          "对面",
          "反对的"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “opposite”, because be opposite a place means face it across the street or square. The strongest distractor, “opposed”, looks similar but means disagreeing with a proposal, not located across from a building.",
        "explanationZh": "正确答案是“opposite”，因为be opposite from a place意为在街或广场对面。最强的干扰项“opposed”形似，但意为反对某事，而非位于建筑对面。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q256",
        "question": "Kate is ____ student in her class, and she always helps others.",
        "questionZh": "凯特是她班上____学生，她总是帮助别人。",
        "options": [
          "more helpful",
          "helpful",
          "most helpful",
          "the most helpful"
        ],
        "optionsZh": [
          "更乐于助人的",
          "乐于助人的",
          "最乐于助人的（缺the）",
          "最乐于助人的"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “the most helpful”, because the comparison covers the whole class and needs the superlative with the. The strongest distractor, “most helpful”, omits the article that a superlative describing a particular class requires.",
        "explanationZh": "正确答案是“the most helpful”，因为比较范围是全班，需要带the的最高级。最强的干扰项“most helpful”缺少修饰特定班级的最高级所需的冠词。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q257",
        "question": "My father usually ____ to work by bus, but today he is walking.",
        "questionZh": "我爸爸通常____公交车上班，但今天他步行。",
        "options": [
          "goes",
          "go",
          "going",
          "went"
        ],
        "optionsZh": [
          "去（第三人称单数）",
          "去（原形）",
          "正在去",
          "去了"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “goes”, because usually describes a habit and the subject my father is third-person singular. The strongest distractor, “go”, is the base form and misses the -es ending required by the singular subject.",
        "explanationZh": "正确答案是“goes”，因为usually描述习惯，主语my father是第三人称单数。最强的干扰项“go”是原形，缺少单数主语所需的-es词尾。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q258",
        "question": "We must ____ the classroom clean after the party.",
        "questionZh": "聚会后我们必须____教室干净。",
        "options": [
          "turn",
          "keep",
          "get",
          "take"
        ],
        "optionsZh": [
          "转动；变成",
          "保持",
          "得到",
          "拿"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “keep”, because keep a room clean means make sure it stays clean. The strongest distractor, “turn”, can be used with a colour or condition but is less natural than keep for maintaining cleanliness after an event.",
        "explanationZh": "正确答案是“keep”，因为keep a room clean意为确保房间保持干净。最强的干扰项“turn”可用于颜色或状态变化，但用于聚会后维持整洁不如keep自然。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q259",
        "question": "The little boy is afraid ____ dogs, so he never goes near them.",
        "questionZh": "小男孩害怕____狗，所以他从不靠近它们。",
        "options": [
          "for",
          "to",
          "of",
          "with"
        ],
        "optionsZh": [
          "为了",
          "向",
          "……的",
          "和"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “of”, because be afraid of is the fixed pattern followed by the thing that frightens someone. The strongest distractor, “for”, can appear in other adjective patterns about people but does not follow afraid in this sense.",
        "explanationZh": "正确答案是“of”，因为be afraid of是后接令人害怕之物的固定搭配。最强的干扰项“for”可用于其他关于人的形容词结构，但在此义下不跟afraid。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q260",
        "question": "If it ____ tomorrow, we will stay at home and watch a film.",
        "questionZh": "如果明天下雨，我们就待在家看电影。",
        "options": [
          "will rain",
          "rained",
          "is raining",
          "rains"
        ],
        "optionsZh": [
          "将下雨",
          "下了雨",
          "正在下雨",
          "下雨（一般现在时）"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “rains”, because a first conditional uses the present simple in the if-clause, not will. The strongest distractor, “will rain”, is a very common mistake in conditional clauses after if.",
        "explanationZh": "正确答案是“rains”，因为第一条件句在if从句用一般现在时而非will。最强的干扰项“will rain”是if条件从句中非常常见的错误。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-014",
    "title": "Zhongkao Grammar and Vocabulary",
    "titleZh": "中考语法与词汇",
    "level": "junior",
    "levelName": "初中",
    "duration": 35,
    "questions": [
      {
        "id": "mx5-q261",
        "question": "There is ____ orange juice in the fridge. Would you like some?",
        "questionZh": "冰箱里____橙汁。你想喝点吗？",
        "options": [
          "some",
          "any",
          "many",
          "a"
        ],
        "optionsZh": [
          "一些",
          "一些（疑问/否定）",
          "许多（可数）",
          "一个"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “some”, because the sentence is an affirmative offer and some is used with uncountable orange juice. The strongest distractor, “any”, is typical in questions and negatives rather than this affirmative statement.",
        "explanationZh": "正确答案是“some”，因为这是肯定陈述，some用于不可数名词orange juice。最强的干扰项“any”多用于疑问句和否定句，而非这个肯定句。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q262",
        "question": "This is ____ interesting story that I want to read it again.",
        "questionZh": "这是____有趣的故事，我想再读一遍。",
        "options": [
          "so an",
          "such an",
          "such a",
          "so"
        ],
        "optionsZh": [
          "如此（错误搭配）",
          "如此（后接元音音素）",
          "如此（后接辅音音素）",
          "如此（仅限形容词）"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “such an”, because such a/an is followed by an adjective plus a singular countable noun, and interesting begins with a vowel sound. The strongest distractor, “such a”, uses the wrong article before the vowel sound of interesting.",
        "explanationZh": "正确答案是“such an”，因为such a/an后接形容词加单数可数名词，而interesting以元音音素开头。最强的干扰项“such a”在interesting的元音前用错冠词。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q263",
        "question": "My mother asked me ____ my room before lunch.",
        "questionZh": "妈妈让我午饭前____房间。",
        "options": [
          "clean",
          "cleaning",
          "to clean",
          "cleaned"
        ],
        "optionsZh": [
          "打扫（原形）",
          "正在打扫",
          "打扫",
          "打扫了"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “to clean”, because ask someone to do a task takes a to-infinitive. The strongest distractor, “clean”, is the bare form used after make or let, not after ask.",
        "explanationZh": "正确答案是“to clean”，因为ask someone to do a task后接带to的不定式。最强的干扰项“clean”是make或let后用的原形，不用于ask后。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q264",
        "question": "The Great Wall is one of ____ in the world.",
        "questionZh": "长城是世界上最____之一。",
        "options": [
          "greatest wonder",
          "the greater wonders",
          "greatest wonders",
          "the greatest wonders"
        ],
        "optionsZh": [
          "最伟大的奇迹（单数）",
          "更大的奇迹",
          "最伟大的奇迹（缺the）",
          "最伟大的奇迹（复数）"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “the greatest wonders”, because one of the is followed by a superlative adjective and a plural noun. The strongest distractor, “greatest wonders”, keeps the plural but omits the definite article that the superlative requires.",
        "explanationZh": "正确答案是“the greatest wonders”，因为one of the后接最高级形容词和复数名词。最强的干扰项“greatest wonders”保留了复数，却省略了最高级所需的定冠词。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q265",
        "question": "He hurt ____ while playing basketball yesterday.",
        "questionZh": "他昨天打篮球时伤到了____。",
        "options": [
          "himself",
          "him",
          "his",
          "he"
        ],
        "optionsZh": [
          "他自己",
          "他（宾格）",
          "他的",
          "他（主格）"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “himself”, because the subject and the object refer to the same person, which calls for a reflexive pronoun. The strongest distractor, “him”, would suggest he hurt a different male person.",
        "explanationZh": "正确答案是“himself”，因为主语和宾语指同一个人，需要反身代词。最强的干扰项“him”会暗示他伤害了另一个男性。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q266",
        "question": "We have lived in this neighbourhood ____ ten years.",
        "questionZh": "我们在这个社区已经住了十年。",
        "options": [
          "since",
          "for",
          "from",
          "in"
        ],
        "optionsZh": [
          "自从",
          "长达",
          "从",
          "在……里"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “for”, because ten years is a length of time rather than a starting point. The strongest distractor, “since”, is used with a specific starting point such as since 2014.",
        "explanationZh": "正确答案是“for”，因为十年是一段时间而非起始点。最强的干扰项“since”与具体起始点连用，如since 2014。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q267",
        "question": "The girl ____ is wearing a red hat is my cousin.",
        "questionZh": "____戴红帽子的女孩是我表妹。",
        "options": [
          "which",
          "what",
          "who",
          "whose"
        ],
        "optionsZh": [
          "which（指物）",
          "what",
          "who（指人）",
          "whose（所属）"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “who”, because the relative clause describes a person, the girl, and who acts as its subject. The strongest distractor, “which”, refers to things, not people, in this kind of relative clause.",
        "explanationZh": "正确答案是“who”，因为定语从句描述的是人the girl，who在从句中作主语。最强的干扰项“which”在此类定语从句中指物而不指人。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q268",
        "question": "Don’t forget ____ off the lights when you leave the room.",
        "questionZh": "离开房间时别忘了____灯。",
        "options": [
          "turning",
          "turn",
          "turned",
          "to turn"
        ],
        "optionsZh": [
          "关过",
          "关（原形）",
          "关了",
          "去关"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “to turn”, because forget to do means fail to remember a task that still needs doing. The strongest distractor, “turning”, suggests forgetting a past action, which does not fit a reminder before leaving.",
        "explanationZh": "正确答案是“to turn”，因为forget to do意为忘记去做尚未做的任务。最强的干扰项“turning”暗示忘记已做过的动作，不符合离开前的提醒。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q269",
        "question": "The film was ____ boring that half the audience fell asleep.",
        "questionZh": "电影____无聊，一半观众都睡着了。",
        "options": [
          "so",
          "such",
          "very",
          "too"
        ],
        "optionsZh": [
          "如此",
          "如此（修饰名词）",
          "非常",
          "太"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “so”, because so boring that is the so plus adjective plus that result structure. The strongest distractor, “such”, has similar emphasis but must modify a noun phrase, as in such a boring film.",
        "explanationZh": "正确答案是“so”，因为so boring that是so加形容词加that的结果结构。最强的干扰项“such”强调含义相近，但必须修饰名词短语，如such a boring film。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q270",
        "question": "Look at the clouds. It ____ soon.",
        "questionZh": "看那些云。很快____雨。",
        "options": [
          "rains",
          "is going to rain",
          "was raining",
          "has rained"
        ],
        "optionsZh": [
          "下雨（一般现在时）",
          "要下雨",
          "当时正在下雨",
          "已经下雨"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “is going to rain”, because the visible clouds are evidence for a prediction about the near future. The strongest distractor, “rains”, uses the simple present, which does not express this prediction based on present evidence.",
        "explanationZh": "正确答案是“is going to rain”，因为可见的云是预测近期将来的依据。最强的干扰项“rains”用一般现在时，不能表达这种基于当前证据的预测。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q271",
        "question": "My father hasn’t finished his work ____.",
        "questionZh": "我爸爸____完成工作。",
        "options": [
          "already",
          "still",
          "yet",
          "ever"
        ],
        "optionsZh": [
          "已经",
          "仍然",
          "还（否定句末）",
          "曾经"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “yet”, because yet is used at the end of a negative present perfect sentence. The strongest distractor, “already”, is normally used in affirmative sentences rather than negatives.",
        "explanationZh": "正确答案是“yet”，因为yet用于否定现在完成句的句末。最强的干扰项“already”通常用于肯定句而非否定句。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q272",
        "question": "The dictionary on the desk belongs to ____.",
        "questionZh": "桌上的词典属于____。",
        "options": [
          "my",
          "mine",
          "I",
          "me"
        ],
        "optionsZh": [
          "我的（形容词性）",
          "我的（名词性）",
          "我（主格）",
          "我（宾格）"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “me”, because belong to takes an object pronoun after the preposition to. The strongest distractor, “mine”, is a possessive pronoun and cannot follow to as the person who owns the dictionary.",
        "explanationZh": "正确答案是“me”，因为belong to在介词to后接宾格代词。最强的干扰项“mine”是名词性物主代词，不能跟在to后表示词典的主人。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q273",
        "question": "We should protect wild animals ____ they are in danger.",
        "questionZh": "我们应该保护野生动物，____它们濒临危险。",
        "options": [
          "because",
          "so",
          "but",
          "though"
        ],
        "optionsZh": [
          "因为",
          "所以",
          "但是",
          "虽然"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “because”, because the clause gives the reason for protecting wild animals. The strongest distractor, “so”, introduces a result rather than a reason and would reverse the logic of the sentence.",
        "explanationZh": "正确答案是“because”，因为该从句给出保护野生动物的原因。最强的干扰项“so”引出结果而非原因，会颠倒句子逻辑。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q274",
        "question": "This pair of shoes ____ too small for me.",
        "questionZh": "这双鞋对我来说____太小了。",
        "options": [
          "are",
          "is",
          "were",
          "have"
        ],
        "optionsZh": [
          "是（复数）",
          "是（单数）",
          "曾是（复数）",
          "有"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “is”, because the subject is the singular quantity this pair, not the plural shoes. The strongest distractor, “are”, agrees with the nearby plural shoes instead of the real subject pair.",
        "explanationZh": "正确答案是“is”，因为主语是单数量词this pair，而非复数shoes。最强的干扰项“are”与靠近的复数shoes一致，而非真正的主语pair。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q275",
        "question": "Jim is good at ____ pictures of birds.",
        "questionZh": "吉姆擅长____鸟的画。",
        "options": [
          "draw",
          "draws",
          "drawing",
          "drew"
        ],
        "optionsZh": [
          "画（原形）",
          "画（第三人称）",
          "画",
          "画了"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “drawing”, because good at takes a gerund after the preposition at. The strongest distractor, “draw”, is the base form and cannot follow the preposition at.",
        "explanationZh": "正确答案是“drawing”，因为good at在介词at后接动名词。最强的干扰项“draw”是原形，不能跟在介词at后。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q276",
        "question": "The teacher told us that the earth ____ around the sun.",
        "questionZh": "老师告诉我们地球绕着太阳____。",
        "options": [
          "moved",
          "is moving",
          "will move",
          "moves"
        ],
        "optionsZh": [
          "运动了",
          "正在运动",
          "将运动",
          "运动"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “moves”, because a general scientific truth remains in the present simple even after a past reporting verb. The strongest distractor, “moved”, follows the past tense of told but wrongly turns a timeless fact into past time.",
        "explanationZh": "正确答案是“moves”，因为普遍科学真理即使在过去转述动词后仍用一般现在时。最强的干扰项“moved”跟随told的过去时，却错误地把永恒事实变成过去。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q277",
        "question": "Would you mind ____ the window? It’s a bit cold.",
        "questionZh": "你介意____窗户吗？有点冷。",
        "options": [
          "closing",
          "close",
          "to close",
          "closed"
        ],
        "optionsZh": [
          "关上",
          "关（原形）",
          "去关",
          "关了"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “closing”, because would you mind takes a gerund when asking someone to perform an action. The strongest distractor, “to close”, is an infinitive, which does not follow mind in this polite request.",
        "explanationZh": "正确答案是“closing”，因为would you mind在请人做事时后接动名词。最强的干扰项“to close”是不定式，在这个礼貌请求中不跟在mind后。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q278",
        "question": "The little girl is looking forward to ____ her birthday party.",
        "questionZh": "小女孩正期待着____她的生日派对。",
        "options": [
          "have",
          "having",
          "has",
          "had"
        ],
        "optionsZh": [
          "举办（原形）",
          "举办",
          "有（第三人称）",
          "举办过"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “having”, because the to in look forward to is a preposition followed by a gerund. The strongest distractor, “have”, treats to as an infinitive marker, which is a common error with this phrase.",
        "explanationZh": "正确答案是“having”，因为look forward to中的to是介词，后接动名词。最强的干扰项“have”把to当作不定式标志，这是该短语的常见错误。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q279",
        "question": "I have ____ finished reading this book. It was really exciting.",
        "questionZh": "我____读完这本书了。真的很精彩。",
        "options": [
          "yet",
          "ever",
          "already",
          "still"
        ],
        "optionsZh": [
          "还（否定/疑问）",
          "曾经",
          "已经",
          "仍然"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “already”, because already appears in affirmative present perfect sentences to show completion. The strongest distractor, “yet”, is normally used in negatives and questions rather than this positive statement.",
        "explanationZh": "正确答案是“already”，因为already用于肯定现在完成句表示完成。最强的干扰项“yet”通常用于否定句和疑问句，而非这个肯定句。",
        "skill": "Grammar",
        "difficulty": "Easy",
        "type": "cloze"
      },
      {
        "id": "mx5-q280",
        "question": "This is the ____ film I have ever seen.",
        "questionZh": "这是我看过____电影。",
        "options": [
          "more exciting",
          "exciting",
          "excited",
          "most exciting"
        ],
        "optionsZh": [
          "更令人激动的",
          "令人激动的",
          "感到激动的",
          "最令人激动的"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “most exciting”, because the present perfect have ever seen makes a superlative comparison across all films experienced. The strongest distractor, “excited”, describes how a person feels rather than the quality of the film that excites viewers.",
        "explanationZh": "正确答案是“most exciting”，因为现在完成时have ever seen构成对看过所有电影的最高级比较。最强的干扰项“excited”描述人的感受，而非电影使观众兴奋的性质。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      }
    ]
  },
  {
    "id": "mx5-paper-015",
    "title": "IELTS and TOEFL Integrated Practice",
    "titleZh": "雅思托福综合练习",
    "level": "university",
    "levelName": "大学",
    "duration": 55,
    "questions": [
      {
        "id": "mx5-q281",
        "question": "In the 19th century, many cities built covered markets so that traders could sell food regardless of rain or snow. The roofs also kept meat and vegetables cooler and reduced spoilage. When refrigeration and supermarkets arrived in the 20th century, some covered markets closed, but many were later protected as historic buildings and reused as food halls. Why were covered markets built?",
        "questionZh": "十九世纪，许多城市修建了带顶棚的市场，让商贩无论雨雪都能卖食品。屋顶还能让肉类和蔬菜更凉爽，减少腐坏。二十世纪冷藏和超市出现后，一些带顶市场关闭，但许多后来作为历史建筑受到保护，并被改造成美食大厅。为什么修建带顶市场？",
        "options": [
          "To let traders sell food in all weather and keep it fresher.",
          "To provide car parking for shoppers.",
          "To replace supermarkets in the 20th century.",
          "To display historic buildings."
        ],
        "optionsZh": [
          "让商贩在各种天气下都能卖食品并保持更新鲜。",
          "为购物者提供停车位。",
          "在二十世纪取代超市。",
          "展示历史建筑。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “To let traders sell food in all weather and keep it fresher.”, because the covered roofs allowed selling regardless of rain or snow and kept produce cooler. The strongest distractor, “To replace supermarkets in the 20th century.”, reverses history, since supermarkets later drew trade away from covered markets.",
        "explanationZh": "正确答案是“让商贩在各种天气下都能卖食品并保持更新鲜”，因为顶棚让商贩无论雨雪都能营业并让食物更凉爽。最强的干扰项“在二十世纪取代超市”颠倒了历史顺序，后来是超市抢走了带顶市场的生意。",
        "skill": "Reading",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q282",
        "question": "The human eye is most sensitive to green light, which may explain why night-vision equipment often shows images in green: the eye can distinguish more shades of green at low brightness than of red or blue. Why do night-vision devices often use green images?",
        "questionZh": "人眼对绿光最敏感，这可能解释了为什么夜视设备常以绿色显示图像：在低亮度下，眼睛能分辨的绿色深浅比红色或蓝色更多。为什么夜视设备常用绿色图像？",
        "options": [
          "Green light is the brightest colour in daylight.",
          "The eye distinguishes more green shades in dim light.",
          "Green equipment is cheaper to manufacture.",
          "Red and blue light cannot be seen at night."
        ],
        "optionsZh": [
          "绿光是白天最亮的颜色。",
          "眼睛在昏暗光线下能分辨更多绿色深浅。",
          "绿色设备制造成本更低。",
          "红光和蓝光在夜间完全看不见。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “The eye distinguishes more green shades in dim light.”, because the passage links green displays to the eye’s greater sensitivity to green at low brightness. The strongest distractor, “Red and blue light cannot be seen at night.”, is too extreme, since the passage only says the eye distinguishes fewer shades of them.",
        "explanationZh": "正确答案是“眼睛在昏暗光线下能分辨更多绿色深浅”，因为文章把绿色显示与人眼在低亮度下对绿色更敏感联系起来。最强的干扰项“红光和蓝光在夜间完全看不见”过于极端，文章只说眼睛能分辨的深浅较少。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q283",
        "question": "Urban heat islands occur when dark roofs, asphalt and lack of trees make a city several degrees warmer than surrounding countryside. Painting roofs white or planting trees can lower local temperatures by reflecting sunlight or releasing water vapour. How can cities reduce the urban heat island effect?",
        "questionZh": "当深色屋顶、沥青和树木缺乏使城市比周边乡村高出几度时，就形成了城市热岛。把屋顶刷白或种树可以通过反射阳光或释放水汽来降低局部温度。城市如何减轻热岛效应？",
        "options": [
          "By paving more streets with asphalt.",
          "By removing trees to let wind through.",
          "By using reflective roofs and planting trees.",
          "By building taller dark roofs."
        ],
        "optionsZh": [
          "用沥青铺设更多街道。",
          "砍掉树木让风通过。",
          "使用反光屋顶并种树。",
          "建造更高的深色屋顶。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “By using reflective roofs and planting trees.”, because painting roofs white and planting trees can lower local temperatures. The strongest distractor, “By removing trees to let wind through.”, sounds plausible but removing trees worsens the lack of shade and water vapour described as a cause.",
        "explanationZh": "正确答案是“使用反光屋顶并种树”，因为把屋顶刷白和种树能降低局部温度。最强的干扰项“砍掉树木让风通过”貌似有理，但砍树会加剧文中所述缺乏遮阴和水汽的成因。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q284",
        "question": "The archaeologists found the tomb largely intact, with pottery and bronze vessels still standing where they had been placed. What does “intact” mean?",
        "questionZh": "考古学家发现这座墓基本intact，陶器和青铜器仍立在当初放置的位置。intact是什么意思？",
        "options": [
          "Empty and abandoned",
          "Broken into pieces",
          "Recently rebuilt",
          "Complete and undamaged"
        ],
        "optionsZh": [
          "空荡且被遗弃",
          "碎成几块",
          "最近重建的",
          "完整且未受损"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Complete and undamaged”, because the vessels were still standing where they had been placed. The strongest distractor, “Recently rebuilt”, confuses preservation over time with modern reconstruction, which the passage does not describe.",
        "explanationZh": "正确答案是“完整且未受损”，因为器皿仍立在当初放置的位置。最强的干扰项“最近重建的”把长期保存误解为现代重建，文章并未描述重建。",
        "skill": "Vocabulary",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q285",
        "question": "Some plants release chemicals that stop nearby seeds from germinating. This phenomenon, called allelopathy, gives the plant more space and water, but farmers in some regions use the same chemicals as natural weedkillers. What is a benefit of allelopathy for farmers?",
        "questionZh": "一些植物释放化学物质，阻止附近种子发芽。这种现象称为化感作用，它给植物更多空间和水分，但一些地区的农民把同样的化学物质用作天然除草剂。化感作用对农民有什么好处？",
        "options": [
          "It can act as a natural weedkiller.",
          "It makes crops grow taller.",
          "It protects seeds from birds.",
          "It increases the number of weeds."
        ],
        "optionsZh": [
          "它可以充当天然除草剂。",
          "它让庄稼长得更高。",
          "它保护种子免受鸟类啄食。",
          "它增加杂草数量。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “It can act as a natural weedkiller.”, because the passage says farmers use the same chemicals as natural weedkillers. The strongest distractor, “It increases the number of weeds.”, is the opposite of the weed-suppressing chemicals described.",
        "explanationZh": "正确答案是“它可以充当天然除草剂”，因为文章说农民把同样的化学物质用作天然除草剂。最强的干扰项“它增加杂草数量”与文中抑制杂草的化学物质相反。",
        "skill": "Detail",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q286",
        "question": "A study of marathon runners found that those who started too quickly in the first 10 kilometres were more likely to slow down sharply after 30 kilometres. Experienced runners instead kept an even pace and finished with more consistent times. What did experienced runners do?",
        "questionZh": "一项针对马拉松跑者的研究发现，前10公里起跑过快的人更可能在30公里后大幅减速。有经验的跑者则保持均匀配速，以更稳定的成绩完赛。有经验的跑者做了什么？",
        "options": [
          "They started as fast as possible.",
          "They kept an even pace throughout the race.",
          "They stopped after 30 kilometres.",
          "They ran only 10 kilometres."
        ],
        "optionsZh": [
          "他们尽可能快地起跑。",
          "他们在整个比赛中保持均匀配速。",
          "他们在30公里后停下。",
          "他们只跑了10公里。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “They kept an even pace throughout the race.”, because the passage contrasts them with runners who started too quickly and slowed later. The strongest distractor, “They started as fast as possible.”, describes the inexperienced group that slowed sharply after 30 kilometres.",
        "explanationZh": "正确答案是“他们在整个比赛中保持均匀配速”，因为文章将他们与起跑过快、后程大幅减速的跑者形成对比。最强的干扰项“他们尽可能快地起跑”描述的是30公里后大幅减速的无经验组。",
        "skill": "Detail",
        "difficulty": "Easy",
        "type": "mcq"
      },
      {
        "id": "mx5-q287",
        "question": "The invention of the shipping container in the 1950s reduced the cost of loading cargo so much that goods could be made on one continent and sold cheaply on another. Ports that failed to build container terminals lost their trade to neighbouring cities. What happened to ports without container terminals?",
        "questionZh": "二十世纪五十年代航运集装箱的发明大幅降低了装货成本，使商品可以在一洲制造并在另一洲廉价出售。未能建造集装箱码头的港口把贸易输给了邻近城市。没有集装箱码头的港口发生了什么？",
        "options": [
          "They became cheaper for manufacturers.",
          "They attracted more passenger ships.",
          "They lost business to ports that adapted.",
          "They reduced the cost of loading cargo."
        ],
        "optionsZh": [
          "它们对制造商来说变得更便宜。",
          "它们吸引了更多客船。",
          "它们把生意输给了做出调整的港口。",
          "它们降低了装货成本。"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “They lost business to ports that adapted.”, because ports that failed to build container terminals lost trade to neighbouring cities. The strongest distractor, “They reduced the cost of loading cargo.”, describes the effect of containers in general, not what happened to the slow ports.",
        "explanationZh": "正确答案是“它们把生意输给了做出调整的港口”，因为未建集装箱码头的港口把贸易输给了邻近城市。最强的干扰项“它们降低了装货成本”描述的是集装箱的普遍效果，而非这些落后港口的遭遇。",
        "skill": "Inference",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q288",
        "question": "The committee reached a unanimous decision, so no one had to vote against the proposal. What does “unanimous” mean?",
        "questionZh": "委员会达成了unanimous决定，因此无人需要投票反对该提案。unanimous是什么意思？",
        "options": [
          "Divided evenly",
          "Made in secret",
          "Delayed for months",
          "Agreed by everyone"
        ],
        "optionsZh": [
          "势均力敌",
          "秘密作出",
          "拖延数月",
          "所有人一致同意"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “Agreed by everyone”, because no one needed to vote against the proposal. The strongest distractor, “Divided evenly”, suggests a split vote and contradicts the absence of opposition described.",
        "explanationZh": "正确答案是“所有人一致同意”，因为无人需要投反对票。最强的干扰项“势均力敌”暗示票数分裂，与所述无人反对相矛盾。",
        "skill": "Vocabulary",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q289",
        "question": "When wolves were reintroduced to Yellowstone in 1995, elk changed how they used the landscape, avoiding open valleys where they could be hunted. Trees and shrubs recovered along streams, which in turn helped beavers and birds. What chain of effects does the passage describe?",
        "questionZh": "1995年狼被重新引入黄石公园后，麋鹿改变了利用地形的方式，避开可能被猎杀的开放山谷。溪流边的树木和灌木恢复，进而帮助了海狸和鸟类。文章描述了怎样的连锁效应？",
        "options": [
          "Wolves changed elk behaviour, allowing trees and wildlife to recover.",
          "Wolves killed all the elk in the park.",
          "Elk planted trees along the streams.",
          "Beavers drove the wolves out of the park."
        ],
        "optionsZh": [
          "狼改变了麋鹿行为，使树木和野生动物得以恢复。",
          "狼杀死了公园里所有麋鹿。",
          "麋鹿在溪边种树。",
          "海狸把狼赶出了公园。"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “Wolves changed elk behaviour, allowing trees and wildlife to recover.”, because elk avoided open valleys, vegetation recovered, and beavers and birds benefited. The strongest distractor, “Beavers drove the wolves out of the park.”, reverses the cause-and-effect order, since beavers benefited after the vegetation recovered.",
        "explanationZh": "正确答案是“狼改变了麋鹿行为，使树木和野生动物得以恢复”，因为麋鹿避开开阔山谷，植被恢复，海狸和鸟类受益。最强的干扰项“海狸把狼赶出了公园”颠倒了因果顺序，海狸是在植被恢复后才受益的。",
        "skill": "Main Idea",
        "difficulty": "Medium",
        "type": "mcq"
      },
      {
        "id": "mx5-q290",
        "question": "Anonymous peer review asks experts to evaluate a study without knowing who wrote it. Supporters say it reduces bias, but critics note that authors may still recognise a rival’s work and reviewers cannot be questioned further about their reasons. What is one criticism of anonymous peer review?",
        "questionZh": "匿名同行评审请专家在不知道作者是谁的情况下评价研究。支持者说它能减少偏见，但批评者指出作者仍可能认出对手的工作，而且无法进一步追问评审者的理由。对匿名同行评审的一项批评是什么？",
        "options": [
          "It always reveals the authors’ names.",
          "Reviewers’ reasons cannot be explored through further discussion.",
          "Experts refuse to review studies.",
          "It makes bias worse in every case."
        ],
        "optionsZh": [
          "它总是泄露作者姓名。",
          "无法通过进一步讨论探究评审者的理由。",
          "专家拒绝评审研究。",
          "它在任何情况下都加剧偏见。"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Reviewers’ reasons cannot be explored through further discussion.”, because the passage says reviewers cannot be questioned further about their reasons. The strongest distractor, “It makes bias worse in every case.”, exaggerates the criticism, which concerns accountability rather than proving bias always increases.",
        "explanationZh": "正确答案是“无法通过进一步讨论探究评审者的理由”，因为文章说无法进一步追问评审者的理由。最强的干扰项“它在任何情况下都加剧偏见”夸大了批评，批评关注的是问责而非证明偏见总是增加。",
        "skill": "Inference",
        "difficulty": "Hard",
        "type": "mcq"
      },
      {
        "id": "mx5-q291",
        "question": "The research team attributed the drop in bird numbers ____ the loss of hedgerows.",
        "questionZh": "研究团队把鸟类数量下降____树篱的消失。",
        "options": [
          "for",
          "with",
          "to",
          "on"
        ],
        "optionsZh": [
          "为了",
          "和",
          "归因于",
          "在……上"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “to”, because attribute an effect to a cause is the fixed pattern meaning identify a cause. The strongest distractor, “for”, can follow other verbs about reasons but is not the preposition used with attribute in this sense.",
        "explanationZh": "正确答案是“to”，因为attribute an effect to a cause是表示确定原因的固定搭配。最强的干扰项“for”可用于其他表示原因的动词后，但不是attribute在此义下所用的介词。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q292",
        "question": "No other city in the region ____ so many miles of cycle lanes as Amsterdam.",
        "questionZh": "该地区没有其他城市____阿姆斯特丹这样长的自行车道。",
        "options": [
          "have",
          "is",
          "are",
          "has"
        ],
        "optionsZh": [
          "拥有（复数）",
          "是",
          "是（复数）",
          "拥有（单数）"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “has”, because the subject is the singular phrase no other city, despite the comparison with Amsterdam. The strongest distractor, “have”, is plural and would incorrectly agree with the miles of cycle lanes rather than the city.",
        "explanationZh": "正确答案是“has”，因为主语是单数短语no other city，尽管后面与阿姆斯特丹比较。最强的干扰项“have”是复数，会错误地与自行车道里程而非城市一致。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q293",
        "question": "The lecturer asked the students to hand in their essays ____ Friday noon.",
        "questionZh": "讲师要求学生____周五中午前交论文。",
        "options": [
          "by",
          "until",
          "since",
          "during"
        ],
        "optionsZh": [
          "在……之前",
          "直到",
          "自从",
          "在……期间"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “by”, because it marks the latest time for submitting the essays, no later than Friday noon. The strongest distractor, “until”, describes continuing an action up to a time rather than completing a submission before a deadline.",
        "explanationZh": "正确答案是“by”，因为它标明提交论文的最晚时间，不迟于周五中午。最强的干扰项“until”描述动作持续到某时，而非在截止时间前完成提交。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q294",
        "question": "____ the experiment was repeated five times, the result remained the same.",
        "questionZh": "____实验重复了五次，结果仍然相同。",
        "options": [
          "Even if",
          "Even though",
          "Despite",
          "In spite"
        ],
        "optionsZh": [
          "即使（假设）",
          "尽管（事实）",
          "尽管（介词）",
          "尽管（不完整）"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “Even though”, because the clause states a real fact, that the experiment was repeated five times, followed by an unexpected constant result. The strongest distractor, “Even if”, is hypothetical and would not treat the five repetitions as established fact.",
        "explanationZh": "正确答案是“Even though”，因为从句陈述真实事实即实验重复五次，后接出乎意料的恒定结果。最强的干扰项“Even if”表示假设，不会把五次重复当作既定事实。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q295",
        "question": "The painting, ____ had been kept in a private house for generations, was sold at auction.",
        "questionZh": "这幅画____在一个私人住宅里保存了几代，现已被拍卖。",
        "options": [
          "that",
          "what",
          "which",
          "whose"
        ],
        "optionsZh": [
          "关系代词that",
          "关系代词what",
          "关系代词which",
          "whose"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “which”, because the clause between commas is a non-defining relative clause describing the painting. The strongest distractor, “that”, is not used to introduce this kind of non-defining clause set off by commas.",
        "explanationZh": "正确答案是“which”，因为逗号之间的从句是描述这幅画的非限制性定语从句。最强的干扰项“that”不用于引导这种用逗号隔开的非限制性从句。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q296",
        "question": "If the city ____ more trees along the river, flooding would be less severe.",
        "questionZh": "如果这座城市在河边____更多树，洪水就不会那么严重。",
        "options": [
          "plants",
          "will plant",
          "has planted",
          "planted"
        ],
        "optionsZh": [
          "种（一般现在时）",
          "将种",
          "已经种",
          "种（过去式，虚拟）"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “planted”, because would be less severe marks a second conditional about an unreal present situation, which uses the past form in the if-clause. The strongest distractor, “plants”, uses the present tense, which belongs to a real first conditional with will, not would.",
        "explanationZh": "正确答案是“planted”，因为would be less severe表明这是关于非真实现在情况的第二条件句，if从句用过去式。最强的干扰项“plants”用现在时，属于与will搭配的真实第一条件句，而非would。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q297",
        "question": "The professor’s lecture was ____ to follow than the reading because it introduced very little new vocabulary.",
        "questionZh": "教授的讲座比阅读材料更____理解，因为生词很少。",
        "options": [
          "easier",
          "easy",
          "easiest",
          "more easy"
        ],
        "optionsZh": [
          "更容易",
          "容易",
          "最容易",
          "更容易（错误形式）"
        ],
        "correctAnswer": 0,
        "explanation": "The correct answer is “easier”, because the comparative word than requires the comparative form easier. The strongest distractor, “more easy”, adds more to a short adjective that already takes -er, a common double-comparative error.",
        "explanationZh": "正确答案是“easier”，因为比较词than需要比较级easier。最强的干扰项“more easy”在已用-er构成比较级的短形容词前加more，是常见的双重比较级错误。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q298",
        "question": "By 2030, the country ____ its old coal stations with wind farms.",
        "questionZh": "到2030年，该国将已经用风电场____旧燃煤电站。",
        "options": [
          "has replaced",
          "will have replaced",
          "was replacing",
          "replaced"
        ],
        "optionsZh": [
          "已经取代",
          "取代",
          "当时正在取代",
          "取代了"
        ],
        "correctAnswer": 1,
        "explanation": "The correct answer is “will have replaced”, because by plus a future year describes an action completed before that future deadline, requiring the future perfect. The strongest distractor, “has replaced”, uses present perfect and does not locate completion before 2030.",
        "explanationZh": "正确答案是“will have replaced”，因为by加将来年份描述在该将来期限前完成的动作，需要将来完成时。最强的干扰项“has replaced”用现在完成时，没有表明在2030年前完成。",
        "skill": "Grammar",
        "difficulty": "Hard",
        "type": "cloze"
      },
      {
        "id": "mx5-q299",
        "question": "It is widely believed that the earliest maps ____ as practical guides for sailors rather than works of art.",
        "questionZh": "人们普遍认为最早的地图是作为水手的实用指南而非艺术品____。",
        "options": [
          "made",
          "were making",
          "were made",
          "have made"
        ],
        "optionsZh": [
          "制作了",
          "正在制作",
          "被制作",
          "已经制作"
        ],
        "correctAnswer": 2,
        "explanation": "The correct answer is “were made”, because the maps receive the action and the belief concerns the past, so the past passive is needed. The strongest distractor, “made”, is active and would wrongly make the maps do the making.",
        "explanationZh": "正确答案是“were made”，因为地图是动作承受者，且该认识涉及过去，需要过去时被动语态。最强的干扰项“made”是主动形式，会错误地让地图成为制作者。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      },
      {
        "id": "mx5-q300",
        "question": "The more we learn about the deep ocean, the ____ we realise how much still remains unknown.",
        "questionZh": "我们对深海了解得越多，就____意识到还有多少未知。",
        "options": [
          "most",
          "much",
          "many",
          "more"
        ],
        "optionsZh": [
          "最",
          "很多",
          "许多",
          "更加"
        ],
        "correctAnswer": 3,
        "explanation": "The correct answer is “more”, because the more…the more correlative pattern uses comparatives in both clauses. The strongest distractor, “most”, is the superlative form and breaks the parallel comparative structure.",
        "explanationZh": "正确答案是“more”，因为the more…the more关联结构在两个分句都用比较级。最强的干扰项“most”是最高级，破坏了平行的比较结构。",
        "skill": "Grammar",
        "difficulty": "Medium",
        "type": "cloze"
      }
    ]
  }
];

export const MEGA_EXAMS_5_VERSION = '1.0.0';
