import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, File, FolderOpen } from 'lucide-react';
import Button from './Button';


interface TreeNode { id: string; label: string; labelZh?: string; icon?: React.ReactNode; children?: TreeNode[]; }
interface TreeViewProps { nodes: TreeNode[]; onSelect?: (id: string) => void; selectedId?: string; defaultExpanded?: string[]; }

const TreeItem: React.FC<{ node: TreeNode; level: number; onSelect?: (id: string) => void; selectedId?: string; expanded: Set<string>; onToggle: (id: string) => void }> = ({ node, level, onSelect, selectedId, expanded, onToggle }) => {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expanded.has(node.id);
  const isSelected = selectedId === node.id;

  return (
    <div>
      <Button variant="ghost" onClick={() => { if (hasChildren) onToggle(node.id); onSelect?.(node.id); }} className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${isSelected ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium' : 'text-gray-700 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700'}`} style={{ paddingLeft: `${level * 20 + 12}px` }}>
        {hasChildren ? (isExpanded ? <ChevronDown className="w-4 h-4 flex-shrink-0" /> : <ChevronRight className="w-4 h-4 flex-shrink-0" />) : <span className="w-4" />}
        {node.icon || (hasChildren ? (isExpanded ? <FolderOpen className="w-4 h-4 text-yellow-500" /> : <Folder className="w-4 h-4 text-yellow-500" />) : <File className="w-4 h-4 text-text-muted" />)}
        <span className="truncate">{node.labelZh || node.label}</span>
      </Button>
      {hasChildren && isExpanded && (
        <div>
          {(node.children ?? []).map((child) => (
            <TreeItem key={child.id} node={child} level={level + 1} onSelect={onSelect} selectedId={selectedId} expanded={expanded} onToggle={onToggle} />
          ))}
        </div>
      )}
    </div>
  );
};

const TreeView: React.FC<TreeViewProps> = ({ nodes, onSelect, selectedId, defaultExpanded = [] }) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(defaultExpanded));
  const onToggle = (id: string) => setExpanded((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  return (
    <div className="bg-white dark:bg-gray-800 rounded-control border border-gray-100 dark:border-gray-700 p-2">
      {nodes.map((node) => (
        <TreeItem key={node.id} node={node} level={0} onSelect={onSelect} selectedId={selectedId} expanded={expanded} onToggle={onToggle} />
      ))}
    </div>
  );
};

export default TreeView;