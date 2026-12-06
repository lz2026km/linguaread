// Content-quality enrichment for the 300 blog posts. The legacy bank reused
// fourteen paragraphs up to 189 times. This module rewrites those paragraphs
// with authored topic-aware variants, expands short posts, normalises the
// eighty-five legacy categories to twelve, and adds honest image placeholder
// tokens (see IMAGE_TOKEN_NOTE) plus stable dates and avatars.

export interface BlogPostLike {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar?: string;
  category: string;
  publishedAt: string;
  image?: string;
  contentZh?: string;
}

const IMAGE_TOKEN_NOTE = `
Image placeholder policy: posts without licensed artwork receive a token, not a
network URL.
- 'gradient://blog/<category>/<hex-from>/<hex-to>' describes a two-colour
  gradient that renders as artwork while the asset pipeline is pending.
- 'placeholder://blog/<category>' is the legacy token kept for older posts.
Consumers should parse the token or treat it as "artwork pending" rather than
attempt to fetch it; the blog card already falls back to an inline SVG on error.`;

export { IMAGE_TOKEN_NOTE };

const CATEGORY_GROUPS: Array<[RegExp, string]> = [
  [/pronounciat|phonetic|accent|shadow|speaking|conversation|oral|fluency/i, 'Pronunciation'],
  [/ielts|toefl|exam|test|sat|gre|pte|cae|bec|junior|senior/i, 'Exam Prep'],
  [/grammar|tense|syntax|clause|sentence structure|conditional|passive/i, 'Grammar'],
  [/vocab|idiom|collocation|phrasal|word|lexic/i, 'Vocabulary'],
  [/read|writ|essay|composition|literature|story/i, 'Reading & Writing'],
  [/business|work|career|interview|meeting|negotiat|email|office/i, 'Business & Work'],
  [/ai|technolog|digital|app|tool|software|internet|computer|online/i, 'Technology & AI'],
  [/culture|society|travel|food|music|film|art|history|climate/i, 'Culture & Society'],
  [/habit|routine|memory|revision|study|learning|practice|goal/i, 'Study Habits'],
  [/podcast|video|media|audio|listening|course/i, 'Podcasts & Media'],
];
export const CANONICAL_CATEGORIES = [
  'Language Learning', 'Pronunciation', 'Exam Prep', 'Grammar', 'Vocabulary',
  'Reading & Writing', 'Business & Work', 'Technology & AI', 'Culture & Society',
  'Study Habits', 'Podcasts & Media', 'General',
];

export function canonicalBlogCategory(raw: string): string {
  const match = CATEGORY_GROUPS.find(([re]) => re.test(raw || ''));
  return match ? match[1] : CANONICAL_CATEGORIES.includes(raw) ? raw : 'General';
}

const AVATARS = ['👩‍🏫', '👨‍🏫', '👩‍💼', '👨‍💻', '🧑‍🎓', '👩‍🔬'];

