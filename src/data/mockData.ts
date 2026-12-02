import { FAQItem, KeywordItem, LotteryDrawResult, AdminSettings, PageMetadata } from '../types';

export const DEFAULT_ADMIN_SETTINGS: AdminSettings = {
  adsensePublisherId: 'pub-9876543210123456',
  adsEnabled: true,
  vignetteAdsEnabled: true,
  autoAdsEnabled: true,
  globalKillSwitch: false,
  externalDestination: 'https://thethaiger.com/thai-lottery',
  analyticsId: 'G-THLOTTERY01',
};

export const LATEST_DRAW: LotteryDrawResult = {
  drawDate: '16 December 2026',
  drawDateTh: '16 ธันวาคม 2569',
  firstPrize: '------',
  frontThree: ['---', '---'],
  backThree: ['---', '---'],
  backTwo: '--',
  externalUrl: 'https://thethaiger.com/thai-lottery',
};

export const PAST_DRAWS: LotteryDrawResult[] = [
  {
    drawDate: '1 December 2026',
    drawDateTh: '1 ธันวาคม 2569',
    firstPrize: '482791',
    frontThree: ['342', '891'],
    backThree: ['124', '765'],
    backTwo: '58',
    externalUrl: 'https://thethaiger.com/thai-lottery',
  },
  {
    drawDate: '16 November 2026',
    drawDateTh: '16 พฤศจิกายน 2569',
    firstPrize: '931045',
    frontThree: ['112', '593'],
    backThree: ['428', '901'],
    backTwo: '83',
    externalUrl: 'https://thethaiger.com/thai-lottery',
  },
  {
    drawDate: '1 November 2026',
    drawDateTh: '1 พฤศจิกายน 2569',
    firstPrize: '521904',
    frontThree: ['634', '201'],
    backThree: ['812', '339'],
    backTwo: '71',
    externalUrl: 'https://thethaiger.com/thai-lottery',
  },
];

export const FAQS: FAQItem[] = [
  {
    questionTh: 'ตรวจหวยออนไลน์ที่ ThaiLotteryCheck ต้องเสียค่าบริการหรือไม่?',
    answerTh: 'บริการตรวจหวยออนไลน์ผ่าน ThaiLotteryCheck ไม่มีค่าใช้จ่ายใดๆ ทั้งสิ้น ท่านสามารถเข้าใช้งานและคลิกไปตรวจสอบผลสลากกินแบ่งรัฐบาลได้ฟรี',
    questionEn: 'Is checking lottery results on ThaiLotteryCheck free?',
    answerEn: 'Yes, checking lottery results and accessing checking services through ThaiLotteryCheck is 100% free of charge.',
  },
  {
    questionTh: 'ทำไมคลิกตรวจหวยแล้วจึงไปที่เว็บไซต์ The Thaiger?',
    answerTh: 'ThaiLotteryCheck เป็นเว็บไซต์ให้ข้อมูลสลากกินแบ่งรัฐบาล สถิติ และคู่มือการตรวจหวย โดยการตรวจผลรางวัลจริงทางเราได้เชื่อมโยงไปยังบริการตรวจหวยที่รวดเร็วและแม่นยำของ The Thaiger เพื่อให้ท่านได้รับข้อมูลที่เป็นปัจจุบันที่สุด',
    questionEn: 'Why does clicking check lottery redirect to The Thaiger?',
    answerEn: 'ThaiLotteryCheck is an independent informational and guide platform. For actual official ticket checking results, we partner with and link to The Thaiger’s trusted lottery checking portal.',
  },
  {
    questionTh: 'สลากกินแบ่งรัฐบาลไทยออกรางวัลวันไหนบ้าง?',
    answerTh: 'โดยทั่วไปสำนักงานสลากกินแบ่งรัฐบาลจะออกรางวัลทุกวันที่ 1 และวันที่ 16 ของทุกเดือน (ยกเว้นบางงวดที่อาจมีการเปลี่ยนแปลงตามวันหยุดราชการ)',
    questionEn: 'On what dates are the Thai Government Lottery draws held?',
    answerEn: 'Generally, the draw takes place on the 1st and 16th of every month, subject to official holiday adjustments.',
  },
  {
    questionTh: 'ถูกรางวัลสลากกินแบ่งรัฐบาลต้องทำอย่างไร?',
    answerTh: 'ผู้ถูกรางวัลสามารถนำสลากกินแบ่งรัฐบาลที่ถูกรางวัลไปขึ้นเงินรางวัลได้ที่สำนักงานสลากกินแบ่งรัฐบาล (นนทบุรี) หรือธนาคารที่ได้รับอนุญาต (ธ.ก.ส., ธนาคารกรุงไทย, ธนาคารออมสิน) ภายใน 2 ปีนับแต่วันออกรางวัล',
    questionEn: 'What should I do if I win a Thai Lottery prize?',
    answerEn: 'Winners can claim their prize at the Government Lottery Office (Nonthaburi) or authorized banks (BAAC, Krungthai Bank, Government Savings Bank) within 2 years from the draw date.',
  },
];

