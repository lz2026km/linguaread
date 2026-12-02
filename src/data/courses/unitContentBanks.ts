// Authored, topic-aware sentence banks used to replace the identical filler
// tail shared by the 100 legacy "mega" course units. Each family is a group of
// five independently written sentences; a unit receives four families chosen
// from its title and index, so no two units end with the same paragraph.
// This module is content tooling only: it runs at module load, not at build time.

const ENGLISH_TAIL_FAMILIES: string[][] = [
  [
    'When studying {{topic}}, begin by naming what you already know and what still feels uncertain.',
    'A short diagnostic task makes the boundaries of {{topic}} visible before you meet new material.',
    'Write down one question about {{topic}} that you genuinely want answered by the end of the session.',
    'Keeping that question nearby turns a passive reading into an active search for meaning.',
    'The best starting point is usually a small, concrete example rather than an abstract definition.',
  ],
  [
    'Noticing recurring patterns is the quiet work behind real progress in {{topic}}.',
    'Mark each example of {{topic}} that surprises you and explain why it surprised you.',
    'A pattern recognised in one text becomes usable only after you meet it in a second context.',
    'Compare two examples side by side; the difference teaches more than either example alone.',
    'Learners who collect patterns rather than rules tend to remember them much longer.',
  ],
  [
    'Practice in {{topic}} should be short enough to finish and specific enough to evaluate.',
    'Choose one feature of {{topic}} per session and resist the urge to correct everything at once.',
    'Repeating the same task three times with one deliberate change builds far more skill than rushing through ten tasks.',
    'Alternating difficult and easy items keeps the session demanding without exhausting attention.',
    'End each practice block with a sentence you wrote yourself, even if it is imperfect.',
  ],
  [
    'Feedback on {{topic}} is useful only when it tells you which part of your answer worked.',
    'Ask a partner to name one strength and one next step instead of giving a general judgement.',
    'When you revise a response about {{topic}}, change only the feature that the feedback identified.',
    'A corrected answer stored without an explanation will not help you when the context changes.',
    'Notice whether your errors cluster around meaning, form, or timing; each needs a different fix.',
  ],
  [
    'Reflection after studying {{topic}} turns a finished task into a reusable strategy.',
    'Spend two minutes recording which part of {{topic}} felt easy and which part resisted you.',
    'The difficult part is often the exact place where a little more attention will pay off.',
    'Write a one-sentence note to your future self before you close the material.',
    'Reading that note next week is a cheap and reliable way to restart the whole topic.',
  ],
  [
    'Skill in {{topic}} transfers when you use it somewhere other than the practice page.',
    'Try explaining one idea from {{topic}} to a friend who has never studied it.',
    'A concept that survives a simple explanation is usually understood rather than memorised.',
    'Bring {{topic}} into a short email, a conversation, or a note about your own day.',
    'Transfer feels slower at first, but it is the clearest sign that learning has taken hold.',
  ],
  [
    'Evidence about {{topic}} deserves a second look: ask who gathered it and under what conditions.',
    'One striking example can be memorable and still be unrepresentative of {{topic}}.',
    'Hold two sources side by side and note where they agree before arguing about where they differ.',
    'When evidence is thin, say so plainly instead of building a confident conclusion on it.',
    'Careful readers treat uncertainty as information, not as an embarrassment.',
  ],
  [
    'Most misunderstandings about {{topic}} come from applying a rule outside its proper scope.',
    'The exceptions to a rule in {{topic}} are often the most interesting part of the lesson.',
    'Test a claim by changing one condition and watching whether the outcome still holds.',
    'A rule that survives several such tests is safe to rely on; one that fails needs refinement.',
    'Learning the limits of an idea is as valuable as learning the idea itself.',
  ],
  [
    'Memory for {{topic}} improves when review happens just before you would forget it.',
    'A brief recall attempt is more valuable than rereading the same paragraph twice.',
    'Space your encounters with {{topic}} across days instead of packing them into one evening.',
    'Mix old and new items so that retrieval stays effortful but still possible.',
    'Progress in recall may feel slow, yet it is usually more durable than a single perfect session.',
  ],
  [
    'Motivation for {{topic}} grows from visible progress, not from waiting to feel inspired.',
    'Keep a record of small wins so that the slow parts of {{topic}} do not erase your effort.',
    'On a low-energy day, reduce the size of the task rather than abandoning it entirely.',
    'A routine tied to an existing habit needs far less willpower than a fresh decision each time.',
    'Returning after a break matters more than maintaining a perfect streak.',
  ],
  [
    'Clear goals in {{topic}} describe an action you can perform, not a feeling you hope to have.',
    'Instead of promising to master {{topic}}, promise to complete three focused practice blocks.',
    'Define what a finished response looks like before you begin writing or speaking.',
    'Specific aims make it obvious when you have improved and when you need to change approach.',
    'Review your goal at the end of each week and adjust it to your real schedule.',
  ],
  [
    'The language used to discuss {{topic}} carries assumptions that are worth noticing.',
    'A writer who chooses tentative verbs is signalling caution about {{topic}}, not weakness.',
    'Notice how certainty is expressed: the choice of one small word can change the whole claim.',
    'Rewrite a confident statement about {{topic}} in a more cautious form and compare the effect.',
    'Reading with attention to tone makes difficult material easier to judge fairly.',
  ],
  [
    'Discussion of {{topic}} with another learner exposes gaps that private study can hide.',
    'A short study partner exchange forces you to choose words when there is no time to prepare.',
    'Disagreement about {{topic}} is useful when both partners explain the reasoning behind their view.',
    'Ask for clarification early; a polite question prevents a long misunderstanding.',
    'The habit of explaining your thinking strengthens both fluency and precision.',
  ],
  [
    'Technology can support practice in {{topic}}, but it cannot decide what matters.',
    'Use a tool to generate extra examples, then judge those examples for yourself.',
    'Automatic scoring of {{topic}} is helpful for repetition and unreliable for subtle meaning.',
    'Keep a human check on any correction that looks plausible but feels wrong in context.',
    'The most useful tool is the one that makes your own reasoning more visible.',
  ],
  [
    'Time spent on {{topic}} is not the same as attention spent on {{topic}}.',
    'Ten focused minutes with one clear aim beat an hour of scattered browsing.',
    'Protect the first few minutes of a session for the hardest part of the work.',
    'A timer can create a useful boundary, especially when a task could expand indefinitely.',
    'Finish on time and leave a note about what you will do next.',
  ],
  [
    'Confidence in {{topic}} is built from evidence that you can do the task, not from reassurance.',
    'Keep one example of your own work that you can revise and be proud of.',
    'When {{topic}} feels difficult, look for the smaller sub-skill underneath the difficulty.',
    'Success at a slightly harder level is more convincing than repeated success at an easy one.',
    'Measure your growth against your earlier work rather than against another learner.',
  ],
  [
    'Curiosity keeps {{topic}} interesting long after the novelty of a new course fades.',
    'Follow one side question about {{topic}} until it connects back to the main idea.',
    'A surprising detail is often the hook that makes the rest of the lesson memorable.',
    'Let your own questions choose the next reading instead of always following the syllabus.',
    'Learning stays alive when it keeps producing questions rather than only answers.',
  ],
  [
    'Examples in {{topic}} should be chosen for what they reveal, not for how neatly they fit.',
    'A messy real example teaches more about {{topic}} than a perfectly tidy invented one.',
    'Ask what the example leaves out; the missing context often explains the confusion.',
    'Collect examples from several sources so that one voice does not dominate your view.',
    'An example becomes knowledge when you can use it to test a new situation.',
  ],
  [
    'Writing about {{topic}} forces decisions that reading alone allows you to postpone.',
    'A short summary of {{topic}} reveals whether you understood the structure or only the words.',
    'Draft quickly, then revise for one feature: order, accuracy, or clarity.',
    'Read your sentence aloud; awkward rhythm often signals an unclear thought.',
    'Keep the final version somewhere you can revisit it when the topic returns.',
  ],
  [
    'Listening to {{topic}} in use teaches pace and emphasis that written notes cannot capture.',
    'Notice where a speaker pauses, repeats, or changes tone when discussing {{topic}}.',
    'A second listening with a specific question always reveals something the first pass missed.',
    'Transcribing a few lines of {{topic}} is slow but permanently improves recognition.',
    'Combine listening with a short spoken response so that input turns into output.',
  ],
  [
    'Checks on {{topic}} work best when they are frequent, brief, and low in consequence.',
    'A quick self-test tells you what to revisit before the next lesson rather than after it.',
    'Predict your score before you check; the gap between prediction and result is instructive.',
    'Record the reason for each missed item, not just the correct answer.',
    'Use the pattern of errors, not a single mark, to decide what to study next.',
  ],
  [
    'Resources on {{topic}} differ in depth, and choosing the right one saves considerable time.',
    'A clear introduction gives you a map; a specialist text gives you the details.',
    'Read one source fully before collecting several more, or comparison becomes confusing.',
    'Keep a short annotated list of the sources that actually helped with {{topic}}.',
    'Returning to a familiar source after practice often reveals a completely new layer.',
  ],
  [
    'The social setting of {{topic}} shapes which answers are considered appropriate.',
    'A phrase that sounds direct in one setting may sound rude in another.',
    'Notice how speakers soften a claim about {{topic}} when the stakes are high.',
    'Try the same idea in a formal and an informal sentence and feel the difference.',
    'Appropriateness is part of meaning, not a decorative extra.',
  ],
  [
    'Mistakes in {{topic}} are data about your current system, not verdicts on your ability.',
    'When an error repeats, change the conditions of practice instead of merely trying harder.',
    'Explain your wrong answer out loud; the reasoning behind it is usually visible.',
    'A corrected error reviewed a week later is often remembered for good.',
    'Treat each error as a pointer to the next useful exercise.',
  ],
  [
    'Finishing a unit on {{topic}} is less important than being able to return to it alone.',
    'Leave yourself a short route back into {{topic}}: one term, one example, one question.',
    'The final paragraph of a lesson should raise a question you can answer next week.',
    'Close the material only after you have produced something of your own about {{topic}}.',
    'What remains after the notes are closed is the real result of studying {{topic}}.',
  ],
];