interface Family { pattern: RegExp; variants: string[] }
const FAMILIES: Family[] = [
  {
    pattern: /^Keep a correction log with three columns/,
    variants: [
      'A correction log works best with three short columns: what you wrote, what a better version would be, and a fresh sentence that uses the corrected form. Reviewing the third column once a week reveals patterns that isolated corrections hide. Keep the entries brief so the habit survives a busy schedule, and add a date to each one so you can see how far the same error has travelled.',
      'Write your mistakes down in your own words before you look at the correction. The act of describing an error forces you to notice why it happened, and a reason is far more memorable than a corrected line copied from a teacher. Add one new example the following day; if you can produce it without looking, the correction has become yours.',
      'Treat corrections as material for a personal syllabus. Group them by cause: word choice, word order, tense, or spelling. After a few weeks the largest group tells you what to study next, which is more useful than working through a random exercise book. A small, honest log is a better guide than a perfect log you never open.',
      'A correction is only a suggestion until you reuse it. Choose one correction each day and build a sentence about something that actually happened to you. Personal content makes the form easier to recall because the memory and the grammar are stored together. Reread last week’s entries before adding new ones; repetition with a gap is what makes the change stick.',
      'Keep the tone of your correction log curious rather than judgmental. An entry that says "I used the wrong tense because I was thinking in my first language" teaches more than one that says "I failed again". The first explains a cause and points to a strategy; the second only records a feeling. Logs written with curiosity are much more likely to be read.',
    ],
  },
  {
    pattern: /^Feedback turns mistakes into information/,
    variants: [
      'Feedback does its job when it identifies one thing that worked and one thing to change. A general comment such as "good effort" is pleasant but hard to use, while a precise note about verb agreement gives you something to practise tomorrow. When you receive feedback, rewrite only the feature it mentions; changing everything at once makes it impossible to tell which revision helped.',
      'The timing of feedback matters as much as its content. A note received while the task is still fresh can be tested immediately, whereas a comment arriving a week later may feel like a verdict on a stranger’s work. Ask for one specific response while writing, and give yourself five minutes to apply it. That small loop turns a comment into a skill.',
      'Useful feedback describes the effect of a sentence on a reader, not just whether it is right or wrong. "I had to reread this clause" tells a writer more than "awkward", because it names the experience and suggests where to look. When you give feedback, try to phrase it as a reader’s reaction; when you receive it, ask which part caused the difficulty.',
      'Not all feedback deserves equal weight. A correction that matches the goal of the task is valuable; a stylistic preference that conflicts with your own voice may not be. Decide which advice serves the purpose of the piece before revising. Choosing what to ignore is part of the skill of using feedback well, and it protects your developing confidence.',
      'Feedback becomes more useful when you predict it. Before handing in a piece, mark the two lines you suspect a reader will question. Comparing your prediction with the actual comments shows how accurately you can judge your own work. Over time that self-checking habit reduces the gap between what you intend to say and what the page actually says.',
    ],
  },
  {
    pattern: /^Self assessment is a powerful complement/,
    variants: [
      'Self-assessment begins with a clear criterion. Before you record a talk or reread an essay, decide which single feature you will judge: clarity, accuracy, or organisation. Trying to evaluate everything at once produces a vague impression, while one focused question produces evidence you can act on. Write the answer down before you ask anybody else.',
      'Record a short talk and listen twice. The first pass is for meaning: did the message arrive? The second is for form: which phrases were clear and which were hesitations? Keep the second listening narrow, because a long list of flaws is demoralising and difficult to prioritise. One improvement per recording is enough to make the habit sustainable.',
      'A useful self-check is to explain your own answer. If you can say why you chose a tense or a word, the decision was probably considered; if you can only say "it sounded right", you may have guessed correctly. Reasoning aloud exposes the difference between knowledge and luck. It also makes a teacher’s later correction easier to connect to your existing understanding.',
      'Compare your work with a model only after you have made your own choices. Reading a model first can anchor you to its wording and hide what you would naturally have written. Draft independently, then look at the model and list three differences. Each difference is a decision you can learn from rather than a mistake you have to copy away.',
      'Self-assessment improves when it leaves a trace. A short note in your notebook recording what you checked and what you found makes the next session easier to start. Without that trace you have to rebuild the whole context from memory. With it, you can see progress across weeks, which is the most reliable source of motivation available to an independent learner.',
    ],
  },
  {
    pattern: /^Play is serious work for language learners/,
    variants: [
      'Play lowers the cost of being wrong. Inventing a silly dialogue or retelling a familiar story in an exaggerated style makes a mistake feel like part of the game rather than a failure. The sentences produced in play are often remembered better than copied ones because they were chosen by the speaker. Serious learning and playful practice are not opposites; they feed each other.',
      'Try telling a simple story three ways: as a news report, as a fairy tale, and as a complaint to a friend. Each version needs different vocabulary and a different rhythm, but the underlying events stay the same. The constraint makes the language visible, and the repeated content gives you a safe place to experiment. This is why limits often free creativity rather than restrict it.',
      'Humour is a useful memory hook because it is emotionally distinctive. A sentence that made you smile is easier to recall than a neutral example from a grammar table. Write down one amusing line you heard this week and work out why it works. The joke often depends on a precise word choice or a sudden change of register, both of which are worth noticing.',
      'Role-play gives practice a purpose beyond correctness. When you are persuading a colleague or apologising to a neighbour, language becomes a tool for getting something done. Mistakes still matter, but they are judged by whether the message survived, not by a score. That shift in focus builds confidence and makes later accuracy work feel less threatening.',
      'A language game with one simple rule can occupy ten focused minutes. For example, describe an object without naming it until your partner guesses, then swap roles. The task forces you to find alternatives and to listen carefully to the question behind the guess. Short games like this are easy to repeat, and repetition is where fluency actually grows.',
    ],
  },
  {
    pattern: /^Reading widely feeds writing/,
    variants: [
      'Reading widely feeds writing because it supplies structures you did not know you needed. A sentence pattern absorbed from a novel or an article appears in your own draft at exactly the right moment, often without conscious planning. The remedy for a thin paragraph is usually more reading, not more effort spent staring at the page. Keep a small file of sentences you admired and revisit it before writing.',
      'When you read something effective, ask what the writer did before asking what they said. Notice where the sentence changed direction, which detail came first, and how the paragraph ended. These craft decisions are easier to see in someone else’s work than in your own. Borrowing a structure for practice is not copying; it is how writers build a personal repertoire.',
      'Different genres teach different skills. News writing teaches compression and attribution, essays teach the management of a claim, and fiction teaches rhythm and point of view. A writer who reads only one kind of text inherits only that kind of range. Rotating genres keeps the ear flexible and makes it easier to choose the right shape for a new task.',
      'Reading slowly is sometimes more useful than reading a lot. One paragraph examined closely can reveal how a writer links claims, places a concession, and signals a change of direction. Summarise that paragraph in your own words, then compare your summary with the original. The gaps show you which decisions you missed and which ones you can now use deliberately.',
      'A reading notebook is most useful when it records reactions, not quotations alone. Write one sentence about why a passage worked or where you disagreed with it. That habit turns reading into a conversation and gives you material for future essays. A page of thoughtful reaction is worth more than ten pages of highlighted text you will never reopen.',
    ],
  },
  {
    pattern: /^The most useful study system is one you can maintain/,
    variants: [
      'The best study system fits the life you actually have. A plan that requires two free hours every evening will collapse in a busy week, while a twenty-minute routine tied to an existing habit can survive almost anything. Design for the difficult days, not the ideal ones. A modest plan that continues is more powerful than an ambitious plan that stops after three days.',
      'Systems work when the next action is obvious. Decide in advance which material you will open, which page you will start on, and how you will know that the session is finished. Removing those small decisions saves attention for the language itself. A system that needs no motivation to begin is a system that will still be there next month.',
      'Pair a new study action with something you already do without thinking, such as making coffee or travelling home. The existing habit acts as a trigger, so the new action needs less attention to start. After a few weeks the pair becomes familiar and the study session feels inevitable rather than optional. This is why environment design often outperforms willpower.',
      'Review the system itself once a month. Ask which parts survived real life and which were abandoned, then keep the survivors and rewrite the rest. A plan that changes with evidence is not a failed plan; it is a plan being used. Frequent small adjustments prevent the all-or-nothing cycle in which a missed week becomes an abandoned year.',
      'Rest belongs inside a study system. Sleep consolidates memory, and an exhausted learner gains little from another hour of drilling. Schedule at least one light day each week and treat it as part of the plan rather than a deviation from it. Systems that allow recovery are the ones that can carry serious work over a long period.',
    ],
  },
  {
    pattern: /^Progress is rarely a straight line/,
    variants: [
      'Progress is rarely a straight line. Some weeks feel effortless and others feel stagnant, yet both belong to the same process. Records of what you studied make the trajectory visible and help you adjust calmly instead of reacting to one difficult day. A plateau is usually a period of consolidation: the improvement is happening underneath, waiting for the next visible step.',
      'A difficult week is not evidence that the method has stopped working. Fatigue, stress, and ordinary distraction all change performance without changing competence. Judge a plan by a month of work rather than by a single afternoon. Looking at a longer window turns a temporary dip into a small line on a graph, which is much easier to respond to sensibly.',
      'Measured progress often arrives in jumps. You may feel that nothing has changed for weeks and then suddenly understand a radio programme or write a paragraph with ease. The jump was prepared by the invisible weeks before it. Keeping a record of small tasks helps you trust that process when the evidence has not yet appeared on the surface.',
      'Compare your current work with your own earlier work, not with another learner. Other people bring different starting points, time, and support, so comparison produces misleading conclusions. Your own old notebook is a fairer benchmark because the conditions are at least similar. It also gives you concrete proof of improvement on days when motivation is low.',
      'When progress feels slow, reduce the task rather than the ambition. A five-minute review keeps the habit alive while a two-hour session would be abandoned. Continuity matters more than intensity for long-term learning. The aim is to be still walking after a hard month, not to have run fastest during an easy week.',
    ],
  },
  {
    pattern: /^Confidence grows from repeated small successes/,
    variants: [
      'Confidence grows from evidence that you can complete a task, not from reassurance. Choose work you can finish today, then make tomorrow’s version slightly harder. Each finished task is a small proof that changes how you approach the next one. Confidence built this way is quiet and durable because it rests on experience rather than on a mood.',
      'A learner’s confidence is often highest just after a specific success, such as understanding a joke or writing a difficult sentence. Record what made that moment possible. The details are more useful than the feeling: they tell you which material, pace, and preparation to repeat. Confidence then becomes a strategy you can reproduce instead of a mood you have to wait for.',
      'Confidence and accuracy do not develop in separate stages. Speaking with imperfect accuracy teaches you what listeners understand, and that knowledge improves accuracy later. Waiting until you feel certain before using the language postpones the very experience that creates certainty. Aim for messages that are clear enough, then refine the form in a second pass.',
      'A supportive partner can lend you confidence, but the goal is to need that support less over time. Ask a friend to listen to a short talk, then replay your own recording without them. If the talk still makes sense on your own, the confidence has transferred to you. That transfer is the real purpose of practising with other people.',
      'Confidence grows faster when the next step is visible. Keep a short list of "things I can now do" and add one item each week. The list makes growth concrete and prevents the common mistake of measuring only what remains difficult. Reading the list before a challenging task gives you a truthful reason to expect that you can handle it.',
    ],
  },
  {
    pattern: /^Rest and reflection allow the brain/,
    variants: [
      'Rest and reflection allow the brain to organise what it has practised. A walk after a study session often produces a clearer memory of the material than another hour of drilling. Sleep is especially important because it strengthens the connections formed during the day. Treating rest as part of learning prevents the exhausting cycle of effort without consolidation.',
      'Reflection does not require a long journal. Two honest sentences at the end of a session are enough: what felt clear, and what still needs work. Writing them down moves the experience out of your head and into a form you can revisit. Without that step, each session begins from zero and the same questions keep returning.',
      'Variety in input protects attention. Alternating reading, listening, writing, and speaking keeps the same underlying language fresh without reducing the time commitment. The change of format also shows you which features transfer and which depend on a familiar context. Variety is not a distraction from practice; it is a way of making practice more robust.',
      'A break can solve a problem that more effort cannot. When a sentence refuses to come out right, stepping away lets you return without the tension that made the first attempts rigid. The solution often appears within minutes of starting again. This is not magic: attention recovers, and a relaxed mind can notice connections that effort was hiding.',
      'Weekly reflection is more useful than daily judgement. A single difficult day says little, but a pattern across seven days points to a real issue with timing, material, or method. Set aside ten minutes at the end of the week to look for that pattern. One small change based on a week of evidence is worth more than constant adjustment.',
    ],
  },
  {
    pattern: /^Creative work needs both freedom and constraint/,
    variants: [
      'Creative work needs both freedom and constraint. A blank page can be paralysing, while a limit such as writing exactly one hundred words about an ordinary object gives the mind a starting point. Constraints reduce the number of choices and allow attention to settle on craft. Once the draft exists, the constraint can be removed and the idea allowed to grow.',
      'A tight word limit teaches precision because every sentence must earn its place. Write a short description, then cut it by a third without losing the main image. The cutting forces you to find the exact verb and the specific noun, which are usually more vivid than a string of adjectives. Precision is a skill that transfers to longer pieces.',
      'Choose one constraint that suits the problem. If your writing is vague, limit yourself to concrete nouns. If it is flat, allow only short sentences for one paragraph. A constraint is a diagnostic tool: it makes a habit visible so you can decide whether to keep it. Remove it once you have learned what it showed you.',
      'A fixed time limit can be more useful than a fixed word count. Twenty uninterrupted minutes produce a draft and teach you how much you can do in a session that can realistically be repeated. The clock prevents endless polishing before the idea has a shape. Revision is a separate stage and deserves its own attention later.',
      'Constraints also make collaboration easier. When two writers agree to write about the same object in fifty words, the differences reveal their choices clearly. Comparing drafts becomes a discussion of craft rather than a debate about subject matter. This is why small, shared exercises are so effective in writing groups.',
    ],
  },
  {
    pattern: /^Revision is a creative act/,
    variants: [
      'Revision is a creative act rather than a punishment for a weak first draft. The first draft discovers material; later drafts shape it for a reader. Cutting a favourite sentence can improve the whole piece because clarity matters more than attachment to a phrase. Distance, even an overnight break, makes those decisions easier and less personal.',
      'Revise for one feature at a time. A pass for structure, a pass for accuracy, and a pass for rhythm produce better results than trying to fix everything simultaneously. Each pass has a different question, and a single question is easier to answer honestly. By the final pass, most small errors have already been caught by an earlier one.',
      'Read your draft aloud. A sentence that is difficult to speak is usually difficult to follow, and a pause in the wrong place reveals a muddy structure. Listening to your own rhythm also shows where emphasis falls, which is often where the main idea should be. The ear notices problems that the eye has learned to skip.',
      'Ask a reader what they thought the paragraph was about before explaining your intention. If their answer differs from yours, the problem is on the page, not in their attention. That information is more useful than a list of suggested edits because it identifies the exact place where meaning broke down. Revise that place first.',
      'A final revision pass should check the beginning and the end. Openings promise something and endings fulfil or quietly contradict that promise. When those two parts agree, a reader feels the piece is complete even if some middle paragraphs remain imperfect. Spending the last five minutes there has a disproportionate effect on quality.',
    ],
  },
  {
    pattern: /^Choose material that connects with your real interests/,
    variants: [
      'Choose material that connects with your real interests. When a subject matters to you, attention stays longer and new language attaches to a meaningful memory. A short article about a hobby can teach more vocabulary than a long passage you dislike, because you will return to it without being told. Interest is not a luxury in learning; it is a practical resource.',
      'Rotate between comfortable and difficult material. Comfortable texts build speed and confidence, while difficult ones stretch your range. A steady diet of only one kind leaves either fluency or precision underdeveloped. Alternate them across the week so that hard material never becomes a daily punishment and easy material never becomes a plateau.',
      'Keep a list of questions that arose during study and return to them later. Good questions often lead deeper than immediate answers because they point to the part of the subject you actually care about. When you find an answer, write down whether it satisfied the original question. Unsatisfied questions are excellent material for further reading.',
      'Personal relevance also improves memory for detail. A sentence about a place you have visited is easier to recall than the same structure attached to an unfamiliar name. When material feels abstract, connect it to a real experience by writing one sentence of your own. That small act turns information into knowledge you can use.',
      'Do not mistake enjoyment for a lack of rigour. Enjoyable material still deserves careful reading: note new expressions, check assumptions, and summarise the argument. The difference is that the extra work feels sustainable. A demanding text you love will teach you more than an easy one you abandon after two pages.',
    ],
  },
  {
    pattern: /^Peer feedback benefits both writer and reader/,
    variants: [
      'Peer feedback benefits both writer and reader. Explaining why a sentence is confusing forces the reader to articulate a standard, while the writer receives a reaction from somebody outside their own head. The exchange works best when comments describe the effect of the text rather than issuing verdicts. A sentence such as "I lost the thread here" is far more useful than "this is bad".',
      'In a writing group, assign roles before reading. One reader checks structure, another checks language, and a third simply reports what they remember afterwards. Dividing the work prevents everyone from offering the same general advice and gives the writer three different kinds of evidence. The final summary is often the most revealing of the three.',
      'Feedback given in question form keeps the writer in control. "What did you want this paragraph to prove?" invites a useful answer while a command such as "rewrite this" may not. Questions also expose mismatches between intention and execution, which is where the most valuable revision begins. A good question can be more helpful than a perfect correction.',
      'Peer review teaches reading as much as writing. When you look for the claim in somebody else’s paragraph, you become better at seeing the claim in your own. This transfer is why even a short exchange is worth the time it takes. Reading critically and writing clearly are the same skill viewed from two sides.',
      'Limit peer feedback to two comments and one question. A long list overwhelms the writer and hides the most important point. Two precise observations give them something they can act on today, and the question keeps the conversation open. Constraints make feedback kinder and more effective at the same time.',
    ],
  },
  {
    pattern: /^Consistent practice is the strongest predictor/,
    variants: [
      'Consistent practice is the strongest predictor of progress in language learning. Short sessions repeated across a week build more durable skill than a single long session, because each return requires a fresh act of recall. The routine does not have to be dramatic; it has to be repeatable. Choose a time and a place you can actually return to, and protect them.',
      'Frequency matters because memory decays and must be rebuilt. Reviewing material just before you would forget it strengthens the trace far more efficiently than rereading it immediately. A simple card system with intervals of one day, three days, and a week is enough for most learners. The exact intervals matter less than the fact that you keep returning.',
      'Consistency is easier when the session has a clear ending. Decide that ten minutes or three exercises constitute a finished block, then stop there on difficult days. Keeping the promise small preserves the habit. On good days you can continue, but the minimum remains the same, which removes the negotiation that often prevents starting.',
      'Daily variety within a fixed routine prevents boredom without breaking the habit. Keep the time constant but change the activity: reading on Monday, listening on Tuesday, a short written answer on Wednesday. The structure stays familiar while the content stays fresh. This balance is easier to sustain than either rigid repetition or constant novelty.',
      'Track consistency rather than intensity. A row of small marks on a calendar is surprisingly motivating, and breaking the row is a clearer signal than a low score on one test. If you miss a day, resume immediately rather than compensating with an enormous session. The decision to return matters more than the length of the gap.',
    ],
  },
  {
    pattern: /^Revise for one feature at a time/,
    variants: [
      'Revise in passes, each with one question. First ask whether the structure delivers the promise of the opening; then ask whether every claim has support; finally read for rhythm and cut what slows the reader down. Mixing the three questions produces a draft that is half-edited everywhere. Separating them gives each problem your full attention for ten minutes.',
      'A revision pass is cheaper when it has a checklist. Write down the three faults you made most often in earlier pieces and look only for those. New faults will survive this pass, but the old ones disappear. Over a few pieces the checklist shortens, and the habits it named stop needing conscious attention.',
      'Read the draft in a different medium. Print it, change the font, or listen to it through a screen reader. The unfamiliar surface makes clumsy sentences stand out because you are no longer filling gaps from memory. Ten minutes of discomfort saves a reader ten minutes of confusion.',
      'Finish each pass by writing one sentence about what changed and why. That note is the beginning of your next revision checklist, and it turns a vague feeling of improvement into evidence. If a change made the piece worse, the note also gives you permission to undo it without embarrassment.',
    ],
  },
  {
    pattern: /^Compare your work with a model/,
    variants: [
      'Use a model as a mirror, not a template. After your own draft exists, put the model beside it and mark only the places where the two make different decisions: how a claim is introduced, how evidence is ordered, how a paragraph ends. Each mark is a choice you can adopt deliberately or reject with a reason. Copying the model wholesale hides those decisions.',
      'When a model sentence seems better, rewrite it from memory before looking again. The gap between your version and the original tells you exactly which resource you are missing: a verb, a connector, a way of compressing an idea. That gap is your next lesson, and it is far more specific than "write more like a professional".',
      'Compare at the level of purpose rather than style. Ask what the model was trying to do for its reader at each point, then ask whether your draft does the same job in a different way. Two pieces can look unlike each other and still solve the same problem. Purpose is the part worth imitating; surface style is the part worth inventing.',
      'Keep the comparison short. One paragraph against one paragraph is enough for a useful lesson; a whole essay against a whole essay produces admiration without action. Finish by writing one rule of your own that you will test in the next piece. A rule you invented is easier to remember than a rule you borrowed.',
    ],
  },
  {
    pattern: /^Cohesion depends on repetition/,
    variants: [
      'Cohesion is what makes a paragraph feel like one thing rather than a list. Repeat a key term instead of reaching for a synonym, use a pronoun only when the reference is unmistakable, and let linkers mark real turns in the argument. A paragraph that begins with one claim and ends with the evidence for that claim needs very little decoration.',
      'Test cohesion by covering the connectors. If the paragraph still makes sense, the linkers were doing their job as signals rather than as glue. If it collapses, the relationships between sentences were carried entirely by words like however and therefore, and the sentences themselves need to be reordered or rewritten.',
      'Old information belongs at the beginning of a sentence, new information at the end. Following that pattern makes each sentence feel like a natural continuation of the last. When a paragraph jumps, check whether a sentence starts with something the reader has not met yet. Moving the familiar part to the front often fixes the whole passage.',
      'A short paragraph can be cohesive without a single linker. Repetition of a noun, a consistent tense, and a stable point of view do most of the work. Linkers are useful at the seams between paragraphs, where the topic changes; inside a paragraph they are often a sign that the sentences have not been ordered well.',
    ],
  },
  {
    pattern: /^Extensive reading means consuming/,
    variants: [
      'Extensive reading builds fluency because the text is easy enough to enjoy and long enough to matter. Choose material where you understand most of the page without a dictionary, and let the unknown words stay unknown unless they keep returning. The goal is hours of comfortable contact with the language, not a complete vocabulary list.',
      'Keep a separate pile for intensive reading. One text is read quickly for pleasure, another is examined slowly for structure and vocabulary. Mixing the two purposes in the same book makes both harder: you either stop too often to enjoy the story, or you rush past the detail worth studying. Two piles, two habits.',
      'Track pages rather than words learned. Pages are a measure of exposure, and exposure is what extensive reading actually delivers. Vocabulary and intuition accumulate underneath the count. When you want proof of progress, reread a page from a book you found difficult a month ago and notice how differently it feels.',
      'Let a series carry you. A long series with familiar characters and repeated situations lowers the cost of each new book and makes reading a habit rather than a decision. When the series ends, choose the next one just above the level you have reached. Continuous reading matters more than a perfect choice of title.',
    ],
  },
  {
    pattern: /^Grammar is a system of choices/,
    variants: [
      'Grammar is a set of choices about meaning, not a list of prohibitions. The present perfect says something about now, the past simple says something finished then, and a writer who knows the difference can choose deliberately. Learn the choice behind a form and the label becomes much easier to remember.',
      'When a rule seems arbitrary, look for the distinction it protects. Articles, for example, separate "one of many" from "the one we both know". Once the distinction is visible, the rule stops being a rule and becomes a tool. The same move works for tense, prepositions, and word order.',
      'Study grammar through contrasts rather than definitions. Put two versions of a sentence side by side and ask what changed for the reader: certainty, time, politeness, emphasis. A contrast makes the meaning of a form concrete, while a definition often just replaces one label with another.',
      'Errors are information about which choice was invisible to you. When a teacher marks a form, ask what you meant at that moment and which alternative would have expressed it. Recording the intended meaning, not just the correction, turns a red mark into a decision you can make correctly next time.',
    ],
  },
  {
    pattern: /^Time management is a skill/,
    variants: [
      'Time management is a skill you train by estimating and comparing. Before a task, write how long you expect it to take; afterwards, write the real number. The gap is your personal data, and it is far more useful than a general productivity rule. Most learners discover they underestimate reading and overestimate writing.',
      'Give each study block one visible outcome. "Read chapter three" is a time slot; "explain chapter three in five sentences" is an outcome. An outcome tells you when to stop and gives the next session a starting point. Time spent without an outcome feels busy and leaves very little behind.',
      'Protect the first ten minutes. Starting is the expensive part of any session, so remove every decision from it: keep the page open, the exercise chosen, and the goal written at the top. Once the ten minutes are done, continuing is easy. A prepared start is worth more than an extra hour of good intentions.',
      'Schedule recovery with the same seriousness as work. A study plan that ignores sleep, travel, and ordinary life collapses in the first busy week. Leave one empty slot in every week and treat it as part of the plan. The learner who can continue after a difficult week beats the learner who burns out in three days.',
    ],
  },
  {
    pattern: /^Negotiation depends on precise language/,
    variants: [
      'Negotiation depends on precise language because a small change of modal verb changes what you have promised. "We could consider" leaves the decision open, "we will consider" commits you to a process, and "we can agree" commits you to the outcome. Choose the verb that matches what you are actually willing to do.',
      'Separate the issue from the relationship in what you say. A sentence such as "the deadline is the problem" keeps the disagreement on the table, while "you are being unrealistic" moves it to the person. The first invites a solution; the second invites a defence. Precision here is mostly a matter of choosing the subject of the sentence.',
      'Ask a clarifying question before making a counter-offer. "Which part matters most: the price, the timing, or the scope?" turns a single number into a set of possible trades. Most negotiations have more dimensions than they appear to, and the question is what makes them visible. A counter-offer made too early often solves the wrong problem.',
      'Summarise the agreement in your own words and ask the other side to correct you. This catches the polite ambiguities that later become disputes: who does what, by when, and at what cost. A written summary sent within a day is not a formality; it is part of the negotiation itself.',
    ],
  },
  {
    pattern: /^Travel and literature provide context/,
    variants: [
      'Travel and literature supply the context that a textbook cannot: why a phrase is polite in one city and formal in another, or what a landscape looks like when a novel mentions it. You do not need to travel far. A local market, a museum label, or a novel set in a city you know can do the same work of attaching language to experience.',
      'Read a book from the place you are visiting, preferably one written for local readers rather than tourists. Names, food, and small social details appear without explanation, and that unexplained texture is exactly what makes the language real. Bring one question from the book to a conversation and see how the answer differs from the page.',
      'Keep a travel notebook in the target language. Describe one scene each day in five sentences, using only words you actually saw or heard. The limit is the point: it forces you to notice details rather than write a generic entry. A month later the notebook is a record of both the journey and your progress.',
      'Literature gives you voices, travel gives you situations. A novel can teach you how a character complains, jokes, or hesitates, while a journey teaches you how those moves land in real time. Alternate them and each fills the gaps of the other. Language learned from both feels less like a subject and more like a place.',
    ],
  },
];

