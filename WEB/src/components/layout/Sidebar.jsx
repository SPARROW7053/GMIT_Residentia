import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';

export default function Sidebar({ items, title }) {
  return (
    <aside className="w-60 shrink-0">
      {title && (
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3 px-3">
          {title}
        </p>
      )}
      <nav className="space-y-1">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-primary-50 text-primary-700 shadow-sm'
                  : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
              )
            }
          >
            {Icon && (
              <Icon className={clsx('h-4 w-4 shrink-0')} />
            )}
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
