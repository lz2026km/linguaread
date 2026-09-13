import { useEffect, useCallback, useRef } from 'react';

interface KeyBinding {
  key: string;
  ctrl?: boolean;
  meta?: boolean;
  shift?: boolean;
  alt?: boolean;
  handler: (event: KeyboardEvent) => void;
  description?: string;
  category?: string;
  enabled?: boolean;
  preventDefault?: boolean;
}

interface UseKeyboardShortcutsOptions {
  enabled?: boolean;
  ignoreInputFields?: boolean;
}

function matchesKeyBinding(event: KeyboardEvent, binding: KeyBinding): boolean {
  const keyMatch = event.key.toLowerCase() === binding.key.toLowerCase();
  const ctrlMatch = binding.ctrl ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey;
  const shiftMatch = binding.shift ? event.shiftKey : !event.shiftKey;
  const altMatch = binding.alt ? event.altKey : !event.altKey;

  return keyMatch && ctrlMatch && shiftMatch && altMatch;
}

export function useKeyboardShortcuts(
  bindings: KeyBinding[],
  options: UseKeyboardShortcutsOptions = {}
): { registeredShortcuts: { key: string; description?: string; category?: string }[] } {
  const { enabled = true, ignoreInputFields = true } = options;
  const bindingsRef = useRef(bindings);
  bindingsRef.current = bindings;

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        ignoreInputFields &&
        (event.target instanceof HTMLInputElement ||
          event.target instanceof HTMLTextAreaElement ||
          (event.target as HTMLElement)?.contentEditable === 'true')
      ) {
        return;
      }

      for (const binding of bindingsRef.current) {
        if (binding.enabled === false) continue;

        if (matchesKeyBinding(event, binding)) {
          if (binding.preventDefault !== false) {
            event.preventDefault();
          }
          binding.handler(event);
          break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, ignoreInputFields]);

  const registeredShortcuts = bindings.map(({ key, ctrl, meta, shift, alt, description, category }) => ({
    key: [
      ctrl && 'Ctrl',
      meta && 'Meta',
      shift && 'Shift',
      alt && 'Alt',
      key.toUpperCase(),
    ]
      .filter(Boolean)
      .join(' + '),
    description,
    category,
  }));

  return { registeredShortcuts };
}

export function useSingleShortcut(
  key: string,
  handler: (event: KeyboardEvent) => void,
  options: { ctrl?: boolean; meta?: boolean; shift?: boolean; alt?: boolean; enabled?: boolean; preventDefault?: boolean } = {}
): void {
  const { ctrl = false, meta = false, shift = false, alt = false, enabled = true, preventDefault = true } = options;
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    if (!enabled) return;

    const binding: KeyBinding = { key, ctrl, meta, shift, alt, handler: (e) => handlerRef.current(e), preventDefault };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        (event.target as HTMLElement)?.contentEditable === 'true'
      ) {
        return;
      }

      if (matchesKeyBinding(event, binding)) {
        if (preventDefault) event.preventDefault();
        handlerRef.current(event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, ctrl, meta, shift, alt, enabled, preventDefault]);
}

export default useKeyboardShortcuts;
