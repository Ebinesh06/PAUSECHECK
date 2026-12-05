import React from 'react';

export default function UrlAnatomyPreview({ urlAnatomy }) {
  if (!urlAnatomy) return null;

  return (
    <div className="mt-4 border-l-2 border-amber-500 pl-4 py-1 space-y-2.5">
      <p className="text-xs font-medium text-amber-400">
        Offline URL breakdown (never visited)
      </p>

      {urlAnatomy.valid ? (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 text-xs">
            <div className="min-w-0">
              <span className="block text-slate-500">Protocol</span>
              <span className="font-mono text-slate-200 break-all">{urlAnatomy.protocol}</span>
            </div>
            <div className="min-w-0">
              <span className="block text-slate-500">Subdomains</span>
              <span className="font-mono text-slate-200 break-all">{urlAnatomy.subdomains}</span>
            </div>
            <div className="min-w-0">
              <span className="block text-amber-400">Actual Domain</span>
              <span className="font-mono font-semibold text-white break-all">
                {urlAnatomy.registrableDomain}
              </span>
            </div>
            <div className="min-w-0">
              <span className="block text-slate-500">Path</span>
              <span className="font-mono text-slate-300 break-all">{urlAnatomy.path || '/'}</span>
            </div>
          </div>

          {urlAnatomy.flags.length > 0 && (
            <ul className="list-disc pl-5 space-y-1 text-xs text-amber-300 pt-1">
              {urlAnatomy.flags.map((flag, idx) => (
                <li key={idx}>{flag}</li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <p className="text-xs text-slate-400">
          Could not parse as a standard URL. You can still submit it for text inspection.
        </p>
      )}
    </div>
  );
}
