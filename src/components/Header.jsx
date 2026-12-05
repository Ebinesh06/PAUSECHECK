import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import PauseCheckLogo from './PauseCheckLogo.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'check', label: 'Check Now' },
  { id: 'how', label: 'How It Works' },
];

export default function Header({ activeView, onNavigate, largeText, onToggleLargeText }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeView]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (viewId) => {
    setMobileMenuOpen(false);
    onNavigate(viewId);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#07090F]/90 backdrop-blur-md border-b border-slate-800/70">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-amber-500 focus:text-slate-950 focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
      >
        Skip to main content
      </a>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          aria-label="PAUSECHECK — Return to home"
          className="flex items-center gap-3 text-left rounded-lg py-1 pr-2 min-w-0 group"
        >
          <PauseCheckLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 transition-transform group-hover:scale-[1.03]" />
          <span className="min-w-0">
            <span className="block font-semibold tracking-tight text-slate-50 text-base sm:text-lg leading-none">
              PAUSECHECK
            </span>
            <span className="block text-[11px] text-amber-400/90 font-medium mt-1 truncate">
              Stop. Check. Stay Safe.
            </span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden sm:flex items-center gap-1">
          <nav className="flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isCurrent
                      ? 'text-amber-400 bg-slate-900/90'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            aria-label={largeText ? 'Use standard text size' : 'Increase text size'}
            title={largeText ? 'Standard text size' : 'Larger, easier-to-read text'}
            className={`ml-3 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              largeText
                ? 'bg-amber-500 text-slate-950 border-amber-500'
                : 'bg-transparent text-slate-200 border-slate-700 hover:border-slate-500 hover:bg-slate-900/70'
            }`}
          >
            A+
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            aria-label={largeText ? 'Use standard text size' : 'Increase text size'}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              largeText
                ? 'bg-amber-500 text-slate-950 border-amber-500'
                : 'bg-transparent text-slate-200 border-slate-700 hover:bg-slate-900/70'
            }`}
          >
            A+
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-900/80 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="sm:hidden border-t border-slate-800 bg-[#0A0F1A] px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isCurrent
                    ? 'bg-slate-900 text-amber-400'
                    : 'text-slate-200 hover:bg-slate-900/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
