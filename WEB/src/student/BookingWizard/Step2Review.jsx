import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock, AlertTriangle, CheckSquare, Shield, Info } from 'lucide-react';
import { getPropertyById, mockRooms } from '../../lib/mockData';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

// 10-minute countdown
function CountdownTimer({ totalSeconds, onExpire }) {
  const [seconds, setSeconds] = useState(totalSeconds);
  const interval = useRef(null);

  useEffect(() => {
    interval.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) { clearInterval(interval.current); onExpire?.(); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(interval.current);
  }, [onExpire]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const pct = (seconds / totalSeconds) * 100;
  const isUrgent = seconds < 120;

  return (
    <div className={`rounded-2xl p-4 border ${isUrgent ? 'bg-danger-50 border-danger-200' : 'bg-warning-50 border-warning-200'}`}>
      <div className="flex items-center justify-between mb-2">
        <div className={`flex items-center gap-2 text-sm font-semibold ${isUrgent ? 'text-danger-700' : 'text-warning-700'}`}>
          <Clock className={`h-4 w-4 ${isUrgent ? 'animate-pulse' : ''}`} />
          Room locked for you
        </div>
        <div className={`text-2xl font-mono font-bold tabular-nums ${isUrgent ? 'text-danger-700' : 'text-warning-700'}`}>
          {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
        </div>
      </div>
      {/* Progress bar */}
      <div className="h-2 bg-white/60 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${isUrgent ? 'bg-danger-500' : 'bg-warning-500'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {isUrgent && (
        <p className="text-xs text-danger-600 mt-2 flex items-center gap-1">
          <AlertTriangle className="h-3.5 w-3.5" />
          Room lock expiring soon! Complete payment before time runs out.
        </p>
      )}
    </div>
  );
}