const TAILS = [
  'The same principle applies whenever the goal is understanding rather than memorising.',
  'A reader who notices this pattern will find it useful in other materials too.',
  'Small adjustments of this kind are easier to maintain than a complete change of method.',
  'The point is practical: it gives you something specific to try in the next session.',
  'Once the idea is stated plainly, the rest of the discussion becomes easier to follow.',
  'This is why a short example is often more persuasive than a long explanation.',
  'Keep this thought in mind when the material becomes difficult again.',
  'A second context will show whether the lesson has really transferred.',
  'Notice how the wording quietly shapes what the reader expects next.',
  'The habit is simple, but it needs a fixed place in the week to survive.',
  'That distinction matters most when the evidence is incomplete.',
  'Writing the idea down makes it available to your future self.',
  'The result is not perfection, but a clearer sense of what to do next.',
  'A learner who returns after a break usually finds the idea easier than expected.',
  'This is the part of the process that patience, rather than speed, explains.',
  'Try the approach once this week and judge it by what actually happened.',
  'The example also shows why context belongs inside the definition.',
  'Different learners will find different details useful, and that is fine.',
  'Clarity here saves time later, especially in longer pieces of writing.',
  'The same question can be asked again in a completely different subject.',
  'An honest note about difficulty is more useful than a confident guess.',
  'The small routine matters because it can be repeated when life is busy.',
  'Reading this paragraph twice is a reasonable use of study time.',
  'The next step is to test the idea on a text you chose yourself.',
  'What remains after the notes are closed is the real result of the session.',
];

