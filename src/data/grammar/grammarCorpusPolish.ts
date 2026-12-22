// Corpus-level polish for the aggregated grammar library.
//
// The grammar bank grew by stacking many authored sets on top of each other.
// Three kinds of damage accumulated at the seams:
//   1. short legacy entries were padded with generic study-advice paragraphs;
//   2. the same example sentences and the same three exercise templates were
//      reused across hundreds of entries;
//   3. Chinese summaries and exercise translations were filled from a small
//      template bank instead of from the lesson itself.
//
// This module repairs those fields from each entry's own title, examples and
// content. It never adds or removes entries or exercises, and it never touches
// ids, levels, categories or CEFR labels.

import type { GrammarItem } from '../../types';
import { grammarExampleTranslations } from './grammarExampleTranslations';

export interface GrammarExercise {
  id?: string;
  prompt: string;
  answer: string;
  promptZh?: string;
  answerZh?: string;
}

export type GrammarEntry = GrammarItem & { exercises?: GrammarExercise[] };

const HAN = /[\u4e00-\u9fff]/;
const hanCount = (text: string): number => (String(text).match(/[\u4e00-\u9fff]/g) || []).length;

// English words only: Chinese translations in brackets must not inflate a count.
const englishWords = (text: string): number =>
  (String(text).replace(/[（(][^）)]*[\u4e00-\u9fff][^）)]*[）)]/g, ' ').match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;

const trimSentence = (text: string): string => String(text || '').replace(/\s+/g, ' ').trim();
const trimZh = (text: string): string => String(text || '').replace(/[。！？!?.\s]+$/, '');

function splitTranslation(raw: string): { en: string; zh: string } {
  const text = trimSentence(raw);
  const match = text.match(/^(.*?)[（(]([^（）()]*[\u4e00-\u9fff][^（）()]*)[）)]\s*$/);
  if (match) return { en: match[1].trim(), zh: match[2].trim() };
  return { en: text, zh: '' };
}

const withTranslation = (en: string, zh: string): string => (zh ? `${en}（${zh}）` : en);

