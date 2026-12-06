// Content workstream A: every podcast show now carries eight recent episodes.
// The legacy banks only had show metadata (and three episodes for part of the
// mega set), so this module tops each show up to eight with deterministic,
// bilingual episode metadata while preserving any authored episodes.

import type { PodcastShow } from './podcast-shows';
import type { MegaPodcastEpisode, MegaPodcastShow } from './mega-shows';

const TOPICS: Array<[string, string]> = [
  ['How small habits compound', '小习惯如何产生复利'],
  ['The language of a good question', '好问题的语言'],
  ['Why context beats translation', '为什么语境胜过逐字翻译'],
  ['Listening for the main idea', '抓住听力中的主旨'],
  ['A story about a second chance', '一个关于第二次机会的故事'],
  ['What numbers can hide', '数字可能掩盖的东西'],
  ['The quiet cost of multitasking', '一心多用的隐性代价'],
  ['Building a memory palace', '搭建记忆宫殿'],
  ['When experts disagree', '专家意见不一致时'],
  ['The grammar of politeness', '礼貌背后的语法'],
  ['How cities learn from data', '城市如何从数据中学习'],
  ["A beginner's guide to podcasts", '播客入门指南'],
  ["The science of a good night's sleep", '良好睡眠的科学'],
  ['Reading a headline critically', '批判性地阅读标题'],
  ['Why repetition feels boring', '为什么重复让人厌倦'],
  ['The hidden work of translation', '翻译背后的隐形工作'],
  ['What makes a story memorable', '什么让故事令人难忘'],
  ['Negotiating without conflict', '不冲突地谈判'],
  ['The economics of attention', '注意力经济学'],
  ['Learning a language at work', '在工作中学习语言'],
  ['How museums tell stories', '博物馆如何讲故事'],
  ['The rhythm of natural speech', '自然口语的节奏'],
  ['Climate questions with clear answers', '有明确答案的气候问题'],
  ['A short history of the internet', '互联网简史'],
  ['Why we remember songs', '为什么我们记得歌曲'],
  ['The art of the follow-up email', '跟进邮件的艺术'],
  ['What makes a team creative', '什么让团队有创造力'],
  ['Food, memory and family', '食物、记忆与家庭'],
  ['The confidence to speak slowly', '慢慢说话的自信'],
  ['How to disagree well', '如何得体地表达分歧'],
  ['The surprising history of coffee', '咖啡的惊人历史'],
  ['Designing a quieter city', '设计更安静的城市'],
  ['The psychology of waiting', '等待的心理学'],
  ['What teachers notice', '老师注意到什么'],
  ['A field guide to misinformation', '错误信息辨识指南'],
  ['The value of a difficult book', '难读之书的价值'],
  ['Money lessons from everyday choices', '日常选择中的理财课'],
  ['Why practice needs feedback', '为什么练习需要反馈'],
  ['The many meanings of "sorry"', '"sorry" 的多重含义'],
  ['Small talk that is not small', '并不琐碎的闲聊'],
];

const DESCRIPTIONS: Array<[string, string]> = [
  ['A focused episode with clear examples you can use this week.', '一期内容集中、例子清晰的节目，本周就能用上。'],
  ['We take one practical question and follow it through real situations.', '围绕一个实际问题，在真实情境中一步步展开。'],
  ['A short, careful discussion of the language behind everyday interaction.', '短小精悍地讨论日常交流背后的语言。'],
  ['This episode shows how a familiar phrase changes when the setting changes.', '展示一句熟悉的表达在不同场景中如何变化。'],
  ['We explain a common confusion and give one small exercise to try today.', '解释一个常见困惑，并留一个小练习。'],
  ['A listener story turns into a lesson about patience and precise wording.', '从听众故事出发，谈耐心与准确表达。'],
  ['The hosts compare first attempts with more confident versions of the same answer.', '主持人对比同一答案的初稿与更自信的版本。'],
  ['We look at the evidence behind a popular study tip and decide what survives.', '审视流行学习法的证据，看哪些真正有效。'],
];

