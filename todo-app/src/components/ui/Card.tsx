import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'bordered' | 'ghost' | 'glass';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const variants = {
  default:  'bg-white border border-zinc-100 shadow-sm',
  elevated: 'bg-white border border-zinc-100 shadow-xl shadow-zinc-900/5',
  bordered: 'bg-white border-2 border-zinc-200',
  ghost:    'bg-zinc-50/80',
  glass:    'bg-white/60 backdrop-blur-md border border-white/60 shadow-lg shadow-zinc-900/5',
};

const paddings = {
  none: '',
  sm:   'p-3',
  md:   'p-5',
  lg:   'p-7',
};

export function Card({ children, className, variant = 'default', padding = 'md', onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'rounded-2xl transition-all duration-150',
        variants[variant],
        paddings[padding],
        onClick && 'cursor-pointer hover:shadow-md hover:-translate-y-0.5',
        className
      )}
    >
      {children}
    </div>
  );
}
