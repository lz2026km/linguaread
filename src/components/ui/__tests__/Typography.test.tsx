import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { H1, H2, H3, Body, Caption, Lead, Quote, Code, Strong, Em, Link } from '../../ui/typography/Typography';

describe('Typography components', () => {
  it('H1 renders with correct tag', () => {
    render(<H1>Heading 1</H1>);
    const el = screen.getByRole('heading', { level: 1 });
    expect(el.tagName).toBe('H1');
    expect(el.textContent).toBe('Heading 1');
  });

  it('H2 renders with correct tag', () => {
    render(<H2>Heading 2</H2>);
    expect(screen.getByRole('heading', { level: 2 }).tagName).toBe('H2');
  });

  it('H3 renders with correct tag', () => {
    render(<H3>Heading 3</H3>);
    expect(screen.getByRole('heading', { level: 3 }).tagName).toBe('H3');
  });

  it('Body renders paragraph', () => {
    render(<Body>Paragraph text</Body>);
    expect(screen.getByText('Paragraph text').tagName).toBe('P');
  });

  it('Caption renders span', () => {
    render(<Caption>Caption text</Caption>);
    expect(screen.getByText('Caption text').tagName).toBe('SPAN');
  });

  it('Code renders code element', () => {
    render(<Code>const x = 1;</Code>);
    expect(screen.getByText('const x = 1;').tagName).toBe('CODE');
  });

  it('Strong renders strong element', () => {
    render(<Strong>Bold text</Strong>);
    expect(screen.getByText('Bold text').tagName).toBe('STRONG');
  });

  it('Em renders em element', () => {
    render(<Em>Italic text</Em>);
    expect(screen.getByText('Italic text').tagName).toBe('EM');
  });

  it('applies custom className', () => {
    render(<H1 className="custom">Test</H1>);
    expect(screen.getByText('Test').className).toContain('custom');
  });

  it('renders with custom as prop', () => {
    render(<H1 as="div">Custom element</H1>);
    expect(screen.getByText('Custom element').tagName).toBe('DIV');
  });
});
