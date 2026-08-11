import { useState, useMemo } from 'react';
import { Search, Users, Filter } from 'lucide-react';
import { getAllStudents, mockProperties } from '../lib/mockData';
import { StatusBadge } from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import { Skeleton } from '../components/ui/Skeleton';

function AdminSidebar() {
  return (
    <aside className="w-60 shrink-0 hidden lg:block">
      <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3 px-3">Admin Panel</p>
      <div className="bg-primary-50 border border-primary-200 rounded-xl px-3 py-2.5 flex items-center gap-2 text-sm font-medium text-primary-700">
        <Users className="h-4 w-4" />
        Resident Directory
      </div>
    </aside>
  );
}

export default function ResidentDirectory() {
  const [loading] = useState(false);
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const students = getAllStudents();

  const filtered = useMemo(() => {
    let s = students;
    if (search) s = s.filter((st) =>
      st.full_name.toLowerCase().includes(search.toLowerCase()) ||
      st.email.toLowerCase().includes(search.toLowerCase()) ||
      st.phone?.includes(search)
    );
    if (genderFilter) s = s.filter((st) => st.gender === genderFilter);
    if (statusFilter) {
      if (statusFilter === 'active') s = s.filter((st) => st.current_booking?.status === 'CONFIRMED');
      if (statusFilter === 'inactive') s = s.filter((st) => !st.current_booking || st.current_booking.status !== 'CONFIRMED');
    }
    return s;
  }, [students, search, genderFilter, statusFilter]);

  const activeCount = students.filter((s) => s.current_booking?.status === 'CONFIRMED').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex gap-8">
        <AdminSidebar />

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-neutral-900">Resident directory</h1>
            <p className="text-neutral-500 text-sm mt-1">
              {students.length} registered students · {activeCount} currently housed
            </p>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total students', value: students.length, color: 'bg-primary-50 text-primary-700' },
              { label: 'Currently housed', value: activeCount, color: 'bg-success-50 text-success-700' },
              { label: 'Pending payment', value: students.filter((s) => s.current_booking?.status === 'PENDING').length, color: 'bg-warning-50 text-warning-700' },
              { label: 'No active booking', value: students.filter((s) => !s.current_booking || s.current_booking.status === 'FAILED').length, color: 'bg-neutral-100 text-neutral-600' },
            ].map(({ label, value, color }) => (
              <div key={label} className={`rounded-2xl p-4 ${color} flex flex-col`}>
                <span className="text-2xl font-bold">{value}</span>
                <span className="text-xs font-medium mt-1 opacity-80">{label}</span>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex gap-3 mb-5 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                id="admin-search"
                type="text"
                placeholder="Search by name, email, or phone…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-neutral-200 rounded-xl text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
              />
            </div>
            <div className="flex items-center gap-1 text-neutral-400 shrink-0">
              <Filter className="h-4 w-4" />
            </div>
            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="px-3 py-2.5 border border-neutral-200 rounded-xl text-sm text-neutral-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All genders</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2.5 border border-neutral-200 rounded-xl text-sm text-neutral-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All statuses</option>
              <option value="active">Currently housed</option>
              <option value="inactive">No active booking</option>
            </select>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-card border border-neutral-100 overflow-hidden">
            {loading ? (
              <div className="divide-y divide-neutral-100">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="flex items-center gap-4 px-5 py-4">
                    <Skeleton className="w-10 h-10 rounded-full" />
                    <div className="flex-1 space-y-1.5">
                      <Skeleton className="h-4 w-1/3" />
                      <Skeleton className="h-3 w-1/4" />
                    </div>
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-20 text-center">
                <div className="text-5xl mb-4">👤</div>
                <h3 className="font-semibold text-neutral-900 mb-2">No students found</h3>
                <p className="text-sm text-neutral-500">Try adjusting your search or filter.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-neutral-50">
                    <tr>
                      {['Student', 'Contact', 'Gender', 'Current Property', 'Room', 'Booking Status'].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filtered.map((student) => {
                      const propName = student.current_property?.name ?? '—';
                      const roomNum = student.current_booking?.room?.room_number ?? '—';
                      return (
                        <tr key={student.id} className="hover:bg-neutral-50 transition-colors">
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              <Avatar name={student.full_name} size="sm" />
                              <div>
                                <p className="font-medium text-neutral-900">{student.full_name}</p>
                                <p className="text-xs text-neutral-400 font-mono">{student.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3">
                            <p className="text-neutral-700">{student.email}</p>
                            <p className="text-xs text-neutral-400">{student.phone ?? '—'}</p>
                          </td>
                          <td className="px-5 py-3 text-neutral-600 capitalize">{student.gender ?? '—'}</td>
                          <td className="px-5 py-3">
                            <p className="text-neutral-700 max-w-[160px] truncate" title={propName}>{propName}</p>
                          </td>
                          <td className="px-5 py-3 text-neutral-600">
                            {roomNum !== '—' ? `#${roomNum}` : '—'}
                          </td>
                          <td className="px-5 py-3">
                            {student.current_booking
                              ? <StatusBadge status={student.current_booking.status} />
                              : <span className="text-xs text-neutral-400">No booking</span>
                            }
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Footer count */}
            {filtered.length > 0 && (
              <div className="px-5 py-3 border-t border-neutral-100 bg-neutral-50 text-xs text-neutral-500">
                Showing {filtered.length} of {students.length} students
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
