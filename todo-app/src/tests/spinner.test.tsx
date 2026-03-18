import { render } from '@testing-library/react';
import { Spinner } from '@/src/components/ui/spinner';

describe('Spinner', () => {
  it('renders with role="status"', () => {
    const { getByRole } = render(<Spinner />);
    expect(getByRole('status')).toBeInTheDocument();
  });

  it('has aria-label="Loading"', () => {
    const { getByRole } = render(<Spinner />);
    expect(getByRole('status')).toHaveAttribute('aria-label', 'Loading');
  });

  it('applies animate-spin and rounded-full', () => {
    const { getByRole } = render(<Spinner />);
    expect(getByRole('status')).toHaveClass('animate-spin', 'rounded-full');
  });

  it('applies sm size classes', () => {
    const { getByRole } = render(<Spinner size="sm" />);
    expect(getByRole('status')).toHaveClass('h-4', 'w-4', 'border-2');
  });

  it('applies md size classes by default', () => {
    const { getByRole } = render(<Spinner />);
    expect(getByRole('status')).toHaveClass('h-8', 'w-8', 'border-4');
  });

  it('applies lg size classes', () => {
    const { getByRole } = render(<Spinner size="lg" />);
    expect(getByRole('status')).toHaveClass('h-12', 'w-12', 'border-4');
  });

  it('applies border-primary-500 and border-t-transparent', () => {
    const { getByRole } = render(<Spinner />);
    expect(getByRole('status')).toHaveClass('border-primary-500', 'border-t-transparent');
  });
});
