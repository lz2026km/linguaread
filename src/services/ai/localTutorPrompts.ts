/**
 * Chinese-first quick prompts for the deterministic local tutor.
 *
 * Each prompt maps to a capability that actually exists in
 * `localTutorEngine.ts`: no remote model, no invented facts. Pages reuse this
 * single list so the wording stays consistent across chat, tutor and assistant.
 */
export interface LocalTutorQuickPrompt {
  id: string;
  /** Short, visible label on the chip. */
  labelZh: string;
  /** Exact text sent to the local engine when the chip is tapped. */
  prompt: string;
  /** Slightly longer description used as a title/aria hint. */
  hintZh: string;
}

export const LOCAL_TUTOR_QUICK_PROMPTS: LocalTutorQuickPrompt[] = [
  {
    id: 'since-for',
    labelZh: '语法：since / for',
    prompt: '请用中文解释 since 和 for 的区别',
    hintZh: '本地语法规则：since 接时间点，for 接一段时间',
  },
  {
    id: 'confusable-adjectives',
    labelZh: '易混：bored / boring',
    prompt: 'bored 和 boring 有什么区别？',
    hintZh: '本地语法规则：-ed 形容感受，-ing 形容事物性质',
  },
  {
    id: 'make-do',
    labelZh: '搭配：make / do',
    prompt: 'make 和 do 的搭配有什么区别？',
    hintZh: '本地搭配表：make a decision、do homework',
  },
  {
    id: 'register',
    labelZh: '语体：正式 / 非正式',
    prompt: '正式和非正式语体有什么区别？',
    hintZh: '本地语体规则：缩写、用词与句式的差异',
  },
  {
    id: 'exam-writing',
    labelZh: '考试作文清单',
    prompt: '请按本地规则给我考试作文的检查清单',
    hintZh: '本地考试写作自查清单，不给出虚构分数',
  },
  {
    id: 'local-correction',
    labelZh: '本地批改一句',
    prompt: '请批改这句话：I have seen him yesterday.',
    hintZh: '用本地写作规则检查英文句子并给出修改建议',
  },
  {
    id: 'vocabulary',
    labelZh: '单词：look forward to',
    prompt: 'look forward to 怎么用？',
    hintZh: '本地小词表：用法、搭配与例句',
  },
];

export default LOCAL_TUTOR_QUICK_PROMPTS;
