"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { HierarchyBreadcrumb } from "@/components/portfolio/hierarchy-breadcrumb";
import { SiteFooter } from "@/components/site-footer";
import type { LinktreeLink } from "@/lib/content";

type Locale = "ja" | "en";
type Localized = { ja: string; en: string };

const milestones: Array<{ date: string; title: Localized; body: Localized; href: string }> = [
  { date: "2023.07", title: { ja: "rt18_formula1 / rt18_formula1_x", en: "rt18_formula1 / rt18_formula1_x" }, body: { ja: "F1のニュース、レース情報、イラストをSNSで発信する活動を開始。Instagramのrt18_formula1とXのrt18_formula1_xを中心に公開記録を積み上げる。", en: "Started publishing F1 news, race information, and illustrations. The public record grew around the rt18_formula1 Instagram and rt18_formula1_x on X." }, href: "/links" },
  { date: "2024.11", title: { ja: "Instagram @finedayplus_officialを開設", en: "Opened Instagram @finedayplus_official" }, body: { ja: "Fine Day Plusの公式Instagramを開設。学生3人のバンド活動と演奏・制作の公開記録を始める。", en: "Opened the official Fine Day Plus Instagram and began publishing the band's performance and production record." }, href: "/disciplines/musician" },
  { date: "2025.03", title: { ja: "Instagram @rt18_musicを開設", en: "Opened Instagram @rt18_music" }, body: { ja: "音楽活動を記録するInstagramアカウントを開設。楽器、録音、制作過程を公開する。", en: "Opened an Instagram account for documenting music activity, including instruments, recording, and production." }, href: "/disciplines/musician" },
  { date: "2025.06", title: { ja: "GitHub / rt18formula1", en: "GitHub / rt18formula1" }, body: { ja: "rt18formula1名義のGitHubアカウントを開設。以後のWebサービスと開発記録を公開リポジトリとして整理する。", en: "Opened the rt18formula1 GitHub account and began organizing web services and development records as public repositories." }, href: "https://github.com/rt18formula1" },
  { date: "2025.10", title: { ja: "rt18_formula1_xを公開", en: "Published rt18_formula1_x on X" }, body: { ja: "公開プロフィールに記録されたJoined October 2025を基準に、XでF1イラストとニュースの発信を継続。", en: "Continued publishing F1 illustrations and news on X; the public profile records the account as joined in October 2025." }, href: "/links" },
  { date: "2026.09", title: { ja: "Instagram @rt18.devを開設", en: "Opened Instagram @rt18.dev" }, body: { ja: "Webツールと個人開発の公開記録をまとめる開発者アカウントを開設。", en: "Opened a developer account for publishing web tools and side-project work." }, href: "/portfolio/developer" },
  { date: "2025–2026", title: { ja: "rt18.devとして開発を拡張", en: "Expanded development as rt18.dev" }, body: { ja: "F1サイト、カレンダー、生成ツールなど、rt18.devとして公開Webサービスの制作・運用へ活動を拡張。", en: "Expanded into building and operating public web services as rt18.dev, including F1 sites, calendars, and generator tools." }, href: "/portfolio/developer" },
  { date: "2025", title: { ja: "rt18_formula1公式サイトを公開", en: "Published the rt18_formula1 official site" }, body: { ja: "ニュース、スケジュール、リザルト、イラスト、ポートフォリオを一つのWeb基盤にまとめた。", en: "Brought news, schedules, results, illustrations, and portfolio work into one web platform." }, href: "/portfolio/developer" },
  { date: "2026 上期", title: { ja: "calender-generator / nasu-calendar", en: "calender-generator / nasu-calendar" }, body: { ja: "カレンダー画像生成ツールと、株式会社pedanticの動画公開予定を購読できるGoogle Calendar連携サイトを制作。", en: "Built a calendar artwork generator and a Google Calendar-powered public schedule site for 株式会社pedantic." }, href: "/portfolio/developer" },
  { date: "2026 上期", title: { ja: "Meteora Creator Studio", en: "Meteora Creator Studio" }, body: { ja: "レイヤー、ツール、パネルを備えたフリーミアム型クリエイティブスイートの構想・開発を開始。", en: "Started designing and developing a freemium creative suite with layers, tools, and dockable panels." }, href: "/portfolio/developer" },
  { date: "2026.04", title: { ja: "Instagram @rt18_photoを開設", en: "Opened Instagram @rt18_photo" }, body: { ja: "写真撮影・ビジュアルストーリーテリングを記録するInstagramアカウントを開設。写真作品の公開を始める。", en: "Opened an Instagram account for photography and visual storytelling, sharing photo works." }, href: "/disciplines/photographer/rt18-photo" },
  { date: "2026.08–09", title: { ja: "Portfolio Mapを制作", en: "Built the Portfolio Map" }, body: { ja: "活動Identityと公開した制作物を接続し、F1・音楽・開発を横断して閲覧できるPortfolio Mapを制作。", en: "Built a Portfolio Map connecting public releases across F1, music, and software." }, href: "/" },
];

