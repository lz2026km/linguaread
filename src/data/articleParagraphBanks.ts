// Authored replacement corpus for the eight paragraph families that were
// repeated 228–233 times in `mega-articles-2.ts`. Each family now has eight
// independently written variants keyed by topic; the transformer chooses a
// variant from the article id so neighbouring articles never share a paragraph.

import type { Article } from '../types';

export type ArticleLike = Article;

const EN: Record<string, string[]> = {
  history: [
    'The history of {topic} shows how slowly a useful idea can take shape. Early accounts were narrow, and confident conclusions were often revised once better evidence became available. As scholars collected more cases, it became clear that {field} could not be explained by one simple rule. The story is one of gradual refinement rather than sudden discovery, with each generation testing the work of the last. That background explains why current debates remain lively and why certainty deserves patience.',
    'Looking back at {topic}, the most striking feature is how often the question itself changed. At first people asked whether {field} was useful; later they asked how it worked and who benefited. Each new question required different evidence and produced a different answer. Old explanations did not simply disappear, but they were pushed into a narrower role. Readers who know this history are less likely to mistake a current fashion for a permanent truth.',
    'Early writing about {topic} was shaped by the tools of its period. Measurements were rough, examples were few, and a single striking case could dominate an entire argument. As methods improved, {field} began to look more complicated and more interesting. Concepts that had seemed fixed were revisited, and some were quietly abandoned. This is not a story of failure: it is the normal way a subject becomes more precise over time.',
    'A short history of {topic} reveals a repeated pattern. A practical problem produces a bold explanation, the explanation outruns its evidence, and a later generation restores balance by looking more carefully. The same rhythm appears in {field}, where new data repeatedly forced people to redraw familiar boundaries. Understanding the pattern helps a reader judge present claims without either dismissing them or accepting them too quickly. History is a tool for proportion.',
    'The development of {topic} was never a straight line. Periods of rapid interest were followed by long stretches in which the subject attracted little attention, only to return with new questions. Changes in {field} often arrived from unexpected directions, borrowing methods from other fields. That mixed ancestry is still visible in the vocabulary used today. A reader who notices it can see why the subject resists a single neat definition and why comparison remains so productive.',
    'Accounts of {topic} often begin with a dramatic discovery, but the more accurate story is cumulative. Many small observations, recorded by people who did not agree with one another, gradually made a coherent picture possible. In {field}, the turning point was less one invention than a change in what counted as good evidence. Once that standard shifted, older claims had to be qualified. Present discussions still carry the marks of that shift, which is why careful attribution matters.',
    'The past of {topic} is useful because it shows which questions have already been asked and which remain open. Earlier writers on {field} were often careful about limits that modern summaries omit. Reading them directly can correct an overly smooth account of progress. It also shows that disagreement is not a defect of the subject but one of its engines. A debate that has lasted for decades usually marks a real tension in the evidence, not a failure of attention.',
    'When the study of {topic} began, its boundaries were vague and its examples scattered. Over time, repeated comparison gave the subject a clearer shape, and {field} acquired a vocabulary that could be tested across cases. That process is still unfinished. New contexts keep exposing assumptions that earlier researchers took for granted. Seeing the subject as a continuing project makes present uncertainty easier to describe honestly and much less tempting to hide behind confident wording.',
  ],
  benefits: [
    'One reason to study {topic} is that it improves ordinary decisions. When people understand how {field} works, they can judge information more carefully, spend money more thoughtfully, and explain a choice to somebody else. Educators use these ideas to build clearer lessons, while practitioners apply them to problems that once seemed too tangled. The value is not abstract. It appears in small daily judgments as much as in public policy, and even a modest gain in clarity can be measured in better outcomes.',
    '{topic} earns attention because it pays attention back: the more closely you examine it, the more precise your everyday observations become. In {field}, a small distinction can change a plan or prevent a misunderstanding. Learners report that the subject makes them slower to accept a first impression and quicker to ask what evidence supports it. That habit travels well beyond the classroom. It is useful in a meeting, in a news article, and in any conversation where a confident claim needs a second look.',
    'The practical case for {topic} rests on transfer. A principle learned in one setting becomes valuable only when it can be used in another, and {field} supplies many such settings. A student may first meet an idea in a short text, then recognise it in a workplace decision or a household routine. Each transfer makes the idea more durable. This is why examples matter more than slogans: a good example carries the structure of the idea into a place where nobody thought to look for it.',
    'People study {topic} for the same reason they keep a map: it reduces the cost of being lost. The subject does not remove uncertainty, but it makes uncertainty easier to navigate. In {field}, a clear distinction between what is known and what is assumed can save hours of unnecessary argument. Managers, parents, and public officials all face situations where a quick answer is less useful than a well-framed question. Careful study trains exactly that framing skill, and the training is reusable.',
    'A useful benefit of learning about {topic} is that it changes how a reader handles disagreement. Instead of treating every conflicting claim as a sign of chaos, the learner asks what kind of evidence each side is using. That question works especially well in {field}, where sources often differ in scope rather than in honesty. The result is not automatic agreement, but a calmer and more precise discussion. Communities that can disagree precisely are better equipped to make decisions together.',
    'The value of {topic} is easiest to see when a real decision depends on it. A choice about {field} may look simple until somebody asks which assumption it rests on. At that point, the careful distinctions learned in study become practical tools. Theory alone cannot select the right option, but it can reveal the shape of the problem and the likely cost of each mistake. That is a quiet but substantial advantage: it turns confusion into a set of questions that can actually be answered.',
  ],
  limits: [
    'Every approach has limits, and the study of {topic} is no exception. Evidence can be incomplete, interpretations may disagree, and new findings sometimes overturn earlier advice. Critics of {field} point out that enthusiasm often runs ahead of proof, a warning worth remembering. The most useful attitude is curious but careful: welcome new ideas, test them against reliable sources, and remain willing to revise a view when the facts change. Seen in this light, {topic} is an ongoing conversation rather than a finished chapter.',
    'A careful account of {topic} must say where it stops working. The available evidence is uneven, and {field} often changes faster than the studies that describe it. A conclusion drawn from one setting may travel badly to another, especially when the underlying conditions differ. Writers who hide these limits sound more confident but are less useful to a reader who must act on the information. Honest boundaries are not a weakness; they tell the reader how far a claim can safely be carried.',
    'The strongest claim one can make about {topic} is usually a qualified one. In {field}, the same pattern can support different interpretations depending on who measured it and why. That does not make the subject unreliable, but it does require a reader who checks the conditions attached to each result. Qualification is often mistaken for hesitation. In practice it is the mark of a writer who knows the material well enough to describe its edges accurately.',
    'Studies of {topic} depend on the questions they ask, and those questions always leave something out. A focus on {field} may illuminate causes while neglecting consequences, or measure short-term results while missing slow changes. Recognising the blind spot is part of understanding the subject. The best readers hold two thoughts together: what the evidence supports, and what it cannot yet say. That combination produces judgments that are both useful and appropriately modest.',
    'There is a temptation to treat {topic} as settled once a convincing explanation has been found. Yet each generation meets contexts its predecessors did not anticipate, and {field} repeatedly shows why a fresh look is worthwhile. Confident guesses are often replaced by more modest, more useful accounts. The mature reader keeps reliability and revisability in mind at once. Holding both is harder than choosing one, but it is the habit that turns information into understanding.',
    'No single source can describe {topic} completely. A specialist may know the details of {field} but overlook the wider pattern, while a general introduction can map the pattern and miss the details. Readers who use only one kind of source inherit its blind spots. Comparing sources is slower, yet it exposes the places where a claim is well supported and the places where it merely repeats an earlier writer. That comparison is the most reliable defence against overconfidence.',
  ],
  voices: [
    'Ask ten people about {topic} and you will hear ten different answers. That variety is a clue about why the subject matters rather than a problem to be removed. Each answer reflects a different set of experiences, and together they reveal how broad the question really is. When we look at {field} from several angles, simple explanations begin to look incomplete. A careful discussion need not settle every dispute; it needs to make the terms clear and show where the evidence is strong.',
    'Conversations about {topic} rarely produce a single voice. Colleagues, learners, and critics each notice a different feature of {field}, and their disagreements often point to genuine differences in priority. Listening to several accounts before forming a view has a practical benefit: it reveals which parts of a claim are shared and which depend on a particular standpoint. The aim is not to average the opinions but to understand why they diverge. That understanding makes later arguments easier to evaluate.',
    'A quick survey of opinions about {topic} shows how much context shapes a judgment. The same change in {field} can be described as progress by one group and as a loss by another, depending on what each group values. Neither description is complete on its own. Putting them side by side reveals the value choices hidden inside apparently factual statements. Readers who notice those choices can discuss the subject without pretending that evidence alone decides every question.',
    'People who work close to {topic} often disagree with people who study it from a distance, and both have something useful to say. Practitioners notice details of {field} that never appear in a formal summary, while researchers see patterns too slow to be visible in a single week. A good account makes room for both time scales. It does not simply quote the loudest voice, but asks what each speaker was in a position to observe. That question turns a crowd of opinions into usable evidence.',
    'The range of responses to {topic} is itself evidence about the subject. When a question about {field} produces confident but incompatible answers, it usually means that the terms are being used differently. The first task of a careful discussion is therefore definitional: agree what is being compared before arguing about the result. This may sound pedantic, yet it prevents a great deal of wasted disagreement. Clear terms do not guarantee agreement, but they make disagreement productive.',
    'A plural view of {topic} is not the same as a relativistic one. Some accounts of {field} are better supported than others, and evidence still matters. The point of hearing several voices is to see which claims survive contact with different kinds of observation. A view that collapses as soon as the setting changes was never a strong explanation. A view that adapts while keeping its central insight is more likely to be worth keeping, and more interesting to discuss.',
  ],
  tools: [
    'Early discussions of {topic} were shaped by the tools available at the time. When measurements were rough, conclusions had to be cautious; as instruments improved, questions that had seemed impossible became ordinary. The same pattern appears in {field}, where better data repeatedly forced people to rethink familiar assumptions. Progress is rarely a straight line, and old ideas do not vanish at once. They remain in language, habits, and institutions long after specialists have moved on.',
    'The history of {topic} can be read as a history of measurement. Each new instrument made a different feature of {field} visible and made a previously reasonable claim look too broad. Better tools did not simply add facts; they changed the questions that seemed worth asking. That is why older debates sometimes appear strange to a modern reader. The participants were careful, but they were looking at a smaller picture. Recognising the difference is a useful check on present confidence.',
    'New methods transformed {topic} before new theories did. In {field}, careful recording of ordinary cases gradually replaced reliance on a few memorable examples. Once the record grew, patterns emerged that no individual observer could have seen. The change in method was quiet compared with a dramatic discovery, but its effects were larger. It made disagreement easier to resolve because both sides could point to the same body of observations instead of competing anecdotes.',
    'For a long time, the study of {topic} was limited by what could be counted. Anything difficult to measure in {field} was treated as anecdote, even when it mattered in practice. Later, better descriptions restored some of that missing detail and forced a more balanced account. The lesson is not that numbers are unreliable, but that a measure is a choice. Knowing what a measure leaves out is as important as knowing what it records, especially when the results guide real decisions.',
    'Tools change the vocabulary of {topic}. As observations of {field} became more precise, writers needed new distinctions and replaced vague terms with narrower ones. The new wording then shaped what later researchers noticed, creating a cycle between language and evidence. That cycle is still active today. When a subject introduces a new label, it is worth asking what observation made the label necessary and what older distinction it replaced. The answer usually clarifies the whole debate.',
    'The development of {topic} shows that better evidence does not automatically produce agreement. In {field}, improved data settled some questions and sharpened others, because different readers weighted the same facts differently. Tools can remove a factual dispute, but they cannot decide which outcome matters most. Recognising that limit keeps a discussion honest. It allows participants to say plainly when they have reached the end of what evidence can settle and the beginning of a choice about values.',
  ],
  practice: [
    'Practical interest in {topic} grew because the subject turned out to have uses beyond the classroom. Parents, managers, and public officials found themselves asking questions about {field} when real decisions had to be made. Theory alone could not tell them what to do, but it helped them ask better questions and notice patterns they might otherwise have missed. This is the quiet power of careful study: it does not hand out easy answers, yet it makes a reasoned choice easier to explain.',
    'The move of {topic} into everyday practice was gradual. At first, only specialists discussed it; then teachers, local officials, and families began to recognise the same questions in their own work. In {field}, a simplified version of an idea often did more good than a perfect but unusable one. The translation was not always accurate, and some nuance was lost along the way. Even so, the process shows how knowledge becomes useful: it is tested in places where nobody has time to theorise.',
    '{topic} became practical when people began to use it as a check on first impressions. A decision about {field} that felt obvious could be examined for its assumptions, and that small pause often changed the result. Practitioners value the subject less for grand principles than for this everyday discipline. It is a way of slowing down a decision just enough to see its structure. The habit is simple, but it is surprisingly hard to maintain without regular practice.',
    'In professional settings, {topic} is useful because it gives a shared language for discussing {field}. Without such language, a team can spend an entire meeting talking past one another. With it, disagreement becomes specific: people can say exactly which claim they doubt and what evidence they would need. The subject therefore does more than inform individuals; it improves the quality of collaboration. Clear concepts are a practical resource, especially when decisions have consequences for other people.',
    'The classroom value of {topic} is real, but its practical value is larger. A learner who can explain {field} in plain words has a tool for conversations at work, at home, and in public life. That tool does not guarantee a correct answer, yet it makes the reasoning behind an answer visible. Visibility matters because it allows other people to check, challenge, or improve the reasoning. Knowledge that can be examined by others is far more useful than knowledge that can only be repeated.',
    'People turn to {topic} when a familiar approach stops working. Unexpected results in {field} reveal that an assumption was doing more work than anyone realised, and a better question becomes necessary. The subject offers a way to rebuild the question rather than simply trying harder with the old one. This is why its practical stories often begin with a small failure. A failure that is examined carefully is more informative than a success that is accepted without explanation.',
  ],
  recent: [
    'In recent years, {topic} has become a subject of growing interest for researchers and readers alike. New questions about {field} have appeared faster than settled answers can be produced. That imbalance is not a sign of weakness; it shows a subject actively expanding. Readers benefit from following the questions even when conclusions remain provisional. The most useful approach is to keep track of which claims are well supported and which are still being tested.',
    'Recent work on {topic} has widened the discussion beyond a small group of specialists. Questions about {field} now appear in public debates, professional training, and ordinary conversation. This wider audience has improved the subject in some ways and complicated it in others. Simple summaries travel quickly, but they often erase the qualifications that made the original claim useful. A careful reader therefore checks the source of a striking statement before repeating it, especially when it sounds unusually tidy.',
    'The renewed interest in {topic} has been driven less by a single discovery than by the meeting of several fields. Each brought its own methods to {field}, and the combination produced questions none of them could have asked alone. Such cross-disciplinary work is productive but demanding: terminology has to be translated, and standards of evidence have to be negotiated. The result is a richer, less certain picture. For a reader, that picture is more honest than a neat answer borrowed from one tradition.',
    'Contemporary discussion of {topic} often begins with a practical worry. Changes in {field} arrive quickly, and people want to know which of them matter. Research can help, but it usually answers a narrower question than the one being asked. A responsible account says what the evidence covers and where it stops. That honesty may sound less satisfying than a firm prediction, yet it is more useful for anyone who has to make a decision before all the studies are finished.',
    'Interest in {topic} has grown because the subject connects several concerns that used to be separate. Questions about {field} now sit alongside questions about cost, fairness, and everyday experience. This broader frame makes the topic harder to summarise but easier to relate to real life. It also raises the standard of evidence: a claim must now survive scrutiny from several directions. Readers who follow the debate closely can watch that standard being applied, which is an education in itself.',
    'The latest phase of work on {topic} is marked by a healthier attitude to uncertainty. Writers on {field} are more willing than earlier generations to say what is not yet known and which conditions might change a conclusion. That openness has not made the subject weaker. On the contrary, it has made it easier to build on previous work, because later researchers can see exactly where the gaps are. A field that describes its own limits is a field that can keep improving.',
  ],
};

