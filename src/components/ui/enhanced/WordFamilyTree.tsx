import { useState } from "react";
import { motion } from "framer-motion";

interface WordNode {
  word: string;
  partOfSpeech?: string;
  children?: WordNode[];
}

interface WordFamilyTreeProps {
  root: string;
  family: WordNode[];
  className?: string;
}

function TreeNode({ node, depth = 0 }: { node: WordNode; depth?: number }) {
  const [isExpanded, setIsExpanded] = useState(depth < 2);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="relative">
      <motion.div
        className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
        whileHover={{ x: 4 }}
      >
        {hasChildren && (
          <motion.svg
            className="w-4 h-4 text-gray-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            animate={{ rotate: isExpanded ? 90 : 0 }}
          >
            <path d="M9 5l7 7-7 7" />
          </motion.svg>
        )}
        {!hasChildren && <span className="w-4" />}

        <div className="flex items-center gap-2">
          <span className={`text-sm font-medium ${depth === 0 ? "text-indigo-600 dark:text-indigo-400 text-base font-bold" : "text-gray-800 dark:text-gray-100"}`}>
            {node.word}
          </span>
          {node.partOfSpeech && (
            <span className="text-xs text-gray-400">{node.partOfSpeech}</span>
          )}
        </div>
      </motion.div>

      {hasChildren && isExpanded && (
        <motion.div
          className="ml-6 pl-4 border-l border-gray-200 dark:border-gray-700"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
        >
          {node.children!.map((child, index) => (
            <TreeNode key={index} node={child} depth={depth + 1} />
          ))}
        </motion.div>
      )}
    </div>
  );
}

export function WordFamilyTree({ root, family, className = "" }: WordFamilyTreeProps) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
          <svg className="w-4 h-4 text-green-600 dark:text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
          </svg>
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">Word Family</h3>
          <p className="text-xs text-gray-500">Root: {root}</p>
        </div>
      </div>

      <div className="space-y-1">
        {family.map((node, index) => (
          <TreeNode key={index} node={node} depth={0} />
        ))}
      </div>
    </div>
  );
}
