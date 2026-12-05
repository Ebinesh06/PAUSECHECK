import React, { useMemo, useRef, useEffect, useState } from 'react';
import { ArrowRight, RotateCcw, RefreshCw, FlaskConical, ServerCrash } from 'lucide-react';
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
    setStatusNotice(`Loaded "${preset.title}" (${preset.label}) example.`);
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
      setStatusNotice('Analysis complete. Review the report below.');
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
    <div className="animate-view-enter mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="max-w-2xl">
        <h1 id="workbench-heading" className="text-2xl sm:text-3xl font-semibold text-slate-50">
          Inspection Workbench
        </h1>
        <p className="mt-2 text-slate-400">
          Choose a channel, paste what you received or load a sample scenario, and run a live
          scam-pattern check.
        </p>
      </div>

      {/* 4 Category Underline Tabs */}
      <div
        role="tablist"
        aria-label="Analysis categories"
        className="mt-8 flex flex-wrap gap-6 border-b border-slate-800"
      >
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleTabClick(cat.id)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                isSelected
                  ? 'border-amber-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Category-Specific Honesty Notices */}
      {selectedCategory === 'call' && (
        <p className="mt-5 text-sm text-slate-300 border-l-2 border-amber-500 pl-4">
          <strong className="text-slate-100">Transcript-only check:</strong> Evaluates typed notes
          or call transcripts for coercive scripts. Does not analyze audio or detect AI-cloned
          voices.
        </p>
      )}

      {selectedCategory === 'link' && (
        <p className="mt-5 text-sm text-slate-300 border-l-2 border-amber-500 pl-4">
          <strong className="text-slate-100">Zero-visit guarantee:</strong> PAUSECHECK never opens,
          fetches, or visits submitted links. Only the visible URL text and structure are inspected.
        </p>
      )}

      {/* Labelled Test Presets (All 12 Preserved) */}
      <div className="mt-6">
        <p className="text-xs font-medium text-slate-400 mb-2.5">Or try a realistic example:</p>
        <div className="flex flex-wrap gap-2.5">
          {(TEST_PRESETS[selectedCategory] || []).map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              className="rounded-lg border border-slate-800 bg-[#0E131B] px-3.5 py-2 text-left text-xs text-slate-300 transition-colors hover:border-amber-500/50 hover:text-white"
            >
              <span className="font-medium text-slate-100">{preset.title}</span>
              <span className="ml-2 text-slate-400">({preset.label})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Inspection Input Form */}
      <form onSubmit={handleAnalyze} noValidate className="mt-6">
        <div className="flex items-center justify-between gap-2">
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
          rows={selectedCategory === 'link' ? 3 : 5}
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            if (validationError) setValidationError('');
          }}
          aria-invalid={Boolean(validationError)}
          aria-describedby={validationError ? 'content-validation-error' : undefined}
          placeholder={activeCategoryObj.placeholder}
          className="mt-2.5 w-full rounded-xl border border-slate-800 bg-[#0E131B] p-4 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-500/60 focus:outline-none focus:ring-1 focus:ring-amber-500/40"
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

        {/* Offline Zero-Visit URL Anatomy Preview */}
        {selectedCategory === 'link' && <UrlAnatomyPreview urlAnatomy={urlAnatomy} />}

        {/* Context Selector & Action Buttons */}
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-xs">
            <label
              htmlFor="metadata-select"
              className="block text-xs font-medium text-slate-400 mb-1.5"
            >
              {activeCategoryObj.metadataLabel}
            </label>
            <select
              id="metadata-select"
              value={metadataValue}
              onChange={(e) => setMetadataValue(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-[#0E131B] px-3.5 py-2.5 text-sm text-slate-200 focus:border-amber-500/60 focus:outline-none"
            >
              {activeCategoryObj.metadataOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Clear</span>
            </button>
            <button
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
              className="cta-sheen inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Analyzing…</span>
                </>
              ) : (
                <>
                  <span>Analyze Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Screen reader announcements */}
      <div aria-live="polite" className="sr-only">
        {statusNotice}
      </div>

      {/* Honest Error Panel with Retry & Explicit Demo Opt-In */}
      {errorMessage && (
        <section
          ref={errorBoxRef}
          tabIndex={-1}
          role="alert"
          className="mt-8 rounded-2xl border border-red-500/40 bg-red-500/10 p-5 sm:p-6 space-y-4 focus:outline-none"
        >
          <div className="flex items-start gap-3">
            <ServerCrash className="h-5 w-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 min-w-0">
              <h2 className="font-semibold text-red-200">Backend Analysis Unavailable</h2>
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
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Retry Analysis</span>
            </button>
            <button
              type="button"
              onClick={handleExplicitDemoOptIn}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-[#0E131B] hover:bg-[#141B26] px-4 py-2.5 text-sm font-medium text-amber-300 transition-colors"
            >
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              <span>View Sample Demonstration Output (Not Live AI)</span>
            </button>
          </div>
        </section>
      )}

      {/* Real Backend Security Report */}
      <AnalysisResults resultPayload={resultPayload} headingRef={resultHeadingRef} />
    </div>
  );
}