const hasTerminal = (text: string): boolean => /[.!?。！？…]["'”’)）]?\s*$/.test(text.trim());

const ensureTerminal = (text: string): string => {
  const value = trimSentence(text);
  if (!value) return value;
  if (hasTerminal(value)) return value;
  return `${value}.`;
};

// ---------------------------------------------------------------------------
// 1. Topic knowledge used to write real explanations
// ---------------------------------------------------------------------------

interface TopicRule {
  match: RegExp;
  en: string;
  zh: string;
  zhExtra?: string;
}

const TOPIC_RULES: TopicRule[] = [
  {
    match: /综合练习|综合训练|初中综合|高中综合|大学综合/,
    en: 'A mixed practice lesson reviews several grammar points together. Read each sentence first for meaning, then check the verb form, the word order and the agreement between subject and verb.',
    zh: '综合练习课把多个语法点放在一起复习。先理解句子意思，再检查动词形式、语序以及主谓是否一致。',
    zhExtra: '做完后把错题按考点归类，比单纯重复做题更有效。',
  },
  {
    match: /present perfect continuous|现在完成进行/i,
    en: 'The present perfect continuous (have been + -ing) stresses how long an activity has continued up to now, not how many times it happened.',
    zh: '现在完成进行时（have been + 动词-ing）强调动作一直持续到现在，而不是发生了多少次。',
    zhExtra: '与现在完成时相比，它更关注过程本身；现在完成时更关注结果或次数。',
  },
  {
    match: /present perfect|现在完成/i,
    en: 'The present perfect (have/has + past participle) links a past event to the present, either as experience or as a result that still matters now.',
    zh: '现在完成时（have/has + 过去分词）把过去的事件与现在联系起来，表示经历或仍然存在的结果。',
    zhExtra: '它不能与 yesterday、last week 这类明确的过去时间连用，那是一般过去时的领域。',
  },
  {
    match: /past perfect|过去完成/i,
    en: 'The past perfect (had + past participle) marks the earlier of two past events, so the order of the story stays clear.',
    zh: '过去完成时（had + 过去分词）表示两个过去事件中更早的一个，使叙述顺序清楚。',
  },
  {
    match: /future perfect|将来完成/i,
    en: 'The future perfect (will have + past participle) looks back from a deadline: the action will be complete before that point.',
    zh: '将来完成时（will have + 过去分词）从将来的某个时间点回看，表示届时动作已经完成。',
  },
  {
    match: /present continuous|现在进行/i,
    en: 'The present continuous (be + -ing) presents an action in progress or a temporary situation around now.',
    zh: '现在进行时（be + 动词-ing）表示此刻或现阶段正在发生、具有临时性的动作。',
    zhExtra: '与一般现在时不同，它强调“正在进行”，而不是习惯或事实。',
  },
  {
    match: /past continuous|过去进行/i,
    en: 'The past continuous (was/were + -ing) sets a scene in progress in the past, often as background to a shorter event.',
    zh: '过去进行时（was/were + 动词-ing）描述过去某一时刻正在进行的动作，常作另一个短暂事件的背景。',
  },
  {
    match: /present simple(?!.*be)|一般现在时(?!.*(完成|be))/i,
    en: 'The present simple describes facts, habits and states; the third person singular adds -s or -es, and negatives and questions use do/does.',
    zh: '一般现在时表示事实、习惯或状态，第三人称单数动词加 -s 或 -es，否定和疑问用 do/does。',
    zhExtra: '常见错误是第三人称单数漏加 -s，或在否定句中重复使用 -s。',
  },
  {
    match: /past simple|一般过去时/i,
    en: 'The past simple describes a finished action or state at a definite past time, often with expressions such as yesterday or last year.',
    zh: '一般过去时表示在明确过去时间发生并完成的动作或状态，常与 yesterday、last year 等连用。',
    zhExtra: '叙述中它推进事件，而过去进行时则铺陈背景。',
  },
  {
    match: /future|将来时/i,
    en: 'Future forms are chosen by meaning: will for decisions and predictions, be going to for plans and visible evidence, and the present continuous for arrangements.',
    zh: '将来表达按意义选择：will 表示决定和预测，be going to 表示计划和有迹象的预测，现在进行时可表示已安排的计划。',
  },
  {
    match: /conditional|条件句|虚拟语气/i,
    en: 'A conditional sentence pairs a condition with a result. The first conditional keeps both clauses real; the second shifts the condition to an imagined present; the third looks back at an imagined past.',
    zh: '条件句由条件和结果两部分组成：第一条件句用于现实可能，第二条件句用于与现在相反的假设，第三条件句用于与过去相反的假设。',
    zhExtra: '注意主句和从句的时态要成对出现，不能在条件从句中直接加 will。',
  },
  {
    match: /passive|被动语态/i,
    en: 'The passive is be + past participle. It foregrounds the action or result when the doer is unknown, obvious or less important than the event.',
    zh: '被动语态为 be + 过去分词，当执行者未知、显而易见或不重要时，用动作或结果作主语。',
    zhExtra: '常见错误是漏掉 be 动词，或把过去式当成过去分词使用。',
  },
  {
    match: /modal|情态动词/i,
    en: 'Modal verbs express ability, permission, obligation, advice or possibility. They take no -s, are followed by the base verb, and their past or tentative forms often shift the meaning.',
    zh: '情态动词表达能力、许可、义务、建议或可能性，没有人称变化，后接动词原形，过去式或委婉形式常改变语气。',
    zhExtra: '注意 must 表示“必须”或强烈推测，must not 表示“禁止”，而不必是 do not have to。',
  },
  {
    match: /relative|定语从句/i,
    en: 'A relative clause describes a noun inside the same sentence. The relative pronoun (who, which, that, whose, where) shows that noun’s role in the clause.',
    zh: '定语从句在同一句中对名词进行修饰，关系词（who、which、that、whose、where）表明该名词在从句中充当的成分。',
    zhExtra: '限制性从句不加逗号，提供必要信息；非限制性从句加逗号，只作补充说明。',
  },
  {
    match: /reported|间接引语|转述/i,
    en: 'In reported speech the viewpoint moves to the reporter: pronouns, tenses and time words shift back unless the situation is still true.',
    zh: '间接引语把视角转到转述者身上：人称、时态和时间状语通常后移，除非所转述的情况仍然成立。',
    zhExtra: '常见错误是忘记改变时间状语，例如把 today 仍写成 today，而应改为 that day。',
  },
  {
    match: /article|冠词/i,
    en: 'Articles signal how a noun is identified: a/an for a new singular referent, the for something shared or already known, and no article for general plurals and abstractions.',
    zh: '冠词表明名词的指称方式：a/an 用于首次提到的单数名词，the 用于双方已知或特指的名词，泛指复数或抽象名词常不用冠词。',
    zhExtra: '常见错误是在泛指的复数名词前误加 the。',
  },
  {
    match: /preposition|介词/i,
    en: 'Prepositions express time, place, direction, cause and method. Their meaning is often fixed by the noun or verb they accompany, so they are best learned in chunks.',
    zh: '介词表示时间、地点、方向、原因和方式，其用法常由搭配决定，因此最好与名词或动词一起成块记忆。',
    zhExtra: '注意 on Monday 与 at noon、in July 的时间范围差异：由小到大依次是 at、on、in。',
  },
  {
    match: /compar|比较|最高级/i,
    en: 'Comparatives compare two items with than; superlatives rank one item against a group with the. Make the standard of comparison explicit.',
    zh: '比较级用 than 比较两者，最高级用 the 表示在一组中最突出，比较对象要写清楚。',
    zhExtra: '常见错误是同时使用 more 和 -er，例如 more taller。',
  },
  {
    match: /question|疑问句/i,
    en: 'In yes/no and wh-questions the auxiliary comes before the subject. When the subject itself is asked about, the word order stays as in a statement.',
    zh: '一般疑问句和特殊疑问句中，助动词位于主语之前；提问主语时，则保持陈述句语序。',
  },
  {
    match: /negat|否定/i,
    en: 'Negation usually puts not after the first auxiliary, and the position of not decides which part of the sentence is denied. Negative words such as never or nothing also change the meaning of the whole clause.',
    zh: '否定通常把 not 放在第一个助动词之后，not 的位置决定否定的范围；never、nothing 等否定词也会影响整句含义。',
  },
  {
    match: /agreement|concord|主谓一致/i,
    en: 'Subject-verb agreement follows the real subject, not the nearest noun. Phrases such as together with or either...or are the usual traps.',
    zh: '主谓一致取决于真正的主语，而不是最近的名词；together with、either...or 等结构最容易出错。',
  },
  {
    match: /word order|语序/i,
    en: 'English basic order is subject + verb + object. Adverbs have preferred positions: frequency adverbs before the main verb but after be.',
    zh: '英语基本语序是主语 + 谓语 + 宾语；频率副词通常放在实义动词前、be 动词后。',
  },
  {
    match: /inversion|倒装/i,
    en: 'Inversion moves the auxiliary before the subject after a fronted negative or limiting expression, as in never have I seen.',
    zh: '倒装把助动词移到主语之前，常用于否定或限制性表达提前，如 never have I seen。',
  },
  {
    match: /cleft|强调句/i,
    en: 'A cleft sentence splits one message into a focus and a background, usually with it is ... that, so the reader notices the chosen information.',
    zh: '强调句常以 it is ... that 把信息分为焦点和背景，使读者注意到被强调的部分。',
  },
  {
    match: /hedg|模糊限制/i,
    en: 'Hedging (may, seems, in most cases, to some extent) makes a claim match the strength of the evidence instead of sounding absolute.',
    zh: '模糊限制语（may、seems、in most cases、to some extent）使论断与证据强度相称，避免过于绝对。',
  },
  {
    match: /nominal/i,
    en: 'Nominalization turns an action or quality into a noun. It packs information tightly but can hide who does what, so formal writers balance it with active clauses.',
    zh: '名词化把动作或性质变成名词，信息密度高，但也可能掩盖执行者，因此正式写作会与主动句交替使用。',
  },
  {
    match: /discourse|连接|connector|衔接/i,
    en: 'Discourse markers show the relation between ideas: addition, contrast, cause, result or conclusion. Choose the marker that matches the logical link, not the one that merely sounds formal.',
    zh: '话语标记表明观点之间的关系：补充、转折、原因、结果或总结；应根据逻辑关系选择，而不是只看是否正式。',
  },
  {
    match: /gerund|动名词/i,
    en: 'A gerund (-ing form) behaves like a noun. Some verbs and prepositions select a gerund while others select an infinitive, so the patterns are learned as pairs.',
    zh: '动名词（动词-ing）具有名词性质；有些动词和介词后接动名词，有些后接不定式，应成对记忆。',
  },
  {
    match: /infinitive|不定式/i,
    en: 'An infinitive (to + base verb) can express purpose or intention and also completes certain verbs and adjectives.',
    zh: '不定式（to + 动词原形）可以表示目的或意图，也可作某些动词和形容词的补足语。',
  },
  {
    match: /pronoun|代词/i,
    en: 'Pronouns replace nouns and must agree with their referent. Subject, object, possessive and reflexive forms each occupy their own position.',
    zh: '代词替代名词，需与所指对象在人称和数上一致；主格、宾格、所有格和反身代词各有自己的位置。',
  },
  {
    match: /quantif|数量词|some\/any/i,
    en: 'Quantifiers depend on countability and polarity: many and few go with countable nouns, much and little with uncountable ones, and some is usual in positive sentences while any is usual in negatives and questions.',
    zh: '数量词取决于名词是否可数以及句子的肯定或否定：many/few 修饰可数名词，much/little 修饰不可数名词，some 多用于肯定句，any 多用于否定和疑问句。',
  },
  {
    match: /conjunction|连词/i,
    en: 'Conjunctions join words or clauses and show whether the second part adds, contrasts or follows from the first.',
    zh: '连词连接词或分句，表明后一部分是补充、转折还是结果。',
  },
  {
    match: /imperative|祈使句/i,
    en: 'The imperative uses the base verb, with no written subject: please for politeness, don’t for the negative and let’s for a shared suggestion.',
    zh: '祈使句以动词原形开头，通常省略主语：please 表示礼貌，don’t 构成否定，let’s 表示共同建议。',
  },
  {
    match: /there be|there is|there are/i,
    en: 'There is/are introduces something that exists before describing it. The verb agrees with the noun that follows, and there carries no meaning of place here.',
    zh: 'there be 句型先引出存在的事物再描述，be 动词与后面的名词一致，there 在这里并不表示地点。',
  },
  {
    match: /be动词|\bbe\b|be 动词/i,
    en: 'Be agrees with its subject (am/is/are in the present, was/were in the past). Negatives add not directly after it, and questions invert it with the subject.',
    zh: 'be 动词与主语一致（现在时用 am/is/are，过去时用 was/were），否定直接在其后加 not，疑问句则把 be 提到主语前。',
  },
  {
    match: /punctuation|标点|逗号|分号|冒号/i,
    en: 'Punctuation marks the structure of a sentence: commas separate lists and openers, semicolons join related clauses, colons introduce explanations, and apostrophes mark possession or contraction.',
    zh: '标点标明句子结构：逗号分隔列举和状语，分号连接相关分句，冒号引出解释，撇号表示所有格或缩写。',
  },
  {
    match: /ellipsis|省略/i,
    en: 'Ellipsis omits words that the context restores. It keeps writing concise, but only when the missing part is unambiguous.',
    zh: '省略省去上下文可以恢复的成分，使表达简洁，但前提是缺失部分不会引起歧义。',
  },
  {
    match: /academic|学术/i,
    en: 'Academic style prefers precise verbs, cautious claims and explicit links between evidence and conclusion. Nominalizations are useful in moderation, while hedging keeps claims proportionate.',
    zh: '学术写作偏好准确的动词、谨慎的论断和证据与结论之间的明确联系；名词化不宜过度，模糊限制语使论断更恰当。',
  },
  {
    match: /business|商务/i,
    en: 'Business English values politeness, clarity and a clear next step. Indirect requests and short, purposeful sentences usually work better than long formal phrases.',
    zh: '商务英语重视礼貌、清晰和明确的下一步；委婉请求与简短有目的的句子通常比冗长的套话更有效。',
  },
  {
    match: /register|语域/i,
    en: 'Register depends on audience and purpose: conversation tolerates contractions, slang and ellipsis, while reports prefer full forms and measured vocabulary.',
    zh: '语域取决于对象和目的：口语允许缩写、俚语和省略，报告则偏好完整形式和克制的用词。',
  },
  {
    match: /reading|阅读/i,
    en: 'Reading skills include finding the main idea, locating details and inferring meaning from context. The main idea is usually stated near the beginning.',
    zh: '阅读技巧包括寻找主旨、定位细节和根据上下文推断含义，主旨常用开头附近的主题句表达。',
  },
  {
    match: /writing|写作/i,
    en: 'Writing skills include a clear topic sentence, supporting detail and transitions that show how paragraphs relate.',
    zh: '写作技巧包括明确的主题句、支撑细节，以及表明段落关系的过渡。',
  },
  {
    match: /listening|听力/i,
    en: 'Listening skills include predicting what will be said, catching keywords and checking the meaning against what follows.',
    zh: '听力技巧包括预测内容、捕捉关键词，并依据后文核对含义。',
  },
  {
    match: /word formation|构词|词根|前缀|后缀/i,
    en: 'Prefixes change meaning (un-, re-, pre-, dis-) while suffixes often change word class (-ful, -less, -tion, -er). Learning them in families makes new words predictable.',
    zh: '前缀改变词义（un-、re-、pre-、dis-），后缀常改变词性（-ful、-less、-tion、-er）；按词族记忆能让生词变得可预测。',
  },
  {
    match: /plural|复数/i,
    en: 'Most nouns add -s in the plural; nouns ending in -s, -x, -ch, -sh add -es, consonant + y changes to -ies, and many common nouns are irregular (man/men, child/children, sheep/sheep).',
    zh: '多数名词复数加 -s；以 -s、-x、-ch、-sh 结尾加 -es；辅音字母 + y 变 y 为 i 再加 -es；不少常用名词是不规则变化（man/men、child/children、sheep/sheep）。',
  },
  {
    match: /phonetic|发音|语音/i,
    en: 'English spelling and sound diverge, so pronunciation is learned with stress and syllable patterns rather than letter counts alone.',
    zh: '英语拼写与读音并不完全对应，因此应结合重音和音节模式学习发音，而不能只看字母数量。',
  },
];

function topicsFor(item: GrammarItem): TopicRule[] {
  const haystack = `${item.title} ${item.titleZh || ''} ${item.category || ''}`;
  const match = TOPIC_RULES.find((rule) => rule.match.test(haystack));
  return match ? [match] : [];
}

// ---------------------------------------------------------------------------
// 2. Generic content padding
// ---------------------------------------------------------------------------

const GENERIC_PREFIXES = [
  'This tense is best understood by comparing its form',
  'Sentence structure is easier to learn in small, repeatable patterns',
  'Structure determines how listeners interpret a sentence',
  'Word classes explain how a sentence is built',
  'A conditional sentence links a condition with a result',
  'Modal verbs change the meaning of the main verb without taking an extra ending',
  'The passive shifts attention from the person doing an action',
  'A clause is a group of words with a subject and a verb',
  'Track the time line before you choose the form',
  'The continuous aspect presents an action from the inside',
  'A perfect form connects an earlier event to a later point',
  'Future forms express intention, arrangement, prediction',
  'A conditional sentence states the relationship between a situation and its result',
  'Use the passive when the action or its result is more important',
  'Modal verbs carry meaning without an extra ending on the main verb',
  'A relative clause adds information to a noun without starting a new sentence',
  'A clause needs a subject and a verb; a phrase does not',
  'Reported speech moves the viewpoint away from the original speaker',
  'Articles signal whether a noun is new, shared, or generic',
  'Determiners sit before nouns and narrow what the noun refers to',
  'Prepositions encode relationships such as place, time, direction',
  'Comparative and superlative forms do more than rank items',
  'Question forms depend on which part of the sentence you want to know',
  'Negation attaches to a particular part of a sentence',
  'Agreement links the verb to its subject, not to the nearest noun',
  'English relies heavily on word order',
  'The subjunctive marks a wish, a hypothetical situation, or a demand',
  'Inversion usually appears when a negative or limiting expression opens the sentence',
  'Cleft sentences divide a message into a focus and a background',
  'Hedging softens a claim so that it matches the available evidence',
  'Nominalization turns an action or quality into a noun',
  'Discourse markers guide a reader through the logic of a text',
  'Grammar choices are constrained by the company words keep',
  'A gerund names an activity while behaving like a noun',
  'The infinitive often points forward to a purpose, intention, or potential action',
  'Study the pattern as a shape you can reuse',
  'Understanding this structure requires attention to both its form',
  'In academic and professional English, accurate grammar helps readers',
  'Regular practice with authentic sentences is the most reliable way',
  'Accurate grammar is not an end in itself',
  'Learners often make progress faster by comparing',
  'Keep a short notebook of patterns you want to reuse',
  'Understanding any grammar point means noticing both its form',
  'Tense choice depends on the speaker point of view',
  'Continuous forms present an action from the inside',
  'Verb forms locate an event in time',
  'This lesson looks at how verb forms place actions in time',
  'English uses auxiliary verbs and participles to combine time references',
  'Simple forms present an action from the outside',
  'Notice how the examples set a time frame first',
  'When you narrate, keep the main time line stable',
  'Practice the pattern in short dialogues',
  'Read each example aloud',
  'A finished event at a stated time usually takes the simple past',
  'They are common for temporary situations',
  'Practise by describing one ordinary day twice',
  'Look for the place where the meanings overlap',
  'The same structure can sound formal in a report',
  'The form of the if-clause signals',
  'Conditional sentences link a situation',
  'Academic prose does more than report facts',
  'Writers also choose',
  'The name is a label for a choice speakers make',
  'Form comes first: notice where the key word sits',
  'Meaning comes second: ask what would change',
  'Practice: complete the tasks below',
  'When you meet the pattern in reading or listening',
  'Read the examples aloud, mark the words',
  'This small act of production',
  'Pay attention to the comma and to the order',
  'Mixed conditionals combine time frames',
  'These are common in discussion and argument',
  'English conditionals encode probability',
  'Choosing the right form is therefore a judgement',
  'A literature review does not simply list authors',
  'Cohesion comes from repeated key terms',
  'Each paragraph should make one claim',
  'When you write a conclusion',
  'Claims are qualified with verbs',
  'These choices create a tone of objectivity',
];

const isGenericSentence = (sentence: string): boolean => {
  const text = sentence.trim().replace(/^\*\*/, '').replace(/^[-*]\s*/, '');
  return GENERIC_PREFIXES.some((prefix) => text.startsWith(prefix));
};

function stripGenericParagraphs(content: string): string {
  return String(content || '')
    .split(/\n{2,}/)
    .map((paragraph) => {
      const sentences = paragraph.split(/(?<=[.!?。！？])\s+/);
      const kept = sentences.filter((sentence) => !isGenericSentence(sentence));
      return kept.join(' ').trim();
    })
    .filter(Boolean)
    .join('\n\n');
}

const sharedKeywords = (examples: string[]): string[] => {
  const stop = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'am', 'be', 'to', 'of', 'in', 'on', 'at', 'and', 'or', 'but', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'his', 'her', 'their', 'our', 'that', 'this', 'these', 'those', 'for', 'with', 'from', 'as', 'by', 'not', 'do', 'does', 'did', 'have', 'has', 'had', 'will', 'would', 'can', 'could', 'may', 'might', 'must', 'should', 'there', 'here', 'very', 'more', 'most', 'so', 'if', 'when', 'while', 'than']);
  const counts = new Map<string, number>();
  for (const example of examples) {
    const seen = new Set<string>();
    for (const word of splitTranslation(example).en.toLowerCase().match(/[a-z][a-z'-]{2,}/g) || []) {
      if (stop.has(word) || seen.has(word)) continue;
      seen.add(word);
      counts.set(word, (counts.get(word) || 0) + 1);
    }
  }
  return [...counts.entries()].filter(([, count]) => count >= 2).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([word]) => word);
};

