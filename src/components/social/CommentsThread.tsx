import Button from '../ui/Button';
import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Avatar from '../ui/Avatar';
import { safeGet, safeSet } from '../../utils/storage';

interface Comment {
  id: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  createdAt: string;
  likes: number;
  liked: boolean;
  replies: Comment[];
}

interface CommentsThreadProps {
  articleId: string;
  initialComments?: Comment[];
  maxDepth?: number;
  pageSize?: number;
}

const STORAGE_KEY_PREFIX = 'linguaread-comments';

const CommentsThread: React.FC<CommentsThreadProps> = ({
  articleId,
  initialComments = [],
  maxDepth = 3,
  pageSize = 10,
}) => {
  const { t } = useTranslation();
  const [comments, setComments] = useState<Comment[]>(() => {
    const saved = safeGet<Comment[]>(`${STORAGE_KEY_PREFIX}-${articleId}`, []);
    return saved.length > 0 ? saved : initialComments;
  });
  const [sortBy, setSortBy] = useState<'newest' | 'liked'>('newest');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [newComment, setNewComment] = useState('');
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const saveComments = useCallback(
    (updated: Comment[]) => {
      setComments(updated);
      safeSet(`${STORAGE_KEY_PREFIX}-${articleId}`, updated);
    },
    [articleId]
  );

  const addReplyToTree = useCallback(
    (comments: Comment[], parentId: string, newReply: Comment): Comment[] => {
      return comments.map((c) => {
        if (c.id === parentId) {
          return { ...c, replies: [...c.replies, newReply] };
        }
        if (c.replies.length > 0) {
          return { ...c, replies: addReplyToTree(c.replies, parentId, newReply) };
        }
        return c;
      });
    },
    []
  );

  const toggleLikeInTree = useCallback(
    (comments: Comment[], commentId: string): Comment[] => {
      return comments.map((c) => {
        if (c.id === commentId) {
          return {
            ...c,
            liked: !c.liked,
            likes: c.liked ? c.likes - 1 : c.likes + 1,
          };
        }
        if (c.replies.length > 0) {
          return { ...c, replies: toggleLikeInTree(c.replies, commentId) };
        }
        return c;
      });
    },
    []
  );

  const handleAddComment = useCallback(() => {
    if (!newComment.trim()) return;
    const comment: Comment = {
      id: `comment-${Date.now()}`,
      authorName: 'You',
      content: newComment.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
      liked: false,
      replies: [],
    };
    saveComments([comment, ...comments]);
    setNewComment('');
  }, [newComment, comments, saveComments]);

  const handleReply = useCallback(
    (parentId: string) => {
      if (!replyContent.trim()) return;
      const reply: Comment = {
        id: `reply-${Date.now()}`,
        authorName: 'You',
        content: replyContent.trim(),
        createdAt: new Date().toISOString(),
        likes: 0,
        liked: false,
        replies: [],
      };
      saveComments(addReplyToTree(comments, parentId, reply));
      setReplyContent('');
      setReplyingTo(null);
    },
    [replyContent, comments, addReplyToTree, saveComments]
  );

  const handleToggleLike = useCallback(
    (commentId: string) => {
      saveComments(toggleLikeInTree(comments, commentId));
    },
    [comments, toggleLikeInTree, saveComments]
  );

  const sortedComments = useMemo(() => {
    const sorted = [...comments];
    if (sortBy === 'newest') {
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      sorted.sort((a, b) => b.likes - a.likes);
    }
    return sorted;
  }, [comments, sortBy]);

  const visibleComments = sortedComments.slice(0, visibleCount);

  const formatTime = (dateStr: string): string => {
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const renderComment = (comment: Comment, depth: number = 0) => {
    const canReply = depth < maxDepth;

    return (
      <motion.div
        key={comment.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${depth > 0 ? 'ml-8 sm:ml-12' : ''}`}
      >
        <div className="py-3">
          <div className="flex items-start gap-3">
            <Avatar name={comment.authorName} src={comment.authorAvatar} size="sm" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  {comment.authorName}
                </span>
                <span className="text-xs text-gray-600 dark:text-gray-300">{formatTime(comment.createdAt)}</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {comment.content}
              </p>
              <div className="flex items-center gap-3 mt-1.5">
                <Button variant="ghost" size="sm"
                  onClick={() => handleToggleLike(comment.id)}
                  className={`flex items-center gap-1 text-xs transition-colors ${
                    comment.liked ? 'text-red-500' : 'text-gray-600 dark:text-gray-300 hover:text-red-400'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${comment.liked ? 'fill-current' : ''}`} />
                  {comment.likes > 0 && <span>{comment.likes}</span>}
                </Button>
                {canReply && (
                  <Button variant="soft" size="sm"
                    onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                    className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-300 hover:text-indigo-500 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    {t('social.reply')}
                  </Button>
                )}
              </div>

              <AnimatePresence>
                {replyingTo === comment.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-2 overflow-hidden"
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleReply(comment.id)}
                        placeholder={`${t('social.reply')}...`}
                        className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500"
                        autoFocus
                      />
                      <Button variant="ghost" size="sm"
                        onClick={() => handleReply(comment.id)}
                        className="px-3 py-1.5 bg-indigo-500 text-white dark:text-white text-sm rounded-lg hover:bg-indigo-600 transition-colors"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        {comment.replies.length > 0 && (
          <div className="border-l-2 border-gray-100 dark:border-gray-700">
            {comment.replies.map((reply) => renderComment(reply, depth + 1))}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          {t('social.comment')} ({comments.length})
        </h3>
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-0.5">
          <Button variant="ghost" size="sm"
            onClick={() => setSortBy('newest')}
            className={`px-2 py-1 text-xs font-medium rounded-md transition-colors ${
              sortBy === 'newest'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-500 dark:text-gray-300'
            }`}
          >
            {t('filters.sortNewest')}
          </Button>
          <Button variant="ghost" size="sm"
            onClick={() => setSortBy('liked')}
            className={`px-2 py-1 text-xs font-medium rounded-md transition-colors ${
              sortBy === 'liked'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-500 dark:text-gray-300'
            }`}
          >
            Most Liked
          </Button>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
          placeholder={`${t('social.comment')}...`}
          className="flex-1 px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500"
        />
        <Button aria-label="发送评论" variant="ghost" size="sm"
          onClick={handleAddComment}
          disabled={!newComment.trim()}
          className="px-4 py-2 bg-indigo-500 text-white dark:text-white text-sm font-medium rounded-xl hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {visibleComments.map((comment) => renderComment(comment))}
      </div>

      {visibleCount < sortedComments.length && (
        <Button variant="soft" size="sm"
          onClick={() => setVisibleCount((prev) => prev + pageSize)}
          className="w-full py-2 text-sm text-indigo-500 hover:text-indigo-600 font-medium transition-colors"
        >
          Load more comments ({sortedComments.length - visibleCount} remaining)
        </Button>
      )}
    </div>
  );
};

export default CommentsThread;
