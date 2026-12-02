import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Download, Book, Trash2, Clock, User, FileText, HardDrive, Plus } from 'lucide-react';
import Header from '../components/Header';
import { getAvailableBooks, getDownloadBooks, addDownloadBook, deleteDownloadBook, BookDownload } from '../utils/storage';
import { cacheArticle, removeCachedArticle, getCachedArticleCount } from '../services/cache/articleCache';
import { useToast } from '../components/ui/useToast';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';

const BooksPage: React.FC = () => {
  const { toast } = useToast();
  const [availableBooks, setAvailableBooks] = useState<BookDownload[]>([]);
  const [downloadedBooks, setDownloadedBooks] = useState<BookDownload[]>([]);
  const [showDownloaded, setShowDownloaded] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [cachedCount, setCachedCount] = useState(0);
  const [newBook, setNewBook] = useState({ title: '', author: '', description: '', fileSize: '' });

  const refresh = useCallback(() => {
    setAvailableBooks(getAvailableBooks());
    setDownloadedBooks(getDownloadBooks());
    void getCachedArticleCount()
      .then(setCachedCount)
      .catch(() => {
        setCachedCount(0);
        toast({ description: '无法读取离线缓存统计', variant: 'warning' });
      });
  }, [toast]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // 添加自定义书籍（内联表单，替代 prompt）
  const handleAddCustomBook = () => {
    const title = newBook.title.trim();
    if (!title) return;
    const size = newBook.fileSize.trim();
    // Reject invented / malformed sizes so the UI never shows fake metadata.
    if (size && !/^\d+(?:\.\d+)?\s*(B|KB|MB|GB)?$/i.test(size)) {
      toast({ description: '文件大小格式无效，例如 2.5 MB', variant: 'warning' });
      return;
    }
    addDownloadBook({
      title,
      author: newBook.author.trim() || '未知作者',
      description: newBook.description.trim(),
      url: '',
      fileSize: newBook.fileSize.trim() || '未知',
      category: '自定义',
    });
    setNewBook({ title: '', author: '', description: '', fileSize: '' });
    setShowAddForm(false);
    refresh();
  };

  // 下载书籍：写入 IndexedDB 供离线阅读器使用
  const handleDownload = async (book: BookDownload) => {
    try {
      await cacheArticle({
        id: book.id,
        title: book.title,
        titleZh: book.title,
        content: book.description || book.title,
        level: book.category || 'book',
        cachedAt: Date.now(),
      });
    } catch (error) {
      console.error('[Books] Could not cache book for offline use:', error);
      // IndexedDB unavailable: keep the local download record and tell the user.
      toast({ description: '离线缓存不可用，已保留本地下载记录', variant: 'warning' });
    }
    addDownloadBook({
      title: book.title,
      author: book.author,
      description: book.description,
      url: book.url,
      fileSize: book.fileSize,
      category: book.category,
    });
    refresh();
  };

  // 删除下载的书籍
  const handleDelete = (bookId: string) => {
    deleteDownloadBook(bookId);
    void removeCachedArticle(bookId).catch(() => {
      toast({ description: '本地下载记录已删除，但离线缓存清理失败', variant: 'warning' });
    });
    refresh();
  };

  // 检查是否已下载
  const isDownloaded = (title: string) => {
    return downloadedBooks.some(b => b.title === title);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-950 dark:to-gray-900">
      <Header title="英文书籍下载" />

      <PageContainer width="wide">
        <PageHeader
          title="英文书籍下载"
          subtitle="精选原版读物，下载后可离线阅读"
          icon={<Book className="w-5 h-5" />}
          count={availableBooks.length}
        />
        {/* 说明 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 mb-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 text-indigo-600">
            <Book className="w-5 h-5" />
            <span className="font-medium">英文原版书籍</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            精选经典英文原版书籍，下载后可在离线阅读器中阅读 · 已缓存 {cachedCount} 篇
          </p>
        </div>

        {/* 标签切换 */}
        <div className="flex gap-2 mb-4">
          <Button
            variant={!showDownloaded ? 'primary' : 'ghost'}
            onClick={() => setShowDownloaded(false)}
            className="flex-1"
          >
            <FileText className="w-4 h-4 inline mr-1" />
            可下载
          </Button>
          <Button
            variant={showDownloaded ? 'primary' : 'ghost'}
            onClick={() => setShowDownloaded(true)}
            className="flex-1"
          >
            <HardDrive className="w-4 h-4 inline mr-1" />
            已下载 ({downloadedBooks.length})
          </Button>
        </div>

        {/* 可下载书籍列表 */}
        {!showDownloaded && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
            {availableBooks.map((book) => (
              <div
                key={book.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100">{book.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5">
                      <User className="w-3 h-3 inline mr-1" />
                      {book.author}
                    </p>
                  </div>
                  {book.category && (
                    <span className="text-xs px-2 py-1 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 rounded-full">
                      {book.category}
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{book.description}</p>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-xs text-gray-600 dark:text-gray-300">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {book.fileSize}
                  </span>
                  {isDownloaded(book.title) ? (
                    <span className="text-sm text-green-600 dark:text-green-400 flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      已下载
                    </span>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleDownload(book)}
                    >
                      <Download className="w-4 h-4" />
                      下载
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 已下载书籍列表 */}
        {showDownloaded && (
          <div className="space-y-3">
            {/* 添加自定义书籍（内联表单） */}
            <Button
              variant="outline"
              fullWidth
              onClick={() => setShowAddForm(v => !v)}
              className="border-dashed border-2 py-3"
            >
              <Plus className="w-5 h-5" />
              {showAddForm ? '收起表单' : '添加自定义书籍'}
            </Button>

            {showAddForm && (
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-2">
                <input
                  value={newBook.title}
                  onChange={e => setNewBook(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="书籍标题 *"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-surface text-text-primary text-sm"
                />
                <input
                  value={newBook.author}
                  onChange={e => setNewBook(prev => ({ ...prev, author: e.target.value }))}
                  placeholder="作者"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-surface text-text-primary text-sm"
                />
                <input
                  value={newBook.description}
                  onChange={e => setNewBook(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="简介（将作为离线阅读内容）"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-surface text-text-primary text-sm"
                />
                <input
                  value={newBook.fileSize}
                  onChange={e => setNewBook(prev => ({ ...prev, fileSize: e.target.value }))}
                  placeholder="文件大小，如 1.5 MB"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-surface text-text-primary text-sm"
                />
                <Button
                  variant="primary"
                  fullWidth
                  onClick={handleAddCustomBook}
                  disabled={!newBook.title.trim()}
                >
                  添加到书架并缓存
                </Button>
              </div>
            )}

            {downloadedBooks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
                {downloadedBooks.map((book) => (
                  <div
                    key={book.id}
                    className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 dark:text-gray-100">{book.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5">
                          <User className="w-3 h-3 inline mr-1" />
                          {book.author}
                        </p>
                      </div>
                      {book.category && (
                        <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-300 rounded-full">
                          {book.category}
                        </span>
                      )}
                    </div>

                    {book.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{book.description}</p>
                    )}

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                      <span className="text-xs text-gray-600 dark:text-gray-300">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {book.fileSize}
                      </span>
                      <Link
                        to={`/offline-reader?id=${encodeURIComponent(book.id)}`}
                        className="flex items-center gap-1 px-3 py-1.5 text-indigo-600 text-sm rounded-lg hover:bg-indigo-50 transition-colors"
                      >
                        <Book className="w-4 h-4" />
                        离线阅读
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(book.id)}
                        className="!text-red-600 dark:!text-red-400 hover:!bg-red-50 dark:hover:!bg-red-900/30"
                      >
                        <Trash2 className="w-4 h-4" />
                        删除
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<HardDrive />}
                title="暂无已下载的书籍"
                description="下载上方的书籍后，即可在此离线阅读"
                size="sm"
              />
            )}
          </div>
        )}
      </PageContainer>

    </div>
  );
};

export default BooksPage;