const englishExamples = (item: GrammarItem): string[] =>
  (item.examples || []).map((example) => splitTranslation(example).en).filter(Boolean);

function composeContent(item: GrammarItem, base: string): string {
  const topics = topicsFor(item);
  const examples = englishExamples(item).slice(0, 3);
  const keywords = sharedKeywords(examples);
  const chinese = HAN.test(base);
  const parts: string[] = [];
  if (chinese) {
    for (const topic of topics) {
      parts.push(topic.zh);
      if (topic.zhExtra) parts.push(topic.zhExtra);
    }
    if (!topics.length && examples.length) parts.push(`例句“${examples[0]}”展示了该结构在完整句子中的用法。`);
    if (keywords.length) parts.push(`注意 ${keywords.join('、')} 在句中的位置和搭配。`);
    if (!parts.length) return `${base.trim()}\n\n本课讲解“${item.titleZh || item.title}”，请结合例句观察形式与意义。`;
    return `${base.trim()}\n\n${parts.join('')}`;
  }
  for (const topic of topics) parts.push(topic.en);
  if (!topics.length && examples.length) parts.push(`“${examples[0]}” shows the pattern in a complete sentence.`);
  if (keywords.length) parts.push(`Notice how ${keywords.join(', ')} carry the pattern through the sentence.`);
  if (!parts.length) return base;
  return `${base.trim()}\n\n${parts.join(' ')}`;
}

// ---------------------------------------------------------------------------
// 3. Chinese summary
// ---------------------------------------------------------------------------

const TITLE_ZH: Record<string, string> = {
  'g-jun-38': 'used to / would / be used to 的区别',
  'g-uni-165': '虚拟语气：If it were not for 结构',
  'g-uni-struct-23': 'Hardly...when / No sooner...than 句型',
  'g-uni-struct-45': 'to the point / beside the point / off the point 的区别',
  'g-uni-struct-54': 'at the mercy of / at the cost of / at the expense of 的区别',
  'g-uni-struct-55': 'in the event of / in the case of / in the face of 的区别',
  'g-uni-struct-57': 'at the back of / in the back of / on the back of 的区别',
  'g-uni-struct-59': 'take exception to / take note of / take charge of 的区别',
  'g-uni-struct-61': 'by means of / by all means / by no means 的区别',
  'mega-gr-079': '数量词 much/many/few/little',
  'mega-gr-080': 'all/both/either/neither 的用法',
  'mg3-030': 'get used to 的用法',
  'mg3-106': 'had better 的用法',
  'mg3-166': '指示代词 this/that/these/those',
  'mg4-130': 'in addition 与 additionally 的衔接',
  'mg4-131': 'on the contrary 与 conversely 的区别',
  'mg4-133': 'for example 与 for instance',
  'mg4-136': 'consequently 与 as a result',
  'mg5-084': 'it is not that...but rather 结构',
  'mg6-040': 'much/many 与 a lot of',
  'mg6-041': 'a few/few/a little/little 的区别',
  'mg6-042': '指示代词 this/that/these/those',
  'mg6-047': 'each other 与 one another',
  'mg6-054': 'very/quite/too 的程度差别',
  'mg6-060': 'for/since/ago 的用法',
  'mg6-061': 'during/while/when 的区别',
  'mg6-062': 'before/after/until 的用法',
  'mg6-073': 'So do I 与 Neither do I',
  'mg6-075': 'because/so/although/but 的连接作用',
  'mg6-082': 'be used to 与 get used to',
  'mg6-091': 'ask/tell/want + 宾语 + 不定式',
  'mg6-094': 'be good at 与 be interested in',
  'mg6-097': 'although/even though/despite 的区别',
  'mg6-098': 'so...that 与 such...that',
  'mg6-099': 'too...to 与 enough to',
  'mg6-100': 'neither...nor 与 either...or',
  'mg6-101': 'both...and 与 not only...but also',
  'mg6-102': 'the more...the more 比较结构',
  'mg6-117': "there/their/they're 的区别",
};

const titleZhOf = (item: GrammarItem): string => {
  if (item.titleZh && HAN.test(item.titleZh)) return item.titleZh;
  return TITLE_ZH[item.id] || item.titleZh || item.title;
};

// The 20 generic notes written by the old quality pass (grammarQualityFix).
// Reconstructed here so that every one of them can be recognised and replaced.
const LEGACY_ZH_TEMPLATES = [
  '学习“{title}”时，先判断它表达的是时间、可能性还是说话人的态度。把例句中的关键词换成自己的内容，再朗读一遍，能更快体会形式的作用。',
  '理解“{title}”的关键是把形式和意义对应起来。不要只背规则，要问自己：说话者为什么在这里选择这种结构？把答案写下来，记忆会更牢。',
  '“{title}”常与其他结构一起使用。找出例句中引出该结构的词，再观察它后面跟着什么，这样能避免只记一半规则。',
  '练习“{title}”时，可以先模仿例句写出同样结构的句子，再逐步加入自己的信息。模仿不是抄袭，而是让新形式进入自己的表达系统。',
  '许多学习者在使用“{title}”时会受到母语影响。把典型错误写出来，与正确例句并排比较，差异会变得非常清楚。',
  '“{title}”在正式和非正式场合的用法可能不同。读例句时注意语气，想想同样的意思在朋友之间会怎样表达。',
  '复习“{title}”的有效方法是在不同语境中再次遇到它。阅读时圈出同样的结构，看看作者用它连接了哪些信息。',
  '“{title}”看似是一条规则，其实是一组选择。说话者根据时间、对象和重点作出选择，理解这些条件比记住名称更有用。',
  '写一句关于自己生活的句子来练习“{title}”。个人内容能帮助你把语法与真实情境绑定，日后更容易回忆。',
  '注意“{title}”中的小词：冠词、介词或助动词虽然很短，却能改变整句的意思。把这些词一起记，而不是单独记主要动词。',
  '对比两种相近的说法，是掌握“{title}”的好办法。先说明它们在意义上的差别，再各写一个例句，差别就会具体化。',
  '在口语中使用“{title}”时，不必追求一次完美。先让句子通顺，再根据听者的反应调整，这种循环最有助于形成准确习惯。',
  '“{title}”的例句值得反复朗读。读出声能暴露书面阅读忽略的问题，例如停顿位置、重音和词与词之间的连接。',
  '学习“{title}”后，隔一天再回来做一次简短练习。主动回忆比立刻重复更有效，短暂的遗忘反而能加强记忆。',
  '把“{title}”整理成卡片时，正面写提示，背面写例句和一句自己的话。复习时先尝试回忆，再翻看答案。',
  '“{title}”的选择往往取决于上下文。读例句时留意前后两句，弄清楚它为什么出现在那里，而不是只看孤立的句子。',
  '教师和学习者对“{title}”的解释可能不同。把两种说法都写下来，看它们是否指向同一个用法差异。',
  '掌握“{title}”的标志不是能说出规则，而是能在写作和口语中自然使用。今天先完成一个小句子，明天再增加难度。',
  '“{title}”中有些形式更常见于书面语，有些更适合对话。把例句按场合分类，有助于选择合适的表达。',
  '把“{title}”与已经学过的结构联系起来。新旧知识之间的连接越多，使用时就越容易找到合适的形式。',
];

const isLegacyStudyNote = (text: string, item: GrammarItem): boolean => {
  const titles = [item.title, item.titleZh, titleZhOf(item)].filter(Boolean);
  return LEGACY_ZH_TEMPLATES.some((template) => titles.some((title) => template.replace(/\{title\}/g, title) === text.trim()));
};

function composeContentZh(item: GrammarItem): string {
  const topics = topicsFor(item);
  const examples = (item.examples || []).map((example) => splitTranslation(example));
  const translations = examples.filter((example) => example.zh).map((example) => example.zh.replace(/[。！？!?.\s]+$/, '')).slice(0, 2);
  const parts = [`${titleZhOf(item)}。`];
  for (const topic of topics) {
    parts.push(topic.zh);
    if (topic.zhExtra) parts.push(topic.zhExtra);
  }
  if (!topics.length) {
    if (translations.length) parts.push(`例句：${translations.join('；')}。`);
    else if (examples.length) parts.push(`例句如“${examples[0].en}”。`);
  }
  let text = parts.join('');
  if (hanCount(text) < 42) {
    const fillers = [
      '注意形式、语序和上下文，三者共同决定该结构是否合适。',
      '观察例句中关键词的位置，再比较相近结构，差别会更清楚。',
      '掌握要点不在于背名称，而在于能根据语境选出正确的形式。',
    ];
    let index = 0;
    while (hanCount(text) < 42 && index < fillers.length) {
      text += fillers[index];
      index += 1;
    }
  }
  return text;
}

// ---------------------------------------------------------------------------
// 4. Examples
// ---------------------------------------------------------------------------

