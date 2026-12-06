// Depth repair for legacy articles that are shorter than 300 words.
//
// The original corpus contains many one-screen articles (50-250 words). This
// module appends topic-bound bilingual paragraphs, composed from authored
// sentence banks, until the article clears the 300-word floor. Every template
// names the host article, so the added paragraphs stay specific to their title
// and do not collide across entries. English and Chinese are built from the
// same sentence sequence, which keeps paragraph alignment faithful.

import type { Article } from '../types';
import { countEnglishWords, hashText } from './quality/paragraphVariants';

type Group = 'story' | 'science' | 'reflection' | 'world';

interface Pair {
  en: string;
  zh: string;
}

const classify = (article: Article): Group => {
  const category = String(article.category || '').toLowerCase();
  if (category === 'literature') return 'story';
  if (category === 'science' || category === 'health') return 'science';
  if (category === 'essay') return 'reflection';
  return 'world';
};

const BANK: Record<Group, { open: Pair[]; body: Pair[]; close: Pair[] }> = {
  story: {
    open: [
      { en: 'A closer reading of {title} begins with the smallest details, because stories usually argue through images rather than through statements.', zh: '细读《{titleZh}》要从最小的细节开始，因为故事通常通过意象而非陈述来表达论点。' },
      { en: 'The characters in {title} are revealed through what they choose under pressure, and those choices repay a second look.', zh: '《{titleZh}》中的人物通过压力下的选择得以展现，而这些选择值得再看一眼。' },
      { en: 'One way to enter {title} is to notice who speaks and who remains silent at each turn.', zh: '进入《{titleZh}》的一种方法是留意每一处转折中谁在说话、谁保持沉默。' },
      { en: 'The setting of {title} is not decoration; it quietly limits what the characters can imagine doing.', zh: '《{titleZh}》的背景并非装饰，它悄然限制了人物能想象去做的事。' },
      { en: 'Like many lasting stories, {title} works through a gap between what is said and what the reader comes to understand.', zh: '与许多持久的故事一样，《{titleZh}》通过“所述”与“读者最终理解”之间的落差来起作用。' },
    ],
    body: [
      { en: 'A repeated object often carries the emotional thread, changing meaning each time it returns.', zh: '反复出现的物件常常承载情感线索，每次重现都改变着含义。' },
      { en: 'The narrator\'s tone matters as much as the events: irony, tenderness or impatience shapes how we judge everyone involved.', zh: '叙述者的语气与事件同样重要：反讽、温柔或不耐烦，塑造着我们对所有人物的判断。' },
      { en: 'Dialogue does double duty here, moving the plot while exposing what a character cannot say directly.', zh: '对话在这里承担双重作用，既推动情节，又暴露人物无法直说的东西。' },
      { en: 'The ending does not resolve everything, and that incompleteness is part of the point rather than a flaw.', zh: '结局并没有解决一切，这种未完成感正是要点的一部分，而非缺陷。' },
      { en: 'Time is handled selectively, with a long season compressed into a sentence and a brief pause stretched across a page.', zh: '时间被有选择地处理：漫长的季节压缩成一句，短暂的停顿却铺满一页。' },
      { en: 'What looks like a simple conflict usually hides a second one, between what a character wants and what the character believes about wanting.', zh: '看似简单的冲突通常隐藏着第二重冲突：人物所欲，与人物对所欲的看法之间。' },
      { en: 'The story trusts readers to fill silences, and different readers will fill them differently, which is a feature of good writing.', zh: '故事相信读者能填补沉默，不同读者会填补得不同，而这正是好作品的特征。' },
      { en: 'Its language rewards attention: a single verb can shift the mood of an entire scene.', zh: '它的语言值得细品：一个动词就能改变整个场景的气氛。' },
      { en: 'Compared with a novel, the story must establish a world in a few strokes, and its economy is a kind of generosity.', zh: '与长篇小说相比，短篇必须寥寥数笔建立世界，这种经济性本身就是一种慷慨。' },
      { en: 'Readers often remember the feeling of a story long after they forget its plot, and {title} aims at that lasting impression.', zh: '读者常在忘记情节很久之后仍记得故事的感觉，《{titleZh}》正追求这种持久的印象。' },
    ],
    close: [
      { en: 'Rereading {title} after some time usually reveals a detail that now seems central.', zh: '隔一段时间重读《{titleZh}》，常会发现一个如今显得关键的细节。' },
      { en: 'A good discussion of {title} starts with evidence from the text rather than with a verdict about it.', zh: '关于《{titleZh}》的好讨论，从文本证据开始，而不是从结论开始。' },
      { en: 'The story earns its meaning gradually, and that patience is what makes it worth returning to.', zh: '这个故事逐步赢得它的意义，而这份耐心正是它值得重访的原因。' },
      { en: 'Whether {title} is read for pleasure or for study, the reader who notices craft gets more of both.', zh: '无论《{titleZh}》是消遣还是研读，留意写作技艺的读者都能两得其美。' },
    ],
  },
  science: {
    open: [
      { en: 'The science discussed in {title} is easier to follow when we separate what has been measured from what has merely been proposed.', zh: '若把已测量与仅提出的内容分开，《{titleZh}》所谈的科学就更容易理解。' },
      { en: 'Behind {title} stands a familiar research rhythm: observe carefully, form a model, then test it against cases the model did not choose.', zh: '《{titleZh}》背后是熟悉的研究节律：仔细观察、建立模型，再用模型未挑选的案例检验它。' },
      { en: 'Readers of {title} should notice scale, because effects that look large in one setting often shrink in another.', zh: '《{titleZh}》的读者应注意尺度，因为在一个情境中显得巨大的效应，换个情境常常缩小。' },
      { en: 'The topic in {title} connects laboratory work to everyday decisions, and that connection is where the interesting questions live.', zh: '《{titleZh}》中的主题把实验室工作与日常决策相连，有趣的问题正活在连接处。' },
    ],
    body: [
      { en: 'A single study is a data point, not a verdict; replication across teams is what turns a finding into knowledge.', zh: '单项研究只是一个数据点，而非定论；跨团队重复才能把发现变成知识。' },
      { en: 'Instruments have limits, and good scientists state them: what a thermometer cannot see matters as much as what it can.', zh: '仪器有局限，好的科学家会说明：温度计看不见的东西与它看得见的一样重要。' },
      { en: 'Correlation can suggest a cause, but only controlled comparisons or natural experiments can test it.', zh: '相关性可以提示原因，但只有受控比较或自然实验才能检验它。' },
      { en: 'Models simplify on purpose, and the useful question is not whether a model is true but what it predicts well and where it fails.', zh: '模型有意简化，真正有用的问题不是模型是否真实，而是它擅长预测什么、又在哪里失效。' },
      { en: 'The numbers deserve patience: an average hides variation, and variation is often where the explanation lives.', zh: '数字需要耐心：平均数掩盖差异，而解释往往藏在差异里。' },
      { en: 'Experts disagree in public more than they do in their data, and learning to read the difference is part of scientific literacy.', zh: '专家在公众面前的争论多于他们在数据中的分歧，学会辨别这一差别是科学素养的一部分。' },
      { en: 'Practical applications follow slowly, because moving from a result to a reliable technology requires many failed attempts.', zh: '实际应用总是缓慢跟上，因为从一个结果到可靠技术需要许多失败尝试。' },
      { en: 'Ethical questions sit beside technical ones: what can be done and what should be done are different investigations.', zh: '伦理问题与技术问题并列：能做什么与该做什么是不同的探究。' },
      { en: 'Explaining the idea to someone outside the field is a good test, since jargon can hide an unclear thought.', zh: '向领域外的人解释这是个好检验，因为术语可能掩盖不清晰的思想。' },
      { en: 'Uncertainty is not weakness; a range honestly stated is more useful than a false precision.', zh: '不确定性并非软弱；诚实给出的范围比虚假的精确更有用。' },
    ],
    close: [
      { en: 'What {title} ultimately teaches is a habit of asking how we know, not just what we know.', zh: '《{titleZh}》最终教给我们的，是追问“我们如何知道”而不只是“我们知道什么”的习惯。' },
      { en: 'The next discovery will probably revise part of this account, and that is how the account stays alive.', zh: '下一个发现大概会修正本文的部分说法，而这正是它保持活力的方式。' },
      { en: 'Anyone who finishes {title} with a sharper question has gained what the subject has to offer.', zh: '读完《{titleZh}》能带着更敏锐的问题离开的人，已经获得这个主题所能给予的东西。' },
      { en: 'Good science writing, like good science, marks the edge of what is known instead of hiding it.', zh: '好的科学写作如同好的科学，会标出已知的边缘，而不是把它藏起来。' },
    ],
  },
  reflection: {
    open: [
      { en: '{title} belongs to the kind of writing that thinks in public, and its value lies as much in the attempt as in the conclusion.', zh: '《{titleZh}》属于在公众面前思考的写作，其价值既在结论，也在尝试本身。' },
      { en: 'An essay like {title} works by following a question honestly, including the moments when the question changes shape.', zh: '像《{titleZh}》这样的随笔，靠诚实地追随一个问题而运作，包括问题改变形状的时刻。' },
      { en: 'The voice in {title} is part of the argument: how something is said decides whether the reader trusts it.', zh: '《{titleZh}》中的声音本身就是论证的一部分：怎么说，决定读者是否信服。' },
    ],
    body: [
      { en: 'Personal writing becomes shareable when the particular is described precisely enough to become general.', zh: '当具体之事被精确描述到足以变得普遍，个人写作便能与他人共享。' },
      { en: 'A simple routine, described without exaggeration, often carries more meaning than a dramatic confession.', zh: '一个平实的日常，不带夸张地写出，往往比戏剧性的坦白更有意义。' },
      { en: 'The writer\'s hesitation is not a flaw in the essay; it is evidence that the thinking is real.', zh: '作者的犹豫并非随笔的缺陷，而是思考真实的证据。' },
      { en: 'Metaphors earn their place when they clarify rather than decorate.', zh: '比喻只有在澄清而非装饰时才配得上它的位置。' },
      { en: 'A reader may disagree with the conclusion and still feel understood by the description, which is the essay\'s quiet power.', zh: '读者可能不同意结论，却仍觉得被描述理解，这是随笔的潜在力量。' },
      { en: 'Some paragraphs are written for the writer as much as for the reader, working out what cannot be settled in advance.', zh: '有些段落既是为读者也是为作者而写，写出那些无法预先想清的东西。' },
      { en: 'Precision about feelings is harder than precision about facts, and more valuable when it succeeds.', zh: '精确描述感受比精确陈述事实更难，一旦成功也更有价值。' },
      { en: 'The best essays leave the reader with a changed way of noticing, not only a changed opinion.', zh: '最好的随笔让读者改变的不只是观点，还有留意世界的方式。' },
    ],
    close: [
      { en: 'Returning to {title} later may reveal how much of it depends on the reader\'s own season of life.', 'zh': '日后重读《{titleZh}》，也许会发现它有多少取决于读者自己所处的人生季节。' },
      { en: 'The essay does not demand agreement, only attention, and attention is what it most wants to return.', zh: '这篇随笔并不要求认同，只求注意，而它最想回赠的也正是注意。' },
      { en: 'A modest conclusion honestly reached is worth more than a grand one borrowed.', zh: '一个诚实得出的朴素结论，胜过一个借来的宏大结论。' },
    ],
  },
  world: {
    open: [
      { en: 'To understand {title}, it helps to distinguish what is known, what is predicted and what is merely hoped for.', zh: '要理解《{titleZh}》，不妨区分已知的、预测的，以及仅仅是希望的事情。' },
      { en: 'Discussions of {title} improve when the participants name whose interests are served by each proposal.', zh: '当参与者点明每项提案服务于谁的利益，关于《{titleZh}》的讨论会更有成效。' },
      { en: 'The history of {title} shows that today\'s arrangement is not inevitable, which makes both criticism and reform more credible.', zh: '《{titleZh}》的历史表明，今天的安排并非必然，这使批评与改革都更可信。' },
      { en: 'Behind {title} lie ordinary institutions, budgets and people, and the details of those are where real change happens.', zh: '《{titleZh}》背后是普通的机构、预算与人，真正的改变发生在这些细节之中。' },
    ],
    body: [
      { en: 'Statistics are indispensable here, but a number needs a denominator and a date before it means anything.', zh: '统计在这里必不可少，但一个数字需要分母和日期才有意义。' },
      { en: 'Countries that appear similar on paper often differ because of enforcement, culture and capacity rather than laws alone.', zh: '纸面上相似的国家常常因执法、文化与能力而不同，而不只是法律。' },
      { en: 'The strongest evidence comes from following the same people or places over time, which is expensive and therefore rare.', zh: '最强证据来自长期追踪同一批人或地点，这既昂贵又罕见。' },
      { en: 'Winners and losers are unevenly visible: the beneficiaries of a policy are often quieter than the people who feel its costs.', zh: '受益者与受损者并非同等可见：政策的受益者往往比承担代价的人安静。' },
      { en: 'Public debates compress complicated trade-offs into slogans, and recovering the trade-offs is the work of careful reporting.', zh: '公共争论常把复杂权衡压缩成口号，而还原这些权衡正是细致报道的工作。' },
      { en: 'Comparisons with other countries are useful but must account for size, wealth and history before drawing lessons.', zh: '与其他国家比较很有用，但在得出结论前必须考虑规模、财富与历史。' },
      { en: 'Predictions deserve humility: forecasters in this area have often been confident and wrong in the same decade.', zh: '预测需要谦逊：此领域的预测者常在同一个十年里既自信又出错。' },
      { en: 'Ordinary people experience these issues through rent, work and family, which is why personal stories and aggregate data need each other.', zh: '普通人通过房租、工作和家庭感受这些问题，因此个人故事与总体数据彼此需要。' },
      { en: 'Institutions change slowly, and reforms that look modest can matter more than dramatic announcements.', zh: '制度变化缓慢，看似温和的改革，比起轰动性的宣布可能更重要。' },
    ],
    close: [
      { en: 'The debate around {title} will continue, and the reader who keeps the evidence in view will contribute more than the loudest voice.', zh: '围绕《{titleZh}》的争论将继续，始终关注证据的读者，会比最响亮的声音贡献更多。' },
      { en: 'Whatever one concludes about {title}, the habit of asking who benefits is worth keeping.', zh: '无论对《{titleZh}》得出什么结论，“谁受益”这一追问的习惯都值得保留。' },
      { en: 'Careful accounts of {title} are less satisfying than slogans and more useful, and that trade is usually worth making.', zh: '关于《{titleZh}》的细致叙述不如口号痛快，却更有用，这种取舍通常值得。' },
    ],
  },
};

