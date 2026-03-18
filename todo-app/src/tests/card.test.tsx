import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Card } from '@/src/components/ui/Card';

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Hello card</Card>);
    expect(screen.getByText('Hello card')).toBeInTheDocument();
  });

  it('applies default variant classes', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).toHaveClass('bg-white', 'shadow-sm');
  });

  it('applies elevated variant classes', () => {
    const { container } = render(<Card variant="elevated">Content</Card>);
    expect(container.firstChild).toHaveClass('shadow-xl');
  });

  it('applies bordered variant classes', () => {
    const { container } = render(<Card variant="bordered">Content</Card>);
    expect(container.firstChild).toHaveClass('border-2');
  });

  it('applies ghost variant classes', () => {
    const { container } = render(<Card variant="ghost">Content</Card>);
    expect(container.firstChild).toHaveClass('bg-zinc-50/80');
  });

  it('applies md padding by default', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).toHaveClass('p-5');
  });

  it('applies sm padding', () => {
    const { container } = render(<Card padding="sm">Content</Card>);
    expect(container.firstChild).toHaveClass('p-3');
  });

  it('applies lg padding', () => {
    const { container } = render(<Card padding="lg">Content</Card>);
    expect(container.firstChild).toHaveClass('p-7');
  });

  it('applies no padding when padding="none"', () => {
    const { container } = render(<Card padding="none">Content</Card>);
    expect(container.firstChild).not.toHaveClass('p-3', 'p-5', 'p-7');
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Card onClick={onClick}>Click me</Card>);
    await user.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('applies cursor-pointer when onClick is provided', () => {
    const { container } = render(<Card onClick={() => {}}>Content</Card>);
    expect(container.firstChild).toHaveClass('cursor-pointer');
  });
});
