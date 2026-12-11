import { render, screen } from '@testing-library/react';
import Button from '../Button';
import ProgressRing from '../ProgressRing';
import PageHeader from '../PageHeader';
import Badge from '../Badge';

describe('primitive surface polish', () => {
  it('paints the primary button with a brand gradient while keeping its indigo base', () => {
    render(<Button variant="primary">继续</Button>);
    const button = screen.getByRole('button', { name: '继续' });
    expect(button.className).toContain('bg-indigo-600');
    expect(button.className).toContain('bg-gradient-to-br');
    expect(button.className).toContain('to-violet-600');
    expect(button.className).toContain('hover:shadow-glow');
  });

  it('gives the progress ring a gradient stroke via an inlined defs', () => {
    const { container } = render(<ProgressRing progress={60} label="学习进度" />);
    expect(container.querySelector('defs')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: '学习进度' })).toHaveAttribute('aria-valuenow', '60');
  });

  it('renders the page-header accent rule and gradient icon tile', () => {
    const { container } = render(<PageHeader title="文章列表" icon={<span />} />);
    expect(container.querySelector('.bg-gradient-to-br')).toBeInTheDocument();
    expect(container.querySelector('.bg-gradient-to-r')).toBeInTheDocument();
  });

  it('keeps semantic badge colours and adds an inset ring', () => {
    const { container } = render(<Badge variant="success">已完成</Badge>);
    const badge = container.querySelector('.bg-green-100');
    expect(badge).toBeInTheDocument();
    expect(badge?.className).toContain('ring-1');
  });
});
