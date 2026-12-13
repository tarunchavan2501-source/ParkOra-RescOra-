import React, { useState, useEffect, useRef } from 'react';
import { 
  Navigation, 
  Phone, 
  ShieldCheck, 
  Star, 
  CheckCircle2, 
  AlertTriangle, 
  MessageSquare,
  Receipt,
  X,
  PhoneForwarded,
  Check,
  CreditCard
} from 'lucide-react';
import MapView from './MapView';
import ChatBox from './ChatBox';
import { fetchTrackingStatus } from '../services/api';

export default function TrackingScreen({ activeTicket, onCancelTicket, onResolveTicket, onGoToSOS, darkMode }) {
  const [trackingData, setTrackingData] = useState(null);
  const [activeSubTab, setActiveSubTab] = useState('map'); // 'map' | 'chat'
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [resolveModalOpen, setResolveModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('Issue resolved myself');

  // Rating & Review State
  const [userRating, setUserRating] = useState(5);
  const [userReview, setUserReview] = useState('');
  const [submittingResolution, setSubmittingResolution] = useState(false);

  const hasChimedArrival = useRef(false);

  const playArrivalChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(784, ctx.currentTime); // G5
      osc.frequency.setValueAtTime(1046.5, ctx.currentTime + 0.15); // C6
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      console.warn('AudioContext not allowed or supported', e);
    }
  };

  useEffect(() => {
    if (!activeTicket?.id) return;

    let isMounted = true;
    const poll = async () => {
      const data = await fetchTrackingStatus(activeTicket.id);
      if (isMounted && data) {
        setTrackingData(data);
        if (data.status === 'ARRIVED' && !hasChimedArrival.current) {
          hasChimedArrival.current = true;
          playArrivalChime();
        }
      }
    };

    poll();
    const interval = setInterval(poll, 3000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [activeTicket?.id]);

  if (!activeTicket) {
    return (
      <div className="max-w-xl mx-auto p-12 text-center bg-white dark:bg-charcoal-900 rounded-3xl border border-charcoal-200/80 dark:border-charcoal-800 shadow-sm space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-charcoal-100 dark:bg-charcoal-800 text-slate-400 mx-auto flex items-center justify-center">
          <Navigation className="w-8 h-8" />
        </div>
        <h3 className="font-extrabold text-lg text-charcoal-900 dark:text-white">
          No Active Rescue Mission
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          You currently do not have an ongoing vehicle breakdown ticket. Report a breakdown to dispatch a mechanic.
        </p>
      </div>
    );
  }

  const mechanic = activeTicket.assigned_mechanic || {};
  const status = trackingData?.status || activeTicket.status || 'EN_ROUTE';
  const etaMinutes = trackingData?.eta_minutes ?? activeTicket.eta_minutes ?? 10;
  const distanceKm = trackingData?.distance_km ?? activeTicket.distance_km ?? 2.1;
  const progressPct = trackingData?.progress_percentage ?? 25;

  const isArrived = status === 'ARRIVED' || etaMinutes === 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Dynamic Status Header Banner */}
      <div className={`p-5 sm:p-7 rounded-3xl border shadow-lg transition-all ${
        isArrived 
          ? 'bg-gradient-to-br from-emerald-950 via-emerald-800 to-black text-white border-emerald-500/30' 
          : 'bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-black text-white border-charcoal-700/60'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold tracking-wide">
              {isArrived ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span className="text-emerald-200">Mechanic Has Arrived at Your Vehicle</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-safety animate-ping" />
                  <span className="text-safety">Assigned Mechanic En Route</span>
                </>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {isArrived ? 'Assistance on Site!' : `Arriving in ${etaMinutes} mins (${distanceKm} km)`}
            </h2>
            <p className="text-xs text-slate-300 font-normal">
              Ticket Ref: <span className="font-mono font-bold text-white">{activeTicket.id}</span> • {activeTicket.vehicle_number} ({activeTicket.issue_type?.replace('_', ' ').toUpperCase()})
            </p>
          </div>

          {/* Call & Chat Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCallModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-safety hover:bg-safety-hover text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Mechanic</span>
            </button>
            <button
              onClick={() => setActiveSubTab(activeSubTab === 'chat' ? 'map' : 'chat')}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 transition-all cursor-pointer backdrop-blur-md border border-white/20"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{activeSubTab === 'chat' ? 'View Map Radar' : 'Direct Chat'}</span>
            </button>
          </div>
        </div>

        {/* Progress Tracker Bar */}
        <div className="mt-5 space-y-2">
          <div className="flex justify-between text-[11px] font-semibold text-slate-300 font-mono">
            <span>Dispatched</span>
            <span>En Route ({progressPct}%)</span>
            <span>Servicing Spot</span>
          </div>
          <div className="w-full h-2.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-700 rounded-full ${isArrived ? 'bg-emerald-400' : 'bg-safety'}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Assigned Mechanic Identity Card */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-charcoal-200/80 dark:border-charcoal-800 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-safety-dark to-safety text-white font-black text-xl flex items-center justify-center shadow-md shrink-0">
            {mechanic.name ? mechanic.name.split(' ').map((n) => n[0]).join('') : 'RM'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base text-charcoal-900 dark:text-white">
                {mechanic.name || 'Ramesh Shinde'}
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>PMRDA Verified</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {mechanic.shop_name || 'Om Sai Auto Works'} • {mechanic.phone || '+91 98221 44556'}
            </p>
            <div className="flex items-center gap-2 mt-1.5 text-xs">
              <span className="flex items-center gap-0.5 font-bold text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                {mechanic.rating || 4.9}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-500 font-medium">Equipped for {activeTicket.issue_type?.replace('_', ' ')}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={() => setResolveModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-colors cursor-pointer"
          >
            Mark Resolved
          </button>
          <button
            onClick={() => setCancelModalOpen(true)}
            className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors cursor-pointer"
          >
            Cancel Request
          </button>
        </div>
      </div>

      {/* Sub-view switcher: Map vs Chat */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 bg-charcoal-100 dark:bg-charcoal-800 p-1 rounded-xl">
            <button
              onClick={() => setActiveSubTab('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeSubTab === 'map'
                  ? 'bg-white dark:bg-charcoal-900 text-charcoal-900 dark:text-white shadow-xs'
                  : 'text-slate-500 hover:text-charcoal-900 dark:hover:text-white'
              }`}
            >
              Live GPS Radar Map
            </button>
            <button
              onClick={() => setActiveSubTab('chat')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                activeSubTab === 'chat'
                  ? 'bg-white dark:bg-charcoal-900 text-charcoal-900 dark:text-white shadow-xs'
                  : 'text-slate-500 hover:text-charcoal-900 dark:hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Direct Chat</span>
            </button>
          </div>

          <button
            onClick={onGoToSOS}
            className="text-xs font-bold text-emergency hover:underline flex items-center gap-1 cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Need Emergency Police Escort?</span>
          </button>
        </div>

        {activeSubTab === 'map' ? (
          <MapView
            userLocation={activeTicket.location}
            activeTicket={activeTicket}
            trackingData={trackingData}
            darkMode={darkMode}
          />
        ) : (
          <ChatBox requestId={activeTicket.id} mechanicName={mechanic.name} />
        )}
      </div>

      {/* Call Mechanic Modal (Native Phone Link + Simulation) */}
      {callModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-sm bg-white dark:bg-charcoal-900 rounded-3xl p-6 text-center space-y-4 shadow-2xl border border-charcoal-200 dark:border-charcoal-800 relative z-[10000]">
            <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto animate-bounce shadow-lg shadow-emerald-500/30">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-extrabold text-base text-charcoal-900 dark:text-white">
                Contact {mechanic.name || 'Mechanic'}
              </h4>
              <p className="text-xs text-slate-400 font-mono mt-1">
                {mechanic.phone || '+91 98221 44556'}
              </p>
              <span className="text-[11px] text-emerald-500 font-bold block mt-2">
                PMRDA Verified Emergency Responder Line
              </span>
            </div>

            <div className="space-y-2 pt-2">
              <a
                href={`tel:${(mechanic.phone || '+919822144556').replace(/[^0-9+]/g, '')}`}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <PhoneForwarded className="w-3.5 h-3.5" />
                <span>Open Mobile Phone Dialer</span>
              </a>

              <button
                onClick={() => setCallModalOpen(false)}
                className="w-full py-2 rounded-xl bg-charcoal-100 dark:bg-charcoal-800 hover:bg-charcoal-200 text-charcoal-700 dark:text-charcoal-300 font-bold text-xs cursor-pointer"
              >
                Close Call Modal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Service Resolution & Digital Receipt Modal */}
      {resolveModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md bg-white dark:bg-charcoal-900 rounded-3xl p-6 space-y-5 shadow-2xl border border-charcoal-200 dark:border-charcoal-800 relative z-[10000]">
            <div className="flex items-center justify-between pb-3 border-b border-charcoal-100 dark:border-charcoal-800">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 font-bold">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-charcoal-900 dark:text-white">
                    Service Completion & Receipt
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">Ticket #{activeTicket.id}</span>
                </div>
              </div>
              <button
                onClick={() => setResolveModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Service Itemized Bill */}
            <div className="p-4 rounded-2xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200/70 dark:border-charcoal-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Vehicle:</span>
                <span className="font-mono font-bold text-charcoal-900 dark:text-white">{activeTicket.vehicle_number}</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Assistance Provider:</span>
                <span className="font-bold text-charcoal-900 dark:text-white">{mechanic.name || 'Ramesh Shinde'}</span>
              </div>
              <div className="border-t border-charcoal-200/60 dark:border-charcoal-800 pt-2 space-y-1">
                <div className="flex justify-between text-slate-500">
                  <span>Emergency Roadside Inspection:</span>
                  <span className="font-mono">Rs 150</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>On-Site Labor & Service:</span>
                  <span className="font-mono">Rs 300</span>
                </div>
                <div className="flex justify-between font-black text-sm text-charcoal-900 dark:text-white pt-2 border-t border-charcoal-200/80 dark:border-charcoal-800">
                  <span>Total Payable:</span>
                  <span className="text-safety font-mono">Rs 450</span>
                </div>
              </div>
            </div>

            {/* 5-Star Rating Feedback */}
            <div className="space-y-2 text-center">
              <span className="text-xs font-bold text-charcoal-900 dark:text-white block">
                Rate your roadside experience with {mechanic.name}:
              </span>
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setUserRating(star)}
                    className="p-1 text-2xl transition-transform hover:scale-125 cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        userRating >= star
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-charcoal-300 dark:text-charcoal-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={userReview}
                onChange={(e) => setUserReview(e.target.value)}
                placeholder="Optional review (e.g. Arrived fast, very polite)"
                className="w-full px-3 py-2 text-xs rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-charcoal-900 dark:text-white"
              />
            </div>

            {/* Resolve Confirm Button */}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={async () => {
                  setSubmittingResolution(true);
                  await onResolveTicket({
                    rating: userRating,
                    review: userReview.trim() || 'Service resolved smoothly',
                    cost_paid_inr: 450.0,
                  });
                  setSubmittingResolution(false);
                  setResolveModalOpen(false);
                }}
                disabled={submittingResolution}
                className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>{submittingResolution ? 'Submitting...' : 'Confirm Resolved & Closed'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Dialog */}
      {cancelModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-sm bg-white dark:bg-charcoal-900 rounded-3xl p-6 space-y-4 shadow-2xl border border-charcoal-200 dark:border-charcoal-800 relative z-[10000]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center font-bold">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-charcoal-900 dark:text-white">
                  Cancel Rescue Request?
                </h4>
                <p className="text-[11px] text-slate-400">Please let us know the reason:</p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              {[
                'Issue resolved myself (car started / changed tyre)',
                'Found alternate mechanic nearby',
                'Roadside situation changed / no longer needed',
              ].map((reason) => (
                <label
                  key={reason}
                  className="flex items-center gap-2 p-2.5 rounded-xl border border-charcoal-100 dark:border-charcoal-800 cursor-pointer hover:bg-charcoal-50 dark:hover:bg-charcoal-950"
                >
                  <input
                    type="radio"
                    name="cancel_reason"
                    checked={cancelReason === reason}
                    onChange={() => setCancelReason(reason)}
                    className="text-safety focus:ring-safety"
                  />
                  <span className="text-[11px] text-slate-700 dark:text-slate-300">{reason}</span>
                </label>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCancelModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-charcoal-100 dark:bg-charcoal-800 hover:bg-charcoal-200 text-charcoal-700 dark:text-charcoal-300 font-bold text-xs cursor-pointer"
              >
                Keep Request Active
              </button>
              <button
                type="button"
                onClick={async () => {
                  await onCancelTicket(cancelReason);
                  setCancelModalOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// End of TrackingScreen
