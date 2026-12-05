import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { cleanDisplayText } from '../utils/sanitizeDisplayText.js';

function getRiskStyle(level = '') {
  const lower = level.toLowerCase();
  if (lower.includes('high')) {
    return {
      barClass: 'bg-red-500',
      borderClass: 'border-red-500/40',
      accentRule: 'from-transparent via-red-500/60 to-transparent',
      icon: ShieldAlert,
      iconColor: 'text-red-400',
      verdictColor: 'text-red-300',
    };
  }
  if (lower.includes('suspicious')) {
    return {
      barClass: 'bg-amber-500',
      borderClass: 'border-amber-500/40',
      accentRule: 'from-transparent via-amber-500/60 to-transparent',
      icon: AlertTriangle,
      iconColor: 'text-amber-400',
      verdictColor: 'text-amber-300',
    };
  }
  return {
    barClass: 'bg-emerald-500',
    borderClass: 'border-emerald-500/40',
    accentRule: 'from-transparent via-emerald-500/60 to-transparent',
    icon: ShieldCheck,
    iconColor: 'text-emerald-400',
    verdictColor: 'text-emerald-300',
  };
}

export default function AnalysisResults({ resultPayload, headingRef }) {
  const [showPhrases, setShowPhrases] = useState(true);
  const [showReasoning, setShowReasoning] = useState(false);

  useEffect(() => {
    setShowPhrases(true);
    setShowReasoning(false);
  }, [resultPayload]);

  if (!resultPayload?.analysis) return null;

  const { analysis, meta } = resultPayload;
  const isLiveAi = meta?.mode === 'live_ai';
  const isDemo = meta?.mode === 'demonstration';
  const riskStyle = getRiskStyle(analysis.risk_level);
  const RiskIcon = riskStyle.icon;

  const score = Math.min(100, Math.max(0, Number(analysis.indicative_risk_score) || 0));
  const summaryText = cleanDisplayText(analysis.summary);
  const scamCategoryText = cleanDisplayText(analysis.scam_category);
  const warningSigns = Array.isArray(analysis.detected_warning_signs)
    ? analysis.detected_warning_signs.map((s) => cleanDisplayText(s)).filter(Boolean)
    : [];
  const suspiciousPhrases = Array.isArray(analysis.suspicious_phrases)
    ? analysis.suspicious_phrases
    : [];
  const recommendedActions = Array.isArray(analysis.recommended_actions)
    ? analysis.recommended_actions.map((a) => cleanDisplayText(a)).filter(Boolean)
    : [];

  return (
    <section
      aria-live="polite"
      aria-labelledby="analysis-result-heading"
      className={`relative rounded-2xl border ${riskStyle.borderClass} bg-[#0E1422] overflow-hidden animate-pc-fade-up`}
    >
      {/* Top hairline signal bar */}
      <div
        aria-hidden="true"
        className={`h-px w-full bg-gradient-to-r ${riskStyle.accentRule}`}
      />

      <div className="p-5 sm:p-8 space-y-8">
        {/* Prominent Demonstration Banner when user opted in */}
        {isDemo && (
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/40 p-4 text-sm text-amber-200 space-y-1">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
              Demonstration Mode — Not Live AI Analysis
            </p>
            <p className="text-amber-100/90">
              You opted in to preview a sample report while the backend was unreachable. Do not
              rely on this preview for a real safety decision.
            </p>
          </div>
        )}

        {/* Dossier Top Telemetry + Verdict */}
        <div className="space-y-5 border-b border-slate-800/80 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-slate-400 uppercase tracking-wider">
              PAUSECHECK Security Report
            </span>
            {isLiveAi ? (
              <span className="text-slate-300">
                Live AI Analysis{meta?.model ? ` · ${cleanDisplayText(meta.model)}` : ''}
              </span>
            ) : (
              <span className="text-amber-300">Sample Demonstration (Not Live AI)</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-8 flex items-start gap-3.5 min-w-0">
              <RiskIcon
                className={`w-8 h-8 ${riskStyle.iconColor} shrink-0 mt-0.5`}
                aria-hidden="true"
              />
              <div className="min-w-0 space-y-1.5">
                <h2
                  id="analysis-result-heading"
                  ref={headingRef}
                  tabIndex={-1}
                  className={`text-2xl sm:text-3xl font-semibold tracking-tight focus:outline-none ${riskStyle.verdictColor}`}
                >
                  {cleanDisplayText(analysis.risk_level)}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 break-words">
                  Detected Pattern:{' '}
                  <span className="font-semibold text-slate-100">{scamCategoryText}</span>
                </p>
              </div>
            </div>

            {/* Indicative Risk Meter */}
            <div className="md:col-span-4 rounded-xl bg-[#07090F]/80 border border-slate-800/90 p-4 space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Risk Indicator
                </span>
                <span className="font-mono text-lg font-semibold text-slate-100">
                  {score}
                  <span className="text-xs text-slate-400"> / 100</span>
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Indicative risk score"
                aria-valuenow={score}
                aria-valuemin={0}
                aria-valuemax={100}
                className="w-full h-2 bg-slate-800 rounded-full overflow-hidden"
              >
                <div
                  className={`h-full ${riskStyle.barClass} transition-all duration-300`}
                  style={{ width: `${score}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">
                Indicative guide only, not a guarantee or probability.
              </p>
            </div>
          </div>
        </div>

        {/* Executive Summary & Recommended Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-5 space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Plain-Language Assessment
            </h3>
            <p className="text-base text-slate-100 leading-relaxed break-words">{summaryText}</p>
          </div>

          <div className="lg:col-span-7 rounded-xl bg-[#090D16] border border-slate-800/90 p-5 space-y-3.5">
            <h3 className="text-sm font-mono uppercase tracking-wider text-amber-400">
              Recommended Next Steps
            </h3>
            {recommendedActions.length > 0 ? (
              <ol className="space-y-3 text-sm sm:text-base text-slate-100 leading-relaxed">
                {recommendedActions.map((action, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-amber-400 pt-1 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 break-words">{action}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-slate-300">
                Verify any request independently through an official channel before taking action.
              </p>
            )}
          </div>
        </div>

        {/* Detected Warning Signs */}
        <div className="space-y-3 border-t border-slate-800/80 pt-6">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300">
            Detected Warning Signs ({warningSigns.length})
          </h3>
          {warningSigns.length > 0 ? (
            <ul className="divide-y divide-slate-800/70 border-y border-slate-800/70">
              {warningSigns.map((sign, idx) => (
                <li
                  key={idx}
                  className="py-3 flex items-start gap-3 text-sm sm:text-base text-slate-200"
                >
                  <AlertTriangle
                    className="w-4 h-4 text-amber-400 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words">{sign}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">
              No obvious warning signs were flagged in this text.
            </p>
          )}
        </div>

        {/* Expandable Section 1: Verbatim Suspicious Phrases */}
        <div className="border-t border-slate-800/80 pt-5">
          <button
            type="button"
            onClick={() => setShowPhrases((prev) => !prev)}
            aria-expanded={showPhrases}
            aria-controls="suspicious-phrases-panel"
            className="w-full flex items-center justify-between gap-3 py-1 text-left font-semibold text-slate-100 hover:text-amber-300 transition-colors"
          >
            <span>Suspicious Phrases Found in Your Input ({suspiciousPhrases.length})</span>
            {showPhrases ? (
              <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
            )}
          </button>

          {showPhrases && (
            <div id="suspicious-phrases-panel" className="mt-4 space-y-3">
              {suspiciousPhrases.length > 0 ? (
                suspiciousPhrases.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-slate-800/90 bg-[#090D16] space-y-2 min-w-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
                      <span className="font-mono text-xs sm:text-sm font-medium bg-amber-500/10 text-amber-200 px-2.5 py-1 rounded-md border border-amber-500/30 break-all max-w-full">
                        “{cleanDisplayText(item.phrase)}”
                      </span>
                      {item.verified_in_input && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Verified verbatim</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400 break-words">
                      Indicator: {cleanDisplayText(item.indicator)}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed break-words">
                      {cleanDisplayText(item.reason)}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  No verbatim suspicious phrases were flagged.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Expandable Section 2: Evidence, AI Inference & Uncertainty */}
        {analysis.explanations && (
          <div className="border-t border-slate-800/80 pt-5">
            <button
              type="button"
              onClick={() => setShowReasoning((prev) => !prev)}
              aria-expanded={showReasoning}
              aria-controls="reasoning-details-panel"
              className="w-full flex items-center justify-between gap-3 py-1 text-left font-semibold text-slate-100 hover:text-amber-300 transition-colors"
            >
              <span>Evidence, AI Inference &amp; Limitations</span>
              {showReasoning ? (
                <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
              )}
            </button>

            {showReasoning && (
              <div
                id="reasoning-details-panel"
                className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3"
              >
                <div className="p-4 rounded-xl bg-[#090D16] border border-slate-800/90 space-y-1.5 min-w-0">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Observed Evidence
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed break-words">
                    {cleanDisplayText(analysis.explanations.observed_evidence)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#090D16] border border-slate-800/90 space-y-1.5 min-w-0">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    AI Inference
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed break-words">
                    {cleanDisplayText(analysis.explanations.ai_inference)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#090D16] border border-amber-500/35 space-y-1.5 min-w-0">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400">
                    Uncertainty Note
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed break-words">
                    {cleanDisplayText(analysis.explanations.uncertainty_note)}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