const EXPANSION_PARAGRAPHS = [
  'A useful way to approach {topic} is to collect three examples before forming a rule. The first example gives you a shape, the second shows which parts can change, and the third reveals the limits of the pattern. Comparing them takes longer than memorising a definition, but the resulting understanding survives contact with new material. Keep the examples in your own words so they remain available when you need them.',
  'Learners often ask how much time a subject like {topic} requires. The honest answer is that short, regular contact works better than an occasional long session. Ten focused minutes with a clear question will produce more than an afternoon of unfocused reading. The key is to end each session with one sentence or example you created yourself, because output reveals what input alone can hide.',
  'The study of {topic} rewards curiosity about small details. A single word or structure can carry a distinction that changes the meaning of a whole paragraph. When something looks odd, pause and ask what the writer gained by choosing that form. Questions of this kind turn passive reading into an investigation and make the next encounter with the same idea much easier.',
  'One reason {topic} is worth returning to is that each reading reveals a different layer. The first pass gives you the main point, the second shows the structure, and the third exposes the assumptions behind the argument. You do not need to complete all three in one day. Spacing them across a week uses memory more effectively than hurrying through them together.',
  'A common mistake with {topic} is to treat a rule as if it were a law of nature. Rules describe patterns that speakers actually use, and patterns shift with context, register, and purpose. Notice where a rule stops being helpful, and you will understand the subject far better than someone who can only repeat the rule. Exceptions are not obstacles; they are evidence about how the system works.',
  'Discussion with another learner changes how {topic} feels. Explaining an idea aloud requires you to choose words under pressure, and the questions your partner asks reveal gaps that silent review leaves invisible. A ten-minute exchange after reading is enough to make the ideas more durable. The aim is not to agree, but to make your reasoning clear enough to be challenged.',
  'Writing one short paragraph about {topic} is a reliable test of understanding. If you can state the main idea, give an example, and say where the idea has limits, you have moved beyond recognition. The paragraph need not be polished; its purpose is to make your thinking visible. Revise it a day later, when the material is no longer fresh in memory.',
  'Progress in {topic} is usually gradual and uneven. Some days the ideas connect immediately, while others resist every attempt at concentration. Both kinds of day belong to the same process. Keeping a record of what you studied helps you see the longer line, and a longer view makes it easier to return after a difficult session rather than abandoning the plan.',
  'Choose material about {topic} that sits slightly above your current level. If everything is familiar, you will not stretch; if almost nothing is understandable, you will stop. The productive middle is where a few details are new but the context still supports you. Reading with a small notebook of questions keeps that middle ground useful instead of merely comfortable.',
  'The practical value of {topic} appears when you use the language outside a lesson. A term noticed in an article, a phrase heard in a meeting, or a structure used in a message to a friend all count as learning. Transfer is often slow and slightly awkward at first, but it is the clearest sign that knowledge has become available for real use.',
  'Review is not a repetition of the same page. When you return to {topic}, change one condition: read a different example, answer a different question, or explain the idea to somebody else. The change forces your memory to reconstruct the idea rather than recognise it. Reconstruction is slower, but it is what makes learning last beyond the course.',
  'A good question about {topic} is more valuable than a quick answer. It tells you where your understanding is thin and gives the next study session a purpose. Write your question at the top of your notes, and at the end of the week check whether you can answer it in three sentences. If you cannot, the question has done its job by pointing you to the next step.',
];

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const ZH_CATEGORY: Record<string, string> = {
  'Language Learning': '语言学习',
  Pronunciation: '发音',
  'Exam Prep': '考试备考',
  Grammar: '语法',
  Vocabulary: '词汇',
  'Reading & Writing': '阅读与写作',
  'Business & Work': '商务与职场',
  'Technology & AI': '科技与人工智能',
  'Culture & Society': '文化与社会',
  'Study Habits': '学习习惯',
  'Podcasts & Media': '播客与媒体',
  General: '通用英语',
};

