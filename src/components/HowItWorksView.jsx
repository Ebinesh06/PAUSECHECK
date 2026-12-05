import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function HowItWorksView({ onStartCheck }) {
  return (
    <div className="space-y-12 max-w-3xl animate-pc-fade-up">
      <section className="space-y-4">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-amber-400">
          Methodology
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-slate-50 tracking-tight">
          How PAUSECHECK works
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          Scams succeed when they rush you into acting before thinking. PAUSECHECK gives you a
          calm inspection report—highlighting the exact words creating pressure, explaining what scam
          pattern they resemble, and stating clearly what cannot be verified from text alone.
        </p>
      </section>

      <section className="divide-y divide-slate-800/80 border-y border-slate-800/80">
        {[
          {
            num: '01',
            title: 'Clear separation of facts and inference',
            body: 'Every result separates what was literally written in your input from what the AI recognizes as a common scam tactic, alongside an honest uncertainty note.',
          },
          {
            num: '02',
            title: 'Zero-visit link inspection',
            body: 'When you check a link, PAUSECHECK inspects only the visible web address text—it never opens, fetches, or crawls the destination website.',
          },
          {
            num: '03',
            title: 'Text-only call inspection',
            body: 'Call checks review your written notes or transcript for coercion, secrecy demands, and impersonation. They do not analyze audio or detect AI-cloned voices.',
          },
          {
            num: '04',
            title: 'Honest service availability',
            body: 'If the analysis server cannot be reached, PAUSECHECK tells you directly and lets you retry—sample demonstrations are never disguised as live AI.',
          },
        ].map((item) => (
          <div key={item.num} className="py-5 flex items-start gap-4">
            <span className="font-mono text-xs font-semibold text-amber-400 pt-1 shrink-0">
              {item.num}
            </span>
            <div className="space-y-1">
              <h2 className="font-semibold text-slate-100">{item.title}</h2>
              <p className="text-sm text-slate-400 leading-relaxed">{item.body}</p>
            </div>
          </div>
        ))}
      </section>

      <div>
        <button
          type="button"
          onClick={onStartCheck}
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition-colors"
        >
          <span>Check Something</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
