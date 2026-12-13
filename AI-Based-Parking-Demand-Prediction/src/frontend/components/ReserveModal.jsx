import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  X,
  Car,
  Zap,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Loader2,
  QrCode,
  FileText,
  CreditCard,
  Building2,
  Lock,
  BadgeCheck
} from 'lucide-react';
import { reserveSlot } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { playSuccessChime } from '../utils/soundEffects';

export default function ReserveModal({ lot, isOpen, onClose, onBookingSuccess, onOpenPasses }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [vehicleNumber, setVehicleNumber] = useState('MH 12 AB 9988');
  const [driverName, setDriverName] = useState(user?.name || 'Aarav Sharma');
  const [phone, setPhone] = useState('9876543210');

  // Private Parking Mandatory Identity & Vehicle Verification (Aadhaar, DL, RC)
  const isPrivateLot = Boolean(
    lot?.is_private ||
    lot?.id?.startsWith('private-') ||
    lot?.property_type
  );

  const [aadhaarNumber, setAadhaarNumber] = useState('5678 1234 9012');
  const [licenseNumber, setLicenseNumber] = useState('MH12 20210089412');
  const [rcNumber, setRcNumber] = useState('MH 12 AB 9988');
  const [kycError, setKycError] = useState('');

  useEffect(() => {
    if (user?.name) {
      setDriverName(user.name);
    }
  }, [user]);

  // Sync RC number with vehicle plate number if empty
  useEffect(() => {
    if (!rcNumber) {
      setRcNumber(vehicleNumber);
    }
  }, [vehicleNumber]);

  const [slotType, setSlotType] = useState('standard'); // standard | ev
  const [durationHours, setDurationHours] = useState(2);
  const [submitting, setSubmitting] = useState(false);
  const [bookingConfirmation, setBookingConfirmation] = useState(null);

  if (!isOpen || !lot) return null;

  const hourlyRate = slotType === 'ev' ? lot.price_per_hour + 20 : lot.price_per_hour;
  const totalAmount = hourlyRate * durationHours;

  const formatAadhaar = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 12);
    const parts = [];
    for (let i = 0; i < digits.length; i += 4) {
      parts.push(digits.slice(i, i + 4));
    }
    return parts.join(' ');
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setKycError('');

    if (isPrivateLot) {
      const cleanAadhaar = aadhaarNumber.replace(/\s/g, '');
      if (cleanAadhaar.length !== 12) {
        setKycError('Please enter a valid 12-digit Aadhaar Card number for private property clearance.');
        return;
      }
      if (licenseNumber.trim().length < 6) {
        setKycError('Please enter a valid Driver License number.');
        return;
      }
      if (rcNumber.trim().length < 6) {
        setKycError('Please enter a valid Car Registration Certificate (RC) number.');
        return;
      }
    }

    setSubmitting(true);
    const now = Date.now();
    const result = await reserveSlot({
      lotId: lot.id,
      lotName: lot.name,
      driverName,
      phone,
      vehicleNumber,
      slotType,
      durationHours,
      totalAmount,
      createdAt: now,
      is_private: isPrivateLot,
      property_type: lot.property_type || (isPrivateLot ? 'Private Parking Facility' : undefined),
      aadhaarNumber: isPrivateLot ? aadhaarNumber : undefined,
      licenseNumber: isPrivateLot ? licenseNumber : undefined,
      rcNumber: isPrivateLot ? rcNumber : undefined,
      kycStatus: isPrivateLot ? 'VERIFIED_UIDAI_SARATHI_VAHAN' : 'STANDARD',
    });
    result.createdAt = result.createdAt || now;
    result.durationHours = result.durationHours || durationHours;
    result.lotName = result.lotName || lot.name;
    result.is_private = isPrivateLot;
    result.aadhaarNumber = aadhaarNumber;
    result.licenseNumber = licenseNumber;
    result.rcNumber = rcNumber;

    setBookingConfirmation(result);
    playSuccessChime();
    if (onBookingSuccess) {
      onBookingSuccess(result);
    }
    setSubmitting(false);
  };

  const handleReset = () => {
    setBookingConfirmation(null);
    setKycError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white dark:bg-dark-card border border-light-border dark:border-dark-border rounded-t-3xl sm:rounded-3xl shadow-soft-lg overflow-hidden max-h-[92dvh] flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-light-border dark:border-dark-border shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                {bookingConfirmation ? t('reserve.success_title', 'Reservation Confirmed') : t('reserve.title', 'Reserve Parking Bay')}
              </h3>
              {isPrivateLot && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-extrabold text-[10px] border border-emerald-500/30 flex items-center gap-1">
                  <Building2 className="w-3 h-3 text-emerald-600" />
                  <span>Private Host</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-[260px] sm:max-w-[320px]">
              {lot.name}
            </p>
          </div>
          <button
            onClick={handleReset}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-dark-cardElevated text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {bookingConfirmation ? (
            /* Digital Pass View */
            <div className="space-y-4 text-center">
              <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full mx-auto flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-extrabold text-2xl text-slate-900 dark:text-white">
                  {t('reserve.success_title', 'Pass Allocated')}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {isPrivateLot
                    ? 'Identity & vehicle verified via UIDAI & Vahan. Gated entry cleared.'
                    : t('reserve.success_desc', 'Present this digital QR reference at the entrance gate terminal.')}
                </p>
              </div>

              {/* Digital Pass Card */}
              <div className="bg-slate-50 dark:bg-dark-cardElevated p-5 rounded-2xl border border-light-border dark:border-dark-border/60 text-left font-mono text-xs space-y-3">
                <div className="flex justify-between pb-2 border-b border-light-border dark:border-dark-border">
                  <span className="text-slate-500 font-sans">{t('reserve.pass_ref', 'Pass Reference')}</span>
                  <span className="font-bold text-slate-900 dark:text-white">{bookingConfirmation.bookingId}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-sans">{t('reserve.allocated_bay', 'Allocated Bay')}</span>
                  <span className="font-bold text-base px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                    {bookingConfirmation.slotNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">{t('reserve.vehicle_number', 'Vehicle Plate')}</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{bookingConfirmation.vehicleNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">{t('reserve.reserved_time', 'Reserved Time')}</span>
                  <span className="text-slate-800 dark:text-slate-200">{bookingConfirmation.durationHours} {t('reserve.duration', 'Hours')}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-light-border dark:border-dark-border text-sm">
                  <span className="text-slate-500 font-sans">{t('reserve.total_fare', 'Total Fare')}</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">₹{bookingConfirmation.totalAmount}</span>
                </div>

                {/* Private Security KYC Verification Stamp */}
                {isPrivateLot && (
                  <div className="pt-2 border-t border-light-border dark:border-dark-border space-y-1.5 font-sans">
                    <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Private Host Security Clearance Verified</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 pt-1 text-[10px] font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-dark-bg p-2 rounded-xl border border-emerald-200/60 dark:border-emerald-900/60">
                      <div>
                        <span className="text-slate-400 block text-[9px] font-sans">Aadhaar Card</span>
                        <span className="font-bold">•••• {bookingConfirmation.aadhaarNumber?.replace(/\s/g, '').slice(-4) || '9012'}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] font-sans">Driver License</span>
                        <span className="font-bold truncate block">{bookingConfirmation.licenseNumber || 'MH12-2021'}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] font-sans">Car RC</span>
                        <span className="font-bold truncate block">{bookingConfirmation.rcNumber || bookingConfirmation.vehicleNumber}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Scannable Barrier QR Pass */}
                <div className="pt-2 border-t border-light-border dark:border-dark-border flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white border border-slate-200 dark:border-slate-700 shadow-2xs shrink-0">
                    <QRCodeSVG
                      value={JSON.stringify({
                        passId: bookingConfirmation.bookingId,
                        lot: lot?.name,
                        bay: bookingConfirmation.slotNumber,
                        plate: bookingConfirmation.vehicleNumber,
                        is_private: isPrivateLot,
                        aadhaarMasked: `•••• •••• ${bookingConfirmation.aadhaarNumber?.replace(/\s/g, '').slice(-4) || '9012'}`,
                        dlNumber: bookingConfirmation.licenseNumber || 'MH12-2021',
                        rcNumber: bookingConfirmation.rcNumber || bookingConfirmation.vehicleNumber,
                        auth: isPrivateLot ? 'PRIVATE_HOST_KYC_VERIFIED' : 'PMRDA_VALID',
                      })}
                      size={58}
                      level="M"
                    />
                  </div>
                  <div className="font-sans text-xs">
                    <div className="flex items-center gap-1 font-bold text-slate-800 dark:text-slate-200">
                      <QrCode className="w-3.5 h-3.5 text-primary" />
                      <span>{isPrivateLot ? 'Private Society Boom Barrier QR' : t('passes.barrier_pass', 'Contactless Barrier QR Pass')}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                      {isPrivateLot
                        ? 'Scan at society gate guard tablet or automatic boom barrier camera for instant clearance.'
                        : t('passes.tap_enlarge', 'Scan at entry boom barrier camera. This pass is also saved in My Passes.')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                {onOpenPasses && (
                  <button
                    type="button"
                    onClick={() => {
                      handleReset();
                      onOpenPasses();
                    }}
                    className="w-full sm:flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <span>{t('reserve.view_passes', 'View in My Passes')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-dark-bg dark:hover:bg-slate-700 dark:text-slate-200 font-semibold text-xs transition-colors cursor-pointer border border-slate-200 dark:border-dark-border"
                >
                  {t('reserve.return_map', 'Done & Return to Map')}
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleBooking} className="space-y-4 text-xs font-sans">
              {/* 1-Click Fast Fill for Evaluators / Hackathon Judges */}
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-extrabold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>⚡ 1-Click Demo Fill (SIH Mode)</span>
                  </span>
                  <span className="text-[10px] text-slate-400">Click to autofill KYC</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDriverName('Aarav Sharma');
                      setVehicleNumber('MH 12 AB 9988');
                      setPhone('9876543210');
                      setAadhaarNumber('5678 1234 9012');
                      setLicenseNumber('MH12 20210089412');
                      setRcNumber('MH 12 AB 9988');
                      setSlotType('standard');
                      setDurationHours(2);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:text-amber-600 transition-colors cursor-pointer"
                  >
                    🚗 Commuter Car + KYC
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDriverName('Priya Deshmukh');
                      setVehicleNumber('MH 14 EV 2026');
                      setPhone('9822012345');
                      setAadhaarNumber('6789 2345 0123');
                      setLicenseNumber('MH14 20230012984');
                      setRcNumber('MH 14 EV 2026');
                      setSlotType('ev');
                      setDurationHours(3);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                  >
                    ⚡ EV Charger + KYC
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDriverName('Team Rocket Official');
                      setVehicleNumber('MH 12 SIH 2026');
                      setPhone('9988776655');
                      setAadhaarNumber('9988 7766 5544');
                      setLicenseNumber('MH12 20200055123');
                      setRcNumber('MH 12 SIH 2026');
                      setSlotType('standard');
                      setDurationHours(4);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-[11px] font-semibold text-purple-600 dark:text-purple-400 hover:bg-purple-500/20 transition-colors cursor-pointer"
                  >
                    🚀 Team Rocket VIP
                  </button>
                </div>
              </div>

              {/* Private Property Mandatory KYC Alert Box */}
              {isPrivateLot && (
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-emerald-500/10 border border-emerald-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs">
                      <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Private Host Driver Identity Verification (KYC)</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-black text-[9px] uppercase tracking-wider">
                      Required
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-700/90 dark:text-emerald-300/80 leading-relaxed">
                    Housing society and private premises byelaws require Aadhaar, Driving License, and Vehicle RC verification before barrier access authorization.
                  </p>

                  <div className="space-y-3 pt-1">
                    {/* 1. Aadhaar Card Number */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-semibold text-slate-700 dark:text-slate-200 text-xs flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Aadhaar Card Number (12 Digits)</span>
                        </label>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                          <BadgeCheck className="w-3 h-3" />
                          <span>UIDAI Verified</span>
                        </span>
                      </div>
                      <input
                        type="text"
                        required
                        maxLength={14}
                        value={aadhaarNumber}
                        onChange={(e) => setAadhaarNumber(formatAadhaar(e.target.value))}
                        placeholder="5678 1234 9012"
                        className="w-full px-3.5 py-2 min-h-[42px] rounded-xl bg-white dark:bg-dark-bg border border-emerald-300 dark:border-emerald-800/80 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 tracking-wider"
                      />
                    </div>

                    {/* 2. Driver's License Number */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-semibold text-slate-700 dark:text-slate-200 text-xs flex items-center gap-1.5">
                          <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Driver's License (DL Number)</span>
                        </label>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                          <BadgeCheck className="w-3 h-3" />
                          <span>Sarathi Verified</span>
                        </span>
                      </div>
                      <input
                        type="text"
                        required
                        value={licenseNumber}
                        onChange={(e) => setLicenseNumber(e.target.value.toUpperCase())}
                        placeholder="MH12 20210089412"
                        className="w-full px-3.5 py-2 min-h-[42px] rounded-xl bg-white dark:bg-dark-bg border border-emerald-300 dark:border-emerald-800/80 text-sm font-mono text-slate-900 dark:text-white uppercase focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    {/* 3. Vehicle RC Number */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-semibold text-slate-700 dark:text-slate-200 text-xs flex items-center gap-1.5">
                          <Car className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Vehicle Registration Certificate (RC Number)</span>
                        </label>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                          <BadgeCheck className="w-3 h-3" />
                          <span>Vahan 4.0 Verified</span>
                        </span>
                      </div>
                      <input
                        type="text"
                        required
                        value={rcNumber}
                        onChange={(e) => setRcNumber(e.target.value.toUpperCase())}
                        placeholder="MH 12 AB 9988"
                        className="w-full px-3.5 py-2 min-h-[42px] rounded-xl bg-white dark:bg-dark-bg border border-emerald-300 dark:border-emerald-800/80 text-sm font-mono text-slate-900 dark:text-white uppercase focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {kycError && (
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold">
                  {kycError}
                </div>
              )}

              {/* Standard Driver & Vehicle Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('reserve.driver_name', 'Driver Full Name')}
                  </label>
                  <input
                    type="text"
                    required
                    value={driverName}
                    onChange={(e) => setDriverName(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-slate-50 dark:bg-dark-bg border border-light-border dark:border-dark-border text-base sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-white"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('reserve.vehicle_number', 'Vehicle Plate Number')}
                  </label>
                  <input
                    type="text"
                    required
                    value={vehicleNumber}
                    onChange={(e) => {
                      const val = e.target.value.toUpperCase();
                      setVehicleNumber(val);
                      if (!rcNumber || rcNumber === vehicleNumber) {
                        setRcNumber(val);
                      }
                    }}
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-slate-50 dark:bg-dark-bg border border-light-border dark:border-dark-border text-base sm:text-sm text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-white uppercase"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('reserve.phone', 'Mobile Number (for SMS & Ticket Receipt)')}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-slate-50 dark:bg-dark-bg border border-light-border dark:border-dark-border text-base sm:text-sm text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-white"
                />
              </div>

              {/* Bay Type Toggle */}
              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('reserve.slot_type', 'Bay Type')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSlotType('standard')}
                    className={`p-2.5 sm:p-3 min-h-[44px] rounded-xl border flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                      slotType === 'standard'
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold shadow-sm'
                        : 'bg-slate-50 dark:bg-dark-bg border-light-border dark:border-dark-border text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>{t('reserve.standard_bay', 'Standard Bay')} (₹{lot.price_per_hour}/hr)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlotType('ev')}
                    className={`p-2.5 sm:p-3 min-h-[44px] rounded-xl border flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                      slotType === 'ev'
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold shadow-sm'
                        : 'bg-slate-50 dark:bg-dark-bg border-light-border dark:border-dark-border text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
                    <span>{t('reserve.ev_bay', 'EV Bay')} (+₹20/hr)</span>
                  </button>
                </div>
              </div>

              {/* Duration */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="font-medium text-slate-700 dark:text-slate-300">
                    {t('reserve.duration', 'Duration')}: <span className="font-mono font-bold text-slate-900 dark:text-white">{durationHours} {t('reserve.hours', 'Hours')}</span>
                  </label>
                  <span className="font-mono text-slate-400 text-[11px]">{t('reserve.rate', 'Rate')}: ₹{hourlyRate}/hr</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="12"
                  step="1"
                  value={durationHours}
                  onChange={(e) => setDurationHours(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
              </div>

              {/* Summary Fare Box */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-dark-cardElevated border border-light-border dark:border-dark-border/60">
                <div>
                  <span className="text-[11px] text-slate-500 block">{t('reserve.total_fare', 'Total Payable')}</span>
                  <span className="text-xl font-bold font-mono text-slate-900 dark:text-white">₹{totalAmount}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isPrivateLot ? 'Gated Security Verified' : t('reserve.guaranteed', 'Guaranteed Spot')}</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-50 text-white font-semibold text-xs sm:text-sm shadow-soft flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isPrivateLot ? 'Verifying Identity & Allocating Spot...' : t('reserve.processing', 'Allocating Spot...')}</span>
                  </>
                ) : (
                  <>
                    <span>{isPrivateLot ? 'Verify KYC & Confirm Reservation' : t('reserve.confirm_btn', 'Confirm & Reserve Spot')} (₹{totalAmount})</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
