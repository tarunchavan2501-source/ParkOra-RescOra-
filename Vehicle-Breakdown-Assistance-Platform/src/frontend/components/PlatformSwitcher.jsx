import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Brain,
  Car,
  Zap,
  Activity,
  CheckCircle2,
  Sparkles,
  Server,
  Compass,
  Cpu,
  X
} from 'lucide-react';

// Web Audio API: AI Neural Core Synthesizer (Unique for returning to Parking)
const playAiNeuralSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // 1. Crystal Neural Data Cascade (Ascending digital arpeggiation)
    const frequencies = [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760]; // Crystalline A-major harmonics
    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + (idx * 0.045);
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.04, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.35);
    });

    // 2. High-Tech AI Neural Frequency Stream
    const modOsc = ctx.createOscillator();
    const modGain = ctx.createGain();
    modOsc.type = 'square';
    modOsc.frequency.setValueAtTime(20, ctx.currentTime);
    modOsc.frequency.linearRampToValueAtTime(60, ctx.currentTime + 0.6);
    modGain.gain.setValueAtTime(140, ctx.currentTime);

    const carrierOsc = ctx.createOscillator();
    const carrierGain = ctx.createGain();
    carrierOsc.type = 'triangle';
    carrierOsc.frequency.setValueAtTime(600, ctx.currentTime);
    carrierOsc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.6);
    modOsc.connect(carrierOsc.frequency);

    carrierGain.gain.setValueAtTime(0.02, ctx.currentTime);
    carrierGain.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 0.25);
    carrierGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.75);

    carrierOsc.connect(carrierGain);
    carrierGain.connect(ctx.destination);

    modOsc.start();
    carrierOsc.start();
    modOsc.stop(ctx.currentTime + 0.75);
    carrierOsc.stop(ctx.currentTime + 0.75);

    // 3. Deep Quantum Sub-Bass Swell
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(65, ctx.currentTime + 0.15);
    subOsc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.75);
    subGain.gain.setValueAtTime(0.001, ctx.currentTime + 0.15);
    subGain.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 0.45);
    subGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.85);
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(ctx.currentTime + 0.15);
    subOsc.stop(ctx.currentTime + 0.85);

  } catch {
    // Graceful fallback if audio blocked
  }
};

