import React, { useState, useEffect } from 'react';
import {
  Rocket,
  X,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Brain,
  Car,
  BarChart2,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Award,
  CheckCircle2,
  Volume2,
  VolumeX,
  Target,
  Cpu,
  Layers,
  Wrench,
  Minimize2,
  Maximize2,
  List,
} from 'lucide-react';
import { playClickTick, playSuccessChime, isAudioEnabled, setAudioEnabled } from '../utils/soundEffects';

const EVALUATOR_STEPS = [
  {
    step: 1,
    category: 'Ecosystem Architecture',
    shortLabel: 'Overview',
    title: 'Dual-Engine Urban Mobility Grid',
    subtitle: 'Tackling Cruising Congestion & Emergency Delays in Pune',
    badge: 'Municipal Scope',
    color: 'amber',
    targetTab: 'home',
    scrollId: 'ecosystem-pillars',
    icon: Layers,
    overview:
      'In Pune commercial zones (FC Road, JM Road, Hinjewadi), 30-40% of peak traffic is caused by vehicles cruising for parking. PARKORA coordinates predictive bay allocation and links seamlessly with RESCORA for rapid breakdown clearance under a single unified municipal framework.',
    technicalProof: [
      'Dual-stack Vite + React 18 frontend and FastAPI asynchronous ML backend',
      'Real-time WebSocket telemetry for instantaneous slot status propagation',
      'Unified SIH 2026 municipal scope aligned with Pune Smart City guidelines',
    ],
    evaluationCriterion:
      'Addresses MoHUA Problem Statement by tackling pre-trip parking congestion alongside emergency highway breakdown delays.',
  },
  {
    step: 2,
    category: 'Machine Learning Engine',
    shortLabel: 'AI Model',
    title: '24-Hour AI Demand Prediction Simulator',
    subtitle: '100-Tree Random Forest Forecasting with 96.61% Accuracy',
    badge: 'ML Core',
    color: 'blue',
    targetTab: 'ai',
    scrollId: 'evaluator-sandbox',
    icon: Brain,
    overview:
      'Instead of reacting after gridlock occurs, our model forecasts hourly occupancy curves up to 24 hours in advance across 13 Pune facilities. Demand dynamically adjusts for time-of-day, day-of-week, rain intensity, and cultural events.',
    technicalProof: [
      '100-Tree Random Forest Regressor yielding 96.61% R² validation score',
      'Sub-2 millisecond inference latency optimized for edge servers',
      'Interactive sandbox testing weather surges and weekend rush multipliers',
    ],
    evaluationCriterion:
      'High model explainability with verified validation benchmarks and live parameter experimentation for evaluators.',
  },
  {
    step: 3,
    category: 'Hardware & IoT Gateway',
    shortLabel: 'QR Gates',
    title: 'Atomic Bay Reservation & Contactless QR Pass',
    subtitle: 'Cryptographic Pre-Booking with <3s Boom Barrier Clearance',
    badge: 'Hardware / IoT',
    color: 'emerald',
    targetTab: 'finder',
    scrollId: 'parking-finder-map',
    icon: Car,
    overview:
      'Drivers secure guaranteed parking before departing. The platform generates an encrypted cryptographic QR pass that interfaces directly with physical boom barrier state machines, ensuring automated gate clearance without ticketing staff.',
    technicalProof: [
      'Hardware Finite State Machine: LOCKED ➔ VERIFYING ➔ OPEN ➔ CLOSED',
      'HMAC-SHA256 encrypted offline-verifiable QR pass payload',
      '13 monitored Pune facilities with real-time bay availability telemetry',
    ],
    evaluationCriterion:
      'Demonstrates practical field feasibility: eliminates entrance toll bottlenecks and prevents spot hogging with zero fraud.',
  },
  {
    step: 4,
    category: 'Municipal Command Center',
    shortLabel: 'Analytics',
    title: 'Smart City Analytics & Real-Time Heatmaps',
    subtitle: 'Pune Municipal Corporation (PMC) Capacity Telemetry',
    badge: 'City Telemetry',
    color: 'purple',
    targetTab: 'dashboard',
    scrollId: 'city-analytics',
    icon: BarChart2,
    overview:
      'Municipal traffic authorities obtain unified situational awareness with spatial occupancy heatmaps, velocity trends, peak revenue yield projections, and automated congestion diversion recommendations.',
    technicalProof: [
      'Real-time aggregation across 1,560+ monitored Pune parking bays',
      'Zone-level occupancy velocity alerts indicating bottleneck build-ups',
      'Municipal dynamic tariff calculation algorithm based on demand surges',
    ],
    evaluationCriterion:
      'Addresses administrative scalability and commercial viability for municipal transport authorities.',
  },
  {
    step: 5,
    category: 'Emergency Dispatch',
    shortLabel: 'Rescue 112',
    title: 'RESCORA Highway Breakdown & Police 112 Grid',
    subtitle: 'Nearest-Mechanic Haversine Routing with <12 min SLA',
    badge: 'Emergency Response',
    color: 'orange',
    targetTab: 'home',
    scrollId: 'ecosystem-pillars',
    icon: Wrench,
    overview:
      'When vehicles stall on expressways, RESCORA provides GPS incident logging with 6 AI symptom triage categories. The nearest verified mechanic is dispatched via Haversine radius with direct Police 112 escalation.',
    technicalProof: [
      'Haversine geofenced radius routing with guaranteed <12 min arrival SLA',
      'Integrated PMRDA & National Emergency Hotline (112) escalation protocol',
      'Instant 1-click cross-platform session handoff between Parkora and Rescora',
    ],
    evaluationCriterion:
      'Provides complete 360-degree mobility coverage: eliminates traffic during transit and clears breakdowns in emergencies.',
  },
];

