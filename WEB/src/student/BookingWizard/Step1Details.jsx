import { useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Building2, Users, Calendar, User, Phone, CreditCard, FileText } from 'lucide-react';
import { getPropertyById, getRoomsByProperty, mockRooms } from '../../lib/mockData';
import { useAuth } from '../../auth/useAuth.jsx';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Card from '../../components/ui/Card';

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

export default function Step1Details() {
  const { propertyId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { profile } = useAuth();

  const property = getPropertyById(propertyId);
  const rooms = getRoomsByProperty(propertyId);
  const preselectedRoomId = params.get('roomId') ?? rooms.find((r) => r.status === 'available')?.id;
  const [selectedRoomId, setSelectedRoomId] = useState(preselectedRoomId ?? '');

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId);

  // Form state — shaped like the bookings table
  const [form, setForm] = useState({
    check_in: '',
    check_out: '',
    resident_name: profile?.full_name ?? '',
    resident_phone: profile?.phone ?? '',
    resident_gender: profile?.gender ?? '',
    id_proof_type: '',
    id_proof_number: '',
  });
  const [errors, setErrors] = useState({});

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!selectedRoomId) e.room = 'Please select a room';
    if (!form.check_in) e.check_in = 'Required';
    if (!form.check_out) e.check_out = 'Required';
    if (form.check_in && form.check_out && form.check_out <= form.check_in) e.check_out = 'Move-out must be after move-in';
    if (!form.resident_name) e.resident_name = 'Required';
    if (!form.resident_phone) e.resident_phone = 'Required';
    if (!form.id_proof_type) e.id_proof_type = 'Required';
    if (!form.id_proof_number) e.id_proof_number = 'Required';
    return e;
  };

  const handleNext = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    // Pass booking data via sessionStorage (replaced by Supabase write on integration)
    const draft = { propertyId, roomId: selectedRoomId, ...form };
    sessionStorage.setItem('booking_draft', JSON.stringify(draft));
    navigate(`/book/${propertyId}/step2`);
  };

  if (!property) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center text-neutral-500">Property not found.</div>
  );

  // Calculate duration in months
  const months = form.check_in && form.check_out
    ? Math.max(1, Math.round((new Date(form.check_out) - new Date(form.check_in)) / (1000 * 60 * 60 * 24 * 30)))
    : null;

  const estimatedTotal = months && selectedRoom ? months * selectedRoom.monthly_rent : null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <StepIndicator current={1} />

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900">Choose your room</h1>
        <p className="text-neutral-500 text-sm mt-1">{property.name} · {property.address}</p>
      </div>

      {/* Room selector */}
      <Card className="mb-6 !p-0 overflow-hidden">
        <div className="px-5 pt-5 pb-3 border-b border-neutral-100">
          <h3 className="font-semibold text-neutral-900 flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary-600" />
            Select a room
          </h3>
        </div>
        <div className="p-4 space-y-2.5">
          {rooms.filter((r) => r.status === 'available').length === 0 ? (
            <p className="text-center py-6 text-neutral-500 text-sm">No available rooms at this time.</p>
          ) : (
            rooms.filter((r) => r.status === 'available').map((room) => (
              <label
                key={room.id}
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedRoomId === room.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-neutral-200 hover:border-neutral-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="room"
                    value={room.id}
                    checked={selectedRoomId === room.id}
                    onChange={() => { setSelectedRoomId(room.id); setErrors((e) => ({ ...e, room: '' })); }}
                    className="accent-primary-600"
                  />
                  <div>
                    <p className="font-medium text-neutral-900 text-sm">Room {room.room_number} <span className="text-neutral-500 font-normal capitalize">({room.room_type})</span></p>
                    <p className="text-xs text-neutral-400">Floor {room.floor} · {room.capacity - room.occupied_count} bed{room.capacity - room.occupied_count !== 1 ? 's' : ''} free of {room.capacity}</p>
                  </div>
                </div>
                <p className="font-bold text-neutral-900 text-sm">₹{room.monthly_rent.toLocaleString('en-IN')}/mo</p>
              </label>
            ))
          )}
          {errors.room && <p className="text-sm text-danger-600">⚠ {errors.room}</p>}
        </div>
      </Card>

      {/* Duration picker */}
      <Card className="mb-6">
        <h3 className="font-semibold text-neutral-900 flex items-center gap-2 mb-4">
          <Calendar className="h-4 w-4 text-primary-600" />
          Stay duration
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <Input
            id="step1-checkin"
            label="Move-in date"
            type="date"
            value={form.check_in}
            onChange={set('check_in')}
            min={new Date().toISOString().split('T')[0]}
            required
            error={errors.check_in}
          />
          <Input
            id="step1-checkout"
            label="Move-out date"
            type="date"
            value={form.check_out}
            onChange={set('check_out')}
            min={form.check_in || new Date().toISOString().split('T')[0]}
            required
            error={errors.check_out}
          />
        </div>
        {months && selectedRoom && (
          <div className="mt-4 bg-primary-50 border border-primary-200 rounded-xl px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-primary-800">{months} month{months !== 1 ? 's' : ''} stay</span>
            <span className="font-bold text-primary-900">≈ ₹{estimatedTotal.toLocaleString('en-IN')}</span>
          </div>
        )}
      </Card>

      {/* Resident info */}
      <Card className="mb-8">
        <h3 className="font-semibold text-neutral-900 flex items-center gap-2 mb-4">
          <User className="h-4 w-4 text-primary-600" />
          Resident information
        </h3>
        <div className="space-y-4">
          <Input id="step1-name" label="Full name" value={form.resident_name} onChange={set('resident_name')} required error={errors.resident_name} placeholder="As per ID proof" leftIcon={<User className="h-4 w-4" />} />
          <Input id="step1-phone" label="Phone number" type="tel" value={form.resident_phone} onChange={set('resident_phone')} required error={errors.resident_phone} placeholder="+91 98765 43210" leftIcon={<Phone className="h-4 w-4" />} />
          <Select
            id="step1-gender"
            label="Gender"
            value={form.resident_gender}
            onChange={set('resident_gender')}
            options={[{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }, { value: 'other', label: 'Other' }]}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              id="step1-id-type"
              label="ID proof type"
              value={form.id_proof_type}
              onChange={set('id_proof_type')}
              required
              error={errors.id_proof_type}
              options={['Aadhaar Card', 'PAN Card', 'Passport', 'Voter ID', 'Driving Licence'].map((v) => ({ value: v, label: v }))}
            />
            <Input id="step1-id-number" label="ID number" value={form.id_proof_number} onChange={set('id_proof_number')} required error={errors.id_proof_number} placeholder="XXXX XXXX XXXX" leftIcon={<FileText className="h-4 w-4" />} />
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <Button variant="ghost" icon={<ChevronLeft className="h-4 w-4" />} onClick={() => navigate(`/properties/${propertyId}`)}>
          Back
        </Button>
        <Button iconRight={<ChevronRight className="h-4 w-4" />} size="lg" onClick={handleNext}>
          Continue to review
        </Button>
      </div>
    </div>
  );
}
