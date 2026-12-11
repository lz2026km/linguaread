import { describe, expect, it } from 'vitest';
import { listeningLessons } from '../listening/listeningLessons';
import { megaListeningLessons5 } from '../listening/mega-lessons-5';
import { pictureDictionary, PictureDictionaryEntry } from '../mega-picture-dictionary';
import { pictureDictionary3 } from '../mega-picture-dictionary-3';
import { allPodcastShows, allPodcastEpisodes } from '../podcasts/index';
import { megaPodcastShows3 } from '../podcasts/mega-shows-3';

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const sentences = (s: string) => s.split(/(?<=[.!?。！？])\s*/).map(x => x.trim()).filter(Boolean);

const BANNED = [
  'The teacher explained the word',
  'In the story, the characters decide to',
  '指在具体情境中出现的相关概念或行为',
  '讲者介绍了',
  '并在全课反复回到这一主题',
  '课程反复强调，证据应先于信念',
];

describe('workstream C mass content expansion', () => {
  it('meets the aggregate count targets', () => {
    expect(listeningLessons.length).toBeGreaterThanOrEqual(1200);
    expect(pictureDictionary.length).toBeGreaterThanOrEqual(1500);
    expect(allPodcastEpisodes.length).toBeGreaterThanOrEqual(1000);
  });

  it('has unique ids inside every new bank', () => {
    expect(new Set(megaListeningLessons5.map(l => l.id)).size).toBe(400);
    expect(new Set(pictureDictionary3.map(e => e.id)).size).toBe(500);
    expect(new Set(megaPodcastShows3.map(s => s.id)).size).toBe(200);
    expect(new Set(listeningLessons.map(l => l.id)).size).toBe(listeningLessons.length);
    expect(new Set(allPodcastShows.map(s => s.id)).size).toBe(allPodcastShows.length);
  });

  it('has unique transcripts and no duplicate dictionary words', () => {
    expect(new Set(megaListeningLessons5.map(l => l.transcript)).size).toBe(400);
    expect(new Set(megaPodcastShows3.flatMap(s => s.recentEpisodes.map(e => e.transcriptExcerpt))).size).toBe(200);
    const allWords = pictureDictionary.map(e => e.word.toLowerCase());
    expect(new Set(allWords).size).toBe(allWords.length);
  });

  it('keeps transcript lengths in the requested bands', () => {
    expect(megaListeningLessons5.every(l => {
      const n = words(l.transcript);
      return n >= 195 && n <= 285;
    })).toBe(true);
    expect(megaPodcastShows3.every(s => {
      const n = words(s.recentEpisodes[0].transcriptExcerpt);
      return n >= 175 && n <= 265;
    })).toBe(true);
  });

  it('keeps bilingual alignment and required fields', () => {
    expect(megaListeningLessons5.every(l =>
      l.titleZh && l.transcriptZh && l.segments.length >= 10 &&
      l.questions.length === 4 &&
      l.questions.every(q => q.optionsZh.length === q.options.length && q.explanationZh && q.options.length === 4) &&
      l.vocabulary.length >= 4 && l.audioUrl?.startsWith('tts://'))).toBe(true);
    expect((pictureDictionary3 as PictureDictionaryEntry[]).every(e =>
      e.phonetic && e.category && e.definition && e.definitionZh && e.example && e.exampleZh && e.emoji)).toBe(true);
    expect(new Set(pictureDictionary3.map(e => e.category)).size).toBe(15);
    expect(megaPodcastShows3.every(s => {
      const e = s.recentEpisodes[0];
      return s.titleZh && s.descriptionZh &&
        e.titleZh && e.descriptionZh && e.transcriptExcerptZh &&
        e.segmentSummaries!.length >= 6 && e.segmentSummaries!.length <= 10 &&
        e.segmentSummaries!.every(x => x.en && x.zh) &&
        e.comprehensionQuestions!.length >= 3 &&
        e.comprehensionQuestions!.every(q => q.optionsZh.length === q.options.length && q.explanationZh);
    })).toBe(true);
  });

  it('avoids banned filler phrases in the new banks', () => {
    const listeningText = megaListeningLessons5.map(l => `${l.transcript} ${l.transcriptZh} ${l.questions.map(q => q.explanation + q.explanationZh).join(' ')}`).join('\n');
    const podcastText = megaPodcastShows3.map(s => {
      const e = s.recentEpisodes[0];
      return `${e.transcriptExcerpt} ${e.transcriptExcerptZh} ${e.comprehensionQuestions!.map(q => q.explanation + q.explanationZh).join(' ')}`;
    }).join('\n');
    for (const phrase of BANNED) {
      expect(listeningText.includes(phrase)).toBe(false);
      expect(podcastText.includes(phrase)).toBe(false);
    }
  });

  it('uses unique sentences across the new listening and podcast banks', () => {
    const listenSentences = megaListeningLessons5.flatMap(l => sentences(l.transcript));
    const podcastSentences = megaPodcastShows3.flatMap(s => sentences(s.recentEpisodes[0].transcriptExcerpt));
    const all = [...listenSentences, ...podcastSentences];
    const counts = new Map<string, number>();
    for (const s of all) counts.set(s, (counts.get(s) || 0) + 1);
    const worst = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    expect(worst[1]).toBe(1);
  });
});
