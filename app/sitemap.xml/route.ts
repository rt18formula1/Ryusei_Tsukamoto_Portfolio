import { NextResponse } from 'next/server';
import { getNewsList, getPortfolioList, getAllAlbums, getEvents } from '@/lib/supabase-queries';
import { hasLocalizedVersion } from '@/lib/i18n';

interface SitemapPage {
  url: string;
  priority: string;
  changefreq: string;
  lastmod?: string;
}

export async function GET() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ryusei-tsukamoto.meteora-cs.com/').replace(/\/$/, '');
  
  try {
    // データベースから全コンテンツを取得
    const [news, portfolio, albums, events] = await Promise.all([
      getNewsList(),
      getPortfolioList(),
      getAllAlbums(),
      getEvents(),
    ]);

    // 静的ページ
    const staticPages: SitemapPage[] = [
      { url: '/', priority: '1.0', changefreq: 'daily' },
      { url: '/news', priority: '0.8', changefreq: 'daily' },
      { url: '/portfolio', priority: '0.8', changefreq: 'weekly' },
      { url: '/portfolio/developer', priority: '0.8', changefreq: 'weekly' },
      { url: '/calendar', priority: '0.7', changefreq: 'daily' },
      { url: '/f1-database', priority: '0.7', changefreq: 'daily' },
      { url: '/profile', priority: '0.8', changefreq: 'monthly' },
      { url: '/links', priority: '0.6', changefreq: 'monthly' },
      { url: '/shop', priority: '0.6', changefreq: 'weekly' },
      { url: '/cookie-privacy-policy', priority: '0.3', changefreq: 'yearly' },
    ];

    // 動的ページを生成
    const dynamicPages: SitemapPage[] = [
      // Newsページ
      ...news.map(item => ({
        url: `/news/${item.id}`,
        priority: '0.6',
        changefreq: 'weekly',
        lastmod: item.created_at || new Date().toISOString(),
      })),
      
      // Portfolioページ
      ...portfolio.map(item => ({
        url: `/portfolio/${item.id}`,
        priority: '0.6',
        changefreq: 'weekly',
        lastmod: item.created_at || new Date().toISOString(),
      })),
      
      // Albumページ
      ...albums.map(album => ({
        url: album.type === 'backnumber' ? `/backnumber/${album.id}` : `/albums/${album.id}`,
        priority: '0.6',
        changefreq: 'monthly',
        lastmod: album.created_at || new Date().toISOString(),
      })),
      
      // Eventページ（もし個別ページがある場合）
      ...events.map(event => ({
        url: `/events/${event.id}`,
        priority: '0.5',
        changefreq: 'weekly',
        lastmod: event.created_at || new Date().toISOString(),
      })),
    ];

    // 全ページを結合
    const allPages = [...staticPages, ...dynamicPages];

    // XMLサイトマップを生成（日本語版・/en 英語版・/zh 簡体字中国語版・/ko 韓国語版・/es スペイン語版・/fr フランス語版・/de ドイツ語版・/it イタリア語版・/pt ポルトガル語版・/nl オランダ語版・/ar アラビア語版・/ru ロシア語版・/tr トルコ語版・/pl ポーランド語版・/sv スウェーデン語版、hreflang alternate 付き）
    const enUrl = (url: string) => (url === '/' ? '/en' : `/en${url}`);
    const zhUrl = (url: string) => (url === '/' ? '/zh' : `/zh${url}`);
    const koUrl = (url: string) => (url === '/' ? '/ko' : `/ko${url}`);
    const esUrl = (url: string) => (url === '/' ? '/es' : `/es${url}`);
    const frUrl = (url: string) => (url === '/' ? '/fr' : `/fr${url}`);
    const deUrl = (url: string) => (url === '/' ? '/de' : `/de${url}`);
    const itUrl = (url: string) => (url === '/' ? '/it' : `/it${url}`);
    const ptUrl = (url: string) => (url === '/' ? '/pt' : `/pt${url}`);
    const nlUrl = (url: string) => (url === '/' ? '/nl' : `/nl${url}`);
    const arUrl = (url: string) => (url === '/' ? '/ar' : `/ar${url}`);
    const ruUrl = (url: string) => (url === '/' ? '/ru' : `/ru${url}`);
    const trUrl = (url: string) => (url === '/' ? '/tr' : `/tr${url}`);
    const plUrl = (url: string) => (url === '/' ? '/pl' : `/pl${url}`);
    const svUrl = (url: string) => (url === '/' ? '/sv' : `/sv${url}`);
    const alternateLinks = (url: string) =>
      hasLocalizedVersion(url)
        ? `
    <xhtml:link rel="alternate" hreflang="ja" href="${baseUrl}${url}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${enUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${baseUrl}${zhUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="ko" href="${baseUrl}${koUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${baseUrl}${esUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}${frUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="de" href="${baseUrl}${deUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="it" href="${baseUrl}${itUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="pt" href="${baseUrl}${ptUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="nl" href="${baseUrl}${nlUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}${arUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="ru" href="${baseUrl}${ruUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="tr" href="${baseUrl}${trUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="pl" href="${baseUrl}${plUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="sv" href="${baseUrl}${svUrl(url)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${url}"/>`
        : '';
    const urlEntry = (page: SitemapPage, loc: string) => `  <url>
    <loc>${baseUrl}${loc}</loc>${alternateLinks(page.url)}
    <lastmod>${page.lastmod || new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allPages
  .flatMap(page =>
    hasLocalizedVersion(page.url)
      ? [urlEntry(page, page.url), urlEntry(page, enUrl(page.url)), urlEntry(page, zhUrl(page.url)), urlEntry(page, koUrl(page.url)), urlEntry(page, esUrl(page.url)), urlEntry(page, frUrl(page.url)), urlEntry(page, deUrl(page.url)), urlEntry(page, itUrl(page.url)), urlEntry(page, ptUrl(page.url)), urlEntry(page, nlUrl(page.url)), urlEntry(page, arUrl(page.url)), urlEntry(page, ruUrl(page.url)), urlEntry(page, trUrl(page.url)), urlEntry(page, plUrl(page.url)), urlEntry(page, svUrl(page.url))]
      : [urlEntry(page, page.url)]
  )
  .join('\n')}
</urlset>`;

    return new NextResponse(sitemap, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600', // 1時間キャッシュ
      },
    });
  } catch (error) {
    console.error('Sitemap generation error:', error);
    
    // エラー時は最小限のサイトマップを返す
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/news</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/portfolio</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

    return new NextResponse(fallbackSitemap, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=300', // エラー時は5分キャッシュ
      },
    });
  }
}
