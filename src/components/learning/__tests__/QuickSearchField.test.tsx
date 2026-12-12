import { fireEvent, render, screen } from '@testing-library/react';
import QuickSearchField from '../QuickSearchField';

describe('QuickSearchField', () => {
  it('渲染中文占位文案并支持清除搜索', () => {
    const onChange = vi.fn();
    render(
      <QuickSearchField
        value="grammar"
        onChange={onChange}
        placeholder="搜索笔记内容、分类或批注"
        ariaLabel="搜索笔记"
        resultCount={3}
      />
    );
    expect(screen.getByPlaceholderText('搜索笔记内容、分类或批注')).toHaveValue('grammar');
    expect(screen.getByText('找到 3 条匹配结果')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '清除搜索' }));
    expect(onChange).toHaveBeenCalledWith('');
  });

  it('无关键词时不显示命中数', () => {
    render(
      <QuickSearchField
        value=""
        onChange={vi.fn()}
        placeholder="搜索单词、释义或例句"
        ariaLabel="搜索生词"
        resultCount={0}
      />
    );
    expect(screen.queryByText('找到 0 条匹配结果')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '清除搜索' })).not.toBeInTheDocument();
  });
});
