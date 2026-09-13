const STORAGE_KEY = 'linguaread_reactions';
const CURRENT_USER = 'You';

export interface Reaction {
  emoji: string;
  count: number;
  users: string[];
}

export interface ParagraphReactions {
  articleId: string;
  paragraphIndex: number;
  reactions: Reaction[];
}

function generateKey(articleId: string, paragraphIndex: number): string {
  return `${articleId}:${paragraphIndex}`;
}

function getAllReactions(): Record<string, ParagraphReactions> {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveAllReactions(data: Record<string, ParagraphReactions>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving reactions:', error);
  }
}

export function getParagraphReactions(
  articleId: string,
  paragraphIndex: number
): Reaction[] {
  const all = getAllReactions();
  const key = generateKey(articleId, paragraphIndex);
  return all[key]?.reactions || [];
}

export function addReaction(
  articleId: string,
  paragraphIndex: number,
  emoji: string,
  userId: string = CURRENT_USER
): Reaction[] {
  const all = getAllReactions();
  const key = generateKey(articleId, paragraphIndex);

  if (!all[key]) {
    all[key] = { articleId, paragraphIndex, reactions: [] };
  }

  const reaction = all[key].reactions.find((r) => r.emoji === emoji);
  if (reaction) {
    if (!reaction.users.includes(userId)) {
      reaction.users.push(userId);
      reaction.count += 1;
    }
  } else {
    all[key].reactions.push({ emoji, count: 1, users: [userId] });
  }

  saveAllReactions(all);
  return all[key].reactions;
}

export function removeReaction(
  articleId: string,
  paragraphIndex: number,
  emoji: string,
  userId: string = CURRENT_USER
): Reaction[] {
  const all = getAllReactions();
  const key = generateKey(articleId, paragraphIndex);

  if (all[key]) {
    const reaction = all[key].reactions.find((r) => r.emoji === emoji);
    if (reaction) {
      reaction.users = reaction.users.filter((u) => u !== userId);
      reaction.count = Math.max(0, reaction.count - 1);
      if (reaction.count === 0) {
        all[key].reactions = all[key].reactions.filter((r) => r.emoji !== emoji);
      }
    }
    saveAllReactions(all);
  }

  return all[key]?.reactions || [];
}

export function hasReacted(
  articleId: string,
  paragraphIndex: number,
  emoji: string,
  userId: string = CURRENT_USER
): boolean {
  const reactions = getParagraphReactions(articleId, paragraphIndex);
  const reaction = reactions.find((r) => r.emoji === emoji);
  return reaction?.users.includes(userId) ?? false;
}

export function getUserReactions(
  articleId: string,
  paragraphIndex: number,
  userId: string = CURRENT_USER
): string[] {
  const reactions = getParagraphReactions(articleId, paragraphIndex);
  return reactions.filter((r) => r.users.includes(userId)).map((r) => r.emoji);
}

export function getReactionCount(
  articleId: string,
  paragraphIndex: number,
  emoji: string
): number {
  const reactions = getParagraphReactions(articleId, paragraphIndex);
  return reactions.find((r) => r.emoji === emoji)?.count || 0;
}

export const AVAILABLE_REACTIONS = ['👍', '❤️', '😂', '🤔', '👏', '🔥'];

export function clearArticleReactions(articleId: string): void {
  const all = getAllReactions();
  const keys = Object.keys(all).filter((k) => k.startsWith(articleId));
  for (const key of keys) {
    delete all[key];
  }
  saveAllReactions(all);
}
