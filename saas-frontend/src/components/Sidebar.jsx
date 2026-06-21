import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// ─── SVG Icon Set ────────────────────────────────────────────────────────────
const Icons = {
  Logo: () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect width="28" height="28" rx="8" fill="#4f46e5" />
      <path d="M7 14L14 8L21 14L14 20L7 14Z" fill="white" fillOpacity="0.9" />
      <circle cx="14" cy="14" r="3" fill="white" />
    </svg>
  ),
  Dashboard: ({ active }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? '#a5b4fc' : '#94a3b8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Projects: ({ active }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? '#a5b4fc' : '#94a3b8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
    </svg>
  ),
  Teams: ({ active }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? '#a5b4fc' : '#94a3b8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  Documents: ({ active }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? '#a5b4fc' : '#94a3b8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  Reports: ({ active }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? '#a5b4fc' : '#94a3b8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  Settings: ({ active }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? '#a5b4fc' : '#94a3b8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
  Logout: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
  Building: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
    </svg>
  ),
  User: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
};

const navItems = [
  { name: 'Dashboard', path: '/dashboard', Icon: Icons.Dashboard },
  { name: 'Projects', path: '/dashboard', Icon: Icons.Projects },
  { name: 'Teams', path: '#', Icon: Icons.Teams },
  { name: 'Documents', path: '#', Icon: Icons.Documents },
  { name: 'Reports', path: '#', Icon: Icons.Reports },
];

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user, tenantId } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Derive display name from tenantId e.g. "acme-corp" → "Acme Corp"
  const tenantDisplay = tenantId
    ? tenantId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : 'Your Workspace';

  const userInitial = user?.username ? user.username[0].toUpperCase() : 'A';

  return (
    <aside className="fixed inset-y-0 left-0 w-60 bg-slate-900 flex flex-col z-30 select-none">
      {/* ── Brand ── */}
      <div className="px-4 py-5 flex items-center gap-3 border-b border-white/5">
        <Icons.Logo />
        <div>
          <p className="text-white font-bold text-sm leading-tight">TenantManager</p>
          <p className="text-brand-400 text-[10px] font-semibold tracking-widest uppercase">Pro</p>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 pt-1 pb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
          Main Menu
        </p>
        {navItems.map(({ name, path, Icon }) => {
          const isActive = location.pathname === path && path !== '#';
          return (
            <Link
              key={name}
              to={path === '#' ? location.pathname : path}
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon active={isActive} />
              <span>{name}</span>
              {name === 'Teams' && (
                <span className="ml-auto text-[10px] bg-brand-600/30 text-brand-400 font-semibold px-1.5 py-0.5 rounded-full">
                  Soon
                </span>
              )}
            </Link>
          );
        })}

        <div className="pt-4">
          <p className="px-3 pt-1 pb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
            System
          </p>
          <Link to="#" className="sidebar-nav-item">
            <Icons.Settings active={false} />
            <span>Settings</span>
          </Link>
        </div>
      </nav>

      {/* ── Tenant Info ── */}
      <div className="px-3 py-3 border-t border-white/5 space-y-1">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg">
          <div className="w-7 h-7 rounded-md bg-brand-600/20 border border-brand-500/30 flex items-center justify-center flex-shrink-0">
            <Icons.Building />
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-semibold truncate">{tenantDisplay}</p>
            <p className="text-slate-500 text-[10px] truncate font-mono">{tenantId || 'tenant'}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-indigo-700 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">{userInitial}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-white text-xs font-medium truncate">{user?.username || 'User'}</p>
            <p className="text-slate-500 text-[10px]">Administrator</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-slate-400
                     hover:bg-red-500/10 hover:text-red-400 transition-all duration-150 group"
        >
          <Icons.Logout />
          <span className="text-xs font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;