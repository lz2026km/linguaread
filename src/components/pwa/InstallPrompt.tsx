import { Download, X } from 'lucide-react';
import { useInstallPrompt } from '../../hooks/useInstallPrompt';

/**
 * Chinese-first, non-blocking install invitation. It only renders after the
 * browser fires `beforeinstallprompt`, and a dismissal is remembered so it is
 * never shown again in this install state.
 */
export default function InstallPrompt() {
  const { canInstall, install, dismiss } = useInstallPrompt();

  if (!canInstall) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="安装老刘爱英语应用提示"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-md rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-4 text-white shadow-xl ring-1 ring-white/20 sm:bottom-6"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20"
        >
          <Download size={22} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">把老刘爱英语装到主屏幕</p>
          <p className="mt-1 text-xs leading-5 text-white/85">
            像 App 一样打开，离线也能阅读文章、背单词，学习进度自动同步。
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void install()}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="立即安装"
            >
              立即安装
            </button>
            <button
              type="button"
              onClick={dismiss}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-sm font-medium text-white/90 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="暂不安装，不再提示"
            >
              暂不安装
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="关闭安装提示"
          className="-mr-1 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