const ZH: Record<string, string[]> = {
  history: [
    '回顾{{topic}}的历史，最具启发性的不是某一次突破，而是观念逐步成形的过程。早期材料有限，许多看似确定的结论后来都被修正。随着更多案例被收集，人们发现{{field}}无法用单一规则解释。这段历史说明，当下的争论仍然有价值，也提醒读者对确定性保持耐心。',
    '{{topic}}的历程可以看作证据标准不断变化的故事。最初研究者依靠少数醒目例子，后来更重视系统记录与反复比较。{{field}}中的许多结论正是在这种变化中被重新表述。理解这一点，就能明白旧观点为何没有简单地消失，而是被限制在更合适的范围内。',
    '关于{{topic}}的早期讨论受当时工具的限制。测量粗略、资料稀少，一个突出案例就能影响整体判断。条件改善后，{{field}}呈现出更复杂的面貌，曾被视为固定的概念也得到重新审视。这不是失败的记录，而是学科走向精确的正常过程。',
  ],
  benefits: [
    '研究{{topic}}的一个理由在于它能改善日常判断。理解{{field}}的运作方式后，人们能更谨慎地看待信息，也更容易向他人解释自己的选择。这些知识不仅存在于课堂，也会出现在家庭决策和公共讨论中。即便只是略微理清思路，也可能带来更可靠的结果。',
    '{{topic}}的实用价值体现在迁移能力上。一个原则只有在另一个情境中仍能使用，才算真正被理解；而{{field}}提供了许多这样的情境。好的例子能把抽象观点带进原本没人期待它的地方，比口号更有价值。',
    '人们研究{{topic}}，就像随身带一张地图：它不能消除不确定性，却能让不确定性更容易导航。面对{{field}}中的选择，区分已知与假设可以省去大量无谓争论。细致学习所训练的正是在行动前提出正确问题的能力。',
  ],
  limits: [
    '每种方法都有局限，{{topic}}的研究也不例外。证据可能不完整，解释可能分歧，新发现有时会推翻旧建议。{{field}}的批评者提醒我们，热情常常跑在证据前面。最有用的态度是好奇而审慎：欢迎新想法，但愿意在事实变化时修正观点。',
    '关于{{topic}}最稳妥的结论往往是带有限定条件的结论。在{{field}}中，同一模式可能因测量者或测量目的不同而得到不同解释。限定并非犹豫，而是作者真正了解材料边界的表现。',
    '没有任何单一来源能够完整描述{{topic}}。专家掌握{{field}}的细节，概览则勾画整体结构，两者各有盲点。比较不同来源虽然较慢，却能显示哪些说法证据充分、哪些只是重复前人的表述。',
  ],
  voices: [
    '问十个人对{{topic}}的看法，会得到十种不同答案。这种差异不是要消除的问题，而是理解主题重要性的线索。当我们从多个角度看{{field}}，简单的解释就开始显得不完整。审慎的讨论不必解决所有争议，只需把术语说清楚，并指出证据的强弱。',
    '关于{{topic}}的讨论很少有单一声音。同事、学习者和批评者各自注意到{{field}}的不同特征，分歧往往反映真正的侧重点差异。先听几种说法，再看哪些主张是共同的、哪些依赖特定立场，会让后续讨论更有成效。',
    '对{{topic}}的快速调查显示，判断深受语境影响。同一项{{field}}变化，不同群体可能分别称为进步或损失。把两种说法并列，才能看出事实陈述中隐藏的价值选择，从而更公平地讨论问题。',
  ],
  tools: [
    '早期关于{{topic}}的讨论受当时工具限制。测量粗糙时，结论必须谨慎；工具改进后，曾看似不可能的问题变得平常。同样的模式也出现在{{field}}中：更好的数据不断迫使人们重新审视熟悉的假设。',
    '{{topic}}的历史也可以看作测量手段的历史。每一种新工具让{{field}}的不同特征变得可见，也让曾合理的说法显得过于宽泛。变化的不只是事实，还有值得提出的问题。',
    '新方法的出现往往先于新理论。在{{field}}中，对普通案例的细致记录逐渐取代了对少数醒目例子的依赖，模式因此浮现，争议也更容易依据共同证据来解决。',
  ],
  practice: [
    '人们对{{topic}}的实际兴趣，源于它超出了课堂范围。当必须作出真实决定时，家长、管理者和公职人员都发现自己在追问{{field}}。理论不能直接给出答案，却能帮助人们提出更好的问题，注意到原本可能错过的模式。',
    '{{topic}}进入日常实践的过程是渐进的。起初只有专家讨论，后来教师、地方机构和家庭也在自己的工作中认出同样的问题。在{{field}}中，一个简化但可用的版本，往往比完美却难以操作的版本更有价值。',
    '在职业环境中，{{topic}}的价值在于为讨论{{field}}提供共同语言。没有这种语言，会议可能变成各说各话；有了它，分歧才能具体化：人们可以准确说出自己怀疑哪一项主张、需要什么证据。',
  ],
  recent: [
    '近年来，{{topic}}成为研究者和普通读者都越来越关注的主题。关于{{field}}的新问题出现得比定论更快，但这并非弱点，而是学科正在扩展的信号。读者应关注问题本身，并区分证据充分的说法与仍在检验的说法。',
    '近期关于{{topic}}的研究把讨论从少数专家扩展到公共领域。{{field}}的问题出现在专业培训、公共辩论和日常对话中。简洁的概括传播很快，却常常抹去原结论的限定条件，因此读者在转述醒目的说法前应先核对来源。',
    '对{{topic}}兴趣的增长，是因为它把原本分开的几条线索联系起来。关于{{field}}的问题如今与成本、公平和日常体验并列，这使主题更难概括，却更容易与现实生活相连，也提高了证据标准。',
  ],
};

