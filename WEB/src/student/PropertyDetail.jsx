import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, CheckCircle, ChevronLeft, ChevronRight, X, Users, Building2, Wifi, Calendar } from 'lucide-react';
import { getPropertyById, getRoomsByProperty, getMessMenuByProperty, getReviewsByProperty, AMENITY_ICONS, DAYS_OF_WEEK, MEAL_TYPES } from '../lib/mockData';
import Button from '../components/ui/Button';
import Badge, { AvailabilityBadge } from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import { Skeleton, SkeletonText } from '../components/ui/Skeleton';
import { useAuth } from '../auth/useAuth.jsx';

// ── Photo Gallery ──────────────────────────────────────────────────────────────
function Gallery({ photos, name }) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = () => setCurrent((c) => (c - 1 + photos.length) % photos.length);
  const next = () => setCurrent((c) => (c + 1) % photos.length);

  return (
    <>
      <div className="relative h-80 sm:h-96 bg-neutral-200 rounded-2xl overflow-hidden">
        <img
          src={photos[current]}
          alt={`${name} — photo ${current + 1}`}
          className="w-full h-full object-cover cursor-zoom-in"
          onClick={() => setLightbox(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

        {photos.length > 1 && (
          <>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow hover:bg-white transition-colors">
              <ChevronLeft className="h-5 w-5 text-neutral-700" />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow hover:bg-white transition-colors">
              <ChevronRight className="h-5 w-5 text-neutral-700" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {photos.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-white w-5' : 'bg-white/50'}`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
          {current + 1} / {photos.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
        {photos.map((p, i) => (
          <img
            key={i}
            src={p}
            alt={`thumb ${i + 1}`}
            onClick={() => setCurrent(i)}
            className={`h-16 w-24 object-cover rounded-xl shrink-0 cursor-pointer transition-all ${i === current ? 'ring-2 ring-primary-500 opacity-100' : 'opacity-60 hover:opacity-90'}`}
          />
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in" onClick={() => setLightbox(false)}>
          <button className="absolute top-4 right-4 text-white p-2 rounded-full bg-white/10 hover:bg-white/20">
            <X className="h-6 w-6" />
          </button>
          <img src={photos[current]} alt="" className="max-w-full max-h-[90vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
          {photos.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full p-3 text-white">
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full p-3 text-white">
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}

// ── Mess Menu Tab ──────────────────────────────────────────────────────────────
function MessMenuTab({ menu }) {
  const [selectedDay, setSelectedDay] = useState(1);
  const dayMenu = menu.filter((m) => m.day_of_week === selectedDay);

  if (menu.length === 0) return (
    <div className="py-12 text-center text-neutral-500">
      <div className="text-4xl mb-3">🍽️</div>
      <p className="font-medium">No mess menu uploaded yet</p>
      <p className="text-sm mt-1">Check back later or ask the owner.</p>
    </div>
  );

  return (
    <div>
      {/* Day tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 mb-5">
        {DAYS_OF_WEEK.map((day, i) => (
          <button
            key={i}
            onClick={() => setSelectedDay(i)}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedDay === i ? 'bg-primary-600 text-white shadow-sm' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
          >
            {day.slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {MEAL_TYPES.map((meal) => {
          const item = dayMenu.find((m) => m.meal_type === meal);
          const mealIcons = { breakfast: '🌅', lunch: '☀️', snacks: '🫖', dinner: '🌙' };
          return (
            <div key={meal} className="bg-surface-50 rounded-xl p-4 border border-surface-200">
              <div className="flex items-center gap-2 mb-2">
                <span>{mealIcons[meal]}</span>
                <span className="text-sm font-semibold text-neutral-800 capitalize">{meal}</span>
              </div>
              {item?.items?.length ? (
                <div className="flex flex-wrap gap-1.5">
                  {item.items.map((food) => (
                    <span key={food} className="text-xs bg-white border border-surface-300 text-neutral-700 px-2.5 py-0.5 rounded-full">{food}</span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-neutral-400 italic">Not available</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Review ────────────────────────────────────────────────────────────────────
function Review({ review }) {
  return (
    <div className="flex gap-3">
      <Avatar name={review.profile?.full_name} size="sm" className="shrink-0 mt-0.5" />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-neutral-900">{review.profile?.full_name}</span>
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? 'fill-primary-400 text-primary-400' : 'fill-neutral-200 text-neutral-200'}`} />
            ))}
          </div>
        </div>
        <p className="text-sm text-neutral-600 mt-1 leading-relaxed">{review.comment}</p>
        <p className="text-xs text-neutral-400 mt-1.5">
          {new Date(review.created_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
        </p>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading] = useState(false); // set true to see skeleton
  const [activeTab, setActiveTab] = useState('overview'); // overview | mess | reviews

  const property = getPropertyById(id);
  const rooms = getRoomsByProperty(id);
  const menu = getMessMenuByProperty(id);
  const reviews = getReviewsByProperty(id);
  const availableRooms = rooms.filter((r) => r.status === 'available');
  const firstAvailable = availableRooms[0];

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-8 w-2/3" />
        <SkeletonText lines={3} />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">🏚️</div>
        <h2 className="text-xl font-bold text-neutral-900 mb-2">Property not found</h2>
        <p className="text-neutral-500 mb-6">This property may have been removed or the link is incorrect.</p>
        <Button onClick={() => navigate('/listings')}>Browse all listings</Button>
      </div>
    );
  }

  const genderLabel = property.gender_allowed === 'any' ? 'Co-ed' : property.gender_allowed === 'male' ? 'Boys only' : 'Girls only';
  const genderColor = property.gender_allowed === 'male' ? 'info' : property.gender_allowed === 'female' ? 'warning' : 'neutral';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-800 mb-5 transition-colors">
        <ChevronLeft className="h-4 w-4" />
        Back to listings
      </button>

      <div className="lg:flex lg:gap-8">
        {/* Left column */}
        <div className="flex-1 min-w-0">
          <Gallery photos={property.photos} name={property.name} />

          {/* Title + badges */}
          <div className="mt-6">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl font-bold text-neutral-900">{property.name}</h1>
                  {property.is_verified && (
                    <div className="flex items-center gap-1 text-success-700 bg-success-50 border border-success-200 rounded-full px-2.5 py-0.5 text-xs font-semibold">
                      <CheckCircle className="h-3.5 w-3.5" />
                      Verified
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1.5 mt-2 text-neutral-500 text-sm flex-wrap">
                  <MapPin className="h-4 w-4 text-primary-600 shrink-0" />
                  <span>{property.address}, {property.city}</span>
                  <span className="text-neutral-300">·</span>
                  <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 text-xs">
                    {property.distance_from_college}
                  </span>
                  <a
                    href={property.google_maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.name + ' ' + property.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary-700 font-semibold hover:underline bg-primary-50 px-2 py-0.5 rounded border border-primary-200 flex items-center gap-0.5 ml-1"
                  >
                    📍 View Location on Google Maps ↗
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-1.5 bg-primary-50 rounded-xl px-4 py-2">
                <Star className="h-5 w-5 fill-primary-500 text-primary-500" />
                <span className="text-xl font-bold text-primary-700">{property.avg_rating}</span>
                <span className="text-sm text-neutral-500">({property.total_reviews} reviews)</span>
              </div>
            </div>

            <div className="flex gap-2 mt-3 flex-wrap">
              <Badge color={genderColor}>{genderLabel}</Badge>
              <Badge color="primary">₹{property.monthly_rent_min.toLocaleString('en-IN')} – ₹{property.monthly_rent_max.toLocaleString('en-IN')} / mo</Badge>
              <Badge color={availableRooms.length > 0 ? 'success' : 'danger'} dot>
                {availableRooms.length > 0 ? `${availableRooms.length} rooms available` : 'Fully occupied'}
              </Badge>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8 border-b border-neutral-200">
            <div className="flex gap-0">
              {['overview', 'mess', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-3 text-sm font-medium capitalize transition-all border-b-2 -mb-px ${
                    activeTab === tab
                      ? 'border-primary-600 text-primary-700'
                      : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                  }`}
                >
                  {tab === 'mess' ? 'Mess menu' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Campus Proximity Card */}
                <div className="bg-gradient-to-r from-primary-50 to-surface-100 rounded-2xl p-4 border border-primary-100/80 flex items-start gap-3">
                  <div className="p-2.5 bg-white rounded-xl shadow-xs text-primary-600 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-neutral-900">GMIT Campus Proximity & Location</h4>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      This property is located <strong className="text-neutral-900">{property.distance_from_college}</strong> from Gargi Memorial Institute of Technology (Balarampur, Baruipur, Kolkata).
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <a
                        href={property.google_maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.name + ' ' + property.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-white bg-primary-600 hover:bg-primary-700 px-3 py-1.5 rounded-lg transition-colors shadow-xs"
                      >
                        📍 View Exact Location on Google Maps ↗
                      </a>
                      <a
                        href="https://maps.app.goo.gl/VuRYvddhHvT6uZrK6"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-neutral-900 bg-white px-3 py-1.5 rounded-lg border border-neutral-200 hover:border-neutral-300 transition-colors shadow-xs"
                      >
                        🎓 View GMIT Campus Map ↗
                      </a>
                    </div>
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-3">Amenities</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {property.amenities.map((a) => (
                      <div key={a} className="flex items-center gap-2.5 bg-surface-50 rounded-xl px-3 py-2.5 border border-surface-200">
                        <span className="text-base">{AMENITY_ICONS[a] ?? '✓'}</span>
                        <span className="text-sm text-neutral-700">{a}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rooms */}
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-3">Room types</h3>
                  <div className="space-y-2.5">
                    {rooms.map((room) => (
                      <div key={room.id} className="flex items-center justify-between bg-white border border-neutral-200 rounded-xl px-4 py-3">
                        <div>
                          <p className="text-sm font-medium text-neutral-900">
                            Room {room.room_number} <span className="font-normal text-neutral-500 capitalize">({room.room_type})</span>
                          </p>
                          <p className="text-xs text-neutral-400 mt-0.5">
                            Floor {room.floor} · {room.occupied_count}/{room.capacity} occupied
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-neutral-900">₹{room.monthly_rent.toLocaleString('en-IN')}/mo</p>
                          <AvailabilityBadge status={room.status} size="sm" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'mess' && <MessMenuTab menu={menu} />}

            {activeTab === 'reviews' && (
              <div>
                {reviews.length === 0 ? (
                  <div className="py-12 text-center text-neutral-500">
                    <div className="text-4xl mb-3">💬</div>
                    <p className="font-medium">No reviews yet</p>
                    <p className="text-sm mt-1">Be the first to review after your stay.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {reviews.map((r) => <Review key={r.id} review={r} />)}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Booking CTA sticky card */}
        <div className="mt-8 lg:mt-0 lg:w-80 shrink-0">
          <div className="sticky top-24 bg-white rounded-2xl shadow-card-hover border border-neutral-100 p-6">
            <div className="text-center border-b border-neutral-100 pb-4 mb-4">
              <p className="text-sm text-neutral-500">Starts from</p>
              <p className="text-3xl font-extrabold text-neutral-900 mt-0.5">
                ₹{property.monthly_rent_min.toLocaleString('en-IN')}
                <span className="text-base font-normal text-neutral-500">/month</span>
              </p>
            </div>

            <div className="space-y-3 text-sm text-neutral-600 mb-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><Building2 className="h-4 w-4 text-neutral-400" />Available rooms</span>
                <span className="font-semibold text-neutral-900">{availableRooms.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><Users className="h-4 w-4 text-neutral-400" />Gender</span>
                <span className="font-semibold text-neutral-900 capitalize">{genderLabel}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><Wifi className="h-4 w-4 text-neutral-400" />WiFi</span>
                <span className="font-semibold text-neutral-900">{property.amenities.includes('WiFi') ? '✓ Included' : '✗ Not available'}</span>
              </div>
            </div>

            {availableRooms.length > 0 ? (
              <Button
                id="book-now-btn"
                fullWidth
                size="lg"
                onClick={() => {
                  if (!user) { navigate('/login'); return; }
                  navigate(`/book/${property.id}/step1?roomId=${firstAvailable.id}`);
                }}
              >
                Book now
              </Button>
            ) : (
              <Button fullWidth size="lg" disabled variant="secondary">
                Fully occupied
              </Button>
            )}

            <p className="text-xs text-center text-neutral-400 mt-3 flex items-center justify-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              10-minute room lock on booking
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
