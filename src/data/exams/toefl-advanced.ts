import { ExamQuestion, ExamPaper } from './elementary-full';

export const toeflAdvancedExams: ExamPaper[] = [
  {
    id: 'toefl-adv-reading-001',
    title: 'TOEFL Advanced Reading 1',
    titleZh: '托福高级阅读 1',
    level: 'toefl',
    category: 'reading',
    duration: 40,
    totalQuestions: 15,
    difficulty: 4,
    questions: [
      { id: 'tar001-01', question: 'The passage discusses "emergence." What does this concept describe?', questionZh: '文章讨论了"emergence"。这个概念描述了什么？', options: ['Disappearance', 'Complex patterns arising from simple rules', 'Random events', 'Simple patterns'], correctAnswer: 1, explanation: 'Emergence describes complex patterns arising from simple rules.', explanationZh: '涌现描述了从简单规则产生的复杂模式。', category: 'reading' },
      { id: 'tar001-02', question: 'What does "catalyst" mean in a scientific context?', questionZh: '"catalyst"在科学语境中是什么意思？', options: ['An inhibitor', 'Something that causes change', 'A result', 'A measurement'], correctAnswer: 1, explanation: 'A catalyst is something that causes or accelerates change.', explanationZh: '催化剂是引起或加速变化的东西。', category: 'reading' },
      { id: 'tar001-03', question: 'The word "symbiotic" is closest in meaning to:', questionZh: '"symbiotic"这个词最接近的意思是：', options: ['Competitive', 'Mutually beneficial', 'Harmful', 'Neutral'], correctAnswer: 1, explanation: 'Symbiotic means a mutually beneficial relationship.', explanationZh: 'symbiotic意思是互利的关系。', category: 'reading' },
      { id: 'tar001-04', question: 'What does "detrimental" mean?', questionZh: '"detrimental"是什么意思？', options: ['Beneficial', 'Causing harm or damage', 'Neutral', 'Positive'], correctAnswer: 1, explanation: 'Detrimental means causing harm or damage.', explanationZh: 'detrimental意思是造成伤害的。', category: 'reading' },
      { id: 'tar001-05', question: 'A "trajectory" is:', questionZh: '"trajectory"是：', options: ['A destination', 'The path of an object moving through space', 'A starting point', 'A method'], correctAnswer: 1, explanation: 'A trajectory is the path of a moving object.', explanationZh: '轨迹是移动物体的路径。', category: 'reading' },
      { id: 'tar001-06', question: 'What does "proliferate" mean?', questionZh: '"proliferate"是什么意思？', options: ['Decrease', 'Rapidly increase in number', 'Stay the same', 'Disappear'], correctAnswer: 1, explanation: 'Proliferate means to rapidly increase in number.', explanationZh: 'proliferate意思是数量迅速增加。', category: 'reading' },
      { id: 'tar001-07', question: 'The term "cognitive" relates to:', questionZh: '"cognitive"这个术语与什么有关？', options: ['Emotion', 'Mental processes', 'Physical movement', 'Sleep'], correctAnswer: 1, explanation: 'Cognitive relates to mental processes.', explanationZh: '认知的与心理过程有关。', category: 'reading' },
      { id: 'tar001-08', question: 'What does "paradigm shift" mean?', questionZh: '"paradigm shift"是什么意思？', options: ['A small change', 'A fundamental change in thinking', 'A repetition', 'A conclusion'], correctAnswer: 1, explanation: 'A paradigm shift is a fundamental change in thinking.', explanationZh: '范式转变是思维方式的根本变化。', category: 'reading' },
      { id: 'tar001-09', question: '"Extrapolate" means:', questionZh: '"extrapolate"的意思是：', options: ['Confirm', 'Extend known data to unknown situations', 'Delete', 'Ignore'], correctAnswer: 1, explanation: 'Extrapolate means to extend data to unknown situations.', explanationZh: 'extrapolate意思是将数据扩展到未知情况。', category: 'reading' },
      { id: 'tar001-10', question: 'A "mechanism" is:', questionZh: '"mechanism"是：', options: ['A result', 'A system of parts working together', 'A problem', 'A question'], correctAnswer: 1, explanation: 'A mechanism is a system of parts working together.', explanationZh: '机制是各部分协同工作的系统。', category: 'reading' },
      { id: 'tar001-11', question: 'What does "versatile" mean?', questionZh: '"versatile"是什么意思？', options: ['Specialized', 'Able to adapt to many functions', 'Weak', 'Narrow'], correctAnswer: 1, explanation: 'Versatile means able to adapt to many functions.', explanationZh: 'versatile意思是能够适应多种功能的。', category: 'reading' },
      { id: 'tar001-12', question: '"Perpetuate" means:', questionZh: '"perpetuate"的意思是：', options: ['End', 'Cause to continue indefinitely', 'Change', 'Destroy'], correctAnswer: 1, explanation: 'Perpetuate means to cause to continue indefinitely.', explanationZh: 'perpetuate意思是使无限期继续。', category: 'reading' },
      { id: 'tar001-13', question: 'What is a "hypothesis" in scientific writing?', questionZh: '科学写作中的"hypothesis"是什么？', options: ['A fact', 'A testable proposed explanation', 'A conclusion', 'A method'], correctAnswer: 1, explanation: 'A hypothesis is a testable proposed explanation.', explanationZh: '假设是可测试的假设性解释。', category: 'reading' },
      { id: 'tar001-14', question: '"Congruent" means:', questionZh: '"congruent"的意思是：', options: ['Different', 'In agreement or harmony', 'Opposite', 'Separate'], correctAnswer: 1, explanation: 'Congruent means in agreement or harmony.', explanationZh: 'congruent意思是和谐一致的。', category: 'reading' },
      { id: 'tar001-15', question: 'What does "comprehensive" mean?', questionZh: '"comprehensive"是什么意思？', options: ['Partial', 'Including all or nearly all elements', 'Brief', 'Simple'], correctAnswer: 1, explanation: 'Comprehensive means including all or nearly all.', explanationZh: 'comprehensive意思是包括全部或几乎全部的。', category: 'reading' }
    ]
  },
  {
    id: 'toefl-adv-speaking-001',
    title: 'TOEFL Advanced Speaking',
    titleZh: '托福高级口语',
    level: 'toefl',
    category: 'speaking',
    duration: 30,
    totalQuestions: 15,
    difficulty: 4,
    questions: [
      { id: 'tas001-01', question: 'In advanced speaking, "discourse markers" serve to:', questionZh: '在高级口语中，"discourse markers"用于：', options: ['Fill time', 'Organize and connect ideas', 'Confuse listeners', 'End conversations'], correctAnswer: 1, explanation: 'Discourse markers organize and connect ideas.', explanationZh: '话语标记组织和连接想法。', category: 'speaking' },
      { id: 'tas001-02', question: 'What is "register shifting" in speaking?', questionZh: '口语中的"register shifting"是什么？', options: ['Changing volume', 'Adjusting formality level', 'Changing topics', 'Speed change'], correctAnswer: 1, explanation: 'Register shifting means adjusting formality level.', explanationZh: '语域转换意味着调整正式程度。', category: 'speaking' },
      { id: 'tas001-03', question: 'What does "elaborate" mean in speaking?', questionZh: '口语中"elaborate"是什么意思？', options: ['Simplify', 'Provide more detail', 'Shorten', 'Avoid'], correctAnswer: 1, explanation: 'Elaborate means to provide more detail.', explanationZh: 'elaborate意思是提供更多细节。', category: 'speaking' },
      { id: 'tas001-04', question: 'What is "paraphrasing" in speaking?', questionZh: '口语中的"paraphrasing"是什么？', options: ['Copying', 'Restating ideas in your own words', 'Ignoring', 'Reading aloud'], correctAnswer: 1, explanation: 'Paraphrasing means restating ideas in your own words.', explanationZh: '释义是用你自己的话重述想法。', category: 'speaking' },
      { id: 'tas001-05', question: 'What is a "thesis-driven" response?', questionZh: '"thesis-driven"回答是什么？', options: ['Random', 'Centered around a main argument', 'Without structure', 'Very short'], correctAnswer: 1, explanation: 'A thesis-driven response centers around a main argument.', explanationZh: '论点驱动的回答围绕主要论点展开。', category: 'speaking' },
      { id: 'tas001-06', question: 'What does "coherence" mean in speaking?', questionZh: '口语中"coherence"是什么意思？', options: ['Length', 'Logical flow of ideas', 'Volume', 'Speed'], correctAnswer: 1, explanation: 'Coherence means the logical flow of ideas.', explanationZh: '连贯性是指想法的逻辑流程。', category: 'speaking' },
      { id: 'tas001-07', question: 'What is a "subordinate clause" in speaking?', questionZh: '口语中的"subordinate clause"是什么？', options: ['Main clause', 'A dependent clause', 'A sentence', 'A word'], correctAnswer: 1, explanation: 'A subordinate clause is a dependent clause.', explanationZh: '从句是从属从句。', category: 'speaking' },
      { id: 'tas001-08', question: 'What is "critical thinking" in speaking?', questionZh: '口语中的"critical thinking"是什么？', options: ['Being negative', 'Analyzing and evaluating information', 'Memorizing', 'Copying'], correctAnswer: 1, explanation: 'Critical thinking means analyzing and evaluating information.', explanationZh: '批判性思维意味着分析和评估信息。', category: 'speaking' },
      { id: 'tas001-09', question: 'What is a "qualifier" in speaking?', questionZh: '口语中的"qualifier"是什么？', options: ['A main point', 'A word that limits or modifies a claim', 'A conclusion', 'An introduction'], correctAnswer: 1, explanation: 'A qualifier limits or modifies a claim.', explanationZh: '限定词限制或修饰一个主张。', category: 'speaking' },
      { id: 'tas001-10', question: 'What does "nuanced" mean in a response?', questionZh: '回答中"nuanced"是什么意思？', options: ['Simple', 'Having subtle distinctions', 'Black and white', 'Emotional'], correctAnswer: 1, explanation: 'Nuanced means having subtle distinctions.', explanationZh: 'nuanced意思是具有微妙区别的。', category: 'speaking' },
      { id: 'tas001-11', question: 'What is "discourse management"?', questionZh: '"discourse management"是什么？', options: ['Ignoring structure', 'Organizing speech effectively', 'Speaking randomly', 'Being silent'], correctAnswer: 1, explanation: 'Discourse management means organizing speech effectively.', explanationZh: '话语管理意味着有效地组织演讲。', category: 'speaking' },
      { id: 'tas001-12', question: 'What is a "counter-argument" in speaking?', questionZh: '口语中的"counter-argument"是什么？', options: ['Agreement', 'An opposing viewpoint', 'Support', 'A fact'], correctAnswer: 1, explanation: 'A counter-argument is an opposing viewpoint.', explanationZh: '反驳论点是相反的观点。', category: 'speaking' },
      { id: 'tas001-13', question: 'What does "elaboration" mean?', questionZh: '"elaboration"是什么意思？', options: ['Simplification', 'Adding detail and support', 'Removing', 'Ignoring'], correctAnswer: 1, explanation: 'Elaboration means adding detail and support.', explanationZh: '阐述意味着添加细节和支持。', category: 'speaking' },
      { id: 'tas001-14', question: 'What is a "sub-claim" in speaking?', questionZh: '口语中的"sub-claim"是什么？', options: ['Main argument', 'A supporting claim', 'A question', 'A conclusion'], correctAnswer: 1, explanation: 'A sub-claim is a supporting claim for the main argument.', explanationZh: '子主张是支持主要论点的主张。', category: 'speaking' },
      { id: 'tas001-15', question: 'What is "prosody" in speech?', questionZh: '语音中的"prosody"是什么？', options: ['Grammar', 'Patterns of stress and intonation', 'Vocabulary', 'Spelling'], correctAnswer: 1, explanation: 'Prosody refers to patterns of stress and intonation.', explanationZh: '韵律指重音和语调的模式。', category: 'speaking' }
    ]
  },
  {
    id: 'toefl-adv-writing-001',
    title: 'TOEFL Advanced Writing',
    titleZh: '托福高级写作',
    level: 'toefl',
    category: 'writing',
    duration: 50,
    totalQuestions: 15,
    difficulty: 4,
    questions: [
      { id: 'taw001-01', question: 'What is a "thesis-driven" essay?', questionZh: '"thesis-driven"文章是什么？', options: ['Without main idea', 'Centered around a clear thesis', 'Only examples', 'Only facts'], correctAnswer: 1, explanation: 'A thesis-driven essay centers around a clear thesis.', explanationZh: '论点驱动文章围绕清晰论点展开。', category: 'writing' },
      { id: 'taw001-02', question: 'What is "synthesis" in integrated writing?', questionZh: '综合写作中的"synthesis"是什么？', options: ['Separating ideas', 'Combining reading and listening information', 'Ignoring sources', 'Copying text'], correctAnswer: 1, explanation: 'Synthesis means combining reading and listening information.', explanationZh: '综合是结合阅读和听力信息。', category: 'writing' },
      { id: 'taw001-03', question: 'What is a "counterargument" in an essay?', questionZh: '文章中的"counterargument"是什么？', options: ['Support', 'An opposing viewpoint', 'Agreement', 'A fact'], correctAnswer: 1, explanation: 'A counterargument is an opposing viewpoint.', explanationZh: '反驳论点是相反的观点。', category: 'writing' },
      { id: 'taw001-04', question: 'What does "rebuttal" mean in writing?', questionZh: '写作中"rebuttal"是什么意思？', options: ['Agreement', 'A response that counters an opposing argument', 'A question', 'A summary'], correctAnswer: 1, explanation: 'A rebuttal counters an opposing argument.', explanationZh: '反驳是对反对论证的回应。', category: 'writing' },
      { id: 'taw001-05', question: 'What is a "concession" in an essay?', questionZh: '文章中的"concession"是什么？', options: ['Strong agreement', 'Acknowledging a valid opposing point', 'Total disagreement', 'Ignoring'], correctAnswer: 1, explanation: 'A concession acknowledges a valid opposing point.', explanationZh: '让步承认一个合理的反对观点。', category: 'writing' },
      { id: 'taw001-06', question: 'What is "academic integrity" in writing?', questionZh: '写作中的"academic integrity"是什么？', options: ['Plagiarism', 'Honesty and ethical conduct in scholarship', 'Cheating', 'Ignoring rules'], correctAnswer: 1, explanation: 'Academic integrity means honesty and ethical conduct.', explanationZh: '学术诚信意味着诚实和道德行为。', category: 'writing' },
      { id: 'taw001-07', question: 'What is "cohesion" in advanced writing?', questionZh: '高级写作中"cohesion"是什么意思？', options: ['Length', 'Logical connections between ideas', 'Grammar', 'Vocabulary size'], correctAnswer: 1, explanation: 'Cohesion means logical connections between ideas.', explanationZh: '衔接是指想法之间的逻辑联系。', category: 'writing' },
      { id: 'taw001-08', question: 'What does "develop" mean in essay scoring?', questionZh: '"develop"在作文评分中是什么意思？', options: ['Shorten', 'Expand ideas with detail and examples', 'Delete', 'Summarize'], correctAnswer: 1, explanation: 'Develop means expanding ideas with detail and examples.', explanationZh: '展开意味着用细节和例子扩展想法。', category: 'writing' },
      { id: 'taw001-09', question: 'What is a "topic sentence" in an essay?', questionZh: '文章中的"topic sentence"是什么？', options: ['The last sentence', 'The main idea of a paragraph', 'A question', 'An example'], correctAnswer: 1, explanation: 'A topic sentence states the main idea of a paragraph.', explanationZh: '主题句陈述段落的主要思想。', category: 'writing' },
      { id: 'taw001-10', question: 'What is "evidence" in academic writing?', questionZh: '学术写作中的"evidence"是什么？', options: ['Opinion', 'Support for a claim', 'A question', 'A guess'], correctAnswer: 1, explanation: 'Evidence is support for a claim.', explanationZh: '证据是对主张的支持。', category: 'writing' },
      { id: 'taw001-11', question: 'What does "critically analyze" mean?', questionZh: '"critically analyze"是什么意思？', options: ['Summarize', 'Evaluate and interpret deeply', 'Copy', 'Ignore'], correctAnswer: 1, explanation: 'Critically analyze means to evaluate and interpret deeply.', explanationZh: '批判性分析意味着深入评估和解读。', category: 'writing' },
      { id: 'taw001-12', question: 'What is a "claim" in an essay?', questionZh: '文章中的"claim"是什么？', options: ['Evidence', 'The assertion being argued for', 'A question', 'A conclusion'], correctAnswer: 1, explanation: 'A claim is the assertion being argued for.', explanationZh: '主张是正在论证的断言。', category: 'writing' },
      { id: 'taw001-13', question: 'What is "register" in academic writing?', questionZh: '学术写作中的"register"是什么？', options: ['Casual tone', 'Level of formality', 'Length', 'Format'], correctAnswer: 1, explanation: 'Register refers to the level of formality.', explanationZh: '语域指正式程度。', category: 'writing' },
      { id: 'taw001-14', question: 'What is "plagiarism" in writing?', questionZh: '写作中的"plagiarism"是什么？', options: ['Citing sources', 'Using others work without credit', 'Proofreading', 'Editing'], correctAnswer: 1, explanation: 'Plagiarism is using others work without proper credit.', explanationZh: '抄袭是不注明出处地使用他人的作品。', category: 'writing' },
      { id: 'taw001-15', question: 'What does "transition" mean in writing?', questionZh: '写作中"transition"是什么意思？', options: ['A break', 'A word or phrase connecting ideas', 'A conclusion', 'An introduction'], correctAnswer: 1, explanation: 'A transition is a word or phrase connecting ideas.', explanationZh: '过渡是连接想法的词或短语。', category: 'writing' }
    ]
  }
];
