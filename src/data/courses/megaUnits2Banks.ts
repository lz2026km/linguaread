// Authored variant banks for the 249 legacy mega-units-2 entries. The original
// literals share five template families (summary, practice Q3/Q4, vocabulary
// examples and the language-in-use dialogue). This module replaces them at
// module load with topic- and term-specific variants selected by unit index.

export interface Unit2Like {
  id: string;
  title: string;
  titleZh: string;
  contentEn: string;
  contentZh: string;
  wordCount: number;
  vocabulary: Array<{ term: string; meaning: string; example: string }>;
  exercises: Array<{ id: string; prompt: string; answer: string }>;
  answerKey: string[];
  objectives: string[];
}

export const SUMMARY_BANK: string[] = [
  'In the end, {topic} is best understood through the choices people make around it. A reader who remembers one clear example, one useful term, and one open question has gained more than a page of answers. That is the purpose of this unit: to give {topic} a shape that can be tested in ordinary situations.',
  'In the end, the study of {topic} rewards patience more than speed. The evidence may be incomplete, but a careful reader can still separate what is known from what is merely assumed. Carry one example into your next conversation and let it show you where the idea still needs work.',
  'In the end, {topic} looks less like a fixed fact and more like a set of connected habits. The terms you have met are tools, not trophies. Use them in a short answer of your own, and the subject will begin to belong to you rather than to the page.',
  'In the end, {topic} becomes clearer when you explain it to somebody else. A definition repeated from memory is fragile; an example chosen by you is durable. Keep one question about {topic} for later, because the best units finish by opening a door.',
  'In the end, {topic} is a subject that grows with repeated encounters. The first reading gives you a map, the second gives you detail, and your own sentence gives you ownership. That is how a topic moves from the page into everyday language.',
  'In the end, what matters about {topic} is not the number of facts collected but the quality of the questions asked. A careful reader checks the evidence, notices the limits, and keeps a useful example close at hand. Those habits last longer than any single answer.',
  'In the end, {topic} is an invitation to practise judgment. Facts tell you what a situation contains; judgment tells you which detail deserves attention. Take one term from this unit and use it where it genuinely belongs.',
  'In the end, {topic} is best remembered as a small network of ideas. Each term points to another, and each example raises a question about the next. Follow one of those links in your own writing and the network becomes easier to recall.',
  'In the end, the value of {topic} lies in the way it changes how you read the world. A familiar subject becomes interesting again when you notice the assumptions behind it. Keep that habit of noticing, and the next lesson will be easier than this one.',
  'In the end, {topic} asks for a balance between curiosity and caution. Curiosity finds the example; caution checks whether it really supports the claim. Both are needed before an idea can be used with confidence.',
  'In the end, {topic} is learned by doing rather than by watching. The exercises in this unit are small on purpose: each one can be finished, checked, and improved. Repeat that cycle with a new example tomorrow.',
  'In the end, {topic} is a subject with more than one legitimate answer. What matters is whether your answer follows from the evidence and uses the language accurately. A short, well-supported answer is better than a long uncertain one.',
  'In the end, every serious account of {topic} begins with ordinary experience. The examples here are drawn from daily life because that is where language is actually used. Take one of them and make it slightly different; the change will teach you the rule.',
  'In the end, {topic} becomes familiar through a rhythm of reading, noticing, and trying. Skipping the trying stage leaves only a vague recognition. A single accurate sentence written today is worth more than a page copied from the text.',
  'In the end, {topic} is easier to respect when you see how many small decisions sit behind it. The writer chose one example over another and one word over another. Noticing those choices turns you from a reader into a careful user of the language.',
  'In the end, {topic} is a reminder that accuracy and fluency grow together. Accuracy gives your answer a clear shape; fluency lets you produce it without hesitating. Practise both, but celebrate the moments when they meet.',
  'In the end, {topic} can be summarised in a question: what would change if one of its key conditions were different? That question is more useful than a memorised definition because it can be asked again in a new context.',
  'In the end, {topic} leaves you with a small toolkit: a term, an example, and a way of checking evidence. None of them is impressive alone. Together they let you meet an unfamiliar text with a plan instead of a guess.',
  'In the end, {topic} is best studied in company. Another reader will notice a detail you skipped and will question a conclusion you accepted too quickly. Even a brief exchange can reshape your understanding of the whole unit.',
  'In the end, the point of studying {topic} is to become independent of the lesson. The notes will disappear; the habit of forming a clear example will not. Carry that habit into the next subject you meet.',
  'In the end, {topic} resists a one-line definition, and that is precisely why it is worth studying. The examples show the idea from several angles. Choose the angle that helps you most and use it as your starting point.',
  'In the end, {topic} is a subject that rewards the learner who returns to it. Each return reveals a connection that was invisible the first time. A short review next week will do more than another hour of new material today.',
  'In the end, {topic} teaches that clear language is a form of clear thinking. When a sentence about the subject feels awkward, the idea behind it usually needs one more pass. Revise the thought, and the words will follow.',
  'In the end, {topic} is best understood as a practice rather than a possession. You do not simply have it; you use it, test it, and occasionally revise it. The exercises here are the first step in that ongoing use.',
  'In the end, {topic} can be carried away in one sentence and one question. The sentence shows what you understand now; the question shows where you are willing to keep learning. Both are signs of genuine progress.',
];

