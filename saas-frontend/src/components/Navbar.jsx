import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
);

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const Navbar = ({ pageTitle = 'Projects Overview' }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [notif, setNotif] = useState(3);

  const userInitial = user?.username ? user.username[0].toUpperCase() : 'A';

  return (
    <header className="h-14 bg-white border-b border-slate-100 flex items-center justify-between px-6 sticky top-0 z-20 flex-shrink-0">
      {/* Left: Page Title */}
      <h1 className="text-base font-semibold text-slate-800 tracking-tight">{pageTitle}</h1>

      {/* Center: Global Search */}
      <div className="flex-1 max-w-sm mx-8 hidden md:block">
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
            <SearchIcon />
          </div>
          <input
            type="text"
            placeholder="Global search..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-700
                       placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-400
                       transition-all duration-200"
          />
          <kbd className="absolute right-3 inset-y-0 flex items-center text-[10px] font-semibold text-slate-400 pointer-events-none">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Notifications + Avatar */}
      <div className="flex items-center gap-2">
        {/* Notification Bell */}
        <button
          className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-all duration-150"
          onClick={() => setNotif(0)}
          title="Notifications"
        >
          <BellIcon />
          {notif > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-brand-600 text-white rounded-full text-[9px] font-bold flex items-center justify-center leading-none">
              {notif}
            </span>
          )}
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-slate-200 mx-1" />

        {/* User Avatar */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-indigo-700 flex items-center justify-center cursor-pointer ring-2 ring-brand-200 transition-all hover:ring-brand-400">
            <span className="text-white text-xs font-bold">{userInitial}</span>
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-semibold text-slate-800 leading-tight">{user?.username || 'Admin'}</p>
            <p className="text-[10px] text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;