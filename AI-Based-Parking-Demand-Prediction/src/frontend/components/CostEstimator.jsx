import React, { useState } from 'react';
import { Calculator, Car, Bike, Zap, ChevronDown, ChevronUp, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CostEstimator({ baseRate = 20 }) {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const [duration, setDuration] = useState(2);
  const [vehicleType, setVehicleType] = useState('car'); // 'bike' | 'car' | 'ev'

  const calculateTotal = () => {
    let rate = baseRate;
    if (vehicleType === 'bike') rate = 10;
    if (vehicleType === 'ev') rate = baseRate + 20;

    let subtotal = rate * duration;
    let discount = 0;
    if (duration >= 8) discount = 0.20; // 20% off for 8+ hrs
    else if (duration >= 4) discount = 0.10; // 10% off for 4+ hrs

    const finalTotal = Math.round(subtotal * (1 - discount));
    const saved = subtotal - finalTotal;

    return { subtotal, discountPercent: discount * 100, saved, finalTotal, rate };
  };

  const { discountPercent, saved, finalTotal, rate } = calculateTotal();

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-card shadow-xs overflow-hidden transition-all">
      {/* Accordion Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-dark-bg/50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
              {t('estimator.title', 'Smart Parking Fare Estimator')}
            </h4>
            <p className="text-[11px] text-slate-400">
              {t('estimator.subtitle', 'Calculate exact fare with duration discounts (2W, 4W & EV)')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono font-black text-sm text-primary">
            ₹{finalTotal} <span className="text-[10px] font-normal text-slate-400">({duration}{t('estimator.hours', 'h')})</span>
          </span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </button>

      {/* Expanded Estimator Controls */}
      {isExpanded && (
        <div className="p-4 pt-2 border-t border-slate-100 dark:border-dark-border/60 space-y-4 bg-slate-50/50 dark:bg-dark-bg/30">

          {/* Vehicle Type Selection */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              {t('estimator.vehicle_type', 'Vehicle Type')}
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setVehicleType('bike')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${vehicleType === 'bike'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                  : 'bg-white dark:bg-dark-card border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-300'
                  }`}
              >
                <Bike className="w-3.5 h-3.5" />
                <span>{t('estimator.two_wheeler', '2-Wheeler')} (₹10)</span>
              </button>

              <button
                type="button"
                onClick={() => setVehicleType('car')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${vehicleType === 'car'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                  : 'bg-white dark:bg-dark-card border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-300'
                  }`}
              >
                <Car className="w-3.5 h-3.5" />
                <span>{t('estimator.four_wheeler', 'Standard Car')} (₹{baseRate})</span>
              </button>

              <button
                type="button"
                onClick={() => setVehicleType('ev')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${vehicleType === 'ev'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                  : 'bg-white dark:bg-dark-card border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-300'
                  }`}
              >
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>{t('estimator.ev_car', 'EV Fast Charge')} (+₹20)</span>
              </button>
            </div>
          </div>

          {/* Duration Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                {t('reserve.duration', 'Duration')}: <strong className="font-mono text-primary">{duration} {t('reserve.hours', 'Hours')}</strong>
              </span>
              {discountPercent > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] border border-emerald-500/20">
                  <Tag className="w-3 h-3" />
                  <span>{discountPercent}% {t('estimator.discount', 'Discount Applied!')}</span>
                </span>
              )}
            </div>

            <input
              type="range"
              min="1"
              max="12"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>1 hr</span>
              <span>4 hrs (-10%)</span>
              <span>8 hrs (-20%)</span>
              <span>12 hrs</span>
            </div>
          </div>

          {/* Fare Summary Box */}
          <div className="p-3 rounded-xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border flex items-center justify-between">
            <div className="text-xs">
              <span className="text-slate-500 block text-[11px]">{t('reserve.total_fare', 'Estimated Payable')}:</span>
              <span className="text-slate-400 text-[10px]">
                {t('reserve.rate', 'Rate')}: ₹{rate}/hr • {duration} {t('reserve.hours', 'hours')}
              </span>
            </div>

            <div className="text-right">
              {saved > 0 && (
                <span className="text-[10px] text-emerald-500 font-bold block">
                  Saved ₹{saved}!
                </span>
              )}
              <span className="font-mono text-xl font-black text-primary">
                ₹{finalTotal}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
