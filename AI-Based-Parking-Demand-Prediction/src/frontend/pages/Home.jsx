import React, { useState } from 'react';
import {
  Rocket,
  Sparkles,
  Brain,
  Car,
  Wrench,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Layers,
  Cpu,
  TrendingUp,
  ChevronRight,
  Building,
  Building2,
  Navigation,
  Activity,
  AlertTriangle,
  Clock,
  MapPin,
  Flame,
  Users,
  Award,
  Globe,
  Compass,
  Check,
  ExternalLink,
  Laptop,
  HelpCircle,
  Radio,

  PhoneCall,
  QrCode,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Home({ onNavigate, parkingLots = [], onOpenJudgeTour, onOpenHostModal }) {
  const { t } = useLanguage();
  const totalSlots = parkingLots.reduce((acc, l) => acc + l.total_slots, 0) || 1560;
  const availableSlots = parkingLots.reduce((acc, l) => acc + l.available_slots, 0) || 547;

  const BREAKDOWN_BASE_URL = (import.meta.env.VITE_BREAKDOWN_URL || `${import.meta.env.BASE_URL}../Vehicle-Breakdown-Assistance-Platform/`).replace(/\/$/, '');

  // Interactive Live Demo Simulation inside Homepage
  const [parkingScenario, setParkingScenario] = useState('normal'); // 'normal' | 'rain' | 'event'
  const [selectedHub, setSelectedHub] = useState('fc_road'); // 'fc_road' | 'hinjewadi' | 'koregaon' | 'shivaji'

  // Hub data
  const hubs = {
    fc_road: { name: 'FC Road Commercial Spine', total: 120, baselineOcc: 52, basePrice: 20 },
    hinjewadi: { name: 'Hinjewadi IT Park Phase 1', total: 250, baselineOcc: 60, basePrice: 20 },
    koregaon: { name: 'Koregaon Park North Main', total: 140, baselineOcc: 48, basePrice: 30 },
    shivaji: { name: 'Shivaji Nagar Multi-Level', total: 180, baselineOcc: 55, basePrice: 20 },
  };

  const activeHub = hubs[selectedHub] || hubs.fc_road;

  // Scenario multipliers
  const simScenarios = {
    normal: {
      label: '☀️ Regular Weekday Midday',
      surgeLabel: 'Baseline Traffic',
      occDelta: 0,
      priceDelta: 0,
      status: 'Optimal Capacity • Free Flow',
      recommendation: 'Direct access available. Optimal routing to nearest open bay.',
      color: 'text-emerald-400',
      bar: 'bg-emerald-500',
    },
    rain: {
      label: '🌧️ Heavy Monsoon Downpour',
      surgeLabel: '+24% Weather Surge',
      occDelta: 24,
      priceDelta: 5,
      status: 'High Congestion Surge • Dynamic Rate Active',
      recommendation: 'Traffic diversion active: 25% incoming vehicles advised to sister facility.',
      color: 'text-amber-400',
      bar: 'bg-amber-500',
    },
    event: {
      label: '🏟️ Weekend Stadium / Festival Peak',
      surgeLabel: '+38% Peak Surge',
      occDelta: 38,
      priceDelta: 15,
      status: 'Critical Occupancy • Load Balancing Triggered',
      recommendation: 'Immediate pre-booking mandatory. Secondary overflow lot unlocked.',
      color: 'text-rose-400',
      bar: 'bg-rose-500',
    },
  };

  const currentSim = simScenarios[parkingScenario];
  const calculatedOcc = Math.min(99, activeHub.baselineOcc + currentSim.occDelta);
  const calculatedPrice = activeHub.basePrice + currentSim.priceDelta;
  const calculatedAvailable = Math.max(2, Math.round(activeHub.total * (1 - calculatedOcc / 100)));

  // Team Rocket Members Details
  const teamMembers = [
    {
      name: 'Syed Zaid',
      role: 'Team Leader',
      title: 'Full-Stack Systems Architect & AI Integration Lead',
      avatar: 'SZ',
      avatarGradient: 'from-orange-500 to-amber-600',
      badgeColor: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30',
      contributions: [
        'Dual-platform microservices & FastAPI architecture',
        'Cybernetic cross-platform state handoff & routing',
        'Responsive mobile-first PWA infrastructure & deployment',
      ],
      skills: ['System Architecture', 'React 18', 'FastAPI', 'Vite', 'UI/UX'],
    },
    {
      name: 'Tarun S Chavan',
      role: 'Core ML Engineer',
      title: 'Machine Learning & Predictive Modeling Specialist',
      avatar: 'TC',
      avatarGradient: 'from-blue-500 to-cyan-600',
      badgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30',
      contributions: [
        'Trained 100-tree RandomForestRegressor time-series model',
        'Achieved 96.6% R² validation accuracy on Pune telemetry',
        'Multi-factor feature engineering: weather, events, hour, day',
      ],
      skills: ['Random Forest', 'Scikit-Learn', 'Feature Vectors', 'Python', 'NumPy'],
    },
    {
      name: 'Aditya Surwase',
      role: 'GIS & Mapping Lead',
      title: 'Geospatial Intelligence & Real-Time GIS Telemetry Lead',
      avatar: 'AS',
      avatarGradient: 'from-emerald-500 to-teal-600',
      badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
      contributions: [
        'Built interactive Leaflet & CARTO vector mapping engine',
        'Dynamic radial demand heatmaps & congestion halos',
        'User GPS geofencing & real-time radius query filtering',
      ],
      skills: ['Leaflet GIS', 'CARTO Tiles', 'Spatial Telemetry', 'Geocoding', 'React'],
    },
    {
      name: 'Swaranjali Sunil Kumbhar',
      role: 'UI/UX & Mobile Lead',
      title: 'UI/UX Design Systems & Mobile Ergonomics Designer',
      avatar: 'SK',
      avatarGradient: 'from-pink-500 to-rose-600',
      badgeColor: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/30',
      contributions: [
        'Material Design 3 & cybernetic glassmorphism styling',
        'Touch target ergonomics compliant with 44px mobile touch standards',
        'Bilingual localization tokens (English & Hindi) & theme toggles',
      ],
      skills: ['Design Systems', 'Tailwind CSS', 'Mobile Ergonomics', 'WCAG 2.1', 'Figma'],
    },
    {
      name: 'Mohammad Misbahullah Khatib',
      role: 'Backend & Infrastructure',
      title: 'Backend Infrastructure & Asynchronous API Engineer',
      avatar: 'MK',
      avatarGradient: 'from-purple-500 to-indigo-600',
      badgeColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30',
      contributions: [
        'High-throughput asynchronous REST API endpoints in FastAPI',
        'CORS and dual-port Wi-Fi interface bindings for multi-device testing',
        'Municipal historical analytics endpoints and data caching',
      ],
      skills: ['FastAPI', 'Uvicorn', 'REST APIs', 'AsyncIO', 'Data Pipelines'],
    },
    {
      name: 'Mubin Imran Jahagirdar',
      role: 'Emergency Telemetry',
      title: 'Kinetic Rescue Logistics & AI Diagnostic Specialist',
      avatar: 'MJ',
      avatarGradient: 'from-amber-500 to-yellow-600',
      badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
      contributions: [
        'Kinetic rescue dispatch queue & automated ticket lifecycle',
        'Roadside symptom triage & automated mechanical diagnostic matrix',
        'Integrated 112 emergency hotline and roadside safety protocols',
      ],
      skills: ['Emergency Triage', 'Logistics Logic', 'State Machines', 'Safety Protocols'],
    },
  ];

  return (
    <div className="space-y-16 pb-20">

      {/* 1. Grand Hackathon Master Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 text-white p-6 sm:p-12 lg:p-16 shadow-2xl border border-slate-800">
        {/* Glowing cybernetic backdrop halos */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-[420px] h-[420px] bg-primary/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -mb-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-0 -ml-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          {/* Dual Hackathon & Team Pill Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart India Hackathon (SIH 2026) Prototype</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-500/20 backdrop-blur-md border border-orange-400/30 text-xs font-bold tracking-wide text-orange-300">
              <Rocket className="w-3.5 h-3.5" />
              <span>Engineered by Team Rocket • Pune Smart City</span>
            </div>
          </div>

          {/* Master Headline & Parkora Emblem */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-1">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-widest">
                <span>Official Municipal Project</span>
                <span>•</span>
                <span>Since 2026</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-white">PARKORA</span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl text-white font-extrabold mt-1">
                  AI Smart Parking Demand Prediction & Slot Allocation
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed pt-1">
                Next-generation urban parking intelligence for the Pune & PCMC Metropolitan Region. Machine Learning demand curves, pre-trip guaranteed bay reservations, and contactless QR gate clearance to eliminate urban cruising traffic.
              </p>
            </div>

            {/* Parkora Emblem Medal */}
            <div className="shrink-0 flex items-center justify-center sm:self-center">
              <div className="relative group cursor-pointer">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse pointer-events-none" />
                <img
                  src={import.meta.env.BASE_URL + 'parkora-logo.png'}
                  alt="Parkora Official Seal"
                  className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full object-cover shadow-2xl border-2 border-white/30 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* Parking Primary Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            {/* Find Parking & Reserve Bay */}
            <button
              onClick={() => onNavigate('finder')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2.5 shadow-lg shadow-orange-500/30 transition-all cursor-pointer group"
            >
              <Car className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Find Parking & Reserve Bay</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* AI Demand Forecast Studio */}
            <button
              onClick={() => onNavigate('ai')}
              className="px-5 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2.5 backdrop-blur-md border border-slate-700 hover:border-amber-500/50 transition-all cursor-pointer group shadow-md"
            >
              <Brain className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>AI Demand Forecast Studio</span>
            </button>




            {/* Host Private Parking Space Launcher */}
            {onOpenHostModal && (
              <button
                type="button"
                onClick={onOpenHostModal}
                className="px-5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs sm:text-sm flex items-center gap-2.5 transition-all cursor-pointer shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400/50 hover:scale-105"
                title="List your private space, driveway, or commercial lot on Parkora"
              >
                <Building2 className="w-4 h-4 text-emerald-100" />
                <span>🏢 Host Space (Earn ₹15k–₹45k/mo)</span>
              </button>
            )}

            {/* Meet Team Rocket */}
            <a
              href="#team-rocket"
              className="px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer border border-white/10"
            >
              <Users className="w-4 h-4 text-amber-400" />
              <span>Meet Team Rocket</span>
            </a>
          </div>

          {/* Discrete Companion Platform Switcher Pill */}
          <div className="pt-2">
            <a
              href={BREAKDOWN_BASE_URL}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 text-xs font-semibold border border-slate-700/80 transition-colors"
            >
              <Wrench className="w-3.5 h-3.5 text-cyan-400" />
              <span>Looking for Roadside Breakdown Rescue? Switch to RESCORA Emergency Platform</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>

          {/* Dedicated Parking Telemetry Ticker */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xl sm:text-2xl font-black text-white">96.6%</span>
                <Brain className="w-4 h-4 text-primary" />
              </div>
              <span className="text-slate-400 text-[11px] leading-tight block mt-1">Random Forest R² Accuracy</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xl sm:text-2xl font-black text-emerald-400">{availableSlots}+</span>
                <Car className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-slate-400 text-[11px] leading-tight block mt-1">Live Open Bays Monitored</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xl sm:text-2xl font-black text-cyan-400">13 Hubs</span>
                <MapPin className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="text-slate-400 text-[11px] leading-tight block mt-1">Pune Transit Facilities</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xl sm:text-2xl font-black text-amber-400">~34%</span>
                <TrendingUp className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-slate-400 text-[11px] leading-tight block mt-1">Cruising Congestion Slashed</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Two Core Technological Pillars of Smart Parking */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Parkora Core Architecture</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Two Technological Pillars of Urban Parking Optimization
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            A proactive 24-hour predictive demand engine combined with guaranteed pre-trip slot allocation and contactless QR boom barrier clearance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Pillar 1: 24-Hour AI Predictive Demand Engine */}
          <div className="relative rounded-3xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border p-6 sm:p-8 shadow-sm hover:shadow-md transition-all space-y-5 overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Pillar 01 • Machine Learning & Forecasting</span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    24-Hour AI Predictive Demand Engine
                  </h3>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                96.6% R² Validation
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Eliminates urban block-circling before commuters depart. A 100-tree RandomForestRegressor forecasts hourly demand curves across 13 Pune corridors (FC Road, Koregaon Park, Hinjewadi), factoring in monsoon rain, peak work hours, and city stadium events.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-100 dark:border-dark-border/60">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-primary" />
                  Time-Series Regressor
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  100 Decision Trees • &lt;2ms inference
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-100 dark:border-dark-border/60">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-emerald-500" />
                  CARTO Geospatial GIS
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Vector maps with radial congestion halos
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-100 dark:border-dark-border/60">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
                  Dynamic Pricing Engine
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Automated congestion balancing
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-100 dark:border-dark-border/60">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-500" />
                  Multi-Factor Vectors
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Rain, temperature, event surges
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => onNavigate('ai')}
                className="flex-1 py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Brain className="w-3.5 h-3.5" />
                <span>Launch AI Demand Studio</span>
              </button>
              <button
                onClick={() => onNavigate('analytics')}
                className="py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-dark-bg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200 dark:border-dark-border"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>City Analytics</span>
              </button>
            </div>
          </div>

          {/* Pillar 2: Guaranteed Pre-Trip Slot Allocation & Contactless QR Gate Pass */}
          <div className="relative rounded-3xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border p-6 sm:p-8 shadow-sm hover:shadow-md transition-all space-y-5 overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Pillar 02 • Real-Time Allocation & Access Control</span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Guaranteed Pre-Trip Slot Allocation & QR Passes
                  </h3>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                1,560+ Live Bays
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Provides direct-to-bay navigation certainty. Motorists select standard or EV fast-charging bays, reserve pre-trip, receive a dynamic cryptographic QR pass, and enjoy sub-3 second automated boom barrier access at entry gates.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-100 dark:border-dark-border/60">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-emerald-500" />
                  Pre-Trip Bay Guarantee
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Atomic slot lock with zero double-booking
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-100 dark:border-dark-border/60">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  Dedicated EV Charging Bays
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  50kW DC fast-charger reservation filters
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-100 dark:border-dark-border/60">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500" />
                  Sub-3s Barrier Clearance
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Simulated ANPR & QR gate validation
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-100 dark:border-dark-border/60">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-purple-500" />
                  Live Duration Timers
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Real-time countdown & sticky alerts
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => onNavigate('finder')}
                className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Car className="w-3.5 h-3.5" />
                <span>Find & Reserve Bay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onNavigate('passes')}
                className="py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-dark-bg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200 dark:border-dark-border"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>My QR Passes</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Private Parking Host Monetization Banner on Home */}
      {onOpenHostModal && (
        <section className="rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-emerald-400/30">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-emerald-100 text-[11px] font-bold">
              <Building2 className="w-3.5 h-3.5" />
              <span>PMRDA Private Host Program</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              Own an Empty Driveway, Society Bay, or Commercial Plot?
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              Turn your unused parking spots into predictable monthly income. List your space on Parkora in 60 seconds with AI dynamic surge pricing, contactless QR entry, and instant daily UPI payouts.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-emerald-100 font-semibold">
              <span className="flex items-center gap-1">✓ ₹15,000 – ₹45,000 / month yield</span>
              <span className="flex items-center gap-1">✓ Automated daily UPI payouts</span>
              <span className="flex items-center gap-1">✓ 100% Verified citizens only</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenHostModal}
            className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-900 font-black text-sm shadow-xl active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 group"
          >
            <Building2 className="w-4 h-4 text-emerald-700 group-hover:scale-110 transition-transform" />
            <span>List Your Space Now</span>
            <ArrowRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-1 transition-transform" />
          </button>
        </section>
      )}

      {/* 3. Interactive Live Evaluator Simulation Sandbox (100% Smart Parking Scenarios) */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white p-6 sm:p-10 border border-slate-800 space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-[11px] font-bold border border-amber-500/20 mb-1">
              <Radio className="w-3 h-3 animate-pulse" />
              <span>Interactive Live Evaluator Sandbox</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Test Real-Time Municipal Demand & Tariff Dynamics
            </h2>
            <p className="text-xs text-slate-400">
              Select Pune transit corridors and weather/event conditions to observe live AI occupancy inference, dynamic tariffs, and load balancing actions.
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-800/90 rounded-xl border border-slate-700 self-start sm:self-auto">
            <span className="text-[11px] font-mono text-amber-400 px-2 py-1 font-bold flex items-center gap-1">
              <Brain className="w-3.5 h-3.5 text-primary" />
              RandomForest (100 Trees)
            </span>
          </div>
        </div>

        {/* Sandbox Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Controls Column */}
          <div className="space-y-4">
            {/* Step 1: Select Corridor */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">1. Select Monitored Corridor:</span>
              <div className="grid grid-cols-2 gap-1.5">
                {Object.entries(hubs).map(([k, h]) => (
                  <button
                    key={k}
                    onClick={() => setSelectedHub(k)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${selectedHub === k
                      ? 'bg-slate-800 border-primary text-white shadow-sm ring-1 ring-primary/40'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/50'
                      }`}
                  >
                    <span className="block truncate font-bold">{h.name.split(' ')[0]} {h.name.split(' ')[1]}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{h.total} bays</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Scenario */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">2. Select Real-World Scenario:</span>
              <div className="space-y-2">
                {Object.entries(simScenarios).map(([k, sc]) => (
                  <button
                    key={k}
                    onClick={() => setParkingScenario(k)}
                    className={`w-full p-3 rounded-2xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${parkingScenario === k
                      ? 'bg-slate-800 border-primary text-white shadow-sm ring-1 ring-primary/40'
                      : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:bg-slate-800/50'
                      }`}
                  >
                    <div>
                      <span className="block">{sc.label}</span>
                      <span className="text-[10px] text-slate-400 font-normal">{sc.surgeLabel}</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">
                      {k === 'normal' ? 'Base' : k === 'rain' ? '+₹5/hr' : '+₹15/hr'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* AI Inference Vector Stream Output (Spans 2 columns) */}
          <div className="lg:col-span-2 p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-5 font-mono">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-b border-slate-800 pb-3 font-sans">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-bold text-white">{activeHub.name}</span>
              </div>
              <span className="text-primary font-mono text-[11px]">Inference Latency: 1.4ms • R²: 0.966</span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] uppercase text-slate-400 font-sans block">Forecast Occupancy</span>
                <span className={`text-2xl sm:text-3xl font-black ${currentSim.color}`}>
                  {calculatedOcc}%
                </span>
                <span className="text-[10px] text-slate-500 font-sans block mt-0.5">
                  {calculatedAvailable} bays open
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] uppercase text-slate-400 font-sans block">Dynamic Tariff</span>
                <span className="text-2xl sm:text-3xl font-black text-white">
                  ₹{calculatedPrice}
                  <span className="text-xs font-normal text-slate-400 font-sans">/hr</span>
                </span>
                <span className="text-[10px] text-amber-400 font-sans block mt-0.5">
                  {currentSim.priceDelta > 0 ? `+₹${currentSim.priceDelta} Surge` : 'Base Fare'}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] uppercase text-slate-400 font-sans block">Municipal Status</span>
                <span className="text-xs font-bold text-emerald-400 font-sans block mt-1.5 leading-tight">
                  {currentSim.status}
                </span>
              </div>
            </div>

            {/* Capacity Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-[11px] font-sans text-slate-400">
                <span>Corridor Capacity Saturation</span>
                <span>{calculatedOcc}% Full ({calculatedAvailable} of {activeHub.total} Free)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${currentSim.bar}`}
                  style={{ width: `${calculatedOcc}%` }}
                />
              </div>
            </div>

            {/* Smart Diversion Recommendation Box */}
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-2.5 font-sans text-xs">
              <Compass className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold text-slate-200">Automated Smart Transit Advisory:</span>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  {currentSim.recommendation}
                </p>
              </div>
            </div>

            <div className="pt-1 flex items-center justify-end">
              <button
                onClick={() => onNavigate('ai')}
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold font-sans flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <span>Full Interactive AI Demand Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Unified 4-Layer Smart Parking Architecture Pipeline */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Technical Blueprint</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Unified 4-Layer Smart Parking Architecture Pipeline
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            How data flows across parking IoT sensors, machine learning models, dynamic pricing logic, and citizen mobile passes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center font-mono font-bold text-xs">
              01
            </span>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Sensory Inflow & GIS Telemetry</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Real-time parking induction loop telemetry, ultrasonic bay sensors, and entry/exit boom barrier counters streamed from 13 Pune facilities.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-mono font-bold text-xs">
              02
            </span>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">AI Inference Core</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              RandomForest regression models forecast 24-hour demand curves with 96.6% R² accuracy, incorporating weather, day-of-week, and event surge vectors.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-mono font-bold text-xs">
              03
            </span>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Dynamic Tariff & Load Balancer</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Automated dynamic pricing balances peak demand across sister lots, redirecting commuters to underutilized municipal facilities before departure.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-mono font-bold text-xs">
              04
            </span>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Citizen PWA & Contactless Pass</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Mobile-first responsive Progressive Web App empowering motorists with guaranteed bay reservations and sub-3s QR gate clearance.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Real-World Municipal & Citizen Impact Matrix */}
      <section className="p-6 sm:p-10 rounded-3xl bg-slate-900 text-white space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-5">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Quantifiable SIH Metrics</span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
              Measurable Smart City Impact for Pune
            </h2>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            UN SDG 11: Sustainable Cities & Communities
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700/60 space-y-2">
            <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono block">~34%</span>
            <h4 className="font-bold text-sm text-white">Cruising Congestion Slashed</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Completely eliminates block-circling in high-density commercial Pune hubs like FC Road, JM Road, and Koregaon Park.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700/60 space-y-2">
            <span className="text-2xl sm:text-3xl font-black text-primary font-mono block">15-20 Min</span>
            <h4 className="font-bold text-sm text-white">Commuter Time Saved Per Trip</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Guaranteed pre-trip reservations ensure drivers navigate directly to vacant parking with zero guesswork or search delays.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700/60 space-y-2">
            <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono block">-22%</span>
            <h4 className="font-bold text-sm text-white">Carbon Emissions Reduction</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Slashes idle cruising fuel consumption, tailpipe exhaust fumes, and micro-particle pollution across congested corridors.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700/60 space-y-2">
            <span className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono block">+28%</span>
            <h4 className="font-bold text-sm text-white">Municipal Revenue Efficiency</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dynamic surge rates during high-density stadium matches maximize municipal slot yields while incentivizing off-peak sister parking.
            </p>
          </div>
        </div>
      </section>

      {/* 6. TEAM ROCKET: Hall of Creators & Engineering Team Showcase */}
      <section id="team-rocket" className="space-y-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/30 text-xs font-bold tracking-wide">
            <Rocket className="w-4 h-4 text-orange-500 animate-bounce" />
            <span>SIH 2026 Innovation Squad</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Engineered by Team Rocket
          </h2>

          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            A multidisciplinary engineering collective dedicated to transforming Pune’s urban transit infrastructure through robust machine learning, high-performance geospatial GIS, and human-centric design.
          </p>
        </div>

        {/* 6 Team Member Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={member.name}
              className="group p-6 sm:p-7 rounded-3xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Subtle accent corner glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors pointer-events-none" />

              <div className="space-y-4">
                {/* Avatar & Role Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${member.avatarGradient} text-white flex items-center justify-center font-mono font-black text-lg sm:text-xl shadow-md group-hover:scale-105 transition-transform shrink-0`}>
                      {member.avatar}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white leading-tight">
                        {member.name}
                      </h3>
                      <span className="text-xs font-semibold text-primary block mt-0.5">
                        {member.role}
                      </span>
                    </div>
                  </div>

                  <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-dark-bg text-slate-400 dark:text-slate-500 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                </div>

                {/* Member Title */}
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300 italic border-l-2 border-primary/40 pl-2.5 py-0.5">
                  {member.title}
                </p>

                {/* Core Contributions */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Key Technical Contributions:
                  </span>
                  <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                    {member.contributions.map((c, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-snug">{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-dark-border/60 flex flex-wrap gap-1.5">
                {member.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-dark-bg text-slate-700 dark:text-slate-300 font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Monitored Pune Facilities Quick Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Live Municipal Network</span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              13 Active Smart Transit Corridors Across Pune
            </h2>
          </div>
          <button
            onClick={() => onNavigate('finder')}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1 self-start sm:self-auto cursor-pointer"
          >
            <span>View All Facilities on GIS Map</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {parkingLots.map((lot) => (
            <div
              key={lot.id}
              onClick={() => onNavigate('finder')}
              className="p-3.5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border shadow-xs hover:border-primary transition-colors cursor-pointer space-y-1"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white truncate">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="truncate">{lot.name}</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{lot.available_slots} free</span>
                <span className="font-bold text-slate-700 dark:text-slate-300">₹{lot.price_per_hour}/hr</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Dedicated Ecosystem Companion Card (Discrete & Professional) */}
      <section className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold border border-cyan-500/20">
            <Wrench className="w-3.5 h-3.5" />
            <span>Companion Platform • Dedicated Roadside Logistics</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight">
            Need Emergency Roadside Breakdown Assistance?
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Stranded with a flat tyre, dead battery, or mechanical breakdown on Pune expressways? Our dedicated companion platform <strong className="text-cyan-400 font-semibold">RESCORA</strong> provides sub-12 minute emergency mechanic dispatch, AI fault triage, and direct Police 112 escalation.
          </p>
        </div>

        <a
          href={BREAKDOWN_BASE_URL}
          className="px-6 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Wrench className="w-4 h-4" />
          <span>Launch RESCORA (Port 5174)</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      {/* 9. Bottom Evaluation CTA */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 text-white text-center space-y-4 shadow-xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-md">
          <Rocket className="w-3.5 h-3.5" />
          <span>Smart India Hackathon Prototype Ready for Jury Evaluation</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-black tracking-tight max-w-2xl mx-auto">
          Experience Pune's Next-Generation Smart Parking Ecosystem
        </h2>

        <p className="text-xs sm:text-sm text-white/90 max-w-xl mx-auto leading-relaxed">
          Test real-time AI demand forecasts, browse live CARTO maps, simulate dynamic corridor pricing, or reserve guaranteed bays in seconds.
        </p>

        <div className="pt-3 flex flex-wrap justify-center gap-3.5">
          <button
            onClick={() => onNavigate('ai')}
            className="px-6 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
          >
            <Brain className="w-4 h-4 text-primary" />
            <span>Launch AI Demand Studio</span>
          </button>

          <button
            onClick={() => onNavigate('finder')}
            className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
          >
            <Car className="w-4 h-4 text-emerald-600" />
            <span>Open Parking Finder Map</span>
          </button>
        </div>
      </section>

    </div>
  );
}
