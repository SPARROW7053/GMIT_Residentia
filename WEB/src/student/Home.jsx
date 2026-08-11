import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Wallet, Users, Star, CheckCircle, ArrowRight, ChevronRight, Building2, Wifi, Utensils, Shield } from 'lucide-react';
import { mockProperties } from '../lib/mockData';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { PropertyCardSkeleton } from '../components/ui/Skeleton';

// ── Property Card ─────────────────────────────────────────────────────────────
function PropertyCard({ property }) {
  const navigate = useNavigate();
  const availabilityColor = property.avg_rating >= 4.5 ? 'success' : property.avg_rating >= 4 ? 'primary' : 'neutral';

  return (
    <div
      className="bg-white rounded-2xl shadow-card border border-neutral-100 overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
      onClick={() => navigate(`/properties/${property.id}`)}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={property.photos[0]}
          alt={property.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        {property.is_verified && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-white/95 backdrop-blur-sm rounded-full px-2.5 py-1 shadow-sm">
            <CheckCircle className="h-3.5 w-3.5 text-success-600" />
            <span className="text-xs font-semibold text-success-700">Verified</span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge
            color={property.gender_allowed === 'male' ? 'info' : property.gender_allowed === 'female' ? 'warning' : 'neutral'}
          >
            {property.gender_allowed === 'any' ? 'Co-ed' : property.gender_allowed === 'male' ? '♂ Boys' : '♀ Girls'}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/95 backdrop-blur-sm rounded-full px-2.5 py-1">
          <MapPin className="h-3 w-3 text-primary-600" />
          <span className="text-xs font-medium text-neutral-700">{property.distance_from_college}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-neutral-900 text-base leading-snug truncate">{property.name}</h3>
        <div className="flex items-center justify-between gap-2 mt-0.5">
          <p className="text-xs text-neutral-500 truncate flex-1">{property.address}</p>
          <a
            href={property.google_maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.name + ' ' + property.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-[11px] font-semibold text-primary-700 hover:text-primary-900 bg-primary-50 px-2 py-0.5 rounded border border-primary-200 hover:bg-primary-100 transition-colors shrink-0"
          >
            📍 Map ↗
          </a>
        </div>

        {/* Amenity pills */}
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {property.amenities.slice(0, 4).map((a) => (
            <span key={a} className="text-xs bg-surface-100 text-neutral-600 px-2 py-0.5 rounded-full border border-surface-300">{a}</span>
          ))}
          {property.amenities.length > 4 && (
            <span className="text-xs text-neutral-400 px-2 py-0.5">+{property.amenities.length - 4}</span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-neutral-100">
          <div>
            <span className="text-xs text-neutral-400">Starts from</span>
            <p className="font-bold text-neutral-900 text-base">₹{property.monthly_rent_min.toLocaleString('en-IN')}<span className="text-xs font-normal text-neutral-500">/mo</span></p>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-primary-400 text-primary-400" />
            <span className="font-semibold text-neutral-800">{property.avg_rating}</span>
            <span className="text-neutral-400 text-xs">({property.total_reviews})</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ icon, value, label }) {
  return (
    <div className="text-center">
      <div className="text-3xl mb-1">{icon}</div>
      <div className="text-2xl font-bold text-neutral-900">{value}</div>
      <div className="text-sm text-neutral-500">{label}</div>
    </div>
  );
}

// ── Feature Item ──────────────────────────────────────────────────────────────
function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
        <Icon className="h-5 w-5 text-primary-700" />
      </div>
      <div>
        <h4 className="font-semibold text-neutral-900 text-sm">{title}</h4>
        <p className="text-sm text-neutral-500 mt-0.5">{desc}</p>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function Home() {
  const navigate = useNavigate();
  const [loading] = useState(false); // Set to true to see skeleton state

  // Search filters
  const [search, setSearch] = useState('');
  const [budget, setBudget] = useState('');
  const [gender, setGender] = useState('');
  const [maxDistance, setMaxDistance] = useState('');

  const filtered = useMemo(() => {
    let props = mockProperties;
    if (search) props = props.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.city.toLowerCase().includes(search.toLowerCase()) ||
      (p.area && p.area.toLowerCase().includes(search.toLowerCase())) ||
      p.address.toLowerCase().includes(search.toLowerCase())
    );
    if (budget) props = props.filter((p) => p.monthly_rent_min <= parseInt(budget));
    if (gender && gender !== 'any') props = props.filter((p) => p.gender_allowed === gender || p.gender_allowed === 'any');
    if (maxDistance) props = props.filter((p) => p.distance_km <= parseFloat(maxDistance));
    return props;
  }, [search, budget, gender, maxDistance]);

  const featured = mockProperties.slice(0, 6);
  const isEmpty = filtered.length === 0;

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-primary-900 text-white">
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        </div>
        {/* Glow */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
            <span className="w-2 h-2 bg-success-400 rounded-full animate-pulse" />
            <span className="text-white/90">Verified Hostels, PGs & Mess near GMIT Campus</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-balance">
            Find Your Student Home
            <span className="block bg-gradient-to-r from-primary-300 to-primary-500 bg-clip-text text-transparent mt-1">
              Near GMIT Kolkata
            </span>
          </h1>
          <p className="mt-5 text-lg text-white/70 max-w-xl mx-auto text-balance">
            Designed for GMIT students shifting to Baruipur & Balarampur. Filter accommodations by distance range from campus.
          </p>

          {/* Search bar */}
          <div className="mt-10 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col md:flex-row gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                <input
                  id="home-search"
                  type="text"
                  placeholder="Search by PG name, area (Baruipur, Sonarpur)…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-neutral-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 placeholder:text-neutral-400"
                />
              </div>

              <div className="flex flex-wrap sm:flex-nowrap gap-2">
                {/* Distance Filter Dropdown */}
                <div className="relative flex-1 sm:flex-none">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-600" />
                  <select
                    id="home-distance"
                    value={maxDistance}
                    onChange={(e) => setMaxDistance(e.target.value)}
                    className="w-full sm:w-auto pl-9 pr-8 py-3 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 bg-primary-50/50 focus:outline-none focus:ring-2 focus:ring-primary-400 appearance-none cursor-pointer"
                  >
                    <option value="">Distance from GMIT</option>
                    <option value="0.5">🚶 &le; 0.5 km (Walking)</option>
                    <option value="1.5">🚲 &le; 1.5 km (5-10 min)</option>
                    <option value="3.0">🛵 &le; 3.0 km (Short ride)</option>
                    <option value="5.0">🚌 &le; 5.0 km</option>
                    <option value="10.0">🌐 &le; 10 km radius</option>
                  </select>
                </div>

                {/* Budget */}
                <div className="relative flex-1 sm:flex-none">
                  <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                  <select
                    id="home-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full sm:w-auto pl-9 pr-8 py-3 border border-neutral-200 rounded-xl text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-400 appearance-none cursor-pointer"
                  >
                    <option value="">Any budget</option>
                    <option value="4000">Under ₹4,000</option>
                    <option value="6000">Under ₹6,000</option>
                    <option value="8000">Under ₹8,000</option>
                    <option value="12000">Under ₹12,000</option>
                  </select>
                </div>

                {/* Gender */}
                <div className="relative flex-1 sm:flex-none">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                  <select
                    id="home-gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full sm:w-auto pl-9 pr-8 py-3 border border-neutral-200 rounded-xl text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-400 appearance-none cursor-pointer"
                  >
                    <option value="">Any gender</option>
                    <option value="male">Boys only</option>
                    <option value="female">Girls only</option>
                    <option value="any">Co-ed</option>
                  </select>
                </div>

                <Button
                  onClick={() => navigate(`/listings?q=${search}&dist=${maxDistance}&budget=${budget}&gender=${gender}`)}
                  size="md"
                  className="px-6 whitespace-nowrap"
                >
                  <Search className="h-4 w-4" />
                  <span>Search</span>
                </Button>
              </div>
            </div>

            {/* Quick Distance Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
              <span className="text-white/70 font-medium">Quick Distance Filter:</span>
              {[
                { label: '🚶 Walking (< 0.5 km)', val: '0.5' },
                { label: '🚲 Under 1.5 km', val: '1.5' },
                { label: '🛵 Under 3 km', val: '3.0' },
                { label: '♂ Boys PG', val: '', genderVal: 'male' },
                { label: '♀ Girls Hostel', val: '', genderVal: 'female' },
              ].map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (chip.val !== undefined) setMaxDistance(chip.val);
                    if (chip.genderVal !== undefined) setGender(chip.genderVal);
                  }}
                  className={`px-3 py-1 rounded-full border transition-all ${
                    (chip.val && maxDistance === chip.val) || (chip.genderVal && gender === chip.genderVal)
                      ? 'bg-primary-500 text-white border-primary-400 font-semibold shadow-xs'
                      : 'bg-white/10 text-white/90 border-white/20 hover:bg-white/20'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 0C1440 0 1200 40 720 40C240 40 0 0 0 0L0 60Z" fill="#fdfaf5" />
          </svg>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────────── */}
      <section className="bg-surface-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard icon="🏠" value="200+" label="Listed properties" />
            <StatCard icon="✅" value="150+" label="Verified listings" />
            <StatCard icon="👨‍🎓" value="1,200+" label="Happy students" />
            <StatCard icon="⭐" value="4.5" label="Average rating" />
          </div>
        </div>
      </section>

      {/* ── Featured Listings ─────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">Featured listings</h2>
            <p className="text-neutral-500 text-sm mt-1">Top-rated properties near GMIT campus</p>
          </div>
          <Button variant="outline" size="sm" iconRight={<ChevronRight className="h-4 w-4" />} onClick={() => navigate('/listings')}>
            View all
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <PropertyCardSkeleton key={i} />)}
          </div>
        ) : search || budget || gender ? (
          // Search results
          filtered.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">No properties found</h3>
              <p className="text-neutral-500 text-sm mb-5">Try adjusting your filters or browse all listings.</p>
              <Button variant="outline" onClick={() => { setSearch(''); setBudget(''); setGender(''); }}>Clear filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => <PropertyCard key={p.id} property={p} />)}
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>
        )}
      </section>

      {/* ── Why Residentia ───────────────────────────────────────────────── */}
      <section className="bg-white border-y border-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-neutral-900">Why students love Residentia</h2>
            <p className="text-neutral-500 mt-2 max-w-lg mx-auto">Everything you need to find and book a home near campus, without the hassle.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <Feature icon={CheckCircle} title="Verified listings only" desc="Every property is physically verified by our team before it goes live." />
            <Feature icon={Shield} title="Secure payments" desc="Powered by Razorpay. Your money is safe until the booking is confirmed." />
            <Feature icon={Wifi} title="Real-time availability" desc="Live room availability so you never book an already-taken room." />
            <Feature icon={Utensils} title="Mess menu preview" desc="See the full weekly mess menu before you decide — no surprises." />
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl px-8 py-12 text-center text-white relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          <div className="relative">
            <Building2 className="h-12 w-12 mx-auto mb-4 text-primary-200" />
            <h2 className="text-2xl font-bold mb-3">Ready to find your place?</h2>
            <p className="text-primary-100 mb-7 max-w-md mx-auto">Browse all verified hostels and PGs near GMIT and book your room in under 10 minutes.</p>
            <Button
              variant="secondary"
              size="lg"
              iconRight={<ArrowRight className="h-5 w-5" />}
              onClick={() => navigate('/listings')}
            >
              Browse all listings
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