// A second authored sentence is appended to the summary so the same topic and
// summary variant do not produce identical closing paragraphs.
export const SUMMARY_CLOSING_BANK: string[] = [
  'Keep this closing thought as the first thing to revisit next week.',
  'One careful rereading will probably reveal a detail that this summary leaves out.',
  'The next step is to test the idea in a sentence nobody has written for you.',
  'A short review tomorrow will make this paragraph easier to trust.',
  'Notice which word in the summary you would choose to defend in discussion.',
  'The value of the unit shows up when this thought helps you read something new.',
  'Carry the example behind this summary, not just the summary itself.',
  'If the closing thought raises a question, follow that question first.',
  'This is a beginning, not a verdict on the whole subject.',
  'Say the thought aloud once; a spoken summary often exposes a hidden gap.',
  'Compare this thought with the passage and see what has been simplified.',
  'The simplest version is usually the one you can use again.',
  'Write this thought at the top of your notes before the next lesson.',
  'A good summary earns its place by being useful away from the page.',
  'Let this thought guide the first minute of your next practice session.',
  'The paragraph is short because memory rewards a shape you can hold.',
  'Ask a partner whether this summary matches their reading of the text.',
  'One term from this thought is enough to start a useful conversation.',
  'If the thought feels obvious now, test it against a harder example.',
  'Return to this closing line when the topic reappears in another course.',
  'The summary is complete only when you can disagree with part of it.',
  'Keep the question behind this thought longer than the wording itself.',
  'A second example may improve this summary, so stay open to revision.',
  'Use this thought as a checkpoint, not as the final word on {topic}.',
  'The real test of the summary is whether you can explain why it is brief.',
];

export const Q3_PROMPT_BANK: string[] = [
  'Put the central claim of this unit into one clear English sentence.',
  'State the main idea of this unit in fifteen English words or fewer.',
  'Capture the unit’s argument in a single sentence of your own.',
  'Express the core message of this unit without copying a sentence from the text.',
  'Reduce the unit to its main point in one accurate English sentence.',
  'Write a compact one-sentence answer to the question this unit raises.',
  'Summarise the central idea in plain English, using no more than fifteen words.',
  'Name the one idea a reader should remember from this unit.',
  'Reframe the main point of the unit as a short statement of your own.',
  'Give a one-sentence summary that would make sense to someone who has not read the unit.',
];