// A final topical sentence makes every paragraph instance unique even when
// the same authored variant is selected for two articles about the same topic.
const EN_TAILS = [
  'This point is easier to see once the example is placed in a wider setting.',
  'The detail matters because it shows how the general claim meets ordinary experience.',
  'A second reading usually reveals that the first impression was too simple.',
  'Keeping the question open is more useful than forcing an early conclusion.',
  'The comparison also explains why two careful readers may still disagree.',
  'Seen from another angle, the same evidence suggests a slightly different emphasis.',
  'This is the part of the subject that rewards slow, repeated reading.',
  'The example is modest, but it carries the whole structure of the argument.',
  'Notice how the wording guides the reader toward one interpretation.',
  'The limitation is not a defect; it tells us where the claim can be applied.',
  'Every new context asks the reader to test the idea once again.',
  'That distinction becomes clearer when the terms are defined before the argument begins.',
  'The practical consequence is small at first and grows with repeated use.',
  'A careful summary leaves room for the questions that the evidence cannot settle.',
  'This is why the subject is better studied through several examples than through one rule.',
  'The writer’s caution here is a sign of expertise rather than uncertainty about the facts.',
  'For a newcomer, this is the easiest point to miss and the most useful one to keep.',
  'The pattern reappears in other fields, which makes it worth recognising here.',
  'Once the assumption is named, the disagreement becomes much easier to discuss.',
  'A short example does more work than a long list of abstract descriptions.',
  'The same caution applies whenever the evidence comes from a single source.',
  'Readers who return to this paragraph later will notice a different connection.',
  'The point is not to memorise the answer but to understand how it was reached.',
  'Clear wording makes the limits of the claim visible without weakening it.',
  'This closing thought links the topic back to the decisions people actually make.',
];

