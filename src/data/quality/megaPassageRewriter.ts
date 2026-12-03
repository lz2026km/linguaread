// The 176 passages in `mega-passages-2.ts` were assembled from six shared
// template paragraphs and a fixed five-question frame. This module rewrites
// those families with an authored variant corpus keyed to the passage id, so
// neighbouring passages no longer share a body. Cloze items are rebuilt from
// the passage itself instead of the "A careful discussion of X must take Y into
// account" template.

import type { ReadingComprehension, ReadingComprehensionQuestion, FillInBlankQuestion } from '../reading/readingComprehensions';
import { hashText } from './paragraphVariants';

interface Pair { en: string; zh: string; }

const OPENING: Pair[] = [
  {
    en: '{topic} enters ordinary conversation through a concrete problem rather than an abstract definition. Someone notices a cost, a change, or a repeated inconvenience, and the question expands from there. This passage begins with that everyday entry point, then widens the frame to show which evidence matters and which choices follow.',
    zh: '{{topic}}往往通过一个具体问题进入日常谈话，而不是从抽象定义开始。有人注意到一项成本、一种变化或反复出现的不便，问题便由此展开。本文从这个日常入口出发，再拓宽视野，说明哪些证据重要、哪些选择随之而来。',
  },
  {
    en: 'Most readers first meet {topic} at the moment a familiar routine stops working. The first explanation is usually simple, and it is usually incomplete. A closer look shows that several forces interact: habit, cost, context, and the expectations of other people. The pages below separate those forces instead of folding them into a single slogan.',
    zh: '多数读者第一次接触{{topic}}，是在熟悉的日常突然失灵的时候。最初的解释往往简单，也往往不完整。再仔细看会发现，多种力量在相互作用：习惯、成本、语境以及他人的期待。下文把这些力量分开讨论，而不是把它们折成一句口号。',
  },
  {
    en: 'The case for studying {topic} does not depend on exotic examples. It rests on ordinary decisions that people make repeatedly, often without noticing the assumptions behind them. Once those assumptions are named, the subject becomes both more practical and more interesting. The aim here is to make the familiar strange enough to examine clearly.',
    zh: '研究{{topic}}的理由并不依赖离奇的例子，而在于人们反复做出的普通决定，这些决定背后常常藏着未被注意的假设。一旦把假设说清楚，这个主题既更实用，也更有趣。本文的目的正是让熟悉的事物变得足够陌生，从而能够被看清。',
  },
  {
    en: '{topic} is easy to describe badly. A short definition can sound confident while leaving out the conditions that make it true. This passage therefore moves slowly: it introduces one term at a time, tests each claim against an example, and marks the point where the evidence becomes thinner. That method is slower than a list of facts, but it is more useful afterwards.',
    zh: '{{topic}}很容易被描述得很糟。一个简短定义听起来自信，却可能遗漏使它成立的条件。因此本文放慢速度：每次引入一个术语，用例子检验每项主张，并标出证据变得薄弱的地方。这种方法比罗列事实慢，但事后更有用。',
  },
  {
    en: 'A useful way into {topic} is to ask who benefits and who pays. The answer is rarely uniform. A change that saves time for one group may transfer effort to another; a rule that protects some people may constrain others. Keeping both sides in view does not make the subject confusing. It makes the description honest and the eventual recommendation more defensible.',
    zh: '进入{{topic}}的一个有用方式，是追问谁受益、谁付出。答案很少整齐划一。节省一部分人时间的变化，可能把负担转给另一部分人；保护某些人的规则，也可能限制另一些人。同时看见双方不会让主题混乱，反而让描述更诚实，让最终建议更站得住脚。',
  },
  {
    en: 'Behind every confident statement about {topic} sits a measurement, a definition, or a value judgement. Often all three are present at once. Separating them is the first task of a careful reader. Once the parts are visible, agreement becomes easier to locate and disagreement becomes more precise, which is exactly what a productive discussion needs.',
    zh: '每一句关于{{topic}}的自信陈述背后，都藏着一次测量、一个定义或一种价值判断，三者常常同时出现。把它们分开，是细心读者的第一项任务。部分一旦清楚，共识更容易定位，分歧也更精确，而这正是有效讨论所需要的。',
  },
];