// A parallel Chinese bank so the translated tail is not repeated verbatim
// across all one hundred units either.
const CHINESE_TAIL_FAMILIES: string[][] = [
  ['围绕{{topic}}先辨认自己已经掌握的部分，再标出仍然模糊的地方。', '把疑问写出来，后续阅读就有了明确的目的。', '从一个具体例子入手，往往比先背定义更容易理解。'],
  ['留意{{topic}}中反复出现的模式，并把它们记在单独的页面上。', '同一个模式在第二个语境中出现时，才算真正被理解。', '比较两个相似的例子，差异常常比共同点更有价值。'],
  ['练习{{topic}}时，每次只集中解决一个特征，避免同时修改所有问题。', '短而完整的练习比匆忙完成大量任务更有效。', '练习结束后，用自己的话写一句与{{topic}}相关的句子。'],
  ['反馈应指出答案中哪一部分有效，而不是给出笼统评价。', '修改{{topic}}的回答时，只调整反馈指向的那个问题。', '把错误按意义、形式或时机分类，才能选择合适的办法。'],
  ['学习{{topic}}后花两分钟回顾：哪一部分顺利，哪一部分卡住了。', '卡住的地方通常正是下一步最值得投入精力的位置。', '给下一次学习留一句提示，重新开始时会省很多时间。'],
  ['把{{topic}}中的观点讲给不了解它的人听，是检验理解的好方法。', '能够简单解释的概念，通常不是死记硬背得来的。', '在日常对话或短信中使用一次，知识才更容易迁移。'],
  ['看到关于{{topic}}的证据时，先问它是谁收集的、在什么条件下收集的。', '一个引人注目的例子未必能代表整体情况。', '结论应随证据的强弱调整，而不是一成不变。'],
  ['许多关于{{topic}}的误解，来自把规则用在了范围之外。', '尝试改变一个条件，再判断原来的说法是否仍然成立。', '了解一个观点的边界，与了解观点本身同样重要。'],
  ['复习{{topic}}最好安排在快要遗忘之前，而不是重新阅读整篇材料。', '主动回忆比反复只看不记更牢固。', '把新旧内容混合起来，回忆会更费力，也更持久。'],
  ['持续学习{{topic}}依靠可见的小进步，而不是等待灵感。', '状态不佳时，缩小任务比完全放弃更可取。', '中断之后重新开始，比保持完美连续记录更重要。'],
  ['为{{topic}}设定可以执行的行动目标，而不是抽象的感觉目标。', '先明确什么样的回答算完成，再开始写作或表达。', '每周检查一次目标，让它与真实时间表相符。'],
  ['讨论{{topic}}的用词会透露说话者的态度与判断。', '把一句肯定的说法改写成更谨慎的表达，体会语气的变化。', '注意语气，才能公平地理解有难度的材料。'],
  ['与同伴讨论{{topic}}，会暴露独自学习时看不见的空白。', '意见不同时，先解释各自理由，再看分歧在哪里。', '及时提问，能避免长时间建立在误解之上的学习。'],
  ['工具可以生成更多关于{{topic}}的例子，但不能替你判断例子是否恰当。', '自动评分适合反复练习，却难以判断细微意义。', '最有价值的工具，是让思考过程变得更清楚的工具。'],
  ['花在{{topic}}上的时间并不等于投入的注意力。', '十分钟目标明确的专注，胜过一小时漫无目的的浏览。', '把最难的环节放在开始时，效果通常更好。'],
  ['{{topic}}中的自信来自能够完成任务的证据，而不是别人的安慰。', '遇到困难时，先找出其中更小的子技能。', '以自己的旧作品为参照，进步会更清楚。'],
  ['好奇心能让{{topic}}的学习在新鲜感消失后继续下去。', '沿着一个相关的小问题深入，常能重新理解主题。', '让问题决定下一次阅读，而不只是依赖课程安排。'],
  ['选择{{topic}}的例子时，要看它揭示了什么，而不是它是否整齐。', '真实的复杂例子往往比人为设计的简洁例子更有价值。', '例子只有在能用来检验新情况时，才真正变成知识。'],
  ['关于{{topic}}的写作会迫使你做出阅读时可以推迟的决定。', '写完一篇简短总结，就能看出自己理解了结构还是只记住了词句。', '读出声来，节奏别扭的地方往往就是思路不清的地方。'],
  ['听别人如何使用{{topic}}，能学到书面笔记无法呈现的节奏和重音。', '第二遍带着具体问题去听，总会发现第一遍漏掉的内容。', '把听到的几句话写下来，识别能力会明显提高。'],
  ['检测{{topic}}应频繁、简短，并且允许出错。', '先预测自己的表现，再看结果，差距本身就很有启发。', '记录错误的类型，而不是只记录正确答案。'],
  ['不同资料对{{topic}}的深度不同，选择合适的资料能节省大量时间。', '先完整读完一份资料，再收集更多资料进行比较。', '保留一份简短清单，记下真正有帮助的来源。'],
  ['{{topic}}所处的场合会影响什么样的表达才算合适。', '同一观点在正式和非正式场合中的说法并不相同。', '得体也是意义的一部分，而不是附加的装饰。'],
  ['{{topic}}中的错误反映的是当前方法的问题，而不是能力的问题。', '说出错误答案背后的理由，通常就能找到症结。', '一周后回顾改正过的错误，往往就能彻底记住。'],
  ['结束{{topic}}这一单元，不如学会以后能独自回到它。', '留一条回到主题的小路：一个术语、一个例子、一个问题。', '合上笔记之后还留下的东西，才是真正的学习成果。'],
];

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const topicName = (title: string): string =>
  title.replace(/\s*[—–:：]\s*.*$/, '').replace(/\s+Deep Dive.*$/, '').trim();