export const KEYWORD_LIBRARY: KeywordItem[] = [
  { id: 'kw-1', keyword: 'ตรวจหวย', group: 'Group A', monthlyVolume: 12500000, competition: 'High', difficulty: 82, intent: 'Transactional', mappedPage: '/', impressions: 450000, clicks: 85000 },
  { id: 'kw-2', keyword: 'หวยวันนี้', group: 'Group A', monthlyVolume: 8900000, competition: 'High', difficulty: 78, intent: 'Transactional', mappedPage: '/', impressions: 320000, clicks: 62000 },
  { id: 'kw-3', keyword: 'ตรวจหวยงวดนี้', group: 'Group A', monthlyVolume: 6400000, competition: 'Medium', difficulty: 65, intent: 'Transactional', mappedPage: '/', impressions: 210000, clicks: 41000 },
  { id: 'kw-4', keyword: 'เช็คหวย', group: 'Group B', monthlyVolume: 4200000, competition: 'Medium', difficulty: 58, intent: 'Transactional', mappedPage: '/check', impressions: 150000, clicks: 28000 },
  { id: 'kw-5', keyword: 'ตรวจหวยออนไลน์ฟรี', group: 'Group C', monthlyVolume: 1800000, competition: 'Low', difficulty: 42, intent: 'Informational', mappedPage: '/check', impressions: 95000, clicks: 19000 },
  { id: 'kw-6', keyword: 'ตรวจหวย 6 หลัก', group: 'Group D', monthlyVolume: 1100000, competition: 'Low', difficulty: 38, intent: 'Informational', mappedPage: '/prizes', impressions: 64000, clicks: 12000 },
  { id: 'kw-7', keyword: 'ตรวจหวยย้อนหลัง', group: 'Group E', monthlyVolume: 3500000, competition: 'Medium', difficulty: 60, intent: 'Informational', mappedPage: '/history', impressions: 180000, clicks: 35000 },
  { id: 'kw-8', keyword: 'หวยออกวันไหน', group: 'Group F', monthlyVolume: 2100000, competition: 'Low', difficulty: 45, intent: 'Informational', mappedPage: '/schedule', impressions: 110000, clicks: 22000 },
  { id: 'kw-9', keyword: 'วิธีขึ้นเงินลอตเตอรี่', group: 'Group G', monthlyVolume: 950000, competition: 'Low', difficulty: 35, intent: 'Informational', mappedPage: '/claim-prize', impressions: 48000, clicks: 9800 },
  { id: 'kw-10', keyword: 'Thai lottery results', group: 'Group K', monthlyVolume: 850000, competition: 'Medium', difficulty: 55, intent: 'Informational', mappedPage: '/en', impressions: 52000, clicks: 11500 },
];