const CORE: Pair[] = [
  {
    en: 'In a serious discussion of {topic}, context carries as much weight as the headline fact. The same detail can look encouraging in one setting and worrying in another, because the surrounding conditions differ. A reliable account therefore states those conditions before drawing a conclusion, and it tells the reader what would have to change for the conclusion to fail.',
    zh: '认真讨论{{topic}}时，语境与醒目事实同等重要。同一细节在一种情境中可能令人鼓舞，在另一种情境中却令人担忧，因为周围条件不同。因此可靠的叙述会先说明条件，再下结论，并告诉读者：什么变化会使该结论失效。',
  },
  {
    en: '{topic} rewards the reader who separates observation from interpretation. An observation can be checked by looking again; an interpretation depends on a framework that may or may not be shared. Confusing the two produces arguments that feel factual while quietly importing a point of view. Naming the framework is not a distraction from the subject; it is part of explaining it well.',
    zh: '{{topic}}会回报那些把观察与解释分开的读者。观察可以再看一遍来核对；解释则依赖一个未必被共享的框架。把两者混为一谈，会产生看似事实、实则悄悄引入立场的论证。点明框架并非偏离主题，而是把主题解释清楚的一部分。',
  },
  {
    en: 'A single example of {topic} can illustrate a principle, but it cannot prove that the principle always holds. The useful question is what the example leaves out. Was it chosen because it is typical, or because it is dramatic? Would a smaller, quieter case tell the same story? Asking these questions turns an anecdote into evidence rather than a substitute for it.',
    zh: '{{topic}}的单个例子可以说明一条原则，却不能证明它始终成立。有用的问题是：这个例子遗漏了什么？它是因为典型而被选中，还是因为戏剧性？一个更小、更平常的案例是否讲述同样的故事？这些问题把一个轶事变成证据，而不是证据的替代品。',
  },
  {
    en: 'The vocabulary of {topic} shapes what people notice. A term that sounds neutral may bundle several assumptions together, and a distinction that seems pedantic may later prevent a costly misunderstanding. For that reason, definitions deserve time. A reader who can say exactly what a word covers, and what it excludes, is already ahead of one who merely repeats it fluently.',
    zh: '{{topic}}的词汇会影响人们注意到什么。一个听起来中性的术语，可能把若干假设捆在一起；一个看似学究式的区分，日后也许能避免代价高昂的误解。因此，定义值得花时间。能准确说清一个词涵盖什么、排除什么的读者，已经胜过只会流利重复它的人。',
  },
  {
    en: 'Interest in {topic} grows because the subject sits at the meeting point of several concerns. Cost, fairness, habit, and evidence all press on the same decision, and each speaks a different language. The task is not to let one language silence the others, but to translate between them. That translation is difficult, and it is the reason the topic remains worth discussing.',
    zh: '人们对{{topic}}的兴趣之所以增长，是因为它处在多种关切的交汇处。成本、公平、习惯和证据同时作用于同一个决定，而各自说着不同的语言。任务不是让一种语言压过其他语言，而是在它们之间翻译。这种翻译很难，也正是该主题仍值得讨论的原因。',
  },
  {
    en: '{topic} becomes clearer when the reader distinguishes a trend from a cause. Two things can rise together without one producing the other, and a pattern observed over a short period may reverse over a longer one. Careful writers say how much time their evidence covers. Careful readers ask the same question before accepting a confident explanation.',
    zh: '当读者区分趋势与原因时，{{topic}}会变得更清楚。两件事可以同时上升，却并非一件导致另一件；短期观察到的模式，长期也可能反转。谨慎的作者会说明证据覆盖多长时间；谨慎的读者在接受自信解释之前，也会问同样的问题。',
  },
];