const projects = [
  { name: "rt18-formula1-official-site", description: { ja: "F1ニュース、スケジュール、リザルト、イラスト、ポートフォリオを統合した公式Webサイト。", en: "Official F1 web site integrating news, schedules, results, illustrations, and portfolio work." }, links: [{ label: "Website", href: "https://rt18-formula1.meteora-cs.com/" }, { label: "GitHub", href: "https://github.com/rt18formula1/rt18-formula1-official-site" }] },
  { name: "calender-generator", description: { ja: "画像・年月・テンプレートを選んでカレンダー画像を生成し、書き出せるWebツール。", en: "A web tool for generating and exporting calendar artwork from images, dates, and templates." }, links: [{ label: "Website", href: "https://calendar-generator-six.vercel.app" }, { label: "GitHub", href: "https://github.com/rt18formula1/calender-generator" }] },
  { name: "nasu-calendar", description: { ja: "株式会社pedanticの動画投稿スケジュールを一覧・購読できる公開カレンダー。", en: "A public calendar for browsing and subscribing to 株式会社pedantic's video schedule." }, links: [{ label: "Website", href: "https://yurugakuto-calendar.vercel.app" }, { label: "GitHub", href: "https://github.com/rt18formula1/nasu-calendar" }] },
  { name: "Meteor_Creator_Studio", description: { ja: "Meteora Photo / Vector / Video / Layoutへ展開するクリエイティブスイート。", en: "A creative suite planned across Meteora Photo, Vector, Video, and Layout." }, links: [{ label: "GitHub", href: "https://github.com/rt18formula1/Meteor_Creator_Studio" }] },
];

const identities = [
  { name: "rt18_formula1", text: { ja: "F1の情報、イラスト、Webを公開する活動名。", en: "The public identity for F1 information, illustration, and web work." }, href: "/links" },
  { name: "rt18.dev", text: { ja: "Webアプリケーション、ツール、オートメーションを制作する開発活動。", en: "The development identity for web applications, tools, and automation." }, href: "/portfolio/developer" },
  { name: "rt18_photo", text: { ja: "写真撮影とビジュアルストーリーテリングの活動。Instagramを中心に公開。", en: "Photography and visual storytelling, shared primarily through Instagram." }, href: "/disciplines/photographer/rt18-photo" },
  { name: "Fine Day Plus / rt18_music", text: { ja: "学生バンドでの演奏と、音楽制作・記録の活動。", en: "Band performance plus personal music production and documentation." }, href: "/disciplines/musician" },
];

const copy = {
  ja: { eyebrow: "プロフィール", name: "塚本隆正", roman: "Ryusei Tsukamoto", bio: "2010年石川県生まれ。クリエイター。角川ドワンゴ学園S高等学校に在学。Fine Day Plusに所属。2023年7月にrt18_formula1としてF1を中心とした情報やイラストの発信活動を始める。以降、rt18_photoとしての写真撮影、rt18_musicとしての音楽活動、rt18.devとしてのWeb開発など、複数の名前と媒体を行き来しながら制作を続けている。", history: "活動歴", releases: "主要な公開したサービス / 制作物", identities: "活動名と役割", social: "SNS / 外部リンク", home: "Portfolio Mapへ戻る", map: "Mapで見る" },
  en: { eyebrow: "Profile", name: "Ryusei Tsukamoto", roman: "塚本隆正", bio: "Born in Ishikawa in 2010. Creator. Currently attending S High School at Kadokawa Dwango Academy and a member of Fine Day Plus. He began publishing F1 information and illustrations as rt18_formula1 in July 2023, and continues to create across photography as rt18_photo, music as rt18_music, and web development as rt18.dev.", history: "Activity history", releases: "Major published services / works", identities: "Public identities and roles", social: "Social / external links", home: "Back to Portfolio Map", map: "View on Map" },
};

function iconForLink(link: LinktreeLink) {
  const value = `${link.title} ${link.url}`.toLowerCase();
  if (value.includes("instagram")) return "/instagram-icon.png";
  if (value.includes("youtube")) return "/youtube-logo.png";
  if (value.includes("tiktok")) return "/tiktok-logo.png";
  if (value.includes("linkedin")) return "/linkedin-icon.png";
  if (value.includes("github")) return "/github-icon.webp";
  if (value.includes("line")) return "/line-icon.png";
  if (value.includes("twitter") || value.includes("x.com")) return "/x-logo.png";
  if (value.includes("threads")) return "/threads-icon.png";
  if (value.includes("note.com") || value.includes(" note")) return "/note-icon.ico";
  if (value.includes("gipt") || value.includes("gi-pt.com")) return "/gipt-icon.ico";
  try {
    return `https://www.google.com/s2/favicons?domain=${new URL(link.url).hostname}&sz=64`;
  } catch {
    return "/icon.png";
  }
}

