import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, ShieldCheck, Download, Home, RefreshCw, CreditCard } from 'lucide-react';
import { getPropertyById, mockRooms } from '../../lib/mockData';
import { useAuth } from '../../auth/useAuth.jsx';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

// Step indicator (shared across wizard steps)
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

// ── Success Receipt ────────────────────────────────────────────────────────────
function SuccessScreen({ draft, property, room }) {
  const navigate = useNavigate();
  const receiptId = `RCP-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="animate-slide-up">
      {/* Celebration banner */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success-100 mb-4">
          <CheckCircle className="h-10 w-10 text-success-600" />
        </div>
        <h2 className="text-2xl font-bold text-neutral-900">Booking confirmed! 🎉</h2>
        <p className="text-neutral-500 mt-2">Your room has been reserved. Check your email for details.</p>
      </div>

      {/* Receipt card */}
      <Card className="mb-6">
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-dashed border-neutral-200">
          <div>
            <p className="text-xs text-neutral-400 uppercase tracking-wider font-semibold">Booking Receipt</p>
            <p className="font-mono text-sm font-bold text-primary-700 mt-0.5">{receiptId}</p>
          </div>
          <div className="bg-success-50 border border-success-200 rounded-xl px-3 py-1.5">
            <p className="text-xs font-semibold text-success-700 uppercase">CONFIRMED</p>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          {[
            ['Property', property.name],
            ['Room', `#${room.room_number} (${room.room_type})`],
            ['Move-in', new Date(draft.check_in).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })],
            ['Move-out', new Date(draft.check_out).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })],
            ['Resident', draft.resident_name],
            ['Phone', draft.resident_phone],
            ['ID Proof', `${draft.id_proof_type}: ${draft.id_proof_number}`],
          ].map(([key, val]) => (
            <div key={key} className="flex justify-between">
              <span className="text-neutral-500">{key}</span>
              <span className="font-medium text-neutral-900 text-right max-w-[55%]">{val}</span>
            </div>
          ))}
          <div className="border-t border-dashed border-neutral-200 pt-3 flex justify-between font-bold text-base">
            <span>Total paid</span>
            <span className="text-primary-700">₹{(draft.totalAmount ?? 0).toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="mt-5 flex gap-3">
          <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />} fullWidth onClick={() => window.print()}>
            Download receipt
          </Button>
        </div>
      </Card>

      <div className="flex gap-3">
        <Button variant="outline" size="md" icon={<Home className="h-4 w-4" />} fullWidth onClick={() => navigate('/')}>
          Home
        </Button>
        <Button size="md" fullWidth onClick={() => navigate('/my-bookings')}>
          My bookings
        </Button>
      </div>
    </div>
  );
}

// ── Failure Screen ─────────────────────────────────────────────────────────────
function FailureScreen({ onRetry }) {
  const navigate = useNavigate();
  return (
    <div className="text-center animate-slide-up">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-danger-100 mb-4">
        <XCircle className="h-10 w-10 text-danger-500" />
      </div>
      <h2 className="text-2xl font-bold text-neutral-900">Payment failed</h2>
      <p className="text-neutral-500 mt-2 mb-8">Your payment was not completed. Your room lock is still active — you can retry.</p>
      <div className="flex gap-3 justify-center">
        <Button variant="outline" onClick={() => navigate('/my-bookings')}>View bookings</Button>
        <Button icon={<RefreshCw className="h-4 w-4" />} onClick={onRetry}>Retry payment</Button>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function Step3Payment() {
  const { propertyId } = useParams();
  const navigate = useNavigate();
  const { profile } = useAuth();

  // UI state: idle | processing | success | failed
  const [paymentState, setPaymentState] = useState('idle');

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

  const handlePayNow = async () => {
    setPaymentState('processing');

    // ── Integration note ──────────────────────────────────────────────────
    // In production, this is where you:
    // 1. Call the `create-order` Edge Function to get a Razorpay order_id
    // 2. Initialise window.Razorpay({ key, amount, currency, order_id, ... })
    // 3. On handler.open() success: webhook flips booking to CONFIRMED (never client)
    // 4. On handler.open() failure: set paymentState to 'failed'
    // ─────────────────────────────────────────────────────────────────────
    // Mock: simulate a 1.5s delay then succeed
    await new Promise((r) => setTimeout(r, 1500));
    // To test failure: setPaymentState('failed');
    setPaymentState('success');
    sessionStorage.removeItem('booking_draft');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {paymentState !== 'success' && paymentState !== 'failed' && (
        <StepIndicator current={3} />
      )}

      {paymentState === 'success' && (
        <SuccessScreen draft={{ ...draft, resident_name: draft.resident_name ?? profile?.full_name }} property={property} room={room} />
      )}

      {paymentState === 'failed' && (
        <FailureScreen onRetry={() => setPaymentState('idle')} />
      )}

      {(paymentState === 'idle' || paymentState === 'processing') && (
        <>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-neutral-900">Complete payment</h1>
            <p className="text-neutral-500 text-sm mt-1">Secure checkout via Razorpay</p>
          </div>

          {/* Order summary */}
          <Card className="mb-5">
            <h3 className="font-semibold text-neutral-900 mb-3">Order summary</h3>
            <div className="flex items-center justify-between text-sm text-neutral-600 mb-2">
              <span>{property.name} — Room #{room.room_number}</span>
            </div>
            <div className="border-t border-neutral-200 pt-3 flex justify-between font-bold text-base">
              <span className="text-neutral-900">Total</span>
              <span className="text-primary-700">₹{(draft.totalAmount ?? room.monthly_rent).toLocaleString('en-IN')}</span>
            </div>
          </Card>

          {/* Razorpay UI shell */}
          <Card className="mb-6 border-2 border-dashed border-neutral-200">
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-neutral-100 mb-4">
                <CreditCard className="h-8 w-8 text-neutral-400" />
              </div>
              <h3 className="font-semibold text-neutral-800 mb-2">Razorpay Checkout</h3>
              <p className="text-sm text-neutral-500 max-w-xs mx-auto mb-4">
                Clicking "Pay now" opens the Razorpay payment modal. Supports UPI, cards, netbanking, and wallets.
              </p>
              <div className="flex items-center justify-center gap-4 text-xs text-neutral-400">
                <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-success-500" /> 256-bit SSL</span>
                <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-success-500" /> PCI-DSS compliant</span>
              </div>
            </div>
          </Card>

          {/* Supported payment icons */}
          <div className="flex items-center justify-center gap-4 mb-6 opacity-60">
            {['💳 Card', '🏦 UPI', '🏛️ Net Banking', '👜 Wallet'].map((m) => (
              <span key={m} className="text-xs text-neutral-500">{m}</span>
            ))}
          </div>

          <Button
            id="razorpay-pay-btn"
            fullWidth
            size="xl"
            loading={paymentState === 'processing'}
            icon={paymentState !== 'processing' ? <CreditCard className="h-5 w-5" /> : null}
            onClick={handlePayNow}
          >
            {paymentState === 'processing' ? 'Opening payment…' : `Pay ₹${(draft.totalAmount ?? room.monthly_rent).toLocaleString('en-IN')}`}
          </Button>

          <p className="text-center text-xs text-neutral-400 mt-3 flex items-center justify-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5" />
            Secured by Razorpay · Booking confirmed only after payment succeeds
          </p>
        </>
      )}
    </div>
  );
}
