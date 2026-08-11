import { clsx } from 'clsx';

const sizeMap = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-xl',
};

function getInitials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

// Deterministic color per user name
const colorClasses = [
  'bg-primary-100 text-primary-700',
  'bg-info-100 text-info-700',
  'bg-success-100 text-success-700',
  'bg-warning-100 text-warning-700',
  'bg-neutral-200 text-neutral-700',
];

function getColorClass(name) {
  if (!name) return colorClasses[0];
  const sum = name.split('').reduce((s, c) => s + c.charCodeAt(0), 0);
  return colorClasses[sum % colorClasses.length];
}

export default function Avatar({ name, src, size = 'md', className = '' }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name ?? 'User'}
        className={clsx('rounded-full object-cover shrink-0', sizeMap[size], className)}
      />
    );
  }

  return (
    <div
      className={clsx(
        'rounded-full flex items-center justify-center font-semibold shrink-0',
        sizeMap[size],
        getColorClass(name),
        className
      )}
      aria-label={name ?? 'User avatar'}
    >
      {getInitials(name)}
    </div>
  );
}
