// Role-play support for the 50 legacy oral scenarios that shipped without a
// model dialogue or a scoring rubric. Dialogues use the scenario's own roles
// and key phrases so they remain specific to the situation.

import type { OralScenario } from './scenarios-20';

interface Turn { speaker: string; english: string; chinese: string }
interface Criterion { criterion: string; criterionZh: string; maxScore: number; description: string }
type Enhanced = OralScenario & { modelDialogue?: Turn[]; rubric?: Criterion[] };

const OPENERS = [
  'Could we start by going through what each of us needs to achieve today?',
  'Before we begin, let me check that I have understood the situation correctly.',
  'I suggest we take this one step at a time so nobody misses an important detail.',
  'Would it be useful to agree on the main goal before we discuss the details?',
];
const FOLLOWUPS = [
  'That makes sense. Could you give me one concrete example?',
  'I see your point, but I would like to check one detail before deciding.',
  'Thanks, that helps. What would be the safest next step?',
  'Let me make sure I have that right: are you saying that the priority is timing?',
];
const CLOSERS = [
  'Good. Let us summarise what we have agreed and confirm the next action.',
  'We seem to have a clear plan now. I will send a short summary afterwards.',
  'That gives us enough to move forward. Thank you for working through it with me.',
  'Before we finish, is there anything important that we have not covered?',
];

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const CRITERIA: Array<[string, string, string]> = [
  ['Task fulfilment', '任务完成度', 'The response covers the situation and completes the stated goal.'],
  ['Clarity and organisation', '表达清晰度', 'Ideas are ordered so that a listener can follow the exchange without effort.'],
  ['Range and accuracy', '语言范围与准确性', 'Vocabulary and structures are appropriate to the scenario and largely accurate.'],
  ['Interaction', '互动能力', 'The speaker responds to the partner, asks follow-up questions and keeps the dialogue moving.'],
];

export function enhanceOralScenario<T extends Enhanced>(scenario: T): T {
  if (scenario.modelDialogue?.length && scenario.rubric?.length) return scenario;
  const seed = hash(`${scenario.id}|${scenario.title}`);
  const roles = scenario.roles?.length ? scenario.roles : [
    { name: 'Speaker A', nameZh: '说话者甲', description: '', descriptionZh: '' },
    { name: 'Speaker B', nameZh: '说话者乙', description: '', descriptionZh: '' },
  ];
  const a = roles[0].name;
  const b = roles[1 % roles.length].name;
  const phrase = scenario.keyPhrases?.[0]?.english || scenario.title;
  const phraseZh = scenario.keyPhrases?.[0]?.chinese || scenario.titleZh;
  const situation = scenario.situation || scenario.title;
  const modelDialogue: Turn[] = [
    { speaker: a, english: OPENERS[seed % OPENERS.length], chinese: '我们可以先明确一下今天各自要达成的目标吗？' },
    { speaker: b, english: `Yes. In this situation, ${situation.toLowerCase()} — so the first thing is to be clear about the purpose.`, chinese: `好的。在这个情境中，${scenario.situationZh || scenario.titleZh}——首先要明确目的。` },
    { speaker: a, english: `A useful expression here is "${phrase}". It lets me sound clear without being too direct.`, chinese: `这里可以用“${phraseZh}”这个表达，它能让语气清楚但不过于生硬。` },
    { speaker: b, english: FOLLOWUPS[(seed >>> 3) % FOLLOWUPS.length], chinese: '有道理。能给我举一个具体的例子吗？' },
    { speaker: a, english: `For example, I would say "${phrase}" and then give one short reason. That keeps the exchange focused on ${scenario.category || 'the task'}.`, chinese: `例如，我会说“${phrase}”，再给出一个简短理由，这样对话就能围绕任务展开。` },
    { speaker: b, english: CLOSERS[(seed >>> 6) % CLOSERS.length], chinese: '很好。让我们总结一下达成的共识，并确认下一步。' },
  ];
  const rubric: Criterion[] = CRITERIA.map(([criterion, criterionZh, description]) => ({
    criterion,
    criterionZh,
    maxScore: 5,
    description,
  }));
  return { ...scenario, modelDialogue, rubric };
}

export function enhanceOralScenarios<T extends Enhanced>(scenarios: T[]): T[] {
  return scenarios.map(enhanceOralScenario);
}
