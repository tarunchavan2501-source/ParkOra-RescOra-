import React, { useState } from 'react';
import {
  Search,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Loader2,
  Wrench
} from 'lucide-react';
import { diagnoseIssue } from '../services/api';

const SAMPLE_PROMPTS = [
  'White steam coming from under hood and temperature gauge is high',
  'Clicking noise when turning key but engine does not start',
  'Loud thumping sound and car is pulling heavily to the left',
  'Brake pedal feels soft and spongy, sinking to the floor',
  'Car jerking and engine dying when pressing the accelerator',
];

export default function DiagnoseBox({ onSelectIssueForReport }) {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDiagnose = async (queryToRun) => {
    const query = queryToRun || symptoms;
    if (!query.trim() || loading) return;

    setLoading(true);
    setSymptoms(query);
    const data = await diagnoseIssue(query.trim());
    setResult(data);
    setLoading(false);
  };

  const getSeverityStyle = (sev) => {
    if (sev === 'CRITICAL') {
      return { badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30' };
    }
    if (sev === 'HIGH' || sev === 'MODERATE') {
      return { badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30' };
    }
    return { badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' };
  };

  const mapToIssueId = (recService) => {
    const s = (recService || '').toLowerCase();
    if (s.includes('tyre') || s.includes('puncture')) return 'flat_tyre';
    if (s.includes('battery') || s.includes('jumpstart')) return 'dead_battery';
    if (s.includes('towing') || s.includes('tow')) return 'towing_needed';
    if (s.includes('coolant') || s.includes('engine')) return 'engine_overheat';
    if (s.includes('fuel')) return 'fuel_empty';
    return 'mechanical_lockout';
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-black text-white border border-charcoal-700/60 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Symptom Triage Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Not sure what's wrong with your vehicle?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-normal leading-relaxed">
            Describe strange sounds, smells, dashboard warnings, or behavior. Our heuristic triage engine assesses severity, gives immediate safety guidance, and recommends verified recovery.
          </p>
        </div>
      </div>

      {/* Search Input Box */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-charcoal-200/80 dark:border-charcoal-800 p-5 sm:p-7 shadow-sm space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleDiagnose();
          }}
          className="relative"
        >
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Describe vehicle symptoms (e.g., clicking sound when starting, white smoke from hood)..."
            className="w-full pl-12 pr-28 py-3 rounded-2xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-xs sm:text-sm font-semibold text-charcoal-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-safety"
          />
          <button
            type="submit"
            disabled={!symptoms.trim() || loading}
            className="absolute right-2 top-2 bottom-2 px-4 rounded-xl bg-safety hover:bg-safety-hover text-white font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            <span>Diagnose</span>
          </button>
        </form>

        {/* Preset Sample Prompts */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-semibold text-slate-400">Try common roadside scenarios:</span>
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleDiagnose(prompt)}
                className="text-[11px] text-left px-3 py-1.5 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-slate-600 dark:text-slate-300 hover:border-safety hover:text-safety transition-colors cursor-pointer"
              >
                "{prompt}"
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Diagnostic Result Display */}
      {result && (
        <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-charcoal-200/80 dark:border-charcoal-800 p-6 sm:p-8 shadow-sm space-y-6">

          {/* Header & Probable Cause */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-charcoal-100 dark:border-charcoal-800">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Probable Cause Identification
              </span>
              <h3 className="text-lg sm:text-xl font-black text-charcoal-900 dark:text-white mt-0.5">
                {result.probable_cause}
              </h3>
            </div>
            <div className={`px-3 py-1 rounded-xl text-xs font-black uppercase border self-start sm:self-auto ${getSeverityStyle(result.severity).badge}`}>
              Severity: {result.severity}
            </div>
          </div>

          {/* Critical Warning */}
          {result.safety_warning && (
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
              <div>
                <span className="font-bold">Safety Precaution: </span>
                <span>{result.safety_warning}</span>
              </div>
            </div>
          )}

          {/* Immediate DIY Checklist */}
          <div className="space-y-2.5">
            <h4 className="font-extrabold text-xs text-charcoal-900 dark:text-white uppercase tracking-wider">
              Immediate Driver Checklist (Do this while waiting):
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {result.diy_checklist.map((step, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-100 dark:border-charcoal-800 flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300"
                >
                  <span className="w-5 h-5 rounded-full bg-safety/10 text-safety font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendation & Cost */}
          <div className="p-4 rounded-2xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200/80 dark:border-charcoal-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-slate-500 block text-[11px]">Recommended Roadside Assistance:</span>
              <span className="font-extrabold text-charcoal-900 dark:text-white text-sm">
                {result.recommended_service}
              </span>
            </div>
            <div className="sm:text-right">
              <span className="text-slate-500 block text-[11px]">Estimated Cost in Pune:</span>
              <span className="font-mono font-bold text-safety text-sm">
                {result.estimated_cost_inr}
              </span>
            </div>
          </div>

          {/* Action Button: Book Now */}
          <button
            onClick={() => {
              const issueId = mapToIssueId(result.recommended_service);
              if (onSelectIssueForReport) onSelectIssueForReport(issueId);
              if (onSelectIssueForReport) onSelectIssueForReport(issueId, result);
            }}
            className="w-full py-3.5 rounded-2xl bg-safety hover:bg-safety-hover text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <Wrench className="w-4 h-4" />
            <span>Request {result.recommended_service} Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </div>
      )}

    </div>
  );
}
