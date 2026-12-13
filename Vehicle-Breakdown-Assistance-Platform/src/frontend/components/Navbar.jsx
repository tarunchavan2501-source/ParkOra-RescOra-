import React from 'react';
import { Wrench, Navigation, AlertTriangle, Stethoscope, Sun, Moon, PhoneCall, ArrowUpRight, Rocket, Sparkles } from 'lucide-react';
import PlatformSwitcher from './PlatformSwitcher';

export default function Navbar({ activeTab, setActiveTab, darkMode, setDarkMode, activeTicket }) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-charcoal-900/95 backdrop-blur-md border-b border-charcoal-100 dark:border-charcoal-800 transition-colors">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-3">

          {/* Logo & Brand */}
          <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none shrink-0 group" onClick={() => setActiveTab('overview')}>
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden shadow-md ring-1 ring-charcoal-700/50 dark:ring-white/20 bg-black flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
              <img
                src={import.meta.env.BASE_URL + 'rescora-logo.png'}
                alt="RESCORA Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-black text-base sm:text-xl tracking-tight text-charcoal-900 dark:text-white">
                  RESCORA
                </span>
                <span className="hidden xs:inline-flex px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-bold bg-safety-light dark:bg-safety/20 text-safety-dark dark:text-safety border border-safety/30">
                  SIH 2026
                </span>
              </div>
              <span className="text-[10px] font-medium text-slate-400 hidden sm:block -mt-0.5">
                Roadside Emergency Rescue
              </span>
            </div>
          </div>

          {/* Modern Cybernetic Platform Switcher with Quantum Teleport Animation */}
          <PlatformSwitcher currentPlatform="breakdown" />

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 bg-charcoal-50 dark:bg-charcoal-950 p-1 rounded-xl border border-charcoal-100 dark:border-charcoal-800 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'overview'
                ? 'bg-white dark:bg-charcoal-800 text-charcoal-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-charcoal-900 dark:hover:text-white'
                }`}
            >
              <Rocket className="w-3.5 h-3.5 text-amber-500" />
              <span>Ecosystem Hub</span>
            </button>

            <button
              onClick={() => setActiveTab('report')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'report'
                ? 'bg-white dark:bg-charcoal-800 text-charcoal-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-charcoal-900 dark:hover:text-white'
                }`}
            >
              <Wrench className="w-3.5 h-3.5 text-safety" />
              <span>Report Breakdown</span>
            </button>

            <button
              onClick={() => setActiveTab('tracking')}
              className={`relative px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'tracking'
                ? 'bg-white dark:bg-charcoal-800 text-charcoal-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-charcoal-900 dark:hover:text-white'
                }`}
            >
              <Navigation className="w-3.5 h-3.5 text-blue-500" />
              <span>Live Tracking</span>
              {activeTicket && (
                <span className="w-2 h-2 rounded-full bg-safety animate-ping absolute top-1 right-1" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('diagnose')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'diagnose'
                ? 'bg-white dark:bg-charcoal-800 text-charcoal-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-charcoal-900 dark:hover:text-white'
                }`}
            >
              <Stethoscope className="w-3.5 h-3.5 text-emerald-500" />
              <span>AI Diagnosis</span>
            </button>

            <button
              onClick={() => setActiveTab('sos')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${activeTab === 'sos'
                ? 'bg-emergency text-white shadow-sm shadow-emergency/25'
                : 'text-emergency hover:bg-rose-50 dark:hover:bg-rose-950/30'
                }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Emergency SOS</span>
            </button>
          </nav>

          {/* Right Actions: Pitch Docket, Judge Keynote, Helpline & Theme Toggle */}
          <div className="flex items-center gap-2">




            <a
              href="tel:112"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-charcoal-100 dark:bg-charcoal-800 hover:bg-charcoal-200 dark:hover:bg-charcoal-700 text-charcoal-800 dark:text-charcoal-100 text-xs font-bold transition-colors"
              title="Police Helpline 112"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emergency" />
              <span>Dial 112</span>
            </a>

            {/* Theme Toggle Button */}
            <button
              onClick={() => {
                const next = !darkMode;
                setDarkMode(next);
                try {
                  localStorage.setItem('rescora_theme_manual', 'true');
                  localStorage.setItem('rescora_theme', next ? 'dark' : 'light');
                } catch { }
              }}
              className="p-2 rounded-xl bg-charcoal-100 dark:bg-charcoal-800 hover:bg-charcoal-200 dark:hover:bg-charcoal-700 text-charcoal-600 dark:text-charcoal-300 transition-colors cursor-pointer"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-charcoal-700" />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
