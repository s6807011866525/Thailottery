import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ExternalNavModal } from './components/ExternalNavModal';
import { Home } from './pages/Home';
import { CheckGuide } from './pages/CheckGuide';
import { HistoryPage } from './pages/HistoryPage';
import { SchedulePage } from './pages/SchedulePage';
import { PrizesPage } from './pages/PrizesPage';
import { ClaimPrizePage } from './pages/ClaimPrizePage';
import { InstallPage } from './pages/InstallPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { SitemapView } from './pages/SitemapView';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [language, setLanguage] = useState<'th' | 'en'>('th');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [isAdModalOpen, setIsAdModalOpen] = useState<boolean>(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    setCurrentPath(window.location.pathname);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const triggerAdThenAction = (action: () => void) => {
    setPendingAction(() => action);
    setIsAdModalOpen(true);
  };

  const handleAdProceed = () => {
    setIsAdModalOpen(false);
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  };

  const navigateTo = (path: string) => {
    if (path === currentPath) return;
    triggerAdThenAction(() => {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const toggleLanguage = () => {
    triggerAdThenAction(() => {
      const nextLang = language === 'th' ? 'en' : 'th';
      setLanguage(nextLang);
      if (nextLang === 'en' && currentPath === '/') {
        navigateTo('/en');
      } else if (nextLang === 'th' && currentPath === '/en') {
        navigateTo('/');
      }
    });
  };

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const renderPage = () => {
    if (currentPath === '/sitemap.xml' || currentPath === '/robots.txt' || currentPath === '/ads.txt') {
      return <SitemapView path={currentPath} />;
    }
    if (currentPath === '/check') {
      return <CheckGuide language={language} />;
    }
    if (currentPath === '/history') {
      return <HistoryPage language={language} />;
    }
    if (currentPath === '/schedule') {
      return <SchedulePage language={language} />;
    }
    if (currentPath === '/prizes') {
      return <PrizesPage language={language} />;
    }
    if (currentPath === '/claim-prize') {
      return <ClaimPrizePage language={language} />;
    }
    if (currentPath === '/install') {
      return <InstallPage language={language} />;
    }
    if (currentPath === '/faq') {
      return <FaqPage language={language} />;
    }
    if (currentPath === '/admin') {
      return <AdminDashboard language={language} />;
    }
    if (['/privacy', '/terms', '/cookies', '/disclaimer', '/data-sources', '/about', '/contact'].includes(currentPath)) {
      return <LegalPage path={currentPath} language={language} />;
    }
    if (currentPath === '/en') {
      return <Home language="en" onNavigate={navigateTo} />;
    }
    return <Home language={language} onNavigate={navigateTo} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F4] dark:bg-slate-950 text-[#101B2D] dark:text-slate-100 font-sans transition-colors">
      <Header
        currentPath={currentPath}
        onNavigate={navigateTo}
        language={language}
        onToggleLanguage={toggleLanguage}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={navigateTo} language={language} />

      <ExternalNavModal
        isOpen={isAdModalOpen}
        onClose={handleAdProceed}
        destinationUrl="https://thethaiger.com/thai-lottery"
        language={language}
      />

      <OfflineIndicator />
    </div>
  );
}
