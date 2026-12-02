import React from 'react';
import { FileText } from 'lucide-react';

interface SitemapViewProps {
  path: string;
}

export const SitemapView: React.FC<SitemapViewProps> = ({ path }) => {
  let content = '';

  if (path === '/sitemap.xml') {
    content = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://thailotterycheck.online/</loc>
    <changefreq>hourly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://thailotterycheck.online/check</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://thailotterycheck.online/history</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://thailotterycheck.online/schedule</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://thailotterycheck.online/prizes</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://thailotterycheck.online/claim-prize</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://thailotterycheck.online/install</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://thailotterycheck.online/faq</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://thailotterycheck.online/en</loc>
    <changefreq>hourly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`;
  } else if (path === '/robots.txt') {
    content = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: https://thailotterycheck.online/sitemap.xml`;
  } else if (path === '/ads.txt') {
    content = `google.com, pub-1476854317727312, DIRECT, f08c47fec0942fa0`;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex items-center gap-3">
        <FileText className="w-6 h-6 text-jade-green" />
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-mono">{path}</h1>
      </div>
      <div className="p-6 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto shadow-xl border border-slate-800">
        <pre>{content}</pre>
      </div>
    </div>
  );
};
