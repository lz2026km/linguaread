import React from 'react';
import {
  getContainerWidth,
  type ContainerWidth,
} from '../../utils/tokens/layout';

export type { ContainerWidth };

interface PageContainerProps {
  children: React.ReactNode;
  width?: ContainerWidth;
  className?: string;
  padded?: boolean;
}

/**
 * 1080P 响应式页面容器 (token-driven)
 * - narrow: 阅读类页面（保持 65-75ch 可读宽度）
 * - default: 详情/表单类页面
 * - wide: 列表/仪表盘类页面
 * - full: 全宽自适应
 *
 * Widths come from `--content-narrow/default/wide` and the Tailwind
 * `max-w-narrow/default/wide` tokens; use `getContainerWidth()` elsewhere.
 */
const PageContainer: React.FC<PageContainerProps> = ({
  children,
  width = 'wide',
  className = '',
  padded = true,
}) => {
  return (
    <div
      className={`mx-auto w-full min-w-0 pt-20 pb-24 ${padded ? 'px-3 sm:px-4 lg:px-6 xl:px-8' : ''} ${getContainerWidth(width)} ${className}`}
    >
      {children}
    </div>
  );
};

export default PageContainer;
