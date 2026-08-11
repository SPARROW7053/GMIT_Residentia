import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';
import Logo from '../ui/Logo.jsx';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <Logo size="md" variant="dark" />
            </Link>
            <p className="text-sm text-neutral-400 max-w-xs leading-relaxed">
              The trusted platform for GMIT students to find verified hostels, PGs, and mess facilities near campus.
            </p>
            <div className="mt-5 space-y-2">
              <div className="flex items-start gap-2 text-sm text-neutral-400">
                <MapPin className="h-4 w-4 text-primary-400 shrink-0 mt-0.5" />
                <div>
                  <span>GMIT Campus, Balarampur, Baruipur, Kolkata 700144</span>
                  <a
                    href="https://maps.app.goo.gl/VuRYvddhHvT6uZrK6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xs text-primary-400 font-medium hover:underline mt-0.5"
                  >
                    📍 View Campus on Google Maps ↗
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <Mail className="h-4 w-4 text-primary-400 shrink-0" />
                <span>support@gmitresidentia.in</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <Phone className="h-4 w-4 text-primary-400 shrink-0" />
                <span>+91 80000 00000</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">For Students</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Browse Listings' },
                { to: '/listings', label: 'All Properties' },
                { to: '/my-bookings', label: 'My Bookings' },
                { to: '/login', label: 'Login' },
                { to: '/signup', label: 'Sign Up' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-neutral-400 hover:text-primary-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Owners */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">For Owners</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/owner/dashboard', label: 'Dashboard' },
                { to: '/owner/inventory', label: 'Manage Rooms' },
                { to: '/owner/mess-menu', label: 'Mess Menu' },
                { to: '/signup', label: 'List Your Property' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-neutral-400 hover:text-primary-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} GMIT Residentia. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="#" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">Terms of Service</Link>
            <Link to="#" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
