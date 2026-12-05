import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories.js';
import PauseCheckLogo from './PauseCheckLogo.jsx';

export default function Header({
  activeView,
  selectedCategory,
  onNavigate,
  onSelectCategory,
  largeText,
  onToggleLargeText,
}) {
  const [inspectMenuOpen, setInspectMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileInspectOpen, setMobileInspectOpen] = useState(false);
  const inspectDropdownRef = useRef(null);

  useEffect(() => {
    setInspectMenuOpen(false);
    setMobileMenuOpen(false);
  }, [activeView]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (inspectDropdownRef.current && !inspectDropdownRef.current.contains(event.target)) {
        setInspectMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setInspectMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCategoryJump = (catId) => {
    setInspectMenuOpen(false);
    setMobileMenuOpen(false);
    onSelectCategory(catId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#080B10]/80 backdrop-blur-md border-b border-white/[0.06]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-amber-500 focus:text-slate-950 focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Brand Wordmark (doubles as Home) */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            setInspectMenuOpen(false);
            onNavigate('home');
          }}
          aria-label="PAUSECHECK — Return to home"
          aria-current={activeView === 'home' ? 'page' : undefined}
          className="group flex items-center gap-2.5 text-left text-slate-200 transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 rounded-lg"
        >
          <PauseCheckLogo className="h-5 w-5 text-amber-400 transition-colors duration-200 group-hover:text-white shrink-0" />
          <span className="text-sm font-semibold tracking-wider text-slate-100 transition-colors duration-200 group-hover:text-white">
            PAUSECHECK
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          <div
            ref={inspectDropdownRef}
            className="relative"
            onMouseEnter={() => setInspectMenuOpen(true)}
            onMouseLeave={() => setInspectMenuOpen(false)}
          >
            <button
              type="button"
              aria-expanded={inspectMenuOpen}
              aria-haspopup="menu"
              onClick={() => setInspectMenuOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 hover:text-white focus:outline-none ${
                activeView === 'check' || inspectMenuOpen ? 'text-white' : 'text-slate-400'
              }`}
            >
              <span>Inspect</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  inspectMenuOpen ? 'rotate-180 text-white' : 'text-slate-500'
                }`}
              />
            </button>

            <div
              className={`absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 transition-all duration-200 ${
                inspectMenuOpen
                  ? 'pointer-events-auto opacity-100 translate-y-0'
                  : 'pointer-events-none opacity-0 -translate-y-1'
              }`}
            >
              <div
                role="menu"
                className="rounded-xl bg-[#0D1118]/95 backdrop-blur-xl border border-white/10 p-1.5 shadow-2xl shadow-black/70"
              >
                {CATEGORIES.map((cat) => {
                  const isCurrent = activeView === 'check' && selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      role="menuitem"
                      type="button"
                      onClick={() => handleCategoryJump(cat.id)}
                      className={`block w-full rounded-lg px-3 py-2.5 text-left transition-colors duration-150 hover:bg-white/[0.05] ${
                        isCurrent ? 'bg-white/[0.04] text-white' : 'text-slate-300'
                      }`}
                    >
                      <span className="block text-sm font-medium text-slate-100">{cat.label}</span>
                      <span className="block text-xs text-slate-400">{cat.navSubtitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setInspectMenuOpen(false);
              onNavigate('how');
            }}
            aria-current={activeView === 'how' ? 'page' : undefined}
            className={`text-sm font-medium transition-colors duration-200 hover:text-white ${
              activeView === 'how' ? 'text-white' : 'text-slate-400'
            }`}
          >
            Methodology
          </button>

          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            aria-label={largeText ? 'Use standard text size' : 'Increase text size'}
            title="Toggle larger text for easier reading"
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors duration-200 ${
              largeText ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            A+
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden shrink-0">
          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            aria-label={largeText ? 'Use standard text size' : 'Increase text size'}
            title="Toggle larger text"
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors duration-200 ${
              largeText ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            A+
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="rounded-lg p-2 text-slate-400 transition-colors duration-200 hover:text-white"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.06] bg-[#080B10]/95 backdrop-blur-xl px-5 py-4 space-y-2"
        >
          <div>
            <button
              type="button"
              onClick={() => setMobileInspectOpen((prev) => !prev)}
              aria-expanded={mobileInspectOpen}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              <span>Inspect</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-200 ${
                  mobileInspectOpen ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>
            {mobileInspectOpen && (
              <div className="mt-1 space-y-1 pl-4 border-l border-white/10 ml-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryJump(cat.id)}
                    className="block w-full rounded-lg px-3 py-2 text-left text-sm text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  >
                    <span className="block font-medium">{cat.label}</span>
                    <span className="block text-xs text-slate-400">{cat.navSubtitle}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('how');
            }}
            aria-current={activeView === 'how' ? 'page' : undefined}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors hover:text-white ${
              activeView === 'how' ? 'text-white' : 'text-slate-300'
            }`}
          >
            Methodology
          </button>
        </nav>
      )}
    </header>
  );
}
