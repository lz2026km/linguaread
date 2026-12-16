import React, { useState, useEffect, useCallback, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Keyboard } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';


interface Shortcut {
  keys: string[];
  description: string;
  category: string;
}

const shortcuts: Shortcut[] = [
  { keys: ['⌘', 'K'], description: '打开搜索', category: '导航' },
  { keys: ['⌘', 'D'], description: '切换暗色模式', category: '导航' },
  { keys: ['?'], description: '显示快捷键帮助', category: '导航' },
  { keys: ['Esc'], description: '关闭弹窗', category: '导航' },
  { keys: ['Space'], description: '播放/暂停', category: '阅读' },
  { keys: ['⌘', 'B'], description: '添加书签', category: '阅读' },
  { keys: ['⌘', 'H'], description: '高亮文本', category: '阅读' },
  { keys: ['⌘', 'T'], description: '文本转语音', category: '阅读' },
  { keys: ['→'], description: '下一题', category: '测试' },
  { keys: ['←'], description: '上一题', category: '测试' },
  { keys: ['1', '2', '3', '4'], description: '选择答案', category: '测试' },
  { keys: ['⌘', 'Enter'], description: '提交答案', category: '测试' },
  { keys: ['⌘', '+'], description: '增大字体', category: '通用' },
  { keys: ['⌘', '-'], description: '减小字体', category: '通用' },
  { keys: ['⌘', '0'], description: '重置字体', category: '通用' },
  { keys: ['⌘', 'M'], description: '切换沉浸模式', category: '通用' },
  { keys: ['⌘', 'L'], description: '切换双语模式', category: '通用' },
];

const KeyboardHelp: React.FC = () => {
  const { darkMode } = useApp();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();
  const helpDialog = useDialogFocus(isOpen, () => setIsOpen(false), { labelledBy: titleId });

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) return;
      e.preventDefault();
      setIsOpen(prev => !prev);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const categories = Array.from(new Set(shortcuts.map(s => s.category)));

  return (
    <>
      <Button variant="ghost"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-20 z-40 w-10 h-10 rounded-full bg-indigo-500 text-white dark:text-white shadow-lg hover:bg-indigo-600 transition-colors flex items-center justify-center focus-visible:ring-2 focus-visible:ring-offset-2"
        aria-label="键盘快捷键帮助"
      >
        <Keyboard className="w-5 h-5" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              className="fixed inset-0 z-50 bg-black/50"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              ref={helpDialog.ref}
              {...helpDialog.dialogProps}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
              className={`fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg max-h-[80vh] rounded-card shadow-2xl overflow-hidden outline-none ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 id={titleId} className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  快捷键帮助
                </h2>
                <Button variant="ghost"
                  onClick={() => setIsOpen(false)}
                  className={`p-1 rounded-lg transition-colors ${
                    darkMode ? 'hover:bg-gray-700 text-text-muted' : 'hover:bg-gray-100 text-text-muted'
                  }`}
                  aria-label="关闭"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </Button>
              </div>

              <div className="p-4 overflow-y-auto max-h-[60vh] space-y-4">
                {categories.map(category => (
                  <div key={category}>
                    <h3 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                      {category}
                    </h3>
                    <div className="space-y-1">
                      {shortcuts
                        .filter(s => s.category === category)
                        .map((shortcut, idx) => (
                          <div
                            key={idx}
                            className={`flex items-center justify-between py-1.5 px-2 rounded-lg ${
                              darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'
                            }`}
                          >
                            <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                              {shortcut.description}
                            </span>
                            <div className="flex gap-1">
                              {shortcut.keys.map((key, kIdx) => (
                                <kbd
                                  key={kIdx}
                                  className={`px-1.5 py-0.5 text-xs rounded border font-mono ${
                                    darkMode
                                      ? 'bg-gray-700 border-gray-600 text-text-muted'
                                      : 'bg-gray-100 border-gray-300 text-gray-700'
                                  }`}
                                >
                                  {key}
                                </kbd>
                              ))}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default KeyboardHelp;
