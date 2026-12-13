import React, { useState, useRef, useEffect } from 'react';
import {
  User,
  Building2,
  LogOut,
  Ticket,
  ChevronDown,
  ShieldCheck,
  CheckCircle2,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function UserProfileDropdown({ onOpenPasses, passesCount = 0, onOpenHostModal }) {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const { t } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isAuthenticated || !user) {
    return (
      <button
        onClick={() => openAuthModal('login')}
        className="px-3 py-1.5 rounded-xl bg-primary text-white font-bold text-xs flex items-center gap-1.5 shadow-xs hover:bg-primary-hover transition-colors cursor-pointer"
        title="Log in to ParkWise"
      >
        <LogIn className="w-3.5 h-3.5" />
        <span>{t('auth.login_btn', 'Log In')}</span>
      </button>
    );
  }

  // Generate 2-letter initials
  const initials = user.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'PW';

  return (
    <div className="relative" ref={dropdownRef}>
      {/* User Avatar Button */}
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-1.5 p-1 sm:pr-2.5 rounded-full bg-slate-100 dark:bg-dark-bg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer border border-slate-200/60 dark:border-dark-border"
        title="Account Profile"
      >
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt={user.name}
            className="w-7 h-7 rounded-full object-cover border border-emerald-500/40"
          />
        ) : (
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-black text-xs flex items-center justify-center shadow-2xs">
            {initials}
          </div>
        )}
        <span className="hidden sm:inline font-bold text-xs text-slate-800 dark:text-slate-200 max-w-[90px] truncate">
          {user.name.split(' ')[0]}
        </span>
        <ChevronDown className="w-3 h-3 text-slate-400 hidden sm:block" />
      </button>

      {/* Profile Dropdown Card */}
      {dropdownOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-100 text-left">
          {/* User Info Header */}
          <div className="p-4 border-b border-slate-100 dark:border-dark-border bg-slate-50/70 dark:bg-dark-bg/60">
            <div className="flex items-center gap-3">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500/50 shadow-2xs"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-black text-sm flex items-center justify-center shadow-2xs">
                  {initials}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <h4 className="font-extrabold text-xs text-slate-900 dark:text-white truncate">
                  {user.name}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {user.email}
                </p>
                <div className="flex items-center gap-1 mt-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-3 h-3" />
                  <span>{t('auth.verified_driver', 'PMRDA Verified Citizen')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions List */}
          <div className="p-2 space-y-1">

            {/* Host Space Action */}
            {onOpenHostModal && (
              <button
                onClick={() => {
                  setDropdownOpen(false);
                  onOpenHostModal();
                }}
                className="w-full px-3 py-2 rounded-xl text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50/80 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-emerald-600" />
                  <span>List Parking Space</span>
                </div>
                <span className="text-[10px] bg-emerald-600 text-white font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  Earn
                </span>
              </button>
            )}

            <button
              onClick={() => {
                setDropdownOpen(false);
                if (onOpenPasses) onOpenPasses();
              }}
              className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-cardElevated flex items-center justify-between transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Ticket className="w-4 h-4 text-primary" />
                <span>{t('auth.my_bookings', 'My Bookings & Passes')}</span>
              </div>
              {passesCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-primary text-white text-[10px] font-bold">
                  {passesCount}
                </span>
              )}
            </button>
          </div>

          {/* Logout Action */}
          <div className="p-2 border-t border-slate-100 dark:border-dark-border/80">
            <button
              onClick={() => {
                setDropdownOpen(false);
                logout();
              }}
              className="w-full px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t('auth.logout', 'Log Out')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

