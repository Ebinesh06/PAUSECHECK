import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories.js';
import SecurityHeroVisual from './SecurityHeroVisual.jsx';

const CATEGORY_DETAILS = {
  message: {
    index: '01',
    heading: 'Messages',
    scope: 'SMS, WhatsApp, email, and direct messages',
    checks: [
      'Urgent threats of bank account or SIM suspension',
      'Requests for OTPs, PINs, or remote-access apps',
      'Impersonation of banks, tax portals, or courier teams',
    ],
    note: 'Checks the exact wording and manipulation cues inside the text.',
  },
  call: {
    index: '02',
    heading: 'Calls (text transcripts only)',
    scope: 'Written notes or transcripts from suspicious phone calls',
    checks: [
      'Fake police, CBI, or customs "digital arrest" threats',
      'Demands to stay on video calls or hide the call from family',
      'Pressured transfers to "verification" or RBI escrow accounts',
    ],
    note: 'Text-only transcript analysis. Does not inspect audio or detect cloned voices.',
  },
  link: {
    index: '03',
    heading: 'URLs',
    scope: 'Inspect web addresses before tapping or signing in',
    checks: [
      'Lookalike subdomains mimicking trusted banks or government sites',
      'Unencrypted HTTP links, raw IP hosts, and high-risk TLDs',
      'URL shorteners masking the true destination domain',
    ],
    note: 'Zero-visit guarantee: PAUSECHECK never opens, loads, or crawls submitted links.',
  },
  job: {
    index: '04',
    heading: 'Job & investment offers',
    scope: 'Work-from-home offers, task jobs, and investment pitches',
    checks: [
      'Upfront registration, training, or "refundable security" fees',
      'Guaranteed daily income promises for liking videos or rating tasks',
      'Off-platform recruiting moved immediately to Telegram or WhatsApp',
    ],
    note: 'Flags financial extraction hooks before you send money or identity documents.',
  },
};

