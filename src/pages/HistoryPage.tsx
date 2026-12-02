import React, { useState } from 'react';
import { ExternalLink, Calendar } from 'lucide-react';
import { ExternalNavModal } from '../components/ExternalNavModal';
import { PAST_DRAWS } from '../data/mockData';
import { AdBanner } from '../components/AdBanner';

interface HistoryPageProps {
  language: 'th' | 'en';
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ language }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {language === 'th' ? 'ตรวจหวยย้อนหลัง ผลสลากกินแบ่งรัฐบาล' : 'Historical Lottery Archive & Results'}
        </h1>
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {language === 'th'
            ? 'รวบรวมข้อมูลและสถิติผลการออกรางวัลสลากกินแบ่งรัฐบาลย้อนหลังทุกงวด'
            : 'Archive of past Thai Government Lottery winning numbers and historical draws.'}
        </p>
      </div>

      <div className="space-y-6">
        {PAST_DRAWS.map((draw, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-jade-green" />
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {language === 'th' ? draw.drawDateTh : draw.drawDate}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-royal-emerald text-white text-xs font-semibold hover:opacity-90 transition"
              >
                <span>{language === 'th' ? 'ตรวจงวดนี้' : 'Check Draw'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-luxury-gold" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-[11px] text-slate-500 block mb-1">
                  {language === 'th' ? 'รางวัลที่ 1' : '1st Prize'}
                </span>
                <span className="font-mono font-bold text-royal-emerald dark:text-luxury-gold text-lg">
                  {draw.firstPrize}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-[11px] text-slate-500 block mb-1">
                  {language === 'th' ? 'เลขท้าย 2 ตัว' : 'Last 2'}
                </span>
                <span className="font-mono font-bold text-slate-800 dark:text-white text-lg">
                  {draw.backTwo}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-[11px] text-slate-500 block mb-1">
                  {language === 'th' ? 'เลขหน้า 3 ตัว' : 'Front 3'}
                </span>
                <span className="font-mono font-bold text-slate-800 dark:text-white text-sm">
                  {draw.frontThree.join(', ')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-[11px] text-slate-500 block mb-1">
                  {language === 'th' ? 'เลขท้าย 3 ตัว' : 'Back 3'}
                </span>
                <span className="font-mono font-bold text-slate-800 dark:text-white text-sm">
                  {draw.backThree.join(', ')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AdBanner slotId="history-banner" format="horizontal" />

      <ExternalNavModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        destinationUrl="https://thethaiger.com/thai-lottery"
        language={language}
      />
    </div>
  );
};
