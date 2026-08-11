import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronDown, ChevronUp, Download, Building2, ExternalLink } from 'lucide-react';
import { useAuth } from '../auth/useAuth.jsx';
import { getBookingsByStudent, mockProperties } from '../lib/mockData';
import { StatusBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';

function ReceiptRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm py-1.5 border-b border-neutral-100 last:border-none">
      <span className="text-neutral-500">{label}</span>
      <span className="font-medium text-neutral-900 text-right">{value}</span>
    </div>
  );
}

function BookingCard({ booking }) {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const property = mockProperties.find((p) => p.id === booking.property_id);

  const statusActions = {
    PENDING: { label: 'Complete payment', action: () => navigate(`/book/${booking.property_id}/step3`), variant: 'primary' },
    CONFIRMED: { label: 'View property', action: () => navigate(`/properties/${booking.property_id}`), variant: 'outline' },
    FAILED: { label: 'Retry booking', action: () => navigate(`/properties/${booking.property_id}`), variant: 'danger' },
    CANCELLED: null,
  };
  const action = statusActions[booking.status];

  return (
    <div className="bg-white rounded-2xl shadow-card border border-neutral-100 overflow-hidden">
      {/* Card header */}
      <div className="flex items-start justify-between p-5 gap-4">
        <div className="flex gap-4 flex-1 min-w-0">
          {property?.photos?.[0] && (
            <img
              src={property.photos[0]}
              alt={property.name}
              className="w-20 h-16 rounded-xl object-cover shrink-0"
            />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-neutral-900 truncate">{booking.property?.name ?? property?.name}</h3>
              <StatusBadge status={booking.status} />
            </div>
            <p className="text-xs text-neutral-500 mt-0.5 truncate">{booking.property?.address ?? property?.address}</p>
            <div className="flex items-center gap-3 mt-2 text-xs text-neutral-500">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(booking.check_in).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
              <span>→</span>
              <span>{new Date(booking.check_out).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-xs text-neutral-400">Total</p>
          <p className="font-bold text-neutral-900">₹{booking.total_amount.toLocaleString('en-IN')}</p>
          <button
            onClick={() => setExpanded((o) => !o)}
            className="mt-2 flex items-center gap-1 text-xs text-primary-600 hover:text-primary-800 transition-colors"
          >
            {expanded ? 'Hide' : 'Receipt'}
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Expandable receipt */}
      {expanded && (
        <div className="border-t border-neutral-100 bg-surface-50 px-5 py-4 animate-slide-up">
          <div className="mb-3">
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Booking Receipt</p>
            <p className="font-mono text-xs text-primary-700 mt-0.5">BK-{booking.id.toUpperCase()}</p>
          </div>
          <ReceiptRow label="Room" value={`#${booking.room?.room_number ?? 'N/A'} (${booking.room?.room_type ?? ''})`} />
          <ReceiptRow label="Move-in" value={new Date(booking.check_in).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
          <ReceiptRow label="Move-out" value={new Date(booking.check_out).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
          <ReceiptRow label="Status" value={booking.status} />
          {booking.razorpay_payment_id && (
            <ReceiptRow label="Payment ID" value={booking.razorpay_payment_id} />
          )}
          <ReceiptRow label="Booked on" value={new Date(booking.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
          <ReceiptRow label="Total paid" value={`₹${booking.total_amount.toLocaleString('en-IN')}`} />

          <div className="flex gap-2 mt-4">
            <Button variant="secondary" size="sm" icon={<Download className="h-3.5 w-3.5" />} onClick={() => window.print()}>
              Download
            </Button>
            {action && (
              <Button variant={action.variant} size="sm" icon={<ExternalLink className="h-3.5 w-3.5" />} onClick={action.action}>
                {action.label}
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function MyBookings() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [loading] = useState(false); // set true for skeleton state
  const [filter, setFilter] = useState('ALL');

  // NOTE (Realtime): In production, subscribe to bookings changes here:
  // useEffect(() => {
  //   const channel = supabase.channel('bookings-realtime')
  //     .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings', filter: `student_id=eq.${profile.id}` }, () => refetch())
  //     .subscribe();
  //   return () => supabase.removeChannel(channel);
  // }, [profile?.id]);

  const allBookings = profile ? getBookingsByStudent(profile.id) : [];
  const statuses = ['ALL', 'CONFIRMED', 'PENDING', 'FAILED', 'CANCELLED'];
  const filtered = filter === 'ALL' ? allBookings : allBookings.filter((b) => b.status === filter);

  const counts = {
    CONFIRMED: allBookings.filter((b) => b.status === 'CONFIRMED').length,
    PENDING: allBookings.filter((b) => b.status === 'PENDING').length,
    FAILED: allBookings.filter((b) => b.status === 'FAILED').length,
    CANCELLED: allBookings.filter((b) => b.status === 'CANCELLED').length,
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900">My bookings</h1>
        <p className="text-neutral-500 text-sm mt-1">All your hostel booking history</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 mb-6">
        {statuses.map((s) => (
          <button
            key={s}
            id={`filter-${s.toLowerCase()}`}
            onClick={() => setFilter(s)}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === s
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50'
            }`}
          >
            {s === 'ALL' ? `All (${allBookings.length})` : `${s === 'CONFIRMED' ? '✓ ' : s === 'PENDING' ? '⏳ ' : s === 'FAILED' ? '✕ ' : '⊘ '}${s.charAt(0) + s.slice(1).toLowerCase()}${counts[s] ? ` (${counts[s]})` : ''}`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-neutral-100 space-y-3">
              <div className="flex gap-4">
                <Skeleton className="w-20 h-16 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-24 text-center bg-white rounded-2xl border border-neutral-100">
          <div className="text-5xl mb-4">📋</div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-2">
            {filter === 'ALL' ? 'No bookings yet' : `No ${filter.toLowerCase()} bookings`}
          </h3>
          <p className="text-sm text-neutral-500 mb-6">
            {filter === 'ALL'
              ? "You haven't booked any rooms yet. Start by browsing our listings!"
              : 'Try a different filter to see other bookings.'}
          </p>
          {filter === 'ALL' ? (
            <Button icon={<Building2 className="h-4 w-4" />} onClick={() => navigate('/listings')}>
              Browse listings
            </Button>
          ) : (
            <Button variant="outline" onClick={() => setFilter('ALL')}>Show all bookings</Button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((b) => <BookingCard key={b.id} booking={b} />)}
        </div>
      )}
    </div>
  );
}
