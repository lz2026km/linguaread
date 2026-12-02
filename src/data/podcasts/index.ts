// Content workstream C aggregator. Page owners: import { allPodcastShows } from '../data/podcasts'.
import { podcastShows, type PodcastShow } from './podcast-shows';
import { megaPodcastShows } from './mega-shows';
import { megaPodcastShows2 } from './mega-shows-2';

export { podcastShows } from './podcast-shows';
export { megaPodcastShows } from './mega-shows';
export { type MegaPodcastShow, type MegaPodcastEpisode } from './mega-shows';

export const allPodcastShows: PodcastShow[] = [...podcastShows, ...megaPodcastShows, ...megaPodcastShows2];
export const getAllPodcastShows = (): PodcastShow[] => allPodcastShows;
export const getPodcastShowById = (id: string): PodcastShow | undefined => allPodcastShows.find((s) => s.id === id);
export const getPodcastShowsByDifficulty = (difficulty: string): PodcastShow[] => allPodcastShows.filter((s) => s.difficulty === difficulty);
export const PODCASTS_AGGREGATE_VERSION = '1.0.0';
