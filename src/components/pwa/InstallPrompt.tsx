import { Download, WifiOff, X } from 'lucide-react';
import { useInstallPrompt } from '../../hooks/useInstallPrompt';
import { useNetworkState } from '../../hooks/useNetworkState';

/**
 * Chinese-first, non-blocking install invitation. It only renders after the
 * browser fires `beforeinstallprompt`, the short dwell timer has elapsed, and
 * the user has not opted out. It sits under the header on the right so it
 * never covers the bottom offline banner or the chat input.
 */
export default function InstallPrompt() {
  const { canInstall, ready, install, dismiss } = useInstallPrompt();
  const { isOffline } = useNetworkState();

  if (!canInstall || !ready) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="安装老刘爱英语应用提示"
      className="fixed right-4 top-20 z-[55] w-[min(22rem,calc(100vw-2rem))] rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-4 text-white shadow-xl ring-1 ring-white/20 sm:top-24"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20"
        >
          {isOffline ? <WifiOff size={19} /> : <Download size={19} />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">把老刘爱英语装到主屏幕</p>
          <p className="mt-1 text-xs leading-5 text-white/85">
            {isOffline
              ? '当前离线：安装后已缓存的文章与单词仍可离线使用；学习进度先存本机，联网后再补传。'
              : '像 App 一样一键打开，离线也能阅读文章、背单词；学习进度先存本机，联网后再补传。'}
          </p>
          <p className="mt-1.5 text-[11px] leading-4 text-white/70">
            后台自动同步仅在 Chromium 浏览器可用；其他浏览器会在重新联网时通过本地队列补传。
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
