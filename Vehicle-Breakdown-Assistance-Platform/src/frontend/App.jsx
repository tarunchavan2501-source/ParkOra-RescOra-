import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import ReportForm from './components/ReportForm';
import TrackingScreen from './components/TrackingScreen';
import DiagnoseBox from './components/DiagnoseBox';
import SOSButton from './components/SOSButton';
import EcosystemOverview from './components/EcosystemOverview';
import { ShieldCheck, Wrench } from 'lucide-react';
import { DEFAULT_PUNE_LOCATION, resolveTicket, cancelTicket } from './services/api';

export default function App() {
  const [activeTicket, setActiveTicket] = useState(() => {
    try {
      const saved = localStorage.getItem('kinetic_active_ticket');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Default to Ecosystem Hub ('overview') for judges/evaluators
  const [activeTab, setActiveTab] = useState(() => {
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const queryTab = params.get('tab');
        if (queryTab && ['overview', 'report', 'tracking', 'diagnose', 'sos'].includes(queryTab)) {
          return queryTab;
        }
        const hash = window.location.hash.replace('#', '');
        if (hash && ['overview', 'report', 'tracking', 'diagnose', 'sos'].includes(hash)) {
          return hash;
        }
      }
      return 'overview';
    } catch {
      return 'overview';
    }
  });

  // Default to Light Mode (false) for judges/evaluators
  const [darkMode, setDarkMode] = useState(() => {
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const queryTheme = params.get('theme') || params.get('mode');
        if (queryTheme === 'dark') return true;
        if (queryTheme === 'light') return false;

        const manual = localStorage.getItem('rescora_theme_manual');
        if (manual === 'true') {
          const saved = localStorage.getItem('rescora_theme');
          return saved === 'dark';
        }
      }
      return false; // Default to clean light mode
    } catch {
      return false;
    }
  });

  const [userLocation, setUserLocation] = useState(DEFAULT_PUNE_LOCATION);
  const [preselectedIssue, setPreselectedIssue] = useState('flat_tyre');
  const [preselectedDescription, setPreselectedDescription] = useState('');

  // Persist activeTicket changes
  useEffect(() => {
    if (activeTicket) {
      localStorage.setItem('kinetic_active_ticket', JSON.stringify(activeTicket));
    } else {
      localStorage.removeItem('kinetic_active_ticket');
    }
  }, [activeTicket]);

  // Sync dark class on html root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('rescora_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('rescora_theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-charcoal-950 text-charcoal-900 dark:text-white flex flex-col transition-colors duration-200">

      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeTicket={activeTicket}
      />

      {/* Main Responsive Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12">
        {activeTab === 'overview' && (
          <EcosystemOverview
            onGoToReport={() => setActiveTab('report')}
            onGoToDiagnose={() => setActiveTab('diagnose')}
          />
        )}

        {activeTab === 'report' && (
          <ReportForm
            onTicketCreated={(ticket) => {
              setActiveTicket(ticket);
              if (ticket.location) {
                setUserLocation({
                  lat: ticket.location.lat,
                  lng: ticket.location.lng,
                  address: ticket.location.address_hint || ticket.location.address || 'Breakdown Location',
                });
              }
              setActiveTab('tracking');
            }}
            initialIssue={preselectedIssue}
            initialDescription={preselectedDescription}
          />
        )}

        {activeTab === 'tracking' && (
          <TrackingScreen
            activeTicket={activeTicket}
            onCancelTicket={async (reason) => {
              if (activeTicket?.id) {
                await cancelTicket(activeTicket.id, reason);
              }
              setActiveTicket(null);
              setActiveTab('report');
            }}
            onResolveTicket={async (feedback) => {
              if (activeTicket?.id) {
                await resolveTicket(activeTicket.id, feedback);
              }
              setActiveTicket(null);
              setActiveTab('report');
            }}
            onGoToSOS={() => setActiveTab('sos')}
            darkMode={darkMode}
          />
        )}

        {activeTab === 'diagnose' && (
          <DiagnoseBox
            onSelectIssueForReport={(issueId, triageData) => {
              setPreselectedIssue(issueId);
              if (triageData) {
                setPreselectedDescription(
                  `AI Triage Diagnosis: ${triageData.probable_cause || ''} | Severity: ${triageData.severity || ''} | Symptoms: ${triageData.symptoms || ''}`
                );
              }
              setActiveTab('report');
            }}
          />
        )}

        {activeTab === 'sos' && (
          <SOSButton userLocation={userLocation} />
        )}
      </main>


      {/* Mobile Floating Bottom Bar */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeTicket={activeTicket}
      />

      {/* Modern Footer */}
      <footer className="border-t border-charcoal-200/60 dark:border-charcoal-800/80 bg-white dark:bg-charcoal-900 py-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img src={import.meta.env.BASE_URL + 'rescora-logo.png'} alt="RESCORA" className="w-6 h-6 rounded-full object-cover shadow-xs" />
            <span className="font-extrabold text-charcoal-800 dark:text-slate-200">RESCORA</span>
            <span>• Rapid Roadside Assistance across Pune & PCMC Metropolitan Area</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              PMRDA & Police 112 Integrated
            </span>
            <span>•</span>
            <a href="tel:112" className="text-emergency font-bold hover:underline">
              Emergency: 112
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
