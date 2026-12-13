import React from 'react';
import {
  MapPin,
  Car,
  Zap,
  ArrowRight,
  Clock,
  ChevronUp,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MobileBottomSheet({
  lot,
  onOpenReserve,
  onViewDetails,
  onClose,
}) {
  const { t } = useLanguage();
  if (!lot) return null;

  const occupancy = Math.round(((lot.total_slots - lot.available_slots) / lot.total_slots) * 100);

  return (
    <div className="sm:hidden fixed bottom-14 left-0 right-0 z-30 p-3 animate-slide-up pointer-events-none">
      <div className="bg-white dark:bg-dark-card rounded-2xl p-4 shadow-2xl border border-slate-200/80 dark:border-dark-border pointer-events-auto space-y-3 relative">
        {/* Handle Bar & Dismiss */}
        <div className="flex items-center justify-between -mt-1 mb-1">
          <div className="w-8 h-1 rounded-full bg-slate-300 dark:bg-slate-600 mx-auto" />
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Content Row */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                {lot.name}
              </h4>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
              <span>{lot.distance_km ? `${lot.distance_km} km ${t('card.distance', 'away')}` : 'Pune Central'}</span>
              <span>•</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {lot.available_slots} {t('card.free_slots', 'free bays')}
              </span>
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="font-mono text-base font-black text-slate-900 dark:text-white">
              ₹{lot.price_per_hour}
            </span>
            <span className="text-[10px] text-slate-400 block">{t('card.per_hour', '/hour')}</span>
          </div>
        </div>

        {/* Feature 17: Mobile Filling Up Fast Warning */}
        {occupancy >= 75 && (
          <div className="px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs font-semibold text-amber-700 dark:text-amber-400 animate-in fade-in duration-150">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span>{t('alerts.filling_fast_banner', '⚠️ Filling up fast — book soon')}</span>
            </span>
            <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 bg-amber-500/20 px-1.5 py-0.5 rounded">
              {occupancy}% full
            </span>
          </div>
        )}

        {/* Quick Action Button */}
        <button
          onClick={() => onOpenReserve(lot)}
          className="w-full py-2.5 px-4 min-h-[44px] rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
        >
          <Car className="w-4 h-4" />
          <span>{t('sheet.reserve_now', 'Reserve Bay Now')}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