export const Q3_ANSWER_BANK: string[] = [
  '{topic} is shaped by several connected choices rather than by a single cause.',
  'The unit presents {topic} as a practical subject that improves with deliberate attention.',
  'A careful reader of {topic} separates evidence from interpretation before drawing a conclusion.',
  '{topic} is best learned through small examples that can be tested in real situations.',
  'The central idea is that {topic} depends on context as much as on facts.',
  'Understanding {topic} means noticing both the pattern and the limits of the pattern.',
  '{topic} becomes clearer when one example is examined from more than one angle.',
  'The unit argues that {topic} is a set of habits, not an isolated piece of information.',
  'Learning {topic} requires checking evidence, using new terms, and asking further questions.',
  'The main point is that {topic} makes sense only when we look at the decisions behind it.',
  '{topic} is a subject where careful observation matters more than confident guessing.',
  'A useful summary of {topic} is that small repeated actions produce lasting understanding.',
  'The unit shows that {topic} can be approached through ordinary experience and plain language.',
  'What matters about {topic} is how the evidence is used, not how many facts are listed.',
  '{topic} rewards the learner who revises an idea after meeting it in a new context.',
  'The argument is that {topic} should be tested in practice before it is treated as settled.',
  '{topic} is easier to understand when its examples are compared rather than memorised.',
  'The unit treats {topic} as a question worth returning to, not a topic to finish once.',
  'A good summary of {topic} is that accuracy grows from noticing details in context.',
  'The central message is that {topic} belongs to everyday language, not only to textbooks.',
  '{topic} can be learned by moving between a clear example and a careful explanation.',
  'The unit suggests that {topic} changes how we read evidence in ordinary life.',
  'Understanding {topic} means being able to explain one example and question another.',
  '{topic} is a practical topic whose value appears when learners use its language themselves.',
  'The main idea is that {topic} becomes memorable when it is connected to a real decision.',
];

export const Q4_PROMPT_BANK: string[] = [
  'Give one example from the text that supports the writer’s purpose.',
  'Quote or paraphrase one detail that shows what the writer is trying to do.',
  'Name one example in the passage and explain why it was chosen.',
  'Point to one sentence that makes the writer’s purpose visible.',
  'Identify one example and say how it supports the central claim.',
  'Choose one detail from the text and connect it to the writer’s aim.',
];

export const Q4_ANSWER_BANK: string[] = [
  'The passage explains {topic} through an everyday example instead of inventing a dramatic story.',
  'One example shows {term1} changing what is possible in practice, which supports the writer’s purpose.',
  'The writer uses a comparison involving {term2} to make an abstract point about {topic} concrete.',
  'An example about {term1} reveals the limits of a simple rule, exactly as the writer intends.',
  'The passage describes a small decision about {term2}; that detail shows how {topic} works in real life.',
  'By tracing one observation over time, the writer shows why {topic} cannot be judged from a single moment.',
  'The example of {term1} is included to show that evidence always needs a context.',
  'The writer’s reference to {term2} supports the claim that details matter more than slogans in {topic}.',
  'One short example makes the reader test an assumption about {topic} rather than accept it.',
  'The passage uses a familiar scene to demonstrate how {topic} appears outside a textbook.',
  'An example involving {term1} shows the gap between what people assume and what they observe.',
  'The detail about {term2} is there to prove that a small choice can change the whole result.',
];

export const VOCAB_EXAMPLE_BANK: string[] = [
  'In a short note about {topic}, I would use "{term}" to describe the situation clearly.',
  'Could you explain what "{term}" means in the context of {topic}?',
  'The word "{term}" appears in the passage because it helps explain {topic}.',
  'I first noticed "{term}" while reading about {topic} and then used it in my own answer.',
  'One sentence about {topic} with "{term}" is enough to show that I understand it.',
  'Writers choose "{term}" when they want to make a point about {topic} more precise.',
  'If you are discussing {topic}, "{term}" is a useful word to keep near the front of your mind.',
  'A careful reader checks the sentence around "{term}" before deciding what it means in {topic}.',
  'Try replacing a general word with "{term}" when you write about {topic}.',
  'The example sentence shows "{term}" doing real work in a short description of {topic}.',
  'I can remember "{term}" because it connects directly to one example from {topic}.',
  'In conversation about {topic}, "{term}" sounds natural when the context is clear.',
  'The passage uses "{term}" to connect a practical detail with a wider idea in {topic}.',
  'Use "{term}" in a sentence about your own experience of {topic}.',
  'Without the surrounding context, "{term}" would mean much less in a text about {topic}.',
  'Learning "{term}" through an example from {topic} is easier than memorising a definition.',
  'A good dictionary entry for "{term}" would include one real example from {topic}.',
  'Notice how the writer places "{term}" next to a concrete detail about {topic}.',
  'After one week, "{term}" should feel familiar whenever the subject is {topic}.',
  'The term "{term}" carries a slightly different tone in formal writing about {topic}.',
  'Ask a partner to define "{term}" in their own words after reading this unit on {topic}.',
  'The sentence about {topic} uses "{term}" to avoid a vague or repeated expression.',
  'Read the line with "{term}" aloud; the rhythm will show you where the emphasis belongs.',
  'A synonym may replace "{term}", but the example from {topic} explains why this word fits.',
  'Keep "{term}" in a personal vocabulary list and revisit it when {topic} comes up again.',
];

