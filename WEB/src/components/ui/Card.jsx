import { clsx } from 'clsx';

export default function Card({
  children,
  className = '',
  hover = false,
  padding = true,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'bg-white rounded-2xl shadow-card border border-neutral-100 overflow-hidden',
        padding && 'p-5',
        hover && 'transition-all duration-200 cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={clsx('px-5 pt-5 pb-0', className)}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return (
    <div className={clsx('p-5', className)}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={clsx('px-5 pb-5 pt-0', className)}>
      {children}
    </div>
  );
}
