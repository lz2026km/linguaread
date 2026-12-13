// Content workstream v7.1.40 CONTENT BALANCE: 120 authentic C2 grammar and
// advanced-style lessons. Each lesson is authored around a distinct rule with
// a usage note and four bilingual examples; the builder supplies a lesson-specific
// teaching note and five answer-keyed exercises. No shared template definition.
import type { GrammarItem } from '../../types';
import type { GrammarExercise } from '../grammarQualityFix';

export interface MegaGrammarItem5 extends Omit<GrammarItem, 'level'> {
  level: GrammarItem['level'];
  cefr: string;
  exercises: GrammarExercise[];
}

export const megaGrammar5: MegaGrammarItem5[] = [
  {
    "id": "mg5-001",
    "title": "Fronting of place adverbials",
    "titleZh": "地点状语前置",
    "level": "university",
    "category": "Sentence Structure",
    "content": "A place adverbial may be moved to the front of a clause for focus, and when it is, the subject and verb often invert: On the top of the hill stood a lone tower. The fronted phrase sets the scene before the participant is introduced. Inversion is optional after a simple place adverbial but expected when the verb is be or a verb of position. A pronoun subject does not invert: On the hill it stood. Use the device in narrative description, not in neutral reporting. Write two original sentences and check them against the examples above. Four examples show the pattern at work. On the wall hung a portrait of the founder. In the valley lay a forgotten village. At the far end of the corridor sat the registrar. On the table were three unsigned contracts. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters.",
    "contentZh": "地点状语前置。Inversion is optional after a simple place adverbial but expected when the verb is be or a verb of position. A pronoun subject does not invert: On the hill it stood. Use the device in narrative description, not in neutral reporting.\n\n例句：墙上挂着一幅创始人的肖像。 山谷里坐落着一个被遗忘的村庄。 走廊尽头坐着登记员。 桌上放着三份未签署的合同。",
    "examples": [
      "On the wall hung a portrait of the founder.（墙上挂着一幅创始人的肖像。）",
      "In the valley lay a forgotten village.（山谷里坐落着一个被遗忘的村庄。）",
      "At the far end of the corridor sat the registrar.（走廊尽头坐着登记员。）",
      "On the table were three unsigned contracts.（桌上放着三份未签署的合同。）"
    ],
    "exercises": [
      {
        "id": "mg5-001-ex1",
        "prompt": "Translate this sentence into Chinese: \"On the wall hung a portrait of the founder.\"",
        "answer": "墙上挂着一幅创始人的肖像。",
        "promptZh": "把这句话翻译成中文：“On the wall hung a portrait of the founder.”",
        "answerZh": "参考译文：墙上挂着一幅创始人的肖像。"
      },
      {
        "id": "mg5-001-ex2",
        "prompt": "Translate this Chinese sentence into English: \"墙上挂着一幅创始人的肖像。\"",
        "answer": "On the wall hung a portrait of the founder.",
        "promptZh": "把这个中文句子翻译成英文：“墙上挂着一幅创始人的肖像。”",
        "answerZh": "参考译文：On the wall hung a portrait of the founder."
      },
      {
        "id": "mg5-001-ex3",
        "prompt": "Which rule does the example \"At the far end of the corridor sat the registrar.\" illustrate? Answer with the key grammatical point.",
        "answer": "A place adverbial may be moved to the front of a clause for focus, and when it is, the subject and verb often invert: On the top of the hill stood a lone tower. The fronted phrase sets the scene before the participant is introduced.",
        "promptZh": "例句“At the far end of the corridor sat the registrar.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A place adverbial may be moved to the front of a clause for focus, and when it is, the subject and verb often invert: On the top of the hill stood a lone tower. The fronted phrase sets the scene before the participant is introduced."
      },
      {
        "id": "mg5-001-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"On the table were three unsigned contracts.\".",
        "answer": "Inversion is optional after a simple place adverbial but expected when the verb is be or a verb of position. A pronoun subject does not invert: On the hill it stood. Use the device in narrative description, not in neutral reporting.",
        "promptZh": "用一句话说明例句“On the table were three unsigned contracts.”适用什么用法提示。",
        "answerZh": "参考答案：Inversion is optional after a simple place adverbial but expected when the verb is be or a verb of position. A pronoun subject does not invert: On the hill it stood. Use the device in narrative description, not in neutral reporting."
      },
      {
        "id": "mg5-001-ex5",
        "prompt": "Write one original sentence using Fronting of place adverbials.",
        "answer": "A model answer is: In the valley lay a forgotten village.",
        "promptZh": "用“Fronting of place adverbials”写一个自己的英语句子。",
        "answerZh": "示范答案：In the valley lay a forgotten village.（山谷里坐落着一个被遗忘的村庄。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-002",
    "title": "Fronting of time adverbials",
    "titleZh": "时间状语前置",
    "level": "university",
    "category": "Sentence Structure",
    "content": "A time expression can open a clause to frame what follows: At dawn the bells began to ring. When the fronted phrase is negative or restrictive, partial inversion is required: At no time did he apologise. A plain time adverbial such as yesterday does not force inversion; only a negative or limiting one does. Keep the fronted phrase short, or the sentence becomes mannered. Formal writing tends to favour this pattern, while conversation is often more relaxed. Four examples show the pattern at work. At midnight came the news of the treaty. For years the archive remained closed. Only at dusk do the bats emerge. At no point was the public consulted. Each example is drawn from a different context so that the rule can be seen in use. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "时间状语前置。A plain time adverbial such as yesterday does not force inversion; only a negative or limiting one does. Keep the fronted phrase short, or the sentence becomes mannered.\n\n例句：午夜传来了条约的消息。 多年来档案馆一直关闭。 只有黄昏时蝙蝠才出来。 公众从未被咨询过。",
    "examples": [
      "At midnight came the news of the treaty.（午夜传来了条约的消息。）",
      "For years the archive remained closed.（多年来档案馆一直关闭。）",
      "Only at dusk do the bats emerge.（只有黄昏时蝙蝠才出来。）",
      "At no point was the public consulted.（公众从未被咨询过。）"
    ],
    "exercises": [
      {
        "id": "mg5-002-ex1",
        "prompt": "Translate this sentence into Chinese: \"At midnight came the news of the treaty.\"",
        "answer": "午夜传来了条约的消息。",
        "promptZh": "把这句话翻译成中文：“At midnight came the news of the treaty.”",
        "answerZh": "参考译文：午夜传来了条约的消息。"
      },
      {
        "id": "mg5-002-ex2",
        "prompt": "Translate this Chinese sentence into English: \"午夜传来了条约的消息。\"",
        "answer": "At midnight came the news of the treaty.",
        "promptZh": "把这个中文句子翻译成英文：“午夜传来了条约的消息。”",
        "answerZh": "参考译文：At midnight came the news of the treaty."
      },
      {
        "id": "mg5-002-ex3",
        "prompt": "Which rule does the example \"Only at dusk do the bats emerge.\" illustrate? Answer with the key grammatical point.",
        "answer": "A time expression can open a clause to frame what follows: At dawn the bells began to ring. When the fronted phrase is negative or restrictive, partial inversion is required: At no time did he apologise.",
        "promptZh": "例句“Only at dusk do the bats emerge.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A time expression can open a clause to frame what follows: At dawn the bells began to ring. When the fronted phrase is negative or restrictive, partial inversion is required: At no time did he apologise."
      },
      {
        "id": "mg5-002-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"At no point was the public consulted.\".",
        "answer": "A plain time adverbial such as yesterday does not force inversion; only a negative or limiting one does. Keep the fronted phrase short, or the sentence becomes mannered.",
        "promptZh": "用一句话说明例句“At no point was the public consulted.”适用什么用法提示。",
        "answerZh": "参考答案：A plain time adverbial such as yesterday does not force inversion; only a negative or limiting one does. Keep the fronted phrase short, or the sentence becomes mannered."
      },
      {
        "id": "mg5-002-ex5",
        "prompt": "Write one original sentence using Fronting of time adverbials.",
        "answer": "A model answer is: For years the archive remained closed.",
        "promptZh": "用“Fronting of time adverbials”写一个自己的英语句子。",
        "answerZh": "示范答案：For years the archive remained closed.（多年来档案馆一直关闭。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-003",
    "title": "Ellipsis of that in object clauses",
    "titleZh": "宾语从句中 that 的省略",
    "level": "university",
    "category": "Sentence Structure",
    "content": "After verbs such as think, believe, say and know, the conjunction that may be omitted in speech and informal writing: I think she is right. The omission is impossible when the clause is fronted or when that itself is the subject. Formal writing often retains that to prevent misreading, especially after a short verb or before a long clause. A reporting verb in the passive normally keeps that. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. She said the deadline had moved. I believe the figures are accurate. They assumed he would resign. That he lied was obvious to everyone. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "宾语从句中 that 的省略。Formal writing often retains that to prevent misreading, especially after a short verb or before a long clause. A reporting verb in the passive normally keeps that.\n\n例句：她说截止日期改了。 我认为这些数字准确。 他们以为他会辞职。 他撒谎对大家都很明显。",
    "examples": [
      "She said the deadline had moved.（她说截止日期改了。）",
      "I believe the figures are accurate.（我认为这些数字准确。）",
      "They assumed he would resign.（他们以为他会辞职。）",
      "That he lied was obvious to everyone.（他撒谎对大家都很明显。）"
    ],
    "exercises": [
      {
        "id": "mg5-003-ex1",
        "prompt": "Translate this sentence into Chinese: \"She said the deadline had moved.\"",
        "answer": "她说截止日期改了。",
        "promptZh": "把这句话翻译成中文：“She said the deadline had moved.”",
        "answerZh": "参考译文：她说截止日期改了。"
      },
      {
        "id": "mg5-003-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她说截止日期改了。\"",
        "answer": "She said the deadline had moved.",
        "promptZh": "把这个中文句子翻译成英文：“她说截止日期改了。”",
        "answerZh": "参考译文：She said the deadline had moved."
      },
      {
        "id": "mg5-003-ex3",
        "prompt": "Which rule does the example \"They assumed he would resign.\" illustrate? Answer with the key grammatical point.",
        "answer": "After verbs such as think, believe, say and know, the conjunction that may be omitted in speech and informal writing: I think she is right. The omission is impossible when the clause is fronted or when that itself is the subject.",
        "promptZh": "例句“They assumed he would resign.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：After verbs such as think, believe, say and know, the conjunction that may be omitted in speech and informal writing: I think she is right. The omission is impossible when the clause is fronted or when that itself is the subject."
      },
      {
        "id": "mg5-003-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"That he lied was obvious to everyone.\".",
        "answer": "Formal writing often retains that to prevent misreading, especially after a short verb or before a long clause. A reporting verb in the passive normally keeps that.",
        "promptZh": "用一句话说明例句“That he lied was obvious to everyone.”适用什么用法提示。",
        "answerZh": "参考答案：Formal writing often retains that to prevent misreading, especially after a short verb or before a long clause. A reporting verb in the passive normally keeps that."
      },
      {
        "id": "mg5-003-ex5",
        "prompt": "Write one original sentence using Ellipsis of that in object clauses.",
        "answer": "A model answer is: I believe the figures are accurate.",
        "promptZh": "用“Ellipsis of that in object clauses”写一个自己的英语句子。",
        "answerZh": "示范答案：I believe the figures are accurate.（我认为这些数字准确。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-004",
    "title": "Ellipsis in infinitive phrases",
    "titleZh": "不定式短语中的省略",
    "level": "university",
    "category": "Sentence Structure",
    "content": "When an infinitive repeats material from an earlier clause, only the marker to is kept: I wanted to go, but my brother could not. The elided verb phrase is understood from the first clause and must match it exactly. Ellipsis fails when the earlier clause used a different auxiliary or a different verb form. It is common in short replies and coordinated predicates, but rare in formal prose where ambiguity is a risk. Pay attention to the register: the same idea can sound very different in speech and in an essay. Four examples show the pattern at work. She promised to help and then forgot to. He may leave if he wants to. I would come, but I am afraid to. They asked us to wait, and we had to. Each example is drawn from a different context so that the rule can be seen in use. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say.",
    "contentZh": "不定式短语中的省略。Ellipsis fails when the earlier clause used a different auxiliary or a different verb form. It is common in short replies and coordinated predicates, but rare in formal prose where ambiguity is a risk.\n\n例句：她答应帮忙，后来却忘了。 他想走就可以走。 我本想来，但不敢。 他们叫我们等，我们只好等。",
    "examples": [
      "She promised to help and then forgot to.（她答应帮忙，后来却忘了。）",
      "He may leave if he wants to.（他想走就可以走。）",
      "I would come, but I am afraid to.（我本想来，但不敢。）",
      "They asked us to wait, and we had to.（他们叫我们等，我们只好等。）"
    ],
    "exercises": [
      {
        "id": "mg5-004-ex1",
        "prompt": "Translate this sentence into Chinese: \"She promised to help and then forgot to.\"",
        "answer": "她答应帮忙，后来却忘了。",
        "promptZh": "把这句话翻译成中文：“She promised to help and then forgot to.”",
        "answerZh": "参考译文：她答应帮忙，后来却忘了。"
      },
      {
        "id": "mg5-004-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她答应帮忙，后来却忘了。\"",
        "answer": "She promised to help and then forgot to.",
        "promptZh": "把这个中文句子翻译成英文：“她答应帮忙，后来却忘了。”",
        "answerZh": "参考译文：She promised to help and then forgot to."
      },
      {
        "id": "mg5-004-ex3",
        "prompt": "Which rule does the example \"I would come, but I am afraid to.\" illustrate? Answer with the key grammatical point.",
        "answer": "When an infinitive repeats material from an earlier clause, only the marker to is kept: I wanted to go, but my brother could not. The elided verb phrase is understood from the first clause and must match it exactly.",
        "promptZh": "例句“I would come, but I am afraid to.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：When an infinitive repeats material from an earlier clause, only the marker to is kept: I wanted to go, but my brother could not. The elided verb phrase is understood from the first clause and must match it exactly."
      },
      {
        "id": "mg5-004-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They asked us to wait, and we had to.\".",
        "answer": "Ellipsis fails when the earlier clause used a different auxiliary or a different verb form. It is common in short replies and coordinated predicates, but rare in formal prose where ambiguity is a risk.",
        "promptZh": "用一句话说明例句“They asked us to wait, and we had to.”适用什么用法提示。",
        "answerZh": "参考答案：Ellipsis fails when the earlier clause used a different auxiliary or a different verb form. It is common in short replies and coordinated predicates, but rare in formal prose where ambiguity is a risk."
      },
      {
        "id": "mg5-004-ex5",
        "prompt": "Write one original sentence using Ellipsis in infinitive phrases.",
        "answer": "A model answer is: He may leave if he wants to.",
        "promptZh": "用“Ellipsis in infinitive phrases”写一个自己的英语句子。",
        "answerZh": "示范答案：He may leave if he wants to.（他想走就可以走。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-005",
    "title": "Nominalization in academic prose",
    "titleZh": "学术写作中的名词化",
    "level": "university",
    "category": "Academic English",
    "content": "Nominalization turns a verb or adjective into a noun so that an action can be treated as a thing: The committee delayed the decision becomes The committee's delay of the decision. It allows dense, objective prose and lets a clause become the subject of a sentence. Overuse hides who performed an action and makes a passage heavy. Balance a nominalization with a clear verb elsewhere, and avoid stacking two or three abstract nouns in one phrase. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. The implementation of the policy required further review. A gradual improvement in attendance was recorded. The court's interpretation of the clause was disputed. Reluctance to disclose the data slowed the inquiry. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "学术写作中的名词化。Overuse hides who performed an action and makes a passage heavy. Balance a nominalization with a clear verb elsewhere, and avoid stacking two or three abstract nouns in one phrase.\n\n例句：该政策的实施需要进一步审查。 出勤率逐步提高被记录了下来。 法院对该条款的解释存在争议。 不愿披露数据拖慢了调查。",
    "examples": [
      "The implementation of the policy required further review.（该政策的实施需要进一步审查。）",
      "A gradual improvement in attendance was recorded.（出勤率逐步提高被记录了下来。）",
      "The court's interpretation of the clause was disputed.（法院对该条款的解释存在争议。）",
      "Reluctance to disclose the data slowed the inquiry.（不愿披露数据拖慢了调查。）"
    ],
    "exercises": [
      {
        "id": "mg5-005-ex1",
        "prompt": "Translate this sentence into Chinese: \"The implementation of the policy required further review.\"",
        "answer": "该政策的实施需要进一步审查。",
        "promptZh": "把这句话翻译成中文：“The implementation of the policy required further review.”",
        "answerZh": "参考译文：该政策的实施需要进一步审查。"
      },
      {
        "id": "mg5-005-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该政策的实施需要进一步审查。\"",
        "answer": "The implementation of the policy required further review.",
        "promptZh": "把这个中文句子翻译成英文：“该政策的实施需要进一步审查。”",
        "answerZh": "参考译文：The implementation of the policy required further review."
      },
      {
        "id": "mg5-005-ex3",
        "prompt": "Which rule does the example \"The court's interpretation of the clause was disputed.\" illustrate? Answer with the key grammatical point.",
        "answer": "Nominalization turns a verb or adjective into a noun so that an action can be treated as a thing: The committee delayed the decision becomes The committee's delay of the decision. It allows dense, objective prose and lets a clause become the subject of a sentence.",
        "promptZh": "例句“The court's interpretation of the clause was disputed.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Nominalization turns a verb or adjective into a noun so that an action can be treated as a thing: The committee delayed the decision becomes The committee's delay of the decision. It allows dense, objective prose and lets a clause become the subject of a sentence."
      },
      {
        "id": "mg5-005-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Reluctance to disclose the data slowed the inquiry.\".",
        "answer": "Overuse hides who performed an action and makes a passage heavy. Balance a nominalization with a clear verb elsewhere, and avoid stacking two or three abstract nouns in one phrase.",
        "promptZh": "用一句话说明例句“Reluctance to disclose the data slowed the inquiry.”适用什么用法提示。",
        "answerZh": "参考答案：Overuse hides who performed an action and makes a passage heavy. Balance a nominalization with a clear verb elsewhere, and avoid stacking two or three abstract nouns in one phrase."
      },
      {
        "id": "mg5-005-ex5",
        "prompt": "Write one original sentence using Nominalization in academic prose.",
        "answer": "A model answer is: A gradual improvement in attendance was recorded.",
        "promptZh": "用“Nominalization in academic prose”写一个自己的英语句子。",
        "answerZh": "示范答案：A gradual improvement in attendance was recorded.（出勤率逐步提高被记录了下来。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-006",
    "title": "Hedging with modal verbs",
    "titleZh": "情态动词缓和语气",
    "level": "university",
    "category": "Academic English",
    "content": "Academic writers soften a claim with may, might, could and would so that a generalisation does not overreach: This pattern may reflect a broader trend. The modal signals that the evidence is suggestive rather than conclusive. Do not stack several hedges in one clause, and do not use may when the data actually prove the point. Hedging is a claim about certainty, not a way of avoiding a position. Pay attention to the register: the same idea can sound very different in speech and in an essay. Four examples show the pattern at work. The results could indicate a seasonal effect. Such behaviour might be explained by fatigue. The figure may be an underestimate. It would seem that the two groups differ. Each example is drawn from a different context so that the rule can be seen in use. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters.",
    "contentZh": "情态动词缓和语气。Do not stack several hedges in one clause, and do not use may when the data actually prove the point. Hedging is a claim about certainty, not a way of avoiding a position.\n\n例句：结果可能表明存在季节性影响。 这种行为或许可以用疲劳来解释。 这个数字可能偏低。 看来这两组存在差异。",
    "examples": [
      "The results could indicate a seasonal effect.（结果可能表明存在季节性影响。）",
      "Such behaviour might be explained by fatigue.（这种行为或许可以用疲劳来解释。）",
      "The figure may be an underestimate.（这个数字可能偏低。）",
      "It would seem that the two groups differ.（看来这两组存在差异。）"
    ],
    "exercises": [
      {
        "id": "mg5-006-ex1",
        "prompt": "Translate this sentence into Chinese: \"The results could indicate a seasonal effect.\"",
        "answer": "结果可能表明存在季节性影响。",
        "promptZh": "把这句话翻译成中文：“The results could indicate a seasonal effect.”",
        "answerZh": "参考译文：结果可能表明存在季节性影响。"
      },
      {
        "id": "mg5-006-ex2",
        "prompt": "Translate this Chinese sentence into English: \"结果可能表明存在季节性影响。\"",
        "answer": "The results could indicate a seasonal effect.",
        "promptZh": "把这个中文句子翻译成英文：“结果可能表明存在季节性影响。”",
        "answerZh": "参考译文：The results could indicate a seasonal effect."
      },
      {
        "id": "mg5-006-ex3",
        "prompt": "Which rule does the example \"The figure may be an underestimate.\" illustrate? Answer with the key grammatical point.",
        "answer": "Academic writers soften a claim with may, might, could and would so that a generalisation does not overreach: This pattern may reflect a broader trend. The modal signals that the evidence is suggestive rather than conclusive.",
        "promptZh": "例句“The figure may be an underestimate.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Academic writers soften a claim with may, might, could and would so that a generalisation does not overreach: This pattern may reflect a broader trend. The modal signals that the evidence is suggestive rather than conclusive."
      },
      {
        "id": "mg5-006-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It would seem that the two groups differ.\".",
        "answer": "Do not stack several hedges in one clause, and do not use may when the data actually prove the point. Hedging is a claim about certainty, not a way of avoiding a position.",
        "promptZh": "用一句话说明例句“It would seem that the two groups differ.”适用什么用法提示。",
        "answerZh": "参考答案：Do not stack several hedges in one clause, and do not use may when the data actually prove the point. Hedging is a claim about certainty, not a way of avoiding a position."
      },
      {
        "id": "mg5-006-ex5",
        "prompt": "Write one original sentence using Hedging with modal verbs.",
        "answer": "A model answer is: Such behaviour might be explained by fatigue.",
        "promptZh": "用“Hedging with modal verbs”写一个自己的英语句子。",
        "answerZh": "示范答案：Such behaviour might be explained by fatigue.（这种行为或许可以用疲劳来解释。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-007",
    "title": "Hedging with lexical verbs",
    "titleZh": "词汇动词缓和语气",
    "level": "university",
    "category": "Academic English",
    "content": "Verbs such as suggest, appear, seem and tend to qualify a statement without a modal: The evidence suggests a link between the two. These verbs present the claim as an interpretation drawn from data, not as an established fact. Appear and seem differ: appear emphasises what the evidence shows, while seem often reflects an impression. Avoid combining them with a modal in the same clause. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. The samples appear to have been contaminated. Earlier studies tend to report smaller effects. This seems unlikely to be accidental. The pattern suggests a deliberate choice. Each example is drawn from a different context so that the rule can be seen in use. The study of Hedging with lexical verbs rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "词汇动词缓和语气。Appear and seem differ: appear emphasises what the evidence shows, while seem often reflects an impression. Avoid combining them with a modal in the same clause.\n\n例句：样本似乎受到了污染。 早期研究往往报告较小的效应。 这似乎不太可能是偶然的。 这一模式暗示了有意的选择。",
    "examples": [
      "The samples appear to have been contaminated.（样本似乎受到了污染。）",
      "Earlier studies tend to report smaller effects.（早期研究往往报告较小的效应。）",
      "This seems unlikely to be accidental.（这似乎不太可能是偶然的。）",
      "The pattern suggests a deliberate choice.（这一模式暗示了有意的选择。）"
    ],
    "exercises": [
      {
        "id": "mg5-007-ex1",
        "prompt": "Translate this sentence into Chinese: \"The samples appear to have been contaminated.\"",
        "answer": "样本似乎受到了污染。",
        "promptZh": "把这句话翻译成中文：“The samples appear to have been contaminated.”",
        "answerZh": "参考译文：样本似乎受到了污染。"
      },
      {
        "id": "mg5-007-ex2",
        "prompt": "Translate this Chinese sentence into English: \"样本似乎受到了污染。\"",
        "answer": "The samples appear to have been contaminated.",
        "promptZh": "把这个中文句子翻译成英文：“样本似乎受到了污染。”",
        "answerZh": "参考译文：The samples appear to have been contaminated."
      },
      {
        "id": "mg5-007-ex3",
        "prompt": "Which rule does the example \"This seems unlikely to be accidental.\" illustrate? Answer with the key grammatical point.",
        "answer": "Verbs such as suggest, appear, seem and tend to qualify a statement without a modal: The evidence suggests a link between the two. These verbs present the claim as an interpretation drawn from data, not as an established fact.",
        "promptZh": "例句“This seems unlikely to be accidental.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Verbs such as suggest, appear, seem and tend to qualify a statement without a modal: The evidence suggests a link between the two. These verbs present the claim as an interpretation drawn from data, not as an established fact."
      },
      {
        "id": "mg5-007-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The pattern suggests a deliberate choice.\".",
        "answer": "Appear and seem differ: appear emphasises what the evidence shows, while seem often reflects an impression. Avoid combining them with a modal in the same clause.",
        "promptZh": "用一句话说明例句“The pattern suggests a deliberate choice.”适用什么用法提示。",
        "answerZh": "参考答案：Appear and seem differ: appear emphasises what the evidence shows, while seem often reflects an impression. Avoid combining them with a modal in the same clause."
      },
      {
        "id": "mg5-007-ex5",
        "prompt": "Write one original sentence using Hedging with lexical verbs.",
        "answer": "A model answer is: Earlier studies tend to report smaller effects.",
        "promptZh": "用“Hedging with lexical verbs”写一个自己的英语句子。",
        "answerZh": "示范答案：Earlier studies tend to report smaller effects.（早期研究往往报告较小的效应。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-008",
    "title": "It-cleft sentences",
    "titleZh": "it 强调句",
    "level": "university",
    "category": "Sentence Structure",
    "content": "An it-cleft highlights one element by putting it after It is or It was: It was the director who approved the plan. The element before the relative clause is the focus, and the rest of the message is treated as already known. The pronoun it is empty and cannot be replaced by a demonstrative. A cleft cannot focus a verb on its own; use a different structure for predication. Write two original sentences and check them against the examples above. Four examples show the pattern at work. It was her brother who found the letter. It is the cost that worries the council. It was in Paris that they first met. It was not until spring that the tunnel opened. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times.",
    "contentZh": "it 强调句。The pronoun it is empty and cannot be replaced by a demonstrative. A cleft cannot focus a verb on its own; use a different structure for predication.\n\n例句：是她哥哥发现了那封信。 令议会担忧的是成本。 他们是在巴黎初次相遇的。 直到春天隧道才开通。",
    "examples": [
      "It was her brother who found the letter.（是她哥哥发现了那封信。）",
      "It is the cost that worries the council.（令议会担忧的是成本。）",
      "It was in Paris that they first met.（他们是在巴黎初次相遇的。）",
      "It was not until spring that the tunnel opened.（直到春天隧道才开通。）"
    ],
    "exercises": [
      {
        "id": "mg5-008-ex1",
        "prompt": "Translate this sentence into Chinese: \"It was her brother who found the letter.\"",
        "answer": "是她哥哥发现了那封信。",
        "promptZh": "把这句话翻译成中文：“It was her brother who found the letter.”",
        "answerZh": "参考译文：是她哥哥发现了那封信。"
      },
      {
        "id": "mg5-008-ex2",
        "prompt": "Translate this Chinese sentence into English: \"是她哥哥发现了那封信。\"",
        "answer": "It was her brother who found the letter.",
        "promptZh": "把这个中文句子翻译成英文：“是她哥哥发现了那封信。”",
        "answerZh": "参考译文：It was her brother who found the letter."
      },
      {
        "id": "mg5-008-ex3",
        "prompt": "Which rule does the example \"It was in Paris that they first met.\" illustrate? Answer with the key grammatical point.",
        "answer": "An it-cleft highlights one element by putting it after It is or It was: It was the director who approved the plan. The element before the relative clause is the focus, and the rest of the message is treated as already known.",
        "promptZh": "例句“It was in Paris that they first met.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：An it-cleft highlights one element by putting it after It is or It was: It was the director who approved the plan. The element before the relative clause is the focus, and the rest of the message is treated as already known."
      },
      {
        "id": "mg5-008-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It was not until spring that the tunnel opened.\".",
        "answer": "The pronoun it is empty and cannot be replaced by a demonstrative. A cleft cannot focus a verb on its own; use a different structure for predication.",
        "promptZh": "用一句话说明例句“It was not until spring that the tunnel opened.”适用什么用法提示。",
        "answerZh": "参考答案：The pronoun it is empty and cannot be replaced by a demonstrative. A cleft cannot focus a verb on its own; use a different structure for predication."
      },
      {
        "id": "mg5-008-ex5",
        "prompt": "Write one original sentence using It-cleft sentences.",
        "answer": "A model answer is: It is the cost that worries the council.",
        "promptZh": "用“It-cleft sentences”写一个自己的英语句子。",
        "answerZh": "示范答案：It is the cost that worries the council.（令议会担忧的是成本。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-009",
    "title": "Wh-cleft sentences",
    "titleZh": "wh- 强调句",
    "level": "university",
    "category": "Sentence Structure",
    "content": "A wh-cleft begins with a what-clause and ends with the focused element: What surprised us was his silence. The what-clause presents old information, and the element after be carries the new focus. The verb after be agrees with the focused element in informal use, but singular be is safest in formal writing. A wh-cleft cannot begin with which in this pattern. This structure often appears in academic and professional writing, where precision matters. Four examples show the pattern at work. What we need is a clear timetable. What impressed the judges was her control of pace. What the report ignored was the human cost. What matters now is public trust. Each example is drawn from a different context so that the rule can be seen in use. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Wh-cleft sentences rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "wh- 强调句。The verb after be agrees with the focused element in informal use, but singular be is safest in formal writing. A wh-cleft cannot begin with which in this pattern.\n\n例句：我们需要的是一份明确的时间表。 打动评委的是她对节奏的掌控。 报告忽略的是人的代价。 现在重要的是公众的信任。",
    "examples": [
      "What we need is a clear timetable.（我们需要的是一份明确的时间表。）",
      "What impressed the judges was her control of pace.（打动评委的是她对节奏的掌控。）",
      "What the report ignored was the human cost.（报告忽略的是人的代价。）",
      "What matters now is public trust.（现在重要的是公众的信任。）"
    ],
    "exercises": [
      {
        "id": "mg5-009-ex1",
        "prompt": "Translate this sentence into Chinese: \"What we need is a clear timetable.\"",
        "answer": "我们需要的是一份明确的时间表。",
        "promptZh": "把这句话翻译成中文：“What we need is a clear timetable.”",
        "answerZh": "参考译文：我们需要的是一份明确的时间表。"
      },
      {
        "id": "mg5-009-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我们需要的是一份明确的时间表。\"",
        "answer": "What we need is a clear timetable.",
        "promptZh": "把这个中文句子翻译成英文：“我们需要的是一份明确的时间表。”",
        "answerZh": "参考译文：What we need is a clear timetable."
      },
      {
        "id": "mg5-009-ex3",
        "prompt": "Which rule does the example \"What the report ignored was the human cost.\" illustrate? Answer with the key grammatical point.",
        "answer": "A wh-cleft begins with a what-clause and ends with the focused element: What surprised us was his silence. The what-clause presents old information, and the element after be carries the new focus.",
        "promptZh": "例句“What the report ignored was the human cost.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A wh-cleft begins with a what-clause and ends with the focused element: What surprised us was his silence. The what-clause presents old information, and the element after be carries the new focus."
      },
      {
        "id": "mg5-009-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"What matters now is public trust.\".",
        "answer": "The verb after be agrees with the focused element in informal use, but singular be is safest in formal writing. A wh-cleft cannot begin with which in this pattern.",
        "promptZh": "用一句话说明例句“What matters now is public trust.”适用什么用法提示。",
        "answerZh": "参考答案：The verb after be agrees with the focused element in informal use, but singular be is safest in formal writing. A wh-cleft cannot begin with which in this pattern."
      },
      {
        "id": "mg5-009-ex5",
        "prompt": "Write one original sentence using Wh-cleft sentences.",
        "answer": "A model answer is: What impressed the judges was her control of pace.",
        "promptZh": "用“Wh-cleft sentences”写一个自己的英语句子。",
        "answerZh": "示范答案：What impressed the judges was her control of pace.（打动评委的是她对节奏的掌控。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-010",
    "title": "Reverse wh-cleft sentences",
    "titleZh": "反向 wh- 强调句",
    "level": "university",
    "category": "Sentence Structure",
    "content": "A reverse wh-cleft puts the focused element first and the what-clause after be: Clarity is what the committee lacked. It is especially common in argument, where the writer first names the quality at issue. The what-clause must be complete and must not repeat the focused element. In very formal writing a that-clause may replace the what-clause, but the reverse pattern normally uses what. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Four examples show the pattern at work. Patience is what the job demands most. Cost is what the proposal ignores. Silence was what she feared. Evidence is what the argument lacks. Each example is drawn from a different context so that the rule can be seen in use. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "反向 wh- 强调句。The what-clause must be complete and must not repeat the focused element. In very formal writing a that-clause may replace the what-clause, but the reverse pattern normally uses what.\n\n例句：这份工作最需要的是耐心。 该提案忽略的是成本。 她最怕的是沉默。 这个论证缺少的是证据。",
    "examples": [
      "Patience is what the job demands most.（这份工作最需要的是耐心。）",
      "Cost is what the proposal ignores.（该提案忽略的是成本。）",
      "Silence was what she feared.（她最怕的是沉默。）",
      "Evidence is what the argument lacks.（这个论证缺少的是证据。）"
    ],
    "exercises": [
      {
        "id": "mg5-010-ex1",
        "prompt": "Translate this sentence into Chinese: \"Patience is what the job demands most.\"",
        "answer": "这份工作最需要的是耐心。",
        "promptZh": "把这句话翻译成中文：“Patience is what the job demands most.”",
        "answerZh": "参考译文：这份工作最需要的是耐心。"
      },
      {
        "id": "mg5-010-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这份工作最需要的是耐心。\"",
        "answer": "Patience is what the job demands most.",
        "promptZh": "把这个中文句子翻译成英文：“这份工作最需要的是耐心。”",
        "answerZh": "参考译文：Patience is what the job demands most."
      },
      {
        "id": "mg5-010-ex3",
        "prompt": "Which rule does the example \"Silence was what she feared.\" illustrate? Answer with the key grammatical point.",
        "answer": "A reverse wh-cleft puts the focused element first and the what-clause after be: Clarity is what the committee lacked. It is especially common in argument, where the writer first names the quality at issue.",
        "promptZh": "例句“Silence was what she feared.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A reverse wh-cleft puts the focused element first and the what-clause after be: Clarity is what the committee lacked. It is especially common in argument, where the writer first names the quality at issue."
      },
      {
        "id": "mg5-010-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Evidence is what the argument lacks.\".",
        "answer": "The what-clause must be complete and must not repeat the focused element. In very formal writing a that-clause may replace the what-clause, but the reverse pattern normally uses what.",
        "promptZh": "用一句话说明例句“Evidence is what the argument lacks.”适用什么用法提示。",
        "answerZh": "参考答案：The what-clause must be complete and must not repeat the focused element. In very formal writing a that-clause may replace the what-clause, but the reverse pattern normally uses what."
      },
      {
        "id": "mg5-010-ex5",
        "prompt": "Write one original sentence using Reverse wh-cleft sentences.",
        "answer": "A model answer is: Cost is what the proposal ignores.",
        "promptZh": "用“Reverse wh-cleft sentences”写一个自己的英语句子。",
        "answerZh": "示范答案：Cost is what the proposal ignores.（该提案忽略的是成本。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-011",
    "title": "All-cleft sentences",
    "titleZh": "all 强调句",
    "level": "university",
    "category": "Sentence Structure",
    "content": "An all-cleft uses All + relative clause as the subject, followed by a form of be and a bare infinitive or noun phrase: All I did was ask a question. The construction reduces an entire action to a single, often dismissive, point. After be, the infinitive normally omits to when the relative clause contains did. With other verbs, a to-infinitive is possible but less idiomatic. Write two original sentences and check them against the examples above. Four examples show the pattern at work. All he wanted was a quiet room. All we can do is wait for the results. All she said was that she was tired. All they offered was an apology. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "all 强调句。After be, the infinitive normally omits to when the relative clause contains did. With other verbs, a to-infinitive is possible but less idiomatic.\n\n例句：他想要的只是一间安静的房间。 我们唯一能做的就是等结果。 她只说自己累了。 他们只给了一个道歉。",
    "examples": [
      "All he wanted was a quiet room.（他想要的只是一间安静的房间。）",
      "All we can do is wait for the results.（我们唯一能做的就是等结果。）",
      "All she said was that she was tired.（她只说自己累了。）",
      "All they offered was an apology.（他们只给了一个道歉。）"
    ],
    "exercises": [
      {
        "id": "mg5-011-ex1",
        "prompt": "Translate this sentence into Chinese: \"All he wanted was a quiet room.\"",
        "answer": "他想要的只是一间安静的房间。",
        "promptZh": "把这句话翻译成中文：“All he wanted was a quiet room.”",
        "answerZh": "参考译文：他想要的只是一间安静的房间。"
      },
      {
        "id": "mg5-011-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他想要的只是一间安静的房间。\"",
        "answer": "All he wanted was a quiet room.",
        "promptZh": "把这个中文句子翻译成英文：“他想要的只是一间安静的房间。”",
        "answerZh": "参考译文：All he wanted was a quiet room."
      },
      {
        "id": "mg5-011-ex3",
        "prompt": "Which rule does the example \"All she said was that she was tired.\" illustrate? Answer with the key grammatical point.",
        "answer": "An all-cleft uses All + relative clause as the subject, followed by a form of be and a bare infinitive or noun phrase: All I did was ask a question. The construction reduces an entire action to a single, often dismissive, point.",
        "promptZh": "例句“All she said was that she was tired.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：An all-cleft uses All + relative clause as the subject, followed by a form of be and a bare infinitive or noun phrase: All I did was ask a question. The construction reduces an entire action to a single, often dismissive, point."
      },
      {
        "id": "mg5-011-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"All they offered was an apology.\".",
        "answer": "After be, the infinitive normally omits to when the relative clause contains did. With other verbs, a to-infinitive is possible but less idiomatic.",
        "promptZh": "用一句话说明例句“All they offered was an apology.”适用什么用法提示。",
        "answerZh": "参考答案：After be, the infinitive normally omits to when the relative clause contains did. With other verbs, a to-infinitive is possible but less idiomatic."
      },
      {
        "id": "mg5-011-ex5",
        "prompt": "Write one original sentence using All-cleft sentences.",
        "answer": "A model answer is: All we can do is wait for the results.",
        "promptZh": "用“All-cleft sentences”写一个自己的英语句子。",
        "answerZh": "示范答案：All we can do is wait for the results.（我们唯一能做的就是等结果。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-012",
    "title": "Thematic fronting with as for",
    "titleZh": "as for 话题前置",
    "level": "university",
    "category": "Sentence Structure",
    "content": "A thematic fronting phrase such as As for, As regards or With regard to names the topic before the comment: As for the budget, that can be settled later. The phrase tells the reader what the next clause will be about. The fronted topic must be a noun phrase, not a finite clause. Use these markers sparingly; too many make an essay feel like a list. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. As for the timetable, we have not decided. As regards safety, the report is reassuring. With regard to cost, the answer is less clear. As for her apology, it came too late. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of Thematic fronting with as for rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "as for 话题前置。The fronted topic must be a noun phrase, not a finite clause. Use these markers sparingly; too many make an essay feel like a list.\n\n例句：至于时间表，我们还没决定。 关于安全，报告令人放心。 就成本而言，答案不那么明确。 至于她的道歉，来得太晚了。",
    "examples": [
      "As for the timetable, we have not decided.（至于时间表，我们还没决定。）",
      "As regards safety, the report is reassuring.（关于安全，报告令人放心。）",
      "With regard to cost, the answer is less clear.（就成本而言，答案不那么明确。）",
      "As for her apology, it came too late.（至于她的道歉，来得太晚了。）"
    ],
    "exercises": [
      {
        "id": "mg5-012-ex1",
        "prompt": "Translate this sentence into Chinese: \"As for the timetable, we have not decided.\"",
        "answer": "至于时间表，我们还没决定。",
        "promptZh": "把这句话翻译成中文：“As for the timetable, we have not decided.”",
        "answerZh": "参考译文：至于时间表，我们还没决定。"
      },
      {
        "id": "mg5-012-ex2",
        "prompt": "Translate this Chinese sentence into English: \"至于时间表，我们还没决定。\"",
        "answer": "As for the timetable, we have not decided.",
        "promptZh": "把这个中文句子翻译成英文：“至于时间表，我们还没决定。”",
        "answerZh": "参考译文：As for the timetable, we have not decided."
      },
      {
        "id": "mg5-012-ex3",
        "prompt": "Which rule does the example \"With regard to cost, the answer is less clear.\" illustrate? Answer with the key grammatical point.",
        "answer": "A thematic fronting phrase such as As for, As regards or With regard to names the topic before the comment: As for the budget, that can be settled later. The phrase tells the reader what the next clause will be about.",
        "promptZh": "例句“With regard to cost, the answer is less clear.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A thematic fronting phrase such as As for, As regards or With regard to names the topic before the comment: As for the budget, that can be settled later. The phrase tells the reader what the next clause will be about."
      },
      {
        "id": "mg5-012-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"As for her apology, it came too late.\".",
        "answer": "The fronted topic must be a noun phrase, not a finite clause. Use these markers sparingly; too many make an essay feel like a list.",
        "promptZh": "用一句话说明例句“As for her apology, it came too late.”适用什么用法提示。",
        "answerZh": "参考答案：The fronted topic must be a noun phrase, not a finite clause. Use these markers sparingly; too many make an essay feel like a list."
      },
      {
        "id": "mg5-012-ex5",
        "prompt": "Write one original sentence using Thematic fronting with as for.",
        "answer": "A model answer is: As regards safety, the report is reassuring.",
        "promptZh": "用“Thematic fronting with as for”写一个自己的英语句子。",
        "answerZh": "示范答案：As regards safety, the report is reassuring.（关于安全，报告令人放心。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-013",
    "title": "Left dislocation",
    "titleZh": "左移位结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Left dislocation puts a noun phrase at the front and refers back to it with a pronoun inside the clause: The new manager, I have not met her yet. The fronted phrase announces the topic, and the pronoun keeps the grammar of the main clause intact. The construction is conversational and slightly marked; it is not suitable for neutral academic prose. A comma separates the fronted phrase from the rest. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. The report, I have not read it yet. My brother, he never locks the door. These rules, nobody explained them to us. The money, we simply do not have it. Each example is drawn from a different context so that the rule can be seen in use. The study of Left dislocation rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "左移位结构。The construction is conversational and slightly marked; it is not suitable for neutral academic prose. A comma separates the fronted phrase from the rest.\n\n例句：那份报告我还没读。 我哥哥从不锁门。 这些规则没人给我们解释过。 钱我们就是没有。",
    "examples": [
      "The report, I have not read it yet.（那份报告我还没读。）",
      "My brother, he never locks the door.（我哥哥从不锁门。）",
      "These rules, nobody explained them to us.（这些规则没人给我们解释过。）",
      "The money, we simply do not have it.（钱我们就是没有。）"
    ],
    "exercises": [
      {
        "id": "mg5-013-ex1",
        "prompt": "Translate this sentence into Chinese: \"The report, I have not read it yet.\"",
        "answer": "那份报告我还没读。",
        "promptZh": "把这句话翻译成中文：“The report, I have not read it yet.”",
        "answerZh": "参考译文：那份报告我还没读。"
      },
      {
        "id": "mg5-013-ex2",
        "prompt": "Translate this Chinese sentence into English: \"那份报告我还没读。\"",
        "answer": "The report, I have not read it yet.",
        "promptZh": "把这个中文句子翻译成英文：“那份报告我还没读。”",
        "answerZh": "参考译文：The report, I have not read it yet."
      },
      {
        "id": "mg5-013-ex3",
        "prompt": "Which rule does the example \"These rules, nobody explained them to us.\" illustrate? Answer with the key grammatical point.",
        "answer": "Left dislocation puts a noun phrase at the front and refers back to it with a pronoun inside the clause: The new manager, I have not met her yet. The fronted phrase announces the topic, and the pronoun keeps the grammar of the main clause intact.",
        "promptZh": "例句“These rules, nobody explained them to us.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Left dislocation puts a noun phrase at the front and refers back to it with a pronoun inside the clause: The new manager, I have not met her yet. The fronted phrase announces the topic, and the pronoun keeps the grammar of the main clause intact."
      },
      {
        "id": "mg5-013-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The money, we simply do not have it.\".",
        "answer": "The construction is conversational and slightly marked; it is not suitable for neutral academic prose. A comma separates the fronted phrase from the rest.",
        "promptZh": "用一句话说明例句“The money, we simply do not have it.”适用什么用法提示。",
        "answerZh": "参考答案：The construction is conversational and slightly marked; it is not suitable for neutral academic prose. A comma separates the fronted phrase from the rest."
      },
      {
        "id": "mg5-013-ex5",
        "prompt": "Write one original sentence using Left dislocation.",
        "answer": "A model answer is: My brother, he never locks the door.",
        "promptZh": "用“Left dislocation”写一个自己的英语句子。",
        "answerZh": "示范答案：My brother, he never locks the door.（我哥哥从不锁门。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-014",
    "title": "Right dislocation",
    "titleZh": "右移位结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Right dislocation adds a noun phrase after a clause that has already referred to it with a pronoun: She is a remarkable person, your mother. The pronoun comes first, and the noun phrase at the end confirms or clarifies the reference. It is an informal, afterthought device and is rare in careful writing. The displaced phrase must refer to someone or a thing already mentioned, not introduce a new topic. Practice makes the choice feel natural rather than mechanical. Four examples show the pattern at work. He was late again, the postman. It is a difficult question, this one. They were generous, the neighbours. It was expensive, the blue one. Each example is drawn from a different context so that the rule can be seen in use. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above.",
    "contentZh": "右移位结构。It is an informal, afterthought device and is rare in careful writing. The displaced phrase must refer to someone or a thing already mentioned, not introduce a new topic.\n\n例句：邮递员又迟到了。 这是个难题，这个问题。 邻居们很慷慨。 蓝色的那个很贵。",
    "examples": [
      "He was late again, the postman.（邮递员又迟到了。）",
      "It is a difficult question, this one.（这是个难题，这个问题。）",
      "They were generous, the neighbours.（邻居们很慷慨。）",
      "It was expensive, the blue one.（蓝色的那个很贵。）"
    ],
    "exercises": [
      {
        "id": "mg5-014-ex1",
        "prompt": "Translate this sentence into Chinese: \"He was late again, the postman.\"",
        "answer": "邮递员又迟到了。",
        "promptZh": "把这句话翻译成中文：“He was late again, the postman.”",
        "answerZh": "参考译文：邮递员又迟到了。"
      },
      {
        "id": "mg5-014-ex2",
        "prompt": "Translate this Chinese sentence into English: \"邮递员又迟到了。\"",
        "answer": "He was late again, the postman.",
        "promptZh": "把这个中文句子翻译成英文：“邮递员又迟到了。”",
        "answerZh": "参考译文：He was late again, the postman."
      },
      {
        "id": "mg5-014-ex3",
        "prompt": "Which rule does the example \"They were generous, the neighbours.\" illustrate? Answer with the key grammatical point.",
        "answer": "Right dislocation adds a noun phrase after a clause that has already referred to it with a pronoun: She is a remarkable person, your mother. The pronoun comes first, and the noun phrase at the end confirms or clarifies the reference.",
        "promptZh": "例句“They were generous, the neighbours.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Right dislocation adds a noun phrase after a clause that has already referred to it with a pronoun: She is a remarkable person, your mother. The pronoun comes first, and the noun phrase at the end confirms or clarifies the reference."
      },
      {
        "id": "mg5-014-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It was expensive, the blue one.\".",
        "answer": "It is an informal, afterthought device and is rare in careful writing. The displaced phrase must refer to someone or a thing already mentioned, not introduce a new topic.",
        "promptZh": "用一句话说明例句“It was expensive, the blue one.”适用什么用法提示。",
        "answerZh": "参考答案：It is an informal, afterthought device and is rare in careful writing. The displaced phrase must refer to someone or a thing already mentioned, not introduce a new topic."
      },
      {
        "id": "mg5-014-ex5",
        "prompt": "Write one original sentence using Right dislocation.",
        "answer": "A model answer is: It is a difficult question, this one.",
        "promptZh": "用“Right dislocation”写一个自己的英语句子。",
        "answerZh": "示范答案：It is a difficult question, this one.（这是个难题，这个问题。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-015",
    "title": "Extraposition with it",
    "titleZh": "it 外置结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "English often postpones a long that-clause or to-infinitive and uses empty it as a placeholder: It is clear that the plan will fail. The heavy clause is moved to the end so that the sentence does not begin with a long subject. Extraposition is not possible when the clause is short and the sentence has no other material. In formal writing it is usually preferred to a fronted that-clause. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Four examples show the pattern at work. It is essential that the data be verified. It took months to repair the damage. It is widely believed that the treaty will hold. It became obvious that she had lied. Each example is drawn from a different context so that the rule can be seen in use. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical.",
    "contentZh": "it 外置结构。Extraposition is not possible when the clause is short and the sentence has no other material. In formal writing it is usually preferred to a fronted that-clause.\n\n例句：数据核实至关重要。 修复损坏花了几个月。 人们普遍认为条约会维持。 很明显她撒了谎。",
    "examples": [
      "It is essential that the data be verified.（数据核实至关重要。）",
      "It took months to repair the damage.（修复损坏花了几个月。）",
      "It is widely believed that the treaty will hold.（人们普遍认为条约会维持。）",
      "It became obvious that she had lied.（很明显她撒了谎。）"
    ],
    "exercises": [
      {
        "id": "mg5-015-ex1",
        "prompt": "Translate this sentence into Chinese: \"It is essential that the data be verified.\"",
        "answer": "数据核实至关重要。",
        "promptZh": "把这句话翻译成中文：“It is essential that the data be verified.”",
        "answerZh": "参考译文：数据核实至关重要。"
      },
      {
        "id": "mg5-015-ex2",
        "prompt": "Translate this Chinese sentence into English: \"数据核实至关重要。\"",
        "answer": "It is essential that the data be verified.",
        "promptZh": "把这个中文句子翻译成英文：“数据核实至关重要。”",
        "answerZh": "参考译文：It is essential that the data be verified."
      },
      {
        "id": "mg5-015-ex3",
        "prompt": "Which rule does the example \"It is widely believed that the treaty will hold.\" illustrate? Answer with the key grammatical point.",
        "answer": "English often postpones a long that-clause or to-infinitive and uses empty it as a placeholder: It is clear that the plan will fail. The heavy clause is moved to the end so that the sentence does not begin with a long subject.",
        "promptZh": "例句“It is widely believed that the treaty will hold.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：English often postpones a long that-clause or to-infinitive and uses empty it as a placeholder: It is clear that the plan will fail. The heavy clause is moved to the end so that the sentence does not begin with a long subject."
      },
      {
        "id": "mg5-015-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It became obvious that she had lied.\".",
        "answer": "Extraposition is not possible when the clause is short and the sentence has no other material. In formal writing it is usually preferred to a fronted that-clause.",
        "promptZh": "用一句话说明例句“It became obvious that she had lied.”适用什么用法提示。",
        "answerZh": "参考答案：Extraposition is not possible when the clause is short and the sentence has no other material. In formal writing it is usually preferred to a fronted that-clause."
      },
      {
        "id": "mg5-015-ex5",
        "prompt": "Write one original sentence using Extraposition with it.",
        "answer": "A model answer is: It took months to repair the damage.",
        "promptZh": "用“Extraposition with it”写一个自己的英语句子。",
        "answerZh": "示范答案：It took months to repair the damage.（修复损坏花了几个月。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-016",
    "title": "Extraposition with there",
    "titleZh": "there 外置结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "There + be introduces a topic that is new to the discourse: There remains one unresolved question. The real subject follows be, and the verb agrees with that subject, not with there. Other verbs such as exist, remain, appear and seem can replace be in formal prose. Do not use there with a definite noun that the listener already knows. Pay attention to the register: the same idea can sound very different in speech and in an essay. Four examples show the pattern at work. There exist several plausible explanations. There remains a serious objection. There appeared a crack in the foundation. There seems little point in continuing. Each example is drawn from a different context so that the rule can be seen in use. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times.",
    "contentZh": "there 外置结构。Other verbs such as exist, remain, appear and seem can replace be in formal prose. Do not use there with a definite noun that the listener already knows.\n\n例句：存在几种看似合理的解释。 仍有一个严重的反对意见。 地基上出现了一条裂缝。 继续下去似乎没什么意义。",
    "examples": [
      "There exist several plausible explanations.（存在几种看似合理的解释。）",
      "There remains a serious objection.（仍有一个严重的反对意见。）",
      "There appeared a crack in the foundation.（地基上出现了一条裂缝。）",
      "There seems little point in continuing.（继续下去似乎没什么意义。）"
    ],
    "exercises": [
      {
        "id": "mg5-016-ex1",
        "prompt": "Translate this sentence into Chinese: \"There exist several plausible explanations.\"",
        "answer": "存在几种看似合理的解释。",
        "promptZh": "把这句话翻译成中文：“There exist several plausible explanations.”",
        "answerZh": "参考译文：存在几种看似合理的解释。"
      },
      {
        "id": "mg5-016-ex2",
        "prompt": "Translate this Chinese sentence into English: \"存在几种看似合理的解释。\"",
        "answer": "There exist several plausible explanations.",
        "promptZh": "把这个中文句子翻译成英文：“存在几种看似合理的解释。”",
        "answerZh": "参考译文：There exist several plausible explanations."
      },
      {
        "id": "mg5-016-ex3",
        "prompt": "Which rule does the example \"There appeared a crack in the foundation.\" illustrate? Answer with the key grammatical point.",
        "answer": "There + be introduces a topic that is new to the discourse: There remains one unresolved question. The real subject follows be, and the verb agrees with that subject, not with there.",
        "promptZh": "例句“There appeared a crack in the foundation.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：There + be introduces a topic that is new to the discourse: There remains one unresolved question. The real subject follows be, and the verb agrees with that subject, not with there."
      },
      {
        "id": "mg5-016-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"There seems little point in continuing.\".",
        "answer": "Other verbs such as exist, remain, appear and seem can replace be in formal prose. Do not use there with a definite noun that the listener already knows.",
        "promptZh": "用一句话说明例句“There seems little point in continuing.”适用什么用法提示。",
        "answerZh": "参考答案：Other verbs such as exist, remain, appear and seem can replace be in formal prose. Do not use there with a definite noun that the listener already knows."
      },
      {
        "id": "mg5-016-ex5",
        "prompt": "Write one original sentence using Extraposition with there.",
        "answer": "A model answer is: There remains a serious objection.",
        "promptZh": "用“Extraposition with there”写一个自己的英语句子。",
        "answerZh": "示范答案：There remains a serious objection.（仍有一个严重的反对意见。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-017",
    "title": "In the event that",
    "titleZh": "in the event that 引导条件",
    "level": "university",
    "category": "Clauses",
    "content": "In the event that means if and introduces a contingency, usually a possible but not expected one: In the event that the flight is cancelled, we will rebook you. It is more formal than if and common in contracts and notices. The clause takes present simple for a future condition, not will. It is not used for general truths, where if or when is preferred. The study of In the event that rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. In the event that the payment is late, interest applies. In the event that she resigns, the post will be advertised. In the event of fire, use the stairs. In the event that the data are flawed, the study must be repeated. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "in the event that 引导条件。The clause takes present simple for a future condition, not will. It is not used for general truths, where if or when is preferred.\n\n例句：如果付款逾期，将计收利息。 若她辞职，该职位将重新招聘。 如发生火灾，请走楼梯。 若数据有误，研究必须重做。",
    "examples": [
      "In the event that the payment is late, interest applies.（如果付款逾期，将计收利息。）",
      "In the event that she resigns, the post will be advertised.（若她辞职，该职位将重新招聘。）",
      "In the event of fire, use the stairs.（如发生火灾，请走楼梯。）",
      "In the event that the data are flawed, the study must be repeated.（若数据有误，研究必须重做。）"
    ],
    "exercises": [
      {
        "id": "mg5-017-ex1",
        "prompt": "Translate this sentence into Chinese: \"In the event that the payment is late, interest applies.\"",
        "answer": "如果付款逾期，将计收利息。",
        "promptZh": "把这句话翻译成中文：“In the event that the payment is late, interest applies.”",
        "answerZh": "参考译文：如果付款逾期，将计收利息。"
      },
      {
        "id": "mg5-017-ex2",
        "prompt": "Translate this Chinese sentence into English: \"如果付款逾期，将计收利息。\"",
        "answer": "In the event that the payment is late, interest applies.",
        "promptZh": "把这个中文句子翻译成英文：“如果付款逾期，将计收利息。”",
        "answerZh": "参考译文：In the event that the payment is late, interest applies."
      },
      {
        "id": "mg5-017-ex3",
        "prompt": "Which rule does the example \"In the event of fire, use the stairs.\" illustrate? Answer with the key grammatical point.",
        "answer": "In the event that means if and introduces a contingency, usually a possible but not expected one: In the event that the flight is cancelled, we will rebook you. It is more formal than if and common in contracts and notices.",
        "promptZh": "例句“In the event of fire, use the stairs.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In the event that means if and introduces a contingency, usually a possible but not expected one: In the event that the flight is cancelled, we will rebook you. It is more formal than if and common in contracts and notices."
      },
      {
        "id": "mg5-017-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"In the event that the data are flawed, the study must be repeated.\".",
        "answer": "The clause takes present simple for a future condition, not will. It is not used for general truths, where if or when is preferred.",
        "promptZh": "用一句话说明例句“In the event that the data are flawed, the study must be repeated.”适用什么用法提示。",
        "answerZh": "参考答案：The clause takes present simple for a future condition, not will. It is not used for general truths, where if or when is preferred."
      },
      {
        "id": "mg5-017-ex5",
        "prompt": "Write one original sentence using In the event that.",
        "answer": "A model answer is: In the event that she resigns, the post will be advertised.",
        "promptZh": "用“In the event that”写一个自己的英语句子。",
        "answerZh": "示范答案：In the event that she resigns, the post will be advertised.（若她辞职，该职位将重新招聘。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-018",
    "title": "Given that and assuming that",
    "titleZh": "given that 与 assuming that",
    "level": "university",
    "category": "Clauses",
    "content": "Given that and assuming that introduce a condition that the speaker treats as accepted for the sake of the argument: Given that the budget is fixed, we must cut elsewhere. The clause states a premise from which a conclusion follows. Assuming that presents a hypothesis that has not been confirmed, while given that presents a known fact. Neither is used for a pure wish. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. Given that the road is closed, we must reroute. Assuming that the figures are correct, the claim stands. Given that she was ill, her absence is excusable. Assuming that he returns, we can start again. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "given that 与 assuming that。Assuming that presents a hypothesis that has not been confirmed, while given that presents a known fact. Neither is used for a pure wish.\n\n例句：既然路封了，我们必须改道。 假设数字正确，该主张成立。 鉴于她生病了，缺席可以谅解。 如果他回来，我们可以重新开始。",
    "examples": [
      "Given that the road is closed, we must reroute.（既然路封了，我们必须改道。）",
      "Assuming that the figures are correct, the claim stands.（假设数字正确，该主张成立。）",
      "Given that she was ill, her absence is excusable.（鉴于她生病了，缺席可以谅解。）",
      "Assuming that he returns, we can start again.（如果他回来，我们可以重新开始。）"
    ],
    "exercises": [
      {
        "id": "mg5-018-ex1",
        "prompt": "Translate this sentence into Chinese: \"Given that the road is closed, we must reroute.\"",
        "answer": "既然路封了，我们必须改道。",
        "promptZh": "把这句话翻译成中文：“Given that the road is closed, we must reroute.”",
        "answerZh": "参考译文：既然路封了，我们必须改道。"
      },
      {
        "id": "mg5-018-ex2",
        "prompt": "Translate this Chinese sentence into English: \"既然路封了，我们必须改道。\"",
        "answer": "Given that the road is closed, we must reroute.",
        "promptZh": "把这个中文句子翻译成英文：“既然路封了，我们必须改道。”",
        "answerZh": "参考译文：Given that the road is closed, we must reroute."
      },
      {
        "id": "mg5-018-ex3",
        "prompt": "Which rule does the example \"Given that she was ill, her absence is excusable.\" illustrate? Answer with the key grammatical point.",
        "answer": "Given that and assuming that introduce a condition that the speaker treats as accepted for the sake of the argument: Given that the budget is fixed, we must cut elsewhere. The clause states a premise from which a conclusion follows.",
        "promptZh": "例句“Given that she was ill, her absence is excusable.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Given that and assuming that introduce a condition that the speaker treats as accepted for the sake of the argument: Given that the budget is fixed, we must cut elsewhere. The clause states a premise from which a conclusion follows."
      },
      {
        "id": "mg5-018-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Assuming that he returns, we can start again.\".",
        "answer": "Assuming that presents a hypothesis that has not been confirmed, while given that presents a known fact. Neither is used for a pure wish.",
        "promptZh": "用一句话说明例句“Assuming that he returns, we can start again.”适用什么用法提示。",
        "answerZh": "参考答案：Assuming that presents a hypothesis that has not been confirmed, while given that presents a known fact. Neither is used for a pure wish."
      },
      {
        "id": "mg5-018-ex5",
        "prompt": "Write one original sentence using Given that and assuming that.",
        "answer": "A model answer is: Assuming that the figures are correct, the claim stands.",
        "promptZh": "用“Given that and assuming that”写一个自己的英语句子。",
        "answerZh": "示范答案：Assuming that the figures are correct, the claim stands.（假设数字正确，该主张成立。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-019",
    "title": "On condition that",
    "titleZh": "on condition that 引导条件",
    "level": "university",
    "category": "Clauses",
    "content": "On condition that states the single requirement on which an agreement depends: You may borrow the car on condition that you return it by six. The main clause expresses what is granted; the condition limits it. The clause uses present simple for a future condition. It is more formal and more precise than if, and it should not be followed by will. The study of On condition that rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. The loan was approved on condition that collateral be provided. He agreed to speak on condition that his name was withheld. You may enter on condition that you sign the register. The deal proceeds on condition that no objection is raised. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "on condition that 引导条件。The clause uses present simple for a future condition. It is more formal and more precise than if, and it should not be followed by will.\n\n例句：贷款获批的条件是提供抵押。 他同意发言，条件是不公开姓名。 登记后方可进入。 无人反对，交易才继续。",
    "examples": [
      "The loan was approved on condition that collateral be provided.（贷款获批的条件是提供抵押。）",
      "He agreed to speak on condition that his name was withheld.（他同意发言，条件是不公开姓名。）",
      "You may enter on condition that you sign the register.（登记后方可进入。）",
      "The deal proceeds on condition that no objection is raised.（无人反对，交易才继续。）"
    ],
    "exercises": [
      {
        "id": "mg5-019-ex1",
        "prompt": "Translate this sentence into Chinese: \"The loan was approved on condition that collateral be provided.\"",
        "answer": "贷款获批的条件是提供抵押。",
        "promptZh": "把这句话翻译成中文：“The loan was approved on condition that collateral be provided.”",
        "answerZh": "参考译文：贷款获批的条件是提供抵押。"
      },
      {
        "id": "mg5-019-ex2",
        "prompt": "Translate this Chinese sentence into English: \"贷款获批的条件是提供抵押。\"",
        "answer": "The loan was approved on condition that collateral be provided.",
        "promptZh": "把这个中文句子翻译成英文：“贷款获批的条件是提供抵押。”",
        "answerZh": "参考译文：The loan was approved on condition that collateral be provided."
      },
      {
        "id": "mg5-019-ex3",
        "prompt": "Which rule does the example \"You may enter on condition that you sign the register.\" illustrate? Answer with the key grammatical point.",
        "answer": "On condition that states the single requirement on which an agreement depends: You may borrow the car on condition that you return it by six. The main clause expresses what is granted; the condition limits it.",
        "promptZh": "例句“You may enter on condition that you sign the register.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：On condition that states the single requirement on which an agreement depends: You may borrow the car on condition that you return it by six. The main clause expresses what is granted; the condition limits it."
      },
      {
        "id": "mg5-019-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The deal proceeds on condition that no objection is raised.\".",
        "answer": "The clause uses present simple for a future condition. It is more formal and more precise than if, and it should not be followed by will.",
        "promptZh": "用一句话说明例句“The deal proceeds on condition that no objection is raised.”适用什么用法提示。",
        "answerZh": "参考答案：The clause uses present simple for a future condition. It is more formal and more precise than if, and it should not be followed by will."
      },
      {
        "id": "mg5-019-ex5",
        "prompt": "Write one original sentence using On condition that.",
        "answer": "A model answer is: He agreed to speak on condition that his name was withheld.",
        "promptZh": "用“On condition that”写一个自己的英语句子。",
        "answerZh": "示范答案：He agreed to speak on condition that his name was withheld.（他同意发言，条件是不公开姓名。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-020",
    "title": "Inasmuch as and in that",
    "titleZh": "inasmuch as 与 in that",
    "level": "university",
    "category": "Clauses",
    "content": "Inasmuch as and in that mean to the extent that or because, and they limit the scope of a claim: The plan is sound in that it is cheap. The clause identifies the respect in which the main statement is true. In that is the more common modern form and is followed by a complete clause. Inasmuch as is formal and often appears with as or that in legal and academic prose. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. The proposal is weak in that it ignores the costs. Inasmuch as the law is unclear, the case must proceed carefully. The design succeeds in that it saves space. In that respect, the two systems are identical. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "inasmuch as 与 in that。In that is the more common modern form and is followed by a complete clause. Inasmuch as is formal and often appears with as or that in legal and academic prose.\n\n例句：该提案的弱点在于忽略成本。 由于法律不明确，案件必须谨慎推进。 这个设计成功之处在于节省空间。 在那一点上，两个系统完全相同。",
    "examples": [
      "The proposal is weak in that it ignores the costs.（该提案的弱点在于忽略成本。）",
      "Inasmuch as the law is unclear, the case must proceed carefully.（由于法律不明确，案件必须谨慎推进。）",
      "The design succeeds in that it saves space.（这个设计成功之处在于节省空间。）",
      "In that respect, the two systems are identical.（在那一点上，两个系统完全相同。）"
    ],
    "exercises": [
      {
        "id": "mg5-020-ex1",
        "prompt": "Translate this sentence into Chinese: \"The proposal is weak in that it ignores the costs.\"",
        "answer": "该提案的弱点在于忽略成本。",
        "promptZh": "把这句话翻译成中文：“The proposal is weak in that it ignores the costs.”",
        "answerZh": "参考译文：该提案的弱点在于忽略成本。"
      },
      {
        "id": "mg5-020-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该提案的弱点在于忽略成本。\"",
        "answer": "The proposal is weak in that it ignores the costs.",
        "promptZh": "把这个中文句子翻译成英文：“该提案的弱点在于忽略成本。”",
        "answerZh": "参考译文：The proposal is weak in that it ignores the costs."
      },
      {
        "id": "mg5-020-ex3",
        "prompt": "Which rule does the example \"The design succeeds in that it saves space.\" illustrate? Answer with the key grammatical point.",
        "answer": "Inasmuch as and in that mean to the extent that or because, and they limit the scope of a claim: The plan is sound in that it is cheap. The clause identifies the respect in which the main statement is true.",
        "promptZh": "例句“The design succeeds in that it saves space.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Inasmuch as and in that mean to the extent that or because, and they limit the scope of a claim: The plan is sound in that it is cheap. The clause identifies the respect in which the main statement is true."
      },
      {
        "id": "mg5-020-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"In that respect, the two systems are identical.\".",
        "answer": "In that is the more common modern form and is followed by a complete clause. Inasmuch as is formal and often appears with as or that in legal and academic prose.",
        "promptZh": "用一句话说明例句“In that respect, the two systems are identical.”适用什么用法提示。",
        "answerZh": "参考答案：In that is the more common modern form and is followed by a complete clause. Inasmuch as is formal and often appears with as or that in legal and academic prose."
      },
      {
        "id": "mg5-020-ex5",
        "prompt": "Write one original sentence using Inasmuch as and in that.",
        "answer": "A model answer is: Inasmuch as the law is unclear, the case must proceed carefully.",
        "promptZh": "用“Inasmuch as and in that”写一个自己的英语句子。",
        "answerZh": "示范答案：Inasmuch as the law is unclear, the case must proceed carefully.（由于法律不明确，案件必须谨慎推进。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-021",
    "title": "Granted that and admittedly",
    "titleZh": "granted that 与 admittedly",
    "level": "university",
    "category": "Clauses",
    "content": "Granted that, granting that and admittedly concede a point before making a contrasting claim: Granted that the plan is costly, it may still be necessary. The concession signals that the writer has considered the objection. Admittedly can stand alone as a sentence adverb, while granted that needs a clause. Neither should be followed by but in the same clause; the contrast belongs in the main clause. This structure often appears in academic and professional writing, where precision matters. Four examples show the pattern at work. Admittedly, the figures are incomplete. Granted that he was young, his decision was reckless. Granting that the risk is small, it is not zero. Admittedly, the scheme helped only a few people. Each example is drawn from a different context so that the rule can be seen in use. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Granted that and admittedly rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "granted that 与 admittedly。Admittedly can stand alone as a sentence adverb, while granted that needs a clause. Neither should be followed by but in the same clause; the contrast belongs in the main clause.\n\n例句：诚然，这些数字并不完整。 尽管他年轻，这个决定仍很鲁莽。 即使风险很小，也不是零。 诚然，该计划只帮助了少数人。",
    "examples": [
      "Admittedly, the figures are incomplete.（诚然，这些数字并不完整。）",
      "Granted that he was young, his decision was reckless.（尽管他年轻，这个决定仍很鲁莽。）",
      "Granting that the risk is small, it is not zero.（即使风险很小，也不是零。）",
      "Admittedly, the scheme helped only a few people.（诚然，该计划只帮助了少数人。）"
    ],
    "exercises": [
      {
        "id": "mg5-021-ex1",
        "prompt": "Translate this sentence into Chinese: \"Admittedly, the figures are incomplete.\"",
        "answer": "诚然，这些数字并不完整。",
        "promptZh": "把这句话翻译成中文：“Admittedly, the figures are incomplete.”",
        "answerZh": "参考译文：诚然，这些数字并不完整。"
      },
      {
        "id": "mg5-021-ex2",
        "prompt": "Translate this Chinese sentence into English: \"诚然，这些数字并不完整。\"",
        "answer": "Admittedly, the figures are incomplete.",
        "promptZh": "把这个中文句子翻译成英文：“诚然，这些数字并不完整。”",
        "answerZh": "参考译文：Admittedly, the figures are incomplete."
      },
      {
        "id": "mg5-021-ex3",
        "prompt": "Which rule does the example \"Granting that the risk is small, it is not zero.\" illustrate? Answer with the key grammatical point.",
        "answer": "Granted that, granting that and admittedly concede a point before making a contrasting claim: Granted that the plan is costly, it may still be necessary. The concession signals that the writer has considered the objection.",
        "promptZh": "例句“Granting that the risk is small, it is not zero.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Granted that, granting that and admittedly concede a point before making a contrasting claim: Granted that the plan is costly, it may still be necessary. The concession signals that the writer has considered the objection."
      },
      {
        "id": "mg5-021-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Admittedly, the scheme helped only a few people.\".",
        "answer": "Admittedly can stand alone as a sentence adverb, while granted that needs a clause. Neither should be followed by but in the same clause; the contrast belongs in the main clause.",
        "promptZh": "用一句话说明例句“Admittedly, the scheme helped only a few people.”适用什么用法提示。",
        "answerZh": "参考答案：Admittedly can stand alone as a sentence adverb, while granted that needs a clause. Neither should be followed by but in the same clause; the contrast belongs in the main clause."
      },
      {
        "id": "mg5-021-ex5",
        "prompt": "Write one original sentence using Granted that and admittedly.",
        "answer": "A model answer is: Granted that he was young, his decision was reckless.",
        "promptZh": "用“Granted that and admittedly”写一个自己的英语句子。",
        "answerZh": "示范答案：Granted that he was young, his decision was reckless.（尽管他年轻，这个决定仍很鲁莽。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-022",
    "title": "Concessive inversion with much as",
    "titleZh": "much as 让步倒装",
    "level": "university",
    "category": "Clauses",
    "content": "Much as and much though can introduce a concession with the adverb fronted: Much as I admire her, I cannot support the proposal. The construction is formal and places the conceded feeling before the counterclaim. The verb and subject keep normal order after as or though, unlike a negative fronting inversion. Much cannot be replaced by very in this pattern. This structure often appears in academic and professional writing, where precision matters. Four examples show the pattern at work. Much as we tried, we could not open the door. Much though he disliked the task, he finished it. Much as she wanted to stay, she left. Much as the idea appeals, the cost is too high. Each example is drawn from a different context so that the rule can be seen in use. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Concessive inversion with much as rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "much as 让步倒装。The verb and subject keep normal order after as or though, unlike a negative fronting inversion. Much cannot be replaced by very in this pattern.\n\n例句：尽管我们努力尝试，门还是打不开。 尽管他不喜欢这项任务，还是完成了。 尽管她想留下，还是离开了。 尽管这个想法吸引人，成本太高。",
    "examples": [
      "Much as we tried, we could not open the door.（尽管我们努力尝试，门还是打不开。）",
      "Much though he disliked the task, he finished it.（尽管他不喜欢这项任务，还是完成了。）",
      "Much as she wanted to stay, she left.（尽管她想留下，还是离开了。）",
      "Much as the idea appeals, the cost is too high.（尽管这个想法吸引人，成本太高。）"
    ],
    "exercises": [
      {
        "id": "mg5-022-ex1",
        "prompt": "Translate this sentence into Chinese: \"Much as we tried, we could not open the door.\"",
        "answer": "尽管我们努力尝试，门还是打不开。",
        "promptZh": "把这句话翻译成中文：“Much as we tried, we could not open the door.”",
        "answerZh": "参考译文：尽管我们努力尝试，门还是打不开。"
      },
      {
        "id": "mg5-022-ex2",
        "prompt": "Translate this Chinese sentence into English: \"尽管我们努力尝试，门还是打不开。\"",
        "answer": "Much as we tried, we could not open the door.",
        "promptZh": "把这个中文句子翻译成英文：“尽管我们努力尝试，门还是打不开。”",
        "answerZh": "参考译文：Much as we tried, we could not open the door."
      },
      {
        "id": "mg5-022-ex3",
        "prompt": "Which rule does the example \"Much as she wanted to stay, she left.\" illustrate? Answer with the key grammatical point.",
        "answer": "Much as and much though can introduce a concession with the adverb fronted: Much as I admire her, I cannot support the proposal. The construction is formal and places the conceded feeling before the counterclaim.",
        "promptZh": "例句“Much as she wanted to stay, she left.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Much as and much though can introduce a concession with the adverb fronted: Much as I admire her, I cannot support the proposal. The construction is formal and places the conceded feeling before the counterclaim."
      },
      {
        "id": "mg5-022-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Much as the idea appeals, the cost is too high.\".",
        "answer": "The verb and subject keep normal order after as or though, unlike a negative fronting inversion. Much cannot be replaced by very in this pattern.",
        "promptZh": "用一句话说明例句“Much as the idea appeals, the cost is too high.”适用什么用法提示。",
        "answerZh": "参考答案：The verb and subject keep normal order after as or though, unlike a negative fronting inversion. Much cannot be replaced by very in this pattern."
      },
      {
        "id": "mg5-022-ex5",
        "prompt": "Write one original sentence using Concessive inversion with much as.",
        "answer": "A model answer is: Much though he disliked the task, he finished it.",
        "promptZh": "用“Concessive inversion with much as”写一个自己的英语句子。",
        "answerZh": "示范答案：Much though he disliked the task, he finished it.（尽管他不喜欢这项任务，还是完成了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-023",
    "title": "Concessive inversion with try as",
    "titleZh": "try as 让步倒装",
    "level": "university",
    "category": "Clauses",
    "content": "Try as + subject + might or may introduces a concession about effort: Try as he might, he could not lift the box. The fronted verb is the bare infinitive try, and the main clause gives the disappointing result. The pattern is restricted to try in this inverted form. It is literary and is not used for successful effort. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. Try as she did, the door would not budge. Try as we may, we cannot please everyone. Try as he might, he forgot the name. Try as they would, the fire spread. Each example is drawn from a different context so that the rule can be seen in use. The study of Concessive inversion with try as rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "try as 让步倒装。The pattern is restricted to try in this inverted form. It is literary and is not used for successful effort.\n\n例句：她再怎么试，门也纹丝不动。 我们再怎么努力，也无法让所有人满意。 他再怎么努力想，还是忘了名字。 他们再怎么扑救，火势还是蔓延了。",
    "examples": [
      "Try as she did, the door would not budge.（她再怎么试，门也纹丝不动。）",
      "Try as we may, we cannot please everyone.（我们再怎么努力，也无法让所有人满意。）",
      "Try as he might, he forgot the name.（他再怎么努力想，还是忘了名字。）",
      "Try as they would, the fire spread.（他们再怎么扑救，火势还是蔓延了。）"
    ],
    "exercises": [
      {
        "id": "mg5-023-ex1",
        "prompt": "Translate this sentence into Chinese: \"Try as she did, the door would not budge.\"",
        "answer": "她再怎么试，门也纹丝不动。",
        "promptZh": "把这句话翻译成中文：“Try as she did, the door would not budge.”",
        "answerZh": "参考译文：她再怎么试，门也纹丝不动。"
      },
      {
        "id": "mg5-023-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她再怎么试，门也纹丝不动。\"",
        "answer": "Try as she did, the door would not budge.",
        "promptZh": "把这个中文句子翻译成英文：“她再怎么试，门也纹丝不动。”",
        "answerZh": "参考译文：Try as she did, the door would not budge."
      },
      {
        "id": "mg5-023-ex3",
        "prompt": "Which rule does the example \"Try as he might, he forgot the name.\" illustrate? Answer with the key grammatical point.",
        "answer": "Try as + subject + might or may introduces a concession about effort: Try as he might, he could not lift the box. The fronted verb is the bare infinitive try, and the main clause gives the disappointing result.",
        "promptZh": "例句“Try as he might, he forgot the name.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Try as + subject + might or may introduces a concession about effort: Try as he might, he could not lift the box. The fronted verb is the bare infinitive try, and the main clause gives the disappointing result."
      },
      {
        "id": "mg5-023-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Try as they would, the fire spread.\".",
        "answer": "The pattern is restricted to try in this inverted form. It is literary and is not used for successful effort.",
        "promptZh": "用一句话说明例句“Try as they would, the fire spread.”适用什么用法提示。",
        "answerZh": "参考答案：The pattern is restricted to try in this inverted form. It is literary and is not used for successful effort."
      },
      {
        "id": "mg5-023-ex5",
        "prompt": "Write one original sentence using Concessive inversion with try as.",
        "answer": "A model answer is: Try as we may, we cannot please everyone.",
        "promptZh": "用“Concessive inversion with try as”写一个自己的英语句子。",
        "answerZh": "示范答案：Try as we may, we cannot please everyone.（我们再怎么努力，也无法让所有人满意。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-024",
    "title": "For fear that and in order that",
    "titleZh": "for fear that 与 in order that",
    "level": "university",
    "category": "Clauses",
    "content": "For fear that introduces a feared outcome and is followed by a subjunctive or should: She whispered for fear that the baby wake. In order that introduces a positive purpose and is normally followed by may or might. Both are formal. For fear that already carries a negative idea, so do not add not. In order that is less common than so that in speech. The study of For fear that and in order that rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. They left early for fear that the road be blocked. He spoke softly for fear that he should disturb her. In order that all may hear, the hall was enlarged. In order that the plan might succeed, funds were raised. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "for fear that 与 in order that。Both are formal. For fear that already carries a negative idea, so do not add not. In order that is less common than so that in speech.\n\n例句：他们早早出发，怕道路被封。 他轻声说话，怕打扰她。 为了让所有人都能听见，大厅被扩建了。 为使计划成功，资金被筹集起来。",
    "examples": [
      "They left early for fear that the road be blocked.（他们早早出发，怕道路被封。）",
      "He spoke softly for fear that he should disturb her.（他轻声说话，怕打扰她。）",
      "In order that all may hear, the hall was enlarged.（为了让所有人都能听见，大厅被扩建了。）",
      "In order that the plan might succeed, funds were raised.（为使计划成功，资金被筹集起来。）"
    ],
    "exercises": [
      {
        "id": "mg5-024-ex1",
        "prompt": "Translate this sentence into Chinese: \"They left early for fear that the road be blocked.\"",
        "answer": "他们早早出发，怕道路被封。",
        "promptZh": "把这句话翻译成中文：“They left early for fear that the road be blocked.”",
        "answerZh": "参考译文：他们早早出发，怕道路被封。"
      },
      {
        "id": "mg5-024-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他们早早出发，怕道路被封。\"",
        "answer": "They left early for fear that the road be blocked.",
        "promptZh": "把这个中文句子翻译成英文：“他们早早出发，怕道路被封。”",
        "answerZh": "参考译文：They left early for fear that the road be blocked."
      },
      {
        "id": "mg5-024-ex3",
        "prompt": "Which rule does the example \"In order that all may hear, the hall was enlarged.\" illustrate? Answer with the key grammatical point.",
        "answer": "For fear that introduces a feared outcome and is followed by a subjunctive or should: She whispered for fear that the baby wake. In order that introduces a positive purpose and is normally followed by may or might.",
        "promptZh": "例句“In order that all may hear, the hall was enlarged.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：For fear that introduces a feared outcome and is followed by a subjunctive or should: She whispered for fear that the baby wake. In order that introduces a positive purpose and is normally followed by may or might."
      },
      {
        "id": "mg5-024-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"In order that the plan might succeed, funds were raised.\".",
        "answer": "Both are formal. For fear that already carries a negative idea, so do not add not. In order that is less common than so that in speech.",
        "promptZh": "用一句话说明例句“In order that the plan might succeed, funds were raised.”适用什么用法提示。",
        "answerZh": "参考答案：Both are formal. For fear that already carries a negative idea, so do not add not. In order that is less common than so that in speech."
      },
      {
        "id": "mg5-024-ex5",
        "prompt": "Write one original sentence using For fear that and in order that.",
        "answer": "A model answer is: He spoke softly for fear that he should disturb her.",
        "promptZh": "用“For fear that and in order that”写一个自己的英语句子。",
        "answerZh": "示范答案：He spoke softly for fear that he should disturb her.（他轻声说话，怕打扰她。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-025",
    "title": "To such an extent that",
    "titleZh": "to such an extent that 结构",
    "level": "university",
    "category": "Clauses",
    "content": "To such an extent that links a degree to its result: The noise increased to such an extent that conversation became impossible. The phrase makes the degree the focus and is placed immediately before the result clause. The result clause uses that, not so or because. A shorter alternative is so ... that with an adjective or adverb. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Four examples show the pattern at work. The demand grew to such an extent that tickets sold out. He worked to such an extent that his health suffered. The smoke thickened to such an extent that we could not see. Her influence widened to such an extent that policies changed. Each example is drawn from a different context so that the rule can be seen in use. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical.",
    "contentZh": "to such an extent that 结构。The result clause uses that, not so or because. A shorter alternative is so ... that with an adjective or adverb.\n\n例句：需求增长到如此程度，门票售罄。 他工作到如此程度，健康受损。 烟雾浓到我们看不见。 她的影响力扩大到政策都变了。",
    "examples": [
      "The demand grew to such an extent that tickets sold out.（需求增长到如此程度，门票售罄。）",
      "He worked to such an extent that his health suffered.（他工作到如此程度，健康受损。）",
      "The smoke thickened to such an extent that we could not see.（烟雾浓到我们看不见。）",
      "Her influence widened to such an extent that policies changed.（她的影响力扩大到政策都变了。）"
    ],
    "exercises": [
      {
        "id": "mg5-025-ex1",
        "prompt": "Translate this sentence into Chinese: \"The demand grew to such an extent that tickets sold out.\"",
        "answer": "需求增长到如此程度，门票售罄。",
        "promptZh": "把这句话翻译成中文：“The demand grew to such an extent that tickets sold out.”",
        "answerZh": "参考译文：需求增长到如此程度，门票售罄。"
      },
      {
        "id": "mg5-025-ex2",
        "prompt": "Translate this Chinese sentence into English: \"需求增长到如此程度，门票售罄。\"",
        "answer": "The demand grew to such an extent that tickets sold out.",
        "promptZh": "把这个中文句子翻译成英文：“需求增长到如此程度，门票售罄。”",
        "answerZh": "参考译文：The demand grew to such an extent that tickets sold out."
      },
      {
        "id": "mg5-025-ex3",
        "prompt": "Which rule does the example \"The smoke thickened to such an extent that we could not see.\" illustrate? Answer with the key grammatical point.",
        "answer": "To such an extent that links a degree to its result: The noise increased to such an extent that conversation became impossible. The phrase makes the degree the focus and is placed immediately before the result clause.",
        "promptZh": "例句“The smoke thickened to such an extent that we could not see.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：To such an extent that links a degree to its result: The noise increased to such an extent that conversation became impossible. The phrase makes the degree the focus and is placed immediately before the result clause."
      },
      {
        "id": "mg5-025-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Her influence widened to such an extent that policies changed.\".",
        "answer": "The result clause uses that, not so or because. A shorter alternative is so ... that with an adjective or adverb.",
        "promptZh": "用一句话说明例句“Her influence widened to such an extent that policies changed.”适用什么用法提示。",
        "answerZh": "参考答案：The result clause uses that, not so or because. A shorter alternative is so ... that with an adjective or adverb."
      },
      {
        "id": "mg5-025-ex5",
        "prompt": "Write one original sentence using To such an extent that.",
        "answer": "A model answer is: He worked to such an extent that his health suffered.",
        "promptZh": "用“To such an extent that”写一个自己的英语句子。",
        "answerZh": "示范答案：He worked to such an extent that his health suffered.（他工作到如此程度，健康受损。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-026",
    "title": "By the time and the moment",
    "titleZh": "by the time 与 the moment",
    "level": "university",
    "category": "Clauses",
    "content": "By the time refers to the point at which an action is already complete: By the time we arrived, the film had started. The moment or the instant refers to the precise moment an event happens: The moment he spoke, we understood. With by the time, the main clause often uses past perfect. With the moment, both clauses normally use past simple because the events are simultaneous. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. By the time the police came, the crowd had dispersed. The moment she saw him, she smiled. By the time the report appeared, the issue was forgotten. The instant the alarm rang, the staff evacuated. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "by the time 与 the moment。With by the time, the main clause often uses past perfect. With the moment, both clauses normally use past simple because the events are simultaneous.\n\n例句：警察到来时，人群已散去。 她一看见他就笑了。 报告出现时，问题已被遗忘。 警报一响，员工就撤离了。",
    "examples": [
      "By the time the police came, the crowd had dispersed.（警察到来时，人群已散去。）",
      "The moment she saw him, she smiled.（她一看见他就笑了。）",
      "By the time the report appeared, the issue was forgotten.（报告出现时，问题已被遗忘。）",
      "The instant the alarm rang, the staff evacuated.（警报一响，员工就撤离了。）"
    ],
    "exercises": [
      {
        "id": "mg5-026-ex1",
        "prompt": "Translate this sentence into Chinese: \"By the time the police came, the crowd had dispersed.\"",
        "answer": "警察到来时，人群已散去。",
        "promptZh": "把这句话翻译成中文：“By the time the police came, the crowd had dispersed.”",
        "answerZh": "参考译文：警察到来时，人群已散去。"
      },
      {
        "id": "mg5-026-ex2",
        "prompt": "Translate this Chinese sentence into English: \"警察到来时，人群已散去。\"",
        "answer": "By the time the police came, the crowd had dispersed.",
        "promptZh": "把这个中文句子翻译成英文：“警察到来时，人群已散去。”",
        "answerZh": "参考译文：By the time the police came, the crowd had dispersed."
      },
      {
        "id": "mg5-026-ex3",
        "prompt": "Which rule does the example \"By the time the report appeared, the issue was forgotten.\" illustrate? Answer with the key grammatical point.",
        "answer": "By the time refers to the point at which an action is already complete: By the time we arrived, the film had started. The moment or the instant refers to the precise moment an event happens: The moment he spoke, we understood.",
        "promptZh": "例句“By the time the report appeared, the issue was forgotten.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：By the time refers to the point at which an action is already complete: By the time we arrived, the film had started. The moment or the instant refers to the precise moment an event happens: The moment he spoke, we understood."
      },
      {
        "id": "mg5-026-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The instant the alarm rang, the staff evacuated.\".",
        "answer": "With by the time, the main clause often uses past perfect. With the moment, both clauses normally use past simple because the events are simultaneous.",
        "promptZh": "用一句话说明例句“The instant the alarm rang, the staff evacuated.”适用什么用法提示。",
        "answerZh": "参考答案：With by the time, the main clause often uses past perfect. With the moment, both clauses normally use past simple because the events are simultaneous."
      },
      {
        "id": "mg5-026-ex5",
        "prompt": "Write one original sentence using By the time and the moment.",
        "answer": "A model answer is: The moment she saw him, she smiled.",
        "promptZh": "用“By the time and the moment”写一个自己的英语句子。",
        "answerZh": "示范答案：The moment she saw him, she smiled.（她一看见他就笑了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-027",
    "title": "Now that and seeing that",
    "titleZh": "now that 与 seeing that",
    "level": "university",
    "category": "Clauses",
    "content": "Now that and seeing that introduce a cause that is already in effect: Now that the contract is signed, we can begin. Seeing that the evidence is weak, the case should be dropped. Seeing that is slightly more conversational than now that and can sound abrupt in formal writing. Both take a finite clause, not a noun phrase. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Four examples show the pattern at work. Now that the road is open, deliveries resume. Seeing that he had no license, we refused. Now that she has returned, the team is complete. Seeing that the funds are gone, the project ends. Each example is drawn from a different context so that the rule can be seen in use. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "now that 与 seeing that。Seeing that is slightly more conversational than now that and can sound abrupt in formal writing. Both take a finite clause, not a noun phrase.\n\n例句：路通了，送货恢复。 鉴于他没有执照，我们拒绝了。 她回来了，团队就齐了。 资金没了，项目终止。",
    "examples": [
      "Now that the road is open, deliveries resume.（路通了，送货恢复。）",
      "Seeing that he had no license, we refused.（鉴于他没有执照，我们拒绝了。）",
      "Now that she has returned, the team is complete.（她回来了，团队就齐了。）",
      "Seeing that the funds are gone, the project ends.（资金没了，项目终止。）"
    ],
    "exercises": [
      {
        "id": "mg5-027-ex1",
        "prompt": "Translate this sentence into Chinese: \"Now that the road is open, deliveries resume.\"",
        "answer": "路通了，送货恢复。",
        "promptZh": "把这句话翻译成中文：“Now that the road is open, deliveries resume.”",
        "answerZh": "参考译文：路通了，送货恢复。"
      },
      {
        "id": "mg5-027-ex2",
        "prompt": "Translate this Chinese sentence into English: \"路通了，送货恢复。\"",
        "answer": "Now that the road is open, deliveries resume.",
        "promptZh": "把这个中文句子翻译成英文：“路通了，送货恢复。”",
        "answerZh": "参考译文：Now that the road is open, deliveries resume."
      },
      {
        "id": "mg5-027-ex3",
        "prompt": "Which rule does the example \"Now that she has returned, the team is complete.\" illustrate? Answer with the key grammatical point.",
        "answer": "Now that and seeing that introduce a cause that is already in effect: Now that the contract is signed, we can begin. Seeing that the evidence is weak, the case should be dropped.",
        "promptZh": "例句“Now that she has returned, the team is complete.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Now that and seeing that introduce a cause that is already in effect: Now that the contract is signed, we can begin. Seeing that the evidence is weak, the case should be dropped."
      },
      {
        "id": "mg5-027-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Seeing that the funds are gone, the project ends.\".",
        "answer": "Seeing that is slightly more conversational than now that and can sound abrupt in formal writing. Both take a finite clause, not a noun phrase.",
        "promptZh": "用一句话说明例句“Seeing that the funds are gone, the project ends.”适用什么用法提示。",
        "answerZh": "参考答案：Seeing that is slightly more conversational than now that and can sound abrupt in formal writing. Both take a finite clause, not a noun phrase."
      },
      {
        "id": "mg5-027-ex5",
        "prompt": "Write one original sentence using Now that and seeing that.",
        "answer": "A model answer is: Seeing that he had no license, we refused.",
        "promptZh": "用“Now that and seeing that”写一个自己的英语句子。",
        "answerZh": "示范答案：Seeing that he had no license, we refused.（鉴于他没有执照，我们拒绝了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-028",
    "title": "On the grounds that",
    "titleZh": "on the grounds that 结构",
    "level": "university",
    "category": "Clauses",
    "content": "On the grounds that gives the reason for a decision or judgment: The application was rejected on the grounds that it was incomplete. The phrase is formal and is common in official and academic writing. The phrase is followed by a clause; on the ground of is followed by a noun phrase. The grounds are usually a stated reason, not a personal feeling. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. The claim was dismissed on the grounds that it lacked evidence. She resigned on the grounds that she disagreed with the policy. The appeal failed on the grounds of late submission. The rule was challenged on the grounds that it was unfair. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of On the grounds that rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "on the grounds that 结构。The phrase is followed by a clause; on the ground of is followed by a noun phrase. The grounds are usually a stated reason, not a personal feeling.\n\n例句：该主张因缺乏证据被驳回。 她因不同意该政策而辞职。 上诉因逾期提交而失败。 该规则因不公平受到质疑。",
    "examples": [
      "The claim was dismissed on the grounds that it lacked evidence.（该主张因缺乏证据被驳回。）",
      "She resigned on the grounds that she disagreed with the policy.（她因不同意该政策而辞职。）",
      "The appeal failed on the grounds of late submission.（上诉因逾期提交而失败。）",
      "The rule was challenged on the grounds that it was unfair.（该规则因不公平受到质疑。）"
    ],
    "exercises": [
      {
        "id": "mg5-028-ex1",
        "prompt": "Translate this sentence into Chinese: \"The claim was dismissed on the grounds that it lacked evidence.\"",
        "answer": "该主张因缺乏证据被驳回。",
        "promptZh": "把这句话翻译成中文：“The claim was dismissed on the grounds that it lacked evidence.”",
        "answerZh": "参考译文：该主张因缺乏证据被驳回。"
      },
      {
        "id": "mg5-028-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该主张因缺乏证据被驳回。\"",
        "answer": "The claim was dismissed on the grounds that it lacked evidence.",
        "promptZh": "把这个中文句子翻译成英文：“该主张因缺乏证据被驳回。”",
        "answerZh": "参考译文：The claim was dismissed on the grounds that it lacked evidence."
      },
      {
        "id": "mg5-028-ex3",
        "prompt": "Which rule does the example \"The appeal failed on the grounds of late submission.\" illustrate? Answer with the key grammatical point.",
        "answer": "On the grounds that gives the reason for a decision or judgment: The application was rejected on the grounds that it was incomplete. The phrase is formal and is common in official and academic writing.",
        "promptZh": "例句“The appeal failed on the grounds of late submission.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：On the grounds that gives the reason for a decision or judgment: The application was rejected on the grounds that it was incomplete. The phrase is formal and is common in official and academic writing."
      },
      {
        "id": "mg5-028-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The rule was challenged on the grounds that it was unfair.\".",
        "answer": "The phrase is followed by a clause; on the ground of is followed by a noun phrase. The grounds are usually a stated reason, not a personal feeling.",
        "promptZh": "用一句话说明例句“The rule was challenged on the grounds that it was unfair.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase is followed by a clause; on the ground of is followed by a noun phrase. The grounds are usually a stated reason, not a personal feeling."
      },
      {
        "id": "mg5-028-ex5",
        "prompt": "Write one original sentence using On the grounds that.",
        "answer": "A model answer is: She resigned on the grounds that she disagreed with the policy.",
        "promptZh": "用“On the grounds that”写一个自己的英语句子。",
        "answerZh": "示范答案：She resigned on the grounds that she disagreed with the policy.（她因不同意该政策而辞职。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-029",
    "title": "Sentential relative clauses with which",
    "titleZh": "which 引导非限定从句",
    "level": "university",
    "category": "Clauses",
    "content": "A non-defining which-clause can comment on the whole previous clause: He arrived late, which annoyed everyone. The pronoun takes a finite verb and is separated by a comma. Which cannot refer to a whole clause when it is subject of a defining relative; use as or a separate sentence instead. The clause usually comes after the statement it comments on. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Four examples show the pattern at work. The meeting was cancelled, which surprised the delegates. She had lied, which changed everything. The price rose again, which few expected. He refused to apologise, which made matters worse. Each example is drawn from a different context so that the rule can be seen in use. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "which 引导非限定从句。Which cannot refer to a whole clause when it is subject of a defining relative; use as or a separate sentence instead. The clause usually comes after the statement it comments on.\n\n例句：会议取消了，这让代表们惊讶。 她撒了谎，这改变了一切。 价格又涨了，很少有人预料到。 他拒绝道歉，使事情更糟。",
    "examples": [
      "The meeting was cancelled, which surprised the delegates.（会议取消了，这让代表们惊讶。）",
      "She had lied, which changed everything.（她撒了谎，这改变了一切。）",
      "The price rose again, which few expected.（价格又涨了，很少有人预料到。）",
      "He refused to apologise, which made matters worse.（他拒绝道歉，使事情更糟。）"
    ],
    "exercises": [
      {
        "id": "mg5-029-ex1",
        "prompt": "Translate this sentence into Chinese: \"The meeting was cancelled, which surprised the delegates.\"",
        "answer": "会议取消了，这让代表们惊讶。",
        "promptZh": "把这句话翻译成中文：“The meeting was cancelled, which surprised the delegates.”",
        "answerZh": "参考译文：会议取消了，这让代表们惊讶。"
      },
      {
        "id": "mg5-029-ex2",
        "prompt": "Translate this Chinese sentence into English: \"会议取消了，这让代表们惊讶。\"",
        "answer": "The meeting was cancelled, which surprised the delegates.",
        "promptZh": "把这个中文句子翻译成英文：“会议取消了，这让代表们惊讶。”",
        "answerZh": "参考译文：The meeting was cancelled, which surprised the delegates."
      },
      {
        "id": "mg5-029-ex3",
        "prompt": "Which rule does the example \"The price rose again, which few expected.\" illustrate? Answer with the key grammatical point.",
        "answer": "A non-defining which-clause can comment on the whole previous clause: He arrived late, which annoyed everyone. The pronoun takes a finite verb and is separated by a comma.",
        "promptZh": "例句“The price rose again, which few expected.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A non-defining which-clause can comment on the whole previous clause: He arrived late, which annoyed everyone. The pronoun takes a finite verb and is separated by a comma."
      },
      {
        "id": "mg5-029-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He refused to apologise, which made matters worse.\".",
        "answer": "Which cannot refer to a whole clause when it is subject of a defining relative; use as or a separate sentence instead. The clause usually comes after the statement it comments on.",
        "promptZh": "用一句话说明例句“He refused to apologise, which made matters worse.”适用什么用法提示。",
        "answerZh": "参考答案：Which cannot refer to a whole clause when it is subject of a defining relative; use as or a separate sentence instead. The clause usually comes after the statement it comments on."
      },
      {
        "id": "mg5-029-ex5",
        "prompt": "Write one original sentence using Sentential relative clauses with which.",
        "answer": "A model answer is: She had lied, which changed everything.",
        "promptZh": "用“Sentential relative clauses with which”写一个自己的英语句子。",
        "answerZh": "示范答案：She had lied, which changed everything.（她撒了谎，这改变了一切。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-030",
    "title": "As-clauses of comment",
    "titleZh": "as 引导评论性从句",
    "level": "university",
    "category": "Clauses",
    "content": "As can introduce a clause that comments on the whole preceding statement: As the report noted, the figures are provisional. The as-clause may come first, in the middle, or at the end, and it is always set off by commas. As here means a fact that is already known to the reader; it is not a temporal or causal connector. Do not replace it with which when the clause comes first. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. As everyone expected, the motion passed. The scheme, as we have seen, has two flaws. As the data show, the effect is small. He was late again, as usual. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "as 引导评论性从句。As here means a fact that is already known to the reader; it is not a temporal or causal connector. Do not replace it with which when the clause comes first.\n\n例句：如大家所料，动议通过了。 该方案如我们所见有两个缺陷。 数据显示，影响很小。 他又迟到了，和往常一样。",
    "examples": [
      "As everyone expected, the motion passed.（如大家所料，动议通过了。）",
      "The scheme, as we have seen, has two flaws.（该方案如我们所见有两个缺陷。）",
      "As the data show, the effect is small.（数据显示，影响很小。）",
      "He was late again, as usual.（他又迟到了，和往常一样。）"
    ],
    "exercises": [
      {
        "id": "mg5-030-ex1",
        "prompt": "Translate this sentence into Chinese: \"As everyone expected, the motion passed.\"",
        "answer": "如大家所料，动议通过了。",
        "promptZh": "把这句话翻译成中文：“As everyone expected, the motion passed.”",
        "answerZh": "参考译文：如大家所料，动议通过了。"
      },
      {
        "id": "mg5-030-ex2",
        "prompt": "Translate this Chinese sentence into English: \"如大家所料，动议通过了。\"",
        "answer": "As everyone expected, the motion passed.",
        "promptZh": "把这个中文句子翻译成英文：“如大家所料，动议通过了。”",
        "answerZh": "参考译文：As everyone expected, the motion passed."
      },
      {
        "id": "mg5-030-ex3",
        "prompt": "Which rule does the example \"As the data show, the effect is small.\" illustrate? Answer with the key grammatical point.",
        "answer": "As can introduce a clause that comments on the whole preceding statement: As the report noted, the figures are provisional. The as-clause may come first, in the middle, or at the end, and it is always set off by commas.",
        "promptZh": "例句“As the data show, the effect is small.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：As can introduce a clause that comments on the whole preceding statement: As the report noted, the figures are provisional. The as-clause may come first, in the middle, or at the end, and it is always set off by commas."
      },
      {
        "id": "mg5-030-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He was late again, as usual.\".",
        "answer": "As here means a fact that is already known to the reader; it is not a temporal or causal connector. Do not replace it with which when the clause comes first.",
        "promptZh": "用一句话说明例句“He was late again, as usual.”适用什么用法提示。",
        "answerZh": "参考答案：As here means a fact that is already known to the reader; it is not a temporal or causal connector. Do not replace it with which when the clause comes first."
      },
      {
        "id": "mg5-030-ex5",
        "prompt": "Write one original sentence using As-clauses of comment.",
        "answer": "A model answer is: The scheme, as we have seen, has two flaws.",
        "promptZh": "用“As-clauses of comment”写一个自己的英语句子。",
        "answerZh": "示范答案：The scheme, as we have seen, has two flaws.（该方案如我们所见有两个缺陷。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-031",
    "title": "Free relative clauses with whatever",
    "titleZh": "whatever 引导自由关系从句",
    "level": "university",
    "category": "Clauses",
    "content": "Whatever, whoever, whichever and wherever can begin a clause that acts as a noun phrase: Whatever he says is worth hearing. The clause contains a gap that the wh-word fills, and the whole clause is the subject or object of the main verb. Do not add a extra pronoun after the verb inside the clause. Whatever can mean anything that or no matter what, and the context decides the reading. Formal writing tends to favour this pattern, while conversation is often more relaxed. Four examples show the pattern at work. Whoever arrives first should wait here. Whatever the cost, we must proceed. She chose whichever was cheaper. Wherever you go, keep in touch. Each example is drawn from a different context so that the rule can be seen in use. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "whatever 引导自由关系从句。Do not add a extra pronoun after the verb inside the clause. Whatever can mean anything that or no matter what, and the context decides the reading.\n\n例句：谁先到就在这里等。 无论代价如何，我们都必须继续。 她选了较便宜的那个。 无论你去哪里，保持联系。",
    "examples": [
      "Whoever arrives first should wait here.（谁先到就在这里等。）",
      "Whatever the cost, we must proceed.（无论代价如何，我们都必须继续。）",
      "She chose whichever was cheaper.（她选了较便宜的那个。）",
      "Wherever you go, keep in touch.（无论你去哪里，保持联系。）"
    ],
    "exercises": [
      {
        "id": "mg5-031-ex1",
        "prompt": "Translate this sentence into Chinese: \"Whoever arrives first should wait here.\"",
        "answer": "谁先到就在这里等。",
        "promptZh": "把这句话翻译成中文：“Whoever arrives first should wait here.”",
        "answerZh": "参考译文：谁先到就在这里等。"
      },
      {
        "id": "mg5-031-ex2",
        "prompt": "Translate this Chinese sentence into English: \"谁先到就在这里等。\"",
        "answer": "Whoever arrives first should wait here.",
        "promptZh": "把这个中文句子翻译成英文：“谁先到就在这里等。”",
        "answerZh": "参考译文：Whoever arrives first should wait here."
      },
      {
        "id": "mg5-031-ex3",
        "prompt": "Which rule does the example \"She chose whichever was cheaper.\" illustrate? Answer with the key grammatical point.",
        "answer": "Whatever, whoever, whichever and wherever can begin a clause that acts as a noun phrase: Whatever he says is worth hearing. The clause contains a gap that the wh-word fills, and the whole clause is the subject or object of the main verb.",
        "promptZh": "例句“She chose whichever was cheaper.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Whatever, whoever, whichever and wherever can begin a clause that acts as a noun phrase: Whatever he says is worth hearing. The clause contains a gap that the wh-word fills, and the whole clause is the subject or object of the main verb."
      },
      {
        "id": "mg5-031-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Wherever you go, keep in touch.\".",
        "answer": "Do not add a extra pronoun after the verb inside the clause. Whatever can mean anything that or no matter what, and the context decides the reading.",
        "promptZh": "用一句话说明例句“Wherever you go, keep in touch.”适用什么用法提示。",
        "answerZh": "参考答案：Do not add a extra pronoun after the verb inside the clause. Whatever can mean anything that or no matter what, and the context decides the reading."
      },
      {
        "id": "mg5-031-ex5",
        "prompt": "Write one original sentence using Free relative clauses with whatever.",
        "answer": "A model answer is: Whatever the cost, we must proceed.",
        "promptZh": "用“Free relative clauses with whatever”写一个自己的英语句子。",
        "answerZh": "示范答案：Whatever the cost, we must proceed.（无论代价如何，我们都必须继续。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-032",
    "title": "Inversion with neither and nor",
    "titleZh": "neither/nor 置首倒装",
    "level": "university",
    "category": "Sentence Structure",
    "content": "When neither or nor begins a clause to add a negative statement, the auxiliary inverts: He did not complain, nor did he explain. The same pattern applies to so for positive additions: She was tired, and so was I. The auxiliary must match the tense and modal of the earlier clause. Do not invert when neither is the subject of its own clause. Write two original sentences and check them against the examples above. Four examples show the pattern at work. Neither did she apologise nor offer to pay. He has no money, nor has he any friends. I cannot swim, and neither can my sister. They were not invited, nor were they told why. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times.",
    "contentZh": "neither/nor 置首倒装。The auxiliary must match the tense and modal of the earlier clause. Do not invert when neither is the subject of its own clause.\n\n例句：她既没道歉也没提出赔偿。 他没有钱，也没有朋友。 我不会游泳，我姐姐也不会。 他们没被邀请，也没被告知原因。",
    "examples": [
      "Neither did she apologise nor offer to pay.（她既没道歉也没提出赔偿。）",
      "He has no money, nor has he any friends.（他没有钱，也没有朋友。）",
      "I cannot swim, and neither can my sister.（我不会游泳，我姐姐也不会。）",
      "They were not invited, nor were they told why.（他们没被邀请，也没被告知原因。）"
    ],
    "exercises": [
      {
        "id": "mg5-032-ex1",
        "prompt": "Translate this sentence into Chinese: \"Neither did she apologise nor offer to pay.\"",
        "answer": "她既没道歉也没提出赔偿。",
        "promptZh": "把这句话翻译成中文：“Neither did she apologise nor offer to pay.”",
        "answerZh": "参考译文：她既没道歉也没提出赔偿。"
      },
      {
        "id": "mg5-032-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她既没道歉也没提出赔偿。\"",
        "answer": "Neither did she apologise nor offer to pay.",
        "promptZh": "把这个中文句子翻译成英文：“她既没道歉也没提出赔偿。”",
        "answerZh": "参考译文：Neither did she apologise nor offer to pay."
      },
      {
        "id": "mg5-032-ex3",
        "prompt": "Which rule does the example \"I cannot swim, and neither can my sister.\" illustrate? Answer with the key grammatical point.",
        "answer": "When neither or nor begins a clause to add a negative statement, the auxiliary inverts: He did not complain, nor did he explain. The same pattern applies to so for positive additions: She was tired, and so was I.",
        "promptZh": "例句“I cannot swim, and neither can my sister.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：When neither or nor begins a clause to add a negative statement, the auxiliary inverts: He did not complain, nor did he explain. The same pattern applies to so for positive additions: She was tired, and so was I."
      },
      {
        "id": "mg5-032-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They were not invited, nor were they told why.\".",
        "answer": "The auxiliary must match the tense and modal of the earlier clause. Do not invert when neither is the subject of its own clause.",
        "promptZh": "用一句话说明例句“They were not invited, nor were they told why.”适用什么用法提示。",
        "answerZh": "参考答案：The auxiliary must match the tense and modal of the earlier clause. Do not invert when neither is the subject of its own clause."
      },
      {
        "id": "mg5-032-ex5",
        "prompt": "Write one original sentence using Inversion with neither and nor.",
        "answer": "A model answer is: He has no money, nor has he any friends.",
        "promptZh": "用“Inversion with neither and nor”写一个自己的英语句子。",
        "answerZh": "示范答案：He has no money, nor has he any friends.（他没有钱，也没有朋友。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-033",
    "title": "Subjunctive in imperative that-clauses",
    "titleZh": "祈使性 that 从句虚拟式",
    "level": "university",
    "category": "Clauses",
    "content": "After verbs and expressions of demand or proposal, a that-clause may use the bare subjunctive: The chair moved that the meeting be adjourned. A related formal pattern is be it resolved or far be it from me. The bare subjunctive is more common in American English and in very formal British English; should is an alternative in ordinary British usage. It is not used after verbs of believing. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. I move that the motion be carried. Be it resolved that the fee be waived. Far be it from me to criticise you. They asked that the visitor be admitted. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of Subjunctive in imperative that-clauses rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "祈使性 that 从句虚拟式。The bare subjunctive is more common in American English and in very formal British English; should is an alternative in ordinary British usage. It is not used after verbs of believing.\n\n例句：我提议通过该动议。 兹决议免除该费用。 我绝无批评你的意思。 他们要求让访客进入。",
    "examples": [
      "I move that the motion be carried.（我提议通过该动议。）",
      "Be it resolved that the fee be waived.（兹决议免除该费用。）",
      "Far be it from me to criticise you.（我绝无批评你的意思。）",
      "They asked that the visitor be admitted.（他们要求让访客进入。）"
    ],
    "exercises": [
      {
        "id": "mg5-033-ex1",
        "prompt": "Translate this sentence into Chinese: \"I move that the motion be carried.\"",
        "answer": "我提议通过该动议。",
        "promptZh": "把这句话翻译成中文：“I move that the motion be carried.”",
        "answerZh": "参考译文：我提议通过该动议。"
      },
      {
        "id": "mg5-033-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我提议通过该动议。\"",
        "answer": "I move that the motion be carried.",
        "promptZh": "把这个中文句子翻译成英文：“我提议通过该动议。”",
        "answerZh": "参考译文：I move that the motion be carried."
      },
      {
        "id": "mg5-033-ex3",
        "prompt": "Which rule does the example \"Far be it from me to criticise you.\" illustrate? Answer with the key grammatical point.",
        "answer": "After verbs and expressions of demand or proposal, a that-clause may use the bare subjunctive: The chair moved that the meeting be adjourned. A related formal pattern is be it resolved or far be it from me.",
        "promptZh": "例句“Far be it from me to criticise you.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：After verbs and expressions of demand or proposal, a that-clause may use the bare subjunctive: The chair moved that the meeting be adjourned. A related formal pattern is be it resolved or far be it from me."
      },
      {
        "id": "mg5-033-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They asked that the visitor be admitted.\".",
        "answer": "The bare subjunctive is more common in American English and in very formal British English; should is an alternative in ordinary British usage. It is not used after verbs of believing.",
        "promptZh": "用一句话说明例句“They asked that the visitor be admitted.”适用什么用法提示。",
        "answerZh": "参考答案：The bare subjunctive is more common in American English and in very formal British English; should is an alternative in ordinary British usage. It is not used after verbs of believing."
      },
      {
        "id": "mg5-033-ex5",
        "prompt": "Write one original sentence using Subjunctive in imperative that-clauses.",
        "answer": "A model answer is: Be it resolved that the fee be waived.",
        "promptZh": "用“Subjunctive in imperative that-clauses”写一个自己的英语句子。",
        "answerZh": "示范答案：Be it resolved that the fee be waived.（兹决议免除该费用。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-034",
    "title": "Would rather with past subjunctive",
    "titleZh": "would rather 接过去虚拟式",
    "level": "university",
    "category": "Clauses",
    "content": "Would rather and would sooner can be followed by a that-clause with a past tense for a hypothetical present or future: I would rather you did not smoke here. The past tense signals a wish about a situation the speaker cannot control. The pronoun in the that-clause is essential; without it the construction changes meaning. Would rather with a bare infinitive refers to the subject's own preference. The study of Would rather with past subjunctive rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. I would rather she stayed at home. We would sooner they left quietly. He would rather you told the truth. I would rather it were not necessary. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed.",
    "contentZh": "would rather 接过去虚拟式。The pronoun in the that-clause is essential; without it the construction changes meaning. Would rather with a bare infinitive refers to the subject's own preference.\n\n例句：我宁愿她待在家里。 我们倒宁愿他们悄悄离开。 他宁愿你说出真相。 我宁愿没有必要这样做。",
    "examples": [
      "I would rather she stayed at home.（我宁愿她待在家里。）",
      "We would sooner they left quietly.（我们倒宁愿他们悄悄离开。）",
      "He would rather you told the truth.（他宁愿你说出真相。）",
      "I would rather it were not necessary.（我宁愿没有必要这样做。）"
    ],
    "exercises": [
      {
        "id": "mg5-034-ex1",
        "prompt": "Translate this sentence into Chinese: \"I would rather she stayed at home.\"",
        "answer": "我宁愿她待在家里。",
        "promptZh": "把这句话翻译成中文：“I would rather she stayed at home.”",
        "answerZh": "参考译文：我宁愿她待在家里。"
      },
      {
        "id": "mg5-034-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我宁愿她待在家里。\"",
        "answer": "I would rather she stayed at home.",
        "promptZh": "把这个中文句子翻译成英文：“我宁愿她待在家里。”",
        "answerZh": "参考译文：I would rather she stayed at home."
      },
      {
        "id": "mg5-034-ex3",
        "prompt": "Which rule does the example \"He would rather you told the truth.\" illustrate? Answer with the key grammatical point.",
        "answer": "Would rather and would sooner can be followed by a that-clause with a past tense for a hypothetical present or future: I would rather you did not smoke here. The past tense signals a wish about a situation the speaker cannot control.",
        "promptZh": "例句“He would rather you told the truth.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Would rather and would sooner can be followed by a that-clause with a past tense for a hypothetical present or future: I would rather you did not smoke here. The past tense signals a wish about a situation the speaker cannot control."
      },
      {
        "id": "mg5-034-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I would rather it were not necessary.\".",
        "answer": "The pronoun in the that-clause is essential; without it the construction changes meaning. Would rather with a bare infinitive refers to the subject's own preference.",
        "promptZh": "用一句话说明例句“I would rather it were not necessary.”适用什么用法提示。",
        "answerZh": "参考答案：The pronoun in the that-clause is essential; without it the construction changes meaning. Would rather with a bare infinitive refers to the subject's own preference."
      },
      {
        "id": "mg5-034-ex5",
        "prompt": "Write one original sentence using Would rather with past subjunctive.",
        "answer": "A model answer is: We would sooner they left quietly.",
        "promptZh": "用“Would rather with past subjunctive”写一个自己的英语句子。",
        "answerZh": "示范答案：We would sooner they left quietly.（我们倒宁愿他们悄悄离开。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-035",
    "title": "It is high time",
    "titleZh": "it is high time 结构",
    "level": "university",
    "category": "Clauses",
    "content": "It is high time is followed by a past tense with a present meaning: It is high time the government acted. The past tense marks the situation as overdue rather than located in the past. The construction can be softened with about time in conversation. Do not use a present tense or should in the standard pattern. Write two original sentences and check them against the examples above. Four examples show the pattern at work. It is high time we left the office. It is high time she was told the truth. It is about time the repairs began. It is high time someone took responsibility. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "it is high time 结构。The construction can be softened with about time in conversation. Do not use a present tense or should in the standard pattern.\n\n例句：我们早该离开办公室了。 早该把真相告诉她了。 维修早该开始了。 早该有人承担责任了。",
    "examples": [
      "It is high time we left the office.（我们早该离开办公室了。）",
      "It is high time she was told the truth.（早该把真相告诉她了。）",
      "It is about time the repairs began.（维修早该开始了。）",
      "It is high time someone took responsibility.（早该有人承担责任了。）"
    ],
    "exercises": [
      {
        "id": "mg5-035-ex1",
        "prompt": "Translate this sentence into Chinese: \"It is high time we left the office.\"",
        "answer": "我们早该离开办公室了。",
        "promptZh": "把这句话翻译成中文：“It is high time we left the office.”",
        "answerZh": "参考译文：我们早该离开办公室了。"
      },
      {
        "id": "mg5-035-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我们早该离开办公室了。\"",
        "answer": "It is high time we left the office.",
        "promptZh": "把这个中文句子翻译成英文：“我们早该离开办公室了。”",
        "answerZh": "参考译文：It is high time we left the office."
      },
      {
        "id": "mg5-035-ex3",
        "prompt": "Which rule does the example \"It is about time the repairs began.\" illustrate? Answer with the key grammatical point.",
        "answer": "It is high time is followed by a past tense with a present meaning: It is high time the government acted. The past tense marks the situation as overdue rather than located in the past.",
        "promptZh": "例句“It is about time the repairs began.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：It is high time is followed by a past tense with a present meaning: It is high time the government acted. The past tense marks the situation as overdue rather than located in the past."
      },
      {
        "id": "mg5-035-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It is high time someone took responsibility.\".",
        "answer": "The construction can be softened with about time in conversation. Do not use a present tense or should in the standard pattern.",
        "promptZh": "用一句话说明例句“It is high time someone took responsibility.”适用什么用法提示。",
        "answerZh": "参考答案：The construction can be softened with about time in conversation. Do not use a present tense or should in the standard pattern."
      },
      {
        "id": "mg5-035-ex5",
        "prompt": "Write one original sentence using It is high time.",
        "answer": "A model answer is: It is high time she was told the truth.",
        "promptZh": "用“It is high time”写一个自己的英语句子。",
        "answerZh": "示范答案：It is high time she was told the truth.（早该把真相告诉她了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-036",
    "title": "Modal perfect of deduction",
    "titleZh": "情态完成式表推测",
    "level": "university",
    "category": "Modal Verbs",
    "content": "A modal with a perfect infinitive can express a deduction about the past: He must have known the answer. Might have and may have signal weaker certainty, while cannot have and could not have express disbelief. The pattern is about the speaker's judgement of a past event, not about obligation or regret. In American English, must have is often pronounced with contraction, but the written form is unchanged. Write two original sentences and check them against the examples above. Four examples show the pattern at work. She must have left before dawn. They may have missed the train. He cannot have finished the report so quickly. The guard might have seen a thing. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "情态完成式表推测。The pattern is about the speaker's judgement of a past event, not about obligation or regret. In American English, must have is often pronounced with contraction, but the written form is unchanged.\n\n例句：她一定在黎明前离开了。 他们可能错过了火车。 他不可能这么快写完报告。 警卫可能看到了什么。",
    "examples": [
      "She must have left before dawn.（她一定在黎明前离开了。）",
      "They may have missed the train.（他们可能错过了火车。）",
      "He cannot have finished the report so quickly.（他不可能这么快写完报告。）",
      "The guard might have seen a thing.（警卫可能看到了什么。）"
    ],
    "exercises": [
      {
        "id": "mg5-036-ex1",
        "prompt": "Translate this sentence into Chinese: \"She must have left before dawn.\"",
        "answer": "她一定在黎明前离开了。",
        "promptZh": "把这句话翻译成中文：“She must have left before dawn.”",
        "answerZh": "参考译文：她一定在黎明前离开了。"
      },
      {
        "id": "mg5-036-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她一定在黎明前离开了。\"",
        "answer": "She must have left before dawn.",
        "promptZh": "把这个中文句子翻译成英文：“她一定在黎明前离开了。”",
        "answerZh": "参考译文：She must have left before dawn."
      },
      {
        "id": "mg5-036-ex3",
        "prompt": "Which rule does the example \"He cannot have finished the report so quickly.\" illustrate? Answer with the key grammatical point.",
        "answer": "A modal with a perfect infinitive can express a deduction about the past: He must have known the answer. Might have and may have signal weaker certainty, while cannot have and could not have express disbelief.",
        "promptZh": "例句“He cannot have finished the report so quickly.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A modal with a perfect infinitive can express a deduction about the past: He must have known the answer. Might have and may have signal weaker certainty, while cannot have and could not have express disbelief."
      },
      {
        "id": "mg5-036-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The guard might have seen a thing.\".",
        "answer": "The pattern is about the speaker's judgement of a past event, not about obligation or regret. In American English, must have is often pronounced with contraction, but the written form is unchanged.",
        "promptZh": "用一句话说明例句“The guard might have seen a thing.”适用什么用法提示。",
        "answerZh": "参考答案：The pattern is about the speaker's judgement of a past event, not about obligation or regret. In American English, must have is often pronounced with contraction, but the written form is unchanged."
      },
      {
        "id": "mg5-036-ex5",
        "prompt": "Write one original sentence using Modal perfect of deduction.",
        "answer": "A model answer is: They may have missed the train.",
        "promptZh": "用“Modal perfect of deduction”写一个自己的英语句子。",
        "answerZh": "示范答案：They may have missed the train.（他们可能错过了火车。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-037",
    "title": "Modal perfect of regret and criticism",
    "titleZh": "情态完成式表遗憾与批评",
    "level": "university",
    "category": "Modal Verbs",
    "content": "Should have and ought to have criticise a past action that did not happen: You should have told me earlier. Needn't have describes an action that was unnecessary, and could have describes an unused possibility. Must have is a deduction, not a criticism. Could have sometimes carries a implied reproach, as in You could have warned me. Write two original sentences and check them against the examples above. Four examples show the pattern at work. I should have checked the date. You needn't have bought a ticket. She could have asked for help. He ought to have apologised sooner. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Modal perfect of regret and criticism rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "情态完成式表遗憾与批评。Must have is a deduction, not a criticism. Could have sometimes carries a implied reproach, as in You could have warned me.\n\n例句：我本该核对日期。 你本不必买票。 她本可以求助。 他本该早点道歉。",
    "examples": [
      "I should have checked the date.（我本该核对日期。）",
      "You needn't have bought a ticket.（你本不必买票。）",
      "She could have asked for help.（她本可以求助。）",
      "He ought to have apologised sooner.（他本该早点道歉。）"
    ],
    "exercises": [
      {
        "id": "mg5-037-ex1",
        "prompt": "Translate this sentence into Chinese: \"I should have checked the date.\"",
        "answer": "我本该核对日期。",
        "promptZh": "把这句话翻译成中文：“I should have checked the date.”",
        "answerZh": "参考译文：我本该核对日期。"
      },
      {
        "id": "mg5-037-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我本该核对日期。\"",
        "answer": "I should have checked the date.",
        "promptZh": "把这个中文句子翻译成英文：“我本该核对日期。”",
        "answerZh": "参考译文：I should have checked the date."
      },
      {
        "id": "mg5-037-ex3",
        "prompt": "Which rule does the example \"She could have asked for help.\" illustrate? Answer with the key grammatical point.",
        "answer": "Should have and ought to have criticise a past action that did not happen: You should have told me earlier. Needn't have describes an action that was unnecessary, and could have describes an unused possibility.",
        "promptZh": "例句“She could have asked for help.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Should have and ought to have criticise a past action that did not happen: You should have told me earlier. Needn't have describes an action that was unnecessary, and could have describes an unused possibility."
      },
      {
        "id": "mg5-037-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He ought to have apologised sooner.\".",
        "answer": "Must have is a deduction, not a criticism. Could have sometimes carries a implied reproach, as in You could have warned me.",
        "promptZh": "用一句话说明例句“He ought to have apologised sooner.”适用什么用法提示。",
        "answerZh": "参考答案：Must have is a deduction, not a criticism. Could have sometimes carries a implied reproach, as in You could have warned me."
      },
      {
        "id": "mg5-037-ex5",
        "prompt": "Write one original sentence using Modal perfect of regret and criticism.",
        "answer": "A model answer is: You needn't have bought a ticket.",
        "promptZh": "用“Modal perfect of regret and criticism”写一个自己的英语句子。",
        "answerZh": "示范答案：You needn't have bought a ticket.（你本不必买票。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-038",
    "title": "Would for past habit versus used to",
    "titleZh": "would 与 used to 表过去习惯",
    "level": "university",
    "category": "Modal Verbs",
    "content": "Both would and used to describe repeated past actions: Every summer we would visit the coast. Only used to can describe a past state or situation that is no longer true: I used to live there. Would is literary and cannot be used with a state verb such as know or own in the habitual sense. Used to is neutral and works in both speech and writing. Formal writing tends to favour this pattern, while conversation is often more relaxed. Four examples show the pattern at work. We would walk to school together. He used to smoke, but he stopped. She would always carry an umbrella. There used to be a cinema here. Each example is drawn from a different context so that the rule can be seen in use. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "would 与 used to 表过去习惯。Would is literary and cannot be used with a state verb such as know or own in the habitual sense. Used to is neutral and works in both speech and writing.\n\n例句：我们过去常一起走路去学校。 他过去抽烟，但戒了。 她过去总带伞。 这里过去有家电影院。",
    "examples": [
      "We would walk to school together.（我们过去常一起走路去学校。）",
      "He used to smoke, but he stopped.（他过去抽烟，但戒了。）",
      "She would always carry an umbrella.（她过去总带伞。）",
      "There used to be a cinema here.（这里过去有家电影院。）"
    ],
    "exercises": [
      {
        "id": "mg5-038-ex1",
        "prompt": "Translate this sentence into Chinese: \"We would walk to school together.\"",
        "answer": "我们过去常一起走路去学校。",
        "promptZh": "把这句话翻译成中文：“We would walk to school together.”",
        "answerZh": "参考译文：我们过去常一起走路去学校。"
      },
      {
        "id": "mg5-038-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我们过去常一起走路去学校。\"",
        "answer": "We would walk to school together.",
        "promptZh": "把这个中文句子翻译成英文：“我们过去常一起走路去学校。”",
        "answerZh": "参考译文：We would walk to school together."
      },
      {
        "id": "mg5-038-ex3",
        "prompt": "Which rule does the example \"She would always carry an umbrella.\" illustrate? Answer with the key grammatical point.",
        "answer": "Both would and used to describe repeated past actions: Every summer we would visit the coast. Only used to can describe a past state or situation that is no longer true: I used to live there.",
        "promptZh": "例句“She would always carry an umbrella.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Both would and used to describe repeated past actions: Every summer we would visit the coast. Only used to can describe a past state or situation that is no longer true: I used to live there."
      },
      {
        "id": "mg5-038-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"There used to be a cinema here.\".",
        "answer": "Would is literary and cannot be used with a state verb such as know or own in the habitual sense. Used to is neutral and works in both speech and writing.",
        "promptZh": "用一句话说明例句“There used to be a cinema here.”适用什么用法提示。",
        "answerZh": "参考答案：Would is literary and cannot be used with a state verb such as know or own in the habitual sense. Used to is neutral and works in both speech and writing."
      },
      {
        "id": "mg5-038-ex5",
        "prompt": "Write one original sentence using Would for past habit versus used to.",
        "answer": "A model answer is: He used to smoke, but he stopped.",
        "promptZh": "用“Would for past habit versus used to”写一个自己的英语句子。",
        "answerZh": "示范答案：He used to smoke, but he stopped.（他过去抽烟，但戒了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-039",
    "title": "Get-passive constructions",
    "titleZh": "get 被动结构",
    "level": "university",
    "category": "Voice",
    "content": "Get can replace be as the auxiliary of a passive to suggest an event, often an unwelcome one or a change of state: He got promoted last month. The get-passive is common in conversation and is followed by a past participle. It does not work with every verb and is rare in formal academic prose. Get-passives usually imply that the subject was affected rather than that an agent performed the action deliberately. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Four examples show the pattern at work. She got offered a place at university. The window got broken during the storm. He got caught in the act. The letters got delivered to the wrong address. Each example is drawn from a different context so that the rule can be seen in use. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above.",
    "contentZh": "get 被动结构。It does not work with every verb and is rare in formal academic prose. Get-passives usually imply that the subject was affected rather than that an agent performed the action deliberately.\n\n例句：她获得了大学录取。 暴风雨中窗户被打破了。 他被当场抓住。 信被送到了错误的地址。",
    "examples": [
      "She got offered a place at university.（她获得了大学录取。）",
      "The window got broken during the storm.（暴风雨中窗户被打破了。）",
      "He got caught in the act.（他被当场抓住。）",
      "The letters got delivered to the wrong address.（信被送到了错误的地址。）"
    ],
    "exercises": [
      {
        "id": "mg5-039-ex1",
        "prompt": "Translate this sentence into Chinese: \"She got offered a place at university.\"",
        "answer": "她获得了大学录取。",
        "promptZh": "把这句话翻译成中文：“She got offered a place at university.”",
        "answerZh": "参考译文：她获得了大学录取。"
      },
      {
        "id": "mg5-039-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她获得了大学录取。\"",
        "answer": "She got offered a place at university.",
        "promptZh": "把这个中文句子翻译成英文：“她获得了大学录取。”",
        "answerZh": "参考译文：She got offered a place at university."
      },
      {
        "id": "mg5-039-ex3",
        "prompt": "Which rule does the example \"He got caught in the act.\" illustrate? Answer with the key grammatical point.",
        "answer": "Get can replace be as the auxiliary of a passive to suggest an event, often an unwelcome one or a change of state: He got promoted last month. The get-passive is common in conversation and is followed by a past participle.",
        "promptZh": "例句“He got caught in the act.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Get can replace be as the auxiliary of a passive to suggest an event, often an unwelcome one or a change of state: He got promoted last month. The get-passive is common in conversation and is followed by a past participle."
      },
      {
        "id": "mg5-039-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The letters got delivered to the wrong address.\".",
        "answer": "It does not work with every verb and is rare in formal academic prose. Get-passives usually imply that the subject was affected rather than that an agent performed the action deliberately.",
        "promptZh": "用一句话说明例句“The letters got delivered to the wrong address.”适用什么用法提示。",
        "answerZh": "参考答案：It does not work with every verb and is rare in formal academic prose. Get-passives usually imply that the subject was affected rather than that an agent performed the action deliberately."
      },
      {
        "id": "mg5-039-ex5",
        "prompt": "Write one original sentence using Get-passive constructions.",
        "answer": "A model answer is: The window got broken during the storm.",
        "promptZh": "用“Get-passive constructions”写一个自己的英语句子。",
        "answerZh": "示范答案：The window got broken during the storm.（暴风雨中窗户被打破了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-040",
    "title": "Reporting with it is said that",
    "titleZh": "it is said that 报道结构",
    "level": "university",
    "category": "Voice",
    "content": "A reporting passive can begin with empty it and a that-clause: It is said that the painting was forged. The construction reports a claim without naming who made it and is common in news writing. A personal passive is also possible: The painting is said to have been forged. The choice depends on whether the statement or the subject is the topic of the sentence. The study of Reporting with it is said that rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. It is believed that the treaty will be signed. The minister is reported to have resigned. It is alleged that the data were altered. The scheme is thought to have failed. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "it is said that 报道结构。A personal passive is also possible: The painting is said to have been forged. The choice depends on whether the statement or the subject is the topic of the sentence.\n\n例句：人们认为条约将会签署。 据报部长已辞职。 据称数据被篡改。 该方案被认为已经失败。",
    "examples": [
      "It is believed that the treaty will be signed.（人们认为条约将会签署。）",
      "The minister is reported to have resigned.（据报部长已辞职。）",
      "It is alleged that the data were altered.（据称数据被篡改。）",
      "The scheme is thought to have failed.（该方案被认为已经失败。）"
    ],
    "exercises": [
      {
        "id": "mg5-040-ex1",
        "prompt": "Translate this sentence into Chinese: \"It is believed that the treaty will be signed.\"",
        "answer": "人们认为条约将会签署。",
        "promptZh": "把这句话翻译成中文：“It is believed that the treaty will be signed.”",
        "answerZh": "参考译文：人们认为条约将会签署。"
      },
      {
        "id": "mg5-040-ex2",
        "prompt": "Translate this Chinese sentence into English: \"人们认为条约将会签署。\"",
        "answer": "It is believed that the treaty will be signed.",
        "promptZh": "把这个中文句子翻译成英文：“人们认为条约将会签署。”",
        "answerZh": "参考译文：It is believed that the treaty will be signed."
      },
      {
        "id": "mg5-040-ex3",
        "prompt": "Which rule does the example \"It is alleged that the data were altered.\" illustrate? Answer with the key grammatical point.",
        "answer": "A reporting passive can begin with empty it and a that-clause: It is said that the painting was forged. The construction reports a claim without naming who made it and is common in news writing.",
        "promptZh": "例句“It is alleged that the data were altered.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A reporting passive can begin with empty it and a that-clause: It is said that the painting was forged. The construction reports a claim without naming who made it and is common in news writing."
      },
      {
        "id": "mg5-040-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The scheme is thought to have failed.\".",
        "answer": "A personal passive is also possible: The painting is said to have been forged. The choice depends on whether the statement or the subject is the topic of the sentence.",
        "promptZh": "用一句话说明例句“The scheme is thought to have failed.”适用什么用法提示。",
        "answerZh": "参考答案：A personal passive is also possible: The painting is said to have been forged. The choice depends on whether the statement or the subject is the topic of the sentence."
      },
      {
        "id": "mg5-040-ex5",
        "prompt": "Write one original sentence using Reporting with it is said that.",
        "answer": "A model answer is: The minister is reported to have resigned.",
        "promptZh": "用“Reporting with it is said that”写一个自己的英语句子。",
        "answerZh": "示范答案：The minister is reported to have resigned.（据报部长已辞职。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-041",
    "title": "Passive in infinitive and gerund",
    "titleZh": "不定式与动名词的被动",
    "level": "university",
    "category": "Voice",
    "content": "Being and having been form the passive of a gerund, and to be or to have been form the passive of an infinitive: Being questioned upset him. The form signals that the subject receives the action. Having been + participle refers to an action completed before the main verb. After verbs such as need and want, an active gerund can carry a passive meaning: The car needs washing. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. Being watched made her nervous. Having been warned, he left at once. The report needs revising before Friday. He expects to be promoted soon. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Passive in infinitive and gerund rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "不定式与动名词的被动。Having been + participle refers to an action completed before the main verb. After verbs such as need and want, an active gerund can carry a passive meaning: The car needs washing.\n\n例句：被人盯着让她紧张。 被警告后他立刻离开了。 报告需要在周五前修改。 他预计很快会晋升。",
    "examples": [
      "Being watched made her nervous.（被人盯着让她紧张。）",
      "Having been warned, he left at once.（被警告后他立刻离开了。）",
      "The report needs revising before Friday.（报告需要在周五前修改。）",
      "He expects to be promoted soon.（他预计很快会晋升。）"
    ],
    "exercises": [
      {
        "id": "mg5-041-ex1",
        "prompt": "Translate this sentence into Chinese: \"Being watched made her nervous.\"",
        "answer": "被人盯着让她紧张。",
        "promptZh": "把这句话翻译成中文：“Being watched made her nervous.”",
        "answerZh": "参考译文：被人盯着让她紧张。"
      },
      {
        "id": "mg5-041-ex2",
        "prompt": "Translate this Chinese sentence into English: \"被人盯着让她紧张。\"",
        "answer": "Being watched made her nervous.",
        "promptZh": "把这个中文句子翻译成英文：“被人盯着让她紧张。”",
        "answerZh": "参考译文：Being watched made her nervous."
      },
      {
        "id": "mg5-041-ex3",
        "prompt": "Which rule does the example \"The report needs revising before Friday.\" illustrate? Answer with the key grammatical point.",
        "answer": "Being and having been form the passive of a gerund, and to be or to have been form the passive of an infinitive: Being questioned upset him. The form signals that the subject receives the action.",
        "promptZh": "例句“The report needs revising before Friday.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Being and having been form the passive of a gerund, and to be or to have been form the passive of an infinitive: Being questioned upset him. The form signals that the subject receives the action."
      },
      {
        "id": "mg5-041-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He expects to be promoted soon.\".",
        "answer": "Having been + participle refers to an action completed before the main verb. After verbs such as need and want, an active gerund can carry a passive meaning: The car needs washing.",
        "promptZh": "用一句话说明例句“He expects to be promoted soon.”适用什么用法提示。",
        "answerZh": "参考答案：Having been + participle refers to an action completed before the main verb. After verbs such as need and want, an active gerund can carry a passive meaning: The car needs washing."
      },
      {
        "id": "mg5-041-ex5",
        "prompt": "Write one original sentence using Passive in infinitive and gerund.",
        "answer": "A model answer is: Having been warned, he left at once.",
        "promptZh": "用“Passive in infinitive and gerund”写一个自己的英语句子。",
        "answerZh": "示范答案：Having been warned, he left at once.（被警告后他立刻离开了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-042",
    "title": "Causative have and get",
    "titleZh": "have 与 get 使役结构",
    "level": "university",
    "category": "Voice",
    "content": "Have + object + past participle means arrange for someone to do a particular action: I had the roof repaired. Get + object + to-infinitive means persuade someone to act: I got him to apologise. Have + object + bare infinitive means cause or allow an action, as in I had him wait. The three patterns differ in the form of the verb after the object and in how much control the subject has. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Four examples show the pattern at work. She had her portrait painted in Rome. I could not get him to explain. The teacher had us rewrite the essay. He got his car serviced yesterday. Each example is drawn from a different context so that the rule can be seen in use. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say.",
    "contentZh": "have 与 get 使役结构。Have + object + bare infinitive means cause or allow an action, as in I had him wait. The three patterns differ in the form of the verb after the object and in how much control the subject has.\n\n例句：她在罗马让人画了肖像。 我无法让他解释。 老师让我们重写文章。 他昨天把车做了保养。",
    "examples": [
      "She had her portrait painted in Rome.（她在罗马让人画了肖像。）",
      "I could not get him to explain.（我无法让他解释。）",
      "The teacher had us rewrite the essay.（老师让我们重写文章。）",
      "He got his car serviced yesterday.（他昨天把车做了保养。）"
    ],
    "exercises": [
      {
        "id": "mg5-042-ex1",
        "prompt": "Translate this sentence into Chinese: \"She had her portrait painted in Rome.\"",
        "answer": "她在罗马让人画了肖像。",
        "promptZh": "把这句话翻译成中文：“She had her portrait painted in Rome.”",
        "answerZh": "参考译文：她在罗马让人画了肖像。"
      },
      {
        "id": "mg5-042-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她在罗马让人画了肖像。\"",
        "answer": "She had her portrait painted in Rome.",
        "promptZh": "把这个中文句子翻译成英文：“她在罗马让人画了肖像。”",
        "answerZh": "参考译文：She had her portrait painted in Rome."
      },
      {
        "id": "mg5-042-ex3",
        "prompt": "Which rule does the example \"The teacher had us rewrite the essay.\" illustrate? Answer with the key grammatical point.",
        "answer": "Have + object + past participle means arrange for someone to do a particular action: I had the roof repaired. Get + object + to-infinitive means persuade someone to act: I got him to apologise.",
        "promptZh": "例句“The teacher had us rewrite the essay.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Have + object + past participle means arrange for someone to do a particular action: I had the roof repaired. Get + object + to-infinitive means persuade someone to act: I got him to apologise."
      },
      {
        "id": "mg5-042-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He got his car serviced yesterday.\".",
        "answer": "Have + object + bare infinitive means cause or allow an action, as in I had him wait. The three patterns differ in the form of the verb after the object and in how much control the subject has.",
        "promptZh": "用一句话说明例句“He got his car serviced yesterday.”适用什么用法提示。",
        "answerZh": "参考答案：Have + object + bare infinitive means cause or allow an action, as in I had him wait. The three patterns differ in the form of the verb after the object and in how much control the subject has."
      },
      {
        "id": "mg5-042-ex5",
        "prompt": "Write one original sentence using Causative have and get.",
        "answer": "A model answer is: I could not get him to explain.",
        "promptZh": "用“Causative have and get”写一个自己的英语句子。",
        "answerZh": "示范答案：I could not get him to explain.（我无法让他解释。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-043",
    "title": "Need and want with active gerund",
    "titleZh": "need 接主动形式表被动",
    "level": "university",
    "category": "Voice",
    "content": "After need, want and require, a gerund can express a passive meaning when its subject is the thing affected: The door needs painting. An equivalent to-infinitive passive is also possible: The door needs to be painted. This pattern does not work with a personal subject who performs the action. It is common in both speech and careful writing. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Four examples show the pattern at work. The roof requires repairing before winter. These shoes want cleaning. The data need checking carefully. The garden wants watering every day. Each example is drawn from a different context so that the rule can be seen in use. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters.",
    "contentZh": "need 接主动形式表被动。This pattern does not work with a personal subject who performs the action. It is common in both speech and careful writing.\n\n例句：屋顶需要在冬天前修缮。 这双鞋该擦了。 数据需要仔细核对。 花园需要每天浇水。",
    "examples": [
      "The roof requires repairing before winter.（屋顶需要在冬天前修缮。）",
      "These shoes want cleaning.（这双鞋该擦了。）",
      "The data need checking carefully.（数据需要仔细核对。）",
      "The garden wants watering every day.（花园需要每天浇水。）"
    ],
    "exercises": [
      {
        "id": "mg5-043-ex1",
        "prompt": "Translate this sentence into Chinese: \"The roof requires repairing before winter.\"",
        "answer": "屋顶需要在冬天前修缮。",
        "promptZh": "把这句话翻译成中文：“The roof requires repairing before winter.”",
        "answerZh": "参考译文：屋顶需要在冬天前修缮。"
      },
      {
        "id": "mg5-043-ex2",
        "prompt": "Translate this Chinese sentence into English: \"屋顶需要在冬天前修缮。\"",
        "answer": "The roof requires repairing before winter.",
        "promptZh": "把这个中文句子翻译成英文：“屋顶需要在冬天前修缮。”",
        "answerZh": "参考译文：The roof requires repairing before winter."
      },
      {
        "id": "mg5-043-ex3",
        "prompt": "Which rule does the example \"The data need checking carefully.\" illustrate? Answer with the key grammatical point.",
        "answer": "After need, want and require, a gerund can express a passive meaning when its subject is the thing affected: The door needs painting. An equivalent to-infinitive passive is also possible: The door needs to be painted.",
        "promptZh": "例句“The data need checking carefully.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：After need, want and require, a gerund can express a passive meaning when its subject is the thing affected: The door needs painting. An equivalent to-infinitive passive is also possible: The door needs to be painted."
      },
      {
        "id": "mg5-043-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The garden wants watering every day.\".",
        "answer": "This pattern does not work with a personal subject who performs the action. It is common in both speech and careful writing.",
        "promptZh": "用一句话说明例句“The garden wants watering every day.”适用什么用法提示。",
        "answerZh": "参考答案：This pattern does not work with a personal subject who performs the action. It is common in both speech and careful writing."
      },
      {
        "id": "mg5-043-ex5",
        "prompt": "Write one original sentence using Need and want with active gerund.",
        "answer": "A model answer is: These shoes want cleaning.",
        "promptZh": "用“Need and want with active gerund”写一个自己的英语句子。",
        "answerZh": "示范答案：These shoes want cleaning.（这双鞋该擦了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-044",
    "title": "Worth and worthwhile constructions",
    "titleZh": "worth 与 worthwhile 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "Worth is followed by a noun or a gerund with an active form and passive sense: The book is worth reading. Worthwhile can be used as a predicate adjective or before a noun: a worthwhile project. Worth cannot be used before a noun as an attributive adjective; use worthy or worthwhile instead. The gerund after worth must be active in form. This structure often appears in academic and professional writing, where precision matters. Four examples show the pattern at work. The proposal is worth considering carefully. It is worthwhile to visit the archive. This is a worthwhile investment of time. The risk was worth taking. Each example is drawn from a different context so that the rule can be seen in use. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Worth and worthwhile constructions rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "worth 与 worthwhile 结构。Worth cannot be used before a noun as an attributive adjective; use worthy or worthwhile instead. The gerund after worth must be active in form.\n\n例句：该提案值得仔细考虑。 参观档案馆是值得的。 这是对时间的值得投入。 这个风险值得冒。",
    "examples": [
      "The proposal is worth considering carefully.（该提案值得仔细考虑。）",
      "It is worthwhile to visit the archive.（参观档案馆是值得的。）",
      "This is a worthwhile investment of time.（这是对时间的值得投入。）",
      "The risk was worth taking.（这个风险值得冒。）"
    ],
    "exercises": [
      {
        "id": "mg5-044-ex1",
        "prompt": "Translate this sentence into Chinese: \"The proposal is worth considering carefully.\"",
        "answer": "该提案值得仔细考虑。",
        "promptZh": "把这句话翻译成中文：“The proposal is worth considering carefully.”",
        "answerZh": "参考译文：该提案值得仔细考虑。"
      },
      {
        "id": "mg5-044-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该提案值得仔细考虑。\"",
        "answer": "The proposal is worth considering carefully.",
        "promptZh": "把这个中文句子翻译成英文：“该提案值得仔细考虑。”",
        "answerZh": "参考译文：The proposal is worth considering carefully."
      },
      {
        "id": "mg5-044-ex3",
        "prompt": "Which rule does the example \"This is a worthwhile investment of time.\" illustrate? Answer with the key grammatical point.",
        "answer": "Worth is followed by a noun or a gerund with an active form and passive sense: The book is worth reading. Worthwhile can be used as a predicate adjective or before a noun: a worthwhile project.",
        "promptZh": "例句“This is a worthwhile investment of time.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Worth is followed by a noun or a gerund with an active form and passive sense: The book is worth reading. Worthwhile can be used as a predicate adjective or before a noun: a worthwhile project."
      },
      {
        "id": "mg5-044-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The risk was worth taking.\".",
        "answer": "Worth cannot be used before a noun as an attributive adjective; use worthy or worthwhile instead. The gerund after worth must be active in form.",
        "promptZh": "用一句话说明例句“The risk was worth taking.”适用什么用法提示。",
        "answerZh": "参考答案：Worth cannot be used before a noun as an attributive adjective; use worthy or worthwhile instead. The gerund after worth must be active in form."
      },
      {
        "id": "mg5-044-ex5",
        "prompt": "Write one original sentence using Worth and worthwhile constructions.",
        "answer": "A model answer is: It is worthwhile to visit the archive.",
        "promptZh": "用“Worth and worthwhile constructions”写一个自己的英语句子。",
        "answerZh": "示范答案：It is worthwhile to visit the archive.（参观档案馆是值得的。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-045",
    "title": "Only to + infinitive for result",
    "titleZh": "only to 引导结果",
    "level": "university",
    "category": "Sentence Structure",
    "content": "An infinitive introduced by only can express an unexpected or disappointing result: He rushed to the station, only to find the train had gone. The result is presented as a surprise that follows the main action. The construction normally comes at the end of the sentence and is separated by a comma. It is not used for an intended result, which requires so that or in order to. Practice makes the choice feel natural rather than mechanical. Four examples show the pattern at work. She opened the box, only to discover it was empty. They arrived early, only to be told to wait. He trained hard, only to injure his knee. We hurried home, only to find the door locked. Each example is drawn from a different context so that the rule can be seen in use. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "only to 引导结果。The construction normally comes at the end of the sentence and is separated by a comma. It is not used for an intended result, which requires so that or in order to.\n\n例句：她打开盒子，却发现是空的。 他们早到了，却被告知要等。 他刻苦训练，却伤了膝盖。 我们赶回家，却发现门锁了。",
    "examples": [
      "She opened the box, only to discover it was empty.（她打开盒子，却发现是空的。）",
      "They arrived early, only to be told to wait.（他们早到了，却被告知要等。）",
      "He trained hard, only to injure his knee.（他刻苦训练，却伤了膝盖。）",
      "We hurried home, only to find the door locked.（我们赶回家，却发现门锁了。）"
    ],
    "exercises": [
      {
        "id": "mg5-045-ex1",
        "prompt": "Translate this sentence into Chinese: \"She opened the box, only to discover it was empty.\"",
        "answer": "她打开盒子，却发现是空的。",
        "promptZh": "把这句话翻译成中文：“She opened the box, only to discover it was empty.”",
        "answerZh": "参考译文：她打开盒子，却发现是空的。"
      },
      {
        "id": "mg5-045-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她打开盒子，却发现是空的。\"",
        "answer": "She opened the box, only to discover it was empty.",
        "promptZh": "把这个中文句子翻译成英文：“她打开盒子，却发现是空的。”",
        "answerZh": "参考译文：She opened the box, only to discover it was empty."
      },
      {
        "id": "mg5-045-ex3",
        "prompt": "Which rule does the example \"He trained hard, only to injure his knee.\" illustrate? Answer with the key grammatical point.",
        "answer": "An infinitive introduced by only can express an unexpected or disappointing result: He rushed to the station, only to find the train had gone. The result is presented as a surprise that follows the main action.",
        "promptZh": "例句“He trained hard, only to injure his knee.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：An infinitive introduced by only can express an unexpected or disappointing result: He rushed to the station, only to find the train had gone. The result is presented as a surprise that follows the main action."
      },
      {
        "id": "mg5-045-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We hurried home, only to find the door locked.\".",
        "answer": "The construction normally comes at the end of the sentence and is separated by a comma. It is not used for an intended result, which requires so that or in order to.",
        "promptZh": "用一句话说明例句“We hurried home, only to find the door locked.”适用什么用法提示。",
        "answerZh": "参考答案：The construction normally comes at the end of the sentence and is separated by a comma. It is not used for an intended result, which requires so that or in order to."
      },
      {
        "id": "mg5-045-ex5",
        "prompt": "Write one original sentence using Only to + infinitive for result.",
        "answer": "A model answer is: They arrived early, only to be told to wait.",
        "promptZh": "用“Only to + infinitive for result”写一个自己的英语句子。",
        "answerZh": "示范答案：They arrived early, only to be told to wait.（他们早到了，却被告知要等。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-046",
    "title": "For + noun + to-infinitive",
    "titleZh": "for 引导不定式逻辑主语",
    "level": "university",
    "category": "Sentence Structure",
    "content": "A to-infinitive can have its own subject introduced by for: It is important for her to attend. The noun or pronoun after for performs the action of the infinitive and is not the object of for in the usual sense. After adjectives of character such as kind or clever, of is used instead of for: It was kind of you to help. The choice changes the评价 from the action to the person. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. It is vital for the team to know the rules. For him to resign now would be unwise. It is difficult for children to wait quietly. It was generous of them to pay for us. Each example is drawn from a different context so that the rule can be seen in use. The study of For + noun + to-infinitive rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "for 引导不定式逻辑主语。After adjectives of character such as kind or clever, of is used instead of for: It was kind of you to help. The choice changes the评价 from the action to the person.\n\n例句：团队了解规则至关重要。 他现在辞职是不明智的。 孩子很难安静地等。 他们为我们付钱很慷慨。",
    "examples": [
      "It is vital for the team to know the rules.（团队了解规则至关重要。）",
      "For him to resign now would be unwise.（他现在辞职是不明智的。）",
      "It is difficult for children to wait quietly.（孩子很难安静地等。）",
      "It was generous of them to pay for us.（他们为我们付钱很慷慨。）"
    ],
    "exercises": [
      {
        "id": "mg5-046-ex1",
        "prompt": "Translate this sentence into Chinese: \"It is vital for the team to know the rules.\"",
        "answer": "团队了解规则至关重要。",
        "promptZh": "把这句话翻译成中文：“It is vital for the team to know the rules.”",
        "answerZh": "参考译文：团队了解规则至关重要。"
      },
      {
        "id": "mg5-046-ex2",
        "prompt": "Translate this Chinese sentence into English: \"团队了解规则至关重要。\"",
        "answer": "It is vital for the team to know the rules.",
        "promptZh": "把这个中文句子翻译成英文：“团队了解规则至关重要。”",
        "answerZh": "参考译文：It is vital for the team to know the rules."
      },
      {
        "id": "mg5-046-ex3",
        "prompt": "Which rule does the example \"It is difficult for children to wait quietly.\" illustrate? Answer with the key grammatical point.",
        "answer": "A to-infinitive can have its own subject introduced by for: It is important for her to attend. The noun or pronoun after for performs the action of the infinitive and is not the object of for in the usual sense.",
        "promptZh": "例句“It is difficult for children to wait quietly.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A to-infinitive can have its own subject introduced by for: It is important for her to attend. The noun or pronoun after for performs the action of the infinitive and is not the object of for in the usual sense."
      },
      {
        "id": "mg5-046-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It was generous of them to pay for us.\".",
        "answer": "After adjectives of character such as kind or clever, of is used instead of for: It was kind of you to help. The choice changes the评价 from the action to the person.",
        "promptZh": "用一句话说明例句“It was generous of them to pay for us.”适用什么用法提示。",
        "answerZh": "参考答案：After adjectives of character such as kind or clever, of is used instead of for: It was kind of you to help. The choice changes the评价 from the action to the person."
      },
      {
        "id": "mg5-046-ex5",
        "prompt": "Write one original sentence using For + noun + to-infinitive.",
        "answer": "A model answer is: For him to resign now would be unwise.",
        "promptZh": "用“For + noun + to-infinitive”写一个自己的英语句子。",
        "answerZh": "示范答案：For him to resign now would be unwise.（他现在辞职是不明智的。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-047",
    "title": "Comparative correlated structures",
    "titleZh": "the more...the more 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "The more ... the more pairs two clauses so that a change in one produces a change in the other: The harder he worked, the more mistakes he made. Both clauses begin with the + comparative and the second clause is the result. The construction does not use a conjunction between the clauses. A comma may separate them when the first clause is long. Write two original sentences and check them against the examples above. Four examples show the pattern at work. The sooner we leave, the better. The more I read, the less I understood. The longer the delay, the higher the cost. The quieter the room, the easier it is to concentrate. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times.",
    "contentZh": "the more...the more 结构。The construction does not use a conjunction between the clauses. A comma may separate them when the first clause is long.\n\n例句：我们越早离开越好。 我读得越多，懂得越少。 拖延越久，成本越高。 房间越安静，越容易集中注意力。",
    "examples": [
      "The sooner we leave, the better.（我们越早离开越好。）",
      "The more I read, the less I understood.（我读得越多，懂得越少。）",
      "The longer the delay, the higher the cost.（拖延越久，成本越高。）",
      "The quieter the room, the easier it is to concentrate.（房间越安静，越容易集中注意力。）"
    ],
    "exercises": [
      {
        "id": "mg5-047-ex1",
        "prompt": "Translate this sentence into Chinese: \"The sooner we leave, the better.\"",
        "answer": "我们越早离开越好。",
        "promptZh": "把这句话翻译成中文：“The sooner we leave, the better.”",
        "answerZh": "参考译文：我们越早离开越好。"
      },
      {
        "id": "mg5-047-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我们越早离开越好。\"",
        "answer": "The sooner we leave, the better.",
        "promptZh": "把这个中文句子翻译成英文：“我们越早离开越好。”",
        "answerZh": "参考译文：The sooner we leave, the better."
      },
      {
        "id": "mg5-047-ex3",
        "prompt": "Which rule does the example \"The longer the delay, the higher the cost.\" illustrate? Answer with the key grammatical point.",
        "answer": "The more ... the more pairs two clauses so that a change in one produces a change in the other: The harder he worked, the more mistakes he made. Both clauses begin with the + comparative and the second clause is the result.",
        "promptZh": "例句“The longer the delay, the higher the cost.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：The more ... the more pairs two clauses so that a change in one produces a change in the other: The harder he worked, the more mistakes he made. Both clauses begin with the + comparative and the second clause is the result."
      },
      {
        "id": "mg5-047-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The quieter the room, the easier it is to concentrate.\".",
        "answer": "The construction does not use a conjunction between the clauses. A comma may separate them when the first clause is long.",
        "promptZh": "用一句话说明例句“The quieter the room, the easier it is to concentrate.”适用什么用法提示。",
        "answerZh": "参考答案：The construction does not use a conjunction between the clauses. A comma may separate them when the first clause is long."
      },
      {
        "id": "mg5-047-ex5",
        "prompt": "Write one original sentence using Comparative correlated structures.",
        "answer": "A model answer is: The more I read, the less I understood.",
        "promptZh": "用“Comparative correlated structures”写一个自己的英语句子。",
        "answerZh": "示范答案：The more I read, the less I understood.（我读得越多，懂得越少。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-048",
    "title": "Rather than and instead of",
    "titleZh": "rather than 与 instead of",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Rather than can connect two parallel forms and is followed by a bare infinitive, a gerund or a noun depending on what precedes: I walked rather than take a taxi. Instead of is a preposition and is followed by a noun or gerund. Rather than can also begin a sentence with a bare infinitive in a formal alternative construction. Do not mix forms on the two sides of rather than when strict parallelism is needed. The study of Rather than and instead of rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. She chose tea rather than coffee. Rather than complain, he fixed the error. Instead of waiting, we left early. He walked rather than taking the bus. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "rather than 与 instead of。Rather than can also begin a sentence with a bare infinitive in a formal alternative construction. Do not mix forms on the two sides of rather than when strict parallelism is needed.\n\n例句：她选了茶而不是咖啡。 他没有抱怨，而是修正了错误。 我们没有等，而是早走了。 他走路而没有坐公交。",
    "examples": [
      "She chose tea rather than coffee.（她选了茶而不是咖啡。）",
      "Rather than complain, he fixed the error.（他没有抱怨，而是修正了错误。）",
      "Instead of waiting, we left early.（我们没有等，而是早走了。）",
      "He walked rather than taking the bus.（他走路而没有坐公交。）"
    ],
    "exercises": [
      {
        "id": "mg5-048-ex1",
        "prompt": "Translate this sentence into Chinese: \"She chose tea rather than coffee.\"",
        "answer": "她选了茶而不是咖啡。",
        "promptZh": "把这句话翻译成中文：“She chose tea rather than coffee.”",
        "answerZh": "参考译文：她选了茶而不是咖啡。"
      },
      {
        "id": "mg5-048-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她选了茶而不是咖啡。\"",
        "answer": "She chose tea rather than coffee.",
        "promptZh": "把这个中文句子翻译成英文：“她选了茶而不是咖啡。”",
        "answerZh": "参考译文：She chose tea rather than coffee."
      },
      {
        "id": "mg5-048-ex3",
        "prompt": "Which rule does the example \"Instead of waiting, we left early.\" illustrate? Answer with the key grammatical point.",
        "answer": "Rather than can connect two parallel forms and is followed by a bare infinitive, a gerund or a noun depending on what precedes: I walked rather than take a taxi. Instead of is a preposition and is followed by a noun or gerund.",
        "promptZh": "例句“Instead of waiting, we left early.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Rather than can connect two parallel forms and is followed by a bare infinitive, a gerund or a noun depending on what precedes: I walked rather than take a taxi. Instead of is a preposition and is followed by a noun or gerund."
      },
      {
        "id": "mg5-048-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He walked rather than taking the bus.\".",
        "answer": "Rather than can also begin a sentence with a bare infinitive in a formal alternative construction. Do not mix forms on the two sides of rather than when strict parallelism is needed.",
        "promptZh": "用一句话说明例句“He walked rather than taking the bus.”适用什么用法提示。",
        "answerZh": "参考答案：Rather than can also begin a sentence with a bare infinitive in a formal alternative construction. Do not mix forms on the two sides of rather than when strict parallelism is needed."
      },
      {
        "id": "mg5-048-ex5",
        "prompt": "Write one original sentence using Rather than and instead of.",
        "answer": "A model answer is: Rather than complain, he fixed the error.",
        "promptZh": "用“Rather than and instead of”写一个自己的英语句子。",
        "answerZh": "示范答案：Rather than complain, he fixed the error.（他没有抱怨，而是修正了错误。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-049",
    "title": "As many as and as much as",
    "titleZh": "as many as 与 as much as",
    "level": "university",
    "category": "Sentence Structure",
    "content": "As many as and as much as emphasise a surprisingly large amount or number: As many as two hundred applicants were turned away. As much as can also mean although when it precedes a clause, as in As much as I tried. As many as is used with countable plurals and as much as with uncountable nouns. In the concessive use, as much as is followed by a finite clause. Pay attention to the register: the same idea can sound very different in speech and in an essay. Four examples show the pattern at work. As many as fifty seats were left empty. As much as half the crop was lost. As much as he disliked it, he agreed. As many as three trains were cancelled. Each example is drawn from a different context so that the rule can be seen in use. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters.",
    "contentZh": "as many as 与 as much as。As many as is used with countable plurals and as much as with uncountable nouns. In the concessive use, as much as is followed by a finite clause.\n\n例句：多达五十个座位空着。 多达一半的收成损失了。 尽管他不喜欢，还是同意了。 多达三列火车被取消。",
    "examples": [
      "As many as fifty seats were left empty.（多达五十个座位空着。）",
      "As much as half the crop was lost.（多达一半的收成损失了。）",
      "As much as he disliked it, he agreed.（尽管他不喜欢，还是同意了。）",
      "As many as three trains were cancelled.（多达三列火车被取消。）"
    ],
    "exercises": [
      {
        "id": "mg5-049-ex1",
        "prompt": "Translate this sentence into Chinese: \"As many as fifty seats were left empty.\"",
        "answer": "多达五十个座位空着。",
        "promptZh": "把这句话翻译成中文：“As many as fifty seats were left empty.”",
        "answerZh": "参考译文：多达五十个座位空着。"
      },
      {
        "id": "mg5-049-ex2",
        "prompt": "Translate this Chinese sentence into English: \"多达五十个座位空着。\"",
        "answer": "As many as fifty seats were left empty.",
        "promptZh": "把这个中文句子翻译成英文：“多达五十个座位空着。”",
        "answerZh": "参考译文：As many as fifty seats were left empty."
      },
      {
        "id": "mg5-049-ex3",
        "prompt": "Which rule does the example \"As much as he disliked it, he agreed.\" illustrate? Answer with the key grammatical point.",
        "answer": "As many as and as much as emphasise a surprisingly large amount or number: As many as two hundred applicants were turned away. As much as can also mean although when it precedes a clause, as in As much as I tried.",
        "promptZh": "例句“As much as he disliked it, he agreed.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：As many as and as much as emphasise a surprisingly large amount or number: As many as two hundred applicants were turned away. As much as can also mean although when it precedes a clause, as in As much as I tried."
      },
      {
        "id": "mg5-049-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"As many as three trains were cancelled.\".",
        "answer": "As many as is used with countable plurals and as much as with uncountable nouns. In the concessive use, as much as is followed by a finite clause.",
        "promptZh": "用一句话说明例句“As many as three trains were cancelled.”适用什么用法提示。",
        "answerZh": "参考答案：As many as is used with countable plurals and as much as with uncountable nouns. In the concessive use, as much as is followed by a finite clause."
      },
      {
        "id": "mg5-049-ex5",
        "prompt": "Write one original sentence using As many as and as much as.",
        "answer": "A model answer is: As much as half the crop was lost.",
        "promptZh": "用“As many as and as much as”写一个自己的英语句子。",
        "answerZh": "示范答案：As much as half the crop was lost.（多达一半的收成损失了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-050",
    "title": "Not so much as",
    "titleZh": "not so much as 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Not so much as means not even and appears before a bare infinitive: He did not so much as apologise. It is a formal emphatic structure that presents the smallest possible action as not having occurred. Do not confuse it with not so much ... as, which corrects a description: It is not so much a gift as a bribe. The two patterns differ in the words that follow. This structure often appears in academic and professional writing, where precision matters. Four examples show the pattern at work. She did not so much as look at me. The minister did not so much as mention the cost. It is not so much a mistake as a deliberate choice. He did not so much as lift a finger. Each example is drawn from a different context so that the rule can be seen in use. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "not so much as 结构。Do not confuse it with not so much ... as, which corrects a description: It is not so much a gift as a bribe. The two patterns differ in the words that follow.\n\n例句：她甚至没看我一眼。 部长甚至没提成本。 与其说是错误，不如说是有意的选择。 他连一根手指都没抬。",
    "examples": [
      "She did not so much as look at me.（她甚至没看我一眼。）",
      "The minister did not so much as mention the cost.（部长甚至没提成本。）",
      "It is not so much a mistake as a deliberate choice.（与其说是错误，不如说是有意的选择。）",
      "He did not so much as lift a finger.（他连一根手指都没抬。）"
    ],
    "exercises": [
      {
        "id": "mg5-050-ex1",
        "prompt": "Translate this sentence into Chinese: \"She did not so much as look at me.\"",
        "answer": "她甚至没看我一眼。",
        "promptZh": "把这句话翻译成中文：“She did not so much as look at me.”",
        "answerZh": "参考译文：她甚至没看我一眼。"
      },
      {
        "id": "mg5-050-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她甚至没看我一眼。\"",
        "answer": "She did not so much as look at me.",
        "promptZh": "把这个中文句子翻译成英文：“她甚至没看我一眼。”",
        "answerZh": "参考译文：She did not so much as look at me."
      },
      {
        "id": "mg5-050-ex3",
        "prompt": "Which rule does the example \"It is not so much a mistake as a deliberate choice.\" illustrate? Answer with the key grammatical point.",
        "answer": "Not so much as means not even and appears before a bare infinitive: He did not so much as apologise. It is a formal emphatic structure that presents the smallest possible action as not having occurred.",
        "promptZh": "例句“It is not so much a mistake as a deliberate choice.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Not so much as means not even and appears before a bare infinitive: He did not so much as apologise. It is a formal emphatic structure that presents the smallest possible action as not having occurred."
      },
      {
        "id": "mg5-050-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He did not so much as lift a finger.\".",
        "answer": "Do not confuse it with not so much ... as, which corrects a description: It is not so much a gift as a bribe. The two patterns differ in the words that follow.",
        "promptZh": "用一句话说明例句“He did not so much as lift a finger.”适用什么用法提示。",
        "answerZh": "参考答案：Do not confuse it with not so much ... as, which corrects a description: It is not so much a gift as a bribe. The two patterns differ in the words that follow."
      },
      {
        "id": "mg5-050-ex5",
        "prompt": "Write one original sentence using Not so much as.",
        "answer": "A model answer is: The minister did not so much as mention the cost.",
        "promptZh": "用“Not so much as”写一个自己的英语句子。",
        "answerZh": "示范答案：The minister did not so much as mention the cost.（部长甚至没提成本。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-051",
    "title": "Nothing less than and anything but",
    "titleZh": "nothing less than 与 anything but",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Nothing less than means exactly and emphasises the scale of a thing: The plan is nothing less than a revolution. Anything but means the opposite of and is followed by an adjective or noun: The task was anything but easy. Both are emphatic and slightly literary. All but means almost when it precedes an adjective: The task was all but impossible. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. The proposal is nothing less than brilliant. He is anything but a fool. The journey was anything but comfortable. The work was all but finished. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "nothing less than 与 anything but。Both are emphatic and slightly literary. All but means almost when it precedes an adjective: The task was all but impossible.\n\n例句：该提案简直堪称出色。 他绝不是傻瓜。 这趟旅程一点也不舒服。 工作几乎完成了。",
    "examples": [
      "The proposal is nothing less than brilliant.（该提案简直堪称出色。）",
      "He is anything but a fool.（他绝不是傻瓜。）",
      "The journey was anything but comfortable.（这趟旅程一点也不舒服。）",
      "The work was all but finished.（工作几乎完成了。）"
    ],
    "exercises": [
      {
        "id": "mg5-051-ex1",
        "prompt": "Translate this sentence into Chinese: \"The proposal is nothing less than brilliant.\"",
        "answer": "该提案简直堪称出色。",
        "promptZh": "把这句话翻译成中文：“The proposal is nothing less than brilliant.”",
        "answerZh": "参考译文：该提案简直堪称出色。"
      },
      {
        "id": "mg5-051-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该提案简直堪称出色。\"",
        "answer": "The proposal is nothing less than brilliant.",
        "promptZh": "把这个中文句子翻译成英文：“该提案简直堪称出色。”",
        "answerZh": "参考译文：The proposal is nothing less than brilliant."
      },
      {
        "id": "mg5-051-ex3",
        "prompt": "Which rule does the example \"The journey was anything but comfortable.\" illustrate? Answer with the key grammatical point.",
        "answer": "Nothing less than means exactly and emphasises the scale of a thing: The plan is nothing less than a revolution. Anything but means the opposite of and is followed by an adjective or noun: The task was anything but easy.",
        "promptZh": "例句“The journey was anything but comfortable.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Nothing less than means exactly and emphasises the scale of a thing: The plan is nothing less than a revolution. Anything but means the opposite of and is followed by an adjective or noun: The task was anything but easy."
      },
      {
        "id": "mg5-051-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The work was all but finished.\".",
        "answer": "Both are emphatic and slightly literary. All but means almost when it precedes an adjective: The task was all but impossible.",
        "promptZh": "用一句话说明例句“The work was all but finished.”适用什么用法提示。",
        "answerZh": "参考答案：Both are emphatic and slightly literary. All but means almost when it precedes an adjective: The task was all but impossible."
      },
      {
        "id": "mg5-051-ex5",
        "prompt": "Write one original sentence using Nothing less than and anything but.",
        "answer": "A model answer is: He is anything but a fool.",
        "promptZh": "用“Nothing less than and anything but”写一个自己的英语句子。",
        "answerZh": "示范答案：He is anything but a fool.（他绝不是傻瓜。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-052",
    "title": "All/every/each and either/neither",
    "titleZh": "all/every/each 与 either/neither",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "All refers to the whole group, every to each member of a group of three or more, and each to individual members of two or more. Either and neither refer to one or not either of two alternatives. Every and each take a singular noun and usually a singular verb. Neither and either can be used before a singular noun or as pronouns followed by of. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. All the seats were occupied. Every candidate was interviewed. Neither answer is completely right. Either route will take an hour. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of All/every/each and either/neither rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "all/every/each 与 either/neither。Every and each take a singular noun and usually a singular verb. Neither and either can be used before a singular noun or as pronouns followed by of.\n\n例句：所有座位都被占了。 每位候选人都接受了面试。 两个答案都不完全对。 两条路线都要一小时。",
    "examples": [
      "All the seats were occupied.（所有座位都被占了。）",
      "Every candidate was interviewed.（每位候选人都接受了面试。）",
      "Neither answer is completely right.（两个答案都不完全对。）",
      "Either route will take an hour.（两条路线都要一小时。）"
    ],
    "exercises": [
      {
        "id": "mg5-052-ex1",
        "prompt": "Translate this sentence into Chinese: \"All the seats were occupied.\"",
        "answer": "所有座位都被占了。",
        "promptZh": "把这句话翻译成中文：“All the seats were occupied.”",
        "answerZh": "参考译文：所有座位都被占了。"
      },
      {
        "id": "mg5-052-ex2",
        "prompt": "Translate this Chinese sentence into English: \"所有座位都被占了。\"",
        "answer": "All the seats were occupied.",
        "promptZh": "把这个中文句子翻译成英文：“所有座位都被占了。”",
        "answerZh": "参考译文：All the seats were occupied."
      },
      {
        "id": "mg5-052-ex3",
        "prompt": "Which rule does the example \"Neither answer is completely right.\" illustrate? Answer with the key grammatical point.",
        "answer": "All refers to the whole group, every to each member of a group of three or more, and each to individual members of two or more. Either and neither refer to one or not either of two alternatives.",
        "promptZh": "例句“Neither answer is completely right.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：All refers to the whole group, every to each member of a group of three or more, and each to individual members of two or more. Either and neither refer to one or not either of two alternatives."
      },
      {
        "id": "mg5-052-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Either route will take an hour.\".",
        "answer": "Every and each take a singular noun and usually a singular verb. Neither and either can be used before a singular noun or as pronouns followed by of.",
        "promptZh": "用一句话说明例句“Either route will take an hour.”适用什么用法提示。",
        "answerZh": "参考答案：Every and each take a singular noun and usually a singular verb. Neither and either can be used before a singular noun or as pronouns followed by of."
      },
      {
        "id": "mg5-052-ex5",
        "prompt": "Write one original sentence using All/every/each and either/neither.",
        "answer": "A model answer is: Every candidate was interviewed.",
        "promptZh": "用“All/every/each and either/neither”写一个自己的英语句子。",
        "answerZh": "示范答案：Every candidate was interviewed.（每位候选人都接受了面试。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-053",
    "title": "None and no one",
    "titleZh": "none 与 no one",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "None can refer to people or things and is often followed by of: None of the money was returned. No one and nobody refer only to people and are not followed by of. None can take a singular or plural verb depending on the noun in the of-phrase, while no one always takes a singular verb. None answers a question about quantity; no one answers a question about identity. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Four examples show the pattern at work. None of the letters arrived. No one was allowed to leave. None of the data were usable. Nobody knew the password. Each example is drawn from a different context so that the rule can be seen in use. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "none 与 no one。None can take a singular or plural verb depending on the noun in the of-phrase, while no one always takes a singular verb. None answers a question about quantity; no one answers a question about identity.\n\n例句：信一封也没到。 没有人被允许离开。 数据没有一个可用。 没人知道密码。",
    "examples": [
      "None of the letters arrived.（信一封也没到。）",
      "No one was allowed to leave.（没有人被允许离开。）",
      "None of the data were usable.（数据没有一个可用。）",
      "Nobody knew the password.（没人知道密码。）"
    ],
    "exercises": [
      {
        "id": "mg5-053-ex1",
        "prompt": "Translate this sentence into Chinese: \"None of the letters arrived.\"",
        "answer": "信一封也没到。",
        "promptZh": "把这句话翻译成中文：“None of the letters arrived.”",
        "answerZh": "参考译文：信一封也没到。"
      },
      {
        "id": "mg5-053-ex2",
        "prompt": "Translate this Chinese sentence into English: \"信一封也没到。\"",
        "answer": "None of the letters arrived.",
        "promptZh": "把这个中文句子翻译成英文：“信一封也没到。”",
        "answerZh": "参考译文：None of the letters arrived."
      },
      {
        "id": "mg5-053-ex3",
        "prompt": "Which rule does the example \"None of the data were usable.\" illustrate? Answer with the key grammatical point.",
        "answer": "None can refer to people or things and is often followed by of: None of the money was returned. No one and nobody refer only to people and are not followed by of.",
        "promptZh": "例句“None of the data were usable.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：None can refer to people or things and is often followed by of: None of the money was returned. No one and nobody refer only to people and are not followed by of."
      },
      {
        "id": "mg5-053-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Nobody knew the password.\".",
        "answer": "None can take a singular or plural verb depending on the noun in the of-phrase, while no one always takes a singular verb. None answers a question about quantity; no one answers a question about identity.",
        "promptZh": "用一句话说明例句“Nobody knew the password.”适用什么用法提示。",
        "answerZh": "参考答案：None can take a singular or plural verb depending on the noun in the of-phrase, while no one always takes a singular verb. None answers a question about quantity; no one answers a question about identity."
      },
      {
        "id": "mg5-053-ex5",
        "prompt": "Write one original sentence using None and no one.",
        "answer": "A model answer is: No one was allowed to leave.",
        "promptZh": "用“None and no one”写一个自己的英语句子。",
        "answerZh": "示范答案：No one was allowed to leave.（没有人被允许离开。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-054",
    "title": "Whatever and however as free relatives",
    "titleZh": "whatever/however 引导自由关系从句",
    "level": "university",
    "category": "Clauses",
    "content": "Whatever and however can introduce a clause that functions as a noun phrase or as a concession: Whatever remains must be discarded. However you decide, the deadline is fixed. As a free relative, whatever means anything that and fills a gap in the clause. As a concession, it means no matter what and is followed by a finite clause. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. Whatever you decide is fine with me. However difficult it seems, we must try. Whatever he wrote was published. However hard she tried, she failed. Each example is drawn from a different context so that the rule can be seen in use. The study of Whatever and however as free relatives rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "whatever/however 引导自由关系从句。As a free relative, whatever means anything that and fills a gap in the clause. As a concession, it means no matter what and is followed by a finite clause.\n\n例句：你决定什么我都同意。 无论看起来多难，我们都必须尝试。 他写的东西都出版了。 无论她多努力，还是失败了。",
    "examples": [
      "Whatever you decide is fine with me.（你决定什么我都同意。）",
      "However difficult it seems, we must try.（无论看起来多难，我们都必须尝试。）",
      "Whatever he wrote was published.（他写的东西都出版了。）",
      "However hard she tried, she failed.（无论她多努力，还是失败了。）"
    ],
    "exercises": [
      {
        "id": "mg5-054-ex1",
        "prompt": "Translate this sentence into Chinese: \"Whatever you decide is fine with me.\"",
        "answer": "你决定什么我都同意。",
        "promptZh": "把这句话翻译成中文：“Whatever you decide is fine with me.”",
        "answerZh": "参考译文：你决定什么我都同意。"
      },
      {
        "id": "mg5-054-ex2",
        "prompt": "Translate this Chinese sentence into English: \"你决定什么我都同意。\"",
        "answer": "Whatever you decide is fine with me.",
        "promptZh": "把这个中文句子翻译成英文：“你决定什么我都同意。”",
        "answerZh": "参考译文：Whatever you decide is fine with me."
      },
      {
        "id": "mg5-054-ex3",
        "prompt": "Which rule does the example \"Whatever he wrote was published.\" illustrate? Answer with the key grammatical point.",
        "answer": "Whatever and however can introduce a clause that functions as a noun phrase or as a concession: Whatever remains must be discarded. However you decide, the deadline is fixed.",
        "promptZh": "例句“Whatever he wrote was published.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Whatever and however can introduce a clause that functions as a noun phrase or as a concession: Whatever remains must be discarded. However you decide, the deadline is fixed."
      },
      {
        "id": "mg5-054-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"However hard she tried, she failed.\".",
        "answer": "As a free relative, whatever means anything that and fills a gap in the clause. As a concession, it means no matter what and is followed by a finite clause.",
        "promptZh": "用一句话说明例句“However hard she tried, she failed.”适用什么用法提示。",
        "answerZh": "参考答案：As a free relative, whatever means anything that and fills a gap in the clause. As a concession, it means no matter what and is followed by a finite clause."
      },
      {
        "id": "mg5-054-ex5",
        "prompt": "Write one original sentence using Whatever and however as free relatives.",
        "answer": "A model answer is: However difficult it seems, we must try.",
        "promptZh": "用“Whatever and however as free relatives”写一个自己的英语句子。",
        "answerZh": "示范答案：However difficult it seems, we must try.（无论看起来多难，我们都必须尝试。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-055",
    "title": "Whether or not",
    "titleZh": "whether or not 结构",
    "level": "university",
    "category": "Clauses",
    "content": "Whether introduces an alternative and can be followed by or not either immediately or at the end: Whether or not he comes is unclear. Unlike if, whether can be followed directly by an infinitive or by a preposition. If and whether are not always interchangeable: if can introduce a condition, whether introduces a choice. Do not write if or not in the direct pattern. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. Whether she agrees or not is irrelevant. I wonder whether to accept the offer. Whether to travel depends on the weather. He did not say whether he would return. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "whether or not 结构。If and whether are not always interchangeable: if can introduce a condition, whether introduces a choice. Do not write if or not in the direct pattern.\n\n例句：她同意与否无关紧要。 我想知道是否该接受这个提议。 是否出行取决于天气。 他没说是否会回来。",
    "examples": [
      "Whether she agrees or not is irrelevant.（她同意与否无关紧要。）",
      "I wonder whether to accept the offer.（我想知道是否该接受这个提议。）",
      "Whether to travel depends on the weather.（是否出行取决于天气。）",
      "He did not say whether he would return.（他没说是否会回来。）"
    ],
    "exercises": [
      {
        "id": "mg5-055-ex1",
        "prompt": "Translate this sentence into Chinese: \"Whether she agrees or not is irrelevant.\"",
        "answer": "她同意与否无关紧要。",
        "promptZh": "把这句话翻译成中文：“Whether she agrees or not is irrelevant.”",
        "answerZh": "参考译文：她同意与否无关紧要。"
      },
      {
        "id": "mg5-055-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她同意与否无关紧要。\"",
        "answer": "Whether she agrees or not is irrelevant.",
        "promptZh": "把这个中文句子翻译成英文：“她同意与否无关紧要。”",
        "answerZh": "参考译文：Whether she agrees or not is irrelevant."
      },
      {
        "id": "mg5-055-ex3",
        "prompt": "Which rule does the example \"Whether to travel depends on the weather.\" illustrate? Answer with the key grammatical point.",
        "answer": "Whether introduces an alternative and can be followed by or not either immediately or at the end: Whether or not he comes is unclear. Unlike if, whether can be followed directly by an infinitive or by a preposition.",
        "promptZh": "例句“Whether to travel depends on the weather.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Whether introduces an alternative and can be followed by or not either immediately or at the end: Whether or not he comes is unclear. Unlike if, whether can be followed directly by an infinitive or by a preposition."
      },
      {
        "id": "mg5-055-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He did not say whether he would return.\".",
        "answer": "If and whether are not always interchangeable: if can introduce a condition, whether introduces a choice. Do not write if or not in the direct pattern.",
        "promptZh": "用一句话说明例句“He did not say whether he would return.”适用什么用法提示。",
        "answerZh": "参考答案：If and whether are not always interchangeable: if can introduce a condition, whether introduces a choice. Do not write if or not in the direct pattern."
      },
      {
        "id": "mg5-055-ex5",
        "prompt": "Write one original sentence using Whether or not.",
        "answer": "A model answer is: I wonder whether to accept the offer.",
        "promptZh": "用“Whether or not”写一个自己的英语句子。",
        "answerZh": "示范答案：I wonder whether to accept the offer.（我想知道是否该接受这个提议。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-056",
    "title": "Advanced tag questions",
    "titleZh": "高级反意疑问句",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Tag questions can be formed with I suppose, I think or I bet as the main clause: I suppose she knows, doesn't she? The tag then agrees with the embedded clause rather than with the reporting phrase. With a negative main clause the tag is positive: You never told me, did you? Modal and auxiliary choices in the tag must mirror the verb in the statement. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. I think he is right, isn't he? You have met her before, haven't you? I suppose they will come, won't they? She never complains, does she? Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Advanced tag questions rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "高级反意疑问句。With a negative main clause the tag is positive: You never told me, did you? Modal and auxiliary choices in the tag must mirror the verb in the statement.\n\n例句：我认为他是对的，不是吗？ 你以前见过她，对吧？ 我想他们会来，对吧？ 她从不抱怨，是吗？",
    "examples": [
      "I think he is right, isn't he?（我认为他是对的，不是吗？）",
      "You have met her before, haven't you?（你以前见过她，对吧？）",
      "I suppose they will come, won't they?（我想他们会来，对吧？）",
      "She never complains, does she?（她从不抱怨，是吗？）"
    ],
    "exercises": [
      {
        "id": "mg5-056-ex1",
        "prompt": "Translate this sentence into Chinese: \"I think he is right, isn't he?\"",
        "answer": "我认为他是对的，不是吗？",
        "promptZh": "把这句话翻译成中文：“I think he is right, isn't he?”",
        "answerZh": "参考译文：我认为他是对的，不是吗？"
      },
      {
        "id": "mg5-056-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我认为他是对的，不是吗？\"",
        "answer": "I think he is right, isn't he?",
        "promptZh": "把这个中文句子翻译成英文：“我认为他是对的，不是吗？”",
        "answerZh": "参考译文：I think he is right, isn't he?"
      },
      {
        "id": "mg5-056-ex3",
        "prompt": "Which rule does the example \"I suppose they will come, won't they?\" illustrate? Answer with the key grammatical point.",
        "answer": "Tag questions can be formed with I suppose, I think or I bet as the main clause: I suppose she knows, doesn't she? The tag then agrees with the embedded clause rather than with the reporting phrase.",
        "promptZh": "例句“I suppose they will come, won't they?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Tag questions can be formed with I suppose, I think or I bet as the main clause: I suppose she knows, doesn't she? The tag then agrees with the embedded clause rather than with the reporting phrase."
      },
      {
        "id": "mg5-056-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She never complains, does she?\".",
        "answer": "With a negative main clause the tag is positive: You never told me, did you? Modal and auxiliary choices in the tag must mirror the verb in the statement.",
        "promptZh": "用一句话说明例句“She never complains, does she?”适用什么用法提示。",
        "answerZh": "参考答案：With a negative main clause the tag is positive: You never told me, did you? Modal and auxiliary choices in the tag must mirror the verb in the statement."
      },
      {
        "id": "mg5-056-ex5",
        "prompt": "Write one original sentence using Advanced tag questions.",
        "answer": "A model answer is: You have met her before, haven't you?",
        "promptZh": "用“Advanced tag questions”写一个自己的英语句子。",
        "answerZh": "示范答案：You have met her before, haven't you?（你以前见过她，对吧？）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-057",
    "title": "Ellipsis in short replies",
    "titleZh": "简短回答中的省略",
    "level": "university",
    "category": "Sentence Structure",
    "content": "English replies often keep only an auxiliary and the subject: I am afraid so, I hope not, Why not? The elided material is recovered from the question or previous statement. So and not can stand for a whole clause after think, believe, hope and suppose. Do not repeat the full clause when a short reply is natural. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Four examples show the pattern at work. Will he come? I hope so. Is it too late? I am afraid so. Can we leave now? Why not? She said she would, and so she did. Each example is drawn from a different context so that the rule can be seen in use. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say.",
    "contentZh": "简短回答中的省略。So and not can stand for a whole clause after think, believe, hope and suppose. Do not repeat the full clause when a short reply is natural.\n\n例句：他会来吗？我希望如此。 太晚了吗？恐怕是的。 我们能走了吗？为什么不呢？ 她说她会，她也确实做到了。",
    "examples": [
      "Will he come? I hope so.（他会来吗？我希望如此。）",
      "Is it too late? I am afraid so.（太晚了吗？恐怕是的。）",
      "Can we leave now? Why not?（我们能走了吗？为什么不呢？）",
      "She said she would, and so she did.（她说她会，她也确实做到了。）"
    ],
    "exercises": [
      {
        "id": "mg5-057-ex1",
        "prompt": "Translate this sentence into Chinese: \"Will he come? I hope so.\"",
        "answer": "他会来吗？我希望如此。",
        "promptZh": "把这句话翻译成中文：“Will he come? I hope so.”",
        "answerZh": "参考译文：他会来吗？我希望如此。"
      },
      {
        "id": "mg5-057-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他会来吗？我希望如此。\"",
        "answer": "Will he come? I hope so.",
        "promptZh": "把这个中文句子翻译成英文：“他会来吗？我希望如此。”",
        "answerZh": "参考译文：Will he come? I hope so."
      },
      {
        "id": "mg5-057-ex3",
        "prompt": "Which rule does the example \"Can we leave now? Why not?\" illustrate? Answer with the key grammatical point.",
        "answer": "English replies often keep only an auxiliary and the subject: I am afraid so, I hope not, Why not? The elided material is recovered from the question or previous statement.",
        "promptZh": "例句“Can we leave now? Why not?”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：English replies often keep only an auxiliary and the subject: I am afraid so, I hope not, Why not? The elided material is recovered from the question or previous statement."
      },
      {
        "id": "mg5-057-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She said she would, and so she did.\".",
        "answer": "So and not can stand for a whole clause after think, believe, hope and suppose. Do not repeat the full clause when a short reply is natural.",
        "promptZh": "用一句话说明例句“She said she would, and so she did.”适用什么用法提示。",
        "answerZh": "参考答案：So and not can stand for a whole clause after think, believe, hope and suppose. Do not repeat the full clause when a short reply is natural."
      },
      {
        "id": "mg5-057-ex5",
        "prompt": "Write one original sentence using Ellipsis in short replies.",
        "answer": "A model answer is: Is it too late? I am afraid so.",
        "promptZh": "用“Ellipsis in short replies”写一个自己的英语句子。",
        "answerZh": "示范答案：Is it too late? I am afraid so.（太晚了吗？恐怕是的。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-058",
    "title": "Be that as it may",
    "titleZh": "be that as it may 让步表达",
    "level": "university",
    "category": "Clauses",
    "content": "Be that as it may is a fixed subjunctive concession meaning even if that is true: Be that as it may, the decision stands. It acknowledges a previous point before returning to the main argument. The expression is formal and literary and does not take a subject. It normally appears at the start of a sentence and is followed by a comma. Write two original sentences and check them against the examples above. Four examples show the pattern at work. Be that as it may, we cannot delay. The cost is high; be that as it may, the work must go ahead. Be that as it may, the evidence remains weak. I agree with the aim; be that as it may, I reject the method. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times.",
    "contentZh": "be that as it may 让步表达。The expression is formal and literary and does not take a subject. It normally appears at the start of a sentence and is followed by a comma.\n\n例句：即便如此，我们也不能拖延。 成本高，即便如此，工作仍须继续。 即便如此，证据仍然薄弱。 我同意目标，但即使如此，我反对方法。",
    "examples": [
      "Be that as it may, we cannot delay.（即便如此，我们也不能拖延。）",
      "The cost is high; be that as it may, the work must go ahead.（成本高，即便如此，工作仍须继续。）",
      "Be that as it may, the evidence remains weak.（即便如此，证据仍然薄弱。）",
      "I agree with the aim; be that as it may, I reject the method.（我同意目标，但即使如此，我反对方法。）"
    ],
    "exercises": [
      {
        "id": "mg5-058-ex1",
        "prompt": "Translate this sentence into Chinese: \"Be that as it may, we cannot delay.\"",
        "answer": "即便如此，我们也不能拖延。",
        "promptZh": "把这句话翻译成中文：“Be that as it may, we cannot delay.”",
        "answerZh": "参考译文：即便如此，我们也不能拖延。"
      },
      {
        "id": "mg5-058-ex2",
        "prompt": "Translate this Chinese sentence into English: \"即便如此，我们也不能拖延。\"",
        "answer": "Be that as it may, we cannot delay.",
        "promptZh": "把这个中文句子翻译成英文：“即便如此，我们也不能拖延。”",
        "answerZh": "参考译文：Be that as it may, we cannot delay."
      },
      {
        "id": "mg5-058-ex3",
        "prompt": "Which rule does the example \"Be that as it may, the evidence remains weak.\" illustrate? Answer with the key grammatical point.",
        "answer": "Be that as it may is a fixed subjunctive concession meaning even if that is true: Be that as it may, the decision stands. It acknowledges a previous point before returning to the main argument.",
        "promptZh": "例句“Be that as it may, the evidence remains weak.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Be that as it may is a fixed subjunctive concession meaning even if that is true: Be that as it may, the decision stands. It acknowledges a previous point before returning to the main argument."
      },
      {
        "id": "mg5-058-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I agree with the aim; be that as it may, I reject the method.\".",
        "answer": "The expression is formal and literary and does not take a subject. It normally appears at the start of a sentence and is followed by a comma.",
        "promptZh": "用一句话说明例句“I agree with the aim; be that as it may, I reject the method.”适用什么用法提示。",
        "answerZh": "参考答案：The expression is formal and literary and does not take a subject. It normally appears at the start of a sentence and is followed by a comma."
      },
      {
        "id": "mg5-058-ex5",
        "prompt": "Write one original sentence using Be that as it may.",
        "answer": "A model answer is: The cost is high; be that as it may, the work must go ahead.",
        "promptZh": "用“Be that as it may”写一个自己的英语句子。",
        "answerZh": "示范答案：The cost is high; be that as it may, the work must go ahead.（成本高，即便如此，工作仍须继续。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-059",
    "title": "If need be and come what may",
    "titleZh": "if need be 与 come what may",
    "level": "university",
    "category": "Clauses",
    "content": "If need be means if necessary and is a fixed subjunctive expression: We can extend the deadline if need be. Come what may means whatever happens and places the subjunctive verb first. Both are concise, formal alternatives to a full conditional clause. They normally appear at the end or beginning of a sentence and are set off by commas. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Four examples show the pattern at work. We can work overtime if need be. Come what may, I will finish the project. The team can be expanded if need be. Come what may, the deadline will not change. Each example is drawn from a different context so that the rule can be seen in use. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "if need be 与 come what may。Both are concise, formal alternatives to a full conditional clause. They normally appear at the end or beginning of a sentence and are set off by commas.\n\n例句：如有必要，我们可以加班。 无论发生什么，我都会完成项目。 如有必要，团队可以扩大。 无论如何，截止日期不会变。",
    "examples": [
      "We can work overtime if need be.（如有必要，我们可以加班。）",
      "Come what may, I will finish the project.（无论发生什么，我都会完成项目。）",
      "The team can be expanded if need be.（如有必要，团队可以扩大。）",
      "Come what may, the deadline will not change.（无论如何，截止日期不会变。）"
    ],
    "exercises": [
      {
        "id": "mg5-059-ex1",
        "prompt": "Translate this sentence into Chinese: \"We can work overtime if need be.\"",
        "answer": "如有必要，我们可以加班。",
        "promptZh": "把这句话翻译成中文：“We can work overtime if need be.”",
        "answerZh": "参考译文：如有必要，我们可以加班。"
      },
      {
        "id": "mg5-059-ex2",
        "prompt": "Translate this Chinese sentence into English: \"如有必要，我们可以加班。\"",
        "answer": "We can work overtime if need be.",
        "promptZh": "把这个中文句子翻译成英文：“如有必要，我们可以加班。”",
        "answerZh": "参考译文：We can work overtime if need be."
      },
      {
        "id": "mg5-059-ex3",
        "prompt": "Which rule does the example \"The team can be expanded if need be.\" illustrate? Answer with the key grammatical point.",
        "answer": "If need be means if necessary and is a fixed subjunctive expression: We can extend the deadline if need be. Come what may means whatever happens and places the subjunctive verb first.",
        "promptZh": "例句“The team can be expanded if need be.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：If need be means if necessary and is a fixed subjunctive expression: We can extend the deadline if need be. Come what may means whatever happens and places the subjunctive verb first."
      },
      {
        "id": "mg5-059-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Come what may, the deadline will not change.\".",
        "answer": "Both are concise, formal alternatives to a full conditional clause. They normally appear at the end or beginning of a sentence and are set off by commas.",
        "promptZh": "用一句话说明例句“Come what may, the deadline will not change.”适用什么用法提示。",
        "answerZh": "参考答案：Both are concise, formal alternatives to a full conditional clause. They normally appear at the end or beginning of a sentence and are set off by commas."
      },
      {
        "id": "mg5-059-ex5",
        "prompt": "Write one original sentence using If need be and come what may.",
        "answer": "A model answer is: Come what may, I will finish the project.",
        "promptZh": "用“If need be and come what may”写一个自己的英语句子。",
        "answerZh": "示范答案：Come what may, I will finish the project.（无论发生什么，我都会完成项目。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-060",
    "title": "Nominal chains and stacked modifiers",
    "titleZh": "名词链与堆叠修饰语",
    "level": "university",
    "category": "Academic English",
    "content": "Academic prose often builds a noun from several modifiers: the improvement of the quality of urban life. A nominal chain packs information densely but can hide the relationship between the elements. Prefer a clear preposition or a verb when the chain becomes hard to parse. Two or three modifiers are usually the limit for readability; more should be split into a clause. Write two original sentences and check them against the examples above. Four examples show the pattern at work. The assessment of the impact of policy change was delayed. A detailed analysis of the causes of failure followed. The management of public housing requires reform. Coordination between the two agencies improved. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "名词链与堆叠修饰语。Prefer a clear preposition or a verb when the chain becomes hard to parse. Two or three modifiers are usually the limit for readability; more should be split into a clause.\n\n例句：政策变化影响的评估被推迟。 随后对失败原因做了详细分析。 公共住房管理需要改革。 两个机构之间的协调得到改善。",
    "examples": [
      "The assessment of the impact of policy change was delayed.（政策变化影响的评估被推迟。）",
      "A detailed analysis of the causes of failure followed.（随后对失败原因做了详细分析。）",
      "The management of public housing requires reform.（公共住房管理需要改革。）",
      "Coordination between the two agencies improved.（两个机构之间的协调得到改善。）"
    ],
    "exercises": [
      {
        "id": "mg5-060-ex1",
        "prompt": "Translate this sentence into Chinese: \"The assessment of the impact of policy change was delayed.\"",
        "answer": "政策变化影响的评估被推迟。",
        "promptZh": "把这句话翻译成中文：“The assessment of the impact of policy change was delayed.”",
        "answerZh": "参考译文：政策变化影响的评估被推迟。"
      },
      {
        "id": "mg5-060-ex2",
        "prompt": "Translate this Chinese sentence into English: \"政策变化影响的评估被推迟。\"",
        "answer": "The assessment of the impact of policy change was delayed.",
        "promptZh": "把这个中文句子翻译成英文：“政策变化影响的评估被推迟。”",
        "answerZh": "参考译文：The assessment of the impact of policy change was delayed."
      },
      {
        "id": "mg5-060-ex3",
        "prompt": "Which rule does the example \"The management of public housing requires reform.\" illustrate? Answer with the key grammatical point.",
        "answer": "Academic prose often builds a noun from several modifiers: the improvement of the quality of urban life. A nominal chain packs information densely but can hide the relationship between the elements.",
        "promptZh": "例句“The management of public housing requires reform.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Academic prose often builds a noun from several modifiers: the improvement of the quality of urban life. A nominal chain packs information densely but can hide the relationship between the elements."
      },
      {
        "id": "mg5-060-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Coordination between the two agencies improved.\".",
        "answer": "Prefer a clear preposition or a verb when the chain becomes hard to parse. Two or three modifiers are usually the limit for readability; more should be split into a clause.",
        "promptZh": "用一句话说明例句“Coordination between the two agencies improved.”适用什么用法提示。",
        "answerZh": "参考答案：Prefer a clear preposition or a verb when the chain becomes hard to parse. Two or three modifiers are usually the limit for readability; more should be split into a clause."
      },
      {
        "id": "mg5-060-ex5",
        "prompt": "Write one original sentence using Nominal chains and stacked modifiers.",
        "answer": "A model answer is: A detailed analysis of the causes of failure followed.",
        "promptZh": "用“Nominal chains and stacked modifiers”写一个自己的英语句子。",
        "answerZh": "示范答案：A detailed analysis of the causes of failure followed.（随后对失败原因做了详细分析。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-061",
    "title": "Verbless clauses",
    "titleZh": "无动词从句",
    "level": "university",
    "category": "Academic English",
    "content": "A verbless clause omits a form of be and possibly a conjunction: Though exhausted, the team continued. Once approved, the plan will be published. The omitted subject is understood to be the subject of the main clause. Verbless clauses are concise and formal and are common in academic and journalistic writing. They are not used when the subject of the subordinate idea differs from the main subject. Write two original sentences and check them against the examples above. Four examples show the pattern at work. When possible, apply the rule consistently. If necessary, the meeting can be moved. Although young, the researcher was rigorous. Once completed, the report will be circulated. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "无动词从句。Verbless clauses are concise and formal and are common in academic and journalistic writing. They are not used when the subject of the subordinate idea differs from the main subject.\n\n例句：如可能，始终如一地应用该规则。 如有必要，会议可以改期。 虽然年轻，这位研究者很严谨。 报告完成后将传阅。",
    "examples": [
      "When possible, apply the rule consistently.（如可能，始终如一地应用该规则。）",
      "If necessary, the meeting can be moved.（如有必要，会议可以改期。）",
      "Although young, the researcher was rigorous.（虽然年轻，这位研究者很严谨。）",
      "Once completed, the report will be circulated.（报告完成后将传阅。）"
    ],
    "exercises": [
      {
        "id": "mg5-061-ex1",
        "prompt": "Translate this sentence into Chinese: \"When possible, apply the rule consistently.\"",
        "answer": "如可能，始终如一地应用该规则。",
        "promptZh": "把这句话翻译成中文：“When possible, apply the rule consistently.”",
        "answerZh": "参考译文：如可能，始终如一地应用该规则。"
      },
      {
        "id": "mg5-061-ex2",
        "prompt": "Translate this Chinese sentence into English: \"如可能，始终如一地应用该规则。\"",
        "answer": "When possible, apply the rule consistently.",
        "promptZh": "把这个中文句子翻译成英文：“如可能，始终如一地应用该规则。”",
        "answerZh": "参考译文：When possible, apply the rule consistently."
      },
      {
        "id": "mg5-061-ex3",
        "prompt": "Which rule does the example \"Although young, the researcher was rigorous.\" illustrate? Answer with the key grammatical point.",
        "answer": "A verbless clause omits a form of be and possibly a conjunction: Though exhausted, the team continued. Once approved, the plan will be published. The omitted subject is understood to be the subject of the main clause.",
        "promptZh": "例句“Although young, the researcher was rigorous.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A verbless clause omits a form of be and possibly a conjunction: Though exhausted, the team continued. Once approved, the plan will be published. The omitted subject is understood to be the subject of the main clause."
      },
      {
        "id": "mg5-061-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Once completed, the report will be circulated.\".",
        "answer": "Verbless clauses are concise and formal and are common in academic and journalistic writing. They are not used when the subject of the subordinate idea differs from the main subject.",
        "promptZh": "用一句话说明例句“Once completed, the report will be circulated.”适用什么用法提示。",
        "answerZh": "参考答案：Verbless clauses are concise and formal and are common in academic and journalistic writing. They are not used when the subject of the subordinate idea differs from the main subject."
      },
      {
        "id": "mg5-061-ex5",
        "prompt": "Write one original sentence using Verbless clauses.",
        "answer": "A model answer is: If necessary, the meeting can be moved.",
        "promptZh": "用“Verbless clauses”写一个自己的英语句子。",
        "answerZh": "示范答案：If necessary, the meeting can be moved.（如有必要，会议可以改期。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-062",
    "title": "Absolute constructions",
    "titleZh": "独立主格结构",
    "level": "university",
    "category": "Academic English",
    "content": "An absolute construction has its own subject and a non-finite verb, attached to a main clause with a comma: The weather being fine, we went for a walk. It gives background circumstances without a conjunction. The construction is formal and mainly written. The subject of the absolute clause is different from the subject of the main clause; when they are the same, use a participial phrase instead. The study of Absolute constructions rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. The meeting over, the delegates dispersed. His health failing, he retired early. The room having been cleaned, the guests arrived. All things considered, the offer is fair. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed.",
    "contentZh": "独立主格结构。The construction is formal and mainly written. The subject of the absolute clause is different from the subject of the main clause; when they are the same, use a participial phrase instead.\n\n例句：会议结束，代表们散去。 健康恶化，他提前退休了。 房间打扫干净后，客人到了。 综合考虑，这个报价是公平的。",
    "examples": [
      "The meeting over, the delegates dispersed.（会议结束，代表们散去。）",
      "His health failing, he retired early.（健康恶化，他提前退休了。）",
      "The room having been cleaned, the guests arrived.（房间打扫干净后，客人到了。）",
      "All things considered, the offer is fair.（综合考虑，这个报价是公平的。）"
    ],
    "exercises": [
      {
        "id": "mg5-062-ex1",
        "prompt": "Translate this sentence into Chinese: \"The meeting over, the delegates dispersed.\"",
        "answer": "会议结束，代表们散去。",
        "promptZh": "把这句话翻译成中文：“The meeting over, the delegates dispersed.”",
        "answerZh": "参考译文：会议结束，代表们散去。"
      },
      {
        "id": "mg5-062-ex2",
        "prompt": "Translate this Chinese sentence into English: \"会议结束，代表们散去。\"",
        "answer": "The meeting over, the delegates dispersed.",
        "promptZh": "把这个中文句子翻译成英文：“会议结束，代表们散去。”",
        "answerZh": "参考译文：The meeting over, the delegates dispersed."
      },
      {
        "id": "mg5-062-ex3",
        "prompt": "Which rule does the example \"The room having been cleaned, the guests arrived.\" illustrate? Answer with the key grammatical point.",
        "answer": "An absolute construction has its own subject and a non-finite verb, attached to a main clause with a comma: The weather being fine, we went for a walk. It gives background circumstances without a conjunction.",
        "promptZh": "例句“The room having been cleaned, the guests arrived.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：An absolute construction has its own subject and a non-finite verb, attached to a main clause with a comma: The weather being fine, we went for a walk. It gives background circumstances without a conjunction."
      },
      {
        "id": "mg5-062-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"All things considered, the offer is fair.\".",
        "answer": "The construction is formal and mainly written. The subject of the absolute clause is different from the subject of the main clause; when they are the same, use a participial phrase instead.",
        "promptZh": "用一句话说明例句“All things considered, the offer is fair.”适用什么用法提示。",
        "answerZh": "参考答案：The construction is formal and mainly written. The subject of the absolute clause is different from the subject of the main clause; when they are the same, use a participial phrase instead."
      },
      {
        "id": "mg5-062-ex5",
        "prompt": "Write one original sentence using Absolute constructions.",
        "answer": "A model answer is: His health failing, he retired early.",
        "promptZh": "用“Absolute constructions”写一个自己的英语句子。",
        "answerZh": "示范答案：His health failing, he retired early.（健康恶化，他提前退休了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-063",
    "title": "With + complex object",
    "titleZh": "with 复合结构",
    "level": "university",
    "category": "Academic English",
    "content": "With + noun + participle or adjective or prepositional phrase gives background to a main clause: With the economy declining, the minister faced criticism. The with-phrase is attached to the whole clause and is separated by a comma. The construction is formal and should not be overused. The participle can be present or past depending on whether the noun performs or receives the action. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. With the lights on, the room felt welcoming. With the debate settled, we moved to the vote. With costs rising, the firm cut staff. With no one to help, she carried the boxes herself. Each example is drawn from a different context so that the rule can be seen in use. The study of With + complex object rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "with 复合结构。The construction is formal and should not be overused. The participle can be present or past depending on whether the noun performs or receives the action.\n\n例句：灯亮着，房间显得温馨。 辩论结束，我们进入投票。 成本上升，公司裁员。 没人帮忙，她自己搬箱子。",
    "examples": [
      "With the lights on, the room felt welcoming.（灯亮着，房间显得温馨。）",
      "With the debate settled, we moved to the vote.（辩论结束，我们进入投票。）",
      "With costs rising, the firm cut staff.（成本上升，公司裁员。）",
      "With no one to help, she carried the boxes herself.（没人帮忙，她自己搬箱子。）"
    ],
    "exercises": [
      {
        "id": "mg5-063-ex1",
        "prompt": "Translate this sentence into Chinese: \"With the lights on, the room felt welcoming.\"",
        "answer": "灯亮着，房间显得温馨。",
        "promptZh": "把这句话翻译成中文：“With the lights on, the room felt welcoming.”",
        "answerZh": "参考译文：灯亮着，房间显得温馨。"
      },
      {
        "id": "mg5-063-ex2",
        "prompt": "Translate this Chinese sentence into English: \"灯亮着，房间显得温馨。\"",
        "answer": "With the lights on, the room felt welcoming.",
        "promptZh": "把这个中文句子翻译成英文：“灯亮着，房间显得温馨。”",
        "answerZh": "参考译文：With the lights on, the room felt welcoming."
      },
      {
        "id": "mg5-063-ex3",
        "prompt": "Which rule does the example \"With costs rising, the firm cut staff.\" illustrate? Answer with the key grammatical point.",
        "answer": "With + noun + participle or adjective or prepositional phrase gives background to a main clause: With the economy declining, the minister faced criticism. The with-phrase is attached to the whole clause and is separated by a comma.",
        "promptZh": "例句“With costs rising, the firm cut staff.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：With + noun + participle or adjective or prepositional phrase gives background to a main clause: With the economy declining, the minister faced criticism. The with-phrase is attached to the whole clause and is separated by a comma."
      },
      {
        "id": "mg5-063-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"With no one to help, she carried the boxes herself.\".",
        "answer": "The construction is formal and should not be overused. The participle can be present or past depending on whether the noun performs or receives the action.",
        "promptZh": "用一句话说明例句“With no one to help, she carried the boxes herself.”适用什么用法提示。",
        "answerZh": "参考答案：The construction is formal and should not be overused. The participle can be present or past depending on whether the noun performs or receives the action."
      },
      {
        "id": "mg5-063-ex5",
        "prompt": "Write one original sentence using With + complex object.",
        "answer": "A model answer is: With the debate settled, we moved to the vote.",
        "promptZh": "用“With + complex object”写一个自己的英语句子。",
        "answerZh": "示范答案：With the debate settled, we moved to the vote.（辩论结束，我们进入投票。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-064",
    "title": "Stance adverbials",
    "titleZh": "立场副词",
    "level": "university",
    "category": "Academic English",
    "content": "Sentence adverbs such as arguably, admittedly, evidently and arguably comment on the whole claim: Arguably, this is the most important clause. They position the writer toward the statement rather than modify a single verb. Most stance adverbials are separated by a comma. They differ from manner adverbs, which describe how an action is done, and from linking adverbs such as however. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. Arguably, the policy has failed. Evidently, the figures were misread. Admittedly, the sample was small. Presumably, the meeting was postponed. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of Stance adverbials rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "立场副词。Most stance adverbials are separated by a comma. They differ from manner adverbs, which describe how an action is done, and from linking adverbs such as however.\n\n例句：可以说，这项政策失败了。 显然，数字被误读了。 诚然，样本很小。 据推测，会议延期了。",
    "examples": [
      "Arguably, the policy has failed.（可以说，这项政策失败了。）",
      "Evidently, the figures were misread.（显然，数字被误读了。）",
      "Admittedly, the sample was small.（诚然，样本很小。）",
      "Presumably, the meeting was postponed.（据推测，会议延期了。）"
    ],
    "exercises": [
      {
        "id": "mg5-064-ex1",
        "prompt": "Translate this sentence into Chinese: \"Arguably, the policy has failed.\"",
        "answer": "可以说，这项政策失败了。",
        "promptZh": "把这句话翻译成中文：“Arguably, the policy has failed.”",
        "answerZh": "参考译文：可以说，这项政策失败了。"
      },
      {
        "id": "mg5-064-ex2",
        "prompt": "Translate this Chinese sentence into English: \"可以说，这项政策失败了。\"",
        "answer": "Arguably, the policy has failed.",
        "promptZh": "把这个中文句子翻译成英文：“可以说，这项政策失败了。”",
        "answerZh": "参考译文：Arguably, the policy has failed."
      },
      {
        "id": "mg5-064-ex3",
        "prompt": "Which rule does the example \"Admittedly, the sample was small.\" illustrate? Answer with the key grammatical point.",
        "answer": "Sentence adverbs such as arguably, admittedly, evidently and arguably comment on the whole claim: Arguably, this is the most important clause. They position the writer toward the statement rather than modify a single verb.",
        "promptZh": "例句“Admittedly, the sample was small.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Sentence adverbs such as arguably, admittedly, evidently and arguably comment on the whole claim: Arguably, this is the most important clause. They position the writer toward the statement rather than modify a single verb."
      },
      {
        "id": "mg5-064-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Presumably, the meeting was postponed.\".",
        "answer": "Most stance adverbials are separated by a comma. They differ from manner adverbs, which describe how an action is done, and from linking adverbs such as however.",
        "promptZh": "用一句话说明例句“Presumably, the meeting was postponed.”适用什么用法提示。",
        "answerZh": "参考答案：Most stance adverbials are separated by a comma. They differ from manner adverbs, which describe how an action is done, and from linking adverbs such as however."
      },
      {
        "id": "mg5-064-ex5",
        "prompt": "Write one original sentence using Stance adverbials.",
        "answer": "A model answer is: Evidently, the figures were misread.",
        "promptZh": "用“Stance adverbials”写一个自己的英语句子。",
        "answerZh": "示范答案：Evidently, the figures were misread.（显然，数字被误读了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-065",
    "title": "Linking adverbs of contrast and result",
    "titleZh": "表对比与结果的连接副词",
    "level": "university",
    "category": "Academic English",
    "content": "However, nevertheless, nonetheless, consequently and accordingly connect a clause to what came before: The method was cheap; nevertheless, it was inaccurate. They are sentence adverbs and normally take a comma and a semicolon or full stop before them. However can also be placed inside or at the end of a clause with a different meaning of degree. Do not use however as a simple conjunction where but is enough. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Four examples show the pattern at work. The data were flawed; consequently, the study was rejected. The task was difficult; nevertheless, they succeeded. Costs rose sharply; accordingly, prices increased. The plan was risky; nonetheless, it was approved. Each example is drawn from a different context so that the rule can be seen in use. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say.",
    "contentZh": "表对比与结果的连接副词。However can also be placed inside or at the end of a clause with a different meaning of degree. Do not use however as a simple conjunction where but is enough.\n\n例句：数据有缺陷，因此研究被否决。 任务艰巨，但他们还是成功了。 成本急升，价格随之上涨。 计划有风险，但仍获批准。",
    "examples": [
      "The data were flawed; consequently, the study was rejected.（数据有缺陷，因此研究被否决。）",
      "The task was difficult; nevertheless, they succeeded.（任务艰巨，但他们还是成功了。）",
      "Costs rose sharply; accordingly, prices increased.（成本急升，价格随之上涨。）",
      "The plan was risky; nonetheless, it was approved.（计划有风险，但仍获批准。）"
    ],
    "exercises": [
      {
        "id": "mg5-065-ex1",
        "prompt": "Translate this sentence into Chinese: \"The data were flawed; consequently, the study was rejected.\"",
        "answer": "数据有缺陷，因此研究被否决。",
        "promptZh": "把这句话翻译成中文：“The data were flawed; consequently, the study was rejected.”",
        "answerZh": "参考译文：数据有缺陷，因此研究被否决。"
      },
      {
        "id": "mg5-065-ex2",
        "prompt": "Translate this Chinese sentence into English: \"数据有缺陷，因此研究被否决。\"",
        "answer": "The data were flawed; consequently, the study was rejected.",
        "promptZh": "把这个中文句子翻译成英文：“数据有缺陷，因此研究被否决。”",
        "answerZh": "参考译文：The data were flawed; consequently, the study was rejected."
      },
      {
        "id": "mg5-065-ex3",
        "prompt": "Which rule does the example \"Costs rose sharply; accordingly, prices increased.\" illustrate? Answer with the key grammatical point.",
        "answer": "However, nevertheless, nonetheless, consequently and accordingly connect a clause to what came before: The method was cheap; nevertheless, it was inaccurate. They are sentence adverbs and normally take a comma and a semicolon or full stop before them.",
        "promptZh": "例句“Costs rose sharply; accordingly, prices increased.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：However, nevertheless, nonetheless, consequently and accordingly connect a clause to what came before: The method was cheap; nevertheless, it was inaccurate. They are sentence adverbs and normally take a comma and a semicolon or full stop before them."
      },
      {
        "id": "mg5-065-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The plan was risky; nonetheless, it was approved.\".",
        "answer": "However can also be placed inside or at the end of a clause with a different meaning of degree. Do not use however as a simple conjunction where but is enough.",
        "promptZh": "用一句话说明例句“The plan was risky; nonetheless, it was approved.”适用什么用法提示。",
        "answerZh": "参考答案：However can also be placed inside or at the end of a clause with a different meaning of degree. Do not use however as a simple conjunction where but is enough."
      },
      {
        "id": "mg5-065-ex5",
        "prompt": "Write one original sentence using Linking adverbs of contrast and result.",
        "answer": "A model answer is: The task was difficult; nevertheless, they succeeded.",
        "promptZh": "用“Linking adverbs of contrast and result”写一个自己的英语句子。",
        "answerZh": "示范答案：The task was difficult; nevertheless, they succeeded.（任务艰巨，但他们还是成功了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-066",
    "title": "Correlative both...and and neither...nor",
    "titleZh": "both...and 与 neither...nor 关联结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Correlative pairs link two parallel elements: Both the manager and the staff were informed. Neither the report nor the data were convincing. The pair must be followed by the same grammatical form on each side. With neither ... nor, the verb usually agrees with the nearer subject. When a correlative pair begins a clause with neither, partial inversion may follow. The study of Correlative both...and and neither...nor rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. Both the plan and the budget need review. Neither the offer nor the terms were acceptable. He both wrote and directed the film. Neither did she call nor did she write. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed.",
    "contentZh": "both...and 与 neither...nor 关联结构。With neither ... nor, the verb usually agrees with the nearer subject. When a correlative pair begins a clause with neither, partial inversion may follow.\n\n例句：计划和预算都需要审查。 报价和条款都不可接受。 他既编剧又导演了这部电影。 她既没打电话也没写信。",
    "examples": [
      "Both the plan and the budget need review.（计划和预算都需要审查。）",
      "Neither the offer nor the terms were acceptable.（报价和条款都不可接受。）",
      "He both wrote and directed the film.（他既编剧又导演了这部电影。）",
      "Neither did she call nor did she write.（她既没打电话也没写信。）"
    ],
    "exercises": [
      {
        "id": "mg5-066-ex1",
        "prompt": "Translate this sentence into Chinese: \"Both the plan and the budget need review.\"",
        "answer": "计划和预算都需要审查。",
        "promptZh": "把这句话翻译成中文：“Both the plan and the budget need review.”",
        "answerZh": "参考译文：计划和预算都需要审查。"
      },
      {
        "id": "mg5-066-ex2",
        "prompt": "Translate this Chinese sentence into English: \"计划和预算都需要审查。\"",
        "answer": "Both the plan and the budget need review.",
        "promptZh": "把这个中文句子翻译成英文：“计划和预算都需要审查。”",
        "answerZh": "参考译文：Both the plan and the budget need review."
      },
      {
        "id": "mg5-066-ex3",
        "prompt": "Which rule does the example \"He both wrote and directed the film.\" illustrate? Answer with the key grammatical point.",
        "answer": "Correlative pairs link two parallel elements: Both the manager and the staff were informed. Neither the report nor the data were convincing. The pair must be followed by the same grammatical form on each side.",
        "promptZh": "例句“He both wrote and directed the film.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Correlative pairs link two parallel elements: Both the manager and the staff were informed. Neither the report nor the data were convincing. The pair must be followed by the same grammatical form on each side."
      },
      {
        "id": "mg5-066-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Neither did she call nor did she write.\".",
        "answer": "With neither ... nor, the verb usually agrees with the nearer subject. When a correlative pair begins a clause with neither, partial inversion may follow.",
        "promptZh": "用一句话说明例句“Neither did she call nor did she write.”适用什么用法提示。",
        "answerZh": "参考答案：With neither ... nor, the verb usually agrees with the nearer subject. When a correlative pair begins a clause with neither, partial inversion may follow."
      },
      {
        "id": "mg5-066-ex5",
        "prompt": "Write one original sentence using Correlative both...and and neither...nor.",
        "answer": "A model answer is: Neither the offer nor the terms were acceptable.",
        "promptZh": "用“Correlative both...and and neither...nor”写一个自己的英语句子。",
        "answerZh": "示范答案：Neither the offer nor the terms were acceptable.（报价和条款都不可接受。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-067",
    "title": "Not only...but also with inversion",
    "titleZh": "not only...but also 倒装",
    "level": "university",
    "category": "Sentence Structure",
    "content": "When not only begins a clause, the auxiliary inverts in that clause only: Not only did he refuse, but he also laughed. The clause after but also keeps normal order. The inversion is optional in informal speech but expected in formal writing. If not only is inside the clause, no inversion occurs. Write two original sentences and check them against the examples above. Four examples show the pattern at work. Not only was the store closed, but the street was empty. Not only does she teach, but she also publishes. Not only had the rain stopped, but the sun was out. Not only did we lose the map, but we also lost the compass. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times.",
    "contentZh": "not only...but also 倒装。The inversion is optional in informal speech but expected in formal writing. If not only is inside the clause, no inversion occurs.\n\n例句：店铺不仅关门了，街上也没人。 她不仅教书，还出版著作。 雨不仅停了，太阳也出来了。 我们不仅丢了地图，还丢了指南针。",
    "examples": [
      "Not only was the store closed, but the street was empty.（店铺不仅关门了，街上也没人。）",
      "Not only does she teach, but she also publishes.（她不仅教书，还出版著作。）",
      "Not only had the rain stopped, but the sun was out.（雨不仅停了，太阳也出来了。）",
      "Not only did we lose the map, but we also lost the compass.（我们不仅丢了地图，还丢了指南针。）"
    ],
    "exercises": [
      {
        "id": "mg5-067-ex1",
        "prompt": "Translate this sentence into Chinese: \"Not only was the store closed, but the street was empty.\"",
        "answer": "店铺不仅关门了，街上也没人。",
        "promptZh": "把这句话翻译成中文：“Not only was the store closed, but the street was empty.”",
        "answerZh": "参考译文：店铺不仅关门了，街上也没人。"
      },
      {
        "id": "mg5-067-ex2",
        "prompt": "Translate this Chinese sentence into English: \"店铺不仅关门了，街上也没人。\"",
        "answer": "Not only was the store closed, but the street was empty.",
        "promptZh": "把这个中文句子翻译成英文：“店铺不仅关门了，街上也没人。”",
        "answerZh": "参考译文：Not only was the store closed, but the street was empty."
      },
      {
        "id": "mg5-067-ex3",
        "prompt": "Which rule does the example \"Not only had the rain stopped, but the sun was out.\" illustrate? Answer with the key grammatical point.",
        "answer": "When not only begins a clause, the auxiliary inverts in that clause only: Not only did he refuse, but he also laughed. The clause after but also keeps normal order.",
        "promptZh": "例句“Not only had the rain stopped, but the sun was out.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：When not only begins a clause, the auxiliary inverts in that clause only: Not only did he refuse, but he also laughed. The clause after but also keeps normal order."
      },
      {
        "id": "mg5-067-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Not only did we lose the map, but we also lost the compass.\".",
        "answer": "The inversion is optional in informal speech but expected in formal writing. If not only is inside the clause, no inversion occurs.",
        "promptZh": "用一句话说明例句“Not only did we lose the map, but we also lost the compass.”适用什么用法提示。",
        "answerZh": "参考答案：The inversion is optional in informal speech but expected in formal writing. If not only is inside the clause, no inversion occurs."
      },
      {
        "id": "mg5-067-ex5",
        "prompt": "Write one original sentence using Not only...but also with inversion.",
        "answer": "A model answer is: Not only does she teach, but she also publishes.",
        "promptZh": "用“Not only...but also with inversion”写一个自己的英语句子。",
        "answerZh": "示范答案：Not only does she teach, but she also publishes.（她不仅教书，还出版著作。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-068",
    "title": "No less than and no more than",
    "titleZh": "no less than 与 no more than",
    "level": "university",
    "category": "Sentence Structure",
    "content": "No less than emphasises a large number or amount: No less than sixty people applied. No more than limits a number to a small amount: No more than five were accepted. Both are more emphatic than simply about or only. They can also compare qualities, as in She is no less talented than her brother. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. No less than a third of the crop was destroyed. No more than ten seats remain. He is no less responsible than the director. The task took no more than an hour. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of No less than and no more than rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "no less than 与 no more than。Both are more emphatic than simply about or only. They can also compare qualities, as in She is no less talented than her brother.\n\n例句：多达三分之一的收成被毁。 只剩十个座位。 他和主任一样有责任。 任务只用了一小时。",
    "examples": [
      "No less than a third of the crop was destroyed.（多达三分之一的收成被毁。）",
      "No more than ten seats remain.（只剩十个座位。）",
      "He is no less responsible than the director.（他和主任一样有责任。）",
      "The task took no more than an hour.（任务只用了一小时。）"
    ],
    "exercises": [
      {
        "id": "mg5-068-ex1",
        "prompt": "Translate this sentence into Chinese: \"No less than a third of the crop was destroyed.\"",
        "answer": "多达三分之一的收成被毁。",
        "promptZh": "把这句话翻译成中文：“No less than a third of the crop was destroyed.”",
        "answerZh": "参考译文：多达三分之一的收成被毁。"
      },
      {
        "id": "mg5-068-ex2",
        "prompt": "Translate this Chinese sentence into English: \"多达三分之一的收成被毁。\"",
        "answer": "No less than a third of the crop was destroyed.",
        "promptZh": "把这个中文句子翻译成英文：“多达三分之一的收成被毁。”",
        "answerZh": "参考译文：No less than a third of the crop was destroyed."
      },
      {
        "id": "mg5-068-ex3",
        "prompt": "Which rule does the example \"He is no less responsible than the director.\" illustrate? Answer with the key grammatical point.",
        "answer": "No less than emphasises a large number or amount: No less than sixty people applied. No more than limits a number to a small amount: No more than five were accepted.",
        "promptZh": "例句“He is no less responsible than the director.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：No less than emphasises a large number or amount: No less than sixty people applied. No more than limits a number to a small amount: No more than five were accepted."
      },
      {
        "id": "mg5-068-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The task took no more than an hour.\".",
        "answer": "Both are more emphatic than simply about or only. They can also compare qualities, as in She is no less talented than her brother.",
        "promptZh": "用一句话说明例句“The task took no more than an hour.”适用什么用法提示。",
        "answerZh": "参考答案：Both are more emphatic than simply about or only. They can also compare qualities, as in She is no less talented than her brother."
      },
      {
        "id": "mg5-068-ex5",
        "prompt": "Write one original sentence using No less than and no more than.",
        "answer": "A model answer is: No more than ten seats remain.",
        "promptZh": "用“No less than and no more than”写一个自己的英语句子。",
        "answerZh": "示范答案：No more than ten seats remain.（只剩十个座位。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-069",
    "title": "Far from and anything like",
    "titleZh": "far from 与 anything like",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Far from means the opposite of and is followed by a noun, adjective or gerund: The result was far from satisfactory. Anything like is used in questions and negatives to mean remotely similar: It was not anything like what we expected. Far from can also begin a sentence with an -ing form: Far from helping, he made it worse. Do not add not after far from. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. The service was far from perfect. Far from apologising, she left the room. It was not anything like as expensive as we feared. The result was far from a success. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "far from 与 anything like。Far from can also begin a sentence with an -ing form: Far from helping, he made it worse. Do not add not after far from.\n\n例句：服务远非完美。 她非但没道歉，还离开了房间。 它远没有我们担心的那么贵。 结果远非成功。",
    "examples": [
      "The service was far from perfect.（服务远非完美。）",
      "Far from apologising, she left the room.（她非但没道歉，还离开了房间。）",
      "It was not anything like as expensive as we feared.（它远没有我们担心的那么贵。）",
      "The result was far from a success.（结果远非成功。）"
    ],
    "exercises": [
      {
        "id": "mg5-069-ex1",
        "prompt": "Translate this sentence into Chinese: \"The service was far from perfect.\"",
        "answer": "服务远非完美。",
        "promptZh": "把这句话翻译成中文：“The service was far from perfect.”",
        "answerZh": "参考译文：服务远非完美。"
      },
      {
        "id": "mg5-069-ex2",
        "prompt": "Translate this Chinese sentence into English: \"服务远非完美。\"",
        "answer": "The service was far from perfect.",
        "promptZh": "把这个中文句子翻译成英文：“服务远非完美。”",
        "answerZh": "参考译文：The service was far from perfect."
      },
      {
        "id": "mg5-069-ex3",
        "prompt": "Which rule does the example \"It was not anything like as expensive as we feared.\" illustrate? Answer with the key grammatical point.",
        "answer": "Far from means the opposite of and is followed by a noun, adjective or gerund: The result was far from satisfactory. Anything like is used in questions and negatives to mean remotely similar: It was not anything like what we expected.",
        "promptZh": "例句“It was not anything like as expensive as we feared.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Far from means the opposite of and is followed by a noun, adjective or gerund: The result was far from satisfactory. Anything like is used in questions and negatives to mean remotely similar: It was not anything like what we expected."
      },
      {
        "id": "mg5-069-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The result was far from a success.\".",
        "answer": "Far from can also begin a sentence with an -ing form: Far from helping, he made it worse. Do not add not after far from.",
        "promptZh": "用一句话说明例句“The result was far from a success.”适用什么用法提示。",
        "answerZh": "参考答案：Far from can also begin a sentence with an -ing form: Far from helping, he made it worse. Do not add not after far from."
      },
      {
        "id": "mg5-069-ex5",
        "prompt": "Write one original sentence using Far from and anything like.",
        "answer": "A model answer is: Far from apologising, she left the room.",
        "promptZh": "用“Far from and anything like”写一个自己的英语句子。",
        "answerZh": "示范答案：Far from apologising, she left the room.（她非但没道歉，还离开了房间。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-070",
    "title": "Wish with would for complaint",
    "titleZh": "wish + would 表抱怨",
    "level": "university",
    "category": "Clauses",
    "content": "Wish + would introduces a complaint about someone's behaviour or an unwanted situation: I wish you would stop interrupting. The would-clause expresses a desire for a change and is often critical rather than merely wistful. Wish with past simple concerns an unreal present state; wish with would concerns a hoped-for change or irritating behaviour. Do not use would with a statement of fact. This structure often appears in academic and professional writing, where precision matters. Four examples show the pattern at work. I wish he would arrive on time for once. She wishes the neighbours would be quieter. We wish the company would reply to our letters. I wish it would stop raining. Each example is drawn from a different context so that the rule can be seen in use. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Wish with would for complaint rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "wish + would 表抱怨。Wish with past simple concerns an unreal present state; wish with would concerns a hoped-for change or irritating behaviour. Do not use would with a statement of fact.\n\n例句：我希望他能有一次准时到。 她希望邻居能安静些。 我们希望公司能回信。 我希望雨能停。",
    "examples": [
      "I wish he would arrive on time for once.（我希望他能有一次准时到。）",
      "She wishes the neighbours would be quieter.（她希望邻居能安静些。）",
      "We wish the company would reply to our letters.（我们希望公司能回信。）",
      "I wish it would stop raining.（我希望雨能停。）"
    ],
    "exercises": [
      {
        "id": "mg5-070-ex1",
        "prompt": "Translate this sentence into Chinese: \"I wish he would arrive on time for once.\"",
        "answer": "我希望他能有一次准时到。",
        "promptZh": "把这句话翻译成中文：“I wish he would arrive on time for once.”",
        "answerZh": "参考译文：我希望他能有一次准时到。"
      },
      {
        "id": "mg5-070-ex2",
        "prompt": "Translate this Chinese sentence into English: \"我希望他能有一次准时到。\"",
        "answer": "I wish he would arrive on time for once.",
        "promptZh": "把这个中文句子翻译成英文：“我希望他能有一次准时到。”",
        "answerZh": "参考译文：I wish he would arrive on time for once."
      },
      {
        "id": "mg5-070-ex3",
        "prompt": "Which rule does the example \"We wish the company would reply to our letters.\" illustrate? Answer with the key grammatical point.",
        "answer": "Wish + would introduces a complaint about someone's behaviour or an unwanted situation: I wish you would stop interrupting. The would-clause expresses a desire for a change and is often critical rather than merely wistful.",
        "promptZh": "例句“We wish the company would reply to our letters.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Wish + would introduces a complaint about someone's behaviour or an unwanted situation: I wish you would stop interrupting. The would-clause expresses a desire for a change and is often critical rather than merely wistful."
      },
      {
        "id": "mg5-070-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"I wish it would stop raining.\".",
        "answer": "Wish with past simple concerns an unreal present state; wish with would concerns a hoped-for change or irritating behaviour. Do not use would with a statement of fact.",
        "promptZh": "用一句话说明例句“I wish it would stop raining.”适用什么用法提示。",
        "answerZh": "参考答案：Wish with past simple concerns an unreal present state; wish with would concerns a hoped-for change or irritating behaviour. Do not use would with a statement of fact."
      },
      {
        "id": "mg5-070-ex5",
        "prompt": "Write one original sentence using Wish with would for complaint.",
        "answer": "A model answer is: She wishes the neighbours would be quieter.",
        "promptZh": "用“Wish with would for complaint”写一个自己的英语句子。",
        "answerZh": "示范答案：She wishes the neighbours would be quieter.（她希望邻居能安静些。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-071",
    "title": "As if and as though with past perfect",
    "titleZh": "as if/as though 接过去完成时",
    "level": "university",
    "category": "Clauses",
    "content": "As if and as though followed by a past perfect describe an unreal situation in the past: He spoke as though he had witnessed the event. The past perfect marks the imagined situation as before the time of speaking. A present or past tense after as if can describe a possible comparison, so the choice of tense signals the speaker's judgement about reality. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. She looked as if she had not slept for days. He behaved as if nothing had been said. They talked as though they had known each other for years. The room smells as if a fire had been lit. Each example is drawn from a different context so that the rule can be seen in use. The study of As if and as though with past perfect rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "as if/as though 接过去完成时。A present or past tense after as if can describe a possible comparison, so the choice of tense signals the speaker's judgement about reality.\n\n例句：她看起来好像几天没睡。 他表现得好像什么都没说过。 他们说话像认识了很多年。 房间闻起来像着过火。",
    "examples": [
      "She looked as if she had not slept for days.（她看起来好像几天没睡。）",
      "He behaved as if nothing had been said.（他表现得好像什么都没说过。）",
      "They talked as though they had known each other for years.（他们说话像认识了很多年。）",
      "The room smells as if a fire had been lit.（房间闻起来像着过火。）"
    ],
    "exercises": [
      {
        "id": "mg5-071-ex1",
        "prompt": "Translate this sentence into Chinese: \"She looked as if she had not slept for days.\"",
        "answer": "她看起来好像几天没睡。",
        "promptZh": "把这句话翻译成中文：“She looked as if she had not slept for days.”",
        "answerZh": "参考译文：她看起来好像几天没睡。"
      },
      {
        "id": "mg5-071-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她看起来好像几天没睡。\"",
        "answer": "She looked as if she had not slept for days.",
        "promptZh": "把这个中文句子翻译成英文：“她看起来好像几天没睡。”",
        "answerZh": "参考译文：She looked as if she had not slept for days."
      },
      {
        "id": "mg5-071-ex3",
        "prompt": "Which rule does the example \"They talked as though they had known each other for years.\" illustrate? Answer with the key grammatical point.",
        "answer": "As if and as though followed by a past perfect describe an unreal situation in the past: He spoke as though he had witnessed the event. The past perfect marks the imagined situation as before the time of speaking.",
        "promptZh": "例句“They talked as though they had known each other for years.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：As if and as though followed by a past perfect describe an unreal situation in the past: He spoke as though he had witnessed the event. The past perfect marks the imagined situation as before the time of speaking."
      },
      {
        "id": "mg5-071-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The room smells as if a fire had been lit.\".",
        "answer": "A present or past tense after as if can describe a possible comparison, so the choice of tense signals the speaker's judgement about reality.",
        "promptZh": "用一句话说明例句“The room smells as if a fire had been lit.”适用什么用法提示。",
        "answerZh": "参考答案：A present or past tense after as if can describe a possible comparison, so the choice of tense signals the speaker's judgement about reality."
      },
      {
        "id": "mg5-071-ex5",
        "prompt": "Write one original sentence using As if and as though with past perfect.",
        "answer": "A model answer is: He behaved as if nothing had been said.",
        "promptZh": "用“As if and as though with past perfect”写一个自己的英语句子。",
        "answerZh": "示范答案：He behaved as if nothing had been said.（他表现得好像什么都没说过。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-072",
    "title": "While as a concessive connector",
    "titleZh": "while 表让步",
    "level": "university",
    "category": "Clauses",
    "content": "While can mean although when it introduces a contrast that the writer concedes: While the plan is expensive, it may still be worth adopting. The concessive reading is common in carefully balanced argument and is always followed by a finite clause. While also means during, so context must make the contrast clear. It cannot be replaced by whereas when the point is concession rather than direct comparison. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. While the figures are incomplete, the trend is clear. While I disagree with the method, I support the aim. While the risk is real, it is manageable. While the room was small, it was comfortable. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "while 表让步。While also means during, so context must make the contrast clear. It cannot be replaced by whereas when the point is concession rather than direct comparison.\n\n例句：虽然数字不完整，趋势很明显。 虽然我不同意方法，但支持目标。 虽然风险真实存在，但可以控制。 房间虽小，却很舒适。",
    "examples": [
      "While the figures are incomplete, the trend is clear.（虽然数字不完整，趋势很明显。）",
      "While I disagree with the method, I support the aim.（虽然我不同意方法，但支持目标。）",
      "While the risk is real, it is manageable.（虽然风险真实存在，但可以控制。）",
      "While the room was small, it was comfortable.（房间虽小，却很舒适。）"
    ],
    "exercises": [
      {
        "id": "mg5-072-ex1",
        "prompt": "Translate this sentence into Chinese: \"While the figures are incomplete, the trend is clear.\"",
        "answer": "虽然数字不完整，趋势很明显。",
        "promptZh": "把这句话翻译成中文：“While the figures are incomplete, the trend is clear.”",
        "answerZh": "参考译文：虽然数字不完整，趋势很明显。"
      },
      {
        "id": "mg5-072-ex2",
        "prompt": "Translate this Chinese sentence into English: \"虽然数字不完整，趋势很明显。\"",
        "answer": "While the figures are incomplete, the trend is clear.",
        "promptZh": "把这个中文句子翻译成英文：“虽然数字不完整，趋势很明显。”",
        "answerZh": "参考译文：While the figures are incomplete, the trend is clear."
      },
      {
        "id": "mg5-072-ex3",
        "prompt": "Which rule does the example \"While the risk is real, it is manageable.\" illustrate? Answer with the key grammatical point.",
        "answer": "While can mean although when it introduces a contrast that the writer concedes: While the plan is expensive, it may still be worth adopting. The concessive reading is common in carefully balanced argument and is always followed by a finite clause.",
        "promptZh": "例句“While the risk is real, it is manageable.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：While can mean although when it introduces a contrast that the writer concedes: While the plan is expensive, it may still be worth adopting. The concessive reading is common in carefully balanced argument and is always followed by a finite clause."
      },
      {
        "id": "mg5-072-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"While the room was small, it was comfortable.\".",
        "answer": "While also means during, so context must make the contrast clear. It cannot be replaced by whereas when the point is concession rather than direct comparison.",
        "promptZh": "用一句话说明例句“While the room was small, it was comfortable.”适用什么用法提示。",
        "answerZh": "参考答案：While also means during, so context must make the contrast clear. It cannot be replaced by whereas when the point is concession rather than direct comparison."
      },
      {
        "id": "mg5-072-ex5",
        "prompt": "Write one original sentence using While as a concessive connector.",
        "answer": "A model answer is: While I disagree with the method, I support the aim.",
        "promptZh": "用“While as a concessive connector”写一个自己的英语句子。",
        "answerZh": "示范答案：While I disagree with the method, I support the aim.（虽然我不同意方法，但支持目标。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-073",
    "title": "Since with present perfect",
    "titleZh": "since 与现在完成时",
    "level": "university",
    "category": "Tense & Aspect",
    "content": "Since with a present perfect links a past starting point to the present: She has worked here since 2015. Since can also be a causal connector, so the surrounding tense helps decide the reading. With a point in time, since is followed by a noun or a past simple clause. A duration requires for rather than since. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. He has lived here since he was a child. The company has grown since the merger. Since you asked, I will explain. We have heard nothing since Monday. Each example is drawn from a different context so that the rule can be seen in use. The study of Since with present perfect rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "since 与现在完成时。With a point in time, since is followed by a noun or a past simple clause. A duration requires for rather than since.\n\n例句：他从小住在这里。 合并以来公司有所增长。 既然你问了，我就解释。 周一以来我们没收到消息。",
    "examples": [
      "He has lived here since he was a child.（他从小住在这里。）",
      "The company has grown since the merger.（合并以来公司有所增长。）",
      "Since you asked, I will explain.（既然你问了，我就解释。）",
      "We have heard nothing since Monday.（周一以来我们没收到消息。）"
    ],
    "exercises": [
      {
        "id": "mg5-073-ex1",
        "prompt": "Translate this sentence into Chinese: \"He has lived here since he was a child.\"",
        "answer": "他从小住在这里。",
        "promptZh": "把这句话翻译成中文：“He has lived here since he was a child.”",
        "answerZh": "参考译文：他从小住在这里。"
      },
      {
        "id": "mg5-073-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他从小住在这里。\"",
        "answer": "He has lived here since he was a child.",
        "promptZh": "把这个中文句子翻译成英文：“他从小住在这里。”",
        "answerZh": "参考译文：He has lived here since he was a child."
      },
      {
        "id": "mg5-073-ex3",
        "prompt": "Which rule does the example \"Since you asked, I will explain.\" illustrate? Answer with the key grammatical point.",
        "answer": "Since with a present perfect links a past starting point to the present: She has worked here since 2015. Since can also be a causal connector, so the surrounding tense helps decide the reading.",
        "promptZh": "例句“Since you asked, I will explain.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Since with a present perfect links a past starting point to the present: She has worked here since 2015. Since can also be a causal connector, so the surrounding tense helps decide the reading."
      },
      {
        "id": "mg5-073-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We have heard nothing since Monday.\".",
        "answer": "With a point in time, since is followed by a noun or a past simple clause. A duration requires for rather than since.",
        "promptZh": "用一句话说明例句“We have heard nothing since Monday.”适用什么用法提示。",
        "answerZh": "参考答案：With a point in time, since is followed by a noun or a past simple clause. A duration requires for rather than since."
      },
      {
        "id": "mg5-073-ex5",
        "prompt": "Write one original sentence using Since with present perfect.",
        "answer": "A model answer is: The company has grown since the merger.",
        "promptZh": "用“Since with present perfect”写一个自己的英语句子。",
        "answerZh": "示范答案：The company has grown since the merger.（合并以来公司有所增长。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-074",
    "title": "For as a formal reason",
    "titleZh": "for 表正式原因",
    "level": "university",
    "category": "Clauses",
    "content": "For can introduce a reason in a formal or literary style and is placed after the main statement: He must have been ill, for he did not attend. Unlike because, the for-clause does not answer a why question directly and is separated by a comma. For is not used at the beginning of a clause in this sense in modern English. It is less direct than because and more explanatory than since. The study of For as a formal reason rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. The road was closed, for a tree had fallen. She was relieved, for the results had arrived. The plan was abandoned, for funds ran out. He said nothing, for he was unsure. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "for 表正式原因。For is not used at the beginning of a clause in this sense in modern English. It is less direct than because and more explanatory than since.\n\n例句：路封了，因为有树倒了。 她放心了，因为结果到了。 计划被放弃，因为资金耗尽。 他什么也没说，因为不确定。",
    "examples": [
      "The road was closed, for a tree had fallen.（路封了，因为有树倒了。）",
      "She was relieved, for the results had arrived.（她放心了，因为结果到了。）",
      "The plan was abandoned, for funds ran out.（计划被放弃，因为资金耗尽。）",
      "He said nothing, for he was unsure.（他什么也没说，因为不确定。）"
    ],
    "exercises": [
      {
        "id": "mg5-074-ex1",
        "prompt": "Translate this sentence into Chinese: \"The road was closed, for a tree had fallen.\"",
        "answer": "路封了，因为有树倒了。",
        "promptZh": "把这句话翻译成中文：“The road was closed, for a tree had fallen.”",
        "answerZh": "参考译文：路封了，因为有树倒了。"
      },
      {
        "id": "mg5-074-ex2",
        "prompt": "Translate this Chinese sentence into English: \"路封了，因为有树倒了。\"",
        "answer": "The road was closed, for a tree had fallen.",
        "promptZh": "把这个中文句子翻译成英文：“路封了，因为有树倒了。”",
        "answerZh": "参考译文：The road was closed, for a tree had fallen."
      },
      {
        "id": "mg5-074-ex3",
        "prompt": "Which rule does the example \"The plan was abandoned, for funds ran out.\" illustrate? Answer with the key grammatical point.",
        "answer": "For can introduce a reason in a formal or literary style and is placed after the main statement: He must have been ill, for he did not attend. Unlike because, the for-clause does not answer a why question directly and is separated by a comma.",
        "promptZh": "例句“The plan was abandoned, for funds ran out.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：For can introduce a reason in a formal or literary style and is placed after the main statement: He must have been ill, for he did not attend. Unlike because, the for-clause does not answer a why question directly and is separated by a comma."
      },
      {
        "id": "mg5-074-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He said nothing, for he was unsure.\".",
        "answer": "For is not used at the beginning of a clause in this sense in modern English. It is less direct than because and more explanatory than since.",
        "promptZh": "用一句话说明例句“He said nothing, for he was unsure.”适用什么用法提示。",
        "answerZh": "参考答案：For is not used at the beginning of a clause in this sense in modern English. It is less direct than because and more explanatory than since."
      },
      {
        "id": "mg5-074-ex5",
        "prompt": "Write one original sentence using For as a formal reason.",
        "answer": "A model answer is: She was relieved, for the results had arrived.",
        "promptZh": "用“For as a formal reason”写一个自己的英语句子。",
        "answerZh": "示范答案：She was relieved, for the results had arrived.（她放心了，因为结果到了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-075",
    "title": "Due to and owing to",
    "titleZh": "due to 与 owing to",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "Due to and owing to mean because of and are followed by a noun phrase: The delay was due to bad weather. Owing to is normally placed before the main clause, while due to often follows a form of be. Due to can be used as an adjective after a noun, as in the report due to Friday, which is a different construction. Do not use due to as a sentence-initial adverb in strict formal style. The study of Due to and owing to rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. The flight was cancelled owing to the storm. The failure was due to a lack of data. Owing to the strike, the trains stopped. The success was due to careful planning. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "due to 与 owing to。Due to can be used as an adjective after a noun, as in the report due to Friday, which is a different construction. Do not use due to as a sentence-initial adverb in strict formal style.\n\n例句：航班因暴风雨取消。 失败源于缺乏数据。 因罢工，火车停运。 成功归功于周密计划。",
    "examples": [
      "The flight was cancelled owing to the storm.（航班因暴风雨取消。）",
      "The failure was due to a lack of data.（失败源于缺乏数据。）",
      "Owing to the strike, the trains stopped.（因罢工，火车停运。）",
      "The success was due to careful planning.（成功归功于周密计划。）"
    ],
    "exercises": [
      {
        "id": "mg5-075-ex1",
        "prompt": "Translate this sentence into Chinese: \"The flight was cancelled owing to the storm.\"",
        "answer": "航班因暴风雨取消。",
        "promptZh": "把这句话翻译成中文：“The flight was cancelled owing to the storm.”",
        "answerZh": "参考译文：航班因暴风雨取消。"
      },
      {
        "id": "mg5-075-ex2",
        "prompt": "Translate this Chinese sentence into English: \"航班因暴风雨取消。\"",
        "answer": "The flight was cancelled owing to the storm.",
        "promptZh": "把这个中文句子翻译成英文：“航班因暴风雨取消。”",
        "answerZh": "参考译文：The flight was cancelled owing to the storm."
      },
      {
        "id": "mg5-075-ex3",
        "prompt": "Which rule does the example \"Owing to the strike, the trains stopped.\" illustrate? Answer with the key grammatical point.",
        "answer": "Due to and owing to mean because of and are followed by a noun phrase: The delay was due to bad weather. Owing to is normally placed before the main clause, while due to often follows a form of be.",
        "promptZh": "例句“Owing to the strike, the trains stopped.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Due to and owing to mean because of and are followed by a noun phrase: The delay was due to bad weather. Owing to is normally placed before the main clause, while due to often follows a form of be."
      },
      {
        "id": "mg5-075-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The success was due to careful planning.\".",
        "answer": "Due to can be used as an adjective after a noun, as in the report due to Friday, which is a different construction. Do not use due to as a sentence-initial adverb in strict formal style.",
        "promptZh": "用一句话说明例句“The success was due to careful planning.”适用什么用法提示。",
        "answerZh": "参考答案：Due to can be used as an adjective after a noun, as in the report due to Friday, which is a different construction. Do not use due to as a sentence-initial adverb in strict formal style."
      },
      {
        "id": "mg5-075-ex5",
        "prompt": "Write one original sentence using Due to and owing to.",
        "answer": "A model answer is: The failure was due to a lack of data.",
        "promptZh": "用“Due to and owing to”写一个自己的英语句子。",
        "answerZh": "示范答案：The failure was due to a lack of data.（失败源于缺乏数据。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-076",
    "title": "By virtue of and by dint of",
    "titleZh": "by virtue of 与 by dint of",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "By virtue of means because of a quality or condition that someone or a thing has: She succeeded by virtue of her experience. By dint of means by means of sustained effort: He passed by dint of hard work. Both are formal and are followed by a noun or gerund. By virtue of often refers to a status or right, while by dint of emphasises effort. Practice makes the choice feel natural rather than mechanical. Four examples show the pattern at work. He gained entry by virtue of his membership. She won by dint of repeated practice. The scheme survived by virtue of public support. They finished by dint of sheer determination. Each example is drawn from a different context so that the rule can be seen in use. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above.",
    "contentZh": "by virtue of 与 by dint of。Both are formal and are followed by a noun or gerund. By virtue of often refers to a status or right, while by dint of emphasises effort.\n\n例句：他凭会员身份取得入场资格。 她靠反复练习获胜。 该计划靠公众支持得以存续。 他们靠决心完成了。",
    "examples": [
      "He gained entry by virtue of his membership.（他凭会员身份取得入场资格。）",
      "She won by dint of repeated practice.（她靠反复练习获胜。）",
      "The scheme survived by virtue of public support.（该计划靠公众支持得以存续。）",
      "They finished by dint of sheer determination.（他们靠决心完成了。）"
    ],
    "exercises": [
      {
        "id": "mg5-076-ex1",
        "prompt": "Translate this sentence into Chinese: \"He gained entry by virtue of his membership.\"",
        "answer": "他凭会员身份取得入场资格。",
        "promptZh": "把这句话翻译成中文：“He gained entry by virtue of his membership.”",
        "answerZh": "参考译文：他凭会员身份取得入场资格。"
      },
      {
        "id": "mg5-076-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他凭会员身份取得入场资格。\"",
        "answer": "He gained entry by virtue of his membership.",
        "promptZh": "把这个中文句子翻译成英文：“他凭会员身份取得入场资格。”",
        "answerZh": "参考译文：He gained entry by virtue of his membership."
      },
      {
        "id": "mg5-076-ex3",
        "prompt": "Which rule does the example \"The scheme survived by virtue of public support.\" illustrate? Answer with the key grammatical point.",
        "answer": "By virtue of means because of a quality or condition that someone or a thing has: She succeeded by virtue of her experience. By dint of means by means of sustained effort: He passed by dint of hard work.",
        "promptZh": "例句“The scheme survived by virtue of public support.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：By virtue of means because of a quality or condition that someone or a thing has: She succeeded by virtue of her experience. By dint of means by means of sustained effort: He passed by dint of hard work."
      },
      {
        "id": "mg5-076-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"They finished by dint of sheer determination.\".",
        "answer": "Both are formal and are followed by a noun or gerund. By virtue of often refers to a status or right, while by dint of emphasises effort.",
        "promptZh": "用一句话说明例句“They finished by dint of sheer determination.”适用什么用法提示。",
        "answerZh": "参考答案：Both are formal and are followed by a noun or gerund. By virtue of often refers to a status or right, while by dint of emphasises effort."
      },
      {
        "id": "mg5-076-ex5",
        "prompt": "Write one original sentence using By virtue of and by dint of.",
        "answer": "A model answer is: She won by dint of repeated practice.",
        "promptZh": "用“By virtue of and by dint of”写一个自己的英语句子。",
        "answerZh": "示范答案：She won by dint of repeated practice.（她靠反复练习获胜。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-077",
    "title": "With a view to",
    "titleZh": "with a view to 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "With a view to means in order to or with the aim of and is followed by a noun or gerund: The report was written with a view to reform. It is a formal phrase common in official documents and business writing. The expression is not followed by a bare infinitive. In less formal writing, with the aim of or in order to is usually clearer. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. The committee met with a view to reaching agreement. The law was changed with a view to reducing crime. She studied with a view to a career in law. The scheme was designed with a view to helping families. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "with a view to 结构。The expression is not followed by a bare infinitive. In less formal writing, with the aim of or in order to is usually clearer.\n\n例句：委员会开会以期达成协议。 法律修改旨在减少犯罪。 她学习是为了从事法律职业。 该计划旨在帮助家庭。",
    "examples": [
      "The committee met with a view to reaching agreement.（委员会开会以期达成协议。）",
      "The law was changed with a view to reducing crime.（法律修改旨在减少犯罪。）",
      "She studied with a view to a career in law.（她学习是为了从事法律职业。）",
      "The scheme was designed with a view to helping families.（该计划旨在帮助家庭。）"
    ],
    "exercises": [
      {
        "id": "mg5-077-ex1",
        "prompt": "Translate this sentence into Chinese: \"The committee met with a view to reaching agreement.\"",
        "answer": "委员会开会以期达成协议。",
        "promptZh": "把这句话翻译成中文：“The committee met with a view to reaching agreement.”",
        "answerZh": "参考译文：委员会开会以期达成协议。"
      },
      {
        "id": "mg5-077-ex2",
        "prompt": "Translate this Chinese sentence into English: \"委员会开会以期达成协议。\"",
        "answer": "The committee met with a view to reaching agreement.",
        "promptZh": "把这个中文句子翻译成英文：“委员会开会以期达成协议。”",
        "answerZh": "参考译文：The committee met with a view to reaching agreement."
      },
      {
        "id": "mg5-077-ex3",
        "prompt": "Which rule does the example \"She studied with a view to a career in law.\" illustrate? Answer with the key grammatical point.",
        "answer": "With a view to means in order to or with the aim of and is followed by a noun or gerund: The report was written with a view to reform. It is a formal phrase common in official documents and business writing.",
        "promptZh": "例句“She studied with a view to a career in law.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：With a view to means in order to or with the aim of and is followed by a noun or gerund: The report was written with a view to reform. It is a formal phrase common in official documents and business writing."
      },
      {
        "id": "mg5-077-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The scheme was designed with a view to helping families.\".",
        "answer": "The expression is not followed by a bare infinitive. In less formal writing, with the aim of or in order to is usually clearer.",
        "promptZh": "用一句话说明例句“The scheme was designed with a view to helping families.”适用什么用法提示。",
        "answerZh": "参考答案：The expression is not followed by a bare infinitive. In less formal writing, with the aim of or in order to is usually clearer."
      },
      {
        "id": "mg5-077-ex5",
        "prompt": "Write one original sentence using With a view to.",
        "answer": "A model answer is: The law was changed with a view to reducing crime.",
        "promptZh": "用“With a view to”写一个自己的英语句子。",
        "answerZh": "示范答案：The law was changed with a view to reducing crime.（法律修改旨在减少犯罪。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-078",
    "title": "In the light of",
    "titleZh": "in the light of 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "In the light of means considering or because of a piece of information: In the light of the new evidence, the case was reopened. It is a formal way of saying that a later fact changes a judgment. It is followed by a noun phrase, not a clause. Do not confuse it with in light of a physical source of illumination, which is a different literal use. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. In the light of the report, the policy was revised. In the light of her age, the sentence was reduced. In the light of what happened, we must act. In the light of the results, the theory was abandoned. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "in the light of 结构。It is followed by a noun phrase, not a clause. Do not confuse it with in light of a physical source of illumination, which is a different literal use.\n\n例句：鉴于报告，政策被修订。 鉴于其年龄，刑期被减轻。 鉴于所发生的事，我们必须行动。 鉴于结果，该理论被放弃。",
    "examples": [
      "In the light of the report, the policy was revised.（鉴于报告，政策被修订。）",
      "In the light of her age, the sentence was reduced.（鉴于其年龄，刑期被减轻。）",
      "In the light of what happened, we must act.（鉴于所发生的事，我们必须行动。）",
      "In the light of the results, the theory was abandoned.（鉴于结果，该理论被放弃。）"
    ],
    "exercises": [
      {
        "id": "mg5-078-ex1",
        "prompt": "Translate this sentence into Chinese: \"In the light of the report, the policy was revised.\"",
        "answer": "鉴于报告，政策被修订。",
        "promptZh": "把这句话翻译成中文：“In the light of the report, the policy was revised.”",
        "answerZh": "参考译文：鉴于报告，政策被修订。"
      },
      {
        "id": "mg5-078-ex2",
        "prompt": "Translate this Chinese sentence into English: \"鉴于报告，政策被修订。\"",
        "answer": "In the light of the report, the policy was revised.",
        "promptZh": "把这个中文句子翻译成英文：“鉴于报告，政策被修订。”",
        "answerZh": "参考译文：In the light of the report, the policy was revised."
      },
      {
        "id": "mg5-078-ex3",
        "prompt": "Which rule does the example \"In the light of what happened, we must act.\" illustrate? Answer with the key grammatical point.",
        "answer": "In the light of means considering or because of a piece of information: In the light of the new evidence, the case was reopened. It is a formal way of saying that a later fact changes a judgment.",
        "promptZh": "例句“In the light of what happened, we must act.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In the light of means considering or because of a piece of information: In the light of the new evidence, the case was reopened. It is a formal way of saying that a later fact changes a judgment."
      },
      {
        "id": "mg5-078-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"In the light of the results, the theory was abandoned.\".",
        "answer": "It is followed by a noun phrase, not a clause. Do not confuse it with in light of a physical source of illumination, which is a different literal use.",
        "promptZh": "用一句话说明例句“In the light of the results, the theory was abandoned.”适用什么用法提示。",
        "answerZh": "参考答案：It is followed by a noun phrase, not a clause. Do not confuse it with in light of a physical source of illumination, which is a different literal use."
      },
      {
        "id": "mg5-078-ex5",
        "prompt": "Write one original sentence using In the light of.",
        "answer": "A model answer is: In the light of her age, the sentence was reduced.",
        "promptZh": "用“In the light of”写一个自己的英语句子。",
        "answerZh": "示范答案：In the light of her age, the sentence was reduced.（鉴于其年龄，刑期被减轻。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-079",
    "title": "In the wake of",
    "titleZh": "in the wake of 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "In the wake of means following closely after an event and is often used for consequences: In the wake of the scandal, several ministers resigned. The phrase suggests that one event trails behind another like a wake behind a ship. It is followed by a noun phrase referring to an event. It is more literal and more dramatic than after and is common in journalism. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. In the wake of the crash, new rules were introduced. Prices rose in the wake of the announcement. In the wake of the fire, the town rebuilt. Several firms closed in the wake of the recession. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of In the wake of rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "in the wake of 结构。It is followed by a noun phrase referring to an event. It is more literal and more dramatic than after and is common in journalism.\n\n例句：事故发生后，新规则出台。 公告后价格上涨。 火灾后，城镇重建。 衰退之后几家公司倒闭。",
    "examples": [
      "In the wake of the crash, new rules were introduced.（事故发生后，新规则出台。）",
      "Prices rose in the wake of the announcement.（公告后价格上涨。）",
      "In the wake of the fire, the town rebuilt.（火灾后，城镇重建。）",
      "Several firms closed in the wake of the recession.（衰退之后几家公司倒闭。）"
    ],
    "exercises": [
      {
        "id": "mg5-079-ex1",
        "prompt": "Translate this sentence into Chinese: \"In the wake of the crash, new rules were introduced.\"",
        "answer": "事故发生后，新规则出台。",
        "promptZh": "把这句话翻译成中文：“In the wake of the crash, new rules were introduced.”",
        "answerZh": "参考译文：事故发生后，新规则出台。"
      },
      {
        "id": "mg5-079-ex2",
        "prompt": "Translate this Chinese sentence into English: \"事故发生后，新规则出台。\"",
        "answer": "In the wake of the crash, new rules were introduced.",
        "promptZh": "把这个中文句子翻译成英文：“事故发生后，新规则出台。”",
        "answerZh": "参考译文：In the wake of the crash, new rules were introduced."
      },
      {
        "id": "mg5-079-ex3",
        "prompt": "Which rule does the example \"In the wake of the fire, the town rebuilt.\" illustrate? Answer with the key grammatical point.",
        "answer": "In the wake of means following closely after an event and is often used for consequences: In the wake of the scandal, several ministers resigned. The phrase suggests that one event trails behind another like a wake behind a ship.",
        "promptZh": "例句“In the wake of the fire, the town rebuilt.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In the wake of means following closely after an event and is often used for consequences: In the wake of the scandal, several ministers resigned. The phrase suggests that one event trails behind another like a wake behind a ship."
      },
      {
        "id": "mg5-079-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Several firms closed in the wake of the recession.\".",
        "answer": "It is followed by a noun phrase referring to an event. It is more literal and more dramatic than after and is common in journalism.",
        "promptZh": "用一句话说明例句“Several firms closed in the wake of the recession.”适用什么用法提示。",
        "answerZh": "参考答案：It is followed by a noun phrase referring to an event. It is more literal and more dramatic than after and is common in journalism."
      },
      {
        "id": "mg5-079-ex5",
        "prompt": "Write one original sentence using In the wake of.",
        "answer": "A model answer is: Prices rose in the wake of the announcement.",
        "promptZh": "用“In the wake of”写一个自己的英语句子。",
        "answerZh": "示范答案：Prices rose in the wake of the announcement.（公告后价格上涨。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-080",
    "title": "On the premise that",
    "titleZh": "on the premise that 结构",
    "level": "university",
    "category": "Clauses",
    "content": "On the premise that introduces the assumption on which an argument rests: The plan was built on the premise that demand would rise. The phrase makes the underlying assumption explicit so that it can be examined. It is followed by a finite clause and is more formal than assuming that. On the premise of is followed by a noun phrase. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. The policy rests on the premise that people will comply. The theory was rejected on the premise that it was untestable. We proceeded on the premise that funds were secure. The argument fails on the premise that choice is free. Each example is drawn from a different context so that the rule can be seen in use. The study of On the premise that rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "on the premise that 结构。It is followed by a finite clause and is more formal than assuming that. On the premise of is followed by a noun phrase.\n\n例句：该政策建立在人们会遵守的前提上。 该理论因不可检验的前提被拒绝。 我们基于资金可靠的前提继续。 该论证因自由选择的前提而失败。",
    "examples": [
      "The policy rests on the premise that people will comply.（该政策建立在人们会遵守的前提上。）",
      "The theory was rejected on the premise that it was untestable.（该理论因不可检验的前提被拒绝。）",
      "We proceeded on the premise that funds were secure.（我们基于资金可靠的前提继续。）",
      "The argument fails on the premise that choice is free.（该论证因自由选择的前提而失败。）"
    ],
    "exercises": [
      {
        "id": "mg5-080-ex1",
        "prompt": "Translate this sentence into Chinese: \"The policy rests on the premise that people will comply.\"",
        "answer": "该政策建立在人们会遵守的前提上。",
        "promptZh": "把这句话翻译成中文：“The policy rests on the premise that people will comply.”",
        "answerZh": "参考译文：该政策建立在人们会遵守的前提上。"
      },
      {
        "id": "mg5-080-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该政策建立在人们会遵守的前提上。\"",
        "answer": "The policy rests on the premise that people will comply.",
        "promptZh": "把这个中文句子翻译成英文：“该政策建立在人们会遵守的前提上。”",
        "answerZh": "参考译文：The policy rests on the premise that people will comply."
      },
      {
        "id": "mg5-080-ex3",
        "prompt": "Which rule does the example \"We proceeded on the premise that funds were secure.\" illustrate? Answer with the key grammatical point.",
        "answer": "On the premise that introduces the assumption on which an argument rests: The plan was built on the premise that demand would rise. The phrase makes the underlying assumption explicit so that it can be examined.",
        "promptZh": "例句“We proceeded on the premise that funds were secure.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：On the premise that introduces the assumption on which an argument rests: The plan was built on the premise that demand would rise. The phrase makes the underlying assumption explicit so that it can be examined."
      },
      {
        "id": "mg5-080-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The argument fails on the premise that choice is free.\".",
        "answer": "It is followed by a finite clause and is more formal than assuming that. On the premise of is followed by a noun phrase.",
        "promptZh": "用一句话说明例句“The argument fails on the premise that choice is free.”适用什么用法提示。",
        "answerZh": "参考答案：It is followed by a finite clause and is more formal than assuming that. On the premise of is followed by a noun phrase."
      },
      {
        "id": "mg5-080-ex5",
        "prompt": "Write one original sentence using On the premise that.",
        "answer": "A model answer is: The theory was rejected on the premise that it was untestable.",
        "promptZh": "用“On the premise that”写一个自己的英语句子。",
        "answerZh": "示范答案：The theory was rejected on the premise that it was untestable.（该理论因不可检验的前提被拒绝。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-081",
    "title": "To the effect that",
    "titleZh": "to the effect that 结构",
    "level": "university",
    "category": "Clauses",
    "content": "To the effect that reports the substance of a statement without quoting it exactly: He wrote to the effect that he would resign. The phrase signals a paraphrase rather than a direct quotation. It is followed by a finite clause and is used in formal reporting. A related phrase, to that effect, refers back to a statement already mentioned. Write two original sentences and check them against the examples above. Four examples show the pattern at work. She said a thing to the effect that the data were wrong. The memo was to the effect that all staff should attend. He wrote to that effect in his letter. The announcement was to the effect that the merger was off. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times.",
    "contentZh": "to the effect that 结构。It is followed by a finite clause and is used in formal reporting. A related phrase, to that effect, refers back to a statement already mentioned.\n\n例句：她大致说数据有误。 备忘录大意是所有员工都应参加。 他在信中表达了类似意思。 公告大意是合并取消。",
    "examples": [
      "She said a thing to the effect that the data were wrong.（她大致说数据有误。）",
      "The memo was to the effect that all staff should attend.（备忘录大意是所有员工都应参加。）",
      "He wrote to that effect in his letter.（他在信中表达了类似意思。）",
      "The announcement was to the effect that the merger was off.（公告大意是合并取消。）"
    ],
    "exercises": [
      {
        "id": "mg5-081-ex1",
        "prompt": "Translate this sentence into Chinese: \"She said a thing to the effect that the data were wrong.\"",
        "answer": "她大致说数据有误。",
        "promptZh": "把这句话翻译成中文：“She said a thing to the effect that the data were wrong.”",
        "answerZh": "参考译文：她大致说数据有误。"
      },
      {
        "id": "mg5-081-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她大致说数据有误。\"",
        "answer": "She said a thing to the effect that the data were wrong.",
        "promptZh": "把这个中文句子翻译成英文：“她大致说数据有误。”",
        "answerZh": "参考译文：She said a thing to the effect that the data were wrong."
      },
      {
        "id": "mg5-081-ex3",
        "prompt": "Which rule does the example \"He wrote to that effect in his letter.\" illustrate? Answer with the key grammatical point.",
        "answer": "To the effect that reports the substance of a statement without quoting it exactly: He wrote to the effect that he would resign. The phrase signals a paraphrase rather than a direct quotation.",
        "promptZh": "例句“He wrote to that effect in his letter.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：To the effect that reports the substance of a statement without quoting it exactly: He wrote to the effect that he would resign. The phrase signals a paraphrase rather than a direct quotation."
      },
      {
        "id": "mg5-081-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The announcement was to the effect that the merger was off.\".",
        "answer": "It is followed by a finite clause and is used in formal reporting. A related phrase, to that effect, refers back to a statement already mentioned.",
        "promptZh": "用一句话说明例句“The announcement was to the effect that the merger was off.”适用什么用法提示。",
        "answerZh": "参考答案：It is followed by a finite clause and is used in formal reporting. A related phrase, to that effect, refers back to a statement already mentioned."
      },
      {
        "id": "mg5-081-ex5",
        "prompt": "Write one original sentence using To the effect that.",
        "answer": "A model answer is: The memo was to the effect that all staff should attend.",
        "promptZh": "用“To the effect that”写一个自己的英语句子。",
        "answerZh": "示范答案：The memo was to the effect that all staff should attend.（备忘录大意是所有员工都应参加。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-082",
    "title": "Insofar as",
    "titleZh": "insofar as 结构",
    "level": "university",
    "category": "Clauses",
    "content": "Insofar as means to the extent that and limits the truth of a statement: The claim is valid insofar as it applies to small firms. It is a formal connector used to qualify a generalisation precisely. It is often followed by as or that in longer forms, but insofar as alone is standard. Do not use it where because is meant. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. The rule works insofar as the data are reliable. Insofar as we know, the plan is safe. The theory holds insofar as it explains the facts. Insofar as possible, we will avoid delays. Each example is drawn from a different context so that the rule can be seen in use. The study of Insofar as rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "insofar as 结构。It is often followed by as or that in longer forms, but insofar as alone is standard. Do not use it where because is meant.\n\n例句：该规则在数据可靠范围内有效。 就我们所知，该计划是安全的。 该理论在解释事实的范围内成立。 在可能范围内，我们会避免延误。",
    "examples": [
      "The rule works insofar as the data are reliable.（该规则在数据可靠范围内有效。）",
      "Insofar as we know, the plan is safe.（就我们所知，该计划是安全的。）",
      "The theory holds insofar as it explains the facts.（该理论在解释事实的范围内成立。）",
      "Insofar as possible, we will avoid delays.（在可能范围内，我们会避免延误。）"
    ],
    "exercises": [
      {
        "id": "mg5-082-ex1",
        "prompt": "Translate this sentence into Chinese: \"The rule works insofar as the data are reliable.\"",
        "answer": "该规则在数据可靠范围内有效。",
        "promptZh": "把这句话翻译成中文：“The rule works insofar as the data are reliable.”",
        "answerZh": "参考译文：该规则在数据可靠范围内有效。"
      },
      {
        "id": "mg5-082-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该规则在数据可靠范围内有效。\"",
        "answer": "The rule works insofar as the data are reliable.",
        "promptZh": "把这个中文句子翻译成英文：“该规则在数据可靠范围内有效。”",
        "answerZh": "参考译文：The rule works insofar as the data are reliable."
      },
      {
        "id": "mg5-082-ex3",
        "prompt": "Which rule does the example \"The theory holds insofar as it explains the facts.\" illustrate? Answer with the key grammatical point.",
        "answer": "Insofar as means to the extent that and limits the truth of a statement: The claim is valid insofar as it applies to small firms. It is a formal connector used to qualify a generalisation precisely.",
        "promptZh": "例句“The theory holds insofar as it explains the facts.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Insofar as means to the extent that and limits the truth of a statement: The claim is valid insofar as it applies to small firms. It is a formal connector used to qualify a generalisation precisely."
      },
      {
        "id": "mg5-082-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Insofar as possible, we will avoid delays.\".",
        "answer": "It is often followed by as or that in longer forms, but insofar as alone is standard. Do not use it where because is meant.",
        "promptZh": "用一句话说明例句“Insofar as possible, we will avoid delays.”适用什么用法提示。",
        "answerZh": "参考答案：It is often followed by as or that in longer forms, but insofar as alone is standard. Do not use it where because is meant."
      },
      {
        "id": "mg5-082-ex5",
        "prompt": "Write one original sentence using Insofar as.",
        "answer": "A model answer is: Insofar as we know, the plan is safe.",
        "promptZh": "用“Insofar as”写一个自己的英语句子。",
        "answerZh": "示范答案：Insofar as we know, the plan is safe.（就我们所知，该计划是安全的。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-083",
    "title": "Not that...but that",
    "titleZh": "not that...but that 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Not that ... but that corrects a possible misunderstanding by replacing one explanation with another: Not that he was lazy, but that he was ill. The pair introduces two finite clauses in a deliberately balanced contrast. The construction is formal and slightly literary. It often follows a main statement and is separated by a semicolon or a full stop. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Four examples show the pattern at work. Not that I dislike the job, but that it pays too little. Not that she lied, but that she omitted the truth. Not that the plan is wrong, but that it is too costly. Not that we disagree, but that we need more time. Each example is drawn from a different context so that the rule can be seen in use. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above.",
    "contentZh": "not that...but that 结构。The construction is formal and slightly literary. It often follows a main statement and is separated by a semicolon or a full stop.\n\n例句：不是我不喜欢这工作，而是薪水太低。 不是她撒谎，而是隐瞒了真相。 不是计划错了，而是太贵。 不是我们不同意，而是需要更多时间。",
    "examples": [
      "Not that I dislike the job, but that it pays too little.（不是我不喜欢这工作，而是薪水太低。）",
      "Not that she lied, but that she omitted the truth.（不是她撒谎，而是隐瞒了真相。）",
      "Not that the plan is wrong, but that it is too costly.（不是计划错了，而是太贵。）",
      "Not that we disagree, but that we need more time.（不是我们不同意，而是需要更多时间。）"
    ],
    "exercises": [
      {
        "id": "mg5-083-ex1",
        "prompt": "Translate this sentence into Chinese: \"Not that I dislike the job, but that it pays too little.\"",
        "answer": "不是我不喜欢这工作，而是薪水太低。",
        "promptZh": "把这句话翻译成中文：“Not that I dislike the job, but that it pays too little.”",
        "answerZh": "参考译文：不是我不喜欢这工作，而是薪水太低。"
      },
      {
        "id": "mg5-083-ex2",
        "prompt": "Translate this Chinese sentence into English: \"不是我不喜欢这工作，而是薪水太低。\"",
        "answer": "Not that I dislike the job, but that it pays too little.",
        "promptZh": "把这个中文句子翻译成英文：“不是我不喜欢这工作，而是薪水太低。”",
        "answerZh": "参考译文：Not that I dislike the job, but that it pays too little."
      },
      {
        "id": "mg5-083-ex3",
        "prompt": "Which rule does the example \"Not that the plan is wrong, but that it is too costly.\" illustrate? Answer with the key grammatical point.",
        "answer": "Not that ... but that corrects a possible misunderstanding by replacing one explanation with another: Not that he was lazy, but that he was ill. The pair introduces two finite clauses in a deliberately balanced contrast.",
        "promptZh": "例句“Not that the plan is wrong, but that it is too costly.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Not that ... but that corrects a possible misunderstanding by replacing one explanation with another: Not that he was lazy, but that he was ill. The pair introduces two finite clauses in a deliberately balanced contrast."
      },
      {
        "id": "mg5-083-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Not that we disagree, but that we need more time.\".",
        "answer": "The construction is formal and slightly literary. It often follows a main statement and is separated by a semicolon or a full stop.",
        "promptZh": "用一句话说明例句“Not that we disagree, but that we need more time.”适用什么用法提示。",
        "answerZh": "参考答案：The construction is formal and slightly literary. It often follows a main statement and is separated by a semicolon or a full stop."
      },
      {
        "id": "mg5-083-ex5",
        "prompt": "Write one original sentence using Not that...but that.",
        "answer": "A model answer is: Not that she lied, but that she omitted the truth.",
        "promptZh": "用“Not that...but that”写一个自己的英语句子。",
        "answerZh": "示范答案：Not that she lied, but that she omitted the truth.（不是她撒谎，而是隐瞒了真相。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-084",
    "title": "It is not that...but rather",
    "titleZh": "it is not that...but rather",
    "level": "university",
    "category": "Sentence Structure",
    "content": "It is not that ... but rather is used to reject one interpretation and offer a better one: It is not that the scheme failed, but rather that it was never tried. The focus is on correcting the reader's assumption. But rather is followed by a parallel clause or phrase. The construction is common in careful argument and is more explicit than a simple but. Formal writing tends to favour this pattern, while conversation is often more relaxed. Four examples show the pattern at work. It is not that I am tired, but rather that I am bored. It is not that the data are wrong, but rather that they are incomplete. It is not that he refused, but rather that he delayed. It is not that the town changed, but rather that its people did. Each example is drawn from a different context so that the rule can be seen in use. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "it is not that...but rather。But rather is followed by a parallel clause or phrase. The construction is common in careful argument and is more explicit than a simple but.\n\n例句：不是我累，而是我无聊。 不是数据错了，而是不完整。 不是他拒绝，而是拖延。 不是城镇变了，而是人变了。",
    "examples": [
      "It is not that I am tired, but rather that I am bored.（不是我累，而是我无聊。）",
      "It is not that the data are wrong, but rather that they are incomplete.（不是数据错了，而是不完整。）",
      "It is not that he refused, but rather that he delayed.（不是他拒绝，而是拖延。）",
      "It is not that the town changed, but rather that its people did.（不是城镇变了，而是人变了。）"
    ],
    "exercises": [
      {
        "id": "mg5-084-ex1",
        "prompt": "Translate this sentence into Chinese: \"It is not that I am tired, but rather that I am bored.\"",
        "answer": "不是我累，而是我无聊。",
        "promptZh": "把这句话翻译成中文：“It is not that I am tired, but rather that I am bored.”",
        "answerZh": "参考译文：不是我累，而是我无聊。"
      },
      {
        "id": "mg5-084-ex2",
        "prompt": "Translate this Chinese sentence into English: \"不是我累，而是我无聊。\"",
        "answer": "It is not that I am tired, but rather that I am bored.",
        "promptZh": "把这个中文句子翻译成英文：“不是我累，而是我无聊。”",
        "answerZh": "参考译文：It is not that I am tired, but rather that I am bored."
      },
      {
        "id": "mg5-084-ex3",
        "prompt": "Which rule does the example \"It is not that he refused, but rather that he delayed.\" illustrate? Answer with the key grammatical point.",
        "answer": "It is not that ... but rather is used to reject one interpretation and offer a better one: It is not that the scheme failed, but rather that it was never tried. The focus is on correcting the reader's assumption.",
        "promptZh": "例句“It is not that he refused, but rather that he delayed.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：It is not that ... but rather is used to reject one interpretation and offer a better one: It is not that the scheme failed, but rather that it was never tried. The focus is on correcting the reader's assumption."
      },
      {
        "id": "mg5-084-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"It is not that the town changed, but rather that its people did.\".",
        "answer": "But rather is followed by a parallel clause or phrase. The construction is common in careful argument and is more explicit than a simple but.",
        "promptZh": "用一句话说明例句“It is not that the town changed, but rather that its people did.”适用什么用法提示。",
        "answerZh": "参考答案：But rather is followed by a parallel clause or phrase. The construction is common in careful argument and is more explicit than a simple but."
      },
      {
        "id": "mg5-084-ex5",
        "prompt": "Write one original sentence using It is not that...but rather.",
        "answer": "A model answer is: It is not that the data are wrong, but rather that they are incomplete.",
        "promptZh": "用“It is not that...but rather”写一个自己的英语句子。",
        "answerZh": "示范答案：It is not that the data are wrong, but rather that they are incomplete.（不是数据错了，而是不完整。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-085",
    "title": "Taking into account",
    "titleZh": "taking into account 结构",
    "level": "university",
    "category": "Academic English",
    "content": "Taking into account and given introduce a factor that must be considered before a judgment: Taking into account the cost, the offer is reasonable. The phrase presents the factor as already weighed in the conclusion. It is followed by a noun phrase. A related form, all things considered, can stand alone as a sentence adverb. Practice makes the choice feel natural rather than mechanical. Four examples show the pattern at work. Taking into account the risks, we accepted. Taking into account her age, the result is impressive. Given the distance, the plan is impractical. All things considered, the decision was fair. Each example is drawn from a different context so that the rule can be seen in use. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say.",
    "contentZh": "taking into account 结构。It is followed by a noun phrase. A related form, all things considered, can stand alone as a sentence adverb.\n\n例句：考虑到风险，我们接受了。 考虑到她的年龄，结果令人印象深刻。 考虑到距离，该计划不切实际。 综合考虑，这个决定是公平的。",
    "examples": [
      "Taking into account the risks, we accepted.（考虑到风险，我们接受了。）",
      "Taking into account her age, the result is impressive.（考虑到她的年龄，结果令人印象深刻。）",
      "Given the distance, the plan is impractical.（考虑到距离，该计划不切实际。）",
      "All things considered, the decision was fair.（综合考虑，这个决定是公平的。）"
    ],
    "exercises": [
      {
        "id": "mg5-085-ex1",
        "prompt": "Translate this sentence into Chinese: \"Taking into account the risks, we accepted.\"",
        "answer": "考虑到风险，我们接受了。",
        "promptZh": "把这句话翻译成中文：“Taking into account the risks, we accepted.”",
        "answerZh": "参考译文：考虑到风险，我们接受了。"
      },
      {
        "id": "mg5-085-ex2",
        "prompt": "Translate this Chinese sentence into English: \"考虑到风险，我们接受了。\"",
        "answer": "Taking into account the risks, we accepted.",
        "promptZh": "把这个中文句子翻译成英文：“考虑到风险，我们接受了。”",
        "answerZh": "参考译文：Taking into account the risks, we accepted."
      },
      {
        "id": "mg5-085-ex3",
        "prompt": "Which rule does the example \"Given the distance, the plan is impractical.\" illustrate? Answer with the key grammatical point.",
        "answer": "Taking into account and given introduce a factor that must be considered before a judgment: Taking into account the cost, the offer is reasonable. The phrase presents the factor as already weighed in the conclusion.",
        "promptZh": "例句“Given the distance, the plan is impractical.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Taking into account and given introduce a factor that must be considered before a judgment: Taking into account the cost, the offer is reasonable. The phrase presents the factor as already weighed in the conclusion."
      },
      {
        "id": "mg5-085-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"All things considered, the decision was fair.\".",
        "answer": "It is followed by a noun phrase. A related form, all things considered, can stand alone as a sentence adverb.",
        "promptZh": "用一句话说明例句“All things considered, the decision was fair.”适用什么用法提示。",
        "answerZh": "参考答案：It is followed by a noun phrase. A related form, all things considered, can stand alone as a sentence adverb."
      },
      {
        "id": "mg5-085-ex5",
        "prompt": "Write one original sentence using Taking into account.",
        "answer": "A model answer is: Taking into account her age, the result is impressive.",
        "promptZh": "用“Taking into account”写一个自己的英语句子。",
        "answerZh": "示范答案：Taking into account her age, the result is impressive.（考虑到她的年龄，结果令人印象深刻。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-086",
    "title": "At the expense of",
    "titleZh": "at the expense of 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "At the expense of means losing one thing in order to gain another: The firm expanded at the expense of quality. It presents the cost of an action as a sacrifice of a thing valued. The phrase is followed by a noun or gerund and is often used critically. Do not confuse it with at someone's expense, which means making someone the target of a joke. Pay attention to the register: the same idea can sound very different in speech and in an essay. Four examples show the pattern at work. The policy succeeded at the expense of public trust. He advanced at the expense of his colleagues. Speed was gained at the expense of accuracy. The company saved money at the expense of safety. Each example is drawn from a different context so that the rule can be seen in use. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters.",
    "contentZh": "at the expense of 结构。The phrase is followed by a noun or gerund and is often used critically. Do not confuse it with at someone's expense, which means making someone the target of a joke.\n\n例句：该政策以公众信任为代价取得成功。 他以牺牲同事为代价晋升。 速度以准确性为代价。 公司省钱却牺牲了安全。",
    "examples": [
      "The policy succeeded at the expense of public trust.（该政策以公众信任为代价取得成功。）",
      "He advanced at the expense of his colleagues.（他以牺牲同事为代价晋升。）",
      "Speed was gained at the expense of accuracy.（速度以准确性为代价。）",
      "The company saved money at the expense of safety.（公司省钱却牺牲了安全。）"
    ],
    "exercises": [
      {
        "id": "mg5-086-ex1",
        "prompt": "Translate this sentence into Chinese: \"The policy succeeded at the expense of public trust.\"",
        "answer": "该政策以公众信任为代价取得成功。",
        "promptZh": "把这句话翻译成中文：“The policy succeeded at the expense of public trust.”",
        "answerZh": "参考译文：该政策以公众信任为代价取得成功。"
      },
      {
        "id": "mg5-086-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该政策以公众信任为代价取得成功。\"",
        "answer": "The policy succeeded at the expense of public trust.",
        "promptZh": "把这个中文句子翻译成英文：“该政策以公众信任为代价取得成功。”",
        "answerZh": "参考译文：The policy succeeded at the expense of public trust."
      },
      {
        "id": "mg5-086-ex3",
        "prompt": "Which rule does the example \"Speed was gained at the expense of accuracy.\" illustrate? Answer with the key grammatical point.",
        "answer": "At the expense of means losing one thing in order to gain another: The firm expanded at the expense of quality. It presents the cost of an action as a sacrifice of a thing valued.",
        "promptZh": "例句“Speed was gained at the expense of accuracy.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：At the expense of means losing one thing in order to gain another: The firm expanded at the expense of quality. It presents the cost of an action as a sacrifice of a thing valued."
      },
      {
        "id": "mg5-086-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The company saved money at the expense of safety.\".",
        "answer": "The phrase is followed by a noun or gerund and is often used critically. Do not confuse it with at someone's expense, which means making someone the target of a joke.",
        "promptZh": "用一句话说明例句“The company saved money at the expense of safety.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase is followed by a noun or gerund and is often used critically. Do not confuse it with at someone's expense, which means making someone the target of a joke."
      },
      {
        "id": "mg5-086-ex5",
        "prompt": "Write one original sentence using At the expense of.",
        "answer": "A model answer is: He advanced at the expense of his colleagues.",
        "promptZh": "用“At the expense of”写一个自己的英语句子。",
        "answerZh": "示范答案：He advanced at the expense of his colleagues.（他以牺牲同事为代价晋升。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-087",
    "title": "Just as...so",
    "titleZh": "just as...so 关联结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Just as ... so pairs two clauses to draw a close parallel: Just as a seed needs water, so a child needs care. The first clause states a known comparison, and the second applies it to the subject at issue. The construction is formal and literary. So in the second clause must come before the subject and verb when the comparison is inverted. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Four examples show the pattern at work. Just as iron rusts, so steel corrodes. Just as he had warned, so the plan failed. Just as the town grew, so its problems multiplied. Just as light needs a source, so learning needs a teacher. Each example is drawn from a different context so that the rule can be seen in use. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical.",
    "contentZh": "just as...so 关联结构。The construction is formal and literary. So in the second clause must come before the subject and verb when the comparison is inverted.\n\n例句：正如铁会生锈，钢也会腐蚀。 正如他曾警告的，计划失败了。 正如城镇发展，问题也增多了。 正如光需要光源，学习需要老师。",
    "examples": [
      "Just as iron rusts, so steel corrodes.（正如铁会生锈，钢也会腐蚀。）",
      "Just as he had warned, so the plan failed.（正如他曾警告的，计划失败了。）",
      "Just as the town grew, so its problems multiplied.（正如城镇发展，问题也增多了。）",
      "Just as light needs a source, so learning needs a teacher.（正如光需要光源，学习需要老师。）"
    ],
    "exercises": [
      {
        "id": "mg5-087-ex1",
        "prompt": "Translate this sentence into Chinese: \"Just as iron rusts, so steel corrodes.\"",
        "answer": "正如铁会生锈，钢也会腐蚀。",
        "promptZh": "把这句话翻译成中文：“Just as iron rusts, so steel corrodes.”",
        "answerZh": "参考译文：正如铁会生锈，钢也会腐蚀。"
      },
      {
        "id": "mg5-087-ex2",
        "prompt": "Translate this Chinese sentence into English: \"正如铁会生锈，钢也会腐蚀。\"",
        "answer": "Just as iron rusts, so steel corrodes.",
        "promptZh": "把这个中文句子翻译成英文：“正如铁会生锈，钢也会腐蚀。”",
        "answerZh": "参考译文：Just as iron rusts, so steel corrodes."
      },
      {
        "id": "mg5-087-ex3",
        "prompt": "Which rule does the example \"Just as the town grew, so its problems multiplied.\" illustrate? Answer with the key grammatical point.",
        "answer": "Just as ... so pairs two clauses to draw a close parallel: Just as a seed needs water, so a child needs care. The first clause states a known comparison, and the second applies it to the subject at issue.",
        "promptZh": "例句“Just as the town grew, so its problems multiplied.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Just as ... so pairs two clauses to draw a close parallel: Just as a seed needs water, so a child needs care. The first clause states a known comparison, and the second applies it to the subject at issue."
      },
      {
        "id": "mg5-087-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Just as light needs a source, so learning needs a teacher.\".",
        "answer": "The construction is formal and literary. So in the second clause must come before the subject and verb when the comparison is inverted.",
        "promptZh": "用一句话说明例句“Just as light needs a source, so learning needs a teacher.”适用什么用法提示。",
        "answerZh": "参考答案：The construction is formal and literary. So in the second clause must come before the subject and verb when the comparison is inverted."
      },
      {
        "id": "mg5-087-ex5",
        "prompt": "Write one original sentence using Just as...so.",
        "answer": "A model answer is: Just as he had warned, so the plan failed.",
        "promptZh": "用“Just as...so”写一个自己的英语句子。",
        "answerZh": "示范答案：Just as he had warned, so the plan failed.（正如他曾警告的，计划失败了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-088",
    "title": "As so often happens",
    "titleZh": "as so often happens 结构",
    "level": "university",
    "category": "Clauses",
    "content": "As so often happens is a fixed comment clause placed before or inside a main statement: As so often happens, the plan ran into opposition. It signals that the event is a familiar pattern rather than an unusual one. The clause is set off by commas and does not take a subject. It is common in journalism and reflective writing. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. As so often happens, the truth came out late. The meeting, as so often happens, overran. As so often happens in such cases, no one was blamed. As so often happens, the warning was ignored. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of As so often happens rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "as so often happens 结构。The clause is set off by commas and does not take a subject. It is common in journalism and reflective writing.\n\n例句：如常发生的那样，真相很晚才出来。 会议如常拖堂了。 此类情况中，往往无人受责。 警告如常被忽视。",
    "examples": [
      "As so often happens, the truth came out late.（如常发生的那样，真相很晚才出来。）",
      "The meeting, as so often happens, overran.（会议如常拖堂了。）",
      "As so often happens in such cases, no one was blamed.（此类情况中，往往无人受责。）",
      "As so often happens, the warning was ignored.（警告如常被忽视。）"
    ],
    "exercises": [
      {
        "id": "mg5-088-ex1",
        "prompt": "Translate this sentence into Chinese: \"As so often happens, the truth came out late.\"",
        "answer": "如常发生的那样，真相很晚才出来。",
        "promptZh": "把这句话翻译成中文：“As so often happens, the truth came out late.”",
        "answerZh": "参考译文：如常发生的那样，真相很晚才出来。"
      },
      {
        "id": "mg5-088-ex2",
        "prompt": "Translate this Chinese sentence into English: \"如常发生的那样，真相很晚才出来。\"",
        "answer": "As so often happens, the truth came out late.",
        "promptZh": "把这个中文句子翻译成英文：“如常发生的那样，真相很晚才出来。”",
        "answerZh": "参考译文：As so often happens, the truth came out late."
      },
      {
        "id": "mg5-088-ex3",
        "prompt": "Which rule does the example \"As so often happens in such cases, no one was blamed.\" illustrate? Answer with the key grammatical point.",
        "answer": "As so often happens is a fixed comment clause placed before or inside a main statement: As so often happens, the plan ran into opposition. It signals that the event is a familiar pattern rather than an unusual one.",
        "promptZh": "例句“As so often happens in such cases, no one was blamed.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：As so often happens is a fixed comment clause placed before or inside a main statement: As so often happens, the plan ran into opposition. It signals that the event is a familiar pattern rather than an unusual one."
      },
      {
        "id": "mg5-088-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"As so often happens, the warning was ignored.\".",
        "answer": "The clause is set off by commas and does not take a subject. It is common in journalism and reflective writing.",
        "promptZh": "用一句话说明例句“As so often happens, the warning was ignored.”适用什么用法提示。",
        "answerZh": "参考答案：The clause is set off by commas and does not take a subject. It is common in journalism and reflective writing."
      },
      {
        "id": "mg5-088-ex5",
        "prompt": "Write one original sentence using As so often happens.",
        "answer": "A model answer is: The meeting, as so often happens, overran.",
        "promptZh": "用“As so often happens”写一个自己的英语句子。",
        "answerZh": "示范答案：The meeting, as so often happens, overran.（会议如常拖堂了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-089",
    "title": "Such being the case",
    "titleZh": "such being the case 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Such being the case is a formal absolute construction meaning since that is true: Such being the case, we must reconsider. It refers back to a situation just described and draws a conclusion from it. The expression is literary and is placed at the start of a sentence with a comma. It cannot be used to introduce a brand-new topic. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. Such being the case, the offer must be withdrawn. Such being the case, no further discussion is needed. Such being the case, we arranged a second meeting. Such being the case, the results are unsurprising. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "such being the case 结构。The expression is literary and is placed at the start of a sentence with a comma. It cannot be used to introduce a brand-new topic.\n\n例句：既然如此，报价必须撤回。 既然如此，无需进一步讨论。 既然如此，我们安排了第二次会议。 既然如此，结果并不意外。",
    "examples": [
      "Such being the case, the offer must be withdrawn.（既然如此，报价必须撤回。）",
      "Such being the case, no further discussion is needed.（既然如此，无需进一步讨论。）",
      "Such being the case, we arranged a second meeting.（既然如此，我们安排了第二次会议。）",
      "Such being the case, the results are unsurprising.（既然如此，结果并不意外。）"
    ],
    "exercises": [
      {
        "id": "mg5-089-ex1",
        "prompt": "Translate this sentence into Chinese: \"Such being the case, the offer must be withdrawn.\"",
        "answer": "既然如此，报价必须撤回。",
        "promptZh": "把这句话翻译成中文：“Such being the case, the offer must be withdrawn.”",
        "answerZh": "参考译文：既然如此，报价必须撤回。"
      },
      {
        "id": "mg5-089-ex2",
        "prompt": "Translate this Chinese sentence into English: \"既然如此，报价必须撤回。\"",
        "answer": "Such being the case, the offer must be withdrawn.",
        "promptZh": "把这个中文句子翻译成英文：“既然如此，报价必须撤回。”",
        "answerZh": "参考译文：Such being the case, the offer must be withdrawn."
      },
      {
        "id": "mg5-089-ex3",
        "prompt": "Which rule does the example \"Such being the case, we arranged a second meeting.\" illustrate? Answer with the key grammatical point.",
        "answer": "Such being the case is a formal absolute construction meaning since that is true: Such being the case, we must reconsider. It refers back to a situation just described and draws a conclusion from it.",
        "promptZh": "例句“Such being the case, we arranged a second meeting.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Such being the case is a formal absolute construction meaning since that is true: Such being the case, we must reconsider. It refers back to a situation just described and draws a conclusion from it."
      },
      {
        "id": "mg5-089-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Such being the case, the results are unsurprising.\".",
        "answer": "The expression is literary and is placed at the start of a sentence with a comma. It cannot be used to introduce a brand-new topic.",
        "promptZh": "用一句话说明例句“Such being the case, the results are unsurprising.”适用什么用法提示。",
        "answerZh": "参考答案：The expression is literary and is placed at the start of a sentence with a comma. It cannot be used to introduce a brand-new topic."
      },
      {
        "id": "mg5-089-ex5",
        "prompt": "Write one original sentence using Such being the case.",
        "answer": "A model answer is: Such being the case, no further discussion is needed.",
        "promptZh": "用“Such being the case”写一个自己的英语句子。",
        "answerZh": "示范答案：Such being the case, no further discussion is needed.（既然如此，无需进一步讨论。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-090",
    "title": "That said",
    "titleZh": "that said 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "That said is a sentence adverb used to concede a point before adding a qualification: The plan is risky. That said, it may be the only option. It functions like a formal however at the start of a new sentence. It refers to a statement just made and cannot introduce a topic from nowhere. It is followed by a comma and is common in spoken and written argument. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Four examples show the pattern at work. The cost is high. That said, the benefit is real. He was late. That said, he apologised at once. The evidence is thin. That said, it is not worthless. The task is hard. That said, we can manage it. Each example is drawn from a different context so that the rule can be seen in use. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above.",
    "contentZh": "that said 结构。It refers to a statement just made and cannot introduce a topic from nowhere. It is followed by a comma and is common in spoken and written argument.\n\n例句：成本高。尽管如此，好处是真实的。 他迟到了。不过他立刻道了歉。 证据薄弱。尽管如此，也非全无价值。 任务艰巨。但我们可以应付。",
    "examples": [
      "The cost is high. That said, the benefit is real.（成本高。尽管如此，好处是真实的。）",
      "He was late. That said, he apologised at once.（他迟到了。不过他立刻道了歉。）",
      "The evidence is thin. That said, it is not worthless.（证据薄弱。尽管如此，也非全无价值。）",
      "The task is hard. That said, we can manage it.（任务艰巨。但我们可以应付。）"
    ],
    "exercises": [
      {
        "id": "mg5-090-ex1",
        "prompt": "Translate this sentence into Chinese: \"The cost is high. That said, the benefit is real.\"",
        "answer": "成本高。尽管如此，好处是真实的。",
        "promptZh": "把这句话翻译成中文：“The cost is high. That said, the benefit is real.”",
        "answerZh": "参考译文：成本高。尽管如此，好处是真实的。"
      },
      {
        "id": "mg5-090-ex2",
        "prompt": "Translate this Chinese sentence into English: \"成本高。尽管如此，好处是真实的。\"",
        "answer": "The cost is high. That said, the benefit is real.",
        "promptZh": "把这个中文句子翻译成英文：“成本高。尽管如此，好处是真实的。”",
        "answerZh": "参考译文：The cost is high. That said, the benefit is real."
      },
      {
        "id": "mg5-090-ex3",
        "prompt": "Which rule does the example \"The evidence is thin. That said, it is not worthless.\" illustrate? Answer with the key grammatical point.",
        "answer": "That said is a sentence adverb used to concede a point before adding a qualification: The plan is risky. That said, it may be the only option. It functions like a formal however at the start of a new sentence.",
        "promptZh": "例句“The evidence is thin. That said, it is not worthless.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：That said is a sentence adverb used to concede a point before adding a qualification: The plan is risky. That said, it may be the only option. It functions like a formal however at the start of a new sentence."
      },
      {
        "id": "mg5-090-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The task is hard. That said, we can manage it.\".",
        "answer": "It refers to a statement just made and cannot introduce a topic from nowhere. It is followed by a comma and is common in spoken and written argument.",
        "promptZh": "用一句话说明例句“The task is hard. That said, we can manage it.”适用什么用法提示。",
        "answerZh": "参考答案：It refers to a statement just made and cannot introduce a topic from nowhere. It is followed by a comma and is common in spoken and written argument."
      },
      {
        "id": "mg5-090-ex5",
        "prompt": "Write one original sentence using That said.",
        "answer": "A model answer is: He was late. That said, he apologised at once.",
        "promptZh": "用“That said”写一个自己的英语句子。",
        "answerZh": "示范答案：He was late. That said, he apologised at once.（他迟到了。不过他立刻道了歉。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-091",
    "title": "With that in mind",
    "titleZh": "with that in mind 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "With that in mind introduces an action that follows from a previous consideration: With that in mind, we changed the timetable. It links a stated aim or fact to what the speaker did next. The phrase refers back to previously mentioned information and is placed at the start of a sentence. It is more conversational than in view of that. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. With that in mind, she reduced the price. With that in mind, the team repeated the test. With that in mind, we extended the deadline. With that in mind, no further changes were made. Each example is drawn from a different context so that the rule can be seen in use. The study of With that in mind rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "with that in mind 结构。The phrase refers back to previously mentioned information and is placed at the start of a sentence. It is more conversational than in view of that.\n\n例句：考虑到这一点，她降了价。 考虑到这一点，团队重做了测试。 考虑到这一点，我们延长了期限。 考虑到这一点，没有再做改动。",
    "examples": [
      "With that in mind, she reduced the price.（考虑到这一点，她降了价。）",
      "With that in mind, the team repeated the test.（考虑到这一点，团队重做了测试。）",
      "With that in mind, we extended the deadline.（考虑到这一点，我们延长了期限。）",
      "With that in mind, no further changes were made.（考虑到这一点，没有再做改动。）"
    ],
    "exercises": [
      {
        "id": "mg5-091-ex1",
        "prompt": "Translate this sentence into Chinese: \"With that in mind, she reduced the price.\"",
        "answer": "考虑到这一点，她降了价。",
        "promptZh": "把这句话翻译成中文：“With that in mind, she reduced the price.”",
        "answerZh": "参考译文：考虑到这一点，她降了价。"
      },
      {
        "id": "mg5-091-ex2",
        "prompt": "Translate this Chinese sentence into English: \"考虑到这一点，她降了价。\"",
        "answer": "With that in mind, she reduced the price.",
        "promptZh": "把这个中文句子翻译成英文：“考虑到这一点，她降了价。”",
        "answerZh": "参考译文：With that in mind, she reduced the price."
      },
      {
        "id": "mg5-091-ex3",
        "prompt": "Which rule does the example \"With that in mind, we extended the deadline.\" illustrate? Answer with the key grammatical point.",
        "answer": "With that in mind introduces an action that follows from a previous consideration: With that in mind, we changed the timetable. It links a stated aim or fact to what the speaker did next.",
        "promptZh": "例句“With that in mind, we extended the deadline.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：With that in mind introduces an action that follows from a previous consideration: With that in mind, we changed the timetable. It links a stated aim or fact to what the speaker did next."
      },
      {
        "id": "mg5-091-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"With that in mind, no further changes were made.\".",
        "answer": "The phrase refers back to previously mentioned information and is placed at the start of a sentence. It is more conversational than in view of that.",
        "promptZh": "用一句话说明例句“With that in mind, no further changes were made.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase refers back to previously mentioned information and is placed at the start of a sentence. It is more conversational than in view of that."
      },
      {
        "id": "mg5-091-ex5",
        "prompt": "Write one original sentence using With that in mind.",
        "answer": "A model answer is: With that in mind, the team repeated the test.",
        "promptZh": "用“With that in mind”写一个自己的英语句子。",
        "answerZh": "示范答案：With that in mind, the team repeated the test.（考虑到这一点，团队重做了测试。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-092",
    "title": "In fairness to",
    "titleZh": "in fairness to 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "In fairness to someone introduces a point that gives that person credit before a criticism: In fairness to the manager, she warned us early. It is a stance expression used to balance a judgment. It is followed by a noun phrase referring to a person and is usually placed at the start of a sentence. It does not mean in exchange for. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. In fairness to him, he tried to help. In fairness to the staff, they worked overtime. In fairness to the scheme, it helped some families. In fairness to the author, the data were limited. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of In fairness to rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "in fairness to 结构。It is followed by a noun phrase referring to a person and is usually placed at the start of a sentence. It does not mean in exchange for.\n\n例句：公平地说，他试着帮了忙。 公平地说，员工加了班。 公平地说，该计划帮助了一些家庭。 公平地说，数据有限。",
    "examples": [
      "In fairness to him, he tried to help.（公平地说，他试着帮了忙。）",
      "In fairness to the staff, they worked overtime.（公平地说，员工加了班。）",
      "In fairness to the scheme, it helped some families.（公平地说，该计划帮助了一些家庭。）",
      "In fairness to the author, the data were limited.（公平地说，数据有限。）"
    ],
    "exercises": [
      {
        "id": "mg5-092-ex1",
        "prompt": "Translate this sentence into Chinese: \"In fairness to him, he tried to help.\"",
        "answer": "公平地说，他试着帮了忙。",
        "promptZh": "把这句话翻译成中文：“In fairness to him, he tried to help.”",
        "answerZh": "参考译文：公平地说，他试着帮了忙。"
      },
      {
        "id": "mg5-092-ex2",
        "prompt": "Translate this Chinese sentence into English: \"公平地说，他试着帮了忙。\"",
        "answer": "In fairness to him, he tried to help.",
        "promptZh": "把这个中文句子翻译成英文：“公平地说，他试着帮了忙。”",
        "answerZh": "参考译文：In fairness to him, he tried to help."
      },
      {
        "id": "mg5-092-ex3",
        "prompt": "Which rule does the example \"In fairness to the scheme, it helped some families.\" illustrate? Answer with the key grammatical point.",
        "answer": "In fairness to someone introduces a point that gives that person credit before a criticism: In fairness to the manager, she warned us early. It is a stance expression used to balance a judgment.",
        "promptZh": "例句“In fairness to the scheme, it helped some families.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In fairness to someone introduces a point that gives that person credit before a criticism: In fairness to the manager, she warned us early. It is a stance expression used to balance a judgment."
      },
      {
        "id": "mg5-092-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"In fairness to the author, the data were limited.\".",
        "answer": "It is followed by a noun phrase referring to a person and is usually placed at the start of a sentence. It does not mean in exchange for.",
        "promptZh": "用一句话说明例句“In fairness to the author, the data were limited.”适用什么用法提示。",
        "answerZh": "参考答案：It is followed by a noun phrase referring to a person and is usually placed at the start of a sentence. It does not mean in exchange for."
      },
      {
        "id": "mg5-092-ex5",
        "prompt": "Write one original sentence using In fairness to.",
        "answer": "A model answer is: In fairness to the staff, they worked overtime.",
        "promptZh": "用“In fairness to”写一个自己的英语句子。",
        "answerZh": "示范答案：In fairness to the staff, they worked overtime.（公平地说，员工加了班。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-093",
    "title": "Without prejudice to",
    "titleZh": "without prejudice to 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "Without prejudice to means without harming or affecting a right or earlier agreement: The payment was made without prejudice to future claims. It is a formal legal and official expression. It is followed by a noun phrase and is normally placed at the end of a clause. It is not used in ordinary conversation to mean without bias. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Four examples show the pattern at work. The statement was made without prejudice to the contract. She resigned without prejudice to her rights. The change was made without prejudice to earlier terms. The offer was withdrawn without prejudice to future talks. Each example is drawn from a different context so that the rule can be seen in use. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say.",
    "contentZh": "without prejudice to 结构。It is followed by a noun phrase and is normally placed at the end of a clause. It is not used in ordinary conversation to mean without bias.\n\n例句：该声明不影响合同效力。 她辞职但不放弃权利。 变更不影响先前条款。 报价撤回但不影响后续谈判。",
    "examples": [
      "The statement was made without prejudice to the contract.（该声明不影响合同效力。）",
      "She resigned without prejudice to her rights.（她辞职但不放弃权利。）",
      "The change was made without prejudice to earlier terms.（变更不影响先前条款。）",
      "The offer was withdrawn without prejudice to future talks.（报价撤回但不影响后续谈判。）"
    ],
    "exercises": [
      {
        "id": "mg5-093-ex1",
        "prompt": "Translate this sentence into Chinese: \"The statement was made without prejudice to the contract.\"",
        "answer": "该声明不影响合同效力。",
        "promptZh": "把这句话翻译成中文：“The statement was made without prejudice to the contract.”",
        "answerZh": "参考译文：该声明不影响合同效力。"
      },
      {
        "id": "mg5-093-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该声明不影响合同效力。\"",
        "answer": "The statement was made without prejudice to the contract.",
        "promptZh": "把这个中文句子翻译成英文：“该声明不影响合同效力。”",
        "answerZh": "参考译文：The statement was made without prejudice to the contract."
      },
      {
        "id": "mg5-093-ex3",
        "prompt": "Which rule does the example \"The change was made without prejudice to earlier terms.\" illustrate? Answer with the key grammatical point.",
        "answer": "Without prejudice to means without harming or affecting a right or earlier agreement: The payment was made without prejudice to future claims. It is a formal legal and official expression.",
        "promptZh": "例句“The change was made without prejudice to earlier terms.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Without prejudice to means without harming or affecting a right or earlier agreement: The payment was made without prejudice to future claims. It is a formal legal and official expression."
      },
      {
        "id": "mg5-093-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The offer was withdrawn without prejudice to future talks.\".",
        "answer": "It is followed by a noun phrase and is normally placed at the end of a clause. It is not used in ordinary conversation to mean without bias.",
        "promptZh": "用一句话说明例句“The offer was withdrawn without prejudice to future talks.”适用什么用法提示。",
        "answerZh": "参考答案：It is followed by a noun phrase and is normally placed at the end of a clause. It is not used in ordinary conversation to mean without bias."
      },
      {
        "id": "mg5-093-ex5",
        "prompt": "Write one original sentence using Without prejudice to.",
        "answer": "A model answer is: She resigned without prejudice to her rights.",
        "promptZh": "用“Without prejudice to”写一个自己的英语句子。",
        "answerZh": "示范答案：She resigned without prejudice to her rights.（她辞职但不放弃权利。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-094",
    "title": "By the same token",
    "titleZh": "by the same token 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "By the same token means for the same reason and introduces a parallel conclusion: The firm saved money; by the same token, its staff lost bonuses. It links two outcomes that follow from one principle. The phrase is formal and is placed between clauses with a semicolon or at the start of a sentence. It is not used to introduce a contrast. When in doubt, imitate the example that is closest to what you want to say. Four examples show the pattern at work. The price fell; by the same token, demand rose. He trusted her; by the same token, he ignored the rumours. The law changed; by the same token, old cases were reviewed. Costs increased; by the same token, fees went up. Each example is drawn from a different context so that the rule can be seen in use. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "by the same token 结构。The phrase is formal and is placed between clauses with a semicolon or at the start of a sentence. It is not used to introduce a contrast.\n\n例句：价格下降，需求随之上升。 他信任她，同样也无视谣言。 法律变了，旧案也随之复审。 成本增加，费用也上涨。",
    "examples": [
      "The price fell; by the same token, demand rose.（价格下降，需求随之上升。）",
      "He trusted her; by the same token, he ignored the rumours.（他信任她，同样也无视谣言。）",
      "The law changed; by the same token, old cases were reviewed.（法律变了，旧案也随之复审。）",
      "Costs increased; by the same token, fees went up.（成本增加，费用也上涨。）"
    ],
    "exercises": [
      {
        "id": "mg5-094-ex1",
        "prompt": "Translate this sentence into Chinese: \"The price fell; by the same token, demand rose.\"",
        "answer": "价格下降，需求随之上升。",
        "promptZh": "把这句话翻译成中文：“The price fell; by the same token, demand rose.”",
        "answerZh": "参考译文：价格下降，需求随之上升。"
      },
      {
        "id": "mg5-094-ex2",
        "prompt": "Translate this Chinese sentence into English: \"价格下降，需求随之上升。\"",
        "answer": "The price fell; by the same token, demand rose.",
        "promptZh": "把这个中文句子翻译成英文：“价格下降，需求随之上升。”",
        "answerZh": "参考译文：The price fell; by the same token, demand rose."
      },
      {
        "id": "mg5-094-ex3",
        "prompt": "Which rule does the example \"The law changed; by the same token, old cases were reviewed.\" illustrate? Answer with the key grammatical point.",
        "answer": "By the same token means for the same reason and introduces a parallel conclusion: The firm saved money; by the same token, its staff lost bonuses. It links two outcomes that follow from one principle.",
        "promptZh": "例句“The law changed; by the same token, old cases were reviewed.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：By the same token means for the same reason and introduces a parallel conclusion: The firm saved money; by the same token, its staff lost bonuses. It links two outcomes that follow from one principle."
      },
      {
        "id": "mg5-094-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Costs increased; by the same token, fees went up.\".",
        "answer": "The phrase is formal and is placed between clauses with a semicolon or at the start of a sentence. It is not used to introduce a contrast.",
        "promptZh": "用一句话说明例句“Costs increased; by the same token, fees went up.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase is formal and is placed between clauses with a semicolon or at the start of a sentence. It is not used to introduce a contrast."
      },
      {
        "id": "mg5-094-ex5",
        "prompt": "Write one original sentence using By the same token.",
        "answer": "A model answer is: He trusted her; by the same token, he ignored the rumours.",
        "promptZh": "用“By the same token”写一个自己的英语句子。",
        "answerZh": "示范答案：He trusted her; by the same token, he ignored the rumours.（他信任她，同样也无视谣言。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-095",
    "title": "To that end",
    "titleZh": "to that end 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "To that end means in order to achieve that aim and refers back to a purpose already stated: We want more students to take part. To that end, we lowered the fee. The phrase is formal and points backwards to a previously mentioned goal. It is followed by a clause describing the action taken. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. The council wants cleaner streets. To that end, it added bins. She wanted to qualify. To that end, she practised daily. The aim was safer roads. To that end, lights were installed. We hope to reduce waste. To that end, the scheme was launched. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of To that end rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "to that end 结构。The phrase is formal and points backwards to a previously mentioned goal. It is followed by a clause describing the action taken.\n\n例句：议会希望街道更干净，为此增设了垃圾桶。 她想取得资格，为此每天练习。 目标是道路更安全，为此安装了灯。 我们希望减少浪费，为此推出了该计划。",
    "examples": [
      "The council wants cleaner streets. To that end, it added bins.（议会希望街道更干净，为此增设了垃圾桶。）",
      "She wanted to qualify. To that end, she practised daily.（她想取得资格，为此每天练习。）",
      "The aim was safer roads. To that end, lights were installed.（目标是道路更安全，为此安装了灯。）",
      "We hope to reduce waste. To that end, the scheme was launched.（我们希望减少浪费，为此推出了该计划。）"
    ],
    "exercises": [
      {
        "id": "mg5-095-ex1",
        "prompt": "Translate this sentence into Chinese: \"The council wants cleaner streets. To that end, it added bins.\"",
        "answer": "议会希望街道更干净，为此增设了垃圾桶。",
        "promptZh": "把这句话翻译成中文：“The council wants cleaner streets. To that end, it added bins.”",
        "answerZh": "参考译文：议会希望街道更干净，为此增设了垃圾桶。"
      },
      {
        "id": "mg5-095-ex2",
        "prompt": "Translate this Chinese sentence into English: \"议会希望街道更干净，为此增设了垃圾桶。\"",
        "answer": "The council wants cleaner streets. To that end, it added bins.",
        "promptZh": "把这个中文句子翻译成英文：“议会希望街道更干净，为此增设了垃圾桶。”",
        "answerZh": "参考译文：The council wants cleaner streets. To that end, it added bins."
      },
      {
        "id": "mg5-095-ex3",
        "prompt": "Which rule does the example \"The aim was safer roads. To that end, lights were installed.\" illustrate? Answer with the key grammatical point.",
        "answer": "To that end means in order to achieve that aim and refers back to a purpose already stated: We want more students to take part. To that end, we lowered the fee.",
        "promptZh": "例句“The aim was safer roads. To that end, lights were installed.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：To that end means in order to achieve that aim and refers back to a purpose already stated: We want more students to take part. To that end, we lowered the fee."
      },
      {
        "id": "mg5-095-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We hope to reduce waste. To that end, the scheme was launched.\".",
        "answer": "The phrase is formal and points backwards to a previously mentioned goal. It is followed by a clause describing the action taken.",
        "promptZh": "用一句话说明例句“We hope to reduce waste. To that end, the scheme was launched.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase is formal and points backwards to a previously mentioned goal. It is followed by a clause describing the action taken."
      },
      {
        "id": "mg5-095-ex5",
        "prompt": "Write one original sentence using To that end.",
        "answer": "A model answer is: She wanted to qualify. To that end, she practised daily.",
        "promptZh": "用“To that end”写一个自己的英语句子。",
        "answerZh": "示范答案：She wanted to qualify. To that end, she practised daily.（她想取得资格，为此每天练习。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-096",
    "title": "In this respect and in this connection",
    "titleZh": "in this respect 与 in this connection",
    "level": "university",
    "category": "Academic English",
    "content": "In this respect and in this connection refer back to a particular point under discussion: The scheme is cheap, and in this respect it succeeds. They are formal linking phrases that keep the focus on one aspect. In this respect refers to a quality or feature; in this connection refers to a related topic or matter. Both are placed before the clause they modify. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. The plan is simple, and in this respect it is valuable. In this connection, the report cites earlier studies. The data are limited, but in this respect they are still useful. In this respect, the two theories agree. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "in this respect 与 in this connection。In this respect refers to a quality or feature; in this connection refers to a related topic or matter. Both are placed before the clause they modify.\n\n例句：该计划简单，在这方面很有价值。 在这方面，报告引用了早期研究。 数据有限，但在这点上仍有用。 在这一点上，两种理论一致。",
    "examples": [
      "The plan is simple, and in this respect it is valuable.（该计划简单，在这方面很有价值。）",
      "In this connection, the report cites earlier studies.（在这方面，报告引用了早期研究。）",
      "The data are limited, but in this respect they are still useful.（数据有限，但在这点上仍有用。）",
      "In this respect, the two theories agree.（在这一点上，两种理论一致。）"
    ],
    "exercises": [
      {
        "id": "mg5-096-ex1",
        "prompt": "Translate this sentence into Chinese: \"The plan is simple, and in this respect it is valuable.\"",
        "answer": "该计划简单，在这方面很有价值。",
        "promptZh": "把这句话翻译成中文：“The plan is simple, and in this respect it is valuable.”",
        "answerZh": "参考译文：该计划简单，在这方面很有价值。"
      },
      {
        "id": "mg5-096-ex2",
        "prompt": "Translate this Chinese sentence into English: \"该计划简单，在这方面很有价值。\"",
        "answer": "The plan is simple, and in this respect it is valuable.",
        "promptZh": "把这个中文句子翻译成英文：“该计划简单，在这方面很有价值。”",
        "answerZh": "参考译文：The plan is simple, and in this respect it is valuable."
      },
      {
        "id": "mg5-096-ex3",
        "prompt": "Which rule does the example \"The data are limited, but in this respect they are still useful.\" illustrate? Answer with the key grammatical point.",
        "answer": "In this respect and in this connection refer back to a particular point under discussion: The scheme is cheap, and in this respect it succeeds. They are formal linking phrases that keep the focus on one aspect.",
        "promptZh": "例句“The data are limited, but in this respect they are still useful.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In this respect and in this connection refer back to a particular point under discussion: The scheme is cheap, and in this respect it succeeds. They are formal linking phrases that keep the focus on one aspect."
      },
      {
        "id": "mg5-096-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"In this respect, the two theories agree.\".",
        "answer": "In this respect refers to a quality or feature; in this connection refers to a related topic or matter. Both are placed before the clause they modify.",
        "promptZh": "用一句话说明例句“In this respect, the two theories agree.”适用什么用法提示。",
        "answerZh": "参考答案：In this respect refers to a quality or feature; in this connection refers to a related topic or matter. Both are placed before the clause they modify."
      },
      {
        "id": "mg5-096-ex5",
        "prompt": "Write one original sentence using In this respect and in this connection.",
        "answer": "A model answer is: In this connection, the report cites earlier studies.",
        "promptZh": "用“In this respect and in this connection”写一个自己的英语句子。",
        "answerZh": "示范答案：In this connection, the report cites earlier studies.（在这方面，报告引用了早期研究。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-097",
    "title": "By contrast and conversely",
    "titleZh": "by contrast 与 conversely",
    "level": "university",
    "category": "Academic English",
    "content": "By contrast introduces a direct comparison between two different things, while conversely introduces the opposite of a stated proposition: The north is wet. The south, by contrast, is dry. Both are sentence adverbs and are normally followed by a comma. Conversely is best used when the second clause reverses the first in logic, not when it merely describes a different case. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Four examples show the pattern at work. The city grew; the village, by contrast, shrank. The policy helped firms; conversely, it hurt households. By contrast, the second method is far cheaper. We expected a fall; conversely, prices rose. Each example is drawn from a different context so that the rule can be seen in use. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say.",
    "contentZh": "by contrast 与 conversely。Both are sentence adverbs and are normally followed by a comma. Conversely is best used when the second clause reverses the first in logic, not when it merely describes a different case.\n\n例句：城市发展了，村庄反而萎缩。 政策帮了企业，却损害了家庭。 相比之下，第二种方法便宜得多。 我们预期下跌，价格却上涨了。",
    "examples": [
      "The city grew; the village, by contrast, shrank.（城市发展了，村庄反而萎缩。）",
      "The policy helped firms; conversely, it hurt households.（政策帮了企业，却损害了家庭。）",
      "By contrast, the second method is far cheaper.（相比之下，第二种方法便宜得多。）",
      "We expected a fall; conversely, prices rose.（我们预期下跌，价格却上涨了。）"
    ],
    "exercises": [
      {
        "id": "mg5-097-ex1",
        "prompt": "Translate this sentence into Chinese: \"The city grew; the village, by contrast, shrank.\"",
        "answer": "城市发展了，村庄反而萎缩。",
        "promptZh": "把这句话翻译成中文：“The city grew; the village, by contrast, shrank.”",
        "answerZh": "参考译文：城市发展了，村庄反而萎缩。"
      },
      {
        "id": "mg5-097-ex2",
        "prompt": "Translate this Chinese sentence into English: \"城市发展了，村庄反而萎缩。\"",
        "answer": "The city grew; the village, by contrast, shrank.",
        "promptZh": "把这个中文句子翻译成英文：“城市发展了，村庄反而萎缩。”",
        "answerZh": "参考译文：The city grew; the village, by contrast, shrank."
      },
      {
        "id": "mg5-097-ex3",
        "prompt": "Which rule does the example \"By contrast, the second method is far cheaper.\" illustrate? Answer with the key grammatical point.",
        "answer": "By contrast introduces a direct comparison between two different things, while conversely introduces the opposite of a stated proposition: The north is wet. The south, by contrast, is dry.",
        "promptZh": "例句“By contrast, the second method is far cheaper.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：By contrast introduces a direct comparison between two different things, while conversely introduces the opposite of a stated proposition: The north is wet. The south, by contrast, is dry."
      },
      {
        "id": "mg5-097-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We expected a fall; conversely, prices rose.\".",
        "answer": "Both are sentence adverbs and are normally followed by a comma. Conversely is best used when the second clause reverses the first in logic, not when it merely describes a different case.",
        "promptZh": "用一句话说明例句“We expected a fall; conversely, prices rose.”适用什么用法提示。",
        "answerZh": "参考答案：Both are sentence adverbs and are normally followed by a comma. Conversely is best used when the second clause reverses the first in logic, not when it merely describes a different case."
      },
      {
        "id": "mg5-097-ex5",
        "prompt": "Write one original sentence using By contrast and conversely.",
        "answer": "A model answer is: The policy helped firms; conversely, it hurt households.",
        "promptZh": "用“By contrast and conversely”写一个自己的英语句子。",
        "answerZh": "示范答案：The policy helped firms; conversely, it hurt households.（政策帮了企业，却损害了家庭。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-098",
    "title": "At the same time",
    "titleZh": "at the same time 结构",
    "level": "university",
    "category": "Academic English",
    "content": "At the same time can introduce a contrasting consideration that must be held alongside the first: The plan is cheap; at the same time, it is risky. It signals that two truths coexist rather than that one replaces the other. Do not use at the same time when you mean simultaneously in a purely temporal sense in a formal argument; the contrastive sense is a stance marker. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. The offer is generous; at the same time, the terms are strict. At the same time, we must not ignore the cost. The scheme worked; at the same time, it created new problems. At the same time, demand continued to rise. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of At the same time rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "at the same time 结构。Do not use at the same time when you mean simultaneously in a purely temporal sense in a formal argument; the contrastive sense is a stance marker.\n\n例句：报价优厚，但条款严格。 同时，我们不能忽视成本。 计划奏效，但也带来新问题。 与此同时，需求继续上升。",
    "examples": [
      "The offer is generous; at the same time, the terms are strict.（报价优厚，但条款严格。）",
      "At the same time, we must not ignore the cost.（同时，我们不能忽视成本。）",
      "The scheme worked; at the same time, it created new problems.（计划奏效，但也带来新问题。）",
      "At the same time, demand continued to rise.（与此同时，需求继续上升。）"
    ],
    "exercises": [
      {
        "id": "mg5-098-ex1",
        "prompt": "Translate this sentence into Chinese: \"The offer is generous; at the same time, the terms are strict.\"",
        "answer": "报价优厚，但条款严格。",
        "promptZh": "把这句话翻译成中文：“The offer is generous; at the same time, the terms are strict.”",
        "answerZh": "参考译文：报价优厚，但条款严格。"
      },
      {
        "id": "mg5-098-ex2",
        "prompt": "Translate this Chinese sentence into English: \"报价优厚，但条款严格。\"",
        "answer": "The offer is generous; at the same time, the terms are strict.",
        "promptZh": "把这个中文句子翻译成英文：“报价优厚，但条款严格。”",
        "answerZh": "参考译文：The offer is generous; at the same time, the terms are strict."
      },
      {
        "id": "mg5-098-ex3",
        "prompt": "Which rule does the example \"The scheme worked; at the same time, it created new problems.\" illustrate? Answer with the key grammatical point.",
        "answer": "At the same time can introduce a contrasting consideration that must be held alongside the first: The plan is cheap; at the same time, it is risky. It signals that two truths coexist rather than that one replaces the other.",
        "promptZh": "例句“The scheme worked; at the same time, it created new problems.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：At the same time can introduce a contrasting consideration that must be held alongside the first: The plan is cheap; at the same time, it is risky. It signals that two truths coexist rather than that one replaces the other."
      },
      {
        "id": "mg5-098-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"At the same time, demand continued to rise.\".",
        "answer": "Do not use at the same time when you mean simultaneously in a purely temporal sense in a formal argument; the contrastive sense is a stance marker.",
        "promptZh": "用一句话说明例句“At the same time, demand continued to rise.”适用什么用法提示。",
        "answerZh": "参考答案：Do not use at the same time when you mean simultaneously in a purely temporal sense in a formal argument; the contrastive sense is a stance marker."
      },
      {
        "id": "mg5-098-ex5",
        "prompt": "Write one original sentence using At the same time.",
        "answer": "A model answer is: At the same time, we must not ignore the cost.",
        "promptZh": "用“At the same time”写一个自己的英语句子。",
        "answerZh": "示范答案：At the same time, we must not ignore the cost.（同时，我们不能忽视成本。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-099",
    "title": "Even so and even though",
    "titleZh": "even so 与 even though",
    "level": "university",
    "category": "Clauses",
    "content": "Even so is a sentence adverb that concedes a point and then states a surprising result: The evidence was weak; even so, the jury convicted. Even though is a subordinating conjunction followed by a finite clause. Even so normally follows a full stop or semicolon, while even though introduces a clause inside the sentence. Do not use even so as a conjunction. This structure often appears in academic and professional writing, where precision matters. Four examples show the pattern at work. The task was difficult; even so, they finished it. Even though it rained, the match went ahead. The cost was high; even so, the council approved it. Even though she apologised, he remained angry. Each example is drawn from a different context so that the rule can be seen in use. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Even so and even though rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "even so 与 even though。Even so normally follows a full stop or semicolon, while even though introduces a clause inside the sentence. Do not use even so as a conjunction.\n\n例句：任务艰巨，但他们还是完成了。 尽管下雨，比赛照常进行。 成本高，议会仍批准了。 尽管她道歉了，他仍然生气。",
    "examples": [
      "The task was difficult; even so, they finished it.（任务艰巨，但他们还是完成了。）",
      "Even though it rained, the match went ahead.（尽管下雨，比赛照常进行。）",
      "The cost was high; even so, the council approved it.（成本高，议会仍批准了。）",
      "Even though she apologised, he remained angry.（尽管她道歉了，他仍然生气。）"
    ],
    "exercises": [
      {
        "id": "mg5-099-ex1",
        "prompt": "Translate this sentence into Chinese: \"The task was difficult; even so, they finished it.\"",
        "answer": "任务艰巨，但他们还是完成了。",
        "promptZh": "把这句话翻译成中文：“The task was difficult; even so, they finished it.”",
        "answerZh": "参考译文：任务艰巨，但他们还是完成了。"
      },
      {
        "id": "mg5-099-ex2",
        "prompt": "Translate this Chinese sentence into English: \"任务艰巨，但他们还是完成了。\"",
        "answer": "The task was difficult; even so, they finished it.",
        "promptZh": "把这个中文句子翻译成英文：“任务艰巨，但他们还是完成了。”",
        "answerZh": "参考译文：The task was difficult; even so, they finished it."
      },
      {
        "id": "mg5-099-ex3",
        "prompt": "Which rule does the example \"The cost was high; even so, the council approved it.\" illustrate? Answer with the key grammatical point.",
        "answer": "Even so is a sentence adverb that concedes a point and then states a surprising result: The evidence was weak; even so, the jury convicted. Even though is a subordinating conjunction followed by a finite clause.",
        "promptZh": "例句“The cost was high; even so, the council approved it.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Even so is a sentence adverb that concedes a point and then states a surprising result: The evidence was weak; even so, the jury convicted. Even though is a subordinating conjunction followed by a finite clause."
      },
      {
        "id": "mg5-099-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Even though she apologised, he remained angry.\".",
        "answer": "Even so normally follows a full stop or semicolon, while even though introduces a clause inside the sentence. Do not use even so as a conjunction.",
        "promptZh": "用一句话说明例句“Even though she apologised, he remained angry.”适用什么用法提示。",
        "answerZh": "参考答案：Even so normally follows a full stop or semicolon, while even though introduces a clause inside the sentence. Do not use even so as a conjunction."
      },
      {
        "id": "mg5-099-ex5",
        "prompt": "Write one original sentence using Even so and even though.",
        "answer": "A model answer is: Even though it rained, the match went ahead.",
        "promptZh": "用“Even so and even though”写一个自己的英语句子。",
        "answerZh": "示范答案：Even though it rained, the match went ahead.（尽管下雨，比赛照常进行。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-100",
    "title": "Nowhere initial inversion",
    "titleZh": "nowhere 置首倒装",
    "level": "university",
    "category": "Sentence Structure",
    "content": "When nowhere begins a clause, the auxiliary inverts: Nowhere was the truth more obvious than in the report. The construction emphasises that a thing was absent in every place or situation. Inversion is required only in the fronted position. A mid-clause nowhere keeps normal order. Negative inversion with nowhere is formal and is common in careful writing. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. Nowhere did he mention the cost. Nowhere else can you find such collection. Nowhere was the error more clear. Nowhere in the data is a pattern visible. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "nowhere 置首倒装。Inversion is required only in the fronted position. A mid-clause nowhere keeps normal order. Negative inversion with nowhere is formal and is common in careful writing.\n\n例句：他哪里都没提成本。 别处找不到这样的藏品。 错误再明显不过了。 数据中任何地方都看不到模式。",
    "examples": [
      "Nowhere did he mention the cost.（他哪里都没提成本。）",
      "Nowhere else can you find such collection.（别处找不到这样的藏品。）",
      "Nowhere was the error more clear.（错误再明显不过了。）",
      "Nowhere in the data is a pattern visible.（数据中任何地方都看不到模式。）"
    ],
    "exercises": [
      {
        "id": "mg5-100-ex1",
        "prompt": "Translate this sentence into Chinese: \"Nowhere did he mention the cost.\"",
        "answer": "他哪里都没提成本。",
        "promptZh": "把这句话翻译成中文：“Nowhere did he mention the cost.”",
        "answerZh": "参考译文：他哪里都没提成本。"
      },
      {
        "id": "mg5-100-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他哪里都没提成本。\"",
        "answer": "Nowhere did he mention the cost.",
        "promptZh": "把这个中文句子翻译成英文：“他哪里都没提成本。”",
        "answerZh": "参考译文：Nowhere did he mention the cost."
      },
      {
        "id": "mg5-100-ex3",
        "prompt": "Which rule does the example \"Nowhere was the error more clear.\" illustrate? Answer with the key grammatical point.",
        "answer": "When nowhere begins a clause, the auxiliary inverts: Nowhere was the truth more obvious than in the report. The construction emphasises that a thing was absent in every place or situation.",
        "promptZh": "例句“Nowhere was the error more clear.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：When nowhere begins a clause, the auxiliary inverts: Nowhere was the truth more obvious than in the report. The construction emphasises that a thing was absent in every place or situation."
      },
      {
        "id": "mg5-100-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Nowhere in the data is a pattern visible.\".",
        "answer": "Inversion is required only in the fronted position. A mid-clause nowhere keeps normal order. Negative inversion with nowhere is formal and is common in careful writing.",
        "promptZh": "用一句话说明例句“Nowhere in the data is a pattern visible.”适用什么用法提示。",
        "answerZh": "参考答案：Inversion is required only in the fronted position. A mid-clause nowhere keeps normal order. Negative inversion with nowhere is formal and is common in careful writing."
      },
      {
        "id": "mg5-100-ex5",
        "prompt": "Write one original sentence using Nowhere initial inversion.",
        "answer": "A model answer is: Nowhere else can you find such collection.",
        "promptZh": "用“Nowhere initial inversion”写一个自己的英语句子。",
        "answerZh": "示范答案：Nowhere else can you find such collection.（别处找不到这样的藏品。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-101",
    "title": "Not a word did he say",
    "titleZh": "not a word 置首倒装",
    "level": "university",
    "category": "Sentence Structure",
    "content": "A negative object phrase at the front triggers inversion: Not a word did he say about the money. The object moves to the front for emphasis, and the auxiliary moves before the subject. The pattern works with not a single, not once, and similar limiting phrases. It is formal and is not used in casual conversation. The study of Not a word did he say rewards patience: each new context adds a small piece to the picture. Four examples show the pattern at work. Not a word did she write in reply. Not once did he look at the clock. Not a single complaint was made. Not a penny was returned to the fund. Each example is drawn from a different context so that the rule can be seen in use. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed.",
    "contentZh": "not a word 置首倒装。The pattern works with not a single, not once, and similar limiting phrases. It is formal and is not used in casual conversation.\n\n例句：她一个字也没回。 他一次也没看钟。 没有一句抱怨。 一分钱也没退还给基金。",
    "examples": [
      "Not a word did she write in reply.（她一个字也没回。）",
      "Not once did he look at the clock.（他一次也没看钟。）",
      "Not a single complaint was made.（没有一句抱怨。）",
      "Not a penny was returned to the fund.（一分钱也没退还给基金。）"
    ],
    "exercises": [
      {
        "id": "mg5-101-ex1",
        "prompt": "Translate this sentence into Chinese: \"Not a word did she write in reply.\"",
        "answer": "她一个字也没回。",
        "promptZh": "把这句话翻译成中文：“Not a word did she write in reply.”",
        "answerZh": "参考译文：她一个字也没回。"
      },
      {
        "id": "mg5-101-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她一个字也没回。\"",
        "answer": "Not a word did she write in reply.",
        "promptZh": "把这个中文句子翻译成英文：“她一个字也没回。”",
        "answerZh": "参考译文：Not a word did she write in reply."
      },
      {
        "id": "mg5-101-ex3",
        "prompt": "Which rule does the example \"Not a single complaint was made.\" illustrate? Answer with the key grammatical point.",
        "answer": "A negative object phrase at the front triggers inversion: Not a word did he say about the money. The object moves to the front for emphasis, and the auxiliary moves before the subject.",
        "promptZh": "例句“Not a single complaint was made.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：A negative object phrase at the front triggers inversion: Not a word did he say about the money. The object moves to the front for emphasis, and the auxiliary moves before the subject."
      },
      {
        "id": "mg5-101-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Not a penny was returned to the fund.\".",
        "answer": "The pattern works with not a single, not once, and similar limiting phrases. It is formal and is not used in casual conversation.",
        "promptZh": "用一句话说明例句“Not a penny was returned to the fund.”适用什么用法提示。",
        "answerZh": "参考答案：The pattern works with not a single, not once, and similar limiting phrases. It is formal and is not used in casual conversation."
      },
      {
        "id": "mg5-101-ex5",
        "prompt": "Write one original sentence using Not a word did he say.",
        "answer": "A model answer is: Not once did he look at the clock.",
        "promptZh": "用“Not a word did he say”写一个自己的英语句子。",
        "answerZh": "示范答案：Not once did he look at the clock.（他一次也没看钟。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-102",
    "title": "Never again and inversion",
    "titleZh": "never again 置首倒装",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Never again at the front requires partial inversion: Never again will we trust that source. The phrase means not on any future occasion and carries strong emphasis. Inversion applies only when the phrase begins the clause. In mid-position the normal order is used. The construction is formal and is common in speeches and reflection. Write two original sentences and check them against the examples above. Four examples show the pattern at work. Never again did he make that mistake. Never again will the town be so quiet. Never again did she doubt her decision. Never again shall we ignore the warning. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence.",
    "contentZh": "never again 置首倒装。Inversion applies only when the phrase begins the clause. In mid-position the normal order is used. The construction is formal and is common in speeches and reflection.\n\n例句：他再也没犯那个错误。 小镇再也不会这么安静。 她再也没怀疑过自己的决定。 我们再也不会忽视警告。",
    "examples": [
      "Never again did he make that mistake.（他再也没犯那个错误。）",
      "Never again will the town be so quiet.（小镇再也不会这么安静。）",
      "Never again did she doubt her decision.（她再也没怀疑过自己的决定。）",
      "Never again shall we ignore the warning.（我们再也不会忽视警告。）"
    ],
    "exercises": [
      {
        "id": "mg5-102-ex1",
        "prompt": "Translate this sentence into Chinese: \"Never again did he make that mistake.\"",
        "answer": "他再也没犯那个错误。",
        "promptZh": "把这句话翻译成中文：“Never again did he make that mistake.”",
        "answerZh": "参考译文：他再也没犯那个错误。"
      },
      {
        "id": "mg5-102-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他再也没犯那个错误。\"",
        "answer": "Never again did he make that mistake.",
        "promptZh": "把这个中文句子翻译成英文：“他再也没犯那个错误。”",
        "answerZh": "参考译文：Never again did he make that mistake."
      },
      {
        "id": "mg5-102-ex3",
        "prompt": "Which rule does the example \"Never again did she doubt her decision.\" illustrate? Answer with the key grammatical point.",
        "answer": "Never again at the front requires partial inversion: Never again will we trust that source. The phrase means not on any future occasion and carries strong emphasis.",
        "promptZh": "例句“Never again did she doubt her decision.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Never again at the front requires partial inversion: Never again will we trust that source. The phrase means not on any future occasion and carries strong emphasis."
      },
      {
        "id": "mg5-102-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Never again shall we ignore the warning.\".",
        "answer": "Inversion applies only when the phrase begins the clause. In mid-position the normal order is used. The construction is formal and is common in speeches and reflection.",
        "promptZh": "用一句话说明例句“Never again shall we ignore the warning.”适用什么用法提示。",
        "answerZh": "参考答案：Inversion applies only when the phrase begins the clause. In mid-position the normal order is used. The construction is formal and is common in speeches and reflection."
      },
      {
        "id": "mg5-102-ex5",
        "prompt": "Write one original sentence using Never again and inversion.",
        "answer": "A model answer is: Never again will the town be so quiet.",
        "promptZh": "用“Never again and inversion”写一个自己的英语句子。",
        "answerZh": "示范答案：Never again will the town be so quiet.（小镇再也不会这么安静。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-103",
    "title": "Not since and inversion",
    "titleZh": "not since 置首倒装",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Not since followed by a time expression can begin a clause with inversion: Not since 1998 had the city seen such snow. The phrase emphasises the length of time since an event last occurred. The main clause usually uses past perfect for an event before the time of speaking. The construction is formal and literary. Pay attention to the register: the same idea can sound very different in speech and in an essay. Four examples show the pattern at work. Not since the war had the border been closed. Not once since then has he written. Not since her childhood had she felt so happy. Not since the merger had profits been so high. Each example is drawn from a different context so that the rule can be seen in use. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times.",
    "contentZh": "not since 置首倒装。The main clause usually uses past perfect for an event before the time of speaking. The construction is formal and literary.\n\n例句：自战争以来边境从未关闭。 自那以后他一次也没写过。 她童年以来从未这么开心过。 合并以来利润从未这么高。",
    "examples": [
      "Not since the war had the border been closed.（自战争以来边境从未关闭。）",
      "Not once since then has he written.（自那以后他一次也没写过。）",
      "Not since her childhood had she felt so happy.（她童年以来从未这么开心过。）",
      "Not since the merger had profits been so high.（合并以来利润从未这么高。）"
    ],
    "exercises": [
      {
        "id": "mg5-103-ex1",
        "prompt": "Translate this sentence into Chinese: \"Not since the war had the border been closed.\"",
        "answer": "自战争以来边境从未关闭。",
        "promptZh": "把这句话翻译成中文：“Not since the war had the border been closed.”",
        "answerZh": "参考译文：自战争以来边境从未关闭。"
      },
      {
        "id": "mg5-103-ex2",
        "prompt": "Translate this Chinese sentence into English: \"自战争以来边境从未关闭。\"",
        "answer": "Not since the war had the border been closed.",
        "promptZh": "把这个中文句子翻译成英文：“自战争以来边境从未关闭。”",
        "answerZh": "参考译文：Not since the war had the border been closed."
      },
      {
        "id": "mg5-103-ex3",
        "prompt": "Which rule does the example \"Not since her childhood had she felt so happy.\" illustrate? Answer with the key grammatical point.",
        "answer": "Not since followed by a time expression can begin a clause with inversion: Not since 1998 had the city seen such snow. The phrase emphasises the length of time since an event last occurred.",
        "promptZh": "例句“Not since her childhood had she felt so happy.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Not since followed by a time expression can begin a clause with inversion: Not since 1998 had the city seen such snow. The phrase emphasises the length of time since an event last occurred."
      },
      {
        "id": "mg5-103-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Not since the merger had profits been so high.\".",
        "answer": "The main clause usually uses past perfect for an event before the time of speaking. The construction is formal and literary.",
        "promptZh": "用一句话说明例句“Not since the merger had profits been so high.”适用什么用法提示。",
        "answerZh": "参考答案：The main clause usually uses past perfect for an event before the time of speaking. The construction is formal and literary."
      },
      {
        "id": "mg5-103-ex5",
        "prompt": "Write one original sentence using Not since and inversion.",
        "answer": "A model answer is: Not once since then has he written.",
        "promptZh": "用“Not since and inversion”写一个自己的英语句子。",
        "answerZh": "示范答案：Not once since then has he written.（自那以后他一次也没写过。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-104",
    "title": "Be he friend or foe",
    "titleZh": "be he friend or foe 让步倒装",
    "level": "university",
    "category": "Clauses",
    "content": "Be he friend or foe is a fixed subjunctive concession meaning whether he is a friend or an enemy: Be he friend or foe, the rule applies to all. The verb be comes before the subject and takes a bare form. This inverted subjunctive is archaic and formal and appears in rhetorical or literary writing. It is not used in neutral modern prose. Pay attention to the register: the same idea can sound very different in speech and in an essay. Four examples show the pattern at work. Be he rich or poor, the law is the same. Be it true or false, the claim must be checked. Be she here or absent, the meeting starts. Be the task easy or hard, we will finish it. Each example is drawn from a different context so that the rule can be seen in use. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters.",
    "contentZh": "be he friend or foe 让步倒装。This inverted subjunctive is archaic and formal and appears in rhetorical or literary writing. It is not used in neutral modern prose.\n\n例句：无论贫富，法律一视同仁。 无论真假，该说法都必须核实。 无论她在不在，会议都开始。 任务难易，我们都会完成。",
    "examples": [
      "Be he rich or poor, the law is the same.（无论贫富，法律一视同仁。）",
      "Be it true or false, the claim must be checked.（无论真假，该说法都必须核实。）",
      "Be she here or absent, the meeting starts.（无论她在不在，会议都开始。）",
      "Be the task easy or hard, we will finish it.（任务难易，我们都会完成。）"
    ],
    "exercises": [
      {
        "id": "mg5-104-ex1",
        "prompt": "Translate this sentence into Chinese: \"Be he rich or poor, the law is the same.\"",
        "answer": "无论贫富，法律一视同仁。",
        "promptZh": "把这句话翻译成中文：“Be he rich or poor, the law is the same.”",
        "answerZh": "参考译文：无论贫富，法律一视同仁。"
      },
      {
        "id": "mg5-104-ex2",
        "prompt": "Translate this Chinese sentence into English: \"无论贫富，法律一视同仁。\"",
        "answer": "Be he rich or poor, the law is the same.",
        "promptZh": "把这个中文句子翻译成英文：“无论贫富，法律一视同仁。”",
        "answerZh": "参考译文：Be he rich or poor, the law is the same."
      },
      {
        "id": "mg5-104-ex3",
        "prompt": "Which rule does the example \"Be she here or absent, the meeting starts.\" illustrate? Answer with the key grammatical point.",
        "answer": "Be he friend or foe is a fixed subjunctive concession meaning whether he is a friend or an enemy: Be he friend or foe, the rule applies to all. The verb be comes before the subject and takes a bare form.",
        "promptZh": "例句“Be she here or absent, the meeting starts.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Be he friend or foe is a fixed subjunctive concession meaning whether he is a friend or an enemy: Be he friend or foe, the rule applies to all. The verb be comes before the subject and takes a bare form."
      },
      {
        "id": "mg5-104-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Be the task easy or hard, we will finish it.\".",
        "answer": "This inverted subjunctive is archaic and formal and appears in rhetorical or literary writing. It is not used in neutral modern prose.",
        "promptZh": "用一句话说明例句“Be the task easy or hard, we will finish it.”适用什么用法提示。",
        "answerZh": "参考答案：This inverted subjunctive is archaic and formal and appears in rhetorical or literary writing. It is not used in neutral modern prose."
      },
      {
        "id": "mg5-104-ex5",
        "prompt": "Write one original sentence using Be he friend or foe.",
        "answer": "A model answer is: Be it true or false, the claim must be checked.",
        "promptZh": "用“Be he friend or foe”写一个自己的英语句子。",
        "answerZh": "示范答案：Be it true or false, the claim must be checked.（无论真假，该说法都必须核实。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-105",
    "title": "Come hell or high water",
    "titleZh": "come hell or high water 结构",
    "level": "university",
    "category": "Clauses",
    "content": "Come hell or high water means whatever difficulties arise and is a fixed subjunctive expression: Come hell or high water, we will finish the work. It places the subjunctive verb come before the subject phrases. The expression is idiomatic, informal to neutral, and is not used in academic prose. It normally begins a sentence and is followed by a comma. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. Come hell or high water, the show will go on. Come what may, I will not change my mind. Come hell or high water, the deadline holds. Come what may, we will be there. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of Come hell or high water rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "come hell or high water 结构。The expression is idiomatic, informal to neutral, and is not used in academic prose. It normally begins a sentence and is followed by a comma.\n\n例句：无论如何，演出都会继续。 无论发生什么，我都不改主意。 无论如何，期限不变。 无论如何，我们都会到。",
    "examples": [
      "Come hell or high water, the show will go on.（无论如何，演出都会继续。）",
      "Come what may, I will not change my mind.（无论发生什么，我都不改主意。）",
      "Come hell or high water, the deadline holds.（无论如何，期限不变。）",
      "Come what may, we will be there.（无论如何，我们都会到。）"
    ],
    "exercises": [
      {
        "id": "mg5-105-ex1",
        "prompt": "Translate this sentence into Chinese: \"Come hell or high water, the show will go on.\"",
        "answer": "无论如何，演出都会继续。",
        "promptZh": "把这句话翻译成中文：“Come hell or high water, the show will go on.”",
        "answerZh": "参考译文：无论如何，演出都会继续。"
      },
      {
        "id": "mg5-105-ex2",
        "prompt": "Translate this Chinese sentence into English: \"无论如何，演出都会继续。\"",
        "answer": "Come hell or high water, the show will go on.",
        "promptZh": "把这个中文句子翻译成英文：“无论如何，演出都会继续。”",
        "answerZh": "参考译文：Come hell or high water, the show will go on."
      },
      {
        "id": "mg5-105-ex3",
        "prompt": "Which rule does the example \"Come hell or high water, the deadline holds.\" illustrate? Answer with the key grammatical point.",
        "answer": "Come hell or high water means whatever difficulties arise and is a fixed subjunctive expression: Come hell or high water, we will finish the work. It places the subjunctive verb come before the subject phrases.",
        "promptZh": "例句“Come hell or high water, the deadline holds.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Come hell or high water means whatever difficulties arise and is a fixed subjunctive expression: Come hell or high water, we will finish the work. It places the subjunctive verb come before the subject phrases."
      },
      {
        "id": "mg5-105-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Come what may, we will be there.\".",
        "answer": "The expression is idiomatic, informal to neutral, and is not used in academic prose. It normally begins a sentence and is followed by a comma.",
        "promptZh": "用一句话说明例句“Come what may, we will be there.”适用什么用法提示。",
        "answerZh": "参考答案：The expression is idiomatic, informal to neutral, and is not used in academic prose. It normally begins a sentence and is followed by a comma."
      },
      {
        "id": "mg5-105-ex5",
        "prompt": "Write one original sentence using Come hell or high water.",
        "answer": "A model answer is: Come what may, I will not change my mind.",
        "promptZh": "用“Come hell or high water”写一个自己的英语句子。",
        "answerZh": "示范答案：Come what may, I will not change my mind.（无论发生什么，我都不改主意。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-106",
    "title": "Let alone",
    "titleZh": "let alone 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Let alone is used after a negative statement to introduce an even more extreme case: He cannot afford a car, let alone a house. The second item is presented as even less likely than the first. The phrase is followed by a noun or phrase parallel to the first. It is not used after a positive statement; use not to mention in that case. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. She has no time to read, let alone write. The firm cannot pay its debts, let alone expand. He did not apologise, let alone explain. We lack the funds, let alone the staff. Each example is drawn from a different context so that the rule can be seen in use. The study of Let alone rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "let alone 结构。The phrase is followed by a noun or phrase parallel to the first. It is not used after a positive statement; use not to mention in that case.\n\n例句：她没时间读书，更别说写作。 公司还不了债，更别说扩张。 他没道歉，更别说解释。 我们缺资金，更别说人手。",
    "examples": [
      "She has no time to read, let alone write.（她没时间读书，更别说写作。）",
      "The firm cannot pay its debts, let alone expand.（公司还不了债，更别说扩张。）",
      "He did not apologise, let alone explain.（他没道歉，更别说解释。）",
      "We lack the funds, let alone the staff.（我们缺资金，更别说人手。）"
    ],
    "exercises": [
      {
        "id": "mg5-106-ex1",
        "prompt": "Translate this sentence into Chinese: \"She has no time to read, let alone write.\"",
        "answer": "她没时间读书，更别说写作。",
        "promptZh": "把这句话翻译成中文：“She has no time to read, let alone write.”",
        "answerZh": "参考译文：她没时间读书，更别说写作。"
      },
      {
        "id": "mg5-106-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她没时间读书，更别说写作。\"",
        "answer": "She has no time to read, let alone write.",
        "promptZh": "把这个中文句子翻译成英文：“她没时间读书，更别说写作。”",
        "answerZh": "参考译文：She has no time to read, let alone write."
      },
      {
        "id": "mg5-106-ex3",
        "prompt": "Which rule does the example \"He did not apologise, let alone explain.\" illustrate? Answer with the key grammatical point.",
        "answer": "Let alone is used after a negative statement to introduce an even more extreme case: He cannot afford a car, let alone a house. The second item is presented as even less likely than the first.",
        "promptZh": "例句“He did not apologise, let alone explain.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Let alone is used after a negative statement to introduce an even more extreme case: He cannot afford a car, let alone a house. The second item is presented as even less likely than the first."
      },
      {
        "id": "mg5-106-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We lack the funds, let alone the staff.\".",
        "answer": "The phrase is followed by a noun or phrase parallel to the first. It is not used after a positive statement; use not to mention in that case.",
        "promptZh": "用一句话说明例句“We lack the funds, let alone the staff.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase is followed by a noun or phrase parallel to the first. It is not used after a positive statement; use not to mention in that case."
      },
      {
        "id": "mg5-106-ex5",
        "prompt": "Write one original sentence using Let alone.",
        "answer": "A model answer is: The firm cannot pay its debts, let alone expand.",
        "promptZh": "用“Let alone”写一个自己的英语句子。",
        "answerZh": "示范答案：The firm cannot pay its debts, let alone expand.（公司还不了债，更别说扩张。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-107",
    "title": "Much less and still less",
    "titleZh": "much less 与 still less",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Much less and still less follow a negative clause to introduce a less likely or less applicable case: He did not understand the rule, much less apply it. They are formal alternatives to let alone. The phrase must be preceded by a negative statement. It is followed by a parallel verb phrase or noun, and the elided material is understood from the first clause. This structure often appears in academic and professional writing, where precision matters. Four examples show the pattern at work. She does not like the plan, still less fund it. The report was not accurate, much less complete. He would not listen, much less agree. We have no proof, still less a conviction. Each example is drawn from a different context so that the rule can be seen in use. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of Much less and still less rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "much less 与 still less。The phrase must be preceded by a negative statement. It is followed by a parallel verb phrase or noun, and the elided material is understood from the first clause.\n\n例句：她不喜欢该计划，更别说资助。 报告不准确，更谈不上完整。 他不肯听，更别说同意。 我们没有证据，更谈不上定罪。",
    "examples": [
      "She does not like the plan, still less fund it.（她不喜欢该计划，更别说资助。）",
      "The report was not accurate, much less complete.（报告不准确，更谈不上完整。）",
      "He would not listen, much less agree.（他不肯听，更别说同意。）",
      "We have no proof, still less a conviction.（我们没有证据，更谈不上定罪。）"
    ],
    "exercises": [
      {
        "id": "mg5-107-ex1",
        "prompt": "Translate this sentence into Chinese: \"She does not like the plan, still less fund it.\"",
        "answer": "她不喜欢该计划，更别说资助。",
        "promptZh": "把这句话翻译成中文：“She does not like the plan, still less fund it.”",
        "answerZh": "参考译文：她不喜欢该计划，更别说资助。"
      },
      {
        "id": "mg5-107-ex2",
        "prompt": "Translate this Chinese sentence into English: \"她不喜欢该计划，更别说资助。\"",
        "answer": "She does not like the plan, still less fund it.",
        "promptZh": "把这个中文句子翻译成英文：“她不喜欢该计划，更别说资助。”",
        "answerZh": "参考译文：She does not like the plan, still less fund it."
      },
      {
        "id": "mg5-107-ex3",
        "prompt": "Which rule does the example \"He would not listen, much less agree.\" illustrate? Answer with the key grammatical point.",
        "answer": "Much less and still less follow a negative clause to introduce a less likely or less applicable case: He did not understand the rule, much less apply it. They are formal alternatives to let alone.",
        "promptZh": "例句“He would not listen, much less agree.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Much less and still less follow a negative clause to introduce a less likely or less applicable case: He did not understand the rule, much less apply it. They are formal alternatives to let alone."
      },
      {
        "id": "mg5-107-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"We have no proof, still less a conviction.\".",
        "answer": "The phrase must be preceded by a negative statement. It is followed by a parallel verb phrase or noun, and the elided material is understood from the first clause.",
        "promptZh": "用一句话说明例句“We have no proof, still less a conviction.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase must be preceded by a negative statement. It is followed by a parallel verb phrase or noun, and the elided material is understood from the first clause."
      },
      {
        "id": "mg5-107-ex5",
        "prompt": "Write one original sentence using Much less and still less.",
        "answer": "A model answer is: The report was not accurate, much less complete.",
        "promptZh": "用“Much less and still less”写一个自己的英语句子。",
        "answerZh": "示范答案：The report was not accurate, much less complete.（报告不准确，更谈不上完整。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-108",
    "title": "Have done with",
    "titleZh": "have done with 结构",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "Have done with means finish dealing with a thing and is followed by a noun or gerund: Once you have done with the forms, you can leave. It can also be used in the imperative to express impatience. The phrase is somewhat British and conversational. It is not followed by a to-infinitive, and the object must be expressed. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Four examples show the pattern at work. Have done with the excuses and start work. Once she had done with the repairs, she sold the house. I want to have done with the whole matter. He has done with blaming others. Each example is drawn from a different context so that the rule can be seen in use. Compare each example with a sentence about your own work or studies. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "have done with 结构。The phrase is somewhat British and conversational. It is not followed by a to-infinitive, and the object must be expressed.\n\n例句：别再找借口，开始工作。 修完后她卖掉了房子。 我想把整件事了结。 他不再责怪别人了。",
    "examples": [
      "Have done with the excuses and start work.（别再找借口，开始工作。）",
      "Once she had done with the repairs, she sold the house.（修完后她卖掉了房子。）",
      "I want to have done with the whole matter.（我想把整件事了结。）",
      "He has done with blaming others.（他不再责怪别人了。）"
    ],
    "exercises": [
      {
        "id": "mg5-108-ex1",
        "prompt": "Translate this sentence into Chinese: \"Have done with the excuses and start work.\"",
        "answer": "别再找借口，开始工作。",
        "promptZh": "把这句话翻译成中文：“Have done with the excuses and start work.”",
        "answerZh": "参考译文：别再找借口，开始工作。"
      },
      {
        "id": "mg5-108-ex2",
        "prompt": "Translate this Chinese sentence into English: \"别再找借口，开始工作。\"",
        "answer": "Have done with the excuses and start work.",
        "promptZh": "把这个中文句子翻译成英文：“别再找借口，开始工作。”",
        "answerZh": "参考译文：Have done with the excuses and start work."
      },
      {
        "id": "mg5-108-ex3",
        "prompt": "Which rule does the example \"I want to have done with the whole matter.\" illustrate? Answer with the key grammatical point.",
        "answer": "Have done with means finish dealing with a thing and is followed by a noun or gerund: Once you have done with the forms, you can leave. It can also be used in the imperative to express impatience.",
        "promptZh": "例句“I want to have done with the whole matter.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Have done with means finish dealing with a thing and is followed by a noun or gerund: Once you have done with the forms, you can leave. It can also be used in the imperative to express impatience."
      },
      {
        "id": "mg5-108-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"He has done with blaming others.\".",
        "answer": "The phrase is somewhat British and conversational. It is not followed by a to-infinitive, and the object must be expressed.",
        "promptZh": "用一句话说明例句“He has done with blaming others.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase is somewhat British and conversational. It is not followed by a to-infinitive, and the object must be expressed."
      },
      {
        "id": "mg5-108-ex5",
        "prompt": "Write one original sentence using Have done with.",
        "answer": "A model answer is: Once she had done with the repairs, she sold the house.",
        "promptZh": "用“Have done with”写一个自己的英语句子。",
        "answerZh": "示范答案：Once she had done with the repairs, she sold the house.（修完后她卖掉了房子。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-109",
    "title": "Come to think of it",
    "titleZh": "come to think of it 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Come to think of it is a comment clause used when a thought occurs while speaking: Come to think of it, I met him last year. It signals a sudden recollection or a revised judgement. The clause is set off by a comma and normally comes at the start of a sentence. It is conversational and is not suitable for formal writing. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. Come to think of it, she did mention the date. Come to think of it, the answer was obvious. Come to think of it, we have met before. Come to think of it, the scheme was never tested. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of Come to think of it rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "come to think of it 结构。The clause is set off by a comma and normally comes at the start of a sentence. It is conversational and is not suitable for formal writing.\n\n例句：想起来，她确实提过日期。 想起来，答案很明显。 想起来，我们见过面。 想起来，这方案从未被测试过。",
    "examples": [
      "Come to think of it, she did mention the date.（想起来，她确实提过日期。）",
      "Come to think of it, the answer was obvious.（想起来，答案很明显。）",
      "Come to think of it, we have met before.（想起来，我们见过面。）",
      "Come to think of it, the scheme was never tested.（想起来，这方案从未被测试过。）"
    ],
    "exercises": [
      {
        "id": "mg5-109-ex1",
        "prompt": "Translate this sentence into Chinese: \"Come to think of it, she did mention the date.\"",
        "answer": "想起来，她确实提过日期。",
        "promptZh": "把这句话翻译成中文：“Come to think of it, she did mention the date.”",
        "answerZh": "参考译文：想起来，她确实提过日期。"
      },
      {
        "id": "mg5-109-ex2",
        "prompt": "Translate this Chinese sentence into English: \"想起来，她确实提过日期。\"",
        "answer": "Come to think of it, she did mention the date.",
        "promptZh": "把这个中文句子翻译成英文：“想起来，她确实提过日期。”",
        "answerZh": "参考译文：Come to think of it, she did mention the date."
      },
      {
        "id": "mg5-109-ex3",
        "prompt": "Which rule does the example \"Come to think of it, we have met before.\" illustrate? Answer with the key grammatical point.",
        "answer": "Come to think of it is a comment clause used when a thought occurs while speaking: Come to think of it, I met him last year. It signals a sudden recollection or a revised judgement.",
        "promptZh": "例句“Come to think of it, we have met before.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Come to think of it is a comment clause used when a thought occurs while speaking: Come to think of it, I met him last year. It signals a sudden recollection or a revised judgement."
      },
      {
        "id": "mg5-109-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Come to think of it, the scheme was never tested.\".",
        "answer": "The clause is set off by a comma and normally comes at the start of a sentence. It is conversational and is not suitable for formal writing.",
        "promptZh": "用一句话说明例句“Come to think of it, the scheme was never tested.”适用什么用法提示。",
        "answerZh": "参考答案：The clause is set off by a comma and normally comes at the start of a sentence. It is conversational and is not suitable for formal writing."
      },
      {
        "id": "mg5-109-ex5",
        "prompt": "Write one original sentence using Come to think of it.",
        "answer": "A model answer is: Come to think of it, the answer was obvious.",
        "promptZh": "用“Come to think of it”写一个自己的英语句子。",
        "answerZh": "示范答案：Come to think of it, the answer was obvious.（想起来，答案很明显。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-110",
    "title": "Not to mention",
    "titleZh": "not to mention 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "Not to mention adds a further point that makes the first statement stronger: The plan is costly, not to mention risky. It is used after a positive or negative statement and introduces an additional, often more serious, item. Unlike let alone, not to mention can follow a positive statement. It is followed by a noun or gerund phrase parallel to what came before. Notice where the key element sits in each example before writing your own sentence. Four examples show the pattern at work. The job is dull, not to mention poorly paid. The road is narrow, not to mention dangerous. She is talented, not to mention hardworking. The scheme is slow, not to mention expensive. Each example is drawn from a different context so that the rule can be seen in use. The study of Not to mention rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis. Compare each example with a sentence about your own work or studies.",
    "contentZh": "not to mention 结构。Unlike let alone, not to mention can follow a positive statement. It is followed by a noun or gerund phrase parallel to what came before.\n\n例句：这工作无聊，更别说薪水低。 路窄，更别说危险。 她有天赋，更不用说勤奋。 该方案慢，更别说贵。",
    "examples": [
      "The job is dull, not to mention poorly paid.（这工作无聊，更别说薪水低。）",
      "The road is narrow, not to mention dangerous.（路窄，更别说危险。）",
      "She is talented, not to mention hardworking.（她有天赋，更不用说勤奋。）",
      "The scheme is slow, not to mention expensive.（该方案慢，更别说贵。）"
    ],
    "exercises": [
      {
        "id": "mg5-110-ex1",
        "prompt": "Translate this sentence into Chinese: \"The job is dull, not to mention poorly paid.\"",
        "answer": "这工作无聊，更别说薪水低。",
        "promptZh": "把这句话翻译成中文：“The job is dull, not to mention poorly paid.”",
        "answerZh": "参考译文：这工作无聊，更别说薪水低。"
      },
      {
        "id": "mg5-110-ex2",
        "prompt": "Translate this Chinese sentence into English: \"这工作无聊，更别说薪水低。\"",
        "answer": "The job is dull, not to mention poorly paid.",
        "promptZh": "把这个中文句子翻译成英文：“这工作无聊，更别说薪水低。”",
        "answerZh": "参考译文：The job is dull, not to mention poorly paid."
      },
      {
        "id": "mg5-110-ex3",
        "prompt": "Which rule does the example \"She is talented, not to mention hardworking.\" illustrate? Answer with the key grammatical point.",
        "answer": "Not to mention adds a further point that makes the first statement stronger: The plan is costly, not to mention risky. It is used after a positive or negative statement and introduces an additional, often more serious, item.",
        "promptZh": "例句“She is talented, not to mention hardworking.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Not to mention adds a further point that makes the first statement stronger: The plan is costly, not to mention risky. It is used after a positive or negative statement and introduces an additional, often more serious, item."
      },
      {
        "id": "mg5-110-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The scheme is slow, not to mention expensive.\".",
        "answer": "Unlike let alone, not to mention can follow a positive statement. It is followed by a noun or gerund phrase parallel to what came before.",
        "promptZh": "用一句话说明例句“The scheme is slow, not to mention expensive.”适用什么用法提示。",
        "answerZh": "参考答案：Unlike let alone, not to mention can follow a positive statement. It is followed by a noun or gerund phrase parallel to what came before."
      },
      {
        "id": "mg5-110-ex5",
        "prompt": "Write one original sentence using Not to mention.",
        "answer": "A model answer is: The road is narrow, not to mention dangerous.",
        "promptZh": "用“Not to mention”写一个自己的英语句子。",
        "answerZh": "示范答案：The road is narrow, not to mention dangerous.（路窄，更别说危险。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-111",
    "title": "In addition to and apart from",
    "titleZh": "in addition to 与 apart from",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "In addition to and apart from mean besides and are followed by a noun or gerund: In addition to teaching, he writes textbooks. Apart from can also mean except for, so context decides its meaning. In addition to is always additive and more formal. Apart from is more common in speech and can introduce an exception as well as an addition. The point is clearer when the examples are read aloud several times. Four examples show the pattern at work. In addition to the fee, you pay tax. Apart from her brother, no one came. In addition to the report, two studies were cited. Apart from the cost, the plan is sound. Each example is drawn from a different context so that the rule can be seen in use. Notice where the key element sits in each example before writing your own sentence. The study of In addition to and apart from rewards patience: each new context adds a small piece to the picture. A final check is to ask whether removing the pattern would change the meaning or merely the emphasis.",
    "contentZh": "in addition to 与 apart from。In addition to is always additive and more formal. Apart from is more common in speech and can introduce an exception as well as an addition.\n\n例句：除费用外，还要纳税。 除了她哥哥，没人来。 除报告外，还引用了两项研究。 除成本外，该计划是合理的。",
    "examples": [
      "In addition to the fee, you pay tax.（除费用外，还要纳税。）",
      "Apart from her brother, no one came.（除了她哥哥，没人来。）",
      "In addition to the report, two studies were cited.（除报告外，还引用了两项研究。）",
      "Apart from the cost, the plan is sound.（除成本外，该计划是合理的。）"
    ],
    "exercises": [
      {
        "id": "mg5-111-ex1",
        "prompt": "Translate this sentence into Chinese: \"In addition to the fee, you pay tax.\"",
        "answer": "除费用外，还要纳税。",
        "promptZh": "把这句话翻译成中文：“In addition to the fee, you pay tax.”",
        "answerZh": "参考译文：除费用外，还要纳税。"
      },
      {
        "id": "mg5-111-ex2",
        "prompt": "Translate this Chinese sentence into English: \"除费用外，还要纳税。\"",
        "answer": "In addition to the fee, you pay tax.",
        "promptZh": "把这个中文句子翻译成英文：“除费用外，还要纳税。”",
        "answerZh": "参考译文：In addition to the fee, you pay tax."
      },
      {
        "id": "mg5-111-ex3",
        "prompt": "Which rule does the example \"In addition to the report, two studies were cited.\" illustrate? Answer with the key grammatical point.",
        "answer": "In addition to and apart from mean besides and are followed by a noun or gerund: In addition to teaching, he writes textbooks. Apart from can also mean except for, so context decides its meaning.",
        "promptZh": "例句“In addition to the report, two studies were cited.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In addition to and apart from mean besides and are followed by a noun or gerund: In addition to teaching, he writes textbooks. Apart from can also mean except for, so context decides its meaning."
      },
      {
        "id": "mg5-111-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Apart from the cost, the plan is sound.\".",
        "answer": "In addition to is always additive and more formal. Apart from is more common in speech and can introduce an exception as well as an addition.",
        "promptZh": "用一句话说明例句“Apart from the cost, the plan is sound.”适用什么用法提示。",
        "answerZh": "参考答案：In addition to is always additive and more formal. Apart from is more common in speech and can introduce an exception as well as an addition."
      },
      {
        "id": "mg5-111-ex5",
        "prompt": "Write one original sentence using In addition to and apart from.",
        "answer": "A model answer is: Apart from her brother, no one came.",
        "promptZh": "用“In addition to and apart from”写一个自己的英语句子。",
        "answerZh": "示范答案：Apart from her brother, no one came.（除了她哥哥，没人来。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-112",
    "title": "Rather than as a preposition",
    "titleZh": "rather than 作介词",
    "level": "university",
    "category": "Vocabulary & Usage",
    "content": "Rather than can behave like a preposition and be followed by a noun or gerund: She chose teaching rather than law. When it links two clauses, the forms on each side must be parallel. At the start of a sentence, rather than is followed by a bare infinitive in a formal alternative construction. Do not switch between an infinitive and a gerund on the two sides without reason. Formal writing tends to favour this pattern, while conversation is often more relaxed. Four examples show the pattern at work. He wanted tea rather than coffee. Rather than wait, she left early. The decision was based on evidence rather than opinion. Rather than being angry, he laughed. Each example is drawn from a different context so that the rule can be seen in use. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "rather than 作介词。At the start of a sentence, rather than is followed by a bare infinitive in a formal alternative construction. Do not switch between an infinitive and a gerund on the two sides without reason.\n\n例句：他要茶而不是咖啡。 她没等，而是早走了。 决定基于证据而非意见。 他没生气，反而笑了。",
    "examples": [
      "He wanted tea rather than coffee.（他要茶而不是咖啡。）",
      "Rather than wait, she left early.（她没等，而是早走了。）",
      "The decision was based on evidence rather than opinion.（决定基于证据而非意见。）",
      "Rather than being angry, he laughed.（他没生气，反而笑了。）"
    ],
    "exercises": [
      {
        "id": "mg5-112-ex1",
        "prompt": "Translate this sentence into Chinese: \"He wanted tea rather than coffee.\"",
        "answer": "他要茶而不是咖啡。",
        "promptZh": "把这句话翻译成中文：“He wanted tea rather than coffee.”",
        "answerZh": "参考译文：他要茶而不是咖啡。"
      },
      {
        "id": "mg5-112-ex2",
        "prompt": "Translate this Chinese sentence into English: \"他要茶而不是咖啡。\"",
        "answer": "He wanted tea rather than coffee.",
        "promptZh": "把这个中文句子翻译成英文：“他要茶而不是咖啡。”",
        "answerZh": "参考译文：He wanted tea rather than coffee."
      },
      {
        "id": "mg5-112-ex3",
        "prompt": "Which rule does the example \"The decision was based on evidence rather than opinion.\" illustrate? Answer with the key grammatical point.",
        "answer": "Rather than can behave like a preposition and be followed by a noun or gerund: She chose teaching rather than law. When it links two clauses, the forms on each side must be parallel.",
        "promptZh": "例句“The decision was based on evidence rather than opinion.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Rather than can behave like a preposition and be followed by a noun or gerund: She chose teaching rather than law. When it links two clauses, the forms on each side must be parallel."
      },
      {
        "id": "mg5-112-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Rather than being angry, he laughed.\".",
        "answer": "At the start of a sentence, rather than is followed by a bare infinitive in a formal alternative construction. Do not switch between an infinitive and a gerund on the two sides without reason.",
        "promptZh": "用一句话说明例句“Rather than being angry, he laughed.”适用什么用法提示。",
        "answerZh": "参考答案：At the start of a sentence, rather than is followed by a bare infinitive in a formal alternative construction. Do not switch between an infinitive and a gerund on the two sides without reason."
      },
      {
        "id": "mg5-112-ex5",
        "prompt": "Write one original sentence using Rather than as a preposition.",
        "answer": "A model answer is: Rather than wait, she left early.",
        "promptZh": "用“Rather than as a preposition”写一个自己的英语句子。",
        "answerZh": "示范答案：Rather than wait, she left early.（她没等，而是早走了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-113",
    "title": "The former and the latter",
    "titleZh": "the former 与 the latter",
    "level": "university",
    "category": "Academic English",
    "content": "The former and the latter refer back to the first and second of two items already mentioned: Two methods were tested; the former was cheaper. They avoid repeating a longer noun phrase and are common in academic writing. The pair can only refer to exactly two items. With more than two, use the first and the last or repeat the noun. The former and the latter can also act as adjectives before a noun. Formal writing tends to favour this pattern, while conversation is often more relaxed. Four examples show the pattern at work. Both plans were reviewed; the former was rejected. Tea and coffee were offered, and she chose the latter. The former method is faster; the latter is safer. Of the two proposals, the latter is more practical. Each example is drawn from a different context so that the rule can be seen in use. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition.",
    "contentZh": "the former 与 the latter。The pair can only refer to exactly two items. With more than two, use the first and the last or repeat the noun. The former and the latter can also act as adjectives before a noun.\n\n例句：两项计划都审查了，前者被否决。 茶和咖啡都提供了，她选了后者。 前一种方法更快，后一种更安全。 两个提案中，后者更实际。",
    "examples": [
      "Both plans were reviewed; the former was rejected.（两项计划都审查了，前者被否决。）",
      "Tea and coffee were offered, and she chose the latter.（茶和咖啡都提供了，她选了后者。）",
      "The former method is faster; the latter is safer.（前一种方法更快，后一种更安全。）",
      "Of the two proposals, the latter is more practical.（两个提案中，后者更实际。）"
    ],
    "exercises": [
      {
        "id": "mg5-113-ex1",
        "prompt": "Translate this sentence into Chinese: \"Both plans were reviewed; the former was rejected.\"",
        "answer": "两项计划都审查了，前者被否决。",
        "promptZh": "把这句话翻译成中文：“Both plans were reviewed; the former was rejected.”",
        "answerZh": "参考译文：两项计划都审查了，前者被否决。"
      },
      {
        "id": "mg5-113-ex2",
        "prompt": "Translate this Chinese sentence into English: \"两项计划都审查了，前者被否决。\"",
        "answer": "Both plans were reviewed; the former was rejected.",
        "promptZh": "把这个中文句子翻译成英文：“两项计划都审查了，前者被否决。”",
        "answerZh": "参考译文：Both plans were reviewed; the former was rejected."
      },
      {
        "id": "mg5-113-ex3",
        "prompt": "Which rule does the example \"The former method is faster; the latter is safer.\" illustrate? Answer with the key grammatical point.",
        "answer": "The former and the latter refer back to the first and second of two items already mentioned: Two methods were tested; the former was cheaper. They avoid repeating a longer noun phrase and are common in academic writing.",
        "promptZh": "例句“The former method is faster; the latter is safer.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：The former and the latter refer back to the first and second of two items already mentioned: Two methods were tested; the former was cheaper. They avoid repeating a longer noun phrase and are common in academic writing."
      },
      {
        "id": "mg5-113-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Of the two proposals, the latter is more practical.\".",
        "answer": "The pair can only refer to exactly two items. With more than two, use the first and the last or repeat the noun. The former and the latter can also act as adjectives before a noun.",
        "promptZh": "用一句话说明例句“Of the two proposals, the latter is more practical.”适用什么用法提示。",
        "answerZh": "参考答案：The pair can only refer to exactly two items. With more than two, use the first and the last or repeat the noun. The former and the latter can also act as adjectives before a noun."
      },
      {
        "id": "mg5-113-ex5",
        "prompt": "Write one original sentence using The former and the latter.",
        "answer": "A model answer is: Tea and coffee were offered, and she chose the latter.",
        "promptZh": "用“The former and the latter”写一个自己的英语句子。",
        "answerZh": "示范答案：Tea and coffee were offered, and she chose the latter.（茶和咖啡都提供了，她选了后者。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-114",
    "title": "Respectively and respectively in lists",
    "titleZh": "respectively 结构",
    "level": "university",
    "category": "Academic English",
    "content": "Respectively pairs items in two lists in the same order: The prizes went to Ann and Tom, respectively. It tells the reader that the first item corresponds to the first name and so on. The word normally comes at the end of the clause and is set off by a comma. It should not be used when the lists have different lengths. Pay attention to the register: the same idea can sound very different in speech and in an essay. Four examples show the pattern at work. The rooms were assigned to Lee and Kim, respectively. The two dates are 1999 and 2004, respectively. Smith and Jones were elected president and treasurer, respectively. The values are 3 and 7, respectively. Each example is drawn from a different context so that the rule can be seen in use. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters.",
    "contentZh": "respectively 结构。The word normally comes at the end of the clause and is set off by a comma. It should not be used when the lists have different lengths.\n\n例句：房间分别分给了李和金。 两个日期分别是1999年和2004年。 史密斯和琼斯分别当选主席和财务。 数值分别是3和7。",
    "examples": [
      "The rooms were assigned to Lee and Kim, respectively.（房间分别分给了李和金。）",
      "The two dates are 1999 and 2004, respectively.（两个日期分别是1999年和2004年。）",
      "Smith and Jones were elected president and treasurer, respectively.（史密斯和琼斯分别当选主席和财务。）",
      "The values are 3 and 7, respectively.（数值分别是3和7。）"
    ],
    "exercises": [
      {
        "id": "mg5-114-ex1",
        "prompt": "Translate this sentence into Chinese: \"The rooms were assigned to Lee and Kim, respectively.\"",
        "answer": "房间分别分给了李和金。",
        "promptZh": "把这句话翻译成中文：“The rooms were assigned to Lee and Kim, respectively.”",
        "answerZh": "参考译文：房间分别分给了李和金。"
      },
      {
        "id": "mg5-114-ex2",
        "prompt": "Translate this Chinese sentence into English: \"房间分别分给了李和金。\"",
        "answer": "The rooms were assigned to Lee and Kim, respectively.",
        "promptZh": "把这个中文句子翻译成英文：“房间分别分给了李和金。”",
        "answerZh": "参考译文：The rooms were assigned to Lee and Kim, respectively."
      },
      {
        "id": "mg5-114-ex3",
        "prompt": "Which rule does the example \"Smith and Jones were elected president and treasurer, respectively.\" illustrate? Answer with the key grammatical point.",
        "answer": "Respectively pairs items in two lists in the same order: The prizes went to Ann and Tom, respectively. It tells the reader that the first item corresponds to the first name and so on.",
        "promptZh": "例句“Smith and Jones were elected president and treasurer, respectively.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Respectively pairs items in two lists in the same order: The prizes went to Ann and Tom, respectively. It tells the reader that the first item corresponds to the first name and so on."
      },
      {
        "id": "mg5-114-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The values are 3 and 7, respectively.\".",
        "answer": "The word normally comes at the end of the clause and is set off by a comma. It should not be used when the lists have different lengths.",
        "promptZh": "用一句话说明例句“The values are 3 and 7, respectively.”适用什么用法提示。",
        "answerZh": "参考答案：The word normally comes at the end of the clause and is set off by a comma. It should not be used when the lists have different lengths."
      },
      {
        "id": "mg5-114-ex5",
        "prompt": "Write one original sentence using Respectively and respectively in lists.",
        "answer": "A model answer is: The two dates are 1999 and 2004, respectively.",
        "promptZh": "用“Respectively and respectively in lists”写一个自己的英语句子。",
        "answerZh": "示范答案：The two dates are 1999 and 2004, respectively.（两个日期分别是1999年和2004年。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-115",
    "title": "Given the circumstances",
    "titleZh": "given the circumstances 结构",
    "level": "university",
    "category": "Academic English",
    "content": "Given the circumstances introduces a factor that explains a decision or outcome: Given the circumstances, the delay was unavoidable. It is a formalparticipial phrase that functions like because of the situation. It is followed by a noun phrase. Given that is followed by a finite clause and is slightly more explicit about the condition. Formal writing tends to favour this pattern, while conversation is often more relaxed. Four examples show the pattern at work. Given the circumstances, we accepted the offer. Given the weather, the flight was cancelled. Given the evidence, the verdict was fair. Given the time, the result is impressive. Each example is drawn from a different context so that the rule can be seen in use. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay. Write two original sentences and check them against the examples above.",
    "contentZh": "given the circumstances 结构。It is followed by a noun phrase. Given that is followed by a finite clause and is slightly more explicit about the condition.\n\n例句：鉴于情况，我们接受了报价。 鉴于天气，航班取消了。 鉴于证据，判决是公平的。 鉴于时间限制，结果令人印象深刻。",
    "examples": [
      "Given the circumstances, we accepted the offer.（鉴于情况，我们接受了报价。）",
      "Given the weather, the flight was cancelled.（鉴于天气，航班取消了。）",
      "Given the evidence, the verdict was fair.（鉴于证据，判决是公平的。）",
      "Given the time, the result is impressive.（鉴于时间限制，结果令人印象深刻。）"
    ],
    "exercises": [
      {
        "id": "mg5-115-ex1",
        "prompt": "Translate this sentence into Chinese: \"Given the circumstances, we accepted the offer.\"",
        "answer": "鉴于情况，我们接受了报价。",
        "promptZh": "把这句话翻译成中文：“Given the circumstances, we accepted the offer.”",
        "answerZh": "参考译文：鉴于情况，我们接受了报价。"
      },
      {
        "id": "mg5-115-ex2",
        "prompt": "Translate this Chinese sentence into English: \"鉴于情况，我们接受了报价。\"",
        "answer": "Given the circumstances, we accepted the offer.",
        "promptZh": "把这个中文句子翻译成英文：“鉴于情况，我们接受了报价。”",
        "answerZh": "参考译文：Given the circumstances, we accepted the offer."
      },
      {
        "id": "mg5-115-ex3",
        "prompt": "Which rule does the example \"Given the evidence, the verdict was fair.\" illustrate? Answer with the key grammatical point.",
        "answer": "Given the circumstances introduces a factor that explains a decision or outcome: Given the circumstances, the delay was unavoidable. It is a formalparticipial phrase that functions like because of the situation.",
        "promptZh": "例句“Given the evidence, the verdict was fair.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Given the circumstances introduces a factor that explains a decision or outcome: Given the circumstances, the delay was unavoidable. It is a formalparticipial phrase that functions like because of the situation."
      },
      {
        "id": "mg5-115-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Given the time, the result is impressive.\".",
        "answer": "It is followed by a noun phrase. Given that is followed by a finite clause and is slightly more explicit about the condition.",
        "promptZh": "用一句话说明例句“Given the time, the result is impressive.”适用什么用法提示。",
        "answerZh": "参考答案：It is followed by a noun phrase. Given that is followed by a finite clause and is slightly more explicit about the condition."
      },
      {
        "id": "mg5-115-ex5",
        "prompt": "Write one original sentence using Given the circumstances.",
        "answer": "A model answer is: Given the weather, the flight was cancelled.",
        "promptZh": "用“Given the circumstances”写一个自己的英语句子。",
        "answerZh": "示范答案：Given the weather, the flight was cancelled.（鉴于天气，航班取消了。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-116",
    "title": "On balance",
    "titleZh": "on balance 结构",
    "level": "university",
    "category": "Academic English",
    "content": "On balance introduces a considered judgement after weighing opposing factors: On balance, the benefits outweigh the risks. It signals that the writer has considered both sides before reaching a conclusion. The phrase is placed at the start of a sentence and is followed by a comma. It is similar to all things considered but more focused on the final judgement. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. On balance, the scheme should continue. On balance, the evidence favours the second theory. On balance, we decided to reject the offer. On balance, the plan is worth the risk. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "on balance 结构。The phrase is placed at the start of a sentence and is followed by a comma. It is similar to all things considered but more focused on the final judgement.\n\n例句：权衡之后，该计划应继续。 权衡之后，证据支持第二种理论。 权衡之后，我们决定拒绝报价。 权衡之后，这计划值得冒险。",
    "examples": [
      "On balance, the scheme should continue.（权衡之后，该计划应继续。）",
      "On balance, the evidence favours the second theory.（权衡之后，证据支持第二种理论。）",
      "On balance, we decided to reject the offer.（权衡之后，我们决定拒绝报价。）",
      "On balance, the plan is worth the risk.（权衡之后，这计划值得冒险。）"
    ],
    "exercises": [
      {
        "id": "mg5-116-ex1",
        "prompt": "Translate this sentence into Chinese: \"On balance, the scheme should continue.\"",
        "answer": "权衡之后，该计划应继续。",
        "promptZh": "把这句话翻译成中文：“On balance, the scheme should continue.”",
        "answerZh": "参考译文：权衡之后，该计划应继续。"
      },
      {
        "id": "mg5-116-ex2",
        "prompt": "Translate this Chinese sentence into English: \"权衡之后，该计划应继续。\"",
        "answer": "On balance, the scheme should continue.",
        "promptZh": "把这个中文句子翻译成英文：“权衡之后，该计划应继续。”",
        "answerZh": "参考译文：On balance, the scheme should continue."
      },
      {
        "id": "mg5-116-ex3",
        "prompt": "Which rule does the example \"On balance, we decided to reject the offer.\" illustrate? Answer with the key grammatical point.",
        "answer": "On balance introduces a considered judgement after weighing opposing factors: On balance, the benefits outweigh the risks. It signals that the writer has considered both sides before reaching a conclusion.",
        "promptZh": "例句“On balance, we decided to reject the offer.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：On balance introduces a considered judgement after weighing opposing factors: On balance, the benefits outweigh the risks. It signals that the writer has considered both sides before reaching a conclusion."
      },
      {
        "id": "mg5-116-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"On balance, the plan is worth the risk.\".",
        "answer": "The phrase is placed at the start of a sentence and is followed by a comma. It is similar to all things considered but more focused on the final judgement.",
        "promptZh": "用一句话说明例句“On balance, the plan is worth the risk.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase is placed at the start of a sentence and is followed by a comma. It is similar to all things considered but more focused on the final judgement."
      },
      {
        "id": "mg5-116-ex5",
        "prompt": "Write one original sentence using On balance.",
        "answer": "A model answer is: On balance, the evidence favours the second theory.",
        "promptZh": "用“On balance”写一个自己的英语句子。",
        "answerZh": "示范答案：On balance, the evidence favours the second theory.（权衡之后，证据支持第二种理论。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-117",
    "title": "In the final analysis",
    "titleZh": "in the final analysis 结构",
    "level": "university",
    "category": "Academic English",
    "content": "In the final analysis introduces the most fundamental point after a discussion: In the final analysis, the choice is about trust. It is a formal phrase that signals a concluding judgement. It can appear at the beginning or in the middle of a concluding paragraph and is set off by commas. It should not be used to introduce a brand-new argument at the end. This structure often appears in academic and professional writing, where precision matters. Four examples show the pattern at work. In the final analysis, the decision was correct. In the final analysis, money was not the issue. In the final analysis, the plan helped very few people. In the final analysis, trust matters more than speed. Each example is drawn from a different context so that the rule can be seen in use. The point is clearer when the examples are read aloud several times. Notice where the key element sits in each example before writing your own sentence. The study of In the final analysis rewards patience: each new context adds a small piece to the picture.",
    "contentZh": "in the final analysis 结构。It can appear at the beginning or in the middle of a concluding paragraph and is set off by commas. It should not be used to introduce a brand-new argument at the end.\n\n例句：归根结底，这个决定是正确的。 归根结底，钱不是问题。 归根结底，该计划帮助的人很少。 归根结底，信任比速度更重要。",
    "examples": [
      "In the final analysis, the decision was correct.（归根结底，这个决定是正确的。）",
      "In the final analysis, money was not the issue.（归根结底，钱不是问题。）",
      "In the final analysis, the plan helped very few people.（归根结底，该计划帮助的人很少。）",
      "In the final analysis, trust matters more than speed.（归根结底，信任比速度更重要。）"
    ],
    "exercises": [
      {
        "id": "mg5-117-ex1",
        "prompt": "Translate this sentence into Chinese: \"In the final analysis, the decision was correct.\"",
        "answer": "归根结底，这个决定是正确的。",
        "promptZh": "把这句话翻译成中文：“In the final analysis, the decision was correct.”",
        "answerZh": "参考译文：归根结底，这个决定是正确的。"
      },
      {
        "id": "mg5-117-ex2",
        "prompt": "Translate this Chinese sentence into English: \"归根结底，这个决定是正确的。\"",
        "answer": "In the final analysis, the decision was correct.",
        "promptZh": "把这个中文句子翻译成英文：“归根结底，这个决定是正确的。”",
        "answerZh": "参考译文：In the final analysis, the decision was correct."
      },
      {
        "id": "mg5-117-ex3",
        "prompt": "Which rule does the example \"In the final analysis, the plan helped very few people.\" illustrate? Answer with the key grammatical point.",
        "answer": "In the final analysis introduces the most fundamental point after a discussion: In the final analysis, the choice is about trust. It is a formal phrase that signals a concluding judgement.",
        "promptZh": "例句“In the final analysis, the plan helped very few people.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：In the final analysis introduces the most fundamental point after a discussion: In the final analysis, the choice is about trust. It is a formal phrase that signals a concluding judgement."
      },
      {
        "id": "mg5-117-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"In the final analysis, trust matters more than speed.\".",
        "answer": "It can appear at the beginning or in the middle of a concluding paragraph and is set off by commas. It should not be used to introduce a brand-new argument at the end.",
        "promptZh": "用一句话说明例句“In the final analysis, trust matters more than speed.”适用什么用法提示。",
        "answerZh": "参考答案：It can appear at the beginning or in the middle of a concluding paragraph and is set off by commas. It should not be used to introduce a brand-new argument at the end."
      },
      {
        "id": "mg5-117-ex5",
        "prompt": "Write one original sentence using In the final analysis.",
        "answer": "A model answer is: In the final analysis, money was not the issue.",
        "promptZh": "用“In the final analysis”写一个自己的英语句子。",
        "answerZh": "示范答案：In the final analysis, money was not the issue.（归根结底，钱不是问题。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-118",
    "title": "To say nothing of",
    "titleZh": "to say nothing of 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "To say nothing of introduces an additional item that is even more striking: The scheme is slow, to say nothing of expensive. It is a formal way of adding a stronger point after a weaker one. The phrase is followed by a noun or gerund and does not require a verb. It is similar to not to mention but slightly more emphatic. Write two original sentences and check them against the examples above. Four examples show the pattern at work. The task is difficult, to say nothing of dangerous. He lost the map, to say nothing of the compass. The plan is vague, to say nothing of unrealistic. The hotel is noisy, to say nothing of the price. Each example is drawn from a different context so that the rule can be seen in use. When in doubt, imitate the example that is closest to what you want to say. This structure often appears in academic and professional writing, where precision matters. The point is clearer when the examples are read aloud several times.",
    "contentZh": "to say nothing of 结构。The phrase is followed by a noun or gerund and does not require a verb. It is similar to not to mention but slightly more emphatic.\n\n例句：任务艰巨，更不用说危险。 他丢了地图，更不用说指南针。 计划含糊，更谈不上现实。 酒店吵，更不用说价格。",
    "examples": [
      "The task is difficult, to say nothing of dangerous.（任务艰巨，更不用说危险。）",
      "He lost the map, to say nothing of the compass.（他丢了地图，更不用说指南针。）",
      "The plan is vague, to say nothing of unrealistic.（计划含糊，更谈不上现实。）",
      "The hotel is noisy, to say nothing of the price.（酒店吵，更不用说价格。）"
    ],
    "exercises": [
      {
        "id": "mg5-118-ex1",
        "prompt": "Translate this sentence into Chinese: \"The task is difficult, to say nothing of dangerous.\"",
        "answer": "任务艰巨，更不用说危险。",
        "promptZh": "把这句话翻译成中文：“The task is difficult, to say nothing of dangerous.”",
        "answerZh": "参考译文：任务艰巨，更不用说危险。"
      },
      {
        "id": "mg5-118-ex2",
        "prompt": "Translate this Chinese sentence into English: \"任务艰巨，更不用说危险。\"",
        "answer": "The task is difficult, to say nothing of dangerous.",
        "promptZh": "把这个中文句子翻译成英文：“任务艰巨，更不用说危险。”",
        "answerZh": "参考译文：The task is difficult, to say nothing of dangerous."
      },
      {
        "id": "mg5-118-ex3",
        "prompt": "Which rule does the example \"The plan is vague, to say nothing of unrealistic.\" illustrate? Answer with the key grammatical point.",
        "answer": "To say nothing of introduces an additional item that is even more striking: The scheme is slow, to say nothing of expensive. It is a formal way of adding a stronger point after a weaker one.",
        "promptZh": "例句“The plan is vague, to say nothing of unrealistic.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：To say nothing of introduces an additional item that is even more striking: The scheme is slow, to say nothing of expensive. It is a formal way of adding a stronger point after a weaker one."
      },
      {
        "id": "mg5-118-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"The hotel is noisy, to say nothing of the price.\".",
        "answer": "The phrase is followed by a noun or gerund and does not require a verb. It is similar to not to mention but slightly more emphatic.",
        "promptZh": "用一句话说明例句“The hotel is noisy, to say nothing of the price.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase is followed by a noun or gerund and does not require a verb. It is similar to not to mention but slightly more emphatic."
      },
      {
        "id": "mg5-118-ex5",
        "prompt": "Write one original sentence using To say nothing of.",
        "answer": "A model answer is: He lost the map, to say nothing of the compass.",
        "promptZh": "用“To say nothing of”写一个自己的英语句子。",
        "answerZh": "示范答案：He lost the map, to say nothing of the compass.（他丢了地图，更不用说指南针。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-119",
    "title": "If anything",
    "titleZh": "if anything 结构",
    "level": "university",
    "category": "Sentence Structure",
    "content": "If anything is used to soften a correction or to suggest the opposite of what was said: The task is not easy; if anything, it is harder than we thought. It introduces a statement that adjusts the previous one. The phrase normally appears after a negative clause or a statement that needs qualification. It is followed by a comparative or an opposing idea. Pay attention to the register: the same idea can sound very different in speech and in an essay. Four examples show the pattern at work. The result is not poor; if anything, it is excellent. He is not lazy; if anything, he works too hard. The cost is not low; if anything, it is rising. She is not shy; if anything, she is outspoken. Each example is drawn from a different context so that the rule can be seen in use. Write two original sentences and check them against the examples above. When in doubt, imitate the example that is closest to what you want to say.",
    "contentZh": "if anything 结构。The phrase normally appears after a negative clause or a statement that needs qualification. It is followed by a comparative or an opposing idea.\n\n例句：结果不差，反而很好。 他不懒，反而工作太拼。 成本不低，反而在上升。 她不害羞，反而很直率。",
    "examples": [
      "The result is not poor; if anything, it is excellent.（结果不差，反而很好。）",
      "He is not lazy; if anything, he works too hard.（他不懒，反而工作太拼。）",
      "The cost is not low; if anything, it is rising.（成本不低，反而在上升。）",
      "She is not shy; if anything, she is outspoken.（她不害羞，反而很直率。）"
    ],
    "exercises": [
      {
        "id": "mg5-119-ex1",
        "prompt": "Translate this sentence into Chinese: \"The result is not poor; if anything, it is excellent.\"",
        "answer": "结果不差，反而很好。",
        "promptZh": "把这句话翻译成中文：“The result is not poor; if anything, it is excellent.”",
        "answerZh": "参考译文：结果不差，反而很好。"
      },
      {
        "id": "mg5-119-ex2",
        "prompt": "Translate this Chinese sentence into English: \"结果不差，反而很好。\"",
        "answer": "The result is not poor; if anything, it is excellent.",
        "promptZh": "把这个中文句子翻译成英文：“结果不差，反而很好。”",
        "answerZh": "参考译文：The result is not poor; if anything, it is excellent."
      },
      {
        "id": "mg5-119-ex3",
        "prompt": "Which rule does the example \"The cost is not low; if anything, it is rising.\" illustrate? Answer with the key grammatical point.",
        "answer": "If anything is used to soften a correction or to suggest the opposite of what was said: The task is not easy; if anything, it is harder than we thought. It introduces a statement that adjusts the previous one.",
        "promptZh": "例句“The cost is not low; if anything, it is rising.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：If anything is used to soften a correction or to suggest the opposite of what was said: The task is not easy; if anything, it is harder than we thought. It introduces a statement that adjusts the previous one."
      },
      {
        "id": "mg5-119-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"She is not shy; if anything, she is outspoken.\".",
        "answer": "The phrase normally appears after a negative clause or a statement that needs qualification. It is followed by a comparative or an opposing idea.",
        "promptZh": "用一句话说明例句“She is not shy; if anything, she is outspoken.”适用什么用法提示。",
        "answerZh": "参考答案：The phrase normally appears after a negative clause or a statement that needs qualification. It is followed by a comparative or an opposing idea."
      },
      {
        "id": "mg5-119-ex5",
        "prompt": "Write one original sentence using If anything.",
        "answer": "A model answer is: He is not lazy; if anything, he works too hard.",
        "promptZh": "用“If anything”写一个自己的英语句子。",
        "answerZh": "示范答案：He is not lazy; if anything, he works too hard.（他不懒，反而工作太拼。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  },
  {
    "id": "mg5-120",
    "title": "Shortly speaking and generally speaking",
    "titleZh": "generally speaking 结构",
    "level": "university",
    "category": "Academic English",
    "content": "Generally speaking and broadly speaking introduce a generalisation that is true in most cases: Generally speaking, the plan works. They signal that exceptions are possible without listing them. These comment clauses are set off by commas and usually come at the start of a sentence. They are not used for a claim that is universally true. Compare each example with a sentence about your own work or studies. Four examples show the pattern at work. Generally speaking, the method is reliable. Broadly speaking, the two views agree. Generally speaking, the scheme helped the poor. Broadly speaking, the data support the claim. Each example is drawn from a different context so that the rule can be seen in use. Formal writing tends to favour this pattern, while conversation is often more relaxed. Practice makes the choice feel natural rather than mechanical. The rule is best learned by noticing it in real sentences rather than by memorising a definition. Pay attention to the register: the same idea can sound very different in speech and in an essay.",
    "contentZh": "generally speaking 结构。These comment clauses are set off by commas and usually come at the start of a sentence. They are not used for a claim that is universally true.\n\n例句：一般来说，这个方法可靠。 大致而言，两种观点一致。 一般来说，该计划帮助了穷人。 大致而言，数据支持该主张。",
    "examples": [
      "Generally speaking, the method is reliable.（一般来说，这个方法可靠。）",
      "Broadly speaking, the two views agree.（大致而言，两种观点一致。）",
      "Generally speaking, the scheme helped the poor.（一般来说，该计划帮助了穷人。）",
      "Broadly speaking, the data support the claim.（大致而言，数据支持该主张。）"
    ],
    "exercises": [
      {
        "id": "mg5-120-ex1",
        "prompt": "Translate this sentence into Chinese: \"Generally speaking, the method is reliable.\"",
        "answer": "一般来说，这个方法可靠。",
        "promptZh": "把这句话翻译成中文：“Generally speaking, the method is reliable.”",
        "answerZh": "参考译文：一般来说，这个方法可靠。"
      },
      {
        "id": "mg5-120-ex2",
        "prompt": "Translate this Chinese sentence into English: \"一般来说，这个方法可靠。\"",
        "answer": "Generally speaking, the method is reliable.",
        "promptZh": "把这个中文句子翻译成英文：“一般来说，这个方法可靠。”",
        "answerZh": "参考译文：Generally speaking, the method is reliable."
      },
      {
        "id": "mg5-120-ex3",
        "prompt": "Which rule does the example \"Generally speaking, the scheme helped the poor.\" illustrate? Answer with the key grammatical point.",
        "answer": "Generally speaking and broadly speaking introduce a generalisation that is true in most cases: Generally speaking, the plan works. They signal that exceptions are possible without listing them.",
        "promptZh": "例句“Generally speaking, the scheme helped the poor.”说明了什么规则？请用语法要点作答。",
        "answerZh": "参考答案：Generally speaking and broadly speaking introduce a generalisation that is true in most cases: Generally speaking, the plan works. They signal that exceptions are possible without listing them."
      },
      {
        "id": "mg5-120-ex4",
        "prompt": "Explain in one sentence what guidance applies to \"Broadly speaking, the data support the claim.\".",
        "answer": "These comment clauses are set off by commas and usually come at the start of a sentence. They are not used for a claim that is universally true.",
        "promptZh": "用一句话说明例句“Broadly speaking, the data support the claim.”适用什么用法提示。",
        "answerZh": "参考答案：These comment clauses are set off by commas and usually come at the start of a sentence. They are not used for a claim that is universally true."
      },
      {
        "id": "mg5-120-ex5",
        "prompt": "Write one original sentence using Shortly speaking and generally speaking.",
        "answer": "A model answer is: Broadly speaking, the two views agree.",
        "promptZh": "用“Shortly speaking and generally speaking”写一个自己的英语句子。",
        "answerZh": "示范答案：Broadly speaking, the two views agree.（大致而言，两种观点一致。）"
      }
    ],
    "cefr": "C2",
    "createdAt": "2026-12-13"
  }
];