export const PAGES_METADATA: PageMetadata[] = [
  { path: '/', titleTh: 'ตรวจหวยออนไลน์ ตรวจสลากกินแบ่งรัฐบาลล่าสุด | ThaiLotteryCheck', descTh: 'ตรวจหวยออนไลน์ฟรีผ่าน ThaiLotteryCheck พร้อมลิงก์ตรวจสลากกินแบ่งรัฐบาลล่าสุด วิธีตรวจลอตเตอรี่ ตรวจหวยย้อนหลัง', titleEn: 'Thai Lottery Check & Results Guide | ThaiLotteryCheck', descEn: 'Check Thai Government Lottery tickets through our external lottery checker. Find draw schedules, prize information.', primaryKeyword: 'ตรวจหวย' },
  { path: '/check', titleTh: 'วิธีตรวจหวยออนไลน์ ตรวจลอตเตอรี่ 6 หลัก | ThaiLotteryCheck', descTh: 'คู่มือและวิธีตรวจหวยออนไลน์ เช็กผลสลากกินแบ่งรัฐบาลอย่างรวดเร็วและแม่นยำ', titleEn: 'How to Check Thai Lottery Online | ThaiLotteryCheck', descEn: 'Step-by-step guide on how to check Thai lottery tickets online safely and accurately.', primaryKeyword: 'ตรวจลอตเตอรี่' },
  { path: '/history', titleTh: 'ตรวจหวยย้อนหลัง ผลสลากกินแบ่งรัฐบาลย้อนหลังทุกงวด | ThaiLotteryCheck', descTh: 'รวบรวมผลหวยย้อนหลัง สถิติสลากกินแบ่งรัฐบาลย้อนหลังทุกงวดครบถ้วน', titleEn: 'Thai Lottery Historical Results Archive | ThaiLotteryCheck', descEn: 'Browse past Thai Government Lottery winning numbers and historical archive records.', primaryKeyword: 'ตรวจหวยย้อนหลัง' },
  { path: '/schedule', titleTh: 'ตารางวันหวยออก กำหนดการออกรางวัลสลากกินแบ่งรัฐบาล | ThaiLotteryCheck', descTh: 'ตรวจสอบตารางวันหวยออก เวลาออกรางวัลสลากกินแบ่งรัฐบาลประจำปี', titleEn: 'Thai Lottery Draw Schedule & Calendar | ThaiLotteryCheck', descEn: 'View verified Thai Government Lottery draw dates and schedule.', primaryKeyword: 'หวยออกวันไหน' },
  { path: '/prizes', titleTh: 'เงินรางวัลสลากกินแบ่งรัฐบาล ทุกรางวัล | ThaiLotteryCheck', descTh: 'รายละเอียดประเภทเงินรางวัลสลากกินแบ่งรัฐบาล รางวัลที่ 1 ถึงรางวัลที่ 5 และเลขท้าย', titleEn: 'Thai Lottery Prize Categories & Payouts | ThaiLotteryCheck', descEn: 'Detailed breakdown of Thai Government Lottery prize categories and payouts.', primaryKeyword: 'รางวัลที่ 1' },
  { path: '/claim-prize', titleTh: 'วิธีขึ้นเงินลอตเตอรี่ เอกสารและขั้นตอนรับรางวัล | ThaiLotteryCheck', descTh: 'คู่มือวิธีขึ้นเงินรางวัลสลากกินแบ่งรัฐบาล เอกสารที่ต้องใช้ และสถานที่ขึ้นเงิน', titleEn: 'How to Claim Thai Lottery Prizes | ThaiLotteryCheck', descEn: 'Guide on claiming Thai lottery prizes, required documents, and locations.', primaryKeyword: 'วิธีขึ้นเงินลอตเตอรี่' },
  { path: '/install', titleTh: 'ติดตั้งแอปตรวจหวย PWA เพิ่มไปหน้าจอหลัก | ThaiLotteryCheck', descTh: 'วิธีติดตั้งแอปพลิเคชัน ThaiLotteryCheck บนมือถือ Android และ iOS เพื่อความสะดวกรวดเร็ว', titleEn: 'Install ThaiLotteryCheck PWA App | ThaiLotteryCheck', descEn: 'Install ThaiLotteryCheck app on your phone home screen for instant access.', primaryKeyword: 'แอปตรวจหวย' },
  { path: '/faq', titleTh: 'คำถามที่พบบ่อย (FAQ) การตรวจหวย | ThaiLotteryCheck', descTh: 'รวบรวมคำถามและคำตอบเกี่ยวกับการตรวจหวยออนไลน์และการใช้งานเว็บไซต์', titleEn: 'Frequently Asked Questions (FAQ) | ThaiLotteryCheck', descEn: 'Answers to common questions about checking Thai lottery results online.', primaryKeyword: 'คำถามที่พบบ่อย' },
  { path: '/admin', titleTh: 'ระบบจัดการเว็บไซต์และ SEO Dashboard | ThaiLotteryCheck', descTh: 'แดชบอร์ดผู้ดูแลระบบสำหรับจัดการ SEO คีย์เวิร์ด โฆษณา AdSense และสถิติการเข้าชม', titleEn: 'Secure Admin Dashboard & SEO Controls | ThaiLotteryCheck', descEn: 'Secure administrator console for SEO management, keywords, and AdSense.', primaryKeyword: 'Admin' },
];
