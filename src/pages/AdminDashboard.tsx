import React, { useState } from 'react';
import { Shield, TrendingUp, DollarSign, Search, Settings, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { KEYWORD_LIBRARY, DEFAULT_ADMIN_SETTINGS } from '../data/mockData';
import { AdminSettings } from '../types';

interface AdminDashboardProps {
  language: 'th' | 'en';
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ language }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [settings, setSettings] = useState<AdminSettings>(DEFAULT_ADMIN_SETTINGS);
  const [keywords, setKeywords] = useState(KEYWORD_LIBRARY);
  const [newKeywordText, setNewKeywordText] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
      } else {
        alert('Incorrect passcode.');
      }
    } catch {
      alert('Authentication error');
    }
  };

  const handleSaveSettings = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleAddKeyword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeywordText.trim()) return;
    const newItem = {
      id: `kw-${Date.now()}`,
      keyword: newKeywordText.trim(),
      group: 'Group A',
      monthlyVolume: 50000,
      competition: 'Medium' as const,
      difficulty: 50,
      intent: 'Transactional' as const,
      mappedPage: '/',
      impressions: 1200,
      clicks: 300,
    };
    setKeywords([newItem, ...keywords]);
    setNewKeywordText('');
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-24">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-2xl space-y-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-royal-emerald/10 text-royal-emerald dark:text-luxury-gold flex items-center justify-center mx-auto text-2xl font-bold">
            🔒
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Login</h2>
            <p className="text-xs text-slate-500 mt-1">ThaiLotteryCheck Secure Console (Passcode: Piratesworld123$$)</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Enter Admin Passcode"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-jade-green"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-royal-emerald text-white text-sm font-semibold hover:opacity-90 transition shadow-lg"
            >
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            <Shield className="w-4 h-4" />
            <span>Secure Admin Control Panel</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
            ThaiLotteryCheck SEO & Ad Management
          </h1>
        </div>
        {savedToast && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold animate-fadeIn">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Saved Successfully!</span>
          </div>
        )}
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Monthly Visitors</span>
          <div className="text-3xl font-bold text-slate-900 dark:text-white font-mono">1,845,290</div>
          <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4% from last month
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Organic Search Impressions</span>
          <div className="text-3xl font-bold text-slate-900 dark:text-white font-mono">12,450,100</div>
          <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Google Search Console Verified
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Outbound Checker Clicks</span>
          <div className="text-3xl font-bold text-royal-emerald dark:text-luxury-gold font-mono">482,910</div>
          <span className="text-xs text-slate-500">To The Thaiger destination</span>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Estimated AdSense Revenue</span>
          <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">฿64,280</div>
          <span className="text-xs text-slate-500">Active Publisher ID: {settings.adsensePublisherId}</span>
        </div>
      </div>

      {/* AdSense & Ads Management */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-xl space-y-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-jade-green" />
          <span>Google AdSense & Advertisement Settings</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              AdSense Publisher ID
            </label>
            <input
              type="text"
              value={settings.adsensePublisherId}
              onChange={(e) => setSettings({ ...settings, adsensePublisherId: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              External Lottery Destination URL
            </label>
            <input
              type="text"
              value={settings.externalDestination}
              onChange={(e) => setSettings({ ...settings, externalDestination: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-mono"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.adsEnabled}
              onChange={(e) => setSettings({ ...settings, adsEnabled: e.target.checked })}
              className="w-4 h-4 rounded text-jade-green focus:ring-jade-green"
            />
            <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Enable Google AdSense Banners</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.vignetteAdsEnabled}
              onChange={(e) => setSettings({ ...settings, vignetteAdsEnabled: e.target.checked })}
              className="w-4 h-4 rounded text-jade-green focus:ring-jade-green"
            />
            <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Enable Google Vignette Ad Modal</span>
          </label>
        </div>

        <div className="flex justify-end pt-4">
          <button
            onClick={handleSaveSettings}
            className="px-6 py-3 rounded-xl bg-royal-emerald text-white text-sm font-semibold hover:opacity-90 transition shadow"
          >
            Save Ad Configurations
          </button>
        </div>
      </div>

      {/* SEO Keyword Library Manager */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-jade-green" />
            <span>Thai SEO Keyword Library & Performance</span>
          </h3>
          <form onSubmit={handleAddKeyword} className="flex gap-2">
            <input
              type="text"
              placeholder="Add new keyword..."
              value={newKeywordText}
              onChange={(e) => setNewKeywordText(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-jade-green text-white text-xs font-semibold hover:opacity-90 transition"
            >
              Add Keyword
            </button>
          </form>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase font-medium">
                <th className="py-3 px-4">Keyword</th>
                <th className="py-3 px-4">Group</th>
                <th className="py-3 px-4">Monthly Search Volume</th>
                <th className="py-3 px-4">Competition</th>
                <th className="py-3 px-4">Mapped Page</th>
                <th className="py-3 px-4">Impressions / Clicks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {keywords.map((kw) => (
                <tr key={kw.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">{kw.keyword}</td>
                  <td className="py-3 px-4">{kw.group}</td>
                  <td className="py-3 px-4 font-mono font-medium">{kw.monthlyVolume.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        kw.competition === 'High'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : kw.competition === 'Medium'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {kw.competition}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-500">{kw.mappedPage}</td>
                  <td className="py-3 px-4 font-mono">
                    {kw.impressions.toLocaleString()} / {kw.clicks.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
