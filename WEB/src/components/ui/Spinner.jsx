import { clsx } from 'clsx';

const sizeMap = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
  xl: 'h-10 w-10',
};

export default function Spinner({ size = 'md', className = '', color = 'primary' }) {
  const colorMap = {
    primary: 'text-primary-600',
    white: 'text-white',
    neutral: 'text-neutral-400',
  };

  return (
    <svg
      className={clsx('animate-spin', sizeMap[size], colorMap[color], className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-label="Loading"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export function FullPageSpinner({ label = 'Loading…' }) {
  return (
    <div className="min-h-[400px] flex flex-col items-center justify-center gap-4 text-neutral-500">
      <Spinner size="xl" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
