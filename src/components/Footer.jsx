import React from 'react';

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-400">
        <div>
          <p className="font-semibold text-slate-200 tracking-tight">PAUSECHECK</p>
          <p className="text-xs text-slate-500 mt-0.5">
            © {year} PAUSECHECK · Stop. Check. Stay Safe. Submitted links are never visited.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-5 text-xs sm:text-sm" aria-label="Footer navigation">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-slate-400 hover:text-amber-400 transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('check')}
            className="text-slate-400 hover:text-amber-400 transition-colors"
          >
            Check Now
          </button>
          <button
            type="button"
            onClick={() => onNavigate('how')}
            className="text-slate-400 hover:text-amber-400 transition-colors"
          >
            How It Works
          </button>
        </nav>
      </div>
    </footer>
  );
}
