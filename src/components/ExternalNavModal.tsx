import React, { useState, useEffect } from 'react';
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
  const [countdown, setCountdown] = useState(3);
  const [showAdSimulation, setShowAdSimulation] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setCountdown(3);
      setShowAdSimulation(true);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleProceed = () => {
    window.open(destinationUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-royal-emerald text-white">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-luxury-gold" />
            <h3 className="font-semibold text-lg">
              {language === 'th' ? 'กำลังนำท่านสู่บริการตรวจหวย' : 'Redirecting to Lottery Checker'}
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
                {language === 'th' ? 'หมายเหตุจากเว็บไซต์อิสระ' : 'Independent Website Notice'}
              </p>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                {language === 'th'
                  ? 'ท่านกำลังเดินทางไปยังบริการตรวจสลากกินแบ่งรัฐบาลภายนอก (The Thaiger) ซึ่งเป็นพันธมิตรผู้ให้บริการตรวจผลรางวัลอย่างเป็นทางการ'
                  : 'You are being redirected to The Thaiger official lottery checking service partner.'}
              </p>
            </div>
          </div>

          {/* Optional Google Vignette / Banner Ad Simulation Slot */}
          {showAdSimulation && (
            <div className="relative rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-4 bg-slate-50 dark:bg-slate-800/55 text-center">
              <div className="absolute top-2 right-2 text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                Google AdSense Vignette
              </div>
              <div className="py-4">
                <p className="text-xs text-slate-500 mb-1">Sponsored Advertisement</p>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {language === 'th' ? 'สนับสนุนการบริการตรวจหวยฟรีโดยผู้สนับสนุน' : 'Supported by Official Partner'}
                </div>
              </div>
            </div>
          )}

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
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-jade-green to-royal-emerald text-white shadow-lg shadow-jade-green/20 hover:opacity-95 transition"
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