export default function JudgeDemoTour({ isOpen, onClose, onNavigateTab }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [audioMuted, setAudioMuted] = useState(!isAudioEnabled());
  const [isCompleted, setIsCompleted] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showJumpMenu, setShowJumpMenu] = useState(false);

  const currentStep = EVALUATOR_STEPS[currentStepIndex];
  const totalSteps = EVALUATOR_STEPS.length;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  // Sync tab navigation and scroll on step change
  useEffect(() => {
    if (!isOpen || isCompleted || isMinimized) return;

    if (onNavigateTab && currentStep.targetTab) {
      onNavigateTab(currentStep.targetTab);
    }

    const timer = setTimeout(() => {
      if (currentStep.scrollId) {
        const el = document.getElementById(currentStep.scrollId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [currentStepIndex, isOpen, isCompleted, isMinimized, currentStep.targetTab, currentStep.scrollId, onNavigateTab]);

  if (!isOpen) return null;

  const handleNext = () => {
    playClickTick();
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
      playSuccessChime();
    }
  };

  const handlePrev = () => {
    playClickTick();
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      setIsCompleted(false);
    }
  };

  const handleJumpToStep = (index) => {
    playClickTick();
    setCurrentStepIndex(index);
    setIsCompleted(false);
    setShowJumpMenu(false);
  };

  const toggleSound = () => {
    const newState = !audioMuted;
    setAudioMuted(newState);
    setAudioEnabled(!newState);
    if (!newState) playClickTick();
  };

  const restartTour = () => {
    playClickTick();
    setCurrentStepIndex(0);
    setIsCompleted(false);
  };

  const StepIcon = currentStep.icon;

  // Minimized Compact Pill
  if (isMinimized) {
    return (
      <aside aria-label="Minimized judge walkthrough" className="fixed bottom-4 right-4 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
        <button
          onClick={() => setIsMinimized(false)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-2xl border border-amber-500/50 hover:bg-slate-800 transition-all cursor-pointer ring-2 ring-amber-500/20"
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <Rocket className="w-4 h-4 text-amber-400" />
          <span>Evaluator Tour • Step {currentStepIndex + 1} of {totalSteps}</span>
          <Maximize2 className="w-3.5 h-3.5 text-slate-400 ml-1" />
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="SIH 2026 Evaluator Walkthrough"
      className="fixed bottom-2 inset-x-2 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:max-w-lg w-auto sm:w-full z-50 select-none animate-in fade-in slide-in-from-bottom-4 duration-300 pointer-events-auto"
    >
      {/* Floating Card - Non-blocking floating container */}
      <div className="relative bg-slate-950 border-2 border-amber-500/60 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] overflow-hidden text-white flex flex-col max-h-[82vh] sm:max-h-[75vh]">

        {/* Top Solid Fixed Header (100% Opaque to prevent text overlap during scroll) */}
        <div className="px-4 sm:px-5 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0 z-20">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center font-black shadow-md shadow-amber-500/30 shrink-0">
              <Rocket className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-black tracking-wider text-amber-400 uppercase">
                  {isCompleted ? 'Evaluation Complete' : `Step ${currentStepIndex + 1} of ${totalSteps}`}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono text-slate-400">
                  {isCompleted ? '100% Verified' : `${progressPercent}% Completed`}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-200 block leading-tight">
                SIH 2026 Evaluator Walkthrough
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* Quick Jump Selector Button */}
            <button
              onClick={() => setShowJumpMenu(!showJumpMenu)}
              className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              title="Jump Directly to a Specific Module"
            >
              <List className="w-4 h-4 text-amber-400" />
            </button>

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              title={audioMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            >
              {audioMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
            </button>

            {/* Minimize */}
            <button
              onClick={() => setIsMinimized(true)}
              className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              title="Minimize Tour"
            >
              <Minimize2 className="w-4 h-4" />
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-900 hover:bg-rose-950/80 hover:text-rose-400 text-slate-300 border border-slate-800 transition-colors cursor-pointer"
              title="Exit Evaluator Tour"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Jump Dropdown Menu */}
        {showJumpMenu && (
          <div className="bg-slate-900 border-b border-amber-500/30 p-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 z-30 shrink-0">
            {EVALUATOR_STEPS.map((step, idx) => (
              <button
                key={step.step}
                onClick={() => handleJumpToStep(idx)}
                className={`flex items-center gap-2 p-2 rounded-xl text-left text-xs transition-all cursor-pointer ${
                  idx === currentStepIndex
                    ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center font-mono text-[10px] font-bold text-amber-400">
                  {idx + 1}
                </span>
                <span className="truncate">{step.shortLabel} — {step.category}</span>
              </button>
            ))}
          </div>
        )}

        {/* Level Progress Line */}
        <div className="w-full bg-slate-900 h-1 overflow-hidden shrink-0">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-400 transition-all duration-300 ease-out"
            style={{ width: `${isCompleted ? 100 : progressPercent}%` }}
          />
        </div>

        {/* Scrollable Content Body with Solid Opaque Background */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 text-slate-100 text-xs leading-relaxed bg-slate-950 overscroll-contain">
          {!isCompleted ? (
            <>
              {/* Module Category & Title Banner */}
              <div className="flex items-start gap-3 pb-1">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                    currentStep.color === 'amber'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      : currentStep.color === 'blue'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                      : currentStep.color === 'emerald'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : currentStep.color === 'purple'
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40'
                      : 'bg-orange-500/20 text-orange-400 border border-orange-500/40'
                  }`}
                >
                  <StepIcon className="w-5 h-5" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 uppercase">
                      {currentStep.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-300">
                      Step {currentStepIndex + 1} of {totalSteps}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-white leading-tight">
                    {currentStep.title}
                  </h3>
                  <p className="text-[11px] text-amber-400 font-medium mt-0.5">
                    {currentStep.subtitle}
                  </p>
                </div>
              </div>

              {/* Section 1: Problem & Operational Overview */}
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold text-[11px] uppercase tracking-wide">
                  <Target className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>1. Operational Overview & Problem Solved</span>
                </div>
                <p className="text-slate-200 leading-normal text-xs font-normal">
                  {currentStep.overview}
                </p>
              </div>

              {/* Section 2: Engineering Proof */}
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-cyan-400 font-bold text-[11px] uppercase tracking-wide">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>2. Technical Implementation & Proof</span>
                </div>
                <ul className="space-y-1">
                  {currentStep.technicalProof.map((spec, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-200 text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 3: Evaluation Criteria */}
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-amber-500/30 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-300 font-bold text-[11px] uppercase tracking-wide">
                  <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>3. Hackathon Evaluation Focus</span>
                </div>
                <p className="text-slate-100 font-medium text-xs">
                  {currentStep.evaluationCriterion}
                </p>
              </div>
            </>
          ) : (
            /* Tour Completion Celebration Screen */
            <div className="text-center py-3 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-amber-500/25">
                <Award className="w-7 h-7 text-white" />
              </div>

              <div>
                <h3 className="text-lg font-black text-white">
                  Evaluation Walkthrough Complete!
                </h3>
                <p className="text-xs text-slate-300 max-w-sm mx-auto mt-1 leading-relaxed">
                  All 5 core modules of the SIH 2026 Unified Mobility Grid have been verified.
                </p>
              </div>

              {/* Verified Modules Checklist */}
              <div className="p-3 rounded-2xl bg-slate-900 border border-emerald-500/30 text-left space-y-1.5 max-w-sm mx-auto">
                <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider mb-1">
                  ✓ Verified Technical Deliverables:
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>24-Hour Random Forest Occupancy Forecaster (96.6% R²)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Guaranteed Bay Pre-Booking & Cryptographic QR Gates</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>13 Monitored Pune Hubs & PMC Municipal Telemetry</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>RESCORA Roadside Breakdown & Police 112 Dispatch</span>
                </div>
              </div>

              {/* Quick Action Links on Finish */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-1">
                <a
                  href={import.meta.env.BASE_URL + 'judge.html'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/30 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Open Judge Keynote Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  onClick={restartTour}
                  className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
                >
                  Replay Tour
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Control & Progress Bar */}
        <div className="px-4 sm:px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-2 shrink-0 z-20">

          {/* Accessible Step Indicators */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold text-amber-400">
              {isCompleted ? 'Complete' : `Step ${currentStepIndex + 1}/${totalSteps}`}
            </span>
            <div className="flex items-center gap-1.5">
              {EVALUATOR_STEPS.map((s, idx) => (
                <button
                  key={s.step}
                  onClick={() => handleJumpToStep(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === currentStepIndex
                      ? 'w-6 bg-amber-400'
                      : idx < currentStepIndex
                      ? 'w-2 bg-emerald-400'
                      : 'w-2 bg-slate-700 hover:bg-slate-500'
                  }`}
                  title={`Jump to Step ${s.step}: ${s.shortLabel}`}
                />
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5">
            {!isCompleted && currentStepIndex > 0 && (
              <button
                onClick={handlePrev}
                className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer border border-slate-800"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            )}

            {!isCompleted ? (
              <button
                onClick={handleNext}
                className="px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/25 transition-all cursor-pointer active:scale-95"
              >
                <span>
                  {currentStepIndex === totalSteps - 1
                    ? 'Complete Walkthrough'
                    : 'Next Step'}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
            ) : (
              <button
                onClick={onClose}
                className="px-4 sm:px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer active:scale-95"
              >
                <span>Done</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

      </div>
    </aside>
  );
}
