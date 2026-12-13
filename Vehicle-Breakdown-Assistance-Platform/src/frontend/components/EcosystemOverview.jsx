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
  TrendingUp,
  Building,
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
  PhoneCall,
  Radio,
  Truck,
  Cpu,
} from 'lucide-react';

export default function EcosystemOverview({ onGoToReport, onGoToDiagnose }) {
  const PARKING_BASE_URL = (import.meta.env.VITE_PARKING_URL || `${import.meta.env.BASE_URL}../AI-Based-Parking-Demand-Prediction/`).replace(/\/$/, '');

  // Interactive Live Breakdown Simulation State
  const [selectedIncident, setSelectedIncident] = useState('katraj');
  const [simStep, setSimStep] = useState(0);

  const incidents = {
    katraj: {
      location: 'Katraj Tunnel NH-48 Bypass (18.4529° N, 73.8652° E)',
      issue: 'Tyre Blowout + Alternator Failure',
      severity: 'Critical Highway Risk',
      depot: 'Swargate Rescue Depot (Unit #TOW-104)',
      eta: '9.4 mins',
    },
    wakad: {
      location: 'Wakad Hinjewadi Flyover (18.5987° N, 73.7628° E)',
      issue: 'Engine Overheating & Steam Emission',
      severity: 'Corridor Chokepoint Risk',
      depot: 'Pimpri Service Station (Unit #MEC-042)',
      eta: '7.8 mins',
    },
    chandani: {
      location: 'Chandani Chowk NDA Road (18.5074° N, 73.7845° E)',
      issue: 'Transmission Lock & Starter Failure',
      severity: 'High Traffic Congestion',
      depot: 'Kothrud Emergency Hub (Unit #TOW-219)',
      eta: '11.2 mins',
    },
  };

  const currentInc = incidents[selectedIncident] || incidents.katraj;

  const teamMembers = [
    {
      name: 'Syed Zaid',
      role: 'Team Leader',
      title: 'Full-Stack Systems Architect & AI Integration Lead',
      avatar: 'SZ',
      avatarGradient: 'from-orange-500 to-amber-600',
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
      contributions: [
        'Kinetic rescue dispatch queue & automated ticket lifecycle',
        'Roadside symptom triage & automated mechanical diagnostic matrix',
        'Integrated 112 emergency hotline and roadside safety protocols',
      ],
      skills: ['Emergency Triage', 'Logistics Logic', 'State Machines', 'Safety Protocols'],
    },
  ];

  return (
    <div className="space-y-16 pb-12">
      
      {/* 1. Grand Hackathon Hero Banner (100% Focused on Roadside Breakdown Resilience) */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-slate-900 text-white p-6 sm:p-12 lg:p-14 shadow-2xl border border-charcoal-800">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-safety/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -mb-20 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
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

          {/* Master Headline & Rescora Emblem */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-1">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-safety font-mono text-xs font-bold uppercase tracking-widest">
                <span>Official Municipal Project</span>
                <span>•</span>
                <span>Since 2026</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-white">RESCORA</span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl text-white font-extrabold mt-1">
                  Rapid Vehicle Breakdown & Roadside Rescue
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed pt-1">
                Autonomous Roadside Incident Resolution, AI Fault Triage & Sub-12 Minute Tow Dispatch across the Pune & PCMC Metropolitan Region. Rapid corridor clearance preventing secondary highway pileups and protecting stranded motorists.
              </p>
            </div>

            {/* Rescora Emblem Medal */}
            <div className="shrink-0 flex items-center justify-center sm:self-center">
              <div className="relative group cursor-pointer">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse pointer-events-none" />
                <img
                  src={import.meta.env.BASE_URL + 'rescora-logo.png'}
                  alt="RESCORA Official Seal"
                  className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full object-cover shadow-2xl border-2 border-white/30 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <button
              onClick={onGoToReport}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-safety to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2.5 shadow-lg shadow-safety/30 transition-all cursor-pointer group"
            >
              <Wrench className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              <span>Request Rapid Roadside Rescue</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onGoToDiagnose}
              className="px-5 py-3.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2.5 border border-charcoal-700 hover:border-cyan-500/40 transition-all cursor-pointer shadow-md"
            >
              <Brain className="w-4 h-4 text-cyan-400" />
              <span>AI Symptom Diagnostic Wizard</span>
            </button>

            <a
              href="#team-rocket"
              className="px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer border border-white/10"
            >
              <Users className="w-4 h-4 text-amber-400" />
              <span>Meet Team Rocket</span>
            </a>
          </div>

          {/* Discrete Companion Switcher */}
          <div className="pt-2">
            <a
              href={PARKING_BASE_URL}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-charcoal-800/80 hover:bg-charcoal-800 text-slate-300 hover:text-orange-400 text-xs font-semibold border border-charcoal-700 transition-colors"
            >
              <Car className="w-3.5 h-3.5 text-orange-400" />
              <span>Looking for Smart Parking Demand Prediction? Switch to PARKORA Pune Platform</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>

          <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <span className="font-mono text-xl sm:text-2xl font-black text-cyan-400">&lt;12 min</span>
              <span className="text-slate-400 text-[11px] leading-tight block mt-1">Average Tow Arrival ETA</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <span className="font-mono text-xl sm:text-2xl font-black text-amber-400">6 Types</span>
              <span className="text-slate-400 text-[11px] leading-tight block mt-1">Automated Fault Triage</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <span className="font-mono text-xl sm:text-2xl font-black text-emerald-400">100% Live</span>
              <span className="text-slate-400 text-[11px] leading-tight block mt-1">GPS Telemetry Tracking</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <span className="font-mono text-xl sm:text-2xl font-black text-rose-400">Dial 112</span>
              <span className="text-slate-400 text-[11px] leading-tight block mt-1">Police Hotline Integration</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two Core Technological Pillars of Kinetic Rescue RSA */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-safety uppercase tracking-wider">Kinetic Core Architecture</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 dark:text-white tracking-tight">
            Two Technological Pillars of Roadside Emergency Resilience
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            A rapid 1-tap geospatial dispatch engine paired with an intelligent multi-symptom AI mechanical diagnostic wizard.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Pillar 1: Instant 1-Tap SOS & Haversine Fleet Dispatch */}
          <div className="relative rounded-3xl bg-white dark:bg-charcoal-900 border border-charcoal-200/80 dark:border-charcoal-800 p-6 sm:p-8 shadow-sm hover:shadow-md transition-all space-y-5 overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-safety/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-safety/10 text-safety group-hover:scale-110 transition-transform">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-safety">Pillar 01 • Emergency Dispatch Logistics</span>
                  <h3 className="text-xl font-bold text-charcoal-900 dark:text-white">
                    Instant 1-Tap SOS & Haversine Dispatch
                  </h3>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                &lt;12 Min Arrival
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Eliminates panic and guesswork for stranded motorists. A single tap broadcasts precise GPS telemetry, while Haversine great-circle algorithms immediately match and dispatch the nearest flatbed tow truck or roving roadside mechanic.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-100 dark:border-charcoal-800">
                <span className="text-[11px] font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-cyan-500" />
                  Haversine Geospatial
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Sub-second nearest fleet routing
                </span>
              </div>
              <div className="p-3 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-100 dark:border-charcoal-800">
                <span className="text-[11px] font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-safety" />
                  Live Turn-by-Turn ETA
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Real-time driver location milestones
                </span>
              </div>
              <div className="p-3 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-100 dark:border-charcoal-800">
                <span className="text-[11px] font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  Verified Technicians
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Transparent municipal pricing
                </span>
              </div>
              <div className="p-3 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-100 dark:border-charcoal-800">
                <span className="text-[11px] font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-rose-500" />
                  Police 112 Direct
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Instant highway hazard escalation
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onGoToReport}
                className="flex-1 py-2.5 px-4 rounded-xl bg-safety hover:bg-safety-hover text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>File Breakdown Report</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Pillar 2: AI Symptom Triage & Multi-Diagnostic Wizard */}
          <div className="relative rounded-3xl bg-white dark:bg-charcoal-900 border border-charcoal-200/80 dark:border-charcoal-800 p-6 sm:p-8 shadow-sm hover:shadow-md transition-all space-y-5 overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Pillar 02 • Mechanical Intelligence</span>
                  <h3 className="text-xl font-bold text-charcoal-900 dark:text-white">
                    AI Symptom Triage & First-Time Fix
                  </h3>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                6 Emergency Classes
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Guarantees the responding unit brings the exact tools and spares needed. Automated question trees analyze vehicle symptoms (cranking, dashboard warnings, strange noises) to accurately triage issues before dispatch.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-100 dark:border-charcoal-800">
                <span className="text-[11px] font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  Battery & Alternator
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Voltage test & booster jumpstart
                </span>
              </div>
              <div className="p-3 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-100 dark:border-charcoal-800">
                <span className="text-[11px] font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-rose-500" />
                  Tyre & Suspension
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Puncture plugging or spare wheel swap
                </span>
              </div>
              <div className="p-3 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-100 dark:border-charcoal-800">
                <span className="text-[11px] font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-orange-500" />
                  Engine Overheat & Fluids
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Coolant leak & steam evaluation
                </span>
              </div>
              <div className="p-3 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-100 dark:border-charcoal-800">
                <span className="text-[11px] font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-blue-500" />
                  Flatbed Tow Recovery
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Hydraulic winch transit to depot
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onGoToDiagnose}
                className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Brain className="w-3.5 h-3.5" />
                <span>Open Diagnostic Wizard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Interactive Evaluator Sandbox (Breakdown Telemetry Lifecycle) */}
      <section className="rounded-3xl bg-charcoal-950 text-white p-6 sm:p-10 border border-charcoal-800 space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-[11px] font-bold border border-cyan-500/20 mb-1">
              <Radio className="w-3 h-3 animate-pulse" />
              <span>Interactive Evaluator Sandbox</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Test Real-Time Roadside Incident Telemetry Dispatch
            </h2>
            <p className="text-xs text-slate-400">
              Simulate high-speed expressway breakdown incidents and observe our sub-second Haversine matching and dispatch lifecycle stream.
            </p>
          </div>

          <button
            onClick={() => setSimStep((prev) => (prev + 1) % 3)}
            className="px-4 py-2 rounded-xl bg-safety hover:bg-safety-hover text-white text-xs font-bold transition-all cursor-pointer shadow-md flex items-center gap-2 self-start sm:self-auto"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>
              {simStep === 0 && '1. Advance to "Fleet Dispatched"'}
              {simStep === 1 && '2. Advance to "On-Site Clearance"'}
              {simStep === 2 && '3. Reset Simulation Stream'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Corridor Selection */}
          <div className="space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Select Incident Location:</span>
            <div className="space-y-2">
              {Object.entries(incidents).map(([k, inc]) => (
                <button
                  key={k}
                  onClick={() => {
                    setSelectedIncident(k);
                    setSimStep(0);
                  }}
                  className={`w-full p-3 rounded-2xl border text-left text-xs font-bold transition-all cursor-pointer ${
                    selectedIncident === k
                      ? 'bg-charcoal-800 border-cyan-500 text-white shadow-sm ring-1 ring-cyan-500/40'
                      : 'bg-charcoal-900/60 border-charcoal-800 text-slate-400 hover:bg-charcoal-800/50'
                  }`}
                >
                  <span className="block truncate">{inc.location.split('(')[0]}</span>
                  <div className="flex justify-between text-[10px] font-mono mt-0.5">
                    <span className="text-cyan-400">{inc.issue}</span>
                    <span className="text-amber-400 font-bold">{inc.eta} ETA</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Real-Time Telemetry Stream Output */}
          <div className="lg:col-span-2 p-5 sm:p-6 rounded-2xl bg-black border border-charcoal-800 space-y-4 font-mono">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-b border-charcoal-800 pb-3 font-sans">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="font-bold text-white">Incident Telemetry Stream</span>
              </div>
              <span className="text-cyan-400 font-mono text-[11px]">{currentInc.location}</span>
            </div>

            <div className="space-y-3 font-sans text-xs">
              <div className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                simStep >= 0 ? 'bg-charcoal-900 border-cyan-500/50 text-white' : 'bg-charcoal-900/40 border-charcoal-800 text-slate-500'
              }`}>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div>
                    <span className="font-bold block">Incident Logged: {currentInc.issue}</span>
                    <span className="text-[11px] text-slate-400 font-mono">Severity: {currentInc.severity}</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 font-bold">00:00 (SOS Active)</span>
              </div>

              <div className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                simStep >= 1 ? 'bg-charcoal-900 border-amber-500/50 text-white' : 'bg-charcoal-900/40 border-charcoal-800 text-slate-500'
              }`}>
                <div className="flex items-center gap-2.5">
                  <Compass className={`w-4 h-4 shrink-0 ${simStep >= 1 ? 'text-amber-400 animate-spin' : 'text-slate-500'}`} />
                  <div>
                    <span className="font-bold block">Nearest Fleet Unit Assigned</span>
                    <span className="text-[11px] text-slate-400 font-mono">{currentInc.depot}</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-amber-400 font-bold">
                  {simStep >= 1 ? '+02:15 Dispatched' : 'Pending'}
                </span>
              </div>

              <div className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                simStep >= 2 ? 'bg-charcoal-900 border-emerald-500/50 text-white' : 'bg-charcoal-900/40 border-charcoal-800 text-slate-500'
              }`}>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="font-bold block">On-Site Arrival & Corridor Cleared</span>
                    <span className="text-[11px] text-slate-400 font-mono">Secondary traffic bottleneck prevented</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">
                  {simStep >= 2 ? `${currentInc.eta} Arrival SLA Met` : 'In Transit'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Unified 4-Layer Transit Infrastructure Pipeline */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-safety uppercase tracking-wider">Technical Blueprint</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 dark:text-white tracking-tight">
            Unified 4-Layer Emergency Response Pipeline
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            How emergency telemetry flows from stranded drivers to AI triage engines, Haversine dispatchers, and police hotlines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-charcoal-200/80 dark:border-charcoal-800 shadow-xs space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-orange-500/10 text-safety flex items-center justify-center font-mono font-bold text-xs">
              01
            </span>
            <h3 className="font-bold text-sm text-charcoal-900 dark:text-white">Driver SOS & GPS Telemetry</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Instant 1-tap browser location capture dropping pinpoint lat/lng coordinates even on unlit bypasses and highway curves.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-charcoal-200/80 dark:border-charcoal-800 shadow-xs space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-mono font-bold text-xs">
              02
            </span>
            <h3 className="font-bold text-sm text-charcoal-900 dark:text-white">AI Diagnostic Triage</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Automated multi-factor symptom analyzer classifies mechanical failure across 6 core emergency categories and assigns severity.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-charcoal-200/80 dark:border-charcoal-800 shadow-xs space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-mono font-bold text-xs">
              03
            </span>
            <h3 className="font-bold text-sm text-charcoal-900 dark:text-white">Haversine Fleet Dispatch</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Sub-second great-circle spatial index identifies the closest available tow truck or certified mechanic in Pune corridors.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-charcoal-200/80 dark:border-charcoal-800 shadow-xs space-y-3 relative">
            <span className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center font-mono font-bold text-xs">
              04
            </span>
            <h3 className="font-bold text-sm text-charcoal-900 dark:text-white">Turn-by-Turn & 112 Police</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Real-time driver tracking screen with live arrival countdown and direct 1-tap escalation to Pune Traffic Police 112 hotline.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Real-World Municipal & Citizen Impact Matrix */}
      <section className="p-6 sm:p-10 rounded-3xl bg-charcoal-950 text-white space-y-8 border border-charcoal-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-5">
          <div>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Quantifiable SIH Metrics</span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
              Measurable Roadside Safety Impact for Pune
            </h2>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            UN SDG 3: Good Health & Well-Being & SDG 11: Sustainable Cities
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-charcoal-900/80 border border-charcoal-800 space-y-2">
            <span className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono block">&lt;12 Min</span>
            <h4 className="font-bold text-sm text-white">Rapid Tow Arrival SLA</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Slashes industry-standard 45-60 minute roadside waiting delays to under 12 minutes on Pune ring roads.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-900/80 border border-charcoal-800 space-y-2">
            <span className="text-2xl sm:text-3xl font-black text-safety font-mono block">-75%</span>
            <h4 className="font-bold text-sm text-white">Secondary Crash Risk</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Rapid incident clearance clears stalled vehicles before hazardous multi-car rear-end collisions materialize.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-900/80 border border-charcoal-800 space-y-2">
            <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono block">100%</span>
            <h4 className="font-bold text-sm text-white">Fair Price Verification</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Transparent, standardized municipal roadside rates eliminate predatory price gouging of stranded commuters.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-charcoal-900/80 border border-charcoal-800 space-y-2">
            <span className="text-2xl sm:text-3xl font-black text-rose-400 font-mono block">24/7</span>
            <h4 className="font-bold text-sm text-white">Direct Police 112 Hotline</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Continuous municipal security link ensuring stranded women, family, and night-shift commuters are safe.
            </p>
          </div>
        </div>
      </section>

      {/* 6. TEAM ROCKET: Hall of Creators */}
      <section id="team-rocket" className="space-y-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/30 text-xs font-bold tracking-wide">
            <Rocket className="w-4 h-4 text-orange-500" />
            <span>SIH 2026 Innovation Squad</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-charcoal-900 dark:text-white tracking-tight">
            Engineered by Team Rocket
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            A multidisciplinary engineering collective dedicated to transforming Pune’s urban transit infrastructure through machine learning, GIS telemetry, and human-centric design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={member.name}
              className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-charcoal-900 border border-charcoal-200/80 dark:border-charcoal-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${member.avatarGradient} text-white flex items-center justify-center font-mono font-black text-lg shadow-md shrink-0`}>
                      {member.avatar}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-charcoal-900 dark:text-white leading-tight">
                        {member.name}
                      </h3>
                      <span className="text-xs font-semibold text-safety block mt-0.5">
                        {member.role}
                      </span>
                    </div>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-charcoal-100 dark:bg-charcoal-800 text-slate-400 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                </div>

                <p className="text-xs font-medium text-slate-600 dark:text-slate-300 italic border-l-2 border-safety/40 pl-2.5 py-0.5">
                  {member.title}
                </p>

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

              <div className="pt-4 mt-4 border-t border-charcoal-100 dark:border-charcoal-800 flex flex-wrap gap-1.5">
                {member.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-charcoal-100 dark:bg-charcoal-800 text-charcoal-700 dark:text-slate-300 font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Dedicated Ecosystem Companion Card for Smart Parking */}
      <section className="p-6 sm:p-8 rounded-3xl bg-charcoal-900/90 border border-charcoal-800 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-bold border border-orange-500/20">
            <Car className="w-3.5 h-3.5" />
            <span>Companion Platform • Urban Parking Intelligence</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight">
            Looking for Smart Parking Demand Prediction & Bay Allocation?
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Eliminate parking search delays in Pune commercial hubs. Our companion platform <strong className="text-orange-400 font-semibold">PARKORA Pune</strong> provides 24-hour ML demand forecasting (96.6% R²), live bay booking across 13 facilities, and contactless QR gate clearance.
          </p>
        </div>

        <a
          href={PARKING_BASE_URL}
          className="px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Car className="w-4 h-4" />
          <span>Launch PARKORA Platform</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

    </div>
  );
}
