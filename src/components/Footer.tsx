import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
  language: 'th' | 'en';
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, language }) => {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-royal-emerald to-jade-green flex items-center justify-center text-luxury-gold shadow font-bold">
                🪷
              </div>
              <span className="text-lg font-bold text-white tracking-tight">ThaiLotteryCheck</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'th'
                ? 'เว็บไซต์ให้ข้อมูลสลากกินแบ่งรัฐบาล สถิติ และคู่มือการตรวจหวยออนไลน์ที่สมบูรณ์ที่สุด เชื่อมโยงสู่บริการตรวจผลรางวัลอย่างเป็นทางการผ่านพันธมิตร The Thaiger'
                : 'Independent Thai Government Lottery information portal and results guide platform partnered with The Thaiger.'}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-400 text-[11px] font-medium border border-emerald-800/60">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>thailotterycheck.online</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">
              {language === 'th' ? 'ลิงก์ด่วน' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('/')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'หน้าแรก' : 'Home'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/check')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'ตรวจหวยออนไลน์' : 'Check Lottery'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/history')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'ตรวจหวยย้อนหลัง' : 'Historical Archive'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/schedule')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'ตารางวันหวยออก' : 'Draw Schedule'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/prizes')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'ประเภทเงินรางวัล' : 'Prize Categories'}
                </button>
              </li>
            </ul>
          </div>

          {/* Guides & Resources */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">
              {language === 'th' ? 'คู่มือและช่วยเหลือ' : 'Guides & Resources'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('/claim-prize')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'วิธีขึ้นเงินรางวัล' : 'Prize Claiming Guide'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/install')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'ติดตั้งแอป PWA' : 'Install PWA App'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/faq')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'คำถามที่พบบ่อย (FAQ)' : 'FAQ'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/sitemap.xml')} className="hover:text-luxury-gold transition font-mono">
                  sitemap.xml
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & External */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">
              {language === 'th' ? 'นโยบายและกฎหมาย' : 'Legal & Compliance'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('/privacy')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'นโยบายความเป็นส่วนตัว' : 'Privacy Policy'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/terms')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'เงื่อนไขการใช้งาน' : 'Terms & Conditions'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/cookies')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'นโยบายคุกกี้' : 'Cookie Policy'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/disclaimer')} className="hover:text-luxury-gold transition">
                  {language === 'th' ? 'ข้อสงวนสิทธิ์เว็บไซต์' : 'Disclaimer'}
                </button>
              </li>
              <li>
                <a
                  href="https://thethaiger.com/thai-lottery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition"
                >
                  <span>The Thaiger Lottery</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} ThaiLotteryCheck.online. All rights reserved. Independent informational portal. Not affiliated with the Thai Government Lottery Office (GLO).
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">
              <span>Optimized for Google AdSense & SEO</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
