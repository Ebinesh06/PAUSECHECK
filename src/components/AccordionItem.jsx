import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function AccordionItem({ title, subtitle, isOpen, onToggle, controlsId, children }) {
  return (
    <div className="border-b border-slate-800/80 last:border-b-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={controlsId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-white focus:outline-none"
      >
        <div className="min-w-0">
          <span className="block text-sm font-medium text-slate-100">{title}</span>
          {subtitle && <span className="block text-xs text-slate-400 mt-0.5">{subtitle}</span>}
        </div>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-amber-400' : ''
          }`}
        />
      </button>
      <div
        id={controlsId}
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <div className="pb-5 text-slate-300 leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
