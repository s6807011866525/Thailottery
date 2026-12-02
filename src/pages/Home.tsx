import React, { useState } from 'react';
import { ExternalLink, Calendar, Search, ShieldCheck, Award, HelpCircle, ArrowRight, Smartphone, Sparkles, CheckCircle2 } from 'lucide-react';
import { ExternalNavModal } from '../components/ExternalNavModal';
import { AdBanner } from '../components/AdBanner';
import { LATEST_DRAW, PAST_DRAWS, FAQS } from '../data/mockData';

interface HomeProps {
  language: 'th' | 'en';
  onNavigate: (path: string) => void;
}

export const Home: React.FC<HomeProps> = ({ language, onNavigate }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-16 pb-16">
      
      {/* Ad Banner Below Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <AdBanner slotId="header-top-banner" format="horizontal" />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-royal-emerald via-[#093d30] to-royal-emerald text-white pt-16 pb-24 rounded-3xl mx-4 sm:mx-6 lg:mx-8 shadow-2xl border border-emerald-900/55">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(233,195,108,0.15),transparent_50%)]" />
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-luxury-gold/20 border border-luxury-gold/40 text-luxury-gold text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'th' ? 'เว็บไซต์ตรวจหวยออนไลน์ยอดนิยมอันดับ 1' : 'Trusted Thai Lottery Portal'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            {language === 'th' ? (
              <>
                ตรวจหวยออนไลน์ <span className="text-luxury-gold">ตรวจสลากกินแบ่งรัฐบาล</span> ล่าสุด
              </>
            ) : (
              <>
                Thai Government <span className="text-luxury-gold">Lottery Check</span> & Results
              </>
            )}
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-200 font-light leading-relaxed">
            {language === 'th'
              ? 'ตรวจหวยง่าย รู้ผลทันที ครบทุกรางวัล พร้อมลิงก์ตรงสู่บริการตรวจผลสลากกินแบ่งรัฐบาลที่รวดเร็วและแม่นยำที่สุดผ่าน The Thaiger'
              : 'Fast and accurate Thai lottery checking guide and direct external results link to The Thaiger.'}
          </p>

          {/* Main Lottery Checking Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 text-base font-bold rounded-2xl bg-gradient-to-r from-luxury-gold to-[#f5d78e] text-royal-emerald shadow-xl shadow-luxury-gold/20 hover:scale-105 transition transform"
            >
              <Search className="w-5 h-5" />
              <span>{language === 'th' ? 'ตรวจหวยทันที (The Thaiger)' : 'Check Lottery Now (The Thaiger)'}</span>
              <ExternalLink className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={() => onNavigate('/schedule')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 text-base font-semibold rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md transition"
            >
              <Calendar className="w-5 h-5 text-luxury-gold" />
              <span>{language === 'th' ? 'ตารางวันหวยออก' : 'Draw Schedule'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-luxury-gold" />
              <span>{language === 'th' ? 'บริการฟรีไม่มีค่าใช้จ่าย' : '100% Free Service'}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-luxury-gold" />
              <span>{language === 'th' ? 'ปลอดภัยและเชื่อถือได้' : 'Secure & Verified'}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-luxury-gold" />
              <span>{language === 'th' ? 'ครบทุกรางวัลสลากกินแบ่ง' : 'All Prize Categories'}</span>
            </span>
          </div>

        </div>
      </section>

      {/* Ad Banner Below Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdBanner slotId="hero-bottom-banner" format="horizontal" />
      </div>

      {/* Lottery Navigation Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {language === 'th' ? 'เมนูตรวจหวยและบริการยอดนิยม' : 'Lottery Services & Quick Guides'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {language === 'th'
              ? 'เลือกหัวข้อที่ท่านต้องการตรวจสอบหรือศึกษาข้อมูลสลากกินแบ่งรัฐบาล'
              : 'Select a guide or checking service below.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 */}
          <div
            onClick={() => setIsModalOpen(true)}
            className="group cursor-pointer rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-jade-green/50 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-royal-emerald/10 text-royal-emerald dark:text-emerald-400 flex items-center justify-center font-bold text-xl mb-4 group-hover:bg-royal-emerald group-hover:text-white transition">
              🔍
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
              {language === 'th' ? 'ตรวจหวยวันนี้ / ล่าสุด' : 'Check Today\'s Results'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              {language === 'th'
                ? 'ลิงก์ตรงตรวจผลรางวัลสลากกินแบ่งรัฐบาลล่าสุด รวดเร็ว แม่นยำ ผ่าน The Thaiger'
                : 'Direct link to check latest government lottery results instantly.'}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-jade-green dark:text-emerald-400 group-hover:underline">
              <span>{language === 'th' ? 'คลิกตรวจหวย' : 'Check Now'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 2 */}
          <div
            onClick={() => onNavigate('/history')}
            className="group cursor-pointer rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-jade-green/50 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-xl mb-4 group-hover:bg-amber-500 group-hover:text-white transition">
              📅
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
              {language === 'th' ? 'ตรวจหวยย้อนหลัง' : 'Historical Results'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              {language === 'th'
                ? 'คลังสถิติผลสลากกินแบ่งรัฐบาลย้อนหลังทุกงวด ครบถ้วน ตรวจสอบง่าย'
                : 'Archive of past Thai lottery winning numbers and dates.'}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-jade-green dark:text-emerald-400 group-hover:underline">
              <span>{language === 'th' ? 'ดูผลย้อนหลัง' : 'View Archive'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 3 */}
          <div
            onClick={() => onNavigate('/schedule')}
            className="group cursor-pointer rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-jade-green/50 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold text-xl mb-4 group-hover:bg-blue-500 group-hover:text-white transition">
              ⏰
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
              {language === 'th' ? 'ตารางวันหวยออก' : 'Draw Schedule'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              {language === 'th'
                ? 'ตรวจสอบปฏิทินวันออกรางวัลสลากกินแบ่งรัฐบาลประจำปี 2569'
                : 'Verified draw schedule for the year 2026.'}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-jade-green dark:text-emerald-400 group-hover:underline">
              <span>{language === 'th' ? 'ดูตารางออกรางวัล' : 'View Schedule'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 4 */}
          <div
            onClick={() => onNavigate('/claim-prize')}
            className="group cursor-pointer rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-jade-green/50 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-xl mb-4 group-hover:bg-emerald-500 group-hover:text-white transition">
              💰
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
              {language === 'th' ? 'วิธีขึ้นเงินรางวัล' : 'Claiming Guide'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              {language === 'th'
                ? 'แนะนำขั้นตอน เอกสาร และสถานที่ขึ้นเงินสลากกินแบ่งรัฐบาลเมื่อถูกรางวัล'
                : 'Step-by-step instructions on claiming lottery prizes.'}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-jade-green dark:text-emerald-400 group-hover:underline">
              <span>{language === 'th' ? 'อ่านคู่มือขึ้นเงิน' : 'Read Guide'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

        </div>
      </section>

      {/* Ad Banner In-Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdBanner slotId="mid-content-banner" format="horizontal" />
      </div>

      {/* Latest Draw Summary Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-jade-green dark:text-emerald-400">
                {language === 'th' ? 'งวดประจำวันที่' : 'Draw Date'}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                {language === 'th' ? LATEST_DRAW.drawDateTh : LATEST_DRAW.drawDate}
              </h3>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-royal-emerald text-white text-sm font-semibold hover:opacity-90 transition shadow"
            >
              <span>{language === 'th' ? 'ตรวจผลรางวัลเต็มรูปแบบ' : 'Check Full Results'}</span>
              <ExternalLink className="w-4 h-4 text-luxury-gold" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-8 text-center">
            <div className="p-6 rounded-2xl bg-champagne-gold/30 border border-luxury-gold/40">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
                {language === 'th' ? 'รางวัลที่ 1' : 'First Prize'}
              </span>
              <span className="text-3xl font-mono font-bold text-royal-emerald dark:text-luxury-gold">
                {LATEST_DRAW.firstPrize}
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
                {language === 'th' ? 'เลขท้าย 2 ตัว' : 'Last 2 Digits'}
              </span>
              <span className="text-3xl font-mono font-bold text-slate-800 dark:text-white">
                {LATEST_DRAW.backTwo}
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
                {language === 'th' ? 'เลขหน้า 3 ตัว' : 'Front 3 Digits'}
              </span>
              <span className="text-xl font-mono font-bold text-slate-800 dark:text-white">
                {LATEST_DRAW.frontThree.join(', ')}
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
                {language === 'th' ? 'เลขท้าย 3 ตัว' : 'Back 3 Digits'}
              </span>
              <span className="text-xl font-mono font-bold text-slate-800 dark:text-white">
                {LATEST_DRAW.backThree.join(', ')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {language === 'th' ? 'คำถามที่พบบ่อย (FAQ)' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {language === 'th' ? 'ข้อสงสัยเกี่ยวกับการตรวจหวยและบริการของเรา' : 'Common questions about checking Thai lottery results.'}
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-jade-green shrink-0" />
                <span>{language === 'th' ? faq.questionTh : faq.questionEn}</span>
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 pl-6 leading-relaxed">
                {language === 'th' ? faq.answerTh : faq.answerEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* External Navigation Modal */}
      <ExternalNavModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        destinationUrl="https://thethaiger.com/thai-lottery"
        language={language}
      />

    </div>
  );
};
