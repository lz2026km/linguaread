// Content workstream C aggregator. Import these when you need both base and new mock content.
import { videoList, type VideoItem } from './mockVideos';
import { megaVideos } from './mega-videos';
import { totalLeaderboard, type LeaderboardUser } from './mockLeaderboard';
import { megaLeaderboardUsers } from './mega-leaderboard';

export { videoList } from './mockVideos';
export { megaVideos } from './mega-videos';
export { totalLeaderboard, readingLeaderboard, wrongWordsLeaderboard } from './mockLeaderboard';
export { megaLeaderboardUsers } from './mega-leaderboard';
export type { VideoItem, VideoCategory } from './mockVideos';
export type { LeaderboardUser } from './mockLeaderboard';

export const allMockVideos: VideoItem[] = [...videoList, ...(megaVideos as unknown as VideoItem[])];
export const allMockLeaderboard: LeaderboardUser[] = [...totalLeaderboard, ...(megaLeaderboardUsers as unknown as LeaderboardUser[])];
export const getMockVideosByCategory = (category: string): VideoItem[] => allMockVideos.filter((v) => v.category === category);
export const MOCK_CONTENT_VERSION = '1.0.0';
