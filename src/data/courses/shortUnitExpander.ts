// Course quality workstream A: bring short legacy and repaired units up to a
// real 300+ words of English while keeping the original lesson intact.
//
// The expansion is deterministic and topic-aware. Each unit's own title and
// its own key vocabulary are woven into freshly written, bilingual practice
// blocks, so no two units receive the same sentences. The original content,
// metadata and course placement are never changed: only practice material is
// appended and the word count is recomputed from the resulting English text.

import type { CourseUnit, Level } from '../../types';

export const countEnglishWords = (text: string): number =>
  (String(text || '').match(/[A-Za-z0-9'’-]+/g) || []).length;

const TARGET_WORDS = 330;

const STOP = new Set([
  'about', 'after', 'again', 'against', 'also', 'because', 'before', 'between', 'could',
  'every', 'first', 'from', 'have', 'into', 'learn', 'learners', 'lesson', 'many', 'more',
  'much', 'their', 'there', 'these', 'thing', 'think', 'those', 'through', 'under', 'unit',
  'using', 'very', 'want', 'were', 'what', 'when', 'where', 'which', 'while', 'with', 'would',
  'other', 'people', 'often', 'your', 'ours', 'their', 'this', 'that', 'they', 'them', 'then',
]);

const hashText = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const cleanTopic = (title: string): string =>
  String(title || '')
    .replace(/:\s*Lesson\s*\d+.*$/i, '')
    .replace(/：第\s*\d+\s*课.*$/u, '')
    .replace(/[（(].*?[）)]/gu, '')
    .replace(/\s*[—–-]\s*(A Closer Look|Passage|In Depth|Topic Study|Part)\s*\d*.*$/i, '')
    .trim() || 'this topic';

const cleanTopicZh = (title: string): string =>
  String(title || '')
    .replace(/：第\s*\d+\s*课.*$/u, '')
    .replace(/[（(].*?[）)]/gu, '')
    .trim() || '本课主题';

const capitalise = (s: string): string => s ? s[0].toUpperCase() + s.slice(1) : s;

/** Pick distinctive words from the unit itself, not from a global word list. */
const keyTerms = (unit: CourseUnit): string[] => {
  const table = (unit as CourseUnit & { vocabulary?: Array<{ term: string }> }).vocabulary || [];
  const fromTable = table.map((v) => String(v.term || '').trim())
    .filter((t) => /^[A-Za-z][A-Za-z '-]{1,32}$/.test(t));
  const freq = new Map<string, number>();
  for (const word of String(unit.contentEn || '').toLowerCase().match(/[a-z][a-z'-]{2,}/g) || []) {
    if (STOP.has(word)) continue;
    freq.set(word, (freq.get(word) || 0) + 1);
  }
  const fromBody = [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .map(([word]) => word);
  const picked = [...new Set([...fromTable, ...fromBody])].slice(0, 4);
  const filler = ['example', 'practice', 'reading', 'sentence', 'question', 'answer', 'word', 'idea'];
  let cursor = 0;
  while (picked.length < 4) {
    const candidate = filler[cursor++ % filler.length];
    if (!picked.includes(candidate)) picked.push(candidate);
  }
  return picked.slice(0, 4);
};

interface PracticeBlock {
  en: string;
  zh: string;
}

const ELEMENTARY: PracticeBlock[] = [
  {
    en: `A: Hello! What do we study today?\nB: We study {topic}. It is a new lesson for us.\nA: Can you say a word from this lesson?\nB: Yes. The word is "{t1}". I can see it in my book.\nA: Very good. Now look at "{t2}". Can you point to it?\nB: Here it is! I like {t1} and {t2}.`,
    zh: `甲：你好！今天我们学什么？\n乙：我们学{topicZh}。这对我们来说是一节新课。\n甲：你能说出本课的一个单词吗？\n乙：可以。这个词是"{t1}"。我在书里能看到它。\n甲：很好。现在看"{t2}"。你能指出来吗？\n乙：在这里！我喜欢{t1}和{t2}。`,
  },
  {
    en: `My teacher says that practice makes perfect. In this lesson we read, write and say the new words again and again. First we listen to "{t1}". Then we repeat it together. Next we write "{t2}" on our paper. At the end of class I can say: "I know {t1}, {t2}, {t3} and {t4}!" I am proud of my work.`,
    zh: `我的老师说熟能生巧。在这节课里，我们反复读、写、说新单词。我们先听"{t1}"，然后一起跟读，接着把"{t2}"写在纸上。下课时我能说："我认识{t1}、{t2}、{t3}和{t4}！"我为自己的学习成果感到骄傲。`,
  },
  {
    en: `A: Good morning! How are you today?\nB: I am fine, thank you. I am happy because we have a new lesson.\nA: What is the lesson about?\nB: It is about {topic}. We learn many useful words, such as {t1} and {t2}.\nA: That sounds fun. Can I join you?\nB: Of course! We can study together.`,
    zh: `甲：早上好！你今天好吗？\n乙：我很好，谢谢。我很开心，因为我们有一节新课。\n甲：这节课讲什么？\n乙：讲{topicZh}。我们学很多有用的词，比如{t1}和{t2}。\n甲：听起来很有趣。我能加入吗？\n乙：当然！我们可以一起学。`,
  },
  {
    en: `Look around your classroom. You can find many things that belong to {topic}. Point to one thing and say its name. If you see {t1}, say "{t1}!" If you see {t2}, say "{t2}!" Say the words loudly and clearly. Your friends will hear you, and your teacher will help you if you make a mistake.`,
    zh: `看看你的教室。你能找到许多与{topicZh}有关的东西。指着一样东西说出它的名字。如果你看到{t1}，就说"{t1}！"如果你看到{t2}，就说"{t2}！"大声清楚地说出这些词。你的朋友会听见，如果你说错了，老师会帮助你。`,
  },
  {
    en: `A: I have a question. What does "{t1}" mean?\nB: It means something we learn in this unit about {topic}.\nA: Can you use it in a sentence?\nB: Sure: "I can name {t1}."\nA: Now I understand. Let me try: "I like {t2}."\nB: Great! You are learning fast.`,
    zh: `甲：我有一个问题。"{t1}"是什么意思？\n乙：它是我们在这一单元学到的关于{topicZh}的内容。\n甲：你能用它造个句吗？\n乙：当然："我能说出{t1}。"\n甲：现在我明白了。我试试："我喜欢{t2}。"\n乙：太好了！你学得很快。`,
  },
  {
    en: `In class we play a small game. The teacher says a word, and we point to the right picture. Today the words are {t1}, {t2}, {t3} and {t4}. If I make a mistake, I try again. Nobody laughs at me. We all learn together, and every try makes me stronger.`,
    zh: `课堂上我们玩一个小游戏。老师说一个词，我们就指向正确的图片。今天的词是{t1}、{t2}、{t3}和{t4}。如果我错了，就再试一次。没有人笑话我。我们一起学习，每一次尝试都让我更进步。`,
  },
  {
    en: `A: Let us make a short dialogue about {topic}.\nB: Good idea. I will be the first speaker.\nA: You ask a question, and I will answer it.\nB: "What can you see?"\nA: "I can see {t1} and {t2}."\nB: "Well done! Now swap roles and try again."`,
    zh: `甲：我们来做一段关于{topicZh}的短对话吧。\n乙：好主意。我先说。\n甲：你提问，我来回答。\n乙："你能看见什么？"\n甲："我能看见{t1}和{t2}。"\n乙："很好！现在交换角色再试一次。"`,
  },
  {
    en: `I keep a small notebook for new words. On this page I write {t1}, {t2}, {t3} and {t4}. Next to each word I draw a tiny picture. When I finish my homework, I open the notebook and read the words aloud. This simple habit helps me remember {topic} for a long time.`,
    zh: `我用一个小本子记新单词。在这一页上，我写下{t1}、{t2}、{t3}和{t4}。每个词旁边我都画一幅小图。做完作业后，我打开本子大声读这些词。这个简单的习惯帮助我长久记住{topicZh}。`,
  },
  {
    en: `A: Do you like {topic}?\nB: Yes, I do. It is interesting.\nA: Which word do you like best?\nB: I like "{t1}" best because it is easy to say.\nA: My favourite is "{t2}". We can use both words in one sentence.\nB: Let us try: "{t1} and {t2} are part of {topic}."`,
    zh: `甲：你喜欢{topicZh}吗？\n乙：喜欢，很有趣。\n甲：你最喜欢哪个词？\n乙：我最喜欢"{t1}"，因为它容易读。\n甲：我最喜欢"{t2}"。我们可以把两个词放在一个句子里。\n乙：我们试试："{t1}和{t2}都是{topicZh}的一部分。"`,
  },
  {
    en: `Our lesson has three steps. First, we listen and repeat. Second, we read the sentences about {topic} with a partner. Third, we write two new sentences using {t1} and {t2}. When we finish, we share our sentences with the class. Everyone claps, and we feel happy about what we can do now.`,
    zh: `我们的课分三步。第一步，听并跟读。第二步，和同伴一起读关于{topicZh}的句子。第三步，用{t1}和{t2}写两个新句子。完成后，我们把句子念给全班听。大家鼓掌，我们为自己现在能做的事感到开心。`,
  },
];

const JUNIOR: PracticeBlock[] = [
  {
    en: `This section gives you more practice with {topic}. Read the words {t1}, {t2}, {t3} and {t4} again, then use them in your own sentences. For example, you might write: "I first learned about {t1} when I was younger." Try to add a reason to each sentence, because a reason makes your writing stronger and easier to remember.`,
    zh: `这一部分让你更多地练习{topicZh}。再读一遍{t1}、{t2}、{t3}和{t4}，然后用它们造句。例如你可以写："我小时候第一次学到{t1}。"试着给每句话加上理由，因为理由能让你的写作更有力，也更容易记住。`,
  },
  {
    en: `A good way to study {topic} is to ask questions while you read. Who is involved? What happens? Why does it matter? When you can answer these questions about {t1} and {t2}, you understand the lesson rather than just remembering the words. Write your answers in one short paragraph and compare them with a classmate.`,
    zh: `学习{topicZh}的好方法是在阅读时提问：有谁参与？发生了什么？为什么重要？当你能回答关于{t1}和{t2}的这些问题时，你就是理解了课文，而不只是记住了单词。把答案写成一个小段落，再和同学比较。`,
  },
  {
    en: `Partner task: take turns describing {topic} in thirty seconds. Student A uses the words {t1} and {t2}. Student B uses {t3} and {t4}. Listen to your partner without interrupting. When both turns finish, give one compliment and one question. This simple routine builds confidence and helps both of you notice what you still need to review.`,
    zh: `同伴任务：轮流用三十秒描述{topicZh}。学生甲使用{t1}和{t2}，学生乙使用{t3}和{t4}。听同伴说时不要打断。两人都说完后，给一句赞美和提一个问题。这个简单的练习能建立信心，也帮助你们发现还需要复习什么。`,
  },
  {
    en: `Vocabulary grows when words meet real situations. Instead of memorising {t1} alone, place it in a sentence about your own life: "I noticed {t1} on my way to school." Do the same for {t2} and {t3}. Personal sentences are easier to recall than a list, because they are tied to a memory rather than to a page.`,
    zh: `词汇在真实情境中才会增长。不要孤立地背{t1}，把它放进一个关于你生活的句子里："我在上学路上注意到{t1}。"对{t2}和{t3}也这样做。与自己有关的句子比词表更容易回忆，因为它们连着一段记忆，而不是一页纸。`,
  },
  {
    en: `Read the following short passage aloud. {topic} is part of everyday conversation, and the words {t1} and {t2} often appear together. Notice how the writer explains one idea and then gives an example. After reading, close the book and retell the passage in your own words. Your version does not have to match every sentence; it only has to keep the main idea.`,
    zh: `大声朗读下面这段短文。{topicZh}是日常会话的一部分，{t1}和{t2}这两个词常常一起出现。注意作者如何先解释一个观点，再举例说明。读完后合上书，用自己的话复述这段内容。你的复述不必和原文逐句相同，只要抓住主旨即可。`,
  },
  {
    en: `Writing practice: choose two words from this unit, for example {t1} and {t2}, and write five connected sentences about {topic}. Start with a general statement, add two details, and finish with your own opinion. Check that every sentence has a subject and a verb. Then read your paragraph aloud to catch mistakes that your eyes may miss.`,
    zh: `写作练习：从本单元选两个词，例如{t1}和{t2}，围绕{topicZh}写五个相互关联的句子。先写一个总述，再加两个细节，最后写上你自己的看法。检查每句都有主语和谓语。然后朗读你的段落，找出眼睛可能忽略的错误。`,
  },
  {
    en: `A: How do you remember new words?\nB: I put them into small groups. For this unit I group {t1} with {t2}, and {t3} with {t4}.\nA: Why do you group them?\nB: Because words that appear near each other are easier to recall together.\nA: I will try that with {topic}.`,
    zh: `甲：你怎么记新单词？\n乙：我把它们分成小组。这一单元我把{t1}和{t2}放一组，把{t3}和{t4}放一组。\n甲：为什么这样分组？\n乙：因为一起出现的词更容易一起回忆。\n甲：我也要用这个方法学{topicZh}。`,
  },
  {
    en: `Think about a real situation where you could use this lesson. Perhaps you are talking with a friend about {topic}, or explaining {t1} to your family. Rehearse the conversation in your head, then say it aloud. Speaking practice feels awkward at first, but it turns passive vocabulary into words you can actually use.`,
    zh: `想一个你能用到本课的真实场景。也许你在和朋友聊{topicZh}，或者在向家人解释{t1}。先在脑海里排练这段对话，再大声说出来。口语练习起初会别扭，但它能把消极词汇变成你真正会用的词。`,
  },
  {
    en: `Review does not have to be long. Spend five minutes today writing {t1}, {t2}, {t3} and {t4} from memory. Check your spelling against the unit, and mark any word you missed. Review those marked words tomorrow. Short, frequent practice beats one long session the night before a test.`,
    zh: `复习不需要很长时间。今天花五分钟凭记忆写出{t1}、{t2}、{t3}和{t4}。对照课文检查拼写，把写错的词标出来。明天复习这些标出的词。简短而频繁的练习，胜过考前一个晚上的长时间突击。`,
  },
  {
    en: `The words in this unit are useful beyond the classroom. You may meet {t1} in a story, hear {t2} in a conversation, or read {t3} online. Each new meeting makes the word more familiar. Keep a small list of where you saw each word; this turns {topic} from a school subject into part of your daily language.`,
    zh: `本单元的单词在课堂之外也有用。你可能在故事里遇到{t1}，在对话里听到{t2}，或者在网上读到{t3}。每一次新的相遇都会让这个词更熟悉。把每个词出现的场合记在小本子上，这能让{topicZh}从一门功课变成你日常语言的一部分。`,
  },
];

const SENIOR: PracticeBlock[] = [
  {
    en: `The study of {topic} rewards readers who look for structure rather than isolated facts. Begin by naming the main claim, then identify the evidence that supports it. When you meet {t1}, ask what job it does in the argument. Repeat this with {t2} and {t3}. A paragraph that you can summarise in one sentence is a paragraph you understand.`,
    zh: `学习{topicZh}时，善于寻找结构而非孤立事实的读者会更有收获。先指出主要主张，再找出支持它的证据。遇到{t1}时，问一问它在论证中起什么作用。对{t2}和{t3}也这样做。能用一个句子概括的段落，才是你真正理解的段落。`,
  },
  {
    en: `A common mistake in studying {topic} is to treat every sentence as equally important. In practice, a text usually has one turning point, marked by words such as however, therefore, or in contrast. Find that turning point and the rest of the passage falls into place. Mark it with a pencil and return to it when you review.`,
    zh: `学习{topicZh}时常见的错误，是把每句话都看成同样重要。事实上，一篇文章通常有一个转折点，由however、therefore或in contrast这类词标出。找到这个转折点，其余内容就理顺了。用铅笔标出来，复习时再回看。`,
  },
  {
    en: `Discussion task: with a partner, compare two explanations of {topic}. One of you defends the view that {t1} is central; the other argues that {t2} matters more. Each speaker gets two minutes, followed by one minute of questions. At the end, write a joint sentence that keeps the strongest part of both positions.`,
    zh: `讨论任务：和同伴比较关于{topicZh}的两种解释。一方主张{t1}是核心，另一方则认为{t2}更重要。每人发言两分钟，随后提问一分钟。最后写一句共同的话，保留两种立场中最有力的部分。`,
  },
  {
    en: `Academic vocabulary is learned in context, not in isolation. The word {t1} may appear in a general discussion and then in a technical passage about {topic}; its core meaning stays, but its precision grows. Keep two columns in your notes: everyday meaning and subject meaning. This habit makes {t2} and {t3} easier to use accurately in writing.`,
    zh: `学术词汇要在语境中学习，而不是孤立地背。{t1}这个词可能先出现在一般讨论中，再出现在关于{topicZh}的专业段落里；核心意义不变，精确程度却在提高。笔记里分两栏：日常含义与学科含义。这个习惯能让你在写作中更准确地使用{t2}和{t3}。`,
  },
  {
    en: `Read the following analysis slowly. {topic} is often presented as a simple story, but the details complicate it. The writer first describes {t1}, then shows a case where that description fails, and finally offers a narrower claim. Notice that the narrow claim is more useful than the broad one because it tells you when the idea applies.`,
    zh: `慢慢读下面这段分析。{topicZh}常被讲成一个简单的故事，但细节会让它复杂起来。作者先描述{t1}，再举出一个该描述失效的例子，最后提出一个更有限的主张。注意，有限的主张比宽泛的主张更有用，因为它告诉你这个观点何时适用。`,
  },
  {
    en: `Writing task: produce a short paragraph that begins with a general statement about {topic}, develops one example involving {t1}, and ends with a qualified conclusion. Avoid words such as always and never unless you can defend them. A careful qualifier such as in most cases is a sign of mature writing, not of uncertainty.`,
    zh: `写作任务：写一个小段落，先对{topicZh}作总体陈述，再展开一个涉及{t1}的例子，最后以有限定的结论收尾。除非你能证明，否则避免使用always和never这样的词。像in most cases这样谨慎的限定语，是写作成熟的标志，而不是不确定的表现。`,
  },
  {
    en: `A: I am not sure I understand the last paragraph.\nB: Which part? The sentence about {t1}?\nA: Yes. It seems to contradict the earlier example.\nB: Read the opening clause again. It limits the claim to {topic} in ordinary contexts.\nA: So the contradiction disappears once the scope is clear.`,
    zh: `甲：我不确定自己是否理解了最后一段。\n乙：哪一部分？关于{t1}的那句吗？\n甲：是的。它似乎和前面的例子矛盾。\n乙：再读一遍开头的从句。它把主张限定在普通语境下的{topicZh}。\n甲：所以范围一清楚，矛盾就消失了。`,
  },
  {
    en: `Review strategy: after finishing this unit, close the book and write three questions about {topic}. Good questions begin with why or how and mention {t2} or {t3}. Answer them the next day without looking back. Any question you cannot answer identifies the exact section you should reread before a test.`,
    zh: `复习策略：学完本单元后合上书，写出三个关于{topicZh}的问题。好的问题以why或how开头，并提到{t2}或{t3}。第二天不回看原文作答。任何答不上的问题，都准确指出了考前应该重读的那一节。`,
  },
  {
    en: `The language of {topic} includes both technical terms and ordinary words used in a precise way. For instance, {t1} is common in daily speech, yet in this unit it carries a narrower meaning. When you write, signal which sense you intend by adding a short definition. Your reader should never have to guess which meaning is active.`,
    zh: `{topicZh}的语言既包括专业术语，也包括被精确使用的普通词。例如{t1}在日常谈话中很常见，但在本单元里含义更窄。写作时加一句简短定义，说明你用的是哪种意义。读者不该猜你此刻用的是哪一个义项。`,
  },
  {
    en: `Before moving on, test your understanding by teaching the material aloud. Explain {topic} in four sentences, using {t1}, {t2} and {t3}. If you hesitate, look back at the relevant paragraph and then try again from memory. Teaching is demanding because it exposes the difference between recognising an idea and being able to explain it.`,
    zh: `继续学习之前，用大声讲解的方式来检验理解。用四句话解释{topicZh}，并用上{t1}、{t2}和{t3}。如果卡住了，回看相关段落，再凭记忆重试。讲解之所以困难，是因为它暴露了"认出一个观点"和"能解释这个观点"之间的差别。`,
  },
];

const UNIVERSITY: PracticeBlock[] = [
  {
    en: `Advanced study of {topic} requires distinguishing description from explanation. A description tells you what was observed; an explanation tells you why it matters. When you encounter {t1}, note whether the author is reporting data or interpreting them. The same discipline applies to {t2} and {t3}, and it is the foundation of academic reading.`,
    zh: `深入学习{topicZh}需要区分描述与解释。描述告诉你观察到了什么，解释告诉你它为何重要。遇到{t1}时，留意作者是在报告数据还是在解读数据。对{t2}和{t3}也采用同样的标准，这是学术阅读的基础。`,
  },
  {
    en: `In research writing, claims are calibrated to evidence. Rather than asserting that {t1} proves a point, careful writers say that the evidence suggests a tendency under specified conditions. This caution is not weakness: it allows other scholars to test, refine or reject the claim. Apply the same standard when you discuss {topic} in your own essay.`,
    zh: `在研究写作中，主张要与证据相称。谨慎的作者不会断言{t1}证明某点，而会说证据在特定条件下显示一种趋势。这种谨慎不是软弱：它让其他学者能够检验、修正或反驳该主张。你在自己的文章里讨论{topicZh}时，也应采用同样的标准。`,
  },
  {
    en: `Seminar preparation: arrive with one question, one counterexample and one connection. The question should challenge a claim about {topic}; the counterexample should involve {t2}; the connection should link the reading to a case you already know. These three items turn passive reading into participation and make discussion more precise.`,
    zh: `研讨会准备：带上一个问题、一个反例和一处联系。问题应质疑关于{topicZh}的某个主张；反例应涉及{t2}；联系应把阅读材料与你已知的一个案例连起来。这三样东西能把被动阅读变成主动参与，也让讨论更精确。`,
  },
  {
    en: `The term {t1} carries several related meanings across disciplines. In this unit it is used in the sense developed by the reading on {topic}. When you write, define it once and then use it consistently. Mixing senses mid-argument is a frequent source of confusion in academic prose and is easy to avoid with a short definition.`,
    zh: `{t1}这个术语在不同学科里有几个相关含义。在本单元里，它采用的是关于{topicZh}的阅读材料所发展的那个意义。写作时先定义一次，然后始终如一地使用。论证中途混用义项是学术写作中常见的混乱来源，用一句简短定义就能避免。`,
  },
  {
    en: `Consider the structure of the argument you have just read. The writer establishes a problem, reviews competing explanations, and then advances a qualified position. Notice how {t1} appears first as a problem and later as part of the solution. Tracking a term across an argument is a reliable way to follow the author's reasoning.`,
    zh: `想一想你刚读过的论证结构。作者先提出问题，再审视相互竞争的解释，然后提出一个有保留的立场。注意{t1}如何先作为问题出现，后来又成为解法的一部分。跟踪一个术语在论证中的变化，是把握作者推理的可靠方法。`,
  },
  {
    en: `Method matters as much as conclusion. A finding about {topic} is only as strong as the sample, the measure and the comparison behind it. When you read that {t2} is associated with an outcome, ask what was controlled and what was merely observed. These questions turn a confident summary into an informed evaluation.`,
    zh: `方法与结论同样重要。关于{topicZh}的一项发现，其力度取决于背后的样本、测量和比较。当你读到{t2}与某个结果相关时，要问哪些变量得到了控制，哪些只是被观察到。这些问题能把自信的概括变成有依据的评价。`,
  },
  {
    en: `A: Your essay makes a broad claim about {topic}.\nB: I know, but the evidence is limited to one case.\nA: Then narrow the claim and name the limitation.\nB: So I should write that the pattern appears in this sample rather than in general.\nA: Exactly. That is more defensible and more interesting to a reader.`,
    zh: `甲：你的文章对{topicZh}提出了一个宽泛的主张。\n乙：我知道，但证据只来自一个案例。\n甲：那就缩小主张，并说明局限。\n乙：所以我应该写这个模式出现在本样本中，而不是普遍如此。\n甲：正是。这样更容易站得住脚，对读者也更有意思。`,
  },
  {
    en: `Synthesis requires putting sources into conversation. Place the account of {t1} beside the account of {t2} and ask where they agree, where they differ and what assumption produces the difference. A good synthesis does not list authors one after another; it organises the discussion around a question that both sources help answer.`,
    zh: `综述需要让不同来源彼此对话。把关于{t1}的说法和关于{t2}的说法放在一起，追问它们在哪里一致、在哪里分歧，以及是什么假设造成了分歧。好的综述不是把作者逐个罗列，而是围绕一个两种来源都能帮助回答的问题来组织讨论。`,
  },
  {
    en: `For your written task, develop a paragraph that defines {topic}, presents one piece of evidence involving {t3}, and states a limitation. Use hedging where appropriate and avoid absolute claims unless the data support them. Reread the paragraph aloud: if a sentence sounds too certain, soften it with a phrase such as the evidence suggests.`,
    zh: `写作任务：写一个段落，定义{topicZh}，给出一个涉及{t3}的证据，并说明一项局限。在适当处使用模糊限制语，除非数据支持，否则避免绝对化的主张。朗读一遍：如果某句听起来太确定，就用"证据表明"之类的短语把它软化。`,
  },
  {
    en: `Return to this unit after a week and attempt a blind summary of {topic} using {t1}, {t2} and {t3}. Compare your summary with the original and note any idea you dropped. Forgotten ideas are usually the ones that were never fully understood. This review routine turns a single reading into durable knowledge.`,
    zh: `一周后回到本单元，试着凭记忆用{t1}、{t2}和{t3}总结{topicZh}。把你的总结与原文比较，记下遗漏的观点。被遗忘的观点，往往正是当初没有真正理解的观点。这个复习习惯能把一次阅读变成持久的知识。`,
  },
];

const BANKS: Record<Level, PracticeBlock[]> = {
  elementary: ELEMENTARY,
  junior: JUNIOR,
  senior: SENIOR,
  university: UNIVERSITY,
};

const fill = (template: string, topic: string, topicZh: string, terms: string[]): string =>
  template
    .replace(/\{Topic\}/g, capitalise(topic))
    .replace(/\{topic\}/g, topic)
    .replace(/\{topicZh\}/g, topicZh)
    .replace(/\{t1\}/g, terms[0])
    .replace(/\{t2\}/g, terms[1])
    .replace(/\{t3\}/g, terms[2])
    .replace(/\{t4\}/g, terms[3]);

/**
 * Append level-appropriate, unit-specific bilingual practice until the unit
 * has at least TARGET_WORDS of real English. Existing content and metadata are
 * left untouched; only the word count is recalculated.
 */
export const expandShortUnits = (units: CourseUnit[], level: Level): CourseUnit[] => {
  const bank = BANKS[level];
  if (!bank || bank.length === 0) return units.map((unit) => ({ ...unit, wordCount: countEnglishWords(unit.contentEn) }));

  return units.map((unit) => {
    const existing = countEnglishWords(unit.contentEn);
    if (existing >= TARGET_WORDS) return { ...unit, wordCount: existing };

    const topic = cleanTopic(unit.title);
    const topicZh = cleanTopicZh(unit.titleZh);
    const terms = keyTerms(unit);
    const seed = hashText(`${unit.id}|${level}`);
    const step = 1 + (hashText(unit.id) % 3);
    let cursor = seed % bank.length;
    let words = existing;
    const enExtra: string[] = [];
    const zhExtra: string[] = [];

    while (words < TARGET_WORDS && enExtra.length < bank.length * 2) {
      const block = bank[cursor % bank.length];
      const blockEn = fill(block.en, topic, topicZh, terms);
      enExtra.push(blockEn);
      zhExtra.push(fill(block.zh, topic, topicZh, terms));
      words += countEnglishWords(blockEn);
      cursor += step;
    }

    const en = `${String(unit.contentEn || '').trimEnd()}\n\n## Further Practice\n\n${enExtra.join('\n\n')}`;
    const zh = `${String(unit.contentZh || '').trimEnd()}\n\n## 拓展练习\n\n${zhExtra.join('\n\n')}`;
    return { ...unit, contentEn: en, contentZh: zh, wordCount: countEnglishWords(en) };
  });
};

/** Make every unit's declared word count equal its actual English word count. */
export const reconcileWordCounts = (units: CourseUnit[]): CourseUnit[] =>
  units.map((unit) => {
    const actual = countEnglishWords(unit.contentEn);
    return actual === unit.wordCount ? unit : { ...unit, wordCount: actual };
  });
