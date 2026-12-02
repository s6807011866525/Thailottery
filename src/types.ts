export type Language = 'th' | 'en';

export interface LotteryDrawResult {
  drawDate: string;
  drawDateTh: string;
  firstPrize: string;
  frontThree: string[];
  backThree: string[];
  backTwo: string;
  nearFirstPrize?: string[];
  secondPrize?: string[];
  externalUrl: string;
}

export interface FAQItem {
  questionTh: string;
  answerTh: string;
  questionEn: string;
  answerEn: string;
}

export interface KeywordItem {
  id: string;
  keyword: string;
  group: string;
  monthlyVolume: number;
  competition: 'Low' | 'Medium' | 'High';
  difficulty: number;
  intent: 'Informational' | 'Transactional' | 'Navigational';
  mappedPage: string;
  impressions: number;
  clicks: number;
}

export interface AdminSettings {
  adsensePublisherId: string;
  adsEnabled: boolean;
  vignetteAdsEnabled: boolean;
  autoAdsEnabled: boolean;
  globalKillSwitch: boolean;
  externalDestination: string;
  analyticsId: string;
}

export interface PageMetadata {
  path: string;
  titleTh: string;
  descTh: string;
  titleEn: string;
  descEn: string;
  primaryKeyword: string;
}