export const VOCAB_EXAMPLE_ZH_BANK: string[] = [
  '在关于{{topic}}的短句里，我用“{{term}}”来描述这个情况。',
  '你能解释一下“{{term}}”在{{topic}}中的意思吗？',
  '文章中出现“{{term}}”，是为了更清楚地说明{{topic}}。',
  '我读到{{topic}}时注意到了“{{term}}”，后来把它用在了自己的回答里。',
  '用一个包含“{{term}}”的句子，就能说明我理解了{{topic}}。',
  '作者在谈论{{topic}}时选择“{{term}}”，是为了让表达更精确。',
];

export const DIALOGUE_BANK: string[][] = [
  ['What is the first thing to notice about {topic}?', 'Start with one concrete example and ask what it shows.', 'Which term helps most here?', 'I would choose "{term1}" because it names the real decision.'],
  ['How did you approach {topic} at first?', 'I began with {term1} and then looked for a second example.', 'Did that change your view?', 'Yes, {term2} showed me that the issue was more subtle.'],
  ['Can you define {term1} for me?', 'It describes one part of {topic} that people often overlook.', 'And {term2}?', 'That term explains what happens when the conditions change.'],
  ['Why does {topic} matter outside class?', 'Because {term1} appears in decisions we make every week.', 'Give me an example.', 'Choosing carefully about {term2} is a practical case.'],
  ['What surprised you in this unit?', 'That {topic} depends on context as much as on facts.', 'Which example stayed with you?', 'The one about {term1}, because it was easy to check.'],
  ['Where would you use "{term1}"?', 'In a short explanation of {topic} to a friend.', 'And "{term2}"?', 'In a careful written answer, where precision matters.'],
  ['How do you revise {topic}?', 'I retell one example and then question my own summary.', 'Does that work?', 'Yes, especially when I add a new term such as {term2}.'],
  ['Is {topic} difficult to learn?', 'Only if you try to memorise it without examples.', 'What should I do first?', 'Pick {term1}, find it in the text, and use it today.'],
  ['Who benefits from understanding {topic}?', 'Anyone who has to make a careful choice about {term2}.', 'Can you give a small case?', 'A short note at work is often enough to test the idea.'],
  ['What is the safest conclusion about {topic}?', 'A cautious one that is supported by more than one example.', 'Which term belongs in it?', 'Probably {term1}, because it names the main condition.'],
  ['How can I make my answer about {topic} clearer?', 'Replace a vague word with {term1} and give a real example.', 'And the second sentence?', 'Use {term2} to show what changed as a result.'],
  ['Did the passage change your opinion of {topic}?', 'It made me notice {term1}, which I had treated as unimportant.', 'What will you remember?', 'That a small detail in {topic} can change the conclusion.'],
  ['Which part of {topic} would you teach first?', 'The difference between a fact and an assumption.', 'Why start there?', 'Because {term2} makes much more sense afterwards.'],
  ['Can we use {topic} in daily conversation?', 'Yes, {term1} is a natural way to describe a familiar choice.', 'Give me the wording.', 'Say it in one sentence and then add a short example.'],
  ['What did you learn about reading {topic}?', 'That the writer’s examples matter more than the headline.', 'Which example?', 'The one where {term2} is tested in a new setting.'],
  ['How would you check a claim about {topic}?', 'Ask who collected the evidence and what was left out.', 'Then what?', 'Compare it with one example using {term1}.'],
  ['What makes a good answer about {topic}?', 'A clear term, a real example, and a limit.', 'Can you show that?', 'Use {term1} for the term and {term2} for the limit.'],
  ['Why do people disagree about {topic}?', 'They often start from different assumptions about {term1}.', 'How can they resolve it?', 'By testing each claim against a concrete example.'],
  ['When did {topic} become clear to you?', 'When I used {term2} in a sentence of my own.', 'Was it hard?', 'At first, but the second attempt was much easier.'],
  ['What should I read next about {topic}?', 'Something that uses {term1} in a different context.', 'Why a different context?', 'Because transfer is the clearest sign of understanding.'],
];

