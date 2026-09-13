import React from 'react';

type ContainerWidth = 'narrow' | 'default' | 'wide' | 'full';

interface PageContainerProps {
  children: React.ReactNode;
  width?: ContainerWidth;
  className?: string;
  padded?: boolean;
}

/**
 * 1080P 响应式页面容器
 * - narrow: 阅读类页面（保持 65-75ch 可读宽度）
 * - default: 详情/表单类页面
 * - wide: 列表/仪表盘类页面（1080P 下 1600px）
 * - full: 全宽自适应
 */
const widthClasses: Record<ContainerWidth, string> = {
  narrow: 'max-w-3xl',
  default: 'max-w-4xl xl:max-w-5xl',
  wide: 'max-w-5xl xl:max-w-6xl 2xl:max-w-[1600px]',
  full: 'max-w-none',
};

const PageContainer: React.FC<PageContainerProps> = ({
  children,
  width = 'wide',
  className = '',
  padded = true,
}) => {
  return (
    <main className={`pt-20 pb-24 ${padded ? 'px-3 sm:px-4 lg:px-6 xl:px-8' : ''} mx-auto ${widthClasses[width]} ${className}`}>
      {children}
    </main>
  );
};

export default PageContainer;
