import clsx from 'clsx';

export type BadgeVariant =
  | 'default'
  | 'urgent' | 'high' | 'medium' | 'low'
  | 'success' | 'info' | 'warning'
  | 'work' | 'personal' | 'health' | 'finance' | 'learning' | 'other';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  emoji?: string;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:  'bg-zinc-100 text-zinc-600',
  urgent:   'bg-rose-50 text-rose-600',
  high:     'bg-orange-50 text-orange-600',
  medium:   'bg-blue-50 text-blue-600',
  low:      'bg-slate-100 text-slate-500',
  success:  'bg-emerald-50 text-emerald-600',
  info:     'bg-sky-50 text-sky-600',
  warning:  'bg-amber-50 text-amber-600',
  work:     'bg-indigo-100 text-indigo-700',
  personal: 'bg-purple-100 text-purple-700',
  health:   'bg-green-100 text-green-700',
  finance:  'bg-emerald-100 text-emerald-700',
  learning: 'bg-amber-100 text-amber-700',
  other:    'bg-gray-100 text-gray-500',
};

export function Badge({ children, variant = 'default', size = 'sm', emoji, className }: BadgeProps) {
  return (
    <span className={clsx(
      'inline-flex items-center gap-1 font-semibold rounded-full',
      size === 'sm' ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1',
      variantStyles[variant],
      className
    )}>
      {emoji && <span className="leading-none">{emoji}</span>}
      {children}
    </span>
  );
}