export const DIALOGUE_ZH_BANK: string[][] = [
  ['关于{{topic}}，首先要留意什么？', '先找一个具体例子，再问它说明了什么。', '哪个词最有帮助？', '我会选“{{term1}}”，因为它指出了真正的选择。'],
  ['你如何影响{{topic}}？', '我从{{term1}}开始，然后寻找第二个例子。', '这改变了你的看法吗？', '改变了，{{term2}}让我发现事情更微妙。'],
  ['你能解释{{term1}}吗？', '它描述了{{topic}}中人们常忽略的一个方面。', '那{{term2}}呢？', '它说明条件变化时会出现什么。'],
  ['为什么{{topic}}在课堂之外也重要？', '因为{{term1}}出现在我们每周的决定里。', '举个例子。', '谨慎地考虑{{term2}}就是一个实际例子。'],
  ['这一单元里什么让你意外？', '{{topic}}依赖语境，不只看事实。', '哪个例子留下了印象？', '关于{{term1}}的那个，因为容易验证。'],
  ['你怎样复习{{topic}}？', '我复述一个例子，再质疑自己的总结。', '有效吗？', '有效，尤其是加入{{term2}}这样的新词时。'],
  ['你对{{topic}}的结论是什么？', '一个由多个例子支撑、措辞谨慎的结论。', '里面要用哪个词？', '大概{{term1}}，因为它点明了主要条件。'],
  ['你对{{topic}}的回答怎样更清楚？', '把含糊的词换成{{term1}}，再给出实例。', '第二句呢？', '用{{term2}}说明结果发生了什么变化。'],
  ['怎样才能检验关于{{topic}}的说法？', '问问证据是谁收集的、遗漏了什么。', '然后呢？', '再找一个使用{{term1}}的例子作比较。'],
  ['好的{{topic}}回答有什么特点？', '术语清楚、例子真实，并说明局限。', '能示范吗？', '用{{term1}}作术语，用{{term2}}说明局限。'],
];

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const topicOf = (title: string): string =>
  title.replace(/\s*[—–:：]\s*.*$/, '').replace(/\s+In Depth.*$/, '').trim();

const fill = (text: string, values: Record<string, string>): string =>
  text.replace(/\{(topic|term|term1|term2|topicZh)\}/g, (_, key: string) => values[key] ?? '');

