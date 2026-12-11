import { describe, expect, test } from 'vitest';
import {
  answerLocalTutor,
  LOCAL_ENGINE_NOTICE,
} from '../localTutorEngine';
import { createLocalTutorProvider } from '../localTutorProvider';

describe('localTutorEngine — deterministic bilingual local capability', () => {
  test('answers a grammar question from the local rule book', () => {
    const answer = answerLocalTutor('请用中文解释现在完成时和一般过去时的区别');

    expect(answer.intent).toBe('grammar');
    expect(answer.text).toContain('现在完成');
    expect(answer.text).toContain('have/has');
    expect(answer.followUp.length).toBeGreaterThan(0);
    expect(answer.citedCorpus.join('')).toContain('本地语法规则库');
  });

  test('answers a translation question from the offline phrase table', () => {
    const answer = answerLocalTutor('把 "thank you" 翻译成中文');

    expect(answer.intent).toBe('translation');
    expect(answer.text).toContain('谢谢');
    expect(answer.citedCorpus.join('')).toContain('本地中英短语表');
    // Unknown words are never fabricated: the engine says what it cannot do.
    expect(answer.text).toContain('不会为未收录的句子编造译文');
  });

  test('explains vocabulary usage with collocations and examples', () => {
    const answer = answerLocalTutor('look forward to 怎么用？');

    expect(answer.intent).toBe('vocabulary');
    expect(answer.text).toContain('look forward to');
    expect(answer.text).toContain('动名词');
    expect(answer.text).toContain('常见搭配');
    expect(answer.text).toContain('例句');
  });

  test('declares out-of-scope questions instead of hallucinating an answer', () => {
    const answer = answerLocalTutor('今天北京天气怎么样？');

    expect(answer.intent).toBe('out-of-scope');
    expect(answer.text).toContain('超出了我的本地能力范围');
    expect(answer.text).toContain('不能联网');
    expect(answer.citedCorpus).toEqual([]);
  });

  test('adapts explanations to the supplied CEFR level', () => {
    const beginner = answerLocalTutor('explain present perfect', { cefr: 'A1' });
    const advanced = answerLocalTutor('explain present perfect', { cefr: 'C1' });

    expect(beginner.level).toBe('A1');
    expect(advanced.level).toBe('C1');
    expect(beginner.text.length).toBeLessThan(advanced.text.length);
    expect(advanced.text).toContain('进阶补充');
    expect(beginner.text).not.toContain('进阶补充');
  });

  test('infers a level deterministically when none is supplied', () => {
    const first = answerLocalTutor('although the weather was bad, we nevertheless continued');
    const second = answerLocalTutor('although the weather was bad, we nevertheless continued');

    expect(first.level).toBe('C1');
    expect(first.text).toBe(second.text);
  });

  test('never claims external or model access (explicit local-only stance)', () => {
    const samples = [
      '解释语法',
      '翻译这句话',
      'who is the president of France',
      '随便聊聊天',
    ];
    for (const sample of samples) {
      const answer = answerLocalTutor(sample);
      expect(answer.stance).toBe('local-only');
      expect(answer.text).toContain(LOCAL_ENGINE_NOTICE);
      expect(answer.text).toContain('未连接外部 AI');
      expect(answer.text).not.toMatch(/我是\s*(GPT|Claude)|已连接外部|联网查询完成|gpt-4|OpenAI 模型/i);
    }
  });

  test('grounds answers in caller-supplied local learning state', () => {
    const answer = answerLocalTutor('conversation 怎么用？', {
      cefr: 'B1',
      currentPage: 'AI 助手',
      localVocabulary: ['conversation', 'however'],
    });

    expect(answer.intent).toBe('vocabulary');
    expect(answer.text).toContain('你本机的查词/生词记录里也有');
    expect(answer.citedCorpus.join('')).toContain('本机生词记录：conversation');
    expect(answer.citedCorpus.join('')).toContain('本地小词表');
  });

  test('uses previous turns for short follow-up questions', () => {
    const answer = answerLocalTutor('再举个例子', {
      history: [
        { role: 'user', content: '解释现在完成时' },
        { role: 'assistant', content: 'have/has + 过去分词' },
      ],
    });

    expect(answer.intent).toBe('grammar');
    expect(answer.text).toContain('现在完成');
  });

  test('provider adapter returns the same grounded answer shape', async () => {
    const provider = createLocalTutorProvider({ cefr: 'B1', currentPage: '聊天' });
    const reply = await provider.sendMessage([{ role: 'user', content: '请解释语法' }]);

    expect(provider.isRealProvider).toBe(false);
    expect(reply.role).toBe('assistant');
    expect(reply.content).toContain('语法');
    expect(reply.content).toContain(LOCAL_ENGINE_NOTICE);
    expect(new Date(reply.timestamp).getTime()).not.toBeNaN();
  });

  test('covers high-value Chinese-learner confusions from the local rule book', () => {
    const cases = [
      { input: 'since 和 for 有什么区别', phrase: '一段时间' },
      { input: 'bored 和 boring 有什么区别？', phrase: '-ed' },
      { input: 'make 和 do 的搭配有什么区别？', phrase: 'make a decision' },
      { input: 'used to 和 be used to 有什么区别？', phrase: '过去常常' },
      { input: 'too 和 enough 怎么用？', phrase: 'enough' },
    ];

    for (const item of cases) {
      const answer = answerLocalTutor(item.input, { cefr: 'B1' });
      expect(answer.intent).toBe('grammar');
      expect(answer.text).toContain(item.phrase);
      expect(answer.citedCorpus.join('')).toContain('本地语法规则库');
    }
  });

  test('explains expanded collocations and register explicitly', () => {
    const collocation = answerLocalTutor('in terms of 怎么用？', { cefr: 'B1' });
    expect(collocation.intent).toBe('vocabulary');
    expect(collocation.text).toContain('就……而言');
    expect(collocation.text).toContain('常见搭配');

    const register = answerLocalTutor('正式和非正式语体有什么区别？', { cefr: 'B2' });
    expect(register.intent).toBe('register');
    expect(register.text).toContain('语体');
    expect(register.text).toContain('children');
    expect(register.citedCorpus.join('')).toContain('本地语体规则表');
  });

  test('gives an honest exam-writing checklist instead of a fabricated score', () => {
    const answer = answerLocalTutor('请按本地规则给我考试作文的检查清单', { cefr: 'B2' });

    expect(answer.intent).toBe('exam-writing');
    expect(answer.text).toContain('考试写作');
    expect(answer.text).toContain('我不会给出虚构分数');
    expect(answer.text).toContain('thesis statement');
    expect(answer.text).toContain('改前 → 改后');
    expect(answer.text).not.toMatch(/你的(作文)?(得分|分数)是\s*\d+/);
    expect(answer.citedCorpus.join('')).toContain('本地考试写作检查清单');
  });

  test('adapts the exam-writing checklist to CEFR level and stays deterministic', () => {
    const beginner = answerLocalTutor('考试作文怎么检查', { cefr: 'A1' });
    const advanced = answerLocalTutor('考试作文怎么检查', { cefr: 'C1' });

    expect(beginner.text).toContain('入门做法');
    expect(advanced.text).toContain('进阶');
    expect(advanced.text.length).toBeGreaterThan(beginner.text.length);
    expect(answerLocalTutor('考试作文怎么检查', { cefr: 'C1' }).text).toBe(advanced.text);
  });

  test('an explicit correction request wins over grammar keywords inside the sentence', () => {
    const answer = answerLocalTutor('请批改这句话：I have seen him yesterday.', { cefr: 'B1' });

    expect(answer.intent).toBe('writing');
    expect(answer.text).toContain('本地规则检查');
    expect(answer.citedCorpus.join('')).toContain('correctionEngine');
  });

  test('new intents keep the explicit local-only stance', () => {
    for (const sample of ['考试作文怎么检查', '正式和非正式语体有什么区别？', 'since 和 for 有什么区别']) {
      const answer = answerLocalTutor(sample);
      expect(answer.stance).toBe('local-only');
      expect(answer.text).toContain(LOCAL_ENGINE_NOTICE);
      expect(answer.text).not.toMatch(/已连接外部|联网查询完成|OpenAI 模型/i);
    }
  });
});
