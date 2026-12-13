import React, { useState } from 'react';
import { 
  ShieldAlert, 
  MapPin, 
  Loader2, 
  Radio, 
  Siren
} from 'lucide-react';
import { triggerSOS, DEFAULT_PUNE_LOCATION } from '../services/api';

const HOTLINES = [
  { label: 'Police Control Room', number: '112', desc: 'Pune & PCMC Emergency' },
  { label: 'NHAI Highway Patrol', number: '1033', desc: 'Expressway Breakdown' },
  { label: 'Medical Ambulance', number: '108', desc: 'Golden Hour Trauma Care' },
  { label: 'Women Helpline', number: '1091', desc: '24/7 Safety Escort' },
];

export default function SOSButton({ userLocation }) {
  const [userName, setUserName] = useState('Pooja Kulkarni');
  const [emergencyContact, setEmergencyContact] = useState('+91 98900 99887');
  const [phone, setPhone] = useState('+91 98230 11223');
  const [activeSOS, setActiveSOS] = useState(null);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(null);

  const loc = userLocation || DEFAULT_PUNE_LOCATION;

  // Countdown timer effect
  React.useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      executeSOS();
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const executeSOS = async () => {
    setLoading(true);
    try {
      const res = await triggerSOS({
        user_name: userName,
        phone: phone,
        emergency_contact: emergencyContact,
        lat: loc.lat,
        lng: loc.lng,
        address_hint: loc.address,
      });
      setActiveSOS(res);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  const handleStartSOS = () => {
    if (loading) return;
    setCountdown(3);
  };

  const handleCancelCountdown = () => {
    setCountdown(null);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* SOS Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-rose-950 via-emergency to-rose-900 text-white p-6 sm:p-8 shadow-2xl border border-rose-500/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-60 h-60 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/30 border border-white/20 text-xs font-black tracking-wide text-rose-200">
            <Radio className="w-3.5 h-3.5 text-white animate-pulse" />
            <span>CRITICAL SITUATION SAFETY PROTOCOL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Emergency SOS Alert Beacon
          </h2>
          <p className="text-xs sm:text-sm text-rose-100 max-w-md mx-auto leading-relaxed">
            Stranded at night or feeling unsafe? One tap broadcasts your live satellite GPS pin to Pune Police Control Room & your emergency contact.
          </p>
        </div>
      </div>

      {/* Trigger Button or Active Broadcast State */}
      {activeSOS ? (
        <div className="p-6 rounded-3xl bg-white dark:bg-charcoal-900 border-2 border-emerald-500/40 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center animate-bounce">
              <Siren className="w-6 h-6" />
            </div>
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                ACTIVE BROADCAST #{activeSOS.sos_id}
              </span>
              <h3 className="font-extrabold text-base text-charcoal-900 dark:text-white mt-1">
                Emergency Dispatch Transmitted!
              </h3>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-charcoal-50 dark:bg-charcoal-950 space-y-2 text-xs">
            <div className="flex justify-between border-b border-charcoal-100 dark:border-charcoal-800 pb-2">
              <span className="text-slate-500">Dispatched Authority:</span>
              <span className="font-bold text-charcoal-900 dark:text-white text-right max-w-[220px]">
                {activeSOS.dispatched_police_station}
              </span>
            </div>
            <div className="flex justify-between border-b border-charcoal-100 dark:border-charcoal-800 pb-2">
              <span className="text-slate-500">Emergency Contact:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {activeSOS.emergency_contact_alerted}
              </span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-slate-500">Broadcast Location:</span>
              <span className="font-mono font-bold text-slate-700 dark:text-slate-300">
                {loc.lat.toFixed(4)}, {loc.lng.toFixed(4)}
              </span>
            </div>
          </div>

          <button
            onClick={() => setActiveSOS(null)}
            className="w-full py-3 rounded-xl bg-charcoal-100 dark:bg-charcoal-800 hover:bg-charcoal-200 text-charcoal-800 dark:text-charcoal-200 font-bold text-xs cursor-pointer"
          >
            Acknowledge & Dismiss SOS Alert
          </button>
        </div>
      ) : (
        <div className="p-6 sm:p-8 bg-white dark:bg-charcoal-900 rounded-3xl border border-charcoal-200/80 dark:border-charcoal-800 shadow-sm space-y-6 text-center">
          
          {/* Big Tap Button or Countdown Display */}
          {countdown !== null ? (
            <div className="space-y-4 animate-in zoom-in-95">
              <div className="w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-full bg-emergency text-white flex flex-col items-center justify-center gap-1 shadow-2xl shadow-emergency/50 border-4 border-white dark:border-charcoal-800 animate-pulse">
                <span className="font-black text-6xl tracking-tight">{countdown}</span>
                <span className="text-[11px] uppercase tracking-widest font-bold text-rose-100">Broadcasting...</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 max-w-sm mx-auto">
                <button
                  type="button"
                  onClick={handleCancelCountdown}
                  className="w-full py-2.5 rounded-xl bg-charcoal-200 dark:bg-charcoal-800 hover:bg-charcoal-300 text-charcoal-800 dark:text-white font-bold text-xs cursor-pointer"
                >
                  Abort / Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCountdown(null);
                    executeSOS();
                  }}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer shadow-sm"
                >
                  Send Immediately
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleStartSOS}
              disabled={loading}
              className="w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-full bg-gradient-to-tr from-rose-700 via-emergency to-rose-500 hover:scale-105 active:scale-95 text-white flex flex-col items-center justify-center gap-2 shadow-2xl shadow-emergency/40 cursor-pointer transition-all border-4 border-white dark:border-charcoal-800 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="w-12 h-12 animate-spin" />
              ) : (
                <>
                  <ShieldAlert className="w-14 h-14 animate-pulse stroke-[2.5]" />
                  <span className="font-black text-2xl tracking-tight">TRIGGER SOS</span>
                  <span className="text-[10px] text-rose-100 uppercase tracking-widest font-bold">3s Safe Broadcast</span>
                </>
              )}
            </button>
          )}

          {/* Quick Details configuration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-lg mx-auto pt-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Your Name</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-xs text-charcoal-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Emergency Contact Number</label>
              <input
                type="tel"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-xs font-bold text-charcoal-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-emergency" />
            <span>Pinned to: {loc.address}</span>
          </div>

        </div>
      )}

      {/* Emergency Hotlines Directory */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-charcoal-200/80 dark:border-charcoal-800 p-5 sm:p-6 shadow-sm space-y-3">
        <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Direct Maharashtra Government Helpline Hotlines
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {HOTLINES.map((h) => (
            <a
              key={h.number}
              href={`tel:${h.number}`}
              className="p-3 rounded-2xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200/60 dark:border-charcoal-800 hover:border-emergency/50 transition-all text-left flex flex-col justify-between"
            >
              <div>
                <span className="font-black text-base text-emergency block font-mono">
                  {h.number}
                </span>
                <span className="font-bold text-xs text-charcoal-900 dark:text-white block mt-0.5 leading-tight">
                  {h.label}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 mt-2 block">
                {h.desc}
              </span>
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