const THREE_IDEAS: Pair[] = [
  {
    en: 'Three ideas organise the discussion. First, {t1} shapes how the problem is described. Second, {t2} changes what is possible in practice. Third, {t3} connects the topic to wider decisions people make each week. The three are not a checklist; they interact, and the interaction is where most of the difficulty lies.',
    zh: '三个观点组织起讨论。首先，{{t1}}影响问题被描述的方式。其次，{{t2}}改变实践中可行的做法。第三，{{t3}}把主题与人们每周做出的更广泛决定联系起来。三者不是清单，而是相互作用，困难多半正藏在这种相互作用中。',
  },
  {
    en: 'It helps to hold three threads together. {t1} sets the terms of the debate, {t2} determines which options are realistic, and {t3} explains why the outcome matters beyond the immediate case. Readers who follow only one thread often reach a tidy conclusion that the other two would qualify.',
    zh: '把三条线索放在一起会更有帮助。{{t1}}设定争论的术语，{{t2}}决定哪些选择现实可行，{{t3}}解释结果为何超出眼前案例而具有意义。只跟随一条线索的读者，常会得出整洁结论，而另外两条线索会对此作出限定。',
  },
  {
    en: 'The subject can be approached through {t1}, {t2}, and {t3}. Each opens a different door. {t1} reveals the assumptions in ordinary language; {t2} shows where practice departs from theory; {t3} links the case to a broader pattern. A complete account moves between the three rather than choosing a favourite.',
    zh: '这个主题可以通过{{t1}}、{{t2}}和{{t3}}进入，每一扇门都通向不同房间。{{t1}}揭示日常语言中的假设；{{t2}}显示实践与理论的偏离；{{t3}}把案例与更广泛的模式联系起来。完整的叙述会在三者之间移动，而不是偏爱其中一个。',
  },
  {
    en: 'Begin with {t1}, because it controls how the question is framed. Then examine {t2}, which shows what can actually be done. Finally connect both to {t3}, the wider consequence that makes the subject matter to people who are not specialists. Skipping the last step produces a technically correct answer that changes nothing.',
    zh: '先从{{t1}}开始，因为它控制问题的提法。然后考察{{t2}}，它显示实际能做什么。最后把两者与{{t3}}联系起来，也就是让非专业人士也关心该主题的更广泛后果。跳过最后一步，只会得到技术正确却不改变任何事的答案。',
  },
];

const EVIDENCE: Pair[] = [
  {
    en: 'Evidence about {topic} arrives from several directions, and the directions rarely agree completely. Long-term observation reveals slow changes that a single afternoon would miss. Interviews add detail that statistics flatten. A document can preserve a decision that nobody thought to explain. When the sources converge, a cautious conclusion becomes reasonable.',
    zh: '关于{{topic}}的证据来自多个方向，而这些方向很少完全一致。长期观察揭示单个下午会错过的缓慢变化；访谈补充统计数字抹平的细节；文件保存下无人想到要解释的决定。当来源趋于一致时，谨慎的结论才变得合理。',
  },
  {
    en: 'The strongest studies of {topic} compare more than one method. A survey can show how common a belief is, but not why people hold it. An interview can explain the reason, but not how typical it is. Combining the two corrects each method’s blind spot. That combination is more work, and it is also the difference between a suggestive finding and a usable one.',
    zh: '关于{{topic}}最有力的研究会比较不止一种方法。问卷调查能显示某种看法有多普遍，却不能说明人们为何持有它；访谈能解释原因，却不能说明它有多典型。把两者结合，可以纠正各自的盲点。这更费力，也正是提示性发现与可用发现之间的差别。',
  },
  {
    en: 'Not all evidence about {topic} deserves equal weight. Anecdotes are memorable, but memory selects the unusual case. Official statistics cover large groups, yet they depend on categories that may hide important differences. The careful reader asks who collected the evidence, for what purpose, and what the collection method made easy to see or easy to miss.',
    zh: '关于{{topic}}的证据并非同等重要。轶事令人难忘，但记忆会挑选不寻常的案例；官方统计覆盖大量人群，却依赖可能掩盖重要差异的分类。细心的读者会追问：证据由谁收集、出于什么目的、收集方法让什么容易看见、又让什么容易被遗漏。',
  },
  {
    en: 'When two sources disagree about {topic}, the disagreement is often more informative than either source alone. It may reveal a difference in definition, in time scale, or in what each source was designed to measure. Treating the conflict as a puzzle rather than a scandal is the first step toward a better account.',
    zh: '当两个来源对{{topic}}说法不一时，分歧往往比任一来源单独提供的信息更多。它可能暴露定义、时间尺度或测量目标的差异。把冲突当作谜题而非丑闻，才是走向更好叙述的第一步。',
  },
];

