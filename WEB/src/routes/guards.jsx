import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/useAuth.jsx';
import { FullPageSpinner } from '../components/ui/Spinner';

// ── Route guard: must be logged in ───────────────────────────────────────────
export function RequireAuth({ redirectTo = '/login' }) {
  const { user, loading } = useAuth();
  if (loading) return <FullPageSpinner />;
  if (!user) return <Navigate to={redirectTo} replace />;
  return <Outlet />;
}

// ── Route guard: must have a specific role ────────────────────────────────────
export function RequireRole({ role, redirectTo = '/' }) {
  const { profile, loading } = useAuth();
  if (loading) return <FullPageSpinner />;
  const roles = Array.isArray(role) ? role : [role];
  if (!profile || !roles.includes(profile.role)) {
    return <Navigate to={redirectTo} replace />;
  }
  return <Outlet />;
}

// ── Route guard: already authed → go home ────────────────────────────────────
export function RedirectIfAuthed({ redirectTo = '/' }) {
  const { user, loading } = useAuth();
  if (loading) return <FullPageSpinner />;
  if (user) return <Navigate to={redirectTo} replace />;
  return <Outlet />;
}
