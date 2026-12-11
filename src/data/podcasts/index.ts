// Content workstream C aggregator. Page owners: import { allPodcastShows } from '../data/podcasts'.
import { podcastShows } from './podcast-shows';
import { megaPodcastShows, type MegaPodcastShow } from './mega-shows';
import { megaPodcastShows2 } from './mega-shows-2';
import { withPodcastEpisodes } from './mega-episodes';
import { megaPodcastShows3 } from './mega-shows-3';

export { podcastShows } from './podcast-shows';
export { megaPodcastShows } from './mega-shows';
export { megaPodcastShows2 } from './mega-shows-2';
export { megaPodcastShows3 } from './mega-shows-3';
export { type MegaPodcastShow, type MegaPodcastEpisode } from './mega-shows';
export { withPodcastEpisodes, buildPodcastEpisodes, PODCAST_EPISODES_VERSION } from './mega-episodes';

// Workstream A: the aggregate always carries eight episodes per show, so the
// podcast player has real episode metadata for all 100 shows.
// Workstream C: the 200 new shows carry one fully authored episode each, so they
// are appended after the legacy top-up rather than padded with generic episodes.
export const allPodcastShows: MegaPodcastShow[] = [
  ...withPodcastEpisodes([...podcastShows, ...megaPodcastShows, ...megaPodcastShows2]),
  ...megaPodcastShows3,
];
export const allPodcastEpisodes = allPodcastShows.flatMap((show) => show.recentEpisodes);
export const getAllPodcastShows = (): MegaPodcastShow[] => allPodcastShows;
export const getPodcastShowById = (id: string): MegaPodcastShow | undefined => allPodcastShows.find((s) => s.id === id);
export const getPodcastShowsByDifficulty = (difficulty: string): MegaPodcastShow[] => allPodcastShows.filter((s) => s.difficulty === difficulty);
export const getPodcastEpisodesByShowId = (showId: string) => allPodcastShows.find((s) => s.id === showId)?.recentEpisodes || [];
export const PODCASTS_AGGREGATE_VERSION = '1.1.0';
