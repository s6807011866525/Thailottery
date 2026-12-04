import React, { useEffect, useRef } from 'react';

interface AdBannerProps {
  slotId?: string;
  format?: 'horizontal' | 'rectangle' | 'vertical' | 'in-article' | 'autorelaxed' | 'fluid';
  className?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({
  slotId = '12417005',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && !containerRef.current.querySelector('script')) {
      const script = document.createElement('script');
      script.src = 'https://uplcm.com/4/12417005';
      script.async = true;
      script.setAttribute('data-cfasync', 'false');
      containerRef.current.appendChild(script);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-4 flex flex-col items-center justify-center overflow-hidden shadow-sm min-h-[90px] ${className}`}
    >
      {/* Container for Monetag / Adsterra banner unit without showing an ad button */}
    </div>
  );
};
