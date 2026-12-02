import React from 'react';
import FocusTrap from '../ui/FocusTrap';
import Button from '../ui/Button';


export interface ShortcutDefinition {
  keys: string[];
  label: string;
}

interface ReaderShortcutsSheetProps {
  open: boolean;
  onClose: () => void;
  shortcuts?: ShortcutDefinition[];
  darkMode?: boolean;
}

const DEFAULT_SHORTCUTS: ShortcutDefinition[] = [
  { keys: ['空格'], label: '播放 / 暂停朗读' },
  { keys: ['F'], label: '切换专注模式' },
  { keys: ['T'], label: '显示 / 隐藏译文' },
  { keys: ['N'], label: '打开笔记' },
  { keys: ['←'], label: '上一段' },
  { keys: ['→'], label: '下一段' },
  { keys: ['B'], label: '添加书签' },
  { keys: ['?'], label: '打开快捷键说明' },
  { keys: ['Esc'], label: '关闭浮层 / 退出专注' },
];

const ReaderShortcutsSheet: React.FC<ReaderShortcutsSheetProps> = ({
  open,
  onClose,
  shortcuts = DEFAULT_SHORTCUTS,
  darkMode = false,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <FocusTrap
        active={open}
        onEscape={onClose}
        className={`relative max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-card p-5 shadow-2xl outline-none ${
          darkMode ? 'bg-gray-800 text-gray-100 ring-1 ring-gray-700' : 'bg-white text-gray-800'
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">键盘快捷键</h2>
          <Button variant="ghost"
            type="button"
            onClick={onClose}
            className={`rounded-lg p-1.5 transition-colors ${
              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}
            aria-label="关闭快捷键说明"
          >
            ✕
          </Button>
        </div>
        <ul className="space-y-2">
          {shortcuts.map((shortcut) => (
            <li key={shortcut.label} className="flex items-center justify-between gap-4 text-sm">
              <span className={darkMode ? 'text-text-muted' : 'text-gray-700'}>{shortcut.label}</span>
              <span className="flex shrink-0 gap-1">
                {shortcut.keys.map((key) => (
                  <kbd
                    key={key}
                    className={`rounded px-2 py-0.5 text-xs font-medium ${
                      darkMode
                        ? 'bg-gray-700 text-gray-200 ring-1 ring-gray-600'
                        : 'bg-gray-100 text-gray-600 ring-1 ring-gray-200'
                    }`}
                  >
                    {key}
                  </kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </FocusTrap>
    </div>
  );
};

export default ReaderShortcutsSheet;
