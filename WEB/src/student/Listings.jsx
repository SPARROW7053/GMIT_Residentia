import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, MapPin, CheckCircle, X, Filter } from 'lucide-react';
import { mockProperties } from '../lib/mockData';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { PropertyCardSkeleton } from '../components/ui/Skeleton';
import { clsx } from 'clsx';

const AMENITY_OPTIONS = ['WiFi', 'AC', 'Mess', 'Laundry', 'CCTV', 'Gym', 'Study Room', 'Parking', 'Geyser', 'Power Backup'];

function PropertyListCard({ property }) {
  const navigate = useNavigate();
  const genderLabel = property.gender_allowed === 'any' ? 'Co-ed' : property.gender_allowed === 'male' ? '♂ Boys' : '♀ Girls';
  const genderColor = property.gender_allowed === 'male' ? 'info' : property.gender_allowed === 'female' ? 'warning' : 'neutral';

  return (
    <div
      className="bg-white rounded-2xl shadow-card border border-neutral-100 overflow-hidden group flex flex-col sm:flex-row cursor-pointer transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5"
      onClick={() => navigate(`/properties/${property.id}`)}
    >
      <div className="relative sm:w-64 h-48 sm:h-auto shrink-0 overflow-hidden">
        <img
          src={property.photos[0]}
          alt={property.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {property.is_verified && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-white/95 rounded-full px-2.5 py-1 shadow-sm">
            <CheckCircle className="h-3 w-3 text-success-600" />
            <span className="text-xs font-semibold text-success-700">Verified</span>
          </div>
        )}
      </div>

      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold text-neutral-900 text-lg">{property.name}</h3>
              <div className="flex items-center gap-1.5 mt-1 text-sm text-neutral-500">
                <MapPin className="h-3.5 w-3.5" />
                <span>{property.address}, {property.city}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0 bg-primary-50 px-2.5 py-1 rounded-xl">
              <Star className="h-4 w-4 fill-primary-500 text-primary-500" />
              <span className="font-bold text-primary-700">{property.avg_rating}</span>
              <span className="text-xs text-neutral-400">({property.total_reviews})</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {property.amenities.slice(0, 6).map((a) => (
              <span key={a} className="text-xs bg-surface-100 text-neutral-600 px-2 py-0.5 rounded-full border border-surface-300">{a}</span>
            ))}
            {property.amenities.length > 6 && (
              <span className="text-xs text-neutral-400 px-1">+{property.amenities.length - 6} more</span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-100">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge color={genderColor}>{genderLabel}</Badge>
            <span className="text-xs font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
              <MapPin className="h-3 w-3 text-emerald-600" />{property.distance_from_college}
            </span>
            <a
              href={property.google_maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.name + ' ' + property.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-semibold text-primary-700 hover:text-primary-900 bg-primary-50 px-2 py-0.5 rounded-md border border-primary-200 hover:bg-primary-100 transition-colors flex items-center gap-1"
            >
              📍 View Map ↗
            </a>
          </div>
          <div className="text-right">
            <span className="text-xs text-neutral-400">Starts from</span>
            <p className="font-bold text-neutral-900">₹{property.monthly_rent_min.toLocaleString('en-IN')}<span className="text-sm font-normal text-neutral-500">/mo</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Listings() {
  const [params] = useSearchParams();
  const [loading] = useState(false); // set true to show skeleton
  const [search, setSearch] = useState(params.get('q') ?? '');
  const [budget, setBudget] = useState(params.get('budget') ?? '');
  const [gender, setGender] = useState(params.get('gender') ?? '');
  const [maxDistance, setMaxDistance] = useState(params.get('dist') ?? '');
  const [area, setArea] = useState(params.get('area') ?? '');
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [minRating, setMinRating] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleAmenity = (a) => {
    setSelectedAmenities((prev) => prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]);
  };

  const clearFilters = () => {
    setSearch(''); setBudget(''); setGender(''); setMaxDistance(''); setArea(''); setSelectedAmenities([]); setMinRating('');
  };

  const hasFilters = search || budget || gender || maxDistance || area || selectedAmenities.length || minRating;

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
    if (area) props = props.filter((p) => p.area === area || p.address.includes(area));
    if (selectedAmenities.length) props = props.filter((p) => selectedAmenities.every((a) => p.amenities.includes(a)));
    if (minRating) props = props.filter((p) => p.avg_rating >= parseFloat(minRating));
    return props;
  }, [search, budget, gender, maxDistance, area, selectedAmenities, minRating]);

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Distance Range Filter */}
      <div className="bg-primary-50/70 p-4 rounded-xl border border-primary-100">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-bold text-neutral-900 flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-primary-600" />
            Distance from GMIT
          </h4>
          <span className="text-xs font-semibold text-primary-700 bg-white px-2 py-0.5 rounded-full border border-primary-200 shadow-xs">
            {maxDistance ? `≤ ${maxDistance} km` : 'Any range'}
          </span>
        </div>
        
        {/* Range Slider */}
        <div className="mt-3">
          <input
            type="range"
            min="0.5"
            max="10"
            step="0.5"
            value={maxDistance || 10}
            onChange={(e) => setMaxDistance(e.target.value === '10' && !maxDistance ? '' : e.target.value)}
            className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
          />
          <div className="flex justify-between text-[11px] text-neutral-500 mt-1 font-medium">
            <span>0.5 km</span>
            <span>2 km</span>
            <span>5 km</span>
            <span>10 km</span>
          </div>
        </div>

        {/* Distance Presets */}
        <div className="space-y-1.5 mt-3 pt-3 border-t border-primary-100">
          {[
            ['0.5', '🚶 Walking distance (< 0.5 km)'],
            ['1.5', '🚲 Under 1.5 km (5-10 min)'],
            ['3.0', '🛵 Under 3.0 km (Short ride)'],
            ['5.0', '🚌 Under 5.0 km'],
            ['', '🌐 All distances']
          ].map(([val, label]) => (
            <label key={val} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="distance"
                checked={maxDistance === val}
                onChange={() => setMaxDistance(val)}
                className="accent-primary-600"
              />
              <span className={`text-xs ${maxDistance === val ? 'font-semibold text-primary-800' : 'text-neutral-700 group-hover:text-neutral-900'}`}>
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Area / Locality */}
      <div>
        <h4 className="text-sm font-semibold text-neutral-800 mb-3">GMIT Campus Area</h4>
        <div className="space-y-2">
          {['Baruipur', 'Balarampur', 'Sonarpur', 'Garia'].map((a) => (
            <label key={a} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="radio" name="area" checked={area === a} onChange={() => setArea(area === a ? '' : a)} className="accent-primary-600" />
              <span className="text-sm text-neutral-700 group-hover:text-neutral-900">{a}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div>
        <h4 className="text-sm font-semibold text-neutral-800 mb-3">Max budget / month</h4>
        <div className="space-y-2">
          {[['4000', 'Under ₹4,000'], ['6000', 'Under ₹6,000'], ['8000', 'Under ₹8,000'], ['12000', 'Under ₹12,000']].map(([val, label]) => (
            <label key={val} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="radio" name="budget" checked={budget === val} onChange={() => setBudget(budget === val ? '' : val)} className="accent-primary-600" />
              <span className="text-sm text-neutral-700 group-hover:text-neutral-900">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Gender */}
      <div>
        <h4 className="text-sm font-semibold text-neutral-800 mb-3">Gender</h4>
        <div className="space-y-2">
          {[['male', '♂ Boys only'], ['female', '♀ Girls only'], ['any', 'Co-ed']].map(([val, label]) => (
            <label key={val} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="radio" name="gender" checked={gender === val} onChange={() => setGender(gender === val ? '' : val)} className="accent-primary-600" />
              <span className="text-sm text-neutral-700 group-hover:text-neutral-900">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Minimum rating */}
      <div>
        <h4 className="text-sm font-semibold text-neutral-800 mb-3">Minimum rating</h4>
        <div className="space-y-2">
          {[['4', '4★ & above'], ['4.5', '4.5★ & above']].map(([val, label]) => (
            <label key={val} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="radio" name="rating" checked={minRating === val} onChange={() => setMinRating(minRating === val ? '' : val)} className="accent-primary-600" />
              <span className="text-sm text-neutral-700 group-hover:text-neutral-900">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <h4 className="text-sm font-semibold text-neutral-800 mb-3">Amenities</h4>
        <div className="space-y-2">
          {AMENITY_OPTIONS.map((a) => (
            <label key={a} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="checkbox" checked={selectedAmenities.includes(a)} onChange={() => toggleAmenity(a)} className="accent-primary-600 rounded" />
              <span className="text-sm text-neutral-700 group-hover:text-neutral-900">{a}</span>
            </label>
          ))}
        </div>
      </div>

      {hasFilters && (
        <Button variant="ghost" size="sm" fullWidth onClick={clearFilters} icon={<X className="h-4 w-4" />}>
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900">All properties</h1>
        <p className="text-neutral-500 text-sm mt-1">
          {filtered.length} {filtered.length === 1 ? 'property' : 'properties'} found
        </p>
      </div>

      {/* Search + mobile filter toggle */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            id="listings-search"
            type="text"
            placeholder="Search properties, areas…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-neutral-200 rounded-xl text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
          />
        </div>
        <Button
          variant="secondary"
          size="md"
          icon={<Filter className="h-4 w-4" />}
          className="lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          Filters
          {hasFilters && <span className="ml-1 bg-primary-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">{[budget,gender,city,...selectedAmenities,minRating].filter(Boolean).length}</span>}
        </Button>
      </div>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <div className="hidden lg:block w-60 shrink-0">
          <div className="bg-white rounded-2xl shadow-card border border-neutral-100 p-5 sticky top-24">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2 font-semibold text-neutral-800">
                <SlidersHorizontal className="h-4 w-4 text-primary-600" />
                Filters
              </div>
              {hasFilters && (
                <button onClick={clearFilters} className="text-xs text-danger-600 hover:underline">Clear all</button>
              )}
            </div>
            <FilterSidebar />
          </div>
        </div>

        {/* Mobile sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto p-5 animate-slide-up">
              <div className="flex items-center justify-between mb-5">
                <span className="font-semibold text-neutral-900">Filters</span>
                <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-lg hover:bg-neutral-100">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterSidebar />
              <div className="mt-6">
                <Button fullWidth onClick={() => setSidebarOpen(false)}>Show {filtered.length} results</Button>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => <PropertyCardSkeleton key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-24 text-center bg-white rounded-2xl border border-neutral-100">
              <div className="text-5xl mb-4">🏚️</div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">No properties match your filters</h3>
              <p className="text-sm text-neutral-500 mb-6">Try broadening your search or removing some filters.</p>
              <Button variant="outline" onClick={clearFilters} icon={<X className="h-4 w-4" />}>Clear all filters</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((p) => <PropertyListCard key={p.id} property={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