const ENDING: Pair[] = [
  {
    en: 'In the end, {topic} is best approached as a set of connected choices rather than a single fact to memorise. A reader who leaves with one clear example, one useful distinction, and one open question has gained more than a reader who leaves with a list. The test of understanding is whether the idea can be used in a situation the text never mentions.',
    zh: '归根结底，{{topic}}更适合被理解为一组相互关联的选择，而不是一个需要记住的孤立事实。带走一个清晰例子、一个有用区分和一个开放问题的读者，收获超过只带走清单的读者。理解的检验标准，是能否在文中从未提及的情境里使用这个观点。',
  },
  {
    en: 'The purpose of this passage has been to give {topic} a shape that can be remembered and tested. That shape is not a final answer. It is a set of handles: terms to name the parts, examples to check them against, and questions to ask when a new case appears. Handles are useful precisely because the next case will not look exactly like this one.',
    zh: '本文的目的是让{{topic}}具有可被记忆、可被检验的形状。这个形状不是最终答案，而是一组把手：用来命名各部分的术语、用来核对的例子，以及遇到新案例时要提出的问题。把手之所以有用，正是因为下一个案例不会与眼前这个完全相同。',
  },
  {
    en: 'A careful reader should now be able to do three things with {topic}: describe it without jargon, identify the evidence that supports a claim, and say where that evidence stops. Those abilities matter more than a polished definition. They can be carried into a new article, a workplace decision, or a conversation where somebody else is confidently wrong.',
    zh: '细心的读者现在应能用{{topic}}做三件事：不用术语地描述它，指出支持某项主张的证据，并说明证据止于何处。这些能力比漂亮的定义更重要，因为它们可以被带进一篇新文章、一个工作决定，或一场有人自信却错误的对话。',
  },
  {
    en: 'What remains after the details fade is a habit of reading: notice the claim, ask what supports it, and check whether the conclusion travels beyond the original example. {topic} provides good practice for that habit because it looks simple at first and becomes more textured on every pass. That is not a defect. It is a sign that the subject is real.',
    zh: '细节淡去之后留下的，是一种阅读习惯：注意主张，追问支撑它的证据，并检查结论能否超出原例。{{topic}}为这种习惯提供了良好练习，因为它初看简单，每读一遍却更有层次。这不是缺陷，而是主题真实的标志。',
  },
];

const QUESTION_STEMS: Record<string, Pair[]> = {
  subject: [
    { en: 'What is this passage mainly about?', zh: '这篇文章主要讲了什么？' },
    { en: 'Which topic does the passage develop?', zh: '文章展开论述的是哪个主题？' },
    { en: 'What central question does the passage address?', zh: '文章讨论的中心问题是什么？' },
    { en: 'Which subject connects all of the paragraphs?', zh: '哪个主题贯穿所有段落？' },
    { en: 'What is the writer’s main subject here?', zh: '作者在这里的主要话题是什么？' },
    { en: 'Which heading best captures the passage?', zh: '哪个标题最能概括全文？' },
  ],
  meaning: [
    { en: 'In the passage, what does “{word}” most likely mean?', zh: '文中“{{word}}”最可能是什么意思？' },
    { en: 'The word “{word}” is closest in meaning to:', zh: '单词“{{word}}”最接近的意思是：' },
    { en: 'Which gloss best fits “{word}” as it is used here?', zh: '哪个释义最符合文中“{{word}}”的用法？' },
    { en: 'What does the writer mean by “{word}”?', zh: '作者用“{{word}}”表达什么意思？' },
    { en: 'Choose the best meaning for “{word}” in context.', zh: '选择“{{word}}”在语境中最合适的含义。' },
  ],
  supported: [
    { en: 'Which statement is supported by the passage?', zh: '哪项陈述得到文章支持？' },
    { en: 'Which detail can be found in the text?', zh: '哪个细节可以在文中找到？' },
    { en: 'Which sentence is consistent with the passage?', zh: '哪句话与文章内容一致？' },
    { en: 'Which claim does the writer actually make?', zh: '作者实际提出了哪项主张？' },
    { en: 'Which option restates a point from the passage?', zh: '哪个选项复述了文中的观点？' },
  ],
  purpose: [
    { en: 'Why did the writer produce this passage?', zh: '作者为什么写这篇文章？' },
    { en: 'What is the writer’s main purpose?', zh: '作者的主要目的是什么？' },
    { en: 'The passage is written mainly to:', zh: '这篇文章主要为了：' },
    { en: 'What does the writer hope the reader will do?', zh: '作者希望读者做什么？' },
    { en: 'Which description best fits the passage’s purpose?', zh: '哪种描述最符合本文目的？' },
  ],
  inference: [
    { en: 'What can be inferred about {topic} from the passage?', zh: '从文章中可以推断出关于{{topic}}的什么？' },
    { en: 'Which conclusion does the passage suggest without stating directly?', zh: '文章暗示但没有直接说明哪个结论？' },
    { en: 'What does the writer imply about {topic}?', zh: '作者对{{topic}}暗示了什么？' },
    { en: 'Which expectation is reasonable after reading the passage?', zh: '读完后，哪种预期是合理的？' },
    { en: 'What would the writer probably say about a new case of {topic}?', zh: '作者可能会如何评论{{topic}}的一个新案例？' },
  ],
};

