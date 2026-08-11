import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Home, Building2, BookOpen, LayoutDashboard, Package, UtensilsCrossed, Users, LogOut, ChevronDown } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import { useAuth } from '../../auth/useAuth.jsx';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import { clsx } from 'clsx';

const studentNav = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/listings', label: 'Listings', icon: Building2 },
  { to: '/my-bookings', label: 'My Bookings', icon: BookOpen },
];

const ownerNav = [
  { to: '/owner/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/owner/inventory', label: 'Inventory', icon: Package },
  { to: '/owner/mess-menu', label: 'Mess Menu', icon: UtensilsCrossed },
];

const adminNav = [
  { to: '/admin/residents', label: 'Residents', icon: Users },
];

function NavLinks({ items, mobile, onClick }) {
  return items.map(({ to, label }) => (
    <NavLink
      key={to}
      to={to}
      onClick={onClick}
      end={to === '/'}
      className={({ isActive }) =>
        clsx(
          'text-sm font-medium transition-colors duration-150',
          mobile
            ? 'block px-4 py-3 rounded-xl'
            : 'px-3 py-2 rounded-xl',
          isActive
            ? 'text-primary-700 bg-primary-50'
            : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
        )
      }
    >
      {label}
    </NavLink>
  ));
}

export default function Navbar() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const role = profile?.role ?? 'student';
  const navItems = role === 'owner' ? ownerNav : role === 'admin' ? adminNav : studentNav;

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <Logo size="sm" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLinks items={navItems} />
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen((o) => !o)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-neutral-100 transition-colors"
                >
                  <Avatar name={profile?.full_name} size="sm" />
                  <span className="hidden sm:block text-sm font-medium text-neutral-700 max-w-[120px] truncate">
                    {profile?.full_name?.split(' ')[0]}
                  </span>
                  <ChevronDown className="h-4 w-4 text-neutral-400" />
                </button>

                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-modal border border-neutral-100 py-2 z-50 animate-slide-up">
                      <div className="px-4 py-3 border-b border-neutral-100">
                        <p className="text-sm font-semibold text-neutral-900 truncate">{profile?.full_name}</p>
                        <p className="text-xs text-neutral-500 truncate">{profile?.email}</p>
                        <span className="inline-block mt-1 text-xs px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full capitalize">{role}</span>
                      </div>
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-danger-600 hover:bg-danger-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Log in</Button>
                <Button size="sm" onClick={() => navigate('/signup')}>Sign up</Button>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-xl text-neutral-600 hover:bg-neutral-100 transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-neutral-100 px-4 py-3 space-y-1 animate-slide-up">
          <NavLinks items={navItems} mobile onClick={() => setMobileOpen(false)} />
          {!user && (
            <div className="pt-3 flex gap-2">
              <Button variant="secondary" size="sm" fullWidth onClick={() => { navigate('/login'); setMobileOpen(false); }}>Log in</Button>
              <Button size="sm" fullWidth onClick={() => { navigate('/signup'); setMobileOpen(false); }}>Sign up</Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