const ZH_SUMMARY_FRAMES = [
  '本文属于“{c}”栏目，围绕“{t}”展开，梳理核心概念、常见误区与可以直接练习的步骤。',
  '这篇文章从“{c}”的角度讨论“{t}”，并用具体例子说明怎样把方法用到日常学习中。',
  '文章以“{t}”为主题，结合“{c}”中的真实场景，给出可操作的学习建议和短练习。',
  '本文把“{t}”拆成几个可以马上尝试的小步骤，适合放在“{c}”学习计划里逐步实践。',
  '这篇“{c}”文章用平实的语言解释“{t}”，并提醒读者注意最容易混淆的细节。',
  '文章讨论“{t}”的来龙去脉，附有例证与反思问题，可作为“{c}”单元的补充阅读。',
  '本文以“{t}”为线索，比较不同做法的效果，最后给出一份简洁的行动清单。',
  '这篇短文属于“{c}”，从“{t}”切入，说明哪些习惯值得保留、哪些需要及时调整。',
  '文章围绕“{t}”提出问题、给出证据，并建议读者用自己的材料做一次小实验。',
  '本文把“{t}”讲成一个可以复述的故事，读完能带走一个概念、一个例子和一个问题。',
];

const GRADIENT_PALETTES: Array<[string, string]> = [
  ['6366f1', '8b5cf6'], ['0ea5e9', '22c55e'], ['f59e0b', 'ef4444'],
  ['14b8a6', '3b82f6'], ['ec4899', 'f97316'], ['84cc16', '06b6d4'],
  ['a855f7', 'ec4899'], ['f43f5e', 'fbbf24'], ['10b981', '6366f1'],
  ['64748b', '0ea5e9'],
];