export default function HomeView({ onStartCheck, onSelectCategory }) {
  const [spotlightId, setSpotlightId] = useState('message');
  const activeCat = CATEGORIES.find((c) => c.id === spotlightId) || CATEGORIES[0];
  const activeDetail = CATEGORY_DETAILS[activeCat.id] || CATEGORY_DETAILS.message;
  const ActiveIcon = activeCat.icon;

  return (
    <div className="space-y-20 sm:space-y-24 animate-pc-fade-up">
      {/* 1. HERO / BRAND INTRODUCTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-2 sm:pt-4">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400">
            PAUSECHECK · Stop. Check. Stay Safe.
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-slate-50 tracking-tight leading-[1.08]">
            Pause before you click, reply, or pay.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
            Scams rely on panic and urgency. Paste a suspicious message, call transcript, web link,
            or job pitch to see the exact red flags, verifiable evidence, and calm next steps.
          </p>

          <div className="pt-1 flex flex-col items-start gap-3">
            <button
              type="button"
              onClick={onStartCheck}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-base shadow-[0_10px_30px_rgba(245,158,11,0.22)] transition-all"
            >
              <span>Check Something</span>
              <ArrowRight
                className="w-5 h-5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <p className="text-xs text-slate-400">
              No account needed · Links are never opened · Plain-language breakdown
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <SecurityHeroVisual onInspectCategory={onSelectCategory} />
        </div>
      </section>

      {/* 2. FOUR WAYS TO CHECK SUSPICIOUS CONTENT */}
      <section
        aria-labelledby="ways-heading"
        className="border-t border-slate-800/80 pt-14 sm:pt-16 space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-amber-400">
              Four Inspection Modes
            </p>
            <h2 id="ways-heading" className="text-2xl sm:text-3xl font-semibold text-slate-50 tracking-tight">
              Four ways to check suspicious content
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-sm">
            Select a channel to see what PAUSECHECK inspects—or jump straight into checking yours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Channel Selector List */}
          <div className="lg:col-span-5 divide-y divide-slate-800/80 border-y border-slate-800/80">
            {CATEGORIES.map((cat) => {
              const detail = CATEGORY_DETAILS[cat.id];
              const isSelected = cat.id === spotlightId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSpotlightId(cat.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left py-4 px-3 sm:px-4 transition-colors flex items-start gap-4 border-l-2 ${
                    isSelected
                      ? 'border-amber-500 bg-[#0E1422]'
                      : 'border-transparent hover:bg-[#0B101C]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs pt-1 shrink-0 ${
                      isSelected ? 'text-amber-400 font-semibold' : 'text-slate-500'
                    }`}
                  >
                    {detail.index}
                  </span>
                  <div className="min-w-0">
                    <h3
                      className={`font-semibold text-base ${
                        isSelected ? 'text-slate-50' : 'text-slate-200'
                      }`}
                    >
                      {detail.heading}
                    </h3>
                    <p className="text-sm text-slate-400 mt-0.5">{detail.scope}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Spotlight Inspection Preview */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0E1422] p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 shrink-0">
                  <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-amber-400 uppercase tracking-wider">
                    Mode {activeDetail.index}
                  </p>
                  <h3 className="text-xl font-semibold text-slate-50 mt-0.5">
                    {activeDetail.heading}
                  </h3>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                What PAUSECHECK looks for
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-slate-200">
                {activeDetail.checks.map((check) => (
                  <li key={check} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-2" aria-hidden="true" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 border-l-2 border-slate-700 pl-3.5">
              {activeDetail.note}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onSelectCategory(activeCat.id)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-amber-500/50 bg-amber-500/10 hover:bg-amber-500 hover:text-slate-950 text-amber-300 font-semibold text-sm transition-colors"
              >
                <span>Open {activeCat.shortTitle} Inspector</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW PAUSECHECK WORKS */}
      <section
        aria-labelledby="how-strip-heading"
        className="border-t border-slate-800/80 pt-14 sm:pt-16 space-y-10"
      >
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-amber-400">
            Process
          </p>
          <h2 id="how-strip-heading" className="text-2xl sm:text-3xl font-semibold text-slate-50 tracking-tight">
            How PAUSECHECK works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {[
            {
              num: '01',
              title: 'Paste or describe',
              body: 'Add the suspicious message, call notes, URL, or job offer. Remove personal passwords or account numbers first.',
            },
            {
              num: '02',
              title: 'Inspect evidence & tactics',
              body: 'PAUSECHECK flags urgency hooks, impersonation patterns, and verbatim phrases found directly in your input.',
            },
            {
              num: '03',
              title: 'Act calmly',
              body: 'Review plain-language recommendations alongside an honest note on what cannot be proven from text alone.',
            },
          ].map((step) => (
            <div key={step.num} className="border-t border-slate-800 pt-5 space-y-2.5">
              <span className="font-mono text-xs font-semibold text-amber-400">{step.num}</span>
              <h3 className="text-lg font-semibold text-slate-100">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TRUST, PRIVACY AND SAFETY PRINCIPLES */}
      <section
        aria-labelledby="principles-heading"
        className="border-t border-slate-800/80 pt-14 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      >
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-amber-400">
            Safety Principles
          </p>
          <h2 id="principles-heading" className="text-2xl sm:text-3xl font-semibold text-slate-50 tracking-tight">
            Honest signals over blind certainty.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            A good security tool never guesses silently or pretends to verify what it cannot see.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {[
            {
              title: 'Links are never opened',
              desc: 'URL checks inspect only the visible web address text and structure—never visiting the target page.',
            },
            {
              title: 'Verbatim phrase verification',
              desc: 'Every highlighted phrase is verified word-for-word against your submitted input.',
            },
            {
              title: 'Clear facts vs. AI inference',
              desc: 'Every report separates observed text evidence, AI pattern inference, and an uncertainty note.',
            },
            {
              title: 'No disguised demo outputs',
              desc: 'If the analysis server is offline, PAUSECHECK tells you directly—sample outputs are strictly opt-in.',
            },
          ].map((item) => (
            <div key={item.title} className="py-4 sm:py-5 space-y-1">
              <h3 className="font-semibold text-slate-100">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CLOSING CTA */}
      <section className="relative rounded-2xl border border-slate-800 bg-[#0D1320] px-6 py-10 sm:px-10 sm:py-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/60 to-transparent"
        />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-50 tracking-tight">
              Take ten seconds before you respond.
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Run a calm, structured check on any suspicious message, call transcript, URL, or offer.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartCheck}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-base shrink-0 transition-colors"
          >
            <span>Check Something</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
