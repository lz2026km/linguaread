import React, { useCallback, useEffect, useId, useRef, useState } from 'react';

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** Delay before showing, in ms. */
  delay?: number;
  /** Disable on touch/coarse pointers when the content is just a hint. */
  disabled?: boolean;
}

/**
 * Lightweight tooltip. Shows on hover and on keyboard focus, hides on
 * Escape, and exposes the content through aria-describedby.
 */
const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  position = 'top',
  delay = 300,
  disabled = false,
}) => {
  const [visible, setVisible] = useState(false);
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipId = useId();

  const clearTimers = useCallback(() => {
    if (showTimer.current) clearTimeout(showTimer.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    showTimer.current = null;
    hideTimer.current = null;
  }, []);

  const show = useCallback(
    (immediate = false) => {
      if (disabled) return;
      clearTimers();
      if (immediate) setVisible(true);
      else showTimer.current = setTimeout(() => setVisible(true), delay);
    },
    [clearTimers, delay, disabled]
  );

  const hide = useCallback(() => {
    clearTimers();
    hideTimer.current = setTimeout(() => setVisible(false), 80);
  }, [clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  // Attach the tooltip as a description without dropping the child's own.
  let trigger = children;
  if (React.isValidElement(children)) {
    const childProps = children.props as { 'aria-describedby'?: string };
    trigger = React.cloneElement(
      children as React.ReactElement<Record<string, unknown>>,
      {
        'aria-describedby': childProps['aria-describedby']
          ? `${childProps['aria-describedby']} ${tooltipId}`
          : tooltipId,
      }
    );
  }

  const positionClasses: Record<string, string> = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => show()}
      onMouseLeave={hide}
      onFocus={() => show(true)}
      onBlur={hide}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && visible) {
          e.stopPropagation();
          setVisible(false);
        }
      }}
    >
      {trigger}
      <div
        id={tooltipId}
        role="tooltip"
        aria-hidden={!visible}
        className={`pointer-events-none absolute z-tooltip max-w-[16rem] whitespace-normal rounded-control bg-gray-900/95 px-2.5 py-1.5 text-center text-xs font-medium leading-snug text-white shadow-e3 ring-1 ring-white/10 backdrop-blur transition-all duration-fast dark:bg-gray-800/95 ${
          positionClasses[position]
        } ${visible ? 'translate-y-0 scale-100 opacity-100' : 'invisible scale-95 opacity-0'}`}
      >
        {content}
      </div>
    </div>
  );
};

export default Tooltip;
