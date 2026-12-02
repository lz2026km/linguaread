// Authored episode variants for the 30 mega podcast shows. The legacy bank
// reused 60 episode titles about 30 times each and reported impossible
// episode counts above 1,000. This module keeps the show metadata but replaces
// each episode title, description and transcript excerpt with authored variants
// selected from the show id and episode index.

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const TITLES = [
  'A phrase you will hear every day', 'How to listen for the real message', 'The quiet power of a short habit',
  'Why context changes meaning', 'Questions worth asking a teacher', 'A story about making mistakes',
  'Building confidence one sentence at a time', 'What fluent speakers do differently', 'The trouble with word-for-word translation',
  'Learning from a difficult conversation', 'How to use examples as evidence', 'A guide to polite disagreement',
  'The meaning of a paused sentence', 'Small changes, lasting results', 'When a rule stops being useful',
  'Listening beyond the first impression', 'The vocabulary of everyday work', 'How to ask a better question',
  'Practising with a short recording', 'Why repetition is not boring', 'A closer look at intonation',
  'Explaining an idea to a friend', 'Reading and listening together', 'The value of an honest correction',
  'What to do after a difficult week',
];

const DESCRIPTIONS = [
  'A focused episode with clear examples you can use in your own speaking this week.',
  'We take one practical question and follow it through several real situations.',
  'A short, careful discussion of the language behind an everyday interaction.',
  'This episode shows how a familiar phrase changes when the setting changes.',
  'We explain a common confusion and give you one small exercise to try today.',
  'A listener story turns into a lesson about patience and precise wording.',
  'The hosts compare first attempts with more confident versions of the same answer.',
  'We look at the evidence behind a popular study tip and decide what survives.',
];

const EXCERPTS = [
  'Today we are going to look at a phrase that native speakers use almost every day, and I will show you how to use it naturally in conversation.',
  'We begin with a short story, then we unpack the language and the ideas behind it, step by step.',
  'After the break we will hear from a listener who used these techniques while preparing for an important exam.',
  'In this episode our guest explains how a small habit changed the way she approaches difficult projects at work.',
  'The research suggests that attention, more than talent, explains most of the difference between strong and weak performers.',
  'Notice how the speaker pauses before the important word; that pause tells you which part of the sentence matters most.',
  'I tried this with a group of learners last month, and the results were more interesting than I expected.',
  'The example is deliberately simple, because a simple example shows the structure more clearly than a complicated one.',
  'When you listen again, focus on one feature only. Trying to hear everything at once usually means hearing very little.',
  'That is a good question, and it raises a distinction that textbooks often leave out.',
  'Our guest used this expression in a meeting, and the reaction of the other people tells us a great deal about its tone.',
  'Before we finish, I want to give you one sentence you can say aloud and use as a starting point.',
];

interface EpisodeLike {
  title: string;
  date: string;
  duration: number;
  description: string;
  transcriptExcerpt: string;
}
interface ShowLike {
  id: string;
  title: string;
  category: string;
  description: string;
  episodeCount: number;
  recentEpisodes: EpisodeLike[];
}

export function enhancePodcastShow<T extends ShowLike>(show: T): T {
  const seed = hash(`${show.id}|${show.title}`);
  const reported = Number(show.episodeCount || 0);
  const episodeCount = reported > 1000 ? 200 + seed % 400 : reported;
  const recentEpisodes = show.recentEpisodes.map((episode, index) => {
    const episodeSeed = hash(`${show.id}|${index}|${episode.title}`);
    const title = TITLES[episodeSeed % TITLES.length];
    return {
      ...episode,
      title: `Episode ${Math.max(1, episodeCount - index)}: ${title}`,
      description: DESCRIPTIONS[(episodeSeed >>> 4) % DESCRIPTIONS.length],
      transcriptExcerpt: EXCERPTS[(episodeSeed >>> 8) % EXCERPTS.length],
    };
  });
  return {
    ...show,
    episodeCount,
    recentEpisodes,
    description: show.description.includes('A intermediate')
      ? show.description.replace('A intermediate', 'An intermediate')
      : show.description,
  };
}

export function enhancePodcastShows<T extends ShowLike>(shows: T[]): T[] {
  return shows.map(enhancePodcastShow);
}
