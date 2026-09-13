import { ExamQuestion, ExamPaper } from './elementary-full';

export const juniorFullExams: ExamPaper[] = [
  {
    id: 'junior-tenses-001',
    title: 'Junior Tenses Test 1',
    titleZh: '初中时态测试 1',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-001-01',
        question: 'Which tense is used in "She is reading a book"?',
        questionZh: '"She is reading a book"使用的是什么时态？',
        options: ['Simple present', 'Present continuous', 'Simple past', 'Present perfect'],
        correctAnswer: 1,
        explanation: 'The present continuous tense is formed with "am/is/are + verb-ing".',
        explanationZh: '现在进行时由"am/is/are + 动词-ing"构成。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-02',
        question: 'Choose the correct form: "I ___ to school every day."',
        questionZh: '选择正确形式："I ___ to school every day."',
        options: ['go', 'goes', 'going', 'went'],
        correctAnswer: 0,
        explanation: 'Simple present tense uses the base form with "I".',
        explanationZh: '一般现在时在"I"后面使用动词原形。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-03',
        question: 'What is the past tense of "write"?',
        questionZh: '"write"的过去式是什么？',
        options: ['writed', 'wrote', 'written', 'writing'],
        correctAnswer: 1,
        explanation: '"Wrote" is the irregular past tense of "write".',
        explanationZh: '"wrote"是"write"的不规则过去式。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-04',
        question: 'Which sentence uses present perfect tense?',
        questionZh: '哪个句子使用了现在完成时？',
        options: ['She reads books', 'She is reading', 'She has read three books', 'She read yesterday'],
        correctAnswer: 2,
        explanation: 'Present perfect uses "have/has + past participle".',
        explanationZh: '现在完成时使用"have/has + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-05',
        question: 'Choose: "They ___ football when it started to rain."',
        questionZh: '选择："They ___ football when it started to rain."',
        options: ['play', 'played', 'were playing', 'have played'],
        correctAnswer: 2,
        explanation: 'Past continuous is used for an ongoing action interrupted by another.',
        explanationZh: '过去进行时用于被另一个动作中断的持续动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-06',
        question: 'Which is correct? "He ___ already finished his homework."',
        questionZh: '哪个正确？"He ___ already finished his homework."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 1,
        explanation: 'Third person singular uses "has" in present perfect.',
        explanationZh: '第三人称单数在现在完成时中使用"has"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-07',
        question: 'What is the future tense of "go"?',
        questionZh: '"go"的将来时是什么？',
        options: ['will goes', 'will go', 'will going', 'will gone'],
        correctAnswer: 1,
        explanation: 'Future tense uses "will + base form of verb".',
        explanationZh: '将来时使用"will + 动词原形"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-08',
        question: 'Choose the correct form: "She ___ to the cinema last night."',
        questionZh: '选择正确形式："She ___ to the cinema last night."',
        options: ['goes', 'go', 'went', 'has gone'],
        correctAnswer: 2,
        explanation: '"Went" is the past tense of "go".',
        explanationZh: '"went"是"go"的过去式。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-09',
        question: 'Which sentence is in simple past tense?',
        questionZh: '哪个句子是一般过去时？',
        options: ['I walk to school', 'I am walking', 'I walked yesterday', 'I will walk'],
        correctAnswer: 2,
        explanation: 'Simple past tense uses the past form of the verb.',
        explanationZh: '一般过去时使用动词的过去式。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-10',
        question: 'Choose: "We ___ dinner at 7 PM yesterday."',
        questionZh: '选择："We ___ dinner at 7 PM yesterday."',
        options: ['have', 'had', 'having', 'has'],
        correctAnswer: 1,
        explanation: '"Had" is the past tense of "have".',
        explanationZh: '"had"是"have"的过去式。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-11',
        question: 'What is the present continuous form of "run"?',
        questionZh: '"run"的现在进行时形式是什么？',
        options: ['runing', 'running', 'runs', 'run'],
        correctAnswer: 1,
        explanation: 'For verbs ending in consonant-vowel-consonant, double the final consonant.',
        explanationZh: '以辅音-元音-辅音结尾的动词，双写最后一个辅音。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-12',
        question: 'Which is correct? "She ___ never been to Paris."',
        questionZh: '哪个正确？"She ___ never been to Paris."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 1,
        explanation: 'Third person singular uses "has" in present perfect.',
        explanationZh: '第三人称单数在现在完成时中使用"has"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-13',
        question: 'Choose: "I ___ reading when you called."',
        questionZh: '选择："I ___ reading when you called."',
        options: ['was', 'were', 'am', 'is'],
        correctAnswer: 0,
        explanation: '"Was" is the past tense of "am" for singular subjects.',
        explanationZh: '"was"是单数主语"am"的过去式。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-14',
        question: 'Which sentence uses future continuous?',
        questionZh: '哪个句子使用了将来进行时？',
        options: ['I will work', 'I will be working', 'I worked', 'I work'],
        correctAnswer: 1,
        explanation: 'Future continuous uses "will be + verb-ing".',
        explanationZh: '将来进行时使用"will be + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-15',
        question: 'What is the past participle of "eat"?',
        questionZh: '"eat"的过去分词是什么？',
        options: ['eated', 'eat', 'eaten', 'eating'],
        correctAnswer: 2,
        explanation: '"Eaten" is the irregular past participle of "eat".',
        explanationZh: '"eaten"是"eat"的不规则过去分词。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-16',
        question: 'Choose: "They ___ in London for five years."',
        questionZh: '选择："They ___ in London for five years."',
        options: ['live', 'lived', 'have lived', 'are living'],
        correctAnswer: 2,
        explanation: 'Present perfect is used for actions that started in the past and continue.',
        explanationZh: '现在完成时用于从过去开始并持续的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-17',
        question: 'Which is correct? "She ___ her homework before dinner."',
        questionZh: '哪个正确？"She ___ her homework before dinner."',
        options: ['finish', 'finishes', 'finished', 'finishing'],
        correctAnswer: 2,
        explanation: 'Simple past is used for completed actions.',
        explanationZh: '一般过去时用于已完成的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-18',
        question: 'What is the future perfect form?',
        questionZh: '将来完成时的形式是什么？',
        options: ['will have + past participle', 'will + base form', 'will be + verb-ing', 'have + past participle'],
        correctAnswer: 0,
        explanation: 'Future perfect uses "will have + past participle".',
        explanationZh: '将来完成时使用"will have + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-19',
        question: 'Choose: "He ___ to music while he was studying."',
        questionZh: '选择："He ___ to music while he was studying."',
        options: ['listens', 'was listening', 'listened', 'has listened'],
        correctAnswer: 1,
        explanation: 'Past continuous is used for simultaneous ongoing actions.',
        explanationZh: '过去进行时用于同时进行的持续动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-001-20',
        question: 'Which sentence is grammatically correct?',
        questionZh: '哪个句子语法正确？',
        options: ['She have been working', 'She has been working', 'She having been working', 'She has being working'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous uses "has/have been + verb-ing".',
        explanationZh: '现在完成进行时使用"has/have been + 动词-ing"。',
        category: 'tenses'
      }
    ]
  },
  {
    id: 'junior-tenses-002',
    title: 'Junior Tenses Test 2',
    titleZh: '初中时态测试 2',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-002-01',
        question: 'Which tense is "I have eaten"?',
        questionZh: '"I have eaten"是什么时态？',
        options: ['Simple past', 'Present perfect', 'Past perfect', 'Future perfect'],
        correctAnswer: 1,
        explanation: '"Have/has + past participle" forms the present perfect tense.',
        explanationZh: '"have/has + 过去分词"构成现在完成时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-02',
        question: 'Choose: "She ___ to the store yesterday."',
        questionZh: '选择："She ___ to the store yesterday."',
        options: ['goes', 'went', 'has gone', 'going'],
        correctAnswer: 1,
        explanation: '"Went" is the past tense of "go".',
        explanationZh: '"went"是"go"的过去式。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-03',
        question: 'What is the present continuous of "study"?',
        questionZh: '"study"的现在进行时是什么？',
        options: ['studying', 'studies', 'studied', 'study'],
        correctAnswer: 0,
        explanation: 'Present continuous adds -ing to the base form.',
        explanationZh: '现在进行时在动词原形后加-ing。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-04',
        question: 'Which is correct? "They ___ never visited China."',
        questionZh: '哪个正确？"They ___ never visited China."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 0,
        explanation: 'Plural subjects use "have" in present perfect.',
        explanationZh: '复数主语在现在完成时中使用"have"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-05',
        question: 'Choose: "I ___ already seen that movie."',
        questionZh: '选择："I ___ already seen that movie."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 0,
        explanation: '"I" uses "have" in present perfect tense.',
        explanationZh: '"I"在现在完成时中使用"have"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-06',
        question: 'What is the past tense of "read"?',
        questionZh: '"read"的过去式是什么？',
        options: ['readed', 'read', 'reads', 'reading'],
        correctAnswer: 1,
        explanation: 'The past tense of "read" is spelled the same but pronounced "red".',
        explanationZh: '"read"的过去式拼写相同但读作"red"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-07',
        question: 'Which sentence uses future simple?',
        questionZh: '哪个句子使用了一般将来时？',
        options: ['I will study', 'I am studying', 'I studied', 'I have studied'],
        correctAnswer: 0,
        explanation: 'Future simple uses "will + base form".',
        explanationZh: '一般将来时使用"will + 动词原形"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-08',
        question: 'Choose: "She ___ dinner when I arrived."',
        questionZh: '选择："She ___ dinner when I arrived."',
        options: ['cooks', 'was cooking', 'cooked', 'has cooked'],
        correctAnswer: 1,
        explanation: 'Past continuous is used for ongoing actions in the past.',
        explanationZh: '过去进行时用于过去正在进行的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-09',
        question: 'What is the present perfect continuous form?',
        questionZh: '现在完成进行时的形式是什么？',
        options: ['have/has + verb-ing', 'have/has been + verb-ing', 'had been + verb-ing', 'will have + verb-ing'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous uses "have/has been + verb-ing".',
        explanationZh: '现在完成进行时使用"have/has been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-10',
        question: 'Which is correct? "He ___ playing tennis since morning."',
        questionZh: '哪个正确？"He ___ playing tennis since morning."',
        options: ['is', 'has been', 'was', 'had been'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous is used for actions continuing from past to present.',
        explanationZh: '现在完成进行时用于从过去持续到现在的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-11',
        question: 'Choose the correct form: "We ___ to Paris last summer."',
        questionZh: '选择正确形式："We ___ to Paris last summer."',
        options: ['travel', 'traveled', 'have traveled', 'are traveling'],
        correctAnswer: 1,
        explanation: 'Simple past is used for completed past actions.',
        explanationZh: '一般过去时用于已完成的过去动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-12',
        question: 'What is the past continuous of "run"?',
        questionZh: '"run"的过去进行时是什么？',
        options: ['was running', 'were run', 'ran', 'running'],
        correctAnswer: 0,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-13',
        question: 'Which sentence is in present perfect?',
        questionZh: '哪个句子是现在完成时？',
        options: ['I eat breakfast', 'I ate breakfast', 'I have eaten breakfast', 'I was eating'],
        correctAnswer: 2,
        explanation: 'Present perfect uses "have/has + past participle".',
        explanationZh: '现在完成时使用"have/has + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-14',
        question: 'Choose: "She ___ in this company since 2010."',
        questionZh: '选择："She ___ in this company since 2010."',
        options: ['works', 'worked', 'has worked', 'is working'],
        correctAnswer: 2,
        explanation: 'Present perfect is used with "since" for ongoing situations.',
        explanationZh: '现在完成时与"since"连用表示持续的情况。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-15',
        question: 'What is the future tense of "be"?',
        questionZh: '"be"的将来时是什么？',
        options: ['will is', 'will be', 'will are', 'will am'],
        correctAnswer: 1,
        explanation: 'The future of "be" is "will be" regardless of the subject.',
        explanationZh: '"be"的将来时是"will be"，不管主语是什么。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-16',
        question: 'Which is correct? "I ___ here for two hours."',
        questionZh: '哪个正确？"I ___ here for two hours."',
        options: ['am waiting', 'have been waiting', 'waited', 'was waiting'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous is used for actions with duration.',
        explanationZh: '现在完成进行时用于有持续时间的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-17',
        question: 'Choose: "They ___ already left when I arrived."',
        questionZh: '选择："They ___ already left when I arrived."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 2,
        explanation: 'Past perfect is used for actions completed before another past action.',
        explanationZh: '过去完成时用于在另一个过去动作之前完成的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-18',
        question: 'What is the past perfect of "go"?',
        questionZh: '"go"的过去完成时是什么？',
        options: ['has gone', 'had gone', 'have gone', 'having gone'],
        correctAnswer: 1,
        explanation: 'Past perfect uses "had + past participle".',
        explanationZh: '过去完成时使用"had + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-19',
        question: 'Which sentence uses present simple?',
        questionZh: '哪个句子使用了一般现在时？',
        options: ['She is reading', 'She reads every day', 'She read yesterday', 'She has read'],
        correctAnswer: 1,
        explanation: 'Present simple is used for habits and routines.',
        explanationZh: '一般现在时用于习惯和日常活动。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-002-20',
        question: 'Choose: "I ___ to London three times so far."',
        questionZh: '选择："I ___ to London three times so far."',
        options: ['went', 'have been', 'go', 'am going'],
        correctAnswer: 1,
        explanation: 'Present perfect is used for life experiences.',
        explanationZh: '现在完成时用于人生经历。',
        category: 'tenses'
      }
    ]
  },
  {
    id: 'junior-tenses-003',
    title: 'Junior Tenses Test 3',
    titleZh: '初中时态测试 3',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-003-01',
        question: 'Which tense is "She will have finished by tomorrow"?',
        questionZh: '"She will have finished by tomorrow"是什么时态？',
        options: ['Present perfect', 'Past perfect', 'Future perfect', 'Future simple'],
        correctAnswer: 2,
        explanation: 'Future perfect uses "will have + past participle".',
        explanationZh: '将来完成时使用"will have + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-02',
        question: 'Choose: "I ___ my homework before the teacher arrived."',
        questionZh: '选择："I ___ my homework before the teacher arrived."',
        options: ['finished', 'had finished', 'have finished', 'was finishing'],
        correctAnswer: 1,
        explanation: 'Past perfect is used for actions completed before another past action.',
        explanationZh: '过去完成时用于在另一个过去动作之前完成的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-03',
        question: 'What is the present perfect continuous of "work"?',
        questionZh: '"work"的现在完成进行时是什么？',
        options: ['has been working', 'has working', 'had working', 'having working'],
        correctAnswer: 0,
        explanation: 'Present perfect continuous uses "have/has been + verb-ing".',
        explanationZh: '现在完成进行时使用"have/has been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-04',
        question: 'Which sentence uses past perfect continuous?',
        questionZh: '哪个句子使用了过去完成进行时？',
        options: ['I had been waiting', 'I was waiting', 'I have been waiting', 'I will have been waiting'],
        correctAnswer: 0,
        explanation: 'Past perfect continuous uses "had been + verb-ing".',
        explanationZh: '过去完成进行时使用"had been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-05',
        question: 'Choose: "She ___ here since last Monday."',
        questionZh: '选择："She ___ here since last Monday."',
        options: ['is', 'has been', 'was', 'had been'],
        correctAnswer: 1,
        explanation: 'Present perfect is used with "since" to show duration.',
        explanationZh: '现在完成时与"since"连用表示持续时间。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-06',
        question: 'What is the past continuous of "swim"?',
        questionZh: '"swim"的过去进行时是什么？',
        options: ['was swimming', 'was swiming', 'swam', 'swimming'],
        correctAnswer: 0,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-07',
        question: 'Which is correct? "He ___ his key yesterday."',
        questionZh: '哪个正确？"He ___ his key yesterday."',
        options: ['loses', 'lost', 'has lost', 'was losing'],
        correctAnswer: 1,
        explanation: 'Simple past is used for completed past actions.',
        explanationZh: '一般过去时用于已完成的过去动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-08',
        question: 'Choose: "We ___ dinner when the phone rang."',
        questionZh: '选择："We ___ dinner when the phone rang."',
        options: ['have', 'had', 'were having', 'are having'],
        correctAnswer: 2,
        explanation: 'Past continuous is used for ongoing actions interrupted by another.',
        explanationZh: '过去进行时用于被另一个动作中断的持续动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-09',
        question: 'What is the future continuous of "sleep"?',
        questionZh: '"sleep"的将来进行时是什么？',
        options: ['will sleeping', 'will be sleeping', 'will sleep', 'will slept'],
        correctAnswer: 1,
        explanation: 'Future continuous uses "will be + verb-ing".',
        explanationZh: '将来进行时使用"will be + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-10',
        question: 'Which sentence is in present perfect continuous?',
        questionZh: '哪个句子是现在完成进行时？',
        options: ['I have worked', 'I have been working', 'I had been working', 'I will have been working'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous uses "have/has been + verb-ing".',
        explanationZh: '现在完成进行时使用"have/has been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-11',
        question: 'Choose: "She ___ already eaten when I called."',
        questionZh: '选择："She ___ already eaten when I called."',
        options: ['has', 'had', 'have', 'having'],
        correctAnswer: 1,
        explanation: 'Past perfect uses "had + past participle".',
        explanationZh: '过去完成时使用"had + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-12',
        question: 'What is the present simple of "have"?',
        questionZh: '"have"的一般现在时是什么？',
        options: ['has', 'having', 'had', 'haves'],
        correctAnswer: 0,
        explanation: 'Third person singular present simple of "have" is "has".',
        explanationZh: '"have"的第三人称单数一般现在时是"has"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-13',
        question: 'Which is correct? "They ___ here for three years."',
        questionZh: '哪个正确？"They ___ here for three years."',
        options: ['live', 'lived', 'have lived', 'are living'],
        correctAnswer: 2,
        explanation: 'Present perfect is used with duration expressions.',
        explanationZh: '现在完成时与持续时间表达连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-14',
        question: 'Choose: "I ___ my car before I moved."',
        questionZh: '选择："I ___ my car before I moved."',
        options: ['sell', 'sold', 'had sold', 'was selling'],
        correctAnswer: 2,
        explanation: 'Past perfect is used for actions completed before another past action.',
        explanationZh: '过去完成时用于在另一个过去动作之前完成的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-15',
        question: 'What is the past simple of "teach"?',
        questionZh: '"teach"的一般过去时是什么？',
        options: ['teached', 'taught', 'taughted', 'teach'],
        correctAnswer: 1,
        explanation: '"Taught" is the irregular past simple of "teach".',
        explanationZh: '"taught"是"teach"的不规则一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-16',
        question: 'Which sentence uses future perfect continuous?',
        questionZh: '哪个句子使用了将来完成进行时？',
        options: ['I will work', 'I will be working', 'I will have been working', 'I have been working'],
        correctAnswer: 2,
        explanation: 'Future perfect continuous uses "will have been + verb-ing".',
        explanationZh: '将来完成进行时使用"will have been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-17',
        question: 'Choose: "She ___ TV when I arrived."',
        questionZh: '选择："She ___ TV when I arrived."',
        options: ['watched', 'was watching', 'has watched', 'watches'],
        correctAnswer: 1,
        explanation: 'Past continuous is used for ongoing actions at a specific time.',
        explanationZh: '过去进行时用于特定时间正在进行的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-18',
        question: 'What is the present perfect of "see"?',
        questionZh: '"see"的现在完成时是什么？',
        options: ['have saw', 'have seen', 'have seeing', 'has saw'],
        correctAnswer: 1,
        explanation: '"Seen" is the past participle of "see".',
        explanationZh: '"seen"是"see"的过去分词。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-19',
        question: 'Which is correct? "He ___ to school when he was young."',
        questionZh: '哪个正确？"He ___ to school when he was young."',
        options: ['goes', 'went', 'has gone', 'was going'],
        correctAnswer: 1,
        explanation: 'Simple past is used for past habits.',
        explanationZh: '一般过去时用于过去的习惯。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-003-20',
        question: 'Choose: "I ___ this book three times."',
        questionZh: '选择："I ___ this book three times."',
        options: ['read', 'have read', 'am reading', 'was reading'],
        correctAnswer: 1,
        explanation: 'Present perfect is used for repeated actions.',
        explanationZh: '现在完成时用于重复的动作。',
        category: 'tenses'
      }
    ]
  },
  {
    id: 'junior-tenses-004',
    title: 'Junior Tenses Test 4',
    titleZh: '初中时态测试 4',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-004-01',
        question: 'Which tense is "I had been waiting for an hour"?',
        questionZh: '"I had been waiting for an hour"是什么时态？',
        options: ['Present perfect continuous', 'Past perfect continuous', 'Future perfect continuous', 'Past continuous'],
        correctAnswer: 1,
        explanation: 'Past perfect continuous uses "had been + verb-ing".',
        explanationZh: '过去完成进行时使用"had been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-02',
        question: 'Choose: "She ___ to Japan twice."',
        questionZh: '选择："She ___ to Japan twice."',
        options: ['went', 'has been', 'goes', 'was going'],
        correctAnswer: 1,
        explanation: 'Present perfect is used for life experiences.',
        explanationZh: '现在完成时用于人生经历。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-03',
        question: 'What is the past perfect continuous of "rain"?',
        questionZh: '"rain"的过去完成进行时是什么？',
        options: ['had been raining', 'has been raining', 'was raining', 'have been raining'],
        correctAnswer: 0,
        explanation: 'Past perfect continuous uses "had been + verb-ing".',
        explanationZh: '过去完成进行时使用"had been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-04',
        question: 'Which sentence uses present simple?',
        questionZh: '哪个句子使用了一般现在时？',
        options: ['She is reading', 'She reads books', 'She read', 'She has read'],
        correctAnswer: 1,
        explanation: 'Present simple is used for facts and habits.',
        explanationZh: '一般现在时用于事实和习惯。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-05',
        question: 'Choose: "We ___ dinner at 7 PM tonight."',
        questionZh: '选择："We ___ dinner at 7 PM tonight."',
        options: ['have', 'will have', 'are having', 'had'],
        correctAnswer: 2,
        explanation: 'Present continuous can be used for future arrangements.',
        explanationZh: '现在进行时可以用于将来的安排。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-06',
        question: 'What is the future perfect of "arrive"?',
        questionZh: '"arrive"的将来完成时是什么？',
        options: ['will arrive', 'will have arrived', 'will be arriving', 'has arrived'],
        correctAnswer: 1,
        explanation: 'Future perfect uses "will have + past participle".',
        explanationZh: '将来完成时使用"will have + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-07',
        question: 'Which is correct? "He ___ his homework yet."',
        questionZh: '哪个正确？"He ___ his homework yet."',
        options: ['doesn\'t finish', 'didn\'t finish', 'hasn\'t finished', 'wasn\'t finishing'],
        correctAnswer: 2,
        explanation: '"Yet" is used with present perfect in negative sentences.',
        explanationZh: '"yet"在否定句中与现在完成时连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-08',
        question: 'Choose: "I ___ my keys yesterday."',
        questionZh: '选择："I ___ my keys yesterday."',
        options: ['lose', 'lost', 'have lost', 'was losing'],
        correctAnswer: 1,
        explanation: '"Yesterday" indicates simple past tense.',
        explanationZh: '"yesterday"表示一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-09',
        question: 'What is the present continuous of "swim"?',
        questionZh: '"swim"的现在进行时是什么？',
        options: ['swimming', 'swiming', 'swims', 'swam'],
        correctAnswer: 0,
        explanation: 'The present continuous adds -ing to the base form.',
        explanationZh: '现在进行时在动词原形后加-ing。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-10',
        question: 'Which sentence is in past continuous?',
        questionZh: '哪个句子是过去进行时？',
        options: ['I worked', 'I was working', 'I have worked', 'I will work'],
        correctAnswer: 1,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-11',
        question: 'Choose: "She ___ already left."',
        questionZh: '选择："She ___ already left."',
        options: ['has', 'had', 'have', 'having'],
        correctAnswer: 0,
        explanation: '"Has" is used with third person singular in present perfect.',
        explanationZh: '"has"在现在完成时中与第三人称单数连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-12',
        question: 'What is the past simple of "take"?',
        questionZh: '"take"的一般过去时是什么？',
        options: ['taked', 'took', 'taken', 'taking'],
        correctAnswer: 1,
        explanation: '"Took" is the irregular past simple of "take".',
        explanationZh: '"took"是"take"的不规则一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-13',
        question: 'Which is correct? "They ___ here since 2005."',
        questionZh: '哪个正确？"They ___ here since 2005."',
        options: ['live', 'lived', 'have lived', 'are living'],
        correctAnswer: 2,
        explanation: 'Present perfect is used with "since" for ongoing situations.',
        explanationZh: '现在完成时与"since"连用表示持续的情况。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-14',
        question: 'Choose: "I ___ my phone while I was walking."',
        questionZh: '选择："I ___ my phone while I was walking."',
        options: ['dropped', 'was dropping', 'have dropped', 'drop'],
        correctAnswer: 0,
        explanation: 'Simple past is used for sudden completed actions.',
        explanationZh: '一般过去时用于突然完成的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-15',
        question: 'What is the future continuous of "travel"?',
        questionZh: '"travel"的将来进行时是什么？',
        options: ['will traveling', 'will be traveling', 'will travel', 'will traveled'],
        correctAnswer: 1,
        explanation: 'Future continuous uses "will be + verb-ing".',
        explanationZh: '将来进行时使用"will be + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-16',
        question: 'Which sentence uses present perfect continuous?',
        questionZh: '哪个句子使用了现在完成进行时？',
        options: ['I have studied', 'I have been studying', 'I had been studying', 'I will have studied'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous emphasizes ongoing action.',
        explanationZh: '现在完成进行时强调持续的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-17',
        question: 'Choose: "She ___ never been to Europe."',
        questionZh: '选择："She ___ never been to Europe."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 1,
        explanation: '"Has" is used with third person singular.',
        explanationZh: '"has"与第三人称单数连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-18',
        question: 'What is the present perfect of "buy"?',
        questionZh: '"buy"的现在完成时是什么？',
        options: ['have buyed', 'have bought', 'have buying', 'has buyed'],
        correctAnswer: 1,
        explanation: '"Bought" is the past participle of "buy".',
        explanationZh: '"bought"是"buy"的过去分词。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-19',
        question: 'Which is correct? "He ___ here for two hours."',
        questionZh: '哪个正确？"He ___ here for two hours."',
        options: ['is', 'has been', 'was', 'had been'],
        correctAnswer: 1,
        explanation: 'Present perfect is used with duration expressions.',
        explanationZh: '现在完成时与持续时间表达连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-004-20',
        question: 'Choose: "I ___ my work before the deadline."',
        questionZh: '选择："I ___ my work before the deadline."',
        options: ['finish', 'finished', 'had finished', 'was finishing'],
        correctAnswer: 1,
        explanation: 'Simple past is used for completed actions.',
        explanationZh: '一般过去时用于已完成的动作。',
        category: 'tenses'
      }
    ]
  },
  {
    id: 'junior-tenses-005',
    title: 'Junior Tenses Test 5',
    titleZh: '初中时态测试 5',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-005-01',
        question: 'Which tense is "She will have been studying for five hours"?',
        questionZh: '"She will have been studying for five hours"是什么时态？',
        options: ['Future perfect', 'Future perfect continuous', 'Present perfect continuous', 'Past perfect continuous'],
        correctAnswer: 1,
        explanation: 'Future perfect continuous uses "will have been + verb-ing".',
        explanationZh: '将来完成进行时使用"will have been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-02',
        question: 'Choose: "I ___ to the cinema last night."',
        questionZh: '选择："I ___ to the cinema last night."',
        options: ['go', 'went', 'have gone', 'was going'],
        correctAnswer: 1,
        explanation: 'Simple past is used with specific past time expressions.',
        explanationZh: '一般过去时与特定的过去时间表达连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-03',
        question: 'What is the present continuous of "drive"?',
        questionZh: '"drive"的现在进行时是什么？',
        options: ['driving', 'driving', 'drived', 'drives'],
        correctAnswer: 0,
        explanation: 'Present continuous uses "am/is/are + verb-ing".',
        explanationZh: '现在进行时使用"am/is/are + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-04',
        question: 'Which sentence uses past simple?',
        questionZh: '哪个句子使用了一般过去时？',
        options: ['I have eaten', 'I ate', 'I was eating', 'I will eat'],
        correctAnswer: 1,
        explanation: 'Past simple uses the past form of the verb.',
        explanationZh: '一般过去时使用动词的过去式。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-05',
        question: 'Choose: "They ___ here for three years."',
        questionZh: '选择："They ___ here for three years."',
        options: ['live', 'lived', 'have lived', 'are living'],
        correctAnswer: 2,
        explanation: 'Present perfect is used for actions with duration.',
        explanationZh: '现在完成时用于有持续时间的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-06',
        question: 'What is the past perfect of "see"?',
        questionZh: '"see"的过去完成时是什么？',
        options: ['had saw', 'had seen', 'had seeing', 'had see'],
        correctAnswer: 1,
        explanation: '"Seen" is the past participle of "see".',
        explanationZh: '"seen"是"see"的过去分词。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-07',
        question: 'Which is correct? "She ___ here since yesterday."',
        questionZh: '哪个正确？"She ___ here since yesterday."',
        options: ['is', 'has been', 'was', 'had been'],
        correctAnswer: 1,
        explanation: 'Present perfect is used with "since".',
        explanationZh: '现在完成时与"since"连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-08',
        question: 'Choose: "I ___ my homework when you called."',
        questionZh: '选择："I ___ my homework when you called."',
        options: ['did', 'was doing', 'have done', 'had done'],
        correctAnswer: 1,
        explanation: 'Past continuous is used for ongoing actions.',
        explanationZh: '过去进行时用于持续的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-09',
        question: 'What is the future simple of "eat"?',
        questionZh: '"eat"的一般将来时是什么？',
        options: ['will eats', 'will eat', 'will eating', 'will ate'],
        correctAnswer: 1,
        explanation: 'Future simple uses "will + base form".',
        explanationZh: '一般将来时使用"will + 动词原形"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-10',
        question: 'Which sentence uses present perfect?',
        questionZh: '哪个句子使用了现在完成时？',
        options: ['I eat', 'I ate', 'I have eaten', 'I was eating'],
        correctAnswer: 2,
        explanation: 'Present perfect uses "have/has + past participle".',
        explanationZh: '现在完成时使用"have/has + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-11',
        question: 'Choose: "He ___ already finished."',
        questionZh: '选择："He ___ already finished."',
        options: ['has', 'had', 'have', 'having'],
        correctAnswer: 0,
        explanation: '"Has" is used with third person singular.',
        explanationZh: '"has"与第三人称单数连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-12',
        question: 'What is the past continuous of "sleep"?',
        questionZh: '"sleep"的过去进行时是什么？',
        options: ['was sleeping', 'was sleepy', 'slept', 'sleeping'],
        correctAnswer: 0,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-13',
        question: 'Which is correct? "I ___ never been to Japan."',
        questionZh: '哪个正确？"I ___ never been to Japan."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 0,
        explanation: '"I" uses "have" in present perfect.',
        explanationZh: '"I"在现在完成时中使用"have"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-14',
        question: 'Choose: "She ___ her keys yesterday."',
        questionZh: '选择："She ___ her keys yesterday."',
        options: ['loses', 'lost', 'has lost', 'was losing'],
        correctAnswer: 1,
        explanation: '"Yesterday" indicates simple past tense.',
        explanationZh: '"yesterday"表示一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-15',
        question: 'What is the present perfect continuous of "wait"?',
        questionZh: '"wait"的现在完成进行时是什么？',
        options: ['have been waiting', 'have been waited', 'has been waiting', 'have being waiting'],
        correctAnswer: 0,
        explanation: 'Present perfect continuous uses "have/has been + verb-ing".',
        explanationZh: '现在完成进行时使用"have/has been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-16',
        question: 'Which sentence uses future simple?',
        questionZh: '哪个句子使用了一般将来时？',
        options: ['I will work', 'I am working', 'I worked', 'I have worked'],
        correctAnswer: 0,
        explanation: 'Future simple uses "will + base form".',
        explanationZh: '一般将来时使用"will + 动词原形"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-17',
        question: 'Choose: "They ___ dinner at 6 PM."',
        questionZh: '选择："They ___ dinner at 6 PM."',
        options: ['have', 'had', 'were having', 'are having'],
        correctAnswer: 3,
        explanation: 'Present continuous can be used for future arrangements.',
        explanationZh: '现在进行时可以用于将来的安排。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-18',
        question: 'What is the past simple of "write"?',
        questionZh: '"write"的一般过去时是什么？',
        options: ['writed', 'wrote', 'written', 'writing'],
        correctAnswer: 1,
        explanation: '"Wrote" is the irregular past simple of "write".',
        explanationZh: '"wrote"是"write"的不规则一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-19',
        question: 'Which is correct? "He ___ here since 2010."',
        questionZh: '哪个正确？"He ___ here since 2010."',
        options: ['works', 'worked', 'has worked', 'is working'],
        correctAnswer: 2,
        explanation: 'Present perfect is used with "since".',
        explanationZh: '现在完成时与"since"连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-005-20',
        question: 'Choose: "I ___ this book three times."',
        questionZh: '选择："I ___ this book three times."',
        options: ['read', 'have read', 'am reading', 'was reading'],
        correctAnswer: 1,
        explanation: 'Present perfect is used for repeated actions.',
        explanationZh: '现在完成时用于重复的动作。',
        category: 'tenses'
      }
    ]
  },
  {
    id: 'junior-tenses-006',
    title: 'Junior Tenses Test 6',
    titleZh: '初中时态测试 6',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-006-01',
        question: 'Which tense is "She is going to travel next month"?',
        questionZh: '"She is going to travel next month"是什么时态？',
        options: ['Present continuous', 'Future with going to', 'Simple present', 'Present perfect'],
        correctAnswer: 1,
        explanation: '"Be going to" is used for future plans and intentions.',
        explanationZh: '"be going to"用于将来计划和意图。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-02',
        question: 'Choose: "I ___ to school by bus every day."',
        questionZh: '选择："I ___ to school by bus every day."',
        options: ['go', 'goes', 'going', 'went'],
        correctAnswer: 0,
        explanation: 'Simple present is used for daily routines.',
        explanationZh: '一般现在时用于日常活动。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-03',
        question: 'What is the present continuous of "play"?',
        questionZh: '"play"的现在进行时是什么？',
        options: ['playing', 'plays', 'played', 'play'],
        correctAnswer: 0,
        explanation: 'Present continuous adds -ing to the base form.',
        explanationZh: '现在进行时在动词原形后加-ing。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-04',
        question: 'Which sentence uses past continuous?',
        questionZh: '哪个句子使用了过去进行时？',
        options: ['I worked', 'I was working', 'I have worked', 'I will work'],
        correctAnswer: 1,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-05',
        question: 'Choose: "She ___ her homework before dinner."',
        questionZh: '选择："She ___ her homework before dinner."',
        options: ['finish', 'finished', 'had finished', 'was finishing'],
        correctAnswer: 1,
        explanation: 'Simple past is used for completed actions.',
        explanationZh: '一般过去时用于已完成的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-06',
        question: 'What is the future with "going to" of "eat"?',
        questionZh: '"eat"的"going to"将来时是什么？',
        options: ['is going to eats', 'is going to eat', 'is going to eating', 'is going to ate'],
        correctAnswer: 1,
        explanation: '"Be going to + base form" is used for future plans.',
        explanationZh: '"be going to + 动词原形"用于将来计划。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-07',
        question: 'Which is correct? "They ___ already left."',
        questionZh: '哪个正确？"They ___ already left."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 0,
        explanation: 'Plural subjects use "have" in present perfect.',
        explanationZh: '复数主语在现在完成时中使用"have"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-08',
        question: 'Choose: "I ___ a book when the lights went out."',
        questionZh: '选择："I ___ a book when the lights went out."',
        options: ['read', 'was reading', 'have read', 'had read'],
        correctAnswer: 1,
        explanation: 'Past continuous is used for ongoing actions.',
        explanationZh: '过去进行时用于持续的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-09',
        question: 'What is the present perfect of "teach"?',
        questionZh: '"teach"的现在完成时是什么？',
        options: ['have teached', 'have taught', 'have teaching', 'has teached'],
        correctAnswer: 1,
        explanation: '"Taught" is the past participle of "teach".',
        explanationZh: '"taught"是"teach"的过去分词。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-10',
        question: 'Which sentence uses present simple?',
        questionZh: '哪个句子使用了一般现在时？',
        options: ['She is reading', 'She reads', 'She read', 'She has read'],
        correctAnswer: 1,
        explanation: 'Present simple is used for habits and facts.',
        explanationZh: '一般现在时用于习惯和事实。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-11',
        question: 'Choose: "We ___ to Paris last summer."',
        questionZh: '选择："We ___ to Paris last summer."',
        options: ['travel', 'traveled', 'have traveled', 'are traveling'],
        correctAnswer: 1,
        explanation: 'Simple past is used with specific past time expressions.',
        explanationZh: '一般过去时与特定的过去时间表达连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-12',
        question: 'What is the past continuous of "write"?',
        questionZh: '"write"的过去进行时是什么？',
        options: ['was writing', 'was wrote', 'wrote', 'writing'],
        correctAnswer: 0,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-13',
        question: 'Which is correct? "She ___ here for two hours."',
        questionZh: '哪个正确？"She ___ here for two hours."',
        options: ['is', 'has been', 'was', 'had been'],
        correctAnswer: 1,
        explanation: 'Present perfect is used with duration expressions.',
        explanationZh: '现在完成时与持续时间表达连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-14',
        question: 'Choose: "I ___ my phone yesterday."',
        questionZh: '选择："I ___ my phone yesterday."',
        options: ['lose', 'lost', 'have lost', 'was losing'],
        correctAnswer: 1,
        explanation: '"Yesterday" indicates simple past tense.',
        explanationZh: '"yesterday"表示一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-15',
        question: 'What is the future continuous of "run"?',
        questionZh: '"run"的将来进行时是什么？',
        options: ['will running', 'will be running', 'will run', 'will ran'],
        correctAnswer: 1,
        explanation: 'Future continuous uses "will be + verb-ing".',
        explanationZh: '将来进行时使用"will be + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-16',
        question: 'Which sentence uses present perfect continuous?',
        questionZh: '哪个句子使用了现在完成进行时？',
        options: ['I have worked', 'I have been working', 'I had been working', 'I will have worked'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous emphasizes ongoing action.',
        explanationZh: '现在完成进行时强调持续的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-17',
        question: 'Choose: "They ___ never visited China."',
        questionZh: '选择："They ___ never visited China."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 0,
        explanation: 'Plural subjects use "have" in present perfect.',
        explanationZh: '复数主语在现在完成时中使用"have"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-18',
        question: 'What is the past simple of "teach"?',
        questionZh: '"teach"的一般过去时是什么？',
        options: ['teached', 'taught', 'taughted', 'teach'],
        correctAnswer: 1,
        explanation: '"Taught" is the irregular past simple of "teach".',
        explanationZh: '"taught"是"teach"的不规则一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-19',
        question: 'Which is correct? "He ___ here since last Monday."',
        questionZh: '哪个正确？"He ___ here since last Monday."',
        options: ['works', 'worked', 'has worked', 'is working'],
        correctAnswer: 2,
        explanation: 'Present perfect is used with "since".',
        explanationZh: '现在完成时与"since"连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-006-20',
        question: 'Choose: "I ___ this movie three times."',
        questionZh: '选择："I ___ this movie three times."',
        options: ['see', 'have seen', 'am seeing', 'was seeing'],
        correctAnswer: 1,
        explanation: 'Present perfect is used for repeated actions.',
        explanationZh: '现在完成时用于重复的动作。',
        category: 'tenses'
      }
    ]
  },
  {
    id: 'junior-tenses-007',
    title: 'Junior Tenses Test 7',
    titleZh: '初中时态测试 7',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-007-01',
        question: 'Which tense is "She has been working since morning"?',
        questionZh: '"She has been working since morning"是什么时态？',
        options: ['Present perfect', 'Present perfect continuous', 'Past perfect continuous', 'Future perfect'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous uses "has/have been + verb-ing".',
        explanationZh: '现在完成进行时使用"has/have been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-02',
        question: 'Choose: "I ___ to the cinema last night."',
        questionZh: '选择："I ___ to the cinema last night."',
        options: ['go', 'went', 'have gone', 'was going'],
        correctAnswer: 1,
        explanation: 'Simple past is used with specific past time expressions.',
        explanationZh: '一般过去时与特定的过去时间表达连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-03',
        question: 'What is the present continuous of "eat"?',
        questionZh: '"eat"的现在进行时是什么？',
        options: ['eating', 'eats', 'eated', 'eating'],
        correctAnswer: 0,
        explanation: 'Present continuous uses "am/is/are + verb-ing".',
        explanationZh: '现在进行时使用"am/is/are + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-04',
        question: 'Which sentence uses past simple?',
        questionZh: '哪个句子使用了一般过去时？',
        options: ['I have eaten', 'I ate', 'I was eating', 'I will eat'],
        correctAnswer: 1,
        explanation: 'Past simple uses the past form of the verb.',
        explanationZh: '一般过去时使用动词的过去式。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-05',
        question: 'Choose: "They ___ here for three years."',
        questionZh: '选择："They ___ here for three years."',
        options: ['live', 'lived', 'have lived', 'are living'],
        correctAnswer: 2,
        explanation: 'Present perfect is used for actions with duration.',
        explanationZh: '现在完成时用于有持续时间的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-06',
        question: 'What is the past perfect of "see"?',
        questionZh: '"see"的过去完成时是什么？',
        options: ['had saw', 'had seen', 'had seeing', 'had see'],
        correctAnswer: 1,
        explanation: '"Seen" is the past participle of "see".',
        explanationZh: '"seen"是"see"的过去分词。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-07',
        question: 'Which is correct? "She ___ here since yesterday."',
        questionZh: '哪个正确？"She ___ here since yesterday."',
        options: ['is', 'has been', 'was', 'had been'],
        correctAnswer: 1,
        explanation: 'Present perfect is used with "since".',
        explanationZh: '现在完成时与"since"连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-08',
        question: 'Choose: "I ___ my homework when you called."',
        questionZh: '选择："I ___ my homework when you called."',
        options: ['did', 'was doing', 'have done', 'had done'],
        correctAnswer: 1,
        explanation: 'Past continuous is used for ongoing actions.',
        explanationZh: '过去进行时用于持续的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-09',
        question: 'What is the future simple of "eat"?',
        questionZh: '"eat"的一般将来时是什么？',
        options: ['will eats', 'will eat', 'will eating', 'will ate'],
        correctAnswer: 1,
        explanation: 'Future simple uses "will + base form".',
        explanationZh: '一般将来时使用"will + 动词原形"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-10',
        question: 'Which sentence uses present perfect?',
        questionZh: '哪个句子使用了现在完成时？',
        options: ['I eat', 'I ate', 'I have eaten', 'I was eating'],
        correctAnswer: 2,
        explanation: 'Present perfect uses "have/has + past participle".',
        explanationZh: '现在完成时使用"have/has + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-11',
        question: 'Choose: "He ___ already finished."',
        questionZh: '选择："He ___ already finished."',
        options: ['has', 'had', 'have', 'having'],
        correctAnswer: 0,
        explanation: '"Has" is used with third person singular.',
        explanationZh: '"has"与第三人称单数连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-12',
        question: 'What is the past continuous of "sleep"?',
        questionZh: '"sleep"的过去进行时是什么？',
        options: ['was sleeping', 'was sleepy', 'slept', 'sleeping'],
        correctAnswer: 0,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-13',
        question: 'Which is correct? "I ___ never been to Japan."',
        questionZh: '哪个正确？"I ___ never been to Japan."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 0,
        explanation: '"I" uses "have" in present perfect.',
        explanationZh: '"I"在现在完成时中使用"have"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-14',
        question: 'Choose: "She ___ her keys yesterday."',
        questionZh: '选择："She ___ her keys yesterday."',
        options: ['loses', 'lost', 'has lost', 'was losing'],
        correctAnswer: 1,
        explanation: '"Yesterday" indicates simple past tense.',
        explanationZh: '"yesterday"表示一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-15',
        question: 'What is the present perfect continuous of "wait"?',
        questionZh: '"wait"的现在完成进行时是什么？',
        options: ['have been waiting', 'have been waited', 'has been waiting', 'have being waiting'],
        correctAnswer: 0,
        explanation: 'Present perfect continuous uses "have/has been + verb-ing".',
        explanationZh: '现在完成进行时使用"have/has been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-16',
        question: 'Which sentence uses future simple?',
        questionZh: '哪个句子使用了一般将来时？',
        options: ['I will work', 'I am working', 'I worked', 'I have worked'],
        correctAnswer: 0,
        explanation: 'Future simple uses "will + base form".',
        explanationZh: '一般将来时使用"will + 动词原形"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-17',
        question: 'Choose: "They ___ dinner at 6 PM."',
        questionZh: '选择："They ___ dinner at 6 PM."',
        options: ['have', 'had', 'were having', 'are having'],
        correctAnswer: 3,
        explanation: 'Present continuous can be used for future arrangements.',
        explanationZh: '现在进行时可以用于将来的安排。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-18',
        question: 'What is the past simple of "write"?',
        questionZh: '"write"的一般过去时是什么？',
        options: ['writed', 'wrote', 'written', 'writing'],
        correctAnswer: 1,
        explanation: '"Wrote" is the irregular past simple of "write".',
        explanationZh: '"wrote"是"write"的不规则一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-19',
        question: 'Which is correct? "He ___ here since 2010."',
        questionZh: '哪个正确？"He ___ here since 2010."',
        options: ['works', 'worked', 'has worked', 'is working'],
        correctAnswer: 2,
        explanation: 'Present perfect is used with "since".',
        explanationZh: '现在完成时与"since"连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-007-20',
        question: 'Choose: "I ___ this book three times."',
        questionZh: '选择："I ___ this book three times."',
        options: ['read', 'have read', 'am reading', 'was reading'],
        correctAnswer: 1,
        explanation: 'Present perfect is used for repeated actions.',
        explanationZh: '现在完成时用于重复的动作。',
        category: 'tenses'
      }
    ]
  },
  {
    id: 'junior-tenses-008',
    title: 'Junior Tenses Test 8',
    titleZh: '初中时态测试 8',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-008-01',
        question: 'Which tense is "She will have finished by tomorrow"?',
        questionZh: '"She will have finished by tomorrow"是什么时态？',
        options: ['Present perfect', 'Past perfect', 'Future perfect', 'Future simple'],
        correctAnswer: 2,
        explanation: 'Future perfect uses "will have + past participle".',
        explanationZh: '将来完成时使用"will have + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-02',
        question: 'Choose: "I ___ my homework before the teacher arrived."',
        questionZh: '选择："I ___ my homework before the teacher arrived."',
        options: ['finished', 'had finished', 'have finished', 'was finishing'],
        correctAnswer: 1,
        explanation: 'Past perfect is used for actions completed before another past action.',
        explanationZh: '过去完成时用于在另一个过去动作之前完成的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-03',
        question: 'What is the present perfect continuous of "work"?',
        questionZh: '"work"的现在完成进行时是什么？',
        options: ['has been working', 'has working', 'had working', 'having working'],
        correctAnswer: 0,
        explanation: 'Present perfect continuous uses "have/has been + verb-ing".',
        explanationZh: '现在完成进行时使用"have/has been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-04',
        question: 'Which sentence uses past perfect continuous?',
        questionZh: '哪个句子使用了过去完成进行时？',
        options: ['I had been waiting', 'I was waiting', 'I have been waiting', 'I will have been waiting'],
        correctAnswer: 0,
        explanation: 'Past perfect continuous uses "had been + verb-ing".',
        explanationZh: '过去完成进行时使用"had been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-05',
        question: 'Choose: "She ___ here since last Monday."',
        questionZh: '选择："She ___ here since last Monday."',
        options: ['is', 'has been', 'was', 'had been'],
        correctAnswer: 1,
        explanation: 'Present perfect is used with "since" to show duration.',
        explanationZh: '现在完成时与"since"连用表示持续时间。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-06',
        question: 'What is the past continuous of "swim"?',
        questionZh: '"swim"的过去进行时是什么？',
        options: ['was swimming', 'was swiming', 'swam', 'swimming'],
        correctAnswer: 0,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-07',
        question: 'Which is correct? "He ___ his key yesterday."',
        questionZh: '哪个正确？"He ___ his key yesterday."',
        options: ['loses', 'lost', 'has lost', 'was losing'],
        correctAnswer: 1,
        explanation: 'Simple past is used for completed past actions.',
        explanationZh: '一般过去时用于已完成的过去动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-08',
        question: 'Choose: "We ___ dinner when the phone rang."',
        questionZh: '选择："We ___ dinner when the phone rang."',
        options: ['have', 'had', 'were having', 'are having'],
        correctAnswer: 2,
        explanation: 'Past continuous is used for ongoing actions interrupted by another.',
        explanationZh: '过去进行时用于被另一个动作中断的持续动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-09',
        question: 'What is the future continuous of "sleep"?',
        questionZh: '"sleep"的将来进行时是什么？',
        options: ['will sleeping', 'will be sleeping', 'will sleep', 'will slept'],
        correctAnswer: 1,
        explanation: 'Future continuous uses "will be + verb-ing".',
        explanationZh: '将来进行时使用"will be + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-10',
        question: 'Which sentence is in present perfect continuous?',
        questionZh: '哪个句子是现在完成进行时？',
        options: ['I have worked', 'I have been working', 'I had been working', 'I will have been working'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous uses "have/has been + verb-ing".',
        explanationZh: '现在完成进行时使用"have/has been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-11',
        question: 'Choose: "She ___ already eaten when I called."',
        questionZh: '选择："She ___ already eaten when I called."',
        options: ['has', 'had', 'have', 'having'],
        correctAnswer: 1,
        explanation: 'Past perfect uses "had + past participle".',
        explanationZh: '过去完成时使用"had + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-12',
        question: 'What is the present simple of "have"?',
        questionZh: '"have"的一般现在时是什么？',
        options: ['has', 'having', 'had', 'haves'],
        correctAnswer: 0,
        explanation: 'Third person singular present simple of "have" is "has".',
        explanationZh: '"have"的第三人称单数一般现在时是"has"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-13',
        question: 'Which is correct? "They ___ here for three years."',
        questionZh: '哪个正确？"They ___ here for three years."',
        options: ['live', 'lived', 'have lived', 'are living'],
        correctAnswer: 2,
        explanation: 'Present perfect is used with duration expressions.',
        explanationZh: '现在完成时与持续时间表达连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-14',
        question: 'Choose: "I ___ my car before I moved."',
        questionZh: '选择："I ___ my car before I moved."',
        options: ['sell', 'sold', 'had sold', 'was selling'],
        correctAnswer: 2,
        explanation: 'Past perfect is used for actions completed before another past action.',
        explanationZh: '过去完成时用于在另一个过去动作之前完成的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-15',
        question: 'What is the past simple of "teach"?',
        questionZh: '"teach"的一般过去时是什么？',
        options: ['teached', 'taught', 'taughted', 'teach'],
        correctAnswer: 1,
        explanation: '"Taught" is the irregular past simple of "teach".',
        explanationZh: '"taught"是"teach"的不规则一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-16',
        question: 'Which sentence uses future perfect continuous?',
        questionZh: '哪个句子使用了将来完成进行时？',
        options: ['I will work', 'I will be working', 'I will have been working', 'I have been working'],
        correctAnswer: 2,
        explanation: 'Future perfect continuous uses "will have been + verb-ing".',
        explanationZh: '将来完成进行时使用"will have been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-17',
        question: 'Choose: "She ___ TV when I arrived."',
        questionZh: '选择："She ___ TV when I arrived."',
        options: ['watched', 'was watching', 'has watched', 'watches'],
        correctAnswer: 1,
        explanation: 'Past continuous is used for ongoing actions at a specific time.',
        explanationZh: '过去进行时用于特定时间正在进行的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-18',
        question: 'What is the present perfect of "see"?',
        questionZh: '"see"的现在完成时是什么？',
        options: ['have saw', 'have seen', 'have seeing', 'has saw'],
        correctAnswer: 1,
        explanation: '"Seen" is the past participle of "see".',
        explanationZh: '"seen"是"see"的过去分词。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-19',
        question: 'Which is correct? "He ___ to school when he was young."',
        questionZh: '哪个正确？"He ___ to school when he was young."',
        options: ['goes', 'went', 'has gone', 'was going'],
        correctAnswer: 1,
        explanation: 'Simple past is used for past habits.',
        explanationZh: '一般过去时用于过去的习惯。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-008-20',
        question: 'Choose: "I ___ this book three times."',
        questionZh: '选择："I ___ this book three times."',
        options: ['read', 'have read', 'am reading', 'was reading'],
        correctAnswer: 1,
        explanation: 'Present perfect is used for repeated actions.',
        explanationZh: '现在完成时用于重复的动作。',
        category: 'tenses'
      }
    ]
  },
  {
    id: 'junior-tenses-009',
    title: 'Junior Tenses Test 9',
    titleZh: '初中时态测试 9',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-009-01',
        question: 'Which tense is "I had been waiting for an hour"?',
        questionZh: '"I had been waiting for an hour"是什么时态？',
        options: ['Present perfect continuous', 'Past perfect continuous', 'Future perfect continuous', 'Past continuous'],
        correctAnswer: 1,
        explanation: 'Past perfect continuous uses "had been + verb-ing".',
        explanationZh: '过去完成进行时使用"had been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-02',
        question: 'Choose: "She ___ to Japan twice."',
        questionZh: '选择："She ___ to Japan twice."',
        options: ['went', 'has been', 'goes', 'was going'],
        correctAnswer: 1,
        explanation: 'Present perfect is used for life experiences.',
        explanationZh: '现在完成时用于人生经历。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-03',
        question: 'What is the past perfect continuous of "rain"?',
        questionZh: '"rain"的过去完成进行时是什么？',
        options: ['had been raining', 'has been raining', 'was raining', 'have been raining'],
        correctAnswer: 0,
        explanation: 'Past perfect continuous uses "had been + verb-ing".',
        explanationZh: '过去完成进行时使用"had been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-04',
        question: 'Which sentence uses present simple?',
        questionZh: '哪个句子使用了一般现在时？',
        options: ['She is reading', 'She reads books', 'She read', 'She has read'],
        correctAnswer: 1,
        explanation: 'Present simple is used for facts and habits.',
        explanationZh: '一般现在时用于事实和习惯。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-05',
        question: 'Choose: "We ___ dinner at 7 PM tonight."',
        questionZh: '选择："We ___ dinner at 7 PM tonight."',
        options: ['have', 'will have', 'are having', 'had'],
        correctAnswer: 2,
        explanation: 'Present continuous can be used for future arrangements.',
        explanationZh: '现在进行时可以用于将来的安排。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-06',
        question: 'What is the future perfect of "arrive"?',
        questionZh: '"arrive"的将来完成时是什么？',
        options: ['will arrive', 'will have arrived', 'will be arriving', 'has arrived'],
        correctAnswer: 1,
        explanation: 'Future perfect uses "will have + past participle".',
        explanationZh: '将来完成时使用"will have + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-07',
        question: 'Which is correct? "He ___ his homework yet."',
        questionZh: '哪个正确？"He ___ his homework yet."',
        options: ['doesn\'t finish', 'didn\'t finish', 'hasn\'t finished', 'wasn\'t finishing'],
        correctAnswer: 2,
        explanation: '"Yet" is used with present perfect in negative sentences.',
        explanationZh: '"yet"在否定句中与现在完成时连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-08',
        question: 'Choose: "I ___ my keys yesterday."',
        questionZh: '选择："I ___ my keys yesterday."',
        options: ['lose', 'lost', 'have lost', 'was losing'],
        correctAnswer: 1,
        explanation: '"Yesterday" indicates simple past tense.',
        explanationZh: '"yesterday"表示一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-09',
        question: 'What is the present continuous of "swim"?',
        questionZh: '"swim"的现在进行时是什么？',
        options: ['swimming', 'swiming', 'swims', 'swam'],
        correctAnswer: 0,
        explanation: 'The present continuous adds -ing to the base form.',
        explanationZh: '现在进行时在动词原形后加-ing。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-10',
        question: 'Which sentence is in past continuous?',
        questionZh: '哪个句子是过去进行时？',
        options: ['I worked', 'I was working', 'I have worked', 'I will work'],
        correctAnswer: 1,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-11',
        question: 'Choose: "She ___ already left."',
        questionZh: '选择："She ___ already left."',
        options: ['has', 'had', 'have', 'having'],
        correctAnswer: 0,
        explanation: '"Has" is used with third person singular in present perfect.',
        explanationZh: '"has"在现在完成时中与第三人称单数连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-12',
        question: 'What is the past simple of "take"?',
        questionZh: '"take"的一般过去时是什么？',
        options: ['taked', 'took', 'taken', 'taking'],
        correctAnswer: 1,
        explanation: '"Took" is the irregular past simple of "take".',
        explanationZh: '"took"是"take"的不规则一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-13',
        question: 'Which is correct? "They ___ here since 2005."',
        questionZh: '哪个正确？"They ___ here since 2005."',
        options: ['live', 'lived', 'have lived', 'are living'],
        correctAnswer: 2,
        explanation: 'Present perfect is used with "since" for ongoing situations.',
        explanationZh: '现在完成时与"since"连用表示持续的情况。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-14',
        question: 'Choose: "I ___ my phone while I was walking."',
        questionZh: '选择："I ___ my phone while I was walking."',
        options: ['dropped', 'was dropping', 'have dropped', 'drop'],
        correctAnswer: 0,
        explanation: 'Simple past is used for sudden completed actions.',
        explanationZh: '一般过去时用于突然完成的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-15',
        question: 'What is the future continuous of "travel"?',
        questionZh: '"travel"的将来进行时是什么？',
        options: ['will traveling', 'will be traveling', 'will travel', 'will traveled'],
        correctAnswer: 1,
        explanation: 'Future continuous uses "will be + verb-ing".',
        explanationZh: '将来进行时使用"will be + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-16',
        question: 'Which sentence uses present perfect continuous?',
        questionZh: '哪个句子使用了现在完成进行时？',
        options: ['I have studied', 'I have been studying', 'I had been studying', 'I will have studied'],
        correctAnswer: 1,
        explanation: 'Present perfect continuous emphasizes ongoing action.',
        explanationZh: '现在完成进行时强调持续的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-17',
        question: 'Choose: "She ___ never been to Europe."',
        questionZh: '选择："She ___ never been to Europe."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 1,
        explanation: '"Has" is used with third person singular.',
        explanationZh: '"has"与第三人称单数连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-18',
        question: 'What is the present perfect of "buy"?',
        questionZh: '"buy"的现在完成时是什么？',
        options: ['have buyed', 'have bought', 'have buying', 'has buyed'],
        correctAnswer: 1,
        explanation: '"Bought" is the past participle of "buy".',
        explanationZh: '"bought"是"buy"的过去分词。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-19',
        question: 'Which is correct? "He ___ here for two hours."',
        questionZh: '哪个正确？"He ___ here for two hours."',
        options: ['is', 'has been', 'was', 'had been'],
        correctAnswer: 1,
        explanation: 'Present perfect is used with duration expressions.',
        explanationZh: '现在完成时与持续时间表达连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-009-20',
        question: 'Choose: "I ___ my work before the deadline."',
        questionZh: '选择："I ___ my work before the deadline."',
        options: ['finish', 'finished', 'had finished', 'was finishing'],
        correctAnswer: 1,
        explanation: 'Simple past is used for completed actions.',
        explanationZh: '一般过去时用于已完成的动作。',
        category: 'tenses'
      }
    ]
  },
  {
    id: 'junior-tenses-010',
    title: 'Junior Tenses Test 10',
    titleZh: '初中时态测试 10',
    level: 'junior',
    category: 'grammar',
    duration: 30,
    totalQuestions: 20,
    difficulty: 2,
    questions: [
      {
        id: 'junior-tenses-010-01',
        question: 'Which tense is "She will have been studying for five hours"?',
        questionZh: '"She will have been studying for five hours"是什么时态？',
        options: ['Future perfect', 'Future perfect continuous', 'Present perfect continuous', 'Past perfect continuous'],
        correctAnswer: 1,
        explanation: 'Future perfect continuous uses "will have been + verb-ing".',
        explanationZh: '将来完成进行时使用"will have been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-02',
        question: 'Choose: "I ___ to the cinema last night."',
        questionZh: '选择："I ___ to the cinema last night."',
        options: ['go', 'went', 'have gone', 'was going'],
        correctAnswer: 1,
        explanation: 'Simple past is used with specific past time expressions.',
        explanationZh: '一般过去时与特定的过去时间表达连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-03',
        question: 'What is the present continuous of "drive"?',
        questionZh: '"drive"的现在进行时是什么？',
        options: ['driving', 'driving', 'drived', 'drives'],
        correctAnswer: 0,
        explanation: 'Present continuous uses "am/is/are + verb-ing".',
        explanationZh: '现在进行时使用"am/is/are + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-04',
        question: 'Which sentence uses past simple?',
        questionZh: '哪个句子使用了一般过去时？',
        options: ['I have eaten', 'I ate', 'I was eating', 'I will eat'],
        correctAnswer: 1,
        explanation: 'Past simple uses the past form of the verb.',
        explanationZh: '一般过去时使用动词的过去式。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-05',
        question: 'Choose: "They ___ here for three years."',
        questionZh: '选择："They ___ here for three years."',
        options: ['live', 'lived', 'have lived', 'are living'],
        correctAnswer: 2,
        explanation: 'Present perfect is used for actions with duration.',
        explanationZh: '现在完成时用于有持续时间的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-06',
        question: 'What is the past perfect of "see"?',
        questionZh: '"see"的过去完成时是什么？',
        options: ['had saw', 'had seen', 'had seeing', 'had see'],
        correctAnswer: 1,
        explanation: '"Seen" is the past participle of "see".',
        explanationZh: '"seen"是"see"的过去分词。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-07',
        question: 'Which is correct? "She ___ here since yesterday."',
        questionZh: '哪个正确？"She ___ here since yesterday."',
        options: ['is', 'has been', 'was', 'had been'],
        correctAnswer: 1,
        explanation: 'Present perfect is used with "since".',
        explanationZh: '现在完成时与"since"连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-08',
        question: 'Choose: "I ___ my homework when you called."',
        questionZh: '选择："I ___ my homework when you called."',
        options: ['did', 'was doing', 'have done', 'had done'],
        correctAnswer: 1,
        explanation: 'Past continuous is used for ongoing actions.',
        explanationZh: '过去进行时用于持续的动作。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-09',
        question: 'What is the future simple of "eat"?',
        questionZh: '"eat"的一般将来时是什么？',
        options: ['will eats', 'will eat', 'will eating', 'will ate'],
        correctAnswer: 1,
        explanation: 'Future simple uses "will + base form".',
        explanationZh: '一般将来时使用"will + 动词原形"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-10',
        question: 'Which sentence uses present perfect?',
        questionZh: '哪个句子使用了现在完成时？',
        options: ['I eat', 'I ate', 'I have eaten', 'I was eating'],
        correctAnswer: 2,
        explanation: 'Present perfect uses "have/has + past participle".',
        explanationZh: '现在完成时使用"have/has + 过去分词"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-11',
        question: 'Choose: "He ___ already finished."',
        questionZh: '选择："He ___ already finished."',
        options: ['has', 'had', 'have', 'having'],
        correctAnswer: 0,
        explanation: '"Has" is used with third person singular.',
        explanationZh: '"has"与第三人称单数连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-12',
        question: 'What is the past continuous of "sleep"?',
        questionZh: '"sleep"的过去进行时是什么？',
        options: ['was sleeping', 'was sleepy', 'slept', 'sleeping'],
        correctAnswer: 0,
        explanation: 'Past continuous uses "was/were + verb-ing".',
        explanationZh: '过去进行时使用"was/were + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-13',
        question: 'Which is correct? "I ___ never been to Japan."',
        questionZh: '哪个正确？"I ___ never been to Japan."',
        options: ['have', 'has', 'had', 'having'],
        correctAnswer: 0,
        explanation: '"I" uses "have" in present perfect.',
        explanationZh: '"I"在现在完成时中使用"have"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-14',
        question: 'Choose: "She ___ her keys yesterday."',
        questionZh: '选择："She ___ her keys yesterday."',
        options: ['loses', 'lost', 'has lost', 'was losing'],
        correctAnswer: 1,
        explanation: '"Yesterday" indicates simple past tense.',
        explanationZh: '"yesterday"表示一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-15',
        question: 'What is the present perfect continuous of "wait"?',
        questionZh: '"wait"的现在完成进行时是什么？',
        options: ['have been waiting', 'have been waited', 'has been waiting', 'have being waiting'],
        correctAnswer: 0,
        explanation: 'Present perfect continuous uses "have/has been + verb-ing".',
        explanationZh: '现在完成进行时使用"have/has been + 动词-ing"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-16',
        question: 'Which sentence uses future simple?',
        questionZh: '哪个句子使用了一般将来时？',
        options: ['I will work', 'I am working', 'I worked', 'I have worked'],
        correctAnswer: 0,
        explanation: 'Future simple uses "will + base form".',
        explanationZh: '一般将来时使用"will + 动词原形"。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-17',
        question: 'Choose: "They ___ dinner at 6 PM."',
        questionZh: '选择："They ___ dinner at 6 PM."',
        options: ['have', 'had', 'were having', 'are having'],
        correctAnswer: 3,
        explanation: 'Present continuous can be used for future arrangements.',
        explanationZh: '现在进行时可以用于将来的安排。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-18',
        question: 'What is the past simple of "write"?',
        questionZh: '"write"的一般过去时是什么？',
        options: ['writed', 'wrote', 'written', 'writing'],
        correctAnswer: 1,
        explanation: '"Wrote" is the irregular past simple of "write".',
        explanationZh: '"wrote"是"write"的不规则一般过去时。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-19',
        question: 'Which is correct? "He ___ here since 2010."',
        questionZh: '哪个正确？"He ___ here since 2010."',
        options: ['works', 'worked', 'has worked', 'is working'],
        correctAnswer: 2,
        explanation: 'Present perfect is used with "since".',
        explanationZh: '现在完成时与"since"连用。',
        category: 'tenses'
      },
      {
        id: 'junior-tenses-010-20',
        question: 'Choose: "I ___ this book three times."',
        questionZh: '选择："I ___ this book three times."',
        options: ['read', 'have read', 'am reading', 'was reading'],
        correctAnswer: 1,
        explanation: 'Present perfect is used for repeated actions.',
        explanationZh: '现在完成时用于重复的动作。',
        category: 'tenses'
      }
    ]
  }
];