const wc = (text: string): number => (text.match(/[A-Za-z0-9'’-]+/g) || []).length;

export function enrichMegaUnit2<T extends Unit2Like>(unit: T, _index: number): T {
  const seed = hash(`${unit.id}|${unit.title}`);
  const topic = topicOf(unit.title);
  const topicZh = (unit.titleZh || '').replace(/\s*[·:：].*$/, '').trim() || topic;
  const terms = unit.vocabulary.map((v) => v.term);
  const term1 = terms[0] || topic;
  const term2 = terms[2] || terms[1] || topic;
  const values = { topic, topicZh, term1, term2 };
  let contentEn = unit.contentEn;
  let contentZh = unit.contentZh;

  // 1. Summary family (English and Chinese).
  const summary = fill(SUMMARY_BANK[seed % SUMMARY_BANK.length], values) + ' ' +
    fill(SUMMARY_CLOSING_BANK[(seed >>> 11) % SUMMARY_CLOSING_BANK.length], values);
  const summaryIndex = contentEn.indexOf('In the end, ');
  if (summaryIndex >= 0) contentEn = contentEn.slice(0, summaryIndex) + summary;
  const zhSummaryIndex = contentZh.indexOf('归根结底，');
  if (zhSummaryIndex >= 0) {
    contentZh = contentZh.slice(0, zhSummaryIndex) +
      `归根结底，${topicZh}更应通过人们围绕它做出的选择来理解。带走一个例子、一个术语和一个问题，比记住一页答案更有价值。本文的目的正是让${topicZh}具有可以在真实情境中检验的形状。`;
  }

  // 2. Practice prompts and answers for Q3 and Q4.
  const q3Prompt = Q3_PROMPT_BANK[seed % Q3_PROMPT_BANK.length];
  const q4Prompt = Q4_PROMPT_BANK[(seed >>> 3) % Q4_PROMPT_BANK.length];
  const q3Answer = fill(Q3_ANSWER_BANK[(seed >>> 5) % Q3_ANSWER_BANK.length], values);
  const q4Answer = fill(Q4_ANSWER_BANK[(seed >>> 7) % Q4_ANSWER_BANK.length], values);
  const oldQ3Prompt = 'Summarise the main idea of the unit in fifteen English words or fewer.';
  const oldQ4Prompt = "Give one example from the text that supports the writer's purpose.";
  const oldQ3Answer = `${topic} is best understood as a set of connected habits and choices.`;
  const oldQ4Answer = 'The passage explains an idea with examples instead of telling a fictional story.';
  for (const [from, to] of [
    [oldQ3Prompt, q3Prompt],
    [oldQ4Prompt, q4Prompt],
    [oldQ3Answer, q3Answer],
    [oldQ4Answer, q4Answer],
  ]) {
    contentEn = contentEn.split(from).join(to);
    contentZh = contentZh.split(from).join(to);
  }
  contentZh = contentZh
    .split(`${oldQ3Prompt} 参考：${oldQ3Answer}`).join(`${q3Prompt} 参考：${q3Answer}`)
    .split(`${oldQ4Prompt} 参考：${oldQ4Answer}`).join(`${q4Prompt} 参考：${q4Answer}`);

  // 3. Vocabulary table examples: give each term its own authored sentence.
  const vocabulary = unit.vocabulary.map((entry, pos) => {
    const example = fill(VOCAB_EXAMPLE_BANK[(seed + pos * 7) % VOCAB_EXAMPLE_BANK.length], { topic, term: entry.term });
    const oldTableRow = `| ${entry.term} | ${entry.meaning} | ${entry.example} |`;
    const newTableRow = `| ${entry.term} | ${entry.meaning} | ${example} |`;
    contentEn = contentEn.split(oldTableRow).join(newTableRow);
    const zhOld = `| ${entry.term} | ${entry.meaning} | ${entry.example} |`;
    const zhExample = fill(VOCAB_EXAMPLE_ZH_BANK[(seed + pos) % VOCAB_EXAMPLE_ZH_BANK.length], { topic: topicZh, term: entry.term });
    contentZh = contentZh.split(zhOld).join(`| ${entry.term} | ${entry.meaning} | ${zhExample} |`);
    return { ...entry, example };
  });

  // 4. Language-in-use dialogue: replace the shared exchange with a topic-
  // specific four-line exchange; mirror it in the Chinese section.
  const dialogue = DIALOGUE_BANK[seed % DIALOGUE_BANK.length].map((line) => fill(line, values));
  const zhDialogue = DIALOGUE_ZH_BANK[seed % DIALOGUE_ZH_BANK.length].map((line) => fill(line, values));
  contentEn = contentEn.replace(/(## Language in Use\n\n)([^]*?)(?=\n\n## Grammar Focus)/, (_m, head: string) => head + dialogue.join('\n\n'));
  contentZh = contentZh.replace(/(## 语言运用\n\n)([^]*?)(?=\n\n## 语法重点)/, (_m, head: string) => head + zhDialogue.join('\n\n'));

  const exercises = unit.exercises.map((exercise) => ({
    ...exercise,
    prompt: exercise.prompt === oldQ3Prompt ? q3Prompt : exercise.prompt === oldQ4Prompt ? q4Prompt : exercise.prompt,
    answer: exercise.answer === oldQ3Answer ? q3Answer : exercise.answer === oldQ4Answer ? q4Answer : exercise.answer,
  }));
  const answerKey = unit.answerKey.map((answer) =>
    answer === oldQ3Answer ? q3Answer : answer === oldQ4Answer ? q4Answer : answer);

  return {
    ...unit,
    contentEn,
    contentZh,
    vocabulary,
    exercises,
    answerKey,
    wordCount: wc(contentEn),
  };
}