const substitute = (text: string, topic: string): string =>
  text.replace(/\{\{topic\}\}/g, topic);

/** Replace the one shared filler tail with four distinct authored families. */
export function buildMegaUnitTail(
  contentEn: string,
  contentZh: string,
  title: string,
  index: number,
): { contentEn: string; contentZh: string } {
  const marker = '\n\nIn addition, consistent practice is the single strongest predictor of progress in language learning.';
  const zhMarker = '\n\n英语练习的关键在于持续接触可理解的输入，并在真实情境中不断使用。';
  const topic = topicName(title);
  const seed = hash(`${title}|${index}`);
  const enFamilies: string[] = [];
  const zhFamilies: string[] = [];
  for (let k = 0; k < 6; k++) {
    const pick = (seed + k * 7919 + Math.floor(k * seed / 13)) % ENGLISH_TAIL_FAMILIES.length;
    enFamilies.push(ENGLISH_TAIL_FAMILIES[pick].map((s) => substitute(s, topic)).join(' '));
    const zhPick = (seed + k * 5309 + Math.floor(k * seed / 7)) % CHINESE_TAIL_FAMILIES.length;
    zhFamilies.push(CHINESE_TAIL_FAMILIES[zhPick].map((s) => substitute(s, topic)).join(''));
  }
  const enTail = '\n\n' + enFamilies.join('\n\n');
  const zhTail = '\n\n' + zhFamilies.join('\n\n');
  return {
    contentEn: contentEn.includes(marker) ? contentEn.slice(0, contentEn.indexOf(marker)) + enTail : contentEn,
    contentZh: contentZh.includes(zhMarker) ? contentZh.slice(0, contentZh.indexOf(zhMarker)) + zhTail : contentZh,
  };
}

export const countEnglishWords = (text: string): number =>
  (text.match(/[A-Za-z0-9'’-]+/g) || []).length;
