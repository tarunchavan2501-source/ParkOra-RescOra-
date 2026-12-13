import React from 'react';
import {
  Home as HomeIcon,
  Brain,
  Car,
  BarChart2,
  Search,
  MapPin,
  RefreshCw,
  Sun,
  Moon,
  CheckCircle2,
  Zap,
  CreditCard,
  Map,
  List,
  X,
  Ticket,
  Compass,
  LocateFixed,
  ArrowUpRight,
  Rocket,
  Building2,
  
  Sparkles,
  LogIn,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import UserProfileDropdown from './UserProfileDropdown';
import PlatformSwitcher from './PlatformSwitcher';

export default function Navbar({
  darkMode,
  setDarkMode,
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  activeFilter,
  setActiveFilter,
  searchRadius,
  setSearchRadius,
  searchCoords,
  onSearchNearby,
  onRefresh,
  loading,
  mobileView,
  setMobileView,
  passesCount = 0,
  onOpenPasses,
  userLocation,
  onLocateMe,
  locatingUser,
  onOpenJudgeTour,
  onOpenHostModal,
}) {
  const { language, toggleLanguage, t } = useLanguage();

  const filterOptions = [
    { id: 'all', label: t('search.all_spots', 'All Spots'), icon: Car },
    { id: 'available', label: t('search.plenty_space', 'Plenty of Space'), icon: CheckCircle2 },
    { id: 'ev', label: t('search.ev_charging', 'EV Charging'), icon: Zap },
    { id: 'cheap', label: t('search.under_20', 'Under ₹20/hr'), icon: CreditCard },
  ];

  const { requireAuth, isAuthenticated, user, openAuthModal } = useAuth();

  const handlePassesClick = () => {
    requireAuth(onOpenPasses, 'passes');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white dark:bg-dark-card border-b border-slate-200/80 dark:border-dark-border shadow-xs">

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">

        {/* Brand Logo & SIH Tag */}
        <div
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none shrink-0 group"
          onClick={() => setActiveTab('home')}
        >
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden shadow-md ring-1 ring-slate-700/50 dark:ring-white/20 bg-slate-950 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
            <img
              src={import.meta.env.BASE_URL + 'parkora-logo.png'}
              alt="Parkora Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
                PARKORA
              </span>
              <span className="hidden xs:inline-flex px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                SIH 2026
              </span>
            </div>
            <span className="text-[10px] font-medium text-slate-400 hidden sm:block -mt-0.5">
              Smart Parking AI
            </span>
          </div>
        </div>

        {/* Modern Cybernetic Platform Switcher with Quantum Teleport Animation */}
        <PlatformSwitcher currentPlatform="parking" />

        {/* Center: Navigation Tabs for Parking */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-dark-bg p-1 rounded-xl border border-slate-200/60 dark:border-dark-border text-xs font-semibold">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3 sm:px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'home'
              ? 'bg-white dark:bg-dark-card text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <HomeIcon className="w-3.5 h-3.5" />
            <span>{t('nav.home', 'Home')}</span>
          </button>

          <button
            onClick={() => setActiveTab('ai')}
            className={`px-3 sm:px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'ai'
              ? 'bg-white dark:bg-dark-card text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <Brain className="w-3.5 h-3.5 text-primary" />
            <span>{t('nav.ai', 'AI Prediction')}</span>
          </button>

          <button
            onClick={() => setActiveTab('finder')}
            className={`px-3 sm:px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'finder'
              ? 'bg-white dark:bg-dark-card text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <Car className="w-3.5 h-3.5 text-emerald-500" />
            <span>{t('nav.finder', 'Parking Finder')}</span>
          </button>

          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg transition-all cursor-pointer ${activeTab === 'dashboard'
              ? 'bg-white dark:bg-dark-card text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            <BarChart2 className="w-3.5 h-3.5 text-amber-500" />
            <span>{t('nav.dashboard', 'City Insights')}</span>
          </button>

          
          {onOpenHostModal && (
            <button
              onClick={onOpenHostModal}
              className="px-3 sm:px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer text-emerald-700 dark:text-emerald-400 font-bold hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-800"
              title="List your private parking space or driveway"
            >
              <Building2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>List Space</span>
              <span className="text-[9px] font-black uppercase bg-emerald-500 text-white px-1.5 py-0.2 rounded-full tracking-wider">
                Earn
              </span>
            </button>
          )}
        </nav>

        {/* Right Actions - Desktop (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Switcher Pill (EN | हिं) */}
          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-dark-bg hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold transition-all cursor-pointer border border-slate-200/60 dark:border-dark-border flex items-center gap-1 shadow-2xs hover:scale-105"
            title={language === 'en' ? "हिंदी में बदलें (Switch to Hindi)" : "Switch to English"}
          >
            <span className={`transition-colors ${language === 'en' ? 'text-primary font-black' : 'text-slate-400'}`}>
              EN
            </span>
            <span className="text-slate-300 dark:text-slate-600 text-[10px]">|</span>
            <span className={`transition-colors ${language === 'hi' ? 'text-primary font-black' : 'text-slate-400'}`}>
              हिं
            </span>
          </button>

          {/* My Passes Button (Protected) */}
          <button
            onClick={handlePassesClick}
            className="relative px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-dark-bg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold items-center gap-1.5 transition-colors cursor-pointer border border-slate-200/60 dark:border-dark-border flex hover:scale-105"
          >
            <Ticket className="w-3.5 h-3.5 text-primary" />
            <span>{t('nav.passes', 'My Passes')}</span>
            {passesCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-primary text-white text-[9px] font-black flex items-center justify-center">
                {passesCount}
              </span>
            )}
          </button>

          {/* Theme Switcher */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-slate-100 dark:bg-dark-bg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer border border-slate-200/60 dark:border-dark-border hover:scale-105"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
          </button>

          {/* User Profile Avatar / Log In Dropdown */}
          <UserProfileDropdown onOpenPasses={handlePassesClick} passesCount={passesCount} onOpenHostModal={onOpenHostModal} />
        </div>

        {/* Right Actions - Mobile Compact (< md): Log In / Profile + Theme Toggle */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          
          <UserProfileDropdown onOpenHostModal={onOpenHostModal} onOpenPasses={handlePassesClick} passesCount={passesCount} />
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-1.5 sm:p-2 rounded-xl bg-slate-100 dark:bg-dark-bg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-dark-border active:scale-95 transition-transform"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
          </button>
        </div>
      </div>

      {/* Mobile Evaluator & Feature Bar (< md): Ensures all tools from Image 2 are accessible on mobile */}
      <div className="md:hidden border-t border-slate-200/80 dark:border-dark-border/80 bg-slate-50/95 dark:bg-dark-card/90 backdrop-blur-md px-2.5 py-1.5 flex items-center gap-2 overflow-x-auto no-scrollbar shadow-2xs">
        {/* Language Switcher Pill (EN | हिं) */}
        <button
          type="button"
          onClick={toggleLanguage}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-dark-bg text-xs font-bold border border-slate-200 dark:border-dark-border whitespace-nowrap shrink-0 shadow-2xs active:scale-95 transition-all"
        >
          <span className={language === 'en' ? 'text-primary font-black' : 'text-slate-400'}>EN</span>
          <span className="text-slate-300 dark:text-slate-600 text-[10px]">|</span>
          <span className={language === 'hi' ? 'text-primary font-black' : 'text-slate-400'}>हिं</span>
        </button>

        {/* My Passes Button */}
        <button
          type="button"
          onClick={handlePassesClick}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-dark-bg text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-dark-border whitespace-nowrap shrink-0 shadow-2xs active:scale-95 transition-all"
        >
          <Ticket className="w-3.5 h-3.5 text-primary" />
          <span>{t('nav.passes', 'My Passes')}</span>
          {passesCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-primary text-white text-[9px] font-black flex items-center justify-center">
              {passesCount}
            </span>
          )}
        </button>

        {/* Mobile Dedicated Log In / Profile Action */}
        {!isAuthenticated ? (
          <button
            type="button"
            onClick={() => openAuthModal('login')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold whitespace-nowrap shrink-0 shadow-xs active:scale-95 transition-all"
            title="Log In to ParkWise / Parkora"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Log In</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handlePassesClick}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold whitespace-nowrap shrink-0 shadow-2xs active:scale-95 transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{user?.name || 'My Account'}</span>
          </button>
        )}
      </div>

      {/* Secondary Bar for Parking Finder: Search input + Quick Filter Pills */}
      {activeTab === 'finder' && (
        <div className="border-t border-slate-100 dark:border-dark-border/60 bg-slate-50/70 dark:bg-dark-bg/60">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">

            {/* Row 1 on mobile: Search Input + Pinned Mobile Map/List Toggle */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('search.placeholder', 'Search area (e.g. FC Road, Hinjewadi, Wakad)...')}
                  className="w-full pl-10 pr-8 py-2 sm:py-1.5 min-h-[42px] sm:min-h-0 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl sm:rounded-full text-base sm:text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* GPS Locate Me Button */}
              {onLocateMe && (
                <button
                  onClick={onLocateMe}
                  className={`p-1.5 sm:px-2.5 sm:py-1 rounded-xl sm:rounded-full border flex items-center gap-1.5 transition-all cursor-pointer shrink-0 shadow-2xs ${locatingUser
                    ? 'bg-blue-600 text-white border-blue-600 animate-pulse'
                    : userLocation
                      ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-300 dark:border-blue-800 font-bold'
                      : 'bg-white dark:bg-dark-card text-slate-600 dark:text-slate-300 border-slate-200 dark:border-dark-border hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  title="Detect my current location"
                >
                  <LocateFixed className={`w-3.5 h-3.5 ${locatingUser ? 'animate-spin text-white' : 'text-blue-500'}`} />
                  <span className="hidden md:inline text-xs font-semibold">{t('search.near_me', 'Near Me')}</span>
                </button>
              )}

              {/* Mobile Map/List Toggle (Pinned prominently on mobile) */}
              <div className="flex sm:hidden rounded-xl bg-white dark:bg-dark-card p-1 border border-slate-200 dark:border-dark-border shrink-0 shadow-2xs">
                <button
                  onClick={() => setMobileView('map')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${mobileView === 'map'
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  <Map className="w-3.5 h-3.5" />
                  <span>{t('nav.map', 'Map')}</span>
                </button>
                <button
                  onClick={() => setMobileView('list')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${mobileView === 'list'
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>{t('nav.list', 'List')}</span>
                </button>
              </div>
            </div>

            {/* Row 2: Single Scrollable Row with Radius Pill, Filters, and Hotspots */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs pb-1 pt-0.5">
              {/* Compact Radius Slider Pill */}
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-dark-card border border-slate-200 dark:border-dark-border text-[11px] font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                <Compass className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="font-mono text-primary font-black min-w-[34px]">{searchRadius}km</span>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="0.5"
                  value={searchRadius}
                  onChange={(e) => {
                    const r = parseFloat(e.target.value);
                    if (setSearchRadius) setSearchRadius(r);
                    if (onSearchNearby) {
                      onSearchNearby(searchCoords?.lat || 18.5285, searchCoords?.lng || 73.8743, r);
                    }
                  }}
                  className="w-14 sm:w-20 accent-primary cursor-pointer h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none"
                  title={`${t('search.radius', 'Radius')}: ${searchRadius} km`}
                />
              </div>

              <div className="h-3.5 w-px bg-slate-200 dark:bg-dark-border shrink-0" />

              {/* Filter Pills */}
              {filterOptions.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveFilter(id)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap cursor-pointer border shrink-0 transition-colors ${activeFilter === id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white font-bold'
                    : 'bg-white dark:bg-dark-card text-slate-600 dark:text-slate-300 border-slate-200 dark:border-dark-border hover:bg-slate-100 font-medium'
                    }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{label}</span>
                </button>
              ))}

              <div className="h-3.5 w-px bg-slate-200 dark:bg-dark-border shrink-0" />

              {/* Hotspot Presets in same row */}
              {[
                { label: 'FC Road', query: 'FC Road', lat: 18.5273, lng: 73.8415 },
                { label: 'Station', query: 'Station', lat: 18.5285, lng: 73.8743 },
                { label: 'Hinjewadi', query: 'Hinjewadi', lat: 18.5912, lng: 73.7389 },
                { label: 'Wakad', query: 'Wakad', lat: 18.5987, lng: 73.7656 },
                { label: 'Akurdi', query: 'Akurdi', lat: 18.6498, lng: 73.7712 },
                { label: 'Nigdi', query: 'Nigdi', lat: 18.6579, lng: 73.7725 },
                { label: 'Talegaon', query: 'Talegaon', lat: 18.7297, lng: 73.6767 },
              ].map((spot) => (
                <button
                  key={spot.label}
                  onClick={() => {
                    setSearchQuery(spot.query);
                    if (onSearchNearby) onSearchNearby(spot.lat, spot.lng, searchRadius);
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer border shrink-0 transition-colors ${searchQuery.toLowerCase().includes(spot.query.toLowerCase())
                    ? 'bg-primary text-white border-primary shadow-xs'
                    : 'bg-slate-100 dark:bg-dark-card text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-dark-border hover:bg-slate-200'
                    }`}
                >
                  {spot.label}
                </button>
              ))}

              {/* Refresh */}
              <button
                onClick={onRefresh}
                className="p-1.5 rounded-full bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0"
                title="Refresh spots"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-primary' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
