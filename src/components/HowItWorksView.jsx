import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function HowItWorksView({ onStartCheck }) {
  return (
    <div className="animate-view-enter mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="text-2xl sm:text-3xl font-semibold text-slate-50">
        Methodology &amp; Honesty Standards
      </h1>
      <p className="mt-3 text-slate-300 leading-relaxed">
        PAUSECHECK is designed around calm, transparent triage. Rather than hiding behind a
        black-box score, every result separates verifiable text evidence from AI interpretation and
        states clearly what cannot be proven from text alone.
      </p>

      <div className="mt-10 divide-y divide-slate-800/80 border-t border-slate-800/80">
        <div className="py-7">
          <h2 className="text-base font-semibold text-slate-100">
            1. Verbatim verification first
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Every phrase highlighted as suspicious is checked word-for-word against what you
            pasted. This prevents hallucinated quotes and lets you inspect the exact wording
            yourself.
          </p>
        </div>

        <div className="py-7">
          <h2 className="text-base font-semibold text-slate-100">
            2. Zero-visit URL inspection
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            When inspecting a link, PAUSECHECK parses the protocol, subdomains, registrable domain,
            and path locally in your browser and passes only the URL text for analysis. It never
            opens or loads the destination site.
          </p>
        </div>

        <div className="py-7">
          <h2 className="text-base font-semibold text-slate-100">
            3. Honest limits &amp; availability
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Call checks analyze typed transcripts only—not audio or cloned voices. If the backend AI
            service is unreachable, PAUSECHECK tells you clearly and lets you retry or explicitly opt
            in to a sample demonstration preview.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={onStartCheck}
          className="cta-sheen inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-amber-400"
        >
          <span>Open Inspection Workbench</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
