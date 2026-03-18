import clsx from 'clsx';

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const sizeClasses = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
};

export function Avatar({ name, src, size = 'md' }: AvatarProps) {
  const classes = clsx(
    'rounded-full flex items-center justify-center flex-shrink-0 select-none',
    sizeClasses[size]
  );

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        title={name}
        className={clsx(classes, 'object-cover')}
      />
    );
  }

  return (
    <div
      title={name}
      className={clsx(classes, 'bg-primary-100 text-primary-700 font-semibold')}
    >
      {getInitials(name)}
    </div>
  );
}
