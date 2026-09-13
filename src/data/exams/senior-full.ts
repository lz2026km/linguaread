import { ExamQuestion, ExamPaper } from './elementary-full';

export const seniorFullExams: ExamPaper[] = [
  {
    id: 'senior-vocab-001',
    title: 'Senior Vocabulary in Context 1',
    titleZh: '高中语境词汇 1',
    level: 'senior',
    category: 'vocabulary',
    duration: 30,
    totalQuestions: 20,
    difficulty: 3,
    questions: [
      { id: 'sv001-01', question: 'The teacher was very ___ about the students\' progress.', questionZh: '老师对学生的进步非常___。', options: ['optimistic', 'pessimistic', 'reluctant', 'indifferent'], correctAnswer: 0, explanation: 'Optimistic means hopeful and confident.', explanationZh: 'optimistic意思是对未来充满希望和信心。', category: 'vocabulary' },
      { id: 'sv001-02', question: 'The scientist conducted a ___ experiment.', questionZh: '科学家进行了一次___实验。', options: ['meticulous', 'careless', 'hasty', 'random'], correctAnswer: 0, explanation: 'Meticulous means showing great attention to detail.', explanationZh: 'meticulous意思是非常注意细节。', category: 'vocabulary' },
      { id: 'sv001-03', question: 'His ___ remarks offended several people.', questionZh: '他的___言论冒犯了很多人。', options: ['tactful', 'inflammatory', 'diplomatic', 'neutral'], correctAnswer: 1, explanation: 'Inflammatory means intended to provoke anger.', explanationZh: 'inflammatory意思是故意激怒的。', category: 'vocabulary' },
      { id: 'sv001-04', question: 'The politician tried to ___ the real issue.', questionZh: '政治家试图___真正的问题。', options: ['highlight', 'obfuscate', 'clarify', 'address'], correctAnswer: 1, explanation: 'Obfuscate means to make unclear.', explanationZh: 'obfuscate意思是使不清楚。', category: 'vocabulary' },
      { id: 'sv001-05', question: 'The company decided to ___ its operations.', questionZh: '公司决定___其业务。', options: ['expand', 'streamline', 'complicate', 'diversify'], correctAnswer: 1, explanation: 'Streamline means to make more efficient.', explanationZh: 'streamline意思是使更高效。', category: 'vocabulary' },
      { id: 'sv001-06', question: 'She showed great ___ in the difficult situation.', questionZh: '她在困难中表现出极大的___。', options: ['recklessness', 'poise', 'confusion', 'impatience'], correctAnswer: 1, explanation: 'Poise means graceful and composed.', explanationZh: 'poise意思是优雅和沉着。', category: 'vocabulary' },
      { id: 'sv001-07', question: 'The findings were ___ by subsequent studies.', questionZh: '研究结果被后续研究所___。', options: ['refuted', 'confirmed', 'ignored', 'questioned'], correctAnswer: 1, explanation: 'Confirmed means established the truth of.', explanationZh: 'confirmed意思是证实了。', category: 'vocabulary' },
      { id: 'sv001-08', question: 'The building was in a state of ___.', questionZh: '建筑处于___状态。', options: ['renovation', 'dilapidation', 'preservation', 'decoration'], correctAnswer: 1, explanation: 'Dilapidation means being in disrepair.', explanationZh: 'dilapidation意思是破败不堪。', category: 'vocabulary' },
      { id: 'sv001-09', question: 'His ___ attitude prevented him from seeing other views.', questionZh: '他的___态度使他看不到其他观点。', options: ['open-minded', 'dogmatic', 'flexible', 'tolerant'], correctAnswer: 1, explanation: 'Dogmatic means insisting on principles as undoubted.', explanationZh: 'dogmatic意思是坚持原则不可否认的。', category: 'vocabulary' },
      { id: 'sv001-10', question: 'The new policy will ___ improve transportation.', questionZh: '新政策将___改善交通。', options: ['arguably', 'negatively', 'marginally', 'rarely'], correctAnswer: 0, explanation: 'Arguably means it can reasonably be said that.', explanationZh: 'arguably意思是可以说。', category: 'vocabulary' },
      { id: 'sv001-11', question: 'The artist\'s work was quite ___ for its time.', questionZh: '艺术家的作品在当时相当___。', options: ['conventional', 'innovative', 'traditional', 'ordinary'], correctAnswer: 1, explanation: 'Innovative means featuring new ideas.', explanationZh: 'innovative意思是具有新想法的。', category: 'vocabulary' },
      { id: 'sv001-12', question: 'The countries signed a ___ agreement.', questionZh: '两国签署了___协议。', options: ['bilateral', 'unilateral', 'multilateral', 'secret'], correctAnswer: 0, explanation: 'Bilateral means conducted between two parties.', explanationZh: 'bilateral意思是双方之间的。', category: 'vocabulary' },
      { id: 'sv001-13', question: 'The evidence was too ___ to draw conclusions.', questionZh: '证据太___了，无法得出结论。', options: ['compelling', 'inconclusive', 'concrete', 'overwhelming'], correctAnswer: 1, explanation: 'Inconclusive means not leading to a firm conclusion.', explanationZh: 'inconclusive意思是不能得出确定结论的。', category: 'vocabulary' },
      { id: 'sv001-14', question: 'She speaks in a very ___ manner.', questionZh: '她说话非常___。', options: ['casual', 'pedantic', 'relaxed', 'informal'], correctAnswer: 1, explanation: 'Pedantic means excessively concerned with details.', explanationZh: 'pedantic意思是过于关注细节的。', category: 'vocabulary' },
      { id: 'sv001-15', question: 'The CEO\'s decision proved to be ___.', questionZh: 'CEO的决定被证明是___的。', options: ['foolish', 'prescient', 'hasty', 'irrelevant'], correctAnswer: 1, explanation: 'Prescient means having knowledge beforehand.', explanationZh: 'prescient意思是预知的。', category: 'vocabulary' },
      { id: 'sv001-16', question: 'The report was full of ___ data.', questionZh: '报告充满了___数据。', options: ['anecdotal', 'empirical', 'theoretical', 'fictional'], correctAnswer: 1, explanation: 'Empirical means based on observation.', explanationZh: 'empirical意思是基于观察的。', category: 'vocabulary' },
      { id: 'sv001-17', question: 'The landscape was ___ and breathtaking.', questionZh: '风景令人___和惊叹。', options: ['mundane', 'spectacular', 'dull', 'monotonous'], correctAnswer: 1, explanation: 'Spectacular means beautifully dramatic.', explanationZh: 'spectacular意思是美丽而引人注目的。', category: 'vocabulary' },
      { id: 'sv001-18', question: 'The professor\'s lectures were always ___.', questionZh: '教授的讲座总是___。', options: ['tedious', 'informative', 'boring', 'repetitive'], correctAnswer: 1, explanation: 'Informative means providing useful information.', explanationZh: 'informative意思是提供有用信息的。', category: 'vocabulary' },
      { id: 'sv001-19', question: 'The law was designed to ___ consumer rights.', questionZh: '法律旨在___消费者权益。', options: ['restrict', 'protect', 'limit', 'undermine'], correctAnswer: 1, explanation: 'Protect means to keep safe from harm.', explanationZh: 'protect意思是保护免受伤害。', category: 'vocabulary' },
      { id: 'sv001-20', question: 'Her ___ personality made her very popular.', questionZh: '她___的个性使她很受欢迎。', options: ['aloof', 'gregarious', 'withdrawn', 'hostile'], correctAnswer: 1, explanation: 'Gregarious means fond of company and sociable.', explanationZh: 'gregarious意思是喜欢社交的。', category: 'vocabulary' }
    ]
  },
  {
    id: 'senior-reading-001',
    title: 'Senior Academic Reading 1',
    titleZh: '高中学术阅读 1',
    level: 'senior',
    category: 'reading',
    duration: 40,
    totalQuestions: 20,
    difficulty: 3,
    questions: [
      { id: 'sr001-01', question: '"Photosynthesis" primarily does what?', questionZh: '光合作用主要做什么？', options: ['Converts heat into light', 'Converts sunlight into chemical energy', 'Converts oxygen into CO2', 'Converts water into electricity'], correctAnswer: 1, explanation: 'Photosynthesis converts sunlight into chemical energy.', explanationZh: '光合作用将阳光转化为化学能。', category: 'reading' },
      { id: 'sr001-02', question: 'What does "empirical evidence" refer to?', questionZh: '"empirical evidence"指的是什么？', options: ['Theoretical assumptions', 'Evidence based on observation', 'Textbook information', 'Mathematical proofs'], correctAnswer: 1, explanation: 'Empirical evidence is gained through observation.', explanationZh: '经验证据是通过观察获得的。', category: 'reading' },
      { id: 'sr001-03', question: '"Ubiquitous" means:', questionZh: '"ubiquitous"的意思是：', options: ['Rare', 'Found everywhere', 'Ancient', 'Mysterious'], correctAnswer: 1, explanation: 'Ubiquitous means present everywhere.', explanationZh: 'ubiquitous意思是无处不在的。', category: 'reading' },
      { id: 'sr001-04', question: 'The prefix "anti-" in "antibacterial" means:', questionZh: '"anti-"在"antibacterial"中的意思是：', options: ['With', 'Before', 'Against', 'After'], correctAnswer: 2, explanation: 'Anti- means against or opposing.', explanationZh: 'anti-意思是反对或对抗。', category: 'reading' },
      { id: 'sr001-05', question: 'The "methodology" section describes:', questionZh: '"methodology"部分描述：', options: ['Results', 'How research was conducted', 'Background', 'Conclusions'], correctAnswer: 1, explanation: 'Methodology describes how research was carried out.', explanationZh: '方法论描述研究是如何进行的。', category: 'reading' },
      { id: 'sr001-06', question: '"Plausible" means:', questionZh: '"plausible"的意思是：', options: ['Unlikely', 'Reasonable and believable', 'Complex', 'Scientific'], correctAnswer: 1, explanation: 'Plausible means seeming reasonable.', explanationZh: 'plausible意思是看起来合理的。', category: 'reading' },
      { id: 'sr001-07', question: 'Which word indicates contrast?', questionZh: '哪个词表示对比？', options: ['Furthermore', 'However', 'Therefore', 'Moreover'], correctAnswer: 1, explanation: 'However indicates a contrast.', explanationZh: 'however表示对比。', category: 'reading' },
      { id: 'sr001-08', question: 'A "thesis statement" is:', questionZh: '"thesis statement"是：', options: ['The conclusion', 'The main argument', 'A detail', 'The title'], correctAnswer: 1, explanation: 'A thesis statement presents the main argument.', explanationZh: '论文陈述提出主要论点。', category: 'reading' },
      { id: 'sr001-09', question: '"Ameliorate" means:', questionZh: '"ameliorate"的意思是：', options: ['Worsen', 'Improve', 'Maintain', 'Eliminate'], correctAnswer: 1, explanation: 'Ameliorate means to make better.', explanationZh: 'ameliorate意思是使更好。', category: 'reading' },
      { id: 'sr001-10', question: '"Juxtaposition" means:', questionZh: '"juxtaposition"的意思是：', options: ['Separation', 'Placing side by side', 'Repetition', 'Summarizing'], correctAnswer: 1, explanation: 'Juxtaposition means placing close together.', explanationZh: 'juxtaposition意思是放在一起。', category: 'reading' },
      { id: 'sr001-11', question: 'The suffix "-tion" forms:', questionZh: '后缀"-tion"构成：', options: ['Verbs', 'Nouns', 'Adjectives', 'Adverbs'], correctAnswer: 1, explanation: 'The suffix -tion forms nouns.', explanationZh: '后缀-tion构成名词。', category: 'reading' },
      { id: 'sr001-12', question: '"Mitigate" means:', questionZh: '"mitigate"的意思是：', options: ['Aggravate', 'Make less severe', 'Accelerate', 'Activate'], correctAnswer: 1, explanation: 'Mitigate means to make less severe.', explanationZh: 'mitigate意思是使不那么严重。', category: 'reading' },
      { id: 'sr001-13', question: '"Paraphrasing" means:', questionZh: '"paraphrasing"的意思是：', options: ['Copying text', 'Restating in different words', 'Adding citations', 'Creating footnotes'], correctAnswer: 1, explanation: 'Paraphrasing means expressing in different words.', explanationZh: '释义是用不同的词语表达。', category: 'reading' },
      { id: 'sr001-14', question: '"Ephemeral" means:', questionZh: '"ephemeral"的意思是：', options: ['Permanent', 'Short-lived', 'Eternal', 'Powerful'], correctAnswer: 1, explanation: 'Ephemeral means lasting a short time.', explanationZh: 'ephemeral意思是短暂的。', category: 'reading' },
      { id: 'sr001-15', question: '"Corroborate" means:', questionZh: '"corroborate"的意思是：', options: ['Deny', 'Confirm or support', 'Question', 'Ignore'], correctAnswer: 1, explanation: 'Corroborate means to confirm.', explanationZh: 'corroborate意思是确认。', category: 'reading' },
      { id: 'sr001-16', question: 'A "literature review" is:', questionZh: '"literature review"是：', options: ['Methodology', 'Survey of existing research', 'Results', 'Conclusion'], correctAnswer: 1, explanation: 'A literature review summarizes existing research.', explanationZh: '文献综述总结现有研究。', category: 'reading' },
      { id: 'sr001-17', question: '"Pragmatic" means:', questionZh: '"pragmatic"的意思是：', options: ['Idealistic', 'Practical and realistic', 'Theoretical', 'Emotional'], correctAnswer: 1, explanation: 'Pragmatic means practical.', explanationZh: 'pragmatic意思是务实的。', category: 'reading' },
      { id: 'sr001-18', question: '"Cognate" words share:', questionZh: '"cognate"词共享：', options: ['Meanings', 'The same root or origin', 'Spelling', 'Pronunciation'], correctAnswer: 1, explanation: 'Cognate words share the same root.', explanationZh: '同源词共享相同的词根。', category: 'reading' },
      { id: 'sr001-19', question: '"A priori" means:', questionZh: '"a priori"的意思是：', options: ['Based on experience', 'Known before experience', 'After the fact', 'Unknown'], correctAnswer: 1, explanation: 'A priori means based on theory, not experience.', explanationZh: 'a priori意思是基于理论而非经验。', category: 'reading' },
      { id: 'sr001-20', question: '"Resilient" means:', questionZh: '"resilient"的意思是：', options: ['Fragile', 'Able to recover quickly', 'Weak', 'Rigid'], correctAnswer: 1, explanation: 'Resilient means able to recover quickly.', explanationZh: 'resilient意思是能够快速恢复的。', category: 'reading' }
    ]
  }
];
