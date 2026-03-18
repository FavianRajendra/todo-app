import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '@/src/components/ui/Input';

describe('Input', () => {
  it('renders a text input', () => {
    render(<Input placeholder="Type here" />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders a label when provided', () => {
    render(<Input label="Email" />);
    expect(screen.getByText('Email')).toBeInTheDocument();
  });

  it('renders hint text', () => {
    render(<Input hint="We will never spam you" />);
    expect(screen.getByText('We will never spam you')).toBeInTheDocument();
  });

  it('renders error message and overrides hint', () => {
    render(<Input hint="Hint text" error="Required field" />);
    expect(screen.getByText('Required field')).toBeInTheDocument();
    expect(screen.queryByText('Hint text')).not.toBeInTheDocument();
  });

  it('applies error border classes when error is set', () => {
    const { container } = render(<Input error="Bad input" />);
    const borderDiv = container.querySelector('.rounded-xl');
    expect(borderDiv).toHaveClass('border-rose-300');
  });

  it('renders prefix content', () => {
    render(<Input prefix={<span>@</span>} />);
    expect(screen.getByText('@')).toBeInTheDocument();
  });

  it('renders suffix content', () => {
    render(<Input suffix={<span>px</span>} />);
    expect(screen.getByText('px')).toBeInTheDocument();
  });

  it('accepts user input', async () => {
    const user = userEvent.setup();
    render(<Input placeholder="Type here" />);
    const input = screen.getByRole('textbox');
    await user.type(input, 'hello');
    expect(input).toHaveValue('hello');
  });

  it('is disabled when disabled prop is passed', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});
