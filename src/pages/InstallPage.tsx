import React from 'react';
import { Smartphone, Download } from 'lucide-react';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { AdBanner } from '../components/AdBanner';

interface InstallPageProps {
  language: 'th' | 'en';
}

export const InstallPage: React.FC<InstallPageProps> = ({ language }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {language === 'th' ? 'ติดตั้งแอป ThaiLotteryCheck บนหน้าจอหลัก' : 'Install ThaiLotteryCheck App'}
        </h1>
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {language === 'th'
            ? 'ติดตั้งแอปพลิเคชันลงบนมือถือของท่านเพื่อให้เข้าถึงบริการตรวจหวยได้อย่างรวดเร็วโดยไม่ต้องดาวน์โหลดจาก App Store'
            : 'Install our Progressive Web App (PWA) on your mobile device for instant access.'}
        </p>
        <div className="pt-4 flex justify-center">
          <PWAInstallButton language={language} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <Smartphone className="w-8 h-8 text-jade-green" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Android / Chrome</h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {language === 'th'
              ? 'เปิดเว็บไซต์ผ่านเบราว์เซอร์ Chrome บนมือถือ Android แตะเมนู (จุดสามจุดมุมบนขวา) แล้วเลือก "ติดตั้งแอป" หรือ "เพิ่มไปยังหน้าจอหลัก"'
              : 'Open in Chrome on Android, tap the menu (three dots), and select "Install app" or "Add to Home Screen".'}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <Download className="w-8 h-8 text-jade-green" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">iPhone / iPad (Safari)</h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {language === 'th'
              ? 'เปิดเว็บไซต์ผ่าน Safari บน iOS แตะปุ่ม "แชร์" (Share) แล้วเลือก "เพิ่มไปยังหน้าจอหลัก" (Add to Home Screen)'
              : 'Open in Safari on iOS, tap the "Share" button, and select "Add to Home Screen".'}
          </p>
        </div>
      </div>

      <AdBanner slotId="install-banner" format="horizontal" />
    </div>
  );
};
