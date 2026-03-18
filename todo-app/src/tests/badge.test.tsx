import { render, screen } from '@testing-library/react';
import { Badge } from '@/src/components/ui/Badge';

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>Urgent</Badge>);
    expect(screen.getByText('Urgent')).toBeInTheDocument();
  });

  it('renders emoji when provided', () => {
    render(<Badge emoji="🔥">Urgent</Badge>);
    expect(screen.getByText('🔥')).toBeInTheDocument();
    expect(screen.getByText('Urgent')).toBeInTheDocument();
  });

  it('applies default variant classes', () => {
    const { container } = render(<Badge>Default</Badge>);
    expect(container.firstChild).toHaveClass('bg-zinc-100', 'text-zinc-600');
  });

  it('applies urgent variant classes', () => {
    const { container } = render(<Badge variant="urgent">Urgent</Badge>);
    expect(container.firstChild).toHaveClass('bg-rose-50', 'text-rose-600');
  });

  it('applies success variant classes', () => {
    const { container } = render(<Badge variant="success">Done</Badge>);
    expect(container.firstChild).toHaveClass('bg-emerald-50', 'text-emerald-600');
  });

  it('applies work category variant classes', () => {
    const { container } = render(<Badge variant="work">Work</Badge>);
    expect(container.firstChild).toHaveClass('bg-indigo-100', 'text-indigo-700');
  });

  it('applies sm size classes by default', () => {
    const { container } = render(<Badge>Small</Badge>);
    expect(container.firstChild).toHaveClass('text-[11px]', 'px-2', 'py-0.5');
  });

  it('applies md size classes', () => {
    const { container } = render(<Badge size="md">Medium</Badge>);
    expect(container.firstChild).toHaveClass('text-xs', 'px-2.5', 'py-1');
  });

  it('is a span element', () => {
    render(<Badge>Test</Badge>);
    expect(screen.getByText('Test').tagName).toBe('SPAN');
  });
});
