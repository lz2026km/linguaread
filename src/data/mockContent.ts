// Content workstream C aggregator. Import these when you need both base and new mock content.
import { videoList, type VideoItem } from './mockVideos';
import { totalLeaderboard, type LeaderboardUser } from './mockLeaderboard';
import { megaLeaderboardUsers } from './mega-leaderboard';

export { videoList } from './mockVideos';
export { megaVideos } from './mega-videos';
export { totalLeaderboard, readingLeaderboard, wrongWordsLeaderboard } from './mockLeaderboard';
export { megaLeaderboardUsers } from './mega-leaderboard';
export type { VideoItem, VideoCategory } from './mockVideos';
export type { LeaderboardUser } from './mockLeaderboard';

export const allMockVideos: VideoItem[] = (() => {
  const byId = new Map<string, VideoItem>();
  videoList.forEach((video) => {
    if (!byId.has(video.id)) byId.set(video.id, video);
  });
  return [...byId.values()];
})();
// `totalLeaderboard` already had the mega users appended in mockLeaderboard.ts.
// Deduplicate by nickname so the same demo participant is not shown twice.
export const allMockLeaderboard: LeaderboardUser[] = (() => {
  const byNickname = new Map<string, LeaderboardUser>();
  for (const user of [...totalLeaderboard, ...(megaLeaderboardUsers as unknown as LeaderboardUser[])]) {
    if (!byNickname.has(user.nickname)) byNickname.set(user.nickname, user);
  }
  return [...byNickname.values()];
})();
export const getMockVideosByCategory = (category: string): VideoItem[] => allMockVideos.filter((v) => v.category === category);
export const MOCK_CONTENT_VERSION = '1.0.0';
