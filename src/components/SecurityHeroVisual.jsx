import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const SCAN_PREVIEWS = [
  {
    id: 'message',
    label: 'Message',
    sample: '"Your bank KYC expires in 2 hours. Confirm 6-digit OTP now."',
    riskLabel: 'High Risk',
    riskScore: 92,
    signals: ['Deadline pressure', 'OTP request', 'Account threat'],
  },
  {
    id: 'call',
    label: 'Call',
    sample: '"Stay on video call for digital arrest. Do not tell your family."',
    riskLabel: 'High Risk',
    riskScore: 96,
    signals: ['Fake authority', 'Secrecy demand', 'Coerced transfer'],
  },
  {
    id: 'link',
    label: 'Link',
    sample: 'http://sbi-online.kyc-urgent-verify.xyz/login',
    riskLabel: 'High Risk',
    riskScore: 94,
    signals: ['Brand spoof subdomain', 'Risky .xyz TLD', 'Unencrypted HTTP'],
  },
  {
    id: 'job',
    label: 'Job & Invest',
    sample: '"Earn ₹5,000 daily liking videos. Pay ₹2,000 refundable fee."',
    riskLabel: 'High Risk',
    riskScore: 91,
    signals: ['Upfront fee', 'Guaranteed return', 'Off-platform hiring'],
  },
];

export default function SecurityHeroVisual({ onInspectCategory }) {
  const [activeId, setActiveId] = useState('message');
  const active = SCAN_PREVIEWS.find((item) => item.id === activeId) || SCAN_PREVIEWS[0];

  return (
    <div className="relative perspective-stage py-4 sm:py-6">
      {/* Controlled ambient amber glow behind the 3D security object */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-90"
        style={{
          background:
            'radial-gradient(circle at 58% 36%, rgba(245, 158, 11, 0.16) 0%, rgba(245, 158, 11, 0.04) 38%, transparent 70%)',
        }}
      />

      {/* Architectural backdrop stage */}
      <div className="relative rounded-2xl border border-slate-800/80 bg-[#0A0F1A]/90 bg-grid-architectural p-5 sm:p-7 overflow-hidden shadow-2xl">
        {/* Top subtle telemetry bar (honest state, no fake metrics) */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-4 border-b border-slate-800/80">
          <span className="inline-flex items-center gap-2 text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" aria-hidden="true" />
            PAUSECHECK INSPECTION ENGINE
          </span>
          <span className="text-amber-400/90">ZERO-VISIT MODE</span>
        </div>

        {/* 3D Layered Security Object */}
        <div className="relative flex items-center justify-center py-6 sm:py-8">
          {/* Outer rotating calibration ring */}
          <div
            aria-hidden="true"
            className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full border border-dashed border-amber-500/25 animate-pc-orbit"
          />
          <div
            aria-hidden="true"
            className="absolute w-40 h-40 sm:w-44 sm:h-44 rounded-full border border-slate-700/60"
          />

          {/* Floating 3D Shield Prism Assembly */}
          <div className="relative preserve-3d animate-pc-float w-40 h-44 sm:w-44 sm:h-48 flex items-center justify-center">
            {/* Rear depth plate */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-2xl border border-amber-500/20 bg-amber-500/5 blur-[1px]"
              style={{ transform: 'translateZ(-22px) scale(0.95)' }}
            />

            {/* Architectural geometric shield + pause core */}
            <svg
              viewBox="0 0 180 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="pc-shell" x1="20" y1="12" x2="160" y2="188" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1A2438" />
                  <stop offset="55%" stopColor="#0E1524" />
                  <stop offset="100%" stopColor="#080C15" />
                </linearGradient>
                <linearGradient id="pc-edge" x1="90" y1="10" x2="90" y2="190" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#334155" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="pc-core" x1="90" y1="50" x2="90" y2="145" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FBBF24" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>
              </defs>

              {/* Outer chamfered armor shell */}
              <path
                d="M90 12L158 38V98C158 142.5 129 175.8 90 188C51 175.8 22 142.5 22 98V38L90 12Z"
                fill="url(#pc-shell)"
                stroke="url(#pc-edge)"
                strokeWidth="2"
              />
              {/* Inner recessed facet */}
              <path
                d="M90 27L143 47.5V97C143 133.5 120.5 160.8 90 171.5C59.5 160.8 37 133.5 37 97V47.5L90 27Z"
                fill="#0A101D"
                stroke="#1E293B"
                strokeWidth="1.5"
              />
              {/* Precision structural crosshairs */}
              <line x1="90" y1="27" x2="90" y2="48" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.5" />
              <line x1="90" y1="150" x2="90" y2="171" stroke="#334155" strokeWidth="1.5" />
              <line x1="37" y1="97" x2="54" y2="97" stroke="#334155" strokeWidth="1.5" />
              <line x1="126" y1="97" x2="143" y2="97" stroke="#334155" strokeWidth="1.5" />

              {/* Amber pause core bars */}
              <rect x="69" y="72" width="14" height="50" rx="4" fill="url(#pc-core)" />
              <rect x="97" y="72" width="14" height="50" rx="4" fill="url(#pc-core)" />
            </svg>
          </div>
        </div>

        {/* Integrated Interactive Signal Scanner Panel */}
        <div className="relative rounded-xl border border-slate-700/70 glass-panel p-4 space-y-3 overflow-hidden">
          {/* Subtle vertical scan line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-amber-500/15 to-transparent animate-pc-scan"
          />

          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Preview scam check modes">
              {SCAN_PREVIEWS.map((item) => {
                const selected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(item.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      selected
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] font-mono font-semibold text-amber-400">
              {active.riskLabel} · {active.riskScore}/100
            </span>
          </div>

          <p className="relative font-mono text-xs text-slate-200 bg-[#07090F]/80 border border-slate-800 rounded-lg px-3 py-2 break-all sm:break-words">
            {active.sample}
          </p>

          <div className="relative flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-300">
              {active.signals.map((sig) => (
                <span key={sig} className="inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
                  <span>{sig}</span>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onInspectCategory(active.id)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors shrink-0"
            >
              <span>Inspect {active.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
