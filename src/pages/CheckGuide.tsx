import React, { useState } from 'react';
import { ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { ExternalNavModal } from '../components/ExternalNavModal';
import { AdBanner } from '../components/AdBanner';

interface CheckGuideProps {
  language: 'th' | 'en';
}

export const CheckGuide: React.FC<CheckGuideProps> = ({ language }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {language === 'th' ? 'วิธีตรวจหวยออนไลน์ และตรวจลอตเตอรี่ 6 หลัก' : 'How to Check Thai Government Lottery Online'}
        </h1>
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {language === 'th'
            ? 'แนะนำขั้นตอนและวิธีการตรวจผลสลากกินแบ่งรัฐบาลผ่านช่องทางออนไลน์ที่สะดวกและรวดเร็วที่สุด'
            : 'Step-by-step guide on checking Thai government lottery results online safely and accurately.'}
        </p>
        <div className="pt-4">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-royal-emerald text-white text-sm font-bold shadow-lg hover:opacity-90 transition"
          >
            <Search className="w-4 h-4 text-luxury-gold" />
            <span>{language === 'th' ? 'ไปที่หน้าตรวจหวย (The Thaiger)' : 'Go to Lottery Checker (The Thaiger)'}</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-royal-emerald/10 text-royal-emerald dark:text-emerald-400 flex items-center justify-center font-bold">
            1
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white">
            {language === 'th' ? 'เตรียมสลากกินแบ่งรัฐบาล' : 'Prepare Your Ticket'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {language === 'th'
              ? 'เตรียมสลากกินแบ่งรัฐบาลหรือหมายเลขสลาก 6 หลักที่ท่านต้องการตรวจสอบให้พร้อม'
              : 'Have your 6-digit Thai government lottery ticket ready.'}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-royal-emerald/10 text-royal-emerald dark:text-emerald-400 flex items-center justify-center font-bold">
            2
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white">
            {language === 'th' ? 'คลิกปุ่มตรวจหวย' : 'Click Checking Button'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {language === 'th'
              ? 'คลิกปุ่มเชื่อมโยงไปยังบริการตรวจหวยของ The Thaiger ผ่าน ThaiLotteryCheck'
              : 'Click through to our verified external checking service partner.'}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-royal-emerald/10 text-royal-emerald dark:text-emerald-400 flex items-center justify-center font-bold">
            3
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white">
            {language === 'th' ? 'ทราบผลรางวัลทันที' : 'View Results'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {language === 'th'
              ? 'กรอกหมายเลข 6 หลักเพื่อตรวจสอบว่าถูกรางวัลที่ 1 หรือรางวัลอื่นๆ หรือไม่'
              : 'Enter your numbers to verify winnings across all prize categories.'}
          </p>
        </div>
      </div>

      <AdBanner slotId="check-guide-banner" format="horizontal" />

      <ExternalNavModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        destinationUrl="https://thethaiger.com/thai-lottery"
        language={language}
      />
    </div>
  );
};
