import React, { useState } from 'react';
import {
  X,
  Building2,
  MapPin,
  Car,
  Zap,
  Shield,
  Video,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  ArrowRight,
  IndianRupee,
  Phone,
  User,
  CreditCard,
  Layers,
  HelpCircle
} from 'lucide-react';
import { playSuccessChime } from '../utils/soundEffects';

const PUNE_ZONE_PRESETS = [
  { zone: 'FC Road / Shivajinagar', lat: 18.5273, lng: 73.8415, landmark: 'Near Ferguson College Road commercial spine' },
  { zone: 'JM Road / Deccan Gymkhana', lat: 18.5170, lng: 73.8411, landmark: 'Near Deccan Bus Terminus & Sambhaji Park' },
  { zone: 'Koregaon Park (North Main Rd)', lat: 18.5362, lng: 73.8936, landmark: 'Near Osho Ashram & Lane 6 commercial cafes' },
  { zone: 'Hinjewadi IT Park Phase 1', lat: 18.5912, lng: 73.7389, landmark: 'Near Infosys Circle & Rajiv Gandhi Infotech' },
  { zone: 'Baner / Balewadi High Street', lat: 18.5602, lng: 73.7788, landmark: 'Near Balewadi High Street commercial strip' },
  { zone: 'Kothrud / Chandani Chowk', lat: 18.5074, lng: 73.7845, landmark: 'Near Paud Road junction & Karve Statue' },
  { zone: 'Viman Nagar / Phoenix Mall', lat: 18.5679, lng: 73.9143, landmark: 'Near Symbiosis Campus & Nagar Road' },
  { zone: 'Aundh / ITI Road', lat: 18.5590, lng: 73.8077, landmark: 'Near Parihar Chowk & Westend Mall' },
  { zone: 'Wakad / Bhumkar Chowk', lat: 18.5987, lng: 73.7656, landmark: 'Near Pune-Bangalore Highway bypass' },
  { zone: 'Swargate / Station Hub', lat: 18.5018, lng: 73.8586, landmark: 'Near MSRTC Bus Terminal & Jedhe Chowk' }
];

