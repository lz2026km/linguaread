// Content workstream v7.1.40 CONTENT BALANCE: 120 authentic A2/B1 grammar
// lessons that fill the lower-band gap. Each lesson is authored around a real
// rule with a usage note and four bilingual examples; the builder supplies a
// lesson-specific teaching note and five answer-keyed exercises.
import type { GrammarItem } from '../../types';
import type { GrammarExercise } from '../grammarQualityFix';

export interface MegaGrammarItem6 extends Omit<GrammarItem, 'level'> {
  level: GrammarItem['level'];
  cefr: string;
  exercises: GrammarExercise[];
}

export const megaGrammar6: MegaGrammarItem6[] = [
  {
    "id": "mg6-001",
    "title": "Present simple with frequency adverbs",
    "titleZh": "一般现在时与频率副词",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Frequency adverbs such as always, usually, often and never describe how often an event happens. They go before the main verb but after be: She always walks to work, but she is never late. Use present simple for routines and repeated actions. With he, she or it the verb takes an -s or -es ending. This pattern is common in everyday English and in simple written work. Four short examples show the pattern at work. I always brush my teeth before bed. He usually takes the bus to school. They are often tired after practice. She never drinks coffee. Each example uses familiar vocabulary so that the grammar is easy to see. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example.",
    "contentZh": "一般现在时与频率副词。Use present simple for routines and repeated actions. With he, she or it the verb takes an -s or -es ending.\n\n例句：我睡前总是刷牙。 他通常坐公交上学。 他们训练后常很累。 她从不喝咖啡。",
    "examples": [
      "I always brush my teeth before bed.（我睡前总是刷牙。）",
      "He usually takes the bus to school.（他通常坐公交上学。）",
      "They are often tired after practice.（他们训练后常很累。）",
      "She never drinks coffee.（她从不喝咖啡。）"
    ],
    "exercises": [
      {
        "id": "mg6-001-ex1",
        "prompt": "Translate this sentence into Chinese: \"I always brush my teeth before bed.\"",
        "answer": "我睡前总是刷牙。",
        "promptZh": "把这句话翻译成中文：“I always brush my teeth before bed.”",
        "answerZh": "参考译文：我睡前总是刷牙。"
      },
      {
        "id": "mg6-001-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我睡前总是刷牙。\"",
        "answer": "I always brush my teeth before bed.",
        "promptZh": "把这个中文句子翻译成英文：“我睡前总是刷牙。”",
        "answerZh": "参考译文：I always brush my teeth before bed."
      },
      {
        "id": "mg6-001-ex3",
        "prompt": "Which rule does the example \"They are often tired after practice.\" illustrate? Answer with the key grammatical point.",
        "answer": "Frequency adverbs such as always, usually, often and never describe how often an event happens. They go before the main verb but after be: She always walks to work, but she is never late.",
        "promptZh": "例句“They are often tired after practice.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Frequency adverbs such as always, usually, often and never describe how often an event happens. They go before the main verb but after be: She always walks to work, but she is never late."
      },
      {
        "id": "mg6-001-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She never drinks coffee.\".",
        "answer": "Use present simple for routines and repeated actions. With he, she or it the verb takes an -s or -es ending.",
        "promptZh": "用一句话说明例句“She never drinks coffee.”适用什么用法提示。",
        "answerZh": "参考答案：Use present simple for routines and repeated actions. With he, she or it the verb takes an -s or -es ending."
      },
      {
        "id": "mg6-001-ex5",
        "prompt": "Write one original sentence using Present simple with frequency adverbs.",
        "answer": "A model answer is: He usually takes the bus to school.",
        "promptZh": "用“Present simple with frequency adverbs”写一个自己的英语句子。",
        "answerZh": "示范答案：He usually takes the bus to school.（他通常坐公交上学。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-002",
    "title": "Present continuous for now",
    "titleZh": "现在进行时描述当下",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Present continuous describes an action happening at the moment of speaking. It is formed with am, is or are plus the -ing form: I am reading now. Use it for temporary situations and actions in progress, not for permanent facts. State verbs such as know and love rarely take this form. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. She is cooking dinner in the kitchen. We are watching a film at the moment. The baby is sleeping upstairs. I am wearing a blue jacket today. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "现在进行时描述当下。Use it for temporary situations and actions in progress, not for permanent facts. State verbs such as know and love rarely take this form.\n\n例句：她正在厨房做饭。 我们此刻正在看电影。 婴儿正在楼上睡觉。 我今天穿着蓝色夹克。",
    "examples": [
      "She is cooking dinner in the kitchen.（她正在厨房做饭。）",
      "We are watching a film at the moment.（我们此刻正在看电影。）",
      "The baby is sleeping upstairs.（婴儿正在楼上睡觉。）",
      "I am wearing a blue jacket today.（我今天穿着蓝色夹克。）"
    ],
    "exercises": [
      {
        "id": "mg6-002-ex1",
        "prompt": "Translate this sentence into Chinese: \"She is cooking dinner in the kitchen.\"",
        "answer": "她正在厨房做饭。",
        "promptZh": "把这句话翻译成中文：“She is cooking dinner in the kitchen.”",
        "answerZh": "参考译文：她正在厨房做饭。"
      },
      {
        "id": "mg6-002-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她正在厨房做饭。\"",
        "answer": "She is cooking dinner in the kitchen.",
        "promptZh": "把这个中文句子翻译成英文：“她正在厨房做饭。”",
        "answerZh": "参考译文：She is cooking dinner in the kitchen."
      },
      {
        "id": "mg6-002-ex3",
        "prompt": "Which rule does the example \"The baby is sleeping upstairs.\" illustrate? Answer with the key grammatical point.",
        "answer": "Present continuous describes an action happening at the moment of speaking. It is formed with am, is or are plus the -ing form: I am reading now.",
        "promptZh": "例句“The baby is sleeping upstairs.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Present continuous describes an action happening at the moment of speaking. It is formed with am, is or are plus the -ing form: I am reading now."
      },
      {
        "id": "mg6-002-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I am wearing a blue jacket today.\".",
        "answer": "Use it for temporary situations and actions in progress, not for permanent facts. State verbs such as know and love rarely take this form.",
        "promptZh": "用一句话说明例句“I am wearing a blue jacket today.”适用什么用法提示。",
        "answerZh": "参考答案：Use it for temporary situations and actions in progress, not for permanent facts. State verbs such as know and love rarely take this form."
      },
      {
        "id": "mg6-002-ex5",
        "prompt": "Write one original sentence using Present continuous for now.",
        "answer": "A model answer is: We are watching a film at the moment.",
        "promptZh": "用“Present continuous for now”写一个自己的英语句子。",
        "answerZh": "示范答案：We are watching a film at the moment.（我们此刻正在看电影。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-003",
    "title": "Present simple versus present continuous",
    "titleZh": "一般现在时与现在进行时",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Present simple describes habits and facts, while present continuous describes actions happening now or around now: I work in a bank, but I am helping my brother today. Stative verbs such as like, know and own normally take present simple, even when the meaning refers to now. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. He lives in Leeds but is staying in London this week. I usually walk, but today I am taking a taxi. She works at a hospital. They are painting the house at present. Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "一般现在时与现在进行时。Stative verbs such as like, know and own normally take present simple, even when the meaning refers to now.\n\n例句：他住利兹，但这周待在伦敦。 我通常走路，但今天打车。 她在医院工作。 他们此刻在粉刷房子。",
    "examples": [
      "He lives in Leeds but is staying in London this week.（他住利兹，但这周待在伦敦。）",
      "I usually walk, but today I am taking a taxi.（我通常走路，但今天打车。）",
      "She works at a hospital.（她在医院工作。）",
      "They are painting the house at present.（他们此刻在粉刷房子。）"
    ],
    "exercises": [
      {
        "id": "mg6-003-ex1",
        "prompt": "Translate this sentence into Chinese: \"He lives in Leeds but is staying in London this week.\"",
        "answer": "他住利兹，但这周待在伦敦。",
        "promptZh": "把这句话翻译成中文：“He lives in Leeds but is staying in London this week.”",
        "answerZh": "参考译文：他住利兹，但这周待在伦敦。"
      },
      {
        "id": "mg6-003-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他住利兹，但这周待在伦敦。\"",
        "answer": "He lives in Leeds but is staying in London this week.",
        "promptZh": "把这个中文句子翻译成英文：“他住利兹，但这周待在伦敦。”",
        "answerZh": "参考译文：He lives in Leeds but is staying in London this week."
      },
      {
        "id": "mg6-003-ex3",
        "prompt": "Which rule does the example \"She works at a hospital.\" illustrate? Answer with the key grammatical point.",
        "answer": "Present simple describes habits and facts, while present continuous describes actions happening now or around now: I work in a bank, but I am helping my brother today.",
        "promptZh": "例句“She works at a hospital.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Present simple describes habits and facts, while present continuous describes actions happening now or around now: I work in a bank, but I am helping my brother today."
      },
      {
        "id": "mg6-003-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They are painting the house at present.\".",
        "answer": "Stative verbs such as like, know and own normally take present simple, even when the meaning refers to now.",
        "promptZh": "用一句话说明例句“They are painting the house at present.”适用什么用法提示。",
        "answerZh": "参考答案：Stative verbs such as like, know and own normally take present simple, even when the meaning refers to now."
      },
      {
        "id": "mg6-003-ex5",
        "prompt": "Write one original sentence using Present simple versus present continuous.",
        "answer": "A model answer is: I usually walk, but today I am taking a taxi.",
        "promptZh": "用“Present simple versus present continuous”写一个自己的英语句子。",
        "answerZh": "示范答案：I usually walk, but today I am taking a taxi.（我通常走路，但今天打车。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-004",
    "title": "Past simple regular verbs",
    "titleZh": "一般过去时规则动词",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Regular verbs form the past simple by adding -ed to the base form: walked, played, started. The past simple describes a finished action at a definite past time. Spelling changes include doubling a final consonant, as in stopped, and changing y to i, as in studied. The -ed ending has three pronunciations, but the spelling is the same. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. I visited my grandmother last Sunday. They played football in the park. She studied French at school. We stopped at a small café. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "一般过去时规则动词。Spelling changes include doubling a final consonant, as in stopped, and changing y to i, as in studied. The -ed ending has three pronunciations, but the spelling is the same.\n\n例句：上周日我去看望了祖母。 他们在公园踢了足球。 她在学校学过法语。 我们在一家小咖啡馆停了下来。",
    "examples": [
      "I visited my grandmother last Sunday.（上周日我去看望了祖母。）",
      "They played football in the park.（他们在公园踢了足球。）",
      "She studied French at school.（她在学校学过法语。）",
      "We stopped at a small café.（我们在一家小咖啡馆停了下来。）"
    ],
    "exercises": [
      {
        "id": "mg6-004-ex1",
        "prompt": "Translate this sentence into Chinese: \"I visited my grandmother last Sunday.\"",
        "answer": "上周日我去看望了祖母。",
        "promptZh": "把这句话翻译成中文：“I visited my grandmother last Sunday.”",
        "answerZh": "参考译文：上周日我去看望了祖母。"
      },
      {
        "id": "mg6-004-ex2",
        "prompt": "Translate this Chinese sentence into English: \"上周日我去看望了祖母。\"",
        "answer": "I visited my grandmother last Sunday.",
        "promptZh": "把这个中文句子翻译成英文：“上周日我去看望了祖母。”",
        "answerZh": "参考译文：I visited my grandmother last Sunday."
      },
      {
        "id": "mg6-004-ex3",
        "prompt": "Which rule does the example \"She studied French at school.\" illustrate? Answer with the key grammatical point.",
        "answer": "Regular verbs form the past simple by adding -ed to the base form: walked, played, started. The past simple describes a finished action at a definite past time.",
        "promptZh": "例句“She studied French at school.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Regular verbs form the past simple by adding -ed to the base form: walked, played, started. The past simple describes a finished action at a definite past time."
      },
      {
        "id": "mg6-004-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We stopped at a small café.\".",
        "answer": "Spelling changes include doubling a final consonant, as in stopped, and changing y to i, as in studied. The -ed ending has three pronunciations, but the spelling is the same.",
        "promptZh": "用一句话说明例句“We stopped at a small café.”适用什么用法提示。",
        "answerZh": "参考答案：Spelling changes include doubling a final consonant, as in stopped, and changing y to i, as in studied. The -ed ending has three pronunciations, but the spelling is the same."
      },
      {
        "id": "mg6-004-ex5",
        "prompt": "Write one original sentence using Past simple regular verbs.",
        "answer": "A model answer is: They played football in the park.",
        "promptZh": "用“Past simple regular verbs”写一个自己的英语句子。",
        "answerZh": "示范答案：They played football in the park.（他们在公园踢了足球。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-005",
    "title": "Past simple irregular verbs",
    "titleZh": "一般过去时不规则动词",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Many common verbs form the past simple in irregular ways: go became went, see became saw and take became took. These forms must be learned individually. Irregular verbs do not take -ed. The same past form is used for all subjects, with no -s for he, she or it. Practise the form in a short answer before using it in a longer text. Four short examples show the pattern at work. I went to the museum yesterday. She saw a famous painting there. He took a photo of the bridge. We bought some bread at the market. Each example uses familiar vocabulary so that the grammar is easy to see. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully.",
    "contentZh": "一般过去时不规则动词。Irregular verbs do not take -ed. The same past form is used for all subjects, with no -s for he, she or it.\n\n例句：我昨天去了博物馆。 她在那里看到了一幅名画。 他拍了桥的照片。 我们在市场买了面包。",
    "examples": [
      "I went to the museum yesterday.（我昨天去了博物馆。）",
      "She saw a famous painting there.（她在那里看到了一幅名画。）",
      "He took a photo of the bridge.（他拍了桥的照片。）",
      "We bought some bread at the market.（我们在市场买了面包。）"
    ],
    "exercises": [
      {
        "id": "mg6-005-ex1",
        "prompt": "Translate this sentence into Chinese: \"I went to the museum yesterday.\"",
        "answer": "我昨天去了博物馆。",
        "promptZh": "把这句话翻译成中文：“I went to the museum yesterday.”",
        "answerZh": "参考译文：我昨天去了博物馆。"
      },
      {
        "id": "mg6-005-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我昨天去了博物馆。\"",
        "answer": "I went to the museum yesterday.",
        "promptZh": "把这个中文句子翻译成英文：“我昨天去了博物馆。”",
        "answerZh": "参考译文：I went to the museum yesterday."
      },
      {
        "id": "mg6-005-ex3",
        "prompt": "Which rule does the example \"He took a photo of the bridge.\" illustrate? Answer with the key grammatical point.",
        "answer": "Many common verbs form the past simple in irregular ways: go became went, see became saw and take became took. These forms must be learned individually.",
        "promptZh": "例句“He took a photo of the bridge.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Many common verbs form the past simple in irregular ways: go became went, see became saw and take became took. These forms must be learned individually."
      },
      {
        "id": "mg6-005-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We bought some bread at the market.\".",
        "answer": "Irregular verbs do not take -ed. The same past form is used for all subjects, with no -s for he, she or it.",
        "promptZh": "用一句话说明例句“We bought some bread at the market.”适用什么用法提示。",
        "answerZh": "参考答案：Irregular verbs do not take -ed. The same past form is used for all subjects, with no -s for he, she or it."
      },
      {
        "id": "mg6-005-ex5",
        "prompt": "Write one original sentence using Past simple irregular verbs.",
        "answer": "A model answer is: She saw a famous painting there.",
        "promptZh": "用“Past simple irregular verbs”写一个自己的英语句子。",
        "answerZh": "示范答案：She saw a famous painting there.（她在那里看到了一幅名画。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-006",
    "title": "Past simple negatives",
    "titleZh": "一般过去时否定句",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "To make a past simple negative, use did not or didn't with the base form of the verb: I didn't go to school yesterday. Did not already carries the past, so the main verb has no -ed. The shortened form didn't is common in speech and informal writing. The full form did not is slightly more formal. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. I didn't watch TV last night. He didn't finish his homework. They didn't come to the party. She didn't like the soup. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "一般过去时否定句。The shortened form didn't is common in speech and informal writing. The full form did not is slightly more formal.\n\n例句：我昨晚没看电视。 他没完成作业。 他们没来聚会。 她不喜欢那汤。",
    "examples": [
      "I didn't watch TV last night.（我昨晚没看电视。）",
      "He didn't finish his homework.（他没完成作业。）",
      "They didn't come to the party.（他们没来聚会。）",
      "She didn't like the soup.（她不喜欢那汤。）"
    ],
    "exercises": [
      {
        "id": "mg6-006-ex1",
        "prompt": "Translate this sentence into Chinese: \"I didn't watch TV last night.\"",
        "answer": "我昨晚没看电视。",
        "promptZh": "把这句话翻译成中文：“I didn't watch TV last night.”",
        "answerZh": "参考译文：我昨晚没看电视。"
      },
      {
        "id": "mg6-006-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我昨晚没看电视。\"",
        "answer": "I didn't watch TV last night.",
        "promptZh": "把这个中文句子翻译成英文：“我昨晚没看电视。”",
        "answerZh": "参考译文：I didn't watch TV last night."
      },
      {
        "id": "mg6-006-ex3",
        "prompt": "Which rule does the example \"They didn't come to the party.\" illustrate? Answer with the key grammatical point.",
        "answer": "To make a past simple negative, use did not or didn't with the base form of the verb: I didn't go to school yesterday. Did not already carries the past, so the main verb has no -ed.",
        "promptZh": "例句“They didn't come to the party.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：To make a past simple negative, use did not or didn't with the base form of the verb: I didn't go to school yesterday. Did not already carries the past, so the main verb has no -ed."
      },
      {
        "id": "mg6-006-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She didn't like the soup.\".",
        "answer": "The shortened form didn't is common in speech and informal writing. The full form did not is slightly more formal.",
        "promptZh": "用一句话说明例句“She didn't like the soup.”适用什么用法提示。",
        "answerZh": "参考答案：The shortened form didn't is common in speech and informal writing. The full form did not is slightly more formal."
      },
      {
        "id": "mg6-006-ex5",
        "prompt": "Write one original sentence using Past simple negatives.",
        "answer": "A model answer is: He didn't finish his homework.",
        "promptZh": "用“Past simple negatives”写一个自己的英语句子。",
        "answerZh": "示范答案：He didn't finish his homework.（他没完成作业。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-007",
    "title": "Past simple questions",
    "titleZh": "一般过去时疑问句",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Past simple questions begin with Did followed by the subject and the base verb: Did you visit London? The short answer uses did or didn't without repeating the verb. In questions with a wh-word, the wh-word comes before did: Where did you go? The main verb stays in its base form. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. Did you see the match last night? Where did they buy the tickets? What did she say about the plan? Did he call you yesterday? Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "一般过去时疑问句。In questions with a wh-word, the wh-word comes before did: Where did you go? The main verb stays in its base form.\n\n例句：你昨晚看比赛了吗？ 他们在哪里买的票？ 她关于计划说了什么？ 他昨天给你打电话了吗？",
    "examples": [
      "Did you see the match last night?（你昨晚看比赛了吗？）",
      "Where did they buy the tickets?（他们在哪里买的票？）",
      "What did she say about the plan?（她关于计划说了什么？）",
      "Did he call you yesterday?（他昨天给你打电话了吗？）"
    ],
    "exercises": [
      {
        "id": "mg6-007-ex1",
        "prompt": "Translate this sentence into Chinese: \"Did you see the match last night?\"",
        "answer": "你昨晚看比赛了吗？",
        "promptZh": "把这句话翻译成中文：“Did you see the match last night?”",
        "answerZh": "参考译文：你昨晚看比赛了吗？"
      },
      {
        "id": "mg6-007-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你昨晚看比赛了吗？\"",
        "answer": "Did you see the match last night?",
        "promptZh": "把这个中文句子翻译成英文：“你昨晚看比赛了吗？”",
        "answerZh": "参考译文：Did you see the match last night?"
      },
      {
        "id": "mg6-007-ex3",
        "prompt": "Which rule does the example \"What did she say about the plan?\" illustrate? Answer with the key grammatical point.",
        "answer": "Past simple questions begin with Did followed by the subject and the base verb: Did you visit London? The short answer uses did or didn't without repeating the verb.",
        "promptZh": "例句“What did she say about the plan?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Past simple questions begin with Did followed by the subject and the base verb: Did you visit London? The short answer uses did or didn't without repeating the verb."
      },
      {
        "id": "mg6-007-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Did he call you yesterday?\".",
        "answer": "In questions with a wh-word, the wh-word comes before did: Where did you go? The main verb stays in its base form.",
        "promptZh": "用一句话说明例句“Did he call you yesterday?”适用什么用法提示。",
        "answerZh": "参考答案：In questions with a wh-word, the wh-word comes before did: Where did you go? The main verb stays in its base form."
      },
      {
        "id": "mg6-007-ex5",
        "prompt": "Write one original sentence using Past simple questions.",
        "answer": "A model answer is: Where did they buy the tickets?",
        "promptZh": "用“Past simple questions”写一个自己的英语句子。",
        "answerZh": "示范答案：Where did they buy the tickets?（他们在哪里买的票？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-008",
    "title": "There was and there were",
    "titleZh": "there was/were 结构",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "There was is used with a singular noun in the past, and there were with a plural noun: There was a cat on the chair. There were three people in the room. The past form of there is and there are describes a state or an event in the past. The noun after the verb decides whether was or were is correct. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. There was a book on the table. There were many people at the station. There was no time to eat. There were two letters in the box. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "there was/were 结构。The past form of there is and there are describes a state or an event in the past. The noun after the verb decides whether was or were is correct.\n\n例句：桌上有一本书。 车站有很多人。 没有时间吃饭。 盒子里有两封信。",
    "examples": [
      "There was a book on the table.（桌上有一本书。）",
      "There were many people at the station.（车站有很多人。）",
      "There was no time to eat.（没有时间吃饭。）",
      "There were two letters in the box.（盒子里有两封信。）"
    ],
    "exercises": [
      {
        "id": "mg6-008-ex1",
        "prompt": "Translate this sentence into Chinese: \"There was a book on the table.\"",
        "answer": "桌上有一本书。",
        "promptZh": "把这句话翻译成中文：“There was a book on the table.”",
        "answerZh": "参考译文：桌上有一本书。"
      },
      {
        "id": "mg6-008-ex2",
        "prompt": "Translate this Chinese sentence into English: \"桌上有一本书。\"",
        "answer": "There was a book on the table.",
        "promptZh": "把这个中文句子翻译成英文：“桌上有一本书。”",
        "answerZh": "参考译文：There was a book on the table."
      },
      {
        "id": "mg6-008-ex3",
        "prompt": "Which rule does the example \"There was no time to eat.\" illustrate? Answer with the key grammatical point.",
        "answer": "There was is used with a singular noun in the past, and there were with a plural noun: There was a cat on the chair. There were three people in the room.",
        "promptZh": "例句“There was no time to eat.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：There was is used with a singular noun in the past, and there were with a plural noun: There was a cat on the chair. There were three people in the room."
      },
      {
        "id": "mg6-008-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"There were two letters in the box.\".",
        "answer": "The past form of there is and there are describes a state or an event in the past. The noun after the verb decides whether was or were is correct.",
        "promptZh": "用一句话说明例句“There were two letters in the box.”适用什么用法提示。",
        "answerZh": "参考答案：The past form of there is and there are describes a state or an event in the past. The noun after the verb decides whether was or were is correct."
      },
      {
        "id": "mg6-008-ex5",
        "prompt": "Write one original sentence using There was and there were.",
        "answer": "A model answer is: There were many people at the station.",
        "promptZh": "用“There was and there were”写一个自己的英语句子。",
        "answerZh": "示范答案：There were many people at the station.（车站有很多人。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-009",
    "title": "Used to for past habits",
    "titleZh": "used to 表过去习惯",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "Used to describes a repeated action or a state in the past that is no longer true: I used to live near the sea. It is followed by the base form of the verb. Used to has no present equivalent for a habit that still continues; use present simple for that. The negative is didn't use to in ordinary usage. This pattern is common in everyday English and in simple written work. Four short examples show the pattern at work. He used to smoke when he was young. We used to visit the coast every summer. I didn't use to like tea. There used to be a shop on this corner. Each example uses familiar vocabulary so that the grammar is easy to see. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used.",
    "contentZh": "used to 表过去习惯。Used to has no present equivalent for a habit that still continues; use present simple for that. The negative is didn't use to in ordinary usage.\n\n例句：他年轻时抽烟。 我们过去每年夏天去海边。 我过去不喜欢茶。 这个街角过去有家店。",
    "examples": [
      "He used to smoke when he was young.（他年轻时抽烟。）",
      "We used to visit the coast every summer.（我们过去每年夏天去海边。）",
      "I didn't use to like tea.（我过去不喜欢茶。）",
      "There used to be a shop on this corner.（这个街角过去有家店。）"
    ],
    "exercises": [
      {
        "id": "mg6-009-ex1",
        "prompt": "Translate this sentence into Chinese: \"He used to smoke when he was young.\"",
        "answer": "他年轻时抽烟。",
        "promptZh": "把这句话翻译成中文：“He used to smoke when he was young.”",
        "answerZh": "参考译文：他年轻时抽烟。"
      },
      {
        "id": "mg6-009-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他年轻时抽烟。\"",
        "answer": "He used to smoke when he was young.",
        "promptZh": "把这个中文句子翻译成英文：“他年轻时抽烟。”",
        "answerZh": "参考译文：He used to smoke when he was young."
      },
      {
        "id": "mg6-009-ex3",
        "prompt": "Which rule does the example \"I didn't use to like tea.\" illustrate? Answer with the key grammatical point.",
        "answer": "Used to describes a repeated action or a state in the past that is no longer true: I used to live near the sea. It is followed by the base form of the verb.",
        "promptZh": "例句“I didn't use to like tea.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Used to describes a repeated action or a state in the past that is no longer true: I used to live near the sea. It is followed by the base form of the verb."
      },
      {
        "id": "mg6-009-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"There used to be a shop on this corner.\".",
        "answer": "Used to has no present equivalent for a habit that still continues; use present simple for that. The negative is didn't use to in ordinary usage.",
        "promptZh": "用一句话说明例句“There used to be a shop on this corner.”适用什么用法提示。",
        "answerZh": "参考答案：Used to has no present equivalent for a habit that still continues; use present simple for that. The negative is didn't use to in ordinary usage."
      },
      {
        "id": "mg6-009-ex5",
        "prompt": "Write one original sentence using Used to for past habits.",
        "answer": "A model answer is: We used to visit the coast every summer.",
        "promptZh": "用“Used to for past habits”写一个自己的英语句子。",
        "answerZh": "示范答案：We used to visit the coast every summer.（我们过去每年夏天去海边。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-010",
    "title": "Present perfect for experience",
    "titleZh": "现在完成时表经历",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Present perfect describes an experience at an unspecified time before now: I have been to Japan. It is formed with have or has plus a past participle. Use present perfect when the exact time is not important. If you say when a thing happened, use past simple instead. Practise the form in a short answer before using it in a longer text. Four short examples show the pattern at work. She has visited Canada twice. I have never eaten sushi. Have you ever ridden a horse? We have seen that film already. Each example uses familiar vocabulary so that the grammar is easy to see. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully.",
    "contentZh": "现在完成时表经历。Use present perfect when the exact time is not important. If you say when a thing happened, use past simple instead.\n\n例句：她去过加拿大两次。 我从没吃过寿司。 你骑过马吗？ 我们已经看过那部电影。",
    "examples": [
      "She has visited Canada twice.（她去过加拿大两次。）",
      "I have never eaten sushi.（我从没吃过寿司。）",
      "Have you ever ridden a horse?（你骑过马吗？）",
      "We have seen that film already.（我们已经看过那部电影。）"
    ],
    "exercises": [
      {
        "id": "mg6-010-ex1",
        "prompt": "Translate this sentence into Chinese: \"She has visited Canada twice.\"",
        "answer": "她去过加拿大两次。",
        "promptZh": "把这句话翻译成中文：“She has visited Canada twice.”",
        "answerZh": "参考译文：她去过加拿大两次。"
      },
      {
        "id": "mg6-010-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她去过加拿大两次。\"",
        "answer": "She has visited Canada twice.",
        "promptZh": "把这个中文句子翻译成英文：“她去过加拿大两次。”",
        "answerZh": "参考译文：She has visited Canada twice."
      },
      {
        "id": "mg6-010-ex3",
        "prompt": "Which rule does the example \"Have you ever ridden a horse?\" illustrate? Answer with the key grammatical point.",
        "answer": "Present perfect describes an experience at an unspecified time before now: I have been to Japan. It is formed with have or has plus a past participle.",
        "promptZh": "例句“Have you ever ridden a horse?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Present perfect describes an experience at an unspecified time before now: I have been to Japan. It is formed with have or has plus a past participle."
      },
      {
        "id": "mg6-010-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We have seen that film already.\".",
        "answer": "Use present perfect when the exact time is not important. If you say when a thing happened, use past simple instead.",
        "promptZh": "用一句话说明例句“We have seen that film already.”适用什么用法提示。",
        "answerZh": "参考答案：Use present perfect when the exact time is not important. If you say when a thing happened, use past simple instead."
      },
      {
        "id": "mg6-010-ex5",
        "prompt": "Write one original sentence using Present perfect for experience.",
        "answer": "A model answer is: I have never eaten sushi.",
        "promptZh": "用“Present perfect for experience”写一个自己的英语句子。",
        "answerZh": "示范答案：I have never eaten sushi.（我从没吃过寿司。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-011",
    "title": "Present perfect with for and since",
    "titleZh": "现在完成时与 for/since",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "For is used with a period of time, while since is used with a point in time: I have lived here for ten years, or since 2015. Present perfect links a past starting point to the present. For answers how long, and since answers from when. This pattern is common in everyday English and in simple written work. Four short examples show the pattern at work. He has worked here for six months. She has been ill since Monday. We have known them for years. They have lived abroad since 2020. Each example uses familiar vocabulary so that the grammar is easy to see. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example.",
    "contentZh": "现在完成时与 for/since。Present perfect links a past starting point to the present. For answers how long, and since answers from when.\n\n例句：他在这里工作了六个月。 她从周一起就病了。 我们认识他们很多年了。 他们从2020年起住在国外。",
    "examples": [
      "He has worked here for six months.（他在这里工作了六个月。）",
      "She has been ill since Monday.（她从周一起就病了。）",
      "We have known them for years.（我们认识他们很多年了。）",
      "They have lived abroad since 2020.（他们从2020年起住在国外。）"
    ],
    "exercises": [
      {
        "id": "mg6-011-ex1",
        "prompt": "Translate this sentence into Chinese: \"He has worked here for six months.\"",
        "answer": "他在这里工作了六个月。",
        "promptZh": "把这句话翻译成中文：“He has worked here for six months.”",
        "answerZh": "参考译文：他在这里工作了六个月。"
      },
      {
        "id": "mg6-011-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他在这里工作了六个月。\"",
        "answer": "He has worked here for six months.",
        "promptZh": "把这个中文句子翻译成英文：“他在这里工作了六个月。”",
        "answerZh": "参考译文：He has worked here for six months."
      },
      {
        "id": "mg6-011-ex3",
        "prompt": "Which rule does the example \"We have known them for years.\" illustrate? Answer with the key grammatical point.",
        "answer": "For is used with a period of time, while since is used with a point in time: I have lived here for ten years, or since 2015.",
        "promptZh": "例句“We have known them for years.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：For is used with a period of time, while since is used with a point in time: I have lived here for ten years, or since 2015."
      },
      {
        "id": "mg6-011-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They have lived abroad since 2020.\".",
        "answer": "Present perfect links a past starting point to the present. For answers how long, and since answers from when.",
        "promptZh": "用一句话说明例句“They have lived abroad since 2020.”适用什么用法提示。",
        "answerZh": "参考答案：Present perfect links a past starting point to the present. For answers how long, and since answers from when."
      },
      {
        "id": "mg6-011-ex5",
        "prompt": "Write one original sentence using Present perfect with for and since.",
        "answer": "A model answer is: She has been ill since Monday.",
        "promptZh": "用“Present perfect with for and since”写一个自己的英语句子。",
        "answerZh": "示范答案：She has been ill since Monday.（她从周一起就病了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-012",
    "title": "Present perfect versus past simple",
    "titleZh": "现在完成时与一般过去时",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Present perfect connects a past event to the present and does not say when it happened. Past simple places the event at a finished time: I have lost my keys, but I lost them yesterday. Use past simple with a finished time expression such as yesterday, last week or in 2010. Present perfect goes with yet, already, ever and never. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. I have just finished my homework. I finished it ten minutes ago. She has already left. She left at eight o'clock. Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "现在完成时与一般过去时。Use past simple with a finished time expression such as yesterday, last week or in 2010. Present perfect goes with yet, already, ever and never.\n\n例句：我刚完成作业。 我十分钟前完成的。 她已经离开了。 她八点离开的。",
    "examples": [
      "I have just finished my homework.（我刚完成作业。）",
      "I finished it ten minutes ago.（我十分钟前完成的。）",
      "She has already left.（她已经离开了。）",
      "She left at eight o'clock.（她八点离开的。）"
    ],
    "exercises": [
      {
        "id": "mg6-012-ex1",
        "prompt": "Translate this sentence into Chinese: \"I have just finished my homework.\"",
        "answer": "我刚完成作业。",
        "promptZh": "把这句话翻译成中文：“I have just finished my homework.”",
        "answerZh": "参考译文：我刚完成作业。"
      },
      {
        "id": "mg6-012-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我刚完成作业。\"",
        "answer": "I have just finished my homework.",
        "promptZh": "把这个中文句子翻译成英文：“我刚完成作业。”",
        "answerZh": "参考译文：I have just finished my homework."
      },
      {
        "id": "mg6-012-ex3",
        "prompt": "Which rule does the example \"She has already left.\" illustrate? Answer with the key grammatical point.",
        "answer": "Present perfect connects a past event to the present and does not say when it happened. Past simple places the event at a finished time: I have lost my keys, but I lost them yesterday.",
        "promptZh": "例句“She has already left.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Present perfect connects a past event to the present and does not say when it happened. Past simple places the event at a finished time: I have lost my keys, but I lost them yesterday."
      },
      {
        "id": "mg6-012-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She left at eight o'clock.\".",
        "answer": "Use past simple with a finished time expression such as yesterday, last week or in 2010. Present perfect goes with yet, already, ever and never.",
        "promptZh": "用一句话说明例句“She left at eight o'clock.”适用什么用法提示。",
        "answerZh": "参考答案：Use past simple with a finished time expression such as yesterday, last week or in 2010. Present perfect goes with yet, already, ever and never."
      },
      {
        "id": "mg6-012-ex5",
        "prompt": "Write one original sentence using Present perfect versus past simple.",
        "answer": "A model answer is: I finished it ten minutes ago.",
        "promptZh": "用“Present perfect versus past simple”写一个自己的英语句子。",
        "answerZh": "示范答案：I finished it ten minutes ago.（我十分钟前完成的。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-013",
    "title": "Past continuous",
    "titleZh": "过去进行时",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Past continuous describes an action in progress at a past time: I was reading when the phone rang. It is formed with was or were plus an -ing form. Use past continuous for the background action and past simple for the action that interrupts it. State verbs are not normally used in the continuous form. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. They were watching TV at nine last night. She was working in the garden. It was raining when we left. I was studying all evening. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "过去进行时。Use past continuous for the background action and past simple for the action that interrupts it. State verbs are not normally used in the continuous form.\n\n例句：昨晚九点他们在看电视。 她当时在花园干活。 我们离开时正下着雨。 我整个晚上都在学习。",
    "examples": [
      "They were watching TV at nine last night.（昨晚九点他们在看电视。）",
      "She was working in the garden.（她当时在花园干活。）",
      "It was raining when we left.（我们离开时正下着雨。）",
      "I was studying all evening.（我整个晚上都在学习。）"
    ],
    "exercises": [
      {
        "id": "mg6-013-ex1",
        "prompt": "Translate this sentence into Chinese: \"They were watching TV at nine last night.\"",
        "answer": "昨晚九点他们在看电视。",
        "promptZh": "把这句话翻译成中文：“They were watching TV at nine last night.”",
        "answerZh": "参考译文：昨晚九点他们在看电视。"
      },
      {
        "id": "mg6-013-ex2",
        "prompt": "Translate this Chinese sentence into English: \"昨晚九点他们在看电视。\"",
        "answer": "They were watching TV at nine last night.",
        "promptZh": "把这个中文句子翻译成英文：“昨晚九点他们在看电视。”",
        "answerZh": "参考译文：They were watching TV at nine last night."
      },
      {
        "id": "mg6-013-ex3",
        "prompt": "Which rule does the example \"It was raining when we left.\" illustrate? Answer with the key grammatical point.",
        "answer": "Past continuous describes an action in progress at a past time: I was reading when the phone rang. It is formed with was or were plus an -ing form.",
        "promptZh": "例句“It was raining when we left.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Past continuous describes an action in progress at a past time: I was reading when the phone rang. It is formed with was or were plus an -ing form."
      },
      {
        "id": "mg6-013-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I was studying all evening.\".",
        "answer": "Use past continuous for the background action and past simple for the action that interrupts it. State verbs are not normally used in the continuous form.",
        "promptZh": "用一句话说明例句“I was studying all evening.”适用什么用法提示。",
        "answerZh": "参考答案：Use past continuous for the background action and past simple for the action that interrupts it. State verbs are not normally used in the continuous form."
      },
      {
        "id": "mg6-013-ex5",
        "prompt": "Write one original sentence using Past continuous.",
        "answer": "A model answer is: She was working in the garden.",
        "promptZh": "用“Past continuous”写一个自己的英语句子。",
        "answerZh": "示范答案：She was working in the garden.（她当时在花园干活。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-014",
    "title": "Past continuous with past simple",
    "titleZh": "过去进行时与一般过去时",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Past continuous describes the longer background action, and past simple describes the shorter interrupting action: While I was cooking, the lights went out. While can introduce the continuous action, and when can introduce the simple past action. Both patterns are common in storytelling. Learners often confuse this form with a similar one, so compare them carefully. Four short examples show the pattern at work. While she was driving, it began to snow. I fell asleep while I was reading. The phone rang when we were having dinner. He hurt his leg while playing football. Each example uses familiar vocabulary so that the grammar is easy to see. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "过去进行时与一般过去时。While can introduce the continuous action, and when can introduce the simple past action. Both patterns are common in storytelling.\n\n例句：她开车时开始下雪了。 我读书时睡着了。 我们吃饭时电话响了。 他踢足球时伤了腿。",
    "examples": [
      "While she was driving, it began to snow.（她开车时开始下雪了。）",
      "I fell asleep while I was reading.（我读书时睡着了。）",
      "The phone rang when we were having dinner.（我们吃饭时电话响了。）",
      "He hurt his leg while playing football.（他踢足球时伤了腿。）"
    ],
    "exercises": [
      {
        "id": "mg6-014-ex1",
        "prompt": "Translate this sentence into Chinese: \"While she was driving, it began to snow.\"",
        "answer": "她开车时开始下雪了。",
        "promptZh": "把这句话翻译成中文：“While she was driving, it began to snow.”",
        "answerZh": "参考译文：她开车时开始下雪了。"
      },
      {
        "id": "mg6-014-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她开车时开始下雪了。\"",
        "answer": "While she was driving, it began to snow.",
        "promptZh": "把这个中文句子翻译成英文：“她开车时开始下雪了。”",
        "answerZh": "参考译文：While she was driving, it began to snow."
      },
      {
        "id": "mg6-014-ex3",
        "prompt": "Which rule does the example \"The phone rang when we were having dinner.\" illustrate? Answer with the key grammatical point.",
        "answer": "Past continuous describes the longer background action, and past simple describes the shorter interrupting action: While I was cooking, the lights went out.",
        "promptZh": "例句“The phone rang when we were having dinner.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Past continuous describes the longer background action, and past simple describes the shorter interrupting action: While I was cooking, the lights went out."
      },
      {
        "id": "mg6-014-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He hurt his leg while playing football.\".",
        "answer": "While can introduce the continuous action, and when can introduce the simple past action. Both patterns are common in storytelling.",
        "promptZh": "用一句话说明例句“He hurt his leg while playing football.”适用什么用法提示。",
        "answerZh": "参考答案：While can introduce the continuous action, and when can introduce the simple past action. Both patterns are common in storytelling."
      },
      {
        "id": "mg6-014-ex5",
        "prompt": "Write one original sentence using Past continuous with past simple.",
        "answer": "A model answer is: I fell asleep while I was reading.",
        "promptZh": "用“Past continuous with past simple”写一个自己的英语句子。",
        "answerZh": "示范答案：I fell asleep while I was reading.（我读书时睡着了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-015",
    "title": "Future with will",
    "titleZh": "will 表将来",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Will plus the base form expresses a future event or a decision made at the moment of speaking: I will call you tomorrow. Will is also used for promises, warnings and predictions. In short replies it is often contracted to 'll. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. I will send the email this afternoon. It will probably rain tonight. Don't worry, I will help you. The meeting will start at ten. Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text.",
    "contentZh": "will 表将来。Will is also used for promises, warnings and predictions. In short replies it is often contracted to 'll.\n\n例句：我今天下午会发邮件。 今晚可能会下雨。 别担心，我会帮你。 会议十点开始。",
    "examples": [
      "I will send the email this afternoon.（我今天下午会发邮件。）",
      "It will probably rain tonight.（今晚可能会下雨。）",
      "Don't worry, I will help you.（别担心，我会帮你。）",
      "The meeting will start at ten.（会议十点开始。）"
    ],
    "exercises": [
      {
        "id": "mg6-015-ex1",
        "prompt": "Translate this sentence into Chinese: \"I will send the email this afternoon.\"",
        "answer": "我今天下午会发邮件。",
        "promptZh": "把这句话翻译成中文：“I will send the email this afternoon.”",
        "answerZh": "参考译文：我今天下午会发邮件。"
      },
      {
        "id": "mg6-015-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我今天下午会发邮件。\"",
        "answer": "I will send the email this afternoon.",
        "promptZh": "把这个中文句子翻译成英文：“我今天下午会发邮件。”",
        "answerZh": "参考译文：I will send the email this afternoon."
      },
      {
        "id": "mg6-015-ex3",
        "prompt": "Which rule does the example \"Don't worry, I will help you.\" illustrate? Answer with the key grammatical point.",
        "answer": "Will plus the base form expresses a future event or a decision made at the moment of speaking: I will call you tomorrow.",
        "promptZh": "例句“Don't worry, I will help you.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Will plus the base form expresses a future event or a decision made at the moment of speaking: I will call you tomorrow."
      },
      {
        "id": "mg6-015-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The meeting will start at ten.\".",
        "answer": "Will is also used for promises, warnings and predictions. In short replies it is often contracted to 'll.",
        "promptZh": "用一句话说明例句“The meeting will start at ten.”适用什么用法提示。",
        "answerZh": "参考答案：Will is also used for promises, warnings and predictions. In short replies it is often contracted to 'll."
      },
      {
        "id": "mg6-015-ex5",
        "prompt": "Write one original sentence using Future with will.",
        "answer": "A model answer is: It will probably rain tonight.",
        "promptZh": "用“Future with will”写一个自己的英语句子。",
        "answerZh": "示范答案：It will probably rain tonight.（今晚可能会下雨。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-016",
    "title": "Future with going to",
    "titleZh": "be going to 表将来",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Be going to plus the base form expresses a future plan or an intention formed before the moment of speaking: We are going to visit Rome next year. Going to is also used when present evidence suggests a result, as in Look at the clouds, it is going to rain. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. She is going to study medicine at university. They are going to build a new bridge. Look out, you are going to drop the cup. I am going to tidy my room today. Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "be going to 表将来。Going to is also used when present evidence suggests a result, as in Look at the clouds, it is going to rain.\n\n例句：她打算在大学学医。 他们打算建一座新桥。 小心，你要把杯子掉了。 我今天打算整理房间。",
    "examples": [
      "She is going to study medicine at university.（她打算在大学学医。）",
      "They are going to build a new bridge.（他们打算建一座新桥。）",
      "Look out, you are going to drop the cup.（小心，你要把杯子掉了。）",
      "I am going to tidy my room today.（我今天打算整理房间。）"
    ],
    "exercises": [
      {
        "id": "mg6-016-ex1",
        "prompt": "Translate this sentence into Chinese: \"She is going to study medicine at university.\"",
        "answer": "她打算在大学学医。",
        "promptZh": "把这句话翻译成中文：“She is going to study medicine at university.”",
        "answerZh": "参考译文：她打算在大学学医。"
      },
      {
        "id": "mg6-016-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她打算在大学学医。\"",
        "answer": "She is going to study medicine at university.",
        "promptZh": "把这个中文句子翻译成英文：“她打算在大学学医。”",
        "answerZh": "参考译文：She is going to study medicine at university."
      },
      {
        "id": "mg6-016-ex3",
        "prompt": "Which rule does the example \"Look out, you are going to drop the cup.\" illustrate? Answer with the key grammatical point.",
        "answer": "Be going to plus the base form expresses a future plan or an intention formed before the moment of speaking: We are going to visit Rome next year.",
        "promptZh": "例句“Look out, you are going to drop the cup.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Be going to plus the base form expresses a future plan or an intention formed before the moment of speaking: We are going to visit Rome next year."
      },
      {
        "id": "mg6-016-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I am going to tidy my room today.\".",
        "answer": "Going to is also used when present evidence suggests a result, as in Look at the clouds, it is going to rain.",
        "promptZh": "用一句话说明例句“I am going to tidy my room today.”适用什么用法提示。",
        "answerZh": "参考答案：Going to is also used when present evidence suggests a result, as in Look at the clouds, it is going to rain."
      },
      {
        "id": "mg6-016-ex5",
        "prompt": "Write one original sentence using Future with going to.",
        "answer": "A model answer is: They are going to build a new bridge.",
        "promptZh": "用“Future with going to”写一个自己的英语句子。",
        "answerZh": "示范答案：They are going to build a new bridge.（他们打算建一座新桥。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-017",
    "title": "Will versus going to",
    "titleZh": "will 与 going to 的区别",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Going to often expresses a plan made earlier, while will expresses a decision made now: I have booked the ticket, I am going to fly to Rome. The phone is ringing, I will answer it. For a prediction based on evidence, going to is common. For a prediction based on opinion, will is usual. Try changing one word in an example and see whether the sentence still works. Four short examples show the pattern at work. I have decided: I am going to leave early. The phone is ringing; I will answer it. The sky is dark; it is going to rain. I think it will be a good day. Each example uses familiar vocabulary so that the grammar is easy to see. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations.",
    "contentZh": "will 与 going to 的区别。For a prediction based on evidence, going to is common. For a prediction based on opinion, will is usual.\n\n例句：我已决定要早点走。 电话响了，我去接。 天暗了，要下雨了。 我想今天会不错。",
    "examples": [
      "I have decided: I am going to leave early.（我已决定要早点走。）",
      "The phone is ringing; I will answer it.（电话响了，我去接。）",
      "The sky is dark; it is going to rain.（天暗了，要下雨了。）",
      "I think it will be a good day.（我想今天会不错。）"
    ],
    "exercises": [
      {
        "id": "mg6-017-ex1",
        "prompt": "Translate this sentence into Chinese: \"I have decided: I am going to leave early.\"",
        "answer": "我已决定要早点走。",
        "promptZh": "把这句话翻译成中文：“I have decided: I am going to leave early.”",
        "answerZh": "参考译文：我已决定要早点走。"
      },
      {
        "id": "mg6-017-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我已决定要早点走。\"",
        "answer": "I have decided: I am going to leave early.",
        "promptZh": "把这个中文句子翻译成英文：“我已决定要早点走。”",
        "answerZh": "参考译文：I have decided: I am going to leave early."
      },
      {
        "id": "mg6-017-ex3",
        "prompt": "Which rule does the example \"The sky is dark; it is going to rain.\" illustrate? Answer with the key grammatical point.",
        "answer": "Going to often expresses a plan made earlier, while will expresses a decision made now: I have booked the ticket, I am going to fly to Rome. The phone is ringing, I will answer it.",
        "promptZh": "例句“The sky is dark; it is going to rain.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Going to often expresses a plan made earlier, while will expresses a decision made now: I have booked the ticket, I am going to fly to Rome. The phone is ringing, I will answer it."
      },
      {
        "id": "mg6-017-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I think it will be a good day.\".",
        "answer": "For a prediction based on evidence, going to is common. For a prediction based on opinion, will is usual.",
        "promptZh": "用一句话说明例句“I think it will be a good day.”适用什么用法提示。",
        "answerZh": "参考答案：For a prediction based on evidence, going to is common. For a prediction based on opinion, will is usual."
      },
      {
        "id": "mg6-017-ex5",
        "prompt": "Write one original sentence using Will versus going to.",
        "answer": "A model answer is: The phone is ringing; I will answer it.",
        "promptZh": "用“Will versus going to”写一个自己的英语句子。",
        "answerZh": "示范答案：The phone is ringing; I will answer it.（电话响了，我去接。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-018",
    "title": "Present continuous for arrangements",
    "titleZh": "现在进行时表安排",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Present continuous can describe a fixed future arrangement, especially when a time and place have been agreed: I am meeting Sarah at six. This use is common for personal plans and appointments. It suggests that the arrangement is already settled rather than a vague intention. A short exercise is the best way to check whether the pattern is clear. Four short examples show the pattern at work. We are flying to Paris on Friday. She is having dinner with her boss tonight. They are getting married in June. I am starting a new job next month. Each example uses familiar vocabulary so that the grammar is easy to see. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations.",
    "contentZh": "现在进行时表安排。This use is common for personal plans and appointments. It suggests that the arrangement is already settled rather than a vague intention.\n\n例句：我们周五飞巴黎。 她今晚和老板吃饭。 他们六月结婚。 我下月开始新工作。",
    "examples": [
      "We are flying to Paris on Friday.（我们周五飞巴黎。）",
      "She is having dinner with her boss tonight.（她今晚和老板吃饭。）",
      "They are getting married in June.（他们六月结婚。）",
      "I am starting a new job next month.（我下月开始新工作。）"
    ],
    "exercises": [
      {
        "id": "mg6-018-ex1",
        "prompt": "Translate this sentence into Chinese: \"We are flying to Paris on Friday.\"",
        "answer": "我们周五飞巴黎。",
        "promptZh": "把这句话翻译成中文：“We are flying to Paris on Friday.”",
        "answerZh": "参考译文：我们周五飞巴黎。"
      },
      {
        "id": "mg6-018-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我们周五飞巴黎。\"",
        "answer": "We are flying to Paris on Friday.",
        "promptZh": "把这个中文句子翻译成英文：“我们周五飞巴黎。”",
        "answerZh": "参考译文：We are flying to Paris on Friday."
      },
      {
        "id": "mg6-018-ex3",
        "prompt": "Which rule does the example \"They are getting married in June.\" illustrate? Answer with the key grammatical point.",
        "answer": "Present continuous can describe a fixed future arrangement, especially when a time and place have been agreed: I am meeting Sarah at six.",
        "promptZh": "例句“They are getting married in June.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Present continuous can describe a fixed future arrangement, especially when a time and place have been agreed: I am meeting Sarah at six."
      },
      {
        "id": "mg6-018-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I am starting a new job next month.\".",
        "answer": "This use is common for personal plans and appointments. It suggests that the arrangement is already settled rather than a vague intention.",
        "promptZh": "用一句话说明例句“I am starting a new job next month.”适用什么用法提示。",
        "answerZh": "参考答案：This use is common for personal plans and appointments. It suggests that the arrangement is already settled rather than a vague intention."
      },
      {
        "id": "mg6-018-ex5",
        "prompt": "Write one original sentence using Present continuous for arrangements.",
        "answer": "A model answer is: She is having dinner with her boss tonight.",
        "promptZh": "用“Present continuous for arrangements”写一个自己的英语句子。",
        "answerZh": "示范答案：She is having dinner with her boss tonight.（她今晚和老板吃饭。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-019",
    "title": "Future with present simple",
    "titleZh": "一般现在时表将来",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "Present simple can refer to the future in timetables, schedules and other fixed events: The train leaves at eight tomorrow. This use is common with verbs of movement and with official schedules. It is not used for personal plans, which need going to or present continuous. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. The film starts at seven thirty. The shop closes at six on Sundays. Our flight departs at noon. The course begins in September. Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "一般现在时表将来。This use is common with verbs of movement and with official schedules. It is not used for personal plans, which need going to or present continuous.\n\n例句：电影七点半开始。 商店周日六点关门。 我们的航班中午起飞。 课程九月开始。",
    "examples": [
      "The film starts at seven thirty.（电影七点半开始。）",
      "The shop closes at six on Sundays.（商店周日六点关门。）",
      "Our flight departs at noon.（我们的航班中午起飞。）",
      "The course begins in September.（课程九月开始。）"
    ],
    "exercises": [
      {
        "id": "mg6-019-ex1",
        "prompt": "Translate this sentence into Chinese: \"The film starts at seven thirty.\"",
        "answer": "电影七点半开始。",
        "promptZh": "把这句话翻译成中文：“The film starts at seven thirty.”",
        "answerZh": "参考译文：电影七点半开始。"
      },
      {
        "id": "mg6-019-ex2",
        "prompt": "Translate this Chinese sentence into English: \"电影七点半开始。\"",
        "answer": "The film starts at seven thirty.",
        "promptZh": "把这个中文句子翻译成英文：“电影七点半开始。”",
        "answerZh": "参考译文：The film starts at seven thirty."
      },
      {
        "id": "mg6-019-ex3",
        "prompt": "Which rule does the example \"Our flight departs at noon.\" illustrate? Answer with the key grammatical point.",
        "answer": "Present simple can refer to the future in timetables, schedules and other fixed events: The train leaves at eight tomorrow.",
        "promptZh": "例句“Our flight departs at noon.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Present simple can refer to the future in timetables, schedules and other fixed events: The train leaves at eight tomorrow."
      },
      {
        "id": "mg6-019-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The course begins in September.\".",
        "answer": "This use is common with verbs of movement and with official schedules. It is not used for personal plans, which need going to or present continuous.",
        "promptZh": "用一句话说明例句“The course begins in September.”适用什么用法提示。",
        "answerZh": "参考答案：This use is common with verbs of movement and with official schedules. It is not used for personal plans, which need going to or present continuous."
      },
      {
        "id": "mg6-019-ex5",
        "prompt": "Write one original sentence using Future with present simple.",
        "answer": "A model answer is: The shop closes at six on Sundays.",
        "promptZh": "用“Future with present simple”写一个自己的英语句子。",
        "answerZh": "示范答案：The shop closes at six on Sundays.（商店周日六点关门。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-020",
    "title": "First conditional",
    "titleZh": "第一条件句",
    "level": "junior",
    "category": "Clauses",
    "content": "The first conditional describes a likely future result: If it rains, we will stay at home. The if-clause uses present simple, and the main clause uses will plus the base form. The if-clause does not take will in the standard pattern. A comma is used when the if-clause comes first. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. If you study hard, you will pass the exam. We will go out if the weather is fine. If he calls, I will tell him the news. If you hurry, you will catch the bus. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "第一条件句。The if-clause does not take will in the standard pattern. A comma is used when the if-clause comes first.\n\n例句：如果你努力学习，就会通过考试。 如果天气好，我们就出去。 如果他打电话，我会告诉他消息。 如果你赶紧，就能赶上公交。",
    "examples": [
      "If you study hard, you will pass the exam.（如果你努力学习，就会通过考试。）",
      "We will go out if the weather is fine.（如果天气好，我们就出去。）",
      "If he calls, I will tell him the news.（如果他打电话，我会告诉他消息。）",
      "If you hurry, you will catch the bus.（如果你赶紧，就能赶上公交。）"
    ],
    "exercises": [
      {
        "id": "mg6-020-ex1",
        "prompt": "Translate this sentence into Chinese: \"If you study hard, you will pass the exam.\"",
        "answer": "如果你努力学习，就会通过考试。",
        "promptZh": "把这句话翻译成中文：“If you study hard, you will pass the exam.”",
        "answerZh": "参考译文：如果你努力学习，就会通过考试。"
      },
      {
        "id": "mg6-020-ex2",
        "prompt": "Translate this Chinese sentence into English: \"如果你努力学习，就会通过考试。\"",
        "answer": "If you study hard, you will pass the exam.",
        "promptZh": "把这个中文句子翻译成英文：“如果你努力学习，就会通过考试。”",
        "answerZh": "参考译文：If you study hard, you will pass the exam."
      },
      {
        "id": "mg6-020-ex3",
        "prompt": "Which rule does the example \"If he calls, I will tell him the news.\" illustrate? Answer with the key grammatical point.",
        "answer": "The first conditional describes a likely future result: If it rains, we will stay at home. The if-clause uses present simple, and the main clause uses will plus the base form.",
        "promptZh": "例句“If he calls, I will tell him the news.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：The first conditional describes a likely future result: If it rains, we will stay at home. The if-clause uses present simple, and the main clause uses will plus the base form."
      },
      {
        "id": "mg6-020-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"If you hurry, you will catch the bus.\".",
        "answer": "The if-clause does not take will in the standard pattern. A comma is used when the if-clause comes first.",
        "promptZh": "用一句话说明例句“If you hurry, you will catch the bus.”适用什么用法提示。",
        "answerZh": "参考答案：The if-clause does not take will in the standard pattern. A comma is used when the if-clause comes first."
      },
      {
        "id": "mg6-020-ex5",
        "prompt": "Write one original sentence using First conditional.",
        "answer": "A model answer is: We will go out if the weather is fine.",
        "promptZh": "用“First conditional”写一个自己的英语句子。",
        "answerZh": "示范答案：We will go out if the weather is fine.（如果天气好，我们就出去。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-021",
    "title": "Zero conditional",
    "titleZh": "零条件句",
    "level": "elementary",
    "category": "Clauses",
    "content": "The zero conditional describes a general truth or a reliable result: If you heat water, it boils. Both clauses use present simple. Use zero conditional for facts, rules and habits, not for a single future event. Will is normally absent from both clauses. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. If you mix red and blue, you get purple. Plants die if they get no water. If you press this button, the door opens. Ice melts if it is warm. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "零条件句。Use zero conditional for facts, rules and habits, not for a single future event. Will is normally absent from both clauses.\n\n例句：红蓝混合会得到紫色。 植物没水就会死。 按这个按钮，门就开了。 冰在温暖时会融化。",
    "examples": [
      "If you mix red and blue, you get purple.（红蓝混合会得到紫色。）",
      "Plants die if they get no water.（植物没水就会死。）",
      "If you press this button, the door opens.（按这个按钮，门就开了。）",
      "Ice melts if it is warm.（冰在温暖时会融化。）"
    ],
    "exercises": [
      {
        "id": "mg6-021-ex1",
        "prompt": "Translate this sentence into Chinese: \"If you mix red and blue, you get purple.\"",
        "answer": "红蓝混合会得到紫色。",
        "promptZh": "把这句话翻译成中文：“If you mix red and blue, you get purple.”",
        "answerZh": "参考译文：红蓝混合会得到紫色。"
      },
      {
        "id": "mg6-021-ex2",
        "prompt": "Translate this Chinese sentence into English: \"红蓝混合会得到紫色。\"",
        "answer": "If you mix red and blue, you get purple.",
        "promptZh": "把这个中文句子翻译成英文：“红蓝混合会得到紫色。”",
        "answerZh": "参考译文：If you mix red and blue, you get purple."
      },
      {
        "id": "mg6-021-ex3",
        "prompt": "Which rule does the example \"If you press this button, the door opens.\" illustrate? Answer with the key grammatical point.",
        "answer": "The zero conditional describes a general truth or a reliable result: If you heat water, it boils. Both clauses use present simple.",
        "promptZh": "例句“If you press this button, the door opens.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：The zero conditional describes a general truth or a reliable result: If you heat water, it boils. Both clauses use present simple."
      },
      {
        "id": "mg6-021-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Ice melts if it is warm.\".",
        "answer": "Use zero conditional for facts, rules and habits, not for a single future event. Will is normally absent from both clauses.",
        "promptZh": "用一句话说明例句“Ice melts if it is warm.”适用什么用法提示。",
        "answerZh": "参考答案：Use zero conditional for facts, rules and habits, not for a single future event. Will is normally absent from both clauses."
      },
      {
        "id": "mg6-021-ex5",
        "prompt": "Write one original sentence using Zero conditional.",
        "answer": "A model answer is: Plants die if they get no water.",
        "promptZh": "用“Zero conditional”写一个自己的英语句子。",
        "answerZh": "示范答案：Plants die if they get no water.（植物没水就会死。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-022",
    "title": "Can for ability",
    "titleZh": "can 表能力",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Can describes what someone is able to do: I can swim, but I cannot dive. It is followed by the base form of the verb and has no -s in the third person. The negative cannot is often written can't. For other tenses, use be able to instead of can. Try changing one word in an example and see whether the sentence still works. Four short examples show the pattern at work. She can speak three languages. I can't drive a car yet. Can you play the piano? He can run very fast. Each example uses familiar vocabulary so that the grammar is easy to see. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used.",
    "contentZh": "can 表能力。The negative cannot is often written can't. For other tenses, use be able to instead of can.\n\n例句：她会说三种语言。 我还不会开车。 你会弹钢琴吗？ 他跑得很快。",
    "examples": [
      "She can speak three languages.（她会说三种语言。）",
      "I can't drive a car yet.（我还不会开车。）",
      "Can you play the piano?（你会弹钢琴吗？）",
      "He can run very fast.（他跑得很快。）"
    ],
    "exercises": [
      {
        "id": "mg6-022-ex1",
        "prompt": "Translate this sentence into Chinese: \"She can speak three languages.\"",
        "answer": "她会说三种语言。",
        "promptZh": "把这句话翻译成中文：“She can speak three languages.”",
        "answerZh": "参考译文：她会说三种语言。"
      },
      {
        "id": "mg6-022-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她会说三种语言。\"",
        "answer": "She can speak three languages.",
        "promptZh": "把这个中文句子翻译成英文：“她会说三种语言。”",
        "answerZh": "参考译文：She can speak three languages."
      },
      {
        "id": "mg6-022-ex3",
        "prompt": "Which rule does the example \"Can you play the piano?\" illustrate? Answer with the key grammatical point.",
        "answer": "Can describes what someone is able to do: I can swim, but I cannot dive. It is followed by the base form of the verb and has no -s in the third person.",
        "promptZh": "例句“Can you play the piano?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Can describes what someone is able to do: I can swim, but I cannot dive. It is followed by the base form of the verb and has no -s in the third person."
      },
      {
        "id": "mg6-022-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He can run very fast.\".",
        "answer": "The negative cannot is often written can't. For other tenses, use be able to instead of can.",
        "promptZh": "用一句话说明例句“He can run very fast.”适用什么用法提示。",
        "answerZh": "参考答案：The negative cannot is often written can't. For other tenses, use be able to instead of can."
      },
      {
        "id": "mg6-022-ex5",
        "prompt": "Write one original sentence using Can for ability.",
        "answer": "A model answer is: I can't drive a car yet.",
        "promptZh": "用“Can for ability”写一个自己的英语句子。",
        "answerZh": "示范答案：I can't drive a car yet.（我还不会开车。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-023",
    "title": "Can for requests and permission",
    "titleZh": "can 表请求与许可",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Can is used in questions to ask for a thing or for permission: Can I have a glass of water? It is friendly and informal. Could I is more polite than Can I. In statements, can may mean that someone is allowed to do a particular action. Try changing one word in an example and see whether the sentence still works. Four short examples show the pattern at work. Can I borrow your pen, please? Can we leave now? You can use my laptop if you need it. Could I sit here, please? Each example uses familiar vocabulary so that the grammar is easy to see. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used.",
    "contentZh": "can 表请求与许可。Could I is more polite than Can I. In statements, can may mean that someone is allowed to do a particular action.\n\n例句：我能借你的笔吗？ 我们现在能走吗？ 你需要的话可以用我的电脑。 我可以坐这里吗？",
    "examples": [
      "Can I borrow your pen, please?（我能借你的笔吗？）",
      "Can we leave now?（我们现在能走吗？）",
      "You can use my laptop if you need it.（你需要的话可以用我的电脑。）",
      "Could I sit here, please?（我可以坐这里吗？）"
    ],
    "exercises": [
      {
        "id": "mg6-023-ex1",
        "prompt": "Translate this sentence into Chinese: \"Can I borrow your pen, please?\"",
        "answer": "我能借你的笔吗？",
        "promptZh": "把这句话翻译成中文：“Can I borrow your pen, please?”",
        "answerZh": "参考译文：我能借你的笔吗？"
      },
      {
        "id": "mg6-023-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我能借你的笔吗？\"",
        "answer": "Can I borrow your pen, please?",
        "promptZh": "把这个中文句子翻译成英文：“我能借你的笔吗？”",
        "answerZh": "参考译文：Can I borrow your pen, please?"
      },
      {
        "id": "mg6-023-ex3",
        "prompt": "Which rule does the example \"You can use my laptop if you need it.\" illustrate? Answer with the key grammatical point.",
        "answer": "Can is used in questions to ask for a thing or for permission: Can I have a glass of water? It is friendly and informal.",
        "promptZh": "例句“You can use my laptop if you need it.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Can is used in questions to ask for a thing or for permission: Can I have a glass of water? It is friendly and informal."
      },
      {
        "id": "mg6-023-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Could I sit here, please?\".",
        "answer": "Could I is more polite than Can I. In statements, can may mean that someone is allowed to do a particular action.",
        "promptZh": "用一句话说明例句“Could I sit here, please?”适用什么用法提示。",
        "answerZh": "参考答案：Could I is more polite than Can I. In statements, can may mean that someone is allowed to do a particular action."
      },
      {
        "id": "mg6-023-ex5",
        "prompt": "Write one original sentence using Can for requests and permission.",
        "answer": "A model answer is: Can we leave now?",
        "promptZh": "用“Can for requests and permission”写一个自己的英语句子。",
        "answerZh": "示范答案：Can we leave now?（我们现在能走吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-024",
    "title": "Could for past ability",
    "titleZh": "could 表过去能力",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Could is the past form of can and describes what someone was able to do: When I was young, I could swim very well. Could is also used as a polite present form in requests. For a single successful action in the past, use was able to rather than could. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. She could read when she was four. I could run fast as a child. Could you help me with this box? We could hear music from the street. Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "could 表过去能力。Could is also used as a polite present form in requests. For a single successful action in the past, use was able to rather than could.\n\n例句：她四岁时会读书。 我小时候跑得快。 你能帮我搬这个箱子吗？ 我们能从街上听到音乐。",
    "examples": [
      "She could read when she was four.（她四岁时会读书。）",
      "I could run fast as a child.（我小时候跑得快。）",
      "Could you help me with this box?（你能帮我搬这个箱子吗？）",
      "We could hear music from the street.（我们能从街上听到音乐。）"
    ],
    "exercises": [
      {
        "id": "mg6-024-ex1",
        "prompt": "Translate this sentence into Chinese: \"She could read when she was four.\"",
        "answer": "她四岁时会读书。",
        "promptZh": "把这句话翻译成中文：“She could read when she was four.”",
        "answerZh": "参考译文：她四岁时会读书。"
      },
      {
        "id": "mg6-024-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她四岁时会读书。\"",
        "answer": "She could read when she was four.",
        "promptZh": "把这个中文句子翻译成英文：“她四岁时会读书。”",
        "answerZh": "参考译文：She could read when she was four."
      },
      {
        "id": "mg6-024-ex3",
        "prompt": "Which rule does the example \"Could you help me with this box?\" illustrate? Answer with the key grammatical point.",
        "answer": "Could is the past form of can and describes what someone was able to do: When I was young, I could swim very well.",
        "promptZh": "例句“Could you help me with this box?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Could is the past form of can and describes what someone was able to do: When I was young, I could swim very well."
      },
      {
        "id": "mg6-024-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We could hear music from the street.\".",
        "answer": "Could is also used as a polite present form in requests. For a single successful action in the past, use was able to rather than could.",
        "promptZh": "用一句话说明例句“We could hear music from the street.”适用什么用法提示。",
        "answerZh": "参考答案：Could is also used as a polite present form in requests. For a single successful action in the past, use was able to rather than could."
      },
      {
        "id": "mg6-024-ex5",
        "prompt": "Write one original sentence using Could for past ability.",
        "answer": "A model answer is: I could run fast as a child.",
        "promptZh": "用“Could for past ability”写一个自己的英语句子。",
        "answerZh": "示范答案：I could run fast as a child.（我小时候跑得快。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-025",
    "title": "May and might for possibility",
    "titleZh": "may/might 表可能性",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "May and might express that a thing is possible: It may rain later. Might usually suggests a slightly smaller possibility than may. Both are followed by the base form of the verb. They are more formal than maybe and do not take an -s. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. The train may be delayed. He might be at home now. There may be a problem with the booking. I might come to the party. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "may/might 表可能性。Both are followed by the base form of the verb. They are more formal than maybe and do not take an -s.\n\n例句：火车可能晚点。 他可能现在在家。 预订可能有问题。 我可能会去聚会。",
    "examples": [
      "The train may be delayed.（火车可能晚点。）",
      "He might be at home now.（他可能现在在家。）",
      "There may be a problem with the booking.（预订可能有问题。）",
      "I might come to the party.（我可能会去聚会。）"
    ],
    "exercises": [
      {
        "id": "mg6-025-ex1",
        "prompt": "Translate this sentence into Chinese: \"The train may be delayed.\"",
        "answer": "火车可能晚点。",
        "promptZh": "把这句话翻译成中文：“The train may be delayed.”",
        "answerZh": "参考译文：火车可能晚点。"
      },
      {
        "id": "mg6-025-ex2",
        "prompt": "Translate this Chinese sentence into English: \"火车可能晚点。\"",
        "answer": "The train may be delayed.",
        "promptZh": "把这个中文句子翻译成英文：“火车可能晚点。”",
        "answerZh": "参考译文：The train may be delayed."
      },
      {
        "id": "mg6-025-ex3",
        "prompt": "Which rule does the example \"There may be a problem with the booking.\" illustrate? Answer with the key grammatical point.",
        "answer": "May and might express that a thing is possible: It may rain later. Might usually suggests a slightly smaller possibility than may.",
        "promptZh": "例句“There may be a problem with the booking.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：May and might express that a thing is possible: It may rain later. Might usually suggests a slightly smaller possibility than may."
      },
      {
        "id": "mg6-025-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I might come to the party.\".",
        "answer": "Both are followed by the base form of the verb. They are more formal than maybe and do not take an -s.",
        "promptZh": "用一句话说明例句“I might come to the party.”适用什么用法提示。",
        "answerZh": "参考答案：Both are followed by the base form of the verb. They are more formal than maybe and do not take an -s."
      },
      {
        "id": "mg6-025-ex5",
        "prompt": "Write one original sentence using May and might for possibility.",
        "answer": "A model answer is: He might be at home now.",
        "promptZh": "用“May and might for possibility”写一个自己的英语句子。",
        "answerZh": "示范答案：He might be at home now.（他可能现在在家。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-026",
    "title": "Must for obligation",
    "titleZh": "must 表义务",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Must expresses a strong obligation or necessity: I must finish this today. It is followed by the base form and is the same for all subjects. Must usually expresses the speaker's own strong feeling about what is necessary, while have to often describes an external rule. A short exercise is the best way to check whether the pattern is clear. Four short examples show the pattern at work. You must wear a helmet when you cycle. I must remember to call her. We must leave before dark. He must be at work now. Each example uses familiar vocabulary so that the grammar is easy to see. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations.",
    "contentZh": "must 表义务。Must usually expresses the speaker's own strong feeling about what is necessary, while have to often describes an external rule.\n\n例句：骑车时必须戴头盔。 我必须记得给她打电话。 我们必须在天黑前离开。 他现在一定在上班。",
    "examples": [
      "You must wear a helmet when you cycle.（骑车时必须戴头盔。）",
      "I must remember to call her.（我必须记得给她打电话。）",
      "We must leave before dark.（我们必须在天黑前离开。）",
      "He must be at work now.（他现在一定在上班。）"
    ],
    "exercises": [
      {
        "id": "mg6-026-ex1",
        "prompt": "Translate this sentence into Chinese: \"You must wear a helmet when you cycle.\"",
        "answer": "骑车时必须戴头盔。",
        "promptZh": "把这句话翻译成中文：“You must wear a helmet when you cycle.”",
        "answerZh": "参考译文：骑车时必须戴头盔。"
      },
      {
        "id": "mg6-026-ex2",
        "prompt": "Translate this Chinese sentence into English: \"骑车时必须戴头盔。\"",
        "answer": "You must wear a helmet when you cycle.",
        "promptZh": "把这个中文句子翻译成英文：“骑车时必须戴头盔。”",
        "answerZh": "参考译文：You must wear a helmet when you cycle."
      },
      {
        "id": "mg6-026-ex3",
        "prompt": "Which rule does the example \"We must leave before dark.\" illustrate? Answer with the key grammatical point.",
        "answer": "Must expresses a strong obligation or necessity: I must finish this today. It is followed by the base form and is the same for all subjects.",
        "promptZh": "例句“We must leave before dark.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Must expresses a strong obligation or necessity: I must finish this today. It is followed by the base form and is the same for all subjects."
      },
      {
        "id": "mg6-026-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He must be at work now.\".",
        "answer": "Must usually expresses the speaker's own strong feeling about what is necessary, while have to often describes an external rule.",
        "promptZh": "用一句话说明例句“He must be at work now.”适用什么用法提示。",
        "answerZh": "参考答案：Must usually expresses the speaker's own strong feeling about what is necessary, while have to often describes an external rule."
      },
      {
        "id": "mg6-026-ex5",
        "prompt": "Write one original sentence using Must for obligation.",
        "answer": "A model answer is: I must remember to call her.",
        "promptZh": "用“Must for obligation”写一个自己的英语句子。",
        "answerZh": "示范答案：I must remember to call her.（我必须记得给她打电话。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-027",
    "title": "Mustn't versus don't have to",
    "titleZh": "mustn't 与 don't have to",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Mustn't means it is forbidden, while don't have to means it is not necessary: You mustn't smoke here, but you don't have to stay. This distinction is important because the two phrases have very different meanings. Mustn't is a strong prohibition; don't have to gives a choice. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. You mustn't touch the wires. We don't have to work on Sunday. He mustn't be late again. She doesn't have to come if she is busy. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "mustn't 与 don't have to。This distinction is important because the two phrases have very different meanings. Mustn't is a strong prohibition; don't have to gives a choice.\n\n例句：你不能碰电线。 我们周日不必工作。 他不能再迟到了。 她忙的话不必来。",
    "examples": [
      "You mustn't touch the wires.（你不能碰电线。）",
      "We don't have to work on Sunday.（我们周日不必工作。）",
      "He mustn't be late again.（他不能再迟到了。）",
      "She doesn't have to come if she is busy.（她忙的话不必来。）"
    ],
    "exercises": [
      {
        "id": "mg6-027-ex1",
        "prompt": "Translate this sentence into Chinese: \"You mustn't touch the wires.\"",
        "answer": "你不能碰电线。",
        "promptZh": "把这句话翻译成中文：“You mustn't touch the wires.”",
        "answerZh": "参考译文：你不能碰电线。"
      },
      {
        "id": "mg6-027-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你不能碰电线。\"",
        "answer": "You mustn't touch the wires.",
        "promptZh": "把这个中文句子翻译成英文：“你不能碰电线。”",
        "answerZh": "参考译文：You mustn't touch the wires."
      },
      {
        "id": "mg6-027-ex3",
        "prompt": "Which rule does the example \"He mustn't be late again.\" illustrate? Answer with the key grammatical point.",
        "answer": "Mustn't means it is forbidden, while don't have to means it is not necessary: You mustn't smoke here, but you don't have to stay.",
        "promptZh": "例句“He mustn't be late again.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Mustn't means it is forbidden, while don't have to means it is not necessary: You mustn't smoke here, but you don't have to stay."
      },
      {
        "id": "mg6-027-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She doesn't have to come if she is busy.\".",
        "answer": "This distinction is important because the two phrases have very different meanings. Mustn't is a strong prohibition; don't have to gives a choice.",
        "promptZh": "用一句话说明例句“She doesn't have to come if she is busy.”适用什么用法提示。",
        "answerZh": "参考答案：This distinction is important because the two phrases have very different meanings. Mustn't is a strong prohibition; don't have to gives a choice."
      },
      {
        "id": "mg6-027-ex5",
        "prompt": "Write one original sentence using Mustn't versus don't have to.",
        "answer": "A model answer is: We don't have to work on Sunday.",
        "promptZh": "用“Mustn't versus don't have to”写一个自己的英语句子。",
        "answerZh": "示范答案：We don't have to work on Sunday.（我们周日不必工作。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-028",
    "title": "Have to and has to",
    "titleZh": "have to/has to 结构",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Have to and has to express an obligation that comes from a rule or an external situation: I have to wear a uniform at work. Have to behaves like an ordinary verb, so it takes -s with he, she and it and uses do for questions and negatives. Learners often confuse this form with a similar one, so compare them carefully. Four short examples show the pattern at work. She has to finish the report by Friday. Do you have to leave so early? We have to book the tickets today. He doesn't have to attend the meeting. Each example uses familiar vocabulary so that the grammar is easy to see. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "have to/has to 结构。Have to behaves like an ordinary verb, so it takes -s with he, she and it and uses do for questions and negatives.\n\n例句：她必须在周五前完成报告。 你必须这么早走吗？ 我们今天必须订票。 他不必参加会议。",
    "examples": [
      "She has to finish the report by Friday.（她必须在周五前完成报告。）",
      "Do you have to leave so early?（你必须这么早走吗？）",
      "We have to book the tickets today.（我们今天必须订票。）",
      "He doesn't have to attend the meeting.（他不必参加会议。）"
    ],
    "exercises": [
      {
        "id": "mg6-028-ex1",
        "prompt": "Translate this sentence into Chinese: \"She has to finish the report by Friday.\"",
        "answer": "她必须在周五前完成报告。",
        "promptZh": "把这句话翻译成中文：“She has to finish the report by Friday.”",
        "answerZh": "参考译文：她必须在周五前完成报告。"
      },
      {
        "id": "mg6-028-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她必须在周五前完成报告。\"",
        "answer": "She has to finish the report by Friday.",
        "promptZh": "把这个中文句子翻译成英文：“她必须在周五前完成报告。”",
        "answerZh": "参考译文：She has to finish the report by Friday."
      },
      {
        "id": "mg6-028-ex3",
        "prompt": "Which rule does the example \"We have to book the tickets today.\" illustrate? Answer with the key grammatical point.",
        "answer": "Have to and has to express an obligation that comes from a rule or an external situation: I have to wear a uniform at work.",
        "promptZh": "例句“We have to book the tickets today.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Have to and has to express an obligation that comes from a rule or an external situation: I have to wear a uniform at work."
      },
      {
        "id": "mg6-028-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He doesn't have to attend the meeting.\".",
        "answer": "Have to behaves like an ordinary verb, so it takes -s with he, she and it and uses do for questions and negatives.",
        "promptZh": "用一句话说明例句“He doesn't have to attend the meeting.”适用什么用法提示。",
        "answerZh": "参考答案：Have to behaves like an ordinary verb, so it takes -s with he, she and it and uses do for questions and negatives."
      },
      {
        "id": "mg6-028-ex5",
        "prompt": "Write one original sentence using Have to and has to.",
        "answer": "A model answer is: Do you have to leave so early?",
        "promptZh": "用“Have to and has to”写一个自己的英语句子。",
        "answerZh": "示范答案：Do you have to leave so early?（你必须这么早走吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-029",
    "title": "Should for advice",
    "titleZh": "should 表建议",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Should gives advice or a recommendation: You should see a doctor if the pain continues. It is followed by the base form of the verb. Should is softer than must and does not express a strict rule. The negative should not means it is a bad idea. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. You should eat more vegetables. He should apologise for being rude. We should leave early to avoid traffic. She shouldn't stay up so late. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "should 表建议。Should is softer than must and does not express a strict rule. The negative should not means it is a bad idea.\n\n例句：你应该多吃蔬菜。 他应该为无礼道歉。 我们应早点走避开堵车。 她不该熬这么晚。",
    "examples": [
      "You should eat more vegetables.（你应该多吃蔬菜。）",
      "He should apologise for being rude.（他应该为无礼道歉。）",
      "We should leave early to avoid traffic.（我们应早点走避开堵车。）",
      "She shouldn't stay up so late.（她不该熬这么晚。）"
    ],
    "exercises": [
      {
        "id": "mg6-029-ex1",
        "prompt": "Translate this sentence into Chinese: \"You should eat more vegetables.\"",
        "answer": "你应该多吃蔬菜。",
        "promptZh": "把这句话翻译成中文：“You should eat more vegetables.”",
        "answerZh": "参考译文：你应该多吃蔬菜。"
      },
      {
        "id": "mg6-029-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你应该多吃蔬菜。\"",
        "answer": "You should eat more vegetables.",
        "promptZh": "把这个中文句子翻译成英文：“你应该多吃蔬菜。”",
        "answerZh": "参考译文：You should eat more vegetables."
      },
      {
        "id": "mg6-029-ex3",
        "prompt": "Which rule does the example \"We should leave early to avoid traffic.\" illustrate? Answer with the key grammatical point.",
        "answer": "Should gives advice or a recommendation: You should see a doctor if the pain continues. It is followed by the base form of the verb.",
        "promptZh": "例句“We should leave early to avoid traffic.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Should gives advice or a recommendation: You should see a doctor if the pain continues. It is followed by the base form of the verb."
      },
      {
        "id": "mg6-029-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She shouldn't stay up so late.\".",
        "answer": "Should is softer than must and does not express a strict rule. The negative should not means it is a bad idea.",
        "promptZh": "用一句话说明例句“She shouldn't stay up so late.”适用什么用法提示。",
        "answerZh": "参考答案：Should is softer than must and does not express a strict rule. The negative should not means it is a bad idea."
      },
      {
        "id": "mg6-029-ex5",
        "prompt": "Write one original sentence using Should for advice.",
        "answer": "A model answer is: He should apologise for being rude.",
        "promptZh": "用“Should for advice”写一个自己的英语句子。",
        "answerZh": "示范答案：He should apologise for being rude.（他应该为无礼道歉。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-030",
    "title": "Need to and needn't",
    "titleZh": "need to 与 needn't",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Need to expresses necessity and behaves like an ordinary verb: I need to finish my homework. Needn't is a modal form meaning it is not necessary, followed by a base form: You needn't worry. In modern English, don't need to is more common. Practise the form in a short answer before using it in a longer text. Four short examples show the pattern at work. I need to buy some milk. You needn't come if you are ill. She needs to see a dentist. We don't need to rush. Each example uses familiar vocabulary so that the grammar is easy to see. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "need to 与 needn't。Needn't is a modal form meaning it is not necessary, followed by a base form: You needn't worry. In modern English, don't need to is more common.\n\n例句：我需要买些牛奶。 你病了就不必来了。 她需要看牙医。 我们不必着急。",
    "examples": [
      "I need to buy some milk.（我需要买些牛奶。）",
      "You needn't come if you are ill.（你病了就不必来了。）",
      "She needs to see a dentist.（她需要看牙医。）",
      "We don't need to rush.（我们不必着急。）"
    ],
    "exercises": [
      {
        "id": "mg6-030-ex1",
        "prompt": "Translate this sentence into Chinese: \"I need to buy some milk.\"",
        "answer": "我需要买些牛奶。",
        "promptZh": "把这句话翻译成中文：“I need to buy some milk.”",
        "answerZh": "参考译文：我需要买些牛奶。"
      },
      {
        "id": "mg6-030-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我需要买些牛奶。\"",
        "answer": "I need to buy some milk.",
        "promptZh": "把这个中文句子翻译成英文：“我需要买些牛奶。”",
        "answerZh": "参考译文：I need to buy some milk."
      },
      {
        "id": "mg6-030-ex3",
        "prompt": "Which rule does the example \"She needs to see a dentist.\" illustrate? Answer with the key grammatical point.",
        "answer": "Need to expresses necessity and behaves like an ordinary verb: I need to finish my homework.",
        "promptZh": "例句“She needs to see a dentist.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Need to expresses necessity and behaves like an ordinary verb: I need to finish my homework."
      },
      {
        "id": "mg6-030-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We don't need to rush.\".",
        "answer": "Needn't is a modal form meaning it is not necessary, followed by a base form: You needn't worry. In modern English, don't need to is more common.",
        "promptZh": "用一句话说明例句“We don't need to rush.”适用什么用法提示。",
        "answerZh": "参考答案：Needn't is a modal form meaning it is not necessary, followed by a base form: You needn't worry. In modern English, don't need to is more common."
      },
      {
        "id": "mg6-030-ex5",
        "prompt": "Write one original sentence using Need to and needn't.",
        "answer": "A model answer is: You needn't come if you are ill.",
        "promptZh": "用“Need to and needn't”写一个自己的英语句子。",
        "answerZh": "示范答案：You needn't come if you are ill.（你病了就不必来了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-031",
    "title": "Be able to",
    "titleZh": "be able to 结构",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "Be able to expresses ability in tenses where can is not available: I was able to swim across the river. It is followed by a to-infinitive. Can is used for the present and could for a general past ability. Be able to is used for a single successful past action and for future and perfect forms. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. I was able to find the address online. She will be able to join us tomorrow. Has he been able to finish the work? We were not able to attend the meeting. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "be able to 结构。Can is used for the present and could for a general past ability. Be able to is used for a single successful past action and for future and perfect forms.\n\n例句：我在网上找到了地址。 她明天能加入我们。 他能完成工作吗？ 我们没能参加会议。",
    "examples": [
      "I was able to find the address online.（我在网上找到了地址。）",
      "She will be able to join us tomorrow.（她明天能加入我们。）",
      "Has he been able to finish the work?（他能完成工作吗？）",
      "We were not able to attend the meeting.（我们没能参加会议。）"
    ],
    "exercises": [
      {
        "id": "mg6-031-ex1",
        "prompt": "Translate this sentence into Chinese: \"I was able to find the address online.\"",
        "answer": "我在网上找到了地址。",
        "promptZh": "把这句话翻译成中文：“I was able to find the address online.”",
        "answerZh": "参考译文：我在网上找到了地址。"
      },
      {
        "id": "mg6-031-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我在网上找到了地址。\"",
        "answer": "I was able to find the address online.",
        "promptZh": "把这个中文句子翻译成英文：“我在网上找到了地址。”",
        "answerZh": "参考译文：I was able to find the address online."
      },
      {
        "id": "mg6-031-ex3",
        "prompt": "Which rule does the example \"Has he been able to finish the work?\" illustrate? Answer with the key grammatical point.",
        "answer": "Be able to expresses ability in tenses where can is not available: I was able to swim across the river. It is followed by a to-infinitive.",
        "promptZh": "例句“Has he been able to finish the work?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Be able to expresses ability in tenses where can is not available: I was able to swim across the river. It is followed by a to-infinitive."
      },
      {
        "id": "mg6-031-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We were not able to attend the meeting.\".",
        "answer": "Can is used for the present and could for a general past ability. Be able to is used for a single successful past action and for future and perfect forms.",
        "promptZh": "用一句话说明例句“We were not able to attend the meeting.”适用什么用法提示。",
        "answerZh": "参考答案：Can is used for the present and could for a general past ability. Be able to is used for a single successful past action and for future and perfect forms."
      },
      {
        "id": "mg6-031-ex5",
        "prompt": "Write one original sentence using Be able to.",
        "answer": "A model answer is: She will be able to join us tomorrow.",
        "promptZh": "用“Be able to”写一个自己的英语句子。",
        "answerZh": "示范答案：She will be able to join us tomorrow.（她明天能加入我们。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-032",
    "title": "Ought to and had better",
    "titleZh": "ought to 与 had better",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "Ought to expresses a moral duty or strong advice and is followed by a to-infinitive: You ought to tell the truth. Had better gives urgent advice and is followed by a bare infinitive. Ought to is similar to should but slightly stronger. Had better implies a possible bad result if the advice is not followed. This pattern is common in everyday English and in simple written work. Four short examples show the pattern at work. You ought to respect your elders. We ought to leave now. You had better take an umbrella. He had better not be late again. Each example uses familiar vocabulary so that the grammar is easy to see. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example.",
    "contentZh": "ought to 与 had better。Ought to is similar to should but slightly stronger. Had better implies a possible bad result if the advice is not followed.\n\n例句：你应该尊敬长辈。 我们该走了。 你最好带把伞。 他最好别再迟到。",
    "examples": [
      "You ought to respect your elders.（你应该尊敬长辈。）",
      "We ought to leave now.（我们该走了。）",
      "You had better take an umbrella.（你最好带把伞。）",
      "He had better not be late again.（他最好别再迟到。）"
    ],
    "exercises": [
      {
        "id": "mg6-032-ex1",
        "prompt": "Translate this sentence into Chinese: \"You ought to respect your elders.\"",
        "answer": "你应该尊敬长辈。",
        "promptZh": "把这句话翻译成中文：“You ought to respect your elders.”",
        "answerZh": "参考译文：你应该尊敬长辈。"
      },
      {
        "id": "mg6-032-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你应该尊敬长辈。\"",
        "answer": "You ought to respect your elders.",
        "promptZh": "把这个中文句子翻译成英文：“你应该尊敬长辈。”",
        "answerZh": "参考译文：You ought to respect your elders."
      },
      {
        "id": "mg6-032-ex3",
        "prompt": "Which rule does the example \"You had better take an umbrella.\" illustrate? Answer with the key grammatical point.",
        "answer": "Ought to expresses a moral duty or strong advice and is followed by a to-infinitive: You ought to tell the truth. Had better gives urgent advice and is followed by a bare infinitive.",
        "promptZh": "例句“You had better take an umbrella.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Ought to expresses a moral duty or strong advice and is followed by a to-infinitive: You ought to tell the truth. Had better gives urgent advice and is followed by a bare infinitive."
      },
      {
        "id": "mg6-032-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He had better not be late again.\".",
        "answer": "Ought to is similar to should but slightly stronger. Had better implies a possible bad result if the advice is not followed.",
        "promptZh": "用一句话说明例句“He had better not be late again.”适用什么用法提示。",
        "answerZh": "参考答案：Ought to is similar to should but slightly stronger. Had better implies a possible bad result if the advice is not followed."
      },
      {
        "id": "mg6-032-ex5",
        "prompt": "Write one original sentence using Ought to and had better.",
        "answer": "A model answer is: We ought to leave now.",
        "promptZh": "用“Ought to and had better”写一个自己的英语句子。",
        "answerZh": "示范答案：We ought to leave now.（我们该走了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-033",
    "title": "Countable and uncountable nouns",
    "titleZh": "可数与不可数名词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Countable nouns can be counted and have a plural form: a book, two books. Uncountable nouns such as water and information do not take a or an and have no plural form. Some nouns can be both, with a change of meaning: a coffee means a cup of coffee, while coffee is the drink in general. Learners often confuse this form with a similar one, so compare them carefully. Four short examples show the pattern at work. I bought three books at the shop. We need some water and bread. She gave me useful information. Would you like a coffee? Each example uses familiar vocabulary so that the grammar is easy to see. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "可数与不可数名词。Some nouns can be both, with a change of meaning: a coffee means a cup of coffee, while coffee is the drink in general.\n\n例句：我在店里买了三本书。 我们需要一些水和面包。 她给了我有用的信息。 你想喝杯咖啡吗？",
    "examples": [
      "I bought three books at the shop.（我在店里买了三本书。）",
      "We need some water and bread.（我们需要一些水和面包。）",
      "She gave me useful information.（她给了我有用的信息。）",
      "Would you like a coffee?（你想喝杯咖啡吗？）"
    ],
    "exercises": [
      {
        "id": "mg6-033-ex1",
        "prompt": "Translate this sentence into Chinese: \"I bought three books at the shop.\"",
        "answer": "我在店里买了三本书。",
        "promptZh": "把这句话翻译成中文：“I bought three books at the shop.”",
        "answerZh": "参考译文：我在店里买了三本书。"
      },
      {
        "id": "mg6-033-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我在店里买了三本书。\"",
        "answer": "I bought three books at the shop.",
        "promptZh": "把这个中文句子翻译成英文：“我在店里买了三本书。”",
        "answerZh": "参考译文：I bought three books at the shop."
      },
      {
        "id": "mg6-033-ex3",
        "prompt": "Which rule does the example \"She gave me useful information.\" illustrate? Answer with the key grammatical point.",
        "answer": "Countable nouns can be counted and have a plural form: a book, two books. Uncountable nouns such as water and information do not take a or an and have no plural form.",
        "promptZh": "例句“She gave me useful information.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Countable nouns can be counted and have a plural form: a book, two books. Uncountable nouns such as water and information do not take a or an and have no plural form."
      },
      {
        "id": "mg6-033-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Would you like a coffee?\".",
        "answer": "Some nouns can be both, with a change of meaning: a coffee means a cup of coffee, while coffee is the drink in general.",
        "promptZh": "用一句话说明例句“Would you like a coffee?”适用什么用法提示。",
        "answerZh": "参考答案：Some nouns can be both, with a change of meaning: a coffee means a cup of coffee, while coffee is the drink in general."
      },
      {
        "id": "mg6-033-ex5",
        "prompt": "Write one original sentence using Countable and uncountable nouns.",
        "answer": "A model answer is: We need some water and bread.",
        "promptZh": "用“Countable and uncountable nouns”写一个自己的英语句子。",
        "answerZh": "示范答案：We need some water and bread.（我们需要一些水和面包。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-034",
    "title": "Regular plurals",
    "titleZh": "规则名词复数",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Most nouns form the plural by adding -s: cat, cats. Nouns ending in s, sh, ch or x add -es: bus, buses, box, boxes. Nouns ending in a consonant plus y change y to ies: city, cities. Nouns ending in a vowel plus y simply add s: day, days. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. There are two cats in the garden. We took three buses to the stadium. The city has many libraries. They enjoyed the holidays at the beach. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "规则名词复数。Nouns ending in a consonant plus y change y to ies: city, cities. Nouns ending in a vowel plus y simply add s: day, days.\n\n例句：花园里有两只猫。 我们坐了三辆公交去体育场。 这座城市有很多图书馆。 他们在海滩度过了假期。",
    "examples": [
      "There are two cats in the garden.（花园里有两只猫。）",
      "We took three buses to the stadium.（我们坐了三辆公交去体育场。）",
      "The city has many libraries.（这座城市有很多图书馆。）",
      "They enjoyed the holidays at the beach.（他们在海滩度过了假期。）"
    ],
    "exercises": [
      {
        "id": "mg6-034-ex1",
        "prompt": "Translate this sentence into Chinese: \"There are two cats in the garden.\"",
        "answer": "花园里有两只猫。",
        "promptZh": "把这句话翻译成中文：“There are two cats in the garden.”",
        "answerZh": "参考译文：花园里有两只猫。"
      },
      {
        "id": "mg6-034-ex2",
        "prompt": "Translate this Chinese sentence into English: \"花园里有两只猫。\"",
        "answer": "There are two cats in the garden.",
        "promptZh": "把这个中文句子翻译成英文：“花园里有两只猫。”",
        "answerZh": "参考译文：There are two cats in the garden."
      },
      {
        "id": "mg6-034-ex3",
        "prompt": "Which rule does the example \"The city has many libraries.\" illustrate? Answer with the key grammatical point.",
        "answer": "Most nouns form the plural by adding -s: cat, cats. Nouns ending in s, sh, ch or x add -es: bus, buses, box, boxes.",
        "promptZh": "例句“The city has many libraries.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Most nouns form the plural by adding -s: cat, cats. Nouns ending in s, sh, ch or x add -es: bus, buses, box, boxes."
      },
      {
        "id": "mg6-034-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They enjoyed the holidays at the beach.\".",
        "answer": "Nouns ending in a consonant plus y change y to ies: city, cities. Nouns ending in a vowel plus y simply add s: day, days.",
        "promptZh": "用一句话说明例句“They enjoyed the holidays at the beach.”适用什么用法提示。",
        "answerZh": "参考答案：Nouns ending in a consonant plus y change y to ies: city, cities. Nouns ending in a vowel plus y simply add s: day, days."
      },
      {
        "id": "mg6-034-ex5",
        "prompt": "Write one original sentence using Regular plurals.",
        "answer": "A model answer is: We took three buses to the stadium.",
        "promptZh": "用“Regular plurals”写一个自己的英语句子。",
        "answerZh": "示范答案：We took three buses to the stadium.（我们坐了三辆公交去体育场。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-035",
    "title": "Irregular plurals",
    "titleZh": "不规则名词复数",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Some nouns form the plural in irregular ways: child, children; man, men; woman, women; foot, feet; mouse, mice. A few nouns have the same form in the singular and plural, such as sheep and fish. These forms must be learned individually. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. There are five children in the room. Two men were waiting outside. She bought three pairs of shoes. The sheep are in the field. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "不规则名词复数。A few nouns have the same form in the singular and plural, such as sheep and fish. These forms must be learned individually.\n\n例句：房间里有五个孩子。 两个男人在外面等。 她买了三双鞋。 羊在田野里。",
    "examples": [
      "There are five children in the room.（房间里有五个孩子。）",
      "Two men were waiting outside.（两个男人在外面等。）",
      "She bought three pairs of shoes.（她买了三双鞋。）",
      "The sheep are in the field.（羊在田野里。）"
    ],
    "exercises": [
      {
        "id": "mg6-035-ex1",
        "prompt": "Translate this sentence into Chinese: \"There are five children in the room.\"",
        "answer": "房间里有五个孩子。",
        "promptZh": "把这句话翻译成中文：“There are five children in the room.”",
        "answerZh": "参考译文：房间里有五个孩子。"
      },
      {
        "id": "mg6-035-ex2",
        "prompt": "Translate this Chinese sentence into English: \"房间里有五个孩子。\"",
        "answer": "There are five children in the room.",
        "promptZh": "把这个中文句子翻译成英文：“房间里有五个孩子。”",
        "answerZh": "参考译文：There are five children in the room."
      },
      {
        "id": "mg6-035-ex3",
        "prompt": "Which rule does the example \"She bought three pairs of shoes.\" illustrate? Answer with the key grammatical point.",
        "answer": "Some nouns form the plural in irregular ways: child, children; man, men; woman, women; foot, feet; mouse, mice.",
        "promptZh": "例句“She bought three pairs of shoes.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Some nouns form the plural in irregular ways: child, children; man, men; woman, women; foot, feet; mouse, mice."
      },
      {
        "id": "mg6-035-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The sheep are in the field.\".",
        "answer": "A few nouns have the same form in the singular and plural, such as sheep and fish. These forms must be learned individually.",
        "promptZh": "用一句话说明例句“The sheep are in the field.”适用什么用法提示。",
        "answerZh": "参考答案：A few nouns have the same form in the singular and plural, such as sheep and fish. These forms must be learned individually."
      },
      {
        "id": "mg6-035-ex5",
        "prompt": "Write one original sentence using Irregular plurals.",
        "answer": "A model answer is: Two men were waiting outside.",
        "promptZh": "用“Irregular plurals”写一个自己的英语句子。",
        "answerZh": "示范答案：Two men were waiting outside.（两个男人在外面等。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-036",
    "title": "A and an",
    "titleZh": "a 与 an",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "A or an is used before a singular countable noun when it is mentioned for the first time. Use an before a vowel sound: an apple, an hour, but a university. The choice depends on the sound, not the letter. An hour begins with a vowel sound because the h is silent. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. I have an apple in my bag. She is a doctor at the local hospital. It took an hour to get there. He studies at a university in Canada. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "a 与 an。The choice depends on the sound, not the letter. An hour begins with a vowel sound because the h is silent.\n\n例句：我包里有一个苹果。 她是当地医院的医生。 到那里花了一小时。 他在加拿大一所大学学习。",
    "examples": [
      "I have an apple in my bag.（我包里有一个苹果。）",
      "She is a doctor at the local hospital.（她是当地医院的医生。）",
      "It took an hour to get there.（到那里花了一小时。）",
      "He studies at a university in Canada.（他在加拿大一所大学学习。）"
    ],
    "exercises": [
      {
        "id": "mg6-036-ex1",
        "prompt": "Translate this sentence into Chinese: \"I have an apple in my bag.\"",
        "answer": "我包里有一个苹果。",
        "promptZh": "把这句话翻译成中文：“I have an apple in my bag.”",
        "answerZh": "参考译文：我包里有一个苹果。"
      },
      {
        "id": "mg6-036-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我包里有一个苹果。\"",
        "answer": "I have an apple in my bag.",
        "promptZh": "把这个中文句子翻译成英文：“我包里有一个苹果。”",
        "answerZh": "参考译文：I have an apple in my bag."
      },
      {
        "id": "mg6-036-ex3",
        "prompt": "Which rule does the example \"It took an hour to get there.\" illustrate? Answer with the key grammatical point.",
        "answer": "A or an is used before a singular countable noun when it is mentioned for the first time. Use an before a vowel sound: an apple, an hour, but a university.",
        "promptZh": "例句“It took an hour to get there.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A or an is used before a singular countable noun when it is mentioned for the first time. Use an before a vowel sound: an apple, an hour, but a university."
      },
      {
        "id": "mg6-036-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He studies at a university in Canada.\".",
        "answer": "The choice depends on the sound, not the letter. An hour begins with a vowel sound because the h is silent.",
        "promptZh": "用一句话说明例句“He studies at a university in Canada.”适用什么用法提示。",
        "answerZh": "参考答案：The choice depends on the sound, not the letter. An hour begins with a vowel sound because the h is silent."
      },
      {
        "id": "mg6-036-ex5",
        "prompt": "Write one original sentence using A and an.",
        "answer": "A model answer is: She is a doctor at the local hospital.",
        "promptZh": "用“A and an”写一个自己的英语句子。",
        "answerZh": "示范答案：She is a doctor at the local hospital.（她是当地医院的医生。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-037",
    "title": "The definite article",
    "titleZh": "定冠词 the",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "The is used when the listener knows which thing is meant, often because it has already been mentioned: I bought a book. The book is interesting. The is also used with unique things such as the sun and with superlatives such as the best day. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. I bought a pen and the pen is blue. The sun was shining brightly. She is the best student in the class. The room was very cold. Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text.",
    "contentZh": "定冠词 the。The is also used with unique things such as the sun and with superlatives such as the best day.\n\n例句：我买了一支笔，那支笔是蓝色的。 阳光灿烂。 她是班上最好的学生。 房间很冷。",
    "examples": [
      "I bought a pen and the pen is blue.（我买了一支笔，那支笔是蓝色的。）",
      "The sun was shining brightly.（阳光灿烂。）",
      "She is the best student in the class.（她是班上最好的学生。）",
      "The room was very cold.（房间很冷。）"
    ],
    "exercises": [
      {
        "id": "mg6-037-ex1",
        "prompt": "Translate this sentence into Chinese: \"I bought a pen and the pen is blue.\"",
        "answer": "我买了一支笔，那支笔是蓝色的。",
        "promptZh": "把这句话翻译成中文：“I bought a pen and the pen is blue.”",
        "answerZh": "参考译文：我买了一支笔，那支笔是蓝色的。"
      },
      {
        "id": "mg6-037-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我买了一支笔，那支笔是蓝色的。\"",
        "answer": "I bought a pen and the pen is blue.",
        "promptZh": "把这个中文句子翻译成英文：“我买了一支笔，那支笔是蓝色的。”",
        "answerZh": "参考译文：I bought a pen and the pen is blue."
      },
      {
        "id": "mg6-037-ex3",
        "prompt": "Which rule does the example \"She is the best student in the class.\" illustrate? Answer with the key grammatical point.",
        "answer": "The is used when the listener knows which thing is meant, often because it has already been mentioned: I bought a book. The book is interesting.",
        "promptZh": "例句“She is the best student in the class.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：The is used when the listener knows which thing is meant, often because it has already been mentioned: I bought a book. The book is interesting."
      },
      {
        "id": "mg6-037-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The room was very cold.\".",
        "answer": "The is also used with unique things such as the sun and with superlatives such as the best day.",
        "promptZh": "用一句话说明例句“The room was very cold.”适用什么用法提示。",
        "answerZh": "参考答案：The is also used with unique things such as the sun and with superlatives such as the best day."
      },
      {
        "id": "mg6-037-ex5",
        "prompt": "Write one original sentence using The definite article.",
        "answer": "A model answer is: The sun was shining brightly.",
        "promptZh": "用“The definite article”写一个自己的英语句子。",
        "answerZh": "示范答案：The sun was shining brightly.（阳光灿烂。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-038",
    "title": "No article with general plurals",
    "titleZh": "泛指复数不用冠词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "When speaking about things in general, use a plural noun without the: Dogs are friendly animals. Do not add the when no particular group is meant. Uncountable nouns also take no article in general statements: Music helps people relax. Use a or an only for a single countable item. This pattern is common in everyday English and in simple written work. Four short examples show the pattern at work. Cats sleep for many hours a day. Music can change your mood. I like apples but not bananas. Water is essential for life. Each example uses familiar vocabulary so that the grammar is easy to see. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example.",
    "contentZh": "泛指复数不用冠词。Uncountable nouns also take no article in general statements: Music helps people relax. Use a or an only for a single countable item.\n\n例句：猫一天睡很多小时。 音乐能改变心情。 我喜欢苹果但不喜欢香蕉。 水对生命至关重要。",
    "examples": [
      "Cats sleep for many hours a day.（猫一天睡很多小时。）",
      "Music can change your mood.（音乐能改变心情。）",
      "I like apples but not bananas.（我喜欢苹果但不喜欢香蕉。）",
      "Water is essential for life.（水对生命至关重要。）"
    ],
    "exercises": [
      {
        "id": "mg6-038-ex1",
        "prompt": "Translate this sentence into Chinese: \"Cats sleep for many hours a day.\"",
        "answer": "猫一天睡很多小时。",
        "promptZh": "把这句话翻译成中文：“Cats sleep for many hours a day.”",
        "answerZh": "参考译文：猫一天睡很多小时。"
      },
      {
        "id": "mg6-038-ex2",
        "prompt": "Translate this Chinese sentence into English: \"猫一天睡很多小时。\"",
        "answer": "Cats sleep for many hours a day.",
        "promptZh": "把这个中文句子翻译成英文：“猫一天睡很多小时。”",
        "answerZh": "参考译文：Cats sleep for many hours a day."
      },
      {
        "id": "mg6-038-ex3",
        "prompt": "Which rule does the example \"I like apples but not bananas.\" illustrate? Answer with the key grammatical point.",
        "answer": "When speaking about things in general, use a plural noun without the: Dogs are friendly animals. Do not add the when no particular group is meant.",
        "promptZh": "例句“I like apples but not bananas.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：When speaking about things in general, use a plural noun without the: Dogs are friendly animals. Do not add the when no particular group is meant."
      },
      {
        "id": "mg6-038-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Water is essential for life.\".",
        "answer": "Uncountable nouns also take no article in general statements: Music helps people relax. Use a or an only for a single countable item.",
        "promptZh": "用一句话说明例句“Water is essential for life.”适用什么用法提示。",
        "answerZh": "参考答案：Uncountable nouns also take no article in general statements: Music helps people relax. Use a or an only for a single countable item."
      },
      {
        "id": "mg6-038-ex5",
        "prompt": "Write one original sentence using No article with general plurals.",
        "answer": "A model answer is: Music can change your mood.",
        "promptZh": "用“No article with general plurals”写一个自己的英语句子。",
        "answerZh": "示范答案：Music can change your mood.（音乐能改变心情。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-039",
    "title": "Some and any",
    "titleZh": "some 与 any",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Some is normally used in positive sentences, and any in questions and negatives: I have some money. Do you have any money? Some can also be used in an offer or request, as in Would you like some tea? Any can mean it does not matter which when used in positive sentences. Learners often confuse this form with a similar one, so compare them carefully. Four short examples show the pattern at work. I would like some tea, please. Do you have any brothers or sisters? There isn't any milk left. Can I have some water? Each example uses familiar vocabulary so that the grammar is easy to see. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "some 与 any。Some can also be used in an offer or request, as in Would you like some tea? Any can mean it does not matter which when used in positive sentences.\n\n例句：我想要些茶。 你有兄弟姐妹吗？ 没有牛奶了。 能给我些水吗？",
    "examples": [
      "I would like some tea, please.（我想要些茶。）",
      "Do you have any brothers or sisters?（你有兄弟姐妹吗？）",
      "There isn't any milk left.（没有牛奶了。）",
      "Can I have some water?（能给我些水吗？）"
    ],
    "exercises": [
      {
        "id": "mg6-039-ex1",
        "prompt": "Translate this sentence into Chinese: \"I would like some tea, please.\"",
        "answer": "我想要些茶。",
        "promptZh": "把这句话翻译成中文：“I would like some tea, please.”",
        "answerZh": "参考译文：我想要些茶。"
      },
      {
        "id": "mg6-039-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我想要些茶。\"",
        "answer": "I would like some tea, please.",
        "promptZh": "把这个中文句子翻译成英文：“我想要些茶。”",
        "answerZh": "参考译文：I would like some tea, please."
      },
      {
        "id": "mg6-039-ex3",
        "prompt": "Which rule does the example \"There isn't any milk left.\" illustrate? Answer with the key grammatical point.",
        "answer": "Some is normally used in positive sentences, and any in questions and negatives: I have some money. Do you have any money?",
        "promptZh": "例句“There isn't any milk left.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Some is normally used in positive sentences, and any in questions and negatives: I have some money. Do you have any money?"
      },
      {
        "id": "mg6-039-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Can I have some water?\".",
        "answer": "Some can also be used in an offer or request, as in Would you like some tea? Any can mean it does not matter which when used in positive sentences.",
        "promptZh": "用一句话说明例句“Can I have some water?”适用什么用法提示。",
        "answerZh": "参考答案：Some can also be used in an offer or request, as in Would you like some tea? Any can mean it does not matter which when used in positive sentences."
      },
      {
        "id": "mg6-039-ex5",
        "prompt": "Write one original sentence using Some and any.",
        "answer": "A model answer is: Do you have any brothers or sisters?",
        "promptZh": "用“Some and any”写一个自己的英语句子。",
        "answerZh": "示范答案：Do you have any brothers or sisters?（你有兄弟姐妹吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-040",
    "title": "Much many and a lot of",
    "titleZh": "much/many/a lot of",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Much is used with uncountable nouns, and many with countable plurals: much water, many books. A lot of can be used with both. In questions and negatives, much and many are common, but in positive sentences a lot of usually sounds more natural. A short exercise is the best way to check whether the pattern is clear. Four short examples show the pattern at work. How much water do you need? There are many people in the hall. I have a lot of friends at school. We don't have much time left. Each example uses familiar vocabulary so that the grammar is easy to see. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations.",
    "contentZh": "much/many/a lot of。In questions and negatives, much and many are common, but in positive sentences a lot of usually sounds more natural.\n\n例句：你需要多少水？ 大厅里有很多人。 我在学校有很多朋友。 我们剩下的时间不多了。",
    "examples": [
      "How much water do you need?（你需要多少水？）",
      "There are many people in the hall.（大厅里有很多人。）",
      "I have a lot of friends at school.（我在学校有很多朋友。）",
      "We don't have much time left.（我们剩下的时间不多了。）"
    ],
    "exercises": [
      {
        "id": "mg6-040-ex1",
        "prompt": "Translate this sentence into Chinese: \"How much water do you need?\"",
        "answer": "你需要多少水？",
        "promptZh": "把这句话翻译成中文：“How much water do you need?”",
        "answerZh": "参考译文：你需要多少水？"
      },
      {
        "id": "mg6-040-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你需要多少水？\"",
        "answer": "How much water do you need?",
        "promptZh": "把这个中文句子翻译成英文：“你需要多少水？”",
        "answerZh": "参考译文：How much water do you need?"
      },
      {
        "id": "mg6-040-ex3",
        "prompt": "Which rule does the example \"I have a lot of friends at school.\" illustrate? Answer with the key grammatical point.",
        "answer": "Much is used with uncountable nouns, and many with countable plurals: much water, many books. A lot of can be used with both.",
        "promptZh": "例句“I have a lot of friends at school.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Much is used with uncountable nouns, and many with countable plurals: much water, many books. A lot of can be used with both."
      },
      {
        "id": "mg6-040-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We don't have much time left.\".",
        "answer": "In questions and negatives, much and many are common, but in positive sentences a lot of usually sounds more natural.",
        "promptZh": "用一句话说明例句“We don't have much time left.”适用什么用法提示。",
        "answerZh": "参考答案：In questions and negatives, much and many are common, but in positive sentences a lot of usually sounds more natural."
      },
      {
        "id": "mg6-040-ex5",
        "prompt": "Write one original sentence using Much many and a lot of.",
        "answer": "A model answer is: There are many people in the hall.",
        "promptZh": "用“Much many and a lot of”写一个自己的英语句子。",
        "answerZh": "示范答案：There are many people in the hall.（大厅里有很多人。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-041",
    "title": "A few few a little little",
    "titleZh": "a few/few/a little/little",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "A few and a little mean a small amount and are positive in sense. Few and little mean almost none and are negative in sense. A few is used with countable plurals, and a little with uncountable nouns. Few and little follow the same pattern but carry a negative judgement. A short exercise is the best way to check whether the pattern is clear. Four short examples show the pattern at work. I have a few friends in the city. Few people came to the meeting. She added a little sugar to the tea. There is little time to decide. Each example uses familiar vocabulary so that the grammar is easy to see. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text.",
    "contentZh": "a few/few/a little/little。A few is used with countable plurals, and a little with uncountable nouns. Few and little follow the same pattern but carry a negative judgement.\n\n例句：我在城里有几个朋友。 很少有人来开会。 她往茶里加了点糖。 几乎没时间决定了。",
    "examples": [
      "I have a few friends in the city.（我在城里有几个朋友。）",
      "Few people came to the meeting.（很少有人来开会。）",
      "She added a little sugar to the tea.（她往茶里加了点糖。）",
      "There is little time to decide.（几乎没时间决定了。）"
    ],
    "exercises": [
      {
        "id": "mg6-041-ex1",
        "prompt": "Translate this sentence into Chinese: \"I have a few friends in the city.\"",
        "answer": "我在城里有几个朋友。",
        "promptZh": "把这句话翻译成中文：“I have a few friends in the city.”",
        "answerZh": "参考译文：我在城里有几个朋友。"
      },
      {
        "id": "mg6-041-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我在城里有几个朋友。\"",
        "answer": "I have a few friends in the city.",
        "promptZh": "把这个中文句子翻译成英文：“我在城里有几个朋友。”",
        "answerZh": "参考译文：I have a few friends in the city."
      },
      {
        "id": "mg6-041-ex3",
        "prompt": "Which rule does the example \"She added a little sugar to the tea.\" illustrate? Answer with the key grammatical point.",
        "answer": "A few and a little mean a small amount and are positive in sense. Few and little mean almost none and are negative in sense.",
        "promptZh": "例句“She added a little sugar to the tea.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A few and a little mean a small amount and are positive in sense. Few and little mean almost none and are negative in sense."
      },
      {
        "id": "mg6-041-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"There is little time to decide.\".",
        "answer": "A few is used with countable plurals, and a little with uncountable nouns. Few and little follow the same pattern but carry a negative judgement.",
        "promptZh": "用一句话说明例句“There is little time to decide.”适用什么用法提示。",
        "answerZh": "参考答案：A few is used with countable plurals, and a little with uncountable nouns. Few and little follow the same pattern but carry a negative judgement."
      },
      {
        "id": "mg6-041-ex5",
        "prompt": "Write one original sentence using A few few a little little.",
        "answer": "A model answer is: Few people came to the meeting.",
        "promptZh": "用“A few few a little little”写一个自己的英语句子。",
        "answerZh": "示范答案：Few people came to the meeting.（很少有人来开会。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-042",
    "title": "Demonstratives",
    "titleZh": "this/that/these/those",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "This and that refer to one thing, while these and those refer to more than one. This and these refer to a thing near, and that and those to a thing farther away. Demonstratives can stand alone or before a noun: This book is mine, or This is mine. The examples show the same rule in several familiar situations. Four short examples show the pattern at work. This shirt is too small for me. Those houses are very old. These are my favourite songs. That was a difficult question. Each example uses familiar vocabulary so that the grammar is easy to see. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "this/that/these/those。Demonstratives can stand alone or before a noun: This book is mine, or This is mine.\n\n例句：这件衬衫对我太小了。 那些房子很旧。 这些是我最喜欢的歌。 那是个难题。",
    "examples": [
      "This shirt is too small for me.（这件衬衫对我太小了。）",
      "Those houses are very old.（那些房子很旧。）",
      "These are my favourite songs.（这些是我最喜欢的歌。）",
      "That was a difficult question.（那是个难题。）"
    ],
    "exercises": [
      {
        "id": "mg6-042-ex1",
        "prompt": "Translate this sentence into Chinese: \"This shirt is too small for me.\"",
        "answer": "这件衬衫对我太小了。",
        "promptZh": "把这句话翻译成中文：“This shirt is too small for me.”",
        "answerZh": "参考译文：这件衬衫对我太小了。"
      },
      {
        "id": "mg6-042-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这件衬衫对我太小了。\"",
        "answer": "This shirt is too small for me.",
        "promptZh": "把这个中文句子翻译成英文：“这件衬衫对我太小了。”",
        "answerZh": "参考译文：This shirt is too small for me."
      },
      {
        "id": "mg6-042-ex3",
        "prompt": "Which rule does the example \"These are my favourite songs.\" illustrate? Answer with the key grammatical point.",
        "answer": "This and that refer to one thing, while these and those refer to more than one. This and these refer to a thing near, and that and those to a thing farther away.",
        "promptZh": "例句“These are my favourite songs.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：This and that refer to one thing, while these and those refer to more than one. This and these refer to a thing near, and that and those to a thing farther away."
      },
      {
        "id": "mg6-042-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"That was a difficult question.\".",
        "answer": "Demonstratives can stand alone or before a noun: This book is mine, or This is mine.",
        "promptZh": "用一句话说明例句“That was a difficult question.”适用什么用法提示。",
        "answerZh": "参考答案：Demonstratives can stand alone or before a noun: This book is mine, or This is mine."
      },
      {
        "id": "mg6-042-ex5",
        "prompt": "Write one original sentence using Demonstratives.",
        "answer": "A model answer is: Those houses are very old.",
        "promptZh": "用“Demonstratives”写一个自己的英语句子。",
        "answerZh": "示范答案：Those houses are very old.（那些房子很旧。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-043",
    "title": "Possessive adjectives and pronouns",
    "titleZh": "形容词性与名词性物主代词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Possessive adjectives such as my, your and her go before a noun: my book. Possessive pronouns such as mine, yours and hers replace the noun: The book is mine. Never add an apostrophe to its. Its means belonging to it, while it's means it is or it has. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. This is my seat, and that one is yours. Her car is newer than mine. The cat washed its face. Is this bag yours or theirs? Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "形容词性与名词性物主代词。Never add an apostrophe to its. Its means belonging to it, while it's means it is or it has.\n\n例句：这是我的座位，那个是你的。 她的车比我的新。 猫洗了脸。 这包是你的还是他们的？",
    "examples": [
      "This is my seat, and that one is yours.（这是我的座位，那个是你的。）",
      "Her car is newer than mine.（她的车比我的新。）",
      "The cat washed its face.（猫洗了脸。）",
      "Is this bag yours or theirs?（这包是你的还是他们的？）"
    ],
    "exercises": [
      {
        "id": "mg6-043-ex1",
        "prompt": "Translate this sentence into Chinese: \"This is my seat, and that one is yours.\"",
        "answer": "这是我的座位，那个是你的。",
        "promptZh": "把这句话翻译成中文：“This is my seat, and that one is yours.”",
        "answerZh": "参考译文：这是我的座位，那个是你的。"
      },
      {
        "id": "mg6-043-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这是我的座位，那个是你的。\"",
        "answer": "This is my seat, and that one is yours.",
        "promptZh": "把这个中文句子翻译成英文：“这是我的座位，那个是你的。”",
        "answerZh": "参考译文：This is my seat, and that one is yours."
      },
      {
        "id": "mg6-043-ex3",
        "prompt": "Which rule does the example \"The cat washed its face.\" illustrate? Answer with the key grammatical point.",
        "answer": "Possessive adjectives such as my, your and her go before a noun: my book. Possessive pronouns such as mine, yours and hers replace the noun: The book is mine.",
        "promptZh": "例句“The cat washed its face.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Possessive adjectives such as my, your and her go before a noun: my book. Possessive pronouns such as mine, yours and hers replace the noun: The book is mine."
      },
      {
        "id": "mg6-043-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Is this bag yours or theirs?\".",
        "answer": "Never add an apostrophe to its. Its means belonging to it, while it's means it is or it has.",
        "promptZh": "用一句话说明例句“Is this bag yours or theirs?”适用什么用法提示。",
        "answerZh": "参考答案：Never add an apostrophe to its. Its means belonging to it, while it's means it is or it has."
      },
      {
        "id": "mg6-043-ex5",
        "prompt": "Write one original sentence using Possessive adjectives and pronouns.",
        "answer": "A model answer is: Her car is newer than mine.",
        "promptZh": "用“Possessive adjectives and pronouns”写一个自己的英语句子。",
        "answerZh": "示范答案：Her car is newer than mine.（她的车比我的新。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-044",
    "title": "Possessive with apostrophe s",
    "titleZh": "名词所有格 's",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "To show possession, add 's to a singular noun: my brother's car. With a plural noun ending in s, add only an apostrophe: my brothers' room. For irregular plurals that do not end in s, add 's: children's toys. Use of for most inanimate things: the door of the house. A short exercise is the best way to check whether the pattern is clear. Four short examples show the pattern at work. This is my sister's notebook. The students' books are on the desk. The children's toys were scattered. We live at the end of the street. Each example uses familiar vocabulary so that the grammar is easy to see. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text.",
    "contentZh": "名词所有格 's。For irregular plurals that do not end in s, add 's: children's toys. Use of for most inanimate things: the door of the house.\n\n例句：这是我姐姐的笔记本。 学生们的书在桌上。 孩子们的玩具散落一地。 我们住在街的尽头。",
    "examples": [
      "This is my sister's notebook.（这是我姐姐的笔记本。）",
      "The students' books are on the desk.（学生们的书在桌上。）",
      "The children's toys were scattered.（孩子们的玩具散落一地。）",
      "We live at the end of the street.（我们住在街的尽头。）"
    ],
    "exercises": [
      {
        "id": "mg6-044-ex1",
        "prompt": "Translate this sentence into Chinese: \"This is my sister's notebook.\"",
        "answer": "这是我姐姐的笔记本。",
        "promptZh": "把这句话翻译成中文：“This is my sister's notebook.”",
        "answerZh": "参考译文：这是我姐姐的笔记本。"
      },
      {
        "id": "mg6-044-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这是我姐姐的笔记本。\"",
        "answer": "This is my sister's notebook.",
        "promptZh": "把这个中文句子翻译成英文：“这是我姐姐的笔记本。”",
        "answerZh": "参考译文：This is my sister's notebook."
      },
      {
        "id": "mg6-044-ex3",
        "prompt": "Which rule does the example \"The children's toys were scattered.\" illustrate? Answer with the key grammatical point.",
        "answer": "To show possession, add 's to a singular noun: my brother's car. With a plural noun ending in s, add only an apostrophe: my brothers' room.",
        "promptZh": "例句“The children's toys were scattered.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：To show possession, add 's to a singular noun: my brother's car. With a plural noun ending in s, add only an apostrophe: my brothers' room."
      },
      {
        "id": "mg6-044-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We live at the end of the street.\".",
        "answer": "For irregular plurals that do not end in s, add 's: children's toys. Use of for most inanimate things: the door of the house.",
        "promptZh": "用一句话说明例句“We live at the end of the street.”适用什么用法提示。",
        "answerZh": "参考答案：For irregular plurals that do not end in s, add 's: children's toys. Use of for most inanimate things: the door of the house."
      },
      {
        "id": "mg6-044-ex5",
        "prompt": "Write one original sentence using Possessive with apostrophe s.",
        "answer": "A model answer is: The students' books are on the desk.",
        "promptZh": "用“Possessive with apostrophe s”写一个自己的英语句子。",
        "answerZh": "示范答案：The students' books are on the desk.（学生们的书在桌上。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-045",
    "title": "Subject and object pronouns",
    "titleZh": "主格与宾格代词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Subject pronouns such as I, he and they perform the action, while object pronouns such as me, him and them receive it: She helped me. Object pronouns follow a preposition or a verb: with us, thank you, I saw him. This pattern is common in everyday English and in simple written work. Four short examples show the pattern at work. He invited me to the concert. We saw them in the park. Please give this to her. They often help us with the shopping. Each example uses familiar vocabulary so that the grammar is easy to see. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully.",
    "contentZh": "主格与宾格代词。Object pronouns follow a preposition or a verb: with us, thank you, I saw him.\n\n例句：他邀请我去音乐会。 我们在公园看到了他们。 请把这个给她。 他们常帮我们买东西。",
    "examples": [
      "He invited me to the concert.（他邀请我去音乐会。）",
      "We saw them in the park.（我们在公园看到了他们。）",
      "Please give this to her.（请把这个给她。）",
      "They often help us with the shopping.（他们常帮我们买东西。）"
    ],
    "exercises": [
      {
        "id": "mg6-045-ex1",
        "prompt": "Translate this sentence into Chinese: \"He invited me to the concert.\"",
        "answer": "他邀请我去音乐会。",
        "promptZh": "把这句话翻译成中文：“He invited me to the concert.”",
        "answerZh": "参考译文：他邀请我去音乐会。"
      },
      {
        "id": "mg6-045-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他邀请我去音乐会。\"",
        "answer": "He invited me to the concert.",
        "promptZh": "把这个中文句子翻译成英文：“他邀请我去音乐会。”",
        "answerZh": "参考译文：He invited me to the concert."
      },
      {
        "id": "mg6-045-ex3",
        "prompt": "Which rule does the example \"Please give this to her.\" illustrate? Answer with the key grammatical point.",
        "answer": "Subject pronouns such as I, he and they perform the action, while object pronouns such as me, him and them receive it: She helped me.",
        "promptZh": "例句“Please give this to her.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Subject pronouns such as I, he and they perform the action, while object pronouns such as me, him and them receive it: She helped me."
      },
      {
        "id": "mg6-045-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They often help us with the shopping.\".",
        "answer": "Object pronouns follow a preposition or a verb: with us, thank you, I saw him.",
        "promptZh": "用一句话说明例句“They often help us with the shopping.”适用什么用法提示。",
        "answerZh": "参考答案：Object pronouns follow a preposition or a verb: with us, thank you, I saw him."
      },
      {
        "id": "mg6-045-ex5",
        "prompt": "Write one original sentence using Subject and object pronouns.",
        "answer": "A model answer is: We saw them in the park.",
        "promptZh": "用“Subject and object pronouns”写一个自己的英语句子。",
        "answerZh": "示范答案：We saw them in the park.（我们在公园看到了他们。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-046",
    "title": "Reflexive pronouns",
    "titleZh": "反身代词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Reflexive pronouns such as myself, yourself and himself are used when the subject and object are the same person: He cut himself while cooking. They are also used for emphasis: I did it myself. Do not use a reflexive pronoun as a simple object when the subject is different. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. She introduced herself to the class. Be careful, the knife is sharp; don't cut yourself. I built the bookshelf myself. They enjoyed themselves at the party. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "反身代词。They are also used for emphasis: I did it myself. Do not use a reflexive pronoun as a simple object when the subject is different.\n\n例句：她向全班作了自我介绍。 小心，刀很锋利，别割到自己。 我自己做了书架。 他们在聚会上玩得很开心。",
    "examples": [
      "She introduced herself to the class.（她向全班作了自我介绍。）",
      "Be careful, the knife is sharp; don't cut yourself.（小心，刀很锋利，别割到自己。）",
      "I built the bookshelf myself.（我自己做了书架。）",
      "They enjoyed themselves at the party.（他们在聚会上玩得很开心。）"
    ],
    "exercises": [
      {
        "id": "mg6-046-ex1",
        "prompt": "Translate this sentence into Chinese: \"She introduced herself to the class.\"",
        "answer": "她向全班作了自我介绍。",
        "promptZh": "把这句话翻译成中文：“She introduced herself to the class.”",
        "answerZh": "参考译文：她向全班作了自我介绍。"
      },
      {
        "id": "mg6-046-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她向全班作了自我介绍。\"",
        "answer": "She introduced herself to the class.",
        "promptZh": "把这个中文句子翻译成英文：“她向全班作了自我介绍。”",
        "answerZh": "参考译文：She introduced herself to the class."
      },
      {
        "id": "mg6-046-ex3",
        "prompt": "Which rule does the example \"I built the bookshelf myself.\" illustrate? Answer with the key grammatical point.",
        "answer": "Reflexive pronouns such as myself, yourself and himself are used when the subject and object are the same person: He cut himself while cooking.",
        "promptZh": "例句“I built the bookshelf myself.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Reflexive pronouns such as myself, yourself and himself are used when the subject and object are the same person: He cut himself while cooking."
      },
      {
        "id": "mg6-046-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They enjoyed themselves at the party.\".",
        "answer": "They are also used for emphasis: I did it myself. Do not use a reflexive pronoun as a simple object when the subject is different.",
        "promptZh": "用一句话说明例句“They enjoyed themselves at the party.”适用什么用法提示。",
        "answerZh": "参考答案：They are also used for emphasis: I did it myself. Do not use a reflexive pronoun as a simple object when the subject is different."
      },
      {
        "id": "mg6-046-ex5",
        "prompt": "Write one original sentence using Reflexive pronouns.",
        "answer": "A model answer is: Be careful, the knife is sharp; don't cut yourself.",
        "promptZh": "用“Reflexive pronouns”写一个自己的英语句子。",
        "answerZh": "示范答案：Be careful, the knife is sharp; don't cut yourself.（小心，刀很锋利，别割到自己。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-047",
    "title": "Each other and one another",
    "titleZh": "each other/one another",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Each other and one another express a reciprocal action: They helped each other with the work. The two forms mean almost the same thing in modern English. These pronouns are used when two or more people do a particular action to one another. They cannot be the subject of a sentence. Try changing one word in an example and see whether the sentence still works. Four short examples show the pattern at work. The children shared their toys with each other. They have known one another for years. The two teams respect each other. We emailed one another every day. Each example uses familiar vocabulary so that the grammar is easy to see. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used.",
    "contentZh": "each other/one another。These pronouns are used when two or more people do a particular action to one another. They cannot be the subject of a sentence.\n\n例句：孩子们互相分享玩具。 他们相识多年。 两队互相尊重。 我们每天互相发邮件。",
    "examples": [
      "The children shared their toys with each other.（孩子们互相分享玩具。）",
      "They have known one another for years.（他们相识多年。）",
      "The two teams respect each other.（两队互相尊重。）",
      "We emailed one another every day.（我们每天互相发邮件。）"
    ],
    "exercises": [
      {
        "id": "mg6-047-ex1",
        "prompt": "Translate this sentence into Chinese: \"The children shared their toys with each other.\"",
        "answer": "孩子们互相分享玩具。",
        "promptZh": "把这句话翻译成中文：“The children shared their toys with each other.”",
        "answerZh": "参考译文：孩子们互相分享玩具。"
      },
      {
        "id": "mg6-047-ex2",
        "prompt": "Translate this Chinese sentence into English: \"孩子们互相分享玩具。\"",
        "answer": "The children shared their toys with each other.",
        "promptZh": "把这个中文句子翻译成英文：“孩子们互相分享玩具。”",
        "answerZh": "参考译文：The children shared their toys with each other."
      },
      {
        "id": "mg6-047-ex3",
        "prompt": "Which rule does the example \"The two teams respect each other.\" illustrate? Answer with the key grammatical point.",
        "answer": "Each other and one another express a reciprocal action: They helped each other with the work. The two forms mean almost the same thing in modern English.",
        "promptZh": "例句“The two teams respect each other.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Each other and one another express a reciprocal action: They helped each other with the work. The two forms mean almost the same thing in modern English."
      },
      {
        "id": "mg6-047-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We emailed one another every day.\".",
        "answer": "These pronouns are used when two or more people do a particular action to one another. They cannot be the subject of a sentence.",
        "promptZh": "用一句话说明例句“We emailed one another every day.”适用什么用法提示。",
        "answerZh": "参考答案：These pronouns are used when two or more people do a particular action to one another. They cannot be the subject of a sentence."
      },
      {
        "id": "mg6-047-ex5",
        "prompt": "Write one original sentence using Each other and one another.",
        "answer": "A model answer is: They have known one another for years.",
        "promptZh": "用“Each other and one another”写一个自己的英语句子。",
        "answerZh": "示范答案：They have known one another for years.（他们相识多年。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-048",
    "title": "Adjective order",
    "titleZh": "形容词顺序",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "When several adjectives describe a noun, they usually follow an order: opinion, size, age, shape, colour, origin, material, purpose: a lovely small old wooden box. In practice, two or three adjectives are enough. Commas are used between adjectives of the same type but not before the noun. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. She bought a beautiful red silk dress. They live in a small old stone house. He has a large modern blue car. It was an interesting long English novel. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "形容词顺序。In practice, two or three adjectives are enough. Commas are used between adjectives of the same type but not before the noun.\n\n例句：她买了一条漂亮的红色丝绸裙子。 他们住在一座古老的小石屋里。 他有一辆现代的大型蓝车。 那是一本有趣的英文长篇小说。",
    "examples": [
      "She bought a beautiful red silk dress.（她买了一条漂亮的红色丝绸裙子。）",
      "They live in a small old stone house.（他们住在一座古老的小石屋里。）",
      "He has a large modern blue car.（他有一辆现代的大型蓝车。）",
      "It was an interesting long English novel.（那是一本有趣的英文长篇小说。）"
    ],
    "exercises": [
      {
        "id": "mg6-048-ex1",
        "prompt": "Translate this sentence into Chinese: \"She bought a beautiful red silk dress.\"",
        "answer": "她买了一条漂亮的红色丝绸裙子。",
        "promptZh": "把这句话翻译成中文：“She bought a beautiful red silk dress.”",
        "answerZh": "参考译文：她买了一条漂亮的红色丝绸裙子。"
      },
      {
        "id": "mg6-048-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她买了一条漂亮的红色丝绸裙子。\"",
        "answer": "She bought a beautiful red silk dress.",
        "promptZh": "把这个中文句子翻译成英文：“她买了一条漂亮的红色丝绸裙子。”",
        "answerZh": "参考译文：She bought a beautiful red silk dress."
      },
      {
        "id": "mg6-048-ex3",
        "prompt": "Which rule does the example \"He has a large modern blue car.\" illustrate? Answer with the key grammatical point.",
        "answer": "When several adjectives describe a noun, they usually follow an order: opinion, size, age, shape, colour, origin, material, purpose: a lovely small old wooden box.",
        "promptZh": "例句“He has a large modern blue car.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：When several adjectives describe a noun, they usually follow an order: opinion, size, age, shape, colour, origin, material, purpose: a lovely small old wooden box."
      },
      {
        "id": "mg6-048-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It was an interesting long English novel.\".",
        "answer": "In practice, two or three adjectives are enough. Commas are used between adjectives of the same type but not before the noun.",
        "promptZh": "用一句话说明例句“It was an interesting long English novel.”适用什么用法提示。",
        "answerZh": "参考答案：In practice, two or three adjectives are enough. Commas are used between adjectives of the same type but not before the noun."
      },
      {
        "id": "mg6-048-ex5",
        "prompt": "Write one original sentence using Adjective order.",
        "answer": "A model answer is: They live in a small old stone house.",
        "promptZh": "用“Adjective order”写一个自己的英语句子。",
        "answerZh": "示范答案：They live in a small old stone house.（他们住在一座古老的小石屋里。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-049",
    "title": "Comparatives",
    "titleZh": "比较级",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Comparative adjectives compare two things. Short adjectives add -er: taller, faster. Long adjectives use more: more interesting, more careful. Than follows the comparative. Irregular forms include good, better and bad, worse. The examples show the same rule in several familiar situations. Four short examples show the pattern at work. This box is heavier than that one. Her essay is more detailed than mine. Today is colder than yesterday. The second answer was better than the first. Each example uses familiar vocabulary so that the grammar is easy to see. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "比较级。Than follows the comparative. Irregular forms include good, better and bad, worse.\n\n例句：这个箱子比那个重。 她的文章比我的详细。 今天比昨天冷。 第二个答案比第一个好。",
    "examples": [
      "This box is heavier than that one.（这个箱子比那个重。）",
      "Her essay is more detailed than mine.（她的文章比我的详细。）",
      "Today is colder than yesterday.（今天比昨天冷。）",
      "The second answer was better than the first.（第二个答案比第一个好。）"
    ],
    "exercises": [
      {
        "id": "mg6-049-ex1",
        "prompt": "Translate this sentence into Chinese: \"This box is heavier than that one.\"",
        "answer": "这个箱子比那个重。",
        "promptZh": "把这句话翻译成中文：“This box is heavier than that one.”",
        "answerZh": "参考译文：这个箱子比那个重。"
      },
      {
        "id": "mg6-049-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这个箱子比那个重。\"",
        "answer": "This box is heavier than that one.",
        "promptZh": "把这个中文句子翻译成英文：“这个箱子比那个重。”",
        "answerZh": "参考译文：This box is heavier than that one."
      },
      {
        "id": "mg6-049-ex3",
        "prompt": "Which rule does the example \"Today is colder than yesterday.\" illustrate? Answer with the key grammatical point.",
        "answer": "Comparative adjectives compare two things. Short adjectives add -er: taller, faster. Long adjectives use more: more interesting, more careful.",
        "promptZh": "例句“Today is colder than yesterday.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Comparative adjectives compare two things. Short adjectives add -er: taller, faster. Long adjectives use more: more interesting, more careful."
      },
      {
        "id": "mg6-049-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The second answer was better than the first.\".",
        "answer": "Than follows the comparative. Irregular forms include good, better and bad, worse.",
        "promptZh": "用一句话说明例句“The second answer was better than the first.”适用什么用法提示。",
        "answerZh": "参考答案：Than follows the comparative. Irregular forms include good, better and bad, worse."
      },
      {
        "id": "mg6-049-ex5",
        "prompt": "Write one original sentence using Comparatives.",
        "answer": "A model answer is: Her essay is more detailed than mine.",
        "promptZh": "用“Comparatives”写一个自己的英语句子。",
        "answerZh": "示范答案：Her essay is more detailed than mine.（她的文章比我的详细。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-050",
    "title": "Superlatives",
    "titleZh": "最高级",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Superlative adjectives compare three or more things. Short adjectives take the -est form, and long adjectives take the most: the tallest, the most useful. The is normally used before a superlative. Irregular forms include good, best and bad, worst. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. This is the tallest building in the city. It was the most difficult exam I have ever taken. He is the youngest of three brothers. That was the worst weather of the year. Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text.",
    "contentZh": "最高级。The is normally used before a superlative. Irregular forms include good, best and bad, worst.\n\n例句：这是城里最高的楼。 这是我经历过最难的考试。 他是三兄弟中最小的。 那是今年最糟的天气。",
    "examples": [
      "This is the tallest building in the city.（这是城里最高的楼。）",
      "It was the most difficult exam I have ever taken.（这是我经历过最难的考试。）",
      "He is the youngest of three brothers.（他是三兄弟中最小的。）",
      "That was the worst weather of the year.（那是今年最糟的天气。）"
    ],
    "exercises": [
      {
        "id": "mg6-050-ex1",
        "prompt": "Translate this sentence into Chinese: \"This is the tallest building in the city.\"",
        "answer": "这是城里最高的楼。",
        "promptZh": "把这句话翻译成中文：“This is the tallest building in the city.”",
        "answerZh": "参考译文：这是城里最高的楼。"
      },
      {
        "id": "mg6-050-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这是城里最高的楼。\"",
        "answer": "This is the tallest building in the city.",
        "promptZh": "把这个中文句子翻译成英文：“这是城里最高的楼。”",
        "answerZh": "参考译文：This is the tallest building in the city."
      },
      {
        "id": "mg6-050-ex3",
        "prompt": "Which rule does the example \"He is the youngest of three brothers.\" illustrate? Answer with the key grammatical point.",
        "answer": "Superlative adjectives compare three or more things. Short adjectives take the -est form, and long adjectives take the most: the tallest, the most useful.",
        "promptZh": "例句“He is the youngest of three brothers.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Superlative adjectives compare three or more things. Short adjectives take the -est form, and long adjectives take the most: the tallest, the most useful."
      },
      {
        "id": "mg6-050-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"That was the worst weather of the year.\".",
        "answer": "The is normally used before a superlative. Irregular forms include good, best and bad, worst.",
        "promptZh": "用一句话说明例句“That was the worst weather of the year.”适用什么用法提示。",
        "answerZh": "参考答案：The is normally used before a superlative. Irregular forms include good, best and bad, worst."
      },
      {
        "id": "mg6-050-ex5",
        "prompt": "Write one original sentence using Superlatives.",
        "answer": "A model answer is: It was the most difficult exam I have ever taken.",
        "promptZh": "用“Superlatives”写一个自己的英语句子。",
        "answerZh": "示范答案：It was the most difficult exam I have ever taken.（这是我经历过最难的考试。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-051",
    "title": "As...as comparisons",
    "titleZh": "as...as 比较结构",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "As plus an adjective plus as shows that two things are equal: This bag is as heavy as that one. In a negative comparison, use not as or not so: This room is not as big as the other. The adjective stays in its base form. The examples show the same rule in several familiar situations. Four short examples show the pattern at work. She is as tall as her brother. This book is not as interesting as that one. He runs as fast as anyone in the team. The second test was not so difficult as the first. Each example uses familiar vocabulary so that the grammar is easy to see. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "as...as 比较结构。In a negative comparison, use not as or not so: This room is not as big as the other. The adjective stays in its base form.\n\n例句：她和她哥哥一样高。 这本书不如那本有趣。 他跑得像队里任何人一样快。 第二次测试不如第一次难。",
    "examples": [
      "She is as tall as her brother.（她和她哥哥一样高。）",
      "This book is not as interesting as that one.（这本书不如那本有趣。）",
      "He runs as fast as anyone in the team.（他跑得像队里任何人一样快。）",
      "The second test was not so difficult as the first.（第二次测试不如第一次难。）"
    ],
    "exercises": [
      {
        "id": "mg6-051-ex1",
        "prompt": "Translate this sentence into Chinese: \"She is as tall as her brother.\"",
        "answer": "她和她哥哥一样高。",
        "promptZh": "把这句话翻译成中文：“She is as tall as her brother.”",
        "answerZh": "参考译文：她和她哥哥一样高。"
      },
      {
        "id": "mg6-051-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她和她哥哥一样高。\"",
        "answer": "She is as tall as her brother.",
        "promptZh": "把这个中文句子翻译成英文：“她和她哥哥一样高。”",
        "answerZh": "参考译文：She is as tall as her brother."
      },
      {
        "id": "mg6-051-ex3",
        "prompt": "Which rule does the example \"He runs as fast as anyone in the team.\" illustrate? Answer with the key grammatical point.",
        "answer": "As plus an adjective plus as shows that two things are equal: This bag is as heavy as that one.",
        "promptZh": "例句“He runs as fast as anyone in the team.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：As plus an adjective plus as shows that two things are equal: This bag is as heavy as that one."
      },
      {
        "id": "mg6-051-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The second test was not so difficult as the first.\".",
        "answer": "In a negative comparison, use not as or not so: This room is not as big as the other. The adjective stays in its base form.",
        "promptZh": "用一句话说明例句“The second test was not so difficult as the first.”适用什么用法提示。",
        "answerZh": "参考答案：In a negative comparison, use not as or not so: This room is not as big as the other. The adjective stays in its base form."
      },
      {
        "id": "mg6-051-ex5",
        "prompt": "Write one original sentence using As...as comparisons.",
        "answer": "A model answer is: This book is not as interesting as that one.",
        "promptZh": "用“As...as comparisons”写一个自己的英语句子。",
        "answerZh": "示范答案：This book is not as interesting as that one.（这本书不如那本有趣。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-052",
    "title": "Adverbs of manner",
    "titleZh": "方式副词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Adverbs of manner describe how an action is performed. They are usually formed by adding -ly to an adjective: careful becomes carefully, quick becomes quickly. Some adverbs are irregular, such as good, well and fast, fast. A manner adverb usually follows the verb or the object. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. She spoke slowly and clearly. He opened the door quietly. They worked hard all afternoon. The child ran quickly across the road. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "方式副词。Some adverbs are irregular, such as good, well and fast, fast. A manner adverb usually follows the verb or the object.\n\n例句：她说得又慢又清楚。 他悄悄打开了门。 他们整个下午都努力工作。 孩子迅速跑过马路。",
    "examples": [
      "She spoke slowly and clearly.（她说得又慢又清楚。）",
      "He opened the door quietly.（他悄悄打开了门。）",
      "They worked hard all afternoon.（他们整个下午都努力工作。）",
      "The child ran quickly across the road.（孩子迅速跑过马路。）"
    ],
    "exercises": [
      {
        "id": "mg6-052-ex1",
        "prompt": "Translate this sentence into Chinese: \"She spoke slowly and clearly.\"",
        "answer": "她说得又慢又清楚。",
        "promptZh": "把这句话翻译成中文：“She spoke slowly and clearly.”",
        "answerZh": "参考译文：她说得又慢又清楚。"
      },
      {
        "id": "mg6-052-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她说得又慢又清楚。\"",
        "answer": "She spoke slowly and clearly.",
        "promptZh": "把这个中文句子翻译成英文：“她说得又慢又清楚。”",
        "answerZh": "参考译文：She spoke slowly and clearly."
      },
      {
        "id": "mg6-052-ex3",
        "prompt": "Which rule does the example \"They worked hard all afternoon.\" illustrate? Answer with the key grammatical point.",
        "answer": "Adverbs of manner describe how an action is performed. They are usually formed by adding -ly to an adjective: careful becomes carefully, quick becomes quickly.",
        "promptZh": "例句“They worked hard all afternoon.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Adverbs of manner describe how an action is performed. They are usually formed by adding -ly to an adjective: careful becomes carefully, quick becomes quickly."
      },
      {
        "id": "mg6-052-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The child ran quickly across the road.\".",
        "answer": "Some adverbs are irregular, such as good, well and fast, fast. A manner adverb usually follows the verb or the object.",
        "promptZh": "用一句话说明例句“The child ran quickly across the road.”适用什么用法提示。",
        "answerZh": "参考答案：Some adverbs are irregular, such as good, well and fast, fast. A manner adverb usually follows the verb or the object."
      },
      {
        "id": "mg6-052-ex5",
        "prompt": "Write one original sentence using Adverbs of manner.",
        "answer": "A model answer is: He opened the door quietly.",
        "promptZh": "用“Adverbs of manner”写一个自己的英语句子。",
        "answerZh": "示范答案：He opened the door quietly.（他悄悄打开了门。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-053",
    "title": "Adverbs of frequency position",
    "titleZh": "频率副词的位置",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Frequency adverbs such as always, often and seldom usually go before the main verb: She often walks to work. With the verb be, the adverb goes after be: He is always late. An adverb of frequency cannot go between a verb and its object. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. I often read before I sleep. They are never on time. She usually finishes work at six. We seldom watch television these days. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "频率副词的位置。With the verb be, the adverb goes after be: He is always late. An adverb of frequency cannot go between a verb and its object.\n\n例句：我常在睡前读书。 他们从不准时。 她通常六点下班。 我们现在很少看电视。",
    "examples": [
      "I often read before I sleep.（我常在睡前读书。）",
      "They are never on time.（他们从不准时。）",
      "She usually finishes work at six.（她通常六点下班。）",
      "We seldom watch television these days.（我们现在很少看电视。）"
    ],
    "exercises": [
      {
        "id": "mg6-053-ex1",
        "prompt": "Translate this sentence into Chinese: \"I often read before I sleep.\"",
        "answer": "我常在睡前读书。",
        "promptZh": "把这句话翻译成中文：“I often read before I sleep.”",
        "answerZh": "参考译文：我常在睡前读书。"
      },
      {
        "id": "mg6-053-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我常在睡前读书。\"",
        "answer": "I often read before I sleep.",
        "promptZh": "把这个中文句子翻译成英文：“我常在睡前读书。”",
        "answerZh": "参考译文：I often read before I sleep."
      },
      {
        "id": "mg6-053-ex3",
        "prompt": "Which rule does the example \"She usually finishes work at six.\" illustrate? Answer with the key grammatical point.",
        "answer": "Frequency adverbs such as always, often and seldom usually go before the main verb: She often walks to work.",
        "promptZh": "例句“She usually finishes work at six.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Frequency adverbs such as always, often and seldom usually go before the main verb: She often walks to work."
      },
      {
        "id": "mg6-053-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We seldom watch television these days.\".",
        "answer": "With the verb be, the adverb goes after be: He is always late. An adverb of frequency cannot go between a verb and its object.",
        "promptZh": "用一句话说明例句“We seldom watch television these days.”适用什么用法提示。",
        "answerZh": "参考答案：With the verb be, the adverb goes after be: He is always late. An adverb of frequency cannot go between a verb and its object."
      },
      {
        "id": "mg6-053-ex5",
        "prompt": "Write one original sentence using Adverbs of frequency position.",
        "answer": "A model answer is: They are never on time.",
        "promptZh": "用“Adverbs of frequency position”写一个自己的英语句子。",
        "answerZh": "示范答案：They are never on time.（他们从不准时。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-054",
    "title": "Very quite and too",
    "titleZh": "very/quite/too",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Very and quite strengthen an adjective: very cold, quite good. Too means more than is acceptable and often has a negative result: The soup is too hot to eat. Too is followed by a to-infinitive in a result pattern. Very cannot be used in this structure. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. The water was very cold. This book is quite interesting. Coffee is too hot to drink now. The room is quite small but comfortable. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "very/quite/too。Too is followed by a to-infinitive in a result pattern. Very cannot be used in this structure.\n\n例句：水很冷。 这本书挺有趣。 咖啡太烫，现在不能喝。 房间挺小但舒服。",
    "examples": [
      "The water was very cold.（水很冷。）",
      "This book is quite interesting.（这本书挺有趣。）",
      "Coffee is too hot to drink now.（咖啡太烫，现在不能喝。）",
      "The room is quite small but comfortable.（房间挺小但舒服。）"
    ],
    "exercises": [
      {
        "id": "mg6-054-ex1",
        "prompt": "Translate this sentence into Chinese: \"The water was very cold.\"",
        "answer": "水很冷。",
        "promptZh": "把这句话翻译成中文：“The water was very cold.”",
        "answerZh": "参考译文：水很冷。"
      },
      {
        "id": "mg6-054-ex2",
        "prompt": "Translate this Chinese sentence into English: \"水很冷。\"",
        "answer": "The water was very cold.",
        "promptZh": "把这个中文句子翻译成英文：“水很冷。”",
        "answerZh": "参考译文：The water was very cold."
      },
      {
        "id": "mg6-054-ex3",
        "prompt": "Which rule does the example \"Coffee is too hot to drink now.\" illustrate? Answer with the key grammatical point.",
        "answer": "Very and quite strengthen an adjective: very cold, quite good. Too means more than is acceptable and often has a negative result: The soup is too hot to eat.",
        "promptZh": "例句“Coffee is too hot to drink now.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Very and quite strengthen an adjective: very cold, quite good. Too means more than is acceptable and often has a negative result: The soup is too hot to eat."
      },
      {
        "id": "mg6-054-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The room is quite small but comfortable.\".",
        "answer": "Too is followed by a to-infinitive in a result pattern. Very cannot be used in this structure.",
        "promptZh": "用一句话说明例句“The room is quite small but comfortable.”适用什么用法提示。",
        "answerZh": "参考答案：Too is followed by a to-infinitive in a result pattern. Very cannot be used in this structure."
      },
      {
        "id": "mg6-054-ex5",
        "prompt": "Write one original sentence using Very quite and too.",
        "answer": "A model answer is: This book is quite interesting.",
        "promptZh": "用“Very quite and too”写一个自己的英语句子。",
        "answerZh": "示范答案：This book is quite interesting.（这本书挺有趣。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-055",
    "title": "Enough",
    "titleZh": "enough 结构",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Enough means as much as needed. With adjectives it goes after the adjective: warm enough. With nouns it goes before the noun: enough money. Enough can be followed by a to-infinitive: She is old enough to vote. Do not use enough before an adjective. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. The water is warm enough to swim in. We have enough food for everyone. He is not tall enough to reach the shelf. There is enough time to finish the test. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "enough 结构。Enough can be followed by a to-infinitive: She is old enough to vote. Do not use enough before an adjective.\n\n例句：水够暖，可以游泳。 我们有足够的食物给大家。 他不够高，够不到架子。 有足够时间完成测试。",
    "examples": [
      "The water is warm enough to swim in.（水够暖，可以游泳。）",
      "We have enough food for everyone.（我们有足够的食物给大家。）",
      "He is not tall enough to reach the shelf.（他不够高，够不到架子。）",
      "There is enough time to finish the test.（有足够时间完成测试。）"
    ],
    "exercises": [
      {
        "id": "mg6-055-ex1",
        "prompt": "Translate this sentence into Chinese: \"The water is warm enough to swim in.\"",
        "answer": "水够暖，可以游泳。",
        "promptZh": "把这句话翻译成中文：“The water is warm enough to swim in.”",
        "answerZh": "参考译文：水够暖，可以游泳。"
      },
      {
        "id": "mg6-055-ex2",
        "prompt": "Translate this Chinese sentence into English: \"水够暖，可以游泳。\"",
        "answer": "The water is warm enough to swim in.",
        "promptZh": "把这个中文句子翻译成英文：“水够暖，可以游泳。”",
        "answerZh": "参考译文：The water is warm enough to swim in."
      },
      {
        "id": "mg6-055-ex3",
        "prompt": "Which rule does the example \"He is not tall enough to reach the shelf.\" illustrate? Answer with the key grammatical point.",
        "answer": "Enough means as much as needed. With adjectives it goes after the adjective: warm enough. With nouns it goes before the noun: enough money.",
        "promptZh": "例句“He is not tall enough to reach the shelf.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Enough means as much as needed. With adjectives it goes after the adjective: warm enough. With nouns it goes before the noun: enough money."
      },
      {
        "id": "mg6-055-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"There is enough time to finish the test.\".",
        "answer": "Enough can be followed by a to-infinitive: She is old enough to vote. Do not use enough before an adjective.",
        "promptZh": "用一句话说明例句“There is enough time to finish the test.”适用什么用法提示。",
        "answerZh": "参考答案：Enough can be followed by a to-infinitive: She is old enough to vote. Do not use enough before an adjective."
      },
      {
        "id": "mg6-055-ex5",
        "prompt": "Write one original sentence using Enough.",
        "answer": "A model answer is: We have enough food for everyone.",
        "promptZh": "用“Enough”写一个自己的英语句子。",
        "answerZh": "示范答案：We have enough food for everyone.（我们有足够的食物给大家。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-056",
    "title": "Prepositions of time in on at",
    "titleZh": "时间介词 in/on/at",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "In is used with months, years and parts of the day: in July, in 2020, in the morning. On is used with days and dates: on Monday, on 5 May. At is used with clock times and some fixed expressions: at six, at night, at the weekend. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. The meeting is at three o'clock. Her birthday is in April. We have a test on Friday. He works at night. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "时间介词 in/on/at。At is used with clock times and some fixed expressions: at six, at night, at the weekend.\n\n例句：会议在三点。 她的生日在四月。 我们周五有考试。 他晚上工作。",
    "examples": [
      "The meeting is at three o'clock.（会议在三点。）",
      "Her birthday is in April.（她的生日在四月。）",
      "We have a test on Friday.（我们周五有考试。）",
      "He works at night.（他晚上工作。）"
    ],
    "exercises": [
      {
        "id": "mg6-056-ex1",
        "prompt": "Translate this sentence into Chinese: \"The meeting is at three o'clock.\"",
        "answer": "会议在三点。",
        "promptZh": "把这句话翻译成中文：“The meeting is at three o'clock.”",
        "answerZh": "参考译文：会议在三点。"
      },
      {
        "id": "mg6-056-ex2",
        "prompt": "Translate this Chinese sentence into English: \"会议在三点。\"",
        "answer": "The meeting is at three o'clock.",
        "promptZh": "把这个中文句子翻译成英文：“会议在三点。”",
        "answerZh": "参考译文：The meeting is at three o'clock."
      },
      {
        "id": "mg6-056-ex3",
        "prompt": "Which rule does the example \"We have a test on Friday.\" illustrate? Answer with the key grammatical point.",
        "answer": "In is used with months, years and parts of the day: in July, in 2020, in the morning. On is used with days and dates: on Monday, on 5 May.",
        "promptZh": "例句“We have a test on Friday.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In is used with months, years and parts of the day: in July, in 2020, in the morning. On is used with days and dates: on Monday, on 5 May."
      },
      {
        "id": "mg6-056-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He works at night.\".",
        "answer": "At is used with clock times and some fixed expressions: at six, at night, at the weekend.",
        "promptZh": "用一句话说明例句“He works at night.”适用什么用法提示。",
        "answerZh": "参考答案：At is used with clock times and some fixed expressions: at six, at night, at the weekend."
      },
      {
        "id": "mg6-056-ex5",
        "prompt": "Write one original sentence using Prepositions of time in on at.",
        "answer": "A model answer is: Her birthday is in April.",
        "promptZh": "用“Prepositions of time in on at”写一个自己的英语句子。",
        "answerZh": "示范答案：Her birthday is in April.（她的生日在四月。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-057",
    "title": "Prepositions of place in on at",
    "titleZh": "地点介词 in/on/at",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "In suggests being inside an enclosed space: in the room. On suggests contact with a surface: on the table. At suggests a point or location: at the station. Use in for towns and countries, at for a specific point, and on for streets and surfaces. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. My keys are in the drawer. The book is on the shelf. Meet me at the bus stop. She lives in a small village. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "地点介词 in/on/at。Use in for towns and countries, at for a specific point, and on for streets and surfaces.\n\n例句：我的钥匙在抽屉里。 书在书架上。 在公交站见。 她住在一个小村庄。",
    "examples": [
      "My keys are in the drawer.（我的钥匙在抽屉里。）",
      "The book is on the shelf.（书在书架上。）",
      "Meet me at the bus stop.（在公交站见。）",
      "She lives in a small village.（她住在一个小村庄。）"
    ],
    "exercises": [
      {
        "id": "mg6-057-ex1",
        "prompt": "Translate this sentence into Chinese: \"My keys are in the drawer.\"",
        "answer": "我的钥匙在抽屉里。",
        "promptZh": "把这句话翻译成中文：“My keys are in the drawer.”",
        "answerZh": "参考译文：我的钥匙在抽屉里。"
      },
      {
        "id": "mg6-057-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我的钥匙在抽屉里。\"",
        "answer": "My keys are in the drawer.",
        "promptZh": "把这个中文句子翻译成英文：“我的钥匙在抽屉里。”",
        "answerZh": "参考译文：My keys are in the drawer."
      },
      {
        "id": "mg6-057-ex3",
        "prompt": "Which rule does the example \"Meet me at the bus stop.\" illustrate? Answer with the key grammatical point.",
        "answer": "In suggests being inside an enclosed space: in the room. On suggests contact with a surface: on the table. At suggests a point or location: at the station.",
        "promptZh": "例句“Meet me at the bus stop.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In suggests being inside an enclosed space: in the room. On suggests contact with a surface: on the table. At suggests a point or location: at the station."
      },
      {
        "id": "mg6-057-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She lives in a small village.\".",
        "answer": "Use in for towns and countries, at for a specific point, and on for streets and surfaces.",
        "promptZh": "用一句话说明例句“She lives in a small village.”适用什么用法提示。",
        "answerZh": "参考答案：Use in for towns and countries, at for a specific point, and on for streets and surfaces."
      },
      {
        "id": "mg6-057-ex5",
        "prompt": "Write one original sentence using Prepositions of place in on at.",
        "answer": "A model answer is: The book is on the shelf.",
        "promptZh": "用“Prepositions of place in on at”写一个自己的英语句子。",
        "answerZh": "示范答案：The book is on the shelf.（书在书架上。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-058",
    "title": "Prepositions of movement",
    "titleZh": "运动介词 to/from/into",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "To shows movement toward a place, from shows movement away from a place, and into shows movement entering a thing: I walked to school, from home, into the hall. Out of shows movement leaving a place, and across shows movement from one side to the other. These prepositions are followed by a noun phrase. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. We travelled to the coast by train. She came from the library. He walked into the room quietly. The cat jumped out of the box. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "运动介词 to/from/into。Out of shows movement leaving a place, and across shows movement from one side to the other. These prepositions are followed by a noun phrase.\n\n例句：我们坐火车去了海边。 她从图书馆来。 他悄悄走进房间。 猫跳出了盒子。",
    "examples": [
      "We travelled to the coast by train.（我们坐火车去了海边。）",
      "She came from the library.（她从图书馆来。）",
      "He walked into the room quietly.（他悄悄走进房间。）",
      "The cat jumped out of the box.（猫跳出了盒子。）"
    ],
    "exercises": [
      {
        "id": "mg6-058-ex1",
        "prompt": "Translate this sentence into Chinese: \"We travelled to the coast by train.\"",
        "answer": "我们坐火车去了海边。",
        "promptZh": "把这句话翻译成中文：“We travelled to the coast by train.”",
        "answerZh": "参考译文：我们坐火车去了海边。"
      },
      {
        "id": "mg6-058-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我们坐火车去了海边。\"",
        "answer": "We travelled to the coast by train.",
        "promptZh": "把这个中文句子翻译成英文：“我们坐火车去了海边。”",
        "answerZh": "参考译文：We travelled to the coast by train."
      },
      {
        "id": "mg6-058-ex3",
        "prompt": "Which rule does the example \"He walked into the room quietly.\" illustrate? Answer with the key grammatical point.",
        "answer": "To shows movement toward a place, from shows movement away from a place, and into shows movement entering a thing: I walked to school, from home, into the hall.",
        "promptZh": "例句“He walked into the room quietly.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：To shows movement toward a place, from shows movement away from a place, and into shows movement entering a thing: I walked to school, from home, into the hall."
      },
      {
        "id": "mg6-058-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The cat jumped out of the box.\".",
        "answer": "Out of shows movement leaving a place, and across shows movement from one side to the other. These prepositions are followed by a noun phrase.",
        "promptZh": "用一句话说明例句“The cat jumped out of the box.”适用什么用法提示。",
        "answerZh": "参考答案：Out of shows movement leaving a place, and across shows movement from one side to the other. These prepositions are followed by a noun phrase."
      },
      {
        "id": "mg6-058-ex5",
        "prompt": "Write one original sentence using Prepositions of movement.",
        "answer": "A model answer is: She came from the library.",
        "promptZh": "用“Prepositions of movement”写一个自己的英语句子。",
        "answerZh": "示范答案：She came from the library.（她从图书馆来。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-059",
    "title": "Position prepositions",
    "titleZh": "方位介词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "In front of, behind, next to, between and opposite describe where a thing is in relation to a different thing: The shop is next to the bank. Between is used for two things or people, and among for more than two. Opposite and across from mean on the other side. The examples show the same rule in several familiar situations. Four short examples show the pattern at work. The car is parked in front of the house. She sat between her two brothers. The library is opposite the park. There is a tree behind the shed. Each example uses familiar vocabulary so that the grammar is easy to see. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "方位介词。Between is used for two things or people, and among for more than two. Opposite and across from mean on the other side.\n\n例句：车停在房子前面。 她坐在两个兄弟之间。 图书馆在公园对面。 棚子后面有棵树。",
    "examples": [
      "The car is parked in front of the house.（车停在房子前面。）",
      "She sat between her two brothers.（她坐在两个兄弟之间。）",
      "The library is opposite the park.（图书馆在公园对面。）",
      "There is a tree behind the shed.（棚子后面有棵树。）"
    ],
    "exercises": [
      {
        "id": "mg6-059-ex1",
        "prompt": "Translate this sentence into Chinese: \"The car is parked in front of the house.\"",
        "answer": "车停在房子前面。",
        "promptZh": "把这句话翻译成中文：“The car is parked in front of the house.”",
        "answerZh": "参考译文：车停在房子前面。"
      },
      {
        "id": "mg6-059-ex2",
        "prompt": "Translate this Chinese sentence into English: \"车停在房子前面。\"",
        "answer": "The car is parked in front of the house.",
        "promptZh": "把这个中文句子翻译成英文：“车停在房子前面。”",
        "answerZh": "参考译文：The car is parked in front of the house."
      },
      {
        "id": "mg6-059-ex3",
        "prompt": "Which rule does the example \"The library is opposite the park.\" illustrate? Answer with the key grammatical point.",
        "answer": "In front of, behind, next to, between and opposite describe where a thing is in relation to a different thing: The shop is next to the bank.",
        "promptZh": "例句“The library is opposite the park.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In front of, behind, next to, between and opposite describe where a thing is in relation to a different thing: The shop is next to the bank."
      },
      {
        "id": "mg6-059-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"There is a tree behind the shed.\".",
        "answer": "Between is used for two things or people, and among for more than two. Opposite and across from mean on the other side.",
        "promptZh": "用一句话说明例句“There is a tree behind the shed.”适用什么用法提示。",
        "answerZh": "参考答案：Between is used for two things or people, and among for more than two. Opposite and across from mean on the other side."
      },
      {
        "id": "mg6-059-ex5",
        "prompt": "Write one original sentence using Position prepositions.",
        "answer": "A model answer is: She sat between her two brothers.",
        "promptZh": "用“Position prepositions”写一个自己的英语句子。",
        "answerZh": "示范答案：She sat between her two brothers.（她坐在两个兄弟之间。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-060",
    "title": "For since and ago",
    "titleZh": "for/since/ago",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "For describes a period of time, since describes a starting point, and ago describes a time before now: for three years, since 2020, three years ago. For and since are used with present perfect, while ago is used with past simple. Practise the form in a short answer before using it in a longer text. Four short examples show the pattern at work. I have known her for five years. He has worked here since 2019. We moved here two years ago. She has been a teacher for a decade. Each example uses familiar vocabulary so that the grammar is easy to see. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully.",
    "contentZh": "for/since/ago。For and since are used with present perfect, while ago is used with past simple.\n\n例句：我认识她五年了。 他从2019年起在这里工作。 我们两年前搬到这里。 她当老师十年了。",
    "examples": [
      "I have known her for five years.（我认识她五年了。）",
      "He has worked here since 2019.（他从2019年起在这里工作。）",
      "We moved here two years ago.（我们两年前搬到这里。）",
      "She has been a teacher for a decade.（她当老师十年了。）"
    ],
    "exercises": [
      {
        "id": "mg6-060-ex1",
        "prompt": "Translate this sentence into Chinese: \"I have known her for five years.\"",
        "answer": "我认识她五年了。",
        "promptZh": "把这句话翻译成中文：“I have known her for five years.”",
        "answerZh": "参考译文：我认识她五年了。"
      },
      {
        "id": "mg6-060-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我认识她五年了。\"",
        "answer": "I have known her for five years.",
        "promptZh": "把这个中文句子翻译成英文：“我认识她五年了。”",
        "answerZh": "参考译文：I have known her for five years."
      },
      {
        "id": "mg6-060-ex3",
        "prompt": "Which rule does the example \"We moved here two years ago.\" illustrate? Answer with the key grammatical point.",
        "answer": "For describes a period of time, since describes a starting point, and ago describes a time before now: for three years, since 2020, three years ago.",
        "promptZh": "例句“We moved here two years ago.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：For describes a period of time, since describes a starting point, and ago describes a time before now: for three years, since 2020, three years ago."
      },
      {
        "id": "mg6-060-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She has been a teacher for a decade.\".",
        "answer": "For and since are used with present perfect, while ago is used with past simple.",
        "promptZh": "用一句话说明例句“She has been a teacher for a decade.”适用什么用法提示。",
        "answerZh": "参考答案：For and since are used with present perfect, while ago is used with past simple."
      },
      {
        "id": "mg6-060-ex5",
        "prompt": "Write one original sentence using For since and ago.",
        "answer": "A model answer is: He has worked here since 2019.",
        "promptZh": "用“For since and ago”写一个自己的英语句子。",
        "answerZh": "示范答案：He has worked here since 2019.（他从2019年起在这里工作。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-061",
    "title": "During while and when",
    "titleZh": "during/while/when",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "During is a preposition followed by a noun phrase: during the meeting. While and when are conjunctions followed by a clause: while we were waiting. During refers to a period, while emphasises an action in progress, and when refers to a point in time. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. During the storm, the lights went out. While I was cooking, the phone rang. Call me when you arrive. We stayed inside during the winter. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "during/while/when。During refers to a period, while emphasises an action in progress, and when refers to a point in time.\n\n例句：暴风雨期间灯灭了。 我做饭时电话响了。 到的时候给我打电话。 冬天我们待在室内。",
    "examples": [
      "During the storm, the lights went out.（暴风雨期间灯灭了。）",
      "While I was cooking, the phone rang.（我做饭时电话响了。）",
      "Call me when you arrive.（到的时候给我打电话。）",
      "We stayed inside during the winter.（冬天我们待在室内。）"
    ],
    "exercises": [
      {
        "id": "mg6-061-ex1",
        "prompt": "Translate this sentence into Chinese: \"During the storm, the lights went out.\"",
        "answer": "暴风雨期间灯灭了。",
        "promptZh": "把这句话翻译成中文：“During the storm, the lights went out.”",
        "answerZh": "参考译文：暴风雨期间灯灭了。"
      },
      {
        "id": "mg6-061-ex2",
        "prompt": "Translate this Chinese sentence into English: \"暴风雨期间灯灭了。\"",
        "answer": "During the storm, the lights went out.",
        "promptZh": "把这个中文句子翻译成英文：“暴风雨期间灯灭了。”",
        "answerZh": "参考译文：During the storm, the lights went out."
      },
      {
        "id": "mg6-061-ex3",
        "prompt": "Which rule does the example \"Call me when you arrive.\" illustrate? Answer with the key grammatical point.",
        "answer": "During is a preposition followed by a noun phrase: during the meeting. While and when are conjunctions followed by a clause: while we were waiting.",
        "promptZh": "例句“Call me when you arrive.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：During is a preposition followed by a noun phrase: during the meeting. While and when are conjunctions followed by a clause: while we were waiting."
      },
      {
        "id": "mg6-061-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We stayed inside during the winter.\".",
        "answer": "During refers to a period, while emphasises an action in progress, and when refers to a point in time.",
        "promptZh": "用一句话说明例句“We stayed inside during the winter.”适用什么用法提示。",
        "answerZh": "参考答案：During refers to a period, while emphasises an action in progress, and when refers to a point in time."
      },
      {
        "id": "mg6-061-ex5",
        "prompt": "Write one original sentence using During while and when.",
        "answer": "A model answer is: While I was cooking, the phone rang.",
        "promptZh": "用“During while and when”写一个自己的英语句子。",
        "answerZh": "示范答案：While I was cooking, the phone rang.（我做饭时电话响了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-062",
    "title": "Before after and until",
    "titleZh": "before/after/until",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Before and after can be prepositions with a noun or conjunctions with a clause: before dinner, before we left. Until describes the time up to an event. Until with a positive verb describes a continuing state, while not until describes the point when a thing begins. This pattern is common in everyday English and in simple written work. Four short examples show the pattern at work. Finish your work before dinner. We left after the film ended. The shop stays open until eight. I did not sleep until midnight. Each example uses familiar vocabulary so that the grammar is easy to see. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully.",
    "contentZh": "before/after/until。Until with a positive verb describes a continuing state, while not until describes the point when a thing begins.\n\n例句：晚饭前完成作业。 电影结束后我们离开了。 商店营业到八点。 我直到午夜才睡。",
    "examples": [
      "Finish your work before dinner.（晚饭前完成作业。）",
      "We left after the film ended.（电影结束后我们离开了。）",
      "The shop stays open until eight.（商店营业到八点。）",
      "I did not sleep until midnight.（我直到午夜才睡。）"
    ],
    "exercises": [
      {
        "id": "mg6-062-ex1",
        "prompt": "Translate this sentence into Chinese: \"Finish your work before dinner.\"",
        "answer": "晚饭前完成作业。",
        "promptZh": "把这句话翻译成中文：“Finish your work before dinner.”",
        "answerZh": "参考译文：晚饭前完成作业。"
      },
      {
        "id": "mg6-062-ex2",
        "prompt": "Translate this Chinese sentence into English: \"晚饭前完成作业。\"",
        "answer": "Finish your work before dinner.",
        "promptZh": "把这个中文句子翻译成英文：“晚饭前完成作业。”",
        "answerZh": "参考译文：Finish your work before dinner."
      },
      {
        "id": "mg6-062-ex3",
        "prompt": "Which rule does the example \"The shop stays open until eight.\" illustrate? Answer with the key grammatical point.",
        "answer": "Before and after can be prepositions with a noun or conjunctions with a clause: before dinner, before we left. Until describes the time up to an event.",
        "promptZh": "例句“The shop stays open until eight.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Before and after can be prepositions with a noun or conjunctions with a clause: before dinner, before we left. Until describes the time up to an event."
      },
      {
        "id": "mg6-062-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I did not sleep until midnight.\".",
        "answer": "Until with a positive verb describes a continuing state, while not until describes the point when a thing begins.",
        "promptZh": "用一句话说明例句“I did not sleep until midnight.”适用什么用法提示。",
        "answerZh": "参考答案：Until with a positive verb describes a continuing state, while not until describes the point when a thing begins."
      },
      {
        "id": "mg6-062-ex5",
        "prompt": "Write one original sentence using Before after and until.",
        "answer": "A model answer is: We left after the film ended.",
        "promptZh": "用“Before after and until”写一个自己的英语句子。",
        "answerZh": "示范答案：We left after the film ended.（电影结束后我们离开了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-063",
    "title": "By and until",
    "titleZh": "by 与 until",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "By means not later than a point in time: Please reply by Friday. Until describes a continuing situation up to a time: Wait until six. By suggests completion before a deadline, while until suggests duration. Do not use by with a continuing state. A short exercise is the best way to check whether the pattern is clear. Four short examples show the pattern at work. The report must be sent by Monday. I will be at home until five. Pay the bill by the end of the month. The office is open until six. Each example uses familiar vocabulary so that the grammar is easy to see. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations.",
    "contentZh": "by 与 until。By suggests completion before a deadline, while until suggests duration. Do not use by with a continuing state.\n\n例句：报告必须在周一是前发出。 我五点前在家。 月底前付账。 办公室营业到六点。",
    "examples": [
      "The report must be sent by Monday.（报告必须在周一是前发出。）",
      "I will be at home until five.（我五点前在家。）",
      "Pay the bill by the end of the month.（月底前付账。）",
      "The office is open until six.（办公室营业到六点。）"
    ],
    "exercises": [
      {
        "id": "mg6-063-ex1",
        "prompt": "Translate this sentence into Chinese: \"The report must be sent by Monday.\"",
        "answer": "报告必须在周一是前发出。",
        "promptZh": "把这句话翻译成中文：“The report must be sent by Monday.”",
        "answerZh": "参考译文：报告必须在周一是前发出。"
      },
      {
        "id": "mg6-063-ex2",
        "prompt": "Translate this Chinese sentence into English: \"报告必须在周一是前发出。\"",
        "answer": "The report must be sent by Monday.",
        "promptZh": "把这个中文句子翻译成英文：“报告必须在周一是前发出。”",
        "answerZh": "参考译文：The report must be sent by Monday."
      },
      {
        "id": "mg6-063-ex3",
        "prompt": "Which rule does the example \"Pay the bill by the end of the month.\" illustrate? Answer with the key grammatical point.",
        "answer": "By means not later than a point in time: Please reply by Friday. Until describes a continuing situation up to a time: Wait until six.",
        "promptZh": "例句“Pay the bill by the end of the month.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：By means not later than a point in time: Please reply by Friday. Until describes a continuing situation up to a time: Wait until six."
      },
      {
        "id": "mg6-063-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The office is open until six.\".",
        "answer": "By suggests completion before a deadline, while until suggests duration. Do not use by with a continuing state.",
        "promptZh": "用一句话说明例句“The office is open until six.”适用什么用法提示。",
        "answerZh": "参考答案：By suggests completion before a deadline, while until suggests duration. Do not use by with a continuing state."
      },
      {
        "id": "mg6-063-ex5",
        "prompt": "Write one original sentence using By and until.",
        "answer": "A model answer is: I will be at home until five.",
        "promptZh": "用“By and until”写一个自己的英语句子。",
        "answerZh": "示范答案：I will be at home until five.（我五点前在家。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-064",
    "title": "Present simple questions with do does",
    "titleZh": "do/does 引导一般现在时疑问句",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "Do and does form questions in the present simple: Do you like tea? Does she work here? Does takes the base form of the main verb, with no -s. Short answers use do or does without repeating the verb. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. Do you speak English? Does he live near the school? What do you do after work? Does your sister play tennis? Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "do/does 引导一般现在时疑问句。Does takes the base form of the main verb, with no -s. Short answers use do or does without repeating the verb.\n\n例句：你说英语吗？ 他住在学校附近吗？ 你下班后做什么？ 你姐姐打网球吗？",
    "examples": [
      "Do you speak English?（你说英语吗？）",
      "Does he live near the school?（他住在学校附近吗？）",
      "What do you do after work?（你下班后做什么？）",
      "Does your sister play tennis?（你姐姐打网球吗？）"
    ],
    "exercises": [
      {
        "id": "mg6-064-ex1",
        "prompt": "Translate this sentence into Chinese: \"Do you speak English?\"",
        "answer": "你说英语吗？",
        "promptZh": "把这句话翻译成中文：“Do you speak English?”",
        "answerZh": "参考译文：你说英语吗？"
      },
      {
        "id": "mg6-064-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你说英语吗？\"",
        "answer": "Do you speak English?",
        "promptZh": "把这个中文句子翻译成英文：“你说英语吗？”",
        "answerZh": "参考译文：Do you speak English?"
      },
      {
        "id": "mg6-064-ex3",
        "prompt": "Which rule does the example \"What do you do after work?\" illustrate? Answer with the key grammatical point.",
        "answer": "Do and does form questions in the present simple: Do you like tea? Does she work here?",
        "promptZh": "例句“What do you do after work?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Do and does form questions in the present simple: Do you like tea? Does she work here?"
      },
      {
        "id": "mg6-064-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Does your sister play tennis?\".",
        "answer": "Does takes the base form of the main verb, with no -s. Short answers use do or does without repeating the verb.",
        "promptZh": "用一句话说明例句“Does your sister play tennis?”适用什么用法提示。",
        "answerZh": "参考答案：Does takes the base form of the main verb, with no -s. Short answers use do or does without repeating the verb."
      },
      {
        "id": "mg6-064-ex5",
        "prompt": "Write one original sentence using Present simple questions with do does.",
        "answer": "A model answer is: Does he live near the school?",
        "promptZh": "用“Present simple questions with do does”写一个自己的英语句子。",
        "answerZh": "示范答案：Does he live near the school?（他住在学校附近吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-065",
    "title": "Present simple negatives",
    "titleZh": "一般现在时否定句",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "Don't and doesn't form negative sentences in the present simple: I don't like coffee, and she doesn't like tea. After doesn't, the main verb takes the base form with no -s. The full forms are do not and does not. Practise the form in a short answer before using it in a longer text. Four short examples show the pattern at work. I don't have a car. He doesn't eat meat. We don't live in the city centre. She doesn't watch much television. Each example uses familiar vocabulary so that the grammar is easy to see. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "一般现在时否定句。After doesn't, the main verb takes the base form with no -s. The full forms are do not and does not.\n\n例句：我没有车。 他不吃肉。 我们不住在市中心。 她不怎么看电视。",
    "examples": [
      "I don't have a car.（我没有车。）",
      "He doesn't eat meat.（他不吃肉。）",
      "We don't live in the city centre.（我们不住在市中心。）",
      "She doesn't watch much television.（她不怎么看电视。）"
    ],
    "exercises": [
      {
        "id": "mg6-065-ex1",
        "prompt": "Translate this sentence into Chinese: \"I don't have a car.\"",
        "answer": "我没有车。",
        "promptZh": "把这句话翻译成中文：“I don't have a car.”",
        "answerZh": "参考译文：我没有车。"
      },
      {
        "id": "mg6-065-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我没有车。\"",
        "answer": "I don't have a car.",
        "promptZh": "把这个中文句子翻译成英文：“我没有车。”",
        "answerZh": "参考译文：I don't have a car."
      },
      {
        "id": "mg6-065-ex3",
        "prompt": "Which rule does the example \"We don't live in the city centre.\" illustrate? Answer with the key grammatical point.",
        "answer": "Don't and doesn't form negative sentences in the present simple: I don't like coffee, and she doesn't like tea.",
        "promptZh": "例句“We don't live in the city centre.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Don't and doesn't form negative sentences in the present simple: I don't like coffee, and she doesn't like tea."
      },
      {
        "id": "mg6-065-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She doesn't watch much television.\".",
        "answer": "After doesn't, the main verb takes the base form with no -s. The full forms are do not and does not.",
        "promptZh": "用一句话说明例句“She doesn't watch much television.”适用什么用法提示。",
        "answerZh": "参考答案：After doesn't, the main verb takes the base form with no -s. The full forms are do not and does not."
      },
      {
        "id": "mg6-065-ex5",
        "prompt": "Write one original sentence using Present simple negatives.",
        "answer": "A model answer is: He doesn't eat meat.",
        "promptZh": "用“Present simple negatives”写一个自己的英语句子。",
        "answerZh": "示范答案：He doesn't eat meat.（他不吃肉。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-066",
    "title": "Wh-questions",
    "titleZh": "wh- 疑问句",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "Wh-questions ask for information: where, when, why, who, what and how. The wh-word comes first, followed by the auxiliary and the subject: Where do you live? When the wh-word is the subject, there is no auxiliary: Who lives here? The word order then stays like a statement. Practise the form in a short answer before using it in a longer text. Four short examples show the pattern at work. Where do you work? Why are you late? Who lives in that house? When does the train leave? Each example uses familiar vocabulary so that the grammar is easy to see. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "wh- 疑问句。When the wh-word is the subject, there is no auxiliary: Who lives here? The word order then stays like a statement.\n\n例句：你在哪里工作？ 你为什么迟到？ 谁住在那栋房子里？ 火车什么时候开？",
    "examples": [
      "Where do you work?（你在哪里工作？）",
      "Why are you late?（你为什么迟到？）",
      "Who lives in that house?（谁住在那栋房子里？）",
      "When does the train leave?（火车什么时候开？）"
    ],
    "exercises": [
      {
        "id": "mg6-066-ex1",
        "prompt": "Translate this sentence into Chinese: \"Where do you work?\"",
        "answer": "你在哪里工作？",
        "promptZh": "把这句话翻译成中文：“Where do you work?”",
        "answerZh": "参考译文：你在哪里工作？"
      },
      {
        "id": "mg6-066-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你在哪里工作？\"",
        "answer": "Where do you work?",
        "promptZh": "把这个中文句子翻译成英文：“你在哪里工作？”",
        "answerZh": "参考译文：Where do you work?"
      },
      {
        "id": "mg6-066-ex3",
        "prompt": "Which rule does the example \"Who lives in that house?\" illustrate? Answer with the key grammatical point.",
        "answer": "Wh-questions ask for information: where, when, why, who, what and how. The wh-word comes first, followed by the auxiliary and the subject: Where do you live?",
        "promptZh": "例句“Who lives in that house?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Wh-questions ask for information: where, when, why, who, what and how. The wh-word comes first, followed by the auxiliary and the subject: Where do you live?"
      },
      {
        "id": "mg6-066-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"When does the train leave?\".",
        "answer": "When the wh-word is the subject, there is no auxiliary: Who lives here? The word order then stays like a statement.",
        "promptZh": "用一句话说明例句“When does the train leave?”适用什么用法提示。",
        "answerZh": "参考答案：When the wh-word is the subject, there is no auxiliary: Who lives here? The word order then stays like a statement."
      },
      {
        "id": "mg6-066-ex5",
        "prompt": "Write one original sentence using Wh-questions.",
        "answer": "A model answer is: Why are you late?",
        "promptZh": "用“Wh-questions”写一个自己的英语句子。",
        "answerZh": "示范答案：Why are you late?（你为什么迟到？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-067",
    "title": "How much how many how long how often",
    "titleZh": "how 引导的疑问短语",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "How much asks about an amount with an uncountable noun, and how many asks about a number with a countable noun. How long asks about duration, and how often asks about frequency. Each phrase is followed by the appropriate auxiliary and word order: How many books do you have? The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. How much money do you need? How many people came to the meeting? How long have you lived here? How often do you exercise? Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "how 引导的疑问短语。Each phrase is followed by the appropriate auxiliary and word order: How many books do you have?\n\n例句：你需要多少钱？ 多少人参加了会议？ 你在这里住了多久？ 你多久锻炼一次？",
    "examples": [
      "How much money do you need?（你需要多少钱？）",
      "How many people came to the meeting?（多少人参加了会议？）",
      "How long have you lived here?（你在这里住了多久？）",
      "How often do you exercise?（你多久锻炼一次？）"
    ],
    "exercises": [
      {
        "id": "mg6-067-ex1",
        "prompt": "Translate this sentence into Chinese: \"How much money do you need?\"",
        "answer": "你需要多少钱？",
        "promptZh": "把这句话翻译成中文：“How much money do you need?”",
        "answerZh": "参考译文：你需要多少钱？"
      },
      {
        "id": "mg6-067-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你需要多少钱？\"",
        "answer": "How much money do you need?",
        "promptZh": "把这个中文句子翻译成英文：“你需要多少钱？”",
        "answerZh": "参考译文：How much money do you need?"
      },
      {
        "id": "mg6-067-ex3",
        "prompt": "Which rule does the example \"How long have you lived here?\" illustrate? Answer with the key grammatical point.",
        "answer": "How much asks about an amount with an uncountable noun, and how many asks about a number with a countable noun. How long asks about duration, and how often asks about frequency.",
        "promptZh": "例句“How long have you lived here?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：How much asks about an amount with an uncountable noun, and how many asks about a number with a countable noun. How long asks about duration, and how often asks about frequency."
      },
      {
        "id": "mg6-067-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"How often do you exercise?\".",
        "answer": "Each phrase is followed by the appropriate auxiliary and word order: How many books do you have?",
        "promptZh": "用一句话说明例句“How often do you exercise?”适用什么用法提示。",
        "answerZh": "参考答案：Each phrase is followed by the appropriate auxiliary and word order: How many books do you have?"
      },
      {
        "id": "mg6-067-ex5",
        "prompt": "Write one original sentence using How much how many how long how often.",
        "answer": "A model answer is: How many people came to the meeting?",
        "promptZh": "用“How much how many how long how often”写一个自己的英语句子。",
        "answerZh": "示范答案：How many people came to the meeting?（多少人参加了会议？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-068",
    "title": "Would like",
    "titleZh": "would like 结构",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Would like expresses a polite want or preference: I would like a cup of tea. It is more polite than want and is often contracted to I'd like. Would like is followed by a noun or a to-infinitive. It is the same for all subjects and does not take -s. A short exercise is the best way to check whether the pattern is clear. Four short examples show the pattern at work. I would like some help with this exercise. She'd like to visit the museum. Would you like to come with us? We would like to thank everyone. Each example uses familiar vocabulary so that the grammar is easy to see. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text.",
    "contentZh": "would like 结构。Would like is followed by a noun or a to-infinitive. It is the same for all subjects and does not take -s.\n\n例句：我想要些帮助做这道题。 她想去参观博物馆。 你愿意和我们一起去吗？ 我们要感谢大家。",
    "examples": [
      "I would like some help with this exercise.（我想要些帮助做这道题。）",
      "She'd like to visit the museum.（她想去参观博物馆。）",
      "Would you like to come with us?（你愿意和我们一起去吗？）",
      "We would like to thank everyone.（我们要感谢大家。）"
    ],
    "exercises": [
      {
        "id": "mg6-068-ex1",
        "prompt": "Translate this sentence into Chinese: \"I would like some help with this exercise.\"",
        "answer": "我想要些帮助做这道题。",
        "promptZh": "把这句话翻译成中文：“I would like some help with this exercise.”",
        "answerZh": "参考译文：我想要些帮助做这道题。"
      },
      {
        "id": "mg6-068-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我想要些帮助做这道题。\"",
        "answer": "I would like some help with this exercise.",
        "promptZh": "把这个中文句子翻译成英文：“我想要些帮助做这道题。”",
        "answerZh": "参考译文：I would like some help with this exercise."
      },
      {
        "id": "mg6-068-ex3",
        "prompt": "Which rule does the example \"Would you like to come with us?\" illustrate? Answer with the key grammatical point.",
        "answer": "Would like expresses a polite want or preference: I would like a cup of tea. It is more polite than want and is often contracted to I'd like.",
        "promptZh": "例句“Would you like to come with us?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Would like expresses a polite want or preference: I would like a cup of tea. It is more polite than want and is often contracted to I'd like."
      },
      {
        "id": "mg6-068-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We would like to thank everyone.\".",
        "answer": "Would like is followed by a noun or a to-infinitive. It is the same for all subjects and does not take -s.",
        "promptZh": "用一句话说明例句“We would like to thank everyone.”适用什么用法提示。",
        "answerZh": "参考答案：Would like is followed by a noun or a to-infinitive. It is the same for all subjects and does not take -s."
      },
      {
        "id": "mg6-068-ex5",
        "prompt": "Write one original sentence using Would like.",
        "answer": "A model answer is: She'd like to visit the museum.",
        "promptZh": "用“Would like”写一个自己的英语句子。",
        "answerZh": "示范答案：She'd like to visit the museum.（她想去参观博物馆。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-069",
    "title": "Want to and would like to",
    "titleZh": "want to 与 would like to",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Want to expresses a desire directly, while would like to is a polite and softer way of saying the same thing: I want to leave, or I would like to leave. Want takes -s with he, she and it, while would is the same for all subjects. Would like is common in offers and requests. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. I want to learn Spanish next year. She would like to join the club. Do you want to go for a walk? We would like to stay a little longer. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "want to 与 would like to。Want takes -s with he, she and it, while would is the same for all subjects. Would like is common in offers and requests.\n\n例句：我明年想学西班牙语。 她想加入俱乐部。 你想去散步吗？ 我们想再待一会儿。",
    "examples": [
      "I want to learn Spanish next year.（我明年想学西班牙语。）",
      "She would like to join the club.（她想加入俱乐部。）",
      "Do you want to go for a walk?（你想去散步吗？）",
      "We would like to stay a little longer.（我们想再待一会儿。）"
    ],
    "exercises": [
      {
        "id": "mg6-069-ex1",
        "prompt": "Translate this sentence into Chinese: \"I want to learn Spanish next year.\"",
        "answer": "我明年想学西班牙语。",
        "promptZh": "把这句话翻译成中文：“I want to learn Spanish next year.”",
        "answerZh": "参考译文：我明年想学西班牙语。"
      },
      {
        "id": "mg6-069-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我明年想学西班牙语。\"",
        "answer": "I want to learn Spanish next year.",
        "promptZh": "把这个中文句子翻译成英文：“我明年想学西班牙语。”",
        "answerZh": "参考译文：I want to learn Spanish next year."
      },
      {
        "id": "mg6-069-ex3",
        "prompt": "Which rule does the example \"Do you want to go for a walk?\" illustrate? Answer with the key grammatical point.",
        "answer": "Want to expresses a desire directly, while would like to is a polite and softer way of saying the same thing: I want to leave, or I would like to leave.",
        "promptZh": "例句“Do you want to go for a walk?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Want to expresses a desire directly, while would like to is a polite and softer way of saying the same thing: I want to leave, or I would like to leave."
      },
      {
        "id": "mg6-069-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We would like to stay a little longer.\".",
        "answer": "Want takes -s with he, she and it, while would is the same for all subjects. Would like is common in offers and requests.",
        "promptZh": "用一句话说明例句“We would like to stay a little longer.”适用什么用法提示。",
        "answerZh": "参考答案：Want takes -s with he, she and it, while would is the same for all subjects. Would like is common in offers and requests."
      },
      {
        "id": "mg6-069-ex5",
        "prompt": "Write one original sentence using Want to and would like to.",
        "answer": "A model answer is: She would like to join the club.",
        "promptZh": "用“Want to and would like to”写一个自己的英语句子。",
        "answerZh": "示范答案：She would like to join the club.（她想加入俱乐部。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-070",
    "title": "Let's shall we why don't we",
    "titleZh": "提出建议的结构",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "Let's is used to suggest an action that includes the speaker: Let's go for a walk. Shall we and Why don't we are alternative ways of making a suggestion. Let's is followed by a bare infinitive. A negative suggestion is Let's not or Let's not go. These forms are common in conversation. Practise the form in a short answer before using it in a longer text. Four short examples show the pattern at work. Let's have a break now. Shall we meet at six? Why don't we take a taxi? Let's not argue about it. Each example uses familiar vocabulary so that the grammar is easy to see. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully.",
    "contentZh": "提出建议的结构。Let's is followed by a bare infinitive. A negative suggestion is Let's not or Let's not go. These forms are common in conversation.\n\n例句：我们现在休息一下吧。 我们六点见面好吗？ 我们为什么不打车呢？ 我们别为此争论了。",
    "examples": [
      "Let's have a break now.（我们现在休息一下吧。）",
      "Shall we meet at six?（我们六点见面好吗？）",
      "Why don't we take a taxi?（我们为什么不打车呢？）",
      "Let's not argue about it.（我们别为此争论了。）"
    ],
    "exercises": [
      {
        "id": "mg6-070-ex1",
        "prompt": "Translate this sentence into Chinese: \"Let's have a break now.\"",
        "answer": "我们现在休息一下吧。",
        "promptZh": "把这句话翻译成中文：“Let's have a break now.”",
        "answerZh": "参考译文：我们现在休息一下吧。"
      },
      {
        "id": "mg6-070-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我们现在休息一下吧。\"",
        "answer": "Let's have a break now.",
        "promptZh": "把这个中文句子翻译成英文：“我们现在休息一下吧。”",
        "answerZh": "参考译文：Let's have a break now."
      },
      {
        "id": "mg6-070-ex3",
        "prompt": "Which rule does the example \"Why don't we take a taxi?\" illustrate? Answer with the key grammatical point.",
        "answer": "Let's is used to suggest an action that includes the speaker: Let's go for a walk. Shall we and Why don't we are alternative ways of making a suggestion.",
        "promptZh": "例句“Why don't we take a taxi?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Let's is used to suggest an action that includes the speaker: Let's go for a walk. Shall we and Why don't we are alternative ways of making a suggestion."
      },
      {
        "id": "mg6-070-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Let's not argue about it.\".",
        "answer": "Let's is followed by a bare infinitive. A negative suggestion is Let's not or Let's not go. These forms are common in conversation.",
        "promptZh": "用一句话说明例句“Let's not argue about it.”适用什么用法提示。",
        "answerZh": "参考答案：Let's is followed by a bare infinitive. A negative suggestion is Let's not or Let's not go. These forms are common in conversation."
      },
      {
        "id": "mg6-070-ex5",
        "prompt": "Write one original sentence using Let's shall we why don't we.",
        "answer": "A model answer is: Shall we meet at six?",
        "promptZh": "用“Let's shall we why don't we”写一个自己的英语句子。",
        "answerZh": "示范答案：Shall we meet at six?（我们六点见面好吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-071",
    "title": "Could you and would you",
    "titleZh": "could you/would you 礼貌请求",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Could you and Would you are polite ways of asking someone to do a particular action: Could you open the window, please? Would you is slightly more formal than Could you. Both are followed by a base form and are used for requests, not for describing ability. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. Could you pass me the salt, please? Would you mind waiting a moment? Could you speak more slowly, please? Would you help me carry this? Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text.",
    "contentZh": "could you/would you 礼貌请求。Would you is slightly more formal than Could you. Both are followed by a base form and are used for requests, not for describing ability.\n\n例句：能把盐递给我吗？ 你介意等一会儿吗？ 你能说慢一点吗？ 你能帮我搬这个吗？",
    "examples": [
      "Could you pass me the salt, please?（能把盐递给我吗？）",
      "Would you mind waiting a moment?（你介意等一会儿吗？）",
      "Could you speak more slowly, please?（你能说慢一点吗？）",
      "Would you help me carry this?（你能帮我搬这个吗？）"
    ],
    "exercises": [
      {
        "id": "mg6-071-ex1",
        "prompt": "Translate this sentence into Chinese: \"Could you pass me the salt, please?\"",
        "answer": "能把盐递给我吗？",
        "promptZh": "把这句话翻译成中文：“Could you pass me the salt, please?”",
        "answerZh": "参考译文：能把盐递给我吗？"
      },
      {
        "id": "mg6-071-ex2",
        "prompt": "Translate this Chinese sentence into English: \"能把盐递给我吗？\"",
        "answer": "Could you pass me the salt, please?",
        "promptZh": "把这个中文句子翻译成英文：“能把盐递给我吗？”",
        "answerZh": "参考译文：Could you pass me the salt, please?"
      },
      {
        "id": "mg6-071-ex3",
        "prompt": "Which rule does the example \"Could you speak more slowly, please?\" illustrate? Answer with the key grammatical point.",
        "answer": "Could you and Would you are polite ways of asking someone to do a particular action: Could you open the window, please?",
        "promptZh": "例句“Could you speak more slowly, please?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Could you and Would you are polite ways of asking someone to do a particular action: Could you open the window, please?"
      },
      {
        "id": "mg6-071-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Would you help me carry this?\".",
        "answer": "Would you is slightly more formal than Could you. Both are followed by a base form and are used for requests, not for describing ability.",
        "promptZh": "用一句话说明例句“Would you help me carry this?”适用什么用法提示。",
        "answerZh": "参考答案：Would you is slightly more formal than Could you. Both are followed by a base form and are used for requests, not for describing ability."
      },
      {
        "id": "mg6-071-ex5",
        "prompt": "Write one original sentence using Could you and would you.",
        "answer": "A model answer is: Would you mind waiting a moment?",
        "promptZh": "用“Could you and would you”写一个自己的英语句子。",
        "answerZh": "示范答案：Would you mind waiting a moment?（你介意等一会儿吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-072",
    "title": "Polite refusals",
    "titleZh": "礼貌拒绝",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "I'd love to but and I'm afraid are common ways to refuse an invitation politely: I'd love to come, but I am busy. I'm afraid I cannot help. A polite refusal often gives a short reason. The phrase Thanks anyway can soften the refusal further. A short exercise is the best way to check whether the pattern is clear. Four short examples show the pattern at work. I'd love to come, but I have to work. I'm afraid I can't lend you the book. Thanks, but I've already eaten. Sorry, I can't help you with that. Each example uses familiar vocabulary so that the grammar is easy to see. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations.",
    "contentZh": "礼貌拒绝。A polite refusal often gives a short reason. The phrase Thanks anyway can soften the refusal further.\n\n例句：我很想去，但得工作。 恐怕我不能借书给你。 谢谢，但我已经吃过了。 抱歉，这事我帮不了。",
    "examples": [
      "I'd love to come, but I have to work.（我很想去，但得工作。）",
      "I'm afraid I can't lend you the book.（恐怕我不能借书给你。）",
      "Thanks, but I've already eaten.（谢谢，但我已经吃过了。）",
      "Sorry, I can't help you with that.（抱歉，这事我帮不了。）"
    ],
    "exercises": [
      {
        "id": "mg6-072-ex1",
        "prompt": "Translate this sentence into Chinese: \"I'd love to come, but I have to work.\"",
        "answer": "我很想去，但得工作。",
        "promptZh": "把这句话翻译成中文：“I'd love to come, but I have to work.”",
        "answerZh": "参考译文：我很想去，但得工作。"
      },
      {
        "id": "mg6-072-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我很想去，但得工作。\"",
        "answer": "I'd love to come, but I have to work.",
        "promptZh": "把这个中文句子翻译成英文：“我很想去，但得工作。”",
        "answerZh": "参考译文：I'd love to come, but I have to work."
      },
      {
        "id": "mg6-072-ex3",
        "prompt": "Which rule does the example \"Thanks, but I've already eaten.\" illustrate? Answer with the key grammatical point.",
        "answer": "I'd love to but and I'm afraid are common ways to refuse an invitation politely: I'd love to come, but I am busy. I'm afraid I cannot help.",
        "promptZh": "例句“Thanks, but I've already eaten.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：I'd love to but and I'm afraid are common ways to refuse an invitation politely: I'd love to come, but I am busy. I'm afraid I cannot help."
      },
      {
        "id": "mg6-072-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Sorry, I can't help you with that.\".",
        "answer": "A polite refusal often gives a short reason. The phrase Thanks anyway can soften the refusal further.",
        "promptZh": "用一句话说明例句“Sorry, I can't help you with that.”适用什么用法提示。",
        "answerZh": "参考答案：A polite refusal often gives a short reason. The phrase Thanks anyway can soften the refusal further."
      },
      {
        "id": "mg6-072-ex5",
        "prompt": "Write one original sentence using Polite refusals.",
        "answer": "A model answer is: I'm afraid I can't lend you the book.",
        "promptZh": "用“Polite refusals”写一个自己的英语句子。",
        "answerZh": "示范答案：I'm afraid I can't lend you the book.（恐怕我不能借书给你。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-073",
    "title": "So do I and neither do I",
    "titleZh": "so do I/neither do I",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "So do I adds an agreeing positive statement, and Neither do I adds an agreeing negative statement: I like tea. So do I. I don't like coffee. Neither do I. The auxiliary after so or neither must match the tense and modal of the first clause. The subject comes after the auxiliary. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. I enjoy the course. So do I. She can't swim. Neither can I. They have finished. So have we. I never arrive late. Neither does he. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "so do I/neither do I。The auxiliary after so or neither must match the tense and modal of the first clause. The subject comes after the auxiliary.\n\n例句：我喜欢这门课。我也喜欢。 她不会游泳。我也不会。 他们完成了。我们也完成了。 我从不迟到。他也不。",
    "examples": [
      "I enjoy the course. So do I.（我喜欢这门课。我也喜欢。）",
      "She can't swim. Neither can I.（她不会游泳。我也不会。）",
      "They have finished. So have we.（他们完成了。我们也完成了。）",
      "I never arrive late. Neither does he.（我从不迟到。他也不。）"
    ],
    "exercises": [
      {
        "id": "mg6-073-ex1",
        "prompt": "Translate this sentence into Chinese: \"I enjoy the course. So do I.\"",
        "answer": "我喜欢这门课。我也喜欢。",
        "promptZh": "把这句话翻译成中文：“I enjoy the course. So do I.”",
        "answerZh": "参考译文：我喜欢这门课。我也喜欢。"
      },
      {
        "id": "mg6-073-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我喜欢这门课。我也喜欢。\"",
        "answer": "I enjoy the course. So do I.",
        "promptZh": "把这个中文句子翻译成英文：“我喜欢这门课。我也喜欢。”",
        "answerZh": "参考译文：I enjoy the course. So do I."
      },
      {
        "id": "mg6-073-ex3",
        "prompt": "Which rule does the example \"They have finished. So have we.\" illustrate? Answer with the key grammatical point.",
        "answer": "So do I adds an agreeing positive statement, and Neither do I adds an agreeing negative statement: I like tea. So do I. I don't like coffee. Neither do I.",
        "promptZh": "例句“They have finished. So have we.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：So do I adds an agreeing positive statement, and Neither do I adds an agreeing negative statement: I like tea. So do I. I don't like coffee. Neither do I."
      },
      {
        "id": "mg6-073-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I never arrive late. Neither does he.\".",
        "answer": "The auxiliary after so or neither must match the tense and modal of the first clause. The subject comes after the auxiliary.",
        "promptZh": "用一句话说明例句“I never arrive late. Neither does he.”适用什么用法提示。",
        "answerZh": "参考答案：The auxiliary after so or neither must match the tense and modal of the first clause. The subject comes after the auxiliary."
      },
      {
        "id": "mg6-073-ex5",
        "prompt": "Write one original sentence using So do I and neither do I.",
        "answer": "A model answer is: She can't swim. Neither can I.",
        "promptZh": "用“So do I and neither do I”写一个自己的英语句子。",
        "answerZh": "示范答案：She can't swim. Neither can I.（她不会游泳。我也不会。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-074",
    "title": "Too and either",
    "titleZh": "too 与 either",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Too is used at the end of a positive sentence to mean also, while either is used at the end of a negative sentence: I like it too. I don't like it either. Too is common in speech and can be placed after the subject in formal writing. Either only appears in negative contexts. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. I want a coffee too. She doesn't like tea either. We are coming too. He couldn't come either. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "too 与 either。Too is common in speech and can be placed after the subject in formal writing. Either only appears in negative contexts.\n\n例句：我也要一杯咖啡。 她也不喜欢茶。 我们也来。 他也来不了。",
    "examples": [
      "I want a coffee too.（我也要一杯咖啡。）",
      "She doesn't like tea either.（她也不喜欢茶。）",
      "We are coming too.（我们也来。）",
      "He couldn't come either.（他也来不了。）"
    ],
    "exercises": [
      {
        "id": "mg6-074-ex1",
        "prompt": "Translate this sentence into Chinese: \"I want a coffee too.\"",
        "answer": "我也要一杯咖啡。",
        "promptZh": "把这句话翻译成中文：“I want a coffee too.”",
        "answerZh": "参考译文：我也要一杯咖啡。"
      },
      {
        "id": "mg6-074-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我也要一杯咖啡。\"",
        "answer": "I want a coffee too.",
        "promptZh": "把这个中文句子翻译成英文：“我也要一杯咖啡。”",
        "answerZh": "参考译文：I want a coffee too."
      },
      {
        "id": "mg6-074-ex3",
        "prompt": "Which rule does the example \"We are coming too.\" illustrate? Answer with the key grammatical point.",
        "answer": "Too is used at the end of a positive sentence to mean also, while either is used at the end of a negative sentence: I like it too. I don't like it either.",
        "promptZh": "例句“We are coming too.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Too is used at the end of a positive sentence to mean also, while either is used at the end of a negative sentence: I like it too. I don't like it either."
      },
      {
        "id": "mg6-074-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He couldn't come either.\".",
        "answer": "Too is common in speech and can be placed after the subject in formal writing. Either only appears in negative contexts.",
        "promptZh": "用一句话说明例句“He couldn't come either.”适用什么用法提示。",
        "answerZh": "参考答案：Too is common in speech and can be placed after the subject in formal writing. Either only appears in negative contexts."
      },
      {
        "id": "mg6-074-ex5",
        "prompt": "Write one original sentence using Too and either.",
        "answer": "A model answer is: She doesn't like tea either.",
        "promptZh": "用“Too and either”写一个自己的英语句子。",
        "answerZh": "示范答案：She doesn't like tea either.（她也不喜欢茶。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-075",
    "title": "Because so although but",
    "titleZh": "because/so/although/but",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Because gives a reason, so gives a result, although introduces a contrast, and but connects two contrasting ideas. Because and although introduce a subordinate clause, while so and but connect two main clauses. Do not use because and so together for the same link. Try changing one word in an example and see whether the sentence still works. Four short examples show the pattern at work. I stayed home because it rained. It rained, so we stayed home. Although it rained, we went out. It was small but comfortable. Each example uses familiar vocabulary so that the grammar is easy to see. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example.",
    "contentZh": "because/so/although/but。Because and although introduce a subordinate clause, while so and but connect two main clauses. Do not use because and so together for the same link.\n\n例句：因为下雨我待在家里。 下雨了，所以我们待在家里。 虽然下雨，我们还是出去了。 它虽小但舒服。",
    "examples": [
      "I stayed home because it rained.（因为下雨我待在家里。）",
      "It rained, so we stayed home.（下雨了，所以我们待在家里。）",
      "Although it rained, we went out.（虽然下雨，我们还是出去了。）",
      "It was small but comfortable.（它虽小但舒服。）"
    ],
    "exercises": [
      {
        "id": "mg6-075-ex1",
        "prompt": "Translate this sentence into Chinese: \"I stayed home because it rained.\"",
        "answer": "因为下雨我待在家里。",
        "promptZh": "把这句话翻译成中文：“I stayed home because it rained.”",
        "answerZh": "参考译文：因为下雨我待在家里。"
      },
      {
        "id": "mg6-075-ex2",
        "prompt": "Translate this Chinese sentence into English: \"因为下雨我待在家里。\"",
        "answer": "I stayed home because it rained.",
        "promptZh": "把这个中文句子翻译成英文：“因为下雨我待在家里。”",
        "answerZh": "参考译文：I stayed home because it rained."
      },
      {
        "id": "mg6-075-ex3",
        "prompt": "Which rule does the example \"Although it rained, we went out.\" illustrate? Answer with the key grammatical point.",
        "answer": "Because gives a reason, so gives a result, although introduces a contrast, and but connects two contrasting ideas.",
        "promptZh": "例句“Although it rained, we went out.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Because gives a reason, so gives a result, although introduces a contrast, and but connects two contrasting ideas."
      },
      {
        "id": "mg6-075-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It was small but comfortable.\".",
        "answer": "Because and although introduce a subordinate clause, while so and but connect two main clauses. Do not use because and so together for the same link.",
        "promptZh": "用一句话说明例句“It was small but comfortable.”适用什么用法提示。",
        "answerZh": "参考答案：Because and although introduce a subordinate clause, while so and but connect two main clauses. Do not use because and so together for the same link."
      },
      {
        "id": "mg6-075-ex5",
        "prompt": "Write one original sentence using Because so although but.",
        "answer": "A model answer is: It rained, so we stayed home.",
        "promptZh": "用“Because so although but”写一个自己的英语句子。",
        "answerZh": "示范答案：It rained, so we stayed home.（下雨了，所以我们待在家里。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-076",
    "title": "Coordination with and but or so",
    "titleZh": "and/but/or/so 并列",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "And adds information, but introduces a contrast, or offers a choice, and so introduces a result: I bought bread and milk, but I forgot the cheese. These connectors join two clauses of equal status. A comma is often used before but or so when the second clause is long. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. I opened the door and walked in. She wanted to come, but she was ill. Hurry up, or you will miss the bus. The road was closed, so we turned back. Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "and/but/or/so 并列。These connectors join two clauses of equal status. A comma is often used before but or so when the second clause is long.\n\n例句：我打开门走了进去。 她想来，但生病了。 快点，否则错过公交。 路封了，所以我们折返。",
    "examples": [
      "I opened the door and walked in.（我打开门走了进去。）",
      "She wanted to come, but she was ill.（她想来，但生病了。）",
      "Hurry up, or you will miss the bus.（快点，否则错过公交。）",
      "The road was closed, so we turned back.（路封了，所以我们折返。）"
    ],
    "exercises": [
      {
        "id": "mg6-076-ex1",
        "prompt": "Translate this sentence into Chinese: \"I opened the door and walked in.\"",
        "answer": "我打开门走了进去。",
        "promptZh": "把这句话翻译成中文：“I opened the door and walked in.”",
        "answerZh": "参考译文：我打开门走了进去。"
      },
      {
        "id": "mg6-076-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我打开门走了进去。\"",
        "answer": "I opened the door and walked in.",
        "promptZh": "把这个中文句子翻译成英文：“我打开门走了进去。”",
        "answerZh": "参考译文：I opened the door and walked in."
      },
      {
        "id": "mg6-076-ex3",
        "prompt": "Which rule does the example \"Hurry up, or you will miss the bus.\" illustrate? Answer with the key grammatical point.",
        "answer": "And adds information, but introduces a contrast, or offers a choice, and so introduces a result: I bought bread and milk, but I forgot the cheese.",
        "promptZh": "例句“Hurry up, or you will miss the bus.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：And adds information, but introduces a contrast, or offers a choice, and so introduces a result: I bought bread and milk, but I forgot the cheese."
      },
      {
        "id": "mg6-076-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The road was closed, so we turned back.\".",
        "answer": "These connectors join two clauses of equal status. A comma is often used before but or so when the second clause is long.",
        "promptZh": "用一句话说明例句“The road was closed, so we turned back.”适用什么用法提示。",
        "answerZh": "参考答案：These connectors join two clauses of equal status. A comma is often used before but or so when the second clause is long."
      },
      {
        "id": "mg6-076-ex5",
        "prompt": "Write one original sentence using Coordination with and but or so.",
        "answer": "A model answer is: She wanted to come, but she was ill.",
        "promptZh": "用“Coordination with and but or so”写一个自己的英语句子。",
        "answerZh": "示范答案：She wanted to come, but she was ill.（她想来，但生病了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-077",
    "title": "When while and if clauses",
    "titleZh": "when/while/if 从句",
    "level": "elementary",
    "category": "Clauses",
    "content": "When and while introduce time clauses, and if introduces a condition: Call me when you arrive. While I was out, it rained. If you need help, ask me. In a future time clause, use present simple rather than will: when she comes, not when she will come. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. I will call you when I arrive. While we were waiting, the bus came. If it rains, we will cancel the trip. Take an umbrella if you go out. Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "when/while/if 从句。In a future time clause, use present simple rather than will: when she comes, not when she will come.\n\n例句：我到时给你打电话。 我们等的时候公交来了。 如果下雨，我们取消旅行。 出门带把伞。",
    "examples": [
      "I will call you when I arrive.（我到时给你打电话。）",
      "While we were waiting, the bus came.（我们等的时候公交来了。）",
      "If it rains, we will cancel the trip.（如果下雨，我们取消旅行。）",
      "Take an umbrella if you go out.（出门带把伞。）"
    ],
    "exercises": [
      {
        "id": "mg6-077-ex1",
        "prompt": "Translate this sentence into Chinese: \"I will call you when I arrive.\"",
        "answer": "我到时给你打电话。",
        "promptZh": "把这句话翻译成中文：“I will call you when I arrive.”",
        "answerZh": "参考译文：我到时给你打电话。"
      },
      {
        "id": "mg6-077-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我到时给你打电话。\"",
        "answer": "I will call you when I arrive.",
        "promptZh": "把这个中文句子翻译成英文：“我到时给你打电话。”",
        "answerZh": "参考译文：I will call you when I arrive."
      },
      {
        "id": "mg6-077-ex3",
        "prompt": "Which rule does the example \"If it rains, we will cancel the trip.\" illustrate? Answer with the key grammatical point.",
        "answer": "When and while introduce time clauses, and if introduces a condition: Call me when you arrive. While I was out, it rained. If you need help, ask me.",
        "promptZh": "例句“If it rains, we will cancel the trip.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：When and while introduce time clauses, and if introduces a condition: Call me when you arrive. While I was out, it rained. If you need help, ask me."
      },
      {
        "id": "mg6-077-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Take an umbrella if you go out.\".",
        "answer": "In a future time clause, use present simple rather than will: when she comes, not when she will come.",
        "promptZh": "用一句话说明例句“Take an umbrella if you go out.”适用什么用法提示。",
        "answerZh": "参考答案：In a future time clause, use present simple rather than will: when she comes, not when she will come."
      },
      {
        "id": "mg6-077-ex5",
        "prompt": "Write one original sentence using When while and if clauses.",
        "answer": "A model answer is: While we were waiting, the bus came.",
        "promptZh": "用“When while and if clauses”写一个自己的英语句子。",
        "answerZh": "示范答案：While we were waiting, the bus came.（我们等的时候公交来了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-078",
    "title": "Reported statements",
    "titleZh": "间接陈述",
    "level": "junior",
    "category": "Clauses",
    "content": "Reported statements change pronouns and often move the tense one step back: She said that she was tired. The conjunction that can often be omitted. If the reporting verb is in the past, a present tense usually becomes past, and past simple often becomes past perfect. Use this only when the original situation is still relevant. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. He said that he was busy. She told me that she had finished. They said they would come early. I thought that the answer was wrong. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "间接陈述。If the reporting verb is in the past, a present tense usually becomes past, and past simple often becomes past perfect. Use this only when the original situation is still relevant.\n\n例句：他说他很忙。 她告诉我她已经完成了。 他们说会早点来。 我以为答案错了。",
    "examples": [
      "He said that he was busy.（他说他很忙。）",
      "She told me that she had finished.（她告诉我她已经完成了。）",
      "They said they would come early.（他们说会早点来。）",
      "I thought that the answer was wrong.（我以为答案错了。）"
    ],
    "exercises": [
      {
        "id": "mg6-078-ex1",
        "prompt": "Translate this sentence into Chinese: \"He said that he was busy.\"",
        "answer": "他说他很忙。",
        "promptZh": "把这句话翻译成中文：“He said that he was busy.”",
        "answerZh": "参考译文：他说他很忙。"
      },
      {
        "id": "mg6-078-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他说他很忙。\"",
        "answer": "He said that he was busy.",
        "promptZh": "把这个中文句子翻译成英文：“他说他很忙。”",
        "answerZh": "参考译文：He said that he was busy."
      },
      {
        "id": "mg6-078-ex3",
        "prompt": "Which rule does the example \"They said they would come early.\" illustrate? Answer with the key grammatical point.",
        "answer": "Reported statements change pronouns and often move the tense one step back: She said that she was tired. The conjunction that can often be omitted.",
        "promptZh": "例句“They said they would come early.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Reported statements change pronouns and often move the tense one step back: She said that she was tired. The conjunction that can often be omitted."
      },
      {
        "id": "mg6-078-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I thought that the answer was wrong.\".",
        "answer": "If the reporting verb is in the past, a present tense usually becomes past, and past simple often becomes past perfect. Use this only when the original situation is still relevant.",
        "promptZh": "用一句话说明例句“I thought that the answer was wrong.”适用什么用法提示。",
        "answerZh": "参考答案：If the reporting verb is in the past, a present tense usually becomes past, and past simple often becomes past perfect. Use this only when the original situation is still relevant."
      },
      {
        "id": "mg6-078-ex5",
        "prompt": "Write one original sentence using Reported statements.",
        "answer": "A model answer is: She told me that she had finished.",
        "promptZh": "用“Reported statements”写一个自己的英语句子。",
        "answerZh": "示范答案：She told me that she had finished.（她告诉我她已经完成了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-079",
    "title": "Reported questions",
    "titleZh": "间接疑问",
    "level": "junior",
    "category": "Clauses",
    "content": "Reported questions use statement word order and do not take a question mark: She asked where I lived. Do and does are removed when the main verb is used. Yes or no questions are introduced by if or whether: He asked if I was ready. The pronoun and tense change as in reported statements. This pattern is common in everyday English and in simple written work. Four short examples show the pattern at work. She asked where I worked. He asked whether I was ready. They asked what time the train left. I asked her why she was late. Each example uses familiar vocabulary so that the grammar is easy to see. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example.",
    "contentZh": "间接疑问。Yes or no questions are introduced by if or whether: He asked if I was ready. The pronoun and tense change as in reported statements.\n\n例句：她问我在哪里工作。 他问我是否准备好了。 他们问火车几点开。 我问她为什么迟到。",
    "examples": [
      "She asked where I worked.（她问我在哪里工作。）",
      "He asked whether I was ready.（他问我是否准备好了。）",
      "They asked what time the train left.（他们问火车几点开。）",
      "I asked her why she was late.（我问她为什么迟到。）"
    ],
    "exercises": [
      {
        "id": "mg6-079-ex1",
        "prompt": "Translate this sentence into Chinese: \"She asked where I worked.\"",
        "answer": "她问我在哪里工作。",
        "promptZh": "把这句话翻译成中文：“She asked where I worked.”",
        "answerZh": "参考译文：她问我在哪里工作。"
      },
      {
        "id": "mg6-079-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她问我在哪里工作。\"",
        "answer": "She asked where I worked.",
        "promptZh": "把这个中文句子翻译成英文：“她问我在哪里工作。”",
        "answerZh": "参考译文：She asked where I worked."
      },
      {
        "id": "mg6-079-ex3",
        "prompt": "Which rule does the example \"They asked what time the train left.\" illustrate? Answer with the key grammatical point.",
        "answer": "Reported questions use statement word order and do not take a question mark: She asked where I lived. Do and does are removed when the main verb is used.",
        "promptZh": "例句“They asked what time the train left.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Reported questions use statement word order and do not take a question mark: She asked where I lived. Do and does are removed when the main verb is used."
      },
      {
        "id": "mg6-079-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I asked her why she was late.\".",
        "answer": "Yes or no questions are introduced by if or whether: He asked if I was ready. The pronoun and tense change as in reported statements.",
        "promptZh": "用一句话说明例句“I asked her why she was late.”适用什么用法提示。",
        "answerZh": "参考答案：Yes or no questions are introduced by if or whether: He asked if I was ready. The pronoun and tense change as in reported statements."
      },
      {
        "id": "mg6-079-ex5",
        "prompt": "Write one original sentence using Reported questions.",
        "answer": "A model answer is: He asked whether I was ready.",
        "promptZh": "用“Reported questions”写一个自己的英语句子。",
        "answerZh": "示范答案：He asked whether I was ready.（他问我是否准备好了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-080",
    "title": "Reported commands",
    "titleZh": "间接命令",
    "level": "junior",
    "category": "Clauses",
    "content": "Reported commands use a to-infinitive: The teacher told us to open our books. Negatives use not to: She told me not to be late. Ask and tell are common reporting verbs for commands. The pronoun changes to reflect who is speaking and who is listening. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. The coach told us to run faster. She asked me to wait outside. He told them not to make noise. The doctor advised him to rest. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "间接命令。Ask and tell are common reporting verbs for commands. The pronoun changes to reflect who is speaking and who is listening.\n\n例句：教练叫我们跑快些。 她叫我在外面等。 他叫他们别吵。 医生建议他休息。",
    "examples": [
      "The coach told us to run faster.（教练叫我们跑快些。）",
      "She asked me to wait outside.（她叫我在外面等。）",
      "He told them not to make noise.（他叫他们别吵。）",
      "The doctor advised him to rest.（医生建议他休息。）"
    ],
    "exercises": [
      {
        "id": "mg6-080-ex1",
        "prompt": "Translate this sentence into Chinese: \"The coach told us to run faster.\"",
        "answer": "教练叫我们跑快些。",
        "promptZh": "把这句话翻译成中文：“The coach told us to run faster.”",
        "answerZh": "参考译文：教练叫我们跑快些。"
      },
      {
        "id": "mg6-080-ex2",
        "prompt": "Translate this Chinese sentence into English: \"教练叫我们跑快些。\"",
        "answer": "The coach told us to run faster.",
        "promptZh": "把这个中文句子翻译成英文：“教练叫我们跑快些。”",
        "answerZh": "参考译文：The coach told us to run faster."
      },
      {
        "id": "mg6-080-ex3",
        "prompt": "Which rule does the example \"He told them not to make noise.\" illustrate? Answer with the key grammatical point.",
        "answer": "Reported commands use a to-infinitive: The teacher told us to open our books. Negatives use not to: She told me not to be late.",
        "promptZh": "例句“He told them not to make noise.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Reported commands use a to-infinitive: The teacher told us to open our books. Negatives use not to: She told me not to be late."
      },
      {
        "id": "mg6-080-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The doctor advised him to rest.\".",
        "answer": "Ask and tell are common reporting verbs for commands. The pronoun changes to reflect who is speaking and who is listening.",
        "promptZh": "用一句话说明例句“The doctor advised him to rest.”适用什么用法提示。",
        "answerZh": "参考答案：Ask and tell are common reporting verbs for commands. The pronoun changes to reflect who is speaking and who is listening."
      },
      {
        "id": "mg6-080-ex5",
        "prompt": "Write one original sentence using Reported commands.",
        "answer": "A model answer is: She asked me to wait outside.",
        "promptZh": "用“Reported commands”写一个自己的英语句子。",
        "answerZh": "示范答案：She asked me to wait outside.（她叫我在外面等。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-081",
    "title": "Say tell and ask",
    "titleZh": "say/tell/ask 的区别",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Say focuses on the words spoken and does not take a personal object directly: He said that he was tired. Tell takes a person as an object: He told me the news. Ask is used for questions and requests: She asked a question, or she asked me to help. Do not say tell to me a story. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. He said that he would return. She told me a secret. I asked him a difficult question. They said nothing about the delay. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "say/tell/ask 的区别。Ask is used for questions and requests: She asked a question, or she asked me to help. Do not say tell to me a story.\n\n例句：他说他会回来。 她告诉我一个秘密。 我问了他一个难题。 他们对延误只字未提。",
    "examples": [
      "He said that he would return.（他说他会回来。）",
      "She told me a secret.（她告诉我一个秘密。）",
      "I asked him a difficult question.（我问了他一个难题。）",
      "They said nothing about the delay.（他们对延误只字未提。）"
    ],
    "exercises": [
      {
        "id": "mg6-081-ex1",
        "prompt": "Translate this sentence into Chinese: \"He said that he would return.\"",
        "answer": "他说他会回来。",
        "promptZh": "把这句话翻译成中文：“He said that he would return.”",
        "answerZh": "参考译文：他说他会回来。"
      },
      {
        "id": "mg6-081-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他说他会回来。\"",
        "answer": "He said that he would return.",
        "promptZh": "把这个中文句子翻译成英文：“他说他会回来。”",
        "answerZh": "参考译文：He said that he would return."
      },
      {
        "id": "mg6-081-ex3",
        "prompt": "Which rule does the example \"I asked him a difficult question.\" illustrate? Answer with the key grammatical point.",
        "answer": "Say focuses on the words spoken and does not take a personal object directly: He said that he was tired. Tell takes a person as an object: He told me the news.",
        "promptZh": "例句“I asked him a difficult question.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Say focuses on the words spoken and does not take a personal object directly: He said that he was tired. Tell takes a person as an object: He told me the news."
      },
      {
        "id": "mg6-081-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They said nothing about the delay.\".",
        "answer": "Ask is used for questions and requests: She asked a question, or she asked me to help. Do not say tell to me a story.",
        "promptZh": "用一句话说明例句“They said nothing about the delay.”适用什么用法提示。",
        "answerZh": "参考答案：Ask is used for questions and requests: She asked a question, or she asked me to help. Do not say tell to me a story."
      },
      {
        "id": "mg6-081-ex5",
        "prompt": "Write one original sentence using Say tell and ask.",
        "answer": "A model answer is: She told me a secret.",
        "promptZh": "用“Say tell and ask”写一个自己的英语句子。",
        "answerZh": "示范答案：She told me a secret.（她告诉我一个秘密。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-082",
    "title": "Be used to and get used to",
    "titleZh": "be used to/get used to",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Be used to means accustomed to and is followed by a noun or gerund: I am used to cold weather. Get used to describes the process of becoming accustomed. Do not confuse these with used to, which describes a past habit and is followed by a bare infinitive. The three forms have different meanings. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. I am used to getting up early. She is not used to spicy food. He is getting used to the new job. We used to live in a village. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "be used to/get used to。Do not confuse these with used to, which describes a past habit and is followed by a bare infinitive. The three forms have different meanings.\n\n例句：我习惯早起。 她不习惯辛辣食物。 他正在适应新工作。 我们过去住在村里。",
    "examples": [
      "I am used to getting up early.（我习惯早起。）",
      "She is not used to spicy food.（她不习惯辛辣食物。）",
      "He is getting used to the new job.（他正在适应新工作。）",
      "We used to live in a village.（我们过去住在村里。）"
    ],
    "exercises": [
      {
        "id": "mg6-082-ex1",
        "prompt": "Translate this sentence into Chinese: \"I am used to getting up early.\"",
        "answer": "我习惯早起。",
        "promptZh": "把这句话翻译成中文：“I am used to getting up early.”",
        "answerZh": "参考译文：我习惯早起。"
      },
      {
        "id": "mg6-082-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我习惯早起。\"",
        "answer": "I am used to getting up early.",
        "promptZh": "把这个中文句子翻译成英文：“我习惯早起。”",
        "answerZh": "参考译文：I am used to getting up early."
      },
      {
        "id": "mg6-082-ex3",
        "prompt": "Which rule does the example \"He is getting used to the new job.\" illustrate? Answer with the key grammatical point.",
        "answer": "Be used to means accustomed to and is followed by a noun or gerund: I am used to cold weather. Get used to describes the process of becoming accustomed.",
        "promptZh": "例句“He is getting used to the new job.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Be used to means accustomed to and is followed by a noun or gerund: I am used to cold weather. Get used to describes the process of becoming accustomed."
      },
      {
        "id": "mg6-082-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We used to live in a village.\".",
        "answer": "Do not confuse these with used to, which describes a past habit and is followed by a bare infinitive. The three forms have different meanings.",
        "promptZh": "用一句话说明例句“We used to live in a village.”适用什么用法提示。",
        "answerZh": "参考答案：Do not confuse these with used to, which describes a past habit and is followed by a bare infinitive. The three forms have different meanings."
      },
      {
        "id": "mg6-082-ex5",
        "prompt": "Write one original sentence using Be used to and get used to.",
        "answer": "A model answer is: She is not used to spicy food.",
        "promptZh": "用“Be used to and get used to”写一个自己的英语句子。",
        "answerZh": "示范答案：She is not used to spicy food.（她不习惯辛辣食物。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-083",
    "title": "Have a thing done",
    "titleZh": "have a thing done 结构",
    "level": "junior",
    "category": "Voice",
    "content": "Have a thing done means arrange for someone else to do a particular action: I had my hair cut. The object comes between have and the past participle. This structure is common for services and repairs. Get can replace have in informal English with the same meaning. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. She had her photograph taken in the studio. We had the roof repaired last month. He had his wallet stolen on the train. I will have the car washed tomorrow. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "have a thing done 结构。This structure is common for services and repairs. Get can replace have in informal English with the same meaning.\n\n例句：她在照相馆拍了照。 我们上月修了屋顶。 他在火车上钱包被偷。 我明天要洗车。",
    "examples": [
      "She had her photograph taken in the studio.（她在照相馆拍了照。）",
      "We had the roof repaired last month.（我们上月修了屋顶。）",
      "He had his wallet stolen on the train.（他在火车上钱包被偷。）",
      "I will have the car washed tomorrow.（我明天要洗车。）"
    ],
    "exercises": [
      {
        "id": "mg6-083-ex1",
        "prompt": "Translate this sentence into Chinese: \"She had her photograph taken in the studio.\"",
        "answer": "她在照相馆拍了照。",
        "promptZh": "把这句话翻译成中文：“She had her photograph taken in the studio.”",
        "answerZh": "参考译文：她在照相馆拍了照。"
      },
      {
        "id": "mg6-083-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她在照相馆拍了照。\"",
        "answer": "She had her photograph taken in the studio.",
        "promptZh": "把这个中文句子翻译成英文：“她在照相馆拍了照。”",
        "answerZh": "参考译文：She had her photograph taken in the studio."
      },
      {
        "id": "mg6-083-ex3",
        "prompt": "Which rule does the example \"He had his wallet stolen on the train.\" illustrate? Answer with the key grammatical point.",
        "answer": "Have a thing done means arrange for someone else to do a particular action: I had my hair cut. The object comes between have and the past participle.",
        "promptZh": "例句“He had his wallet stolen on the train.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Have a thing done means arrange for someone else to do a particular action: I had my hair cut. The object comes between have and the past participle."
      },
      {
        "id": "mg6-083-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I will have the car washed tomorrow.\".",
        "answer": "This structure is common for services and repairs. Get can replace have in informal English with the same meaning.",
        "promptZh": "用一句话说明例句“I will have the car washed tomorrow.”适用什么用法提示。",
        "answerZh": "参考答案：This structure is common for services and repairs. Get can replace have in informal English with the same meaning."
      },
      {
        "id": "mg6-083-ex5",
        "prompt": "Write one original sentence using Have a thing done.",
        "answer": "A model answer is: We had the roof repaired last month.",
        "promptZh": "用“Have a thing done”写一个自己的英语句子。",
        "answerZh": "示范答案：We had the roof repaired last month.（我们上月修了屋顶。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-084",
    "title": "Relative clauses with who which that",
    "titleZh": "who/which/that 定语从句",
    "level": "junior",
    "category": "Clauses",
    "content": "Who refers to people, which refers to things, and that can refer to either in a defining relative clause: The woman who called is my aunt. Defining relative clauses identify which person or thing is meant and do not take commas. That can often replace who or which in this pattern. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. The man who fixed the bike was friendly. I bought a book which was very cheap. The house that we visited is old. She is the teacher who helped me most. Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "who/which/that 定语从句。Defining relative clauses identify which person or thing is meant and do not take commas. That can often replace who or which in this pattern.\n\n例句：修车的男人很友好。 我买了本很便宜的书。 我们参观的房子很老。 她是帮我最多的老师。",
    "examples": [
      "The man who fixed the bike was friendly.（修车的男人很友好。）",
      "I bought a book which was very cheap.（我买了本很便宜的书。）",
      "The house that we visited is old.（我们参观的房子很老。）",
      "She is the teacher who helped me most.（她是帮我最多的老师。）"
    ],
    "exercises": [
      {
        "id": "mg6-084-ex1",
        "prompt": "Translate this sentence into Chinese: \"The man who fixed the bike was friendly.\"",
        "answer": "修车的男人很友好。",
        "promptZh": "把这句话翻译成中文：“The man who fixed the bike was friendly.”",
        "answerZh": "参考译文：修车的男人很友好。"
      },
      {
        "id": "mg6-084-ex2",
        "prompt": "Translate this Chinese sentence into English: \"修车的男人很友好。\"",
        "answer": "The man who fixed the bike was friendly.",
        "promptZh": "把这个中文句子翻译成英文：“修车的男人很友好。”",
        "answerZh": "参考译文：The man who fixed the bike was friendly."
      },
      {
        "id": "mg6-084-ex3",
        "prompt": "Which rule does the example \"The house that we visited is old.\" illustrate? Answer with the key grammatical point.",
        "answer": "Who refers to people, which refers to things, and that can refer to either in a defining relative clause: The woman who called is my aunt.",
        "promptZh": "例句“The house that we visited is old.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Who refers to people, which refers to things, and that can refer to either in a defining relative clause: The woman who called is my aunt."
      },
      {
        "id": "mg6-084-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She is the teacher who helped me most.\".",
        "answer": "Defining relative clauses identify which person or thing is meant and do not take commas. That can often replace who or which in this pattern.",
        "promptZh": "用一句话说明例句“She is the teacher who helped me most.”适用什么用法提示。",
        "answerZh": "参考答案：Defining relative clauses identify which person or thing is meant and do not take commas. That can often replace who or which in this pattern."
      },
      {
        "id": "mg6-084-ex5",
        "prompt": "Write one original sentence using Relative clauses with who which that.",
        "answer": "A model answer is: I bought a book which was very cheap.",
        "promptZh": "用“Relative clauses with who which that”写一个自己的英语句子。",
        "answerZh": "示范答案：I bought a book which was very cheap.（我买了本很便宜的书。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-085",
    "title": "Relative clauses with where and whose",
    "titleZh": "where/whose 定语从句",
    "level": "junior",
    "category": "Clauses",
    "content": "Where refers to a place in a relative clause: the town where I was born. Whose shows possession: the man whose car was stolen. Where can often be replaced by in which. Whose can refer to people and, in formal writing, to things. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. This is the café where we first met. I know a boy whose father is a pilot. The house whose roof was damaged is empty. That is the shop where I bought the coat. Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "where/whose 定语从句。Where can often be replaced by in which. Whose can refer to people and, in formal writing, to things.\n\n例句：这就是我们初遇的咖啡馆。 我认识一个父亲是飞行员的男孩。 屋顶受损的房子空着。 那就是我买外套的店。",
    "examples": [
      "This is the café where we first met.（这就是我们初遇的咖啡馆。）",
      "I know a boy whose father is a pilot.（我认识一个父亲是飞行员的男孩。）",
      "The house whose roof was damaged is empty.（屋顶受损的房子空着。）",
      "That is the shop where I bought the coat.（那就是我买外套的店。）"
    ],
    "exercises": [
      {
        "id": "mg6-085-ex1",
        "prompt": "Translate this sentence into Chinese: \"This is the café where we first met.\"",
        "answer": "这就是我们初遇的咖啡馆。",
        "promptZh": "把这句话翻译成中文：“This is the café where we first met.”",
        "answerZh": "参考译文：这就是我们初遇的咖啡馆。"
      },
      {
        "id": "mg6-085-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这就是我们初遇的咖啡馆。\"",
        "answer": "This is the café where we first met.",
        "promptZh": "把这个中文句子翻译成英文：“这就是我们初遇的咖啡馆。”",
        "answerZh": "参考译文：This is the café where we first met."
      },
      {
        "id": "mg6-085-ex3",
        "prompt": "Which rule does the example \"The house whose roof was damaged is empty.\" illustrate? Answer with the key grammatical point.",
        "answer": "Where refers to a place in a relative clause: the town where I was born. Whose shows possession: the man whose car was stolen.",
        "promptZh": "例句“The house whose roof was damaged is empty.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Where refers to a place in a relative clause: the town where I was born. Whose shows possession: the man whose car was stolen."
      },
      {
        "id": "mg6-085-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"That is the shop where I bought the coat.\".",
        "answer": "Where can often be replaced by in which. Whose can refer to people and, in formal writing, to things.",
        "promptZh": "用一句话说明例句“That is the shop where I bought the coat.”适用什么用法提示。",
        "answerZh": "参考答案：Where can often be replaced by in which. Whose can refer to people and, in formal writing, to things."
      },
      {
        "id": "mg6-085-ex5",
        "prompt": "Write one original sentence using Relative clauses with where and whose.",
        "answer": "A model answer is: I know a boy whose father is a pilot.",
        "promptZh": "用“Relative clauses with where and whose”写一个自己的英语句子。",
        "answerZh": "示范答案：I know a boy whose father is a pilot.（我认识一个父亲是飞行员的男孩。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-086",
    "title": "Defining and non-defining relatives",
    "titleZh": "限定性与非限定性定语从句",
    "level": "junior",
    "category": "Clauses",
    "content": "A defining relative clause identifies which thing is meant and has no commas: The book that you lent me is great. A non-defining clause adds extra information and takes commas: My brother, who lives in Rome, is a doctor. That cannot be used in a non-defining relative clause; use who or which. The non-defining clause can often be removed without changing the identity of the noun. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. The car which I rented broke down. My sister, who works in a bank, is visiting. The letter that arrived today is from Japan. Paris, which is a large city, attracts many tourists. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "限定性与非限定性定语从句。That cannot be used in a non-defining relative clause; use who or which. The non-defining clause can often be removed without changing the identity of the noun.\n\n例句：我租的车抛锚了。 我姐姐在银行工作，她来拜访了。 今天到的信来自日本。 巴黎这座大城市吸引很多游客。",
    "examples": [
      "The car which I rented broke down.（我租的车抛锚了。）",
      "My sister, who works in a bank, is visiting.（我姐姐在银行工作，她来拜访了。）",
      "The letter that arrived today is from Japan.（今天到的信来自日本。）",
      "Paris, which is a large city, attracts many tourists.（巴黎这座大城市吸引很多游客。）"
    ],
    "exercises": [
      {
        "id": "mg6-086-ex1",
        "prompt": "Translate this sentence into Chinese: \"The car which I rented broke down.\"",
        "answer": "我租的车抛锚了。",
        "promptZh": "把这句话翻译成中文：“The car which I rented broke down.”",
        "answerZh": "参考译文：我租的车抛锚了。"
      },
      {
        "id": "mg6-086-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我租的车抛锚了。\"",
        "answer": "The car which I rented broke down.",
        "promptZh": "把这个中文句子翻译成英文：“我租的车抛锚了。”",
        "answerZh": "参考译文：The car which I rented broke down."
      },
      {
        "id": "mg6-086-ex3",
        "prompt": "Which rule does the example \"The letter that arrived today is from Japan.\" illustrate? Answer with the key grammatical point.",
        "answer": "A defining relative clause identifies which thing is meant and has no commas: The book that you lent me is great. A non-defining clause adds extra information and takes commas: My brother, who lives in Rome, is a doctor.",
        "promptZh": "例句“The letter that arrived today is from Japan.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A defining relative clause identifies which thing is meant and has no commas: The book that you lent me is great. A non-defining clause adds extra information and takes commas: My brother, who lives in Rome, is a doctor."
      },
      {
        "id": "mg6-086-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Paris, which is a large city, attracts many tourists.\".",
        "answer": "That cannot be used in a non-defining relative clause; use who or which. The non-defining clause can often be removed without changing the identity of the noun.",
        "promptZh": "用一句话说明例句“Paris, which is a large city, attracts many tourists.”适用什么用法提示。",
        "answerZh": "参考答案：That cannot be used in a non-defining relative clause; use who or which. The non-defining clause can often be removed without changing the identity of the noun."
      },
      {
        "id": "mg6-086-ex5",
        "prompt": "Write one original sentence using Defining and non-defining relatives.",
        "answer": "A model answer is: My sister, who works in a bank, is visiting.",
        "promptZh": "用“Defining and non-defining relatives”写一个自己的英语句子。",
        "answerZh": "示范答案：My sister, who works in a bank, is visiting.（我姐姐在银行工作，她来拜访了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-087",
    "title": "Passive voice present and past",
    "titleZh": "一般现在时与一般过去时被动语态",
    "level": "junior",
    "category": "Voice",
    "content": "The passive is formed with a form of be and a past participle: The room is cleaned every day. The past passive uses was or were: The window was broken. The passive shifts focus from the person doing the action to the action or its result. Use a by-phrase when the agent is important. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. English is spoken in many countries. The report was written by my colleague. The rooms are cleaned every morning. The bridge was built in 1890. Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "一般现在时与一般过去时被动语态。The passive shifts focus from the person doing the action to the action or its result. Use a by-phrase when the agent is important.\n\n例句：很多国家说英语。 报告是我同事写的。 房间每天早上打扫。 桥建于1890年。",
    "examples": [
      "English is spoken in many countries.（很多国家说英语。）",
      "The report was written by my colleague.（报告是我同事写的。）",
      "The rooms are cleaned every morning.（房间每天早上打扫。）",
      "The bridge was built in 1890.（桥建于1890年。）"
    ],
    "exercises": [
      {
        "id": "mg6-087-ex1",
        "prompt": "Translate this sentence into Chinese: \"English is spoken in many countries.\"",
        "answer": "很多国家说英语。",
        "promptZh": "把这句话翻译成中文：“English is spoken in many countries.”",
        "answerZh": "参考译文：很多国家说英语。"
      },
      {
        "id": "mg6-087-ex2",
        "prompt": "Translate this Chinese sentence into English: \"很多国家说英语。\"",
        "answer": "English is spoken in many countries.",
        "promptZh": "把这个中文句子翻译成英文：“很多国家说英语。”",
        "answerZh": "参考译文：English is spoken in many countries."
      },
      {
        "id": "mg6-087-ex3",
        "prompt": "Which rule does the example \"The rooms are cleaned every morning.\" illustrate? Answer with the key grammatical point.",
        "answer": "The passive is formed with a form of be and a past participle: The room is cleaned every day. The past passive uses was or were: The window was broken.",
        "promptZh": "例句“The rooms are cleaned every morning.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：The passive is formed with a form of be and a past participle: The room is cleaned every day. The past passive uses was or were: The window was broken."
      },
      {
        "id": "mg6-087-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The bridge was built in 1890.\".",
        "answer": "The passive shifts focus from the person doing the action to the action or its result. Use a by-phrase when the agent is important.",
        "promptZh": "用一句话说明例句“The bridge was built in 1890.”适用什么用法提示。",
        "answerZh": "参考答案：The passive shifts focus from the person doing the action to the action or its result. Use a by-phrase when the agent is important."
      },
      {
        "id": "mg6-087-ex5",
        "prompt": "Write one original sentence using Passive voice present and past.",
        "answer": "A model answer is: The report was written by my colleague.",
        "promptZh": "用“Passive voice present and past”写一个自己的英语句子。",
        "answerZh": "示范答案：The report was written by my colleague.（报告是我同事写的。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-088",
    "title": "Gerunds after certain verbs",
    "titleZh": "certain verbs 接动名词",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Some verbs are followed by a gerund rather than an infinitive: enjoy, finish, mind, avoid, suggest and practise: I enjoy reading. These verbs express an activity as a whole. A to-infinitive is not used after them in this sense. The examples show the same rule in several familiar situations. Four short examples show the pattern at work. She finished writing the report at midnight. I don't mind waiting for a few minutes. He suggested taking a taxi. They practise speaking English every day. Each example uses familiar vocabulary so that the grammar is easy to see. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "certain verbs 接动名词。These verbs express an activity as a whole. A to-infinitive is not used after them in this sense.\n\n例句：她午夜写完了报告。 我不介意等几分钟。 他建议打车。 他们每天练习说英语。",
    "examples": [
      "She finished writing the report at midnight.（她午夜写完了报告。）",
      "I don't mind waiting for a few minutes.（我不介意等几分钟。）",
      "He suggested taking a taxi.（他建议打车。）",
      "They practise speaking English every day.（他们每天练习说英语。）"
    ],
    "exercises": [
      {
        "id": "mg6-088-ex1",
        "prompt": "Translate this sentence into Chinese: \"She finished writing the report at midnight.\"",
        "answer": "她午夜写完了报告。",
        "promptZh": "把这句话翻译成中文：“She finished writing the report at midnight.”",
        "answerZh": "参考译文：她午夜写完了报告。"
      },
      {
        "id": "mg6-088-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她午夜写完了报告。\"",
        "answer": "She finished writing the report at midnight.",
        "promptZh": "把这个中文句子翻译成英文：“她午夜写完了报告。”",
        "answerZh": "参考译文：She finished writing the report at midnight."
      },
      {
        "id": "mg6-088-ex3",
        "prompt": "Which rule does the example \"He suggested taking a taxi.\" illustrate? Answer with the key grammatical point.",
        "answer": "Some verbs are followed by a gerund rather than an infinitive: enjoy, finish, mind, avoid, suggest and practise: I enjoy reading.",
        "promptZh": "例句“He suggested taking a taxi.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Some verbs are followed by a gerund rather than an infinitive: enjoy, finish, mind, avoid, suggest and practise: I enjoy reading."
      },
      {
        "id": "mg6-088-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They practise speaking English every day.\".",
        "answer": "These verbs express an activity as a whole. A to-infinitive is not used after them in this sense.",
        "promptZh": "用一句话说明例句“They practise speaking English every day.”适用什么用法提示。",
        "answerZh": "参考答案：These verbs express an activity as a whole. A to-infinitive is not used after them in this sense."
      },
      {
        "id": "mg6-088-ex5",
        "prompt": "Write one original sentence using Gerunds after certain verbs.",
        "answer": "A model answer is: I don't mind waiting for a few minutes.",
        "promptZh": "用“Gerunds after certain verbs”写一个自己的英语句子。",
        "answerZh": "示范答案：I don't mind waiting for a few minutes.（我不介意等几分钟。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-089",
    "title": "Infinitives after certain verbs",
    "titleZh": "某些动词接不定式",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Many verbs are followed by a to-infinitive: want, decide, hope, plan, offer, promise and learn: I hope to see you soon. These verbs point toward a future action or intention. A gerund is not used after them in the same sense. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. She decided to study abroad. We plan to leave early. He promised to help me. I learned to swim as a child. Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "某些动词接不定式。These verbs point toward a future action or intention. A gerund is not used after them in the same sense.\n\n例句：她决定出国学习。 我们打算早走。 他答应帮我。 我小时候学会了游泳。",
    "examples": [
      "She decided to study abroad.（她决定出国学习。）",
      "We plan to leave early.（我们打算早走。）",
      "He promised to help me.（他答应帮我。）",
      "I learned to swim as a child.（我小时候学会了游泳。）"
    ],
    "exercises": [
      {
        "id": "mg6-089-ex1",
        "prompt": "Translate this sentence into Chinese: \"She decided to study abroad.\"",
        "answer": "她决定出国学习。",
        "promptZh": "把这句话翻译成中文：“She decided to study abroad.”",
        "answerZh": "参考译文：她决定出国学习。"
      },
      {
        "id": "mg6-089-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她决定出国学习。\"",
        "answer": "She decided to study abroad.",
        "promptZh": "把这个中文句子翻译成英文：“她决定出国学习。”",
        "answerZh": "参考译文：She decided to study abroad."
      },
      {
        "id": "mg6-089-ex3",
        "prompt": "Which rule does the example \"He promised to help me.\" illustrate? Answer with the key grammatical point.",
        "answer": "Many verbs are followed by a to-infinitive: want, decide, hope, plan, offer, promise and learn: I hope to see you soon.",
        "promptZh": "例句“He promised to help me.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Many verbs are followed by a to-infinitive: want, decide, hope, plan, offer, promise and learn: I hope to see you soon."
      },
      {
        "id": "mg6-089-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I learned to swim as a child.\".",
        "answer": "These verbs point toward a future action or intention. A gerund is not used after them in the same sense.",
        "promptZh": "用一句话说明例句“I learned to swim as a child.”适用什么用法提示。",
        "answerZh": "参考答案：These verbs point toward a future action or intention. A gerund is not used after them in the same sense."
      },
      {
        "id": "mg6-089-ex5",
        "prompt": "Write one original sentence using Infinitives after certain verbs.",
        "answer": "A model answer is: We plan to leave early.",
        "promptZh": "用“Infinitives after certain verbs”写一个自己的英语句子。",
        "answerZh": "示范答案：We plan to leave early.（我们打算早走。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-090",
    "title": "Make let and help",
    "titleZh": "make/let/help 接原形",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Make, let and help are followed by an object and a bare infinitive: My mother made me clean my room. Let me help you. Help can also be followed by a to-infinitive: helped me to clean. Make in the passive is followed by a to-infinitive: I was made to wait. Learners often confuse this form with a similar one, so compare them carefully. Four short examples show the pattern at work. The teacher made us rewrite the essay. Let me carry that bag for you. She helped me understand the rule. We were made to wait outside. Each example uses familiar vocabulary so that the grammar is easy to see. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "make/let/help 接原形。Help can also be followed by a to-infinitive: helped me to clean. Make in the passive is followed by a to-infinitive: I was made to wait.\n\n例句：老师让我们重写文章。 让我帮你拿那个包。 她帮我理解了规则。 我们被迫在外面等。",
    "examples": [
      "The teacher made us rewrite the essay.（老师让我们重写文章。）",
      "Let me carry that bag for you.（让我帮你拿那个包。）",
      "She helped me understand the rule.（她帮我理解了规则。）",
      "We were made to wait outside.（我们被迫在外面等。）"
    ],
    "exercises": [
      {
        "id": "mg6-090-ex1",
        "prompt": "Translate this sentence into Chinese: \"The teacher made us rewrite the essay.\"",
        "answer": "老师让我们重写文章。",
        "promptZh": "把这句话翻译成中文：“The teacher made us rewrite the essay.”",
        "answerZh": "参考译文：老师让我们重写文章。"
      },
      {
        "id": "mg6-090-ex2",
        "prompt": "Translate this Chinese sentence into English: \"老师让我们重写文章。\"",
        "answer": "The teacher made us rewrite the essay.",
        "promptZh": "把这个中文句子翻译成英文：“老师让我们重写文章。”",
        "answerZh": "参考译文：The teacher made us rewrite the essay."
      },
      {
        "id": "mg6-090-ex3",
        "prompt": "Which rule does the example \"She helped me understand the rule.\" illustrate? Answer with the key grammatical point.",
        "answer": "Make, let and help are followed by an object and a bare infinitive: My mother made me clean my room. Let me help you.",
        "promptZh": "例句“She helped me understand the rule.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Make, let and help are followed by an object and a bare infinitive: My mother made me clean my room. Let me help you."
      },
      {
        "id": "mg6-090-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We were made to wait outside.\".",
        "answer": "Help can also be followed by a to-infinitive: helped me to clean. Make in the passive is followed by a to-infinitive: I was made to wait.",
        "promptZh": "用一句话说明例句“We were made to wait outside.”适用什么用法提示。",
        "answerZh": "参考答案：Help can also be followed by a to-infinitive: helped me to clean. Make in the passive is followed by a to-infinitive: I was made to wait."
      },
      {
        "id": "mg6-090-ex5",
        "prompt": "Write one original sentence using Make let and help.",
        "answer": "A model answer is: Let me carry that bag for you.",
        "promptZh": "用“Make let and help”写一个自己的英语句子。",
        "answerZh": "示范答案：Let me carry that bag for you.（让我帮你拿那个包。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-091",
    "title": "Ask tell and want with infinitive",
    "titleZh": "ask/tell/want + sb + to",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Ask, tell and want can be followed by an object and a to-infinitive: She asked me to wait. The object performs the action of the infinitive. This pattern reports a request, command or desire. The negative form places not before to: told me not to go. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. They asked us to arrive early. I want you to be honest. He told her not to worry. The nurse asked him to sit down. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "ask/tell/want + sb + to。This pattern reports a request, command or desire. The negative form places not before to: told me not to go.\n\n例句：他们叫我们早到。 我要你诚实。 他叫她别担心。 护士请他坐下。",
    "examples": [
      "They asked us to arrive early.（他们叫我们早到。）",
      "I want you to be honest.（我要你诚实。）",
      "He told her not to worry.（他叫她别担心。）",
      "The nurse asked him to sit down.（护士请他坐下。）"
    ],
    "exercises": [
      {
        "id": "mg6-091-ex1",
        "prompt": "Translate this sentence into Chinese: \"They asked us to arrive early.\"",
        "answer": "他们叫我们早到。",
        "promptZh": "把这句话翻译成中文：“They asked us to arrive early.”",
        "answerZh": "参考译文：他们叫我们早到。"
      },
      {
        "id": "mg6-091-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他们叫我们早到。\"",
        "answer": "They asked us to arrive early.",
        "promptZh": "把这个中文句子翻译成英文：“他们叫我们早到。”",
        "answerZh": "参考译文：They asked us to arrive early."
      },
      {
        "id": "mg6-091-ex3",
        "prompt": "Which rule does the example \"He told her not to worry.\" illustrate? Answer with the key grammatical point.",
        "answer": "Ask, tell and want can be followed by an object and a to-infinitive: She asked me to wait. The object performs the action of the infinitive.",
        "promptZh": "例句“He told her not to worry.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Ask, tell and want can be followed by an object and a to-infinitive: She asked me to wait. The object performs the action of the infinitive."
      },
      {
        "id": "mg6-091-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The nurse asked him to sit down.\".",
        "answer": "This pattern reports a request, command or desire. The negative form places not before to: told me not to go.",
        "promptZh": "用一句话说明例句“The nurse asked him to sit down.”适用什么用法提示。",
        "answerZh": "参考答案：This pattern reports a request, command or desire. The negative form places not before to: told me not to go."
      },
      {
        "id": "mg6-091-ex5",
        "prompt": "Write one original sentence using Ask tell and want with infinitive.",
        "answer": "A model answer is: I want you to be honest.",
        "promptZh": "用“Ask tell and want with infinitive”写一个自己的英语句子。",
        "answerZh": "示范答案：I want you to be honest.（我要你诚实。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-092",
    "title": "Stop remember and forget",
    "titleZh": "stop/remember/forget 接动名词或不定式",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Stop, remember and forget change meaning with a gerund or an infinitive. Stop smoking means quit, while stop to smoke means pause in order to smoke. Remember doing refers to a past memory, while remember to do refers to a future duty. Forget follows the same pattern. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. I stopped smoking last year. He stopped to take a photo. I remember meeting her once. Remember to lock the door. Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text.",
    "contentZh": "stop/remember/forget 接动名词或不定式。Remember doing refers to a past memory, while remember to do refers to a future duty. Forget follows the same pattern.\n\n例句：我去年戒烟了。 他停下来拍照。 我记得见过她一次。 记得锁门。",
    "examples": [
      "I stopped smoking last year.（我去年戒烟了。）",
      "He stopped to take a photo.（他停下来拍照。）",
      "I remember meeting her once.（我记得见过她一次。）",
      "Remember to lock the door.（记得锁门。）"
    ],
    "exercises": [
      {
        "id": "mg6-092-ex1",
        "prompt": "Translate this sentence into Chinese: \"I stopped smoking last year.\"",
        "answer": "我去年戒烟了。",
        "promptZh": "把这句话翻译成中文：“I stopped smoking last year.”",
        "answerZh": "参考译文：我去年戒烟了。"
      },
      {
        "id": "mg6-092-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我去年戒烟了。\"",
        "answer": "I stopped smoking last year.",
        "promptZh": "把这个中文句子翻译成英文：“我去年戒烟了。”",
        "answerZh": "参考译文：I stopped smoking last year."
      },
      {
        "id": "mg6-092-ex3",
        "prompt": "Which rule does the example \"I remember meeting her once.\" illustrate? Answer with the key grammatical point.",
        "answer": "Stop, remember and forget change meaning with a gerund or an infinitive. Stop smoking means quit, while stop to smoke means pause in order to smoke.",
        "promptZh": "例句“I remember meeting her once.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Stop, remember and forget change meaning with a gerund or an infinitive. Stop smoking means quit, while stop to smoke means pause in order to smoke."
      },
      {
        "id": "mg6-092-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Remember to lock the door.\".",
        "answer": "Remember doing refers to a past memory, while remember to do refers to a future duty. Forget follows the same pattern.",
        "promptZh": "用一句话说明例句“Remember to lock the door.”适用什么用法提示。",
        "answerZh": "参考答案：Remember doing refers to a past memory, while remember to do refers to a future duty. Forget follows the same pattern."
      },
      {
        "id": "mg6-092-ex5",
        "prompt": "Write one original sentence using Stop remember and forget.",
        "answer": "A model answer is: He stopped to take a photo.",
        "promptZh": "用“Stop remember and forget”写一个自己的英语句子。",
        "answerZh": "示范答案：He stopped to take a photo.（他停下来拍照。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-093",
    "title": "Look forward to",
    "titleZh": "look forward to 结构",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Look forward to means anticipate a thing with pleasure and is followed by a noun or gerund: I am looking forward to seeing you. The word to is a preposition here, not part of an infinitive, so a gerund follows it. Do not use a bare infinitive. Try changing one word in an example and see whether the sentence still works. Four short examples show the pattern at work. I am looking forward to the holiday. She looks forward to hearing from him. We are looking forward to meeting the team. He is not looking forward to the exam. Each example uses familiar vocabulary so that the grammar is easy to see. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used.",
    "contentZh": "look forward to 结构。The word to is a preposition here, not part of an infinitive, so a gerund follows it. Do not use a bare infinitive.\n\n例句：我期待着假期。 她期待他的回信。 我们期待与团队见面。 他并不期待考试。",
    "examples": [
      "I am looking forward to the holiday.（我期待着假期。）",
      "She looks forward to hearing from him.（她期待他的回信。）",
      "We are looking forward to meeting the team.（我们期待与团队见面。）",
      "He is not looking forward to the exam.（他并不期待考试。）"
    ],
    "exercises": [
      {
        "id": "mg6-093-ex1",
        "prompt": "Translate this sentence into Chinese: \"I am looking forward to the holiday.\"",
        "answer": "我期待着假期。",
        "promptZh": "把这句话翻译成中文：“I am looking forward to the holiday.”",
        "answerZh": "参考译文：我期待着假期。"
      },
      {
        "id": "mg6-093-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我期待着假期。\"",
        "answer": "I am looking forward to the holiday.",
        "promptZh": "把这个中文句子翻译成英文：“我期待着假期。”",
        "answerZh": "参考译文：I am looking forward to the holiday."
      },
      {
        "id": "mg6-093-ex3",
        "prompt": "Which rule does the example \"We are looking forward to meeting the team.\" illustrate? Answer with the key grammatical point.",
        "answer": "Look forward to means anticipate a thing with pleasure and is followed by a noun or gerund: I am looking forward to seeing you.",
        "promptZh": "例句“We are looking forward to meeting the team.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Look forward to means anticipate a thing with pleasure and is followed by a noun or gerund: I am looking forward to seeing you."
      },
      {
        "id": "mg6-093-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He is not looking forward to the exam.\".",
        "answer": "The word to is a preposition here, not part of an infinitive, so a gerund follows it. Do not use a bare infinitive.",
        "promptZh": "用一句话说明例句“He is not looking forward to the exam.”适用什么用法提示。",
        "answerZh": "参考答案：The word to is a preposition here, not part of an infinitive, so a gerund follows it. Do not use a bare infinitive."
      },
      {
        "id": "mg6-093-ex5",
        "prompt": "Write one original sentence using Look forward to.",
        "answer": "A model answer is: She looks forward to hearing from him.",
        "promptZh": "用“Look forward to”写一个自己的英语句子。",
        "answerZh": "示范答案：She looks forward to hearing from him.（她期待他的回信。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-094",
    "title": "Be good at and interested in",
    "titleZh": "be good at/interested in",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Adjective plus preposition phrases such as be good at, be interested in and be tired of are followed by a noun or gerund: She is good at drawing. The preposition belongs to the adjective and cannot be dropped. A gerund is used when the complement is an action. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. He is good at maths. I am interested in learning Japanese. They are tired of waiting. She is afraid of spiders. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "be good at/interested in。The preposition belongs to the adjective and cannot be dropped. A gerund is used when the complement is an action.\n\n例句：他擅长数学。 我有兴趣学日语。 他们等腻了。 她怕蜘蛛。",
    "examples": [
      "He is good at maths.（他擅长数学。）",
      "I am interested in learning Japanese.（我有兴趣学日语。）",
      "They are tired of waiting.（他们等腻了。）",
      "She is afraid of spiders.（她怕蜘蛛。）"
    ],
    "exercises": [
      {
        "id": "mg6-094-ex1",
        "prompt": "Translate this sentence into Chinese: \"He is good at maths.\"",
        "answer": "他擅长数学。",
        "promptZh": "把这句话翻译成中文：“He is good at maths.”",
        "answerZh": "参考译文：他擅长数学。"
      },
      {
        "id": "mg6-094-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他擅长数学。\"",
        "answer": "He is good at maths.",
        "promptZh": "把这个中文句子翻译成英文：“他擅长数学。”",
        "answerZh": "参考译文：He is good at maths."
      },
      {
        "id": "mg6-094-ex3",
        "prompt": "Which rule does the example \"They are tired of waiting.\" illustrate? Answer with the key grammatical point.",
        "answer": "Adjective plus preposition phrases such as be good at, be interested in and be tired of are followed by a noun or gerund: She is good at drawing.",
        "promptZh": "例句“They are tired of waiting.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Adjective plus preposition phrases such as be good at, be interested in and be tired of are followed by a noun or gerund: She is good at drawing."
      },
      {
        "id": "mg6-094-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She is afraid of spiders.\".",
        "answer": "The preposition belongs to the adjective and cannot be dropped. A gerund is used when the complement is an action.",
        "promptZh": "用一句话说明例句“She is afraid of spiders.”适用什么用法提示。",
        "answerZh": "参考答案：The preposition belongs to the adjective and cannot be dropped. A gerund is used when the complement is an action."
      },
      {
        "id": "mg6-094-ex5",
        "prompt": "Write one original sentence using Be good at and interested in.",
        "answer": "A model answer is: I am interested in learning Japanese.",
        "promptZh": "用“Be good at and interested in”写一个自己的英语句子。",
        "answerZh": "示范答案：I am interested in learning Japanese.（我有兴趣学日语。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-095",
    "title": "By + gerund for method",
    "titleZh": "by + 动名词表方法",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "By plus a gerund describes how an action is achieved: He learned English by watching films. The by-phrase answers the question how. It is followed by a gerund or a noun, not a bare infinitive. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. She improved her pronunciation by listening carefully. We saved money by cooking at home. He passed the test by studying every day. They solved the problem by working together. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "by + 动名词表方法。The by-phrase answers the question how. It is followed by a gerund or a noun, not a bare infinitive.\n\n例句：她通过仔细听改善了发音。 我们靠在家做饭省钱。 他靠每天学习通过了考试。 他们靠合作解决了问题。",
    "examples": [
      "She improved her pronunciation by listening carefully.（她通过仔细听改善了发音。）",
      "We saved money by cooking at home.（我们靠在家做饭省钱。）",
      "He passed the test by studying every day.（他靠每天学习通过了考试。）",
      "They solved the problem by working together.（他们靠合作解决了问题。）"
    ],
    "exercises": [
      {
        "id": "mg6-095-ex1",
        "prompt": "Translate this sentence into Chinese: \"She improved her pronunciation by listening carefully.\"",
        "answer": "她通过仔细听改善了发音。",
        "promptZh": "把这句话翻译成中文：“She improved her pronunciation by listening carefully.”",
        "answerZh": "参考译文：她通过仔细听改善了发音。"
      },
      {
        "id": "mg6-095-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她通过仔细听改善了发音。\"",
        "answer": "She improved her pronunciation by listening carefully.",
        "promptZh": "把这个中文句子翻译成英文：“她通过仔细听改善了发音。”",
        "answerZh": "参考译文：She improved her pronunciation by listening carefully."
      },
      {
        "id": "mg6-095-ex3",
        "prompt": "Which rule does the example \"He passed the test by studying every day.\" illustrate? Answer with the key grammatical point.",
        "answer": "By plus a gerund describes how an action is achieved: He learned English by watching films.",
        "promptZh": "例句“He passed the test by studying every day.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：By plus a gerund describes how an action is achieved: He learned English by watching films."
      },
      {
        "id": "mg6-095-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They solved the problem by working together.\".",
        "answer": "The by-phrase answers the question how. It is followed by a gerund or a noun, not a bare infinitive.",
        "promptZh": "用一句话说明例句“They solved the problem by working together.”适用什么用法提示。",
        "answerZh": "参考答案：The by-phrase answers the question how. It is followed by a gerund or a noun, not a bare infinitive."
      },
      {
        "id": "mg6-095-ex5",
        "prompt": "Write one original sentence using By + gerund for method.",
        "answer": "A model answer is: We saved money by cooking at home.",
        "promptZh": "用“By + gerund for method”写一个自己的英语句子。",
        "answerZh": "示范答案：We saved money by cooking at home.（我们靠在家做饭省钱。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-096",
    "title": "In order to and so as to",
    "titleZh": "in order to/so as to 表目的",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "In order to and so as to express purpose and are followed by a bare infinitive: In order to pass, you must study. So as to is slightly more formal and is common in written instructions. A negative purpose is in order not to. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. She left early in order to catch the train. He whispered so as not to wake the baby. We work hard in order to succeed. They left quietly so as to avoid attention. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "in order to/so as to 表目的。So as to is slightly more formal and is common in written instructions. A negative purpose is in order not to.\n\n例句：她早走是为了赶火车。 他低声说话以免吵醒婴儿。 我们努力是为了成功。 他们悄悄离开以免引人注意。",
    "examples": [
      "She left early in order to catch the train.（她早走是为了赶火车。）",
      "He whispered so as not to wake the baby.（他低声说话以免吵醒婴儿。）",
      "We work hard in order to succeed.（我们努力是为了成功。）",
      "They left quietly so as to avoid attention.（他们悄悄离开以免引人注意。）"
    ],
    "exercises": [
      {
        "id": "mg6-096-ex1",
        "prompt": "Translate this sentence into Chinese: \"She left early in order to catch the train.\"",
        "answer": "她早走是为了赶火车。",
        "promptZh": "把这句话翻译成中文：“She left early in order to catch the train.”",
        "answerZh": "参考译文：她早走是为了赶火车。"
      },
      {
        "id": "mg6-096-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她早走是为了赶火车。\"",
        "answer": "She left early in order to catch the train.",
        "promptZh": "把这个中文句子翻译成英文：“她早走是为了赶火车。”",
        "answerZh": "参考译文：She left early in order to catch the train."
      },
      {
        "id": "mg6-096-ex3",
        "prompt": "Which rule does the example \"We work hard in order to succeed.\" illustrate? Answer with the key grammatical point.",
        "answer": "In order to and so as to express purpose and are followed by a bare infinitive: In order to pass, you must study.",
        "promptZh": "例句“We work hard in order to succeed.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In order to and so as to express purpose and are followed by a bare infinitive: In order to pass, you must study."
      },
      {
        "id": "mg6-096-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They left quietly so as to avoid attention.\".",
        "answer": "So as to is slightly more formal and is common in written instructions. A negative purpose is in order not to.",
        "promptZh": "用一句话说明例句“They left quietly so as to avoid attention.”适用什么用法提示。",
        "answerZh": "参考答案：So as to is slightly more formal and is common in written instructions. A negative purpose is in order not to."
      },
      {
        "id": "mg6-096-ex5",
        "prompt": "Write one original sentence using In order to and so as to.",
        "answer": "A model answer is: He whispered so as not to wake the baby.",
        "promptZh": "用“In order to and so as to”写一个自己的英语句子。",
        "answerZh": "示范答案：He whispered so as not to wake the baby.（他低声说话以免吵醒婴儿。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-097",
    "title": "Although even though despite",
    "titleZh": "although/even though/despite",
    "level": "junior",
    "category": "Clauses",
    "content": "Although and even though introduce a concessive clause with a finite verb: Although it rained, we went out. Despite is a preposition followed by a noun or gerund: Despite the rain, we went out. Even though is slightly stronger than although. Do not follow despite with a finite clause unless you use despite the fact that. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. Although he was tired, he continued. Despite the cost, we bought it. Even though she apologised, he was still angry. Despite working hard, they failed. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "although/even though/despite。Even though is slightly stronger than although. Do not follow despite with a finite clause unless you use despite the fact that.\n\n例句：虽然他累了，他仍继续。 尽管贵，我们还是买了。 尽管她道歉，他仍生气。 尽管努力，他们还是失败了。",
    "examples": [
      "Although he was tired, he continued.（虽然他累了，他仍继续。）",
      "Despite the cost, we bought it.（尽管贵，我们还是买了。）",
      "Even though she apologised, he was still angry.（尽管她道歉，他仍生气。）",
      "Despite working hard, they failed.（尽管努力，他们还是失败了。）"
    ],
    "exercises": [
      {
        "id": "mg6-097-ex1",
        "prompt": "Translate this sentence into Chinese: \"Although he was tired, he continued.\"",
        "answer": "虽然他累了，他仍继续。",
        "promptZh": "把这句话翻译成中文：“Although he was tired, he continued.”",
        "answerZh": "参考译文：虽然他累了，他仍继续。"
      },
      {
        "id": "mg6-097-ex2",
        "prompt": "Translate this Chinese sentence into English: \"虽然他累了，他仍继续。\"",
        "answer": "Although he was tired, he continued.",
        "promptZh": "把这个中文句子翻译成英文：“虽然他累了，他仍继续。”",
        "answerZh": "参考译文：Although he was tired, he continued."
      },
      {
        "id": "mg6-097-ex3",
        "prompt": "Which rule does the example \"Even though she apologised, he was still angry.\" illustrate? Answer with the key grammatical point.",
        "answer": "Although and even though introduce a concessive clause with a finite verb: Although it rained, we went out. Despite is a preposition followed by a noun or gerund: Despite the rain, we went out.",
        "promptZh": "例句“Even though she apologised, he was still angry.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Although and even though introduce a concessive clause with a finite verb: Although it rained, we went out. Despite is a preposition followed by a noun or gerund: Despite the rain, we went out."
      },
      {
        "id": "mg6-097-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Despite working hard, they failed.\".",
        "answer": "Even though is slightly stronger than although. Do not follow despite with a finite clause unless you use despite the fact that.",
        "promptZh": "用一句话说明例句“Despite working hard, they failed.”适用什么用法提示。",
        "answerZh": "参考答案：Even though is slightly stronger than although. Do not follow despite with a finite clause unless you use despite the fact that."
      },
      {
        "id": "mg6-097-ex5",
        "prompt": "Write one original sentence using Although even though despite.",
        "answer": "A model answer is: Despite the cost, we bought it.",
        "promptZh": "用“Although even though despite”写一个自己的英语句子。",
        "answerZh": "示范答案：Despite the cost, we bought it.（尽管贵，我们还是买了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-098",
    "title": "So that and such that",
    "titleZh": "so...that/such...that",
    "level": "junior",
    "category": "Clauses",
    "content": "So plus an adjective or adverb, and such plus a noun phrase, can introduce a result clause: It was so cold that we stayed in. It was such a cold day that we stayed in. The result clause begins with that. So is used with adjectives and adverbs, such with a noun phrase including its adjective. The examples show the same rule in several familiar situations. Four short examples show the pattern at work. The box was so heavy that I could not lift it. It was such a good film that we saw it twice. He spoke so quickly that no one understood. They are such nice people that everyone likes them. Each example uses familiar vocabulary so that the grammar is easy to see. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example.",
    "contentZh": "so...that/such...that。The result clause begins with that. So is used with adjectives and adverbs, such with a noun phrase including its adjective.\n\n例句：箱子太重，我搬不动。 电影太好了，我们看了两遍。 他讲得太快，没人听懂。 他们是那么好的人，人人都喜欢。",
    "examples": [
      "The box was so heavy that I could not lift it.（箱子太重，我搬不动。）",
      "It was such a good film that we saw it twice.（电影太好了，我们看了两遍。）",
      "He spoke so quickly that no one understood.（他讲得太快，没人听懂。）",
      "They are such nice people that everyone likes them.（他们是那么好的人，人人都喜欢。）"
    ],
    "exercises": [
      {
        "id": "mg6-098-ex1",
        "prompt": "Translate this sentence into Chinese: \"The box was so heavy that I could not lift it.\"",
        "answer": "箱子太重，我搬不动。",
        "promptZh": "把这句话翻译成中文：“The box was so heavy that I could not lift it.”",
        "answerZh": "参考译文：箱子太重，我搬不动。"
      },
      {
        "id": "mg6-098-ex2",
        "prompt": "Translate this Chinese sentence into English: \"箱子太重，我搬不动。\"",
        "answer": "The box was so heavy that I could not lift it.",
        "promptZh": "把这个中文句子翻译成英文：“箱子太重，我搬不动。”",
        "answerZh": "参考译文：The box was so heavy that I could not lift it."
      },
      {
        "id": "mg6-098-ex3",
        "prompt": "Which rule does the example \"He spoke so quickly that no one understood.\" illustrate? Answer with the key grammatical point.",
        "answer": "So plus an adjective or adverb, and such plus a noun phrase, can introduce a result clause: It was so cold that we stayed in. It was such a cold day that we stayed in.",
        "promptZh": "例句“He spoke so quickly that no one understood.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：So plus an adjective or adverb, and such plus a noun phrase, can introduce a result clause: It was so cold that we stayed in. It was such a cold day that we stayed in."
      },
      {
        "id": "mg6-098-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They are such nice people that everyone likes them.\".",
        "answer": "The result clause begins with that. So is used with adjectives and adverbs, such with a noun phrase including its adjective.",
        "promptZh": "用一句话说明例句“They are such nice people that everyone likes them.”适用什么用法提示。",
        "answerZh": "参考答案：The result clause begins with that. So is used with adjectives and adverbs, such with a noun phrase including its adjective."
      },
      {
        "id": "mg6-098-ex5",
        "prompt": "Write one original sentence using So that and such that.",
        "answer": "A model answer is: It was such a good film that we saw it twice.",
        "promptZh": "用“So that and such that”写一个自己的英语句子。",
        "answerZh": "示范答案：It was such a good film that we saw it twice.（电影太好了，我们看了两遍。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-099",
    "title": "Too to and enough to",
    "titleZh": "too...to/enough...to",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "Too plus an adjective and a to-infinitive expresses a negative result: The box is too heavy to lift. Enough plus an adjective or noun and a to-infinitive expresses a positive possibility. The infinitive has no expressed subject when it refers to a general person. For a particular person, use for someone to. Practise the form in a short answer before using it in a longer text. Four short examples show the pattern at work. The water is too hot to drink. She is old enough to drive. The room is too small to hold twenty people. We have enough time to finish. Each example uses familiar vocabulary so that the grammar is easy to see. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully.",
    "contentZh": "too...to/enough...to。The infinitive has no expressed subject when it refers to a general person. For a particular person, use for someone to.\n\n例句：水太烫，不能喝。 她到了可以开车的年龄。 房间太小，容不下二十人。 我们有足够时间完成。",
    "examples": [
      "The water is too hot to drink.（水太烫，不能喝。）",
      "She is old enough to drive.（她到了可以开车的年龄。）",
      "The room is too small to hold twenty people.（房间太小，容不下二十人。）",
      "We have enough time to finish.（我们有足够时间完成。）"
    ],
    "exercises": [
      {
        "id": "mg6-099-ex1",
        "prompt": "Translate this sentence into Chinese: \"The water is too hot to drink.\"",
        "answer": "水太烫，不能喝。",
        "promptZh": "把这句话翻译成中文：“The water is too hot to drink.”",
        "answerZh": "参考译文：水太烫，不能喝。"
      },
      {
        "id": "mg6-099-ex2",
        "prompt": "Translate this Chinese sentence into English: \"水太烫，不能喝。\"",
        "answer": "The water is too hot to drink.",
        "promptZh": "把这个中文句子翻译成英文：“水太烫，不能喝。”",
        "answerZh": "参考译文：The water is too hot to drink."
      },
      {
        "id": "mg6-099-ex3",
        "prompt": "Which rule does the example \"The room is too small to hold twenty people.\" illustrate? Answer with the key grammatical point.",
        "answer": "Too plus an adjective and a to-infinitive expresses a negative result: The box is too heavy to lift. Enough plus an adjective or noun and a to-infinitive expresses a positive possibility.",
        "promptZh": "例句“The room is too small to hold twenty people.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Too plus an adjective and a to-infinitive expresses a negative result: The box is too heavy to lift. Enough plus an adjective or noun and a to-infinitive expresses a positive possibility."
      },
      {
        "id": "mg6-099-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We have enough time to finish.\".",
        "answer": "The infinitive has no expressed subject when it refers to a general person. For a particular person, use for someone to.",
        "promptZh": "用一句话说明例句“We have enough time to finish.”适用什么用法提示。",
        "answerZh": "参考答案：The infinitive has no expressed subject when it refers to a general person. For a particular person, use for someone to."
      },
      {
        "id": "mg6-099-ex5",
        "prompt": "Write one original sentence using Too to and enough to.",
        "answer": "A model answer is: She is old enough to drive.",
        "promptZh": "用“Too to and enough to”写一个自己的英语句子。",
        "answerZh": "示范答案：She is old enough to drive.（她到了可以开车的年龄。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-100",
    "title": "Neither nor and either or",
    "titleZh": "neither...nor/either...or",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "Neither ... nor means not one and not the other, while either ... or means one or the other: Neither answer is right. Either answer is acceptable. The pair must connect parallel elements. When it joins two subjects, the verb usually agrees with the nearer one. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. Neither the plan nor the budget was approved. Either you come with us or you stay here. He neither explained nor apologised. She can either cook or order food. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "neither...nor/either...or。The pair must connect parallel elements. When it joins two subjects, the verb usually agrees with the nearer one.\n\n例句：计划和预算都没获批。 你要么跟我们来，要么留在这里。 他既没解释也没道歉。 她要么做饭要么点餐。",
    "examples": [
      "Neither the plan nor the budget was approved.（计划和预算都没获批。）",
      "Either you come with us or you stay here.（你要么跟我们来，要么留在这里。）",
      "He neither explained nor apologised.（他既没解释也没道歉。）",
      "She can either cook or order food.（她要么做饭要么点餐。）"
    ],
    "exercises": [
      {
        "id": "mg6-100-ex1",
        "prompt": "Translate this sentence into Chinese: \"Neither the plan nor the budget was approved.\"",
        "answer": "计划和预算都没获批。",
        "promptZh": "把这句话翻译成中文：“Neither the plan nor the budget was approved.”",
        "answerZh": "参考译文：计划和预算都没获批。"
      },
      {
        "id": "mg6-100-ex2",
        "prompt": "Translate this Chinese sentence into English: \"计划和预算都没获批。\"",
        "answer": "Neither the plan nor the budget was approved.",
        "promptZh": "把这个中文句子翻译成英文：“计划和预算都没获批。”",
        "answerZh": "参考译文：Neither the plan nor the budget was approved."
      },
      {
        "id": "mg6-100-ex3",
        "prompt": "Which rule does the example \"He neither explained nor apologised.\" illustrate? Answer with the key grammatical point.",
        "answer": "Neither ... nor means not one and not the other, while either ... or means one or the other: Neither answer is right. Either answer is acceptable.",
        "promptZh": "例句“He neither explained nor apologised.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Neither ... nor means not one and not the other, while either ... or means one or the other: Neither answer is right. Either answer is acceptable."
      },
      {
        "id": "mg6-100-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She can either cook or order food.\".",
        "answer": "The pair must connect parallel elements. When it joins two subjects, the verb usually agrees with the nearer one.",
        "promptZh": "用一句话说明例句“She can either cook or order food.”适用什么用法提示。",
        "answerZh": "参考答案：The pair must connect parallel elements. When it joins two subjects, the verb usually agrees with the nearer one."
      },
      {
        "id": "mg6-100-ex5",
        "prompt": "Write one original sentence using Neither nor and either or.",
        "answer": "A model answer is: Either you come with us or you stay here.",
        "promptZh": "用“Neither nor and either or”写一个自己的英语句子。",
        "answerZh": "示范答案：Either you come with us or you stay here.（你要么跟我们来，要么留在这里。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-101",
    "title": "Both and not only but also",
    "titleZh": "both...and/not only...but also",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "Both ... and connects two elements and takes a plural verb when it joins subjects: Both Tom and Ann are here. Not only ... but also adds emphasis to the second element. When not only begins a clause, the auxiliary inverts: Not only did he apologise, but he also paid. Learners often confuse this form with a similar one, so compare them carefully. Four short examples show the pattern at work. Both the food and the service were excellent. Not only did she sing, but she also danced. He both writes and directs films. Not only was the room small, but it was also noisy. Each example uses familiar vocabulary so that the grammar is easy to see. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "both...and/not only...but also。When not only begins a clause, the auxiliary inverts: Not only did he apologise, but he also paid.\n\n例句：食物和服务都很棒。 她不仅唱歌，还跳舞。 他既编剧又导演电影。 房间不仅小，还吵。",
    "examples": [
      "Both the food and the service were excellent.（食物和服务都很棒。）",
      "Not only did she sing, but she also danced.（她不仅唱歌，还跳舞。）",
      "He both writes and directs films.（他既编剧又导演电影。）",
      "Not only was the room small, but it was also noisy.（房间不仅小，还吵。）"
    ],
    "exercises": [
      {
        "id": "mg6-101-ex1",
        "prompt": "Translate this sentence into Chinese: \"Both the food and the service were excellent.\"",
        "answer": "食物和服务都很棒。",
        "promptZh": "把这句话翻译成中文：“Both the food and the service were excellent.”",
        "answerZh": "参考译文：食物和服务都很棒。"
      },
      {
        "id": "mg6-101-ex2",
        "prompt": "Translate this Chinese sentence into English: \"食物和服务都很棒。\"",
        "answer": "Both the food and the service were excellent.",
        "promptZh": "把这个中文句子翻译成英文：“食物和服务都很棒。”",
        "answerZh": "参考译文：Both the food and the service were excellent."
      },
      {
        "id": "mg6-101-ex3",
        "prompt": "Which rule does the example \"He both writes and directs films.\" illustrate? Answer with the key grammatical point.",
        "answer": "Both ... and connects two elements and takes a plural verb when it joins subjects: Both Tom and Ann are here. Not only ... but also adds emphasis to the second element.",
        "promptZh": "例句“He both writes and directs films.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Both ... and connects two elements and takes a plural verb when it joins subjects: Both Tom and Ann are here. Not only ... but also adds emphasis to the second element."
      },
      {
        "id": "mg6-101-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Not only was the room small, but it was also noisy.\".",
        "answer": "When not only begins a clause, the auxiliary inverts: Not only did he apologise, but he also paid.",
        "promptZh": "用一句话说明例句“Not only was the room small, but it was also noisy.”适用什么用法提示。",
        "answerZh": "参考答案：When not only begins a clause, the auxiliary inverts: Not only did he apologise, but he also paid."
      },
      {
        "id": "mg6-101-ex5",
        "prompt": "Write one original sentence using Both and not only but also.",
        "answer": "A model answer is: Not only did she sing, but she also danced.",
        "promptZh": "用“Both and not only but also”写一个自己的英语句子。",
        "answerZh": "示范答案：Not only did she sing, but she also danced.（她不仅唱歌，还跳舞。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-102",
    "title": "The more the more",
    "titleZh": "the more...the more",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "The more ... the more pairs two clauses so that a change in one causes a change in the other: The more I practise, the better I become. Both clauses start with the and a comparative. The construction is common in reflections and advice. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. The harder you work, the more you learn. The sooner we leave, the less traffic there will be. The more you read, the easier it gets. The longer we wait, the harder it becomes. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "the more...the more。Both clauses start with the and a comparative. The construction is common in reflections and advice.\n\n例句：你越努力，学到的越多。 我们越早走，交通越不堵。 你读得越多，越容易。 我们等得越久，越难。",
    "examples": [
      "The harder you work, the more you learn.（你越努力，学到的越多。）",
      "The sooner we leave, the less traffic there will be.（我们越早走，交通越不堵。）",
      "The more you read, the easier it gets.（你读得越多，越容易。）",
      "The longer we wait, the harder it becomes.（我们等得越久，越难。）"
    ],
    "exercises": [
      {
        "id": "mg6-102-ex1",
        "prompt": "Translate this sentence into Chinese: \"The harder you work, the more you learn.\"",
        "answer": "你越努力，学到的越多。",
        "promptZh": "把这句话翻译成中文：“The harder you work, the more you learn.”",
        "answerZh": "参考译文：你越努力，学到的越多。"
      },
      {
        "id": "mg6-102-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你越努力，学到的越多。\"",
        "answer": "The harder you work, the more you learn.",
        "promptZh": "把这个中文句子翻译成英文：“你越努力，学到的越多。”",
        "answerZh": "参考译文：The harder you work, the more you learn."
      },
      {
        "id": "mg6-102-ex3",
        "prompt": "Which rule does the example \"The more you read, the easier it gets.\" illustrate? Answer with the key grammatical point.",
        "answer": "The more ... the more pairs two clauses so that a change in one causes a change in the other: The more I practise, the better I become.",
        "promptZh": "例句“The more you read, the easier it gets.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：The more ... the more pairs two clauses so that a change in one causes a change in the other: The more I practise, the better I become."
      },
      {
        "id": "mg6-102-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The longer we wait, the harder it becomes.\".",
        "answer": "Both clauses start with the and a comparative. The construction is common in reflections and advice.",
        "promptZh": "用一句话说明例句“The longer we wait, the harder it becomes.”适用什么用法提示。",
        "answerZh": "参考答案：Both clauses start with the and a comparative. The construction is common in reflections and advice."
      },
      {
        "id": "mg6-102-ex5",
        "prompt": "Write one original sentence using The more the more.",
        "answer": "A model answer is: The sooner we leave, the less traffic there will be.",
        "promptZh": "用“The more the more”写一个自己的英语句子。",
        "answerZh": "示范答案：The sooner we leave, the less traffic there will be.（我们越早走，交通越不堵。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-103",
    "title": "I wish and if only",
    "titleZh": "wish 与 if only",
    "level": "junior",
    "category": "Clauses",
    "content": "I wish and If only express a desire for a situation that is not real. Use past simple for a present wish: I wish I were rich. Use past perfect for a past regret: I wish I had studied. The past form signals unreality, not past time. Do not use present simple after wish for an unreal present. This pattern is common in everyday English and in simple written work. Four short examples show the pattern at work. I wish I had more free time. If only I had known the truth! She wishes she lived nearer work. We wish we had not sold the house. Each example uses familiar vocabulary so that the grammar is easy to see. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used.",
    "contentZh": "wish 与 if only。The past form signals unreality, not past time. Do not use present simple after wish for an unreal present.\n\n例句：我希望有更多空闲时间。 要是我知道真相就好了！ 她希望住得离工作近些。 我们希望当初没卖房子。",
    "examples": [
      "I wish I had more free time.（我希望有更多空闲时间。）",
      "If only I had known the truth!（要是我知道真相就好了！）",
      "She wishes she lived nearer work.（她希望住得离工作近些。）",
      "We wish we had not sold the house.（我们希望当初没卖房子。）"
    ],
    "exercises": [
      {
        "id": "mg6-103-ex1",
        "prompt": "Translate this sentence into Chinese: \"I wish I had more free time.\"",
        "answer": "我希望有更多空闲时间。",
        "promptZh": "把这句话翻译成中文：“I wish I had more free time.”",
        "answerZh": "参考译文：我希望有更多空闲时间。"
      },
      {
        "id": "mg6-103-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我希望有更多空闲时间。\"",
        "answer": "I wish I had more free time.",
        "promptZh": "把这个中文句子翻译成英文：“我希望有更多空闲时间。”",
        "answerZh": "参考译文：I wish I had more free time."
      },
      {
        "id": "mg6-103-ex3",
        "prompt": "Which rule does the example \"She wishes she lived nearer work.\" illustrate? Answer with the key grammatical point.",
        "answer": "I wish and If only express a desire for a situation that is not real. Use past simple for a present wish: I wish I were rich. Use past perfect for a past regret: I wish I had studied.",
        "promptZh": "例句“She wishes she lived nearer work.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：I wish and If only express a desire for a situation that is not real. Use past simple for a present wish: I wish I were rich. Use past perfect for a past regret: I wish I had studied."
      },
      {
        "id": "mg6-103-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We wish we had not sold the house.\".",
        "answer": "The past form signals unreality, not past time. Do not use present simple after wish for an unreal present.",
        "promptZh": "用一句话说明例句“We wish we had not sold the house.”适用什么用法提示。",
        "answerZh": "参考答案：The past form signals unreality, not past time. Do not use present simple after wish for an unreal present."
      },
      {
        "id": "mg6-103-ex5",
        "prompt": "Write one original sentence using I wish and if only.",
        "answer": "A model answer is: If only I had known the truth!",
        "promptZh": "用“I wish and if only”写一个自己的英语句子。",
        "answerZh": "示范答案：If only I had known the truth!（要是我知道真相就好了！）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-104",
    "title": "Seem look sound feel",
    "titleZh": "seem/look/sound/feel 接形容词",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Linking verbs such as seem, look, sound, feel, smell and taste are followed by an adjective, not an adverb: The soup tastes good. These verbs connect the subject to a description of its state. An adverb is used only when the verb describes the manner of an action in a different sense. The rule is easier to remember when you notice it in a real sentence. Four short examples show the pattern at work. The plan sounds reasonable. She looks tired today. The flowers smell lovely. I feel nervous about the test. Each example uses familiar vocabulary so that the grammar is easy to see. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "seem/look/sound/feel 接形容词。These verbs connect the subject to a description of its state. An adverb is used only when the verb describes the manner of an action in a different sense.\n\n例句：这计划听起来合理。 她今天看起来很累。 这些花闻起来很香。 我对考试感到紧张。",
    "examples": [
      "The plan sounds reasonable.（这计划听起来合理。）",
      "She looks tired today.（她今天看起来很累。）",
      "The flowers smell lovely.（这些花闻起来很香。）",
      "I feel nervous about the test.（我对考试感到紧张。）"
    ],
    "exercises": [
      {
        "id": "mg6-104-ex1",
        "prompt": "Translate this sentence into Chinese: \"The plan sounds reasonable.\"",
        "answer": "这计划听起来合理。",
        "promptZh": "把这句话翻译成中文：“The plan sounds reasonable.”",
        "answerZh": "参考译文：这计划听起来合理。"
      },
      {
        "id": "mg6-104-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这计划听起来合理。\"",
        "answer": "The plan sounds reasonable.",
        "promptZh": "把这个中文句子翻译成英文：“这计划听起来合理。”",
        "answerZh": "参考译文：The plan sounds reasonable."
      },
      {
        "id": "mg6-104-ex3",
        "prompt": "Which rule does the example \"The flowers smell lovely.\" illustrate? Answer with the key grammatical point.",
        "answer": "Linking verbs such as seem, look, sound, feel, smell and taste are followed by an adjective, not an adverb: The soup tastes good.",
        "promptZh": "例句“The flowers smell lovely.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Linking verbs such as seem, look, sound, feel, smell and taste are followed by an adjective, not an adverb: The soup tastes good."
      },
      {
        "id": "mg6-104-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I feel nervous about the test.\".",
        "answer": "These verbs connect the subject to a description of its state. An adverb is used only when the verb describes the manner of an action in a different sense.",
        "promptZh": "用一句话说明例句“I feel nervous about the test.”适用什么用法提示。",
        "answerZh": "参考答案：These verbs connect the subject to a description of its state. An adverb is used only when the verb describes the manner of an action in a different sense."
      },
      {
        "id": "mg6-104-ex5",
        "prompt": "Write one original sentence using Seem look sound feel.",
        "answer": "A model answer is: She looks tired today.",
        "promptZh": "用“Seem look sound feel”写一个自己的英语句子。",
        "answerZh": "示范答案：She looks tired today.（她今天看起来很累。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-105",
    "title": "Get + adjective or participle",
    "titleZh": "get + 形容词/过去分词",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "Get can mean become and is followed by an adjective: It is getting cold. Get plus a past participle describes a change into a state: He got married last year. This pattern is common in conversation and neutral writing. It suggests a change rather than a permanent condition. The examples show the same rule in several familiar situations. Four short examples show the pattern at work. The weather is getting warmer. She got angry when she heard the news. They got engaged in June. I got confused by the instructions. Each example uses familiar vocabulary so that the grammar is easy to see. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "get + 形容词/过去分词。This pattern is common in conversation and neutral writing. It suggests a change rather than a permanent condition.\n\n例句：天气变暖了。 她听到消息后生气了。 他们六月订婚了。 我被说明弄糊涂了。",
    "examples": [
      "The weather is getting warmer.（天气变暖了。）",
      "She got angry when she heard the news.（她听到消息后生气了。）",
      "They got engaged in June.（他们六月订婚了。）",
      "I got confused by the instructions.（我被说明弄糊涂了。）"
    ],
    "exercises": [
      {
        "id": "mg6-105-ex1",
        "prompt": "Translate this sentence into Chinese: \"The weather is getting warmer.\"",
        "answer": "天气变暖了。",
        "promptZh": "把这句话翻译成中文：“The weather is getting warmer.”",
        "answerZh": "参考译文：天气变暖了。"
      },
      {
        "id": "mg6-105-ex2",
        "prompt": "Translate this Chinese sentence into English: \"天气变暖了。\"",
        "answer": "The weather is getting warmer.",
        "promptZh": "把这个中文句子翻译成英文：“天气变暖了。”",
        "answerZh": "参考译文：The weather is getting warmer."
      },
      {
        "id": "mg6-105-ex3",
        "prompt": "Which rule does the example \"They got engaged in June.\" illustrate? Answer with the key grammatical point.",
        "answer": "Get can mean become and is followed by an adjective: It is getting cold. Get plus a past participle describes a change into a state: He got married last year.",
        "promptZh": "例句“They got engaged in June.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Get can mean become and is followed by an adjective: It is getting cold. Get plus a past participle describes a change into a state: He got married last year."
      },
      {
        "id": "mg6-105-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I got confused by the instructions.\".",
        "answer": "This pattern is common in conversation and neutral writing. It suggests a change rather than a permanent condition.",
        "promptZh": "用一句话说明例句“I got confused by the instructions.”适用什么用法提示。",
        "answerZh": "参考答案：This pattern is common in conversation and neutral writing. It suggests a change rather than a permanent condition."
      },
      {
        "id": "mg6-105-ex5",
        "prompt": "Write one original sentence using Get + adjective or participle.",
        "answer": "A model answer is: She got angry when she heard the news.",
        "promptZh": "用“Get + adjective or participle”写一个自己的英语句子。",
        "answerZh": "示范答案：She got angry when she heard the news.（她听到消息后生气了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-106",
    "title": "Present perfect with just already yet",
    "titleZh": "just/already/yet 与现在完成时",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Just means a very short time ago, already means sooner than expected, and yet refers to a thing not done up to now: I have just eaten. She has already left. Have you finished yet? Just and already usually go before the past participle, while yet often comes at the end of a question or negative sentence. Keep the meaning in mind while you copy the structure of an example. Four short examples show the pattern at work. I have just seen him in the corridor. She has already finished her homework. Have you read this book yet? We haven't decided yet. Each example uses familiar vocabulary so that the grammar is easy to see. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "just/already/yet 与现在完成时。Just and already usually go before the past participle, while yet often comes at the end of a question or negative sentence.\n\n例句：我刚在走廊见到他。 她已经完成了作业。 你读过这本书了吗？ 我们还没决定。",
    "examples": [
      "I have just seen him in the corridor.（我刚在走廊见到他。）",
      "She has already finished her homework.（她已经完成了作业。）",
      "Have you read this book yet?（你读过这本书了吗？）",
      "We haven't decided yet.（我们还没决定。）"
    ],
    "exercises": [
      {
        "id": "mg6-106-ex1",
        "prompt": "Translate this sentence into Chinese: \"I have just seen him in the corridor.\"",
        "answer": "我刚在走廊见到他。",
        "promptZh": "把这句话翻译成中文：“I have just seen him in the corridor.”",
        "answerZh": "参考译文：我刚在走廊见到他。"
      },
      {
        "id": "mg6-106-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我刚在走廊见到他。\"",
        "answer": "I have just seen him in the corridor.",
        "promptZh": "把这个中文句子翻译成英文：“我刚在走廊见到他。”",
        "answerZh": "参考译文：I have just seen him in the corridor."
      },
      {
        "id": "mg6-106-ex3",
        "prompt": "Which rule does the example \"Have you read this book yet?\" illustrate? Answer with the key grammatical point.",
        "answer": "Just means a very short time ago, already means sooner than expected, and yet refers to a thing not done up to now: I have just eaten. She has already left. Have you finished yet?",
        "promptZh": "例句“Have you read this book yet?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Just means a very short time ago, already means sooner than expected, and yet refers to a thing not done up to now: I have just eaten. She has already left. Have you finished yet?"
      },
      {
        "id": "mg6-106-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We haven't decided yet.\".",
        "answer": "Just and already usually go before the past participle, while yet often comes at the end of a question or negative sentence.",
        "promptZh": "用一句话说明例句“We haven't decided yet.”适用什么用法提示。",
        "answerZh": "参考答案：Just and already usually go before the past participle, while yet often comes at the end of a question or negative sentence."
      },
      {
        "id": "mg6-106-ex5",
        "prompt": "Write one original sentence using Present perfect with just already yet.",
        "answer": "A model answer is: She has already finished her homework.",
        "promptZh": "用“Present perfect with just already yet”写一个自己的英语句子。",
        "answerZh": "示范答案：She has already finished her homework.（她已经完成了作业。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-107",
    "title": "Present perfect with ever and never",
    "titleZh": "ever/never 与现在完成时",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "Ever asks about any time in someone's life, and never means at no time: Have you ever been to Rome? I have never seen snow. Ever is common in questions, while never makes a positive sentence negative in meaning. Neither word refers to a specific time. Learners often confuse this form with a similar one, so compare them carefully. Four short examples show the pattern at work. Have you ever ridden a bicycle? I have never tried sushi. She has ever only worked in schools. This is the best film I have ever seen. Each example uses familiar vocabulary so that the grammar is easy to see. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "ever/never 与现在完成时。Ever is common in questions, while never makes a positive sentence negative in meaning. Neither word refers to a specific time.\n\n例句：你骑过自行车吗？ 我从没试过寿司。 她只在学校工作过。 这是我看过最好的电影。",
    "examples": [
      "Have you ever ridden a bicycle?（你骑过自行车吗？）",
      "I have never tried sushi.（我从没试过寿司。）",
      "She has ever only worked in schools.（她只在学校工作过。）",
      "This is the best film I have ever seen.（这是我看过最好的电影。）"
    ],
    "exercises": [
      {
        "id": "mg6-107-ex1",
        "prompt": "Translate this sentence into Chinese: \"Have you ever ridden a bicycle?\"",
        "answer": "你骑过自行车吗？",
        "promptZh": "把这句话翻译成中文：“Have you ever ridden a bicycle?”",
        "answerZh": "参考译文：你骑过自行车吗？"
      },
      {
        "id": "mg6-107-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你骑过自行车吗？\"",
        "answer": "Have you ever ridden a bicycle?",
        "promptZh": "把这个中文句子翻译成英文：“你骑过自行车吗？”",
        "answerZh": "参考译文：Have you ever ridden a bicycle?"
      },
      {
        "id": "mg6-107-ex3",
        "prompt": "Which rule does the example \"She has ever only worked in schools.\" illustrate? Answer with the key grammatical point.",
        "answer": "Ever asks about any time in someone's life, and never means at no time: Have you ever been to Rome? I have never seen snow.",
        "promptZh": "例句“She has ever only worked in schools.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Ever asks about any time in someone's life, and never means at no time: Have you ever been to Rome? I have never seen snow."
      },
      {
        "id": "mg6-107-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"This is the best film I have ever seen.\".",
        "answer": "Ever is common in questions, while never makes a positive sentence negative in meaning. Neither word refers to a specific time.",
        "promptZh": "用一句话说明例句“This is the best film I have ever seen.”适用什么用法提示。",
        "answerZh": "参考答案：Ever is common in questions, while never makes a positive sentence negative in meaning. Neither word refers to a specific time."
      },
      {
        "id": "mg6-107-ex5",
        "prompt": "Write one original sentence using Present perfect with ever and never.",
        "answer": "A model answer is: I have never tried sushi.",
        "promptZh": "用“Present perfect with ever and never”写一个自己的英语句子。",
        "answerZh": "示范答案：I have never tried sushi.（我从没试过寿司。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-108",
    "title": "Future time clauses",
    "titleZh": "将来时间从句",
    "level": "junior",
    "category": "Clauses",
    "content": "In a clause about the future after when, as soon as, until or before, use present simple rather than will: I will call you when I arrive. The main clause uses will, but the time clause uses present simple. This applies to as soon as, until, before and after. The examples show the same rule in several familiar situations. Four short examples show the pattern at work. I will send the report when it is ready. Call me as soon as you arrive. We will wait until the bus comes. Before you leave, lock the door. Each example uses familiar vocabulary so that the grammar is easy to see. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above.",
    "contentZh": "将来时间从句。The main clause uses will, but the time clause uses present simple. This applies to as soon as, until, before and after.\n\n例句：报告准备好我就发给你。 一到就给我打电话。 我们会等到公交来。 离开前锁门。",
    "examples": [
      "I will send the report when it is ready.（报告准备好我就发给你。）",
      "Call me as soon as you arrive.（一到就给我打电话。）",
      "We will wait until the bus comes.（我们会等到公交来。）",
      "Before you leave, lock the door.（离开前锁门。）"
    ],
    "exercises": [
      {
        "id": "mg6-108-ex1",
        "prompt": "Translate this sentence into Chinese: \"I will send the report when it is ready.\"",
        "answer": "报告准备好我就发给你。",
        "promptZh": "把这句话翻译成中文：“I will send the report when it is ready.”",
        "answerZh": "参考译文：报告准备好我就发给你。"
      },
      {
        "id": "mg6-108-ex2",
        "prompt": "Translate this Chinese sentence into English: \"报告准备好我就发给你。\"",
        "answer": "I will send the report when it is ready.",
        "promptZh": "把这个中文句子翻译成英文：“报告准备好我就发给你。”",
        "answerZh": "参考译文：I will send the report when it is ready."
      },
      {
        "id": "mg6-108-ex3",
        "prompt": "Which rule does the example \"We will wait until the bus comes.\" illustrate? Answer with the key grammatical point.",
        "answer": "In a clause about the future after when, as soon as, until or before, use present simple rather than will: I will call you when I arrive.",
        "promptZh": "例句“We will wait until the bus comes.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In a clause about the future after when, as soon as, until or before, use present simple rather than will: I will call you when I arrive."
      },
      {
        "id": "mg6-108-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Before you leave, lock the door.\".",
        "answer": "The main clause uses will, but the time clause uses present simple. This applies to as soon as, until, before and after.",
        "promptZh": "用一句话说明例句“Before you leave, lock the door.”适用什么用法提示。",
        "answerZh": "参考答案：The main clause uses will, but the time clause uses present simple. This applies to as soon as, until, before and after."
      },
      {
        "id": "mg6-108-ex5",
        "prompt": "Write one original sentence using Future time clauses.",
        "answer": "A model answer is: Call me as soon as you arrive.",
        "promptZh": "用“Future time clauses”写一个自己的英语句子。",
        "answerZh": "示范答案：Call me as soon as you arrive.（一到就给我打电话。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-109",
    "title": "Will for promises and decisions",
    "titleZh": "will 表承诺与即时决定",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "Will can express a promise or a decision made at the moment of speaking: I will help you with the move. Don't worry, I will be there. Will is often contracted to 'll in speech. It does not need a plan made earlier, unlike going to. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. I will always remember your kindness. I'll give you a call tonight. Don't worry, we will fix it. The phone is ringing; I'll answer it. Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text.",
    "contentZh": "will 表承诺与即时决定。Will is often contracted to 'll in speech. It does not need a plan made earlier, unlike going to.\n\n例句：我会永远记得你的好意。 我今晚给你打电话。 别担心，我们会修好。 电话响了，我去接。",
    "examples": [
      "I will always remember your kindness.（我会永远记得你的好意。）",
      "I'll give you a call tonight.（我今晚给你打电话。）",
      "Don't worry, we will fix it.（别担心，我们会修好。）",
      "The phone is ringing; I'll answer it.（电话响了，我去接。）"
    ],
    "exercises": [
      {
        "id": "mg6-109-ex1",
        "prompt": "Translate this sentence into Chinese: \"I will always remember your kindness.\"",
        "answer": "我会永远记得你的好意。",
        "promptZh": "把这句话翻译成中文：“I will always remember your kindness.”",
        "answerZh": "参考译文：我会永远记得你的好意。"
      },
      {
        "id": "mg6-109-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我会永远记得你的好意。\"",
        "answer": "I will always remember your kindness.",
        "promptZh": "把这个中文句子翻译成英文：“我会永远记得你的好意。”",
        "answerZh": "参考译文：I will always remember your kindness."
      },
      {
        "id": "mg6-109-ex3",
        "prompt": "Which rule does the example \"Don't worry, we will fix it.\" illustrate? Answer with the key grammatical point.",
        "answer": "Will can express a promise or a decision made at the moment of speaking: I will help you with the move. Don't worry, I will be there.",
        "promptZh": "例句“Don't worry, we will fix it.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Will can express a promise or a decision made at the moment of speaking: I will help you with the move. Don't worry, I will be there."
      },
      {
        "id": "mg6-109-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The phone is ringing; I'll answer it.\".",
        "answer": "Will is often contracted to 'll in speech. It does not need a plan made earlier, unlike going to.",
        "promptZh": "用一句话说明例句“The phone is ringing; I'll answer it.”适用什么用法提示。",
        "answerZh": "参考答案：Will is often contracted to 'll in speech. It does not need a plan made earlier, unlike going to."
      },
      {
        "id": "mg6-109-ex5",
        "prompt": "Write one original sentence using Will for promises and decisions.",
        "answer": "A model answer is: I'll give you a call tonight.",
        "promptZh": "用“Will for promises and decisions”写一个自己的英语句子。",
        "answerZh": "示范答案：I'll give you a call tonight.（我今晚给你打电话。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-110",
    "title": "May for permission",
    "titleZh": "may 表许可",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "May is a formal way of asking for or giving permission: May I come in? You may leave now. May is more polite and more formal than can. In everyday speech, can is much more common for permission. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. May I use your phone, please? You may go home now. Passengers may board the train. May we sit here? Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence.",
    "contentZh": "may 表许可。May is more polite and more formal than can. In everyday speech, can is much more common for permission.\n\n例句：我可以用你的电话吗？ 你现在可以回家了。 乘客可以上车了。 我们可以坐这里吗？",
    "examples": [
      "May I use your phone, please?（我可以用你的电话吗？）",
      "You may go home now.（你现在可以回家了。）",
      "Passengers may board the train.（乘客可以上车了。）",
      "May we sit here?（我们可以坐这里吗？）"
    ],
    "exercises": [
      {
        "id": "mg6-110-ex1",
        "prompt": "Translate this sentence into Chinese: \"May I use your phone, please?\"",
        "answer": "我可以用你的电话吗？",
        "promptZh": "把这句话翻译成中文：“May I use your phone, please?”",
        "answerZh": "参考译文：我可以用你的电话吗？"
      },
      {
        "id": "mg6-110-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我可以用你的电话吗？\"",
        "answer": "May I use your phone, please?",
        "promptZh": "把这个中文句子翻译成英文：“我可以用你的电话吗？”",
        "answerZh": "参考译文：May I use your phone, please?"
      },
      {
        "id": "mg6-110-ex3",
        "prompt": "Which rule does the example \"Passengers may board the train.\" illustrate? Answer with the key grammatical point.",
        "answer": "May is a formal way of asking for or giving permission: May I come in? You may leave now.",
        "promptZh": "例句“Passengers may board the train.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：May is a formal way of asking for or giving permission: May I come in? You may leave now."
      },
      {
        "id": "mg6-110-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"May we sit here?\".",
        "answer": "May is more polite and more formal than can. In everyday speech, can is much more common for permission.",
        "promptZh": "用一句话说明例句“May we sit here?”适用什么用法提示。",
        "answerZh": "参考答案：May is more polite and more formal than can. In everyday speech, can is much more common for permission."
      },
      {
        "id": "mg6-110-ex5",
        "prompt": "Write one original sentence using May for permission.",
        "answer": "A model answer is: You may go home now.",
        "promptZh": "用“May for permission”写一个自己的英语句子。",
        "answerZh": "示范答案：You may go home now.（你现在可以回家了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-111",
    "title": "Must for deduction",
    "titleZh": "must 表推测",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "Must can express a strong conclusion about the present: He must be tired after the journey. It is followed by the base form for a present deduction. For a past deduction, use must have plus a past participle. A negative deduction uses cannot or can't, not mustn't. Ask yourself what would change if a different form were used. Four short examples show the pattern at work. She must be at home; her car is outside. He must have worked very hard. The lights are on, so someone must be there. That cannot be true. Each example uses familiar vocabulary so that the grammar is easy to see. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "must 表推测。For a past deduction, use must have plus a past participle. A negative deduction uses cannot or can't, not mustn't.\n\n例句：她一定在家，车在外面。 他一定工作很努力。 灯亮着，一定有人在。 那不可能是真的。",
    "examples": [
      "She must be at home; her car is outside.（她一定在家，车在外面。）",
      "He must have worked very hard.（他一定工作很努力。）",
      "The lights are on, so someone must be there.（灯亮着，一定有人在。）",
      "That cannot be true.（那不可能是真的。）"
    ],
    "exercises": [
      {
        "id": "mg6-111-ex1",
        "prompt": "Translate this sentence into Chinese: \"She must be at home; her car is outside.\"",
        "answer": "她一定在家，车在外面。",
        "promptZh": "把这句话翻译成中文：“She must be at home; her car is outside.”",
        "answerZh": "参考译文：她一定在家，车在外面。"
      },
      {
        "id": "mg6-111-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她一定在家，车在外面。\"",
        "answer": "She must be at home; her car is outside.",
        "promptZh": "把这个中文句子翻译成英文：“她一定在家，车在外面。”",
        "answerZh": "参考译文：She must be at home; her car is outside."
      },
      {
        "id": "mg6-111-ex3",
        "prompt": "Which rule does the example \"The lights are on, so someone must be there.\" illustrate? Answer with the key grammatical point.",
        "answer": "Must can express a strong conclusion about the present: He must be tired after the journey. It is followed by the base form for a present deduction.",
        "promptZh": "例句“The lights are on, so someone must be there.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Must can express a strong conclusion about the present: He must be tired after the journey. It is followed by the base form for a present deduction."
      },
      {
        "id": "mg6-111-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"That cannot be true.\".",
        "answer": "For a past deduction, use must have plus a past participle. A negative deduction uses cannot or can't, not mustn't.",
        "promptZh": "用一句话说明例句“That cannot be true.”适用什么用法提示。",
        "answerZh": "参考答案：For a past deduction, use must have plus a past participle. A negative deduction uses cannot or can't, not mustn't."
      },
      {
        "id": "mg6-111-ex5",
        "prompt": "Write one original sentence using Must for deduction.",
        "answer": "A model answer is: He must have worked very hard.",
        "promptZh": "用“Must for deduction”写一个自己的英语句子。",
        "answerZh": "示范答案：He must have worked very hard.（他一定工作很努力。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-112",
    "title": "Have got to",
    "titleZh": "have got to 结构",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "Have got to means must or have to and is common in speech: I have got to leave now. It is often shortened to I've got to or I gotta in casual speech. Have got to is followed by a base form and behaves like have to for questions and negatives. It is less formal than must. Compare the form in each example with the time or meaning it expresses. Four short examples show the pattern at work. I've got to finish this by five. She has got to see a doctor. Have you got to go already? We haven't got to worry about that. Each example uses familiar vocabulary so that the grammar is easy to see. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works. This pattern is common in everyday English and in simple written work.",
    "contentZh": "have got to 结构。Have got to is followed by a base form and behaves like have to for questions and negatives. It is less formal than must.\n\n例句：我得在五点前完成。 她得去看医生。 你已经得走了吗？ 我们不必担心那个。",
    "examples": [
      "I've got to finish this by five.（我得在五点前完成。）",
      "She has got to see a doctor.（她得去看医生。）",
      "Have you got to go already?（你已经得走了吗？）",
      "We haven't got to worry about that.（我们不必担心那个。）"
    ],
    "exercises": [
      {
        "id": "mg6-112-ex1",
        "prompt": "Translate this sentence into Chinese: \"I've got to finish this by five.\"",
        "answer": "我得在五点前完成。",
        "promptZh": "把这句话翻译成中文：“I've got to finish this by five.”",
        "answerZh": "参考译文：我得在五点前完成。"
      },
      {
        "id": "mg6-112-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我得在五点前完成。\"",
        "answer": "I've got to finish this by five.",
        "promptZh": "把这个中文句子翻译成英文：“我得在五点前完成。”",
        "answerZh": "参考译文：I've got to finish this by five."
      },
      {
        "id": "mg6-112-ex3",
        "prompt": "Which rule does the example \"Have you got to go already?\" illustrate? Answer with the key grammatical point.",
        "answer": "Have got to means must or have to and is common in speech: I have got to leave now. It is often shortened to I've got to or I gotta in casual speech.",
        "promptZh": "例句“Have you got to go already?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Have got to means must or have to and is common in speech: I have got to leave now. It is often shortened to I've got to or I gotta in casual speech."
      },
      {
        "id": "mg6-112-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We haven't got to worry about that.\".",
        "answer": "Have got to is followed by a base form and behaves like have to for questions and negatives. It is less formal than must.",
        "promptZh": "用一句话说明例句“We haven't got to worry about that.”适用什么用法提示。",
        "answerZh": "参考答案：Have got to is followed by a base form and behaves like have to for questions and negatives. It is less formal than must."
      },
      {
        "id": "mg6-112-ex5",
        "prompt": "Write one original sentence using Have got to.",
        "answer": "A model answer is: She has got to see a doctor.",
        "promptZh": "用“Have got to”写一个自己的英语句子。",
        "answerZh": "示范答案：She has got to see a doctor.（她得去看医生。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-113",
    "title": "Be supposed to",
    "titleZh": "be supposed to 结构",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "Be supposed to expresses an expectation or a rule: You are supposed to arrive before nine. It is followed by a to-infinitive. The pattern often suggests that a thing should happen but might not. The negative means a thing is not allowed or not expected. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. We are supposed to wear a uniform at school. The train was supposed to leave at six. You are not supposed to park here. He is supposed to be an expert. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear. Try changing one word in an example and see whether the sentence still works.",
    "contentZh": "be supposed to 结构。The pattern often suggests that a thing should happen but might not. The negative means a thing is not allowed or not expected.\n\n例句：我们在学校应该穿制服。 火车本应六点开。 你不该在这里停车。 他应该是专家。",
    "examples": [
      "We are supposed to wear a uniform at school.（我们在学校应该穿制服。）",
      "The train was supposed to leave at six.（火车本应六点开。）",
      "You are not supposed to park here.（你不该在这里停车。）",
      "He is supposed to be an expert.（他应该是专家。）"
    ],
    "exercises": [
      {
        "id": "mg6-113-ex1",
        "prompt": "Translate this sentence into Chinese: \"We are supposed to wear a uniform at school.\"",
        "answer": "我们在学校应该穿制服。",
        "promptZh": "把这句话翻译成中文：“We are supposed to wear a uniform at school.”",
        "answerZh": "参考译文：我们在学校应该穿制服。"
      },
      {
        "id": "mg6-113-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我们在学校应该穿制服。\"",
        "answer": "We are supposed to wear a uniform at school.",
        "promptZh": "把这个中文句子翻译成英文：“我们在学校应该穿制服。”",
        "answerZh": "参考译文：We are supposed to wear a uniform at school."
      },
      {
        "id": "mg6-113-ex3",
        "prompt": "Which rule does the example \"You are not supposed to park here.\" illustrate? Answer with the key grammatical point.",
        "answer": "Be supposed to expresses an expectation or a rule: You are supposed to arrive before nine. It is followed by a to-infinitive.",
        "promptZh": "例句“You are not supposed to park here.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Be supposed to expresses an expectation or a rule: You are supposed to arrive before nine. It is followed by a to-infinitive."
      },
      {
        "id": "mg6-113-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He is supposed to be an expert.\".",
        "answer": "The pattern often suggests that a thing should happen but might not. The negative means a thing is not allowed or not expected.",
        "promptZh": "用一句话说明例句“He is supposed to be an expert.”适用什么用法提示。",
        "answerZh": "参考答案：The pattern often suggests that a thing should happen but might not. The negative means a thing is not allowed or not expected."
      },
      {
        "id": "mg6-113-ex5",
        "prompt": "Write one original sentence using Be supposed to.",
        "answer": "A model answer is: The train was supposed to leave at six.",
        "promptZh": "用“Be supposed to”写一个自己的英语句子。",
        "answerZh": "示范答案：The train was supposed to leave at six.（火车本应六点开。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-114",
    "title": "Agent nouns with er and or",
    "titleZh": "er/or 结尾的名词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "An agent noun describes a person who does an action, often formed by adding -er or -or to a verb: teach, teacher; act, actor. Some verbs double a final letter before the ending, as in run, runner. A few agent nouns have irregular forms, such as write, writer. Learners often confuse this form with a similar one, so compare them carefully. Four short examples show the pattern at work. My sister is a teacher at a primary school. He wants to be an actor one day. The writer signed copies of the book. A good listener makes a good friend. Each example uses familiar vocabulary so that the grammar is easy to see. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses.",
    "contentZh": "er/or 结尾的名词。Some verbs double a final letter before the ending, as in run, runner. A few agent nouns have irregular forms, such as write, writer.\n\n例句：我姐姐是小学老师。 他想有一天当演员。 作家在书上签名。 善于倾听的人能做好朋友。",
    "examples": [
      "My sister is a teacher at a primary school.（我姐姐是小学老师。）",
      "He wants to be an actor one day.（他想有一天当演员。）",
      "The writer signed copies of the book.（作家在书上签名。）",
      "A good listener makes a good friend.（善于倾听的人能做好朋友。）"
    ],
    "exercises": [
      {
        "id": "mg6-114-ex1",
        "prompt": "Translate this sentence into Chinese: \"My sister is a teacher at a primary school.\"",
        "answer": "我姐姐是小学老师。",
        "promptZh": "把这句话翻译成中文：“My sister is a teacher at a primary school.”",
        "answerZh": "参考译文：我姐姐是小学老师。"
      },
      {
        "id": "mg6-114-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我姐姐是小学老师。\"",
        "answer": "My sister is a teacher at a primary school.",
        "promptZh": "把这个中文句子翻译成英文：“我姐姐是小学老师。”",
        "answerZh": "参考译文：My sister is a teacher at a primary school."
      },
      {
        "id": "mg6-114-ex3",
        "prompt": "Which rule does the example \"The writer signed copies of the book.\" illustrate? Answer with the key grammatical point.",
        "answer": "An agent noun describes a person who does an action, often formed by adding -er or -or to a verb: teach, teacher; act, actor.",
        "promptZh": "例句“The writer signed copies of the book.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：An agent noun describes a person who does an action, often formed by adding -er or -or to a verb: teach, teacher; act, actor."
      },
      {
        "id": "mg6-114-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"A good listener makes a good friend.\".",
        "answer": "Some verbs double a final letter before the ending, as in run, runner. A few agent nouns have irregular forms, such as write, writer.",
        "promptZh": "用一句话说明例句“A good listener makes a good friend.”适用什么用法提示。",
        "answerZh": "参考答案：Some verbs double a final letter before the ending, as in run, runner. A few agent nouns have irregular forms, such as write, writer."
      },
      {
        "id": "mg6-114-ex5",
        "prompt": "Write one original sentence using Agent nouns with er and or.",
        "answer": "A model answer is: He wants to be an actor one day.",
        "promptZh": "用“Agent nouns with er and or”写一个自己的英语句子。",
        "answerZh": "示范答案：He wants to be an actor one day.（他想有一天当演员。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-115",
    "title": "A friend of mine",
    "titleZh": "a friend of mine 双重所有格",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "A friend of mine means one of my friends. The pattern is a or an plus noun plus of plus a possessive pronoun: a cousin of hers, a colleague of theirs. This structure is used when talking about one of several people or things. Do not say a friend of me. Read the examples aloud before writing a sentence of your own. Four short examples show the pattern at work. A friend of mine lives in Madrid. That car of theirs is very fast. She is a cousin of my mother's. We met a neighbour of yours yesterday. Each example uses familiar vocabulary so that the grammar is easy to see. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "a friend of mine 双重所有格。This structure is used when talking about one of several people or things. Do not say a friend of me.\n\n例句：我的一个朋友住在马德里。 他们的那辆车很快。 她是我母亲的表亲。 我们昨天遇到你们的一个邻居。",
    "examples": [
      "A friend of mine lives in Madrid.（我的一个朋友住在马德里。）",
      "That car of theirs is very fast.（他们的那辆车很快。）",
      "She is a cousin of my mother's.（她是我母亲的表亲。）",
      "We met a neighbour of yours yesterday.（我们昨天遇到你们的一个邻居。）"
    ],
    "exercises": [
      {
        "id": "mg6-115-ex1",
        "prompt": "Translate this sentence into Chinese: \"A friend of mine lives in Madrid.\"",
        "answer": "我的一个朋友住在马德里。",
        "promptZh": "把这句话翻译成中文：“A friend of mine lives in Madrid.”",
        "answerZh": "参考译文：我的一个朋友住在马德里。"
      },
      {
        "id": "mg6-115-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我的一个朋友住在马德里。\"",
        "answer": "A friend of mine lives in Madrid.",
        "promptZh": "把这个中文句子翻译成英文：“我的一个朋友住在马德里。”",
        "answerZh": "参考译文：A friend of mine lives in Madrid."
      },
      {
        "id": "mg6-115-ex3",
        "prompt": "Which rule does the example \"She is a cousin of my mother's.\" illustrate? Answer with the key grammatical point.",
        "answer": "A friend of mine means one of my friends. The pattern is a or an plus noun plus of plus a possessive pronoun: a cousin of hers, a colleague of theirs.",
        "promptZh": "例句“She is a cousin of my mother's.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A friend of mine means one of my friends. The pattern is a or an plus noun plus of plus a possessive pronoun: a cousin of hers, a colleague of theirs."
      },
      {
        "id": "mg6-115-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We met a neighbour of yours yesterday.\".",
        "answer": "This structure is used when talking about one of several people or things. Do not say a friend of me.",
        "promptZh": "用一句话说明例句“We met a neighbour of yours yesterday.”适用什么用法提示。",
        "answerZh": "参考答案：This structure is used when talking about one of several people or things. Do not say a friend of me."
      },
      {
        "id": "mg6-115-ex5",
        "prompt": "Write one original sentence using A friend of mine.",
        "answer": "A model answer is: That car of theirs is very fast.",
        "promptZh": "用“A friend of mine”写一个自己的英语句子。",
        "answerZh": "示范答案：That car of theirs is very fast.（他们的那辆车很快。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-116",
    "title": "Its and it's",
    "titleZh": "its 与 it's",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Its is the possessive form meaning belonging to it, while it's is the contraction of it is or it has. There is no apostrophe in the possessive its. Read the sentence aloud: if it is can replace the word, use it's. The examples show the same rule in several familiar situations. Four short examples show the pattern at work. The cat licked its paws. It's a beautiful day today. The company changed its policy. It's been raining all morning. Each example uses familiar vocabulary so that the grammar is easy to see. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own.",
    "contentZh": "its 与 it's。There is no apostrophe in the possessive its. Read the sentence aloud: if it is can replace the word, use it's.\n\n例句：猫舔了它的爪子。 今天是个好天气。 公司改变了政策。 整个上午都在下雨。",
    "examples": [
      "The cat licked its paws.（猫舔了它的爪子。）",
      "It's a beautiful day today.（今天是个好天气。）",
      "The company changed its policy.（公司改变了政策。）",
      "It's been raining all morning.（整个上午都在下雨。）"
    ],
    "exercises": [
      {
        "id": "mg6-116-ex1",
        "prompt": "Translate this sentence into Chinese: \"The cat licked its paws.\"",
        "answer": "猫舔了它的爪子。",
        "promptZh": "把这句话翻译成中文：“The cat licked its paws.”",
        "answerZh": "参考译文：猫舔了它的爪子。"
      },
      {
        "id": "mg6-116-ex2",
        "prompt": "Translate this Chinese sentence into English: \"猫舔了它的爪子。\"",
        "answer": "The cat licked its paws.",
        "promptZh": "把这个中文句子翻译成英文：“猫舔了它的爪子。”",
        "answerZh": "参考译文：The cat licked its paws."
      },
      {
        "id": "mg6-116-ex3",
        "prompt": "Which rule does the example \"The company changed its policy.\" illustrate? Answer with the key grammatical point.",
        "answer": "Its is the possessive form meaning belonging to it, while it's is the contraction of it is or it has.",
        "promptZh": "例句“The company changed its policy.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Its is the possessive form meaning belonging to it, while it's is the contraction of it is or it has."
      },
      {
        "id": "mg6-116-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It's been raining all morning.\".",
        "answer": "There is no apostrophe in the possessive its. Read the sentence aloud: if it is can replace the word, use it's.",
        "promptZh": "用一句话说明例句“It's been raining all morning.”适用什么用法提示。",
        "answerZh": "参考答案：There is no apostrophe in the possessive its. Read the sentence aloud: if it is can replace the word, use it's."
      },
      {
        "id": "mg6-116-ex5",
        "prompt": "Write one original sentence using Its and it's.",
        "answer": "A model answer is: It's a beautiful day today.",
        "promptZh": "用“Its and it's”写一个自己的英语句子。",
        "answerZh": "示范答案：It's a beautiful day today.（今天是个好天气。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-117",
    "title": "There their and they're",
    "titleZh": "there/their/they're",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "There refers to a place or is used with be, their shows possession, and they're means they are. These three words sound similar but have different meanings. Check which one fits by substituting the expanded form. Learners often confuse this form with a similar one, so compare them carefully. Four short examples show the pattern at work. Their children go to the same school. They're coming to dinner tonight. Put the books over there. There are five people in the room. Each example uses familiar vocabulary so that the grammar is easy to see. Write two original sentences and check them against the examples above. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "there/their/they're。These three words sound similar but have different meanings. Check which one fits by substituting the expanded form.\n\n例句：他们的孩子上同一所学校。 他们今晚来吃饭。 把书放在那边。 房间里有五个人。",
    "examples": [
      "Their children go to the same school.（他们的孩子上同一所学校。）",
      "They're coming to dinner tonight.（他们今晚来吃饭。）",
      "Put the books over there.（把书放在那边。）",
      "There are five people in the room.（房间里有五个人。）"
    ],
    "exercises": [
      {
        "id": "mg6-117-ex1",
        "prompt": "Translate this sentence into Chinese: \"Their children go to the same school.\"",
        "answer": "他们的孩子上同一所学校。",
        "promptZh": "把这句话翻译成中文：“Their children go to the same school.”",
        "answerZh": "参考译文：他们的孩子上同一所学校。"
      },
      {
        "id": "mg6-117-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他们的孩子上同一所学校。\"",
        "answer": "Their children go to the same school.",
        "promptZh": "把这个中文句子翻译成英文：“他们的孩子上同一所学校。”",
        "answerZh": "参考译文：Their children go to the same school."
      },
      {
        "id": "mg6-117-ex3",
        "prompt": "Which rule does the example \"Put the books over there.\" illustrate? Answer with the key grammatical point.",
        "answer": "There refers to a place or is used with be, their shows possession, and they're means they are.",
        "promptZh": "例句“Put the books over there.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：There refers to a place or is used with be, their shows possession, and they're means they are."
      },
      {
        "id": "mg6-117-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"There are five people in the room.\".",
        "answer": "These three words sound similar but have different meanings. Check which one fits by substituting the expanded form.",
        "promptZh": "用一句话说明例句“There are five people in the room.”适用什么用法提示。",
        "answerZh": "参考答案：These three words sound similar but have different meanings. Check which one fits by substituting the expanded form."
      },
      {
        "id": "mg6-117-ex5",
        "prompt": "Write one original sentence using There their and they're.",
        "answer": "A model answer is: They're coming to dinner tonight.",
        "promptZh": "用“There their and they're”写一个自己的英语句子。",
        "answerZh": "示范答案：They're coming to dinner tonight.（他们今晚来吃饭。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-118",
    "title": "Your and you're",
    "titleZh": "your 与 you're",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "Your is the possessive form meaning belonging to you, while you're is the contraction of you are. If you can expand the word to you are, use you're with an apostrophe. Otherwise use your before a noun. Try changing one word in an example and see whether the sentence still works. Four short examples show the pattern at work. Is this your seat? You're late again. I like your new coat. You're very kind to help me. Each example uses familiar vocabulary so that the grammar is easy to see. This pattern is common in everyday English and in simple written work. Practise the form in a short answer before using it in a longer text. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example.",
    "contentZh": "your 与 you're。If you can expand the word to you are, use you're with an apostrophe. Otherwise use your before a noun.\n\n例句：这是你的座位吗？ 你又迟到了。 我喜欢你的新外套。 你帮忙真是太好了。",
    "examples": [
      "Is this your seat?（这是你的座位吗？）",
      "You're late again.（你又迟到了。）",
      "I like your new coat.（我喜欢你的新外套。）",
      "You're very kind to help me.（你帮忙真是太好了。）"
    ],
    "exercises": [
      {
        "id": "mg6-118-ex1",
        "prompt": "Translate this sentence into Chinese: \"Is this your seat?\"",
        "answer": "这是你的座位吗？",
        "promptZh": "把这句话翻译成中文：“Is this your seat?”",
        "answerZh": "参考译文：这是你的座位吗？"
      },
      {
        "id": "mg6-118-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这是你的座位吗？\"",
        "answer": "Is this your seat?",
        "promptZh": "把这个中文句子翻译成英文：“这是你的座位吗？”",
        "answerZh": "参考译文：Is this your seat?"
      },
      {
        "id": "mg6-118-ex3",
        "prompt": "Which rule does the example \"I like your new coat.\" illustrate? Answer with the key grammatical point.",
        "answer": "Your is the possessive form meaning belonging to you, while you're is the contraction of you are.",
        "promptZh": "例句“I like your new coat.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Your is the possessive form meaning belonging to you, while you're is the contraction of you are."
      },
      {
        "id": "mg6-118-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"You're very kind to help me.\".",
        "answer": "If you can expand the word to you are, use you're with an apostrophe. Otherwise use your before a noun.",
        "promptZh": "用一句话说明例句“You're very kind to help me.”适用什么用法提示。",
        "answerZh": "参考答案：If you can expand the word to you are, use you're with an apostrophe. Otherwise use your before a noun."
      },
      {
        "id": "mg6-118-ex5",
        "prompt": "Write one original sentence using Your and you're.",
        "answer": "A model answer is: You're late again.",
        "promptZh": "用“Your and you're”写一个自己的英语句子。",
        "answerZh": "示范答案：You're late again.（你又迟到了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-119",
    "title": "What and which questions",
    "titleZh": "what 与 which 疑问句",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "What asks for information about a thing in general, while which asks for a choice from a limited set: What do you want to drink? Which do you want, tea or coffee? Which can be followed by a noun: Which book do you want? What is not used when the choice is limited. Practise the form in a short answer before using it in a longer text. Four short examples show the pattern at work. What is your favourite colour? Which shirt do you prefer? What happened yesterday? Which of these answers is correct? Each example uses familiar vocabulary so that the grammar is easy to see. The examples show the same rule in several familiar situations. Ask yourself what would change if a different form were used. Keep the meaning in mind while you copy the structure of an example. Learners often confuse this form with a similar one, so compare them carefully.",
    "contentZh": "what 与 which 疑问句。Which can be followed by a noun: Which book do you want? What is not used when the choice is limited.\n\n例句：你最喜欢的颜色是什么？ 你更喜欢哪件衬衫？ 昨天发生了什么？ 这些答案中哪个正确？",
    "examples": [
      "What is your favourite colour?（你最喜欢的颜色是什么？）",
      "Which shirt do you prefer?（你更喜欢哪件衬衫？）",
      "What happened yesterday?（昨天发生了什么？）",
      "Which of these answers is correct?（这些答案中哪个正确？）"
    ],
    "exercises": [
      {
        "id": "mg6-119-ex1",
        "prompt": "Translate this sentence into Chinese: \"What is your favourite colour?\"",
        "answer": "你最喜欢的颜色是什么？",
        "promptZh": "把这句话翻译成中文：“What is your favourite colour?”",
        "answerZh": "参考译文：你最喜欢的颜色是什么？"
      },
      {
        "id": "mg6-119-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你最喜欢的颜色是什么？\"",
        "answer": "What is your favourite colour?",
        "promptZh": "把这个中文句子翻译成英文：“你最喜欢的颜色是什么？”",
        "answerZh": "参考译文：What is your favourite colour?"
      },
      {
        "id": "mg6-119-ex3",
        "prompt": "Which rule does the example \"What happened yesterday?\" illustrate? Answer with the key grammatical point.",
        "answer": "What asks for information about a thing in general, while which asks for a choice from a limited set: What do you want to drink? Which do you want, tea or coffee?",
        "promptZh": "例句“What happened yesterday?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：What asks for information about a thing in general, while which asks for a choice from a limited set: What do you want to drink? Which do you want, tea or coffee?"
      },
      {
        "id": "mg6-119-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Which of these answers is correct?\".",
        "answer": "Which can be followed by a noun: Which book do you want? What is not used when the choice is limited.",
        "promptZh": "用一句话说明例句“Which of these answers is correct?”适用什么用法提示。",
        "answerZh": "参考答案：Which can be followed by a noun: Which book do you want? What is not used when the choice is limited."
      },
      {
        "id": "mg6-119-ex5",
        "prompt": "Write one original sentence using What and which questions.",
        "answer": "A model answer is: Which shirt do you prefer?",
        "promptZh": "用“What and which questions”写一个自己的英语句子。",
        "answerZh": "示范答案：Which shirt do you prefer?（你更喜欢哪件衬衫？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg6-120",
    "title": "What is it like",
    "titleZh": "what...like 询问描述",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "What is it like? asks for a description of a person, thing or experience: What is the weather like? It is cold and windy. What does it look like? asks about appearance, while What is it like? asks about general qualities or experiences. Write two original sentences and check them against the examples above. Four short examples show the pattern at work. What is your new teacher like? What was the film like? What does the house look like? What is the food like in that restaurant? Each example uses familiar vocabulary so that the grammar is easy to see. Read the examples aloud before writing a sentence of your own. The rule is easier to remember when you notice it in a real sentence. Compare the form in each example with the time or meaning it expresses. A short exercise is the best way to check whether the pattern is clear.",
    "contentZh": "what...like 询问描述。What does it look like? asks about appearance, while What is it like? asks about general qualities or experiences.\n\n例句：你的新老师是个怎样的人？ 那部电影怎么样？ 房子看起来什么样？ 那家餐厅的食物怎么样？",
    "examples": [
      "What is your new teacher like?（你的新老师是个怎样的人？）",
      "What was the film like?（那部电影怎么样？）",
      "What does the house look like?（房子看起来什么样？）",
      "What is the food like in that restaurant?（那家餐厅的食物怎么样？）"
    ],
    "exercises": [
      {
        "id": "mg6-120-ex1",
        "prompt": "Translate this sentence into Chinese: \"What is your new teacher like?\"",
        "answer": "你的新老师是个怎样的人？",
        "promptZh": "把这句话翻译成中文：“What is your new teacher like?”",
        "answerZh": "参考译文：你的新老师是个怎样的人？"
      },
      {
        "id": "mg6-120-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你的新老师是个怎样的人？\"",
        "answer": "What is your new teacher like?",
        "promptZh": "把这个中文句子翻译成英文：“你的新老师是个怎样的人？”",
        "answerZh": "参考译文：What is your new teacher like?"
      },
      {
        "id": "mg6-120-ex3",
        "prompt": "Which rule does the example \"What does the house look like?\" illustrate? Answer with the key grammatical point.",
        "answer": "What is it like? asks for a description of a person, thing or experience: What is the weather like? It is cold and windy.",
        "promptZh": "例句“What does the house look like?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：What is it like? asks for a description of a person, thing or experience: What is the weather like? It is cold and windy."
      },
      {
        "id": "mg6-120-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"What is the food like in that restaurant?\".",
        "answer": "What does it look like? asks about appearance, while What is it like? asks about general qualities or experiences.",
        "promptZh": "用一句话说明例句“What is the food like in that restaurant?”适用什么用法提示。",
        "answerZh": "参考答案：What does it look like? asks about appearance, while What is it like? asks about general qualities or experiences."
      },
      {
        "id": "mg6-120-ex5",
        "prompt": "Write one original sentence using What is it like.",
        "answer": "A model answer is: What was the film like?",
        "promptZh": "用“What is it like”写一个自己的英语句子。",
        "answerZh": "示范答案：What was the film like?（那部电影怎么样？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-12-13"
  }
];
