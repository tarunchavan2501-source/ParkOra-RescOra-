import React, { useState } from 'react';
import { 
  Wrench, 
  MapPin, 
  Car, 
  Bike, 
  Phone, 
  User, 
  Flame, 
  Zap, 
  Disc, 
  Truck, 
  Fuel, 
  Key, 
  AlertCircle, 
  Loader2, 
  LocateFixed, 
  CheckCircle2,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { reportBreakdown, DEFAULT_PUNE_LOCATION } from '../services/api';

const PUNE_PRESETS = [
  { name: 'FC Road, Shivaji Nagar', lat: 18.5204, lng: 73.8567 },
  { name: 'Hinjewadi Phase 1 IT Park', lat: 18.5912, lng: 73.7389 },
  { name: 'Kothrud Stand, Pune', lat: 18.5074, lng: 73.8077 },
  { name: 'Viman Nagar / Phoenix Mall', lat: 18.5679, lng: 73.9143 },
  { name: 'Wakad Bridge, Mumbai-Pune Hwy', lat: 18.5987, lng: 73.7656 },
  { name: 'Swargate Bus Junction', lat: 18.5018, lng: 73.8580 },
];

const ISSUES = [
  { id: 'flat_tyre', label: 'Flat Tyre / Puncture', icon: Disc, desc: 'Puncture plug, air refill, or spare wheel swap', badge: 'Est. 10m' },
  { id: 'dead_battery', label: 'Battery Jumpstart', icon: Zap, desc: '12V booster pack jumpstart or voltage test', badge: 'Est. 12m' },
  { id: 'engine_overheat', label: 'Engine Overheat / Smoke', icon: Flame, desc: 'Coolant leak, steaming hood, or belt snap', badge: 'Critical' },
  { id: 'towing_needed', label: 'Flatbed Towing Needed', icon: Truck, desc: 'Hydraulic ramp recovery to service center', badge: 'Est. 15m' },
  { id: 'fuel_empty', label: 'Emergency Fuel Outage', icon: Fuel, desc: '5L certified jerry can petrol/diesel delivery', badge: 'Est. 12m' },
  { id: 'mechanical_lockout', label: 'Key Lockout / Other', icon: Key, desc: 'Non-destructive door opening or mechanical aid', badge: 'Est. 14m' },
];

export default function ReportForm({ onTicketCreated, initialIssue = 'flat_tyre', initialDescription = '' }) {
  const [userName, setUserName] = useState('Rahul Deshmukh');
  const [phone, setPhone] = useState('+91 98220 12345');
  const [vehicleType, setVehicleType] = useState('4-wheeler');
  const [vehicleNumber, setVehicleNumber] = useState('MH 12 AB 9988');
  const [issueType, setIssueType] = useState(initialIssue);
  const [description, setDescription] = useState(initialDescription);

  // Sync props when user navigates from AI Diagnosis triage
  React.useEffect(() => {
    if (initialIssue) setIssueType(initialIssue);
    if (initialDescription) setDescription(initialDescription);
  }, [initialIssue, initialDescription]);
  
  const [location, setLocation] = useState(DEFAULT_PUNE_LOCATION);
  const [locating, setLocating] = useState(false);
  const [locationSuccess, setLocationSuccess] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported by browser. Selected preset location instead.');
      return;
    }
    setLocating(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          address: `GPS Pin (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`,
        });
        setLocating(false);
        setLocationSuccess(true);
        setTimeout(() => setLocationSuccess(false), 3000);
      },
      (err) => {
        console.warn('GPS error, using preset', err);
        setLocating(false);
        setError('Location access denied or unavailable. Using default Pune coordinates.');
      },
      { timeout: 8000, enableHighAccuracy: true }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!userName.trim() || !phone.trim() || !vehicleNumber.trim()) {
      setError('Please fill in driver name, phone number, and vehicle plate number.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        user_name: userName.trim(),
        phone: phone.trim(),
        vehicle_type: vehicleType,
        vehicle_number: vehicleNumber.trim().toUpperCase(),
        issue_type: issueType,
        description: description.trim(),
        lat: location.lat,
        lng: location.lng,
        address_hint: location.address,
      };

      const ticket = await reportBreakdown(payload);
      setLoading(false);
      if (onTicketCreated) {
        onTicketCreated(ticket);
      }
    } catch (err) {
      setLoading(false);
      setError('Failed to dispatch roadside assistance. Please try again.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-black text-white p-6 sm:p-8 border border-charcoal-700/60 shadow-xl">
        <div className="absolute -top-10 -right-10 w-60 h-60 bg-safety/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-safety/20 border border-safety/40 text-safety text-xs font-bold tracking-wide">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PMRDA Verified Rapid Roadside Network</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
            Stranded in Pune? <span className="text-safety">Help is 8-15 mins away.</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-normal leading-relaxed">
            Report your vehicle breakdown in 30 seconds. Our algorithm instantly matches the nearest available verified mechanic or hydraulic flatbed recovery unit.
          </p>
        </div>
      </div>

      {/* Main Request Form */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-charcoal-900 rounded-3xl border border-charcoal-200/80 dark:border-charcoal-800 p-6 sm:p-8 shadow-sm space-y-7">
        
        {/* 1-Click Fast Demo Fill for Evaluators */}
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-extrabold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              <span>⚡ 1-Click Emergency Incident Presets (SIH Demo Mode)</span>
            </span>
            <span className="text-[10px] text-slate-400">Autofills test incident</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setUserName('Rahul Deshmukh');
                setPhone('+91 98220 12345');
                setVehicleType('4-wheeler');
                setVehicleNumber('MH 12 AB 9988');
                setIssueType('flat_tyre');
                setDescription('Front right tyre completely deflated near Deccan bus stop. Spare tyre in boot needs replacement.');
                setLocation(PUNE_PRESETS[0]);
              }}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-xs font-semibold text-charcoal-800 dark:text-slate-200 hover:border-amber-400 hover:text-amber-500 transition-colors cursor-pointer"
            >
              📍 Flat Tyre @ FC Road
            </button>
            <button
              type="button"
              onClick={() => {
                setUserName('Ananya Joshi');
                setPhone('+91 98810 54321');
                setVehicleType('4-wheeler');
                setVehicleNumber('MH 14 EV 2026');
                setIssueType('dead_battery');
                setDescription('EV 12V auxiliary battery discharged at office parking. Vehicle refusing to power on.');
                setLocation(PUNE_PRESETS[1]);
              }}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors cursor-pointer"
            >
              ⚡ Dead Battery @ Hinjewadi IT Park
            </button>
            <button
              type="button"
              onClick={() => {
                setUserName('Vikram Malhotra');
                setPhone('+91 97654 32100');
                setVehicleType('4-wheeler');
                setVehicleNumber('MH 12 CD 4455');
                setIssueType('engine_overheat');
                setDescription('Steam billowing from radiator on expressway bypass. Vehicle stalled on shoulder.');
                setLocation(PUNE_PRESETS[4]);
              }}
              className="px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
            >
              🔥 Overheat @ Wakad Expressway
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Section 1: Issue Type Selector */}
        <div className="space-y-3">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
            1. Select Breakdown Emergency
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ISSUES.map(({ id, label, icon: Icon, desc, badge }) => {
              const isSelected = issueType === id;
              return (
                <button
                  type="button"
                  key={id}
                  onClick={() => setIssueType(id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-safety/10 border-safety shadow-sm ring-1 ring-safety'
                      : 'bg-charcoal-50 dark:bg-charcoal-950 border-charcoal-200 dark:border-charcoal-800 hover:border-safety/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1 mb-2">
                    <div className={`p-2 rounded-xl ${isSelected ? 'bg-safety text-white' : 'bg-charcoal-200 dark:bg-charcoal-800 text-charcoal-700 dark:text-charcoal-300'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      badge === 'Critical'
                        ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400'
                        : isSelected
                          ? 'bg-safety/20 text-safety-dark dark:text-safety'
                          : 'bg-charcoal-200 dark:bg-charcoal-800 text-slate-500'
                    }`}>
                      {badge}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-charcoal-900 dark:text-white leading-tight">
                      {label}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 2: Location & GPS Pin */}
        <div className="space-y-3 pt-2 border-t border-charcoal-100 dark:border-charcoal-800">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2. Breakdown Spot in Pune
            </label>
            <button
              type="button"
              onClick={handleGetCurrentLocation}
              disabled={locating}
              className="text-xs font-bold text-safety hover:text-safety-dark flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {locating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : locationSuccess ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <LocateFixed className="w-3.5 h-3.5" />
              )}
              <span>{locating ? 'Acquiring GPS...' : locationSuccess ? 'GPS Acquired!' : 'Use Live GPS'}</span>
            </button>
          </div>

          <div className="relative">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-safety" />
            <input
              type="text"
              value={location.address}
              onChange={(e) => setLocation({ ...location, address: e.target.value })}
              placeholder="Enter landmark or street name in Pune"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-xs font-semibold text-charcoal-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-safety"
            />
          </div>

          {/* Preset Quick Chips */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium text-slate-400">Quick Pune locations for testing:</span>
            <div className="flex flex-wrap gap-1.5">
              {PUNE_PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.name}
                  onClick={() => setLocation({ lat: preset.lat, lng: preset.lng, address: preset.name })}
                  className={`text-[11px] px-2.5 py-1 rounded-lg border transition-all cursor-pointer font-medium ${
                    location.address === preset.name
                      ? 'bg-safety text-white border-safety'
                      : 'bg-charcoal-50 dark:bg-charcoal-950 border-charcoal-200 dark:border-charcoal-800 text-slate-600 dark:text-slate-300 hover:border-safety'
                  }`}
                >
                  {preset.name.split(',')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section 3: Driver & Vehicle Telemetry */}
        <div className="space-y-3 pt-2 border-t border-charcoal-100 dark:border-charcoal-800">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
            3. Vehicle & Contact Details
          </label>

          {/* Vehicle Type Toggle */}
          <div className="flex rounded-xl bg-charcoal-50 dark:bg-charcoal-950 p-1 border border-charcoal-200 dark:border-charcoal-800 max-w-sm">
            {[
              { id: '2-wheeler', label: '2-Wheeler (Bike/Scooter)', icon: Bike },
              { id: '4-wheeler', label: '4-Wheeler (Car/SUV)', icon: Car },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setVehicleType(id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  vehicleType === id
                    ? 'bg-white dark:bg-charcoal-800 text-charcoal-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-charcoal-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">Driver Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-xs font-semibold text-charcoal-900 dark:text-white focus:ring-2 focus:ring-safety"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">Mobile Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 Mobile number"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-xs font-semibold text-charcoal-900 dark:text-white focus:ring-2 focus:ring-safety"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">Vehicle License Plate</label>
              <input
                type="text"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                placeholder="e.g. MH 12 AB 1234"
                className="w-full px-3 py-2 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-xs font-mono font-bold uppercase text-charcoal-900 dark:text-white focus:ring-2 focus:ring-safety"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Specific Breakdown Notes (Optional)</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Near HP petrol pump, front right tyre punctured, car parked on shoulder..."
              className="w-full px-3.5 py-2 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-xs text-charcoal-900 dark:text-white focus:ring-2 focus:ring-safety"
            />
          </div>
        </div>

        {/* Submit Action Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-safety-dark via-safety to-amber-500 hover:from-amber-600 hover:to-safety text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-safety/25 transition-all cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Matching Nearest Pune Mechanic in Real-time...</span>
            </>
          ) : (
            <>
              <Wrench className="w-4 h-4" />
              <span>Dispatch Rapid Assistance Now</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

      </form>

    </div>
  );
}
