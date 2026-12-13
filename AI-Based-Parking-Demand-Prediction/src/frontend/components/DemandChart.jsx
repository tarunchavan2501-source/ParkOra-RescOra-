import React, { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { Clock, CheckCircle2, AlertTriangle, ChevronDown, ChevronUp, RefreshCw, Sliders, Sparkles } from 'lucide-react';
import { predictDemand } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export default function DemandChart({ lot, onClose }) {
  const { t, language } = useLanguage();
  const [dayOfWeek, setDayOfWeek] = useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1);
  const [weather, setWeather] = useState('clear');
  const [nearbyEvent, setNearbyEvent] = useState(0);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [surgeDismissed, setSurgeDismissed] = useState(false);
  const [suggestionDismissed, setSuggestionDismissed] = useState(false);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  useEffect(() => {
    let isMounted = true;
    const loadPredictions = async () => {
      setLoading(true);
      const hours = Array.from({ length: 24 }, (_, i) => i);
      
      const promises = hours.map(async (h) => {
        const res = await predictDemand(lot?.id || 'lot-001', h, dayOfWeek, weather, nearbyEvent);
        return {
          hour: `${h.toString().padStart(2, '0')}:00`,
          hourNum: h,
          occupancy: res.predicted_occupancy_percent,
        };
      });

      const results = await Promise.all(promises);
      if (isMounted) {
        setChartData(results);
        setLoading(false);
      }
    };

    if (lot) {
      loadPredictions();
    }
    return () => {
      isMounted = false;
    };
  }, [lot, dayOfWeek, weather, nearbyEvent]);

  if (!lot) return null;

  // Best and busiest calculations
  const daytimeHours = chartData.filter((d) => d.hourNum >= 8 && d.hourNum <= 22);
  const quietest = daytimeHours.reduce((min, d) => (d.occupancy < (min?.occupancy || 100) ? d : min), daytimeHours[0]);
  const busiest = daytimeHours.reduce((max, d) => (d.occupancy > (max?.occupancy || 0) ? d : max), daytimeHours[0]);

  // Feature 17: Check if predicted occupancy crosses 75% in next 1-2 hours
  const currentHour = new Date().getHours();
  const currentHourData = chartData.find((d) => d.hourNum === currentHour);
  const nextHourData = chartData.find((d) => d.hourNum === (currentHour + 1) % 24);
  const upcomingHighSurge =
    (currentHourData && currentHourData.occupancy >= 75) ||
    (nextHourData && nextHourData.occupancy >= 75);

  const format12Hour = (h, min = '00') => {
    const period = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;
    return `${displayH}:${min} ${period}`;
  };

  // Feature 18: "Best time to leave" smart recommendation
  const upcomingHours = chartData.filter(
    (d) => d.hourNum >= currentHour && d.hourNum <= Math.min(23, currentHour + 6)
  );
  const currentOcc = currentHourData?.occupancy ?? 50;
  const upcomingPeak = upcomingHours.find((d) => d.hourNum > currentHour && d.occupancy >= 70);

  let smartSuggestion = '';
  if (currentOcc < 50 && (!upcomingPeak || upcomingPeak.occupancy < 65)) {
    smartSuggestion = t('alerts.good_time_to_go', '✅ Good time to go — low demand right now');
  } else if (upcomingPeak) {
    const suggestedTime = format12Hour(Math.max(currentHour, upcomingPeak.hourNum - 1), '30');
    smartSuggestion =
      language === 'hi'
        ? `${t('alerts.leave_by_prefix', '🕐 भीड़ से बचने के लिए')} ${suggestedTime} ${t('alerts.beat_the_rush', 'तक निकलें')}`
        : `${t('alerts.leave_by_prefix', '🕐 Leave by')} ${suggestedTime} ${t('alerts.beat_the_rush', 'to beat the rush')}`;
  } else {
    const lowestUpcoming = upcomingHours.reduce(
      (min, d) => (d.occupancy < (min?.occupancy ?? 100) ? d : min),
      upcomingHours[0] || currentHourData
    );
    if (lowestUpcoming && lowestUpcoming.hourNum !== currentHour) {
      const suggestedTime = format12Hour(lowestUpcoming.hourNum, '00');
      smartSuggestion =
        language === 'hi'
          ? `${t('alerts.leave_by_prefix', '🕐 भीड़ से बचने के लिए')} ${suggestedTime} ${t('alerts.beat_the_rush', 'तक निकलें')}`
          : `${t('alerts.leave_by_prefix', '🕐 Leave by')} ${suggestedTime} ${t('alerts.beat_the_rush', 'to beat the rush')}`;
    } else {
      const suggestedTime = format12Hour(Math.min(23, currentHour + 1), '30');
      smartSuggestion =
        language === 'hi'
          ? `${t('alerts.leave_by_prefix', '🕐 भीड़ से बचने के लिए')} ${suggestedTime} ${t('alerts.beat_the_rush', 'तक निकलें')}`
          : `${t('alerts.leave_by_prefix', '🕐 Leave by')} ${suggestedTime} ${t('alerts.beat_the_rush', 'to beat the rush')}`;
    }
  }

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border p-6 sm:p-8 shadow-soft transition-all space-y-5">
      
      {/* Friendly Header */}
      <div>
        <h3 className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
          Best Times to Park
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Expected availability today at <span className="font-semibold text-slate-800 dark:text-slate-200">{lot.name}</span>
        </p>
      </div>

      {/* Feature 17: "Filling up fast" threshold warning banner */}
      {upcomingHighSurge && !surgeDismissed && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3 text-xs animate-in fade-in duration-200">
          <div className="flex items-center gap-2 font-medium">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>{t('alerts.high_demand_upcoming', '⚠️ Expected occupancy >75% in the next hour — reserve now to secure a spot.')}</span>
          </div>
          <button
            type="button"
            onClick={() => setSurgeDismissed(true)}
            className="text-amber-600 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-200 p-1 cursor-pointer shrink-0 text-xs font-bold"
            title={t('alerts.dismiss', 'Dismiss')}
          >
            ✕
          </button>
        </div>
      )}

      {/* Feature 18: "Best time to leave" smart suggestion banner */}
      {smartSuggestion && !suggestionDismissed && (
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-blue-50/90 via-indigo-50/70 to-blue-50/90 dark:from-blue-950/40 dark:via-indigo-950/30 dark:to-blue-950/40 border border-blue-200/80 dark:border-blue-900/40 flex items-center justify-between gap-3 text-xs shadow-2xs animate-in fade-in duration-200">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-blue-500 text-white shrink-0 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                {smartSuggestion}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
              {t('alerts.smart_suggestion', 'Smart Suggestion')}
            </span>
            <button
              type="button"
              onClick={() => setSuggestionDismissed(true)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer text-xs"
              title={t('alerts.dismiss', 'Dismiss')}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Two Friendly Callouts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Best Time Callout */}
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 flex items-start gap-3.5">
          <div className="p-2 rounded-xl bg-emerald-500 text-white shrink-0 mt-0.5">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider block">
              Best Time Today
            </span>
            <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white block mt-0.5">
              {quietest?.hour ? `Around ${quietest.hour}` : 'Morning before 11:00 AM'}
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Usually quiet with plenty of open bays ({quietest ? 100 - quietest.occupancy : 75}% spots free).
            </p>
          </div>
        </div>

        {/* Busiest Time Callout */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 flex items-start gap-3.5">
          <div className="p-2 rounded-xl bg-amber-500 text-white shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-400 uppercase tracking-wider block">
              Busiest Time Today
            </span>
            <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white block mt-0.5">
              {busiest?.hour ? `Around ${busiest.hour}` : 'Evening (5:00 PM – 8:00 PM)'}
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Fills up quickly. Reserve a spot ahead of time to avoid waiting.
            </p>
          </div>
        </div>
      </div>

      {/* Recharts Area Chart */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Expected Busy Hours (24-Hour Curve)
          </span>
          <span className="text-[11px] text-slate-400">
            Lower curve = Easier to park
          </span>
        </div>

        <div className="h-56 sm:h-64 w-full relative">
          {loading && (
            <div className="absolute inset-0 bg-white/80 dark:bg-dark-card/80 backdrop-blur-sm z-10 flex items-center justify-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <RefreshCw className="w-4 h-4 animate-spin text-primary" />
              Loading forecast...
            </div>
          )}

          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ea580c" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#ea580c" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="hour"
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                interval={2}
                fontFamily="JetBrains Mono"
              />
              <YAxis
                domain={[0, 100]}
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
                fontFamily="JetBrains Mono"
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg border border-slate-700 font-mono text-xs">
                        <p className="font-semibold text-slate-300 text-[11px] mb-1">{data.hour}</p>
                        <p className="text-white font-bold text-sm">
                          {data.occupancy}% Full
                        </p>
                        <p className="text-slate-400 text-[10px] mt-1 font-sans">
                          {data.occupancy > 80 ? 'Heavy traffic expected' : data.occupancy > 50 ? 'Moderate traffic' : 'Plenty of spots open'}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ReferenceLine y={80} stroke="#cbd5e1" strokeDasharray="3 3" />
              <Area
                type="monotone"
                dataKey="occupancy"
                stroke="#ea580c"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#forecastGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Optional Advanced Controls (Hidden by default for simplicity) */}
      <div className="pt-2 border-t border-slate-100 dark:border-dark-border/60">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Simulate other conditions (Weather, Weekend, Event)</span>
          {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showAdvanced && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-dark-border/60 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-in fade-in duration-200">
            {/* Day of Week */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                Day of Week
              </label>
              <div className="flex rounded-lg bg-slate-100 dark:bg-dark-cardElevated p-1 border border-light-border dark:border-dark-border/60">
                {days.map((d, index) => (
                  <button
                    key={d}
                    onClick={() => setDayOfWeek(index)}
                    className={`flex-1 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                      dayOfWeek === index
                        ? 'bg-white dark:bg-dark-card text-slate-900 dark:text-white shadow-sm font-semibold'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Weather */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                Weather
              </label>
              <div className="flex rounded-lg bg-slate-100 dark:bg-dark-cardElevated p-1 border border-light-border dark:border-dark-border/60">
                {[
                  { id: 'clear', label: 'Clear' },
                  { id: 'cloudy', label: 'Cloudy' },
                  { id: 'rain', label: 'Rain' },
                ].map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setWeather(w.id)}
                    className={`flex-1 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                      weather === w.id
                        ? 'bg-white dark:bg-dark-card text-slate-900 dark:text-white shadow-sm font-semibold'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Event Surge */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                Nearby Event Surge
              </label>
              <div className="flex rounded-lg bg-slate-100 dark:bg-dark-cardElevated p-1 border border-light-border dark:border-dark-border/60">
                {[
                  { val: 0, label: 'Normal Day' },
                  { val: 1, label: 'Major Event' },
                ].map((ev) => (
                  <button
                    key={ev.val}
                    onClick={() => setNearbyEvent(ev.val)}
                    className={`flex-1 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                      nearbyEvent === ev.val
                        ? 'bg-white dark:bg-dark-card text-slate-900 dark:text-white shadow-sm font-semibold'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {ev.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
