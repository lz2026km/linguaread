import { AIMessage, AIProvider, AISendOptions } from './types';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateMockResponse = (userInput: string): string => {
  const lower = userInput.toLowerCase();

  if (lower.includes('语法') || lower.includes('grammar')) {
    return `当然可以！请告诉我您想了解的语法问题。\n\n常见的英语语法包括：\n\n1. **时态** - 描述动作发生的时间\n   - 一般现在时：I eat breakfast every morning.\n   - 现在进行时：I am eating breakfast now.\n   - 一般过去时：I ate breakfast yesterday.\n\n2. **从句** - 包含主语和谓语的句子\n   - 名词性从句：What you said is interesting.\n   - 定语从句：The book that I bought is interesting.\n   - 状语从句：I will call you when I arrive.\n\n3. **虚拟语气** - 表示假设或愿望\n   - If I were you, I would go. (与现在事实相反)\n   - If I had studied harder, I would have passed. (与过去事实相反)\n\n请具体说明您想了解哪个语法点？`;
  }

  if (lower.includes('口语') || lower.includes('speak')) {
    return `提高英语口语的有效方法：\n\n🎯 **每天练习**\n- 每天至少说英语 30 分钟\n- 可以跟读英语视频或音频\n\n🗣️ **影子跟读法 (Shadowing)**\n- 播放英语材料，延迟 1-2 秒后跟读\n- 注意模仿语调、停顿和发音\n\n💬 **语言交换**\n- 使用 HelloTalk、Tandem 等 APP 找语言伙伴\n- 每周至少进行 2-3 次实际对话练习\n\n📺 **沉浸式学习**\n- 看美剧/英剧时跟读台词\n- 尝试用英语描述日常生活\n\n🎤 **录音自评**\n- 录下自己的发音，对比原声\n- 找出需要改进的地方\n\n坚持就是胜利！加油！ 💪`;
  }

  if (lower.includes('学习') || lower.includes('方法') || lower.includes('method')) {
    return `高效的英语学习方法推荐：\n\n📚 **输入为主**\n- 每天阅读 30 分钟英文文章\n- 看 YouTube 视频学习地道表达\n\n✍️ **输出为辅**\n- 每天用英语写日记（哪怕只有 3 句）\n- 尝试翻译简单句子\n\n🎯 **针对性训练**\n- 听力：每天 listen to English podcasts\n- 口语：跟读 + 语言交换\n- 阅读：分级阅读材料\n- 写作：仿写优秀范文\n\n⏰ **时间管理**\n- 碎片时间背单词\n- 固定时间系统学习\n\n记住：坚持 > 方法！`;
  }

  if (lower.includes('单词') || lower.includes('vocabulary') || lower.includes('背单词')) {
    return `高效背单词方法：\n\n📖 **词根词缀法**\n- 学会常见词根：-ject(扔), -spect(看), -fer(携带)\n- 认识前缀：re-(再), un-(不), dis-(否定)\n- 了解后缀：-tion(名词), -ment(名词), -able(形容词)\n\n🔄 **间隔重复 (Spaced Repetition)**\n- 使用 Anki、墨墨背单词等 APP\n- 遵循遗忘曲线复习\n\n📝 **语境记忆**\n- 在句子中记单词\n- 不要单独背单词表\n\n👂 **多感官记忆**\n- 边读边写边听\n- 调动视觉、听觉、动觉\n\n💡 **使用频率**\n- 优先学习高频词\n- 在实际使用中巩固`;
  }

  if (lower.includes('阅读') || lower.includes('reading')) {
    return `提高英语阅读能力的建议：\n\n📖 **分级阅读**\n- 选择适合自己水平的材料\n- 从简单文章开始，逐步提升难度\n\n📝 **精读与泛读结合**\n- 精读：逐句分析语法和词汇\n- 泛读：快速浏览获取大意\n\n🔤 **词汇积累**\n- 遇到生词先猜测意思\n- 记录高频词汇并复习\n\n💡 **阅读技巧**\n- 先看标题和首段了解主旨\n- 注意转折词 (but, however, although)\n- 总结每段的中心思想`;
  }

  if (lower.includes('写作') || lower.includes('writing')) {
    return `提升英语写作能力的方法：\n\n✍️ **基础训练**\n- 每天写英语日记\n- 从简单句子开始练习\n\n📚 **模仿写作**\n- 阅读优秀范文并模仿其结构\n- 学习常用的连接词和过渡句\n\n📝 **写作框架**\n- 开头：引出话题\n- 主体：分点论述\n- 结尾：总结观点\n\n🔍 **修改润色**\n- 写完后检查语法错误\n- 请他人帮忙批改`;
  }

  if (lower.includes('翻译') || lower.includes('translate')) {
    return `翻译技巧分享：\n\n🔤 **直译与意译**\n- 简单句直译，复杂句意译\n- 保持原文的意思和语气\n\n📝 **翻译步骤**\n1. 理解原文含义\n2. 分析句子结构\n3. 用目标语言重新组织\n4. 检查是否通顺\n\n💡 **常见误区**\n- 不要逐字翻译\n- 注意中英文语序差异\n- 文化背景需要调整`;
  }

  if (lower.includes('考试') || lower.includes('exam') || lower.includes('test')) {
    return `英语考试备考建议：\n\n🎯 **了解考试题型**\n- 阅读理解、听力、写作、口语\n- 针对不同题型制定策略\n\n📚 **系统复习**\n- 制定复习计划\n- 每天分配固定时间\n\n📝 **真题练习**\n- 做历年真题\n- 分析错题原因\n\n⏰ **时间管理**\n- 练习时计时\n- 合理分配各部分时间`;
  }

  return `感谢您的提问！我是老刘爱英语的AI助手，可以帮助您：\n\n📖 **语法解答** - 解释英语语法规则\n\n💬 **口语指导** - 提供口语提升建议\n\n📚 **学习规划** - 制定学习计划\n\n📝 **词汇讲解** - 词根词缀记忆法\n\n🎧 **听力训练** - 听力技巧分享\n\n请用中文或英文提问，我会尽力为您解答！\n\n您也可以点击下方的快捷提示获取常见问题答案。`;
};

export function createMockProvider(): AIProvider {
  return {
    async sendMessage(messages: AIMessage[], _options?: AISendOptions): Promise<AIMessage> {
      const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
      const userInput = lastUserMessage?.content ?? '';

      const delay = 1000 + Math.random() * 1000;
      await sleep(delay);

      return {
        role: 'assistant',
        content: generateMockResponse(userInput),
        timestamp: new Date().toISOString(),
      };
    },
  };
}
