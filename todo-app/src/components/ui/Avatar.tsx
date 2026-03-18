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

interface AvatarGroupProps {
  names: string[];
  max?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function AvatarGroup({ names, max = 4, size = 'sm' }: AvatarGroupProps) {
  const shown = names.slice(0, max);
  const rest = names.length - max;

  return (
    <div className="flex -space-x-2">
      {shown.map(name => (
        <div key={name} className="ring-2 ring-white rounded-full">
          <Avatar name={name} size={size} />
        </div>
      ))}
      {rest > 0 && (
        <div className={clsx(
          'ring-2 ring-white rounded-full bg-zinc-200 flex items-center justify-center font-bold text-zinc-500 text-xs',
          sizeClasses[size]
        )}>
          +{rest}
        </div>
      )}
    </div>
  );
}
