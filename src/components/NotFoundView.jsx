import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundView({ onGoHome }) {
  return (
    <section className="py-12 max-w-lg space-y-5 animate-pc-fade-up">
      <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-amber-400">
        404 · Page Not Found
      </p>
      <h1 className="text-3xl font-semibold text-slate-50 tracking-tight">
        This page could not be found
      </h1>
      <p className="text-slate-300 leading-relaxed">
        The address you followed does not exist in PAUSECHECK. Return home to inspect a suspicious
        message, call transcript, link, or job offer.
      </p>
      <div className="pt-1">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
      </div>
    </section>
  );
}
