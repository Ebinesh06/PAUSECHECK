import React, { useState, useEffect, useCallback } from 'react';
import { CATEGORIES } from './data/categories.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomeView from './components/HomeView.jsx';
import CheckView from './components/CheckView.jsx';
import HowItWorksView from './components/HowItWorksView.jsx';
import NotFoundView from './components/NotFoundView.jsx';

function resolveViewFromLocation() {
  const pathname = window.location.pathname || '/';
  if (pathname !== '/' && pathname !== '/index.html') {
    return '404';
  }
  const hash = (window.location.hash || '').replace(/^#\/?/, '').toLowerCase();
  if (!hash || hash === 'home' || hash === 'how-it-works') return 'home';
  if (hash === 'check' || hash === 'how') return hash;
  return '404';
}

export default function App() {
  const [activeView, setActiveView] = useState(() => resolveViewFromLocation());
  const [largeText, setLargeText] = useState(() => {
    try {
      return window.localStorage.getItem('pausecheck_large_text') === 'true';
    } catch {
      return false;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState('message');
  const [inputText, setInputText] = useState('');
  const [metadataValue, setMetadataValue] = useState(CATEGORIES[0].metadataOptions[0]);
  const [errorMessage, setErrorMessage] = useState('');
  const [resultPayload, setResultPayload] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle('text-large', largeText);
    try {
      window.localStorage.setItem('pausecheck_large_text', String(largeText));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [largeText]);

  useEffect(() => {
    const syncRoute = () => {
      setActiveView(resolveViewFromLocation());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigateTo = useCallback((viewId) => {
    if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
      window.history.pushState(null, '', viewId === 'home' ? '/' : `/#${viewId}`);
    } else {
      const targetHash = viewId === 'home' ? '#home' : `#${viewId}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }
    setActiveView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectCategory = useCallback(
    (catId, preset = null) => {
      const cat = CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];
      if (preset) {
        setSelectedCategory(cat.id);
        setInputText(preset.content);
        setMetadataValue(preset.metadata);
        setErrorMessage('');
        setResultPayload(null);
      } else if (cat.id !== selectedCategory) {
        setSelectedCategory(cat.id);
        setMetadataValue(cat.metadataOptions[0]);
        setInputText('');
        setErrorMessage('');
        setResultPayload(null);
      }
      navigateTo('check');
    },
    [selectedCategory, navigateTo]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#080B10] text-slate-200 selection:bg-amber-500/30 selection:text-amber-200">
      <Header
        activeView={activeView}
        selectedCategory={selectedCategory}
        onNavigate={navigateTo}
        onSelectCategory={handleSelectCategory}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 w-full focus:outline-none">
        {activeView === 'home' && (
          <HomeView
            onStartCheck={() => handleSelectCategory(selectedCategory)}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {activeView === 'check' && (
          <CheckView
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            inputText={inputText}
            setInputText={setInputText}
            metadataValue={metadataValue}
            setMetadataValue={setMetadataValue}
            resultPayload={resultPayload}
            setResultPayload={setResultPayload}
            errorMessage={errorMessage}
            setErrorMessage={setErrorMessage}
          />
        )}

        {activeView === 'how' && (
          <HowItWorksView onStartCheck={() => handleSelectCategory(selectedCategory)} />
        )}

        {activeView === '404' && <NotFoundView onGoHome={() => navigateTo('home')} />}
      </main>

      <Footer onNavigate={navigateTo} onSelectCategory={handleSelectCategory} />
    </div>
  );
}