const CLOZE_PATTERNS: Array<{ en: string; zh: string }> = [
  { en: 'The passage treats {term} as one of the conditions that shape {topic}.', zh: '文章把{{term}}视为影响{{topic}}的条件之一。' },
  { en: 'According to the passage, {topic} cannot be explained without attention to {term}.', zh: '根据文章，讨论{{topic}}时不能忽视{{term}}。' },
  { en: 'The writer uses {term} to connect the example with the wider argument about {topic}.', zh: '作者用{{term}}把例子与关于{{topic}}的更广泛论证联系起来。' },
  { en: 'A careful account of {topic} gives {term} a specific role rather than a vague mention.', zh: '对{{topic}}的细致叙述会给{{term}}一个具体角色，而不是笼统提及。' },
  { en: 'The discussion of {topic} becomes clearer once {term} is defined.', zh: '一旦界定{{term}}，关于{{topic}}的讨论就更清楚。' },
  { en: 'Readers should notice how {term} changes the practical meaning of {topic}.', zh: '读者应注意{{term}}如何改变{{topic}}的实际含义。' },
];

const fill = (text: string, values: Record<string, string>, braces = false): string => {
  const pattern = braces ? /\{\{(\w+)\}\}/g : /\{(\w+)\}/g;
  return text.replace(pattern, (_, key: string) => values[key] || '');
};

const topicOf = (item: ReadingComprehension): string =>
  item.title.replace(/\s*[—–-]\s*Passage\s*\d+.*$/i, '').trim();

const termsOf = (item: ReadingComprehension, passage: string): string[] => {
  const fromVocab = (item.vocabulary || []).map((entry) => entry.word);
  const three = passage.match(/First,\s+([A-Za-z][\w-]*).*?Second,\s+([A-Za-z][\w-]*).*?Third,\s+([A-Za-z][\w-]*)/s);
  const extracted = three ? [three[1], three[2], three[3]] : [];
  const fallback = (passage.toLowerCase().match(/\b[a-z][a-z-]{4,}\b/g) || [])
    .filter((word) => !['about', 'which', 'their', 'there', 'these', 'those', 'would', 'could', 'first', 'second', 'third', 'passage', 'reader', 'topic'].includes(word));
  return [...new Set([...fromVocab, ...extracted, ...fallback])].slice(0, 5);
};

const choose = <T,>(bank: T[], seed: number): T => bank[seed % bank.length];

