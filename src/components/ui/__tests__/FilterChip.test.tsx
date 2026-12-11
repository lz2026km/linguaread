import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilterChip from '../../visual/FilterChip';

describe('FilterChip', () => {
  it('exposes the selected state to assistive tech and paints the brand active style', () => {
    render(<FilterChip active>文学</FilterChip>);
    const chip = screen.getByRole('button', { name: '文学' });
    expect(chip).toHaveAttribute('aria-pressed', 'true');
    expect(chip.className).toContain('bg-indigo-600');
    expect(chip.className).toContain('min-h-touch');
  });

  it('uses a quiet outline and aria-pressed=false when idle', () => {
    render(<FilterChip>全部</FilterChip>);
    const chip = screen.getByRole('button', { name: '全部' });
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    expect(chip.className).toContain('border-gray-300');
    expect(chip.className).toContain('min-h-touch');
  });

  it('supports compact tab bars and forwards refs and clicks', async () => {
    const onClick = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(<FilterChip ref={ref} shape="control" onClick={onClick}>阅读</FilterChip>);
    const chip = screen.getByRole('button', { name: '阅读' });
    expect(ref.current).toBe(chip);
    expect(chip.className).toContain('!rounded-lg');
    await userEvent.click(chip);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
