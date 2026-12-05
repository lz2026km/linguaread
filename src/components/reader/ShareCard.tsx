import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2 , Check, Download, Copy, Link2} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

interface ShareCardProps {
  text: string;
  author?: string;
  source?: string;
}

export const ShareCard: React.FC<ShareCardProps> = ({
  text,
  author,
  source,
}) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();

/** Read a design token for canvas painting (canvas cannot consume var() directly). */
function cssVar(name: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}
  const cardRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);
  const [actionError, setActionError] = useState('');
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const flashComplete = () => {
    setDownloadComplete(true);
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => setDownloadComplete(false), 2000);
  };

  const generateCardImage = useCallback(async (): Promise<Blob | null> => {
    if (!cardRef.current) return null;

    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const width = 1200;
      const height = 630;
      canvas.width = width;
      canvas.height = height;

      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, cssVar('--brand-indigo', '#4f46e5'));
      gradient.addColorStop(0.5, cssVar('--brand-violet', '#7c3aed'));
      gradient.addColorStop(1, cssVar('--brand-indigo', '#4f46e5'));
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Decorative elements
      ctx.globalAlpha = 0.1;
      ctx.fillStyle = 'var(--surface)';
      for (let i = 0; i < 20; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const size = Math.random() * 100 + 50;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Quote marks
      ctx.font = 'bold 120px Georgia, serif';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.fillText('"', 60, 160);

      // Quote text
      ctx.font = '32px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillStyle = 'var(--surface)';
      ctx.textAlign = 'left';

      const maxWidth = width - 160;
      const words = text.split(' ');
      let line = '';
      let y = 200;
      const lineHeight = 48;

      for (const word of words) {
        const testLine = line + (line ? ' ' : '') + word;
        const metrics = ctx.measureText(testLine);
        
        if (metrics.width > maxWidth && line) {
          ctx.fillText(line, 80, y);
          line = word;
          y += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, 80, y);

      // Author and source
      if (author || source) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        const attribution = `— ${author || ''}${author && source ? ', ' : ''}${source || ''}`;
        ctx.fillText(attribution, 80, height - 80);
      }

      // LinguaRead branding
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = '18px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('LinguaRead', width - 60, height - 80);

      return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), 'image/png');
      });
    } catch (error) {
      console.error('Error generating card image:', error);
      return null;
    }
  }, [text, author, source]);

  const handleDownload = async () => {
    setIsGenerating(true);
    setActionError('');
    try {
      const blob = await generateCardImage();
      if (!blob) return;

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'linguaread-quote.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloadComplete(true);
      flashComplete();
    } catch (error) {
      console.error('Error downloading card:', error);
      setActionError('下载分享卡片失败，请重试');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyToClipboard = async () => {
    setActionError('');
    try {
      const blob = await generateCardImage();
      if (!blob) return;

      if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') {
        throw new Error('Clipboard image API unavailable');
      }
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);

      setDownloadComplete(true);
      flashComplete();
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      setActionError('复制图片失败，请改用下载按钮或检查剪贴板权限');
    }
  };

  const handleShare = async () => {
    setActionError('');
    if (navigator.share) {
      try {
        const blob = await generateCardImage();
        if (!blob) return;

        const file = new File([blob], 'linguaread-quote.png', { type: 'image/png' });
        await navigator.share({
          title: 'Quote from LinguaRead',
          text: `"${text}" — ${author || 'Unknown'}`,
          files: [file],
        });
      } catch (error) {
        console.error('Error sharing:', error);
        setActionError('系统分享失败，请尝试下载或复制');
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Card Preview */}
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-control shadow-2xl"
        style={{ aspectRatio: '1200/630' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-violet-900 to-indigo-900">
          {/* Decorative circles */}
          <div className="absolute top-10 right-10 w-32 h-32 bg-white/5 rounded-full" />
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-white/5 rounded-full" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white/3 rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="relative p-8 md:p-12 h-full flex flex-col justify-between">
          {/* Quote */}
          <div>
            <span className="text-6xl text-white/20 font-serif leading-none">"</span>
            <p className="text-xl md:text-2xl text-white leading-relaxed -mt-8 ml-4">
              {text}
            </p>
          </div>

          {/* Attribution */}
          {(author || source) && (
            <div className="mt-8">
              <p className="text-lg text-white">
                — {author || 'Unknown'}
                {source && <span className="text-white">, {source}</span>}
              </p>
            </div>
          )}

          {/* Branding */}
          <div className="absolute bottom-4 right-6">
            <p className="text-sm text-white font-medium">LinguaRead</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2">
        <motion.button
      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          onClick={handleDownload}
          disabled={isGenerating}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              {t('reader.generating')}
            </>
          ) : downloadComplete ? (
            <>
              <Check className="w-4 h-4" />
              {t('reader.downloaded')}
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              {t('reader.downloadPng')}
            </>
          )}
        </motion.button>

        <motion.button
      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          onClick={handleCopyToClipboard}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <Copy className="w-4 h-4" />
          {t('reader.copyImage')}
        </motion.button>

        {typeof navigator.share === 'function' && (
          <motion.button
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Link2 className="w-4 h-4" />
            {t('reader.share')}
          </motion.button>
        )}
      </div>
      {actionError && (
        <p role="alert" className="text-xs text-red-500">{actionError}</p>
      )}
    </div>
  );
};

export default ShareCard;