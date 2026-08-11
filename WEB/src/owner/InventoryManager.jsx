import { useState } from 'react';
import { TrendingUp, Package, UtensilsCrossed, Plus, Pencil, Trash2, Upload, X, BedDouble, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '../auth/useAuth.jsx';
import { mockProperties, getRoomsByProperty } from '../lib/mockData';
import { AvailabilityBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Modal from '../components/ui/Modal';
import Card from '../components/ui/Card';
import Sidebar from '../components/layout/Sidebar';
import { Skeleton } from '../components/ui/Skeleton';

const ownerSidebarItems = [
  { to: '/owner/dashboard', label: 'Dashboard', icon: TrendingUp },
  { to: '/owner/inventory', label: 'Inventory', icon: Package },
  { to: '/owner/mess-menu', label: 'Mess Menu', icon: UtensilsCrossed },
];

const EMPTY_ROOM = {
  property_id: '',
  room_number: '',
  room_type: 'double',
  capacity: 2,
  monthly_rent: '',
  floor: 1,
  status: 'available',
};

export default function InventoryManager() {
  const { profile } = useAuth();
  const [loading] = useState(false);
  const [expandedProp, setExpandedProp] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editRoom, setEditRoom] = useState(null); // null = add, object = edit
  const [form, setForm] = useState(EMPTY_ROOM);
  const [formErrors, setFormErrors] = useState({});
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [rooms, setRooms] = useState(() => {
    // Load all mock rooms into local state (simulates Supabase CRUD)
    return getRoomsByProperty('prop-001')
      .concat(getRoomsByProperty('prop-002'))
      .concat(getRoomsByProperty('prop-003'))
      .concat(getRoomsByProperty('prop-006'));
  });

  const ownerId = profile?.id ?? 'u-003';
  const ownerProps = mockProperties.filter((p) => p.owner_id === ownerId);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const openAdd = (propertyId) => {
    setEditRoom(null);
    setForm({ ...EMPTY_ROOM, property_id: propertyId });
    setFormErrors({});
    setShowModal(true);
  };

  const openEdit = (room) => {
    setEditRoom(room);
    setForm({ ...room });
    setFormErrors({});
    setShowModal(true);
  };

  const validate = () => {
    const e = {};
    if (!form.room_number) e.room_number = 'Required';
    if (!form.monthly_rent || form.monthly_rent <= 0) e.monthly_rent = 'Enter a valid rent';
    if (!form.capacity || form.capacity < 1) e.capacity = 'Min 1';
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setFormErrors(e); return; }

    if (editRoom) {
      setRooms((prev) => prev.map((r) => r.id === editRoom.id ? { ...r, ...form } : r));
    } else {
      const newRoom = {
        ...form,
        id: `room-new-${Date.now()}`,
        occupied_count: 0,
        monthly_rent: Number(form.monthly_rent),
        capacity: Number(form.capacity),
        floor: Number(form.floor),
      };
      setRooms((prev) => [...prev, newRoom]);
    }
    setShowModal(false);
  };

  const handleDelete = (roomId) => {
    setRooms((prev) => prev.filter((r) => r.id !== roomId));
    setDeleteConfirm(null);
  };

  const getRoomsForProp = (propId) => rooms.filter((r) => r.property_id === propId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex gap-8">
        <div className="hidden lg:block">
          <Sidebar items={ownerSidebarItems} title="Owner Portal" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-neutral-900">Inventory manager</h1>
            <p className="text-neutral-500 text-sm mt-1">Add, edit, or remove rooms across your properties</p>
          </div>

          {ownerProps.length === 0 ? (
            <div className="py-24 text-center bg-white rounded-2xl border border-neutral-100">
              <div className="text-5xl mb-4">🏠</div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">No properties yet</h3>
              <p className="text-sm text-neutral-500 mb-6">Contact admin to get your property listed.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {ownerProps.map((prop) => {
                const propRooms = getRoomsForProp(prop.id);
                const isExpanded = expandedProp === prop.id;
                const available = propRooms.filter((r) => r.status === 'available').length;

                return (
                  <Card key={prop.id} className="!p-0 overflow-hidden">
                    {/* Property header */}
                    <button
                      className="w-full flex items-center justify-between px-6 py-4 hover:bg-neutral-50 transition-colors"
                      onClick={() => setExpandedProp(isExpanded ? null : prop.id)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                          <img src={prop.photos[0]} alt={prop.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-neutral-900">{prop.name}</p>
                          <p className="text-xs text-neutral-500 mt-0.5">{propRooms.length} rooms · {available} available</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button
                          size="sm"
                          variant="primary"
                          icon={<Plus className="h-3.5 w-3.5" />}
                          onClick={(e) => { e.stopPropagation(); openAdd(prop.id); }}
                        >
                          Add room
                        </Button>
                        {isExpanded ? <ChevronUp className="h-5 w-5 text-neutral-400" /> : <ChevronDown className="h-5 w-5 text-neutral-400" />}
                      </div>
                    </button>

                    {/* Rooms table */}
                    {isExpanded && (
                      <div className="border-t border-neutral-100">
                        {loading ? (
                          <div className="p-4 space-y-2">
                            {[1,2,3].map((i) => <Skeleton key={i} className="h-12" />)}
                          </div>
                        ) : propRooms.length === 0 ? (
                          <div className="py-10 text-center">
                            <BedDouble className="h-8 w-8 text-neutral-300 mx-auto mb-2" />
                            <p className="text-sm text-neutral-500">No rooms yet. Click "Add room" to get started.</p>
                          </div>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead className="bg-neutral-50">
                                <tr>
                                  {['Room #', 'Type', 'Floor', 'Capacity', 'Occupied', 'Rent/mo', 'Status', 'Actions'].map((h) => (
                                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-neutral-100">
                                {propRooms.map((room) => (
                                  <tr key={room.id} className="hover:bg-neutral-50 transition-colors">
                                    <td className="px-4 py-3 font-bold text-neutral-900">#{room.room_number}</td>
                                    <td className="px-4 py-3 text-neutral-600 capitalize">{room.room_type}</td>
                                    <td className="px-4 py-3 text-neutral-600">{room.floor}</td>
                                    <td className="px-4 py-3 text-neutral-600">{room.capacity}</td>
                                    <td className="px-4 py-3 text-neutral-600">{room.occupied_count}</td>
                                    <td className="px-4 py-3 font-semibold text-neutral-900">₹{room.monthly_rent.toLocaleString('en-IN')}</td>
                                    <td className="px-4 py-3"><AvailabilityBadge status={room.status} /></td>
                                    <td className="px-4 py-3">
                                      <div className="flex gap-1.5">
                                        <button
                                          onClick={() => openEdit(room)}
                                          className="p-1.5 rounded-lg hover:bg-primary-50 text-neutral-400 hover:text-primary-600 transition-colors"
                                          title="Edit room"
                                        >
                                          <Pencil className="h-4 w-4" />
                                        </button>
                                        <button
                                          onClick={() => setDeleteConfirm(room.id)}
                                          className="p-1.5 rounded-lg hover:bg-danger-50 text-neutral-400 hover:text-danger-600 transition-colors"
                                          title="Delete room"
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editRoom ? `Edit Room #${editRoom.room_number}` : 'Add new room'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleSave}>
              {editRoom ? 'Save changes' : 'Add room'}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input id="inv-room-number" label="Room number" value={form.room_number} onChange={set('room_number')} placeholder="101, A2, S-01…" required error={formErrors.room_number} />
            <Input id="inv-floor" label="Floor" type="number" value={form.floor} onChange={set('floor')} min={0} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Select id="inv-room-type" label="Room type" value={form.room_type} onChange={set('room_type')}
              options={[{ value: 'single', label: 'Single' }, { value: 'double', label: 'Double' }, { value: 'triple', label: 'Triple' }]}
              placeholder={null}
            />
            <Input id="inv-capacity" label="Capacity (beds)" type="number" value={form.capacity} onChange={set('capacity')} min={1} max={6} required error={formErrors.capacity} />
          </div>
          <Input id="inv-rent" label="Monthly rent (₹)" type="number" value={form.monthly_rent} onChange={set('monthly_rent')} placeholder="5000" required error={formErrors.monthly_rent} />
          <Select id="inv-status" label="Status" value={form.status} onChange={set('status')}
            options={[{ value: 'available', label: 'Available' }, { value: 'occupied', label: 'Occupied' }, { value: 'maintenance', label: 'Maintenance' }]}
            placeholder={null}
          />

          {/* Image upload placeholder */}
          <div>
            <p className="text-sm font-medium text-neutral-700 mb-2">Room photos</p>
            <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-neutral-300 rounded-xl cursor-pointer hover:border-primary-400 hover:bg-primary-50 transition-colors group">
              <Upload className="h-6 w-6 text-neutral-400 group-hover:text-primary-500 mb-2" />
              <span className="text-sm text-neutral-500 group-hover:text-primary-600">Click to upload photos</span>
              <span className="text-xs text-neutral-400 mt-0.5">PNG, JPG up to 5MB each</span>
              <input type="file" className="hidden" accept="image/*" multiple
                onChange={() => {
                  // TODO: upload to Supabase Storage and store URL in room.photos[]
                }}
              />
            </label>
            <p className="text-xs text-neutral-400 mt-1.5 flex items-center gap-1">
              <Upload className="h-3 w-3" />
              Images will upload to Supabase Storage when backend is connected
            </p>
          </div>
        </div>
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete room"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="danger" onClick={() => handleDelete(deleteConfirm)}>Delete</Button>
          </>
        }
      >
        <div className="text-center py-2">
          <Trash2 className="h-10 w-10 text-danger-400 mx-auto mb-3" />
          <p className="text-neutral-700">Are you sure you want to delete this room? This action cannot be undone.</p>
        </div>
      </Modal>
    </div>
  );
}
