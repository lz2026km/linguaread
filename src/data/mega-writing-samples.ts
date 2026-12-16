// Content workstream A (v7.1.35): 100 original model essays plus 400 expanded
// essays matched to mega-writing-prompts-2.ts. Each sample includes a model
// essay, per-criterion rubric scores and specific Chinese feedback.
import { megaWritingSamples2 } from './mega-writing-samples-2';
import { megaWritingSamples3 } from './mega-writing-samples-3';
import { megaWritingSamples4 } from './mega-writing-samples-4';
import { countWords } from '../utils/wordCount';
export interface WritingRubricScore {
  criterion: string;
  criterionZh: string;
  score: number;
  maxScore: number;
  comment: string;
  commentZh: string;
}

export interface ModelEssay {
  id: string;
  promptId: string;
  title: string;
  prompt: string;
  promptZh: string;
  type: string;
  level: string;
  topic: string;
  topicZh: string;
  wordCount: number;
  essay: string;
  rubric: WritingRubricScore[];
  overallBand: number;
  feedbackZh: string;
}

const megaWritingSamplesBase: ModelEssay[] = [
  {
    "id": "mws-001",
    "promptId": "wp-001",
    "title": "Argumentative Essay: Remote Work",
    "prompt": "Write an essay discussing whether employees are more productive at home. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论员工在家是否更高效。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "remote work",
    "topicZh": "远程办公",
    "wordCount": 313,
    "essay": "Few debates about remote work stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: remote work gives employees more control over their time and removes hours of daily commuting.\n\nThe strongest reason is practical. Remote work gives employees more control over their time and removes hours of daily commuting. A software firm that moved to three office days reported faster project delivery but weaker onboarding for new staff. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. It also widens the pool of talent a company can hire, because location matters less. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: managers worry that informal mentoring and spontaneous collaboration disappear when teams are scattered. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe real question is not where people work but how work is organised. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“远程办公”这一主题，立场明确，结构完整。一家改为每周三天到岗的软件公司报告项目交付更快，但新员工入职培训变弱。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-002",
    "promptId": "wp-002",
    "title": "Discuss Both Views: Remote Work",
    "prompt": "Some people argue strongly about whether employees are more productive at home, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就员工在家是否更高效争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "remote work",
    "topicZh": "远程办公",
    "wordCount": 296,
    "essay": "Remote work is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Remote work gives employees more control over their time and removes hours of daily commuting. They add that it also widens the pool of talent a company can hire, because location matters less. A concrete example supports them: a software firm that moved to three office days reported faster project delivery but weaker onboarding for new staff. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that managers worry that informal mentoring and spontaneous collaboration disappear when teams are scattered. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The real question is not where people work but how work is organised. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“远程办公”这一主题，立场明确，结构完整。一家改为每周三天到岗的软件公司报告项目交付更快，但新员工入职培训变弱。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-003",
    "promptId": "wp-003",
    "title": "Personal Narrative: A Moment That Changed My View on Remote Work",
    "prompt": "Tell the story of one moment when remote work changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述远程办公改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "remote work",
    "topicZh": "远程办公",
    "wordCount": 275,
    "essay": "I used to treat the debate about remote work as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Remote work gives employees more control over their time and removes hours of daily commuting. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Managers worry that informal mentoring and spontaneous collaboration disappear when teams are scattered. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a software firm that moved to three office days reported faster project delivery but weaker onboarding for new staff. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether remote work is good or bad. The real question is not where people work but how work is organised. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“远程办公”这一主题，立场明确，结构完整。一家改为每周三天到岗的软件公司报告项目交付更快，但新员工入职培训变弱。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-004",
    "promptId": "wp-004",
    "title": "Formal Report: Recommendations on Remote Work",
    "prompt": "Write a short report for a decision-maker on whether employees are more productive at home. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于员工在家是否更高效的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "remote work",
    "topicZh": "远程办公",
    "wordCount": 285,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Remote work. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, remote work gives employees more control over their time and removes hours of daily commuting. Second, it also widens the pool of talent a company can hire, because location matters less. Third, the evidence is not uniformly positive: managers worry that informal mentoring and spontaneous collaboration disappear when teams are scattered. A field example illustrates the mixed picture: a software firm that moved to three office days reported faster project delivery but weaker onboarding for new staff.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The real question is not where people work but how work is organised. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“远程办公”这一主题，立场明确，结构完整。一家改为每周三天到岗的软件公司报告项目交付更快，但新员工入职培训变弱。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-005",
    "promptId": "wp-005",
    "title": "Argumentative Essay: Social Media",
    "prompt": "Write an essay discussing how it changes the way young people communicate. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论它如何改变年轻人的交流方式。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "social media",
    "topicZh": "社交媒体",
    "wordCount": 320,
    "essay": "Few debates about social media stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: social media lets people maintain friendships across distance and share useful information almost instantly.\n\nThe strongest reason is practical. Social media lets people maintain friendships across distance and share useful information almost instantly. During a flood, residents used a neighbourhood group to coordinate shelters, but the same platform spread false evacuation warnings. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. For small businesses and independent creators, it offers cheap access to an audience that was once expensive to reach. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: critics point out that recommendation algorithms reward outrage, which can distort public debate. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe value of a network depends less on the technology than on the norms people bring to it. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“社交媒体”这一主题，立场明确，结构完整。洪水期间，居民用邻里群组协调避难所，但同一平台也传播了虚假的疏散警报。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-006",
    "promptId": "wp-006",
    "title": "Discuss Both Views: Social Media",
    "prompt": "Some people argue strongly about how it changes the way young people communicate, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就它如何改变年轻人的交流方式争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "social media",
    "topicZh": "社交媒体",
    "wordCount": 304,
    "essay": "Social media is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Social media lets people maintain friendships across distance and share useful information almost instantly. They add that for small businesses and independent creators, it offers cheap access to an audience that was once expensive to reach. A concrete example supports them: during a flood, residents used a neighbourhood group to coordinate shelters, but the same platform spread false evacuation warnings. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that critics point out that recommendation algorithms reward outrage, which can distort public debate. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The value of a network depends less on the technology than on the norms people bring to it. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“社交媒体”这一主题，立场明确，结构完整。洪水期间，居民用邻里群组协调避难所，但同一平台也传播了虚假的疏散警报。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-007",
    "promptId": "wp-007",
    "title": "Personal Narrative: A Moment That Changed My View on Social Media",
    "prompt": "Tell the story of one moment when social media changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述社交媒体改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "social media",
    "topicZh": "社交媒体",
    "wordCount": 279,
    "essay": "I used to treat the debate about social media as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Social media lets people maintain friendships across distance and share useful information almost instantly. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Critics point out that recommendation algorithms reward outrage, which can distort public debate. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: during a flood, residents used a neighbourhood group to coordinate shelters, but the same platform spread false evacuation warnings. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether social media is good or bad. The value of a network depends less on the technology than on the norms people bring to it. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“社交媒体”这一主题，立场明确，结构完整。洪水期间，居民用邻里群组协调避难所，但同一平台也传播了虚假的疏散警报。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-008",
    "promptId": "wp-008",
    "title": "Formal Report: Recommendations on Social Media",
    "prompt": "Write a short report for a decision-maker on how it changes the way young people communicate. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于它如何改变年轻人的交流方式的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "social media",
    "topicZh": "社交媒体",
    "wordCount": 275,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Social media. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, social media lets people maintain friendships across distance and share useful information almost instantly. Second, for small businesses and independent creators, it offers cheap access to an audience that was once expensive to reach. Third, the evidence is not uniformly positive: critics point out that recommendation algorithms reward outrage, which can distort public debate. A field example illustrates the mixed picture: during a flood, residents used a neighbourhood group to coordinate shelters, but the same platform spread false evacuation warnings.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The value of a network depends less on the technology than on the norms people bring to it. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“社交媒体”这一主题，立场明确，结构完整。洪水期间，居民用邻里群组协调避难所，但同一平台也传播了虚假的疏散警报。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-009",
    "promptId": "wp-009",
    "title": "Argumentative Essay: Climate Change",
    "prompt": "Write an essay discussing whether individual action can make a difference. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论个人行动是否能带来改变。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "climate change",
    "topicZh": "气候变化",
    "wordCount": 314,
    "essay": "Few debates about climate change stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: cutting emissions now is cheaper than paying for floods, heatwaves and crop failures later.\n\nThe strongest reason is practical. Cutting emissions now is cheaper than paying for floods, heatwaves and crop failures later. A city that replaced coal heating with heat pumps saw winter air pollution fall while household bills initially rose. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Many solutions, such as insulation and public transport, also create jobs and improve daily life. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: some governments argue that rapid restrictions could raise energy prices for ordinary families. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe choice is not between the economy and the climate but between different ways of investing. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“气候变化”这一主题，立场明确，结构完整。一座用热泵取代燃煤取暖的城市冬季空气污染下降，但家庭账单起初上升。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-010",
    "promptId": "wp-010",
    "title": "Discuss Both Views: Climate Change",
    "prompt": "Some people argue strongly about whether individual action can make a difference, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就个人行动是否能带来改变争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "climate change",
    "topicZh": "气候变化",
    "wordCount": 298,
    "essay": "Climate change is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Cutting emissions now is cheaper than paying for floods, heatwaves and crop failures later. They add that many solutions, such as insulation and public transport, also create jobs and improve daily life. A concrete example supports them: a city that replaced coal heating with heat pumps saw winter air pollution fall while household bills initially rose. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that some governments argue that rapid restrictions could raise energy prices for ordinary families. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The choice is not between the economy and the climate but between different ways of investing. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“气候变化”这一主题，立场明确，结构完整。一座用热泵取代燃煤取暖的城市冬季空气污染下降，但家庭账单起初上升。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-011",
    "promptId": "wp-011",
    "title": "Personal Narrative: A Moment That Changed My View on Climate Change",
    "prompt": "Tell the story of one moment when climate change changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述气候变化改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "climate change",
    "topicZh": "气候变化",
    "wordCount": 277,
    "essay": "I used to treat the debate about climate change as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Cutting emissions now is cheaper than paying for floods, heatwaves and crop failures later. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Some governments argue that rapid restrictions could raise energy prices for ordinary families. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a city that replaced coal heating with heat pumps saw winter air pollution fall while household bills initially rose. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether climate change is good or bad. The choice is not between the economy and the climate but between different ways of investing. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“气候变化”这一主题，立场明确，结构完整。一座用热泵取代燃煤取暖的城市冬季空气污染下降，但家庭账单起初上升。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-012",
    "promptId": "wp-012",
    "title": "Formal Report: Recommendations on Climate Change",
    "prompt": "Write a short report for a decision-maker on whether individual action can make a difference. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于个人行动是否能带来改变的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "climate change",
    "topicZh": "气候变化",
    "wordCount": 287,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Climate change. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, cutting emissions now is cheaper than paying for floods, heatwaves and crop failures later. Second, many solutions, such as insulation and public transport, also create jobs and improve daily life. Third, the evidence is not uniformly positive: some governments argue that rapid restrictions could raise energy prices for ordinary families. A field example illustrates the mixed picture: a city that replaced coal heating with heat pumps saw winter air pollution fall while household bills initially rose.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The choice is not between the economy and the climate but between different ways of investing. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“气候变化”这一主题，立场明确，结构完整。一座用热泵取代燃煤取暖的城市冬季空气污染下降，但家庭账单起初上升。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-013",
    "promptId": "wp-013",
    "title": "Argumentative Essay: Artificial Intelligence",
    "prompt": "Write an essay discussing how AI should be regulated in education. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论教育中应如何监管人工智能。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "artificial intelligence",
    "topicZh": "人工智能",
    "wordCount": 314,
    "essay": "Few debates about artificial intelligence stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: aI tools can remove repetitive work and help experts spot patterns they would otherwise miss.\n\nThe strongest reason is practical. AI tools can remove repetitive work and help experts spot patterns they would otherwise miss. A hospital found that a screening model helped radiologists prioritise scans, yet it underperformed on images from a different machine. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Used well, they make services faster and more accessible, from translation to medical screening. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: the same systems can reproduce the biases in their training data and make confident mistakes. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe useful question is who is responsible when a recommendation is wrong. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“人工智能”这一主题，立场明确，结构完整。一家医院发现筛查模型能帮助放射科医生优先处理扫描，但它在另一台机器的图像上表现不佳。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-014",
    "promptId": "wp-014",
    "title": "Discuss Both Views: Artificial Intelligence",
    "prompt": "Some people argue strongly about how AI should be regulated in education, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就教育中应如何监管人工智能争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "artificial intelligence",
    "topicZh": "人工智能",
    "wordCount": 297,
    "essay": "Artificial intelligence is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. AI tools can remove repetitive work and help experts spot patterns they would otherwise miss. They add that used well, they make services faster and more accessible, from translation to medical screening. A concrete example supports them: a hospital found that a screening model helped radiologists prioritise scans, yet it underperformed on images from a different machine. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that the same systems can reproduce the biases in their training data and make confident mistakes. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The useful question is who is responsible when a recommendation is wrong. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“人工智能”这一主题，立场明确，结构完整。一家医院发现筛查模型能帮助放射科医生优先处理扫描，但它在另一台机器的图像上表现不佳。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-015",
    "promptId": "wp-015",
    "title": "Personal Narrative: A Moment That Changed My View on Artificial Intelligence",
    "prompt": "Tell the story of one moment when artificial intelligence changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述人工智能改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "artificial intelligence",
    "topicZh": "人工智能",
    "wordCount": 277,
    "essay": "I used to treat the debate about artificial intelligence as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: AI tools can remove repetitive work and help experts spot patterns they would otherwise miss. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. The same systems can reproduce the biases in their training data and make confident mistakes. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a hospital found that a screening model helped radiologists prioritise scans, yet it underperformed on images from a different machine. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether artificial intelligence is good or bad. The useful question is who is responsible when a recommendation is wrong. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“人工智能”这一主题，立场明确，结构完整。一家医院发现筛查模型能帮助放射科医生优先处理扫描，但它在另一台机器的图像上表现不佳。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-016",
    "promptId": "wp-016",
    "title": "Formal Report: Recommendations on Artificial Intelligence",
    "prompt": "Write a short report for a decision-maker on how AI should be regulated in education. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于教育中应如何监管人工智能的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "artificial intelligence",
    "topicZh": "人工智能",
    "wordCount": 286,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Artificial intelligence. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, aI tools can remove repetitive work and help experts spot patterns they would otherwise miss. Second, used well, they make services faster and more accessible, from translation to medical screening. Third, the evidence is not uniformly positive: the same systems can reproduce the biases in their training data and make confident mistakes. A field example illustrates the mixed picture: a hospital found that a screening model helped radiologists prioritise scans, yet it underperformed on images from a different machine.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The useful question is who is responsible when a recommendation is wrong. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“人工智能”这一主题，立场明确，结构完整。一家医院发现筛查模型能帮助放射科医生优先处理扫描，但它在另一台机器的图像上表现不佳。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-017",
    "promptId": "wp-017",
    "title": "Argumentative Essay: University Education",
    "prompt": "Write an essay discussing whether a degree is still worth the cost. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论大学学位是否仍然物有所值。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "university education",
    "topicZh": "大学教育",
    "wordCount": 327,
    "essay": "Few debates about university education stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: universities do more than deliver knowledge: they teach people to question evidence and work with others.\n\nThe strongest reason is practical. Universities do more than deliver knowledge: they teach people to question evidence and work with others. An employer interviewed by a careers service said she valued lab work and group projects more than lecture attendance. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Graduates also earn more on average, although much depends on the field and the economy they enter. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: critics ask why students should pay large fees when much of the same material is available online. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe debate is really about what a degree should certify: knowledge, skills or the opportunity to build a network. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“大学教育”这一主题，立场明确，结构完整。一位接受就业服务采访的雇主说，她更看重实验和小组项目，而非课堂出勤。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-018",
    "promptId": "wp-018",
    "title": "Discuss Both Views: University Education",
    "prompt": "Some people argue strongly about whether a degree is still worth the cost, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就大学学位是否仍然物有所值争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "university education",
    "topicZh": "大学教育",
    "wordCount": 309,
    "essay": "University education is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Universities do more than deliver knowledge: they teach people to question evidence and work with others. They add that graduates also earn more on average, although much depends on the field and the economy they enter. A concrete example supports them: an employer interviewed by a careers service said she valued lab work and group projects more than lecture attendance. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that critics ask why students should pay large fees when much of the same material is available online. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The debate is really about what a degree should certify: knowledge, skills or the opportunity to build a network. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“大学教育”这一主题，立场明确，结构完整。一位接受就业服务采访的雇主说，她更看重实验和小组项目，而非课堂出勤。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-019",
    "promptId": "wp-019",
    "title": "Personal Narrative: A Moment That Changed My View on University Education",
    "prompt": "Tell the story of one moment when university education changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述大学教育改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "university education",
    "topicZh": "大学教育",
    "wordCount": 286,
    "essay": "I used to treat the debate about university education as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Universities do more than deliver knowledge: they teach people to question evidence and work with others. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Critics ask why students should pay large fees when much of the same material is available online. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: an employer interviewed by a careers service said she valued lab work and group projects more than lecture attendance. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether university education is good or bad. The debate is really about what a degree should certify: knowledge, skills or the opportunity to build a network. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“大学教育”这一主题，立场明确，结构完整。一位接受就业服务采访的雇主说，她更看重实验和小组项目，而非课堂出勤。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-020",
    "promptId": "wp-020",
    "title": "Formal Report: Recommendations on University Education",
    "prompt": "Write a short report for a decision-maker on whether a degree is still worth the cost. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于大学学位是否仍然物有所值的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "university education",
    "topicZh": "大学教育",
    "wordCount": 280,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: University education. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, universities do more than deliver knowledge: they teach people to question evidence and work with others. Second, graduates also earn more on average, although much depends on the field and the economy they enter. Third, the evidence is not uniformly positive: critics ask why students should pay large fees when much of the same material is available online. A field example illustrates the mixed picture: an employer interviewed by a careers service said she valued lab work and group projects more than lecture attendance.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The debate is really about what a degree should certify: knowledge, skills or the opportunity to build a network. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“大学教育”这一主题，立场明确，结构完整。一位接受就业服务采访的雇主说，她更看重实验和小组项目，而非课堂出勤。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-021",
    "promptId": "wp-021",
    "title": "Argumentative Essay: Public Transport",
    "prompt": "Write an essay discussing how cities can encourage people to leave their cars. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论城市如何鼓励人们少开车。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "public transport",
    "topicZh": "公共交通",
    "wordCount": 327,
    "essay": "Few debates about public transport stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: reliable buses and trains move far more people per metre of road than private cars do.\n\nThe strongest reason is practical. Reliable buses and trains move far more people per metre of road than private cars do. A city that added a light-rail line found ridership exceeded forecasts, but businesses along the construction route lost customers for two years. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Good networks also help people who cannot drive or afford a car, which makes them a matter of fairness. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: construction is expensive, and some routes attract few passengers outside rush hour. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe decision is not simply whether to build, but which routes to prioritise and how to fund them. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“公共交通”这一主题，立场明确，结构完整。一座新增轻轨线路的城市发现客流量超出预期，但施工沿线的商户两年内流失了顾客。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-022",
    "promptId": "wp-022",
    "title": "Discuss Both Views: Public Transport",
    "prompt": "Some people argue strongly about how cities can encourage people to leave their cars, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就城市如何鼓励人们少开车争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "public transport",
    "topicZh": "公共交通",
    "wordCount": 309,
    "essay": "Public transport is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Reliable buses and trains move far more people per metre of road than private cars do. They add that good networks also help people who cannot drive or afford a car, which makes them a matter of fairness. A concrete example supports them: a city that added a light-rail line found ridership exceeded forecasts, but businesses along the construction route lost customers for two years. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that construction is expensive, and some routes attract few passengers outside rush hour. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The decision is not simply whether to build, but which routes to prioritise and how to fund them. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“公共交通”这一主题，立场明确，结构完整。一座新增轻轨线路的城市发现客流量超出预期，但施工沿线的商户两年内流失了顾客。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-023",
    "promptId": "wp-023",
    "title": "Personal Narrative: A Moment That Changed My View on Public Transport",
    "prompt": "Tell the story of one moment when public transport changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述公共交通改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "public transport",
    "topicZh": "公共交通",
    "wordCount": 284,
    "essay": "I used to treat the debate about public transport as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Reliable buses and trains move far more people per metre of road than private cars do. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Construction is expensive, and some routes attract few passengers outside rush hour. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a city that added a light-rail line found ridership exceeded forecasts, but businesses along the construction route lost customers for two years. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether public transport is good or bad. The decision is not simply whether to build, but which routes to prioritise and how to fund them. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“公共交通”这一主题，立场明确，结构完整。一座新增轻轨线路的城市发现客流量超出预期，但施工沿线的商户两年内流失了顾客。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-024",
    "promptId": "wp-024",
    "title": "Formal Report: Recommendations on Public Transport",
    "prompt": "Write a short report for a decision-maker on how cities can encourage people to leave their cars. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于城市如何鼓励人们少开车的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "public transport",
    "topicZh": "公共交通",
    "wordCount": 280,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Public transport. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, reliable buses and trains move far more people per metre of road than private cars do. Second, good networks also help people who cannot drive or afford a car, which makes them a matter of fairness. Third, the evidence is not uniformly positive: construction is expensive, and some routes attract few passengers outside rush hour. A field example illustrates the mixed picture: a city that added a light-rail line found ridership exceeded forecasts, but businesses along the construction route lost customers for two years.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The decision is not simply whether to build, but which routes to prioritise and how to fund them. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“公共交通”这一主题，立场明确，结构完整。一座新增轻轨线路的城市发现客流量超出预期，但施工沿线的商户两年内流失了顾客。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-025",
    "promptId": "wp-025",
    "title": "Argumentative Essay: Healthy Eating",
    "prompt": "Write an essay discussing whether governments should tax unhealthy food. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论政府是否应对不健康食品征税。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "healthy eating",
    "topicZh": "健康饮食",
    "wordCount": 331,
    "essay": "Few debates about healthy eating stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: small changes in diet, such as eating more vegetables and drinking water instead of soda, produce measurable health gains.\n\nThe strongest reason is practical. Small changes in diet, such as eating more vegetables and drinking water instead of soda, produce measurable health gains. A school that replaced vending machines with fruit found that sales of the healthy option depended on price and display, not just education. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Cooking at home gives people more control over salt, sugar and portion size. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: experts warn that individual advice is weak if healthy food costs more and is harder to buy in poor neighbourhoods. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe question is whether to change individual habits or the environment that shapes them. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“健康饮食”这一主题，立场明确，结构完整。一所用水果取代自动售货机的学校发现，健康食品的销量取决于价格和陈列，而不仅是教育。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-026",
    "promptId": "wp-026",
    "title": "Discuss Both Views: Healthy Eating",
    "prompt": "Some people argue strongly about whether governments should tax unhealthy food, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就政府是否应对不健康食品征税争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "healthy eating",
    "topicZh": "健康饮食",
    "wordCount": 310,
    "essay": "Healthy eating is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Small changes in diet, such as eating more vegetables and drinking water instead of soda, produce measurable health gains. They add that cooking at home gives people more control over salt, sugar and portion size. A concrete example supports them: a school that replaced vending machines with fruit found that sales of the healthy option depended on price and display, not just education. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that experts warn that individual advice is weak if healthy food costs more and is harder to buy in poor neighbourhoods. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The question is whether to change individual habits or the environment that shapes them. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“健康饮食”这一主题，立场明确，结构完整。一所用水果取代自动售货机的学校发现，健康食品的销量取决于价格和陈列，而不仅是教育。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-027",
    "promptId": "wp-027",
    "title": "Personal Narrative: A Moment That Changed My View on Healthy Eating",
    "prompt": "Tell the story of one moment when healthy eating changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述健康饮食改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "healthy eating",
    "topicZh": "健康饮食",
    "wordCount": 291,
    "essay": "I used to treat the debate about healthy eating as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Small changes in diet, such as eating more vegetables and drinking water instead of soda, produce measurable health gains. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Experts warn that individual advice is weak if healthy food costs more and is harder to buy in poor neighbourhoods. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a school that replaced vending machines with fruit found that sales of the healthy option depended on price and display, not just education. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether healthy eating is good or bad. The question is whether to change individual habits or the environment that shapes them. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“健康饮食”这一主题，立场明确，结构完整。一所用水果取代自动售货机的学校发现，健康食品的销量取决于价格和陈列，而不仅是教育。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-028",
    "promptId": "wp-028",
    "title": "Formal Report: Recommendations on Healthy Eating",
    "prompt": "Write a short report for a decision-maker on whether governments should tax unhealthy food. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于政府是否应对不健康食品征税的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "healthy eating",
    "topicZh": "健康饮食",
    "wordCount": 281,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Healthy eating. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, small changes in diet, such as eating more vegetables and drinking water instead of soda, produce measurable health gains. Second, cooking at home gives people more control over salt, sugar and portion size. Third, the evidence is not uniformly positive: experts warn that individual advice is weak if healthy food costs more and is harder to buy in poor neighbourhoods. A field example illustrates the mixed picture: a school that replaced vending machines with fruit found that sales of the healthy option depended on price and display, not just education.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The question is whether to change individual habits or the environment that shapes them. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“健康饮食”这一主题，立场明确，结构完整。一所用水果取代自动售货机的学校发现，健康食品的销量取决于价格和陈列，而不仅是教育。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-029",
    "promptId": "wp-029",
    "title": "Argumentative Essay: Online Learning",
    "prompt": "Write an essay discussing what schools learned from remote classes. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论学校从远程课堂中学到了什么。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "online learning",
    "topicZh": "在线学习",
    "wordCount": 327,
    "essay": "Few debates about online learning stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: online learning makes courses available to people who cannot move to a campus or attend at a fixed hour.\n\nThe strongest reason is practical. Online learning makes courses available to people who cannot move to a campus or attend at a fixed hour. One university reported that short weekly quizzes doubled the share of students who finished an online course, while long video lectures did not. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Recorded lessons let students review difficult material at their own pace. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: completion rates are often low, and discussion is harder without face-to-face contact. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe evidence suggests the medium matters less than the design of the tasks and the support around them. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“在线学习”这一主题，立场明确，结构完整。一所大学报告，每周短测验让学生完成在线课程的比例翻倍，而长视频讲座没有这个效果。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-030",
    "promptId": "wp-030",
    "title": "Discuss Both Views: Online Learning",
    "prompt": "Some people argue strongly about what schools learned from remote classes, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就学校从远程课堂中学到了什么争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "online learning",
    "topicZh": "在线学习",
    "wordCount": 306,
    "essay": "Online learning is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Online learning makes courses available to people who cannot move to a campus or attend at a fixed hour. They add that recorded lessons let students review difficult material at their own pace. A concrete example supports them: one university reported that short weekly quizzes doubled the share of students who finished an online course, while long video lectures did not. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that completion rates are often low, and discussion is harder without face-to-face contact. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The evidence suggests the medium matters less than the design of the tasks and the support around them. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“在线学习”这一主题，立场明确，结构完整。一所大学报告，每周短测验让学生完成在线课程的比例翻倍，而长视频讲座没有这个效果。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-031",
    "promptId": "wp-031",
    "title": "Personal Narrative: A Moment That Changed My View on Online Learning",
    "prompt": "Tell the story of one moment when online learning changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述在线学习改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "online learning",
    "topicZh": "在线学习",
    "wordCount": 289,
    "essay": "I used to treat the debate about online learning as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Online learning makes courses available to people who cannot move to a campus or attend at a fixed hour. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Completion rates are often low, and discussion is harder without face-to-face contact. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: one university reported that short weekly quizzes doubled the share of students who finished an online course, while long video lectures did not. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether online learning is good or bad. The evidence suggests the medium matters less than the design of the tasks and the support around them. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“在线学习”这一主题，立场明确，结构完整。一所大学报告，每周短测验让学生完成在线课程的比例翻倍，而长视频讲座没有这个效果。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-032",
    "promptId": "wp-032",
    "title": "Formal Report: Recommendations on Online Learning",
    "prompt": "Write a short report for a decision-maker on what schools learned from remote classes. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于学校从远程课堂中学到了什么的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "online learning",
    "topicZh": "在线学习",
    "wordCount": 277,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Online learning. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, online learning makes courses available to people who cannot move to a campus or attend at a fixed hour. Second, recorded lessons let students review difficult material at their own pace. Third, the evidence is not uniformly positive: completion rates are often low, and discussion is harder without face-to-face contact. A field example illustrates the mixed picture: one university reported that short weekly quizzes doubled the share of students who finished an online course, while long video lectures did not.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The evidence suggests the medium matters less than the design of the tasks and the support around them. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“在线学习”这一主题，立场明确，结构完整。一所大学报告，每周短测验让学生完成在线课程的比例翻倍，而长视频讲座没有这个效果。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-033",
    "promptId": "wp-033",
    "title": "Argumentative Essay: Tourism",
    "prompt": "Write an essay discussing how to balance tourist income with local life. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论如何平衡旅游收入与本地生活。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "tourism",
    "topicZh": "旅游业",
    "wordCount": 330,
    "essay": "Few debates about tourism stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: tourism creates jobs in places with few other industries and gives communities a reason to protect their heritage.\n\nThe strongest reason is practical. Tourism creates jobs in places with few other industries and gives communities a reason to protect their heritage. A coastal town that limited holiday rentals for one season reported higher rents for residents but fewer jobs for cleaners and waiters. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Visitors also bring income to restaurants, guides and small hotels that would otherwise struggle. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: in popular cities, short-term rentals push up housing costs and crowded streets reduce residents' quality of life. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe aim should be not to stop tourism but to decide who pays for it and who gains. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“旅游业”这一主题，立场明确，结构完整。一个在旺季限制度假短租的海滨小镇报告居民租金上升，但保洁员和服务员的工作减少。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-034",
    "promptId": "wp-034",
    "title": "Discuss Both Views: Tourism",
    "prompt": "Some people argue strongly about how to balance tourist income with local life, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就如何平衡旅游收入与本地生活争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "tourism",
    "topicZh": "旅游业",
    "wordCount": 310,
    "essay": "Tourism is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Tourism creates jobs in places with few other industries and gives communities a reason to protect their heritage. They add that visitors also bring income to restaurants, guides and small hotels that would otherwise struggle. A concrete example supports them: a coastal town that limited holiday rentals for one season reported higher rents for residents but fewer jobs for cleaners and waiters. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that in popular cities, short-term rentals push up housing costs and crowded streets reduce residents' quality of life. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The aim should be not to stop tourism but to decide who pays for it and who gains. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“旅游业”这一主题，立场明确，结构完整。一个在旺季限制度假短租的海滨小镇报告居民租金上升，但保洁员和服务员的工作减少。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-035",
    "promptId": "wp-035",
    "title": "Personal Narrative: A Moment That Changed My View on Tourism",
    "prompt": "Tell the story of one moment when tourism changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述旅游业改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "tourism",
    "topicZh": "旅游业",
    "wordCount": 289,
    "essay": "I used to treat the debate about tourism as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Tourism creates jobs in places with few other industries and gives communities a reason to protect their heritage. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. In popular cities, short-term rentals push up housing costs and crowded streets reduce residents' quality of life. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a coastal town that limited holiday rentals for one season reported higher rents for residents but fewer jobs for cleaners and waiters. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether tourism is good or bad. The aim should be not to stop tourism but to decide who pays for it and who gains. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“旅游业”这一主题，立场明确，结构完整。一个在旺季限制度假短租的海滨小镇报告居民租金上升，但保洁员和服务员的工作减少。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-036",
    "promptId": "wp-036",
    "title": "Formal Report: Recommendations on Tourism",
    "prompt": "Write a short report for a decision-maker on how to balance tourist income with local life. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于如何平衡旅游收入与本地生活的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "tourism",
    "topicZh": "旅游业",
    "wordCount": 281,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Tourism. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, tourism creates jobs in places with few other industries and gives communities a reason to protect their heritage. Second, visitors also bring income to restaurants, guides and small hotels that would otherwise struggle. Third, the evidence is not uniformly positive: in popular cities, short-term rentals push up housing costs and crowded streets reduce residents' quality of life. A field example illustrates the mixed picture: a coastal town that limited holiday rentals for one season reported higher rents for residents but fewer jobs for cleaners and waiters.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The aim should be not to stop tourism but to decide who pays for it and who gains. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“旅游业”这一主题，立场明确，结构完整。一个在旺季限制度假短租的海滨小镇报告居民租金上升，但保洁员和服务员的工作减少。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-037",
    "promptId": "wp-037",
    "title": "Argumentative Essay: Space Exploration",
    "prompt": "Write an essay discussing whether the money could be better spent on Earth. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论这笔钱是否应用在地球上。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "space exploration",
    "topicZh": "太空探索",
    "wordCount": 320,
    "essay": "Few debates about space exploration stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: space research has produced practical tools, from weather forecasting to navigation and lightweight materials.\n\nThe strongest reason is practical. Space research has produced practical tools, from weather forecasting to navigation and lightweight materials. A satellite programme improved storm warnings for fishing villages, while a crewed mission captured more public attention than any budget line. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Robotic missions, which cost less than crews and take greater risks, deliver most scientific results. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: opponents argue that the same money could fund hospitals or clean water on Earth. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe real disagreement is about how much of a limited budget should go to exploration rather than immediate needs. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“太空探索”这一主题，立场明确，结构完整。一个卫星项目改善了渔村的暴风雨警报，而一次载人任务获得的公众关注超过任何预算项目。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-038",
    "promptId": "wp-038",
    "title": "Discuss Both Views: Space Exploration",
    "prompt": "Some people argue strongly about whether the money could be better spent on Earth, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就这笔钱是否应用在地球上争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "space exploration",
    "topicZh": "太空探索",
    "wordCount": 304,
    "essay": "Space exploration is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Space research has produced practical tools, from weather forecasting to navigation and lightweight materials. They add that robotic missions, which cost less than crews and take greater risks, deliver most scientific results. A concrete example supports them: a satellite programme improved storm warnings for fishing villages, while a crewed mission captured more public attention than any budget line. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that opponents argue that the same money could fund hospitals or clean water on Earth. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The real disagreement is about how much of a limited budget should go to exploration rather than immediate needs. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“太空探索”这一主题，立场明确，结构完整。一个卫星项目改善了渔村的暴风雨警报，而一次载人任务获得的公众关注超过任何预算项目。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-039",
    "promptId": "wp-039",
    "title": "Personal Narrative: A Moment That Changed My View on Space Exploration",
    "prompt": "Tell the story of one moment when space exploration changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述太空探索改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "space exploration",
    "topicZh": "太空探索",
    "wordCount": 283,
    "essay": "I used to treat the debate about space exploration as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Space research has produced practical tools, from weather forecasting to navigation and lightweight materials. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Opponents argue that the same money could fund hospitals or clean water on Earth. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a satellite programme improved storm warnings for fishing villages, while a crewed mission captured more public attention than any budget line. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether space exploration is good or bad. The real disagreement is about how much of a limited budget should go to exploration rather than immediate needs. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“太空探索”这一主题，立场明确，结构完整。一个卫星项目改善了渔村的暴风雨警报，而一次载人任务获得的公众关注超过任何预算项目。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-040",
    "promptId": "wp-040",
    "title": "Formal Report: Recommendations on Space Exploration",
    "prompt": "Write a short report for a decision-maker on whether the money could be better spent on Earth. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于这笔钱是否应用在地球上的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "space exploration",
    "topicZh": "太空探索",
    "wordCount": 275,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Space exploration. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, space research has produced practical tools, from weather forecasting to navigation and lightweight materials. Second, robotic missions, which cost less than crews and take greater risks, deliver most scientific results. Third, the evidence is not uniformly positive: opponents argue that the same money could fund hospitals or clean water on Earth. A field example illustrates the mixed picture: a satellite programme improved storm warnings for fishing villages, while a crewed mission captured more public attention than any budget line.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The real disagreement is about how much of a limited budget should go to exploration rather than immediate needs. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“太空探索”这一主题，立场明确，结构完整。一个卫星项目改善了渔村的暴风雨警报，而一次载人任务获得的公众关注超过任何预算项目。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-041",
    "promptId": "wp-041",
    "title": "Argumentative Essay: Languages",
    "prompt": "Write an essay discussing why smaller languages are disappearing. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论小语种为何正在消失。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "languages",
    "topicZh": "语言",
    "wordCount": 321,
    "essay": "Few debates about languages stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: learning another language improves communication and gives people a way to understand how their own language works.\n\nThe strongest reason is practical. Learning another language improves communication and gives people a way to understand how their own language works. A hospital that hired bilingual staff found waiting times fell because patients explained their symptoms directly. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. In a global economy, multilingual employees can serve customers and negotiate across cultures. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: machine translation is improving quickly, so some argue that the time spent learning a language could be used elsewhere. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nTranslation tools transfer words, but trust and humour still depend on a person who understands the culture. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“语言”这一主题，立场明确，结构完整。一家聘用双语员工的医院发现，由于病人能直接说明症状，等候时间缩短了。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-042",
    "promptId": "wp-042",
    "title": "Discuss Both Views: Languages",
    "prompt": "Some people argue strongly about why smaller languages are disappearing, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就小语种为何正在消失争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "languages",
    "topicZh": "语言",
    "wordCount": 302,
    "essay": "Languages is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Learning another language improves communication and gives people a way to understand how their own language works. They add that in a global economy, multilingual employees can serve customers and negotiate across cultures. A concrete example supports them: a hospital that hired bilingual staff found waiting times fell because patients explained their symptoms directly. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that machine translation is improving quickly, so some argue that the time spent learning a language could be used elsewhere. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. Translation tools transfer words, but trust and humour still depend on a person who understands the culture. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“语言”这一主题，立场明确，结构完整。一家聘用双语员工的医院发现，由于病人能直接说明症状，等候时间缩短了。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-043",
    "promptId": "wp-043",
    "title": "Personal Narrative: A Moment That Changed My View on Languages",
    "prompt": "Tell the story of one moment when languages changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述语言改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "languages",
    "topicZh": "语言",
    "wordCount": 282,
    "essay": "I used to treat the debate about languages as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Learning another language improves communication and gives people a way to understand how their own language works. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Machine translation is improving quickly, so some argue that the time spent learning a language could be used elsewhere. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a hospital that hired bilingual staff found waiting times fell because patients explained their symptoms directly. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether languages is good or bad. Translation tools transfer words, but trust and humour still depend on a person who understands the culture. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“语言”这一主题，立场明确，结构完整。一家聘用双语员工的医院发现，由于病人能直接说明症状，等候时间缩短了。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-044",
    "promptId": "wp-044",
    "title": "Formal Report: Recommendations on Languages",
    "prompt": "Write a short report for a decision-maker on why smaller languages are disappearing. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于小语种为何正在消失的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "languages",
    "topicZh": "语言",
    "wordCount": 291,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Languages. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, learning another language improves communication and gives people a way to understand how their own language works. Second, in a global economy, multilingual employees can serve customers and negotiate across cultures. Third, the evidence is not uniformly positive: machine translation is improving quickly, so some argue that the time spent learning a language could be used elsewhere. A field example illustrates the mixed picture: a hospital that hired bilingual staff found waiting times fell because patients explained their symptoms directly.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. Translation tools transfer words, but trust and humour still depend on a person who understands the culture. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“语言”这一主题，立场明确，结构完整。一家聘用双语员工的医院发现，由于病人能直接说明症状，等候时间缩短了。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-045",
    "promptId": "wp-045",
    "title": "Argumentative Essay: Volunteering",
    "prompt": "Write an essay discussing what motivates people to help without pay. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论是什么激励人们无偿帮助他人。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "volunteering",
    "topicZh": "志愿服务",
    "wordCount": 316,
    "essay": "Few debates about volunteering stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: volunteering supplies help that tight budgets cannot pay for and gives the volunteer new skills and relationships.\n\nThe strongest reason is practical. Volunteering supplies help that tight budgets cannot pay for and gives the volunteer new skills and relationships. A food bank that relied on volunteers served thousands of families, but its coordinator admitted that turnover made training expensive. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Studies link regular volunteering with better mental health and stronger community ties. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: sceptics warn that unpaid work can hide the need for properly funded public services. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nVolunteering works best as a supplement to paid services, not a substitute for them. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“志愿服务”这一主题，立场明确，结构完整。一家依赖志愿者的食物银行服务了数千个家庭，但其协调员承认人员流动使培训成本高昂。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-046",
    "promptId": "wp-046",
    "title": "Discuss Both Views: Volunteering",
    "prompt": "Some people argue strongly about what motivates people to help without pay, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就是什么激励人们无偿帮助他人争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "volunteering",
    "topicZh": "志愿服务",
    "wordCount": 297,
    "essay": "Volunteering is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Volunteering supplies help that tight budgets cannot pay for and gives the volunteer new skills and relationships. They add that studies link regular volunteering with better mental health and stronger community ties. A concrete example supports them: a food bank that relied on volunteers served thousands of families, but its coordinator admitted that turnover made training expensive. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that sceptics warn that unpaid work can hide the need for properly funded public services. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. Volunteering works best as a supplement to paid services, not a substitute for them. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“志愿服务”这一主题，立场明确，结构完整。一家依赖志愿者的食物银行服务了数千个家庭，但其协调员承认人员流动使培训成本高昂。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-047",
    "promptId": "wp-047",
    "title": "Personal Narrative: A Moment That Changed My View on Volunteering",
    "prompt": "Tell the story of one moment when volunteering changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述志愿服务改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "volunteering",
    "topicZh": "志愿服务",
    "wordCount": 278,
    "essay": "I used to treat the debate about volunteering as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Volunteering supplies help that tight budgets cannot pay for and gives the volunteer new skills and relationships. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Sceptics warn that unpaid work can hide the need for properly funded public services. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a food bank that relied on volunteers served thousands of families, but its coordinator admitted that turnover made training expensive. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether volunteering is good or bad. Volunteering works best as a supplement to paid services, not a substitute for them. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“志愿服务”这一主题，立场明确，结构完整。一家依赖志愿者的食物银行服务了数千个家庭，但其协调员承认人员流动使培训成本高昂。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-048",
    "promptId": "wp-048",
    "title": "Formal Report: Recommendations on Volunteering",
    "prompt": "Write a short report for a decision-maker on what motivates people to help without pay. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于是什么激励人们无偿帮助他人的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "volunteering",
    "topicZh": "志愿服务",
    "wordCount": 286,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Volunteering. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, volunteering supplies help that tight budgets cannot pay for and gives the volunteer new skills and relationships. Second, studies link regular volunteering with better mental health and stronger community ties. Third, the evidence is not uniformly positive: sceptics warn that unpaid work can hide the need for properly funded public services. A field example illustrates the mixed picture: a food bank that relied on volunteers served thousands of families, but its coordinator admitted that turnover made training expensive.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. Volunteering works best as a supplement to paid services, not a substitute for them. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“志愿服务”这一主题，立场明确，结构完整。一家依赖志愿者的食物银行服务了数千个家庭，但其协调员承认人员流动使培训成本高昂。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-049",
    "promptId": "wp-049",
    "title": "Argumentative Essay: Sport",
    "prompt": "Write an essay discussing whether competitive sport teaches useful lessons. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论竞技体育是否能教给人有用的东西。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "sport",
    "topicZh": "体育",
    "wordCount": 314,
    "essay": "Few debates about sport stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: regular sport improves physical fitness and gives young people a structured way to spend their energy.\n\nThe strongest reason is practical. Regular sport improves physical fitness and gives young people a structured way to spend their energy. A youth league that introduced mandatory rest periods and free medical checks saw serious injuries fall without reducing participation. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Team sports also teach cooperation and how to lose gracefully. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: competitive systems can push children too hard, and injuries are common when training is poorly supervised. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe goal should be lifelong participation, not only the production of a few elite champions. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“体育”这一主题，立场明确，结构完整。一个引入强制休息和免费体检的青训联赛，在参与人数不下降的情况下减少了严重受伤。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-050",
    "promptId": "wp-050",
    "title": "Discuss Both Views: Sport",
    "prompt": "Some people argue strongly about whether competitive sport teaches useful lessons, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就竞技体育是否能教给人有用的东西争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "sport",
    "topicZh": "体育",
    "wordCount": 296,
    "essay": "Sport is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Regular sport improves physical fitness and gives young people a structured way to spend their energy. They add that team sports also teach cooperation and how to lose gracefully. A concrete example supports them: a youth league that introduced mandatory rest periods and free medical checks saw serious injuries fall without reducing participation. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that competitive systems can push children too hard, and injuries are common when training is poorly supervised. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The goal should be lifelong participation, not only the production of a few elite champions. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“体育”这一主题，立场明确，结构完整。一个引入强制休息和免费体检的青训联赛，在参与人数不下降的情况下减少了严重受伤。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-051",
    "promptId": "wp-051",
    "title": "Personal Narrative: A Moment That Changed My View on Sport",
    "prompt": "Tell the story of one moment when sport changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述体育改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "sport",
    "topicZh": "体育",
    "wordCount": 279,
    "essay": "I used to treat the debate about sport as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Regular sport improves physical fitness and gives young people a structured way to spend their energy. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Competitive systems can push children too hard, and injuries are common when training is poorly supervised. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a youth league that introduced mandatory rest periods and free medical checks saw serious injuries fall without reducing participation. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether sport is good or bad. The goal should be lifelong participation, not only the production of a few elite champions. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“体育”这一主题，立场明确，结构完整。一个引入强制休息和免费体检的青训联赛，在参与人数不下降的情况下减少了严重受伤。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-052",
    "promptId": "wp-052",
    "title": "Formal Report: Recommendations on Sport",
    "prompt": "Write a short report for a decision-maker on whether competitive sport teaches useful lessons. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于竞技体育是否能教给人有用的东西的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "sport",
    "topicZh": "体育",
    "wordCount": 285,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Sport. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, regular sport improves physical fitness and gives young people a structured way to spend their energy. Second, team sports also teach cooperation and how to lose gracefully. Third, the evidence is not uniformly positive: competitive systems can push children too hard, and injuries are common when training is poorly supervised. A field example illustrates the mixed picture: a youth league that introduced mandatory rest periods and free medical checks saw serious injuries fall without reducing participation.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The goal should be lifelong participation, not only the production of a few elite champions. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“体育”这一主题，立场明确，结构完整。一个引入强制休息和免费体检的青训联赛，在参与人数不下降的情况下减少了严重受伤。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-053",
    "promptId": "wp-053",
    "title": "Argumentative Essay: Music",
    "prompt": "Write an essay discussing how music affects concentration and mood. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论音乐如何影响专注与情绪。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "music",
    "topicZh": "音乐",
    "wordCount": 308,
    "essay": "Few debates about music stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: music education improves concentration, memory and the ability to work in a group.\n\nThe strongest reason is practical. Music education improves concentration, memory and the ability to work in a group. A primary school that kept orchestra lessons during budget cuts reported better attendance, though its test scores were unchanged. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Playing an instrument also teaches patience, because progress comes from small repetitions. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: when budgets are tight, critics see music as a luxury compared with reading and mathematics. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe debate is about what schools are for: test results or a broader education. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“音乐”这一主题，立场明确，结构完整。一所削减预算时仍保留管弦乐课的小学报告出勤率更高，尽管考试成绩没有变化。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-054",
    "promptId": "wp-054",
    "title": "Discuss Both Views: Music",
    "prompt": "Some people argue strongly about how music affects concentration and mood, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就音乐如何影响专注与情绪争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "music",
    "topicZh": "音乐",
    "wordCount": 293,
    "essay": "Music is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Music education improves concentration, memory and the ability to work in a group. They add that playing an instrument also teaches patience, because progress comes from small repetitions. A concrete example supports them: a primary school that kept orchestra lessons during budget cuts reported better attendance, though its test scores were unchanged. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that when budgets are tight, critics see music as a luxury compared with reading and mathematics. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The debate is about what schools are for: test results or a broader education. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“音乐”这一主题，立场明确，结构完整。一所削减预算时仍保留管弦乐课的小学报告出勤率更高，尽管考试成绩没有变化。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-055",
    "promptId": "wp-055",
    "title": "Personal Narrative: A Moment That Changed My View on Music",
    "prompt": "Tell the story of one moment when music changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述音乐改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "music",
    "topicZh": "音乐",
    "wordCount": 292,
    "essay": "I used to treat the debate about music as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Music education improves concentration, memory and the ability to work in a group. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. When budgets are tight, critics see music as a luxury compared with reading and mathematics. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a primary school that kept orchestra lessons during budget cuts reported better attendance, though its test scores were unchanged. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether music is good or bad. The debate is about what schools are for: test results or a broader education. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“音乐”这一主题，立场明确，结构完整。一所削减预算时仍保留管弦乐课的小学报告出勤率更高，尽管考试成绩没有变化。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-056",
    "promptId": "wp-056",
    "title": "Formal Report: Recommendations on Music",
    "prompt": "Write a short report for a decision-maker on how music affects concentration and mood. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于音乐如何影响专注与情绪的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "music",
    "topicZh": "音乐",
    "wordCount": 282,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Music. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, music education improves concentration, memory and the ability to work in a group. Second, playing an instrument also teaches patience, because progress comes from small repetitions. Third, the evidence is not uniformly positive: when budgets are tight, critics see music as a luxury compared with reading and mathematics. A field example illustrates the mixed picture: a primary school that kept orchestra lessons during budget cuts reported better attendance, though its test scores were unchanged.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The debate is about what schools are for: test results or a broader education. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“音乐”这一主题，立场明确，结构完整。一所削减预算时仍保留管弦乐课的小学报告出勤率更高，尽管考试成绩没有变化。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-057",
    "promptId": "wp-057",
    "title": "Argumentative Essay: Fast Fashion",
    "prompt": "Write an essay discussing whether cheap clothing is worth its hidden cost. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论廉价服装是否值得其隐藏代价。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "fast fashion",
    "topicZh": "快时尚",
    "wordCount": 321,
    "essay": "Few debates about fast fashion stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: cheap clothing makes fashion accessible to people with modest incomes and supports millions of jobs.\n\nThe strongest reason is practical. Cheap clothing makes fashion accessible to people with modest incomes and supports millions of jobs. After a brand published its supplier list, investigators found that one factory had fired workers who complained about safety. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Competition keeps prices low, which matters for families buying clothes for growing children. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: the industry uses enormous amounts of water and dye, and many workers are paid poorly in dangerous conditions. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nConsumers, companies and governments each bear part of the responsibility, and the cheapest solution is rarely the fairest. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“快时尚”这一主题，立场明确，结构完整。一家品牌公布供应商名单后，调查者发现一家工厂解雇了抱怨安全的工人。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-058",
    "promptId": "wp-058",
    "title": "Discuss Both Views: Fast Fashion",
    "prompt": "Some people argue strongly about whether cheap clothing is worth its hidden cost, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就廉价服装是否值得其隐藏代价争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "fast fashion",
    "topicZh": "快时尚",
    "wordCount": 304,
    "essay": "Fast fashion is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Cheap clothing makes fashion accessible to people with modest incomes and supports millions of jobs. They add that competition keeps prices low, which matters for families buying clothes for growing children. A concrete example supports them: after a brand published its supplier list, investigators found that one factory had fired workers who complained about safety. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that the industry uses enormous amounts of water and dye, and many workers are paid poorly in dangerous conditions. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. Consumers, companies and governments each bear part of the responsibility, and the cheapest solution is rarely the fairest. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“快时尚”这一主题，立场明确，结构完整。一家品牌公布供应商名单后，调查者发现一家工厂解雇了抱怨安全的工人。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-059",
    "promptId": "wp-059",
    "title": "Personal Narrative: A Moment That Changed My View on Fast Fashion",
    "prompt": "Tell the story of one moment when fast fashion changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述快时尚改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "fast fashion",
    "topicZh": "快时尚",
    "wordCount": 285,
    "essay": "I used to treat the debate about fast fashion as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Cheap clothing makes fashion accessible to people with modest incomes and supports millions of jobs. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. The industry uses enormous amounts of water and dye, and many workers are paid poorly in dangerous conditions. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: after a brand published its supplier list, investigators found that one factory had fired workers who complained about safety. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether fast fashion is good or bad. Consumers, companies and governments each bear part of the responsibility, and the cheapest solution is rarely the fairest. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“快时尚”这一主题，立场明确，结构完整。一家品牌公布供应商名单后，调查者发现一家工厂解雇了抱怨安全的工人。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-060",
    "promptId": "wp-060",
    "title": "Formal Report: Recommendations on Fast Fashion",
    "prompt": "Write a short report for a decision-maker on whether cheap clothing is worth its hidden cost. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于廉价服装是否值得其隐藏代价的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "fast fashion",
    "topicZh": "快时尚",
    "wordCount": 275,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Fast fashion. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, cheap clothing makes fashion accessible to people with modest incomes and supports millions of jobs. Second, competition keeps prices low, which matters for families buying clothes for growing children. Third, the evidence is not uniformly positive: the industry uses enormous amounts of water and dye, and many workers are paid poorly in dangerous conditions. A field example illustrates the mixed picture: after a brand published its supplier list, investigators found that one factory had fired workers who complained about safety.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. Consumers, companies and governments each bear part of the responsibility, and the cheapest solution is rarely the fairest. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“快时尚”这一主题，立场明确，结构完整。一家品牌公布供应商名单后，调查者发现一家工厂解雇了抱怨安全的工人。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-061",
    "promptId": "wp-061",
    "title": "Argumentative Essay: Mental Health",
    "prompt": "Write an essay discussing how workplaces can support wellbeing. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论职场如何支持心理健康。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "mental health",
    "topicZh": "心理健康",
    "wordCount": 309,
    "essay": "Few debates about mental health stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: talking openly about mental health encourages people to seek help earlier.\n\nThe strongest reason is practical. Talking openly about mental health encourages people to seek help earlier. A university that added same-week counselling appointments saw a rise in demand, but also a drop in students dropping out. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Employers benefit too, because untreated stress leads to absence and staff turnover. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: some psychologists worry that awareness campaigns can label ordinary sadness as illness or overwhelm limited services. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nAwareness without access helps nobody; the question is how to fund care as demand grows. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“心理健康”这一主题，立场明确，结构完整。一所大学增加当周心理咨询预约后，需求上升，但辍学学生比例下降。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-062",
    "promptId": "wp-062",
    "title": "Discuss Both Views: Mental Health",
    "prompt": "Some people argue strongly about how workplaces can support wellbeing, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就职场如何支持心理健康争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "mental health",
    "topicZh": "心理健康",
    "wordCount": 296,
    "essay": "Mental health is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Talking openly about mental health encourages people to seek help earlier. They add that employers benefit too, because untreated stress leads to absence and staff turnover. A concrete example supports them: a university that added same-week counselling appointments saw a rise in demand, but also a drop in students dropping out. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that some psychologists worry that awareness campaigns can label ordinary sadness as illness or overwhelm limited services. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. Awareness without access helps nobody; the question is how to fund care as demand grows. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“心理健康”这一主题，立场明确，结构完整。一所大学增加当周心理咨询预约后，需求上升，但辍学学生比例下降。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-063",
    "promptId": "wp-063",
    "title": "Personal Narrative: A Moment That Changed My View on Mental Health",
    "prompt": "Tell the story of one moment when mental health changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述心理健康改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "mental health",
    "topicZh": "心理健康",
    "wordCount": 278,
    "essay": "I used to treat the debate about mental health as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Talking openly about mental health encourages people to seek help earlier. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Some psychologists worry that awareness campaigns can label ordinary sadness as illness or overwhelm limited services. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a university that added same-week counselling appointments saw a rise in demand, but also a drop in students dropping out. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether mental health is good or bad. Awareness without access helps nobody; the question is how to fund care as demand grows. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“心理健康”这一主题，立场明确，结构完整。一所大学增加当周心理咨询预约后，需求上升，但辍学学生比例下降。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-064",
    "promptId": "wp-064",
    "title": "Formal Report: Recommendations on Mental Health",
    "prompt": "Write a short report for a decision-maker on how workplaces can support wellbeing. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于职场如何支持心理健康的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "mental health",
    "topicZh": "心理健康",
    "wordCount": 285,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Mental health. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, talking openly about mental health encourages people to seek help earlier. Second, employers benefit too, because untreated stress leads to absence and staff turnover. Third, the evidence is not uniformly positive: some psychologists worry that awareness campaigns can label ordinary sadness as illness or overwhelm limited services. A field example illustrates the mixed picture: a university that added same-week counselling appointments saw a rise in demand, but also a drop in students dropping out.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. Awareness without access helps nobody; the question is how to fund care as demand grows. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“心理健康”这一主题，立场明确，结构完整。一所大学增加当周心理咨询预约后，需求上升，但辍学学生比例下降。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-065",
    "promptId": "wp-065",
    "title": "Argumentative Essay: Food Waste",
    "prompt": "Write an essay discussing what households can do to waste less. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论家庭如何减少浪费。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "food waste",
    "topicZh": "食物浪费",
    "wordCount": 318,
    "essay": "Few debates about food waste stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: reducing food waste saves households money and reduces the water, land and fuel used in production.\n\nThe strongest reason is practical. Reducing food waste saves households money and reduces the water, land and fuel used in production. A restaurant that weighed its kitchen waste found that simple portion adjustments cut costs by a tenth within a month. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Supermarkets can sell imperfect produce at lower prices, which benefits both farmers and shoppers. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: strict food-safety and appearance standards, not only consumer habits, drive much of the waste. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nBlaming shoppers is easier than changing the supply chain, but it is less effective. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“食物浪费”这一主题，立场明确，结构完整。一家称量厨房垃圾的餐厅发现，简单的分量调整一个月内就把成本降低了一成。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-066",
    "promptId": "wp-066",
    "title": "Discuss Both Views: Food Waste",
    "prompt": "Some people argue strongly about what households can do to waste less, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就家庭如何减少浪费争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "food waste",
    "topicZh": "食物浪费",
    "wordCount": 300,
    "essay": "Food waste is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Reducing food waste saves households money and reduces the water, land and fuel used in production. They add that supermarkets can sell imperfect produce at lower prices, which benefits both farmers and shoppers. A concrete example supports them: a restaurant that weighed its kitchen waste found that simple portion adjustments cut costs by a tenth within a month. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that strict food-safety and appearance standards, not only consumer habits, drive much of the waste. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. Blaming shoppers is easier than changing the supply chain, but it is less effective. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“食物浪费”这一主题，立场明确，结构完整。一家称量厨房垃圾的餐厅发现，简单的分量调整一个月内就把成本降低了一成。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-067",
    "promptId": "wp-067",
    "title": "Personal Narrative: A Moment That Changed My View on Food Waste",
    "prompt": "Tell the story of one moment when food waste changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述食物浪费改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "food waste",
    "topicZh": "食物浪费",
    "wordCount": 280,
    "essay": "I used to treat the debate about food waste as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Reducing food waste saves households money and reduces the water, land and fuel used in production. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Strict food-safety and appearance standards, not only consumer habits, drive much of the waste. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a restaurant that weighed its kitchen waste found that simple portion adjustments cut costs by a tenth within a month. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether food waste is good or bad. Blaming shoppers is easier than changing the supply chain, but it is less effective. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“食物浪费”这一主题，立场明确，结构完整。一家称量厨房垃圾的餐厅发现，简单的分量调整一个月内就把成本降低了一成。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-068",
    "promptId": "wp-068",
    "title": "Formal Report: Recommendations on Food Waste",
    "prompt": "Write a short report for a decision-maker on what households can do to waste less. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于家庭如何减少浪费的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "food waste",
    "topicZh": "食物浪费",
    "wordCount": 289,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Food waste. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, reducing food waste saves households money and reduces the water, land and fuel used in production. Second, supermarkets can sell imperfect produce at lower prices, which benefits both farmers and shoppers. Third, the evidence is not uniformly positive: strict food-safety and appearance standards, not only consumer habits, drive much of the waste. A field example illustrates the mixed picture: a restaurant that weighed its kitchen waste found that simple portion adjustments cut costs by a tenth within a month.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. Blaming shoppers is easier than changing the supply chain, but it is less effective. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“食物浪费”这一主题，立场明确，结构完整。一家称量厨房垃圾的餐厅发现，简单的分量调整一个月内就把成本降低了一成。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-069",
    "promptId": "wp-069",
    "title": "Argumentative Essay: Cities",
    "prompt": "Write an essay discussing whether cities should rebuild around pedestrians. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论城市是否应围绕行人重建。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "cities",
    "topicZh": "城市",
    "wordCount": 314,
    "essay": "Few debates about cities stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: dense cities use land and energy more efficiently and bring jobs, schools and hospitals within reach.\n\nThe strongest reason is practical. Dense cities use land and energy more efficiently and bring jobs, schools and hospitals within reach. A city that legalised small apartment buildings saw rents stabilise, while a neighbour with strict zoning saw them double. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. They also generate the tax revenue that pays for rural services. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: rapid growth strains housing, transport and clean water, and the poorest residents are often pushed to the edge. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe choice is between managing growth and pretending it will not happen. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“城市”这一主题，立场明确，结构完整。一座允许小型公寓楼的城市的租金趋稳，而邻近严格分区城市的租金翻倍。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-070",
    "promptId": "wp-070",
    "title": "Discuss Both Views: Cities",
    "prompt": "Some people argue strongly about whether cities should rebuild around pedestrians, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就城市是否应围绕行人重建争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "cities",
    "topicZh": "城市",
    "wordCount": 296,
    "essay": "Cities is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Dense cities use land and energy more efficiently and bring jobs, schools and hospitals within reach. They add that they also generate the tax revenue that pays for rural services. A concrete example supports them: a city that legalised small apartment buildings saw rents stabilise, while a neighbour with strict zoning saw them double. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that rapid growth strains housing, transport and clean water, and the poorest residents are often pushed to the edge. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The choice is between managing growth and pretending it will not happen. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“城市”这一主题，立场明确，结构完整。一座允许小型公寓楼的城市的租金趋稳，而邻近严格分区城市的租金翻倍。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-071",
    "promptId": "wp-071",
    "title": "Personal Narrative: A Moment That Changed My View on Cities",
    "prompt": "Tell the story of one moment when cities changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述城市改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "cities",
    "topicZh": "城市",
    "wordCount": 278,
    "essay": "I used to treat the debate about cities as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Dense cities use land and energy more efficiently and bring jobs, schools and hospitals within reach. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Rapid growth strains housing, transport and clean water, and the poorest residents are often pushed to the edge. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a city that legalised small apartment buildings saw rents stabilise, while a neighbour with strict zoning saw them double. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether cities is good or bad. The choice is between managing growth and pretending it will not happen. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“城市”这一主题，立场明确，结构完整。一座允许小型公寓楼的城市的租金趋稳，而邻近严格分区城市的租金翻倍。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-072",
    "promptId": "wp-072",
    "title": "Formal Report: Recommendations on Cities",
    "prompt": "Write a short report for a decision-maker on whether cities should rebuild around pedestrians. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于城市是否应围绕行人重建的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "cities",
    "topicZh": "城市",
    "wordCount": 285,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Cities. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, dense cities use land and energy more efficiently and bring jobs, schools and hospitals within reach. Second, they also generate the tax revenue that pays for rural services. Third, the evidence is not uniformly positive: rapid growth strains housing, transport and clean water, and the poorest residents are often pushed to the edge. A field example illustrates the mixed picture: a city that legalised small apartment buildings saw rents stabilise, while a neighbour with strict zoning saw them double.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The choice is between managing growth and pretending it will not happen. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“城市”这一主题，立场明确，结构完整。一座允许小型公寓楼的城市的租金趋稳，而邻近严格分区城市的租金翻倍。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-073",
    "promptId": "wp-073",
    "title": "Argumentative Essay: Reading",
    "prompt": "Write an essay discussing how short-form video changes attention for books. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论短视频如何改变读书的注意力。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "reading",
    "topicZh": "阅读",
    "wordCount": 320,
    "essay": "Few debates about reading stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: reading long texts builds concentration and exposes people to complex arguments that short posts cannot carry.\n\nThe strongest reason is practical. Reading long texts builds concentration and exposes people to complex arguments that short posts cannot carry. A library that extended evening hours saw borrowing rise most among teenagers, who borrowed graphic novels rather than classics. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Fiction in particular seems to train empathy, as readers follow other lives in detail. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: supporters of screens reply that audio books and articles on phones reach people who would otherwise read nothing. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe question is not paper versus screen but whether people are reading attentively at all. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“阅读”这一主题，立场明确，结构完整。一家延长晚间开放时间的图书馆发现，借阅增长最多的是青少年，而他们借的是图像小说而非经典。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-074",
    "promptId": "wp-074",
    "title": "Discuss Both Views: Reading",
    "prompt": "Some people argue strongly about how short-form video changes attention for books, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就短视频如何改变读书的注意力争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "reading",
    "topicZh": "阅读",
    "wordCount": 302,
    "essay": "Reading is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Reading long texts builds concentration and exposes people to complex arguments that short posts cannot carry. They add that fiction in particular seems to train empathy, as readers follow other lives in detail. A concrete example supports them: a library that extended evening hours saw borrowing rise most among teenagers, who borrowed graphic novels rather than classics. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that supporters of screens reply that audio books and articles on phones reach people who would otherwise read nothing. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The question is not paper versus screen but whether people are reading attentively at all. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“阅读”这一主题，立场明确，结构完整。一家延长晚间开放时间的图书馆发现，借阅增长最多的是青少年，而他们借的是图像小说而非经典。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-075",
    "promptId": "wp-075",
    "title": "Personal Narrative: A Moment That Changed My View on Reading",
    "prompt": "Tell the story of one moment when reading changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述阅读改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "reading",
    "topicZh": "阅读",
    "wordCount": 281,
    "essay": "I used to treat the debate about reading as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Reading long texts builds concentration and exposes people to complex arguments that short posts cannot carry. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Supporters of screens reply that audio books and articles on phones reach people who would otherwise read nothing. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a library that extended evening hours saw borrowing rise most among teenagers, who borrowed graphic novels rather than classics. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether reading is good or bad. The question is not paper versus screen but whether people are reading attentively at all. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“阅读”这一主题，立场明确，结构完整。一家延长晚间开放时间的图书馆发现，借阅增长最多的是青少年，而他们借的是图像小说而非经典。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-076",
    "promptId": "wp-076",
    "title": "Formal Report: Recommendations on Reading",
    "prompt": "Write a short report for a decision-maker on how short-form video changes attention for books. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于短视频如何改变读书的注意力的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "reading",
    "topicZh": "阅读",
    "wordCount": 291,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Reading. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, reading long texts builds concentration and exposes people to complex arguments that short posts cannot carry. Second, fiction in particular seems to train empathy, as readers follow other lives in detail. Third, the evidence is not uniformly positive: supporters of screens reply that audio books and articles on phones reach people who would otherwise read nothing. A field example illustrates the mixed picture: a library that extended evening hours saw borrowing rise most among teenagers, who borrowed graphic novels rather than classics.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The question is not paper versus screen but whether people are reading attentively at all. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“阅读”这一主题，立场明确，结构完整。一家延长晚间开放时间的图书馆发现，借阅增长最多的是青少年，而他们借的是图像小说而非经典。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-077",
    "promptId": "wp-077",
    "title": "Argumentative Essay: Money",
    "prompt": "Write an essay discussing what young people should learn about saving. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论年轻人应了解哪些储蓄知识。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "money",
    "topicZh": "金钱",
    "wordCount": 308,
    "essay": "Few debates about money stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: personal finance education helps people avoid debt and plan for emergencies.\n\nThe strongest reason is practical. Personal finance education helps people avoid debt and plan for emergencies. A programme that gave matched savings to low-income workers saw them build a buffer, while a lecture-only course had no effect. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Small habits, such as automatic saving, matter more than complex investment strategies for most families. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: critics argue that advice is powerless when wages are low and housing costs high. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nKnowledge helps, but structure and income decide whether it can be used. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“金钱”这一主题，立场明确，结构完整。一个为低收入工人提供配比储蓄的项目让他们建立了缓冲金，而纯讲座课程毫无效果。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-078",
    "promptId": "wp-078",
    "title": "Discuss Both Views: Money",
    "prompt": "Some people argue strongly about what young people should learn about saving, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就年轻人应了解哪些储蓄知识争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "money",
    "topicZh": "金钱",
    "wordCount": 295,
    "essay": "Money is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Personal finance education helps people avoid debt and plan for emergencies. They add that small habits, such as automatic saving, matter more than complex investment strategies for most families. A concrete example supports them: a programme that gave matched savings to low-income workers saw them build a buffer, while a lecture-only course had no effect. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that critics argue that advice is powerless when wages are low and housing costs high. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. Knowledge helps, but structure and income decide whether it can be used. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“金钱”这一主题，立场明确，结构完整。一个为低收入工人提供配比储蓄的项目让他们建立了缓冲金，而纯讲座课程毫无效果。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-079",
    "promptId": "wp-079",
    "title": "Personal Narrative: A Moment That Changed My View on Money",
    "prompt": "Tell the story of one moment when money changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述金钱改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "money",
    "topicZh": "金钱",
    "wordCount": 291,
    "essay": "I used to treat the debate about money as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Personal finance education helps people avoid debt and plan for emergencies. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Critics argue that advice is powerless when wages are low and housing costs high. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a programme that gave matched savings to low-income workers saw them build a buffer, while a lecture-only course had no effect. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether money is good or bad. Knowledge helps, but structure and income decide whether it can be used. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“金钱”这一主题，立场明确，结构完整。一个为低收入工人提供配比储蓄的项目让他们建立了缓冲金，而纯讲座课程毫无效果。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-080",
    "promptId": "wp-080",
    "title": "Formal Report: Recommendations on Money",
    "prompt": "Write a short report for a decision-maker on what young people should learn about saving. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于年轻人应了解哪些储蓄知识的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "money",
    "topicZh": "金钱",
    "wordCount": 284,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Money. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, personal finance education helps people avoid debt and plan for emergencies. Second, small habits, such as automatic saving, matter more than complex investment strategies for most families. Third, the evidence is not uniformly positive: critics argue that advice is powerless when wages are low and housing costs high. A field example illustrates the mixed picture: a programme that gave matched savings to low-income workers saw them build a buffer, while a lecture-only course had no effect.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. Knowledge helps, but structure and income decide whether it can be used. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“金钱”这一主题，立场明确，结构完整。一个为低收入工人提供配比储蓄的项目让他们建立了缓冲金，而纯讲座课程毫无效果。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-081",
    "promptId": "wp-081",
    "title": "Argumentative Essay: Family",
    "prompt": "Write an essay discussing how roles in families have changed. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论家庭中的角色如何变化。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "family",
    "topicZh": "家庭",
    "wordCount": 314,
    "essay": "Few debates about family stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: family relationships provide support that is hard to replace, especially in illness or financial difficulty.\n\nThe strongest reason is practical. Family relationships provide support that is hard to replace, especially in illness or financial difficulty. A clinic that asked about home life as well as symptoms identified more cases of abuse, but also needed more social workers. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Shared rituals, from meals to holidays, give children a sense of belonging. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: not every family is safe, and idealising them can leave people trapped in harmful situations. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe point is to strengthen families without assuming that every family is good. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“家庭”这一主题，立场明确，结构完整。一家同时询问症状与家庭生活的诊所发现了更多虐待案例，但也需要更多社工。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-082",
    "promptId": "wp-082",
    "title": "Discuss Both Views: Family",
    "prompt": "Some people argue strongly about how roles in families have changed, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就家庭中的角色如何变化争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "family",
    "topicZh": "家庭",
    "wordCount": 297,
    "essay": "Family is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Family relationships provide support that is hard to replace, especially in illness or financial difficulty. They add that shared rituals, from meals to holidays, give children a sense of belonging. A concrete example supports them: a clinic that asked about home life as well as symptoms identified more cases of abuse, but also needed more social workers. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that not every family is safe, and idealising them can leave people trapped in harmful situations. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The point is to strengthen families without assuming that every family is good. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“家庭”这一主题，立场明确，结构完整。一家同时询问症状与家庭生活的诊所发现了更多虐待案例，但也需要更多社工。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-083",
    "promptId": "wp-083",
    "title": "Personal Narrative: A Moment That Changed My View on Family",
    "prompt": "Tell the story of one moment when family changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述家庭改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "family",
    "topicZh": "家庭",
    "wordCount": 278,
    "essay": "I used to treat the debate about family as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Family relationships provide support that is hard to replace, especially in illness or financial difficulty. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Not every family is safe, and idealising them can leave people trapped in harmful situations. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a clinic that asked about home life as well as symptoms identified more cases of abuse, but also needed more social workers. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether family is good or bad. The point is to strengthen families without assuming that every family is good. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“家庭”这一主题，立场明确，结构完整。一家同时询问症状与家庭生活的诊所发现了更多虐待案例，但也需要更多社工。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-084",
    "promptId": "wp-084",
    "title": "Formal Report: Recommendations on Family",
    "prompt": "Write a short report for a decision-maker on how roles in families have changed. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于家庭中的角色如何变化的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "family",
    "topicZh": "家庭",
    "wordCount": 286,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Family. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, family relationships provide support that is hard to replace, especially in illness or financial difficulty. Second, shared rituals, from meals to holidays, give children a sense of belonging. Third, the evidence is not uniformly positive: not every family is safe, and idealising them can leave people trapped in harmful situations. A field example illustrates the mixed picture: a clinic that asked about home life as well as symptoms identified more cases of abuse, but also needed more social workers.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The point is to strengthen families without assuming that every family is good. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“家庭”这一主题，立场明确，结构完整。一家同时询问症状与家庭生活的诊所发现了更多虐待案例，但也需要更多社工。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-085",
    "promptId": "wp-085",
    "title": "Argumentative Essay: Technology At Work",
    "prompt": "Write an essay discussing whether automation creates more jobs than it removes. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论自动化创造的工作是否多于其取代的。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "technology at work",
    "topicZh": "工作科技",
    "wordCount": 300,
    "essay": "Few debates about technology at work stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: workplace technology can remove tedious tasks and free employees for judgement and creativity.\n\nThe strongest reason is practical. Workplace technology can remove tedious tasks and free employees for judgement and creativity. A call centre that removed automatic performance alerts saw productivity stay flat but staff turnover drop sharply. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. It also allows flexible hours and collaboration across countries. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: constant notifications fragment attention, and monitoring software can damage trust. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nTools are not neutral; they encode choices about what a company measures and values. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“工作科技”这一主题，立场明确，结构完整。一家取消自动绩效提醒的呼叫中心发现生产率持平，但员工流失率大幅下降。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-086",
    "promptId": "wp-086",
    "title": "Discuss Both Views: Technology At Work",
    "prompt": "Some people argue strongly about whether automation creates more jobs than it removes, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就自动化创造的工作是否多于其取代的争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "technology at work",
    "topicZh": "工作科技",
    "wordCount": 285,
    "essay": "Technology at work is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Workplace technology can remove tedious tasks and free employees for judgement and creativity. They add that it also allows flexible hours and collaboration across countries. A concrete example supports them: a call centre that removed automatic performance alerts saw productivity stay flat but staff turnover drop sharply. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that constant notifications fragment attention, and monitoring software can damage trust. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. Tools are not neutral; they encode choices about what a company measures and values. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“工作科技”这一主题，立场明确，结构完整。一家取消自动绩效提醒的呼叫中心发现生产率持平，但员工流失率大幅下降。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-087",
    "promptId": "wp-087",
    "title": "Personal Narrative: A Moment That Changed My View on Technology At Work",
    "prompt": "Tell the story of one moment when technology at work changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述工作科技改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "technology at work",
    "topicZh": "工作科技",
    "wordCount": 289,
    "essay": "I used to treat the debate about technology at work as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Workplace technology can remove tedious tasks and free employees for judgement and creativity. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Constant notifications fragment attention, and monitoring software can damage trust. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a call centre that removed automatic performance alerts saw productivity stay flat but staff turnover drop sharply. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether technology at work is good or bad. Tools are not neutral; they encode choices about what a company measures and values. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“工作科技”这一主题，立场明确，结构完整。一家取消自动绩效提醒的呼叫中心发现生产率持平，但员工流失率大幅下降。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-088",
    "promptId": "wp-088",
    "title": "Formal Report: Recommendations on Technology At Work",
    "prompt": "Write a short report for a decision-maker on whether automation creates more jobs than it removes. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于自动化创造的工作是否多于其取代的的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "technology at work",
    "topicZh": "工作科技",
    "wordCount": 293,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Technology at work. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, workplace technology can remove tedious tasks and free employees for judgement and creativity. Second, it also allows flexible hours and collaboration across countries. Third, the evidence is not uniformly positive: constant notifications fragment attention, and monitoring software can damage trust. A field example illustrates the mixed picture: a call centre that removed automatic performance alerts saw productivity stay flat but staff turnover drop sharply.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. Tools are not neutral; they encode choices about what a company measures and values. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully. A reader who disagrees can still test the claim against the example rather than the tone of the writing.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“工作科技”这一主题，立场明确，结构完整。一家取消自动绩效提醒的呼叫中心发现生产率持平，但员工流失率大幅下降。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-089",
    "promptId": "wp-089",
    "title": "Argumentative Essay: Media",
    "prompt": "Write an essay discussing how readers can judge whether news is reliable. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论读者如何判断新闻是否可靠。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "media",
    "topicZh": "媒体",
    "wordCount": 311,
    "essay": "Few debates about media stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: a free press holds governments and companies accountable by publishing evidence they would prefer to hide.\n\nThe strongest reason is practical. A free press holds governments and companies accountable by publishing evidence they would prefer to hide. After a local paper closed, a study found residents paid more in municipal borrowing costs, because officials faced less scrutiny. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Professional editors add value by checking sources and correcting errors. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: advertising pressure, ownership concentration and speed can all distort coverage. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nThe question is how to fund careful reporting when attention is abundant but paid subscribers are few. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“媒体”这一主题，立场明确，结构完整。一家地方报纸倒闭后，一项研究发现居民承担了更高的市政借贷成本，因为官员受到的监督减少。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-090",
    "promptId": "wp-090",
    "title": "Discuss Both Views: Media",
    "prompt": "Some people argue strongly about how readers can judge whether news is reliable, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就读者如何判断新闻是否可靠争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "media",
    "topicZh": "媒体",
    "wordCount": 293,
    "essay": "Media is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. A free press holds governments and companies accountable by publishing evidence they would prefer to hide. They add that professional editors add value by checking sources and correcting errors. A concrete example supports them: after a local paper closed, a study found residents paid more in municipal borrowing costs, because officials faced less scrutiny. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that advertising pressure, ownership concentration and speed can all distort coverage. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. The question is how to fund careful reporting when attention is abundant but paid subscribers are few. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“媒体”这一主题，立场明确，结构完整。一家地方报纸倒闭后，一项研究发现居民承担了更高的市政借贷成本，因为官员受到的监督减少。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-091",
    "promptId": "wp-091",
    "title": "Personal Narrative: A Moment That Changed My View on Media",
    "prompt": "Tell the story of one moment when media changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述媒体改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "media",
    "topicZh": "媒体",
    "wordCount": 276,
    "essay": "I used to treat the debate about media as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: A free press holds governments and companies accountable by publishing evidence they would prefer to hide. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Advertising pressure, ownership concentration and speed can all distort coverage. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: after a local paper closed, a study found residents paid more in municipal borrowing costs, because officials faced less scrutiny. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether media is good or bad. The question is how to fund careful reporting when attention is abundant but paid subscribers are few. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“媒体”这一主题，立场明确，结构完整。一家地方报纸倒闭后，一项研究发现居民承担了更高的市政借贷成本，因为官员受到的监督减少。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-092",
    "promptId": "wp-092",
    "title": "Formal Report: Recommendations on Media",
    "prompt": "Write a short report for a decision-maker on how readers can judge whether news is reliable. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于读者如何判断新闻是否可靠的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "media",
    "topicZh": "媒体",
    "wordCount": 282,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Media. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, a free press holds governments and companies accountable by publishing evidence they would prefer to hide. Second, professional editors add value by checking sources and correcting errors. Third, the evidence is not uniformly positive: advertising pressure, ownership concentration and speed can all distort coverage. A field example illustrates the mixed picture: after a local paper closed, a study found residents paid more in municipal borrowing costs, because officials faced less scrutiny.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. The question is how to fund careful reporting when attention is abundant but paid subscribers are few. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“媒体”这一主题，立场明确，结构完整。一家地方报纸倒闭后，一项研究发现居民承担了更高的市政借贷成本，因为官员受到的监督减少。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-093",
    "promptId": "wp-093",
    "title": "Argumentative Essay: Sleep",
    "prompt": "Write an essay discussing why sleep is treated as optional in modern life. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论为什么睡眠在现代生活中被视为可有可无。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "sleep",
    "topicZh": "睡眠",
    "wordCount": 319,
    "essay": "Few debates about sleep stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: sleep repairs the body and consolidates memories, so short sleep harms both health and learning.\n\nThe strongest reason is practical. Sleep repairs the body and consolidates memories, so short sleep harms both health and learning. A school that moved its start time an hour later saw attendance and grades rise, while bus schedules had to change. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Regular bedtimes help more than occasional long weekends, according to sleep researchers. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: many people cut sleep because work, family and screens demand the hours, and advice alone does not create more time. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nTreating sleep as a personal choice ignores the schedules that employers and schools set. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“睡眠”这一主题，立场明确，结构完整。一所把上课时间推迟一小时的学校看到出勤和成绩上升，但公交时刻表不得不调整。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-094",
    "promptId": "wp-094",
    "title": "Discuss Both Views: Sleep",
    "prompt": "Some people argue strongly about why sleep is treated as optional in modern life, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就为什么睡眠在现代生活中被视为可有可无争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "sleep",
    "topicZh": "睡眠",
    "wordCount": 302,
    "essay": "Sleep is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Sleep repairs the body and consolidates memories, so short sleep harms both health and learning. They add that regular bedtimes help more than occasional long weekends, according to sleep researchers. A concrete example supports them: a school that moved its start time an hour later saw attendance and grades rise, while bus schedules had to change. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that many people cut sleep because work, family and screens demand the hours, and advice alone does not create more time. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. Treating sleep as a personal choice ignores the schedules that employers and schools set. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“睡眠”这一主题，立场明确，结构完整。一所把上课时间推迟一小时的学校看到出勤和成绩上升，但公交时刻表不得不调整。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-095",
    "promptId": "wp-095",
    "title": "Personal Narrative: A Moment That Changed My View on Sleep",
    "prompt": "Tell the story of one moment when sleep changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述睡眠改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "sleep",
    "topicZh": "睡眠",
    "wordCount": 283,
    "essay": "I used to treat the debate about sleep as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Sleep repairs the body and consolidates memories, so short sleep harms both health and learning. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Many people cut sleep because work, family and screens demand the hours, and advice alone does not create more time. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a school that moved its start time an hour later saw attendance and grades rise, while bus schedules had to change. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether sleep is good or bad. Treating sleep as a personal choice ignores the schedules that employers and schools set. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“睡眠”这一主题，立场明确，结构完整。一所把上课时间推迟一小时的学校看到出勤和成绩上升，但公交时刻表不得不调整。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-096",
    "promptId": "wp-096",
    "title": "Formal Report: Recommendations on Sleep",
    "prompt": "Write a short report for a decision-maker on why sleep is treated as optional in modern life. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于为什么睡眠在现代生活中被视为可有可无的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "sleep",
    "topicZh": "睡眠",
    "wordCount": 291,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Sleep. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, sleep repairs the body and consolidates memories, so short sleep harms both health and learning. Second, regular bedtimes help more than occasional long weekends, according to sleep researchers. Third, the evidence is not uniformly positive: many people cut sleep because work, family and screens demand the hours, and advice alone does not create more time. A field example illustrates the mixed picture: a school that moved its start time an hour later saw attendance and grades rise, while bus schedules had to change.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. Treating sleep as a personal choice ignores the schedules that employers and schools set. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“睡眠”这一主题，立场明确，结构完整。一所把上课时间推迟一小时的学校看到出勤和成绩上升，但公交时刻表不得不调整。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  },
  {
    "id": "mws-097",
    "promptId": "wp-097",
    "title": "Argumentative Essay: Friendship",
    "prompt": "Write an essay discussing how friendships survive distance and time. Present a clear position, support it with reasons and examples, and acknowledge one opposing view before concluding.",
    "promptZh": "写一篇议论文，讨论友谊如何经受距离与时间的考验。提出明确立场，用理由和例子支持，并在结论前承认一种相反观点。",
    "type": "argumentative-essay",
    "level": "B2",
    "topic": "friendship",
    "topicZh": "友谊",
    "wordCount": 307,
    "essay": "Few debates about friendship stay abstract for long. The issue matters because it affects how people spend their time and money, and because the choices involved are rarely reversible. My position is simple: strong friendships improve well-being and even physical health, especially in difficult periods.\n\nThe strongest reason is practical. Strong friendships improve well-being and even physical health, especially in difficult periods. A study of older adults found that those with a few close friends recovered faster from surgery than those with many casual contacts. That example is not unusual; it shows what happens when the idea is taken seriously rather than treated as a slogan. The benefit is therefore not merely theoretical but visible in ordinary decisions about work, family and money.\n\nThere is a second, quieter advantage. Friends also give honest feedback that family members may avoid. Opponents sometimes dismiss this as a luxury, yet it is often the difference between a system that works for the average person and one that works only for those with time to spare. When access widens, the quality of the whole system tends to rise, because more people can point out what is broken.\n\nThe best objection is this: social networks can become narrow or exhausting, and quantity is not quality. This concern deserves a serious answer. It suggests, however, a problem of design rather than a reason to give up: clear rules, honest measurement and protected time for the parts that casual contact once supplied can preserve most of the good while limiting the harm. Ignoring the objection would be as careless as abandoning the idea because of it.\n\nMaintaining friendship takes time and effort, which is exactly what modern schedules make scarce. A cautious expansion, watched closely and corrected when it fails, is a better bet than either blind enthusiasm or fear of change.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "The essay answers the prompt directly and develops a clear position with reasons and an example.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Paragraphs follow a logical order, though a few transitions could be sharper.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Vocabulary is varied and mostly precise, with occasional repetition of general words.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7,
        "maxScore": 9,
        "comment": "Complex sentences are generally accurate; a few long clauses would benefit from editing.",
        "commentZh": "基本达标，建议加强句式变化与例证。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“友谊”这一主题，立场明确，结构完整。一项关于老年人的研究发现，有几个密友的人术后恢复得比只有许多泛泛之交的人更快。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-098",
    "promptId": "wp-098",
    "title": "Discuss Both Views: Friendship",
    "prompt": "Some people argue strongly about how friendships survive distance and time, while others see it very differently. Discuss both views, give your own opinion, and explain which side the evidence supports.",
    "promptZh": "有些人就友谊如何经受距离与时间的考验争论激烈，另一些人则看法不同。讨论双方观点，给出你自己的看法，并说明证据支持哪一方。",
    "type": "discussion-essay",
    "level": "B2",
    "topic": "friendship",
    "topicZh": "友谊",
    "wordCount": 292,
    "essay": "Friendship is one of those subjects on which almost everyone has an opinion. Some people see a clear gain, while others see a cost that is too often ignored. This essay outlines both positions before offering my own view.\n\nThose who support the change make a strong case. Strong friendships improve well-being and even physical health, especially in difficult periods. They add that friends also give honest feedback that family members may avoid. A concrete example supports them: a study of older adults found that those with a few close friends recovered faster from surgery than those with many casual contacts. For them, the evidence points toward doing more, not less, and they note that most objections describe problems that better management could solve.\n\nCritics are not persuaded. They argue that social networks can become narrow or exhausting, and quantity is not quality. Their worry is not imaginary: benefits that look large in a study can shrink in a poorly managed institution. They also point out that those who gain are often not the same people who bear the cost, which makes an average improvement a misleading summary.\n\nWeighing the two sides, I find the critics more useful than the supporters on one point and less convincing on another. Maintaining friendship takes time and effort, which is exactly what modern schedules make scarce. My own view is that the change should proceed, but with public measures of who benefits and who pays, because a policy that cannot be evaluated cannot be defended.\n\nIn conclusion, the disagreement is less about whether the idea has value than about how it should be designed and financed. That is a more productive question, and it is where the next round of evidence should be gathered.",
    "rubric": [
      {
        "criterion": "Task Response",
        "criterionZh": "任务回应",
        "score": 8,
        "maxScore": 9,
        "comment": "Both views are presented fairly and the writer's own position is clearly stated.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Coherence and Cohesion",
        "criterionZh": "连贯与衔接",
        "score": 8,
        "maxScore": 9,
        "comment": "The structure is easy to follow: introduction, two views, synthesis, conclusion.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Lexical Resource",
        "criterionZh": "词汇资源",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Good use of topic vocabulary, with some repeated phrasing.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammatical Range",
        "criterionZh": "语法多样性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "A good mix of simple and complex structures with minor errors.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“友谊”这一主题，立场明确，结构完整。一项关于老年人的研究发现，有几个密友的人术后恢复得比只有许多泛泛之交的人更快。这一例子有效支撑了论点，结论也能回应题目要求。建议：在反驳段引用更具体的数据，同时减少 “important”“many” 等泛词，多用主题词汇。"
  },
  {
    "id": "mws-099",
    "promptId": "wp-099",
    "title": "Personal Narrative: A Moment That Changed My View on Friendship",
    "prompt": "Tell the story of one moment when friendship changed your thinking. Describe what happened, what you expected, and what you understood afterwards.",
    "promptZh": "讲述友谊改变你想法的一个瞬间。描述发生了什么、你原本的预期，以及你之后明白了什么。",
    "type": "personal-narrative",
    "level": "B1",
    "topic": "friendship",
    "topicZh": "友谊",
    "wordCount": 275,
    "essay": "I used to treat the debate about friendship as something for politicians and newspapers. Then, one summer, I worked at a community centre and saw it up close. The first thing I noticed was not a statistic but the way people talked: everyone had a story, and few of them fitted neatly into either camp.\n\nOne afternoon I helped a neighbour figure out a form she needed. She put it plainly: Strong friendships improve well-being and even physical health, especially in difficult periods. I had read similar sentences before, but hearing her describe her week made the idea real. She was not asking for charity; she was asking for the same choices that other people take for granted.\n\nLater that week, a coordinator mentioned the other side of the picture. Social networks can become narrow or exhausting, and quantity is not quality. I understood the worry, because I had seen how quickly a good intention can become extra work for the people it is meant to help. She also showed me a report on the topic: a study of older adults found that those with a few close friends recovered faster from surgery than those with many casual contacts. It showed me that the outcome depends on details nobody puts in a slogan.\n\nLooking back, I no longer think the question is whether friendship is good or bad. Maintaining friendship takes time and effort, which is exactly what modern schedules make scarce. My experience changed my mind in a smaller but more lasting way: I now ask who is doing the work, who gets the benefit, and what would make the next attempt better.",
    "rubric": [
      {
        "criterion": "Task Achievement",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The story is relevant, specific and ends with a reflection that answers the prompt.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Organisation",
        "criterionZh": "组织",
        "score": 7.5,
        "maxScore": 9,
        "comment": "The narrative has a clear sequence, though the middle section could be tightened.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Vocabulary",
        "criterionZh": "词汇",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Concrete details and varied verbs; a few sentences are overly long.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Grammar",
        "criterionZh": "语法",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Past tenses are mostly accurate with occasional slips.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 7.5,
    "feedbackZh": "文章紧扣“友谊”这一主题，立场明确，结构完整。一项关于老年人的研究发现，有几个密友的人术后恢复得比只有许多泛泛之交的人更快。这一例子有效支撑了论点，结论也能回应题目要求。建议：叙事中可增加一处感官细节，并让结尾的反思与开头场景呼应。"
  },
  {
    "id": "mws-100",
    "promptId": "wp-100",
    "title": "Formal Report: Recommendations on Friendship",
    "prompt": "Write a short report for a decision-maker on how friendships survive distance and time. Summarise the situation, present two options, recommend one, and outline the next steps.",
    "promptZh": "为决策者写一份关于友谊如何经受距离与时间的考验的简短报告。概述现状，提出两种方案，推荐其中一种，并列出下一步。",
    "type": "formal-report",
    "level": "C1",
    "topic": "friendship",
    "topicZh": "友谊",
    "wordCount": 281,
    "essay": "To: The planning committee. From: Research and evaluation team. Subject: Friendship. Purpose: This report summarises current evidence and recommends a course of action.\n\nBackground. The committee asked for an assessment after several requests from local groups. This report draws on published research, one site visit and interviews with staff and users. The evidence is mixed, and the recommendation below reflects that.\n\nFindings. First, strong friendships improve well-being and even physical health, especially in difficult periods. Second, friends also give honest feedback that family members may avoid. Third, the evidence is not uniformly positive: social networks can become narrow or exhausting, and quantity is not quality. A field example illustrates the mixed picture: a study of older adults found that those with a few close friends recovered faster from surgery than those with many casual contacts.\n\nOptions. Option A is to continue current arrangements. It is inexpensive and predictable, but it leaves the problems above unaddressed. Option B is to expand the programme with safeguards, including published targets, independent review and a fund for those who bear the costs. It requires more money and staff time, but it can be adjusted as evidence arrives.\n\nRecommendation. The committee should adopt Option B for a two-year trial. Maintaining friendship takes time and effort, which is exactly what modern schedules make scarce. Success should be judged by three measures: access for the people who need the service, cost per participant, and the share of users who report a real improvement. A decision to continue without measurement, or to stop without evidence, would be equally unwise. This is not an argument for doing nothing; it is an argument for doing the right thing carefully.",
    "rubric": [
      {
        "criterion": "Task Fulfilment",
        "criterionZh": "任务完成",
        "score": 8,
        "maxScore": 9,
        "comment": "The report covers purpose, findings, options and a recommendation.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Structure",
        "criterionZh": "结构",
        "score": 8,
        "maxScore": 9,
        "comment": "Headings and paragraphs are clear and appropriately ordered.",
        "commentZh": "表现优秀，切题且展开充分。"
      },
      {
        "criterion": "Register",
        "criterionZh": "语域",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Formal and objective overall, with one or two informal phrases.",
        "commentZh": "表现良好，个别处还可更精炼。"
      },
      {
        "criterion": "Accuracy",
        "criterionZh": "准确性",
        "score": 7.5,
        "maxScore": 9,
        "comment": "Figures and claims are consistent; a couple of sentences could be shorter.",
        "commentZh": "表现良好，个别处还可更精炼。"
      }
    ],
    "overallBand": 8,
    "feedbackZh": "文章紧扣“友谊”这一主题，立场明确，结构完整。一项关于老年人的研究发现，有几个密友的人术后恢复得比只有许多泛泛之交的人更快。这一例子有效支撑了论点，结论也能回应题目要求。建议：报告格式保持客观，少用口语化表达，并在建议部分补充时间表。"
  }
];

// Normalise the declared word-count parameter to the same counter the reading
// corpus uses; 46 generated essays carried a slightly stale whitespace count.
export const megaWritingSamples: ModelEssay[] = [...megaWritingSamplesBase, ...megaWritingSamples2, ...megaWritingSamples3, ...megaWritingSamples4]
  .map((sample) => {
    const wordCount = countWords(sample.essay);
    return wordCount === sample.wordCount ? sample : { ...sample, wordCount };
  });

export const getWritingSampleByPromptId = (promptId: string): ModelEssay | undefined =>
  megaWritingSamples.find((sample) => sample.promptId === promptId);

export const MEGA_WRITING_SAMPLES_VERSION = '1.0.0';
export const MEGA_WRITING_SAMPLES_STATS = {
  samples: megaWritingSamples.length,
  byType: megaWritingSamples.reduce<Record<string, number>>((acc, sample) => {
    acc[sample.type] = (acc[sample.type] || 0) + 1;
    return acc;
  }, {}),
  averageBand: Math.round((megaWritingSamples.reduce((n, s) => n + s.overallBand, 0) / megaWritingSamples.length) * 10) / 10,
};
