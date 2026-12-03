import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ChevronLeft, ChevronRight, Volume2, Bookmark, BookmarkCheck, Settings, X, Type, AlignLeft } from 'lucide-react';
import { getCourseById, getUnitById } from '../data/courses';
import {
  saveCourseProgress,
  getCourseProgress,
  addCourseBookmark,
  removeCourseBookmark,
  getCourseBookmarksByUnit,
  saveCourseStudyRecord,
} from '../utils/storage';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useApp } from '../context/useApp';
import EmptyState from '../components/ui/EmptyState';
import PageContainer from '../components/ui/PageContainer';
import Button from '../components/ui/Button';

// 可选的英文字体
const fontFamilies = [
  { id: 'serif', name: '衬线体', class: 'font-serif' },
  { id: 'sans', name: '无衬线', class: 'font-sans' },
  { id: 'mono', name: '等宽体', class: 'font-mono' },
];

const CourseReaderPage: React.FC = () => {
  const { courseId, unitId } = useParams<{ courseId: string; unitId: string }>();
  const navigate = useNavigate();
  const contentRef = useRef<HTMLDivElement>(null);
  const { speak } = useSpeechSynthesis();
  const { darkMode } = useApp();
  const { t } = useTranslation();

  const [showSettings, setShowSettings] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [readProgress, setReadProgress] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkId, setBookmarkId] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem('linguaread_font_size');
    return saved ? parseInt(saved) : 18;
  });
  const [fontFamily, setFontFamily] = useState(() => {
    const saved = localStorage.getItem('linguaread_font_family');
    return saved || 'serif';
  });
  const course = courseId ? getCourseById(courseId) : undefined;
  const unit = courseId && unitId ? getUnitById(courseId, unitId) : undefined;

  // 查找当前单元索引
  const currentUnitIndex = unit ? course?.units.findIndex(u => u.id === unit.id) ?? -1 : -1;
  const prevUnit = currentUnitIndex > 0 ? course?.units[currentUnitIndex - 1] : null;
  const nextUnit = course && currentUnitIndex < course.units.length - 1 ? course.units[currentUnitIndex + 1] : null;

  // 加载进度和书签
  useEffect(() => {
    if (courseId && unitId) {
      // 加载阅读进度
      const progress = getCourseProgress(courseId, unitId);
      if (progress && contentRef.current) {
        const scrollHeight = contentRef.current.scrollHeight - contentRef.current.clientHeight;
        contentRef.current.scrollTop = (progress.progress / 100) * scrollHeight;
      }

      // 加载书签状态
      const bookmarks = getCourseBookmarksByUnit(courseId, unitId);
      if (bookmarks.length > 0) {
        setIsBookmarked(true);
        setBookmarkId(bookmarks[0].id);
      } else {
        setIsBookmarked(false);
        setBookmarkId(null);
      }

      // 更新学习记录
      saveCourseStudyRecord({
        courseId,
        lastUnitId: unitId,
        lastReadAt: new Date().toISOString(),
      });
    }
  }, [courseId, unitId]);

  // 滚动时更新进度
  const handleScroll = useCallback(() => {
    if (!contentRef.current || !courseId || !unitId) return;

    const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
    const progress = Math.round((scrollTop / (scrollHeight - clientHeight)) * 100);

    setReadProgress(progress);

    // 保存进度
    saveCourseProgress({
      courseId,
      unitId,
      progress,
      lastReadAt: new Date().toISOString(),
      completed: progress >= 90,
    });
  }, [courseId, unitId]);

  // 朗读单词
  const handleSpeakWord = (word: string) => {
    speak(word);
  };

  // 切换书签
  const toggleBookmark = () => {
    if (!courseId || !unitId || !unit) return;

    if (isBookmarked && bookmarkId) {
      removeCourseBookmark(bookmarkId);
      setIsBookmarked(false);
      setBookmarkId(null);
    } else {
      const newBookmark = {
        id: Date.now().toString(),
        courseId,
        unitId,
        unitTitle: unit.title,
        unitTitleZh: unit.titleZh,
        position: readProgress,
        createdAt: new Date().toISOString(),
      };
      addCourseBookmark(newBookmark);
      setIsBookmarked(true);
      setBookmarkId(newBookmark.id);
    }
  };

  // 导航到上一单元/下一单元
  const navigateToUnit = (direction: 'prev' | 'next') => {
    const targetUnit = direction === 'prev' ? prevUnit : nextUnit;
    if (targetUnit && courseId) {
      navigate(`/courses/${courseId}/units/${targetUnit.id}`);
    }
  };

  // 字体设置
  const increaseFontSize = () => {
    if (fontSize < 28) {
      const newSize = fontSize + 2;
      setFontSize(newSize);
      localStorage.setItem('linguaread_font_size', newSize.toString());
    }
  };

  const decreaseFontSize = () => {
    if (fontSize > 14) {
      const newSize = fontSize - 2;
      setFontSize(newSize);
      localStorage.setItem('linguaread_font_size', newSize.toString());
    }
  };

  const cycleFont = () => {
    const currentIndex = fontFamilies.findIndex(f => f.id === fontFamily);
    const nextIndex = (currentIndex + 1) % fontFamilies.length;
    setFontFamily(fontFamilies[nextIndex].id);
  };

  const currentFontClass = fontFamilies.find(f => f.id === fontFamily)?.class || 'font-serif';
  const currentFontName = fontFamilies.find(f => f.id === fontFamily)?.name || '衬线体';

  if (!course || !unit) {
    return (
      <div className={`min-h-screen dark:bg-gray-900 dark:text-gray-100 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <PageContainer width="narrow">
          <Button onClick={() => navigate('/courses')} variant="outline" size="sm" icon={<ArrowLeft className="w-4 h-4" />}>
            {t('common.back', '返回')}
          </Button>
          <EmptyState title={t('reader.notFound', '内容不存在')} description={t('reader.notFoundHint', '请返回课程目录选择其他单元')} />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col dark:bg-gray-900 dark:text-gray-100 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* 顶部导航 */}
      <div className={`fixed top-0 left-0 right-0 z-40 border-b ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="pt-10 px-4 pb-3 flex items-center justify-between">
          <Button onClick={() => navigate(`/courses/${courseId}`)} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.backToCourse', '返回课程目录')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1 text-center mx-4">
            <span className={`block text-sm font-medium truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>{unit.titleZh}</span>
            <span className={`block text-xs truncate ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>{unit.title}</span>
          </div>
          <Button onClick={() => setShowSettings(true)} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.settings', '阅读设置')}>
            <Settings className="w-5 h-5" />
          </Button>
        </div>

        {/* 进度条 */}
        <div className="px-4 pb-3">
          <div className={`flex items-center justify-between text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'} mb-1`}>
            <span>{t('reader.progress', '阅读进度')}</span>
            <span>{readProgress}%</span>
          </div>
          <div className={`h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div
              className={`h-full bg-gradient-to-r ${course.coverColor} rounded-full transition-all duration-300`}
              style={{ width: `${readProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <div
        ref={contentRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto"
      >
        <PageContainer width="narrow" className="!pt-28 !pb-24">
          {/* 标题 */}
          <div className="mb-6">
            <h1 className={`text-2xl font-bold xl:text-3xl mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{unit.titleZh}</h1>
            <p className={`text-lg ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>{unit.title}</p>
          </div>

          {/* 英文内容 */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className={`text-sm font-medium ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>English</span>
              <Button
                onClick={() => speak(unit.contentEn)}
                variant="ghost"
                size="sm"
                className="!px-2"
                aria-label={t('reader.readAloud', '朗读全文')}
              >
                <Volume2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="prose prose-lg max-w-none">
              {unit.contentEn.split('\n\n').map((paragraph, pIndex) => (
                <p key={pIndex} className={`mb-4 leading-relaxed ${currentFontClass}`} style={{ fontSize: `${fontSize}px`, color: darkMode ? 'var(--border-default)' : undefined }}>
                  {paragraph.split(' ').map((word, wIndex) => (
                    <span
                      key={wIndex}
                      role="button"
                      tabIndex={0}
                      onClick={() => handleSpeakWord(word.replace(/[.,!?;:]/g, ''))}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleSpeakWord(word.replace(/[.,!?;:]/g, '')); } }}
                      className={`cursor-pointer rounded px-0.5 transition-colors ${
                        darkMode
                          ? 'hover:bg-gray-700 hover:text-yellow-300'
                          : 'hover:text-indigo-600 hover:bg-indigo-50'
                      }`}
                    >
                      {word}{' '}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>

          {/* 中文翻译 */}
          {showTranslation && (
            <div className={`mb-6 pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <span className={`text-sm font-medium mb-3 block ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>{t('reader.translation', '中文译文')}</span>
              <div className="prose prose-lg max-w-none">
                {unit.contentZh.split('\n\n').map((paragraph, pIndex) => (
                  <p key={pIndex} className={`mb-4 leading-relaxed ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* 单元导航 */}
          <div className={`flex items-center justify-between pt-6 mt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <Button onClick={() => navigateToUnit('prev')} disabled={!prevUnit} variant="outline" size="sm" icon={<ChevronLeft className="w-4 h-4" />}>
              {t('reader.prevUnit', '上一单元')}
            </Button>
            <Button onClick={() => navigateToUnit('next')} disabled={!nextUnit} variant="soft" size="sm" iconRight={<ChevronRight className="w-4 h-4" />}>
              {t('reader.nextUnit', '下一单元')}
            </Button>
          </div>
        </PageContainer>
      </div>

      {/* 底部工具栏 */}
      <div className={`fixed bottom-0 left-0 right-0 border-t px-4 py-3 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="max-w-2xl xl:max-w-4xl mx-auto flex items-center justify-between">
          {/* 字体设置 */}
          <div className="flex items-center gap-1">
            <Button onClick={cycleFont} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.fontFamily', '字体: ' + currentFontName)} title={t('reader.fontFamily', '字体: ' + currentFontName)}>
              <AlignLeft className="w-4 h-4" />
            </Button>
            <Button onClick={decreaseFontSize} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.shrinkText', '减小字体')} title={t('reader.shrinkText', '减小字体')}>
              <Type className="w-4 h-4" />
            </Button>
            <span className="text-xs text-text-muted px-1">{fontSize}px</span>
            <Button onClick={increaseFontSize} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.enlargeText', '增大字体')} title={t('reader.enlargeText', '增大字体')}>
              <Type className="w-5 h-5" />
            </Button>
          </div>

          <Button onClick={() => setShowTranslation(!showTranslation)} variant="ghost" size="sm">
            {showTranslation ? t('reader.hideTranslation', '隐藏译文') : t('reader.showTranslation', '显示译文')}
          </Button>
          <Button aria-label="收藏课程"
            onClick={toggleBookmark}
            variant={isBookmarked ? 'soft' : 'ghost'}
            size="sm"
            icon={isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          >
            {isBookmarked ? t('reader.bookmarked', '已书签') : t('reader.bookmark', '书签')}
          </Button>
          <Button onClick={() => speak(unit.contentEn)} variant="ghost" size="sm" icon={<Volume2 className="w-4 h-4" />}>
            {t('reader.readAloudShort', '朗读')}
          </Button>
        </div>
      </div>

      {/* 设置浮层 */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end">
          <div className={`rounded-t-2xl w-full p-4 max-w-2xl xl:max-w-4xl mx-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{t('reader.settings', '阅读设置')}</h3>
              <Button onClick={() => setShowSettings(false)} variant="ghost" size="sm" className="!px-2" aria-label={t('common.close', '关闭')}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-text-muted' : 'text-gray-600'}>{t('reader.showTranslation', '显示译文')}</span>
                <Button
                  onClick={() => setShowTranslation(!showTranslation)}
                  variant={showTranslation ? 'primary' : 'secondary'}
                  size="sm"
                  className="!rounded-full !h-6 !w-11 !px-0"
                  aria-label={t('reader.toggleTranslation', '切换中文译文')}
                  aria-pressed={showTranslation}
                />
              </div>
              <div className="pt-4 border-t border-gray-700">
                <Button
                  onClick={() => {
                    navigate(`/courses/${courseId}`);
                    setShowSettings(false);
                  }}
                  variant="soft"
                  fullWidth
                >
                  {t('reader.backToCourse', '返回课程目录')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseReaderPage;
