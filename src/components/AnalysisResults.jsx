import React, { useState, useEffect } from 'react';
import { ShieldAlert, ShieldCheck, AlertTriangle, Check, CheckCircle2 } from 'lucide-react';
import { cleanDisplayText } from '../utils/sanitizeDisplayText.js';
import AccordionItem from './AccordionItem.jsx';

function getRiskStyle(level = '') {
  const lower = level.toLowerCase();
  if (lower.includes('high')) {
    return {
      barClass: 'bg-red-500',
      icon: ShieldAlert,
      iconColor: 'text-red-400',
    };
  }
  if (lower.includes('suspicious')) {
    return {
      barClass: 'bg-amber-500',
      icon: AlertTriangle,
      iconColor: 'text-amber-400',
    };
  }
  return {
    barClass: 'bg-emerald-500',
    icon: ShieldCheck,
    iconColor: 'text-emerald-400',
  };
}

export default function AnalysisResults({ resultPayload, headingRef }) {
  const [openAccordions, setOpenAccordions] = useState({
    evidence: true,
    inference: false,
    limitations: false,
  });

  useEffect(() => {
    setOpenAccordions({ evidence: true, inference: false, limitations: false });
  }, [resultPayload]);

  if (!resultPayload?.analysis) return null;

  const { analysis, meta } = resultPayload;
  const isLiveAi = meta?.mode === 'live_ai';
  const isDemo = meta?.mode === 'demonstration';
  const riskStyle = getRiskStyle(analysis.risk_level);
  const RiskIcon = riskStyle.icon;

  const score = Math.min(100, Math.max(0, Number(analysis.indicative_risk_score) || 0));
  const riskHeading = cleanDisplayText(analysis.risk_level);
  const scamCategory = cleanDisplayText(analysis.scam_category);
  const summaryText = cleanDisplayText(analysis.summary);
  const warningSigns = Array.isArray(analysis.detected_warning_signs)
    ? analysis.detected_warning_signs.map((s) => cleanDisplayText(s)).filter(Boolean)
    : [];
  const suspiciousPhrases = Array.isArray(analysis.suspicious_phrases)
    ? analysis.suspicious_phrases
    : [];
  const recommendedActions = Array.isArray(analysis.recommended_actions)
    ? analysis.recommended_actions.map((a) => cleanDisplayText(a)).filter(Boolean)
    : [];

  const toggleAccordion = (key) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      aria-live="polite"
      aria-labelledby="analysis-result-heading"
      className="animate-view-enter mt-10 border-t border-slate-800 pt-8"
    >
      {/* Prominent Demonstration Banner when user opted in */}
      {isDemo && (
        <div className="mb-6 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200 space-y-1">
          <p className="font-semibold uppercase tracking-wide text-amber-300 text-xs">
            Demonstration Mode — Not Live AI Analysis
          </p>
          <p className="text-amber-100/90 text-xs sm:text-sm">
            You opted in to view a sample output because the backend was unreachable. Do not rely on
            this sample for a real safety decision.
          </p>
        </div>
      )}

      {/* Honest Mode & Category Telemetry */}
      <p className="text-xs text-slate-400 break-words">
        {isLiveAi ? (
          <>
            Live AI Analysis{meta?.model ? ` (${cleanDisplayText(meta.model)})` : ''} ·{' '}
          </>
        ) : (
          <>Sample Demonstration (Not Live AI) · </>
        )}
        <span className="text-slate-200">{scamCategory}</span>
      </p>

      {/* Risk Classification & Indicative Score */}
      <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-8 flex items-start gap-4 min-w-0">
          <div className={`mt-0.5 shrink-0 ${riskStyle.iconColor}`}>
            <RiskIcon className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2
              id="analysis-result-heading"
              ref={headingRef}
              tabIndex={-1}
              className="text-2xl font-semibold text-slate-50 focus:outline-none break-words"
            >
              {riskHeading}
            </h2>
            <p className="mt-1 text-sm text-slate-400 break-words">{scamCategory}</p>
          </div>
        </div>

        <div className="sm:col-span-4">
          <div className="flex items-baseline justify-between text-xs">
            <span className="text-slate-400">Indicative risk score</span>
            <span className="text-lg font-semibold text-slate-100">
              {score}
              <span className="text-xs font-normal text-slate-500"> / 100</span>
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Indicative risk score"
            aria-valuenow={score}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${riskStyle.barClass}`}
              style={{ width: `${score}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500">
            Indicative guide only, not a calibrated probability.
          </p>
        </div>
      </div>

      {/* Plain-Language Summary */}
      {summaryText && (
        <p className="mt-6 text-sm sm:text-base text-slate-200 leading-relaxed break-words">
          {summaryText}
        </p>
      )}

      {/* Recommended Next Steps */}
      <div className="mt-8 border-l-2 border-amber-500 pl-5 py-1">
        <h3 className="text-sm font-semibold text-slate-100">What to do next</h3>
        {recommendedActions.length > 0 ? (
          <ul className="mt-3 space-y-2.5">
            {recommendedActions.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                <Check className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" aria-hidden="true" />
                <span className="min-w-0 break-words">{step}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-slate-300">
            Verify any request independently through an official channel before taking action.
          </p>
        )}
      </div>

      {/* Verbatim Verified Suspicious Phrases */}
      <div className="mt-8">
        <h3 className="text-sm font-semibold text-slate-100">
          Exact phrases matched in your input ({suspiciousPhrases.length})
        </h3>
        {suspiciousPhrases.length > 0 ? (
          <div className="mt-3 space-y-2.5">
            {suspiciousPhrases.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-[#0E131B] p-3.5 space-y-1.5 min-w-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
                  <span className="rounded-md border border-amber-500/35 bg-[#080B10] px-2.5 py-1 font-mono text-xs text-amber-300 break-all max-w-full">
                    “{cleanDisplayText(item.phrase)}”
                  </span>
                  {item.verified_in_input && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Verified verbatim</span>
                    </span>
                  )}
                </div>
                <p className="text-xs font-medium text-slate-300 break-words">
                  {cleanDisplayText(item.indicator)}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed break-words">
                  {cleanDisplayText(item.reason)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm text-slate-400">
            No verbatim suspicious phrases were flagged in your input.
          </p>
        )}
      </div>

      {/* Details on Demand Accordions */}
      <div className="mt-8 border-t border-slate-800 pt-2">
        <AccordionItem
          title="Observed evidence"
          subtitle="Warning signs and concrete patterns found directly in the submitted text"
          controlsId="accordion-observed-evidence"
          isOpen={openAccordions.evidence}
          onToggle={() => toggleAccordion('evidence')}
        >
          <div className="space-y-3 text-sm">
            {analysis.explanations?.observed_evidence && (
              <p className="text-slate-200 break-words">
                {cleanDisplayText(analysis.explanations.observed_evidence)}
              </p>
            )}
            {warningSigns.length > 0 ? (
              <ul className="list-disc pl-5 space-y-2">
                {warningSigns.map((sign, idx) => (
                  <li key={idx} className="break-words">
                    {sign}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-400">No obvious warning signs were flagged in this text.</p>
            )}
          </div>
        </AccordionItem>

        {analysis.explanations?.ai_inference && (
          <AccordionItem
            title="Pattern interpretation"
            subtitle="How these signals typically operate in social-engineering attempts"
            controlsId="accordion-pattern-interpretation"
            isOpen={openAccordions.inference}
            onToggle={() => toggleAccordion('inference')}
          >
            <p className="text-sm break-words">
              {cleanDisplayText(analysis.explanations.ai_inference)}
            </p>
          </AccordionItem>
        )}

        {analysis.explanations?.uncertainty_note && (
          <AccordionItem
            title="Uncertainty & limitations"
            subtitle="What this inspection cannot verify on its own"
            controlsId="accordion-uncertainty-limitations"
            isOpen={openAccordions.limitations}
            onToggle={() => toggleAccordion('limitations')}
          >
            <p className="text-sm text-slate-400 break-words">
              {cleanDisplayText(analysis.explanations.uncertainty_note)}
            </p>
          </AccordionItem>
        )}
      </div>
    </section>
  );
}
