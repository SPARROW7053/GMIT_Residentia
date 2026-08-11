import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Home, Users, CheckCircle, Package, UtensilsCrossed, ArrowRight, Star } from 'lucide-react';
import { useAuth } from '../auth/useAuth.jsx';
import { getOwnerStats, getBookingsByProperty, getRoomsByProperty, mockProperties } from '../lib/mockData';
import { StatusBadge } from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Sidebar from '../components/layout/Sidebar';
import { Skeleton } from '../components/ui/Skeleton';

const ownerSidebarItems = [
  { to: '/owner/dashboard', label: 'Dashboard', icon: TrendingUp },
  { to: '/owner/inventory', label: 'Inventory', icon: Package },
  { to: '/owner/mess-menu', label: 'Mess Menu', icon: UtensilsCrossed },
];

function StatCard({ icon: Icon, label, value, sub, color = 'primary', trend }) {
  const colorMap = {
    primary: 'bg-primary-50 text-primary-700',
    success: 'bg-success-50 text-success-700',
    warning: 'bg-warning-50 text-warning-700',
    info:    'bg-info-50 text-info-700',
  };
  return (
    <Card className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${colorMap[color]}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-neutral-900 mt-0.5">{value}</p>
        {sub && <p className="text-xs text-neutral-400 mt-0.5">{sub}</p>}
      </div>
      {trend && <span className="text-xs font-medium text-success-600 bg-success-50 px-2 py-1 rounded-full">{trend}</span>}
    </Card>
  );
}

function OccupancyBar({ occupied, total }) {
  const pct = total > 0 ? Math.round((occupied / total) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-neutral-600">Occupancy rate</span>
        <span className="font-bold text-neutral-900">{pct}%</span>
      </div>
      <div className="h-3 bg-neutral-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${pct >= 80 ? 'bg-success-500' : pct >= 50 ? 'bg-primary-500' : 'bg-warning-500'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-neutral-400 mt-1.5">
        <span>{occupied} occupied</span>
        <span>{total - occupied} available</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [loading] = useState(false);

  const ownerId = profile?.id ?? 'u-003';
  const stats = getOwnerStats(ownerId);
  const ownerProps = mockProperties.filter((p) => p.owner_id === ownerId);
  const allBookings = ownerProps.flatMap((p) => getBookingsByProperty(p.id));
  const recent = allBookings.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex gap-8">
        {/* Sidebar */}
        <div className="hidden lg:block">
          <Sidebar items={ownerSidebarItems} title="Owner Portal" />
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
              <p className="text-neutral-500 text-sm mt-1">
                Welcome back, {profile?.full_name?.split(' ')[0] ?? 'Owner'} 👋
              </p>
            </div>
            <Button size="sm" icon={<Package className="h-4 w-4" />} onClick={() => navigate('/owner/inventory')}>
              Add room
            </Button>
          </div>

          {/* Stats */}
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <StatCard icon={Home}        label="Total rooms"  value={stats.totalRooms}               color="primary" />
              <StatCard icon={Users}       label="Occupied"     value={stats.occupiedRooms}            sub={`of ${stats.totalRooms} rooms`} color="success" />
              <StatCard icon={CheckCircle} label="Available"    value={stats.availableRooms}           color="info" />
              <StatCard icon={TrendingUp}  label="Revenue"      value={`₹${(stats.totalRevenue / 1000).toFixed(0)}k`} sub="confirmed bookings" color="warning" trend="+12%" />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Occupancy per property */}
            <Card className="lg:col-span-2">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-neutral-900">Property occupancy</h3>
                <span className="text-xs text-neutral-400">
                  {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                </span>
              </div>
              {loading ? (
                <div className="space-y-4">
                  {[1,2,3].map((i) => <Skeleton key={i} className="h-12" />)}
                </div>
              ) : (
                <div className="space-y-5">
                  {ownerProps.map((prop) => {
                    const propRooms = getRoomsByProperty(prop.id);
                    const occ = propRooms.filter((r) => r.status === 'occupied').length;
                    return (
                      <div key={prop.id}>
                        <p className="text-sm font-medium text-neutral-800 mb-2 truncate">{prop.name}</p>
                        <OccupancyBar occupied={occ} total={propRooms.length} />
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>

            {/* Quick actions */}
            <Card>
              <h3 className="font-semibold text-neutral-900 mb-4">Quick actions</h3>
              <div className="space-y-2.5">
                {[
                  { label: 'Manage rooms',  icon: Package,        to: '/owner/inventory' },
                  { label: 'Edit mess menu', icon: UtensilsCrossed, to: '/owner/mess-menu' },
                  { label: 'View listings',  icon: Star,           to: '/listings' },
                ].map(({ label, icon: Icon, to }) => (
                  <button
                    key={to}
                    onClick={() => navigate(to)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-surface-50 hover:bg-surface-100 border border-surface-200 rounded-xl text-sm font-medium text-neutral-700 transition-colors group"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-primary-600" />{label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-neutral-400 group-hover:text-neutral-600 transition-colors" />
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Recent bookings */}
          <Card className="!p-0 overflow-hidden">
            <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between">
              <h3 className="font-semibold text-neutral-900">Recent bookings</h3>
              <span className="text-xs text-neutral-400">{recent.length} total</span>
            </div>
            {recent.length === 0 ? (
              <div className="py-14 text-center text-neutral-500 text-sm">
                <div className="text-4xl mb-3">📋</div>
                No bookings yet for your properties.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-neutral-50">
                    <tr>
                      {['ID', 'Property', 'Room', 'Check-in', 'Amount', 'Status'].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {recent.map((b) => {
                      const prop = mockProperties.find((p) => p.id === b.property_id);
                      return (
                        <tr key={b.id} className="hover:bg-neutral-50 transition-colors">
                          <td className="px-5 py-3 font-mono text-xs text-neutral-400">BK-{b.id.slice(-6).toUpperCase()}</td>
                          <td className="px-5 py-3 font-medium text-neutral-900 max-w-[140px] truncate">{prop?.name ?? '—'}</td>
                          <td className="px-5 py-3 text-neutral-600">#{b.room?.room_number ?? '—'}</td>
                          <td className="px-5 py-3 text-neutral-600">
                            {new Date(b.check_in).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                          </td>
                          <td className="px-5 py-3 font-semibold text-neutral-900">
                            ₹{b.total_amount.toLocaleString('en-IN')}
                          </td>
                          <td className="px-5 py-3"><StatusBadge status={b.status} /></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
