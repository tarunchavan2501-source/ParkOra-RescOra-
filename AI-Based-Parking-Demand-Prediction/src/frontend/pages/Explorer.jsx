import React, { useState } from 'react';
import {
  AlertCircle,
  Building2,
  MapPin,
  Clock,
  Sparkles,
  Compass,
  LocateFixed,
} from 'lucide-react';
import MapView from '../components/MapView';
import LotCard from '../components/LotCard';
import DemandChart from '../components/DemandChart';
import CostEstimator from '../components/CostEstimator';
import MobileBottomSheet from '../components/MobileBottomSheet';
import { useLanguage } from '../context/LanguageContext';

export default function Explorer({
  parkingLots,
  onOpenHostModal,
  selectedLot,
  setSelectedLot,
  onOpenReserve,
  searchCoords,
  searchRadius,
  setSearchRadius,
  darkMode,
  searchQuery,
  setSearchQuery,
  activeFilter,
  mobileView,
  onSearchNearby,
  userLocation,
  onLocateMe,
  locatingUser,
}) {
  const { t } = useLanguage();
  const [showAiModal, setShowAiModal] = useState(false);
  const [tappedLot, setTappedLot] = useState(null);

  // Landmark Presets for 1-tap fast navigation (desktop)
  const presets = [
    { label: 'FC Road', query: 'FC Road', lat: 18.5273, lng: 73.8415 },
    { label: 'Pune Station', query: 'Station', lat: 18.5285, lng: 73.8743 },
    { label: 'Hinjewadi IT', query: 'Hinjewadi', lat: 18.5912, lng: 73.7389 },
    { label: 'Wakad', query: 'Wakad', lat: 18.5987, lng: 73.7656 },
    { label: 'Akurdi', query: 'Akurdi', lat: 18.6498, lng: 73.7712 },
    { label: 'Nigdi', query: 'Nigdi', lat: 18.6579, lng: 73.7725 },
    { label: 'Talegaon', query: 'Talegaon', lat: 18.7297, lng: 73.6767 },
    { label: 'Phoenix Mall', query: 'Phoenix', lat: 18.5679, lng: 73.9143 },
  ];

  // Filter lots based on query and active filter
  const filteredLots = parkingLots.filter((lot) => {
    const matchesSearch = lot.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (activeFilter === 'available') {
      const occupancy = ((lot.total_slots - lot.available_slots) / lot.total_slots) * 100;
      return occupancy < 70;
    }
    if (activeFilter === 'ev') {
      return lot.total_slots >= 150;
    }
    if (activeFilter === 'cheap') {
      return lot.price_per_hour <= 20;
    }
    return true;
  });

  const handlePredictClick = (lot) => {
    setSelectedLot(lot);
    setShowAiModal(true);
  };

  const handlePresetSelect = (preset) => {
    if (setSearchQuery) setSearchQuery(preset.query);
    if (onSearchNearby) onSearchNearby(preset.lat, preset.lng, searchRadius);
  };

  return (
    <div className="w-full space-y-2 sm:space-y-3.5">

      {/* Private Parking Host Monetization Banner */}
      {onOpenHostModal && (
        <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 dark:from-emerald-900 dark:via-teal-900 dark:to-emerald-950 rounded-2xl p-3.5 text-white shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-emerald-500/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20">
              <Building2 className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-sm tracking-tight text-white">
                  Have a Private Parking Spot, Society Bay or Driveway?
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-emerald-950 font-black text-[9px] uppercase tracking-wider">
                  Host & Earn
                </span>
              </div>
              <p className="text-xs text-emerald-100/90 pt-0.5">
                List your space in 60 seconds with AI dynamic surge pricing & earn ₹15,000–₹45,000/month.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenHostModal}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 font-black text-xs whitespace-nowrap shadow-sm active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
          >
            <Building2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>+ List Your Space</span>
          </button>
        </div>
      )}


      {/* Desktop-only Hotspots & Radius Toolbar (Hidden on mobile to eliminate clutter) */}
      <div className="hidden md:flex flex-wrap items-center justify-between gap-2.5 pb-1 text-xs">
        {/* Hotspots Presets */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {/* Live GPS Near Me Button */}
          {onLocateMe && (
            <button
              onClick={onLocateMe}
              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1 border shrink-0 ${userLocation
                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                : 'bg-white dark:bg-dark-card text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60 hover:bg-blue-50 dark:hover:bg-blue-950/40'
                }`}
              title="Detect my current location"
            >
              <LocateFixed className={`w-3 h-3 ${locatingUser ? 'animate-spin' : ''}`} />
              <span>{t('search.near_me', 'Near Me')}</span>
            </button>
          )}

          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-0.5 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-primary" />
            <span>{t('search.hotspots', 'Hotspots:')}</span>
          </span>
          {presets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => handlePresetSelect(preset)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${searchQuery.toLowerCase().includes(preset.query.toLowerCase())
                ? 'bg-primary text-white border-primary shadow-xs'
                : 'bg-white dark:bg-dark-card text-slate-600 dark:text-slate-300 border-slate-200 dark:border-dark-border hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Search Radius Scrolling Slider Bar */}
        <div className="flex items-center gap-2.5 bg-white dark:bg-dark-card px-3 py-1.5 rounded-xl border border-slate-200 dark:border-dark-border shadow-xs shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-300">
            <Compass className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>{t('search.radius', 'Radius:')}</span>
            <span className="font-mono text-primary font-black px-1.5 py-0.5 rounded bg-primary/10 text-xs min-w-[46px] text-center">
              {searchRadius} km
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-slate-400 font-mono">1km</span>
            <input
              type="range"
              min="1"
              max="20"
              step="0.5"
              value={searchRadius}
              onChange={(e) => {
                const r = parseFloat(e.target.value);
                if (setSearchRadius) setSearchRadius(r);
                if (onSearchNearby) onSearchNearby(searchCoords?.lat || 18.5285, searchCoords?.lng || 73.8743, r);
              }}
              className="w-28 sm:w-36 accent-primary cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none"
              title={`Drag to adjust search radius: ${searchRadius} km`}
            />
            <span className="text-[10px] text-slate-400 font-mono">20km</span>
          </div>
        </div>
      </div>

      {/* 2-Pane Split View (Google Maps / Airbnb Standard) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">

        {/* Left List Pane (5 cols on Desktop) */}
        <div
          className={`lg:col-span-5 space-y-3 max-h-[calc(100vh-160px)] overflow-y-auto pr-1 ${mobileView === 'map' ? 'hidden lg:block' : 'block'
            }`}
        >
          {/* Fare Estimator Widget */}
          <CostEstimator baseRate={selectedLot?.price_per_hour || 20} />

          {/* Subtle Status Counter */}
          <div className="flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span>{filteredLots.length} {t('search.locations_found', 'locations found')}</span>
            <span>{t('search.sorted_by_avail', 'Sorted by availability')}</span>
          </div>

          {/* Cards List */}
          {filteredLots.map((lot) => (
            <LotCard
              key={lot.id}
              lot={lot}
              isSelected={selectedLot?.id === lot.id}
              onSelect={() => {
                setSelectedLot(lot);
                setTappedLot(lot);
              }}
              onPredict={() => handlePredictClick(lot)}
              onReserve={() => onOpenReserve(lot)}
            />
          ))}

          {/* Empty State */}
          {filteredLots.length === 0 && (
            <div className="p-8 text-center bg-white dark:bg-dark-card rounded-2xl border border-slate-200/80 dark:border-dark-border text-slate-500">
              <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-400" />
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {t('search.no_matches', 'No parking spots match your filter')}
              </p>
              <p className="text-xs mt-1">
                {t('search.no_matches_sub', 'Try selecting "All Spots" or clearing your search.')}
              </p>
            </div>
          )}
        </div>

        {/* Right Map Pane (7 cols on Desktop - Full Height on Mobile) */}
        <div
          className={`lg:col-span-7 h-[calc(100dvh-170px)] sm:h-[calc(100vh-210px)] min-h-[360px] sm:min-h-[560px] sticky top-20 sm:top-28 rounded-2xl overflow-hidden shadow-sm ${mobileView === 'list' ? 'hidden lg:block' : 'block'
            }`}
        >
          <MapView
            parkingLots={filteredLots}
            selectedLot={selectedLot}
            onSelectLot={(lot) => {
              setSelectedLot(lot);
              setTappedLot(lot);
            }}
            onOpenReserve={onOpenReserve}
            onOpenPredict={handlePredictClick}
            searchCoords={searchCoords}
            searchRadius={searchRadius}
            darkMode={darkMode}
            userLocation={userLocation}
            onLocateMe={onLocateMe}
            locatingUser={locatingUser}
          />

          {/* Mobile Bottom Sheet Drawer over Map — ONLY pops up when a user taps a pin */}
          {mobileView === 'map' && tappedLot && (
            <MobileBottomSheet
              lot={tappedLot}
              onOpenReserve={onOpenReserve}
              onViewDetails={() => handlePredictClick(tappedLot)}
              onClose={() => setTappedLot(null)}
            />
          )}
        </div>
      </div>

      {/* Best Times Popup Modal */}
      {showAiModal && selectedLot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-xl">
            <DemandChart lot={selectedLot} />
            <button
              onClick={() => setShowAiModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-dark-cardElevated hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer text-xs font-bold"
            >
              ✕ {t('sheet.close', 'Close')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
