import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, HERO_EVIDENCE_SAMPLES, PHOTO_ASSETS } from '../data/categories.js';
import BlendedPhoto from './BlendedPhoto.jsx';
import AccordionItem from './AccordionItem.jsx';

export default function HomeView({ onStartCheck, onSelectCategory }) {
  const [heroSampleId, setHeroSampleId] = useState('message');
  const [openPrinciple, setOpenPrinciple] = useState('zero-visit');

  const activeHeroSample =
    HERO_EVIDENCE_SAMPLES.find((s) => s.id === heroSampleId) || HERO_EVIDENCE_SAMPLES[0];

  return (
    <div className="animate-view-enter">
      {/* HERO SECTION */}
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-24 sm:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Hero Left */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-amber-400 mb-4">
              Free Scam Inspector for Messages, Calls, Links &amp; Offers
            </p>

            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-slate-50 leading-[1.08]">
              Pause before you trust.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg">
              Paste a suspicious bank SMS, customs call script, web link, or Telegram job offer.
              PAUSECHECK highlights the exact phrases used to rush you—before you click or pay.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onStartCheck}
                className="cta-sheen inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-amber-400"
              >
                <span>Check Something Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#how-it-works"
                className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
              >
                See how it works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-slate-800/80 pt-6 text-xs text-slate-400">
              <span>Zero links visited</span>
              <span>No login or phone number</span>
              <span>India 1930 helpline built in</span>
            </div>
          </div>

          {/* Hero Right — Blended Photography + Inline Evidence Preview */}
          <div className="lg:col-span-6">
            <div className="relative">
              <BlendedPhoto
                src={activeHeroSample.photo.url}
                alt={activeHeroSample.photo.alt}
                fallbackGradient={activeHeroSample.photo.fallbackGradient}
                className="aspect-[16/11] w-full rounded-2xl"
              />

              <div className="relative -mt-20 px-2 sm:px-4">
                <div
                  className="flex items-center gap-5 border-b border-slate-800 pb-2.5 text-xs font-medium"
                  role="tablist"
                  aria-label="Example scam channels"
                >
                  {HERO_EVIDENCE_SAMPLES.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      role="tab"
                      aria-selected={heroSampleId === sample.id}
                      onClick={() => setHeroSampleId(sample.id)}
                      className={`transition-colors ${
                        heroSampleId === sample.id
                          ? 'text-amber-400'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {sample.tab}
                    </button>
                  ))}
                </div>

                <div className="pt-4 space-y-3">
                  <p className="text-sm text-slate-200 leading-relaxed break-words">
                    {activeHeroSample.snippet}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-slate-400 break-words">
                      Matched phrase:{' '}
                      <span className="font-mono text-amber-400">
                        “{activeHeroSample.flaggedPhrase}”
                      </span>{' '}
                      — {activeHeroSample.finding}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectCategory(activeHeroSample.id, activeHeroSample.preset)
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-amber-400 hover:text-amber-300 shrink-0"
                    >
                      <span>Test this example</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 INSPECTION CHANNELS */}
      <section className="border-t border-slate-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-50">
            What you can check
          </h2>
          <p className="mt-2 text-slate-400 max-w-xl">
            Pick the channel that reached you to open tailored checks and sample scenarios.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="group text-left border-t border-slate-800 pt-5 transition-colors hover:border-amber-500/60 focus:outline-none"
              >
                <h3 className="text-base font-semibold text-slate-100 group-hover:text-white">
                  {cat.label}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{cat.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-amber-400 group-hover:text-amber-300">
                  <span>Open check</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GROUPED HOW IT WORKS, EVIDENCE & PRIVACY */}
      <section id="how-it-works" className="border-t border-slate-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <BlendedPhoto
                src={PHOTO_ASSETS.editorialPause.url}
                alt={PHOTO_ASSETS.editorialPause.alt}
                fallbackGradient={PHOTO_ASSETS.editorialPause.fallbackGradient}
                className="aspect-[4/3] w-full rounded-2xl"
              />
              <p className="mt-3 text-sm text-slate-400">
                A calm two-minute pause is often the strongest defence against urgency.
              </p>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-50">
                How PAUSECHECK works—and where it draws the line
              </h2>
              <p className="mt-3 text-slate-400 leading-relaxed">
                Every check separates what is literally in your text from broader scam patterns,
                without visiting suspicious links or asking for personal details.
              </p>

              <div className="mt-8 border-t border-slate-800/80">
                <AccordionItem
                  title="Zero-visit URL inspection"
                  subtitle="Links are parsed locally in your browser"
                  controlsId="home-principle-zero-visit"
                  isOpen={openPrinciple === 'zero-visit'}
                  onToggle={() =>
                    setOpenPrinciple(openPrinciple === 'zero-visit' ? '' : 'zero-visit')
                  }
                >
                  <p className="text-sm text-slate-300">
                    PAUSECHECK separates the protocol, subdomains, and true registrable domain
                    offline. It never opens, loads, or pings a suspicious website.
                  </p>
                </AccordionItem>

                <AccordionItem
                  title="Verbatim evidence before interpretation"
                  subtitle="No hidden black-box warnings"
                  controlsId="home-principle-evidence"
                  isOpen={openPrinciple === 'evidence'}
                  onToggle={() =>
                    setOpenPrinciple(openPrinciple === 'evidence' ? '' : 'evidence')
                  }
                >
                  <p className="text-sm text-slate-300">
                    Every flagged phrase is verified word-for-word against what you pasted—such as
                    an account-freeze deadline or an upfront deposit request—so you can judge the
                    evidence yourself.
                  </p>
                </AccordionItem>

                <AccordionItem
                  title="Honest about scope & limits"
                  subtitle="What text-only checks cannot verify"
                  controlsId="home-principle-limits"
                  isOpen={openPrinciple === 'limits'}
                  onToggle={() => setOpenPrinciple(openPrinciple === 'limits' ? '' : 'limits')}
                >
                  <p className="text-sm text-slate-300">
                    Call checks analyze typed transcripts only—not audio or cloned voices. Always
                    confirm urgent requests independently through an official phone number you
                    already trust.
                  </p>
                </AccordionItem>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="border-t border-slate-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-50">
              Got a message, call, or link that feels off?
            </h2>
            <p className="mt-2 text-slate-400">
              Paste it into the Inspection Workbench or try any of the 12 realistic examples.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartCheck}
            className="cta-sheen inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-amber-400"
          >
            <span>Open Workbench</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
