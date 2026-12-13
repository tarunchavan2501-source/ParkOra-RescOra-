import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Ticket,
  X,
  MapPin,
  Clock,
  Car,
  QrCode,
  Navigation,
  Trash2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Maximize2,
  Camera,
  Check,
  Sparkles,
  Download,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function BookingPassesDrawer({
  isOpen,
  onClose,
  bookings = [],
  onCancelBooking,
  onExtendBooking,
  onAddDemoPass,
  onGoToFinder,
}) {
  const { t } = useLanguage();
  const [expandedQrPass, setExpandedQrPass] = useState(null);
  const [scanStatus, setScanStatus] = useState('idle'); // 'idle' | 'scanning' | 'success'
  const [now, setNow] = useState(Date.now());
  const [simulatedExpiringPassId, setSimulatedExpiringPassId] = useState(null);
  const [simStartTime, setSimStartTime] = useState(null);
  const [expiryDismissed, setExpiryDismissed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const getBookingRemainingSeconds = (booking) => {
    const bId = booking.bookingId || booking.id;
    if (simulatedExpiringPassId === bId && simStartTime) {
      const elapsedSinceSim = Math.floor((now - simStartTime) / 1000);
      return Math.max(0, 8 * 60 - elapsedSinceSim);
    }
    const created = booking.createdAt
      ? typeof booking.createdAt === 'number'
        ? booking.createdAt
        : new Date(booking.createdAt).getTime()
      : booking.timestamp
        ? new Date(booking.timestamp).getTime()
        : now;
    const durationMs = (booking.durationHours || 2) * 3600 * 1000;
    const remainingMs = created + durationMs - now;
    return Math.max(0, Math.floor(remainingMs / 1000));
  };

  const formatCountdown = (totalSecs) => {
    if (totalSecs <= 0) return '00:00';
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    if (m < 60) {
      return `${m}m ${s < 10 ? '0' : ''}${s}s`;
    }
    const h = Math.floor(m / 60);
    const remM = m % 60;
    return `${h}h ${remM}m`;
  };

  const handleTriggerSimulatedExpiry = (bId) => {
    setSimulatedExpiringPassId(bId);
    setSimStartTime(Date.now());
    setExpiryDismissed(false);
  };

  const handleExtend = (bookingId) => {
    if (simulatedExpiringPassId === bookingId) {
      setSimulatedExpiringPassId(null);
    }
    if (onExtendBooking) {
      onExtendBooking(bookingId, 1);
    }
  };

  const expiringBooking = bookings.find((b) => {
    const sec = getBookingRemainingSeconds(b);
    return sec > 0 && sec <= 15 * 60;
  });
  const expiringSec = expiringBooking ? getBookingRemainingSeconds(expiringBooking) : null;

  const handleSimulateScan = () => {
    setScanStatus('scanning');
    setTimeout(() => {
      setScanStatus('success');
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div
        className="w-full max-w-md bg-white dark:bg-dark-card h-full flex flex-col shadow-2xl border-l border-slate-200 dark:border-dark-border animate-slide-in-right overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-dark-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {t('passes.title', 'My Parking Passes')}
              </h3>
              <p className="text-[11px] text-slate-400">
                {bookings.length} {bookings.length === 1 ? t('passes.active_pass', 'active pass') : t('passes.active_passes', 'active passes')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-dark-bg text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Passes List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* Feature 19: Sticky Pass Expiry Warning Banner */}
          {expiringBooking && !expiryDismissed && (
            <div className="p-4 rounded-2xl bg-amber-500/15 dark:bg-amber-950/40 border-2 border-amber-500/50 text-slate-900 dark:text-white shadow-sm animate-in fade-in duration-200 space-y-2.5">
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500 text-white shrink-0 mt-0.5 shadow-xs">
                    <Clock className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        {t('alerts.pass_expiry_warning', '⏰ Reservation Expiry Reminder')}
                      </span>
                      <span className="inline-flex items-center px-1.5 py-0.2 rounded-full text-[9px] font-black bg-rose-500 text-white animate-pulse">
                        LIVE
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                      {t('alerts.pass_ends_in_generic', 'Your reservation ends in')}{' '}
                      <span className="font-mono text-rose-600 dark:text-rose-400 font-black text-sm">
                        {formatCountdown(expiringSec)}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {expiringBooking.lotName || 'Pune Smart Parking'} • Bay {expiringBooking.slotNumber || 'P-01'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setExpiryDismissed(true)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer text-xs"
                  title={t('alerts.dismiss', 'Dismiss')}
                >
                  ✕
                </button>
              </div>

              {/* Extend Stay Quick Action */}
              <div className="pt-2 border-t border-amber-500/25 flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                  Avoid overstay penalty
                </span>
                <button
                  type="button"
                  onClick={() => handleExtend(expiringBooking.bookingId || expiringBooking.id)}
                  className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>+1 {t('reserve.hours', 'Hour')}</span>
                  <span>({t('alerts.extend_stay', 'Extend')})</span>
                </button>
              </div>
            </div>
          )}

          {bookings.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-dark-bg flex items-center justify-center text-slate-400">
                <Ticket className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                {t('passes.no_bookings', 'No active bookings yet')}
              </h4>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                {t('passes.no_bookings_desc', 'When you reserve a parking bay, your contactless digital pass and QR code will appear right here.')}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-2 mt-2 w-full max-w-xs justify-center">
                <button
                  onClick={() => {
                    onClose();
                    onGoToFinder();
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-primary text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:bg-primary-hover cursor-pointer"
                >
                  <Car className="w-3.5 h-3.5" />
                  <span>{t('passes.find_parking', 'Find & Reserve Parking')}</span>
                </button>
                {onAddDemoPass && (
                  <button
                    onClick={onAddDemoPass}
                    className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 font-bold text-xs flex items-center justify-center gap-1 transition-colors border border-amber-500/30 cursor-pointer"
                  >
                    <span>⚡ {t('alerts.simulate_expiry_btn', 'Test Expiry (<10m)')}</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            bookings.map((booking) => {
              const secLeft = getBookingRemainingSeconds(booking);
              const isExpiring = secLeft > 0 && secLeft <= 15 * 60;

              return (
                <div
                  key={booking.bookingId || booking.id}
                  className="rounded-2xl border border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-dark-bg overflow-hidden shadow-xs space-y-3"
                >
                  {/* Card Top Banner */}
                  <div className="bg-slate-900 text-white p-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                        {t('passes.confirmed_pass', 'Confirmed Pass')}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-amber-300">
                      {booking.bookingId || booking.id}
                    </span>
                  </div>

                  {/* Main Pass Body */}
                  <div className="p-4 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">
                          {booking.lotName || 'Pune Smart Facility'}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                          <Car className="w-3 h-3 text-slate-400" />
                          <span>{booking.vehicleNumber || 'Vehicle Reserved'}</span>
                        </p>
                      </div>

                      {/* Allocated Bay Tag */}
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">
                          {t('passes.allocated', 'Allocated')}
                        </span>
                        <span className="inline-block px-2.5 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono font-black text-sm border border-emerald-500/20">
                          {booking.slotNumber || 'P-01'}
                        </span>
                      </div>
                    </div>

                    {/* Booking Details Grid */}
                    <div className="grid grid-cols-2 gap-2 py-2 px-3 rounded-xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block">{t('passes.duration', 'Duration')}</span>
                        <strong className="text-slate-800 dark:text-slate-200">
                          {booking.durationHours || 2} {t('reserve.hours', 'Hours')}
                        </strong>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block">{t('passes.total_paid', 'Total Paid')}</span>
                        <strong className="text-primary font-mono">
                          ₹{booking.totalAmount || 40}
                        </strong>
                      </div>
                    </div>

                    {/* Private Parking Verified KYC Badge */}
                    {booking.aadhaarNumber && (
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs space-y-1">
                        <div className="flex items-center justify-between text-emerald-800 dark:text-emerald-300 font-bold text-[11px]">
                          <span className="flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>Private Society Verified Driver (KYC)</span>
                          </span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-600 text-white font-black">
                            PASSED
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1 pt-1 text-[10px] font-mono text-slate-600 dark:text-slate-300">
                          <div>
                            <span className="text-slate-400 block text-[9px]">Aadhaar</span>
                            <span className="font-semibold">•••• {booking.aadhaarNumber.replace(/\s/g, '').slice(-4)}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[9px]">License (DL)</span>
                            <span className="font-semibold truncate block">{booking.licenseNumber || 'MH12-2021'}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[9px]">Vehicle RC</span>
                            <span className="font-semibold truncate block">{booking.rcNumber || booking.vehicleNumber}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Feature 19: Live Countdown Timer & Simulation Button */}
                    <div className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs border ${isExpiring
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
                        : 'bg-white dark:bg-dark-card border-slate-200/80 dark:border-dark-border text-slate-600 dark:text-slate-300'
                      }`}>
                      <div className="flex items-center gap-1.5">
                        <Clock className={`w-3.5 h-3.5 ${isExpiring ? 'text-rose-600 dark:text-rose-400 animate-pulse' : 'text-slate-400'}`} />
                        <span className="text-[11px] font-medium">
                          {isExpiring ? t('alerts.pass_ends_in_generic', 'Ends in') : 'Remaining'}:
                        </span>
                        <span className={`font-mono font-bold ${isExpiring ? 'text-rose-600 dark:text-rose-400 font-extrabold' : 'text-slate-800 dark:text-slate-200'}`}>
                          {formatCountdown(secLeft)}
                        </span>
                      </div>

                      {/* Quick simulation trigger for demo testing */}
                      {!isExpiring && (
                        <button
                          type="button"
                          onClick={() => handleTriggerSimulatedExpiry(booking.bookingId || booking.id)}
                          className="text-[10px] font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 bg-amber-500/10 hover:bg-amber-500/20 px-2 py-0.5 rounded-md transition-colors cursor-pointer border border-amber-500/20"
                          title="Simulate expiry alert (<10m)"
                        >
                          ⚡ {t('alerts.simulate_expiry_btn', 'Test Expiry (<10m)')}
                        </button>
                      )}
                    </div>

                    {/* Digital Scannable QR Code Pass (Click to Enlarge) */}
                    <div
                      onClick={() => {
                        setExpandedQrPass(booking);
                        setScanStatus('idle');
                      }}
                      className="p-3 rounded-xl bg-white dark:bg-dark-card border border-slate-200/80 dark:border-dark-border hover:border-primary/50 dark:hover:border-primary/50 transition-all cursor-pointer flex items-center gap-3 shadow-2xs group"
                      title={t('passes.tap_enlarge', 'Tap to enlarge & scan at barrier camera')}
                    >
                      <div className="p-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs shrink-0 group-hover:scale-105 transition-transform flex items-center justify-center">
                        <QRCodeSVG
                          value={`PMRDA-PASS:${booking.bookingId || booking.id}|BAY:${booking.slotNumber || 'P-01'}|VEHICLE:${booking.vehicleNumber || 'MH12'}|VALID`}
                          size={56}
                          level="M"
                          includeMargin={false}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                            {t('passes.barrier_pass', 'Contactless Barrier QR Pass')}
                          </span>
                          <span className="text-[10px] text-primary font-bold bg-primary/10 px-2 py-0.5 rounded flex items-center gap-1 border border-primary/20">
                            <Maximize2 className="w-2.5 h-2.5" />
                            <span>{t('passes.tap_badge', 'Tap QR 🔍')}</span>
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {t('passes.tap_enlarge', 'Tap to enlarge & scan at barrier camera')}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                          booking.lotName || 'FC Road Pune'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>{t('passes.directions', 'Directions')}</span>
                      </a>

                      <button
                        onClick={() => onCancelBooking(booking.bookingId || booking.id)}
                        className="py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/30 dark:hover:bg-rose-950/60 dark:text-rose-400 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer border border-rose-200 dark:border-rose-900/40"
                        title={t('passes.cancel', 'Cancel')}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t('passes.cancel', 'Cancel')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Support Info */}
        <div className="p-4 bg-slate-50 dark:bg-dark-bg border-t border-slate-100 dark:border-dark-border text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>{t('passes.footer', 'Pune Municipal Smart Parking Network • 24×7 Support')}</span>
        </div>
      </div>

      {/* Enlarged High-Resolution QR Boarding Pass Modal */}
      {expandedQrPass && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-sm bg-white dark:bg-dark-card rounded-3xl border border-slate-200 dark:border-dark-border shadow-2xl overflow-hidden animate-scale-up text-left">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-200">
                    {t('qr_modal.header', 'PMRDA Digital Parking Pass')}
                  </h4>
                  <p className="text-[10px] text-amber-300 font-mono font-semibold">
                    {expandedQrPass.bookingId || expandedQrPass.id}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setExpandedQrPass(null)}
                className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4 text-center">
              {/* Active Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-200 dark:border-emerald-800/60">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>{t('qr_modal.active_badge', 'ACTIVE PASS • VALID FOR ENTRY')}</span>
              </div>

              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {expandedQrPass.lotName || 'Pune Smart Facility'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t('qr_modal.vehicle', 'Vehicle:')} <span className="font-semibold text-slate-800 dark:text-slate-200">{expandedQrPass.vehicleNumber || 'MH 12 AB 9988'}</span>
                </p>
              </div>

              {/* Large Scannable QR Code Canvas */}
              <div className="relative mx-auto w-52 h-52 p-4 rounded-2xl bg-white border-2 border-slate-200 dark:border-slate-700 shadow-md flex items-center justify-center overflow-hidden">
                <QRCodeSVG
                  value={`PMRDA-PASS:${expandedQrPass.bookingId || expandedQrPass.id}|BAY:${expandedQrPass.slotNumber || 'P-01'}|VEHICLE:${expandedQrPass.vehicleNumber || 'MH12'}|STATUS:AUTHORIZED_ACCESS`}
                  size={176}
                  level="H"
                  includeMargin={false}
                />

                {/* Animated Laser Scanning Line */}
                {scanStatus === 'scanning' && (
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-bounce top-1/2" />
                )}
              </div>

              {/* Bay & Rate Details Strip */}
              <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-dark-bg border border-slate-200/80 dark:border-dark-border text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-semibold">
                    {t('qr_modal.allocated_bay', 'Allocated Bay')}
                  </span>
                  <span className="inline-block mt-0.5 px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono font-black text-sm border border-emerald-500/20">
                    {expandedQrPass.slotNumber || 'P-01'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block uppercase font-semibold">
                    {t('qr_modal.duration_paid', 'Duration & Paid')}
                  </span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white block mt-0.5">
                    {expandedQrPass.durationHours || 2}h • ₹{expandedQrPass.totalAmount || 40}
                  </span>
                </div>
              </div>

              {/* Simulated Boom Barrier Gate Demo (For SIH Judges & Testing) */}
              <div className="pt-1">
                {scanStatus === 'success' ? (
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold space-y-1 animate-fade-in">
                    <div className="flex items-center justify-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <Check className="w-4 h-4" />
                      <span>{t('qr_modal.barrier_opened', 'Boom Barrier Opened!')}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      {t('qr_modal.welcome_msg', 'Welcome to')} {expandedQrPass.lotName}. {t('qr_modal.proceed_msg', 'Proceed to Bay')} {expandedQrPass.slotNumber || 'P-01'}.
                    </p>
                    <button
                      onClick={() => setScanStatus('idle')}
                      className="text-[10px] text-primary underline font-bold mt-1 inline-block cursor-pointer"
                    >
                      {t('qr_modal.reset_demo', 'Reset Gate Demo')}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleSimulateScan}
                    disabled={scanStatus === 'scanning'}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs disabled:opacity-50"
                  >
                    <Camera className={`w-3.5 h-3.5 ${scanStatus === 'scanning' ? 'animate-spin' : ''}`} />
                    <span>
                      {scanStatus === 'scanning' ? t('qr_modal.scanning', 'Scanning Barrier Camera...') : t('qr_modal.scan_btn', 'Simulate Barrier Camera Scan')}
                    </span>
                  </button>
                )}
              </div>

              {/* Directions & Dismiss */}
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                    expandedQrPass.lotName || 'FC Road Pune'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{t('qr_modal.navigate', 'Navigate')}</span>
                </a>
                <button
                  onClick={() => setExpandedQrPass(null)}
                  className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-dark-bg dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer border border-slate-200 dark:border-dark-border"
                >
                  {t('qr_modal.close', 'Close')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

