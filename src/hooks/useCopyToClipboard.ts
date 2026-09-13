import { useState, useCallback, useRef } from 'react';

interface UseCopyToClipboardOptions {
  successDuration?: number;
  onSuccess?: (text: string) => void;
  onError?: (error: Error) => void;
}

interface CopyResult {
  copiedText: string | null;
  isCopied: boolean;
  copy: (text: string) => Promise<boolean>;
  reset: () => void;
}

export function useCopyToClipboard(
  options: UseCopyToClipboardOptions = {}
): CopyResult {
  const { successDuration = 2000, onSuccess, onError } = options;
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reset = useCallback(() => {
    setCopiedText(null);
    setIsCopied(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedText(text);
        setIsCopied(true);
        onSuccess?.(text);

        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setIsCopied(false);
          setCopiedText(null);
        }, successDuration);

        return true;
      } catch (error) {
        const err = error instanceof Error ? error : new Error('Failed to copy');
        onError?.(err);

        try {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);

          setCopiedText(text);
          setIsCopied(true);
          onSuccess?.(text);

          if (timerRef.current) clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => {
            setIsCopied(false);
            setCopiedText(null);
          }, successDuration);

          return true;
        } catch {
          return false;
        }
      }
    },
    [successDuration, onSuccess, onError]
  );

  return { copiedText, isCopied, copy, reset };
}

export default useCopyToClipboard;
