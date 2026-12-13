import React, { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  AreaChart,
  Area,
} from 'recharts';
import {
  Building,
  Car,
  Lightbulb,
  MapPin,
  TrendingUp,
  Clock,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import DemandChart from '../components/DemandChart';
import { fetchLotAnalytics } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export default function Dashboard({ parkingLots = [], onOpenReserve }) {
  const { t } = useLanguage();
  const [selectedLotForDeepDive, setSelectedLotForDeepDive] = useState(parkingLots[0] || null);
  const [lotAnalytics, setLotAnalytics] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);

  // Aggregates
  const totalSlots = parkingLots.reduce((acc, l) => acc + l.total_slots, 0) || 1560;
  const totalAvailable = parkingLots.reduce((acc, l) => acc + l.available_slots, 0) || 547;
  const totalOccupied = totalSlots - totalAvailable;
  const overallOccupancy = totalSlots > 0 ? Math.round((totalOccupied / totalSlots) * 100) : 65;

  // Comparison Bar Chart Data
  const lotComparisonData = parkingLots.map((l) => ({
    name: l.name.split(' ')[0],
    fullName: l.name,
    occupancyPercent: Math.round(((l.total_slots - l.available_slots) / l.total_slots) * 100),
    available: l.available_slots,
    total: l.total_slots,
    price: l.price_per_hour,
  }));

  // Pie chart data
  const pieData = [
    { name: t('dashboard_page.available_legend', 'Available Spots'), value: totalAvailable, color: '#10b981' },
    { name: t('dashboard_page.occupied_legend', 'Occupied Spots'), value: totalOccupied, color: '#0f172a' },
  ];

  // Fetch Facility-Level Analytics via /api/analytics/:lotId
  useEffect(() => {
    if (!selectedLotForDeepDive?.id) return;
    let isMounted = true;
    setAnalyticsLoading(true);

    fetchLotAnalytics(selectedLotForDeepDive.id).then((data) => {
      if (isMounted) {
        setLotAnalytics(data);
        setAnalyticsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [selectedLotForDeepDive?.id]);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Page Title */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
          <Activity className="w-3.5 h-3.5" />
          <span>{t('dashboard_page.badge', 'Municipal Telemetry & Demand Analytics')}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('dashboard_page.title', 'City-Wide Parking Insights')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t('dashboard_page.subtitle', 'Real-time network capacity, occupancy distribution, and facility-level historical telemetry across Pune.')}
        </p>
      </div>

      {/* Top Aggregates Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Card 1: Available Spots Right Now */}
        <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-slate-200/80 dark:border-dark-border shadow-xs flex items-start justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              {t('dashboard_page.open_bays', 'Open Bays Right Now')}
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400">
                {totalAvailable}
              </span>
              <span className="text-xs font-medium text-slate-500">of {totalSlots}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              About {100 - overallOccupancy}% of bays across Pune are ready for occupancy.
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
            <Car className="w-5 h-5" />
          </div>
        </div>

        {/* Card 2: City Occupancy Rate */}
        <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-slate-200/80 dark:border-dark-border shadow-xs flex items-start justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              {t('dashboard_page.avg_occupancy', 'City-Wide Occupancy')}
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                {overallOccupancy}%
              </span>
              <span className="text-xs font-medium text-slate-500">{t('dashboard_page.live_utilization', 'network load')}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {overallOccupancy > 75 ? 'Peak network load — dynamic surge in effect.' : 'Optimal load distribution across zones.'}
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-primary/10 text-primary">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        {/* Card 3: Monitored Facilities */}
        <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-slate-200/80 dark:border-dark-border shadow-xs flex items-start justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              {t('dashboard_page.total_capacity', 'Smart Hubs Monitored')}
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                {parkingLots.length}
              </span>
              <span className="text-xs font-medium text-slate-500">locations</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Active telemetry streaming from core commercial corridors.
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500">
            <Building className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Network Overview Grid: Bar Chart + Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Comparison Bar Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-dark-card p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-dark-border shadow-xs space-y-4 min-w-0">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              {t('dashboard_page.facility_comparison', 'Occupancy Comparison Across All Pune Facilities')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('dashboard_page.facility_desc', 'Real-time percentage full for each monitored parking lot.')}
            </p>
          </div>

          <div className="h-64 w-full pt-2 min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={lotComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} fontFamily="Inter" />
                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={10} tickLine={false} tickFormatter={(v) => `${v}%`} fontFamily="JetBrains Mono" />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg border border-slate-700 font-mono text-xs">
                          <p className="font-bold text-slate-200">{data.fullName}</p>
                          <p className="text-primary font-bold mt-1">{data.occupancyPercent}% Full</p>
                          <p className="text-slate-400 text-[10px] mt-0.5">
                            {data.available} free of {data.total} bays (₹{data.price}/hr)
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="occupancyPercent" radius={[6, 6, 0, 0]}>
                  {lotComparisonData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.occupancyPercent > 80 ? '#ef4444' : entry.occupancyPercent > 60 ? '#ea580c' : '#10b981'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Capacity Breakdown Donut Chart */}
        <div className="bg-white dark:bg-dark-card p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-dark-border shadow-xs flex flex-col justify-between min-w-0">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              {t('dashboard_page.capacity_distribution', 'Network Capacity Breakdown')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('dashboard_page.available_vs_occupied', 'Available vs occupied ratio.')}
            </p>
          </div>

          <div className="my-auto py-2">
            <div className="h-44 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={72}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-mono text-xl font-bold text-slate-900 dark:text-white">{overallOccupancy}%</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">Occupied</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-dark-border text-xs">
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                {t('dashboard_page.available_legend', 'Available Bays')}
              </span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">{totalAvailable}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-900 dark:bg-white" />
                {t('dashboard_page.occupied_legend', 'Occupied Bays')}
              </span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">{totalOccupied}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Facility Deep-Dive & Historical Analytics */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-dark-card p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-dark-border shadow-xs">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary border border-primary/20">
                /api/analytics/{selectedLotForDeepDive?.id || 'lot-002'}
              </span>
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                {t('dashboard_page.facility_deep_dive', 'Facility Analytics & Historical Telemetry')}
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Select any facility to query live historical metrics, peak hours, and 24-hour occupancy trends from the backend.
            </p>
          </div>

          <select
            value={selectedLotForDeepDive?.id || ''}
            onChange={(e) => {
              const found = parkingLots.find((l) => l.id === e.target.value);
              if (found) setSelectedLotForDeepDive(found);
            }}
            className="px-4 py-2 min-h-[42px] rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer self-start sm:self-center"
          >
            {parkingLots.map((lot) => (
              <option key={lot.id} value={lot.id}>
                {lot.name} (₹{lot.price_per_hour}/hr)
              </option>
            ))}
          </select>
        </div>

        {/* Analytics Endpoint Highlights */}
        {lotAnalytics && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Peak Hour Metric */}
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-1.5">
              <span className="text-[11px] font-bold text-rose-500 uppercase tracking-wider block">
                Peak Congestion Window
              </span>
              <span className="font-mono text-xl sm:text-2xl font-black text-slate-900 dark:text-white block">
                {lotAnalytics.peak_hour}
              </span>
              <p className="text-[11px] text-slate-400">
                Highest recorded vehicular inflow period.
              </p>
            </div>

            {/* Lowest Hour Metric */}
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-1.5">
              <span className="text-[11px] font-bold text-emerald-500 uppercase tracking-wider block">
                Lowest Demand Window
              </span>
              <span className="font-mono text-xl sm:text-2xl font-black text-slate-900 dark:text-white block">
                {lotAnalytics.lowest_hour}
              </span>
              <p className="text-[11px] text-slate-400">
                Maximum bays available; optimal for maintenance.
              </p>
            </div>

            {/* Daily Average Occupancy */}
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-1.5">
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider block">
                Daily Average Occupancy
              </span>
              <span className="font-mono text-xl sm:text-2xl font-black text-slate-900 dark:text-white block">
                {lotAnalytics.daily_average_occupancy}%
              </span>
              <p className="text-[11px] text-slate-400">
                24-hour mean utilization index.
              </p>
            </div>
          </div>
        )}

        {/* 24-Hour Historical Profile Chart */}
        {lotAnalytics?.hourly_trends && (
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-4 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  24-Hour Historical Baseline Profile ({lotAnalytics.lot_name})
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Historical telemetry returned by <code className="font-mono text-primary text-[11px]">/api/analytics/{lotAnalytics.lot_id}</code>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  Heavy (&gt;75%)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  Moderate
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Low (&lt;45%)
                </span>
              </div>
            </div>

            <div className="h-60 w-full pt-1 min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={lotAnalytics.hourly_trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="analyticsHistGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0f172a" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#0f172a" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="hour" stroke="#94a3b8" fontSize={10} tickLine={false} interval={2} fontFamily="JetBrains Mono" />
                  <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={10} tickLine={false} tickFormatter={(v) => `${v}%`} fontFamily="JetBrains Mono" />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg border border-slate-700 font-mono text-xs">
                            <p className="font-bold text-slate-200">Time: {data.hour}</p>
                            <p className="text-primary font-bold mt-1">Occupancy: {data.occupancy_percent}%</p>
                            <p className="text-slate-400 text-[10px]">Traffic Flow: {data.average_traffic}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="occupancy_percent"
                    stroke="#0f172a"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#analyticsHistGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Live ML Prediction Comparison Chart */}
        {selectedLotForDeepDive && (
          <div className="space-y-2">
            <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white px-1">
              Live AI Demand Forecast for {selectedLotForDeepDive.name}
            </h4>
            <DemandChart lot={selectedLotForDeepDive} />
          </div>
        )}
      </section>
    </div>
  );
}
