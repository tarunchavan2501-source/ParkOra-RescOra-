import React from 'react';
import { Wrench, Navigation, Stethoscope, AlertTriangle, Rocket } from 'lucide-react';

export default function BottomNav({ activeTab, setActiveTab, activeTicket }) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-charcoal-900/95 backdrop-blur-lg border-t border-charcoal-200/80 dark:border-charcoal-800 px-1.5 py-1.5 safe-area-bottom">
      <div className="flex items-center justify-around">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-2 rounded-xl transition-all cursor-pointer min-h-[44px] min-w-[52px] ${
            activeTab === 'overview' ? 'text-amber-500 font-bold' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Rocket className="w-5 h-5" />
          <span className="text-[10px]">Hub</span>
        </button>

        <button
          onClick={() => setActiveTab('report')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-2 rounded-xl transition-all cursor-pointer min-h-[44px] min-w-[52px] ${
            activeTab === 'report' ? 'text-safety font-bold' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Wrench className="w-5 h-5" />
          <span className="text-[10px]">Rescue</span>
        </button>

        <button
          onClick={() => setActiveTab('tracking')}
          className={`relative flex flex-col items-center justify-center gap-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer min-h-[44px] min-w-[56px] ${
            activeTab === 'tracking' ? 'text-blue-500 font-bold' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Navigation className="w-5 h-5" />
          <span className="text-[10px]">Track</span>
          {activeTicket && (
            <span className="w-2 h-2 rounded-full bg-safety animate-ping absolute top-1 right-3" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('diagnose')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer min-h-[44px] min-w-[56px] ${
            activeTab === 'diagnose' ? 'text-emerald-500 font-bold' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Stethoscope className="w-5 h-5" />
          <span className="text-[10px]">AI Triage</span>
        </button>

        <button
          onClick={() => setActiveTab('sos')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer min-h-[44px] min-w-[56px] ${
            activeTab === 'sos' ? 'text-emergency font-bold' : 'text-rose-400 hover:text-rose-600'
          }`}
        >
          <AlertTriangle className="w-5 h-5 animate-pulse" />
          <span className="text-[10px]">SOS</span>
        </button>
      </div>
    </div>
  );
}
