import { useEffect, useRef, type RefObject } from 'react';

/**
 * Selector matching everything that can receive keyboard focus inside a dialog.
 * Kept in sync with `src/components/ui/FocusTrap.tsx`.
 */
export const DIALOG_FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'details > summary:first-of-type',
  '[contenteditable]:not([contenteditable="false"])',
  'audio[controls]',
  'video[controls]',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Collect the tabbable elements inside a dialog container in DOM order.
 * In real browsers, layout info filters out hidden nodes. In jsdom (no layout
 * engine) every rect is empty, so we only apply the cheap attribute checks.
 */
export function getDialogFocusable(container: HTMLElement): HTMLElement[] {
  const hasLayout = container.getClientRects().length > 0;
  return Array.from(container.querySelectorAll<HTMLElement>(DIALOG_FOCUSABLE_SELECTOR)).filter((el) => {
    if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') return false;
    if (el.hidden || el.closest('[hidden]')) return false;
    const tabindex = el.getAttribute('tabindex');
    if (tabindex !== null && Number(tabindex) < 0) return false;
    if (!hasLayout) return true;
    return el.offsetParent !== null || el.getClientRects().length > 0;
  });
}

export interface UseDialogFocusOptions {
  /** Restore focus to the previously focused element when the dialog closes/unmounts. Defaults to true. */
  returnFocus?: boolean;
  /** Move focus into the dialog when it activates. Defaults to true. */
  autoFocus?: boolean;
  /** `first` (default) focuses the first focusable child; `container` focuses the dialog itself. */
  initialFocus?: 'first' | 'container';
  /** ARIA role rendered through `dialogProps`. Defaults to `dialog`. */
  role?: 'dialog' | 'alertdialog';
  /** Id of the element that labels the dialog. */
  labelledBy?: string;
  /** Accessible name when no labelling element exists. */
  ariaLabel?: string;
  /** Id of the element that describes the dialog. */
  describedBy?: string;
}

export interface DialogFocusProps {
  role: 'dialog' | 'alertdialog';
  'aria-modal': true;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  tabIndex: -1;
}

export interface UseDialogFocusResult<T extends HTMLElement> {
  /** Attach to the dialog element (which should be the focus trap boundary). */
  ref: RefObject<T>;
  /** Spread on the dialog element to get role, aria-modal, labelling and `tabIndex={-1}`. */
  dialogProps: DialogFocusProps;
}

/**
 * Dialog focus management for modals that are not built on `FocusTrap`:
 * remembers the previously focused element, moves focus inside on open,
 * traps Tab / Shift+Tab within the dialog, closes on Escape and restores
 * focus when the dialog closes or unmounts.
 *
 * Usage:
 * ```tsx
 * const { ref, dialogProps } = useDialogFocus(open, onClose, { labelledBy: titleId });
 * return <div ref={ref} {...dialogProps}>...</div>;
 * ```
 */
export function useDialogFocus<T extends HTMLElement = HTMLDivElement>(
  active: boolean,
  onEscape?: () => void,
  options: UseDialogFocusOptions = {}
): UseDialogFocusResult<T> {
  const {
    returnFocus = true,
    autoFocus = true,
    initialFocus = 'first',
    role = 'dialog',
    labelledBy,
    ariaLabel,
    describedBy,
  } = options;

  const ref = useRef<T>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!active) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const timer = window.setTimeout(() => {
      const container = ref.current;
      if (!container || !autoFocus) return;
      const first = initialFocus === 'container' ? null : getDialogFocusable(container)[0];
      (first ?? container).focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (!onEscapeRef.current) return;
        event.stopPropagation();
        onEscapeRef.current();
        return;
      }

      if (event.key !== 'Tab') return;
      const container = ref.current;
      if (!container) return;

      const focusable = getDialogFocusable(container);
      if (focusable.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement as HTMLElement | null;
      const inside = current ? container.contains(current) : false;

      if (event.shiftKey) {
        if (!inside || current === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!inside || current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      if (returnFocus) {
        const previous = previousFocusRef.current;
        previousFocusRef.current = null;
        if (previous && document.contains(previous)) {
          previous.focus();
        }
      }
    };
  }, [active, autoFocus, initialFocus, returnFocus]);

  const dialogProps: DialogFocusProps = {
    role,
    'aria-modal': true,
    'aria-labelledby': labelledBy,
    'aria-label': labelledBy ? undefined : (ariaLabel ?? '对话框'),
    'aria-describedby': describedBy,
    tabIndex: -1,
  };

  return { ref, dialogProps };
}

export default useDialogFocus;
