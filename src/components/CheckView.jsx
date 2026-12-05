import React, { useMemo, useRef, useEffect, useState } from 'react';
import {
  RotateCcw,
  RefreshCw,
  Info,
  ShieldCheck,
  FlaskConical,
  ServerCrash,
  ArrowRight,
} from 'lucide-react';
import { CATEGORIES, TEST_PRESETS } from '../data/categories.js';
import { inspectUrlLocally } from '../utils/urlInspector.js';
import { buildExplicitDemoResult } from '../utils/demoResults.js';
import { requestBackendAnalysis } from '../api/analyzeClient.js';
import UrlAnatomyPreview from './UrlAnatomyPreview.jsx';
import AnalysisResults from './AnalysisResults.jsx';

const MIN_CHARS = 5;
const MAX_CHARS = 8000;

export default function CheckView({
  selectedCategory,
  onSelectCategory,
  inputText,
  setInputText,
  metadataValue,
  setMetadataValue,
  resultPayload,
  setResultPayload,
  errorMessage,
  setErrorMessage,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [statusNotice, setStatusNotice] = useState('');

  const textareaRef = useRef(null);
  const errorBoxRef = useRef(null);
  const resultHeadingRef = useRef(null);

  const activeCategoryObj = useMemo(
    () => CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0],
    [selectedCategory]
  );

  const urlAnatomy = useMemo(
    () => (selectedCategory === 'link' ? inspectUrlLocally(inputText) : null),
    [selectedCategory, inputText]
  );

  useEffect(() => {
    setValidationError('');
    setStatusNotice('');
  }, [selectedCategory]);

  const handleTabClick = (catId) => {
    if (catId === selectedCategory) return;
    onSelectCategory(catId);
  };

  const handleApplyPreset = (preset) => {
    setInputText(preset.content);
    setMetadataValue(preset.metadata);
    setValidationError('');
    setErrorMessage('');
    setResultPayload(null);
    setStatusNotice(`Loaded "${preset.label}" example for ${activeCategoryObj.shortTitle}.`);
  };

  const handleReset = () => {
    setInputText('');
    setMetadataValue(activeCategoryObj.metadataOptions[0]);
    setValidationError('');
    setErrorMessage('');
    setResultPayload(null);
    setStatusNotice('Form cleared.');
    textareaRef.current?.focus();
  };

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    const trimmed = inputText.trim();

    if (trimmed.length < MIN_CHARS) {
      setValidationError(`Please enter at least ${MIN_CHARS} characters before analyzing.`);
      textareaRef.current?.focus();
      return;
    }

    if (trimmed.length > MAX_CHARS) {
      setValidationError(`Input exceeds the ${MAX_CHARS}-character limit. Please shorten it.`);
      textareaRef.current?.focus();
      return;
    }

    setValidationError('');
    setIsLoading(true);
    setErrorMessage('');
    setResultPayload(null);
    setStatusNotice('Analyzing your input…');

    try {
      const responseData = await requestBackendAnalysis({
        category: selectedCategory,
        content: trimmed,
        metadata: { context: metadataValue },
      });
      setResultPayload(responseData);
      setStatusNotice('Analysis complete. Review the security report below.');
      requestAnimationFrame(() => {
        resultHeadingRef.current?.focus();
      });
    } catch (err) {
      setErrorMessage(err.message || 'Unable to complete analysis. Please try again.');
      setStatusNotice('');
      requestAnimationFrame(() => {
        errorBoxRef.current?.focus();
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplicitDemoOptIn = () => {
    setValidationError('');
    setErrorMessage('');
    setResultPayload(buildExplicitDemoResult(selectedCategory, inputText));
    setStatusNotice('Showing sample demonstration output (not live AI).');
    requestAnimationFrame(() => {
      resultHeadingRef.current?.focus();
    });
  };

  const trimmedLength = inputText.trim().length;

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-pc-fade-up">
      {/* Workbench Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400">
            Inspection Workbench
          </p>
          <h1 id="category-form-heading" className="text-2xl sm:text-3xl font-semibold text-slate-50 tracking-tight">
            {activeCategoryObj.title}
          </h1>
          <p className="text-sm text-slate-400">{activeCategoryObj.tagline}</p>
        </div>

        {(inputText || resultPayload || errorMessage) && (
          <button
            type="button"
            onClick={handleReset}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-amber-300 px-3.5 py-2 rounded-lg border border-slate-800 bg-[#0E1422] hover:border-slate-600 transition-colors"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Category Instrument Selector */}
      <div
        role="tablist"
        aria-label="Scam check categories"
        className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-[#0B101B] border border-slate-800/90"
      >
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const active = cat.id === selectedCategory;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleTabClick(cat.id)}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                active
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/70 font-medium'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{cat.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Inspection Console Panel */}
      <section
        aria-labelledby="category-form-heading"
        className="relative rounded-2xl border border-slate-800/90 bg-[#0E1422] overflow-hidden"
      >
        {/* Subtle top amber horizon */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-amber-500/45 to-transparent"
        />

        {/* Subtle scanning beam during live analysis */}
        {isLoading && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-amber-500/15 to-transparent animate-pc-scan"
          />
        )}

        <div className="p-5 sm:p-8 space-y-6">
          {/* Category-specific honesty notices */}
          {selectedCategory === 'call' && (
            <div className="border-l-2 border-amber-500 pl-3.5 py-0.5 text-sm text-slate-300 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-slate-100">Text-only transcript inspection:</strong>{' '}
                Evaluates the words and pressure tactics you type. Does not analyze audio or detect
                AI-cloned voices.
              </p>
            </div>
          )}

          {selectedCategory === 'link' && (
            <div className="border-l-2 border-amber-500 pl-3.5 py-0.5 text-sm text-slate-300 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-slate-100">Zero-visit guarantee:</strong> PAUSECHECK never
                opens or visits submitted links. Only the visible address text is inspected.
              </p>
            </div>
          )}

          {/* Labelled Test Presets (All 12 Preserved) */}
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Load a labelled example
            </p>
            <div className="flex flex-wrap gap-2">
              {(TEST_PRESETS[selectedCategory] || []).map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-slate-700/80 bg-[#07090F] hover:border-amber-500/60 hover:text-amber-300 text-slate-200 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleAnalyze} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="metadata-select"
                className="block text-sm font-medium text-slate-200 mb-1.5"
              >
                {activeCategoryObj.metadataLabel}
              </label>
              <select
                id="metadata-select"
                value={metadataValue}
                onChange={(e) => setMetadataValue(e.target.value)}
                className="w-full sm:w-72 rounded-xl border border-slate-700 bg-[#07090F] px-3.5 py-2.5 text-slate-100 focus:border-amber-500"
              >
                {activeCategoryObj.metadataOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label htmlFor="content-input" className="block text-sm font-medium text-slate-200">
                  Content to inspect
                </label>
                <span
                  className={`text-xs font-mono ${
                    trimmedLength > MAX_CHARS ? 'text-red-400' : 'text-slate-400'
                  }`}
                >
                  {trimmedLength} / {MAX_CHARS}
                </span>
              </div>

              <textarea
                ref={textareaRef}
                id="content-input"
                rows={selectedCategory === 'link' ? 3 : 6}
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  if (validationError) setValidationError('');
                }}
                aria-invalid={Boolean(validationError)}
                aria-describedby={validationError ? 'content-validation-error' : undefined}
                placeholder={activeCategoryObj.placeholder}
                className="w-full rounded-xl border border-slate-700 bg-[#07090F] px-4 py-3.5 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 leading-relaxed"
              />

              {validationError && (
                <p
                  id="content-validation-error"
                  role="alert"
                  className="mt-2 text-sm text-red-400 font-medium"
                >
                  {validationError}
                </p>
              )}
            </div>

            {/* Offline Static URL Anatomy Readout */}
            {selectedCategory === 'link' && <UrlAnatomyPreview urlAnatomy={urlAnatomy} />}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2 border-t border-slate-800/70">
              <p className="text-xs text-slate-400">
                Remove personal passwords or account numbers before submitting.
              </p>
              <button
                type="submit"
                disabled={isLoading}
                aria-busy={isLoading}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-400 disabled:cursor-not-allowed text-slate-950 font-semibold transition-colors shrink-0"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                    <span>Inspecting…</span>
                  </>
                ) : (
                  <>
                    <span>Analyze Now</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Screen reader status announcements */}
      <div aria-live="polite" className="sr-only">
        {statusNotice}
      </div>

      {/* Honest Error Panel with Retry & Explicit Demo Opt-In */}
      {errorMessage && (
        <section
          ref={errorBoxRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border border-red-500/40 bg-red-500/10 p-5 sm:p-6 space-y-4 focus:outline-none"
        >
          <div className="flex items-start gap-3">
            <ServerCrash className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 min-w-0">
              <h2 className="font-semibold text-red-200">Analysis Unavailable</h2>
              <p className="text-sm text-red-100/90 break-words">{errorMessage}</p>
              <p className="text-xs text-red-200/80">
                PAUSECHECK never displays fake AI results when the backend cannot be reached.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleAnalyze}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-colors"
            >
              <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Retry Analysis</span>
            </button>

            <button
              type="button"
              onClick={handleExplicitDemoOptIn}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E1422] hover:bg-[#141D30] text-amber-300 border border-amber-500/40 font-medium text-sm transition-colors"
            >
              <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View Sample Demonstration Output (Not Live AI)</span>
            </button>
          </div>
        </section>
      )}

      {/* Structured Security Report */}
      <AnalysisResults resultPayload={resultPayload} headingRef={resultHeadingRef} />
    </div>
  );
}