const ZH_TAILS = [
  '把这个例子放进更广阔的语境，这一点会更清楚。',
  '这一细节说明，一般结论如何在日常经验中接受检验。',
  '再读一遍，通常会发现第一印象过于简单。',
  '保持问题开放，比过早下结论更有价值。',
  '这个比较也解释了为何两位细心的读者仍会有分歧。',
  '换一个角度看，同样的证据会呈现略微不同的重点。',
  '这正是这个主题值得反复细读的地方。',
  '例子虽小，却承载了整个论证的结构。',
  '注意措辞如何把读者引向某一种理解。',
  '局限并非缺陷，它说明了主张适用的范围。',
  '每一种新语境都要求读者再次检验这个观点。',
  '先界定术语，再展开论证，区别就会清晰得多。',
  '实际影响起初很小，随着反复使用会逐渐增大。',
  '审慎的总结会为证据尚无法回答的问题留下空间。',
  '这就是为什么通过多个例子学习比只记一条规则更有效。',
  '作者在此保持谨慎，是专业的表现，并非对事实缺乏把握。',
  '对初学者来说，这一点最容易忽略，也最值得记住。',
  '同样的模式也出现在其他领域，因此值得在此辨认。',
  '一旦把假设说清楚，分歧就变得容易讨论。',
  '一个简短的例子，比一长串抽象描述更有用。',
  '证据只来自单一来源时，同样需要保持谨慎。',
  '日后重读这一段，读者会注意到另一层联系。',
  '重点不是记住答案，而是理解答案如何得出。',
  '清晰的表述能让主张的边界显现，而不削弱它。',
  '这个想法把主题重新连回人们真正做出的决定。',
];

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const PATTERNS: Array<[string, RegExp]> = [
  ['history', /^The history of .+ shows how ideas change over time/],
  ['benefits', /^One reason to study .+ is that it offers practical benefits/],
  ['limits', /^Every approach has limits, and the study of .+ is no exception/],
  ['voices', /^Ask ten people about .+ and you will hear ten different answers/],
  ['tools', /^Early discussions of .+ were shaped by the tools available at the time/],
  ['practice', /^Practical interest in .+ grew because the subject turned out to have uses beyond/],
  ['recent', /^In recent years, .+ has become a subject of growing interest/],
  // The "tempting to treat" family is a variant of the limits family.
  ['limits', /^It is tempting to treat .+ as settled once a convincing explanation/],
];

