import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ChevronRight, ChevronDown, Folder, File, FolderOpen } from 'lucide-react';
import Button from './Button';

interface TreeNode { id: string; label: string; labelZh?: string; icon?: React.ReactNode; children?: TreeNode[]; }
interface TreeViewProps {
  nodes: TreeNode[];
  onSelect?: (id: string) => void;
  selectedId?: string;
  defaultExpanded?: string[];
  /** Accessible name for the tree. */
  label?: string;
  className?: string;
}

interface FlatNode {
  node: TreeNode;
  level: number;
  parentId: string | null;
  hasChildren: boolean;
}

const TreeView: React.FC<TreeViewProps> = ({
  nodes,
  onSelect,
  selectedId,
  defaultExpanded = [],
  label = '树形列表',
  className = '',
}) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(defaultExpanded));
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const visibleNodes = useMemo(() => {
    const result: FlatNode[] = [];
    const walk = (list: TreeNode[], level: number, parentId: string | null) => {
      list.forEach((node) => {
        const hasChildren = Boolean(node.children && node.children.length > 0);
        result.push({ node, level, parentId, hasChildren });
        if (hasChildren && expanded.has(node.id)) {
          walk(node.children ?? [], level + 1, node.id);
        }
      });
    };
    walk(nodes, 0, null);
    return result;
  }, [nodes, expanded]);

  const toggle = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const focusNode = (id: string | undefined) => {
    if (!id) return;
    setFocusedId(id);
    itemRefs.current.get(id)?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const current = visibleNodes[index];
    if (!current) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        focusNode(visibleNodes[index + 1]?.node.id);
        break;
      case 'ArrowUp':
        e.preventDefault();
        focusNode(visibleNodes[index - 1]?.node.id);
        break;
      case 'ArrowRight':
        e.preventDefault();
        if (current.hasChildren && !expanded.has(current.node.id)) toggle(current.node.id);
        else if (current.hasChildren) focusNode(visibleNodes[index + 1]?.node.id);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        if (current.hasChildren && expanded.has(current.node.id)) toggle(current.node.id);
        else focusNode(current.parentId ?? undefined);
        break;
      case 'Home':
        e.preventDefault();
        focusNode(visibleNodes[0]?.node.id);
        break;
      case 'End':
        e.preventDefault();
        focusNode(visibleNodes[visibleNodes.length - 1]?.node.id);
        break;
      default:
        break;
    }
  };

  const rovingId = focusedId && visibleNodes.some((v) => v.node.id === focusedId)
    ? focusedId
    : visibleNodes[0]?.node.id;

  return (
    <div
      role="tree"
      aria-label={label}
      className={`rounded-control border border-subtle bg-white p-2 dark:bg-gray-800 ${className}`}
    >
      {visibleNodes.map(({ node, level, hasChildren }, index) => {
        const isExpanded = expanded.has(node.id);
        const isSelected = selectedId === node.id;
        return (
          <Button
            variant="ghost"
            key={node.id}
            ref={(el) => {
              if (el) itemRefs.current.set(node.id, el);
              else itemRefs.current.delete(node.id);
            }}
            role="treeitem"
            aria-level={level + 1}
            aria-expanded={hasChildren ? isExpanded : undefined}
            aria-selected={isSelected}
            tabIndex={rovingId === node.id ? 0 : -1}
            onClick={() => {
              setFocusedId(node.id);
              if (hasChildren) toggle(node.id);
              onSelect?.(node.id);
            }}
            onFocus={() => setFocusedId(node.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              isSelected
                ? 'bg-indigo-100 font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
                : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
            style={{ paddingLeft: `${level * 20 + 12}px` }}
          >
            {hasChildren ? (
              isExpanded ? (
                <ChevronDown className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
              )
            ) : (
              <span className="w-4" aria-hidden="true" />
            )}
            {node.icon || (hasChildren
              ? (isExpanded ? <FolderOpen className="h-4 w-4 text-yellow-500" aria-hidden="true" /> : <Folder className="h-4 w-4 text-yellow-500" aria-hidden="true" />)
              : <File className="h-4 w-4 text-text-muted" aria-hidden="true" />)}
            <span className="truncate">{node.labelZh || node.label}</span>
          </Button>
        );
      })}
    </div>
  );
};

export default TreeView;
