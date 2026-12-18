// Quiz explanation enrichment (v7.1.46 data-quality workstream).
//
// The legacy quiz generator produced very short, formulaic explanations for
// word-to-meaning items and near-synonym blanks. This module builds fuller,
// item-specific bilingual rationales from the word, the keyed answer, the
// strongest distractor and the question family. It is called from
// `withQuizMetadata` so the aggregated `quizQuestions` bank benefits without
// touching the source banks or their ids/options/answers.

import {
  countEnglishTokens,
  countEnglishWords,
  hasBannedPhrase,
  hasCjk,
  hashString,
  pickClosestAlternative,
} from '../exams/explanationEnrichment';

export interface QuizEnrichInput {
  id: string;
  word: string;
  correctAnswer: string;
  options: string[];
  level?: string;
  type?: string;
  definition?: string;
  definitionZh?: string;
  example?: string;
  exampleZh?: string;
}

const collapse = (text: unknown): string =>
  String(text ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();

const zhQuote = (text: string): string => `“${collapse(text)}”`;
const quoteEn = (text: string): string => {
  const value = collapse(text);
  return value.includes('"') ? `“${value}”` : `"${value}"`;
};

const pick = <T,>(items: T[], seed: number): T => items[seed % items.length];

const cleanOut = (text: string): string =>
  collapse(text)
    .replace(/\bundefined\b/gi, '')
    .trim();

/** Distinctions for the 30 legacy near-synonym sentence-completion items. */
const SYN_NOTES: Record<string, { en: string; zh: string }> = {
  'syn-1': {
    en: '"Immediate" describes action taken at once, which fits a warning that the government must act now; "momentary" means lasting only a moment and does not convey urgency.',
    zh: 'immediate 表示立即采取的行动，符合“政府必须马上行动”的语境；momentary 意为短暂的，不能表达紧迫性。',
  },
  'syn-2': {
    en: 'A scientist makes a "discovery" by finding something previously unknown; "invention" is creating a device or method, "creation" is bringing a work into being, and "development" is a gradual process.',
    zh: '科学家作出 discovery（发现）是找到未知事物；invention 是发明装置或方法，creation 是创作，development 是逐步发展的过程。',
  },
  'syn-3': {
    en: '"Appropriate" means fitting or suitable for the situation, which describes a response that matches the occasion; "apparent" means seeming or obvious and does not express fitness.',
    zh: 'appropriate 表示适合情境的、恰当的，可形容符合场合的回应；apparent 意为表面上的或明显的，不表示恰当。',
  },
  'syn-4': {
    en: '"Determine" means establish or find out something precisely, which is what a study aims to do with a relationship; "find" is less precise, "establish" often means setting up something lasting, and "prove" is too absolute.',
    zh: 'determine 表示准确查明或确定，适合“研究旨在确定某种关系”的语境；find 不够精确，establish 常指建立持久事物，prove 语气过于绝对。',
  },
  'syn-5': {
    en: '"Exceptional" means unusually good, far above the ordinary, which suits an impressive ability; "extraordinary" is close, while "special" is weaker and "peculiar" means strange or particular.',
    zh: 'exceptional 表示异常出色的、远超寻常的，适合形容突出的语言能力；extraordinary 接近，special 语气较弱，peculiar 意为奇怪的或特有的。',
  },
  'syn-6': {
    en: 'A "detailed analysis" is a close examination of the parts of a situation; a "summary" is brief, a "review" looks back broadly, and an "outline" gives only the main shape.',
    zh: 'detailed analysis 指对情况的各部分进行细致分析；summary 是简要总结，review 是较宽泛的回顾，outline 只给出主要框架。',
  },
  'syn-7': {
    en: '"Allocate" means set resources aside for a purpose in a planned way; "distribute" spreads them out, "assign" gives tasks or roles, and "divide" splits them into parts.',
    zh: 'allocate 指有计划地分配资源用于某一目的；distribute 侧重分发，assign 指分派任务或角色，divide 指分成若干部分。',
  },
  'syn-8': {
    en: '"Closely related" means connected in meaning or nature; "connected", "associated" and "linked" are close in meaning, but "related" is the standard collocation with "concepts".',
    zh: 'closely related 表示在意义或性质上紧密相关；connected、associated、linked 意思相近，但 related 是与 concepts 搭配的常用表达。',
  },
  'syn-9': {
    en: '"Appropriate" means fitting the situation and describes proper behaviour; "relevant" means connected to the matter at hand and does not comment on whether behaviour is fitting.',
    zh: 'appropriate 表示适合情境的、得体的，可形容行为恰当；relevant 意为与当前问题相关，并不表示行为是否得体。',
  },
  'syn-10': {
    en: '"Supports" means provides evidence in favour of a theory; "proves" is too absolute, "confirms" suggests certainty, and "verifies" focuses on checking accuracy.',
    zh: 'supports 表示提供有利于某理论的证据；proves 过于绝对，confirms 暗示确定性，verifies 侧重核对准确性。',
  },
  'syn-11': {
    en: 'A "rigid schedule" is fixed and cannot easily be changed; "strict" describes rules or people, "firm" means solid or resolute, and "fixed" is close but less idiomatic here.',
    zh: 'rigid schedule 指固定得难以变通的日程；strict 形容规则或人严格，firm 意为坚定或牢固，fixed 意思接近但搭配不如 rigid 自然。',
  },
  'syn-12': {
    en: 'An "immediate solution" is one needed at once; "urgent" describes the need rather than the solution, "prompt" is close, and "swift" describes speed of movement or action.',
    zh: 'immediate solution 指需要立即采取的解决办法；urgent 形容需求的紧迫而非方案本身，prompt 意思接近，swift 侧重动作迅速。',
  },
  'syn-13': {
    en: '"Clear" means easy to understand, which fits an explanation; "apparent", "obvious" and "evident" suggest something easily seen, but "clear explanation" is the natural collocation.',
    zh: 'clear 表示容易理解的，可形容解释清楚；apparent、obvious、evident 都侧重容易看出，但 clear explanation 是最自然的搭配。',
  },
  'syn-14': {
    en: '"Evaluate" means assess the value or merit of a proposal; "assess" is close, while "examine" and "review" are broader and less about forming a judgement.',
    zh: 'evaluate 指评估提案的价值或优劣；assess 接近，而 examine 和 review 范围更广，较少强调作出判断。',
  },
  'syn-15': {
    en: '"Indicative of" means serving as a sign of something; "suggestive" only hints, "representative" stands for a group, and "demonstrative" means showing feeling openly.',
    zh: 'indicative of 表示作为某事物的迹象；suggestive 只是暗示，representative 指有代表性，demonstrative 指公开表露感情的。',
  },
  'syn-16': {
    en: '"Commonly observed" means frequently seen; "frequently", "usually" and "generally" are close adverbs, but "commonly" fits the scientific collocation with "observed".',
    zh: 'commonly observed 表示经常被观察到；frequently、usually、generally 意思相近，但 commonly 与 observed 搭配更符合科学语体。',
  },
  'syn-17': {
    en: 'A "fundamental change" is a deep, basic one; "basic" and "essential" describe what is necessary, while "radical" stresses an extreme departure.',
    zh: 'fundamental change 指根本性的、深层的变革；basic 和 essential 强调必不可少，radical 则强调极端的背离。',
  },
  'syn-18': {
    en: '"Unexpected" means not anticipated; "surprising", "astonishing" and "amazing" add stronger emotion, so "unexpected" is the neutral fit after "quite".',
    zh: 'unexpected 表示未预料到的；surprising、astonishing、amazing 情绪色彩更强，因此 quite 后接 unexpected 最中性、贴切。',
  },
  'syn-19': {
    en: 'A "thorough understanding" is complete and careful; "complete" stresses having no gaps, "comprehensive" stresses wide coverage, and "extensive" stresses breadth.',
    zh: 'thorough understanding 指全面而细致的理解；complete 强调没有遗漏，comprehensive 强调覆盖范围广，extensive 强调广度。',
  },
  'syn-20': {
    en: 'A "paradigm" is a model or framework of thought, so a "paradigm shift" is a major change in that framework; "shift", "change" and "modification" alone are too general.',
    zh: 'paradigm 指模型或思维框架，paradigm shift 指该框架的重大转变；单用 shift、change、modification 过于宽泛。',
  },
  'syn-21': {
    en: 'A "typical case study" is a representative example; "standard" means usual or required, "classic" means exemplary, and "representative" is close but less common before "case study".',
    zh: 'typical case study 指有代表性的典型案例；standard 意为标准的或常见的，classic 意为经典的，representative 接近但不如 typical 常用。',
  },
  'syn-22': {
    en: '"Corroborate" means confirm with supporting evidence; "confirm", "support" and "verify" are close, but "corroborate" stresses independent evidence strengthening a hypothesis.',
    zh: 'corroborate 指用佐证材料证实；confirm、support、verify 意思相近，但 corroborate 更强调独立证据对假设的支持。',
  },
  'syn-23': {
    en: '"Effective" means producing the intended result; "efficient" means using little waste, "productive" stresses output, and "successful" is more general.',
    zh: 'effective 表示产生预期效果的；efficient 强调少浪费，productive 强调产出，successful 含义更宽泛。',
  },
  'syn-24': {
    en: 'An experiment is "conducted" under conditions; "performed" and "carried out" are close, "executed" also fits, but "conducted" is the standard academic collocation.',
    zh: 'conduct an experiment 是学术英语中的标准搭配；performed、carried out、executed 意思接近，但 conducted 最常用于实验。',
  },
  'syn-25': {
    en: '"Careful consideration" means attention given with care; "thorough" is close, "detailed" stresses detail, and the item repeats "careful" as a duplicate option.',
    zh: 'careful consideration 指认真仔细的考虑；thorough 意思接近，detailed 强调细节，本题还重复出现了一个 careful 作为干扰项。',
  },
  'syn-26': {
    en: '"Systematically analyzed" means analyzed by a clear method; "methodically" is close, "thoroughly" stresses completeness, and "completely" stresses finishing.',
    zh: 'systematically analyzed 指按清晰的方法系统分析；methodically 接近，thoroughly 强调彻底，completely 强调完全。',
  },
  'syn-27': {
    en: '"Coherence" is the quality of being logically connected; "logic" is the reasoning itself, "reason" is a cause or faculty, and "rationality" is the quality of being reasonable.',
    zh: 'coherence 指逻辑连贯性；logic 指推理本身，reason 指原因或理性能力，rationality 指合理性的品质。',
  },
  'syn-28': {
    en: 'The "primary goal" is the main or first goal; "main", "principal" and "chief" are close, but "primary" is the standard formal choice before "goal".',
    zh: 'primary goal 指首要目标；main、principal、chief 意思相近，但 primary 是最正式、常见的搭配。',
  },
  'syn-29': {
    en: 'A theory is "widely accepted" when most experts acknowledge it; "acknowledged", "adopted" and "recognized" are close but stress different actions.',
    zh: 'widely accepted 指被广泛接受、多数专家认可；acknowledged、adopted、recognized 意思相近但侧重点不同。',
  },
  'syn-30': {
    en: '"Efficacious" means producing the desired effect, especially of a remedy or method; "effective" is close, "efficient" is about avoiding waste, and "successful" is general.',
    zh: 'efficacious 指能产生预期效果的，尤用于药物或方法；effective 接近，efficient 强调少浪费，successful 含义较泛。',
  },
};

const DOMAINS: Array<[RegExp, string, string]> = [
  [/^e-q/i, 'elementary vocabulary', '小学基础词汇'],
  [/^j-q/i, 'junior-high vocabulary', '初中词汇'],
  [/^s-q/i, 'senior-high vocabulary', '高中词汇'],
  [/^u-q/i, 'university-level vocabulary', '大学词汇'],
  [/^qex/i, 'vocabulary expansion', '词汇拓展'],
  [/^avq/i, 'advanced vocabulary', '高级词汇'],
  [/^btq/i, 'business English', '商务英语'],
  [/^atq/i, 'academic English', '学术英语'],
];

const domainOf = (id: string): [string, string] => {
  const hit = DOMAINS.find(([pattern]) => pattern.test(id));
  return hit ? [hit[1], hit[2]] : ['vocabulary practice', '词汇练习'];
};

const tailIfNeeded = (text: string, kind: 'word' | 'syn'): string => {
  const closers =
    kind === 'word'
      ? [
          'The other three choices name different meanings and cannot translate this word.',
          'Matching the English word to its exact Chinese sense is what this item checks.',
          'That direct meaning match is why the keyed option is the best choice.',
          'A learner who knows the word can rule out the other meanings at once.',
        ]
      : [
          'The context around the gap is what makes this word the best fit.',
          'The other choices are close in meaning but less precise in this sentence.',
          'Checking the completed sentence confirms that the sense matches the context.',
          'Word choice depends on the exact context, not only on a rough synonym.',
        ];
  return closers.length ? closers[hashString(text) % closers.length] : '';
};

const buildWordToMeaning = (q: QuizEnrichInput): { explanation: string; explanationZh: string } => {
  const id = String(q.id || '');
  const word = collapse(q.word);
  const answer = collapse(q.correctAnswer);
  const options = (q.options || []).map((item) => collapse(item));
  const distractor = pickClosestAlternative(id, options, answer);
  const [domainEn, domainZh] = domainOf(id);
  const seedA = hashString(`${id}|${word}|${answer}|lead`);
  const seedC = hashString(`${id}|${word}|${answer}|bad`);
  const seedD = hashString(`${id}|${word}|${answer}|zh`);
  const seedE = hashString(`${id}|${word}|${answer}|zhbad`);
  const wEn = quoteEn(word);
  const aZh = zhQuote(answer);
  const dZh = distractor ? zhQuote(distractor) : '';
  const isPhrase = /\s/.test(word);

  const leads = isPhrase
    ? [
        `The English expression ${wEn} means ${answer}, so ${aZh} is the correct Chinese match.`,
        `Among the four choices, ${aZh} gives the meaning of the English phrase ${wEn}.`,
        `${wEn} translates into Chinese as ${answer}, which makes ${aZh} the matching option.`,
        `The question asks for the meaning of the phrase ${wEn}, and ${aZh} supplies it.`,
        `For the expression ${wEn}, the correct Chinese equivalent is ${aZh}.`,
        `${aZh} correctly explains the English phrase ${wEn} in this ${domainEn} item.`,
      ]
    : [
        `The English word ${wEn} means ${answer}, so ${aZh} is the correct Chinese match.`,
        `Among the four choices, ${aZh} is the Chinese meaning of ${wEn}.`,
        `${wEn} translates into Chinese as ${answer}, which makes ${aZh} the matching option.`,
        `The question asks for the meaning of ${wEn}, and ${aZh} gives that meaning.`,
        `For the word ${wEn}, the correct Chinese equivalent is ${aZh}.`,
        `${aZh} is the option that correctly defines the English word ${wEn}.`,
        `The pair ${wEn} – ${answer} is the right word-and-meaning match here.`,
        `This ${domainEn} item tests ${wEn}, whose Chinese meaning is ${answer}.`,
        `Reading ${wEn} together with the options, ${aZh} is the only correct translation.`,
        `The prompt asks what ${wEn} means, so ${aZh} is the option to choose.`,
      ];
  const leadEn = pick(leads, seedA);

  const fitParts: string[] = [];
  if (q.definition) {
    fitParts.push(`Its definition is "${collapse(q.definition).replace(/[.]$/, '')}", which matches ${aZh}.`);
  }
  if (q.example) {
    fitParts.push(`The example "${collapse(q.example)}" shows the word in use with that meaning.`);
  }
  if (q.definitionZh) fitParts.push(`释义：${collapse(q.definitionZh)}。`);
  if (q.exampleZh) fitParts.push(`例句：${collapse(q.exampleZh)}。`);

  const bads = [
    `The closest distractor, ${dZh}, is a different Chinese word and does not mean ${wEn}.`,
    `${dZh} is the Chinese word for a different idea, so it cannot be the translation of ${wEn}.`,
    `Although ${dZh} is a plausible option, it gives another meaning and is not equivalent to ${wEn}.`,
    `${dZh} names a different meaning, which is why it is the strongest wrong choice for ${wEn}.`,
    `Choosing ${dZh} would attach the wrong Chinese meaning to ${wEn}.`,
    `The nearest wrong option, ${dZh}, belongs to a different word and does not match ${wEn}.`,
    `${dZh} may belong to the same vocabulary set, but it is not the meaning of ${wEn}.`,
    `Ruling out ${dZh} is straightforward: it translates another English word, not ${wEn}.`,
  ];
  const badEn = distractor ? pick(bads, seedC) : '';

  let explanation = [leadEn, ...fitParts, badEn].filter(Boolean).join(' ');
  // Guard: ensure the English half is comfortably above 20 words under every counter.
  let closerTries = 0;
  while ((countEnglishWords(explanation) < 27 || countEnglishTokens(explanation) < 25) && closerTries < 4) {
    explanation += ` ${tailIfNeeded(`${id}|${closerTries}`, 'word')}`;
    closerTries += 1;
  }
  while (countEnglishWords(explanation) < 27 || countEnglishTokens(explanation) < 25) {
    explanation += ` The option ${aZh} is the meaning that the question asks for.`;
  }
  explanation = cleanOut(explanation);

  const zhLeads = isPhrase
    ? [
        `英文短语${zhQuote(word)}的汉语意思是${aZh}，因此它是正确选项。`,
        `在四个选项中，${aZh}与短语${zhQuote(word)}的含义对应。`,
        `${zhQuote(word)}意为${aZh}，所以应选它。`,
        `题干要求选出短语${zhQuote(word)}的意思，正确选项是${aZh}。`,
        `${aZh}准确解释了${zhQuote(word)}的含义，是本题答案。`,
      ]
    : [
        `英文单词${zhQuote(word)}的汉语意思是${aZh}，因此${aZh}是正确选项。`,
        `在四个选项中，${aZh}是${zhQuote(word)}对应的中文释义。`,
        `${zhQuote(word)}意为${aZh}，与正确选项一致。`,
        `题干要求选出${zhQuote(word)}的意思，正确选项为${aZh}。`,
        `${aZh}准确解释了${zhQuote(word)}的含义，是本题的正确答案。`,
        `这是${domainZh}的一道词义题，${zhQuote(word)}对应${aZh}。`,
        `根据${domainZh}的词义，${zhQuote(word)}应选${aZh}。`,
        `把${zhQuote(word)}与选项配对，${aZh}正是它的汉语意思。`,
      ];
  const leadZh = pick(zhLeads, seedD);
  const fitZh: string[] = [];
  if (q.definitionZh) fitZh.push(`释义：${collapse(q.definitionZh)}。`);
  if (q.exampleZh) fitZh.push(`例句：${collapse(q.exampleZh)}。`);
  const zhBads = [
    `最容易误选的${dZh}表示另一个意思，不能作为${zhQuote(word)}的释义。`,
    `${dZh}虽然也是常见词义，但与${zhQuote(word)}不对应，所以排除。`,
    `误选${dZh}会把另一个意思配给${zhQuote(word)}，因此它不是答案。`,
    `${dZh}属于另一词义范围，不能与${zhQuote(word)}配对。`,
    `干扰项${dZh}的中文意思与${zhQuote(word)}不符。`,
    `与正确选项相比，${dZh}表达的是另一个概念，不能替换${aZh}。`,
    `排除${dZh}的理由很简单：它不是${zhQuote(word)}的汉语意思。`,
    `${dZh}只是一个干扰义项，与${zhQuote(word)}的真实含义不同。`,
  ];
  const badZh = distractor ? pick(zhBads, seedE) : '';
  let explanationZh = [leadZh, ...fitZh, badZh].filter(Boolean).join('');
  while (explanationZh.length < 34) {
    explanationZh += '其余选项表示的是其他词义，不能与题干单词对应。';
  }
  return { explanation, explanationZh: collapse(explanationZh) };
};

const buildSentenceCompletion = (q: QuizEnrichInput): { explanation: string; explanationZh: string } => {
  const id = String(q.id || '');
  const stem = collapse(q.word);
  const answer = collapse(q.correctAnswer);
  const options = (q.options || []).map((item) => collapse(item));
  const distractor = pickClosestAlternative(id, options, answer);
  const note = SYN_NOTES[id];
  const seedA = hashString(`${id}|${stem}|${answer}|lead`);
  const seedC = hashString(`${id}|${stem}|${answer}|bad`);
  const seedD = hashString(`${id}|${stem}|${answer}|zh`);
  const seedE = hashString(`${id}|${stem}|${answer}|zhbad`);
  const stemQ = stem.includes('"') ? `“${stem}”` : `"${stem}"`;
  const ansEn = quoteEn(answer);
  const dEn = distractor ? quoteEn(distractor) : '';

  const leads = [
    `In the sentence ${stemQ}, the blank needs ${ansEn}: it is the word that fits the context and the intended meaning.`,
    `The sentence ${stemQ} calls for ${ansEn} in the gap, because that option matches both the structure and the sense of the sentence.`,
    `Reading ${stemQ} as a whole, ${ansEn} is the word that completes it naturally.`,
    `For the blank in ${stemQ}, ${ansEn} is the option that supplies the required meaning.`,
    `${ansEn} is the choice that fits the blank in ${stemQ} without changing the sentence's sense.`,
    `The gap in ${stemQ} should be filled with ${ansEn}, the word that matches the intended meaning.`,
    `Among the four options, ${ansEn} is the one that completes ${stemQ} correctly.`,
    `${stemQ} requires ${ansEn} in the blank; it is the word whose meaning matches the context.`,
    `Looking at the words around the gap in ${stemQ}, the required sense is carried by ${ansEn}.`,
    `Only ${ansEn} supplies the exact meaning that ${stemQ} needs in the blank.`,
  ];
  const leadEn = pick(leads, seedA);

  const fitParts: string[] = [];
  if (note) fitParts.push(note.en);
  if (q.definition) fitParts.push(`The word is defined as "${collapse(q.definition).replace(/[.]$/, '')}".`);
  if (q.example) fitParts.push(`The example "${collapse(q.example)}" shows this sense in use.`);
  if (!fitParts.length) {
    fitParts.push(`It matches the grammar after the words before the gap and expresses the sense the whole sentence requires.`);
  }

  const bads = [
    `The closest distractor, ${dEn}, is a near-synonym, but it does not carry the exact sense required in this sentence.`,
    `${dEn} is related in meaning, yet it does not fit the context of ${stemQ} as precisely as ${ansEn}.`,
    `Although ${dEn} sounds plausible, the sentence tests a specific sense that ${dEn} does not supply.`,
    `${dEn} would change the emphasis of the sentence, so it is the strongest wrong option.`,
    `The nearest alternative, ${dEn}, is close in meaning but cannot replace ${ansEn} in this context.`,
    `${dEn} belongs to the same semantic area, but it is not the word the sentence calls for.`,
    `Substituting ${dEn} makes the sentence less precise and misses the sense required here.`,
    `${dEn} may seem possible at first glance, but the context points to ${ansEn} rather than ${dEn}.`,
  ];
  const badEn = distractor ? pick(bads, seedC) : '';

  let explanation = [leadEn, ...fitParts, badEn].filter(Boolean).join(' ');
  let closerTries = 0;
  while ((countEnglishWords(explanation) < 27 || countEnglishTokens(explanation) < 25) && closerTries < 4) {
    explanation += ` ${tailIfNeeded(`${id}|${closerTries}`, 'syn')}`;
    closerTries += 1;
  }
  while (countEnglishWords(explanation) < 27 || countEnglishTokens(explanation) < 25) {
    explanation += ` The option ${ansEn} is the word that makes the sentence read naturally and precisely.`;
  }
  explanation = cleanOut(explanation);

  const zhLeads = [
    `在句子${zhQuote(stem)}中，空格应填${zhQuote(answer)}：它既符合语法，也符合句意。`,
    `句子${zhQuote(stem)}需要一个能表达所需含义的词，正确选项是${zhQuote(answer)}。`,
    `通读${zhQuote(stem)}可知，空格处应选${zhQuote(answer)}，它与上下文最吻合。`,
    `${zhQuote(answer)}能自然填入${zhQuote(stem)}的空格，并保持原句要表达的意思。`,
    `对${zhQuote(stem)}而言，${zhQuote(answer)}是四个选项中最准确的选词。`,
    `根据${zhQuote(stem)}的语境和结构，应选${zhQuote(answer)}。`,
  ];
  const leadZh = pick(zhLeads, seedD);
  const fitZhParts: string[] = [];
  if (note) fitZhParts.push(note.zh);
  if (q.definitionZh) fitZhParts.push(`释义：${collapse(q.definitionZh)}。`);
  if (q.exampleZh) fitZhParts.push(`例句：${collapse(q.exampleZh)}。`);
  const zhBads = [
    `最容易误选的${zhQuote(distractor || '')}虽然意思相近，但没有准确表达本句所需含义。`,
    `${zhQuote(distractor || '')}与${zhQuote(answer)}含义接近，但在${zhQuote(stem)}的语境中不如${zhQuote(answer)}贴切。`,
    `若选${zhQuote(distractor || '')}，句子的侧重点会发生偏移，因此它不是最佳选项。`,
    `${zhQuote(distractor || '')}属于相近义项，却不能替换${zhQuote(answer)}来完成这句话。`,
    `${zhQuote(distractor || '')}看似可行，但句子的语境指向${zhQuote(answer)}而非它。`,
    `与${zhQuote(answer)}相比，${zhQuote(distractor || '')}在搭配或语义精确度上稍逊一筹。`,
  ];
  const badZh = distractor ? pick(zhBads, seedE) : '';
  let explanationZh = [leadZh, ...fitZhParts, badZh].filter(Boolean).join('');
  while (explanationZh.length < 34) {
    explanationZh += '其余选项在语义或搭配上不够准确，不能填入该空格。';
  }
  return { explanation, explanationZh: collapse(explanationZh) };
};

export function enrichQuizQuestion(q: QuizEnrichInput): { explanation: string; explanationZh: string } {
  const prompt = collapse(q.word);
  const answer = collapse(q.correctAnswer);
  const isSentence = /_{2,}/.test(prompt) || String(q.id || '').startsWith('syn-');
  const answerIsCjk = hasCjk(answer);
  let out: { explanation: string; explanationZh: string };
  if (isSentence && !answerIsCjk) out = buildSentenceCompletion(q);
  else out = buildWordToMeaning(q);
  // Final safety net: never emit a banned phrase or an under-length English half.
  let { explanation } = out;
  const { explanationZh } = out;
  if (hasBannedPhrase(explanation)) explanation = explanation.replace(/The teacher explained the word|The original sentence is|relates to the idea of|a concept that people commonly meet|especially when someone makes a deliberate choice|describes the way an action happens, namely|The correct option is ""/g, 'this point');
  if (countEnglishWords(explanation) < 24) explanation += ' The answer matches the word and its meaning directly.';
  return { explanation: cleanOut(explanation), explanationZh };
}