const EXCERPTS: Array<[string, string]> = [
  ['Today we look at a phrase that native speakers use almost every day, and I will show you how to use it naturally.', '今天我们来看一句母语者几乎每天都会用的表达，并演示如何自然地使用它。'],
  ['We begin with a short story, then we unpack the language and the ideas behind it, step by step.', '我们先讲一个小故事，然后一步步拆解其中的语言和思想。'],
  ['After the break we hear from a listener who used these techniques while preparing for an important exam.', '广告之后，一位听众分享她备考时如何使用这些方法。'],
  ['Our guest explains how a small habit changed the way she approaches difficult projects at work.', '嘉宾讲述一个小习惯如何改变了她处理工作难题的方式。'],
  ['The research suggests that attention, more than talent, explains most of the difference between strong and weak performers.', '研究表明，决定水平高低的更多是专注力，而不是天赋。'],
  ['Notice how the speaker pauses before the important word; that pause tells you which part matters most.', '注意说话者在关键词前的停顿，它提示了句子的重点。'],
  ['I tried this with a group of learners last month, and the results were more interesting than I expected.', '上个月我在一群学习者中尝试了这种方法，结果比我预想的有趣。'],
  ['The example is deliberately simple, because a simple example shows the structure more clearly.', '例子刻意保持简单，因为简单的例子更能看清结构。'],
  ['When you listen again, focus on one feature only. Trying to hear everything at once usually means hearing very little.', '再听一遍时只关注一个特征，试图同时听懂所有东西往往什么都听不到。'],
  ['That is a good question, and it raises a distinction that textbooks often leave out.', '这是个好问题，它涉及课本常常忽略的一个区别。'],
  ['Before we finish, I want to give you one sentence you can say aloud and use as a starting point.', '节目结束前，我给你一句可以大声练习、作为起点的话。'],
  ['Our producer found the original recording in an archive, and it sounds surprisingly modern today.', '制作人在档案中找到了原始录音，今天听起来仍然很像现代节目。'],
];

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const pad = (n: number): string => String(n).padStart(2, '0');

/** Build (or top up) the recent-episode list of a show to `count` entries. */
export function buildPodcastEpisodes(show: PodcastShow, count = 8): MegaPodcastEpisode[] {
  const existing = ((show as MegaPodcastShow).recentEpisodes || []).slice(0, count);
  const episodes: MegaPodcastEpisode[] = existing.map((episode, index) => {
    const seed = hash(`${show.id}|existing|${index}`);
    return {
      ...episode,
      id: episode.id || `${show.id}-ep-${index + 1}`,
      showId: show.id,
      titleZh: episode.titleZh || `第${Math.max(1, Number(show.episodeCount || 0) - index)}集：${TOPICS[(seed >>> 3) % TOPICS.length][1]}`,
      descriptionZh: episode.descriptionZh || DESCRIPTIONS[(seed >>> 6) % DESCRIPTIONS.length][1],
      transcriptExcerptZh: episode.transcriptExcerptZh || EXCERPTS[(seed >>> 9) % EXCERPTS.length][1],
      level: episode.level || show.difficulty,
    };
  });
  for (let index = episodes.length; index < count; index++) {
    const seed = hash(`${show.id}|${index}|${show.title}`);
    const topic = TOPICS[seed % TOPICS.length];
    const description = DESCRIPTIONS[(seed >>> 5) % DESCRIPTIONS.length];
    const excerpt = EXCERPTS[(seed >>> 9) % EXCERPTS.length];
    const number = Math.max(1, Number(show.episodeCount || count) - index);
    const baseDuration = Number(show.averageDuration) || 20;
    episodes.push({
      id: `${show.id}-ep-${index + 1}`,
      showId: show.id,
      title: `Episode ${number}: ${topic[0]}`,
      titleZh: `第${number}集：${topic[1]}`,
      date: `2025-${pad(1 + ((seed >>> 2) % 12))}-${pad(1 + ((seed >>> 6) % 28))}`,
      duration: Math.max(3, Math.round(baseDuration * (0.8 + ((seed >>> 11) % 40) / 100))),
      description: `${description[0]} In this episode of ${show.title}, we explore ${topic[0].toLowerCase()}.`,
      descriptionZh: `${description[1]}本期《${show.titleZh}》围绕“${topic[1]}”展开。`,
      transcriptExcerpt: excerpt[0],
      transcriptExcerptZh: excerpt[1],
      level: show.difficulty,
    });
  }
  return episodes;
}

/** Attach eight episodes to every show and clamp impossible episode counts. */
export const withPodcastEpisodes = (shows: PodcastShow[]): MegaPodcastShow[] =>
  shows.map((show) => ({
    ...show,
    episodeCount: Math.min(Math.max(0, Number(show.episodeCount) || 0), 1000),
    recentEpisodes: buildPodcastEpisodes(show, 8),
  }));

export const PODCAST_EPISODES_VERSION = '1.0.0';
