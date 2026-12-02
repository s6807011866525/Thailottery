import React, { useEffect, useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const PWAInstallButton: React.FC<{ language: 'th' | 'en' }> = ({ language }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (isInstalled) return null;

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    } else if (isIOS) {
      setShowIOSGuide(true);
    } else {
      alert(
        language === 'th'
          ? 'ท่านสามารถติดตั้งแอปได้จากเมนูเบราว์เซอร์ (Add to Home Screen)'
          : 'You can install this app from your browser menu (Add to Home Screen)'
      );
    }
  };

  return (
    <>
      <button
        onClick={handleInstall}
        className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg bg-luxury-gold text-royal-emerald hover:bg-luxury-gold/90 transition shadow-sm"
      >
        <Download className="w-3.5 h-3.5" />
        <span>{language === 'th' ? 'เพิ่มไปหน้าจอหลัก' : 'Install App'}</span>
      </button>

      {/* iOS Modal Guide */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl">
            <button
              onClick={() => setShowIOSGuide(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <Smartphone className="w-8 h-8 text-jade-green" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">
                  {language === 'th' ? 'ติดตั้งบน iPhone / iPad' : 'Install on iOS'}
                </h4>
                <p className="text-xs text-slate-500">Safari Browser</p>
              </div>
            </div>
            <ol className="text-sm text-slate-600 dark:text-slate-300 space-y-2 list-decimal pl-4">
              <li>
                {language === 'th'
                  ? 'แตะปุ่ม "แชร์" (Share) ที่แถบเครื่องมือด้านล่างของ Safari'
                  : 'Tap the "Share" button in the Safari toolbar.'}
              </li>
              <li>
                {language === 'th'
                  ? 'เลื่อนลงมาแล้วเลือก "เพิ่มไปยังหน้าจอหลัก" (Add to Home Screen)'
                  : 'Scroll down and select "Add to Home Screen".'}
              </li>
              <li>
                {language === 'th'
                  ? 'แตะ "เพิ่ม" (Add) ที่มุมขวาบน'
                  : 'Tap "Add" in the top right corner.'}
              </li>
            </ol>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="mt-6 w-full py-2.5 rounded-xl bg-royal-emerald text-white text-sm font-semibold hover:opacity-90 transition"
            >
              {language === 'th' ? 'เข้าใจแล้ว' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
