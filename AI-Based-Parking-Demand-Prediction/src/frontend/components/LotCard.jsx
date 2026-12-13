import React, { useState, useEffect } from 'react';
import { Clock, Navigation, Check, Footprints, Zap, AlertTriangle, Building2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { predictDemand } from '../services/api';

export default function LotCard({ lot, isSelected, onSelect, onPredict, onReserve }) {
  const { t } = useLanguage();
  const occupancyPercent = Math.round(((lot.total_slots - lot.available_slots) / lot.total_slots) * 100);
  const [isPredictedSurge, setIsPredictedSurge] = useState(occupancyPercent >= 75);

  useEffect(() => {
    let isMounted = true;
    if (occupancyPercent >= 75) {
      setIsPredictedSurge(true);
      return;
    }
    const nextHour = (new Date().getHours() + 1) % 24;
    predictDemand(lot.id, nextHour)
      .then((res) => {
        if (isMounted && res && res.predicted_occupancy_percent >= 75) {
          setIsPredictedSurge(true);
        }
      })
      .catch(() => { });
    return () => {
      isMounted = false;
    };
  }, [lot.id, occupancyPercent]);

  // Real walking estimate (1km = ~12 mins)
  const dist = lot.distance_km !== undefined ? lot.distance_km : 0.8;
  const walkMins = Math.max(2, Math.round(dist * 12));

  let status = {
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60',
    dot: 'bg-emerald-500',
    label: t('card.status_high', 'Plenty of Bays'),
  };

  if (occupancyPercent > 85) {
    status = {
      badge: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border-rose-200 dark:border-rose-800/60',
      dot: 'bg-rose-500',
      label: t('card.status_critical', 'Almost Full'),
    };
  } else if (occupancyPercent > 60) {
    status = {
      badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200 dark:border-amber-800/60',
      dot: 'bg-amber-500',
      label: t('card.status_moderate', 'Filling Fast'),
    };
  }

  return (
    <div
      onClick={onSelect}
      className={`rounded-2xl p-4 sm:p-5 transition-all duration-150 cursor-pointer border ${isSelected
          ? 'bg-white dark:bg-dark-card border-primary ring-2 ring-primary/20 shadow-md'
          : 'bg-white dark:bg-dark-card border-slate-200/80 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-600 shadow-sm hover:shadow'
        }`}
    >
      {/* Top Row: Title + Hourly Price */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-base text-slate-900 dark:text-white truncate">
            {lot.name}
          </h3>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-1">
            {lot.is_private && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                <Building2 className="w-3 h-3 text-emerald-600" />
                <span>Private Host (KYC)</span>
              </span>
            )}
            <span className="flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300">
              <Footprints className="w-3.5 h-3.5 text-slate-400" />
              {walkMins} min walk ({dist} km)
            </span>
          </div>
        </div>

        {/* Hourly Rate */}
        <div className="text-right shrink-0">
          <span className="text-lg font-extrabold font-mono text-slate-900 dark:text-white block leading-none">
            ₹{lot.price_per_hour}
          </span>
          <span className="text-[10px] text-slate-400 uppercase font-sans">{t('card.per_hour', '/hour')}</span>
        </div>
      </div>

      {/* Middle Row: Big, clear availability indicator */}
      <div className="mt-3.5 flex items-center justify-between">
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${status.badge}`}>
          <span className={`w-2 h-2 rounded-full ${status.dot}`} />
          <span>{lot.available_slots} {t('card.free_slots', 'spots available')}</span>
        </div>

        <span className="text-xs text-slate-400 font-medium">
          {occupancyPercent}% full
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-100 dark:bg-dark-bg rounded-full overflow-hidden mt-2">
        <div
          className={`h-full rounded-full transition-all duration-300 ${status.dot}`}
          style={{ width: `${occupancyPercent}%` }}
        />
      </div>

      {/* Feature 17: Filling Up Fast Warning Banner */}
      {isPredictedSurge && (
        <div className="mt-3 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs font-semibold text-amber-700 dark:text-amber-400 animate-in fade-in duration-200">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>{t('alerts.filling_fast_banner', '⚠️ Filling up fast — book soon')}</span>
          </div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 px-1.5 py-0.5 rounded text-amber-800 dark:text-amber-300 shrink-0">
            &gt;75%
          </span>
        </div>
      )}

      {/* Bottom Action Buttons */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-dark-border/60 flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
        {/* Primary Book Action */}
        <button
          onClick={() => onReserve(lot)}
          className="flex-1 py-2.5 px-3 min-h-[44px] rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-1.5"
        >
          {t('card.reserve', 'Reserve Bay')}
        </button>

        {/* Check Busy Times */}
        <button
          onClick={() => onPredict(lot)}
          className="py-2.5 px-3 min-h-[44px] rounded-xl bg-slate-100 dark:bg-dark-cardElevated hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5 border border-slate-200/60 dark:border-dark-border"
          title="See busy and quiet hours today"
        >
          <Clock className="w-3.5 h-3.5 text-slate-500" />
          <span>{t('card.details', 'Best Times')}</span>
        </button>

        {/* Directions Link to Google Maps */}
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${lot.lat},${lot.lng}`}
          target="_blank"
          rel="noreferrer"
          className="p-2.5 min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 dark:bg-dark-cardElevated hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors border border-slate-200/60 dark:border-dark-border flex items-center justify-center shrink-0"
          title="Open in Google Maps"
        >
          <Navigation className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
