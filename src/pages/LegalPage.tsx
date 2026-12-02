import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { AdBanner } from '../components/AdBanner';

interface LegalPageProps {
  path: string;
  language: 'th' | 'en';
}

export const LegalPage: React.FC<LegalPageProps> = ({ path, language }) => {
  const titles: Record<string, { th: string; en: string }> = {
    '/privacy': { th: 'นโยบายความเป็นส่วนตัว', en: 'Privacy Policy' },
    '/terms': { th: 'เงื่อนไขการใช้งาน', en: 'Terms & Conditions' },
    '/cookies': { th: 'นโยบายคุกกี้', en: 'Cookie Policy' },
    '/disclaimer': { th: 'ข้อสงวนสิทธิ์เว็บไซต์', en: 'Website Disclaimer' },
    '/data-sources': { th: 'แหล่งที่มาของข้อมูล', en: 'Data Sources & Attribution' },
    '/about': { th: 'เกี่ยวกับเรา', en: 'About ThaiLotteryCheck' },
    '/contact': { th: 'ติดต่อเรา', en: 'Contact Us' },
  };

  const currentTitle = titles[path] || { th: 'ข้อมูลทางกฎหมาย', en: 'Legal Information' };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-emerald/10 text-royal-emerald dark:text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>ThaiLotteryCheck Compliance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {language === 'th' ? currentTitle.th : currentTitle.en}
        </h1>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-xl space-y-6 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
        <p>
          {language === 'th'
            ? 'เว็บไซต์ ThaiLotteryCheck (thailotterycheck.online) เป็นแพลตฟอร์มอิสระที่จัดทำขึ้นเพื่อให้ข้อมูลสลากกินแบ่งรัฐบาล สถิติ และลิงก์เชื่อมโยงไปยังบริการตรวจผลรางวัลผ่านพันธมิตรที่เชื่อถือได้ (The Thaiger)'
            : 'ThaiLotteryCheck (thailotterycheck.online) is an independent portal providing Thai lottery information and external result checking links.'}
        </p>

        <h3 className="font-bold text-slate-900 dark:text-white text-base pt-4">
          {language === 'th' ? '1. ข้อกำหนดการใช้งานเว็บไซต์' : '1. Website Usage Terms'}
        </h3>
        <p>
          {language === 'th'
            ? 'ผู้ใช้งานสามารถเข้าชมเว็บไซต์ ค้นหาข้อมูล และคลิกเพื่อตรวจสอบผลสลากกินแบ่งรัฐบาลได้โดยไม่มีค่าใช้จ่าย ห้ามมิให้มีการนำข้อมูลหรือเนื้อหาไปใช้ในเชิงพาณิชย์โดยไม่ได้รับอนุญาต'
            : 'Users may access the website and checking guides free of charge. Unauthorized commercial scraping or reproduction is prohibited.'}
        </p>

        <h3 className="font-bold text-slate-900 dark:text-white text-base pt-4">
          {language === 'th' ? '2. ความรับผิดชอบต่อเนื้อหา' : '2. Content Disclaimer'}
        </h3>
        <p>
          {language === 'th'
            ? 'เรามุ่งมั่นนำเสนอข้อมูลที่ถูกต้องและเป็นปัจจุบัน อย่างไรก็ตาม การตรวจสอบผลสลากกินแบ่งรัฐบาลอย่างเป็นทางการควรตรวจสอบกับสำนักงานสลากกินแบ่งรัฐบาล (GLO) หรือบริการพันธมิตรอย่างเป็นทางการ'
            : 'We strive for accuracy, but official verification should always be confirmed with the Government Lottery Office (GLO) or authorized partners.'}
        </p>
      </div>

      <AdBanner slotId="legal-banner" format="horizontal" />
    </div>
  );
};
