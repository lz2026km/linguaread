import { useState, type ReactNode } from 'react';

export interface ContextMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  destructive?: boolean;
  divider?: boolean;
  shortcut?: string;
}

export interface UseContextMenuResult {
  open: (e: React.MouseEvent) => void;
  menuProps: { x: number; y: number; items: ContextMenuItem[]; onClose: () => void } | null;
  containerProps: { onContextMenu: (e: React.MouseEvent) => void };
}

export function useContextMenu(
  items: ContextMenuItem[] | ((e: React.MouseEvent) => ContextMenuItem[])
): UseContextMenuResult {
  const [pos, setPos] = useState<{ x: number; y: number; items: ContextMenuItem[] } | null>(null);

  const open = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const resolved = typeof items === 'function' ? items(e) : items;
    setPos({ x: e.clientX, y: e.clientY, items: resolved });
  };

  return {
    open,
    menuProps: pos
      ? { x: pos.x, y: pos.y, items: pos.items, onClose: () => setPos(null) }
      : null,
    containerProps: { onContextMenu: open },
  };
}

export default useContextMenu;
