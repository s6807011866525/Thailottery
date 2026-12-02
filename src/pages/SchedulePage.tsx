import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { AdBanner } from '../components/AdBanner';

interface SchedulePageProps {
  language: 'th' | 'en';
}

export const SchedulePage: React.FC<SchedulePageProps> = ({ language }) => {
  const scheduleList = [
    { dateTh: '1 มกราคม 2569', dateEn: '1 January 2026', typeTh: 'งวดประจำปีใหม่ (New Year)', typeEn: 'New Year Draw' },
    { dateTh: '17 มกราคม 2569*', dateEn: '17 January 2026*', typeTh: 'เลื่อนจาก 16 ม.ค. (วันครู)', typeEn: 'Postponed from Jan 16' },
    { dateTh: '1 กุมภาพันธ์ 2569', dateEn: '1 February 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 กุมภาพันธ์ 2569', dateEn: '16 February 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '1 มีนาคม 2569', dateEn: '1 March 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 มีนาคม 2569', dateEn: '16 March 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '1 เมษายน 2569', dateEn: '1 April 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 เมษายน 2569', dateEn: '16 April 2026', typeTh: 'งวดวันสงกรานต์', typeEn: 'Songkran Festival Draw' },
    { dateTh: '2 พฤษภาคม 2569*', dateEn: '2 May 2026*', typeTh: 'เลื่อนจาก 1 พ.ค. (วันแรงงาน)', typeEn: 'Postponed from May 1' },
    { dateTh: '16 พฤษภาคม 2569', dateEn: '16 May 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '1 มิถุนายน 2569', dateEn: '1 June 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 มิถุนายน 2569', dateEn: '16 June 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '1 กรกฎาคม 2569', dateEn: '1 July 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 กรกฎาคม 2569', dateEn: '16 July 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '1 สิงหาคม 2569', dateEn: '1 August 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 สิงหาคม 2569', dateEn: '16 August 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '1 กันยายน 2569', dateEn: '1 September 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 กันยายน 2569', dateEn: '16 September 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '1 ตุลาคม 2569', dateEn: '1 October 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 ตุลาคม 2569', dateEn: '16 October 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '1 พฤศจิกายน 2569', dateEn: '1 November 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 พฤศจิกายน 2569', dateEn: '16 November 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '1 ธันวาคม 2569', dateEn: '1 December 2026', typeTh: 'งวดปกติ', typeEn: 'Regular Draw' },
    { dateTh: '16 ธันวาคม 2569', dateEn: '16 December 2026', typeTh: 'งวดส่งท้ายปีเก่า', typeEn: 'Year-End Draw' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {language === 'th' ? 'ตารางวันหวยออก และปฏิทินออกรางวัล' : 'Thai Lottery Draw Schedule & Calendar'}
        </h1>
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {language === 'th'
            ? 'ตรวจสอบกำหนดการออกรางวัลสลากกินแบ่งรัฐบาลประจำปี พร้อมเวลาออกรางวัลอย่างเป็นทางการ'
            : 'Verified Thai Government Lottery draw schedule and timing information.'}
        </p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-xl space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800 text-royal-emerald dark:text-luxury-gold">
          <Clock className="w-6 h-6" />
          <h3 className="font-bold text-lg">
            {language === 'th' ? 'เวลาออกรางวัล: 14:30 น. - 16:00 น.' : 'Draw Time: 14:30 - 16:00 ICT'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {scheduleList.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm">
                  {language === 'th' ? item.dateTh : item.dateEn}
                </span>
                <Calendar className="w-4 h-4 text-jade-green" />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {language === 'th' ? item.typeTh : item.typeEn}
              </p>
            </div>
          ))}
        </div>
      </div>

      <AdBanner slotId="schedule-banner" format="horizontal" />
    </div>
  );
};