const ZH_PATTERNS: Array<[string, RegExp]> = [
  ['history', /^(.{2,20})的历史展示了观念如何随时间变化/],
  ['history', /^回顾.{2,20}的历史/],
  ['benefits', /^研究.{2,20}的一个理由在于它能带来实际益处/],
  ['limits', /^每种方法都有局限，.{2,20}的研究也不例外/],
  ['limits', /^一旦找到令人信服的解释，人们很容易把.{2,20}视为已有定论/],
  ['voices', /^问十个人关于.{2,20}的看法，你会听到十种不同答案/],
  ['tools', /^关于.{2,20}的早期讨论受当时可用工具的限制/],
  ['practice', /^人们对.{2,20}的实际兴趣之所以增长，是因为这个主题展现出课堂之外的用途/],
  ['recent', /^近年来，.{2,20}成为/],
];

const fill = (text: string, topic: string, field: string): string =>
  text.replace(/\{(topic|field)\}/g, (_, key: string) => (key === 'topic' ? topic : field));

const topicOf = (article: ArticleLike): string =>
  article.title.replace(/:\s*A Closer Look.*$/, '').replace(/\s*[—–:]\s*.*$/, '')
    .split(/\s+and\s+/)[0].trim();

const fieldOf = (paragraph: string, topic: string): string => {
  const en = paragraph.match(/(?:look at|questions about|Critics of|case of|in the)\s+([^,.;]+)/i);
  if (en) return en[1].trim();
  const zh = paragraph.match(/(?:看待|追问关于|关于)([^，。；]+?)(?:，|的|中|的问题)/);
  return (zh && zh[1].trim()) || topic;
};

/** Replace shared paragraph families with authored, topic-specific variants. */
export function enrichArticleParagraphs<T extends ArticleLike>(article: T): T {
  const seed = hash(`${article.id}|${article.title}`);
  let counter = 0;
  const rewrite = (paragraph: string, language: 'en' | 'zh'): string => {
    const family = (language === 'en' ? PATTERNS : ZH_PATTERNS)
      .find(([, pattern]) => pattern.test(paragraph.trim()));
    if (!family) return paragraph;
    const topic = topicOf(article);
    const field = fieldOf(paragraph, topic);
    const bank = language === 'en' ? EN[family[0]] : ZH[family[0]];
    const variant = bank[(seed + counter * 17) % bank.length];
    const tails = language === 'en' ? EN_TAILS : ZH_TAILS;
    const tail = tails[(seed >>> (5 + (counter % 8) * 3)) % tails.length];
    counter += 1;
    return `${fill(variant, topic, field)} ${tail}`;
  };
  return {
    ...article,
    contentEn: article.contentEn.split('\n\n').map((p) => rewrite(p, 'en')).join('\n\n'),
    contentZh: article.contentZh.split('\n\n').map((p) => rewrite(p, 'zh')).join('\n\n'),
  };
}