export default function PlatformSwitcher({ currentPlatform = 'breakdown' }) {
  const [isWarping, setIsWarping] = useState(false);
  const [progress, setProgress] = useState(0);
  const [flashScreen, setFlashScreen] = useState(false);
  const animIntervalRef = useRef(null);

  const PARKING_BASE_URL = (import.meta.env.VITE_PARKING_URL || `${import.meta.env.BASE_URL}../AI-Based-Parking-Demand-Prediction/`).replace(/\/$/, '');

  // Handle Switch Trigger with the unique AI Neural LiDAR Experience
  const handleSwitchToParking = () => {
    if (isWarping) return;

    setIsWarping(true);
    setProgress(0);
    playAiNeuralSound();

    const startTime = Date.now();
    const duration = 900; // Sequence duration

    animIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 90) {
        setFlashScreen(true);
      }

      if (pct >= 100) {
        clearInterval(animIntervalRef.current);
        window.location.href = PARKING_BASE_URL;
      }
    }, 25);
  };

  return (
    <>
      {/* 1. Cybernetic Header Switcher Pill */}
      <div className="relative group shrink-0 flex items-center p-0.5 sm:p-1 bg-charcoal-100/90 dark:bg-charcoal-950/90 backdrop-blur-md rounded-full border border-charcoal-200/90 dark:border-charcoal-800 shadow-xs hover:border-cyan-500/40 transition-colors">
        {/* Inactive Trigger Button: Parkora Smart Parking */}
        <button
          type="button"
          onClick={handleSwitchToParking}
          className="group/btn flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-amber-400 dark:hover:text-amber-300 hover:bg-amber-500/10 dark:hover:bg-amber-950/40 transition-all duration-200 whitespace-nowrap cursor-pointer active:scale-95 shrink-0"
          title="Click to engage Parkora AI Demand Prediction Platform"
        >
          <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full overflow-hidden flex items-center justify-center shrink-0 shadow-xs">
            <img src={import.meta.env.BASE_URL + 'parkora-logo.png'} alt="Parkora" className="w-full h-full object-cover" />
          </div>
          <span className="hidden sm:inline">Parkora AI</span>
          <span className="sm:hidden">Parkora</span>
          <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover/btn:text-amber-400 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </button>

        {/* Active: RESCORA Rescue */}
        <div
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-gradient-to-r from-safety-dark via-safety to-amber-500 text-white shadow-sm shadow-safety/30 whitespace-nowrap select-none shrink-0"
          title="Active Platform: RESCORA Rescue"
        >
          <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full overflow-hidden flex items-center justify-center shrink-0 shadow-xs">
            <img src={import.meta.env.BASE_URL + 'rescora-logo.png'} alt="Rescora" className="w-full h-full object-cover" />
          </div>
          <span className="hidden sm:inline">RESCORA</span>
          <span className="sm:hidden">Rescue</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
        </div>

        {/* Hover Micro-Badge Preview */}
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 hidden group-hover:flex flex-col items-center pointer-events-none z-50">
          <div className="w-2 h-2 rotate-45 bg-slate-900 -mb-1 border-t border-l border-cyan-500/30" />
          <div className="bg-slate-950/95 backdrop-blur-md text-white text-[11px] font-medium py-2 px-3.5 rounded-xl shadow-2xl border border-cyan-500/40 whitespace-nowrap flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-cyan-400 font-bold font-mono">PARKORA AI</span>
            <span className="text-slate-500">|</span>
            <span>ParkWise AI Demand Core • 13 Pune Lots Monitored</span>
          </div>
        </div>
      </div>

      {/* 2. Fullscreen AI Neural LiDAR Overlay (Using React Portal to bypass backdrop-blur containing block) */}
      {isWarping && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 w-screen h-screen z-[9999999] flex flex-col items-center justify-center overflow-hidden bg-[#050b14]/98 backdrop-blur-3xl text-white select-none">

          {/* Cybernetic 3D Perspective Grid Background */}
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 40%, rgba(6, 182, 212, 0.35) 0%, transparent 60%), linear-gradient(to right, rgba(6, 182, 212, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.15) 1px, transparent 1px)`,
              backgroundSize: '100% 100%, 48px 48px, 48px 48px'
            }}
          />

          {/* Sweeping Cyan LiDAR Laser Beam */}
          <div className="pointer-events-none absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_24px_rgba(6,182,212,1)] animate-scanline" />

          {/* Main AI Neural HUD Module */}
          <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto px-6 text-center">

            {/* Top Tag: AI Neural Architecture */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-wider mb-6 shadow-sm shadow-cyan-500/10">
              <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>NEURAL INFERENCE ENGINE v4.2</span>
              <span className="w-1 h-1 rounded-full bg-cyan-400" />
              <span>PUNE URBAN MOBILITY CORE</span>
            </div>

            {/* Central 3D LiDAR Holographic Core */}
            <div className="relative w-48 h-48 mb-6 flex items-center justify-center">

              {/* Outer Rangefinder Ring with Compass Markers */}
              <div className="absolute inset-0 rounded-full border border-cyan-500/30 flex items-center justify-center">
                <span className="absolute top-1 text-[9px] font-mono text-cyan-400/70">0° N</span>
                <span className="absolute right-1 text-[9px] font-mono text-cyan-400/70">90° E</span>
                <span className="absolute bottom-1 text-[9px] font-mono text-cyan-400/70">180° S</span>
                <span className="absolute left-1 text-[9px] font-mono text-cyan-400/70">270° W</span>
              </div>

              {/* Rotating LiDAR Radar Sweep Beam */}
              <div
                className="absolute inset-1 rounded-full animate-lidar pointer-events-none opacity-40"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0deg, rgba(6, 182, 212, 0.4) 45deg, transparent 50deg)'
                }}
              />

              {/* Concentric Range Rings (500m & 1.5km) */}
              <div className="absolute inset-5 rounded-full border border-dashed border-cyan-500/40 animate-cyber-spin" />
              <div className="absolute inset-10 rounded-full border border-dotted border-blue-400/50 animate-cyber-spin-reverse" />

              {/* Floating Pune Municipal Sensor Nodes around the Radar */}
              <div className="absolute -top-3 -left-4 px-2 py-0.5 rounded bg-slate-900/90 border border-emerald-500/40 text-[9px] font-mono text-emerald-400 shadow-md flex items-center gap-1 animate-neural-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>FC RD: 88%</span>
              </div>
              <div className="absolute -top-3 -right-4 px-2 py-0.5 rounded bg-slate-900/90 border border-cyan-500/40 text-[9px] font-mono text-cyan-400 shadow-md flex items-center gap-1 animate-neural-pulse" style={{ animationDelay: '0.4s' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>JM RD: 42%</span>
              </div>
              <div className="absolute -bottom-3 -left-4 px-2 py-0.5 rounded bg-slate-900/90 border border-cyan-500/40 text-[9px] font-mono text-cyan-400 shadow-md flex items-center gap-1 animate-neural-pulse" style={{ animationDelay: '0.8s' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>KP PARK: 76%</span>
              </div>
              <div className="absolute -bottom-3 -right-4 px-2 py-0.5 rounded bg-slate-900/90 border border-emerald-500/40 text-[9px] font-mono text-emerald-400 shadow-md flex items-center gap-1 animate-neural-pulse" style={{ animationDelay: '1.2s' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>SHIVAJI: 31%</span>
              </div>

              {/* Center Holographic AI Brain Core Badge */}
              <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 flex flex-col items-center justify-center text-white shadow-2xl shadow-cyan-500/50 border border-cyan-300/40">
                <Brain className="w-8 h-8 text-white animate-pulse" />
                <span className="text-[10px] font-black tracking-widest text-cyan-200 mt-0.5">AI CORE</span>
              </div>
            </div>

            {/* Title & Predictive Diagnostic Steps */}
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mb-2">
              ENGAGING PARKIWSE AI DEMAND PREDICTION HUB
            </h2>
            <p className="text-xs sm:text-sm text-cyan-300/90 max-w-lg mb-6 font-mono leading-relaxed h-10 flex items-center justify-center">
              {progress < 25 && '[AI TENSOR] Initializing Pune Urban LSTM-GRU Demand Matrix...'}
              {progress >= 25 && progress < 55 && '[LiDAR INGEST] Ingesting real-time slot telemetry across 13 Municipal Zones...'}
              {progress >= 55 && progress < 85 && '[OCCUPANCY VECTOR] Computing 4-hour forward probability (Confidence: 98.4%)...'}
              {progress >= 85 && '⚡ ENGAGING HIGH-DIMENSIONAL PARKING DEMAND DASHBOARD...'}
            </p>

            {/* Futuristic Cyan Data Progress Bar */}
            <div className="w-full max-w-md bg-slate-950/90 rounded-full p-1 border border-cyan-900/80 shadow-inner relative overflow-hidden mb-6">
              <div
                className="h-2.5 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 transition-all duration-75 ease-out shadow-[0_0_16px_rgba(6,182,212,0.9)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Live Urban AI Matrix Readout */}
            <div className="grid grid-cols-4 gap-3 w-full max-w-lg text-slate-400 font-mono text-[10px] pt-4 border-t border-cyan-950">
              <div className="flex flex-col items-center p-2 rounded-lg bg-slate-900/60 border border-cyan-950">
                <span className="text-slate-500">MODEL</span>
                <span className="text-cyan-300 font-bold mt-0.5">LSTM-GRU</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-lg bg-slate-900/60 border border-cyan-950">
                <span className="text-slate-500">ACCURACY</span>
                <span className="text-emerald-400 font-bold mt-0.5">98.4%</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-lg bg-slate-900/60 border border-cyan-950">
                <span className="text-slate-500">ACTIVE HUBS</span>
                <span className="text-cyan-300 font-bold mt-0.5">13 LOTS</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-lg bg-slate-900/60 border border-cyan-950">
                <span className="text-slate-500">LIVE BAYS</span>
                <span className="text-emerald-400 font-bold mt-0.5">2,840</span>
              </div>
            </div>

          </div>

          {/* Flash Effect on Completion */}
          <div
            className={`pointer-events-none absolute inset-0 bg-cyan-100 transition-opacity duration-150 ${flashScreen ? 'opacity-80' : 'opacity-0'
              }`}
          />
        </div>,
        document.body
      )}

    </>
  );
}