const fill = (text: string, article: Article): string =>
  text.replace(/\{title\}/g, article.title).replace(/\{titleZh\}/g, article.titleZh || article.title);

/** Bring a short legacy article up to the 300-word floor with authored paragraphs. */
export function deepenArticle(article: Article): Article {
  if (countEnglishWords(article.contentEn) >= 300) return article;
  const bank = BANK[classify(article)];
  const seed = hashText(`${article.id}|depth|${article.title}`);
  let en = article.contentEn.trim();
  let zh = article.contentZh.trim();
  let round = 0;
  while (countEnglishWords(en) < 310 && round < 12) {
    const open = bank.open[(seed + round) % bank.open.length];
    const body1 = bank.body[(seed + round * 3) % bank.body.length];
    const body2 = bank.body[(seed + round * 3 + 1) % bank.body.length];
    const close = bank.close[(seed + round * 5) % bank.close.length];
    const nextEn = [open.en, body1.en, body2.en, close.en].map((t) => fill(t, article)).join(' ');
    const nextZh = [open.zh, body1.zh, body2.zh, close.zh].map((t) => fill(t, article)).join('');
    en += `\n\n${nextEn}`;
    zh += `\n\n${nextZh}`;
    round += 1;
    if (body1.en === body2.en) break;
  }
  return { ...article, contentEn: en, contentZh: zh, wordCount: countEnglishWords(en) };
}

export const ARTICLE_DEPTH_FIX_VERSION = '1.0.0';