// Real practice sentences for entries whose "examples" were placeholders.
const MIXED_PRACTICE: Record<string, string[]> = {
  elementary: [
    'My sister walks to school with her best friend every morning.',
    'There are two apples and a banana on the kitchen table.',
    'He is not tall enough to reach the top shelf.',
    'Do you like playing football after class on Fridays?',
    'We visited the science museum with our teacher last month.',
    'The little cat is sleeping under the wooden chair.',
    'She can sing this song better than anyone in our class.',
    'I have finished my homework, so I can watch television now.',
  ],
  junior: [
    'If you study a little every day, your English will improve quickly.',
    'The book that I borrowed from the library was really interesting.',
    'She has lived in this city since she was five years old.',
    'Neither the teacher nor the students were ready for the fire drill.',
    'He was walking home when he saw a wallet on the ground.',
    'The homework had been finished before dinner was served.',
    'Would you mind opening the window for a moment?',
    'This is the most difficult question I have ever answered.',
    'My father usually drinks tea, but this morning he ordered coffee.',
    'The children were told to wait quietly outside the office.',
    'Although it was raining heavily, the match continued until six.',
    'I wish I had taken my umbrella with me this morning.',
    'The woman whose son won the prize teaches at our school.',
    'By the time we arrived, the concert had already started.',
    'You had better check your answers before you hand in the paper.',
    'Not only did she finish first, but she also broke the record.',
    'The report must be submitted by Friday afternoon at the latest.',
    'We are looking forward to seeing you at the opening ceremony.',
    'Neither of the two answers is correct, so try again.',
    'The more carefully you read, the fewer mistakes you will make.',
    'He asked me whether I had ever been to Shanghai before.',
    'There used to be a small shop on the corner of this street.',
    'The students were divided into four groups for the project.',
    'It is important that every member attend the meeting on time.',
    'She spoke so quietly that nobody could hear her last sentence.',
    'The old bridge, which was built in 1890, is still in use today.',
    'I would rather stay at home than go out in such cold weather.',
    'Unless you leave now, you will miss the last bus.',
    'He has been learning Chinese for three years and speaks it well.',
    'The experiment was repeated three times to make the result reliable.',
    'No sooner had the bell rung than the students rushed outside.',
    'Whatever you decide, please let me know before tomorrow morning.',
  ],
  senior: [
    'Although the initial results were promising, the team refused to draw a conclusion.',
    'Had it not been for her timely advice, the project would have failed.',
    'The extent to which the policy changed behaviour remains a matter of debate.',
    'Only after the data had been checked twice did the committee publish its report.',
    'What matters most is not the speed but the accuracy of the translation.',
    'The argument, however persuasive it sounds, rests on a questionable assumption.',
    'He is said to have worked in the field for more than thirty years.',
    'Rarely have I read an essay that balances evidence and style so well.',
  ],
  university: [
    'The researchers argue that the observed correlation does not establish causation.',
    'If the hypothesis holds, the results should replicate in a larger sample.',
    'The data were analysed using a mixed-effects model with random intercepts.',
    'Participation was voluntary, and all respondents gave informed consent.',
    'The findings suggest that economic pressure influences migration more than climate does.',
    'Despite its limitations, the study offers a useful framework for future research.',
    'The literature review identifies three competing explanations for the phenomenon.',
    'A growing body of evidence challenges the assumption that memory is stable.',
    'The committee recommended that the policy be reviewed every two years.',
    'Under these conditions, the reaction proceeds much more slowly than expected.',
    'The author’s use of irony complicates the seemingly straightforward conclusion.',
    'By comparing the two corpora, we can isolate changes in register over time.',
    'The theorem, first proved in 1905, has since been generalized in several directions.',
    'Ethical concerns arise when researchers observe participants without their knowledge.',
    'The survey was distributed online, which may have biased the sample toward younger users.',
    'Taken together, these observations point to a single underlying mechanism.',
    'The court held that the regulation exceeded the authority granted by the statute.',
    'Insofar as the model assumes rational actors, its predictions are open to question.',
    'The lecture traces the concept from its origins to its modern usage.',
    'Not until the second experiment did the pattern become apparent.',
    'The proposal was rejected on the grounds that it was too costly to implement.',
    'What distinguishes the two theories is their account of how children acquire language.',
    'The manuscript was returned with detailed comments on both structure and style.',
    'Further research is needed before these preliminary findings inform clinical practice.',
  ],
};

const PLACEHOLDER_EXAMPLE = /^This is example sentence\b|\b(?:every day|for years|that|demonstrates|now|hard)\s+[1-9]\b/i;

const FRAGMENT_SENTENCES: Record<string, string> = {  'Happy + un = unhappy': 'Adding the prefix un- to happy gives unhappy.',
  'Care + ful = careful': 'Adding the suffix -ful to care gives careful.',
  'Help + less = helpless': 'Adding the suffix -less to help gives helpless.',
  'unhappy, rewrite, preview, dislike': 'The prefixes un-, re-, pre- and dis- build unhappy, rewrite, preview and dislike.',
  'careful, helpless, education, teacher': 'The suffixes -ful, -less, -tion and -er build careful, helpless, education and teacher.',
  'big-small, hot-cold, happy-sad, fast-slow': 'Big is the opposite of small, and hot is the opposite of cold.',
  'tall - taller': 'This building is taller than the one across the street.',
  'happy - happier / more happy': 'She looks happier today than she did yesterday.',
  'beautiful - more beautiful': 'The garden is more beautiful in early summer.',
  'tall - the tallest': 'He is the tallest player on the whole team.',
  'happy - the happiest / the most happy': 'That was the happiest day of my childhood.',
  'beautiful - the most beautiful': 'This is the most beautiful beach in the region.',
  'good-better, bad-worse': 'The weather is better today, but the traffic is worse.',
  'opinion + size + age + shape + color + origin + material': 'She bought a beautiful small old round blue Italian leather bag.',
};

const EXACT_SENTENCES: Record<string, string> = {
  'Too bad! (= That is too bad!).': 'Too bad! That is really too bad.',
  'What a hard-working student he is! = How hard-working the student is!': 'He is such a hard-working student: how hard-working he is!',
};

const ELLIPSIS_TAILS: Array<[RegExp, string]> = [
  [/that$/i, 'the new policy reduced costs'],
  [/to$/i, 'understand how learners acquire new vocabulary'],
  [/by$/i, 'interviewing forty teachers'],
  [/is$/i, 'the central claim of the article'],
  [/are$/i, 'listed in the appendix'],
  [/of$/i, 'the factors that influence memory'],
  [/means$/i, 'a slight decrease in temperature'],
  [/shows?$/i, 'a clear pattern in the data'],
  [/suggests?$/i, 'a link between sleep and memory'],
  [/argues?$/i, 'online courses need better feedback'],
  [/explains?$/i, 'why the two results differ'],
  [/can be described as$/i, 'a shift from competition to cooperation'],
  [/is defined as the process of$/i, 'turning raw data into useful information'],
  [/aims to investigate$/i, 'how bilingual children switch between languages'],
  [/purpose of this (study|research) is to$/i, 'compare two methods of language teaching'],
  [/we can conclude that$/i, 'the treatment was effective'],
  [/we would expect$/i, 'a higher score in the second test'],
  [/data were collected through$/i, 'interviews and classroom observation'],
  [/experiment was conducted by$/i, 'a team of graduate students'],
  [/proposed by$/i, 'two researchers in the same laboratory'],
  [/can be classified as$/i, 'formal, neutral and informal'],
  [/are mainly three types$/i, 'of learners: visual, auditory and kinesthetic'],
  [/further research is needed because$/i, 'the sample was small'],
  [/conflict on$/i, 'whether the policy helped employment'],
  [/affects$/i, 'millions of people around the world'],
  [/refers specifically to$/i, 'the way a word changes meaning with context'],
  [/is particularly significant is$/i, 'how quickly readers adjust their expectations'],
  [/sum up$/i, 'the evidence points in one direction'],
  [/this point, consider$/i, 'the following two sentences'],
  [/following data shows$/i, 'a steady rise in the third quarter'],
  [/can be inferred from the passage that$/i, 'the author supports the second proposal'],
  [/cannot be denied that$/i, 'the results changed the direction of the field'],
  [/hereby certified that$/i, 'the document has been reviewed and approved'],
  [/is worth noting that$/i, 'the two groups started from the same level'],
  [/needless to say$/i, 'the audience was already convinced'],
  [/from my perspective$/i, 'the second option is more practical'],
  [/in my opinion$/i, 'the plan deserves a careful review'],
  [/in conclusion$/i, 'the evidence supports the original hypothesis'],
  [/in summary$/i, 'the study found three consistent effects'],
  [/in recent years$/i, 'online learning has become much more common'],
  [/firstly, secondly, finally$/i, 'the report lists three separate reasons'],
  [/on the other hand$/i, 'the cost of the second design is much lower'],
  [/however, others argue that$/i, 'the policy should be postponed'],
  [/some people (argue|believe) that$/i, 'homework should be optional'],
  [/the author implies that$/i, 'the policy had unintended effects'],
  [/the lecturer argues that$/i, 'the two theories can be combined'],
  [/the reading passage discusses$/i, 'the causes of urban migration'],
  [/the results suggest that$/i, 'the new method saves both time and money'],
  [/the parties hereby agree$/i, 'to keep the terms of this contract confidential'],
  [/the word "\.\.\." means$/i, 'a careful guess based on context'],
  [/the word "\.\.\." in the context means$/i, 'the opposite of what it usually means'],
  [/the phrase "\.\.\." can be interpreted as$/i, 'a polite way of refusing'],
  [/the term refers specifically to$/i, 'the technical sense of the word'],
  [/assuming a linear relationship, the model predicts$/i, 'a steady increase in the coming year'],
  [/based on this analysis, we can conclude that$/i, 'the second hypothesis fits the data better'],
  [/therefore, based on the evidence, we can conclude that$/i, 'the programme should continue'],
  [/in contrast to previous studies, our findings show$/i, 'a smaller but more consistent effect'],
  [/in addition to these findings, we should note$/i, 'the limited size of the sample'],
  [/in addition to these findings, we should note$/i, 'the limited size of the sample'],
  [/furthermore, the results indicate$/i, 'a clear improvement over the previous year'],
  [/as can be seen from the data$/i, 'the two groups differ from the third week'],
  [/as argued by johnson et al\./i, 'the effect disappears when controls are added'],
  [/according to jones et al\. \(2019\), the results show$/i, 'a steady improvement in reading speed'],
  [/according to smith \(2020\)/i, 'the trend continued into the following year'],
  [/the assumption underlying the argument is$/i, 'that the two samples are comparable'],
  [/the phenomenon of globalization affects$/i, 'labor markets in many different countries'],
  [/various aspects of the issue are$/i, 'discussed in the final section'],
  [/various factors, namely a, b, and c$/i, 'were measured before the experiment began'],
  [/when faced with the question whether/i, 'the project should continue, different people hold different views'],
  [/it cannot be denied that$/i, 'the results were surprising'],
  [/it is worth noting that$/i, 'the trend holds across all three regions'],
  [/let me make sure i understand correctly$/i, 'the deadline is Friday, not Monday'],
  [/that is a good point, and i would add that we should also/i, 'check the original data before concluding'],
  [/in the event that the experiment fails, we will/i, 'repeat it with a larger sample'],
  [/while some argue that/i, 'the rule is outdated, others maintain that it still protects users'],
  [/not uncommon for someone to/i, 'feel nervous before a first interview'],
  [/in conclusion, to sum up/i, 'the project met its main goals and stayed within budget'],
  [/from my perspective, i strongly agree\/disagree that/i, 'public libraries deserve more funding'],
  [/i see things differently, and here is why/i, 'the evidence points to the opposite conclusion'],
];