const rewritePassage = (item: ReadingComprehension): { passage: string; passageZh: string; topic: string; terms: string[] } => {
  const topic = topicOf(item);
  const terms = termsOf(item, item.passage);
  const selected = {
    opening: choose(OPENING, hashText(`${item.id}|open`)),
    core: choose(CORE, hashText(`${item.id}|core`)),
    three: choose(THREE_IDEAS, hashText(`${item.id}|three`)),
    evidence: choose(EVIDENCE, hashText(`${item.id}|evidence`)),
    ending: choose(ENDING, hashText(`${item.id}|end`)),
  };
  const values = { topic, t1: terms[0] || 'context', t2: terms[1] || 'practice', t3: terms[2] || 'evidence' };
  const zhValues = { topic, t1: terms[0] || '语境', t2: terms[1] || '实践', t3: terms[2] || '证据' };

  const rewriteOne = (paragraph: string, language: 'en' | 'zh'): string => {
    const lower = paragraph.trim();
    const pickPair = (pair: Pair): string => language === 'en'
      ? fill(pair.en, values)
      : fill(pair.zh, zhValues, true);
    let result = paragraph;
    if (/attracts attention because it touches ordinary life/i.test(lower) || /之所以引人关注，是因为它以意想不到的方式触及日常生活/.test(lower)) {
      result = pickPair(selected.opening);
    } else if (/is a subject that rewards careful attention/i.test(lower) || /是一门值得仔细关注的学科/.test(lower)) {
      result = pickPair(selected.core);
    } else if (/Three ideas help organise the topic/i.test(lower) || /三个观点有助于梳理这个主题/.test(lower)) {
      result = pickPair(selected.three);
    } else if (/Evidence for the argument comes from several directions/i.test(lower) || /论证的证据来自多个方向/.test(lower)) {
      result = pickPair(selected.evidence);
    } else if (/is best understood as a set of habits rather than a single fact/i.test(lower) || /更应被理解为一组习惯，而不是一个孤立的事实/.test(lower)) {
      result = pickPair(selected.ending);
    }
    return result;
  };

  const enParagraphs = item.passage.split('\n\n').map((paragraph) => rewriteOne(paragraph, 'en'));
  const zhParagraphs = item.passageZh.split('\n\n').map((paragraph) => rewriteOne(paragraph, 'zh'));
  return {
    passage: enParagraphs.join('\n\n'),
    passageZh: zhParagraphs.join('\n\n'),
    topic,
    terms,
  };
};

const rebuildQuestion = (question: ReadingComprehensionQuestion, index: number, topic: string): ReadingComprehensionQuestion => {
  const seed = hashText(`${question.id}|${index}`);
  const wordMatch = question.question.match(/“([^”]+)”|"([^"]+)"/);
  const word = wordMatch ? (wordMatch[1] || wordMatch[2]) : '';
  const pairFor = (key: keyof typeof QUESTION_STEMS): Pair => choose(QUESTION_STEMS[key], seed);
  let pair: Pair | undefined;
  if (index === 0) pair = pairFor('subject');
  else if (index === 1 && word) pair = pairFor('meaning');
  else if (index === 2) pair = pairFor('supported');
  else if (index === 3) pair = pairFor('purpose');
  else if (index === 4) pair = pairFor('inference');
  if (!pair) return question;
  return {
    ...question,
    question: fill(pair.en, { word, topic }),
    questionZh: fill(pair.zh, { word, topic }, true),
  };
};

const rebuildCloze = (fb: FillInBlankQuestion, passage: string, topic: string, seed: number): FillInBlankQuestion => {
  const term = String(fb.blank || '').trim();
  const sentence = passage.split(/(?<=[.!?])\s+/).find((candidate) => new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(candidate));
  if (sentence && term) {
    const masked = sentence.replace(new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'), '_____');
    return {
      ...fb,
      sentence: masked,
      sentenceZh: `原文：${sentence}`,
      explanation: `The passage reads “${masked}”. “${term}” is the only option that preserves the surrounding meaning.`,
      explanationZh: `原文为“${masked}”。只有“${term}”能保持上下文含义。`,
    };
  }
  const pattern = CLOZE_PATTERNS[seed % CLOZE_PATTERNS.length];
  return {
    ...fb,
    sentence: fill(pattern.en, { term, topic }),
    sentenceZh: fill(pattern.zh, { term, topic }, true),
    explanation: `The passage connects “${term}” with the discussion of ${topic}.`,
    explanationZh: `文章把“${term}”与关于${topic}的讨论联系起来。`,
  };
};

/** Rewrite the shared six-paragraph template used by mega-passages-2. */
export function devariantMegaPassage2(item: ReadingComprehension): ReadingComprehension {
  const rewritten = rewritePassage(item);
  const seed = hashText(item.id);
  return {
    ...item,
    passage: rewritten.passage,
    passageZh: rewritten.passageZh,
    wordCount: (rewritten.passage.match(/[A-Za-z0-9'’-]+/g) || []).length,
    questions: item.questions.map((question, index) => rebuildQuestion(question, index, rewritten.topic)),
    fillInBlanks: item.fillInBlanks.map((fb, index) => rebuildCloze(fb, rewritten.passage, rewritten.topic, seed + index)),
  };
}
