import { clsx } from 'clsx';

export default function PageWrapper({ children, className = '', narrow = false }) {
  return (
    <main className={clsx(
      'mx-auto px-4 sm:px-6 lg:px-8 py-8',
      narrow ? 'max-w-3xl' : 'max-w-7xl',
      className
    )}>
      {children}
    </main>
  );
}