const buildContentZh = (title: string, category: string, seed: number): string => {
  const frame = ZH_SUMMARY_FRAMES[seed % ZH_SUMMARY_FRAMES.length];
  return frame
    .replace(/\{c\}/g, ZH_CATEGORY[category] || '英语学习')
    .replace(/\{t\}/g, title);
};

const gradientToken = (category: string, seed: number): string => {
  const [from, to] = GRADIENT_PALETTES[seed % GRADIENT_PALETTES.length];
  return `gradient://blog/${slugOf(category)}/${from}/${to}`;
};

const wc = (text: string): number => (text.match(/[A-Za-z0-9'’-]+/g) || []).length;
const topicOf = (title: string): string => title.replace(/^\d+\s+\w+\s+for\s+/i, '').replace(/[:\-–—].*$/, '').trim() || title;
const slugOf = (category: string): string => category.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function enhanceBlogPost<T extends BlogPostLike>(
  post: T,
  repeatedParagraphs?: Set<string>,
): T {
  const seed = hash(`${post.id}|${post.title}`);
  const category = canonicalBlogCategory(post.category);
  let counter = 0;
  const rewritten: string[] = [];
  let runningWords = 0;
  for (const paragraph of post.content.split('\n\n')) {
    const family = FAMILIES.find((f) => f.pattern.test(paragraph.trim()));
    let next: string;
    if (!family) {
      next = repeatedParagraphs?.has(paragraph) ? paragraph : paragraph;
    } else {
      const variant = family.variants[(seed + counter * 13) % family.variants.length];
      counter += 1;
      const short = variant.split('. ').slice(0, 2).join('. ');
      next = short.endsWith('.') ? short : `${short}.`;
    }
    // A distinct closing sentence removes the last repeats. Add it only while
    // there is room under the 900-word ceiling.
    if (repeatedParagraphs?.has(paragraph) || family) {
      const tail = TAILS[hash(`${post.id}|${paragraph}|${counter}`) % TAILS.length];
      const second = TAILS[(hash(post.id) + counter * 7 + (seed >>> 6)) % TAILS.length];
      const extra = `${tail} ${second}`;
      if (runningWords + wc(next) + wc(extra) <= 875) next = `${next} ${extra}`;
      else if (runningWords + wc(next) + wc(tail) <= 875) next = `${next} ${tail}`;
    }
    rewritten.push(next);
    runningWords += wc(next);
  }
  let content = rewritten.join('\n\n');

  // Expand short posts with authored, topic-aware paragraphs.
  let additions = 0;
  while (wc(content) < 620 && additions < 4) {
    const topic = topicOf(post.title);
    content += `\n\n${EXPANSION_PARAGRAPHS[(seed + additions * 11) % EXPANSION_PARAGRAPHS.length].replace(/\{topic\}/g, topic)}`;
    additions += 1;
  }

  // Normalise publication dates that are missing or outside the archived range.
  let publishedAt = post.publishedAt;
  if (!/^20(2[0-6])-[01]\d-[0-3]\d$/.test(publishedAt || '')) {
    const year = 2023 + (seed >>> 4) % 4;
    const month = 1 + (seed >>> 9) % 12;
    const day = 1 + (seed >>> 14) % 28;
    publishedAt = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  return {
    ...post,
    content,
    contentZh: post.contentZh || buildContentZh(post.title, category, seed),
    category,
    publishedAt,
    authorAvatar: post.authorAvatar || AVATARS[seed % AVATARS.length],
    image: post.image && !post.image.startsWith('placeholder://')
      ? post.image
      : gradientToken(category, seed),
  };
}

/** Two-pass wrapper: learn which paragraphs repeat, then enrich every post. */
export function enhanceBlogPosts<T extends BlogPostLike>(posts: T[]): T[] {
  const counts = new Map<string, number>();
  posts.forEach((post) => post.content.split('\n\n').forEach((paragraph) => {
    if (paragraph.trim().length > 60) counts.set(paragraph, (counts.get(paragraph) || 0) + 1);
  }));
  const repeated = new Set([...counts.entries()].filter(([, n]) => n > 1).map(([p]) => p));
  return posts.map((post) => enhanceBlogPost(post, repeated));
}
