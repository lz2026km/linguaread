// Content workstream C (v7.1.52): 40 model essays covering the last uncovered
// writing prompts (mwp3-061 ... mwp3-100): TOEFL independent essays, business
// emails and reports, proposals, memos, reviews, blog posts, speeches, notices,
// leaflets, exam tasks, letters and a narrative. Every sample carries a
// bilingual prompt, a faithful paragraph-aligned Chinese translation, four
// rubric criteria and specific Chinese feedback.
import type { ModelEssay } from './mega-writing-samples';

export const megaWritingSamples5: ModelEssay[] = [
  {
    "id": "mws5-001",
    "promptId": "mwp3-061",
    "title": "TOEFL Independent Writing: Learning from mistakes",
    "prompt": "TOEFL Independent Writing task. Some people believe that people learn far more from their mistakes than from their successes. Do you agree or disagree with this statement? Write an essay of at least 320 words. State your opinion clearly, give two or three reasons, and support them with specific examples from school, work or daily life. Make sure each example clearly connects to your main argument.",
    "promptZh": "托福独立写作任务。有些人认为人们从错误中学到的远多于从成功中学到的。你是否同意这一说法？写一篇不少于320词的议论文。清楚表明观点，给出两到三条理由，并用来自学校、工作或日常生活的具体例子支持。确保每个例子都与主要论点清楚关联。",
    "type": "toefl-independent",
    "level": "B2",
    "topic": "learning from mistakes",
    "topicZh": "从错误中学习",
    "wordCount": 290,
    "essay": "Most people say that failure teaches more than success, but the claim is only convincing when we say what failure teaches. In my view, mistakes do teach more, because they interrupt habit, expose the limits of our understanding and force us to explain our reasoning. Success, by contrast, often rewards guesses we cannot reproduce.\n\nThe first reason is that an error makes thinking visible. When a plan works, we rarely know which part mattered. When it fails, we have to locate the faulty step: the information, the method or the execution. In my second year at university I failed a statistics midterm. Reviewing it with a tutor showed that I had memorised formulas but never checked whether the data met their assumptions. Earlier successes had hidden that gap; the failure named it. Since then I test my understanding by explaining each step aloud.\n\nA second reason concerns memory and motivation. A mistake carries a cost, whether lost time, money or trust, and the cost makes the lesson stick. A colleague of mine once sent a client proposal with the wrong prices and lost the account. He now checks every figure twice and asks a second person to review important documents. Nobody could have persuaded him to do that after a success.\n\nMistakes also teach humility and repair. After a failure, we often have to apologise, ask for help and rebuild trust, which are skills that no smooth success demands.\n\nThe statement needs one qualification, however. A mistake teaches nothing if it is repeated without reflection, and success teaches confidence and shows which habits deserve keeping.\n\nIn conclusion, I agree that mistakes usually teach more, provided we treat them as information to be examined rather than as embarrassments to be buried.",
    "essayZh": "大多数人都说，失败比成功更能教会人东西，但只有说清楚失败教会了什么，这一说法才有说服力。在我看来，错误确实教得更多，因为它们打断习惯、暴露我们理解的边界，并迫使我们解释自己的推理。相比之下，成功往往只是奖励了我们无法复现的猜测。\n\n第一个理由是，错误让思维变得可见。计划奏效时，我们很少知道哪一部分起了作用；计划失败时，我们不得不找出出错的那一步：是信息、方法，还是执行。大学二年级时，我统计学期中考试不及格。和导师一起复盘时我才发现，我背下了公式，却从不检查数据是否满足公式的前提假设。此前的成功掩盖了这个缺口，而失败把它点明了。从那以后，我通过把每一步讲出声来检验自己是否真的理解。\n\n第二个理由关乎记忆与动力。错误总带着代价，无论是浪费时间、金钱还是信任，而代价让教训留下痕迹。我的一位同事曾在给客户的方案里写错报价，结果失去了那个客户。他现在每个数字都核对两遍，重要文件还会请第二个人审阅。若只凭一次成功，谁也无法说服他这样做。\n\n错误还教会谦逊与修补。失败之后，我们往往要道歉、求助并重建信任，而这些技能是顺风顺水的成功所不要求的。\n\n不过，这一说法需要一点限定。如果不加反思地重复，错误什么也教不会；而成功也带来信心，并告诉我们哪些习惯值得保留。\n\n总之，我同意错误通常教得更多，前提是我们把它们当作可供检视的信息，而不是急于掩埋的尴尬。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "States a clear position, develops three distinct reasons and adds a qualification, so the prompt's comparison is fully addressed.",
        "commentZh": "立场明确，展开三条不同理由并补充限定，完整回应了题目的比较。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Reasons are signposted and each paragraph returns to the argument; the qualification before the conclusion is well placed.",
        "commentZh": "理由层次清楚，每段都回到论点；结论前的限定段安排得当。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Precise phrases such as 'interrupt habit' and 'hidden that gap'; a few expressions like 'makes the lesson stick' are slightly informal.",
        "commentZh": "使用了 interrupt habit、hidden that gap 等准确表达，但个别说法如 makes the lesson stick 略显口语。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Complex clauses are accurate and varied; one sentence with a semicolon could be split for clarity.",
        "commentZh": "复杂从句准确而多样；有一个带分号的长句可以拆开，更清楚。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章围绕“从错误中学习”展开，立场明确：同意，但附有条件。三个理由分别落在“错误让思维可见”“记忆与动力”“谦逊与修补”上，统计学期中考试的例子很具体，能说明背公式却不检查前提的问题。限定段承认“不经反思的错误教不会东西”，使论证不显片面。改进建议：第二段中间的分号句可以拆成两句；结尾可再点一次题目中的“far more”，明确回应程度上的比较。词数符合要求，结构完整。"
  },
  {
    "id": "mws5-002",
    "promptId": "mwp3-062",
    "title": "TOEFL Independent Writing: Technology making people less patient",
    "prompt": "TOEFL Independent Writing task. Some people argue that modern technology, from instant messaging to same-day delivery, has made people less patient and less willing to wait for anything. Do you agree or disagree? Write an essay of at least 340 words explaining your position. Use specific reasons and examples from areas such as travel, study or consumer life, and address one objection to your view.",
    "promptZh": "托福独立写作任务。有些人认为，从即时通讯到当日达配送，现代科技让人们变得更缺乏耐心，更不愿意等待任何事情。你是否同意？写一篇不少于340词的议论文解释你的立场。使用来自出行、学习或消费生活等领域的具体理由和例子，并回应一种对你观点的反对意见。",
    "type": "toefl-independent",
    "level": "C1",
    "topic": "technology making people less patient",
    "topicZh": "科技是否让人更缺乏耐心",
    "wordCount": 346,
    "essay": "It has become common to blame technology for short attention spans and a low tolerance for waiting. I partly agree: instant messaging and same-day delivery have raised our expectations of speed. But the claim that people have become less patient overall is too broad, because technology has removed many pointless waits and has also created new forms of patient attention.\n\nThe strongest case for the claim concerns expectations. Services that once involved a queue or a week now respond in seconds, and we adjust quickly. In travel, a delayed connection used to mean standing in line at a ticket desk; now a map recalculates the route instantly, and users grow irritated after ten seconds of loading. In consumer life, a three-day delivery that would once have seemed fast now feels slow. Technology did not create impatience, but it trains the assumption that every wait is a fault to be fixed.\n\nYet this is only half the picture. Much impatience is rational: if a reply can be instant, waiting three days is wasteful. Technology also supports patience. Podcasts and audiobooks let people stay with long arguments, online archives make slow research possible, and a queue app for concert tickets is fairer than camping overnight. A student who pauses a forty-minute lecture and rewatches the difficult part is practising patience that the same device makes possible.\n\nOne objection deserves attention. People complained about slow letters long before smartphones, so impatience may be human rather than technological. That is fair, and it weakens the strongest version of the claim. Still, the frequency of instant rewards shapes habit: if every wait is filled with a screen, we practise distraction rather than endurance. The habit, not the device, is the problem, and habits can be governed.\n\nIn conclusion, I agree only in a limited sense. Technology has made us less willing to wait in everyday services, but it has not made us less capable of patience, and it offers tools for deep attention as well. The sensible response is to choose deliberately when to demand speed and when to practise waiting.",
    "essayZh": "人们常把注意力短暂、忍受不了等待归咎于科技。我部分同意：即时通讯和当日达配送确实抬高了我们对速度的期待。但“人们整体上变得更没耐心”这一说法过于宽泛，因为科技既消除了许多毫无意义的等待，也创造了新的专注形式。\n\n支持该说法最有力的依据在于期待。过去需要排队或等上一周的服务，如今几秒钟就有回应，而我们也很快适应。出行时，过去错过一班车意味着去售票窗口排队；如今地图会立刻重新规划路线，可用户加载十秒钟就开始烦躁。在消费生活中，曾经算快的三天送达，现在却让人觉得慢。科技并没有制造不耐烦，但它训练出一种假设：任何等待都是需要修复的故障。\n\n然而这只是图景的一半。许多不耐烦是理性的：如果回复本可以即时到达，等三天就是浪费。科技同样支持耐心。播客与有声书让人能跟上长篇论证，在线档案让缓慢的研究成为可能，演唱会的排队应用也比彻夜露营更公平。一个暂停四十分钟讲座、重看难点的学生，正是在练习同一台设备所允许的耐心。\n\n有一种反对意见值得重视。早在智能手机之前，人们就抱怨信件太慢，因此不耐烦也许是人性而非科技。这说得有理，也削弱了最强的版本。不过，即时奖励的高频率会塑造习惯：如果每次等待都被屏幕填满，我们练的就是分心，而不是忍耐。问题在于习惯而非设备，而习惯是可以管理的。\n\n总之，我只在有限意义上同意。科技让我们在日常服务中更不愿意等待，却没有削弱我们保持耐心的能力，它也提供了专注的工具。明智的做法是有意识地选择：何时要求速度，何时练习等待。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A qualified position is stated and supported with travel, study and consumer examples; the objection is answered rather than ignored.",
        "commentZh": "立场有条件且明确，用出行、学习与消费的例子支撑，并正面回应了反对意见。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay moves neatly from the case for the claim to its limits, an objection and a conclusion; transitions are natural.",
        "commentZh": "从支持该说法的理由推进到其局限、反对意见与结论，过渡自然。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Collocations such as 'raise expectations', 'train the assumption' and 'practise endurance' are accurate and varied.",
        "commentZh": "raise expectations、train the assumption、practise endurance 等搭配准确且多样。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A wide range of structures with few errors; a couple of long sentences rely on semicolons and could be split.",
        "commentZh": "句式丰富，错误很少；少数长句依赖分号，可以拆分得更清楚。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章对“科技让人更没耐心”采取了有限同意，论证层次清楚：先承认即时服务抬高了期待，再指出科技也支持耐心，最后回应“不耐烦古已有之”的反对意见并指出习惯可以被管理。出行与消费例子贴切，学习场景略少，可以在第三段补一句关于在线课程的例子。语言上搭配自然，个别长句分号较多，建议拆句。结尾回扣题目，是一篇成熟的范文。"
  },
  {
    "id": "mws5-003",
    "promptId": "mwp3-063",
    "title": "TOEFL Independent Writing: A teacher's influence on a student's future",
    "prompt": "TOEFL Independent Writing task. Some people say that a teacher can influence a young person's future more strongly than parents or friends can. Do you agree or disagree? Write an essay of at least 320 words. Give clear reasons for your opinion and use one or two detailed examples. Be specific about what the teacher did and how it affected the student's choices.",
    "promptZh": "托福独立写作任务。有些人说教师对学生未来的影响可以比父母或朋友更强。你是否同意？写一篇不少于320词的议论文。清楚说明你持此观点的理由，并使用一两个详细的例子。要具体说明这位老师做了什么，以及它如何影响学生的选择。",
    "type": "toefl-independent",
    "level": "B2",
    "topic": "a teacher's influence on a student's future",
    "topicZh": "教师对学生未来的影响",
    "wordCount": 322,
    "essay": "Some people argue that a teacher can shape a young person's future more strongly than parents or friends can. I disagree with the claim as a general statement, although I would defend a narrower version of it: a teacher can be decisive at particular moments, especially in the last years of school, when a student is choosing what to become.\n\nThe strongest case for teachers comes from moments when expertise meets a student's uncertainty. In my final year of secondary school, my chemistry teacher, Ms Tan, noticed that I stayed after class to repair a broken balance. She lent me a lab key for two hours a week, gave me a small electricity project, and later wrote a detailed reference for my university application. Each action was small, but together they told me that I was capable of science. My parents encouraged me, yet they could not judge the work; she could. That is a kind of influence that neither parents nor friends easily provide.\n\nIn most respects, however, parents remain more influential. They shape language, values and habits in the first years, and they keep influencing choices about money, health and risk long after a teacher has moved to another class. A friend can change how someone feels about a subject today, but the effect is often temporary. Teachers see students for a year or two; parents see them for decades.\n\nFriends matter differently again. They shape daily behaviour, what seems interesting or embarrassing, and a friend's opinion can open or close an interest quickly. But friendships in this period are usually less stable than family relationships, which makes their influence powerful yet short-lived.\n\nIn conclusion, teachers deserve more credit than the statement's opponents allow, but saying they matter more than parents or friends overstates the case. A good teacher can change a student's direction at a decisive moment; parents and long-term relationships shape the person who arrives at that moment.",
    "essayZh": "有些人认为，教师对年轻人未来的塑造可以比父母或朋友更强。作为一般性论断，我不同意这一说法，但我愿意为它的一个较窄版本辩护：教师可以在特定时刻起决定作用，尤其是在中学最后几年，学生正在选择未来要做什么的时候。\n\n支持教师的最有力论据，来自专业能力与学生的迷茫相遇的那些时刻。中学最后一年，我的化学老师陈老师注意到我放学后留下来修理一台坏掉的天平。她每周借给我两小时实验室钥匙，给了我一个小型电路项目，后来还为我的大学申请写了一份详细的推荐信。每个举动都不大，但合在一起，它们告诉我：我在理科上是有能力的。我的父母也鼓励我，却无法判断这些工作；而她可以。这是父母或朋友都不容易提供的一种影响。\n\n然而在大多数方面，父母的影响仍然更大。他们在最初的岁月里塑造语言、价值观和习惯，并在老师已经去教别的班级之后，继续影响着关于金钱、健康和风险的选择。朋友能改变一个人今天对某门学科的感受，但这种效果往往是暂时的。老师认识学生一两年，父母却看着他们几十年。\n\n朋友的影响又不同。他们塑造日常行为，什么显得有趣、什么让人难堪，朋友的一句话也能迅速打开或关闭一种兴趣。但这一时期的友谊通常不如家庭关系稳定，因此其影响虽强，却往往短暂。\n\n总之，教师值得比反对者所承认的更多的肯定，但说他们比父母或朋友更重要，则夸大了事实。好老师能在决定性的时刻改变学生的方向；而父母与长期的关系，塑造了走到那个时刻的人。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "A clear qualified position is argued with a detailed personal example specifying what the teacher did and how it mattered.",
        "commentZh": "立场明确且有条件，详细例子具体说明了老师的行动及其影响。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay compares teachers, parents and friends in a purposeful order and returns to the qualified claim at the end.",
        "commentZh": "按有意义的顺序比较教师、父母和朋友，结尾回到有条件的立场。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Natural phrases such as 'narrower version', 'at a decisive moment' and 'open or close an interest'; a few general words recur.",
        "commentZh": "narrower version、at a decisive moment、open or close an interest 等表达自然，但个别泛词重复出现。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Accurate complex sentences with clauses used for contrast and concession; a minor comma issue in the chemistry example.",
        "commentZh": "复杂句准确，用从句表达对比与让步；化学例子处有一处逗号小问题。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章没有简单站队，而是区分了“一般意义上”和“特定时刻”，这种限定让论证更有说服力。陈老师借实验室钥匙、给电路项目、写推荐信三个动作具体可感，也解释了为什么父母“无法判断这些工作”。父母与朋友两段对比平衡。改进建议：第三段与第四段略短，可各补一个具体场景；个别泛词如 important 可以替换为更精确的形容词。词数达标，整体成熟。"
  },
  {
    "id": "mws5-004",
    "promptId": "mwp3-064",
    "title": "Business Email: Rescheduling a supplier delivery",
    "prompt": "You manage a bakery in Genoa. Your flour supplier is due to deliver on Thursday, but a large catering order means you need the flour by Tuesday morning. Write a professional email to the supplier. In the email: explain the situation, request an earlier delivery or a partial emergency delivery, and confirm any extra cost you are willing to pay. Write at least 160 words. Begin with \"Dear Ms Conti,\" and sign off as \"Marco Bianchi\".",
    "promptZh": "你在热那亚经营一家面包店。面粉供应商原定周四送货，但一笔大型餐饮订单意味着你需要在周二早上前拿到面粉。请给供应商写一封专业邮件。邮件中需要：说明情况，请求提前送货或部分紧急送货，并确认你愿意承担的任何额外费用。不少于160词。以“Dear Ms Conti,”开头，署名“Marco Bianchi”。",
    "type": "business-email",
    "level": "B2",
    "topic": "rescheduling a supplier delivery",
    "topicZh": "调整供应商交货时间",
    "wordCount": 267,
    "essay": "Dear Ms Conti,\n\nI am writing on behalf of Bianchi Bakery in Genoa. We placed our usual weekly order with you last Friday, and it is currently scheduled for delivery on Thursday morning. The order number is GB-2041, in case that helps you check it. However, we have just secured a catering order for three hundred guests on Wednesday evening, which means we need the flour a day and a half earlier than planned.\n\nCould you bring the delivery forward to Monday evening or, at the latest, Tuesday before seven in the morning? If the whole order cannot be moved that early, I would be grateful for a partial emergency delivery of about eighty kilograms of white bread flour, with the remainder arriving on Thursday as planned.\n\nWe are willing to pay an express surcharge of up to sixty euros to cover the additional transport cost, and we can accept the flour in larger bags if that makes the delivery easier. If only part of the order can come early, please send what you have and tell me the shortfall, so I can plan the catering menu. Our head baker, Sofia, will be at the bakery from five in the morning and can be reached on 010 555 0142 if your driver needs directions or a delivery window.\n\nCould you confirm by Monday noon whether either arrangement is possible? Thank you for your help; this catering order matters a great deal to us, and we would much rather keep working with you than look for another supplier at short notice.\n\nKind regards,\nMarco Bianchi\nOwner, Bianchi Bakery",
    "essayZh": "尊敬的孔蒂女士：\n\n我代表热那亚的比安基面包店写信给您。我们上周五向您下了惯常的每周订单，目前安排在周四上午送达。订单号是 GB-2041，方便您核对。然而，我们刚接到一笔周三晚宴、三百位客人的餐饮订单，这意味着我们需要比原计划提前一天半拿到面粉。\n\n能否把送货提前到周一晚上，或者最迟在周二早上七点前送达？如果整批订单无法提前，我将非常感谢您先紧急送大约八十公斤白面包粉，其余部分仍按计划在周四到达。\n\n我们愿意支付最多六十欧元的加急附加费，以覆盖额外的运输成本；如果大包装更方便送货，我们也可以接受。如果只能提前送一部分，请把现有的先送来，并告知缺口，我好安排餐饮菜单。我们的首席面包师索菲亚从早上五点起就在店里，若司机需要路线指引或送货时间窗口，可拨打 010 555 0142 联系她。\n\n能否请您在周一中午前确认上述任一安排是否可行？感谢您的帮助；这笔餐饮订单对我们非常重要，我们更愿意继续与您合作，而不是临时另找供应商。\n\n顺祝商祺，\n马尔科·比安基\n比安基面包店店主",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Covers every instruction: the situation, an earlier or partial delivery, the surcharge, the contact and a confirmation deadline.",
        "commentZh": "覆盖了全部要求：情况说明、提前或部分送货、附加费、联系方式和确认期限。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The email moves from explanation to request to terms to deadline; each paragraph has one clear purpose.",
        "commentZh": "邮件从说明到请求、条件再到截止时间，每段目的清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Professional phrasing such as 'at short notice' and 'express surcharge'; 'a day and a half earlier' is clear.",
        "commentZh": "at short notice、express surcharge 等措辞专业；a day and a half earlier 表达清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Polite modals and conditionals are controlled; no errors that affect meaning.",
        "commentZh": "礼貌情态动词与条件句运用自如，没有影响理解的错误。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "邮件格式完整，称呼与署名符合要求，语气礼貌而务实。第一段把背景、原因和需求讲清楚；第二段给出两个可选方案，显示了对供应商难处的体谅；第三段明确加急费上限和联系人，可执行性强。改进建议：可以补充一句说明面粉的具体品种与数量，便于对方核实库存；结尾的确认期限建议写明日期而非只说周一中午。整体是一封得体的商务邮件。"
  },
  {
    "id": "mws5-005",
    "promptId": "mwp3-065",
    "title": "Business Email: Apologising for a late website launch",
    "prompt": "You work for a small design studio in Prague. A client's website launch has been delayed by one week after a key developer fell ill. Write a professional email to the client. In the email: apologise sincerely, explain the cause briefly without making excuses, offer a revised launch plan, and propose a small gesture such as free training. Write at least 170 words. Begin with \"Dear Ms Novak,\" and sign off as \"Petra Svobodova\".",
    "promptZh": "你在布拉格一家小型设计工作室工作。由于一名关键开发人员生病，客户的网站上线推迟了一周。请给客户写一封专业邮件。邮件中需要：真诚道歉，简要说明原因而不找借口，提出修订后的上线计划，并提出一项小补偿（如免费培训）。不少于170词。以“Dear Ms Novak,”开头，署名“Petra Svobodova”。",
    "type": "business-email",
    "level": "B2",
    "topic": "apologising for a late website launch",
    "topicZh": "为网站上线延迟道歉",
    "wordCount": 261,
    "essay": "Dear Ms Novak,\n\nI am writing to apologise for the delay to your website launch, which will now go live on 14 March instead of 7 March. The delay is our responsibility, and I am sorry for the uncertainty it has caused your team.\n\nThe cause was that our lead developer, Tomas, fell ill with pneumonia and was away for eight days. We chose not to hand his work to someone unfamiliar with your booking system, because that would have risked errors in the payment process. I would rather explain this honestly than offer excuses: we should have had a second developer briefed on the project, and we did not. Since then, two colleagues have reviewed the remaining code, and I am confident in the schedule below.\n\nHere is the revised plan. Final content review will be completed by 9 March. Booking and payment pages will be tested on 10 and 11 March. A soft launch for your staff will take place on 12 March, and the public launch on 14 March. I will send you a short update every second day until then.\n\nAs a small gesture, we would like to offer four hours of free training for your team and three months of free maintenance after launch. I will also join the training session myself. Please send the final dates when they are confirmed. If you would prefer a different arrangement, please tell me.\n\nCould we speak briefly on Thursday morning? I am sorry again for the inconvenience this has caused.\n\nKind regards,\nPetra Svobodova\nSenior Designer, Studio Vltava",
    "essayZh": "尊敬的诺瓦科娃女士：\n\n我写信是为您网站上线的延迟致歉。上线时间将从三月七日推迟到三月十四日。这次延迟是我们的责任，我也为它给贵团队带来的不确定性深感抱歉。\n\n原因是我们的首席开发人员托马斯患肺炎，休假了八天。我们没有把他负责的部分交给不熟悉您预订系统的人，因为那样可能给支付流程带来错误。我宁愿诚实地说明这一点，而不是找借口：我们本应安排第二位开发人员了解该项目，但我们没有做到。此后，两位同事复审了剩余代码，我对下面的修订计划有信心。\n\n以下是修订后的计划。最终内容审核将于三月九日前完成。预订与支付页面将于三月十日至十一日测试。三月十二日面向贵方员工进行软启动，三月十四日正式上线。在此之前，我会每隔一天向您发送简短进展。\n\n作为一点心意，我们愿意为贵团队提供四小时的免费培训，并在上线后提供三个月的免费维护。我也会亲自参加培训。培训日期确定后，请把最终安排发给我。如果您希望换一种安排，请告诉我。\n\n我们能在周四上午简短通话吗？再次为由此带来的不便致歉。\n\n顺祝商祺，\n佩特拉·斯沃博多娃\n伏尔塔瓦工作室高级设计师",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Apologises sincerely, explains the cause without excuses, offers a dated plan and a concrete gesture.",
        "commentZh": "真诚道歉，不推卸责任地说明原因，并给出带日期的计划和具体补偿。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Each paragraph handles one stage: apology, cause, plan, gesture, next contact; the sequence is easy to follow.",
        "commentZh": "每段处理一个环节：道歉、原因、计划、补偿、后续联系，顺序清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Appropriate professional language such as 'soft launch' and 'a small gesture'; mostly precise.",
        "commentZh": "soft launch、a small gesture 等商务用语恰当，总体准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Clear complex sentences and conditionals; only minor punctuation slips.",
        "commentZh": "复杂句与条件句清楚，仅有少量标点小错。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "邮件结构清楚：道歉、原因、修订计划、补偿、约谈。最值得肯定的是“我们本应安排第二位开发人员”这一句，它承认了管理上的疏忽，而不是把责任推给生病的人。时间线具体，软启动与正式上线分开，显示专业性。改进建议：补偿部分可以给出培训的时长与内容范围，让客户更容易接受；结尾可提供两个具体的通话时间选项。整体得体、可信。"
  },
  {
    "id": "mws5-006",
    "promptId": "mwp3-066",
    "title": "Business Email: Inviting a client to a product demonstration",
    "prompt": "You work for a furniture design company in Milan. The company is launching a new office chair and has invited local architects to a short product demonstration on Thursday at 4 p.m. Write a professional email to a client, Ms Romano. In the email: explain what will be shown, give the time and location, mention refreshments and a short question session, and ask her to confirm attendance by Tuesday. Write at least 160 words. Begin with \"Dear Ms Romano,\" and sign off as \"Luca Ferrari\".",
    "promptZh": "你在米兰一家家具设计公司工作。公司即将推出一款新办公椅，并邀请当地建筑师参加周四下午四点的简短产品演示。请给客户罗马诺女士写一封专业邮件。邮件中需要：说明将展示什么，给出时间和地点，提到茶点和简短问答环节，并请她在周二前确认是否出席。不少于160词。以“Dear Ms Romano,”开头，署名“Luca Ferrari”。",
    "type": "business-email",
    "level": "B2",
    "topic": "inviting a client to a product demonstration",
    "topicZh": "邀请客户参加产品演示",
    "wordCount": 262,
    "essay": "Dear Ms Romano,\n\nI am writing to invite you to a short demonstration of our new office chair, the Aria, at our Milan showroom on Thursday at 4 p.m. As your studio has specified furniture for several offices this year, your opinion on comfort and durability would be especially valuable to us.\n\nThe demonstration will focus on the chair's adjustable lumbar support, its recycled upholstery and the testing programme behind its ten-year warranty. After a twenty-minute presentation, you will be able to try the chair at different desk heights and with different postures.\n\nThe event takes place on Thursday, 25 May, at 4 p.m. at our showroom, Via Tortona 12, Milan. The nearest metro station is Porta Genova, and there is a car park behind the building; we can reserve a space for you if you let me know. Refreshments will be available from 3.45 p.m., and we will hold a short question session after the demonstration, which should end by 5.15 p.m.\n\nCould you confirm by Tuesday whether you will be able to attend? If the time is inconvenient, I would be glad to arrange another visit or to bring the chair to your office for an hour. We would also be glad to welcome a colleague from your studio if that is useful. If you cannot attend, I could send a short video of the demonstration and arrange a call.\n\nI look forward to seeing you on Thursday, and to hearing your thoughts on the Aria.\n\nKind regards,\nLuca Ferrari\nClient Relations, Forma Milano",
    "essayZh": "尊敬的罗马诺女士：\n\n我写信邀请您参加我们新办公椅“Aria”的简短演示，时间是周四下午四点，地点在我们米兰的展厅。由于贵工作室今年为多个办公室指定过家具，您对舒适度和耐用性的意见对我们格外宝贵。\n\n演示将重点介绍这把椅子可调节的腰部支撑、再生面料，以及支撑其十年保修背后的测试流程。二十分钟的介绍之后，您可以在不同桌高和不同坐姿下亲自试用。\n\n活动于五月二十五日周四下午四点在我们位于米兰托尔托纳大街十二号的展厅举行。最近的地铁站是热那亚门站，楼后设有停车场，您告知一声我们便可为您预留车位。下午三点四十五分起供应茶点，演示结束后有简短的问答环节，预计五点一刻结束。\n\n能否请您在周二前确认是否能够出席？如果时间不方便，我很乐意另约时间，或把椅子带到您的办公室展示一小时。若您工作室的同事有兴趣，也欢迎一同前来。如果您无法出席，我可以发送一段简短的演示视频，并安排一次通话。\n\n期待周四与您见面，也期待听到您对 Aria 的看法。\n\n顺祝商祺，\n卢卡·费拉里\n福尔马米兰客户关系部",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Every required element appears: what will be shown, time and place, refreshments, questions and a Tuesday confirmation.",
        "commentZh": "所有要求都出现：展示内容、时间地点、茶点、问答以及周二前确认。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The invitation is built logically from purpose to content to practical details to action.",
        "commentZh": "从目的到内容、到实际细节、再到行动请求，层次合理。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Terms such as 'lumbar support', 'upholstery' and 'warranty' suit the context; a few phrases are reusable boilerplate.",
        "commentZh": "lumbar support、upholstery、warranty 等术语贴合语境，个别套话略显通用。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Accurate throughout, with a good mix of questions, conditionals and future forms; sentence rhythm is a little even.",
        "commentZh": "语法准确，疑问句、条件句与将来时搭配良好，只是句子的节奏略平。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "邀请邮件的要素齐全：展示内容、时间地点、茶点、问答和确认期限，信息排列也很自然。用“贵工作室今年为多个办公室指定过家具”来恭维客户，具体而不空洞，是这封邮件最好的地方。改进建议：可以补充演示的大致流程表或停车信息；结尾若能给出一个备选日期，客户更容易回复。语言准确，但个别句子偏模板化，可加入更个人化的表达。"
  },
  {
    "id": "mws5-007",
    "promptId": "mwp3-067",
    "title": "Business Report: Reducing packaging waste in a delivery company",
    "prompt": "You are a junior operations analyst at a logistics company in Rotterdam. The board has asked for a short report on how the company can reduce packaging waste in its parcel network. Write a business report. Include a brief summary of the current problem, two options with their advantages and disadvantages, a clear recommendation, and next steps. Address the report to the operations director and write at least 220 words.",
    "promptZh": "你是鹿特丹一家物流公司的初级运营分析师。董事会要求你写一份简短报告，说明公司如何减少包裹网络中的包装浪费。请写一份商务报告。包含当前问题的简要概述、两个方案及其优缺点、明确的建议和后续步骤。报告致运营总监，不少于220词。",
    "type": "business-report",
    "level": "B2",
    "topic": "reducing packaging waste in a delivery company",
    "topicZh": "减少快递公司包装浪费",
    "wordCount": 262,
    "essay": "To: Operations Director\nFrom: Junior Operations Analyst\nDate: 12 June 2026\nSubject: Reducing packaging waste in the parcel network\n\n1. The current problem\nOur Rotterdam depot handles roughly 11,000 parcels a day. An average parcel uses a cardboard box, plastic filler and a plastic outer bag, even when the item is small. Damaged items are repacked, and returned goods often arrive in a second layer of packaging. Staff report that customers increasingly complain about the volume of waste, and our packaging costs rose by nine per cent last year.\n\n2. Options\nOption A: right-sized boxes and paper filler. Staff would use a measuring guide to choose from six box sizes and would replace plastic filler with recycled paper.\nAdvantages: lower material cost, fewer damaged parcels and a visible improvement for customers.\nDisadvantages: faster packing is harder, and the initial training will slow the line for two or three weeks.\n\nOption B: reusable totes for business customers. Parcels for regular business clients would travel in sturdy returnable bags.\nAdvantages: the largest reduction in single-use plastic.\nDisadvantages: high start-up cost, a return-logistics burden, and limited benefit for private customers.\n\n3. Recommendation\nI recommend Option A first. It applies to every parcel, pays back within a year, and its risks are manageable. Option B should be piloted with two business clients rather than rolled out network-wide.\n\n4. Next steps\nIf approved, we will begin a two-month pilot at this depot in July, train staff in the first week, and track packaging cost, damage rate and customer complaints. I will present the results in October.",
    "essayZh": "致：运营总监\n自：初级运营分析师\n日期：2026年6月12日\n主题：减少包裹网络中的包装浪费\n\n一、当前问题\n我们的鹿特丹仓库每天处理约一万一千个包裹。即便是小件，一个普通包裹也会用到纸箱、塑料填充物和塑料外袋。受损商品需要重新包装，退货商品往往还多出一层包装。员工反映，客户对包装废弃物的抱怨越来越多，而我们的包装成本去年上涨了百分之九。\n\n二、方案\n方案甲：尺寸合适的纸箱与纸质填充物。员工将依据测量指南从六种箱型中选择，并用再生纸替代塑料填充物。\n优点：材料成本更低，包裹破损更少，对客户而言改进也看得见。\n缺点：打包速度会受影响，初期培训会在两到三周内拖慢流水线。\n\n方案乙：面向企业客户的可重复使用周转袋。为长期企业客户配送的包裹将改用结实的可回收袋。\n优点：一次性塑料的减量最大。\n缺点：启动成本高，退货物流负担重，对个人客户帮助有限。\n\n三、建议\n我建议先实施方案甲。它适用于每一个包裹，一年内即可回本，风险也可控。方案乙应先与两家企业客户试点，而不是全网铺开。\n\n四、后续步骤\n如获批准，我们将在七月于本仓库启动为期两个月的试点，第一周培训员工，并跟踪包装成本、破损率和客户投诉。我将在十月汇报结果。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Summarises the problem, compares two genuine options with advantages and disadvantages, recommends one and lists next steps.",
        "commentZh": "概述问题，比较两个方案的优缺点，给出建议并列出后续步骤。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings, numbered sections and a summary line make the report easy to skim.",
        "commentZh": "标题、编号分节与摘要行让报告便于快速浏览。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Operational vocabulary such as 'right-sized', 'payback' and 'return logistics' is used naturally.",
        "commentZh": "right-sized、payback、return logistics 等运营词汇使用自然。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Generally accurate with a suitable mix of passives and conditionals; one or two compressed noun phrases could be expanded.",
        "commentZh": "整体准确，被动句与条件句使用得当；个别名词堆叠的短语可以展开。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "报告格式规范，含收件人、日期、主题与编号小节，符合董事会快速阅读的需要。问题概述有具体数字（每日一万一千件、成本上涨百分之九），方案甲与乙的优缺点都比较真实，建议也说明了为何先选甲、乙只做试点。改进建议：方案的缺点可以配一句缓解措施，例如培训安排在淡季；后续步骤最好写明由谁负责、用什么指标衡量成功。语言总体准确。"
  },
  {
    "id": "mws5-008",
    "promptId": "mwp3-068",
    "title": "Business Report: Staff turnover in a hotel group",
    "prompt": "A hotel group in Barcelona has seen room attendants and reception staff leave within a year of being hired. The regional manager has asked you to investigate. Write a business report summarising the likely causes of the turnover, comparing two retention measures such as flexible rotas and clearer promotion paths, and recommending one with reasons. Include a short action plan and write at least 240 words.",
    "promptZh": "巴塞罗那一个酒店集团发现客房服务员和前台员工常在入职一年内离职。区域经理委托你调查。请写一份商务报告，概述流失的可能原因，比较两项留人措施（如弹性排班和更清晰的晋升路径），并说明理由推荐其中一项。包含简短行动计划，不少于240词。",
    "type": "business-report",
    "level": "C1",
    "topic": "staff turnover in a hotel group",
    "topicZh": "酒店集团员工流失",
    "wordCount": 290,
    "essay": "To: Regional Manager\nFrom: Human Resources Analyst\nDate: 18 June 2026\nSubject: Early turnover among room attendants and reception staff in Barcelona\n\n1. Likely causes\nExit interviews from the last twelve months point to three causes. First, shifts are often published only a few days in advance, which makes childcare and second jobs almost impossible to plan. Second, many new staff are hired on seasonal contracts that offer little sense of a career beyond the first year. Third, reception and housekeeping carry heavy emotional and physical demands during peak season, yet supervision is thin at weekends, when the newest staff are most often on duty. Housing costs in Barcelona make a low starting wage harder to tolerate than in other cities.\n\n2. Two retention measures\nFlexible rotas. Advantages: they address the most frequently cited complaint, cost relatively little, and can be piloted in one hotel. Disadvantages: they demand better scheduling software and cooperation from senior staff, whose own preferences may be disturbed.\n\nClearer promotion paths. Advantages: they give staff a visible reason to stay three to five years and help us retain trained people in whom we have invested. Disadvantages: they take longer to show results, and the number of available positions is limited.\n\n3. Recommendation\nI recommend the flexible rota first. It responds directly to the main cause, can be tested within three months, and does not depend on vacancies. Promotion paths should follow, because they matter most for staff who have already stayed two years.\n\n4. Action plan\nJuly: survey all affected staff and set up a scheduling system. August: pilot predictable rotas in one hotel on a four-week cycle. October: compare turnover and absence rates with two control hotels. December: decide whether to extend the policy group-wide.",
    "essayZh": "致：区域经理\n自：人力资源分析师\n日期：2026年6月18日\n主题：巴塞罗那客房服务员与前台的早期流失\n\n一、可能原因\n过去十二个月的离职面谈指向三个原因。第一，排班往往只提前几天公布，员工几乎无法安排托儿或兼职。第二，许多新员工签的是季节性合同，看不到第一年之后的职业前景。第三，旺季时前台和客房部承受着沉重的情绪与体力压力，而周末的督导却不足，偏偏最年轻的新员工常在周末值班。巴塞罗那的住房成本也让偏低的起薪比其他城市更难忍受。\n\n二、两项留人措施\n弹性排班。优点：直接回应最常见的抱怨，成本相对较低，且可在一家酒店试点。缺点：需要更好的排班软件，也要资深入员配合，而他们自己的偏好可能被打乱。\n\n更清晰的晋升路径。优点：给员工一个看得见的理由留下三到五年，也有助于留住我们已投入培养的熟练员工。缺点：见效较慢，且可用职位有限。\n\n三、建议\n我建议先推行弹性排班。它直接针对主因，三个月内即可检验，也不依赖职位空缺。晋升路径应随后跟进，因为它对已留住两年的员工最重要。\n\n四、行动计划\n七月：调查所有受影响员工，并搭好排班系统。八月：在试点酒店以四周为周期试行可预期的排班。十月：与两家对照酒店比较流失率和缺勤率。十二月：决定是否在集团范围内推广。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Identifies plausible causes, weighs two named measures fairly, recommends one and includes a dated action plan.",
        "commentZh": "指出可信的原因，公平比较两项措施，推荐其一，并附有带日期的行动计划。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "A conventional but effective report structure; the recommendation follows visibly from the analysis.",
        "commentZh": "报告结构传统但有效，建议与分析之间逻辑可见。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise HR and operations vocabulary, including 'exit interviews', 'retention' and 'control hotels'.",
        "commentZh": "exit interviews、retention、control hotels 等人力与运营词汇准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Complex noun phrases and relative clauses are controlled; a long sentence in the causes section is dense but correct.",
        "commentZh": "复杂名词短语和关系从句掌控良好；原因部分有一个长句信息密集但正确。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "报告从原因、比较、建议到行动计划，链条完整。原因部分不是泛泛而谈，而是落到排班公布过晚、季节性合同和周末督导不足三个可验证的问题上；建议弹性排班而非晋升路径，理由（直接针对主因、三个月可检验、不依赖空缺）也站得住。改进建议：比较两项措施时可以给出成本或流失率的估计区间，让管理层更容易判断；行动计划可补充负责人。整体是一篇成熟的商务报告。"
  },
  {
    "id": "mws5-009",
    "promptId": "mwp3-069",
    "title": "Proposal: Creating a rooftop garden at a hospital",
    "prompt": "A hospital in Melbourne is inviting staff suggestions for improving the building. Write a proposal for a rooftop garden that could be used by patients, visitors and staff. In your proposal: explain the benefits for recovery and staff wellbeing, describe the layout and access arrangements, and estimate the main costs and how they might be funded. Write at least 220 words. Address the proposal to the hospital board.",
    "promptZh": "墨尔本一家医院正在征集员工关于改善大楼的建议。请写一份提案，提议建一个可供病人、访客和员工使用的屋顶花园。提案中需要：说明它对康复和员工福祉的好处，描述布局和无障碍通行安排，并估算主要成本及可能的筹资方式。不少于220词。请将提案致医院董事会。",
    "type": "proposal",
    "level": "C1",
    "topic": "creating a rooftop garden at a hospital",
    "topicZh": "在医院屋顶建花园",
    "wordCount": 277,
    "essay": "To: The Hospital Board\nFrom: A member of the rehabilitation team\nDate: 20 June 2026\nSubject: Proposal for a rooftop garden on the east wing\n\n1. Purpose\nThis proposal asks the board to convert the unused roof of the east wing, roughly six hundred square metres, into a garden for patients, visitors and staff.\n\n2. Benefits\nFor patients, even a short walk or a view of greenery can reduce stress and help recovery. Physiotherapy staff could use the paths for supervised walking practice, and families waiting during long operations would gain somewhere calm to sit. For staff, a garden offers a genuine break from fluorescent corridors: a ten-minute pause outdoors is more restorative than another coffee by a screen. During the last staff survey, forty per cent of respondents asked for a quiet outdoor space.\n\n3. Layout and access\nThe garden would have raised beds with herbs and native flowers, shaded seating for small groups, a quiet corner, and wide, level paths. A lift from the east wing would make it accessible to wheelchairs and beds, and the garden would open from 7 a.m. to 8 p.m., with supervised hours in the chemotherapy area. Infection-control staff would be consulted on soil, water and seating materials.\n\n4. Costs and funding\nEstimated set-up costs are 120,000 Australian dollars, with annual maintenance of about 18,000. We propose funding from the hospital charity fund, a local council green-space grant, and a sponsor-your-planter scheme for local businesses. Volunteers from the hospital garden club would help with upkeep.\n\n5. Request\nI ask the board to approve a feasibility study and a fundraising plan by the end of the year.",
    "essayZh": "致：医院董事会\n自：康复科一名员工\n日期：2026年6月20日\n主题：关于在东翼屋顶建花园的提案\n\n一、目的\n本提案请董事会把东翼闲置的屋顶（约六百平方米）改造成供病人、访客和员工使用的花园。\n\n二、好处\n对病人而言，即便只是短暂散步或看到绿意，也能减轻压力、帮助康复。理疗人员可以利用步道进行有人陪同的行走练习，在漫长手术期间等候的家属也能有一处安静的地方坐下。对员工而言，花园提供了真正离开荧光走廊的休息：在户外停十分钟，比在屏幕旁再喝一杯咖啡更让人恢复。上一次员工调查中，四成受访者希望能有一处安静的户外空间。\n\n三、布局与通行\n花园将设有种着香草和本地花卉的抬高花坛、供小组使用的带遮阴座位、一个安静角落，以及宽阔平坦的步道。东翼的一部电梯将使轮椅和病床都能进入；开放时间为早上七点至晚上八点，化疗区域则设有人陪同的时段。关于土壤、用水和座椅材料，我们将征询感染控制部门的意见。\n\n四、成本与筹资\n预计建设成本为十二万澳元，每年维护费用约一万八千澳元。我们建议由医院慈善基金、当地议会的绿地补助，以及面向本地企业的“认养花坛”计划共同出资。医院园艺俱乐部的志愿者将协助日常养护。\n\n五、请求\n请董事会在年底前批准一项可行性研究与筹款计划。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Covers benefits, layout, access, costs and funding, and ends with a specific request to the board.",
        "commentZh": "涵盖好处、布局、通行、成本与筹资，并以对董事会的具体请求收尾。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Numbered headings give the proposal a professional shape; each section answers one question.",
        "commentZh": "编号标题让提案结构专业，每一节回答一个问题。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Appropriate terms such as 'raised beds', 'infection-control' and 'upkeep'; occasional generic wording.",
        "commentZh": "raised beds、infection-control、upkeep 等术语恰当，个别措辞较为笼统。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Clear conditionals and modal verbs for proposals; minor article slip in the funding section.",
        "commentZh": "条件句与情态动词清楚，筹资部分有一处冠词小错。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "提案结构完整，目的、好处、布局、成本、请求五节俱全。好处部分兼顾病人、家属与员工，并引用员工调查的四成数据，比空泛的“有益健康”更有说服力；无障碍与感染控制也被考虑到，显示提案者熟悉医院环境。改进建议：成本估算应注明依据，例如每平方米造价或维护构成；筹资部分可说明各项来源大致比例。整体专业、可行。"
  },
  {
    "id": "mws5-010",
    "promptId": "mwp3-070",
    "title": "Proposal: A bike-repair workshop in a community centre",
    "prompt": "A community centre in Utrecht has one unused room and a small budget for a new project. Write a proposal for a weekly bike-repair workshop where volunteers teach basic maintenance and repair bicycles free of charge for students. In your proposal: outline the need, describe how the workshop would run, and explain how volunteers and tools would be found. Write at least 230 words.",
    "promptZh": "乌得勒支一家社区中心有一间闲置房间和一小笔新项目预算。请写一份提案，建议开设每周一次的自行车维修工坊，由志愿者教授基础保养并为学生免费修车。提案中需要：概述需求，描述工坊如何运作，并说明如何招募志愿者和获取工具。不少于230词。",
    "type": "proposal",
    "level": "C1",
    "topic": "a bike-repair workshop in a community centre",
    "topicZh": "社区中心自行车维修工坊",
    "wordCount": 294,
    "essay": "To: The Community Centre Committee\nFrom: A local volunteer\nDate: 14 June 2026\nSubject: Proposal for a weekly bike-repair workshop\n\n1. The need\nUtrecht is a cycling city, yet many students ride bikes with worn brakes or broken lights because a shop repair can cost more than the bike is worth. The centre already has one unused room, a small budget and a steady stream of young visitors. A weekly workshop would turn that room into a practical service and a place where skills are shared.\n\n2. How the workshop would run\nIt would open every Saturday from 10 a.m. to 2 p.m., with two volunteer mechanics and one coordinator on each shift. Students would sign in at the door, describe the problem, and work on their own bike beside a volunteer rather than simply leaving it. We would limit the service to three jobs per visitor: brakes, lights, tyres and basic gears. Repairs would be free; parts would be charged at cost. Each session would end with a ten-minute safety check and a short note on what the owner should watch.\n\n3. Volunteers and tools\nWe would recruit volunteers through the university's volunteering office, the centre's noticeboard and an invitation to retired cyclists. A local bike shop has offered to run a one-day training session, and three shops have promised used parts. Tools could come from a modest starter set bought with the project budget, a donation request to residents, and a tool-sharing arrangement with the shop. We would also ask the shop to inspect our electrical equipment once a year.\n\n4. Request\nI ask the committee to approve a three-month trial, a budget of eight hundred euros for tools and insurance, and the use of the room on Saturday mornings.",
    "essayZh": "致：社区中心委员会\n自：一名本地志愿者\n日期：2026年6月14日\n主题：关于每周自行车维修工坊的提案\n\n一、需求\n乌得勒支是一座骑行城市，但许多学生骑着刹车磨损、车灯失灵的自行车，因为店里修一次可能比车本身还贵。社区中心已有一间闲置房间、一小笔预算和源源不断的年轻访客。每周一次的工坊能把那间房变成实用的服务点，也成为交流技能的地方。\n\n二、工坊如何运作\n工坊每周六上午十点至下午两点开放，每班有两名志愿技师和一名协调员。学生在门口登记、说明问题，并在志愿者身旁一起修自己的车，而不是把车一丢了事。每人每次限三项工作：刹车、车灯、轮胎和基础变速。维修免费，零件按成本价收取。每次结束前做十分钟安全检查，并简短记下车主日后应注意的地方。\n\n三、志愿者与工具\n我们将通过大学志愿服务办公室、中心公告栏，以及向退休骑行者发出邀请来招募志愿者。一家本地车店愿意提供为期一天的培训，三家车店承诺提供二手零件。工具可来自三方面：用项目预算购置的基础套装、向居民募捐，以及与车店共享工具。我们还会请车店每年检查一次电气设备。\n\n四、请求\n请委员会批准为期三个月的试点、八百欧元用于工具与保险的预算，以及每周六上午使用该房间。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Addresses the need, the running of the workshop and the sourcing of volunteers and tools, all with concrete detail.",
        "commentZh": "需求、运作方式、志愿者与工具来源均有具体说明，完整回应任务。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Sections follow the prompt's order and the final request is clearly linked to the budget discussion.",
        "commentZh": "各节按照题目顺序展开，最后的请求与预算讨论相呼应。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Natural, specific language such as 'worn brakes', 'parts at cost' and 'tool-sharing arrangement'.",
        "commentZh": "worn brakes、parts at cost、tool-sharing arrangement 等表达自然具体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of conditionals and future forms; a couple of sentences repeat 'would' heavily.",
        "commentZh": "条件句与将来时运用良好，但个别句子中 would 重复较多。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "提案针对闲置房间与小预算的实际情况，需求写得有说服力：修车费可能超过车价。运作部分细节到位，如“在志愿者身旁一起修”而不是代修，体现了教学目的；免费维修、零件按成本价收也切合学生群体。志愿者与工具的来源分三条渠道，现实可行。改进建议：可补充安全与责任保险的说明，以及预计每周服务人数；个别句子 would 连用，可换用主动句。整体成熟。"
  },
  {
    "id": "mws5-011",
    "promptId": "mwp3-071",
    "title": "Internal Memo: New hybrid meeting room rules",
    "prompt": "Your software company in Helsinki has installed new video equipment in three meeting rooms and wants hybrid meetings to run more smoothly. Write an internal memo to all staff explaining the new rules: booking rooms in advance, joining remote colleagues on time, and keeping meetings shorter. Include the start date and where to get help. Write at least 160 words. Add a subject line and sign as the office manager.",
    "promptZh": "你所在的赫尔辛基软件公司在三间会议室安装了新的视频设备，希望混合会议进行得更顺畅。请写一份致全体员工的内部备忘录，说明新规：提前预订会议室、准时让远程同事入会、缩短会议时间。写明开始日期和求助渠道。不少于160词。加主题行并以办公室经理身份署名。",
    "type": "memo",
    "level": "B2",
    "topic": "new hybrid meeting room rules",
    "topicZh": "混合会议室新规",
    "wordCount": 261,
    "essay": "MEMO\nTo: All staff\nFrom: Office Manager\nDate: 3 March 2026\nSubject: New hybrid meeting room rules from 16 March\n\nFrom Monday 16 March, the three meeting rooms on the fourth floor will have new video equipment, and the following rules will apply.\n\nFirst, book rooms in advance. Use the calendar system and include the room in the invitation, not only the time. If you no longer need the room, cancel at least one hour before, because rooms are often fully booked and a cancelled booking lets someone else use the equipment.\n\nSecond, start together. The person chairing a meeting should join the video link three minutes early and greet remote colleagues before the conversation begins. Remote participants should raise their hand rather than interrupt, and speakers in the room should repeat questions from the screen so that everyone can follow.\n\nThird, keep meetings shorter. Default meetings will be forty-five minutes, not an hour, and the last ten minutes of a full hour can be used for notes and travel. A clear agenda sent in advance should be the norm; a meeting without one can be an email.\n\nThese rules begin on 16 March and will be reviewed in May. If you need help, contact the facilities desk on extension 240 or read the short guide on the intranet. Training sessions will be held on 12 and 13 March at 2 p.m. for anyone who wants to practise with the new equipment.\n\nThank you for helping hybrid meetings work smoothly for everyone. We appreciate your cooperation.\n\nAnna Virtanen\nOffice Manager",
    "essayZh": "备忘录\n致：全体员工\n自：办公室经理\n日期：2026年3月3日\n主题：自3月16日起生效的混合会议新规\n\n自三月十六日周一起，四楼的三间会议室将启用新的视频设备，并执行以下规定。\n\n第一，提前预订会议室。请使用日历系统，并在邀请中注明房间，而不只是时间。如果不再需要，请至少提前一小时取消，因为会议室常常被订满，取消的预订能让别人使用这些设备。\n\n第二，同步开始。会议主持人应提前三分钟接入视频，并在讨论开始前问候远程同事。远程参会者请举手而不是插话，现场发言者请复述屏幕上的问题，让大家都能跟上。\n\n第三，缩短会议。默认会议时长改为四十五分钟而不是一小时，原来一小时中最后的十分钟可用于记录与走动。提前发送清晰的议程应成为常态；没有议程的会议可以用一封邮件代替。\n\n这些规定自三月十六日起生效，五月进行回顾。如需帮助，请拨打设施服务台分机 240，或阅读内网上的简短指南。三月十二日和十三日下午两点将举办培训，欢迎想熟悉新设备的人参加。\n\n感谢大家让混合会议对每个人都行之有效。感谢各位的配合。\n\n安娜·维尔塔宁\n办公室经理",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "All three rules are explained, with a start date, review date, help channels and training times.",
        "commentZh": "三条新规均有说明，并写明生效日期、回顾时间、求助渠道与培训时间。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The memo uses ordinal signposts and a rationale after each rule, which keeps it readable.",
        "commentZh": "备忘录用序数词标记，每条规则后附理由，易读。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Appropriate office vocabulary such as 'intranet', 'facilities desk' and 'default meetings'.",
        "commentZh": "intranet、facilities desk、default meetings 等办公词汇使用恰当。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Imperatives, modals and conditionals are clear and accurate; only minor punctuation could be improved.",
        "commentZh": "祈使句、情态动词与条件句清楚准确，仅标点稍有可改进之处。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "备忘录要素齐全：主题行、生效日期、三条规则、回顾时间、求助渠道与培训安排。每条规则都给出了理由（例如取消预订能让他人使用设备），比单纯命令更容易被接受。关于远程参会者举手、现场复述问题的细节，体现了对混合会议实际困难的理解。改进建议：可以补充会议室名称或预订链接；培训时间若能说明是否需要报名会更清楚。语气适中，结构清楚。"
  },
  {
    "id": "mws5-012",
    "promptId": "mwp3-072",
    "title": "Internal Memo: Responding to a data breach",
    "prompt": "A minor data breach at an insurance company in Zurich exposed a spreadsheet containing customers' phone numbers. Write an internal memo to team leaders. In the memo: explain briefly what happened without speculation, list three immediate security steps teams must follow, state the deadline for confirming completion, and identify who to contact for questions. Write at least 180 words. Use a clear subject line.",
    "promptZh": "苏黎世一家保险公司发生小型数据泄露，一份包含客户电话号码的表格外泄。请给团队负责人写一份内部备忘录。备忘录中需要：简要且不加猜测地说明发生了什么，列出各团队必须执行的三项即时安全措施，写明确认完成的截止日期，并指明有疑问时联系谁。不少于180词。使用清晰的主题行。",
    "type": "memo",
    "level": "C1",
    "topic": "responding to a data breach",
    "topicZh": "应对数据泄露",
    "wordCount": 275,
    "essay": "MEMO\nTo: Team Leaders\nFrom: Information Security Office\nDate: 21 April 2026\nSubject: Action required after customer data incident - confirm by Friday 24 April\n\nWhat happened: on 18 April we learned that a spreadsheet containing customer phone numbers had been shared outside the company. The file was sent by mistake from a team mailbox to an external address, and the recipient has confirmed in writing that it was deleted. The spreadsheet did not contain names, addresses, policy numbers or bank details, and we have no evidence that the data was used. We are contacting affected customers and the regulator as required, and we will share the wording of those messages once they are approved.\n\nThree immediate steps for every team:\n1. Search shared drives and local folders for files containing customer contact data. Move any you find into the approved document system, and delete unapproved copies, including copies in email attachments and downloads folders.\n2. Enable multi-factor authentication on your accounts and check that your team members have done the same. Report any account that cannot be protected this way.\n3. Brief your team in this week's meeting: do not forward customer files to external addresses, and report any email that asks for such data, even if it appears to come from a manager.\n\nDeadline: please confirm completion of all three steps through the form on the intranet by Friday 24 April at 5 p.m.\n\nQuestions: contact the Information Security Office at extension 118 or visit the security desk on the third floor. Do not speculate about the incident with customers or the press; direct any enquiry to Communications.\n\nThank you for acting promptly.",
    "essayZh": "备忘录\n致：各团队负责人\n自：信息安全办公室\n日期：2026年4月21日\n主题：客户数据事件后的必要行动——请于4月24日周五前确认\n\n发生了什么：4月18日我们得知，一份含客户电话号码的表格被外传。该文件由团队邮箱误发至一个外部地址，收件人已书面确认将其删除。表格不含姓名、地址、保单号或银行信息，我们也无证据表明这些数据被使用。我们正按要求联系受影响客户与监管机构，相关说明一经批准即会提供给大家。\n\n每个团队的三项即时措施：\n1. 在共享盘和本地文件夹中查找含客户联系数据的文件，发现后移入经批准的文档系统，并删除未经批准的副本，包括邮件附件和下载文件夹中的副本。\n2. 为账号启用多重身份验证，并确认团队成员也已启用。无法以这种方式保护的账号请上报。\n3. 在本周团队会议上简要说明：不得将客户文件转发到外部地址；遇到索取此类数据的邮件，即使看似来自经理，也要上报。\n\n截止日期：请于4月24日周五下午五点前，通过内网表单确认三项措施均已完成。\n\n如有疑问：请联系信息安全办公室分机 118，或前往三楼安全服务台。请勿向客户或媒体猜测事件情况；任何询问请转交传播部门。\n\n感谢各位及时行动。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "States the facts without speculation, gives exactly three steps, a clear deadline and contact details.",
        "commentZh": "不加猜测地陈述事实，给出三项措施、明确截止日期与联系人。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Short labelled paragraphs and a numbered list make the memo quick to act on.",
        "commentZh": "简短的标记段落与编号列表让备忘录便于迅速执行。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise security vocabulary including 'multi-factor authentication', 'shared drives' and 'regulator'.",
        "commentZh": "multi-factor authentication、shared drives、regulator 等安全词汇准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Passives and imperatives are accurate and appropriate for instructions; no meaning is obscured.",
        "commentZh": "被动句与祈使句准确，适合指令性文本，不影响理解。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "备忘录处理得体：事实与推测分开，明确说明未泄露姓名、地址和银行信息，既坦率又不过度承诺。三项措施都可操作，第三项“即使看似来自经理也要上报”针对钓鱼邮件的常见手法，很实用。截止日期、表单、分机与楼层都写清楚了，并提醒不要向媒体猜测，符合危机沟通的规范。改进建议：可以说明表格涉及的大致客户数量范围或通知进展；措施一可提醒检查个人云盘。整体专业。"
  },
  {
    "id": "mws5-013",
    "promptId": "mwp3-073",
    "title": "Review: A new neighbourhood night bus",
    "prompt": "A local magazine in Lisbon has asked you to review a newly introduced night bus that runs between the city centre and two outer neighbourhoods. Write a review for readers who work late shifts. In your review: describe the route and timetable, evaluate comfort, safety and value for money, and give a clear recommendation. Use a lively but balanced tone and write at least 180 words.",
    "promptZh": "里斯本一本本地杂志请你评测新开通的夜班公交，该线路连接市中心与两个外围街区。请为上晚班的读者写一篇评论。评论中需要：描述路线和时刻表，评价舒适度、安全性和性价比，并给出明确推荐。语气生动而客观，不少于180词。",
    "type": "review",
    "level": "B2",
    "topic": "a new neighbourhood night bus",
    "topicZh": "新开的社区夜班公交",
    "wordCount": 310,
    "essay": "For anyone finishing a shift after midnight in Lisbon, the new Blue Line night bus is more than a transport story; it is the difference between a forty-minute walk home and a twenty-minute ride. I travelled on it three nights in May, on the last runs to Beato and Marvila.\n\nThe route runs from the central square to two outer neighbourhoods, with stops near the hospital, the railway depot and the industrial estate where many late shifts end. Buses leave every thirty minutes from 11.30 p.m. until 5.30 a.m., and on my trips the timetable was kept to within five minutes. That reliability matters more than speed for shift workers, who cannot afford to wait forty minutes in the rain.\n\nComfort is good for the price. The buses are new, the seats firm but clean, and the lights are dimmed without being switched off, so passengers can rest but still read their phones. At one in the morning the central section was crowded, and the driver kept the heating too high; both are small complaints.\n\nSafety is where the service still needs work. Drivers wait at stops, cameras are visible and the interior is well lit. However, two outer stops are poorly illuminated, and the electronic display at one stop was broken for a week. A nurse I spoke to said she felt safer than walking, but not yet completely safe.\n\nValue for money is excellent. A single ticket costs the normal fare, a monthly pass covers the night service, and a transfer within the hour is free. Compared with a taxi, the savings are obvious.\n\nI recommend the Blue Line warmly, with one improvement: better lighting at the outer stops and a later final run on Fridays. It is already the most useful transport change this year for people who work while the city sleeps.",
    "essayZh": "对任何在里斯本午夜后下班的人来说，新开的蓝线夜班公交不只是一条交通新闻，它意味着回家是从步行四十分钟变成乘车二十分钟。五月里我坐了三个晚上，都是开往贝亚托和马尔维拉的末班车。\n\n线路从市中心广场通到两个外围街区，站点靠近医院、铁路车辆段和许多夜班结束的工业区。公交车从晚上十一点半到次日凌晨五点半每三十分钟一班，我乘坐的几次误差都在五分钟以内。对倒班的人来说，这种可靠比速度更重要，因为他们经不起在雨里等上四十分钟。\n\n以这个票价来说，舒适度不错。车辆是新的，座椅偏硬但干净，灯光调暗却没有关闭，乘客能休息，也还能看手机。凌晨一点时市中心一段比较拥挤，司机把暖气开得过足，这都只是小抱怨。\n\n安全性则是仍需改进的地方。司机会在站点等候，摄像头清晰可见，车厢内照明良好。但有两个外围站点灯光昏暗，其中一个站点的电子显示屏坏了一周。一位我交谈的护士说，她觉得比步行安全，但还不算完全安全。\n\n性价比非常出色。单程票按普通票价收取，月票也覆盖夜班线路，一小时内换乘免费。与出租车相比，省下的钱一目了然。\n\n我热忱推荐蓝线，但希望做一点改进：加强外围站点的照明，并在周五延长末班车。对于在这座城市入睡时仍在工作的人来说，它已经是今年最有用的交通变化。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Describes the route and timetable, assesses comfort, safety and value, and gives a clear recommendation with one improvement.",
        "commentZh": "描述路线与时刻，评价舒适、安全与性价比，并给出明确推荐与改进建议。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The review moves from context to route to three criteria to a verdict; each paragraph has a focus.",
        "commentZh": "从背景到路线，再到三项标准与结论，每段各有重点。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Lively and precise choices such as 'shift workers', 'poorly illuminated' and 'the city sleeps'.",
        "commentZh": "shift workers、poorly illuminated、the city sleeps 等用词生动准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Varied sentences with occasional informal punctuation; the semicolon in the opening is effective.",
        "commentZh": "句式多变，个别标点偏口语；开头的分号运用有效。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "评论对象是夜班公交，读者是倒班人群，作者始终从这一群体的实际需要出发：可靠比速度重要。舒适、安全、性价比三方面都有具体观察，如车厢灯调暗但未关闭、两个外围站点照明不足。推荐明确，还提出延长周五末班车的具体改进。建议：可补充票价的具体数字或班次准点率；安全部分若能加入其他乘客的声音会更有分量。整体生动而平衡。"
  },
  {
    "id": "mws5-014",
    "promptId": "mwp3-074",
    "title": "Review: A documentary about city farmers",
    "prompt": "A documentary at a film festival in Copenhagen follows three young farmers who grow vegetables on rooftops and empty car parks across the city. Write a review for a cultural website. Summarise what the film shows, assess its strengths and weaknesses, and explain who would enjoy it. Support your judgements with specific scenes or details, and write at least 200 words.",
    "promptZh": "哥本哈根一个电影节上的一部纪录片讲述了三位年轻农人，他们在城市各处的地铁屋顶和空停车场上种植蔬菜。请为一个文化网站写一篇影评。概述影片展现了什么，评价其优点和不足，并说明它适合哪些观众。用具体场景或细节支持你的判断，不少于200词。",
    "type": "review",
    "level": "C1",
    "topic": "a documentary about city farmers",
    "topicZh": "城市农人纪录片",
    "wordCount": 277,
    "essay": "Concrete Harvest, directed by Signe Dahl, is a quiet documentary that follows three young farmers growing vegetables on rooftops and in empty car parks in Copenhagen. It is not a film about grand solutions; it is about soil, patience and the awkwardness of sharing small spaces.\n\nThe film moves between a rooftop in Nørrebro, a car park in Amager and a schoolyard, often with little narration. We watch one farmer carry compost up four flights of stairs, another negotiate with a housing association, and the third teach a group of children to plant beans. The winter scenes are the strongest: a few carrots in a frozen bed, and a long, honest conversation with an older allotment gardener who remembers when the city had more gardens.\n\nIts strengths lie in the details. The sound of a wheelbarrow on a gravel roof stays with you, and Dahl resists the urge to turn the farmers into heroes. They argue, they give up on one crop, and they worry about money.\n\nIts weaknesses are real, though. The middle section repeats the same arguments about permits, and a warm narration over-explains what the images already say. One of the three farmers disappears from the film after the first hour, and we never learn why.\n\nWho would enjoy it? Anyone who has tried to grow a tomato in a city, students of urban planning and community gardeners. Viewers looking for a sharp analysis of land prices will be disappointed; the film is more interested in hands than in policy.\n\nI rate it four stars out of five: a warm, specific portrait, slightly too long, that makes you want to touch some soil.",
    "essayZh": "《混凝土收成》由西格妮·达尔执导，是一部安静的纪录片，跟随三位年轻农人在哥本哈根的屋顶和空停车场种菜。它不是关于宏大解决方案的影片，而是关于土壤、耐心，以及共用狭小空间时的别扭与磨合。\n\n影片在努勒布罗的一处屋顶、阿玛岛的一个停车场和一所校园之间切换，旁白很少。我们看到一位农人把堆肥搬上四层楼，另一位与住房协会交涉，第三位教一群孩子种豆子。冬天的场景最有力量：冻土床里几根胡萝卜，以及一位年长的社区园圃园丁的长谈，他记得这座城市园子更多的年代。\n\n它的长处在于细节。独轮车碾过碎石屋顶的声音会在脑中停留，达尔也克制住了把农人塑造成英雄的冲动。他们争吵，放弃过一种作物，也为钱发愁。\n\n不过，缺点也很真实。中段反复争论许可证问题，温暖的旁白又解释了画面本已说明的内容。三位农人中的一位在影片第一个小时之后消失，我们始终不知道原因。\n\n谁会喜欢它？任何在城市里试着种过番茄的人、城市规划专业的学生，以及社区园艺爱好者。若想看关于地价的尖锐分析，则会失望：这部影片关心的是双手，而非政策。\n\n我给四星（满分五星）：一幅温暖而具体的画像，略嫌过长，却让人想去摸一摸泥土。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Summarises the film, assesses strengths and weaknesses with scenes, and identifies a suitable audience.",
        "commentZh": "概述影片，用具体场景评价优缺点，并指明适合的观众。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "A clean review structure with balanced sections and a clear final verdict.",
        "commentZh": "影评结构清晰，褒贬均衡，最后给出明确结论。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Evocative but precise language such as 'awkwardness of sharing small spaces' and 'over-explains'.",
        "commentZh": "awkwardness of sharing small spaces、over-explains 等表达既有画面感又准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Confident use of relative clauses and parallel structures; no errors that disturb the reader.",
        "commentZh": "关系从句与平行结构运用自信，没有干扰阅读的错误。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "影评很好地把握了纪录片的气质：不以“是否解决问题”评判，而是关注它如何呈现土壤、耐心与共享空间的摩擦。优点分析落到声音、人物塑造等具体手法，缺点也具体：中段重复、旁白过度解释、一位人物莫名消失。观众定位准确，并区分了会失望的群体。改进建议：开头可补一句影片时长或影像风格；结尾的四星评价若能对应前面的缺点会更有逻辑。整体是一篇成熟的影评。"
  },
  {
    "id": "mws5-015",
    "promptId": "mwp3-075",
    "title": "Review: A board game café",
    "prompt": "A new board game café has opened in Manchester, offering drinks, snacks and hundreds of games. Write a review for a local city guide. Describe the atmosphere and menu, comment on the staff's game advice and the pricing, and say which customers would enjoy it most. Balance praise with at least one criticism and write at least 180 words.",
    "promptZh": "曼彻斯特新开了一家桌游咖啡馆，提供饮品、小吃和数百款桌游。请为本地城市指南写一篇评论。描述氛围和菜单，评价店员对游戏的建议以及定价，并说明它最适合哪类顾客。在肯定的同时至少提出一条批评，不少于180词。",
    "type": "review",
    "level": "B2",
    "topic": "a board game café",
    "topicZh": "桌游咖啡馆",
    "wordCount": 261,
    "essay": "The newest addition to Manchester's Northern Quarter is a board game café with two hundred games on the shelves, a short drinks menu and enough table space that you are not fighting for a box. I visited on a rainy Saturday with three friends.\n\nThe atmosphere is relaxed rather than precious. Long tables, soft lamps and a wall of games sorted by weight, from a ten-minute card game to a four-hour strategy epic, make it easy to settle in. The menu is small but good: flatbreads, brownies and a decent flat white. We waited twenty-five minutes for food at peak time, which is the one thing the café should fix.\n\nThe staff are its real asset. When we hesitated over a game, a waiter asked how many players we were and how much time we had, then recommended three titles and explained the rules in five minutes without taking over the table. That is a skill, not just enthusiasm.\n\nPrices are fair for the setting: four pounds per person for a two-hour table, then two pounds an hour, with drinks extra. A four-hour session with food cost us around twenty pounds each, less than a cinema ticket plus dinner.\n\nIt suits friends who want to talk rather than shout, families with teenagers and anyone new to the hobby. My only real criticism is the noise when the room fills; soundproofing or a quieter back room would help.\n\nI would go back, probably on a weekday evening, when the pace is slower and the best games are free. Four out of five.",
    "essayZh": "曼彻斯特北区的最新成员是一家桌游咖啡馆：书架上有两百款游戏，饮品单不长，桌面空间也足够，不必为一盒游戏争抢位置。我在一个下雨的周六和三位朋友去了那里。\n\n氛围轻松而不做作。长桌、柔和的台灯，以及按复杂度排列的一整面游戏墙，从十分钟的卡牌游戏到四小时的策略巨作，让人很容易安顿下来。菜单不大但不错：烤饼、布朗尼和一杯像样的馥芮白。高峰时我们等食物等了二十五分钟，这是店家最该改进的一点。\n\n店员才是它真正的资产。我们在一款游戏前犹豫时，一位服务员先问我们有几个人、有多少时间，然后推荐了三款，并用五分钟讲清规则，却没有接管整张桌子。这是一种能力，而不只是热情。\n\n就环境而言，价格公道：两人桌每人每小时四英镑，两小时后每小时两英镑，饮品另计。我们玩了四小时并吃了东西，每人花了大约二十英镑，比一张电影票加晚餐还便宜。\n\n它适合想聊天而不是喊话的朋友、带青少年的家庭，以及刚接触桌游的人。我唯一真正的批评是满座时的噪音；若能做隔音或辟出一间安静的后屋会更好。\n\n我会再去，大概会选工作日的晚上，那时节奏更慢，最好的游戏也空着。五星中的四星。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Covers atmosphere, menu, staff advice, pricing and audience, with a genuine criticism and a rating.",
        "commentZh": "涵盖氛围、菜单、店员建议、定价与适合人群，并提出真实批评与评分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Flows naturally from first impressions to food, staff, price, audience and verdict.",
        "commentZh": "从初印象到食物、店员、价格、人群与结论，推进自然。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Lively, idiomatic choices such as 'not fighting for a box' and 'a skill, not just enthusiasm'.",
        "commentZh": "not fighting for a box、a skill, not just enthusiasm 等表达生动地道。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good variety of structures; a couple of sentences begin in a similar 'It is...' pattern.",
        "commentZh": "句式多样，但个别句子都以相似的 It is 结构开头。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "评论内容齐全，氛围、菜单、店员、价格、适合人群都有涉及，批评（等餐二十五分钟、满座噪音）也没有回避。对店员讲规则“五分钟而不接管桌子”的描写具体，说明了服务的专业之处。价格信息清楚，并用电影票加晚餐作比较，便于读者判断。改进建议：可补充地铁站或营业时间等实用信息；开头“不争抢盒子”的表述略含圈内梗，可稍作解释。整体生动、平衡。"
  },
  {
    "id": "mws5-016",
    "promptId": "mwp3-076",
    "title": "Blog Post: Five ways to make a small balcony greener",
    "prompt": "Write a blog post for a sustainability website in Amsterdam titled \"Five ways to make a small balcony greener without spending much\". Give practical advice on light, containers, watering, choosing tough plants and sharing cuttings with neighbours. Keep each point short and specific, include one personal anecdote, and finish with a question that invites readers to comment. Write at least 180 words.",
    "promptZh": "请为阿姆斯特丹一个环保网站写一篇博客文章，标题为《不怎么花钱也能让狭小阳台更绿的五个办法》。就光照、容器、浇水、选择皮实植物以及与邻居分享插枝给出实用建议。每一点要简短具体，加入一则个人小故事，并在结尾用一个问题邀请读者留言。不少于180词。",
    "type": "blog-post",
    "level": "B2",
    "topic": "five ways to make a small balcony greener",
    "topicZh": "让狭小阳台更绿的五种方法",
    "wordCount": 301,
    "essay": "Five ways to make a small balcony greener without spending much\n\nWhen I moved into a flat with a balcony the size of a large table, I assumed gardening was out of the question. Three summers later, it holds herbs, a tomato plant and a surprising number of cuttings I did not pay for. Here is what actually worked.\n\n1. Watch the light before buying anything. Sit outside at three different times of day and note where the sun falls. A plant that needs full sun will sulk in a shaded corner, whatever the shop label promises.\n\n2. Choose containers carefully. Any pot needs holes at the bottom and a saucer underneath. Second-hand pots from markets cost almost nothing; a plastic crate lined with an old cloth works for herbs, and a larger pot keeps soil moist for longer than several small ones.\n\n3. Water less often, but check more often. Push a finger two centimetres into the soil before reaching for the watering can. In summer I water deeply every second morning; in winter, once a week is often enough.\n\n4. Start with tough plants. Mint, rosemary, chives and cherry tomatoes survive my forgetfulness far better than delicate flowers. Buy small plants from a local market and give them the biggest pot you can fit.\n\n5. Share cuttings with neighbours. A mint stem in a glass of water roots within two weeks. Last spring my neighbour Maria gave me three cuttings in return for watering her pots, and that mint has since travelled to four more balconies in the building.\n\nThe balcony is still small, but it is no longer empty, and none of it came from an expensive garden centre.\n\nWhat is growing on your balcony this year, and what would you recommend to someone starting with one pot?",
    "essayZh": "不怎么花钱也能让狭小阳台更绿的五个办法\n\n刚搬进一套阳台只有大餐桌那么大的公寓时，我以为园艺与自己无缘。三个夏天过去，阳台上有了香草、一株番茄，还有不少没花过钱的插枝。以下是我亲测有效的做法。\n\n一、买之前先观察光照。在一天中的三个不同时段到阳台坐坐，记下阳光落在哪里。需要全日照的植物放在阴角里只会无精打采，不管商店标签怎么承诺。\n\n二、认真挑容器。任何花盆底部都要有孔，下面要有托盘。市场上二手的盆几乎不花钱；铺了旧布的塑料筐可以种香草；一个大盆比好几个小盆更能保住水分。\n\n三、少浇水，多查看。伸手把两厘米深的手指插进土里，再决定要不要拿水壶。夏天我隔天早晨浇透一次；冬天一周一次往往就够了。\n\n四、从皮实的植物开始。薄荷、迷迭香、细香葱和樱桃番茄远比娇嫩的花更能承受我的健忘。在本地市场买小苗，给它们你能放下的最大的盆。\n\n五、和邻居分享插枝。薄荷的枝条泡在水杯里两周就能生根。去年春天，邻居玛丽亚用三根插枝换我帮她浇花，那株薄荷后来传到了楼里另外四个阳台。\n\n阳台仍然很小，但不再空荡，而且没有一样东西来自昂贵的园艺中心。\n\n今年你的阳台上种着什么？如果只从一个花盆开始，你会推荐什么？",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Delivers all five requested topics, a personal anecdote and a closing question, each point short and concrete.",
        "commentZh": "完成五个指定要点，加入个人故事与结尾提问，每点简短具体。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The numbered list is easy to scan and the anecdote sits naturally before the conclusion.",
        "commentZh": "编号列表便于浏览，个人故事自然地放在结论之前。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Practical vocabulary such as 'saucer', 'cuttings' and 'sulk'; mostly concrete, with a few generic phrases.",
        "commentZh": "saucer、cuttings、sulk 等词汇实用具体，个别短语略显笼统。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "A friendly register with accurate imperatives, conditionals and time clauses.",
        "commentZh": "语气亲切，祈使句、条件句与时间从句准确。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "博客文章紧扣标题中的“不花什么钱”，五点都落在实际做法上：先看光照、容器要有孔和托盘、手指探土再浇水、从皮实植物开始、与邻居交换插枝。玛丽亚插枝的故事自然，也让“分享”这一点有了人情味。结尾提问能引导留言。改进建议：第二点可说明二手花盆如何消毒；第四点提到的几种植物需水量不同，可再细分一句。语言亲切，长度合适。"
  },
  {
    "id": "mws5-017",
    "promptId": "mwp3-077",
    "title": "Blog Post: What a four-day week taught me",
    "prompt": "Write a blog post for a productivity website in Dublin describing what you learned from working a four-day week for three months. Explain how you reorganised meetings and deep work, one thing that became harder rather than easier, and what you would do differently in a different job. Use a conversational but thoughtful tone, and write at least 200 words.",
    "promptZh": "请为都柏林一个效率网站写一篇博客文章，讲述你实行四天工作制三个月所学到的东西。说明你如何重新安排会议和深度工作，哪件事变得比想象中更难，以及如果在另一份工作中你会如何调整。语气亲切而有思考，不少于200词。",
    "type": "blog-post",
    "level": "C1",
    "topic": "what a four-day week taught me",
    "topicZh": "四天工作制教会我的事",
    "wordCount": 267,
    "essay": "What a four-day week taught me\n\nI spent three months working four days a week at a small design studio in Dublin, with the same pay and the same projects. I expected a shorter week to feel like a reward. Instead it felt like a discipline, and I learned more about how I work than I had in the previous two years.\n\nThe first change was meetings. With one day fewer, any meeting that could be an email became an obvious waste. We cut our weekly status meeting to fifteen minutes, moved updates into a shared document, and protected Tuesday and Wednesday mornings for deep work. The rule was simple: if the meeting does not need a conversation, cancel it.\n\nThe second change was how I handled deep work. I stopped trying to do difficult tasks in the gaps between messages. Four hours of quiet work, twice a day, was more than I used to manage in a full week of scattered attention.\n\nOne thing became harder rather than easier: client communication. Clients worked five days, and a question on my day off waited until Monday, sometimes for an urgent decision. We solved it with a rota, with one person on call each Friday, but I underestimated how much coordination that would cost.\n\nIf I did this in a different job, I would change two things. I would agree the on-call rota before starting, and I would measure results, not hours, from the first week.\n\nThe four-day week did not make me lazy. It made me less willing to pretend that busyness is the same as work.",
    "essayZh": "四天工作制教会我的事\n\n我在都柏林一家小型设计工作室每周工作四天，持续了三个月，薪酬和项目都没有变化。我原以为更短的每周工作时长会像一种奖励，结果它更像一种纪律；我对自己的了解，比过去两年还要多。\n\n第一个变化是会议。少了一天，任何本可以用邮件代替的会议都显得浪费。我们把每周例会压缩到十五分钟，把进展移到共享文档里，并把周二和周三上午留给深度工作。规则很简单：不需要对话的会议，就取消。\n\n第二个变化是我对待深度工作的方式。我不再试图在消息的间隙处理难题。每天两次、每次四小时的安静工作，比我过去在零散注意力中整整一周完成的还要多。\n\n有一件事反而变得更难，而不是更简单：与客户沟通。客户工作五天，而我休息日收到的问题要等到周一，有时还是紧急决定。我们用轮值解决了它，每周五由一人待命，但我低估了协调的成本。\n\n如果在另一份工作中再来一次，我会改两件事：在开始前就把轮值安排谈妥；从第一周起就衡量结果，而不是工时。\n\n四天工作制并没有让我变懒，它只是让我更不愿意假装忙碌就等于工作。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Reflects on meetings, deep work, one difficulty and future adjustments, all grounded in a three-month experience.",
        "commentZh": "围绕三个月经历，反思会议、深度工作、一处难点与将来的调整。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "A clear narrative arc from expectation to lesson, with short paragraphs that suit a blog.",
        "commentZh": "从期待到教训，叙事弧线清晰，短段落适合博客。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Thoughtful, idiomatic language such as 'scattered attention' and 'busyness is the same as work'.",
        "commentZh": "scattered attention、busyness is the same as work 等表达既有思考又地道。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Natural mix of past narrative, would-conditionals and short emphatic sentences.",
        "commentZh": "过去叙事、would 条件句与简短强调句搭配自然。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章没有把四天工作制写成万能良方，而是落在具体变化上：会议被压缩、深度工作被保护，客户沟通反而更难。轮值这一细节诚实，也说明作者在做真实的工作，而不是度假。结尾“忙碌不等于工作”回扣主题，简洁有力。改进建议：可以补充一点数据，例如会议时长减少了多少；客户沟通的困难也可举例说明。整体语调亲切而有思考。"
  },
  {
    "id": "mws5-018",
    "promptId": "mwp3-078",
    "title": "Speech: Thanking volunteers at a sports club",
    "prompt": "You are the president of a community sports club in Perth. At the annual dinner, deliver a short speech thanking the volunteers who coach teams, run the canteen and maintain the grounds. Mention two or three specific contributions, explain why they matter to members, and invite more people to help next season. Write at least 180 words. Use a warm, inclusive tone.",
    "promptZh": "你是珀斯一家社区体育俱乐部的主席。在年度晚宴上，请发表一段简短演讲，感谢教练、食堂运营和场地维护的志愿者。提到两三项具体贡献，说明它们对会员为何重要，并邀请更多人在下个赛季提供帮助。不少于180词。语气温暖且包容。",
    "type": "speech",
    "level": "B2",
    "topic": "thanking volunteers at a sports club",
    "topicZh": "体育俱乐部感谢志愿者",
    "wordCount": 251,
    "essay": "Good evening, everyone.\n\nAs president of the club, I am delighted to see so many of you at our annual dinner, and I want to spend a few minutes on the people who make this club work: our volunteers.\n\nFirst, our coaches. Every Tuesday and Saturday they arrive before the players, carry bags of equipment and stay after training to talk to a child who is worried about Sunday's match. This season they coached twenty-six teams, often two evenings a week after their own day's work.\n\nSecond, the canteen team. They serve tea and hot food in all weathers and quietly remember which parent is waiting for chemotherapy, which player has an allergy and which child needs a free sandwich. They raise money for kit, and they keep us together.\n\nThird, the grounds team. They mow, mark lines and repair the changing rooms. When the storm in March brought down a fence, they rebuilt it in a weekend so that the junior tournament could go ahead.\n\nThese contributions matter because a sports club is not only about winning. It is about belonging, and volunteers create the welcome that makes a child come back.\n\nNext season we need more help: an hour on a Saturday, a lift for away games or a few evenings a year. If you can give any of these, please speak to me or sign the list by the door.\n\nPlease join me in thanking our volunteers. To the club, and to the people who hold it together!",
    "essayZh": "大家晚上好。\n\n作为俱乐部主席，我很高兴在年度晚宴上见到这么多熟悉的面孔，也想花几分钟谈谈让这个俱乐部运转起来的人：我们的志愿者。\n\n首先是教练。每周二和周六，他们比队员更早到场，扛着器材袋，训练结束后还留下来和一个为周日比赛担心的孩子聊天。本赛季他们带了二十六支队伍，常常是在自己上完一天班之后，每周再付出两个晚上。\n\n其次是食堂团队。他们无论天气如何都供应热茶热饭，还默默记得哪位家长在等化疗消息、哪位球员有过敏、哪个孩子需要一个免费的三明治。他们为队服筹款，也把我们凝聚在一起。\n\n第三是场地维护团队。他们割草、画线、修补更衣室。三月的那场风暴吹倒了围栏，他们用一个周末就重建起来，让青少年锦标赛得以照常举行。\n\n这些贡献之所以重要，是因为体育俱乐部不只是关于输赢。它关乎归属感，而志愿者创造的欢迎，让孩子愿意一再回来。\n\n下个赛季我们需要更多帮助：周六的一个小时、送客场的一趟车，或一年几个晚上。如果你能付出其中任何一样，请来找我，或在门口的名单上签名。\n\n请大家和我一起感谢我们的志愿者。为俱乐部，也为那些把俱乐部凝聚在一起的人！",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Names three volunteer groups with specific contributions, links them to members, and invites more help.",
        "commentZh": "点出三类志愿者及其具体贡献，联系到会员，并邀请更多人参与。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The speech has a clear spoken structure: greeting, three thanks, meaning, invitation, toast.",
        "commentZh": "演讲结构清楚：问候、三组感谢、意义、邀请、祝酒。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Warm, natural phrasing such as 'in all weathers' and 'hold it together'; a few phrases are conventional.",
        "commentZh": "in all weathers、hold it together 等措辞温暖自然，个别表达较为常规。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Direct address, imperatives and relative clauses are accurate and easy to deliver aloud.",
        "commentZh": "呼语、祈使句与关系从句准确，也便于现场朗读。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "演讲的语气温暖而包容，三组志愿者各有具体画面：教练留下来安慰孩子、食堂记得化疗中的家长、场地组周末重建围栏。这些细节比空泛的“感谢所有志愿者”更打动人。从感谢到“归属感”的意义，再到邀请和祝酒，结构完整，也适合口头表达。改进建议：可以点出几个人的名字以增强现场感；邀请部分可说明具体联系方式或报名表位置。整体真挚、得体。"
  },
  {
    "id": "mws5-019",
    "promptId": "mwp3-079",
    "title": "Speech: Accepting an award for a community garden",
    "prompt": "You coordinate a community garden project in Toronto that has won a civic award for neighbourhood improvement. Write an acceptance speech for the awards ceremony. Thank the volunteers and partner organisations, explain one concrete change the garden has brought to the area, acknowledge one challenge that remains, and invite the city to support similar projects elsewhere. Write at least 220 words.",
    "promptZh": "你在多伦多协调一个社区花园项目，该项目因改善街区获得了市民奖项。请为颁奖典礼写一篇领奖致辞。感谢志愿者和合作组织，说明花园给这一带带来的一项具体改变，承认仍存在的一项挑战，并呼吁这座城市支持其他地方的类似项目。不少于220词。",
    "type": "speech",
    "level": "C1",
    "topic": "accepting an award for a community garden",
    "topicZh": "为社区花园领奖致辞",
    "wordCount": 257,
    "essay": "Ladies and gentlemen, members of the jury,\n\nOn behalf of everyone at the Willow Street garden project, thank you for this award. A garden looks like the work of a few people, but this one has been built by many: the volunteers who dig and water, the neighbours who donate seeds, the library that lends us its meeting room, and the two schools whose students paint our signs.\n\nI want to name one concrete change. Three years ago, the corner of Willow Street and Fifth Avenue was an empty lot used for dumping. Today it has twelve raised beds, a bench under a plum tree, and the only shaded place to sit within a ten-minute walk for parents waiting at the school gate. Last autumn we harvested four hundred kilograms of vegetables, and every basket went to families in the building next door.\n\nI should also acknowledge what remains difficult. Our water supply depends on a single tap shared with the parking garage, and the lease is renewed only two years at a time. Volunteers are generous, but they are tired, and we cannot promise that the garden will survive without stable support.\n\nThat is my invitation to the city. We are grateful for this award, but we are asking for something more useful: a longer lease, a second water connection and a small fund so that similar projects in other neighbourhoods can start. The model works. It deserves a chance to last.\n\nThank you again, on behalf of all of us who get our hands dirty.",
    "essayZh": "女士们、先生们，各位评委：\n\n我代表柳树街花园项目的全体成员，感谢你们颁发这个奖项。花园看起来像是少数人的成果，但这一座是由许多人共同建成的：挖土浇水的志愿者、捐赠种子的邻居、借出会议室的图书馆，以及为我们画标牌的两所学校的学生。\n\n我想说一项具体的改变。三年前，柳树街与第五大道的街角还是一块被用来倾倒垃圾的空地。如今那里有十二个抬高花坛、梅树下的一条长椅，还是学校门口等候的家长步行十分钟范围内唯一有遮阴的坐处。去年秋天我们收获了四百公斤蔬菜，每一篮都送到了隔壁楼里的家庭手中。\n\n我也要承认仍然困难的地方。我们的水源依赖与停车场共用的一只水龙头，租约每次只续两年。志愿者们很慷慨，但他们也疲惫，我们无法保证在没有稳定支持的情况下花园能继续存在。\n\n这就是我对这座城市的邀请。我们感激这个奖项，但我们更希望得到真正有用的东西：更长的租期、第二个水源接口，以及一小笔基金，让其他街区的类似项目也能起步。这个模式行之有效，它理应有机会延续下去。\n\n再次感谢各位，代表所有亲手沾过泥土的人。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Thanks partners, names a concrete change with figures, admits a remaining challenge and invites city support.",
        "commentZh": "感谢合作方，用数据说明具体改变，承认遗留挑战，并呼吁城市支持。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The speech balances celebration, evidence and a request; transitions are smooth and spoken in register.",
        "commentZh": "致辞在庆祝、证据与请求之间平衡，过渡流畅，适合口头表达。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Effective phrases such as 'an empty lot used for dumping' and 'a chance to last'.",
        "commentZh": "an empty lot used for dumping、a chance to last 等表达有效。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied sentence lengths and accurate relative clauses give the speech a natural rhythm.",
        "commentZh": "长短句结合，关系从句准确，使致辞有自然的节奏。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "领奖致辞不落俗套：先感谢合作方，再用具体数据（十二个花坛、四百公斤蔬菜）说明改变，随后坦率提出水源与租约的困难，最后把奖项转化为对城市的请求。这种“感谢但不客套”的结构很有说服力。校园门口家长的细节也让改变可感。改进建议：可点名感谢一两位关键志愿者；请求部分若能给出类似项目的大致启动成本，会更具可行性。整体成熟温暖。"
  },
  {
    "id": "mws5-020",
    "promptId": "mwp3-080",
    "title": "Notice: A library closure for repairs",
    "prompt": "A public library in Brighton will close for two weeks in August while its roof is repaired. Write a notice to be displayed at the entrance and posted online. Inform library users of the dates, explain how to return books and collect reserved items during the closure, and mention temporary opening hours at a nearby branch. Write at least 120 words and include a heading.",
    "promptZh": "布莱顿一家公共图书馆将在八月因屋顶维修闭馆两周。请写一则张贴在入口并发布到网上的通知。告知读者闭馆日期，说明闭馆期间如何还书和领取预约图书，并提到附近分馆的临时开放时间。不少于120词，并加上标题。",
    "type": "notice",
    "level": "B1",
    "topic": "a library closure for repairs",
    "topicZh": "图书馆因维修闭馆",
    "wordCount": 266,
    "essay": "Library Closure for Roof Repairs\n\nFrom Monday 3 August to Sunday 16 August, the Central Library on North Road will be closed while the roof is repaired. We are sorry for the inconvenience and expect to reopen on Monday 17 August at 9 a.m.\n\nReturning books: the outdoor return box at the front entrance will stay open throughout the closure. We are extending all loans by three weeks, so nothing will be overdue, and no fines will be charged for items returned during this period.\n\nReserved items: books and other items you have reserved can be collected from the temporary desk at the Jubilee Branch, 2 Market Street, from 10 a.m. to 4 p.m., Monday to Saturday. Please bring your library card or a photo ID. Items will be held for ten days after you receive the notice that they are ready.\n\nTemporary opening hours at Jubilee Branch: Monday to Friday 9 a.m. to 6 p.m., Saturday 10 a.m. to 4 p.m. The branch is a fifteen-minute walk from the Central Library, and bus 24 stops outside. Twenty study desks are available there during these hours, and the reading room is usually quiet before noon.\n\nOnline services remain available: e-books, audiobooks and the study database can be used with your card at any time. Our staff can also help you renew a card by phone, and a librarian answers calls during opening hours.\n\nIf you need help, please call 01273 555 010 or email library@brighton.gov.uk. We apologise for the disruption and thank you for your patience.",
    "essayZh": "图书馆因屋顶维修闭馆通知\n\n从八月三日周一至八月十六日周日，北路的中央图书馆将因屋顶维修闭馆。由此带来的不便，我们深表歉意，并预计于八月十七日周一上午九点重新开放。\n\n还书：正门外的还书箱在闭馆期间照常开放。所有借阅期限顺延三周，因此不会有逾期，此期间归还的物品也不会产生罚款。\n\n预约图书：您预约的图书及其他资料可于周一至周六上午十点至下午四点，到朱比利分馆（市场街二号）的临时服务台领取。请携带借书证或带照片的身份证件。收到可取通知后，物品将为您保留十天。\n\n朱比利分馆临时开放时间：周一至周五上午九点至下午六点，周六上午十点至下午四点。该分馆距中央图书馆步行十五分钟，24 路公交车停靠门外。开放时间内那里有二十个自习座位，阅览室在中午前通常很安静。\n\n线上服务照常：电子书、有声书和学习数据库随时可用您的借书证访问。工作人员也可以通过电话帮您续办借书证，开放时间内有馆员接听电话。\n\n如需帮助，请致电 01273 555 010 或发送邮件至 library@brighton.gov.uk。对由此造成的不便，我们再次致歉，并感谢您的耐心。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Includes a heading, dates, how to return and collect items, and nearby branch hours.",
        "commentZh": "包含标题、日期、还书与取书方式，以及附近分馆的开放时间。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Short labelled paragraphs let readers find the information they need at a glance.",
        "commentZh": "带提示词的短段落让读者一眼找到需要的信息。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Clear public-service vocabulary such as 'reserved items', 'photo ID' and 'reopen'.",
        "commentZh": "reserved items、photo ID、reopen 等公共服务用语清楚。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Mostly simple, accurate sentences appropriate for a notice; a few could be shorter.",
        "commentZh": "以简单准确的句子为主，适合通知文体；个别句子可以更短。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "通知信息齐全，标题醒目，日期、还书、取书、分馆时间与联系方式都写到了。借阅期限顺延三周、不收罚款的说明体贴读者；分馆的步行距离与公交线路也很实用。改进建议：可将最关键的两句（闭馆日期、重新开放日）放在更显眼的位置或加粗；取书需带证件与保留十天的规定可以合成一条，更易读。语言清楚，适合公告场合。"
  },
  {
    "id": "mws5-021",
    "promptId": "mwp3-081",
    "title": "Leaflet: Preparing for a heatwave",
    "prompt": "A health centre in Seville wants to give older residents clear advice during a summer heatwave. Write the text for a short leaflet titled \"Staying safe in hot weather\". Include simple tips on drinking water, keeping rooms cool, when to avoid going outside, and warning signs that need medical help. Use short paragraphs and clear language, and write at least 150 words.",
    "promptZh": "塞维利亚一家健康中心希望在夏季热浪期间给年长居民提供清楚的建议。请为一本标题为《高温天气如何保持安全》的简短宣传单撰写文字。包含关于喝水、保持室内凉爽、何时避免外出以及需要就医的警示信号的简单提示。使用短段落和清晰语言，不少于150词。",
    "type": "leaflet",
    "level": "B2",
    "topic": "preparing for a heatwave",
    "topicZh": "应对热浪",
    "wordCount": 270,
    "essay": "Staying safe in hot weather\n\nHot days can be dangerous, especially for older people. Please read this page and keep it near the telephone.\n\nDrink water before you feel thirsty. Aim for one glass every hour while you are awake. Tea, coffee and soup count, but water is best, and very cold drinks are not necessary. If your doctor has told you to limit fluids, follow that advice and call them on hot days.\n\nKeep rooms cool. Close the curtains on the sunny side in the morning, and open windows at night when the air outside is cooler. A wet towel in front of an open window helps. Use the oven less often, and spend the afternoon in the coolest room in the house.\n\nAvoid going outside between 1 p.m. and 6 p.m., when the heat is strongest. If you must go out, wear a hat, take a bottle of water, walk in the shade and keep to short distances. Do not do heavy housework or gardening at midday.\n\nWatch for warning signs: dizziness, a headache that does not go away, sickness, confusion, or skin that is hot and dry. If you or a neighbour has these symptoms, move to a cool place, drink water slowly, and call the health centre on 955 010 020. If someone faints or is difficult to wake, call 112 immediately.\n\nPlease check on a neighbour who lives alone. A short visit and a glass of water can be the best help on a hot day. If you live alone, agree with a neighbour to knock twice a day during very hot weather.",
    "essayZh": "高温天气如何保持安全\n\n炎热的日子可能很危险，对年长者尤其如此。请读完这一页，并把它放在电话旁边。\n\n不要等到口渴才喝水。清醒时争取每小时喝一杯。茶、咖啡和汤也算，但白水最好，也不必喝很冰的饮料。如果医生要求你限制饮水，请遵照医嘱，并在高温天给他们打电话。\n\n让房间保持凉爽。早晨拉上向阳一侧的窗帘，夜里室外更凉时再开窗。在开着的窗前挂一条湿毛巾也有帮助。少用烤箱，下午待在家里最凉快的房间。\n\n下午一点到六点最热，尽量避免外出。如果必须出门，请戴帽子、带一瓶水、走阴凉处，路程要短。中午不要做繁重的家务或园艺。\n\n留意警示信号：头晕、持续不退的头痛、恶心、意识混乱，或皮肤发烫发干。如果你或邻居出现这些症状，请转移到凉爽处，慢慢喝水，并拨打 955 010 020 联系健康中心。若有人昏倒或难以叫醒，请立即拨打 112。\n\n请顺道看望独居的邻居。一次短暂的探访和一杯水，也许就是高温天里最好的帮助。如果你独自居住，不妨和邻居约好，在酷热天里每天敲两次门。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Covers water, cooling rooms, avoiding the hottest hours and warning signs, with emergency numbers.",
        "commentZh": "涵盖喝水、降温、避开最热时段与警示信号，并给出急救电话。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Each short paragraph handles one topic, so a worried reader can find advice quickly.",
        "commentZh": "每个短段落只讲一件事，焦虑的读者也能迅速找到建议。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Plain, accessible language appropriate for older readers; few technical terms.",
        "commentZh": "语言平实易懂，适合年长读者，几乎没有专业术语。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Short imperatives and conditionals are accurate and easy to follow aloud.",
        "commentZh": "简短祈使句与条件句准确，朗读时也容易理解。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "宣传单面向年长读者，句子短、信息具体，喝水、降温、避开午后高温、警示信号四块都讲到了，还给出健康中心与急救电话，实用性很强。建议独居邻居互相关照的结尾温暖，也让传单不只是信息清单。改进建议：警示信号可以用项目符号分列，方便快速扫读；可补充中暑时“不要大量喝冰水”等细节。语言清楚得体。"
  },
  {
    "id": "mws5-022",
    "promptId": "mwp3-082",
    "title": "CET-4 Writing: A letter to a roommate about saving electricity",
    "prompt": "Suppose you are a university student in Wuhan. Your roommate often leaves the lights, air conditioner and computer on when leaving the dormitory. Write a letter to your roommate. In your letter: describe the problem politely, explain why saving electricity matters, and suggest two practical habits you can share. Write about 120 words. Begin with \"Dear Roommate,\" and sign off as \"Li Hua\".",
    "promptZh": "假设你是武汉的一名大学生。你的室友离开宿舍时常不关灯、空调和电脑。请给室友写一封信。信中需要：礼貌地说明问题，解释节约用电为何重要，并提出两个可以共同养成的实用习惯。写约120词。以“Dear Roommate,”开头，署名“李华”。",
    "type": "cet4",
    "level": "B1",
    "topic": "a letter to a roommate about saving electricity",
    "topicZh": "给室友写关于省电的信",
    "wordCount": 266,
    "essay": "Dear Roommate,\n\nI hope you are well. I want to talk about something small that has been on my mind: the lights, the air conditioner and the computer are often left on when you leave the dormitory. I am not angry, and I know it is easy to forget when you are in a hurry, but I would like us to find a way to change it together. I am writing this note rather than bringing it up late at night, because I want us to stay friends.\n\nSaving electricity matters for two reasons. First, our monthly bill is split between us, and last month it was higher than I expected; a small change would help both of our budgets. Our share came to 180 yuan, about forty more than the month before. Second, much of the electricity here comes from coal, so every hour of waste adds to air pollution in the city and to the emissions that make summers hotter.\n\nCould we try two simple habits? One: before leaving, each of us checks the three switches - lights, air conditioner and desk sockets. Two: we agree that the last person out turns everything off, and we leave a small note on the door as a reminder. I am happy to check as well, since I leave later on most mornings.\n\nIf you have a different idea, let us talk this evening. I would rather find a solution we both find easy than leave notes that feel like blame. I think these habits would also make our room nicer to live in.\n\nBest wishes,\nLi Hua",
    "essayZh": "亲爱的室友：\n\n希望你一切都好。我想谈一件一直放在心上的小事：你离开宿舍时，灯、空调和电脑常常还开着。我没有生气，也知道匆忙时很容易忘记，但我希望我们能一起想办法改变。我没有在深夜当面提这件事，而是写下这张便条，是因为我很珍惜我们的友谊。\n\n节约用电有两个原因。第一，每月电费由我们分摊，上个月比我预想的高，一点改变就能帮到我们两个人的预算。我们分摊的部分是 180 元，比前一个月多了约四十元。第二，这里的电很大一部分来自煤炭，每浪费一小时，都会加重城市的空气污染，也增加让夏天更热的排放。\n\n我们能不能试试两个简单的习惯？其一：离开前，我们各自检查“三件事”——灯、空调和桌上的插座。其二：我们说好，最后离开的人负责全部关掉，并在门上留一张小纸条提醒。大多数早晨我走得晚，我也愿意多负责检查。\n\n如果你有别的想法，我们今晚聊聊。我更愿意找一个双方都觉得轻松的办法，而不是留下让人觉得像责备的纸条。我想，这些习惯也会让我们的宿舍住起来更舒服。\n\n祝好，\n李华",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Describes the problem politely, gives two reasons for saving electricity and proposes two shared habits.",
        "commentZh": "礼貌说明问题，给出两个省电理由，并提出两个共同习惯。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The letter moves from concern to reasons to suggestions to an invitation to talk; it reads naturally.",
        "commentZh": "信从关切到理由、建议，再到邀请沟通，读来自然。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Appropriate everyday vocabulary such as 'split between us' and 'three switches'; mostly accurate.",
        "commentZh": "split between us、three switches 等日常词汇使用恰当，总体准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Simple and compound sentences are clear; some conditionals and one dash structure are handled well.",
        "commentZh": "简单句与并列句清楚，条件句与破折号结构处理得当。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "信件语气友好，先说明“我没有生气”，再谈电费与环境，避免了指责式沟通。两个建议都可执行：出门检查三件事、最后离开者负责关灯并留纸条。作者还主动提出自己多检查，显得公平。改进建议：可以补充一个具体数字，例如上月电费是多少；结尾若能约一个具体时间讨论，会更有效。整体是一封得体、真诚的室友信。"
  },
  {
    "id": "mws5-023",
    "promptId": "mwp3-083",
    "title": "CET-4 Writing: The habit of reading every day",
    "prompt": "Write a short essay for an English corner in Nanjing on the topic \"Why I try to read every day\". Explain two benefits you have noticed from daily reading, give a concrete example from your own life, and suggest one simple way for busy students to read more. Write about 130 words and use clear paragraphs.",
    "promptZh": "请为南京一个英语角写一篇短文，题目是《为什么我尽量每天阅读》。说明你在每日阅读中注意到的两点好处，举一个自己生活中的具体例子，并给忙碌的学生提出一个增加阅读量的简单方法。写约130词，段落清晰。",
    "type": "cet4",
    "level": "B1",
    "topic": "the habit of reading every day",
    "topicZh": "每天阅读的习惯",
    "wordCount": 261,
    "essay": "Why I try to read every day\n\nReading every day is not a habit I was born with. For a long time I read only before exams, and then I closed my books for months. Since last year, however, I have tried to read at least twenty pages a day, and I have noticed two clear benefits.\n\nThe first is a calmer mind. After a day of messages and short videos, a book asks for a different kind of attention. Even fifteen minutes of reading in the evening helps me sleep better, because I am not staring at a screen before bed. I also remember more of what I read in the morning than what I scroll at night.\n\nThe second is better English. I meet words in stories before I meet them in class, and context makes them easier to remember. Last month I read a short novel about a family in Dublin. In one chapter I found both \"mortgage\" and \"awkward\", wrote them in my notebook, and still remember them because I remember the scene.\n\nFor busy students, my suggestion is simple: keep a book wherever you wait. Read two pages while the bus comes, or while your noodles cook. Two pages a day is more than seven hundred pages a year - far more than most people read. If you are too busy for a book, start with a magazine article; the habit matters more than the length.\n\nReading daily has not made me a different person, but it has made my evenings quieter and my English less nervous.",
    "essayZh": "为什么我尽量每天阅读\n\n每天阅读不是我天生的习惯。很长一段时间里，我只在考试前读书，考完就几个月不碰。去年起，我尽量每天读至少二十页，也确实注意到了两点好处。\n\n第一是心更安静。经过一天的消息和短视频，书要求另一种注意力。晚上哪怕只读十五分钟，我也睡得更香，因为睡前没有盯着屏幕。而且，早上读的东西比晚上刷的内容记得更牢。\n\n第二是英语更好。我在故事里先遇到单词，再在课堂上遇到它们，语境让记忆更容易。上个月我读了一本关于都柏林一个家庭的短篇小说。有一章里同时出现了 mortgage 和 awkward，我把它们记在本子上，现在还记得，因为我记得那个场景。\n\n对忙碌的学生，我的建议很简单：哪里需要等待，就在哪里放一本书。等公交时读两页，或者煮面时读两页。每天两页，一年就是七百多页，比大多数人读得都多。如果实在忙得没时间读书，就从一篇杂志文章开始；习惯比篇幅更重要。\n\n每日阅读没有让我变成另一个人，但让我的夜晚更安静，让我的英语少了些紧张。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Explains two benefits, gives a concrete personal example and one simple suggestion for busy students.",
        "commentZh": "说明两点好处，举出具体个人例子，并给忙碌学生一条简单建议。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Clear paragraphs for the two benefits, the example and the suggestion; the ending returns to the title.",
        "commentZh": "两点好处、例子与建议分段清楚，结尾回扣标题。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Natural everyday vocabulary such as 'calmer mind' and 'nervous English'; a few words are general.",
        "commentZh": "calmer mind、nervous English 等表达自然，个别词较为笼统。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Accurate present and past tenses with some variety; a couple of long sentences could be split.",
        "commentZh": "现在时与过去时准确且有一定变化，个别长句可以拆开。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "短文围绕“每天阅读”讲了两个真实好处：心更安静、英语更好。都柏林小说的例子具体，用记住场景来解释记住单词，比空说“多读有帮助”更有说服力。“哪里等待就在哪里放书”的建议也很实用。改进建议：第二段可补充睡前不刷手机的对照；结尾的“少些紧张”可以再具体一点，例如敢在英语角开口。整体真诚、清楚。"
  },
  {
    "id": "mws5-024",
    "promptId": "mwp3-084",
    "title": "CET-6 Writing: The value of learning a practical trade",
    "prompt": "Write an essay for a career fair in Shenzhen on the topic \"Practical trades deserve more respect\". Discuss why skilled trades such as electricians, cooks and carpenters are essential, explain one reason they are sometimes undervalued, and argue how schools and employers could change this. Write about 160 words and support your points with examples.",
    "promptZh": "请为深圳一场招聘会写一篇短文，题目是《实用手艺值得更多尊重》。讨论电工、厨师、木匠等技术工种为何不可或缺，说明它们有时被低估的一个原因，并论述学校和企业可以如何改变这种状况。写约160词，并用例子支持观点。",
    "type": "cet6",
    "level": "B2",
    "topic": "the value of learning a practical trade",
    "topicZh": "学习一门实用手艺的价值",
    "wordCount": 267,
    "essay": "Practical trades deserve more respect\n\nAt a career fair in Shenzhen, the tables for software companies were crowded, while the table for a welding school had three visitors. This is a familiar scene in many countries, and it is a mistake. Skilled trades such as electricians, cooks and carpenters are essential: someone must repair the wiring in a hospital, cook safe food for a school, and build the furniture in our homes.\n\nI think these jobs are undervalued for a simple reason: they are often judged by degrees rather than by results. Parents and teachers tell students that a university diploma is the only respectable route, so many talented people who prefer working with their hands feel that they have failed. Yet a skilled electrician may earn as much as a junior office worker, start a business, and never worry about losing their job to a spreadsheet. In a shortage of skilled labour, treating these jobs as a last resort also wastes talent.\n\nSchools and employers could change this in practical ways. Schools could invite tradespeople into career lessons and offer short workshops, so that a fourteen-year-old can try carpentry before choosing subjects. Employers could offer paid apprenticeships with clear certificates and a path to supervision, and they could show wages honestly in their advertisements.\n\nA society needs surgeons and poets, but it also needs the people who keep the lights on. We should thank them by giving their training the same attention we give a university application. Every time we treat a technician's training as seriously as a degree, that sentence becomes a little more true.",
    "essayZh": "实用手艺值得更多尊重\n\n在深圳一场招聘会上，软件公司的展位排着队，而一所焊接学校的展位只来了三个人。这在许多国家都是熟悉的场景，却是一种错误。电工、厨师、木匠等技术工种不可或缺：总得有人修医院的电线、为学校做安全的饭菜、打造我们家里的家具。\n\n我认为这些工作被低估有一个简单原因：人们常用学历而不是成果来评判它们。父母和老师告诉学生，大学文凭才是唯一体面的道路，于是许多更愿意动手的能干之人觉得自己“失败了”。可一位熟练电工的收入也许不低于初级白领，还能自己创业，也不必担心被一张表格取代。在技术工人短缺的当下，把这些职业当作“退路”也是浪费人才。\n\n学校和企业可以用实际的方式改变这一点。学校可以请技术工人走进职业课程，开设短期工作坊，让十四岁的学生在中考选科前先试一试木工。企业可以提供带薪学徒岗位，配套清晰的证书和通往管理的路径，并在招聘广告中如实写出薪资。\n\n社会需要外科医生和诗人，但也需要那些让灯一直亮着的人。我们感谢他们的方式，应当是像重视大学申请一样重视他们的职业培训。每当我们把技工的培训看得和学位一样重要，这句话就更接近现实一点。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Explains why trades are essential, identifies a reason for their low status and proposes concrete school and employer changes.",
        "commentZh": "说明技术工种为何必要，指出被低估的原因，并提出学校与企业的具体改变。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "A vivid opening example leads to a clear thesis; each paragraph adds one step to the argument.",
        "commentZh": "开头的鲜明例子引出论点，每段为论证增加一步。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Appropriate terms such as 'apprenticeship', 'supervision' and 'judged by degrees'; some repetition of 'practical'.",
        "commentZh": "apprenticeship、supervision、judged by degrees 等表达恰当，但 practical 略有重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied structures, including a colon list and conditionals, are used accurately.",
        "commentZh": "冒号列举与条件句等结构多样且准确。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章以一个招聘会的对比开头，画面感强，也立刻点出问题。论证分成三块：技术工种为何必要、为何被低估（以学历而非成果评判）、学校与企业能做什么。电工收入与创业的例子使“被低估”不再是口号。改进建议：学校措施可补充课程时间安排，企业措施可举一个已有成功项目的例子；结尾把“让灯一直亮着”与“重视职业培训”连起来，已经很有力。整体观点清楚，语言准确。"
  },
  {
    "id": "mws5-025",
    "promptId": "mwp3-085",
    "title": "CET-6 Writing: Whether short videos harm deep reading",
    "prompt": "Write an essay for a debate club in Tianjin on the question \"Do short videos make it harder for young people to read deeply?\" Take a clear position, support it with two reasons, and consider one counterargument. You may refer to your own reading habits or those of classmates. Write about 180 words.",
    "promptZh": "请为天津一个辩论社写一篇短文，题目是《短视频是否让年轻人更难深度阅读？》。表明明确立场，用两条理由支持，并考虑一种反方观点。可以提及你自己或同学的阅读习惯。写约180词。",
    "type": "cet6",
    "level": "B2",
    "topic": "whether short videos harm deep reading",
    "topicZh": "短视频是否损害深度阅读",
    "wordCount": 259,
    "essay": "Do short videos make it harder for young people to read deeply?\n\nIn my school, a ten-minute break is often spent scrolling, and I am not innocent. I believe short videos do make deep reading harder, though not because the medium is evil.\n\nThe first reason is attention. A video rewards us every few seconds with a joke or a change of scene. A book often gives nothing for a page and then a whole idea. If we are trained to expect a reward every ten seconds, the first quiet chapter feels boring, and we stop before the reward arrives. The clips are short, but the minutes add up: twenty clips of thirty seconds is already ten minutes.\n\nThe second reason is habit. Time that was once filled with a book is now filled with clips, not because we chose them over reading, but because they are always within reach. A classmate told me she had not finished a novel in a year, although she still wanted to.\n\nHowever, the counterargument is fair: short videos can introduce us to books. I found two of my favourite authors through a thirty-second recommendation, and I know students who read more because a video made a topic interesting. The problem is not video itself, but using it as the only input.\n\nMy reading habits are not perfect, but one rule helps: I keep the phone in another room for twenty minutes before I open a book. Deep reading is not a talent; it is a practice, and it needs a little protection.",
    "essayZh": "短视频是否让年轻人更难深度阅读？\n\n在我们学校，十分钟的课间常被刷视频占满，我自己也不例外。我认为短视频确实让深度阅读更难，但原因并不是这种媒介本身邪恶。\n\n第一个理由是注意力。视频每隔几秒就用一个笑点或一个场景变化奖励我们；书往往一整页什么也不给，然后突然给出一个完整的想法。如果我们习惯了每十秒就有回报，开头的安静章节就显得无聊，我们往往在回报到来之前就合上了书。短视频虽短，分钟数却会累积：二十条三十秒的视频，就是十分钟。\n\n第二个理由是习惯。过去用来读书的时间，现在被短视频填满，不是因为我们主动选择了它而不是阅读，而是因为它触手可及。一位同学告诉我，她一年没读完一本小说了，可她其实仍然想读。\n\n不过，反方观点也有道理：短视频可以把我们引向书。我通过一段三十秒的推荐找到了两位最喜欢的作者，也认识一些同学，因为视频把某个话题讲得有趣而读了更多。问题不在视频本身，而在于把它当作唯一的输入。\n\n我的阅读习惯并不完美，但有一条规则有用：打开书之前，把手机放在另一个房间二十分钟。深度阅读不是天赋，而是一种练习，它需要一点保护。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Takes a clear qualified position, gives two reasons and answers a counterargument with an example.",
        "commentZh": "立场明确且有条件，给出两条理由，并用例子回应反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Each paragraph has a single function, and the closing rule links back to the argument.",
        "commentZh": "每段只有一个功能，结尾的规则与论点相呼应。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Natural phrases such as 'within reach' and 'the only input'; a few words are repeated across paragraphs.",
        "commentZh": "within reach、the only input 等表达自然，个别词在段落间重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Conditionals and contrast clauses are accurate; one sentence is slightly overloaded with commas.",
        "commentZh": "条件句与对比从句准确，有一句逗号偏多。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章立场清楚：短视频确实损害深度阅读，但不是因为媒介本身。两条理由分别讲注意力和习惯，都很贴近学生生活；“一年没读完一本小说”的例子真实。反方观点也没有被敷衍，作者承认视频能引人读书，并把问题限定在“唯一的输入”。改进建议：可补充一个具体数据或实验，让注意力论证更硬；最后一条规则如果能说明坚持多久，会更有说服力。整体平衡、可信。"
  },
  {
    "id": "mws5-026",
    "promptId": "mwp3-086",
    "title": "Gaokao Letter: Inviting a foreign teacher to a school culture fair",
    "prompt": "Suppose you are Li Hua, a student at a high school in Hangzhou. Your school will hold a culture fair next Friday, and you want to invite your foreign teacher, Mr Smith. Write an email to him. In the email: introduce the time and activities of the fair, explain why his presence would be valuable, and ask if he can come. Write about 100 words.",
    "promptZh": "假设你是李华，杭州一所高中的学生。你们学校下周五将举办文化节，你想邀请外教史密斯先生参加。请给他写一封邮件。邮件中需要：介绍文化节的时间和活动，说明他的出席为何有价值，并询问他能否参加。写约100词。",
    "type": "gaokao-letter",
    "level": "B1",
    "topic": "inviting a foreign teacher to a school culture fair",
    "topicZh": "邀请外教参加校园文化节",
    "wordCount": 255,
    "essay": "Dear Mr Smith,\n\nI am Li Hua, a student in Class 3 at Hangzhou No. 7 High School. I am writing to invite you to our school culture fair next Friday, 26 September.\n\nThe fair will open at 2 p.m. in the school hall and will finish at about 5 p.m. There will be stands about Chinese calligraphy, tea-making, paper-cutting and traditional clothes, and students will perform short plays and music. In the courtyard, a group will teach visitors to make dumplings. We expect about three hundred students and forty guests. There will also be a tea corner and a wall of photos from last year's fair.\n\nYour presence would be valuable for two reasons. First, many students have studied English with you and would be happy to show you, in English, what they have learned about our culture. We have prepared short English introductions at each stand, and students would value your opinion on their pronunciation. Second, we would like to hear your comments, because we hope to improve the fair next year. If you are willing, we would especially welcome a few words at the opening. If you would like the schedule in advance, I can send it as a one-page programme.\n\nCould you let me know by Tuesday whether you can come? If the time is not convenient, I would be glad to arrange a tour for you another day. You can reply to this email or find me in the English office on Monday afternoon.\n\nYours sincerely,\nLi Hua",
    "essayZh": "尊敬的史密斯先生：\n\n我是李华，杭州第七中学三班的学生。我写信是想邀请您参加下周五，也就是九月二十六日的校园文化节。\n\n文化节下午两点在学校礼堂开幕，约五点结束。现场有关于中国书法、茶艺、剪纸和传统服饰的展台，学生还会表演短剧和音乐。在院子里，一组同学会教参观者包饺子。预计有约三百名学生和四十位来宾参加。现场还设有茶歇角，并展出往年文化节的照片墙。\n\n您的到来在两方面很有价值。第一，许多学生跟您学过英语，会很高兴用英语向您展示他们了解的文化。每个展台都准备了简短的英文介绍，学生们也很想听听您对他们发音的意见。第二，我们想听听您的意见，以便明年把文化节办得更好。如果您愿意，我们尤其期待您在开幕式上讲几句话。如果您想提前了解安排，我可以把一页纸的节目单发给您。\n\n能否请您在周二前告知是否能来？如果时间不便，我很乐意另约一天带您参观。您可以回复这封邮件，或周一下午到英语办公室找我。\n\n此致敬礼，\n李华",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Introduces the time and activities, explains why his presence matters and asks for a reply.",
        "commentZh": "介绍时间与活动，说明出席的价值，并询问能否参加。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "A clear email order: who I am, invitation, details, reasons, request; each paragraph has one job.",
        "commentZh": "邮件顺序清楚：自我介绍、邀请、细节、理由、请求，每段各司其职。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Appropriate school-event vocabulary such as 'stands', 'calligraphy' and 'opening'; readable throughout.",
        "commentZh": "stands、calligraphy、opening 等校园活动词汇恰当，全文易懂。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Polite modals and future forms are accurate; a few sentences could be shorter.",
        "commentZh": "礼貌情态动词与将来时准确，个别句子可以更短。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "邮件符合高考应用文的要求：称呼得体，先自我介绍，再说明时间、地点与活动，随后给出两点邀请理由，最后请求回复并留下联系方式。活动描写具体，书法、茶艺、剪纸、包饺子让文化节有了画面。改进建议：可以把“300名学生和40位来宾”的来源说清楚或删去；“讲几句话”的请求可改为“五分钟致辞”更明确。语言总体准确。"
  },
  {
    "id": "mws5-027",
    "promptId": "mwp3-087",
    "title": "Gaokao Letter: Asking a friend for advice about a school club",
    "prompt": "Suppose you are Li Hua, a student in Xi'an. Your school offers several new clubs, including robotics, drama and a debating club, and you cannot decide which to join. Write a letter to your friend Chris asking for advice. Describe your interests, ask about his experience, and say when you need to decide. Write about 100 words.",
    "promptZh": "假设你是李华，西安的一名学生。学校开设了机器人、戏剧和辩论等几个新社团，你拿不定主意加入哪个。请给朋友克里斯写一封信寻求建议。描述你的兴趣，询问他的经验，并说明你何时需要做决定。写约100词。",
    "type": "gaokao-letter",
    "level": "B1",
    "topic": "asking a friend for advice about a school club",
    "topicZh": "向朋友咨询社团选择",
    "wordCount": 258,
    "essay": "Dear Chris,\n\nHow are you? I hope your exams went well. I am writing to ask for your advice about a decision I have to make this week.\n\nOur school has just opened several new clubs: robotics, drama and debating. I am interested in all three for different reasons. Robotics appeals to me because I enjoy building things with my hands - I repaired my cousin's remote-control car last summer, and I enjoy taking things apart to see how they work - but I am a little afraid of the programming part. Drama attracts me because I am usually quiet, and I think acting could help me speak in front of others. Debating also sounds useful, since I want to study law one day, though I worry that the older students will be much more confident than me. I also wonder whether the clubs expect a big time commitment, because I need to keep my evenings for study.\n\nYou told me you were in a debating club at your school. How much time did it take each week, and did beginners get a chance to speak? I would also like to know whether you think robotics or drama would be a good second choice.\n\nI have to give my name to the teacher by Friday, so any advice before Thursday evening would help a lot. Perhaps we can talk online this weekend if you are free. If you are busy, no problem - I will decide by Thursday. Thank you for always listening to my long messages.\n\nBest wishes,\nLi Hua",
    "essayZh": "亲爱的克里斯：\n\n你好吗？希望你考试顺利。我写信是想就这周必须做的一个决定向你请教。\n\n学校刚开设了几个新社团：机器人、戏剧和辩论。出于不同原因，我对三个都感兴趣。机器人社吸引我，是因为我喜欢动手做东西——去年夏天我修好了表哥的遥控车，也喜欢把东西拆开看它怎么运作——但我有点害怕编程那部分。戏剧社吸引我，是因为我平时比较安静，觉得表演能帮我在别人面前开口。辩论听起来也有用，因为我将来想学法律，只是担心高年级同学会比我自信得多。我还想知道社团是否要求投入很多时间，因为我得把晚上留给学习。\n\n你说过你在学校参加辩论社。它每周要花多少时间？新手有机会发言吗？我还想知道，你觉得机器人社和戏剧社哪个更适合做第二选择。\n\n我必须在周五前把名字报给老师，所以周四晚上之前的任何建议都会帮上大忙。如果你这周末有空，我们可以在网上聊聊。如果你忙，也没关系，我周四前会做决定。谢谢你总愿意听我这些长长的消息。\n\n祝好，\n李华",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Describes interests in all three clubs, asks about Chris's experience and states the Friday deadline.",
        "commentZh": "描述对三个社团的兴趣，询问克里斯的经验，并说明周五的期限。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The letter moves from news to dilemma to questions to deadline; it reads like a real message to a friend.",
        "commentZh": "从近况到纠结、提问、期限，读起来像真正写给朋友的信。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Natural colloquial choices such as 'a little afraid of' and 'a good second choice'; some repetition of 'interested'.",
        "commentZh": "a little afraid of、a good second choice 等口语表达自然，但 interested 有重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Reason clauses and question forms are accurate; one long sentence with dashes could be split.",
        "commentZh": "原因从句与疑问句准确，有一个带破折号的长句可以拆开。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "信件亲切自然，先问候，再说纠结，最后给出期限，符合朋友间的语气。对三个社团的兴趣各有一个具体理由：修过遥控车、平时安静、想学法律，比只说“我喜欢”更有内容。向克里斯询问每周时间与新手机会，也说明作者真的想要建议。改进建议：三个兴趣段略长，可拆成两段；结尾可提出具体的聊天时间。整体真实、清楚。"
  },
  {
    "id": "mws5-028",
    "promptId": "mwp3-088",
    "title": "Gaokao Speech: A welcome speech for international exchange students",
    "prompt": "Suppose you are Li Hua, a student at a high school in Shanghai. Twenty exchange students from Australia are visiting your school for a week. Write a welcome speech to be given at the opening assembly. Introduce two activities they will take part in, give one piece of practical advice about life in the school, and express your hope for the week. Write about 100 words.",
    "promptZh": "假设你是李华，上海一所高中的学生。二十名来自澳大利亚的交换生将在你们学校访问一周。请写一篇在开幕式上发表的欢迎辞。介绍他们将参加的两项活动，给出关于校园生活的一条实用建议，并表达你对这一周的期待。写约100词。",
    "type": "gaokao-speech",
    "level": "B1",
    "topic": "a welcome speech for international exchange students",
    "topicZh": "欢迎国际交换生致辞",
    "wordCount": 258,
    "essay": "Good morning, everyone.\n\nOn behalf of the students and teachers of Shanghai No. 12 High School, I am delighted to welcome our twenty exchange students from Australia for a week in our school.\n\nDuring the week, you will take part in two main activities. First, you will join a Chinese painting workshop on Tuesday afternoon, where students from our art club will help you paint bamboo with a brush and ink. You will also join our morning run on Wednesday, which is optional and more fun than it sounds. Second, on Thursday you will visit a local family for dinner with students from our class, which is the best way to see how ordinary people live and what we actually eat.\n\nOne practical piece of advice: our school day starts early, at 7:30, and the canteen is busiest at 11:45. Bring a water bottle, because the classrooms can be warm, and do not worry about speaking perfect English - we are all learners here, and gestures work surprisingly well. Also, the water fountains are near the canteen and the gym, so you can refill your bottle easily.\n\nI hope this week will give you more than photographs. I hope you will make a friend, learn one Chinese phrase you use every day, and go home with questions you want to answer. I hope you will also taste the school's famous noodles on Friday. If you need anything, my classmates and I are always nearby.\n\nThank you, and welcome again - the assembly will finish with a group photo.",
    "essayZh": "大家早上好。\n\n我代表上海第十二中学的全体师生，非常高兴地欢迎二十位来自澳大利亚的交换生，在我们学校度过一周。\n\n这一周里，你们将参加两项主要活动。第一，周二下午你们会参加中国画工作坊，美术社的同学会教你们用毛笔和墨画竹子。周三你们还会参加晨跑，这一项自愿参加，也比听起来有趣。第二，周四你们会和班里的同学一起到本地家庭吃晚饭，这是了解普通人如何生活、我们真正吃什么的绝佳方式。\n\n一条实用建议：我们的作息开始得早，七点半就上课，食堂十一点四十五分最拥挤。请带上水杯，因为教室可能较热；也不必担心英语是否完美——我们都在学习，手势往往出奇地管用。另外，饮水机在食堂和体育馆附近，你们随时可以接水。\n\n我希望这一周带给你们的不仅是照片。希望你们交到一个朋友，学会一句每天都能用的中文，带着想继续寻找答案的问题回家。也希望你们周五尝尝学校有名的面条。如果需要任何帮助，我和同学们随时都在附近。\n\n谢谢大家，再次欢迎你们。开幕式最后我们会一起合影。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Introduces two activities, gives practical advice about school life and expresses a hope for the week.",
        "commentZh": "介绍两项活动，给出校园生活的实用建议，并表达对这一周的期待。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The speech follows a natural spoken order: welcome, activities, advice, hope, thanks.",
        "commentZh": "致辞顺序自然：欢迎、活动、建议、期待、致谢。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Friendly, concrete language such as 'more than photographs' and 'gestures work surprisingly well'.",
        "commentZh": "more than photographs、gestures work surprisingly well 等表达友好而具体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Future forms, imperatives and a short relative clause are accurate and easy to speak aloud.",
        "commentZh": "将来时、祈使句和简短关系从句准确，也便于口头表达。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "欢迎辞热情而得体，开场点名学校与客人数量，接着介绍绘画工作坊和家庭晚餐两项活动，具体到画竹子和吃饭。实用建议涵盖了时间、食堂、水杯与语言焦虑，最后几句“不仅是照片”的期待很有温度。改进建议：活动安排可补充大致时长；建议部分略多，可压缩为两点。整体适合在开幕式上朗读，也体现了主人翁的周到。"
  },
  {
    "id": "mws5-029",
    "promptId": "mwp3-089",
    "title": "Gaokao Letter: Apologising to a teacher for missing a class",
    "prompt": "Suppose you are Li Hua, a student in Chongqing. You missed an important English class because you had to accompany your grandmother to hospital. Write a letter to your English teacher, Ms Wang. Apologise for your absence, explain the reason briefly, ask about the homework and how to catch up, and thank her for her understanding. Write about 110 words.",
    "promptZh": "假设你是李华，重庆的一名学生。你因为陪奶奶去医院而错过了一节重要的英语课。请给英语老师王老师写一封信。为缺课道歉，简要说明原因，询问作业情况和如何补课，并感谢她的理解。写约110词。",
    "type": "gaokao-letter",
    "level": "B1",
    "topic": "apologising to a teacher for missing a class",
    "topicZh": "因缺课向老师道歉",
    "wordCount": 254,
    "essay": "Dear Ms Wang,\n\nI am writing to apologise for missing your English class on Monday morning. I was not ill, and I did not forget the class: my grandmother had a fall at home, and I had to take her to hospital because my parents were at work and our neighbours were out. I stayed there until she had been examined, so I could not return before the lesson ended.\n\nI am especially sorry because Monday's class was the one in which you explained the essay structure, and I know you had prepared it carefully. I also did not mean to leave without a word; I should have asked a classmate to tell you. After the hospital visit, I went home and read the shared notes until midnight, but I know that is not the same as being in class.\n\nCould you please tell me what I missed? I would like to know the homework for this week and whether there is a handout on the essay structure. I have already read the notes a classmate shared, but I would rather check my understanding with you. May I come to your office on Wednesday afternoon to catch up, or would another time suit you better? If Wednesday is not possible, I could come before school on Thursday.\n\nThank you for your understanding. I will bring a note from the hospital if it is needed. Thank you also for asking about my grandmother in the group chat; she is recovering well.\n\nYours sincerely,\nLi Hua",
    "essayZh": "尊敬的王老师：\n\n我写信是为周一上午缺席您的英语课道歉。我没有生病，也没有忘记上课：我的奶奶在家摔倒了，父母在上班，邻居又不在家，我只能陪她去医院。我在医院待到检查结束，因此没能在下课前赶回。\n\n我尤其抱歉，因为周一的课上您讲解了作文结构，而我知道您为此做了认真准备。我也不该不打招呼就离开，本应请同学转告您。从医院回家后，我读同学分享的笔记到半夜，但我知道这和在课堂上听课并不一样。\n\n能否请您告诉我错过了哪些内容？我想知道本周的作业，以及作文结构是否有讲义。同学分享的笔记我已经读过，但更想和您核对自己的理解。我能在周三下午去办公室补课吗，还是别的时间更方便？如果周三不行，我可以周四上学前过去。\n\n感谢您的理解。如果需要，我会带上医院的证明。也谢谢您在群里关心我奶奶，她恢复得很好。\n\n此致敬礼，\n李华",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Apologises, explains the reason briefly, asks about homework and catching up, and thanks the teacher.",
        "commentZh": "道歉、简要说明原因、询问作业与补课，并感谢老师。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The letter moves from apology to explanation to a specific request to a closing thanks.",
        "commentZh": "从道歉到解释、具体请求、结尾致谢，层次清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Natural phrases such as 'had a fall' and 'without a word'; mostly appropriate for a teacher.",
        "commentZh": "had a fall、without a word 等表达自然，语气适合写给老师。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past narrative and polite questions are accurate; a couple of sentences are long but clear.",
        "commentZh": "过去叙事与礼貌问句准确，个别句子较长但清楚。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "这封道歉信既说明了原因，也没有把责任推给别人：作者承认“本应请同学转告”，这种坦诚比只解释情况更能赢得好感。对作文结构讲义的关注，显示了对课程的重视。询问补课的部分给出具体时间，也留有余地。改进建议：可补充一句关于错过的作业是否已完成的说明；“我没有生病”虽然诚实，但可改得更委婉。整体得体、真诚。"
  },
  {
    "id": "mws5-030",
    "promptId": "mwp3-090",
    "title": "Gaokao Speech: A speech about protecting the school library",
    "prompt": "Suppose you are Li Hua at a high school in Qingdao. Some students talk loudly, leave rubbish and fold page corners in the school library. Write a short speech for the Monday assembly urging students to take better care of the library. Mention two problems, propose two simple rules, and end with a positive appeal. Write about 110 words.",
    "promptZh": "假设你是青岛一所高中的李华。一些学生在学校图书馆大声说话、乱丢垃圾并折书角。请写一篇周一集会上的简短演讲，呼吁学生更爱护图书馆。提到两个问题，提出两条简单规则，并以积极的呼吁结尾。写约110词。",
    "type": "gaokao-speech",
    "level": "B1",
    "topic": "a speech about protecting the school library",
    "topicZh": "关于爱护学校图书馆的演讲",
    "wordCount": 254,
    "essay": "Good morning, teachers and fellow students.\n\nI am Li Hua from Class 5, and I want to speak about our library.\n\nThe library is the one place in school where we can work quietly, borrow a book without paying, and escape a noisy corridor. Yet recently I have seen two habits that damage it. First, some students talk loudly at the tables, especially near the entrance, so it is hard to concentrate. Second, rubbish and folded page corners are common: last week I found an empty tea bottle on a shelf and a novel with twenty folded pages. I do not say this to blame anyone; I have folded a page or two myself.\n\nI would like to propose two simple rules. One: keep conversations in the corridor, and put phones on silent at the tables. Two: leave every book and every table as you found it, and put waste in the bin by the door. If we do these small things, the library will stay comfortable for the students who come after us.\n\nThese rules cost us nothing, but they protect something valuable for the next person: a quiet hour, a clean page, a book that lasts longer. The library belongs to all of us. I hope you will join me, starting today. Finally, I want to thank the librarians, who quietly reshelve hundreds of books and never complain about our noise. They deserve a cleaner space than we sometimes leave. Please keep the library a place we are proud of.\n\nThank you.",
    "essayZh": "老师、同学们，早上好。\n\n我是五班的李华，想谈谈我们的图书馆。\n\n图书馆是学校里唯一能安静学习、免费借书、避开嘈杂走廊的地方。可最近我看到了两种损害它的习惯。第一，有些同学在桌旁大声说话，尤其在入口附近，让人很难集中注意力。第二，乱丢垃圾、折书角的现象很常见：上周我在书架上发现一个空茶瓶，还有一本折了二十个角的小说。我说这些不是要责怪谁，我自己也折过一两页。\n\n我想提出两条简单的规则。其一：谈话请到走廊，在桌旁把手机调成静音。其二：让每本书、每张桌子恢复原样，把垃圾丢进门边的垃圾桶。只要做到这些小事，图书馆就能继续舒服地服务于后来的同学。\n\n这些规则不花我们任何代价，却为下一个人守住宝贵的东西：安静的一小时、干净的一页、能用得更久的书。图书馆属于我们每一个人。希望大家从今天起和我一起做到。最后，我想感谢图书管理员，他们默默地把上百本书归位，从不对我们的喧闹抱怨。他们理应拥有比我们有时留下的更干净的空间。请让图书馆成为我们引以为傲的地方。\n\n谢谢。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Mentions two problems, proposes two rules and ends with a positive appeal.",
        "commentZh": "提到两个问题，提出两条规则，并以积极呼吁结束。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "A clear spoken structure: purpose, problems with examples, rules, appeal.",
        "commentZh": "演讲结构清楚：目的、带例子的问题、规则、呼吁。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details such as 'folded page corners' and 'on silent'; generally natural.",
        "commentZh": "folded page corners、on silent 等细节具体，总体自然。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Short imperatives and colons are handled accurately; sentence variety is modest.",
        "commentZh": "简短祈使句与冒号用得准确，句式变化一般。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "演讲简短有力，先说明图书馆的价值，再举出两个具体问题：入口附近吵闹、空茶瓶和折角小说。两条规则可执行，结尾“为下一个人守住安静的一小时”把规则提升为公共精神，比单纯批评更有感染力。改进建议：开头可加一句感谢或幽默，使语气更亲和；问题部分若能说明折角对书的损害，会更有说服力。适合在周一集会上朗读。"
  },
  {
    "id": "mws5-031",
    "promptId": "mwp3-091",
    "title": "Formal Email: Requesting a reference letter from a professor",
    "prompt": "You are applying for a master's programme in Amsterdam and need a reference letter from a former professor, Dr de Vries, who taught your research methods course. Write a formal email to her. Remind her who you are and which course you took, explain what the application is for, list two relevant achievements, and state the deadline and how she can send the letter. Write at least 150 words.",
    "promptZh": "你正在申请阿姆斯特丹的一个硕士项目，需要前教授德弗里斯博士为你写推荐信，她曾教过你的研究方法课。请给她写一封正式邮件。提醒她你是谁以及修过哪门课，说明申请用途，列出两项相关成绩，并写明截止日期和发送方式。不少于150词。",
    "type": "formal-email",
    "level": "B2",
    "topic": "requesting a reference letter from a professor",
    "topicZh": "请教授写推荐信",
    "wordCount": 257,
    "essay": "Dear Dr de Vries,\n\nI hope this email finds you well. My name is Chen Yu, and I took your Research Methods course in the spring semester of 2025, when I was a third-year sociology student. I still remember your advice on choosing a sample size, which I use in my own work. I hope the semester is going well and that your new students are curious.\n\nI am now applying for the Master's programme in Urban Studies at the University of Amsterdam, and the application requires one academic reference. I would be very grateful if you would consider writing a letter on my behalf.\n\nTwo achievements from our course may be worth mentioning. My final project on commuting time received a first-class mark; I built a small survey of forty commuters and presented it in your seminar. I also worked as the student assistant for your data-analysis sessions, where I answered questions from first-year students.\n\nThe deadline is 15 February, and the letter should be submitted through the online system, which will email you a link once I enter your name and address. If you prefer, I can send a summary of my project and the programme description. I have also attached a one-page summary of the project, in case it is useful.\n\nPlease let me know if you are able to help. I completely understand if your schedule does not allow it. If you need the programme description or my transcript, I can send them within a day.\n\nWith thanks and best wishes,\nChen Yu",
    "essayZh": "尊敬的德弗里斯博士：\n\n希望您一切都好。我叫陈雨，2025 年春季学期修过您的研究方法课，当时是社会学科三年级学生。我至今记得您关于如何确定样本量的建议，现在做研究仍在用。希望这个学期一切顺利，也希望新一届学生足够好奇。\n\n我正在申请阿姆斯特丹大学的城市研究硕士项目，申请需要一封学术推荐信。如果您愿意考虑为我写一封，我将非常感激。\n\n课程中的两项成绩也许值得一提。我的期末项目研究通勤时间，获得了一等成绩；我设计了一份对四十名通勤者的问卷调查，并在您的研讨课上做了汇报。此外，我还担任过您数据分析课的学生助理，为一年级学生答疑。\n\n截止日期是 2 月 15 日，推荐信需通过在线系统提交；我在系统里填入您的姓名和邮箱后，您会收到一封带链接的邮件。如果您愿意，我可以把项目摘要和项目说明发给您。我已附上一页纸的项目摘要，供您参考。\n\n请告知您是否能帮忙。如果您的日程不允许，我也完全理解。如果您需要项目说明或我的成绩单，我可以在一天内发过去。\n\n感谢并祝好，\n陈雨",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Reminds the professor of the student's identity and course, explains the purpose, lists two achievements and gives the deadline and method.",
        "commentZh": "提醒教授身份与课程，说明用途，列出两项成绩，并写明截止日期与提交方式。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The email follows a respectful, efficient order; each paragraph has a clear function.",
        "commentZh": "邮件顺序礼貌而高效，每段功能清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and appropriate, with terms like 'academic reference' and 'first-class mark'; a little repetitive.",
        "commentZh": "academic reference、first-class mark 等用语正式得体，但略有重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Complex sentences are accurate and polite; one sentence could be tightened.",
        "commentZh": "复杂句准确而有礼，有一句可以更紧凑。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "请求推荐信的邮件要素齐全：自我介绍并回忆课程，说明申请用途，列出两项具体成绩，最后给出截止日期和提交方式，还主动提出可提供摘要。最容易赢得好感的是“我至今记得您关于样本量的建议”，它证明作者真的记得课程。改进建议：两项成绩可以写得更像结果，例如项目分数或排名；结尾可给出自己可协助的时间。整体礼貌、清楚。"
  },
  {
    "id": "mws5-032",
    "promptId": "mwp3-092",
    "title": "Application Letter: A summer camp counsellor position",
    "prompt": "A summer camp in the Lake District is hiring counsellors for July and August to lead games, arts and outdoor activities for children aged eight to twelve. Write a letter of application to the camp director, Mr Hughes. In your letter: state the role you want, explain why you enjoy working with children, describe relevant experience such as coaching or babysitting, and confirm your availability. Write at least 170 words. Begin with \"Dear Mr Hughes,\" and sign off as \"Nora Chen\".",
    "promptZh": "英格兰湖区一个夏令营正在招聘七八月的辅导员，带领八至十二岁儿童开展游戏、手工和户外活动。请给营长休斯先生写一封申请信。信中需要：说明你想申请的岗位，解释你为什么喜欢和孩子相处，描述教练或照看孩子等相关经验，并确认你的空闲时间。不少于170词。以“Dear Mr Hughes,”开头，署名“Nora Chen”。",
    "type": "application-letter",
    "level": "B2",
    "topic": "a summer camp counsellor position",
    "topicZh": "夏令营辅导员职位",
    "wordCount": 252,
    "essay": "Dear Mr Hughes,\n\nI am writing to apply for a counsellor position at your summer camp in the Lake District for July and August. I am particularly interested in leading arts and outdoor activities for children aged eight to twelve.\n\nI enjoy working with children because they ask honest questions and reward you with visible enthusiasm. Last summer I worked as a babysitter for two families with children aged six and ten, and I learned that a good activity is one that leaves room for the child to make choices. I also helped at a community drama club for a year, where I organised games for twelve children on Saturday mornings.\n\nMy experience includes coaching basketball for under-twelves at my local club for two seasons, where I planned warm-ups and made sure everyone was involved, and a first-aid certificate that I renewed in March. I am comfortable preparing simple art materials and leading walks in light rain, which I understand is useful in the Lake District. I am also used to working in a team of six counsellors, where we shared a radio and a first-aid kit.\n\nI am available from 1 July to 31 August and can travel to the camp a day early. I have a bicycle and can travel independently. I speak English and Mandarin, and I am happy to help with pastoral care or meals as well as activities.\n\nI would welcome the chance to talk about the role. Thank you for your time.\n\nYours sincerely,\nNora Chen",
    "essayZh": "尊敬的休斯先生：\n\n我写信申请贵夏令营七八月的辅导员岗位，营地位于湖区。我尤其希望带领八至十二岁儿童开展手工和户外活动。\n\n我喜欢和孩子相处，因为他们会问真诚的问题，也会用明显的热情回应你。去年夏天，我为两个家庭照看六岁和十岁的孩子，从中明白：好的活动要给孩子留出做选择的空间。我也在一家社区戏剧社帮忙一年，负责在周六上午为十二个孩子组织游戏。\n\n我的相关经验包括：在本地俱乐部执教十二岁以下篮球队两个赛季，负责设计热身并确保每个孩子都参与；三月刚续期了急救证书。我能准备简单的手工材料，也能在细雨里带队徒步，我想这在湖区很有用。我也习惯了六名辅导员组成的团队，我们共用一台对讲机和一套急救包。\n\n我七月一日至八月三十一日都有空，可以提前一天到营地。我有自行车，出行可以自理。我会说英语和普通话，除活动外也乐意协助生活照顾或用餐。\n\n很希望能有机会与您谈谈这个岗位。感谢您的时间。\n\n此致敬礼，\n诺拉·陈",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Names the role, explains an enjoyment of working with children, gives relevant experience and confirms dates.",
        "commentZh": "说明岗位，解释喜欢与孩子相处的理由，列出相关经验并确认时间。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "A conventional application structure executed cleanly, with experience and availability in separate paragraphs.",
        "commentZh": "申请信结构规范，经验与时间安排分段清楚。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Role-specific and natural: 'pastoral care', 'first-aid certificate', 'under-twelves'.",
        "commentZh": "pastoral care、first-aid certificate、under-twelves 等用词贴合岗位且自然。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Accurate overall; a few relative clauses are long, though the meaning stays clear.",
        "commentZh": "整体准确，个别关系从句较长，但意思清楚。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "申请信针对夏令营岗位，信息完整：想做什么、为什么喜欢孩子、有什么经验、何时有空。最具体的是“好的活动要给孩子留出选择空间”，这句话既是经验也是教育理念，比空泛的热情更有分量。篮球教练和急救证书直接对应岗位要求，还幽默地提到湖区的雨。改进建议：可补充一次处理孩子争执或受伤的具体经历；结尾可说明如何联系。整体专业、真诚。"
  },
  {
    "id": "mws5-033",
    "promptId": "mwp3-093",
    "title": "Proposal: A monthly repair café in a church hall",
    "prompt": "A church hall in Utrecht is available free of charge on the first Saturday of each month. Write a proposal to the hall committee for a monthly repair café where volunteers mend small appliances, bicycles and clothes to keep them out of landfill. Explain the environmental and social benefits, describe how the event would be organised and insured, and suggest how to recruit volunteer repairers. Write at least 200 words.",
    "promptZh": "乌得勒支一个教堂大厅每月第一个星期六可免费使用。请向大厅委员会写一份提案，建议每月举办维修咖啡馆，由志愿者修理小家电、自行车和衣物，避免它们被送进垃圾场。说明其环境和社会效益，描述活动如何组织和投保，并建议如何招募维修志愿者。不少于200词。",
    "type": "proposal",
    "level": "B2",
    "topic": "a monthly repair café in a church hall",
    "topicZh": "教堂大厅每月维修咖啡馆",
    "wordCount": 282,
    "essay": "To: The Hall Committee\nFrom: A member of the local sustainability group\nDate: 9 June 2026\nSubject: Proposal for a monthly repair café\n\n1. What we propose\nWe would like to use the hall on the first Saturday of each month, from 10 a.m. to 2 p.m., to run a repair café. Visitors bring a broken lamp, a bicycle or a torn jacket, and volunteers help them mend it on the spot.\n\n2. Environmental and social benefits\nIn our first survey, thirty households said they had thrown away an item in the past year that could have been repaired. Keeping such items out of landfill saves materials and reduces waste collection. The social side matters just as much: neighbours meet across generations, older residents pass on skills, and students from the technical school can practise with real objects. A café table in the corner makes the event friendlier.\n\n3. Organisation and insurance\nTwo coordinators would greet visitors, record each item and direct it to the right table. Electrical items would be checked and tested before return, and bicycles would be handled in the courtyard. We would use the repair café network's public-liability insurance, which costs about one hundred and twenty euros a year, and ask visitors to sign a short disclaimer. Tea and coffee would be served by volunteers.\n\n4. Recruiting repairers\nWe would advertise at the library, the university engineering department, the sewing circle and the bike shop on the canal. Three people have already expressed interest, including a retired electrician.\n\n5. Request\nWe ask the committee to approve monthly use of the hall and a small start-up budget of two hundred euros for insurance, spare parts and refreshments.",
    "essayZh": "致：大厅委员会\n自：本地可持续发展小组的一名成员\n日期：2026年6月9日\n主题：关于每月维修咖啡馆的提案\n\n一、我们想做什么\n我们希望每月第一个星期六上午十点至下午两点使用大厅，举办维修咖啡馆。居民带来坏掉的台灯、自行车或破了的夹克，志愿者当场帮忙修好。\n\n二、环境与社会效益\n在初次调查中，三十户家庭说过去一年曾丢掉本可修理的物品。让这些物品免于进入垃圾场，既节省材料，也减少垃圾清运。社会层面的意义同样重要：邻里跨代相遇，年长者传授手艺，技术学校的学生可以用真实物件练习。角落里设一张咖啡桌，会让活动更亲切。\n\n三、组织与保险\n两名协调员负责迎接、登记每件物品并引导到合适的桌位。电器在交还前要检查并测试，自行车则在院子里处理。我们将加入维修咖啡馆网络的公众责任险，每年约一百二十欧元，并请来访者签署简短的免责声明。茶和咖啡由志愿者提供。\n\n四、招募维修志愿者\n我们会在图书馆、大学工程系、缝纫小组和运河边的车店张贴招募信息。目前已有三人表示有兴趣，其中包括一位退休电工。\n\n五、请求\n请委员会批准每月使用大厅，并提供两百欧元的启动预算，用于保险、零件和茶点。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Explains the idea, benefits, organisation, insurance and recruitment, and ends with a budget request.",
        "commentZh": "说明构想、效益、组织、保险与招募，并以预算请求收尾。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Numbered sections make the proposal easy for a committee to discuss item by item.",
        "commentZh": "编号分节便于委员会逐项讨论。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Specific terms such as 'public-liability insurance', 'disclaimer' and 'start-up budget'.",
        "commentZh": "public-liability insurance、disclaimer、start-up budget 等术语具体。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Conditionals and passive forms are mostly accurate; a few sentences could be more direct.",
        "commentZh": "条件句与被动句基本准确，个别句子可以更直接。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "提案现实可行：先讲做什么，再讲环境与社会效益，并用调查数字说明需求；组织部分提到登记、测试、免责声明和保险，显示作者考虑过风险。招募已有三人响应，也让计划不至于停留在纸上。改进建议：可估算每月能修多少件物品、减少多少垃圾；保险费用与启动预算加起来超过两百欧元，最好核对数字或补充差额来源。整体清楚、专业。"
  },
  {
    "id": "mws5-034",
    "promptId": "mwp3-094",
    "title": "Personal Narrative: A day I relied on a stranger",
    "prompt": "Write a personal narrative about a day when you had to rely on a stranger's help during a journey. Begin at a mountain bus stop in Nepal, where you discover you have left your wallet behind and the last bus is about to leave. Describe the stranger, what they did, and how the day ended. Use past tenses, sensory detail and a short reflection. Write at least 200 words.",
    "promptZh": "写一篇个人记叙文，讲述一次旅途中你不得不依靠陌生人帮助的经历。故事从尼泊尔一个山区汽车站开始，你发现钱包落在后面，而末班车即将出发。描述那位陌生人、他或她做了什么，以及这一天如何结束。使用过去时、感官细节和简短反思。不少于200词。",
    "type": "narrative",
    "level": "B2",
    "topic": "a day I relied on a stranger",
    "topicZh": "我依靠陌生人的一天",
    "wordCount": 264,
    "essay": "Two years ago, on a cold morning in Nepal, I learned how quickly a journey can come to depend on a stranger.\n\nI was travelling from Pokhara towards a village outside Ghandruk. At the mountain bus stop, with fog on the hills and diesel smoke in the air, I reached into my pocket for the fare and found nothing but a bus ticket from the day before. My wallet was still in the guesthouse, two hours behind me. The last bus was already shuddering to life, its radio crackling, and I stood there with a heavy backpack and a very light stomach.\n\nAn older man in a faded green jacket, leaning on a wooden walking stick, watched me pat my pockets. He asked, in slow English, where I was going. When I explained, he spoke quickly to the driver, paid for my ticket with a few folded notes, and pushed me gently towards the door. He then sat beside me for the next hour, offered me half of a warm dumpling from a paper bag, and told me his name was Bhim. He was returning from the market to his daughter's village.\n\nAt the end of the road, he pointed to the guesthouse where his daughter worked and said I could pay him back there, or not at all. I paid the guesthouse owner, who laughed and said Bhim did this every few months.\n\nI never saw him again. I still remember the smell of diesel and dumplings together, and I try to be, in small moments, as unhurried and generous as he was.",
    "essayZh": "两年前，在尼泊尔一个寒冷的早晨，我体会到一段旅程可以多快变得依赖一个陌生人。\n\n我正从博卡拉前往甘德鲁克外的一个村子。在山区汽车站，山间有雾，空气里混着柴油味。我伸手进口袋买票，却只摸到前一天的旧车票。钱包还留在两小时车程外的旅店。末班车已经抖动着发动，收音机沙沙作响，我背着沉甸甸的包，肚子却空空如也，只能站在原地。\n\n一位穿着褪色绿夹克、拄着木拐杖的老人看着我拍口袋。他用缓慢的英语问我去哪里。听我解释后，他快速地和司机说了几句，用几张折起的纸币替我买了票，又轻轻把我推向车门。接下来的一小时他坐在我旁边，从纸袋里分给我半个热腾腾的饺子，并告诉我他叫比姆。他正从集市回女儿所在的村子。\n\n到了路的尽头，他指着他女儿工作的旅店说，我可以在那里还钱，也可以不还。我把钱付给了旅店老板，他笑着说，比姆每隔几个月就会这样做一次。\n\n我再也没见过他。可柴油和饺子混在一起的气味我仍记得。我也试着在小事上，像他那样从容而慷慨。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "A complete narrative that begins at the bus stop, describes the stranger's actions and ends with a reflection.",
        "commentZh": "记叙完整：从汽车站开始，描述陌生人的行动，并以反思结束。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Chronological order is clear and the opening sentence promises the lesson the ending delivers.",
        "commentZh": "时间顺序清晰，开头承诺的教训在结尾得到回应。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Sensory details such as 'fog on the hills', 'radio crackling' and 'shuddering to life' are strong.",
        "commentZh": "fog on the hills、radio crackling、shuddering to life 等感官细节出色。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Past narrative tenses are consistent and effective; a few participial phrases are ambitious but correct.",
        "commentZh": "过去时叙事一贯且有效，个别分词短语有难度但正确。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "记叙文有清楚的开头、发展与结尾，感官细节尤其出色：山间的雾、柴油味、沙沙作响的收音机、半个热饺子，让场景可触。比姆不多解释就买票、后来又允许“不还也行”，人物因此真实而不脸谱化。结尾的反思简短克制，没有过度升华。改进建议：可在中段补充一句当时的心理描写，例如害怕或尴尬；最后一句“在小时刻”可以举一个自己的例子。整体自然、有温度。"
  },
  {
    "id": "mws5-035",
    "promptId": "mwp3-095",
    "title": "Review: A new online language-learning app",
    "prompt": "A new language-learning app claims to build conversation confidence in ten minutes a day. Write a review for a student magazine in Berlin. Describe how the lessons work, assess the speaking practice, vocabulary review and pricing, and say which learners would benefit most. Include at least one drawback and finish with a rating out of five. Write at least 180 words.",
    "promptZh": "一款新语言学习应用声称每天十分钟就能建立口语自信。请为柏林一本学生杂志写一篇评测。描述课程如何运作，评价口语练习、词汇复习和定价，并说明哪类学习者最受益。至少指出一个缺点，并在结尾给出满分五星的评分。不少于180词。",
    "type": "review",
    "level": "B2",
    "topic": "a new online language-learning app",
    "topicZh": "一款新在线语言学习应用",
    "wordCount": 263,
    "essay": "Lingua10, a new language app, promises conversation confidence in ten minutes a day. After three weeks of German practice, I can say that it is a useful companion, but not the conversation partner it claims to be.\n\nThe lessons work in short units: you hear a dialogue, repeat key phrases, then answer a question with the microphone. Each unit takes eight to twelve minutes, and a daily streak encourages consistency. The topics are practical - ordering food, asking for directions, apologising for being late - which suits students new to a city.\n\nSpeaking practice is the weakest part. The microphone recognises clear answers well, but it gives vague feedback: \"almost there\" appears whether you missed an article or said the wrong verb. There is no real conversation, because the app's partner always follows the same script. I improved my pronunciation of numbers, but I did not learn how to respond when someone replies unexpectedly.\n\nVocabulary review is stronger. Words return after one day, three days and a week, and you can review them in sentences rather than alone. A small grammar note after each mistake explains why, for example, the accusative case appears.\n\nPricing is fair for what it is: the first unit of each topic is free, and the full course costs 6.99 euros a month. A library card in Berlin offers some free language courses, which are worth checking before you subscribe.\n\nThe app suits A1 to B1 learners who want a daily habit and useful phrases, not those preparing for an exam. Rating: three and a half stars out of five.",
    "essayZh": "新语言应用 Lingua10 承诺每天十分钟就能建立口语自信。我用它练了三周德语，可以说它是有用的伙伴，却不是它宣称的那种对话对象。\n\n课程以短单元进行：先听一段对话，重复关键短语，再用麦克风回答一个问题。每个单元八到十二分钟，每日连续打卡鼓励坚持。主题都很实用——点餐、问路、为迟到道歉——适合刚到一座城市的学生。\n\n口语练习是最薄弱的部分。麦克风对清晰回答的识别不错，但反馈含糊：无论你是漏了冠词还是用错动词，都会显示“差一点”。这里没有真正的对话，因为应用的“搭档”永远按同一剧本走。我的数字发音有进步，却没学会在对方出乎意料地回答时如何回应。\n\n词汇复习则更好。单词会在一天、三天和一周后重现，还可以放进句子里复习，而不是孤立地记。每次出错后的小语法提示会解释原因，例如为什么这里要用宾格。\n\n就内容而言，定价公道：每个主题的第一个单元免费，完整课程每月 6.99 欧元。柏林的借书证也提供一些免费语言课程，订阅前值得先查一查。\n\n这款应用适合想养成每日习惯、学实用短语的 A1 至 B1 学习者，不适合备考的人。评分：五星中的三星半。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Describes the lessons, judges speaking, vocabulary and pricing, names the best audience, gives a drawback and a rating.",
        "commentZh": "描述课程，评价口语、词汇与定价，指明适合人群，给出缺点与评分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Each paragraph evaluates one feature, and the verdict follows naturally from the evidence.",
        "commentZh": "每段评价一个功能，结论与证据自然衔接。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Learner-friendly terms such as 'daily streak', 'accusative case' and 'vague feedback'.",
        "commentZh": "daily streak、accusative case、vague feedback 等学习相关词汇使用准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "A good mix of comparatives, conditionals and one effective colon; minor comma issues only.",
        "commentZh": "比较级、条件句与冒号运用良好，仅有少量逗号问题。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "评测结构清楚，按课程运作、口语、词汇、定价逐项判断，最后给出适合人群与评分。对口语部分的批评尤其可信：不是笼统说“不好”，而是指出反馈含糊、对话永远按剧本走。借书证也有免费课程的提醒体现了本地视角。改进建议：可写出一句应用给出的含糊反馈作例子；评分三星半可说明扣分点。整体判断平衡、有依据。"
  },
  {
    "id": "mws5-036",
    "promptId": "mwp3-096",
    "title": "Compare and Contrast Essay: Public libraries and streaming services",
    "prompt": "A cultural policy forum in Oslo is exploring how people access books, music and films today. Write a compare-and-contrast essay on public libraries and commercial streaming services. Compare access, cost, range of content and their role in local communities. Use specific examples, keep the comparison balanced, and conclude by explaining why public funding for libraries is or is not still justified. Write at least 240 words.",
    "promptZh": "奥斯陆一个文化政策论坛正在探讨人们如今如何获取书籍、音乐和电影。请写一篇比较类作文，比较公共图书馆与商业流媒体服务。比较两者在获取方式、费用、内容范围以及在本社区中的作用。使用具体例子，保持比较均衡，并在结尾说明公共资金支持图书馆是否仍有必要及理由。不少于240词。",
    "type": "compare-contrast",
    "level": "C1",
    "topic": "public libraries and streaming services",
    "topicZh": "公共图书馆与流媒体服务",
    "wordCount": 306,
    "essay": "The public library and the streaming service are both ways of getting culture, but they answer different questions. One asks what a community needs; the other asks what an individual wants tonight.\n\nAccess is the clearest difference. A library card is free and works for everyone, including children, unemployed people and the elderly, but it depends on opening hours and travel to a building. A streaming service is available on any phone, at any hour, yet it depends on a subscription, a device and a reliable connection. In Oslo, a teenager can borrow a novel from the Deichman library without paying, while a family may share three streaming accounts and still find gaps.\n\nCost differs in structure rather than merely in amount. Library users pay indirectly through taxes, and the service is nearly unlimited once you join. Streaming users pay monthly, and content is split across several companies, so a film fan may need four subscriptions to see what a library member accesses in one place, though the library may not hold the newest release.\n\nThe range of content is a more even contest. Streaming offers vast catalogues instantly, but rights expire and titles vanish. A library holds fewer items, yet it keeps them, orders what residents request, and preserves local material that no platform would find profitable.\n\nTheir community roles separate them most sharply. A library is also a place: a warm room, a language class, a desk for a student without a quiet home. A streaming service is personal and private, which is precisely its appeal.\n\nPublic funding for libraries is still justified, in my view, because they provide what the market does not: free access, a physical refuge and long-term preservation. Libraries can borrow the best features of streaming, such as online borrowing and good recommendations, without giving up what makes them public.",
    "essayZh": "公共图书馆和流媒体服务都是获取文化的方式，但它们回答的是不同的问题：一个问社区需要什么，另一个问个人今晚想看什么。\n\n获取方式是最明显的差别。借书证免费，人人可用，包括儿童、失业者和老人，但它受开放时间与到馆路程的限制。流媒体服务在任何手机上、任何时刻都能访问，却依赖订阅、设备和稳定网络。在奥斯陆，一个青少年不花钱就能从戴希曼图书馆借到小说；一个家庭可能共享三个流媒体账号，仍会发现有想看的看不到。\n\n两者的费用差异在于结构，而不只是数额。图书馆使用者通过税收间接付费，一旦加入，服务几乎不受限制。流媒体用户按月付费，内容却分散在多家公司手中，影迷可能要订四家才能看到图书馆会员在一处就能获取的内容，尽管图书馆未必有新片。\n\n内容范围则更接近势均力敌。流媒体立即提供庞大的目录，但版权到期后作品就会消失。图书馆藏品较少，却会长期保存，按居民要求采购，也保存那些平台认为无利可图的本地资料。\n\n它们在社区中的角色差别最为鲜明。图书馆还是一个场所：温暖的房间、语言课堂、为家中没有安静书桌的学生准备的座位。流媒体服务则是私人的，这正是它的吸引力所在。\n\n在我看来，公共资金继续支持图书馆仍然合理，因为它们提供了市场不会提供的：免费获取、实体庇护所与长期保存。图书馆可以借鉴流媒体最好的功能，例如在线借阅与优秀推荐，而不必放弃它作为公共机构的本色。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Compares access, cost, range and community role, then gives a reasoned view on public funding.",
        "commentZh": "比较获取、费用、内容与社区角色，并就公共资金给出有理由的看法。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Organised by criterion rather than by object, which keeps the comparison balanced throughout.",
        "commentZh": "按比较维度而不是按对象组织，使比较始终均衡。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise contrastive language such as 'in structure rather than merely in amount' and 'a more even contest'.",
        "commentZh": "in structure rather than merely in amount、a more even contest 等对比表达准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Sophisticated but controlled sentences; a couple of clauses are dense yet grammatical.",
        "commentZh": "句式成熟且可控，个别从句信息密集但语法正确。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "比较类作文最难的是均衡，本文按获取、费用、内容、社区角色四个维度逐项比较，而不是先讲完图书馆再讲流媒体，这一点处理得很好。具体例子（戴希曼图书馆、多家订阅）让比较落地，结尾也没有简单站队，而是提出图书馆可以借鉴流媒体的在线借阅与推荐。改进方向：可补充流媒体在音乐与影视方面的优势细节，让内容范围一段更均衡；费用一段若能给出订阅金额会更具体。整体成熟、有判断力。"
  },
  {
    "id": "mws5-037",
    "promptId": "mwp3-097",
    "title": "Argumentative Essay: Restricting loudspeakers in public parks",
    "prompt": "A parks committee in Vancouver is considering a rule that would ban loudspeakers in public parks except at events with a permit. Some residents say music and announcements ruin the peace, while community groups argue that outdoor classes and small festivals need sound equipment. Write an essay giving your opinion on restricting loudspeakers in parks. Develop your argument with reasons and examples, and respond to the strongest counterargument. Write at least 280 words.",
    "promptZh": "温哥华一个公园委员会正在考虑一项规定：除获批活动外，公共公园禁止使用扩音器。一些居民说音乐和广播破坏了宁静，社区团体则认为户外课程和小型节庆需要音响设备。请写一篇议论文，就限制公园扩音器表明看法。用理由和例子展开论证，并回应最有力的反方观点。不少于280词。",
    "type": "argumentative-essay",
    "level": "C1",
    "topic": "restricting loudspeakers in public parks",
    "topicZh": "限制公园里的扩音器",
    "wordCount": 283,
    "essay": "A park is one of the few places in a city where nobody needs a ticket, yet loudspeakers can turn it into a private venue. I support the proposed rule, on one condition: the permit should be simple, free for small community groups, and clear about where amplified sound is allowed.\n\nThe first reason is that parks are shared space, and amplified sound is hard to escape. A birthday party's speaker may be pleasant to its guests, but it dominates a whole lawn. Residents with sensory sensitivities, babies, older people and workers on a night shift have no way to negotiate with a machine. I have watched a tai chi group abandon its usual corner because a fitness instructor's music started at eight o'clock every morning; the loss was quiet, but real.\n\nThe second reason is that a permit system does not silence community life; it organises it. Outdoor classes, school concerts and small festivals can still receive permits, and a designated area with fixed hours protects both the event and the peace. Vancouver already licenses large events, so the machinery exists. The committee could make the small-group permit online and free, with a sound limit rather than a ban.\n\nThe strongest counterargument is that permits create paperwork and favour groups who know how to fill in forms. That worry is fair. A well-designed rule answers it by keeping the form to one page, allowing a low-volume speaker without a permit, and reserving one lawn for spontaneous music.\n\nIn conclusion, I favour the restriction because the current system is effectively first come, loudest wins. With a light-touch permit and a clear map, the park can keep both its festivals and its quiet mornings.",
    "essayZh": "公园是城市里少数不需要门票的地方，但扩音器却能把它变成私人场地。我支持这项拟议规定，但有一个条件：许可应当简单，对小规模社区团体免费，并明确说明哪里可以使用扩音。\n\n第一个理由是，公园是共享空间，而扩大的声音很难躲避。生日聚会的音箱对宾客也许悦耳，却会占领整片草坪。对声音敏感的人、带婴儿的人、老人和上夜班的人，都无从与一台机器协商。我曾见过一个太极小组因为健身教练的音箱每天早晨八点响起而放弃原来的角落；这种损失很安静，却很真实。\n\n第二个理由是，许可制度并不会让社区生活沉寂，而是让它有序。户外课程、学校音乐会和小型节庆仍可申请许可，划定区域与固定时段能同时保护活动和宁静。温哥华已经在为大型活动发许可，相关机制已经存在。委员会完全可以把小组许可做成在线、免费，并规定音量上限而不是一律禁止。\n\n最有力的反方观点是：许可意味着表格负担，也会偏向那些懂得填写表格的团体。这种担心有道理。良好的规则应以这些方式回应：表格只有一页，低音量音箱无需许可，并保留一片草坪供即兴音乐使用。\n\n总之，我支持这项限制，因为现行做法实际上是谁先到、谁最响谁赢。有了轻量许可和清晰地图，公园既能保留节庆，也能守住安静的早晨。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "A clear qualified position is developed with reasons, examples and a direct answer to the main counterargument.",
        "commentZh": "立场明确且有条件，用理由与例子展开，并正面回应主要反方观点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The argument moves from principle to two reasons to concession to conclusion, with smooth linking.",
        "commentZh": "从原则到两条理由、让步、结论，衔接流畅。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Effective phrases such as 'private venue', 'light-touch permit' and 'first come, loudest wins'.",
        "commentZh": "private venue、light-touch permit、first come, loudest wins 等表达有力。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Complex sentences are accurate, with well-controlled concession and conditionals.",
        "commentZh": "复杂句准确，让步与条件句掌控良好。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章的立场不是简单支持或反对，而是“支持，但许可要简单、对小组免费”，这让论证更具可行性。太极小组的例子虽小，却具体说明了扩音器如何挤走安静的公共活动；对表格负担的让步也坦诚，随后给出单页表格、音量上限等解决方案。改进建议：可引用其他城市类似规定的效果；结尾“清晰地图”可说明具体分区。整体论证有力、平衡。"
  },
  {
    "id": "mws5-038",
    "promptId": "mwp3-098",
    "title": "Argumentative Essay: Teaching music to every child",
    "prompt": "A school board in Helsinki is deciding whether to fund free instrumental music lessons for every child from age seven to fifteen, or to spend the money on smaller class sizes. Supporters say music builds confidence and teamwork, while some parents would prefer more help with reading and maths. Write an essay arguing for or against universal free music lessons. Support your view with reasons and examples, and consider one opposing argument. Write at least 250 words.",
    "promptZh": "赫尔辛基一个校董会正在决定：是为七至十五岁的每个孩子免费提供乐器课，还是把钱用于缩小班级规模。支持者说音乐能培养自信和团队合作，一些家长则更希望得到阅读和数学方面的额外帮助。请写一篇议论文，论证你支持还是反对普及免费音乐课。用理由和例子支持观点，并考虑一种反对论点。不少于250词。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "teaching music to every child",
    "topicZh": "让每个孩子学音乐",
    "wordCount": 285,
    "essay": "The Helsinki school board faces a choice between free instrumental lessons for every child and smaller classes. I would fund universal music lessons, but at a modest level, and keep part of the budget for smaller classes in the early years. The question is not whether music is more important than reading, but what each purchase actually delivers.\n\nMusic teaches things that tests measure badly but employers notice: listening to others, keeping a promise to a group, and recovering after a public mistake. In my own school orchestra, a shy drummer became the person who counted the band in; nobody had expected that. Group lessons, such as a choir or a recorder class, are cheap and reach every child, while a personal violin lesson reaches few. If the board wants universality, it should start with group options.\n\nSmaller classes, meanwhile, have a real claim. A class of eighteen allows a teacher to notice which child is pretending to read, and early reading support changes lives more reliably than a trumpet. But class size is expensive: reducing all classes by three students may cost more than a whole arts programme, for a benefit that is uncertain at higher ages.\n\nThe strongest opposing argument is that parents who value music already pay for lessons, and public money should go where families cannot. That is fair, and it is exactly why free group music matters: the children who never get a chance are the shy drummer, not the child of a concert pianist.\n\nSo my answer is a compromise with a clear priority: universal group music for seven to eleven year-olds first, then evaluate it after two years and redirect money to early reading if the results disappoint.",
    "essayZh": "赫尔辛基校董会面临一个选择：为每个孩子提供免费乐器课，还是缩小班级规模。我会支持普及音乐课，但维持在适度水平，并把部分预算留给低年级的小班教学。问题不在于音乐是否比阅读更重要，而在于每一笔钱究竟能带来什么。\n\n音乐教给人的东西，考试很难衡量，雇主却看得到：倾听他人、对团队守信，以及在公开出错后重新站起来。在我自己的学校乐团里，一个害羞的鼓手后来成了数拍子带全队的人；谁也没料到会这样。合唱团或竖笛课这类小组课程既便宜又能覆盖每个孩子，而一对一小提琴课只能惠及少数人。若校董会追求普及，就应从小组形式开始。\n\n与此同时，小班教学也有真实理由。十八人的班级能让老师发现哪个孩子在假装读书，而早期的阅读支持比一支小号更可靠地改变人生。但小班太贵：把所有班级减三个人，成本可能超过一整套艺术课程，而在高年级，其收益并不确定。\n\n最有力的反对论点是：重视音乐的家长本就会自己付费，公共资金应投向家庭无力承担的地方。这话有道理，恰好也说明免费小组音乐为何重要：从未得到机会的，是那个害羞的鼓手，而不是钢琴家的孩子。\n\n因此我的答案是一个有明确优先级的折中：先为七至十一岁儿童提供普及的小组音乐课，两年后评估，若结果令人失望，就把资金转向早期阅读。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Argues a clear, qualified position, supports it with reasons and examples, and answers an opposing argument.",
        "commentZh": "论证明确且有条件的立场，用理由和例子支持，并回应反对论点。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Balances music and class size before proposing a compromise; the final priority is clearly signposted.",
        "commentZh": "先权衡音乐与小班，再提出折中，最后的优先级清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Appropriate phrases such as 'measure badly', 'public mistake' and 'redirect money'; a few general words repeat.",
        "commentZh": "measure badly、public mistake、redirect money 等表达恰当，个别泛词重复。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "A wide range of structures, including concession and conditionals, used accurately.",
        "commentZh": "让步句与条件句等结构丰富且准确。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章没有陷入“音乐对还是数学对”的二元争论，而是比较两种投入实际能带来什么，并提出先普及小组音乐、两年后评估的折中方案，很有政策思维。乐团鼓手的例子具体，也说明了音乐带来的非考试能力。对小班成本与收益的分析同样诚实。改进建议：可引用一两个关于音乐与阅读成绩的研究结论；评估标准应写得具体，例如出勤率或参与度。整体平衡、可操作。"
  },
  {
    "id": "mws5-039",
    "promptId": "mwp3-099",
    "title": "Review: A museum exhibition on everyday inventions",
    "prompt": "A science museum in London has opened an exhibition about the surprising history of everyday inventions, from the paper clip to the bicycle. Write a review for a weekend magazine. Describe two exhibits in detail, assess how well the exhibition works for both children and adults, and note one improvement you would suggest. Give a clear recommendation and write at least 200 words.",
    "promptZh": "伦敦一家科学博物馆新开了一场展览，讲述从回形针到自行车的日常发明背后令人惊讶的历史。请为一份周末杂志写一篇评测。详细描述两件展品，评价展览对儿童和成人的效果如何，并提出一项改进建议。给出明确的推荐意见，不少于200词。",
    "type": "review",
    "level": "C1",
    "topic": "a museum exhibition on everyday inventions",
    "topicZh": "日常发明主题博物馆展览",
    "wordCount": 258,
    "essay": "Everyday Inventions, at the Science Museum in London, makes a simple and pleasing argument: the paper clip and the bicycle are history too, and their stories are stranger than we assume.\n\nThe bicycle room is the heart of the exhibition. It begins with the wooden draisine of 1817, a machine you pushed with your feet, and moves through the penny-farthing to the safety bicycle that gave women independence in the 1890s. A short film of a workshop in Coventry shows men and women brazing frames by hand, and a wall of thirty different saddles invites visitors to compare designs. My favourite detail was a label explaining why early brakes were dangerous on cobblestones.\n\nThe paper clip exhibit is smaller but cleverer. It displays sixty shapes, explains the patents, and tells how the clip became a symbol of resistance in Norway during the war. A glass case with a handwritten note from a schoolchild is unexpectedly moving.\n\nHow well does it work for children and adults? Children are well served: the \"fix it yourself\" bench, where they can take apart a broken toaster, was crowded and happy. Adults may want more context on patents and manufacturing, and the labels are long - a full paragraph in small print beside each object.\n\nOne improvement I would suggest is a quiet hour with shorter, larger labels, perhaps with a QR code for those who want the full story.\n\nI recommend the exhibition warmly, especially for families with children aged eight to fourteen. Allow two hours, and do not skip the bicycle room.",
    "essayZh": "伦敦科学博物馆的《日常发明》提出了一个朴素而讨喜的观点：回形针和自行车也是历史，而它们的故事比我们想象的更离奇。\n\n自行车展厅是整个展览的核心。它从1817年的木制“跑步机”开始，那是一种用脚蹬地推动的机器，经过前轮巨大的“便士-法新”车，再到让女性在1890年代获得独立的安全自行车。一段考文垂工坊的短片展示了男女工匠手工焊接车架，还有一面陈列三十种车座的墙，邀请观众比较设计。我最喜欢的细节，是一张解释早期刹车为何在鹅卵石路面上危险的标签。\n\n回形针展区更小却更巧妙。它展示了六十种造型，讲解专利，还讲述了战时回形针如何成为挪威的抵抗象征。一个玻璃柜里放着小学生的亲笔便条，意外地动人。\n\n对儿童和成人效果如何？孩子得到了很好的照顾：那张“自己动手修”的工作台前，孩子们可以拆开一台坏掉的烤面包机，挤满了快活的小身影。成人可能想要更多关于专利和制造的背景，而标签偏长——每件展品旁边都是一整段小字。\n\n我会建议做一处改进：设一个安静时段，配上更短、更大的标签，并附上二维码供想读完整故事的人使用。\n\n我热忱推荐这场展览，尤其适合有八到十四岁孩子的家庭。留出两小时，不要跳过自行车展厅。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Describes two exhibits in detail, assesses children and adults separately, suggests an improvement and recommends.",
        "commentZh": "详细描述两件展品，分别评价儿童与成人体验，提出改进并给出推荐。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Moves from overall argument to two exhibits to audience to improvement to verdict, with clear transitions.",
        "commentZh": "从总观点到两件展品、受众、改进、结论，过渡清晰。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise museum vocabulary such as 'brazing frames', 'a wall of thirty different saddles' and 'context on patents'.",
        "commentZh": "brazing frames、a wall of thirty different saddles、context on patents 等博物馆用语准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Varied, accurate sentences with effective dashes and a rhetorical question; no errors that distract.",
        "commentZh": "句式多样准确，破折号与反问句运用有效，没有干扰阅读的错误。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "影评（展评）具体而不堆砌形容词：自行车展厅的跑步机、便士-法新车、安全自行车有清晰的历史线索，回形针展区则用小学生的便条收尾，情感与知识兼顾。对儿童与成人分开评价，还指出标签过长的问题，并提出安静时段与二维码的改进，十分中肯。改进建议：可说明展览的票价与参观时长对应关系；自行车刹车标签的例子可以引用原句。整体是一篇有品位、可信的展评。"
  },
  {
    "id": "mws5-040",
    "promptId": "mwp3-100",
    "title": "Discussion Essay: Banning junk food advertising near schools",
    "prompt": "A city health board in Glasgow is considering a ban on advertising for sugary snacks and fast food within a ten-minute walk of schools. Health campaigners say adverts shape children's choices, while local shop owners fear losing income and argue that parents are responsible for what children eat. Discuss both views and give your own opinion on banning junk food advertising near schools. Explain which side you find more convincing and why. Write at least 280 words.",
    "promptZh": "格拉斯哥一个城市卫生委员会正在考虑禁止在学校步行十分钟范围内的含糖零食和快餐广告。健康倡导者说广告会影响孩子的选择，当地店主则担心收入减少，并认为孩子吃什么应由家长负责。讨论双方观点，并就禁止学校附近垃圾食品广告给出你的看法。说明哪一方更有说服力以及原因。不少于280词。",
    "type": "discussion-essay",
    "level": "C1",
    "topic": "banning junk food advertising near schools",
    "topicZh": "禁止学校附近垃圾食品广告",
    "wordCount": 306,
    "essay": "Advertising for sugary snacks and fast food is part of the daily walk to school, and Glasgow's health board is right to consider what that does to children. Both sides of the argument deserve a hearing, but I find the health case more convincing, provided that shops receive practical support.\n\nHealth campaigners make a strong point about influence. Children do not choose what to eat in a laboratory; they choose from what is visible, affordable and attractive. A bus stop poster with a bright drink and a cartoon figure is advertising aimed at exactly the age group that has little money of its own but strong influence at home. Parents can say no once, but they cannot negotiate with every shop window on a ten-minute walk. The restriction is also modest: it targets advertising, not the sale of food, and leaves adults free to buy what they like.\n\nShop owners have a fair concern. A corner shop may depend on snack sales to survive, and a ban could reduce income while large supermarkets, which are often outside the restricted zone, lose nothing. They also argue that parents are responsible for what children eat, which is true in principle. Yet responsibility is easier to exercise in a city that does not place temptation every fifty metres, and families with long working hours cannot always supervise every purchase.\n\nWeighing the two, I find the health side more convincing because it addresses a structural cause rather than blaming individuals. But the shop owners' point should shape the policy: the city could offer a small transition fund, help shops display healthier snacks at the counter, and review the ban after a year.\n\nIn conclusion, I support the ban on advertising near schools, with support for small businesses. Protecting children's choices is worth more than a few metres of shop window.",
    "essayZh": "含糖零食和快餐的广告就在上学路上，格拉斯哥卫生委员会考虑它对儿童的影响，是正确的。争论双方都值得倾听，但只要给店主实际支持，我认为健康一方的理由更有说服力。\n\n健康倡导者在“影响”这一点上很有力。孩子并不是在实验室里选择吃什么，而是从看得见、买得起、吸引人的东西里选。公交站海报上鲜艳的饮料和卡通形象，正是针对这个没有多少零花钱、却在家里很有影响力的年龄段。家长可以拒绝一次，却无法与十分钟路程上的每一扇橱窗讨价还价。而且这项限制相当温和：它针对广告，而非食品销售，成年人仍可自由购买。\n\n店主的担忧也有道理。街角小店可能靠零食销售维持，禁令会减少收入，而往往位于限制区之外的大型超市却毫发无损。他们还主张孩子吃什么应由家长负责，原则上这没错。但责任在一座每五十米就设下诱惑的城市里更难履行，工作时间很长的家庭也不可能每次都监督。\n\n权衡之下，我认为健康一方更有说服力，因为它针对的是结构性原因，而不是责备个人。但店主的意见也应塑造政策：城市可以提供小额过渡基金，帮助小店在柜台摆放更健康的零食，并在一年后回顾禁令。\n\n总之，我支持在学校附近禁止广告，同时支持小企业。保护孩子的选择权，比几米的橱窗更值得。",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Discusses both views, states a clear opinion, and explains which side is more convincing and why.",
        "commentZh": "讨论双方观点，给出明确看法，并说明哪一方更有说服力及原因。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "Balanced paragraphs for each side, followed by explicit weighing and a policy suggestion.",
        "commentZh": "双方各一段，随后明确权衡并提出政策建议。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 8,
        "maxScore": 9,
        "comment": "Precise language such as 'structural cause', 'transition fund' and 'temptation every fifty metres'.",
        "commentZh": "structural cause、transition fund、temptation every fifty metres 等表达准确。"
      },
      {
        "criterion": "Grammatical Range and Accuracy",
        "criterionZh": "语法多样性与准确性",
        "score": 8,
        "maxScore": 9,
        "comment": "Controlled complex sentences, including a concessive clause and a colon list; very few errors.",
        "commentZh": "复杂句掌控良好，含让步从句与冒号列举，错误极少。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章公平呈现双方：健康倡导者的“孩子从看得见的东西中选择”与店主的收入担忧、家长责任论都讲得具体。作者最终支持禁令，但不是简单站队，而是指出责任在不设诱惑的城市里更容易履行，并提出过渡基金、柜台陈列与一年后回顾，让结论可执行。改进建议：可引用确切的证据，例如广告暴露与购买行为的关联研究；“几米橱窗”的结尾生动，但也稍显轻巧。整体论证平衡、成熟。"
  }
];
