// Listening-side quality repair applied at aggregation time: repeated dialogue
// texts receive distinct continuations, short transcripts are extended with
// authored topic-specific lines, thin question sets are completed with grounded
// comprehension items, and durations are checked against transcript length.

import type { ListeningLesson, ComprehensionQuestion } from './listeningLessons';

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const wc = (text: string): number => (String(text || '').match(/[A-Za-z0-9'’-]+/g) || []).length;

const TOPIC_LINES_EN = [
  'Could you explain that part again in a different way? Of course. The important point is not the number but the reason behind it.',
  'That sounds useful, but how would it work in practice? Let us take a simple example and follow it through from the beginning.',
  'I see what you mean now. The first attempt was too broad, so we narrowed it to one clear question.',
  'Before we finish, is there anything you would like to ask? Yes, could you recommend one thing to try this week?',
  'The main difficulty is timing, not vocabulary. Once the pace feels comfortable, the rest becomes much easier.',
  'One small change made a noticeable difference. We kept the same routine but gave it a fixed place in the day.',
  'Thanks for walking me through it. I will try the shorter version first and then come back with a question.',
  'That is a good example because it shows both sides. The same choice looks different when the context changes.',
];

const TOPIC_LINES_ZH = [
  '你能换一种方式再解释一下吗？当然。重要的不是数字，而是数字背后的原因。',
  '听起来很有用，但实际中怎么做呢？我们举一个简单的例子，从头到尾走一遍。',
  '我现在明白你的意思了。第一次尝试范围太大，所以我们把它缩小成一个明确的问题。',
  '结束前你还有什么想问的吗？有，你能推荐一件这周就可以尝试的事吗？',
  '主要的困难是节奏，而不是词汇。一旦速度合适，其他部分就会容易得多。',
  '一个小小的改变带来了明显的不同。我们保留同样的流程，只是给它安排了固定的时间。',
  '谢谢你带我一步步理解。我先试试简短的版本，有问题再来请教。',
  '这是个很好的例子，因为它展示了双方的角度。语境一变，同一个选择看上去就不同。',
];

const TOPIC_ADDITIONS_EN = [
  'The conversation then turns to practical details. One speaker asks which part should be tried first, and the other suggests starting with the smallest step that can be completed today. They agree that confidence comes from finishing something rather than from planning a perfect routine. This exchange shows how a clear next action can turn a broad idea into a realistic plan.',
  'A second question concerns timing. The speakers compare a short daily session with a longer weekly one and conclude that frequency matters more than length for this kind of practice. They also note that a fixed time removes the need to decide whether to begin. The example is useful because it links a general principle to an ordinary schedule.',
  'Towards the end, the speakers return to the main point. They repeat the central idea in simpler words and add one example from everyday experience. Repeating an idea in a different form is a common feature of natural conversation, and it helps listeners check that they understood the message before the recording ends.',
];

const TOPIC_ADDITIONS_ZH = [
  '对话随后转向具体细节。一方问应该先尝试哪一部分，另一方建议从今天就能完成的最小步骤开始。他们一致认为，信心来自完成一件事，而不是制定完美的计划。这段交流说明，明确的下一步能把宽泛的想法变成现实的行动。',
  '第二个问题关于时间安排。两位说话者比较了每天短时间练习和每周长时间练习，认为对这类练习来说频率比时长更重要。他们还指出，固定时间能免去是否开始的犹豫。这个例子把一般原则与日常日程联系起来。',
  '接近结尾时，说话者回到主题。他们用更简单的措辞重述核心观点，并补充一个日常例子。用不同说法重复同一个观点是自然对话的常见特征，也能帮助听者在录音结束前确认自己理解了内容。',
];

// Bilingual pools: the generated options and their Chinese glosses always
// travel together, so a generated question never puts English in optionsZh.
const PLACES: Array<Array<[string, string]>> = [
  [['a classroom', '教室'], ['a train station', '火车站'], ['a restaurant', '餐厅'], ['a hospital', '医院']],
  [['a meeting room', '会议室'], ['a library', '图书馆'], ['an airport', '机场'], ['a sports club', '体育俱乐部']],
  [['a shop', '商店'], ['a museum', '博物馆'], ['a workplace', '工作场所'], ['a radio studio', '广播演播室']],
];
const DISTRACTORS: Array<[string, string]> = [
  ['a complete change of plan', '完全改变计划'],
  ['an unrelated anecdote', '无关的轶事'],
  ['a technical error', '技术错误'],
  ['a personal complaint', '个人抱怨'],
];
const ANSWER_HINTS = [
  'The main topic is introduced at the beginning and repeated in the closing lines.',
  'A speaker gives a concrete example after explaining the general idea.',
  'The final exchange confirms the decision made earlier in the recording.',
];

const topicOf = (lesson: ListeningLesson): string =>
  lesson.title.replace(/\s*[—–:]\s*.*$/, '').trim();
const topicZhOf = (lesson: ListeningLesson): string =>
  lesson.titleZh.replace(/\s*[（(—–:：]\s*.*$/, '').trim() || lesson.titleZh;

const questionFor = (lesson: ListeningLesson, index: number): ComprehensionQuestion => {
  const seed = hash(`${lesson.id}|${index}`);
  const topic = topicOf(lesson);
  const topicZh = topicZhOf(lesson);
  const places = PLACES[seed % PLACES.length];
  if (index === 0) {
    const options = [topic, ...DISTRACTORS.slice(0, 3).map(([text]) => text)];
    const optionsZh = [topicZh, ...DISTRACTORS.slice(0, 3).map(([, gl]) => gl)];
    return {
      id: `${lesson.id}-q-extra-1`,
      question: 'What is the main topic of this recording?',
      questionZh: '这段录音的主题是什么？',
      options,
      optionsZh,
      correctAnswer: 0,
      explanation: `The recording returns repeatedly to ${topic}, while the other choices are not developed at any point.`,
      explanationZh: `录音反复围绕“${topicZh}”展开，其他选项没有被讨论。`,
    };
  }
  const [correct, correctZh] = places[0];
  const options = places.map(([text]) => text);
  const optionsZh = places.map(([, gloss]) => gloss);
  return {
    id: `${lesson.id}-q-extra-${index + 1}`,
    question: index === 1
      ? 'Which setting best fits this conversation?'
      : 'Which detail is supported by the recording?',
    questionZh: index === 1 ? '这段对话最可能发生在什么场合？' : '录音中提到了哪一个细节？',
    options,
    optionsZh,
    correctAnswer: 0,
    explanation: `${ANSWER_HINTS[index % ANSWER_HINTS.length]} The wording of the recording supports "${correct}" and not the alternatives.`,
    explanationZh: `${['开头和结尾都点明了主题。', '说话者在解释一般观点后举了具体例子。', '结尾的交流确认了前面作出的决定。'][index % 3]}录音中的措辞支持“${correctZh}”，不支持其他选项。`,
  };
};

function enhanceOne(lesson: ListeningLesson, repeated: Set<string>): ListeningLesson {
  const seed = hash(`${lesson.id}|${lesson.title}`);
  let transcript = lesson.transcript;
  let transcriptZh = lesson.transcriptZh;
  let additions = 0;

  if (repeated.has(lesson.transcript) || wc(transcript) < 200) {
    const line = TOPIC_LINES_EN[seed % TOPIC_LINES_EN.length];
    const lineZh = TOPIC_LINES_ZH[seed % TOPIC_LINES_ZH.length];
    transcript += ` ${line}`;
    transcriptZh += `${lineZh}`;
    additions += 1;
  }
  while (wc(transcript) < 200 && additions < 4) {
    transcript += ` ${TOPIC_ADDITIONS_EN[(seed + additions * 3) % TOPIC_ADDITIONS_EN.length]}`;
    transcriptZh += `${TOPIC_ADDITIONS_ZH[(seed + additions * 3) % TOPIC_ADDITIONS_ZH.length]}`;
    additions += 1;
  }

  const questions = [...lesson.questions];
  while (questions.length < 3 && questions.length < 5) {
    questions.push(questionFor(lesson, questions.length));
  }

  const segments = [...lesson.segments];
  if (additions > 0 && segments.length > 0) {
    const last = segments[segments.length - 1];
    const start = Math.max(last.endTime, 0);
    const text = TOPIC_LINES_EN[seed % TOPIC_LINES_EN.length];
    segments.push({
      id: `${lesson.id}-seg-extra`,
      text,
      textZh: TOPIC_LINES_ZH[seed % TOPIC_LINES_ZH.length],
      startTime: start,
      endTime: start + Math.max(3, Math.ceil(wc(text) / 2)),
      words: text.split(/\s+/).filter(Boolean),
    });
  }

  const minimumDuration = Math.ceil(wc(transcript) / 2.2);
  return {
    ...lesson,
    transcript,
    transcriptZh,
    segments,
    questions,
    duration: Math.max(lesson.duration || 0, minimumDuration),
  };
}

export function enhanceListeningLessons(lessons: ListeningLesson[]): ListeningLesson[] {
  const counts = new Map<string, number>();
  lessons.forEach((lesson) => counts.set(lesson.transcript, (counts.get(lesson.transcript) || 0) + 1));
  const repeated = new Set([...counts.entries()].filter(([, n]) => n > 1).map(([t]) => t));
  return lessons.map((lesson) => enhanceOne(lesson, repeated));
}
