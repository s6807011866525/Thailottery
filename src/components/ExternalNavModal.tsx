import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, ShieldCheck, X, AlertCircle } from 'lucide-react';

interface ExternalNavModalProps {
  isOpen: boolean;
  onClose: () => void;
  destinationUrl: string;
  language: 'th' | 'en';
}

export const ExternalNavModal: React.FC<ExternalNavModalProps> = ({
  isOpen,
  onClose,
  destinationUrl,
  language,
}) => {
  const [countdown, setCountdown] = useState(4);
  const monetagRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setCountdown(4);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Inject Monetag vignette / interstitial ad into modal when opened
      if (monetagRef.current && !monetagRef.current.querySelector('script')) {
        const script = document.createElement('script');
        script.src = 'https://n6wxm.com/vignette.min.js';
        script.async = true;
        script.setAttribute('data-zone', '12417001');
        monetagRef.current.appendChild(script);
      }

      return () => clearInterval(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleProceed = () => {
    window.open(destinationUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-royal-emerald text-white">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-luxury-gold" />
            <h3 className="font-semibold text-lg">
              {language === 'th' ? 'กำลังเตรียมลิงก์และแสดงโฆษณา' : 'Loading Sponsor & Checking Link'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-lg transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-champagne-gold/40 border border-luxury-gold/30 text-slate-800 dark:text-slate-200">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium">
                {language === 'th' ? 'ประกาศจากผู้สนับสนุนระบบ' : 'Monetag Sponsored Notice'}
              </p>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                {language === 'th'
                  ? 'กรุณารอสักครู่เพื่อให้โฆษณาผู้สนับสนุนแสดงผลสมบูรณ์ก่อนกดปุ่มดำเนินการต่อไปยังบริการ The Thaiger'
                  : 'Please wait for the sponsor advertisement to load completely before proceeding to The Thaiger.'}
              </p>
            </div>
          </div>

          {/* Monetag Active Ad Unit Container */}
          <div
            ref={monetagRef}
            className="relative rounded-xl border border-slate-300 dark:border-slate-700 p-6 bg-slate-50 dark:bg-slate-800/80 text-center min-h-[140px] flex flex-col items-center justify-center"
          >
            <div className="absolute top-2 right-2 text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 font-bold">
              Monetag Active Ad Unit
            </div>
            {countdown > 0 ? (
              <div className="space-y-2 py-4">
                <div className="w-8 h-8 border-4 border-jade-green border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {language === 'th' ? `กำลังโหลดโฆษณาในอีก ${countdown} วินาที...` : `Loading advertisement in ${countdown}s...`}
                </p>
              </div>
            ) : (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold py-4">
                {language === 'th' ? '✓ พร้อมดำเนินการต่อ' : '✓ Ready to Proceed'}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {language === 'th' ? 'ยกเลิก' : 'Cancel'}
            </button>
            <button
              onClick={handleProceed}
              disabled={countdown > 0}
              className={`flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl text-white shadow-lg transition ${
                countdown > 0
                  ? 'bg-slate-400 cursor-not-allowed opacity-60'
                  : 'bg-gradient-to-r from-jade-green to-royal-emerald shadow-jade-green/20 hover:opacity-95 cursor-pointer'
              }`}
            >
              <span>{language === 'th' ? 'ไปยัง The Thaiger ทันที' : 'Proceed to The Thaiger'}</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
