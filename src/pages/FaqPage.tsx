import React from 'react';
import { HelpCircle } from 'lucide-react';
import { FAQS } from '../data/mockData';
import { AdBanner } from '../components/AdBanner';

interface FaqPageProps {
  language: 'th' | 'en';
}

export const FaqPage: React.FC<FaqPageProps> = ({ language }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {language === 'th' ? 'คำถามที่พบบ่อย (FAQ)' : 'Frequently Asked Questions'}
        </h1>
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {language === 'th'
            ? 'รวบรวมคำถามและคำตอบที่พบบ่อยเกี่ยวกับการใช้งานเว็บไซต์ ThaiLotteryCheck'
            : 'Answers to common questions regarding ThaiLotteryCheck.'}
        </p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
          >
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-jade-green shrink-0" />
              <span>{language === 'th' ? faq.questionTh : faq.questionEn}</span>
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 pl-6 leading-relaxed">
              {language === 'th' ? faq.answerTh : faq.answerEn}
            </p>
          </div>
        ))}
      </div>

      <AdBanner slotId="faq-banner" format="horizontal" />
    </div>
  );
};
