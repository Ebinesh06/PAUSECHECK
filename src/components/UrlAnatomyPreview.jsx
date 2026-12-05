import React from 'react';
import { Eye } from 'lucide-react';

export default function UrlAnatomyPreview({ urlAnatomy }) {
  if (!urlAnatomy) return null;

  return (
    <div className="rounded-xl border border-slate-800/90 bg-[#07090F]/90 p-4 text-sm space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium text-slate-200">
          <Eye className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
          <span>Offline URL Anatomy Readout</span>
        </div>
        <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
          Local · Zero Visits
        </span>
      </div>

      {urlAnatomy.valid ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-800/80 rounded-lg overflow-hidden border border-slate-800/80 text-xs sm:text-sm">
            <div className="bg-[#0B101C] p-3 min-w-0">
              <span className="text-slate-400 block text-[11px] font-mono uppercase tracking-wider">
                Protocol
              </span>
              <span className="font-mono font-semibold text-slate-100 break-all mt-0.5 block">
                {urlAnatomy.protocol}
              </span>
            </div>
            <div className="bg-[#0B101C] p-3 min-w-0">
              <span className="text-slate-400 block text-[11px] font-mono uppercase tracking-wider">
                Domain / Host
              </span>
              <span className="font-mono font-semibold text-amber-300 break-all mt-0.5 block">
                {urlAnatomy.hostname}
              </span>
            </div>
            <div className="bg-[#0B101C] p-3 min-w-0">
              <span className="text-slate-400 block text-[11px] font-mono uppercase tracking-wider">
                Path / Query
              </span>
              <span className="font-mono text-slate-200 break-all mt-0.5 block">
                {urlAnatomy.path || '/'}
              </span>
            </div>
          </div>

          {urlAnatomy.flags.length > 0 && (
            <ul className="space-y-1.5 text-amber-300 text-xs sm:text-sm pt-1">
              {urlAnatomy.flags.map((flag, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" aria-hidden="true" />
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p className="text-slate-400 text-sm">
          Could not parse as a standard web address. You can still submit it for text inspection.
        </p>
      )}
    </div>
  );
}
