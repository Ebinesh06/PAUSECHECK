import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundView({ onGoHome }) {
  return (
    <section className="animate-view-enter mx-auto max-w-3xl px-5 py-16 sm:px-8 space-y-5">
      <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-amber-400">
        404 · Page Not Found
      </p>
      <h1 className="text-3xl font-semibold text-slate-50 tracking-tight">
        This page could not be found
      </h1>
      <p className="text-slate-300 leading-relaxed max-w-lg">
        The address you followed does not exist in PAUSECHECK. Return to the overview to inspect a
        suspicious message, call transcript, link, or job offer.
      </p>
      <div className="pt-1">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Overview</span>
        </button>
      </div>
    </section>
  );
}
