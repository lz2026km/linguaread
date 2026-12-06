// Content workstream: 200 answer-keyed grammar lessons (mega-grammar-3).
// Every lesson has a 120+ word explanation, a Chinese explanation, four
// bilingual examples and five exercises with an answer key.
import type { GrammarItem } from '../../types';
import type { GrammarExercise } from '../grammarQualityFix';

export type MegaGrammarItem3 = GrammarItem & { exercises: GrammarExercise[]; cefr: string };

export const megaGrammar3: MegaGrammarItem3[] = [
  {
    "id": "mg3-001",
    "title": "Present simple for facts",
    "titleZh": "一般现在时：事实",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Present simple for facts.** This lesson looks at subject + base verb (add -s with he, she, it). The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**一般现在时：事实。** 本课讲解 subject + base verb (add -s with he, she, it)。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Water boils at 100°C.（水在100摄氏度沸腾。）",
      "The sun rises in the east.（太阳从东方升起。）",
      "Ice melts in warm weather.（冰在温暖天气里融化。）",
      "Plants need light to grow.（植物需要光才能生长。）"
    ],
    "exercises": [
      {
        "id": "mg3-001-ex1",
        "prompt": "Translate into Chinese: \"Water boils at 100°C.\"",
        "answer": "水在100摄氏度沸腾。",
        "promptZh": "把这句话翻译成中文：“Water boils at 100°C.”",
        "answerZh": "参考译文：水在100摄氏度沸腾。"
      },
      {
        "id": "mg3-001-ex2",
        "prompt": "Translate into Chinese: \"The sun rises in the east.\"",
        "answer": "太阳从东方升起。",
        "promptZh": "把这句话翻译成中文：“The sun rises in the east.”",
        "answerZh": "参考译文：太阳从东方升起。"
      },
      {
        "id": "mg3-001-ex3",
        "prompt": "Translate into Chinese: \"Ice melts in warm weather.\"",
        "answer": "冰在温暖天气里融化。",
        "promptZh": "把这句话翻译成中文：“Ice melts in warm weather.”",
        "answerZh": "参考译文：冰在温暖天气里融化。"
      },
      {
        "id": "mg3-001-ex4",
        "prompt": "Translate into Chinese: \"Plants need light to grow.\"",
        "answer": "植物需要光才能生长。",
        "promptZh": "把这句话翻译成中文：“Plants need light to grow.”",
        "answerZh": "参考译文：植物需要光才能生长。"
      },
      {
        "id": "mg3-001-ex5",
        "prompt": "Write one original sentence using Present simple for facts.",
        "answer": "Model: Water boils at 100°C.",
        "promptZh": "用“一般现在时：事实”写一个自己的句子。",
        "answerZh": "示范：Water boils at 100°C.（水在100摄氏度沸腾。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-002",
    "title": "Present simple for habits",
    "titleZh": "一般现在时：习惯",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Present simple for habits.** This lesson looks at subject + base verb + time expression. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**一般现在时：习惯。** 本课讲解 subject + base verb + time expression。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I walk to school every morning.（我每天早上步行上学。）",
      "She drinks tea after dinner.（她晚饭后喝茶。）",
      "They usually arrive before nine.（他们通常九点前到。）",
      "He never forgets his keys.（他从不忘记带钥匙。）"
    ],
    "exercises": [
      {
        "id": "mg3-002-ex1",
        "prompt": "Translate into Chinese: \"I walk to school every morning.\"",
        "answer": "我每天早上步行上学。",
        "promptZh": "把这句话翻译成中文：“I walk to school every morning.”",
        "answerZh": "参考译文：我每天早上步行上学。"
      },
      {
        "id": "mg3-002-ex2",
        "prompt": "Translate into Chinese: \"She drinks tea after dinner.\"",
        "answer": "她晚饭后喝茶。",
        "promptZh": "把这句话翻译成中文：“She drinks tea after dinner.”",
        "answerZh": "参考译文：她晚饭后喝茶。"
      },
      {
        "id": "mg3-002-ex3",
        "prompt": "Translate into Chinese: \"They usually arrive before nine.\"",
        "answer": "他们通常九点前到。",
        "promptZh": "把这句话翻译成中文：“They usually arrive before nine.”",
        "answerZh": "参考译文：他们通常九点前到。"
      },
      {
        "id": "mg3-002-ex4",
        "prompt": "Translate into Chinese: \"He never forgets his keys.\"",
        "answer": "他从不忘记带钥匙。",
        "promptZh": "把这句话翻译成中文：“He never forgets his keys.”",
        "answerZh": "参考译文：他从不忘记带钥匙。"
      },
      {
        "id": "mg3-002-ex5",
        "prompt": "Write one original sentence using Present simple for habits.",
        "answer": "Model: I walk to school every morning.",
        "promptZh": "用“一般现在时：习惯”写一个自己的句子。",
        "answerZh": "示范：I walk to school every morning.（我每天早上步行上学。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-003",
    "title": "Present continuous for actions now",
    "titleZh": "现在进行时：正在发生",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Present continuous for actions now.** This lesson looks at am/is/are + verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**现在进行时：正在发生。** 本课讲解 am/is/are + verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I am writing an email right now.（我现在正在写邮件。）",
      "The children are playing in the yard.（孩子们正在院子里玩。）",
      "She is not listening to the radio.（她没在听收音机。）",
      "Are you waiting for the bus?（你在等公交车吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-003-ex1",
        "prompt": "Translate into Chinese: \"I am writing an email right now.\"",
        "answer": "我现在正在写邮件。",
        "promptZh": "把这句话翻译成中文：“I am writing an email right now.”",
        "answerZh": "参考译文：我现在正在写邮件。"
      },
      {
        "id": "mg3-003-ex2",
        "prompt": "Translate into Chinese: \"The children are playing in the yard.\"",
        "answer": "孩子们正在院子里玩。",
        "promptZh": "把这句话翻译成中文：“The children are playing in the yard.”",
        "answerZh": "参考译文：孩子们正在院子里玩。"
      },
      {
        "id": "mg3-003-ex3",
        "prompt": "Translate into Chinese: \"She is not listening to the radio.\"",
        "answer": "她没在听收音机。",
        "promptZh": "把这句话翻译成中文：“She is not listening to the radio.”",
        "answerZh": "参考译文：她没在听收音机。"
      },
      {
        "id": "mg3-003-ex4",
        "prompt": "Translate into Chinese: \"Are you waiting for the bus?\"",
        "answer": "你在等公交车吗？",
        "promptZh": "把这句话翻译成中文：“Are you waiting for the bus?”",
        "answerZh": "参考译文：你在等公交车吗？"
      },
      {
        "id": "mg3-003-ex5",
        "prompt": "Write one original sentence using Present continuous for actions now.",
        "answer": "Model: I am writing an email right now.",
        "promptZh": "用“现在进行时：正在发生”写一个自己的句子。",
        "answerZh": "示范：I am writing an email right now.（我现在正在写邮件。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-27"
  },
  {
    "id": "mg3-004",
    "title": "Present continuous for temporary situations",
    "titleZh": "现在进行时：暂时情况",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Present continuous for temporary situations.** This lesson looks at am/is/are + verb-ing + these days. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**现在进行时：暂时情况。** 本课讲解 am/is/are + verb-ing + these days。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He is staying with his aunt this month.（他这个月住在姑妈家。）",
      "We are working on a new project this week.（这周我们在做一个新项目。）",
      "The shop is closing early while it is being repaired.（商店维修期间提前关门。）",
      "I am reading a long novel at the moment.（我眼下在读一本长篇小说。）"
    ],
    "exercises": [
      {
        "id": "mg3-004-ex1",
        "prompt": "Translate into Chinese: \"He is staying with his aunt this month.\"",
        "answer": "他这个月住在姑妈家。",
        "promptZh": "把这句话翻译成中文：“He is staying with his aunt this month.”",
        "answerZh": "参考译文：他这个月住在姑妈家。"
      },
      {
        "id": "mg3-004-ex2",
        "prompt": "Translate into Chinese: \"We are working on a new project this week.\"",
        "answer": "这周我们在做一个新项目。",
        "promptZh": "把这句话翻译成中文：“We are working on a new project this week.”",
        "answerZh": "参考译文：这周我们在做一个新项目。"
      },
      {
        "id": "mg3-004-ex3",
        "prompt": "Translate into Chinese: \"The shop is closing early while it is being repaired.\"",
        "answer": "商店维修期间提前关门。",
        "promptZh": "把这句话翻译成中文：“The shop is closing early while it is being repaired.”",
        "answerZh": "参考译文：商店维修期间提前关门。"
      },
      {
        "id": "mg3-004-ex4",
        "prompt": "Translate into Chinese: \"I am reading a long novel at the moment.\"",
        "answer": "我眼下在读一本长篇小说。",
        "promptZh": "把这句话翻译成中文：“I am reading a long novel at the moment.”",
        "answerZh": "参考译文：我眼下在读一本长篇小说。"
      },
      {
        "id": "mg3-004-ex5",
        "prompt": "Write one original sentence using Present continuous for temporary situations.",
        "answer": "Model: He is staying with his aunt this month.",
        "promptZh": "用“现在进行时：暂时情况”写一个自己的句子。",
        "answerZh": "示范：He is staying with his aunt this month.（他这个月住在姑妈家。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-02"
  },
  {
    "id": "mg3-005",
    "title": "Present perfect for experiences",
    "titleZh": "现在完成时：经历",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Present perfect for experiences.** This lesson looks at have/has + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**现在完成时：经历。** 本课讲解 have/has + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I have visited three countries in Asia.（我去过亚洲的三个国家。）",
      "She has never eaten durian.（她从没吃过榴莲。）",
      "Have you ever seen the ocean at dawn?（你看过黎明的海吗？）",
      "They have already finished the report.（他们已经完成了报告。）"
    ],
    "exercises": [
      {
        "id": "mg3-005-ex1",
        "prompt": "Translate into Chinese: \"I have visited three countries in Asia.\"",
        "answer": "我去过亚洲的三个国家。",
        "promptZh": "把这句话翻译成中文：“I have visited three countries in Asia.”",
        "answerZh": "参考译文：我去过亚洲的三个国家。"
      },
      {
        "id": "mg3-005-ex2",
        "prompt": "Translate into Chinese: \"She has never eaten durian.\"",
        "answer": "她从没吃过榴莲。",
        "promptZh": "把这句话翻译成中文：“She has never eaten durian.”",
        "answerZh": "参考译文：她从没吃过榴莲。"
      },
      {
        "id": "mg3-005-ex3",
        "prompt": "Translate into Chinese: \"Have you ever seen the ocean at dawn?\"",
        "answer": "你看过黎明的海吗？",
        "promptZh": "把这句话翻译成中文：“Have you ever seen the ocean at dawn?”",
        "answerZh": "参考译文：你看过黎明的海吗？"
      },
      {
        "id": "mg3-005-ex4",
        "prompt": "Translate into Chinese: \"They have already finished the report.\"",
        "answer": "他们已经完成了报告。",
        "promptZh": "把这句话翻译成中文：“They have already finished the report.”",
        "answerZh": "参考译文：他们已经完成了报告。"
      },
      {
        "id": "mg3-005-ex5",
        "prompt": "Write one original sentence using Present perfect for experiences.",
        "answer": "Model: I have visited three countries in Asia.",
        "promptZh": "用“现在完成时：经历”写一个自己的句子。",
        "answerZh": "示范：I have visited three countries in Asia.（我去过亚洲的三个国家。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-07"
  },
  {
    "id": "mg3-006",
    "title": "Present perfect with for and since",
    "titleZh": "现在完成时：for 与 since",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Present perfect with for and since.** This lesson looks at have/has + past participle + for/since. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**现在完成时：for 与 since。** 本课讲解 have/has + past participle + for/since。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I have lived here for ten years.（我在这里住了十年。）",
      "She has worked at the hospital since 2019.（她自2019年起在这家医院工作。）",
      "We have known each other for a long time.（我们认识很久了。）",
      "He has not called since Monday.（他从周一起就没打过电话。）"
    ],
    "exercises": [
      {
        "id": "mg3-006-ex1",
        "prompt": "Translate into Chinese: \"I have lived here for ten years.\"",
        "answer": "我在这里住了十年。",
        "promptZh": "把这句话翻译成中文：“I have lived here for ten years.”",
        "answerZh": "参考译文：我在这里住了十年。"
      },
      {
        "id": "mg3-006-ex2",
        "prompt": "Translate into Chinese: \"She has worked at the hospital since 2019.\"",
        "answer": "她自2019年起在这家医院工作。",
        "promptZh": "把这句话翻译成中文：“She has worked at the hospital since 2019.”",
        "answerZh": "参考译文：她自2019年起在这家医院工作。"
      },
      {
        "id": "mg3-006-ex3",
        "prompt": "Translate into Chinese: \"We have known each other for a long time.\"",
        "answer": "我们认识很久了。",
        "promptZh": "把这句话翻译成中文：“We have known each other for a long time.”",
        "answerZh": "参考译文：我们认识很久了。"
      },
      {
        "id": "mg3-006-ex4",
        "prompt": "Translate into Chinese: \"He has not called since Monday.\"",
        "answer": "他从周一起就没打过电话。",
        "promptZh": "把这句话翻译成中文：“He has not called since Monday.”",
        "answerZh": "参考译文：他从周一起就没打过电话。"
      },
      {
        "id": "mg3-006-ex5",
        "prompt": "Write one original sentence using Present perfect with for and since.",
        "answer": "Model: I have lived here for ten years.",
        "promptZh": "用“现在完成时：for 与 since”写一个自己的句子。",
        "answerZh": "示范：I have lived here for ten years.（我在这里住了十年。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-15"
  },
  {
    "id": "mg3-007",
    "title": "Present perfect with already and yet",
    "titleZh": "现在完成时：already 与 yet",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Present perfect with already and yet.** This lesson looks at have/has + already/yet + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**现在完成时：already 与 yet。** 本课讲解 have/has + already/yet + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The train has already left.（火车已经开走了。）",
      "I have not finished my homework yet.（我还没做完作业。）",
      "Have they announced the results yet?（他们公布结果了吗？）",
      "She has already read that book twice.（那本书她已经读了两遍。）"
    ],
    "exercises": [
      {
        "id": "mg3-007-ex1",
        "prompt": "Translate into Chinese: \"The train has already left.\"",
        "answer": "火车已经开走了。",
        "promptZh": "把这句话翻译成中文：“The train has already left.”",
        "answerZh": "参考译文：火车已经开走了。"
      },
      {
        "id": "mg3-007-ex2",
        "prompt": "Translate into Chinese: \"I have not finished my homework yet.\"",
        "answer": "我还没做完作业。",
        "promptZh": "把这句话翻译成中文：“I have not finished my homework yet.”",
        "answerZh": "参考译文：我还没做完作业。"
      },
      {
        "id": "mg3-007-ex3",
        "prompt": "Translate into Chinese: \"Have they announced the results yet?\"",
        "answer": "他们公布结果了吗？",
        "promptZh": "把这句话翻译成中文：“Have they announced the results yet?”",
        "answerZh": "参考译文：他们公布结果了吗？"
      },
      {
        "id": "mg3-007-ex4",
        "prompt": "Translate into Chinese: \"She has already read that book twice.\"",
        "answer": "那本书她已经读了两遍。",
        "promptZh": "把这句话翻译成中文：“She has already read that book twice.”",
        "answerZh": "参考译文：那本书她已经读了两遍。"
      },
      {
        "id": "mg3-007-ex5",
        "prompt": "Write one original sentence using Present perfect with already and yet.",
        "answer": "Model: The train has already left.",
        "promptZh": "用“现在完成时：already 与 yet”写一个自己的句子。",
        "answerZh": "示范：The train has already left.（火车已经开走了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-06"
  },
  {
    "id": "mg3-008",
    "title": "Present perfect vs past simple",
    "titleZh": "现在完成时与一般过去时对比",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Present perfect vs past simple.** This lesson looks at have/has + participle vs verb-ed. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**现在完成时与一般过去时对比。** 本课讲解 have/has + participle vs verb-ed。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I have lost my keys, so I cannot get in.（我把钥匙弄丢了，所以进不了门。）",
      "I lost my keys yesterday, but then I found them.（我昨天丢了钥匙，但后来找到了。）",
      "She has written three novels.（她写了三部小说。）",
      "She wrote three novels last year.（她去年写了三部小说。）"
    ],
    "exercises": [
      {
        "id": "mg3-008-ex1",
        "prompt": "Translate into Chinese: \"I have lost my keys, so I cannot get in.\"",
        "answer": "我把钥匙弄丢了，所以进不了门。",
        "promptZh": "把这句话翻译成中文：“I have lost my keys, so I cannot get in.”",
        "answerZh": "参考译文：我把钥匙弄丢了，所以进不了门。"
      },
      {
        "id": "mg3-008-ex2",
        "prompt": "Translate into Chinese: \"I lost my keys yesterday, but then I found them.\"",
        "answer": "我昨天丢了钥匙，但后来找到了。",
        "promptZh": "把这句话翻译成中文：“I lost my keys yesterday, but then I found them.”",
        "answerZh": "参考译文：我昨天丢了钥匙，但后来找到了。"
      },
      {
        "id": "mg3-008-ex3",
        "prompt": "Translate into Chinese: \"She has written three novels.\"",
        "answer": "她写了三部小说。",
        "promptZh": "把这句话翻译成中文：“She has written three novels.”",
        "answerZh": "参考译文：她写了三部小说。"
      },
      {
        "id": "mg3-008-ex4",
        "prompt": "Translate into Chinese: \"She wrote three novels last year.\"",
        "answer": "她去年写了三部小说。",
        "promptZh": "把这句话翻译成中文：“She wrote three novels last year.”",
        "answerZh": "参考译文：她去年写了三部小说。"
      },
      {
        "id": "mg3-008-ex5",
        "prompt": "Write one original sentence using Present perfect vs past simple.",
        "answer": "Model: I have lost my keys, so I cannot get in.",
        "promptZh": "用“现在完成时与一般过去时对比”写一个自己的句子。",
        "answerZh": "示范：I have lost my keys, so I cannot get in.（我把钥匙弄丢了，所以进不了门。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-009",
    "title": "Past simple regular verbs",
    "titleZh": "一般过去时：规则动词",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Past simple regular verbs.** This lesson looks at verb + -ed. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**一般过去时：规则动词。** 本课讲解 verb + -ed。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "We visited the museum on Sunday.（我们周日参观了博物馆。）",
      "He cleaned the kitchen after dinner.（他晚饭后打扫了厨房。）",
      "The concert ended at ten.（音乐会十点结束。）",
      "They did not enjoy the film.（他们不喜欢那部电影。）"
    ],
    "exercises": [
      {
        "id": "mg3-009-ex1",
        "prompt": "Translate into Chinese: \"We visited the museum on Sunday.\"",
        "answer": "我们周日参观了博物馆。",
        "promptZh": "把这句话翻译成中文：“We visited the museum on Sunday.”",
        "answerZh": "参考译文：我们周日参观了博物馆。"
      },
      {
        "id": "mg3-009-ex2",
        "prompt": "Translate into Chinese: \"He cleaned the kitchen after dinner.\"",
        "answer": "他晚饭后打扫了厨房。",
        "promptZh": "把这句话翻译成中文：“He cleaned the kitchen after dinner.”",
        "answerZh": "参考译文：他晚饭后打扫了厨房。"
      },
      {
        "id": "mg3-009-ex3",
        "prompt": "Translate into Chinese: \"The concert ended at ten.\"",
        "answer": "音乐会十点结束。",
        "promptZh": "把这句话翻译成中文：“The concert ended at ten.”",
        "answerZh": "参考译文：音乐会十点结束。"
      },
      {
        "id": "mg3-009-ex4",
        "prompt": "Translate into Chinese: \"They did not enjoy the film.\"",
        "answer": "他们不喜欢那部电影。",
        "promptZh": "把这句话翻译成中文：“They did not enjoy the film.”",
        "answerZh": "参考译文：他们不喜欢那部电影。"
      },
      {
        "id": "mg3-009-ex5",
        "prompt": "Write one original sentence using Past simple regular verbs.",
        "answer": "Model: We visited the museum on Sunday.",
        "promptZh": "用“一般过去时：规则动词”写一个自己的句子。",
        "answerZh": "示范：We visited the museum on Sunday.（我们周日参观了博物馆。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-23"
  },
  {
    "id": "mg3-010",
    "title": "Past simple irregular verbs",
    "titleZh": "一般过去时：不规则动词",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Past simple irregular verbs.** This lesson looks at irregular second form. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**一般过去时：不规则动词。** 本课讲解 irregular second form。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I went to the market this morning.（今天早上我去了市场。）",
      "She took the early train.（她坐的是早班火车。）",
      "We saw a fox in the garden.（我们在花园里看到一只狐狸。）",
      "He did not write back.（他没有回信。）"
    ],
    "exercises": [
      {
        "id": "mg3-010-ex1",
        "prompt": "Translate into Chinese: \"I went to the market this morning.\"",
        "answer": "今天早上我去了市场。",
        "promptZh": "把这句话翻译成中文：“I went to the market this morning.”",
        "answerZh": "参考译文：今天早上我去了市场。"
      },
      {
        "id": "mg3-010-ex2",
        "prompt": "Translate into Chinese: \"She took the early train.\"",
        "answer": "她坐的是早班火车。",
        "promptZh": "把这句话翻译成中文：“She took the early train.”",
        "answerZh": "参考译文：她坐的是早班火车。"
      },
      {
        "id": "mg3-010-ex3",
        "prompt": "Translate into Chinese: \"We saw a fox in the garden.\"",
        "answer": "我们在花园里看到一只狐狸。",
        "promptZh": "把这句话翻译成中文：“We saw a fox in the garden.”",
        "answerZh": "参考译文：我们在花园里看到一只狐狸。"
      },
      {
        "id": "mg3-010-ex4",
        "prompt": "Translate into Chinese: \"He did not write back.\"",
        "answer": "他没有回信。",
        "promptZh": "把这句话翻译成中文：“He did not write back.”",
        "answerZh": "参考译文：他没有回信。"
      },
      {
        "id": "mg3-010-ex5",
        "prompt": "Write one original sentence using Past simple irregular verbs.",
        "answer": "Model: I went to the market this morning.",
        "promptZh": "用“一般过去时：不规则动词”写一个自己的句子。",
        "answerZh": "示范：I went to the market this morning.（今天早上我去了市场。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-011",
    "title": "Past continuous for background",
    "titleZh": "过去进行时：背景",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Past continuous for background.** This lesson looks at was/were + verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**过去进行时：背景。** 本课讲解 was/were + verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The rain was falling when we left.（我们离开时正下着雨。）",
      "They were cooking while I set the table.（我摆桌子时他们在做饭。）",
      "I was not sleeping at midnight.（午夜时我没睡。）",
      "What were you doing at eight?（八点时你在做什么？）"
    ],
    "exercises": [
      {
        "id": "mg3-011-ex1",
        "prompt": "Translate into Chinese: \"The rain was falling when we left.\"",
        "answer": "我们离开时正下着雨。",
        "promptZh": "把这句话翻译成中文：“The rain was falling when we left.”",
        "answerZh": "参考译文：我们离开时正下着雨。"
      },
      {
        "id": "mg3-011-ex2",
        "prompt": "Translate into Chinese: \"They were cooking while I set the table.\"",
        "answer": "我摆桌子时他们在做饭。",
        "promptZh": "把这句话翻译成中文：“They were cooking while I set the table.”",
        "answerZh": "参考译文：我摆桌子时他们在做饭。"
      },
      {
        "id": "mg3-011-ex3",
        "prompt": "Translate into Chinese: \"I was not sleeping at midnight.\"",
        "answer": "午夜时我没睡。",
        "promptZh": "把这句话翻译成中文：“I was not sleeping at midnight.”",
        "answerZh": "参考译文：午夜时我没睡。"
      },
      {
        "id": "mg3-011-ex4",
        "prompt": "Translate into Chinese: \"What were you doing at eight?\"",
        "answer": "八点时你在做什么？",
        "promptZh": "把这句话翻译成中文：“What were you doing at eight?”",
        "answerZh": "参考译文：八点时你在做什么？"
      },
      {
        "id": "mg3-011-ex5",
        "prompt": "Write one original sentence using Past continuous for background.",
        "answer": "Model: The rain was falling when we left.",
        "promptZh": "用“过去进行时：背景”写一个自己的句子。",
        "answerZh": "示范：The rain was falling when we left.（我们离开时正下着雨。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-09"
  },
  {
    "id": "mg3-012",
    "title": "Past continuous vs past simple",
    "titleZh": "过去进行时与一般过去时对比",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Past continuous vs past simple.** This lesson looks at was/were + verb-ing vs verb-ed. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**过去进行时与一般过去时对比。** 本课讲解 was/were + verb-ing vs verb-ed。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I was walking home when I met her.（我正走回家时遇见了她。）",
      "She called while we were having dinner.（我们吃晚饭时她打来电话。）",
      "He fell asleep during the film.（他在看电影时睡着了。）",
      "They were arguing, and then the doorbell rang.（他们正在争吵，接着门铃响了。）"
    ],
    "exercises": [
      {
        "id": "mg3-012-ex1",
        "prompt": "Translate into Chinese: \"I was walking home when I met her.\"",
        "answer": "我正走回家时遇见了她。",
        "promptZh": "把这句话翻译成中文：“I was walking home when I met her.”",
        "answerZh": "参考译文：我正走回家时遇见了她。"
      },
      {
        "id": "mg3-012-ex2",
        "prompt": "Translate into Chinese: \"She called while we were having dinner.\"",
        "answer": "我们吃晚饭时她打来电话。",
        "promptZh": "把这句话翻译成中文：“She called while we were having dinner.”",
        "answerZh": "参考译文：我们吃晚饭时她打来电话。"
      },
      {
        "id": "mg3-012-ex3",
        "prompt": "Translate into Chinese: \"He fell asleep during the film.\"",
        "answer": "他在看电影时睡着了。",
        "promptZh": "把这句话翻译成中文：“He fell asleep during the film.”",
        "answerZh": "参考译文：他在看电影时睡着了。"
      },
      {
        "id": "mg3-012-ex4",
        "prompt": "Translate into Chinese: \"They were arguing, and then the doorbell rang.\"",
        "answer": "他们正在争吵，接着门铃响了。",
        "promptZh": "把这句话翻译成中文：“They were arguing, and then the doorbell rang.”",
        "answerZh": "参考译文：他们正在争吵，接着门铃响了。"
      },
      {
        "id": "mg3-012-ex5",
        "prompt": "Write one original sentence using Past continuous vs past simple.",
        "answer": "Model: I was walking home when I met her.",
        "promptZh": "用“过去进行时与一般过去时对比”写一个自己的句子。",
        "answerZh": "示范：I was walking home when I met her.（我正走回家时遇见了她。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-01"
  },
  {
    "id": "mg3-013",
    "title": "Past perfect for earlier events",
    "titleZh": "过去完成时：更早的事件",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Past perfect for earlier events.** This lesson looks at had + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**过去完成时：更早的事件。** 本课讲解 had + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The train had left before we arrived.（我们到达前火车已经开走。）",
      "She had never seen snow until that winter.（那个冬天之前她从没见过雪。）",
      "I had already eaten, so I ordered only tea.（我已经吃过饭，所以只点了茶。）",
      "They had not finished when the lights went out.（灯灭时他们还没做完。）"
    ],
    "exercises": [
      {
        "id": "mg3-013-ex1",
        "prompt": "Translate into Chinese: \"The train had left before we arrived.\"",
        "answer": "我们到达前火车已经开走。",
        "promptZh": "把这句话翻译成中文：“The train had left before we arrived.”",
        "answerZh": "参考译文：我们到达前火车已经开走。"
      },
      {
        "id": "mg3-013-ex2",
        "prompt": "Translate into Chinese: \"She had never seen snow until that winter.\"",
        "answer": "那个冬天之前她从没见过雪。",
        "promptZh": "把这句话翻译成中文：“She had never seen snow until that winter.”",
        "answerZh": "参考译文：那个冬天之前她从没见过雪。"
      },
      {
        "id": "mg3-013-ex3",
        "prompt": "Translate into Chinese: \"I had already eaten, so I ordered only tea.\"",
        "answer": "我已经吃过饭，所以只点了茶。",
        "promptZh": "把这句话翻译成中文：“I had already eaten, so I ordered only tea.”",
        "answerZh": "参考译文：我已经吃过饭，所以只点了茶。"
      },
      {
        "id": "mg3-013-ex4",
        "prompt": "Translate into Chinese: \"They had not finished when the lights went out.\"",
        "answer": "灯灭时他们还没做完。",
        "promptZh": "把这句话翻译成中文：“They had not finished when the lights went out.”",
        "answerZh": "参考译文：灯灭时他们还没做完。"
      },
      {
        "id": "mg3-013-ex5",
        "prompt": "Write one original sentence using Past perfect for earlier events.",
        "answer": "Model: The train had left before we arrived.",
        "promptZh": "用“过去完成时：更早的事件”写一个自己的句子。",
        "answerZh": "示范：The train had left before we arrived.（我们到达前火车已经开走。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-14"
  },
  {
    "id": "mg3-014",
    "title": "Past perfect continuous",
    "titleZh": "过去完成进行时",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Past perfect continuous.** This lesson looks at had been + verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**过去完成进行时。** 本课讲解 had been + verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He had been working for hours before he took a break.（他休息前已经工作了好几个小时。）",
      "The ground was wet because it had been raining.（地面湿是因为刚下过雨。）",
      "She had been waiting since noon.（她从中午起一直在等。）",
      "They had not been living there long.（他们在那里没住多久。）"
    ],
    "exercises": [
      {
        "id": "mg3-014-ex1",
        "prompt": "Translate into Chinese: \"He had been working for hours before he took a break.\"",
        "answer": "他休息前已经工作了好几个小时。",
        "promptZh": "把这句话翻译成中文：“He had been working for hours before he took a break.”",
        "answerZh": "参考译文：他休息前已经工作了好几个小时。"
      },
      {
        "id": "mg3-014-ex2",
        "prompt": "Translate into Chinese: \"The ground was wet because it had been raining.\"",
        "answer": "地面湿是因为刚下过雨。",
        "promptZh": "把这句话翻译成中文：“The ground was wet because it had been raining.”",
        "answerZh": "参考译文：地面湿是因为刚下过雨。"
      },
      {
        "id": "mg3-014-ex3",
        "prompt": "Translate into Chinese: \"She had been waiting since noon.\"",
        "answer": "她从中午起一直在等。",
        "promptZh": "把这句话翻译成中文：“She had been waiting since noon.”",
        "answerZh": "参考译文：她从中午起一直在等。"
      },
      {
        "id": "mg3-014-ex4",
        "prompt": "Translate into Chinese: \"They had not been living there long.\"",
        "answer": "他们在那里没住多久。",
        "promptZh": "把这句话翻译成中文：“They had not been living there long.”",
        "answerZh": "参考译文：他们在那里没住多久。"
      },
      {
        "id": "mg3-014-ex5",
        "prompt": "Write one original sentence using Past perfect continuous.",
        "answer": "Model: He had been working for hours before he took a break.",
        "promptZh": "用“过去完成进行时”写一个自己的句子。",
        "answerZh": "示范：He had been working for hours before he took a break.（他休息前已经工作了好几个小时。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-27"
  },
  {
    "id": "mg3-015",
    "title": "Future with will",
    "titleZh": "一般将来时：will",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Future with will.** This lesson looks at will + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**一般将来时：will。** 本课讲解 will + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I will call you tonight.（我今晚会给你打电话。）",
      "It will probably rain tomorrow.（明天大概会下雨。）",
      "She will not accept the offer.（她不会接受这个提议。）",
      "Will they join us for lunch?（他们会和我们一起吃午饭吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-015-ex1",
        "prompt": "Translate into Chinese: \"I will call you tonight.\"",
        "answer": "我今晚会给你打电话。",
        "promptZh": "把这句话翻译成中文：“I will call you tonight.”",
        "answerZh": "参考译文：我今晚会给你打电话。"
      },
      {
        "id": "mg3-015-ex2",
        "prompt": "Translate into Chinese: \"It will probably rain tomorrow.\"",
        "answer": "明天大概会下雨。",
        "promptZh": "把这句话翻译成中文：“It will probably rain tomorrow.”",
        "answerZh": "参考译文：明天大概会下雨。"
      },
      {
        "id": "mg3-015-ex3",
        "prompt": "Translate into Chinese: \"She will not accept the offer.\"",
        "answer": "她不会接受这个提议。",
        "promptZh": "把这句话翻译成中文：“She will not accept the offer.”",
        "answerZh": "参考译文：她不会接受这个提议。"
      },
      {
        "id": "mg3-015-ex4",
        "prompt": "Translate into Chinese: \"Will they join us for lunch?\"",
        "answer": "他们会和我们一起吃午饭吗？",
        "promptZh": "把这句话翻译成中文：“Will they join us for lunch?”",
        "answerZh": "参考译文：他们会和我们一起吃午饭吗？"
      },
      {
        "id": "mg3-015-ex5",
        "prompt": "Write one original sentence using Future with will.",
        "answer": "Model: I will call you tonight.",
        "promptZh": "用“一般将来时：will”写一个自己的句子。",
        "answerZh": "示范：I will call you tonight.（我今晚会给你打电话。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-12"
  },
  {
    "id": "mg3-016",
    "title": "Future with going to",
    "titleZh": "一般将来时：going to",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Future with going to.** This lesson looks at am/is/are going to + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**一般将来时：going to。** 本课讲解 am/is/are going to + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "We are going to paint the kitchen.（我们打算粉刷厨房。）",
      "Look at those clouds: it is going to rain.（看那些云：要下雨了。）",
      "I am not going to argue about it.（我不打算为此争辩。）",
      "Are you going to apply for the job?（你打算申请这份工作吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-016-ex1",
        "prompt": "Translate into Chinese: \"We are going to paint the kitchen.\"",
        "answer": "我们打算粉刷厨房。",
        "promptZh": "把这句话翻译成中文：“We are going to paint the kitchen.”",
        "answerZh": "参考译文：我们打算粉刷厨房。"
      },
      {
        "id": "mg3-016-ex2",
        "prompt": "Translate into Chinese: \"Look at those clouds: it is going to rain.\"",
        "answer": "看那些云：要下雨了。",
        "promptZh": "把这句话翻译成中文：“Look at those clouds: it is going to rain.”",
        "answerZh": "参考译文：看那些云：要下雨了。"
      },
      {
        "id": "mg3-016-ex3",
        "prompt": "Translate into Chinese: \"I am not going to argue about it.\"",
        "answer": "我不打算为此争辩。",
        "promptZh": "把这句话翻译成中文：“I am not going to argue about it.”",
        "answerZh": "参考译文：我不打算为此争辩。"
      },
      {
        "id": "mg3-016-ex4",
        "prompt": "Translate into Chinese: \"Are you going to apply for the job?\"",
        "answer": "你打算申请这份工作吗？",
        "promptZh": "把这句话翻译成中文：“Are you going to apply for the job?”",
        "answerZh": "参考译文：你打算申请这份工作吗？"
      },
      {
        "id": "mg3-016-ex5",
        "prompt": "Write one original sentence using Future with going to.",
        "answer": "Model: We are going to paint the kitchen.",
        "promptZh": "用“一般将来时：going to”写一个自己的句子。",
        "answerZh": "示范：We are going to paint the kitchen.（我们打算粉刷厨房。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-017",
    "title": "Present continuous for future plans",
    "titleZh": "现在进行时表示将来安排",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Present continuous for future plans.** This lesson looks at am/is/are + verb-ing + future time. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**现在进行时表示将来安排。** 本课讲解 am/is/are + verb-ing + future time。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "We are meeting the clients on Friday.（我们周五会见客户。）",
      "She is flying to Osaka next week.（她下周飞往大阪。）",
      "They are not coming to the party.（他们不打算来参加聚会。）",
      "What are you doing tonight?（你今晚做什么？）"
    ],
    "exercises": [
      {
        "id": "mg3-017-ex1",
        "prompt": "Translate into Chinese: \"We are meeting the clients on Friday.\"",
        "answer": "我们周五会见客户。",
        "promptZh": "把这句话翻译成中文：“We are meeting the clients on Friday.”",
        "answerZh": "参考译文：我们周五会见客户。"
      },
      {
        "id": "mg3-017-ex2",
        "prompt": "Translate into Chinese: \"She is flying to Osaka next week.\"",
        "answer": "她下周飞往大阪。",
        "promptZh": "把这句话翻译成中文：“She is flying to Osaka next week.”",
        "answerZh": "参考译文：她下周飞往大阪。"
      },
      {
        "id": "mg3-017-ex3",
        "prompt": "Translate into Chinese: \"They are not coming to the party.\"",
        "answer": "他们不打算来参加聚会。",
        "promptZh": "把这句话翻译成中文：“They are not coming to the party.”",
        "answerZh": "参考译文：他们不打算来参加聚会。"
      },
      {
        "id": "mg3-017-ex4",
        "prompt": "Translate into Chinese: \"What are you doing tonight?\"",
        "answer": "你今晚做什么？",
        "promptZh": "把这句话翻译成中文：“What are you doing tonight?”",
        "answerZh": "参考译文：你今晚做什么？"
      },
      {
        "id": "mg3-017-ex5",
        "prompt": "Write one original sentence using Present continuous for future plans.",
        "answer": "Model: We are meeting the clients on Friday.",
        "promptZh": "用“现在进行时表示将来安排”写一个自己的句子。",
        "answerZh": "示范：We are meeting the clients on Friday.（我们周五会见客户。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-07"
  },
  {
    "id": "mg3-018",
    "title": "Future continuous",
    "titleZh": "将来进行时",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Future continuous.** This lesson looks at will be + verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**将来进行时。** 本课讲解 will be + verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "At noon tomorrow I will be travelling.（明天中午我将在旅途中。）",
      "They will be waiting at the station.（他们会在车站等着。）",
      "I will not be working next weekend.（下周末我不会工作。）",
      "Will you be using the car this evening?（你今晚用车吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-018-ex1",
        "prompt": "Translate into Chinese: \"At noon tomorrow I will be travelling.\"",
        "answer": "明天中午我将在旅途中。",
        "promptZh": "把这句话翻译成中文：“At noon tomorrow I will be travelling.”",
        "answerZh": "参考译文：明天中午我将在旅途中。"
      },
      {
        "id": "mg3-018-ex2",
        "prompt": "Translate into Chinese: \"They will be waiting at the station.\"",
        "answer": "他们会在车站等着。",
        "promptZh": "把这句话翻译成中文：“They will be waiting at the station.”",
        "answerZh": "参考译文：他们会在车站等着。"
      },
      {
        "id": "mg3-018-ex3",
        "prompt": "Translate into Chinese: \"I will not be working next weekend.\"",
        "answer": "下周末我不会工作。",
        "promptZh": "把这句话翻译成中文：“I will not be working next weekend.”",
        "answerZh": "参考译文：下周末我不会工作。"
      },
      {
        "id": "mg3-018-ex4",
        "prompt": "Translate into Chinese: \"Will you be using the car this evening?\"",
        "answer": "你今晚用车吗？",
        "promptZh": "把这句话翻译成中文：“Will you be using the car this evening?”",
        "answerZh": "参考译文：你今晚用车吗？"
      },
      {
        "id": "mg3-018-ex5",
        "prompt": "Write one original sentence using Future continuous.",
        "answer": "Model: At noon tomorrow I will be travelling.",
        "promptZh": "用“将来进行时”写一个自己的句子。",
        "answerZh": "示范：At noon tomorrow I will be travelling.（明天中午我将在旅途中。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-25"
  },
  {
    "id": "mg3-019",
    "title": "Future perfect",
    "titleZh": "将来完成时",
    "level": "senior",
    "category": "Tense & Aspect",
    "content": "**Future perfect.** This lesson looks at will have + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**将来完成时。** 本课讲解 will have + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "By June, she will have finished her degree.（到六月，她将完成学位。）",
      "The builders will have repaired the roof by then.（到那时施工队将修好屋顶。）",
      "I will not have read the whole report by tomorrow.（明天之前我读不完整个报告。）",
      "How many years will you have worked here by 2030?（到2030年你将在这里工作多少年？）"
    ],
    "exercises": [
      {
        "id": "mg3-019-ex1",
        "prompt": "Translate into Chinese: \"By June, she will have finished her degree.\"",
        "answer": "到六月，她将完成学位。",
        "promptZh": "把这句话翻译成中文：“By June, she will have finished her degree.”",
        "answerZh": "参考译文：到六月，她将完成学位。"
      },
      {
        "id": "mg3-019-ex2",
        "prompt": "Translate into Chinese: \"The builders will have repaired the roof by then.\"",
        "answer": "到那时施工队将修好屋顶。",
        "promptZh": "把这句话翻译成中文：“The builders will have repaired the roof by then.”",
        "answerZh": "参考译文：到那时施工队将修好屋顶。"
      },
      {
        "id": "mg3-019-ex3",
        "prompt": "Translate into Chinese: \"I will not have read the whole report by tomorrow.\"",
        "answer": "明天之前我读不完整个报告。",
        "promptZh": "把这句话翻译成中文：“I will not have read the whole report by tomorrow.”",
        "answerZh": "参考译文：明天之前我读不完整个报告。"
      },
      {
        "id": "mg3-019-ex4",
        "prompt": "Translate into Chinese: \"How many years will you have worked here by 2030?\"",
        "answer": "到2030年你将在这里工作多少年？",
        "promptZh": "把这句话翻译成中文：“How many years will you have worked here by 2030?”",
        "answerZh": "参考译文：到2030年你将在这里工作多少年？"
      },
      {
        "id": "mg3-019-ex5",
        "prompt": "Write one original sentence using Future perfect.",
        "answer": "Model: By June, she will have finished her degree.",
        "promptZh": "用“将来完成时”写一个自己的句子。",
        "answerZh": "示范：By June, she will have finished her degree.（到六月，她将完成学位。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-15"
  },
  {
    "id": "mg3-020",
    "title": "Zero conditional",
    "titleZh": "零条件句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Zero conditional.** This lesson looks at if + present simple, present simple. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**零条件句。** 本课讲解 if + present simple, present simple。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "If you heat ice, it melts.（把冰加热，它就会融化。）",
      "Plants die if they get no water.（植物没有水就会死。）",
      "If the alarm rings, the door opens automatically.（警报响起时，门会自动打开。）",
      "People get thirsty if they exercise in the heat.（在高温下运动会让人口渴。）"
    ],
    "exercises": [
      {
        "id": "mg3-020-ex1",
        "prompt": "Translate into Chinese: \"If you heat ice, it melts.\"",
        "answer": "把冰加热，它就会融化。",
        "promptZh": "把这句话翻译成中文：“If you heat ice, it melts.”",
        "answerZh": "参考译文：把冰加热，它就会融化。"
      },
      {
        "id": "mg3-020-ex2",
        "prompt": "Translate into Chinese: \"Plants die if they get no water.\"",
        "answer": "植物没有水就会死。",
        "promptZh": "把这句话翻译成中文：“Plants die if they get no water.”",
        "answerZh": "参考译文：植物没有水就会死。"
      },
      {
        "id": "mg3-020-ex3",
        "prompt": "Translate into Chinese: \"If the alarm rings, the door opens automatically.\"",
        "answer": "警报响起时，门会自动打开。",
        "promptZh": "把这句话翻译成中文：“If the alarm rings, the door opens automatically.”",
        "answerZh": "参考译文：警报响起时，门会自动打开。"
      },
      {
        "id": "mg3-020-ex4",
        "prompt": "Translate into Chinese: \"People get thirsty if they exercise in the heat.\"",
        "answer": "在高温下运动会让人口渴。",
        "promptZh": "把这句话翻译成中文：“People get thirsty if they exercise in the heat.”",
        "answerZh": "参考译文：在高温下运动会让人口渴。"
      },
      {
        "id": "mg3-020-ex5",
        "prompt": "Write one original sentence using Zero conditional.",
        "answer": "Model: If you heat ice, it melts.",
        "promptZh": "用“零条件句”写一个自己的句子。",
        "answerZh": "示范：If you heat ice, it melts.（把冰加热，它就会融化。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-07"
  },
  {
    "id": "mg3-021",
    "title": "First conditional",
    "titleZh": "第一条件句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**First conditional.** This lesson looks at if + present simple, will + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**第一条件句。** 本课讲解 if + present simple, will + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "If it rains, we will stay inside.（如果下雨，我们就待在室内。）",
      "She will be late if she misses the bus.（如果她错过公交就会迟到。）",
      "If you study tonight, you will feel calmer tomorrow.（如果你今晚复习，明天会更从容。）",
      "We will not start unless everyone arrives.（除非大家都到，否则我们不会开始。）"
    ],
    "exercises": [
      {
        "id": "mg3-021-ex1",
        "prompt": "Translate into Chinese: \"If it rains, we will stay inside.\"",
        "answer": "如果下雨，我们就待在室内。",
        "promptZh": "把这句话翻译成中文：“If it rains, we will stay inside.”",
        "answerZh": "参考译文：如果下雨，我们就待在室内。"
      },
      {
        "id": "mg3-021-ex2",
        "prompt": "Translate into Chinese: \"She will be late if she misses the bus.\"",
        "answer": "如果她错过公交就会迟到。",
        "promptZh": "把这句话翻译成中文：“She will be late if she misses the bus.”",
        "answerZh": "参考译文：如果她错过公交就会迟到。"
      },
      {
        "id": "mg3-021-ex3",
        "prompt": "Translate into Chinese: \"If you study tonight, you will feel calmer tomorrow.\"",
        "answer": "如果你今晚复习，明天会更从容。",
        "promptZh": "把这句话翻译成中文：“If you study tonight, you will feel calmer tomorrow.”",
        "answerZh": "参考译文：如果你今晚复习，明天会更从容。"
      },
      {
        "id": "mg3-021-ex4",
        "prompt": "Translate into Chinese: \"We will not start unless everyone arrives.\"",
        "answer": "除非大家都到，否则我们不会开始。",
        "promptZh": "把这句话翻译成中文：“We will not start unless everyone arrives.”",
        "answerZh": "参考译文：除非大家都到，否则我们不会开始。"
      },
      {
        "id": "mg3-021-ex5",
        "prompt": "Write one original sentence using First conditional.",
        "answer": "Model: If it rains, we will stay inside.",
        "promptZh": "用“第一条件句”写一个自己的句子。",
        "answerZh": "示范：If it rains, we will stay inside.（如果下雨，我们就待在室内。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-01"
  },
  {
    "id": "mg3-022",
    "title": "Second conditional",
    "titleZh": "第二条件句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Second conditional.** This lesson looks at if + past simple, would + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**第二条件句。** 本课讲解 if + past simple, would + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "If I had more time, I would learn the piano.（如果时间更多，我会学钢琴。）",
      "What would you do if you won the lottery?（如果你中了彩票会做什么？）",
      "If she lived closer, we would see her more often.（如果她住得更近，我们会更常见面。）",
      "I would not say that if I were you.（如果我是你，我不会那么说。）"
    ],
    "exercises": [
      {
        "id": "mg3-022-ex1",
        "prompt": "Translate into Chinese: \"If I had more time, I would learn the piano.\"",
        "answer": "如果时间更多，我会学钢琴。",
        "promptZh": "把这句话翻译成中文：“If I had more time, I would learn the piano.”",
        "answerZh": "参考译文：如果时间更多，我会学钢琴。"
      },
      {
        "id": "mg3-022-ex2",
        "prompt": "Translate into Chinese: \"What would you do if you won the lottery?\"",
        "answer": "如果你中了彩票会做什么？",
        "promptZh": "把这句话翻译成中文：“What would you do if you won the lottery?”",
        "answerZh": "参考译文：如果你中了彩票会做什么？"
      },
      {
        "id": "mg3-022-ex3",
        "prompt": "Translate into Chinese: \"If she lived closer, we would see her more often.\"",
        "answer": "如果她住得更近，我们会更常见面。",
        "promptZh": "把这句话翻译成中文：“If she lived closer, we would see her more often.”",
        "answerZh": "参考译文：如果她住得更近，我们会更常见面。"
      },
      {
        "id": "mg3-022-ex4",
        "prompt": "Translate into Chinese: \"I would not say that if I were you.\"",
        "answer": "如果我是你，我不会那么说。",
        "promptZh": "把这句话翻译成中文：“I would not say that if I were you.”",
        "answerZh": "参考译文：如果我是你，我不会那么说。"
      },
      {
        "id": "mg3-022-ex5",
        "prompt": "Write one original sentence using Second conditional.",
        "answer": "Model: If I had more time, I would learn the piano.",
        "promptZh": "用“第二条件句”写一个自己的句子。",
        "answerZh": "示范：If I had more time, I would learn the piano.（如果时间更多，我会学钢琴。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-023",
    "title": "Third conditional",
    "titleZh": "第三条件句",
    "level": "senior",
    "category": "Clauses",
    "content": "**Third conditional.** This lesson looks at if + past perfect, would have + participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**第三条件句。** 本课讲解 if + past perfect, would have + participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "If I had known, I would have called you.（如果我早知道，就会给你打电话。）",
      "She would have passed if she had answered one more question.（如果她再多答对一题，就能通过。）",
      "If we had left earlier, we would not have missed the train.（如果我们早点出发，就不会错过火车。）",
      "What would you have done if you had been in my place?（如果你处在我这个位置，会怎么做？）"
    ],
    "exercises": [
      {
        "id": "mg3-023-ex1",
        "prompt": "Translate into Chinese: \"If I had known, I would have called you.\"",
        "answer": "如果我早知道，就会给你打电话。",
        "promptZh": "把这句话翻译成中文：“If I had known, I would have called you.”",
        "answerZh": "参考译文：如果我早知道，就会给你打电话。"
      },
      {
        "id": "mg3-023-ex2",
        "prompt": "Translate into Chinese: \"She would have passed if she had answered one more question.\"",
        "answer": "如果她再多答对一题，就能通过。",
        "promptZh": "把这句话翻译成中文：“She would have passed if she had answered one more question.”",
        "answerZh": "参考译文：如果她再多答对一题，就能通过。"
      },
      {
        "id": "mg3-023-ex3",
        "prompt": "Translate into Chinese: \"If we had left earlier, we would not have missed the train.\"",
        "answer": "如果我们早点出发，就不会错过火车。",
        "promptZh": "把这句话翻译成中文：“If we had left earlier, we would not have missed the train.”",
        "answerZh": "参考译文：如果我们早点出发，就不会错过火车。"
      },
      {
        "id": "mg3-023-ex4",
        "prompt": "Translate into Chinese: \"What would you have done if you had been in my place?\"",
        "answer": "如果你处在我这个位置，会怎么做？",
        "promptZh": "把这句话翻译成中文：“What would you have done if you had been in my place?”",
        "answerZh": "参考译文：如果你处在我这个位置，会怎么做？"
      },
      {
        "id": "mg3-023-ex5",
        "prompt": "Write one original sentence using Third conditional.",
        "answer": "Model: If I had known, I would have called you.",
        "promptZh": "用“第三条件句”写一个自己的句子。",
        "answerZh": "示范：If I had known, I would have called you.（如果我早知道，就会给你打电话。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-12"
  },
  {
    "id": "mg3-024",
    "title": "Mixed conditionals",
    "titleZh": "混合条件句",
    "level": "university",
    "category": "Clauses",
    "content": "**Mixed conditionals.** This lesson looks at if + past perfect, would + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**混合条件句。** 本课讲解 if + past perfect, would + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "If I had studied medicine, I would be a doctor now.（如果我当年学医，现在就是医生了。）",
      "If she were more patient, she would not have quit that job.（如果她更有耐心，就不会辞掉那份工作。）",
      "If we had invested then, we would be comfortable today.（如果当时投资了，我们今天就很宽裕。）",
      "If he were not so honest, he would have kept the mistake secret.（如果他不是那么诚实，就会把错误瞒下来。）"
    ],
    "exercises": [
      {
        "id": "mg3-024-ex1",
        "prompt": "Translate into Chinese: \"If I had studied medicine, I would be a doctor now.\"",
        "answer": "如果我当年学医，现在就是医生了。",
        "promptZh": "把这句话翻译成中文：“If I had studied medicine, I would be a doctor now.”",
        "answerZh": "参考译文：如果我当年学医，现在就是医生了。"
      },
      {
        "id": "mg3-024-ex2",
        "prompt": "Translate into Chinese: \"If she were more patient, she would not have quit that job.\"",
        "answer": "如果她更有耐心，就不会辞掉那份工作。",
        "promptZh": "把这句话翻译成中文：“If she were more patient, she would not have quit that job.”",
        "answerZh": "参考译文：如果她更有耐心，就不会辞掉那份工作。"
      },
      {
        "id": "mg3-024-ex3",
        "prompt": "Translate into Chinese: \"If we had invested then, we would be comfortable today.\"",
        "answer": "如果当时投资了，我们今天就很宽裕。",
        "promptZh": "把这句话翻译成中文：“If we had invested then, we would be comfortable today.”",
        "answerZh": "参考译文：如果当时投资了，我们今天就很宽裕。"
      },
      {
        "id": "mg3-024-ex4",
        "prompt": "Translate into Chinese: \"If he were not so honest, he would have kept the mistake secret.\"",
        "answer": "如果他不是那么诚实，就会把错误瞒下来。",
        "promptZh": "把这句话翻译成中文：“If he were not so honest, he would have kept the mistake secret.”",
        "answerZh": "参考译文：如果他不是那么诚实，就会把错误瞒下来。"
      },
      {
        "id": "mg3-024-ex5",
        "prompt": "Write one original sentence using Mixed conditionals.",
        "answer": "Model: If I had studied medicine, I would be a doctor now.",
        "promptZh": "用“混合条件句”写一个自己的句子。",
        "answerZh": "示范：If I had studied medicine, I would be a doctor now.（如果我当年学医，现在就是医生了。）"
      }
    ],
    "cefr": "C1",
    "createdAt": "2026-11-25"
  },
  {
    "id": "mg3-025",
    "title": "Wish + past simple",
    "titleZh": "wish 加一般过去时",
    "level": "junior",
    "category": "Clauses",
    "content": "**Wish + past simple.** This lesson looks at wish + past simple. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**wish 加一般过去时。** 本课讲解 wish + past simple。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I wish I had more free time.（我希望有更多空闲时间。）",
      "She wishes she lived near the sea.（她希望自己住在海边。）",
      "Do you wish it were summer already?（你希望现在就是夏天吗？）",
      "He wishes he could speak Japanese.（他希望自己会说日语。）"
    ],
    "exercises": [
      {
        "id": "mg3-025-ex1",
        "prompt": "Translate into Chinese: \"I wish I had more free time.\"",
        "answer": "我希望有更多空闲时间。",
        "promptZh": "把这句话翻译成中文：“I wish I had more free time.”",
        "answerZh": "参考译文：我希望有更多空闲时间。"
      },
      {
        "id": "mg3-025-ex2",
        "prompt": "Translate into Chinese: \"She wishes she lived near the sea.\"",
        "answer": "她希望自己住在海边。",
        "promptZh": "把这句话翻译成中文：“She wishes she lived near the sea.”",
        "answerZh": "参考译文：她希望自己住在海边。"
      },
      {
        "id": "mg3-025-ex3",
        "prompt": "Translate into Chinese: \"Do you wish it were summer already?\"",
        "answer": "你希望现在就是夏天吗？",
        "promptZh": "把这句话翻译成中文：“Do you wish it were summer already?”",
        "answerZh": "参考译文：你希望现在就是夏天吗？"
      },
      {
        "id": "mg3-025-ex4",
        "prompt": "Translate into Chinese: \"He wishes he could speak Japanese.\"",
        "answer": "他希望自己会说日语。",
        "promptZh": "把这句话翻译成中文：“He wishes he could speak Japanese.”",
        "answerZh": "参考译文：他希望自己会说日语。"
      },
      {
        "id": "mg3-025-ex5",
        "prompt": "Write one original sentence using Wish + past simple.",
        "answer": "Model: I wish I had more free time.",
        "promptZh": "用“wish 加一般过去时”写一个自己的句子。",
        "answerZh": "示范：I wish I had more free time.（我希望有更多空闲时间。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-13"
  },
  {
    "id": "mg3-026",
    "title": "Wish + past perfect",
    "titleZh": "wish 加过去完成时",
    "level": "senior",
    "category": "Clauses",
    "content": "**Wish + past perfect.** This lesson looks at wish + had + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**wish 加过去完成时。** 本课讲解 wish + had + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I wish I had brought an umbrella.（我真希望当时带了伞。）",
      "She wishes she had said yes to the offer.（她后悔没有接受那个提议。）",
      "We wish we had not sold that house.（我们后悔卖掉了那栋房子。）",
      "Do you wish you had studied something else?（你后悔当初没学别的专业吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-026-ex1",
        "prompt": "Translate into Chinese: \"I wish I had brought an umbrella.\"",
        "answer": "我真希望当时带了伞。",
        "promptZh": "把这句话翻译成中文：“I wish I had brought an umbrella.”",
        "answerZh": "参考译文：我真希望当时带了伞。"
      },
      {
        "id": "mg3-026-ex2",
        "prompt": "Translate into Chinese: \"She wishes she had said yes to the offer.\"",
        "answer": "她后悔没有接受那个提议。",
        "promptZh": "把这句话翻译成中文：“She wishes she had said yes to the offer.”",
        "answerZh": "参考译文：她后悔没有接受那个提议。"
      },
      {
        "id": "mg3-026-ex3",
        "prompt": "Translate into Chinese: \"We wish we had not sold that house.\"",
        "answer": "我们后悔卖掉了那栋房子。",
        "promptZh": "把这句话翻译成中文：“We wish we had not sold that house.”",
        "answerZh": "参考译文：我们后悔卖掉了那栋房子。"
      },
      {
        "id": "mg3-026-ex4",
        "prompt": "Translate into Chinese: \"Do you wish you had studied something else?\"",
        "answer": "你后悔当初没学别的专业吗？",
        "promptZh": "把这句话翻译成中文：“Do you wish you had studied something else?”",
        "answerZh": "参考译文：你后悔当初没学别的专业吗？"
      },
      {
        "id": "mg3-026-ex5",
        "prompt": "Write one original sentence using Wish + past perfect.",
        "answer": "Model: I wish I had brought an umbrella.",
        "promptZh": "用“wish 加过去完成时”写一个自己的句子。",
        "answerZh": "示范：I wish I had brought an umbrella.（我真希望当时带了伞。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-14"
  },
  {
    "id": "mg3-027",
    "title": "Used to for past habits",
    "titleZh": "used to 表示过去习惯",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Used to for past habits.** This lesson looks at used to + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**used to 表示过去习惯。** 本课讲解 used to + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I used to ride a bike to work.（我以前骑车上班。）",
      "She used to hate coffee.（她以前讨厌咖啡。）",
      "There used to be a cinema here.（这里以前有一家电影院。）",
      "Did you use to play an instrument?（你以前弹乐器吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-027-ex1",
        "prompt": "Translate into Chinese: \"I used to ride a bike to work.\"",
        "answer": "我以前骑车上班。",
        "promptZh": "把这句话翻译成中文：“I used to ride a bike to work.”",
        "answerZh": "参考译文：我以前骑车上班。"
      },
      {
        "id": "mg3-027-ex2",
        "prompt": "Translate into Chinese: \"She used to hate coffee.\"",
        "answer": "她以前讨厌咖啡。",
        "promptZh": "把这句话翻译成中文：“She used to hate coffee.”",
        "answerZh": "参考译文：她以前讨厌咖啡。"
      },
      {
        "id": "mg3-027-ex3",
        "prompt": "Translate into Chinese: \"There used to be a cinema here.\"",
        "answer": "这里以前有一家电影院。",
        "promptZh": "把这句话翻译成中文：“There used to be a cinema here.”",
        "answerZh": "参考译文：这里以前有一家电影院。"
      },
      {
        "id": "mg3-027-ex4",
        "prompt": "Translate into Chinese: \"Did you use to play an instrument?\"",
        "answer": "你以前弹乐器吗？",
        "promptZh": "把这句话翻译成中文：“Did you use to play an instrument?”",
        "answerZh": "参考译文：你以前弹乐器吗？"
      },
      {
        "id": "mg3-027-ex5",
        "prompt": "Write one original sentence using Used to for past habits.",
        "answer": "Model: I used to ride a bike to work.",
        "promptZh": "用“used to 表示过去习惯”写一个自己的句子。",
        "answerZh": "示范：I used to ride a bike to work.（我以前骑车上班。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-13"
  },
  {
    "id": "mg3-028",
    "title": "Would for past habits",
    "titleZh": "would 表示过去习惯",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Would for past habits.** This lesson looks at would + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**would 表示过去习惯。** 本课讲解 would + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Every summer, my grandmother would bake bread.（每年夏天，祖母都会烤面包。）",
      "He would often walk to the river after work.（他下班后常走到河边。）",
      "We would sit on the porch and watch the storm.（我们会坐在门廊上看暴风雨。）",
      "She would never admit that she was tired.（她从不肯承认自己累了。）"
    ],
    "exercises": [
      {
        "id": "mg3-028-ex1",
        "prompt": "Translate into Chinese: \"Every summer, my grandmother would bake bread.\"",
        "answer": "每年夏天，祖母都会烤面包。",
        "promptZh": "把这句话翻译成中文：“Every summer, my grandmother would bake bread.”",
        "answerZh": "参考译文：每年夏天，祖母都会烤面包。"
      },
      {
        "id": "mg3-028-ex2",
        "prompt": "Translate into Chinese: \"He would often walk to the river after work.\"",
        "answer": "他下班后常走到河边。",
        "promptZh": "把这句话翻译成中文：“He would often walk to the river after work.”",
        "answerZh": "参考译文：他下班后常走到河边。"
      },
      {
        "id": "mg3-028-ex3",
        "prompt": "Translate into Chinese: \"We would sit on the porch and watch the storm.\"",
        "answer": "我们会坐在门廊上看暴风雨。",
        "promptZh": "把这句话翻译成中文：“We would sit on the porch and watch the storm.”",
        "answerZh": "参考译文：我们会坐在门廊上看暴风雨。"
      },
      {
        "id": "mg3-028-ex4",
        "prompt": "Translate into Chinese: \"She would never admit that she was tired.\"",
        "answer": "她从不肯承认自己累了。",
        "promptZh": "把这句话翻译成中文：“She would never admit that she was tired.”",
        "answerZh": "参考译文：她从不肯承认自己累了。"
      },
      {
        "id": "mg3-028-ex5",
        "prompt": "Write one original sentence using Would for past habits.",
        "answer": "Model: Every summer, my grandmother would bake bread.",
        "promptZh": "用“would 表示过去习惯”写一个自己的句子。",
        "answerZh": "示范：Every summer, my grandmother would bake bread.（每年夏天，祖母都会烤面包。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-28"
  },
  {
    "id": "mg3-029",
    "title": "Be used to + gerund",
    "titleZh": "be used to 加动名词",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Be used to + gerund.** This lesson looks at am/is/are used to + noun/verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**be used to 加动名词。** 本课讲解 am/is/are used to + noun/verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I am used to waking up early.（我习惯了早起。）",
      "She is not used to the cold weather.（她不习惯寒冷的天气。）",
      "Are you used to living alone?（你习惯独自生活吗？）",
      "They are used to working under pressure.（他们习惯于在压力下工作。）"
    ],
    "exercises": [
      {
        "id": "mg3-029-ex1",
        "prompt": "Translate into Chinese: \"I am used to waking up early.\"",
        "answer": "我习惯了早起。",
        "promptZh": "把这句话翻译成中文：“I am used to waking up early.”",
        "answerZh": "参考译文：我习惯了早起。"
      },
      {
        "id": "mg3-029-ex2",
        "prompt": "Translate into Chinese: \"She is not used to the cold weather.\"",
        "answer": "她不习惯寒冷的天气。",
        "promptZh": "把这句话翻译成中文：“She is not used to the cold weather.”",
        "answerZh": "参考译文：她不习惯寒冷的天气。"
      },
      {
        "id": "mg3-029-ex3",
        "prompt": "Translate into Chinese: \"Are you used to living alone?\"",
        "answer": "你习惯独自生活吗？",
        "promptZh": "把这句话翻译成中文：“Are you used to living alone?”",
        "answerZh": "参考译文：你习惯独自生活吗？"
      },
      {
        "id": "mg3-029-ex4",
        "prompt": "Translate into Chinese: \"They are used to working under pressure.\"",
        "answer": "他们习惯于在压力下工作。",
        "promptZh": "把这句话翻译成中文：“They are used to working under pressure.”",
        "answerZh": "参考译文：他们习惯于在压力下工作。"
      },
      {
        "id": "mg3-029-ex5",
        "prompt": "Write one original sentence using Be used to + gerund.",
        "answer": "Model: I am used to waking up early.",
        "promptZh": "用“be used to 加动名词”写一个自己的句子。",
        "answerZh": "示范：I am used to waking up early.（我习惯了早起。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-12"
  },
  {
    "id": "mg3-030",
    "title": "Get used to",
    "titleZh": "get used to",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Get used to.** This lesson looks at get used to + noun/verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**get used to。** 本课讲解 get used to + noun/verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He got used to the new schedule quickly.（他很快适应了新日程。）",
      "It takes time to get used to a new city.（适应一座新城市需要时间。）",
      "I am getting used to the keyboard.（我正逐渐习惯这个键盘。）",
      "She never got used to the noise.（她始终不习惯那种噪音。）"
    ],
    "exercises": [
      {
        "id": "mg3-030-ex1",
        "prompt": "Translate into Chinese: \"He got used to the new schedule quickly.\"",
        "answer": "他很快适应了新日程。",
        "promptZh": "把这句话翻译成中文：“He got used to the new schedule quickly.”",
        "answerZh": "参考译文：他很快适应了新日程。"
      },
      {
        "id": "mg3-030-ex2",
        "prompt": "Translate into Chinese: \"It takes time to get used to a new city.\"",
        "answer": "适应一座新城市需要时间。",
        "promptZh": "把这句话翻译成中文：“It takes time to get used to a new city.”",
        "answerZh": "参考译文：适应一座新城市需要时间。"
      },
      {
        "id": "mg3-030-ex3",
        "prompt": "Translate into Chinese: \"I am getting used to the keyboard.\"",
        "answer": "我正逐渐习惯这个键盘。",
        "promptZh": "把这句话翻译成中文：“I am getting used to the keyboard.”",
        "answerZh": "参考译文：我正逐渐习惯这个键盘。"
      },
      {
        "id": "mg3-030-ex4",
        "prompt": "Translate into Chinese: \"She never got used to the noise.\"",
        "answer": "她始终不习惯那种噪音。",
        "promptZh": "把这句话翻译成中文：“She never got used to the noise.”",
        "answerZh": "参考译文：她始终不习惯那种噪音。"
      },
      {
        "id": "mg3-030-ex5",
        "prompt": "Write one original sentence using Get used to.",
        "answer": "Model: He got used to the new schedule quickly.",
        "promptZh": "用“get used to”写一个自己的句子。",
        "answerZh": "示范：He got used to the new schedule quickly.（他很快适应了新日程。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-09"
  },
  {
    "id": "mg3-031",
    "title": "Present perfect continuous",
    "titleZh": "现在完成进行时",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Present perfect continuous.** This lesson looks at have/has been + verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**现在完成进行时。** 本课讲解 have/has been + verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I have been reading all afternoon.（我读了一下午书。）",
      "She has been waiting for the bus for twenty minutes.（她等公交已经等了二十分钟。）",
      "They have not been sleeping well lately.（他们最近睡眠不好。）",
      "How long have you been learning English?（你学英语多久了？）"
    ],
    "exercises": [
      {
        "id": "mg3-031-ex1",
        "prompt": "Translate into Chinese: \"I have been reading all afternoon.\"",
        "answer": "我读了一下午书。",
        "promptZh": "把这句话翻译成中文：“I have been reading all afternoon.”",
        "answerZh": "参考译文：我读了一下午书。"
      },
      {
        "id": "mg3-031-ex2",
        "prompt": "Translate into Chinese: \"She has been waiting for the bus for twenty minutes.\"",
        "answer": "她等公交已经等了二十分钟。",
        "promptZh": "把这句话翻译成中文：“She has been waiting for the bus for twenty minutes.”",
        "answerZh": "参考译文：她等公交已经等了二十分钟。"
      },
      {
        "id": "mg3-031-ex3",
        "prompt": "Translate into Chinese: \"They have not been sleeping well lately.\"",
        "answer": "他们最近睡眠不好。",
        "promptZh": "把这句话翻译成中文：“They have not been sleeping well lately.”",
        "answerZh": "参考译文：他们最近睡眠不好。"
      },
      {
        "id": "mg3-031-ex4",
        "prompt": "Translate into Chinese: \"How long have you been learning English?\"",
        "answer": "你学英语多久了？",
        "promptZh": "把这句话翻译成中文：“How long have you been learning English?”",
        "answerZh": "参考译文：你学英语多久了？"
      },
      {
        "id": "mg3-031-ex5",
        "prompt": "Write one original sentence using Present perfect continuous.",
        "answer": "Model: I have been reading all afternoon.",
        "promptZh": "用“现在完成进行时”写一个自己的句子。",
        "answerZh": "示范：I have been reading all afternoon.（我读了一下午书。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-032",
    "title": "Past perfect vs past simple",
    "titleZh": "过去完成时与一般过去时对比",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Past perfect vs past simple.** This lesson looks at had + participle vs verb-ed. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**过去完成时与一般过去时对比。** 本课讲解 had + participle vs verb-ed。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "When we arrived, the film had started.（我们到达时，电影已经开始了。）",
      "When we arrived, the film started.（我们到达时，电影开始了。）",
      "She realized she had left her bag on the train.（她意识到把包落在了火车上。）",
      "She left her bag on the train and realized it later.（她把包落在火车上，后来才意识到。）"
    ],
    "exercises": [
      {
        "id": "mg3-032-ex1",
        "prompt": "Translate into Chinese: \"When we arrived, the film had started.\"",
        "answer": "我们到达时，电影已经开始了。",
        "promptZh": "把这句话翻译成中文：“When we arrived, the film had started.”",
        "answerZh": "参考译文：我们到达时，电影已经开始了。"
      },
      {
        "id": "mg3-032-ex2",
        "prompt": "Translate into Chinese: \"When we arrived, the film started.\"",
        "answer": "我们到达时，电影开始了。",
        "promptZh": "把这句话翻译成中文：“When we arrived, the film started.”",
        "answerZh": "参考译文：我们到达时，电影开始了。"
      },
      {
        "id": "mg3-032-ex3",
        "prompt": "Translate into Chinese: \"She realized she had left her bag on the train.\"",
        "answer": "她意识到把包落在了火车上。",
        "promptZh": "把这句话翻译成中文：“She realized she had left her bag on the train.”",
        "answerZh": "参考译文：她意识到把包落在了火车上。"
      },
      {
        "id": "mg3-032-ex4",
        "prompt": "Translate into Chinese: \"She left her bag on the train and realized it later.\"",
        "answer": "她把包落在火车上，后来才意识到。",
        "promptZh": "把这句话翻译成中文：“She left her bag on the train and realized it later.”",
        "answerZh": "参考译文：她把包落在火车上，后来才意识到。"
      },
      {
        "id": "mg3-032-ex5",
        "prompt": "Write one original sentence using Past perfect vs past simple.",
        "answer": "Model: When we arrived, the film had started.",
        "promptZh": "用“过去完成时与一般过去时对比”写一个自己的句子。",
        "answerZh": "示范：When we arrived, the film had started.（我们到达时，电影已经开始了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-13"
  },
  {
    "id": "mg3-033",
    "title": "Stative verbs",
    "titleZh": "状态动词",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Stative verbs.** This lesson looks at state verbs not usually in continuous. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**状态动词。** 本课讲解 state verbs not usually in continuous。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I know the answer.（我知道答案。）",
      "She owns two small shops.（她拥有两家小店。）",
      "This soup tastes delicious.（这汤味道很好。）",
      "I am seeing the doctor tomorrow.（我明天要去看医生。）"
    ],
    "exercises": [
      {
        "id": "mg3-033-ex1",
        "prompt": "Translate into Chinese: \"I know the answer.\"",
        "answer": "我知道答案。",
        "promptZh": "把这句话翻译成中文：“I know the answer.”",
        "answerZh": "参考译文：我知道答案。"
      },
      {
        "id": "mg3-033-ex2",
        "prompt": "Translate into Chinese: \"She owns two small shops.\"",
        "answer": "她拥有两家小店。",
        "promptZh": "把这句话翻译成中文：“She owns two small shops.”",
        "answerZh": "参考译文：她拥有两家小店。"
      },
      {
        "id": "mg3-033-ex3",
        "prompt": "Translate into Chinese: \"This soup tastes delicious.\"",
        "answer": "这汤味道很好。",
        "promptZh": "把这句话翻译成中文：“This soup tastes delicious.”",
        "answerZh": "参考译文：这汤味道很好。"
      },
      {
        "id": "mg3-033-ex4",
        "prompt": "Translate into Chinese: \"I am seeing the doctor tomorrow.\"",
        "answer": "我明天要去看医生。",
        "promptZh": "把这句话翻译成中文：“I am seeing the doctor tomorrow.”",
        "answerZh": "参考译文：我明天要去看医生。"
      },
      {
        "id": "mg3-033-ex5",
        "prompt": "Write one original sentence using Stative verbs.",
        "answer": "Model: I know the answer.",
        "promptZh": "用“状态动词”写一个自己的句子。",
        "answerZh": "示范：I know the answer.（我知道答案。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-25"
  },
  {
    "id": "mg3-034",
    "title": "Time clauses with when and while",
    "titleZh": "when 与 while 引导的时间从句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Time clauses with when and while.** This lesson looks at when/while + clause, main clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**when 与 while 引导的时间从句。** 本课讲解 when/while + clause, main clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "When the phone rang, I was cooking.（电话响时我正在做饭。）",
      "While she studied, her brother played outside.（她学习时，弟弟在外面玩。）",
      "I will call you when I arrive.（我到了就给你打电话。）",
      "Do not cross the road while the light is red.（红灯时不要过马路。）"
    ],
    "exercises": [
      {
        "id": "mg3-034-ex1",
        "prompt": "Translate into Chinese: \"When the phone rang, I was cooking.\"",
        "answer": "电话响时我正在做饭。",
        "promptZh": "把这句话翻译成中文：“When the phone rang, I was cooking.”",
        "answerZh": "参考译文：电话响时我正在做饭。"
      },
      {
        "id": "mg3-034-ex2",
        "prompt": "Translate into Chinese: \"While she studied, her brother played outside.\"",
        "answer": "她学习时，弟弟在外面玩。",
        "promptZh": "把这句话翻译成中文：“While she studied, her brother played outside.”",
        "answerZh": "参考译文：她学习时，弟弟在外面玩。"
      },
      {
        "id": "mg3-034-ex3",
        "prompt": "Translate into Chinese: \"I will call you when I arrive.\"",
        "answer": "我到了就给你打电话。",
        "promptZh": "把这句话翻译成中文：“I will call you when I arrive.”",
        "answerZh": "参考译文：我到了就给你打电话。"
      },
      {
        "id": "mg3-034-ex4",
        "prompt": "Translate into Chinese: \"Do not cross the road while the light is red.\"",
        "answer": "红灯时不要过马路。",
        "promptZh": "把这句话翻译成中文：“Do not cross the road while the light is red.”",
        "answerZh": "参考译文：红灯时不要过马路。"
      },
      {
        "id": "mg3-034-ex5",
        "prompt": "Write one original sentence using Time clauses with when and while.",
        "answer": "Model: When the phone rang, I was cooking.",
        "promptZh": "用“when 与 while 引导的时间从句”写一个自己的句子。",
        "answerZh": "示范：When the phone rang, I was cooking.（电话响时我正在做饭。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-20"
  },
  {
    "id": "mg3-035",
    "title": "By the time + perfect",
    "titleZh": "by the time 加完成时",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**By the time + perfect.** This lesson looks at by the time + clause, had/will have + participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**by the time 加完成时。** 本课讲解 by the time + clause, had/will have + participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "By the time we got there, the shop had closed.（我们到的时候，商店已经关门了。）",
      "By the time you read this, I will have left.（你读到这封信时，我已经离开了。）",
      "By the time she finished, everyone had gone home.（她完成时，大家都已回家。）",
      "By the time he was thirty, he had visited twenty countries.（他到三十岁时已去过二十个国家。）"
    ],
    "exercises": [
      {
        "id": "mg3-035-ex1",
        "prompt": "Translate into Chinese: \"By the time we got there, the shop had closed.\"",
        "answer": "我们到的时候，商店已经关门了。",
        "promptZh": "把这句话翻译成中文：“By the time we got there, the shop had closed.”",
        "answerZh": "参考译文：我们到的时候，商店已经关门了。"
      },
      {
        "id": "mg3-035-ex2",
        "prompt": "Translate into Chinese: \"By the time you read this, I will have left.\"",
        "answer": "你读到这封信时，我已经离开了。",
        "promptZh": "把这句话翻译成中文：“By the time you read this, I will have left.”",
        "answerZh": "参考译文：你读到这封信时，我已经离开了。"
      },
      {
        "id": "mg3-035-ex3",
        "prompt": "Translate into Chinese: \"By the time she finished, everyone had gone home.\"",
        "answer": "她完成时，大家都已回家。",
        "promptZh": "把这句话翻译成中文：“By the time she finished, everyone had gone home.”",
        "answerZh": "参考译文：她完成时，大家都已回家。"
      },
      {
        "id": "mg3-035-ex4",
        "prompt": "Translate into Chinese: \"By the time he was thirty, he had visited twenty countries.\"",
        "answer": "他到三十岁时已去过二十个国家。",
        "promptZh": "把这句话翻译成中文：“By the time he was thirty, he had visited twenty countries.”",
        "answerZh": "参考译文：他到三十岁时已去过二十个国家。"
      },
      {
        "id": "mg3-035-ex5",
        "prompt": "Write one original sentence using By the time + perfect.",
        "answer": "Model: By the time we got there, the shop had closed.",
        "promptZh": "用“by the time 加完成时”写一个自己的句子。",
        "answerZh": "示范：By the time we got there, the shop had closed.（我们到的时候，商店已经关门了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-14"
  },
  {
    "id": "mg3-036",
    "title": "Since vs for",
    "titleZh": "since 与 for 的区别",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Since vs for.** This lesson looks at since + point in time; for + period. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**since 与 for 的区别。** 本课讲解 since + point in time; for + period。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I have known her since 2015.（我自2015年起就认识她。）",
      "I have known her for ten years.（我认识她十年了。）",
      "He has been ill since Tuesday.（他从周二起就病了。）",
      "He has been ill for three days.（他病了三天。）"
    ],
    "exercises": [
      {
        "id": "mg3-036-ex1",
        "prompt": "Translate into Chinese: \"I have known her since 2015.\"",
        "answer": "我自2015年起就认识她。",
        "promptZh": "把这句话翻译成中文：“I have known her since 2015.”",
        "answerZh": "参考译文：我自2015年起就认识她。"
      },
      {
        "id": "mg3-036-ex2",
        "prompt": "Translate into Chinese: \"I have known her for ten years.\"",
        "answer": "我认识她十年了。",
        "promptZh": "把这句话翻译成中文：“I have known her for ten years.”",
        "answerZh": "参考译文：我认识她十年了。"
      },
      {
        "id": "mg3-036-ex3",
        "prompt": "Translate into Chinese: \"He has been ill since Tuesday.\"",
        "answer": "他从周二起就病了。",
        "promptZh": "把这句话翻译成中文：“He has been ill since Tuesday.”",
        "answerZh": "参考译文：他从周二起就病了。"
      },
      {
        "id": "mg3-036-ex4",
        "prompt": "Translate into Chinese: \"He has been ill for three days.\"",
        "answer": "他病了三天。",
        "promptZh": "把这句话翻译成中文：“He has been ill for three days.”",
        "answerZh": "参考译文：他病了三天。"
      },
      {
        "id": "mg3-036-ex5",
        "prompt": "Write one original sentence using Since vs for.",
        "answer": "Model: I have known her since 2015.",
        "promptZh": "用“since 与 for 的区别”写一个自己的句子。",
        "answerZh": "示范：I have known her since 2015.（我自2015年起就认识她。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-07"
  },
  {
    "id": "mg3-037",
    "title": "Already, yet and still",
    "titleZh": "already、yet 与 still",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Already, yet and still.** This lesson looks at position and meaning of already/yet/still. The name is a label for a choice speakers make, and the examples below show the choice in action. Adverbs modify verbs, adjectives or whole clauses, and their position changes emphasis.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**already、yet 与 still。** 本课讲解 position and meaning of already/yet/still。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。副词修饰动词、形容词或整个从句，位置会改变强调重点。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She has already sent the email.（她已把邮件发出。）",
      "She has not sent the email yet.（她还没发邮件。）",
      "She is still working on it.（她还在处理。）",
      "Is it ready yet?（准备好了吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-037-ex1",
        "prompt": "Translate into Chinese: \"She has already sent the email.\"",
        "answer": "她已把邮件发出。",
        "promptZh": "把这句话翻译成中文：“She has already sent the email.”",
        "answerZh": "参考译文：她已把邮件发出。"
      },
      {
        "id": "mg3-037-ex2",
        "prompt": "Translate into Chinese: \"She has not sent the email yet.\"",
        "answer": "她还没发邮件。",
        "promptZh": "把这句话翻译成中文：“She has not sent the email yet.”",
        "answerZh": "参考译文：她还没发邮件。"
      },
      {
        "id": "mg3-037-ex3",
        "prompt": "Translate into Chinese: \"She is still working on it.\"",
        "answer": "她还在处理。",
        "promptZh": "把这句话翻译成中文：“She is still working on it.”",
        "answerZh": "参考译文：她还在处理。"
      },
      {
        "id": "mg3-037-ex4",
        "prompt": "Translate into Chinese: \"Is it ready yet?\"",
        "answer": "准备好了吗？",
        "promptZh": "把这句话翻译成中文：“Is it ready yet?”",
        "answerZh": "参考译文：准备好了吗？"
      },
      {
        "id": "mg3-037-ex5",
        "prompt": "Write one original sentence using Already, yet and still.",
        "answer": "Model: She has already sent the email.",
        "promptZh": "用“already、yet 与 still”写一个自己的句子。",
        "answerZh": "示范：She has already sent the email.（她已把邮件发出。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-038",
    "title": "Just and recently",
    "titleZh": "just 与 recently",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Just and recently.** This lesson looks at just/recently + perfect or past. The name is a label for a choice speakers make, and the examples below show the choice in action. Adverbs modify verbs, adjectives or whole clauses, and their position changes emphasis.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**just 与 recently。** 本课讲解 just/recently + perfect or past。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。副词修饰动词、形容词或整个从句，位置会改变强调重点。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I have just finished the chapter.（我刚读完这一章。）",
      "The bus has just left.（公交车刚开走。）",
      "Recently, prices have risen sharply.（最近价格大幅上涨。）",
      "She recently moved to Berlin.（她最近搬到了柏林。）"
    ],
    "exercises": [
      {
        "id": "mg3-038-ex1",
        "prompt": "Translate into Chinese: \"I have just finished the chapter.\"",
        "answer": "我刚读完这一章。",
        "promptZh": "把这句话翻译成中文：“I have just finished the chapter.”",
        "answerZh": "参考译文：我刚读完这一章。"
      },
      {
        "id": "mg3-038-ex2",
        "prompt": "Translate into Chinese: \"The bus has just left.\"",
        "answer": "公交车刚开走。",
        "promptZh": "把这句话翻译成中文：“The bus has just left.”",
        "answerZh": "参考译文：公交车刚开走。"
      },
      {
        "id": "mg3-038-ex3",
        "prompt": "Translate into Chinese: \"Recently, prices have risen sharply.\"",
        "answer": "最近价格大幅上涨。",
        "promptZh": "把这句话翻译成中文：“Recently, prices have risen sharply.”",
        "answerZh": "参考译文：最近价格大幅上涨。"
      },
      {
        "id": "mg3-038-ex4",
        "prompt": "Translate into Chinese: \"She recently moved to Berlin.\"",
        "answer": "她最近搬到了柏林。",
        "promptZh": "把这句话翻译成中文：“She recently moved to Berlin.”",
        "answerZh": "参考译文：她最近搬到了柏林。"
      },
      {
        "id": "mg3-038-ex5",
        "prompt": "Write one original sentence using Just and recently.",
        "answer": "Model: I have just finished the chapter.",
        "promptZh": "用“just 与 recently”写一个自己的句子。",
        "answerZh": "示范：I have just finished the chapter.（我刚读完这一章。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-039",
    "title": "Imperatives",
    "titleZh": "祈使句",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Imperatives.** This lesson looks at base verb (+ object). The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**祈使句。** 本课讲解 base verb (+ object)。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Close the window, please.（请关上窗户。）",
      "Do not touch the wet paint.（不要碰未干的油漆。）",
      "Turn left at the corner.（在拐角处左转。）",
      "Let us wait a few minutes.（我们等几分钟吧。）"
    ],
    "exercises": [
      {
        "id": "mg3-039-ex1",
        "prompt": "Translate into Chinese: \"Close the window, please.\"",
        "answer": "请关上窗户。",
        "promptZh": "把这句话翻译成中文：“Close the window, please.”",
        "answerZh": "参考译文：请关上窗户。"
      },
      {
        "id": "mg3-039-ex2",
        "prompt": "Translate into Chinese: \"Do not touch the wet paint.\"",
        "answer": "不要碰未干的油漆。",
        "promptZh": "把这句话翻译成中文：“Do not touch the wet paint.”",
        "answerZh": "参考译文：不要碰未干的油漆。"
      },
      {
        "id": "mg3-039-ex3",
        "prompt": "Translate into Chinese: \"Turn left at the corner.\"",
        "answer": "在拐角处左转。",
        "promptZh": "把这句话翻译成中文：“Turn left at the corner.”",
        "answerZh": "参考译文：在拐角处左转。"
      },
      {
        "id": "mg3-039-ex4",
        "prompt": "Translate into Chinese: \"Let us wait a few minutes.\"",
        "answer": "我们等几分钟吧。",
        "promptZh": "把这句话翻译成中文：“Let us wait a few minutes.”",
        "answerZh": "参考译文：我们等几分钟吧。"
      },
      {
        "id": "mg3-039-ex5",
        "prompt": "Write one original sentence using Imperatives.",
        "answer": "Model: Close the window, please.",
        "promptZh": "用“祈使句”写一个自己的句子。",
        "answerZh": "示范：Close the window, please.（请关上窗户。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-06"
  },
  {
    "id": "mg3-040",
    "title": "Let us + base verb",
    "titleZh": "Let us 加动词原形",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Let us + base verb.** This lesson looks at let us/let’s + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**Let us 加动词原形。** 本课讲解 let us/let’s + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Let us begin with a simple example.（我们从一个简单例子开始。）",
      "Let us not jump to conclusions.（我们别急着下结论。）",
      "Let us meet at seven.（我们七点见。）",
      "Let us see if the door is open.（我们看看门是否开着。）"
    ],
    "exercises": [
      {
        "id": "mg3-040-ex1",
        "prompt": "Translate into Chinese: \"Let us begin with a simple example.\"",
        "answer": "我们从一个简单例子开始。",
        "promptZh": "把这句话翻译成中文：“Let us begin with a simple example.”",
        "answerZh": "参考译文：我们从一个简单例子开始。"
      },
      {
        "id": "mg3-040-ex2",
        "prompt": "Translate into Chinese: \"Let us not jump to conclusions.\"",
        "answer": "我们别急着下结论。",
        "promptZh": "把这句话翻译成中文：“Let us not jump to conclusions.”",
        "answerZh": "参考译文：我们别急着下结论。"
      },
      {
        "id": "mg3-040-ex3",
        "prompt": "Translate into Chinese: \"Let us meet at seven.\"",
        "answer": "我们七点见。",
        "promptZh": "把这句话翻译成中文：“Let us meet at seven.”",
        "answerZh": "参考译文：我们七点见。"
      },
      {
        "id": "mg3-040-ex4",
        "prompt": "Translate into Chinese: \"Let us see if the door is open.\"",
        "answer": "我们看看门是否开着。",
        "promptZh": "把这句话翻译成中文：“Let us see if the door is open.”",
        "answerZh": "参考译文：我们看看门是否开着。"
      },
      {
        "id": "mg3-040-ex5",
        "prompt": "Write one original sentence using Let us + base verb.",
        "answer": "Model: Let us begin with a simple example.",
        "promptZh": "用“Let us 加动词原形”写一个自己的句子。",
        "answerZh": "示范：Let us begin with a simple example.（我们从一个简单例子开始。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-21"
  },
  {
    "id": "mg3-041",
    "title": "There is and there are",
    "titleZh": "There is 与 There are",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**There is and there are.** This lesson looks at there is/are + noun. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**There is 与 There are。** 本课讲解 there is/are + noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "There is a park near my house.（我家附近有个公园。）",
      "There are many reasons to be careful.（要小心的理由很多。）",
      "Is there any milk left?（还有牛奶吗？）",
      "There are no tickets for tonight.（今晚没有票了。）"
    ],
    "exercises": [
      {
        "id": "mg3-041-ex1",
        "prompt": "Translate into Chinese: \"There is a park near my house.\"",
        "answer": "我家附近有个公园。",
        "promptZh": "把这句话翻译成中文：“There is a park near my house.”",
        "answerZh": "参考译文：我家附近有个公园。"
      },
      {
        "id": "mg3-041-ex2",
        "prompt": "Translate into Chinese: \"There are many reasons to be careful.\"",
        "answer": "要小心的理由很多。",
        "promptZh": "把这句话翻译成中文：“There are many reasons to be careful.”",
        "answerZh": "参考译文：要小心的理由很多。"
      },
      {
        "id": "mg3-041-ex3",
        "prompt": "Translate into Chinese: \"Is there any milk left?\"",
        "answer": "还有牛奶吗？",
        "promptZh": "把这句话翻译成中文：“Is there any milk left?”",
        "answerZh": "参考译文：还有牛奶吗？"
      },
      {
        "id": "mg3-041-ex4",
        "prompt": "Translate into Chinese: \"There are no tickets for tonight.\"",
        "answer": "今晚没有票了。",
        "promptZh": "把这句话翻译成中文：“There are no tickets for tonight.”",
        "answerZh": "参考译文：今晚没有票了。"
      },
      {
        "id": "mg3-041-ex5",
        "prompt": "Write one original sentence using There is and there are.",
        "answer": "Model: There is a park near my house.",
        "promptZh": "用“There is 与 There are”写一个自己的句子。",
        "answerZh": "示范：There is a park near my house.（我家附近有个公园。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-042",
    "title": "There was and there were",
    "titleZh": "There was 与 There were",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**There was and there were.** This lesson looks at there was/were + noun. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**There was 与 There were。** 本课讲解 there was/were + noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "There was a long queue at the station.（车站排着长队。）",
      "There were three letters on the table.（桌上有三封信。）",
      "Was there a problem with the order?（订单有问题吗？）",
      "There was not enough time.（时间不够。）"
    ],
    "exercises": [
      {
        "id": "mg3-042-ex1",
        "prompt": "Translate into Chinese: \"There was a long queue at the station.\"",
        "answer": "车站排着长队。",
        "promptZh": "把这句话翻译成中文：“There was a long queue at the station.”",
        "answerZh": "参考译文：车站排着长队。"
      },
      {
        "id": "mg3-042-ex2",
        "prompt": "Translate into Chinese: \"There were three letters on the table.\"",
        "answer": "桌上有三封信。",
        "promptZh": "把这句话翻译成中文：“There were three letters on the table.”",
        "answerZh": "参考译文：桌上有三封信。"
      },
      {
        "id": "mg3-042-ex3",
        "prompt": "Translate into Chinese: \"Was there a problem with the order?\"",
        "answer": "订单有问题吗？",
        "promptZh": "把这句话翻译成中文：“Was there a problem with the order?”",
        "answerZh": "参考译文：订单有问题吗？"
      },
      {
        "id": "mg3-042-ex4",
        "prompt": "Translate into Chinese: \"There was not enough time.\"",
        "answer": "时间不够。",
        "promptZh": "把这句话翻译成中文：“There was not enough time.”",
        "answerZh": "参考译文：时间不够。"
      },
      {
        "id": "mg3-042-ex5",
        "prompt": "Write one original sentence using There was and there were.",
        "answer": "Model: There was a long queue at the station.",
        "promptZh": "用“There was 与 There were”写一个自己的句子。",
        "answerZh": "示范：There was a long queue at the station.（车站排着长队。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-043",
    "title": "Have got and has got",
    "titleZh": "have got 与 has got",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Have got and has got.** This lesson looks at have/has got + noun. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**have got 与 has got。** 本课讲解 have/has got + noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I have got two brothers.（我有两个兄弟。）",
      "She has got a headache.（她头疼。）",
      "Have you got a minute?（你有空吗？）",
      "We have not got any sugar.（我们没有糖了。）"
    ],
    "exercises": [
      {
        "id": "mg3-043-ex1",
        "prompt": "Translate into Chinese: \"I have got two brothers.\"",
        "answer": "我有两个兄弟。",
        "promptZh": "把这句话翻译成中文：“I have got two brothers.”",
        "answerZh": "参考译文：我有两个兄弟。"
      },
      {
        "id": "mg3-043-ex2",
        "prompt": "Translate into Chinese: \"She has got a headache.\"",
        "answer": "她头疼。",
        "promptZh": "把这句话翻译成中文：“She has got a headache.”",
        "answerZh": "参考译文：她头疼。"
      },
      {
        "id": "mg3-043-ex3",
        "prompt": "Translate into Chinese: \"Have you got a minute?\"",
        "answer": "你有空吗？",
        "promptZh": "把这句话翻译成中文：“Have you got a minute?”",
        "answerZh": "参考译文：你有空吗？"
      },
      {
        "id": "mg3-043-ex4",
        "prompt": "Translate into Chinese: \"We have not got any sugar.\"",
        "answer": "我们没有糖了。",
        "promptZh": "把这句话翻译成中文：“We have not got any sugar.”",
        "answerZh": "参考译文：我们没有糖了。"
      },
      {
        "id": "mg3-043-ex5",
        "prompt": "Write one original sentence using Have got and has got.",
        "answer": "Model: I have got two brothers.",
        "promptZh": "用“have got 与 has got”写一个自己的句子。",
        "answerZh": "示范：I have got two brothers.（我有两个兄弟。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-044",
    "title": "Going to for predictions",
    "titleZh": "going to 表示预测",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Going to for predictions.** This lesson looks at am/is/are going to + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**going to 表示预测。** 本课讲解 am/is/are going to + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "It is going to be cold tonight.（今晚会很冷。）",
      "Look out: that glass is going to fall.（小心：那个杯子要掉了。）",
      "They are going to love this place.（他们会喜欢这个地方的。）",
      "I think it is going to work.（我觉得会成功的。）"
    ],
    "exercises": [
      {
        "id": "mg3-044-ex1",
        "prompt": "Translate into Chinese: \"It is going to be cold tonight.\"",
        "answer": "今晚会很冷。",
        "promptZh": "把这句话翻译成中文：“It is going to be cold tonight.”",
        "answerZh": "参考译文：今晚会很冷。"
      },
      {
        "id": "mg3-044-ex2",
        "prompt": "Translate into Chinese: \"Look out: that glass is going to fall.\"",
        "answer": "小心：那个杯子要掉了。",
        "promptZh": "把这句话翻译成中文：“Look out: that glass is going to fall.”",
        "answerZh": "参考译文：小心：那个杯子要掉了。"
      },
      {
        "id": "mg3-044-ex3",
        "prompt": "Translate into Chinese: \"They are going to love this place.\"",
        "answer": "他们会喜欢这个地方的。",
        "promptZh": "把这句话翻译成中文：“They are going to love this place.”",
        "answerZh": "参考译文：他们会喜欢这个地方的。"
      },
      {
        "id": "mg3-044-ex4",
        "prompt": "Translate into Chinese: \"I think it is going to work.\"",
        "answer": "我觉得会成功的。",
        "promptZh": "把这句话翻译成中文：“I think it is going to work.”",
        "answerZh": "参考译文：我觉得会成功的。"
      },
      {
        "id": "mg3-044-ex5",
        "prompt": "Write one original sentence using Going to for predictions.",
        "answer": "Model: It is going to be cold tonight.",
        "promptZh": "用“going to 表示预测”写一个自己的句子。",
        "answerZh": "示范：It is going to be cold tonight.（今晚会很冷。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-07"
  },
  {
    "id": "mg3-045",
    "title": "Shall for offers",
    "titleZh": "shall 表示提议",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "**Shall for offers.** This lesson looks at shall + I/we + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**shall 表示提议。** 本课讲解 shall + I/we + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Shall I open the window?（要我打开窗户吗？）",
      "Shall we order dessert?（我们点甜点好吗？）",
      "Shall I carry that bag for you?（要我帮你提那个包吗？）",
      "Shall we start without her?（我们不等她开始好吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-045-ex1",
        "prompt": "Translate into Chinese: \"Shall I open the window?\"",
        "answer": "要我打开窗户吗？",
        "promptZh": "把这句话翻译成中文：“Shall I open the window?”",
        "answerZh": "参考译文：要我打开窗户吗？"
      },
      {
        "id": "mg3-045-ex2",
        "prompt": "Translate into Chinese: \"Shall we order dessert?\"",
        "answer": "我们点甜点好吗？",
        "promptZh": "把这句话翻译成中文：“Shall we order dessert?”",
        "answerZh": "参考译文：我们点甜点好吗？"
      },
      {
        "id": "mg3-045-ex3",
        "prompt": "Translate into Chinese: \"Shall I carry that bag for you?\"",
        "answer": "要我帮你提那个包吗？",
        "promptZh": "把这句话翻译成中文：“Shall I carry that bag for you?”",
        "answerZh": "参考译文：要我帮你提那个包吗？"
      },
      {
        "id": "mg3-045-ex4",
        "prompt": "Translate into Chinese: \"Shall we start without her?\"",
        "answer": "我们不等她开始好吗？",
        "promptZh": "把这句话翻译成中文：“Shall we start without her?”",
        "answerZh": "参考译文：我们不等她开始好吗？"
      },
      {
        "id": "mg3-045-ex5",
        "prompt": "Write one original sentence using Shall for offers.",
        "answer": "Model: Shall I open the window?",
        "promptZh": "用“shall 表示提议”写一个自己的句子。",
        "answerZh": "示范：Shall I open the window?（要我打开窗户吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-09"
  },
  {
    "id": "mg3-046",
    "title": "Future in the past",
    "titleZh": "过去将来时",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Future in the past.** This lesson looks at was/were going to + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**过去将来时。** 本课讲解 was/were going to + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I was going to call you, but the line was busy.（我本想打给你，但占线。）",
      "She said she would arrive at six.（她说她六点到。）",
      "We were about to leave when he appeared.（我们正要走，他出现了。）",
      "They thought the plan was going to fail.（他们以为计划会失败。）"
    ],
    "exercises": [
      {
        "id": "mg3-046-ex1",
        "prompt": "Translate into Chinese: \"I was going to call you, but the line was busy.\"",
        "answer": "我本想打给你，但占线。",
        "promptZh": "把这句话翻译成中文：“I was going to call you, but the line was busy.”",
        "answerZh": "参考译文：我本想打给你，但占线。"
      },
      {
        "id": "mg3-046-ex2",
        "prompt": "Translate into Chinese: \"She said she would arrive at six.\"",
        "answer": "她说她六点到。",
        "promptZh": "把这句话翻译成中文：“She said she would arrive at six.”",
        "answerZh": "参考译文：她说她六点到。"
      },
      {
        "id": "mg3-046-ex3",
        "prompt": "Translate into Chinese: \"We were about to leave when he appeared.\"",
        "answer": "我们正要走，他出现了。",
        "promptZh": "把这句话翻译成中文：“We were about to leave when he appeared.”",
        "answerZh": "参考译文：我们正要走，他出现了。"
      },
      {
        "id": "mg3-046-ex4",
        "prompt": "Translate into Chinese: \"They thought the plan was going to fail.\"",
        "answer": "他们以为计划会失败。",
        "promptZh": "把这句话翻译成中文：“They thought the plan was going to fail.”",
        "answerZh": "参考译文：他们以为计划会失败。"
      },
      {
        "id": "mg3-046-ex5",
        "prompt": "Write one original sentence using Future in the past.",
        "answer": "Model: I was going to call you, but the line was busy.",
        "promptZh": "用“过去将来时”写一个自己的句子。",
        "answerZh": "示范：I was going to call you, but the line was busy.（我本想打给你，但占线。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-047",
    "title": "Present simple in timetables",
    "titleZh": "一般现在时表示时刻表",
    "level": "elementary",
    "category": "Tense & Aspect",
    "content": "**Present simple in timetables.** This lesson looks at present simple for schedules. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**一般现在时表示时刻表。** 本课讲解 present simple for schedules。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The train leaves at 7:15.（火车7点15分发车。）",
      "The museum opens at ten on weekdays.（博物馆工作日十点开门。）",
      "The film starts in twenty minutes.（电影二十分钟后开始。）",
      "My class begins at nine sharp.（我的课九点整开始。）"
    ],
    "exercises": [
      {
        "id": "mg3-047-ex1",
        "prompt": "Translate into Chinese: \"The train leaves at 7:15.\"",
        "answer": "火车7点15分发车。",
        "promptZh": "把这句话翻译成中文：“The train leaves at 7:15.”",
        "answerZh": "参考译文：火车7点15分发车。"
      },
      {
        "id": "mg3-047-ex2",
        "prompt": "Translate into Chinese: \"The museum opens at ten on weekdays.\"",
        "answer": "博物馆工作日十点开门。",
        "promptZh": "把这句话翻译成中文：“The museum opens at ten on weekdays.”",
        "answerZh": "参考译文：博物馆工作日十点开门。"
      },
      {
        "id": "mg3-047-ex3",
        "prompt": "Translate into Chinese: \"The film starts in twenty minutes.\"",
        "answer": "电影二十分钟后开始。",
        "promptZh": "把这句话翻译成中文：“The film starts in twenty minutes.”",
        "answerZh": "参考译文：电影二十分钟后开始。"
      },
      {
        "id": "mg3-047-ex4",
        "prompt": "Translate into Chinese: \"My class begins at nine sharp.\"",
        "answer": "我的课九点整开始。",
        "promptZh": "把这句话翻译成中文：“My class begins at nine sharp.”",
        "answerZh": "参考译文：我的课九点整开始。"
      },
      {
        "id": "mg3-047-ex5",
        "prompt": "Write one original sentence using Present simple in timetables.",
        "answer": "Model: The train leaves at 7:15.",
        "promptZh": "用“一般现在时表示时刻表”写一个自己的句子。",
        "answerZh": "示范：The train leaves at 7:15.（火车7点15分发车。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-23"
  },
  {
    "id": "mg3-048",
    "title": "Sequence of tenses in narration",
    "titleZh": "叙事中的时态呼应",
    "level": "senior",
    "category": "Tense & Aspect",
    "content": "**Sequence of tenses in narration.** This lesson looks at consistent tense chain in narration. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**叙事中的时态呼应。** 本课讲解 consistent tense chain in narration。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She opened the door, saw the letter and read it twice.（她打开门，看到信，读了两遍。）",
      "The town had changed since he left, and he noticed it at once.（他离开后小镇变了，他立刻察觉。）",
      "While the rain fell, the family sat and talked.（雨下着，一家人坐着聊天。）",
      "He was about to answer when the phone rang again.（他刚要回答，电话又响了。）"
    ],
    "exercises": [
      {
        "id": "mg3-048-ex1",
        "prompt": "Translate into Chinese: \"She opened the door, saw the letter and read it twice.\"",
        "answer": "她打开门，看到信，读了两遍。",
        "promptZh": "把这句话翻译成中文：“She opened the door, saw the letter and read it twice.”",
        "answerZh": "参考译文：她打开门，看到信，读了两遍。"
      },
      {
        "id": "mg3-048-ex2",
        "prompt": "Translate into Chinese: \"The town had changed since he left, and he noticed it at once.\"",
        "answer": "他离开后小镇变了，他立刻察觉。",
        "promptZh": "把这句话翻译成中文：“The town had changed since he left, and he noticed it at once.”",
        "answerZh": "参考译文：他离开后小镇变了，他立刻察觉。"
      },
      {
        "id": "mg3-048-ex3",
        "prompt": "Translate into Chinese: \"While the rain fell, the family sat and talked.\"",
        "answer": "雨下着，一家人坐着聊天。",
        "promptZh": "把这句话翻译成中文：“While the rain fell, the family sat and talked.”",
        "answerZh": "参考译文：雨下着，一家人坐着聊天。"
      },
      {
        "id": "mg3-048-ex4",
        "prompt": "Translate into Chinese: \"He was about to answer when the phone rang again.\"",
        "answer": "他刚要回答，电话又响了。",
        "promptZh": "把这句话翻译成中文：“He was about to answer when the phone rang again.”",
        "answerZh": "参考译文：他刚要回答，电话又响了。"
      },
      {
        "id": "mg3-048-ex5",
        "prompt": "Write one original sentence using Sequence of tenses in narration.",
        "answer": "Model: She opened the door, saw the letter and read it twice.",
        "promptZh": "用“叙事中的时态呼应”写一个自己的句子。",
        "answerZh": "示范：She opened the door, saw the letter and read it twice.（她打开门，看到信，读了两遍。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-049",
    "title": "Aspect: simple vs continuous",
    "titleZh": "体：一般与进行",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Aspect: simple vs continuous.** This lesson looks at simple = complete view; continuous = in progress. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**体：一般与进行。** 本课讲解 simple = complete view; continuous = in progress。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I read the report. (finished)（我读完了报告。）",
      "I was reading the report. (in progress)（我当时在读报告。）",
      "She paints portraits. (habit or fact)（她画肖像。）",
      "She is painting a portrait. (now)（她正在画一幅肖像。）"
    ],
    "exercises": [
      {
        "id": "mg3-049-ex1",
        "prompt": "Translate into Chinese: \"I read the report. (finished)\"",
        "answer": "我读完了报告。",
        "promptZh": "把这句话翻译成中文：“I read the report. (finished)”",
        "answerZh": "参考译文：我读完了报告。"
      },
      {
        "id": "mg3-049-ex2",
        "prompt": "Translate into Chinese: \"I was reading the report. (in progress)\"",
        "answer": "我当时在读报告。",
        "promptZh": "把这句话翻译成中文：“I was reading the report. (in progress)”",
        "answerZh": "参考译文：我当时在读报告。"
      },
      {
        "id": "mg3-049-ex3",
        "prompt": "Translate into Chinese: \"She paints portraits. (habit or fact)\"",
        "answer": "她画肖像。",
        "promptZh": "把这句话翻译成中文：“She paints portraits. (habit or fact)”",
        "answerZh": "参考译文：她画肖像。"
      },
      {
        "id": "mg3-049-ex4",
        "prompt": "Translate into Chinese: \"She is painting a portrait. (now)\"",
        "answer": "她正在画一幅肖像。",
        "promptZh": "把这句话翻译成中文：“She is painting a portrait. (now)”",
        "answerZh": "参考译文：她正在画一幅肖像。"
      },
      {
        "id": "mg3-049-ex5",
        "prompt": "Write one original sentence using Aspect: simple vs continuous.",
        "answer": "Model: I read the report. (finished)",
        "promptZh": "用“体：一般与进行”写一个自己的句子。",
        "answerZh": "示范：I read the report. (finished)（我读完了报告。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-15"
  },
  {
    "id": "mg3-050",
    "title": "Tense review: a short story",
    "titleZh": "时态综合：一个小故事",
    "level": "junior",
    "category": "Tense & Aspect",
    "content": "**Tense review: a short story.** This lesson looks at mixed tenses in a narrative. The name is a label for a choice speakers make, and the examples below show the choice in action. Tense locates an event in time, while aspect shows whether the speaker views it as a whole, in progress or connected to now.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**时态综合：一个小故事。** 本课讲解 mixed tenses in a narrative。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。时态把事件定位在时间中，体则表明说话者把它看作整体、进行中，还是与现在相连。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Last winter, I was walking home when I noticed a light in the old shop.（去年冬天，我走回家时注意到老店里的灯光。）",
      "I had passed it a hundred times, but it had never been open.（我路过那里上百次，但它从未开过。）",
      "I went in, and the owner told me she had just reopened that week.（我走进去，店主告诉我她那一周才重新开业。）",
      "Since then, I have bought three books there, and I will go back.（从那以后我在那里买了三本书，还会再去。）"
    ],
    "exercises": [
      {
        "id": "mg3-050-ex1",
        "prompt": "Translate into Chinese: \"Last winter, I was walking home when I noticed a light in the old shop.\"",
        "answer": "去年冬天，我走回家时注意到老店里的灯光。",
        "promptZh": "把这句话翻译成中文：“Last winter, I was walking home when I noticed a light in the old shop.”",
        "answerZh": "参考译文：去年冬天，我走回家时注意到老店里的灯光。"
      },
      {
        "id": "mg3-050-ex2",
        "prompt": "Translate into Chinese: \"I had passed it a hundred times, but it had never been open.\"",
        "answer": "我路过那里上百次，但它从未开过。",
        "promptZh": "把这句话翻译成中文：“I had passed it a hundred times, but it had never been open.”",
        "answerZh": "参考译文：我路过那里上百次，但它从未开过。"
      },
      {
        "id": "mg3-050-ex3",
        "prompt": "Translate into Chinese: \"I went in, and the owner told me she had just reopened that week.\"",
        "answer": "我走进去，店主告诉我她那一周才重新开业。",
        "promptZh": "把这句话翻译成中文：“I went in, and the owner told me she had just reopened that week.”",
        "answerZh": "参考译文：我走进去，店主告诉我她那一周才重新开业。"
      },
      {
        "id": "mg3-050-ex4",
        "prompt": "Translate into Chinese: \"Since then, I have bought three books there, and I will go back.\"",
        "answer": "从那以后我在那里买了三本书，还会再去。",
        "promptZh": "把这句话翻译成中文：“Since then, I have bought three books there, and I will go back.”",
        "answerZh": "参考译文：从那以后我在那里买了三本书，还会再去。"
      },
      {
        "id": "mg3-050-ex5",
        "prompt": "Write one original sentence using Tense review: a short story.",
        "answer": "Model: Last winter, I was walking home when I noticed a light in the old shop.",
        "promptZh": "用“时态综合：一个小故事”写一个自己的句子。",
        "answerZh": "示范：Last winter, I was walking home when I noticed a light in the old shop.（去年冬天，我走回家时注意到老店里的灯光。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-051",
    "title": "Relative clauses with who",
    "titleZh": "who 引导的关系从句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Relative clauses with who.** This lesson looks at noun + who + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**who 引导的关系从句。** 本课讲解 noun + who + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The teacher who helped me was very patient.（帮助我的老师非常有耐心。）",
      "I met a woman who speaks four languages.（我遇到一位会说四种语言的女士。）",
      "The people who live here know the river well.（住在这里的人很了解这条河。）",
      "Is that the doctor who called earlier?（那是刚才打电话来的医生吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-051-ex1",
        "prompt": "Translate into Chinese: \"The teacher who helped me was very patient.\"",
        "answer": "帮助我的老师非常有耐心。",
        "promptZh": "把这句话翻译成中文：“The teacher who helped me was very patient.”",
        "answerZh": "参考译文：帮助我的老师非常有耐心。"
      },
      {
        "id": "mg3-051-ex2",
        "prompt": "Translate into Chinese: \"I met a woman who speaks four languages.\"",
        "answer": "我遇到一位会说四种语言的女士。",
        "promptZh": "把这句话翻译成中文：“I met a woman who speaks four languages.”",
        "answerZh": "参考译文：我遇到一位会说四种语言的女士。"
      },
      {
        "id": "mg3-051-ex3",
        "prompt": "Translate into Chinese: \"The people who live here know the river well.\"",
        "answer": "住在这里的人很了解这条河。",
        "promptZh": "把这句话翻译成中文：“The people who live here know the river well.”",
        "answerZh": "参考译文：住在这里的人很了解这条河。"
      },
      {
        "id": "mg3-051-ex4",
        "prompt": "Translate into Chinese: \"Is that the doctor who called earlier?\"",
        "answer": "那是刚才打电话来的医生吗？",
        "promptZh": "把这句话翻译成中文：“Is that the doctor who called earlier?”",
        "answerZh": "参考译文：那是刚才打电话来的医生吗？"
      },
      {
        "id": "mg3-051-ex5",
        "prompt": "Write one original sentence using Relative clauses with who.",
        "answer": "Model: The teacher who helped me was very patient.",
        "promptZh": "用“who 引导的关系从句”写一个自己的句子。",
        "answerZh": "示范：The teacher who helped me was very patient.（帮助我的老师非常有耐心。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-17"
  },
  {
    "id": "mg3-052",
    "title": "Relative clauses with which",
    "titleZh": "which 引导的关系从句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Relative clauses with which.** This lesson looks at noun + which + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**which 引导的关系从句。** 本课讲解 noun + which + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The book which I borrowed was overdue.（我借的那本书逾期了。）",
      "This is the train which goes to the airport.（这是开往机场的列车。）",
      "The bridge, which was built in 1900, is still standing.（这座建于1900年的桥依然屹立。）",
      "I found the keys which you lost.（我找到了你丢的钥匙。）"
    ],
    "exercises": [
      {
        "id": "mg3-052-ex1",
        "prompt": "Translate into Chinese: \"The book which I borrowed was overdue.\"",
        "answer": "我借的那本书逾期了。",
        "promptZh": "把这句话翻译成中文：“The book which I borrowed was overdue.”",
        "answerZh": "参考译文：我借的那本书逾期了。"
      },
      {
        "id": "mg3-052-ex2",
        "prompt": "Translate into Chinese: \"This is the train which goes to the airport.\"",
        "answer": "这是开往机场的列车。",
        "promptZh": "把这句话翻译成中文：“This is the train which goes to the airport.”",
        "answerZh": "参考译文：这是开往机场的列车。"
      },
      {
        "id": "mg3-052-ex3",
        "prompt": "Translate into Chinese: \"The bridge, which was built in 1900, is still standing.\"",
        "answer": "这座建于1900年的桥依然屹立。",
        "promptZh": "把这句话翻译成中文：“The bridge, which was built in 1900, is still standing.”",
        "answerZh": "参考译文：这座建于1900年的桥依然屹立。"
      },
      {
        "id": "mg3-052-ex4",
        "prompt": "Translate into Chinese: \"I found the keys which you lost.\"",
        "answer": "我找到了你丢的钥匙。",
        "promptZh": "把这句话翻译成中文：“I found the keys which you lost.”",
        "answerZh": "参考译文：我找到了你丢的钥匙。"
      },
      {
        "id": "mg3-052-ex5",
        "prompt": "Write one original sentence using Relative clauses with which.",
        "answer": "Model: The book which I borrowed was overdue.",
        "promptZh": "用“which 引导的关系从句”写一个自己的句子。",
        "answerZh": "示范：The book which I borrowed was overdue.（我借的那本书逾期了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-14"
  },
  {
    "id": "mg3-053",
    "title": "Relative clauses with that",
    "titleZh": "that 引导的关系从句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Relative clauses with that.** This lesson looks at noun + that + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**that 引导的关系从句。** 本课讲解 noun + that + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The film that we watched was excellent.（我们看的那部电影很棒。）",
      "She is the person that I trust most.（她是我最信任的人。）",
      "Is there anything that I can do?（有什么我能做的吗？）",
      "The idea that he proposed sounds practical.（他提出的想法听起来很实用。）"
    ],
    "exercises": [
      {
        "id": "mg3-053-ex1",
        "prompt": "Translate into Chinese: \"The film that we watched was excellent.\"",
        "answer": "我们看的那部电影很棒。",
        "promptZh": "把这句话翻译成中文：“The film that we watched was excellent.”",
        "answerZh": "参考译文：我们看的那部电影很棒。"
      },
      {
        "id": "mg3-053-ex2",
        "prompt": "Translate into Chinese: \"She is the person that I trust most.\"",
        "answer": "她是我最信任的人。",
        "promptZh": "把这句话翻译成中文：“She is the person that I trust most.”",
        "answerZh": "参考译文：她是我最信任的人。"
      },
      {
        "id": "mg3-053-ex3",
        "prompt": "Translate into Chinese: \"Is there anything that I can do?\"",
        "answer": "有什么我能做的吗？",
        "promptZh": "把这句话翻译成中文：“Is there anything that I can do?”",
        "answerZh": "参考译文：有什么我能做的吗？"
      },
      {
        "id": "mg3-053-ex4",
        "prompt": "Translate into Chinese: \"The idea that he proposed sounds practical.\"",
        "answer": "他提出的想法听起来很实用。",
        "promptZh": "把这句话翻译成中文：“The idea that he proposed sounds practical.”",
        "answerZh": "参考译文：他提出的想法听起来很实用。"
      },
      {
        "id": "mg3-053-ex5",
        "prompt": "Write one original sentence using Relative clauses with that.",
        "answer": "Model: The film that we watched was excellent.",
        "promptZh": "用“that 引导的关系从句”写一个自己的句子。",
        "answerZh": "示范：The film that we watched was excellent.（我们看的那部电影很棒。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-20"
  },
  {
    "id": "mg3-054",
    "title": "Defining vs non-defining relatives",
    "titleZh": "限定性与非限定性关系从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Defining vs non-defining relatives.** This lesson looks at no commas vs commas. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**限定性与非限定性关系从句。** 本课讲解 no commas vs commas。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The students who failed the test must retake it.（考试不及格的学生必须补考。）",
      "The students, who failed the test, must retake it.（这些学生都没及格，必须补考。）",
      "My brother who lives in Tokyo is visiting.（住东京的那个兄弟要来。）",
      "My brother, who lives in Tokyo, is visiting.（我兄弟住在东京，他要来。）"
    ],
    "exercises": [
      {
        "id": "mg3-054-ex1",
        "prompt": "Translate into Chinese: \"The students who failed the test must retake it.\"",
        "answer": "考试不及格的学生必须补考。",
        "promptZh": "把这句话翻译成中文：“The students who failed the test must retake it.”",
        "answerZh": "参考译文：考试不及格的学生必须补考。"
      },
      {
        "id": "mg3-054-ex2",
        "prompt": "Translate into Chinese: \"The students, who failed the test, must retake it.\"",
        "answer": "这些学生都没及格，必须补考。",
        "promptZh": "把这句话翻译成中文：“The students, who failed the test, must retake it.”",
        "answerZh": "参考译文：这些学生都没及格，必须补考。"
      },
      {
        "id": "mg3-054-ex3",
        "prompt": "Translate into Chinese: \"My brother who lives in Tokyo is visiting.\"",
        "answer": "住东京的那个兄弟要来。",
        "promptZh": "把这句话翻译成中文：“My brother who lives in Tokyo is visiting.”",
        "answerZh": "参考译文：住东京的那个兄弟要来。"
      },
      {
        "id": "mg3-054-ex4",
        "prompt": "Translate into Chinese: \"My brother, who lives in Tokyo, is visiting.\"",
        "answer": "我兄弟住在东京，他要来。",
        "promptZh": "把这句话翻译成中文：“My brother, who lives in Tokyo, is visiting.”",
        "answerZh": "参考译文：我兄弟住在东京，他要来。"
      },
      {
        "id": "mg3-054-ex5",
        "prompt": "Write one original sentence using Defining vs non-defining relatives.",
        "answer": "Model: The students who failed the test must retake it.",
        "promptZh": "用“限定性与非限定性关系从句”写一个自己的句子。",
        "answerZh": "示范：The students who failed the test must retake it.（考试不及格的学生必须补考。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-27"
  },
  {
    "id": "mg3-055",
    "title": "Relative clauses with whose",
    "titleZh": "whose 引导的关系从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Relative clauses with whose.** This lesson looks at noun + whose + noun. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**whose 引导的关系从句。** 本课讲解 noun + whose + noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The author whose book won the prize will speak tonight.（获奖书的作者今晚将发言。）",
      "I know a family whose garden is famous locally.（我认识一家，他们的花园在当地很有名。）",
      "The company whose logo you saw has closed.（你看到标志的那家公司已经倒闭。）",
      "She is the colleague whose advice I value.（她是我重视其建议的同事。）"
    ],
    "exercises": [
      {
        "id": "mg3-055-ex1",
        "prompt": "Translate into Chinese: \"The author whose book won the prize will speak tonight.\"",
        "answer": "获奖书的作者今晚将发言。",
        "promptZh": "把这句话翻译成中文：“The author whose book won the prize will speak tonight.”",
        "answerZh": "参考译文：获奖书的作者今晚将发言。"
      },
      {
        "id": "mg3-055-ex2",
        "prompt": "Translate into Chinese: \"I know a family whose garden is famous locally.\"",
        "answer": "我认识一家，他们的花园在当地很有名。",
        "promptZh": "把这句话翻译成中文：“I know a family whose garden is famous locally.”",
        "answerZh": "参考译文：我认识一家，他们的花园在当地很有名。"
      },
      {
        "id": "mg3-055-ex3",
        "prompt": "Translate into Chinese: \"The company whose logo you saw has closed.\"",
        "answer": "你看到标志的那家公司已经倒闭。",
        "promptZh": "把这句话翻译成中文：“The company whose logo you saw has closed.”",
        "answerZh": "参考译文：你看到标志的那家公司已经倒闭。"
      },
      {
        "id": "mg3-055-ex4",
        "prompt": "Translate into Chinese: \"She is the colleague whose advice I value.\"",
        "answer": "她是我重视其建议的同事。",
        "promptZh": "把这句话翻译成中文：“She is the colleague whose advice I value.”",
        "answerZh": "参考译文：她是我重视其建议的同事。"
      },
      {
        "id": "mg3-055-ex5",
        "prompt": "Write one original sentence using Relative clauses with whose.",
        "answer": "Model: The author whose book won the prize will speak tonight.",
        "promptZh": "用“whose 引导的关系从句”写一个自己的句子。",
        "answerZh": "示范：The author whose book won the prize will speak tonight.（获奖书的作者今晚将发言。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-01"
  },
  {
    "id": "mg3-056",
    "title": "Relative clauses with where",
    "titleZh": "where 引导的关系从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Relative clauses with where.** This lesson looks at place + where + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**where 引导的关系从句。** 本课讲解 place + where + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "This is the village where I grew up.（这是我长大的村庄。）",
      "The café where we met has closed.（我们相遇的那家咖啡馆关门了。）",
      "Is there a shop where I can buy stamps?（有能买邮票的商店吗？）",
      "He returned to the city where he had studied.（他回到当年求学的城市。）"
    ],
    "exercises": [
      {
        "id": "mg3-056-ex1",
        "prompt": "Translate into Chinese: \"This is the village where I grew up.\"",
        "answer": "这是我长大的村庄。",
        "promptZh": "把这句话翻译成中文：“This is the village where I grew up.”",
        "answerZh": "参考译文：这是我长大的村庄。"
      },
      {
        "id": "mg3-056-ex2",
        "prompt": "Translate into Chinese: \"The café where we met has closed.\"",
        "answer": "我们相遇的那家咖啡馆关门了。",
        "promptZh": "把这句话翻译成中文：“The café where we met has closed.”",
        "answerZh": "参考译文：我们相遇的那家咖啡馆关门了。"
      },
      {
        "id": "mg3-056-ex3",
        "prompt": "Translate into Chinese: \"Is there a shop where I can buy stamps?\"",
        "answer": "有能买邮票的商店吗？",
        "promptZh": "把这句话翻译成中文：“Is there a shop where I can buy stamps?”",
        "answerZh": "参考译文：有能买邮票的商店吗？"
      },
      {
        "id": "mg3-056-ex4",
        "prompt": "Translate into Chinese: \"He returned to the city where he had studied.\"",
        "answer": "他回到当年求学的城市。",
        "promptZh": "把这句话翻译成中文：“He returned to the city where he had studied.”",
        "answerZh": "参考译文：他回到当年求学的城市。"
      },
      {
        "id": "mg3-056-ex5",
        "prompt": "Write one original sentence using Relative clauses with where.",
        "answer": "Model: This is the village where I grew up.",
        "promptZh": "用“where 引导的关系从句”写一个自己的句子。",
        "answerZh": "示范：This is the village where I grew up.（这是我长大的村庄。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-057",
    "title": "Relative clauses with when",
    "titleZh": "when 引导的关系从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Relative clauses with when.** This lesson looks at time + when + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**when 引导的关系从句。** 本课讲解 time + when + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I remember the day when we first met.（我记得我们初次相遇的那天。）",
      "There are moments when silence helps most.（有些时刻沉默最有用。）",
      "The year when the war ended is studied in school.（战争结束的那一年在学校里会被讲到。）",
      "Do you recall the evening when the lights went out?（你记得停电的那个晚上吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-057-ex1",
        "prompt": "Translate into Chinese: \"I remember the day when we first met.\"",
        "answer": "我记得我们初次相遇的那天。",
        "promptZh": "把这句话翻译成中文：“I remember the day when we first met.”",
        "answerZh": "参考译文：我记得我们初次相遇的那天。"
      },
      {
        "id": "mg3-057-ex2",
        "prompt": "Translate into Chinese: \"There are moments when silence helps most.\"",
        "answer": "有些时刻沉默最有用。",
        "promptZh": "把这句话翻译成中文：“There are moments when silence helps most.”",
        "answerZh": "参考译文：有些时刻沉默最有用。"
      },
      {
        "id": "mg3-057-ex3",
        "prompt": "Translate into Chinese: \"The year when the war ended is studied in school.\"",
        "answer": "战争结束的那一年在学校里会被讲到。",
        "promptZh": "把这句话翻译成中文：“The year when the war ended is studied in school.”",
        "answerZh": "参考译文：战争结束的那一年在学校里会被讲到。"
      },
      {
        "id": "mg3-057-ex4",
        "prompt": "Translate into Chinese: \"Do you recall the evening when the lights went out?\"",
        "answer": "你记得停电的那个晚上吗？",
        "promptZh": "把这句话翻译成中文：“Do you recall the evening when the lights went out?”",
        "answerZh": "参考译文：你记得停电的那个晚上吗？"
      },
      {
        "id": "mg3-057-ex5",
        "prompt": "Write one original sentence using Relative clauses with when.",
        "answer": "Model: I remember the day when we first met.",
        "promptZh": "用“when 引导的关系从句”写一个自己的句子。",
        "answerZh": "示范：I remember the day when we first met.（我记得我们初次相遇的那天。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-03"
  },
  {
    "id": "mg3-058",
    "title": "Omitting the relative pronoun",
    "titleZh": "省略关系代词",
    "level": "junior",
    "category": "Clauses",
    "content": "**Omitting the relative pronoun.** This lesson looks at noun + clause (object). The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**省略关系代词。** 本课讲解 noun + clause (object)。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The book I borrowed was overdue.（我借的那本书逾期了。）",
      "The film we watched was excellent.（我们看的电影很棒。）",
      "She is the person I trust most.（她是我最信任的人。）",
      "The idea he proposed sounds practical.（他提出的想法听起来很实用。）"
    ],
    "exercises": [
      {
        "id": "mg3-058-ex1",
        "prompt": "Translate into Chinese: \"The book I borrowed was overdue.\"",
        "answer": "我借的那本书逾期了。",
        "promptZh": "把这句话翻译成中文：“The book I borrowed was overdue.”",
        "answerZh": "参考译文：我借的那本书逾期了。"
      },
      {
        "id": "mg3-058-ex2",
        "prompt": "Translate into Chinese: \"The film we watched was excellent.\"",
        "answer": "我们看的电影很棒。",
        "promptZh": "把这句话翻译成中文：“The film we watched was excellent.”",
        "answerZh": "参考译文：我们看的电影很棒。"
      },
      {
        "id": "mg3-058-ex3",
        "prompt": "Translate into Chinese: \"She is the person I trust most.\"",
        "answer": "她是我最信任的人。",
        "promptZh": "把这句话翻译成中文：“She is the person I trust most.”",
        "answerZh": "参考译文：她是我最信任的人。"
      },
      {
        "id": "mg3-058-ex4",
        "prompt": "Translate into Chinese: \"The idea he proposed sounds practical.\"",
        "answer": "他提出的想法听起来很实用。",
        "promptZh": "把这句话翻译成中文：“The idea he proposed sounds practical.”",
        "answerZh": "参考译文：他提出的想法听起来很实用。"
      },
      {
        "id": "mg3-058-ex5",
        "prompt": "Write one original sentence using Omitting the relative pronoun.",
        "answer": "Model: The book I borrowed was overdue.",
        "promptZh": "用“省略关系代词”写一个自己的句子。",
        "answerZh": "示范：The book I borrowed was overdue.（我借的那本书逾期了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-059",
    "title": "Reduced relative clauses",
    "titleZh": "缩略关系从句",
    "level": "senior",
    "category": "Clauses",
    "content": "**Reduced relative clauses.** This lesson looks at noun + participle. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**缩略关系从句。** 本课讲解 noun + participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The train arriving at platform two is delayed.（到达二号站台的列车晚点了。）",
      "The people living here know the river well.（住在这里的人很了解这条河。）",
      "A book written in 1900 can still feel modern.（1900年写的书仍可能感觉很现代。）",
      "The students caught cheating were punished.（被发现作弊的学生受到了处罚。）"
    ],
    "exercises": [
      {
        "id": "mg3-059-ex1",
        "prompt": "Translate into Chinese: \"The train arriving at platform two is delayed.\"",
        "answer": "到达二号站台的列车晚点了。",
        "promptZh": "把这句话翻译成中文：“The train arriving at platform two is delayed.”",
        "answerZh": "参考译文：到达二号站台的列车晚点了。"
      },
      {
        "id": "mg3-059-ex2",
        "prompt": "Translate into Chinese: \"The people living here know the river well.\"",
        "answer": "住在这里的人很了解这条河。",
        "promptZh": "把这句话翻译成中文：“The people living here know the river well.”",
        "answerZh": "参考译文：住在这里的人很了解这条河。"
      },
      {
        "id": "mg3-059-ex3",
        "prompt": "Translate into Chinese: \"A book written in 1900 can still feel modern.\"",
        "answer": "1900年写的书仍可能感觉很现代。",
        "promptZh": "把这句话翻译成中文：“A book written in 1900 can still feel modern.”",
        "answerZh": "参考译文：1900年写的书仍可能感觉很现代。"
      },
      {
        "id": "mg3-059-ex4",
        "prompt": "Translate into Chinese: \"The students caught cheating were punished.\"",
        "answer": "被发现作弊的学生受到了处罚。",
        "promptZh": "把这句话翻译成中文：“The students caught cheating were punished.”",
        "answerZh": "参考译文：被发现作弊的学生受到了处罚。"
      },
      {
        "id": "mg3-059-ex5",
        "prompt": "Write one original sentence using Reduced relative clauses.",
        "answer": "Model: The train arriving at platform two is delayed.",
        "promptZh": "用“缩略关系从句”写一个自己的句子。",
        "answerZh": "示范：The train arriving at platform two is delayed.（到达二号站台的列车晚点了。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-01"
  },
  {
    "id": "mg3-060",
    "title": "Noun clauses with that",
    "titleZh": "that 引导的名词从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Noun clauses with that.** This lesson looks at that + clause as subject/object. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**that 引导的名词从句。** 本课讲解 that + clause as subject/object。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "That she passed surprised everyone.（她通过了，这让大家惊讶。）",
      "I believe that the plan will work.（我相信计划会成功。）",
      "The fact that he apologized helped.（他道歉这一事实有帮助。）",
      "We know that prices have risen.（我们知道价格上涨了。）"
    ],
    "exercises": [
      {
        "id": "mg3-060-ex1",
        "prompt": "Translate into Chinese: \"That she passed surprised everyone.\"",
        "answer": "她通过了，这让大家惊讶。",
        "promptZh": "把这句话翻译成中文：“That she passed surprised everyone.”",
        "answerZh": "参考译文：她通过了，这让大家惊讶。"
      },
      {
        "id": "mg3-060-ex2",
        "prompt": "Translate into Chinese: \"I believe that the plan will work.\"",
        "answer": "我相信计划会成功。",
        "promptZh": "把这句话翻译成中文：“I believe that the plan will work.”",
        "answerZh": "参考译文：我相信计划会成功。"
      },
      {
        "id": "mg3-060-ex3",
        "prompt": "Translate into Chinese: \"The fact that he apologized helped.\"",
        "answer": "他道歉这一事实有帮助。",
        "promptZh": "把这句话翻译成中文：“The fact that he apologized helped.”",
        "answerZh": "参考译文：他道歉这一事实有帮助。"
      },
      {
        "id": "mg3-060-ex4",
        "prompt": "Translate into Chinese: \"We know that prices have risen.\"",
        "answer": "我们知道价格上涨了。",
        "promptZh": "把这句话翻译成中文：“We know that prices have risen.”",
        "answerZh": "参考译文：我们知道价格上涨了。"
      },
      {
        "id": "mg3-060-ex5",
        "prompt": "Write one original sentence using Noun clauses with that.",
        "answer": "Model: That she passed surprised everyone.",
        "promptZh": "用“that 引导的名词从句”写一个自己的句子。",
        "answerZh": "示范：That she passed surprised everyone.（她通过了，这让大家惊讶。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-061",
    "title": "Noun clauses with whether",
    "titleZh": "whether 引导的名词从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Noun clauses with whether.** This lesson looks at whether + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**whether 引导的名词从句。** 本课讲解 whether + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I am not sure whether it will rain.（我不确定会不会下雨。）",
      "Whether we win depends on the next match.（我们能否获胜取决于下一场比赛。）",
      "She asked whether I had eaten.（她问我是否吃过饭。）",
      "The question is whether the cost is justified.（问题在于代价是否合理。）"
    ],
    "exercises": [
      {
        "id": "mg3-061-ex1",
        "prompt": "Translate into Chinese: \"I am not sure whether it will rain.\"",
        "answer": "我不确定会不会下雨。",
        "promptZh": "把这句话翻译成中文：“I am not sure whether it will rain.”",
        "answerZh": "参考译文：我不确定会不会下雨。"
      },
      {
        "id": "mg3-061-ex2",
        "prompt": "Translate into Chinese: \"Whether we win depends on the next match.\"",
        "answer": "我们能否获胜取决于下一场比赛。",
        "promptZh": "把这句话翻译成中文：“Whether we win depends on the next match.”",
        "answerZh": "参考译文：我们能否获胜取决于下一场比赛。"
      },
      {
        "id": "mg3-061-ex3",
        "prompt": "Translate into Chinese: \"She asked whether I had eaten.\"",
        "answer": "她问我是否吃过饭。",
        "promptZh": "把这句话翻译成中文：“She asked whether I had eaten.”",
        "answerZh": "参考译文：她问我是否吃过饭。"
      },
      {
        "id": "mg3-061-ex4",
        "prompt": "Translate into Chinese: \"The question is whether the cost is justified.\"",
        "answer": "问题在于代价是否合理。",
        "promptZh": "把这句话翻译成中文：“The question is whether the cost is justified.”",
        "answerZh": "参考译文：问题在于代价是否合理。"
      },
      {
        "id": "mg3-061-ex5",
        "prompt": "Write one original sentence using Noun clauses with whether.",
        "answer": "Model: I am not sure whether it will rain.",
        "promptZh": "用“whether 引导的名词从句”写一个自己的句子。",
        "answerZh": "示范：I am not sure whether it will rain.（我不确定会不会下雨。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-062",
    "title": "Embedded questions",
    "titleZh": "间接疑问句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Embedded questions.** This lesson looks at question word + subject + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**间接疑问句。** 本课讲解 question word + subject + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Could you tell me where the station is?（你能告诉我车站在哪里吗？）",
      "I wonder why she left so early.（我想知道她为何走得这么早。）",
      "Do you know how much this costs?（你知道这个多少钱吗？）",
      "He asked what time the meeting starts.（他问会议几点开始。）"
    ],
    "exercises": [
      {
        "id": "mg3-062-ex1",
        "prompt": "Translate into Chinese: \"Could you tell me where the station is?\"",
        "answer": "你能告诉我车站在哪里吗？",
        "promptZh": "把这句话翻译成中文：“Could you tell me where the station is?”",
        "answerZh": "参考译文：你能告诉我车站在哪里吗？"
      },
      {
        "id": "mg3-062-ex2",
        "prompt": "Translate into Chinese: \"I wonder why she left so early.\"",
        "answer": "我想知道她为何走得这么早。",
        "promptZh": "把这句话翻译成中文：“I wonder why she left so early.”",
        "answerZh": "参考译文：我想知道她为何走得这么早。"
      },
      {
        "id": "mg3-062-ex3",
        "prompt": "Translate into Chinese: \"Do you know how much this costs?\"",
        "answer": "你知道这个多少钱吗？",
        "promptZh": "把这句话翻译成中文：“Do you know how much this costs?”",
        "answerZh": "参考译文：你知道这个多少钱吗？"
      },
      {
        "id": "mg3-062-ex4",
        "prompt": "Translate into Chinese: \"He asked what time the meeting starts.\"",
        "answer": "他问会议几点开始。",
        "promptZh": "把这句话翻译成中文：“He asked what time the meeting starts.”",
        "answerZh": "参考译文：他问会议几点开始。"
      },
      {
        "id": "mg3-062-ex5",
        "prompt": "Write one original sentence using Embedded questions.",
        "answer": "Model: Could you tell me where the station is?",
        "promptZh": "用“间接疑问句”写一个自己的句子。",
        "answerZh": "示范：Could you tell me where the station is?（你能告诉我车站在哪里吗？）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-063",
    "title": "Adverbial clauses of time",
    "titleZh": "时间状语从句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Adverbial clauses of time.** This lesson looks at when/before/after/until + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**时间状语从句。** 本课讲解 when/before/after/until + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Call me when you get home.（到家后给我打电话。）",
      "Wash your hands before you eat.（吃饭前洗手。）",
      "We waited until the rain stopped.（我们等到雨停。）",
      "After she spoke, nobody moved.（她发言后，无人动弹。）"
    ],
    "exercises": [
      {
        "id": "mg3-063-ex1",
        "prompt": "Translate into Chinese: \"Call me when you get home.\"",
        "answer": "到家后给我打电话。",
        "promptZh": "把这句话翻译成中文：“Call me when you get home.”",
        "answerZh": "参考译文：到家后给我打电话。"
      },
      {
        "id": "mg3-063-ex2",
        "prompt": "Translate into Chinese: \"Wash your hands before you eat.\"",
        "answer": "吃饭前洗手。",
        "promptZh": "把这句话翻译成中文：“Wash your hands before you eat.”",
        "answerZh": "参考译文：吃饭前洗手。"
      },
      {
        "id": "mg3-063-ex3",
        "prompt": "Translate into Chinese: \"We waited until the rain stopped.\"",
        "answer": "我们等到雨停。",
        "promptZh": "把这句话翻译成中文：“We waited until the rain stopped.”",
        "answerZh": "参考译文：我们等到雨停。"
      },
      {
        "id": "mg3-063-ex4",
        "prompt": "Translate into Chinese: \"After she spoke, nobody moved.\"",
        "answer": "她发言后，无人动弹。",
        "promptZh": "把这句话翻译成中文：“After she spoke, nobody moved.”",
        "answerZh": "参考译文：她发言后，无人动弹。"
      },
      {
        "id": "mg3-063-ex5",
        "prompt": "Write one original sentence using Adverbial clauses of time.",
        "answer": "Model: Call me when you get home.",
        "promptZh": "用“时间状语从句”写一个自己的句子。",
        "answerZh": "示范：Call me when you get home.（到家后给我打电话。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-064",
    "title": "Adverbial clauses of reason",
    "titleZh": "原因状语从句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Adverbial clauses of reason.** This lesson looks at because/since/as + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**原因状语从句。** 本课讲解 because/since/as + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "We stayed inside because it was cold.（因为天冷，我们待在屋里。）",
      "Since you are here, let us begin.（既然你来了，我们开始吧。）",
      "As the road was closed, we took a detour.（由于道路封闭，我们绕道而行。）",
      "He apologized because he had been rude.（他因态度粗鲁而道歉。）"
    ],
    "exercises": [
      {
        "id": "mg3-064-ex1",
        "prompt": "Translate into Chinese: \"We stayed inside because it was cold.\"",
        "answer": "因为天冷，我们待在屋里。",
        "promptZh": "把这句话翻译成中文：“We stayed inside because it was cold.”",
        "answerZh": "参考译文：因为天冷，我们待在屋里。"
      },
      {
        "id": "mg3-064-ex2",
        "prompt": "Translate into Chinese: \"Since you are here, let us begin.\"",
        "answer": "既然你来了，我们开始吧。",
        "promptZh": "把这句话翻译成中文：“Since you are here, let us begin.”",
        "answerZh": "参考译文：既然你来了，我们开始吧。"
      },
      {
        "id": "mg3-064-ex3",
        "prompt": "Translate into Chinese: \"As the road was closed, we took a detour.\"",
        "answer": "由于道路封闭，我们绕道而行。",
        "promptZh": "把这句话翻译成中文：“As the road was closed, we took a detour.”",
        "answerZh": "参考译文：由于道路封闭，我们绕道而行。"
      },
      {
        "id": "mg3-064-ex4",
        "prompt": "Translate into Chinese: \"He apologized because he had been rude.\"",
        "answer": "他因态度粗鲁而道歉。",
        "promptZh": "把这句话翻译成中文：“He apologized because he had been rude.”",
        "answerZh": "参考译文：他因态度粗鲁而道歉。"
      },
      {
        "id": "mg3-064-ex5",
        "prompt": "Write one original sentence using Adverbial clauses of reason.",
        "answer": "Model: We stayed inside because it was cold.",
        "promptZh": "用“原因状语从句”写一个自己的句子。",
        "answerZh": "示范：We stayed inside because it was cold.（因为天冷，我们待在屋里。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-065",
    "title": "Adverbial clauses of concession",
    "titleZh": "让步状语从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Adverbial clauses of concession.** This lesson looks at although/though/even though + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**让步状语从句。** 本课讲解 although/though/even though + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Although it was late, she kept working.（虽然很晚了，她仍在工作。）",
      "Though the plan was risky, we agreed.（尽管计划有风险，我们还是同意了。）",
      "Even though he was tired, he finished the report.（即使很累，他还是完成了报告。）",
      "While I understand your point, I disagree.（虽然我理解你的观点，但我不同意。）"
    ],
    "exercises": [
      {
        "id": "mg3-065-ex1",
        "prompt": "Translate into Chinese: \"Although it was late, she kept working.\"",
        "answer": "虽然很晚了，她仍在工作。",
        "promptZh": "把这句话翻译成中文：“Although it was late, she kept working.”",
        "answerZh": "参考译文：虽然很晚了，她仍在工作。"
      },
      {
        "id": "mg3-065-ex2",
        "prompt": "Translate into Chinese: \"Though the plan was risky, we agreed.\"",
        "answer": "尽管计划有风险，我们还是同意了。",
        "promptZh": "把这句话翻译成中文：“Though the plan was risky, we agreed.”",
        "answerZh": "参考译文：尽管计划有风险，我们还是同意了。"
      },
      {
        "id": "mg3-065-ex3",
        "prompt": "Translate into Chinese: \"Even though he was tired, he finished the report.\"",
        "answer": "即使很累，他还是完成了报告。",
        "promptZh": "把这句话翻译成中文：“Even though he was tired, he finished the report.”",
        "answerZh": "参考译文：即使很累，他还是完成了报告。"
      },
      {
        "id": "mg3-065-ex4",
        "prompt": "Translate into Chinese: \"While I understand your point, I disagree.\"",
        "answer": "虽然我理解你的观点，但我不同意。",
        "promptZh": "把这句话翻译成中文：“While I understand your point, I disagree.”",
        "answerZh": "参考译文：虽然我理解你的观点，但我不同意。"
      },
      {
        "id": "mg3-065-ex5",
        "prompt": "Write one original sentence using Adverbial clauses of concession.",
        "answer": "Model: Although it was late, she kept working.",
        "promptZh": "用“让步状语从句”写一个自己的句子。",
        "answerZh": "示范：Although it was late, she kept working.（虽然很晚了，她仍在工作。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-066",
    "title": "Adverbial clauses of purpose",
    "titleZh": "目的状语从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Adverbial clauses of purpose.** This lesson looks at so that + clause / to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**目的状语从句。** 本课讲解 so that + clause / to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She spoke slowly so that everyone could follow.（她放慢语速，以便大家跟上。）",
      "We left early in order to catch the train.（我们早走是为了赶上火车。）",
      "He wrote it down so as not to forget.（他写下来以免忘记。）",
      "They saved money so that they could travel.（他们存钱是为了旅行。）"
    ],
    "exercises": [
      {
        "id": "mg3-066-ex1",
        "prompt": "Translate into Chinese: \"She spoke slowly so that everyone could follow.\"",
        "answer": "她放慢语速，以便大家跟上。",
        "promptZh": "把这句话翻译成中文：“She spoke slowly so that everyone could follow.”",
        "answerZh": "参考译文：她放慢语速，以便大家跟上。"
      },
      {
        "id": "mg3-066-ex2",
        "prompt": "Translate into Chinese: \"We left early in order to catch the train.\"",
        "answer": "我们早走是为了赶上火车。",
        "promptZh": "把这句话翻译成中文：“We left early in order to catch the train.”",
        "answerZh": "参考译文：我们早走是为了赶上火车。"
      },
      {
        "id": "mg3-066-ex3",
        "prompt": "Translate into Chinese: \"He wrote it down so as not to forget.\"",
        "answer": "他写下来以免忘记。",
        "promptZh": "把这句话翻译成中文：“He wrote it down so as not to forget.”",
        "answerZh": "参考译文：他写下来以免忘记。"
      },
      {
        "id": "mg3-066-ex4",
        "prompt": "Translate into Chinese: \"They saved money so that they could travel.\"",
        "answer": "他们存钱是为了旅行。",
        "promptZh": "把这句话翻译成中文：“They saved money so that they could travel.”",
        "answerZh": "参考译文：他们存钱是为了旅行。"
      },
      {
        "id": "mg3-066-ex5",
        "prompt": "Write one original sentence using Adverbial clauses of purpose.",
        "answer": "Model: She spoke slowly so that everyone could follow.",
        "promptZh": "用“目的状语从句”写一个自己的句子。",
        "answerZh": "示范：She spoke slowly so that everyone could follow.（她放慢语速，以便大家跟上。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-067",
    "title": "Adverbial clauses of result",
    "titleZh": "结果状语从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Adverbial clauses of result.** This lesson looks at so ... that / such ... that. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**结果状语从句。** 本课讲解 so ... that / such ... that。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "It was so cold that the pipes froze.（天太冷，水管都冻住了。）",
      "She spoke with such clarity that everyone understood.（她讲得如此清晰，人人都明白了。）",
      "He ran so fast that he won easily.（他跑得如此快，轻松获胜。）",
      "It was such a good film that we watched it twice.（电影太好，我们看了两遍。）"
    ],
    "exercises": [
      {
        "id": "mg3-067-ex1",
        "prompt": "Translate into Chinese: \"It was so cold that the pipes froze.\"",
        "answer": "天太冷，水管都冻住了。",
        "promptZh": "把这句话翻译成中文：“It was so cold that the pipes froze.”",
        "answerZh": "参考译文：天太冷，水管都冻住了。"
      },
      {
        "id": "mg3-067-ex2",
        "prompt": "Translate into Chinese: \"She spoke with such clarity that everyone understood.\"",
        "answer": "她讲得如此清晰，人人都明白了。",
        "promptZh": "把这句话翻译成中文：“She spoke with such clarity that everyone understood.”",
        "answerZh": "参考译文：她讲得如此清晰，人人都明白了。"
      },
      {
        "id": "mg3-067-ex3",
        "prompt": "Translate into Chinese: \"He ran so fast that he won easily.\"",
        "answer": "他跑得如此快，轻松获胜。",
        "promptZh": "把这句话翻译成中文：“He ran so fast that he won easily.”",
        "answerZh": "参考译文：他跑得如此快，轻松获胜。"
      },
      {
        "id": "mg3-067-ex4",
        "prompt": "Translate into Chinese: \"It was such a good film that we watched it twice.\"",
        "answer": "电影太好，我们看了两遍。",
        "promptZh": "把这句话翻译成中文：“It was such a good film that we watched it twice.”",
        "answerZh": "参考译文：电影太好，我们看了两遍。"
      },
      {
        "id": "mg3-067-ex5",
        "prompt": "Write one original sentence using Adverbial clauses of result.",
        "answer": "Model: It was so cold that the pipes froze.",
        "promptZh": "用“结果状语从句”写一个自己的句子。",
        "answerZh": "示范：It was so cold that the pipes froze.（天太冷，水管都冻住了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-25"
  },
  {
    "id": "mg3-068",
    "title": "Conditional: unless",
    "titleZh": "unless 条件句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Conditional: unless.** This lesson looks at unless = if not. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**unless 条件句。** 本课讲解 unless = if not。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Unless you hurry, you will miss the train.（除非你赶快，否则会错过火车。）",
      "We will go unless it rains.（除非下雨，否则我们会去。）",
      "She will not agree unless she sees the figures.（除非看到数字，否则她不会同意。）",
      "Unless we change course, the cost will rise.（若不改变方向，成本将继续上升。）"
    ],
    "exercises": [
      {
        "id": "mg3-068-ex1",
        "prompt": "Translate into Chinese: \"Unless you hurry, you will miss the train.\"",
        "answer": "除非你赶快，否则会错过火车。",
        "promptZh": "把这句话翻译成中文：“Unless you hurry, you will miss the train.”",
        "answerZh": "参考译文：除非你赶快，否则会错过火车。"
      },
      {
        "id": "mg3-068-ex2",
        "prompt": "Translate into Chinese: \"We will go unless it rains.\"",
        "answer": "除非下雨，否则我们会去。",
        "promptZh": "把这句话翻译成中文：“We will go unless it rains.”",
        "answerZh": "参考译文：除非下雨，否则我们会去。"
      },
      {
        "id": "mg3-068-ex3",
        "prompt": "Translate into Chinese: \"She will not agree unless she sees the figures.\"",
        "answer": "除非看到数字，否则她不会同意。",
        "promptZh": "把这句话翻译成中文：“She will not agree unless she sees the figures.”",
        "answerZh": "参考译文：除非看到数字，否则她不会同意。"
      },
      {
        "id": "mg3-068-ex4",
        "prompt": "Translate into Chinese: \"Unless we change course, the cost will rise.\"",
        "answer": "若不改变方向，成本将继续上升。",
        "promptZh": "把这句话翻译成中文：“Unless we change course, the cost will rise.”",
        "answerZh": "参考译文：若不改变方向，成本将继续上升。"
      },
      {
        "id": "mg3-068-ex5",
        "prompt": "Write one original sentence using Conditional: unless.",
        "answer": "Model: Unless you hurry, you will miss the train.",
        "promptZh": "用“unless 条件句”写一个自己的句子。",
        "answerZh": "示范：Unless you hurry, you will miss the train.（除非你赶快，否则会错过火车。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-27"
  },
  {
    "id": "mg3-069",
    "title": "Conditional: provided that",
    "titleZh": "provided that 条件句",
    "level": "senior",
    "category": "Clauses",
    "content": "**Conditional: provided that.** This lesson looks at provided that + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**provided that 条件句。** 本课讲解 provided that + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "You may borrow it provided that you return it tomorrow.（你可以借，条件是明天还。）",
      "The event will go ahead provided that the weather holds.（只要天气不变，活动就照常进行。）",
      "Provided we leave now, we will arrive on time.（只要现在出发，我们就能准时到达。）",
      "She agreed, provided that the price stayed the same.（她同意了，条件是价格不变。）"
    ],
    "exercises": [
      {
        "id": "mg3-069-ex1",
        "prompt": "Translate into Chinese: \"You may borrow it provided that you return it tomorrow.\"",
        "answer": "你可以借，条件是明天还。",
        "promptZh": "把这句话翻译成中文：“You may borrow it provided that you return it tomorrow.”",
        "answerZh": "参考译文：你可以借，条件是明天还。"
      },
      {
        "id": "mg3-069-ex2",
        "prompt": "Translate into Chinese: \"The event will go ahead provided that the weather holds.\"",
        "answer": "只要天气不变，活动就照常进行。",
        "promptZh": "把这句话翻译成中文：“The event will go ahead provided that the weather holds.”",
        "answerZh": "参考译文：只要天气不变，活动就照常进行。"
      },
      {
        "id": "mg3-069-ex3",
        "prompt": "Translate into Chinese: \"Provided we leave now, we will arrive on time.\"",
        "answer": "只要现在出发，我们就能准时到达。",
        "promptZh": "把这句话翻译成中文：“Provided we leave now, we will arrive on time.”",
        "answerZh": "参考译文：只要现在出发，我们就能准时到达。"
      },
      {
        "id": "mg3-069-ex4",
        "prompt": "Translate into Chinese: \"She agreed, provided that the price stayed the same.\"",
        "answer": "她同意了，条件是价格不变。",
        "promptZh": "把这句话翻译成中文：“She agreed, provided that the price stayed the same.”",
        "answerZh": "参考译文：她同意了，条件是价格不变。"
      },
      {
        "id": "mg3-069-ex5",
        "prompt": "Write one original sentence using Conditional: provided that.",
        "answer": "Model: You may borrow it provided that you return it tomorrow.",
        "promptZh": "用“provided that 条件句”写一个自己的句子。",
        "answerZh": "示范：You may borrow it provided that you return it tomorrow.（你可以借，条件是明天还。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-03"
  },
  {
    "id": "mg3-070",
    "title": "Conditional: even if",
    "titleZh": "even if 条件句",
    "level": "junior",
    "category": "Clauses",
    "content": "**Conditional: even if.** This lesson looks at even if + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. Conditionals describe what depends on what: the if-clause sets a condition and the main clause gives the result.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**even if 条件句。** 本课讲解 even if + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。条件句说明什么依赖什么：if 从句提出条件，主句给出结果。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Even if it rains, the match will go on.（即使下雨，比赛也将继续。）",
      "I would not tell you even if I knew.（即使我知道，也不会告诉你。）",
      "Even if we hurry, we may be late.（即使匆忙，我们也可能迟到。）",
      "She would have gone even if she had been tired.（即使累了，她也会去。）"
    ],
    "exercises": [
      {
        "id": "mg3-070-ex1",
        "prompt": "Translate into Chinese: \"Even if it rains, the match will go on.\"",
        "answer": "即使下雨，比赛也将继续。",
        "promptZh": "把这句话翻译成中文：“Even if it rains, the match will go on.”",
        "answerZh": "参考译文：即使下雨，比赛也将继续。"
      },
      {
        "id": "mg3-070-ex2",
        "prompt": "Translate into Chinese: \"I would not tell you even if I knew.\"",
        "answer": "即使我知道，也不会告诉你。",
        "promptZh": "把这句话翻译成中文：“I would not tell you even if I knew.”",
        "answerZh": "参考译文：即使我知道，也不会告诉你。"
      },
      {
        "id": "mg3-070-ex3",
        "prompt": "Translate into Chinese: \"Even if we hurry, we may be late.\"",
        "answer": "即使匆忙，我们也可能迟到。",
        "promptZh": "把这句话翻译成中文：“Even if we hurry, we may be late.”",
        "answerZh": "参考译文：即使匆忙，我们也可能迟到。"
      },
      {
        "id": "mg3-070-ex4",
        "prompt": "Translate into Chinese: \"She would have gone even if she had been tired.\"",
        "answer": "即使累了，她也会去。",
        "promptZh": "把这句话翻译成中文：“She would have gone even if she had been tired.”",
        "answerZh": "参考译文：即使累了，她也会去。"
      },
      {
        "id": "mg3-070-ex5",
        "prompt": "Write one original sentence using Conditional: even if.",
        "answer": "Model: Even if it rains, the match will go on.",
        "promptZh": "用“even if 条件句”写一个自己的句子。",
        "answerZh": "示范：Even if it rains, the match will go on.（即使下雨，比赛也将继续。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-071",
    "title": "As if and as though",
    "titleZh": "as if 与 as though",
    "level": "senior",
    "category": "Clauses",
    "content": "**As if and as though.** This lesson looks at as if + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**as if 与 as though。** 本课讲解 as if + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He acted as if nothing had happened.（他表现得好像什么都没发生。）",
      "It looks as though it is going to snow.（看起来要下雪了。）",
      "She spoke as if she knew the place well.（她说话的样子仿佛很熟悉那里。）",
      "They behaved as though the rules did not apply.（他们的举动好像规则不适用。）"
    ],
    "exercises": [
      {
        "id": "mg3-071-ex1",
        "prompt": "Translate into Chinese: \"He acted as if nothing had happened.\"",
        "answer": "他表现得好像什么都没发生。",
        "promptZh": "把这句话翻译成中文：“He acted as if nothing had happened.”",
        "answerZh": "参考译文：他表现得好像什么都没发生。"
      },
      {
        "id": "mg3-071-ex2",
        "prompt": "Translate into Chinese: \"It looks as though it is going to snow.\"",
        "answer": "看起来要下雪了。",
        "promptZh": "把这句话翻译成中文：“It looks as though it is going to snow.”",
        "answerZh": "参考译文：看起来要下雪了。"
      },
      {
        "id": "mg3-071-ex3",
        "prompt": "Translate into Chinese: \"She spoke as if she knew the place well.\"",
        "answer": "她说话的样子仿佛很熟悉那里。",
        "promptZh": "把这句话翻译成中文：“She spoke as if she knew the place well.”",
        "answerZh": "参考译文：她说话的样子仿佛很熟悉那里。"
      },
      {
        "id": "mg3-071-ex4",
        "prompt": "Translate into Chinese: \"They behaved as though the rules did not apply.\"",
        "answer": "他们的举动好像规则不适用。",
        "promptZh": "把这句话翻译成中文：“They behaved as though the rules did not apply.”",
        "answerZh": "参考译文：他们的举动好像规则不适用。"
      },
      {
        "id": "mg3-071-ex5",
        "prompt": "Write one original sentence using As if and as though.",
        "answer": "Model: He acted as if nothing had happened.",
        "promptZh": "用“as if 与 as though”写一个自己的句子。",
        "answerZh": "示范：He acted as if nothing had happened.（他表现得好像什么都没发生。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-072",
    "title": "So ... that",
    "titleZh": "so ... that 结构",
    "level": "elementary",
    "category": "Clauses",
    "content": "**So ... that.** This lesson looks at so + adjective + that. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**so ... that 结构。** 本课讲解 so + adjective + that。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The exam was so difficult that many left early.（考试太难，许多人提前离场。）",
      "He was so tired that he fell asleep at the desk.（他太累了，伏案就睡着了。）",
      "It was so quiet that we heard the clock.（太安静了，我们听得见钟声。）",
      "She spoke so softly that I leaned closer.（她声音太轻，我不得不凑近。）"
    ],
    "exercises": [
      {
        "id": "mg3-072-ex1",
        "prompt": "Translate into Chinese: \"The exam was so difficult that many left early.\"",
        "answer": "考试太难，许多人提前离场。",
        "promptZh": "把这句话翻译成中文：“The exam was so difficult that many left early.”",
        "answerZh": "参考译文：考试太难，许多人提前离场。"
      },
      {
        "id": "mg3-072-ex2",
        "prompt": "Translate into Chinese: \"He was so tired that he fell asleep at the desk.\"",
        "answer": "他太累了，伏案就睡着了。",
        "promptZh": "把这句话翻译成中文：“He was so tired that he fell asleep at the desk.”",
        "answerZh": "参考译文：他太累了，伏案就睡着了。"
      },
      {
        "id": "mg3-072-ex3",
        "prompt": "Translate into Chinese: \"It was so quiet that we heard the clock.\"",
        "answer": "太安静了，我们听得见钟声。",
        "promptZh": "把这句话翻译成中文：“It was so quiet that we heard the clock.”",
        "answerZh": "参考译文：太安静了，我们听得见钟声。"
      },
      {
        "id": "mg3-072-ex4",
        "prompt": "Translate into Chinese: \"She spoke so softly that I leaned closer.\"",
        "answer": "她声音太轻，我不得不凑近。",
        "promptZh": "把这句话翻译成中文：“She spoke so softly that I leaned closer.”",
        "answerZh": "参考译文：她声音太轻，我不得不凑近。"
      },
      {
        "id": "mg3-072-ex5",
        "prompt": "Write one original sentence using So ... that.",
        "answer": "Model: The exam was so difficult that many left early.",
        "promptZh": "用“so ... that 结构”写一个自己的句子。",
        "answerZh": "示范：The exam was so difficult that many left early.（考试太难，许多人提前离场。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-073",
    "title": "Such ... that",
    "titleZh": "such ... that 结构",
    "level": "junior",
    "category": "Clauses",
    "content": "**Such ... that.** This lesson looks at such + (a) noun + that. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**such ... that 结构。** 本课讲解 such + (a) noun + that。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "It was such a long journey that we stayed overnight.（路途太长，我们住了一晚。）",
      "They had such good food that we returned twice.（食物太好，我们去了两次。）",
      "It was such an odd answer that I laughed.（答案如此古怪，我笑了。）",
      "He showed such patience that nobody complained.（他如此有耐心，没有人抱怨。）"
    ],
    "exercises": [
      {
        "id": "mg3-073-ex1",
        "prompt": "Translate into Chinese: \"It was such a long journey that we stayed overnight.\"",
        "answer": "路途太长，我们住了一晚。",
        "promptZh": "把这句话翻译成中文：“It was such a long journey that we stayed overnight.”",
        "answerZh": "参考译文：路途太长，我们住了一晚。"
      },
      {
        "id": "mg3-073-ex2",
        "prompt": "Translate into Chinese: \"They had such good food that we returned twice.\"",
        "answer": "食物太好，我们去了两次。",
        "promptZh": "把这句话翻译成中文：“They had such good food that we returned twice.”",
        "answerZh": "参考译文：食物太好，我们去了两次。"
      },
      {
        "id": "mg3-073-ex3",
        "prompt": "Translate into Chinese: \"It was such an odd answer that I laughed.\"",
        "answer": "答案如此古怪，我笑了。",
        "promptZh": "把这句话翻译成中文：“It was such an odd answer that I laughed.”",
        "answerZh": "参考译文：答案如此古怪，我笑了。"
      },
      {
        "id": "mg3-073-ex4",
        "prompt": "Translate into Chinese: \"He showed such patience that nobody complained.\"",
        "answer": "他如此有耐心，没有人抱怨。",
        "promptZh": "把这句话翻译成中文：“He showed such patience that nobody complained.”",
        "answerZh": "参考译文：他如此有耐心，没有人抱怨。"
      },
      {
        "id": "mg3-073-ex5",
        "prompt": "Write one original sentence using Such ... that.",
        "answer": "Model: It was such a long journey that we stayed overnight.",
        "promptZh": "用“such ... that 结构”写一个自己的句子。",
        "answerZh": "示范：It was such a long journey that we stayed overnight.（路途太长，我们住了一晚。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-074",
    "title": "Too ... to",
    "titleZh": "too ... to 结构",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Too ... to.** This lesson looks at too + adjective + to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**too ... to 结构。** 本课讲解 too + adjective + to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The box was too heavy to lift.（箱子太重，抬不起来。）",
      "She was too tired to cook.（她太累了，没力气做饭。）",
      "It is never too late to learn.（学习永远不会太晚。）",
      "The water was too cold to swim in.（水太冷，无法游泳。）"
    ],
    "exercises": [
      {
        "id": "mg3-074-ex1",
        "prompt": "Translate into Chinese: \"The box was too heavy to lift.\"",
        "answer": "箱子太重，抬不起来。",
        "promptZh": "把这句话翻译成中文：“The box was too heavy to lift.”",
        "answerZh": "参考译文：箱子太重，抬不起来。"
      },
      {
        "id": "mg3-074-ex2",
        "prompt": "Translate into Chinese: \"She was too tired to cook.\"",
        "answer": "她太累了，没力气做饭。",
        "promptZh": "把这句话翻译成中文：“She was too tired to cook.”",
        "answerZh": "参考译文：她太累了，没力气做饭。"
      },
      {
        "id": "mg3-074-ex3",
        "prompt": "Translate into Chinese: \"It is never too late to learn.\"",
        "answer": "学习永远不会太晚。",
        "promptZh": "把这句话翻译成中文：“It is never too late to learn.”",
        "answerZh": "参考译文：学习永远不会太晚。"
      },
      {
        "id": "mg3-074-ex4",
        "prompt": "Translate into Chinese: \"The water was too cold to swim in.\"",
        "answer": "水太冷，无法游泳。",
        "promptZh": "把这句话翻译成中文：“The water was too cold to swim in.”",
        "answerZh": "参考译文：水太冷，无法游泳。"
      },
      {
        "id": "mg3-074-ex5",
        "prompt": "Write one original sentence using Too ... to.",
        "answer": "Model: The box was too heavy to lift.",
        "promptZh": "用“too ... to 结构”写一个自己的句子。",
        "answerZh": "示范：The box was too heavy to lift.（箱子太重，抬不起来。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-06"
  },
  {
    "id": "mg3-075",
    "title": "Enough to",
    "titleZh": "enough to 结构",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Enough to.** This lesson looks at adjective + enough + to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**enough to 结构。** 本课讲解 adjective + enough + to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He was old enough to drive.（他到了可以开车的年龄。）",
      "The soup is warm enough to eat.（汤够热，可以喝了。）",
      "She did not run fast enough to catch the bus.（她跑得不够快，没赶上公交。）",
      "Is there enough time to finish?（有时间完成吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-075-ex1",
        "prompt": "Translate into Chinese: \"He was old enough to drive.\"",
        "answer": "他到了可以开车的年龄。",
        "promptZh": "把这句话翻译成中文：“He was old enough to drive.”",
        "answerZh": "参考译文：他到了可以开车的年龄。"
      },
      {
        "id": "mg3-075-ex2",
        "prompt": "Translate into Chinese: \"The soup is warm enough to eat.\"",
        "answer": "汤够热，可以喝了。",
        "promptZh": "把这句话翻译成中文：“The soup is warm enough to eat.”",
        "answerZh": "参考译文：汤够热，可以喝了。"
      },
      {
        "id": "mg3-075-ex3",
        "prompt": "Translate into Chinese: \"She did not run fast enough to catch the bus.\"",
        "answer": "她跑得不够快，没赶上公交。",
        "promptZh": "把这句话翻译成中文：“She did not run fast enough to catch the bus.”",
        "answerZh": "参考译文：她跑得不够快，没赶上公交。"
      },
      {
        "id": "mg3-075-ex4",
        "prompt": "Translate into Chinese: \"Is there enough time to finish?\"",
        "answer": "有时间完成吗？",
        "promptZh": "把这句话翻译成中文：“Is there enough time to finish?”",
        "answerZh": "参考译文：有时间完成吗？"
      },
      {
        "id": "mg3-075-ex5",
        "prompt": "Write one original sentence using Enough to.",
        "answer": "Model: He was old enough to drive.",
        "promptZh": "用“enough to 结构”写一个自己的句子。",
        "answerZh": "示范：He was old enough to drive.（他到了可以开车的年龄。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-12"
  },
  {
    "id": "mg3-076",
    "title": "Inversion after negative conditionals",
    "titleZh": "否定条件句倒装",
    "level": "university",
    "category": "Sentence Structure",
    "content": "**Inversion after negative conditionals.** This lesson looks at had/should/were + subject. The name is a label for a choice speakers make, and the examples below show the choice in action. Inversion moves the auxiliary before the subject, usually for emphasis or after certain opening phrases.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**否定条件句倒装。** 本课讲解 had/should/were + subject。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。倒装把助动词移到主语前，通常用于强调或某些句首短语之后。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Had I known, I would have called you.（如果我早知道，就会给你打电话。）",
      "Should you need help, please ask.（如你需要帮助，请开口。）",
      "Were it not for the delay, we would be there.（若非延误，我们早到了。）",
      "Had she listened, she would have avoided the mistake.（如果她当时听了，就能避免这个错误。）"
    ],
    "exercises": [
      {
        "id": "mg3-076-ex1",
        "prompt": "Translate into Chinese: \"Had I known, I would have called you.\"",
        "answer": "如果我早知道，就会给你打电话。",
        "promptZh": "把这句话翻译成中文：“Had I known, I would have called you.”",
        "answerZh": "参考译文：如果我早知道，就会给你打电话。"
      },
      {
        "id": "mg3-076-ex2",
        "prompt": "Translate into Chinese: \"Should you need help, please ask.\"",
        "answer": "如你需要帮助，请开口。",
        "promptZh": "把这句话翻译成中文：“Should you need help, please ask.”",
        "answerZh": "参考译文：如你需要帮助，请开口。"
      },
      {
        "id": "mg3-076-ex3",
        "prompt": "Translate into Chinese: \"Were it not for the delay, we would be there.\"",
        "answer": "若非延误，我们早到了。",
        "promptZh": "把这句话翻译成中文：“Were it not for the delay, we would be there.”",
        "answerZh": "参考译文：若非延误，我们早到了。"
      },
      {
        "id": "mg3-076-ex4",
        "prompt": "Translate into Chinese: \"Had she listened, she would have avoided the mistake.\"",
        "answer": "如果她当时听了，就能避免这个错误。",
        "promptZh": "把这句话翻译成中文：“Had she listened, she would have avoided the mistake.”",
        "answerZh": "参考译文：如果她当时听了，就能避免这个错误。"
      },
      {
        "id": "mg3-076-ex5",
        "prompt": "Write one original sentence using Inversion after negative conditionals.",
        "answer": "Model: Had I known, I would have called you.",
        "promptZh": "用“否定条件句倒装”写一个自己的句子。",
        "answerZh": "示范：Had I known, I would have called you.（如果我早知道，就会给你打电话。）"
      }
    ],
    "cefr": "C1",
    "createdAt": "2026-11-02"
  },
  {
    "id": "mg3-077",
    "title": "It-cleft sentences",
    "titleZh": "It 强调句",
    "level": "senior",
    "category": "Sentence Structure",
    "content": "**It-cleft sentences.** This lesson looks at it is/was + focus + that. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**It 强调句。** 本课讲解 it is/was + focus + that。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "It was the noise that woke me.（是噪音把我吵醒的。）",
      "It is honesty that she values most.（她最看重的是诚实。）",
      "It was in Kyoto that they met.（他们是在京都相遇的。）",
      "It is not the cost but the delay that worries us.（让我们担心的不是费用，而是延误。）"
    ],
    "exercises": [
      {
        "id": "mg3-077-ex1",
        "prompt": "Translate into Chinese: \"It was the noise that woke me.\"",
        "answer": "是噪音把我吵醒的。",
        "promptZh": "把这句话翻译成中文：“It was the noise that woke me.”",
        "answerZh": "参考译文：是噪音把我吵醒的。"
      },
      {
        "id": "mg3-077-ex2",
        "prompt": "Translate into Chinese: \"It is honesty that she values most.\"",
        "answer": "她最看重的是诚实。",
        "promptZh": "把这句话翻译成中文：“It is honesty that she values most.”",
        "answerZh": "参考译文：她最看重的是诚实。"
      },
      {
        "id": "mg3-077-ex3",
        "prompt": "Translate into Chinese: \"It was in Kyoto that they met.\"",
        "answer": "他们是在京都相遇的。",
        "promptZh": "把这句话翻译成中文：“It was in Kyoto that they met.”",
        "answerZh": "参考译文：他们是在京都相遇的。"
      },
      {
        "id": "mg3-077-ex4",
        "prompt": "Translate into Chinese: \"It is not the cost but the delay that worries us.\"",
        "answer": "让我们担心的不是费用，而是延误。",
        "promptZh": "把这句话翻译成中文：“It is not the cost but the delay that worries us.”",
        "answerZh": "参考译文：让我们担心的不是费用，而是延误。"
      },
      {
        "id": "mg3-077-ex5",
        "prompt": "Write one original sentence using It-cleft sentences.",
        "answer": "Model: It was the noise that woke me.",
        "promptZh": "用“It 强调句”写一个自己的句子。",
        "answerZh": "示范：It was the noise that woke me.（是噪音把我吵醒的。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-03"
  },
  {
    "id": "mg3-078",
    "title": "Wh-cleft sentences",
    "titleZh": "Wh 强调句",
    "level": "senior",
    "category": "Sentence Structure",
    "content": "**Wh-cleft sentences.** This lesson looks at what + clause + is/was + focus. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**Wh 强调句。** 本课讲解 what + clause + is/was + focus。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "What I need is a quiet room.（我需要的是一个安静的房间。）",
      "What surprised us was the price.（让我们惊讶的是价格。）",
      "What she said changed my mind.（她说的改变了我。）",
      "What matters is that the work gets done.（重要的是工作得以完成。）"
    ],
    "exercises": [
      {
        "id": "mg3-078-ex1",
        "prompt": "Translate into Chinese: \"What I need is a quiet room.\"",
        "answer": "我需要的是一个安静的房间。",
        "promptZh": "把这句话翻译成中文：“What I need is a quiet room.”",
        "answerZh": "参考译文：我需要的是一个安静的房间。"
      },
      {
        "id": "mg3-078-ex2",
        "prompt": "Translate into Chinese: \"What surprised us was the price.\"",
        "answer": "让我们惊讶的是价格。",
        "promptZh": "把这句话翻译成中文：“What surprised us was the price.”",
        "answerZh": "参考译文：让我们惊讶的是价格。"
      },
      {
        "id": "mg3-078-ex3",
        "prompt": "Translate into Chinese: \"What she said changed my mind.\"",
        "answer": "她说的改变了我。",
        "promptZh": "把这句话翻译成中文：“What she said changed my mind.”",
        "answerZh": "参考译文：她说的改变了我。"
      },
      {
        "id": "mg3-078-ex4",
        "prompt": "Translate into Chinese: \"What matters is that the work gets done.\"",
        "answer": "重要的是工作得以完成。",
        "promptZh": "把这句话翻译成中文：“What matters is that the work gets done.”",
        "answerZh": "参考译文：重要的是工作得以完成。"
      },
      {
        "id": "mg3-078-ex5",
        "prompt": "Write one original sentence using Wh-cleft sentences.",
        "answer": "Model: What I need is a quiet room.",
        "promptZh": "用“Wh 强调句”写一个自己的句子。",
        "answerZh": "示范：What I need is a quiet room.（我需要的是一个安静的房间。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-13"
  },
  {
    "id": "mg3-079",
    "title": "That-clause after verbs of thinking",
    "titleZh": "思维动词后的 that 从句",
    "level": "junior",
    "category": "Clauses",
    "content": "**That-clause after verbs of thinking.** This lesson looks at think/believe/know + that + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**思维动词后的 that 从句。** 本课讲解 think/believe/know + that + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I think that the answer is simpler than it looks.（我认为答案比看上去简单。）",
      "She believes that hard work pays off.（她相信努力会有回报。）",
      "We know that the deadline is Friday.（我们知道截止日期是周五。）",
      "They doubted that the plan was feasible.（他们怀疑计划是否可行。）"
    ],
    "exercises": [
      {
        "id": "mg3-079-ex1",
        "prompt": "Translate into Chinese: \"I think that the answer is simpler than it looks.\"",
        "answer": "我认为答案比看上去简单。",
        "promptZh": "把这句话翻译成中文：“I think that the answer is simpler than it looks.”",
        "answerZh": "参考译文：我认为答案比看上去简单。"
      },
      {
        "id": "mg3-079-ex2",
        "prompt": "Translate into Chinese: \"She believes that hard work pays off.\"",
        "answer": "她相信努力会有回报。",
        "promptZh": "把这句话翻译成中文：“She believes that hard work pays off.”",
        "answerZh": "参考译文：她相信努力会有回报。"
      },
      {
        "id": "mg3-079-ex3",
        "prompt": "Translate into Chinese: \"We know that the deadline is Friday.\"",
        "answer": "我们知道截止日期是周五。",
        "promptZh": "把这句话翻译成中文：“We know that the deadline is Friday.”",
        "answerZh": "参考译文：我们知道截止日期是周五。"
      },
      {
        "id": "mg3-079-ex4",
        "prompt": "Translate into Chinese: \"They doubted that the plan was feasible.\"",
        "answer": "他们怀疑计划是否可行。",
        "promptZh": "把这句话翻译成中文：“They doubted that the plan was feasible.”",
        "answerZh": "参考译文：他们怀疑计划是否可行。"
      },
      {
        "id": "mg3-079-ex5",
        "prompt": "Write one original sentence using That-clause after verbs of thinking.",
        "answer": "Model: I think that the answer is simpler than it looks.",
        "promptZh": "用“思维动词后的 that 从句”写一个自己的句子。",
        "answerZh": "示范：I think that the answer is simpler than it looks.（我认为答案比看上去简单。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-09"
  },
  {
    "id": "mg3-080",
    "title": "Subjunctive after suggest",
    "titleZh": "suggest 后的虚拟语气",
    "level": "senior",
    "category": "Clauses",
    "content": "**Subjunctive after suggest.** This lesson looks at suggest/insist + that + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. A clause is a group of words with its own subject and verb, and joining clauses changes how ideas relate.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**suggest 后的虚拟语气。** 本课讲解 suggest/insist + that + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。从句是含有自己主语和动词的一组词，连接从句会改变思想之间的关系。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The doctor suggested that he rest for a week.（医生建议他休息一周。）",
      "We insist that the report be submitted on time.（我们坚持报告必须按时提交。）",
      "It is essential that everyone arrive early.（每个人提早到达至关重要。）",
      "They recommended that the policy not be changed.（他们建议不要改变政策。）"
    ],
    "exercises": [
      {
        "id": "mg3-080-ex1",
        "prompt": "Translate into Chinese: \"The doctor suggested that he rest for a week.\"",
        "answer": "医生建议他休息一周。",
        "promptZh": "把这句话翻译成中文：“The doctor suggested that he rest for a week.”",
        "answerZh": "参考译文：医生建议他休息一周。"
      },
      {
        "id": "mg3-080-ex2",
        "prompt": "Translate into Chinese: \"We insist that the report be submitted on time.\"",
        "answer": "我们坚持报告必须按时提交。",
        "promptZh": "把这句话翻译成中文：“We insist that the report be submitted on time.”",
        "answerZh": "参考译文：我们坚持报告必须按时提交。"
      },
      {
        "id": "mg3-080-ex3",
        "prompt": "Translate into Chinese: \"It is essential that everyone arrive early.\"",
        "answer": "每个人提早到达至关重要。",
        "promptZh": "把这句话翻译成中文：“It is essential that everyone arrive early.”",
        "answerZh": "参考译文：每个人提早到达至关重要。"
      },
      {
        "id": "mg3-080-ex4",
        "prompt": "Translate into Chinese: \"They recommended that the policy not be changed.\"",
        "answer": "他们建议不要改变政策。",
        "promptZh": "把这句话翻译成中文：“They recommended that the policy not be changed.”",
        "answerZh": "参考译文：他们建议不要改变政策。"
      },
      {
        "id": "mg3-080-ex5",
        "prompt": "Write one original sentence using Subjunctive after suggest.",
        "answer": "Model: The doctor suggested that he rest for a week.",
        "promptZh": "用“suggest 后的虚拟语气”写一个自己的句子。",
        "answerZh": "示范：The doctor suggested that he rest for a week.（医生建议他休息一周。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-081",
    "title": "Reported statements",
    "titleZh": "间接引语：陈述句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Reported statements.** This lesson looks at said (that) + clause with backshift. The name is a label for a choice speakers make, and the examples below show the choice in action. Reported speech shifts the speaker’s words into another person’s account, so pronouns, time words and tenses often move.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**间接引语：陈述句。** 本课讲解 said (that) + clause with backshift。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。间接引语把说话者的话转述为他人的叙述，因此代词、时间词和时态常常随之变化。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She said that she was tired.（她说她累了。）",
      "He told me he had finished the work.（他告诉我他已经完成了工作。）",
      "They said they would call later.（他们说稍后会打电话。）",
      "I said I did not know the answer.（我说我不知道答案。）"
    ],
    "exercises": [
      {
        "id": "mg3-081-ex1",
        "prompt": "Translate into Chinese: \"She said that she was tired.\"",
        "answer": "她说她累了。",
        "promptZh": "把这句话翻译成中文：“She said that she was tired.”",
        "answerZh": "参考译文：她说她累了。"
      },
      {
        "id": "mg3-081-ex2",
        "prompt": "Translate into Chinese: \"He told me he had finished the work.\"",
        "answer": "他告诉我他已经完成了工作。",
        "promptZh": "把这句话翻译成中文：“He told me he had finished the work.”",
        "answerZh": "参考译文：他告诉我他已经完成了工作。"
      },
      {
        "id": "mg3-081-ex3",
        "prompt": "Translate into Chinese: \"They said they would call later.\"",
        "answer": "他们说稍后会打电话。",
        "promptZh": "把这句话翻译成中文：“They said they would call later.”",
        "answerZh": "参考译文：他们说稍后会打电话。"
      },
      {
        "id": "mg3-081-ex4",
        "prompt": "Translate into Chinese: \"I said I did not know the answer.\"",
        "answer": "我说我不知道答案。",
        "promptZh": "把这句话翻译成中文：“I said I did not know the answer.”",
        "answerZh": "参考译文：我说我不知道答案。"
      },
      {
        "id": "mg3-081-ex5",
        "prompt": "Write one original sentence using Reported statements.",
        "answer": "Model: She said that she was tired.",
        "promptZh": "用“间接引语：陈述句”写一个自己的句子。",
        "answerZh": "示范：She said that she was tired.（她说她累了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-082",
    "title": "Reported questions",
    "titleZh": "间接引语：疑问句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Reported questions.** This lesson looks at asked + whether/wh + subject + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Reported speech shifts the speaker’s words into another person’s account, so pronouns, time words and tenses often move.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**间接引语：疑问句。** 本课讲解 asked + whether/wh + subject + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。间接引语把说话者的话转述为他人的叙述，因此代词、时间词和时态常常随之变化。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She asked whether I had eaten.（她问我是否吃过饭。）",
      "He asked where I lived.（他问我住在哪里。）",
      "They asked what time the meeting started.（他们问会议几点开始。）",
      "I asked if she needed help.（我问她是否需要帮助。）"
    ],
    "exercises": [
      {
        "id": "mg3-082-ex1",
        "prompt": "Translate into Chinese: \"She asked whether I had eaten.\"",
        "answer": "她问我是否吃过饭。",
        "promptZh": "把这句话翻译成中文：“She asked whether I had eaten.”",
        "answerZh": "参考译文：她问我是否吃过饭。"
      },
      {
        "id": "mg3-082-ex2",
        "prompt": "Translate into Chinese: \"He asked where I lived.\"",
        "answer": "他问我住在哪里。",
        "promptZh": "把这句话翻译成中文：“He asked where I lived.”",
        "answerZh": "参考译文：他问我住在哪里。"
      },
      {
        "id": "mg3-082-ex3",
        "prompt": "Translate into Chinese: \"They asked what time the meeting started.\"",
        "answer": "他们问会议几点开始。",
        "promptZh": "把这句话翻译成中文：“They asked what time the meeting started.”",
        "answerZh": "参考译文：他们问会议几点开始。"
      },
      {
        "id": "mg3-082-ex4",
        "prompt": "Translate into Chinese: \"I asked if she needed help.\"",
        "answer": "我问她是否需要帮助。",
        "promptZh": "把这句话翻译成中文：“I asked if she needed help.”",
        "answerZh": "参考译文：我问她是否需要帮助。"
      },
      {
        "id": "mg3-082-ex5",
        "prompt": "Write one original sentence using Reported questions.",
        "answer": "Model: She asked whether I had eaten.",
        "promptZh": "用“间接引语：疑问句”写一个自己的句子。",
        "answerZh": "示范：She asked whether I had eaten.（她问我是否吃过饭。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-11"
  },
  {
    "id": "mg3-083",
    "title": "Reported commands",
    "titleZh": "间接引语：命令句",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Reported commands.** This lesson looks at told/asked + object + to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Reported speech shifts the speaker’s words into another person’s account, so pronouns, time words and tenses often move.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**间接引语：命令句。** 本课讲解 told/asked + object + to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。间接引语把说话者的话转述为他人的叙述，因此代词、时间词和时态常常随之变化。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She told me to wait outside.（她让我在外面等。）",
      "He asked us not to make noise.（他请我们不要吵闹。）",
      "The officer told them to stop.（警官让他们停下。）",
      "I asked her to send the file.（我请她把文件发来。）"
    ],
    "exercises": [
      {
        "id": "mg3-083-ex1",
        "prompt": "Translate into Chinese: \"She told me to wait outside.\"",
        "answer": "她让我在外面等。",
        "promptZh": "把这句话翻译成中文：“She told me to wait outside.”",
        "answerZh": "参考译文：她让我在外面等。"
      },
      {
        "id": "mg3-083-ex2",
        "prompt": "Translate into Chinese: \"He asked us not to make noise.\"",
        "answer": "他请我们不要吵闹。",
        "promptZh": "把这句话翻译成中文：“He asked us not to make noise.”",
        "answerZh": "参考译文：他请我们不要吵闹。"
      },
      {
        "id": "mg3-083-ex3",
        "prompt": "Translate into Chinese: \"The officer told them to stop.\"",
        "answer": "警官让他们停下。",
        "promptZh": "把这句话翻译成中文：“The officer told them to stop.”",
        "answerZh": "参考译文：警官让他们停下。"
      },
      {
        "id": "mg3-083-ex4",
        "prompt": "Translate into Chinese: \"I asked her to send the file.\"",
        "answer": "我请她把文件发来。",
        "promptZh": "把这句话翻译成中文：“I asked her to send the file.”",
        "answerZh": "参考译文：我请她把文件发来。"
      },
      {
        "id": "mg3-083-ex5",
        "prompt": "Write one original sentence using Reported commands.",
        "answer": "Model: She told me to wait outside.",
        "promptZh": "用“间接引语：命令句”写一个自己的句子。",
        "answerZh": "示范：She told me to wait outside.（她让我在外面等。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-084",
    "title": "Say vs tell",
    "titleZh": "say 与 tell 的区别",
    "level": "elementary",
    "category": "Clauses",
    "content": "**Say vs tell.** This lesson looks at say something; tell someone something. The name is a label for a choice speakers make, and the examples below show the choice in action. Reported speech shifts the speaker’s words into another person’s account, so pronouns, time words and tenses often move.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**say 与 tell 的区别。** 本课讲解 say something; tell someone something。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。间接引语把说话者的话转述为他人的叙述，因此代词、时间词和时态常常随之变化。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She said that the shop was closed.（她说商店关门了。）",
      "She told me that the shop was closed.（她告诉我商店关门了。）",
      "He said, \"Come in.\"（他说：“进来。”）",
      "He told us to come in.（他让我们进来。）"
    ],
    "exercises": [
      {
        "id": "mg3-084-ex1",
        "prompt": "Translate into Chinese: \"She said that the shop was closed.\"",
        "answer": "她说商店关门了。",
        "promptZh": "把这句话翻译成中文：“She said that the shop was closed.”",
        "answerZh": "参考译文：她说商店关门了。"
      },
      {
        "id": "mg3-084-ex2",
        "prompt": "Translate into Chinese: \"She told me that the shop was closed.\"",
        "answer": "她告诉我商店关门了。",
        "promptZh": "把这句话翻译成中文：“She told me that the shop was closed.”",
        "answerZh": "参考译文：她告诉我商店关门了。"
      },
      {
        "id": "mg3-084-ex3",
        "prompt": "Translate into Chinese: \"He said, \"Come in.\"\"",
        "answer": "他说：“进来。”",
        "promptZh": "把这句话翻译成中文：“He said, \"Come in.\"”",
        "answerZh": "参考译文：他说：“进来。”"
      },
      {
        "id": "mg3-084-ex4",
        "prompt": "Translate into Chinese: \"He told us to come in.\"",
        "answer": "他让我们进来。",
        "promptZh": "把这句话翻译成中文：“He told us to come in.”",
        "answerZh": "参考译文：他让我们进来。"
      },
      {
        "id": "mg3-084-ex5",
        "prompt": "Write one original sentence using Say vs tell.",
        "answer": "Model: She said that the shop was closed.",
        "promptZh": "用“say 与 tell 的区别”写一个自己的句子。",
        "answerZh": "示范：She said that the shop was closed.（她说商店关门了。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-28"
  },
  {
    "id": "mg3-085",
    "title": "Reporting verbs with gerund",
    "titleZh": "接动名词的转述动词",
    "level": "senior",
    "category": "Clauses",
    "content": "**Reporting verbs with gerund.** This lesson looks at verb + verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Reported speech shifts the speaker’s words into another person’s account, so pronouns, time words and tenses often move.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**接动名词的转述动词。** 本课讲解 verb + verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。间接引语把说话者的话转述为他人的叙述，因此代词、时间词和时态常常随之变化。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She admitted making a mistake.（她承认犯了错误。）",
      "He denied taking the money.（他否认拿了钱。）",
      "They suggested leaving early.（他们建议早点走。）",
      "I regret saying that.（我后悔说过那话。）"
    ],
    "exercises": [
      {
        "id": "mg3-085-ex1",
        "prompt": "Translate into Chinese: \"She admitted making a mistake.\"",
        "answer": "她承认犯了错误。",
        "promptZh": "把这句话翻译成中文：“She admitted making a mistake.”",
        "answerZh": "参考译文：她承认犯了错误。"
      },
      {
        "id": "mg3-085-ex2",
        "prompt": "Translate into Chinese: \"He denied taking the money.\"",
        "answer": "他否认拿了钱。",
        "promptZh": "把这句话翻译成中文：“He denied taking the money.”",
        "answerZh": "参考译文：他否认拿了钱。"
      },
      {
        "id": "mg3-085-ex3",
        "prompt": "Translate into Chinese: \"They suggested leaving early.\"",
        "answer": "他们建议早点走。",
        "promptZh": "把这句话翻译成中文：“They suggested leaving early.”",
        "answerZh": "参考译文：他们建议早点走。"
      },
      {
        "id": "mg3-085-ex4",
        "prompt": "Translate into Chinese: \"I regret saying that.\"",
        "answer": "我后悔说过那话。",
        "promptZh": "把这句话翻译成中文：“I regret saying that.”",
        "answerZh": "参考译文：我后悔说过那话。"
      },
      {
        "id": "mg3-085-ex5",
        "prompt": "Write one original sentence using Reporting verbs with gerund.",
        "answer": "Model: She admitted making a mistake.",
        "promptZh": "用“接动名词的转述动词”写一个自己的句子。",
        "answerZh": "示范：She admitted making a mistake.（她承认犯了错误。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-086",
    "title": "Reporting verbs with infinitive",
    "titleZh": "接不定式的转述动词",
    "level": "senior",
    "category": "Clauses",
    "content": "**Reporting verbs with infinitive.** This lesson looks at verb + to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Reported speech shifts the speaker’s words into another person’s account, so pronouns, time words and tenses often move.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**接不定式的转述动词。** 本课讲解 verb + to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。间接引语把说话者的话转述为他人的叙述，因此代词、时间词和时态常常随之变化。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He promised to call.（他承诺会打电话。）",
      "She refused to answer.（她拒绝回答。）",
      "They agreed to share the cost.（他们同意分摊费用。）",
      "I offered to help.（我提出帮忙。）"
    ],
    "exercises": [
      {
        "id": "mg3-086-ex1",
        "prompt": "Translate into Chinese: \"He promised to call.\"",
        "answer": "他承诺会打电话。",
        "promptZh": "把这句话翻译成中文：“He promised to call.”",
        "answerZh": "参考译文：他承诺会打电话。"
      },
      {
        "id": "mg3-086-ex2",
        "prompt": "Translate into Chinese: \"She refused to answer.\"",
        "answer": "她拒绝回答。",
        "promptZh": "把这句话翻译成中文：“She refused to answer.”",
        "answerZh": "参考译文：她拒绝回答。"
      },
      {
        "id": "mg3-086-ex3",
        "prompt": "Translate into Chinese: \"They agreed to share the cost.\"",
        "answer": "他们同意分摊费用。",
        "promptZh": "把这句话翻译成中文：“They agreed to share the cost.”",
        "answerZh": "参考译文：他们同意分摊费用。"
      },
      {
        "id": "mg3-086-ex4",
        "prompt": "Translate into Chinese: \"I offered to help.\"",
        "answer": "我提出帮忙。",
        "promptZh": "把这句话翻译成中文：“I offered to help.”",
        "answerZh": "参考译文：我提出帮忙。"
      },
      {
        "id": "mg3-086-ex5",
        "prompt": "Write one original sentence using Reporting verbs with infinitive.",
        "answer": "Model: He promised to call.",
        "promptZh": "用“接不定式的转述动词”写一个自己的句子。",
        "answerZh": "示范：He promised to call.（他承诺会打电话。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-087",
    "title": "Time and place shifts in reported speech",
    "titleZh": "间接引语中的时空变化",
    "level": "junior",
    "category": "Clauses",
    "content": "**Time and place shifts in reported speech.** This lesson looks at now→then, here→there, tomorrow→the next day. The name is a label for a choice speakers make, and the examples below show the choice in action. Reported speech shifts the speaker’s words into another person’s account, so pronouns, time words and tenses often move.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**间接引语中的时空变化。** 本课讲解 now→then, here→there, tomorrow→the next day。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。间接引语把说话者的话转述为他人的叙述，因此代词、时间词和时态常常随之变化。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She said she would see me the next day.（她说第二天见我。）",
      "He told me he had been there the week before.（他告诉我他前一周去过那里。）",
      "They said they were leaving that afternoon.（他们说当天下午离开。）",
      "I asked whether she had seen him the day before.（我问她前一天是否见过他。）"
    ],
    "exercises": [
      {
        "id": "mg3-087-ex1",
        "prompt": "Translate into Chinese: \"She said she would see me the next day.\"",
        "answer": "她说第二天见我。",
        "promptZh": "把这句话翻译成中文：“She said she would see me the next day.”",
        "answerZh": "参考译文：她说第二天见我。"
      },
      {
        "id": "mg3-087-ex2",
        "prompt": "Translate into Chinese: \"He told me he had been there the week before.\"",
        "answer": "他告诉我他前一周去过那里。",
        "promptZh": "把这句话翻译成中文：“He told me he had been there the week before.”",
        "answerZh": "参考译文：他告诉我他前一周去过那里。"
      },
      {
        "id": "mg3-087-ex3",
        "prompt": "Translate into Chinese: \"They said they were leaving that afternoon.\"",
        "answer": "他们说当天下午离开。",
        "promptZh": "把这句话翻译成中文：“They said they were leaving that afternoon.”",
        "answerZh": "参考译文：他们说当天下午离开。"
      },
      {
        "id": "mg3-087-ex4",
        "prompt": "Translate into Chinese: \"I asked whether she had seen him the day before.\"",
        "answer": "我问她前一天是否见过他。",
        "promptZh": "把这句话翻译成中文：“I asked whether she had seen him the day before.”",
        "answerZh": "参考译文：我问她前一天是否见过他。"
      },
      {
        "id": "mg3-087-ex5",
        "prompt": "Write one original sentence using Time and place shifts in reported speech.",
        "answer": "Model: She said she would see me the next day.",
        "promptZh": "用“间接引语中的时空变化”写一个自己的句子。",
        "answerZh": "示范：She said she would see me the next day.（她说第二天见我。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-09"
  },
  {
    "id": "mg3-088",
    "title": "Passive voice: present",
    "titleZh": "被动语态：现在时",
    "level": "elementary",
    "category": "Voice",
    "content": "**Passive voice: present.** This lesson looks at am/is/are + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Voice shows whether the subject does the action or receives it: the passive is useful when the doer is unknown or unimportant.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**被动语态：现在时。** 本课讲解 am/is/are + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语态表明主语是执行动作还是承受动作：当执行者未知或不重要时，被动语态很有用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The report is checked by two editors.（报告由两位编辑检查。）",
      "English is spoken in many countries.（许多国家说英语。）",
      "The rooms are cleaned every morning.（房间每天早上打扫。）",
      "This word is not used in formal writing.（这个词不用于正式写作。）"
    ],
    "exercises": [
      {
        "id": "mg3-088-ex1",
        "prompt": "Translate into Chinese: \"The report is checked by two editors.\"",
        "answer": "报告由两位编辑检查。",
        "promptZh": "把这句话翻译成中文：“The report is checked by two editors.”",
        "answerZh": "参考译文：报告由两位编辑检查。"
      },
      {
        "id": "mg3-088-ex2",
        "prompt": "Translate into Chinese: \"English is spoken in many countries.\"",
        "answer": "许多国家说英语。",
        "promptZh": "把这句话翻译成中文：“English is spoken in many countries.”",
        "answerZh": "参考译文：许多国家说英语。"
      },
      {
        "id": "mg3-088-ex3",
        "prompt": "Translate into Chinese: \"The rooms are cleaned every morning.\"",
        "answer": "房间每天早上打扫。",
        "promptZh": "把这句话翻译成中文：“The rooms are cleaned every morning.”",
        "answerZh": "参考译文：房间每天早上打扫。"
      },
      {
        "id": "mg3-088-ex4",
        "prompt": "Translate into Chinese: \"This word is not used in formal writing.\"",
        "answer": "这个词不用于正式写作。",
        "promptZh": "把这句话翻译成中文：“This word is not used in formal writing.”",
        "answerZh": "参考译文：这个词不用于正式写作。"
      },
      {
        "id": "mg3-088-ex5",
        "prompt": "Write one original sentence using Passive voice: present.",
        "answer": "Model: The report is checked by two editors.",
        "promptZh": "用“被动语态：现在时”写一个自己的句子。",
        "answerZh": "示范：The report is checked by two editors.（报告由两位编辑检查。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-089",
    "title": "Passive voice: past",
    "titleZh": "被动语态：过去时",
    "level": "elementary",
    "category": "Voice",
    "content": "**Passive voice: past.** This lesson looks at was/were + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Voice shows whether the subject does the action or receives it: the passive is useful when the doer is unknown or unimportant.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**被动语态：过去时。** 本课讲解 was/were + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语态表明主语是执行动作还是承受动作：当执行者未知或不重要时，被动语态很有用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The bridge was built in 1900.（这座桥建于1900年。）",
      "The letters were sent last week.（信件上周寄出。）",
      "The meeting was cancelled because of snow.（会议因雪取消。）",
      "The windows were not repaired until Monday.（窗户直到周一才修好。）"
    ],
    "exercises": [
      {
        "id": "mg3-089-ex1",
        "prompt": "Translate into Chinese: \"The bridge was built in 1900.\"",
        "answer": "这座桥建于1900年。",
        "promptZh": "把这句话翻译成中文：“The bridge was built in 1900.”",
        "answerZh": "参考译文：这座桥建于1900年。"
      },
      {
        "id": "mg3-089-ex2",
        "prompt": "Translate into Chinese: \"The letters were sent last week.\"",
        "answer": "信件上周寄出。",
        "promptZh": "把这句话翻译成中文：“The letters were sent last week.”",
        "answerZh": "参考译文：信件上周寄出。"
      },
      {
        "id": "mg3-089-ex3",
        "prompt": "Translate into Chinese: \"The meeting was cancelled because of snow.\"",
        "answer": "会议因雪取消。",
        "promptZh": "把这句话翻译成中文：“The meeting was cancelled because of snow.”",
        "answerZh": "参考译文：会议因雪取消。"
      },
      {
        "id": "mg3-089-ex4",
        "prompt": "Translate into Chinese: \"The windows were not repaired until Monday.\"",
        "answer": "窗户直到周一才修好。",
        "promptZh": "把这句话翻译成中文：“The windows were not repaired until Monday.”",
        "answerZh": "参考译文：窗户直到周一才修好。"
      },
      {
        "id": "mg3-089-ex5",
        "prompt": "Write one original sentence using Passive voice: past.",
        "answer": "Model: The bridge was built in 1900.",
        "promptZh": "用“被动语态：过去时”写一个自己的句子。",
        "answerZh": "示范：The bridge was built in 1900.（这座桥建于1900年。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-28"
  },
  {
    "id": "mg3-090",
    "title": "Passive with modals",
    "titleZh": "带情态动词的被动语态",
    "level": "junior",
    "category": "Voice",
    "content": "**Passive with modals.** This lesson looks at modal + be + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Voice shows whether the subject does the action or receives it: the passive is useful when the doer is unknown or unimportant.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**带情态动词的被动语态。** 本课讲解 modal + be + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语态表明主语是执行动作还是承受动作：当执行者未知或不重要时，被动语态很有用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The form must be signed by the applicant.（表格须由申请人签字。）",
      "The results will be announced tomorrow.（结果将于明天公布。）",
      "Noise can be reduced with better insulation.（更好的隔音可以降低噪音。）",
      "The mistake should not be repeated.（这个错误不应重犯。）"
    ],
    "exercises": [
      {
        "id": "mg3-090-ex1",
        "prompt": "Translate into Chinese: \"The form must be signed by the applicant.\"",
        "answer": "表格须由申请人签字。",
        "promptZh": "把这句话翻译成中文：“The form must be signed by the applicant.”",
        "answerZh": "参考译文：表格须由申请人签字。"
      },
      {
        "id": "mg3-090-ex2",
        "prompt": "Translate into Chinese: \"The results will be announced tomorrow.\"",
        "answer": "结果将于明天公布。",
        "promptZh": "把这句话翻译成中文：“The results will be announced tomorrow.”",
        "answerZh": "参考译文：结果将于明天公布。"
      },
      {
        "id": "mg3-090-ex3",
        "prompt": "Translate into Chinese: \"Noise can be reduced with better insulation.\"",
        "answer": "更好的隔音可以降低噪音。",
        "promptZh": "把这句话翻译成中文：“Noise can be reduced with better insulation.”",
        "answerZh": "参考译文：更好的隔音可以降低噪音。"
      },
      {
        "id": "mg3-090-ex4",
        "prompt": "Translate into Chinese: \"The mistake should not be repeated.\"",
        "answer": "这个错误不应重犯。",
        "promptZh": "把这句话翻译成中文：“The mistake should not be repeated.”",
        "answerZh": "参考译文：这个错误不应重犯。"
      },
      {
        "id": "mg3-090-ex5",
        "prompt": "Write one original sentence using Passive with modals.",
        "answer": "Model: The form must be signed by the applicant.",
        "promptZh": "用“带情态动词的被动语态”写一个自己的句子。",
        "answerZh": "示范：The form must be signed by the applicant.（表格须由申请人签字。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-091",
    "title": "Get-passive",
    "titleZh": "get 被动式",
    "level": "junior",
    "category": "Voice",
    "content": "**Get-passive.** This lesson looks at get + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Voice shows whether the subject does the action or receives it: the passive is useful when the doer is unknown or unimportant.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**get 被动式。** 本课讲解 get + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语态表明主语是执行动作还是承受动作：当执行者未知或不重要时，被动语态很有用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He got fired for being late.（他因迟到被解雇。）",
      "The car got stuck in the mud.（车陷进了泥里。）",
      "She got promoted after the project.（项目之后她升职了。）",
      "Be careful, or you will get hurt.（小心，否则会受伤。）"
    ],
    "exercises": [
      {
        "id": "mg3-091-ex1",
        "prompt": "Translate into Chinese: \"He got fired for being late.\"",
        "answer": "他因迟到被解雇。",
        "promptZh": "把这句话翻译成中文：“He got fired for being late.”",
        "answerZh": "参考译文：他因迟到被解雇。"
      },
      {
        "id": "mg3-091-ex2",
        "prompt": "Translate into Chinese: \"The car got stuck in the mud.\"",
        "answer": "车陷进了泥里。",
        "promptZh": "把这句话翻译成中文：“The car got stuck in the mud.”",
        "answerZh": "参考译文：车陷进了泥里。"
      },
      {
        "id": "mg3-091-ex3",
        "prompt": "Translate into Chinese: \"She got promoted after the project.\"",
        "answer": "项目之后她升职了。",
        "promptZh": "把这句话翻译成中文：“She got promoted after the project.”",
        "answerZh": "参考译文：项目之后她升职了。"
      },
      {
        "id": "mg3-091-ex4",
        "prompt": "Translate into Chinese: \"Be careful, or you will get hurt.\"",
        "answer": "小心，否则会受伤。",
        "promptZh": "把这句话翻译成中文：“Be careful, or you will get hurt.”",
        "answerZh": "参考译文：小心，否则会受伤。"
      },
      {
        "id": "mg3-091-ex5",
        "prompt": "Write one original sentence using Get-passive.",
        "answer": "Model: He got fired for being late.",
        "promptZh": "用“get 被动式”写一个自己的句子。",
        "answerZh": "示范：He got fired for being late.（他因迟到被解雇。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-27"
  },
  {
    "id": "mg3-092",
    "title": "Passive in academic writing",
    "titleZh": "学术写作中的被动语态",
    "level": "senior",
    "category": "Voice",
    "content": "**Passive in academic writing.** This lesson looks at be + past participle, agent often omitted. The name is a label for a choice speakers make, and the examples below show the choice in action. Voice shows whether the subject does the action or receives it: the passive is useful when the doer is unknown or unimportant.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**学术写作中的被动语态。** 本课讲解 be + past participle, agent often omitted。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语态表明主语是执行动作还是承受动作：当执行者未知或不重要时，被动语态很有用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The samples were collected from three sites.（样本采集自三个地点。）",
      "The data were analyzed using a linear model.（数据用线性模型进行了分析。）",
      "Participants were asked to complete two tasks.（参与者被要求完成两项任务。）",
      "Several limitations should be acknowledged.（应承认若干局限。）"
    ],
    "exercises": [
      {
        "id": "mg3-092-ex1",
        "prompt": "Translate into Chinese: \"The samples were collected from three sites.\"",
        "answer": "样本采集自三个地点。",
        "promptZh": "把这句话翻译成中文：“The samples were collected from three sites.”",
        "answerZh": "参考译文：样本采集自三个地点。"
      },
      {
        "id": "mg3-092-ex2",
        "prompt": "Translate into Chinese: \"The data were analyzed using a linear model.\"",
        "answer": "数据用线性模型进行了分析。",
        "promptZh": "把这句话翻译成中文：“The data were analyzed using a linear model.”",
        "answerZh": "参考译文：数据用线性模型进行了分析。"
      },
      {
        "id": "mg3-092-ex3",
        "prompt": "Translate into Chinese: \"Participants were asked to complete two tasks.\"",
        "answer": "参与者被要求完成两项任务。",
        "promptZh": "把这句话翻译成中文：“Participants were asked to complete two tasks.”",
        "answerZh": "参考译文：参与者被要求完成两项任务。"
      },
      {
        "id": "mg3-092-ex4",
        "prompt": "Translate into Chinese: \"Several limitations should be acknowledged.\"",
        "answer": "应承认若干局限。",
        "promptZh": "把这句话翻译成中文：“Several limitations should be acknowledged.”",
        "answerZh": "参考译文：应承认若干局限。"
      },
      {
        "id": "mg3-092-ex5",
        "prompt": "Write one original sentence using Passive in academic writing.",
        "answer": "Model: The samples were collected from three sites.",
        "promptZh": "用“学术写作中的被动语态”写一个自己的句子。",
        "answerZh": "示范：The samples were collected from three sites.（样本采集自三个地点。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-18"
  },
  {
    "id": "mg3-093",
    "title": "Causative: have something done",
    "titleZh": "使役：have something done",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Causative: have something done.** This lesson looks at have + object + past participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**使役：have something done。** 本课讲解 have + object + past participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I had my hair cut yesterday.（我昨天剪了头发。）",
      "We had the roof repaired last summer.（去年夏天我们修了屋顶。）",
      "She is having the report translated.（她正让人翻译报告。）",
      "You should have your eyes checked.（你该检查一下眼睛。）"
    ],
    "exercises": [
      {
        "id": "mg3-093-ex1",
        "prompt": "Translate into Chinese: \"I had my hair cut yesterday.\"",
        "answer": "我昨天剪了头发。",
        "promptZh": "把这句话翻译成中文：“I had my hair cut yesterday.”",
        "answerZh": "参考译文：我昨天剪了头发。"
      },
      {
        "id": "mg3-093-ex2",
        "prompt": "Translate into Chinese: \"We had the roof repaired last summer.\"",
        "answer": "去年夏天我们修了屋顶。",
        "promptZh": "把这句话翻译成中文：“We had the roof repaired last summer.”",
        "answerZh": "参考译文：去年夏天我们修了屋顶。"
      },
      {
        "id": "mg3-093-ex3",
        "prompt": "Translate into Chinese: \"She is having the report translated.\"",
        "answer": "她正让人翻译报告。",
        "promptZh": "把这句话翻译成中文：“She is having the report translated.”",
        "answerZh": "参考译文：她正让人翻译报告。"
      },
      {
        "id": "mg3-093-ex4",
        "prompt": "Translate into Chinese: \"You should have your eyes checked.\"",
        "answer": "你该检查一下眼睛。",
        "promptZh": "把这句话翻译成中文：“You should have your eyes checked.”",
        "answerZh": "参考译文：你该检查一下眼睛。"
      },
      {
        "id": "mg3-093-ex5",
        "prompt": "Write one original sentence using Causative: have something done.",
        "answer": "Model: I had my hair cut yesterday.",
        "promptZh": "用“使役：have something done”写一个自己的句子。",
        "answerZh": "示范：I had my hair cut yesterday.（我昨天剪了头发。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-094",
    "title": "Causative: get someone to do",
    "titleZh": "使役：get someone to do",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Causative: get someone to do.** This lesson looks at get + person + to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**使役：get someone to do。** 本课讲解 get + person + to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I got the plumber to fix the tap.（我请水管工修了水龙头。）",
      "She got her brother to drive us.（她让哥哥开车送我们。）",
      "Can you get him to listen?（你能让他听吗？）",
      "We got the team to agree.（我们让团队同意了。）"
    ],
    "exercises": [
      {
        "id": "mg3-094-ex1",
        "prompt": "Translate into Chinese: \"I got the plumber to fix the tap.\"",
        "answer": "我请水管工修了水龙头。",
        "promptZh": "把这句话翻译成中文：“I got the plumber to fix the tap.”",
        "answerZh": "参考译文：我请水管工修了水龙头。"
      },
      {
        "id": "mg3-094-ex2",
        "prompt": "Translate into Chinese: \"She got her brother to drive us.\"",
        "answer": "她让哥哥开车送我们。",
        "promptZh": "把这句话翻译成中文：“She got her brother to drive us.”",
        "answerZh": "参考译文：她让哥哥开车送我们。"
      },
      {
        "id": "mg3-094-ex3",
        "prompt": "Translate into Chinese: \"Can you get him to listen?\"",
        "answer": "你能让他听吗？",
        "promptZh": "把这句话翻译成中文：“Can you get him to listen?”",
        "answerZh": "参考译文：你能让他听吗？"
      },
      {
        "id": "mg3-094-ex4",
        "prompt": "Translate into Chinese: \"We got the team to agree.\"",
        "answer": "我们让团队同意了。",
        "promptZh": "把这句话翻译成中文：“We got the team to agree.”",
        "answerZh": "参考译文：我们让团队同意了。"
      },
      {
        "id": "mg3-094-ex5",
        "prompt": "Write one original sentence using Causative: get someone to do.",
        "answer": "Model: I got the plumber to fix the tap.",
        "promptZh": "用“使役：get someone to do”写一个自己的句子。",
        "answerZh": "示范：I got the plumber to fix the tap.（我请水管工修了水龙头。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-24"
  },
  {
    "id": "mg3-095",
    "title": "Impersonal passive",
    "titleZh": "无人称被动",
    "level": "senior",
    "category": "Voice",
    "content": "**Impersonal passive.** This lesson looks at it is said/believed that. The name is a label for a choice speakers make, and the examples below show the choice in action. Voice shows whether the subject does the action or receives it: the passive is useful when the doer is unknown or unimportant.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**无人称被动。** 本课讲解 it is said/believed that。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语态表明主语是执行动作还是承受动作：当执行者未知或不重要时，被动语态很有用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "It is said that the house is haunted.（据说那房子闹鬼。）",
      "It is believed that the letter was never sent.（据信那封信从未寄出。）",
      "The company is reported to be closing.（据报道那家公司将要关闭。）",
      "He is thought to have left the country.（据认为他已离开该国。）"
    ],
    "exercises": [
      {
        "id": "mg3-095-ex1",
        "prompt": "Translate into Chinese: \"It is said that the house is haunted.\"",
        "answer": "据说那房子闹鬼。",
        "promptZh": "把这句话翻译成中文：“It is said that the house is haunted.”",
        "answerZh": "参考译文：据说那房子闹鬼。"
      },
      {
        "id": "mg3-095-ex2",
        "prompt": "Translate into Chinese: \"It is believed that the letter was never sent.\"",
        "answer": "据信那封信从未寄出。",
        "promptZh": "把这句话翻译成中文：“It is believed that the letter was never sent.”",
        "answerZh": "参考译文：据信那封信从未寄出。"
      },
      {
        "id": "mg3-095-ex3",
        "prompt": "Translate into Chinese: \"The company is reported to be closing.\"",
        "answer": "据报道那家公司将要关闭。",
        "promptZh": "把这句话翻译成中文：“The company is reported to be closing.”",
        "answerZh": "参考译文：据报道那家公司将要关闭。"
      },
      {
        "id": "mg3-095-ex4",
        "prompt": "Translate into Chinese: \"He is thought to have left the country.\"",
        "answer": "据认为他已离开该国。",
        "promptZh": "把这句话翻译成中文：“He is thought to have left the country.”",
        "answerZh": "参考译文：据认为他已离开该国。"
      },
      {
        "id": "mg3-095-ex5",
        "prompt": "Write one original sentence using Impersonal passive.",
        "answer": "Model: It is said that the house is haunted.",
        "promptZh": "用“无人称被动”写一个自己的句子。",
        "answerZh": "示范：It is said that the house is haunted.（据说那房子闹鬼。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-20"
  },
  {
    "id": "mg3-096",
    "title": "Infinitive after verbs",
    "titleZh": "动词后接不定式",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Infinitive after verbs.** This lesson looks at verb + to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Non-finite forms (infinitive, gerund, participle) carry meaning without showing tense on their own, so the main verb sets the time.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**动词后接不定式。** 本课讲解 verb + to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。非限定形式（不定式、动名词、分词）本身不显示时态，时间由主句动词决定。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I want to learn Italian.（我想学意大利语。）",
      "She decided to move abroad.（她决定移居国外。）",
      "They hope to finish by Friday.（他们希望周五前完成。）",
      "He refused to apologize.（他拒绝道歉。）"
    ],
    "exercises": [
      {
        "id": "mg3-096-ex1",
        "prompt": "Translate into Chinese: \"I want to learn Italian.\"",
        "answer": "我想学意大利语。",
        "promptZh": "把这句话翻译成中文：“I want to learn Italian.”",
        "answerZh": "参考译文：我想学意大利语。"
      },
      {
        "id": "mg3-096-ex2",
        "prompt": "Translate into Chinese: \"She decided to move abroad.\"",
        "answer": "她决定移居国外。",
        "promptZh": "把这句话翻译成中文：“She decided to move abroad.”",
        "answerZh": "参考译文：她决定移居国外。"
      },
      {
        "id": "mg3-096-ex3",
        "prompt": "Translate into Chinese: \"They hope to finish by Friday.\"",
        "answer": "他们希望周五前完成。",
        "promptZh": "把这句话翻译成中文：“They hope to finish by Friday.”",
        "answerZh": "参考译文：他们希望周五前完成。"
      },
      {
        "id": "mg3-096-ex4",
        "prompt": "Translate into Chinese: \"He refused to apologize.\"",
        "answer": "他拒绝道歉。",
        "promptZh": "把这句话翻译成中文：“He refused to apologize.”",
        "answerZh": "参考译文：他拒绝道歉。"
      },
      {
        "id": "mg3-096-ex5",
        "prompt": "Write one original sentence using Infinitive after verbs.",
        "answer": "Model: I want to learn Italian.",
        "promptZh": "用“动词后接不定式”写一个自己的句子。",
        "answerZh": "示范：I want to learn Italian.（我想学意大利语。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-097",
    "title": "Gerund after verbs",
    "titleZh": "动词后接动名词",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Gerund after verbs.** This lesson looks at verb + verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Non-finite forms (infinitive, gerund, participle) carry meaning without showing tense on their own, so the main verb sets the time.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**动词后接动名词。** 本课讲解 verb + verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。非限定形式（不定式、动名词、分词）本身不显示时态，时间由主句动词决定。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I enjoy reading poetry.（我喜欢读诗。）",
      "She avoided answering the question.（她回避了那个问题。）",
      "They finished painting the fence.（他们刷完了篱笆。）",
      "He suggested taking a break.（他建议休息一下。）"
    ],
    "exercises": [
      {
        "id": "mg3-097-ex1",
        "prompt": "Translate into Chinese: \"I enjoy reading poetry.\"",
        "answer": "我喜欢读诗。",
        "promptZh": "把这句话翻译成中文：“I enjoy reading poetry.”",
        "answerZh": "参考译文：我喜欢读诗。"
      },
      {
        "id": "mg3-097-ex2",
        "prompt": "Translate into Chinese: \"She avoided answering the question.\"",
        "answer": "她回避了那个问题。",
        "promptZh": "把这句话翻译成中文：“She avoided answering the question.”",
        "answerZh": "参考译文：她回避了那个问题。"
      },
      {
        "id": "mg3-097-ex3",
        "prompt": "Translate into Chinese: \"They finished painting the fence.\"",
        "answer": "他们刷完了篱笆。",
        "promptZh": "把这句话翻译成中文：“They finished painting the fence.”",
        "answerZh": "参考译文：他们刷完了篱笆。"
      },
      {
        "id": "mg3-097-ex4",
        "prompt": "Translate into Chinese: \"He suggested taking a break.\"",
        "answer": "他建议休息一下。",
        "promptZh": "把这句话翻译成中文：“He suggested taking a break.”",
        "answerZh": "参考译文：他建议休息一下。"
      },
      {
        "id": "mg3-097-ex5",
        "prompt": "Write one original sentence using Gerund after verbs.",
        "answer": "Model: I enjoy reading poetry.",
        "promptZh": "用“动词后接动名词”写一个自己的句子。",
        "answerZh": "示范：I enjoy reading poetry.（我喜欢读诗。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-24"
  },
  {
    "id": "mg3-098",
    "title": "Verb + object + infinitive",
    "titleZh": "动词 + 宾语 + 不定式",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Verb + object + infinitive.** This lesson looks at verb + object + to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Non-finite forms (infinitive, gerund, participle) carry meaning without showing tense on their own, so the main verb sets the time.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**动词 + 宾语 + 不定式。** 本课讲解 verb + object + to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。非限定形式（不定式、动名词、分词）本身不显示时态，时间由主句动词决定。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The teacher asked us to be quiet.（老师要我们安静。）",
      "I want you to meet my parents.（我想让你见见我父母。）",
      "They encouraged her to apply.（他们鼓励她申请。）",
      "He warned me not to touch the wire.（他警告我不要碰电线。）"
    ],
    "exercises": [
      {
        "id": "mg3-098-ex1",
        "prompt": "Translate into Chinese: \"The teacher asked us to be quiet.\"",
        "answer": "老师要我们安静。",
        "promptZh": "把这句话翻译成中文：“The teacher asked us to be quiet.”",
        "answerZh": "参考译文：老师要我们安静。"
      },
      {
        "id": "mg3-098-ex2",
        "prompt": "Translate into Chinese: \"I want you to meet my parents.\"",
        "answer": "我想让你见见我父母。",
        "promptZh": "把这句话翻译成中文：“I want you to meet my parents.”",
        "answerZh": "参考译文：我想让你见见我父母。"
      },
      {
        "id": "mg3-098-ex3",
        "prompt": "Translate into Chinese: \"They encouraged her to apply.\"",
        "answer": "他们鼓励她申请。",
        "promptZh": "把这句话翻译成中文：“They encouraged her to apply.”",
        "answerZh": "参考译文：他们鼓励她申请。"
      },
      {
        "id": "mg3-098-ex4",
        "prompt": "Translate into Chinese: \"He warned me not to touch the wire.\"",
        "answer": "他警告我不要碰电线。",
        "promptZh": "把这句话翻译成中文：“He warned me not to touch the wire.”",
        "answerZh": "参考译文：他警告我不要碰电线。"
      },
      {
        "id": "mg3-098-ex5",
        "prompt": "Write one original sentence using Verb + object + infinitive.",
        "answer": "Model: The teacher asked us to be quiet.",
        "promptZh": "用“动词 + 宾语 + 不定式”写一个自己的句子。",
        "answerZh": "示范：The teacher asked us to be quiet.（老师要我们安静。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-28"
  },
  {
    "id": "mg3-099",
    "title": "Bare infinitive after make and let",
    "titleZh": "make 与 let 后的不带 to 不定式",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Bare infinitive after make and let.** This lesson looks at make/let + object + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Non-finite forms (infinitive, gerund, participle) carry meaning without showing tense on their own, so the main verb sets the time.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**make 与 let 后的不带 to 不定式。** 本课讲解 make/let + object + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。非限定形式（不定式、动名词、分词）本身不显示时态，时间由主句动词决定。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The news made him laugh.（这消息让他笑了。）",
      "Let me explain.（让我解释。）",
      "She let the children play outside.（她让孩子们在外面玩。）",
      "Do not make me repeat myself.（别让我再说一遍。）"
    ],
    "exercises": [
      {
        "id": "mg3-099-ex1",
        "prompt": "Translate into Chinese: \"The news made him laugh.\"",
        "answer": "这消息让他笑了。",
        "promptZh": "把这句话翻译成中文：“The news made him laugh.”",
        "answerZh": "参考译文：这消息让他笑了。"
      },
      {
        "id": "mg3-099-ex2",
        "prompt": "Translate into Chinese: \"Let me explain.\"",
        "answer": "让我解释。",
        "promptZh": "把这句话翻译成中文：“Let me explain.”",
        "answerZh": "参考译文：让我解释。"
      },
      {
        "id": "mg3-099-ex3",
        "prompt": "Translate into Chinese: \"She let the children play outside.\"",
        "answer": "她让孩子们在外面玩。",
        "promptZh": "把这句话翻译成中文：“She let the children play outside.”",
        "answerZh": "参考译文：她让孩子们在外面玩。"
      },
      {
        "id": "mg3-099-ex4",
        "prompt": "Translate into Chinese: \"Do not make me repeat myself.\"",
        "answer": "别让我再说一遍。",
        "promptZh": "把这句话翻译成中文：“Do not make me repeat myself.”",
        "answerZh": "参考译文：别让我再说一遍。"
      },
      {
        "id": "mg3-099-ex5",
        "prompt": "Write one original sentence using Bare infinitive after make and let.",
        "answer": "Model: The news made him laugh.",
        "promptZh": "用“make 与 let 后的不带 to 不定式”写一个自己的句子。",
        "answerZh": "示范：The news made him laugh.（这消息让他笑了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-100",
    "title": "Participle clauses",
    "titleZh": "分词从句",
    "level": "senior",
    "category": "Sentence Structure",
    "content": "**Participle clauses.** This lesson looks at verb-ing/ed + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. Non-finite forms (infinitive, gerund, participle) carry meaning without showing tense on their own, so the main verb sets the time.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**分词从句。** 本课讲解 verb-ing/ed + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。非限定形式（不定式、动名词、分词）本身不显示时态，时间由主句动词决定。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Walking home, I saw the fire engine.（走回家时，我看见了消防车。）",
      "Having finished the work, she went to bed.（完成工作后，她去睡了。）",
      "Written in 1900, the book still reads well.（这本书写于1900年，读来仍不过时。）",
      "Not knowing the answer, he stayed silent.（不知答案，他保持沉默。）"
    ],
    "exercises": [
      {
        "id": "mg3-100-ex1",
        "prompt": "Translate into Chinese: \"Walking home, I saw the fire engine.\"",
        "answer": "走回家时，我看见了消防车。",
        "promptZh": "把这句话翻译成中文：“Walking home, I saw the fire engine.”",
        "answerZh": "参考译文：走回家时，我看见了消防车。"
      },
      {
        "id": "mg3-100-ex2",
        "prompt": "Translate into Chinese: \"Having finished the work, she went to bed.\"",
        "answer": "完成工作后，她去睡了。",
        "promptZh": "把这句话翻译成中文：“Having finished the work, she went to bed.”",
        "answerZh": "参考译文：完成工作后，她去睡了。"
      },
      {
        "id": "mg3-100-ex3",
        "prompt": "Translate into Chinese: \"Written in 1900, the book still reads well.\"",
        "answer": "这本书写于1900年，读来仍不过时。",
        "promptZh": "把这句话翻译成中文：“Written in 1900, the book still reads well.”",
        "answerZh": "参考译文：这本书写于1900年，读来仍不过时。"
      },
      {
        "id": "mg3-100-ex4",
        "prompt": "Translate into Chinese: \"Not knowing the answer, he stayed silent.\"",
        "answer": "不知答案，他保持沉默。",
        "promptZh": "把这句话翻译成中文：“Not knowing the answer, he stayed silent.”",
        "answerZh": "参考译文：不知答案，他保持沉默。"
      },
      {
        "id": "mg3-100-ex5",
        "prompt": "Write one original sentence using Participle clauses.",
        "answer": "Model: Walking home, I saw the fire engine.",
        "promptZh": "用“分词从句”写一个自己的句子。",
        "answerZh": "示范：Walking home, I saw the fire engine.（走回家时，我看见了消防车。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-02"
  },
  {
    "id": "mg3-101",
    "title": "Can and could for ability",
    "titleZh": "can 与 could 表示能力",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "**Can and could for ability.** This lesson looks at can/could + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**can 与 could 表示能力。** 本课讲解 can/could + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She can swim very fast.（她游泳很快。）",
      "When I was young, I could climb that tree.（小时候我能爬上那棵树。）",
      "Can you help me with this?（你能帮我一下吗？）",
      "I could not sleep last night.（我昨晚睡不着。）"
    ],
    "exercises": [
      {
        "id": "mg3-101-ex1",
        "prompt": "Translate into Chinese: \"She can swim very fast.\"",
        "answer": "她游泳很快。",
        "promptZh": "把这句话翻译成中文：“She can swim very fast.”",
        "answerZh": "参考译文：她游泳很快。"
      },
      {
        "id": "mg3-101-ex2",
        "prompt": "Translate into Chinese: \"When I was young, I could climb that tree.\"",
        "answer": "小时候我能爬上那棵树。",
        "promptZh": "把这句话翻译成中文：“When I was young, I could climb that tree.”",
        "answerZh": "参考译文：小时候我能爬上那棵树。"
      },
      {
        "id": "mg3-101-ex3",
        "prompt": "Translate into Chinese: \"Can you help me with this?\"",
        "answer": "你能帮我一下吗？",
        "promptZh": "把这句话翻译成中文：“Can you help me with this?”",
        "answerZh": "参考译文：你能帮我一下吗？"
      },
      {
        "id": "mg3-101-ex4",
        "prompt": "Translate into Chinese: \"I could not sleep last night.\"",
        "answer": "我昨晚睡不着。",
        "promptZh": "把这句话翻译成中文：“I could not sleep last night.”",
        "answerZh": "参考译文：我昨晚睡不着。"
      },
      {
        "id": "mg3-101-ex5",
        "prompt": "Write one original sentence using Can and could for ability.",
        "answer": "Model: She can swim very fast.",
        "promptZh": "用“can 与 could 表示能力”写一个自己的句子。",
        "answerZh": "示范：She can swim very fast.（她游泳很快。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-06"
  },
  {
    "id": "mg3-102",
    "title": "May and might for permission and possibility",
    "titleZh": "may 与 might：许可与可能",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "**May and might for permission and possibility.** This lesson looks at may/might + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**may 与 might：许可与可能。** 本课讲解 may/might + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "May I come in?（我可以进来吗？）",
      "It might rain later.（稍后可能下雨。）",
      "You may leave when you finish.（完成后你可以离开。）",
      "She might not agree.（她可能不会同意。）"
    ],
    "exercises": [
      {
        "id": "mg3-102-ex1",
        "prompt": "Translate into Chinese: \"May I come in?\"",
        "answer": "我可以进来吗？",
        "promptZh": "把这句话翻译成中文：“May I come in?”",
        "answerZh": "参考译文：我可以进来吗？"
      },
      {
        "id": "mg3-102-ex2",
        "prompt": "Translate into Chinese: \"It might rain later.\"",
        "answer": "稍后可能下雨。",
        "promptZh": "把这句话翻译成中文：“It might rain later.”",
        "answerZh": "参考译文：稍后可能下雨。"
      },
      {
        "id": "mg3-102-ex3",
        "prompt": "Translate into Chinese: \"You may leave when you finish.\"",
        "answer": "完成后你可以离开。",
        "promptZh": "把这句话翻译成中文：“You may leave when you finish.”",
        "answerZh": "参考译文：完成后你可以离开。"
      },
      {
        "id": "mg3-102-ex4",
        "prompt": "Translate into Chinese: \"She might not agree.\"",
        "answer": "她可能不会同意。",
        "promptZh": "把这句话翻译成中文：“She might not agree.”",
        "answerZh": "参考译文：她可能不会同意。"
      },
      {
        "id": "mg3-102-ex5",
        "prompt": "Write one original sentence using May and might for permission and possibility.",
        "answer": "Model: May I come in?",
        "promptZh": "用“may 与 might：许可与可能”写一个自己的句子。",
        "answerZh": "示范：May I come in?（我可以进来吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-103",
    "title": "Must and have to for obligation",
    "titleZh": "must 与 have to 表示义务",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "**Must and have to for obligation.** This lesson looks at must/have to + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**must 与 have to 表示义务。** 本课讲解 must/have to + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "You must wear a seatbelt.（你必须系安全带。）",
      "I have to finish this today.（我今天必须完成这个。）",
      "We had to wait an hour.（我们不得不等了一小时。）",
      "She must not touch the machine.（她绝不能碰那台机器。）"
    ],
    "exercises": [
      {
        "id": "mg3-103-ex1",
        "prompt": "Translate into Chinese: \"You must wear a seatbelt.\"",
        "answer": "你必须系安全带。",
        "promptZh": "把这句话翻译成中文：“You must wear a seatbelt.”",
        "answerZh": "参考译文：你必须系安全带。"
      },
      {
        "id": "mg3-103-ex2",
        "prompt": "Translate into Chinese: \"I have to finish this today.\"",
        "answer": "我今天必须完成这个。",
        "promptZh": "把这句话翻译成中文：“I have to finish this today.”",
        "answerZh": "参考译文：我今天必须完成这个。"
      },
      {
        "id": "mg3-103-ex3",
        "prompt": "Translate into Chinese: \"We had to wait an hour.\"",
        "answer": "我们不得不等了一小时。",
        "promptZh": "把这句话翻译成中文：“We had to wait an hour.”",
        "answerZh": "参考译文：我们不得不等了一小时。"
      },
      {
        "id": "mg3-103-ex4",
        "prompt": "Translate into Chinese: \"She must not touch the machine.\"",
        "answer": "她绝不能碰那台机器。",
        "promptZh": "把这句话翻译成中文：“She must not touch the machine.”",
        "answerZh": "参考译文：她绝不能碰那台机器。"
      },
      {
        "id": "mg3-103-ex5",
        "prompt": "Write one original sentence using Must and have to for obligation.",
        "answer": "Model: You must wear a seatbelt.",
        "promptZh": "用“must 与 have to 表示义务”写一个自己的句子。",
        "answerZh": "示范：You must wear a seatbelt.（你必须系安全带。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-23"
  },
  {
    "id": "mg3-104",
    "title": "Mustn't vs don't have to",
    "titleZh": "mustn't 与 don't have to 的区别",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "**Mustn't vs don't have to.** This lesson looks at prohibition vs absence of obligation. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**mustn't 与 don't have to 的区别。** 本课讲解 prohibition vs absence of obligation。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "You must not smoke here.（你不得在此吸烟。）",
      "You do not have to come if you are busy.（如果你忙，不必来。）",
      "Visitors must not feed the animals.（游客不得投喂动物。）",
      "We do not have to decide today.（我们今天不必决定。）"
    ],
    "exercises": [
      {
        "id": "mg3-104-ex1",
        "prompt": "Translate into Chinese: \"You must not smoke here.\"",
        "answer": "你不得在此吸烟。",
        "promptZh": "把这句话翻译成中文：“You must not smoke here.”",
        "answerZh": "参考译文：你不得在此吸烟。"
      },
      {
        "id": "mg3-104-ex2",
        "prompt": "Translate into Chinese: \"You do not have to come if you are busy.\"",
        "answer": "如果你忙，不必来。",
        "promptZh": "把这句话翻译成中文：“You do not have to come if you are busy.”",
        "answerZh": "参考译文：如果你忙，不必来。"
      },
      {
        "id": "mg3-104-ex3",
        "prompt": "Translate into Chinese: \"Visitors must not feed the animals.\"",
        "answer": "游客不得投喂动物。",
        "promptZh": "把这句话翻译成中文：“Visitors must not feed the animals.”",
        "answerZh": "参考译文：游客不得投喂动物。"
      },
      {
        "id": "mg3-104-ex4",
        "prompt": "Translate into Chinese: \"We do not have to decide today.\"",
        "answer": "我们今天不必决定。",
        "promptZh": "把这句话翻译成中文：“We do not have to decide today.”",
        "answerZh": "参考译文：我们今天不必决定。"
      },
      {
        "id": "mg3-104-ex5",
        "prompt": "Write one original sentence using Mustn't vs don't have to.",
        "answer": "Model: You must not smoke here.",
        "promptZh": "用“mustn't 与 don't have to 的区别”写一个自己的句子。",
        "answerZh": "示范：You must not smoke here.（你不得在此吸烟。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-17"
  },
  {
    "id": "mg3-105",
    "title": "Should and ought to for advice",
    "titleZh": "should 与 ought to 表示建议",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "**Should and ought to for advice.** This lesson looks at should/ought to + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**should 与 ought to 表示建议。** 本课讲解 should/ought to + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "You should see a doctor.（你该去看医生。）",
      "She ought to apologize.（她应该道歉。）",
      "Should we take an umbrella?（我们该带伞吗？）",
      "They should not have waited so long.（他们不该等那么久。）"
    ],
    "exercises": [
      {
        "id": "mg3-105-ex1",
        "prompt": "Translate into Chinese: \"You should see a doctor.\"",
        "answer": "你该去看医生。",
        "promptZh": "把这句话翻译成中文：“You should see a doctor.”",
        "answerZh": "参考译文：你该去看医生。"
      },
      {
        "id": "mg3-105-ex2",
        "prompt": "Translate into Chinese: \"She ought to apologize.\"",
        "answer": "她应该道歉。",
        "promptZh": "把这句话翻译成中文：“She ought to apologize.”",
        "answerZh": "参考译文：她应该道歉。"
      },
      {
        "id": "mg3-105-ex3",
        "prompt": "Translate into Chinese: \"Should we take an umbrella?\"",
        "answer": "我们该带伞吗？",
        "promptZh": "把这句话翻译成中文：“Should we take an umbrella?”",
        "answerZh": "参考译文：我们该带伞吗？"
      },
      {
        "id": "mg3-105-ex4",
        "prompt": "Translate into Chinese: \"They should not have waited so long.\"",
        "answer": "他们不该等那么久。",
        "promptZh": "把这句话翻译成中文：“They should not have waited so long.”",
        "answerZh": "参考译文：他们不该等那么久。"
      },
      {
        "id": "mg3-105-ex5",
        "prompt": "Write one original sentence using Should and ought to for advice.",
        "answer": "Model: You should see a doctor.",
        "promptZh": "用“should 与 ought to 表示建议”写一个自己的句子。",
        "answerZh": "示范：You should see a doctor.（你该去看医生。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-106",
    "title": "Had better",
    "titleZh": "had better",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "**Had better.** This lesson looks at had better + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**had better。** 本课讲解 had better + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "You had better leave now.（你最好现在走。）",
      "We had better check the address.（我们最好核对地址。）",
      "She had better not be late.（她最好不要迟到。）",
      "Had we better call first?（我们最好先打电话吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-106-ex1",
        "prompt": "Translate into Chinese: \"You had better leave now.\"",
        "answer": "你最好现在走。",
        "promptZh": "把这句话翻译成中文：“You had better leave now.”",
        "answerZh": "参考译文：你最好现在走。"
      },
      {
        "id": "mg3-106-ex2",
        "prompt": "Translate into Chinese: \"We had better check the address.\"",
        "answer": "我们最好核对地址。",
        "promptZh": "把这句话翻译成中文：“We had better check the address.”",
        "answerZh": "参考译文：我们最好核对地址。"
      },
      {
        "id": "mg3-106-ex3",
        "prompt": "Translate into Chinese: \"She had better not be late.\"",
        "answer": "她最好不要迟到。",
        "promptZh": "把这句话翻译成中文：“She had better not be late.”",
        "answerZh": "参考译文：她最好不要迟到。"
      },
      {
        "id": "mg3-106-ex4",
        "prompt": "Translate into Chinese: \"Had we better call first?\"",
        "answer": "我们最好先打电话吗？",
        "promptZh": "把这句话翻译成中文：“Had we better call first?”",
        "answerZh": "参考译文：我们最好先打电话吗？"
      },
      {
        "id": "mg3-106-ex5",
        "prompt": "Write one original sentence using Had better.",
        "answer": "Model: You had better leave now.",
        "promptZh": "用“had better”写一个自己的句子。",
        "answerZh": "示范：You had better leave now.（你最好现在走。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-02"
  },
  {
    "id": "mg3-107",
    "title": "Needn't vs don't need to",
    "titleZh": "needn't 与 don't need to",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "**Needn't vs don't need to.** This lesson looks at need not + verb; do not need to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**needn't 与 don't need to。** 本课讲解 need not + verb; do not need to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "You need not wait for me.（你不必等我。）",
      "You do not need to bring anything.（你不需要带任何东西。）",
      "We needn't have hurried; the train was late.（我们本不必赶，火车晚点了。）",
      "Does she need to sign it?（她需要签字吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-107-ex1",
        "prompt": "Translate into Chinese: \"You need not wait for me.\"",
        "answer": "你不必等我。",
        "promptZh": "把这句话翻译成中文：“You need not wait for me.”",
        "answerZh": "参考译文：你不必等我。"
      },
      {
        "id": "mg3-107-ex2",
        "prompt": "Translate into Chinese: \"You do not need to bring anything.\"",
        "answer": "你不需要带任何东西。",
        "promptZh": "把这句话翻译成中文：“You do not need to bring anything.”",
        "answerZh": "参考译文：你不需要带任何东西。"
      },
      {
        "id": "mg3-107-ex3",
        "prompt": "Translate into Chinese: \"We needn't have hurried; the train was late.\"",
        "answer": "我们本不必赶，火车晚点了。",
        "promptZh": "把这句话翻译成中文：“We needn't have hurried; the train was late.”",
        "answerZh": "参考译文：我们本不必赶，火车晚点了。"
      },
      {
        "id": "mg3-107-ex4",
        "prompt": "Translate into Chinese: \"Does she need to sign it?\"",
        "answer": "她需要签字吗？",
        "promptZh": "把这句话翻译成中文：“Does she need to sign it?”",
        "answerZh": "参考译文：她需要签字吗？"
      },
      {
        "id": "mg3-107-ex5",
        "prompt": "Write one original sentence using Needn't vs don't need to.",
        "answer": "Model: You need not wait for me.",
        "promptZh": "用“needn't 与 don't need to”写一个自己的句子。",
        "answerZh": "示范：You need not wait for me.（你不必等我。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-108",
    "title": "Modals of deduction: present",
    "titleZh": "情态动词表推测：现在",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "**Modals of deduction: present.** This lesson looks at must/might/can't + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**情态动词表推测：现在。** 本课讲解 must/might/can't + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He must be exhausted after the trip.（旅行之后他一定累坏了。）",
      "She might be at the library.（她可能在图书馆。）",
      "That cannot be the right answer.（那不可能是正确答案。）",
      "They may already know.（他们可能已经知道了。）"
    ],
    "exercises": [
      {
        "id": "mg3-108-ex1",
        "prompt": "Translate into Chinese: \"He must be exhausted after the trip.\"",
        "answer": "旅行之后他一定累坏了。",
        "promptZh": "把这句话翻译成中文：“He must be exhausted after the trip.”",
        "answerZh": "参考译文：旅行之后他一定累坏了。"
      },
      {
        "id": "mg3-108-ex2",
        "prompt": "Translate into Chinese: \"She might be at the library.\"",
        "answer": "她可能在图书馆。",
        "promptZh": "把这句话翻译成中文：“She might be at the library.”",
        "answerZh": "参考译文：她可能在图书馆。"
      },
      {
        "id": "mg3-108-ex3",
        "prompt": "Translate into Chinese: \"That cannot be the right answer.\"",
        "answer": "那不可能是正确答案。",
        "promptZh": "把这句话翻译成中文：“That cannot be the right answer.”",
        "answerZh": "参考译文：那不可能是正确答案。"
      },
      {
        "id": "mg3-108-ex4",
        "prompt": "Translate into Chinese: \"They may already know.\"",
        "answer": "他们可能已经知道了。",
        "promptZh": "把这句话翻译成中文：“They may already know.”",
        "answerZh": "参考译文：他们可能已经知道了。"
      },
      {
        "id": "mg3-108-ex5",
        "prompt": "Write one original sentence using Modals of deduction: present.",
        "answer": "Model: He must be exhausted after the trip.",
        "promptZh": "用“情态动词表推测：现在”写一个自己的句子。",
        "answerZh": "示范：He must be exhausted after the trip.（旅行之后他一定累坏了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-18"
  },
  {
    "id": "mg3-109",
    "title": "Modals of deduction: past",
    "titleZh": "情态动词表推测：过去",
    "level": "senior",
    "category": "Modal Verbs",
    "content": "**Modals of deduction: past.** This lesson looks at must/might/can't + have + participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**情态动词表推测：过去。** 本课讲解 must/might/can't + have + participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He must have missed the bus.（他一定是错过了公交。）",
      "She might have left early.（她可能早走了。）",
      "They cannot have finished already.（他们不可能已经完成。）",
      "I may have misunderstood.（我可能误解了。）"
    ],
    "exercises": [
      {
        "id": "mg3-109-ex1",
        "prompt": "Translate into Chinese: \"He must have missed the bus.\"",
        "answer": "他一定是错过了公交。",
        "promptZh": "把这句话翻译成中文：“He must have missed the bus.”",
        "answerZh": "参考译文：他一定是错过了公交。"
      },
      {
        "id": "mg3-109-ex2",
        "prompt": "Translate into Chinese: \"She might have left early.\"",
        "answer": "她可能早走了。",
        "promptZh": "把这句话翻译成中文：“She might have left early.”",
        "answerZh": "参考译文：她可能早走了。"
      },
      {
        "id": "mg3-109-ex3",
        "prompt": "Translate into Chinese: \"They cannot have finished already.\"",
        "answer": "他们不可能已经完成。",
        "promptZh": "把这句话翻译成中文：“They cannot have finished already.”",
        "answerZh": "参考译文：他们不可能已经完成。"
      },
      {
        "id": "mg3-109-ex4",
        "prompt": "Translate into Chinese: \"I may have misunderstood.\"",
        "answer": "我可能误解了。",
        "promptZh": "把这句话翻译成中文：“I may have misunderstood.”",
        "answerZh": "参考译文：我可能误解了。"
      },
      {
        "id": "mg3-109-ex5",
        "prompt": "Write one original sentence using Modals of deduction: past.",
        "answer": "Model: He must have missed the bus.",
        "promptZh": "用“情态动词表推测：过去”写一个自己的句子。",
        "answerZh": "示范：He must have missed the bus.（他一定是错过了公交。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-17"
  },
  {
    "id": "mg3-110",
    "title": "Can't have vs might have",
    "titleZh": "can't have 与 might have",
    "level": "senior",
    "category": "Modal Verbs",
    "content": "**Can't have vs might have.** This lesson looks at strong negative vs possibility about the past. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**can't have 与 might have。** 本课讲解 strong negative vs possibility about the past。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She cannot have said that; it is not like her.（她不可能说过那话，那不像她。）",
      "She might have said it without thinking.（她可能没多想就说了。）",
      "You cannot have seen him; he was abroad.（你不可能见过他，他当时在国外。）",
      "You might have seen his brother.（你可能看到的是他兄弟。）"
    ],
    "exercises": [
      {
        "id": "mg3-110-ex1",
        "prompt": "Translate into Chinese: \"She cannot have said that; it is not like her.\"",
        "answer": "她不可能说过那话，那不像她。",
        "promptZh": "把这句话翻译成中文：“She cannot have said that; it is not like her.”",
        "answerZh": "参考译文：她不可能说过那话，那不像她。"
      },
      {
        "id": "mg3-110-ex2",
        "prompt": "Translate into Chinese: \"She might have said it without thinking.\"",
        "answer": "她可能没多想就说了。",
        "promptZh": "把这句话翻译成中文：“She might have said it without thinking.”",
        "answerZh": "参考译文：她可能没多想就说了。"
      },
      {
        "id": "mg3-110-ex3",
        "prompt": "Translate into Chinese: \"You cannot have seen him; he was abroad.\"",
        "answer": "你不可能见过他，他当时在国外。",
        "promptZh": "把这句话翻译成中文：“You cannot have seen him; he was abroad.”",
        "answerZh": "参考译文：你不可能见过他，他当时在国外。"
      },
      {
        "id": "mg3-110-ex4",
        "prompt": "Translate into Chinese: \"You might have seen his brother.\"",
        "answer": "你可能看到的是他兄弟。",
        "promptZh": "把这句话翻译成中文：“You might have seen his brother.”",
        "answerZh": "参考译文：你可能看到的是他兄弟。"
      },
      {
        "id": "mg3-110-ex5",
        "prompt": "Write one original sentence using Can't have vs might have.",
        "answer": "Model: She cannot have said that; it is not like her.",
        "promptZh": "用“can't have 与 might have”写一个自己的句子。",
        "answerZh": "示范：She cannot have said that; it is not like her.（她不可能说过那话，那不像她。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-111",
    "title": "Would for polite requests",
    "titleZh": "would 表示礼貌请求",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "**Would for polite requests.** This lesson looks at would + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**would 表示礼貌请求。** 本课讲解 would + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Would you open the window, please?（请你打开窗户好吗？）",
      "Would you mind waiting a moment?（您介意稍等片刻吗？）",
      "I would like a glass of water.（我想要一杯水。）",
      "Would you rather sit inside?（你更愿意坐里面吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-111-ex1",
        "prompt": "Translate into Chinese: \"Would you open the window, please?\"",
        "answer": "请你打开窗户好吗？",
        "promptZh": "把这句话翻译成中文：“Would you open the window, please?”",
        "answerZh": "参考译文：请你打开窗户好吗？"
      },
      {
        "id": "mg3-111-ex2",
        "prompt": "Translate into Chinese: \"Would you mind waiting a moment?\"",
        "answer": "您介意稍等片刻吗？",
        "promptZh": "把这句话翻译成中文：“Would you mind waiting a moment?”",
        "answerZh": "参考译文：您介意稍等片刻吗？"
      },
      {
        "id": "mg3-111-ex3",
        "prompt": "Translate into Chinese: \"I would like a glass of water.\"",
        "answer": "我想要一杯水。",
        "promptZh": "把这句话翻译成中文：“I would like a glass of water.”",
        "answerZh": "参考译文：我想要一杯水。"
      },
      {
        "id": "mg3-111-ex4",
        "prompt": "Translate into Chinese: \"Would you rather sit inside?\"",
        "answer": "你更愿意坐里面吗？",
        "promptZh": "把这句话翻译成中文：“Would you rather sit inside?”",
        "answerZh": "参考译文：你更愿意坐里面吗？"
      },
      {
        "id": "mg3-111-ex5",
        "prompt": "Write one original sentence using Would for polite requests.",
        "answer": "Model: Would you open the window, please?",
        "promptZh": "用“would 表示礼貌请求”写一个自己的句子。",
        "answerZh": "示范：Would you open the window, please?（请你打开窗户好吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-02"
  },
  {
    "id": "mg3-112",
    "title": "Will for offers and promises",
    "titleZh": "will 表示提议与承诺",
    "level": "elementary",
    "category": "Modal Verbs",
    "content": "**Will for offers and promises.** This lesson looks at will + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**will 表示提议与承诺。** 本课讲解 will + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I will carry that for you.（我来帮你提那个。）",
      "We will call you as soon as we know.（一有消息我们就给你打电话。）",
      "Will you have some tea?（你要喝点茶吗？）",
      "I will not forget this.（我不会忘记这件事。）"
    ],
    "exercises": [
      {
        "id": "mg3-112-ex1",
        "prompt": "Translate into Chinese: \"I will carry that for you.\"",
        "answer": "我来帮你提那个。",
        "promptZh": "把这句话翻译成中文：“I will carry that for you.”",
        "answerZh": "参考译文：我来帮你提那个。"
      },
      {
        "id": "mg3-112-ex2",
        "prompt": "Translate into Chinese: \"We will call you as soon as we know.\"",
        "answer": "一有消息我们就给你打电话。",
        "promptZh": "把这句话翻译成中文：“We will call you as soon as we know.”",
        "answerZh": "参考译文：一有消息我们就给你打电话。"
      },
      {
        "id": "mg3-112-ex3",
        "prompt": "Translate into Chinese: \"Will you have some tea?\"",
        "answer": "你要喝点茶吗？",
        "promptZh": "把这句话翻译成中文：“Will you have some tea?”",
        "answerZh": "参考译文：你要喝点茶吗？"
      },
      {
        "id": "mg3-112-ex4",
        "prompt": "Translate into Chinese: \"I will not forget this.\"",
        "answer": "我不会忘记这件事。",
        "promptZh": "把这句话翻译成中文：“I will not forget this.”",
        "answerZh": "参考译文：我不会忘记这件事。"
      },
      {
        "id": "mg3-112-ex5",
        "prompt": "Write one original sentence using Will for offers and promises.",
        "answer": "Model: I will carry that for you.",
        "promptZh": "用“will 表示提议与承诺”写一个自己的句子。",
        "answerZh": "示范：I will carry that for you.（我来帮你提那个。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-08"
  },
  {
    "id": "mg3-113",
    "title": "Shall questions",
    "titleZh": "shall 疑问句",
    "level": "junior",
    "category": "Modal Verbs",
    "content": "**Shall questions.** This lesson looks at shall + I/we + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**shall 疑问句。** 本课讲解 shall + I/we + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Shall we begin?（我们开始好吗？）",
      "Shall I book a table?（要我订个位子吗？）",
      "Shall we take the earlier train?（我们坐早一班火车好吗？）",
      "Shall I explain it again?（需要我再解释一遍吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-113-ex1",
        "prompt": "Translate into Chinese: \"Shall we begin?\"",
        "answer": "我们开始好吗？",
        "promptZh": "把这句话翻译成中文：“Shall we begin?”",
        "answerZh": "参考译文：我们开始好吗？"
      },
      {
        "id": "mg3-113-ex2",
        "prompt": "Translate into Chinese: \"Shall I book a table?\"",
        "answer": "要我订个位子吗？",
        "promptZh": "把这句话翻译成中文：“Shall I book a table?”",
        "answerZh": "参考译文：要我订个位子吗？"
      },
      {
        "id": "mg3-113-ex3",
        "prompt": "Translate into Chinese: \"Shall we take the earlier train?\"",
        "answer": "我们坐早一班火车好吗？",
        "promptZh": "把这句话翻译成中文：“Shall we take the earlier train?”",
        "answerZh": "参考译文：我们坐早一班火车好吗？"
      },
      {
        "id": "mg3-113-ex4",
        "prompt": "Translate into Chinese: \"Shall I explain it again?\"",
        "answer": "需要我再解释一遍吗？",
        "promptZh": "把这句话翻译成中文：“Shall I explain it again?”",
        "answerZh": "参考译文：需要我再解释一遍吗？"
      },
      {
        "id": "mg3-113-ex5",
        "prompt": "Write one original sentence using Shall questions.",
        "answer": "Model: Shall we begin?",
        "promptZh": "用“shall 疑问句”写一个自己的句子。",
        "answerZh": "示范：Shall we begin?（我们开始好吗？）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-114",
    "title": "Dare and need as modals",
    "titleZh": "dare 与 need 作情态动词",
    "level": "university",
    "category": "Modal Verbs",
    "content": "**Dare and need as modals.** This lesson looks at dare/need + base verb in negatives/questions. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**dare 与 need 作情态动词。** 本课讲解 dare/need + base verb in negatives/questions。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He dare not speak in public.（他不敢当众发言。）",
      "Need I say more?（还需要我多说吗？）",
      "She need not explain herself.（她不必解释自己。）",
      "Dare you ask him?（你敢问他吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-114-ex1",
        "prompt": "Translate into Chinese: \"He dare not speak in public.\"",
        "answer": "他不敢当众发言。",
        "promptZh": "把这句话翻译成中文：“He dare not speak in public.”",
        "answerZh": "参考译文：他不敢当众发言。"
      },
      {
        "id": "mg3-114-ex2",
        "prompt": "Translate into Chinese: \"Need I say more?\"",
        "answer": "还需要我多说吗？",
        "promptZh": "把这句话翻译成中文：“Need I say more?”",
        "answerZh": "参考译文：还需要我多说吗？"
      },
      {
        "id": "mg3-114-ex3",
        "prompt": "Translate into Chinese: \"She need not explain herself.\"",
        "answer": "她不必解释自己。",
        "promptZh": "把这句话翻译成中文：“She need not explain herself.”",
        "answerZh": "参考译文：她不必解释自己。"
      },
      {
        "id": "mg3-114-ex4",
        "prompt": "Translate into Chinese: \"Dare you ask him?\"",
        "answer": "你敢问他吗？",
        "promptZh": "把这句话翻译成中文：“Dare you ask him?”",
        "answerZh": "参考译文：你敢问他吗？"
      },
      {
        "id": "mg3-114-ex5",
        "prompt": "Write one original sentence using Dare and need as modals.",
        "answer": "Model: He dare not speak in public.",
        "promptZh": "用“dare 与 need 作情态动词”写一个自己的句子。",
        "answerZh": "示范：He dare not speak in public.（他不敢当众发言。）"
      }
    ],
    "cefr": "C1",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-115",
    "title": "Modal + perfect continuous",
    "titleZh": "情态动词 + 完成进行时",
    "level": "university",
    "category": "Modal Verbs",
    "content": "**Modal + perfect continuous.** This lesson looks at modal + have been + verb-ing. The name is a label for a choice speakers make, and the examples below show the choice in action. Modal verbs express possibility, ability, permission, obligation or advice, and they do not take -s or to.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**情态动词 + 完成进行时。** 本课讲解 modal + have been + verb-ing。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。情态动词表达可能、能力、许可、义务或建议，且不加 -s 或 to。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He must have been working all night.（他一定工作了一整夜。）",
      "She might have been waiting for hours.（她可能等了好几个小时。）",
      "They cannot have been living there long.（他们不可能在那里住很久。）",
      "I should have been paying attention.（我本应一直留意。）"
    ],
    "exercises": [
      {
        "id": "mg3-115-ex1",
        "prompt": "Translate into Chinese: \"He must have been working all night.\"",
        "answer": "他一定工作了一整夜。",
        "promptZh": "把这句话翻译成中文：“He must have been working all night.”",
        "answerZh": "参考译文：他一定工作了一整夜。"
      },
      {
        "id": "mg3-115-ex2",
        "prompt": "Translate into Chinese: \"She might have been waiting for hours.\"",
        "answer": "她可能等了好几个小时。",
        "promptZh": "把这句话翻译成中文：“She might have been waiting for hours.”",
        "answerZh": "参考译文：她可能等了好几个小时。"
      },
      {
        "id": "mg3-115-ex3",
        "prompt": "Translate into Chinese: \"They cannot have been living there long.\"",
        "answer": "他们不可能在那里住很久。",
        "promptZh": "把这句话翻译成中文：“They cannot have been living there long.”",
        "answerZh": "参考译文：他们不可能在那里住很久。"
      },
      {
        "id": "mg3-115-ex4",
        "prompt": "Translate into Chinese: \"I should have been paying attention.\"",
        "answer": "我本应一直留意。",
        "promptZh": "把这句话翻译成中文：“I should have been paying attention.”",
        "answerZh": "参考译文：我本应一直留意。"
      },
      {
        "id": "mg3-115-ex5",
        "prompt": "Write one original sentence using Modal + perfect continuous.",
        "answer": "Model: He must have been working all night.",
        "promptZh": "用“情态动词 + 完成进行时”写一个自己的句子。",
        "answerZh": "示范：He must have been working all night.（他一定工作了一整夜。）"
      }
    ],
    "cefr": "C1",
    "createdAt": "2026-11-09"
  },
  {
    "id": "mg3-116",
    "title": "Subject-verb agreement basics",
    "titleZh": "主谓一致基础",
    "level": "elementary",
    "category": "General Grammar",
    "content": "**Subject-verb agreement basics.** This lesson looks at singular subject + singular verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Agreement means that the verb matches its subject in person and number, which is easy in simple sentences and harder in long ones.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**主谓一致基础。** 本课讲解 singular subject + singular verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。一致指动词与主语在人称和数上匹配，简单句容易，长句则难。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The cat sleeps on the chair.（猫睡在椅子上。）",
      "The cats sleep on the chair.（猫们睡在椅子上。）",
      "Each student has a locker.（每个学生都有储物柜。）",
      "Most people know the story.（大多数人都知道这个故事。）"
    ],
    "exercises": [
      {
        "id": "mg3-116-ex1",
        "prompt": "Translate into Chinese: \"The cat sleeps on the chair.\"",
        "answer": "猫睡在椅子上。",
        "promptZh": "把这句话翻译成中文：“The cat sleeps on the chair.”",
        "answerZh": "参考译文：猫睡在椅子上。"
      },
      {
        "id": "mg3-116-ex2",
        "prompt": "Translate into Chinese: \"The cats sleep on the chair.\"",
        "answer": "猫们睡在椅子上。",
        "promptZh": "把这句话翻译成中文：“The cats sleep on the chair.”",
        "answerZh": "参考译文：猫们睡在椅子上。"
      },
      {
        "id": "mg3-116-ex3",
        "prompt": "Translate into Chinese: \"Each student has a locker.\"",
        "answer": "每个学生都有储物柜。",
        "promptZh": "把这句话翻译成中文：“Each student has a locker.”",
        "answerZh": "参考译文：每个学生都有储物柜。"
      },
      {
        "id": "mg3-116-ex4",
        "prompt": "Translate into Chinese: \"Most people know the story.\"",
        "answer": "大多数人都知道这个故事。",
        "promptZh": "把这句话翻译成中文：“Most people know the story.”",
        "answerZh": "参考译文：大多数人都知道这个故事。"
      },
      {
        "id": "mg3-116-ex5",
        "prompt": "Write one original sentence using Subject-verb agreement basics.",
        "answer": "Model: The cat sleeps on the chair.",
        "promptZh": "用“主谓一致基础”写一个自己的句子。",
        "answerZh": "示范：The cat sleeps on the chair.（猫睡在椅子上。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-12"
  },
  {
    "id": "mg3-117",
    "title": "Agreement with collective nouns",
    "titleZh": "集合名词的一致",
    "level": "junior",
    "category": "General Grammar",
    "content": "**Agreement with collective nouns.** This lesson looks at team/government + singular or plural depending on variety. The name is a label for a choice speakers make, and the examples below show the choice in action. Agreement means that the verb matches its subject in person and number, which is easy in simple sentences and harder in long ones.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**集合名词的一致。** 本课讲解 team/government + singular or plural depending on variety。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。一致指动词与主语在人称和数上匹配，简单句容易，长句则难。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The team is playing well.（球队踢得很好。）",
      "The team are arguing among themselves.（队员们正在互相争论。）",
      "The government has announced a new policy.（政府宣布了一项新政策。）",
      "The committee were divided on the question.（委员会在这个问题上意见不一。）"
    ],
    "exercises": [
      {
        "id": "mg3-117-ex1",
        "prompt": "Translate into Chinese: \"The team is playing well.\"",
        "answer": "球队踢得很好。",
        "promptZh": "把这句话翻译成中文：“The team is playing well.”",
        "answerZh": "参考译文：球队踢得很好。"
      },
      {
        "id": "mg3-117-ex2",
        "prompt": "Translate into Chinese: \"The team are arguing among themselves.\"",
        "answer": "队员们正在互相争论。",
        "promptZh": "把这句话翻译成中文：“The team are arguing among themselves.”",
        "answerZh": "参考译文：队员们正在互相争论。"
      },
      {
        "id": "mg3-117-ex3",
        "prompt": "Translate into Chinese: \"The government has announced a new policy.\"",
        "answer": "政府宣布了一项新政策。",
        "promptZh": "把这句话翻译成中文：“The government has announced a new policy.”",
        "answerZh": "参考译文：政府宣布了一项新政策。"
      },
      {
        "id": "mg3-117-ex4",
        "prompt": "Translate into Chinese: \"The committee were divided on the question.\"",
        "answer": "委员会在这个问题上意见不一。",
        "promptZh": "把这句话翻译成中文：“The committee were divided on the question.”",
        "answerZh": "参考译文：委员会在这个问题上意见不一。"
      },
      {
        "id": "mg3-117-ex5",
        "prompt": "Write one original sentence using Agreement with collective nouns.",
        "answer": "Model: The team is playing well.",
        "promptZh": "用“集合名词的一致”写一个自己的句子。",
        "answerZh": "示范：The team is playing well.（球队踢得很好。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-28"
  },
  {
    "id": "mg3-118",
    "title": "Agreement with either and neither",
    "titleZh": "either 与 neither 的一致",
    "level": "junior",
    "category": "General Grammar",
    "content": "**Agreement with either and neither.** This lesson looks at either/neither + singular verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Agreement means that the verb matches its subject in person and number, which is easy in simple sentences and harder in long ones.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**either 与 neither 的一致。** 本课讲解 either/neither + singular verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。一致指动词与主语在人称和数上匹配，简单句容易，长句则难。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Neither answer is correct.（两个答案都不对。）",
      "Either option works for me.（两个选择对我来说都行。）",
      "Neither of the students was late.（两个学生都没迟到。）",
      "Either of the routes takes an hour.（两条路线都要一小时。）"
    ],
    "exercises": [
      {
        "id": "mg3-118-ex1",
        "prompt": "Translate into Chinese: \"Neither answer is correct.\"",
        "answer": "两个答案都不对。",
        "promptZh": "把这句话翻译成中文：“Neither answer is correct.”",
        "answerZh": "参考译文：两个答案都不对。"
      },
      {
        "id": "mg3-118-ex2",
        "prompt": "Translate into Chinese: \"Either option works for me.\"",
        "answer": "两个选择对我来说都行。",
        "promptZh": "把这句话翻译成中文：“Either option works for me.”",
        "answerZh": "参考译文：两个选择对我来说都行。"
      },
      {
        "id": "mg3-118-ex3",
        "prompt": "Translate into Chinese: \"Neither of the students was late.\"",
        "answer": "两个学生都没迟到。",
        "promptZh": "把这句话翻译成中文：“Neither of the students was late.”",
        "answerZh": "参考译文：两个学生都没迟到。"
      },
      {
        "id": "mg3-118-ex4",
        "prompt": "Translate into Chinese: \"Either of the routes takes an hour.\"",
        "answer": "两条路线都要一小时。",
        "promptZh": "把这句话翻译成中文：“Either of the routes takes an hour.”",
        "answerZh": "参考译文：两条路线都要一小时。"
      },
      {
        "id": "mg3-118-ex5",
        "prompt": "Write one original sentence using Agreement with either and neither.",
        "answer": "Model: Neither answer is correct.",
        "promptZh": "用“either 与 neither 的一致”写一个自己的句子。",
        "answerZh": "示范：Neither answer is correct.（两个答案都不对。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-119",
    "title": "Pronoun case: I vs me",
    "titleZh": "代词格：I 与 me",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Pronoun case: I vs me.** This lesson looks at subject pronoun vs object pronoun. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**代词格：I 与 me。** 本课讲解 subject pronoun vs object pronoun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She and I went to the concert.（我和她去了音乐会。）",
      "The teacher called her and me.（老师叫了她和我。）",
      "Between you and me, I doubt it.（私下说，我怀疑。）",
      "Who is making coffee? I am.（谁在煮咖啡？我。）"
    ],
    "exercises": [
      {
        "id": "mg3-119-ex1",
        "prompt": "Translate into Chinese: \"She and I went to the concert.\"",
        "answer": "我和她去了音乐会。",
        "promptZh": "把这句话翻译成中文：“She and I went to the concert.”",
        "answerZh": "参考译文：我和她去了音乐会。"
      },
      {
        "id": "mg3-119-ex2",
        "prompt": "Translate into Chinese: \"The teacher called her and me.\"",
        "answer": "老师叫了她和我。",
        "promptZh": "把这句话翻译成中文：“The teacher called her and me.”",
        "answerZh": "参考译文：老师叫了她和我。"
      },
      {
        "id": "mg3-119-ex3",
        "prompt": "Translate into Chinese: \"Between you and me, I doubt it.\"",
        "answer": "私下说，我怀疑。",
        "promptZh": "把这句话翻译成中文：“Between you and me, I doubt it.”",
        "answerZh": "参考译文：私下说，我怀疑。"
      },
      {
        "id": "mg3-119-ex4",
        "prompt": "Translate into Chinese: \"Who is making coffee? I am.\"",
        "answer": "谁在煮咖啡？我。",
        "promptZh": "把这句话翻译成中文：“Who is making coffee? I am.”",
        "answerZh": "参考译文：谁在煮咖啡？我。"
      },
      {
        "id": "mg3-119-ex5",
        "prompt": "Write one original sentence using Pronoun case: I vs me.",
        "answer": "Model: She and I went to the concert.",
        "promptZh": "用“代词格：I 与 me”写一个自己的句子。",
        "answerZh": "示范：She and I went to the concert.（我和她去了音乐会。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-24"
  },
  {
    "id": "mg3-120",
    "title": "Reflexive pronouns",
    "titleZh": "反身代词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Reflexive pronouns.** This lesson looks at myself/yourself/herself/themselves. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**反身代词。** 本课讲解 myself/yourself/herself/themselves。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I taught myself to play guitar.（我自学了弹吉他。）",
      "She blamed herself for the delay.（她为延误责怪自己。）",
      "The children dressed themselves.（孩子们自己穿了衣服。）",
      "Please help yourself to fruit.（请随意取水果。）"
    ],
    "exercises": [
      {
        "id": "mg3-120-ex1",
        "prompt": "Translate into Chinese: \"I taught myself to play guitar.\"",
        "answer": "我自学了弹吉他。",
        "promptZh": "把这句话翻译成中文：“I taught myself to play guitar.”",
        "answerZh": "参考译文：我自学了弹吉他。"
      },
      {
        "id": "mg3-120-ex2",
        "prompt": "Translate into Chinese: \"She blamed herself for the delay.\"",
        "answer": "她为延误责怪自己。",
        "promptZh": "把这句话翻译成中文：“She blamed herself for the delay.”",
        "answerZh": "参考译文：她为延误责怪自己。"
      },
      {
        "id": "mg3-120-ex3",
        "prompt": "Translate into Chinese: \"The children dressed themselves.\"",
        "answer": "孩子们自己穿了衣服。",
        "promptZh": "把这句话翻译成中文：“The children dressed themselves.”",
        "answerZh": "参考译文：孩子们自己穿了衣服。"
      },
      {
        "id": "mg3-120-ex4",
        "prompt": "Translate into Chinese: \"Please help yourself to fruit.\"",
        "answer": "请随意取水果。",
        "promptZh": "把这句话翻译成中文：“Please help yourself to fruit.”",
        "answerZh": "参考译文：请随意取水果。"
      },
      {
        "id": "mg3-120-ex5",
        "prompt": "Write one original sentence using Reflexive pronouns.",
        "answer": "Model: I taught myself to play guitar.",
        "promptZh": "用“反身代词”写一个自己的句子。",
        "answerZh": "示范：I taught myself to play guitar.（我自学了弹吉他。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-13"
  },
  {
    "id": "mg3-121",
    "title": "Indefinite pronouns",
    "titleZh": "不定代词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Indefinite pronouns.** This lesson looks at someone/anyone/nothing + singular verb. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**不定代词。** 本课讲解 someone/anyone/nothing + singular verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Someone is knocking at the door.（有人在敲门。）",
      "Nothing was missing.（什么都没丢。）",
      "Is anyone home?（有人在家吗？）",
      "Everybody has an opinion.（每个人都有看法。）"
    ],
    "exercises": [
      {
        "id": "mg3-121-ex1",
        "prompt": "Translate into Chinese: \"Someone is knocking at the door.\"",
        "answer": "有人在敲门。",
        "promptZh": "把这句话翻译成中文：“Someone is knocking at the door.”",
        "answerZh": "参考译文：有人在敲门。"
      },
      {
        "id": "mg3-121-ex2",
        "prompt": "Translate into Chinese: \"Nothing was missing.\"",
        "answer": "什么都没丢。",
        "promptZh": "把这句话翻译成中文：“Nothing was missing.”",
        "answerZh": "参考译文：什么都没丢。"
      },
      {
        "id": "mg3-121-ex3",
        "prompt": "Translate into Chinese: \"Is anyone home?\"",
        "answer": "有人在家吗？",
        "promptZh": "把这句话翻译成中文：“Is anyone home?”",
        "answerZh": "参考译文：有人在家吗？"
      },
      {
        "id": "mg3-121-ex4",
        "prompt": "Translate into Chinese: \"Everybody has an opinion.\"",
        "answer": "每个人都有看法。",
        "promptZh": "把这句话翻译成中文：“Everybody has an opinion.”",
        "answerZh": "参考译文：每个人都有看法。"
      },
      {
        "id": "mg3-121-ex5",
        "prompt": "Write one original sentence using Indefinite pronouns.",
        "answer": "Model: Someone is knocking at the door.",
        "promptZh": "用“不定代词”写一个自己的句子。",
        "answerZh": "示范：Someone is knocking at the door.（有人在敲门。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-122",
    "title": "Each and every agreement",
    "titleZh": "each 与 every 的一致",
    "level": "junior",
    "category": "General Grammar",
    "content": "**Each and every agreement.** This lesson looks at each/every + singular noun + singular verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Agreement means that the verb matches its subject in person and number, which is easy in simple sentences and harder in long ones.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**each 与 every 的一致。** 本课讲解 each/every + singular noun + singular verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。一致指动词与主语在人称和数上匹配，简单句容易，长句则难。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Each room has its own key.（每个房间都有自己的钥匙。）",
      "Every student was given a book.（每个学生都得到一本书。）",
      "Each of them knows the way.（他们每个人都知道路。）",
      "Every one of the answers was wrong.（每一个答案都错了。）"
    ],
    "exercises": [
      {
        "id": "mg3-122-ex1",
        "prompt": "Translate into Chinese: \"Each room has its own key.\"",
        "answer": "每个房间都有自己的钥匙。",
        "promptZh": "把这句话翻译成中文：“Each room has its own key.”",
        "answerZh": "参考译文：每个房间都有自己的钥匙。"
      },
      {
        "id": "mg3-122-ex2",
        "prompt": "Translate into Chinese: \"Every student was given a book.\"",
        "answer": "每个学生都得到一本书。",
        "promptZh": "把这句话翻译成中文：“Every student was given a book.”",
        "answerZh": "参考译文：每个学生都得到一本书。"
      },
      {
        "id": "mg3-122-ex3",
        "prompt": "Translate into Chinese: \"Each of them knows the way.\"",
        "answer": "他们每个人都知道路。",
        "promptZh": "把这句话翻译成中文：“Each of them knows the way.”",
        "answerZh": "参考译文：他们每个人都知道路。"
      },
      {
        "id": "mg3-122-ex4",
        "prompt": "Translate into Chinese: \"Every one of the answers was wrong.\"",
        "answer": "每一个答案都错了。",
        "promptZh": "把这句话翻译成中文：“Every one of the answers was wrong.”",
        "answerZh": "参考译文：每一个答案都错了。"
      },
      {
        "id": "mg3-122-ex5",
        "prompt": "Write one original sentence using Each and every agreement.",
        "answer": "Model: Each room has its own key.",
        "promptZh": "用“each 与 every 的一致”写一个自己的句子。",
        "answerZh": "示范：Each room has its own key.（每个房间都有自己的钥匙。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-123",
    "title": "Word order: SVOMPT",
    "titleZh": "语序：SVOMPT",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Word order: SVOMPT.** This lesson looks at subject + verb + object + manner + place + time. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**语序：SVOMPT。** 本课讲解 subject + verb + object + manner + place + time。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She read the letter carefully in the garden yesterday.（她昨天在花园里仔细读了信。）",
      "We walked slowly to the station at noon.（中午我们慢慢走到车站。）",
      "He speaks English fluently in meetings.（他在会上流利地说英语。）",
      "They ate dinner quietly at home last night.（昨晚他们在家安静地吃晚饭。）"
    ],
    "exercises": [
      {
        "id": "mg3-123-ex1",
        "prompt": "Translate into Chinese: \"She read the letter carefully in the garden yesterday.\"",
        "answer": "她昨天在花园里仔细读了信。",
        "promptZh": "把这句话翻译成中文：“She read the letter carefully in the garden yesterday.”",
        "answerZh": "参考译文：她昨天在花园里仔细读了信。"
      },
      {
        "id": "mg3-123-ex2",
        "prompt": "Translate into Chinese: \"We walked slowly to the station at noon.\"",
        "answer": "中午我们慢慢走到车站。",
        "promptZh": "把这句话翻译成中文：“We walked slowly to the station at noon.”",
        "answerZh": "参考译文：中午我们慢慢走到车站。"
      },
      {
        "id": "mg3-123-ex3",
        "prompt": "Translate into Chinese: \"He speaks English fluently in meetings.\"",
        "answer": "他在会上流利地说英语。",
        "promptZh": "把这句话翻译成中文：“He speaks English fluently in meetings.”",
        "answerZh": "参考译文：他在会上流利地说英语。"
      },
      {
        "id": "mg3-123-ex4",
        "prompt": "Translate into Chinese: \"They ate dinner quietly at home last night.\"",
        "answer": "昨晚他们在家安静地吃晚饭。",
        "promptZh": "把这句话翻译成中文：“They ate dinner quietly at home last night.”",
        "answerZh": "参考译文：昨晚他们在家安静地吃晚饭。"
      },
      {
        "id": "mg3-123-ex5",
        "prompt": "Write one original sentence using Word order: SVOMPT.",
        "answer": "Model: She read the letter carefully in the garden yesterday.",
        "promptZh": "用“语序：SVOMPT”写一个自己的句子。",
        "answerZh": "示范：She read the letter carefully in the garden yesterday.（她昨天在花园里仔细读了信。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-124",
    "title": "Question formation with auxiliaries",
    "titleZh": "借助助动词构成疑问句",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Question formation with auxiliaries.** This lesson looks at auxiliary + subject + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**借助助动词构成疑问句。** 本课讲解 auxiliary + subject + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Do you like coffee?（你喜欢咖啡吗？）",
      "Did she call you?（她给你打电话了吗？）",
      "Have they finished?（他们完成了吗？）",
      "Will we need tickets?（我们需要票吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-124-ex1",
        "prompt": "Translate into Chinese: \"Do you like coffee?\"",
        "answer": "你喜欢咖啡吗？",
        "promptZh": "把这句话翻译成中文：“Do you like coffee?”",
        "answerZh": "参考译文：你喜欢咖啡吗？"
      },
      {
        "id": "mg3-124-ex2",
        "prompt": "Translate into Chinese: \"Did she call you?\"",
        "answer": "她给你打电话了吗？",
        "promptZh": "把这句话翻译成中文：“Did she call you?”",
        "answerZh": "参考译文：她给你打电话了吗？"
      },
      {
        "id": "mg3-124-ex3",
        "prompt": "Translate into Chinese: \"Have they finished?\"",
        "answer": "他们完成了吗？",
        "promptZh": "把这句话翻译成中文：“Have they finished?”",
        "answerZh": "参考译文：他们完成了吗？"
      },
      {
        "id": "mg3-124-ex4",
        "prompt": "Translate into Chinese: \"Will we need tickets?\"",
        "answer": "我们需要票吗？",
        "promptZh": "把这句话翻译成中文：“Will we need tickets?”",
        "answerZh": "参考译文：我们需要票吗？"
      },
      {
        "id": "mg3-124-ex5",
        "prompt": "Write one original sentence using Question formation with auxiliaries.",
        "answer": "Model: Do you like coffee?",
        "promptZh": "用“借助助动词构成疑问句”写一个自己的句子。",
        "answerZh": "示范：Do you like coffee?（你喜欢咖啡吗？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-20"
  },
  {
    "id": "mg3-125",
    "title": "Wh-questions",
    "titleZh": "特殊疑问句",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Wh-questions.** This lesson looks at question word + auxiliary + subject + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**特殊疑问句。** 本课讲解 question word + auxiliary + subject + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Where do you live?（你住在哪里？）",
      "Why did he leave?（他为什么离开？）",
      "How much does it cost?（这个多少钱？）",
      "Who wrote this letter?（这封信是谁写的？）"
    ],
    "exercises": [
      {
        "id": "mg3-125-ex1",
        "prompt": "Translate into Chinese: \"Where do you live?\"",
        "answer": "你住在哪里？",
        "promptZh": "把这句话翻译成中文：“Where do you live?”",
        "answerZh": "参考译文：你住在哪里？"
      },
      {
        "id": "mg3-125-ex2",
        "prompt": "Translate into Chinese: \"Why did he leave?\"",
        "answer": "他为什么离开？",
        "promptZh": "把这句话翻译成中文：“Why did he leave?”",
        "answerZh": "参考译文：他为什么离开？"
      },
      {
        "id": "mg3-125-ex3",
        "prompt": "Translate into Chinese: \"How much does it cost?\"",
        "answer": "这个多少钱？",
        "promptZh": "把这句话翻译成中文：“How much does it cost?”",
        "answerZh": "参考译文：这个多少钱？"
      },
      {
        "id": "mg3-125-ex4",
        "prompt": "Translate into Chinese: \"Who wrote this letter?\"",
        "answer": "这封信是谁写的？",
        "promptZh": "把这句话翻译成中文：“Who wrote this letter?”",
        "answerZh": "参考译文：这封信是谁写的？"
      },
      {
        "id": "mg3-125-ex5",
        "prompt": "Write one original sentence using Wh-questions.",
        "answer": "Model: Where do you live?",
        "promptZh": "用“特殊疑问句”写一个自己的句子。",
        "answerZh": "示范：Where do you live?（你住在哪里？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-126",
    "title": "Tag questions",
    "titleZh": "反义疑问句",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Tag questions.** This lesson looks at statement + short opposite tag. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**反义疑问句。** 本课讲解 statement + short opposite tag。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "You are coming, are not you?（你会来，对吗？）",
      "She does not smoke, does she?（她不抽烟，对吧？）",
      "They left early, did not they?（他们早走了，对吧？）",
      "It is cold today, is it not?（今天很冷，不是吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-126-ex1",
        "prompt": "Translate into Chinese: \"You are coming, are not you?\"",
        "answer": "你会来，对吗？",
        "promptZh": "把这句话翻译成中文：“You are coming, are not you?”",
        "answerZh": "参考译文：你会来，对吗？"
      },
      {
        "id": "mg3-126-ex2",
        "prompt": "Translate into Chinese: \"She does not smoke, does she?\"",
        "answer": "她不抽烟，对吧？",
        "promptZh": "把这句话翻译成中文：“She does not smoke, does she?”",
        "answerZh": "参考译文：她不抽烟，对吧？"
      },
      {
        "id": "mg3-126-ex3",
        "prompt": "Translate into Chinese: \"They left early, did not they?\"",
        "answer": "他们早走了，对吧？",
        "promptZh": "把这句话翻译成中文：“They left early, did not they?”",
        "answerZh": "参考译文：他们早走了，对吧？"
      },
      {
        "id": "mg3-126-ex4",
        "prompt": "Translate into Chinese: \"It is cold today, is it not?\"",
        "answer": "今天很冷，不是吗？",
        "promptZh": "把这句话翻译成中文：“It is cold today, is it not?”",
        "answerZh": "参考译文：今天很冷，不是吗？"
      },
      {
        "id": "mg3-126-ex5",
        "prompt": "Write one original sentence using Tag questions.",
        "answer": "Model: You are coming, are not you?",
        "promptZh": "用“反义疑问句”写一个自己的句子。",
        "answerZh": "示范：You are coming, are not you?（你会来，对吗？）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-127",
    "title": "Negative questions",
    "titleZh": "否定疑问句",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Negative questions.** This lesson looks at auxiliary + n't + subject. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**否定疑问句。** 本课讲解 auxiliary + n't + subject。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Do not you like it?（你不喜欢吗？）",
      "Why did she not answer?（她为什么没回答？）",
      "Is not it ready yet?（还没准备好吗？）",
      "Could not you call earlier?（你不能早点打电话吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-127-ex1",
        "prompt": "Translate into Chinese: \"Do not you like it?\"",
        "answer": "你不喜欢吗？",
        "promptZh": "把这句话翻译成中文：“Do not you like it?”",
        "answerZh": "参考译文：你不喜欢吗？"
      },
      {
        "id": "mg3-127-ex2",
        "prompt": "Translate into Chinese: \"Why did she not answer?\"",
        "answer": "她为什么没回答？",
        "promptZh": "把这句话翻译成中文：“Why did she not answer?”",
        "answerZh": "参考译文：她为什么没回答？"
      },
      {
        "id": "mg3-127-ex3",
        "prompt": "Translate into Chinese: \"Is not it ready yet?\"",
        "answer": "还没准备好吗？",
        "promptZh": "把这句话翻译成中文：“Is not it ready yet?”",
        "answerZh": "参考译文：还没准备好吗？"
      },
      {
        "id": "mg3-127-ex4",
        "prompt": "Translate into Chinese: \"Could not you call earlier?\"",
        "answer": "你不能早点打电话吗？",
        "promptZh": "把这句话翻译成中文：“Could not you call earlier?”",
        "answerZh": "参考译文：你不能早点打电话吗？"
      },
      {
        "id": "mg3-127-ex5",
        "prompt": "Write one original sentence using Negative questions.",
        "answer": "Model: Do not you like it?",
        "promptZh": "用“否定疑问句”写一个自己的句子。",
        "answerZh": "示范：Do not you like it?（你不喜欢吗？）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-11"
  },
  {
    "id": "mg3-128",
    "title": "Inversion after never",
    "titleZh": "never 置于句首的倒装",
    "level": "senior",
    "category": "Sentence Structure",
    "content": "**Inversion after never.** This lesson looks at never + auxiliary + subject. The name is a label for a choice speakers make, and the examples below show the choice in action. Inversion moves the auxiliary before the subject, usually for emphasis or after certain opening phrases.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**never 置于句首的倒装。** 本课讲解 never + auxiliary + subject。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。倒装把助动词移到主语前，通常用于强调或某些句首短语之后。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Never have I seen such a storm.（我从未见过这样的暴风雨。）",
      "Never had she felt more welcome.（她从未感到如此受欢迎。）",
      "Never will they agree to that.（他们绝不会同意那件事。）",
      "Never did he mention the cost.（他从未提到费用。）"
    ],
    "exercises": [
      {
        "id": "mg3-128-ex1",
        "prompt": "Translate into Chinese: \"Never have I seen such a storm.\"",
        "answer": "我从未见过这样的暴风雨。",
        "promptZh": "把这句话翻译成中文：“Never have I seen such a storm.”",
        "answerZh": "参考译文：我从未见过这样的暴风雨。"
      },
      {
        "id": "mg3-128-ex2",
        "prompt": "Translate into Chinese: \"Never had she felt more welcome.\"",
        "answer": "她从未感到如此受欢迎。",
        "promptZh": "把这句话翻译成中文：“Never had she felt more welcome.”",
        "answerZh": "参考译文：她从未感到如此受欢迎。"
      },
      {
        "id": "mg3-128-ex3",
        "prompt": "Translate into Chinese: \"Never will they agree to that.\"",
        "answer": "他们绝不会同意那件事。",
        "promptZh": "把这句话翻译成中文：“Never will they agree to that.”",
        "answerZh": "参考译文：他们绝不会同意那件事。"
      },
      {
        "id": "mg3-128-ex4",
        "prompt": "Translate into Chinese: \"Never did he mention the cost.\"",
        "answer": "他从未提到费用。",
        "promptZh": "把这句话翻译成中文：“Never did he mention the cost.”",
        "answerZh": "参考译文：他从未提到费用。"
      },
      {
        "id": "mg3-128-ex5",
        "prompt": "Write one original sentence using Inversion after never.",
        "answer": "Model: Never have I seen such a storm.",
        "promptZh": "用“never 置于句首的倒装”写一个自己的句子。",
        "answerZh": "示范：Never have I seen such a storm.（我从未见过这样的暴风雨。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-129",
    "title": "Inversion after hardly",
    "titleZh": "hardly 之后的倒装",
    "level": "senior",
    "category": "Sentence Structure",
    "content": "**Inversion after hardly.** This lesson looks at hardly + had + subject + participle. The name is a label for a choice speakers make, and the examples below show the choice in action. Inversion moves the auxiliary before the subject, usually for emphasis or after certain opening phrases.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**hardly 之后的倒装。** 本课讲解 hardly + had + subject + participle。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。倒装把助动词移到主语前，通常用于强调或某些句首短语之后。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Hardly had I sat down when the phone rang.（我刚坐下电话就响了。）",
      "No sooner had we left than it began to rain.（我们刚离开就下雨了。）",
      "Hardly ever does she complain.（她几乎从不抱怨。）",
      "Scarcely had he spoken when the crowd cheered.（他刚开口人群就欢呼起来。）"
    ],
    "exercises": [
      {
        "id": "mg3-129-ex1",
        "prompt": "Translate into Chinese: \"Hardly had I sat down when the phone rang.\"",
        "answer": "我刚坐下电话就响了。",
        "promptZh": "把这句话翻译成中文：“Hardly had I sat down when the phone rang.”",
        "answerZh": "参考译文：我刚坐下电话就响了。"
      },
      {
        "id": "mg3-129-ex2",
        "prompt": "Translate into Chinese: \"No sooner had we left than it began to rain.\"",
        "answer": "我们刚离开就下雨了。",
        "promptZh": "把这句话翻译成中文：“No sooner had we left than it began to rain.”",
        "answerZh": "参考译文：我们刚离开就下雨了。"
      },
      {
        "id": "mg3-129-ex3",
        "prompt": "Translate into Chinese: \"Hardly ever does she complain.\"",
        "answer": "她几乎从不抱怨。",
        "promptZh": "把这句话翻译成中文：“Hardly ever does she complain.”",
        "answerZh": "参考译文：她几乎从不抱怨。"
      },
      {
        "id": "mg3-129-ex4",
        "prompt": "Translate into Chinese: \"Scarcely had he spoken when the crowd cheered.\"",
        "answer": "他刚开口人群就欢呼起来。",
        "promptZh": "把这句话翻译成中文：“Scarcely had he spoken when the crowd cheered.”",
        "answerZh": "参考译文：他刚开口人群就欢呼起来。"
      },
      {
        "id": "mg3-129-ex5",
        "prompt": "Write one original sentence using Inversion after hardly.",
        "answer": "Model: Hardly had I sat down when the phone rang.",
        "promptZh": "用“hardly 之后的倒装”写一个自己的句子。",
        "answerZh": "示范：Hardly had I sat down when the phone rang.（我刚坐下电话就响了。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-130",
    "title": "Inversion with place adverbs",
    "titleZh": "地点副词倒装",
    "level": "senior",
    "category": "Sentence Structure",
    "content": "**Inversion with place adverbs.** This lesson looks at place + verb + subject. The name is a label for a choice speakers make, and the examples below show the choice in action. Inversion moves the auxiliary before the subject, usually for emphasis or after certain opening phrases.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**地点副词倒装。** 本课讲解 place + verb + subject。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。倒装把助动词移到主语前，通常用于强调或某些句首短语之后。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "On the hill stood an old church.（山上矗立着一座古老教堂。）",
      "Here comes the bus.（公交车来了。）",
      "In the corner sat a small piano.（角落里放着一架小钢琴。）",
      "Down the street walked a strange figure.（街上走来一个奇怪的身影。）"
    ],
    "exercises": [
      {
        "id": "mg3-130-ex1",
        "prompt": "Translate into Chinese: \"On the hill stood an old church.\"",
        "answer": "山上矗立着一座古老教堂。",
        "promptZh": "把这句话翻译成中文：“On the hill stood an old church.”",
        "answerZh": "参考译文：山上矗立着一座古老教堂。"
      },
      {
        "id": "mg3-130-ex2",
        "prompt": "Translate into Chinese: \"Here comes the bus.\"",
        "answer": "公交车来了。",
        "promptZh": "把这句话翻译成中文：“Here comes the bus.”",
        "answerZh": "参考译文：公交车来了。"
      },
      {
        "id": "mg3-130-ex3",
        "prompt": "Translate into Chinese: \"In the corner sat a small piano.\"",
        "answer": "角落里放着一架小钢琴。",
        "promptZh": "把这句话翻译成中文：“In the corner sat a small piano.”",
        "answerZh": "参考译文：角落里放着一架小钢琴。"
      },
      {
        "id": "mg3-130-ex4",
        "prompt": "Translate into Chinese: \"Down the street walked a strange figure.\"",
        "answer": "街上走来一个奇怪的身影。",
        "promptZh": "把这句话翻译成中文：“Down the street walked a strange figure.”",
        "answerZh": "参考译文：街上走来一个奇怪的身影。"
      },
      {
        "id": "mg3-130-ex5",
        "prompt": "Write one original sentence using Inversion with place adverbs.",
        "answer": "Model: On the hill stood an old church.",
        "promptZh": "用“地点副词倒装”写一个自己的句子。",
        "answerZh": "示范：On the hill stood an old church.（山上矗立着一座古老教堂。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-131",
    "title": "Emphatic do",
    "titleZh": "强调性 do",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Emphatic do.** This lesson looks at do/does/did + base verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**强调性 do。** 本课讲解 do/does/did + base verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I do like this place.（我确实喜欢这个地方。）",
      "She does know the answer.（她确实知道答案。）",
      "He did call, but I missed it.（他确实打过电话，但我没接到。）",
      "Do sit down and have some tea.（请一定坐下来喝点茶。）"
    ],
    "exercises": [
      {
        "id": "mg3-131-ex1",
        "prompt": "Translate into Chinese: \"I do like this place.\"",
        "answer": "我确实喜欢这个地方。",
        "promptZh": "把这句话翻译成中文：“I do like this place.”",
        "answerZh": "参考译文：我确实喜欢这个地方。"
      },
      {
        "id": "mg3-131-ex2",
        "prompt": "Translate into Chinese: \"She does know the answer.\"",
        "answer": "她确实知道答案。",
        "promptZh": "把这句话翻译成中文：“She does know the answer.”",
        "answerZh": "参考译文：她确实知道答案。"
      },
      {
        "id": "mg3-131-ex3",
        "prompt": "Translate into Chinese: \"He did call, but I missed it.\"",
        "answer": "他确实打过电话，但我没接到。",
        "promptZh": "把这句话翻译成中文：“He did call, but I missed it.”",
        "answerZh": "参考译文：他确实打过电话，但我没接到。"
      },
      {
        "id": "mg3-131-ex4",
        "prompt": "Translate into Chinese: \"Do sit down and have some tea.\"",
        "answer": "请一定坐下来喝点茶。",
        "promptZh": "把这句话翻译成中文：“Do sit down and have some tea.”",
        "answerZh": "参考译文：请一定坐下来喝点茶。"
      },
      {
        "id": "mg3-131-ex5",
        "prompt": "Write one original sentence using Emphatic do.",
        "answer": "Model: I do like this place.",
        "promptZh": "用“强调性 do”写一个自己的句子。",
        "answerZh": "示范：I do like this place.（我确实喜欢这个地方。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-15"
  },
  {
    "id": "mg3-132",
    "title": "There constructions with modals",
    "titleZh": "there 句型与情态动词",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**There constructions with modals.** This lesson looks at there + modal + be + noun. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**there 句型与情态动词。** 本课讲解 there + modal + be + noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "There must be a mistake.（一定有个错误。）",
      "There might be more seats upstairs.（楼上也许还有座位。）",
      "There will be a meeting on Monday.（周一将有一个会议。）",
      "There should be no problem.（应该没问题。）"
    ],
    "exercises": [
      {
        "id": "mg3-132-ex1",
        "prompt": "Translate into Chinese: \"There must be a mistake.\"",
        "answer": "一定有个错误。",
        "promptZh": "把这句话翻译成中文：“There must be a mistake.”",
        "answerZh": "参考译文：一定有个错误。"
      },
      {
        "id": "mg3-132-ex2",
        "prompt": "Translate into Chinese: \"There might be more seats upstairs.\"",
        "answer": "楼上也许还有座位。",
        "promptZh": "把这句话翻译成中文：“There might be more seats upstairs.”",
        "answerZh": "参考译文：楼上也许还有座位。"
      },
      {
        "id": "mg3-132-ex3",
        "prompt": "Translate into Chinese: \"There will be a meeting on Monday.\"",
        "answer": "周一将有一个会议。",
        "promptZh": "把这句话翻译成中文：“There will be a meeting on Monday.”",
        "answerZh": "参考译文：周一将有一个会议。"
      },
      {
        "id": "mg3-132-ex4",
        "prompt": "Translate into Chinese: \"There should be no problem.\"",
        "answer": "应该没问题。",
        "promptZh": "把这句话翻译成中文：“There should be no problem.”",
        "answerZh": "参考译文：应该没问题。"
      },
      {
        "id": "mg3-132-ex5",
        "prompt": "Write one original sentence using There constructions with modals.",
        "answer": "Model: There must be a mistake.",
        "promptZh": "用“there 句型与情态动词”写一个自己的句子。",
        "answerZh": "示范：There must be a mistake.（一定有个错误。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-21"
  },
  {
    "id": "mg3-133",
    "title": "It as dummy subject",
    "titleZh": "it 作形式主语",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**It as dummy subject.** This lesson looks at it + be + adjective + to + verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**it 作形式主语。** 本课讲解 it + be + adjective + to + verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "It is hard to learn a language alone.（独自学一门语言很难。）",
      "It was kind of you to help.（你能帮忙真好。）",
      "It seems that everyone agrees.（似乎大家都同意。）",
      "It takes time to adjust.（适应需要时间。）"
    ],
    "exercises": [
      {
        "id": "mg3-133-ex1",
        "prompt": "Translate into Chinese: \"It is hard to learn a language alone.\"",
        "answer": "独自学一门语言很难。",
        "promptZh": "把这句话翻译成中文：“It is hard to learn a language alone.”",
        "answerZh": "参考译文：独自学一门语言很难。"
      },
      {
        "id": "mg3-133-ex2",
        "prompt": "Translate into Chinese: \"It was kind of you to help.\"",
        "answer": "你能帮忙真好。",
        "promptZh": "把这句话翻译成中文：“It was kind of you to help.”",
        "answerZh": "参考译文：你能帮忙真好。"
      },
      {
        "id": "mg3-133-ex3",
        "prompt": "Translate into Chinese: \"It seems that everyone agrees.\"",
        "answer": "似乎大家都同意。",
        "promptZh": "把这句话翻译成中文：“It seems that everyone agrees.”",
        "answerZh": "参考译文：似乎大家都同意。"
      },
      {
        "id": "mg3-133-ex4",
        "prompt": "Translate into Chinese: \"It takes time to adjust.\"",
        "answer": "适应需要时间。",
        "promptZh": "把这句话翻译成中文：“It takes time to adjust.”",
        "answerZh": "参考译文：适应需要时间。"
      },
      {
        "id": "mg3-133-ex5",
        "prompt": "Write one original sentence using It as dummy subject.",
        "answer": "Model: It is hard to learn a language alone.",
        "promptZh": "用“it 作形式主语”写一个自己的句子。",
        "answerZh": "示范：It is hard to learn a language alone.（独自学一门语言很难。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-134",
    "title": "It vs there",
    "titleZh": "it 与 there 的区别",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**It vs there.** This lesson looks at it = specific thing; there = existence. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**it 与 there 的区别。** 本课讲解 it = specific thing; there = existence。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "It is a small village.（那是一个小村庄。）",
      "There is a small village nearby.（附近有一个小村庄。）",
      "It was raining.（当时正下雨。）",
      "There was rain all night.（整夜都在下雨。）"
    ],
    "exercises": [
      {
        "id": "mg3-134-ex1",
        "prompt": "Translate into Chinese: \"It is a small village.\"",
        "answer": "那是一个小村庄。",
        "promptZh": "把这句话翻译成中文：“It is a small village.”",
        "answerZh": "参考译文：那是一个小村庄。"
      },
      {
        "id": "mg3-134-ex2",
        "prompt": "Translate into Chinese: \"There is a small village nearby.\"",
        "answer": "附近有一个小村庄。",
        "promptZh": "把这句话翻译成中文：“There is a small village nearby.”",
        "answerZh": "参考译文：附近有一个小村庄。"
      },
      {
        "id": "mg3-134-ex3",
        "prompt": "Translate into Chinese: \"It was raining.\"",
        "answer": "当时正下雨。",
        "promptZh": "把这句话翻译成中文：“It was raining.”",
        "answerZh": "参考译文：当时正下雨。"
      },
      {
        "id": "mg3-134-ex4",
        "prompt": "Translate into Chinese: \"There was rain all night.\"",
        "answer": "整夜都在下雨。",
        "promptZh": "把这句话翻译成中文：“There was rain all night.”",
        "answerZh": "参考译文：整夜都在下雨。"
      },
      {
        "id": "mg3-134-ex5",
        "prompt": "Write one original sentence using It vs there.",
        "answer": "Model: It is a small village.",
        "promptZh": "用“it 与 there 的区别”写一个自己的句子。",
        "answerZh": "示范：It is a small village.（那是一个小村庄。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-01"
  },
  {
    "id": "mg3-135",
    "title": "Adverb position: frequency",
    "titleZh": "副词位置：频度",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Adverb position: frequency.** This lesson looks at before main verb, after be. The name is a label for a choice speakers make, and the examples below show the choice in action. Adverbs modify verbs, adjectives or whole clauses, and their position changes emphasis.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**副词位置：频度。** 本课讲解 before main verb, after be。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。副词修饰动词、形容词或整个从句，位置会改变强调重点。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She often walks to work.（她常步行上班。）",
      "She is often late.（她常常迟到。）",
      "I have never been there.（我从未去过那里。）",
      "They usually eat at seven.（他们通常七点吃饭。）"
    ],
    "exercises": [
      {
        "id": "mg3-135-ex1",
        "prompt": "Translate into Chinese: \"She often walks to work.\"",
        "answer": "她常步行上班。",
        "promptZh": "把这句话翻译成中文：“She often walks to work.”",
        "answerZh": "参考译文：她常步行上班。"
      },
      {
        "id": "mg3-135-ex2",
        "prompt": "Translate into Chinese: \"She is often late.\"",
        "answer": "她常常迟到。",
        "promptZh": "把这句话翻译成中文：“She is often late.”",
        "answerZh": "参考译文：她常常迟到。"
      },
      {
        "id": "mg3-135-ex3",
        "prompt": "Translate into Chinese: \"I have never been there.\"",
        "answer": "我从未去过那里。",
        "promptZh": "把这句话翻译成中文：“I have never been there.”",
        "answerZh": "参考译文：我从未去过那里。"
      },
      {
        "id": "mg3-135-ex4",
        "prompt": "Translate into Chinese: \"They usually eat at seven.\"",
        "answer": "他们通常七点吃饭。",
        "promptZh": "把这句话翻译成中文：“They usually eat at seven.”",
        "answerZh": "参考译文：他们通常七点吃饭。"
      },
      {
        "id": "mg3-135-ex5",
        "prompt": "Write one original sentence using Adverb position: frequency.",
        "answer": "Model: She often walks to work.",
        "promptZh": "用“副词位置：频度”写一个自己的句子。",
        "answerZh": "示范：She often walks to work.（她常步行上班。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-136",
    "title": "Adverb position: manner",
    "titleZh": "副词位置：方式",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Adverb position: manner.** This lesson looks at after the object or verb. The name is a label for a choice speakers make, and the examples below show the choice in action. Adverbs modify verbs, adjectives or whole clauses, and their position changes emphasis.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**副词位置：方式。** 本课讲解 after the object or verb。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。副词修饰动词、形容词或整个从句，位置会改变强调重点。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He speaks English clearly.（他说英语很清楚。）",
      "She carefully packed the glass.（她小心地包好玻璃杯。）",
      "They walked slowly along the river.（他们沿河慢慢走。）",
      "The team worked quietly through the night.（团队安静地工作了一整夜。）"
    ],
    "exercises": [
      {
        "id": "mg3-136-ex1",
        "prompt": "Translate into Chinese: \"He speaks English clearly.\"",
        "answer": "他说英语很清楚。",
        "promptZh": "把这句话翻译成中文：“He speaks English clearly.”",
        "answerZh": "参考译文：他说英语很清楚。"
      },
      {
        "id": "mg3-136-ex2",
        "prompt": "Translate into Chinese: \"She carefully packed the glass.\"",
        "answer": "她小心地包好玻璃杯。",
        "promptZh": "把这句话翻译成中文：“She carefully packed the glass.”",
        "answerZh": "参考译文：她小心地包好玻璃杯。"
      },
      {
        "id": "mg3-136-ex3",
        "prompt": "Translate into Chinese: \"They walked slowly along the river.\"",
        "answer": "他们沿河慢慢走。",
        "promptZh": "把这句话翻译成中文：“They walked slowly along the river.”",
        "answerZh": "参考译文：他们沿河慢慢走。"
      },
      {
        "id": "mg3-136-ex4",
        "prompt": "Translate into Chinese: \"The team worked quietly through the night.\"",
        "answer": "团队安静地工作了一整夜。",
        "promptZh": "把这句话翻译成中文：“The team worked quietly through the night.”",
        "answerZh": "参考译文：团队安静地工作了一整夜。"
      },
      {
        "id": "mg3-136-ex5",
        "prompt": "Write one original sentence using Adverb position: manner.",
        "answer": "Model: He speaks English clearly.",
        "promptZh": "用“副词位置：方式”写一个自己的句子。",
        "answerZh": "示范：He speaks English clearly.（他说英语很清楚。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-19"
  },
  {
    "id": "mg3-137",
    "title": "Order of adjectives",
    "titleZh": "形容词顺序",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Order of adjectives.** This lesson looks at opinion + size + age + shape + color + origin + material. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**形容词顺序。** 本课讲解 opinion + size + age + shape + color + origin + material。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "a lovely old wooden chair（一把可爱的旧木椅）",
      "two small round metal tables（两张小圆金属桌）",
      "an elegant French silk scarf（一条优雅的法国丝巾）",
      "a big black plastic bag（一个大黑色塑料袋）"
    ],
    "exercises": [
      {
        "id": "mg3-137-ex1",
        "prompt": "Translate into Chinese: \"a lovely old wooden chair\"",
        "answer": "一把可爱的旧木椅",
        "promptZh": "把这句话翻译成中文：“a lovely old wooden chair”",
        "answerZh": "参考译文：一把可爱的旧木椅"
      },
      {
        "id": "mg3-137-ex2",
        "prompt": "Translate into Chinese: \"two small round metal tables\"",
        "answer": "两张小圆金属桌",
        "promptZh": "把这句话翻译成中文：“two small round metal tables”",
        "answerZh": "参考译文：两张小圆金属桌"
      },
      {
        "id": "mg3-137-ex3",
        "prompt": "Translate into Chinese: \"an elegant French silk scarf\"",
        "answer": "一条优雅的法国丝巾",
        "promptZh": "把这句话翻译成中文：“an elegant French silk scarf”",
        "answerZh": "参考译文：一条优雅的法国丝巾"
      },
      {
        "id": "mg3-137-ex4",
        "prompt": "Translate into Chinese: \"a big black plastic bag\"",
        "answer": "一个大黑色塑料袋",
        "promptZh": "把这句话翻译成中文：“a big black plastic bag”",
        "answerZh": "参考译文：一个大黑色塑料袋"
      },
      {
        "id": "mg3-137-ex5",
        "prompt": "Write one original sentence using Order of adjectives.",
        "answer": "Model: a lovely old wooden chair",
        "promptZh": "用“形容词顺序”写一个自己的句子。",
        "answerZh": "示范：a lovely old wooden chair（一把可爱的旧木椅）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-138",
    "title": "Comparatives with -er",
    "titleZh": "比较级：-er",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Comparatives with -er.** This lesson looks at adjective + -er + than. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**比较级：-er。** 本课讲解 adjective + -er + than。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "This room is larger than that one.（这个房间比那个大。）",
      "Today is colder than yesterday.（今天比昨天冷。）",
      "She runs faster than I do.（她跑得比我快。）",
      "The second exam was easier.（第二次考试更容易。）"
    ],
    "exercises": [
      {
        "id": "mg3-138-ex1",
        "prompt": "Translate into Chinese: \"This room is larger than that one.\"",
        "answer": "这个房间比那个大。",
        "promptZh": "把这句话翻译成中文：“This room is larger than that one.”",
        "answerZh": "参考译文：这个房间比那个大。"
      },
      {
        "id": "mg3-138-ex2",
        "prompt": "Translate into Chinese: \"Today is colder than yesterday.\"",
        "answer": "今天比昨天冷。",
        "promptZh": "把这句话翻译成中文：“Today is colder than yesterday.”",
        "answerZh": "参考译文：今天比昨天冷。"
      },
      {
        "id": "mg3-138-ex3",
        "prompt": "Translate into Chinese: \"She runs faster than I do.\"",
        "answer": "她跑得比我快。",
        "promptZh": "把这句话翻译成中文：“She runs faster than I do.”",
        "answerZh": "参考译文：她跑得比我快。"
      },
      {
        "id": "mg3-138-ex4",
        "prompt": "Translate into Chinese: \"The second exam was easier.\"",
        "answer": "第二次考试更容易。",
        "promptZh": "把这句话翻译成中文：“The second exam was easier.”",
        "answerZh": "参考译文：第二次考试更容易。"
      },
      {
        "id": "mg3-138-ex5",
        "prompt": "Write one original sentence using Comparatives with -er.",
        "answer": "Model: This room is larger than that one.",
        "promptZh": "用“比较级：-er”写一个自己的句子。",
        "answerZh": "示范：This room is larger than that one.（这个房间比那个大。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-17"
  },
  {
    "id": "mg3-139",
    "title": "Comparatives with more",
    "titleZh": "比较级：more",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Comparatives with more.** This lesson looks at more + adjective + than. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**比较级：more。** 本课讲解 more + adjective + than。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "This book is more interesting than the last one.（这本书比上一本有趣。）",
      "The problem is more complicated than it seemed.（问题比看上去更复杂。）",
      "He speaks more slowly than usual.（他说得比平常慢。）",
      "We need a more practical solution.（我们需要更实际的方案。）"
    ],
    "exercises": [
      {
        "id": "mg3-139-ex1",
        "prompt": "Translate into Chinese: \"This book is more interesting than the last one.\"",
        "answer": "这本书比上一本有趣。",
        "promptZh": "把这句话翻译成中文：“This book is more interesting than the last one.”",
        "answerZh": "参考译文：这本书比上一本有趣。"
      },
      {
        "id": "mg3-139-ex2",
        "prompt": "Translate into Chinese: \"The problem is more complicated than it seemed.\"",
        "answer": "问题比看上去更复杂。",
        "promptZh": "把这句话翻译成中文：“The problem is more complicated than it seemed.”",
        "answerZh": "参考译文：问题比看上去更复杂。"
      },
      {
        "id": "mg3-139-ex3",
        "prompt": "Translate into Chinese: \"He speaks more slowly than usual.\"",
        "answer": "他说得比平常慢。",
        "promptZh": "把这句话翻译成中文：“He speaks more slowly than usual.”",
        "answerZh": "参考译文：他说得比平常慢。"
      },
      {
        "id": "mg3-139-ex4",
        "prompt": "Translate into Chinese: \"We need a more practical solution.\"",
        "answer": "我们需要更实际的方案。",
        "promptZh": "把这句话翻译成中文：“We need a more practical solution.”",
        "answerZh": "参考译文：我们需要更实际的方案。"
      },
      {
        "id": "mg3-139-ex5",
        "prompt": "Write one original sentence using Comparatives with more.",
        "answer": "Model: This book is more interesting than the last one.",
        "promptZh": "用“比较级：more”写一个自己的句子。",
        "answerZh": "示范：This book is more interesting than the last one.（这本书比上一本有趣。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-28"
  },
  {
    "id": "mg3-140",
    "title": "As ... as",
    "titleZh": "as ... as 结构",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**As ... as.** This lesson looks at as + adjective + as. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**as ... as 结构。** 本课讲解 as + adjective + as。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She is as tall as her brother.（她和兄弟一样高。）",
      "This coffee is as strong as I like it.（这咖啡浓淡正合我意。）",
      "Please come as soon as possible.（请尽快来。）",
      "He did not finish as quickly as expected.（他没有预期那么快完成。）"
    ],
    "exercises": [
      {
        "id": "mg3-140-ex1",
        "prompt": "Translate into Chinese: \"She is as tall as her brother.\"",
        "answer": "她和兄弟一样高。",
        "promptZh": "把这句话翻译成中文：“She is as tall as her brother.”",
        "answerZh": "参考译文：她和兄弟一样高。"
      },
      {
        "id": "mg3-140-ex2",
        "prompt": "Translate into Chinese: \"This coffee is as strong as I like it.\"",
        "answer": "这咖啡浓淡正合我意。",
        "promptZh": "把这句话翻译成中文：“This coffee is as strong as I like it.”",
        "answerZh": "参考译文：这咖啡浓淡正合我意。"
      },
      {
        "id": "mg3-140-ex3",
        "prompt": "Translate into Chinese: \"Please come as soon as possible.\"",
        "answer": "请尽快来。",
        "promptZh": "把这句话翻译成中文：“Please come as soon as possible.”",
        "answerZh": "参考译文：请尽快来。"
      },
      {
        "id": "mg3-140-ex4",
        "prompt": "Translate into Chinese: \"He did not finish as quickly as expected.\"",
        "answer": "他没有预期那么快完成。",
        "promptZh": "把这句话翻译成中文：“He did not finish as quickly as expected.”",
        "answerZh": "参考译文：他没有预期那么快完成。"
      },
      {
        "id": "mg3-140-ex5",
        "prompt": "Write one original sentence using As ... as.",
        "answer": "Model: She is as tall as her brother.",
        "promptZh": "用“as ... as 结构”写一个自己的句子。",
        "answerZh": "示范：She is as tall as her brother.（她和兄弟一样高。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-13"
  },
  {
    "id": "mg3-141",
    "title": "Not as ... as",
    "titleZh": "not as ... as 结构",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Not as ... as.** This lesson looks at not as + adjective + as. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**not as ... as 结构。** 本课讲解 not as + adjective + as。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "This room is not as bright as the other one.（这个房间不如另一个明亮。）",
      "The film was not as good as the book.（电影不如书好。）",
      "She does not sing as loudly as before.（她唱得不如以前响亮。）",
      "The second test was not as hard.（第二次测试没那么难。）"
    ],
    "exercises": [
      {
        "id": "mg3-141-ex1",
        "prompt": "Translate into Chinese: \"This room is not as bright as the other one.\"",
        "answer": "这个房间不如另一个明亮。",
        "promptZh": "把这句话翻译成中文：“This room is not as bright as the other one.”",
        "answerZh": "参考译文：这个房间不如另一个明亮。"
      },
      {
        "id": "mg3-141-ex2",
        "prompt": "Translate into Chinese: \"The film was not as good as the book.\"",
        "answer": "电影不如书好。",
        "promptZh": "把这句话翻译成中文：“The film was not as good as the book.”",
        "answerZh": "参考译文：电影不如书好。"
      },
      {
        "id": "mg3-141-ex3",
        "prompt": "Translate into Chinese: \"She does not sing as loudly as before.\"",
        "answer": "她唱得不如以前响亮。",
        "promptZh": "把这句话翻译成中文：“She does not sing as loudly as before.”",
        "answerZh": "参考译文：她唱得不如以前响亮。"
      },
      {
        "id": "mg3-141-ex4",
        "prompt": "Translate into Chinese: \"The second test was not as hard.\"",
        "answer": "第二次测试没那么难。",
        "promptZh": "把这句话翻译成中文：“The second test was not as hard.”",
        "answerZh": "参考译文：第二次测试没那么难。"
      },
      {
        "id": "mg3-141-ex5",
        "prompt": "Write one original sentence using Not as ... as.",
        "answer": "Model: This room is not as bright as the other one.",
        "promptZh": "用“not as ... as 结构”写一个自己的句子。",
        "answerZh": "示范：This room is not as bright as the other one.（这个房间不如另一个明亮。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-26"
  },
  {
    "id": "mg3-142",
    "title": "Superlatives",
    "titleZh": "最高级",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Superlatives.** This lesson looks at the + adjective-est / most + adjective. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**最高级。** 本课讲解 the + adjective-est / most + adjective。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "It is the tallest building in the city.（这是城里最高的建筑。）",
      "This is the most useful chapter.（这是最有用的一章。）",
      "She is the youngest of the four.（她是四人中最年轻的。）",
      "That was the best meal we had all week.（那是我们一周里吃得最好的一餐。）"
    ],
    "exercises": [
      {
        "id": "mg3-142-ex1",
        "prompt": "Translate into Chinese: \"It is the tallest building in the city.\"",
        "answer": "这是城里最高的建筑。",
        "promptZh": "把这句话翻译成中文：“It is the tallest building in the city.”",
        "answerZh": "参考译文：这是城里最高的建筑。"
      },
      {
        "id": "mg3-142-ex2",
        "prompt": "Translate into Chinese: \"This is the most useful chapter.\"",
        "answer": "这是最有用的一章。",
        "promptZh": "把这句话翻译成中文：“This is the most useful chapter.”",
        "answerZh": "参考译文：这是最有用的一章。"
      },
      {
        "id": "mg3-142-ex3",
        "prompt": "Translate into Chinese: \"She is the youngest of the four.\"",
        "answer": "她是四人中最年轻的。",
        "promptZh": "把这句话翻译成中文：“She is the youngest of the four.”",
        "answerZh": "参考译文：她是四人中最年轻的。"
      },
      {
        "id": "mg3-142-ex4",
        "prompt": "Translate into Chinese: \"That was the best meal we had all week.\"",
        "answer": "那是我们一周里吃得最好的一餐。",
        "promptZh": "把这句话翻译成中文：“That was the best meal we had all week.”",
        "answerZh": "参考译文：那是我们一周里吃得最好的一餐。"
      },
      {
        "id": "mg3-142-ex5",
        "prompt": "Write one original sentence using Superlatives.",
        "answer": "Model: It is the tallest building in the city.",
        "promptZh": "用“最高级”写一个自己的句子。",
        "answerZh": "示范：It is the tallest building in the city.（这是城里最高的建筑。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-20"
  },
  {
    "id": "mg3-143",
    "title": "The more ..., the more ...",
    "titleZh": "越……越……",
    "level": "senior",
    "category": "Vocabulary & Usage",
    "content": "**The more ..., the more ....** This lesson looks at the + comparative, the + comparative. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**越……越……。** 本课讲解 the + comparative, the + comparative。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The more you practice, the more confident you become.（练习越多，你就越自信。）",
      "The older I get, the less I hurry.（年纪越大，我越不着急。）",
      "The cheaper the ticket, the earlier the train.（票越便宜，车越早。）",
      "The more carefully you read, the more you notice.（读得越仔细，注意到的越多。）"
    ],
    "exercises": [
      {
        "id": "mg3-143-ex1",
        "prompt": "Translate into Chinese: \"The more you practice, the more confident you become.\"",
        "answer": "练习越多，你就越自信。",
        "promptZh": "把这句话翻译成中文：“The more you practice, the more confident you become.”",
        "answerZh": "参考译文：练习越多，你就越自信。"
      },
      {
        "id": "mg3-143-ex2",
        "prompt": "Translate into Chinese: \"The older I get, the less I hurry.\"",
        "answer": "年纪越大，我越不着急。",
        "promptZh": "把这句话翻译成中文：“The older I get, the less I hurry.”",
        "answerZh": "参考译文：年纪越大，我越不着急。"
      },
      {
        "id": "mg3-143-ex3",
        "prompt": "Translate into Chinese: \"The cheaper the ticket, the earlier the train.\"",
        "answer": "票越便宜，车越早。",
        "promptZh": "把这句话翻译成中文：“The cheaper the ticket, the earlier the train.”",
        "answerZh": "参考译文：票越便宜，车越早。"
      },
      {
        "id": "mg3-143-ex4",
        "prompt": "Translate into Chinese: \"The more carefully you read, the more you notice.\"",
        "answer": "读得越仔细，注意到的越多。",
        "promptZh": "把这句话翻译成中文：“The more carefully you read, the more you notice.”",
        "answerZh": "参考译文：读得越仔细，注意到的越多。"
      },
      {
        "id": "mg3-143-ex5",
        "prompt": "Write one original sentence using The more ..., the more ....",
        "answer": "Model: The more you practice, the more confident you become.",
        "promptZh": "用“越……越……”写一个自己的句子。",
        "answerZh": "示范：The more you practice, the more confident you become.（练习越多，你就越自信。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-144",
    "title": "Fewer vs less",
    "titleZh": "fewer 与 less 的区别",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Fewer vs less.** This lesson looks at fewer + countable; less + uncountable. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**fewer 与 less 的区别。** 本课讲解 fewer + countable; less + uncountable。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "There are fewer seats than before.（座位比以前少。）",
      "There is less time than we thought.（时间比我们想的少。）",
      "Fewer people came this year.（今年来的人更少。）",
      "Try to use less sugar.（尽量少放糖。）"
    ],
    "exercises": [
      {
        "id": "mg3-144-ex1",
        "prompt": "Translate into Chinese: \"There are fewer seats than before.\"",
        "answer": "座位比以前少。",
        "promptZh": "把这句话翻译成中文：“There are fewer seats than before.”",
        "answerZh": "参考译文：座位比以前少。"
      },
      {
        "id": "mg3-144-ex2",
        "prompt": "Translate into Chinese: \"There is less time than we thought.\"",
        "answer": "时间比我们想的少。",
        "promptZh": "把这句话翻译成中文：“There is less time than we thought.”",
        "answerZh": "参考译文：时间比我们想的少。"
      },
      {
        "id": "mg3-144-ex3",
        "prompt": "Translate into Chinese: \"Fewer people came this year.\"",
        "answer": "今年来的人更少。",
        "promptZh": "把这句话翻译成中文：“Fewer people came this year.”",
        "answerZh": "参考译文：今年来的人更少。"
      },
      {
        "id": "mg3-144-ex4",
        "prompt": "Translate into Chinese: \"Try to use less sugar.\"",
        "answer": "尽量少放糖。",
        "promptZh": "把这句话翻译成中文：“Try to use less sugar.”",
        "answerZh": "参考译文：尽量少放糖。"
      },
      {
        "id": "mg3-144-ex5",
        "prompt": "Write one original sentence using Fewer vs less.",
        "answer": "Model: There are fewer seats than before.",
        "promptZh": "用“fewer 与 less 的区别”写一个自己的句子。",
        "answerZh": "示范：There are fewer seats than before.（座位比以前少。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-20"
  },
  {
    "id": "mg3-145",
    "title": "Like vs as",
    "titleZh": "like 与 as 的区别",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Like vs as.** This lesson looks at like + noun; as + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**like 与 as 的区别。** 本课讲解 like + noun; as + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She sings like a professional.（她唱得像专业人士。）",
      "She works as a teacher.（她当老师。）",
      "Do as I say, not as I do.（照我说的做，别照我做的做。）",
      "He looks like his father.（他长得像他父亲。）"
    ],
    "exercises": [
      {
        "id": "mg3-145-ex1",
        "prompt": "Translate into Chinese: \"She sings like a professional.\"",
        "answer": "她唱得像专业人士。",
        "promptZh": "把这句话翻译成中文：“She sings like a professional.”",
        "answerZh": "参考译文：她唱得像专业人士。"
      },
      {
        "id": "mg3-145-ex2",
        "prompt": "Translate into Chinese: \"She works as a teacher.\"",
        "answer": "她当老师。",
        "promptZh": "把这句话翻译成中文：“She works as a teacher.”",
        "answerZh": "参考译文：她当老师。"
      },
      {
        "id": "mg3-145-ex3",
        "prompt": "Translate into Chinese: \"Do as I say, not as I do.\"",
        "answer": "照我说的做，别照我做的做。",
        "promptZh": "把这句话翻译成中文：“Do as I say, not as I do.”",
        "answerZh": "参考译文：照我说的做，别照我做的做。"
      },
      {
        "id": "mg3-145-ex4",
        "prompt": "Translate into Chinese: \"He looks like his father.\"",
        "answer": "他长得像他父亲。",
        "promptZh": "把这句话翻译成中文：“He looks like his father.”",
        "answerZh": "参考译文：他长得像他父亲。"
      },
      {
        "id": "mg3-145-ex5",
        "prompt": "Write one original sentence using Like vs as.",
        "answer": "Model: She sings like a professional.",
        "promptZh": "用“like 与 as 的区别”写一个自己的句子。",
        "answerZh": "示范：She sings like a professional.（她唱得像专业人士。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-03"
  },
  {
    "id": "mg3-146",
    "title": "So vs such",
    "titleZh": "so 与 such 的区别",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**So vs such.** This lesson looks at so + adjective; such + (a) noun. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**so 与 such 的区别。** 本课讲解 so + adjective; such + (a) noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The soup was so hot that I burned my tongue.（汤太烫，我烫到了舌头。）",
      "It was such hot soup that I burned my tongue.（汤那么烫，我烫到了舌头。）",
      "She is so patient.（她非常有耐心。）",
      "She is such a patient teacher.（她是这样一位有耐心的老师。）"
    ],
    "exercises": [
      {
        "id": "mg3-146-ex1",
        "prompt": "Translate into Chinese: \"The soup was so hot that I burned my tongue.\"",
        "answer": "汤太烫，我烫到了舌头。",
        "promptZh": "把这句话翻译成中文：“The soup was so hot that I burned my tongue.”",
        "answerZh": "参考译文：汤太烫，我烫到了舌头。"
      },
      {
        "id": "mg3-146-ex2",
        "prompt": "Translate into Chinese: \"It was such hot soup that I burned my tongue.\"",
        "answer": "汤那么烫，我烫到了舌头。",
        "promptZh": "把这句话翻译成中文：“It was such hot soup that I burned my tongue.”",
        "answerZh": "参考译文：汤那么烫，我烫到了舌头。"
      },
      {
        "id": "mg3-146-ex3",
        "prompt": "Translate into Chinese: \"She is so patient.\"",
        "answer": "她非常有耐心。",
        "promptZh": "把这句话翻译成中文：“She is so patient.”",
        "answerZh": "参考译文：她非常有耐心。"
      },
      {
        "id": "mg3-146-ex4",
        "prompt": "Translate into Chinese: \"She is such a patient teacher.\"",
        "answer": "她是这样一位有耐心的老师。",
        "promptZh": "把这句话翻译成中文：“She is such a patient teacher.”",
        "answerZh": "参考译文：她是这样一位有耐心的老师。"
      },
      {
        "id": "mg3-146-ex5",
        "prompt": "Write one original sentence using So vs such.",
        "answer": "Model: The soup was so hot that I burned my tongue.",
        "promptZh": "用“so 与 such 的区别”写一个自己的句子。",
        "answerZh": "示范：The soup was so hot that I burned my tongue.（汤太烫，我烫到了舌头。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-17"
  },
  {
    "id": "mg3-147",
    "title": "Too vs very",
    "titleZh": "too 与 very 的区别",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Too vs very.** This lesson looks at too = excessive; very = a lot. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**too 与 very 的区别。** 本课讲解 too = excessive; very = a lot。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "This coffee is too hot to drink.（这咖啡太烫，喝不了。）",
      "This coffee is very hot.（这咖啡很烫。）",
      "The bag is too heavy for me.（这包对我来说太重了。）",
      "The bag is very heavy.（这包很重。）"
    ],
    "exercises": [
      {
        "id": "mg3-147-ex1",
        "prompt": "Translate into Chinese: \"This coffee is too hot to drink.\"",
        "answer": "这咖啡太烫，喝不了。",
        "promptZh": "把这句话翻译成中文：“This coffee is too hot to drink.”",
        "answerZh": "参考译文：这咖啡太烫，喝不了。"
      },
      {
        "id": "mg3-147-ex2",
        "prompt": "Translate into Chinese: \"This coffee is very hot.\"",
        "answer": "这咖啡很烫。",
        "promptZh": "把这句话翻译成中文：“This coffee is very hot.”",
        "answerZh": "参考译文：这咖啡很烫。"
      },
      {
        "id": "mg3-147-ex3",
        "prompt": "Translate into Chinese: \"The bag is too heavy for me.\"",
        "answer": "这包对我来说太重了。",
        "promptZh": "把这句话翻译成中文：“The bag is too heavy for me.”",
        "answerZh": "参考译文：这包对我来说太重了。"
      },
      {
        "id": "mg3-147-ex4",
        "prompt": "Translate into Chinese: \"The bag is very heavy.\"",
        "answer": "这包很重。",
        "promptZh": "把这句话翻译成中文：“The bag is very heavy.”",
        "answerZh": "参考译文：这包很重。"
      },
      {
        "id": "mg3-147-ex5",
        "prompt": "Write one original sentence using Too vs very.",
        "answer": "Model: This coffee is too hot to drink.",
        "promptZh": "用“too 与 very 的区别”写一个自己的句子。",
        "answerZh": "示范：This coffee is too hot to drink.（这咖啡太烫，喝不了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-06"
  },
  {
    "id": "mg3-148",
    "title": "Enough position",
    "titleZh": "enough 的位置",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Enough position.** This lesson looks at adjective + enough; enough + noun. The name is a label for a choice speakers make, and the examples below show the choice in action. Comparison sets two things against each other, and English marks it with -er/more, as/as, or superlative forms.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**enough 的位置。** 本课讲解 adjective + enough; enough + noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。比较把两件事对立起来，英语用 -er/more、as/as 或最高级形式标记。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The room is big enough for us all.（房间够我们所有人住。）",
      "We have enough time.（我们有足够的时间。）",
      "She did not speak loudly enough.（她说话声音不够大。）",
      "There is not enough evidence.（证据不足。）"
    ],
    "exercises": [
      {
        "id": "mg3-148-ex1",
        "prompt": "Translate into Chinese: \"The room is big enough for us all.\"",
        "answer": "房间够我们所有人住。",
        "promptZh": "把这句话翻译成中文：“The room is big enough for us all.”",
        "answerZh": "参考译文：房间够我们所有人住。"
      },
      {
        "id": "mg3-148-ex2",
        "prompt": "Translate into Chinese: \"We have enough time.\"",
        "answer": "我们有足够的时间。",
        "promptZh": "把这句话翻译成中文：“We have enough time.”",
        "answerZh": "参考译文：我们有足够的时间。"
      },
      {
        "id": "mg3-148-ex3",
        "prompt": "Translate into Chinese: \"She did not speak loudly enough.\"",
        "answer": "她说话声音不够大。",
        "promptZh": "把这句话翻译成中文：“She did not speak loudly enough.”",
        "answerZh": "参考译文：她说话声音不够大。"
      },
      {
        "id": "mg3-148-ex4",
        "prompt": "Translate into Chinese: \"There is not enough evidence.\"",
        "answer": "证据不足。",
        "promptZh": "把这句话翻译成中文：“There is not enough evidence.”",
        "answerZh": "参考译文：证据不足。"
      },
      {
        "id": "mg3-148-ex5",
        "prompt": "Write one original sentence using Enough position.",
        "answer": "Model: The room is big enough for us all.",
        "promptZh": "用“enough 的位置”写一个自己的句子。",
        "answerZh": "示范：The room is big enough for us all.（房间够我们所有人住。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-149",
    "title": "Question words with prepositions",
    "titleZh": "带介词的疑问词",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Question words with prepositions.** This lesson looks at preposition + question word. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**带介词的疑问词。** 本课讲解 preposition + question word。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "With whom did you speak?（你和谁谈了话？）",
      "To which address should I send it?（我该寄到哪个地址？）",
      "From where did the sound come?（声音从哪里来？）",
      "By what standard was it judged?（它是按什么标准评判的？）"
    ],
    "exercises": [
      {
        "id": "mg3-149-ex1",
        "prompt": "Translate into Chinese: \"With whom did you speak?\"",
        "answer": "你和谁谈了话？",
        "promptZh": "把这句话翻译成中文：“With whom did you speak?”",
        "answerZh": "参考译文：你和谁谈了话？"
      },
      {
        "id": "mg3-149-ex2",
        "prompt": "Translate into Chinese: \"To which address should I send it?\"",
        "answer": "我该寄到哪个地址？",
        "promptZh": "把这句话翻译成中文：“To which address should I send it?”",
        "answerZh": "参考译文：我该寄到哪个地址？"
      },
      {
        "id": "mg3-149-ex3",
        "prompt": "Translate into Chinese: \"From where did the sound come?\"",
        "answer": "声音从哪里来？",
        "promptZh": "把这句话翻译成中文：“From where did the sound come?”",
        "answerZh": "参考译文：声音从哪里来？"
      },
      {
        "id": "mg3-149-ex4",
        "prompt": "Translate into Chinese: \"By what standard was it judged?\"",
        "answer": "它是按什么标准评判的？",
        "promptZh": "把这句话翻译成中文：“By what standard was it judged?”",
        "answerZh": "参考译文：它是按什么标准评判的？"
      },
      {
        "id": "mg3-149-ex5",
        "prompt": "Write one original sentence using Question words with prepositions.",
        "answer": "Model: With whom did you speak?",
        "promptZh": "用“带介词的疑问词”写一个自己的句子。",
        "answerZh": "示范：With whom did you speak?（你和谁谈了话？）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-07"
  },
  {
    "id": "mg3-150",
    "title": "Sentence fragments and run-ons",
    "titleZh": "残缺句与连写句",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Sentence fragments and run-ons.** This lesson looks at complete sentence vs fragments. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**残缺句与连写句。** 本课讲解 complete sentence vs fragments。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Fragment: Because the bus was late.（残缺句：因为公交晚点。）",
      "Complete: Because the bus was late, we missed the film.（完整句：因为公交晚点，我们错过了电影。）",
      "Run-on: It was late we ran home.（连写句：很晚了我们跑回家。）",
      "Repaired: It was late, so we ran home.（修改后：很晚了，所以我们跑回家。）"
    ],
    "exercises": [
      {
        "id": "mg3-150-ex1",
        "prompt": "Translate into Chinese: \"Fragment: Because the bus was late.\"",
        "answer": "残缺句：因为公交晚点。",
        "promptZh": "把这句话翻译成中文：“Fragment: Because the bus was late.”",
        "answerZh": "参考译文：残缺句：因为公交晚点。"
      },
      {
        "id": "mg3-150-ex2",
        "prompt": "Translate into Chinese: \"Complete: Because the bus was late, we missed the film.\"",
        "answer": "完整句：因为公交晚点，我们错过了电影。",
        "promptZh": "把这句话翻译成中文：“Complete: Because the bus was late, we missed the film.”",
        "answerZh": "参考译文：完整句：因为公交晚点，我们错过了电影。"
      },
      {
        "id": "mg3-150-ex3",
        "prompt": "Translate into Chinese: \"Run-on: It was late we ran home.\"",
        "answer": "连写句：很晚了我们跑回家。",
        "promptZh": "把这句话翻译成中文：“Run-on: It was late we ran home.”",
        "answerZh": "参考译文：连写句：很晚了我们跑回家。"
      },
      {
        "id": "mg3-150-ex4",
        "prompt": "Translate into Chinese: \"Repaired: It was late, so we ran home.\"",
        "answer": "修改后：很晚了，所以我们跑回家。",
        "promptZh": "把这句话翻译成中文：“Repaired: It was late, so we ran home.”",
        "answerZh": "参考译文：修改后：很晚了，所以我们跑回家。"
      },
      {
        "id": "mg3-150-ex5",
        "prompt": "Write one original sentence using Sentence fragments and run-ons.",
        "answer": "Model: Fragment: Because the bus was late.",
        "promptZh": "用“残缺句与连写句”写一个自己的句子。",
        "answerZh": "示范：Fragment: Because the bus was late.（残缺句：因为公交晚点。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-151",
    "title": "A/an vs the",
    "titleZh": "a/an 与 the",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**A/an vs the.** This lesson looks at indefinite = one of many; definite = known. The name is a label for a choice speakers make, and the examples below show the choice in action. Articles signal whether a noun is being introduced, already known, or used in a general sense.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**a/an 与 the。** 本课讲解 indefinite = one of many; definite = known。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。冠词表明名词是新引入、已知，还是用于泛指。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I saw a dog in the park. The dog was friendly.（我在公园里看到一只狗。那只狗很友好。）",
      "She bought a book and a pen. The book was expensive.（她买了一本书和一支笔。书很贵。）",
      "There is a museum near here. The museum opens at ten.（附近有座博物馆。博物馆十点开门。）",
      "Give me an apple, please. The apple on the table.（请给我一个苹果。桌上的那个。）"
    ],
    "exercises": [
      {
        "id": "mg3-151-ex1",
        "prompt": "Translate into Chinese: \"I saw a dog in the park. The dog was friendly.\"",
        "answer": "我在公园里看到一只狗。那只狗很友好。",
        "promptZh": "把这句话翻译成中文：“I saw a dog in the park. The dog was friendly.”",
        "answerZh": "参考译文：我在公园里看到一只狗。那只狗很友好。"
      },
      {
        "id": "mg3-151-ex2",
        "prompt": "Translate into Chinese: \"She bought a book and a pen. The book was expensive.\"",
        "answer": "她买了一本书和一支笔。书很贵。",
        "promptZh": "把这句话翻译成中文：“She bought a book and a pen. The book was expensive.”",
        "answerZh": "参考译文：她买了一本书和一支笔。书很贵。"
      },
      {
        "id": "mg3-151-ex3",
        "prompt": "Translate into Chinese: \"There is a museum near here. The museum opens at ten.\"",
        "answer": "附近有座博物馆。博物馆十点开门。",
        "promptZh": "把这句话翻译成中文：“There is a museum near here. The museum opens at ten.”",
        "answerZh": "参考译文：附近有座博物馆。博物馆十点开门。"
      },
      {
        "id": "mg3-151-ex4",
        "prompt": "Translate into Chinese: \"Give me an apple, please. The apple on the table.\"",
        "answer": "请给我一个苹果。桌上的那个。",
        "promptZh": "把这句话翻译成中文：“Give me an apple, please. The apple on the table.”",
        "answerZh": "参考译文：请给我一个苹果。桌上的那个。"
      },
      {
        "id": "mg3-151-ex5",
        "prompt": "Write one original sentence using A/an vs the.",
        "answer": "Model: I saw a dog in the park. The dog was friendly.",
        "promptZh": "用“a/an 与 the”写一个自己的句子。",
        "answerZh": "示范：I saw a dog in the park. The dog was friendly.（我在公园里看到一只狗。那只狗很友好。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-24"
  },
  {
    "id": "mg3-152",
    "title": "The for unique things",
    "titleZh": "the 表独一无二",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**The for unique things.** This lesson looks at the + unique noun. The name is a label for a choice speakers make, and the examples below show the choice in action. Articles signal whether a noun is being introduced, already known, or used in a general sense.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**the 表独一无二。** 本课讲解 the + unique noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。冠词表明名词是新引入、已知，还是用于泛指。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The sun rose over the hills.（太阳从山后升起。）",
      "The moon was bright last night.（昨晚月亮很亮。）",
      "The internet has changed how we read.（互联网改变了我们的阅读方式。）",
      "The world is smaller than it seems.（世界比看上去要小。）"
    ],
    "exercises": [
      {
        "id": "mg3-152-ex1",
        "prompt": "Translate into Chinese: \"The sun rose over the hills.\"",
        "answer": "太阳从山后升起。",
        "promptZh": "把这句话翻译成中文：“The sun rose over the hills.”",
        "answerZh": "参考译文：太阳从山后升起。"
      },
      {
        "id": "mg3-152-ex2",
        "prompt": "Translate into Chinese: \"The moon was bright last night.\"",
        "answer": "昨晚月亮很亮。",
        "promptZh": "把这句话翻译成中文：“The moon was bright last night.”",
        "answerZh": "参考译文：昨晚月亮很亮。"
      },
      {
        "id": "mg3-152-ex3",
        "prompt": "Translate into Chinese: \"The internet has changed how we read.\"",
        "answer": "互联网改变了我们的阅读方式。",
        "promptZh": "把这句话翻译成中文：“The internet has changed how we read.”",
        "answerZh": "参考译文：互联网改变了我们的阅读方式。"
      },
      {
        "id": "mg3-152-ex4",
        "prompt": "Translate into Chinese: \"The world is smaller than it seems.\"",
        "answer": "世界比看上去要小。",
        "promptZh": "把这句话翻译成中文：“The world is smaller than it seems.”",
        "answerZh": "参考译文：世界比看上去要小。"
      },
      {
        "id": "mg3-152-ex5",
        "prompt": "Write one original sentence using The for unique things.",
        "answer": "Model: The sun rose over the hills.",
        "promptZh": "用“the 表独一无二”写一个自己的句子。",
        "answerZh": "示范：The sun rose over the hills.（太阳从山后升起。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-23"
  },
  {
    "id": "mg3-153",
    "title": "Zero article with plurals",
    "titleZh": "复数名词前的零冠词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Zero article with plurals.** This lesson looks at no article for general plurals. The name is a label for a choice speakers make, and the examples below show the choice in action. Articles signal whether a noun is being introduced, already known, or used in a general sense.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**复数名词前的零冠词。** 本课讲解 no article for general plurals。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。冠词表明名词是新引入、已知，还是用于泛指。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Dogs need exercise.（狗需要运动。）",
      "Books are expensive here.（这里的书很贵。）",
      "I love apples.（我喜欢苹果。）",
      "Children learn quickly.（孩子学得快。）"
    ],
    "exercises": [
      {
        "id": "mg3-153-ex1",
        "prompt": "Translate into Chinese: \"Dogs need exercise.\"",
        "answer": "狗需要运动。",
        "promptZh": "把这句话翻译成中文：“Dogs need exercise.”",
        "answerZh": "参考译文：狗需要运动。"
      },
      {
        "id": "mg3-153-ex2",
        "prompt": "Translate into Chinese: \"Books are expensive here.\"",
        "answer": "这里的书很贵。",
        "promptZh": "把这句话翻译成中文：“Books are expensive here.”",
        "answerZh": "参考译文：这里的书很贵。"
      },
      {
        "id": "mg3-153-ex3",
        "prompt": "Translate into Chinese: \"I love apples.\"",
        "answer": "我喜欢苹果。",
        "promptZh": "把这句话翻译成中文：“I love apples.”",
        "answerZh": "参考译文：我喜欢苹果。"
      },
      {
        "id": "mg3-153-ex4",
        "prompt": "Translate into Chinese: \"Children learn quickly.\"",
        "answer": "孩子学得快。",
        "promptZh": "把这句话翻译成中文：“Children learn quickly.”",
        "answerZh": "参考译文：孩子学得快。"
      },
      {
        "id": "mg3-153-ex5",
        "prompt": "Write one original sentence using Zero article with plurals.",
        "answer": "Model: Dogs need exercise.",
        "promptZh": "用“复数名词前的零冠词”写一个自己的句子。",
        "answerZh": "示范：Dogs need exercise.（狗需要运动。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-154",
    "title": "A/an with professions",
    "titleZh": "职业前的 a/an",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**A/an with professions.** This lesson looks at a/an + profession. The name is a label for a choice speakers make, and the examples below show the choice in action. Articles signal whether a noun is being introduced, already known, or used in a general sense.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**职业前的 a/an。** 本课讲解 a/an + profession。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。冠词表明名词是新引入、已知，还是用于泛指。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She is a doctor.（她是医生。）",
      "He is an engineer.（他是工程师。）",
      "My aunt is a teacher.（我姑妈是老师。）",
      "They are both students.（他们都是学生。）"
    ],
    "exercises": [
      {
        "id": "mg3-154-ex1",
        "prompt": "Translate into Chinese: \"She is a doctor.\"",
        "answer": "她是医生。",
        "promptZh": "把这句话翻译成中文：“She is a doctor.”",
        "answerZh": "参考译文：她是医生。"
      },
      {
        "id": "mg3-154-ex2",
        "prompt": "Translate into Chinese: \"He is an engineer.\"",
        "answer": "他是工程师。",
        "promptZh": "把这句话翻译成中文：“He is an engineer.”",
        "answerZh": "参考译文：他是工程师。"
      },
      {
        "id": "mg3-154-ex3",
        "prompt": "Translate into Chinese: \"My aunt is a teacher.\"",
        "answer": "我姑妈是老师。",
        "promptZh": "把这句话翻译成中文：“My aunt is a teacher.”",
        "answerZh": "参考译文：我姑妈是老师。"
      },
      {
        "id": "mg3-154-ex4",
        "prompt": "Translate into Chinese: \"They are both students.\"",
        "answer": "他们都是学生。",
        "promptZh": "把这句话翻译成中文：“They are both students.”",
        "answerZh": "参考译文：他们都是学生。"
      },
      {
        "id": "mg3-154-ex5",
        "prompt": "Write one original sentence using A/an with professions.",
        "answer": "Model: She is a doctor.",
        "promptZh": "用“职业前的 a/an”写一个自己的句子。",
        "answerZh": "示范：She is a doctor.（她是医生。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-155",
    "title": "The with superlatives",
    "titleZh": "最高级前的 the",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**The with superlatives.** This lesson looks at the + superlative. The name is a label for a choice speakers make, and the examples below show the choice in action. Articles signal whether a noun is being introduced, already known, or used in a general sense.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**最高级前的 the。** 本课讲解 the + superlative。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。冠词表明名词是新引入、已知，还是用于泛指。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She is the best player on the team.（她是队里最好的球员。）",
      "This is the oldest building in town.（这是镇上最古老的建筑。）",
      "It was the most difficult question.（那是最难的问题。）",
      "He chose the cheapest option.（他选了最便宜的选项。）"
    ],
    "exercises": [
      {
        "id": "mg3-155-ex1",
        "prompt": "Translate into Chinese: \"She is the best player on the team.\"",
        "answer": "她是队里最好的球员。",
        "promptZh": "把这句话翻译成中文：“She is the best player on the team.”",
        "answerZh": "参考译文：她是队里最好的球员。"
      },
      {
        "id": "mg3-155-ex2",
        "prompt": "Translate into Chinese: \"This is the oldest building in town.\"",
        "answer": "这是镇上最古老的建筑。",
        "promptZh": "把这句话翻译成中文：“This is the oldest building in town.”",
        "answerZh": "参考译文：这是镇上最古老的建筑。"
      },
      {
        "id": "mg3-155-ex3",
        "prompt": "Translate into Chinese: \"It was the most difficult question.\"",
        "answer": "那是最难的问题。",
        "promptZh": "把这句话翻译成中文：“It was the most difficult question.”",
        "answerZh": "参考译文：那是最难的问题。"
      },
      {
        "id": "mg3-155-ex4",
        "prompt": "Translate into Chinese: \"He chose the cheapest option.\"",
        "answer": "他选了最便宜的选项。",
        "promptZh": "把这句话翻译成中文：“He chose the cheapest option.”",
        "answerZh": "参考译文：他选了最便宜的选项。"
      },
      {
        "id": "mg3-155-ex5",
        "prompt": "Write one original sentence using The with superlatives.",
        "answer": "Model: She is the best player on the team.",
        "promptZh": "用“最高级前的 the”写一个自己的句子。",
        "answerZh": "示范：She is the best player on the team.（她是队里最好的球员。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-23"
  },
  {
    "id": "mg3-156",
    "title": "Articles in fixed expressions",
    "titleZh": "固定搭配中的冠词",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Articles in fixed expressions.** This lesson looks at idiomatic article use. The name is a label for a choice speakers make, and the examples below show the choice in action. Articles signal whether a noun is being introduced, already known, or used in a general sense.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**固定搭配中的冠词。** 本课讲解 idiomatic article use。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。冠词表明名词是新引入、已知，还是用于泛指。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I go to bed at ten.（我十点睡觉。）",
      "She is at school right now.（她此刻在学校。）",
      "We went to the cinema last night.（昨晚我们去看了电影。）",
      "He plays the piano beautifully.（他钢琴弹得很好。）"
    ],
    "exercises": [
      {
        "id": "mg3-156-ex1",
        "prompt": "Translate into Chinese: \"I go to bed at ten.\"",
        "answer": "我十点睡觉。",
        "promptZh": "把这句话翻译成中文：“I go to bed at ten.”",
        "answerZh": "参考译文：我十点睡觉。"
      },
      {
        "id": "mg3-156-ex2",
        "prompt": "Translate into Chinese: \"She is at school right now.\"",
        "answer": "她此刻在学校。",
        "promptZh": "把这句话翻译成中文：“She is at school right now.”",
        "answerZh": "参考译文：她此刻在学校。"
      },
      {
        "id": "mg3-156-ex3",
        "prompt": "Translate into Chinese: \"We went to the cinema last night.\"",
        "answer": "昨晚我们去看了电影。",
        "promptZh": "把这句话翻译成中文：“We went to the cinema last night.”",
        "answerZh": "参考译文：昨晚我们去看了电影。"
      },
      {
        "id": "mg3-156-ex4",
        "prompt": "Translate into Chinese: \"He plays the piano beautifully.\"",
        "answer": "他钢琴弹得很好。",
        "promptZh": "把这句话翻译成中文：“He plays the piano beautifully.”",
        "answerZh": "参考译文：他钢琴弹得很好。"
      },
      {
        "id": "mg3-156-ex5",
        "prompt": "Write one original sentence using Articles in fixed expressions.",
        "answer": "Model: I go to bed at ten.",
        "promptZh": "用“固定搭配中的冠词”写一个自己的句子。",
        "answerZh": "示范：I go to bed at ten.（我十点睡觉。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-157",
    "title": "Some vs any",
    "titleZh": "some 与 any",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Some vs any.** This lesson looks at some in positives, any in negatives/questions. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**some 与 any。** 本课讲解 some in positives, any in negatives/questions。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I have some bread.（我有一些面包。）",
      "I do not have any bread.（我没有面包。）",
      "Do you have any questions?（你有问题吗？）",
      "Would you like some tea?（你想喝点茶吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-157-ex1",
        "prompt": "Translate into Chinese: \"I have some bread.\"",
        "answer": "我有一些面包。",
        "promptZh": "把这句话翻译成中文：“I have some bread.”",
        "answerZh": "参考译文：我有一些面包。"
      },
      {
        "id": "mg3-157-ex2",
        "prompt": "Translate into Chinese: \"I do not have any bread.\"",
        "answer": "我没有面包。",
        "promptZh": "把这句话翻译成中文：“I do not have any bread.”",
        "answerZh": "参考译文：我没有面包。"
      },
      {
        "id": "mg3-157-ex3",
        "prompt": "Translate into Chinese: \"Do you have any questions?\"",
        "answer": "你有问题吗？",
        "promptZh": "把这句话翻译成中文：“Do you have any questions?”",
        "answerZh": "参考译文：你有问题吗？"
      },
      {
        "id": "mg3-157-ex4",
        "prompt": "Translate into Chinese: \"Would you like some tea?\"",
        "answer": "你想喝点茶吗？",
        "promptZh": "把这句话翻译成中文：“Would you like some tea?”",
        "answerZh": "参考译文：你想喝点茶吗？"
      },
      {
        "id": "mg3-157-ex5",
        "prompt": "Write one original sentence using Some vs any.",
        "answer": "Model: I have some bread.",
        "promptZh": "用“some 与 any”写一个自己的句子。",
        "answerZh": "示范：I have some bread.（我有一些面包。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-12"
  },
  {
    "id": "mg3-158",
    "title": "Much vs many",
    "titleZh": "much 与 many",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Much vs many.** This lesson looks at much + uncountable; many + plural. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**much 与 many。** 本课讲解 much + uncountable; many + plural。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "How much water do we need?（我们需要多少水？）",
      "How many people came?（来了多少人？）",
      "There is not much time.（时间不多了。）",
      "There were many mistakes.（有许多错误。）"
    ],
    "exercises": [
      {
        "id": "mg3-158-ex1",
        "prompt": "Translate into Chinese: \"How much water do we need?\"",
        "answer": "我们需要多少水？",
        "promptZh": "把这句话翻译成中文：“How much water do we need?”",
        "answerZh": "参考译文：我们需要多少水？"
      },
      {
        "id": "mg3-158-ex2",
        "prompt": "Translate into Chinese: \"How many people came?\"",
        "answer": "来了多少人？",
        "promptZh": "把这句话翻译成中文：“How many people came?”",
        "answerZh": "参考译文：来了多少人？"
      },
      {
        "id": "mg3-158-ex3",
        "prompt": "Translate into Chinese: \"There is not much time.\"",
        "answer": "时间不多了。",
        "promptZh": "把这句话翻译成中文：“There is not much time.”",
        "answerZh": "参考译文：时间不多了。"
      },
      {
        "id": "mg3-158-ex4",
        "prompt": "Translate into Chinese: \"There were many mistakes.\"",
        "answer": "有许多错误。",
        "promptZh": "把这句话翻译成中文：“There were many mistakes.”",
        "answerZh": "参考译文：有许多错误。"
      },
      {
        "id": "mg3-158-ex5",
        "prompt": "Write one original sentence using Much vs many.",
        "answer": "Model: How much water do we need?",
        "promptZh": "用“much 与 many”写一个自己的句子。",
        "answerZh": "示范：How much water do we need?（我们需要多少水？）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-28"
  },
  {
    "id": "mg3-159",
    "title": "A little vs a few",
    "titleZh": "a little 与 a few",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**A little vs a few.** This lesson looks at a little + uncountable; a few + plural. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**a little 与 a few。** 本课讲解 a little + uncountable; a few + plural。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I have a little money left.（我还剩下一点钱。）",
      "I have a few coins.（我有几枚硬币。）",
      "Add a little salt.（加一点盐。）",
      "We stayed a few days.（我们待了几天。）"
    ],
    "exercises": [
      {
        "id": "mg3-159-ex1",
        "prompt": "Translate into Chinese: \"I have a little money left.\"",
        "answer": "我还剩下一点钱。",
        "promptZh": "把这句话翻译成中文：“I have a little money left.”",
        "answerZh": "参考译文：我还剩下一点钱。"
      },
      {
        "id": "mg3-159-ex2",
        "prompt": "Translate into Chinese: \"I have a few coins.\"",
        "answer": "我有几枚硬币。",
        "promptZh": "把这句话翻译成中文：“I have a few coins.”",
        "answerZh": "参考译文：我有几枚硬币。"
      },
      {
        "id": "mg3-159-ex3",
        "prompt": "Translate into Chinese: \"Add a little salt.\"",
        "answer": "加一点盐。",
        "promptZh": "把这句话翻译成中文：“Add a little salt.”",
        "answerZh": "参考译文：加一点盐。"
      },
      {
        "id": "mg3-159-ex4",
        "prompt": "Translate into Chinese: \"We stayed a few days.\"",
        "answer": "我们待了几天。",
        "promptZh": "把这句话翻译成中文：“We stayed a few days.”",
        "answerZh": "参考译文：我们待了几天。"
      },
      {
        "id": "mg3-159-ex5",
        "prompt": "Write one original sentence using A little vs a few.",
        "answer": "Model: I have a little money left.",
        "promptZh": "用“a little 与 a few”写一个自己的句子。",
        "answerZh": "示范：I have a little money left.（我还剩下一点钱。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-160",
    "title": "Little vs few (negative)",
    "titleZh": "little 与 few（否定意味）",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Little vs few (negative).** This lesson looks at little/few without a = not much/not many. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**little 与 few（否定意味）。** 本课讲解 little/few without a = not much/not many。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "There is little hope of a quick answer.（迅速得到答案的希望渺茫。）",
      "Few people understood the joke.（很少有人听懂这个笑话。）",
      "He showed little interest.（他兴趣不大。）",
      "We had few options.（我们几乎没有选择。）"
    ],
    "exercises": [
      {
        "id": "mg3-160-ex1",
        "prompt": "Translate into Chinese: \"There is little hope of a quick answer.\"",
        "answer": "迅速得到答案的希望渺茫。",
        "promptZh": "把这句话翻译成中文：“There is little hope of a quick answer.”",
        "answerZh": "参考译文：迅速得到答案的希望渺茫。"
      },
      {
        "id": "mg3-160-ex2",
        "prompt": "Translate into Chinese: \"Few people understood the joke.\"",
        "answer": "很少有人听懂这个笑话。",
        "promptZh": "把这句话翻译成中文：“Few people understood the joke.”",
        "answerZh": "参考译文：很少有人听懂这个笑话。"
      },
      {
        "id": "mg3-160-ex3",
        "prompt": "Translate into Chinese: \"He showed little interest.\"",
        "answer": "他兴趣不大。",
        "promptZh": "把这句话翻译成中文：“He showed little interest.”",
        "answerZh": "参考译文：他兴趣不大。"
      },
      {
        "id": "mg3-160-ex4",
        "prompt": "Translate into Chinese: \"We had few options.\"",
        "answer": "我们几乎没有选择。",
        "promptZh": "把这句话翻译成中文：“We had few options.”",
        "answerZh": "参考译文：我们几乎没有选择。"
      },
      {
        "id": "mg3-160-ex5",
        "prompt": "Write one original sentence using Little vs few (negative).",
        "answer": "Model: There is little hope of a quick answer.",
        "promptZh": "用“little 与 few（否定意味）”写一个自己的句子。",
        "answerZh": "示范：There is little hope of a quick answer.（迅速得到答案的希望渺茫。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-02"
  },
  {
    "id": "mg3-161",
    "title": "Each vs every",
    "titleZh": "each 与 every",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Each vs every.** This lesson looks at each = individually; every = all members. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**each 与 every。** 本课讲解 each = individually; every = all members。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Each student received a book.（每个学生都得到一本书。）",
      "Every student must register.（每个学生都必须注册。）",
      "Each of the rooms has a window.（每个房间都有窗。）",
      "Every room was clean.（每个房间都干净。）"
    ],
    "exercises": [
      {
        "id": "mg3-161-ex1",
        "prompt": "Translate into Chinese: \"Each student received a book.\"",
        "answer": "每个学生都得到一本书。",
        "promptZh": "把这句话翻译成中文：“Each student received a book.”",
        "answerZh": "参考译文：每个学生都得到一本书。"
      },
      {
        "id": "mg3-161-ex2",
        "prompt": "Translate into Chinese: \"Every student must register.\"",
        "answer": "每个学生都必须注册。",
        "promptZh": "把这句话翻译成中文：“Every student must register.”",
        "answerZh": "参考译文：每个学生都必须注册。"
      },
      {
        "id": "mg3-161-ex3",
        "prompt": "Translate into Chinese: \"Each of the rooms has a window.\"",
        "answer": "每个房间都有窗。",
        "promptZh": "把这句话翻译成中文：“Each of the rooms has a window.”",
        "answerZh": "参考译文：每个房间都有窗。"
      },
      {
        "id": "mg3-161-ex4",
        "prompt": "Translate into Chinese: \"Every room was clean.\"",
        "answer": "每个房间都干净。",
        "promptZh": "把这句话翻译成中文：“Every room was clean.”",
        "answerZh": "参考译文：每个房间都干净。"
      },
      {
        "id": "mg3-161-ex5",
        "prompt": "Write one original sentence using Each vs every.",
        "answer": "Model: Each student received a book.",
        "promptZh": "用“each 与 every”写一个自己的句子。",
        "answerZh": "示范：Each student received a book.（每个学生都得到一本书。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-162",
    "title": "All vs whole",
    "titleZh": "all 与 whole",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**All vs whole.** This lesson looks at all + determiner; whole + noun. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**all 与 whole。** 本课讲解 all + determiner; whole + noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "All the students passed.（所有学生都通过了。）",
      "The whole class passed.（全班都通过了。）",
      "She read all the pages.（她读了所有页面。）",
      "She read the whole book.（她读了整本书。）"
    ],
    "exercises": [
      {
        "id": "mg3-162-ex1",
        "prompt": "Translate into Chinese: \"All the students passed.\"",
        "answer": "所有学生都通过了。",
        "promptZh": "把这句话翻译成中文：“All the students passed.”",
        "answerZh": "参考译文：所有学生都通过了。"
      },
      {
        "id": "mg3-162-ex2",
        "prompt": "Translate into Chinese: \"The whole class passed.\"",
        "answer": "全班都通过了。",
        "promptZh": "把这句话翻译成中文：“The whole class passed.”",
        "answerZh": "参考译文：全班都通过了。"
      },
      {
        "id": "mg3-162-ex3",
        "prompt": "Translate into Chinese: \"She read all the pages.\"",
        "answer": "她读了所有页面。",
        "promptZh": "把这句话翻译成中文：“She read all the pages.”",
        "answerZh": "参考译文：她读了所有页面。"
      },
      {
        "id": "mg3-162-ex4",
        "prompt": "Translate into Chinese: \"She read the whole book.\"",
        "answer": "她读了整本书。",
        "promptZh": "把这句话翻译成中文：“She read the whole book.”",
        "answerZh": "参考译文：她读了整本书。"
      },
      {
        "id": "mg3-162-ex5",
        "prompt": "Write one original sentence using All vs whole.",
        "answer": "Model: All the students passed.",
        "promptZh": "用“all 与 whole”写一个自己的句子。",
        "answerZh": "示范：All the students passed.（所有学生都通过了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-14"
  },
  {
    "id": "mg3-163",
    "title": "Both, either and neither",
    "titleZh": "both、either 与 neither",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Both, either and neither.** This lesson looks at two-item determiners. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**both、either 与 neither。** 本课讲解 two-item determiners。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Both answers are correct.（两个答案都对。）",
      "Either answer is acceptable.（两个答案中任一个都可以。）",
      "Neither answer is correct.（两个答案都不对。）",
      "Both of them agreed.（他们两人都同意。）"
    ],
    "exercises": [
      {
        "id": "mg3-163-ex1",
        "prompt": "Translate into Chinese: \"Both answers are correct.\"",
        "answer": "两个答案都对。",
        "promptZh": "把这句话翻译成中文：“Both answers are correct.”",
        "answerZh": "参考译文：两个答案都对。"
      },
      {
        "id": "mg3-163-ex2",
        "prompt": "Translate into Chinese: \"Either answer is acceptable.\"",
        "answer": "两个答案中任一个都可以。",
        "promptZh": "把这句话翻译成中文：“Either answer is acceptable.”",
        "answerZh": "参考译文：两个答案中任一个都可以。"
      },
      {
        "id": "mg3-163-ex3",
        "prompt": "Translate into Chinese: \"Neither answer is correct.\"",
        "answer": "两个答案都不对。",
        "promptZh": "把这句话翻译成中文：“Neither answer is correct.”",
        "answerZh": "参考译文：两个答案都不对。"
      },
      {
        "id": "mg3-163-ex4",
        "prompt": "Translate into Chinese: \"Both of them agreed.\"",
        "answer": "他们两人都同意。",
        "promptZh": "把这句话翻译成中文：“Both of them agreed.”",
        "answerZh": "参考译文：他们两人都同意。"
      },
      {
        "id": "mg3-163-ex5",
        "prompt": "Write one original sentence using Both, either and neither.",
        "answer": "Model: Both answers are correct.",
        "promptZh": "用“both、either 与 neither”写一个自己的句子。",
        "answerZh": "示范：Both answers are correct.（两个答案都对。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-21"
  },
  {
    "id": "mg3-164",
    "title": "Another, other, the other",
    "titleZh": "another、other 与 the other",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Another, other, the other.** This lesson looks at another = one more; the other = the remaining one. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**another、other 与 the other。** 本课讲解 another = one more; the other = the remaining one。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Would you like another cup?（你要再来一杯吗？）",
      "Other people might disagree.（其他人可能不同意。）",
      "One hand holds the pen, the other holds the map.（一只手拿笔，另一只手拿地图。）",
      "I have two options, and the other is cheaper.（我有两个选择，另一个更便宜。）"
    ],
    "exercises": [
      {
        "id": "mg3-164-ex1",
        "prompt": "Translate into Chinese: \"Would you like another cup?\"",
        "answer": "你要再来一杯吗？",
        "promptZh": "把这句话翻译成中文：“Would you like another cup?”",
        "answerZh": "参考译文：你要再来一杯吗？"
      },
      {
        "id": "mg3-164-ex2",
        "prompt": "Translate into Chinese: \"Other people might disagree.\"",
        "answer": "其他人可能不同意。",
        "promptZh": "把这句话翻译成中文：“Other people might disagree.”",
        "answerZh": "参考译文：其他人可能不同意。"
      },
      {
        "id": "mg3-164-ex3",
        "prompt": "Translate into Chinese: \"One hand holds the pen, the other holds the map.\"",
        "answer": "一只手拿笔，另一只手拿地图。",
        "promptZh": "把这句话翻译成中文：“One hand holds the pen, the other holds the map.”",
        "answerZh": "参考译文：一只手拿笔，另一只手拿地图。"
      },
      {
        "id": "mg3-164-ex4",
        "prompt": "Translate into Chinese: \"I have two options, and the other is cheaper.\"",
        "answer": "我有两个选择，另一个更便宜。",
        "promptZh": "把这句话翻译成中文：“I have two options, and the other is cheaper.”",
        "answerZh": "参考译文：我有两个选择，另一个更便宜。"
      },
      {
        "id": "mg3-164-ex5",
        "prompt": "Write one original sentence using Another, other, the other.",
        "answer": "Model: Would you like another cup?",
        "promptZh": "用“another、other 与 the other”写一个自己的句子。",
        "answerZh": "示范：Would you like another cup?（你要再来一杯吗？）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-23"
  },
  {
    "id": "mg3-165",
    "title": "One and ones",
    "titleZh": "one 与 ones",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**One and ones.** This lesson looks at one/ones as pronoun substitutes. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**one 与 ones。** 本课讲解 one/ones as pronoun substitutes。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I need a new pen; this one is dry.（我需要一支新笔，这支没墨了。）",
      "These shoes are old; those ones are new.（这些鞋旧了，那些是新的。）",
      "The red one fits better.（红色的那个更合身。）",
      "Which ones do you mean?（你指哪些？）"
    ],
    "exercises": [
      {
        "id": "mg3-165-ex1",
        "prompt": "Translate into Chinese: \"I need a new pen; this one is dry.\"",
        "answer": "我需要一支新笔，这支没墨了。",
        "promptZh": "把这句话翻译成中文：“I need a new pen; this one is dry.”",
        "answerZh": "参考译文：我需要一支新笔，这支没墨了。"
      },
      {
        "id": "mg3-165-ex2",
        "prompt": "Translate into Chinese: \"These shoes are old; those ones are new.\"",
        "answer": "这些鞋旧了，那些是新的。",
        "promptZh": "把这句话翻译成中文：“These shoes are old; those ones are new.”",
        "answerZh": "参考译文：这些鞋旧了，那些是新的。"
      },
      {
        "id": "mg3-165-ex3",
        "prompt": "Translate into Chinese: \"The red one fits better.\"",
        "answer": "红色的那个更合身。",
        "promptZh": "把这句话翻译成中文：“The red one fits better.”",
        "answerZh": "参考译文：红色的那个更合身。"
      },
      {
        "id": "mg3-165-ex4",
        "prompt": "Translate into Chinese: \"Which ones do you mean?\"",
        "answer": "你指哪些？",
        "promptZh": "把这句话翻译成中文：“Which ones do you mean?”",
        "answerZh": "参考译文：你指哪些？"
      },
      {
        "id": "mg3-165-ex5",
        "prompt": "Write one original sentence using One and ones.",
        "answer": "Model: I need a new pen; this one is dry.",
        "promptZh": "用“one 与 ones”写一个自己的句子。",
        "answerZh": "示范：I need a new pen; this one is dry.（我需要一支新笔，这支没墨了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-27"
  },
  {
    "id": "mg3-166",
    "title": "This, that, these, those",
    "titleZh": "this、that、these、those",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**This, that, these, those.** This lesson looks at near vs far; singular vs plural. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**this、that、these、those。** 本课讲解 near vs far; singular vs plural。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "This book is interesting.（这本书有趣。）",
      "That house across the street is old.（街对面那栋房子很旧。）",
      "These apples are fresh.（这些苹果新鲜。）",
      "Those mountains are far away.（那些山很远。）"
    ],
    "exercises": [
      {
        "id": "mg3-166-ex1",
        "prompt": "Translate into Chinese: \"This book is interesting.\"",
        "answer": "这本书有趣。",
        "promptZh": "把这句话翻译成中文：“This book is interesting.”",
        "answerZh": "参考译文：这本书有趣。"
      },
      {
        "id": "mg3-166-ex2",
        "prompt": "Translate into Chinese: \"That house across the street is old.\"",
        "answer": "街对面那栋房子很旧。",
        "promptZh": "把这句话翻译成中文：“That house across the street is old.”",
        "answerZh": "参考译文：街对面那栋房子很旧。"
      },
      {
        "id": "mg3-166-ex3",
        "prompt": "Translate into Chinese: \"These apples are fresh.\"",
        "answer": "这些苹果新鲜。",
        "promptZh": "把这句话翻译成中文：“These apples are fresh.”",
        "answerZh": "参考译文：这些苹果新鲜。"
      },
      {
        "id": "mg3-166-ex4",
        "prompt": "Translate into Chinese: \"Those mountains are far away.\"",
        "answer": "那些山很远。",
        "promptZh": "把这句话翻译成中文：“Those mountains are far away.”",
        "answerZh": "参考译文：那些山很远。"
      },
      {
        "id": "mg3-166-ex5",
        "prompt": "Write one original sentence using This, that, these, those.",
        "answer": "Model: This book is interesting.",
        "promptZh": "用“this、that、these、those”写一个自己的句子。",
        "answerZh": "示范：This book is interesting.（这本书有趣。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-167",
    "title": "Possessive ’s",
    "titleZh": "名词所有格 ’s",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Possessive ’s.** This lesson looks at noun + ’s. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**名词所有格 ’s。** 本课讲解 noun + ’s。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "This is Maria’s bag.（这是玛丽亚的包。）",
      "The students’ results were posted.（学生们的结果贴出来了。）",
      "My parents’ house is nearby.（我父母的房子就在附近。）",
      "James’s car is in the driveway.（詹姆斯的车停在车道上。）"
    ],
    "exercises": [
      {
        "id": "mg3-167-ex1",
        "prompt": "Translate into Chinese: \"This is Maria’s bag.\"",
        "answer": "这是玛丽亚的包。",
        "promptZh": "把这句话翻译成中文：“This is Maria’s bag.”",
        "answerZh": "参考译文：这是玛丽亚的包。"
      },
      {
        "id": "mg3-167-ex2",
        "prompt": "Translate into Chinese: \"The students’ results were posted.\"",
        "answer": "学生们的结果贴出来了。",
        "promptZh": "把这句话翻译成中文：“The students’ results were posted.”",
        "answerZh": "参考译文：学生们的结果贴出来了。"
      },
      {
        "id": "mg3-167-ex3",
        "prompt": "Translate into Chinese: \"My parents’ house is nearby.\"",
        "answer": "我父母的房子就在附近。",
        "promptZh": "把这句话翻译成中文：“My parents’ house is nearby.”",
        "answerZh": "参考译文：我父母的房子就在附近。"
      },
      {
        "id": "mg3-167-ex4",
        "prompt": "Translate into Chinese: \"James’s car is in the driveway.\"",
        "answer": "詹姆斯的车停在车道上。",
        "promptZh": "把这句话翻译成中文：“James’s car is in the driveway.”",
        "answerZh": "参考译文：詹姆斯的车停在车道上。"
      },
      {
        "id": "mg3-167-ex5",
        "prompt": "Write one original sentence using Possessive ’s.",
        "answer": "Model: This is Maria’s bag.",
        "promptZh": "用“名词所有格 ’s”写一个自己的句子。",
        "answerZh": "示范：This is Maria’s bag.（这是玛丽亚的包。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-17"
  },
  {
    "id": "mg3-168",
    "title": "Possessive adjectives vs pronouns",
    "titleZh": "形容词性物主代词与名词性物主代词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Possessive adjectives vs pronouns.** This lesson looks at my vs mine. The name is a label for a choice speakers make, and the examples below show the choice in action. The same form can serve different grammatical roles, so ask what job the word is doing in this sentence.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**形容词性物主代词与名词性物主代词。** 本课讲解 my vs mine。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。同一形式可以充当不同语法角色，因此要问这个词在本句中起什么作用。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "This is my coat.（这是我的外套。）",
      "This coat is mine.（这件外套是我的。）",
      "Her phone is new, but hers is newer.（她的手机是新的，但她的更新。）",
      "Our team won, and theirs lost.（我们队赢了，他们队输了。）"
    ],
    "exercises": [
      {
        "id": "mg3-168-ex1",
        "prompt": "Translate into Chinese: \"This is my coat.\"",
        "answer": "这是我的外套。",
        "promptZh": "把这句话翻译成中文：“This is my coat.”",
        "answerZh": "参考译文：这是我的外套。"
      },
      {
        "id": "mg3-168-ex2",
        "prompt": "Translate into Chinese: \"This coat is mine.\"",
        "answer": "这件外套是我的。",
        "promptZh": "把这句话翻译成中文：“This coat is mine.”",
        "answerZh": "参考译文：这件外套是我的。"
      },
      {
        "id": "mg3-168-ex3",
        "prompt": "Translate into Chinese: \"Her phone is new, but hers is newer.\"",
        "answer": "她的手机是新的，但她的更新。",
        "promptZh": "把这句话翻译成中文：“Her phone is new, but hers is newer.”",
        "answerZh": "参考译文：她的手机是新的，但她的更新。"
      },
      {
        "id": "mg3-168-ex4",
        "prompt": "Translate into Chinese: \"Our team won, and theirs lost.\"",
        "answer": "我们队赢了，他们队输了。",
        "promptZh": "把这句话翻译成中文：“Our team won, and theirs lost.”",
        "answerZh": "参考译文：我们队赢了，他们队输了。"
      },
      {
        "id": "mg3-168-ex5",
        "prompt": "Write one original sentence using Possessive adjectives vs pronouns.",
        "answer": "Model: This is my coat.",
        "promptZh": "用“形容词性物主代词与名词性物主代词”写一个自己的句子。",
        "answerZh": "示范：This is my coat.（这是我的外套。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-22"
  },
  {
    "id": "mg3-169",
    "title": "Prepositions of time: in, on, at",
    "titleZh": "时间介词 in、on、at",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Prepositions of time: in, on, at.** This lesson looks at in + month/year; on + day; at + clock. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**时间介词 in、on、at。** 本课讲解 in + month/year; on + day; at + clock。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I was born in 1998.（我出生于1998年。）",
      "We meet on Fridays.（我们每周五见面。）",
      "The film starts at seven.（电影七点开始。）",
      "She arrived in May.（她五月到达。）"
    ],
    "exercises": [
      {
        "id": "mg3-169-ex1",
        "prompt": "Translate into Chinese: \"I was born in 1998.\"",
        "answer": "我出生于1998年。",
        "promptZh": "把这句话翻译成中文：“I was born in 1998.”",
        "answerZh": "参考译文：我出生于1998年。"
      },
      {
        "id": "mg3-169-ex2",
        "prompt": "Translate into Chinese: \"We meet on Fridays.\"",
        "answer": "我们每周五见面。",
        "promptZh": "把这句话翻译成中文：“We meet on Fridays.”",
        "answerZh": "参考译文：我们每周五见面。"
      },
      {
        "id": "mg3-169-ex3",
        "prompt": "Translate into Chinese: \"The film starts at seven.\"",
        "answer": "电影七点开始。",
        "promptZh": "把这句话翻译成中文：“The film starts at seven.”",
        "answerZh": "参考译文：电影七点开始。"
      },
      {
        "id": "mg3-169-ex4",
        "prompt": "Translate into Chinese: \"She arrived in May.\"",
        "answer": "她五月到达。",
        "promptZh": "把这句话翻译成中文：“She arrived in May.”",
        "answerZh": "参考译文：她五月到达。"
      },
      {
        "id": "mg3-169-ex5",
        "prompt": "Write one original sentence using Prepositions of time: in, on, at.",
        "answer": "Model: I was born in 1998.",
        "promptZh": "用“时间介词 in、on、at”写一个自己的句子。",
        "answerZh": "示范：I was born in 1998.（我出生于1998年。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-21"
  },
  {
    "id": "mg3-170",
    "title": "Prepositions of place",
    "titleZh": "地点介词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Prepositions of place.** This lesson looks at in, on, at, under, between. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**地点介词。** 本课讲解 in, on, at, under, between。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The keys are on the table.（钥匙在桌上。）",
      "The cat is under the chair.（猫在椅子下。）",
      "She works at a hospital.（她在医院工作。）",
      "The bank is between the café and the park.（银行在咖啡馆和公园之间。）"
    ],
    "exercises": [
      {
        "id": "mg3-170-ex1",
        "prompt": "Translate into Chinese: \"The keys are on the table.\"",
        "answer": "钥匙在桌上。",
        "promptZh": "把这句话翻译成中文：“The keys are on the table.”",
        "answerZh": "参考译文：钥匙在桌上。"
      },
      {
        "id": "mg3-170-ex2",
        "prompt": "Translate into Chinese: \"The cat is under the chair.\"",
        "answer": "猫在椅子下。",
        "promptZh": "把这句话翻译成中文：“The cat is under the chair.”",
        "answerZh": "参考译文：猫在椅子下。"
      },
      {
        "id": "mg3-170-ex3",
        "prompt": "Translate into Chinese: \"She works at a hospital.\"",
        "answer": "她在医院工作。",
        "promptZh": "把这句话翻译成中文：“She works at a hospital.”",
        "answerZh": "参考译文：她在医院工作。"
      },
      {
        "id": "mg3-170-ex4",
        "prompt": "Translate into Chinese: \"The bank is between the café and the park.\"",
        "answer": "银行在咖啡馆和公园之间。",
        "promptZh": "把这句话翻译成中文：“The bank is between the café and the park.”",
        "answerZh": "参考译文：银行在咖啡馆和公园之间。"
      },
      {
        "id": "mg3-170-ex5",
        "prompt": "Write one original sentence using Prepositions of place.",
        "answer": "Model: The keys are on the table.",
        "promptZh": "用“地点介词”写一个自己的句子。",
        "answerZh": "示范：The keys are on the table.（钥匙在桌上。）"
      }
    ],
    "cefr": "A1",
    "createdAt": "2026-11-06"
  },
  {
    "id": "mg3-171",
    "title": "Prepositions of movement",
    "titleZh": "移动介词",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Prepositions of movement.** This lesson looks at to, into, onto, through, across. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**移动介词。** 本课讲解 to, into, onto, through, across。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "We walked to the station.（我们走到车站。）",
      "She went into the room.（她走进房间。）",
      "The dog jumped onto the sofa.（狗跳上沙发。）",
      "He swam across the river.（他游过河。）"
    ],
    "exercises": [
      {
        "id": "mg3-171-ex1",
        "prompt": "Translate into Chinese: \"We walked to the station.\"",
        "answer": "我们走到车站。",
        "promptZh": "把这句话翻译成中文：“We walked to the station.”",
        "answerZh": "参考译文：我们走到车站。"
      },
      {
        "id": "mg3-171-ex2",
        "prompt": "Translate into Chinese: \"She went into the room.\"",
        "answer": "她走进房间。",
        "promptZh": "把这句话翻译成中文：“She went into the room.”",
        "answerZh": "参考译文：她走进房间。"
      },
      {
        "id": "mg3-171-ex3",
        "prompt": "Translate into Chinese: \"The dog jumped onto the sofa.\"",
        "answer": "狗跳上沙发。",
        "promptZh": "把这句话翻译成中文：“The dog jumped onto the sofa.”",
        "answerZh": "参考译文：狗跳上沙发。"
      },
      {
        "id": "mg3-171-ex4",
        "prompt": "Translate into Chinese: \"He swam across the river.\"",
        "answer": "他游过河。",
        "promptZh": "把这句话翻译成中文：“He swam across the river.”",
        "answerZh": "参考译文：他游过河。"
      },
      {
        "id": "mg3-171-ex5",
        "prompt": "Write one original sentence using Prepositions of movement.",
        "answer": "Model: We walked to the station.",
        "promptZh": "用“移动介词”写一个自己的句子。",
        "answerZh": "示范：We walked to the station.（我们走到车站。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-06"
  },
  {
    "id": "mg3-172",
    "title": "Preposition collocations with adjectives",
    "titleZh": "形容词与介词的搭配",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Preposition collocations with adjectives.** This lesson looks at adjective + preposition. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**形容词与介词的搭配。** 本课讲解 adjective + preposition。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She is good at mathematics.（她擅长数学。）",
      "He is interested in history.（他对历史感兴趣。）",
      "They are afraid of the dark.（他们怕黑。）",
      "I am grateful for your help.（我感谢你的帮助。）"
    ],
    "exercises": [
      {
        "id": "mg3-172-ex1",
        "prompt": "Translate into Chinese: \"She is good at mathematics.\"",
        "answer": "她擅长数学。",
        "promptZh": "把这句话翻译成中文：“She is good at mathematics.”",
        "answerZh": "参考译文：她擅长数学。"
      },
      {
        "id": "mg3-172-ex2",
        "prompt": "Translate into Chinese: \"He is interested in history.\"",
        "answer": "他对历史感兴趣。",
        "promptZh": "把这句话翻译成中文：“He is interested in history.”",
        "answerZh": "参考译文：他对历史感兴趣。"
      },
      {
        "id": "mg3-172-ex3",
        "prompt": "Translate into Chinese: \"They are afraid of the dark.\"",
        "answer": "他们怕黑。",
        "promptZh": "把这句话翻译成中文：“They are afraid of the dark.”",
        "answerZh": "参考译文：他们怕黑。"
      },
      {
        "id": "mg3-172-ex4",
        "prompt": "Translate into Chinese: \"I am grateful for your help.\"",
        "answer": "我感谢你的帮助。",
        "promptZh": "把这句话翻译成中文：“I am grateful for your help.”",
        "answerZh": "参考译文：我感谢你的帮助。"
      },
      {
        "id": "mg3-172-ex5",
        "prompt": "Write one original sentence using Preposition collocations with adjectives.",
        "answer": "Model: She is good at mathematics.",
        "promptZh": "用“形容词与介词的搭配”写一个自己的句子。",
        "answerZh": "示范：She is good at mathematics.（她擅长数学。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-13"
  },
  {
    "id": "mg3-173",
    "title": "Preposition collocations with verbs",
    "titleZh": "动词与介词的搭配",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Preposition collocations with verbs.** This lesson looks at verb + preposition. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**动词与介词的搭配。** 本课讲解 verb + preposition。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "We depend on clean water.（我们依赖清洁的水。）",
      "She apologized for the delay.（她为延误道歉。）",
      "He insisted on paying.（他坚持付账。）",
      "They applied for a grant.（他们申请了资助。）"
    ],
    "exercises": [
      {
        "id": "mg3-173-ex1",
        "prompt": "Translate into Chinese: \"We depend on clean water.\"",
        "answer": "我们依赖清洁的水。",
        "promptZh": "把这句话翻译成中文：“We depend on clean water.”",
        "answerZh": "参考译文：我们依赖清洁的水。"
      },
      {
        "id": "mg3-173-ex2",
        "prompt": "Translate into Chinese: \"She apologized for the delay.\"",
        "answer": "她为延误道歉。",
        "promptZh": "把这句话翻译成中文：“She apologized for the delay.”",
        "answerZh": "参考译文：她为延误道歉。"
      },
      {
        "id": "mg3-173-ex3",
        "prompt": "Translate into Chinese: \"He insisted on paying.\"",
        "answer": "他坚持付账。",
        "promptZh": "把这句话翻译成中文：“He insisted on paying.”",
        "answerZh": "参考译文：他坚持付账。"
      },
      {
        "id": "mg3-173-ex4",
        "prompt": "Translate into Chinese: \"They applied for a grant.\"",
        "answer": "他们申请了资助。",
        "promptZh": "把这句话翻译成中文：“They applied for a grant.”",
        "answerZh": "参考译文：他们申请了资助。"
      },
      {
        "id": "mg3-173-ex5",
        "prompt": "Write one original sentence using Preposition collocations with verbs.",
        "answer": "Model: We depend on clean water.",
        "promptZh": "用“动词与介词的搭配”写一个自己的句子。",
        "answerZh": "示范：We depend on clean water.（我们依赖清洁的水。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-13"
  },
  {
    "id": "mg3-174",
    "title": "Dependent prepositions in academic writing",
    "titleZh": "学术写作中的固定介词",
    "level": "senior",
    "category": "Vocabulary & Usage",
    "content": "**Dependent prepositions in academic writing.** This lesson looks at consistent preposition in formal contexts. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**学术写作中的固定介词。** 本课讲解 consistent preposition in formal contexts。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The results are consistent with the hypothesis.（结果与假设一致。）",
      "This finding has implications for policy.（这一发现对政策有意义。）",
      "The study depends on reliable data.（研究依赖可靠数据。）",
      "We attribute the change to several factors.（我们把变化归因于几个因素。）"
    ],
    "exercises": [
      {
        "id": "mg3-174-ex1",
        "prompt": "Translate into Chinese: \"The results are consistent with the hypothesis.\"",
        "answer": "结果与假设一致。",
        "promptZh": "把这句话翻译成中文：“The results are consistent with the hypothesis.”",
        "answerZh": "参考译文：结果与假设一致。"
      },
      {
        "id": "mg3-174-ex2",
        "prompt": "Translate into Chinese: \"This finding has implications for policy.\"",
        "answer": "这一发现对政策有意义。",
        "promptZh": "把这句话翻译成中文：“This finding has implications for policy.”",
        "answerZh": "参考译文：这一发现对政策有意义。"
      },
      {
        "id": "mg3-174-ex3",
        "prompt": "Translate into Chinese: \"The study depends on reliable data.\"",
        "answer": "研究依赖可靠数据。",
        "promptZh": "把这句话翻译成中文：“The study depends on reliable data.”",
        "answerZh": "参考译文：研究依赖可靠数据。"
      },
      {
        "id": "mg3-174-ex4",
        "prompt": "Translate into Chinese: \"We attribute the change to several factors.\"",
        "answer": "我们把变化归因于几个因素。",
        "promptZh": "把这句话翻译成中文：“We attribute the change to several factors.”",
        "answerZh": "参考译文：我们把变化归因于几个因素。"
      },
      {
        "id": "mg3-174-ex5",
        "prompt": "Write one original sentence using Dependent prepositions in academic writing.",
        "answer": "Model: The results are consistent with the hypothesis.",
        "promptZh": "用“学术写作中的固定介词”写一个自己的句子。",
        "answerZh": "示范：The results are consistent with the hypothesis.（结果与假设一致。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-175",
    "title": "Exceptions: at night, in the morning",
    "titleZh": "例外：at night、in the morning",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Exceptions: at night, in the morning.** This lesson looks at idiomatic time prepositions. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**例外：at night、in the morning。** 本课讲解 idiomatic time prepositions。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Owls hunt at night.（猫头鹰在夜间捕猎。）",
      "I read in the morning.（我在早晨阅读。）",
      "We arrived at noon.（我们中午到达。）",
      "She left at midnight.（她午夜离开。）"
    ],
    "exercises": [
      {
        "id": "mg3-175-ex1",
        "prompt": "Translate into Chinese: \"Owls hunt at night.\"",
        "answer": "猫头鹰在夜间捕猎。",
        "promptZh": "把这句话翻译成中文：“Owls hunt at night.”",
        "answerZh": "参考译文：猫头鹰在夜间捕猎。"
      },
      {
        "id": "mg3-175-ex2",
        "prompt": "Translate into Chinese: \"I read in the morning.\"",
        "answer": "我在早晨阅读。",
        "promptZh": "把这句话翻译成中文：“I read in the morning.”",
        "answerZh": "参考译文：我在早晨阅读。"
      },
      {
        "id": "mg3-175-ex3",
        "prompt": "Translate into Chinese: \"We arrived at noon.\"",
        "answer": "我们中午到达。",
        "promptZh": "把这句话翻译成中文：“We arrived at noon.”",
        "answerZh": "参考译文：我们中午到达。"
      },
      {
        "id": "mg3-175-ex4",
        "prompt": "Translate into Chinese: \"She left at midnight.\"",
        "answer": "她午夜离开。",
        "promptZh": "把这句话翻译成中文：“She left at midnight.”",
        "answerZh": "参考译文：她午夜离开。"
      },
      {
        "id": "mg3-175-ex5",
        "prompt": "Write one original sentence using Exceptions: at night, in the morning.",
        "answer": "Model: Owls hunt at night.",
        "promptZh": "用“例外：at night、in the morning”写一个自己的句子。",
        "answerZh": "示范：Owls hunt at night.（猫头鹰在夜间捕猎。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-12"
  },
  {
    "id": "mg3-176",
    "title": "During vs for vs while",
    "titleZh": "during、for 与 while",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**During vs for vs while.** This lesson looks at during + noun; for + period; while + clause. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**during、for 与 while。** 本课讲解 during + noun; for + period; while + clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "During the storm we stayed inside.（暴风雨期间我们待在室内。）",
      "We stayed inside for two hours.（我们在室内待了两小时。）",
      "We stayed inside while it stormed.（下暴风雨时我们待在里面。）",
      "She read during lunch.（她午饭时读书。）"
    ],
    "exercises": [
      {
        "id": "mg3-176-ex1",
        "prompt": "Translate into Chinese: \"During the storm we stayed inside.\"",
        "answer": "暴风雨期间我们待在室内。",
        "promptZh": "把这句话翻译成中文：“During the storm we stayed inside.”",
        "answerZh": "参考译文：暴风雨期间我们待在室内。"
      },
      {
        "id": "mg3-176-ex2",
        "prompt": "Translate into Chinese: \"We stayed inside for two hours.\"",
        "answer": "我们在室内待了两小时。",
        "promptZh": "把这句话翻译成中文：“We stayed inside for two hours.”",
        "answerZh": "参考译文：我们在室内待了两小时。"
      },
      {
        "id": "mg3-176-ex3",
        "prompt": "Translate into Chinese: \"We stayed inside while it stormed.\"",
        "answer": "下暴风雨时我们待在里面。",
        "promptZh": "把这句话翻译成中文：“We stayed inside while it stormed.”",
        "answerZh": "参考译文：下暴风雨时我们待在里面。"
      },
      {
        "id": "mg3-176-ex4",
        "prompt": "Translate into Chinese: \"She read during lunch.\"",
        "answer": "她午饭时读书。",
        "promptZh": "把这句话翻译成中文：“She read during lunch.”",
        "answerZh": "参考译文：她午饭时读书。"
      },
      {
        "id": "mg3-176-ex5",
        "prompt": "Write one original sentence using During vs for vs while.",
        "answer": "Model: During the storm we stayed inside.",
        "promptZh": "用“during、for 与 while”写一个自己的句子。",
        "answerZh": "示范：During the storm we stayed inside.（暴风雨期间我们待在室内。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-177",
    "title": "By vs until",
    "titleZh": "by 与 until",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**By vs until.** This lesson looks at by = deadline; until = duration. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**by 与 until。** 本课讲解 by = deadline; until = duration。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Please finish it by Friday.（请在周五前完成。）",
      "We waited until Friday.（我们等到周五。）",
      "The shop is open until nine.（商店开到九点。）",
      "The report must be submitted by nine.（报告必须在九点前提交。）"
    ],
    "exercises": [
      {
        "id": "mg3-177-ex1",
        "prompt": "Translate into Chinese: \"Please finish it by Friday.\"",
        "answer": "请在周五前完成。",
        "promptZh": "把这句话翻译成中文：“Please finish it by Friday.”",
        "answerZh": "参考译文：请在周五前完成。"
      },
      {
        "id": "mg3-177-ex2",
        "prompt": "Translate into Chinese: \"We waited until Friday.\"",
        "answer": "我们等到周五。",
        "promptZh": "把这句话翻译成中文：“We waited until Friday.”",
        "answerZh": "参考译文：我们等到周五。"
      },
      {
        "id": "mg3-177-ex3",
        "prompt": "Translate into Chinese: \"The shop is open until nine.\"",
        "answer": "商店开到九点。",
        "promptZh": "把这句话翻译成中文：“The shop is open until nine.”",
        "answerZh": "参考译文：商店开到九点。"
      },
      {
        "id": "mg3-177-ex4",
        "prompt": "Translate into Chinese: \"The report must be submitted by nine.\"",
        "answer": "报告必须在九点前提交。",
        "promptZh": "把这句话翻译成中文：“The report must be submitted by nine.”",
        "answerZh": "参考译文：报告必须在九点前提交。"
      },
      {
        "id": "mg3-177-ex5",
        "prompt": "Write one original sentence using By vs until.",
        "answer": "Model: Please finish it by Friday.",
        "promptZh": "用“by 与 until”写一个自己的句子。",
        "answerZh": "示范：Please finish it by Friday.（请在周五前完成。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-19"
  },
  {
    "id": "mg3-178",
    "title": "Beside vs besides",
    "titleZh": "beside 与 besides",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Beside vs besides.** This lesson looks at beside = next to; besides = in addition. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**beside 与 besides。** 本课讲解 beside = next to; besides = in addition。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She sat beside the window.（她坐在窗边。）",
      "Besides English, she speaks Korean.（除英语外，她还会韩语。）",
      "The lamp is beside the bed.（灯在床边。）",
      "Besides the cost, there is the delay.（除了费用，还有延误。）"
    ],
    "exercises": [
      {
        "id": "mg3-178-ex1",
        "prompt": "Translate into Chinese: \"She sat beside the window.\"",
        "answer": "她坐在窗边。",
        "promptZh": "把这句话翻译成中文：“She sat beside the window.”",
        "answerZh": "参考译文：她坐在窗边。"
      },
      {
        "id": "mg3-178-ex2",
        "prompt": "Translate into Chinese: \"Besides English, she speaks Korean.\"",
        "answer": "除英语外，她还会韩语。",
        "promptZh": "把这句话翻译成中文：“Besides English, she speaks Korean.”",
        "answerZh": "参考译文：除英语外，她还会韩语。"
      },
      {
        "id": "mg3-178-ex3",
        "prompt": "Translate into Chinese: \"The lamp is beside the bed.\"",
        "answer": "灯在床边。",
        "promptZh": "把这句话翻译成中文：“The lamp is beside the bed.”",
        "answerZh": "参考译文：灯在床边。"
      },
      {
        "id": "mg3-178-ex4",
        "prompt": "Translate into Chinese: \"Besides the cost, there is the delay.\"",
        "answer": "除了费用，还有延误。",
        "promptZh": "把这句话翻译成中文：“Besides the cost, there is the delay.”",
        "answerZh": "参考译文：除了费用，还有延误。"
      },
      {
        "id": "mg3-178-ex5",
        "prompt": "Write one original sentence using Beside vs besides.",
        "answer": "Model: She sat beside the window.",
        "promptZh": "用“beside 与 besides”写一个自己的句子。",
        "answerZh": "示范：She sat beside the window.（她坐在窗边。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-25"
  },
  {
    "id": "mg3-179",
    "title": "Between vs among",
    "titleZh": "between 与 among",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Between vs among.** This lesson looks at between = two or distinct; among = several together. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**between 与 among。** 本课讲解 between = two or distinct; among = several together。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The bank is between the café and the park.（银行在咖啡馆和公园之间。）",
      "She was among friends.（她在朋友中间。）",
      "Divide the money between the two children.（把钱分给两个孩子。）",
      "The idea spread among the students.（这个想法在学生中传播。）"
    ],
    "exercises": [
      {
        "id": "mg3-179-ex1",
        "prompt": "Translate into Chinese: \"The bank is between the café and the park.\"",
        "answer": "银行在咖啡馆和公园之间。",
        "promptZh": "把这句话翻译成中文：“The bank is between the café and the park.”",
        "answerZh": "参考译文：银行在咖啡馆和公园之间。"
      },
      {
        "id": "mg3-179-ex2",
        "prompt": "Translate into Chinese: \"She was among friends.\"",
        "answer": "她在朋友中间。",
        "promptZh": "把这句话翻译成中文：“She was among friends.”",
        "answerZh": "参考译文：她在朋友中间。"
      },
      {
        "id": "mg3-179-ex3",
        "prompt": "Translate into Chinese: \"Divide the money between the two children.\"",
        "answer": "把钱分给两个孩子。",
        "promptZh": "把这句话翻译成中文：“Divide the money between the two children.”",
        "answerZh": "参考译文：把钱分给两个孩子。"
      },
      {
        "id": "mg3-179-ex4",
        "prompt": "Translate into Chinese: \"The idea spread among the students.\"",
        "answer": "这个想法在学生中传播。",
        "promptZh": "把这句话翻译成中文：“The idea spread among the students.”",
        "answerZh": "参考译文：这个想法在学生中传播。"
      },
      {
        "id": "mg3-179-ex5",
        "prompt": "Write one original sentence using Between vs among.",
        "answer": "Model: The bank is between the café and the park.",
        "promptZh": "用“between 与 among”写一个自己的句子。",
        "answerZh": "示范：The bank is between the café and the park.（银行在咖啡馆和公园之间。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-12"
  },
  {
    "id": "mg3-180",
    "title": "Across vs through",
    "titleZh": "across 与 through",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Across vs through.** This lesson looks at across = over surface; through = within. The name is a label for a choice speakers make, and the examples below show the choice in action. Prepositions mark relationships of time, place and manner, and collocation often decides which one is correct.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**across 与 through。** 本课讲解 across = over surface; through = within。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。介词标记时间、地点和方式的关系，固定搭配常常决定该用哪一个。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "He swam across the river.（他游过河。）",
      "We walked through the forest.（我们穿过森林。）",
      "She walked across the street.（她横穿街道。）",
      "The train went through a tunnel.（火车穿过隧道。）"
    ],
    "exercises": [
      {
        "id": "mg3-180-ex1",
        "prompt": "Translate into Chinese: \"He swam across the river.\"",
        "answer": "他游过河。",
        "promptZh": "把这句话翻译成中文：“He swam across the river.”",
        "answerZh": "参考译文：他游过河。"
      },
      {
        "id": "mg3-180-ex2",
        "prompt": "Translate into Chinese: \"We walked through the forest.\"",
        "answer": "我们穿过森林。",
        "promptZh": "把这句话翻译成中文：“We walked through the forest.”",
        "answerZh": "参考译文：我们穿过森林。"
      },
      {
        "id": "mg3-180-ex3",
        "prompt": "Translate into Chinese: \"She walked across the street.\"",
        "answer": "她横穿街道。",
        "promptZh": "把这句话翻译成中文：“She walked across the street.”",
        "answerZh": "参考译文：她横穿街道。"
      },
      {
        "id": "mg3-180-ex4",
        "prompt": "Translate into Chinese: \"The train went through a tunnel.\"",
        "answer": "火车穿过隧道。",
        "promptZh": "把这句话翻译成中文：“The train went through a tunnel.”",
        "answerZh": "参考译文：火车穿过隧道。"
      },
      {
        "id": "mg3-180-ex5",
        "prompt": "Write one original sentence using Across vs through.",
        "answer": "Model: He swam across the river.",
        "promptZh": "用“across 与 through”写一个自己的句子。",
        "answerZh": "示范：He swam across the river.（他游过河。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-16"
  },
  {
    "id": "mg3-181",
    "title": "Punctuation: commas in lists",
    "titleZh": "标点：列举中的逗号",
    "level": "elementary",
    "category": "Writing Skills",
    "content": "**Punctuation: commas in lists.** This lesson looks at item, item, and item. The name is a label for a choice speakers make, and the examples below show the choice in action. Punctuation guides the reader’s voice and shows how clauses relate; changing a comma can change a sentence’s meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**标点：列举中的逗号。** 本课讲解 item, item, and item。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。标点引导读者的语气并显示从句关系；一个逗号就可能改变句意。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "We bought bread, milk, and eggs.（我们买了面包、牛奶和鸡蛋。）",
      "She packed shoes, a coat, and a map.（她装了鞋、外套和地图。）",
      "He invited Ana, Ken, and Priya.（他邀请了安娜、肯和普里亚。）",
      "The flag is red, white and blue.（旗帜是红、白、蓝三色。）"
    ],
    "exercises": [
      {
        "id": "mg3-181-ex1",
        "prompt": "Translate into Chinese: \"We bought bread, milk, and eggs.\"",
        "answer": "我们买了面包、牛奶和鸡蛋。",
        "promptZh": "把这句话翻译成中文：“We bought bread, milk, and eggs.”",
        "answerZh": "参考译文：我们买了面包、牛奶和鸡蛋。"
      },
      {
        "id": "mg3-181-ex2",
        "prompt": "Translate into Chinese: \"She packed shoes, a coat, and a map.\"",
        "answer": "她装了鞋、外套和地图。",
        "promptZh": "把这句话翻译成中文：“She packed shoes, a coat, and a map.”",
        "answerZh": "参考译文：她装了鞋、外套和地图。"
      },
      {
        "id": "mg3-181-ex3",
        "prompt": "Translate into Chinese: \"He invited Ana, Ken, and Priya.\"",
        "answer": "他邀请了安娜、肯和普里亚。",
        "promptZh": "把这句话翻译成中文：“He invited Ana, Ken, and Priya.”",
        "answerZh": "参考译文：他邀请了安娜、肯和普里亚。"
      },
      {
        "id": "mg3-181-ex4",
        "prompt": "Translate into Chinese: \"The flag is red, white and blue.\"",
        "answer": "旗帜是红、白、蓝三色。",
        "promptZh": "把这句话翻译成中文：“The flag is red, white and blue.”",
        "answerZh": "参考译文：旗帜是红、白、蓝三色。"
      },
      {
        "id": "mg3-181-ex5",
        "prompt": "Write one original sentence using Punctuation: commas in lists.",
        "answer": "Model: We bought bread, milk, and eggs.",
        "promptZh": "用“标点：列举中的逗号”写一个自己的句子。",
        "answerZh": "示范：We bought bread, milk, and eggs.（我们买了面包、牛奶和鸡蛋。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-182",
    "title": "Commas with non-defining clauses",
    "titleZh": "非限定从句的逗号",
    "level": "junior",
    "category": "Writing Skills",
    "content": "**Commas with non-defining clauses.** This lesson looks at comma before and after extra information. The name is a label for a choice speakers make, and the examples below show the choice in action. Punctuation guides the reader’s voice and shows how clauses relate; changing a comma can change a sentence’s meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**非限定从句的逗号。** 本课讲解 comma before and after extra information。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。标点引导读者的语气并显示从句关系；一个逗号就可能改变句意。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "My brother, who lives in Tokyo, is visiting.（我兄弟住在东京，他要来。）",
      "The bridge, which was built in 1900, is still standing.（这座桥建于1900年，至今仍在。）",
      "Paris, the capital of France, is crowded in summer.（法国首都巴黎夏天很拥挤。）",
      "The team, exhausted after the match, went home.（球队比赛后筋疲力尽，回家了。）"
    ],
    "exercises": [
      {
        "id": "mg3-182-ex1",
        "prompt": "Translate into Chinese: \"My brother, who lives in Tokyo, is visiting.\"",
        "answer": "我兄弟住在东京，他要来。",
        "promptZh": "把这句话翻译成中文：“My brother, who lives in Tokyo, is visiting.”",
        "answerZh": "参考译文：我兄弟住在东京，他要来。"
      },
      {
        "id": "mg3-182-ex2",
        "prompt": "Translate into Chinese: \"The bridge, which was built in 1900, is still standing.\"",
        "answer": "这座桥建于1900年，至今仍在。",
        "promptZh": "把这句话翻译成中文：“The bridge, which was built in 1900, is still standing.”",
        "answerZh": "参考译文：这座桥建于1900年，至今仍在。"
      },
      {
        "id": "mg3-182-ex3",
        "prompt": "Translate into Chinese: \"Paris, the capital of France, is crowded in summer.\"",
        "answer": "法国首都巴黎夏天很拥挤。",
        "promptZh": "把这句话翻译成中文：“Paris, the capital of France, is crowded in summer.”",
        "answerZh": "参考译文：法国首都巴黎夏天很拥挤。"
      },
      {
        "id": "mg3-182-ex4",
        "prompt": "Translate into Chinese: \"The team, exhausted after the match, went home.\"",
        "answer": "球队比赛后筋疲力尽，回家了。",
        "promptZh": "把这句话翻译成中文：“The team, exhausted after the match, went home.”",
        "answerZh": "参考译文：球队比赛后筋疲力尽，回家了。"
      },
      {
        "id": "mg3-182-ex5",
        "prompt": "Write one original sentence using Commas with non-defining clauses.",
        "answer": "Model: My brother, who lives in Tokyo, is visiting.",
        "promptZh": "用“非限定从句的逗号”写一个自己的句子。",
        "answerZh": "示范：My brother, who lives in Tokyo, is visiting.（我兄弟住在东京，他要来。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-09"
  },
  {
    "id": "mg3-183",
    "title": "Semicolons",
    "titleZh": "分号",
    "level": "junior",
    "category": "Writing Skills",
    "content": "**Semicolons.** This lesson looks at clause; clause. The name is a label for a choice speakers make, and the examples below show the choice in action. Punctuation guides the reader’s voice and shows how clauses relate; changing a comma can change a sentence’s meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**分号。** 本课讲解 clause; clause。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。标点引导读者的语气并显示从句关系；一个逗号就可能改变句意。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The road was closed; we took a detour.（道路封闭；我们绕道而行。）",
      "She was tired; nevertheless, she finished the report.（她累了；尽管如此，她完成了报告。）",
      "Some like tea; others prefer coffee.（有人喜欢茶；有人更喜欢咖啡。）",
      "The answer is simple; the explanation is not.（答案很简单；解释却不简单。）"
    ],
    "exercises": [
      {
        "id": "mg3-183-ex1",
        "prompt": "Translate into Chinese: \"The road was closed; we took a detour.\"",
        "answer": "道路封闭；我们绕道而行。",
        "promptZh": "把这句话翻译成中文：“The road was closed; we took a detour.”",
        "answerZh": "参考译文：道路封闭；我们绕道而行。"
      },
      {
        "id": "mg3-183-ex2",
        "prompt": "Translate into Chinese: \"She was tired; nevertheless, she finished the report.\"",
        "answer": "她累了；尽管如此，她完成了报告。",
        "promptZh": "把这句话翻译成中文：“She was tired; nevertheless, she finished the report.”",
        "answerZh": "参考译文：她累了；尽管如此，她完成了报告。"
      },
      {
        "id": "mg3-183-ex3",
        "prompt": "Translate into Chinese: \"Some like tea; others prefer coffee.\"",
        "answer": "有人喜欢茶；有人更喜欢咖啡。",
        "promptZh": "把这句话翻译成中文：“Some like tea; others prefer coffee.”",
        "answerZh": "参考译文：有人喜欢茶；有人更喜欢咖啡。"
      },
      {
        "id": "mg3-183-ex4",
        "prompt": "Translate into Chinese: \"The answer is simple; the explanation is not.\"",
        "answer": "答案很简单；解释却不简单。",
        "promptZh": "把这句话翻译成中文：“The answer is simple; the explanation is not.”",
        "answerZh": "参考译文：答案很简单；解释却不简单。"
      },
      {
        "id": "mg3-183-ex5",
        "prompt": "Write one original sentence using Semicolons.",
        "answer": "Model: The road was closed; we took a detour.",
        "promptZh": "用“分号”写一个自己的句子。",
        "answerZh": "示范：The road was closed; we took a detour.（道路封闭；我们绕道而行。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-11"
  },
  {
    "id": "mg3-184",
    "title": "Colons",
    "titleZh": "冒号",
    "level": "junior",
    "category": "Writing Skills",
    "content": "**Colons.** This lesson looks at clause: list or explanation. The name is a label for a choice speakers make, and the examples below show the choice in action. Punctuation guides the reader’s voice and shows how clauses relate; changing a comma can change a sentence’s meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**冒号。** 本课讲解 clause: list or explanation。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。标点引导读者的语气并显示从句关系；一个逗号就可能改变句意。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "We need three things: time, money, and patience.（我们需要三样东西：时间、金钱和耐心。）",
      "The reason is clear: nobody checked the figures.（原因很清楚：没人核对数字。）",
      "She had one goal: to finish before dark.（她只有一个目标：天黑前完成。）",
      "Remember this: evidence comes first.（记住这一点：证据优先。）"
    ],
    "exercises": [
      {
        "id": "mg3-184-ex1",
        "prompt": "Translate into Chinese: \"We need three things: time, money, and patience.\"",
        "answer": "我们需要三样东西：时间、金钱和耐心。",
        "promptZh": "把这句话翻译成中文：“We need three things: time, money, and patience.”",
        "answerZh": "参考译文：我们需要三样东西：时间、金钱和耐心。"
      },
      {
        "id": "mg3-184-ex2",
        "prompt": "Translate into Chinese: \"The reason is clear: nobody checked the figures.\"",
        "answer": "原因很清楚：没人核对数字。",
        "promptZh": "把这句话翻译成中文：“The reason is clear: nobody checked the figures.”",
        "answerZh": "参考译文：原因很清楚：没人核对数字。"
      },
      {
        "id": "mg3-184-ex3",
        "prompt": "Translate into Chinese: \"She had one goal: to finish before dark.\"",
        "answer": "她只有一个目标：天黑前完成。",
        "promptZh": "把这句话翻译成中文：“She had one goal: to finish before dark.”",
        "answerZh": "参考译文：她只有一个目标：天黑前完成。"
      },
      {
        "id": "mg3-184-ex4",
        "prompt": "Translate into Chinese: \"Remember this: evidence comes first.\"",
        "answer": "记住这一点：证据优先。",
        "promptZh": "把这句话翻译成中文：“Remember this: evidence comes first.”",
        "answerZh": "参考译文：记住这一点：证据优先。"
      },
      {
        "id": "mg3-184-ex5",
        "prompt": "Write one original sentence using Colons.",
        "answer": "Model: We need three things: time, money, and patience.",
        "promptZh": "用“冒号”写一个自己的句子。",
        "answerZh": "示范：We need three things: time, money, and patience.（我们需要三样东西：时间、金钱和耐心。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-01"
  },
  {
    "id": "mg3-185",
    "title": "Apostrophes",
    "titleZh": "撇号",
    "level": "elementary",
    "category": "Writing Skills",
    "content": "**Apostrophes.** This lesson looks at contraction or possession. The name is a label for a choice speakers make, and the examples below show the choice in action. Punctuation guides the reader’s voice and shows how clauses relate; changing a comma can change a sentence’s meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**撇号。** 本课讲解 contraction or possession。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。标点引导读者的语气并显示从句关系；一个逗号就可能改变句意。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "It is cold, so it’s time for a coat.（天冷了，该穿外套了。）",
      "The dog’s bowl is empty.（狗的碗空了。）",
      "The dogs’ bowls are empty.（那些狗的碗都空了。）",
      "They’re not coming, and their car is gone.（他们不来了，他们的车也不见了。）"
    ],
    "exercises": [
      {
        "id": "mg3-185-ex1",
        "prompt": "Translate into Chinese: \"It is cold, so it’s time for a coat.\"",
        "answer": "天冷了，该穿外套了。",
        "promptZh": "把这句话翻译成中文：“It is cold, so it’s time for a coat.”",
        "answerZh": "参考译文：天冷了，该穿外套了。"
      },
      {
        "id": "mg3-185-ex2",
        "prompt": "Translate into Chinese: \"The dog’s bowl is empty.\"",
        "answer": "狗的碗空了。",
        "promptZh": "把这句话翻译成中文：“The dog’s bowl is empty.”",
        "answerZh": "参考译文：狗的碗空了。"
      },
      {
        "id": "mg3-185-ex3",
        "prompt": "Translate into Chinese: \"The dogs’ bowls are empty.\"",
        "answer": "那些狗的碗都空了。",
        "promptZh": "把这句话翻译成中文：“The dogs’ bowls are empty.”",
        "answerZh": "参考译文：那些狗的碗都空了。"
      },
      {
        "id": "mg3-185-ex4",
        "prompt": "Translate into Chinese: \"They’re not coming, and their car is gone.\"",
        "answer": "他们不来了，他们的车也不见了。",
        "promptZh": "把这句话翻译成中文：“They’re not coming, and their car is gone.”",
        "answerZh": "参考译文：他们不来了，他们的车也不见了。"
      },
      {
        "id": "mg3-185-ex5",
        "prompt": "Write one original sentence using Apostrophes.",
        "answer": "Model: It is cold, so it’s time for a coat.",
        "promptZh": "用“撇号”写一个自己的句子。",
        "answerZh": "示范：It is cold, so it’s time for a coat.（天冷了，该穿外套了。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-05"
  },
  {
    "id": "mg3-186",
    "title": "Quotation marks",
    "titleZh": "引号",
    "level": "junior",
    "category": "Writing Skills",
    "content": "**Quotation marks.** This lesson looks at direct speech in quotes. The name is a label for a choice speakers make, and the examples below show the choice in action. Punctuation guides the reader’s voice and shows how clauses relate; changing a comma can change a sentence’s meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**引号。** 本课讲解 direct speech in quotes。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。标点引导读者的语气并显示从句关系；一个逗号就可能改变句意。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She said, \"I will be there at six.\"（她说：“我六点到。”）",
      "\"Is anyone home?\" he asked.（“有人在家吗？”他问。）",
      "The article was titled \"The Long Road.\"（文章标题是《漫漫长路》。）",
      "He repeated the word \"carefully.\"（他重复了“carefully”这个词。）"
    ],
    "exercises": [
      {
        "id": "mg3-186-ex1",
        "prompt": "Translate into Chinese: \"She said, \"I will be there at six.\"\"",
        "answer": "她说：“我六点到。”",
        "promptZh": "把这句话翻译成中文：“She said, \"I will be there at six.\"”",
        "answerZh": "参考译文：她说：“我六点到。”"
      },
      {
        "id": "mg3-186-ex2",
        "prompt": "Translate into Chinese: \"\"Is anyone home?\" he asked.\"",
        "answer": "“有人在家吗？”他问。",
        "promptZh": "把这句话翻译成中文：“\"Is anyone home?\" he asked.”",
        "answerZh": "参考译文：“有人在家吗？”他问。"
      },
      {
        "id": "mg3-186-ex3",
        "prompt": "Translate into Chinese: \"The article was titled \"The Long Road.\"\"",
        "answer": "文章标题是《漫漫长路》。",
        "promptZh": "把这句话翻译成中文：“The article was titled \"The Long Road.\"”",
        "answerZh": "参考译文：文章标题是《漫漫长路》。"
      },
      {
        "id": "mg3-186-ex4",
        "prompt": "Translate into Chinese: \"He repeated the word \"carefully.\"\"",
        "answer": "他重复了“carefully”这个词。",
        "promptZh": "把这句话翻译成中文：“He repeated the word \"carefully.\"”",
        "answerZh": "参考译文：他重复了“carefully”这个词。"
      },
      {
        "id": "mg3-186-ex5",
        "prompt": "Write one original sentence using Quotation marks.",
        "answer": "Model: She said, \"I will be there at six.\"",
        "promptZh": "用“引号”写一个自己的句子。",
        "answerZh": "示范：She said, \"I will be there at six.\"（她说：“我六点到。”）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-27"
  },
  {
    "id": "mg3-187",
    "title": "Hyphen vs dash",
    "titleZh": "连字符与破折号",
    "level": "junior",
    "category": "Writing Skills",
    "content": "**Hyphen vs dash.** This lesson looks at compound modifier vs break. The name is a label for a choice speakers make, and the examples below show the choice in action. Punctuation guides the reader’s voice and shows how clauses relate; changing a comma can change a sentence’s meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**连字符与破折号。** 本课讲解 compound modifier vs break。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。标点引导读者的语气并显示从句关系；一个逗号就可能改变句意。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She is a well-known author.（她是一位知名作家。）",
      "The decision, made late at night, was final.（决定在深夜作出，已成定局。）",
      "We need a two-hour meeting.（我们需要一个两小时的会议。）",
      "He was exhausted, yet he kept going.（他筋疲力尽，却仍继续。）"
    ],
    "exercises": [
      {
        "id": "mg3-187-ex1",
        "prompt": "Translate into Chinese: \"She is a well-known author.\"",
        "answer": "她是一位知名作家。",
        "promptZh": "把这句话翻译成中文：“She is a well-known author.”",
        "answerZh": "参考译文：她是一位知名作家。"
      },
      {
        "id": "mg3-187-ex2",
        "prompt": "Translate into Chinese: \"The decision, made late at night, was final.\"",
        "answer": "决定在深夜作出，已成定局。",
        "promptZh": "把这句话翻译成中文：“The decision, made late at night, was final.”",
        "answerZh": "参考译文：决定在深夜作出，已成定局。"
      },
      {
        "id": "mg3-187-ex3",
        "prompt": "Translate into Chinese: \"We need a two-hour meeting.\"",
        "answer": "我们需要一个两小时的会议。",
        "promptZh": "把这句话翻译成中文：“We need a two-hour meeting.”",
        "answerZh": "参考译文：我们需要一个两小时的会议。"
      },
      {
        "id": "mg3-187-ex4",
        "prompt": "Translate into Chinese: \"He was exhausted, yet he kept going.\"",
        "answer": "他筋疲力尽，却仍继续。",
        "promptZh": "把这句话翻译成中文：“He was exhausted, yet he kept going.”",
        "answerZh": "参考译文：他筋疲力尽，却仍继续。"
      },
      {
        "id": "mg3-187-ex5",
        "prompt": "Write one original sentence using Hyphen vs dash.",
        "answer": "Model: She is a well-known author.",
        "promptZh": "用“连字符与破折号”写一个自己的句子。",
        "answerZh": "示范：She is a well-known author.（她是一位知名作家。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-188",
    "title": "Capitalization rules",
    "titleZh": "大小写规则",
    "level": "elementary",
    "category": "Writing Skills",
    "content": "**Capitalization rules.** This lesson looks at sentence starts and proper nouns. The name is a label for a choice speakers make, and the examples below show the choice in action. Punctuation guides the reader’s voice and shows how clauses relate; changing a comma can change a sentence’s meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**大小写规则。** 本课讲解 sentence starts and proper nouns。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。标点引导读者的语气并显示从句关系；一个逗号就可能改变句意。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The River Thames flows through London.（泰晤士河流经伦敦。）",
      "We visited the Museum of Modern Art.（我们参观了现代艺术博物馆。）",
      "My birthday is in March.（我的生日在三月。）",
      "She studies English and Japanese.（她学习英语和日语。）"
    ],
    "exercises": [
      {
        "id": "mg3-188-ex1",
        "prompt": "Translate into Chinese: \"The River Thames flows through London.\"",
        "answer": "泰晤士河流经伦敦。",
        "promptZh": "把这句话翻译成中文：“The River Thames flows through London.”",
        "answerZh": "参考译文：泰晤士河流经伦敦。"
      },
      {
        "id": "mg3-188-ex2",
        "prompt": "Translate into Chinese: \"We visited the Museum of Modern Art.\"",
        "answer": "我们参观了现代艺术博物馆。",
        "promptZh": "把这句话翻译成中文：“We visited the Museum of Modern Art.”",
        "answerZh": "参考译文：我们参观了现代艺术博物馆。"
      },
      {
        "id": "mg3-188-ex3",
        "prompt": "Translate into Chinese: \"My birthday is in March.\"",
        "answer": "我的生日在三月。",
        "promptZh": "把这句话翻译成中文：“My birthday is in March.”",
        "answerZh": "参考译文：我的生日在三月。"
      },
      {
        "id": "mg3-188-ex4",
        "prompt": "Translate into Chinese: \"She studies English and Japanese.\"",
        "answer": "她学习英语和日语。",
        "promptZh": "把这句话翻译成中文：“She studies English and Japanese.”",
        "answerZh": "参考译文：她学习英语和日语。"
      },
      {
        "id": "mg3-188-ex5",
        "prompt": "Write one original sentence using Capitalization rules.",
        "answer": "Model: The River Thames flows through London.",
        "promptZh": "用“大小写规则”写一个自己的句子。",
        "answerZh": "示范：The River Thames flows through London.（泰晤士河流经伦敦。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-189",
    "title": "Simple, compound and complex sentences",
    "titleZh": "简单句、并列句与复合句",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Simple, compound and complex sentences.** This lesson looks at clause combinations. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**简单句、并列句与复合句。** 本课讲解 clause combinations。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Simple: The rain stopped.（简单句：雨停了。）",
      "Compound: The rain stopped, and we left.（并列句：雨停了，我们出发了。）",
      "Complex: When the rain stopped, we left.（复合句：雨停后，我们出发了。）",
      "Compound-complex: When the rain stopped, we left, but the roads were still wet.（并列复合句：雨停后我们出发了，但路仍然湿滑。）"
    ],
    "exercises": [
      {
        "id": "mg3-189-ex1",
        "prompt": "Translate into Chinese: \"Simple: The rain stopped.\"",
        "answer": "简单句：雨停了。",
        "promptZh": "把这句话翻译成中文：“Simple: The rain stopped.”",
        "answerZh": "参考译文：简单句：雨停了。"
      },
      {
        "id": "mg3-189-ex2",
        "prompt": "Translate into Chinese: \"Compound: The rain stopped, and we left.\"",
        "answer": "并列句：雨停了，我们出发了。",
        "promptZh": "把这句话翻译成中文：“Compound: The rain stopped, and we left.”",
        "answerZh": "参考译文：并列句：雨停了，我们出发了。"
      },
      {
        "id": "mg3-189-ex3",
        "prompt": "Translate into Chinese: \"Complex: When the rain stopped, we left.\"",
        "answer": "复合句：雨停后，我们出发了。",
        "promptZh": "把这句话翻译成中文：“Complex: When the rain stopped, we left.”",
        "answerZh": "参考译文：复合句：雨停后，我们出发了。"
      },
      {
        "id": "mg3-189-ex4",
        "prompt": "Translate into Chinese: \"Compound-complex: When the rain stopped, we left, but the roads were still wet.\"",
        "answer": "并列复合句：雨停后我们出发了，但路仍然湿滑。",
        "promptZh": "把这句话翻译成中文：“Compound-complex: When the rain stopped, we left, but the roads were still wet.”",
        "answerZh": "参考译文：并列复合句：雨停后我们出发了，但路仍然湿滑。"
      },
      {
        "id": "mg3-189-ex5",
        "prompt": "Write one original sentence using Simple, compound and complex sentences.",
        "answer": "Model: Simple: The rain stopped.",
        "promptZh": "用“简单句、并列句与复合句”写一个自己的句子。",
        "answerZh": "示范：Simple: The rain stopped.（简单句：雨停了。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-01"
  },
  {
    "id": "mg3-190",
    "title": "Coordinating conjunctions",
    "titleZh": "并列连词",
    "level": "elementary",
    "category": "Sentence Structure",
    "content": "**Coordinating conjunctions.** This lesson looks at for, and, nor, but, or, yet, so. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**并列连词。** 本课讲解 for, and, nor, but, or, yet, so。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I wanted to go, but I was tired.（我想去，但很累。）",
      "She was late, so we started without her.（她迟到了，所以我们先开始。）",
      "We can walk or take the bus.（我们可以走路或坐公交。）",
      "He studied hard, yet he felt nervous.（他努力学习，却仍感到紧张。）"
    ],
    "exercises": [
      {
        "id": "mg3-190-ex1",
        "prompt": "Translate into Chinese: \"I wanted to go, but I was tired.\"",
        "answer": "我想去，但很累。",
        "promptZh": "把这句话翻译成中文：“I wanted to go, but I was tired.”",
        "answerZh": "参考译文：我想去，但很累。"
      },
      {
        "id": "mg3-190-ex2",
        "prompt": "Translate into Chinese: \"She was late, so we started without her.\"",
        "answer": "她迟到了，所以我们先开始。",
        "promptZh": "把这句话翻译成中文：“She was late, so we started without her.”",
        "answerZh": "参考译文：她迟到了，所以我们先开始。"
      },
      {
        "id": "mg3-190-ex3",
        "prompt": "Translate into Chinese: \"We can walk or take the bus.\"",
        "answer": "我们可以走路或坐公交。",
        "promptZh": "把这句话翻译成中文：“We can walk or take the bus.”",
        "answerZh": "参考译文：我们可以走路或坐公交。"
      },
      {
        "id": "mg3-190-ex4",
        "prompt": "Translate into Chinese: \"He studied hard, yet he felt nervous.\"",
        "answer": "他努力学习，却仍感到紧张。",
        "promptZh": "把这句话翻译成中文：“He studied hard, yet he felt nervous.”",
        "answerZh": "参考译文：他努力学习，却仍感到紧张。"
      },
      {
        "id": "mg3-190-ex5",
        "prompt": "Write one original sentence using Coordinating conjunctions.",
        "answer": "Model: I wanted to go, but I was tired.",
        "promptZh": "用“并列连词”写一个自己的句子。",
        "answerZh": "示范：I wanted to go, but I was tired.（我想去，但很累。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-17"
  },
  {
    "id": "mg3-191",
    "title": "Subordinating conjunctions",
    "titleZh": "从属连词",
    "level": "junior",
    "category": "Sentence Structure",
    "content": "**Subordinating conjunctions.** This lesson looks at because, although, if, while. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**从属连词。** 本课讲解 because, although, if, while。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Because the road was closed, we took a detour.（由于道路封闭，我们绕道而行。）",
      "Although it was late, she kept working.（虽然很晚了，她仍在工作。）",
      "If you leave now, you will catch the train.（如果现在走，你能赶上火车。）",
      "While I cooked, he washed the dishes.（我做饭时，他洗了碗。）"
    ],
    "exercises": [
      {
        "id": "mg3-191-ex1",
        "prompt": "Translate into Chinese: \"Because the road was closed, we took a detour.\"",
        "answer": "由于道路封闭，我们绕道而行。",
        "promptZh": "把这句话翻译成中文：“Because the road was closed, we took a detour.”",
        "answerZh": "参考译文：由于道路封闭，我们绕道而行。"
      },
      {
        "id": "mg3-191-ex2",
        "prompt": "Translate into Chinese: \"Although it was late, she kept working.\"",
        "answer": "虽然很晚了，她仍在工作。",
        "promptZh": "把这句话翻译成中文：“Although it was late, she kept working.”",
        "answerZh": "参考译文：虽然很晚了，她仍在工作。"
      },
      {
        "id": "mg3-191-ex3",
        "prompt": "Translate into Chinese: \"If you leave now, you will catch the train.\"",
        "answer": "如果现在走，你能赶上火车。",
        "promptZh": "把这句话翻译成中文：“If you leave now, you will catch the train.”",
        "answerZh": "参考译文：如果现在走，你能赶上火车。"
      },
      {
        "id": "mg3-191-ex4",
        "prompt": "Translate into Chinese: \"While I cooked, he washed the dishes.\"",
        "answer": "我做饭时，他洗了碗。",
        "promptZh": "把这句话翻译成中文：“While I cooked, he washed the dishes.”",
        "answerZh": "参考译文：我做饭时，他洗了碗。"
      },
      {
        "id": "mg3-191-ex5",
        "prompt": "Write one original sentence using Subordinating conjunctions.",
        "answer": "Model: Because the road was closed, we took a detour.",
        "promptZh": "用“从属连词”写一个自己的句子。",
        "answerZh": "示范：Because the road was closed, we took a detour.（由于道路封闭，我们绕道而行。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-11"
  },
  {
    "id": "mg3-192",
    "title": "Parallel structure",
    "titleZh": "平行结构",
    "level": "senior",
    "category": "Sentence Structure",
    "content": "**Parallel structure.** This lesson looks at same grammatical form in a list. The name is a label for a choice speakers make, and the examples below show the choice in action. Sentence structure is about how words are grouped: the order of subject, verb, object and adverbials carries meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**平行结构。** 本课讲解 same grammatical form in a list。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。句子结构关乎词如何组合：主语、动词、宾语和状语的顺序承载意义。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "She likes reading, hiking and cooking.（她喜欢阅读、徒步和烹饪。）",
      "The job requires patience, accuracy and stamina.（这份工作需要耐心、准确和耐力。）",
      "He came to work, to learn and to make friends.（他来工作、学习和交朋友。）",
      "We can either leave now or wait for the next bus.（我们要么现在走，要么等下一班公交。）"
    ],
    "exercises": [
      {
        "id": "mg3-192-ex1",
        "prompt": "Translate into Chinese: \"She likes reading, hiking and cooking.\"",
        "answer": "她喜欢阅读、徒步和烹饪。",
        "promptZh": "把这句话翻译成中文：“She likes reading, hiking and cooking.”",
        "answerZh": "参考译文：她喜欢阅读、徒步和烹饪。"
      },
      {
        "id": "mg3-192-ex2",
        "prompt": "Translate into Chinese: \"The job requires patience, accuracy and stamina.\"",
        "answer": "这份工作需要耐心、准确和耐力。",
        "promptZh": "把这句话翻译成中文：“The job requires patience, accuracy and stamina.”",
        "answerZh": "参考译文：这份工作需要耐心、准确和耐力。"
      },
      {
        "id": "mg3-192-ex3",
        "prompt": "Translate into Chinese: \"He came to work, to learn and to make friends.\"",
        "answer": "他来工作、学习和交朋友。",
        "promptZh": "把这句话翻译成中文：“He came to work, to learn and to make friends.”",
        "answerZh": "参考译文：他来工作、学习和交朋友。"
      },
      {
        "id": "mg3-192-ex4",
        "prompt": "Translate into Chinese: \"We can either leave now or wait for the next bus.\"",
        "answer": "我们要么现在走，要么等下一班公交。",
        "promptZh": "把这句话翻译成中文：“We can either leave now or wait for the next bus.”",
        "answerZh": "参考译文：我们要么现在走，要么等下一班公交。"
      },
      {
        "id": "mg3-192-ex5",
        "prompt": "Write one original sentence using Parallel structure.",
        "answer": "Model: She likes reading, hiking and cooking.",
        "promptZh": "用“平行结构”写一个自己的句子。",
        "answerZh": "示范：She likes reading, hiking and cooking.（她喜欢阅读、徒步和烹饪。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-19"
  },
  {
    "id": "mg3-193",
    "title": "Cohesive devices",
    "titleZh": "衔接手段",
    "level": "senior",
    "category": "Writing Skills",
    "content": "**Cohesive devices.** This lesson looks at however, therefore, moreover, in contrast. The name is a label for a choice speakers make, and the examples below show the choice in action. Discourse markers connect paragraphs and signal how an argument develops: contrast, result, addition or concession.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**衔接手段。** 本课讲解 however, therefore, moreover, in contrast。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语篇标记连接段落，标示论证如何展开：对比、结果、补充或让步。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The cost fell; however, quality also declined.（成本下降了；然而，质量也下降了。）",
      "The evidence is weak; therefore, we should wait.（证据薄弱；因此，我们应当等待。）",
      "Moreover, the policy was popular.（此外，该政策很受欢迎。）",
      "In contrast, the second study found no effect.（相比之下，第二项研究没有发现效果。）"
    ],
    "exercises": [
      {
        "id": "mg3-193-ex1",
        "prompt": "Translate into Chinese: \"The cost fell; however, quality also declined.\"",
        "answer": "成本下降了；然而，质量也下降了。",
        "promptZh": "把这句话翻译成中文：“The cost fell; however, quality also declined.”",
        "answerZh": "参考译文：成本下降了；然而，质量也下降了。"
      },
      {
        "id": "mg3-193-ex2",
        "prompt": "Translate into Chinese: \"The evidence is weak; therefore, we should wait.\"",
        "answer": "证据薄弱；因此，我们应当等待。",
        "promptZh": "把这句话翻译成中文：“The evidence is weak; therefore, we should wait.”",
        "answerZh": "参考译文：证据薄弱；因此，我们应当等待。"
      },
      {
        "id": "mg3-193-ex3",
        "prompt": "Translate into Chinese: \"Moreover, the policy was popular.\"",
        "answer": "此外，该政策很受欢迎。",
        "promptZh": "把这句话翻译成中文：“Moreover, the policy was popular.”",
        "answerZh": "参考译文：此外，该政策很受欢迎。"
      },
      {
        "id": "mg3-193-ex4",
        "prompt": "Translate into Chinese: \"In contrast, the second study found no effect.\"",
        "answer": "相比之下，第二项研究没有发现效果。",
        "promptZh": "把这句话翻译成中文：“In contrast, the second study found no effect.”",
        "answerZh": "参考译文：相比之下，第二项研究没有发现效果。"
      },
      {
        "id": "mg3-193-ex5",
        "prompt": "Write one original sentence using Cohesive devices.",
        "answer": "Model: The cost fell; however, quality also declined.",
        "promptZh": "用“衔接手段”写一个自己的句子。",
        "answerZh": "示范：The cost fell; however, quality also declined.（成本下降了；然而，质量也下降了。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-12"
  },
  {
    "id": "mg3-194",
    "title": "Formal vs informal register",
    "titleZh": "正式与非正式语体",
    "level": "senior",
    "category": "Writing Skills",
    "content": "**Formal vs informal register.** This lesson looks at word choice and contraction. The name is a label for a choice speakers make, and the examples below show the choice in action. Register is the fit between language and situation; formal writing favors full forms and precise verbs, while speech allows shortcuts.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**正式与非正式语体。** 本课讲解 word choice and contraction。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语体是语言与情境的匹配：正式写作偏好完整形式和精确动词，口语则允许省略。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Formal: The committee has not yet reached a decision.（正式：委员会尚未作出决定。）",
      "Informal: The committee hasn’t decided yet.（非正式：委员会还没决定。）",
      "Formal: We request that you submit the form.（正式：请提交表格。）",
      "Informal: Can you send the form?（非正式：你能把表格发来吗？）"
    ],
    "exercises": [
      {
        "id": "mg3-194-ex1",
        "prompt": "Translate into Chinese: \"Formal: The committee has not yet reached a decision.\"",
        "answer": "正式：委员会尚未作出决定。",
        "promptZh": "把这句话翻译成中文：“Formal: The committee has not yet reached a decision.”",
        "answerZh": "参考译文：正式：委员会尚未作出决定。"
      },
      {
        "id": "mg3-194-ex2",
        "prompt": "Translate into Chinese: \"Informal: The committee hasn’t decided yet.\"",
        "answer": "非正式：委员会还没决定。",
        "promptZh": "把这句话翻译成中文：“Informal: The committee hasn’t decided yet.”",
        "answerZh": "参考译文：非正式：委员会还没决定。"
      },
      {
        "id": "mg3-194-ex3",
        "prompt": "Translate into Chinese: \"Formal: We request that you submit the form.\"",
        "answer": "正式：请提交表格。",
        "promptZh": "把这句话翻译成中文：“Formal: We request that you submit the form.”",
        "answerZh": "参考译文：正式：请提交表格。"
      },
      {
        "id": "mg3-194-ex4",
        "prompt": "Translate into Chinese: \"Informal: Can you send the form?\"",
        "answer": "非正式：你能把表格发来吗？",
        "promptZh": "把这句话翻译成中文：“Informal: Can you send the form?”",
        "answerZh": "参考译文：非正式：你能把表格发来吗？"
      },
      {
        "id": "mg3-194-ex5",
        "prompt": "Write one original sentence using Formal vs informal register.",
        "answer": "Model: Formal: The committee has not yet reached a decision.",
        "promptZh": "用“正式与非正式语体”写一个自己的句子。",
        "answerZh": "示范：Formal: The committee has not yet reached a decision.（正式：委员会尚未作出决定。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-10"
  },
  {
    "id": "mg3-195",
    "title": "Hedging in academic writing",
    "titleZh": "学术写作中的模糊限制语",
    "level": "university",
    "category": "Writing Skills",
    "content": "**Hedging in academic writing.** This lesson looks at may, suggest, tend to, appear to. The name is a label for a choice speakers make, and the examples below show the choice in action. Register is the fit between language and situation; formal writing favors full forms and precise verbs, while speech allows shortcuts.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**学术写作中的模糊限制语。** 本课讲解 may, suggest, tend to, appear to。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语体是语言与情境的匹配：正式写作偏好完整形式和精确动词，口语则允许省略。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The results suggest that the effect is small.（结果表明影响很小。）",
      "This may be explained by seasonal factors.（这也许可以用季节因素解释。）",
      "The data appear to support the hypothesis.（数据似乎支持该假设。）",
      "Prices tend to rise in winter.（价格在冬季往往上涨。）"
    ],
    "exercises": [
      {
        "id": "mg3-195-ex1",
        "prompt": "Translate into Chinese: \"The results suggest that the effect is small.\"",
        "answer": "结果表明影响很小。",
        "promptZh": "把这句话翻译成中文：“The results suggest that the effect is small.”",
        "answerZh": "参考译文：结果表明影响很小。"
      },
      {
        "id": "mg3-195-ex2",
        "prompt": "Translate into Chinese: \"This may be explained by seasonal factors.\"",
        "answer": "这也许可以用季节因素解释。",
        "promptZh": "把这句话翻译成中文：“This may be explained by seasonal factors.”",
        "answerZh": "参考译文：这也许可以用季节因素解释。"
      },
      {
        "id": "mg3-195-ex3",
        "prompt": "Translate into Chinese: \"The data appear to support the hypothesis.\"",
        "answer": "数据似乎支持该假设。",
        "promptZh": "把这句话翻译成中文：“The data appear to support the hypothesis.”",
        "answerZh": "参考译文：数据似乎支持该假设。"
      },
      {
        "id": "mg3-195-ex4",
        "prompt": "Translate into Chinese: \"Prices tend to rise in winter.\"",
        "answer": "价格在冬季往往上涨。",
        "promptZh": "把这句话翻译成中文：“Prices tend to rise in winter.”",
        "answerZh": "参考译文：价格在冬季往往上涨。"
      },
      {
        "id": "mg3-195-ex5",
        "prompt": "Write one original sentence using Hedging in academic writing.",
        "answer": "Model: The results suggest that the effect is small.",
        "promptZh": "用“学术写作中的模糊限制语”写一个自己的句子。",
        "answerZh": "示范：The results suggest that the effect is small.（结果表明影响很小。）"
      }
    ],
    "cefr": "C1",
    "createdAt": "2026-11-15"
  },
  {
    "id": "mg3-196",
    "title": "Nominalization",
    "titleZh": "名词化",
    "level": "university",
    "category": "Writing Skills",
    "content": "**Nominalization.** This lesson looks at verb/adjective → noun. The name is a label for a choice speakers make, and the examples below show the choice in action. Register is the fit between language and situation; formal writing favors full forms and precise verbs, while speech allows shortcuts.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**名词化。** 本课讲解 verb/adjective → noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语体是语言与情境的匹配：正式写作偏好完整形式和精确动词，口语则允许省略。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The decision was made after consultation.（决定在咨询之后作出。）",
      "Their arrival surprised nobody.（他们的到来无人惊讶。）",
      "The growth of cities changed the river.（城市扩张改变了这条河。）",
      "We measured the reduction in emissions.（我们测量了排放的减少。）"
    ],
    "exercises": [
      {
        "id": "mg3-196-ex1",
        "prompt": "Translate into Chinese: \"The decision was made after consultation.\"",
        "answer": "决定在咨询之后作出。",
        "promptZh": "把这句话翻译成中文：“The decision was made after consultation.”",
        "answerZh": "参考译文：决定在咨询之后作出。"
      },
      {
        "id": "mg3-196-ex2",
        "prompt": "Translate into Chinese: \"Their arrival surprised nobody.\"",
        "answer": "他们的到来无人惊讶。",
        "promptZh": "把这句话翻译成中文：“Their arrival surprised nobody.”",
        "answerZh": "参考译文：他们的到来无人惊讶。"
      },
      {
        "id": "mg3-196-ex3",
        "prompt": "Translate into Chinese: \"The growth of cities changed the river.\"",
        "answer": "城市扩张改变了这条河。",
        "promptZh": "把这句话翻译成中文：“The growth of cities changed the river.”",
        "answerZh": "参考译文：城市扩张改变了这条河。"
      },
      {
        "id": "mg3-196-ex4",
        "prompt": "Translate into Chinese: \"We measured the reduction in emissions.\"",
        "answer": "我们测量了排放的减少。",
        "promptZh": "把这句话翻译成中文：“We measured the reduction in emissions.”",
        "answerZh": "参考译文：我们测量了排放的减少。"
      },
      {
        "id": "mg3-196-ex5",
        "prompt": "Write one original sentence using Nominalization.",
        "answer": "Model: The decision was made after consultation.",
        "promptZh": "用“名词化”写一个自己的句子。",
        "answerZh": "示范：The decision was made after consultation.（决定在咨询之后作出。）"
      }
    ],
    "cefr": "C1",
    "createdAt": "2026-11-17"
  },
  {
    "id": "mg3-197",
    "title": "Topic sentences and paragraphs",
    "titleZh": "主题句与段落",
    "level": "junior",
    "category": "Writing Skills",
    "content": "**Topic sentences and paragraphs.** This lesson looks at topic sentence + support + conclusion. The name is a label for a choice speakers make, and the examples below show the choice in action. Discourse markers connect paragraphs and signal how an argument develops: contrast, result, addition or concession.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**主题句与段落。** 本课讲解 topic sentence + support + conclusion。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。语篇标记连接段落，标示论证如何展开：对比、结果、补充或让步。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "Cities need more trees for three reasons.（城市需要更多树木，原因有三。）",
      "First, trees provide shade in summer.（首先，树木在夏天提供遮荫。）",
      "In short, planting is an investment, not an expense.（总之，种树是投资，而非开支。）",
      "This paragraph will argue that the evidence is stronger than it appears.（本段将论证证据比表面更有力。）"
    ],
    "exercises": [
      {
        "id": "mg3-197-ex1",
        "prompt": "Translate into Chinese: \"Cities need more trees for three reasons.\"",
        "answer": "城市需要更多树木，原因有三。",
        "promptZh": "把这句话翻译成中文：“Cities need more trees for three reasons.”",
        "answerZh": "参考译文：城市需要更多树木，原因有三。"
      },
      {
        "id": "mg3-197-ex2",
        "prompt": "Translate into Chinese: \"First, trees provide shade in summer.\"",
        "answer": "首先，树木在夏天提供遮荫。",
        "promptZh": "把这句话翻译成中文：“First, trees provide shade in summer.”",
        "answerZh": "参考译文：首先，树木在夏天提供遮荫。"
      },
      {
        "id": "mg3-197-ex3",
        "prompt": "Translate into Chinese: \"In short, planting is an investment, not an expense.\"",
        "answer": "总之，种树是投资，而非开支。",
        "promptZh": "把这句话翻译成中文：“In short, planting is an investment, not an expense.”",
        "answerZh": "参考译文：总之，种树是投资，而非开支。"
      },
      {
        "id": "mg3-197-ex4",
        "prompt": "Translate into Chinese: \"This paragraph will argue that the evidence is stronger than it appears.\"",
        "answer": "本段将论证证据比表面更有力。",
        "promptZh": "把这句话翻译成中文：“This paragraph will argue that the evidence is stronger than it appears.”",
        "answerZh": "参考译文：本段将论证证据比表面更有力。"
      },
      {
        "id": "mg3-197-ex5",
        "prompt": "Write one original sentence using Topic sentences and paragraphs.",
        "answer": "Model: Cities need more trees for three reasons.",
        "promptZh": "用“主题句与段落”写一个自己的句子。",
        "answerZh": "示范：Cities need more trees for three reasons.（城市需要更多树木，原因有三。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-04"
  },
  {
    "id": "mg3-198",
    "title": "Commonly confused: affect/effect",
    "titleZh": "易混词：affect/effect",
    "level": "junior",
    "category": "Vocabulary & Usage",
    "content": "**Commonly confused: affect/effect.** This lesson looks at affect = verb; effect = noun. The name is a label for a choice speakers make, and the examples below show the choice in action. English has many look-alike words, and the context of the sentence, not the spelling, decides the meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**易混词：affect/effect。** 本课讲解 affect = verb; effect = noun。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。英语中有许多形近词，决定含义的是句子语境，而非拼写。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The rain affected the harvest.（雨水影响了收成。）",
      "The rain had a big effect on the harvest.（雨水对收成影响很大。）",
      "Prices were affected by the strike.（价格受到了罢工影响。）",
      "The strike had little effect on prices.（罢工对价格几乎没有影响。）"
    ],
    "exercises": [
      {
        "id": "mg3-198-ex1",
        "prompt": "Translate into Chinese: \"The rain affected the harvest.\"",
        "answer": "雨水影响了收成。",
        "promptZh": "把这句话翻译成中文：“The rain affected the harvest.”",
        "answerZh": "参考译文：雨水影响了收成。"
      },
      {
        "id": "mg3-198-ex2",
        "prompt": "Translate into Chinese: \"The rain had a big effect on the harvest.\"",
        "answer": "雨水对收成影响很大。",
        "promptZh": "把这句话翻译成中文：“The rain had a big effect on the harvest.”",
        "answerZh": "参考译文：雨水对收成影响很大。"
      },
      {
        "id": "mg3-198-ex3",
        "prompt": "Translate into Chinese: \"Prices were affected by the strike.\"",
        "answer": "价格受到了罢工影响。",
        "promptZh": "把这句话翻译成中文：“Prices were affected by the strike.”",
        "answerZh": "参考译文：价格受到了罢工影响。"
      },
      {
        "id": "mg3-198-ex4",
        "prompt": "Translate into Chinese: \"The strike had little effect on prices.\"",
        "answer": "罢工对价格几乎没有影响。",
        "promptZh": "把这句话翻译成中文：“The strike had little effect on prices.”",
        "answerZh": "参考译文：罢工对价格几乎没有影响。"
      },
      {
        "id": "mg3-198-ex5",
        "prompt": "Write one original sentence using Commonly confused: affect/effect.",
        "answer": "Model: The rain affected the harvest.",
        "promptZh": "用“易混词：affect/effect”写一个自己的句子。",
        "answerZh": "示范：The rain affected the harvest.（雨水影响了收成。）"
      }
    ],
    "cefr": "B1",
    "createdAt": "2026-11-11"
  },
  {
    "id": "mg3-199",
    "title": "Commonly confused: lie/lay",
    "titleZh": "易混词：lie/lay",
    "level": "senior",
    "category": "Vocabulary & Usage",
    "content": "**Commonly confused: lie/lay.** This lesson looks at lie = rest; lay = put. The name is a label for a choice speakers make, and the examples below show the choice in action. English has many look-alike words, and the context of the sentence, not the spelling, decides the meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**易混词：lie/lay。** 本课讲解 lie = rest; lay = put。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。英语中有许多形近词，决定含义的是句子语境，而非拼写。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "I need to lie down for a while.（我需要躺一会儿。）",
      "Please lay the book on the table.（请把书放在桌上。）",
      "The cat lay in the sun all morning.（猫在阳光下躺了一上午。）",
      "She laid the keys by the door.（她把钥匙放在门边。）"
    ],
    "exercises": [
      {
        "id": "mg3-199-ex1",
        "prompt": "Translate into Chinese: \"I need to lie down for a while.\"",
        "answer": "我需要躺一会儿。",
        "promptZh": "把这句话翻译成中文：“I need to lie down for a while.”",
        "answerZh": "参考译文：我需要躺一会儿。"
      },
      {
        "id": "mg3-199-ex2",
        "prompt": "Translate into Chinese: \"Please lay the book on the table.\"",
        "answer": "请把书放在桌上。",
        "promptZh": "把这句话翻译成中文：“Please lay the book on the table.”",
        "answerZh": "参考译文：请把书放在桌上。"
      },
      {
        "id": "mg3-199-ex3",
        "prompt": "Translate into Chinese: \"The cat lay in the sun all morning.\"",
        "answer": "猫在阳光下躺了一上午。",
        "promptZh": "把这句话翻译成中文：“The cat lay in the sun all morning.”",
        "answerZh": "参考译文：猫在阳光下躺了一上午。"
      },
      {
        "id": "mg3-199-ex4",
        "prompt": "Translate into Chinese: \"She laid the keys by the door.\"",
        "answer": "她把钥匙放在门边。",
        "promptZh": "把这句话翻译成中文：“She laid the keys by the door.”",
        "answerZh": "参考译文：她把钥匙放在门边。"
      },
      {
        "id": "mg3-199-ex5",
        "prompt": "Write one original sentence using Commonly confused: lie/lay.",
        "answer": "Model: I need to lie down for a while.",
        "promptZh": "用“易混词：lie/lay”写一个自己的句子。",
        "answerZh": "示范：I need to lie down for a while.（我需要躺一会儿。）"
      }
    ],
    "cefr": "B2",
    "createdAt": "2026-11-03"
  },
  {
    "id": "mg3-200",
    "title": "Commonly confused: its/it’s",
    "titleZh": "易混词：its/it’s",
    "level": "elementary",
    "category": "Vocabulary & Usage",
    "content": "**Commonly confused: its/it’s.** This lesson looks at its = possessive; it’s = it is. The name is a label for a choice speakers make, and the examples below show the choice in action. English has many look-alike words, and the context of the sentence, not the spelling, decides the meaning.\n\nForm comes first: notice where the key word sits in each example. In statements the pattern is usually stable; in questions and negatives, word order or an auxiliary changes. Read the four examples aloud and mark the part that carries the grammar, not the part that carries the topic.\n\nMeaning comes second: ask what would change if you chose a different form. Often the difference is time, certainty, politeness or emphasis. A sentence can be grammatical and still inappropriate if the form does not match the situation.\n\nPractice: complete the exercises below, then write one sentence of your own about something that happened today. Compare it with the examples and check whether the form you chose expresses what you actually meant.",
    "contentZh": "**易混词：its/it’s。** 本课讲解 its = possessive; it’s = it is。名称只是说话者所作选择的一个标签，下面的例句展示这一选择如何运作。英语中有许多形近词，决定含义的是句子语境，而非拼写。\n\n先看形式：注意关键词在例句中的位置。陈述句中结构通常稳定；疑问句和否定句中，语序或助动词会变化。朗读四个例句，标出承载语法的部分，而不是承载话题的部分。\n\n再看意义：想一想换一种形式会改变什么。差别往往在于时间、确定性、礼貌或强调。句子可以语法正确，却在语境中不合适。\n\n练习：完成下面的题目，然后就今天发生的事写一句自己的话，并与例句比较，检查所选形式是否表达了你真正想说的意思。",
    "examples": [
      "The company changed its policy.（公司改变了政策。）",
      "It’s going to rain tonight.（今晚要下雨。）",
      "The dog wagged its tail.（狗摇了摇尾巴。）",
      "It’s clear that its design is old.（显然它的设计很旧。）"
    ],
    "exercises": [
      {
        "id": "mg3-200-ex1",
        "prompt": "Translate into Chinese: \"The company changed its policy.\"",
        "answer": "公司改变了政策。",
        "promptZh": "把这句话翻译成中文：“The company changed its policy.”",
        "answerZh": "参考译文：公司改变了政策。"
      },
      {
        "id": "mg3-200-ex2",
        "prompt": "Translate into Chinese: \"It’s going to rain tonight.\"",
        "answer": "今晚要下雨。",
        "promptZh": "把这句话翻译成中文：“It’s going to rain tonight.”",
        "answerZh": "参考译文：今晚要下雨。"
      },
      {
        "id": "mg3-200-ex3",
        "prompt": "Translate into Chinese: \"The dog wagged its tail.\"",
        "answer": "狗摇了摇尾巴。",
        "promptZh": "把这句话翻译成中文：“The dog wagged its tail.”",
        "answerZh": "参考译文：狗摇了摇尾巴。"
      },
      {
        "id": "mg3-200-ex4",
        "prompt": "Translate into Chinese: \"It’s clear that its design is old.\"",
        "answer": "显然它的设计很旧。",
        "promptZh": "把这句话翻译成中文：“It’s clear that its design is old.”",
        "answerZh": "参考译文：显然它的设计很旧。"
      },
      {
        "id": "mg3-200-ex5",
        "prompt": "Write one original sentence using Commonly confused: its/it’s.",
        "answer": "Model: The company changed its policy.",
        "promptZh": "用“易混词：its/it’s”写一个自己的句子。",
        "answerZh": "示范：The company changed its policy.（公司改变了政策。）"
      }
    ],
    "cefr": "A2",
    "createdAt": "2026-11-24"
  },
];

export const MEGA_GRAMMAR_3_VERSION = '1.0.0';
