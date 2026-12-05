import { getStoredArray, isObject } from '../../utils/storageGuard';

export interface Comment {
  id: string;
  articleId: string;
  parentId: string | null;
  content: string;
  author: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
  likes: number;
  likedBy: string[];
  replies?: Comment[];
}

const STORAGE_KEY = 'linguaread_comments';
const CURRENT_USER = 'You';

function generateId(): string {
  return `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function getAllComments(): Comment[] {
  const stored = getStoredArray<unknown>(STORAGE_KEY, []);
  return stored
    .filter(isObject)
    .filter((item) => typeof item.id === 'string' && typeof item.articleId === 'string')
    .map((item) => ({
      id: item.id as string,
      articleId: item.articleId as string,
      parentId: typeof item.parentId === 'string' ? item.parentId : null,
      content: typeof item.content === 'string' ? item.content : '',
      author: typeof item.author === 'string' ? item.author : CURRENT_USER,
      avatar: typeof item.avatar === 'string' ? item.avatar : CURRENT_USER[0],
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date(0).toISOString(),
      updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date(0).toISOString(),
      likes: typeof item.likes === 'number' && Number.isFinite(item.likes) ? item.likes : 0,
      likedBy: Array.isArray(item.likedBy)
        ? item.likedBy.filter((user): user is string => typeof user === 'string')
        : [],
    }));
}

function saveAllComments(comments: Comment[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
  } catch (error) {
    console.error('Error saving comments:', error);
  }
}

export function getCommentsByArticle(
  articleId: string,
  sortBy: 'date' | 'likes' = 'date'
): Comment[] {
  const allComments = getAllComments();
  const articleComments = allComments.filter(
    (c) => c.articleId === articleId && c.parentId === null
  );

  if (sortBy === 'likes') {
    articleComments.sort((a, b) => b.likes - a.likes);
  } else {
    articleComments.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  return articleComments.map((comment) => ({
    ...comment,
    replies: allComments
      .filter((c) => c.parentId === comment.id)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()),
  }));
}

export function getCommentCount(articleId: string): number {
  return getAllComments().filter((c) => c.articleId === articleId).length;
}

export function addComment(
  articleId: string,
  content: string,
  parentId: string | null = null
): Comment {
  const comments = getAllComments();
  const newComment: Comment = {
    id: generateId(),
    articleId,
    parentId,
    content: content.trim(),
    author: CURRENT_USER,
    avatar: CURRENT_USER[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    likes: 0,
    likedBy: [],
  };
  comments.push(newComment);
  saveAllComments(comments);
  return newComment;
}

export function updateComment(commentId: string, content: string): boolean {
  const comments = getAllComments();
  const index = comments.findIndex((c) => c.id === commentId);
  if (index >= 0) {
    comments[index].content = content.trim();
    comments[index].updatedAt = new Date().toISOString();
    saveAllComments(comments);
    return true;
  }
  return false;
}

export function deleteComment(commentId: string): boolean {
  const comments = getAllComments();
  const filtered = comments.filter(
    (c) => c.id !== commentId && c.parentId !== commentId
  );
  saveAllComments(filtered);
  return true;
}

export function likeComment(commentId: string, userId: string = CURRENT_USER): boolean {
  const comments = getAllComments();
  const comment = comments.find((c) => c.id === commentId);
  if (comment) {
    if (comment.likedBy.includes(userId)) {
      comment.likedBy = comment.likedBy.filter((u) => u !== userId);
      comment.likes = Math.max(0, comment.likes - 1);
    } else {
      comment.likedBy.push(userId);
      comment.likes += 1;
    }
    saveAllComments(comments);
    return true;
  }
  return false;
}

export function isCommentLiked(commentId: string, userId: string = CURRENT_USER): boolean {
  const comments = getAllComments();
  const comment = comments.find((c) => c.id === commentId);
  return comment?.likedBy.includes(userId) ?? false;
}

export function getCommentsPaginated(
  articleId: string,
  page: number = 1,
  pageSize: number = 10,
  sortBy: 'date' | 'likes' = 'date'
): { comments: Comment[]; total: number; hasMore: boolean } {
  const allComments = getAllComments();
  const articleComments = allComments.filter(
    (c) => c.articleId === articleId && c.parentId === null
  );

  if (sortBy === 'likes') {
    articleComments.sort((a, b) => b.likes - a.likes);
  } else {
    articleComments.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  const total = articleComments.length;
  const start = (page - 1) * pageSize;
  const paginated = articleComments.slice(start, start + pageSize);

  return {
    comments: paginated.map((comment) => ({
      ...comment,
      replies: allComments
        .filter((c) => c.parentId === comment.id)
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()),
    })),
    total,
    hasMore: start + pageSize < total,
  };
}

export function clearArticleComments(articleId: string): void {
  const comments = getAllComments();
  const filtered = comments.filter((c) => c.articleId !== articleId);
  saveAllComments(filtered);
}
