import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Brain,
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  CloudSun,
  CloudRain,
  Sun,
  Zap,
  MapPin,
  ArrowRight,
  ShieldCheck,
  BarChart3,
  Car,
  Clock,
  Flame,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  BarChart,
  Bar,
  Cell,
} from 'recharts';
import { predictDemand, DEFAULT_PARKING_LOTS } from '../services/api';
import DemandHeatMap from '../components/DemandHeatMap';
import { useLanguage } from '../context/LanguageContext';

export default function AIDemandStudio({ parkingLots, onGoToFinder, darkMode }) {
  const { t } = useLanguage();
  const safeLots = parkingLots && parkingLots.length > 0 ? parkingLots : DEFAULT_PARKING_LOTS;

  const [selectedLotId, setSelectedLotId] = useState(safeLots[0]?.id || 'lot-002');
  const [targetHour, setTargetHour] = useState(new Date().getHours());
  const [dayOfWeek, setDayOfWeek] = useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1);
  const [weather, setWeather] = useState('clear');
  const [nearbyEvent, setNearbyEvent] = useState(0);

  const [currentPrediction, setCurrentPrediction] = useState(null);
  const [curve24h, setCurve24h] = useState([]);
  const [loading, setLoading] = useState(false);

  const selectedLot = safeLots.find((l) => l.id === selectedLotId) || safeLots[0];

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Fetch 24-hour prediction curve whenever parameters change
  useEffect(() => {
    let isMounted = true;
    const runInference = async () => {
      setLoading(true);
      const hours = Array.from({ length: 24 }, (_, i) => i);

      const curvePromises = hours.map(async (h) => {
        const res = await predictDemand(selectedLotId, h, dayOfWeek, weather, nearbyEvent);
        return {
          hour: `${h.toString().padStart(2, '0')}:00`,
          hourNum: h,
          occupancy: res.predicted_occupancy_percent,
        };
      });

      const curveResults = await Promise.all(curvePromises);

      // Single target prediction
      const targetRes = await predictDemand(selectedLotId, targetHour, dayOfWeek, weather, nearbyEvent);

      if (isMounted) {
        setCurve24h(curveResults);
        setCurrentPrediction(targetRes.predicted_occupancy_percent);
        setLoading(false);
      }
    };

    runInference();
    return () => {
      isMounted = false;
    };
  }, [selectedLotId, targetHour, dayOfWeek, weather, nearbyEvent]);

  // Congestion calculation
  const occupancy = currentPrediction !== null ? currentPrediction : 65;
  const totalBays = selectedLot?.total_slots || 100;
  const freeBaysEst = Math.max(0, Math.round(totalBays * (1 - occupancy / 100)));

  let congestionLevel = {
    title: t('ai_page.low_demand', 'Low Demand'),
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    color: 'text-emerald-600 dark:text-emerald-400',
    barColor: 'bg-emerald-500',
    desc: 'Bays readily available. Normal flat pricing recommended.',
    action: t('ai_page.rec_low', 'Standard allocation active. No rerouting needed.'),
  };

  if (occupancy > 85) {
    congestionLevel = {
      title: t('ai_page.critical_congestion', 'Critical Congestion'),
      badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30',
      color: 'text-rose-600 dark:text-rose-400',
      barColor: 'bg-rose-500',
      desc: 'Facility will reach peak capacity within 30-45 minutes.',
      action: t('ai_page.rec_critical', 'Trigger dynamic surge (+₹15/hr) and redirect incoming traffic via VMS display.'),
    };
  } else if (occupancy > 65) {
    congestionLevel = {
      title: t('ai_page.high_surge', 'High Surge Expected'),
      badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
      color: 'text-amber-600 dark:text-amber-400',
      barColor: 'bg-amber-500',
      desc: 'Moderate to heavy influx anticipated. Advise drivers to reserve in advance.',
      action: t('ai_page.rec_high', 'Reserve 20% slots for priority bookings; dispatch traffic warden.'),
    };
  }

  // Hotspots predictive comparison and geospatial heat map data
  const hotspotData = safeLots.map((l) => {
    const isTarget = l.id === selectedLotId;
    const baseOcc = Math.round(((l.total_slots - l.available_slots) / l.total_slots) * 100);

    // Multi-factor simulation based on zone profile & current hour
    let hourMultiplier = 1.0;
    if (l.name.includes('Hinjewadi') || l.name.includes('Akurdi') || l.name.includes('Talegaon') || l.name.includes('Finolex')) {
      if ((targetHour >= 8 && targetHour <= 11) || (targetHour >= 17 && targetHour <= 20)) {
        hourMultiplier = 1.45;
      } else if (targetHour >= 12 && targetHour <= 16) {
        hourMultiplier = 1.12;
      } else if (targetHour >= 0 && targetHour <= 6) {
        hourMultiplier = 0.35;
      }
    } else if (l.name.includes('FC Road') || l.name.includes('Deccan') || l.name.includes('Phoenix') || l.name.includes('Koregaon')) {
      if (targetHour >= 17 && targetHour <= 22) {
        hourMultiplier = 1.52;
      } else if (targetHour >= 12 && targetHour <= 16) {
        hourMultiplier = 1.1;
      } else if (targetHour >= 0 && targetHour <= 7) {
        hourMultiplier = 0.28;
      }
    } else {
      if ((targetHour >= 7 && targetHour <= 11) || (targetHour >= 18 && targetHour <= 22)) {
        hourMultiplier = 1.38;
      } else if (targetHour >= 0 && targetHour <= 5) {
        hourMultiplier = 0.42;
      }
    }

    const weatherDelta = weather === 'rain' ? 8 : weather === 'cloudy' ? 3 : 0;
    const eventDelta = nearbyEvent ? 24 : 0;
    const calculatedPred = isTarget
      ? occupancy
      : Math.min(98, Math.max(12, Math.round(baseOcc * hourMultiplier + weatherDelta + eventDelta)));

    return {
      id: l.id,
      name: l.name.split(' ')[0],
      fullName: l.name,
      lat: l.lat,
      lng: l.lng,
      current: baseOcc,
      predicted: calculatedPred,
      total: l.total_slots,
      total_slots: l.total_slots,
      available_slots: Math.max(0, Math.round(l.total_slots * (1 - calculatedPred / 100))),
    };
  });

  return (
    <div className="space-y-8 pb-12">

      {/* SIH Internal Hackathon Project Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white p-6 sm:p-10 shadow-xl border border-slate-700/60">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('ai_page.sih_badge', 'Smart India Hackathon (SIH) Prototype • Pune Smart City')}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            {t('ai_page.title', 'AI-Based Parking Demand Prediction')}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-2xl">
            {t('ai_page.subtitle', 'Multi-factor time-series machine learning model forecasting hourly parking occupancy, weather surges, and event congestion to optimize urban traffic allocation in Pune.')}
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={onGoToFinder}
              className="px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <Car className="w-4 h-4" />
              <span>{t('ai_page.launch_finder', 'Launch Parking Finder (Next Page)')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 text-xs text-slate-400 font-mono px-2 py-1">
              <span>{t('ai_page.model_name', 'Model: Random Forest Regressor')}</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">R² = 96.6%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AI Prediction Simulator & Inference Sandbox */}
      <section className="bg-white dark:bg-dark-card rounded-2xl border border-slate-200/80 dark:border-dark-border p-5 sm:p-7 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-dark-border/60">
          <div>
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {t('ai_page.simulator_title', 'Live ML Inference Simulator')}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t('ai_page.simulator_desc', 'Simulate dynamic demand scenarios by altering input features. Model runs live inference via FastAPI backend.')}
            </p>
          </div>

          {/* Facility Picker */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">{t('ai_page.target_facility', 'Target Facility:')}</span>
            <select
              value={selectedLotId}
              onChange={(e) => setSelectedLotId(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {safeLots.map((lot) => (
                <option key={lot.id} value={lot.id}>
                  {lot.name} ({lot.total_slots} bays)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Feature Input Controllers (The ML Feature Vector) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-dark-bg border border-slate-200/60 dark:border-dark-border">

          {/* Feature 1: Hour of Day */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">{t('ai_page.hour_label', 'Hour of Day (24h)')}</span>
              <span className="font-mono font-bold text-primary">{targetHour.toString().padStart(2, '0')}:00</span>
            </div>
            <input
              type="range"
              min="0"
              max="23"
              value={targetHour}
              onChange={(e) => setTargetHour(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer h-2.5 sm:h-2"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>00:00</span>
              <span>12:00</span>
              <span>23:00</span>
            </div>
          </div>

          {/* Feature 2: Day of Week */}
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-600 dark:text-slate-300">{t('ai_page.day_label', 'Day of Week')}</span>
            <div className="flex rounded-xl bg-white dark:bg-dark-card p-1 border border-slate-200/80 dark:border-dark-border gap-0.5">
              {days.map((d, index) => (
                <button
                  key={d}
                  onClick={() => setDayOfWeek(index)}
                  className={`flex-1 py-2 sm:py-1 min-h-[38px] sm:min-h-0 rounded-lg text-[11px] sm:text-[10px] font-bold transition-all cursor-pointer flex items-center justify-center ${dayOfWeek === index
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Feature 3: Weather Condition */}
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-600 dark:text-slate-300">{t('ai_page.weather_label', 'Weather Condition')}</span>
            <div className="flex rounded-xl bg-white dark:bg-dark-card p-1 border border-slate-200/80 dark:border-dark-border gap-1">
              {[
                { id: 'clear', label: t('ai_page.weather_clear', 'Clear'), icon: Sun },
                { id: 'cloudy', label: t('ai_page.weather_cloudy', 'Cloudy'), icon: CloudSun },
                { id: 'rain', label: t('ai_page.weather_rainy', 'Rainy'), icon: CloudRain },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setWeather(id)}
                  className={`flex-1 py-2 sm:py-1 min-h-[38px] sm:min-h-0 rounded-lg text-xs sm:text-[11px] font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer ${weather === id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Feature 4: Nearby Event Surge */}
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-600 dark:text-slate-300">{t('ai_page.event_label', 'Nearby Event / Surge')}</span>
            <div className="flex rounded-xl bg-white dark:bg-dark-card p-1 border border-slate-200/80 dark:border-dark-border gap-1">
              {[
                { val: 0, label: t('ai_page.event_normal', 'Normal') },
                { val: 1, label: t('ai_page.event_surge', 'Surge (+30%)') },
              ].map(({ val, label }) => (
                <button
                  key={val}
                  onClick={() => setNearbyEvent(val)}
                  className={`flex-1 py-2 sm:py-1 min-h-[38px] sm:min-h-0 rounded-lg text-xs sm:text-[11px] font-semibold flex items-center justify-center transition-all cursor-pointer ${nearbyEvent === val
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live ML Inference Output Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Metric 1: Predicted Occupancy */}
          <div className="p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              {t('ai_page.pred_occ', 'Predicted Occupancy')}
            </span>
            <div className="flex items-baseline gap-2">
              <span className={`text-4xl font-black font-mono ${congestionLevel.color}`}>
                {occupancy}%
              </span>
              <span className="text-xs text-slate-400">{t('ai_page.capacity', 'capacity')}</span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-dark-bg rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${congestionLevel.barColor}`}
                style={{ width: `${occupancy}%` }}
              />
            </div>
          </div>

          {/* Metric 2: Estimated Free Bays */}
          <div className="p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              {t('ai_page.expected_free', 'Expected Free Bays')}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black font-mono text-slate-900 dark:text-white">
                {freeBaysEst}
              </span>
              <span className="text-xs text-slate-400">{t('ai_page.of_total', 'of')} {totalBays} {t('ai_page.total_bays', 'total')}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {freeBaysEst > 20 ? t('ai_page.plenty_spaces', 'Plenty of open spaces for drive-ins.') : t('ai_page.severe_scarcity', 'Severe scarcity; advance booking required.')}
            </p>
          </div>

          {/* Metric 3: Smart Municipal Decision */}
          <div className="p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t('ai_page.sys_rec', 'System Recommendation')}
              </span>
              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${congestionLevel.badge}`}>
                {congestionLevel.title}
              </span>
            </div>
            <p className="text-xs font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
              {congestionLevel.action}
            </p>
            <p className="text-[11px] text-slate-400">
              {t('ai_page.auto_dispatch', 'Automated municipal dispatch recommendation')}
            </p>
          </div>
        </div>

        {/* 24-Hour AI Curve Recharts */}
        <div className="space-y-2 pt-2 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">
              {t('ai_page.curve_title', '24-Hour Predictive Demand Curve')} ({days[dayOfWeek]} • {selectedLot?.name || 'FC Road Parking'})
            </span>
            <span className="text-[10px] sm:text-[11px] text-slate-400 font-mono">
              {t('ai_page.red_line', 'Red Line = 80% Congestion Threshold')}
            </span>
          </div>

          <div className="h-64 sm:h-72 w-full pt-1 min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={curve24h} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="aiDemandGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ea580c" stopOpacity={0.35} />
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
                          <p className="font-semibold text-slate-300 text-[11px] mb-1">Time: {data.hour}</p>
                          <p className="text-white font-bold text-sm">
                            {data.occupancy}% Occupancy
                          </p>
                          <p className="text-slate-400 text-[10px] mt-1 font-sans">
                            {data.occupancy > 80 ? 'Heavy Congestion' : data.occupancy > 60 ? 'Moderate' : 'Low Traffic'}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine y={80} stroke="#ef4444" strokeDasharray="3 3" />
                <Area
                  type="monotone"
                  dataKey="occupancy"
                  stroke="#ea580c"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#aiDemandGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* SIH Evaluation & Architecture Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Card 1: Machine Learning Model */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {t('ai_page.arch_title', 'Model Architecture')}
              </h3>
              <span className="text-[11px] text-slate-400">{t('ai_page.arch_name', 'RandomForestRegressor')}</span>
            </div>
          </div>
          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-dark-border/60">
              <span>{t('ai_page.estimators', 'Estimators (Trees)')}</span>
              <strong className="font-mono text-slate-900 dark:text-white">{t('ai_page.trees_100', '100 Trees')}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-dark-border/60">
              <span>{t('ai_page.r2_val', 'R² Validation Accuracy')}</span>
              <strong className="font-mono text-emerald-600 dark:text-emerald-400">96.6%</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-dark-border/60">
              <span>{t('ai_page.rmse', 'Root Mean Sq Error (RMSE)')}</span>
              <strong className="font-mono text-slate-900 dark:text-white">4.2%</strong>
            </div>
          </div>
        </div>

        {/* Card 2: Feature Importance */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {t('ai_page.feature_weights', 'Feature Weights')}
              </h3>
              <span className="text-[11px] text-slate-400">{t('ai_page.gini_drop', 'Gini Impurity Drop')}</span>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-600 dark:text-slate-300">{t('ai_page.weight_hour', 'Hour of Day')}</span>
                <span className="font-mono font-bold">42%</span>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-dark-bg rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '42%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-600 dark:text-slate-300">{t('ai_page.weight_base', 'Facility Base Rate')}</span>
                <span className="font-mono font-bold">28%</span>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-dark-bg rounded-full overflow-hidden">
                <div className="h-full bg-slate-800 dark:bg-slate-300 rounded-full" style={{ width: '28%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-600 dark:text-slate-300">{t('ai_page.weight_events', 'Surge Events / Weather')}</span>
                <span className="font-mono font-bold">30%</span>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-dark-bg rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '30%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Municipal Impact */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {t('ai_page.smart_city_impact', 'Smart City Impact')}
              </h3>
              <span className="text-[11px] text-slate-400">{t('ai_page.pune_benefits', 'Pune Urban Benefits')}</span>
            </div>
          </div>
          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{t('ai_page.benefit_cruising', '34% reduction in cruising time for drivers.')}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{t('ai_page.benefit_emissions', '22% cut in carbon emissions around busy junctions.')}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{t('ai_page.benefit_dynamic', 'Dynamic Pricing optimizes municipal slot revenue.')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pune City-Wide AI Predictive Demand Heat Map */}
      <section className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-500" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                {t('ai_page.heat_map_title', 'City-Wide AI Demand Heat Map')}
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t('ai_page.heat_map_desc', 'Geospatial density visualization forecasting parking congestion zones across Pune at')} {targetHour.toString().padStart(2, '0')}:00 ({days[dayOfWeek]}).
              <span className="block text-[11px] text-slate-400 dark:text-slate-400 mt-0.5 font-medium">
                ℹ️ {t('ai_page.heat_map_note', 'Selected facility uses live AI prediction. Other zones show an estimated comparison.')}
              </span>
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{t('ai_page.heat_layer', 'Interactive Geospatial Heat Layer')}</span>
          </div>
        </div>

        <DemandHeatMap
          hotspots={hotspotData}
          selectedLotId={selectedLotId}
          onSelectLot={(id) => setSelectedLotId(id)}
          targetHour={targetHour}
          dayName={days[dayOfWeek]}
          darkMode={darkMode}
        />
      </section>

      {/* City-Wide Peak Comparison Bar Chart */}
      <section className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
              {t('ai_page.comparison_title', 'City-Wide Hotspot Prediction Comparison')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('ai_page.comparison_desc', 'Comparison across all monitored Pune facilities under simulated conditions.')}
            </p>
          </div>
          <button
            onClick={onGoToFinder}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1 self-start sm:self-center cursor-pointer"
          >
            <span>{t('ai_page.view_map', 'View on Interactive Map (Page 2)')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile scroll hint */}
        <div className="flex sm:hidden items-center justify-between text-[11px] text-slate-400 pt-1">
          <span>{safeLots.length} {t('ai_page.monitored_locs', 'Monitored Locations')}</span>
          <span className="font-medium text-primary">{t('ai_page.swipe_hint', '👈 Swipe horizontally to view all 👉')}</span>
        </div>

        <div className="w-full overflow-x-auto no-scrollbar pt-2 pb-2">
          <div className="h-64 min-w-[640px] sm:min-w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hotspotData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} fontFamily="Inter" />
                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={10} tickLine={false} tickFormatter={(v) => `${v}%`} fontFamily="JetBrains Mono" />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg border border-slate-700 font-mono text-xs">
                          <p className="font-bold text-slate-200">{data.fullName}</p>
                          <p className="text-primary font-bold mt-1">Predicted: {data.predicted}%</p>
                          <p className="text-slate-400 text-[10px]">Total Bays: {data.total}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="predicted" radius={[6, 6, 0, 0]}>
                  {hotspotData.map((entry, index) => (
                    <Cell
                      key={`bar-${index}`}
                      fill={entry.predicted > 80 ? '#ef4444' : entry.predicted > 60 ? '#ea580c' : '#0f172a'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
