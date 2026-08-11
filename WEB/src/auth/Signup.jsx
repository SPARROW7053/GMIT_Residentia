import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import { useAuth } from './useAuth.jsx';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Logo from '../components/ui/Logo.jsx';

export default function Signup() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: '', email: '', password: '', confirmPassword: '',
    role: 'student', gender: '', phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.'); return;
    }
    setLoading(true);
    const { error: err } = await signUp(form);
    if (err) { setError(err.message); setLoading(false); return; }
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-surface-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 flex flex-col items-center">
          <Link to="/" className="inline-block mb-3">
            <Logo size="lg" showText={false} />
          </Link>
          <h1 className="text-2xl font-bold text-neutral-900">Create your account</h1>
          <p className="text-neutral-500 mt-1 text-sm">Join GMIT Residentia</p>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-neutral-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full name" value={form.full_name} onChange={set('full_name')} placeholder="Your full name" required leftIcon={<User className="h-4 w-4" />} id="signup-name" />
            <Input label="Email address" type="email" value={form.email} onChange={set('email')} placeholder="you@student.gmit.edu" required leftIcon={<Mail className="h-4 w-4" />} id="signup-email" />
            <Input label="Phone number" type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" leftIcon={<Phone className="h-4 w-4" />} id="signup-phone" />
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="I am a"
                value={form.role}
                onChange={set('role')}
                required
                id="signup-role"
                options={[
                  { value: 'student', label: 'Student' },
                  { value: 'owner', label: 'Property Owner' },
                ]}
                placeholder={null}
              />
              <Select
                label="Gender"
                value={form.gender}
                onChange={set('gender')}
                id="signup-gender"
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                  { value: 'other', label: 'Other' },
                ]}
              />
            </div>
            <Input label="Password" type="password" value={form.password} onChange={set('password')} placeholder="Min. 8 characters" required leftIcon={<Lock className="h-4 w-4" />} id="signup-password" />
            <Input label="Confirm password" type="password" value={form.confirmPassword} onChange={set('confirmPassword')} placeholder="Repeat password" required leftIcon={<Lock className="h-4 w-4" />} id="signup-confirm-password" error={form.confirmPassword && form.password !== form.confirmPassword ? 'Passwords do not match' : ''} />

            {error && (
              <div className="bg-danger-50 border border-danger-200 rounded-xl px-4 py-3 text-sm text-danger-700">{error}</div>
            )}

            <Button type="submit" fullWidth loading={loading} size="lg" iconRight={<ArrowRight className="h-4 w-4" />} className="mt-2">
              Create account
            </Button>
          </form>
        </div>

        <p className="text-center mt-5 text-sm text-neutral-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-700 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