export function ProfilePageClient({ links }: { links: LinktreeLink[] }) {
  const { language: locale, setLanguage, localize } = useLanguage();
  const text = copy[locale];
  return <div className="min-h-screen bg-white text-black">
    <nav className="sticky top-0 z-20 border-b border-black/10 bg-white/90 px-4 py-3 backdrop-blur-md sm:px-8"><div className="mx-auto flex max-w-5xl items-center justify-between gap-4"><HierarchyBreadcrumb items={[{ label: "HOME", href: "/" }, { label: "PROFILE" }]} /><div className="flex items-center gap-2"><div className="flex rounded-full border border-black/10 p-1 text-[10px] font-black"><button onClick={() => setLanguage("ja")} className={`rounded-full px-2.5 py-1.5 ${locale === "ja" ? "bg-black text-white" : "text-black/40"}`}>JA</button><button onClick={() => setLanguage("en")} className={`rounded-full px-2.5 py-1.5 ${locale === "en" ? "bg-black text-white" : "text-black/40"}`}>EN</button></div><Link href={localize("/")} className="rounded-full bg-black px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white">{text.map}</Link></div></div></nav>
    <main className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-24">
      <header className="max-w-3xl"><p className="text-[10px] font-black uppercase tracking-[0.28em] text-black/40">{text.eyebrow}</p><h1 className="mt-5 text-5xl font-black tracking-[-0.06em] sm:text-7xl">{text.name}</h1><p className="mt-3 text-sm tracking-wide text-black/45">{text.roman}</p><p className="mt-9 text-base leading-8 text-black/75 sm:text-lg sm:leading-9">{text.bio}</p></header>
      <section className="mt-24"><h2 className="text-2xl font-black tracking-tight sm:text-4xl">{text.identities}</h2><div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{identities.map((item) => { const isExt = item.href.startsWith("http"); return isExt ? <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className="group"><h3 className="font-black group-hover:text-blue-600">{item.name}</h3><p className="mt-3 text-sm leading-7 text-black/60">{item.text[locale]}</p><span className="mt-3 inline-flex text-[10px] font-black uppercase tracking-[0.18em] text-black/35">Open <ArrowUpRight size={12} className="ml-1" /></span></a> : <Link key={item.name} href={localize(item.href)} className="group"><h3 className="font-black group-hover:text-blue-600">{item.name}</h3><p className="mt-3 text-sm leading-7 text-black/60">{item.text[locale]}</p><span className="mt-3 inline-flex text-[10px] font-black uppercase tracking-[0.18em] text-black/35">{text.map} <ArrowUpRight size={12} className="ml-1" /></span></Link>; })}</div></section>
      <section className="mt-24"><h2 className="text-2xl font-black tracking-tight sm:text-4xl">{text.releases}</h2><div className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">{projects.map((project) => <article key={project.name}><h3 className="font-mono text-sm font-bold">{project.name}</h3><p className="mt-3 text-sm leading-7 text-black/60">{project.description[locale]}</p><div className="mt-4 flex flex-wrap gap-4">{project.links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.16em] text-blue-600 hover:text-blue-800">{link.label} <ExternalLink size={12} /></a>)}</div></article>)}</div></section>
      <section className="mt-24"><div className="flex items-end justify-between"><h2 className="text-2xl font-black tracking-tight sm:text-4xl">{text.history}</h2><span className="text-[10px] font-black uppercase tracking-[0.2em] text-black/35">2023 — 2026</span></div><div className="mt-10 border-l border-black/15 pl-7 sm:pl-12">{milestones.map((item) => <article key={`${item.date}-${item.title.ja}`} className="relative py-7 first:pt-0"><span className="absolute -left-[2.18rem] top-8 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-600 ring-1 ring-blue-600 sm:-left-[3.18rem] sm:top-9" /><p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600">{locale === "en" ? item.date.replace("上期", "H1") : item.date}</p><h3 className="mt-2 text-xl font-black sm:text-2xl">{item.title[locale]}</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-black/60">{item.body[locale]}</p>{item.href.startsWith("http") ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.2em] text-black/40 hover:text-blue-600">Open <ArrowUpRight size={13} /></a> : <Link href={localize(item.href)} className="mt-4 inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.2em] text-black/40 hover:text-blue-600">{text.map} <ArrowUpRight size={13} /></Link>}</article>)}</div></section>
      <section className="mt-24"><div className="flex items-end justify-between"><h2 className="text-2xl font-black tracking-tight sm:text-4xl">{text.social}</h2><Link href={localize("/links")} className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-600">{locale === "ja" ? "Linksページ" : "Open Links page"} <ArrowUpRight size={12} className="inline" /></Link></div><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{links.map((item) => <a key={item.slug} href={`/go/${item.slug}`} className="group flex items-center gap-3 rounded-xl border border-black/10 px-4 py-3 transition hover:border-black/30 hover:bg-black/[.02]"><span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black/[.04] p-1"><img src={iconForLink(item)} alt="" className="h-full w-full object-contain" /></span><span className="min-w-0 flex-1 truncate text-sm font-bold group-hover:text-blue-600">{item.title}</span><ExternalLink size={13} className="ml-auto shrink-0 text-black/25 group-hover:text-black" /></a>)}</div></section>
      <div className="mt-24"><Link href={localize("/")} className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-white hover:bg-blue-600">{text.home} <ArrowUpRight size={14} /></Link></div>
    </main><SiteFooter />
  </div>;
}
