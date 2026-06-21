import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';

// ─── Logo ─────────────────────────────────────────────────────────────────────
const Logo = () => (
  <div className="flex items-center justify-center gap-3 mb-8">
    <div className="relative">
      <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-600/40">
        <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
          <path d="M7 14L14 8L21 14L14 20L7 14Z" fill="white" fillOpacity="0.9" />
          <circle cx="14" cy="14" r="3" fill="white" />
        </svg>
      </div>
      <div className="absolute -inset-1 rounded-xl bg-brand-500/30 blur-sm -z-10" />
    </div>
    <div>
      <p className="text-white font-bold text-lg leading-tight tracking-tight">TenantManager</p>
      <p className="text-brand-400 text-[10px] font-semibold tracking-[0.2em] uppercase">Pro Platform</p>
    </div>
  </div>
);

// ─── Background Orbs ──────────────────────────────────────────────────────────
const BgOrbs = () => (
  <>
    <div className="absolute top-1/4 -right-32 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-violet-500/15 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
  </>
);

// ─── Input Field ──────────────────────────────────────────────────────────────
const AuthInput = ({ label, type, value, onChange, placeholder, disabled, required, autoFocus }) => (
  <div>
    <label className="auth-label">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
      autoFocus={autoFocus}
      className="auth-input"
    />
  </div>
);

// ─── Register Page ────────────────────────────────────────────────────────────
const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    companyName: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const update = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    try {
      const response = await API.post('/auth/register', formData);
      console.log('Registration successful:', response.data.message);
      navigate('/login', {
        state: { message: 'Registration successful! Please log in with your credentials.' },
      });
    } catch (err) {
      if (err.response?.status === 409) {
        setError('Email or username already in use');
      } else if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Registration failed. Please try again.');
      }
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <BgOrbs />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <div className="relative z-10 w-full max-w-md mx-4">
        <Logo />

        <div className="auth-card">
          <div className="text-center mb-7">
            <h1 className="text-white text-2xl font-bold tracking-tight">Create your workspace</h1>
            <p className="text-slate-400 text-sm mt-1.5">Set up your company's SaaS environment in seconds</p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 flex items-center gap-2.5 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <p className="text-red-400 text-sm font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Company Name */}
            <AuthInput
              label="Company Name"
              type="text"
              value={formData.companyName}
              onChange={update('companyName')}
              placeholder="Acme Corporation"
              disabled={loading}
              required
              autoFocus
            />

            {/* Two-column: Username + Email */}
            <div className="grid grid-cols-2 gap-3">
              <AuthInput
                label="Username"
                type="text"
                value={formData.username}
                onChange={update('username')}
                placeholder="admin_user"
                disabled={loading}
                required
              />
              <AuthInput
                label="Email"
                type="email"
                value={formData.email}
                onChange={update('email')}
                placeholder="you@acme.com"
                disabled={loading}
                required
              />
            </div>

            {/* Password */}
            <AuthInput
              label="Password (min. 6 characters)"
              type="password"
              value={formData.password}
              onChange={update('password')}
              placeholder="••••••••"
              disabled={loading}
              required
            />

            {/* Password strength hint */}
            {formData.password.length > 0 && (
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      formData.password.length >= level * 3
                        ? level <= 1 ? 'bg-red-500'
                          : level <= 2 ? 'bg-amber-500'
                          : level <= 3 ? 'bg-blue-500'
                          : 'bg-emerald-500'
                        : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>
            )}

            <div className="pt-1">
              <button
                type="submit"
                disabled={loading}
                className="auth-btn"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeOpacity="0.3"/>
                      <path d="M21 12a9 9 0 00-9-9" />
                    </svg>
                    Creating workspace...
                  </span>
                ) : (
                  'Register Company'
                )}
              </button>
            </div>
          </form>

          {/* Terms */}
          <p className="mt-4 text-slate-500 text-xs text-center leading-relaxed">
            By registering, you agree to our{' '}
            <span className="text-brand-400 cursor-pointer hover:text-brand-300">Terms of Service</span>
            {' '}and{' '}
            <span className="text-brand-400 cursor-pointer hover:text-brand-300">Privacy Policy</span>
          </p>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-slate-400 text-sm">
              Already have a workspace?{' '}
              <Link to="/login" className="text-brand-400 hover:text-brand-300 font-semibold transition-colors duration-150">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-slate-600 text-xs mt-6">
          Secured with enterprise-grade encryption
        </p>
      </div>
    </div>
  );
};

export default Register;