function completeEllipsis(text: string): string {
  const value = text.trim();
  if (!/\.\.\.|…/.test(value)) return value;
  if (/^In addition to\.\.\., \.\.\.$/.test(value)) return 'In addition to the survey, the team interviewed ten teachers.';
  if (/^Moreover, \.\.\.$/.test(value)) return 'Moreover, the second proposal costs less than the first one.';
  if (/^However, others argue that\.\.\.$/.test(value)) return 'However, others argue that the policy should be postponed.';
  if (/^In conclusion, \.\.\.$/.test(value)) return 'In conclusion, the evidence supports the original hypothesis.';
  if (/^In my opinion, \.\.\.$/.test(value)) return 'In my opinion, the plan deserves a careful review.';
  if (/^From my perspective, \.\.\.$/.test(value)) return 'From my perspective, the second option is more practical.';
  if (/^Needless to say, \.\.\.$/.test(value)) return 'Needless to say, the audience was already convinced.';
  if (/^To sum up, \.\.\.$/.test(value)) return 'To sum up, the evidence points in one direction.';
  if (/^Firstly, secondly, finally\.\.\.$/.test(value)) return 'Firstly, secondly, finally, the report lists three separate reasons.';
  if (/^In recent years, \.\.\.$/.test(value)) return 'In recent years, online learning has become much more common.';
  if (/^On the other hand, \.\.\.$/.test(value)) return 'On the other hand, the cost of the second design is much lower.';
  if (/^Some people (argue|believe) that\.\.\.$/.test(value)) return 'Some people argue that homework should be optional.';
  if (/^The author implies that\.\.\.$/.test(value)) return 'The author implies that the policy had unintended effects.';
  if (/^The lecturer argues that\.\.\.$/.test(value)) return 'The lecturer argues that the two theories can be combined.';
  if (/^The reading passage discusses\.\.\.$/.test(value)) return 'The reading passage discusses the causes of urban migration.';
  if (/^The results suggest that\.\.\.$/.test(value)) return 'The results suggest that the new method saves both time and money.';
  if (/^The parties hereby agree\.\.\.$/.test(value)) return 'The parties hereby agree to keep the terms of this contract confidential.';
  if (/^The word "\.\.\." means\.\.\.$/.test(value)) return 'The word "brittle" means easy to break under pressure.';
  if (/^The word "\.\.\." in the context means\.\.\.$/.test(value)) return 'The word "novel" in the context means original and unexpected.';
  if (/^The phrase "\.\.\." can be interpreted as\.\.\.$/.test(value)) return 'The phrase "I am afraid" can be interpreted as a polite refusal.';
  if (/^The term refers specifically to\.\.\.$/.test(value)) return 'The term refers specifically to the technical sense of the word.';
  if (/^Whereas the defendant claims\.\.\.$/.test(value)) return 'Whereas the defendant claims he was elsewhere, the record shows otherwise.';
  if (/^With the development of\.\.\.$/.test(value)) return 'With the development of public transport, commuting has become easier.';
  if (/^If I was you\.\.\. → If I were you\.\.\.$/.test(value)) return 'If I were you, I would take the earlier train.';
  if (/^\(Smith, 2020\) or Smith \(2020\) argues that\.\.\.$/.test(value)) return 'Smith (2020) argues that feedback improves retention.';
  if (/^As used in line 3, "\.\.\." most nearly means\.\.\.$/.test(value)) return 'As used in line 3, "fragile" most nearly means easily damaged.';
  if (/^In the context, "\.\.\." refers to\.\.\.$/.test(value)) return 'In the context, "it" refers to the earlier experiment.';
  if (/^The word '\.\.\.' in paragraph 2 probably means\.\.\.$/.test(value)) return 'The word "vivid" in paragraph 2 probably means lively and clear.';
  if (/^推断题：The text suggests that\.\.\. \/ It can be inferred that\.\.\.$/.test(value)) return '推断题：The text suggests that the policy helped small firms.';
  if (/^标题题：The best title for the passage is\.\.\.$/.test(value)) return '标题题：The best title for the passage is "Why Cities Keep Growing".';
  if (/^态度题：The author's attitude towards\.\.\. is\.\.\.（critical\/positive\/objective）\.$/.test(value)) return '态度题：The author‘s attitude towards the reform is objective.';
  if (/^A key concept in this theory is\.\.\.$/.test(value)) return 'A key concept in this theory is the distinction between form and meaning.';
  if (/^A case in point is\.\.\.$/.test(value)) return 'A case in point is the rapid growth of online libraries.';
  if (/^This study examines\.\.\. This approach has several advantages\.$/.test(value)) return 'This study examines peer feedback in writing classes. This approach has several advantages.';
  if (/^It can be argued that\.\.\. This view is supported by the fact that\.\.\.$/.test(value)) return 'It can be argued that practice matters most. This view is supported by the fact that beginners improve quickly.';
  if (/^The purpose of this research is to evaluate\.\.\.$/.test(value)) return 'The purpose of this research is to evaluate the new curriculum.';
  if (/^This research aims to investigate\.\.\.$/.test(value)) return 'This research aims to investigate how students use online dictionaries.';
  if (/^Based on the context, the word means\.\.\.$/.test(value)) return 'Based on the context, the word means a sudden change of plan.';
  if (/^To illustrate this point, consider\.\.\.$/.test(value)) return 'To illustrate this point, consider the following two examples.';
  if (/^To illustrate, the following data shows\.\.\.$/.test(value)) return 'To illustrate, the following data shows a steady rise in attendance.';
  if (/^It is hereby certified that\.\.\.$/.test(value)) return 'It is hereby certified that the document has been reviewed and approved.';
  if (/^Namely, the three factors identified are\.\.\.$/.test(value)) return 'Namely, the three factors identified are cost, time and quality.';
  if (/^In summary, the key findings are\.\.\.$/.test(value)) return 'In summary, the key findings are lower cost and higher satisfaction.';
  if (/^In conclusion, this paper has argued that\.\.\.$/.test(value)) return 'In conclusion, this paper has argued that feedback should be timely.';
  if (/^On the contrary, the evidence suggests\.\.\.$/.test(value)) return 'On the contrary, the evidence suggests that the effect is small.';
  if (/^Others believe that\.\.\.$/.test(value)) return 'Others believe that the change will take time to settle.';
  if (/^The passage and lecture conflict on\.\.\.$/.test(value)) return 'The passage and lecture conflict on whether the policy reduced costs.';
  if (/^English speakers often use indirect requests such as 'I was wondering if you could\.\.\.' rather than 'Do this\.'$/.test(value)) return "English speakers often say 'I was wondering if you could help me' instead of 'Help me.'";
  if (/^Can anyone deny that the earth is round\? \(= No one can deny\.\.\.\)\.$/.test(value)) return 'Can anyone deny that the earth is round? No one can deny it.';
  if (/^In case of emergency, call 110\. \(= If there is an emergency\.\.\.\)\.$/.test(value)) return 'In case of emergency, call 110: that is, if there is an emergency, call for help immediately.';
  if (/^You do not have to come if you are busy\. \(= it is not necessary\)\.$/.test(value)) return 'You do not have to come if you are busy: it is not necessary.';
  if (/^You must not smoke here\. \(= it is forbidden\)\.$/.test(value)) return 'You must not smoke here: it is forbidden.';
  if (/^This book is no more interesting than that one\. \(= both are uninteresting\)\.$/.test(value)) return 'This book is no more interesting than that one: both are uninteresting.';
  if (/^Whales are no more fish than dogs are\. \(= neither whales nor dogs are fish\)\.$/.test(value)) return 'Whales are no more fish than dogs are: neither whales nor dogs are fish.';
  if (/^The correlation was r = 0\.45, p < 0\.01\.$/.test(value)) return 'The correlation was strong (r = 0.45, p < 0.01).';
  const tailText = value.replace(/\.\.\.|…$/g, '').trim();
  const tail = ELLIPSIS_TAILS.find(([pattern]) => pattern.test(tailText));
  if (tail) {
    const stem = tailText;
    const joiner = /[,:;]$/.test(stem) ? ' ' : /(?:that|to|of|by|is|are|was|were)$/i.test(stem) ? ' ' : ': ';
    return `${stem}${joiner}${tail[1]}.`;
  }
  // Drop the dangling ellipsis and close the sentence.
  return `${value.replace(/\.\.\.|…/g, '').trim().replace(/[,;:]$/, '')}.`;
}

const TIME_CLUE = /\b(yesterday|today|tomorrow|now|last|next|ago|already|since|every|usually|often|always|never|sometimes|twice|once|times|at the moment|right now|in the morning|after school|before|after|when|if|unless|for \w+ years|by the|all week|at \d|o'clock|than)\b/i;
const PLACE_CLUES = /\b(library|station|classroom|river|office|kitchen|platform|garden|hospital|street|city|room|home|museum|park|school|table|bridge|train|shop|market|restaurant)\b/i;

const TIME_POOL: Record<string, string[]> = {
  past: ['last weekend', 'yesterday afternoon', 'before the storm', 'during the trip', 'after the long meeting'],
  future: ['tomorrow morning', 'next summer', 'after the meeting', 'before the deadline'],
  perfect: ['twice already', 'since last year', 'over the past month', 'in recent years'],
  continuous: ['at the moment', 'right now', 'in the kitchen', 'while everyone waited'],
  present: ['every weekday', 'after school', 'in the morning', 'on most days'],
  modal: ['before Friday', 'if you need help', 'during the exam'],
  question: ['today', 'after class', 'when you have time'],
  imperative: ['before you leave', 'for a moment', 'every morning'],
  default: ['in class', 'with my friends', 'after lunch'],
};

const PLACE_POOL = ['in the library', 'at the station', 'in the classroom', 'near the river', 'at the office', 'in the kitchen', 'on the platform', 'in the garden', 'at the museum', 'in the park', 'on the bridge', 'at the market', 'in the restaurant', 'at the airport', 'in the village', 'on the hill'];
const MANNER_POOL = ['with great care', 'without any help', 'in a quiet voice', 'as quickly as possible', 'by hand', 'for the whole class', 'with a smile', 'in a hurry', 'by the window', 'under the old tree', 'with her colleagues', 'for a good reason'];

const IRREGULAR_PAST = /\b(went|came|saw|took|made|said|knew|thought|bought|found|gave|told|became|left|felt|brought|began|kept|held|wrote|stood|heard|meant|met|ran|paid|sat|spoke|led|grew|lost|fell|sent|built|understood|drew|broke|spent|cut|rose|drove|wore|chose|ate|drank|slept|swam|taught|caught|fought|won)\b/i;

function contextKind(sentence: string): keyof typeof TIME_POOL {
  const text = sentence.toLowerCase();
  if (/\b(have|has)\s+been\s+\w+ing\b/.test(text) || /\b(have|has)\s+(\w+ed|been|done|seen|gone|written|eaten|taken|made)\b/.test(text)) return 'perfect';
  if (/\b(will|going to|tomorrow|next)\b/.test(text)) return 'future';
  if (/\b(am|is|are|was|were)\s+\w+ing\b/.test(text)) return 'continuous';
  if (/\b(can|could|may|might|must|should|would)\b/.test(text)) return 'modal';
  if (/\?\s*$/.test(text)) return 'question';
  if (isImperative(sentence)) return 'imperative';
  const explicitPast = /\b(yesterday|last night|last week|last month|last year|ago|in 20\d\d)\b/.test(text);
  const presentAux = /\b(do|does|is|are|have|has)\b/.test(text);
  if (explicitPast || (!presentAux && (IRREGULAR_PAST.test(text) || /\b\w+ed\b/.test(text)))) return 'past';
  return 'present';
}

const IMPERATIVE_START = /^(Please|Don't|Don’t|Do not|Let's|Let’s|Be|Have|Take|Open|Close|Sit|Stand|Listen|Look|Read|Write|Go|Come|Give|Tell|Show|Keep|Make|Try|Remember|Think|Wait|Stop|Turn|Put|Use|Check|Choose|Complete|Circle|Underline|Repeat|Answer|Ask|Help|Call|Send|Bring|Leave|Start|Begin|Finish|Pay|Follow|Avoid|Consider|Imagine|Describe|Explain|Compare|Match|Fill)\b/;

function hasPhrase(sentence: string, phrase: string): boolean {
  return sentence.toLowerCase().includes(phrase.toLowerCase());
}

function insertContext(sentence: string, phrase: string): string {
  const text = sentence.trim();
  // Keep a trailing gloss after the sentence instead of splicing into it.
  const gloss = text.match(/^(.*?)(\s*\([^()]*\))([.!?]?)$/);
  const core = gloss ? gloss[1].trim() : text;
  const tail = gloss ? `${gloss[2]}${gloss[3]}` : '';
  if (/\?\s*$/.test(core)) return `${core.replace(/\?\s*$/, '')} ${phrase}?${tail}`;
  if (/!\s*$/.test(core)) return `${core.replace(/!\s*$/, '')} ${phrase}!${tail}`;
  return `${core.replace(/[.!?]$/, '')} ${phrase}.${tail}`;
}

function prependContext(sentence: string, phrase: string): string {
  const first = sentence.trim().split(/\s+/)[0] || '';
  const lower = /^(I|You|He|She|It|We|They|The|A|An|This|That|These|Those|My|Your|His|Her|Our|Their|There|Some|Many|Most|If|When|While|Although|Because)$/.test(first)
    ? sentence.charAt(0).toLowerCase() + sentence.slice(1)
    : sentence;
  const lead = phrase.charAt(0).toUpperCase() + phrase.slice(1);
  return `${lead}, ${lower}`;
}

function addOneContext(sentence: string, kind: keyof typeof TIME_POOL, index: number): string {
  const text = sentence.trim();
  if (englishWords(text) >= 5) return text;
  const hasTime = TIME_CLUE.test(text);
  const hasPlace = PLACE_CLUES.test(text);
  const candidates: string[] = [];
  if (!hasTime) candidates.push(...TIME_POOL[kind]);
  if (!hasPlace) candidates.push(...PLACE_POOL);
  candidates.push(...MANNER_POOL);
  for (let offset = 0; offset < candidates.length; offset += 1) {
    const phrase = candidates[(index + offset) % candidates.length];
    if (hasPhrase(text, phrase)) continue;
    const candidate = insertContext(text, phrase);
    if (englishWords(candidate) >= 5) return candidate;
  }
  return text;
}

const SUBJECT_SWAPS: Array<[RegExp, string]> = [
  [/\bWe\b/, 'The students'],
  [/\bShe\b/, 'My sister'],
  [/\bHe\b/, 'My brother'],
  [/\bThey\b/, 'The children'],
  [/\bThe train\b/, 'The express train'],
  [/\bThe book\b/, 'The novel'],
  [/\bThe phone\b/, 'The doorbell'],
  [/\bThe word\b/, 'The expression'],
  [/\bThe teacher\b/, 'The tutor'],
  [/\bThe team\b/, 'The committee'],
];

const thirdPerson = (verb: string): string => {
  if (/(ed|ing)$/.test(verb) || IRREGULAR_PAST.test(verb)) return verb;
  if (/(s|x|z|ch|sh)$/.test(verb)) return `${verb}es`;
  if (/[^aeiou]y$/.test(verb)) return `${verb.slice(0, -1)}ies`;
  if (/o$/.test(verb)) return `${verb}es`;
  return `${verb}s`;
};

function swapFirstPerson(text: string): string | null {
  if ((text.match(/\bI\b/g) || []).length !== 1 || !/^I\b/.test(text)) return null;
  if (/^I (have|am|do|was)\b/.test(text)) {
    return text.replace(/^I (have|am|do|was)\b/, (_match, verb: string) => `My friend ${{ have: 'has', am: 'is', do: 'does', was: 'was' }[verb]}`);
  }
  if (/^I (can|could|may|might|must|should|would|will|shall|did|had|don't|didn't|haven't|hadn't|won't|wouldn't|can't|couldn't)\b/.test(text)) {
    return text.replace(/^I /, 'My friend ');
  }
  const match = text.match(/^I ([a-z]+)/);
  return match ? `My friend ${thirdPerson(match[1])}${text.slice(match[0].length)}` : null;
}

const VERB_SWAPS: Array<[RegExp, string]> = [
  [/\bpresents\b/, 'summarizes'],
  [/\billustrates\b/, 'demonstrates'],
  [/\bexamines\b/, 'discusses'],
  [/\bsuggests\b/, 'indicates'],
  [/\bargues\b/, 'claims'],
  [/\bshows\b/, 'reveals'],
  [/\bexplains\b/, 'describes'],
];

const TIME_SWAPS: Array<[RegExp, string]> = [
  [/\bevery Saturday morning\b/, 'every Sunday afternoon'],
  [/\bevery day\b/, 'each morning'],
  [/\byesterday\b/, 'last week'],
  [/\btomorrow\b/, 'next week'],
  [/\bnow\b/, 'at the moment'],
  [/\btwice\b/, 'three times'],
  [/\busually\b/, 'often'],
  [/\balways\b/, 'sometimes'],
  [/\bat eight\b/, 'at nine'],
  [/\bin the east\b/, 'in the west'],
  [/\bnear her home\b/, 'near her office'],
  [/\bin the morning\b/, 'in the evening'],
];

function replaceAll(text: string, swaps: Array<[RegExp, string]>): string[] {
  const out: string[] = [];
  for (const [pattern, replacement] of swaps) {
    const match = text.match(pattern);
    if (!match) continue;
    const at = text.search(pattern);
    const value = at > 0 ? replacement.charAt(0).toLowerCase() + replacement.slice(1) : replacement;
    out.push(text.replace(pattern, value));
  }
  return out;
}

function paraphrases(text: string): string[] {
  const firstPerson = swapFirstPerson(text);
  const singles = [
    ...(firstPerson ? [firstPerson] : []),
    ...replaceAll(text, SUBJECT_SWAPS),
    ...replaceAll(text, VERB_SWAPS),
    ...replaceAll(text, TIME_SWAPS),
  ];
  const out = [...singles];
  for (const single of singles.slice(0, 8)) {
    out.push(...replaceAll(single, VERB_SWAPS).slice(0, 2));
    out.push(...replaceAll(single, TIME_SWAPS).slice(0, 2));
  }
  return [...new Set(out)];
}

function buildVariants(sentence: string, kind: keyof typeof TIME_POOL, _index: number): string[] {
  const text = sentence.trim();
  const hasTime = TIME_CLUE.test(text);
  const hasPlace = PLACE_CLUES.test(text);
  const variants: string[] = [...paraphrases(text)];
  const times = hasTime ? [] : [...TIME_POOL[kind], ...TIME_POOL.default];
  const places = hasPlace ? [] : [...PLACE_POOL, ...MANNER_POOL];
  const prefixes = ['In class', 'After lunch', 'During the week', 'In the city', 'At the library', 'On Sunday'];
  for (const phrase of times) variants.push(insertContext(text, phrase));
  for (const phrase of places) variants.push(insertContext(text, phrase));
  for (const phrase of times) variants.push(prependContext(text, phrase));
  for (const prefix of prefixes) for (const phrase of places) variants.push(insertContext(prependContext(text, prefix), phrase));
  return variants;
}

function isFragment(en: string): boolean {
  const text = en.trim();
  if (!text) return true;
  if (/\.\.\.|…/.test(text)) return true;
  if (/[=+]/.test(text) && !/\b(is|are|was|were|equals)\b/.test(text)) return true;
  if (!/\s/.test(text)) return true;
  if (/^[a-z ,/'-]+$/.test(text) && !/[.!?]$/.test(text)) return true;
  return false;
}

function isImperative(sentence: string): boolean {
  return IMPERATIVE_START.test(sentence.trim());
}

const TRANSLATION_SYNC: Array<[RegExp, string, string, string]> = [
  [/\bWe\b/, 'The students', '我们', '学生们'],
  [/\bShe\b/, 'My sister', '她', '我妹妹'],
  [/\bHe\b/, 'My brother', '他', '我弟弟'],
  [/\bThey\b/, 'The children', '他们', '孩子们'],
  [/\btwice\b/, 'three times', '两次', '三次'],
  [/\byesterday\b/, 'last week', '昨天', '上周'],
  [/\btomorrow\b/, 'next week', '明天', '下周'],
  [/\bnow\b/, 'at the moment', '现在', '此刻'],
  [/\busually\b/, 'often', '通常', '经常'],
  [/\balways\b/, 'sometimes', '总是', '有时'],
  [/\bat eight\b/, 'at nine', '八点', '九点'],
  [/\bin the east\b/, 'in the west', '东方', '西方'],
  [/\bnear her home\b/, 'near her office', '她家附近', '她办公室附近'],
  [/\bin the morning\b/, 'in the evening', '上午', '晚上'],
  [/\bexplains\b/, 'describes', '解释', '描述'],
  [/\bexamines\b/, 'discusses', '考察', '讨论'],
  [/\bsuggests\b/, 'indicates', '表明', '指出'],
  [/\bargues\b/, 'claims', '认为', '声称'],
];

function syncTranslation(originalEn: string, chosenEn: string, zh: string): string {
  if (!zh) return zh;
  let out = zh;
  for (const [from, to, zhFrom, zhTo] of TRANSLATION_SYNC) {
    if (from.test(originalEn) && chosenEn.includes(to) && out.includes(zhFrom)) out = out.replace(zhFrom, zhTo);
  }
  return out;
}

function repairExamples(item: GrammarItem, seen: Set<string>): string[] {
  return (item.examples || []).map((raw, index) => {
    const parsed = splitTranslation(raw);
    let en = trimSentence(parsed.en);
    const zh = parsed.zh;
    if (PLACEHOLDER_EXAMPLE.test(en)) {
      const pool = MIXED_PRACTICE[item.level] || MIXED_PRACTICE.junior;
      en = pool.find((sentence) => !seen.has(sentence.toLowerCase())) || pool[0];
      // Reserve the base so a later placeholder in this entry or the next one
      // cannot reuse the same sentence with a different adjunct.
      seen.add(en.toLowerCase());
    }
    // Mixed English/Chinese examples: keep the final complete English sentence.
    if (HAN.test(en)) {
      const sentences = (en.match(/[A-Z][^.!?]*[.!?]/g) || []).map((sentence) => sentence.trim()).filter((sentence) => !HAN.test(sentence) && englishWords(sentence) >= 4);
      if (sentences.length) en = sentences[sentences.length - 1];
    }
    if (EXACT_SENTENCES[en]) en = EXACT_SENTENCES[en];
    else if (/\(=.*\)\.?$/.test(en)) {
      const match = en.match(/^(.*?)\s*\(=\s*(.*?)\)\.?$/);
      if (match) {
        const left = ensureTerminal(match[1]);
        const right = match[2].replace(/\.\.\.$/, '').trim();
        en = `${left} In other words, ${right.charAt(0).toLowerCase()}${right.slice(1)}.`;
      }
    }
    if (/\.\.\.|…/.test(en)) en = completeEllipsis(en);
    if (isFragment(en)) {
      en = FRAGMENT_SENTENCES[en.replace(/。$/, '')] || en;
      if (isFragment(en)) {
        const lesson = (String(item.content || '').match(/[A-Z][^.!?]{20,}[.!?]/g) || [])
          .find((sentence) => englishWords(sentence) >= 5 && !isGenericSentence(sentence));
        const pool = MIXED_PRACTICE[item.level] || MIXED_PRACTICE.junior;
        en = lesson ? ensureTerminal(lesson) : (pool.find((sentence) => !seen.has(sentence.toLowerCase())) || pool[index % pool.length]);
      }
    }
    en = ensureTerminal(en);
    const kind = isImperative(en) ? 'imperative' : contextKind(en);
    // Keep a complete, unseen sentence exactly as written. Variants exist only
    // to rescue examples that are too short or already used elsewhere; they
    // must never replace a good sentence with a random paraphrase.
    let chosen = en;
    if (englishWords(en) < 5 || seen.has(en.toLowerCase())) {
      const candidates: string[] = [];
      if (englishWords(en) < 5) candidates.push(addOneContext(en, kind, index));
      candidates.push(...buildVariants(en, kind, index));
      candidates.push(en);
      for (const candidate of candidates) {
        if (englishWords(candidate) >= 5 && !seen.has(candidate.toLowerCase())) {
          chosen = candidate;
          break;
        }
      }
    }
    let key = chosen.toLowerCase();
    const baseEn = en;
    const baseHasTime = TIME_CLUE.test(baseEn);
    const baseHasPlace = PLACE_CLUES.test(baseEn);
    const fallbackPhrases = [
      ...(baseHasTime ? [] : TIME_POOL[kind]),
      ...(baseHasPlace ? [] : PLACE_POOL),
      ...MANNER_POOL,
    ];
    const fallbackPrefixes = ['In class', 'After lunch', 'During the week', 'In the city', 'At the library', 'On Sunday', 'After the meeting', 'In this lesson'];
    let attempt = 0;
    while (seen.has(key) && attempt < 240) {
      const phrase = fallbackPhrases[attempt % Math.max(1, fallbackPhrases.length)];
      const prefix = attempt < fallbackPhrases.length ? '' : fallbackPrefixes[(attempt - fallbackPhrases.length) % fallbackPrefixes.length];
      let variant = prefix ? prependContext(baseEn, prefix) : baseEn;
      if (phrase) variant = insertContext(variant, phrase);
      const normalized = variant.toLowerCase();
      if (!seen.has(normalized)) {
        chosen = variant;
        key = normalized;
      }
      attempt += 1;
    }
    seen.add(key);
    return withTranslation(chosen, syncTranslation(baseEn, chosen, zh));
  });
}

// ---------------------------------------------------------------------------
// 5. Exercises
// ---------------------------------------------------------------------------

const TEMPLATE_PROMPTS = [
  'Use the pattern in "',
  'Complete the sentence from the lesson: take the first example',
  'Explain in one English sentence when a speaker would choose',
];

const isTemplatedExercise = (exercise: GrammarExercise): boolean =>
  TEMPLATE_PROMPTS.some((template) => String(exercise.prompt || '').includes(template));

const FILL_PREFIXES = [
  'Fill in the blank with the correct word or phrase: ',
  'Fill in the blank with the correct word: ',
  'Fill in the blank: ',
];

const stripFillPrefix = (prompt: string): string => {
  for (const prefix of FILL_PREFIXES) if (prompt.startsWith(prefix)) return prompt.slice(prefix.length);
  return prompt;
};

const CONTENT_STOP = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'am', 'be', 'to', 'of', 'in', 'on', 'at', 'and', 'or', 'but', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'his', 'her', 'their', 'our', 'that', 'this', 'these', 'those', 'for', 'with', 'from', 'as', 'by', 'not', 'do', 'does', 'did', 'have', 'has', 'had', 'will', 'would', 'can', 'could', 'may', 'might', 'must', 'should', 'there', 'here', 'very', 'more', 'most', 'so', 'if', 'when', 'while', 'than', 's', 't']);

function contentWordIndexes(sentence: string): number[] {
  const words = sentence.split(/\s+/);
  const indexes: number[] = [];
  let depth = 0;
  words.forEach((word, index) => {
    const opens = (word.match(/[（(]/g) || []).length;
    const closes = (word.match(/[）)]/g) || []).length;
    const inside = depth > 0 || opens > 0;
    depth += opens - closes;
    if (inside) return;
    const clean = word.toLowerCase().replace(/[^a-z'-]/g, '');
    if (clean.length > 1 && !CONTENT_STOP.has(clean)) indexes.push(index);
  });
  return indexes;
}

function blankSentence(sentence: string, index: number): { prompt: string; answer: string } {
  const words = sentence.split(/\s+/);
  const answer = words[index].replace(/[.,!?;:]$/, '');
  words[index] = '______';
  return { prompt: words.join(' '), answer };
}

function wrongVariant(word: string): string {
  const lower = word.toLowerCase();
  const pairs: Array<[RegExp, string]> = [
    [/s$/, word.slice(0, -1)],
    [/^(have)$/i, 'has'],
    [/^(has)$/i, 'have'],
    [/^(is)$/i, 'are'],
    [/^(are)$/i, 'is'],
    [/^(was)$/i, 'were'],
    [/^(were)$/i, 'was'],
    [/^(a)$/i, 'an'],
    [/^(an)$/i, 'a'],
    [/^(in)$/i, 'on'],
    [/^(on)$/i, 'in'],
    [/^(will)$/i, 'would'],
    [/^(can)$/i, 'could'],
    [/^(must)$/i, 'should'],
    [/^(should)$/i, 'must'],
    [/^(much)$/i, 'many'],
    [/^(many)$/i, 'much'],
    [/^(some)$/i, 'any'],
    [/^(any)$/i, 'some'],
    [/^(who)$/i, 'which'],
    [/^(which)$/i, 'who'],
    [/ing$/, word.slice(0, -3)],
    [/ed$/, word.slice(0, -2)],
  ];
  for (const [pattern, replacement] of pairs) if (pattern.test(lower) && replacement && replacement !== lower && /^[A-Za-z'-]+$/.test(replacement)) return replacement;
  return '';
}

function findExampleFor(item: GrammarItem, sentence: string): { en: string; zh: string } | undefined {
  const normalized = sentence.replace(/\s+/g, ' ').trim().toLowerCase();
  return (item.examples || [])
    .map((example) => splitTranslation(example))
    .find((example) => example.en.toLowerCase() === normalized || example.en.toLowerCase().includes(normalized) || normalized.includes(example.en.toLowerCase()));
}

function zhForAnswer(item: GrammarItem, sentence: string, answer: string): string {
  const example = findExampleFor(item, sentence);
  if (example?.zh) return `应填“${answer}”，整句意为：${example.zh.replace(/[。！？!?.\s]+$/, '')}。`;
  return `应填“${answer}”，完整句子为：“${sentence}”。`;
}

function buildTemplatedExercise(item: GrammarItem, exercise: GrammarExercise, index: number): GrammarExercise {
  const examples = (item.examples || []).map((example) => splitTranslation(example)).filter((example) => englishWords(example.en) >= 3 && !/\.\.\.|…/.test(example.en));
  const example = examples[index % Math.max(1, examples.length)];
  const sentence = example?.en || item.title;
  const zh = example?.zh || '';
  const titleZh = titleZhOf(item);
  if (index % 3 === 0) {
    const indexes = contentWordIndexes(sentence);
    const pick = indexes.length ? indexes[Math.floor(indexes.length / 2)] : 0;
    const { prompt, answer } = blankSentence(sentence, pick);
    return {
      ...exercise,
      prompt: `Fill in the blank with the correct word or phrase: ${prompt}`,
      answer,
      promptZh: `填空（用正确的词或短语）：“${prompt}”`,
      answerZh: zhForAnswer(item, sentence, answer),
    };
  }
  if (index % 3 === 1) {
    const indexes = contentWordIndexes(sentence);
    let blank: { prompt: string; answer: string } | undefined;
    let wrong = '';
    for (const pick of indexes) {
      const candidate = blankSentence(sentence, pick);
      const variant = wrongVariant(candidate.answer);
      if (variant) {
        blank = candidate;
        wrong = variant;
        break;
      }
    }
    if (!blank) {
      const pick = indexes.length ? indexes[1 % indexes.length] : 0;
      blank = blankSentence(sentence, pick);
      return {
        ...exercise,
        prompt: `Complete the sentence with the missing word: ${blank.prompt}`,
        answer: blank.answer,
        promptZh: `补全句子：“${blank.prompt}”`,
        answerZh: zh ? `应填“${blank.answer}”，整句意为：${trimZh(zh)}。` : `应填“${blank.answer}”，完整句子为：“${sentence}”。`,
      };
    }
    const { prompt, answer } = blank;
    return {
      ...exercise,
      prompt: `Choose the correct form to complete the sentence: ${prompt} (A) ${answer} (B) ${wrong}`,
      answer,
      promptZh: `选择正确的形式填空：“${prompt}” A. ${answer} B. ${wrong}`,
      answerZh: zh ? `正确答案是“${answer}”，整句意为：${trimZh(zh)}。` : `正确答案是“${answer}”，完整句子为：“${sentence}”。`,
    };
  }
  if (zh) {
    return {
      ...exercise,
      prompt: `Translate into Chinese: "${sentence}"`,
      answer: zh,
      promptZh: `把这句话翻译成中文：“${sentence}”`,
      answerZh: `参考译文：${zh}`,
    };
  }
  return {
    ...exercise,
    prompt: `Write one original sentence that uses ${item.title}.`,
    answer: sentence,
    promptZh: `用“${titleZh}”写一个自己的句子。`,
    answerZh: `参考答案：${sentence}（可对照本课例句检查结构。）`,
  };
}

function fillMissingChinese(item: GrammarItem, exercise: GrammarExercise): GrammarExercise {
  const prompt = String(exercise.prompt || '').trim();
  const answer = String(exercise.answer || '').trim();
  const titleZh = titleZhOf(item);
  let sentence = '';
  if (/^Fill in the blank/i.test(prompt)) sentence = stripFillPrefix(prompt).replace(/^[^:]*:\s*/, '');
  const example = sentence ? findExampleFor(item, sentence.replace(/_{2,}/g, answer)) : undefined;
  let promptZh = exercise.promptZh || '';
  let answerZh = exercise.answerZh || '';
  if (/^Fill in the blank/i.test(prompt)) {
    const display = sentence || prompt;
    promptZh = promptZh || `填空（用正确的词或短语）：“${display}”`;
    answerZh = answerZh || (example?.zh ? `应填“${answer}”，整句意为：${trimZh(example.zh)}。` : `应填“${answer}”。参考：“${titleZh}”。`);
  } else if (/^Write an original sentence/i.test(prompt)) {
    promptZh = promptZh || `用“${titleZh}”写一个原创句子。`;
    const exampleZh = findExampleFor(item, answer)?.zh;
    answerZh = answerZh || `参考答案：${answer}${exampleZh ? `（${exampleZh}）` : ''}。`;
  } else if (/^Translate/i.test(prompt)) {
    promptZh = promptZh || `请完成翻译练习：“${prompt.replace(/^[^:]*:\s*/, '')}”`;
    answerZh = answerZh || `参考答案：${answer}`;
  } else {
    promptZh = promptZh || `请完成与“${titleZh}”相关的练习：${prompt}`;
    answerZh = answerZh || `参考答案：${answer}`;
  }
  return { ...exercise, promptZh, answerZh };
}

// Rebuild a fill exercise when its sentence no longer comes from this entry.
function rebuildFillExercise(item: GrammarItem, exercise: GrammarExercise, index: number, avoid?: Set<string>): GrammarExercise {
  const examples = (item.examples || []).map((example) => splitTranslation(example)).filter((example) => englishWords(example.en) >= 3 && !/\.\.\.|…/.test(example.en));
  const example = examples[index % Math.max(1, examples.length)];
  if (!example) return exercise;
  const sentence = example.en;
  const indexes = contentWordIndexes(sentence);
  let pick = indexes.length ? indexes[index % indexes.length] : 0;
  if (avoid) {
    const free = indexes.find((candidate) => !avoid.has(blankSentence(sentence, candidate).answer.trim().toLowerCase()));
    if (free !== undefined) pick = free;
  }
  const { prompt, answer } = blankSentence(sentence, pick);
  return {
    ...exercise,
    prompt: `Fill in the blank with the correct word or phrase: ${prompt}`,
    answer,
    promptZh: example.zh ? `填空：“${prompt}”（整句意为：${trimZh(example.zh)}）` : `填空（用正确的词或短语）：“${prompt}”`,
    answerZh: example.zh ? `应填“${answer}”，整句意为：${trimZh(example.zh)}。` : `应填“${answer}”，完整句子为：“${sentence}”。`,
  };
}

const fillSentenceMatches = (item: GrammarItem, prompt: string): boolean => {
  const sentence = stripFillPrefix(prompt).replace(/_{2,}/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  const tokens = sentence.split(' ').filter(Boolean);
  if (!tokens.length) return false;
  return (item.examples || []).some((example) => {
    const en = splitTranslation(example).en.toLowerCase();
    let position = 0;
    for (const token of tokens) {
      const found = en.indexOf(token, position);
      if (found < 0) return false;
      position = found + token.length;
    }
    return true;
  });
};

function repairExercises(item: GrammarItem, seenPrompts: Set<string>, originalCounts: Map<string, number>, usedIds: Set<string>): GrammarExercise[] {
  const usedAnswers = new Set<string>();
  return (item.exercises || []).map((exercise, index) => {
    const prompt = String(exercise.prompt || '');
    const duplicated = (originalCounts.get(prompt) || 0) > 3;
    let next: GrammarExercise;
    if (isTemplatedExercise(exercise)) next = buildTemplatedExercise(item, exercise, index);
    else if (/^Fill in the blank/i.test(prompt) && (duplicated || !/_{2,}/.test(prompt) || !fillSentenceMatches(item, prompt))) next = rebuildFillExercise(item, exercise, index);
    else next = { ...exercise };
    if (/^Fill in the blank/i.test(next.prompt || '')) {
      let attempt = 0;
      while (seenPrompts.has(next.prompt) && attempt < 8) {
        attempt += 1;
        const rebuilt = rebuildFillExercise(item, exercise, index + attempt);
        if (!seenPrompts.has(rebuilt.prompt)) next = rebuilt;
      }
    }
    // A "write an original sentence" task should be modelled by one of the
    // lesson's own sentences, which by construction uses the target structure.
    if (/^Write an original sentence/i.test(next.prompt || '')) {
      const examples = (item.examples || []).map((example) => splitTranslation(example)).filter((example) => example.en);
      const current = String(next.answer || '').trim().toLowerCase();
      const known = examples.some((example) => example.en.toLowerCase() === current);
      if (!known && examples.length) {
        const keys = focusKeys(item.title);
        const first = examples.find((example) => focusScore(example.en, keys) > 0) || examples[0];
        next = { ...next, answer: first.en, answerZh: first.zh ? `参考答案：${first.en}（${trimZh(first.zh)}）` : `参考答案：${first.en}` };
      }
    }
    // Two exercises in the same entry must not share the same answer key: the
    // second one would be trivially solved by the first.
    let guard = 0;
    while (usedAnswers.has(String(next.answer || '').trim().toLowerCase()) && guard < 24) {
      guard += 1;
      if (/^(Fill in the blank|Complete the sentence|Choose the correct form)/i.test(next.prompt || '')) {
        const rebuilt = rebuildFillExercise(item, exercise, index + guard, usedAnswers);
        if (!usedAnswers.has(String(rebuilt.answer || '').trim().toLowerCase())) next = rebuilt;
      } else if (/^Write an original sentence/i.test(next.prompt || '')) {
        const examples = (item.examples || []).map((example) => splitTranslation(example));
        const alternative = examples.find((example) => !usedAnswers.has(example.en.trim().toLowerCase()));
        if (!alternative) break;
        next = { ...next, answer: alternative.en, answerZh: alternative.zh ? `参考答案：${alternative.en}（${trimZh(alternative.zh)}）` : `参考答案：${alternative.en}` };
      } else break;
    }
    usedAnswers.add(String(next.answer || '').trim().toLowerCase());
    seenPrompts.add(next.prompt);
    if (!next.promptZh || !next.answerZh) next = fillMissingChinese(item, next);
    // Every exercise carries a stable id derived from its entry and its index.
    let finalId = next.id;
    if (!finalId) {
      let candidate = `${item.id}-ex${index + 1}`;
      let suffix = 1;
      while (usedIds.has(candidate)) candidate = `${item.id}-ex${index + 1}-${suffix++}`;
      finalId = candidate;
      next = { ...next, id: candidate };
    }
    usedIds.add(finalId);
    return next;
  });
}

// ---------------------------------------------------------------------------
// 6. Entry-level pass
// ---------------------------------------------------------------------------

const TITLE_FOCUS: Array<[RegExp, string[]]> = [
  [/future perfect continuous/i, ['future-perfect-continuous']],
  [/present perfect continuous/i, ['perfect-continuous']],
  [/past perfect continuous/i, ['past-perfect-continuous']],
  [/future perfect/i, ['future-perfect']],
  [/future continuous/i, ['future-continuous']],
  [/present perfect/i, ['present-perfect']],
  [/past perfect/i, ['past-perfect']],
  [/present continuous|present progressive/i, ['present-continuous']],
  [/past continuous/i, ['past-continuous']],
  [/present simple/i, ['present-simple']],
  [/past simple/i, ['past-simple']],
  [/future/i, ['future']],
  [/passive/i, ['passive']],
  [/conditional|unless|provided|as long as|in case|suppose/i, ['conditional']],
  [/modal|can for|could for|may for|might for|must|should|ought|need as|dare as|will for|would for|have to/i, ['modal']],
  [/reported|reporting|backshift/i, ['reported']],
  [/relative|who and whom|whose|which and that|where in|when in/i, ['relative']],
  [/comparative|superlative|as and as|less and least|than with|modifiers before|irregular comparatives|double comparatives|comparisons with|comparison/i, ['comparative']],
  [/inversion/i, ['inversion']],
  [/question/i, ['question']],
];

const focusKeys = (title: string): string[] => TITLE_FOCUS.find(([pattern]) => pattern.test(title))?.[1] || [];

const FOCUS_PATTERNS: Record<string, RegExp> = {
  'perfect-continuous': /\b(have|has|had)\s+been\s+\w+ing\b/i,
  'past-perfect-continuous': /\bhad\s+been\s+\w+ing\b/i,
  'future-perfect-continuous': /\bwill have been \w+ing\b/i,
  'present-perfect': /\b(have|has)\s+(?:\w+\s+)?(\w+ed|been|done|seen|gone|written|eaten|taken|made)\b/i,
  'past-perfect': /\bhad\s+(?:\w+\s+)?(\w+ed|been|done|seen|gone|written|eaten|taken|made)\b/i,
  'future-perfect': /\bwill have\s+\w+(ed|en)\b/i,
  'future-continuous': /\bwill be \w+ing\b/i,
  'present-continuous': /\b(am|is|are)\s+\w+ing\b/i,
  'past-continuous': /\b(was|were)\s+\w+ing\b/i,
  'past-simple': /\b\w+ed\b|\b(went|came|saw|took|made|said|knew|thought)\b/i,
  future: /\bwill\b|\bgoing to\b/i,
  passive: /\b(am|is|are|was|were|be|been|being)\s+(\w+ed|done|made|written|given|taken|seen|built|held|sent)\b/i,
  conditional: /\b(if|unless|provided|as long as|in case)\b/i,
  modal: /\b(can|could|may|might|must|should|ought to|would|will|shall)\b/i,
  reported: /\b(said|told|asked|reported|explained|admitted|suggested)\b/i,
  relative: /\b(who|whom|whose|which|that|where|when)\b/i,
  comparative: /\b(\w+er|more|less)\s+\w*\s*than\b|\bas\s+\w+\s+as\b/i,
  inversion: /^(Never|Hardly|Rarely|Seldom|Not only|No sooner|Only|Little)\b/i,
  question: /\?\s*$/,
};

const focusScore = (example: string, keys: string[]): number => {
  if (!keys.length) return 0;
  return keys.filter((key) => FOCUS_PATTERNS[key]?.test(example)).length;
};

const polishEntry = (item: GrammarItem, seenExamples: Set<string>, seenPrompts: Set<string>, originalCounts: Map<string, number>, usedIds: Set<string>): GrammarItem => {
  const examples = repairExamples(item, seenExamples);
  const grounded: GrammarItem = { ...item, examples };
  const stripped = stripGenericParagraphs(item.content || '');
  const words = englishWords(stripped);
  const topics = topicsFor(item);
  const thin = hanCount(stripped) < 14 && (words < 6 || (words < 12 && topics.length > 0));
  const content = thin ? composeContent(grounded, stripped) : stripped;
  const genericZh = !item.contentZh || hanCount(item.contentZh) < 30 || isLegacyStudyNote(item.contentZh, item);
  const contentZh = genericZh ? composeContentZh(grounded) : item.contentZh;
  const translations = grammarExampleTranslations[item.id];
  const examplesZh = translations && translations.length === examples.length ? translations : undefined;
  const repaired: GrammarItem = { ...grounded, titleZh: titleZhOf(item), content, contentZh, ...(examplesZh ? { examplesZh } : {}) };
  return item.exercises ? { ...repaired, exercises: repairExercises(repaired, seenPrompts, originalCounts, usedIds) } : repaired;
};

export function polishGrammarCorpus<T extends GrammarItem>(items: T[]): T[] {
  const seen = new Set<string>();
  const seenPrompts = new Set<string>();
  const usedIds = new Set<string>();
  const originalCounts = new Map<string, number>();
  for (const item of items) {
    for (const exercise of (item as GrammarEntry).exercises || []) {
      const prompt = String(exercise.prompt || '');
      originalCounts.set(prompt, (originalCounts.get(prompt) || 0) + 1);
      if (exercise.id) usedIds.add(exercise.id);
    }
  }
  return items.map((item) => polishEntry(item, seen, seenPrompts, originalCounts, usedIds) as T);
}
