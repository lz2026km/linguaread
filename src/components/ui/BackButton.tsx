import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Button from './Button';


interface BackButtonProps {
  /** 无历史记录时的回退路由（直接访问/刷新页面时使用） */
  fallback?: string;
  /** 深色主题适配 */
  dark?: boolean;
  /** 按钮文案，默认"返回" */
  label?: string;
  /** 仅显示图标 */
  iconOnly?: boolean;
  className?: string;
}

/**
 * 通用返回按钮
 * - 有浏览历史 → navigate(-1) 返回上一页
 * - 无历史（直接访问/刷新） → 回退到 fallback 路由
 */
const BackButton: React.FC<BackButtonProps> = ({
  fallback = '/',
  dark = false,
  label = '返回',
  iconOnly = false,
  className = '',
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    // history.state.idx 由 react-router 管理；<=0 表示无上一页可退
    const idx = (window.history.state && typeof window.history.state.idx === 'number')
      ? window.history.state.idx
      : 0;
    if (idx > 0) {
      navigate(-1);
    } else {
      navigate(fallback);
    }
  };

  const base = dark
    ? 'text-text-muted hover:text-white hover:bg-white/10'
    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-text-muted dark:hover:text-white dark:hover:bg-gray-700';

  return (
    <Button variant="ghost"
      onClick={handleBack}
      aria-label={label}
      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none ${base} ${className}`}
    >
      <ArrowLeft className="w-4 h-4 flex-shrink-0" />
      {!iconOnly && <span>{label}</span>}
    </Button>
  );
};

export default BackButton;
