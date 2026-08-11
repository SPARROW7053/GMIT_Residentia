import { createContext, useContext, useState, useEffect } from 'react';
import { currentUser } from '../lib/mockData';

// ─────────────────────────────────────────────────────────────────────────────
// Auth Context — mock implementation.
// Replace all mock logic with real supabase.auth calls when wiring backend.
// The shape of `user` and `profile` must remain identical (routes.jsx reads them).
// ─────────────────────────────────────────────────────────────────────────────

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate async session restore (600ms)
    const timer = setTimeout(() => {
      // Comment these two lines to start as logged-out:
      setUser({ id: currentUser.id, email: currentUser.email });
      setProfile(currentUser);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const signIn = async ({ email, password }) => {
    // TODO: supabase.auth.signInWithPassword({ email, password })
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setUser({ id: currentUser.id, email });
    setProfile({ ...currentUser, email });
    setLoading(false);
    return { error: null };
  };

  const signInWithMagicLink = async ({ email }) => {
    // TODO: supabase.auth.signInWithOtp({ email })
    await new Promise((r) => setTimeout(r, 800));
    return { error: null };
  };

  const signUp = async ({ email, password, full_name, role, gender, phone }) => {
    // TODO: supabase.auth.signUp + profiles upsert
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    const newProfile = { id: 'u-new', email, full_name, role, gender, phone, avatar_url: null };
    setUser({ id: 'u-new', email });
    setProfile(newProfile);
    setLoading(false);
    return { error: null };
  };

  const signOut = async () => {
    // TODO: supabase.auth.signOut()
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, signInWithMagicLink, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
