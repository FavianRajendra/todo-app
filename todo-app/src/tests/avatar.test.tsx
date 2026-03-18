import { render, screen } from '@testing-library/react';
import { Avatar } from '@/src/components/ui/avatar';

describe('Avatar', () => {
  describe('initials mode (no src)', () => {
    it('shows first and last name initials', () => {
      render(<Avatar name="Alex Rivera" />);
      expect(screen.getByText('AR')).toBeInTheDocument();
    });

    it('shows single initial for one-word name', () => {
      render(<Avatar name="Madonna" />);
      expect(screen.getByText('M')).toBeInTheDocument();
    });

    it('uses first and last word for multi-word names', () => {
      render(<Avatar name="Charlie D. Brown" />);
      expect(screen.getByText('CB')).toBeInTheDocument();
    });

    it('applies primary color classes', () => {
      const { container } = render(<Avatar name="Test User" />);
      expect(container.firstChild).toHaveClass('bg-primary-100', 'text-primary-700');
    });

    it('applies sm size classes', () => {
      const { container } = render(<Avatar name="Test User" size="sm" />);
      expect(container.firstChild).toHaveClass('h-8', 'w-8');
    });

    it('applies md size classes by default', () => {
      const { container } = render(<Avatar name="Test User" />);
      expect(container.firstChild).toHaveClass('h-10', 'w-10');
    });

    it('applies lg size classes', () => {
      const { container } = render(<Avatar name="Test User" size="lg" />);
      expect(container.firstChild).toHaveClass('h-14', 'w-14');
    });

    it('is a div element', () => {
      const { container } = render(<Avatar name="Test User" />);
      expect(container.firstChild?.nodeName).toBe('DIV');
    });
  });

  describe('image mode (with src)', () => {
    it('renders an img element', () => {
      render(<Avatar name="Jane Doe" src="https://example.com/pic.jpg" />);
      expect(screen.getByRole('img')).toBeInTheDocument();
    });

    it('sets alt and title to name', () => {
      render(<Avatar name="Jane Doe" src="https://example.com/pic.jpg" />);
      const img = screen.getByRole('img');
      expect(img).toHaveAttribute('alt', 'Jane Doe');
      expect(img).toHaveAttribute('title', 'Jane Doe');
    });

    it('sets src attribute', () => {
      render(<Avatar name="Jane Doe" src="https://example.com/pic.jpg" />);
      expect(screen.getByRole('img')).toHaveAttribute('src', 'https://example.com/pic.jpg');
    });

    it('applies rounded-full', () => {
      render(<Avatar name="Jane Doe" src="https://example.com/pic.jpg" />);
      expect(screen.getByRole('img')).toHaveClass('rounded-full');
    });
  });
});
