import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Send, ThumbsUp, Trash2, User, Star } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import { getMessages, addMessage, deleteMessage, likeMessage, GuestMessage } from '../utils/storage';
import { escapeHtml } from '../services/security/sanitize';
import { useToast } from '../components/ui/useToast';

const GuestBookPage: React.FC = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [messages, setMessages] = useState<GuestMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [nickname, setNickname] = useState(() => {
    return localStorage.getItem('linguaread_guest_nickname') || '';
  });
  const [content, setContent] = useState('');
  const [showNicknameInput, setShowNicknameInput] = useState(!nickname);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  // 加载留言
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMessages(getMessages());
      setIsLoading(false);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // 保存昵称
  const cleanNickname = (value: string) => {
    const printable = Array.from(value)
      .filter((char) => char.charCodeAt(0) >= 32 && char.charCodeAt(0) !== 127)
      .join('');
    return escapeHtml(printable).trim();
  };

  const handleSaveNickname = () => {
    const cleaned = cleanNickname(nickname);
    if (cleaned.length < 2 || cleaned.length > 20) {
      toast({ description: '昵称需为 2–20 个字符', variant: 'warning' });
      return;
    }
    setNickname(cleaned);
    localStorage.setItem('linguaread_guest_nickname', cleaned);
    setShowNicknameInput(false);
  };

  // 提交留言
  const handleSubmit = () => {
    const cleaned = cleanNickname(nickname);
    if (cleaned.length < 2 || cleaned.length > 20) {
      toast({ description: '请先设置 2–20 个字符的昵称', variant: 'warning' });
      return;
    }
    if (!content.trim()) return;

    addMessage(cleaned, content.trim(), rating > 0 ? rating : undefined);

    setMessages(getMessages());
    setContent('');
    setRating(0);
  };

  // 点赞
  const handleLike = (messageId: string) => {
    likeMessage(messageId);
    setMessages(getMessages());
  };

  // 删除留言
  const handleDelete = (messageId: string) => {
    deleteMessage(messageId);
    setMessages(getMessages());
  };

  // 格式化时间
  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return t('guestbook.today', '今天');
    if (days === 1) return t('guestbook.yesterday', '昨天');
    if (days < 7) return t('guestbook.daysAgo', days + '天前');
    return date.toLocaleDateString('zh-CN');
  };

  // 渲染星星
  const renderStars = (ratingValue: number, interactive = false, size: 'sm' | 'md' = 'md') => {
    const stars: React.ReactNode[] = [];
    const starSize = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4';
    const gap = size === 'sm' ? 'gap-0.5' : 'gap-1';

    for (let i = 1; i <= 5; i++) {
      const isFilled = i <= ratingValue;
      stars.push(
        <Button
          key={i}
          type="button"
          variant="ghost"
          size="sm"
          className={`!px-0.5 ${interactive ? 'hover:scale-110' : 'pointer-events-none'}`}
          disabled={!interactive}
          onClick={() => interactive && setRating(i)}
          onMouseEnter={() => interactive && setHoverRating(i)}
          onMouseLeave={() => interactive && setHoverRating(0)}
          aria-label={t('guestbook.rateStar', '评分 ' + i + ' 星')}
        >
          <Star
            className={`${starSize} ${isFilled || (interactive && i <= hoverRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600 dark:text-gray-300'}`}
          />
        </Button>
      );
    }
    return <div className={`flex ${gap}`}>{stars}</div>;
  };

  // 计算平均评分
  const averageRating = messages.length > 0
    ? (messages.reduce((sum, m) => sum + (m.rating || 0), 0) / messages.filter(m => m.rating).length || 0).toFixed(1)
    : '0.0';

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white">
      <Header title={t('guestbook.title', '留言板')} />
      <PageContainer width="narrow" className="!max-w-2xl xl:!max-w-4xl 2xl:!max-w-5xl">
        <PageHeader
          title={t('guestbook.heading', '留言板')}
          subtitle={t('guestbook.subtitle', '分享想法，留下足迹')}
          icon={<MessageCircle />}
          count={t('guestbook.count', messages.length + ' 条留言')}
        />
        {/* 欢迎语和评分统计 */}
        <div className="bg-white dark:bg-gray-800 rounded-card p-4 mb-4 shadow-sm border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-indigo-600">
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">{t('guestbook.welcome', '欢迎留下您的宝贵意见')}</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
                {t('guestbook.welcomeHint', '您的每条留言都是对我们最大的支持')}
              </p>
            </div>
            {messages.filter(m => m.rating).length > 0 && (
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-500">{averageRating}</div>
                <div className="flex justify-center">{renderStars(Math.round(Number(averageRating)), false, 'sm')}</div>
                <div className="text-xs text-gray-500 dark:text-gray-300">{messages.filter(m => m.rating).length} {t('guestbook.raters', '人评分')}</div>
              </div>
            )}
          </div>
        </div>

        {/* 昵称设置 */}
        {showNicknameInput ? (
          <div className="bg-white dark:bg-gray-800 rounded-card p-4 mb-4 shadow-sm border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md">
            <h3 className="font-medium text-gray-800 dark:text-gray-100 mb-3">{t('guestbook.setNickname', '请先设置您的昵称')}</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder={t('guestbook.nicknamePlaceholder', '输入昵称')}
                aria-label={t('guestbook.nickname', '昵称')}
                className="flex-1 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 focus:outline-none focus:border-indigo-500"
                maxLength={20}
              />
              <Button variant="ghost" onClick={handleSaveNickname} disabled={!nickname.trim()}>
                {t('common.confirm', '确定')}
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-card p-3 mb-4 shadow-sm border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-indigo-600" />
                </div>
                <span className="font-medium text-gray-800">{nickname}</span>
              </div>
              <Button onClick={() => setShowNicknameInput(true)} variant="ghost" size="sm">
                {t('common.edit', '修改')}
              </Button>
            </div>
          </div>
        )}

        {/* 留言输入 */}
        <div className="bg-white dark:bg-gray-800 rounded-card p-4 mb-6 shadow-sm border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md">
          {/* 评分选择 */}
          <div className="mb-3">
            <span className="text-sm text-gray-600 dark:text-gray-300 mr-2">{t('guestbook.rateApp', '为应用评分:')}</span>
            {renderStars(hoverRating || rating, true)}
          </div>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t('guestbook.messagePlaceholder', '写下您的留言...')}
            aria-label={t('guestbook.message', '留言内容')}
            className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 focus:outline-none focus:border-indigo-500 resize-none"
            rows={3}
            maxLength={500}
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-gray-500 dark:text-gray-300">{content.length}/500</span>
            <Button aria-label="发送留言" variant="ghost" onClick={handleSubmit} disabled={!content.trim() || !nickname.trim()} size="sm" icon={<Send className="w-4 h-4" />}>
              {t('common.submit', '提交')}
            </Button>
          </div>
        </div>

        {/* 留言列表 */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-800 dark:text-gray-100">{t('guestbook.allMessages', '全部留言')} ({messages.length})</h3>

          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-28 w-full rounded-card" />)
          ) : messages.length > 0 ? (
            messages.map((message) => (
              <div
                key={message.id}
                className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-sm border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-violet-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {message.nickname.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="font-medium text-gray-800">{message.nickname}</span>
                      <span className="text-xs text-gray-500 dark:text-gray-300 ml-2">{formatTime(message.createdAt)}</span>
                    </div>
                  </div>
                  {message.rating && message.rating > 0 && (
                    <div className="flex">
                      {renderStars(message.rating, false, 'sm')}
                    </div>
                  )}
                </div>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">{message.content}</p>

                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
                  <Button
                    onClick={() => handleLike(message.id)}
                    variant="ghost"
                    size="sm"
                    className="!text-gray-500 hover:!text-pink-500 dark:!text-gray-300"
                    icon={<ThumbsUp className="w-4 h-4" />}
                    aria-label={t('guestbook.like', '点赞')}
                  >
                    {message.likes}
                  </Button>

                  {/* 只有自己的留言可以删除 */}
                  {message.nickname === nickname && (
                    <Button
                      onClick={() => handleDelete(message.id)}
                      variant="ghost"
                      size="sm"
                      className="!text-gray-500 hover:!text-red-500 dark:!text-gray-300"
                      icon={<Trash2 className="w-4 h-4" />}
                      aria-label={t('guestbook.delete', '删除')}
                    >
                      {t('common.delete', '删除')}
                    </Button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <EmptyState
              icon={<MessageCircle />}
              title={t('guestbook.empty', '暂无留言，快来抢沙发吧~')}
              description={t('guestbook.emptyHint', '留下你的第一条留言')}
            />
          )}
        </div>
      </PageContainer>

    </div>
  );
};

export default GuestBookPage;
