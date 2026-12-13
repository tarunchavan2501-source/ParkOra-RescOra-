import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Wrench,
  Car,
  Zap,
  Shield,
  Radio,
  Activity,
  CheckCircle2,
  Sparkles,
  Server,
  X
} from 'lucide-react';

// Web Audio API Sci-Fi Sound Synthesizer (Zero external dependencies)
const playWarpSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // Sub-bass rumble ramp
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(90, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.6);
    gain1.gain.setValueAtTime(0.05, ctx.currentTime);
    gain1.linearRampToValueAtTime(0.18, ctx.currentTime + 0.4);
    gain1.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start();
    osc1.stop(ctx.currentTime + 0.85);

    // High laser/portal sweep
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(380, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.5);
    osc2.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.8);
    gain2.gain.setValueAtTime(0.01, ctx.currentTime);
    gain2.linearRampToValueAtTime(0.1, ctx.currentTime + 0.35);
    gain2.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start();
    osc2.stop(ctx.currentTime + 0.85);
  } catch {
    // Graceful fallback if audio is restricted
  }
};

export default function PlatformSwitcher({ currentPlatform = 'parking' }) {
  const [isWarping, setIsWarping] = useState(false);
  const [progress, setProgress] = useState(0);
  const [targetInfo, setTargetInfo] = useState(null);
  const [flashScreen, setFlashScreen] = useState(false);
  const animIntervalRef = useRef(null);

  const isParking = currentPlatform === 'parking';

  // Handle Switch Trigger
  const handleSwitch = (targetType, destinationUrl) => {
    if (isWarping) return;

    setTargetInfo({
      type: targetType,
      url: destinationUrl,
      title: 'INITIALIZING KINETIC RESCUE EMERGENCY RSA PROTOCOL',
      sub: 'Transferring telemetry to Pune Emergency Mechanic Dispatch Grid...',
      targetPort: '5174',
    });

    setIsWarping(true);
    setProgress(0);
    playWarpSound();

    const startTime = Date.now();
    const duration = 850; // Total cinematic warp sequence time

    animIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 90) {
        setFlashScreen(true);
      }

      if (pct >= 100) {
        clearInterval(animIntervalRef.current);
        window.location.href = destinationUrl;
      }
    }, 25);
  };

  const BREAKDOWN_BASE_URL = (import.meta.env.VITE_BREAKDOWN_URL || `${import.meta.env.BASE_URL}../Vehicle-Breakdown-Assistance-Platform/`).replace(/\/$/, '');

  return (
    <>
      {/* 1. Cybernetic Header Switcher Pill */}
      <div className="relative group shrink-0 flex items-center p-0.5 sm:p-1 bg-slate-100/90 dark:bg-dark-bg/90 backdrop-blur-md rounded-full border border-slate-200/90 dark:border-dark-border shadow-xs hover:border-amber-500/40 transition-colors">
        {/* Active: Smart Parking */}
        <div
          className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 text-white shadow-sm shadow-orange-500/30 whitespace-nowrap select-none shrink-0"
          title="Active Platform: Smart Parking AI"
        >
          <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full overflow-hidden flex items-center justify-center shrink-0 shadow-xs">
            <img src={import.meta.env.BASE_URL + 'parkora-logo.png'} alt="Parkora" className="w-full h-full object-cover" />
          </div>
          <span className="hidden sm:inline">Parkora AI</span>
          <span className="sm:hidden">Parkora</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
        </div>

        {/* Inactive Trigger Button: RESCORA Rescue */}
        <button
          type="button"
          onClick={() => handleSwitch('breakdown', BREAKDOWN_BASE_URL)}
          className="group/btn flex items-center gap-1 sm:gap-2 px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-cyan-400 dark:hover:text-cyan-300 hover:bg-white dark:hover:bg-slate-800/90 transition-all duration-200 whitespace-nowrap cursor-pointer active:scale-95 shrink-0"
          title="Click to warp to RESCORA Roadside Breakdown Assistance Platform"
        >
          <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full overflow-hidden flex items-center justify-center shrink-0 shadow-xs">
            <img src={import.meta.env.BASE_URL + 'rescora-logo.png'} alt="Rescora" className="w-full h-full object-cover" />
          </div>
          <span className="hidden sm:inline">RESCORA</span>
          <span className="sm:hidden">Rescue</span>
          <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover/btn:text-cyan-400 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </button>

        {/* Hover Micro-Badge Preview */}
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 hidden group-hover:flex flex-col items-center pointer-events-none z-50">
          <div className="w-2 h-2 rotate-45 bg-slate-900 dark:bg-slate-800 -mb-1" />
          <div className="bg-slate-900/95 dark:bg-slate-800/95 backdrop-blur-md text-white text-[11px] font-medium py-1.5 px-3 rounded-lg shadow-xl border border-slate-700/80 whitespace-nowrap flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
            <span>Switch to Rapid RSA Grid (RESCORA) • Instant Handoff</span>
          </div>
        </div>
      </div>

      {/* 2. Fullscreen Holographic Warp Transition Overlay (Rendered via React Portal) */}
      {isWarping && targetInfo && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 w-screen h-screen z-[9999999] flex flex-col items-center justify-center overflow-hidden bg-slate-950/95 backdrop-blur-2xl text-white select-none">
          {/* Cyber Grid Background */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, rgba(249, 115, 22, 0.25) 0%, transparent 70%), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
              backgroundSize: '100% 100%, 40px 40px, 40px 40px'
            }}
          />

          {/* Sweeping Laser Scanline */}
          <div className="pointer-events-none absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-400/80 to-transparent shadow-[0_0_20px_rgba(251,191,36,0.9)] animate-scanline" />

          {/* Main Holographic Center Module */}
          <div className="relative z-10 flex flex-col items-center max-w-xl mx-auto px-6 text-center">

            {/* Top Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-wider mb-8">
              <Radio className="w-3.5 h-3.5 animate-pulse text-amber-400" />
              <span>SIH 2026 UNIFIED SMART MOBILITY GRID</span>
              <span className="w-1 h-1 rounded-full bg-amber-400" />
              <span>CLUSTER HANDOFF</span>
            </div>

            {/* Rotating Aperture Rings */}
            <div className="relative w-36 h-36 mb-8 flex items-center justify-center">
              {/* Outer dashed ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-500/40 animate-cyber-spin" />

              {/* Middle reverse ring */}
              <div className="absolute inset-2 rounded-full border border-dotted border-orange-400/60 animate-cyber-spin-reverse" />

              {/* Inner glowing pulse core */}
              <div className="absolute inset-5 rounded-full bg-gradient-to-tr from-amber-500/30 via-orange-500/20 to-red-500/30 blur-sm animate-pulse-glow" />

              {/* Center Target Icon */}
              <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white shadow-xl shadow-orange-500/40 transform transition-transform scale-105">
                <Wrench className="w-8 h-8 animate-pulse stroke-[2.5]" />
              </div>
            </div>

            {/* Title & Stage Description */}
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mb-2">
              {targetInfo.title}
            </h2>
            <p className="text-sm text-slate-400 max-w-md mb-8 font-mono leading-relaxed">
              {progress < 30 && '[STAGE 1/3] Packaging vehicle geospatial telemetry...'}
              {progress >= 30 && progress < 70 && '[STAGE 2/3] Establishing handshake with Pune RSA Dispatch Nodes...'}
              {progress >= 70 && progress < 95 && '[STAGE 3/3] Dynamic port handover to :5174 cluster...'}
              {progress >= 95 && '⚡ TELEPORTING TO KINETIC RESCUE COMMAND...'}
            </p>

            {/* Futuristic Progress Gauge */}
            <div className="w-full max-w-md bg-slate-900/90 rounded-full p-1 border border-slate-800 shadow-inner relative overflow-hidden mb-6">
              <div
                className="h-2.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-400 transition-all duration-75 ease-out shadow-[0_0_12px_rgba(249,115,22,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Live Metrics Telemetry Ticker */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-md text-slate-400 font-mono text-[11px] pt-4 border-t border-slate-800/80">
              <div className="flex flex-col items-center">
                <span className="text-slate-500">COORDINATES</span>
                <span className="text-slate-300 font-bold">18.5204° N, 73.8567° E</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-slate-500">HANDOFF LATENCY</span>
                <span className="text-emerald-400 font-bold">0.8 ms</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-slate-500">TARGET PORT</span>
                <span className="text-amber-400 font-bold">:{targetInfo.targetPort}</span>
              </div>
            </div>

          </div>

          {/* Flash Effect on Completion */}
          <div
            className={`pointer-events-none absolute inset-0 bg-white transition-opacity duration-150 ${flashScreen ? 'opacity-80' : 'opacity-0'
              }`}
          />
        </div>,
        document.body
      )}
    </>
  );
}