function StepIndicator({ current }) {
  const steps = ['Room details', 'Review & lock', 'Payment'];
  return (
    <div className="flex items-center gap-0 mb-10">
      {steps.map((label, i) => {
        const num = i + 1;
        const isActive = num === current;
        const isDone = num < current;
        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                isDone ? 'bg-success-500 text-white' :
                isActive ? 'bg-primary-600 text-white ring-4 ring-primary-100' :
                'bg-neutral-200 text-neutral-500'
              }`}>
                {isDone ? '✓' : num}
              </div>
              <span className={`text-xs font-medium whitespace-nowrap ${isActive ? 'text-primary-700' : isDone ? 'text-success-600' : 'text-neutral-400'}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 mb-5 rounded-full transition-all ${isDone ? 'bg-success-400' : 'bg-neutral-200'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Step2Review() {
  const { propertyId } = useParams();
  const navigate = useNavigate();
  const [accepted, setAccepted] = useState(false);
  const [expired, setExpired] = useState(false);
  const [loading, setLoading] = useState(false);

  // Retrieve draft from sessionStorage
  const draft = (() => {
    try { return JSON.parse(sessionStorage.getItem('booking_draft') ?? '{}'); } catch { return {}; }
  })();

  const property = getPropertyById(propertyId);
  const room = mockRooms.find((r) => r.id === draft.roomId);

  if (!property || !room || !draft.check_in) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-neutral-500">Booking session not found.</p>
        <Button className="mt-4" onClick={() => navigate('/listings')}>Back to listings</Button>
      </div>
    );
  }

  const months = Math.max(1, Math.round(
    (new Date(draft.check_out) - new Date(draft.check_in)) / (1000 * 60 * 60 * 24 * 30)
  ));
  const rent = room.monthly_rent * months;
  const securityDeposit = room.monthly_rent * 2;
  const platformFee = Math.round(rent * 0.02);
  const totalAmount = rent + securityDeposit + platformFee;

  const handleConfirm = async () => {
    if (!accepted) return;
    setLoading(true);
    // TODO: call Supabase to write a PENDING booking row
    await new Promise((r) => setTimeout(r, 600));
    sessionStorage.setItem('booking_draft', JSON.stringify({ ...draft, totalAmount }));
    navigate(`/book/${propertyId}/step3`);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <StepIndicator current={2} />

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900">Review your booking</h1>
        <p className="text-neutral-500 text-sm mt-1">Confirm details before payment</p>
      </div>

      {/* Countdown timer */}
      <div className="mb-6">
        {expired ? (
          <div className="bg-danger-50 border border-danger-200 rounded-2xl p-5 text-center">
            <AlertTriangle className="h-8 w-8 text-danger-500 mx-auto mb-3" />
            <h3 className="font-semibold text-danger-800">Room lock expired</h3>
            <p className="text-sm text-danger-600 mt-1">Your room was released. Please start over.</p>
            <Button variant="danger" size="sm" className="mt-4" onClick={() => navigate(`/properties/${propertyId}`)}>
              Try again
            </Button>
          </div>
        ) : (
          <CountdownTimer totalSeconds={600} onExpire={() => setExpired(true)} />
        )}
      </div>

      {/* Booking summary */}
      <Card className="mb-4">
        <h3 className="font-semibold text-neutral-900 mb-4">Booking summary</h3>
        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-500">Property</span>
            <span className="font-medium text-neutral-900">{property.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Room</span>
            <span className="font-medium text-neutral-900">#{room.room_number} ({room.room_type})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Move-in</span>
            <span className="font-medium text-neutral-900">{new Date(draft.check_in).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Move-out</span>
            <span className="font-medium text-neutral-900">{new Date(draft.check_out).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Duration</span>
            <span className="font-medium text-neutral-900">{months} month{months !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Resident</span>
            <span className="font-medium text-neutral-900">{draft.resident_name}</span>
          </div>
        </div>
      </Card>

      {/* Price breakdown */}
      <Card className="mb-6">
        <h3 className="font-semibold text-neutral-900 mb-4">Price breakdown</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-600">Rent × {months} month{months !== 1 ? 's' : ''}</span>
            <span className="text-neutral-900">₹{rent.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Security deposit <span className="text-neutral-400 text-xs">(refundable)</span></span>
            <span className="text-neutral-900">₹{securityDeposit.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600 flex items-center gap-1">
              Platform fee
              <Info className="h-3.5 w-3.5 text-neutral-400" title="2% of rent, non-refundable" />
            </span>
            <span className="text-neutral-900">₹{platformFee.toLocaleString('en-IN')}</span>
          </div>
          <div className="border-t border-neutral-200 pt-3 flex justify-between font-bold text-base">
            <span className="text-neutral-900">Total payable</span>
            <span className="text-primary-700">₹{totalAmount.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 bg-info-50 border border-info-200 rounded-xl px-3 py-2.5">
          <Shield className="h-4 w-4 text-info-600 mt-0.5 shrink-0" />
          <p className="text-xs text-info-700">Payment is secured via Razorpay. The room status will only change to CONFIRMED after the payment succeeds via webhook — never on the client.</p>
        </div>
      </Card>

      {/* Terms */}
      <label className="flex items-start gap-3 cursor-pointer group mb-8 select-none">
        <div className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${accepted ? 'bg-primary-600 border-primary-600' : 'border-neutral-300 group-hover:border-primary-400'}`}
          onClick={() => setAccepted((a) => !a)}>
          {accepted && <CheckSquare className="h-4 w-4 text-white" strokeWidth={3} />}
        </div>
        <input type="checkbox" className="sr-only" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} id="terms-checkbox" />
        <span className="text-sm text-neutral-700 leading-relaxed">
          I agree to the <a href="#" className="text-primary-700 font-medium hover:underline">Terms & Conditions</a> and <a href="#" className="text-primary-700 font-medium hover:underline">Refund Policy</a>. I understand the security deposit is refundable on check-out, subject to property rules.
        </span>
      </label>

      <div className="flex items-center justify-between">
        <Button variant="ghost" icon={<ChevronLeft className="h-4 w-4" />} onClick={() => navigate(`/book/${propertyId}/step1`)}>
          Back
        </Button>
        <Button
          size="lg"
          disabled={!accepted || expired}
          loading={loading}
          iconRight={<ChevronRight className="h-4 w-4" />}
          onClick={handleConfirm}
        >
          Confirm & Pay ₹{totalAmount.toLocaleString('en-IN')}
        </Button>
      </div>
    </div>
  );
}
