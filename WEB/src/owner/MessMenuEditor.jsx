import { useState } from 'react';
import { Save, TrendingUp, Package, UtensilsCrossed, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '../auth/useAuth.jsx';
import { mockProperties, getMessMenuByProperty, DAYS_OF_WEEK, MEAL_TYPES } from '../lib/mockData';
import Button from '../components/ui/Button';
import Sidebar from '../components/layout/Sidebar';
import { useToast } from '../components/ui/Toast';

const ownerSidebarItems = [
  { to: '/owner/dashboard', label: 'Dashboard', icon: TrendingUp },
  { to: '/owner/inventory', label: 'Inventory', icon: Package },
  { to: '/owner/mess-menu', label: 'Mess Menu', icon: UtensilsCrossed },
];

const MEAL_ICONS = { breakfast: '🌅', lunch: '☀️', snacks: '🫖', dinner: '🌙' };
const MEAL_COLORS = {
  breakfast: 'bg-amber-50 border-amber-200',
  lunch: 'bg-orange-50 border-orange-200',
  snacks: 'bg-lime-50 border-lime-200',
  dinner: 'bg-indigo-50 border-indigo-200',
};

// Convert mess_menu[] into a 2D dict: menu[dayIndex][mealType] = 'item1, item2, …'
function menuToGrid(menuItems) {
  const grid = {};
  DAYS_OF_WEEK.forEach((_, d) => {
    grid[d] = {};
    MEAL_TYPES.forEach((m) => { grid[d][m] = ''; });
  });
  menuItems.forEach(({ day_of_week, meal_type, items }) => {
    if (grid[day_of_week]) grid[day_of_week][meal_type] = items.join(', ');
  });
  return grid;
}

// Convert grid back to mess_menu[] shape
function gridToMenu(grid, propertyId) {
  const result = [];
  DAYS_OF_WEEK.forEach((_, d) => {
    MEAL_TYPES.forEach((meal) => {
      const raw = grid[d]?.[meal] ?? '';
      result.push({
        property_id: propertyId,
        day_of_week: d,
        meal_type: meal,
        items: raw.split(',').map((s) => s.trim()).filter(Boolean),
      });
    });
  });
  return result;
}

export default function MessMenuEditor() {
  const { profile } = useAuth();
  const toast = useToast();
  const ownerId = profile?.id ?? 'u-003';
  const ownerProps = mockProperties.filter((p) => p.owner_id === ownerId);

  const [selectedPropId, setSelectedPropId] = useState(ownerProps[0]?.id ?? '');
  const [saving, setSaving] = useState(null); // dayIndex being saved, or 'all'

  // Local grid state keyed by propId → day → meal → string
  const [grids, setGrids] = useState(() => {
    const init = {};
    ownerProps.forEach((p) => {
      init[p.id] = menuToGrid(getMessMenuByProperty(p.id));
    });
    return init;
  });

  const grid = grids[selectedPropId] ?? {};

  const updateCell = (day, meal, value) => {
    setGrids((g) => ({
      ...g,
      [selectedPropId]: {
        ...g[selectedPropId],
        [day]: { ...g[selectedPropId][day], [meal]: value },
      },
    }));
  };

  const saveDay = async (dayIndex) => {
    setSaving(dayIndex);
    // TODO: upsert to Supabase: gridToMenu(grid, selectedPropId).filter(m => m.day_of_week === dayIndex)
    await new Promise((r) => setTimeout(r, 600));
    setSaving(null);
    toast({ type: 'success', title: 'Saved!', message: `${DAYS_OF_WEEK[dayIndex]}'s menu has been updated.` });
  };

  const saveAll = async () => {
    setSaving('all');
    // TODO: upsert all: gridToMenu(grid, selectedPropId)
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(null);
    toast({ type: 'success', title: 'All saved!', message: 'Full weekly mess menu updated.' });
  };

  if (ownerProps.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-neutral-500">
        <AlertCircle className="h-12 w-12 mx-auto mb-4 text-neutral-300" />
        <p className="font-semibold text-neutral-700">No properties found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex gap-8">
        <div className="hidden lg:block">
          <Sidebar items={ownerSidebarItems} title="Owner Portal" />
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
            <div>
              <h1 className="text-2xl font-bold text-neutral-900">Mess menu editor</h1>
              <p className="text-neutral-500 text-sm mt-1">Set the weekly menu: breakfast, lunch, snacks, and dinner per day.</p>
            </div>
            <Button
              size="sm"
              loading={saving === 'all'}
              icon={<Save className="h-4 w-4" />}
              onClick={saveAll}
            >
              Save full week
            </Button>
          </div>

          {/* Property selector */}
          {ownerProps.length > 1 && (
            <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
              {ownerProps.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPropId(p.id)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedPropId === p.id
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          )}

          {/* Tips */}
          <div className="mb-6 bg-info-50 border border-info-200 rounded-xl px-4 py-3 text-sm text-info-700 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>Enter food items separated by commas (e.g., <em>Idli, Sambhar, Chutney, Tea</em>). Each cell auto-trims and splits on save.</span>
          </div>

          {/* Weekly grid */}
          <div className="space-y-6">
            {DAYS_OF_WEEK.map((day, d) => (
              <div key={d} className="bg-white rounded-2xl shadow-card border border-neutral-100 overflow-hidden">
                {/* Day header */}
                <div className="flex items-center justify-between px-5 py-3.5 bg-neutral-50 border-b border-neutral-100">
                  <h3 className="font-semibold text-neutral-900">{day}</h3>
                  <Button
                    variant="secondary"
                    size="sm"
                    loading={saving === d}
                    icon={saving === d ? null : <Check className="h-3.5 w-3.5" />}
                    onClick={() => saveDay(d)}
                  >
                    Save {day.slice(0, 3)}
                  </Button>
                </div>

                {/* Meal cells */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-neutral-100">
                  {MEAL_TYPES.map((meal) => (
                    <div key={meal} className={`p-4 ${MEAL_COLORS[meal]}`}>
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="text-base">{MEAL_ICONS[meal]}</span>
                        <label
                          htmlFor={`menu-${d}-${meal}`}
                          className="text-xs font-bold uppercase tracking-wider text-neutral-600 capitalize"
                        >
                          {meal}
                        </label>
                      </div>
                      <textarea
                        id={`menu-${d}-${meal}`}
                        rows={3}
                        value={grid[d]?.[meal] ?? ''}
                        onChange={(e) => updateCell(d, meal, e.target.value)}
                        placeholder={`e.g. Idli, Sambhar, Tea`}
                        className="w-full text-sm text-neutral-800 bg-white/70 border border-white/80 rounded-xl px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-primary-400 focus:bg-white placeholder:text-neutral-400 transition-all"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom save */}
          <div className="mt-8 flex justify-end">
            <Button
              size="lg"
              loading={saving === 'all'}
              icon={<Save className="h-5 w-5" />}
              onClick={saveAll}
            >
              Save full week
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
