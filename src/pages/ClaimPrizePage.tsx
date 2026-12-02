import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { AdBanner } from '../components/AdBanner';

interface ClaimPrizePageProps {
  language: 'th' | 'en';
}

export const ClaimPrizePage: React.FC<ClaimPrizePageProps> = ({ language }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {language === 'th' ? 'วิธีขึ้นเงินรางวัลสลากกินแบ่งรัฐบาล' : 'How to Claim Thai Lottery Prizes'}
        </h1>
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {language === 'th'
            ? 'คู่มือแนะนำขั้นตอน เอกสาร และสถานที่ขึ้นเงินรางวัลเมื่อท่านตรวจพบว่าถูกรางวัลสลากกินแบ่งรัฐบาล'
            : 'Complete guide on claiming lottery prizes, required documents, and approved locations.'}
        </p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-xl space-y-8">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-jade-green" />
            <span>{language === 'th' ? 'เอกสารที่ต้องใช้ในการขึ้นเงิน' : 'Required Documents'}</span>
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>
              {language === 'th'
                ? 'สลากกินแบ่งรัฐบาลที่ถูกรางวัล (ลงลายมือชื่อด้านหลังสลากให้เรียบร้อย)'
                : 'The winning lottery ticket with your signature on the back.'}
            </li>
            <li>
              {language === 'th'
                ? 'บัตรประจำตัวประชาชนตัวจริงของผู้ถูกรางวัล'
                : 'Original Thai National ID card or passport.'}
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-jade-green" />
            <span>{language === 'th' ? 'สถานที่ขึ้นเงินรางวัล' : 'Approved Claim Locations'}</span>
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {language === 'th'
              ? 'ท่านสามารถนำสลากไปขึ้นเงินได้ที่สำนักงานสลากกินแบ่งรัฐบาล (นนทบุรี) หรือผ่านธนาคารพาณิชย์ที่ได้รับแต่งตั้ง (ธนาคารกรุงไทย, ธ.ก.ส., ธนาคารออมสิน) โดยจะมีค่าธรรมเนียมร้อยละ 0.5'
              : 'Prizes can be claimed at the Government Lottery Office in Nonthaburi or authorized commercial banks (Krungthai, BAAC, GSB) with a 0.5% fee.'}
          </p>
        </div>
      </div>

      <AdBanner slotId="claim-banner" format="horizontal" />
    </div>
  );
};
