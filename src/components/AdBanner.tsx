import React, { useEffect } from 'react';

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

interface AdBannerProps {
  slotId?: string;
  format?: 'horizontal' | 'rectangle' | 'vertical' | 'in-article' | 'autorelaxed' | 'fluid';
  className?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({
  slotId = '8106730772',
  format = 'horizontal',
  className = '',
}) => {
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (err) {
      console.error('Adsense error:', err);
    }
  }, []);

  // Map slots to user's requested AdSense slots
  // 8106730772 -> Banner (728x90)
  // 7519573266 -> In-Article
  // 3756422225 -> Autorelaxed
  // 5013663575 -> In-Feed
  const actualSlot = slotId.includes('7519573266') ? '7519573266'
    : slotId.includes('3756422225') ? '3756422225'
    : slotId.includes('5013663575') ? '5013663575'
    : '8106730772';

  const isMultiplex = actualSlot === '3756422225';
  const isInArticle = actualSlot === '7519573266';
  const isInFeed = actualSlot === '5013663575';

  return (
    <div className={`relative w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-3 flex flex-col items-center justify-center overflow-hidden shadow-sm ${className}`}>
      <div className="absolute top-1 right-2 text-[9px] uppercase tracking-wider font-mono text-slate-400 dark:text-slate-500 z-10">
        AdSense ({actualSlot})
      </div>

      <div className="w-full overflow-x-auto flex justify-center py-2">
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1476854317727312" crossOrigin="anonymous"></script>
        
        {isInArticle && (
          <ins className="adsbygoogle"
               style={{ display: 'block', textAlign: 'center' }}
               data-ad-layout="in-article"
               data-ad-format="fluid"
               data-ad-client="ca-pub-1476854317727312"
               data-ad-slot="7519573266"></ins>
        )}

        {isMultiplex && (
          <ins className="adsbygoogle"
               style={{ display: 'block' }}
               data-ad-format="autorelaxed"
               data-ad-client="ca-pub-1476854317727312"
               data-ad-slot="3756422225"></ins>
        )}

        {isInFeed && (
          <ins className="adsbygoogle"
               style={{ display: 'block' }}
               data-ad-format="fluid"
               data-ad-layout-key="-6l+e8+j-54+cs"
               data-ad-client="ca-pub-1476854317727312"
               data-ad-slot="5013663575"></ins>
        )}

        {!isInArticle && !isMultiplex && !isInFeed && (
          <ins className="adsbygoogle"
               style={{ display: 'inline-block', width: '728px', height: '90px', maxWidth: '100%' }}
               data-ad-client="ca-pub-1476854317727312"
               data-ad-slot="8106730772"></ins>
        )}
      </div>
    </div>
  );
};
