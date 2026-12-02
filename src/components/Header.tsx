import React from 'react';
import { Globe, Moon, Sun, Shield } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  language: 'th' | 'en';
  onToggleLanguage: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  language,
  onToggleLanguage,
  darkMode,
  onToggleDarkMode,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        
        {/* Zone 1: Brand title */}
        <div
          onClick={() => onNavigate(language === 'en' ? '/en' : '/')}
          className="flex items-center gap-3 cursor-pointer shrink-0 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-royal-emerald to-jade-green flex items-center justify-center text-luxury-gold shadow-md font-bold text-lg group-hover:scale-105 transition">
            🪷
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white block leading-tight">
              ThaiLotteryCheck
            </span>
            <span className="text-[11px] font-medium text-jade-green dark:text-emerald-400">
              {language === 'th' ? 'ตรวจหวยออนไลน์ 100%' : 'Online Lottery Portal'}
            </span>
          </div>
        </div>

        {/* Zone 2: Nav links (4-5 single-line links) */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <button
            onClick={() => onNavigate(language === 'en' ? '/en' : '/')}
            className={`hover:text-royal-emerald dark:hover:text-luxury-gold transition whitespace-nowrap shrink-0 ${
              currentPath === '/' || currentPath === '/en' ? 'text-royal-emerald dark:text-luxury-gold font-semibold' : ''
            }`}
          >
            {language === 'th' ? 'หน้าแรก' : 'Home'}
          </button>
          <button
            onClick={() => onNavigate('/check')}
            className={`hover:text-royal-emerald dark:hover:text-luxury-gold transition whitespace-nowrap shrink-0 ${
              currentPath === '/check' ? 'text-royal-emerald dark:text-luxury-gold font-semibold' : ''
            }`}
          >
            {language === 'th' ? 'ตรวจหวยออนไลน์' : 'Check Lottery'}
          </button>
          <button
            onClick={() => onNavigate('/history')}
            className={`hover:text-royal-emerald dark:hover:text-luxury-gold transition whitespace-nowrap shrink-0 ${
              currentPath === '/history' ? 'text-royal-emerald dark:text-luxury-gold font-semibold' : ''
            }`}
          >
            {language === 'th' ? 'ตรวจหวยย้อนหลัง' : 'Historical Results'}
          </button>
          <button
            onClick={() => onNavigate('/schedule')}
            className={`hover:text-royal-emerald dark:hover:text-luxury-gold transition whitespace-nowrap shrink-0 ${
              currentPath === '/schedule' ? 'text-royal-emerald dark:text-luxury-gold font-semibold' : ''
            }`}
          >
            {language === 'th' ? 'ตารางหวยออก' : 'Draw Schedule'}
          </button>
          <button
            onClick={() => onNavigate('/claim-prize')}
            className={`hover:text-royal-emerald dark:hover:text-luxury-gold transition whitespace-nowrap shrink-0 ${
              currentPath === '/claim-prize' ? 'text-royal-emerald dark:text-luxury-gold font-semibold' : ''
            }`}
          >
            {language === 'th' ? 'วิธีขึ้นเงินรางวัล' : 'Claim Guide'}
          </button>
        </nav>

        {/* Zone 3: Primary action & controls */}
        <div className="flex items-center gap-3 shrink-0">
          <PWAInstallButton language={language} />

          {/* Language Toggle */}
          <button
            onClick={onToggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Switch Language / เปลี่ยนภาษา"
          >
            <Globe className="w-3.5 h-3.5 text-jade-green" />
            <span>{language === 'th' ? 'EN' : 'ไทย'}</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-luxury-gold" /> : <Moon className="w-4 h-4 text-royal-emerald" />}
          </button>
        </div>

      </div>
    </header>
  );
};
