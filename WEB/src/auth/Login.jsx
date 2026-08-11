import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from './useAuth.jsx';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Logo from '../components/ui/Logo.jsx';

export default function Login() {
  const { signIn, signInWithMagicLink } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('password'); // 'password' | 'magic'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [magicSent, setMagicSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (mode === 'password') {
      const { error: err } = await signIn({ email, password });
      if (err) { setError(err.message); setLoading(false); return; }
      navigate('/');
    } else {
      const { error: err } = await signInWithMagicLink({ email });
      if (err) { setError(err.message); setLoading(false); return; }
      setMagicSent(true);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8 flex flex-col items-center">
          <Link to="/" className="inline-block mb-3">
            <Logo size="lg" showText={false} />
          </Link>
          <h1 className="text-2xl font-bold text-neutral-900">Welcome back</h1>
          <p className="text-neutral-500 mt-1 text-sm">Sign in to GMIT Residentia</p>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-neutral-100 p-8">
          {/* Mode toggle */}
          <div className="flex rounded-xl bg-neutral-100 p-1 mb-6">
            <button
              onClick={() => { setMode('password'); setError(''); setMagicSent(false); }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'password' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'}`}
            >
              Password
            </button>
            <button
              onClick={() => { setMode('magic'); setError(''); }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'magic' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'}`}
            >
              Magic Link
            </button>
          </div>

          {magicSent ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">📧</div>
              <h3 className="font-semibold text-neutral-900 text-lg mb-2">Check your email</h3>
              <p className="text-sm text-neutral-500">We've sent a magic link to <strong>{email}</strong>. Click the link to sign in.</p>
              <Button variant="ghost" size="sm" className="mt-4" onClick={() => setMagicSent(false)}>Use a different email</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@student.gmit.edu"
                required
                leftIcon={<Mail className="h-4 w-4" />}
                id="login-email"
              />

              {mode === 'password' && (
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  leftIcon={<Lock className="h-4 w-4" />}
                  rightElement={
                    <button type="button" onClick={() => setShowPassword((s) => !s)} className="text-neutral-400 hover:text-neutral-600">
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  }
                  id="login-password"
                />
              )}

              {error && (
                <div className="bg-danger-50 border border-danger-200 rounded-xl px-4 py-3 text-sm text-danger-700">
                  {error}
                </div>
              )}

              <Button type="submit" fullWidth loading={loading} size="lg" iconRight={<ArrowRight className="h-4 w-4" />}>
                {mode === 'password' ? 'Sign in' : 'Send magic link'}
              </Button>
            </form>
          )}
        </div>

        <p className="text-center mt-5 text-sm text-neutral-500">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary-700 font-medium hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
