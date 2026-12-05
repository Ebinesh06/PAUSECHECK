import React from 'react';
import { ExternalLink } from 'lucide-react';
import { CATEGORIES } from '../data/categories.js';
import PauseCheckLogo from './PauseCheckLogo.jsx';

export default function Footer({ onNavigate, onSelectCategory }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-transparent border-t border-white/[0.06] py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Brand & Tagline */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group text-left focus:outline-none"
          >
            <div className="flex items-center gap-2 text-sm font-semibold tracking-[0.12em] text-slate-400 transition-colors duration-300 group-hover:text-white">
              <PauseCheckLogo className="h-5 w-5 text-slate-500 transition-colors duration-300 group-hover:text-white shrink-0" />
              <span>PAUSECHECK</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 transition-colors duration-300 group-hover:text-white">
              © {year} PAUSECHECK — Stop. Check. Stay Safe.
            </p>
          </button>

          {/* Quick Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-slate-500 transition-colors duration-300 hover:text-white"
            >
              Overview
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="text-slate-500 transition-colors duration-300 hover:text-white"
              >
                {cat.shortTitle}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('how')}
              className="text-slate-500 transition-colors duration-300 hover:text-white"
            >
              Methodology
            </button>
          </nav>
        </div>

        {/* Blended Helpline Row */}
        <div className="flex flex-col gap-3 border-t border-white/[0.05] pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
          <p className="transition-colors duration-300 hover:text-white">
            India National Cyber Crime Helpline:{' '}
            <a
              href="tel:1930"
              className="font-medium text-slate-400 transition-colors duration-300 hover:text-white"
            >
              1930
            </a>{' '}
            · Report online at{' '}
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-slate-400 underline underline-offset-4 decoration-slate-700 transition-colors duration-300 hover:text-white hover:decoration-white"
            >
              <span>cybercrime.gov.in</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </p>
          <p className="transition-colors duration-300 hover:text-white">
            Submitted links are never visited or opened.
          </p>
        </div>
      </div>
    </footer>
  );
}
