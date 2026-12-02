import React from 'react';

interface AdBannerProps {
  slotId?: string;
  format?: 'horizontal' | 'rectangle' | 'vertical';
  className?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({
  slotId = '9876543210',
  format = 'horizontal',
  className = '',
}) => {
  const heightClass =
    format === 'rectangle' ? 'h-[250px]' : format === 'vertical' ? 'h-[600px]' : 'h-[90px]';

  return (
    <div
      className={`relative w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-3 flex flex-col items-center justify-center overflow-hidden shadow-sm ${heightClass} ${className}`}
    >
      <div className="absolute top-1 right-2 text-[9px] uppercase tracking-wider font-mono text-slate-400 dark:text-slate-500">
        Google AdSense Slot ({slotId})
      </div>
      <div className="text-center">
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          Advertisement Space
        </p>
        <p className="text-[11px] text-slate-400 dark:text-slate-600 mt-0.5">
          thailotterycheck.online - Responsive Display Ad
        </p>
      </div>
    </div>
  );
};