export default function HostParkingModal({ isOpen, onClose, onAddLot, onSelectLotAndNavigate }) {
  const [step, setStep] = useState(1); // 1: Details & Amenities, 2: Pricing & Payout, 3: Success
  const [selectedZone, setSelectedZone] = useState(PUNE_ZONE_PRESETS[0].zone);
  const [lotName, setLotName] = useState('');
  const [propertyType, setPropertyType] = useState('society'); // society | commercial | driveway | plot
  const [address, setAddress] = useState('');
  const [lat, setLat] = useState(PUNE_ZONE_PRESETS[0].lat);
  const [lng, setLng] = useState(PUNE_ZONE_PRESETS[0].lng);
  const [totalSlots, setTotalSlots] = useState(10);
  const [pricePerHour, setPricePerHour] = useState(25);
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [upiId, setUpiId] = useState('');
  const [dynamicPricing, setDynamicPricing] = useState(true);
  const [amenities, setAmenities] = useState(['guard', 'cctv', 'ev']);
  const [createdLot, setCreatedLot] = useState(null);

  if (!isOpen) return null;

  const handleZoneChange = (zoneName) => {
    setSelectedZone(zoneName);
    const preset = PUNE_ZONE_PRESETS.find((z) => z.zone === zoneName);
    if (preset) {
      setLat(preset.lat);
      setLng(preset.lng);
      if (!address) {
        setAddress(preset.landmark);
      }
    }
  };

  const toggleAmenity = (key) => {
    setAmenities((prev) =>
      prev.includes(key) ? prev.filter((a) => a !== key) : [...prev, key]
    );
  };

  // Monthly revenue estimate calculation (8 operating hrs/day, 30 days, 70% daytime occupancy)
  const estimatedMonthly = Math.round(totalSlots * pricePerHour * 8 * 30 * 0.7);

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalName = lotName.trim() || `${selectedZone.split('/')[0].trim()} Private Bay`;
    const newLot = {
      id: `private-lot-${Date.now()}`,
      name: finalName,
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      total_slots: parseInt(totalSlots, 10),
      available_slots: parseInt(totalSlots, 10),
      price_per_hour: parseFloat(pricePerHour),
      is_private: true,
      owner_name: ownerName || 'Private Property Partner',
      owner_phone: phone,
      upi_id: upiId || 'owner@upi',
      property_type: propertyType,
      amenities,
      has_ev: amenities.includes('ev'),
      dynamic_pricing_opt_in: dynamicPricing,
      created_at: Date.now(),
      address: address || selectedZone
    };

    if (onAddLot) {
      onAddLot(newLot);
    }
    setCreatedLot(newLot);
    playSuccessChime();
    setStep(3);
  };

  const handleResetAndClose = () => {
    setStep(1);
    setCreatedLot(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-charcoal-900 rounded-3xl border border-charcoal-200 dark:border-charcoal-800 shadow-2xl overflow-hidden my-6 flex flex-col">

        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-charcoal-900/95 border-b border-charcoal-200 dark:border-charcoal-800 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-charcoal-900 dark:text-white flex items-center gap-2">
                List Private Parking Space
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  Earn Passive Revenue
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Onboard unused driveways, society basements, or commercial bays into Pune Smart City
              </p>
            </div>
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-xl text-slate-400 hover:text-charcoal-900 dark:hover:text-white hover:bg-charcoal-100 dark:hover:bg-charcoal-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6 overflow-y-auto max-h-[80vh]">

          {/* Progress Indicator */}
          {step < 3 && (
            <div className="flex items-center justify-between pb-2 border-b border-charcoal-100 dark:border-charcoal-800 text-xs">
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  step === 1 ? 'bg-emerald-500 text-white shadow-sm' : 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                }`}>
                  1
                </span>
                <span className={`font-semibold ${step === 1 ? 'text-charcoal-900 dark:text-white' : 'text-slate-400'}`}>
                  Facility & Location
                </span>
              </div>
              <div className="h-0.5 w-12 bg-charcoal-200 dark:bg-charcoal-800" />
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  step === 2 ? 'bg-emerald-500 text-white shadow-sm' : 'bg-charcoal-100 dark:bg-charcoal-800 text-slate-400'
                }`}>
                  2
                </span>
                <span className={`font-semibold ${step === 2 ? 'text-charcoal-900 dark:text-white' : 'text-slate-400'}`}>
                  Pricing & Payout
                </span>
              </div>
            </div>
          )}

          {/* STEP 1: Facility & Location */}
          {step === 1 && (
            <div className="space-y-5">
              
              {/* Facility Name & Property Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-charcoal-800 dark:text-slate-200 mb-1.5">
                    Facility / Parking Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. FC Road Heritage Society Bays"
                    value={lotName}
                    onChange={(e) => setLotName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal-50 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-xs text-charcoal-900 dark:text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 dark:text-slate-200 mb-1.5">
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal-50 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-xs text-charcoal-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="society">Residential Society Basement / Covered</option>
                    <option value="driveway">Private Bungalow Driveway / Open Bay</option>
                    <option value="commercial">Commercial Building / IT Park Bay</option>
                    <option value="plot">Gated Open Commercial Plot</option>
                    <option value="mall">Shopping Mall / Hotel Reserved Bay</option>
                  </select>
                </div>
              </div>

              {/* Pune Zone Selector */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 dark:text-slate-200 mb-1.5 flex items-center justify-between">
                  <span>Pune Micro-Market Zone *</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-normal">
                    Auto-calibrates GPS Coordinates
                  </span>
                </label>
                <select
                  value={selectedZone}
                  onChange={(e) => handleZoneChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal-50 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-xs text-charcoal-900 dark:text-white focus:outline-none focus:border-emerald-500"
                >
                  {PUNE_ZONE_PRESETS.map((p) => (
                    <option key={p.zone} value={p.zone}>
                      📍 {p.zone} — {p.landmark}
                    </option>
                  ))}
                </select>
              </div>

              {/* Street Address & Landmark */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 dark:text-slate-200 mb-1.5">
                  Detailed Address & Entrance Landmark
                </label>
                <input
                  type="text"
                  placeholder="Gate No. 2, Behind Ferguson College Main Road, Shivajinagar, Pune 411004"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-charcoal-50 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-xs text-charcoal-900 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Capacity Slider */}
              <div className="p-4 rounded-2xl bg-charcoal-50 dark:bg-charcoal-800/60 border border-charcoal-200 dark:border-charcoal-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-emerald-500" />
                    Total Number of Bays Available for Booking
                  </label>
                  <span className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
                    {totalSlots} Bays
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={totalSlots}
                  onChange={(e) => setTotalSlots(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>1 Bay (Private Driveway)</span>
                  <span>25 Bays</span>
                  <span>50 Bays (Commercial Lot)</span>
                </div>
              </div>

              {/* Amenities & Security Checklist */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 dark:text-slate-200 mb-2">
                  Security, Shelter & Infrastructure Amenities
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  {[
                    { id: 'guard', label: 'Security Guard', icon: Shield },
                    { id: 'cctv', label: '24/7 CCTV Camera', icon: Video },
                    { id: 'ev', label: 'EV Fast Charger', icon: Zap },
                    { id: 'barrier', label: 'Boom Barrier Gate', icon: Layers },
                    { id: 'covered', label: 'Covered / Basement', icon: Building2 },
                    { id: 'twowheeler', label: '2-Wheeler Allowed', icon: Car }
                  ].map((item) => {
                    const active = amenities.includes(item.id);
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleAmenity(item.id)}
                        className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-bold'
                            : 'bg-white dark:bg-charcoal-800 border-charcoal-200 dark:border-charcoal-700 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 ${active ? 'text-emerald-500' : 'text-slate-400'}`} />
                        <span className="text-[11px] truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Next Button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
                >
                  <span>Continue to Rates & Payout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 2: Pricing & Payout */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Tariff Rate Setting */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 dark:text-slate-200 mb-1.5">
                  Base Hourly Parking Tariff (₹ / hour)
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {[15, 20, 25, 30, 40].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setPricePerHour(rate)}
                      className={`py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                        pricePerHour === rate
                          ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                          : 'bg-charcoal-50 dark:bg-charcoal-800 text-charcoal-900 dark:text-slate-300 border-charcoal-200 dark:border-charcoal-700 hover:border-emerald-500/50'
                      }`}
                    >
                      ₹{rate}/hr
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Dynamic Pricing Surge Toggle */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-charcoal-900 dark:text-white">
                      AI Demand Surge Optimization (+28% Yield)
                    </span>
                    <input
                      type="checkbox"
                      checked={dynamicPricing}
                      onChange={(e) => setDynamicPricing(e.target.checked)}
                      className="w-4 h-4 accent-emerald-500 cursor-pointer"
                    />
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed text-[11px]">
                    Allows Parkora's 100-Tree Random Forest engine to automatically apply moderate peak adjustments (+₹5 to +₹15/hr) during Pune monsoon storms, MCA stadium matches, and festival rushes to maximize your revenue.
                  </p>
                </div>
              </div>

              {/* Monthly Revenue Projection Widget */}
              <div className="p-4 rounded-2xl bg-charcoal-50 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                    Estimated Monthly Earning
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                    ₹{estimatedMonthly.toLocaleString('en-IN')} <span className="text-xs font-normal text-slate-500">/ mo</span>
                  </span>
                </div>
                <span className="text-[11px] text-right text-slate-500 max-w-[140px] leading-tight">
                  Based on 70% daytime occupancy across {totalSlots} bays
                </span>
              </div>

              {/* Owner Contact & Instant Payout UPI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-charcoal-800 dark:text-slate-200 mb-1.5">
                    Owner / Property Manager Name *
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Deshmukh"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-charcoal-50 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-xs text-charcoal-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 dark:text-slate-200 mb-1.5">
                    Contact Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="tel"
                      required
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-charcoal-50 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-xs text-charcoal-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-charcoal-800 dark:text-slate-200 mb-1.5">
                  UPI ID for Instant Daily Automated Payouts *
                </label>
                <div className="relative">
                  <CreditCard className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. yourname@okhdfcbank or yourname@paytm"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-charcoal-50 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-xs text-charcoal-900 dark:text-white focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Parkora automatically settles booking earnings directly to this UPI ID every 24 hours.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex items-center justify-between border-t border-charcoal-100 dark:border-charcoal-800">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 rounded-xl text-slate-500 hover:text-charcoal-900 dark:hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-emerald-200" />
                  <span>List Parking Space Now</span>
                </button>
              </div>

            </form>
          )}

          {/* STEP 3: Success Confirmation */}
          {step === 3 && createdLot && (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-xl shadow-emerald-500/30 animate-bounce">
                <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
              </div>

              <div>
                <h4 className="text-xl font-black text-charcoal-900 dark:text-white">
                  Parking Space Successfully Listed!
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto mt-1.5 leading-relaxed">
                  <strong>{createdLot.name}</strong> ({createdLot.total_slots} bays) is now active and live on Parkora's Pune Municipal Network.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-charcoal-50 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-left text-xs max-w-md mx-auto space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-charcoal-200/60 dark:border-charcoal-700">
                  <span className="text-slate-500">Live Status:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    Accepting Commuter Bookings
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Rate:</span>
                  <span className="font-bold text-charcoal-900 dark:text-white font-mono">
                    ₹{createdLot.price_per_hour}/hr {createdLot.dynamic_pricing_opt_in ? '(AI Dynamic Surge Enabled)' : ''}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Payout UPI:</span>
                  <span className="font-mono text-cyan-600 dark:text-cyan-400 font-bold">
                    {createdLot.upi_id}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Zone:</span>
                  <span className="font-semibold text-charcoal-800 dark:text-slate-200">
                    {createdLot.address}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                {onSelectLotAndNavigate && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectLotAndNavigate(createdLot);
                      handleResetAndClose();
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>View on Live Map</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-charcoal-100 dark:bg-charcoal-800 hover:bg-charcoal-200 dark:hover:bg-charcoal-700 text-charcoal-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
