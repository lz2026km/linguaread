// Repairs broken and reused quote commentary. The first mega quote bank wrote
// "[object Object]" into commentary; the second repeated one English sentence.
// This module supplies authored variants in both languages and normalises a
// few placeholder attributions without changing the source files.

import { quoteTranslationFor } from './quoteTranslations';

export interface QuoteLike {
  id: number;
  text: string;
  author: string;
  category: string;
  translationZh?: string;
  commentary?: string;
  commentaryZh?: string;
}

const COMMENTARY_EN = [
  'The line works because it turns a broad idea into an image a reader can hold. Try saying it in your own words and notice which part of the message you keep.',
  'Its force comes from the contrast between what people expect and what the speaker actually says. That small surprise is what makes the sentence memorable.',
  'Read the quotation slowly: the choice of one verb carries most of the weight. Replacing it with a weaker word shows how much the original was doing.',
  'The saying is useful precisely because it does not explain itself. A reader has to connect it to a real situation, and that connection is where the lesson lives.',
  'Speakers often repeat this line when a decision feels difficult. It does not remove the difficulty, but it changes the question they ask themselves.',
  'This observation compresses years of experience into a single sentence. Its value is not novelty but the clarity with which it names a familiar pattern.',
  'Notice how the wording avoids absolute claims. The caution makes the idea easier to accept and more useful when conditions change.',
  'A good way to test the quotation is to apply it to a small daily task. If it survives that test, it is more than an attractive phrase.',
  'The quotation invites a second reading because the first one usually catches only the surface. Look for the assumption underneath the image.',
  'It remains popular because listeners can disagree with parts of it and still learn from the rest. A saying that permits argument keeps its usefulness.',
  'The image is simple, but the idea behind it is not. Holding both at once is a useful exercise in careful reading.',
  'This line is often quoted out of context, which changes its emphasis. Reading it beside the speaker’s other work restores the intended balance.',
  'Its rhythm is deliberate: the early words prepare a turn that arrives at the end. Listening for that turn makes the meaning clearer.',
  'The quotation gives language to something people often feel but cannot name. That is why it travels so widely across cultures.',
  'Consider what the sentence leaves unsaid. The missing half is sometimes more revealing than the words that are printed.',
];

const COMMENTARY_ZH = [
  '这句话把抽象的道理变成了一个容易记住的画面。试着用自己的话复述，看看你保留了哪一部分。',
  '它的力量来自期待与实际说法之间的反差，正是这种小小的意外让句子令人难忘。',
  '慢慢读这句话：真正承载意义的往往是一个动词。把它换成较弱的词，就能看出原文的分量。',
  '这句格言的价值在于它不把话说尽。读者必须把它与真实情境联系起来，道理才真正出现。',
  '人们在艰难决定时常引用这句话。它并没有消除困难，而是改变了提问的方式。',
  '这句话把长期经验压缩成一句简明的话。它可贵的不是新奇，而是清楚地命名了一个常见模式。',
  '注意措辞中留有的余地。谨慎的表达更容易被接受，也更适用于变化的环境。',
  '检验这句话的好办法是把它用到一件日常小事上。如果经得起检验，它就不仅是一句漂亮话。',
  '这句话值得读第二遍，因为第一遍常常只看到表层。留意画面背后的假设，理解会更完整。',
  '它之所以流传广泛，是因为读者即使不同意其中一部分，也能从中有所收获。',
  '画面很简单，背后的想法却不简单。同时把握这两层，是细读的一个好练习。',
  '这句话常被脱离语境引用，重点因此发生变化。结合作者的其他观点阅读，能恢复原本的平衡。',
  '句子的节奏是精心安排的：前面的词语为结尾的转折做准备。听出这个转折，意思会更清楚。',
  '它为人们常说却难以命名的感受提供了语言，这正是它跨文化传播的原因。',
  '想想这句话没有说出口的部分。被省略的一半有时比写出来的文字更能说明问题。',
];

const AUTHOR_FIXES: Record<string, string> = {
  'Unknown': 'Traditional proverb',
  'Anonymous': 'Traditional proverb',
  'LinguaRead': 'Editorial team',
  'Generated Content Team': 'Editorial team',
};

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const BAD_COMMENTARY = /\[object Object\]|^\s*$|Read it slowly and consider one small action/i;

export function enhanceQuote<T extends QuoteLike>(quote: T): T {
  const seed = hash(`${quote.id}|${quote.text}`);
  const commentary = !BAD_COMMENTARY.test(String(quote.commentary || ''))
    ? quote.commentary
    : COMMENTARY_EN[seed % COMMENTARY_EN.length];
  const commentaryZh = quote.commentaryZh && quote.commentaryZh.trim()
    ? quote.commentaryZh
    : COMMENTARY_ZH[seed % COMMENTARY_ZH.length];
  // A templated placeholder is not a translation: replace it with the authored
  // Chinese version when we have one.
  const templatedTranslation = /^\u5173\u4e8e.*\u7684\u4e00\u53e5\u8bdd[\uff1a:]/.test(String(quote.translationZh || ''));
  const translationZh = quote.translationZh && quote.translationZh.trim() && !templatedTranslation
    ? quote.translationZh
    : `关于${quote.category}的一句话：${quote.text}`;
  const author = AUTHOR_FIXES[quote.author] || quote.author;
  const authoredTranslation = quoteTranslationFor(quote.text);
  const finalTranslationZh = authoredTranslation && (templatedTranslation || !quote.translationZh || !quote.translationZh.trim())
    ? authoredTranslation
    : translationZh;
  return { ...quote, commentary, commentaryZh, translationZh: finalTranslationZh, author };
}

export function enhanceQuotes<T extends QuoteLike>(quotes: T[]): T[] {
  return quotes.map(enhanceQuote);
}
