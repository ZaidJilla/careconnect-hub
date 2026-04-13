import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const MOCK_CREDENTIALS = {
  patient:  { email: 'patient@care.com',  password: 'demo123' },
  provider: { email: 'provider@care.com', password: 'demo123' },
  admin:    { email: 'admin@care.com',    password: 'demo123' },
};

const ROLE_HOME = {
  patient:  '/patient/dashboard',
  provider: '/provider/dashboard',
  admin:    '/admin/dashboard',
};

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [role, setRole]       = useState('patient');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  function autofill(selectedRole) {
    setRole(selectedRole);
    setEmail(MOCK_CREDENTIALS[selectedRole].email);
    setPassword(MOCK_CREDENTIALS[selectedRole].password);
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate a brief async auth check
    await new Promise((r) => setTimeout(r, 400));

    const creds = MOCK_CREDENTIALS[role];
    if (email === creds.email && password === creds.password) {
      login(email, role);
      navigate(ROLE_HOME[role], { replace: true });
    } else {
      setError('Invalid email or password for the selected role.');
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      {/* Brand header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <svg className="w-9 h-9 text-[#0EA5E9]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span className="text-3xl font-bold text-[#0F172A] tracking-tight">
            CareConnect <span className="text-[#0EA5E9]">Hub</span>
          </span>
        </div>
        <p className="text-slate-500 text-sm">Connecting patients with the care they need</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
        <h2 className="text-xl font-semibold text-[#0F172A] mb-6">Sign in to your account</h2>

        {/* Quick-fill role pills */}
        <div className="flex gap-2 mb-6">
          {['patient', 'provider', 'admin'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => autofill(r)}
              className={`flex-1 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                role === r
                  ? 'bg-[#0EA5E9] text-white border-[#0EA5E9]'
                  : 'bg-white text-slate-500 border-slate-200 hover:border-[#0EA5E9] hover:text-[#0EA5E9]'
              }`}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role dropdown */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => { setRole(e.target.value); setError(''); }}
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent"
            >
              <option value="patient">Patient</option>
              <option value="provider">Provider</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder={MOCK_CREDENTIALS[role].email}
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder="••••••••"
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0EA5E9] hover:bg-sky-600 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        {/* Demo hint */}
        <p className="mt-5 text-xs text-slate-400 text-center">
          Demo — click a role pill above to auto-fill credentials
        </p>
      </div>
    </div>
  );
}
