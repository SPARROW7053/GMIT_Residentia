import { clsx } from 'clsx';

const colorMap = {
  success: 'bg-success-100 text-success-700 border border-success-200',
  danger:  'bg-danger-100 text-danger-700 border border-danger-200',
  warning: 'bg-warning-100 text-warning-700 border border-warning-200',
  info:    'bg-info-100 text-info-700 border border-info-200',
  neutral: 'bg-neutral-100 text-neutral-600 border border-neutral-200',
  primary: 'bg-primary-100 text-primary-800 border border-primary-200',
};

const dotMap = {
  success: 'bg-success-500',
  danger:  'bg-danger-500',
  warning: 'bg-warning-500',
  info:    'bg-info-500',
  neutral: 'bg-neutral-400',
  primary: 'bg-primary-600',
};

const sizeMap = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm',
};

export default function Badge({
  children,
  color = 'neutral',
  size = 'md',
  dot = false,
  className = '',
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 font-medium rounded-full',
        colorMap[color],
        sizeMap[size],
        className
      )}
    >
      {dot && (
        <span className={clsx('w-1.5 h-1.5 rounded-full shrink-0', dotMap[color])} />
      )}
      {children}
    </span>
  );
}

// Convenience: booking status badge
export function StatusBadge({ status, size = 'md' }) {
  const map = {
    CONFIRMED: { color: 'success', label: 'Confirmed' },
    PENDING:   { color: 'warning', label: 'Pending' },
    FAILED:    { color: 'danger',  label: 'Failed' },
    CANCELLED: { color: 'neutral', label: 'Cancelled' },
  };
  const cfg = map[status] ?? { color: 'neutral', label: status };
  return <Badge color={cfg.color} size={size} dot>{cfg.label}</Badge>;
}

// Convenience: room availability badge
export function AvailabilityBadge({ status, size = 'md' }) {
  const map = {
    available: { color: 'success', label: 'Available' },
    occupied:  { color: 'danger',  label: 'Full' },
    partial:   { color: 'warning', label: 'Partial' },
  };
  const cfg = map[status] ?? { color: 'neutral', label: status };
  return <Badge color={cfg.color} size={size} dot>{cfg.label}</Badge>;
}
