import React from 'react';
import { Award } from 'lucide-react';
import { AdBanner } from '../components/AdBanner';

interface PrizesPageProps {
  language: 'th' | 'en';
}

export const PrizesPage: React.FC<PrizesPageProps> = ({ language }) => {
  const prizes = [
    { nameTh: 'รางวัลที่ 1', nameEn: '1st Prize', amount: '6,000,000 THB', countTh: '1 รางวัลต่อชุด', countEn: '1 Prize per set' },
    { nameTh: 'รางวัลที่ 2', nameEn: '2nd Prize', amount: '200,000 THB', countTh: '5 รางวัล', countEn: '5 Prizes' },
    { nameTh: 'รางวัลที่ 3', nameEn: '3rd Prize', amount: '80,000 THB', countTh: '10 รางวัล', countEn: '10 Prizes' },
    { nameTh: 'รางวัลที่ 4', nameEn: '4th Prize', amount: '40,000 THB', countTh: '50 รางวัล', countEn: '50 Prizes' },
    { nameTh: 'รางวัลที่ 5', nameEn: '5th Prize', amount: '20,000 THB', countTh: '100 รางวัล', countEn: '100 Prizes' },
    { nameTh: 'รางวัลข้างเคียงรางวัลที่ 1', nameEn: 'Near 1st Prize', amount: '100,000 THB', countTh: '2 รางวัล', countEn: '2 Prizes' },
    { nameTh: 'เลขหน้า 3 ตัว', nameEn: 'Front 3 Digits', amount: '4,000 THB', countTh: '2,000 รางวัล', countEn: '2,000 Prizes' },
    { nameTh: 'เลขท้าย 3 ตัว', nameEn: 'Back 3 Digits', amount: '4,000 THB', countTh: '2,000 รางวัล', countEn: '2,000 Prizes' },
    { nameTh: 'เลขท้าย 2 ตัว', nameEn: 'Back 2 Digits', amount: '2,000 THB', countTh: '10,000 รางวัล', countEn: '10,000 Prizes' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {language === 'th' ? 'ประเภทเงินรางวัลสลากกินแบ่งรัฐบาล' : 'Thai Lottery Prize Categories & Payouts'}
        </h1>
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {language === 'th'
            ? 'รายละเอียดเงินรางวัลและจำนวนรางวัลสลากกินแบ่งรัฐบาลไทยทุกประเภท'
            : 'Detailed breakdown of prize amounts and winning quantities.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {prizes.map((p, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white text-base">
                {language === 'th' ? p.nameTh : p.nameEn}
              </span>
              <Award className="w-5 h-5 text-luxury-gold" />
            </div>
            <div className="text-2xl font-bold text-royal-emerald dark:text-luxury-gold font-mono">
              {p.amount}
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {language === 'th' ? p.countTh : p.countEn}
            </p>
          </div>
        ))}
      </div>

      <AdBanner slotId="prizes-banner" format="horizontal" />
    </div>
  );
};
