import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Twitter, Facebook, Mail, MessageCircle, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { sanitizeUrl } from '../../services/security/sanitize';

interface ShareSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  url: string;
  description?: string;
}

interface QRModule {
  x: number;
  y: number;
  size: number;
}

/** Build QR placeholder modules as data, never as an HTML string. */
const generateQRModules = (data: string): QRModule[] => {
  const size = 128;
  const moduleCount = 25;
  const cellSize = size / moduleCount;

  const modules: QRModule[] = [];
  // Only a validated URL is hashed; untrusted markup cannot reach the DOM.
  const safeData = sanitizeUrl(data) || '';
  let seed = 0;
  for (let i = 0; i < safeData.length; i++) {
    seed = ((seed << 5) - seed + safeData.charCodeAt(i)) | 0;
  }
  const pseudoRandom = () => {
    seed = (seed * 16807 + 0) % 2147483647;
    return (seed & 0x7fffffff) / 2147483647;
  };

  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      const isFinderPattern =
        (row < 7 && col < 7) ||
        (row < 7 && col >= moduleCount - 7) ||
        (row >= moduleCount - 7 && col < 7);

      let filled: boolean;
      if (isFinderPattern) {
        const localR = row < 7 ? row : row - (moduleCount - 7);
        const localC = col < 7 ? col : col - (moduleCount - 7);
        filled =
          localR === 0 ||
          localR === 6 ||
          localC === 0 ||
          localC === 6 ||
          (localR >= 2 && localR <= 4 && localC >= 2 && localC <= 4);
      } else {
        filled = pseudoRandom() > 0.5;
      }

      if (filled) {
        modules.push({ x: col * cellSize, y: row * cellSize, size: cellSize });
      }
    }
  }

  return modules;
};

const ShareSheet: React.FC<ShareSheetProps> = ({ open, onClose, title, url, description }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
  }, []);

  const markCopied = useCallback(() => {
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  }, []);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url);
      markCopied();
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      markCopied();
    }
  }, [url, markCopied]);

  const shareOnTwitter = useCallback(() => {
    const text = encodeURIComponent(`${title} ${url}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  }, [title, url]);

  const shareOnFacebook = useCallback(() => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  }, [url]);

  const shareViaEmail = useCallback(() => {
    const subject = encodeURIComponent(title);
    const body = encodeURIComponent(`${description || title}\n\n${url}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }, [title, description, url]);

  const shareOnWeChat = useCallback(() => {
    navigator.clipboard.writeText(url);
  }, [url]);

  const qrModules = useMemo(() => generateQRModules(url), [url]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: 300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 300, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full sm:max-w-md bg-white dark:bg-gray-800 rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {t('common.share')}
              </h3>
              <button
                onClick={onClose}
                className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                {title}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{url}</p>
            </div>

            <div className="grid grid-cols-4 gap-3 mb-4">
              <button
                onClick={handleCopyLink}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                  {copied ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <Copy className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                  )}
                </div>
                <span className="text-[10px] text-gray-600 dark:text-gray-300">
                  {copied ? 'Copied!' : t('common.copy')}
                </span>
              </button>

              <button
                onClick={shareOnTwitter}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center">
                  <Twitter className="w-5 h-5 text-sky-500" />
                </div>
                <span className="text-[10px] text-gray-600 dark:text-gray-300">Twitter</span>
              </button>

              <button
                onClick={shareOnFacebook}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                  <Facebook className="w-5 h-5 text-indigo-600" />
                </div>
                <span className="text-[10px] text-gray-600 dark:text-gray-300">Facebook</span>
              </button>

              <button
                onClick={shareOnWeChat}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                </div>
                <span className="text-[10px] text-gray-600 dark:text-gray-300">WeChat</span>
              </button>
            </div>

            <button
              onClick={shareViaEmail}
              className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm text-gray-700 dark:text-gray-200"
            >
              <Mail className="w-4 h-4" />
              Share via Email
            </button>

            <div className="mt-4 flex justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 128 128"
                width={128}
                height={128}
                aria-label="Share link QR code"
                className="p-2 bg-white rounded-lg"
              >
                <rect width={128} height={128} fill="#fff" />
                {qrModules.map((module, index) => (
                  <rect
                    key={index}
                    x={module.x}
                    y={module.y}
                    width={module.size}
                    height={module.size}
                    fill="#000"
                  />
                ))}
              </svg>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ShareSheet;
