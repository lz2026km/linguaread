export type LeagueTier = 'bronze' | 'silver' | 'gold' | 'diamond' | 'league';

export const leaguePoints = (tier: LeagueTier): number => {
  const points: Record<LeagueTier, number> = {
    bronze: 0,
    silver: 500,
    gold: 1500,
    diamond: 3500,
    league: 6000,
  };
  return points[tier];
};

export const getLeagueTier = (xp: number): LeagueTier => {
  if (xp >= 6000) return 'league';
  if (xp >= 3500) return 'diamond';
  if (xp >= 1500) return 'gold';
  if (xp >= 500) return 'silver';
  return 'bronze';
};

export const getNextTier = (tier: LeagueTier): LeagueTier | null => {
  const order: LeagueTier[] = ['bronze', 'silver', 'gold', 'diamond', 'league'];
  const idx = order.indexOf(tier);
  return idx < order.length - 1 ? order[idx + 1] : null;
};
