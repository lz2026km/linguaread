import { useRef, useEffect, useCallback } from 'react';

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'details > summary:first-of-type',
  '[contenteditable]:not([contenteditable="false"])',
  'audio[controls]',
  'video[controls]',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => {
    if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') return false;
    // offsetParent is null for display:none elements (and for fixed elements,
    // which is why we also accept non-zero client rects).
    return el.offsetParent !== null || el.getClientRects().length > 0;
  });
}

export interface FocusTrapProps {
  children: React.ReactNode;
  active: boolean;
  onEscape?: () => void;
  returnFocus?: boolean;
  className?: string;
  /**
   * `dialog` (default) / `alertdialog` renders the container with dialog
   * semantics. Use `none` when the trapped content already renders its own
   * dialog element (e.g. Modal), to avoid nested dialogs.
   */
  role?: 'dialog' | 'alertdialog' | 'none';
  /** id of the element that labels the dialog. */
  labelledBy?: string;
  /** Accessible name when no labelling element exists. */
  ariaLabel?: string;
  /** id of the element that describes the dialog. */
  describedBy?: string;
}

export default function FocusTrap({
  children,
  active,
  onEscape,
  returnFocus = true,
  className,
  role = 'dialog',
  labelledBy,
  ariaLabel,
  describedBy,
}: FocusTrapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onEscape) {
        e.stopPropagation();
        onEscape();
        return;
      }

      if (e.key !== 'Tab' || !containerRef.current) return;

      const focusable = getFocusable(containerRef.current);
      if (focusable.length === 0) {
        e.preventDefault();
        containerRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement as HTMLElement | null;
      const inside = current ? containerRef.current.contains(current) : false;

      if (e.shiftKey) {
        if (!inside || current === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (!inside || current === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onEscape]
  );

  useEffect(() => {
    if (!active) return;

    previousFocusRef.current = document.activeElement as HTMLElement;

    const timer = setTimeout(() => {
      const container = containerRef.current;
      if (!container) return;
      const first = getFocusable(container)[0];
      (first ?? container).focus();
    }, 0);

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      if (returnFocus) {
        previousFocusRef.current?.focus();
      }
    };
  }, [active, handleKeyDown, returnFocus]);

  if (!active) return null;

  const dialogProps =
    role === 'none'
      ? {}
      : {
          role,
          'aria-modal': true as const,
          'aria-labelledby': labelledBy,
          'aria-label': labelledBy ? undefined : (ariaLabel ?? '对话框'),
          'aria-describedby': describedBy,
        };

  return (
    <div ref={containerRef} tabIndex={-1} className={className} {...dialogProps}>
      {children}
    </div>
  );
}
