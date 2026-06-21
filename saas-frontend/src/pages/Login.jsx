import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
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
    <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute top-3/4 left-1/3 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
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

// ─── Login Page ───────────────────────────────────────────────────────────────
const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await API.post('/auth/login', credentials);
      login(response.data);
      navigate('/dashboard');
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Invalid username or password');
      } else if (err.response?.status === 404) {
        setError('User not found');
      } else {
        setError(err.response?.data?.error || 'Login failed. Please try again.');
      }
      console.error('Login error:', err);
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
            <h1 className="text-white text-2xl font-bold tracking-tight">Welcome back</h1>
            <p className="text-slate-400 text-sm mt-1.5">Sign in to your workspace to continue</p>
          </div>

          {/* Success message from registration */}
          {location.state?.message && (
            <div className="mb-5 flex items-center gap-2.5 px-4 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <p className="text-emerald-400 text-sm font-medium">{location.state.message}</p>
            </div>
          )}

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
            <AuthInput
              label="Username"
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              placeholder="your_username"
              disabled={loading}
              required
              autoFocus
            />
            <AuthInput
              label="Password"
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              placeholder="••••••••"
              disabled={loading}
              required
            />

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
                    Signing in...
                  </span>
                ) : (
                  'Sign In to Workspace'
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-slate-400 text-sm">
              Don't have a workspace?{' '}
              <Link to="/register" className="text-brand-400 hover:text-brand-300 font-semibold transition-colors duration-150">
                Create one free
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

export default Login;
